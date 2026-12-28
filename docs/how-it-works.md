# How ShareWeb works

[README](../README.md) | [How it works](how-it-works.md) | [GitHub mirror](github-mirror.md) | [Development](development.md) | [简体中文](how-it-works.zh-CN.md)

## Encryption

- Files and text uploaded on the website are encrypted in the browser (AES-256-CBC + HMAC-SHA256 per 1 MiB record, see `web/static/js/e2e.js`) before upload.
- The content key only lives in the link after `#` (browsers never send that part to the server); the file name, type and plaintext SHA-256 are stored encrypted too.
- The browser creates the retrieve code; the server only stores a lookup id derived from it with Argon2id, plus a copy of the content key locked with the code. When retrieving, the browser computes the lookup id to find the share, then unlocks the key with the code.
- Downloads, online playback and encrypted text are all decrypted in the browser (the `/sw.js` service worker decrypts while downloading; without it, everything is decrypted in memory, up to about 1 GB).
- Every record carries its own HMAC, so any changed, reordered or missing data makes the download fail instead of saving a damaged file.
- Desktop Chrome / Edge always use "Save as", with the page writing the file itself rather than a browser download, so download managers such as IDM don't take over (they would request the file from the server again and only get ciphertext).
- Other browsers download through the service worker; if a download manager takes over (the download is stopped), the page says so and offers "Save here instead".
- A one-time share is deleted as soon as the recipient's browser has decrypted and verified it. Shares created through the API are not end-to-end encrypted (the API returns `e2e: false`).

Uploads made on the website never reuse a file already on the server.

## Retrieve codes

Letters and digits (no I L O U; case-insensitive when typed, O counts as 0 and I/L as 1). The length is chosen in Admin: 4 / 6 / 8 characters (default 8; the shorter the code, the less it stops the server itself from working out the code).
Old 4-digit codes keep working until they expire. Wrong codes trigger a cooldown, and repeated wrong codes block the IP automatically. Code `0000` opens the How-to page.

## One-time shares

Turn on "One-time" in the upload box before sharing.

- A file is deleted after its first complete download, a text after it is first opened. A download that breaks off midway restores the share.
- After a complete download, the same browser can download or open it again for 10 minutes; then it's deleted. Nobody else can open it.
- One-time shares never reuse existing files and have no online preview.
- They only go to GitHub when the recipient clicks "Download via GitHub". Getting the link counts as the download, the link goes only to that browser, and the GitHub copy is deleted with the share.
- With several files, the share can only be downloaded whole, and the gallery shows thumbnails only.

## Uploads

### Interrupted uploads

Files upload in chunks and retry automatically when the network drops. After an interruption, choosing the same file again continues where it stopped if the SHA-256 and size match (unfinished uploads are kept for 24 hours); once complete, the server checks the SHA-256 again.

For a single picture, the sender's browser also puts its dimensions and a 24-pixel preview (under 2 KB) into the encrypted file details. The share page shows it blurred while the picture is loading; the server can't see it. One-time shares don't include it.

On wide screens the share page also shows a QR code of its own address, for opening the share on a phone. The address holds the key, so the browser draws the code itself (`web/static/js/qr.js`) and sends it nowhere.

### Several files at once

Drag in or choose up to 50 files at a time.

- The browser packs them into an uncompressed zip (ZIP64 above 4 GB, see `web/static/js/e2e-zip.js`), then encrypts and uploads it resumably like a single file. One zip can't exceed the max file size.
- Image thumbnails are made in the browser, plus previews for HEIC/TIFF when it can decode them.
- The file list (names, sizes, positions in the zip) is encrypted into the file details, and the thumbnails go into a separate encrypted bundle (`/api/share/{token}/thumbs`).
- The share page decrypts the list and shows a gallery and file list. View images and download files one at a time, or download the whole zip. Because the zip is uncompressed, each file is one contiguous range of the plaintext, so the service worker fetches and decrypts only that range.
- Multi-file shares zipped by the server in earlier versions still display as before until they expire; the `/api/batch/*` endpoints remain for old pages.

## Opening a share

- **Preview**: Images are shown directly; audio and video play online.
- **Encrypted downloads**: Every share has its own AES-256 key, so you can download an encrypted `.dat`, or generate encrypted text on the page and copy it out,
  then restore the file and check its SHA-256 with the Windows script on the How-to page. Useful on networks with strict content inspection.
- **Download via GitHub** (optional): see [GitHub mirror](github-mirror.md).

## API

`/api/v1` offers endpoints to upload files (with resumable uploads), share text, look shares up by code or link, and list / delete the shares you created,
authenticated with API keys. Keys are created and deleted in Admin, where the API tab also has the documentation.
There's also a compact description for AI agents / LLMs (English Markdown), which can be copied or downloaded on the API tab; an agent with a key can fetch it itself from `/api/v1/llms.txt`.

## Admin

The admin panel is at `/admin`.

- Overview: totals, daily upload / download trends, storage by type, disk space, visitor countries
- Files: sorting, bulk delete, locking (locked files don't expire and are never cleaned up)
- Security: visitor IP list (with country and ISP), block / unblock
- Advanced: max file size (1 GB / 2 GB / 4 GB / Unlimited), automatically deleting the oldest files when the disk runs short, code length (4 / 6 / 8)
- API: create / delete API keys (with each key's call count, last use time and IP), plus the API documentation
- Admin password: changed in Admin, which signs out other devices; 5 wrong attempts in a row from one IP lock it for 15 minutes, doubling each time (up to 24 hours)

## Home page

- **History**: The home page lists the shares uploaded or received on this device, marking expired or deleted ones. On wide windows it also shows until when each share is available, how often it was downloaded, and a small preview of pictures. The list and the previews are kept only in this browser.
- **Language and theme**: English / Chinese interface; theme follows the system (default) / light / dark, with a colour fade when switching. The pages adapt to phones, small windows and wide screens by themselves.
