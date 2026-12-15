"""Country / ASN / ISP lookup for visitor IPs, using the local offline DB-IP Lite database (CC BY 4.0, https://db-ip.com).

shareweb-geoip.timer updates the database monthly into <base_dir>/geoip/; it is reopened automatically when the file is replaced.
Lookups happen entirely on this machine; visitor IPs are never sent to any third party. Without the database every lookup returns nothing.
"""
from __future__ import annotations

import ipaddress
import logging
import threading
import time

from .config import settings

logger = logging.getLogger(__name__)

_FILES = {"country": "dbip-country-lite.mmdb", "asn": "dbip-asn-lite.mmdb"}
_CHECK_INTERVAL = 60  # seconds; how often to check whether the file was updated

_lock = threading.Lock()
_readers: dict = {}
_mtimes: dict = {}
_last_check = 0.0
_cache: dict = {}


def _refresh():
    global _last_check
    now = time.monotonic()
    if now - _last_check < _CHECK_INTERVAL and _readers:
        return
    _last_check = now
    try:
        import maxminddb
    except ImportError:
        return
    for kind, name in _FILES.items():
        path = settings.geoip_dir / name
        try:
            mtime = path.stat().st_mtime
        except OSError:
            _readers.pop(kind, None)
            continue
        if _mtimes.get(kind) != mtime:
            try:
                _readers[kind] = maxminddb.open_database(str(path))
                _mtimes[kind] = mtime
                _cache.clear()
            except Exception:
                logger.exception("failed to open geoip database %s", path)


def lookup(ip: str) -> dict:
    """Return {"country_code", "country_en", "country_zh", "asn", "as_org"} (None for unknown fields); {} for private/invalid addresses."""
    try:
        addr = ipaddress.ip_address(ip)
    except ValueError:
        return {}
    if not addr.is_global:
        return {}
    with _lock:
        _refresh()
        if ip in _cache:
            return _cache[ip]
        country = asn = None
        try:
            if "country" in _readers:
                country = _readers["country"].get(ip)
            if "asn" in _readers:
                asn = _readers["asn"].get(ip)
        except Exception:
            logger.exception("geoip lookup failed for %s", ip)
        c = (country or {}).get("country") or {}
        names = c.get("names") or {}
        result = {
            "country_code": c.get("iso_code"),
            "country_en": names.get("en"),
            "country_zh": names.get("zh-CN") or names.get("en"),
            "asn": (asn or {}).get("autonomous_system_number"),
            "as_org": (asn or {}).get("autonomous_system_organization"),
        }
        if len(_cache) > 50000:
            _cache.clear()
        _cache[ip] = result
        return result
