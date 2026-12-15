"""Upload / share helpers shared by the website endpoints (main.py) and the external API (api_v1.py)."""
import asyncio
import mimetypes
from contextlib import contextmanager
from pathlib import Path

from fastapi import HTTPException
from starlette.concurrency import run_in_threadpool

from .config import settings

from .services import (purge_one_time, create_share_file, evict_for_space, mirror_to_github, is_one_time, claim_one_time, get_claimed_share,
                       finish_claim, get_share_by_token, ONCE_RETRY, _hash_secret)
from . import app_settings, github_mirror


def share_url(token: str) -> str:
    return f"{settings.public_base_url}/share/{token}"


def share_payload(row) -> dict:
    return {"token": row["token"], "code": row["code"] or None, "filename": row["original_name"], "size": row["size"],
            "sha256": row["sha256"], "expires_at": None if row["locked"] else row["expires_at"],
            "url": share_url(row["token"]), "e2e": bool(row["e2e"])}


async def ensure_space(need: int, ip: str):
    """Return 507 when the disk can't fit need bytes (with "auto cleanup" on, the oldest files are deleted first to make room)."""
    if need > app_settings.upload_capacity_bytes():
        if not (settings.auto_evict and await run_in_threadpool(evict_for_space, need, app_settings.upload_capacity_bytes, ip)):
            raise HTTPException(507, "not enough disk space on server")


def disk_full_handler(ip: str):
    return (lambda need: evict_for_space(need, app_settings.upload_capacity_bytes, ip)) if settings.auto_evict else None


def create_file_share(request, background, filename, content_type, size, sha, stored_name, rel_path, ip,
                      api_key_id=None, one_time=False, e2e=None) -> dict:
    """e2e: {"meta", "lookup", "wrap"} of an end-to-end encrypted upload; the file is then ciphertext, and the server doesn't know its name or type."""
    if e2e:
        filename, mime = None, "application/octet-stream"
    else:
        # Browsers often report an empty/generic MIME for .mov etc.; fix it from the extension so the page recognises it as video.
        mime = content_type or ""
        if not mime or mime == "application/octet-stream":
            guessed, _ = mimetypes.guess_type(filename or "")
            mime = guessed or "application/octet-stream"
        filename = filename or "download.bin"
    share_id, token, code, expires_at, has_code = create_share_file(
        filename, mime, size, sha, stored_name, rel_path, ip, request.headers.get("user-agent", "-"), api_key_id, one_time, e2e)
    # One-time shares aren't mirrored to GitHub here (a GitHub link can be downloaded again and again, so "delete after one download" can't hold)
    if github_mirror.enabled() and github_mirror.fits(size) and not one_time:
        # Mirror to the private GitHub repo in the background, without delaying the upload response.
        background.add_task(mirror_to_github, share_id)
    # code_ok: whether the code of an end-to-end encrypted share is usable (False if someone else took it during the upload; then only the link works)
    return {"ok": True, "id": share_id, "token": token, "code": code or None, "filename": filename, "size": size, "sha256": sha,
            "expires_at": expires_at, "url": share_url(token), "one_time": bool(one_time), "e2e": bool(e2e), "code_ok": has_code}


# ---- One-time shares ----
# The first download (or the /claim the page calls before downloading) claims the share and gives this browser a cookie only it knows.
# After a complete download, the browser with that cookie can download again within ONCE_RETRY (a fallback when a browser / antivirus blocks the download);
# everyone else gets 404. If the download didn't complete, the share goes back to unclaimed. services.sweep_one_time_claims deletes it when the time is up.
ONCE_COOKIE = "sw_once_"
_busy: dict[int, int] = {}   # id of a one-time share being transferred -> number of transfers; not deleted while transferring


def busy_ids() -> set[int]:
    return {k for k, v in _busy.items() if v > 0}


@contextmanager
def busy(share_id: int):
    """Mark a share as in use (e.g. being uploaded to GitHub); meanwhile expiry cleanup won't delete or restore it."""
    _busy[share_id] = _busy.get(share_id, 0) + 1
    try:
        yield
    finally:
        _busy[share_id] -= 1
        if not _busy[share_id]:
            _busy.pop(share_id, None)


def find_share(token: str, request=None):
    """Get a share by token. A claimed one-time share is visible only to its claimer (matching cookie). Returns (row, the claimer's claim_hash or None)."""
    row = get_share_by_token(token)
    if row or request is None:
        return row, None
    secret = request.cookies.get(ONCE_COOKIE + token)
    row = get_claimed_share(token, secret)
    return (row, _hash_secret(secret)) if row else (None, None)


def claim(row, owner_hash):
    """One-time share: the claimer keeps the existing claim; otherwise make a new claim (404 if someone else claimed it). Returns (claim_hash, newly issued key or None)."""
    if owner_hash:
        return owner_hash, None
    secret = claim_one_time(row)
    if not secret:
        raise HTTPException(404, "share not found or expired")
    return _hash_secret(secret), secret


def set_claim_cookie(response, token: str, secret: str | None):
    if secret:
        response.set_cookie(ONCE_COOKIE + token, secret, max_age=86400, httponly=True, samesite="lax",
                            secure=settings.public_base_url.startswith("https://"))
    return response


def watch_once(request, share_id: int, claim_hash: str):
    """Have OnceWatchMiddleware watch this download and decide afterwards whether it was sent completely."""
    slot = request.scope.get("sw_once")
    if slot is not None:
        slot.update(share_id=share_id, claim_hash=claim_hash)


class OnceWatchMiddleware:
    """Outermost ASGI middleware: decides whether a one-time share's download was sent to the client completely.

    It must sit outside every BaseHTTPMiddleware: those silently swallow further data after the client disconnects and don't
    listen for disconnects, so the download response inside them thinks it finished. uvicorn also drops data silently after a
    disconnect, so this listens for http.disconnect itself: if it arrives before the last chunk is sent, the download didn't finish.
    (Data counts as sent once it's in the OS send buffer; a very small file may be "sent" yet never received — the retry window covers that.)
    """

    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http" or not scope["path"].startswith("/download/"):
            return await self.app(scope, receive, send)
        track = scope["sw_once"] = {}
        st = {"status": 0, "length": None, "range_to_end": True, "sent": 0, "done": False, "gone": False, "started": False}

        async def watch_disconnect():
            # Only listen once the response has started, so the request body isn't taken; after a disconnect uvicorn returns http.disconnect on every receive, so other listeners aren't affected
            while True:
                msg = await receive()
                if msg["type"] == "http.disconnect":
                    if not st["done"]:
                        st["gone"] = True
                    return

        async def w_send(msg):
            if msg["type"] == "http.response.start" and track:
                st["status"], st["started"] = msg["status"], True
                st["watcher"] = asyncio.create_task(watch_disconnect())
                _busy[track["share_id"]] = _busy.get(track["share_id"], 0) + 1
                h = {k.decode().lower(): v.decode() for k, v in msg.get("headers", [])}
                if "content-length" in h:
                    st["length"] = int(h["content-length"])
                if "content-range" in h:   # Range requests: the download only counts as complete if it ran to the end of the file
                    rng, _, total = h["content-range"].removeprefix("bytes ").partition("/")
                    st["range_to_end"] = total.isdigit() and rng.partition("-")[2] == str(int(total) - 1)
            elif msg["type"] == "http.response.body":
                st["sent"] += len(msg.get("body", b""))
                await send(msg)
                if not msg.get("more_body", False) and not st["gone"]:
                    st["done"] = True
                return
            await send(msg)

        try:
            await self.app(scope, receive, w_send)
        finally:
            if st.get("watcher"):
                await asyncio.sleep(0)   # Let a disconnect message that already arrived be handled first
                st["watcher"].cancel()
            if track and st["started"]:
                sid = track["share_id"]
                _busy[sid] -= 1
                if not _busy[sid]:
                    _busy.pop(sid, None)
                ok = st["done"] and not st["gone"] and st["status"] in (200, 206) and (st["length"] is None or st["sent"] == st["length"])
                if not ok:
                    # Disconnected / failed midway. If other transfers of the same share are running (download managers fetching in parallel), leave the decision to them
                    outcome = "cut" if not _busy.get(sid) else ""
                else:
                    outcome = "complete" if st["range_to_end"] else ""   # Only a middle section was requested: counts as neither complete nor failed
                await run_in_threadpool(finish_claim, sid, track["claim_hash"], outcome)


def read_text_once(row, owner_hash=None) -> tuple[str, str | None]:
    """Read a text share's text. Reading a one-time share claims it (counts as viewed); the same browser can open it again within the retry window.
    Returns (text, newly issued claim key or None). 404 if someone else claimed it."""
    try:
        text = (settings.data_dir / row["storage_path"]).read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError):
        raise HTTPException(404, "text content missing")
    secret = None
    if is_one_time(row):
        claim_hash, secret = claim(row, owner_hash)
        finish_claim(row["id"], claim_hash, "complete")
    return text, secret


def confirm_once(row, owner_hash) -> bool:
    """End-to-end encrypted one-time share: the recipient's browser has received and verified the whole file (or text); delete it now instead of waiting for the retry window.
    Only the claimer (cookie) can confirm. Returns whether it was deleted."""
    if not is_one_time(row) or not owner_hash or row["claim_hash"] != owner_hash:
        return False
    purge_one_time(row["id"])
    return True


def resolve_share_path(row) -> Path:
    """Check that storage_path is inside the data directory and exists; return the absolute path."""
    abs_path = (settings.data_dir / Path(row["storage_path"])).resolve()
    root = settings.data_dir.resolve()
    if root not in abs_path.parents or not abs_path.is_file():
        raise HTTPException(404, "file missing")
    return abs_path
