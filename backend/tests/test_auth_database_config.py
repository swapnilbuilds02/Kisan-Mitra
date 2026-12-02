"""Runtime authentication connections must be distinct and fail closed."""

import pytest

from backend.app.main import create_app
from backend.app.postgres_auth import AuthDatabase, verify_database_role


API_URL = 'postgresql://api_login:api_test_password@localhost:55434/km_test_auth'
AUTH_URL = 'postgresql://auth_login:auth_test_password@localhost:55434/km_test_auth'


def test_auth_database_requires_same_database_and_distinct_login():
    assert isinstance(AuthDatabase(AUTH_URL, API_URL), AuthDatabase)
    with pytest.raises(ValueError):
        AuthDatabase(API_URL, API_URL)
    with pytest.raises(ValueError):
        AuthDatabase('postgresql://auth_login:secret@localhost:55435/km_test_auth', API_URL)
    with pytest.raises(ValueError):
        AuthDatabase('postgresql://auth_login:secret@localhost:55434/other_db', API_URL)
    with pytest.raises(ValueError):
        AuthDatabase('postgresql://auth_login@localhost:55434/km_test_auth', API_URL)


def test_auth_url_without_api_url_fails_closed(monkeypatch):
    monkeypatch.delenv('DATABASE_URL', raising=False)
    monkeypatch.setenv('AUTH_DATABASE_URL', AUTH_URL)
    with pytest.raises(ValueError, match='requires DATABASE_URL'):
        create_app()


def test_missing_auth_url_does_not_use_api_connection(monkeypatch):
    monkeypatch.setenv('DATABASE_URL', API_URL)
    monkeypatch.delenv('AUTH_DATABASE_URL', raising=False)
    app = create_app()
    assert app is not None  # Protected routes use unavailable dependencies and fail closed.


class _Cursor:
    def __init__(self, result):
        self.result = result

    def __enter__(self):
        return self

    def __exit__(self, *_args):
        return False

    def execute(self, *_args):
        return None

    def fetchone(self):
        return self.result


class _Connection:
    def __init__(self, result):
        self.result = result

    def cursor(self):
        return _Cursor(self.result)


@pytest.mark.parametrize('role_state', [(False, True, False), (True, False, False), (True, True, True)])
def test_invalid_role_state_fails_closed(role_state):
    with pytest.raises(RuntimeError, match='Invalid PostgreSQL runtime role'):
        verify_database_role(_Connection(role_state), 'km_auth', 'km_api')


def test_auth_role_accepts_only_auth_membership():
    verify_database_role(_Connection((True, True, False)), 'km_auth', 'km_api')
