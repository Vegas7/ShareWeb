I18N.add({
  en:{'index.pageTitle':'ShareWeb · File Station','tab.upload':'Upload','tab.download':'Download','index.dropHintTouch':'Photos, videos or any other file','index.dropTitle':'Drop a file here','index.dropHint':'Or click to choose one, or press <kbd>Ctrl</kbd>+<kbd>V</kbd> to paste text, an image or a file','index.pick':'Choose file','index.or':'or','index.pastePh':'Paste text here to share it','index.textBtn':'Create share','index.redeemTitle':'Retrieve a share','index.redeemHint':'Enter code <b>0000</b> for instructions','index.redeemBtn':'Retrieve','index.historyTitle':'Local history','index.clear':'Clear all','index.clearGone':'Clear unavailable','index.clearMenu':'Clear','index.clearGoneN':'Clear unavailable ({n})','index.clearAllN':'Clear all ({n})','index.footer':'Files are deleted automatically after {days} days · Max file size {size}','index.footerNoLimit':'Files are deleted automatically after {days} days · No file size limit','upload.tooLarge':'This file is larger than the {size} limit','upload.noSpace':'Not enough disk space on the server',
    'history.empty':'No records yet','history.untitled':'Shared content','history.sender':'Sent','history.code':'Code','history.text':'Text','history.deleted':'Deleted','history.expired':'Expired','history.goneTip':'This share is no longer available on the server','history.noneGone':'No unavailable entries','history.confirm':'Confirm','history.confirmAllTip':'Click again to remove all {n} entries from this browser\'s history (files on the server are not affected). Click elsewhere to cancel.','history.confirmGoneTip':'Click again to remove {n} deleted or expired entries. Click elsewhere to cancel.',
    'result.duplicate':'Already on the server','result.done':'Upload complete ✓','result.created':'Share created','result.tapToCopy':'Click the code or link to copy','result.copySha':'SHA-256','result.shaCopied':'Copied ✓','result.new':'New share','result.validUntil':'Valid until {d}','result.code':'Share code','result.link':'Share link','result.clickToCopy':'Click to copy','result.copyFailed':'Copy failed, please copy manually',
    'upload.hashing':'Computing SHA-256…','upload.hashPct':'Computing checksum {p}%','upload.dupFound':'An identical file is already on the server','upload.hashFailed':'Could not compute SHA-256, uploading without resume support…','upload.resumePct':'Resuming upload {p}%','upload.retrying':'Connection lost, retrying in {s}s ({p}% uploaded)','upload.interrupted':'Upload interrupted at {p}%. Choose the same file again to continue from there','upload.checksum':'Checksum mismatch: the file changed during the upload. Please upload it again','upload.uploading':'Uploading…','upload.pct':'Uploading {p}%','upload.failed':'Upload failed: {msg}','net.error':'Network error','text.failed':'Failed to create the share',
    'redeem.need4':'Enter the 4, 6 or 8 character code','redeem.checking':'Checking the code…','redeem.cooldown':'Too many failed attempts. Try again after {t}','redeem.blacklisted':'Your IP has been blacklisted','redeem.wrong':'Wrong code ({n} failed attempts)'},
  zh:{'index.pageTitle':'ShareWeb · 文件中转站','tab.upload':'上传','tab.download':'下载','index.dropHintTouch':'照片、视频或任意文件','index.dropTitle':'拖放文件到这里','index.dropHint':'也可以点击选择，或直接 <kbd>Ctrl</kbd>+<kbd>V</kbd> 粘贴文字、图片或文件','index.pick':'选择文件','index.or':'或','index.pastePh':'文字分享直接粘贴到这里','index.textBtn':'生成共享','index.redeemTitle':'提取共享内容','index.redeemHint':'提取码 <b>0000</b> 获取使用方法','index.redeemBtn':'提取','index.historyTitle':'本地历史','index.clear':'清空','index.clearGone':'清除已失效','index.clearMenu':'清除','index.clearGoneN':'清除已失效（{n}）','index.clearAllN':'全部清空（{n}）','index.footer':'文件默认保留 {days} 天后自动清理 · 单文件上限 {size}','index.footerNoLimit':'文件默认保留 {days} 天后自动清理 · 单文件大小不限','upload.tooLarge':'文件超过单文件上限 {size}','upload.noSpace':'服务器磁盘空间不足',
    'history.empty':'暂无记录','history.untitled':'共享内容','history.sender':'发送者','history.code':'提取码','history.text':'文字','history.deleted':'已删除','history.expired':'已过期','history.goneTip':'该分享已不在服务器上','history.noneGone':'没有已失效的记录','history.confirm':'确认','history.confirmAllTip':'再点一次删除本浏览器中的全部 {n} 条记录（不影响服务器上的文件），点击其他地方取消。','history.confirmGoneTip':'再点一次删除 {n} 条已删除或已过期的记录，点击其他地方取消。',
    'result.duplicate':'服务器已有相同文件','result.done':'上传完成 ✓','result.created':'分享已创建','result.tapToCopy':'点击提取码或链接即可复制','result.copySha':'SHA-256','result.shaCopied':'已复制 ✓','result.new':'新建分享','result.validUntil':'有效至 {d}','result.code':'共享码','result.link':'分享链接','result.clickToCopy':'点击复制','result.copyFailed':'复制失败，请手动复制',
    'upload.hashing':'正在计算 SHA-256…','upload.hashPct':'计算校验码 {p}%','upload.dupFound':'发现服务器已有相同文件','upload.hashFailed':'无法计算 SHA-256，改为普通上传（不支持断点续传）…','upload.resumePct':'断点续传 {p}%','upload.retrying':'网络中断，{s} 秒后重试（已上传 {p}%）','upload.interrupted':'上传中断（已上传 {p}%），重新选择同一个文件即可从断点继续','upload.checksum':'校验失败：文件在上传过程中被修改，请重新上传','upload.uploading':'上传中…','upload.pct':'上传 {p}%','upload.failed':'上传失败：{msg}','net.error':'网络错误','text.failed':'生成失败',
    'redeem.need4':'请输入 4、6 或 8 位提取码','redeem.checking':'正在核对提取码…','redeem.cooldown':'提取失败次数过多，请于 {t} 后重试','redeem.blacklisted':'当前IP已被加入黑名单','redeem.wrong':'提取码错误，已失败 {n} 次'}
});
// 多文件上传: 覆盖首页文案, 并补充批量进度用的文案
I18N.add({
  en:{'index.dropTitle':'Drop files here','index.pick':'Choose files',
    'index.dropHint':'Or click to choose one or more files (multiple files are packed into one zip), or press <kbd>Ctrl</kbd>+<kbd>V</kbd> to paste text, an image or a file',
    'upload.batchPrep':'Packing {n} files into one zip · {p}%','upload.batchThumbs':'Making previews {i}/{n}',
    'upload.batchTooLarge':'The selected files total more than the {size} limit',
    'upload.batchTooMany':'At most {n} files at once'},
  zh:{'index.dropTitle':'拖放文件到这里','index.pick':'选择文件',
    'index.dropHint':'也可以点击选择一个或多个文件（多个文件会自动打包成一个 zip），或直接 <kbd>Ctrl</kbd>+<kbd>V</kbd> 粘贴文字、图片或文件',
    'upload.batchPrep':'正在把 {n} 个文件打包成 zip · {p}%','upload.batchThumbs':'正在生成预览图 {i}/{n}',
    'upload.batchTooLarge':'所选文件合计超过上限 {size}',
    'upload.batchTooMany':'一次最多选择 {n} 个文件'}
});
// 文字和文件合并成一个输入框后的文案 (触屏设备不能拖放, 提示里不提拖放)
I18N.add({
  en:{'index.composePh':'Type or paste text, or drop files here','index.composePhTouch':'Type or paste text to share it'},
  zh:{'index.composePh':'输入或粘贴文字，或把文件拖到这里','index.composePhTouch':'输入或粘贴要分享的文字'}
});
// 端到端加密
I18N.add({
  en:{'index.e2eNote8':'End-to-end encrypted. Only people with the link or code can open your files, not even us.',
    'index.e2eNoteLink':'End-to-end encrypted. Only people with the link can open your files, not even us.','index.e2eHow':'How it works','upload.encrypting':'Encrypting in your browser {p}%','upload.e2eFailed':'Could not encrypt this file in your browser: {msg}',
    'result.e2e':'End-to-end encrypted','result.noCode':'No code this time (it was just taken). Share the link instead.'},
  zh:{'index.e2eNote8':'端到端加密。只有持有链接或提取码的人能打开你的文件，我们也不能。',
    'index.e2eNoteLink':'端到端加密。只有持有链接的人能打开你的文件，我们也不能。','index.e2eHow':'了解原理',
    'upload.encrypting':'正在浏览器里加密 {p}%','upload.e2eFailed':'无法在浏览器里加密这个文件：{msg}',
    'result.e2e':'端到端加密','result.noCode':'这次没能分配提取码（刚好被占用），请分享链接。'}
});
// 一次性分享 (下载一次后删除)
I18N.add({
  en:{'once.chip':'One-time','once.note':'Self-destruct after first download','once.noteText':'Self-destruct after first view',
    'once.resultFile':'One-time share: it is deleted right after the first download. Don\'t open the link yourself.',
    'once.resultText':'One-time share: the text is deleted as soon as someone opens it. Don\'t open the link yourself.',
    'once.resultFileShort':'Self-destructs after the first download','once.resultTextShort':'Self-destructs after the first view',
    'history.once':'One-time'},
  zh:{'once.chip':'一次性','once.note':'首次下载后自毁','once.noteText':'首次查看后自毁',
    'once.resultFile':'一次性分享：第一次下载后立即删除，请不要自己打开链接。',
    'once.resultText':'一次性分享：文字被打开一次后立即删除，请不要自己打开链接。',
    'once.resultFileShort':'首次下载后自毁','once.resultTextShort':'首次查看后自毁',
    'history.once':'一次性'}
});
const ONCE_ICON='<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>';
const t=I18N.t,S=I18N.span,D=I18N.dateSpan,setKey=I18N.setKey;
const $=s=>document.querySelector(s);const input=$('#fileInput'),pick=$('#pickBtn'),drop=$('#dropzone'),paste=$('#pasteArea'),textBtn=$('#textShareBtn'),onceBtn=$('#onceBtn');
// 一次性开关: 开始上传时记下当时的状态 (上传途中再切换不影响这一次)
const onceOn=()=>!!onceBtn&&onceBtn.getAttribute('aria-pressed')==='true';let curOnce=false;
// 打开后说明文字在开关右边滑入; 这一行放不下时 (手机 / 窄栏) 改为在开关上方弹出气泡, 2.5 秒后消失
const onceBar=onceBtn&&onceBtn.parentElement,onceMsg=$('#onceMsg'),onceBubble=$('#onceBubble');let bubbleT=0;
// 框里有文字时会创建文字分享, 说明改成「首次查看后自毁」
const onceKey=()=>paste.value.trim()?'once.noteText':'once.note';
function syncOnceMsg(){const k=onceKey();if(onceMsg.dataset.i18n===k)return;setKey(onceMsg,k);setKey(onceBubble,k);if(onceOn())fitOnceMsg()}
function fitOnceMsg(){if(!onceBar)return;onceBar.classList.remove('tight');onceBar.classList.toggle('tight',!onceMsg.offsetWidth||onceMsg.scrollWidth>onceMsg.clientWidth+1)}  // 手机上不显示这一行 (宽度为 0), 用气泡
function showOnceBubble(){const bar=onceBar.getBoundingClientRect(),b=onceBtn.getBoundingClientRect(),c=b.left+b.width/2-bar.left;
  onceBubble.classList.add('show');const w=onceBubble.offsetWidth,left=Math.max(8,Math.min(c-w/2,bar.width-8-w));
  onceBubble.style.setProperty('--bubble-left',left+'px');onceBubble.style.setProperty('--arrow-left',(c-left)+'px');
  clearTimeout(bubbleT);bubbleT=setTimeout(()=>onceBubble.classList.remove('show'),2500)}
if(onceBtn){paste.addEventListener('input',syncOnceMsg);onceBtn.onclick=()=>{syncOnceMsg();const on=!onceOn();onceBtn.setAttribute('aria-pressed',on);onceBar.classList.toggle('once-on',on);
  if(!on){onceBubble.classList.remove('show');return}fitOnceMsg();if(onceBar.classList.contains('tight'))showOnceBubble()};
  const refit=()=>{if(onceOn())fitOnceMsg()};addEventListener('resize',refit);document.addEventListener('langchange',refit);document.addEventListener('layoutchange',refit)}
async function getHistory(){const db=await openDB();return new Promise((resolve,reject)=>{const r=db.transaction('items').objectStore('items').getAll();r.onsuccess=()=>resolve(r.result.sort((a,b)=>b.added_at.localeCompare(a.added_at)));r.onerror=()=>reject(r.error)})}
let historyGone=new Map(),historyCount=0;
function updateHistoryButtons(){$('#clearMenuBtn').disabled=historyCount===0;const g=$('#clearGone');g.disabled=historyGone.size===0;if(g.dataset.armed)return;g.dataset.i18nTitle=historyGone.size?'':'history.noneGone';g.title=historyGone.size?'':t('history.noneGone');$('#clearHistory').disabled=historyCount===0}
// 列表在卡片里滚动; 上 / 下方还有内容时给对应边缘加渐隐
const historyBox=$('#history');
function updateHistoryFade(){const h=historyBox;h.classList.toggle('more-above',h.scrollTop>1);h.classList.toggle('more-below',h.scrollTop+h.clientHeight<h.scrollHeight-1)}
historyBox.addEventListener('scroll',updateHistoryFade,{passive:true});
// 列表高度: 尽量让整页一屏显示完。默认上下排列, 列表占满屏幕剩下的高度; 屏幕够宽、但上下排列时列表连约三条记录
// 都放不下 (约 240px, 如笔记本、1080p 显示器) 才改成左右两栏, 列表与左边卡片底部对齐。
// 是否两栏每次都按上下排列实际量一遍再决定 (同一次脚本执行内完成, 不会闪); 屏幕高度取 100svh (手机地址栏收起/展开时不变);
// 超宽屏整页放大 (app.css 里的 zoom) 时量到的是放大后的像素, 换算回 CSS 像素
// 右上角可以手动选竖向 / 横向 (<html data-layout>): 竖向时列表至少约三条高 (页面可能需要滚动); 横向在窄于 SIDE_MIN_W 时放不下, 仍按竖向
const TALLER=.10,HISTORY_MIN=110,SINGLE_COL_MIN=240,TWO_COL_MIN_W=860,SIDE_MIN_W=720,svhProbe=document.createElement('div');
svhProbe.style.cssText='position:fixed;top:0;left:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none';document.body.appendChild(svhProbe);
function fitHistory(){
  const z=parseFloat(getComputedStyle(document.documentElement).zoom)||1;
  const viewH=Math.min(svhProbe.getBoundingClientRect().height||innerHeight,innerHeight);
  const grid=$('.home-grid'),h=historyBox,main=$('main.container'),card=$('#mainCard');
  const ta=$('#pasteArea');
  grid.classList.remove('two-col','fill');card.style.minHeight='';ta.style.minHeight='';
  const ms=getComputedStyle(main);
  let avail=viewH-(main.getBoundingClientRect().height+(parseFloat(ms.marginTop)+parseFloat(ms.marginBottom))*z-h.getBoundingClientRect().height);
  const pref=document.documentElement.dataset.layout,w=innerWidth/z;
  if(pref==='side'?w>=SIDE_MIN_W:pref!=='stack'&&w>=TWO_COL_MIN_W&&avail/z<SINGLE_COL_MIN){
    grid.classList.add('two-col');
    // 屏幕还有富余高度时把左边卡片拉高到撑满一屏 (先把列表压到最小, 量出两栏时整页的自然高度)
    // (按拉高后的排版量: 拖放区改成纵向 flex 后内边距不再合并, 自然高度会略有不同)
    h.style.maxHeight=HISTORY_MIN+'px';grid.classList.add('fill');
    const spare=viewH-(main.getBoundingClientRect().height+(parseFloat(ms.marginTop)+parseFloat(ms.marginBottom))*z);
    if(spare>1)card.style.minHeight=Math.floor((card.getBoundingClientRect().height+spare)/z)+'px';else grid.classList.remove('fill');
    const cs=getComputedStyle(h.closest('.card'));
    avail=$('#mainCard').getBoundingClientRect().bottom-h.getBoundingClientRect().top-(parseFloat(cs.paddingBottom)+parseFloat(cs.borderBottomWidth))*z;
  }
  const floor=pref==='stack'&&w>=TWO_COL_MIN_W?SINGLE_COL_MIN:HISTORY_MIN;let room=Math.floor(avail/z);
  // 竖向排版时上面的卡片稍微高一点: 最多加屏幕高度的 10%, 只用多出来的空间 —— 不会让整页出现滚动,
  // 本地历史至少还能完整看到两条 (不足两条时看到全部)。矮屏幕 (小手机、横屏) 没有富余就不变。
  if(!grid.classList.contains('two-col')){
    const rows=h.querySelectorAll('.history-item'),top=h.getBoundingClientRect().top;
    // 量内容本身到哪儿结束 (不用 scrollHeight: 它跟着列表框当前的高度变, 结果会受上一次排版影响)
    const upTo=el=>el?Math.ceil((el.getBoundingClientRect().bottom-top)/z+h.scrollTop)+2:0;
    const keep=Math.max(floor,upTo(rows.length>=2?rows[1]:h.lastElementChild));
    const extra=Math.min(Math.round(viewH/z*TALLER),room-keep);
    // offsetHeight 不受动画里的 transform 影响 (「新建分享」时输入框正从 97% 缩放回来)
    if(extra>=8){ta.style.minHeight=(ta.offsetHeight+extra)+'px';room-=extra}
  }
  h.style.maxHeight=Math.max(floor,room)+'px';
  updateHistoryFade();
}
addEventListener('resize',()=>fitHistory());
document.addEventListener('layoutchange',()=>fitHistory());document.addEventListener('langchange',()=>fitResult());
// 上传进度 / 结果出现等让左边卡片变高时也重新算
// (下一帧再算: fitHistory 自己会临时改变卡片大小, 在回调里直接算会触发 ResizeObserver 的循环警告)
if(window.ResizeObserver)new ResizeObserver(()=>requestAnimationFrame(fitHistory)).observe($('#mainCard'));
fitHistory();  // 首次绘制前就定好一栏还是两栏, 避免闪一下
document.fonts?.ready.then(fitHistory);
// 提取码每位数字放在等宽的格子里 (提取码字体的数字宽窄不一, 如 1 比 8 窄), 四位码的框都一样宽
const codeDigits=c=>String(c||'').split('').map(d=>`<span>${esc(d)}</span>`).join('');
// 本地历史里的链接带着 # 后面的密钥 (端到端加密分享没有它打不开)
const historyHref=x=>x.url&&x.url.startsWith(location.origin+'/share/')?x.url.slice(location.origin.length):`/share/${encodeURIComponent(x.token||'')}`;
async function renderHistory(){const box=$('#history');const items=await getHistory();historyGone=new Map();historyCount=items.length;updateHistoryButtons();if(!items.length){box.innerHTML=`<p class="muted">${S('history.empty')}</p>`;fitHistory();return}box.innerHTML=items.map(x=>{
  // 发送和提取的记录同一个样式: 文件名点开分享页, 下面一行是提取码和链接 (点击复制)。
  // 旧版本提取的记录没存提取码, 先不显示, 等 markHistoryStatus 从服务器补上
  const name=x.name||x.filename?esc(x.name||x.filename):S('history.untitled'),title=esc(x.name||x.filename||'');
  const url=x.url||`${location.origin}/share/${encodeURIComponent(x.token||'')}`;
  const meta=(x.role==='sender'?S('history.sender'):x.type==='file'?esc(fmtSize(x.size)):S('history.text'))+(x.once?' · '+S('history.once'):'');
  return `<div class="history-item" data-token="${esc(x.token||'')}"><div class="history-line"><a class="history-link history-name" title="${title}" href="${esc(historyHref(x))}">${name}</a><span class="history-status"></span><span class="meta history-meta">${meta} · ${D(x.added_at)}</span></div><div class="history-share"><div class="copy-inline history-code${x.code?'':' hidden'}"><button type="button" class="copy-box history-code-box" data-len="${String(x.code||'').length}" data-copy="${esc(x.code||'')}" data-i18n-title="result.clickToCopy" title="${esc(t('result.clickToCopy'))}">${codeDigits(x.code)}</button><span class="copy-hint" data-i18n="result.clickToCopy">${esc(t('result.clickToCopy'))}</span></div><div class="copy-inline history-url-line"><button type="button" class="copy-box history-link-box" title="${esc(url)}" data-copy="${esc(url)}">${esc(url)}</button><span class="copy-hint" data-i18n="result.clickToCopy">${esc(t('result.clickToCopy'))}</span></div></div></div>`;
}).join('');box.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copyWithFeedback(b));fitHistory();markHistoryStatus(items)}
// 本地历史只存在本机浏览器里, 服务器删文件不会影响它; 这里向服务器查一下, 把已删除/已过期的条目标出来 (查询失败则保持原样)。
// 旧记录 (提取过的) 没存提取码: 用服务器返回的补上显示, 并写回本地历史, 下次直接有
function fillHistoryCodes(items,codes){
  const fill=items.filter(x=>!x.code&&codes[x.token]);if(!fill.length)return;
  fill.forEach(x=>{x.code=codes[x.token];const el=document.querySelector(`#history .history-item[data-token="${CSS.escape(x.token)}"] .history-code`);if(!el)return;const b=el.querySelector('[data-copy]');b.dataset.copy=x.code;b.innerHTML=codeDigits(x.code);el.classList.remove('hidden')});
  openDB().then(db=>txDone(db,tx=>{const st=tx.objectStore('items');fill.forEach(x=>st.put(x))})).catch(()=>{});
}
async function markHistoryStatus(items){const tokens=items.map(x=>x.token).filter(Boolean).slice(0,200);if(!tokens.length)return;try{const r=await fetch('/api/share-status',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tokens})});if(!r.ok)return;const {status,codes={}}=await r.json();fillHistoryCodes(items,codes);items.forEach(x=>{const s=status[x.token];if(s==='deleted'||s==='expired')historyGone.set(x.token,x.key||x.token)});updateHistoryButtons();document.querySelectorAll('#history .history-item[data-token]').forEach(el=>{const s=status[el.dataset.token];if(s!=='deleted'&&s!=='expired')return;el.classList.add('gone');el.dataset.i18nTitle='history.goneTip';el.title=t('history.goneTip');el.querySelector('.history-status').innerHTML=`<span class="tag ${s==='deleted'?'gone':'warn'}">${S(s==='deleted'?'history.deleted':'history.expired')}</span>`});updateHistoryFade()}catch(e){}}
let lastResult=null;
// 分享结果显示在上传框的位置 (同一格, 见 app.css .compose-stage): 上传框淡出, 结果淡入; 「新建分享」切回上传框
const LOCK_ICON='<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const stage=$('#composeStage'),CHECK_SVG='<svg class="rp-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6"/></svg>';
function showCompose(focus){if(!stage.classList.contains('show-result'))return;stage.classList.remove('show-result');if(stage.style.minHeight){stage.style.minHeight='';fitHistory()}if(focus){paste.focus({preventScroll:true});paste.select()}}
function renderResult(){if(!lastResult)return;const {data,duplicate}=lastResult;const r=$('#result');
  const digits=String(data.code||'').split('').map((d,i)=>`<span class="cbox" style="--i:${i}">${esc(d)}</span>`).join('');
  const lock=data.e2e?`<span class="e2e-badge">${LOCK_ICON}${S('result.e2e')}</span>`:'';
  const name=data.type==='text'?S('history.text'):`<b>${esc(data.filename)}</b>`;
  // 一次性分享: 说明代替有效期 (到期前多半已经自毁)
  const tail=data.one_time?`<span class="rp-once">${ONCE_ICON}${S(data.type==='text'?'once.resultTextShort':'once.resultFileShort')}</span>`:S('result.validUntil',{d:{date:data.expires_at}});
  // 四行居中: 标题 / 端到端加密标记 / 文件名 · 大小 / 一次性说明或有效期
  r.innerHTML=`<div class="rp-head"><h2 class="rp-title">${CHECK_SVG}${S(duplicate?'result.duplicate':'result.created')}</h2>${lock?`<div class="rp-badge">${lock}</div>`:''}<p class="rp-meta" title="${esc(data.filename||'')}">${name} · ${fmtSize(data.size)}</p><p class="rp-meta rp-tail">${tail}</p></div>`+
    `<div class="copy-block rp-copy">`+(data.code?`<button type="button" class="copy-code-group" data-len="${String(data.code).length}" data-copy="${esc(data.code)}" aria-label="${esc(data.code)}">${digits}</button>`:`<p class="meta">${S('result.noCode')}</p>`)+
    `<p class="copy-hint rp-hint" data-i18n="result.tapToCopy">${esc(t('result.tapToCopy'))}</p>`+
    `<div class="rp-row"><div class="copy-box copy-link rp-link" role="button" tabindex="0" title="${esc(data.url)}" data-copy="${esc(data.url)}">${esc(data.url)}</div>`+
    `<button type="button" class="rp-sha" id="rpSha" title="${esc(data.sha256)}"><svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg><span data-i18n="result.copySha">${esc(t('result.copySha'))}</span></button><button type="button" class="primary" id="rpNew" data-i18n="result.new">${esc(t('result.new'))}</button></div></div>`;
  r.querySelectorAll('[data-copy]').forEach(b=>{b.onclick=()=>copyWithFeedback(b);if(b.getAttribute('role')==='button')b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();copyWithFeedback(b)}}});
  const sha=$('#rpSha'),shaL=sha.querySelector('span');sha.onclick=async()=>{const ok=await copy(data.sha256||'');setKey(shaL,ok?'result.shaCopied':'result.copyFailed');sha.classList.toggle('copied',ok);clearTimeout(sha._t);sha._t=setTimeout(()=>{setKey(shaL,'result.copySha');sha.classList.remove('copied')},2000)};
  $('#rpNew').onclick=()=>showCompose(true);fitResult()}
// 结果和上传框一样高: 放不下时先缩小数字 (c1), 再去掉提示行 (c2), 仍放不下才把格子撑高
function fitResult(){const r=$('#result');if(fitResult.busy||!stage.classList.contains('show-result'))return;fitResult.busy=true;try{const was=stage.style.minHeight;
  r.classList.remove('c1','c2');stage.style.minHeight='';
  // 用布局高度计算 (不用 scrollHeight: 数字弹出动画缩放时它会偏小)
  const need=()=>{const cs=getComputedStyle(r),k=[...r.children];return k.reduce((a,e)=>a+e.offsetHeight,0)+(parseFloat(cs.rowGap)||0)*(k.length-1)+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom)};
  const over=()=>need()>r.clientHeight+1;
  if(over())r.classList.add('c1');if(over())r.classList.add('c2');
  if(over())stage.style.minHeight=Math.ceil(need())+'px';
  if(stage.style.minHeight!==was)fitHistory()}finally{fitResult.busy=false}}
// 排版 (单栏 / 双栏 / 拉高) 变化后格子高度会变, 结果跟着重新收紧
{const base=fitHistory;fitHistory=function(){base();fitResult()}}
// 点击复制的统一反馈: 元素边框变绿, 对应的提示文字 (紧随其后, 或所在区块标题行里的) 变成「已复制 ✓」, 2 秒后恢复。
// 同一时间只保留一个「已复制」状态: 点了另一个时, 上一个立即恢复 (走 0.2s 的颜色过渡), 不等它自己超时。
let lastCopied=null;
function resetCopied(b){if(!b)return;clearTimeout(b._t);if(b._hint){setKey(b._hint,b._hint._key||'result.clickToCopy');b._hint.classList.remove('done','fail')}b.classList.remove('copied');if(lastCopied===b)lastCopied=null}
async function copyWithFeedback(b){if(lastCopied&&lastCopied!==b)resetCopied(lastCopied);lastCopied=b;const ok=await copy(b.dataset.copy);const n=b.nextElementSibling;const hint=n&&n.classList.contains('copy-hint')?n:(b.closest('.copy-block')?.querySelector('.copy-hint')||null);b._hint=hint;if(hint&&!hint._key)hint._key=hint.dataset.i18n;if(lastCopied!==b)return;if(hint){setKey(hint,ok?'common.copied':'result.copyFailed');hint.classList.toggle('done',ok);hint.classList.toggle('fail',!ok)}b.classList.add('copied');clearTimeout(b._t);b._t=setTimeout(()=>resetCopied(b),2000)}
async function showResult(data,{duplicate=false}={}){lastResult={data,duplicate};renderResult();$('#progressWrap').classList.add('hidden');const r=$('#result');r.classList.remove('pop');void r.offsetWidth;r.classList.add('pop');clearTimeout(r._pop);r._pop=setTimeout(()=>r.classList.remove('pop'),1200);stage.classList.add('show-result');fitResult();await addHistory({token:data.token,name:data.filename,type:data.type||'file',size:data.size,role:'sender',code:data.code,url:data.url,once:!!data.one_time});await renderHistory()}
function setProgress(p,key,args){$('#progressBar').style.width=p+'%';setKey($('#progressText'),key,{p:Math.floor(p),...args})}
let uploadSeq=0;
// ---- 端到端加密 (见 e2e.js) ----
// 文件在这里加密后才上传, 服务器只收到密文; 内容密钥放进链接 # 后面, 提取码由这里随机生成, 服务器只拿到它的查找号。
const cfgP=fetch('/api/config').then(r=>r.json()).catch(()=>null);
async function siteCfg(){const c=await cfgP;if(!c||!c.code_salt)throw new Error(t('net.error'));return c}
// 发送方的内容密钥和提取码存在本机: 上传中断后重新选择同一个文件, 用同一把密钥加密出相同的密文才能续传
const e2eKey=f=>`shareweb.e2e.${f.size}.${f.lastModified}.${f.name}`;
// 多文件: 按文件个数、各自大小、修改时间和名字识别「同一批文件」
const e2eBatchKey=fs=>'shareweb.e2e.batch.'+fs.map(f=>`${f.size}.${f.lastModified}.${f.name}`).join('|').slice(0,1500);
function loadSecret(key){try{const v=JSON.parse(lsGet(key)||'null');if(v&&v.ck&&v.code)return {ck:E2E.unb64(v.ck),code:v.code}}catch(e){}return null}
const saveSecret=(key,x)=>lsSet(key,JSON.stringify({ck:E2E.b64(x.ck),code:x.code}));
// 加密一遍算出密文的 SHA-256 (服务器用它校验和续传) 和明文的 SHA-256 (加密后放进文件信息, 收件人用来核对)
// o: 多文件分享时 { skey: 存密钥的 key, name, type, extra: 清单等写进文件信息的内容, thumbs: 缩略图包 }
async function prepE2E(file,seq,o={}){
  const skey=o.skey||e2eKey(file),c=await siteCfg();let x=loadSecret(skey);
  if(!x||x.code.length!==c.code_length){x={ck:(x&&x.ck)||E2E.newKey(),code:E2E.randomCode(c.code_length)};saveSecret(skey,x)}
  const k=await E2E.keys(x.ck),L=E2E.layout(file.size),hp=new SHA256(),hc=new SHA256();let done=0;
  await E2E.eachRecord(k,file,L,async(p,rec)=>{if(seq!==uploadSeq)throw new Error('cancelled');hp.update(p);hc.update(rec);done+=p.length;setProgress(file.size?done/file.size*100:100,'upload.encrypting')});
  const plainSha=hp.digest(),name=o.name||file.name||'download.bin',info={name,type:o.type||file.type||'',size:file.size,sha256:plainSha,...(o.extra||{})};
  // 缩略图包用 CK 推出的另一把密钥加密 (与文件本身的记录互不重叠)
  let thumbs=null;
  if(o.thumbs){thumbs=E2E.b64(await E2E.sealBytes(await E2E.keys(await E2E.subKey(x.ck,'thumbs')),o.thumbs));info.thumbs_size=o.thumbs.length}
  return {...x,k,L,skey,name,plainSha,thumbs,cipherSha:hc.digest(),meta:await E2E.sealMeta(k,info)};
}
// 提取码 -> 查找号和包装好的内容密钥 (Argon2id, 约半秒)
async function codeFields(x){const c=await siteCfg(),d=await E2E.deriveCode(x.code,c.code_salt);return {lookup:d.lookup,wrap:await E2E.wrapKey(x.ck,d.key),code_len:x.code.length}}
// 服务器返回的分享信息只有密文的大小和哈希, 补上这边才知道的: 提取码、文件名、明文大小和 SHA-256、带密钥的链接
function e2eResult(data,x,name,size){data.code=data.code_ok?x.code:null;data.filename=name;data.size=size;data.sha256=x.plainSha;data.url+=E2E.fragment(x.ck,data.code);return data}
async function upload(file){if(!file)return;const seq=++uploadSeq;showCompose();$('#progressWrap').classList.remove('hidden');if(uploadLimit&&file.size>uploadLimit){setProgress(0,'upload.tooLarge',{size:fmtLimit(uploadLimit)});return}setProgress(0,'upload.encrypting');let x;
  // 又选了别的文件时停止加密这一个 (回调里抛出即中断)
  try{x=await prepE2E(file,seq)}catch(e){if(seq===uploadSeq)setProgress(0,'upload.e2eFailed',{msg:e.message||String(e)});return}
  if(seq===uploadSeq)uploadResumable(file,x,seq)}
// 文字分享: 同样在这里加密
async function shareText(text,once){
  const c=await siteCfg(),ck=E2E.newKey(),k=await E2E.keys(ck),plain=new TextEncoder().encode(text),plainSha=new SHA256().update(plain).digest();
  const body={text:E2E.b64(await E2E.sealBytes(k,plain)),one_time:once,e2e:{meta:await E2E.sealMeta(k,{size:plain.length,sha256:plainSha})}};
  for(let i=0;i<5;i++){
    const x={ck,code:E2E.randomCode(c.code_length),plainSha};Object.assign(body.e2e,await codeFields(x));
    const res=await fetch('/api/text',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const data=await res.json().catch(()=>({}));
    if(res.status===409)continue;  // 随机提取码撞上了别的分享, 换一个
    if(!res.ok)throw new Error(data.detail||t('text.failed'));
    data.type='text';return e2eResult(data,x,null,plain.length);
  }
  throw new Error(t('text.failed'));
}
function uploadFailed(status,msg){if(status===413)setKey($('#progressText'),'upload.tooLarge',{size:uploadLimit?fmtLimit(uploadLimit):'?'});else if(status===507)setKey($('#progressText'),'upload.noSpace');else if(status===422)setKey($('#progressText'),'upload.checksum');else setKey($('#progressText'),'upload.failed',{msg:msg||status})}

// ---- 多文件上传: 服务器把整批文件打包成一个 zip ----
// 选一个文件走原来的单文件流程; 选多个时每个文件仍按断点续传上传 (逐个), 全部收齐后让服务器打包。
function uploadAll(files){const list=[...(files||[])];if(!list.length)return;curOnce=onceOn();if(list.length===1){upload(list[0]);return}uploadBatch(list)}
const MAX_BATCH=50;  // 与后端 app/batches.py 的 MAX_FILES 保持一致
// zip 文件名里的「等 N 个文件」按当前界面语言生成 (文件名会入库并用于下载, 不在渲染时翻译)
const zipLang=()=>(document.documentElement.lang||'en').toLowerCase().startsWith('zh')?'zh':'en';
// 多文件: 在这里打成一个 zip (不压缩) 并生成缩略图, 再像单个文件一样加密上传 (见 e2e-zip.js)
async function uploadBatch(files){
  const seq=++uploadSeq;
  showCompose();$('#progressWrap').classList.remove('hidden');
  if(files.length>MAX_BATCH){setProgress(0,'upload.batchTooMany',{n:MAX_BATCH});return}
  const total=files.reduce((a,f)=>a+f.size,0);
  if(uploadLimit&&total>uploadLimit){setProgress(0,'upload.batchTooLarge',{size:fmtLimit(uploadLimit)});return}
  const cancelled=()=>seq!==uploadSeq;
  let x;
  try{
    // 1) 每个文件的 CRC-32 (zip 文件头里要用)
    const crcs=[];let read=0;
    for(const f of files){
      crcs.push(await E2EZIP.crc32(f,n=>{if(cancelled())throw new Error('cancelled');setProgress(total?(read+n)/total*100:100,'upload.batchPrep',{n:files.length,p:Math.floor(total?(read+n)/total*100:100)})}));
      read+=f.size;
    }
    const z=E2EZIP.build(files,crcs);
    if(uploadLimit&&z.size>uploadLimit){setProgress(0,'upload.batchTooLarge',{size:fmtLimit(uploadLimit)});return}
    // 2) 缩略图 / 预览图
    const pack=await E2EZIP.thumbs(files,z.entries,i=>{if(cancelled())throw new Error('cancelled');setProgress((i+1)/files.length*100,'upload.batchThumbs',{i:i+1,n:files.length})});
    // 3) 加密一遍 (算哈希), 再续传式上传
    const bundle=z.entries.map(e=>({name:e.name,size:e.size,type:e.type,off:e.off,view:e.view||null,...(e.thumb?{thumb:e.thumb}:{}),...(e.preview?{preview:e.preview}:{})}));
    x=await prepE2E(z.blob,seq,{skey:e2eBatchKey(files),name:E2EZIP.zipName(files,zipLang()==='zh'),type:'application/zip',extra:{bundle},thumbs:pack});
    x.blob=z.blob;
  }catch(e){if(!cancelled())setProgress(0,'upload.e2eFailed',{msg:e.message||String(e)});return}
  if(!cancelled())uploadResumable(x.blob,x,seq);
}

// ---- 断点续传 ----
// 先用 SHA-256 和大小向服务器建立 (或找回) 上传会话, 再按 8 MB 一块从前往后传。网络断开时自动重试,
// 多次失败才停下; 之后重新选择同一个文件, 哈希和大小一致就从服务器已收到的位置继续 (会话保留 24 小时)。
// 会话 id 存在本机 localStorage 里; 收齐后服务器会再核对一次 SHA-256。
const CHUNK=8*1024*1024,MAX_RETRY=8;
const resumeKey=(sha,size)=>`shareweb.upload.${sha}.${size}`;
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function initUpload(x,fields,uploadId){const res=await fetch('/api/upload/init',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sha256:x.cipherSha,size:x.L.total,filename:'',content_type:null,upload_id:uploadId,one_time:curOnce,e2e:{meta:x.meta,...(x.thumbs?{thumbs:x.thumbs}:{}),...fields}})});return {status:res.status,data:await res.json().catch(()=>({}))}}
function putChunk(id,offset,blob,onProgress){return new Promise((resolve,reject)=>{const xhr=new XMLHttpRequest();xhr.open('PUT',`/api/upload/${id}?offset=${offset}${curOnce?'&one_time=1':''}`);xhr.upload.onprogress=e=>onProgress(e.loaded);xhr.onload=()=>{let data={};try{data=JSON.parse(xhr.responseText)}catch(e){}resolve({status:xhr.status,data})};xhr.onerror=()=>reject(new Error('network'));xhr.send(blob)})}
// x: prepE2E 的结果; 上传的是密文 (分块时现加密, 块边界不必与加密记录对齐)
async function uploadResumable(file,x,seq){
  const size=x.L.total,key=resumeKey(x.cipherSha,size),pct=n=>size?n/size*100:100;
  let id=null,offset=0,retries=0,renewed=false,label='upload.pct',r,fields=null,retakes=0;
  for(;;){
    if(seq!==uploadSeq)return;  // 已开始上传别的文件: 放下这个, 以后还能续传
    try{
      if(!id){
        fields=fields||await codeFields(x);
        r=await initUpload(x,fields,lsGet(key));
        // 随机提取码撞上了别的分享: 换一个 (内容密钥不变, 密文也不变)
        if(r.status===409&&++retakes<5){x.code=E2E.randomCode((await siteCfg()).code_length);saveSecret(x.skey,x);fields=null;continue}
        if(r.status===200){id=r.data.upload_id;offset=r.data.offset;lsSet(key,id);if(offset)label='upload.resumePct';setProgress(pct(offset),label);continue}
      }else{
        r=await putChunk(id,offset,await E2E.cipherSlice(x.k,file,x.L,offset,CHUNK),n=>{if(seq===uploadSeq)setProgress(pct(offset+n),label)});
        if(r.status===200){retries=0;if(!r.data.done){offset=r.data.offset;continue}lsSet(key,null);lsSet(x.skey,null);setProgress(100,label);r.data.type='file';await showResult(e2eResult(r.data,x,x.name,file.size));return}
        if(r.status===409){offset=r.data.offset;continue}  // 服务器实际收到的位置与这边不同 (重试时上一块其实已收到)
        // 会话过期被清理, 或其实已经传完只是没收到回应: 重新建立 (已传完的话服务器会直接返回那个文件)
        if(r.status===404&&!renewed){renewed=true;id=null;lsSet(key,null);continue}
      }
      if(r.status>=500&&r.status!==507)throw new Error(r.status);  // 服务器重启等临时故障, 按断网处理
    }catch(e){
      if(++retries>MAX_RETRY){setProgress(pct(offset),'upload.interrupted');return}
      const s=Math.min(2**retries,30);setProgress(pct(offset),'upload.retrying',{s});await sleep(s*1000);continue
    }
    if(r.status===422)lsSet(key,null);
    uploadFailed(r.status,r.data.detail);return
  }
}

// ---- 取件: 提取码由字母和数字组成, 4 / 6 / 8 位 (不分大小写; O 当 0, I / L 当 1) ----
// 格子数按服务器给的 code_input_len (新提取码的位数, 或仍有效的更长的旧提取码); 填了前 4 或 6 格也能直接按「提取」。
// 提取码本身不发给服务器: 这里先用 Argon2id 算出查找号, 端到端加密的分享再用提取码解开内容密钥, 带在链接 # 后面打开。
const codeBox=$('#codeInputs');let codeInputs=[],lastBox=0,codeMax=8;
const CODE_CHAR=/^[0-9A-HJKMNP-TV-Z]$/;
const normChar=ch=>E2E.normalizeCode(ch).slice(-1);
// 格子数随输入增长: 空着时 4 格, 输入第 5 位时变 6 格, 第 7 位时变 8 格 (只出现合法的位数);
// 上限是服务器上仍有效的最长提取码 (code_input_len)。删回去时格子也收回。
const stepLen=n=>Math.min(codeMax,n<=4?4:n<=6?6:8);
function setBoxes(n){
  n=Math.max(4,Math.min(codeMax,n));
  while(codeInputs.length<n){
    const i=codeInputs.length,el=document.createElement('input');
    el.maxLength=1;el.autocapitalize='characters';el.autocomplete=i?'off':'one-time-code';el.spellcheck=false;el.inputMode='text';el.setAttribute('aria-label',String(i+1));
    if(i>=4)el.classList.add('grow');   // 新出现的格子淡入
    codeBox.append(el);codeInputs.push(el);bindCodeBox(el);
  }
  const lost=codeInputs.length>n&&codeInputs.slice(n).includes(document.activeElement);
  while(codeInputs.length>n)codeInputs.pop().remove();
  codeBox.dataset.len=n;lastBox=n-1;
  if(lost)focusBox(lastBox);
}
// 删到只剩前几位时收回多余的格子
function shrinkBoxes(){let f=0;codeInputs.forEach((el,i)=>{if(el.value)f=i+1});if(stepLen(f)<codeInputs.length)setBoxes(stepLen(f))}
function focusBox(i){const el=codeInputs[i];if(el){el.focus();el.select()}}
function fillCode(str){const c=E2E.normalizeCode(str).split('').filter(ch=>CODE_CHAR.test(ch)).slice(0,codeMax);setBoxes(stepLen(c.length));codeInputs.forEach((el,j)=>el.value=c[j]||'');return c.length}
// 输入一位: 在最后一格接着打字 (而不是点回这一格修改) 时先加两格
function typeChar(el,ch){
  const i=codeInputs.indexOf(el);
  if(i===lastBox&&el.value&&el._adv&&codeInputs.length<codeMax){
    el._adv=false;setBoxes(codeInputs.length+2);
    const nx=codeInputs[i+1];nx.value=ch;
    if(i+2<=lastBox)focusBox(i+2);else{focusBox(i+1);nx._adv=true}
    return;
  }
  el.value=ch;
  if(i<lastBox)focusBox(i+1);else{el.select();el._adv=true}
}
function bindCodeBox(el){
  const idx=()=>codeInputs.indexOf(el);
  // 点击或切换到任意一格都会选中其中的字符, 直接输入即替换这一位并跳到下一格
  const selectAll=()=>{el.select();el._adv=false};
  el.addEventListener('focus',selectAll);el.addEventListener('click',selectAll);
  el.addEventListener('keydown',e=>{
    const plain=!e.ctrlKey&&!e.metaKey&&!e.altKey,i=idx();
    if(e.key.length===1&&plain){e.preventDefault();const ch=normChar(e.key);if(CODE_CHAR.test(ch))typeChar(el,ch);return}
    if(e.key==='Backspace'&&!el.value&&i>0){e.preventDefault();codeInputs[i-1].value='';focusBox(i-1);shrinkBoxes();return}
    if(e.key==='ArrowLeft'&&i>0){e.preventDefault();focusBox(i-1)}
    else if(e.key==='ArrowRight'&&i<lastBox){e.preventDefault();focusBox(i+1)}
    else if(e.key==='Enter')redeemCode();
  });
  // 手机输入法常常拿不到按键 (keydown 里是 Unidentified), 走 input 事件: 只留下刚输入的那个字符
  let before='';
  el.addEventListener('beforeinput',()=>{before=el.value});
  el.addEventListener('input',e=>{
    if((e.inputType||'').startsWith('delete')){el.value='';shrinkBoxes();return}
    const typed=e.data||el.value;
    if(typed&&typed.length>1){const n=fillCode(typed);focusBox(Math.min(n,lastBox));return}   // 输入法一次给了整串 (自动填充)
    const ch=normChar(typed||'');
    if(!CODE_CHAR.test(ch)){el.value=before;el.select();return}
    el.value=before;typeChar(el,ch);
  });
  el.addEventListener('paste',e=>{e.preventDefault();const n=fillCode(e.clipboardData?.getData('text')||'');if(n)focusBox(Math.min(n,lastBox));if([4,6,8].includes(n))redeemCode()});
}
setBoxes(4);
cfgP.then(c=>{codeMax=c&&[4,6,8].includes(c.code_input_len)?c.code_input_len:8;if(codeInputs.length>codeMax)setBoxes(codeMax)});
async function redeemCode(){
  const msg=$('#redeemMsg'),btn=$('#redeemBtn');if(btn.disabled)return;
  // 取从第一格开始连续填好的部分
  let code='';for(const el of codeInputs){if(!el.value)break;code+=el.value}
  if(![4,6,8].includes(code.length)||!E2E.validCode(code)){setKey(msg,'redeem.need4');return}
  if(code==='0000'){location.href='/special';return}
  setKey(msg,'redeem.checking');msg.classList.add('pending');btn.disabled=true;
  try{
    const c=await siteCfg(),d=await E2E.deriveCode(code,c.code_salt);
    const r=await fetch('/api/redeem',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({lookup:d.lookup})});const j=await r.json().catch(()=>({}));
    if(r.status===429){setKey(msg,'redeem.cooldown',{t:{date:j.cooldown_until}});return}
    if(r.status===403){setKey(msg,'redeem.blacklisted');return}
    if(!r.ok){setKey(msg,'redeem.wrong',{n:j.fail_count||1});return}
    if(j.e2e&&j.wrap){const ck=await E2E.unwrapKey(j.wrap,d.key);location.href=j.url+E2E.fragment(ck,code);return}
    location.href=j.url;
  }catch(e){setKey(msg,'net.error')}
  finally{btn.disabled=false;msg.classList.remove('pending')}
}
$('#redeemBtn').onclick=redeemCode;

// ---- 上传 / 下载切换 (记住上次用的是哪个) ----
const modeTabs=[...document.querySelectorAll('#modeSwitch [role=tab]')];
function setMode(mode,{focus=false}={}){
  const stg=$('.mode-stage');
  if(stg.dataset.mode&&stg.dataset.mode!==mode){stg.classList.add('switching');clearTimeout(setMode.t);setMode.t=setTimeout(()=>stg.classList.remove('switching'),500)}
  for(const el of [$('#modeSwitch'),stg,$('#mainCard')])el.dataset.mode=mode;
  modeTabs.forEach(b=>{const on=b.dataset.mode===mode;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
  $('#panelUpload').inert=mode!=='upload';$('#panelDownload').inert=mode!=='download';
  try{localStorage.setItem('shareweb.mode',mode)}catch(e){}
  // 切到下载时把光标放进第一个空格子 (只在电脑上; 手机上自动弹出键盘反而打扰)
  if(focus&&mode==='download'&&matchMedia('(hover: hover) and (pointer: fine)').matches)focusBox(Math.max(0,codeInputs.findIndex(x=>!x.value)))
}
// 点开关上任何位置 (两个按钮或边缘) 都切到另一边
$('#modeSwitch').onclick=()=>{
  const next=$('#modeSwitch').dataset.mode==='upload'?'download':'upload';
  setMode(next,{focus:true});
  if(modeTabs.includes(document.activeElement))modeTabs.find(b=>b.dataset.mode===next).focus();
};
modeTabs.forEach(b=>{
  b.onkeydown=e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();const next=modeTabs[e.key==='ArrowRight'?1:0];setMode(next.dataset.mode);next.focus()};
});
setMode((()=>{try{return localStorage.getItem('shareweb.mode')}catch(e){return null}})()==='download'?'download':'upload');
requestAnimationFrame(()=>requestAnimationFrame(()=>$('#mainCard').classList.remove('mode-init')));
// 在下载页拖文件进来: 切回上传, 让文件能放到上传区
document.addEventListener('dragenter',e=>{if([...(e.dataTransfer?.types||[])].includes('Files'))setMode('upload')});
pick.onclick=()=>input.click();
// 显示分享结果时把文件拖进来: 先切回上传框, 后续的拖放事件就落在上传框上
stage.addEventListener('dragenter',e=>{if(hasFiles(e))showCompose()});
input.onchange=()=>{const fs=[...input.files];input.value='';uploadAll(fs)};const hasFiles=e=>[...(e.dataTransfer?.types||[])].includes('Files');drop.ondragover=e=>{if(!hasFiles(e))return;e.preventDefault();drop.classList.add('drag')};drop.ondragleave=e=>{if(!drop.contains(e.relatedTarget))drop.classList.remove('drag')};drop.ondrop=e=>{drop.classList.remove('drag');if(!hasFiles(e))return;e.preventDefault();uploadAll([...e.dataTransfer.files])};paste.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();textBtn.click()}});if(matchMedia('(hover: none) and (pointer: coarse)').matches){paste.dataset.i18nPlaceholder='index.composePhTouch';paste.placeholder=t('index.composePhTouch')}document.addEventListener('paste',onPaste);textBtn.onclick=async()=>{const text=paste.value;if(!text.trim()){input.click();return}  // 框里没有文字时, 按钮用来选择文件
if(textBtn.disabled)return;textBtn.disabled=true;let data;try{data=await shareText(text,onceOn())}catch(e){alert(e.message||t('text.failed'));return}finally{textBtn.disabled=false}await showResult(data)};  // 文字保留在框里: 「新建分享」回来时可以修改后再发// 清除按钮两步确认: 第一次点击变成高亮的「确认」, 再点才执行; 点击其他地方 / Esc / 焦点移走 / 3 秒无操作即取消 (鼠标停在按钮上时暂停计时)。
let armedBtn=null,armTimer=0;const ARM_TIMEOUT=3000;
// 只有真正有鼠标悬停的设备才在悬停时暂停计时 (触屏点按后 :hover 会一直粘着)
const canHover=matchMedia('(hover: hover) and (pointer: fine)').matches;
function playAnim(b,cls){b.classList.remove('anim-arm','anim-disarm');void b.offsetWidth;b.classList.add(cls)}
function startArmTimer(){clearTimeout(armTimer);armTimer=setTimeout(disarm,ARM_TIMEOUT)}
function disarm(){clearTimeout(armTimer);if(!armedBtn)return;const b=armedBtn;armedBtn=null;delete b.dataset.armed;b.classList.remove('armed');b.style.minWidth='';setKey(b,b.dataset.label);b.removeAttribute('data-i18n-title');b.title='';playAnim(b,'anim-disarm');updateHistoryButtons()}
function arm(b,tipKey,n){disarm();b.style.minWidth=b.getBoundingClientRect().width+'px';armedBtn=b;b.dataset.armed='1';b.classList.add('armed');setKey(b,'history.confirm');b.removeAttribute('data-i18n-title');b.title=t(tipKey,{n});playAnim(b,'anim-arm');if(!(canHover&&b.matches(':hover')))startArmTimer()}
async function clearKeys(keys){const db=await openDB();await txDone(db,tx=>{const st=tx.objectStore('items');if(keys)keys.forEach(k=>st.delete(k));else st.clear()})}
$('#clearHistory').dataset.label='index.clear';$('#clearGone').dataset.label='index.clearGone';
const clearAll=async()=>{await clearKeys(null);renderHistory()},clearGone=async()=>{const keys=[...historyGone.values()];if(keys.length){await clearKeys(keys);renderHistory()}};
$('#clearHistory').onclick=async e=>{const b=e.currentTarget;if(!historyCount)return;if(!b.dataset.armed){arm(b,'history.confirmAllTip',historyCount);return}disarm();await clearAll()};
$('#clearGone').onclick=async e=>{const b=e.currentTarget;if(!historyGone.size)return;if(!b.dataset.armed){arm(b,'history.confirmGoneTip',historyGone.size);return}disarm();await clearGone()};
// 标题和两个清除按钮放不进一行时 (窄屏, 英文按钮较长), 合成一个「清除」按钮, 点开小菜单再选 (打开菜单就是第一步确认)
const histCard=$('.history-card'),histRow=histCard.querySelector('.row'),clearMenu=$('#clearMenu'),clearMenuBtn=$('#clearMenuBtn');
function fitHistoryHead(){
  histCard.classList.remove('compact');
  const h=histRow.querySelector('h2'),a=histRow.querySelector('.history-actions');
  if(a.getBoundingClientRect().top>h.getBoundingClientRect().top+4)histCard.classList.add('compact');
  else closeClearMenu();
}
function openClearMenu(){
  setKey($('#clearGoneM'),'index.clearGoneN',{n:historyGone.size});$('#clearGoneM').disabled=!historyGone.size;
  setKey($('#clearAllM'),'index.clearAllN',{n:historyCount});$('#clearAllM').disabled=!historyCount;
  clearMenu.hidden=false;clearMenuBtn.setAttribute('aria-expanded','true');(historyGone.size?$('#clearGoneM'):$('#clearAllM')).focus({preventScroll:true});
}
function closeClearMenu(){if(clearMenu.hidden)return;clearMenu.hidden=true;clearMenuBtn.setAttribute('aria-expanded','false')}
clearMenuBtn.onclick=()=>{if(clearMenu.hidden)openClearMenu();else closeClearMenu()};
$('#clearGoneM').onclick=()=>{closeClearMenu();clearGone()};
$('#clearAllM').onclick=()=>{closeClearMenu();clearAll()};
document.addEventListener('click',e=>{if(!clearMenu.hidden&&!clearMenu.contains(e.target)&&e.target!==clearMenuBtn)closeClearMenu()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!clearMenu.hidden){closeClearMenu();clearMenuBtn.focus()}});
new ResizeObserver(()=>requestAnimationFrame(fitHistoryHead)).observe(histCard);
document.addEventListener('langchange',()=>requestAnimationFrame(fitHistoryHead));
document.fonts&&document.fonts.ready.then(fitHistoryHead);fitHistoryHead();
document.addEventListener('click',e=>{if(armedBtn&&!armedBtn.contains(e.target))disarm()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')disarm()});
['clearHistory','clearGone'].forEach(id=>{const b=$('#'+id);if(!canHover)return;b.addEventListener('mouseenter',()=>{if(armedBtn===b)clearTimeout(armTimer)});b.addEventListener('mouseleave',()=>{if(armedBtn===b)startArmTimer()})});
['clearHistory','clearGone'].forEach(id=>$('#'+id).addEventListener('blur',()=>{if(armedBtn&&armedBtn.id===id)setTimeout(()=>{if(armedBtn&&document.activeElement!==armedBtn)disarm()},0)}));
renderHistory();

// 单文件上限由管理后台设置, 页脚与上传预检都以服务器当前值为准
let uploadLimit=null;
// 上限展示为整数 GB/MB (1 GB 而不是 1.00 GB)
const fmtLimit=n=>n%1024**3===0?n/1024**3+' GB':n%1024**2===0?n/1024**2+' MB':fmtSize(n);
cfgP.then(c=>{if(!c)return;setKey($('#e2eNoteText'),c.code_length===8?'index.e2eNote8':'index.e2eNoteLink');uploadLimit=c.max_upload_bytes||null;const el=document.querySelector('[data-i18n="index.footer"]');if(!el)return;const days=c.retention_days||30;if(uploadLimit)setKey(el,'index.footer',{days,size:fmtLimit(uploadLimit)});else setKey(el,'index.footerNoLimit',{days})}).catch(()=>{});

// ---- 粘贴: 焦点不在输入框时接收剪贴板内容 ----
// 文件 / 图片 (截图、复制的图片、在资源管理器或访达里复制的文件) 直接上传, 与拖放相同;
// 文字放进文字框并聚焦, 由用户确认后再生成分享 (避免误粘贴就生成公开链接)。
function isEditable(el){return !!el&&(el.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))}
// 截图等直接粘贴的图片没有像样的文件名 (Chrome 里叫 image.png), 按粘贴时间命名
const GENERIC_NAME=/^(image|blob|untitled)?(\.\w+)?$/i;
function pasteName(type){const d=new Date(),p=n=>String(n).padStart(2,'0');const ext=((type||'').split('/')[1]||'bin').replace('jpeg','jpg').replace(/[^a-z0-9].*$/i,'');return `paste-${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}.${ext}`}
function pastedFile(cd){
  const f=(cd.files&&cd.files[0])||[...(cd.items||[])].find(i=>i.kind==='file')?.getAsFile();
  if(!f)return null;
  return GENERIC_NAME.test(f.name||'')?new File([f],pasteName(f.type),{type:f.type,lastModified:Date.now()}):f;
}
function onPaste(e){
  if(!e.clipboardData)return;
  const cd=e.clipboardData,txt=cd.getData('text/plain'),file=pastedFile(cd);
  // 在输入框里粘贴文字: 交给输入框自己处理; 在首页的输入框里粘贴文件 / 图片则照常上传
  if(isEditable(e.target)&&!(e.target===paste&&file&&!(txt&&file.name.startsWith('paste-'))))return;
  // Word / Excel 等复制文字时会同时附带一张同内容的截图, 有文字时以文字为准; 有真实文件名的文件仍按文件上传
  const textWins=txt&&file&&file.name.startsWith('paste-');
  if(file&&!textWins){e.preventDefault();setMode('upload');uploadAll([file]);$('#progressWrap').scrollIntoView({block:'nearest',behavior:'smooth'});return}
  if(txt){e.preventDefault();setMode('upload');showCompose();paste.value=txt;syncOnceMsg();paste.focus();paste.scrollIntoView({block:'center',behavior:'smooth'})}
}
