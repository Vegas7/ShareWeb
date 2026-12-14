// ShareWeb service worker: 端到端加密分享的下载和在线播放在这里边收密文边解密 (文件不必整个放进内存)。
// 分享页把下载任务 (密文地址、内容密钥、文件名等) 交给这里, 然后打开 /__e2e/<任务号>/<文件名>:
//   - 普通下载: 解密后的数据直接交给浏览器的下载管理器;
//   - 在线播放 (inline): 按播放器的 Range 请求, 只取、只解密需要的那几条记录。
//   - 多文件分享 (zip 不压缩, 每个文件是明文里连续的一段): /__e2e/<任务号>/i/<序号>/<文件名> 取出第几个文件
//     (图库看图、播放; 加 ?dl=1 是下载这个文件)。
// 任务也存进 IndexedDB: 浏览器闲置时会停掉 service worker, 视频播到一半再来请求时还能找回密钥。任务最多保留一天。
importScripts('/static/js/sha256.js?v=20261215-1', '/static/js/e2e.js?v=20261216-1');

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
// 下载的数据流: 读完、出错或被取消时通知页面 (nid 为空时不通知)。
// 「被取消」多半是 IDM 等下载管理器接管了这次下载: 它们停掉浏览器的下载, 自己再向服务器要这个地址,
// 但这个地址只存在于本浏览器 (服务器上没有明文), 所以页面要提示改用「在这里保存」。
// 小文件可能在下载管理器停掉它之前就传完了: 结束前至少等到开始后 HOLD 毫秒, 这样接管也能被发现。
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
        if (sent) return;   // 等待期间被取消了
        ctl.close(); tell(true);
      }
      catch (e) { tell(false, (e && e.code) || String((e && e.message) || e)); ctl.error(e); }
    },
    cancel(reason) { tell(false, 'cancelled'); return r.cancel(reason).catch(() => {}); },
  });
}
// 密文: 用户选的本地文件, 或服务器 / GitHub 上的地址; range 为 [起, 止] (含) 时只取这一段
async function source(job, range) {
  if (job.file) return (range ? job.file.slice(range[0], range[1] + 1) : job.file).stream();
  if (job.pieces) return E2E.piecesStream(job.pieces);   // GitHub 上切块存放的 (只用于整个下载)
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
      // 下载 zip 里的一个文件: 整段边取边解密 (每条记录都有校验, 被改动会中断下载)
      try {
        const body = it.len ? await plainRange(job, k, L, it.off, it.off + it.len - 1) : new Blob([]).stream();
        return new Response(watched(body, u.searchParams.get('n')), { headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': String(it.len), 'Content-Disposition': attachment(it.name || 'download.bin') } });
      } catch (err) { return new Response('Download failed: ' + (err.message || err), { status: 502 }); }
    }
    return stream(request, job, k, L, it.off, it.len, it.type);
  }
  if (job.inline) return stream(request, job, k, L, 0, job.size, job.mime);
  // 下载: 整个文件按顺序解密, 同时核对明文 SHA-256; 出错就让这次下载失败 (浏览器显示「失败」, 不会留下一个坏文件当成好的)
  mem.delete(id); event.waitUntil(del(id));
  let body;
  try { body = await source(job); } catch (err) { notify(id, false, String(err.message || err)); return new Response('Download failed: ' + (err.message || err), { status: 502 }); }
  const h = new SHA256();
  const out = watched(body.pipeThrough(E2E.decryptor(k, job.size, 0, p => h.update(p))).pipeThrough(new TransformStream({
    flush() { if (job.sha && h.digest() !== job.sha) throw new E2E.E2EError('checksum'); },
  })), id);
  const name = job.name || 'download.bin';
  return new Response(out, { headers: {
    'Content-Type': 'application/octet-stream', 'Content-Length': String(job.size),
    'Content-Disposition': attachment(name),
  } });
}
// 明文 [a, b] (含) 这一段: 取覆盖它的那几条记录的密文, 解密后切出需要的部分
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
// 在线播放 / 看图: 播放器按 Range 取 (文件内) 明文的一段; base / len 是这个文件在整个明文里的位置 (单个文件时为 0 / 全长)
async function stream(request, job, k, L, base, len, mime) {
  const m = /bytes=(\d+)-(\d*)/.exec(request.headers.get('range') || ''), type = mime || 'application/octet-stream';
  if (!len) return new Response(new Uint8Array(0), { headers: { 'Content-Type': type, 'Accept-Ranges': 'bytes' } });
  const a = m ? Number(m[1]) : 0;
  if (a >= len) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${len}` } });
  // 没有 Range 的请求 (图片) 给整个文件, 有 Range 的 (视频) 每次最多给几条记录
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
