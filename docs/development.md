# Development

[README](../README.md) | [How it works](how-it-works.md) | [GitHub mirror](github-mirror.md) | [Development](development.md) | [简体中文](development.zh-CN.md)

## Run it locally

```bash
python3 -m venv venv && venv/bin/pip install -r requirements.txt
mkdir -p data database logs
SHAREWEB_BASE_DIR=$PWD SHAREWEB_ADMIN_PASSWORD=dev venv/bin/uvicorn app.main:app --reload
```

Open http://localhost:8000; Admin is at http://localhost:8000/admin (password `dev`).
Frontend changes only need a reload, there's no build step; after changing JS / CSS, bump the matching `?v=` version in the HTML so browsers don't use a stale cache.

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
  static/js/prefs.js  Language / theme switching and small helpers shared by all pages
  static/js/e2e.js    End-to-end encryption format and code derivation (shared by pages and the service worker)
  static/js/e2e-zip.js Multi-file shares: zip and thumbnails built in the browser
  static/js/e2e-dl.js Share page decryption: download / preview / one-time share destroy confirmation
  static/js/sha256.js Incremental SHA-256
  static/js/qr.js     QR code on the download page, drawn in the browser
  static/js/snap.js   "Turn to dust" animation when a one-time share is destroyed
  static/js/sw.js     Service worker (served as /sw.js): decrypts while downloading, and per Range for playback
  static/js/vendor/   Argon2id from hash-wasm 4.13.0 (MIT)
deploy/
  install.sh          Install / update script
  systemd/            Service and timers
  Caddyfile.example   Reverse proxy example
  update-geoip.sh     Monthly IP location database update
docs/                 Documentation and the README images
.env.example          Configuration example
LICENSE               GNU Affero General Public License v3.0
THIRD-PARTY-NOTICES.md  Licenses of the bundled fonts, icons and library
```

## Third-party resources

The full license texts are in [THIRD-PARTY-NOTICES.md](../THIRD-PARTY-NOTICES.md).

- IP location: [DB-IP Lite](https://db-ip.com) (CC BY 4.0), downloaded at deployment, not distributed with the repo
- Code digit font: [Tilt Neon](https://fonts.google.com/specimen/Tilt+Neon) (SIL Open Font License 1.1), subset to the characters codes use
- UI font: the system San Francisco on Apple devices, [Inter](https://github.com/rsms/inter) elsewhere (SIL Open Font License 1.1, license in web/static/fonts/Inter-OFL.txt)
- Argon2id: [hash-wasm](https://github.com/Daninet/hash-wasm) (MIT, license in web/static/js/vendor/hash-wasm.LICENSE)
- GitHub icon: [Octicons](https://github.com/primer/octicons) (MIT)
- Icons for one-time shares and the How-to page: [Lucide](https://lucide.dev) (ISC)
