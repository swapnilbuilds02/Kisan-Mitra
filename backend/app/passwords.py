"""Shared, memory-hard password handling for all account roles."""

import base64
import hashlib
import hmac
import secrets

_N = 2**14
_R = 8
_P = 1

_CURRENT_PARAMS = ('scrypt', str(_N), str(_R), str(_P))


def validate_password(password: str) -> None:
    if not isinstance(password, str) or not 12 <= len(password) <= 1024 or len(password.encode('utf-8')) > 2048:
        raise ValueError('Password must contain 12 to 1024 characters')
    if not any(c.isalpha() for c in password) or not any(c.isdigit() for c in password):
        raise ValueError('Password must contain a letter and a digit')


def hash_password(password: str) -> str:
    validate_password(password)
    salt = secrets.token_bytes(16)
    digest = hashlib.scrypt(password.encode('utf-8'), salt=salt, n=_N, r=_R, p=_P, dklen=32)
    return '$'.join([*_CURRENT_PARAMS, base64.b64encode(salt).decode('ascii'), base64.b64encode(digest).decode('ascii')])


def verify_password(password: str, encoded: str | None) -> bool:
    try:
        if not isinstance(password, str) or len(password.encode('utf-8')) > 2048:
            return False
        if encoded is None:
            hashlib.scrypt(password.encode('utf-8'), salt=b'KisanMitraDummy!', n=_N, r=_R, p=_P, dklen=32)
            return False
        if not isinstance(encoded, str):
            return False
        parts = encoded.split('$')
        if len(parts) != 6:
            return False
        scheme, n, r, p, salt_text, digest_text = parts
        if scheme != 'scrypt':
            return False
        try:
            n_int = int(n)
            r_int = int(r)
            p_int = int(p)
        except ValueError:
            return False
        if n_int < 1 or r_int < 1 or p_int < 1:
            return False
        salt = base64.b64decode(salt_text, validate=True)
        expected = base64.b64decode(digest_text, validate=True)
        if len(salt) != 16 or len(expected) != 32:
            return False
        actual = hashlib.scrypt(password.encode('utf-8'), salt=salt, n=n_int, r=r_int, p=p_int, dklen=32)
        return hmac.compare_digest(actual, expected)
    except (ValueError, TypeError, UnicodeError):
        return False


def needs_rehash(encoded: str | None) -> bool:
    """Return True when the stored hash parameters differ from current parameters.

    None means no hash exists (nothing to rehash). Malformed strings are invalid
    and must be replaced.
    """
    if encoded is None:
        return False
    if not isinstance(encoded, str):
        return True
    try:
        scheme, n, r, p, _salt_text, _digest_text = encoded.split('$')
        return (scheme, n, r, p) != _CURRENT_PARAMS
    except (ValueError, AttributeError):
        return True


def rehash_password(password: str, encoded: str | None) -> str | None:
    """Verify password against an older hash and return a hash under current parameters.

    Returns None if the password is wrong or the hash cannot be parsed.
    """
    if encoded is None or not verify_password(password, encoded):
        return None
    return hash_password(password)
