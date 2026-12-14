I18N.add({
  en: {
    'share.pageTitle': 'Shared content · ShareWeb',
    'share.textName': 'Text content',
    'share.validUntil': 'Valid until {d}',
    'share.textTitle': 'Text share ✓',
    'share.sha': 'SHA-256 checksum',
    'share.code': 'Share code',
    'share.clickToCopy': 'Click to copy',
    'share.copyText': 'Copy all text',
    'share.copiedText': 'Text copied ✓',
    'share.imageTitle': 'Image share ✓',
    'share.copyImage': '📋 Copy image to clipboard',
    'share.copiedImage': 'Image copied ✓',
    'share.noImageClipboard': 'This browser can\'t copy images. Use "Download directly", or long-press / right-click the image to copy it.',
    'share.videoTitle': 'Video share ✓',
    'share.audioTitle': 'Audio share ✓',
    'share.fileTitle': 'File share ✓',
    'share.fileMeta': '{size} · Valid until {d} · Downloaded {n} times',
    'share.download': '⬇️ Download directly',
    'share.mediaFallback': 'This format can\'t be played in the browser (common for <b>.mkv / .avi / .wmv / .flv</b>, or <b>.mov / .mp4</b> encoded with <b>H.265/HEVC</b>).<br>Download it and play it with a local player such as <b>VLC / PotPlayer</b>.',
    'enc.title': 'Encrypted text transfer',
    'enc.desc': 'For networks that block file downloads. The file is delivered as AES-256 encrypted text and restored with the ShareWeb decryption script (code 0000).',
    'enc.textBtn': 'Copy encrypted text',
    'enc.copyKey': 'Copy key',
    'enc.howTitle': 'To restore the file:',
    'enc.step1': 'Get the decryption script: on the home page, enter code <b>0000</b> and copy the script into a file named <code>ShareWeb-Decrypt.bat</code>.',
    'enc.step2': 'Paste the encrypted text into a new <code>.txt</code> file and save it.',
    'enc.step3': 'Drag the <code>.txt</code> file onto <code>ShareWeb-Decrypt.bat</code> and paste the key when prompted. The original file is restored and its SHA-256 checksum is verified.',
    'enc.generating': 'Generating…',
    'enc.fetching': 'Retrieving and encrypting the file…',
    'enc.encoding': 'Encoding…',
    'enc.done': 'Ready. Copy the encrypted text below, save it as a .txt file, and restore it with the decryption script.',
    'enc.generated': 'Generated ✓',
    'enc.failed': 'Could not generate the encrypted text: {msg}',
    'enc.fetchFailed': 'the request failed',
    'enc.copyAll': 'Copy all encrypted text',
    'enc.parts': 'Because of its size, the encrypted text is split into {n} parts. Copy them <b>in order</b> and paste them one after another into the same .txt file.',
    'enc.part': 'Part {i} / {n}',
    'enc.copyPart': 'Copy this part',
    'gh.title': 'Download via GitHub',
    'gh.desc': 'Downloads the file from GitHub’s servers, for networks that allow GitHub but not this site.',
    'gh.tag': 'Mirror',
    'gh.btn': 'Download via GitHub',
    'gh.open': 'Open download',
    'gh.note': 'This link is valid for a few minutes. If it expires, request a new one with the button above.',
    'gh.loading': 'Fetching…',
    'gh.preparing': 'Preparing the file on GitHub… large files can take a minute or two.',
    'gh.renamed': 'GitHub removes non-ASCII characters from the names of large files, so this file will be saved as “{name}”. Rename it to “{orig}” after downloading.',
    'gh.unavailable': 'The GitHub download is currently unavailable. Please try again later.',
    'gh.done': 'Link ready ✓',
    'gh.failed': 'Could not get a GitHub link: {msg}',
    'bundle.galleryTitle': 'Gallery · {n} images ✓',
    'bundle.filesTitle': '{n} files ✓',
    'bundle.images': 'Images · {n}',
    'bundle.files': 'Other files · {n}',
    'bundle.downloadAll': '⬇️ Download all (.zip)',
    'bundle.copy': '📋 Copy',
    'bundle.copied': 'Copied ✓',
    'bundle.download': '⬇️ Download',
    'bundle.downloadOne': 'Download',
    'bundle.prev': 'Previous',
    'bundle.next': 'Next',
    'bundle.close': 'Close',
    'bundle.noPreview': 'No preview',
    'bundle.github': 'GitHub',
    'bundle.ghLoading': 'Fetching…',
    'bundle.ghOpen': 'Open the GitHub download',
    'bundle.ghReady': 'The GitHub download should open in a new tab. If it doesn\'t, use this link (it expires in a few minutes):',
  },
  zh: {
    'share.pageTitle': '共享内容 · ShareWeb',
    'share.textName': '文本内容',
    'share.validUntil': '有效至 {d}',
    'share.textTitle': '文字共享 ✓',
    'share.sha': 'SHA-256 校验码',
    'share.code': '提取码',
    'share.clickToCopy': '点击复制',
    'share.copyText': '复制全部文字',
    'share.copiedText': '已复制文字 ✓',
    'share.imageTitle': '图片共享 ✓',
    'share.copyImage': '📋 复制图片到剪贴板',
    'share.copiedImage': '已复制图片 ✓',
    'share.noImageClipboard': '此浏览器不支持复制图片，请用“直接下载”，或长按/右键复制。',
    'share.videoTitle': '视频共享 ✓',
    'share.audioTitle': '音频共享 ✓',
    'share.fileTitle': '文件共享 ✓',
    'share.fileMeta': '{size} · 有效至 {d} · 已下载 {n} 次',
    'share.download': '⬇️ 直接下载',
    'share.mediaFallback': '此格式无法在浏览器直接在线播放（常见于 <b>.mkv / .avi / .wmv / .flv</b>，或 <b>H.265/HEVC</b> 编码的 <b>.mov / .mp4</b>）。<br>请用下面的<b>下载</b>模块保存后，用本地播放器（如 <b>VLC / PotPlayer</b>）观看。',
    'enc.title': '加密文本传输',
    'enc.desc': '适用于禁止下载文件的网络。文件以 AES-256 加密文本的形式传递，再用 ShareWeb 解密脚本（提取码 0000）还原。',
    'enc.textBtn': '复制加密文本',
    'enc.copyKey': '复制密钥',
    'enc.howTitle': '还原步骤：',
    'enc.step1': '获取解密脚本：在首页输入提取码 <b>0000</b>，将脚本复制到名为 <code>ShareWeb-Decrypt.bat</code> 的文件中。',
    'enc.step2': '将加密文本粘贴到新建的 <code>.txt</code> 文件中并保存。',
    'enc.step3': '将 <code>.txt</code> 文件拖到 <code>ShareWeb-Decrypt.bat</code> 上，按提示粘贴密钥。原文件将被还原，并自动校验 SHA-256。',
    'enc.generating': '正在生成…',
    'enc.fetching': '正在获取并加密文件…',
    'enc.encoding': '正在编码…',
    'enc.done': '已生成。请复制下方的加密文本，保存为 .txt 文件，再用解密脚本还原。',
    'enc.generated': '已生成 ✓',
    'enc.failed': '加密文本生成失败：{msg}',
    'enc.fetchFailed': '请求失败',
    'enc.copyAll': '复制全部加密文本',
    'enc.parts': '加密文本较大，已分为 {n} 块。请<b>按顺序</b>复制，依次粘贴到同一个 .txt 文件中。',
    'enc.part': '第 {i} / {n} 块',
    'enc.copyPart': '复制此块',
    'gh.title': '通过 GitHub 下载',
    'gh.desc': '从 GitHub 的服务器下载文件，适用于可以访问 GitHub、但无法访问本站的网络。',
    'gh.tag': '镜像',
    'gh.btn': '通过 GitHub 下载',
    'gh.open': '打开下载',
    'gh.note': '该链接在几分钟内有效，过期后可点击上方按钮重新获取。',
    'gh.loading': '正在获取…',
    'gh.preparing': '正在将文件准备到 GitHub…大文件可能需要一两分钟。',
    'gh.renamed': 'GitHub 会去除大文件名中的非 ASCII 字符（如中文），文件将保存为“{name}”，下载后请重命名为“{orig}”。',
    'gh.unavailable': 'GitHub 下载暂不可用，请稍后重试。',
    'gh.done': '已获取 ✓',
    'gh.failed': '无法获取 GitHub 链接：{msg}',
    'bundle.galleryTitle': '图库 · {n} 张图片 ✓',
    'bundle.filesTitle': '{n} 个文件 ✓',
    'bundle.images': '图片 · {n}',
    'bundle.files': '其他文件 · {n}',
    'bundle.downloadAll': '⬇️ 全部下载（.zip）',
    'bundle.copy': '📋 复制',
    'bundle.copied': '已复制 ✓',
    'bundle.download': '⬇️ 下载',
    'bundle.downloadOne': '下载',
    'bundle.prev': '上一张',
    'bundle.next': '下一张',
    'bundle.close': '关闭',
    'bundle.noPreview': '无法预览',
    'bundle.github': 'GitHub 下载',
    'bundle.ghLoading': '正在获取…',
    'bundle.ghOpen': '打开 GitHub 下载',
    'bundle.ghReady': 'GitHub 下载会在新标签页打开；若没有打开，请点这个链接（几分钟后失效）：',
  },
});
// 一次性分享 (第一次下载后删除)
I18N.add({
  en: {
    'once.file': 'One-time share: it is deleted after the first complete download. Previews are turned off.',
    'once.bundle': 'One-time share: only "Download all" is available, and the share is deleted after it.',
    'once.text': 'One-time share: this text has been opened. Only this browser can open it again, until {d}; then it is deleted. Copy it before you leave.',
    'once.retry': 'Downloading. If it didn’t work, you can try again in this browser for {m} minutes; after that this share is deleted.',
    'once.claimed': 'You have downloaded this one-time share. You can download it again in this browser until {d}; then it is deleted.',
    'once.taken': 'Someone has already downloaded this one-time share.',
    'once.retryGh': 'The GitHub link counts as the one download: only this browser can get it again, for {m} minutes. Then the share and its GitHub copy are deleted.',
  },
  zh: {
    'once.file': '一次性分享：第一次完整下载后删除，不提供在线预览。',
    'once.bundle': '一次性分享：只能「全部下载」，下载后删除。',
    'once.text': '一次性分享：这段文字已被打开，只有这个浏览器能在 {d} 前再次打开，之后删除。离开前请先复制。',
    'once.retry': '正在下载。如果没下载成功，{m} 分钟内可以在这个浏览器里重新下载，之后分享会被删除。',
    'once.claimed': '你已下载过这个一次性分享。在 {d} 前可以在这个浏览器里重新下载，之后删除。',
    'once.taken': '这个一次性分享已经被别人下载了。',
    'once.retryGh': '拿到 GitHub 链接就算下载过一次：之后 {m} 分钟内只有这个浏览器能再次获取，然后分享和 GitHub 上的副本都会删除。',
  },
});
const ONCE_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>';
const onceNote = (key, args) => `<p class="once-note" id="onceNote">${ONCE_ICON}<span>${S(key, args)}</span></p>`;
const t = I18N.t, S = I18N.span, H = I18N.htmlSpan, setKey = I18N.setKey;

// GitHub 没有 emoji, 用官方 mark (octicon mark-github), 颜色跟随按钮文字。
const GITHUB_ICON = '<svg class="btn-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>';

const token = decodeURIComponent(location.pathname.split('/').pop());
const box = document.querySelector('#shareState');

// 按钮临时显示 "已复制" 等状态, 2 秒后恢复; 用文案 key 而不是文字, 期间切换语言也能正确显示。
// 同一时间只保留一个「已复制」: 点了另一个时, 上一个立即恢复, 不等超时。
let lastFlash = null;
function takeFlash(el, reset) {
  if (lastFlash && lastFlash.el !== el) lastFlash.reset();
  lastFlash = { el, reset };
}
function flash(btn, key, restoreKey) {
  const reset = () => { clearTimeout(btn._flash); setKey(btn, restoreKey); if (lastFlash && lastFlash.el === btn) lastFlash = null; };
  takeFlash(btn, reset);
  setKey(btn, key);
  clearTimeout(btn._flash);
  btn._flash = setTimeout(reset, 2000);
}
// SHA-256: 与首页上传结果同款 —— 标题行 (左标题 / 右「点击复制」) + 透明的校验码, 点击即复制
function shaBlock(sha) {
  return `<div class="copy-block share-sha"><div class="copy-head"><span class="copy-label">${S('share.sha')}</span><span class="copy-hint" data-i18n="share.clickToCopy">${esc(t('share.clickToCopy'))}</span></div><button type="button" class="copy-sha" id="copyShaBtn">${esc(sha || '-')}</button></div>`;
}
// 提取码: 与首页上传结果同款的数字格 (小一号), 点击复制
function codeBlock(d) {
  if (!d.code) return '';
  const digits = String(d.code).split('').map(c => `<span class="cbox">${esc(c)}</span>`).join('');
  return `<div class="copy-block share-code"><div class="copy-head"><span class="copy-label">${S('share.code')}</span><span class="copy-hint" data-i18n="share.clickToCopy">${esc(t('share.clickToCopy'))}</span></div><button type="button" class="copy-code-group" id="copyCodeBtn" aria-label="${esc(d.code)}">${digits}</button></div>`;
}
// 点击复制: 元素变绿、标题行提示变成「已复制 ✓」, 2 秒后恢复 (提取码与 SHA-256 共用)
function bindCopy(el, value) {
  if (!el) return;
  const hint = el.closest('.copy-block').querySelector('.copy-hint');
  el.onclick = async () => {
    const reset = () => { clearTimeout(el._flash); el.classList.remove('copied'); setKey(hint, 'share.clickToCopy'); hint.classList.remove('done'); if (lastFlash && lastFlash.el === el) lastFlash = null; };
    takeFlash(el, reset);
    await copy(value || '');
    el.classList.add('copied'); setKey(hint, 'common.copied'); hint.classList.add('done');
    clearTimeout(el._flash);
    el._flash = setTimeout(reset, 2000);
  };
}
// 提取码和 SHA-256 的点击复制 (每个页面都有这两块)
function bindCodeAndSha(d) {
  bindCopy(document.querySelector('#copyCodeBtn'), d.code);
  bindCopy(document.querySelector('#copyShaBtn'), d.sha256);
}
function abToB64(buf) {
  const bytes = new Uint8Array(buf);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}
function splitString(str, size) {
  if (str.length <= size) return [str];
  const out = [];
  for (let i = 0; i < str.length; i += size) out.push(str.slice(i, i + size));
  return out;
}
setKey(box, 'common.loading');

fetch('/api/share/' + encodeURIComponent(token))
  .then(async r => { if (!r.ok) throw new Error('not_found'); return r.json(); })
  .then(d => {
    // 文本分享没有文件名时, 历史记录里存当前语言的 "文本内容"。
    const filename = d.filename || (d.type === 'text' ? t('share.textName') : 'download.bin');
    const isImage = d.type === 'file' && (d.mime_type || '').toLowerCase().startsWith('image/');
    addHistory({ token: d.token, name: filename, filename, type: d.type || 'file', size: d.size || 0, role: 'receiver', code: d.code, url: d.url });
    setKey(box, null);
    // 有效期作为 {date} 变量, 切换语言时按新语言重新格式化; 没有则显示 "永久有效"。
    const exp = { date: d.expires_at || '' };
    if (d.type === 'text') { renderText(d, exp); return; }
    if (isImage && !d.one_time) { renderImage(d, filename, exp); return; }
    renderFile(d, filename, exp);
  })
  .catch(() => renderExpired());

// 「通过 GitHub 下载」区块: 文件页与图片页共用; 未开启镜像 (或文件太大) 时不显示
function githubBlock(d) {
  if (!d.github) return '';
  return `
      <div class="enc-box">
        <div class="enc-head">
          <div>
            <h3 style="margin:0">${S('gh.title')}</h3>
            <span class="meta">${S('gh.desc')}</span>
          </div>
          <span class="tag">${S('gh.tag')}</span>
        </div>
        <button class="primary wide" id="ghBtn">${GITHUB_ICON}<span id="ghBtnLabel" data-i18n="gh.btn">${esc(t('gh.btn'))}</span></button>
        <div id="ghMsg" class="meta" style="margin-top:8px"></div>
        <div id="ghLinkWrap" class="hidden" style="margin-top:8px">
          <div id="ghRenamed" class="note hidden" style="margin:0 0 8px"></div>
          <div class="history-url"><input class="input" id="ghLink" readonly><a class="primary" id="ghOpen" target="_blank" rel="noopener" data-i18n="gh.open">${esc(t('gh.open'))}</a></div>
          <div class="meta" style="margin-top:6px">${S('gh.note')}</div>
        </div>
      </div>`;
}
// once: 一次性分享的回调 —— taken() 已被别人认领, retry(分钟) 拿到链接后可重试的时长
function bindGithub(d, filename, once) {
  if (!d.github) return;
  const ghBtn = document.querySelector('#ghBtn');
  const ghLabel = document.querySelector('#ghBtnLabel');  // 只改文字, 保留 GitHub 图标
  ghBtn.onclick = async () => {
    const msg = document.querySelector('#ghMsg');
    ghBtn.disabled = true; setKey(ghLabel, 'gh.loading'); setKey(msg, null);
    // 大文件首次获取要先传到 GitHub, 超过 3 秒提示一下。
    const slow = setTimeout(() => setKey(ghLabel, 'gh.preparing'), 3000);
    try {
      const r = await fetch(`/api/share/${encodeURIComponent(token)}/github`);
      if (once && r.status === 404) { clearTimeout(slow); setKey(ghLabel, 'gh.btn'); once.taken(); return; }
      const j = await r.json();
      if (!r.ok || !j.url) throw new Error(j.detail || t('gh.unavailable'));
      if (once && j.retry_minutes) once.retry(j.retry_minutes);
      const wrap = document.querySelector('#ghLinkWrap');
      document.querySelector('#ghLink').value = j.url;
      const open = document.querySelector('#ghOpen');
      open.href = j.url;
      const renamed = document.querySelector('#ghRenamed');
      if (j.filename && j.filename !== filename) {
        setKey(renamed, 'gh.renamed', { name: j.filename, orig: filename });
        renamed.classList.remove('hidden');
      } else {
        renamed.classList.add('hidden');
      }
      wrap.classList.remove('hidden');
      window.open(j.url, '_blank', 'noopener');
      clearTimeout(slow);
      setKey(ghLabel, 'gh.done'); ghBtn.disabled = false;
    } catch (e) {
      clearTimeout(slow);
      setKey(msg, 'gh.failed', { msg: e.message });
      ghBtn.disabled = false; setKey(ghLabel, 'gh.btn');
    }
  };
}

function renderExpired() {
  box.className = 'center';
  box.innerHTML = `
    <div style="padding:20px 0;">
      <div class="drop-icon">⏳</div>
      <h2 class="danger" style="margin-top:10px">${S('expired.title')}</h2>
      <p class="muted">${S('expired.desc')}</p>
      <a class="primary accent button" style="margin-top:12px;" href="/">${S('common.home')}</a>
    </div>`;
}

function renderText(d, exp) {
  box.className = '';
  box.innerHTML = `
    <div class="result-box" style="margin-top:0;">
      <h2>${S('share.textTitle')}</h2>
      <p><span class="meta">${S('share.validUntil', { d: exp })}</span></p>
      ${codeBlock(d)}
      ${d.one_time ? onceNote('once.text', { d: exp }) : ''}
      <div id="textContent" class="text-content">${esc(d.text || '')}</div>
      ${shaBlock(d.sha256)}
      <button class="primary accent wide" id="copyTextBtn" data-i18n="share.copyText">${esc(t('share.copyText'))}</button>
    </div>`;
  bindCodeAndSha(d);
  document.querySelector('#copyTextBtn').onclick = e => { copy(d.text || ''); flash(e.currentTarget, 'share.copiedText', 'share.copyText'); };
}

function renderImage(d, filename, exp) {
  box.className = '';
  const url = `/download/${encodeURIComponent(token)}`;
  box.innerHTML = `
    <div class="result-box" style="margin-top:0;">
      <h2 class="result-title">${S('share.imageTitle')}</h2>
      <p>
        <strong style="font-size:18px;word-break:break-all;">${esc(filename)}</strong><br>
        <span class="meta">${S('share.fileMeta', { size: fmtSize(d.size), d: exp, n: d.download_count ?? 0 })}</span>
      </p>
      ${codeBlock(d)}
      <img src="${url}?inline=1" alt="${esc(filename)}" style="max-width:100%;border-radius:12px;border:1px solid var(--card-border);display:block;margin:10px 0">
      ${shaBlock(d.sha256)}
      <a class="primary accent wide button" id="dlBtn" href="${url}" download="${esc(filename)}" data-i18n="share.download">${esc(t('share.download'))}</a>
      <button class="primary wide" id="copyImgBtn" data-i18n="share.copyImage">${esc(t('share.copyImage'))}</button>
      <div id="imgMsg" class="meta" style="margin-top:8px"></div>
      ${githubBlock(d)}
    </div>`;
  bindCodeAndSha(d);
  bindGithub(d, filename);
  document.querySelector('#copyImgBtn').onclick = async e => {
    const btn = e.currentTarget;
    if (await copyImage(`${url}?inline=1`)) flash(btn, 'share.copiedImage', 'share.copyImage');
    else setKey(document.querySelector('#imgMsg'), 'share.noImageClipboard');
  };
}

// 取图片并转成 PNG (剪贴板对 PNG 支持最好)
async function imagePng(url) {
  const blob = await (await fetch(url)).blob();
  if (blob.type === 'image/png') return blob;
  const bmp = await createImageBitmap(blob);
  const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height;
  c.getContext('2d').drawImage(bmp, 0, 0);
  return await new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('toBlob')), 'image/png'));
}
// 复制图片到剪贴板, 返回是否成功。先把 Promise 交给 ClipboardItem (Safari 要求在点击当下就调用 write),
// 不支持 Promise 的浏览器再等图片取回后写入。
async function copyImage(url) {
  if (!window.ClipboardItem || !navigator.clipboard?.write) return false;
  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': imagePng(url) })]);
    return true;
  } catch (e) {}
  try {
    const png = await imagePng(url);
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
    return true;
  } catch (e) { return false; }
}

function renderFile(d, filename, exp) {
  box.className = '';
  const downloadUrl = `/download/${encodeURIComponent(token)}`;
  const encUrl = downloadUrl + '?enc=1';
  const mime = (d.mime_type || '').toLowerCase();
  const ext = (filename.split('.').pop() || '').toLowerCase();
  const VIDEO_EXT = ['mp4', 'mov', 'm4v', 'webm', 'ogv'];
  const AUDIO_EXT = ['mp3', 'wav', 'aac', 'flac', 'oga', 'm4a', 'ogg'];
  const bundle = Array.isArray(d.bundle) ? d.bundle : null;
  const once = !!d.one_time;
  const isVideo = !bundle && (mime.startsWith('video/') || VIDEO_EXT.includes(ext));
  const isAudio = !bundle && !isVideo && (mime.startsWith('audio/') || AUDIO_EXT.includes(ext));
  // 不用 <source type=...> 过滤：直接给 src，让浏览器按实际内容尝试解码
  // (否则 .mov=video/quicktime 等会被 Chrome 依据 type 字符串直接判为不支持而根本不尝试)。
  const playerHtml = once && !bundle ? ''
    : isVideo
    ? `<video id="mediaEl" controls preload="metadata" playsinline style="width:100%;max-height:70vh;border-radius:12px;background:#000;margin:8px 0"></video><div id="mediaFallback" class="note hidden"></div>`
    : isAudio
    ? `<audio id="mediaEl" controls preload="metadata" style="width:100%;margin:8px 0"></audio><div id="mediaFallback" class="note hidden"></div>`
    : bundle ? bundleHtml(bundle, once) : '';
  const nImages = bundle ? bundle.filter(e => e.view).length : 0;
  const title = bundle
    ? (nImages === bundle.length ? S('bundle.galleryTitle', { n: nImages }) : S('bundle.filesTitle', { n: bundle.length }))
    : S(isVideo ? 'share.videoTitle' : isAudio ? 'share.audioTitle' : 'share.fileTitle');
  const dlKey = bundle ? 'bundle.downloadAll' : 'share.download';
  box.innerHTML = `
    <div class="result-box" style="margin-top:0;">
      <h2 class="result-title">${title}</h2>
      <p>
        <strong style="font-size:18px;word-break:break-all;">${esc(filename)}</strong><br>
        <span class="meta">${S('share.fileMeta', { size: fmtSize(d.size), d: exp, n: d.download_count ?? 0 })}</span>
      </p>
      ${codeBlock(d)}
      ${playerHtml}
      ${shaBlock(d.sha256)}
      ${once ? (d.claimed ? onceNote('once.claimed', { d: exp }) : onceNote(bundle ? 'once.bundle' : 'once.file')) : ''}
      <a class="primary accent wide button" id="dlBtn" href="${downloadUrl}" download="${esc(filename)}" data-i18n="${dlKey}">${esc(t(dlKey))}</a>

      <div class="enc-box">
        <div class="enc-head">
          <div>
            <h3 style="margin:0">${S('enc.title')}</h3>
            <span class="meta">${S('enc.desc')}</span>
          </div>
          <span class="tag">AES-256</span>
        </div>
        <button class="primary accent wide" id="encTextBtn" data-i18n="enc.textBtn">${esc(t('enc.textBtn'))}</button>
        <div id="keyReveal" class="hidden">
          <div class="keyfield">
            <input class="input" id="keyBox" readonly value="${esc(d.enc_key || '')}">
            <button class="primary" id="copyKeyBtn" style="white-space:nowrap" data-i18n="enc.copyKey">${esc(t('enc.copyKey'))}</button>
          </div>
          <div class="note">
            <b>${S('enc.howTitle')}</b>
            <ol class="steps" style="margin:6px 0 0">
              <li>${H('enc.step1')}</li>
              <li>${H('enc.step2')}</li>
              <li>${H('enc.step3')}</li>
            </ol>
          </div>
        </div>
        <div id="encTextWrap" class="hidden" style="margin-top:12px"></div>
        <div id="encProgress" class="hidden" style="margin-top:10px">
          <div class="progress"><span id="encBar"></span></div>
          <div class="meta" id="encMsg" style="margin-top:6px"></div>
        </div>
      </div>

      ${githubBlock(d)}
    </div>`;

  bindCodeAndSha(d);
  if (bundle) bindBundle(bundle, d);

  const mediaEl = document.querySelector('#mediaEl');
  if (mediaEl) {
    mediaEl.src = downloadUrl + '?inline=1';
    mediaEl.addEventListener('error', () => {
      const fb = document.querySelector('#mediaFallback');
      mediaEl.style.display = 'none';
      if (fb) {
        fb.classList.remove('hidden');
        setKey(fb, 'share.mediaFallback', null, true);
      }
    }, true);
  }

  // 一次性分享: 下载 (或生成加密文本) 前先认领。认领后这个浏览器在重试期内还能再下载 (下载被拦截时补救);
  // 下载没完成会自动恢复。已被别人认领时两个入口都不能再用。
  const setNote = (key, args) => { const n = document.querySelector('#onceNote span'); if (n) setKey(n, key, args); };
  const taken = () => {
    const dl = document.querySelector('#dlBtn');
    dl.removeAttribute('href'); dl.classList.add('disabled'); dl.setAttribute('aria-disabled', 'true');
    document.querySelector('#encTextBtn').disabled = true;
    const gh = document.querySelector('#ghBtn'); if (gh) gh.disabled = true;
    setNote('once.taken');
  };
  const claimOnce = async () => {
    try {
      const r = await fetch(`/api/share/${encodeURIComponent(token)}/claim`, { method: 'POST' });
      if (r.status === 404) { taken(); return false; }
      if (r.ok) setNote('once.retry', { m: (await r.json()).retry_minutes });
    } catch (e) {}   // 网络抖动: 照常下载, 下载请求本身也会认领
    return true;
  };
  bindGithub(d, filename, once ? { taken, retry: m => setNote('once.retryGh', { m }) } : null);
  if (once) document.querySelector('#dlBtn').addEventListener('click', async e => {
    e.preventDefault();
    const dl = e.currentTarget;
    if (!dl.getAttribute('href') || !(await claimOnce())) return;
    const a = document.createElement('a');
    a.href = downloadUrl; a.download = filename; document.body.append(a); a.click(); a.remove();
  });
  document.querySelector('#copyKeyBtn').onclick = e => { copy(d.enc_key || ''); flash(e.currentTarget, 'common.copied', 'enc.copyKey'); };

  document.querySelector('#encTextBtn').onclick = async () => {
    const btn = document.querySelector('#encTextBtn');
    const prog = document.querySelector('#encProgress');
    const bar = document.querySelector('#encBar');
    const msg = document.querySelector('#encMsg');
    const wrap = document.querySelector('#encTextWrap');
    btn.disabled = true; setKey(btn, 'enc.generating');
    if (once && !(await claimOnce())) return;
    prog.classList.remove('hidden'); bar.style.width = '10%'; setKey(msg, 'enc.fetching');
    try {
      const resp = await fetch(encUrl);
      if (!resp.ok) throw new Error(t('enc.fetchFailed'));
      const buf = await resp.arrayBuffer();
      bar.style.width = '70%'; setKey(msg, 'enc.encoding');
      const b64 = abToB64(buf);
      bar.style.width = '100%'; setKey(msg, 'enc.done');
      document.querySelector('#keyReveal').classList.remove('hidden');
      renderEncText(wrap, b64);
      setKey(btn, 'enc.generated');
    } catch (e) {
      setKey(msg, 'enc.failed', { msg: e.message });
      btn.disabled = false; setKey(btn, 'enc.textBtn');
    }
  };
}

function renderEncText(wrap, b64) {
  wrap.classList.remove('hidden');
  const LIMIT = 8 * 1024 * 1024; // 单块上限，超过则分块
  if (b64.length <= LIMIT) {
    wrap.innerHTML = `
      <textarea class="textpaste" id="encArea" readonly style="height:150px;font-family:ui-monospace,Consolas,monospace;font-size:12px"></textarea>
      <button class="primary accent wide" id="copyEncBtn" data-i18n="enc.copyAll">${esc(t('enc.copyAll'))}</button>`;
    document.querySelector('#encArea').value = b64;
    document.querySelector('#copyEncBtn').onclick = async e => { const btn = e.currentTarget; await copy(b64); flash(btn, 'common.copied', 'enc.copyAll'); };
  } else {
    const parts = splitString(b64, LIMIT);
    let html = `<p class="meta">${H('enc.parts', { n: parts.length })}</p>`;
    parts.forEach((_, i) => { html += `<div class="row between" style="margin:6px 0"><span class="meta">${S('enc.part', { i: i + 1, n: parts.length })}</span><button class="primary" data-i="${i}" data-i18n="enc.copyPart">${esc(t('enc.copyPart'))}</button></div>`; });
    wrap.innerHTML = html;
    wrap.querySelectorAll('button[data-i]').forEach(b => {
      b.onclick = async () => { await copy(parts[Number(b.dataset.i)]); flash(b, 'common.copied', 'enc.copyPart'); };
    });
  }
}

// ---------------------------------------------------------------- 多文件分享: 图库 + 文件列表
// 每个文件都可以单独取: /download/<token>/item/<i> (inline 显示; ?dl=1 下载),
// 图片另有 /thumb 缩略图, HEIC/TIFF 等浏览器不能直接显示的有 /preview 预览图。
const DL_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>';
const itemUrl = i => `/download/${encodeURIComponent(token)}/item/${i}`;
const thumbUrl = (e, i) => e.thumb ? itemUrl(i) + '/thumb' : e.view === 'orig' ? itemUrl(i) : '';
const viewUrl = (e, i) => e.view === 'preview' ? itemUrl(i) + '/preview' : itemUrl(i);
const dlUrl = i => itemUrl(i) + '?dl=1';
const FILE_ICONS = [[/^video\//, '🎬'], [/^audio\//, '🎵'], [/^text\/|json|xml/, '📝'], [/pdf/, '📕'],
  [/zip|rar|7z|tar|gzip|compressed/, '🗜️'], [/sheet|excel|csv/, '📊'], [/presentation|powerpoint/, '📽️'], [/word|document/, '📄']];
const fileIcon = mime => (FILE_ICONS.find(([re]) => re.test(mime || '')) || [0, '📄'])[1];

// once: 一次性分享只显示缩略图, 不能打开大图, 也没有单个文件的下载按钮
function bundleHtml(bundle, once = false) {
  const images = [], files = [];
  bundle.forEach((e, i) => (e.view ? images : files).push([e, i]));
  let html = '';
  if (images.length) {
    const tiles = images.map(([e, i], k) => {
      const src = once ? (e.thumb ? itemUrl(i) + '/thumb' : '') : thumbUrl(e, i);
      return `<div class="g-tile" data-k="${k}">
        <button type="button" class="g-open" data-k="${k}" aria-label="${esc(e.name)}"${once ? ' disabled' : ''}>${src
          ? `<img src="${esc(src)}" alt="${esc(e.name)}" loading="lazy" decoding="async" data-i="${i}">`
          : `<span class="g-ph">🖼️</span>`}</button>
        <span class="g-name">${esc(e.name)}</span>
        ${once ? '' : `<a class="g-dl" href="${dlUrl(i)}" download="${esc(e.name)}" data-i18n-title="bundle.downloadOne" title="${esc(t('bundle.downloadOne'))}">${DL_ICON}</a>`}
      </div>`;
    }).join('');
    html += `
      <div class="bundle-head">
        <span class="copy-label">${S('bundle.images', { n: images.length })}</span>
      </div>
      <div class="gallery" id="gallery">${tiles}</div>`;
  }
  if (files.length) {
    const rows = files.map(([e, i]) => `<li>
        <span class="bl-icon" aria-hidden="true">${fileIcon(e.mime)}</span>
        <span class="bl-name">${esc(e.name)}</span>
        <span class="bl-size meta">${esc(fmtSize(e.size))}</span>
        ${once ? '' : `<a class="bl-dl" href="${dlUrl(i)}" download="${esc(e.name)}" data-i18n-title="bundle.downloadOne" title="${esc(t('bundle.downloadOne'))}">${DL_ICON}</a>`}
      </li>`).join('');
    html += `
      ${images.length ? `<div class="bundle-head"><span class="copy-label">${S('bundle.files', { n: files.length })}</span></div>` : ''}
      <ul class="bundle-list">${rows}</ul>`;
  }
  return html;
}

function bindBundle(bundle, d) {
  ghItems = !!d.github_items;
  const images = bundle.map((e, i) => ({ ...e, i })).filter(e => e.view);
  const gallery = document.querySelector('#gallery');
  if (!gallery) return;
  // 缩略图生成失败 (格式不支持 / 图片太大) 时先退回原图, 再不行显示占位图标
  gallery.querySelectorAll('img[data-i]').forEach(img => {
    img.addEventListener('error', () => {
      const e = bundle[Number(img.dataset.i)];
      const orig = itemUrl(img.dataset.i);
      if (e.view === 'orig' && !d.one_time && !img.src.endsWith(orig)) { img.src = orig; return; }
      img.replaceWith(Object.assign(document.createElement('span'), { className: 'g-ph', textContent: '🖼️' }));
    });
  });
  if (d.one_time) return;
  gallery.querySelectorAll('.g-open').forEach(b => { b.onclick = () => openLightbox(images, Number(b.dataset.k)); });
}

// 大图浏览: ← → 切换, Esc 关闭, 手机上左右滑动切换
let lb = null, ghItems = false;
function openLightbox(images, start) {
  if (!lb) lb = buildLightbox();
  lb.images = images;
  lb.root.classList.remove('hidden');
  document.documentElement.classList.add('lb-open');
  lb.prevFocus = document.activeElement;
  showSlide(start, 0);
  lb.closeBtn.focus({ preventScroll: true });
}
function closeLightbox() {
  if (!lb || lb.root.classList.contains('hidden')) return;
  lb.root.classList.add('hidden');
  document.documentElement.classList.remove('lb-open');
  lb.img.removeAttribute('src');
  if (lb.prevFocus && lb.prevFocus.focus) lb.prevFocus.focus({ preventScroll: true });
}
// dir: 1 下一张 / -1 上一张 (滑动切换), 0 刚打开 (淡入)
function showSlide(k, dir = 0) {
  const n = lb.images.length;
  k = (k + n) % n;
  lb.k = k;
  slideOut(dir);
  const e = lb.images[k];
  const full = viewUrl(e, e.i), thumb = thumbUrl(e, e.i);
  lb.count.textContent = `${k + 1} / ${n}`;
  lb.name.textContent = e.name;
  lb.dl.href = dlUrl(e.i); lb.dl.setAttribute('download', e.name);
  lb.root.classList.toggle('single', n === 1);
  setKey(lb.msg, null);
  lb.ghBtn.disabled = false; setKey(lb.ghLabel, 'bundle.github');
  lb.img.classList.remove('broken', 'natural');
  lb.img.alt = e.name;
  // 原图已在缓存里 (前后两张会预取) 就直接显示原图, 否则先显示缩略图, 原图到了再换上
  const pre = new Image();
  pre.src = full;
  const ready = pre.complete && pre.naturalWidth > 0;
  lb.img.src = ready || !thumb ? full : thumb;
  lb.full = full;
  slideIn(dir);
  if (!ready && thumb && thumb !== full) pre.onload = () => { if (lb.k === k) lb.img.src = full; };
  // 预取前后两张
  [k - 1, k + 1].forEach(j => { const x = lb.images[(j + n) % n]; if (x) new Image().src = viewUrl(x, x.i); });
}
const reducedMotion = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const SLIDE_PX = 90;
// 切换时把当前这张复制一份留在原位, 往反方向滑出并淡出
function slideOut(dir) {
  const img = lb.img;
  if (!dir || reducedMotion() || !img.animate || !img.getAttribute('src') || img.classList.contains('broken')) return;
  const r = img.getBoundingClientRect(), sr = lb.stage.getBoundingClientRect();
  if (!r.width) return;
  const ghost = img.cloneNode(false);
  ghost.className = 'lb-ghost';
  ghost.alt = '';
  Object.assign(ghost.style, { left: `${r.left - sr.left}px`, top: `${r.top - sr.top}px`, width: `${r.width}px`, height: `${r.height}px` });
  lb.stage.insertBefore(ghost, img);
  ghost.animate([{ transform: 'translateX(0)', opacity: 1 }, { transform: `translateX(${-dir * SLIDE_PX}px)`, opacity: 0 }],
    { duration: 240, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).onfinish = () => ghost.remove();
}
// 新的一张从前进方向滑入 (刚打开时轻微放大淡入)
function slideIn(dir) {
  if (reducedMotion() || !lb.img.animate) return;
  if (lb.anim) lb.anim.cancel();
  const from = dir ? { transform: `translateX(${dir * SLIDE_PX}px)`, opacity: 0 } : { transform: 'scale(.96)', opacity: 0 };
  lb.anim = lb.img.animate([from, { transform: 'none', opacity: 1 }],
    { duration: dir ? 300 : 220, easing: 'cubic-bezier(.2,.8,.2,1)' });
}
const CHEVRON = d => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
function buildLightbox() {
  const root = document.createElement('div');
  root.className = 'lightbox hidden';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.innerHTML = `
    <div class="lb-top">
      <span class="lb-count"></span>
      <span class="lb-name"></span>
      <button type="button" class="lb-btn lb-close" data-i18n-title="bundle.close" title="${esc(t('bundle.close'))}" aria-label="${esc(t('bundle.close'))}">✕</button>
    </div>
    <div class="lb-stage">
      <button type="button" class="lb-btn lb-nav lb-prev" data-i18n-title="bundle.prev" title="${esc(t('bundle.prev'))}" aria-label="${esc(t('bundle.prev'))}">${CHEVRON('m15 5-7 7 7 7')}</button>
      <img class="lb-img" alt="">
      <button type="button" class="lb-btn lb-nav lb-next" data-i18n-title="bundle.next" title="${esc(t('bundle.next'))}" aria-label="${esc(t('bundle.next'))}">${CHEVRON('m9 5 7 7-7 7')}</button>
    </div>
    <div class="lb-bottom">
      <div class="lb-actions">
        <button type="button" class="primary" id="lbCopy" data-i18n="bundle.copy">${esc(t('bundle.copy'))}</button>
        <a class="primary accent button" id="lbDl" data-i18n="bundle.download">${esc(t('bundle.download'))}</a>
        <button type="button" class="primary${ghItems ? '' : ' hidden'}" id="lbGh">${GITHUB_ICON}<span data-i18n="bundle.github">${esc(t('bundle.github'))}</span></button>
      </div>
      <div class="lb-msg meta"></div>
    </div>`;
  document.body.appendChild(root);
  const q = sel => root.querySelector(sel);
  const o = { root, img: q('.lb-img'), count: q('.lb-count'), name: q('.lb-name'), dl: q('#lbDl'), msg: q('.lb-msg'), stage: q('.lb-stage'), closeBtn: q('.lb-close'), ghBtn: q('#lbGh'), ghLabel: q('#lbGh span'), k: 0, images: [] };
  o.img.addEventListener('error', () => o.img.classList.add('broken'));
  o.img.addEventListener('load', () => {
    o.img.classList.remove('broken');
    // 图片铺满舞台显示 (缩略图换成原图时大小不跳); 原图本来就比舞台小时按原尺寸显示, 不放大
    if (o.img.src === new URL(o.full || '', location.href).href) {
      o.img.classList.remove('natural');
      const r = o.img.getBoundingClientRect();
      if (o.img.naturalWidth <= r.width && o.img.naturalHeight <= r.height) o.img.classList.add('natural');
    }
  });
  q('.lb-close').onclick = closeLightbox;
  q('.lb-prev').onclick = () => showSlide(o.k - 1, -1);
  q('.lb-next').onclick = () => showSlide(o.k + 1, 1);
  // 点图片以外的空白处关闭 (图片元素铺满舞台, 两侧留白也属于它, 按实际画面范围判断)
  q('.lb-stage').addEventListener('click', e => {
    if (e.target === e.currentTarget) { closeLightbox(); return; }
    if (e.target !== o.img || !o.img.naturalWidth) return;
    const r = o.img.getBoundingClientRect();
    const s = Math.min(r.width / o.img.naturalWidth, r.height / o.img.naturalHeight);
    const w = o.img.naturalWidth * s, h = o.img.naturalHeight * s;
    const x = e.clientX - r.left - (r.width - w) / 2, y = e.clientY - r.top - (r.height - h) / 2;
    if (x < 0 || y < 0 || x > w || y > h) closeLightbox();
  });
  q('#lbCopy').onclick = async e => {
    const btn = e.currentTarget, x = o.images[o.k];
    if (await copyImage(viewUrl(x, x.i))) flash(btn, 'bundle.copied', 'bundle.copy');
    else setKey(o.msg, 'share.noImageClipboard');
  };
  // 通过 GitHub 下载当前这张: 先同步打开空白页 (await 之后再 window.open 会被浏览器拦截), 拿到直链后跳转
  o.ghBtn.onclick = async () => {
    const k = o.k, x = o.images[k];
    const win = window.open('', '_blank');
    o.ghBtn.disabled = true; setKey(o.ghLabel, 'bundle.ghLoading'); setKey(o.msg, null);
    const slow = setTimeout(() => setKey(o.ghLabel, 'gh.preparing'), 3000);
    try {
      const r = await fetch(`/api/share/${encodeURIComponent(token)}/item/${x.i}/github`);
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.url) throw new Error(j.detail || t('gh.unavailable'));
      if (win) { win.opener = null; win.location.href = j.url; }
      if (o.k === k) {
        o.msg.innerHTML = `${S('bundle.ghReady')} <a href="${esc(j.url)}" target="_blank" rel="noopener">${S('bundle.ghOpen')}</a>` +
          (j.filename && j.filename !== x.name ? `<br>${S('gh.renamed', { name: j.filename, orig: x.name })}` : '');
        setKey(o.ghLabel, 'bundle.github');
      }
    } catch (e) {
      if (win) win.close();
      if (o.k === k) { setKey(o.msg, 'gh.failed', { msg: e.message }); setKey(o.ghLabel, 'bundle.github'); }
    } finally {
      clearTimeout(slow);
      if (o.k === k) o.ghBtn.disabled = false;
      else setKey(o.ghLabel, 'bundle.github');
    }
  };
  document.addEventListener('keydown', e => {
    if (root.classList.contains('hidden')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
    else if (e.key === 'ArrowLeft' && o.images.length > 1) { e.preventDefault(); showSlide(o.k - 1, -1); }
    else if (e.key === 'ArrowRight' && o.images.length > 1) { e.preventDefault(); showSlide(o.k + 1, 1); }
  });
  let x0 = null, y0 = null;
  root.addEventListener('touchstart', e => { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } }, { passive: true });
  root.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (o.images.length > 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) showSlide(o.k + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  }, { passive: true });
  return o;
}
