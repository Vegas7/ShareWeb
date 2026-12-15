"""Keys for the external API.

Keys look like swk_<43 random characters> and are created on the API tab in Admin. The database stores only their SHA-256
(the key is a high-entropy random string, so no slow hash is needed); the key itself is shown once, when created.
Requests send it in an Authorization: Bearer <key> or X-API-Key header.
Deleting a key revokes it immediately; shares created with it stay and expire as usual.
"""
import hashlib
import secrets

from .database import connect
from .security import iso, utcnow

KEY_PREFIX = "swk_"
_SHOWN_PREFIX = 12  # The list shows the first few characters, so you can tell keys apart


def _hash(key: str) -> str:
    return hashlib.sha256(key.encode()).hexdigest()


def create_key(name: str) -> dict:
    key = KEY_PREFIX + secrets.token_urlsafe(32)
    now = iso(utcnow())
    with connect() as conn:
        cur = conn.execute("INSERT INTO api_keys(name,prefix,key_hash,created_at) VALUES(?,?,?,?)",
                           (name, key[:_SHOWN_PREFIX], _hash(key), now))
    return {"id": cur.lastrowid, "name": name, "prefix": key[:_SHOWN_PREFIX], "created_at": now, "key": key}


def list_keys() -> list[dict]:
    now = iso(utcnow())
    with connect() as conn:
        rows = conn.execute(
            "SELECT k.id, k.name, k.prefix, k.created_at, k.last_used_at, k.last_ip, k.use_count, "
            "(SELECT COUNT(*) FROM shares s WHERE s.api_key_id=k.id AND s.active=1 "
            " AND (s.expires_at IS NULL OR s.expires_at>? OR s.locked=1)) AS share_count "
            "FROM api_keys k ORDER BY k.id DESC", (now,)).fetchall()
    return [dict(r) for r in rows]


def delete_key(key_id: int) -> bool:
    with connect() as conn:
        return conn.execute("DELETE FROM api_keys WHERE id=?", (key_id,)).rowcount == 1


def authenticate(key: str, ip: str):
    """Return the key's record if it is valid (and note when / from which IP / how often it was used), else None."""
    if not key or not key.startswith(KEY_PREFIX) or len(key) > 200:
        return None
    with connect() as conn:
        row = conn.execute("SELECT id, name FROM api_keys WHERE key_hash=?", (_hash(key),)).fetchone()
        if row:
            conn.execute("UPDATE api_keys SET last_used_at=?, last_ip=?, use_count=use_count+1 WHERE id=?",
                         (iso(utcnow()), ip, row["id"]))
    return row
