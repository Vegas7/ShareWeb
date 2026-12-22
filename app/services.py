import hashlib
import json
import logging
import os
import secrets
import threading
from datetime import timedelta
from .config import settings
from .database import connect
from .security import utcnow, iso, random_token, is_blacklisted, check_cooldown, clear_failed_attempts, record_failed_attempt
from . import codes
from .storage import safe_delete
from . import bundles
from .crypto import new_key_b64
from . import github_mirror, app_settings

logger = logging.getLogger(__name__)

# "File" shares (the other kind is text shares)
_FILE_WHERE = "type='file'"
# Shares still valid: not expired, or locked by the admin. Parameter: the current time
_ALIVE_WHERE = "active=1 AND (expires_at IS NULL OR expires_at>? OR locked=1)"
# Columns needed to delete a share
_PURGE_COLS = "id, storage_path, size, github_path, github_sha, github_items, one_time"


def log_event(ip, action, result, share_id='-', detail='', user_agent='-', level=logging.INFO):
    try:
        logger.log(level, detail or action, extra={"ip": ip, "action": action, "share_id": share_id})
    except Exception:
        pass
    try:
        with connect() as conn:
            conn.execute(
                "INSERT INTO access_logs(share_id,ip,action,result,user_agent,detail,created_at) VALUES(?,?,?,?,?,?,?)",
                (None if share_id == '-' else share_id, ip, action, result, user_agent, detail, iso(utcnow()))
            )
    except Exception as e:
        logger.warning(f"Failed to log access event to database: {e}")

def lookup_taken(lookup) -> bool:
    """Whether this code lookup id is already used by a valid share."""
    with connect() as conn:
        return bool(conn.execute(f"SELECT 1 FROM shares WHERE code_lookup=? AND {_ALIVE_WHERE} LIMIT 1", (lookup, iso(utcnow()))).fetchone())

def generate_unique_code():
    """Server-generated code (for shares that aren't end-to-end encrypted, e.g. API shares): returns (code, lookup id)."""
    for _ in range(100):
        code = codes.random_code()
        value = codes.lookup(code)
        if not lookup_taken(value):
            return code, value
    raise RuntimeError("could not allocate a unique share code")

def _create_share(kind, original_name, mime_type, size, sha256, storage_name, storage_path, api_key_id=None, one_time=False, e2e=None):
    """e2e: {"meta", "lookup", "wrap"} of an end-to-end encrypted share (computed by the browser); otherwise the server generates the code."""
    now = utcnow(); exp = now + timedelta(days=settings.retention_days)
    token = random_token()
    if e2e:
        code, lookup, wrap, code_len = "", e2e.get("lookup"), e2e.get("wrap"), e2e.get("code_len")
        if lookup and lookup_taken(lookup):   # Taken by someone else during the upload (very rare): this share can only be opened with the link
            lookup = wrap = code_len = None
    else:
        (code, lookup), wrap = generate_unique_code(), None
        code_len = len(code)
    with connect() as conn:
        cur = conn.execute(
            "INSERT INTO shares(token,code,type,original_name,storage_name,storage_path,size,mime_type,sha256,enc_key,created_at,expires_at,api_key_id,one_time,"
            "e2e,e2e_meta,code_lookup,code_wrap,code_len,e2e_thumbs) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
            (token, code, kind, original_name, storage_name, storage_path, size, mime_type, sha256,
             None if e2e else new_key_b64(), iso(now), iso(exp), api_key_id, 1 if one_time else 0,
             1 if e2e else 0, e2e.get("meta") if e2e else None, lookup, wrap, code_len if lookup else None,
             e2e.get("thumbs") if e2e else None))
    return cur.lastrowid, token, code, iso(exp), bool(lookup)

def _via(api_key_id, one_time=False):
    return (f" API_KEY={api_key_id}" if api_key_id else "") + (" ONE_TIME=1" if one_time else "")

def _e2e_log(e2e, has_code):
    return (" E2E=1" + ("" if has_code else " NO_CODE=1")) if e2e else ""

def create_share_file(original_name, mime_type, size, sha256, storage_name, storage_path, ip, user_agent, api_key_id=None, one_time=False, e2e=None):
    """Returns (id, token, code, expiry, has a code). The code is empty for end-to-end encrypted shares (only the sender's browser knows it)."""
    share_id, token, code, exp, has_code = _create_share("file", original_name, mime_type, size, sha256, storage_name, storage_path, api_key_id, one_time, e2e)
    name = "(encrypted)" if e2e else original_name
    log_event(ip, "UPLOAD", "SUCCESS", share_id, f"FILE={name} SIZE={size} SHA256={sha256} CODE={code or '-'}{_via(api_key_id, one_time)}{_e2e_log(e2e, has_code)}", user_agent)
    return share_id, token, code, exp, has_code

def set_bundle(share_id, entries_json):
    """Store the file list of a multi-file share (zip); the share page shows the gallery / file list from it."""
    with connect() as conn:
        conn.execute("UPDATE shares SET bundle=? WHERE id=?", (entries_json, share_id))

def create_share_text(storage_name, storage_path, size, sha256, ip, user_agent, api_key_id=None, one_time=False, e2e=None):
    share_id, token, code, exp, has_code = _create_share("text", None if e2e else "text.txt", None if e2e else "text/plain; charset=utf-8",
                                                         size, sha256, storage_name, storage_path, api_key_id, one_time, e2e)
    log_event(ip, "UPLOAD_TEXT", "SUCCESS", share_id, f"SIZE={size} SHA256={sha256} CODE={code or '-'}{_via(api_key_id, one_time)}{_e2e_log(e2e, has_code)}", user_agent)
    return share_id, token, code, exp, has_code

def list_key_shares(api_key_id, limit=100, offset=0):
    """Still-valid shares created by an API key (newest first). Returns (rows, total)."""
    now = iso(utcnow())
    with connect() as conn:
        total = conn.execute(f"SELECT COUNT(*) c FROM shares WHERE api_key_id=? AND {_ALIVE_WHERE}", (api_key_id, now)).fetchone()["c"]
        rows = conn.execute(f"SELECT * FROM shares WHERE api_key_id=? AND {_ALIVE_WHERE} ORDER BY id DESC LIMIT ? OFFSET ?",
                            (api_key_id, now, limit, offset)).fetchall()
    return rows, total

def delete_key_share(token, api_key_id):
    """Delete a share (file or text) created by this API key. Returns 'deleted' / 'not_found' / 'locked'."""
    row = get_share_by_token(token)
    if not row or row["api_key_id"] != api_key_id:
        return "not_found"
    if row["locked"]:
        return "locked"
    with connect() as conn:
        return "deleted" if _purge(conn, row) else "locked"

def share_status(tokens):
    """For the home page's local history: check read-only whether a set of shares still exists.

    Returns ({token: "ok" | "expired" | "deleted"}, {still-valid token: code}, {still-valid token: expiry, downloads, one-time}).
    Unlike get_share_by_token, it doesn't deactivate/delete expired files along the way.
    """
    tokens = [t for t in dict.fromkeys(tokens) if t]
    if not tokens:
        return {}, {}, {}
    now = iso(utcnow())
    marks = ",".join("?" * len(tokens))
    with connect() as conn:
        rows = conn.execute(f"SELECT token, code, active, expires_at, locked, one_time, download_count FROM shares WHERE token IN ({marks})", tokens).fetchall()
    found, code_map, info = {}, {}, {}
    for r in rows:
        alive = r["active"] and (r["locked"] or not r["expires_at"] or r["expires_at"] > now)
        # One-time shares already taken (the record lingers briefly before deletion) show as "deleted"
        found[r["token"]] = "ok" if alive else ("deleted" if r["one_time"] and not r["active"] else "expired")
        if alive and r["code"]:   # The server doesn't know the code of end-to-end encrypted shares
            code_map[r["token"]] = r["code"]
        if alive:   # Locked shares never expire
            info[r["token"]] = {"until": "" if r["locked"] else r["expires_at"] or "", "downloads": r["download_count"] or 0, "once": bool(r["one_time"])}
    return {t: found.get(t, "deleted") for t in tokens}, code_map, info


def get_active_file_by_sha256(sha256):
    with connect() as conn:
        return conn.execute(
            f"SELECT * FROM shares WHERE {_FILE_WHERE} AND sha256=? AND one_time=0 AND e2e=0 AND {_ALIVE_WHERE} ORDER BY created_at DESC LIMIT 1",
            (sha256.lower(), iso(utcnow())),
        ).fetchone()


def _remove_stored(row):
    """Delete a share's local file and GitHub mirror (row needs storage_path/github_path/github_sha)."""
    safe_delete(row["storage_path"])
    bundles.drop_cache(row["storage_path"])
    _github_cleanup(row)


def _purge(conn, row) -> bool:
    """Delete one unlocked share.

    The database record is deleted first, re-checking that it's unlocked, and the file only after that: a file the admin locks
    between listing and deleting (GitHub deletes go over the network and can take seconds) won't be deleted. Returns whether it was deleted.
    """
    if conn.execute("DELETE FROM shares WHERE id=? AND locked=0", (row["id"],)).rowcount != 1:
        return False
    conn.commit()  # Commit one by one, so if something fails midway the deleted files and database records stay consistent
    _remove_stored(row)
    return True


def _purge_rows(conn, rows):
    """Delete the unlocked shares in rows one by one; return (count deleted, bytes freed)."""
    removed = removed_bytes = 0
    for row in rows:
        if _purge(conn, row):
            removed += 1
            removed_bytes += int(row["size"] or 0)
    return removed, removed_bytes


def cleanup_old_files(days: int | None):
    """Delete file shares uploaded more than N days ago; days None deletes all file shares. Locked files are kept. Returns (count deleted, bytes freed)."""
    sql, args = f"SELECT {_PURGE_COLS} FROM shares WHERE {_FILE_WHERE} AND locked=0", ()
    if days is not None:
        sql, args = sql + " AND created_at<=?", (iso(utcnow() - timedelta(days=days)),)
    with connect() as conn:
        return _purge_rows(conn, conn.execute(sql, args).fetchall())


def list_files():
    """Admin file list: every stored file share, newest first."""
    now = iso(utcnow())
    with connect() as conn:
        rows = conn.execute(
            f"SELECT id, token, code, original_name, size, mime_type, created_at, expires_at, download_count, active, github_path, locked, one_time, e2e "
            f"FROM shares WHERE {_FILE_WHERE} ORDER BY created_at DESC"
        ).fetchall()
    return [{
        # End-to-end encrypted files: the server doesn't know the name or code (Admin shows "Encrypted file")
        "id": r["id"], "token": r["token"], "code": r["code"] or None, "e2e": bool(r["e2e"]),
        "filename": None if r["e2e"] else (r["original_name"] or "download.bin"),
        "size": int(r["size"] or 0), "mime_type": r["mime_type"], "created_at": r["created_at"], "expires_at": r["expires_at"],
        "download_count": r["download_count"] or 0,
        "locked": bool(r["locked"]),
        "expired": not r["locked"] and ((not r["active"]) or bool(r["expires_at"] and r["expires_at"] <= now)),
        "github": bool(r["github_path"]),
        "one_time": bool(r["one_time"]),
    } for r in rows]


def delete_files(ids):
    """Delete file shares by id (local file + GitHub mirror + database record); only file shares, text shares are left alone.

    Locked files are skipped. Returns (count deleted, bytes freed, count skipped because locked).
    """
    ids = [int(i) for i in ids]
    if not ids:
        return 0, 0, 0
    marks = ",".join("?" * len(ids))
    with connect() as conn:
        rows = conn.execute(f"SELECT {_PURGE_COLS} FROM shares WHERE {_FILE_WHERE} AND id IN ({marks})", ids).fetchall()
        removed, removed_bytes = _purge_rows(conn, rows)
    return removed, removed_bytes, len(rows) - removed


_evict_lock = threading.Lock()


def evictable_files():
    """Files that may be deleted automatically when the disk runs short (unlocked file shares, oldest first). Text shares and locked files aren't included."""
    with connect() as conn:
        return conn.execute(
            f"SELECT {_PURGE_COLS} FROM shares WHERE {_FILE_WHERE} AND locked=0 ORDER BY created_at ASC, id ASC"
        ).fetchall()


def evict_for_space(need_bytes: int, capacity_fn, ip="system") -> bool:
    """When free space (capacity_fn()) is short of need_bytes, delete files starting with the oldest until there's enough.

    Estimate first: if deleting every deletable file still wouldn't be enough, delete nothing and return False, rather than
    deleting files and having the upload fail anyway. Locked, so concurrent uploads don't delete twice.
    """
    with _evict_lock:
        if capacity_fn() >= need_bytes:
            return True
        rows = evictable_files()
        if capacity_fn() + sum(int(r["size"] or 0) for r in rows) < need_bytes:
            log_event(ip, "AUTO_EVICT", "INSUFFICIENT", detail=f"NEED={need_bytes} EVICTABLE={len(rows)}", level=logging.WARNING)
            return False
        removed_bytes, ids = 0, []
        with connect() as conn:
            for row in rows:
                if capacity_fn() >= need_bytes:
                    break
                if _purge(conn, row):
                    removed_bytes += int(row["size"] or 0)
                    ids.append(row["id"])
        ok = capacity_fn() >= need_bytes
        log_event(ip, "AUTO_EVICT", "SUCCESS" if ok else "INSUFFICIENT",
                  detail=f"NEED={need_bytes} REMOVED={len(ids)} BYTES={removed_bytes} IDS={','.join(map(str, ids[:50]))}",
                  level=logging.INFO if ok else logging.WARNING)
        return ok


def set_files_locked(ids, locked: bool):
    """Lock/unlock file shares. Locking also restores active (rescuing files that expired but weren't cleaned up yet). Returns the count affected."""
    ids = [int(i) for i in ids]
    if not ids:
        return 0
    marks = ",".join("?" * len(ids))
    with connect() as conn:
        if locked:
            cur = conn.execute(f"UPDATE shares SET locked=1, active=1 WHERE {_FILE_WHERE} AND id IN ({marks})", ids)
        else:
            cur = conn.execute(f"UPDATE shares SET locked=0 WHERE {_FILE_WHERE} AND id IN ({marks})", ids)
        return cur.rowcount


def get_share_by_token(token):
    """Get a valid share by link token; an expired (and unlocked) one is deactivated and its file deleted along the way, returning None.

    The record is kept for now (so the home page's local history shows "expired" rather than "deleted"); cleanup_expired deletes it later.
    """
    with connect() as conn:
        row = conn.execute("SELECT * FROM shares WHERE token=? AND active=1", (token,)).fetchone()
        if not row:
            return None
        if row["expires_at"] and row["expires_at"] <= iso(utcnow()) and not row["locked"]:
            conn.execute("UPDATE shares SET active=0 WHERE id=?", (row["id"],))
            try:
                _remove_stored(row)
            except Exception:
                logger.exception("failed to remove expired share %s", row["id"])
            return None
        return row


SPECIAL_CODE = codes.SPECIAL_CODE  # Opens the How-to page; never assigned to a share


class RedeemBlocked(Exception):
    """Retrieval refused: in cooldown (cooldown_until is when it ends) or blocked (cooldown_until is None)."""

    def __init__(self, cooldown_until=None):
        super().__init__(cooldown_until or "blacklisted")
        self.cooldown_until = cooldown_until


def redeem_code(lookup, ip, user_agent):
    """Find a share by its code lookup id (see codes.py). Returns (row, fail_count, blacklisted); row is None for a wrong code."""
    blocked, until = check_cooldown(ip)
    if blocked:
        log_event(ip, "REDEEM", "COOLDOWN", detail=f"UNTIL={until}", user_agent=user_agent, level=logging.WARNING)
        raise RedeemBlocked(until)
    if is_blacklisted(ip):
        log_event(ip, "REDEEM", "BLACKLISTED", user_agent=user_agent, level=logging.WARNING)
        raise RedeemBlocked()
    with connect() as conn:
        row = conn.execute(f"SELECT * FROM shares WHERE code_lookup=? AND {_ALIVE_WHERE}", (lookup, iso(utcnow()))).fetchone()
    if not row:
        count, cooldown, blacklisted = record_failed_attempt(ip)
        detail = f"FAIL_COUNT={count}"
        if cooldown: detail += f" COOLDOWN_UNTIL={cooldown}"
        if blacklisted: detail += " BLACKLIST=TRUE"
        log_event(ip, "REDEEM", "FAIL", detail=detail, user_agent=user_agent, level=logging.WARNING)
        return None, count, blacklisted
    clear_failed_attempts(ip)
    log_event(ip, "REDEEM", "SUCCESS", row["id"], f"CODE={row['code'] or '(e2e)'}", user_agent)
    return row, 0, False


_mirror_locks: dict = {}
_mirror_locks_guard = threading.Lock()


def _mirror_lock(share_id) -> threading.Lock:
    with _mirror_locks_guard:
        return _mirror_locks.setdefault(share_id, threading.Lock())


def mirror_to_github(share_id) -> bool:
    """Upload the file to the private GitHub repo and record path/sha. Called as a background task; returns whether it succeeded.

    Locked per share: if the user clicks "Download via GitHub" while the background mirror after upload is still running, it waits for it instead of uploading another copy.
    """
    if not github_mirror.enabled():
        return False
    with _mirror_lock(share_id):
        with connect() as conn:
            row = conn.execute("SELECT id, type, token, original_name, storage_path, github_path, one_time, e2e FROM shares WHERE id=?", (share_id,)).fetchone()
        if not row or row["type"] != "file":
            return False
        if row["github_path"]:
            return True
        abs_path = settings.data_dir / row["storage_path"]
        if not abs_path.is_file():
            return False
        size = abs_path.stat().st_size
        try:
            if row["e2e"] and github_mirror.pieces_fit(size) and _github_room(size):
                # End-to-end encrypted shares (ciphertext only, one-time ones too): pieces in the repo, which the share page fetches and decrypts directly, no manual decrypting
                result = github_mirror.mirror_pieces(row["token"], str(abs_path), size)
            else:
                # Older unencrypted shares: one-time ones only use a draft release (deleting it removes it for good, no copy left in the repo history)
                # End-to-end encrypted but too big (or the repo is full): release, with a file name that doesn't reveal the original
                name = "shareweb-encrypted.bin" if row["e2e"] else (row["original_name"] or "download.bin")
                # All end-to-end encrypted files go to releases: the repo is full, so even small files can't go in
                result = github_mirror.mirror(row["token"], name, str(abs_path), release_only=bool(row["one_time"] or row["e2e"]))
        except Exception:
            logger.exception("github mirror upload error")
            return False
        if not result:
            return False
        remote, sha = result
        if not remote.startswith("release:"):
            _add_github_hist(size)
        with connect() as conn:
            updated = conn.execute("UPDATE shares SET github_path=?, github_sha=? WHERE id=?", (remote, sha, share_id)).rowcount
        if not updated:
            # The share was cleaned up during the upload; delete the copy just uploaded so it isn't orphaned.
            github_mirror.delete(remote, sha)
            return False
        log_event("system", "GITHUB_MIRROR", "SUCCESS", share_id, f"PATH={remote}")
        return True


def _github_hist() -> int:
    """Content added to the repo since the last squash (on first use, the repo size GitHub reports)."""
    v = app_settings.github_hist_bytes()
    if v is None:
        v = github_mirror.repo_size_bytes() or 0
        app_settings.set_github_hist_bytes(v)
    return v


def _add_github_hist(n: int):
    app_settings.set_github_hist_bytes(_github_hist() + int(n))


def _github_active_bytes() -> int:
    with connect() as conn:
        return int(conn.execute("SELECT COALESCE(SUM(size),0) FROM shares WHERE github_path LIKE 'parts/%' OR github_path LIKE 'files/%'").fetchone()[0])


def _github_room(size: int) -> bool:
    """Whether the repo can take size more bytes: squash first if the history is too long; refuse if too much content is still in use (squashing wouldn't help)."""
    if _github_hist() + size > github_mirror.SQUASH_AT:
        squash_github_history(force=True)
    return _github_active_bytes() + size <= github_mirror.ACTIVE_MAX


def _mirror_owner(tokens):
    def owned(key):
        if key in tokens:
            return True
        base, sep, idx = key.rpartition("-")   # Files of a multi-file share mirrored individually: <token>-<index>
        return bool(sep) and idx.isdigit() and base in tokens
    return owned


def squash_github_history(force: bool = False) -> bool:
    """"Rotation" of the GitHub mirror repo: once content added since the last squash exceeds SQUASH_AT, replace the branch with a new root commit holding only still-valid shares."""
    if not github_mirror.enabled() or (not force and _github_hist() <= github_mirror.SQUASH_AT):
        return False
    with connect() as conn:
        tokens = {r[0] for r in conn.execute("SELECT token FROM shares")}
    kept = github_mirror.squash(_mirror_owner(tokens))
    if kept is None:
        return False
    app_settings.set_github_hist_bytes(kept)
    log_event("system", "GITHUB_SQUASH", "SUCCESS", detail=f"KEPT_BYTES={kept}")
    return True


def get_github_download_url(share_id):
    """Returns {"url": short-lived link, "filename": the actual name after download}; mirrors the file on the spot if that hasn't happened yet."""
    if not github_mirror.enabled():
        return None
    query = "SELECT github_path, github_sha, original_name, e2e FROM shares WHERE id=?"
    with connect() as conn:
        row = conn.execute(query, (share_id,)).fetchone()
    if row and not row["github_path"]:
        if not mirror_to_github(share_id):
            return None
        with connect() as conn:
            row = conn.execute(query, (share_id,)).fetchone()
    if not row or not row["github_path"]:
        return None
    pieces = github_mirror.pieces_of(row["github_path"], row["github_sha"])
    try:
        # Pieces: return the first piece's link now; the page asks for each later piece right before fetching it (links are temporary)
        url = github_mirror.piece_url(row["github_path"], 0) if pieces else github_mirror.temp_download_url(row["github_path"])
    except Exception:
        logger.exception("github temp url error")
        return None
    if not url:
        return None
    name = "shareweb-encrypted.bin" if row["e2e"] else row["original_name"]
    return {"url": url, "filename": github_mirror.download_filename(row["github_path"], row["github_sha"], name),
            "release": github_mirror._parse_release(row["github_path"]) is not None, "pieces": pieces[0] if pieces else 0}


def get_github_piece_url(row, i: int) -> str | None:
    """Short-lived link to piece i of a pieces mirror."""
    pieces = github_mirror.pieces_of(row["github_path"], row["github_sha"])
    if not github_mirror.enabled() or not pieces or not 0 <= i < pieces[0]:
        return None
    try:
        return github_mirror.piece_url(row["github_path"], i)
    except Exception:
        logger.exception("github piece url error")
        return None


def _github_items(row) -> dict:
    """Files of a multi-file share already mirrored to GitHub individually {"<index>": [github_path, github_sha]}."""
    try:
        data = json.loads(row["github_items"] or "{}")
    except (IndexError, KeyError, ValueError, TypeError):
        return {}
    return data if isinstance(data, dict) else {}


def _github_cleanup(row):
    """Best effort: delete mirrored files from GitHub (the whole share's mirror and files of a multi-file share mirrored individually)."""
    if not github_mirror.enabled():
        return
    pairs = [(row["github_path"], row["github_sha"])] + [tuple(v) for v in _github_items(row).values()
                                                         if isinstance(v, list) and len(v) == 2]
    for gp, gs in pairs:
        if gp and gs:
            try:
                github_mirror.delete(gp, gs)
            except Exception:
                logger.warning("github cleanup delete failed for %s", gp)


def sweep_github_orphans() -> int:
    """Delete mirrors on GitHub whose share no longer exists (GitHub failed during deletion, or the record was deleted from the database directly). Returns the count deleted.

    Ownership is decided by token: if the share record still exists (even if the mirror is still uploading and its path isn't in the database yet), it's left alone.
    """
    if not github_mirror.enabled():
        return 0
    entries = github_mirror.list_mirrored()
    if entries is None:
        return 0
    with connect() as conn:
        tokens = {r[0] for r in conn.execute("SELECT token FROM shares")}
    owned = _mirror_owner(tokens)
    orphans = [e for e in entries if not owned(e["key"])]
    # Safety net: connecting to the wrong database (e.g. a local test using the production token) would make almost every mirror look ownerless
    if len(orphans) > 3 and len(orphans) * 2 > len(entries):
        logger.warning("github sweep skipped: %d of %d mirrored files have no share, check the database", len(orphans), len(entries))
        return 0
    removed = sum(1 for e in orphans if github_mirror.delete(e["path"], e["sha"]))
    if removed:
        log_event("system", "GITHUB_SWEEP", "SUCCESS", detail=f"REMOVED={removed}")
    return removed


def get_github_item_url(share_id, idx):
    """Short-lived GitHub link {"url", "filename", "release"} for file idx of a multi-file share; the first request uploads that file to GitHub on its own.

    The whole-zip mirror (mirror_to_github) can't serve a single file, so single files are extracted and mirrored separately on demand,
    recorded in shares.github_items, and deleted from GitHub together with the share (see _github_cleanup).
    """
    if not github_mirror.enabled():
        return None
    with _mirror_lock(("item", share_id)):
        with connect() as conn:
            row = conn.execute("SELECT * FROM shares WHERE id=? AND active=1", (share_id,)).fetchone()
        if not row or row["type"] != "file":
            return None
        zip_path = settings.data_dir / row["storage_path"]
        entry, info = bundles.entry_info(zip_path, row, idx)  # Raises EntryNotFound if it doesn't exist
        items = _github_items(row)
        hit = items.get(str(idx))
        if not hit:
            if not github_mirror.fits(info.file_size):
                return None
            tmp = settings.data_dir / f".gh-{secrets.token_hex(8)}"
            try:
                with open(tmp, "wb") as out:
                    for chunk in bundles.iter_entry(zip_path, info, 1024 * 1024):
                        out.write(chunk)
                result = github_mirror.mirror(f"{row['token']}-{idx}", entry["name"], str(tmp))
            except Exception:
                logger.exception("github item mirror error")
                result = None
            finally:
                try:
                    os.unlink(tmp)
                except OSError:
                    pass
            if not result:
                return None
            hit = list(result)
            items[str(idx)] = hit
            with connect() as conn:
                updated = conn.execute("UPDATE shares SET github_items=? WHERE id=? AND active=1",
                                       (json.dumps(items), share_id)).rowcount
            if not updated:
                # The share was deleted / expired during the upload; delete the copy just uploaded so it isn't orphaned
                github_mirror.delete(*hit)
                return None
            log_event("system", "GITHUB_MIRROR", "SUCCESS", share_id, f"ITEM={idx} PATH={hit[0]}")
    try:
        url = github_mirror.temp_download_url(hit[0])
    except Exception:
        logger.exception("github temp url error")
        return None
    if not url:
        return None
    return {"url": url, "filename": github_mirror.download_filename(hit[0], hit[1], entry["name"]),
            "release": github_mirror._parse_release(hit[0]) is not None}


# ---- One-time shares ----
# The first download (or first opening of a text) "claims" the share: the record is deactivated atomically, so a second request arriving at the same time gets nothing;
# once the content is sent, purge_one_time deletes it. If that delete never runs (e.g. the download broke off), the claim already moved the expiry to 1 hour ahead,
# and cleanup_expired deletes it as a fallback. Shares locked by the admin aren't one-time (locked means kept).
# One-time shares: after a complete download, the same browser (by the cookie issued at claim time) can download again within this time; then it's deleted.
# If the download didn't complete (network loss / cancelled / blocked), it goes back to unclaimed and anyone with the link can download again.
ONCE_RETRY = timedelta(minutes=10)


def once_github_window(size) -> timedelta:
    """With Download via GitHub the server can't see whether the download finished, so getting the link counts as downloading. The GitHub copy is then deleted
    with the share, so big files get more time, so a slow download isn't deleted halfway: at least 10 minutes, estimated at 1 MB/s, at most 2 hours."""
    return min(max(ONCE_RETRY, timedelta(seconds=(size or 0) / 1_000_000)), timedelta(hours=2))


def is_one_time(row) -> bool:
    return bool(row["one_time"]) and not row["locked"]


def _hash_secret(secret: str) -> str:
    return hashlib.sha256(secret.encode()).hexdigest()


def claim_one_time(row) -> str | None:
    """Claim a one-time share and return the claim key (stored in the claimer's cookie); None if someone else claimed it."""
    secret = secrets.token_urlsafe(24)
    with connect() as conn:
        ok = conn.execute("UPDATE shares SET active=0, claim_hash=?, claim_done=0, claim_orig_expires=expires_at, expires_at=? "
                          "WHERE id=? AND active=1 AND one_time=1 AND locked=0",
                          (_hash_secret(secret), iso(utcnow() + ONCE_RETRY), row["id"])).rowcount == 1
    if ok:
        log_event("system", "ONE_TIME", "CLAIMED", row["id"])
    return secret if ok else None


def get_claimed_share(token, secret):
    """The claimer (matching key in the cookie) fetches a claimed one-time share again within the retry window."""
    if not token or not secret:
        return None
    with connect() as conn:
        return conn.execute("SELECT * FROM shares WHERE token=? AND one_time=1 AND active=0 AND claim_hash=? AND expires_at>?",
                            (token, _hash_secret(secret), iso(utcnow()))).fetchone()



def finish_claim(share_id, claim_hash, outcome: str, window: timedelta = ONCE_RETRY):
    """A download ended. outcome: "complete" sent to the end of the file — the first time starts the retry window;
    "cut" broke off midway — back to unclaimed if it was never fully downloaded; anything else (only part of the file requested, sent normally) changes nothing."""
    if outcome not in ("complete", "cut"):
        return
    # Log after the transaction commits: logging opens another connection, and inside the transaction it would wait 5 s on our own write lock
    with connect() as conn:
        if outcome == "complete":
            changed = conn.execute("UPDATE shares SET claim_done=1, expires_at=? WHERE id=? AND claim_hash=? AND claim_done=0 AND active=0",
                                   (iso(utcnow() + window), share_id, claim_hash)).rowcount
        else:
            changed = conn.execute("UPDATE shares SET active=1, expires_at=claim_orig_expires, claim_hash=NULL, claim_orig_expires=NULL "
                                   "WHERE id=? AND claim_hash=? AND claim_done=0 AND active=0", (share_id, claim_hash)).rowcount
    if changed:
        log_event("system", "ONE_TIME", "DOWNLOADED" if outcome == "complete" else "RESTORED", share_id,
                  "" if outcome == "complete" else "DOWNLOAD_NOT_FINISHED")


def purge_one_time(share_id):
    """Delete a one-time share that was taken (record, file, thumbnail cache, GitHub mirror)."""
    with connect() as conn:
        row = conn.execute(f"SELECT {_PURGE_COLS} FROM shares WHERE id=? AND one_time=1 AND active=0", (share_id,)).fetchone()
        deleted = bool(row) and _purge(conn, row)
    if deleted:
        log_event("system", "ONE_TIME", "DELETED", detail=f"SHARE_ID={share_id}")   # The record is gone; share_id can't be referenced any more


def sweep_one_time_claims(busy=()) -> int:
    """Claims whose retry window has passed: delete those that were downloaded; restore those claimed but never fully downloaded (e.g. the browser blocked the download). Skip ones being transferred."""
    with connect() as conn:
        rows = conn.execute("SELECT id, claim_hash, claim_done FROM shares WHERE one_time=1 AND active=0 AND claim_hash IS NOT NULL "
                            "AND expires_at<=?", (iso(utcnow()),)).fetchall()
    n = 0
    for r in rows:
        if r["id"] in busy:
            continue
        if r["claim_done"]:
            purge_one_time(r["id"])
        else:
            finish_claim(r["id"], r["claim_hash"], "cut")
        n += 1
    return n


def touch_download(share_id, ip, user_agent, encrypted=False):
    try:
        with connect() as conn:
            conn.execute("UPDATE shares SET download_count=download_count+1 WHERE id=?", (share_id,))
    except Exception as e:
        logger.warning(f"Failed to update download count: {e}")
    log_event(ip, "DOWNLOAD", "SUCCESS", share_id, "MODE=ENC" if encrypted else "", user_agent)

def cleanup_expired():
    """Delete expired, unlocked shares, plus expired admin sessions and temporary blocks. Returns the number of shares deleted."""
    now = iso(utcnow())
    with connect() as conn:
        rows = conn.execute(f"SELECT {_PURGE_COLS} FROM shares WHERE expires_at IS NOT NULL AND expires_at<=? AND locked=0 "
                            "AND NOT (one_time=1 AND claim_hash IS NOT NULL)", (now,)).fetchall()
        removed, _ = _purge_rows(conn, rows)
        conn.execute("DELETE FROM admin_sessions WHERE expires_at<=?", (now,))
        conn.execute("DELETE FROM blacklist WHERE active=1 AND expires_at IS NOT NULL AND expires_at<=?", (now,))
    if removed:
        log_event("system", "CLEANUP", "SUCCESS", detail=f"REMOVED={removed}")
    return removed
