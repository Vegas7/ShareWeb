// "Turn to dust" animation when a one-time share is destroyed: paint the elements that disappear onto a canvas (our own painter, no screenshot library),
// then break the picture into small particles that drift away on the wind from left to right, leaving a fading afterimage. With "reduce motion" set, it only fades out.
// Usage: await Snap.dust([el, ...])  — when it finishes these elements are hidden (visibility:hidden); the caller removes them.
(function (g) {
  'use strict';
  const reduced = () => g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MAX_PARTS = 36000;
  // Sine table for the particles' wobble (a few pixels, so 1024 steps per turn is plenty): cheaper than Math.sin / Math.cos per particle per frame
  const SIN = new Float32Array(1024); for (let i = 0; i < 1024; i++) SIN[i] = Math.sin(i / 1024 * 2 * Math.PI);
  const TURN = 1024 / (2 * Math.PI);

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
    els = els.filter(el => el && el.getClientRects().length);
    if (!els.length) return;
    if (reduced()) return fade(els);
    const rs = els.map(el => el.getBoundingClientRect());
    const L = Math.min(...rs.map(r => r.left)), T = Math.min(...rs.map(r => r.top));
    const R = Math.max(...rs.map(r => r.right)), Bt = Math.max(...rs.map(r => r.bottom));
    const W = Math.ceil(R - L), H = Math.ceil(Bt - T);
    if (W < 1 || H < 1) return fade(els);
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
    if (!bctx) return fade(els);
    bctx.scale(dpr, dpr); bctx.translate(0, padT);
    try { for (const el of els) await paint(bctx, el, L, T, 1); } catch (e) { return fade(els); }
    bctx.setTransform(1, 0, 0, 1, 0, 0); bctx.globalAlpha = 1;

    // Sample particles (in CSS pixels; with too many particles, make them bigger so phones stay smooth)
    let px;
    try { px = bctx.getImageData(0, Math.round(padT * dpr), Math.ceil(W * dpr), Math.ceil(H * dpr)); } catch (e) { return fade(els); }
    const pw = px.width, d = px.data, d32 = new Uint32Array(d.buffer, d.byteOffset, d.length >> 2);
    let filled = 0; for (let i = 3; i < d.length; i += 16) if (d[i] > 0) filled += 4;
    const B = Math.max(2, Math.ceil(Math.sqrt(filled / (dpr * dpr) / MAX_PARTS)));   // Particle size (CSS pixels)
    const xs = [], ys = [], cols = [], dl = [], vx = [], vy = [], lf = [], ph = [];
    const ph_ = px.height;
    for (let y = 0; y < H; y += B) for (let x = 0; x < W; x += B) {
      // Find the most opaque pixel in each cell, pixel by pixel: sampling only a few points misses 1-pixel lines (dividers, borders),
      // which then neither become particles nor get erased, leaving a dotted line at the end of the animation
      let i = -1, best = 0;
      const y1 = Math.min(ph_, Math.ceil((y + B) * dpr)), x1 = Math.min(pw, Math.ceil((x + B) * dpr));
      scan: for (let yy = Math.floor(y * dpr); yy < y1; yy++) for (let j = yy * pw + Math.floor(x * dpr), je = yy * pw + x1; j < je; j++) {
        const v = d32[j]; if (!v) continue;   // fully transparent (most of the area): one read per pixel
        const a = d[j * 4 + 3]; if (a > best) { best = a; i = j * 4; if (a === 255) break scan; }
      }
      if (best === 0) continue;
      xs.push(x); ys.push(y); cols.push(d[i], d[i + 1], d[i + 2], Math.max(d[i + 3], 120));
      dl.push(1500 * (0.72 * x / Math.max(W, 1) + 0.28 * noise(x, y, 26)) + Math.random() * 160);
      vx.push(0.05 + Math.random() * 0.11); vy.push(-(0.015 + Math.random() * 0.07));
      lf.push(900 + Math.random() * 700); ph.push(Math.random() * 6.283);
    }
    const n = xs.length; if (!n) return fade(els);
    const AFTER = 900;   // Afterimage: once the particles drift away, a faint grey-brown shadow stays in place and fades out after this long
    const LONGEST = 1600;   // The longest a particle lives (lf below is at most 1600 ms, the afterimage 900 ms)
    // Particles in order of when they set off, in typed arrays: each frame only visits those that are under way
    // (from lo, the first not yet finished, up to hi, the first not yet started; loA likewise for the afterimages) instead of all of them twice
    // Sort with the built-in numeric sort of a typed array (much faster than a comparison function): key = start time in 1/16 ms, then the index
    const ord = new Float64Array(n); for (let i = 0; i < n; i++) ord[i] = Math.floor(dl[i] * 16) * 65536 + i;
    ord.sort();
    const X = new Float32Array(n), Y = new Float32Array(n), D = new Float32Array(n), VX = new Float32Array(n), VY = new Float32Array(n),
      LF = new Float32Array(n), PH = new Float32Array(n), C = new Uint8Array(n * 4);
    let end = 0;
    for (let k = 0; k < n; k++) {
      const i = ord[k] % 65536;
      X[k] = xs[i]; Y[k] = ys[i] + padT; D[k] = dl[i]; VX[k] = vx[i]; VY[k] = vy[i]; LF[k] = lf[i]; PH[k] = ph[i];
      C[k * 4] = cols[i * 4]; C[k * 4 + 1] = cols[i * 4 + 1]; C[k * 4 + 2] = cols[i * 4 + 2]; C[k * 4 + 3] = cols[i * 4 + 3];
      end = Math.max(end, dl[i] + Math.max(lf[i], AFTER));
    }

    document.body.append(base, fx);
    for (const el of els) el.style.visibility = 'hidden';
    const fctx = fx.getContext('2d'), img = fctx.createImageData(fx.width, fx.height), fw = fx.width, fh = fx.height;
    const px32 = new Uint32Array(img.data.buffer);   // one write per pixel instead of four
    const LE = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;
    // Only the area drawn in (this frame and the last) is cleared and handed to the canvas, not the whole canvas
    let x0, y0, x1, y1, px0 = 0, py0 = 0, px1 = 0, py1 = 0;
    const put = (x, y, r, gg, b, a) => {
      if (x < 0 || y < 0 || x + B > fw || y + B > fh) return;
      const v = LE ? ((a << 24) | (b << 16) | (gg << 8) | r) >>> 0 : ((r << 24) | (gg << 16) | (b << 8) | a) >>> 0;
      for (let j = 0, o = y * fw + x; j < B; j++, o += fw) for (let q = 0; q < B; q++) px32[o + q] = v;
      if (x < x0) x0 = x; if (y < y0) y0 = y; if (x + B > x1) x1 = x + B; if (y + B > y1) y1 = y + B;
    };
    const cell = Math.ceil(B * dpr) + 1;
    await new Promise(res => {
      // Animation clock: moves at most 50 ms per frame, so if frames stop for a while (a system dialog in front, switching apps)
      // the animation carries on where it was instead of jumping to the end
      let t = 0, last = null, lo = 0, loA = 0, hi = 0;
      const frame = now => {
        if (last !== null) t += Math.min(now - last, 50);
        last = now;
        for (let y = py0; y < py1; y++) px32.fill(0, y * fw + px0, y * fw + px1);   // clear what the last frame drew
        x0 = fw; y0 = fh; x1 = 0; y1 = 0;
        while (lo < n && t - D[lo] > LONGEST) lo++;
        while (loA < n && t - D[loA] >= AFTER) loA++;
        // Particles setting off now: cut their cells out of the picture, all in one go
        const h0 = hi; while (hi < n && D[hi] <= t) hi++;
        if (hi > h0) {
          bctx.save(); bctx.globalCompositeOperation = 'destination-out'; bctx.beginPath();
          for (let k = h0; k < hi; k++) bctx.rect(Math.floor(X[k] * dpr), Math.floor(Y[k] * dpr), cell, cell);
          bctx.fill(); bctx.restore();
        }
        for (let k = loA; k < hi; k++) {   // Draw the afterimage first; the drifting particles are drawn over it
          const age = t - D[k];
          const q = age / AFTER, m = age < 250 ? age / 250 : 1, c = k * 4;
          put(X[k], Y[k], (C[c] + (138 - C[c]) * m + .5) | 0, (C[c + 1] + (120 - C[c + 1]) * m + .5) | 0, (C[c + 2] + (100 - C[c + 2]) * m + .5) | 0, (C[c + 3] * 0.55 * (1 - q) + .5) | 0);
        }
        for (let k = lo; k < hi; k++) {
          const age = t - D[k]; if (age > LF[k]) continue;
          const q = age / LF[k], m = Math.min(1, q * 1.6), c = k * 4;
          const x = X[k] + VX[k] * age + SIN[((age * 0.006 + PH[k]) * TURN) & 1023] * 3 * q;
          const y = Y[k] + VY[k] * age + SIN[((age * 0.004 + PH[k]) * TURN + 256) & 1023] * 2 * q;   // +256: cosine
          // The colour gradually turns into grey-brown dust while fading
          put(Math.round(x), Math.round(y), (C[c] + (138 - C[c]) * m + .5) | 0, (C[c + 1] + (120 - C[c + 1]) * m + .5) | 0, (C[c + 2] + (100 - C[c + 2]) * m + .5) | 0, (C[c + 3] * (1 - q * q) + .5) | 0);
        }
        // Hand the canvas the area that changed: last frame's (now cleared) together with this frame's
        const ux0 = Math.min(x0, px1 > px0 ? px0 : fw), uy0 = Math.min(y0, py1 > py0 ? py0 : fh), ux1 = Math.max(x1, px1), uy1 = Math.max(y1, py1);
        if (ux1 > ux0 && uy1 > uy0) fctx.putImageData(img, 0, 0, ux0, uy0, ux1 - ux0, uy1 - uy0);
        if (x1 > x0) { px0 = x0; py0 = y0; px1 = x1; py1 = y1; } else { px0 = py0 = px1 = py1 = 0; }
        if (t < end) requestAnimationFrame(frame); else res();
      };
      requestAnimationFrame(frame);
    });
    base.remove(); fx.remove();
  }

  g.Snap = { dust };
})(self);
