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
    -- Per-share AES-256 key (base64), for encrypted / disguised downloads
    enc_key TEXT,
    github_path TEXT,
    github_sha TEXT,
    -- Admin lock: locked files don't expire and aren't deleted by manual/automatic cleanup until unlocked
    locked INTEGER NOT NULL DEFAULT 0,
    api_key_id INTEGER,
    -- File list JSON of a multi-file share (zip), see bundles.py; NULL for ordinary shares
    bundle TEXT,
    -- Files of a multi-file share mirrored to GitHub individually: JSON {"<index>": [github_path, github_sha]}
    github_items TEXT,
    -- One-time share: the file is deleted after its first download / the text after it is first opened (see services.claim_one_time)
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
-- Wrong admin password attempts (shared by login and password change), see security.record_admin_failure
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
-- Runtime settings changeable in Admin (override the defaults from .env)
CREATE TABLE IF NOT EXISTS app_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
);
-- Resumable uploads not finished yet (see resumable.py); received data is in data/<first two chars>/.part-<id>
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
    -- Multi-file uploads (see batches.py): files of one batch share a batch_id; seq is the order within the batch
    batch_id TEXT,
    seq INTEGER,
    -- Fully received and staged (stored_name / rel_path point to the final file in data); deleted once the batch is zipped
    completed INTEGER NOT NULL DEFAULT 0,
    stored_name TEXT,
    rel_path TEXT
);
-- Multi-file upload batches: once all files are in, batches.py zips them into one share
CREATE TABLE IF NOT EXISTS batches (
    id TEXT PRIMARY KEY,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    ip TEXT,
    api_key_id INTEGER
);
-- Keys for the external API (see apikeys.py). Only the SHA-256 is stored; the key itself is shown once, when created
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

# Columns older databases don't have yet (new databases get them from the CREATE TABLE above)
_ADDED_COLUMNS = {
    "shares": {
        "enc_key": "TEXT",
        "github_path": "TEXT",
        "github_sha": "TEXT",
        "locked": "INTEGER NOT NULL DEFAULT 0",
        # Which key created the share through the external API (NULL for website uploads); that key can list / delete its own shares
        "api_key_id": "INTEGER",
        # File list of a multi-file share (see bundles.py)
        "bundle": "TEXT",
        "github_items": "TEXT",
        "one_time": "INTEGER NOT NULL DEFAULT 0",
        # After a one-time share is claimed: sha256 of the key in the claimer's cookie, whether it was fully downloaded once, and the expiry before the claim (restored if the download doesn't finish)
        "claim_hash": "TEXT",
        "claim_done": "INTEGER NOT NULL DEFAULT 0",
        "claim_orig_expires": "TEXT",
        # End-to-end encryption (see web/static/js/e2e.js): with e2e=1 the file/text is ciphertext encrypted by the browser; the server has no key;
        # e2e_meta is the encrypted file name and other details. code is empty for these shares (the server doesn't know the code).
        "e2e": "INTEGER NOT NULL DEFAULT 0",
        "e2e_meta": "TEXT",
        # Argon2id lookup id of the retrieve code (hex, see codes.py); every share is found by code through it. code_wrap is the content key wrapped with the code
        "code_lookup": "TEXT",
        "code_wrap": "TEXT",
        # Code length (not secret: the length setting itself is public); the retrieve field shows as many boxes as the longest still-valid code
        "code_len": "INTEGER",
        # End-to-end encrypted multi-file shares: thumbnail / preview bundle created and encrypted by the browser (base64), fetched separately by the share page (see /api/share/{token}/thumbs)
        "e2e_thumbs": "TEXT",
    },
    "uploads": {
        "api_key_id": "INTEGER",
        "batch_id": "TEXT",
        "seq": "INTEGER",
        "completed": "INTEGER NOT NULL DEFAULT 0",
        "stored_name": "TEXT",
        "rel_path": "TEXT",
        # End-to-end encrypted uploads: used when the share is created once all data is in (see the columns of the same name in shares)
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
        # Multi-file uploads: fetch staged files in batch order (the columns were added later, so the index must be created after the ALTER)
        conn.execute("CREATE INDEX IF NOT EXISTS idx_uploads_batch ON uploads(batch_id, seq)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_shares_code_lookup ON shares(code_lookup)")
