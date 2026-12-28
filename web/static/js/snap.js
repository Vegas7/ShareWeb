// "Turn to dust" animation when a one-time share is destroyed: paint the elements that disappear onto a canvas (our own painter, no screenshot library),
// then break the picture into small particles that drift away on the wind from left to right, leaving a fading afterimage. With "reduce motion" set, it only fades out.
// Usage: await Snap.dust([el, ...], { band, start, late })  — these elements are hidden (visibility:hidden) as soon as the picture is in place; the caller removes them.
// band: the coloured band behind them, which turns to dust in the same sweep. start(): the animation begins. late(): only the last specks are still flying (called once, always).
(function (g) {
  'use strict';
  const reduced = () => g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MAX_PARTS = 36000, MAX_BAND = 48000, LATE = 2150;
  // Sine table for the particles' wobble (a few pixels, so 1024 steps per turn is plenty): cheaper than Math.sin / Math.cos per particle per frame
  const SIN = new Float32Array(1024); for (let i = 0; i < 1024; i++) SIN[i] = Math.sin(i / 1024 * 2 * Math.PI);
  const TURN = 1024 / (2 * Math.PI), WX = 0.006 * TURN, WY = 0.004 * TURN;

  function parseColor(c) {
    const m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return null;
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);
    return { a: p.length > 3 ? p[3] : 1 };
  }
  const visible = c => { const p = parseColor(c); return p && p.a > 0; };
  function rrect(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath(); ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  // ---- Paint elements onto the canvas (backgrounds, borders, text, inline SVG icons) ----
  // Everything is lined up with the screen's pixels the way the browser does it (snap), so the picture that replaces the page looks the same
  let snap = v => v;
  function box(ctx, x, y, w, h, rad) { const l = snap(x), t = snap(y); rrect(ctx, l, t, snap(x + w) - l, snap(y + h) - t, rad); }
  // Lines drawn with ::before / ::after (the dividers between the details)
  function paintPseudo(ctx, el, which, x, y) {
    const cs = getComputedStyle(el, which);
    if (cs.content === 'none' || cs.content === 'normal' || cs.display === 'none' || cs.position !== 'absolute' || !visible(cs.backgroundColor)) return;
    const w = parseFloat(cs.width), h = parseFloat(cs.height); if (!w || !h) return;
    ctx.fillStyle = cs.backgroundColor;
    box(ctx, x + (parseFloat(cs.left) || 0), y + (parseFloat(cs.top) || 0), w, h, parseFloat(cs.borderTopLeftRadius) || 0); ctx.fill();
  }
  // An element painted solid on a sheet of its own, just big enough for it: { c, x, y } with the place it belongs in ctx, in screen pixels
  function sheet(ctx, el, ox, oy) {
    const r = el.getBoundingClientRect(), m = ctx.getTransform(), x = Math.floor((r.left - ox) * m.a + m.e) - 2, y = Math.floor((r.top - oy) * m.a + m.f) - 2;
    const c = document.createElement('canvas'); c.width = Math.ceil(r.width * m.a) + 5; c.height = Math.ceil(r.height * m.a) + 5;
    const cx = c.getContext('2d'); cx.setTransform(m.a, 0, 0, m.a, m.e - x, m.f - y);
    paint(cx, el, ox, oy, 1, true); return { c, x, y };
  }
  function paint(ctx, el, ox, oy, alpha, solid) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const op = parseFloat(cs.opacity) || 0; if (alpha * op <= 0.01) return;
    if (op < 1 && !solid && el.firstElementChild) {   // half-transparent as a whole (a disabled button): painted solid on a sheet of its own, then laid on
      const { c, x, y } = sheet(ctx, el, ox, oy);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = alpha * op; ctx.drawImage(c, x, y); ctx.restore(); return;
    }
    if (!solid) alpha *= op;
    const r = el.getBoundingClientRect(), x = r.left - ox, y = r.top - oy;
    ctx.globalAlpha = alpha;
    const rad = parseFloat(cs.borderTopLeftRadius) || 0;
    if (r.width && r.height && visible(cs.backgroundColor)) { ctx.fillStyle = cs.backgroundColor; box(ctx, x, y, r.width, r.height, rad); ctx.fill(); }
    const bw = ['Top', 'Right', 'Bottom', 'Left'].map(s => [parseFloat(cs['border' + s + 'Width']) || 0, cs['border' + s + 'Color']]);
    if (bw.every(b => b[0] === bw[0][0] && b[1] === bw[0][1]) && bw[0][0] > 0 && visible(bw[0][1])) {
      ctx.strokeStyle = bw[0][1]; ctx.lineWidth = bw[0][0];
      rrect(ctx, x + bw[0][0] / 2, y + bw[0][0] / 2, r.width - bw[0][0], r.height - bw[0][0], rad); ctx.stroke();
    } else {
      const [t, rt, b, l] = bw;
      const side = (w, c, sx, sy, sw, sh) => { if (w > 0 && visible(c)) { ctx.fillStyle = c; const l = snap(sx), tp = snap(sy); ctx.fillRect(l, tp, sw === w ? w : snap(sx + sw) - l, sh === w ? w : snap(sy + sh) - tp); } };
      side(t[0], t[1], x, y, r.width, t[0]); side(b[0], b[1], x, y + r.height - b[0], r.width, b[0]);
      side(l[0], l[1], x, y, l[0], r.height); side(rt[0], rt[1], x + r.width - rt[0], y, rt[0], r.height);
    }
    if (cs.position !== 'static') { paintPseudo(ctx, el, '::before', x, y); paintPseudo(ctx, el, '::after', x, y); }
    if (el instanceof SVGSVGElement) { const img = icons.get(el); if (img) try { ctx.drawImage(img, snap(x), snap(y), r.width, r.height); } catch (e) {} return; }
    if (el.tagName === 'IMG') { try { if (el.complete) ctx.drawImage(el, x, y, r.width, r.height); } catch (e) {} return; }
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'VIDEO' || el.tagName === 'AUDIO') return;
    for (const n of el.childNodes) {
      if (n.nodeType === 3) paintText(ctx, n, cs, ox, oy, alpha);
      else if (n.nodeType === 1) paint(ctx, n, ox, oy, alpha);
    }
  }

  // Icons have to be turned into pictures first, which takes a moment each: all at once, before painting
  let icons = new Map();
  function loadIcons(els) {
    icons = new Map();
    return Promise.all(els.flatMap(el => [...el.querySelectorAll('svg')]).map(el => {
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) return null;
      const c = el.cloneNode(true), color = getComputedStyle(el).color;
      c.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      c.setAttribute('width', r.width); c.setAttribute('height', r.height); c.style.color = color;
      const xml = new XMLSerializer().serializeToString(c).replace(/currentColor/g, color), img = new Image();
      return new Promise(res => {
        img.onload = () => { icons.set(el, img); res(); }; img.onerror = () => res();
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
      });
    }));
  }

  function paintText(ctx, node, cs, ox, oy, alpha) {
    const text = node.data; if (!text.trim()) return;
    const tt = cs.textTransform, fix = s => tt === 'uppercase' ? s.toUpperCase() : tt === 'lowercase' ? s.toLowerCase() : s;
    // Drawn at the size in screen pixels (not drawn small and scaled up), which is how the browser does it: same letter shapes, same spacing
    const tf = ctx.getTransform(), z = tf.a;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${parseFloat(cs.fontSize) * z}px ${cs.fontFamily}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : parseFloat(cs.letterSpacing) * z + 'px';
    ctx.fillStyle = cs.color; ctx.globalAlpha = alpha; ctx.textBaseline = 'alphabetic';
    const range = document.createRange();
    const draw = (s, rect) => {
      if (!rect.width) return;
      const m = ctx.measureText(s), a = m.fontBoundingBoxAscent, d = m.fontBoundingBoxDescent, w = rect.width * z, h = rect.height * z;
      // Browsers round a font's height above and below the line: Chrome to screen pixels, Safari to CSS pixels. Take the one that gives this line's height
      const rnd = u => [Math.round(a / u) * u, Math.round(d / u) * u], fine = rnd(1), css = rnd(z);
      const [asc, desc] = Math.abs(css[0] + css[1] - h) < Math.abs(fine[0] + fine[1] - h) ? css : fine;
      const base = (rect.top - oy) * z + tf.f + (a != null ? (h - asc - desc) / 2 + asc : h * 0.78);
      const k = m.width ? w / m.width : 1;   // Small differences in font metrics: stretch to the actual laid-out width so it lines up
      ctx.save(); ctx.translate((rect.left - ox) * z + tf.e, Math.round(base)); if (k > 0.75 && k < 1.33 && Math.abs(k - 1) > 0.004) ctx.scale(k, 1); ctx.fillText(s, 0, 0); ctx.restore();
    };
    const re = /\S+/g; let m;
    while ((m = re.exec(text))) {
      range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
      const rects = range.getClientRects();
      if (rects.length === 1) { draw(fix(m[0]), rects[0]); continue; }
      for (let i = 0; i < m[0].length; i++) {   // A word broken across lines (file names, checksums): paint character by character
        range.setStart(node, m.index + i); range.setEnd(node, m.index + i + 1);
        const rc = range.getClientRects(); if (rc.length) draw(fix(m[0][i]), rc[0]);
      }
    }
    ctx.restore();
  }

  // The coloured band: "radial-gradient(W% H% at X% Y%, colour, transparent S%), linear-gradient(Adeg, colour, colour)"
  function paintBand(ctx, css, x, y, w, h) {
    const col = css.match(/rgba?\([^)]*\)/g) || [], lin = /linear-gradient\(([\d.]+)deg/.exec(css);
    const rad = /radial-gradient\(([\d.]+)% ([\d.]+)% at ([\d.]+)% ([\d.]+)%/.exec(css), stop = /([\d.]+)%\), linear/.exec(css);
    if (!lin || !rad || col.length < 4) return false;
    const a = lin[1] * Math.PI / 180, sx = Math.sin(a), sy = -Math.cos(a), len = (Math.abs(w * sx) + Math.abs(h * sy)) / 2, mx = x + w / 2, my = y + h / 2;
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    // Drawn under what is there already, so the top layer goes first
    const rx = w * rad[1] / 100, ry = h * rad[2] / 100, glow = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    glow.addColorStop(0, col[0]); glow.addColorStop((stop ? +stop[1] : 75) / 100, col[0].replace(/rgba?\(([^,]+),([^,]+),([^,)]+).*/, 'rgba($1,$2,$3,0)'));
    const flat = ctx.createLinearGradient(mx - sx * len, my - sy * len, mx + sx * len, my + sy * len);
    flat.addColorStop(0, col[col.length - 2]); flat.addColorStop(1, col[col.length - 1]);
    ctx.save(); ctx.translate(x + w * rad[3] / 100, y + h * rad[4] / 100); ctx.scale(1, ry / rx);
    ctx.fillStyle = glow; ctx.fillRect(-2 * w, -2 * h * rx / ry, 4 * w, 4 * h * rx / ry); ctx.restore();
    ctx.fillStyle = flat; ctx.fillRect(x, y, w, h); ctx.restore();
    return true;
  }
  // The soft shadow of the sheet of paper (filter: drop-shadow) belongs to the band's picture: it darkens the colour, it isn't dust of its own
  function paintShadows(ctx, els, ox, oy, scale) {
    for (const el of els) for (const e of el.querySelectorAll('.sh-doc')) {
      const m = /drop-shadow\((rgba?\([^)]*\)) ([-\d.]+)px ([-\d.]+)px ([\d.]+)px\)/.exec(getComputedStyle(e).filter); if (!m || !e.getClientRects().length) continue;
      const { c, x, y } = sheet(ctx, e, ox, oy), far = ctx.canvas.width + c.width;   // the sheet itself is drawn outside the canvas, so only its shadow lands in the picture
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.shadowColor = m[1]; ctx.shadowOffsetX = m[2] * scale + far; ctx.shadowOffsetY = m[3] * scale; ctx.shadowBlur = m[4] * 2 * scale;
      ctx.drawImage(c, x - far, y); ctx.restore();
    }
  }

  function hash(x, y) { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
  function noise(x, y, s) {
    const gx = x / s, gy = y / s, ix = Math.floor(gx), iy = Math.floor(gy), fx = gx - ix, fy = gy - iy;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }

  function fade(els) {
    return new Promise(res => {
      for (const el of els) { el.style.transition = 'opacity .35s'; el.style.opacity = '0'; }
      setTimeout(() => { for (const el of els) el.style.visibility = 'hidden'; res(); }, 380);
    });
  }

  async function dust(els, opt = {}) {
    let lateDone = false;
    const late = () => { if (!lateDone) { lateDone = true; if (opt.late) opt.late(); } };
    els = els.filter(el => el && el.getClientRects().length);
    const band = opt.band && opt.band.getClientRects().length ? opt.band : null, all = band ? [...els, band] : els;
    const plain = async () => { if (opt.start) opt.start(); await fade(all); late(); };
    if (!els.length) return late();
    if (reduced()) return plain();
    const dpr = Math.min(4, g.devicePixelRatio || 1), vw = document.documentElement.clientWidth;
    // The canvas starts on a whole screen pixel, also at zoom levels such as 125 %; otherwise the browser would blur it
    let step = 1; while (step < 8 && Math.abs(step * dpr - Math.round(step * dpr)) > 0.001) step++;
    const down = (v, s) => Math.floor((v + s) / step) * step - s;
    const rs = all.map(el => el.getBoundingClientRect());
    // Only what can be seen (and a little around it): a long page costs no more than a short one
    const L = down(Math.max(-scrollX, Math.min(...rs.map(r => r.left))), scrollX), T = down(Math.max(-100, Math.min(...rs.map(r => r.top))), scrollY);
    const R = Math.min(vw, Math.max(...rs.map(r => r.right))), Bt = Math.min(g.innerHeight + 100, Math.max(...rs.map(r => r.bottom)));
    const W = Math.ceil(R - L), H = Math.ceil(Bt - T);
    if (W < 1 || H < 1) return plain();
    // Extra canvas room to the right and above for the drifting particles (without leaving the window)
    const padT = Math.max(0, Math.floor(Math.min(140, T + scrollY) / step) * step), padR = Math.max(0, Math.min(220, vw - R));
    const ow = W + padR, oh = H + padT + 20;
    const mk = scale => {
      const c = document.createElement('canvas'); c.width = Math.floor(ow * scale); c.height = Math.floor(oh * scale);
      Object.assign(c.style, { position: 'absolute', left: (L + scrollX) + 'px', top: (T + scrollY - padT) + 'px', width: c.width / scale + 'px', height: c.height / scale + 'px', pointerEvents: 'none', zIndex: 60 });
      c.setAttribute('aria-hidden', 'true'); return c;
    };
    const base = mk(dpr), fx = mk(1);
    const bctx = base.getContext('2d');
    if (!bctx) return plain();
    // Particles are sampled from a copy at one pixel per CSS pixel: far less to read back than the sharp picture itself
    const sample = () => {
      const c = document.createElement('canvas'); c.width = W; c.height = H;
      const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high';
      x.drawImage(base, 0, padT * dpr, W * dpr, H * dpr, 0, 0, W, H);
      return x.getImageData(0, 0, W, H).data;
    };
    snap = v => Math.round(v * dpr) / dpr;
    let d, all8 = null, bh = 0, by = 0;   // d: the elements alone; all8: with the band under them; by..bh: the band's rows
    try {
      bctx.save(); bctx.scale(dpr, dpr); bctx.translate(0, padT);
      // Paint only the part that becomes particles: on a page longer than the window, whatever landed in the extra room around it would never be erased
      bctx.beginPath(); bctx.rect(0, 0, W, H); bctx.clip();
      // Colours still changing (the button that was just switched off) settle first, so the picture doesn't differ from the page
      const moving = els.flatMap(el => el.getAnimations ? el.getAnimations({ subtree: true }) : []).map(x => x.finished);
      await Promise.all([loadIcons(els), Promise.race([Promise.allSettled(moving), new Promise(r => setTimeout(r, 300))])]);
      for (const el of els) paint(bctx, el, L, T, 1);
      d = sample();
      if (band) {
        const r = band.getBoundingClientRect();
        bctx.globalAlpha = 1; bctx.globalCompositeOperation = 'destination-over';
        paintShadows(bctx, els, L, T, dpr);
        if (paintBand(bctx, getComputedStyle(band).backgroundImage, r.left - L, r.top - T, r.width, r.height)) { all8 = sample(); by = Math.max(0, Math.floor(r.top - T)); bh = Math.min(H, Math.round(r.bottom - T)); }
      }
    } catch (e) { return plain(); }
    bctx.restore();

    // Particles (in CSS pixels; with too many of them, make them bigger so phones stay smooth). The plain colour of the band uses bigger cells
    // than the elements in it: K instead of B, each throwing off a speck a little smaller than itself
    let filled = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) filled++;
    const B = Math.max(2, Math.ceil(Math.sqrt(filled / MAX_PARTS))), K = B * Math.max(2, Math.ceil(Math.sqrt(W * (bh - by) / MAX_BAND) / B)), KS = Math.min(K - 1, 4);
    const max = Math.ceil(W / B) * Math.ceil(H / B), xs = new Uint16Array(max), ys = new Uint16Array(max), dl = new Float32Array(max), ce = new Uint8Array(max), co = new Uint8Array(max * 4);
    let n = 0;
    const add = (x, y, size, src, i) => {
      xs[n] = x; ys[n] = y; ce[n] = size; co[n * 4] = src[i]; co[n * 4 + 1] = src[i + 1]; co[n * 4 + 2] = src[i + 2]; co[n * 4 + 3] = Math.max(src[i + 3], 120);
      dl[n++] = 1500 * (0.72 * x / Math.max(W, 1) + 0.28 * noise(x, y, 26)) + Math.random() * 160;
    };
    // The most opaque pixel of a cell (-1: empty). Every pixel is looked at: checking only a few points misses 1-pixel lines (dividers, borders),
    // which then neither become particles nor get erased, leaving a dotted line at the end of the animation
    const pick = (x, y, size) => {
      let i = -1, best = 0;
      const y1 = Math.min(H, y + size), x1 = Math.min(W, x + size);
      for (let yy = y; yy < y1; yy++) for (let j = (yy * W + x) * 4 + 3, je = (yy * W + x1) * 4; j < je; j += 4) if (d[j] > best) { best = d[j]; i = j - 3; if (best === 255) return i; }
      return i;
    };
    const y0b = all8 ? Math.floor(by / K) * K : H, y1b = all8 ? bh : H;
    const small = (ya, yb, xa, xb) => { for (let y = ya; y < yb; y += B) for (let x = xa; x < xb; x += B) {
      const i = pick(x, y, B);
      if (all8 && y >= by && y < bh) add(x, y, B, all8, i < 0 ? (y * W + x) * 4 : i); else if (i >= 0) add(x, y, B, d, i);
    } };
    if (!all8) small(0, H, 0, W);
    else {
      small(0, y0b, 0, W);
      let y = y0b;
      for (; y + K <= y1b; y += K) for (let x = 0; x < W; x += K) {
        if (y >= by && pick(x, y, K) < 0) add(x, y, K, all8, (y * W + x) * 4); else small(y, y + K, x, Math.min(W, x + K));
      }
      small(y, H, 0, W);
    }
    if (!n) return plain();
    const AFTER = 900;   // Afterimage: once the particles drift away, a faint grey-brown shadow stays in place and fades out after this long
    const LONGEST = 1600;   // The longest a particle lives (LF below is at most 1600 ms, the afterimage 900 ms)
    // Particles in order of when they set off, in typed arrays: each frame only visits those that are under way
    // (from lo, the first not yet finished, up to hi, the first not yet started; loA likewise for the afterimages) instead of all of them twice
    // Sort with the built-in numeric sort of a typed array (much faster than a comparison function): key = start time in 1/16 ms, then the index
    const IDX = 1048576, ord = new Float64Array(n); for (let i = 0; i < n; i++) ord[i] = Math.floor(dl[i] * 16) * IDX + i;
    ord.sort();
    const X = new Float32Array(n), Y = new Float32Array(n), D = new Float32Array(n), VX = new Float32Array(n), VY = new Float32Array(n),
      LF = new Float32Array(n), PH = new Float32Array(n), C = new Uint8Array(n * 4), Z = new Uint8Array(n);
    let end = 0;
    for (let k = 0; k < n; k++) {
      const i = ord[k] % IDX;
      X[k] = xs[i]; Y[k] = ys[i] + padT; D[k] = dl[i]; Z[k] = ce[i];
      VX[k] = 0.05 + Math.random() * 0.11; VY[k] = -(0.015 + Math.random() * 0.07); LF[k] = 900 + Math.random() * 700; PH[k] = Math.random() * 1024;
      C[k * 4] = co[i * 4]; C[k * 4 + 1] = co[i * 4 + 1]; C[k * 4 + 2] = co[i * 4 + 2]; C[k * 4 + 3] = co[i * 4 + 3];
      end = Math.max(end, D[k] + Math.max(LF[k], AFTER));
    }
    const lastStart = D[n - 1];

    const fctx = fx.getContext('2d'), img = fctx.createImageData(fx.width, fx.height), fw = fx.width, fh = fx.height;
    document.body.append(base, fx);
    for (const el of all) el.style.visibility = 'hidden';
    if (opt.start) opt.start();
    const px32 = new Uint32Array(img.data.buffer);   // one write per pixel instead of four
    const LE = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;
    // Colour bytes in this order in a pixel; everything ends up grey-brown (138, 120, 100), and from then on only the opacity changes
    const [sr, sg, sb, sa] = LE ? [0, 8, 16, 24] : [24, 16, 8, 0], DUST = (138 << sr) | (120 << sg) | (100 << sb);
    let px0 = 0, py0 = 0, px1 = 0, py1 = 0;   // the area drawn in the last frame: only that and this frame's is cleared and handed to the canvas
    await new Promise(res => {
      // Animation clock: if frames stop for a while (a system dialog in front, switching apps) the animation carries on where it was instead of jumping
      // to the end. Shorter gaps are a device that can't keep up (a very large window without a graphics card): they count in full, so it doesn't take longer there
      let t = 0, last = null, lo = 0, loA = 0, hi = 0, cleared = false, slow = 0;
      const frame = now => {
        if (last !== null) t += now - last < 300 ? now - last : 50;
        last = now;
        const t0 = performance.now(), thin = slow > 5;   // a device that can't keep up: from now on only every other speck of the band
        for (let y = py0; y < py1; y++) px32.fill(0, y * fw + px0, y * fw + px1);   // clear what the last frame drew
        let x0 = fw, y0 = fh, x1 = 0, y1 = 0;
        while (lo < n && t - D[lo] > LONGEST) lo++;
        while (loA < n && t - D[loA] >= AFTER) loA++;
        // Particles setting off now: cut their cells out of the picture
        for (; hi < n && D[hi] <= t; hi++) { const w = Math.ceil(Z[hi] * dpr) + 1; bctx.clearRect(Math.floor(X[hi] * dpr), Math.floor(Y[hi] * dpr), w, w); }
        if (!cleared && t > lastStart) { cleared = true; base.remove(); }   // the picture is used up
        // First the afterimages, then the drifting particles over them. This is the hot loop: tens of thousands of rounds per frame, so no function calls in it
        for (let pass = 0; pass < 2; pass++) for (let k = pass ? lo : loA; k < hi; k++) {
          if (thin && k & 1 && Z[k] > B) continue;
          const age = t - D[k]; let x = X[k], y = Y[k], size = Z[k], m, a;
          if (pass) {
            const life = LF[k]; if (age > life) continue;
            const q = age / life, w = PH[k];
            x = (x + VX[k] * age + SIN[(age * WX + w) & 1023] * 3 * q + .5) | 0;
            y = (y + VY[k] * age + SIN[(age * WY + w + 256) & 1023] * 2 * q + .5) | 0;   // +256: cosine
            if (size > B) size = KS;
            m = q * 1.6; a = 1 - q * q;
          } else { m = age / 250; a = 0.55 * (1 - age / AFTER); }
          const xe = x + size, ye = y + size;
          if (x < 0 || y < 0 || xe > fw || ye > fh) continue;
          // The colour gradually turns into grey-brown dust while fading
          const c = k * 4; let v = ((C[c + 3] * a + .5) | 0) << sa;
          if (m >= 1) v |= DUST;
          else { const r = C[c], gg = C[c + 1], b = C[c + 2]; v |= ((r + (138 - r) * m + .5) | 0) << sr | ((gg + (120 - gg) * m + .5) | 0) << sg | ((b + (100 - b) * m + .5) | 0) << sb; }
          for (let o = y * fw + x, oe = ye * fw; o < oe; o += fw) for (let q = o, qe = o + size; q < qe; q++) px32[q] = v;
          if (x < x0) x0 = x; if (y < y0) y0 = y; if (xe > x1) x1 = xe; if (ye > y1) y1 = ye;
        }
        // Hand the canvas the area that changed: last frame's (now cleared) together with this frame's
        const ux0 = Math.min(x0, px1 > px0 ? px0 : fw), uy0 = Math.min(y0, py1 > py0 ? py0 : fh), ux1 = Math.max(x1, px1), uy1 = Math.max(y1, py1);
        if (ux1 > ux0 && uy1 > uy0) fctx.putImageData(img, 0, 0, ux0, uy0, ux1 - ux0, uy1 - uy0);
        if (x1 > x0) { px0 = x0; py0 = y0; px1 = x1; py1 = y1; } else { px0 = py0 = px1 = py1 = 0; }
        if (performance.now() - t0 > 13) slow++;
        if (t >= LATE) late();
        if (t < end) requestAnimationFrame(frame); else res();
      };
      requestAnimationFrame(frame);
    });
    base.remove(); fx.remove(); late();
  }

  g.Snap = { dust };
})(self);
