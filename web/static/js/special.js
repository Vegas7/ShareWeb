// How-to page (opened by entering code 0000 on the home page): feature cards + "download blocked" guide + decryption scripts.
// Card icons are from Lucide (ISC), the GitHub icon from Octicons (MIT).
I18N.add({
  en: {
    'special.pageTitle': 'Instructions · ShareWeb',
    'sp.title': 'How to use ShareWeb',
    'sp.lead': 'Send text and files with a link or a short code, end-to-end encrypted. No sign-up, nothing to install.',
    'sp.c.send.t': 'Send anything',
    'sp.c.send.d': 'Type or paste text, drop files on the box, or press <kbd>{mod}</kbd>+<kbd>V</kbd> anywhere on the page. Pick several files and they arrive as one zip (up to 50). <kbd>{mod}</kbd>+<kbd>Enter</kbd> shares the text.',
    'sp.c.code.t': 'A link and a code',
    'sp.c.code.d': 'Every share gets both. Send either one: the recipient opens the link, or taps <b>Download</b> on the home page and enters the code (letters and digits, any case). Too many wrong codes pause that network for a while.',
    'sp.c.once.t': 'One-time shares',
    'sp.c.once.d': 'Turn on <b>One-time</b> before you share. Files self-destruct after the first complete download, text after the first view. If a download breaks off, the share comes back; after a complete download, that browser can still retry for 10 minutes. To keep them private there are no previews, and several files can only be downloaded together.',
    'sp.c.view.t': 'Look before you download',
    'sp.c.view.d': 'Images show on the page and can be copied to the clipboard, videos and audio play right there, and text has a one-click copy. Several images open as a gallery: use the arrow keys or swipe, then save one image or all of them.',
    'sp.c.big.t': 'Big files, shaky networks',
    'sp.c.big.d': 'Uploads go in pieces and retry by themselves. If one stops, choose the same file again in the same browser within 24 hours and it continues where it left off.',
    'sp.c.sha.t': 'Arrives intact',
    'sp.c.sha.d': 'Every share shows a SHA-256 checksum. If the checksum of the file you got matches, it is exactly the file that was sent.',
    'sp.c.hist.t': 'Local history',
    'sp.c.hist.d': 'The home page lists what you sent and received, with codes and links ready to copy. It is kept only in this browser, and shares that expired or were deleted are marked so you can clear them.',
    'sp.c.prefs.t': 'Your way',
    'sp.c.prefs.d': 'The buttons at the top right switch the language (English / 中文), the theme (light / dark; it starts out matching your system) and, on the home page in smaller windows, the layout (auto / stacked / side by side).',
    'sp.c.limits.t': 'Limits',
    'sp.c.limits.d': 'Shares are kept for <b>{days} days</b>, then deleted. Files can be up to <b>{size}</b>, text up to <b>{text}</b>.',
    'sp.c.limits.dNoSize': 'Shares are kept for <b>{days} days</b>, then deleted. Text can be up to <b>{text}</b>.',
    'sp.pv.t': 'Your files stay private',
    'sp.pv.lead8': 'End-to-end encrypted. Only people with the link or code can open your files, not even us.',
    'sp.pv.leadLink': 'End-to-end encrypted. Only people with the link or code can open your files.',
    'sp.pv.enc.t': 'Encrypted before it leaves your device',
    'sp.pv.enc.d': 'Your browser encrypts every file and text with a new random key (AES-256) before anything is uploaded. The server only ever stores scrambled data. File names and types are encrypted too.',
    'sp.pv.key.t': 'The key is in the link',
    'sp.pv.key.d': 'The key is the part of the link after <code>#</code>. Browsers never send that part to a server, so it never reaches us. Whoever has the full link can open the share; without it, no one can.',
    'sp.pv.code.t': 'The code unlocks the key',
    'sp.pv.code.d': 'The share code is also made in your browser. The server keeps only a scrambled fingerprint of it and a copy of the key locked with it, so entering the code unlocks the share in the recipient’s browser. Codes are protected by deliberately slow math (Argon2id), so every single guess costs real computing time.',
    'sp.pv.code8': 'With 8 characters there are about a trillion possible codes, so a code is as private as a link.',
    'sp.pv.codeShort': 'This site uses {n}-character codes. That keeps outsiders out, since wrong guesses are limited, but a code this short isn’t enough to keep the server itself out. If that matters, send the link instead of the code.',
    'sp.pv.once.t': 'Self-destruct, checked',
    'sp.pv.once.d': 'A one-time share is deleted from the server as soon as the recipient’s browser has decrypted it and checked its SHA-256. There’s nothing to wait for and nothing to click.',
    'sp.pv.not.t': 'What the server still sees',
    'sp.pv.not.d': 'Only what it needs to run the service: each share’s size, when it was created and downloaded, and the IP addresses involved. It never sees <b>file names, contents, the key or the code</b>.',
    'sp.pv.lost': 'Because we can’t read your files, we also can’t recover them: if both the link and the code are lost, so is the share.',
    'sp.pv.dm': 'Download managers such as IDM can’t fetch these files, because only your browser can decrypt them. On Chrome and Edge the page asks where to save the file, so download managers don’t get in the way.',
    'sp.blockedTitle': 'Downloads blocked?',
    'sp.blockedLead': 'Some offices and schools block downloads or only allow certain sites. A file share page offers two ways around that.',
    'sp.gh.t': 'Download via GitHub',
    'sp.gh.d': 'If the share page shows <b>Download via GitHub</b>, the file comes from github.com instead, which most networks allow. It stays end-to-end encrypted there too. Files up to 1 GB, one-time shares included, are downloaded and decrypted in your browser in one step. Files from 1 GB to 2 GB open as a GitHub download that is still encrypted: save it, then choose it under <b>Decrypt the downloaded file</b> on the share page to get the original file back, with its name. Files over 2 GB can’t be downloaded via GitHub (GitHub’s own limit); use <b>Download directly</b> for those.',
    'sp.enc.t': 'Encrypted text, no download',
    'sp.enc.d': 'This works even where nothing can be downloaded, because the file travels as text that you copy:',
    'sp.enc1': 'At the bottom of the file page, open <b>Copy as encrypted text</b>. Click <b>Copy encrypted text</b> and also copy the <b>key</b> shown there.',
    'sp.enc2': 'Paste the text into a new <code>.txt</code> file and save it. Creating a file from the clipboard is not a download.',
    'sp.enc3': 'Save the script below as <code>ShareWeb-Decrypt.bat</code> the same way, then drag the <code>.txt</code> onto it.',
    'sp.enc4': 'Paste the key when asked. The original file appears next to the <code>.txt</code>, and its SHA-256 is checked.',
    'sp.tip': 'The script uses PowerShell, which comes with Windows. It needs no internet and no installation.',
    'sp.scriptName': 'ShareWeb-Decrypt.bat',
    'sp.copyCode': 'Copy all',
    'sp.copied': 'Copied ✓',
    'sp.copyFailed': 'Copy failed. Select the code and copy it by hand.',
  },
  zh: {
    'special.pageTitle': '使用说明 · ShareWeb',
    'sp.title': 'ShareWeb 使用说明',
    'sp.lead': '用一个链接或提取码传文字和文件，端到端加密。不用注册，也不用安装任何东西。',
    'sp.c.send.t': '什么都能发',
    'sp.c.send.d': '输入或粘贴文字、把文件拖进输入框，或在页面任意位置按 <kbd>{mod}</kbd>+<kbd>V</kbd>。一次选多个文件会打包成一个 zip（最多 50 个）。<kbd>{mod}</kbd>+<kbd>Enter</kbd> 直接分享文字。',
    'sp.c.code.t': '一个链接 + 一个提取码',
    'sp.c.code.d': '每个分享都有这两样，发哪个都行：对方打开链接，或在首页点<b>下载</b>输入提取码（字母和数字，不分大小写）。同一网络连续输错多次会被暂停一段时间。',
    'sp.c.once.t': '一次性分享',
    'sp.c.once.d': '分享前打开<b>一次性</b>：文件第一次完整下载后自毁，文字第一次被查看后自毁。下载中途断开会恢复分享；完整下载后，同一个浏览器 10 分钟内还能重试。为了保密，不提供在线预览，多个文件只能整包下载。',
    'sp.c.view.t': '先看再下载',
    'sp.c.view.d': '图片直接显示、可复制到剪贴板，音视频在页面里播放，文字一键复制。多张图片以图库展示，可用方向键或左右滑动浏览，单张保存或全部下载。',
    'sp.c.big.t': '大文件、网络差也不怕',
    'sp.c.big.d': '上传分块进行，断网会自动重试。中断后 24 小时内在同一个浏览器里重新选择同一个文件，会从断点继续。',
    'sp.c.sha.t': '完整无损',
    'sp.c.sha.d': '每个分享都显示 SHA-256 校验码。收到的文件校验码一致，就说明和发出的文件完全相同。',
    'sp.c.hist.t': '本地历史',
    'sp.c.hist.d': '首页列出你发送和收到的分享，提取码和链接点一下就能复制。记录只保存在这个浏览器里，已过期或已删除的会标出来，方便清理。',
    'sp.c.prefs.t': '随你设置',
    'sp.c.prefs.d': '右上角的按钮可以切换语言（English / 中文）、主题（亮色 / 暗色，初始跟随系统），较小的窗口里首页还能切换排版（自适应 / 竖向 / 横向）。',
    'sp.c.limits.t': '限制',
    'sp.c.limits.d': '分享保留 <b>{days} 天</b>后自动删除。单个文件最大 <b>{size}</b>，文字最多 <b>{text}</b>。',
    'sp.c.limits.dNoSize': '分享保留 <b>{days} 天</b>后自动删除。文字最多 <b>{text}</b>。',
    'sp.pv.t': '你的文件只有你能看',
    'sp.pv.lead8': '端到端加密。只有持有链接或提取码的人能打开你的文件，我们也不能。',
    'sp.pv.leadLink': '端到端加密。只有持有链接或提取码的人能打开你的文件。',
    'sp.pv.enc.t': '离开你的设备前就已加密',
    'sp.pv.enc.d': '上传之前，浏览器会用一把新的随机密钥（AES-256）加密每个文件和每段文字。服务器上存的始终是密文，连文件名和类型也是加密的。',
    'sp.pv.key.t': '密钥在链接里',
    'sp.pv.key.d': '密钥是链接里 <code>#</code> 后面的部分。浏览器从不把这部分发给服务器，所以我们拿不到它。有完整链接的人能打开分享，没有的人谁都打不开。',
    'sp.pv.code.t': '提取码能解开密钥',
    'sp.pv.code.d': '提取码同样由你的浏览器生成。服务器只保存它的一个打乱后的指纹，以及用它锁住的密钥副本；输入提取码，就能在收件人的浏览器里解开分享。提取码受刻意放慢的算法（Argon2id）保护，每猜一次都要花费实打实的计算时间。',
    'sp.pv.code8': '8 位提取码约有 1 万亿种组合，所以提取码和链接一样私密。',
    'sp.pv.codeShort': '本站使用 {n} 位提取码。输错次数有限制，足以挡住外人，但这么短的提取码不足以防住服务器本身。如果在意这一点，请发送链接而不是提取码。',
    'sp.pv.once.t': '自毁，且经过校验',
    'sp.pv.once.d': '一次性分享在收件人的浏览器解密并核对 SHA-256 之后，立即从服务器删除。不用等待，也不用点任何按钮。',
    'sp.pv.not.t': '服务器仍能看到什么',
    'sp.pv.not.d': '只有运行服务所需的信息：每个分享的大小、创建和下载的时间，以及相关的 IP 地址。它看不到<b>文件名、内容、密钥和提取码</b>。',
    'sp.pv.lost': '正因为我们读不到你的文件，也就无法替你找回：链接和提取码都丢了，分享也就找不回来了。',
    'sp.pv.dm': 'IDM 等下载管理器取不到这些文件，因为只有你的浏览器能解密它们。在 Chrome 和 Edge 上，页面会询问保存位置，下载管理器不会接管。',
    'sp.blockedTitle': '下载被拦截？',
    'sp.blockedLead': '有些公司和学校会拦截下载，或只允许访问指定网站。文件分享页提供两种绕过的办法。',
    'sp.gh.t': '通过 GitHub 下载',
    'sp.gh.d': '分享页如果有<b>通过 GitHub 下载</b>，文件会改从 github.com 获取，大多数网络都能访问。文件在 GitHub 上同样是端到端加密的。1 GB 以内的文件（包括一次性分享）会在浏览器里一步完成下载和解密；1 GB 到 2 GB 的文件会打开 GitHub 下载，下载下来的仍是加密文件：保存后，在分享页的<b>解密下载好的文件</b>里选择它，即可还原原文件和文件名。超过 2 GB 的文件无法通过 GitHub 下载（GitHub 自身的限制），请使用<b>直接下载</b>。',
    'sp.enc.t': '加密文本 · 免下载',
    'sp.enc.d': '即使完全不能下载也能用：文件以文字的形式复制出来。',
    'sp.enc1': '在文件页底部展开<b>复制为加密文本</b>，点<b>复制加密文本</b>，并复制那里显示的<b>密钥</b>。',
    'sp.enc2': '把文字粘贴进一个新的 <code>.txt</code> 文件并保存。从剪贴板新建文件不算下载。',
    'sp.enc3': '用同样的方法把下面的脚本保存为 <code>ShareWeb-Decrypt.bat</code>，然后把 <code>.txt</code> 拖到它上面。',
    'sp.enc4': '按提示粘贴密钥。原文件会出现在 <code>.txt</code> 旁边，并自动校验 SHA-256。',
    'sp.tip': '脚本使用 Windows 自带的 PowerShell，不用联网，也不用安装。',
    'sp.scriptName': 'ShareWeb-Decrypt.bat',
    'sp.copyCode': '复制全部',
    'sp.copied': '已复制 ✓',
    'sp.copyFailed': '复制失败，请选中代码手动复制。',
  },
});
const t = I18N.t, S = I18N.span, H = I18N.htmlSpan;
const $ = s => document.querySelector(s);
const box = $('#specialState');
box.removeAttribute('data-i18n');

// Windows drag-and-drop AES-256 decryptor. Handles BOTH the encrypted .dat download
// and a base64 .txt saved from the "copy encrypted text" (no-download) flow.
const decryptorBat = `@echo off
setlocal EnableExtensions
chcp 65001 >nul
title ShareWeb Decryptor
color 0b
set "SELF=%~f0"
set "DROP=%~1"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$self=Get-Content -LiteralPath $env:SELF -Raw; $m=[char]35+'===PSBEGIN==='+[char]35; $i=$self.LastIndexOf($m); & ([ScriptBlock]::Create($self.Substring($i+$m.Length))) $env:DROP"
echo.
pause
exit /b
#===PSBEGIN===#
param([string]$InputFile)
$ErrorActionPreference = 'Stop'
try {
  Write-Host '=====================================================' -ForegroundColor Cyan
  Write-Host '   ShareWeb  -  AES-256 File Decryptor' -ForegroundColor Cyan
  Write-Host '=====================================================' -ForegroundColor Cyan
  Write-Host ''

  if (-not $InputFile -or -not (Test-Path -LiteralPath $InputFile)) {
    $InputFile = Read-Host 'Drag the .dat or .txt file here (or paste its full path) and press Enter'
    $InputFile = $InputFile.Trim().Trim('"')
  }
  if (-not (Test-Path -LiteralPath $InputFile)) { throw "File not found: $InputFile" }

  $Key = Read-Host 'Paste the decryption KEY and press Enter'
  $Key = $Key.Trim()
  $keyBytes = [Convert]::FromBase64String($Key)
  if ($keyBytes.Length -ne 32) { throw 'Invalid key (must be a 32-byte base64 key)' }

  # Detect input form: raw SWE1 container (.dat) vs base64 text (.txt).
  $probe = [System.IO.File]::OpenRead($InputFile)
  $m4 = New-Object byte[] 4
  $n = $probe.Read($m4,0,4)
  $isRaw = ($n -eq 4 -and $m4[0] -eq 0x53 -and $m4[1] -eq 0x57 -and $m4[2] -eq 0x45 -and $m4[3] -eq 0x31)
  if ($isRaw) {
    $probe.Position = 0
    $inStream = $probe
    Write-Host '[i] Input: encrypted .dat (binary)' -ForegroundColor DarkGray
  } else {
    $probe.Close()
    $text = [System.IO.File]::ReadAllText($InputFile)
    $text = ($text -replace '\\s','')
    $bytes = [Convert]::FromBase64String($text)
    $inStream = New-Object System.IO.MemoryStream(,$bytes)
    Write-Host '[i] Input: base64 text' -ForegroundColor DarkGray
  }

  try {
    $magic = New-Object byte[] 4
    if ($inStream.Read($magic,0,4) -ne 4) { throw 'Data too short' }
    if (-not ($magic[0] -eq 0x53 -and $magic[1] -eq 0x57 -and $magic[2] -eq 0x45 -and $magic[3] -eq 0x31)) { throw 'Unrecognized data (bad header)' }
    $iv = New-Object byte[] 16
    if ($inStream.Read($iv,0,16) -ne 16) { throw 'Data too short (iv)' }

    $aes = [System.Security.Cryptography.Aes]::Create()
    $aes.Key = $keyBytes; $aes.IV = $iv
    $aes.Mode = [System.Security.Cryptography.CipherMode]::CBC
    $aes.Padding = [System.Security.Cryptography.PaddingMode]::PKCS7
    $dec = $aes.CreateDecryptor()
    $cs = New-Object System.Security.Cryptography.CryptoStream($inStream,$dec,[System.Security.Cryptography.CryptoStreamMode]::Read)

    $hb = New-Object System.Collections.Generic.List[byte]
    $nl = 0
    while ($nl -lt 2) {
      $b = $cs.ReadByte()
      if ($b -lt 0) { throw 'Decryption failed: wrong key or corrupt data' }
      if ($b -eq 10) { $nl++ }
      $hb.Add([byte]$b)
    }
    $header = [System.Text.Encoding]::UTF8.GetString($hb.ToArray())
    $parts = $header -split "\`n"
    $filename = $parts[0].Trim()
    $expectedHash = $parts[1].Trim().ToLower()
    $invalid = [System.IO.Path]::GetInvalidFileNameChars() -join ''
    $filename = ($filename -replace ('[' + [regex]::Escape($invalid) + ']'), '_')
    if ([string]::IsNullOrWhiteSpace($filename)) { $filename = 'restored.bin' }

    $destDir = Split-Path -Parent $InputFile
    $destFile = Join-Path $destDir $filename
    if (Test-Path -LiteralPath $destFile) {
      $stem = [System.IO.Path]::GetFileNameWithoutExtension($filename)
      $ext  = [System.IO.Path]::GetExtension($filename)
      $destFile = Join-Path $destDir ($stem + '_' + (Get-Date -Format 'HHmmss') + $ext)
    }

    Write-Host ('[1/3] Original filename : ' + $filename) -ForegroundColor Cyan
    Write-Host ('[2/3] Expected SHA-256  : ' + $expectedHash) -ForegroundColor Cyan
    Write-Host '[3/3] Decrypting and writing file...' -ForegroundColor Cyan
    $out = [System.IO.File]::Create($destFile)
    try { $cs.CopyTo($out) } finally { $out.Close() }
    $cs.Close()

    $actual = (Get-FileHash -LiteralPath $destFile -Algorithm SHA256).Hash.ToLower()
    Write-Host ''
    Write-Host ('    Saved to: ' + $destFile) -ForegroundColor Cyan
    if ($actual -eq $expectedHash) {
      Write-Host '[SUCCESS] SHA-256 verified. File is intact.' -ForegroundColor Green
    } else {
      Write-Host '[WARNING] SHA-256 MISMATCH! Wrong key or corrupted file.' -ForegroundColor Red
      Write-Host ('    Actual: ' + $actual) -ForegroundColor Yellow
    }
  } finally { $inStream.Close() }
} catch {
  Write-Host ''
  $msg = $_.Exception.Message
  if ($msg -match 'Padding|Illegal char|wrong key|Base64|bad header') { $msg = 'Wrong key or corrupted/incomplete data. Please re-check the KEY and that you copied the FULL text.' }
  Write-Host ('[ERROR] ' + $msg) -ForegroundColor Red
}

`;

const ICON = d => `<svg class="sp-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  send: ICON('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>'),
  code: ICON('<path d="M4 9h16"/><path d="M4 15h16"/><path d="M10 3 8 21"/><path d="m16 3-2 18"/>'),
  once: ICON('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),
  view: ICON('<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>'),
  big: ICON('<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>'),
  sha: ICON('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>'),
  hist: ICON('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>'),
  prefs: ICON('<path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/>'),
  limits: ICON('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
  key: ICON('<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>'),
  info: ICON('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'),
  lock: ICON('<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
  file: ICON('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m10 13-2 2 2 2"/><path d="m14 17 2-2-2-2"/>'),
  copy: ICON('<rect width="13" height="13" x="9" y="9" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>'),
  github: '<svg class="btn-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>',
};

// Upload / text limits shown as whole numbers (1 GB, 1 MB), matching the home page footer
const fmtLimit = n => { const u = ['B', 'KB', 'MB', 'GB', 'TB']; let i = 0; n = Number(n) || 0; while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; } return (Math.round(n * 10) / 10) + ' ' + u[i]; };
// Shortcuts shown per system: ⌘ on Mac, Ctrl elsewhere
const MOD = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? '⌘' : 'Ctrl';
const CARDS = ['send', 'code', 'once', 'view', 'big', 'sha', 'hist', 'prefs', 'limits'];

function render(cfg) {
  const days = cfg.retention_days ?? 30, text = fmtLimit(cfg.max_text_bytes || 0);
  const card = k => {
    const d = k === 'send' ? H('sp.c.send.d', { mod: MOD }) : k !== 'limits' ? H(`sp.c.${k}.d`)
      : cfg.max_upload_bytes ? H('sp.c.limits.d', { days, size: fmtLimit(cfg.max_upload_bytes), text }) : H('sp.c.limits.dNoSize', { days, text });
    return `<article class="sp-card${k === 'once' ? ' sp-once' : ''}"><div class="sp-ic">${ICONS[k]}</div><h3>${S(`sp.c.${k}.t`)}</h3><p>${d}</p></article>`;
  };
  const codeLen = cfg.code_length || 8;
  const PV_ICONS = { enc: ICONS.lock, key: ICONS.key, code: ICONS.code, once: ICONS.once, not: ICONS.info };
  const pv = (k, d) => `<article class="sp-card${k === 'not' ? ' sp-wide' : ''}"><div class="sp-ic">${PV_ICONS[k]}</div><h3>${S(`sp.pv.${k}.t`)}</h3><p>${d}</p></article>`;
  box.className = 'sp';
  box.innerHTML = `
    <header class="sp-head">
      <h1>${S('sp.title')}</h1>
      <p class="muted">${S('sp.lead')}</p>
    </header>
    <div class="sp-cards">${CARDS.map(card).join('')}</div>

    <section class="sp-guide" id="privacy">
      <h2>${S('sp.pv.t')}</h2>
      <p class="muted">${S(codeLen === 8 ? 'sp.pv.lead8' : 'sp.pv.leadLink')}</p>
      <div class="sp-ways sp-pv">
        ${pv('enc', H('sp.pv.enc.d'))}
        ${pv('key', H('sp.pv.key.d'))}
        ${pv('code', H('sp.pv.code.d') + ' ' + (codeLen === 8 ? S('sp.pv.code8') : S('sp.pv.codeShort', { n: codeLen })))}
        ${pv('once', H('sp.pv.once.d'))}
        ${pv('not', H('sp.pv.not.d') + '</p><p class="sp-tip">' + S('sp.pv.dm') + '</p><p class="sp-tip">' + S('sp.pv.lost'))}
      </div>
    </section>

    <section class="sp-guide">
      <h2>${S('sp.blockedTitle')}</h2>
      <p class="muted">${S('sp.blockedLead')}</p>
      <div class="sp-ways">
        <article class="sp-card"><div class="sp-ic">${ICONS.github}</div><h3>${S('sp.gh.t')}</h3><p>${H('sp.gh.d')}</p></article>
        <article class="sp-card"><div class="sp-ic">${ICONS.lock}</div><h3>${S('sp.enc.t')}</h3><p>${H('sp.enc.d')}</p>
          <ol class="steps"><li>${H('sp.enc1')}</li><li>${H('sp.enc2')}</li><li>${H('sp.enc3')}</li><li>${H('sp.enc4')}</li></ol>
          <p class="sp-tip">${H('sp.tip')}</p></article>
      </div>
      <div class="sp-code">
        <div class="sp-code-head">
          <span class="sp-code-name">${ICONS.file}<span>${S('sp.scriptName')}</span></span>
          <button id="copyCodeBtn" type="button" class="primary sp-copy">${ICONS.copy}<span data-i18n="sp.copyCode">${t('sp.copyCode')}</span></button>
        </div>
        <textarea id="codeArea" readonly spellcheck="false" aria-label="ShareWeb-Decrypt.bat"></textarea>
      </div>
    </section>
    <a class="back" href="/">${S('common.backHome')}</a>`;

  $('#codeArea').value = decryptorBat;
  // Coming from the "how it works" link, scroll to the privacy section (the content renders asynchronously, so the browser won't jump by itself)
  if (location.hash === '#privacy') document.getElementById('privacy')?.scrollIntoView();
  const btn = $('#copyCodeBtn'), label = btn.querySelector('span');
  btn.onclick = async () => {
    const ok = await copy(decryptorBat);
    I18N.setKey(label, ok ? 'sp.copied' : 'sp.copyFailed');
    btn.classList.toggle('copied', ok);
    clearTimeout(btn._flash);
    btn._flash = setTimeout(() => { I18N.setKey(label, 'sp.copyCode'); btn.classList.remove('copied'); }, 2000);
  };
}
// Retention days and size limits come from the server (the admin can change them); defaults are shown if they can't be fetched
fetch('/api/config').then(r => r.ok ? r.json() : {}).catch(() => ({})).then(render);
