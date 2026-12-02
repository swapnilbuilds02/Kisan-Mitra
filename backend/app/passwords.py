"""Shared, memory-hard password handling for all account roles."""

import base64
import hashlib
import hmac
import secrets

_N = 2**14
_R = 8
_P = 1

_CURRENT_PARAMS = ('scrypt', str(_N), str(_R), str(_P))

# Explicitly supported scrypt parameter sets. Any hash using parameters outside
# this set is rejected during verification (prevents DoS via attacker-chosen N).
# Stronger hashes (higher N) are accepted for verification but never downgraded.
_ALLOWED_PARAMS = {
    ('scrypt', '16384', '8', '1'),   # current
    ('scrypt', '8192', '8', '1'),    # legacy weaker tier
}


def _is_stronger_or_equal(n_str: str, r_str: str, p_str: str) -> bool:
    try:
        n, r, p = int(n_str), int(r_str), int(p_str)
    except ValueError:
        return False
    return n >= _N and r >= _R and p >= _P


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
            # Constant-time dummy work so unknown accounts are not distinguishable.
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
        # Reject unsupported parameter sets before any expensive computation.
        if (scheme, n, r, p) not in _ALLOWED_PARAMS:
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
    """Return True when the stored hash uses weaker parameters than current.

    None means no hash exists (nothing to rehash). Stronger or equal hashes are
    never downgraded. Malformed strings are invalid and must be replaced.
    """
    if encoded is None:
        return False
    if not isinstance(encoded, str):
        return True
    try:
        scheme, n, r, p, _salt_text, _digest_text = encoded.split('$')
    except (ValueError, AttributeError):
        return True
    if (scheme, n, r, p) == _CURRENT_PARAMS:
        return False
    # Never downgrade a stronger or equal hash.
    if _is_stronger_or_equal(n, r, p):
        return False
    # Only weaker, supported legacy hashes are candidates for rehash.
    return (scheme, n, r, p) in _ALLOWED_PARAMS


def rehash_password(password: str, encoded: str | None) -> str | None:
    """Verify password against an older hash and return a hash under current parameters.

    Returns None if the password is wrong, the hash cannot be parsed, or the
    hash uses stronger parameters than current (no downgrade).
    """
    if encoded is None or not verify_password(password, encoded):
        return None
    if not needs_rehash(encoded):
        return None
    return hash_password(password)
