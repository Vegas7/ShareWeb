# ShareWeb

English | [简体中文](README.zh-CN.md)

A self-hosted file drop: drag in a file or paste some text to get a retrieve code and a share link; the recipient enters the code or opens the link to download. File and text shares made on the website are end-to-end encrypted, so the server can't read their contents.

## Features

- **File / text sharing**: files are encrypted and their SHA-256 computed in the browser before upload (end-to-end encrypted uploads never reuse a file already on the server).
- **One-time shares**: turn on "One-time" in the upload box, and the file is deleted after its first complete download, or the text after it is first opened (a download that breaks off midway restores the share; after a complete download, the same browser can download or open it again for 10 minutes, then it's deleted, and nobody else can open it). One-time shares never reuse existing files and have no online preview. They only go to GitHub when the recipient clicks "Download via GitHub" (getting the link counts as the download, the link goes only to that browser, and the GitHub copy is deleted with the share). Multi-file one-time shares can only be downloaded whole, and their gallery shows thumbnails only.
- **Multi-file uploads**: drag in or choose several files (up to 50 at a time). The browser packs them into an uncompressed zip (ZIP64 above 4 GB, see `web/static/js/e2e-zip.js`),
  makes image thumbnails locally (plus previews for HEIC/TIFF when the browser can decode them), then encrypts and uploads it resumably like a single file; one zip can't exceed the max file size.
  The file list (names, sizes, positions in the zip) is encrypted into the file details, and the thumbnails go into a separate encrypted bundle (`/api/share/{token}/thumbs`).
  The share page decrypts the list and shows a gallery and file list. Because the zip is uncompressed, each file is one contiguous range of the plaintext, so the service worker fetches and decrypts only that range:
  images can be viewed and files downloaded one at a time, or the whole zip downloaded.
  (Multi-file shares zipped by the server in earlier versions still display as before until they expire; the `/api/batch/*` endpoints remain for old pages.)
- **Resumable uploads**: files upload in chunks and retry automatically when the network drops. After an interruption, choosing the same file again continues where it stopped if the SHA-256 and size match (unfinished uploads are kept for 24 hours); once complete, the server checks the SHA-256 again.
- **End-to-end encryption**: files and text uploaded on the website are encrypted in the browser (AES-256-CBC + HMAC-SHA256 per 1 MiB record, see `web/static/js/e2e.js`) before upload.
  The content key only lives in the link after `#` (browsers never send that part to the server); the file name, type and plaintext SHA-256 are stored encrypted too.
  The browser creates the retrieve code; the server only stores a lookup id derived from it with Argon2id, plus a copy of the content key locked with the code. When retrieving, the browser computes the lookup id to find the share, then unlocks the key with the code.
  Downloads, online playback and encrypted text are all decrypted in the browser (the `/sw.js` service worker decrypts while downloading; without it, everything is decrypted in memory, up to about 1 GB).
  Every record carries its own HMAC, so any changed, reordered or missing data makes the download fail instead of saving a damaged file.
  Desktop Chrome / Edge always use "Save as", with the page writing the file itself rather than a browser download, so download managers such as IDM don't take over (they would request the file from the server again and only get ciphertext).
  Other browsers download through the service worker; if a download manager takes over (the download is stopped), the page says so and offers "Save here instead".
  A one-time share is deleted as soon as the recipient's browser has decrypted and verified it. Shares created through the API are not end-to-end encrypted (the API returns `e2e: false`).
- **Retrieve codes**: letters and digits (no I L O U; case-insensitive when typed, O counts as 0 and I/L as 1). The length is chosen in Admin: 4 / 6 / 8 characters (default 8; the shorter the code, the less it stops the server itself from working out the code).
  Old 4-digit codes keep working until they expire. Wrong codes trigger a cooldown, and repeated wrong codes block the IP automatically. Code `0000` opens the How-to page.
- **Encrypted downloads**: every share has its own AES-256 key, so you can download an encrypted `.dat`, or generate encrypted text on the page and copy it out,
  then restore the file and check its SHA-256 with the Windows script on the How-to page. Useful on networks with strict content inspection.
- **GitHub mirror (optional)**: files are synced to a private GitHub repo, and the share page offers short-lived GitHub download links.
  End-to-end encrypted files up to 1 GB are split into 39 MB pieces in the repo (the GitHub API takes at most about 40 MB per file); the share page fetches them one by one and decrypts them in one step.
  Larger files go to draft releases (up to 2 GB) and are decrypted by hand on the share page after downloading. Once the repo history grows by about 2 GB, it's squashed into a single commit holding only still-valid shares;
  once the content still in use exceeds 3 GB, new files go to releases.
- **Online preview**: images are shown directly; audio and video play online.
- **External API**: `/api/v1` offers endpoints to upload files (with resumable uploads), share text, look shares up by code or link, and list / delete the shares you created,
  authenticated with API keys. Keys are created and deleted in Admin, where the API tab also has the documentation.
  There's also a compact description for AI agents / LLMs (English Markdown), which can be copied or downloaded on the API tab; an agent with a key can fetch it itself from `/api/v1/llms.txt`.
- **Local history**: the home page lists the shares uploaded or received on this device, marking expired or deleted ones.
- **Admin** `/admin`:
  - Overview: totals, daily upload / download trends, storage by type, disk space, visitor countries
  - Files: sorting, bulk delete, locking (locked files don't expire and are never cleaned up)
  - Security: visitor IP list (with country and ISP), block / unblock
  - Advanced: max file size (1 GB / 2 GB / 4 GB / Unlimited), automatically deleting the oldest files when the disk runs short, code length (4 / 6 / 8)
  - API: create / delete API keys (with each key's call count, last use time and IP), plus the API documentation
  - Admin password: changed in Admin, which signs out other devices; 5 wrong attempts in a row from one IP lock it for 15 minutes, doubling each time (up to 24 hours)
- English / Chinese interface; theme follows the system (default) / light / dark, with a colour fade when switching; the home page layout can be set at the top right: auto / stack / side.

## Project layout

```
app/                  Backend (FastAPI)
  main.py             Routes
  api_v1.py           External API (/api/v1)
  apikeys.py          API keys
  llm_doc.py          API description for AI agents (/api/v1/llms.txt)
  shareops.py         Upload / share helpers shared by the website endpoints and the external API
  services.py         Creating, retrieving, deleting and cleaning up shares
  storage.py          Writing uploads to disk
  resumable.py        Resumable uploads (chunked upload sessions)
  batches.py          Multi-file uploads: stage files and zip them once all are in
  bundles.py          Browsing multi-file shares: file list, single files from the zip, image thumbnails (cached in data/thumbs)
  app_settings.py     Settings changeable in Admin (max file size, auto cleanup)
  database.py         SQLite schema
  crypto.py           Encrypted download container (AES-256-CBC)
  codes.py            Retrieve codes: alphabet, length setting, Argon2id lookup ids
  github_mirror.py    GitHub mirror
  geoip.py            Visitor IP location (local DB-IP Lite database)
web/                  Frontend (plain HTML / CSS / JS, no build step)
  static/js/prefs.js  Language / theme / layout switching and small helpers shared by all pages
  static/js/e2e.js    End-to-end encryption format and code derivation (shared by pages and the service worker)
  static/js/e2e-zip.js Multi-file shares: zip and thumbnails built in the browser
  static/js/e2e-dl.js Share page decryption: download / preview / one-time share destroy confirmation
  static/js/sha256.js Incremental SHA-256
  static/js/snap.js   "Turn to dust" animation when a one-time share is destroyed
  static/js/sw.js     Service worker (served as /sw.js): decrypts while downloading, and per Range for playback
  static/js/vendor/   Argon2id from hash-wasm 4.13.0 (MIT)
deploy/
  install.sh          Install / update script
  systemd/            Service and timers
  Caddyfile.example   Reverse proxy example
  update-geoip.sh     Monthly IP location database update
.env.example          Configuration example
```

## Deployment

Needs Debian 12/13 (adjust `deploy/install.sh` for other Linux distributions) and Python 3.11+.

```bash
git clone https://github.com/Vegas7/ShareWeb.git
cd ShareWeb
sudo bash deploy/install.sh
```

The script installs the code to `/opt/shareweb`, creates the `shareweb` system user and a virtual environment, and installs the systemd service (the app listens on `127.0.0.1:8000`).
The first run creates `/opt/shareweb/.env`; **set the admin password and domain** there, then restart:

```bash
sudo systemctl restart shareweb
```

Then set up the reverse proxy following `deploy/Caddyfile.example` (Caddy gets the HTTPS certificate automatically).

**Updating**: after `git pull`, run `sudo bash deploy/install.sh` again. `.env`, the database and stored files are never overwritten.

All runtime data lives under `/opt/shareweb`: `data/` (stored files), `database/share.db`, `logs/`, `geoip/`.

### GitHub mirror (optional)

When enabled, share pages get a "Download via GitHub" option, and files are fetched from GitHub instead (end-to-end encrypted files are still decrypted in the browser; GitHub only holds ciphertext).
Without it the option simply doesn't appear, and everything else works the same. The code doesn't create the repo for you; set it up yourself:

1. **Create a private repo** just for ShareWeb (not the ShareWeb code repo itself). Tick "Add a README file" when creating it, so the `main` branch exists.
   Best keep nothing else in it: the history squash (see "GitHub mirror" under Features) keeps files outside `files/` and `parts/`, but wipes the whole repo's commit history.
2. **Create a token**: your GitHub avatar → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
   - Repository access: **Only select repositories**, choosing only the repo from step 1;
   - Permissions → Repository permissions → **Contents: Read and write** (this covers files, commits and releases; Metadata is set to read-only automatically);
   - when it expires, generate a new one and replace it, or "Download via GitHub" stops working.
3. **Add it to the server configuration** `/opt/shareweb/.env`, then run `sudo systemctl restart shareweb`:

   ```bash
   SHAREWEB_GITHUB_TOKEN=github_pat_...
   SHAREWEB_GITHUB_REPO=your-username/repo-name
   SHAREWEB_GITHUB_BRANCH=main
   ```

4. **Check**: upload a file and open its share page; "Download via GitHub" should appear and download when clicked. The repo gets a `parts/` or `files/` directory (large files are in draft releases).
   If it doesn't appear, check the log: `journalctl -u shareweb -n 100 | grep -i github`.

Notes:

- Don't protect this branch with rules such as blocking force pushes: the history squash rewrites the branch.
- The token is only stored in the server's `.env` (mode 600) and never sent to browsers; share pages only get single-file links valid for a few minutes.
- `SHAREWEB_GITHUB_MAX_MB` (default 40): unencrypted files (e.g. uploaded through the API) up to this size go straight into the repo; larger ones go to releases.

### Admin login locked

5 wrong admin passwords in a row from one IP lock it temporarily (login and password change share this count). To unlock by hand without waiting:

```bash
sudo -u shareweb /opt/shareweb/venv/bin/python -c "import sqlite3; c = sqlite3.connect('/opt/shareweb/database/share.db'); c.execute('DELETE FROM admin_login_fails'); c.commit()"
```

### Forgot the admin password

Once the password has been changed under "Admin password" in Admin, `SHAREWEB_ADMIN_PASSWORD` in `.env` no longer applies. If you forget the new password, delete the one stored in the database to go back to the password in `.env` (no restart needed):

```bash
sudo -u shareweb /opt/shareweb/venv/bin/python -c "import sqlite3; c = sqlite3.connect('/opt/shareweb/database/share.db'); c.execute(\"DELETE FROM app_settings WHERE key='admin_password_hash'\"); c.commit()"
```

## Local development

```bash
python3 -m venv venv && venv/bin/pip install -r requirements.txt
mkdir -p data database logs
SHAREWEB_BASE_DIR=$PWD SHAREWEB_ADMIN_PASSWORD=dev venv/bin/uvicorn app.main:app --reload
```

Open http://localhost:8000; Admin is at http://localhost:8000/admin (password `dev`).
Frontend changes only need a reload, there's no build step; after changing JS / CSS, bump the matching `?v=` version in the HTML so browsers don't use a stale cache.

## Third-party resources

- IP location: [DB-IP Lite](https://db-ip.com) (CC BY 4.0), downloaded at deployment, not distributed with the repo
- Code digit font: [Tilt Neon](https://fonts.google.com/specimen/Tilt+Neon) (SIL Open Font License 1.1), subset to the characters codes use
- UI font: the system San Francisco on Apple devices, [Inter](https://github.com/rsms/inter) elsewhere (SIL Open Font License 1.1, license in web/static/fonts/Inter-OFL.txt)
- Argon2id: [hash-wasm](https://github.com/Daninet/hash-wasm) (MIT, license in web/static/js/vendor/hash-wasm.LICENSE)
- GitHub icon: [Octicons](https://github.com/primer/octicons) (MIT)
- Icons for one-time shares and the How-to page: [Lucide](https://lucide.dev) (ISC)
