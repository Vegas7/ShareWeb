"""GitHub 私有仓库镜像 —— 用于绕过「域名白名单」的下载拦截。

设计要点（安全）：
- Personal Access Token 只存在服务器 `.env` (SHAREWEB_GITHUB_TOKEN)，**永不下发给客户端**。
- 上传文件后，客户端点「GitHub 下载」时，服务器用自己的 token 调 GitHub API 拿到一个
  **短时效、仅对该文件、会自动失效**的下载直链再返回给客户端。
  泄露的顶多是一个几分钟后作废的单文件链接，PAT 本身不外泄。

两种存储方式 (按文件大小自动选择)：
- <= SHAREWEB_GITHUB_MAX_MB (默认 40MB)：Contents API 存到 files/<token>/<原文件名>。
  直链在 raw.githubusercontent.com，保留中文文件名。Contents API 要求 base64 整体提交，
  实测 50MB 级文件即返回 422，故只用于小文件。文件会进入 git 历史 (删除后历史仍保留)。
- 更大的文件 (单个 < 2GiB)：每个分享建一个草稿 Release，把原始文件流式上传为附件。
  草稿不会创建 git tag；删除 Release 即彻底删除附件，不留 git 历史。
  直链在 release-assets.githubusercontent.com。GitHub 会去掉附件名里的非 ASCII 字符
  (如 "测试 report v1.txt" 变成 "report.v1.txt")，所以下载链接会带上实际文件名，
  前端据此提示用户改回原名。

端到端加密的分享 (只有密文) 用第三种方式 —— 切块：
- <= PIECES_MAX_BYTES (1 GiB)：切成每块 PIECE_BYTES (39 MiB) 放进仓库 parts/<token>/000, 001, …，一次提交。
  实测 Git blobs / Contents API 只接受约 40 MiB 以内的文件 (40.5 MiB 即返回 422 "input was too large")，
  所以单个文件上不去 40 MB，只能切块。raw.githubusercontent.com 的直链允许跨域读取，分享页逐块取回并解密，
  一步完成 (不必先下载密文再手动解密)。每块的直链临时有效，网页取每一块前再向服务器要一次。
- 更大的 (到 2 GB) 仍放 Release，下载后在分享页手动解密。
- 仓库历史只增不减：自上次压缩以来新增的内容超过 SQUASH_AT 时，把分支换成一个新的根提交，
  只引用仍然有效的分享的文件 (不用重新上传)，已删除分享的数据从此不可达，由 GitHub 自行回收。
  (令牌没有建/删仓库的权限，所以在同一个仓库里「轮换」。) 仍在用的内容超过 ACTIVE_MAX 时，新文件改用 Release。

数据库字段：Contents 方式 github_path=仓库路径, github_sha=blob sha；
Release 方式 github_path="release:<release_id>:<asset_id>", github_sha=GitHub 实际保存的附件名；
切块方式 github_path="parts/<token>", github_sha="pieces:<块数>:<每块字节数>"。

未配置 token/repo 时，本模块所有功能自动禁用（enabled() 返回 False）。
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
# 大文件上传完成后 GitHub 还要处理一会儿才响应, 单独放宽。
_UPLOAD_TIMEOUT = 600
# GitHub Release 单个附件须小于 2GiB, 留一点余量。
RELEASE_MAX_BYTES = 2000 * 1024 * 1024
_RELEASE_PREFIX = "release:"
# 切块 (端到端加密分享): GitHub API 单个文件实测上限约 40 MiB, 留一点余量
PIECE_BYTES = 39 * 1024 * 1024
PIECES_MAX_BYTES = 1024 * 1024 * 1024
SQUASH_AT = 2 * 1024 ** 3        # 上次压缩后新增内容超过这么多: 压缩历史
ACTIVE_MAX = 3 * 1024 ** 3       # 仓库里仍在用的内容上限, 再多就改用 Release
_PIECES_PREFIX = "parts/"
_PIECES_SHA = "pieces:"
# 所有改动分支的提交 (切块上传 / 删除 / 压缩) 排队进行, 避免互相覆盖
_git_lock = threading.Lock()


def enabled() -> bool:
    return bool(settings.github_token and settings.github_repo)


def fits(size: int) -> bool:
    """文件是否在可镜像的大小范围内。"""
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
    # 逐段编码，保留 '/' 分隔符（支持中文文件名）。
    return "/".join(urllib.parse.quote(seg) for seg in remote_path.split("/"))


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    """附件下载接口返回 302 到签名直链; 不跟随, 只取 Location (跟随会把 token 带过去且下载整个文件)。"""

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
    """仓库内路径：files/<token>/<原文件名>，让下载直链的文件名就是原名。"""
    return f"files/{token}/{_clean_name(original_name)}"


def mirror(token: str, original_name: str, local_abs_path: str, release_only: bool = False) -> tuple[str, str] | None:
    """镜像本地文件, 按大小选择 Contents 或 Release。返回 (github_path, github_sha)，失败返回 None。

    release_only: 一次性分享用 —— 只放草稿 Release (删掉就彻底没了), 不进仓库的 git 历史。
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
    """把本地文件 PUT 到仓库 (Contents API)，返回 blob 的 content sha；失败返回 None。

    JSON 请求体 (含 base64 内容) 边编码边写入磁盘上的匿名临时文件再流式发送，
    内存占用恒定 (原先整文件 read_bytes + base64 + json.dumps 峰值约为文件大小的 4 倍)。
    """
    url = f"{API}/repos/{settings.github_repo}/contents/{_quote_path(remote_path)}"
    meta = json.dumps({"message": f"shareweb: add {remote_path}", "branch": settings.github_branch})
    # 放在 data 目录而不是 /tmp: 后者可能是 tmpfs (占内存)。
    with tempfile.TemporaryFile(dir=settings.data_dir) as body, open(local_abs_path, "rb") as src:
        body.write(meta[:-1].encode("utf-8") + b', "content": "')
        while True:
            chunk = src.read(3 * 256 * 1024)  # 3 的倍数, 分块 base64 拼接后与整体编码一致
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
    """建一个草稿 Release 并把原始文件流式上传为附件 (不经 base64, 内存占用恒定)。"""
    name = _clean_name(original_name)
    status, rel = _request("POST", f"{API}/repos/{settings.github_repo}/releases", {
        "tag_name": f"sw-{token}",   # 草稿不会真正创建这个 tag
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
    """通过 GitHub 下载时浏览器实际保存的文件名。"""
    if _parse_release(github_path):
        return github_sha or _clean_name(original_name)
    return _clean_name(original_name)


def temp_download_url(github_path: str) -> str | None:
    """取该文件的短时效直链（私有仓库的直链含临时签名，几分钟后失效）。"""
    rel = _parse_release(github_path)
    if rel:
        url = f"{API}/repos/{settings.github_repo}/releases/assets/{rel[1]}"
        headers = _headers()
        headers["Accept"] = "application/octet-stream"
        req = urllib.request.Request(url, headers=headers)
        try:
            with _no_redirect_opener.open(req, timeout=_TIMEOUT) as resp:
                # 200 表示 GitHub 直接回传了文件内容, 不能转给客户端; 不读内容直接关闭。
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
    """删除镜像; 已经不存在 (404) 也算成功。失败会记日志, 留下的文件由 sweep 定期补删。"""
    if github_path and github_path.startswith(_PIECES_PREFIX):
        ok = _delete_pieces(github_path)
        if not ok:
            logger.warning("github delete failed for %s", github_path)
        return ok
    rel = _parse_release(github_path)
    if rel:
        # 删除 Release 会一并删除附件; 草稿没有 tag, 无需另删。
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
            # 409: 同一时刻有别的提交 (比如刚镜像了另一个文件) 让分支移动了, 稍等重试即可
            if status != 409:
                break
            time.sleep(1 + attempt)
        ok = status in (200, 404)
    if not ok:
        logger.warning("github delete failed for %s: %s %s", github_path, status, payload.get("message"))
    return ok


# ---------------- 切块 (端到端加密分享) ----------------

def pieces_of(github_path: str | None, github_sha: str | None) -> tuple[int, int] | None:
    """切块镜像的 (块数, 每块字节数); 不是切块镜像返回 None。"""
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
    """分支当前的 (提交 sha, 树 sha)。"""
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
    """在分支上做一次提交: entries 是树的改动 (sha 为 None 表示删除该路径)。分支同时被别处移动时重试。"""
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
                return True   # 没有变化 (比如要删的已经不在了)
            status, c = _request("POST", f"{repo}/git/commits", {"message": message, "tree": tree["sha"], "parents": [head[0]]})
            if status != 201:
                logger.warning("github commit failed %s: %s", status, c.get("message"))
                return False
            status, r = _request("PATCH", _branch_url(branch), {"sha": c["sha"], "force": False})
            if status == 200:
                return True
            logger.info("github ref update retry %s: %s", status, r.get("message"))   # 别的提交抢先了 (Contents API 的上传/删除)
            time.sleep(1 + attempt)
    return False


def _blob(local_abs_path: str, offset: int, length: int) -> str | None:
    """上传文件的一段为 blob (base64 JSON 请求体先写进临时文件再流式发送, 内存占用恒定), 返回 blob sha。"""
    with tempfile.TemporaryFile(dir=settings.data_dir) as body, open(local_abs_path, "rb") as src:
        src.seek(offset)
        body.write(b'{"encoding": "base64", "content": "')
        left = length
        while left:
            chunk = src.read(min(left, 3 * 256 * 1024))   # 3 的倍数, 分块 base64 拼接后与整体编码一致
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
    """把 (端到端加密的) 文件切块放进仓库, 一次提交。返回 (github_path, github_sha), 失败返回 None。"""
    n = max(1, -(-int(size) // PIECE_BYTES))
    base = f"{_PIECES_PREFIX}{token}"
    entries = []
    for i in range(n):
        sha = _blob(local_abs_path, i * PIECE_BYTES, min(PIECE_BYTES, int(size) - i * PIECE_BYTES))
        if not sha:
            return None   # 已上传的 blob 没被任何提交引用, GitHub 会自行回收
        entries.append({"path": piece_path(base, i), "mode": "100644", "type": "blob", "sha": sha})
    if not _commit(entries, f"shareweb: add {base}", branch):
        return None
    return base, f"{_PIECES_SHA}{n}:{PIECE_BYTES}"


def piece_url(github_path: str, i: int) -> str | None:
    """第 i 块的短时效直链 (raw.githubusercontent.com, 允许跨域读取)。"""
    return temp_download_url(piece_path(github_path, i))


def _delete_pieces(github_path: str, branch: str | None = None) -> bool:
    # 已经不在了也算成功 (GitHub 对不存在的路径做删除会报 422)
    status, _ = _request("GET", f"{API}/repos/{settings.github_repo}/contents/{_quote_path(github_path)}?ref={urllib.parse.quote(branch or settings.github_branch)}")
    if status == 404:
        return True
    # 删掉整个目录: 把这个路径的树设为空
    return _commit([{"path": github_path, "mode": "040000", "type": "tree", "sha": None}], f"shareweb: remove {github_path}", branch)


def repo_size_bytes() -> int | None:
    status, repo = _request("GET", f"{API}/repos/{settings.github_repo}")
    return int(repo.get("size") or 0) * 1024 if status == 200 else None


def squash(keep, branch: str | None = None) -> int | None:
    """把分支换成一个新的根提交: 保留 ShareWeb 以外的文件, 以及 keep(key) 为真的镜像 (直接引用原 blob, 不重新上传)。
    返回保留下来的内容字节数; 失败返回 None。已删除分享的数据从此不可达, 由 GitHub 回收。"""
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
    """列出仓库里 ShareWeb 放的所有镜像: [{"key", "path", "sha"}]; key 是建镜像时用的
    token (多文件分享里单独镜像的文件是 "<token>-<序号>")。取不到 (网络/权限问题) 返回 None。"""
    repo = f"{API}/repos/{settings.github_repo}"
    out = []
    status, tree = _request("GET", f"{repo}/git/trees/{urllib.parse.quote(settings.github_branch)}?recursive=1")
    if status == 404 or (status == 409 and "empty" in str(tree.get("message", "")).lower()):
        tree = {"tree": []}   # 分支还没有内容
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
            # 只认 ShareWeb 自己建的草稿, 仓库主人手动发布的 Release 不碰
            if r.get("draft") and name.startswith("shareweb "):
                out.append({"key": name[len("shareweb "):], "path": f"{_RELEASE_PREFIX}{r['id']}:", "sha": ""})
        if len(rels) < 100:
            return out
        page += 1
