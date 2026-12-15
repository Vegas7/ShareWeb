from pathlib import Path
import hashlib
import os
import tempfile
import time

from python_multipart.exceptions import MultipartParseError
from python_multipart.multipart import MultipartParser, parse_options_header
from starlette.concurrency import run_in_threadpool

from .config import settings
from . import app_settings


def shard_dir(name: str) -> Path:
    shard = name[:2].lower()
    path = settings.data_dir / shard
    path.mkdir(parents=True, exist_ok=True)
    return path


class UploadTooLarge(ValueError):
    pass


class BadUpload(ValueError):
    pass


class DiskFull(OSError):
    pass


_FLUSH_BYTES = 1024 * 1024


def _decode_header(value: bytes) -> str:
    try:
        return value.decode("utf-8")
    except UnicodeDecodeError:
        return value.decode("latin-1")


def write_chunk(out, sha, data: bytes):
    sha.update(data)
    out.write(data)


def _finish_file(out):
    out.flush()
    os.fsync(out.fileno())
    out.close()


async def save_upload_stream(request, stored_name: str, field_name: str = "file", on_disk_full=None):
    """Parse the multipart request body directly, writing the file field into the data directory as it arrives.

    Doesn't use Starlette's request.form(): that path first spools the whole file to /tmp
    (SpooledTemporaryFile) and then we'd copy it again; and if the client disconnects midway
    (ClientDisconnect) it doesn't close the temp file, so with /tmp on tmpfs that memory is only freed by GC.

    Returns (rel_path, size, sha256_hex, filename, content_type).
    Any exception (too large / malformed / client disconnected / cancelled) closes and deletes the partial temp file.
    on_disk_full(need_bytes) -> bool: called (in the thread pool) when the disk runs out mid-write; True means room was made and writing continues.
    """
    _, params = parse_options_header(request.headers.get("content-type", ""))
    boundary = params.get(b"boundary")
    if not boundary:
        raise BadUpload("missing multipart boundary")

    target_dir = shard_dir(stored_name)
    temp_fd, temp_path = tempfile.mkstemp(prefix=".upload-", dir=target_dir)
    out = os.fdopen(temp_fd, "wb")
    sha = hashlib.sha256()
    total = 0
    pending: list[bytes] = []
    pending_len = 0
    # Non-file fields (and extra files) are only counted and discarded; the total body size is limited to prevent abuse.
    received = 0
    limit = settings.max_upload_bytes  # None = unlimited
    try:
        expected = int(request.headers.get("content-length") or 0)
    except ValueError:
        expected = 0
    max_body = limit + 4 * 1024 * 1024 if limit is not None else None

    state = {"header_field": b"", "header_value": b"", "headers": {}, "in_target": False, "done": False,
             "filename": None, "content_type": None}

    def on_part_begin():
        state["headers"] = {}
        state["in_target"] = False

    def on_header_field(data, start, end):
        state["header_field"] += data[start:end]

    def on_header_value(data, start, end):
        state["header_value"] += data[start:end]

    def on_header_end():
        state["headers"][state["header_field"].lower()] = state["header_value"]
        state["header_field"] = b""
        state["header_value"] = b""

    def on_headers_finished():
        _, opts = parse_options_header(state["headers"].get(b"content-disposition", b""))
        if not state["done"] and opts.get(b"name") == field_name.encode() and b"filename" in opts:
            state["in_target"] = True
            state["filename"] = _decode_header(opts[b"filename"])
            ct = state["headers"].get(b"content-type")
            state["content_type"] = _decode_header(ct) if ct else None

    def on_part_data(data, start, end):
        nonlocal pending_len
        if state["in_target"]:
            pending.append(data[start:end])
            pending_len += end - start

    def on_part_end():
        if state["in_target"]:
            state["in_target"] = False
            state["done"] = True

    parser = MultipartParser(boundary, {
        "on_part_begin": on_part_begin,
        "on_part_data": on_part_data,
        "on_part_end": on_part_end,
        "on_header_field": on_header_field,
        "on_header_value": on_header_value,
        "on_header_end": on_header_end,
        "on_headers_finished": on_headers_finished,
    })

    async def flush():
        nonlocal total, pending_len
        data = b"".join(pending)
        pending.clear()
        pending_len = 0
        total += len(data)
        if limit is not None and total > limit:
            raise UploadTooLarge("file too large")
        # With no size limit the disk could fill up: stop when free space drops below the reserve (statvfs is cheap; checking every MB is fine)
        if app_settings.upload_capacity_bytes() < len(data):
            # The part not received yet must fit too (estimated from the total length in the request header)
            need = max(len(data), expected - received + len(data))
            if not (on_disk_full and await run_in_threadpool(on_disk_full, need)):
                raise DiskFull("not enough disk space")
        # Disk writes / hashing run in the thread pool so they don't block the event loop.
        await run_in_threadpool(write_chunk, out, sha, data)

    try:
        async for chunk in request.stream():
            received += len(chunk)
            if max_body is not None and received > max_body:
                raise UploadTooLarge("request body too large")
            try:
                parser.write(chunk)
            except MultipartParseError as exc:
                raise BadUpload(str(exc)) from exc
            if pending_len >= _FLUSH_BYTES:
                await flush()
        try:
            parser.finalize()
        except MultipartParseError as exc:
            raise BadUpload(str(exc)) from exc
        if pending:
            await flush()
        if not state["done"]:
            raise BadUpload(f"missing file field '{field_name}'")
        await run_in_threadpool(_finish_file, out)
        final = target_dir / stored_name
        os.replace(temp_path, final)
        return (str(final.relative_to(settings.data_dir)), total, sha.hexdigest(),
                state["filename"], state["content_type"])
    except BaseException:
        # BaseException: also covers asyncio.CancelledError, not just ClientDisconnect.
        pending.clear()
        try:
            out.close()
        except OSError:
            pass
        try:
            os.unlink(temp_path)
        except OSError:
            pass
        raise


def cleanup_stale_uploads(max_age_seconds: int = 6 * 3600) -> int:
    """Delete .upload-* leftovers in the data directory from abnormal exits (process killed / power loss)."""
    removed = 0
    cutoff = time.time() - max_age_seconds
    for path in settings.data_dir.glob("*/.upload-*"):
        try:
            if path.is_file() and path.stat().st_mtime < cutoff:
                path.unlink()
                removed += 1
        except OSError:
            pass
    return removed


def save_text(text: str, stored_name: str, limit: int | None = None):
    data = text.encode("utf-8")
    if len(data) > (limit or settings.max_text_bytes):
        raise ValueError("text too large")
    target_dir = shard_dir(stored_name)
    path = target_dir / stored_name
    with open(path, "wb") as f:
        f.write(data)
    return str(path.relative_to(settings.data_dir)), len(data), hashlib.sha256(data).hexdigest()


def safe_delete(rel_path: str | None):
    if not rel_path:
        return
    root = settings.data_dir.resolve()
    path = (root / rel_path).resolve()
    if root in path.parents and path.exists() and path.is_file():
        path.unlink()
