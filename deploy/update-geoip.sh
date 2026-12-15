#!/bin/bash
# Download the DB-IP Lite country and ASN databases (CC BY 4.0, https://db-ip.com), check them, then swap them in atomically.
# Run monthly by shareweb-geoip.timer; falls back to last month if this month's file isn't published yet.
set -euo pipefail
DIR=/opt/shareweb/geoip
PY=/opt/shareweb/venv/bin/python
cd "$DIR"
this_month=$(date -u +%Y-%m)
last_month=$(date -u -d "$(date -u +%Y-%m-01) -1 month" +%Y-%m)
for kind in country asn; do
  got=""
  for m in "$this_month" "$last_month"; do
    if curl -fsSL --max-time 600 -o "$kind.mmdb.gz.tmp" "https://download.db-ip.com/free/dbip-$kind-lite-$m.mmdb.gz"; then got=$m; break; fi
  done
  if [ -z "$got" ]; then rm -f "$kind.mmdb.gz.tmp"; echo "download failed: $kind" >&2; exit 1; fi
  gunzip -c "$kind.mmdb.gz.tmp" > "$kind.mmdb.tmp"
  rm -f "$kind.mmdb.gz.tmp"
  # Only replace if the file opens and can look up a public address, so a broken download never replaces a good file
  "$PY" -c 'import maxminddb,sys; r=maxminddb.open_database(sys.argv[1]); assert r.get("8.8.8.8"), "lookup failed"' "$kind.mmdb.tmp"
  mv -f "$kind.mmdb.tmp" "dbip-$kind-lite.mmdb"
  echo "updated dbip-$kind-lite.mmdb ($got)"
done
