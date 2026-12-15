// "Turn to dust" animation when a one-time share is destroyed: paint the elements that disappear onto a canvas (our own painter, no screenshot library),
// then break the picture into small particles that drift away on the wind from left to right, leaving a fading afterimage. With "reduce motion" set, it only fades out.
// Usage: await Snap.dust([el, ...])  — when it finishes these elements are hidden (visibility:hidden); the caller removes them.
(function (g) {
  'use strict';
  const reduced = () => g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MAX_PARTS = 36000;
  const stat = {};   // What the last run did (read by share.js for a temporary diagnostic report)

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
  async function paint(ctx, el, ox, oy, alpha) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    alpha *= parseFloat(cs.opacity) || 0; if (alpha <= 0.01) return;
    const r = el.getBoundingClientRect(), x = r.left - ox, y = r.top - oy;
    ctx.globalAlpha = alpha;
    const rad = parseFloat(cs.borderTopLeftRadius) || 0;
    if (r.width && r.height && visible(cs.backgroundColor)) { ctx.fillStyle = cs.backgroundColor; rrect(ctx, x, y, r.width, r.height, rad); ctx.fill(); }
    const bw = ['Top', 'Right', 'Bottom', 'Left'].map(s => [parseFloat(cs['border' + s + 'Width']) || 0, cs['border' + s + 'Color']]);
    if (bw.every(b => b[0] === bw[0][0] && b[1] === bw[0][1]) && bw[0][0] > 0 && visible(bw[0][1])) {
      ctx.strokeStyle = bw[0][1]; ctx.lineWidth = bw[0][0];
      rrect(ctx, x + bw[0][0] / 2, y + bw[0][0] / 2, r.width - bw[0][0], r.height - bw[0][0], rad); ctx.stroke();
    } else {
      const [t, rt, b, l] = bw;
      const side = (w, c, sx, sy, sw, sh) => { if (w > 0 && visible(c)) { ctx.fillStyle = c; ctx.fillRect(sx, sy, sw, sh); } };
      side(t[0], t[1], x, y, r.width, t[0]); side(b[0], b[1], x, y + r.height - b[0], r.width, b[0]);
      side(l[0], l[1], x, y, l[0], r.height); side(rt[0], rt[1], x + r.width - rt[0], y, rt[0], r.height);
    }
    if (el instanceof SVGSVGElement) { await paintSvg(ctx, el, cs, x, y, r, alpha); return; }
    if (el.tagName === 'IMG') { try { if (el.complete) ctx.drawImage(el, x, y, r.width, r.height); } catch (e) {} return; }
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'VIDEO' || el.tagName === 'AUDIO') return;
    for (const n of el.childNodes) {
      if (n.nodeType === 3) paintText(ctx, n, cs, ox, oy, alpha);
      else if (n.nodeType === 1) await paint(ctx, n, ox, oy, alpha);
    }
  }

  function paintSvg(ctx, el, cs, x, y, r, alpha) {
    if (!r.width || !r.height) return;
    const c = el.cloneNode(true);
    c.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    c.setAttribute('width', r.width); c.setAttribute('height', r.height); c.style.color = cs.color;
    const xml = new XMLSerializer().serializeToString(c).replace(/currentColor/g, cs.color);
    const img = new Image();
    return new Promise(res => {
      img.onload = () => { ctx.globalAlpha = alpha; try { ctx.drawImage(img, x, y, r.width, r.height); } catch (e) {} res(); };
      img.onerror = () => res();
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
    });
  }

  function paintText(ctx, node, cs, ox, oy, alpha) {
    const text = node.data; if (!text.trim()) return;
    const tt = cs.textTransform, fix = s => tt === 'uppercase' ? s.toUpperCase() : tt === 'lowercase' ? s.toLowerCase() : s;
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
    ctx.fillStyle = cs.color; ctx.globalAlpha = alpha; ctx.textBaseline = 'alphabetic';
    const range = document.createRange();
    const draw = (s, rect) => {
      if (!rect.width) return;
      const m = ctx.measureText(s), asc = m.fontBoundingBoxAscent, desc = m.fontBoundingBoxDescent;
      const base = asc != null ? rect.top - oy + (rect.height - asc - desc) / 2 + asc : rect.top - oy + rect.height * 0.78;
      const k = m.width ? rect.width / m.width : 1;   // Small differences in font metrics: stretch to the actual laid-out width so it lines up
      ctx.save(); ctx.translate(rect.left - ox, base); if (k > 0.75 && k < 1.33) ctx.scale(k, 1); ctx.fillText(s, 0, 0); ctx.restore();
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

  async function dust(els) {
    for (const k in stat) delete stat[k];
    stat.stage = 'start'; stat.hidden = document.hidden ? 1 : 0; stat.focus = document.hasFocus() ? 1 : 0;
    els = els.filter(el => el && el.getClientRects().length);
    if (!els.length) { stat.stage = 'noels'; return; }
    if (reduced()) { stat.stage = 'reduced'; return fade(els); }
    const rs = els.map(el => el.getBoundingClientRect());
    const L = Math.min(...rs.map(r => r.left)), T = Math.min(...rs.map(r => r.top));
    const R = Math.max(...rs.map(r => r.right)), Bt = Math.max(...rs.map(r => r.bottom));
    const W = Math.ceil(R - L), H = Math.ceil(Bt - T);
    stat.w = W; stat.h = H; stat.dpr = g.devicePixelRatio || 1;
    if (W < 1 || H < 1) { stat.stage = 'empty'; return fade(els); }
    // Extra canvas room to the right and above for the drifting particles (without leaving the window)
    const padT = Math.min(140, T + scrollY), padR = Math.max(0, Math.min(220, document.documentElement.clientWidth - R));
    const ow = W + padR, oh = H + padT + 20, dpr = Math.min(2, g.devicePixelRatio || 1);
    const mk = (scale) => {
      const c = document.createElement('canvas'); c.width = Math.ceil(ow * scale); c.height = Math.ceil(oh * scale);
      Object.assign(c.style, { position: 'absolute', left: (L + scrollX) + 'px', top: (T + scrollY - padT) + 'px', width: ow + 'px', height: oh + 'px', pointerEvents: 'none', zIndex: 60 });
      c.setAttribute('aria-hidden', 'true'); return c;
    };
    const base = mk(dpr), fx = mk(1);
    const bctx = base.getContext('2d');
    if (!bctx) { stat.stage = 'noctx'; return fade(els); }
    stat.stage = 'paint';
    bctx.scale(dpr, dpr); bctx.translate(0, padT);
    try { for (const el of els) await paint(bctx, el, L, T, 1); } catch (e) { stat.stage = 'paint-err'; stat.err = String(e && e.message || e); return fade(els); }
    bctx.setTransform(1, 0, 0, 1, 0, 0); bctx.globalAlpha = 1;

    // Sample particles (in CSS pixels; with too many particles, make them bigger so phones stay smooth)
    let px;
    try { px = bctx.getImageData(0, Math.round(padT * dpr), Math.ceil(W * dpr), Math.ceil(H * dpr)); } catch (e) { stat.stage = 'read-err'; stat.err = String(e && e.message || e); return fade(els); }
    const pw = px.width, d = px.data;
    let filled = 0; for (let i = 3; i < d.length; i += 16) if (d[i] > 0) filled += 4;
    const B = Math.max(2, Math.ceil(Math.sqrt(filled / (dpr * dpr) / MAX_PARTS)));   // Particle size (CSS pixels)
    const xs = [], ys = [], cols = [], dl = [], vx = [], vy = [], lf = [], ph = [];
    const ph_ = px.height;
    for (let y = 0; y < H; y += B) for (let x = 0; x < W; x += B) {
      // Find the most opaque pixel in each cell, pixel by pixel: sampling only a few points misses 1-pixel lines (dividers, borders),
      // which then neither become particles nor get erased, leaving a dotted line at the end of the animation
      let i = -1, best = 0;
      const y1 = Math.min(ph_, Math.ceil((y + B) * dpr)), x1 = Math.min(pw, Math.ceil((x + B) * dpr));
      for (let yy = Math.floor(y * dpr); yy < y1; yy++) for (let j = (yy * pw + Math.floor(x * dpr)) * 4, je = (yy * pw + x1) * 4; j < je; j += 4)
        if (d[j + 3] > best) { best = d[j + 3]; i = j; }
      if (best === 0) continue;
      xs.push(x); ys.push(y); cols.push(d[i], d[i + 1], d[i + 2], Math.max(d[i + 3], 120));
      dl.push(1500 * (0.72 * x / Math.max(W, 1) + 0.28 * noise(x, y, 26)) + Math.random() * 160);
      vx.push(0.05 + Math.random() * 0.11); vy.push(-(0.015 + Math.random() * 0.07));
      lf.push(900 + Math.random() * 700); ph.push(Math.random() * 6.283);
    }
    const n = xs.length; stat.n = n; if (!n) { stat.stage = 'nopix'; return fade(els); }
    const AFTER = 900;   // Afterimage: once the particles drift away, a faint grey-brown shadow stays in place and fades out after this long
    let end = 0; for (let i = 0; i < n; i++) end = Math.max(end, dl[i] + Math.max(lf[i], AFTER));

    document.body.append(base, fx);
    for (const el of els) el.style.visibility = 'hidden';
    const fctx = fx.getContext('2d'), img = fctx.createImageData(fx.width, fx.height), buf = img.data, fw = fx.width, fh = fx.height;
    const gone = new Uint8Array(n);
    const put = (x, y, r, gg, b, a) => {
      if (x < 0 || y < 0 || x + B > fw || y + B > fh) return;
      for (let j = 0; j < B; j++) { let o = ((y + j) * fw + x) * 4; for (let q = 0; q < B; q++, o += 4) { buf[o] = r; buf[o + 1] = gg; buf[o + 2] = b; buf[o + 3] = a; } }
    };
    stat.stage = 'run'; stat.frames = 0; stat.gap = 0;
    const t0 = performance.now();
    await new Promise(res => {
      // Animation clock: moves at most 50 ms per frame, so if frames stop for a while (a system dialog in front, switching apps)
      // the animation carries on where it was instead of jumping to the end
      let t = 0, last = null;
      const frame = now => {
        if (last !== null) { const dt = now - last; stat.gap = Math.max(stat.gap, Math.round(dt)); t += Math.min(dt, 50); }
        last = now; stat.frames++; buf.fill(0);
        for (let i = 0; i < n; i++) {   // Draw the afterimage first; the drifting particles are drawn over it
          const age = t - dl[i]; if (age < 0 || age >= AFTER) continue;
          if (!gone[i]) { gone[i] = 1; bctx.clearRect(Math.floor(xs[i] * dpr), Math.floor((ys[i] + padT) * dpr), Math.ceil(B * dpr) + 1, Math.ceil(B * dpr) + 1); }
          const k = age / AFTER, m = Math.min(1, age / 250), c = i * 4;
          put(xs[i], ys[i] + padT, cols[c] + (138 - cols[c]) * m, cols[c + 1] + (120 - cols[c + 1]) * m, cols[c + 2] + (100 - cols[c + 2]) * m, cols[c + 3] * 0.55 * (1 - k));
        }
        for (let i = 0; i < n; i++) {
          const age = t - dl[i]; if (age < 0) continue;
          if (!gone[i]) { gone[i] = 1; bctx.clearRect(Math.floor(xs[i] * dpr), Math.floor((ys[i] + padT) * dpr), Math.ceil(B * dpr) + 1, Math.ceil(B * dpr) + 1); }
          if (age > lf[i]) continue;
          const k = age / lf[i], m = Math.min(1, k * 1.6);
          const x = xs[i] + vx[i] * age + Math.sin(age * 0.006 + ph[i]) * 3 * k;
          const y = ys[i] + padT + vy[i] * age + Math.cos(age * 0.004 + ph[i]) * 2 * k;
          const c = i * 4;   // The colour gradually turns into grey-brown dust while fading
          put(Math.round(x), Math.round(y), cols[c] + (138 - cols[c]) * m, cols[c + 1] + (120 - cols[c + 1]) * m, cols[c + 2] + (100 - cols[c + 2]) * m, cols[c + 3] * (1 - k * k));
        }
        fctx.putImageData(img, 0, 0);
        if (t < end) requestAnimationFrame(frame); else res();
      };
      requestAnimationFrame(frame);
    });
    base.remove(); fx.remove();
    stat.stage = 'done'; stat.ms = Math.round(performance.now() - t0); stat.hidden2 = document.hidden ? 1 : 0; stat.focus2 = document.hasFocus() ? 1 : 0;
  }

  g.Snap = { dust, stat };
})(self);
