#!/usr/bin/env bash
# Install or update ShareWeb (Debian 12/13). Run from the repo root:  sudo bash deploy/install.sh
# Safe to run again: the existing .env, database and stored files are kept; only the code is updated and the service restarted.
set -euo pipefail
[ "$(id -u)" -eq 0 ] || { echo "Please run with sudo"; exit 1; }
SRC=$(cd "$(dirname "$0")/.." && pwd)
APP=/opt/shareweb

apt-get install -y -q python3 python3-venv rsync curl >/dev/null
id -u shareweb >/dev/null 2>&1 || useradd --system --home "$APP" --shell /usr/sbin/nologin shareweb

mkdir -p "$APP"/{data,database,logs,geoip}
# Sync the whole code tree (--delete: files removed from the repo are removed here too); data directories are left alone
rsync -a --delete --exclude __pycache__ "$SRC/app/" "$APP/app/"
rsync -a --delete "$SRC/web/" "$APP/web/"
install -m 644 "$SRC/requirements.txt" "$APP/requirements.txt"
install -m 755 "$SRC/deploy/update-geoip.sh" "$APP/geoip/update-geoip.sh"

if [ ! -f "$APP/.env" ]; then
  install -m 600 "$SRC/.env.example" "$APP/.env"
  NEW_ENV=1
fi

[ -x "$APP/venv/bin/python" ] || python3 -m venv "$APP/venv"
"$APP/venv/bin/pip" install -q --upgrade pip
"$APP/venv/bin/pip" install -q -r "$APP/requirements.txt"
chown -R shareweb:shareweb "$APP"
chmod 600 "$APP/.env"

install -m 644 "$SRC"/deploy/systemd/shareweb*.{service,timer} /etc/systemd/system/
systemctl daemon-reload
systemctl enable -q shareweb.service shareweb-cleanup.timer shareweb-geoip.timer
# On first install, download the IP geolocation database (if it fails the app still works; the visitor list just has no countries)
[ -f "$APP/geoip/dbip-country-lite.mmdb" ] || systemctl start shareweb-geoip.service || true

if [ "${NEW_ENV:-0}" = "1" ]; then
  echo ">> Created $APP/.env — set the admin password and domain first, then run: sudo systemctl restart shareweb"
fi
systemctl restart shareweb.service
sleep 2
echo ">> Health check: $(curl -s http://127.0.0.1:8000/healthz || echo 'failed, see: journalctl -u shareweb -n 50')"
echo ">> Reverse proxy: see deploy/Caddyfile.example"
