// ShareWeb service worker: 端到端加密分享的下载和在线播放在这里边收密文边解密 (文件不必整个放进内存)。
// 分享页把下载任务 (密文地址、内容密钥、文件名等) 交给这里, 然后打开 /__e2e/<任务号>/<文件名>:
//   - 普通下载: 解密后的数据直接交给浏览器的下载管理器;
//   - 在线播放 (inline): 按播放器的 Range 请求, 只取、只解密需要的那几条记录。
// 任务也存进 IndexedDB: 浏览器闲置时会停掉 service worker, 视频播到一半再来请求时还能找回密钥。任务最多保留一天。
importScripts('/static/js/sha256.js?v=20261215-1', '/static/js/e2e.js?v=20261215-1');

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
  e.respondWith(handle(e.request, u.pathname.split('/')[2] || '', e));
});

async function notify(id, ok, error) {
  for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage({ type: 'e2e-done', id, ok, error });
}
async function source(job, headers) {
  if (job.file) return job.file.stream();
  const r = await fetch(job.url, { headers, credentials: job.cross ? 'omit' : 'same-origin', cache: 'no-store' });
  if (!r.ok && r.status !== 206) throw new Error('HTTP ' + r.status);
  return r.body;
}
async function handle(request, id, event) {
  const job = mem.get(id) || await get(id).catch(() => null);
  if (!job) return new Response('This download has expired. Go back to the share page and try again.', { status: 404 });
  const k = await E2E.keys(job.ck), L = E2E.layout(job.size);
  if (job.inline) return stream(request, job, k, L);
  // 下载: 整个文件按顺序解密, 同时核对明文 SHA-256; 出错就让这次下载失败 (浏览器显示「失败」, 不会留下一个坏文件当成好的)
  mem.delete(id); event.waitUntil(del(id));
  let body;
  try { body = await source(job); } catch (err) { notify(id, false, String(err.message || err)); return new Response('Download failed: ' + (err.message || err), { status: 502 }); }
  const h = new SHA256();
  const out = body.pipeThrough(E2E.decryptor(k, job.size, 0, p => h.update(p))).pipeThrough(new TransformStream({
    flush(ctl) {
      if (job.sha && h.digest() !== job.sha) { notify(id, false, 'checksum'); ctl.error(new Error('checksum mismatch')); }
      else notify(id, true);
    },
  }));
  const name = job.name || 'download.bin';
  return new Response(out, { headers: {
    'Content-Type': 'application/octet-stream', 'Content-Length': String(job.size),
    'Content-Disposition': `attachment; filename="${name.replace(/[^\x20-\x7e]|"/g, '_')}"; filename*=UTF-8''${encodeURIComponent(name)}`,
  } });
}
// 在线播放: 播放器按 Range 取明文的一段, 换算成密文记录去取, 解密后切出需要的部分
async function stream(request, job, k, L) {
  const size = job.size, m = /bytes=(\d+)-(\d*)/.exec(request.headers.get('range') || '');
  const type = job.mime || 'application/octet-stream';
  if (!size) return new Response(new Uint8Array(0), { headers: { 'Content-Type': type, 'Accept-Ranges': 'bytes' } });
  const a = m ? Number(m[1]) : 0;
  if (a >= size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  const b = Math.min(m && m[2] ? Number(m[2]) : size - 1, size - 1, a + STREAM_RECORDS * E2E.REC - 1);
  const r0 = Math.floor(a / E2E.REC), r1 = Math.floor(b / E2E.REC);
  const c0 = r0 * E2E.RS, c1 = r1 * E2E.RS + E2E.cipherLen(L, r1) - 1;
  try {
    const src = await source(job, { Range: `bytes=${c0}-${c1}` });
    const plain = new Uint8Array(await new Response(src.pipeThrough(E2E.decryptor(k, size, r0, null, r1 + 1))).arrayBuffer());
    const part = plain.subarray(a - r0 * E2E.REC, b - r0 * E2E.REC + 1);
    return new Response(part, { status: m ? 206 : 200, headers: {
      'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Length': String(part.length),
      ...(m ? { 'Content-Range': `bytes ${a}-${b}/${size}` } : {}),
    } });
  } catch (err) {
    return new Response('Playback failed: ' + (err.message || err), { status: 502 });
  }
}
