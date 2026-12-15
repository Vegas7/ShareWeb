"""External API (/api/v1) for scripts / other programs. Documentation is on the API tab in Admin (web/static/js/admin.js).

Every endpoint needs an API key (created in Admin): Authorization: Bearer <key>, or X-API-Key: <key>.
The IP blocklist and the wrong-code cooldown / blocking work as on the website. Files are downloaded from the share's
download_url (/download/<token>), which needs no key.
"""
import logging
import secrets
from dataclasses import dataclass
from typing import Optional

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Query, Request, Response
from fastapi.responses import JSONResponse, PlainTextResponse
from pydantic import BaseModel, Field
from starlette.concurrency import run_in_threadpool
from starlette.requests import ClientDisconnect

from .config import settings
from .deps import ensure_not_blacklisted
from .services import (SPECIAL_CODE, RedeemBlocked, create_share_text, delete_key_share, get_active_file_by_sha256,
                       get_share_by_token, list_key_shares, log_event, redeem_code)
from .shareops import create_file_share, disk_full_handler, ensure_space, read_text_once, share_url
from .storage import BadUpload, DiskFull, UploadTooLarge, save_text, save_upload_stream
from . import apikeys, codes, llm_doc, resumable

logger = logging.getLogger(__name__)


@dataclass
class Caller:
    key_id: int
    key_name: str
    ip: str


async def require_key(request: Request) -> Caller:
    ip = ensure_not_blacklisted(request)
    auth = request.headers.get("authorization", "")
    key = auth[7:].strip() if auth[:7].lower() == "bearer " else request.headers.get("x-api-key", "").strip()
    row = await run_in_threadpool(apikeys.authenticate, key, ip)
    if not row:
        log_event(ip, "API_AUTH", "FAIL", detail=f"PATH={request.url.path}",
                  user_agent=request.headers.get("user-agent", "-"), level=logging.WARNING)
        raise HTTPException(401, "invalid or missing API key", headers={"WWW-Authenticate": "Bearer"})
    return Caller(row["id"], row["name"], ip)


# The key is checked once for the whole router; endpoints also declare Depends(require_key) to get the caller (checked only once per request)
router = APIRouter(prefix="/api/v1", dependencies=[Depends(require_key)])


class UploadInit(BaseModel):
    sha256: str = Field(pattern=r"^[0-9a-fA-F]{64}$")
    size: int = Field(ge=0)
    filename: str = Field(default="", max_length=4096)
    content_type: Optional[str] = Field(default=None, max_length=200)
    upload_id: Optional[str] = Field(default=None, pattern=r"^[0-9a-f]{32}$")
    one_time: bool = False


class TextIn(BaseModel):
    text: str = Field(min_length=1)
    one_time: bool = False


def _share(row, caller: Caller, with_text: bool = False) -> dict:
    """The common share object. With with_text, text shares include their text."""
    is_file = row["type"] == "file"
    e2e = bool(row["e2e"])
    d = {
        # End-to-end encrypted shares (created on the website): the server only has ciphertext and doesn't know the file name, type or code; size / sha256 are of the ciphertext
        "token": row["token"], "code": row["code"] or None, "type": row["type"], "e2e": e2e, "filename": row["original_name"],
        "size": row["size"], "sha256": None if e2e else row["sha256"], "mime_type": None if e2e else row["mime_type"],
        "created_at": row["created_at"], "expires_at": None if row["locked"] else row["expires_at"],
        "locked": bool(row["locked"]), "download_count": row["download_count"], "one_time": bool(row["one_time"]),
        "url": share_url(row["token"]),
        "download_url": f"{settings.public_base_url}/download/{row['token']}" if is_file else None,
        "owned": row["api_key_id"] == caller.key_id,
    }
    if with_text and not is_file:
        # A one-time text share is deleted once its text is read; end-to-end encrypted text is unreadable to the server, so it isn't returned (and doesn't count as viewed)
        d["text"] = None if e2e else read_text_once(row)[0]
    return d


def _created(token: str, caller: Caller) -> dict:
    row = get_share_by_token(token)
    if not row:
        raise HTTPException(500, "share vanished right after creation")
    return _share(row, caller)


@router.get("/info")
async def info(caller: Caller = Depends(require_key)):
    return {"max_upload_bytes": settings.max_upload_bytes, "max_text_bytes": settings.max_text_bytes,
            "retention_days": settings.retention_days, "max_chunk_bytes": resumable.MAX_CHUNK_BYTES,
            "key": {"id": caller.key_id, "name": caller.key_name}}


@router.get("/llms.txt", response_class=PlainTextResponse)
async def llms_txt():
    """API description for AI agents (Markdown), the same as "Version for AI" on the API tab in Admin."""
    return PlainTextResponse(llm_doc.render(), media_type="text/markdown; charset=utf-8")


@router.post("/files", status_code=201)
async def upload_file(request: Request, background: BackgroundTasks, one_time: bool = False,
                      caller: Caller = Depends(require_key)):
    """Upload in one request (multipart/form-data, field name file). For large files use the resumable upload below."""
    try:
        length = int(request.headers.get("content-length") or 0)
    except ValueError:
        length = 0
    limit = settings.max_upload_bytes
    if limit is not None and length > limit + 4 * 1024 * 1024:
        raise HTTPException(413, "file too large")
    await ensure_space(length, caller.ip)
    stored_name = secrets.token_hex(16) + ".share"
    try:
        rel_path, size, sha, filename, content_type = await save_upload_stream(
            request, stored_name, on_disk_full=disk_full_handler(caller.ip))
    except UploadTooLarge:
        raise HTTPException(413, "file too large")
    except DiskFull:
        raise HTTPException(507, "not enough disk space on server")
    except BadUpload as exc:
        raise HTTPException(400, f"bad upload: {exc}")
    except ClientDisconnect:
        return Response(status_code=400)
    created = create_file_share(request, background, filename, content_type, size, sha, stored_name, rel_path,
                                caller.ip, caller.key_id, one_time)
    return _created(created["token"], caller)


@router.post("/uploads")
async def upload_init(payload: UploadInit, caller: Caller = Depends(require_key)):
    """Resumable upload, step 1. If the server already has the same file (same SHA-256), that share is returned and nothing needs uploading."""
    sha = payload.sha256.lower()
    row = None if payload.one_time else await run_in_threadpool(get_active_file_by_sha256, sha)
    if row:
        return {"exists": True, "share": _share(row, caller)}
    limit = settings.max_upload_bytes
    if limit is not None and payload.size > limit:
        raise HTTPException(413, "file too large")
    upload_id, offset = await run_in_threadpool(
        resumable.open_session, sha, payload.size, payload.filename or None, payload.content_type, caller.ip,
        payload.upload_id, caller.key_id)
    await ensure_space(payload.size - offset, caller.ip)
    return {"exists": False, "upload_id": upload_id, "offset": offset, "max_chunk": resumable.MAX_CHUNK_BYTES}


@router.put("/uploads/{upload_id}")
async def upload_chunk(upload_id: str, request: Request, background: BackgroundTasks,
                       offset: int = Query(ge=0), one_time: bool = False, caller: Caller = Depends(require_key)):
    """Resumable upload, step 2: the request body is the part of the file starting at offset. After the last part, the SHA-256 is checked and the share returned."""
    if len(upload_id) != 32 or any(c not in "0123456789abcdef" for c in upload_id):
        raise HTTPException(404, "upload not found")
    try:
        row, received, done = await resumable.receive_chunk(
            upload_id, offset, request.stream(), disk_full_handler(caller.ip), caller.key_id)
    except resumable.UploadNotFound:
        raise HTTPException(404, "upload not found")
    except resumable.OffsetMismatch as exc:
        return JSONResponse({"detail": "offset mismatch", "offset": exc.offset}, status_code=409)
    except resumable.ChecksumMismatch:
        log_event(caller.ip, "UPLOAD", "CHECKSUM_MISMATCH", detail=f"ID={upload_id} API_KEY={caller.key_id}",
                  level=logging.WARNING)
        raise HTTPException(422, "checksum mismatch")
    except UploadTooLarge:
        raise HTTPException(413, "chunk too large")
    except DiskFull:
        raise HTTPException(507, "not enough disk space on server")
    except ClientDisconnect:
        return Response(status_code=400)
    if not done:
        return {"done": False, "offset": received}
    stored_name, rel_path = done
    created = create_file_share(request, background, row["filename"], row["content_type"], received, row["sha256"],
                                stored_name, rel_path, caller.ip, caller.key_id, one_time)
    return {"done": True, "share": _created(created["token"], caller)}


@router.post("/texts", status_code=201)
async def create_text(request: Request, payload: TextIn, caller: Caller = Depends(require_key)):
    stored_name = secrets.token_hex(16) + ".share"
    try:
        rel_path, size, sha = save_text(payload.text, stored_name)
    except ValueError:
        raise HTTPException(413, "text too large")
    _, token, _, _, _ = await run_in_threadpool(create_share_text, stored_name, rel_path, size, sha, caller.ip,
                                                request.headers.get("user-agent", "-"), caller.key_id, payload.one_time)
    return _created(token, caller)


@router.get("/shares")
async def my_shares(limit: int = Query(100, ge=1, le=1000), offset: int = Query(0, ge=0),
                    caller: Caller = Depends(require_key)):
    """Still-valid shares created with this key (newest first)."""
    rows, total = await run_in_threadpool(list_key_shares, caller.key_id, limit, offset)
    return {"total": total, "limit": limit, "offset": offset, "items": [_share(r, caller) for r in rows]}


@router.get("/shares/{token}")
async def get_share(token: str, caller: Caller = Depends(require_key)):
    row = get_share_by_token(token) if 0 < len(token) <= 64 else None
    if not row:
        raise HTTPException(404, "share not found or expired")
    return _share(row, caller, with_text=True)


@router.delete("/shares/{token}", status_code=204)
async def delete_share(token: str, caller: Caller = Depends(require_key)):
    """Only shares created by this key can be deleted; shares locked by the admin can't be deleted."""
    result = await run_in_threadpool(delete_key_share, token, caller.key_id) if 0 < len(token) <= 64 else "not_found"
    if result == "not_found":
        raise HTTPException(404, "share not found, expired, or not created by this key")
    if result == "locked":
        raise HTTPException(409, "share is locked by the admin")
    log_event(caller.ip, "API_DELETE", "SUCCESS", detail=f"TOKEN={token[:8]}… API_KEY={caller.key_id}")
    return Response(status_code=204)


@router.get("/codes/{code}")
async def lookup_code(code: str, request: Request, caller: Caller = Depends(require_key)):
    """Find a share by its code (4–8 letters and digits, case-insensitive, O counts as 0, I / L as 1).
    Wrong codes count toward the same limits as on the website (per IP: cooldown after repeated misses, then blocked)."""
    code = codes.normalize(code)
    if not codes.valid(code):
        raise HTTPException(422, "code must be 4 to 8 letters and digits")
    if code == SPECIAL_CODE:
        return JSONResponse({"detail": "invalid code"}, status_code=404)
    try:
        row, fail_count, blacklisted = await run_in_threadpool(
            lambda: redeem_code(codes.lookup(code), caller.ip, request.headers.get("user-agent", "-")))
    except RedeemBlocked as exc:
        if exc.cooldown_until:
            return JSONResponse({"detail": "too many wrong codes, try again later", "cooldown_until": exc.cooldown_until},
                                status_code=429)
        raise HTTPException(403, "IP blacklisted")
    if blacklisted:
        raise HTTPException(403, "IP blacklisted")
    if row is None:
        return JSONResponse({"detail": "invalid code", "fail_count": fail_count}, status_code=404)
    if row["e2e"]:
        # Shares created on the website are end-to-end encrypted and can only be opened in a browser with the link or code
        raise HTTPException(409, "end-to-end encrypted share: open it in a browser with its link or code")
    return _share(row, caller, with_text=True)
