"""Browsing multi-file shares (the zips built by batches.py): list the files, extract a single file, make image thumbnails.

When the share is created, the zip's file list (name/size/MIME) is stored in shares.bundle (JSON); the share page shows the
gallery and file list from it without opening the zip each time. Single files are streamed straight out of the zip (images are
STORED in the zip, so reading them costs almost nothing).

Thumbnails / previews are made on demand and cached under data/thumbs/<storage_name>/, and deleted with the share (see
services._remove_stored). The server has only about 1 GB of memory, so one image is processed at a time, JPEGs are decoded in
draft mode at the reduced size, and images with too many pixels are skipped (the page uses the original or an icon instead).
"""
import json
import logging
import mimetypes
import os
import shutil
import threading
import zipfile
from pathlib import Path

from .config import settings

logger = logging.getLogger(__name__)

try:
    from PIL import Image, ImageOps
    try:
        import pillow_heif
        pillow_heif.register_heif_opener()
        _HEIF = True
    except Exception:  # pillow-heif not installed: HEIC can only be downloaded, not previewed
        _HEIF = False
    _PIL = True
except Exception:  # Pillow not installed: the gallery shows the original images
    _PIL = _HEIF = False

# Images browsers can show directly
_WEB_EXT = {"jpg", "jpeg", "jfif", "pjpeg", "png", "apng", "gif", "webp", "avif", "bmp", "ico", "svg"}
# Images most browsers can't show; the server converts them to a preview
_CONVERT_EXT = {"heic", "heif", "tif", "tiff"}
# These aren't thumbnailed by Pillow (vector / icons); the original is used as the thumbnail
_NO_THUMB_EXT = {"svg", "ico"}

THUMB_PX = 400       # Longest side of a thumbnail (about 160-200 CSS px in the grid, sharp enough on 2x screens)
PREVIEW_PX = 2048    # Longest side of the preview made from HEIC/TIFF
# Skip images that decode to more pixels than this (RGB is 3 bytes per pixel; 40 M pixels is about 120 MB of memory)
_MAX_PIXELS = 40_000_000
# Only image files up to this size get thumbnails
_MAX_SOURCE_BYTES = 80 * 1024 * 1024

_gen_lock = threading.Lock()


def _ext(name: str) -> str:
    return name.rsplit(".", 1)[-1].lower() if "." in name else ""


def describe(name: str, size: int, content_type: str | None) -> dict:
    """How one file is described in the list. view: how the browser shows an image — orig the original / preview the server-made preview / None not an image."""
    ext = _ext(name)
    mime = (content_type or "").split(";")[0].strip().lower()
    if not mime or mime == "application/octet-stream":
        mime = mimetypes.guess_type(name)[0] or "application/octet-stream"
    if ext in _WEB_EXT:
        view = "orig"
    elif ext in _CONVERT_EXT:
        view = "preview"
    else:
        view = None
    return {"name": name, "size": size, "mime": mime, "view": view}


def dumps(entries: list[dict]) -> str:
    return json.dumps(entries, ensure_ascii=False, separators=(",", ":"))


def entries(row) -> list[dict] | None:
    """The share's file list (None if it isn't a multi-file share)."""
    try:
        raw = row["bundle"]
    except (IndexError, KeyError):
        return None
    if not raw:
        return None
    try:
        data = json.loads(raw)
    except ValueError:
        return None
    return data if isinstance(data, list) else None


def public_entries(row) -> list[dict] | None:
    """The list for the share page: adds thumb (whether the server can make a thumbnail); HEIC etc. count as ordinary files when they can't be converted."""
    items = entries(row)
    if items is None:
        return None
    out = []
    for e in items:
        view = e.get("view")
        ext = _ext(e.get("name") or "")
        convertible = _PIL and (ext not in ("heic", "heif") or _HEIF)
        if view == "preview" and not convertible:
            view = None
        thumb = bool(view) and _PIL and ext not in _NO_THUMB_EXT and convertible \
            and int(e.get("size") or 0) <= _MAX_SOURCE_BYTES
        out.append({"name": e.get("name"), "size": e.get("size"), "mime": e.get("mime"),
                    "view": view, "thumb": thumb})
    return out


class EntryNotFound(LookupError):
    pass


def entry_info(zip_path: Path, row, idx: int) -> tuple[dict, zipfile.ZipInfo]:
    """File idx of the list and its ZipInfo in the zip (the names must match, so nothing outside the list can be fetched)."""
    items = entries(row)
    if items is None or not 0 <= idx < len(items):
        raise EntryNotFound(idx)
    entry = items[idx]
    with zipfile.ZipFile(zip_path) as zf:
        infos = zf.infolist()
    if idx < len(infos) and infos[idx].filename == entry["name"]:
        return entry, infos[idx]
    for info in infos:
        if info.filename == entry["name"]:
            return entry, info
    raise EntryNotFound(idx)


def iter_entry(zip_path: Path, info: zipfile.ZipInfo, chunk: int = 256 * 1024):
    """Stream one file out of the zip (a sync generator; Starlette runs it in the thread pool)."""
    with zipfile.ZipFile(zip_path) as zf, zf.open(info) as src:
        while True:
            data = src.read(chunk)
            if not data:
                break
            yield data


# ---------------------------------------------------------------- Thumbnails

def _cache_dir(row) -> Path:
    name = Path(row["storage_path"]).name
    return settings.data_dir / "thumbs" / name


def cached(row, idx: int, kind: str) -> Path | None:
    """kind = thumb / preview; return the file path if it was already made."""
    path = _cache_dir(row) / f"{idx}-{kind}.webp"
    return path if path.is_file() else None


class NoThumbnail(Exception):
    """This file can't get a thumbnail (unsupported format / too large / decoding failed)."""


def _save(im, path: Path, max_px: int, quality: int):
    im = im.copy()
    im.thumbnail((max_px, max_px), Image.LANCZOS)
    if im.mode not in ("RGB", "RGBA"):
        im = im.convert("RGBA" if "A" in im.getbands() or im.mode == "P" else "RGB")
    tmp = path.with_name(f".{path.name}.tmp")
    im.save(tmp, "WEBP", quality=quality, method=4)
    os.replace(tmp, path)


def generate(zip_path: Path, row, idx: int, kind: str) -> Path:
    """Make (or take from the cache) a thumbnail / preview. One decode makes both the thumb and any preview needed."""
    hit = cached(row, idx, kind)
    if hit:
        return hit
    if not _PIL:
        raise NoThumbnail("pillow not installed")
    entry, info = entry_info(zip_path, row, idx)
    view = describe(entry["name"], entry.get("size") or 0, entry.get("mime")).get("view")
    if not view or _ext(entry["name"]) in _NO_THUMB_EXT:
        raise NoThumbnail("not a supported image")
    if kind == "preview" and view != "preview":
        raise NoThumbnail("original is viewable")
    if info.file_size > _MAX_SOURCE_BYTES:
        raise NoThumbnail("image file too large")
    with _gen_lock:
        hit = cached(row, idx, kind)  # Another request may have made it while we waited for the lock
        if hit:
            return hit
        out_dir = _cache_dir(row)
        out_dir.mkdir(parents=True, exist_ok=True)
        try:
            with zipfile.ZipFile(zip_path) as zf, zf.open(info) as src:
                with Image.open(src) as im:
                    # JPEG: decode scaled down to the target size (up to 1/8), saving lots of memory and time on big photos
                    im.draft("RGB", (PREVIEW_PX if view == "preview" else THUMB_PX,) * 2)
                    if im.width * im.height > _MAX_PIXELS:
                        raise NoThumbnail("too many pixels")
                    im.load()
                    im = ImageOps.exif_transpose(im)
                    if view == "preview":
                        _save(im, out_dir / f"{idx}-preview.webp", PREVIEW_PX, 85)
                    _save(im, out_dir / f"{idx}-thumb.webp", THUMB_PX, 78)
        except NoThumbnail:
            raise
        except Exception as exc:
            logger.info("thumbnail failed for %s #%d: %s", row["storage_path"], idx, exc)
            raise NoThumbnail(str(exc)) from exc
    hit = cached(row, idx, kind)
    if not hit:
        raise NoThumbnail("not generated")
    return hit


def warm(zip_path: Path, row):
    """After a share is created, make all thumbnails in the background (so the grid shows right away when the share page opens)."""
    for idx, e in enumerate(public_entries(row) or []):
        if not e["thumb"]:
            continue
        try:
            generate(zip_path, row, idx, "thumb")
        except (NoThumbnail, EntryNotFound):
            pass
        except Exception:
            logger.exception("thumbnail warm-up failed for %s #%d", row["storage_path"], idx)


def drop_cache(storage_path: str | None):
    """Delete the share's cached thumbnails."""
    if not storage_path:
        return
    path = settings.data_dir / "thumbs" / Path(storage_path).name
    root = (settings.data_dir / "thumbs").resolve()
    if path.resolve().parent == root and path.is_dir():
        shutil.rmtree(path, ignore_errors=True)
