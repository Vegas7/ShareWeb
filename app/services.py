import hashlib
import json
import logging
import os
import secrets
import threading
from datetime import timedelta
from .config import settings
from .database import connect
from .security import utcnow, iso, random_token, is_blacklisted, check_cooldown, clear_failed_attempts, record_failed_attempt
from . import codes
from .storage import safe_delete
from . import bundles
from .crypto import new_key_b64
from . import github_mirror, app_settings

logger = logging.getLogger(__name__)

# 「文件」分享 (另一种是文本分享)
_FILE_WHERE = "type='file'"
# 仍然有效的分享: 未过期, 或已被管理员锁定。参数: 当前时间
_ALIVE_WHERE = "active=1 AND (expires_at IS NULL OR expires_at>? OR locked=1)"
# 删除分享时需要的列
_PURGE_COLS = "id, storage_path, size, github_path, github_sha, github_items, one_time"


def log_event(ip, action, result, share_id='-', detail='', user_agent='-', level=logging.INFO):
    try:
        logger.log(level, detail or action, extra={"ip": ip, "action": action, "share_id": share_id})
    except Exception:
        pass
    try:
        with connect() as conn:
            conn.execute(
                "INSERT INTO access_logs(share_id,ip,action,result,user_agent,detail,created_at) VALUES(?,?,?,?,?,?,?)",
                (None if share_id == '-' else share_id, ip, action, result, user_agent, detail, iso(utcnow()))
            )
    except Exception as e:
        logger.warning(f"Failed to log access event to database: {e}")

def lookup_taken(lookup) -> bool:
    """这个提取码查找号是否已被某个有效分享占用。"""
    with connect() as conn:
        return bool(conn.execute(f"SELECT 1 FROM shares WHERE code_lookup=? AND {_ALIVE_WHERE} LIMIT 1", (lookup, iso(utcnow()))).fetchone())

def generate_unique_code():
    """服务器生成提取码 (API 分享等不是端到端加密的分享用): 返回 (提取码, 查找号)。"""
    for _ in range(100):
        code = codes.random_code()
        value = codes.lookup(code)
        if not lookup_taken(value):
            return code, value
    raise RuntimeError("could not allocate a unique share code")

def _create_share(kind, original_name, mime_type, size, sha256, storage_name, storage_path, api_key_id=None, one_time=False, e2e=None):
    """e2e: 端到端加密分享的 {"meta", "lookup", "wrap"} (浏览器算好的); 否则由服务器生成提取码。"""
    now = utcnow(); exp = now + timedelta(days=settings.retention_days)
    token = random_token()
    if e2e:
        code, lookup, wrap, code_len = "", e2e.get("lookup"), e2e.get("wrap"), e2e.get("code_len")
        if lookup and lookup_taken(lookup):   # 上传期间被别人占用 (极少见): 这个分享只能用链接打开
            lookup = wrap = code_len = None
    else:
        (code, lookup), wrap = generate_unique_code(), None
        code_len = len(code)
    with connect() as conn:
        cur = conn.execute(
            "INSERT INTO shares(token,code,type,original_name,storage_name,storage_path,size,mime_type,sha256,enc_key,created_at,expires_at,api_key_id,one_time,"
            "e2e,e2e_meta,code_lookup,code_wrap,code_len,e2e_thumbs) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
            (token, code, kind, original_name, storage_name, storage_path, size, mime_type, sha256,
             None if e2e else new_key_b64(), iso(now), iso(exp), api_key_id, 1 if one_time else 0,
             1 if e2e else 0, e2e.get("meta") if e2e else None, lookup, wrap, code_len if lookup else None,
             e2e.get("thumbs") if e2e else None))
    return cur.lastrowid, token, code, iso(exp), bool(lookup)

def _via(api_key_id, one_time=False):
    return (f" API_KEY={api_key_id}" if api_key_id else "") + (" ONE_TIME=1" if one_time else "")

def _e2e_log(e2e, has_code):
    return (" E2E=1" + ("" if has_code else " NO_CODE=1")) if e2e else ""

def create_share_file(original_name, mime_type, size, sha256, storage_name, storage_path, ip, user_agent, api_key_id=None, one_time=False, e2e=None):
    """返回 (id, token, 提取码, 过期时间, 是否有提取码)。端到端加密分享的提取码为空 (只有发送方浏览器知道)。"""
    share_id, token, code, exp, has_code = _create_share("file", original_name, mime_type, size, sha256, storage_name, storage_path, api_key_id, one_time, e2e)
    name = "(encrypted)" if e2e else original_name
    log_event(ip, "UPLOAD", "SUCCESS", share_id, f"FILE={name} SIZE={size} SHA256={sha256} CODE={code or '-'}{_via(api_key_id, one_time)}{_e2e_log(e2e, has_code)}", user_agent)
    return share_id, token, code, exp, has_code

def set_bundle(share_id, entries_json):
    """记下多文件分享 (zip) 的文件清单, 分享页据此显示图库 / 文件列表。"""
    with connect() as conn:
        conn.execute("UPDATE shares SET bundle=? WHERE id=?", (entries_json, share_id))

def create_share_text(storage_name, storage_path, size, sha256, ip, user_agent, api_key_id=None, one_time=False, e2e=None):
    share_id, token, code, exp, has_code = _create_share("text", None if e2e else "text.txt", None if e2e else "text/plain; charset=utf-8",
                                                         size, sha256, storage_name, storage_path, api_key_id, one_time, e2e)
    log_event(ip, "UPLOAD_TEXT", "SUCCESS", share_id, f"SIZE={size} SHA256={sha256} CODE={code or '-'}{_via(api_key_id, one_time)}{_e2e_log(e2e, has_code)}", user_agent)
    return share_id, token, code, exp, has_code

def list_key_shares(api_key_id, limit=100, offset=0):
    """某个 API 密钥创建的、仍然有效的分享 (新的在前)。返回 (rows, 总数)。"""
    now = iso(utcnow())
    with connect() as conn:
        total = conn.execute(f"SELECT COUNT(*) c FROM shares WHERE api_key_id=? AND {_ALIVE_WHERE}", (api_key_id, now)).fetchone()["c"]
        rows = conn.execute(f"SELECT * FROM shares WHERE api_key_id=? AND {_ALIVE_WHERE} ORDER BY id DESC LIMIT ? OFFSET ?",
                            (api_key_id, now, limit, offset)).fetchall()
    return rows, total

def delete_key_share(token, api_key_id):
    """删除 API 密钥自己创建的分享 (文件或文本)。返回 'deleted' / 'not_found' / 'locked'。"""
    row = get_share_by_token(token)
    if not row or row["api_key_id"] != api_key_id:
        return "not_found"
    if row["locked"]:
        return "locked"
    with connect() as conn:
        return "deleted" if _purge(conn, row) else "locked"

def share_status(tokens):
    """首页「本地历史」用: 只读地查询一批分享是否还在。

    返回 ({token: "ok" | "expired" | "deleted"}, {仍有效的 token: 提取码})。
    不像 get_share_by_token 那样顺带停用/删除过期文件。
    """
    tokens = [t for t in dict.fromkeys(tokens) if t]
    if not tokens:
        return {}, {}
    now = iso(utcnow())
    marks = ",".join("?" * len(tokens))
    with connect() as conn:
        rows = conn.execute(f"SELECT token, code, active, expires_at, locked, one_time FROM shares WHERE token IN ({marks})", tokens).fetchall()
    found, code_map = {}, {}
    for r in rows:
        alive = r["active"] and (r["locked"] or not r["expires_at"] or r["expires_at"] > now)
        # 已被取走的一次性分享 (记录在稍后删除前短暂保留) 显示为「已删除」
        found[r["token"]] = "ok" if alive else ("deleted" if r["one_time"] and not r["active"] else "expired")
        if alive and r["code"]:   # 端到端加密分享服务器不知道提取码
            code_map[r["token"]] = r["code"]
    return {t: found.get(t, "deleted") for t in tokens}, code_map


def get_active_file_by_sha256(sha256):
    with connect() as conn:
        return conn.execute(
            f"SELECT * FROM shares WHERE {_FILE_WHERE} AND sha256=? AND one_time=0 AND e2e=0 AND {_ALIVE_WHERE} ORDER BY created_at DESC LIMIT 1",
            (sha256.lower(), iso(utcnow())),
        ).fetchone()


def _remove_stored(row):
    """删除分享的本地文件和 GitHub 镜像 (row 需含 storage_path/github_path/github_sha)。"""
    safe_delete(row["storage_path"])
    bundles.drop_cache(row["storage_path"])
    _github_cleanup(row)


def _purge(conn, row) -> bool:
    """删除一个未锁定的分享。

    先删数据库记录并再次确认未锁定, 成功后才删文件: 列表查出来之后、真正删除之前
    (GitHub 删除要走网络, 可能耗时几秒) 管理员刚锁定的文件不会被删。返回是否删除。
    """
    if conn.execute("DELETE FROM shares WHERE id=? AND locked=0", (row["id"],)).rowcount != 1:
        return False
    conn.commit()  # 逐个提交, 中途出错时已删的文件与数据库记录保持一致
    _remove_stored(row)
    return True


def _purge_rows(conn, rows):
    """依次删除 rows 中未锁定的分享, 返回 (删除数, 释放字节数)。"""
    removed = removed_bytes = 0
    for row in rows:
        if _purge(conn, row):
            removed += 1
            removed_bytes += int(row["size"] or 0)
    return removed, removed_bytes


def cleanup_old_files(days: int | None):
    """删除 N 天前上传的文件分享; days 为 None 时删除全部文件分享。锁定的文件保留。返回 (删除数, 释放字节数)。"""
    sql, args = f"SELECT {_PURGE_COLS} FROM shares WHERE {_FILE_WHERE} AND locked=0", ()
    if days is not None:
        sql, args = sql + " AND created_at<=?", (iso(utcnow() - timedelta(days=days)),)
    with connect() as conn:
        return _purge_rows(conn, conn.execute(sql, args).fetchall())


def list_files():
    """管理后台文件列表: 所有已保存的文件分享, 最新的在前。"""
    now = iso(utcnow())
    with connect() as conn:
        rows = conn.execute(
            f"SELECT id, token, code, original_name, size, mime_type, created_at, expires_at, download_count, active, github_path, locked, one_time, e2e "
            f"FROM shares WHERE {_FILE_WHERE} ORDER BY created_at DESC"
        ).fetchall()
    return [{
        # 端到端加密的文件: 服务器不知道文件名和提取码 (后台显示为「加密文件」)
        "id": r["id"], "token": r["token"], "code": r["code"] or None, "e2e": bool(r["e2e"]),
        "filename": None if r["e2e"] else (r["original_name"] or "download.bin"),
        "size": int(r["size"] or 0), "mime_type": r["mime_type"], "created_at": r["created_at"], "expires_at": r["expires_at"],
        "download_count": r["download_count"] or 0,
        "locked": bool(r["locked"]),
        "expired": not r["locked"] and ((not r["active"]) or bool(r["expires_at"] and r["expires_at"] <= now)),
        "github": bool(r["github_path"]),
        "one_time": bool(r["one_time"]),
    } for r in rows]


def delete_files(ids):
    """按 id 删除文件分享 (本地文件 + GitHub 镜像 + 数据库记录); 只处理文件分享, 不碰文本分享。

    已锁定的文件跳过。返回 (删除数, 释放字节数, 因锁定跳过数)。
    """
    ids = [int(i) for i in ids]
    if not ids:
        return 0, 0, 0
    marks = ",".join("?" * len(ids))
    with connect() as conn:
        rows = conn.execute(f"SELECT {_PURGE_COLS} FROM shares WHERE {_FILE_WHERE} AND id IN ({marks})", ids).fetchall()
        removed, removed_bytes = _purge_rows(conn, rows)
    return removed, removed_bytes, len(rows) - removed


_evict_lock = threading.Lock()


def evictable_files():
    """磁盘不足时可被自动删除的文件 (未锁定的文件分享, 最旧的在前)。文本分享和锁定的文件不在其中。"""
    with connect() as conn:
        return conn.execute(
            f"SELECT {_PURGE_COLS} FROM shares WHERE {_FILE_WHERE} AND locked=0 ORDER BY created_at ASC, id ASC"
        ).fetchall()


def evict_for_space(need_bytes: int, capacity_fn, ip="system") -> bool:
    """磁盘可用空间 (capacity_fn()) 不足 need_bytes 时, 从最旧的文件开始删, 直到够用。

    先估算: 把所有可删文件删光也不够时一个都不删, 直接返回 False, 免得白白删掉文件上传仍然失败。
    加锁, 避免多个同时进行的上传重复删除。
    """
    with _evict_lock:
        if capacity_fn() >= need_bytes:
            return True
        rows = evictable_files()
        if capacity_fn() + sum(int(r["size"] or 0) for r in rows) < need_bytes:
            log_event(ip, "AUTO_EVICT", "INSUFFICIENT", detail=f"NEED={need_bytes} EVICTABLE={len(rows)}", level=logging.WARNING)
            return False
        removed_bytes, ids = 0, []
        with connect() as conn:
            for row in rows:
                if capacity_fn() >= need_bytes:
                    break
                if _purge(conn, row):
                    removed_bytes += int(row["size"] or 0)
                    ids.append(row["id"])
        ok = capacity_fn() >= need_bytes
        log_event(ip, "AUTO_EVICT", "SUCCESS" if ok else "INSUFFICIENT",
                  detail=f"NEED={need_bytes} REMOVED={len(ids)} BYTES={removed_bytes} IDS={','.join(map(str, ids[:50]))}",
                  level=logging.INFO if ok else logging.WARNING)
        return ok


def set_files_locked(ids, locked: bool):
    """锁定/解锁文件分享。锁定时顺带恢复 active (已过期但尚未清理的文件也能救回来)。返回受影响数。"""
    ids = [int(i) for i in ids]
    if not ids:
        return 0
    marks = ",".join("?" * len(ids))
    with connect() as conn:
        if locked:
            cur = conn.execute(f"UPDATE shares SET locked=1, active=1 WHERE {_FILE_WHERE} AND id IN ({marks})", ids)
        else:
            cur = conn.execute(f"UPDATE shares SET locked=0 WHERE {_FILE_WHERE} AND id IN ({marks})", ids)
        return cur.rowcount


def get_share_by_token(token):
    """按链接 token 取有效分享; 已过期 (且未锁定) 的顺带停用并删除文件, 返回 None。

    记录先保留 (首页本地历史据此显示「已过期」而不是「已删除」), 由 cleanup_expired 稍后删除。
    """
    with connect() as conn:
        row = conn.execute("SELECT * FROM shares WHERE token=? AND active=1", (token,)).fetchone()
        if not row:
            return None
        if row["expires_at"] and row["expires_at"] <= iso(utcnow()) and not row["locked"]:
            conn.execute("UPDATE shares SET active=0 WHERE id=?", (row["id"],))
            try:
                _remove_stored(row)
            except Exception:
                logger.exception("failed to remove expired share %s", row["id"])
            return None
        return row


SPECIAL_CODE = codes.SPECIAL_CODE  # 使用说明页的入口, 不会分配给分享


class RedeemBlocked(Exception):
    """提取被拒: 冷却中 (cooldown_until 为结束时间) 或已被拉黑 (cooldown_until 为 None)。"""

    def __init__(self, cooldown_until=None):
        super().__init__(cooldown_until or "blacklisted")
        self.cooldown_until = cooldown_until


def redeem_code(lookup, ip, user_agent):
    """按提取码查找号 (见 codes.py) 查找分享。返回 (row, fail_count, blacklisted); 提取码错误时 row 为 None。"""
    blocked, until = check_cooldown(ip)
    if blocked:
        log_event(ip, "REDEEM", "COOLDOWN", detail=f"UNTIL={until}", user_agent=user_agent, level=logging.WARNING)
        raise RedeemBlocked(until)
    if is_blacklisted(ip):
        log_event(ip, "REDEEM", "BLACKLISTED", user_agent=user_agent, level=logging.WARNING)
        raise RedeemBlocked()
    with connect() as conn:
        row = conn.execute(f"SELECT * FROM shares WHERE code_lookup=? AND {_ALIVE_WHERE}", (lookup, iso(utcnow()))).fetchone()
    if not row:
        count, cooldown, blacklisted = record_failed_attempt(ip)
        detail = f"FAIL_COUNT={count}"
        if cooldown: detail += f" COOLDOWN_UNTIL={cooldown}"
        if blacklisted: detail += " BLACKLIST=TRUE"
        log_event(ip, "REDEEM", "FAIL", detail=detail, user_agent=user_agent, level=logging.WARNING)
        return None, count, blacklisted
    clear_failed_attempts(ip)
    log_event(ip, "REDEEM", "SUCCESS", row["id"], f"CODE={row['code'] or '(e2e)'}", user_agent)
    return row, 0, False


_mirror_locks: dict = {}
_mirror_locks_guard = threading.Lock()


def _mirror_lock(share_id) -> threading.Lock:
    with _mirror_locks_guard:
        return _mirror_locks.setdefault(share_id, threading.Lock())


def mirror_to_github(share_id) -> bool:
    """把文件上传到 GitHub 私仓并记录路径/sha。作为后台任务调用；返回是否成功。

    同一分享加锁: 上传后的后台镜像还没完成时用户点了「通过 GitHub 下载」, 会等它完成而不是再传一份。
    """
    if not github_mirror.enabled():
        return False
    with _mirror_lock(share_id):
        with connect() as conn:
            row = conn.execute("SELECT id, type, token, original_name, storage_path, github_path, one_time, e2e FROM shares WHERE id=?", (share_id,)).fetchone()
        if not row or row["type"] != "file":
            return False
        if row["github_path"]:
            return True
        abs_path = settings.data_dir / row["storage_path"]
        if not abs_path.is_file():
            return False
        size = abs_path.stat().st_size
        try:
            if row["e2e"] and github_mirror.pieces_fit(size) and _github_room(size):
                # 端到端加密分享 (只有密文, 一次性分享也一样): 切块放进仓库, 分享页能直接取回并解密, 不用手动解密
                result = github_mirror.mirror_pieces(row["token"], str(abs_path), size)
            else:
                # 未加密的旧分享: 一次性的只用草稿 Release (删掉就彻底没了, 不在仓库历史里留副本)
                # 端到端加密但太大 (或仓库已满) 的: Release, 文件名不透露原名
                name = "shareweb-encrypted.bin" if row["e2e"] else (row["original_name"] or "download.bin")
                # 端到端加密的一律放 Release: 仓库放不下了, 小文件也不能再往里放
                result = github_mirror.mirror(row["token"], name, str(abs_path), release_only=bool(row["one_time"] or row["e2e"]))
        except Exception:
            logger.exception("github mirror upload error")
            return False
        if not result:
            return False
        remote, sha = result
        if not remote.startswith("release:"):
            _add_github_hist(size)
        with connect() as conn:
            updated = conn.execute("UPDATE shares SET github_path=?, github_sha=? WHERE id=?", (remote, sha, share_id)).rowcount
        if not updated:
            # 上传期间分享已被清理, 删掉刚传上去的副本以免成为孤儿。
            github_mirror.delete(remote, sha)
            return False
        log_event("system", "GITHUB_MIRROR", "SUCCESS", share_id, f"PATH={remote}")
        return True


def _github_hist() -> int:
    """上次压缩以来仓库新增的内容 (第一次用时以 GitHub 报告的仓库大小为准)。"""
    v = app_settings.github_hist_bytes()
    if v is None:
        v = github_mirror.repo_size_bytes() or 0
        app_settings.set_github_hist_bytes(v)
    return v


def _add_github_hist(n: int):
    app_settings.set_github_hist_bytes(_github_hist() + int(n))


def _github_active_bytes() -> int:
    with connect() as conn:
        return int(conn.execute("SELECT COALESCE(SUM(size),0) FROM shares WHERE github_path LIKE 'parts/%' OR github_path LIKE 'files/%'").fetchone()[0])


def _github_room(size: int) -> bool:
    """仓库还能不能放下 size 字节: 历史太长就先压缩; 仍在用的内容太多 (压缩也省不下来) 就不放。"""
    if _github_hist() + size > github_mirror.SQUASH_AT:
        squash_github_history(force=True)
    return _github_active_bytes() + size <= github_mirror.ACTIVE_MAX


def _mirror_owner(tokens):
    def owned(key):
        if key in tokens:
            return True
        base, sep, idx = key.rpartition("-")   # 多文件分享里单独镜像的文件: <token>-<序号>
        return bool(sep) and idx.isdigit() and base in tokens
    return owned


def squash_github_history(force: bool = False) -> bool:
    """GitHub 镜像仓库的「轮换」: 上次压缩以来新增内容超过 SQUASH_AT 时, 把分支换成只含仍有效分享的新根提交。"""
    if not github_mirror.enabled() or (not force and _github_hist() <= github_mirror.SQUASH_AT):
        return False
    with connect() as conn:
        tokens = {r[0] for r in conn.execute("SELECT token FROM shares")}
    kept = github_mirror.squash(_mirror_owner(tokens))
    if kept is None:
        return False
    app_settings.set_github_hist_bytes(kept)
    log_event("system", "GITHUB_SQUASH", "SUCCESS", detail=f"KEPT_BYTES={kept}")
    return True


def get_github_download_url(share_id):
    """返回 {"url": 短时效直链, "filename": 下载后的实际文件名}；若尚未镜像则即时上传一次。"""
    if not github_mirror.enabled():
        return None
    query = "SELECT github_path, github_sha, original_name, e2e FROM shares WHERE id=?"
    with connect() as conn:
        row = conn.execute(query, (share_id,)).fetchone()
    if row and not row["github_path"]:
        if not mirror_to_github(share_id):
            return None
        with connect() as conn:
            row = conn.execute(query, (share_id,)).fetchone()
    if not row or not row["github_path"]:
        return None
    pieces = github_mirror.pieces_of(row["github_path"], row["github_sha"])
    try:
        # 切块的: 先给第一块的直链, 之后每块由网页取之前再要 (直链临时有效)
        url = github_mirror.piece_url(row["github_path"], 0) if pieces else github_mirror.temp_download_url(row["github_path"])
    except Exception:
        logger.exception("github temp url error")
        return None
    if not url:
        return None
    name = "shareweb-encrypted.bin" if row["e2e"] else row["original_name"]
    return {"url": url, "filename": github_mirror.download_filename(row["github_path"], row["github_sha"], name),
            "release": github_mirror._parse_release(row["github_path"]) is not None, "pieces": pieces[0] if pieces else 0}


def get_github_piece_url(row, i: int) -> str | None:
    """切块镜像的第 i 块的短时效直链。"""
    pieces = github_mirror.pieces_of(row["github_path"], row["github_sha"])
    if not github_mirror.enabled() or not pieces or not 0 <= i < pieces[0]:
        return None
    try:
        return github_mirror.piece_url(row["github_path"], i)
    except Exception:
        logger.exception("github piece url error")
        return None


def _github_items(row) -> dict:
    """多文件分享里已单独镜像到 GitHub 的文件 {"<序号>": [github_path, github_sha]}。"""
    try:
        data = json.loads(row["github_items"] or "{}")
    except (IndexError, KeyError, ValueError, TypeError):
        return {}
    return data if isinstance(data, dict) else {}


def _github_cleanup(row):
    """尽力从 GitHub 删除已镜像的文件 (整个分享的镜像, 以及多文件分享里单独镜像的文件)。"""
    if not github_mirror.enabled():
        return
    pairs = [(row["github_path"], row["github_sha"])] + [tuple(v) for v in _github_items(row).values()
                                                         if isinstance(v, list) and len(v) == 2]
    for gp, gs in pairs:
        if gp and gs:
            try:
                github_mirror.delete(gp, gs)
            except Exception:
                logger.warning("github cleanup delete failed for %s", gp)


def sweep_github_orphans() -> int:
    """删除 GitHub 上已经没有对应分享的镜像 (删除时 GitHub 出错, 或记录被直接从数据库删掉)。返回删除数。

    按 token 判断归属: 分享记录还在 (哪怕镜像正在上传、路径还没写回数据库) 就不动。
    """
    if not github_mirror.enabled():
        return 0
    entries = github_mirror.list_mirrored()
    if entries is None:
        return 0
    with connect() as conn:
        tokens = {r[0] for r in conn.execute("SELECT token FROM shares")}
    owned = _mirror_owner(tokens)
    orphans = [e for e in entries if not owned(e["key"])]
    # 防误删: 连错数据库 (比如本地测试时用了正式的 token) 会让几乎所有镜像看起来都没有主人
    if len(orphans) > 3 and len(orphans) * 2 > len(entries):
        logger.warning("github sweep skipped: %d of %d mirrored files have no share, check the database", len(orphans), len(entries))
        return 0
    removed = sum(1 for e in orphans if github_mirror.delete(e["path"], e["sha"]))
    if removed:
        log_event("system", "GITHUB_SWEEP", "SUCCESS", detail=f"REMOVED={removed}")
    return removed


def get_github_item_url(share_id, idx):
    """多文件分享里第 idx 个文件的 GitHub 短时效直链 {"url", "filename"}; 第一次请求时把这个文件单独传到 GitHub。

    整个 zip 的镜像 (mirror_to_github) 不能只取其中一个文件, 所以按需把单个文件取出来另外镜像,
    记在 shares.github_items 里, 删除分享时一起从 GitHub 删掉 (见 _github_cleanup)。
    """
    if not github_mirror.enabled():
        return None
    with _mirror_lock(("item", share_id)):
        with connect() as conn:
            row = conn.execute("SELECT * FROM shares WHERE id=? AND active=1", (share_id,)).fetchone()
        if not row or row["type"] != "file":
            return None
        zip_path = settings.data_dir / row["storage_path"]
        entry, info = bundles.entry_info(zip_path, row, idx)  # 不存在时抛 EntryNotFound
        items = _github_items(row)
        hit = items.get(str(idx))
        if not hit:
            if not github_mirror.fits(info.file_size):
                return None
            tmp = settings.data_dir / f".gh-{secrets.token_hex(8)}"
            try:
                with open(tmp, "wb") as out:
                    for chunk in bundles.iter_entry(zip_path, info, 1024 * 1024):
                        out.write(chunk)
                result = github_mirror.mirror(f"{row['token']}-{idx}", entry["name"], str(tmp))
            except Exception:
                logger.exception("github item mirror error")
                result = None
            finally:
                try:
                    os.unlink(tmp)
                except OSError:
                    pass
            if not result:
                return None
            hit = list(result)
            items[str(idx)] = hit
            with connect() as conn:
                updated = conn.execute("UPDATE shares SET github_items=? WHERE id=? AND active=1",
                                       (json.dumps(items), share_id)).rowcount
            if not updated:
                # 上传期间分享已被删除 / 过期, 删掉刚传上去的副本以免成为孤儿
                github_mirror.delete(*hit)
                return None
            log_event("system", "GITHUB_MIRROR", "SUCCESS", share_id, f"ITEM={idx} PATH={hit[0]}")
    try:
        url = github_mirror.temp_download_url(hit[0])
    except Exception:
        logger.exception("github temp url error")
        return None
    if not url:
        return None
    return {"url": url, "filename": github_mirror.download_filename(hit[0], hit[1], entry["name"])}


# ---- 一次性分享 ----
# 第一次下载 (或文字第一次被打开) 时先「认领」: 原子地停用记录, 同时来的第二个请求就拿不到了;
# 内容发完后由 purge_one_time 删除。若删除没执行到 (如下载中途断开), 认领时把过期时间提前到 1 小时后,
# 由 cleanup_expired 兜底删除。管理员锁定的分享不算一次性 (锁定即保留)。
# 一次性分享: 下载完整发完后, 同一浏览器 (凭认领时发的 cookie) 还能在这段时间内重新下载, 之后删除。
# 下载没发完 (断网 / 取消 / 被拦截) 则恢复成未认领, 有链接的人都能再下载。
ONCE_RETRY = timedelta(minutes=10)


def once_github_window(size) -> timedelta:
    """通过 GitHub 下载时服务器看不到下载是否完成, 拿到链接就算下载过。之后 GitHub 上的副本随分享一起删除,
    所以给大文件多留点时间, 免得慢速下载到一半被删: 至少 10 分钟, 按 1 MB/s 估算, 最多 2 小时。"""
    return min(max(ONCE_RETRY, timedelta(seconds=(size or 0) / 1_000_000)), timedelta(hours=2))


def is_one_time(row) -> bool:
    return bool(row["one_time"]) and not row["locked"]


def _hash_secret(secret: str) -> str:
    return hashlib.sha256(secret.encode()).hexdigest()


def claim_one_time(row) -> str | None:
    """认领一次性分享, 返回认领密钥 (存进认领者的 cookie); 已被别人认领时返回 None。"""
    secret = secrets.token_urlsafe(24)
    with connect() as conn:
        ok = conn.execute("UPDATE shares SET active=0, claim_hash=?, claim_done=0, claim_orig_expires=expires_at, expires_at=? "
                          "WHERE id=? AND active=1 AND one_time=1 AND locked=0",
                          (_hash_secret(secret), iso(utcnow() + ONCE_RETRY), row["id"])).rowcount == 1
    if ok:
        log_event("system", "ONE_TIME", "CLAIMED", row["id"])
    return secret if ok else None


def get_claimed_share(token, secret):
    """认领者 (cookie 里的密钥对得上) 在重试期内取回已认领的一次性分享。"""
    if not token or not secret:
        return None
    with connect() as conn:
        return conn.execute("SELECT * FROM shares WHERE token=? AND one_time=1 AND active=0 AND claim_hash=? AND expires_at>?",
                            (token, _hash_secret(secret), iso(utcnow()))).fetchone()



def finish_claim(share_id, claim_hash, outcome: str, window: timedelta = ONCE_RETRY):
    """一次下载结束。outcome: "complete" 一直发到了文件末尾 —— 第一次时开始计重试期;
    "cut" 中途断开 —— 还从没完整下载过就恢复成未认领; 其它 (只请求了文件的一段, 正常发完) 不改变状态。"""
    if outcome not in ("complete", "cut"):
        return
    # 日志在事务提交之后再写: 写日志要另开连接, 放在事务里会被自己的写锁卡住 5 秒
    with connect() as conn:
        if outcome == "complete":
            changed = conn.execute("UPDATE shares SET claim_done=1, expires_at=? WHERE id=? AND claim_hash=? AND claim_done=0 AND active=0",
                                   (iso(utcnow() + window), share_id, claim_hash)).rowcount
        else:
            changed = conn.execute("UPDATE shares SET active=1, expires_at=claim_orig_expires, claim_hash=NULL, claim_orig_expires=NULL "
                                   "WHERE id=? AND claim_hash=? AND claim_done=0 AND active=0", (share_id, claim_hash)).rowcount
    if changed:
        log_event("system", "ONE_TIME", "DOWNLOADED" if outcome == "complete" else "RESTORED", share_id,
                  "" if outcome == "complete" else "DOWNLOAD_NOT_FINISHED")


def purge_one_time(share_id):
    """删除已被取走的一次性分享 (记录、文件、缩略图缓存、GitHub 镜像)。"""
    with connect() as conn:
        row = conn.execute(f"SELECT {_PURGE_COLS} FROM shares WHERE id=? AND one_time=1 AND active=0", (share_id,)).fetchone()
        deleted = bool(row) and _purge(conn, row)
    if deleted:
        log_event("system", "ONE_TIME", "DELETED", detail=f"SHARE_ID={share_id}")   # 记录已删, 不能再引用 share_id


def sweep_one_time_claims(busy=()) -> int:
    """重试期已过的认领: 下载过的删除; 认领了却一直没下载完的 (比如下载被浏览器拦了) 恢复。正在传的跳过。"""
    with connect() as conn:
        rows = conn.execute("SELECT id, claim_hash, claim_done FROM shares WHERE one_time=1 AND active=0 AND claim_hash IS NOT NULL "
                            "AND expires_at<=?", (iso(utcnow()),)).fetchall()
    n = 0
    for r in rows:
        if r["id"] in busy:
            continue
        if r["claim_done"]:
            purge_one_time(r["id"])
        else:
            finish_claim(r["id"], r["claim_hash"], "cut")
        n += 1
    return n


def touch_download(share_id, ip, user_agent, encrypted=False):
    try:
        with connect() as conn:
            conn.execute("UPDATE shares SET download_count=download_count+1 WHERE id=?", (share_id,))
    except Exception as e:
        logger.warning(f"Failed to update download count: {e}")
    log_event(ip, "DOWNLOAD", "SUCCESS", share_id, "MODE=ENC" if encrypted else "", user_agent)

def cleanup_expired():
    """删除已过期且未锁定的分享, 以及过期的管理员会话和临时黑名单。返回删除的分享数。"""
    now = iso(utcnow())
    with connect() as conn:
        rows = conn.execute(f"SELECT {_PURGE_COLS} FROM shares WHERE expires_at IS NOT NULL AND expires_at<=? AND locked=0 "
                            "AND NOT (one_time=1 AND claim_hash IS NOT NULL)", (now,)).fetchall()
        removed, _ = _purge_rows(conn, rows)
        conn.execute("DELETE FROM admin_sessions WHERE expires_at<=?", (now,))
        conn.execute("DELETE FROM blacklist WHERE active=1 AND expires_at IS NOT NULL AND expires_at<=?", (now,))
    if removed:
        log_event("system", "CLEANUP", "SUCCESS", detail=f"REMOVED={removed}")
    return removed
