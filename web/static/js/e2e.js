// ShareWeb end-to-end encryption (shared by the pages and the service worker).
//
// Files and text are encrypted in the sender's browser before upload; the key is only in the share link after # (browsers never send that part to the server),
// so the server, the GitHub mirror and anyone who gets hold of the disk only have ciphertext.
//
// Storage format (each share has a random 32-byte content key CK):
//   subkeys  enc = HMAC-SHA256(CK, "shareweb e2e enc"), mac = …"mac", iv = …"iv"
//   the plaintext is split into 1 MiB records (an empty file has one empty record); record i:
//     IV_i  = first 16 bytes of HMAC-SHA256(iv, u32be(i)) (derived from the key, unpredictable to outsiders; re-uploading the same plaintext gives identical ciphertext, which allows resuming)
//     C_i   = AES-256-CBC-PKCS7(enc, IV_i, plaintext)
//     TAG_i = HMAC-SHA256(mac, u32be(i) | last-record flag (1 byte) | C_i)      (prevents tampering, reordering and truncation)
//     stored = C_i | TAG_i  (a full record is always 1 MiB + 48 bytes, so records can be read at random, e.g. when seeking in a video)
//   File name / type / size / plaintext SHA-256 are JSON encrypted the same way (record number 0xFFFFFFFF) and stored in the server's e2e_meta.
//   AES-CBC + HMAC rather than AES-GCM: Windows PowerShell 5.1 only supports the former (decryption script for encrypted text transfer), so both sides use one set of algorithms.
//
// Retrieve code: generated at random in the sender's browser (letters + digits, without the easily confused I L O U); the server never learns the code itself.
//   Argon2id(code, site salt, m=64 MiB, t=3, p=1) outputs 64 bytes: the first 16 go to the server as the lookup id,
//   the last 32 are the wrapping key, which encrypts CK (record number 0xFFFFFFFE) for storage on the server. To guess a code, the server must run Argon2 once per guess.
(function (g) {
  'use strict';
  const subtle = g.crypto.subtle;
  const te = new TextEncoder(), td = new TextDecoder();
  const REC = 1048576, TAG = 32, RS = REC + 16 + TAG;
  const IDX_META = 0xFFFFFFFF, IDX_WRAP = 0xFFFFFFFE;
  const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  const ARGON = { m: 65536, t: 3, p: 1 };

  class E2EError extends Error { constructor(code) { super(code); this.code = code; } }

  const u32 = i => { const b = new Uint8Array(4); new DataView(b.buffer).setUint32(0, i >>> 0); return b; };
  function cat(...parts) {
    let n = 0; for (const p of parts) n += p.length;
    const o = new Uint8Array(n); let k = 0;
    for (const p of parts) { o.set(p, k); k += p.length; }
    return o;
  }
  const hex = u => Array.from(u, b => b.toString(16).padStart(2, '0')).join('');
  function b64(u) { let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); }
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const b64url = u => b64(u).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unb64url = s => unb64(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));

  async function hmacRaw(keyRaw, data) {
    const k = await subtle.importKey('raw', keyRaw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    return new Uint8Array(await subtle.sign('HMAC', k, data));
  }
  // Derive another independent content key from CK (label "thumbs" for the thumbnail bundle of multi-file shares, unrelated to the file's own records)
  const subKey = (ck, label) => hmacRaw(ck, te.encode('shareweb e2e ' + label));
  // CK (32 bytes) -> three subkeys
  async function keys(ck) {
    const [e, m, v] = await Promise.all(['enc', 'mac', 'iv'].map(l => hmacRaw(ck, te.encode('shareweb e2e ' + l))));
    return {
      enc: await subtle.importKey('raw', e, 'AES-CBC', false, ['encrypt', 'decrypt']),
      mac: await subtle.importKey('raw', m, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']),
      iv: await subtle.importKey('raw', v, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']),
    };
  }
  const ivFor = async (k, i) => new Uint8Array(await subtle.sign('HMAC', k.iv, u32(i))).slice(0, 16);
  const ctLen = n => (Math.floor(n / 16) + 1) * 16;
  const tagInput = (i, last, ct) => cat(u32(i), Uint8Array.of(last ? 1 : 0), ct);

  async function seal(k, i, last, plain) {
    const ct = new Uint8Array(await subtle.encrypt({ name: 'AES-CBC', iv: await ivFor(k, i) }, k.enc, plain));
    const tag = new Uint8Array(await subtle.sign('HMAC', k.mac, tagInput(i, last, ct)));
    return cat(ct, tag);
  }
  async function open(k, i, last, rec) {
    if (rec.length < 16 + TAG) throw new E2EError('corrupt');
    const ct = rec.subarray(0, rec.length - TAG), tag = rec.subarray(rec.length - TAG);
    // File details / wrapped key don't check out = wrong key or code; a file content record doesn't check out = the file was changed or damaged (the key was already verified when opening the file details)
    if (!await subtle.verify('HMAC', k.mac, tag, tagInput(i, last, ct))) throw new E2EError(i >= IDX_WRAP ? 'bad_key' : 'checksum');
    return new Uint8Array(await subtle.decrypt({ name: 'AES-CBC', iv: await ivFor(k, i) }, k.enc, ct));
  }

  // Plaintext size -> record count / total ciphertext size; plaintext / ciphertext length of each record
  function layout(size) {
    const n = Math.max(1, Math.ceil(size / REC)), lastPlain = size - (n - 1) * REC;
    return { n, lastPlain, total: (n - 1) * RS + ctLen(lastPlain) + TAG, size };
  }
  const plainLen = (L, i) => i < L.n - 1 ? REC : L.lastPlain;
  const cipherLen = (L, i) => i < L.n - 1 ? RS : ctLen(L.lastPlain) + TAG;

  // Process several records at once: the browser's encryption runs on a background thread, and handing over one record at a time leaves it and the file reading / hashing waiting on each other.
  // Results still come out in order; a failure not yet due isn't reported early (the await throws when its turn comes)
  const DEPTH = 4;
  function ordered(count, job) {
    const pending = []; let next = 0;
    return async () => {
      while (next < count && pending.length < DEPTH) { const pr = job(next++); pr.catch(() => {}); pending.push(pr); }
      return pending.shift();
    };
  }
  const sealAt = (k, blob, L, i) => blob.slice(i * REC, i * REC + plainLen(L, i)).arrayBuffer()
    .then(b => { const p = new Uint8Array(b); return seal(k, i, i === L.n - 1, p).then(rec => [p, rec]); });

  // Encrypt the ciphertext range [offset, offset+len) of a File/Blob (for upload chunks; chunk boundaries needn't align with records)
  async function cipherSlice(k, blob, L, offset, len) {
    const end = Math.min(L.total, offset + len), parts = [], i0 = Math.floor(offset / RS);
    const i1 = Math.min(L.n, Math.ceil(end / RS));   // Record i's ciphertext starts at i*RS (only the last one is shorter)
    const take = ordered(i1 - i0, j => sealAt(k, blob, L, i0 + j));
    for (let i = i0, pos = i0 * RS; i < i1; i++) {
      const [, rec] = await take();
      parts.push(rec.subarray(Math.max(0, offset - pos), Math.min(rec.length, end - pos)));
      pos += rec.length;
    }
    return new Blob(parts);
  }
  // Encrypt the whole file record by record (to compute the ciphertext's SHA-256 before upload): onRecord(plaintext, ciphertext, index)
  async function eachRecord(k, blob, L, onRecord) {
    const take = ordered(L.n, i => sealAt(k, blob, L, i));
    for (let i = 0; i < L.n; i++) { const [p, rec] = await take(); await onRecord(p, rec, i); }
  }
  async function sealBytes(k, plain) {   // Data held entirely in memory (text shares)
    const L = layout(plain.length), parts = [];
    for (let i = 0; i < L.n; i++) parts.push(await seal(k, i, i === L.n - 1, plain.subarray(i * REC, i * REC + plainLen(L, i))));
    return cat(...parts);
  }

  // Collect bytes and take out a record once there's enough (avoids copying everything each time a small chunk arrives)
  class ByteQueue {
    constructor() { this.parts = []; this.length = 0; }
    push(u) { if (u.length) { this.parts.push(u); this.length += u.length; } }
    take(n) {
      const out = new Uint8Array(n); let k = 0;
      while (k < n) {
        const p = this.parts[0], m = Math.min(p.length, n - k);
        out.set(p.subarray(0, m), k); k += m;
        if (m === p.length) this.parts.shift(); else this.parts[0] = p.subarray(m);
      }
      this.length -= n; return out;
    }
  }
  // Decrypting stream: input is ciphertext starting at record first, output is plaintext (up to before record upto, by default to the end of the file). onRecord(plaintext) can be used to compute SHA-256
  function decryptor(k, size, first = 0, onRecord = null, upto = null) {
    const L = layout(size), q = new ByteQueue(), end = upto == null ? L.n : upto, pending = []; let i = first;
    // Decrypt up to DEPTH records at once, output in order
    const drain = async (ctl, keep) => {
      while (pending.length > keep) { const p = await pending.shift(); if (onRecord) onRecord(p); ctl.enqueue(p); }
    };
    return new TransformStream({
      async transform(chunk, ctl) {
        q.push(chunk instanceof Uint8Array ? chunk : new Uint8Array(chunk));
        while (i < end && q.length >= cipherLen(L, i)) {
          const pr = open(k, i, i === L.n - 1, q.take(cipherLen(L, i))); pr.catch(() => {});
          pending.push(pr); i++;
          if (pending.length >= DEPTH) await drain(ctl, DEPTH - 1);
        }
      },
      async flush(ctl) { await drain(ctl, 0); if (i < end || q.length) throw new E2EError('truncated'); },
    });
  }
  async function openBytes(k, cipher, size) {
    const L = layout(size); if (cipher.length !== L.total) throw new E2EError('corrupt');
    const parts = [];
    for (let i = 0, pos = 0; i < L.n; pos += cipherLen(L, i), i++) parts.push(await open(k, i, i === L.n - 1, cipher.subarray(pos, pos + cipherLen(L, i))));
    return cat(...parts);
  }

  // File name and other details (visible only to whoever holds the key)
  async function sealMeta(k, obj) { return b64(await seal(k, IDX_META, true, te.encode(JSON.stringify(obj)))); }
  async function openMeta(k, s) { return JSON.parse(td.decode(await open(k, IDX_META, true, unb64(s)))); }

  // ---- Retrieve codes ----
  function normalizeCode(s) {
    return String(s || '').toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  }
  const validCode = c => /^[0-9A-HJKMNP-TV-Z]{4,8}$/.test(c);
  function randomCode(len) {
    for (;;) {
      const r = g.crypto.getRandomValues(new Uint8Array(len));
      const c = Array.from(r, b => ALPHABET[b & 31]).join('');
      if (c !== '0000') return c;   // 0000 is the How-to page
    }
  }
  const fmtCode = c => c.length === 8 ? c.slice(0, 4) + '-' + c.slice(4) : c;  // 8 characters are shown in two groups, easier to read out and copy
  let argonP = null;
  function argon() {
    if (g.hashwasm) return Promise.resolve(g.hashwasm);
    if (!argonP) argonP = new Promise((res, rej) => {
      const src = '/static/js/vendor/argon2.umd.min.js?v=4.13.0';
      if (typeof importScripts === 'function') { importScripts(src); res(g.hashwasm); return; }
      const s = document.createElement('script'); s.src = src;
      s.onload = () => res(g.hashwasm); s.onerror = () => { argonP = null; rej(new Error('argon2 failed to load')); };
      document.head.append(s);
    });
    return argonP;
  }
  // Code -> { lookup: the lookup id sent to the server (hex), key: wrapping key }
  async function deriveCode(code, saltB64) {
    const hw = await argon();
    const out = await hw.argon2id({ password: normalizeCode(code), salt: unb64(saltB64), parallelism: ARGON.p,
      iterations: ARGON.t, memorySize: ARGON.m, hashLength: 64, outputType: 'binary' });
    return { lookup: hex(out.subarray(0, 16)), key: out.slice(32, 64) };
  }
  async function wrapKey(ck, codeKey) { return b64(await seal(await keys(codeKey), IDX_WRAP, true, ck)); }
  async function unwrapKey(wrapped, codeKey) { return open(await keys(codeKey), IDX_WRAP, true, unb64(wrapped)); }

  // After # in the link: k=content key (base64url), c=code (if there is one)
  function parseFragment(hash) {
    const p = new URLSearchParams(String(hash || '').replace(/^#/, ''));
    let ck = null;
    try { const k = p.get('k'); if (k) { ck = unb64url(k); if (ck.length !== 32) ck = null; } } catch (e) { ck = null; }
    const c = normalizeCode(p.get('c') || '');
    return { ck, code: validCode(c) ? c : null };
  }
  const fragment = (ck, code) => '#k=' + b64url(ck) + (code ? '&c=' + code : '');

  // Old-format container for "encrypted text transfer" (SWE1, see app/crypto.py and the decryption scripts on the 0000 page), built in the browser with a new random key
  async function legacyContainer(plain, filename, sha) {
    const key = g.crypto.getRandomValues(new Uint8Array(32)), iv = g.crypto.getRandomValues(new Uint8Array(16));
    const k = await subtle.importKey('raw', key, 'AES-CBC', false, ['encrypt']);
    const name = String(filename || '').replace(/[\r\n]/g, ' ').trim() || 'download.bin';
    const body = new Uint8Array(await subtle.encrypt({ name: 'AES-CBC', iv }, k, cat(te.encode(`${name}\n${sha}\n`), plain)));
    return { bytes: cat(te.encode('SWE1'), iv, body), key: b64(key) };
  }

  // Ciphertext stored as pieces on GitHub (39 MiB each): fetch the pieces in turn as one stream. Links are temporary, so each is requested from the server right before fetching that piece
  // p: { n: piece count, api: prefix of the address that returns piece i's link (api + i -> { url }), first: link to the first piece (optional) }
  function piecesStream(p) {
    let i = 0, reader = null;
    async function openPiece(i) {
      let err;
      for (let attempt = 0; attempt < 3; attempt++) {   // Network hiccups: up to 3 tries per piece (retried only when starting to fetch that piece)
        try {
          let url = i === 0 && attempt === 0 && p.first;
          if (!url) {
            const r = await fetch(p.api + i, { credentials: 'same-origin', cache: 'no-store' });
            if (r.status === 404) throw Object.assign(new Error('gone'), { code: 'gone' });
            if (!r.ok) throw new Error('HTTP ' + r.status);
            url = (await r.json()).url;
          }
          const r = await fetch(url, { credentials: 'omit', cache: 'no-store' });
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.body.getReader();
        } catch (e) {
          if (e.code === 'gone') throw e;
          err = e; await new Promise(res => setTimeout(res, 1000 * (attempt + 1)));
        }
      }
      throw err;
    }
    return new ReadableStream({
      async pull(ctl) {
        for (;;) {
          if (!reader) {
            if (i >= p.n) { ctl.close(); return; }
            reader = await openPiece(i); i++;
          }
          const { done, value } = await reader.read();
          if (done) { reader = null; continue; }
          ctl.enqueue(value); return;
        }
      },
      cancel(reason) { if (reader) return reader.cancel(reason); },
    });
  }

  g.E2E = { piecesStream, REC, RS, TAG, ALPHABET, ARGON, E2EError, keys, seal, open, layout, plainLen, cipherLen, cipherSlice, eachRecord,
    sealBytes, openBytes, decryptor, sealMeta, openMeta, normalizeCode, validCode, randomCode, fmtCode, deriveCode,
    wrapKey, unwrapKey, parseFragment, fragment, legacyContainer, subKey, b64, unb64, b64url, unb64url, hex, cat,
    newKey: () => g.crypto.getRandomValues(new Uint8Array(32)) };
})(typeof self !== 'undefined' ? self : this);
