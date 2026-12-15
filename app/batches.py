"""Multi-file uploads: each file still uses the resumable chunked upload (with resume and SHA-256 check) and is staged when complete;
once the whole batch is in, it is zipped into one share.

Data flow::

    POST /api/batch/init            create (or find) an upload session for each file, recording batch_id + seq
    PUT  /api/upload/{upload_id}    chunked upload (same as for one file; a session that belongs to a batch is only staged, no share)
    POST /api/batch/{id}/complete   zip the staged files, create one file share, delete the staged files

Batches and staged files are kept for RESUME_HOURS hours; after that resumable.cleanup_stale removes them.
"""
import hashlib
import logging
import os
import secrets
import zipfile

from fastapi import HTTPException

from .config import settings
from .database import connect
from .security import iso, utcnow
from .storage import safe_delete, shard_dir
from . import bundles, resumable

logger = logging.getLogger(__name__)

# Max files per batch (the page limits selection to this too)
MAX_FILES = 50
# Batches kept at once per IP: each batch holds empty sessions/partial files, so without a cap the file count could be flooded
MAX_ACTIVE_PER_IP = 3
# Files larger than this aren't compressed (video/images barely shrink; it would only waste CPU)
_COMPRESS_MAX = 64 * 1024 * 1024
# These MIME types are already compressed; just store them
_STORED_MIME = ("video/", "audio/", "image/", "application/zip", "application/x-7z-compressed",
                "application/x-rar-compressed", "application/gzip", "application/x-gzip")
# Characters not allowed in zip entries (also covering extraction on Windows)
_BAD_CHARS = {ord(c): "_" for c in '\\/:*?"<>|\r\n\t'}


def _drop_batch(batch_id: str):
    """Drop a whole batch (sessions, staged files and the batch record)."""
    with connect() as conn:
        ids = [r["id"] for r in conn.execute("SELECT id FROM uploads WHERE batch_id=?", (batch_id,)).fetchall()]
    for upload_id in ids:
        resumable.discard(upload_id)  # The batch record is deleted along with the last session
    with connect() as conn:
        conn.execute("DELETE FROM batches WHERE id=?", (batch_id,))


def _ensure_batch(batch_id: str | None, ip: str | None, api_key_id: int | None) -> str:
    """Return the batch id to use: reuse the given id if it exists (resuming the whole batch), else create one.

    Only the latest MAX_ACTIVE_PER_IP batches per IP are kept; older ones are dropped entirely.
    """
    now = iso(utcnow())
    with connect() as conn:
        if batch_id:
            if conn.execute("SELECT 1 FROM batches WHERE id=?", (batch_id,)).fetchone():
                conn.execute("UPDATE batches SET updated_at=? WHERE id=?", (now, batch_id))
                return batch_id
        new_id = secrets.token_hex(16)
        conn.execute("INSERT INTO batches(id,created_at,updated_at,ip,api_key_id) VALUES(?,?,?,?,?)",
                     (new_id, now, now, ip, api_key_id))
        stale = [r["id"] for r in conn.execute(
            "SELECT id FROM batches WHERE ip IS ? AND id<>? ORDER BY created_at DESC LIMIT -1 OFFSET ?",
            (ip, new_id, MAX_ACTIVE_PER_IP - 1)).fetchall()]
    for old in stale:
        _drop_batch(old)
    return new_id


def init_batch(files: list[dict], ip: str, api_key_id: int | None = None,
               batch_id: str | None = None) -> dict:
    """Create (or find) an upload session for every file of the batch. files: [{sha256,size,filename,content_type}]"""
    if not files:
        raise HTTPException(400, "no files")
    if len(files) > MAX_FILES:
        raise HTTPException(400, f"at most {MAX_FILES} files per batch")
    total = sum(int(f["size"]) for f in files)
    limit = settings.max_upload_bytes
    if limit is not None and total > limit:
        raise HTTPException(413, "batch too large")
    batch_id = _ensure_batch(batch_id, ip, api_key_id)
    out = []
    for seq, f in enumerate(files):
        size = int(f["size"])
        upload_id, offset = resumable.open_session(
            f["sha256"], size, f.get("filename") or None, f.get("content_type"), ip,
            None, api_key_id, batch_id=batch_id, seq=seq)
        if size == 0 and not resumable.is_completed(upload_id):
            # 0-byte files never reach receive_chunk; mark them complete when the session is created
            resumable.stage_empty(upload_id)
        out.append({"upload_id": upload_id, "offset": offset, "size": size,
                    "done": resumable.is_completed(upload_id)})
    return {"batch_id": batch_id, "files": out, "max_chunk": resumable.MAX_CHUNK_BYTES}


def staged_size(batch_id: str) -> tuple[int, int]:
    """Bytes and session count of the files already received in a batch (for the disk check before zipping)."""
    with connect() as conn:
        rows = conn.execute("SELECT size, completed FROM uploads WHERE batch_id=?", (batch_id,)).fetchall()
    return sum(int(r["size"] or 0) for r in rows if r["completed"]), len(rows)


def _arcname(name: str | None, used: set[str]) -> str:
    """File name inside the zip: strip directories and illegal characters; add (2), (3)… for duplicates."""
    base = (name or "").replace("\\", "/").rsplit("/", 1)[-1]
    base = base.translate(_BAD_CHARS).strip().rstrip(". ")
    if base in ("", ".", ".."):
        base = "file"
    if len(base) > 180:
        stem, ext = os.path.splitext(base)
        base = stem[:160] + ext[:16]
    candidate, i = base, 2
    while candidate.lower() in used:
        stem, ext = os.path.splitext(base)
        candidate = f"{stem} ({i}){ext}"
        i += 1
    used.add(candidate.lower())
    return candidate


def _zip_name(rows, lang: str = "zh") -> str:
    """Name shown for the share: first file name + count, e.g. "报告 等 3 个文件.zip" / "report (3 files).zip".

    The name is stored as-is in the database and used for the download, so it's built in the page language at creation time (en / zh), not translated when shown.
    """
    n = len(rows)
    first = (rows[0]["filename"] or "").replace("\\", "/").rsplit("/", 1)[-1].strip()
    stem = os.path.splitext(first)[0].strip() if first else ""
    stem = stem.translate(_BAD_CHARS).strip().rstrip(". ")[:80]
    zh = lang != "en"
    if stem:
        return f"{stem} 等 {n} 个文件.zip" if zh else f"{stem} ({n} files).zip"
    return f"{n} 个文件.zip" if zh else f"{n} files.zip"


def _file_sha256(path) -> str:
    sha = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            sha.update(chunk)
    return sha.hexdigest()


def build_zip(batch_id: str, lang: str = "zh") -> dict:
    """Zip the batch's staged files (into the data directory) and return the new file's details. Leaves no temp files on failure."""
    with connect() as conn:
        if not conn.execute("SELECT 1 FROM batches WHERE id=?", (batch_id,)).fetchone():
            raise HTTPException(404, "batch not found")
        rows = conn.execute("SELECT * FROM uploads WHERE batch_id=? ORDER BY seq", (batch_id,)).fetchall()
    if not rows:
        raise HTTPException(404, "batch not found")
    if len(rows) > MAX_FILES:
        raise HTTPException(400, "too many files")

    root = settings.data_dir.resolve()
    items, total = [], 0
    for r in rows:
        if not r["completed"] or not r["rel_path"]:
            raise HTTPException(409, f"file not uploaded yet: {r['filename'] or 'unnamed'}")
        path = (settings.data_dir / r["rel_path"]).resolve()
        if root not in path.parents or not path.is_file():
            raise HTTPException(409, "staged file missing")
        size = int(r["size"] or 0)
        total += size
        items.append((path, r["filename"], size, (r["content_type"] or "").lower()))

    tmp = settings.data_dir / f".zip-{secrets.token_hex(8)}"
    try:
        used: set[str] = set()
        entries = []  # The zip's file list, in the same order as in the zip (the share page browses with it, see bundles.py)
        with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED, allowZip64=True) as zf:
            for path, name, size, mime in items:
                compress = zipfile.ZIP_STORED if (size > _COMPRESS_MAX or mime.startswith(_STORED_MIME)) \
                    else zipfile.ZIP_DEFLATED
                arcname = _arcname(name, used)
                zf.write(path, arcname=arcname, compress_type=compress)
                entries.append(bundles.describe(arcname, size, mime))
        sha = _file_sha256(tmp)
        stored_name = secrets.token_hex(16) + ".share"
        final = shard_dir(stored_name) / stored_name
        os.replace(tmp, final)
    except BaseException:
        try:
            tmp.unlink()
        except OSError:
            pass
        raise
    logger.info("batch %s packed: %d files, %d bytes -> %d bytes zip", batch_id, len(items), total, final.stat().st_size)
    return {"stored_name": stored_name,
            "rel_path": str(final.relative_to(settings.data_dir)),
            "size": final.stat().st_size,
            "sha256": sha,
            "filename": _zip_name(rows, lang),
            "count": len(items),
            "entries": entries,
            "bytes": total}


def finish(batch_id: str):
    """Delete the batch's staged files and records (the zip itself has moved to its final place and is referenced by the share)."""
    with connect() as conn:
        rows = conn.execute("SELECT rel_path FROM uploads WHERE batch_id=?", (batch_id,)).fetchall()
        conn.execute("DELETE FROM uploads WHERE batch_id=?", (batch_id,))
        conn.execute("DELETE FROM batches WHERE id=?", (batch_id,))
    for r in rows:
        safe_delete(r["rel_path"])
