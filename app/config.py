from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_prefix="SHAREWEB_", extra="ignore")

    base_dir: Path = Path("/opt/shareweb")
    # The listen address/port are set on the uvicorn command line in systemd; this is only for public links
    public_scheme: str = "https"
    public_host: str = "localhost"
    public_port: int = 443
    # Default max file size; once changed under Admin → Advanced, the value in the database wins (see app_settings.py). 0 = unlimited
    max_upload_mb: int = 1024
    # When the disk can't fit a new upload, delete the oldest (unlocked) files to make room. Also changeable under Advanced
    auto_evict: bool = False
    max_text_mb: int = 10
    retention_days: int = 30
    fail_cooldown_threshold: int = 3
    fail_cooldown_seconds: int = 60
    fail_blacklist_threshold: int = 5
    admin_password: str = "CHANGE_ME"
    admin_session_hours: int = 12
    log_level: str = "INFO"
    trust_proxy_headers: bool = True
    # Private GitHub repo mirror (for networks that only allow whitelisted sites). Leave empty to disable.
    github_token: str = ""
    github_repo: str = ""          # e.g. "owner/repo"
    github_branch: str = "main"
    # Up to this size, mirror with the Contents API (keeps non-ASCII file names); larger files go to draft release assets
    # (the Contents API already returns 422 for ~50 MB files).
    github_max_mb: int = 40
    # Days to keep visitor IP records (IPs still blocked are kept)
    visitor_retention_days: int = 90

    @property
    def data_dir(self) -> Path:
        return self.base_dir / "data"
    @property
    def log_dir(self) -> Path:
        return self.base_dir / "logs"
    @property
    def db_path(self) -> Path:
        return self.base_dir / "database" / "share.db"
    @property
    def database_dir(self) -> Path:
        return self.base_dir / "database"
    @property
    def geoip_dir(self) -> Path:
        return self.base_dir / "geoip"
    @property
    def web_dir(self) -> Path:
        return self.base_dir / "web"
    @property
    def max_upload_bytes(self) -> int | None:
        """None means unlimited (still bounded by free disk space)."""
        return self.max_upload_mb * 1024 * 1024 if self.max_upload_mb > 0 else None
    @property
    def github_max_bytes(self) -> int:
        return self.github_max_mb * 1024 * 1024
    @property
    def max_text_bytes(self) -> int:
        return self.max_text_mb * 1024 * 1024
    @property
    def public_base_url(self) -> str:
        port = f":{self.public_port}" if self.public_port not in (80, 443) else ""
        return f"{self.public_scheme}://{self.public_host}{port}"

settings = Settings()
