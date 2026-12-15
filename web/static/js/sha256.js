// Incremental SHA-256 (plain JavaScript). The browser's own crypto.subtle.digest only hashes data all at once, not while reading,
// so large files need this implementation. Written for speed: reads bytes directly, 32-bit integer math, no object per 64-byte block,
// and one update processes all complete blocks in a row (several times faster than the previous version).
(function (global) {
  'use strict';
  const K = new Int32Array([
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2,
  ]);

  // Process the n blocks p[off, off + n*64); the state is in H (Int32Array(8))
  function blocks(H, W, p, off, n) {
    let h0 = H[0], h1 = H[1], h2 = H[2], h3 = H[3], h4 = H[4], h5 = H[5], h6 = H[6], h7 = H[7];
    for (let blk = 0; blk < n; blk++, off += 64) {
      for (let i = 0, j = off; i < 16; i++, j += 4) W[i] = (p[j] << 24) | (p[j + 1] << 16) | (p[j + 2] << 8) | p[j + 3];
      for (let i = 16; i < 64; i++) {
        const x = W[i - 15], y = W[i - 2];
        const s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
        const s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) | 0;
      }
      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const t1 = (h + S1 + ((e & f) ^ (~e & g)) + K[i] + W[i]) | 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const t2 = (S0 + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0;
      h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
    }
    H[0] = h0; H[1] = h1; H[2] = h2; H[3] = h3; H[4] = h4; H[5] = h5; H[6] = h6; H[7] = h7;
  }

  class SHA256 {
    constructor() {
      this.h = new Int32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
      this.w = new Int32Array(64); this.buf = new Uint8Array(64); this.bufLen = 0; this.bytes = 0;
    }
    update(data) {
      const u = data instanceof Uint8Array ? data : new Uint8Array(data.buffer ? data.buffer : data, data.byteOffset || 0, data.byteLength);
      this.bytes += u.length; let off = 0;
      if (this.bufLen) {
        const n = Math.min(64 - this.bufLen, u.length);
        this.buf.set(u.subarray(0, n), this.bufLen); this.bufLen += n; off = n;
        if (this.bufLen < 64) return this;
        blocks(this.h, this.w, this.buf, 0, 1); this.bufLen = 0;
      }
      const n = (u.length - off) >> 6;
      if (n) { blocks(this.h, this.w, u, off, n); off += n * 64; }
      if (off < u.length) { this.buf.set(u.subarray(off), 0); this.bufLen = u.length - off; }
      return this;
    }
    digest() {
      const bitLen = this.bytes * 8, padLen = ((56 - (this.bufLen + 1) % 64) + 64) % 64;
      const tail = new Uint8Array(1 + padLen + 8); tail[0] = 0x80;
      const dv = new DataView(tail.buffer);
      dv.setUint32(tail.length - 8, Math.floor(bitLen / 0x100000000)); dv.setUint32(tail.length - 4, bitLen >>> 0);
      this.update(tail);
      let s = '';
      for (let i = 0; i < 8; i++) s += (this.h[i] >>> 0).toString(16).padStart(8, '0');
      return s;
    }
  }
  global.SHA256 = SHA256;  // Incremental hashing (computed alongside encryption during end-to-end encrypted uploads)
  global.sha256File = async function (file, onProgress) {
    const h = new SHA256(), chunkSize = 4 * 1024 * 1024; let offset = 0;
    while (offset < file.size) {
      const chunk = await file.slice(offset, offset + chunkSize).arrayBuffer();
      h.update(chunk); offset += chunk.byteLength;
      if (onProgress) onProgress(offset, file.size);
      await new Promise(r => setTimeout(r, 0));
    }
    return h.digest();
  };
})(typeof self !== 'undefined' ? self : window);  // Usable by both pages and the service worker
