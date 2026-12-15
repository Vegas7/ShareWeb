"""Resumable uploads: create an upload session, then append chunks in order from start to end.

The browser first computes the whole file's SHA-256 and creates the session with (sha256, size). If the upload is interrupted and
the same file is chosen again, the browser hashes it again; only if hash and size both match the earlier session is it reused,
continuing from the bytes the server already has.
The server hashes as it receives and compares with the session's hash at the end; on a mismatch the data is discarded (e.g. the
file changed during the upload).
Unfinished sessions are kept for RESUME_HOURS hours after the last write.
"""
import asyncio
import hashlib
import logging
import os
import secrets
from datetime import timedelta
from pathlib import Path

from starlette.concurrency import run_in_threadpool

from .config import settings
from .database import connect
from .security import iso, utcnow
from .storage import DiskFull, UploadTooLarge, safe_delete, shard_dir, write_chunk
from . import app_settings

logger = logging.getLogger(__name__)

RESUME_HOURS = 24
MAX_CHUNK_BYTES = 64 * 1024 * 1024
MAX_SESSIONS_PER_IP = 20
_FLUSH_BYTES = 1024 * 1024


class UploadNotFound(LookupError):
    pass


class OffsetMismatch(ValueError):
    def __init__(self, offset: int):
        super().__init__(f"expected offset {offset}")
        self.offset = offset


class ChecksumMismatch(ValueError):
    pass


# Requests for one session run one at a time (when a client retries after a timeout, the previous request may still be writing); single-process deployment, so an asyncio lock is enough
_locks: dict[str, asyncio.Lock] = {}
# Intermediate SHA-256 state of the received part: {upload_id: (bytes received, hash object)}. Lost on restart; then recomputed from disk
_hashes: dict[str, tuple[int, "hashlib._Hash"]] = {}


def part_path(upload_id: str) -> Path:
    return shard_dir(upload_id) / f".part-{upload_id}"


def _part_size(path: Path) -> int | None:
    try:
        return path.stat().st_size
    except FileNotFoundError:
        return None


def _get(upload_id: str):
    with connect() as conn:
        return conn.execute("SELECT * FROM uploads WHERE id=?", (upload_id,)).fetchone()


def discard(upload_id: str):
    """Delete an upload session: the partial file, any staged file and the session record."""
    with connect() as conn:
        row = conn.execute("SELECT batch_id, rel_path FROM uploads WHERE id=?", (upload_id,)).fetchone()
        conn.execute("DELETE FROM uploads WHERE id=?", (upload_id,))
        if row and row["batch_id"]:
            # When the last session of a batch is dropped, the batch itself has no reason to exist
            left = conn.execute("SELECT 1 FROM uploads WHERE batch_id=? LIMIT 1", (row["batch_id"],)).fetchone()
            if not left:
                conn.execute("DELETE FROM batches WHERE id=?", (row["batch_id"],))
    _hashes.pop(upload_id, None)
    try:
        part_path(upload_id).unlink()
    except FileNotFoundError:
        pass
    if row and row["rel_path"]:
        safe_delete(row["rel_path"])


def is_completed(upload_id: str) -> bool:
    """Whether the session is complete (in multi-file uploads: the file is staged and ready to zip)."""
    row = _get(upload_id)
    return bool(row and row["completed"])


def stage_empty(upload_id: str):
    """0-byte files never reach receive_chunk, so they're marked complete when the session is created."""
    _complete(upload_id, staged=True)


def set_e2e(upload_id: str, meta: str, lookup: str | None, wrap: str | None, code_len: int | None = None,
            thumbs: str | None = None):
    """End-to-end encrypted upload: store the encrypted file details (plus the thumbnail bundle for multi-file) and the code lookup id, for creating the share once complete."""
    with connect() as conn:
        conn.execute("UPDATE uploads SET e2e=1, e2e_meta=?, code_lookup=?, code_wrap=?, code_len=?, e2e_thumbs=? WHERE id=?",
                     (meta, lookup, wrap, code_len, thumbs, upload_id))


def open_session(sha256: str, size: int, filename: str, content_type: str | None, ip: str,
                 upload_id: str | None = None, api_key_id: int | None = None,
                 batch_id: str | None = None, seq: int | None = None) -> tuple[str, int]:
    """Return (upload_id, bytes received). Resume if the session for upload_id matches this file (and the same API key / both from the website);
    otherwise create a new session.

    batch_id/seq are for multi-file uploads: sessions at the same position in the same batch are claimed by (sha256, size), so the whole batch resumes.
    """
    now = iso(utcnow())
    row = None
    stale_id = None
    if upload_id:
        row = _get(upload_id)
    elif batch_id:
        with connect() as conn:
            row = conn.execute("SELECT * FROM uploads WHERE batch_id=? AND seq=?", (batch_id, seq)).fetchone()
        # The file at this position of the batch was replaced by another one (same name/size but different content):
        # remember the old session and delete it after creating the new one, or both versions would end up in the zip.
        if row and not (row["sha256"] == sha256 and row["size"] == size
                        and row["api_key_id"] == api_key_id and (row["batch_id"] or None) == batch_id):
            stale_id = row["id"]
            row = None
    if (row and row["sha256"] == sha256 and row["size"] == size and row["api_key_id"] == api_key_id
            and (row["batch_id"] or None) == (batch_id or None)):
        if row["completed"]:
            return row["id"], size
        path = part_path(row["id"])
        offset = _part_size(path)
        if offset is None or offset > size:
            open(path, "wb").close()
            offset = 0
        with connect() as conn:
            conn.execute("UPDATE uploads SET filename=?, content_type=?, ip=?, updated_at=? WHERE id=?",
                         (filename, content_type, ip, now, row["id"]))
        return row["id"], offset

    new_id = secrets.token_hex(16)
    open(part_path(new_id), "xb").close()
    with connect() as conn:
        conn.execute("INSERT INTO uploads (id, sha256, size, filename, content_type, ip, created_at, updated_at, "
                     "api_key_id, batch_id, seq) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
                     (new_id, sha256, size, filename, content_type, ip, now, now, api_key_id, batch_id, seq))
        # Each IP keeps at most a few unfinished single-file sessions; extra ones are dropped, least recently used first
        # (sessions of multi-file batches don't count toward this cap, or a 50-file batch would push out its own sessions)
        extra = conn.execute("SELECT id FROM uploads WHERE ip=? AND batch_id IS NULL ORDER BY updated_at DESC "
                             "LIMIT -1 OFFSET ?", (ip, MAX_SESSIONS_PER_IP)).fetchall()
    for r in extra:
        if not (_locks.get(r["id"]) and _locks[r["id"]].locked()):
            discard(r["id"])
    if stale_id and not (_locks.get(stale_id) and _locks[stale_id].locked()):
        discard(stale_id)
    return new_id, 0


def _hash_prefix(path: Path, length: int):
    sha = hashlib.sha256()
    with open(path, "rb") as f:
        left = length
        while left > 0:
            block = f.read(min(left, 4 * 1024 * 1024))
            if not block:
                break
            sha.update(block)
            left -= len(block)
    return sha


def _truncate(path: Path, length: int):
    try:
        os.truncate(path, length)
    except OSError:
        pass


def _touch(upload_id: str):
    with connect() as conn:
        conn.execute("UPDATE uploads SET updated_at=? WHERE id=?", (iso(utcnow()), upload_id))


def _complete(upload_id: str, staged: bool = False) -> tuple[str, str]:
    """Move the completed file to its final place and return (stored_name, rel_path).

    With staged=True the uploads row is kept (completed=1, recording stored_name/rel_path) and the file is staged
    until the multi-file upload is zipped; otherwise the session is deleted (a single-file upload creates its share right away).
    """
    path = part_path(upload_id)
    with open(path, "rb+") as f:
        os.fsync(f.fileno())
    stored_name = secrets.token_hex(16) + ".share"
    final = shard_dir(stored_name) / stored_name
    os.replace(path, final)
    rel_path = str(final.relative_to(settings.data_dir))
    with connect() as conn:
        if staged:
            conn.execute("UPDATE uploads SET completed=1, stored_name=?, rel_path=?, updated_at=? WHERE id=?",
                         (stored_name, rel_path, iso(utcnow()), upload_id))
        else:
            conn.execute("DELETE FROM uploads WHERE id=?", (upload_id,))
    return stored_name, rel_path


async def receive_chunk(upload_id: str, offset: int, stream, on_disk_full=None, api_key_id: int | None = None):
    """Append the request body at the session's offset (which must equal the bytes received so far).

    A session only accepts uploads from whoever created it: the website (api_key_id is None) or the same API key; otherwise it's treated as missing.

    Returns (row, new bytes received, done). When finished, done = (stored_name, rel_path): the file is verified and in its final place.
    On failure midway (disconnect / too large / disk full) the file is truncated back to offset, and this chunk is sent again from there.
    """
    lock = _locks.setdefault(upload_id, asyncio.Lock())
    async with lock:
        row = await run_in_threadpool(_get, upload_id)
        if row and row["api_key_id"] != api_key_id:
            raise UploadNotFound(upload_id)
        path = part_path(upload_id)
        current = _part_size(path) if row else None
        if current is None:
            if row:
                await run_in_threadpool(discard, upload_id)
            _locks.pop(upload_id, None)
            raise UploadNotFound(upload_id)
        if offset != current:
            raise OffsetMismatch(current)

        size = row["size"]
        state = _hashes.pop(upload_id, None)
        sha = state[1] if state and state[0] == current else await run_in_threadpool(_hash_prefix, path, current)
        received = 0
        pending: list[bytes] = []
        pending_len = 0
        out = open(path, "r+b")
        out.seek(current)

        async def flush():
            nonlocal pending_len
            data = b"".join(pending)
            pending.clear()
            pending_len = 0
            if app_settings.upload_capacity_bytes() < len(data):
                need = size - (current + received) + len(data)  # What's left of this chunk plus everything after it must fit
                if not (on_disk_full and await run_in_threadpool(on_disk_full, need)):
                    raise DiskFull("not enough disk space")
            await run_in_threadpool(write_chunk, out, sha, data)

        try:
            async for chunk in stream:
                if not chunk:
                    continue
                received += len(chunk)
                if received > MAX_CHUNK_BYTES or current + received > size:
                    raise UploadTooLarge("chunk too large")
                pending.append(chunk)
                pending_len += len(chunk)
                if pending_len >= _FLUSH_BYTES:
                    await flush()
            if pending:
                await flush()
            await run_in_threadpool(out.close)
        except BaseException:
            pending.clear()
            out.close()
            _truncate(path, current)
            raise

        total = current + received
        if total < size:
            _hashes[upload_id] = (total, sha)
            await run_in_threadpool(_touch, upload_id)
            return row, total, None
        _locks.pop(upload_id, None)
        if sha.hexdigest() != row["sha256"]:
            await run_in_threadpool(discard, upload_id)
            raise ChecksumMismatch(upload_id)
        return row, total, await run_in_threadpool(_complete, upload_id, bool(row["batch_id"]))


def cleanup_stale(hours: int = RESUME_HOURS) -> int:
    """Delete unfinished sessions idle longer than the retention time, and .part-* files with no session record."""
    cutoff = iso(utcnow() - timedelta(hours=hours))
    with connect() as conn:
        ids = [r["id"] for r in conn.execute("SELECT id FROM uploads WHERE updated_at<?", (cutoff,))]
        live = {r["id"] for r in conn.execute("SELECT id FROM uploads")}
    removed = 0
    for upload_id in ids:
        if _locks.get(upload_id) and _locks[upload_id].locked():
            continue
        discard(upload_id)
        _locks.pop(upload_id, None)
        removed += 1
    orphan_cutoff = utcnow().timestamp() - 3600
    for path in settings.data_dir.glob("*/.part-*"):
        if path.name[len(".part-"):] in live:
            continue
        try:
            if path.stat().st_mtime < orphan_cutoff:
                path.unlink()
                removed += 1
        except OSError:
            pass
    # Multi-file uploads: batch records with no sessions, and zip temp files left by a crash while zipping
    with connect() as conn:
        conn.execute("DELETE FROM batches WHERE updated_at<? AND id NOT IN "
                     "(SELECT batch_id FROM uploads WHERE batch_id IS NOT NULL)", (cutoff,))
    for path in settings.data_dir.glob(".zip-*"):
        try:
            if path.is_file() and path.stat().st_mtime < orphan_cutoff:
                path.unlink()
                removed += 1
        except OSError:
            pass
    return removed
