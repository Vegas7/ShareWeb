"""Runtime settings changeable in Admin.

Stored in the app_settings table, read at startup and applied over the matching fields of settings (values in .env are only defaults).
There is a single uvicorn process, so updating settings in memory makes a change take effect immediately.
"""
import base64
import hashlib
import hmac
import os
import shutil

from .config import settings
from .database import connect
from .security import utcnow, iso

# Whatever the limit, always leave this much disk free, so uploads can't fill the disk and break the database and logs.
DISK_RESERVE_BYTES = 1024 ** 3
# Highest value the settings API accepts for max_upload_mb (1 TB); in practice uploads are bounded by free disk space anyway.
MAX_UPLOAD_MB_CAP = 1024 * 1024
# Max file size choices in Admin (MB): 1 GB / 2 GB / 4 GB / unlimited (0)
MAX_UPLOAD_CHOICES = (1024, 2048, 4096, 0)

_DEFAULT_MAX_UPLOAD_MB = settings.max_upload_mb


def load():
    with connect() as conn:
        rows = {r["key"]: r["value"] for r in conn.execute("SELECT key, value FROM app_settings")}
    if "max_upload_mb" in rows:
        try:
            settings.max_upload_mb = max(0, int(rows["max_upload_mb"]))
        except ValueError:
            pass
    if "auto_evict" in rows:
        settings.auto_evict = rows["auto_evict"] == "1"


def _save(key: str, value: str):
    with connect() as conn:
        conn.execute("INSERT INTO app_settings(key,value,updated_at) VALUES(?,?,?) "
                     "ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at",
                     (key, value, iso(utcnow())))


def set_max_upload_mb(mb: int):
    _save("max_upload_mb", str(mb))
    settings.max_upload_mb = mb


def set_auto_evict(on: bool):
    _save("auto_evict", "1" if on else "0")
    settings.auto_evict = on


# ---- Admin password ----
# After the password is changed in Admin, the database stores a scrypt hash and SHAREWEB_ADMIN_PASSWORD in .env no longer applies;
# deleting this row (see README, "Forgot the admin password") brings back the password from .env.
_ADMIN_PW_KEY = "admin_password_hash"
MIN_ADMIN_PASSWORD = 8
_SCRYPT_N, _SCRYPT_R, _SCRYPT_P = 2 ** 14, 8, 1


def _get(key: str) -> str | None:
    with connect() as conn:
        row = conn.execute("SELECT value FROM app_settings WHERE key=?", (key,)).fetchone()
    return row["value"] if row else None


# GitHub mirror repo: bytes added since the history was last squashed (see github_mirror.squash)
def github_hist_bytes() -> int | None:
    v = _get("github_hist_bytes")
    try:
        return int(v) if v is not None else None
    except ValueError:
        return None


def set_github_hist_bytes(n: int):
    _save("github_hist_bytes", str(max(0, int(n))))


def admin_password_changed() -> bool:
    return _get(_ADMIN_PW_KEY) is not None


def check_admin_password(password: str) -> bool:
    stored = _get(_ADMIN_PW_KEY)
    if stored is None:
        return hmac.compare_digest(password.encode(), settings.admin_password.encode())
    try:
        algo, n, r, p, salt, digest = stored.split("$")
        expected = base64.b64decode(digest)
        actual = hashlib.scrypt(password.encode(), salt=base64.b64decode(salt), n=int(n), r=int(r), p=int(p),
                                dklen=len(expected))
    except ValueError:
        return False
    return algo == "scrypt" and hmac.compare_digest(actual, expected)


def set_admin_password(password: str):
    salt = os.urandom(16)
    digest = hashlib.scrypt(password.encode(), salt=salt, n=_SCRYPT_N, r=_SCRYPT_R, p=_SCRYPT_P, dklen=32)
    b64 = lambda b: base64.b64encode(b).decode()
    _save(_ADMIN_PW_KEY, f"scrypt${_SCRYPT_N}${_SCRYPT_R}${_SCRYPT_P}${b64(salt)}${b64(digest)}")


def default_max_upload_mb() -> int:
    return _DEFAULT_MAX_UPLOAD_MB


def disk_usage():
    """(total, used, free) bytes of the disk holding the data directory."""
    u = shutil.disk_usage(settings.data_dir)
    return u.total, u.used, u.free


def upload_capacity_bytes() -> int:
    """Largest single file the disk can take right now (free space minus the reserve)."""
    return max(0, disk_usage()[2] - DISK_RESERVE_BYTES)
