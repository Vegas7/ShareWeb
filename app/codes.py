"""提取码。

提取码由字母和数字组成 (Crockford Base32 字母表, 去掉易混淆的 I L O U; 输入时 O 当 0, I / L 当 1, 不分大小写),
长度在管理后台选 4 / 6 / 8 位, 默认 8 位。改动只影响新分享, 旧提取码 (包括以前的 4 位数字码) 到期前照常可用。

服务器不按提取码本身查找分享, 而是按查找号: Argon2id(提取码, 站点盐) 的前 16 字节 (hex)。
网页上的端到端加密分享由发送方浏览器生成提取码并算好查找号, 服务器从来不知道提取码本身;
浏览器取件时也只发查找号。要从查找号反推提取码, 只能逐个去猜, 每猜一次都要算一遍 Argon2 (64 MiB 内存)。
后 32 字节是包装密钥, 浏览器用它加密分享的内容密钥 (code_wrap), 服务器拿不到。参数必须与 e2e.js 一致。

通过 API 创建的分享 (不是端到端加密) 由服务器生成提取码, 同样存查找号, 明文提取码另存在 code 列里给 API / 后台显示。
"""
import base64
import logging
import os
import secrets
import threading

from cryptography.hazmat.primitives.kdf.argon2 import Argon2id

from .database import connect
from .security import iso, utcnow

logger = logging.getLogger(__name__)

ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"
LENGTHS = (4, 6, 8)
DEFAULT_LENGTH = 8
SPECIAL_CODE = "0000"   # 使用说明页的入口, 不会分配给分享
ARGON = {"m": 65536, "t": 3, "p": 1}
_LENGTH_KEY, _SALT_KEY = "code_length", "code_salt"
_argon_lock = threading.Lock()   # 每次 64 MiB 内存, 服务器内存小, 同一时间只算一个
_salt_cache: bytes | None = None


def normalize(code: str) -> str:
    return (code or "").upper().replace(" ", "").replace("-", "").replace("O", "0").replace("I", "1").replace("L", "1")


def valid(code: str) -> bool:
    return 4 <= len(code) <= 8 and all(c in ALPHABET for c in code)


def valid_lookup(lookup: str) -> bool:
    return isinstance(lookup, str) and len(lookup) == 32 and all(c in "0123456789abcdef" for c in lookup)


def _get(key):
    with connect() as conn:
        row = conn.execute("SELECT value FROM app_settings WHERE key=?", (key,)).fetchone()
    return row["value"] if row else None


def _put(key, value):
    with connect() as conn:
        conn.execute("INSERT INTO app_settings(key,value,updated_at) VALUES(?,?,?) "
                     "ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at",
                     (key, value, iso(utcnow())))


def salt() -> bytes:
    """站点盐: 第一次用时随机生成并永久保存 (改了它所有提取码都会失效)。"""
    global _salt_cache
    if _salt_cache is None:
        value = _get(_SALT_KEY)
        if not value:
            value = base64.b64encode(os.urandom(16)).decode()
            with connect() as conn:   # 两个请求同时首次生成时以先写入的为准
                conn.execute("INSERT OR IGNORE INTO app_settings(key,value,updated_at) VALUES(?,?,?)", (_SALT_KEY, value, iso(utcnow())))
            value = _get(_SALT_KEY)
        _salt_cache = base64.b64decode(value)
    return _salt_cache


def salt_b64() -> str:
    return base64.b64encode(salt()).decode()


def length() -> int:
    try:
        n = int(_get(_LENGTH_KEY) or DEFAULT_LENGTH)
    except ValueError:
        n = DEFAULT_LENGTH
    return n if n in LENGTHS else DEFAULT_LENGTH


def set_length(n: int):
    if n not in LENGTHS:
        raise ValueError("code length must be 4, 6 or 8")
    _put(_LENGTH_KEY, str(n))


def input_length() -> int:
    """取件框要几格: 新提取码的位数, 或仍有效的分享里最长的提取码 (管理员把位数改短后, 旧的长提取码还要能输入)。"""
    with connect() as conn:
        row = conn.execute("SELECT MAX(COALESCE(code_len, LENGTH(code))) m FROM shares WHERE active=1 AND code_lookup IS NOT NULL "
                           "AND (expires_at>? OR locked=1)", (iso(utcnow()),)).fetchone()
    return max(length(), min(8, row["m"] or 0))


def lookup(code: str) -> str:
    """提取码 -> 查找号 (约 0.2 秒)。"""
    with _argon_lock:
        out = Argon2id(salt=salt(), length=64, iterations=ARGON["t"], lanes=ARGON["p"],
                       memory_cost=ARGON["m"]).derive(normalize(code).encode())
    return out[:16].hex()


def random_code(n: int | None = None) -> str:
    n = n or length()
    while True:
        code = "".join(secrets.choice(ALPHABET) for _ in range(n))
        if code != SPECIAL_CODE:
            return code


def fill_missing_lookups():
    """给还没有查找号的有效分享 (升级前建的, 提取码是 4 位数字) 补上。启动时在后台线程里跑。"""
    with connect() as conn:
        rows = conn.execute("SELECT id, code FROM shares WHERE code_lookup IS NULL AND code<>'' AND active=1").fetchall()
    for r in rows:
        try:
            value = lookup(r["code"])
            with connect() as conn:
                conn.execute("UPDATE shares SET code_lookup=? WHERE id=? AND code_lookup IS NULL", (value, r["id"]))
        except Exception:
            logger.exception("could not compute code lookup for share %s", r["id"])
    if rows:
        logger.info("filled code lookups for %d existing shares", len(rows))
