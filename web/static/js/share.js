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
// 端到端加密分享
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
    'e2e.decrypting': 'Decrypting in this browser {p}%',
    'e2e.downloading': 'Decrypting into your downloads…',
    'e2e.saved': 'Downloaded and verified ✓',
    'e2e.saving': 'Decrypting and saving…',
    'e2e.takenOver': 'The download stopped. If a download manager such as IDM took it over, it can’t open this file, because the file is decrypted only in this browser.',
    'e2e.saveHere': 'Save it here instead',
    'e2e.clickToSave': 'Ready to decrypt. Choose where to save the file:',
    'e2e.saveDecrypted': 'Save decrypted file',
    'e2e.takenOverBig': 'This file is too large to save without the browser’s own download. Turn off your download manager’s browser integration for this site and try again, or open the link in Chrome or Edge on a computer.',
    'e2e.failed': 'Download failed: {msg}',
    'e2e.checksum': 'the file didn’t match its checksum',
    'e2e.gone': 'this share is no longer available',
    'e2e.tooBig': 'This file is too large to decrypt in this browser. Open the link in Chrome, Edge or Firefox on a computer.',
    'e2e.saveAgain': 'Save again',
    'e2e.noPlayer': 'Online playback isn’t available in this browser for encrypted files of this size. Download the file to play it.',
    'once.destroyed': 'Saved and verified. This one-time share has now been deleted from the server.',
    'once.destroyedMem': 'Decrypted and verified, and the share has been deleted from the server. If the file didn’t save, use “Save again”. Keep this page open until it’s saved.',
    'once.destroyedText': 'The encrypted text is ready and this one-time share has been deleted from the server. Copy the text below before you leave this page.',
    'once.goneTitle': 'This one-time share is gone',
    'once.textE2E': 'One-time share: this text has been deleted from the server. Copy it before you leave this page.',
    'gh.e2eDirect': 'Downloading from GitHub and decrypting in this browser…',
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
    'e2e.decrypting': '正在浏览器里解密 {p}%',
    'e2e.downloading': '正在解密并下载…',
    'e2e.saved': '已下载并校验 ✓',
    'e2e.saving': '正在解密并保存…',
    'e2e.takenOver': '下载停止了。如果是 IDM 等下载管理器接管了下载，它打不开这个文件：文件只在这个浏览器里解密。',
    'e2e.saveHere': '改为在这里保存',
    'e2e.clickToSave': '可以解密了，请选择文件的保存位置：',
    'e2e.saveDecrypted': '保存解密后的文件',
    'e2e.takenOverBig': '文件太大，只能用浏览器自己的下载来保存。请在下载管理器里关闭对本站的浏览器集成后重试，或在电脑上用 Chrome 或 Edge 打开链接。',
    'e2e.failed': '下载失败：{msg}',
    'e2e.checksum': '文件与校验码不符',
    'e2e.gone': '这个分享已不存在',
    'e2e.tooBig': '文件太大，无法在这个浏览器里解密。请在电脑上用 Chrome、Edge 或 Firefox 打开链接。',
    'e2e.saveAgain': '重新保存',
    'e2e.noPlayer': '这个浏览器无法在线播放这么大的加密文件，请下载后播放。',
    'once.destroyed': '已保存并校验。这个一次性分享已从服务器删除。',
    'once.destroyedMem': '已解密并校验，分享已从服务器删除。如果文件没有保存成功，请点“重新保存”。保存好之前不要关闭这个页面。',
    'once.destroyedText': '加密文本已生成，这个一次性分享已从服务器删除。离开页面前请先复制下面的文本。',
    'once.goneTitle': '这个一次性分享已销毁',
    'once.textE2E': '一次性分享：这段文字已从服务器删除，离开本页前请先复制。',
    'gh.e2eDirect': '正在从 GitHub 下载并在浏览器里解密…',
    'gh.e2eRelease': 'GitHub 上的文件仍是加密的。请先点“打开下载”下载它，再在这里选择下载好的文件进行解密。',
    'gh.e2eChoose': '解密下载好的文件',
  },
});
const LOCK_ICON = '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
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
  return `<div class="copy-block share-code"><div class="copy-head"><span class="copy-label">${S('share.code')}</span><span class="copy-hint" data-i18n="share.clickToCopy">${esc(t('share.clickToCopy'))}</span></div><button type="button" class="copy-code-group" id="copyCodeBtn" data-len="${String(d.code).length}" aria-label="${esc(d.code)}">${digits}</button></div>`;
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
  .then(async d => {
    if (d.e2e && !await openE2E(d)) return;
    // 文本分享没有文件名时, 历史记录里存当前语言的 "文本内容"。
    const filename = d.filename || (d.type === 'text' ? t('share.textName') : 'download.bin');
    const isImage = d.type === 'file' && (d.mime_type || '').toLowerCase().startsWith('image/');
    // 端到端加密分享的链接要带着 # 后面的密钥, 历史记录里存完整的地址
    addHistory({ token: d.token, name: filename, filename, type: d.type || 'file', size: d.size || 0, role: 'receiver', code: d.code, url: d.e2e ? location.href : d.url });
    setKey(box, null);
    // 有效期作为 {date} 变量, 切换语言时按新语言重新格式化; 没有则显示 "永久有效"。
    const exp = { date: d.expires_at || '' };
    if (d.type === 'text') { renderText(d, exp); return; }
    if (isImage && !d.one_time && !(d.e2e && d.size > E2EDL.IMAGE_CAP)) { renderImage(d, filename, exp); return; }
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
          <div class="meta" id="ghNote" style="margin-top:6px">${S('gh.note')}</div>
          <label class="primary wide button hidden" id="ghDecrypt" style="margin-top:8px">${LOCK_ICON}<span data-i18n="gh.e2eChoose">${esc(t('gh.e2eChoose'))}</span><input type="file" id="ghFile" hidden></label>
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
      if (d.e2e && j.direct) {
        // 端到端加密, 文件在 GitHub 仓库里: 网页可以直接取回密文并解密
        clearTimeout(slow); setKey(ghLabel, 'gh.btn'); ghBtn.disabled = false;
        setKey(msg, 'gh.e2eDirect');
        // 大文件在 GitHub 上切成了几块: 逐块取回 (每块的直链取之前再向服务器要)
        const src = j.pieces ? { url: j.url, cross: true, pieces: { n: j.pieces, api: `/api/share/${encodeURIComponent(token)}/github/piece/` } } : { url: j.url, cross: true };
        e2eSave(d, src, once && once.ctl ? once.ctl(true) : null, { anchor: msg });
        return;
      }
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
        // GitHub 发布页的文件网页取不到 (没有跨域许可): 用户下载密文后, 选择它在这里解密
        renamed.classList.add('hidden');
        setKey(document.querySelector('#ghNote'), 'gh.e2eRelease');
        const pick = document.querySelector('#ghDecrypt'); pick.classList.remove('hidden');
        document.querySelector('#ghFile').onchange = ev => {
          const f = ev.target.files[0]; ev.target.value = '';
          if (f) e2eSave(d, { file: f }, once && once.ctl ? once.ctl(true) : null, { anchor: document.querySelector('#ghDecrypt') });
        };
      }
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

// ---------------------------------------------------------------- 端到端加密 (见 e2e.js / e2e-dl.js)
// 用链接 # 后面的密钥解开文件信息 (文件名、类型、大小、SHA-256) 和文字内容; 没有密钥或密钥不对时显示说明页
async function openE2E(d) {
  // 改了地址栏里 # 后面的部分 (比如补全了被截断的链接) 浏览器不会重新加载, 这里重新打开
  addEventListener('hashchange', () => location.reload());
  const frag = E2E.parseFragment(location.hash);
  if (!frag.ck) { renderNoKey('noKey'); return false; }
  try {
    const k = await E2E.keys(frag.ck), m = await E2E.openMeta(k, d.e2e_meta);
    Object.assign(d, { ck: frag.ck, code: frag.code, filename: m.name || null, mime_type: m.type || '', size: m.size, sha256: m.sha256 || '' });
    if (Array.isArray(m.bundle)) await openBundle(d, m);
    if (d.type === 'text') {
      const plain = await E2E.openBytes(k, E2E.unb64(d.text || ''), m.size);
      if (m.sha256 && new SHA256().update(plain).digest() !== m.sha256) throw new E2E.E2EError('checksum');
      d.text = new TextDecoder().decode(plain);
      // 一次性文字: 已经解密并核对无误, 立即从服务器删除
      if (d.one_time) d.destroyed = await confirmOnce();
    }
  } catch (e) { renderNoKey('badKey'); return false; }
  return true;
}
// 端到端加密的多文件分享: 清单在加密的文件信息里, 缩略图在单独的加密包里, 单个文件经 service worker 按位置取出解密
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
    } catch (e) { /* 缩略图坏了: 图库显示原图或占位图标 */ }
  }
  // 一次性分享只显示缩略图, 不取单个文件
  if (!d.one_time) g.id = await E2EDL.galleryJob({ url: `/download/${encodeURIComponent(token)}?inline=1` }, g.info, items).catch(() => null);
  E2EG = g;
}
// 第 i 个文件的地址: 有 service worker 时同步可用; 否则在页面里解密进内存 (异步, 结果缓存)
const swItem = i => `/__e2e/${E2EG.id}/i/${i}/${encodeURIComponent(E2EG.items[i].name)}`;
async function e2eItem(i) {
  if (E2EG.id) return swItem(i);
  if (!E2EG.cache.has(i)) {
    const e = E2EG.items[i];
    if (e.size > E2EDL.MEM_CAP) throw new Error(t('e2e.tooBig'));
    E2EG.cache.set(i, E2EDL.rangeBlob({ url: `/download/${encodeURIComponent(token)}?inline=1` }, E2EG.info, e.off, e.off + e.size - 1, e.type)
      .then(b => { const u = URL.createObjectURL(b); E2EG.ready.set(i, u); return u; }).catch(err => { E2EG.cache.delete(i); throw err; }));
  }
  return E2EG.cache.get(i);
}
const e2eReady = i => E2EG.id ? swItem(i) : E2EG.ready.get(i) || '';

function renderNoKey(kind) {
  box.className = 'center';
  box.innerHTML = `
    <div style="padding:20px 0;">
      <div class="drop-icon">🔒</div>
      <h2 class="danger" style="margin-top:10px">${S('share.' + kind + 'Title')}</h2>
      <p class="muted">${S('share.' + kind + 'Desc')}</p>
      <a class="primary accent button" style="margin-top:12px;" href="/">${S('common.home')}</a>
    </div>`;
}
// 「端到端加密」标记和说明: 提取码太短 (4 / 6 位) 时如实说明它挡不住服务器
function e2eNote(d) {
  if (!d.e2e) return '';
  const n = d.code_len || (d.code ? d.code.length : 0);
  const text = !d.has_code ? S('share.e2eNoteLink') : n && n < 8 ? S('share.e2eNoteShort', { n }) : S('share.e2eNote');
  return `<p class="e2e-note"><span class="e2e-badge">${LOCK_ICON}${S('share.e2eBadge')}</span><span>${text} <a href="/special#privacy">${S('share.e2eHow')}</a></span></p>`;
}
async function confirmOnce() {
  try { return (await fetch(`/api/share/${encodeURIComponent(token)}/confirm`, { method: 'POST' })).ok; } catch (e) { return false; }
}
const e2eInfo = d => ({ ck: d.ck, size: d.size, sha: d.sha256, name: d.filename || 'download.bin', type: d.mime_type || '' });
const progressHtml = `<div id="dlProgress" class="hidden" style="margin-top:10px"><div class="progress"><span id="dlBar"></span></div><div class="meta" id="dlMsg" style="margin-top:6px"></div></div>`;
function dlStatus(key, args, frac) {
  const wrap = document.querySelector('#dlProgress'); if (!wrap) return;
  wrap.classList.remove('hidden');
  setKey(document.querySelector('#dlMsg'), key, args);
  if (frac != null) document.querySelector('#dlBar').style.width = Math.round(frac * 100) + '%';
}
// 进度条放到发起这次下载的按钮下面 (直接下载 / 经 GitHub 下载), 「改为在这里保存」等按钮跟着它
function placeProgress(anchor) {
  const p = document.querySelector('#dlProgress'); if (!p || !anchor || anchor.nextElementSibling === p) return;
  const extra = ['#saveHereBtn', '#saveAgainBtn'].map(sel => document.querySelector(sel)).filter(Boolean);
  anchor.after(p); p.after(...extra);
}
let saveAgainBlob = null;
// 一次性分享销毁后: 文件信息和下载入口「化为尘土」(snap.js, 用到时才加载), 卡片收成一条确认信息。
// 留下的: 标题、「重新保存」按钮; 生成加密文本时整个加密文本区 (文字还要复制)。
let snapLoad = null;
function loadSnap() {
  return snapLoad || (snapLoad = new Promise((res, rej) => {
    const sc = document.createElement('script'); sc.src = '/static/js/snap.js?v=20261216-1';
    sc.onload = res; sc.onerror = rej; document.head.append(sc);
  }));
}
async function snapAway(msgKey) {
  const card = document.querySelector('#shareState > .result-box'); if (!card) return;
  const keepText = msgKey === 'once.destroyedText';
  const again = document.querySelector('#saveAgainBtn');
  if (again) again.remove();   // 它可能跟着进度条在 GitHub 区里; 先拿出来, 最后放进确认信息
  const gone = [...card.children].filter(el => !el.matches('.result-title') && !(keepText && el.matches('.enc-box')));
  const panel = document.createElement('div');
  panel.className = 'once-gone'; panel.setAttribute('role', 'status');
  panel.innerHTML = `<div class="once-gone-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
    <div class="once-gone-title" data-i18n="once.goneTitle">${esc(t('once.goneTitle'))}</div>
    <p class="meta" data-i18n="${msgKey}">${esc(t(msgKey))}</p>`;
  try { await loadSnap(); await Snap.dust(gone); }
  catch (e) { for (const el of gone) el.style.visibility = 'hidden'; }
  // 卡片高度平滑收起: 先量好前后高度再过渡
  const h0 = card.offsetHeight;
  for (const el of gone) el.remove();
  card.querySelector('.result-title').after(panel);
  if (again) panel.append(again);
  const h1 = card.offsetHeight;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(h0 - h1) < 2) { panel.classList.add('show'); return; }
  Object.assign(card.style, { height: h0 + 'px', overflow: 'hidden' });
  card.offsetHeight;
  card.style.transition = 'height .5s cubic-bezier(.4,0,.2,1)'; card.style.height = h1 + 'px';
  setTimeout(() => panel.classList.add('show'), 200);
  setTimeout(() => Object.assign(card.style, { height: '', overflow: '', transition: '' }), 560);
}

function showSaveAgain(name) {
  if (document.querySelector('#saveAgainBtn')) return;
  const b = document.createElement('button');
  b.className = 'primary wide'; b.id = 'saveAgainBtn'; b.style.marginTop = '8px';
  b.dataset.i18n = 'e2e.saveAgain'; b.textContent = t('e2e.saveAgain');
  b.onclick = () => E2EDL.saveBlob(saveAgainBlob, name);
  document.querySelector('#dlProgress').after(b);
}
// 进度条下面的一个按钮: 点击后 retry() (在点击里调用, 浏览器才允许打开「另存为」)
function saveButton(msgKey, btnKey, retry) {
  dlStatus(msgKey, null, 0);
  let b = document.querySelector('#saveHereBtn');
  if (!b) {
    b = document.createElement('button');
    b.className = 'primary accent wide'; b.id = 'saveHereBtn'; b.style.marginTop = '8px';
    document.querySelector('#dlProgress').after(b);
  }
  b.dataset.i18n = btnKey; b.textContent = t(btnKey);
  b.onclick = () => { b.remove(); retry(); };
}
// 下载被停掉 (多半是下载管理器接管了): 提示, 并给一个「改为在这里保存」按钮 (不再交给浏览器下载)
const takenOver = retry => saveButton('e2e.takenOver', 'e2e.saveHere', retry);
const errMsg = e => e && e.code === 'checksum' ? t('e2e.checksum') : e && e.code === 'gone' ? t('e2e.gone') : (e && e.message) || String(e);
// 保存端到端加密的文件。要在点击事件里直接调用 (Chrome 的「另存为」对话框必须在用户点击的当下打开)。
// src: { url } 服务器 / GitHub 上的密文, 或 { file } 用户选的本地密文文件
// once: 一次性分享 —— { claimed: 已认领 (通过 GitHub 拿过链接), claim(): 认领, setNote(key, args) } ;
//   能确认文件完整保存时 (「另存为」写完, 或已在内存里解密并核对) 立即通知服务器删除
async function e2eSave(d, src, once, opt = {}) {
  if (opt.anchor) placeProgress(opt.anchor);
  const info = e2eInfo(d), total = E2E.layout(d.size).total;
  const onBytes = n => dlStatus('e2e.decrypting', { p: Math.floor(total ? n / total * 100 : 100) }, total ? n / total : 1);
  const claim = async () => !once || once.claimed || await once.claim();
  const fail = e => { dlStatus('e2e.failed', { msg: errMsg(e) }); };
  try {
    // 电脑版 Chrome / Edge: 一律用「另存为」, 由网页自己写文件。这不是浏览器下载, IDM 等下载管理器不会接管
    if (E2EDL.canFSA) {
      let handle = null;
      try { handle = await E2EDL.pickFile(info.name); } catch (e) { handle = undefined; }
      if (handle === null) return;   // 用户取消
      // 浏览器不让打开「另存为」: 离上次点击太久 (比如选了一会儿要解密的文件, 或先从 GitHub 取了文件)。
      // 不要改成浏览器下载 (IDM 等下载管理器会接管, 而它拿不到解密后的文件), 请用户再点一下
      if (handle === undefined && !opt.asked) {
        saveButton('e2e.clickToSave', 'e2e.saveDecrypted', () => e2eSave(d, src, once, { ...opt, asked: true }));
        return;
      }
      if (handle) {
        if (!await claim()) return;
        await E2EDL.writeTo(handle, src, info, onBytes);
        if (once) { await confirmOnce(); dlStatus('once.destroyed', null, 1); once.done && once.done('once.destroyed'); }
        else dlStatus('e2e.saved', null, 1);
        return;
      }
    }
    // opt.noSW: 浏览器下载刚被下载管理器接管过, 这次不再交给浏览器下载
    const useSW = !opt.noSW && (!once || d.size > E2EDL.MEM_CAP) && await E2EDL.sw();
    if (!useSW) {
      if (d.size > E2EDL.MEM_CAP) { dlStatus(opt.noSW ? 'e2e.takenOverBig' : 'e2e.tooBig'); return; }
      if (!await claim()) return;
      saveAgainBlob = await E2EDL.toBlob(src, info, onBytes);
      if (once) { await confirmOnce(); dlStatus('once.destroyedMem', null, 1); showSaveAgain(info.name); once.done && once.done('once.destroyedMem'); }
      else dlStatus('e2e.saved', null, 1);
      E2EDL.saveBlob(saveAgainBlob, info.name);
      return;
    }
    // service worker 边下边解密 (大的一次性分享也走这里: 服务器看到传输完成后, 这个浏览器还能在重试期内重新下载)
    if (!await claim()) return;
    dlStatus('e2e.downloading', null, 0);
    const job = await E2EDL.viaSW(src, info);
    if (job === null) { fail(new Error(t('e2e.tooBig'))); return; }
    job.done.then(r => r.ok ? dlStatus('e2e.saved', null, 1)
      : r.error === 'cancelled' ? takenOver(() => e2eSave(d, src, once && { ...once, claimed: true }, { noSW: true, anchor: opt.anchor }))
      : fail({ code: r.error === 'checksum' ? 'checksum' : '', message: r.error }));
  } catch (e) { fail(e); }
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
      ${e2eNote(d)}
      ${codeBlock(d)}
      ${d.one_time ? (d.e2e ? onceNote('once.textE2E') : onceNote('once.text', { d: exp })) : ''}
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
  // 端到端加密的图片: 解密进内存后用 blob 地址显示 (复制图片也用它)
  let imgUrl = `${url}?inline=1`;
  box.innerHTML = `
    <div class="result-box" style="margin-top:0;">
      <h2 class="result-title">${S('share.imageTitle')}</h2>
      <p>
        <strong style="font-size:18px;word-break:break-all;">${esc(filename)}</strong><br>
        <span class="meta">${S('share.fileMeta', { size: fmtSize(d.size), d: exp, n: d.download_count ?? 0 })}</span>
      </p>
      ${e2eNote(d)}
      ${codeBlock(d)}
      <img id="shareImg" ${d.e2e ? '' : `src="${imgUrl}"`} alt="${esc(filename)}" style="max-width:100%;border-radius:12px;border:1px solid var(--card-border);display:block;margin:10px 0">
      ${shaBlock(d.sha256)}
      <a class="primary accent wide button" id="dlBtn" href="${url}" download="${esc(filename)}" data-i18n="share.download">${esc(t('share.download'))}</a>
      ${d.e2e ? progressHtml : ''}
      <button class="primary wide" id="copyImgBtn" data-i18n="share.copyImage">${esc(t('share.copyImage'))}</button>
      <div id="imgMsg" class="meta" style="margin-top:8px"></div>
      ${githubBlock(d)}
    </div>`;
  bindCodeAndSha(d);
  bindGithub(d, filename);
  if (d.e2e) {
    let blob = null;
    const ready = E2EDL.toBlob({ url }, e2eInfo(d)).then(b => {
      blob = b; imgUrl = URL.createObjectURL(b); document.querySelector('#shareImg').src = imgUrl; return b;
    }).catch(e => { dlStatus('e2e.failed', { msg: errMsg(e) }); throw e; });
    // 图片已经在内存里解密好了, 下载就直接保存它
    document.querySelector('#dlBtn').addEventListener('click', async e => {
      e.preventDefault();
      try { E2EDL.saveBlob(blob || await ready, filename); } catch (_) {}
    });
  }
  document.querySelector('#copyImgBtn').onclick = async e => {
    const btn = e.currentTarget;
    if (await copyImage(imgUrl)) flash(btn, 'share.copiedImage', 'share.copyImage');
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
      ${e2eNote(d)}
      ${codeBlock(d)}
      ${playerHtml}
      ${shaBlock(d.sha256)}
      ${once ? (d.claimed ? onceNote('once.claimed', { d: exp }) : onceNote(bundle ? 'once.bundle' : 'once.file')) : ''}
      <a class="primary accent wide button" id="dlBtn" href="${downloadUrl}" download="${esc(filename)}" data-i18n="${dlKey}">${esc(t(dlKey))}</a>
      ${d.e2e ? progressHtml : ''}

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
    if (!d.e2e) mediaEl.src = downloadUrl + '?inline=1';
    // 端到端加密: 经 service worker 按播放进度解密; 不能用时, 不太大的文件整个解密后播放
    else (async () => {
      const src = await E2EDL.mediaUrl({ url: downloadUrl + '?inline=1' }, e2eInfo(d)).catch(() => null);
      if (src) { mediaEl.src = src; return; }
      if (d.size <= E2EDL.MEDIA_CAP) { mediaEl.src = URL.createObjectURL(await E2EDL.toBlob({ url: downloadUrl + '?inline=1' }, e2eInfo(d))); return; }
      const fb = document.querySelector('#mediaFallback');
      mediaEl.style.display = 'none'; fb.classList.remove('hidden'); setKey(fb, 'e2e.noPlayer');
    })().catch(() => mediaEl.dispatchEvent(new Event('error')));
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
  // 一次性的端到端加密分享: 能确认文件已完整保存时立即销毁, 页面上的按钮随之停用
  let destroyed = false;
  const destroyedUi = (msgKey = 'once.destroyed') => {
    if (destroyed) return;
    destroyed = true;
    for (const sel of ['#dlBtn', '#encTextBtn', '#ghBtn']) { const el = document.querySelector(sel); if (el) { el.classList.add('disabled'); el.setAttribute('aria-disabled', 'true'); el.disabled = true; el.removeAttribute('href'); } }
    const n = document.querySelector('#onceNote'); if (n) n.remove();
    addEventListener('beforeunload', e => { if (saveAgainBlob) { e.preventDefault(); e.returnValue = ''; } });
    snapAway(msgKey);
  };
  const onceCtl = claimed => once ? { claimed, claim: claimOnce, done: destroyedUi } : null;
  bindGithub(d, filename, once ? { taken, retry: m => setNote('once.retryGh', { m }), ctl: onceCtl } : null);
  if (d.e2e) document.querySelector('#dlBtn').addEventListener('click', e => {
    e.preventDefault();
    if (destroyed || !e.currentTarget.getAttribute('href')) return;
    e2eSave(d, { url: downloadUrl }, onceCtl(false), { anchor: e.currentTarget });
  });
  else if (once) document.querySelector('#dlBtn').addEventListener('click', async e => {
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
      let buf;
      if (d.e2e) {
        // 端到端加密: 在这里解密后, 用一把新的随机密钥重新打包成「加密文本」的格式 (解密工具不变)
        if (d.size > E2EDL.MEM_CAP) throw new Error(t('e2e.tooBig'));
        const plain = new Uint8Array(await (await E2EDL.toBlob({ url: downloadUrl }, e2eInfo(d), n => { bar.style.width = (10 + 60 * n / E2E.layout(d.size).total) + '%'; })).arrayBuffer());
        const c = await E2E.legacyContainer(plain, filename, d.sha256);
        document.querySelector('#keyBox').value = c.key; d.enc_key = c.key;
        buf = c.bytes.buffer;
      } else {
        const resp = await fetch(encUrl);
        if (!resp.ok) throw new Error(t('enc.fetchFailed'));
        buf = await resp.arrayBuffer();
      }
      bar.style.width = '70%'; setKey(msg, 'enc.encoding');
      const b64 = abToB64(buf);
      bar.style.width = '100%'; setKey(msg, 'enc.done');
      document.querySelector('#keyReveal').classList.remove('hidden');
      renderEncText(wrap, b64);
      setKey(btn, 'enc.generated');
      if (d.e2e && once && await confirmOnce()) destroyedUi('once.destroyedText');   // 加密文本已生成, 一次性分享随即销毁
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
const thumbUrl = (e, i) => E2EG ? E2EG.thumbs.get(i) || (e.view === 'orig' && E2EG.id ? swItem(i) : '')
  : e.thumb ? itemUrl(i) + '/thumb' : e.view === 'orig' ? itemUrl(i) : '';
const viewUrl = (e, i) => E2EG ? (e.view === 'preview' ? E2EG.previews.get(i) || '' : e2eReady(i) || thumbUrl(e, i))
  : e.view === 'preview' ? itemUrl(i) + '/preview' : itemUrl(i);
const dlUrl = i => E2EG ? (E2EG.id ? swItem(i) + '?dl=1' : '#') : itemUrl(i) + '?dl=1';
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
      const src = once ? (E2EG ? E2EG.thumbs.get(i) || '' : e.thumb ? itemUrl(i) + '/thumb' : '') : thumbUrl(e, i);
      return `<div class="g-tile" data-k="${k}">
        <button type="button" class="g-open" data-k="${k}" aria-label="${esc(e.name)}"${once ? ' disabled' : ''}>${src
          ? `<img src="${esc(src)}" alt="${esc(e.name)}" loading="lazy" decoding="async" data-i="${i}">`
          : `<span class="g-ph">🖼️</span>`}</button>
        <span class="g-name">${esc(e.name)}</span>
        ${once ? '' : `<a class="g-dl" data-i="${i}" href="${dlUrl(i)}" download="${esc(e.name)}" data-i18n-title="bundle.downloadOne" title="${esc(t('bundle.downloadOne'))}">${DL_ICON}</a>`}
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
        ${once ? '' : `<a class="bl-dl" data-i="${i}" href="${dlUrl(i)}" download="${esc(e.name)}" data-i18n-title="bundle.downloadOne" title="${esc(t('bundle.downloadOne'))}">${DL_ICON}</a>`}
      </li>`).join('');
    html += `
      ${images.length ? `<div class="bundle-head"><span class="copy-label">${S('bundle.files', { n: files.length })}</span></div>` : ''}
      <ul class="bundle-list">${rows}</ul>`;
  }
  return html;
}

function bindBundle(bundle, d) {
  ghItems = !!d.github_items;
  // 端到端加密时单个文件的下载: 有 service worker 时用隐藏的 iframe 打开它的下载地址 (Chrome 会取消 <a download> 指向 service worker 的下载),
  // 没有时在页面里解密后保存
  if (E2EG && !d.one_time && !bindBundle.bound) {
    bindBundle.bound = true;
    document.addEventListener('click', async ev => {
      const a = ev.target.closest('.g-dl, .bl-dl, #lbDl'); if (!a || a.dataset.i == null) return;
      ev.preventDefault();
      const i = Number(a.dataset.i), e = E2EG.items[i], src = { url: `/download/${encodeURIComponent(token)}?inline=1` };
      const failed = err => dlStatus('e2e.failed', { msg: errMsg(err) });
      const inMemory = async () => {
        if (e.size > E2EDL.MEM_CAP) throw new Error(t('e2e.takenOverBig'));
        E2EDL.saveBlob(await E2EDL.rangeBlob(src, E2EG.info, e.off, e.off + e.size - 1, e.type), e.name);
      };
      try {
        // 电脑版 Chrome / Edge: 「另存为」, 网页自己写文件 (下载管理器不会接管)
        if (E2EDL.canFSA) {
          let h; try { h = await E2EDL.pickFile(e.name); } catch (_) { h = undefined; }
          if (h === null) return;
          if (h) {
            dlStatus('e2e.saving', null, 0);
            await E2EDL.writeStream(h, () => E2EDL.rangeStream(src, E2EG.info, e.off, e.off + e.size - 1));
            dlStatus('e2e.saved', null, 1); return;
          }
        }
        if (E2EG.id) {
          E2EDL.swDownload(swItem(i) + '?dl=1').done.then(r => {
            if (r.ok) return;
            if (r.error === 'cancelled') takenOver(() => inMemory().catch(failed));
            else failed({ code: r.error === 'checksum' ? 'checksum' : '', message: r.error });
          });
          return;
        }
        await inMemory();
      } catch (err) { failed(err); }
    });
  }
  const images = bundle.map((e, i) => ({ ...e, i })).filter(e => e.view);
  const gallery = document.querySelector('#gallery');
  if (!gallery) return;
  // 缩略图生成失败 (格式不支持 / 图片太大) 时先退回原图, 再不行显示占位图标
  gallery.querySelectorAll('img[data-i]').forEach(img => {
    img.addEventListener('error', () => {
      const e = bundle[Number(img.dataset.i)];
      const orig = E2EG ? (E2EG.id ? swItem(Number(img.dataset.i)) : '') : itemUrl(img.dataset.i);
      if (!orig) { img.replaceWith(Object.assign(document.createElement('span'), { className: 'g-ph', textContent: '🖼️' })); return; }
      if (e.view === 'orig' && !d.one_time && !img.src.endsWith(orig)) { img.src = orig; return; }
      img.replaceWith(Object.assign(document.createElement('span'), { className: 'g-ph', textContent: '🖼️' }));
    });
  });
  if (d.one_time) return;
  // 没有 service worker 时 (Safari): 没有缩略图的原图在页面里解密后显示
  if (E2EG && !E2EG.id) gallery.querySelectorAll('.g-tile').forEach(tile => {
    const k = Number(tile.dataset.k), x = images[k];
    if (x.view !== 'orig' || E2EG.thumbs.has(x.i)) return;
    e2eItem(x.i).then(u => { const ph = tile.querySelector('.g-ph'); if (ph) ph.replaceWith(Object.assign(document.createElement('img'), { src: u, alt: x.name })); }).catch(() => {});
  });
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
  lb.dl.href = dlUrl(e.i); lb.dl.setAttribute('download', e.name); lb.dl.dataset.i = e.i;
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
  // 端到端加密且没有 service worker: 原图在页面里解密好再换上
  if (E2EG && !E2EG.id && e.view === 'orig' && !e2eReady(e.i)) e2eItem(e.i).then(u => { if (lb.k === k) { lb.full = u; lb.img.src = u; } }).catch(() => {});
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
