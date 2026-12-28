I18N.add({
  en:{'index.pageTitle':'ShareWeb · File Station','tab.upload':'Upload','tab.download':'Download','index.textBtn':'Share text','index.redeemTitle':'Retrieve a share','index.redeemHint':'Enter code <b>0000</b> for instructions','index.redeemBtn':'Retrieve','index.historyTitle':'Local history','index.clear':'Clear all','index.clearGone':'Clear unavailable','index.clearMenu':'Clear history','index.footer':'Files are deleted automatically after {days} days. Max file size {size}.','index.footerNoLimit':'Files are deleted automatically after {days} days. No file size limit.','upload.tooLarge':'This file is larger than the {size} limit','upload.noSpace':'Not enough disk space on the server',
    'history.empty':'No records yet','history.untitled':'Shared content','history.when':'{t}','history.whenOnce':'<span class="hi-once">One-time</span>, {t}','history.whenGot':'Received, {t}','history.copyLink':'Copy link','history.kind':'{kind}, {size}','history.byYou':'Shared by you','history.received':'Received','history.until':'Until {d}','history.forever':'No expiry date','history.dl0':'No downloads yet','history.dl1':'1 download','history.dl':'{n} downloads','history.goneFile':'Gone after 1 download','history.goneText':'Gone after 1 view','history.showAll':'Show all {n}','history.text':'Text','history.deleted':'Deleted','history.expired':'Expired','history.goneTip':'This share is no longer available on the server','history.noneGone':'No unavailable entries','history.confirm':'Confirm','history.confirmAllTip':'Click again to remove all {n} entries from this browser\'s history (files on the server are not affected). Click elsewhere to cancel.','history.confirmGoneTip':'Click again to remove {n} deleted or expired entries. Click elsewhere to cancel.',
    'result.duplicate':'Already on the server','result.created':'Share created','result.tapToCopy':'Click the code to copy it','result.copySha':'SHA-256','result.shaCopied':'Copied ✓','result.new':'New share','result.clickToCopy':'Click to copy','result.copyFailed':'Copy failed, please copy manually','result.linkBlocked':'Your browser blocked copying. Select the link and copy it yourself:',
    'upload.resumePct':'Resuming upload {p}%','upload.retrying':'Connection lost, retrying in {s}s ({p}% uploaded)','upload.interrupted':'Upload interrupted at {p}%. Choose the same file again to continue from there','upload.checksum':'Checksum mismatch: the file changed during the upload. Please upload it again','upload.pct':'Uploading {p}%','upload.failed':'Upload failed: {msg}','net.error':'Network error','text.failed':'Failed to create the share',
    'redeem.need4':'Enter the 4, 6 or 8 character code','redeem.checking':'Checking the code…','redeem.cooldown':'Too many failed attempts. Try again after {t}','redeem.blacklisted':'Your IP has been blacklisted','redeem.wrong':'Wrong code. Failed attempts: {n}'},
  zh:{'index.pageTitle':'ShareWeb · 文件中转站','tab.upload':'上传','tab.download':'下载','index.textBtn':'分享文字','index.redeemTitle':'提取共享内容','index.redeemHint':'提取码 <b>0000</b> 获取使用方法','index.redeemBtn':'提取','index.historyTitle':'本地历史','index.clear':'清空','index.clearGone':'清除已失效','index.clearMenu':'清理历史','index.footer':'文件默认保留 {days} 天后自动清理，单文件上限 {size}','index.footerNoLimit':'文件默认保留 {days} 天后自动清理，单文件大小不限','upload.tooLarge':'文件超过单文件上限 {size}','upload.noSpace':'服务器磁盘空间不足',
    'history.empty':'暂无记录','history.untitled':'共享内容','history.when':'{t}','history.whenOnce':'<span class="hi-once">一次性</span>，{t}','history.whenGot':'已接收，{t}','history.copyLink':'复制链接','history.kind':'{kind}，{size}','history.byYou':'由你分享','history.received':'已接收','history.until':'{d}前有效','history.forever':'不会过期','history.dl0':'还没有人下载','history.dl1':'下载 1 次','history.dl':'下载 {n} 次','history.goneFile':'下载一次后销毁','history.goneText':'查看一次后销毁','history.showAll':'显示全部 {n} 条','history.text':'文字','history.deleted':'已删除','history.expired':'已过期','history.goneTip':'该分享已不在服务器上','history.noneGone':'没有已失效的记录','history.confirm':'确认','history.confirmAllTip':'再点一次删除本浏览器中的全部 {n} 条记录（不影响服务器上的文件），点击其他地方取消。','history.confirmGoneTip':'再点一次删除 {n} 条已删除或已过期的记录，点击其他地方取消。',
    'result.duplicate':'服务器已有相同文件','result.created':'分享已创建','result.tapToCopy':'点击提取码即可复制','result.copySha':'SHA-256','result.shaCopied':'已复制 ✓','result.new':'新建分享','result.clickToCopy':'点击复制','result.copyFailed':'复制失败，请手动复制','result.linkBlocked':'浏览器阻止了复制，请选中链接后自行复制：',
    'upload.resumePct':'断点续传 {p}%','upload.retrying':'网络中断，{s} 秒后重试（已上传 {p}%）','upload.interrupted':'上传中断（已上传 {p}%），重新选择同一个文件即可从断点继续','upload.checksum':'校验失败：文件在上传过程中被修改，请重新上传','upload.pct':'上传 {p}%','upload.failed':'上传失败：{msg}','net.error':'网络错误','text.failed':'生成失败',
    'redeem.need4':'请输入 4、6 或 8 位提取码','redeem.checking':'正在核对提取码…','redeem.cooldown':'提取失败次数过多，请于 {t} 后重试','redeem.blacklisted':'当前IP已被加入黑名单','redeem.wrong':'提取码错误，已失败 {n} 次'}
});
// Multi-file upload
I18N.add({
  en:{'index.pick':'Choose files',
    
    'upload.batchPrep':'Packing {n} files into one zip · {p}%','upload.batchThumbs':'Making previews {i}/{n}',
    'upload.batchTooLarge':'The selected files total more than the {size} limit',
    'upload.batchTooMany':'At most {n} files at once'},
  zh:{'index.pick':'选择文件',
    
    'upload.batchPrep':'正在把 {n} 个文件打包成 zip · {p}%','upload.batchThumbs':'正在生成预览图 {i}/{n}',
    'upload.batchTooLarge':'所选文件合计超过上限 {size}',
    'upload.batchTooMany':'一次最多选择 {n} 个文件'}
});
// Strings for the combined text-and-file input (touch devices can't drag and drop, so the hint doesn't mention it)
I18N.add({
  en:{'index.composePh':'Type or paste text, or drop files here','index.composePhTouch':'Type or paste text, or add files'},
  zh:{'index.composePh':'输入或粘贴文字，或把文件拖到这里','index.composePhTouch':'输入或粘贴文字，或添加文件'}
});
// End-to-end encryption
I18N.add({
  en:{'index.e2eNote8':'End-to-end encrypted. Only people with the link or code can open your files, not even us.',
    'index.e2eNoteLink':'End-to-end encrypted. Only people with the link or code can open your files.','index.e2eNoteMin':'End-to-end encrypted.','index.e2eHow':'How it works','upload.encrypting':'Encrypting in your browser {p}%','upload.e2eFailed':'Could not encrypt this file in your browser: {msg}',
    'result.e2e':'End-to-end encrypted','result.e2eShort':'Encrypted','result.noCode':'No code this time (it was just taken). Share the link instead.'},
  zh:{'index.e2eNote8':'端到端加密。只有持有链接或提取码的人能打开你的文件，我们也不能。',
    'index.e2eNoteLink':'端到端加密。只有持有链接或提取码的人能打开你的文件。','index.e2eNoteMin':'端到端加密。','index.e2eHow':'了解原理',
    'upload.encrypting':'正在浏览器里加密 {p}%','upload.e2eFailed':'无法在浏览器里加密这个文件：{msg}',
    'result.e2e':'端到端加密','result.e2eShort':'已加密','result.noCode':'这次没能分配提取码（刚好被占用），请分享链接。'}
});
// One-time share (deleted after one download)
I18N.add({
  en:{'once.chip':'One-time','once.note':'Self-destruct after first download','once.noteText':'Self-destruct after first view',
    
    
    'once.resultFileShort':'Self-destructs after the first download','once.resultTextShort':'Self-destructs after the first view',
    'history.once':'One-time'},
  zh:{'once.chip':'一次性','once.note':'首次下载后自毁','once.noteText':'首次查看后自毁',
    
    
    'once.resultFileShort':'首次下载后自毁','once.resultTextShort':'首次查看后自毁',
    'history.once':'一次性'}
});
const t=I18N.t,S=I18N.span,setKey=I18N.setKey;
const $=s=>document.querySelector(s);const input=$('#fileInput'),drop=$('#dropzone'),paste=$('#pasteArea'),textBtn=$('#textShareBtn'),onceBtn=$('#onceBtn');
// One-time switch: its state is captured when the upload starts (toggling during the upload doesn't affect this one)
const onceOn=()=>!!onceBtn&&onceBtn.getAttribute('aria-pressed')==='true';let curOnce=false;
// When switched on, an explanation stays beside the switch; on phones, where the row has no room, a bubble pops up above the switch instead and disappears after 2.5 seconds
const onceBar=onceBtn&&onceBtn.parentElement,onceMsg=$('#onceMsg'),onceBubble=$('#onceBubble');let bubbleT=0;
// With text in the box a text share is created, so the explanation becomes "self-destructs after first view"
const onceKey=()=>paste.value.trim()?'once.noteText':'once.note';
// The one button: "Choose files" (paperclip) while the box is empty, "Share text" (send icon) once there is text
function syncTextBtn(){const has=!!paste.value.trim();if(textBtn.classList.contains('has-text')===has&&$('#textBtnLabel').dataset.i18n)return;textBtn.classList.toggle('has-text',has);setKey($('#textBtnLabel'),has?'index.textBtn':'index.pick')}
syncTextBtn();addEventListener('pageshow',syncTextBtn);   // also when the browser restores typed text (Back)
function syncOnceMsg(){syncTextBtn();const k=onceKey();if(onceBubble.dataset.i18n===k)return;setKey(onceMsg,k==='once.note'?'once.resultFileShort':'once.resultTextShort');setKey(onceBubble,k);if(onceOn())fitOnceMsg()}
// From 640px the encryption note, the explanation and the buttons share one row. By available width: the explanation on one line with the note on one line too
// (the note without its last words if that is what it takes); else the explanation on two lines and the note on up to two; else a short note. The row keeps its height
const onceRow=matchMedia('(min-width:640px)');
function fitOnceMsg(){if(!onceBar)return;const note=$('#e2eNote'),box=note.parentElement,bar=onceBar.classList;box.style.minHeight='';bar.remove('tight','two');drop.classList.remove('note-mid','note-min');if(!onceOn()||!drop.offsetWidth)return;
  if(!onceRow.matches){bar.toggle('tight',!onceMsg.offsetWidth||onceMsg.scrollWidth>onceMsg.clientWidth+1);return}
  const lines=()=>Math.round(note.offsetHeight/parseFloat(getComputedStyle(note).lineHeight));
  bar.add('tight');const off=lines();box.style.minHeight=Math.max(38,note.getBoundingClientRect().height)+'px';bar.remove('tight');   // as it is with the switch off
  const fits=(two,cls,max)=>{bar.toggle('two',two);drop.classList.remove('note-mid','note-min');if(cls)drop.classList.add(cls);return lines()<=max};
  fits(false,'',1)||fits(false,'note-mid',1)||fits(true,'',2)||fits(true,'note-min',Math.max(2,off))||bar.add('tight')}
function showOnceBubble(){const bar=onceBar.getBoundingClientRect(),b=onceBtn.getBoundingClientRect(),c=b.left+b.width/2-bar.left;
  onceBubble.classList.add('show');const w=onceBubble.offsetWidth,left=Math.max(8,Math.min(c-w/2,bar.width-8-w));
  onceBubble.style.setProperty('--bubble-left',left+'px');onceBubble.style.setProperty('--arrow-left',(c-left)+'px');
  clearTimeout(bubbleT);bubbleT=setTimeout(()=>onceBubble.classList.remove('show'),2500)}
if(onceBtn){paste.addEventListener('input',syncOnceMsg);onceBtn.onclick=()=>{syncOnceMsg();const on=!onceOn();onceBtn.setAttribute('aria-pressed',on);onceBar.classList.toggle('once-on',on);
  fitOnceMsg();if(!on){onceBubble.classList.remove('show');return}if(onceBar.classList.contains('tight'))showOnceBubble()};
  const refit=()=>{if(onceOn())fitOnceMsg()};new ResizeObserver(refit).observe(drop);document.addEventListener('langchange',refit);document.fonts?.ready.then(refit)}   // the observer also fires on coming back from the Download tab
async function getHistory(){const db=await openDB();return new Promise((resolve,reject)=>{const r=db.transaction('items').objectStore('items').getAll();r.onsuccess=()=>resolve(r.result.sort((a,b)=>b.added_at.localeCompare(a.added_at)));r.onerror=()=>reject(r.error)})}
let historyGone=new Map(),historyCount=0;
function updateHistoryButtons(){const g=$('#clearGone');g.disabled=historyGone.size===0;if(g.dataset.armed)return;g.dataset.i18nTitle=historyGone.size?'':'history.noneGone';g.title=historyGone.size?'':t('history.noneGone');$('#clearHistory').disabled=historyCount===0;$('#clearMenuBtn').disabled=historyCount===0}
const historyBox=$('#history');
// canHover: a real mouse; on touch screens :hover sticks after a tap
const canHover=matchMedia('(hover: hover) and (pointer: fine)').matches;
addEventListener('resize',()=>fitResult());document.addEventListener('langchange',()=>{untilTip();fitResult()});document.fonts?.ready.then(()=>fitResult());
// Each code digit sits in an equal-width box (the code font's digits vary in width, e.g. 1 is narrower than 8), so every 4-character code box is the same width
const codeDigits=c=>String(c||'').split('').map(d=>`<span>${esc(d)}</span>`).join('');
const LINK_ICON='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="i-link" d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/><path class="i-ok" d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
// Local history links carry the key after # (end-to-end encrypted shares can't be opened without it)
const historyHref=x=>x.url&&x.url.startsWith(location.origin+'/share/')?x.url.slice(location.origin.length):`/share/${encodeURIComponent(x.token||'')}`;
const histAll=$('#histAll'),HIST_FIRST=10;
histAll.onclick=()=>{historyBox.classList.add('all');histAll.classList.add('hidden')};
const thumbHtml=u=>`<img class="hi-thumb" src="${esc(u)}" alt="">`;
// The wide layout has two more columns: when / by whom, and until when / how many downloads (filled in by markHistoryStatus)
const twoLines=(a,b)=>`<span>${a}</span><span>${b}</span>`;
const historyRow=token=>document.querySelector(`#history > .history-item[data-token="${CSS.escape(token)}"]`);
// What depends on the number of entries: the buttons, "Show all", and the line shown when there are none
function setHistoryCount(n){historyCount=n;updateHistoryButtons();histAll.classList.toggle('hidden',n<=HIST_FIRST||historyBox.classList.contains('all'));setKey(histAll,'history.showAll',{n});
  if(!n)historyBox.innerHTML=`<p class="muted">${S('history.empty')}</p>`}
async function renderHistory(){const items=await getHistory();endSweep();historyGone=new Map();setHistoryCount(items.length);if(!items.length)return;historyBox.innerHTML=items.map(x=>{
  // One row per entry: type icon, name (opens the share page) with the time below, then the code and a copy-link button. Received entries say so.
  // Entries retrieved with older versions didn't store the code; don't show it until markHistoryStatus fills it in from the server
  const text=x.type==='text',raw=x.name||x.filename||'',name=raw?esc(raw):S('history.untitled');
  const url=x.url||`${location.origin}/share/${encodeURIComponent(x.token||'')}`;
  const when=I18N[x.role==='sender'&&x.once?'htmlSpan':'span'](x.role!=='sender'?'history.whenGot':x.once?'history.whenOnce':'history.when',{t:{ago:x.added_at}});
  const kind=text?'text':fileKind(raw),kindSize=S('history.kind',{kind:{key:'kind.'+kind},size:fmtSize(x.size||0)});
  const tip=`${raw}\n${text?'':fmtSize(x.size)+', '}${I18N.date(x.added_at)}`;
  return `<div class="history-item" data-token="${esc(x.token||'')}">${fileIcon(kind)}${x.thumb&&kind==='image'?thumbHtml(x.thumb):''}<div class="hi-row"><div class="hi-main"><a class="history-link history-name" title="${esc(tip)}" href="${esc(historyHref(x))}">${name}</a><span class="hi-sub"><span class="history-status"></span><span class="copy-hint" role="status"></span><span class="history-meta">${when}</span><span class="hi-kind">${kindSize}</span></span></div><div class="hi-cell">${twoLines(S('history.when',{t:{ago:x.added_at}}),S(x.role==='sender'?'history.byYou':'history.received'))}</div><div class="hi-cell hi-life"></div><div class="history-code${x.code?'':' hidden'}"><button type="button" class="copy-box history-code-box" data-len="${String(x.code||'').length}" data-copy="${esc(x.code||'')}" data-i18n-title="result.clickToCopy" title="${esc(t('result.clickToCopy'))}">${codeDigits(x.code)}</button></div><button type="button" class="hi-link" data-copy="${esc(url)}" data-i18n-title="history.copyLink" data-i18n-aria="history.copyLink" title="${esc(t('history.copyLink'))}" aria-label="${esc(t('history.copyLink'))}">${LINK_ICON}<span class="hi-lbl">${S('history.copyLink')}</span><span class="hi-lbl hi-ok">${S('common.copied')}</span></button></div></div>`;
}).join('');historyBox.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copyWithFeedback(b));markHistoryStatus(items)}
// Clearing entries: their rows slide out to the left one after another while the rest of the list closes up. The leaving rows are moved to a layer of their own,
// so the others take their new places at once and only glide there. Nothing is redrawn, so the remaining rows keep what the server told about them.
let sweep=[];   // the animations while it runs
function endSweep(){sweep.forEach(a=>a.cancel());sweep=[];historyBox.querySelector('.hist-leaving')?.remove();historyBox.classList.remove('sweeping')}
function removeHistoryRows(leaving){
  endSweep();
  const box=historyBox,card=box.parentElement,move=!reducedMotion(),rect=e=>e.getBoundingClientRect(),visible=r=>r&&r.height>0&&r.bottom>0&&r.top<innerHeight;
  const top=rect(box).top,height=box.offsetHeight+histAll.offsetHeight,rows=[...box.querySelectorAll('.history-item')],before=new Map(rows.map(r=>[r,rect(r)]));
  if(move){card.style.height=card.offsetHeight+'px';box.classList.add('sweeping')}   // until the animation runs, the page keeps its height, so the browser doesn't scroll
  leaving.forEach(r=>{r.remove();historyGone.delete(r.dataset.token)});setHistoryCount(rows.length-leaving.length);
  if(!move)return;
  const out=leaving.filter(r=>visible(before.get(r))),step=Math.min(45,240/out.length),delay=150+step*Math.max(0,out.length-1)*.8;
  const glide={duration:440,delay,easing:'cubic-bezier(.32,.72,0,1)',fill:'backwards'},to=box.offsetHeight;
  const from=Math.max(to,Math.min(height-histAll.offsetHeight,innerHeight-top+40));   // a list longer than the window only closes from the window's edge
  for(const [r,now,old] of [...box.children].map(r=>[r,rect(r),before.get(r)])){
    if(!visible(now)&&!visible(old))continue;
    if(old?.height)sweep.push(r.animate({transform:[`translateY(${old.top-now.top}px)`,'none']},glide));
    else sweep.push(r.animate({opacity:[0,1]},{...glide,delay:delay+80,duration:360}));   // wasn't shown before
  }
  const layer=document.createElement('div');layer.className='hist-leaving';layer.inert=true;
  out.forEach((r,i)=>{const old=before.get(r);Object.assign(r.style,{top:old.top-top+'px',height:old.height+'px'});layer.append(r);
    sweep.push(r.animate({opacity:[1,0],transform:['none','translateX(-56px)']},{duration:260,delay:i*step,easing:'cubic-bezier(.4,0,.6,1)',fill:'both'}))});
  box.append(layer);
  const close=box.animate({height:[from+'px',to+'px']},glide);close.onfinish=endSweep;sweep.push(close);card.style.height='';   // the last one to end
}
// Local history only lives in this browser and isn't affected when the server deletes files; ask the server and mark deleted/expired entries (if the query fails, leave them as they are).
// Older (retrieved) entries didn't store the code: show the one the server returns and write it back to local history, so it's there next time
function fillHistoryCodes(items,codes){
  const fill=items.filter(x=>!x.code&&codes[x.token]);if(!fill.length)return;
  fill.forEach(x=>{x.code=codes[x.token];const el=historyRow(x.token)?.querySelector('.history-code');if(!el)return;const b=el.querySelector('[data-copy]');b.dataset.copy=x.code;b.innerHTML=codeDigits(x.code);el.classList.remove('hidden')});
  openDB().then(db=>txDone(db,tx=>{const st=tx.objectStore('items');fill.forEach(x=>st.put(x))})).catch(()=>{});
}
// One entry's state from the server. Gone: greyed out, with a badge. Otherwise (wide layout) until when and how many downloads
function markHistoryRow(x,state,i){
  const row=x.token&&historyRow(x.token);if(!row)return;const life=row.querySelector('.hi-life');
  if(state==='deleted'||state==='expired'){
    const tag=`<span class="tag ${state==='deleted'?'gone':'warn'}">${S('history.'+state)}</span>`,key=x.key||x.token;
    historyGone.set(x.token,key);row.classList.add('gone');row.dataset.i18nTitle='history.goneTip';row.title=t('history.goneTip');
    row.querySelector('.history-status').innerHTML=tag;life.innerHTML=`<span>${tag}</span>`;
    if(x.thumb){row.querySelector('.hi-thumb')?.remove();setHistoryThumb(key,null)}   // the preview of a picture that's gone is removed from this browser too
  }else if(i?.once)life.innerHTML=twoLines(`<span class="hi-once">${S('history.once')}</span>`,S(x.type==='text'?'history.goneText':'history.goneFile'));
  else if(i)life.innerHTML=twoLines(i.until?S('history.until',{d:{day:i.until}}):S('history.forever'),x.type==='text'?'':S(i.downloads>1?'history.dl':'history.dl'+i.downloads,{n:i.downloads}));
}
async function markHistoryStatus(items){
  const tokens=items.map(x=>x.token).filter(Boolean).slice(0,200);if(!tokens.length)return;
  try{
    const r=await fetch('/api/share-status',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tokens})});if(!r.ok)return;
    const {status,codes={},info={}}=await r.json();fillHistoryCodes(items,codes);items.forEach(x=>markHistoryRow(x,status[x.token],info[x.token]));updateHistoryButtons();
  }catch(e){}
}
let lastResult=null;
// The share result appears where the upload box was (same cell, see app.css .compose-stage): the upload box fades out, the result fades in; "New share" switches back to the upload box
const stage=$('#composeStage'),CHECK_SVG='<svg class="rp-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6"/></svg>';
function showCompose(focus){if(!stage.classList.contains('show-result'))return;stage.classList.remove('show-result');stage.style.minHeight='';if(focus){paste.focus({preventScroll:true});paste.select()}}
function renderResult(){if(!lastResult)return;const {data,duplicate}=lastResult;const r=$('#result');
  const digits=String(data.code||'').split('').map((d,i)=>`<span class="cbox" style="--i:${i}">${esc(d)}</span>`).join('');
  // On top only the title and what was shared; encryption, expiry (or one-time) and the checksum share one quiet line at the bottom. Hovering shows the full wording
  const name=data.type==='text'?S('history.text'):esc(data.filename),k=data.type==='text'?'once.resultTextShort':'once.resultFileShort';
  const facts=(data.e2e?`<span class="rp-e2e" data-i18n-title="result.e2e" title="${esc(t('result.e2e'))}">${LOCK_ICON}${S('result.e2eShort')}</span>`:'')+
    (data.one_time?`<span class="rp-once" data-i18n-title="${k}" title="${esc(t(k))}">${ONCE_ICON}${S('once.chip')}</span>`:`<span id="rpUntil">${CLOCK_ICON}${data.expires_at?S('history.until',{d:{day:data.expires_at}}):S('history.forever')}</span>`);
  r.innerHTML=`<div class="rp-head"><h2 class="rp-title">${CHECK_SVG}${S(duplicate?'result.duplicate':'result.created')}</h2><div class="rp-name" title="${esc(data.filename||'')}"><b>${name}</b><span>${fmtSize(data.size)}</span></div></div>`+
    // Without a code there is nothing to click, so no hint either
    `<div class="copy-block rp-copy">`+(data.code?`<button type="button" class="copy-code-group" data-len="${String(data.code).length}" data-copy="${esc(data.code)}" aria-label="${esc(data.code)}">${digits}</button><p class="copy-hint rp-hint" data-i18n="result.tapToCopy">${esc(t('result.tapToCopy'))}</p>`:`<p class="meta">${S('result.noCode')}</p>`)+`</div>`+
    // "Copy link" and "Copied" lie on top of each other, so the button keeps its size
    `<div class="rp-row"><button type="button" class="primary rp-link" id="rpLink" title="${esc(data.url)}" data-copy="${esc(data.url)}"><span class="rl-copy">${LINK_ICON}${S('history.copyLink')}</span><span class="rl-ok">${S('common.copied')}</span></button>`+
    `<button type="button" class="rp-new" id="rpNew" data-i18n="result.new">${esc(t('result.new'))}</button></div>`+
    `<div class="rp-foot">${facts}<button type="button" class="rp-sha" id="rpSha" title="${esc(data.sha256)}"><svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg><span data-i18n="result.copySha">${esc(t('result.copySha'))}</span></button></div>`;untilTip();
  r.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copyWithFeedback(b));
  // The link itself isn't on the page; if the browser won't let us copy it, show it in full so it can be copied by hand
  $('#rpLink').onclick=async()=>{if(await copyWithFeedback($('#rpLink'))||$('#rpUrl'))return;r.querySelector('.rp-row').insertAdjacentHTML('afterend',`<div class="rp-url" id="rpUrl"><p>${S('result.linkBlocked')}</p><div>${esc(data.url)}</div></div>`);fitResult()};
  const sha=$('#rpSha'),shaL=sha.querySelector('span');sha.onclick=async()=>{const ok=await copy(data.sha256||'');setKey(shaL,ok?'result.shaCopied':'result.copyFailed');sha.classList.toggle('copied',ok);clearTimeout(sha._t);sha._t=setTimeout(()=>{setKey(shaL,'result.copySha');sha.classList.remove('copied')},2000)};
  $('#rpNew').onclick=()=>showCompose(true);fitResult()}
// The exact time, in the page's language
function untilTip(){const e=$('#rpUntil'),d=lastResult?.data.expires_at;if(e&&d)e.title=I18N.date(d)}
// The result is as tall as the upload box: if it doesn't fit, first shrink the digits (c1), then drop the hint line (c2), and only then make the cell taller
function fitResult(){const r=$('#result');if(fitResult.busy||!stage.classList.contains('show-result'))return;fitResult.busy=true;try{
  r.classList.remove('c1','c2');stage.style.minHeight='';
  // Use the layout height (not scrollHeight: it comes out too small while the digits' pop-in animation is scaling)
  const need=()=>{const cs=getComputedStyle(r),k=[...r.children];return k.reduce((a,e)=>a+e.offsetHeight,0)+(parseFloat(cs.rowGap)||0)*(k.length-1)+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom)};
  const over=()=>need()>r.clientHeight+1;
  if(over())r.classList.add('c1');if(over())r.classList.add('c2');
  if(over())stage.style.minHeight=Math.ceil(need())+'px';}finally{fitResult.busy=false}}
// Shared feedback for click-to-copy (returns whether it worked): the element's border turns green and its hint (right after it, or in its block's heading row) becomes "Copied ✓", reverting after 2 seconds.
// Only one "Copied" state at a time: clicking another reverts the previous one immediately (with the 0.2s colour transition), without waiting for its timeout.
let lastCopied=null;
function resetCopied(b){if(!b)return;clearTimeout(b._t);if(b._hint){if(b._hint._key)setKey(b._hint,b._hint._key);else{delete b._hint.dataset.i18n;b._hint.textContent=''}b._hint.classList.remove('done','fail')}b.classList.remove('copied');if(lastCopied===b)lastCopied=null}
async function copyWithFeedback(b){if(lastCopied&&lastCopied!==b)resetCopied(lastCopied);lastCopied=b;const ok=await copy(b.dataset.copy);const n=b.nextElementSibling;const hint=n&&n.classList.contains('copy-hint')?n:(b.closest('.copy-block,.history-item')?.querySelector('.copy-hint')||null);b._hint=hint;if(hint&&!('_key' in hint))hint._key=hint.dataset.i18n;   // history rows have no hint text of their own
  if(lastCopied!==b)return ok;if(hint){setKey(hint,ok?'common.copied':'result.copyFailed');hint.classList.toggle('done',ok);hint.classList.toggle('fail',!ok)}b.classList.toggle('copied',ok);clearTimeout(b._t);b._t=setTimeout(()=>resetCopied(b),2000);return ok}
// A picture just shared gets a small preview in the local history (never for one-time shares)
async function keepThumb(token,file){if(fileKind(file.name,file.type)!=='image')return;const u=await makeThumb(file);if(!u)return;await setHistoryThumb(token,u);
  const ic=historyRow(token)?.querySelector(':scope > .ficon');if(ic&&!ic.parentElement.querySelector('.hi-thumb'))ic.insertAdjacentHTML('afterend',thumbHtml(u))}
async function showResult(data,{duplicate=false}={}){lastResult={data,duplicate};renderResult();$('#progressWrap').classList.add('hidden');const r=$('#result');r.classList.remove('pop');void r.offsetWidth;r.classList.add('pop');clearTimeout(r._pop);r._pop=setTimeout(()=>r.classList.remove('pop'),1200);stage.classList.add('show-result');fitResult();await addHistory({token:data.token,name:data.filename,type:data.type||'file',size:data.size,role:'sender',code:data.code,url:data.url,once:!!data.one_time});await renderHistory()}
function setProgress(p,key,args){$('#progressBar').style.width=p+'%';setKey($('#progressText'),key,{p:Math.floor(p),...args})}
let uploadSeq=0;
// ---- End-to-end encryption (see e2e.js) ----
// Files are encrypted here before upload, so the server only receives ciphertext; the content key goes after # in the link, the code is generated here at random, and the server only gets its lookup id.
const cfgP=fetch('/api/config').then(r=>r.json()).catch(()=>null);
async function siteCfg(){const c=await cfgP;if(!c||!c.code_salt)throw new Error(t('net.error'));return c}
// The sender's content key and code are stored on this device: after an interrupted upload, choosing the same file again must encrypt it with the same key to the same ciphertext for resuming to work
const e2eKey=f=>`shareweb.e2e.${f.size}.${f.lastModified}.${f.name}`;
// Multi-file: recognise "the same set of files" by the number of files and each one's size, modification time and name
const e2eBatchKey=fs=>'shareweb.e2e.batch.'+fs.map(f=>`${f.size}.${f.lastModified}.${f.name}`).join('|').slice(0,1500);
function loadSecret(key){try{const v=JSON.parse(lsGet(key)||'null');if(v&&v.ck&&v.code)return {ck:E2E.unb64(v.ck),code:v.code}}catch(e){}return null}
const saveSecret=(key,x)=>lsSet(key,JSON.stringify({ck:E2E.b64(x.ck),code:x.code}));
// One encryption pass computes the ciphertext's SHA-256 (the server uses it to verify and resume) and the plaintext's SHA-256 (put into the encrypted file details for the recipient to check)
// o: for multi-file shares { skey: key under which the content key is stored, name, type, extra: list etc. written into the file details, thumbs: thumbnail bundle }
async function prepE2E(file,seq,o={}){
  const skey=o.skey||e2eKey(file),c=await siteCfg();let x=loadSecret(skey);
  if(!x||x.code.length!==c.code_length){x={ck:(x&&x.ck)||E2E.newKey(),code:E2E.randomCode(c.code_length)};saveSecret(skey,x)}
  const k=await E2E.keys(x.ck),L=E2E.layout(file.size),hp=new SHA256(),hc=new SHA256();let done=0;
  await E2E.eachRecord(k,file,L,async(p,rec)=>{if(seq!==uploadSeq)throw new Error('cancelled');hp.update(p);hc.update(rec);done+=p.length;setProgress(file.size?done/file.size*100:100,'upload.encrypting')});
  const plainSha=hp.digest(),name=o.name||file.name||'download.bin',info={name,type:o.type||file.type||'',size:file.size,sha256:plainSha,...await o.extra};
  // The thumbnail bundle is encrypted with another key derived from CK (no overlap with the file's own records)
  let thumbs=null;
  if(o.thumbs){thumbs=E2E.b64(await E2E.sealBytes(await E2E.keys(await E2E.subKey(x.ck,'thumbs')),o.thumbs));info.thumbs_size=o.thumbs.length}
  return {...x,k,L,skey,name,plainSha,thumbs,cipherSha:hc.digest(),meta:await E2E.sealMeta(k,info)};
}
// Code -> lookup id and wrapped content key (Argon2id, about half a second)
async function codeFields(x){const c=await siteCfg(),d=await E2E.deriveCode(x.code,c.code_salt);return {lookup:d.lookup,wrap:await E2E.wrapKey(x.ck,d.key),code_len:x.code.length}}
// The share info from the server only has the ciphertext's size and hash; add what only this side knows: the code, file name, plaintext size and SHA-256, and the link with the key
function e2eResult(data,x,name,size){data.code=data.code_ok?x.code:null;data.filename=name;data.size=size;data.sha256=x.plainSha;data.url+=E2E.fragment(x.ck,data.code);return data}
// A picture's size and a 24-pixel version of it: the share page shows that, blurred, while the picture itself is loading. Both go into the encrypted file details,
// so the server can't see them. Not for one-time shares (the details can be read without using the share up), nor for pictures this browser can't open
async function picturePreview(file){
  if(fileKind(file.name,file.type)!=='image')return null;
  try{
    const im=await createImageBitmap(file),{width:w,height:h}=im,k=Math.min(1,24/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));
    const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);im.close();return {pic:{w,h,src:c.toDataURL('image/webp',.6)}};
  }catch(e){return null}
}
async function upload(file){if(!file)return;const seq=++uploadSeq;showCompose();$('#progressWrap').classList.remove('hidden');if(uploadLimit&&file.size>uploadLimit){setProgress(0,'upload.tooLarge',{size:fmtLimit(uploadLimit)});return}setProgress(0,'upload.encrypting');let x;
  // Stop encrypting this one when other files were chosen (throwing in the callback aborts it)
  try{x=await prepE2E(file,seq,{extra:curOnce?null:picturePreview(file)})}catch(e){if(seq===uploadSeq)setProgress(0,'upload.e2eFailed',{msg:e.message||String(e)});return}
  if(seq===uploadSeq)uploadResumable(file,x,seq)}
// Text shares: encrypted here too
async function shareText(text,once){
  const c=await siteCfg(),ck=E2E.newKey(),k=await E2E.keys(ck),plain=new TextEncoder().encode(text),plainSha=new SHA256().update(plain).digest();
  const body={text:E2E.b64(await E2E.sealBytes(k,plain)),one_time:once,e2e:{meta:await E2E.sealMeta(k,{size:plain.length,sha256:plainSha})}};
  for(let i=0;i<5;i++){
    const x={ck,code:E2E.randomCode(c.code_length),plainSha};Object.assign(body.e2e,await codeFields(x));
    const res=await fetch('/api/text',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const data=await res.json().catch(()=>({}));
    if(res.status===409)continue;  // The random code collided with another share; pick another
    if(!res.ok)throw new Error(data.detail||t('text.failed'));
    data.type='text';return e2eResult(data,x,null,plain.length);
  }
  throw new Error(t('text.failed'));
}
function uploadFailed(status,msg){if(status===413)setKey($('#progressText'),'upload.tooLarge',{size:uploadLimit?fmtLimit(uploadLimit):'?'});else if(status===507)setKey($('#progressText'),'upload.noSpace');else if(status===422)setKey($('#progressText'),'upload.checksum');else setKey($('#progressText'),'upload.failed',{msg:msg||status})}

// ---- Multi-file upload: the server zips the whole batch into one zip ----
// One file uses the original single-file flow; with several, each file still uploads resumably (one by one), and once all are in the server zips them.
function uploadAll(files){const list=[...(files||[])];if(!list.length)return;curOnce=onceOn();if(list.length===1){upload(list[0]);return}uploadBatch(list)}
const MAX_BATCH=50;  // Keep in sync with MAX_FILES in app/batches.py
// The "(N files)" part of the zip name is built in the current page language (the name is stored and used for the download, not translated when shown)
const zipLang=()=>(document.documentElement.lang||'en').toLowerCase().startsWith('zh')?'zh':'en';
// Multi-file: packed into one zip here (no compression) with thumbnails, then encrypted and uploaded like a single file (see e2e-zip.js)
async function uploadBatch(files){
  const seq=++uploadSeq;
  showCompose();$('#progressWrap').classList.remove('hidden');
  if(files.length>MAX_BATCH){setProgress(0,'upload.batchTooMany',{n:MAX_BATCH});return}
  const total=files.reduce((a,f)=>a+f.size,0);
  if(uploadLimit&&total>uploadLimit){setProgress(0,'upload.batchTooLarge',{size:fmtLimit(uploadLimit)});return}
  const cancelled=()=>seq!==uploadSeq;
  let x;
  try{
    // 1) CRC-32 of each file (needed in the zip headers)
    const crcs=[];let read=0;
    for(const f of files){
      crcs.push(await E2EZIP.crc32(f,n=>{if(cancelled())throw new Error('cancelled');setProgress(total?(read+n)/total*100:100,'upload.batchPrep',{n:files.length,p:Math.floor(total?(read+n)/total*100:100)})}));
      read+=f.size;
    }
    const z=E2EZIP.build(files,crcs);
    if(uploadLimit&&z.size>uploadLimit){setProgress(0,'upload.batchTooLarge',{size:fmtLimit(uploadLimit)});return}
    // 2) Thumbnails / previews
    const pack=await E2EZIP.thumbs(files,z.entries,i=>{if(cancelled())throw new Error('cancelled');setProgress((i+1)/files.length*100,'upload.batchThumbs',{i:i+1,n:files.length})});
    // 3) One encryption pass (for the hashes), then a resumable upload
    const bundle=z.entries.map(e=>({name:e.name,size:e.size,type:e.type,off:e.off,view:e.view||null,...(e.thumb?{thumb:e.thumb}:{}),...(e.preview?{preview:e.preview}:{})}));
    x=await prepE2E(z.blob,seq,{skey:e2eBatchKey(files),name:E2EZIP.zipName(files,zipLang()==='zh'),type:'application/zip',extra:{bundle},thumbs:pack});
    x.blob=z.blob;
  }catch(e){if(!cancelled())setProgress(0,'upload.e2eFailed',{msg:e.message||String(e)});return}
  if(!cancelled())uploadResumable(x.blob,x,seq);
}

// ---- Resumable upload ----
// First create (or find) an upload session on the server with the SHA-256 and size, then send 8 MB chunks from start to end. Network drops are retried automatically,
// stopping only after repeated failures; choosing the same file again later continues from what the server has if hash and size match (sessions are kept for 24 hours).
// The session id is stored in localStorage on this device; once complete, the server checks the SHA-256 again.
const CHUNK=8*1024*1024,MAX_RETRY=8;
const resumeKey=(sha,size)=>`shareweb.upload.${sha}.${size}`;
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function initUpload(x,fields,uploadId){const res=await fetch('/api/upload/init',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sha256:x.cipherSha,size:x.L.total,filename:'',content_type:null,upload_id:uploadId,one_time:curOnce,e2e:{meta:x.meta,...(x.thumbs?{thumbs:x.thumbs}:{}),...fields}})});return {status:res.status,data:await res.json().catch(()=>({}))}}
function putChunk(id,offset,blob,onProgress){return new Promise((resolve,reject)=>{const xhr=new XMLHttpRequest();xhr.open('PUT',`/api/upload/${id}?offset=${offset}${curOnce?'&one_time=1':''}`);xhr.upload.onprogress=e=>onProgress(e.loaded);xhr.onload=()=>{let data={};try{data=JSON.parse(xhr.responseText)}catch(e){}resolve({status:xhr.status,data})};xhr.onerror=()=>reject(new Error('network'));xhr.send(blob)})}
// x: result of prepE2E; what's uploaded is ciphertext (encrypted per chunk on the fly; chunk boundaries needn't align with encryption records)
async function uploadResumable(file,x,seq){
  const size=x.L.total,key=resumeKey(x.cipherSha,size),pct=n=>size?n/size*100:100;
  let id=null,offset=0,retries=0,renewed=false,label='upload.pct',r,fields=null,retakes=0;
  for(;;){
    if(seq!==uploadSeq)return;  // Another file's upload has started: drop this one; it can still be resumed later
    try{
      if(!id){
        fields=fields||await codeFields(x);
        r=await initUpload(x,fields,lsGet(key));
        // The random code collided with another share: pick another (the content key and ciphertext stay the same)
        if(r.status===409&&++retakes<5){x.code=E2E.randomCode((await siteCfg()).code_length);saveSecret(x.skey,x);fields=null;continue}
        if(r.status===200){id=r.data.upload_id;offset=r.data.offset;lsSet(key,id);if(offset)label='upload.resumePct';setProgress(pct(offset),label);continue}
      }else{
        r=await putChunk(id,offset,await E2E.cipherSlice(x.k,file,x.L,offset,CHUNK),n=>{if(seq===uploadSeq)setProgress(pct(offset+n),label)});
        if(r.status===200){retries=0;if(!r.data.done){offset=r.data.offset;continue}lsSet(key,null);lsSet(x.skey,null);setProgress(100,label);r.data.type='file';await showResult(e2eResult(r.data,x,x.name,file.size));if(!r.data.one_time)keepThumb(r.data.token,file);return}
        if(r.status===409){offset=r.data.offset;continue}  // The server's received position differs from ours (the previous chunk actually arrived before the retry)
        // The session expired and was cleaned up, or the upload actually finished but the response was lost: create it again (if finished, the server returns that file directly)
        if(r.status===404&&!renewed){renewed=true;id=null;lsSet(key,null);continue}
      }
      if(r.status>=500&&r.status!==507)throw new Error(r.status);  // Temporary failures such as a server restart are treated like a network drop
    }catch(e){
      if(++retries>MAX_RETRY){setProgress(pct(offset),'upload.interrupted');return}
      const s=Math.min(2**retries,30);setProgress(pct(offset),'upload.retrying',{s});await sleep(s*1000);continue
    }
    if(r.status===422)lsSet(key,null);
    uploadFailed(r.status,r.data.detail);return
  }
}

// ---- Retrieve: codes are letters and digits, 4 / 6 / 8 characters (case-insensitive; O counts as 0, I / L as 1) ----
// The box count follows code_input_len from the server (the length of new codes, or a longer older code still valid); "Retrieve" also works with the first 4 or 6 boxes filled.
// The code itself is never sent to the server: the lookup id is computed here with Argon2id first, and for end-to-end encrypted shares the code then unwraps the content key, which is put after # in the link that's opened.
const codeBox=$('#codeInputs');let codeInputs=[],lastBox=0,codeMax=8;
const CODE_CHAR=/^[0-9A-HJKMNP-TV-Z]$/;
const normChar=ch=>E2E.normalizeCode(ch).slice(-1);
// The boxes grow with input: 4 when empty, 6 when typing the 5th character, 8 at the 7th (only valid lengths appear);
// the maximum is the longest code still valid on the server (code_input_len). Deleting back shrinks the boxes again.
const stepLen=n=>Math.min(codeMax,n<=4?4:n<=6?6:8);
function setBoxes(n){
  n=Math.max(4,Math.min(codeMax,n));
  while(codeInputs.length<n){
    const i=codeInputs.length,el=document.createElement('input');
    el.maxLength=1;el.autocapitalize='characters';el.autocomplete=i?'off':'one-time-code';el.spellcheck=false;el.inputMode='text';el.setAttribute('aria-label',String(i+1));
    if(i>=4)el.classList.add('grow');   // Newly added boxes fade in
    codeBox.append(el);codeInputs.push(el);bindCodeBox(el);
  }
  const lost=codeInputs.length>n&&codeInputs.slice(n).includes(document.activeElement);
  while(codeInputs.length>n)codeInputs.pop().remove();
  codeBox.dataset.len=n;lastBox=n-1;
  if(lost)focusBox(lastBox);
}
// Remove extra boxes when deleting back to the first few characters
function shrinkBoxes(){let f=0;codeInputs.forEach((el,i)=>{if(el.value)f=i+1});if(stepLen(f)<codeInputs.length)setBoxes(stepLen(f))}
function focusBox(i,opt){const el=codeInputs[i];if(el){el.focus(opt);el.select()}}
function fillCode(str){const c=E2E.normalizeCode(str).split('').filter(ch=>CODE_CHAR.test(ch)).slice(0,codeMax);setBoxes(stepLen(c.length));codeInputs.forEach((el,j)=>el.value=c[j]||'');return c.length}
// Typing a character: when continuing to type in the last box (rather than clicking back into it to edit), add two boxes first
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
  // Clicking or tabbing into any box selects its character, so typing replaces it and moves to the next box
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
  // Phone keyboards often don't report the key (keydown says Unidentified), so use the input event: keep only the character just typed
  let before='';
  el.addEventListener('beforeinput',()=>{before=el.value});
  el.addEventListener('input',e=>{
    if((e.inputType||'').startsWith('delete')){el.value='';shrinkBoxes();return}
    const typed=e.data||el.value;
    if(typed&&typed.length>1){const n=fillCode(typed);focusBox(Math.min(n,lastBox));return}   // The keyboard delivered a whole string at once (autofill)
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
  // Take the part filled continuously from the first box
  let code='';for(const el of codeInputs){if(!el.value)break;code+=el.value}
  if(![4,6,8].includes(code.length)||!E2E.validCode(code)){setKey(msg,'redeem.need4');return}
  if(code==='0000'){location.href='/special';return}
  msg.classList.add('pending');setKey(msg,'redeem.checking');btn.disabled=true;
  let leaving=false;   // Share found, navigating: keep "Checking the code" and don't turn red before leaving
  try{
    const c=await siteCfg(),d=await E2E.deriveCode(code,c.code_salt);
    const r=await fetch('/api/redeem',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({lookup:d.lookup})});const j=await r.json().catch(()=>({}));
    if(r.status===429){setKey(msg,'redeem.cooldown',{t:{date:j.cooldown_until}});return}
    if(r.status===403){setKey(msg,'redeem.blacklisted');return}
    if(!r.ok){setKey(msg,'redeem.wrong',{n:j.fail_count||1});return}
    leaving=true;
    if(j.e2e&&j.wrap){const ck=await E2E.unwrapKey(j.wrap,d.key);location.href=j.url+E2E.fragment(ck,code);return}
    location.href=j.url;
  }catch(e){leaving=false;setKey(msg,'net.error')}
  finally{btn.disabled=false;if(!leaving)msg.classList.remove('pending')}
}
// Clear "Checking the code" when coming back with Back (the page restored from cache)
addEventListener('pageshow',e=>{if(e.persisted){const m=$('#redeemMsg');m.classList.remove('pending');m.textContent='';$('#redeemBtn').disabled=false}});
$('#redeemBtn').onclick=redeemCode;

// ---- Upload / download switch (remembers which was used last) ----
const modeTabs=[...document.querySelectorAll('#modeSwitch [role=tab]')];
function setMode(mode,{focus=false,scroll=true}={}){
  const stg=$('.mode-stage');
  if(stg.dataset.mode&&stg.dataset.mode!==mode){stg.classList.add('switching');clearTimeout(setMode.t);setMode.t=setTimeout(()=>stg.classList.remove('switching'),500)}
  for(const el of [$('#modeSwitch'),stg,$('#mainCard')])el.dataset.mode=mode;
  modeTabs.forEach(b=>{const on=b.dataset.mode===mode;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
  $('#panelUpload').inert=mode!=='upload';$('#panelDownload').inert=mode!=='download';
  lsSet('shareweb.mode',mode);
  // When switching to download (or opening the page on it), put the cursor in the first empty box (desktop only; popping up the keyboard on phones is more annoying than helpful)
  if(focus&&mode==='download'&&canHover)focusBox(Math.max(0,codeInputs.findIndex(x=>!x.value)),{preventScroll:!scroll})
}
// Clicking anywhere on the switch (either button or the edge) switches to the other side
$('#modeSwitch').onclick=()=>{
  const next=$('#modeSwitch').dataset.mode==='upload'?'download':'upload';
  setMode(next,{focus:true});
  if(modeTabs.includes(document.activeElement))modeTabs.find(b=>b.dataset.mode===next).focus();
};
modeTabs.forEach(b=>{
  b.onkeydown=e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();const next=modeTabs[e.key==='ArrowRight'?1:0];setMode(next.dataset.mode);next.focus()};
});
setMode(lsGet('shareweb.mode')==='download'?'download':'upload',{focus:true,scroll:false});   // no scrolling: a reload keeps its scroll position
requestAnimationFrame(()=>requestAnimationFrame(()=>$('#mainCard').classList.remove('mode-init')));
// Dragging a file in on the download side: switch back to upload so the file can be dropped there
document.addEventListener('dragenter',e=>{if([...(e.dataTransfer?.types||[])].includes('Files'))setMode('upload')});

// Dragging a file in while a share result is shown: switch back to the upload box first, so the following drag events land on it
stage.addEventListener('dragenter',e=>{if(hasFiles(e))showCompose()});
input.onchange=()=>{const fs=[...input.files];input.value='';uploadAll(fs)};const hasFiles=e=>[...(e.dataTransfer?.types||[])].includes('Files');drop.ondragover=e=>{if(!hasFiles(e))return;e.preventDefault();drop.classList.add('drag')};drop.ondragleave=e=>{if(!drop.contains(e.relatedTarget))drop.classList.remove('drag')};drop.ondrop=e=>{drop.classList.remove('drag');if(!hasFiles(e))return;e.preventDefault();uploadAll([...e.dataTransfer.files])};paste.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();textBtn.click()}});if(matchMedia('(hover: none) and (pointer: coarse)').matches){paste.dataset.i18nPlaceholder='index.composePhTouch';paste.placeholder=t('index.composePhTouch')}document.addEventListener('paste',onPaste);textBtn.onclick=async()=>{const text=paste.value;if(!text.trim()){input.click();return}  // With no text in the box, the button picks files
if(textBtn.disabled)return;textBtn.disabled=true;let data;try{data=await shareText(text,onceOn())}catch(e){alert(e.message||t('text.failed'));return}finally{textBtn.disabled=false}await showResult(data)};  // Text stays in the box: after "New share" it can be edited and sent again
// Clear buttons confirm in two steps: the first click turns it into a highlighted "Confirm", the second runs it; clicking elsewhere / Esc / losing focus / 3 seconds idle cancels (the timer pauses while the mouse is over the button).
let armedBtn=null,armTimer=0;const ARM_TIMEOUT=3000;
function playAnim(b,cls){b.classList.remove('anim-arm','anim-disarm');void b.offsetWidth;b.classList.add(cls)}
function startArmTimer(){clearTimeout(armTimer);armTimer=setTimeout(disarm,ARM_TIMEOUT)}
function disarm(){clearTimeout(armTimer);if(!armedBtn)return;const b=armedBtn;armedBtn=null;delete b.dataset.armed;b.classList.remove('armed');b.style.minWidth='';setKey(b,b.dataset.label);b.removeAttribute('data-i18n-title');b.title='';playAnim(b,'anim-disarm');updateHistoryButtons()}
function arm(b,tipKey,n){disarm();b.style.minWidth=b.getBoundingClientRect().width+'px';armedBtn=b;b.dataset.armed='1';b.classList.add('armed');setKey(b,'history.confirm');b.removeAttribute('data-i18n-title');b.title=t(tipKey,{n});playAnim(b,'anim-arm');if(!(canHover&&b.matches(':hover')))startArmTimer()}
async function clearKeys(keys){const db=await openDB();await txDone(db,tx=>{const st=tx.objectStore('items');if(keys)keys.forEach(k=>st.delete(k));else st.clear()})}
// Both clear buttons sit in the "•••" menu; it closes after clearing, on Esc, and when clicking elsewhere
const menuBtn=$('#clearMenuBtn'),menu=$('#clearMenu');
function openMenu(on){if(!on)disarm();menu.classList.toggle('hidden',!on);menuBtn.setAttribute('aria-expanded',on)}
menuBtn.onclick=()=>openMenu(menu.classList.contains('hidden'));
document.addEventListener('pointerdown',e=>{if(!menu.classList.contains('hidden')&&!e.target.closest('#clearMenu,#clearMenuBtn'))openMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.classList.contains('hidden')){openMenu(false);menuBtn.focus()}});
for(const [id,label,tip,entries] of [
  ['clearHistory','index.clear','history.confirmAllTip',()=>({n:historyCount,keys:null,rows:()=>[...historyBox.querySelectorAll(':scope > .history-item')]})],
  ['clearGone','index.clearGone','history.confirmGoneTip',()=>{const gone=[...historyGone];return {n:gone.length,keys:gone.map(g=>g[1]),rows:()=>gone.map(g=>historyRow(g[0])).filter(Boolean)}}],
]){
  const b=$('#'+id);b.dataset.label=label;
  b.onclick=async()=>{const {n,keys,rows}=entries();if(!n)return;if(!b.dataset.armed){arm(b,tip,n);return}disarm();await clearKeys(keys);openMenu(false);removeHistoryRows(rows())};
  b.addEventListener('blur',()=>setTimeout(()=>{if(armedBtn===b&&document.activeElement!==b)disarm()},0));
  if(canHover){b.addEventListener('mouseenter',()=>{if(armedBtn===b)clearTimeout(armTimer)});b.addEventListener('mouseleave',()=>{if(armedBtn===b)startArmTimer()})}
}
document.addEventListener('click',e=>{if(armedBtn&&!armedBtn.contains(e.target))disarm()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')disarm()});
renderHistory();

// The max file size is set in Admin; the footer and the pre-upload check both use the server's current value
let uploadLimit=null;
// Limits are shown as whole GB/MB (1 GB rather than 1.00 GB)
const fmtLimit=n=>n%1024**3===0?n/1024**3+' GB':n%1024**2===0?n/1024**2+' MB':fmtSize(n);
cfgP.then(c=>{if(!c)return;setKey($('#e2eNoteText'),c.code_length===8?'index.e2eNote8':'index.e2eNoteLink');uploadLimit=c.max_upload_bytes||null;const el=document.querySelector('[data-i18n="index.footer"]');if(!el)return;const days=c.retention_days||30;if(uploadLimit)setKey(el,'index.footer',{days,size:fmtLimit(uploadLimit)});else setKey(el,'index.footerNoLimit',{days})}).catch(()=>{});

// ---- Paste: accept clipboard content when focus isn't in an input ----
// Files / images (screenshots, copied images, files copied in Explorer or Finder) upload right away, as with drag and drop;
// text goes into the text box, which gets focus, and the user confirms before a share is created (so an accidental paste doesn't create a public link).
function isEditable(el){return !!el&&(el.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))}
// Images pasted directly, such as screenshots, have no meaningful name (image.png in Chrome), so name them by the paste time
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
  // Pasting text into an input: let the input handle it; pasting files / images into the home page's text box or the code boxes still uploads them
  if(isEditable(e.target)&&!((e.target===paste||codeBox.contains(e.target))&&file&&!(txt&&file.name.startsWith('paste-'))))return;
  // Word / Excel etc. attach a picture of the same content when copying text; with text present, the text wins; files with real names still upload as files
  const textWins=txt&&file&&file.name.startsWith('paste-');
  if(file&&!textWins){e.preventDefault();setMode('upload');uploadAll([file]);$('#progressWrap').scrollIntoView({block:'nearest',behavior:'smooth'});return}
  if(txt){e.preventDefault();setMode('upload');showCompose();paste.value=txt;syncOnceMsg();paste.focus();paste.scrollIntoView({block:'center',behavior:'smooth'})}
}
