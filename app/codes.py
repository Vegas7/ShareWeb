"""Retrieve codes.

Codes are letters and digits (Crockford Base32 alphabet without the easily confused I L O U; when typed, O counts as 0 and
I / L as 1, case-insensitive). The length is chosen in Admin: 4 / 6 / 8 characters, default 8. Changing it only affects new
shares; older codes (including the old 4-digit codes) keep working until they expire.

The server never looks shares up by the code itself but by a lookup id: the first 16 bytes (hex) of Argon2id(code, site salt).
For end-to-end encrypted shares made on the website, the sender's browser creates the code and computes the lookup id, so the
server never learns the code; when retrieving, the browser also sends only the lookup id. Recovering a code from a lookup id
means guessing codes one by one, each guess costing one Argon2 run (64 MiB of memory).
The last 32 bytes are the wrapping key: the browser uses it to encrypt the share's content key (code_wrap), and the server never
gets it. The parameters must match e2e.js.

Shares created through the API (not end-to-end encrypted) get their code from the server; it also stores the lookup id, and keeps
the plain code in the code column for the API / Admin to show.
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
SPECIAL_CODE = "0000"   # Opens the How-to page; never assigned to a share
ARGON = {"m": 65536, "t": 3, "p": 1}
_LENGTH_KEY, _SALT_KEY = "code_length", "code_salt"
_argon_lock = threading.Lock()   # 64 MiB of memory each time; the server has little memory, so only one runs at a time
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
    """Site salt: generated randomly on first use and kept forever (changing it invalidates every code)."""
    global _salt_cache
    if _salt_cache is None:
        value = _get(_SALT_KEY)
        if not value:
            value = base64.b64encode(os.urandom(16)).decode()
            with connect() as conn:   # If two requests generate it at the same moment, the first one written wins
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
    """How many boxes the retrieve field shows: the length of new codes, or the longest code among still-valid shares (after the admin
shortens codes, older long codes must still fit)."""
    with connect() as conn:
        row = conn.execute("SELECT MAX(COALESCE(code_len, LENGTH(code))) m FROM shares WHERE active=1 AND code_lookup IS NOT NULL "
                           "AND (expires_at>? OR locked=1)", (iso(utcnow()),)).fetchone()
    return max(length(), min(8, row["m"] or 0))


def lookup(code: str) -> str:
    """Code -> lookup id (about 0.2 s)."""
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
    """Add lookup ids to valid shares that don't have one yet (created before the upgrade, with 4-digit codes). Runs in a background thread at startup."""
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
