// QR code of a link, drawn in this browser: the link of an end-to-end encrypted share holds its key, so it can't go to an outside service.
// QR.svg(text) → an <svg> string (dark modules in currentColor, no margin), or '' if the text is too long.
// Only what links need: bytes, versions 1-10 (up to 271 bytes), error correction level L (the largest modules, easiest to scan from a screen).
(function (g) {
  'use strict';
  const TOTAL = [26, 44, 70, 100, 134, 172, 196, 242, 292, 346];   // codewords per version, data and error correction together
  const EC = [7, 10, 15, 20, 26, 18, 20, 24, 30, 18];              // error correction codewords per block
  const BLOCKS = [1, 1, 1, 1, 1, 2, 2, 2, 2, 4];
  const EXP = [], LOG = [];
  for (let i = 0, x = 1; i < 255; i++) { EXP[i] = EXP[i + 255] = x; LOG[x] = i; x = x << 1 ^ (x > 127 ? 285 : 0); }
  const mul = (a, b) => a && b ? EXP[LOG[a] + LOG[b]] : 0;

  // Reed-Solomon: the remainder of the data divided by the generator polynomial
  function errorCodes(data, n) {
    let gen = [1];
    for (let i = 0; i < n; i++) gen = [...gen, 0].map((v, j) => v ^ (j ? mul(gen[j - 1], EXP[i]) : 0));
    const rem = [...data, ...new Array(n).fill(0)];
    for (let i = 0; i < data.length; i++) { const f = rem[i]; if (f) for (let j = 0; j <= n; j++) rem[i + j] ^= mul(gen[j], f); }
    return rem.slice(data.length);
  }

  // Text → codewords in the order they are drawn
  function codewords(bytes, v) {
    const n = BLOCKS[v - 1], ec = EC[v - 1], room = TOTAL[v - 1] - n * ec;
    const bits = [], put = (val, len) => { while (len--) bits.push(val >> len & 1); };
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16); for (const b of bytes) put(b, 8);
    put(0, Math.min(4, room * 8 - bits.length)); while (bits.length % 8) bits.push(0);
    const data = []; for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    for (let pad = 236; data.length < room; pad ^= 236 ^ 17) data.push(pad);
    const parts = [], short = Math.floor(room / n), long = room % n;   // the last blocks may be one codeword longer
    for (let i = 0, at = 0; i < n; i++) { const len = short + (i >= n - long ? 1 : 0); parts.push(data.slice(at, at += len)); }
    const weave = list => { const out = []; for (let i = 0; i < Math.max(...list.map(p => p.length)); i++) for (const p of list) if (i < p.length) out.push(p[i]); return out; };
    return [...weave(parts), ...weave(parts.map(p => errorCodes(p, ec)))];
  }

  const MASKS = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => ((y >> 1) + Math.floor(x / 3)) % 2,
    (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];
  // How hard a pattern is to read: long runs, 2×2 squares, shapes like the corner marks, uneven dark and light
  function penalty(m) {
    const n = m.length; let p = 0, dark = 0;
    const line = s => { for (const r of s.match(/0{5,}|1{5,}/g) || []) p += r.length - 2; p += 40 * (s.match(/(?=10111010000|00001011101)/g) || []).length; };
    for (let y = 0; y < n; y++) {
      line(m[y].join('')); line(m.map(r => r[y]).join(''));
      for (let x = 0; x < n; x++) { dark += m[y][x]; if (x && y && m[y][x] === m[y - 1][x] && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x - 1]) p += 3; }
    }
    return p + 10 * Math.floor(Math.abs(dark * 20 / (n * n) - 10));
  }

  function matrix(bytes, v) {
    const n = 17 + 4 * v, base = Array.from({ length: n }, () => new Array(n).fill(null));
    const set = (m, x, y, on) => { if (x >= 0 && y >= 0 && x < n && y < n) m[y][x] = on ? 1 : 0; };
    // Corner marks with their light edge, timing lines, alignment marks
    for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); set(base, cx + dx, cy + dy, d !== 2 && d !== 4); }
    for (let i = 8; i < n - 8; i++) { set(base, i, 6, i % 2 === 0); set(base, 6, i, i % 2 === 0); }
    const marks = v === 1 ? [] : v < 7 ? [6, n - 7] : [6, (n - 1) / 2, n - 7];
    for (const cy of marks) for (const cx of marks) {
      if ((cx === 6 && cy === 6) || (cx === 6 && cy === n - 7) || (cx === n - 7 && cy === 6)) continue;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(base, cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
    const format = (m, mask) => {
      let r = 8 | mask; const data = r; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >> 9) * 0x537;   // 01 (level L) + mask
      const f = (data << 10 | r) ^ 0x5412, bit = i => f >> i & 1;
      for (let i = 0; i < 15; i++) {
        set(m, 8, i < 6 ? i : i < 8 ? i + 1 : n - 15 + i, bit(i));
        set(m, i < 8 ? n - 1 - i : i < 9 ? 7 : 14 - i, 8, bit(i));
      }
      set(m, 8, n - 8, 1);
    };
    format(base, 0);   // reserves the places
    if (v > 6) {
      let r = v; for (let i = 0; i < 12; i++) r = r << 1 ^ (r >> 11) * 0x1f25;
      for (let i = 0, f = v << 12 | r; i < 18; i++) { const a = n - 11 + i % 3, b = Math.floor(i / 3); set(base, a, b, f >> i & 1); set(base, b, a, f >> i & 1); }
    }
    // The data runs up and down in columns two wide, from the bottom right
    const words = codewords(bytes, v), free = [];
    for (let right = n - 1, up = true; right > 0; right -= 2, up = !up) {
      if (right === 6) right--;
      for (let i = 0; i < n; i++) for (const x of [right, right - 1]) { const y = up ? n - 1 - i : i; if (base[y][x] === null) free.push([x, y]); }
    }
    let best = null, least = Infinity;
    MASKS.forEach((mask, k) => {
      const m = base.map(r => r.slice());
      free.forEach(([x, y], i) => { m[y][x] = ((words[i >> 3] || 0) >> (7 - i % 8) & 1) ^ (mask(x, y) ? 0 : 1); });
      format(m, k);
      const p = penalty(m); if (p < least) { least = p; best = m; }
    });
    return best;
  }

  function svg(text) {
    const bytes = [...new TextEncoder().encode(text)];
    const v = TOTAL.findIndex((t, i) => bytes.length + (i < 9 ? 2 : 3) <= t - BLOCKS[i] * EC[i]) + 1;
    if (!v) return '';
    const m = matrix(bytes, v), n = m.length; let path = '';
    m.forEach((row, y) => { for (let x = 0; x < n; x++) if (row[x]) { let w = 1; while (row[x + w]) w++; path += `M${x} ${y}h${w}v1h-${w}z`; x += w; } });
    return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${path}"/></svg>`;
  }
  g.QR = { svg };
})(window);
