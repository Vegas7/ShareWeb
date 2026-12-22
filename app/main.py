import asyncio
import threading
import ipaddress
import logging
import mimetypes
import secrets
from contextlib import asynccontextmanager
from datetime import datetime, time, timedelta, timezone
from pathlib import Path
from typing import Optional
from urllib.parse import quote

from fastapi import APIRouter, BackgroundTasks, Cookie, Depends, FastAPI, HTTPException, Request, Response
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse, PlainTextResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from starlette.concurrency import run_in_threadpool
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import ClientDisconnect

from .config import settings
from .database import init_db, connect
from .deps import client_ip, ensure_not_blacklisted
from .logging_config import setup_logging
from .security import (utcnow, iso, require_admin_session, admin_locked_until, record_admin_failure,
                       clear_admin_failures)
from .services import (get_github_piece_url, squash_github_history, lookup_taken, SPECIAL_CODE, RedeemBlocked, cleanup_expired, sweep_github_orphans, sweep_one_time_claims, ONCE_RETRY, once_github_window, finish_claim, cleanup_old_files, create_share_file, create_share_text,
                       delete_files, evict_for_space, evictable_files, get_active_file_by_sha256, get_github_download_url,
                       get_github_item_url, get_share_by_token, list_files, log_event, mirror_to_github, redeem_code, set_bundle, set_files_locked,
                       share_status, touch_download, is_one_time)
from .storage import save_upload_stream, save_text, cleanup_stale_uploads, UploadTooLarge, BadUpload, DiskFull, safe_delete
from . import crypto
from . import github_mirror
from . import geoip, visitors
from . import app_settings
from . import batches, bundles, resumable, codes
from . import api_v1, apikeys, llm_doc
from .shareops import (share_payload as _share_payload, ensure_space as _ensure_space, disk_full_handler as _disk_full_handler,
                       create_file_share as _create_file_share, resolve_share_path as _resolve_share_path,
                       read_text_once, confirm_once, find_share, claim as _claim, set_claim_cookie, watch_once, busy_ids, busy as _busy, OnceWatchMiddleware)

setup_logging()
logger = logging.getLogger(__name__)


async def cleanup_loop():
    # All in the thread pool: cleaning up expired files may delete GitHub mirrors (over the network), which would block the whole event loop if called directly
    while True:
        try:
            await run_in_threadpool(cleanup_expired)
        except Exception:
            logger.exception("cleanup failed")
        try:
            pruned = await run_in_threadpool(visitors.prune, settings.visitor_retention_days)
            if pruned:
                logger.info("pruned %d old visitor records", pruned)
        except Exception:
            logger.exception("visitor prune failed")
        try:
            stale = await run_in_threadpool(cleanup_stale_uploads) + await run_in_threadpool(resumable.cleanup_stale)
            if stale:
                logger.info("removed %d stale partial uploads", stale)
        except Exception:
            logger.exception("stale upload cleanup failed")
        try:
            await run_in_threadpool(sweep_github_orphans)
            await run_in_threadpool(squash_github_history)
        except Exception:
            logger.exception("github sweep failed")
        await asyncio.sleep(3600)


async def once_sweep_loop():
    # Delete one-time shares whose retry window is over (or restore those not fully downloaded); skip ones being transferred
    while True:
        await asyncio.sleep(30)
        try:
            await run_in_threadpool(sweep_one_time_claims, busy_ids())
        except Exception:
            logger.exception("one-time sweep failed")


async def visitor_flush_loop():
    while True:
        await asyncio.sleep(5)
        try:
            await run_in_threadpool(visitors.flush)
        except Exception:
            logger.exception("visitor flush failed")


@asynccontextmanager
async def lifespan(app: FastAPI):
    for p in (settings.data_dir, settings.log_dir, settings.database_dir):
        p.mkdir(parents=True, exist_ok=True)
    init_db()
    app_settings.load()
    # Shares created before the upgrade (4-digit codes) have no lookup id yet: add them in the background without delaying startup
    threading.Thread(target=codes.fill_missing_lookups, name="code-lookups", daemon=True).start()
    task = asyncio.create_task(cleanup_loop())
    flusher = asyncio.create_task(visitor_flush_loop())
    once_sweeper = asyncio.create_task(once_sweep_loop())
    try:
        yield
    finally:
        for t in (task, flusher, once_sweeper):
            t.cancel()
            try:
                await t
            except asyncio.CancelledError:
                pass
        try:
            visitors.flush()  # Before exiting, save visitor records still held in memory
        except Exception:
            logger.exception("final visitor flush failed")


app = FastAPI(title="ShareWeb", docs_url=None, redoc_url=None, lifespan=lifespan)

class NoCacheHTMLMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request, call_next):
        # Log visitor IPs (pages and API requests only; without the query string, so parameters such as those in share links aren't recorded)
        if visitors.should_record(request.url.path):
            visitors.record(client_ip(request), request.url.path, request.headers.get("user-agent"))
        response = await call_next(request)
        if request.url.path in ("/", "/admin", "/special") or request.url.path.startswith("/share/"):
            response.headers["Cache-Control"] = "no-store"
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["Referrer-Policy"] = "same-origin"
        response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
        return response

app.add_middleware(NoCacheHTMLMiddleware)
# Whether a one-time share's download was sent completely; must be outermost (middleware added later wraps the earlier), see shareops.OnceWatchMiddleware
app.add_middleware(OnceWatchMiddleware)
app.mount("/static", StaticFiles(directory=settings.web_dir / "static"), name="static")

class RedeemRequest(BaseModel):
    # Code lookup id (computed by the browser with Argon2id, see codes.py); the server never receives the code itself
    lookup: str = Field(pattern=r"^[0-9a-f]{32}$")

class E2EFields(BaseModel):
    """End-to-end encrypted share: the file details encrypted by the browser, plus the code lookup id and the content key wrapped with the code (see web/static/js/e2e.js)."""
    # The file list of a multi-file share is in here too (up to 50 file names)
    meta: str = Field(min_length=1, max_length=65536)
    lookup: Optional[str] = Field(default=None, pattern=r"^[0-9a-f]{32}$")
    wrap: Optional[str] = Field(default=None, max_length=200)
    code_len: Optional[int] = Field(default=None, ge=4, le=8)
    # Multi-file shares: thumbnails / previews made by the browser, encrypted, base64 (up to about 4 MB of ciphertext)
    thumbs: Optional[str] = Field(default=None, max_length=6_000_000, pattern=r"^[A-Za-z0-9+/=]*$")

class ShareStatusRequest(BaseModel):
    tokens: list[str] = Field(max_length=200)

class UploadInitRequest(BaseModel):
    sha256: str = Field(pattern=r"^[0-9a-fA-F]{64}$")
    size: int = Field(ge=0)
    filename: str = Field(default="", max_length=4096)
    content_type: Optional[str] = Field(default=None, max_length=200)
    upload_id: Optional[str] = Field(default=None, pattern=r"^[0-9a-f]{32}$")
    # One-time shares: don't reuse an identical file already on the server; create a separate share
    one_time: bool = False
    # End-to-end encrypted upload (sha256 / size are of the ciphertext); never reuses existing files
    e2e: Optional[E2EFields] = None

class BatchFile(BaseModel):
    sha256: str = Field(pattern=r"^[0-9a-fA-F]{64}$")
    size: int = Field(ge=0)
    filename: str = Field(default="", max_length=4096)
    content_type: Optional[str] = Field(default=None, max_length=200)

class BatchInitRequest(BaseModel):
    files: list[BatchFile] = Field(min_length=1, max_length=batches.MAX_FILES)
    # Resuming a whole batch: with the previous batch_id, files already or partly uploaded are claimed
    batch_id: Optional[str] = Field(default=None, pattern=r"^[0-9a-f]{32}$")

class TextShareRequest(BaseModel):
    # base64 of the ciphertext when end-to-end encrypted
    text: str = Field(min_length=1)
    one_time: bool = False
    e2e: Optional[E2EFields] = None

class AdminLoginRequest(BaseModel):
    password: str

class AdminCleanupRequest(BaseModel):
    days: Optional[int] = Field(default=None)

class AdminIpsRequest(BaseModel):
    ips: list[str] = Field(min_length=1, max_length=1000)
    reason: Optional[str] = Field(default=None, max_length=200)

class AdminDeleteFilesRequest(BaseModel):
    ids: list[int] = Field(min_length=1, max_length=1000)

class AdminLockFilesRequest(BaseModel):
    ids: list[int] = Field(min_length=1, max_length=1000)
    locked: bool

class AdminPasswordRequest(BaseModel):
    current: str = Field(max_length=256)
    new: str = Field(min_length=app_settings.MIN_ADMIN_PASSWORD, max_length=256)

class AdminApiKeyRequest(BaseModel):
    name: str = Field(min_length=1, max_length=60)

class AdminSettingsRequest(BaseModel):
    # Only fields that are sent are changed. Max file size (MB); 0 = unlimited (still bounded by free disk space)
    max_upload_mb: Optional[int] = Field(default=None, ge=0, le=app_settings.MAX_UPLOAD_MB_CAP)
    # Delete the oldest files automatically when the disk runs short
    auto_evict: Optional[bool] = None
    # Code length for new shares (4 / 6 / 8, letters + digits)
    code_length: Optional[int] = None

@app.get("/", response_class=HTMLResponse)
async def index():
    return (settings.web_dir / "index.html").read_text(encoding="utf-8")

@app.get("/share/{token}", response_class=HTMLResponse)
async def share_page(token: str, request: Request):
    ip = ensure_not_blacklisted(request)
    row, _ = find_share(token, request)
    if not row:
        log_event(ip, "OPEN_SHARE", "NOT_FOUND", detail="TOKEN_INVALID_OR_EXPIRED", user_agent=request.headers.get("user-agent","-"), level=logging.WARNING)
        return HTMLResponse((settings.web_dir / "expired.html").read_text(encoding="utf-8"), status_code=410)
    log_event(ip, "OPEN_SHARE", "SUCCESS", row["id"], f"TYPE={row['type']}", request.headers.get("user-agent","-"))
    return (settings.web_dir / "share.html").read_text(encoding="utf-8")

@app.get("/admin", response_class=HTMLResponse)
async def admin_page():
    return (settings.web_dir / "admin.html").read_text(encoding="utf-8")

@app.get("/api/config")
async def public_config():
    """For the home page: shows the upload limits and checks file sizes before uploading."""
    return {"max_upload_bytes": settings.max_upload_bytes, "max_text_bytes": settings.max_text_bytes,
            "retention_days": settings.retention_days,
            # End-to-end encryption: the length of new codes, plus the site salt and Argon2id parameters the browser uses to compute code lookup ids
            "code_length": await run_in_threadpool(codes.length), "code_salt": await run_in_threadpool(codes.salt_b64),
            # Boxes in the retrieve field: the length of new codes, or a longer older code among still-valid shares
            "code_input_len": await run_in_threadpool(codes.input_length),
            "argon2": codes.ARGON}

@app.post("/api/share-status")
async def share_status_api(request: Request, payload: ShareStatusRequest):
    """For the home page's local history: mark "deleted / expired", and fill in codes of still-valid shares (older history entries didn't store them),
    and say until when they're available and how often they were downloaded.
    Holding the link (token) opens the share anyway, and the share page shows all of this, so returning it to the token holder reveals nothing more."""
    ensure_not_blacklisted(request)
    tokens = [t for t in payload.tokens if isinstance(t, str) and 0 < len(t) <= 64]
    status, codes, info = await run_in_threadpool(share_status, tokens)
    return {"status": status, "codes": codes, "info": info}

@app.post("/api/upload/init")
async def upload_init(request: Request, payload: UploadInitRequest):
    """Resumable upload, step 1: if the server already has the same file, return it; otherwise return the session id and the bytes received so far (see resumable.py)."""
    ip = ensure_not_blacklisted(request)
    sha = payload.sha256.lower()
    e2e = payload.e2e
    if e2e and e2e.lookup and await run_in_threadpool(lookup_taken, e2e.lookup):
        # The code the browser picked at random collides with another share (happens now and then with short codes): pick another and retry
        raise HTTPException(409, "code taken")
    row = None if (payload.one_time or e2e) else await run_in_threadpool(get_active_file_by_sha256, sha)
    if row:
        return {"exists": True, **_share_payload(row)}
    limit = settings.max_upload_bytes
    if limit is not None and e2e:
        limit += (limit // 1048576 + 2) * 48   # Encryption adds 48 bytes per 1 MiB
    if limit is not None and payload.size > limit:
        raise HTTPException(413, "file too large")
    upload_id, offset = await run_in_threadpool(
        resumable.open_session, sha, payload.size, None if e2e else (payload.filename or None),
        None if e2e else payload.content_type, ip, payload.upload_id)
    if e2e:
        await run_in_threadpool(resumable.set_e2e, upload_id, e2e.meta, e2e.lookup, e2e.wrap, e2e.code_len, e2e.thumbs)
    await _ensure_space(payload.size - offset, ip)
    if offset:
        log_event(ip, "UPLOAD_RESUME", "SUCCESS", detail=f"ID={upload_id} OFFSET={offset} SIZE={payload.size} SHA256={sha}")
    return {"exists": False, "upload_id": upload_id, "offset": offset, "max_chunk": resumable.MAX_CHUNK_BYTES}

@app.put("/api/upload/{upload_id}")
async def upload_chunk(upload_id: str, offset: int, request: Request, background: BackgroundTasks, one_time: int = 0):
    """Resumable upload, step 2: the request body is the part of the file starting at offset; once complete, the SHA-256 is checked and the share created (one-time with one_time=1)."""
    ip = ensure_not_blacklisted(request)
    if len(upload_id) != 32 or any(c not in "0123456789abcdef" for c in upload_id):
        raise HTTPException(404, "upload not found")
    try:
        row, received, done = await resumable.receive_chunk(upload_id, offset, request.stream(), _disk_full_handler(ip))
    except resumable.UploadNotFound:
        raise HTTPException(404, "upload not found")
    except resumable.OffsetMismatch as exc:
        return JSONResponse({"detail": "offset mismatch", "offset": exc.offset}, status_code=409)
    except resumable.ChecksumMismatch:
        log_event(ip, "UPLOAD", "CHECKSUM_MISMATCH", detail=f"ID={upload_id}", level=logging.WARNING)
        raise HTTPException(422, "checksum mismatch")
    except UploadTooLarge:
        raise HTTPException(413, "chunk too large")
    except DiskFull:
        logger.warning("upload aborted: disk almost full ip=%s", ip)
        raise HTTPException(507, "not enough disk space on server")
    except ClientDisconnect:
        logger.info("upload chunk aborted by client ip=%s id=%s offset=%d", ip, upload_id, offset)
        return Response(status_code=400)
    if not done:
        return {"done": False, "offset": received}
    if row["batch_id"]:
        # Multi-file uploads: files are staged first and zipped together by /api/batch/{id}/complete once the whole batch is in
        return {"done": True, "staged": True}
    stored_name, rel_path = done
    e2e = ({"meta": row["e2e_meta"], "lookup": row["code_lookup"], "wrap": row["code_wrap"], "code_len": row["code_len"],
            "thumbs": row["e2e_thumbs"]}
           if row["e2e"] else None)
    return {"done": True, **await run_in_threadpool(_create_file_share, request, background, row["filename"], row["content_type"],
                                                    received, row["sha256"], stored_name, rel_path, ip, None, bool(one_time), e2e)}

@app.post("/api/batch/init")
async def batch_init(request: Request, payload: BatchInitRequest):
    """Multi-file upload, step 1: create (or find) an upload session for every file; chunks are then sent with PUT /api/upload/{id} as usual."""
    ip = ensure_not_blacklisted(request)
    files = [{"sha256": f.sha256.lower(), "size": f.size, "filename": f.filename,
              "content_type": f.content_type} for f in payload.files]
    return await run_in_threadpool(batches.init_batch, files, ip, None, payload.batch_id)

@app.post("/api/batch/{batch_id}/complete")
async def batch_complete(batch_id: str, request: Request, background: BackgroundTasks, lang: str = "zh", one_time: int = 0):
    """Multi-file upload, last step: zip the staged files into one zip and create an ordinary file share from it.

    lang=en / zh decides the count suffix in the zip's name (the name is stored in the database and used for the download, so it's built in the page language at creation time).
    """
    ip = ensure_not_blacklisted(request)
    if len(batch_id) != 32 or any(c not in "0123456789abcdef" for c in batch_id):
        raise HTTPException(404, "batch not found")
    need, count = await run_in_threadpool(batches.staged_size, batch_id)
    if not count:
        raise HTTPException(404, "batch not found")
    await _ensure_space(need, ip)  # While zipping, the staged files and the zip are on disk at the same time
    staged = await run_in_threadpool(batches.build_zip, batch_id, lang if lang in ("zh", "en") else "zh")
    try:
        payload = _create_file_share(request, background, staged["filename"], "application/zip",
                                     staged["size"], staged["sha256"], staged["stored_name"],
                                     staged["rel_path"], ip, one_time=bool(one_time))
        await run_in_threadpool(set_bundle, payload["id"], bundles.dumps(staged["entries"]))
    except BaseException:
        safe_delete(staged["rel_path"])
        raise
    finally:
        await run_in_threadpool(batches.finish, batch_id)
    # Make the image thumbnails in the background first, so the gallery shows right away when the recipient opens the share page
    if any(e["view"] for e in staged["entries"]):
        background.add_task(_warm_thumbnails, payload["token"])
    log_event(ip, "UPLOAD_BATCH", "SUCCESS", payload["id"],
              f"FILES={staged['count']} SIZE={staged['size']} SHA256={staged['sha256']} CODE={payload['code']}",
              request.headers.get("user-agent", "-"))
    return payload

@app.post("/api/upload")
async def upload_file(request: Request, background: BackgroundTasks, one_time: int = 0):
    """Upload in one request (multipart); the website normally uses the resumable upload above; this is the fallback when the SHA-256 can't be computed."""
    ip = ensure_not_blacklisted(request)
    try:
        length = int(request.headers.get("content-length") or 0)
    except ValueError:
        length = 0
    limit = settings.max_upload_bytes
    if limit is not None and length > limit + 4*1024*1024:
        raise HTTPException(413, "file too large")
    await _ensure_space(length, ip)
    stored_name = secrets.token_hex(16) + ".share"
    try:
        # Streamed into the data directory, not through /tmp; the partial file is deleted on failure/disconnect.
        rel_path, size, sha, filename, content_type = await save_upload_stream(request, stored_name, on_disk_full=_disk_full_handler(ip))
    except UploadTooLarge:
        raise HTTPException(413, "file too large")
    except DiskFull:
        logger.warning("upload aborted: disk almost full ip=%s", ip)
        raise HTTPException(507, "not enough disk space on server")
    except BadUpload as exc:
        raise HTTPException(400, f"bad upload: {exc}")
    except ClientDisconnect:
        logger.info("upload aborted by client ip=%s", ip)
        return Response(status_code=400)
    except Exception:
        logger.exception("upload save failed")
        raise HTTPException(500, "upload failed")
    return _create_file_share(request, background, filename, content_type, size, sha, stored_name, rel_path, ip, one_time=bool(one_time))

@app.post("/api/text")
async def upload_text(request: Request, payload: TextShareRequest):
    ip = ensure_not_blacklisted(request)
    stored_name = secrets.token_hex(16) + ".share"
    e2e = payload.e2e.model_dump() if payload.e2e else None
    if e2e and e2e["lookup"] and await run_in_threadpool(lookup_taken, e2e["lookup"]):
        raise HTTPException(409, "code taken")
    try:
        # End-to-end encrypted text is base64 of the ciphertext, about 1/3 larger than the original
        rel_path, size, sha = save_text(payload.text, stored_name, settings.max_text_bytes * 4 // 3 + 4096 if e2e else None)
    except ValueError:
        raise HTTPException(413, "text too large")
    share_id, token, code, expires_at, has_code = await run_in_threadpool(
        lambda: create_share_text(stored_name, rel_path, size, sha, ip, request.headers.get("user-agent", "-"), one_time=payload.one_time, e2e=e2e))
    return {"ok": True, "id": share_id, "token": token, "code": code or None, "filename": None if e2e else "text.txt", "size": size,
            "sha256": None if e2e else sha, "expires_at": expires_at, "url": f"{settings.public_base_url}/share/{token}",
            "one_time": payload.one_time, "e2e": bool(e2e), "code_ok": has_code}

@app.get("/api/share/{token}")
async def share_meta(token: str, request: Request):
    ensure_not_blacklisted(request)
    row, owner = find_share(token, request)
    if not row:
        raise HTTPException(404, "share not found or expired")
    # One-time text share: reading the text claims it; afterwards only this browser can open it again within the retry window (see shareops.read_text_once)
    once = is_one_time(row)
    text, secret = await run_in_threadpool(read_text_once, row, owner) if row["type"] == "text" else (None, None)
    claimed = once and bool(owner or secret)
    # The key is visible to whoever holds the share link (the link holder is who encrypted downloads are for). For end-to-end encrypted shares the server has no key; the page creates the encrypted text itself.
    e2e = bool(row["e2e"])
    enc_key = row["enc_key"] if row["type"] == "file" and not e2e else None
    # One-time shares can also be downloaded via GitHub (only by the claimer, see share_github_url); single files inside a multi-file share can't (whole package only)
    github_available = github_mirror.enabled() and row["type"] == "file" and github_mirror.fits(row["size"] or 0)
    bundle = bundles.public_entries(row) if row["type"] == "file" else None
    # github_items: single files of a multi-file share can also be downloaded via GitHub
    # github_direct_max: files up to this size are in the GitHub repo, where the page can read them itself (see "direct" in share_github_url)
    return set_claim_cookie(JSONResponse({"one_time": once, "claimed": claimed, "retry_minutes": int(ONCE_RETRY.total_seconds() // 60), "bundle": bundle, "github_items": bool(bundle) and github_mirror.enabled() and not once, "github_direct_max": settings.github_max_bytes, "token": row["token"], "code": row["code"] or None, "url": f"{settings.public_base_url}/share/{row['token']}", "type": row["type"],
        # End-to-end encrypted shares: the file name / type / plaintext SHA-256 are in e2e_meta (only a browser with the key can open it); size and sha256 are of the ciphertext
        "e2e": e2e, "e2e_meta": row["e2e_meta"], "has_code": bool(row["code_lookup"]), "code_len": (row["code_len"] if "code_len" in row.keys() else None),
        "e2e_thumbs": bool(row["e2e_thumbs"]),
        "filename": row["original_name"], "size": row["size"], "sha256": None if e2e else row["sha256"], "mime_type": None if e2e else row["mime_type"], "text": text, "created_at": row["created_at"], "expires_at": None if row["locked"] else row["expires_at"], "download_count": row["download_count"], "enc_key": enc_key, "github": github_available}), row["token"], secret)


@app.get("/api/share/{token}/thumbs")
async def share_thumbs(token: str, request: Request):
    """End-to-end encrypted multi-file share: the encrypted thumbnail / preview bundle (only a browser with the key can open it). Just viewing thumbnails doesn't claim a one-time share."""
    ensure_not_blacklisted(request)
    row, _ = find_share(token, request)
    if not row or not row["e2e"] or not row["e2e_thumbs"]:
        raise HTTPException(404, "no thumbnails")
    return PlainTextResponse(row["e2e_thumbs"], headers={"Cache-Control": "private, max-age=3600"})


@app.post("/api/share/{token}/claim")
async def claim_share(token: str, request: Request):
    """Claim a one-time share before the page downloads (or creates encrypted text); the claim cookie comes with this ordinary request.
    That way, even if a proxy / the browser blocks or rewrites the download itself, this browser can still retry."""
    ensure_not_blacklisted(request)
    row, owner = find_share(token, request)
    if not row or row["type"] != "file" or not is_one_time(row):
        raise HTTPException(404, "share not found or expired")
    _, secret = await run_in_threadpool(_claim, row, owner)
    return set_claim_cookie(JSONResponse({"ok": True, "retry_minutes": int(ONCE_RETRY.total_seconds() // 60)}), token, secret)


@app.post("/api/share/{token}/confirm")
async def confirm_share(token: str, request: Request):
    """One-time share: the recipient's browser has the complete file (or text) and verified it, or copied the text; delete it now (see shareops.confirm_once).
    Files must be end-to-end encrypted (otherwise the server sees the download itself); text shares may be either."""
    ip = ensure_not_blacklisted(request)
    row, owner = find_share(token, request)
    if not row or not (row["e2e"] or row["type"] == "text") or not await run_in_threadpool(confirm_once, row, owner):
        raise HTTPException(404, "share not found or expired")
    log_event(ip, "ONE_TIME", "CONFIRMED", detail=f"SHARE_ID={row['id']}", user_agent=request.headers.get("user-agent", "-"))
    return {"ok": True}


@app.get("/api/share/{token}/github")
async def share_github_url(token: str, request: Request):
    """Return a short-lived GitHub download link for the file (the token never leaves the server; only a temporary link is returned) and the file name after download."""
    ip = ensure_not_blacklisted(request)
    if not github_mirror.enabled():
        raise HTTPException(404, "github mirror not configured")
    row, owner = find_share(token, request)
    if not row or row["type"] != "file":
        raise HTTPException(404, "file not found or expired")
    if not github_mirror.fits(row["size"] or 0):
        raise HTTPException(413, "file too large for github mirror")
    # One-time shares: the link is only given after claiming (404 if someone else claimed it). The server can't see whether the GitHub download finished,
    # so getting the link counts as one download; the link only goes to the claiming browser, and the GitHub copy is deleted with the share.
    once = await run_in_threadpool(_claim, row, owner) if is_one_time(row) else None
    # If not mirrored yet, this uploads to GitHub synchronously, so it runs in the thread pool to avoid blocking the event loop. The claim isn't restored by expiry during the upload.
    with _busy(row["id"]):
        link = await run_in_threadpool(get_github_download_url, row["id"])
    if not link:
        if once and once[1]:   # Claimed just now: if there's no link, restore it so the share doesn't stay stuck as claimed
            await run_in_threadpool(finish_claim, row["id"], once[0], "cut")
        raise HTTPException(503, "github mirror not ready, please retry")
    log_event(ip, "GITHUB_LINK", "SUCCESS", row["id"], "", request.headers.get("user-agent", "-"))
    # direct: the page can read this link itself (repo files, cross-origin allowed); release files can't be, so end-to-end encrypted ones must be downloaded and then decrypted on the share page
    body = {"url": link["url"], "filename": link["filename"], "direct": not link["release"]}
    if link.get("pieces"):
        # Pieces mirror: url is the first piece; the page asks for each other piece with /github/piece/<i> right before fetching it (links are temporary)
        body["pieces"] = link["pieces"]
    if once:
        window = once_github_window(row["size"])
        await run_in_threadpool(finish_claim, row["id"], once[0], "complete", window)
        body["retry_minutes"] = int(window.total_seconds() // 60)
    # filename: the actual name after downloading through this link (for large files on releases, GitHub strips non-ASCII characters).
    return set_claim_cookie(JSONResponse(body), token, once[1] if once else None)

@app.get("/api/share/{token}/github/piece/{i}")
async def share_github_piece(token: str, i: int, request: Request):
    """Short-lived link to piece i of a pieces mirror. One-time shares: only for the browser that claimed it (it requested /github first and has the claim cookie)."""
    ensure_not_blacklisted(request)
    if not github_mirror.enabled():
        raise HTTPException(404, "github mirror not configured")
    row, owner = find_share(token, request)
    if not row or row["type"] != "file" or (is_one_time(row) and not owner):
        raise HTTPException(404, "file not found or expired")
    url = await run_in_threadpool(get_github_piece_url, row, i)
    if not url:
        raise HTTPException(503, "github mirror not ready, please retry")
    return {"url": url}

@app.get("/api/share/{token}/item/{idx}/github")
async def share_item_github_url(token: str, idx: int, request: Request):
    """Short-lived GitHub link to a single file of a multi-file share (the first request uploads that file to GitHub on its own)."""
    ip = ensure_not_blacklisted(request)
    if not github_mirror.enabled():
        raise HTTPException(404, "github mirror not configured")
    row = get_share_by_token(token)
    if not row or row["type"] != "file" or not bundles.entries(row):
        raise HTTPException(404, "file not found or expired")
    if is_one_time(row):
        raise HTTPException(403, "not available for one-time shares")
    try:
        link = await run_in_threadpool(get_github_item_url, row["id"], idx)
    except bundles.EntryNotFound:
        raise HTTPException(404, "file not found")
    if not link:
        raise HTTPException(503, "github mirror not ready, please retry")
    log_event(ip, "GITHUB_LINK", "SUCCESS", row["id"], f"ITEM={idx}", request.headers.get("user-agent", "-"))
    return {"url": link["url"], "filename": link["filename"], "direct": not link["release"]}

@app.post("/api/redeem")
async def redeem(request: Request, payload: RedeemRequest):
    ip = client_ip(request)
    ua = request.headers.get("user-agent", "-")
    try:
        row, fail_count, blacklisted = await run_in_threadpool(redeem_code, payload.lookup, ip, ua)
    except RedeemBlocked as exc:
        if exc.cooldown_until:
            return JSONResponse({"ok": False, "error": "cooldown", "cooldown_until": exc.cooldown_until}, status_code=429)
        raise HTTPException(403, "IP blacklisted")
    if blacklisted:
        raise HTTPException(403, "IP blacklisted")
    if row is None:
        return JSONResponse({"ok": False, "error": "invalid_code", "fail_count": fail_count}, status_code=404)
    # wrap: the content key of an end-to-end encrypted share, encrypted with the code; only a browser that knows the code can open it (the server only has the lookup id)
    return {"ok": True, "token": row["token"], "url": f"/share/{row['token']}", "e2e": bool(row["e2e"]), "wrap": row["code_wrap"]}

# Added when showing uploaded content straight from a share: no scripts / external resources, view it as static content only
_UPLOAD_CSP = "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; media-src 'self'; sandbox"
# Only one thumbnail is made at a time (the server has little memory); requests wait in the event loop, not in the thread pool
_thumb_sem = asyncio.Semaphore(1)


def _warm_thumbnails(token: str):
    row = get_share_by_token(token)
    if row and bundles.entries(row):
        try:
            bundles.warm(_resolve_share_path(row), row)
        except HTTPException:
            pass


def _bundle_row(token: str, request: Request):
    """The record and zip path of a multi-file share; 404 if missing / not a multi-file share."""
    ip = ensure_not_blacklisted(request)
    row, _ = find_share(token, request)
    if not row or row["type"] != "file" or not bundles.entries(row):
        raise HTTPException(404, "file not found or expired")
    return ip, row, _resolve_share_path(row)


def _content_disposition(kind: str, filename: str) -> str:
    ascii_name = filename.encode("ascii", "ignore").decode().replace('"', "").strip() or "download"
    return f"{kind}; filename=\"{ascii_name}\"; filename*=utf-8''{quote(filename, safe='')}"


@app.get("/download/{token}/item/{idx}")
async def download_item(token: str, idx: int, request: Request, dl: int = 0):
    """A single file of a multi-file share (streamed out of the zip). Inline by default for the gallery; dl=1 downloads it as an attachment and counts the download."""
    ip, row, zip_path = _bundle_row(token, request)
    try:
        entry, info = await run_in_threadpool(bundles.entry_info, zip_path, row, idx)
    except bundles.EntryNotFound:
        raise HTTPException(404, "file not found")
    name = entry["name"]
    headers = {"Content-Length": str(info.file_size), "X-Content-Type-Options": "nosniff"}
    if is_one_time(row):
        # One-time shares can only be downloaded whole (viewing an original online is a download too; downloading one file would delete the rest with the share)
        raise HTTPException(403, "one-time shares can only be downloaded as a whole")
    if dl:
        await run_in_threadpool(touch_download, row["id"], ip, request.headers.get("user-agent", "-"))
        headers["Content-Disposition"] = _content_disposition("attachment", name)
        headers["Cache-Control"] = "private, no-store"
    else:
        headers["Content-Disposition"] = _content_disposition("inline", name)
        headers["Content-Security-Policy"] = _UPLOAD_CSP
        # Files in a share never change; let the browser cache them so flipping through the gallery doesn't download again
        headers["Cache-Control"] = "private, max-age=3600"
    return StreamingResponse(bundles.iter_entry(zip_path, info), media_type=entry.get("mime") or "application/octet-stream",
                             headers=headers)


@app.get("/download/{token}/item/{idx}/{kind}")
async def download_item_image(token: str, idx: int, kind: str, request: Request):
    """Thumbnails for the gallery (thumb) / previews converted from formats browsers can't show (HEIC/TIFF) (preview), as WebP."""
    if kind not in ("thumb", "preview"):
        raise HTTPException(404, "not found")
    _, row, zip_path = _bundle_row(token, request)
    if kind == "preview" and is_one_time(row):
        # The gallery of a one-time share only shows small thumbnails, no large images
        raise HTTPException(403, "no preview for one-time shares")
    path = bundles.cached(row, idx, kind)
    if not path:
        async with _thumb_sem:
            try:
                path = await run_in_threadpool(bundles.generate, zip_path, row, idx, kind)
            except bundles.EntryNotFound:
                raise HTTPException(404, "file not found")
            except bundles.NoThumbnail:
                raise HTTPException(415, "no preview for this file")
    return FileResponse(path, media_type="image/webp", headers={"Cache-Control": "private, max-age=3600"})


@app.get("/download/{token}")
async def download(token: str, request: Request, enc: int = 0, inline: int = 0):
    """Plain download (served directly by FastAPI, with native Range/resume support).

    With ?enc=1, returns an unrecognisable AES-256-CBC encrypted .dat block.
    With ?inline=1, returns it inline (for <video>/<audio> playback; not counted as a download).
    """
    ip = ensure_not_blacklisted(request)
    row, owner = find_share(token, request)
    if not row or row["type"] != "file":
        raise HTTPException(404, "file not found or expired")
    abs_path = _resolve_share_path(row)
    if enc and row["e2e"]:
        # End-to-end encrypted shares: the server only has ciphertext; the page creates the encrypted text in the browser
        raise HTTPException(400, "end-to-end encrypted share: no server-side encrypted download")

    if inline and not enc and is_one_time(row):
        # No online preview for one-time shares (previews don't count as downloads and would let the content be viewed repeatedly)
        raise HTTPException(403, "no preview for one-time shares")
    if inline and not enc:
        # Online playback/preview: returned inline with Range support; playback makes many partial requests, so it isn't counted as a download.
        # MOV/M4V are ISO BMFF like MP4; sending them as video/mp4 lets Chrome play the H.264 inside.
        mime = (row["mime_type"] or "")
        if not mime or mime == "application/octet-stream":
            guessed, _ = mimetypes.guess_type(row["original_name"] or "")
            mime = guessed or "application/octet-stream"
        mime = {"video/quicktime": "video/mp4", "video/x-m4v": "video/mp4"}.get(mime.lower(), mime)
        return FileResponse(
            abs_path,
            media_type=mime,
            content_disposition_type="inline",
            # sandbox: opening an uploaded SVG / HTML directly doesn't run its scripts (doesn't affect showing it in <img>/<video>)
            headers={"Cache-Control": "private, no-store", "Content-Security-Policy": _UPLOAD_CSP},
        )

    # One-time shares: claim (404 if someone else claimed it) and record whether this transfer completed (see shareops.OnceTracked)
    once = await run_in_threadpool(_claim, row, owner) if is_one_time(row) else None

    def tracked(resp):
        if once:
            watch_once(request, row["id"], once[0])
            set_claim_cookie(resp, token, once[1])
        return resp
    if enc:
        key_b64 = row["enc_key"]
        total = crypto.container_size(row["original_name"] or "download.bin", row["sha256"] or "", row["size"] or 0)
        touch_download(row["id"], ip, request.headers.get("user-agent", "-"), encrypted=True)
        headers = {
            "Content-Length": str(total),
            "Content-Disposition": f'attachment; filename="{token}.dat"',
            "Accept-Ranges": "none",
            "Cache-Control": "private, no-store",
            "X-Content-Type-Options": "nosniff",
        }
        return tracked(StreamingResponse(
            crypto.encrypt_stream(str(abs_path), key_b64, row["original_name"] or "download.bin", row["sha256"] or ""),
            media_type="application/octet-stream",
            headers=headers,
        ))

    touch_download(row["id"], ip, request.headers.get("user-agent", "-"))
    mime = row["mime_type"] or "application/octet-stream"
    filename = (row["original_name"] or "download.bin").replace(chr(34), "")
    return tracked(FileResponse(
        abs_path,
        media_type=mime,
        filename=filename,
        headers={"Cache-Control": "private, no-store"},
    ))

async def _check_admin_password(ip: str, password: str, action: str, request: Request) -> JSONResponse | None:
    """Check the admin password. On a wrong password / while locked, return the response to send back as-is (401 with attempts left, or 429 with the unlock time); None if correct.

    Wrong attempts are counted per IP (see security.record_admin_failure); while locked, the password isn't checked at all.
    """
    ua = request.headers.get("user-agent", "-")
    if until := await run_in_threadpool(admin_locked_until, ip):
        log_event(ip, action, "LOCKED", detail=f"UNTIL={until}", user_agent=ua, level=logging.WARNING)
        return JSONResponse({"detail": "too many failed attempts", "locked_until": until}, status_code=429)
    if await run_in_threadpool(app_settings.check_admin_password, password):
        return None
    remaining, until = await run_in_threadpool(record_admin_failure, ip)
    log_event(ip, action, "FAIL", detail="BAD_PASSWORD" + (f" LOCKED_UNTIL={until}" if until else ""), user_agent=ua, level=logging.WARNING)
    if until:
        return JSONResponse({"detail": "too many failed attempts", "locked_until": until}, status_code=429)
    return JSONResponse({"detail": "invalid password", "remaining": remaining},
                        status_code=403 if action == "ADMIN_PASSWORD" else 401)

@app.post("/api/admin/login")
async def admin_login(request: Request, payload: AdminLoginRequest):
    ip = client_ip(request)
    if failed := await _check_admin_password(ip, payload.password, "ADMIN_LOGIN", request):
        return failed
    token = secrets.token_urlsafe(32)
    now = utcnow(); exp = now + timedelta(hours=settings.admin_session_hours)
    with connect() as conn:
        conn.execute("INSERT INTO admin_sessions(token,created_at,expires_at) VALUES(?,?,?)", (token, iso(now), iso(exp)))
    await run_in_threadpool(clear_admin_failures, ip)
    log_event(ip, "ADMIN_LOGIN", "SUCCESS", detail="", user_agent=request.headers.get("user-agent","-"))
    resp = JSONResponse({"ok": True})
    resp.set_cookie("shareweb_admin", token, httponly=True, secure=True, samesite="strict", max_age=settings.admin_session_hours*3600, path="/")
    return resp

@app.post("/api/admin/logout")
async def admin_logout(request: Request, shareweb_admin: str | None = Cookie(default=None)):
    if shareweb_admin:
        with connect() as conn:
            conn.execute("DELETE FROM admin_sessions WHERE token=?", (shareweb_admin,))
    resp = JSONResponse({"ok": True})
    resp.delete_cookie("shareweb_admin", path="/")
    return resp

def require_admin(shareweb_admin: str | None = Cookie(default=None)):
    if not require_admin_session(shareweb_admin):
        raise HTTPException(401, "admin authentication required")

# Every /api/admin/* endpoint except login/logout hangs off this, which checks the admin session
admin_api = APIRouter(prefix="/api/admin", dependencies=[Depends(require_admin)])

def _local_tz(tz: int) -> timezone:
    """tz is the browser's Date.getTimezoneOffset() (minutes, UTC minus local time; -480 for UTC+8)."""
    return timezone(timedelta(minutes=-max(-840, min(840, tz))))

def _local_day_start(tz: int, days_ago: int = 0) -> datetime:
    zone = _local_tz(tz)
    day = utcnow().astimezone(zone).date() - timedelta(days=days_ago)
    return datetime.combine(day, time.min, tzinfo=zone)

@admin_api.get("/stats")
async def admin_stats(tz: int = 0):
    now = iso(utcnow())
    today = iso(_local_day_start(tz))  # "Today" follows the time zone of the admin's browser
    with connect() as conn:
        shares = conn.execute("SELECT COUNT(*) c FROM shares WHERE active=1 AND (expires_at>? OR locked=1)", (now,)).fetchone()["c"]
        file_count_row = conn.execute("SELECT COUNT(*) c, COALESCE(SUM(size),0) b FROM shares WHERE type='file' AND active=1 AND (expires_at>? OR locked=1)", (now,)).fetchone()
        uploads = conn.execute("SELECT COUNT(*) c FROM access_logs WHERE action IN ('UPLOAD','UPLOAD_TEXT') AND created_at>=?", (today,)).fetchone()["c"]
        downloads = conn.execute("SELECT COUNT(*) c FROM access_logs WHERE action='DOWNLOAD' AND created_at>=?", (today,)).fetchone()["c"]
        blacklist = conn.execute("SELECT COUNT(*) c FROM blacklist WHERE active=1").fetchone()["c"]
    return {"active_shares": shares, "file_count": file_count_row["c"], "file_bytes": file_count_row["b"], "today_uploads": uploads, "today_downloads": downloads, "blacklist": blacklist}

_ARCHIVE_EXT = {"zip", "rar", "7z", "tar", "gz", "tgz", "bz2", "xz", "zst", "iso", "dmg"}
_DOC_EXT = {"pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "csv", "txt", "md", "rtf", "odt", "ods", "odp", "epub", "pages", "numbers", "key"}
_APP_EXT = {"exe", "msi", "apk", "ipa", "deb", "rpm", "appimage", "pkg", "bat", "sh", "jar"}

def _file_category(share_type: str, mime: str | None, name: str | None) -> str:
    if share_type == "text":
        return "text"
    mime = (mime or "").lower()
    ext = (name or "").rsplit(".", 1)[-1].lower() if "." in (name or "") else ""
    for prefix in ("video", "image", "audio"):
        if mime.startswith(prefix + "/"):
            return prefix
    if ext in _ARCHIVE_EXT or any(k in mime for k in ("zip", "compressed", "x-tar", "x-7z", "rar")):
        return "archive"
    if ext in _APP_EXT or any(k in mime for k in ("msdownload", "android.package", "x-executable")):
        return "app"
    if ext in _DOC_EXT or mime.startswith("text/") or any(k in mime for k in ("pdf", "officedocument", "msword", "ms-excel", "ms-powerpoint", "opendocument")):
        return "document"
    return "other"

def _overview(days: int, tz: int):
    now = utcnow()
    start = _local_day_start(tz, days - 1)
    offset = f"{-max(-840, min(840, tz)):+d} minutes"
    with connect() as conn:
        trend_rows = conn.execute(
            "SELECT date(created_at, ?) d, SUM(action IN ('UPLOAD','UPLOAD_TEXT')) up, SUM(action='DOWNLOAD') down "
            "FROM access_logs WHERE action IN ('UPLOAD','UPLOAD_TEXT','DOWNLOAD') AND created_at>=? GROUP BY d",
            (offset, iso(start))).fetchall()
        shares = conn.execute("SELECT type, mime_type, original_name, size FROM shares WHERE active=1 AND (expires_at>? OR locked=1)",
                              (iso(now),)).fetchall()
        vis = conn.execute("SELECT ip, hits FROM visitors").fetchall()
    by_day = {r["d"]: r for r in trend_rows}
    trend = []
    for i in range(days):
        d = (start.date() + timedelta(days=i)).isoformat()
        r = by_day.get(d)
        trend.append({"date": d, "uploads": (r["up"] or 0) if r else 0, "downloads": (r["down"] or 0) if r else 0})

    types: dict[str, dict] = {}
    share_bytes = 0
    for r in shares:
        cat = _file_category(r["type"], r["mime_type"], r["original_name"])
        t = types.setdefault(cat, {"category": cat, "count": 0, "bytes": 0})
        t["count"] += 1
        t["bytes"] += r["size"] or 0
        share_bytes += r["size"] or 0

    countries: dict[str, dict] = {}
    for r in vis:
        if visitors.is_loopback(r["ip"]):
            continue
        g = geoip.lookup(r["ip"])
        code = g.get("country_code") or ""
        c = countries.setdefault(code, {"code": code, "en": g.get("country_en"), "zh": g.get("country_zh"), "ips": 0, "hits": 0})
        c["ips"] += 1
        c["hits"] += r["hits"] or 0

    total, used, free = app_settings.disk_usage()
    return {
        "days": days,
        "trend": trend,
        "types": sorted(types.values(), key=lambda x: -x["bytes"]),
        "countries": sorted(countries.values(), key=lambda x: (-x["ips"], -x["hits"])),
        "disk": {"total": total, "used": used, "free": free, "shares": share_bytes},
    }

@admin_api.get("/overview")
async def admin_overview(days: int = 14, tz: int = 0):
    """Chart data for Overview: daily uploads/downloads, storage by type, disk, visitor countries."""
    if days not in (7, 14, 30):
        raise HTTPException(400, "days must be 7, 14 or 30")
    return await run_in_threadpool(_overview, days, tz)

def _settings_payload():
    total, used, free = app_settings.disk_usage()
    evictable = evictable_files()
    return {
        "max_upload_mb": settings.max_upload_mb,
        "auto_evict": settings.auto_evict,
        "evictable_count": len(evictable),
        "evictable_bytes": sum(int(r["size"] or 0) for r in evictable),
        "default_max_upload_mb": app_settings.default_max_upload_mb(),
        "max_upload_choices": list(app_settings.MAX_UPLOAD_CHOICES),
        "github_enabled": github_mirror.enabled(),
        "capacity_bytes": app_settings.upload_capacity_bytes(),
        "disk_reserve_bytes": app_settings.DISK_RESERVE_BYTES,
        "disk": {"total": total, "used": used, "free": free},
        "admin_password_changed": app_settings.admin_password_changed(),
        "min_admin_password": app_settings.MIN_ADMIN_PASSWORD,
        "code_length": codes.length(),
        "code_lengths": list(codes.LENGTHS), "code_input_len": codes.input_length(),
    }

@admin_api.get("/settings")
async def admin_get_settings():
    return await run_in_threadpool(_settings_payload)

@admin_api.put("/settings")
async def admin_put_settings(request: Request, payload: AdminSettingsRequest):
    changes = []
    if payload.max_upload_mb is not None and payload.max_upload_mb not in app_settings.MAX_UPLOAD_CHOICES:
        raise HTTPException(400, "max_upload_mb must be one of 1024, 2048, 4096 or 0 (unlimited)")
    if payload.max_upload_mb is not None and payload.max_upload_mb != settings.max_upload_mb:
        changes.append(f"MAX_UPLOAD_MB={settings.max_upload_mb}->{payload.max_upload_mb}")
        await run_in_threadpool(app_settings.set_max_upload_mb, payload.max_upload_mb)
    if payload.auto_evict is not None and payload.auto_evict != settings.auto_evict:
        changes.append(f"AUTO_EVICT={int(settings.auto_evict)}->{int(payload.auto_evict)}")
        await run_in_threadpool(app_settings.set_auto_evict, payload.auto_evict)
    if payload.code_length is not None and payload.code_length != codes.length():
        if payload.code_length not in codes.LENGTHS:
            raise HTTPException(422, "code length must be 4, 6 or 8")
        changes.append(f"CODE_LENGTH={codes.length()}->{payload.code_length}")
        await run_in_threadpool(codes.set_length, payload.code_length)
    if changes:
        log_event(client_ip(request), "ADMIN_SETTINGS", "SUCCESS", detail=" ".join(changes))
    return {"ok": True, **(await run_in_threadpool(_settings_payload))}

@admin_api.post("/password")
async def admin_change_password(request: Request, payload: AdminPasswordRequest,
                                shareweb_admin: str | None = Cookie(default=None)):
    """Change the admin password (current password required); on success, logins on other devices are signed out, this one stays."""
    ip = client_ip(request)
    if failed := await _check_admin_password(ip, payload.current, "ADMIN_PASSWORD", request):
        return failed
    await run_in_threadpool(clear_admin_failures, ip)
    await run_in_threadpool(app_settings.set_admin_password, payload.new)
    with connect() as conn:
        ended = conn.execute("DELETE FROM admin_sessions WHERE token<>?", (shareweb_admin or "",)).rowcount
    log_event(ip, "ADMIN_PASSWORD", "SUCCESS", detail=f"OTHER_SESSIONS_ENDED={ended}", user_agent=request.headers.get("user-agent","-"))
    return {"ok": True, "signed_out": ended}

@admin_api.post("/cleanup")
async def admin_cleanup(request: Request, payload: AdminCleanupRequest):
    if payload.days not in (None, 7, 14):
        raise HTTPException(400, "days must be 7, 14 or null")
    # Deleting GitHub mirrors goes over the network; run in the thread pool to avoid blocking the event loop.
    removed, removed_bytes = await run_in_threadpool(cleanup_old_files, payload.days)
    label = "ALL" if payload.days is None else f"{payload.days}D"
    log_event(client_ip(request), "ADMIN_CLEANUP", "SUCCESS", detail=f"RANGE={label} REMOVED={removed} BYTES={removed_bytes}")
    return {"ok": True, "removed": removed, "removed_bytes": removed_bytes, "range": label}

@admin_api.get("/files")
async def admin_files():
    return {"items": await run_in_threadpool(list_files)}

@admin_api.post("/files/delete")
async def admin_delete_files(request: Request, payload: AdminDeleteFilesRequest):
    removed, removed_bytes, skipped = await run_in_threadpool(delete_files, payload.ids)
    log_event(client_ip(request), "ADMIN_DELETE_FILES", "SUCCESS", detail=f"REQUESTED={len(payload.ids)} REMOVED={removed} BYTES={removed_bytes} SKIPPED_LOCKED={skipped}")
    return {"ok": True, "removed": removed, "removed_bytes": removed_bytes, "skipped_locked": skipped}

@admin_api.post("/files/lock")
async def admin_lock_files(request: Request, payload: AdminLockFilesRequest):
    changed = await run_in_threadpool(set_files_locked, payload.ids, payload.locked)
    log_event(client_ip(request), "ADMIN_LOCK_FILES" if payload.locked else "ADMIN_UNLOCK_FILES", "SUCCESS", detail=f"IDS={','.join(map(str, payload.ids[:50]))} CHANGED={changed}")
    return {"ok": True, "changed": changed}

def _visitor_list(current_ip: str):
    """Combined visitors + blocklist (the 2000 most recent IPs, plus every IP still blocked), with location info."""
    now = iso(utcnow())
    with connect() as conn:
        vis = conn.execute("SELECT * FROM visitors ORDER BY last_seen DESC LIMIT 2000").fetchall()
        bl = conn.execute("SELECT ip, reason, created_at, expires_at FROM blacklist WHERE active=1 AND (expires_at IS NULL OR expires_at>?)", (now,)).fetchall()
    blocked = {r["ip"]: r for r in bl}
    items = {}
    for r in vis:
        if visitors.is_loopback(r["ip"]):
            continue
        items[r["ip"]] = {"ip": r["ip"], "first_seen": r["first_seen"], "last_seen": r["last_seen"], "hits": r["hits"],
                          "last_path": r["last_path"], "user_agent": r["user_agent"]}
    for ip in blocked:
        items.setdefault(ip, {"ip": ip, "first_seen": None, "last_seen": None, "hits": 0, "last_path": None, "user_agent": None})
    out = []
    for ip, it in items.items():
        b = blocked.get(ip)
        it.update({"blocked": bool(b), "block_reason": b["reason"] if b else None, "blocked_at": b["created_at"] if b else None,
                   "block_expires": b["expires_at"] if b else None, "is_me": ip == current_ip, "geo": geoip.lookup(ip)})
        out.append(it)
    return out


def _valid_ips(ips):
    out = []
    for ip in ips:
        try:
            out.append(str(ipaddress.ip_address(ip.strip())))
        except ValueError:
            raise HTTPException(400, f"invalid ip: {ip}")
    return out


@admin_api.get("/visitors")
async def admin_visitors(request: Request):
    await run_in_threadpool(visitors.flush)  # So the request just made shows up in the list too
    me = client_ip(request)
    return {"items": await run_in_threadpool(_visitor_list, me), "me": me}

@admin_api.post("/visitors/block")
async def admin_block_ips(request: Request, payload: AdminIpsRequest):
    me = client_ip(request)
    ips = _valid_ips(payload.ips)
    # Don't allow blocking the admin's own current IP, which would lock the admin out of the site
    targets = [ip for ip in ips if ip != me]
    reason = (payload.reason or "").strip() or "blocked from visitor list"
    now = iso(utcnow())
    with connect() as conn:
        for ip in targets:
            conn.execute("INSERT INTO blacklist(ip,reason,created_at,expires_at,active) VALUES(?,?,?,NULL,1) "
                         "ON CONFLICT(ip) DO UPDATE SET reason=excluded.reason, created_at=excluded.created_at, expires_at=NULL, active=1",
                         (ip, reason, now))
    log_event(me, "ADMIN_BLOCK_IPS", "SUCCESS", detail=f"IPS={','.join(targets[:50])} SKIPPED_SELF={len(ips)-len(targets)}")
    return {"ok": True, "blocked": len(targets), "skipped_self": len(ips) - len(targets)}

@admin_api.post("/visitors/allow")
async def admin_allow_ips(request: Request, payload: AdminIpsRequest):
    ips = _valid_ips(payload.ips)
    with connect() as conn:
        changed = 0
        for ip in ips:
            changed += conn.execute("UPDATE blacklist SET active=0 WHERE ip=? AND active=1", (ip,)).rowcount
            conn.execute("DELETE FROM rate_limits WHERE ip=?", (ip,))
    log_event(client_ip(request), "ADMIN_ALLOW_IPS", "SUCCESS", detail=f"IPS={','.join(ips[:50])} CHANGED={changed}")
    return {"ok": True, "allowed": changed}

# ---- External API keys (see apikeys.py / api_v1.py) ----
@admin_api.get("/api-keys")
async def admin_list_api_keys():
    return {"keys": await run_in_threadpool(apikeys.list_keys)}

@admin_api.post("/api-keys")
async def admin_create_api_key(request: Request, payload: AdminApiKeyRequest):
    key = await run_in_threadpool(apikeys.create_key, payload.name.strip() or "API key")
    log_event(client_ip(request), "API_KEY_CREATE", "SUCCESS", detail=f"ID={key['id']} NAME={key['name']}")
    return key  # The key itself is only returned here, once

@admin_api.get("/llm-doc")
async def admin_llm_doc():
    """The description for AI agents / LLMs on the API tab (same as /api/v1/llms.txt)."""
    return PlainTextResponse(llm_doc.render(), media_type="text/markdown; charset=utf-8")

@admin_api.delete("/api-keys/{key_id}")
async def admin_delete_api_key(key_id: int, request: Request):
    if not await run_in_threadpool(apikeys.delete_key, key_id):
        raise HTTPException(404, "API key not found")
    log_event(client_ip(request), "API_KEY_DELETE", "SUCCESS", detail=f"ID={key_id}")
    return {"ok": True}

@app.get("/special", response_class=HTMLResponse)
async def special_page(request: Request):
    return (settings.web_dir / "special.html").read_text(encoding="utf-8")

@app.get("/sw.js")
async def service_worker():
    """Service worker for downloading / playing end-to-end encrypted shares (see web/static/js/sw.js); served at the root so it covers the whole site."""
    return FileResponse(settings.web_dir / "static" / "js" / "sw.js", media_type="text/javascript",
                        headers={"Cache-Control": "no-cache", "Service-Worker-Allowed": "/"})


@app.get("/healthz")
async def healthz():
    return {"ok": True}

app.include_router(admin_api)
app.include_router(api_v1.router)
