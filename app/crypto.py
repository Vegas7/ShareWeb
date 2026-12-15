"""AES-256-CBC support for encrypted / disguised downloads.

Container format (binary, named SWE1)::

    MAGIC(4)  = b"SWE1"
    IV(16)    = random initialisation vector
    BODY      = AES-256-CBC-PKCS7( HEADER + FILEBYTES )

where::

    HEADER    = utf8(filename + "\n" + sha256_hex + "\n")

so the original file name and SHA-256 checksum are encrypted together with the data, and the downloaded .dat
file reveals nothing identifiable by itself (name, type and size hints are all hidden).

The key is 32 random bytes generated per share and shown to the user as base64;
the matching Windows PowerShell/.bat decryption script restores the file with the same algorithm.

AES-256-CBC + PKCS7 is a deliberate choice: Windows PowerShell 5.1's built-in
[System.Security.Cryptography.Aes] supports it natively, so decrypting needs nothing installed;
AES-GCM isn't available in PowerShell 5.1, so it isn't used.
"""
from __future__ import annotations

import base64
import os
from typing import Iterator

from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from cryptography.hazmat.primitives import padding

MAGIC = b"SWE1"
KEY_BYTES = 32          # AES-256
IV_BYTES = 16
_CHUNK = 1024 * 1024    # 1 MiB streaming chunks


def new_key_b64() -> str:
    """Generate a new 32-byte random key and return it as base64."""
    return base64.b64encode(os.urandom(KEY_BYTES)).decode("ascii")


def key_from_b64(key_b64: str) -> bytes:
    raw = base64.b64decode(key_b64)
    if len(raw) != KEY_BYTES:
        raise ValueError("invalid key length")
    return raw


def clean_filename(filename: str) -> str:
    """Remove line breaks (they would break the container HEADER and can't appear in GitHub paths); empty names become download.bin."""
    return (filename or "download.bin").replace("\r", " ").replace("\n", " ").strip() or "download.bin"


def _header_bytes(filename: str, sha256_hex: str) -> bytes:
    return f"{clean_filename(filename)}\n{(sha256_hex or '').lower()}\n".encode("utf-8")


def container_size(filename: str, sha256_hex: str, file_len: int) -> int:
    """Compute the exact size of the encrypted container in advance (for Content-Length)."""
    total = len(_header_bytes(filename, sha256_hex)) + int(file_len)
    pad = IV_BYTES - (total % IV_BYTES)   # PKCS7: always 1..16; a full block when the length divides evenly
    return len(MAGIC) + IV_BYTES + total + pad


def encrypt_stream(path: str, key_b64: str, filename: str, sha256_hex: str) -> Iterator[bytes]:
    """Encrypt a file on disk as a stream, yielding container bytes chunk by chunk; suitable for StreamingResponse."""
    key = key_from_b64(key_b64)
    iv = os.urandom(IV_BYTES)

    cipher = Cipher(algorithms.AES(key), modes.CBC(iv))
    encryptor = cipher.encryptor()
    padder = padding.PKCS7(algorithms.AES.block_size).padder()

    header = _header_bytes(filename, sha256_hex)

    yield MAGIC + iv
    yield encryptor.update(padder.update(header))

    with open(path, "rb") as f:
        while True:
            chunk = f.read(_CHUNK)
            if not chunk:
                break
            data = padder.update(chunk)
            if data:
                yield encryptor.update(data)

    tail = padder.finalize()
    out = encryptor.update(tail) + encryptor.finalize()
    if out:
        yield out
