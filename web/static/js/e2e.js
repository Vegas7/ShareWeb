// ShareWeb 端到端加密 (浏览器页面和 service worker 共用)。
//
// 文件和文字在发送方浏览器里加密后才上传, 密钥只放在分享链接 # 后面 (浏览器不会把这部分发给服务器),
// 服务器、GitHub 镜像和任何拿到磁盘的人都只有密文。
//
// 存储格式 (每个分享一个随机 32 字节内容密钥 CK):
//   子密钥  enc = HMAC-SHA256(CK, "shareweb e2e enc"), mac = …"mac", iv = …"iv"
//   明文按 1 MiB 分成若干记录 (空文件也有一条空记录), 第 i 条记录:
//     IV_i  = HMAC-SHA256(iv, u32be(i)) 的前 16 字节 (由密钥推出, 外人无法预测; 同一份明文重传时密文完全相同, 便于续传)
//     C_i   = AES-256-CBC-PKCS7(enc, IV_i, 明文)
//     TAG_i = HMAC-SHA256(mac, u32be(i) | 是否最后一条(1 字节) | C_i)      (防篡改、防调换顺序、防截断)
//     存储  = C_i | TAG_i  (完整记录固定 1 MiB + 48 字节, 可以按记录随机读取, 视频拖动进度条用)
//   文件名 / 类型 / 大小 / 明文 SHA-256 以 JSON 用同样方式加密 (记录号 0xFFFFFFFF), 存在服务器的 e2e_meta 里。
//   选 AES-CBC + HMAC 而不是 AES-GCM: Windows PowerShell 5.1 只支持前者 (加密文本传输的解密脚本), 两边保持一套算法。
//
// 提取码: 发送方浏览器随机生成 (字母 + 数字, 去掉易混淆的 I L O U), 服务器从不知道提取码本身。
//   Argon2id(提取码, 站点盐, m=64 MiB, t=3, p=1) 输出 64 字节: 前 16 字节作为查找号交给服务器,
//   后 32 字节作为包装密钥, 用它加密 CK (记录号 0xFFFFFFFE) 存在服务器上。服务器要猜提取码, 每猜一次都得算一遍 Argon2。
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
  // 由 CK 推出另一把独立的内容密钥 (多文件分享的缩略图包用 label "thumbs", 与文件本身的记录互不相干)
  const subKey = (ck, label) => hmacRaw(ck, te.encode('shareweb e2e ' + label));
  // CK (32 字节) -> 三把子密钥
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
    // 文件信息 / 包装的密钥对不上 = 密钥或提取码不对; 文件内容的记录对不上 = 文件被改动或损坏 (密钥在打开文件信息时已核对过)
    if (!await subtle.verify('HMAC', k.mac, tag, tagInput(i, last, ct))) throw new E2EError(i >= IDX_WRAP ? 'bad_key' : 'checksum');
    return new Uint8Array(await subtle.decrypt({ name: 'AES-CBC', iv: await ivFor(k, i) }, k.enc, ct));
  }

  // 明文大小 -> 记录数 / 密文总大小; 每条记录的明文 / 密文长度
  function layout(size) {
    const n = Math.max(1, Math.ceil(size / REC)), lastPlain = size - (n - 1) * REC;
    return { n, lastPlain, total: (n - 1) * RS + ctLen(lastPlain) + TAG, size };
  }
  const plainLen = (L, i) => i < L.n - 1 ? REC : L.lastPlain;
  const cipherLen = (L, i) => i < L.n - 1 ? RS : ctLen(L.lastPlain) + TAG;

  // 同时处理几条记录: 浏览器的加密在后台线程里跑, 一次只交一条会让它和读文件、算哈希轮流空等。
  // 结果仍按顺序交出; 还没轮到的失败先不报 (轮到时 await 会抛出)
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

  // 加密 File/Blob 中密文的 [offset, offset+len) 一段 (上传分块用, 块边界不必与记录对齐)
  async function cipherSlice(k, blob, L, offset, len) {
    const end = Math.min(L.total, offset + len), parts = [], i0 = Math.floor(offset / RS);
    const i1 = Math.min(L.n, Math.ceil(end / RS));   // 记录 i 的密文从 i*RS 开始 (只有最后一条更短)
    const take = ordered(i1 - i0, j => sealAt(k, blob, L, i0 + j));
    for (let i = i0, pos = i0 * RS; i < i1; i++) {
      const [, rec] = await take();
      parts.push(rec.subarray(Math.max(0, offset - pos), Math.min(rec.length, end - pos)));
      pos += rec.length;
    }
    return new Blob(parts);
  }
  // 逐条加密整个文件 (上传前预先算密文的 SHA-256 用): onRecord(明文, 密文, 序号)
  async function eachRecord(k, blob, L, onRecord) {
    const take = ordered(L.n, i => sealAt(k, blob, L, i));
    for (let i = 0; i < L.n; i++) { const [p, rec] = await take(); await onRecord(p, rec, i); }
  }
  async function sealBytes(k, plain) {   // 整段放在内存里的数据 (文字分享)
    const L = layout(plain.length), parts = [];
    for (let i = 0; i < L.n; i++) parts.push(await seal(k, i, i === L.n - 1, plain.subarray(i * REC, i * REC + plainLen(L, i))));
    return cat(...parts);
  }

  // 按字节攒数据, 凑够一条记录再取出 (避免每来一小块就整段拷贝)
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
  // 解密流: 输入从第 first 条记录开始的密文, 输出明文 (到第 upto 条之前为止, 默认到文件末尾)。onRecord(明文) 可用来算 SHA-256
  function decryptor(k, size, first = 0, onRecord = null, upto = null) {
    const L = layout(size), q = new ByteQueue(), end = upto == null ? L.n : upto, pending = []; let i = first;
    // 同时解密最多 DEPTH 条记录, 按顺序输出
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

  // 文件名等信息 (只有持有密钥的人能看到)
  async function sealMeta(k, obj) { return b64(await seal(k, IDX_META, true, te.encode(JSON.stringify(obj)))); }
  async function openMeta(k, s) { return JSON.parse(td.decode(await open(k, IDX_META, true, unb64(s)))); }

  // ---- 提取码 ----
  function normalizeCode(s) {
    return String(s || '').toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  }
  const validCode = c => /^[0-9A-HJKMNP-TV-Z]{4,8}$/.test(c);
  function randomCode(len) {
    for (;;) {
      const r = g.crypto.getRandomValues(new Uint8Array(len));
      const c = Array.from(r, b => ALPHABET[b & 31]).join('');
      if (c !== '0000') return c;   // 0000 是使用说明页
    }
  }
  const fmtCode = c => c.length === 8 ? c.slice(0, 4) + '-' + c.slice(4) : c;  // 8 位分两组显示, 便于念和抄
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
  // 提取码 -> { lookup: 交给服务器的查找号 (hex), key: 包装密钥 }
  async function deriveCode(code, saltB64) {
    const hw = await argon();
    const out = await hw.argon2id({ password: normalizeCode(code), salt: unb64(saltB64), parallelism: ARGON.p,
      iterations: ARGON.t, memorySize: ARGON.m, hashLength: 64, outputType: 'binary' });
    return { lookup: hex(out.subarray(0, 16)), key: out.slice(32, 64) };
  }
  async function wrapKey(ck, codeKey) { return b64(await seal(await keys(codeKey), IDX_WRAP, true, ck)); }
  async function unwrapKey(wrapped, codeKey) { return open(await keys(codeKey), IDX_WRAP, true, unb64(wrapped)); }

  // 链接 # 后面: k=内容密钥 (base64url), c=提取码 (有的话)
  function parseFragment(hash) {
    const p = new URLSearchParams(String(hash || '').replace(/^#/, ''));
    let ck = null;
    try { const k = p.get('k'); if (k) { ck = unb64url(k); if (ck.length !== 32) ck = null; } } catch (e) { ck = null; }
    const c = normalizeCode(p.get('c') || '');
    return { ck, code: validCode(c) ? c : null };
  }
  const fragment = (ck, code) => '#k=' + b64url(ck) + (code ? '&c=' + code : '');

  // 「加密文本传输」用的旧格式容器 (SWE1, 见 app/crypto.py 和 0000 页的解密脚本), 用一把新的随机密钥在浏览器里生成
  async function legacyContainer(plain, filename, sha) {
    const key = g.crypto.getRandomValues(new Uint8Array(32)), iv = g.crypto.getRandomValues(new Uint8Array(16));
    const k = await subtle.importKey('raw', key, 'AES-CBC', false, ['encrypt']);
    const name = String(filename || '').replace(/[\r\n]/g, ' ').trim() || 'download.bin';
    const body = new Uint8Array(await subtle.encrypt({ name: 'AES-CBC', iv }, k, cat(te.encode(`${name}\n${sha}\n`), plain)));
    return { bytes: cat(te.encode('SWE1'), iv, body), key: b64(key) };
  }

  // GitHub 上切块存放的密文 (每块 39 MiB): 依次取各块拼成一个流。直链临时有效, 所以每块取之前才向服务器要
  // p: { n: 块数, api: 取第 i 块直链的地址前缀 (api + i -> { url }), first: 第一块的直链 (可选) }
  function piecesStream(p) {
    let i = 0, reader = null;
    async function openPiece(i) {
      let err;
      for (let attempt = 0; attempt < 3; attempt++) {   // 网络抖动: 每块最多试 3 次 (只在开始取这一块时重试)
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
