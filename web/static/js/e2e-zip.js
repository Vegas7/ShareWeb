// Multi-file shares (end-to-end encrypted): the browser packs the chosen files into one zip itself (no compression, STORE), then encrypts and uploads it whole.
// The server then has just one ciphertext file; the file list (names, sizes, types, positions in the zip) is encrypted into e2e_meta,
// and image thumbnails and HEIC/TIFF previews go into a separate small bundle encrypted with another key derived from CK (see /api/share/{token}/thumbs).
// No compression: each file sits unchanged and contiguous in the zip, so the share page can decrypt one range to get that file (the gallery and single downloads rely on this).
// ZIP64 is used automatically above 4 GB, or when an offset passes 4 GB.
(function (g) {
  'use strict';
  const te = new TextEncoder();
  const MAX32 = 0xFFFFFFFF;
  const Z = { zip64At: MAX32 };   // Can be lowered in tests to exercise the ZIP64 path

  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crcUpdate(c, u) { for (let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 0xFF] ^ (c >>> 8); return c; }
  async function crc32(file, onBytes) {
    let c = 0xFFFFFFFF, done = 0;
    const r = file.stream().getReader();
    for (;;) { const { value, done: end } = await r.read(); if (end) break; c = crcUpdate(c, value); done += value.length; onBytes && onBytes(done); }
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  // Same naming rules as when the server zips (app/batches.py: _arcname / _zip_name)
  const BAD = /[\\/:*?"<>|\r\n\t]/g;
  function arcname(name, used) {
    let base = String(name || '').replace(/\\/g, '/').split('/').pop().replace(BAD, '_').trim().replace(/[. ]+$/, '');
    if (!base || base === '.' || base === '..') base = 'file';
    const split = b => { const i = b.lastIndexOf('.'); return i > 0 ? [b.slice(0, i), b.slice(i)] : [b, '']; };
    if (base.length > 180) { const [s, e] = split(base); base = s.slice(0, 160) + e.slice(0, 16); }
    let cand = base, i = 2;
    while (used.has(cand.toLowerCase())) { const [s, e] = split(base); cand = `${s} (${i})${e}`; i++; }
    used.add(cand.toLowerCase());
    return cand;
  }
  function zipName(files, zh) {
    const n = files.length, first = String(files[0] && files[0].name || '').split('/').pop().trim();
    let stem = first.includes('.') ? first.slice(0, first.lastIndexOf('.')) : first;
    stem = stem.replace(BAD, '_').trim().replace(/[. ]+$/, '').slice(0, 80);
    if (stem) return zh ? `${stem} 等 ${n} 个文件.zip` : `${stem} (${n} files).zip`;
    return zh ? `${n} 个文件.zip` : `${n} files.zip`;
  }

  function dosTime(ms) {
    const d = new Date(ms || Date.now()), y = Math.max(1980, d.getFullYear());
    return { time: (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date: ((y - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate() };
  }
  function buf(n) { const b = new Uint8Array(n); return [b, new DataView(b.buffer)]; }
  const set64 = (v, o, n) => { v.setUint32(o, n % 0x100000000, true); v.setUint32(o + 4, Math.floor(n / 0x100000000), true); };

  // files: array of File; crcs: their CRC-32s. Returns { blob, entries: [{name, size, type, off}], size }
  function build(files, crcs) {
    const used = new Set(), parts = [], central = [], entries = [];
    let pos = 0;
    files.forEach((f, i) => {
      const name = arcname(f.name || `file${i + 1}`, used), nb = te.encode(name), size = f.size, t = dosTime(f.lastModified);
      const z64 = size >= Z.zip64At || pos >= Z.zip64At;
      const [h, v] = buf(30 + nb.length + (z64 ? 20 : 0));
      v.setUint32(0, 0x04034b50, true); v.setUint16(4, z64 ? 45 : 20, true); v.setUint16(6, 0x0800, true); v.setUint16(8, 0, true);
      v.setUint16(10, t.time, true); v.setUint16(12, t.date, true); v.setUint32(14, crcs[i], true);
      v.setUint32(18, z64 ? MAX32 : size, true); v.setUint32(22, z64 ? MAX32 : size, true);
      v.setUint16(26, nb.length, true); v.setUint16(28, z64 ? 20 : 0, true); h.set(nb, 30);
      if (z64) { const o = 30 + nb.length; v.setUint16(o, 1, true); v.setUint16(o + 2, 16, true); set64(v, o + 4, size); set64(v, o + 12, size); }
      entries.push({ name, size, type: f.type || '', off: pos + h.length });
      // Central directory: fields over 4 GB go into the ZIP64 extra field (order: original size, compressed size, local header offset)
      const big = { size: size >= Z.zip64At, off: pos >= Z.zip64At };
      const ext = (big.size ? 16 : 0) + (big.off ? 8 : 0);
      const [c, cv] = buf(46 + nb.length + (ext ? 4 + ext : 0));
      cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 45, true); cv.setUint16(6, ext ? 45 : 20, true); cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true); cv.setUint16(12, t.time, true); cv.setUint16(14, t.date, true); cv.setUint32(16, crcs[i], true);
      cv.setUint32(20, big.size ? MAX32 : size, true); cv.setUint32(24, big.size ? MAX32 : size, true);
      cv.setUint16(28, nb.length, true); cv.setUint16(30, ext ? 4 + ext : 0, true); cv.setUint32(42, big.off ? MAX32 : pos, true);
      c.set(nb, 46);
      if (ext) { let o = 46 + nb.length; cv.setUint16(o, 1, true); cv.setUint16(o + 2, ext, true); o += 4;
        if (big.size) { set64(cv, o, size); set64(cv, o + 8, size); o += 16; } if (big.off) set64(cv, o, pos); }
      parts.push(h, f); central.push(c); pos += h.length + size;
    });
    const cdOff = pos, cdSize = central.reduce((a, c) => a + c.length, 0), n = files.length;
    parts.push(...central); pos += cdSize;
    if (cdOff >= Z.zip64At || n >= 0xFFFF) {
      const [r, rv] = buf(56);
      rv.setUint32(0, 0x06064b50, true); set64(rv, 4, 44); rv.setUint16(12, 45, true); rv.setUint16(14, 45, true);
      set64(rv, 24, n); set64(rv, 32, n); set64(rv, 40, cdSize); set64(rv, 48, cdOff);
      const [l, lv] = buf(20); lv.setUint32(0, 0x07064b50, true); set64(lv, 8, pos); lv.setUint32(16, 1, true);
      parts.push(r, l); pos += 76;
    }
    const [e, ev] = buf(22);
    ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, Math.min(n, 0xFFFF), true); ev.setUint16(10, Math.min(n, 0xFFFF), true);
    ev.setUint32(12, Math.min(cdSize, MAX32), true); ev.setUint32(16, cdOff >= Z.zip64At ? MAX32 : cdOff, true);
    parts.push(e); pos += 22;
    const blob = new Blob(parts, { type: 'application/zip' });
    return { blob, entries, size: blob.size };
  }

  // ---- Thumbnails and previews (made in the sender's browser; the server never sees the images) ----
  const WEB = /\.(jpe?g|jfif|pjpeg|png|apng|gif|webp|avif|bmp|ico|svg)$/i;   // Browsers can show these directly
  const CONVERT = /\.(heic|heif|tiff?)$/i;                                    // Converted to a preview if the sender's browser can decode them
  const NO_THUMB = /\.(svg|ico)$/i;
  const THUMB_PX = 400, PREVIEW_PX = 1600, MAX_SOURCE = 80 * 1024 * 1024;
  const THUMBS_CAP = 4 * 1024 * 1024;   // Cap for the whole thumbnail bundle (beyond it no more previews; further beyond, no more thumbnails)
  async function jpeg(file, px, q) {
    const bmp = await createImageBitmap(file);
    try {
      const s = Math.min(1, px / Math.max(bmp.width, bmp.height)), w = Math.max(1, Math.round(bmp.width * s)), h = Math.max(1, Math.round(bmp.height * s));
      const c = typeof OffscreenCanvas === 'function' ? new OffscreenCanvas(w, h) : Object.assign(document.createElement('canvas'), { width: w, height: h });
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(bmp, 0, 0, w, h);
      const b = c.convertToBlob ? await c.convertToBlob({ type: 'image/jpeg', quality: q }) : await new Promise(r => c.toBlob(r, 'image/jpeg', q));
      return new Uint8Array(await b.arrayBuffer());
    } finally { bmp.close && bmp.close(); }
  }
  // Set view for each file in the list (orig original / preview / null ordinary file) and build the thumbnail bundle. Returns a Uint8Array or null
  async function thumbs(files, entries, onStep) {
    const chunks = []; let total = 0;
    for (let i = 0; i < files.length; i++) {
      const f = files[i], e = entries[i]; onStep && onStep(i);
      e.view = WEB.test(e.name) ? 'orig' : null;
      if (!(WEB.test(e.name) || CONVERT.test(e.name)) || NO_THUMB.test(e.name) || f.size > MAX_SOURCE) continue;
      try {
        const t = await jpeg(f, THUMB_PX, 0.8);
        if (total + t.length > THUMBS_CAP) continue;
        e.thumb = [total, t.length]; chunks.push(t); total += t.length;
        if (CONVERT.test(e.name)) {
          const p = await jpeg(f, PREVIEW_PX, 0.85);
          if (total + p.length <= THUMBS_CAP) { e.preview = [total, p.length]; e.view = 'preview'; chunks.push(p); total += p.length; }
        }
      } catch (err) { /* The browser can't decode it (e.g. HEIC in Chrome): no thumbnail, treat as an ordinary file */ }
    }
    if (!chunks.length) return null;
    const out = new Uint8Array(total); let k = 0; for (const c of chunks) { out.set(c, k); k += c.length; }
    return out;
  }

  g.E2EZIP = { Z, crc32, build, thumbs, zipName, arcname };
})(window);
