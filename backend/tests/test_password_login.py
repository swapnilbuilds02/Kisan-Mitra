"""Shared password login security and regression checks."""

import base64
import hashlib
import secrets
from uuid import uuid4

import pytest
from fastapi.testclient import TestClient

from backend.app.identity import AccountState, Actor, Role
from backend.app.main import create_app
from backend.app.passwords import hash_password, verify_password, needs_rehash, rehash_password
from backend.tests.key_material import token_service
from backend.tests.test_auth_workflow import FakeIdentity, FakeOtp, FakeSessions

MOBILE = '9876543210'
PASSWORD = 'CorrectHorse1234'


class Credentials:
    def __init__(self, identity):
        self.identity = identity
        self.encoded = hash_password(PASSWORD)
        self.attempts = 0

    def allow_attempt(self, mobile, ip):
        self.attempts += 1
        return self.attempts <= 5

    def find_actor(self, mobile):
        return self.identity.get_actor_by_mobile(mobile)

    def password_hash(self, subject):
        return self.encoded


class PasswordSessions(FakeSessions):
    def create_password(self, user_id, refresh_hash, ttl_seconds, credential_hash):
        return self.create(user_id, refresh_hash, ttl_seconds)


def client_for(role=Role.FARMER, state=AccountState.ACTIVE):
    identity = FakeIdentity(Actor(uuid4(), role, state))
    creds = Credentials(identity)
    sessions = PasswordSessions()
    tokens = token_service()
    client = TestClient(create_app(identity_store=identity, credential_store=creds,
        otp_provider=FakeOtp(), session_store=sessions, token_service=tokens))
    return client, identity, creds, sessions, tokens


def test_password_hash_and_malformed_hash():
    encoded = hash_password(PASSWORD)
    assert PASSWORD not in encoded
    assert verify_password(PASSWORD, encoded)
    assert not verify_password('WrongHorse1234', encoded)
    assert not verify_password(PASSWORD, 'scrypt$999999999$8$1$bad$bad')
    assert not verify_password(PASSWORD, None)
    with pytest.raises(ValueError):
        hash_password('short')


def test_password_login_uses_existing_rs256_session_and_mobile_normalization():
    client, identity, _, sessions, tokens = client_for()
    result = client.post('/api/v1/auth/password/login', json={'mobile_number': '+91'+MOBILE, 'password': PASSWORD})
    assert result.status_code == 200
    assert result.headers['cache-control'] == 'no-store'
    access = result.json()['access_token']
    decoded = tokens.decode_access(access)
    assert decoded.user_id == identity.actor.id and sessions.active(decoded.user_id, decoded.session_id)
    assert client.get('/api/v1/farmer/overview', headers={'Authorization': 'Bearer '+access}).status_code == 200


@pytest.mark.parametrize('role,state', [(Role.FARMER, AccountState.SUSPENDED),
    (Role.SHOP, AccountState.PENDING_APPROVAL), (Role.CONSULTANT, AccountState.ACTIVE),
    (Role.ADMIN, AccountState.ACTIVE), (Role.SUPER_ADMIN, AccountState.ACTIVE)])
def test_password_login_denies_unapproved_roles_and_states(role, state):
    client, _, _, sessions, _ = client_for(role, state)
    result = client.post('/api/v1/auth/password/login', json={'mobile_number': MOBILE, 'password': PASSWORD})
    assert result.status_code == 401 and result.json()['detail'] == 'INVALID_CREDENTIALS'
    assert not sessions.records


def test_invalid_unknown_and_rate_limited_login_are_generic():
    client, identity, creds, sessions, _ = client_for()
    for mobile, password in [(MOBILE, 'WrongHorse1234'), ('9876543211', PASSWORD)]:
        response = client.post('/api/v1/auth/password/login', json={'mobile_number': mobile, 'password': password})
        assert response.status_code == 401 and response.json()['detail'] == 'INVALID_CREDENTIALS'
    for _ in range(4):
        client.post('/api/v1/auth/password/login', json={'mobile_number': MOBILE, 'password': 'WrongHorse1234'})
    assert creds.attempts == 6 and not sessions.records
    assert client.post('/api/v1/auth/password/login', json={'mobile_number': MOBILE, 'password': PASSWORD}).status_code == 401


def test_otp_farmer_regression():
    client, _, _, _, _ = client_for()
    assert client.post('/api/v1/auth/otp/verify', json={'mobile': MOBILE, 'code': '123456'}).status_code == 200


def test_needs_rehash_false_for_current_params():
    encoded = hash_password(PASSWORD)
    assert not needs_rehash(encoded)
    assert not needs_rehash(None)


def test_needs_rehash_true_for_old_params():
    # Hash with non-current N value
    salt = secrets.token_bytes(16)
    digest = hashlib.scrypt(PASSWORD.encode('utf-8'), salt=salt, n=2**13, r=8, p=1, dklen=32)
    old_hash = 'scrypt$8192$8$1$' + base64.b64encode(salt).decode('ascii') + '$' + base64.b64encode(digest).decode('ascii')
    assert needs_rehash(old_hash)
    assert needs_rehash('not-a-valid-hash')


def test_rehash_password_returns_current_params():
    encoded = hash_password(PASSWORD)
    # Current params: no rehash needed, returns None.
    assert rehash_password(PASSWORD, encoded) is None
    assert not needs_rehash(encoded)
    assert verify_password(PASSWORD, encoded)


def test_rehash_password_upgrades_old_params():
    salt = secrets.token_bytes(16)
    digest = hashlib.scrypt(PASSWORD.encode('utf-8'), salt=salt, n=2**13, r=8, p=1, dklen=32)
    old_hash = 'scrypt$8192$8$1$' + base64.b64encode(salt).decode('ascii') + '$' + base64.b64encode(digest).decode('ascii')
    assert needs_rehash(old_hash)
    assert verify_password(PASSWORD, old_hash)  # Old hash still verifies with its own params
    new_hash = rehash_password(PASSWORD, old_hash)
    assert new_hash is not None
    assert not needs_rehash(new_hash)
    assert verify_password(PASSWORD, new_hash)


def test_rehash_password_returns_none_for_wrong_password():
    encoded = hash_password(PASSWORD)
    assert rehash_password('WrongHorse1234', encoded) is None
    assert rehash_password(PASSWORD, None) is None


def test_rehash_on_login_updates_outdated_hash():
    class RehashCredentials(Credentials):
        def __init__(self, identity):
            super().__init__(identity)
            self.cas_called = False

        def compare_and_update_password_credential(self, subject, expected_hash, new_password):
            self.cas_called = True
            self.encoded = hash_password(new_password)
            return True

    identity = FakeIdentity(Actor(uuid4(), Role.FARMER, AccountState.ACTIVE))
    creds = RehashCredentials(identity)
    sessions = PasswordSessions()
    tokens = token_service()
    client = TestClient(create_app(identity_store=identity, credential_store=creds,
        otp_provider=FakeOtp(), session_store=sessions, token_service=tokens))

    # Current hash — no rehash needed
    result = client.post('/api/v1/auth/password/login', json={'mobile_number': '+91'+MOBILE, 'password': PASSWORD})
    assert result.status_code == 200
    assert creds.cas_called is False

    # Old-format hash that still verifies — CAS rehash should be triggered
    salt = secrets.token_bytes(16)
    digest = hashlib.scrypt(PASSWORD.encode('utf-8'), salt=salt, n=2**13, r=8, p=1, dklen=32)
    creds.encoded = 'scrypt$8192$8$1$' + base64.b64encode(salt).decode('ascii') + '$' + base64.b64encode(digest).decode('ascii')
    result = client.post('/api/v1/auth/password/login', json={'mobile_number': '+91'+MOBILE, 'password': PASSWORD})
    assert result.status_code == 200
    assert creds.cas_called is True
    assert not needs_rehash(creds.encoded)


def test_legacy_login_creates_session_before_rehash():
    class RehashCredentials(Credentials):
        def compare_and_update_password_credential(self, subject, expected_hash, new_password):
            assert self.encoded == expected_hash
            self.encoded = hash_password(new_password)
            return True

    class HashCheckingSessions(PasswordSessions):
        def __init__(self, credentials):
            super().__init__()
            self.credentials = credentials

        def create_password(self, user_id, refresh_hash, ttl_seconds, credential_hash):
            if credential_hash != self.credentials.encoded:
                return None
            return super().create_password(user_id, refresh_hash, ttl_seconds, credential_hash)

    identity = FakeIdentity(Actor(uuid4(), Role.FARMER, AccountState.ACTIVE))
    creds = RehashCredentials(identity)
    salt = secrets.token_bytes(16)
    digest = hashlib.scrypt(PASSWORD.encode(), salt=salt, n=2**13, r=8, p=1, dklen=32)
    creds.encoded = 'scrypt$8192$8$1$' + base64.b64encode(salt).decode() + '$' + base64.b64encode(digest).decode()
    sessions = HashCheckingSessions(creds)
    client = TestClient(create_app(identity_store=identity, credential_store=creds,
                                  otp_provider=FakeOtp(), session_store=sessions, token_service=token_service()))
    response = client.post('/api/v1/auth/password/login', json={'mobile_number': MOBILE, 'password': PASSWORD})
    assert response.status_code == 200
    assert not needs_rehash(creds.encoded)
    assert sessions.records


def test_verify_password_rejects_unsupported_scrypt_params():
    # Attacker-supplied huge N would cause excessive memory/CPU — must be
    # rejected before any expensive computation. Construct hash strings
    # manually (cannot compute scrypt with huge N on this system).
    salt_b64 = base64.b64encode(secrets.token_bytes(16)).decode('ascii')
    digest_b64 = base64.b64encode(secrets.token_bytes(32)).decode('ascii')

    # Huge N (unsupported) — must be rejected without computing scrypt.
    huge_n_hash = 'scrypt$1048576$8$1$' + salt_b64 + '$' + digest_b64
    assert verify_password(PASSWORD, huge_n_hash) is False

    # Invalid scheme
    assert verify_password(PASSWORD, 'bcrypt$2a$12$salt$digest') is False

    # Malformed (wrong number of parts)
    assert verify_password(PASSWORD, 'scrypt$16384$8$1') is False

    # Bad base64 salt
    assert verify_password(PASSWORD, 'scrypt$16384$8$1$!!!notbase64!!!$' + digest_b64) is False

    # Wrong salt length
    assert verify_password(PASSWORD, 'scrypt$16384$8$1$' + base64.b64encode(b'short').decode('ascii') + '$' + digest_b64) is False

    # Wrong digest length
    assert verify_password(PASSWORD, 'scrypt$16384$8$1$' + salt_b64 + '$short') is False


def test_needs_rehash_does_not_downgrade_stronger_hash():
    # A hash with N higher than current must never be downgraded. Construct
    # the hash string manually (cannot compute scrypt with N=2^15 on this
    # system due to memory limits).
    salt_b64 = base64.b64encode(secrets.token_bytes(16)).decode('ascii')
    digest_b64 = base64.b64encode(secrets.token_bytes(32)).decode('ascii')
    stronger_hash = 'scrypt$32768$8$1$' + salt_b64 + '$' + digest_b64
    assert needs_rehash(stronger_hash) is False
    assert rehash_password(PASSWORD, stronger_hash) is None
    # verify_password rejects it because N=32768 is not in ALLOWED_PARAMS.
    assert verify_password(PASSWORD, stronger_hash) is False


def test_needs_rehash_equal_params_returns_false():
    encoded = hash_password(PASSWORD)
    assert needs_rehash(encoded) is False


def test_rehash_on_login_skips_when_hash_changed_concurrently():
    class ConcurrentCredentials(Credentials):
        def __init__(self, identity):
            super().__init__(identity)
            self.cas_called = False
            self.cas_succeeded = False

        def compare_and_update_password_credential(self, subject, expected_hash, new_password):
            self.cas_called = True
            # Simulate a concurrent password change: the stored hash no longer
            # matches expected_hash, so CAS must return False.
            self.cas_succeeded = False
            return False

    identity = FakeIdentity(Actor(uuid4(), Role.FARMER, AccountState.ACTIVE))
    creds = ConcurrentCredentials(identity)
    sessions = PasswordSessions()
    tokens = token_service()
    client = TestClient(create_app(identity_store=identity, credential_store=creds,
        otp_provider=FakeOtp(), session_store=sessions, token_service=tokens))

    # Start with an old-format hash
    salt = secrets.token_bytes(16)
    digest = hashlib.scrypt(PASSWORD.encode('utf-8'), salt=salt, n=2**13, r=8, p=1, dklen=32)
    creds.encoded = 'scrypt$8192$8$1$' + base64.b64encode(salt).decode('ascii') + '$' + base64.b64encode(digest).decode('ascii')
    result = client.post('/api/v1/auth/password/login', json={'mobile_number': '+91'+MOBILE, 'password': PASSWORD})
    assert result.status_code == 200
    # CAS was attempted but the hash changed concurrently — rehash skipped.
    assert creds.cas_called is True
    assert creds.cas_succeeded is False
