// ShareWeb service worker: downloads and playback of end-to-end encrypted shares are decrypted here as the ciphertext arrives (the file never has to fit in memory).
// The share page hands a download job (ciphertext address, content key, file name etc.) to this worker, then opens /__e2e/<job id>/<file name>:
//   - normal download: the decrypted data goes straight to the browser's download manager;
//   - playback (inline): following the player's Range requests, only the records needed are fetched and decrypted.
//   - multi-file shares (uncompressed zip, each file a contiguous range of the plaintext): /__e2e/<job id>/i/<index>/<file name> gets one file
//     (gallery viewing, playback; ?dl=1 downloads that file).
// Jobs are also stored in IndexedDB: browsers stop idle service workers, and a video request halfway through playback must still find the key. Jobs are kept at most a day.
importScripts('/static/js/sha256.js?v=20261217-1', '/static/js/e2e.js?v=20261217-1');

const DB = 'shareweb-sw', STORE = 'jobs', MAX_AGE = 86400000, STREAM_RECORDS = 8;
const mem = new Map();
function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function tx(mode, fn) {
  const db = await idb();
  return new Promise((res, rej) => {
    const t = db.transaction(STORE, mode), req = fn(t.objectStore(STORE));
    t.oncomplete = () => res(req && req.result); t.onerror = () => rej(t.error);
  });
}
const put = (id, v) => tx('readwrite', s => s.put(v, id));
const get = id => tx('readonly', s => s.get(id));
const del = id => tx('readwrite', s => s.delete(id)).catch(() => {});
async function prune() {
  const now = Date.now();
  await tx('readwrite', s => { const r = s.openCursor(); r.onsuccess = () => { const c = r.result; if (!c) return; if (!c.value || now - c.value.at > MAX_AGE) c.delete(); c.continue(); }; });
}

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(Promise.all([self.clients.claim(), prune().catch(() => {})])));
self.addEventListener('message', e => {
  const d = e.data || {}, port = e.ports && e.ports[0];
  if (d.type === 'job') {
    const job = { ...d.job, at: Date.now() };
    mem.set(d.id, job);
    e.waitUntil(put(d.id, job).catch(() => {}).then(() => port && port.postMessage({ ok: true })));
  } else if (d.type === 'drop') {
    mem.delete(d.id); e.waitUntil(del(d.id));
  } else if (d.type === 'ping' && port) port.postMessage({ ok: true });
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || !u.pathname.startsWith('/__e2e/')) return;
  e.respondWith(handle(e.request, u, e));
});

async function notify(id, ok, error) {
  for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage({ type: 'e2e-done', id, ok, error });
}
// Download stream: tells the page when it's fully read, fails or is cancelled (no message when nid is empty).
// "Cancelled" usually means a download manager such as IDM took over: it stops the browser's download and requests the address from the server itself,
// but that address only exists in this browser (the server has no plaintext), so the page must suggest "Save here" instead.
// A small file may finish before the download manager stops it: wait at least HOLD ms after the start before finishing, so a takeover is still noticed.
const HOLD = 2000;
function watched(body, nid) {
  const r = body.getReader(), t0 = Date.now(); let sent = false;
  const tell = (ok, err) => { if (!sent && nid) { sent = true; notify(nid, ok, err); } };
  return new ReadableStream({
    async pull(ctl) {
      try {
        const { done, value } = await r.read();
        if (!done) { ctl.enqueue(value); return; }
        const wait = HOLD - (Date.now() - t0);
        if (wait > 0) await new Promise(res => setTimeout(res, wait));
        if (sent) return;   // Cancelled while waiting
        ctl.close(); tell(true);
      }
      catch (e) { tell(false, (e && e.code) || String((e && e.message) || e)); ctl.error(e); }
    },
    cancel(reason) { tell(false, 'cancelled'); return r.cancel(reason).catch(() => {}); },
  });
}
// Ciphertext: a local file the user chose, or an address on the server / GitHub; with range [start, end] (inclusive) only that part is fetched
async function source(job, range) {
  if (job.file) return (range ? job.file.slice(range[0], range[1] + 1) : job.file).stream();
  if (job.pieces) return E2E.piecesStream(job.pieces);   // Stored as pieces on GitHub (whole downloads only)
  const headers = range ? { Range: `bytes=${range[0]}-${range[1]}` } : undefined;
  const r = await fetch(job.url, { headers, credentials: job.cross ? 'omit' : 'same-origin', cache: 'no-store' });
  if (!r.ok && r.status !== 206) throw new Error('HTTP ' + r.status);
  return r.body;
}
const attachment = name => `attachment; filename="${name.replace(/[^\x20-\x7e]|"/g, '_')}"; filename*=UTF-8''${encodeURIComponent(name)}`;
async function handle(request, u, event) {
  const parts = u.pathname.split('/'), id = parts[2] || '';
  const job = mem.get(id) || await get(id).catch(() => null);
  if (!job) return new Response('This download has expired. Go back to the share page and try again.', { status: 404 });
  const k = await E2E.keys(job.ck), L = E2E.layout(job.size);
  if (parts[3] === 'i' && job.items) {
    const it = job.items[Number(parts[4])];
    if (!it) return new Response('No such file', { status: 404 });
    if (u.searchParams.get('dl') === '1') {
      // Download one file of the zip: the whole range is decrypted as it's fetched (every record is checked; tampering aborts the download)
      try {
        const body = it.len ? await plainRange(job, k, L, it.off, it.off + it.len - 1) : new Blob([]).stream();
        return new Response(watched(body, u.searchParams.get('n')), { headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': String(it.len), 'Content-Disposition': attachment(it.name || 'download.bin') } });
      } catch (err) { return new Response('Download failed: ' + (err.message || err), { status: 502 }); }
    }
    return stream(request, job, k, L, it.off, it.len, it.type);
  }
  if (job.inline) return stream(request, job, k, L, 0, job.size, job.mime);
  // Download: the whole file is decrypted in order, and every record's HMAC must check out; on an error the download fails (the browser shows "Failed" rather than keeping a broken file as good)
  mem.delete(id); event.waitUntil(del(id));
  let body;
  try { body = await source(job); } catch (err) { notify(id, false, String(err.message || err)); return new Response('Download failed: ' + (err.message || err), { status: 502 }); }
  const out = watched(body.pipeThrough(E2E.decryptor(k, job.size, 0)), id);
  const name = job.name || 'download.bin';
  return new Response(out, { headers: {
    'Content-Type': 'application/octet-stream', 'Content-Length': String(job.size),
    'Content-Disposition': attachment(name),
  } });
}
// Plaintext range [a, b] (inclusive): fetch the ciphertext of the records covering it, decrypt, and cut out the part needed
async function plainRange(job, k, L, a, b) {
  const r0 = Math.floor(a / E2E.REC), r1 = Math.floor(b / E2E.REC);
  const src = await source(job, [r0 * E2E.RS, r1 * E2E.RS + E2E.cipherLen(L, r1) - 1]);
  let skip = a - r0 * E2E.REC, take = b - a + 1;
  return src.pipeThrough(E2E.decryptor(k, job.size, r0, null, r1 + 1)).pipeThrough(new TransformStream({
    transform(c, ctl) {
      if (take <= 0) return;
      if (skip >= c.length) { skip -= c.length; return; }
      c = c.subarray(skip); skip = 0;
      if (c.length > take) c = c.subarray(0, take);
      take -= c.length; ctl.enqueue(c);
    },
  }));
}
// Playback / image viewing: the player fetches a range of the (file's) plaintext; base / len are the file's position in the whole plaintext (0 / full length for a single file)
async function stream(request, job, k, L, base, len, mime) {
  const m = /bytes=(\d+)-(\d*)/.exec(request.headers.get('range') || ''), type = mime || 'application/octet-stream';
  if (!len) return new Response(new Uint8Array(0), { headers: { 'Content-Type': type, 'Accept-Ranges': 'bytes' } });
  const a = m ? Number(m[1]) : 0;
  if (a >= len) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${len}` } });
  // Requests without Range (images) get the whole file; Range requests (video) get at most a few records each time
  const b = m ? Math.min(m[2] ? Number(m[2]) : len - 1, len - 1, a + STREAM_RECORDS * E2E.REC - 1) : len - 1;
  try {
    const body = await plainRange(job, k, L, base + a, base + b);
    return new Response(body, { status: m ? 206 : 200, headers: {
      'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Length': String(b - a + 1),
      ...(m ? { 'Content-Range': `bytes ${a}-${b}/${len}` } : {}),
    } });
  } catch (err) {
    return new Response('Playback failed: ' + (err.message || err), { status: 502 });
  }
}
