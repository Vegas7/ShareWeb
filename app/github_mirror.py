"""Private GitHub repo mirror — for networks that block downloads from sites not on a whitelist.

Design (security):
- The personal access token lives only in the server's `.env` (SHAREWEB_GITHUB_TOKEN) and is **never sent to clients**.
- When a client clicks "Download via GitHub", the server calls the GitHub API with its token to get a
  **short-lived, single-file, self-expiring** download link and returns that.
  At worst a single-file link that dies within minutes leaks; the token itself never does.

Two storage methods (chosen by file size):
- <= SHAREWEB_GITHUB_MAX_MB (default 40 MB): the Contents API stores it at files/<token>/<original name>.
  The link is on raw.githubusercontent.com and keeps non-ASCII file names. The Contents API needs the whole file as base64;
  in tests it already returns 422 for ~50 MB files, so it's only used for small files. Files enter the git history (which
  keeps them after deletion).
- Larger files (each < 2 GiB): one draft release per share, with the original file streamed up as an asset.
  Drafts create no git tag; deleting the release deletes the asset for good, with no git history.
  The link is on release-assets.githubusercontent.com. GitHub strips non-ASCII characters from asset names
  ("测试 report v1.txt" becomes "report.v1.txt"), so the download link carries the actual file name,
  and the page uses it to tell the user to rename the file back.

End-to-end encrypted shares (ciphertext only) use a third method — pieces:
- <= PIECES_MAX_BYTES (1 GiB): split into PIECE_BYTES (39 MiB) pieces stored as parts/<token>/000, 001, … in one commit.
  In tests the Git blobs / Contents API only accept files up to about 40 MiB (40.5 MiB returns 422 "input was too large"),
  so a single file can't exceed 40 MB and must be split. raw.githubusercontent.com links can be read cross-origin, so the share
  page fetches the pieces one by one and decrypts them in one step (no downloading ciphertext and decrypting by hand). Each
  piece's link is temporary; the page asks the server for it right before fetching that piece.
- Larger ones (up to 2 GB) still go to a release and are decrypted by hand on the share page after downloading.
- The repo history only grows: once content added since the last squash exceeds SQUASH_AT, the branch is replaced by a new
  root commit referencing only the files of still-valid shares (no re-upload); data of deleted shares becomes unreachable and
  GitHub reclaims it. (The token can't create/delete repos, so the "rotation" happens within the same repo.) Once the content
  still in use exceeds ACTIVE_MAX, new files go to releases.

Database fields: Contents: github_path=repo path, github_sha=blob sha;
release: github_path="release:<release_id>:<asset_id>", github_sha=the asset name GitHub actually stored;
pieces: github_path="parts/<token>", github_sha="pieces:<count>:<bytes per piece>".

Without token/repo configured, everything in this module is disabled (enabled() returns False).
"""
from __future__ import annotations

import base64
import json
import logging
import os
import tempfile
import threading
import time
import urllib.request
import urllib.parse
import urllib.error

from .config import settings
from .crypto import clean_filename as _clean_name

logger = logging.getLogger(__name__)

API = "https://api.github.com"
_TIMEOUT = 60
# After a big upload GitHub takes a while to respond, so this gets a longer timeout.
_UPLOAD_TIMEOUT = 600
# A GitHub release asset must be under 2 GiB; leave a little margin.
RELEASE_MAX_BYTES = 2000 * 1024 * 1024
_RELEASE_PREFIX = "release:"
# Pieces (end-to-end encrypted shares): the GitHub API's per-file limit is about 40 MiB in tests; leave a little margin
PIECE_BYTES = 39 * 1024 * 1024
PIECES_MAX_BYTES = 1024 * 1024 * 1024
SQUASH_AT = 2 * 1024 ** 3        # Squash the history once this much has been added since the last squash
ACTIVE_MAX = 3 * 1024 ** 3       # Cap on content still in use in the repo; beyond it, use releases
_PIECES_PREFIX = "parts/"
_PIECES_SHA = "pieces:"
# All commits that move the branch (piece uploads / deletes / squashes) take turns, so they can't overwrite each other
_git_lock = threading.Lock()


def enabled() -> bool:
    return bool(settings.github_token and settings.github_repo)


def fits(size: int) -> bool:
    """Whether the file is within the size range that can be mirrored."""
    return int(size) <= RELEASE_MAX_BYTES


def _uses_contents(size: int) -> bool:
    return int(size) <= settings.github_max_bytes


def _headers() -> dict:
    return {
        "Authorization": f"Bearer {settings.github_token}",
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "ShareWeb",
    }


def _quote_path(remote_path: str) -> str:
    # Encode segment by segment, keeping the '/' separators (supports non-ASCII file names).
    return "/".join(urllib.parse.quote(seg) for seg in remote_path.split("/"))


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    """The asset download endpoint returns 302 to a signed link; don't follow it, just take Location (following would send the token along and download the whole file)."""

    def redirect_request(self, *args, **kwargs):
        return None


_no_redirect_opener = urllib.request.build_opener(_NoRedirect)


def _request(method: str, url: str, body: dict | None = None, *, stream=None, length: int = 0,
             content_type: str = "application/json", timeout: int = _TIMEOUT) -> tuple[int, dict]:
    headers = _headers()
    if stream is not None:
        data = stream
        headers["Content-Type"] = content_type
        headers["Content-Length"] = str(length)
    else:
        data = json.dumps(body).encode("utf-8") if body is not None else None
    req = urllib.request.Request(url, data=data, method=method, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read()
            return resp.status, (json.loads(raw) if raw else {})
    except urllib.error.HTTPError as e:
        raw = e.read()
        try:
            payload = json.loads(raw) if raw else {}
        except Exception:
            payload = {"message": raw.decode("utf-8", "replace")}
        return e.code, payload


def remote_path_for(token: str, original_name: str) -> str:
    """Path in the repo: files/<token>/<original name>, so the download link's file name is the original name."""
    return f"files/{token}/{_clean_name(original_name)}"


def mirror(token: str, original_name: str, local_abs_path: str, release_only: bool = False) -> tuple[str, str] | None:
    """Mirror a local file, choosing Contents or release by size. Returns (github_path, github_sha), or None on failure.

    release_only: for one-time shares — only use a draft release (deleting it removes it for good), never the repo's git history.
    """
    size = os.path.getsize(local_abs_path)
    if not fits(size):
        logger.info("github mirror skipped, %d bytes exceeds limit %d", size, RELEASE_MAX_BYTES)
        return None
    if _uses_contents(size) and not release_only:
        remote = remote_path_for(token, original_name)
        sha = upload(remote, local_abs_path)
        return (remote, sha) if sha else None
    return _upload_release(token, original_name, local_abs_path, size)


def upload(remote_path: str, local_abs_path: str) -> str | None:
    """PUT a local file into the repo (Contents API); return the blob's content sha, or None on failure.

    The JSON request body (with base64 content) is encoded into an anonymous temp file on disk as it goes and then streamed,
    so memory use stays flat (reading the whole file + base64 + json.dumps used to peak at about 4x the file size).
    """
    url = f"{API}/repos/{settings.github_repo}/contents/{_quote_path(remote_path)}"
    meta = json.dumps({"message": f"shareweb: add {remote_path}", "branch": settings.github_branch})
    # In the data directory rather than /tmp: the latter may be tmpfs (uses memory).
    with tempfile.TemporaryFile(dir=settings.data_dir) as body, open(local_abs_path, "rb") as src:
        body.write(meta[:-1].encode("utf-8") + b', "content": "')
        while True:
            chunk = src.read(3 * 256 * 1024)  # A multiple of 3, so base64 of the chunks concatenated equals base64 of the whole
            if not chunk:
                break
            body.write(base64.b64encode(chunk))
        body.write(b'"}')
        length = body.tell()
        body.seek(0)
        status, payload = _request("PUT", url, stream=body, length=length, timeout=_UPLOAD_TIMEOUT)
    if status in (200, 201):
        return (payload.get("content") or {}).get("sha")
    logger.warning("github upload failed %s: %s", status, payload.get("message"))
    return None


def _upload_release(token: str, original_name: str, local_abs_path: str, size: int) -> tuple[str, str] | None:
    """Create a draft release and stream the original file up as an asset (no base64; memory use stays flat)."""
    name = _clean_name(original_name)
    status, rel = _request("POST", f"{API}/repos/{settings.github_repo}/releases", {
        "tag_name": f"sw-{token}",   # Drafts don't actually create this tag
        "name": f"shareweb {token}",
        "body": f"ShareWeb mirror of {name}",
        "draft": True,
    })
    if status != 201:
        logger.warning("github release create failed %s: %s", status, rel.get("message"))
        return None
    release_id = rel["id"]
    upload_url = rel["upload_url"].split("{", 1)[0] + "?name=" + urllib.parse.quote(name)
    try:
        with open(local_abs_path, "rb") as src:
            status, asset = _request("POST", upload_url, stream=src, length=size,
                                     content_type="application/octet-stream", timeout=_UPLOAD_TIMEOUT)
    except Exception:
        logger.exception("github release asset upload error")
        status, asset = 0, {}
    if status != 201:
        logger.warning("github release asset upload failed %s: %s", status, asset.get("message") or asset.get("errors"))
        _request("DELETE", f"{API}/repos/{settings.github_repo}/releases/{release_id}")
        return None
    return f"{_RELEASE_PREFIX}{release_id}:{asset['id']}", asset.get("name") or name


def _parse_release(github_path: str) -> tuple[str, str] | None:
    if not github_path or not github_path.startswith(_RELEASE_PREFIX):
        return None
    release_id, _, asset_id = github_path[len(_RELEASE_PREFIX):].partition(":")
    return release_id, asset_id


def download_filename(github_path: str, github_sha: str, original_name: str) -> str:
    """The file name the browser actually saves when downloading via GitHub."""
    if _parse_release(github_path):
        return github_sha or _clean_name(original_name)
    return _clean_name(original_name)


def temp_download_url(github_path: str) -> str | None:
    """Get a short-lived link to the file (links to private repos carry a temporary signature that expires within minutes)."""
    rel = _parse_release(github_path)
    if rel:
        url = f"{API}/repos/{settings.github_repo}/releases/assets/{rel[1]}"
        headers = _headers()
        headers["Accept"] = "application/octet-stream"
        req = urllib.request.Request(url, headers=headers)
        try:
            with _no_redirect_opener.open(req, timeout=_TIMEOUT) as resp:
                # 200 means GitHub sent the file content itself, which can't be passed to the client; close without reading it.
                logger.warning("github asset download returned %s instead of a redirect", resp.status)
                return None
        except urllib.error.HTTPError as e:
            if e.code in (301, 302, 303, 307, 308) and e.headers.get("Location"):
                return e.headers["Location"]
            logger.warning("github asset url failed %s", e.code)
            return None
    url = f"{API}/repos/{settings.github_repo}/contents/{_quote_path(github_path)}?ref={urllib.parse.quote(settings.github_branch)}"
    status, payload = _request("GET", url)
    if status == 200:
        return payload.get("download_url")
    logger.warning("github get failed %s: %s", status, payload.get("message"))
    return None


def delete(github_path: str, sha: str) -> bool:
    """Delete a mirror; already gone (404) counts as success. Failures are logged, and leftovers are removed later by the sweep."""
    if github_path and github_path.startswith(_PIECES_PREFIX):
        ok = _delete_pieces(github_path)
        if not ok:
            logger.warning("github delete failed for %s", github_path)
        return ok
    rel = _parse_release(github_path)
    if rel:
        # Deleting a release deletes its assets too; drafts have no tag to delete.
        status, payload = _request("DELETE", f"{API}/repos/{settings.github_repo}/releases/{rel[0]}")
        ok = status in (204, 404)
    elif not sha:
        logger.warning("github delete skipped for %s: no sha recorded", github_path)
        return False
    else:
        url = f"{API}/repos/{settings.github_repo}/contents/{_quote_path(github_path)}"
        body = {"message": f"shareweb: remove {github_path}", "sha": sha, "branch": settings.github_branch}
        for attempt in range(3):
            status, payload = _request("DELETE", url, body)
            # 409: another commit (e.g. another file just mirrored) moved the branch at the same moment; wait a moment and retry
            if status != 409:
                break
            time.sleep(1 + attempt)
        ok = status in (200, 404)
    if not ok:
        logger.warning("github delete failed for %s: %s %s", github_path, status, payload.get("message"))
    return ok


# ---------------- Pieces (end-to-end encrypted shares) ----------------

def pieces_of(github_path: str | None, github_sha: str | None) -> tuple[int, int] | None:
    """(piece count, bytes per piece) of a pieces mirror; None if it isn't one."""
    if not github_path or not github_path.startswith(_PIECES_PREFIX) or not (github_sha or "").startswith(_PIECES_SHA):
        return None
    try:
        n, size = github_sha[len(_PIECES_SHA):].split(":")
        return int(n), int(size)
    except ValueError:
        return None


def piece_path(github_path: str, i: int) -> str:
    return f"{github_path}/{i:03d}"


def _branch_url(branch: str | None) -> str:
    return f"{API}/repos/{settings.github_repo}/git/refs/heads/{urllib.parse.quote(branch or settings.github_branch)}"


def _head(branch: str | None) -> tuple[str, str] | None:
    """The branch's current (commit sha, tree sha)."""
    status, ref = _request("GET", _branch_url(branch))
    if status != 200:
        logger.warning("github ref read failed %s: %s", status, ref.get("message"))
        return None
    commit = ref["object"]["sha"]
    status, c = _request("GET", f"{API}/repos/{settings.github_repo}/git/commits/{commit}")
    if status != 200:
        logger.warning("github commit read failed %s: %s", status, c.get("message"))
        return None
    return commit, c["tree"]["sha"]


def _commit(entries: list[dict], message: str, branch: str | None = None) -> bool:
    """Make one commit on the branch: entries are the tree changes (sha None deletes that path). Retries if the branch moves meanwhile."""
    repo = f"{API}/repos/{settings.github_repo}"
    with _git_lock:
        for attempt in range(4):
            head = _head(branch)
            if not head:
                return False
            status, tree = _request("POST", f"{repo}/git/trees", {"base_tree": head[1], "tree": entries})
            if status != 201:
                logger.warning("github tree failed %s: %s", status, tree.get("message"))
                return False
            if tree["sha"] == head[1]:
                return True   # Nothing changed (e.g. what was to be deleted is already gone)
            status, c = _request("POST", f"{repo}/git/commits", {"message": message, "tree": tree["sha"], "parents": [head[0]]})
            if status != 201:
                logger.warning("github commit failed %s: %s", status, c.get("message"))
                return False
            status, r = _request("PATCH", _branch_url(branch), {"sha": c["sha"], "force": False})
            if status == 200:
                return True
            logger.info("github ref update retry %s: %s", status, r.get("message"))   # Another commit got there first (a Contents API upload/delete)
            time.sleep(1 + attempt)
    return False


def _blob(local_abs_path: str, offset: int, length: int) -> str | None:
    """Upload a section of a file as a blob (the base64 JSON body goes to a temp file first and is then streamed, so memory stays flat); return the blob sha."""
    with tempfile.TemporaryFile(dir=settings.data_dir) as body, open(local_abs_path, "rb") as src:
        src.seek(offset)
        body.write(b'{"encoding": "base64", "content": "')
        left = length
        while left:
            chunk = src.read(min(left, 3 * 256 * 1024))   # A multiple of 3, so base64 of the chunks concatenated equals base64 of the whole
            if not chunk:
                break
            body.write(base64.b64encode(chunk))
            left -= len(chunk)
        body.write(b'"}')
        size = body.tell()
        body.seek(0)
        for attempt in range(3):
            status, payload = _request("POST", f"{API}/repos/{settings.github_repo}/git/blobs", stream=body, length=size, timeout=_UPLOAD_TIMEOUT)
            if status == 201:
                return payload.get("sha")
            if status < 500:
                break
            body.seek(0); time.sleep(2 + attempt)
    logger.warning("github blob upload failed %s: %s", status, payload.get("message"))
    return None


def pieces_fit(size: int) -> bool:
    return int(size) <= PIECES_MAX_BYTES


def mirror_pieces(token: str, local_abs_path: str, size: int, branch: str | None = None) -> tuple[str, str] | None:
    """Split an (end-to-end encrypted) file into pieces and put them in the repo in one commit. Returns (github_path, github_sha), or None on failure."""
    n = max(1, -(-int(size) // PIECE_BYTES))
    base = f"{_PIECES_PREFIX}{token}"
    entries = []
    for i in range(n):
        sha = _blob(local_abs_path, i * PIECE_BYTES, min(PIECE_BYTES, int(size) - i * PIECE_BYTES))
        if not sha:
            return None   # Blobs already uploaded aren't referenced by any commit; GitHub reclaims them
        entries.append({"path": piece_path(base, i), "mode": "100644", "type": "blob", "sha": sha})
    if not _commit(entries, f"shareweb: add {base}", branch):
        return None
    return base, f"{_PIECES_SHA}{n}:{PIECE_BYTES}"


def piece_url(github_path: str, i: int) -> str | None:
    """Short-lived link to piece i (raw.githubusercontent.com, readable cross-origin)."""
    return temp_download_url(piece_path(github_path, i))


def _delete_pieces(github_path: str, branch: str | None = None) -> bool:
    # Already gone counts as success (GitHub returns 422 when deleting a path that doesn't exist)
    status, _ = _request("GET", f"{API}/repos/{settings.github_repo}/contents/{_quote_path(github_path)}?ref={urllib.parse.quote(branch or settings.github_branch)}")
    if status == 404:
        return True
    # Delete the whole directory: set this path's tree to empty
    return _commit([{"path": github_path, "mode": "040000", "type": "tree", "sha": None}], f"shareweb: remove {github_path}", branch)


def repo_size_bytes() -> int | None:
    status, repo = _request("GET", f"{API}/repos/{settings.github_repo}")
    return int(repo.get("size") or 0) * 1024 if status == 200 else None


def squash(keep, branch: str | None = None) -> int | None:
    """Replace the branch with a new root commit: keep files that aren't ShareWeb's, and the mirrors for which keep(key) is true (referencing the existing blobs, no re-upload).
    Returns the bytes of content kept, or None on failure. Data of deleted shares becomes unreachable and GitHub reclaims it."""
    repo = f"{API}/repos/{settings.github_repo}"
    with _git_lock:
        head = _head(branch)
        if not head:
            return None
        status, tree = _request("GET", f"{repo}/git/trees/{head[1]}?recursive=1")
        if status != 200 or tree.get("truncated"):
            logger.warning("github squash: tree read failed %s: %s", status, tree.get("message") or "tree truncated")
            return None
        kept, size = [], 0
        for t in tree.get("tree", []):
            if t.get("type") != "blob":
                continue
            parts = t["path"].split("/")
            ours = parts[0] in ("files", "parts") and len(parts) >= 3
            if ours and not keep(parts[1]):
                continue
            kept.append({"path": t["path"], "mode": t["mode"], "type": "blob", "sha": t["sha"]})
            size += int(t.get("size") or 0)
        status, nt = _request("POST", f"{repo}/git/trees", {"tree": kept})
        if status != 201:
            logger.warning("github squash: tree failed %s: %s", status, nt.get("message"))
            return None
        status, c = _request("POST", f"{repo}/git/commits", {"message": "shareweb: squash history (keep active shares only)", "tree": nt["sha"], "parents": []})
        if status != 201:
            logger.warning("github squash: commit failed %s: %s", status, c.get("message"))
            return None
        status, r = _request("PATCH", _branch_url(branch), {"sha": c["sha"], "force": True})
        if status != 200:
            logger.warning("github squash: ref update failed %s: %s", status, r.get("message"))
            return None
    logger.info("github history squashed: kept %d files, %d bytes", len(kept), size)
    return size


def list_mirrored() -> list[dict] | None:
    """List every mirror ShareWeb put in the repo: [{"key", "path", "sha"}]; key is the token used when mirroring
    ("<token>-<index>" for files of a multi-file share mirrored individually). None if it can't be read (network/permission problems)."""
    repo = f"{API}/repos/{settings.github_repo}"
    out = []
    status, tree = _request("GET", f"{repo}/git/trees/{urllib.parse.quote(settings.github_branch)}?recursive=1")
    if status == 404 or (status == 409 and "empty" in str(tree.get("message", "")).lower()):
        tree = {"tree": []}   # The branch has no content yet
    elif status != 200 or tree.get("truncated"):
        logger.warning("github list failed %s: %s", status, tree.get("message") or "tree truncated")
        return None
    pieces = set()
    for t in tree.get("tree", []):
        parts = t.get("path", "").split("/")
        if t.get("type") == "blob" and len(parts) == 3 and parts[0] == "files":
            out.append({"key": parts[1], "path": t["path"], "sha": t["sha"]})
        elif t.get("type") == "blob" and len(parts) == 3 and parts[0] == "parts" and parts[1] not in pieces:
            pieces.add(parts[1])
            out.append({"key": parts[1], "path": f"{_PIECES_PREFIX}{parts[1]}", "sha": _PIECES_SHA})
    page = 1
    while True:
        status, rels = _request("GET", f"{repo}/releases?per_page=100&page={page}")
        if status != 200 or not isinstance(rels, list):
            logger.warning("github release list failed %s", status)
            return None
        for r in rels:
            name = r.get("name") or ""
            # Only drafts ShareWeb created count; releases the repo owner published by hand are left alone
            if r.get("draft") and name.startswith("shareweb "):
                out.append({"key": name[len("shareweb "):], "path": f"{_RELEASE_PREFIX}{r['id']}:", "sha": ""})
        if len(rels) < 100:
            return out
        page += 1
