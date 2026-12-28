<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/banner-dark.png"><img alt="ShareWeb. Drop in a file. Pass on the code. End-to-end encrypted file sharing for your own server" src="docs/images/banner-light.png" width="100%"></picture></p>

<p align="center">
  <a href="#install">Install</a> &nbsp;&nbsp; <a href="#how-it-works">How it works</a> &nbsp;&nbsp; <a href="docs/how-it-works.md#api">API</a> &nbsp;&nbsp; <a href="#documentation">Docs</a> &nbsp;&nbsp; <a href="README.zh-CN.md">中文</a>
</p>

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/screenshot-dark.png"><img alt="The ShareWeb home page: a new one-time share with its code and a Copy link button, above the list of earlier shares" src="docs/images/screenshot-light.png" width="100%"></picture>

## How it works

<table>
  <tr>
    <td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/step-1-dark.png"><img alt="The upload area: drop files here, or choose them" src="docs/images/step-1-light.png" width="100%"></picture><br><b>1. Drop a file</b><br>Your browser encrypts it before anything is uploaded. Text works too.</td>
    <td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/step-2-dark.png"><img alt="A retrieve code, KNND 07YN" src="docs/images/step-2-light.png" width="100%"></picture><br><b>2. Pass on the code</b><br>Read it out, type it in a chat, or send the link instead.</td>
    <td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/step-3-dark.png"><img alt="The file on a coloured band, with a Download button" src="docs/images/step-3-light.png" width="100%"></picture><br><b>3. They download it</b><br>Their browser decrypts it. No account, no app.</td>
  </tr>
</table>

What they see:

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/download-dark.png"><img alt="The download page of a picture: the picture and a Download button on a band in its colours, and below it a QR code, the details and the encryption note" src="docs/images/download-light.png" width="100%"></picture>

### Who can read your files

<img alt="What you see: the file name, the contents, the code, and the key in the link after #. What the server sees: an encrypted name, encrypted contents, a lookup id made from the code, a copy of the key locked with the code, and the size and time" src="docs/images/privacy.png" width="100%">

You, and anyone you give the link or code to. The server also logs IP addresses, and files uploaded through the API are not end-to-end encrypted. [How the encryption works](docs/how-it-works.md#encryption)

## Features

<table>
  <tr>
    <td width="440" valign="top"><b>One-time shares</b><br>The file is deleted after its first complete download, and the page turns to dust.</td>
    <td width="440" valign="top"><b>Resumable uploads</b><br>Pick the same file again and it carries on from where it stopped.</td>
  </tr>
  <tr>
    <td width="440" valign="top"><b>Up to 50 files at once</b><br>Photos open in a gallery. Download one file or all of them.</td>
    <td width="440" valign="top"><b>Download via GitHub</b><br>For networks that allow GitHub but block your site.</td>
  </tr>
  <tr>
    <td width="440" valign="top"><b>Plays in the page</b><br>Pictures, video and audio open without downloading.</td>
    <td width="440" valign="top"><b>API and admin panel</b><br>API keys, storage, visitors and limits in one place.</td>
  </tr>
  <tr>
    <td width="440" valign="top"><b>Continue on your phone</b><br>On a PC, the download page shows a QR code to scan.</td>
    <td width="440" valign="top"><b>Light and dark, English and Chinese</b><br>On phones, tablets and wide screens.</td>
  </tr>
</table>

## Install

You need a Debian 12 or 13 server with Python 3.11 or later, and a domain name.

```bash
git clone https://github.com/Vegas7/ShareWeb.git
cd ShareWeb
sudo bash deploy/install.sh
```

The first run creates `/opt/shareweb/.env`. **Set your admin password and domain** there, then restart:

```bash
sudo systemctl restart shareweb
```

<details>
<summary><b>HTTPS and your domain</b></summary>

The app listens on `127.0.0.1:8000`, so it needs a reverse proxy in front. Follow [`deploy/Caddyfile.example`](deploy/Caddyfile.example); Caddy gets the HTTPS certificate automatically.

</details>

<details>
<summary><b>Updating</b></summary>

Run `git pull`, then `sudo bash deploy/install.sh` again. `.env`, the database and stored files are never overwritten.

</details>

<details>
<summary><b>What gets installed, and where</b></summary>

The script installs the code to `/opt/shareweb`, creates the `shareweb` system user and a virtual environment, and installs the systemd service. On other Linux distributions, adjust `deploy/install.sh`.

All runtime data lives under `/opt/shareweb`: `data/` (stored files), `database/share.db`, `logs/`, `geoip/`.

</details>

<details>
<summary><b>GitHub mirror (optional)</b></summary>

Adds "Download via GitHub" to share pages. You need a private GitHub repo and an access token. [Set it up step by step](docs/github-mirror.md)

</details>

<details>
<summary><b>Admin login locked</b></summary>

5 wrong admin passwords in a row from one IP lock it temporarily (login and password change share this count). To unlock by hand without waiting:

```bash
sudo -u shareweb /opt/shareweb/venv/bin/python -c "import sqlite3; c = sqlite3.connect('/opt/shareweb/database/share.db'); c.execute('DELETE FROM admin_login_fails'); c.commit()"
```

</details>

<details>
<summary><b>Forgot the admin password</b></summary>

Once the password has been changed under "Admin password" in Admin, `SHAREWEB_ADMIN_PASSWORD` in `.env` no longer applies. If you forget the new password, delete the one stored in the database to go back to the password in `.env` (no restart needed):

```bash
sudo -u shareweb /opt/shareweb/venv/bin/python -c "import sqlite3; c = sqlite3.connect('/opt/shareweb/database/share.db'); c.execute(\"DELETE FROM app_settings WHERE key='admin_password_hash'\"); c.commit()"
```

</details>

## Documentation

- [How it works](docs/how-it-works.md): Encryption, codes, one-time shares, uploads, the API and the admin panel in detail
- [GitHub mirror](docs/github-mirror.md): Create the private repo and token, how files are stored, limits
- [Development](docs/development.md): Run it locally, project layout, third-party resources

## License

Copyright © 2026 Vegas7. ShareWeb is licensed under the [GNU Affero General Public License v3.0](LICENSE). You can use, change and share it. If you pass on a modified version, or let others use one over a network, you have to offer them its source code under the same license.

Fonts, icons and the Argon2id library keep their own licenses: [third-party notices](THIRD-PARTY-NOTICES.md)
