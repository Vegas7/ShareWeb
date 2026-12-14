// 分享页: 端到端加密分享的下载、预览和「一次性分享」的销毁确认 (解密都在浏览器里完成, 见 e2e.js / sw.js)。
//
// 保存文件有三种方式, 按浏览器能力选:
//   fsa    「另存为」对话框, 网页自己把解密后的数据写进用户选的文件 (Chrome / Edge 电脑版, 优先用它);
//          不是浏览器下载, IDM 等下载管理器不会接管 (它们向服务器重新请求, 只能拿到密文)。
//          写完、关闭文件成功就说明文件确实存好了, 一次性分享据此立即销毁
//   sw     service worker 边下边解密, 交给浏览器的下载 (任意大小; Firefox 等); 被下载管理器接管时页面会知道
//   memory 整个解密进内存再保存 (不能用 service worker 时, 比如 Safari 和 Firefox 隐私窗口; 有大小上限)
(function (g) {
  'use strict';
  const MEM_CAP = 1024 * 1024 * 1024;   // 放进内存解密的上限
  const MEDIA_CAP = 200 * 1024 * 1024;  // 没有 service worker 时, 视频 / 音频整个解密后播放的上限
  const IMAGE_CAP = 50 * 1024 * 1024;   // 图片预览 (整张解密进内存)
  const ua = navigator.userAgent;
  const isSafari = /^((?!chrome|android|crios|fxios|edg).)*safari/i.test(ua);
  const isMobile = /android|iphone|ipad|ipod|mobile/i.test(ua);
  const canFSA = typeof g.showSaveFilePicker === 'function' && !isMobile;

  // ---- service worker ----
  let swP = null;
  function sw() {
    // Safari 对 service worker 生成的下载支持不好, 不用
    if (!('serviceWorker' in navigator) || isSafari) return Promise.resolve(null);
    if (!swP) swP = navigator.serviceWorker.register('/sw.js', { scope: '/' })
      .then(() => navigator.serviceWorker.ready).then(reg => reg.active || null).catch(() => null);
    return swP;
  }
  // 本页受 service worker 控制后, <video> 的请求才会经过它 (第一次注册时等它接管)
  async function controlled() {
    if (!await sw()) return false;
    if (navigator.serviceWorker.controller) return true;
    await new Promise(r => { navigator.serviceWorker.addEventListener('controllerchange', r, { once: true }); setTimeout(r, 3000); });
    return !!navigator.serviceWorker.controller;
  }
  const newId = () => E2E.hex(crypto.getRandomValues(new Uint8Array(16)));
  async function swJob(job) {
    const w = await sw(); if (!w) return null;
    const id = newId();
    await new Promise((res, rej) => {
      const ch = new MessageChannel(), t = setTimeout(() => rej(new Error('service worker did not answer')), 5000);
      ch.port1.onmessage = e => { clearTimeout(t); e.data && e.data.ok ? res() : rej(new Error('service worker')); };
      w.postMessage({ type: 'job', id, job }, [ch.port2]);
    });
    return id;
  }
  const waiters = new Map();
  if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => {
    const d = e.data || {}; if (d.type !== 'e2e-done') return;
    const w = waiters.get(d.id); if (w) { waiters.delete(d.id); w(d); }
  });

  // ---- 密文来源: 服务器 / GitHub 的地址, 或用户选的本地文件 (从 GitHub 下载的密文) ----
  async function cipherStream(src, onBytes) {
    let body;
    if (src.file) body = src.file.stream();
    else if (src.pieces) body = E2E.piecesStream({ ...src.pieces, first: src.url });   // GitHub 上切块存放的
    else {
      const r = await fetch(src.url, { credentials: src.cross ? 'omit' : 'same-origin', cache: 'no-store' });
      if (r.status === 404) throw Object.assign(new Error('gone'), { code: 'gone' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      body = r.body;
    }
    if (!onBytes) return body;
    let n = 0;
    return body.pipeThrough(new TransformStream({ transform(c, ctl) { n += c.length; onBytes(n); ctl.enqueue(c); } }));
  }
  // 解密成明文流。不再另算一遍明文的 SHA-256 来核对: 每条记录都带 HMAC (覆盖内容、序号和「是否最后一条」),
  // 任何一个字节被改、记录被调换或文件被截短都会让解密出错, 再算 SHA-256 只会让下载慢好几倍
  async function plainStream(src, info, onBytes) {
    const k = await E2E.keys(info.ck);
    return (await cipherStream(src, onBytes)).pipeThrough(E2E.decryptor(k, info.size, 0));
  }
  async function toBlob(src, info, onBytes) {
    // 自己读流 (不用 new Response(stream).blob(): 它把解密出错改写成笼统的 "Failed to fetch")
    const r = (await plainStream(src, info, onBytes)).getReader(), parts = [];
    for (;;) { const { done, value } = await r.read(); if (done) break; parts.push(value); }
    return new Blob(parts, { type: info.type || 'application/octet-stream' });
  }
  function saveBlob(blob, name) {
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name || 'download.bin'; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  // 打开「另存为」: 必须在点击事件里直接调用 (之前不能有 await)。用户取消时返回 null
  async function pickFile(name) {
    try { return await g.showSaveFilePicker({ suggestedName: name || 'download.bin' }); }
    catch (e) { if (e && e.name === 'AbortError') return null; throw e; }
  }
  async function writeStream(handle, makeStream) {
    const w = await handle.createWritable();
    try { await (await makeStream()).pipeTo(w); }   // 出错时 pipeTo 会中止写入, 不留下半个文件
    catch (e) { try { await w.abort(); } catch (_) {} throw e; }
  }
  const writeTo = (handle, src, info, onBytes) => writeStream(handle, () => plainStream(src, info, onBytes));
  // service worker 生成的下载 (隐藏 iframe 打开 path); 返回 { done }: 读完、出错或被取消时兑现
  function swDownload(path, id) {
    id = id || newId();
    const done = new Promise(res => waiters.set(id, res));
    const f = document.createElement('iframe'); f.hidden = true;
    f.src = path + (path.includes('?') ? '&' : '?') + 'n=' + id;
    document.body.append(f); setTimeout(() => f.remove(), 120000);
    return { done };
  }
  // 交给 service worker 下载: 打开一个隐藏的 iframe; 返回 { done }: 下载结束 (或失败) 时兑现的 Promise
  async function viaSW(src, info) {
    const abs = u => u && new URL(u, location.href).href;
    const id = await swJob({ url: abs(src.url), file: src.file || null, cross: !!src.cross,
      pieces: src.pieces ? { n: src.pieces.n, api: abs(src.pieces.api), first: abs(src.url) } : null,
      ck: info.ck, size: info.size, sha: info.sha || '', name: info.name, mime: info.type || '' });
    if (!id) return null;
    return swDownload(`/__e2e/${id}/${encodeURIComponent(info.name || 'download.bin')}`, id);
  }
  // 在线播放 / 预览用的地址 (经 service worker 按需解密); 不能用时返回 null
  async function mediaUrl(src, info) {
    if (!await controlled()) return null;
    const id = await swJob({ url: new URL(src.url, location.href).href, cross: !!src.cross, inline: true, ck: info.ck, size: info.size, mime: info.type || '' });
    if (!id) return null;
    addEventListener('pagehide', () => { const w = navigator.serviceWorker.controller; if (w) w.postMessage({ type: 'drop', id }); });
    return `/__e2e/${id}/media`;
  }

  // ---- 多文件分享 (zip 不压缩): 第几个文件就是明文里连续的一段 ----
  // 交给 service worker 的图库任务: 之后 /__e2e/<id>/i/<序号>/<名字> 就是那个文件 (加 ?dl=1 为下载)。不能用时返回 null
  async function galleryJob(src, info, items) {
    if (!await controlled()) return null;
    const id = await swJob({ url: new URL(src.url, location.href).href, inline: true, ck: info.ck, size: info.size,
      items: items.map(e => ({ off: e.off, len: e.size, type: e.type || '', name: e.name })) });
    if (!id) return null;
    addEventListener('pagehide', () => { const w = navigator.serviceWorker.controller; if (w) w.postMessage({ type: 'drop', id }); });
    return id;
  }
  // 没有 service worker 时: 在页面里取明文 [a, b] (含) 这一段解密 (只取覆盖它的那几条记录)
  async function rangeBlob(src, info, a, b, type) {
    if (b < a) return new Blob([], { type: type || '' });
    const k = await E2E.keys(info.ck), L = E2E.layout(info.size);
    const r0 = Math.floor(a / E2E.REC), r1 = Math.floor(b / E2E.REC), c0 = r0 * E2E.RS, c1 = r1 * E2E.RS + E2E.cipherLen(L, r1) - 1;
    const r = await fetch(src.url, { headers: { Range: `bytes=${c0}-${c1}` }, cache: 'no-store' });
    if (r.status !== 206 && !(r.status === 200 && c0 === 0)) throw new Error('HTTP ' + r.status);
    const plain = new Uint8Array(await new Response(r.body.pipeThrough(E2E.decryptor(k, info.size, r0, null, r1 + 1))).arrayBuffer());
    return new Blob([plain.subarray(a - r0 * E2E.REC, b - r0 * E2E.REC + 1)], { type: type || '' });
  }
  // 同上, 但边取边解密成流 (用「另存为」保存多文件分享里的一个文件, 不占内存)
  async function rangeStream(src, info, a, b) {
    if (b < a) return new Blob([]).stream();
    const k = await E2E.keys(info.ck), L = E2E.layout(info.size);
    const r0 = Math.floor(a / E2E.REC), r1 = Math.floor(b / E2E.REC), c0 = r0 * E2E.RS, c1 = r1 * E2E.RS + E2E.cipherLen(L, r1) - 1;
    const r = await fetch(src.url, { headers: { Range: `bytes=${c0}-${c1}` }, cache: 'no-store' });
    if (r.status !== 206) throw new Error('HTTP ' + r.status);
    let skip = a - r0 * E2E.REC, take = b - a + 1;
    return r.body.pipeThrough(E2E.decryptor(k, info.size, r0, null, r1 + 1)).pipeThrough(new TransformStream({
      transform(c, ctl) {
        if (take <= 0) return;
        if (skip >= c.length) { skip -= c.length; return; }
        c = c.subarray(skip); skip = 0;
        if (c.length > take) c = c.subarray(0, take);
        take -= c.length; ctl.enqueue(c);
      },
    }));
  }
  // 缩略图包: 用 CK 推出的另一把密钥解开, 每张缩略图 / 预览图是其中的一段
  async function thumbPack(tok, ck, size) {
    const r = await fetch(`/api/share/${encodeURIComponent(tok)}/thumbs`, { cache: 'no-store' });
    if (!r.ok) return null;
    const k = await E2E.keys(await E2E.subKey(ck, 'thumbs'));
    return E2E.openBytes(k, E2E.unb64((await r.text()).trim()), size);
  }

  g.E2EDL = { MEM_CAP, MEDIA_CAP, IMAGE_CAP, isSafari, isMobile, canFSA, sw, pickFile, writeTo, writeStream, viaSW, swDownload, rangeStream, toBlob, saveBlob, mediaUrl, plainStream,
    galleryJob, rangeBlob, thumbPack };
})(window);
