// Share page: downloads and previews of end-to-end encrypted shares, and the destroy confirmation of one-time shares (all decryption happens in the browser, see e2e.js / sw.js).
//
// Three ways to save the file, chosen by what the browser supports:
//   fsa    "Save as" dialog; the page writes the decrypted data into the file the user chose (desktop Chrome / Edge, preferred);
//          not a browser download, so download managers such as IDM don't take over (they'd request it from the server again and only get ciphertext).
//          Once writing finishes and the file closes successfully, the file really is saved, so a one-time share is destroyed right then
//   sw     the service worker decrypts while downloading and hands it to the browser's download (any size; Firefox etc.); the page notices a download-manager takeover
//   memory decrypt everything into memory, then save (when there's no service worker, e.g. Safari and Firefox private windows; has a size cap)
(function (g) {
  'use strict';
  const MEM_CAP = 1024 * 1024 * 1024;   // Cap for decrypting into memory
  const MEDIA_CAP = 200 * 1024 * 1024;  // Without a service worker: cap for decrypting a whole video / audio file before playing
  const IMAGE_CAP = 50 * 1024 * 1024;   // Image previews (the whole image is decrypted into memory)
  const ua = navigator.userAgent;
  const isSafari = /^((?!chrome|android|crios|fxios|edg).)*safari/i.test(ua);
  const isMobile = /android|iphone|ipad|ipod|mobile/i.test(ua);
  const canFSA = typeof g.showSaveFilePicker === 'function' && !isMobile;

  // ---- service worker ----
  let swP = null;
  function sw() {
    // Safari handles downloads created by service workers poorly; don't use them
    if (!('serviceWorker' in navigator) || isSafari) return Promise.resolve(null);
    if (!swP) swP = navigator.serviceWorker.register('/sw.js', { scope: '/' })
      .then(() => navigator.serviceWorker.ready).then(reg => reg.active || null).catch(() => null);
    return swP;
  }
  // <video> requests only go through the service worker once it controls this page (on first registration, wait for it to take over)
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

  // ---- Ciphertext source: an address on the server / GitHub, or a local file the user chose (ciphertext downloaded from GitHub) ----
  async function cipherStream(src, onBytes) {
    let body;
    if (src.file) body = src.file.stream();
    else if (src.pieces) body = E2E.piecesStream({ ...src.pieces, first: src.url });   // Stored as pieces on GitHub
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
  // Decrypt into a plaintext stream. No second SHA-256 pass over the plaintext to check it: every record carries an HMAC (covering the content, index and "last record" flag),
  // so any changed byte, swapped record or truncated file makes decryption fail; computing SHA-256 as well would only make the download several times slower
  async function plainStream(src, info, onBytes) {
    const k = await E2E.keys(info.ck);
    return (await cipherStream(src, onBytes)).pipeThrough(E2E.decryptor(k, info.size, 0));
  }
  async function toBlob(src, info, onBytes) {
    // Read the stream ourselves (not new Response(stream).blob(): it turns decryption errors into a vague "Failed to fetch")
    const r = (await plainStream(src, info, onBytes)).getReader(), parts = [];
    for (;;) { const { done, value } = await r.read(); if (done) break; parts.push(value); }
    return new Blob(parts, { type: info.type || 'application/octet-stream' });
  }
  function saveBlob(blob, name) {
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name || 'download.bin'; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  // Open "Save as": must be called directly in the click handler (no await before it). Returns null if the user cancels
  async function pickFile(name) {
    try { return await g.showSaveFilePicker({ suggestedName: name || 'download.bin' }); }
    catch (e) { if (e && e.name === 'AbortError') return null; throw e; }
  }
  async function writeStream(handle, makeStream) {
    const w = await handle.createWritable();
    try { await (await makeStream()).pipeTo(w); }   // On an error pipeTo aborts the write, leaving no half-written file
    catch (e) { try { await w.abort(); } catch (_) {} await discard(handle); throw e; }
  }
  // Nothing was saved: remove the empty file "Save as" created (only if it really is empty)
  async function discard(handle) {
    try { if (handle && !(await handle.getFile()).size) await handle.remove(); } catch (_) {}
  }
  const writeTo = (handle, src, info, onBytes) => writeStream(handle, () => plainStream(src, info, onBytes));
  // Download created by the service worker (a hidden iframe opens path); returns { done }: settles when fully read, failed or cancelled
  function swDownload(path, id) {
    id = id || newId();
    const done = new Promise(res => waiters.set(id, res));
    const f = document.createElement('iframe'); f.hidden = true;
    f.src = path + (path.includes('?') ? '&' : '?') + 'n=' + id;
    document.body.append(f); setTimeout(() => f.remove(), 120000);
    return { done };
  }
  // Hand the download to the service worker: opens a hidden iframe; returns { done }: a Promise that settles when the download ends (or fails)
  async function viaSW(src, info) {
    const abs = u => u && new URL(u, location.href).href;
    const id = await swJob({ url: abs(src.url), file: src.file || null, cross: !!src.cross,
      pieces: src.pieces ? { n: src.pieces.n, api: abs(src.pieces.api), first: abs(src.url) } : null,
      ck: info.ck, size: info.size, sha: info.sha || '', name: info.name, mime: info.type || '' });
    if (!id) return null;
    return swDownload(`/__e2e/${id}/${encodeURIComponent(info.name || 'download.bin')}`, id);
  }
  // Address for playback / previews (decrypted on demand by the service worker); null when unavailable
  async function mediaUrl(src, info) {
    if (!await controlled()) return null;
    const id = await swJob({ url: new URL(src.url, location.href).href, cross: !!src.cross, inline: true, ck: info.ck, size: info.size, mime: info.type || '' });
    if (!id) return null;
    addEventListener('pagehide', () => { const w = navigator.serviceWorker.controller; if (w) w.postMessage({ type: 'drop', id }); });
    return `/__e2e/${id}/media`;
  }

  // ---- Multi-file shares (uncompressed zip): each file is a contiguous range of the plaintext ----
  // Gallery job for the service worker: afterwards /__e2e/<id>/i/<index>/<name> is that file (?dl=1 to download). null when unavailable
  async function galleryJob(src, info, items) {
    if (!await controlled()) return null;
    const id = await swJob({ url: new URL(src.url, location.href).href, inline: true, ck: info.ck, size: info.size,
      items: items.map(e => ({ off: e.off, len: e.size, type: e.type || '', name: e.name })) });
    if (!id) return null;
    addEventListener('pagehide', () => { const w = navigator.serviceWorker.controller; if (w) w.postMessage({ type: 'drop', id }); });
    return id;
  }
  // Without a service worker: fetch and decrypt the plaintext range [a, b] (inclusive) in the page (only the records covering it)
  async function rangeBlob(src, info, a, b, type) {
    if (b < a) return new Blob([], { type: type || '' });
    const k = await E2E.keys(info.ck), L = E2E.layout(info.size);
    const r0 = Math.floor(a / E2E.REC), r1 = Math.floor(b / E2E.REC), c0 = r0 * E2E.RS, c1 = r1 * E2E.RS + E2E.cipherLen(L, r1) - 1;
    const r = await fetch(src.url, { headers: { Range: `bytes=${c0}-${c1}` }, cache: 'no-store' });
    if (r.status !== 206 && !(r.status === 200 && c0 === 0)) throw new Error('HTTP ' + r.status);
    const plain = new Uint8Array(await new Response(r.body.pipeThrough(E2E.decryptor(k, info.size, r0, null, r1 + 1))).arrayBuffer());
    return new Blob([plain.subarray(a - r0 * E2E.REC, b - r0 * E2E.REC + 1)], { type: type || '' });
  }
  // Same, but decrypted into a stream as it's fetched (saving one file of a multi-file share with "Save as", without using memory)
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
  // Thumbnail bundle: opened with another key derived from CK; each thumbnail / preview is a range within it
  async function thumbPack(tok, ck, size) {
    const r = await fetch(`/api/share/${encodeURIComponent(tok)}/thumbs`, { cache: 'no-store' });
    if (!r.ok) return null;
    const k = await E2E.keys(await E2E.subKey(ck, 'thumbs'));
    return E2E.openBytes(k, E2E.unb64((await r.text()).trim()), size);
  }

  g.E2EDL = { MEM_CAP, MEDIA_CAP, IMAGE_CAP, isSafari, isMobile, canFSA, sw, pickFile, writeTo, writeStream, discard, viaSW, swDownload, rangeStream, toBlob, saveBlob, mediaUrl, plainStream,
    galleryJob, rangeBlob, thumbPack };
})(window);
