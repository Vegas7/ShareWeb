"""API description for AI agents / LLMs (English Markdown, compact, ready to paste into a prompt).

Can be copied / downloaded from the API tab in Admin; an agent holding a key can also fetch it itself: GET /api/v1/llms.txt.
Keep it in sync when the API changes (the human-facing description is in web/admin.html).
"""
from . import codes
from .config import settings
from .resumable import MAX_CHUNK_BYTES, RESUME_HOURS


def _size(n: int | None) -> str:
    if n is None:
        return "no limit"
    for unit, step in (("GB", 1024 ** 3), ("MB", 1024 ** 2), ("KB", 1024)):
        if n >= step:
            v = n / step
            return f"{v:.0f} {unit}" if v == int(v) else f"{v:.1f} {unit}"
    return f"{n} bytes"


_DOC = """# ShareWeb API

ShareWeb is a self-hosted file and text sharing service. Every share gets a share code ({code_len} letters and digits on this server; older codes may be 4 to 8 characters) and a link token; anyone with either can open it. Shares expire {days} days after creation unless an admin locks them.

- Base URL: `{base}/api/v1`
- Auth: send `Authorization: Bearer <API_KEY>` on every `/api/v1` request (`X-API-Key: <API_KEY>` also works). Missing or invalid key -> 401.
- Bodies are JSON unless noted. Errors are `{"detail": "<message>"}` with an HTTP status code.
- Limits on this server: file {max_file}, text {max_text}, upload chunk {max_chunk}.
- Downloading a file needs no key: `GET <share.download_url>` (`{base}/download/<token>`).

## Share object

Returned by every endpoint that returns a share.

```json
{
  "token": "string, ID in the share link",
  "code": "string, 4 to 8 letters/digits; null for end-to-end encrypted shares (the server never knows their code)",
  "type": "file | text",
  "e2e": false,
  "filename": "string", "size": 0, "sha256": "hex", "mime_type": "string",
  "created_at": "ISO 8601 UTC", "expires_at": "ISO 8601 UTC, null while locked",
  "locked": false, "download_count": 0, "one_time": false,
  "url": "share page for humans",
  "download_url": "direct file download, null for text shares",
  "owned": true,
  "text": "only for text shares, only from GET /shares/{token} and GET /codes/{code}"
}
```

`e2e` is true for shares made in the website, which are end-to-end encrypted: the browser encrypted them and the server cannot read them, so `filename`, `sha256`, `mime_type` and `text` are null and `download_url` returns ciphertext. Open those in a browser with their full link or code. Shares created through this API are not end-to-end encrypted (`e2e: false`): the server can read them. Tell users this if they ask about privacy.

`owned` is true when the share was created with the current key. Only owned shares are listed by `GET /shares` and can be deleted.

## One-time shares

Pass `one_time` when creating a share (`"one_time": true` in the JSON body of POST /texts and POST /uploads, `?one_time=true` on POST /files and on the PUT /uploads request that sends the last chunk). The first download from `download_url` claims a one-time file share: everyone else then gets 404. If that download is cut off before the whole file is sent, the share is restored. After a complete download, the same client (it gets a cookie) may download again for 10 minutes, then the share is deleted. A one-time text share is claimed as soon as its text is returned (by GET /shares/{token}, GET /codes/{code} or the share page) and deleted 10 minutes later; API clients without cookies should read it only once. One-time uploads never reuse an existing file with the same SHA-256.

## Endpoints

### GET /info
-> `{"max_upload_bytes": int|null, "max_text_bytes": int, "retention_days": int, "max_chunk_bytes": int, "key": {"id": int, "name": str}}`

### POST /files
Upload a whole file in one request. Body: `multipart/form-data` with the file in field `file`.
-> 201 Share. Use the resumable upload below for large files or unreliable networks.

### POST /texts
Body: `{"text": "<non-empty string>", "one_time": false}` -> 201 Share (type `text`).

### POST /uploads  (resumable upload, step 1)
Body: `{"sha256": "<hex of the whole file>", "size": <bytes>, "filename": "<name>", "content_type": "<optional>", "upload_id": "<optional, to resume>", "one_time": false}`
- `{"exists": true, "share": Share}`: the server already has a file with this SHA-256. Done; the share may not be owned by you.
- `{"exists": false, "upload_id": "<id>", "offset": <bytes already received>, "max_chunk": <bytes>}`: continue with step 2 from `offset`.

### PUT /uploads/{upload_id}?offset=N  (resumable upload, step 2)
Body: raw bytes `file[N : N + chunk]` with chunk <= `max_chunk` (8 MB is a good size). N must equal the server's current offset.
- `{"done": false, "offset": <new offset>}`: send the next chunk from the new offset.
- `{"done": true, "share": Share}`: all bytes received and the SHA-256 verified.
- 409 `{"detail": "offset mismatch", "offset": <correct offset>}`: continue from the returned offset.
- 422 checksum mismatch: the data didn't match `sha256`; the upload is discarded, start over with a new POST /uploads.
To resume after an interruption, POST /uploads again with the same body plus `"upload_id"`; the reply has the offset to continue from. Unfinished uploads are kept {resume_hours} hours and can only be continued with the key that started them.

### GET /shares?limit=100&offset=0
Shares created with this key that are still valid, newest first. `limit` 1-1000.
-> `{"total": int, "limit": int, "offset": int, "items": [Share]}`

### GET /shares/{token}
-> Share (text shares include `text`). 404 if not found or expired.

### DELETE /shares/{token}
-> 204. 404 if not found, expired or not owned by this key. 409 if locked by the admin.

### GET /codes/{code}
Find a share by its code (4 to 8 letters and digits, any case; spaces and dashes are ignored, O reads as 0 and I/L as 1). -> Share (text shares include `text`).
Not a valid code -> 422. An end-to-end encrypted share -> 409 `{"detail": "end-to-end encrypted share: open it in a browser with its link or code"}`; give the user the code back and tell them to enter it on the website.
Wrong code -> 404 `{"detail": "invalid code", "fail_count": n}`. Repeated wrong codes from one IP -> 429 `{"cooldown_until": "<ISO time>"}`, then the IP is blacklisted (403 on every request).

## Status codes

200/201/204 success; 400 malformed request; 401 bad or missing key; 403 IP blacklisted; 404 not found / expired / not owned / wrong code; 409 offset mismatch, locked share, or end-to-end encrypted share; 413 file, text or chunk too large; 422 invalid parameters or checksum mismatch; 429 too many wrong codes; 507 server disk full.

## Recipes

Upload a file (small):
```
curl -H "Authorization: Bearer $KEY" -F "file=@report.pdf" {base}/api/v1/files
```

Upload a file (large, resumable):
1. Compute the SHA-256 and size of the file.
2. POST /uploads. If `exists` is true, use the returned share.
3. Loop: PUT /uploads/{upload_id}?offset=<offset> with the next chunk; on 409 jump to the returned offset; stop when `done` is true.

Share text:
```
curl -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" -d '{"text": "hello"}' {base}/api/v1/texts
```

Get something a person shared with a code:
```
curl -H "Authorization: Bearer $KEY" {base}/api/v1/codes/K7M2QX9D
curl -OJ "<download_url from the reply>"
```

## Rules for agents

- Never guess or brute-force share codes. Use only codes a person gave you; a few wrong codes put the IP on cooldown and then on the blacklist.
- Keep the API key secret. Don't put it in share contents, filenames or URLs, and don't show it to users.
- After creating a share, give the user its `code` and `url`.
- Only delete shares you created (`owned: true`) and only when asked.
- On network errors during a resumable upload, POST /uploads again with `upload_id` and continue from the returned offset instead of starting over.
"""


def render() -> str:
    values = {
        "base": settings.public_base_url, "days": str(settings.retention_days),
        "max_file": _size(settings.max_upload_bytes), "max_text": _size(settings.max_text_bytes),
        "max_chunk": _size(MAX_CHUNK_BYTES), "resume_hours": str(RESUME_HOURS), "code_len": str(codes.length()),
    }
    doc = _DOC
    for k, v in values.items():
        doc = doc.replace("{" + k + "}", v)
    return doc
