"""网页接口 (main.py) 与外部 API (api_v1.py) 共用的上传 / 分享辅助函数。"""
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
    """磁盘放不下 need 字节时 (开启「自动清理」则先删最旧的文件腾空间) 返回 507。"""
    if need > app_settings.upload_capacity_bytes():
        if not (settings.auto_evict and await run_in_threadpool(evict_for_space, need, app_settings.upload_capacity_bytes, ip)):
            raise HTTPException(507, "not enough disk space on server")


def disk_full_handler(ip: str):
    return (lambda need: evict_for_space(need, app_settings.upload_capacity_bytes, ip)) if settings.auto_evict else None


def create_file_share(request, background, filename, content_type, size, sha, stored_name, rel_path, ip,
                      api_key_id=None, one_time=False, e2e=None) -> dict:
    """e2e: 端到端加密上传的 {"meta", "lookup", "wrap"}; 这时文件是密文, 文件名和类型服务器不知道。"""
    if e2e:
        filename, mime = None, "application/octet-stream"
    else:
        # 浏览器对 .mov 等常报空/通用 MIME，按扩展名补正，保证前端能识别为视频。
        mime = content_type or ""
        if not mime or mime == "application/octet-stream":
            guessed, _ = mimetypes.guess_type(filename or "")
            mime = guessed or "application/octet-stream"
        filename = filename or "download.bin"
    share_id, token, code, expires_at, has_code = create_share_file(
        filename, mime, size, sha, stored_name, rel_path, ip, request.headers.get("user-agent", "-"), api_key_id, one_time, e2e)
    # 一次性分享不镜像到 GitHub (GitHub 直链可以反复下载, 做不到「下载一次就删」)
    if github_mirror.enabled() and github_mirror.fits(size) and not one_time:
        # 后台镜像到 GitHub 私仓，不阻塞上传响应。
        background.add_task(mirror_to_github, share_id)
    # code_ok: 端到端加密分享的提取码是否可用 (上传期间被别人占用时为 False, 只能用链接)
    return {"ok": True, "id": share_id, "token": token, "code": code or None, "filename": filename, "size": size, "sha256": sha,
            "expires_at": expires_at, "url": share_url(token), "one_time": bool(one_time), "e2e": bool(e2e), "code_ok": has_code}


# ---- 一次性分享 ----
# 第一次下载 (或网页上点下载前调用的 /claim) 认领分享, 并给这个浏览器发一个只有它知道的 cookie。
# 下载完整发完后, 带这个 cookie 的浏览器还能在 ONCE_RETRY 内重新下载 (下载被浏览器 / 杀毒软件拦截时能补救),
# 别人一律 404; 下载没发完则恢复成未认领。到期由 services.sweep_one_time_claims 删除。
ONCE_COOKIE = "sw_once_"
_busy: dict[int, int] = {}   # 正在传的一次性分享 id -> 并发数; 传输中不删除


def busy_ids() -> set[int]:
    return {k for k, v in _busy.items() if v > 0}


@contextmanager
def busy(share_id: int):
    """标记分享正在使用 (比如正在传到 GitHub), 期间不会被到期清理删除或恢复。"""
    _busy[share_id] = _busy.get(share_id, 0) + 1
    try:
        yield
    finally:
        _busy[share_id] -= 1
        if not _busy[share_id]:
            _busy.pop(share_id, None)


def find_share(token: str, request=None):
    """按 token 取分享。已被认领的一次性分享只对认领者 (cookie 对得上) 可见。返回 (row, 认领者的 claim_hash 或 None)。"""
    row = get_share_by_token(token)
    if row or request is None:
        return row, None
    secret = request.cookies.get(ONCE_COOKIE + token)
    row = get_claimed_share(token, secret)
    return (row, _hash_secret(secret)) if row else (None, None)


def claim(row, owner_hash):
    """一次性分享: 认领者沿用原认领; 否则新认领 (已被别人认领时 404)。返回 (claim_hash, 新发的密钥或 None)。"""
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
    """让 OnceWatchMiddleware 盯住这次下载, 结束后判断有没有完整发完。"""
    slot = request.scope.get("sw_once")
    if slot is not None:
        slot.update(share_id=share_id, claim_hash=claim_hash)


class OnceWatchMiddleware:
    """最外层的 ASGI 中间件: 判断一次性分享的下载有没有完整发给客户端。

    必须在所有 BaseHTTPMiddleware 外面: 那种中间件在客户端断开后会悄悄吞掉后续数据, 也不监听断开,
    里面的下载响应会以为自己发完了。uvicorn 在断开后同样静默丢数据, 所以这里自己监听 http.disconnect:
    它在最后一块数据发出之前到达, 就是没发完。
    (数据进了操作系统的发送缓冲区就算发出; 很小的文件可能「发完」了对方却没收到 —— 由重试期兜底。)
    """

    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http" or not scope["path"].startswith("/download/"):
            return await self.app(scope, receive, send)
        track = scope["sw_once"] = {}
        st = {"status": 0, "length": None, "range_to_end": True, "sent": 0, "done": False, "gone": False, "started": False}

        async def watch_disconnect():
            # 响应开始后才监听, 不会抢走请求体; uvicorn 断开后每次 receive 都返回 http.disconnect, 不影响别的监听者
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
                if "content-range" in h:   # 断点续传: 只有一直传到文件末尾才算下载完成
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
                await asyncio.sleep(0)   # 让已经到达的断开消息先被处理
                st["watcher"].cancel()
            if track and st["started"]:
                sid = track["share_id"]
                _busy[sid] -= 1
                if not _busy[sid]:
                    _busy.pop(sid, None)
                ok = st["done"] and not st["gone"] and st["status"] in (200, 206) and (st["length"] is None or st["sent"] == st["length"])
                if not ok:
                    # 中途断开 / 出错。同一分享还有别的传输在进行 (下载工具分段并发) 时交给它们决定
                    outcome = "cut" if not _busy.get(sid) else ""
                else:
                    outcome = "complete" if st["range_to_end"] else ""   # 只要了中间一段: 不算完成也不算失败
                await run_in_threadpool(finish_claim, sid, track["claim_hash"], outcome)


def read_text_once(row, owner_hash=None) -> tuple[str, str | None]:
    """读出文字分享的正文。一次性分享读出即认领 (算作已查看), 同一浏览器在重试期内还能再打开。
    返回 (正文, 新发的认领密钥或 None)。已被别人认领时 404。"""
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
    """端到端加密的一次性分享: 收件人浏览器已拿到并校验了完整文件 (或文字), 立即删除, 不再等重试期。
    只有认领者 (cookie) 能确认。返回是否删除。"""
    if not is_one_time(row) or not owner_hash or row["claim_hash"] != owner_hash:
        return False
    purge_one_time(row["id"])
    return True


def resolve_share_path(row) -> Path:
    """校验 storage_path 落在 data 目录内并存在, 返回绝对路径。"""
    abs_path = (settings.data_dir / Path(row["storage_path"])).resolve()
    root = settings.data_dir.resolve()
    if root not in abs_path.parents or not abs_path.is_file():
        raise HTTPException(404, "file missing")
    return abs_path
