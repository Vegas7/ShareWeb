import sqlite3
from .config import settings

def connect():
    conn = sqlite3.connect(settings.db_path, timeout=5, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys=ON")
    return conn

_SCHEMA = """
CREATE TABLE IF NOT EXISTS shares (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    token TEXT NOT NULL UNIQUE,
    code TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'file',
    original_name TEXT,
    storage_name TEXT,
    storage_path TEXT,
    size INTEGER NOT NULL DEFAULT 0,
    mime_type TEXT,
    sha256 TEXT,
    created_at TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    download_count INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    -- 每个分享独立的 AES-256 密钥 (base64), 用于加密/混淆下载
    enc_key TEXT,
    github_path TEXT,
    github_sha TEXT,
    -- 管理员锁定: 锁定的文件不过期, 也不会被手动/自动清理删除, 直到解锁
    locked INTEGER NOT NULL DEFAULT 0,
    api_key_id INTEGER,
    -- 多文件分享 (zip) 的文件清单 JSON, 见 bundles.py; 普通分享为 NULL
    bundle TEXT,
    -- 多文件分享里单独镜像到 GitHub 的文件: JSON {"<序号>": [github_path, github_sha]}
    github_items TEXT,
    -- 一次性分享: 文件第一次下载 / 文字第一次打开后即删除 (见 services.claim_one_time)
    one_time INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS access_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    share_id INTEGER,
    ip TEXT NOT NULL,
    action TEXT NOT NULL,
    result TEXT NOT NULL,
    user_agent TEXT,
    detail TEXT,
    created_at TEXT NOT NULL,
    FOREIGN KEY(share_id) REFERENCES shares(id) ON DELETE SET NULL
);
CREATE TABLE IF NOT EXISTS visitors (
    ip TEXT PRIMARY KEY,
    first_seen TEXT NOT NULL,
    last_seen TEXT NOT NULL,
    hits INTEGER NOT NULL DEFAULT 0,
    last_path TEXT,
    user_agent TEXT
);
CREATE TABLE IF NOT EXISTS blacklist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ip TEXT NOT NULL UNIQUE,
    reason TEXT NOT NULL,
    created_at TEXT NOT NULL,
    expires_at TEXT,
    active INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS rate_limits (
    ip TEXT PRIMARY KEY,
    fail_count INTEGER NOT NULL DEFAULT 0,
    cooldown_until TEXT,
    last_fail_at TEXT
);
-- 管理员密码输错的次数 (登录和修改密码共用), 见 security.record_admin_failure
CREATE TABLE IF NOT EXISTS admin_login_fails (
    ip TEXT PRIMARY KEY,
    fail_count INTEGER NOT NULL DEFAULT 0,
    locked_until TEXT,
    last_fail_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS admin_sessions (
    token TEXT PRIMARY KEY,
    created_at TEXT NOT NULL,
    expires_at TEXT NOT NULL
);
-- 管理后台可修改的运行时设置 (覆盖 .env 中的默认值)
CREATE TABLE IF NOT EXISTS app_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
);
-- 断点续传中尚未完成的上传 (见 resumable.py); 已收到的数据在 data/<前两位>/.part-<id>
CREATE TABLE IF NOT EXISTS uploads (
    id TEXT PRIMARY KEY,
    sha256 TEXT NOT NULL,
    size INTEGER NOT NULL,
    filename TEXT,
    content_type TEXT,
    ip TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    api_key_id INTEGER,
    -- 多文件上传 (见 batches.py): 同一批次的文件共用一个 batch_id, seq 是批次内的顺序
    batch_id TEXT,
    seq INTEGER,
    -- 已收齐并暂存 (stored_name / rel_path 指向 data 里的正式文件), 等整批打包后删除
    completed INTEGER NOT NULL DEFAULT 0,
    stored_name TEXT,
    rel_path TEXT
);
-- 多文件上传批次: 全部文件收齐后由 batches.py 打包成一个 zip 分享
CREATE TABLE IF NOT EXISTS batches (
    id TEXT PRIMARY KEY,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    ip TEXT,
    api_key_id INTEGER
);
-- 外部 API 的密钥 (见 apikeys.py)。只存 SHA-256, 明文只在创建时显示一次
CREATE TABLE IF NOT EXISTS api_keys (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    prefix TEXT NOT NULL,
    key_hash TEXT NOT NULL UNIQUE,
    created_at TEXT NOT NULL,
    last_used_at TEXT,
    last_ip TEXT,
    use_count INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_shares_code_active ON shares(code, active, expires_at);
CREATE INDEX IF NOT EXISTS idx_shares_expires ON shares(expires_at);
CREATE INDEX IF NOT EXISTS idx_visitors_last_seen ON visitors(last_seen);
CREATE INDEX IF NOT EXISTS idx_access_logs_created ON access_logs(created_at);
"""

# 旧版本数据库里还没有的列 (新建的库在上面的 CREATE TABLE 里已包含)
_ADDED_COLUMNS = {
    "shares": {
        "enc_key": "TEXT",
        "github_path": "TEXT",
        "github_sha": "TEXT",
        "locked": "INTEGER NOT NULL DEFAULT 0",
        # 通过外部 API 创建时记下是哪个密钥 (网页上传为 NULL); 该密钥可列出 / 删除自己创建的分享
        "api_key_id": "INTEGER",
        # 多文件分享的文件清单 (见 bundles.py)
        "bundle": "TEXT",
        "github_items": "TEXT",
        "one_time": "INTEGER NOT NULL DEFAULT 0",
        # 一次性分享被认领后: 认领者 cookie 里密钥的 sha256、是否已完整下载过一次、认领前的过期时间 (下载没完成时恢复用)
        "claim_hash": "TEXT",
        "claim_done": "INTEGER NOT NULL DEFAULT 0",
        "claim_orig_expires": "TEXT",
        # 端到端加密 (见 web/static/js/e2e.js): e2e=1 时文件/文字是浏览器加密好的密文, 服务器没有密钥;
        # e2e_meta 是加密后的文件名等信息。这类分享的 code 为空 (服务器不知道提取码)。
        "e2e": "INTEGER NOT NULL DEFAULT 0",
        "e2e_meta": "TEXT",
        # 提取码的 Argon2id 查找号 (hex, 见 codes.py), 所有分享都用它按提取码查找; code_wrap 是用提取码包装的内容密钥
        "code_lookup": "TEXT",
        "code_wrap": "TEXT",
        # 提取码位数 (不算秘密: 位数设置本身是公开的); 取件框按仍有效的最长提取码显示格子数
        "code_len": "INTEGER",
        # 端到端加密的多文件分享: 浏览器生成并加密的缩略图 / 预览图包 (base64), 分享页单独取 (见 /api/share/{token}/thumbs)
        "e2e_thumbs": "TEXT",
    },
    "uploads": {
        "api_key_id": "INTEGER",
        "batch_id": "TEXT",
        "seq": "INTEGER",
        "completed": "INTEGER NOT NULL DEFAULT 0",
        "stored_name": "TEXT",
        "rel_path": "TEXT",
        # 端到端加密的上传: 收齐后建分享时用 (见 shares 的同名列)
        "e2e": "INTEGER NOT NULL DEFAULT 0",
        "e2e_meta": "TEXT",
        "code_lookup": "TEXT",
        "code_wrap": "TEXT",
        "code_len": "INTEGER",
        "e2e_thumbs": "TEXT",
    },
}

def init_db():
    settings.db_path.parent.mkdir(parents=True, exist_ok=True)
    with connect() as conn:
        conn.execute("PRAGMA journal_mode=WAL")
        conn.executescript(_SCHEMA)
        for table, columns in _ADDED_COLUMNS.items():
            existing = {row["name"] for row in conn.execute(f"PRAGMA table_info({table})")}
            for name, ddl in columns.items():
                if name not in existing:
                    conn.execute(f"ALTER TABLE {table} ADD COLUMN {name} {ddl}")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_shares_api_key ON shares(api_key_id)")
        # 多文件上传: 按批次顺序取暂存文件 (列是后加的, 索引必须放在 ALTER 之后建)
        conn.execute("CREATE INDEX IF NOT EXISTS idx_uploads_batch ON uploads(batch_id, seq)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_shares_code_lookup ON shares(code_lookup)")
