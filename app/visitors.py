"""Visitor IP log: requests are counted in memory and written to the visitors table in batches every few seconds, so requests aren't slowed down."""
from __future__ import annotations

import threading

from .database import connect
from .security import utcnow, iso

# Paths not logged (static files / health check)
_SKIP_PREFIXES = ("/static/", "/healthz", "/favicon.ico")

_lock = threading.Lock()
_pending: dict = {}


def should_record(path: str) -> bool:
    return not path.startswith(_SKIP_PREFIXES)


def is_loopback(ip: str) -> bool:
    """Local addresses (requests from the server itself, e.g. local tests / health checks) don't count as visitors."""
    return ip.startswith("127.") or ip in ("::1", "localhost")


def record(ip: str, path: str, user_agent: str | None):
    if not ip or ip == "unknown" or is_loopback(ip):
        return
    now = iso(utcnow())
    with _lock:
        v = _pending.get(ip)
        if v is None:
            _pending[ip] = {"first": now, "last": now, "hits": 1, "path": path[:200], "ua": (user_agent or "")[:300]}
        else:
            v["last"] = now
            v["hits"] += 1
            v["path"] = path[:200]
            v["ua"] = (user_agent or "")[:300]


def flush() -> int:
    """Write the in-memory counts to the database; return how many IPs were written."""
    with _lock:
        if not _pending:
            return 0
        batch = list(_pending.items())
        _pending.clear()
    with connect() as conn:
        conn.executemany(
            "INSERT INTO visitors(ip, first_seen, last_seen, hits, last_path, user_agent) VALUES(?,?,?,?,?,?) "
            "ON CONFLICT(ip) DO UPDATE SET last_seen=excluded.last_seen, hits=visitors.hits+excluded.hits, "
            "last_path=excluded.last_path, user_agent=excluded.user_agent",
            [(ip, v["first"], v["last"], v["hits"], v["path"], v["ua"]) for ip, v in batch],
        )
    return len(batch)


def prune(retention_days: int) -> int:
    """Delete visitors not seen again within the retention period (IPs still blocked are kept)."""
    from datetime import timedelta
    cutoff = iso(utcnow() - timedelta(days=retention_days))
    with connect() as conn:
        cur = conn.execute(
            "DELETE FROM visitors WHERE last_seen < ? AND ip NOT IN (SELECT ip FROM blacklist WHERE active=1)", (cutoff,)
        )
        return cur.rowcount
