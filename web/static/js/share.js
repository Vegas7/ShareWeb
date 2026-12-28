I18N.add({
  en: {
    'share.pageTitle': 'Shared content · ShareWeb',
    'share.textName': 'Text content',
    'share.textTitle': 'Shared text',
    'share.other': 'Open on another device', 'share.otherScan': 'Scan with your phone’s camera, or enter this code on the home page.', 'share.otherScanOnly': 'Scan with your phone’s camera.', 'share.qr': 'QR code of this share',
    'share.details': 'Details',
    'share.until': 'Available until',
    'share.downloads': 'Downloads',
    'share.when': '{d}',
    'share.sub': '{size} {kind}',
    'share.sha': 'SHA-256',
    'share.code': 'Code',
    'share.copyText': 'Copy', 'share.copyFailed': 'Copy failed',
    'share.copiedText': 'Text copied ✓', 'share.copyAgain': 'Copy again',
    'share.copyImage': 'Copy image',
    'share.copiedImage': 'Image copied ✓',
    'share.noImageClipboard': 'This browser can\'t copy images. Use "Download", or long-press / right-click the image to copy it.',
    'share.download': 'Download',
    'share.mediaFallback': 'This format can\'t be played in the browser (common for <b>.mkv / .avi / .wmv / .flv</b>, or <b>.mov / .mp4</b> encoded with <b>H.265/HEVC</b>).<br>Download it and play it with a local player such as <b>VLC / PotPlayer</b>.',
    'enc.title': 'Copy as encrypted text',
    'enc.foot': 'For networks that block file downloads.',
    'enc.desc': 'The file is delivered as AES-256 encrypted text and restored with the ShareWeb decryption script (code 0000).',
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
    'gh.desc': 'Downloads the file from GitHub’s servers, for networks that allow GitHub but not this site.',
    'gh.btn': 'Download via GitHub',
    'gh.open': 'Open download',
    'gh.note': 'This link is valid for a few minutes. If it expires, request a new one with the button above.',
    'gh.loading': 'Fetching…',
    'gh.preparing': 'Preparing the file on GitHub… large files can take a minute or two.',
    'gh.renamed': 'GitHub removes non-ASCII characters from the names of large files, so this file will be saved as “{name}”. Rename it to “{orig}” after downloading.',
    'gh.unavailable': 'The GitHub download is currently unavailable. Please try again later.',
    'gh.done': 'Link ready ✓',
    'gh.saved': 'Downloaded',
    'gh.openInstead': 'Couldn’t save the file here. Use this link instead:',
    'gh.failed': 'Could not get a GitHub link: {msg}',
    'bundle.images': 'Images ({n})',
    'bundle.subImages': '{n} images, {size}',
    'bundle.subFiles': '{n} files, {size}',
    'bundle.files': 'Files ({n})',
    'bundle.downloadAll': 'Download all (.zip)',
    'bundle.copy': 'Copy',
    'bundle.copied': 'Copied ✓',
    'bundle.download': 'Download',
    'bundle.downloadOne': 'Download',
    'bundle.prev': 'Previous',
    'bundle.next': 'Next',
    'bundle.close': 'Close',
    
    'bundle.github': 'GitHub',
    'bundle.ghLoading': 'Fetching…',
    'bundle.ghOpen': 'Open the GitHub download',
    'bundle.ghReady': 'The GitHub download should open in a new tab. If it doesn\'t, use this link (it expires in a few minutes):',
  },
  zh: {
    'share.pageTitle': '共享内容 · ShareWeb',
    'share.textName': '文本内容',
    'share.textTitle': '共享的文字',
    'share.other': '在其他设备上打开', 'share.otherScan': '用手机相机扫描，或在首页输入这个提取码。', 'share.otherScanOnly': '用手机相机扫描。', 'share.qr': '这个分享的二维码',
    'share.details': '详细信息',
    'share.until': '有效期至',
    'share.downloads': '下载次数',
    'share.when': '{d}',
    'share.sub': '{kind}，{size}',
    'share.sha': 'SHA-256',
    'share.code': '提取码',
    'share.copyText': '复制', 'share.copyFailed': '复制失败',
    'share.copiedText': '已复制文字 ✓', 'share.copyAgain': '再次复制',
    'share.copyImage': '复制图片',
    'share.copiedImage': '已复制图片 ✓',
    'share.noImageClipboard': '此浏览器不支持复制图片，请用“下载”，或长按/右键复制。',
    'share.download': '下载',
    'share.mediaFallback': '此格式无法在浏览器直接在线播放（常见于 <b>.mkv / .avi / .wmv / .flv</b>，或 <b>H.265/HEVC</b> 编码的 <b>.mov / .mp4</b>）。<br>请用下面的<b>下载</b>模块保存后，用本地播放器（如 <b>VLC / PotPlayer</b>）观看。',
    'enc.title': '复制为加密文本',
    'enc.foot': '适用于禁止下载文件的网络。',
    'enc.desc': '文件以 AES-256 加密文本的形式传递，再用 ShareWeb 解密脚本（提取码 0000）还原。',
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
    'gh.desc': '从 GitHub 的服务器下载文件，适用于可以访问 GitHub、但无法访问本站的网络。',
    'gh.btn': '通过 GitHub 下载',
    'gh.open': '打开下载',
    'gh.note': '该链接在几分钟内有效，过期后可点击上方按钮重新获取。',
    'gh.loading': '正在获取…',
    'gh.preparing': '正在将文件准备到 GitHub…大文件可能需要一两分钟。',
    'gh.renamed': 'GitHub 会去除大文件名中的非 ASCII 字符（如中文），文件将保存为“{name}”，下载后请重命名为“{orig}”。',
    'gh.unavailable': 'GitHub 下载暂不可用，请稍后重试。',
    'gh.done': '已获取 ✓',
    'gh.saved': '已下载',
    'gh.openInstead': '无法在这里保存文件，请改用这个链接：',
    'gh.failed': '无法获取 GitHub 链接：{msg}',
    'bundle.images': '图片（{n}）',
    'bundle.subImages': '{n} 张图片，{size}',
    'bundle.subFiles': '{n} 个文件，{size}',
    'bundle.files': '文件（{n}）',
    'bundle.downloadAll': '全部下载（.zip）',
    'bundle.copy': '复制',
    'bundle.copied': '已复制 ✓',
    'bundle.download': '下载',
    'bundle.downloadOne': '下载',
    'bundle.prev': '上一张',
    'bundle.next': '下一张',
    'bundle.close': '关闭',
    
    'bundle.github': 'GitHub 下载',
    'bundle.ghLoading': '正在获取…',
    'bundle.ghOpen': '打开 GitHub 下载',
    'bundle.ghReady': 'GitHub 下载会在新标签页打开；若没有打开，请点这个链接（几分钟后失效）：',
  },
});
// One-time share (deleted after the first download)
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
// End-to-end encrypted share
I18N.add({
  en: {
    'share.e2eBadge': 'End-to-end encrypted',
    'share.e2eHow': 'How it works',
    'share.e2eNote': 'Decrypted in this browser. Only people with this link or its code can open it, not even the site’s owner.',
    'share.e2eNoteLink': 'Decrypted in this browser. Only people with this link can open it, not even the site’s owner.',
    'share.e2eNoteShort': 'Decrypted in this browser. Only people with this link or its code can open it. The server keeps it encrypted, but a {n}-character code isn’t strong enough to keep the server itself out.',
    'share.noKeyTitle': 'This link is missing its key',
    'share.noKeyDesc': 'This share is end-to-end encrypted, and its key is the part of the link after “#”. Ask the sender for the complete link, or enter the share code on the home page.',
    'share.badKeyTitle': 'This link’s key doesn’t fit',
    'share.badKeyDesc': 'The key in this link (the part after “#”) can’t decrypt this share. The link may have been cut off or changed. Ask the sender for the complete link, or enter the share code on the home page.',
    'e2e.saved': 'Downloaded and verified',
    'dl.wait': 'Downloading…',
    'dl.part': 'Downloading {p}%',
    'dl.waitShort': '…',
    'dl.partShort': '{p}%',
    'e2e.takenOver': 'The download stopped. If a download manager such as IDM took it over, it can’t open this file, because the file is decrypted only in this browser.',
    'e2e.saveHere': 'Save it here instead',
    'e2e.clickToSave': 'Ready to decrypt. Choose where to save the file:',
    'e2e.saveDecrypted': 'Save decrypted file',
    'e2e.takenOverBig': 'This file is too large to save without the browser’s own download. Turn off your download manager’s browser integration for this site and try again, or open the link in Chrome or Edge on a computer.',
    'e2e.failed': 'Download failed: {msg}',
    'e2e.checksum': 'the file didn’t match its checksum',
    'e2e.gone': 'this share is no longer available',
    'e2e.tooBig': 'This file is too large to decrypt in this browser. Open the link in Chrome, Edge or Firefox on a computer.',
    'e2e.noPlayer': 'Online playback isn’t available in this browser for encrypted files of this size. Download the file to play it.',
    'once.destroyed': 'The file is saved on your device. It was deleted from the server after this first download.',
    'once.destroyedMem': 'The file was verified, then deleted from the server after this first download. Look for it in your browser’s downloads.',
    'once.destroyedText': 'The encrypted text is ready and this one-time share has been deleted from the server. Copy the text below before you leave this page.',
    'once.goneTitle': 'This share has self-destructed.',
    'once.destroyedCopied': 'The text is on your clipboard. It was deleted from the server after this first view, so paste it somewhere before you leave this page.',
    'once.textE2E': 'One-time share: this text has been deleted from the server. Copy it before you leave this page.',
    'gh.e2eRelease': 'GitHub serves this file still encrypted. Download it with “Open download”, then choose the downloaded file here to decrypt it.',
    'gh.e2eChoose': 'Decrypt the downloaded file',
  },
  zh: {
    'share.e2eBadge': '端到端加密',
    'share.e2eHow': '了解原理',
    'share.e2eNote': '在这个浏览器里解密。只有持有这个链接或提取码的人能打开，网站的所有者也不能。',
    'share.e2eNoteLink': '在这个浏览器里解密。只有持有这个链接的人能打开，网站的所有者也不能。',
    'share.e2eNoteShort': '在这个浏览器里解密。只有持有这个链接或提取码的人能打开。服务器上存的是密文，但 {n} 位提取码不足以防住服务器本身。',
    'share.noKeyTitle': '链接缺少密钥',
    'share.noKeyDesc': '这个分享是端到端加密的，密钥是链接里“#”后面的部分。请向发送者要完整的链接，或在首页输入提取码。',
    'share.badKeyTitle': '链接里的密钥对不上',
    'share.badKeyDesc': '链接里“#”后面的密钥无法解密这个分享，链接可能被截断或改动了。请向发送者要完整的链接，或在首页输入提取码。',
    'e2e.saved': '已下载并校验',
    'dl.wait': '正在下载…',
    'dl.part': '正在下载 {p}%',
    'dl.waitShort': '…',
    'dl.partShort': '{p}%',
    'e2e.takenOver': '下载停止了。如果是 IDM 等下载管理器接管了下载，它打不开这个文件：文件只在这个浏览器里解密。',
    'e2e.saveHere': '改为在这里保存',
    'e2e.clickToSave': '可以解密了，请选择文件的保存位置：',
    'e2e.saveDecrypted': '保存解密后的文件',
    'e2e.takenOverBig': '文件太大，只能用浏览器自己的下载来保存。请在下载管理器里关闭对本站的浏览器集成后重试，或在电脑上用 Chrome 或 Edge 打开链接。',
    'e2e.failed': '下载失败：{msg}',
    'e2e.checksum': '文件与校验码不符',
    'e2e.gone': '这个分享已不存在',
    'e2e.tooBig': '文件太大，无法在这个浏览器里解密。请在电脑上用 Chrome、Edge 或 Firefox 打开链接。',
    'e2e.noPlayer': '这个浏览器无法在线播放这么大的加密文件，请下载后播放。',
    'once.destroyed': '文件已保存到你的设备，并在这次首次下载后从服务器删除。',
    'once.destroyedMem': '文件已通过校验，并在这次首次下载后从服务器删除。请在浏览器的下载列表中查看。',
    'once.destroyedText': '加密文本已生成，这个一次性分享已从服务器删除。离开页面前请先复制下面的文本。',
    'once.goneTitle': '这个分享已自毁。',
    'once.destroyedCopied': '文字已复制到剪贴板，并在这次首次查看后从服务器删除。离开本页前请先把它粘贴到别处。',
    'once.textE2E': '一次性分享：这段文字已从服务器删除，离开本页前请先复制。',
    'gh.e2eRelease': 'GitHub 上的文件仍是加密的。请先点“打开下载”下载它，再在这里选择下载好的文件进行解密。',
    'gh.e2eChoose': '解密下载好的文件',
  },
});
const onceNote = (key, args) => `<p class="once-note" id="onceNote">${ONCE_ICON}<span>${S(key, args)}</span></p>`;
const t = I18N.t, S = I18N.span, H = I18N.htmlSpan, setKey = I18N.setKey;

// No GitHub emoji exists, so use the official mark (octicon mark-github), coloured like the button text.
const GITHUB_ICON = '<svg class="btn-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>';

const token = decodeURIComponent(location.pathname.split('/').pop());
const FILE_URL = '/download/' + encodeURIComponent(token), API_URL = '/api/share/' + encodeURIComponent(token);
const box = document.querySelector('#shareState');

// Buttons show a status such as "Copied" for 2 seconds, then revert; uses a string key rather than text, so switching language meanwhile still shows it correctly.
// Only one "Copied" at a time: clicking another reverts the previous one immediately, without waiting for the timeout.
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
// ---- Page layout: a card with the file and its buttons, then the details as a list, then "Copy as encrypted text" ----
const COPY_ICON = '<svg class="sh-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15h-.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/></svg>';
const CHEV_ICON = '<svg class="sh-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
// The cards sit in a narrow column of their own; broad: a wider one, for pictures, video, text and galleries
function openPage(broad, html) {
  box.className = '';
  box.parentElement.className = 'share-col' + (broad ? ' broad' : '');
  document.body.classList.toggle('banded', html.includes('sh-band'));   // everything but shared text has the coloured band
  box.innerHTML = `<div class="result-box">${html}</div>`;
}
// ---- The first card. On wide screens it becomes a full-width band in the colour of the file type (app.css .sh-band), with the file standing in it as a document ----
const PAGE_SVG = '<svg class="sh-page" viewBox="0 0 300 390" aria-hidden="true"><path fill="currentColor" d="M26 0h188l86 86v278a26 26 0 0 1-26 26H26a26 26 0 0 1-26-26V26A26 26 0 0 1 26 0z"/><path fill="#8a8f9c" fill-opacity=".36" d="M214 0l86 86h-64a22 22 0 0 1-22-22z"/></svg>';
const band = kind => `<div class="sh-band b-${kind}" aria-hidden="true"></div>`;
// label: what's printed on the document, e.g. PDF (wide screens only; phones show just the icon)
const docArt = (kind, label, more = '') => `<div class="sh-doc">${PAGE_SVG}${fileIcon(kind)}<b>${label}</b>${more}</div>`;
const extLabel = name => { const m = /\.([a-z0-9]{1,5})$/i.exec(name); return m ? esc(m[1].toUpperCase()) : ''; };
const heroName = name => `<h1 class="sh-name${name.length > 26 ? ' long' : ''}">${esc(name)}</h1>`;
// Colour the band from a loaded picture: shrink it to a few pixels, darken what's too bright for white text, and let CSS blur it
function tintBand(img) {
  const el = document.querySelector('.sh-band'); if (!el) return;
  try {
    const w = 24, h = 14, c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#777'; x.fillRect(0, 0, w, h); x.drawImage(img, 0, 0, w, h);
    const p = x.getImageData(0, 0, w, h), lin = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
    for (let i = 0; i < p.data.length; i += 4) {
      const lum = .2126 * lin(p.data[i]) + .7152 * lin(p.data[i + 1]) + .0722 * lin(p.data[i + 2]), k = Math.min(1, (.15 / (lum || .001)) ** (1 / 2.4));
      for (let j = 0; j < 3; j++) p.data[i + j] *= k;
    }
    x.putImageData(p, 0, 0);
    el.style.setProperty('--photo', `url(${c.toDataURL()})`); el.classList.add('photo');
  } catch (e) {}   // A picture the browser can't draw: the band keeps its plain colour
}
const whenLoaded = (img, fn) => { if (img.complete && img.naturalWidth) fn(img); else img.addEventListener('load', () => fn(img), { once: true }); };
// Several pictures: the first three lie on a pile in place of the document, and the first one colours the band
function pilePictures() {
  const pile = document.querySelector('.sh-pile'); if (!pile) return;
  [...document.querySelectorAll('#gallery .g-open img')].slice(0, 3).forEach((img, i) => whenLoaded(img, () => {
    const c = new Image(); c.alt = ''; c.className = 'p' + i; c.src = img.currentSrc || img.src; pile.append(c);
    pile.parentElement.classList.add('piled');
    if (i === 0) tintBand(img);
  }));
}
const row = (key, value) => `<div class="sh-row"><span>${S(key)}</span><span class="sh-val">${value}</span></div>`;
const copyRow = (id, key, value) => `<button type="button" class="sh-row sh-copy" id="${id}"><span>${S(key)}</span><span class="sh-val"><span class="sh-now">${value}</span><span class="sh-done" role="status"></span>${COPY_ICON}</span></button>`;
const codeHtml = code => `<span class="sh-code">${(code.length === 8 ? [code.slice(0, 4), code.slice(4)] : [code]).map(c => `<span>${esc(c)}</span>`).join('')}</span>`;
// Wide screens: a QR code of this page's address (with the key, so it is drawn here in the browser) and the code. Not for shares that no longer open elsewhere:
// a one-time text, which is used up by opening it, and a one-time file this browser has claimed
function otherDeviceHtml(d) {
  const qr = d.claimed || (d.one_time && d.type === 'text') ? '' : QR.svg(location.origin + location.pathname + location.hash);
  if (!qr) return '';
  const code = String(d.code || '');
  return `<section class="sh-other">
      <h2 class="sh-label">${S('share.other')}</h2>
      <div class="sh-qr" role="img" data-i18n-aria="share.qr" aria-label="${esc(t('share.qr'))}">${qr}</div>
      <div class="sh-by">
        <p>${S(code ? 'share.otherScan' : 'share.otherScanOnly')}</p>
        ${code ? `<button type="button" class="sh-copy" id="copyCodeBtn2"><span class="sh-now">${codeHtml(code)}</span><span class="sh-done" role="status"></span>${COPY_ICON}</button>` : ''}
      </div>
    </section>`;
}
// The details list: code, expiry, downloads, SHA-256 (shortened; clicking copies all of it, hovering shows it), and the encryption note below
function detailsHtml(d) {
  const code = String(d.code || ''), sha = String(d.sha256 || '');
  return `${otherDeviceHtml(d)}
    <section class="sh-group sh-details">
      <h2 class="sh-label">${S('share.details')}</h2>
      <div class="card sh-list">
        ${code ? copyRow('copyCodeBtn', 'share.code', codeHtml(code)) : ''}
        ${row('share.until', S('share.when', { d: { when: d.expires_at || '' } }))}
        ${d.type === 'text' ? '' : row('share.downloads', esc(d.download_count ?? 0))}
        ${sha ? copyRow('copyShaBtn', 'share.sha', `<span title="${esc(sha)}">${esc(sha.slice(0, 8))}…${esc(sha.slice(-6))}</span>`) : ''}
      </div>
    </section>
    ${e2eNote(d)}`;
}
// Click to copy: the value becomes "Copied ✓" in green, reverting after 2 seconds (shared by the code and SHA-256)
function bindCopy(el, value) {
  if (!el) return;
  const done = el.querySelector('.sh-done');
  el.onclick = async () => {
    const reset = () => { clearTimeout(el._flash); el.classList.remove('copied'); setKey(done, null); if (lastFlash && lastFlash.el === el) lastFlash = null; };
    takeFlash(el, reset);
    if (!await copy(value || '')) return;
    el.classList.add('copied'); setKey(done, 'common.copied');
    clearTimeout(el._flash);
    el._flash = setTimeout(reset, 2000);
  };
}
// Click-to-copy for the code (in both places) and SHA-256
function bindCodeAndSha(d) {
  bindCopy(document.querySelector('#copyCodeBtn'), d.code);
  bindCopy(document.querySelector('#copyCodeBtn2'), d.code);
  bindCopy(document.querySelector('#copyShaBtn'), d.sha256);
}
const downloadBtn = (url, filename, key) => `<a class="primary wide button" id="dlBtn" href="${url}" download="${esc(filename)}">${DL_ICON}${S(key)}</a>`;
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

fetch(API_URL)
  .then(async r => { if (!r.ok) throw new Error('not_found'); return r.json(); })
  .then(async d => {
    if (d.e2e && !await openE2E(d)) return;
    // A text share without a file name is stored in history as "Text" in the current language.
    const filename = d.filename || (d.type === 'text' ? t('share.textName') : 'download.bin');
    const isImage = d.type === 'file' && (d.mime_type || '').toLowerCase().startsWith('image/');
    // Links of end-to-end encrypted shares need the key after #, so history stores the full address
    addHistory({ token: d.token, name: filename, filename, type: d.type || 'file', size: d.size || 0, role: 'receiver', code: d.code, url: d.e2e ? location.href : d.url });
    setKey(box, null);
    // The expiry is a {date} variable, re-formatted when the language changes; without one, "never expires" is shown.
    const exp = { date: d.expires_at || '' };
    if (d.type === 'text') { renderText(d, exp); return; }
    if (isImage && !d.one_time && !(d.e2e && d.size > E2EDL.IMAGE_CAP)) { renderImage(d, filename); return; }
    renderFile(d, filename, exp);
  })
  .catch(() => renderExpired());

// "Download via GitHub": the second button on the file and image pages; hidden when mirroring is off (or the file is too big)
function githubBlock(d) {
  if (!d.github) return '';
  return `
        <button class="primary tinted wide" id="ghBtn" data-i18n-title="gh.desc" title="${esc(t('gh.desc'))}">${GITHUB_ICON}<span id="ghBtnLabel" data-i18n="gh.btn">${esc(t('gh.btn'))}</span></button>
        <div id="ghMsg" class="meta sh-msg"></div>
        <div id="ghLinkWrap" class="hidden" style="margin-top:8px">
          <div id="ghRenamed" class="note hidden" style="margin:0 0 8px"></div>
          <div class="history-url"><input class="input" id="ghLink" readonly><a class="primary button" id="ghOpen" target="_blank" rel="noopener" data-i18n="gh.open">${esc(t('gh.open'))}</a></div>
          <div class="meta" id="ghNote" style="margin-top:6px">${S('gh.note')}</div>
          <label class="primary wide button hidden" id="ghDecrypt">${LOCK_ICON}<span data-i18n="gh.e2eChoose">${esc(t('gh.e2eChoose'))}</span><input type="file" id="ghFile" hidden></label>
        </div>`;
}
// Files in the GitHub repo: the page fetches the link and saves the file itself. Opening the link would only show pictures and text in the tab,
// because GitHub serves those for viewing, not as downloads (release links, for larger files, always download)
async function saveGithub(url, name, handle) {
  const r = await fetch(url, { credentials: 'omit', cache: 'no-store' });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  if (handle) await E2EDL.writeStream(handle, () => r.body); else E2EDL.saveBlob(await r.blob(), name);
}
// once: callbacks for one-time shares — taken() someone else claimed it, retry(minutes) how long retrying is possible after getting the link
function bindGithub(d, filename, once) {
  if (!d.github) return;
  const ghBtn = document.querySelector('#ghBtn');
  const ghLabel = document.querySelector('#ghBtnLabel');  // Change only the text, keep the GitHub icon
  // Up to 1 GiB, end-to-end encrypted files come from GitHub as pieces the page decrypts itself (larger ones: a download, then decrypt by hand)
  // Not encrypted: files in the repo are saved by the page too (one-time ones are always in a release)
  const ghDirect = d.e2e ? (d.size || 0) <= 1024 * 1024 * 1024 : !d.one_time && (d.size || 0) <= (d.github_direct_max || 0);
  ghBtn.onclick = async () => {
    const msg = document.querySelector('#ghMsg');
    // Desktop Chrome / Edge: open "Save as" right at the click. The browser only allows it within a few seconds of the click, and getting the
    // GitHub link can take longer (a one-time file is only copied to GitHub now). Cancelling stops here, before a one-time share is used up
    let handle = null;
    if (ghDirect && E2EDL.canFSA) {
      handle = await pickSave(filename);
      if (handle === null) return;
    }
    const dropHandle = () => { E2EDL.discard(handle); handle = null; };   // the empty file "Save as" created
    ghBtn.style.minWidth = atLeast(ghBtn.offsetWidth);   // 'Fetching…' is shorter: the button next to it stays where it is
    ghBtn.disabled = true; setKey(ghLabel, 'gh.loading'); setKey(msg, null);
    // The first fetch of a large file has to upload it to GitHub first; after 3 seconds, say so.
    const slow = setTimeout(() => setKey(ghLabel, 'gh.preparing'), 3000);
    try {
      const r = await fetch(API_URL + '/github');
      if (once && r.status === 404) { clearTimeout(slow); setKey(ghLabel, 'gh.btn'); dropHandle(); once.taken(); return; }
      const j = await r.json();
      if (!r.ok || !j.url) throw new Error(j.detail || t('gh.unavailable'));
      if (once && j.retry_minutes) once.retry(j.retry_minutes);
      if (d.e2e && j.direct) {
        // End-to-end encrypted and in the GitHub repo: the page can fetch the ciphertext itself and decrypt it
        clearTimeout(slow); setKey(ghLabel, 'gh.btn'); ghBtn.disabled = false;
        // The large file is split into pieces on GitHub: fetch them one by one (each piece's link is requested from the server right before)
        const src = j.pieces ? { url: j.url, cross: true, pieces: { n: j.pieces, api: API_URL + '/github/piece/' } } : { url: j.url, cross: true };
        e2eSave(d, src, once && once.ctl ? once.ctl(true) : null, { btn: ghBtn, handle });
        return;
      }
      let saveFailed = false;
      if (j.direct) {
        clearTimeout(slow); setKey(ghLabel, 'gh.btn'); dlBusy(ghBtn);
        try {
          await saveGithub(j.url, filename, handle);
          ghBtn.disabled = false; dlDone(ghBtn, 'gh.saved');
          return;
        } catch (e) { saveFailed = true; btnBack(ghBtn); setKey(msg, 'gh.openInstead'); }   // Show the link instead
      }
      if (!d.e2e) dropHandle();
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
      if (d.e2e) {
        // The page can't read files on GitHub's releases (no cross-origin permission): the user downloads the ciphertext, then picks it here to decrypt
        renamed.classList.add('hidden');
        setKey(document.querySelector('#ghNote'), 'gh.e2eRelease');
        const pick = document.querySelector('#ghDecrypt'); pick.classList.remove('hidden');
        document.querySelector('#ghFile').onchange = ev => {
          const f = ev.target.files[0]; ev.target.value = '';
          if (f) e2eSave(d, { file: f }, once && once.ctl ? once.ctl(true) : null, { btn: document.querySelector('#ghDecrypt'), handle });
          handle = null;
        };
      }
      if (!saveFailed) window.open(j.url, '_blank', 'noopener');
      clearTimeout(slow);
      setKey(ghLabel, 'gh.done'); ghBtn.disabled = false;
    } catch (e) {
      clearTimeout(slow); dropHandle();
      setKey(msg, 'gh.failed', { msg: e.message });
      ghBtn.disabled = false; setKey(ghLabel, 'gh.btn');
    }
  };
}

// ---------------------------------------------------------------- End-to-end encryption (see e2e.js / e2e-dl.js)
// The preview the sender's browser put into the file details (picturePreview in app.js); anything but a small embedded picture is ignored
const checkedPic = p => p && [p.w, p.h].every(n => Number.isInteger(n) && n > 0 && n < 1e5) && /^data:image\/(webp|png|jpeg);base64,[\w+/=]{1,20000}$/.test(p.src) ? p : null;
// Open the file details (name, type, size, SHA-256) and the text with the key after # in the link; without a key, or with a wrong one, show an explanation
async function openE2E(d) {
  // Changing the part after # in the address bar (e.g. completing a truncated link) doesn't reload the page, so reopen here
  addEventListener('hashchange', () => location.reload());
  const frag = E2E.parseFragment(location.hash);
  if (!frag.ck) { renderNoKey('noKey'); return false; }
  try {
    const k = await E2E.keys(frag.ck), m = await E2E.openMeta(k, d.e2e_meta);
    Object.assign(d, { ck: frag.ck, code: frag.code, filename: m.name || null, mime_type: m.type || '', size: m.size, sha256: m.sha256 || '', pic: checkedPic(m.pic) });
    if (Array.isArray(m.bundle)) await openBundle(d, m);
    if (d.type === 'text') {
      const plain = await E2E.openBytes(k, E2E.unb64(d.text || ''), m.size);
      if (m.sha256 && new SHA256().update(plain).digest() !== m.sha256) throw new E2E.E2EError('checksum');
      d.text = new TextDecoder().decode(plain);
      // One-time text: already decrypted and verified, so delete it from the server now
      if (d.one_time) d.destroyed = await confirmOnce();
    }
  } catch (e) { renderNoKey('badKey'); return false; }
  return true;
}
// End-to-end encrypted multi-file share: the list is in the encrypted file details, thumbnails in a separate encrypted bundle, and single files are extracted by position and decrypted by the service worker
let E2EG = null;
const IMG_TYPES = { jpg: 'image/jpeg', jpeg: 'image/jpeg', jfif: 'image/jpeg', pjpeg: 'image/jpeg', png: 'image/png', apng: 'image/apng', gif: 'image/gif',
  webp: 'image/webp', avif: 'image/avif', bmp: 'image/bmp', ico: 'image/x-icon', svg: 'image/svg+xml' };
async function openBundle(d, m) {
  const items = m.bundle.map(e => ({ ...e, type: e.type || IMG_TYPES[(e.name.split('.').pop() || '').toLowerCase()] || '' }));
  d.bundle = items.map(e => ({ name: e.name, size: e.size, mime: e.type, view: e.view || null, thumb: !!e.thumb }));
  d.github_items = false;
  const g = { id: null, items, thumbs: new Map(), previews: new Map(), cache: new Map(), ready: new Map(), info: e2eInfo(d) };
  if (m.thumbs_size && d.e2e_thumbs) {
    try {
      const pack = await E2EDL.thumbPack(token, d.ck, m.thumbs_size);
      const url = r => URL.createObjectURL(new Blob([pack.subarray(r[0], r[0] + r[1])], { type: 'image/jpeg' }));
      if (pack) items.forEach((e, i) => { if (e.thumb) g.thumbs.set(i, url(e.thumb)); if (e.preview) g.previews.set(i, url(e.preview)); });
    } catch (e) { /* Broken thumbnails: the gallery shows the original or a placeholder icon */ }
  }
  // One-time shares only show thumbnails; single files aren't fetched
  if (!d.one_time) g.id = await E2EDL.galleryJob({ url: FILE_URL + '?inline=1' }, g.info, items).catch(() => null);
  E2EG = g;
}
// Address of file i: available right away with a service worker; otherwise decrypted into memory in the page (async, result cached)
const swItem = i => `/__e2e/${E2EG.id}/i/${i}/${encodeURIComponent(E2EG.items[i].name)}`;
async function e2eItem(i) {
  if (E2EG.id) return swItem(i);
  if (!E2EG.cache.has(i)) {
    const e = E2EG.items[i];
    if (e.size > E2EDL.MEM_CAP) throw new Error(t('e2e.tooBig'));
    E2EG.cache.set(i, E2EDL.rangeBlob({ url: FILE_URL + '?inline=1' }, E2EG.info, e.off, e.off + e.size - 1, e.type)
      .then(b => { const u = URL.createObjectURL(b); E2EG.ready.set(i, u); return u; }).catch(err => { E2EG.cache.delete(i); throw err; }));
  }
  return E2EG.cache.get(i);
}
const e2eReady = i => E2EG.id ? swItem(i) : E2EG.ready.get(i) || '';

// A page that is only a message: the share is gone, or its key is missing or wrong
function renderState(icon, title, desc) {
  box.className = 'center';
  box.innerHTML = `
    <div style="padding:20px 0;">
      <div class="state-ic">${icon}</div>
      <h2 class="danger" style="margin-top:10px">${S(title)}</h2>
      <p class="muted">${S(desc)}</p>
      <a class="primary accent button" style="margin-top:12px;" href="/">${S('common.home')}</a>
    </div>`;
}
const renderNoKey = kind => renderState(LOCK_ICON, `share.${kind}Title`, `share.${kind}Desc`);
const renderExpired = () => renderState(CLOCK_ICON, 'expired.title', 'expired.desc');
// "End-to-end encrypted" note under the details: with short codes (4 / 6 characters), say honestly that they don't stop the server
function e2eNote(d) {
  if (!d.e2e) return '';
  const n = d.code_len || (d.code ? d.code.length : 0);
  const text = !d.has_code ? S('share.e2eNoteLink') : n && n < 8 ? S('share.e2eNoteShort', { n }) : S('share.e2eNote');
  return `<p class="sh-foot e2e-note">${LOCK_ICON}<span><b>${S('share.e2eBadge')}</b><br>${text} <a href="/special#privacy">${S('share.e2eHow')}</a></span></p>`;
}
async function confirmOnce() {
  try { return (await fetch(API_URL + '/confirm', { method: 'POST' })).ok; } catch (e) { return false; }
}
const e2eInfo = d => ({ ck: d.ck, size: d.size, sha: d.sha256, name: d.filename || 'download.bin', type: d.mime_type || '' });
// "Save as" (desktop Chrome / Edge; call it right at the click). null: the user cancelled; undefined: the browser wouldn't open it
const pickSave = async name => { try { return await E2EDL.pickFile(name); } catch (e) {} };
// ---- The button that started a download says how it's going: it fills up, then shows a green tick for a few seconds. Only problems are written below it (dlStatus)
const TICK = '<svg class="dl-tick" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1f9d47"/><path d="M6.7 12.5l3.6 3.6 7.1-7.4" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SHORTER = { 'dl.wait': 'dl.waitShort', 'dl.part': 'dl.partShort', 'e2e.saved': 'gh.saved' };
// key: 'dl.part' (args.p: percent), 'dl.wait' (percent not known), a text for "done", or null for the button's own label. The icon buttons in a gallery show no text
function btnSay(btn, key, args) {
  const state = key && (key.startsWith('dl.') ? key.slice(3) : 'done'), text = () => btn.querySelector('.dl-say > span');
  clearTimeout(btn._say);
  if (state) btn.style.setProperty('--p', args ? args.p / 100 : 0);
  if (state === 'part' && btn.dataset.say === 'part') { if (text()) setKey(text(), text().dataset.i18n, args); return; }
  const from = btn.offsetWidth, row = btn.parentElement, high = row.offsetHeight;
  btn._glide?.cancel();   // measured at its real width, not half way through the last change
  if (!btn.dataset.say) btn._own = btn.offsetWidth;
  btn.style.minWidth = ''; btn.querySelector('.dl-say')?.remove(); delete btn.dataset.say;
  if (state) {
    btn.dataset.say = state;
    btn.insertAdjacentHTML('beforeend', `<span class="dl-say">${state === 'done' ? TICK : '<i></i>'}${btn.matches('.primary') ? '<span></span>' : ''}</span>`);
  }
  if (text()) {
    // Never narrower than the button's own label, so the buttons beside it stay on their line. Measured with 100%, so the width doesn't change while the number grows.
    // Where the text doesn't fit, or would push the next button to a new line, a shorter one
    btn.style.minWidth = atLeast(btn._own); setKey(text(), key, { p: 100 });
    const box = getComputedStyle(btn), room = btn.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight);
    if (SHORTER[key] && (row.offsetHeight > high || text().parentElement.offsetWidth > room + 1)) setKey(text(), SHORTER[key], { p: 100 });
    btn.style.minWidth = atLeast(btn.offsetWidth);
    if (args) setKey(text(), text().dataset.i18n, args);
  }
  const to = btn.offsetWidth, size = w => ({ width: w + 'px', minWidth: w + 'px' });
  if (Math.abs(from - to) > 1 && !reducedMotion()) btn._glide = btn.animate([size(from), size(to)], { duration: 350, easing: 'cubic-bezier(.32,.72,0,1)' });
}
const atLeast = w => `min(${w}px,100%)`;   // the window may get narrower meanwhile (a phone being turned)
const btnBack = btn => { if (btn.dataset.say) btnSay(btn, null); };
// part: 0 to 1, or nothing when it isn't known
function dlBusy(btn, part) {
  if (btn.dataset.say !== 'part') { document.querySelector('#dlProgress')?.classList.add('hidden'); document.querySelector('#saveHereBtn')?.remove(); }
  if (part == null) btnSay(btn, 'dl.wait'); else btnSay(btn, 'dl.part', { p: Math.floor(part * 100) });
}
// stay: the page turns to dust next (one-time shares), so the tick stays
function dlDone(btn, key = 'e2e.saved', stay = false) {
  btnSay(btn, key);
  if (stay) return;
  dlStatus(key); document.querySelector('#dlProgress')?.classList.add('quiet');   // for screen readers
  btn._say = setTimeout(btnBack, 5000, btn);
}
const progressHtml = '<div id="dlProgress" class="hidden" role="status"><div class="meta" id="dlMsg"></div></div>';
// btn: the button that started it gets its own label back, and the message goes below it (buttons such as "Save here instead" follow)
function dlStatus(key, args, btn) {
  const p = document.querySelector('#dlProgress'); if (!p) return;
  if (btn) {
    btnBack(btn);
    const b = document.querySelector('#saveHereBtn');
    if (btn.closest('.sh-acts') && btn.nextElementSibling !== p) { btn.after(p); if (b) p.after(b); }
  }
  p.classList.remove('hidden', 'quiet');
  setKey(document.querySelector('#dlMsg'), key, args);
}
const TOUCH_SAVE = E2EDL.isMobile || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);   // iPads report a Mac
// After a one-time share is destroyed: the file details and download buttons "turn to dust" (snap.js, loaded only when needed), and the card shrinks to a confirmation.
// The title goes too. What stays: when encrypted text was generated, the whole encrypted text area (the text still needs copying).
let snapLoad = null;
function loadSnap() {
  return snapLoad || (snapLoad = new Promise((res, rej) => {
    const sc = document.createElement('script'); sc.src = '/static/js/snap.js?v=20261228-2';
    sc.onload = res; sc.onerror = rej; document.head.append(sc);
  }));
}
// After a save prompt on a phone or tablet ("View / Download"): resolves once the page is in front again.
// Signs: the page lost focus or was hidden and is back; or the person touches the page. If neither shows up, it starts after 20 s anyway.
function backOnPage() {
  return new Promise(res => {
    let left = false, over = false;
    const evs = [[window, 'blur'], [window, 'focus'], [document, 'visibilitychange'], [window, 'pageshow'], [document, 'pointerup']];
    const finish = delay => {
      if (over) return; over = true;
      for (const [tg, ev] of evs) tg.removeEventListener(ev, on, true);
      clearTimeout(cap);
      setTimeout(res, delay);
    };
    function on(e) {
      const ty = e.type === 'visibilitychange' ? (document.hidden ? 'hide' : 'show') : e.type;
      if (ty === 'blur' || ty === 'hide') left = true;
      else if ((ty === 'focus' || ty === 'show' || ty === 'pageshow') && left) finish(350);
      else if (ty === 'pointerup') finish(400);   // after the tap's click has gone through
    }
    for (const [tg, ev] of evs) tg.addEventListener(ev, on, true);
    const cap = setTimeout(() => finish(0), 20000);
  });
}

// extra: an element to put in the confirmation (e.g. "Copy again")
async function snapAway(msgKey, extra) {
  const card = document.querySelector('#shareState > .result-box'); if (!card) return;
  const keepText = msgKey === 'once.destroyedText';
  const gone = [...card.children].filter(el => !(keepText && el.matches('.enc-box')));
  const panel = document.createElement('div');
  panel.className = 'once-gone'; panel.setAttribute('role', 'status');
  panel.innerHTML = `<h1 data-i18n="once.goneTitle">${esc(t('once.goneTitle'))}</h1>
    <p data-i18n="${msgKey}">${esc(t(msgKey))}</p>`;
  // The coloured band turns to dust with the rest; it is taken out of the card first because it lies behind everything
  const strip = document.querySelector('.sh-band'), banded = strip && strip.offsetHeight;
  if (banded) { strip.style.height = strip.offsetHeight + 'px'; strip.classList.add('free'); box.parentElement.prepend(strip); }
  // The confirmation comes in while the last specks are still flying
  let swapped = false;
  const swap = () => {
    if (swapped) return; swapped = true;
    if (strip) strip.remove();
    document.body.classList.remove('banded', 'dusting');
    // Shrink the card height smoothly: measure the heights before and after, then transition
    const h0 = card.offsetHeight;
    for (const el of gone) el.remove();
    card.prepend(panel);
    if (extra) panel.append(extra);
    const h1 = card.offsetHeight;
    if (reducedMotion() || Math.abs(h0 - h1) < 2) { panel.offsetHeight; panel.classList.add('show'); return; }
    Object.assign(card.style, { height: h0 + 'px', overflow: 'hidden' });
    card.offsetHeight;
    panel.classList.add('show');
    card.style.transition = 'height .5s cubic-bezier(.4,0,.2,1)'; card.style.height = h1 + 'px';
    setTimeout(() => Object.assign(card.style, { height: '', overflow: '', transition: '' }), 560);
  };
  try { await loadSnap(); await Snap.dust(gone, { band: banded ? strip : null, start: () => banded && document.body.classList.add('dusting'), late: swap }); }
  catch (e) {}
  swap();
}

// A button under the message: clicking calls retry() (called inside the click so the browser allows opening "Save as")
function saveButton(msgKey, btnKey, retry, from) {
  dlStatus(msgKey, null, from);
  let b = document.querySelector('#saveHereBtn');
  if (!b) {
    b = document.createElement('button');
    b.className = 'primary accent wide'; b.id = 'saveHereBtn'; b.style.marginTop = '8px';
    document.querySelector('#dlProgress').after(b);
  }
  b.dataset.i18n = btnKey; b.textContent = t(btnKey);
  b.onclick = () => { b.remove(); retry(); };
}
// The download was stopped (most likely a download manager took over): say so, and offer a "Save here instead" button (no longer handing it to the browser's download)
const takenOver = (retry, from) => saveButton('e2e.takenOver', 'e2e.saveHere', retry, from);
const errMsg = e => e && e.code === 'checksum' ? t('e2e.checksum') : e && e.code === 'gone' ? t('e2e.gone') : (e && e.message) || String(e);
// Save an end-to-end encrypted file. Must be called directly in the click handler (Chrome's "Save as" dialog has to open at the moment of the user's click).
// src: { url } ciphertext on the server / GitHub, or { file } a local ciphertext file the user chose
// once: one-time share — { claimed: already claimed (got a link via GitHub), claim(): claim it, setNote(key, args) } ;
//   as soon as the file is confirmed saved completely ("Save as" finished writing, or it was decrypted in memory and verified), tell the server to delete it
async function e2eSave(d, src, once, opt = {}) {
  const btn = opt.btn, info = e2eInfo(d), total = E2E.layout(d.size).total;
  const onBytes = n => dlBusy(btn, total ? n / total : 1);
  const claim = async () => !once || once.claimed || await once.claim();
  const fail = e => dlStatus('e2e.failed', { msg: errMsg(e) }, btn);
  try {
    // Desktop Chrome / Edge: always use "Save as", with the page writing the file itself. This isn't a browser download, so download managers such as IDM don't take over
    if (E2EDL.canFSA) {
      let handle = opt.handle || null;   // opt.handle: "Save as" was already opened at the click (Download via GitHub)
      if (!handle) {
        handle = await pickSave(info.name);
        if (handle === null) return;   // The user cancelled
      }
      // The browser won't open "Save as": too long since the last click (e.g. spent a while choosing the file to decrypt, or fetched the file from GitHub first).
      // Don't switch to a browser download (download managers such as IDM would take over and can't get the decrypted file); ask the user to click again
      if (handle === undefined && !opt.asked) {
        saveButton('e2e.clickToSave', 'e2e.saveDecrypted', () => e2eSave(d, src, once, { ...opt, asked: true }), btn);
        return;
      }
      if (handle) {
        if (!await claim()) return;
        dlBusy(btn, 0);
        await E2EDL.writeTo(handle, src, info, onBytes);
        if (once) await confirmOnce();
        dlDone(btn, 'e2e.saved', !!once);
        if (once) once.done('once.destroyed');
        return;
      }
    }
    // opt.noSW: a download manager just took over the browser download, so don't hand it to the browser's download this time
    const useSW = !opt.noSW && (!once || d.size > E2EDL.MEM_CAP) && await E2EDL.sw();
    if (!useSW) {
      if (d.size > E2EDL.MEM_CAP) { dlStatus(opt.noSW ? 'e2e.takenOverBig' : 'e2e.tooBig', null, btn); return; }
      if (!await claim()) return;
      dlBusy(btn, 0);
      const blob = await E2EDL.toBlob(src, info, onBytes);
      if (once) {
        await confirmOnce(); dlDone(btn, 'e2e.saved', true);
        E2EDL.saveBlob(blob, info.name);
        // Phones and tablets show a "View / Download" prompt over the page: the dust waits until the page is in front again
        once.done('once.destroyedMem', TOUCH_SAVE ? backOnPage() : null);
        return;
      }
      dlDone(btn);
      E2EDL.saveBlob(blob, info.name);
      return;
    }
    // The service worker decrypts while downloading (large one-time shares go this way too: after the server sees the transfer complete, this browser can still download again within the retry window)
    if (!await claim()) return;
    dlBusy(btn);
    const job = await E2EDL.viaSW(src, info);
    if (job === null) { fail(new Error(t('e2e.tooBig'))); return; }
    job.done.then(r => r.ok ? dlDone(btn)
      : r.error === 'cancelled' ? takenOver(() => e2eSave(d, src, once && { ...once, claimed: true }, { noSW: true, btn }), btn)
      : fail({ code: r.error === 'checksum' ? 'checksum' : '', message: r.error }));
  } catch (e) { fail(e); }
}

function renderText(d, exp) {
  // Short messages are set larger
  const text = d.text || '', short = text.length <= 160 && text.split('\n').length <= 6;
  openPage(true, `
    <div class="sh-text${short ? ' short' : ''}${d.one_time ? ' once' : ''}">
      <div class="sh-thead">
        ${fileIcon('text')}<h1>${S('share.textTitle')}</h1><span class="sh-tsize">${fmtSize(new Blob([text]).size)}</span>
        <button class="primary accent" id="copyTextBtn">${COPY_ICON}<span data-i18n="share.copyText">${esc(t('share.copyText'))}</span></button>
      </div>
      ${d.one_time ? (d.e2e ? onceNote('once.textE2E') : onceNote('once.text', { d: exp })) : ''}
      <div id="textContent" class="text-content">${esc(text)}</div>
    </div>
    ${detailsHtml(d)}`);
  bindCodeAndSha(d);
  document.querySelector('#copyTextBtn').onclick = async e => {
    const btn = e.currentTarget, ok = await copy(text);
    flash(btn.querySelector('span'), ok ? 'common.copied' : 'share.copyFailed', 'share.copyText');
    // One-time text: once it's copied, it turns to dust (end-to-end encrypted text was already deleted when opened; other text is deleted now).
    // Only after a successful copy, so the text never vanishes without being on the clipboard. "Copy again" stays while the page is open.
    if (!d.one_time || !ok || btn.dataset.gone) return;
    btn.dataset.gone = '1';
    if (!d.destroyed && !(d.destroyed = await confirmOnce())) { delete btn.dataset.gone; return; }
    const again = document.createElement('button');
    again.className = 'primary wide'; again.id = 'copyAgainBtn';
    again.dataset.i18n = 'share.copyAgain'; again.textContent = t('share.copyAgain');
    again.onclick = async () => { if (await copy(d.text || '')) flash(again, 'share.copiedText', 'share.copyAgain'); };
    setTimeout(() => snapAway('once.destroyedCopied', again), 700);   // let "Text copied ✓" show first
  };
}

// ---- A picture that is still loading. With a preview: blurred, in the picture's final size, so nothing moves when it arrives. Without one (older shares, pictures the sender's
// browser couldn't open): the document other file types have. Either stays if the picture can't be shown, so the browser's broken-picture icon never appears
const RING = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20"/><circle class="on" cx="24" cy="24" r="20" pathLength="100"/></svg>';
function pictureHtml(d, filename) {
  const p = d.pic, alt = esc(filename);
  if (!p) return `<div class="sh-pic wait" aria-busy="true"><img id="shareImg" class="sh-img" alt="${alt}">${docArt('image', extLabel(filename), `<span class="sh-bar${d.e2e ? '' : ' any'}"><i></i></span>`)}</div>`;
  // An empty picture of the same size takes exactly the room the real one will
  const blank = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${p.w}' height='${p.h}'/%3E`;
  return `<div class="sh-pic wait" aria-busy="true"><img id="shareImg" class="sh-img" src="${blank}" alt="${alt}"><div class="sh-tiny" style="--tiny:url(${p.src})" aria-hidden="true"><i></i>${Math.min(p.w, p.h) < 120 ? '' : `<span class="sh-chip">${RING}</span>`}</div></div>`;
}
const pictureProgress = part => document.querySelector('.sh-pic').style.setProperty('--p', Math.min(100, Math.round(part * 100)));
// Resolves with the <img> once the picture is on the page, or null if this browser can't show it
async function showPicture(src) {
  const el = document.querySelector('.sh-pic'), img = document.querySelector('#shareImg'), over = el.querySelector('.sh-tiny, .sh-doc'), doc = over.matches('.sh-doc');
  const im = doc ? img : new Image();   // Behind the document the picture loads in place (one request); a preview keeps its size until the picture is ready
  const ok = await new Promise(res => { im.onload = () => res(true); im.onerror = () => res(false); im.src = src; });
  el.setAttribute('aria-busy', 'false');
  if (!ok) { el.classList.add('stuck'); return null; }
  if (!doc) img.src = src;
  await Promise.race([img.decode().catch(() => {}), new Promise(r => setTimeout(r, 1000))]);   // so the fade doesn't stutter on a large picture
  const from = el.getBoundingClientRect();
  el.classList.remove('wait');
  if (doc && !reducedMotion()) {
    // The document grows into the picture, and the page moves along with it
    const to = el.getBoundingClientRect(), how = { duration: 500, easing: 'cubic-bezier(.32,.72,0,1)' }, size = r => ({ width: r.width + 'px', height: r.height + 'px' });
    el.classList.add('grow');
    img.animate([{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], how);
    el.animate([size(from), size(to)], how).onfinish = () => el.classList.remove('grow');
  }
  const gone = new Promise(r => setTimeout(r, 520)).then(() => over.remove());
  if (doc) await gone;   // The band takes its colour afterwards: redrawing its blur while the page grows makes the movement stutter
  return img;
}

function renderImage(d, filename) {
  // End-to-end encrypted images: decrypted into memory and shown via a blob address (also used for copying the image)
  let imgUrl = FILE_URL + '?inline=1';
  openPage(true, `
    <div class="card sh-hero">
      ${band('image')}
      <div class="sh-art">${pictureHtml(d, filename)}</div>
      <div class="sh-body">
      ${heroName(filename)}
      <p class="sh-sub">${S('share.sub', { size: fmtSize(d.size), kind: { key: 'kind.image' } })}</p>
      <div class="sh-acts">
        ${downloadBtn(FILE_URL, filename, 'share.download')}
        ${progressHtml}
        ${githubBlock(d)}
        <button class="primary tinted wide" id="copyImgBtn">${COPY_ICON}${S('share.copyImage')}</button>
        <div id="imgMsg" class="meta sh-msg"></div>
      </div>
      </div>
    </div>
    ${detailsHtml(d)}`);
  bindCodeAndSha(d);
  bindGithub(d, filename);
  // Colour the band (right away with a preview), and keep a small preview for the local history
  if (d.pic) whenLoaded(Object.assign(new Image(), { src: d.pic.src }), tintBand);
  const show = async src => { const img = await showPicture(src); if (!img) return; if (!d.pic) tintBand(img); const u = await makeThumb(img); if (u) setHistoryThumb(d.token, u); };
  if (!d.e2e) show(imgUrl);
  // Wide screens show the picture beside its name; a click (or Enter) shows it as large as the window, another click or Esc closes it
  const pic = document.querySelector('#shareImg'), wide = matchMedia('(min-width:1000px)');
  const zoom = on => { if (on && pic.closest('.wait')) return; pic.classList.toggle('zoomed', on); document.documentElement.classList.toggle('lb-open', on); };
  const role = () => { if (wide.matches) { pic.tabIndex = 0; pic.setAttribute('role', 'button'); } else { pic.removeAttribute('tabindex'); pic.removeAttribute('role'); zoom(false); } };
  role(); wide.addEventListener('change', role);
  pic.onclick = () => { if (wide.matches) zoom(!pic.classList.contains('zoomed')); };
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') zoom(false);
    else if ((e.key === 'Enter' || e.key === ' ') && document.activeElement === pic) { e.preventDefault(); pic.onclick(); }
  });
  if (d.e2e) {
    let blob = null;
    const total = E2E.layout(d.size).total;
    const ready = E2EDL.toBlob({ url: FILE_URL }, e2eInfo(d), n => pictureProgress(n / total)).then(b => {
      blob = b; imgUrl = URL.createObjectURL(b); show(imgUrl); return b;
    }).catch(e => { document.querySelector('.sh-pic').classList.add('stuck'); dlStatus('e2e.failed', { msg: errMsg(e) }); throw e; });
    // Same as any other file: desktop Chrome / Edge open "Save as" at the click and the page writes the file. The image is already decrypted
    // in memory for the preview, so it's saved from there instead of being fetched again
    document.querySelector('#dlBtn').addEventListener('click', async e => {
      e.preventDefault();
      const btn = e.currentTarget;
      let handle;
      if (E2EDL.canFSA) {
        handle = await pickSave(filename);
        if (handle === null) return;   // The user cancelled
      }
      try {
        if (!blob) dlBusy(btn);
        const b = blob || await ready;
        if (handle) await E2EDL.writeStream(handle, () => b.stream()); else E2EDL.saveBlob(b, filename);
        dlDone(btn);
      } catch (err) {
        E2EDL.discard(handle);   // the empty file "Save as" created
        dlStatus('e2e.failed', { msg: errMsg(err) }, btn);
      }
    });
  }
  document.querySelector('#copyImgBtn').onclick = async e => {
    const label = e.currentTarget.querySelector('span');   // Change only the text, keep the icon
    if (await copyImage(imgUrl)) flash(label, 'share.copiedImage', 'share.copyImage');
    else setKey(document.querySelector('#imgMsg'), 'share.noImageClipboard');
  };
}

// Fetch the image and convert it to PNG (clipboards support PNG best)
async function imagePng(url) {
  const blob = await (await fetch(url)).blob();
  if (blob.type === 'image/png') return blob;
  const bmp = await createImageBitmap(blob);
  const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height;
  c.getContext('2d').drawImage(bmp, 0, 0);
  return await new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('toBlob')), 'image/png'));
}
// Copy the image to the clipboard; returns whether it worked. First hand a Promise to ClipboardItem (Safari requires write to be called at the moment of the click);
// browsers that don't accept a Promise get it written once the image has been fetched.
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
  const mime = (d.mime_type || '').toLowerCase();
  const ext = (filename.split('.').pop() || '').toLowerCase();
  const VIDEO_EXT = ['mp4', 'mov', 'm4v', 'webm', 'ogv'];
  const AUDIO_EXT = ['mp3', 'wav', 'aac', 'flac', 'oga', 'm4a', 'ogg'];
  const bundle = Array.isArray(d.bundle) ? d.bundle : null;
  const once = !!d.one_time;
  const isVideo = !bundle && (mime.startsWith('video/') || VIDEO_EXT.includes(ext));
  const isAudio = !bundle && !isVideo && (mime.startsWith('audio/') || AUDIO_EXT.includes(ext));
  // No <source type=...> filtering: set src directly and let the browser try decoding the actual content
  // (otherwise Chrome rejects .mov=video/quicktime etc. as unsupported from the type string without even trying).
  const playerHtml = once || bundle ? ''
    : isVideo
    ? `<video id="mediaEl" controls preload="metadata" playsinline class="sh-img" style="width:100%;background:#000"></video><div id="mediaFallback" class="note hidden"></div>`
    : isAudio
    ? `<audio id="mediaEl" controls preload="metadata" class="sh-audio"></audio><div id="mediaFallback" class="note hidden"></div>`
    : '';
  const nImages = bundle ? bundle.filter(e => e.view).length : 0;
  const kind = bundle ? (nImages === bundle.length ? 'image' : 'zip') : isVideo ? 'video' : isAudio ? 'audio' : fileKind(filename, mime);
  const size = fmtSize(d.size);
  const sub = !bundle ? S('share.sub', { size, kind: { key: 'kind.' + kind } }) : S(nImages === bundle.length ? 'bundle.subImages' : 'bundle.subFiles', { n: bundle.length, size });
  openPage(!!bundle || (isVideo && !once), `
    <div class="card sh-hero">
      ${band(kind)}
      <div class="sh-art${isVideo && playerHtml ? ' sh-video' : ''}">${isVideo && playerHtml ? playerHtml : ''}${docArt(kind, extLabel(filename))}${nImages ? '<div class="sh-pile" aria-hidden="true"></div>' : ''}</div>
      <div class="sh-body">
      ${heroName(filename)}
      <p class="sh-sub">${sub}</p>
      ${isAudio ? playerHtml : ''}
      <div class="sh-acts">
        ${once ? (d.claimed ? onceNote('once.claimed', { d: exp }) : onceNote(bundle ? 'once.bundle' : 'once.file')) : ''}
        ${downloadBtn(FILE_URL, filename, bundle ? 'bundle.downloadAll' : 'share.download')}
        ${progressHtml}
        ${githubBlock(d)}
      </div>
      </div>
    </div>
    ${bundle ? bundleHtml(bundle, once) : ''}
    ${detailsHtml(d)}
    <section class="sh-group enc-box">
      <div class="card sh-list">
        <button type="button" class="sh-row sh-disc" id="encToggle" aria-expanded="false" aria-controls="encPanel"><span>${S('enc.title')}</span>${CHEV_ICON}</button>
        <div id="encPanel" class="sh-panel hidden">
          <p class="meta">${S('enc.desc')}</p>
          <button class="primary wide" id="encTextBtn" data-i18n="enc.textBtn">${esc(t('enc.textBtn'))}</button>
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
      </div>
      <p class="sh-foot">${S('enc.foot')}</p>
    </section>`);
  // Opens in two steps, so one stray click can't use up a one-time share
  document.querySelector('#encToggle').onclick = e => {
    const open = !document.querySelector('#encPanel').classList.toggle('hidden');
    e.currentTarget.setAttribute('aria-expanded', open);
  };

  pilePictures();
  bindCodeAndSha(d);
  if (bundle) bindBundle(bundle, d);

  const mediaEl = document.querySelector('#mediaEl');
  if (mediaEl) {
    // Can't be played here: a note takes the player's place (wide screens show a video as a document then, with the note by the buttons)
    const noPlayer = (key, html) => {
      const fb = document.querySelector('#mediaFallback'), art = document.querySelector('.sh-video');
      mediaEl.style.display = 'none'; fb.classList.remove('hidden'); setKey(fb, key, null, html);
      if (art && matchMedia('(min-width:1000px)').matches) { art.classList.remove('sh-video'); document.querySelector('.sh-acts').before(fb); }
    };
    if (!d.e2e) mediaEl.src = FILE_URL + '?inline=1';
    // End-to-end encrypted: decrypted by the service worker as playback proceeds; without one, files that aren't too big are decrypted whole and then played
    else (async () => {
      const src = await E2EDL.mediaUrl({ url: FILE_URL + '?inline=1' }, e2eInfo(d)).catch(() => null);
      if (src) { mediaEl.src = src; return; }
      if (d.size <= E2EDL.MEDIA_CAP) { mediaEl.src = URL.createObjectURL(await E2EDL.toBlob({ url: FILE_URL + '?inline=1' }, e2eInfo(d))); return; }
      noPlayer('e2e.noPlayer');
    })().catch(() => mediaEl.dispatchEvent(new Event('error')));
    mediaEl.addEventListener('error', () => noPlayer('share.mediaFallback', true), true);
  }

  // One-time shares: claim before downloading (or creating encrypted text). After claiming, this browser can download again within the retry window (a fallback if the download is blocked);
  // an incomplete download is restored automatically. If someone else claimed it, neither button works any more.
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
      const r = await fetch(API_URL + '/claim', { method: 'POST' });
      if (r.status === 404) { taken(); return false; }
      if (r.ok) setNote('once.retry', { m: (await r.json()).retry_minutes });
    } catch (e) {}   // Network hiccup: download as usual; the download request claims it too
    return true;
  };
  // One-time end-to-end encrypted share: destroyed as soon as the file is confirmed saved completely; the page's buttons are disabled with it
  let destroyed = false;
  // wait: a promise to wait for before the animation (the page being in front again after a save prompt)
  const destroyedUi = (msgKey = 'once.destroyed', wait = null) => {
    if (destroyed) return;
    destroyed = true;
    for (const sel of ['#dlBtn', '#encTextBtn', '#ghBtn']) { const el = document.querySelector(sel); if (el) { el.classList.add('disabled'); el.setAttribute('aria-disabled', 'true'); el.disabled = true; el.removeAttribute('href'); } }
    const n = document.querySelector('#onceNote'); if (n) n.remove();
    return Promise.resolve(wait).then(() => snapAway(msgKey));
  };
  const onceCtl = claimed => once ? { claimed, claim: claimOnce, done: destroyedUi } : null;
  bindGithub(d, filename, once ? { taken, retry: m => setNote('once.retryGh', { m }), ctl: onceCtl } : null);
  if (d.e2e) document.querySelector('#dlBtn').addEventListener('click', e => {
    e.preventDefault();
    if (destroyed || !e.currentTarget.getAttribute('href')) return;
    e2eSave(d, { url: FILE_URL }, onceCtl(false), { btn: e.currentTarget });
  });
  else if (once) document.querySelector('#dlBtn').addEventListener('click', async e => {
    e.preventDefault();
    const dl = e.currentTarget;
    if (!dl.getAttribute('href') || !(await claimOnce())) return;
    const a = document.createElement('a');
    a.href = FILE_URL; a.download = filename; document.body.append(a); a.click(); a.remove();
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
      let buf;
      if (d.e2e) {
        // End-to-end encrypted: decrypt here, then repackage in the "encrypted text" format with a new random key (the decryption tools stay the same)
        if (d.size > E2EDL.MEM_CAP) throw new Error(t('e2e.tooBig'));
        const plain = new Uint8Array(await (await E2EDL.toBlob({ url: FILE_URL }, e2eInfo(d), n => { bar.style.width = (10 + 60 * n / E2E.layout(d.size).total) + '%'; })).arrayBuffer());
        const c = await E2E.legacyContainer(plain, filename, d.sha256);
        document.querySelector('#keyBox').value = c.key; d.enc_key = c.key;
        buf = c.bytes.buffer;
      } else {
        const resp = await fetch(FILE_URL + '?enc=1');
        if (!resp.ok) throw new Error(t('enc.fetchFailed'));
        buf = await resp.arrayBuffer();
      }
      bar.style.width = '70%'; setKey(msg, 'enc.encoding');
      const b64 = abToB64(buf);
      bar.style.width = '100%'; setKey(msg, 'enc.done');
      document.querySelector('#keyReveal').classList.remove('hidden');
      renderEncText(wrap, b64);
      setKey(btn, 'enc.generated');
      if (d.e2e && once && await confirmOnce()) destroyedUi('once.destroyedText');   // The encrypted text has been created, so the one-time share is destroyed right away
    } catch (e) {
      setKey(msg, 'enc.failed', { msg: e.message });
      btn.disabled = false; setKey(btn, 'enc.textBtn');
    }
  };
}

function renderEncText(wrap, b64) {
  wrap.classList.remove('hidden');
  const LIMIT = 8 * 1024 * 1024; // Max size of one chunk; larger ones are split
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

// ---------------------------------------------------------------- Multi-file shares: gallery + file list
// Each file can be fetched on its own: /download/<token>/item/<i> (shown inline; ?dl=1 downloads),
// images also have a /thumb thumbnail, and formats browsers can't show directly, such as HEIC/TIFF, have a /preview.
const DL_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>';
const itemUrl = i => `${FILE_URL}/item/${i}`;
const thumbUrl = (e, i) => E2EG ? E2EG.thumbs.get(i) || (e.view === 'orig' && E2EG.id ? swItem(i) : '')
  : e.thumb ? itemUrl(i) + '/thumb' : e.view === 'orig' ? itemUrl(i) : '';
const viewUrl = (e, i) => E2EG ? (e.view === 'preview' ? E2EG.previews.get(i) || '' : e2eReady(i) || thumbUrl(e, i))
  : e.view === 'preview' ? itemUrl(i) + '/preview' : itemUrl(i);
const dlUrl = i => E2EG ? (E2EG.id ? swItem(i) + '?dl=1' : '#') : itemUrl(i) + '?dl=1';

const NO_PREVIEW = `<span class="g-ph"><svg viewBox="0 0 24 24" aria-hidden="true">${FILE_ART.image}</svg></span>`;

// once: one-time shares only show thumbnails; no opening large images and no per-file download buttons
function bundleHtml(bundle, once = false) {
  const images = [], files = [];
  bundle.forEach((e, i) => (e.view ? images : files).push([e, i]));
  let html = '';
  if (images.length) {
    const tiles = images.map(([e, i], k) => {
      const src = once ? (E2EG ? E2EG.thumbs.get(i) || '' : e.thumb ? itemUrl(i) + '/thumb' : '') : thumbUrl(e, i);
      return `<div class="g-tile" data-k="${k}">
        <button type="button" class="g-open" data-k="${k}" aria-label="${esc(e.name)}"${once ? ' disabled' : ''}>${src
          ? `<img src="${esc(src)}" alt="${esc(e.name)}" loading="lazy" decoding="async" data-i="${i}">`
          : NO_PREVIEW}</button>
        <span class="g-name">${esc(e.name)}</span>
        ${once ? '' : `<a class="g-dl" data-i="${i}" href="${dlUrl(i)}" download="${esc(e.name)}" data-i18n-title="bundle.downloadOne" title="${esc(t('bundle.downloadOne'))}">${DL_ICON}</a>`}
      </div>`;
    }).join('');
    html += `
      <section class="sh-group">
        <h2 class="sh-label">${S('bundle.images', { n: images.length })}</h2>
        <div class="card sh-gallery"><div class="gallery" id="gallery">${tiles}</div></div>
      </section>`;
  }
  if (files.length) {
    const rows = files.map(([e, i]) => `<li>
        ${fileIcon(fileKind(e.name, e.mime))}
        <span class="bl-name">${esc(e.name)}</span>
        <span class="bl-size meta">${esc(fmtSize(e.size))}</span>
        ${once ? '' : `<a class="bl-dl" data-i="${i}" href="${dlUrl(i)}" download="${esc(e.name)}" data-i18n-title="bundle.downloadOne" title="${esc(t('bundle.downloadOne'))}">${DL_ICON}</a>`}
      </li>`).join('');
    html += `
      <section class="sh-group">
        <h2 class="sh-label">${S('bundle.files', { n: files.length })}</h2>
        <ul class="card bundle-list">${rows}</ul>
      </section>`;
  }
  return html;
}

function bindBundle(bundle, d) {
  ghItems = !!d.github_items; ghDirectMax = d.github_direct_max || 0;
  // Downloading a single file when end-to-end encrypted: with a service worker, open its download address in a hidden iframe (Chrome cancels <a download> pointing at a service worker),
  // without one, decrypt in the page and save
  if (E2EG && !d.one_time && !bindBundle.bound) {
    bindBundle.bound = true;
    document.addEventListener('click', async ev => {
      const a = ev.target.closest('.g-dl, .bl-dl, #lbDl'); if (!a || a.dataset.i == null) return;
      ev.preventDefault();
      const i = Number(a.dataset.i), e = E2EG.items[i], src = { url: FILE_URL + '?inline=1' };
      const failed = err => { back(); dlStatus('e2e.failed', { msg: errMsg(err) }); };
      // In the large viewer the button belongs to the picture shown now: by the time a download ends, that may be another one
      const here = () => Number(a.dataset.i) === i, busy = () => here() && dlBusy(a), done = () => here() && dlDone(a), back = () => here() && btnBack(a);
      const inMemory = async () => {
        if (e.size > E2EDL.MEM_CAP) throw new Error(t('e2e.takenOverBig'));
        E2EDL.saveBlob(await E2EDL.rangeBlob(src, E2EG.info, e.off, e.off + e.size - 1, e.type), e.name);
      };
      try {
        // Desktop Chrome / Edge: "Save as", with the page writing the file itself (download managers don't take over)
        if (E2EDL.canFSA) {
          const h = await pickSave(e.name);
          if (h === null) return;
          if (h) {
            busy();
            await E2EDL.writeStream(h, () => E2EDL.rangeStream(src, E2EG.info, e.off, e.off + e.size - 1));
            done(); return;
          }
        }
        busy();
        if (E2EG.id) {
          E2EDL.swDownload(swItem(i) + '?dl=1').done.then(r => {
            if (r.ok) { done(); return; }
            if (r.error === 'cancelled') { back(); takenOver(() => { busy(); inMemory().then(done, failed); }); }
            else failed({ code: r.error === 'checksum' ? 'checksum' : '', message: r.error });
          });
          return;
        }
        await inMemory(); done();
      } catch (err) { failed(err); }
    });
  }
  const images = bundle.map((e, i) => ({ ...e, i })).filter(e => e.view);
  const gallery = document.querySelector('#gallery');
  if (!gallery) return;
  // If making a thumbnail failed (unsupported format / image too large), fall back to the original, then to a placeholder icon
  gallery.querySelectorAll('img[data-i]').forEach(img => {
    img.addEventListener('error', () => {
      const e = bundle[Number(img.dataset.i)];
      const orig = E2EG ? (E2EG.id ? swItem(Number(img.dataset.i)) : '') : itemUrl(img.dataset.i);
      if (orig && e.view === 'orig' && !d.one_time && !img.src.endsWith(orig)) { img.src = orig; return; }
      img.outerHTML = NO_PREVIEW;
    });
  });
  if (d.one_time) return;
  // Without a service worker (Safari): originals without thumbnails are decrypted in the page and then shown
  if (E2EG && !E2EG.id) gallery.querySelectorAll('.g-tile').forEach(tile => {
    const k = Number(tile.dataset.k), x = images[k];
    if (x.view !== 'orig' || E2EG.thumbs.has(x.i)) return;
    const ph = tile.querySelector('.g-ph'); if (!ph) return;
    ph.classList.add('wait');
    e2eItem(x.i).then(u => { const im = new Image(); im.alt = x.name; im.onload = () => ph.replaceWith(im); im.onerror = () => ph.classList.remove('wait'); im.src = u; }).catch(() => ph.classList.remove('wait'));
  });
  gallery.querySelectorAll('.g-open').forEach(b => { b.onclick = () => openLightbox(images, Number(b.dataset.k)); });
}

// Large image viewer: ← → to switch, Esc to close, swipe left/right on phones
let lb = null, ghItems = false, ghDirectMax = 0;   // ghDirectMax: files up to this size are saved from GitHub by the page itself (see saveGithub)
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
// dir: 1 next / -1 previous (slide), 0 just opened (fade in)
function showSlide(k, dir = 0) {
  const n = lb.images.length;
  k = (k + n) % n;
  lb.k = k;
  slideOut(dir);
  const e = lb.images[k];
  const full = viewUrl(e, e.i), thumb = thumbUrl(e, e.i);
  lb.count.textContent = `${k + 1} / ${n}`;
  lb.name.textContent = e.name;
  lb.dl.href = dlUrl(e.i); lb.dl.setAttribute('download', e.name); lb.dl.dataset.i = e.i;
  lb.root.classList.toggle('single', n === 1);
  setKey(lb.msg, null);
  lb.ghBtn.disabled = false; setKey(lb.ghLabel, 'bundle.github');
  btnSay(lb.dl, null); btnSay(lb.ghBtn, null);
  lb.img.classList.remove('broken', 'natural');
  lb.img.alt = e.name;
  // If the original is already cached (the neighbours are prefetched), show it directly; otherwise show the thumbnail first and swap in the original when it arrives
  const pre = new Image();
  pre.src = full;
  const ready = pre.complete && pre.naturalWidth > 0;
  lb.img.src = ready || !thumb ? full : thumb;
  lb.full = full;
  slideIn(dir);
  if (!ready && thumb && thumb !== full) pre.onload = () => { if (lb.k === k) lb.img.src = full; };
  // End-to-end encrypted without a service worker: decrypt the original in the page, then swap it in
  if (E2EG && !E2EG.id && e.view === 'orig' && !e2eReady(e.i)) e2eItem(e.i).then(u => { if (lb.k === k) { lb.full = u; lb.img.src = u; } }).catch(() => {});
  // Prefetch the previous and next images
  [k - 1, k + 1].forEach(j => { const x = lb.images[(j + n) % n]; if (x) new Image().src = viewUrl(x, x.i); });
}
const SLIDE_PX = 90;
// When switching, leave a copy of the current image in place, sliding out the other way and fading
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
// The new image slides in from the direction of travel (on first open, a slight zoom and fade in)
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
        <a class="primary accent button" id="lbDl">${S('bundle.download')}</a>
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
    // The image fills the stage (so the size doesn't jump when the thumbnail becomes the original); an original smaller than the stage is shown at its own size, not enlarged
    if (o.img.src === new URL(o.full || '', location.href).href) {
      o.img.classList.remove('natural');
      const r = o.img.getBoundingClientRect();
      if (o.img.naturalWidth <= r.width && o.img.naturalHeight <= r.height) o.img.classList.add('natural');
    }
  });
  q('.lb-close').onclick = closeLightbox;
  q('.lb-prev').onclick = () => showSlide(o.k - 1, -1);
  q('.lb-next').onclick = () => showSlide(o.k + 1, 1);
  // Clicking empty space outside the image closes it (the image element fills the stage including the margins, so check against the actual picture area)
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
  // Download the current image via GitHub: "Save as" opens at the click and the page saves the file. Larger ones are in a release: open a blank page
  // synchronously first (window.open after an await gets blocked by the browser), then go to the link once it arrives
  o.ghBtn.onclick = async () => {
    const k = o.k, x = o.images[k];
    const direct = x.size <= ghDirectMax;
    let handle;
    if (direct && E2EDL.canFSA) {
      handle = await pickSave(x.name);
      if (handle === null) return;
    }
    const win = direct ? null : window.open('', '_blank');
    o.ghBtn.disabled = true; setKey(o.ghLabel, 'bundle.ghLoading'); setKey(o.msg, null);
    const slow = setTimeout(() => setKey(o.ghLabel, 'gh.preparing'), 3000);
    try {
      const r = await fetch(`${API_URL}/item/${x.i}/github`);
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.url) throw new Error(j.detail || t('gh.unavailable'));
      if (direct && j.direct) {
        try {
          await saveGithub(j.url, x.name, handle);
          if (o.k === k) { setKey(o.ghLabel, 'bundle.github'); dlDone(o.ghBtn, 'gh.saved'); }
          return;
        } catch (e) {}   // Show the link instead
      }
      E2EDL.discard(handle);
      if (win) { win.opener = null; win.location.href = j.url; }
      if (o.k === k) {
        o.msg.innerHTML = `${S(direct ? 'gh.openInstead' : 'bundle.ghReady')} <a href="${esc(j.url)}" target="_blank" rel="noopener">${S('bundle.ghOpen')}</a>` +
          (j.filename && j.filename !== x.name ? `<br>${S('gh.renamed', { name: j.filename, orig: x.name })}` : '');
        setKey(o.ghLabel, 'bundle.github');
      }
    } catch (e) {
      if (win) win.close();
      E2EDL.discard(handle);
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
