I18N.add({
  en: {
    'admin.pageTitle': 'Admin · ShareWeb', 'admin.title': 'Admin', 'admin.subtitle': 'Administrators only', 'admin.logout': 'Log out',
    'admin.loginTitle': 'Admin login', 'admin.pwPh': 'Admin password', 'admin.login': 'Log in', 'admin.loginFailed': 'Login failed',
    'admin.statShares': 'Active shares', 'admin.statFiles': 'Files', 'admin.statBytes': 'Storage used', 'admin.statBlacklist': 'Blacklist',
    'admin.statUploads': 'Uploads today', 'admin.statDownloads': 'Downloads today', 'admin.cleanupDesc': 'Only stored file shares are deleted, and this cannot be undone. Text shares and locked files are not affected.',
    'admin.cleanup7': 'Delete files older than 7 days', 'admin.cleanup14': 'Delete files older than 14 days', 'admin.cleanupAll': 'Delete all files',
    'admin.confirmAll': 'Delete all stored files? This cannot be undone.', 'admin.confirmDays': 'Delete files created more than {n} days ago?',
    'admin.working': 'Working…', 'admin.cleaned': 'Deleted {n} files, freed {size}.', 'admin.cleanFailed': 'Cleanup failed: {msg}',
    'admin.blAddTitle': 'Add to blacklist', 'admin.ipPh': 'IP address', 'admin.reasonPh': 'Reason', 'admin.blAdd': 'Add',
    'admin.requestFailed': 'Request failed',
    'admin.filesTitle': 'Files', 'admin.filesSummary': '{n} files · {size}', 'admin.filesEmpty': 'No stored files',
    'admin.filesLoadFailed': 'Failed to load files: {msg}', 'admin.selectAll': 'Select all', 'admin.selected': '{n} selected',
    'admin.deleteSelected': 'Delete selected', 'admin.confirmSelected': 'Delete the {n} selected files? This cannot be undone.',
    'admin.fileUploaded': 'Uploaded {d}', 'admin.fileExpires': 'expires {d}', 'admin.fileDownloads': '{n} downloads', 'admin.fileCode': 'code {c}',
    'admin.tagExpired': 'Expired', 'admin.tagGithub': 'GitHub', 'admin.tagOnce': 'One-time',
    'admin.tagE2E': 'End-to-end encrypted', 'admin.e2eName': 'Encrypted share (name hidden)',
    'admin.sortBy': 'Sort by', 'admin.sortDate': 'Date', 'admin.sortSize': 'Size', 'admin.sortType': 'Type', 'admin.sortName': 'Name',
    'admin.sortAsc': 'Ascending (click for descending)', 'admin.sortDesc': 'Descending (click for ascending)',
    'admin.lock': 'Lock', 'admin.unlock': 'Unlock', 'admin.tagLocked': '🔒 Locked',
    'admin.fileLockedExpiry': 'never expires (locked; originally {d})',
    'admin.lockedDone': 'Locked {n} files. They won\'t expire or be deleted until unlocked.',
    'admin.unlockedDone': 'Unlocked {n} files. Their original expiry applies again.',
    'admin.lockFailed': 'Failed: {msg}',
    'admin.confirmSelectedSkip': 'Delete the {n} selected files? {m} locked files will be skipped. This cannot be undone.',
    'admin.cleanedSkipped': 'Deleted {n} files, freed {size}. Skipped {m} locked files.',
    'admin.allLocked': 'All selected files are locked. Unlock them first to delete.',
    'admin.visTitle': 'Visitors & blocklist', 'admin.visSummary': '{n} IPs · {b} blocked', 'admin.visEmpty': 'No visitors recorded yet',
    'admin.visEmptyBlocked': 'No blocked IPs', 'admin.visLoadFailed': 'Failed to load visitors: {msg}',
    'admin.visBlock': 'Block', 'admin.visAllow': 'Allow', 'admin.visFilterAll': 'All', 'admin.visFilterBlocked': 'Blocked',
    'admin.visSortLast': 'Last seen', 'admin.visSortHits': 'Requests', 'admin.visSortFirst': 'First seen', 'admin.visSortIp': 'IP', 'admin.visSortCountry': 'Country',
    'admin.visTagBlocked': 'Blocked', 'admin.visTagMe': 'Your IP', 'admin.visHits': '{n} requests',
    'admin.visFirst': 'first {d}', 'admin.visLast': 'last {d}', 'admin.visNeverSeen': 'not seen (added manually)',
    'admin.visReason': 'Reason: {r}', 'admin.visUnknownGeo': 'Unknown location', 'admin.visPrivate': 'Private / local network',
    'admin.visBlocked': 'Blocked {n} IPs.', 'admin.visBlockedSelf': 'Blocked {n} IPs. Skipped your own IP ({ip}) so you don\'t lock yourself out.',
    'admin.visAllowed': 'Allowed {n} IPs.', 'admin.visFailed': 'Failed: {msg}', 'admin.visCredit': 'IP location data',
    'admin.navOverview': 'Overview', 'admin.navFiles': 'Files', 'admin.navSecurity': 'Security', 'admin.navAdvanced': 'Advanced', 'admin.navPassword': 'Password', 'admin.navApi': 'API',
    'admin.apiKeysTitle': 'API keys',
    'admin.apiKeysDesc': 'Every API request needs a key. The full key is shown only once, right after it is created. Deleting a key revokes it immediately; shares created with it stay until they expire.',
    'admin.apiKeyNamePh': 'Key name, e.g. backup script', 'admin.apiKeyCreate': 'Create key',
    'admin.apiKeyNewNote': "Copy this key now. It won't be shown again.", 'admin.apiCopy': 'Copy', 'admin.apiCopied': 'Copied',
    'admin.apiKeysEmpty': 'No API keys yet.', 'admin.apiKeyNameNeeded': 'Enter a name for the key first.',
    'admin.apiKeyMeta': 'Created {created} · {n} requests · {shares} active shares',
    'admin.apiKeyLastUsed': 'Last used {t} from {ip}', 'admin.apiKeyNeverUsed': 'Never used',
    'admin.apiKeyDelete': 'Delete', 'admin.apiKeyDeleted': 'Key deleted.',
    'admin.apiKeyConfirmDelete': 'Delete the key "{name}"? Programs using it stop working immediately. Shares created with it are kept.',
    'admin.apiKeyFailed': 'Failed: {msg}',
    'admin.apiDocTitle': 'How to use the API', 'admin.apiDocBasics': 'Basics', 'admin.apiDocEndpoints': 'Endpoints',
    'admin.apiDocExamples': 'Examples', 'admin.apiDocResume': 'Resumable upload (large files)',
    'admin.apiDocFields': 'Share fields', 'admin.apiDocErrors': 'Status codes',
    'admin.apiColMethod': 'Method', 'admin.apiColPath': 'Path', 'admin.apiColDesc': 'Description',
    'admin.apiLimits': 'On this server: files up to {file}, text up to {text}, shares kept for {days} days.', 'admin.apiLimitsNoFile': 'On this server: no file size limit, text up to {text}, shares kept for {days} days.',
    'admin.apiAiTitle': 'For AI agents / LLMs',
    'admin.apiAiDesc': "A compact English version of this guide, written for language models. Give it to an AI agent together with an API key, and it can upload, share and fetch files on its own. An agent that has a key can also read it itself from <code>{url}</code>.",
    'admin.apiAiCopy': 'Copy for AI', 'admin.apiAiDownload': 'Download .md', 'admin.apiAiShow': 'Show document', 'admin.apiAiHide': 'Hide document',
    'admin.apiAiCopied': 'Copied. Paste it into the agent\'s instructions.',
    'admin.pwTitle': 'Change admin password', 'admin.pwCurrent': 'Current password', 'admin.pwNew': 'New password', 'admin.pwConfirm': 'Confirm new password', 'admin.pwSave': 'Change password',
    'admin.pwFromEnv': 'Currently using SHAREWEB_ADMIN_PASSWORD from .env. Once changed here, the new password replaces it.', 'admin.pwChanged': 'The password has been changed here, so SHAREWEB_ADMIN_PASSWORD in .env no longer works. If you forget it, see "Forgot the admin password" in the README.', 'admin.pwSignOut': 'Changing it signs out every other device.',
    'admin.pwNeedCurrent': 'Enter the current password', 'admin.pwTooShort': 'The new password needs at least {n} characters', 'admin.pwMismatch': 'The two new passwords don\'t match', 'admin.pwSame': 'The new password is the same as the current one', 'admin.pwWrongLeft': 'Wrong password. {n} attempt(s) left before a temporary lockout', 'admin.pwLocked': 'Too many wrong passwords. Try again after {t}', 'admin.pwDone': 'Password changed ✓', 'admin.pwDoneOthers': 'Password changed ✓ Signed out {n} other session(s)', 'admin.pwFailed': 'Failed to change the password: {msg}',
    'admin.trendTitle': 'Uploads & downloads', 'admin.trendUploads': 'Uploads', 'admin.trendDownloads': 'Downloads',
    'admin.days7': '7 days', 'admin.days14': '14 days', 'admin.days30': '30 days', 'admin.chartFailed': 'Failed to load chart data: {msg}',
    'admin.typesTitle': 'Storage by type', 'admin.typesSub': 'Active shares, by size', 'admin.typesEmpty': 'No active shares',
    'admin.typeCount': '{n} items', 'admin.tipSize': 'Size', 'admin.tipShare': 'Share', 'admin.tipCount': 'Items',
    'admin.cat.video': 'Video', 'admin.cat.image': 'Images', 'admin.cat.audio': 'Audio', 'admin.cat.archive': 'Archives',
    'admin.cat.document': 'Documents', 'admin.cat.app': 'Apps', 'admin.cat.text': 'Text', 'admin.cat.other': 'Other',
    'admin.diskTitle': 'Disk space', 'admin.diskSub': '{total} disk', 'admin.diskFree': 'free', 'admin.diskShares': 'ShareWeb files',
    'admin.diskOther': 'System & other', 'admin.diskAvail': 'Free', 'admin.diskWarn': 'Getting full', 'admin.diskDanger': 'Almost full',
    'admin.geoTitle': 'Visitors by country', 'admin.geoSub': 'Unique IPs recorded in the visitor log', 'admin.geoEmpty': 'No visitors recorded yet',
    'admin.geoIps': '{n} IPs', 'admin.geoUnknown': 'Unknown', 'admin.geoOther': 'Other countries',
    'admin.limitTitle': 'Max file size', 'admin.limitDesc': 'The largest single file visitors can upload. Takes effect immediately; files already stored are not affected.',
    'admin.limitNone': 'Unlimited', 'admin.save': 'Save',
    'admin.limitCurrent': 'Currently in effect: {v}', 'admin.limitCapacity': 'Free disk space is {free}, so the largest file the server can actually take right now is about {cap} ({reserve} is always kept free).',
    'admin.limitNoneNote': 'With no limit, file size is only bounded by free disk space.',
    'admin.limitOverCap': 'This is more than the disk can currently hold; uploads larger than about {cap} will still fail.',
    'admin.limitInvalid': 'Choose one of the options.', 'admin.limitSaved': 'Saved. New uploads use this limit now.',
    'admin.limitGithub': 'Download via GitHub: files up to 1 GB are decrypted in one step, files from 1 GB to 2 GB need an extra decrypt step, and larger files can only be downloaded directly.',
    'admin.limitUnchanged': 'No changes to save.',
    'admin.evictTitle': 'Free up space automatically',
    'admin.evictDesc': 'When the disk doesn\'t have room for a file being uploaded, delete the oldest files first until there is enough space. Locked files and text shares are never deleted.',
    'admin.evictConfirm': 'Once on, the oldest files will be permanently deleted whenever the disk runs out of space for an upload. This cannot be undone. Turn it on?',
    'admin.evictPool': 'Files that can be deleted automatically: {n} ({size}).',
    'admin.evictMax': 'With this on, the largest file the server can take is about {cap}.',
    'admin.evictOn': 'Turned on.', 'admin.evictOff': 'Turned off.',
    'admin.codeTitle': 'Share code length',
    'admin.codeDesc': 'Codes are made of letters and digits. Applies to new shares; codes already given out keep working until their shares expire.',
    'admin.codeChars': '{n} characters',
    'admin.code4': 'About 1 million possible codes. Wrong guesses on this site are rate-limited, but a 4-character code can be worked out in about a minute by anyone holding the server’s data, so it doesn’t keep files private from the server.',
    'admin.code6': 'About 1 billion possible codes. Working one out from the server’s data takes roughly 15 hours on 1,000 processor cores. Better, but still not enough to keep files private from the server.',
    'admin.code8': 'About 1 trillion possible codes (recommended). Working one out from the server’s data takes roughly 2 years on 1,000 processor cores, so the code is as private as the link.',
    'admin.codeSaved': 'Saved. New shares get {n}-character codes.',
    'admin.codeBoxes': 'The Retrieve box on the home page shows {n} boxes (the longest code still in use).',
    'admin.limitEvictNote': 'Anything beyond free disk space will be freed by deleting the oldest files during upload (up to about {cap} in total).',
  },
  zh: {
    'admin.pageTitle': '管理后台 · ShareWeb', 'admin.title': '管理后台', 'admin.subtitle': '仅供管理员使用', 'admin.logout': '登出',
    'admin.loginTitle': '管理员登录', 'admin.pwPh': '管理员密码', 'admin.login': '登录', 'admin.loginFailed': '登录失败',
    'admin.statShares': '当前共享', 'admin.statFiles': '文件数量', 'admin.statBytes': '文件占用空间', 'admin.statBlacklist': '黑名单',
    'admin.statUploads': '今日上传', 'admin.statDownloads': '今日下载', 'admin.cleanupDesc': '仅清除已保存的文件共享，操作不可恢复；文本共享和已锁定的文件不受影响。',
    'admin.cleanup7': '清除 7 天前的文件', 'admin.cleanup14': '清除 14 天前的文件', 'admin.cleanupAll': '清除所有文件',
    'admin.confirmAll': '清除所有已保存文件？此操作不可恢复。', 'admin.confirmDays': '清除创建时间超过 {n} 天的文件？',
    'admin.working': '处理中…', 'admin.cleaned': '已清除 {n} 个文件，释放 {size}。', 'admin.cleanFailed': '清除失败：{msg}',
    'admin.blAddTitle': '手动加入黑名单', 'admin.ipPh': 'IP 地址', 'admin.reasonPh': '原因', 'admin.blAdd': '加入',
    'admin.requestFailed': '请求失败',
    'admin.filesTitle': '文件管理', 'admin.filesSummary': '共 {n} 个文件 · {size}', 'admin.filesEmpty': '暂无文件',
    'admin.filesLoadFailed': '文件列表加载失败：{msg}', 'admin.selectAll': '全选', 'admin.selected': '已选 {n} 个',
    'admin.deleteSelected': '删除所选', 'admin.confirmSelected': '删除所选的 {n} 个文件？此操作不可恢复。',
    'admin.fileUploaded': '上传于 {d}', 'admin.fileExpires': '到期 {d}', 'admin.fileDownloads': '下载 {n} 次', 'admin.fileCode': '提取码 {c}',
    'admin.tagExpired': '已过期', 'admin.tagGithub': 'GitHub', 'admin.tagOnce': '一次性',
    'admin.tagE2E': '端到端加密', 'admin.e2eName': '加密分享（名称不可见）',
    'admin.sortBy': '排序', 'admin.sortDate': '日期', 'admin.sortSize': '大小', 'admin.sortType': '类型', 'admin.sortName': '名称',
    'admin.sortAsc': '正序（点击切换为倒序）', 'admin.sortDesc': '倒序（点击切换为正序）',
    'admin.lock': '锁定', 'admin.unlock': '解锁', 'admin.tagLocked': '🔒 已锁定',
    'admin.fileLockedExpiry': '不过期（已锁定，原定 {d} 到期）',
    'admin.lockedDone': '已锁定 {n} 个文件，解锁前不会过期或被清除。',
    'admin.unlockedDone': '已解锁 {n} 个文件，恢复原定的到期时间。',
    'admin.lockFailed': '操作失败：{msg}',
    'admin.confirmSelectedSkip': '删除所选的 {n} 个文件？其中 {m} 个已锁定，将被跳过。此操作不可恢复。',
    'admin.cleanedSkipped': '已清除 {n} 个文件，释放 {size}；跳过 {m} 个已锁定的文件。',
    'admin.allLocked': '所选文件均已锁定，请先解锁再删除。',
    'admin.visTitle': '访客与黑名单', 'admin.visSummary': '共 {n} 个 IP · 已封禁 {b} 个', 'admin.visEmpty': '暂无访客记录',
    'admin.visEmptyBlocked': '暂无被封禁的 IP', 'admin.visLoadFailed': '访客列表加载失败：{msg}',
    'admin.visBlock': '封禁', 'admin.visAllow': '解封', 'admin.visFilterAll': '全部', 'admin.visFilterBlocked': '仅封禁',
    'admin.visSortLast': '最近访问', 'admin.visSortHits': '访问次数', 'admin.visSortFirst': '首次访问', 'admin.visSortIp': 'IP', 'admin.visSortCountry': '国家',
    'admin.visTagBlocked': '已封禁', 'admin.visTagMe': '当前 IP', 'admin.visHits': '{n} 次请求',
    'admin.visFirst': '首次 {d}', 'admin.visLast': '最近 {d}', 'admin.visNeverSeen': '未访问过（手动添加）',
    'admin.visReason': '原因：{r}', 'admin.visUnknownGeo': '未知地区', 'admin.visPrivate': '内网 / 本机地址',
    'admin.visBlocked': '已封禁 {n} 个 IP。', 'admin.visBlockedSelf': '已封禁 {n} 个 IP；已跳过你当前的 IP（{ip}），以免把自己挡在外面。',
    'admin.visAllowed': '已解封 {n} 个 IP。', 'admin.visFailed': '操作失败：{msg}', 'admin.visCredit': 'IP 位置数据',
    'admin.navOverview': '总览', 'admin.navFiles': '文件管理', 'admin.navSecurity': '安全设置', 'admin.navAdvanced': '高级设置', 'admin.navPassword': '管理员密码', 'admin.navApi': 'API',
    'admin.apiKeysTitle': 'API 密钥',
    'admin.apiKeysDesc': '每个 API 请求都要带密钥。完整的密钥只在创建后显示一次。删除密钥后立即失效，用它创建的分享保留到过期。',
    'admin.apiKeyNamePh': '密钥名称，如：备份脚本', 'admin.apiKeyCreate': '创建密钥',
    'admin.apiKeyNewNote': '请现在复制保存这个密钥，之后不会再显示。', 'admin.apiCopy': '复制', 'admin.apiCopied': '已复制',
    'admin.apiKeysEmpty': '还没有 API 密钥。', 'admin.apiKeyNameNeeded': '请先填写密钥名称。',
    'admin.apiKeyMeta': '创建于 {created} · 调用 {n} 次 · 有效分享 {shares} 个',
    'admin.apiKeyLastUsed': '最近使用 {t}（{ip}）', 'admin.apiKeyNeverUsed': '从未使用',
    'admin.apiKeyDelete': '删除', 'admin.apiKeyDeleted': '密钥已删除。',
    'admin.apiKeyConfirmDelete': '删除密钥「{name}」？使用它的程序会立即无法调用，用它创建的分享保留。',
    'admin.apiKeyFailed': '操作失败：{msg}',
    'admin.apiDocTitle': 'API 使用说明', 'admin.apiDocBasics': '基本说明', 'admin.apiDocEndpoints': '接口列表',
    'admin.apiDocExamples': '示例', 'admin.apiDocResume': '断点续传（大文件）',
    'admin.apiDocFields': '分享对象的字段', 'admin.apiDocErrors': '状态码',
    'admin.apiColMethod': '方法', 'admin.apiColPath': '路径', 'admin.apiColDesc': '说明',
    'admin.apiLimits': '本服务器：单文件上限 {file}，文字上限 {text}，分享保留 {days} 天。', 'admin.apiLimitsNoFile': '本服务器：单文件不限大小，文字上限 {text}，分享保留 {days} 天。',
    'admin.apiAiTitle': '给 AI 看的版本',
    'admin.apiAiDesc': '为 AI agent / 大语言模型整理的精简版说明（英文，模型理解起来最准确）。把它和 API 密钥一起交给 AI agent，它就能自己上传、分享和提取文件。已经拿到密钥的 agent 也可以自己读取：<code>{url}</code>。',
    'admin.apiAiCopy': '复制给 AI', 'admin.apiAiDownload': '下载 .md', 'admin.apiAiShow': '查看全文', 'admin.apiAiHide': '收起全文',
    'admin.apiAiCopied': '已复制，粘贴到 agent 的指令 / 提示词里即可。',
    'admin.pwTitle': '修改管理员密码', 'admin.pwCurrent': '当前密码', 'admin.pwNew': '新密码', 'admin.pwConfirm': '确认新密码', 'admin.pwSave': '修改密码',
    'admin.pwFromEnv': '当前使用 .env 中的 SHAREWEB_ADMIN_PASSWORD。在这里修改后以新密码为准。', 'admin.pwChanged': '密码已在后台修改过，.env 中的 SHAREWEB_ADMIN_PASSWORD 不再生效。忘记密码时参见 README 中的「忘记管理员密码」。', 'admin.pwSignOut': '修改后，其他设备上的登录会全部退出。',
    'admin.pwNeedCurrent': '请输入当前密码', 'admin.pwTooShort': '新密码至少需要 {n} 个字符', 'admin.pwMismatch': '两次输入的新密码不一致', 'admin.pwSame': '新密码与当前密码相同', 'admin.pwWrongLeft': '密码错误，再错 {n} 次将暂时锁定', 'admin.pwLocked': '密码错误次数过多，请于 {t} 后再试', 'admin.pwDone': '密码已修改 ✓', 'admin.pwDoneOthers': '密码已修改 ✓ 已退出其他 {n} 处登录', 'admin.pwFailed': '修改失败：{msg}',
    'admin.trendTitle': '上传与下载', 'admin.trendUploads': '上传', 'admin.trendDownloads': '下载',
    'admin.days7': '7 天', 'admin.days14': '14 天', 'admin.days30': '30 天', 'admin.chartFailed': '图表数据加载失败：{msg}',
    'admin.typesTitle': '按类型的存储占用', 'admin.typesSub': '当前有效的共享，按占用大小', 'admin.typesEmpty': '暂无有效共享',
    'admin.typeCount': '{n} 个', 'admin.tipSize': '大小', 'admin.tipShare': '占比', 'admin.tipCount': '数量',
    'admin.cat.video': '视频', 'admin.cat.image': '图片', 'admin.cat.audio': '音频', 'admin.cat.archive': '压缩包',
    'admin.cat.document': '文档', 'admin.cat.app': '安装包', 'admin.cat.text': '文本', 'admin.cat.other': '其他',
    'admin.diskTitle': '磁盘空间', 'admin.diskSub': '磁盘总容量 {total}', 'admin.diskFree': '可用', 'admin.diskShares': 'ShareWeb 文件',
    'admin.diskOther': '系统及其他', 'admin.diskAvail': '可用空间', 'admin.diskWarn': '空间偏紧', 'admin.diskDanger': '空间即将用尽',
    'admin.geoTitle': '访客来源', 'admin.geoSub': '访客记录中的独立 IP 数，按国家/地区', 'admin.geoEmpty': '暂无访客记录',
    'admin.geoIps': '{n} 个 IP', 'admin.geoUnknown': '未知', 'admin.geoOther': '其他国家/地区',
    'admin.limitTitle': '单文件大小上限', 'admin.limitDesc': '访客可上传的单个文件最大大小。保存后立即生效，已保存的文件不受影响。',
    'admin.limitNone': '不限制', 'admin.save': '保存',
    'admin.limitCurrent': '当前生效：{v}', 'admin.limitCapacity': '磁盘剩余 {free}，服务器目前实际能接收的单个文件最大约 {cap}（始终保留 {reserve} 不写满）。',
    'admin.limitNoneNote': '不限制时，单个文件大小只受磁盘剩余空间约束。',
    'admin.limitOverCap': '所选上限超过了磁盘当前能容纳的大小，超过约 {cap} 的文件仍会上传失败。',
    'admin.limitInvalid': '请选择一个选项。', 'admin.limitSaved': '已保存，新上传立即按此上限执行。',
    'admin.limitGithub': '通过 GitHub 下载：1 GB 以内的文件一步完成解密，1 GB 到 2 GB 的文件需要多一步手动解密，更大的文件只能直接下载。',
    'admin.limitUnchanged': '没有需要保存的修改。',
    'admin.evictTitle': '空间不足时自动清理',
    'admin.evictDesc': '上传文件时如果磁盘剩余空间不够，按上传时间从最旧的文件开始删除，直到腾出足够的空间。已锁定的文件和文本共享不会被删除。',
    'admin.evictConfirm': '开启后，磁盘空间不足以存放正在上传的文件时，会自动永久删除最旧的文件，无法恢复。确定开启？',
    'admin.evictPool': '目前可被自动删除的文件：{n} 个，共 {size}。',
    'admin.evictMax': '开启后，服务器最多能接收约 {cap} 的单个文件。',
    'admin.evictOn': '已开启。', 'admin.evictOff': '已关闭。',
    'admin.codeTitle': '提取码位数',
    'admin.codeDesc': '提取码由字母和数字组成。只影响新分享；已发出的提取码在分享到期前照常可用。',
    'admin.codeChars': '{n} 位',
    'admin.code4': '约 100 万种组合。本站对输错有频率限制，但拿到服务器数据的人大约一分钟就能算出 4 位提取码，所以它不能让文件对服务器保密。',
    'admin.code6': '约 10 亿种组合。从服务器数据算出一个提取码，用 1000 个处理器核心约需 15 小时。更好，但仍不足以让文件对服务器保密。',
    'admin.code8': '约 1 万亿种组合（推荐）。从服务器数据算出一个提取码，用 1000 个处理器核心约需 2 年，提取码和链接一样私密。',
    'admin.codeSaved': '已保存，新分享使用 {n} 位提取码。',
    'admin.codeBoxes': '首页取件框显示 {n} 格（仍在使用的最长提取码）。',
    'admin.limitEvictNote': '超出磁盘剩余空间的部分，会在上传时自动删除最旧的文件来腾出（总共最多约 {cap}）。',
  },
});
const t = I18N.t, S = I18N.span, setKey = I18N.setKey;
const $ = s => document.querySelector(s);

// Call an admin endpoint; with a body, it's sent as JSON (POST by default)
async function api(url, body, method = 'POST') {
  const opt = body === undefined ? {} : { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
  const r = await fetch(url, opt);
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    // Show the server's error message as-is; otherwise a local string (remembering the key so it updates in place when the language changes).
    const err = new Error(d.detail || d.error || t('admin.requestFailed'));
    if (!d.detail && !d.error) err.i18nKey = 'admin.requestFailed';
    throw err;
  }
  return d;
}

function renderStats(d) {
  $('#activeShares').textContent = d.active_shares ?? 0;
  $('#fileCount').textContent = d.file_count ?? 0;
  $('#fileBytes').textContent = fmtSize(d.file_bytes);
  $('#todayUploads').textContent = d.today_uploads ?? 0;
  $('#todayDownloads').textContent = d.today_downloads ?? 0;
  $('#blacklistCount').textContent = d.blacklist ?? 0;
}

// ---- Visitors and blocklist: list + tick to block/unblock ----
let visItems = [];
const visSelected = new Set();
const visState = (() => {
  try { const v = JSON.parse(localStorage.getItem('sw-admin-vis')); if (v && v.key && v.dir && v.filter) return v; } catch (e) {}
  return { key: 'last', dir: 'desc', filter: 'all' };
})();
// IP sorting: IPv4 first, compared numerically; then IPv6, compared as text
const ipKey = ip => ip.includes(':') ? [1, ip] : [0, ip.split('.').reduce((a, n) => a * 256 + Number(n), 0)];
const VIS_SORTERS = {
  last: (a, b) => (a.last_seen || '').localeCompare(b.last_seen || ''),
  first: (a, b) => (a.first_seen || '').localeCompare(b.first_seen || ''),
  hits: (a, b) => (a.hits || 0) - (b.hits || 0),
  ip: (a, b) => { const x = ipKey(a.ip), y = ipKey(b.ip); return x[0] - y[0] || (x[0] ? x[1].localeCompare(y[1]) : x[1] - y[1]); },
  country: (a, b) => (a.geo?.country_code || '~').localeCompare(b.geo?.country_code || '~') || VIS_SORTERS.ip(a, b),
};
function visView() {
  const sign = visState.dir === 'asc' ? 1 : -1;
  const cmp = VIS_SORTERS[visState.key] || VIS_SORTERS.last;
  return visItems.filter(x => visState.filter !== 'blocked' || x.blocked).sort((a, b) => sign * cmp(a, b) || VIS_SORTERS.ip(a, b));
}
function saveVis() { try { localStorage.setItem('sw-admin-vis', JSON.stringify(visState)); } catch (e) {} }
// Country names switch with the page language in place (the data has both English and Chinese names)
function geoName(g) { return I18N.lang === 'zh' ? (g.country_zh || g.country_en) : (g.country_en || g.country_zh); }
function geoHtml(x) {
  const g = x.geo || {};
  if (!g.country_code && !g.asn) {
    const priv = /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|::1$|f[cd])/i.test(x.ip);
    return S(priv ? 'admin.visPrivate' : 'admin.visUnknownGeo');
  }
  const parts = [];
  if (g.country_code) parts.push(`<span class="geo-name" data-en="${esc(g.country_en || '')}" data-zh="${esc(g.country_zh || '')}">${esc(geoName(g))}</span> (${esc(g.country_code)})`);
  if (g.asn) parts.push(`AS${g.asn}${g.as_org ? ' ' + esc(g.as_org) : ''}`);
  return parts.join(' · ');
}
document.addEventListener('langchange', () => {
  document.querySelectorAll('.geo-name').forEach(el => { el.textContent = (I18N.lang === 'zh' ? el.dataset.zh : el.dataset.en) || el.dataset.en || el.dataset.zh; });
});
function updateVisSelection() {
  const boxes = [...document.querySelectorAll('#visRows input[data-ip]')];
  boxes.forEach(b => b.closest('.file-row').classList.toggle('selected', b.checked));
  const visible = new Set(boxes.map(b => b.dataset.ip));
  const n = [...visSelected].filter(ip => visible.has(ip)).length;
  const all = $('#visSelectAll');
  all.checked = boxes.length > 0 && n === boxes.length;
  all.indeterminate = n > 0 && n < boxes.length;
  all.disabled = boxes.length === 0;
  $('#blockSelected').disabled = n === 0;
  $('#allowSelected').disabled = n === 0;
  if (n) setKey($('#visSelCount'), 'admin.selected', { n }); else setKey($('#visSelCount'), null);
}
function renderVisitors(items) {
  if (items) {
    visItems = items;
    const ips = new Set(items.map(x => x.ip));
    [...visSelected].forEach(ip => { if (!ips.has(ip)) visSelected.delete(ip); });
  }
  const blockedN = visItems.filter(x => x.blocked).length;
  setKey($('#visSummary'), 'admin.visSummary', { n: visItems.length, b: blockedN });
  const view = visView();
  // Entries hidden by the filter don't stay ticked, to avoid mistakes
  const shown = new Set(view.map(x => x.ip));
  [...visSelected].forEach(ip => { if (!shown.has(ip)) visSelected.delete(ip); });
  const box = $('#visRows');
  if (!view.length) {
    box.innerHTML = `<div class="file-empty muted">${S(visState.filter === 'blocked' ? 'admin.visEmptyBlocked' : 'admin.visEmpty')}</div>`;
    updateVisSelection();
    return;
  }
  box.innerHTML = view.map(x => `
    <div class="file-row" title="${esc(x.user_agent || '')}">
      <input type="checkbox" data-ip="${esc(x.ip)}" ${visSelected.has(x.ip) ? 'checked' : ''} aria-label="${esc(x.ip)}">
      <div class="file-main">
        <div class="file-top">
          <span><span class="vis-ip">${esc(x.ip)}</span>${x.blocked ? `<span class="tag gone">${S('admin.visTagBlocked')}</span>` : ''}${x.is_me ? `<span class="tag me">${S('admin.visTagMe')}</span>` : ''}</span>
          <span class="vis-hits">${S('admin.visHits', { n: x.hits || 0 })}</span>
        </div>
        <div class="meta">${geoHtml(x)}</div>
        <div class="meta">${x.last_seen ? `${S('admin.visLast', { d: { date: x.last_seen } })} · ${S('admin.visFirst', { d: { date: x.first_seen } })}${x.last_path ? ` · <code>${esc(x.last_path)}</code>` : ''}` : S('admin.visNeverSeen')}${x.blocked && x.block_reason ? ` · ${S('admin.visReason', { r: x.block_reason })}` : ''}</div>
      </div>
    </div>`).join('');
  updateVisSelection();
}
function renderVisControls() {
  $('#visSortKey').value = visState.key;
  $('#visFilter').value = visState.filter;
  const b = $('#visSortDir');
  b.innerHTML = visState.dir === 'asc' ? ARROW_UP : ARROW_DOWN;
  const key = visState.dir === 'asc' ? 'admin.sortAsc' : 'admin.sortDesc';
  b.dataset.i18nTitle = key; b.title = t(key); b.setAttribute('aria-label', t(key));
}
async function loadVisitors() {
  try {
    const d = await api('/api/admin/visitors');
    renderVisitors(d.items || []);
  } catch (e) {
    $('#visRows').innerHTML = '';
    setKey($('#visSummary'), 'admin.visLoadFailed', { msg: e.message });
  }
}
async function blockOrAllow(block, ips, reason) {
  if (!ips.length) return;
  try {
    const d = await api(block ? '/api/admin/visitors/block' : '/api/admin/visitors/allow', reason ? { ips, reason } : { ips });
    if (block && d.skipped_self) setKey($('#visMsg'), 'admin.visBlockedSelf', { n: d.blocked, ip: visItems.find(x => x.is_me)?.ip || '' });
    else if (block) setKey($('#visMsg'), 'admin.visBlocked', { n: d.blocked });
    else setKey($('#visMsg'), 'admin.visAllowed', { n: d.allowed });
    visSelected.clear();
  } catch (e) {
    setKey($('#visMsg'), 'admin.visFailed', { msg: e.message });
  }
  load().catch(() => {});
}
$('#visRows').addEventListener('change', e => {
  const cb = e.target.closest('input[data-ip]');
  if (!cb) return;
  if (cb.checked) visSelected.add(cb.dataset.ip); else visSelected.delete(cb.dataset.ip);
  updateVisSelection();
});
$('#visRows').addEventListener('click', e => {
  if (e.target.closest('a, input')) return;
  const cb = e.target.closest('.file-row')?.querySelector('input[data-ip]');
  if (!cb) return;
  cb.checked = !cb.checked;
  cb.dispatchEvent(new Event('change', { bubbles: true }));
});
$('#visSelectAll').addEventListener('change', e => {
  document.querySelectorAll('#visRows input[data-ip]').forEach(cb => {
    cb.checked = e.target.checked;
    if (cb.checked) visSelected.add(cb.dataset.ip); else visSelected.delete(cb.dataset.ip);
  });
  updateVisSelection();
});
$('#visSortKey').addEventListener('change', e => { visState.key = e.target.value; saveVis(); renderVisitors(); });
$('#visFilter').addEventListener('change', e => { visState.filter = e.target.value; saveVis(); renderVisitors(); });
$('#visSortDir').addEventListener('click', () => { visState.dir = visState.dir === 'asc' ? 'desc' : 'asc'; saveVis(); renderVisControls(); renderVisitors(); });
$('#blockSelected').onclick = () => blockOrAllow(true, [...visSelected]);
$('#allowSelected').onclick = () => blockOrAllow(false, [...visSelected]);

// ---- Files: list + tick to delete ----
const selected = new Set();

function updateSelection() {
  const boxes = [...document.querySelectorAll('#fileList input[data-id]')];
  boxes.forEach(b => b.closest('.file-row').classList.toggle('selected', b.checked));
  const n = selected.size;
  const all = $('#selectAll');
  all.checked = boxes.length > 0 && n === boxes.length;
  all.indeterminate = n > 0 && n < boxes.length;
  all.disabled = boxes.length === 0;
  $('#deleteSelected').disabled = n === 0;
  $('#lockSelected').disabled = n === 0;
  $('#unlockSelected').disabled = n === 0;
  if (n) setKey($('#selCount'), 'admin.selected', { n }); else setKey($('#selCount'), null);
}

// Sorting happens in the browser; the choice is remembered on this device (default when localStorage is unavailable: newest first)
let fileItems = [];
const sortState = (() => {
  try { const v = JSON.parse(localStorage.getItem('sw-admin-sort')); if (v && v.key && v.dir) return v; } catch (e) {}
  return { key: 'date', dir: 'desc' };
})();
// Names: symbols → digits → English A-Z (case-insensitive) → Chinese and other scripts (Chinese by pinyin), matching File Explorer on Chinese Windows.
// The browser's Intl.Collator can't reorder scripts (zh puts Chinese before English), so group by the first character before comparing.
const collator = new Intl.Collator('zh-CN', { numeric: true, sensitivity: 'base' });
const nameGroup = s => {
  const ch = s.trim().charAt(0);
  if (!/[\p{L}\p{N}]/u.test(ch)) return 0;
  if (/\p{N}/u.test(ch)) return 1;
  if (/[a-z]/i.test(ch)) return 2;
  return 3;
};
const nameCompare = (a, b) => nameGroup(a) - nameGroup(b) || collator.compare(a, b);
const extOf = n => { const i = n.lastIndexOf('.'); return i > 0 ? n.slice(i + 1).toLowerCase() : ''; };
const SORTERS = {
  date: (a, b) => (a.created_at || '').localeCompare(b.created_at || ''),
  size: (a, b) => (a.size || 0) - (b.size || 0),
  type: (a, b) => nameCompare(extOf(a.filename || ''), extOf(b.filename || '')) || nameCompare(a.filename || '', b.filename || ''),
  name: (a, b) => nameCompare(a.filename || '', b.filename || ''),
};
function sortedItems() {
  const cmp = SORTERS[sortState.key] || SORTERS.date;
  const sign = sortState.dir === 'asc' ? 1 : -1;
  return [...fileItems].sort((a, b) => sign * cmp(a, b) || (b.id - a.id));
}
const ARROW_DOWN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';
const ARROW_UP = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
function renderSortControls() {
  $('#sortKey').value = sortState.key;
  const b = $('#sortDir');
  b.innerHTML = sortState.dir === 'asc' ? ARROW_UP : ARROW_DOWN;
  const key = sortState.dir === 'asc' ? 'admin.sortAsc' : 'admin.sortDesc';
  b.dataset.i18nTitle = key; b.title = t(key); b.setAttribute('aria-label', t(key));
}
function saveSort() { try { localStorage.setItem('sw-admin-sort', JSON.stringify(sortState)); } catch (e) {} }
$('#sortKey').addEventListener('change', e => { sortState.key = e.target.value; saveSort(); renderFiles(); });
$('#sortDir').addEventListener('click', () => { sortState.dir = sortState.dir === 'asc' ? 'desc' : 'asc'; saveSort(); renderSortControls(); renderFiles(); });
document.addEventListener('langchange', () => { const b = $('#sortDir'); b.setAttribute('aria-label', b.title); });
renderSortControls();

function renderFiles(items) {
  if (items) fileItems = items;
  items = sortedItems();
  const box = $('#fileRows');
  // After refreshing, only ticks on entries that still exist are kept
  const ids = new Set(items.map(x => String(x.id)));
  [...selected].forEach(id => { if (!ids.has(id)) selected.delete(id); });
  const total = items.reduce((a, x) => a + (x.size || 0), 0);
  setKey($('#filesSummary'), 'admin.filesSummary', { n: items.length, size: fmtSize(total) });
  if (!items.length) {
    box.innerHTML = `<div class="file-empty muted">${S('admin.filesEmpty')}</div>`;
    updateSelection();
    return;
  }
  box.innerHTML = items.map(x => `
    <div class="file-row">
      <input type="checkbox" data-id="${x.id}" ${selected.has(String(x.id)) ? 'checked' : ''} aria-label="${esc(x.filename || t('admin.e2eName'))}">
      <div class="file-main">
        <div class="file-top">
          <span><a class="file-name" href="/share/${encodeURIComponent(x.token)}" target="_blank" rel="noopener">${x.e2e ? S('admin.e2eName') : esc(x.filename)}</a>${x.e2e ? `<span class="tag">${S('admin.tagE2E')}</span>` : ''}${x.locked ? `<span class="tag lock">${S('admin.tagLocked')}</span>` : ''}${x.expired ? `<span class="tag warn">${S('admin.tagExpired')}</span>` : ''}${x.github ? `<span class="tag">${S('admin.tagGithub')}</span>` : ''}${x.one_time && !x.locked ? `<span class="tag warn">${S('admin.tagOnce')}</span>` : ''}</span>
          <span class="file-size">${fmtSize(x.size)}</span>
        </div>
        <div class="meta">${S('admin.fileUploaded', { d: { date: x.created_at } })} · ${x.locked ? S('admin.fileLockedExpiry', { d: { date: x.expires_at || '' } }) : S('admin.fileExpires', { d: { date: x.expires_at || '' } })} · ${S('admin.fileDownloads', { n: x.download_count })} · ${S('admin.fileCode', { c: x.code || '-' })}</div>
      </div>
    </div>`).join('');
  updateSelection();
}

async function loadFiles() {
  try {
    const d = await api('/api/admin/files');
    renderFiles(d.items || []);
  } catch (e) {
    $('#fileRows').innerHTML = '';
    setKey($('#filesSummary'), 'admin.filesLoadFailed', { msg: e.message });
  }
}

$('#fileList').addEventListener('change', e => {
  const cb = e.target.closest('input[data-id]');
  if (!cb) return;
  if (cb.checked) selected.add(cb.dataset.id); else selected.delete(cb.dataset.id);
  updateSelection();
});
// Clicking anywhere on the row ticks it (except the file name link)
$('#fileList').addEventListener('click', e => {
  if (e.target.closest('a, input')) return;
  const cb = e.target.closest('.file-row')?.querySelector('input[data-id]');
  if (!cb) return;
  cb.checked = !cb.checked;
  cb.dispatchEvent(new Event('change', { bubbles: true }));
});
$('#selectAll').addEventListener('change', e => {
  document.querySelectorAll('#fileList input[data-id]').forEach(cb => {
    cb.checked = e.target.checked;
    if (cb.checked) selected.add(cb.dataset.id); else selected.delete(cb.dataset.id);
  });
  updateSelection();
});
$('#deleteSelected').onclick = async () => {
  const ids = [...selected].map(Number);
  if (!ids.length) return;
  const lockedN = fileItems.filter(x => x.locked && selected.has(String(x.id))).length;
  if (lockedN === ids.length) { setKey($('#cleanupMsg'), 'admin.allLocked'); return; }
  const ask = lockedN ? t('admin.confirmSelectedSkip', { n: ids.length, m: lockedN }) : t('admin.confirmSelected', { n: ids.length });
  if (!confirm(ask)) return;
  const btn = $('#deleteSelected');
  btn.disabled = true;
  setKey($('#cleanupMsg'), 'admin.working');
  try {
    const d = await api('/api/admin/files/delete', { ids });
    // Locked files that were skipped stay ticked; the rest are cleared
    [...selected].forEach(id => { if (!fileItems.some(x => String(x.id) === id && x.locked)) selected.delete(id); });
    if (d.skipped_locked) setKey($('#cleanupMsg'), 'admin.cleanedSkipped', { n: d.removed, size: fmtSize(d.removed_bytes), m: d.skipped_locked });
    else setKey($('#cleanupMsg'), 'admin.cleaned', { n: d.removed, size: fmtSize(d.removed_bytes) });
  } catch (e) {
    setKey($('#cleanupMsg'), 'admin.cleanFailed', { msg: e.message });
  }
  load().catch(() => {});
};

async function setLocked(locked) {
  const ids = [...selected].map(Number);
  if (!ids.length) return;
  try {
    const d = await api('/api/admin/files/lock', { ids, locked });
    setKey($('#cleanupMsg'), locked ? 'admin.lockedDone' : 'admin.unlockedDone', { n: d.changed });
  } catch (e) {
    setKey($('#cleanupMsg'), 'admin.lockFailed', { msg: e.message });
  }
  load().catch(() => {});
}
$('#lockSelected').onclick = () => setLocked(true);
$('#unlockSelected').onclick = () => setLocked(false);

// ---- External API: key management; the documentation is static content in admin.html, and this only fills in this site's address and current limits ----
async function loadApiKeys() {
  const { keys } = await api('/api/admin/api-keys');
  $('#apiKeys').innerHTML = keys.length ? keys.map(k => `
    <div class="api-key-row">
      <div class="api-key-main">
        <div class="api-key-name"><b>${esc(k.name)}</b><code>${esc(k.prefix)}…</code></div>
        <div class="meta">${S('admin.apiKeyMeta', { created: { date: k.created_at }, n: k.use_count, shares: k.share_count })}</div>
        <div class="meta">${k.last_used_at ? S('admin.apiKeyLastUsed', { t: { date: k.last_used_at }, ip: k.last_ip || '-' }) : S('admin.apiKeyNeverUsed')}</div>
      </div>
      <button type="button" class="link api-key-del" data-id="${k.id}" data-name="${esc(k.name)}">${S('admin.apiKeyDelete')}</button>
    </div>`).join('') : `<p class="meta">${S('admin.apiKeysEmpty')}</p>`;
}
$('#apiKeyCreate').onclick = async () => {
  const name = $('#apiKeyName').value.trim();
  if (!name) { setKey($('#apiKeyMsg'), 'admin.apiKeyNameNeeded'); $('#apiKeyName').focus(); return; }
  setKey($('#apiKeyMsg'), null);
  try {
    const k = await api('/api/admin/api-keys', { name });
    $('#apiKeyValue').textContent = k.key;
    $('#apiKeyNew').classList.remove('hidden');
    setKey($('#apiKeyCopy'), 'admin.apiCopy');
    $('#apiKeyName').value = '';
  } catch (e) {
    setKey($('#apiKeyMsg'), 'admin.apiKeyFailed', { msg: e.message });
  }
  loadApiKeys().catch(() => {});
};
$('#apiKeyName').addEventListener('keydown', e => { if (e.key === 'Enter') $('#apiKeyCreate').click(); });
$('#apiKeyCopy').onclick = async () => {
  if (await copy($('#apiKeyValue').textContent)) setKey($('#apiKeyCopy'), 'admin.apiCopied');
};
$('#apiKeys').addEventListener('click', async e => {
  const btn = e.target.closest('.api-key-del');
  if (!btn || !confirm(t('admin.apiKeyConfirmDelete', { name: btn.dataset.name }))) return;
  try {
    await api('/api/admin/api-keys/' + btn.dataset.id, {}, 'DELETE');
    setKey($('#apiKeyMsg'), 'admin.apiKeyDeleted');
  } catch (e) {
    setKey($('#apiKeyMsg'), 'admin.apiKeyFailed', { msg: e.message });
  }
  loadApiKeys().catch(() => {});
});
document.querySelectorAll('.api-origin').forEach(el => { el.textContent = location.origin; });
// Version for AI: generated by the server from the current settings (same as /api/v1/llms.txt)
let llmDoc = '';
async function loadLlmDoc() {
  const r = await fetch('/api/admin/llm-doc');
  if (!r.ok) throw new Error('llm doc');
  llmDoc = await r.text();
  $('#apiAiDoc').textContent = llmDoc;
}
setKey($('#apiAiDesc'), 'admin.apiAiDesc', { url: location.origin + '/api/v1/llms.txt' }, true);
$('#apiAiCopy').onclick = async () => {
  if (llmDoc && await copy(llmDoc)) setKey($('#apiAiMsg'), 'admin.apiAiCopied');
};
$('#apiAiDownload').onclick = () => {
  if (!llmDoc) return;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([llmDoc], { type: 'text/markdown;charset=utf-8' }));
  a.download = 'shareweb-api.md';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$('#apiAiToggle').onclick = () => {
  const open = $('#apiAiDoc').classList.toggle('hidden') === false;
  $('#apiAiToggle').setAttribute('aria-expanded', open);
  setKey($('#apiAiToggle'), open ? 'admin.apiAiHide' : 'admin.apiAiShow');
};
// "Copy" buttons at the top right of the code samples
document.querySelectorAll('.api-code').forEach(pre => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'pref-btn api-copy';
  setKey(b, 'admin.apiCopy');
  b.onclick = async () => {
    const code = [...pre.childNodes].filter(n => n !== b).map(n => n.textContent).join('');
    if (await copy(code)) { setKey(b, 'admin.apiCopied'); setTimeout(() => setKey(b, 'admin.apiCopy'), 1500); }
  };
  pre.appendChild(b);
});
// The limits in "How to use the API": re-read when the page opens, when data refreshes, and after the max file size changes under Advanced
function loadApiLimits() {
  return fetch('/api/config', { cache: 'no-store' }).then(r => r.json()).then(c => {
    const vars = { text: fmtSize(c.max_text_bytes), days: c.retention_days };
    if (c.max_upload_bytes == null) setKey($('#apiLimits'), 'admin.apiLimitsNoFile', vars);
    else setKey($('#apiLimits'), 'admin.apiLimits', { file: fmtSize(c.max_upload_bytes), ...vars });
  }).catch(() => {});
}
loadApiLimits();

const TZ = new Date().getTimezoneOffset();

// Refresh all data; throws when the stats endpoint fails (not logged in / session expired)
async function load() {
  renderStats(await api('/api/admin/stats?tz=' + TZ));
  await Promise.all([loadVisitors(), loadFiles(), loadOverview(), loadSettings(), loadApiKeys(), loadLlmDoc(), loadApiLimits()]);
}

function showPanel(on) {
  $('#loginCard').classList.toggle('hidden', on);
  $('#panel').classList.toggle('hidden', !on);
  $('#logout').classList.toggle('hidden', !on);
  if (on) revealActiveNav();
}

// When the page opens: show the admin panel if logged in, else the login box
async function checkAuth() {
  try {
    await load();
    showPanel(true);
  } catch (e) {
    showPanel(false);
  }
}

// Messages for a wrong password / being locked after too many attempts (shared by login and password change)
function pwFailKey(r, d) {
  if (r.status === 429) return ['admin.pwLocked', { t: { date: d.locked_until } }];
  if (d.remaining) return ['admin.pwWrongLeft', { n: d.remaining }];
  return null;
}
$('#login').onclick = async () => {
  setKey($('#loginErr'), null);
  try {
    const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: $('#adminPw').value }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) {
      const [key, args] = pwFailKey(r, d) || ['admin.loginFailed'];
      setKey($('#loginErr'), key, args);
      $('#adminPw').select();
      return;
    }
  } catch (e) {
    setKey($('#loginErr'), 'admin.loginFailed');
    return;
  }
  showPanel(true);
  load().catch(() => {});
};

$('#adminPw').addEventListener('keydown', e => { if (e.key === 'Enter') $('#login').click(); });

$('#logout').onclick = async () => {
  await api('/api/admin/logout', {});
  location.reload();
};

// Adding by hand uses the same block endpoint (checks the IP format, and won't block yourself)
$('#blAdd').onclick = async () => {
  const ip = $('#blIp').value.trim();
  if (!ip) return;
  await blockOrAllow(true, [ip], $('#blReason').value.trim() || 'manual blacklist');
  $('#blIp').value = '';
  $('#blReason').value = '';
};

document.querySelectorAll('.cleanup-btn').forEach(btn => {
  btn.onclick = async () => {
    const days = btn.dataset.days === 'all' ? null : Number(btn.dataset.days);
    const msg = days === null ? t('admin.confirmAll') : t('admin.confirmDays', { n: days });
    if (!confirm(msg)) return;
    setKey($('#cleanupMsg'), 'admin.working');
    try {
      const d = await api('/api/admin/cleanup', { days });
      setKey($('#cleanupMsg'), 'admin.cleaned', { n: d.removed, size: fmtSize(d.removed_bytes) });
      load().catch(() => {});
    } catch (e) {
      setKey($('#cleanupMsg'), 'admin.cleanFailed', { msg: e.message });
    }
  };
});

// ---- Side menu: switch views by #hash; stays on the current page after reload ----
// The tab list comes from the .admin-view elements on the page; adding a tab only needs HTML (the first one is the default)
const VIEWS = [...document.querySelectorAll('.admin-view')].map(el => el.dataset.view);
// On narrow screens the menu is a horizontally scrolling row: scroll the current item to the middle (only the menu scrolls, not the page).
// Widths can't be measured while the panel isn't shown yet (login box), so showPanel calls this again after login
function revealActiveNav() {
  const nav = $('.admin-nav'), a = nav.querySelector('a.active');
  if (a && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: a.offsetLeft - nav.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
}
function showView() {
  const v = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : VIEWS[0];
  document.querySelectorAll('.admin-nav a').forEach(a => {
    const on = a.dataset.view === v;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  revealActiveNav();
  document.querySelectorAll('.admin-view').forEach(el => el.classList.toggle('active', el.dataset.view === v));
  hideTip();
}
window.addEventListener('hashchange', showView);

// ---- Overview charts: hand-drawn SVG, no external libraries ----
let overview = null;
const trendState = (() => {
  try { const v = Number(localStorage.getItem('sw-admin-days')); if ([7, 14, 30].includes(v)) return { days: v }; } catch (e) {}
  return { days: 14 };
})();

const tip = $('#chartTip');
function showTip(html, x, y) {
  tip.innerHTML = html;
  tip.classList.remove('hidden');
  const r = tip.getBoundingClientRect();
  let left = x + 14, top = y + 14;
  if (left + r.width > innerWidth - 8) left = x - r.width - 14;
  if (top + r.height > innerHeight - 8) top = y - r.height - 14;
  tip.style.left = Math.max(8, left) + 'px';
  tip.style.top = Math.max(8, top) + 'px';
}
function hideTip() { tip.classList.add('hidden'); }
const tipRow = (key, label, value) => `<div class="tip-row"><span>${key ? `<i class="key dot ${key}"></i>` : ''}${esc(label)}</span><span>${esc(value)}</span></div>`;

// Round the axis: the maximum goes up to 1/2/5×10^n, ticks are integers
function niceTicks(max, count = 4) {
  if (max <= 0) return [0, 1];
  const raw = max / count, mag = 10 ** Math.floor(Math.log10(raw));
  const step = Math.max(1, [1, 2, 5, 10].map(m => m * mag).find(s => s >= raw));
  const top = Math.ceil(max / step) * step;
  const out = [];
  for (let v = 0; v <= top + 1e-9; v += step) out.push(v);
  return out;
}
const compact = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K' : String(n);
const locale = () => I18N.lang === 'zh' ? 'zh-CN' : 'en-US';
const dayLabel = (iso, opts) => new Date(iso + 'T00:00:00').toLocaleDateString(locale(), opts);

function renderTrend() {
  const box = $('#trendChart');
  const data = overview?.trend;
  if (!data) return;
  const W = Math.max(280, box.clientWidth), H = 230;
  const m = { l: 34, r: 30, t: 12, b: 26 };
  const iw = W - m.l - m.r, ih = H - m.t - m.b;
  const ticks = niceTicks(Math.max(...data.map(d => Math.max(d.uploads, d.downloads))));
  const top = ticks[ticks.length - 1];
  const x = i => m.l + (data.length === 1 ? iw / 2 : i * iw / (data.length - 1));
  const y = v => m.t + ih - v / top * ih;
  const line = k => data.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(d[k]).toFixed(1)}`).join('');
  // x-axis dates: at most about 7, the last day always shown
  const every = Math.ceil(data.length / Math.max(2, Math.floor(iw / 70)));
  const xl = data.map((d, i) => ((data.length - 1 - i) % every === 0) ? `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${esc(dayLabel(d.date, { month: 'numeric', day: 'numeric' }))}</text>` : '').join('');
  const yl = ticks.map(v => `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}"/>`).join('');
  const yt = ticks.map(v => `<text x="${m.l - 8}" y="${y(v) + 4}" text-anchor="end">${compact(v)}</text>`).join('');
  // End value labels: only when the two lines end far enough apart; otherwise leave it to the legend and tooltip
  const last = data[data.length - 1], lx = x(data.length - 1);
  const ends = Math.abs(y(last.uploads) - y(last.downloads)) >= 14
    ? `<text class="lbl" x="${lx + 8}" y="${y(last.uploads) + 4}">${last.uploads}</text><text class="lbl" x="${lx + 8}" y="${y(last.downloads) + 4}">${last.downloads}</text>` : '';
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(t('admin.trendTitle'))}">
    <g class="grid">${yl}</g>${yt}${xl}
    <path d="${line('downloads')}" fill="none" stroke="var(--s2)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="${line('uploads')}" fill="none" stroke="var(--s1)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${lx}" cy="${y(last.downloads)}" r="4" fill="var(--s2)" stroke="var(--card)" stroke-width="2"/>
    <circle cx="${lx}" cy="${y(last.uploads)}" r="4" fill="var(--s1)" stroke="var(--card)" stroke-width="2"/>
    ${ends}
    <g class="hover hidden"><line class="xhair" y1="${m.t}" y2="${m.t + ih}"/><circle class="h2" r="4.5" fill="var(--s2)" stroke="var(--card)" stroke-width="2"/><circle class="h1" r="4.5" fill="var(--s1)" stroke="var(--card)" stroke-width="2"/></g>
    <rect class="hit" x="${m.l}" y="0" width="${iw}" height="${H - m.b}"/>
  </svg>`;
  const svg = box.firstElementChild, hover = svg.querySelector('.hover');
  const move = e => {
    const r = svg.getBoundingClientRect();
    const px = (e.clientX - r.left) * W / r.width;
    const i = Math.max(0, Math.min(data.length - 1, Math.round((px - m.l) / (iw / Math.max(1, data.length - 1)))));
    const d = data[i];
    hover.classList.remove('hidden');
    hover.querySelector('.xhair').setAttribute('x1', x(i)); hover.querySelector('.xhair').setAttribute('x2', x(i));
    hover.querySelector('.h1').setAttribute('cx', x(i)); hover.querySelector('.h1').setAttribute('cy', y(d.uploads));
    hover.querySelector('.h2').setAttribute('cx', x(i)); hover.querySelector('.h2').setAttribute('cy', y(d.downloads));
    showTip(`<b>${esc(dayLabel(d.date, { month: 'short', day: 'numeric', weekday: 'short' }))}</b>${tipRow('s1', t('admin.trendUploads'), d.uploads)}${tipRow('s2', t('admin.trendDownloads'), d.downloads)}`, e.clientX, e.clientY);
  };
  const hit = svg.querySelector('.hit');
  hit.addEventListener('pointermove', move);
  hit.addEventListener('pointerdown', move);
  hit.addEventListener('pointerleave', () => { hover.classList.add('hidden'); hideTip(); });
}

// Measure text width; truncate labels that don't fit with an ellipsis (the full name is in the tooltip)
const measureCtx = document.createElement('canvas').getContext('2d');
function textWidth(s, size) {
  measureCtx.font = `${size}px ${getComputedStyle(document.body).fontFamily}`;
  return measureCtx.measureText(s).width;
}
function fitText(s, size, max) {
  if (textWidth(s, size) <= max) return s;
  while (s.length > 1 && textWidth(s + '…', size) > max) s = s.slice(0, -1);
  return s + '…';
}

// Horizontal bar chart (single series): rows = [{label, value, text, tip}]
function renderBars(box, rows, emptyKey) {
  if (!rows.length) { box.innerHTML = `<div class="chart-empty muted">${S(emptyKey)}</div>`; return; }
  const W = Math.max(280, box.clientWidth), rowH = 34, bar = 18;
  const labelMax = Math.round(W * 0.3);
  const labelW = Math.min(labelMax, Math.max(...rows.map(r => textWidth(r.label, 13))) + 14);
  const valueW = Math.min(150, Math.max(...rows.map(r => textWidth(r.text, 11.5))) + 12);
  const iw = W - labelW - valueW - 8, max = Math.max(...rows.map(r => r.value)) || 1;
  const H = rows.length * rowH;
  const body = rows.map((r, i) => {
    const y0 = i * rowH + (rowH - bar) / 2, w = Math.max(2, r.value / max * iw), x0 = labelW, rr = Math.min(4, w / 2);
    // Rounded only at the end; square on the baseline side
    const path = `M${x0},${y0}H${x0 + w - rr}Q${x0 + w},${y0} ${x0 + w},${y0 + rr}V${y0 + bar - rr}Q${x0 + w},${y0 + bar} ${x0 + w - rr},${y0 + bar}H${x0}Z`;
    return `<g data-i="${i}"><rect class="hit" x="0" y="${i * rowH}" width="${W}" height="${rowH}"/>
      <text class="cat" x="0" y="${y0 + bar / 2 + 4.5}">${esc(fitText(r.label, 13, labelW - 10))}</text>
      <path d="${path}" fill="${r.color || 'var(--s1)'}" pointer-events="none"/>
      <text class="lbl" x="${x0 + w + 8}" y="${y0 + bar / 2 + 4}" pointer-events="none">${esc(r.text)}</text></g>`;
  }).join('');
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${body}</svg>`;
  box.querySelectorAll('g[data-i]').forEach(g => {
    const r = rows[Number(g.dataset.i)];
    const move = e => showTip(r.tip, e.clientX, e.clientY);
    g.addEventListener('pointermove', move);
    g.addEventListener('pointerdown', move);
    g.addEventListener('pointerleave', hideTip);
  });
}

function renderTypes() {
  const types = overview?.types;
  if (!types) return;
  const total = types.reduce((a, x) => a + x.bytes, 0) || 1;
  renderBars($('#typesChart'), types.map(x => {
    const label = t('admin.cat.' + x.category);
    const pct = (x.bytes / total * 100).toFixed(x.bytes / total < 0.01 ? 2 : 1);
    return {
      label, value: x.bytes, text: `${fmtSize(x.bytes)} · ${t('admin.typeCount', { n: x.count })}`,
      tip: `<b>${esc(label)}</b>${tipRow('', t('admin.tipSize'), fmtSize(x.bytes))}${tipRow('', t('admin.tipShare'), pct + '%')}${tipRow('', t('admin.tipCount'), x.count)}`,
    };
  }), 'admin.typesEmpty');
}

function renderGeo() {
  const list = overview?.countries;
  if (!list) return;
  // The top 7 countries are shown individually, the rest merged into "Other"
  const head = list.slice(0, 7), rest = list.slice(7);
  const rows = head.map(c => ({ label: c.code ? (I18N.lang === 'zh' ? (c.zh || c.en) : (c.en || c.zh)) || c.code : t('admin.geoUnknown'), code: c.code, ips: c.ips, hits: c.hits }));
  if (rest.length) rows.push({ label: t('admin.geoOther'), code: '', ips: rest.reduce((a, c) => a + c.ips, 0), hits: rest.reduce((a, c) => a + c.hits, 0), other: true });
  renderBars($('#geoChart'), rows.map(r => ({
    label: r.label, value: r.ips, text: t('admin.geoIps', { n: r.ips }), color: r.other ? 'var(--other)' : undefined,
    tip: `<b>${esc(r.label)}${r.code ? ` (${esc(r.code)})` : ''}</b>${tipRow('', 'IP', r.ips)}${tipRow('', t('admin.visSortHits'), compact(r.hits))}`,
  })), 'admin.geoEmpty');
}

function renderDisk() {
  const d = overview?.disk;
  if (!d) return;
  const other = Math.max(0, d.used - d.shares), pct = v => (v / d.total * 100);
  const usedPct = pct(d.used);
  const state = usedPct >= 90 ? ['danger', 'admin.diskDanger'] : usedPct >= 75 ? ['warn', 'admin.diskWarn'] : null;
  setKey($('#diskSub'), 'admin.diskSub', { total: fmtSize(d.total) });
  $('#diskChart').innerHTML = `
    <div class="disk-big">${esc(fmtSize(d.free))}<small>${S('admin.diskFree')}</small>${state ? `<span class="tag ${state[0] === 'danger' ? 'gone' : 'warn'} disk-state">⚠ ${S(state[1])}</span>` : ''}</div>
    <div class="disk-bar" role="img" aria-label="${esc(t('admin.diskTitle'))} ${usedPct.toFixed(1)}%">
      <span class="s1" style="width:${pct(d.shares)}%" title="${esc(t('admin.diskShares'))}"></span><span class="other" style="width:${pct(other)}%" title="${esc(t('admin.diskOther'))}"></span>
    </div>
    <div class="disk-legend">
      <div><i class="key dot s1"></i>${S('admin.diskShares')}<b>${esc(fmtSize(d.shares))}</b></div>
      <div><i class="key dot other"></i>${S('admin.diskOther')}<b>${esc(fmtSize(other))}</b></div>
      <div><i class="key dot track"></i>${S('admin.diskAvail')}<b>${esc(fmtSize(d.free))}</b></div>
    </div>`;
}

function renderOverview() {
  document.querySelectorAll('#trendRange button').forEach(b => b.classList.toggle('active', Number(b.dataset.days) === trendState.days));
  renderTrend(); renderTypes(); renderGeo(); renderDisk();
}
async function loadOverview() {
  try {
    overview = await api(`/api/admin/overview?days=${trendState.days}&tz=${TZ}`);
    renderOverview();
  } catch (e) {
    $('#trendChart').innerHTML = `<div class="chart-empty muted">${S('admin.chartFailed', { msg: e.message })}</div>`;
  }
}
$('#trendRange').addEventListener('click', e => {
  const b = e.target.closest('button[data-days]');
  if (!b) return;
  trendState.days = Number(b.dataset.days);
  try { localStorage.setItem('sw-admin-days', trendState.days); } catch (e) {}
  loadOverview();
});
document.addEventListener('langchange', () => { if (overview) renderOverview(); });
// Redraw at the new width when the width changes (including going from hidden to shown)
let resizeTimer;
new ResizeObserver(() => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (overview) { renderTrend(); renderTypes(); renderGeo(); } }, 60); }).observe($('#trendChart'));

// ---- Advanced: max file size ----
// Max file size choices (MB, 0 = unlimited); the server only accepts these values
const PRESETS = ['1024', '2048', '4096', '0'];
let adminSettings = null;
const fmtLimit = mb => mb === 0 ? t('admin.limitNone') : mb % 1024 === 0 ? `${mb / 1024} GB` : `${mb} MB`;
function chosenLimitMb() {
  const v = document.querySelector('#limitOptions input:checked')?.value;
  return v == null ? NaN : Number(v);
}
function renderLimitInfo() {
  if (!adminSettings) return;
  const s = adminSettings, mb = chosenLimitMb();
  const lines = [`<div>${S('admin.limitCurrent', { v: fmtLimit(s.max_upload_mb) })}</div>`,
    `<div>${S('admin.limitCapacity', { free: fmtSize(s.disk.free), cap: fmtSize(s.capacity_bytes), reserve: fmtLimit(s.disk_reserve_bytes / 1048576) })}</div>`];
  // With auto cleanup on, space that can be freed counts toward the largest file that can be taken
  const maxCap = s.capacity_bytes + (s.auto_evict ? s.evictable_bytes : 0);
  if (mb === 0) lines.push(`<div>${S('admin.limitNoneNote')}</div>`);
  // Files over 1 GB no longer download via GitHub in one step (over 2 GB, not at all)
  if (s.github_enabled && (mb === 0 || mb > 1024)) lines.push(`<div>${S('admin.limitGithub')}</div>`);
  if (mb >= 0 && (mb === 0 ? Infinity : mb * 1024 * 1024) > s.capacity_bytes) {
    if (mb > 0 && mb * 1024 * 1024 > maxCap) lines.push(`<div class="warn">⚠ ${S('admin.limitOverCap', { cap: fmtSize(maxCap) })}</div>`);
    else if (s.auto_evict) lines.push(`<div>${S('admin.limitEvictNote', { cap: fmtSize(maxCap) })}</div>`);
  }
  $('#limitInfo').innerHTML = lines.join('');
}
function renderEvict() {
  if (!adminSettings) return;
  const s = adminSettings;
  $('#autoEvict').checked = s.auto_evict;
  const lines = [`<div>${S('admin.evictPool', { n: s.evictable_count, size: fmtSize(s.evictable_bytes) })}</div>`];
  if (s.auto_evict) lines.push(`<div>${S('admin.evictMax', { cap: fmtSize(s.capacity_bytes + s.evictable_bytes) })}</div>`);
  $('#evictInfo').innerHTML = lines.join('');
}
function renderSettings() {
  // Another value set earlier (e.g. 500 MB) still applies and shows under "Currently in effect"; then no option is ticked
  const mb = String(adminSettings.max_upload_mb);
  document.querySelectorAll('#limitOptions input').forEach(r => { r.checked = r.value === mb; });
  renderLimitInfo();
  renderEvict();
  renderCodeLen();
}
async function loadSettings() {
  try {
    adminSettings = await api('/api/admin/settings');
    renderSettings();
    renderPwSource();
  } catch (e) {
    setKey($('#limitMsg'), 'admin.lockFailed', { msg: e.message });
  }
}
$('#limitOptions').addEventListener('change', () => { setKey($('#limitMsg'), null); renderLimitInfo(); });
document.addEventListener('langchange', renderLimitInfo);
$('#autoEvict').addEventListener('change', async e => {
  const on = e.target.checked;
  if (on && !confirm(t('admin.evictConfirm'))) { e.target.checked = false; return; }
  e.target.disabled = true;
  try {
    adminSettings = await api('/api/admin/settings', { auto_evict: on }, 'PUT');
    // Only refresh what the switch affects, without resetting an unsaved limit choice above
    renderEvict(); renderLimitInfo();
    setKey($('#evictMsg'), on ? 'admin.evictOn' : 'admin.evictOff');
  } catch (err) {
    e.target.checked = !on;
    setKey($('#evictMsg'), 'admin.lockFailed', { msg: err.message });
  }
  e.target.disabled = false;
});
document.addEventListener('langchange', renderEvict);

$('#limitSave').onclick = async () => {
  const mb = chosenLimitMb();
  if (!PRESETS.includes(String(mb))) { setKey($('#limitMsg'), 'admin.limitInvalid'); return; }
  if (adminSettings && mb === adminSettings.max_upload_mb) { setKey($('#limitMsg'), 'admin.limitUnchanged'); return; }
  const btn = $('#limitSave');
  btn.disabled = true;
  try {
    adminSettings = await api('/api/admin/settings', { max_upload_mb: mb }, 'PUT');
    renderSettings();
    setKey($('#limitMsg'), 'admin.limitSaved');
    // The API documentation and the AI document also state the max file size
    loadApiLimits(); loadLlmDoc().catch(() => {});
  } catch (e) {
    setKey($('#limitMsg'), 'admin.lockFailed', { msg: e.message });
  }
  btn.disabled = false;
};

// ---- Code length (4 / 6 / 8) ----
function renderCodeLen() {
  const n = adminSettings && adminSettings.code_length; if (!n) return;
  document.querySelectorAll('#codeLenOptions input').forEach(r => { r.checked = Number(r.value) === n; });
  renderCodeInfo();
}
function renderCodeInfo() {
  const v = Number(document.querySelector('#codeLenOptions input:checked')?.value || 8);
  $('#codeLenInfo').innerHTML = S('admin.code' + v) + (adminSettings && adminSettings.code_input_len > v ? '<br>' + S('admin.codeBoxes', { n: adminSettings.code_input_len }) : '');
}
$('#codeLenOptions').addEventListener('change', () => { setKey($('#codeLenMsg'), null); renderCodeInfo(); });
document.addEventListener('langchange', () => { if (adminSettings) renderCodeInfo(); });
$('#codeLenSave').onclick = async () => {
  const n = Number(document.querySelector('#codeLenOptions input:checked')?.value);
  if (adminSettings && n === adminSettings.code_length) { setKey($('#codeLenMsg'), 'admin.limitUnchanged'); return; }
  const btn = $('#codeLenSave'); btn.disabled = true;
  try {
    adminSettings = await api('/api/admin/settings', { code_length: n }, 'PUT');
    renderCodeLen(); setKey($('#codeLenMsg'), 'admin.codeSaved', { n });
    loadApiLimits(); loadLlmDoc().catch(() => {});
  } catch (e) { setKey($('#codeLenMsg'), 'admin.lockFailed', { msg: e.message }); }
  btn.disabled = false;
};

renderVisControls();
showView();
checkAuth();

// ---- Admin password ----
function renderPwSource() {
  const changed = adminSettings && adminSettings.admin_password_changed;
  $('#pwSource').innerHTML = `${S(changed ? 'admin.pwChanged' : 'admin.pwFromEnv')}<br>${S('admin.pwSignOut')}`;
}
function pwMsg(key, args, ok = false) {
  setKey($('#pwMsg'), key, args);
  $('#pwMsg').classList.toggle('ok', ok && !!key);
  $('#pwMsg').classList.toggle('err', !ok && !!key);
}
$('#pwForm').addEventListener('submit', async e => {
  e.preventDefault();
  const current = $('#pwCurrent').value, pw = $('#pwNew').value, min = adminSettings?.min_admin_password || 8;
  if (!current) { pwMsg('admin.pwNeedCurrent'); $('#pwCurrent').focus(); return; }
  if (pw.length < min) { pwMsg('admin.pwTooShort', { n: min }); $('#pwNew').focus(); return; }
  if (pw !== $('#pwConfirm').value) { pwMsg('admin.pwMismatch'); $('#pwConfirm').focus(); return; }
  if (pw === current) { pwMsg('admin.pwSame'); $('#pwNew').focus(); return; }
  $('#pwSave').disabled = true;
  pwMsg(null);
  try {
    const r = await fetch('/api/admin/password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ current, new: pw }) });
    const d = await r.json().catch(() => ({}));
    const fail = (r.status === 403 || r.status === 429) && pwFailKey(r, d);
    if (fail) { pwMsg(...fail); $('#pwCurrent').select(); return; }
    if (!r.ok) { pwMsg('admin.pwFailed', { msg: d.detail || r.status }); return; }
    $('#pwForm').reset();
    if (d.signed_out) pwMsg('admin.pwDoneOthers', { n: d.signed_out }, true); else pwMsg('admin.pwDone', null, true);
    if (adminSettings) { adminSettings.admin_password_changed = true; renderPwSource(); }
  } catch (err) {
    pwMsg('admin.pwFailed', { msg: err.message });
  } finally {
    $('#pwSave').disabled = false;
  }
});
