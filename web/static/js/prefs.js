// Language / theme preferences. Loaded synchronously in <head>: sets lang and data-theme first so the first paint doesn't flash.
// Page scripts register their strings with I18N.add({en:{...}, zh:{...}}) and get them with I18N.t(key, vars).
// Switching language doesn't re-render the page; the text of marked elements is replaced in place (page state such as encrypted text or playback position is kept):
//   data-i18n="key"          textContent        data-i18n-html="key"   innerHTML (only for our own strings)
//   data-i18n-args='{...}'   variables for both   data-i18n-placeholder / data-i18n-title
//   data-i18n-date="ISO"     date formatted for the current language
// A variable can be a plain value, {date: ISO} (formatted per language; empty shows "never expires"), {when: ISO} (the same, shorter: no seconds),
// {ago: ISO} ("12 minutes ago", refreshed every minute), or {key: 'x'} (another string).
// Dynamic content is built with I18N.span / I18N.htmlSpan / I18N.dateSpan; text is changed at runtime with I18N.setKey.
// The end of the file has small helpers shared by all pages (esc / fmtSize / copy / local history).
(function () {
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  const root = document.documentElement;
  const dict = { en: {}, zh: {} };
  // Language: the saved choice if the user switched; otherwise the system/browser's preferred language (Chinese → Chinese, anything else → English)
  const sysLang = () => (((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en');
  const saved = store.get('sw-lang');
  let lang = saved === 'zh' || saved === 'en' ? saved : sysLang();

  // Theme: light or dark. Until the theme button is clicked, follow the system setting (no data-theme; CSS prefers-color-scheme decides);
  // once clicked, the choice is saved. 'system' saved by older versions counts as no choice.
  const darkMQ = matchMedia('(prefers-color-scheme: dark)');
  let theme = ['light', 'dark'].includes(store.get('sw-theme')) ? store.get('sw-theme') : null;
  const curTheme = () => theme || (darkMQ.matches ? 'dark' : 'light');
  if (theme) root.dataset.theme = theme;
  root.lang = lang === 'zh' ? 'zh-CN' : 'en';
  // Home page layout: auto / stack (top and bottom) / side (left and right). The home page script lays out by <html data-layout>
  const LAYOUTS = ['auto', 'stack', 'side'];
  let layout = LAYOUTS.includes(store.get('sw-layout')) ? store.get('sw-layout') : 'auto';
  root.dataset.layout = layout;

  // Always 24-hour time (English defaults to 12-hour AM/PM, which wouldn't match Chinese)
  const H24 = { hourCycle: 'h23' };
  const fmtDate = d => new Date(d).toLocaleString(locale(), H24);
  // "just now", "12 minutes ago", "3 hours ago", "yesterday", then the date (with the year only if it isn't this year)
  function fmtAgo(iso) {
    const d = new Date(iso), now = new Date(), min = Math.floor((now - d) / 60000);
    if (!(min >= 1)) return t('common.justNow');
    const rel = new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' });
    if (min < 60) return rel.format(-min, 'minute');
    const day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate());
    const days = Math.round((day(now) - day(d)) / 86400000);
    if (days === 0) return rel.format(-Math.floor(min / 60), 'hour');
    if (days === 1) return rel.format(-1, 'day');
    return d.toLocaleDateString(locale(), { month: 'long', day: 'numeric', ...(d.getFullYear() === now.getFullYear() ? {} : { year: 'numeric' }) });
  }
  setInterval(() => {
    if (!document.hidden) document.querySelectorAll('[data-i18n-args*=\'"ago"\']').forEach(el => { el.textContent = t(el.dataset.i18n, argsOf(el)); });
  }, 60000);
  function fmtArg(v) {
    if (v && typeof v === 'object') {
      if ('date' in v) return v.date ? fmtDate(v.date) : t('common.forever');
      if ('when' in v) return v.when ? new Date(v.when).toLocaleString(locale(), { dateStyle: 'medium', timeStyle: 'short', ...H24 }) : t('common.forever');
      if ('ago' in v) return fmtAgo(v.ago);
      // Day only (Jan 21); the year is added when it's far away
      if ('day' in v) { const d = new Date(v.day); return d.toLocaleDateString(locale(), { month: 'short', day: 'numeric', ...(Math.abs(d - Date.now()) > 3e10 ? { year: 'numeric' } : {}) }); }
      if ('key' in v) return t(v.key);
    }
    return v;
  }

  function t(key, vars) {
    let s = dict[lang][key] ?? dict.en[key] ?? key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? fmtArg(vars[k]) : m));
    return s;
  }

  function argsAttr(vars) {
    return vars ? ` data-i18n-args="${esc(JSON.stringify(vars))}"` : '';
  }

  function argsOf(el) {
    try { return el.dataset.i18nArgs ? JSON.parse(el.dataset.i18nArgs) : undefined; } catch (e) { return undefined; }
  }

  // Build a marked <span> to put in page templates; apply() updates it in place when the language changes.
  function span(key, vars) { return `<span data-i18n="${key}"${argsAttr(vars)}>${esc(t(key, vars))}</span>`; }
  function htmlSpan(key, vars) { return `<span data-i18n-html="${key}"${argsAttr(vars)}>${t(key, vars)}</span>`; }
  function dateSpan(iso) { return `<span data-i18n-date="${esc(iso || '')}">${esc(fmtArg({ date: iso }))}</span>`; }

  // Change an element's text at runtime (progress, button states etc.); key null clears it and removes the mark.
  function setKey(el, key, vars, html) {
    if (!el) return;
    el.removeAttribute('data-i18n'); el.removeAttribute('data-i18n-html'); el.removeAttribute('data-i18n-args');
    if (!key) { el.textContent = ''; return; }
    el.setAttribute(html ? 'data-i18n-html' : 'data-i18n', key);
    if (vars) el.setAttribute('data-i18n-args', JSON.stringify(vars));
    if (html) el.innerHTML = t(key, vars); else el.textContent = t(key, vars);
  }

  function add(more) {
    for (const l of ['en', 'zh']) Object.assign(dict[l], more[l] || {});
  }

  function locale() { return lang === 'zh' ? 'zh-CN' : 'en-US'; }

  const SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z"/></svg>';
  const THEME_ICON = { light: SUN, dark: MOON };
  const THEME_KEY = { light: 'prefs.themeLight', dark: 'prefs.themeDark' };
  // "文A" translate icon (Material Icons "translate"). The icon doesn't change with the language; the target language is in title / aria-label.
  const TRANSLATE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/></svg>';

  // Layout icons: the big block is the upload/download card, the small one the local history
  const svg = body => '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  const LAYOUT_ICON = {
    auto: svg('<rect x="3.5" y="3.5" width="10" height="10" rx="1.5"/><rect x="16" y="3.5" width="4.5" height="10" rx="1.5"/><rect x="3.5" y="16" width="17" height="4.5" rx="1.5"/>'),
    stack: svg('<rect x="3.5" y="3.5" width="17" height="10" rx="1.5"/><rect x="3.5" y="16" width="17" height="4.5" rx="1.5"/>'),
    side: svg('<rect x="3.5" y="3.5" width="10" height="17" rx="1.5"/><rect x="16" y="3.5" width="4.5" height="17" rx="1.5"/>'),
  };
  const LAYOUT_KEY = { auto: 'prefs.layoutAuto', stack: 'prefs.layoutStack', side: 'prefs.layoutSide' };

  function renderToggles() {
    document.querySelectorAll('[data-prefs]').forEach(slot => {
      if (!slot.querySelector('[data-pref="lang"]')) {
        slot.innerHTML = ('prefsLayout' in slot.dataset
          ? '<button type="button" class="pref-btn pref-layout" data-pref="layout"></button>'
          : '')
          + '<button type="button" class="pref-btn" data-pref="lang">' + TRANSLATE + '</button>'
          + '<button type="button" class="pref-btn" data-pref="theme"></button>';
      }
      const yb = slot.querySelector('[data-pref="layout"]');
      if (yb) {
        yb.innerHTML = LAYOUT_ICON[layout];
        yb.title = t('prefs.layoutTitle', { mode: { key: LAYOUT_KEY[layout] } });
        yb.setAttribute('aria-label', yb.title);
      }
      const lb = slot.querySelector('[data-pref="lang"]');
      lb.title = t('prefs.lang');
      lb.setAttribute('aria-label', t('prefs.lang'));
      const tb = slot.querySelector('[data-pref="theme"]');
      // The icon and tooltip show the current theme; a click switches to the other
      tb.innerHTML = THEME_ICON[curTheme()];
      tb.title = t('prefs.themeTitle', { mode: { key: THEME_KEY[curTheme()] } });
      tb.setAttribute('aria-label', tb.title);
    });
  }

  function apply() {
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n, argsOf(el)); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml, argsOf(el)); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
    // Accessible name (for screen readers; no tooltip on hover)
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    document.querySelectorAll('[data-i18n-date]').forEach(el => { el.textContent = fmtArg({ date: el.dataset.i18nDate }); });
    renderToggles();
  }

  function setLang(l) {
    lang = l === 'zh' ? 'zh' : 'en';
    store.set('sw-lang', lang);
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    apply();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  // Colours fade when switching theme: at the moment of switching, every element briefly gets a colour transition (html.theme-fade, see app.css).
  // Not a whole-page View Transitions fade: during it every click lands on <html>, so quick repeated clicks on the theme button miss and select nearby text.
  // With "reduce motion" set, switch instantly.
  let fadeTimer = 0;
  function fadeTheme(change) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return change();
    root.classList.add('theme-fade');
    change();
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(() => root.classList.remove('theme-fade'), 450);
  }

  // Light ⇄ dark
  function toggleTheme() {
    theme = curTheme() === 'dark' ? 'light' : 'dark';
    store.set('sw-theme', theme);
    fadeTheme(() => {
      root.dataset.theme = theme;
      renderToggles();
    });
  }

  function setLayout(l) {
    layout = l;
    root.dataset.layout = l;
    store.set('sw-layout', l);
    renderToggles();
    document.dispatchEvent(new CustomEvent('layoutchange', { detail: { layout } }));
  }

  // Like the language / theme buttons, the layout button cycles on each click: auto → stack → side → auto
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-pref]');
    if (!btn) return;
    if (btn.dataset.pref === 'layout') setLayout(LAYOUTS[(LAYOUTS.indexOf(layout) + 1) % LAYOUTS.length]);
    else if (btn.dataset.pref === 'lang') setLang(lang === 'en' ? 'zh' : 'en');
    else toggleTheme();
  });
  // Until a theme is chosen, the icon follows when the system switches between light and dark
  darkMQ.addEventListener?.('change', renderToggles);
  document.addEventListener('DOMContentLoaded', apply);

  // Strings shared by all pages; expired.html has no script of its own, so its strings are here too.
  add({
    en: {
      'prefs.lang': 'Switch to Chinese',
      'prefs.themeTitle': 'Theme: {mode}',
      'prefs.themeLight': 'Light', 'prefs.themeDark': 'Dark',
      'prefs.layoutTitle': 'Layout: {mode}',
      'prefs.layoutAuto': 'Auto',
      'prefs.layoutStack': 'Vertical',
      'prefs.layoutSide': 'Horizontal',
      'common.loading': 'Loading…',
      'common.copied': 'Copied ✓',
      'common.home': 'Back to home',
      'common.backHome': '← Back to home',
      'common.forever': 'Never expires',
      'common.justNow': 'just now',
      'kind.image': 'image', 'kind.video': 'video', 'kind.audio': 'audio', 'kind.zip': 'archive', 'kind.pdf': 'PDF document', 'kind.doc': 'document', 'kind.sheet': 'spreadsheet', 'kind.slides': 'presentation', 'kind.text': 'text', 'kind.file': 'file',
      'brand.tagline': 'File Station',
      'nav.home': 'Home',
      'expired.pageTitle': 'Share expired · ShareWeb',
      'expired.title': 'Share expired',
      'expired.desc': 'This link does not exist, has expired, or the file has been cleaned up.',
    },
    zh: {
      'prefs.lang': '切换到英文',
      'prefs.themeTitle': '主题：{mode}',
      'prefs.themeLight': '亮色', 'prefs.themeDark': '暗色',
      'prefs.layoutTitle': '排版：{mode}',
      'prefs.layoutAuto': '自适应',
      'prefs.layoutStack': '竖向',
      'prefs.layoutSide': '横向',
      'common.loading': '加载中…',
      'common.copied': '已复制 ✓',
      'common.home': '返回首页',
      'common.backHome': '← 返回首页',
      'common.forever': '永久有效',
      'common.justNow': '刚刚',
      'kind.image': '图片', 'kind.video': '视频', 'kind.audio': '音频', 'kind.zip': '压缩包', 'kind.pdf': 'PDF 文档', 'kind.doc': '文档', 'kind.sheet': '表格', 'kind.slides': '演示文稿', 'kind.text': '文字', 'kind.file': '文件',
      'brand.tagline': '文件中转站',
      'nav.home': '首页',
      'expired.pageTitle': '共享已失效 · ShareWeb',
      'expired.title': '共享已失效',
      'expired.desc': '该链接不存在、已过期或文件已被自动清理。',
    },
  });

  window.I18N = {
    t, add, apply, setLang, setLayout,
    get layout() { return layout; }, span, htmlSpan, dateSpan, setKey,
    get lang() { return lang; },
    get locale() { return locale(); },
    date: fmtDate,
    time(d) { return new Date(d).toLocaleTimeString(locale(), H24); },
  };
})();

// ---- Small helpers shared by all pages ----
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function fmtSize(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return n + ' B';
  if (n < 1024 ** 2) return (n / 1024).toFixed(1) + ' KB';
  if (n < 1024 ** 3) return (n / 1024 ** 2).toFixed(1) + ' MB';
  if (n < 1024 ** 4) return (n / 1024 ** 3).toFixed(2) + ' GB';
  return (n / 1024 ** 4).toFixed(2) + ' TB';
}

// Coloured file-type icon (local history, share page, file lists). fileKind returns one of the kind.* names above
const FILE_KINDS = [
  ['image', /^image\//, /^(jpe?g|png|gif|webp|avif|bmp|ico|svg|heic|heif|tiff?|jfif|raw|dng|psd)$/],
  ['video', /^video\//, /^(mp4|mov|m4v|webm|ogv|mkv|avi|wmv|flv|ts)$/],
  ['audio', /^audio\//, /^(mp3|wav|aac|flac|oga|ogg|m4a|wma|opus)$/],
  ['pdf', /pdf/, /^pdf$/],
  ['zip', /zip|rar|7z|x-tar|gzip|compressed/, /^(zip|rar|7z|tar|gz|tgz|bz2|xz|zst|iso|dmg)$/],
  ['sheet', /sheet|excel|csv/, /^(xlsx?|xlsm|csv|tsv|ods|numbers)$/],
  ['slides', /presentation|powerpoint/, /^(pptx?|odp|key)$/],
  ['doc', /word|opendocument\.text|rtf/, /^(docx?|odt|rtf|pages)$/],
  ['text', /^text\/|json|xml/, /^(txt|md|log|json|xml|ya?ml|ini|conf|html?|css|js|ts|py|sh|bat|ps1|sql)$/],
];
function fileKind(name, mime) {
  const ext = /\.([^.]+)$/.exec(String(name || '').toLowerCase())?.[1] || '', m = String(mime || '').toLowerCase();
  return (FILE_KINDS.find(k => k[2].test(ext)) || (m && FILE_KINDS.find(k => k[1].test(m))) || ['file'])[0];
}
const FILE_ART = {
  image: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.5"/><path d="m4.5 17 4.7-4 3.3 2.7 3-2.5 4.5 3.8"/>',
  video: '<rect x="3" y="6" width="12.5" height="12" rx="3"/><path d="m15.5 10.5 5.5-3v9l-5.5-3"/>',
  audio: '<path d="M9 17.500V6l10-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>',
  zip: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M12 3v2.500M12 8v2M12 12.500v4"/>',
  sheet: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M3.5 10h17M3.5 14.800h17M10 4.500v15"/>',
  slides: '<rect x="3.5" y="4.5" width="17" height="11.5" rx="2.5"/><path d="M12 16v3.500M8.5 20h7"/>',
  text: '<path d="M5 6.500h14M5 11h14M5 15.500h9"/>',
  doc: '<path d="M7.5 3H14l5 5v11a2 2 0 0 1-2 2H7.500a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v5h5M9 13h6M9 16.500h6"/>',
  file: '<path d="M7.5 3H14l5 5v11a2 2 0 0 1-2 2H7.500a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v5h5"/>',
};
FILE_ART.pdf = FILE_ART.doc;
const fileIcon = kind => `<span class="ficon k-${kind}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${FILE_ART[kind]}</svg></span>`;

// Copy to the clipboard; falls back to execCommand without the Clipboard API. Returns whether it worked.
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
  try {
    const a = document.createElement('textarea');
    a.value = text; a.setAttribute('readonly', ''); a.style.position = 'fixed'; a.style.opacity = '0';
    document.body.appendChild(a); a.focus(); a.select();   // focused, so the plain-text copy handler below leaves it alone
    const ok = document.execCommand('copy');
    a.remove();
    return ok;
  } catch (e) { return false; }
}

// Copying selected page text (Ctrl+C / ⌘C / right-click Copy) puts plain text only on the clipboard, so pasting elsewhere doesn't bring
// along the page's fonts, colours and background. Inputs and text boxes copy plain text by themselves, so they're left alone.
document.addEventListener('copy', e => {
  const a = document.activeElement;
  if (a && (a.tagName === 'TEXTAREA' || a.tagName === 'INPUT')) return;
  const sel = getSelection(); if (!sel || sel.isCollapsed || !e.clipboardData) return;
  e.clipboardData.setData('text/plain', sel.toString());
  e.preventDefault();
});

// A small square preview of a picture for the local history on wide screens (JPEG data URL). It only lives in this browser's history, like the entry itself.
// src: a File / Blob or a loaded <img>. Returns null for anything the browser can't draw.
async function makeThumb(src) {
  try {
    const im = src instanceof Blob ? await createImageBitmap(src) : src;
    const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, k = Math.min(w, h), n = 96;
    if (!k) return null;
    const c = document.createElement('canvas'); c.width = c.height = n;
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, n, n); x.imageSmoothingQuality = 'high';
    x.drawImage(im, (w - k) / 2, (h - k) / 2, k, k, 0, 0, n, n);
    if (im.close) im.close();
    return c.toDataURL('image/jpeg', .82);
  } catch (e) { return null; }
}
// thumb: null removes it (the share is gone)
async function setHistoryThumb(key, thumb) {
  try {
    const db = await openDB();
    await txDone(db, tx => { const st = tx.objectStore('items'), q = st.get(key); q.onsuccess = () => { if (q.result) st.put({ ...q.result, thumb }); }; });
  } catch (e) {}
}
// Local history (IndexedDB, only in this browser): the home page records uploads, the retrieve page records shares received
function openDB() {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open('shareweb', 1);
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains('items')) r.result.createObjectStore('items', { keyPath: 'key' }); };
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}
// Resolves only once the read-write transaction completes
function txDone(db, fn) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction('items', 'readwrite');
    fn(tx);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
async function addHistory(item) {
  try {
    const db = await openDB();
    const key = item.key || item.token;
    await txDone(db, tx => {
      const st = tx.objectStore('items'), old = st.get(key);
      old.onsuccess = () => {
        const o = old.result;
        // Opening a share you made yourself doesn't turn it into a received one
        if (o && o.role === 'sender' && item.role === 'receiver') { if (!o.code && item.code) st.put({ ...o, code: item.code }); return; }
        st.put({ thumb: o && o.thumb, ...item, key, added_at: item.added_at || new Date().toISOString() });
      };
    });
  } catch (e) {
    console.warn('saving local history failed:', e);  // If IndexedDB is disabled (private mode etc.), the main flow still works
  }
}
