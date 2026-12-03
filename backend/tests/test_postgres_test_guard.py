"""Database safety gates fail before a network connection is attempted."""

from types import SimpleNamespace

import pytest

from backend.tests.postgres_test_guard import require_disposable_database

MARKER = "KISAN_MITRA_DISPOSABLE_TEST_ONLY"


def _make_fake_cursor(has_km_api_role, has_km_auth_role, databases, has_marker):
    """Factory that creates a fake cursor inspecting SQL for the guard's queries.

    The cursor inspects the actual SQL query text and returns appropriate rows,
    without executing any real PostgreSQL commands.
    """

    class _FakeCursor:
        def __init__(self):
            self._row_index = 0
            self._current_rows = []

        def execute(self, sql, params=None):
            sql_lower = sql.lower().strip()

            # Check: SELECT 1 FROM pg_roles WHERE rolname = 'km_api'
            if sql_lower.startswith("select 1 from pg_roles where rolname"):
                # Count how many roles are being checked
                if "km_api" in sql_lower and "km_auth" in sql_lower:
                    self._current_rows = [
                        ("km_api",) if has_km_api_role else None,
                        ("km_auth",) if has_km_auth_role else None,
                    ]
                    # Remove None entries
                    self._current_rows = [r for r in self._current_rows if r is not None]
                elif "km_api" in sql_lower:
                    self._current_rows = [("km_api",)] if has_km_api_role else []
                elif "km_auth" in sql_lower:
                    self._current_rows = [("km_auth",)] if has_km_auth_role else []
                else:
                    self._current_rows = []

            # Check: SELECT datname FROM pg_database WHERE NOT datistemplate
            elif sql_lower.startswith("select datname from pg_database where not"):
                self._current_rows = [(db,) for db in databases]

            # Check: SELECT shobj_description(oid, 'pg_database') FROM pg_database WHERE datname=current_database()
            elif sql_lower.startswith("select shobj_description"):
                self._current_rows = [(MARKER,)] if has_marker else [("something else",)]

            # Check: SELECT current_database()
            elif sql_lower.startswith("select current_database()"):
                self._current_rows = [("km_test_example",)]

            else:
                raise AssertionError(f"Unexpected SQL query in guard: {sql}")

            self._row_index = 0

        def fetchone(self):
            if self._row_index < len(self._current_rows):
                row = self._current_rows[self._row_index]
                self._row_index += 1
                return row
            return None

        def fetchall(self):
            result = self._current_rows[self._row_index:]
            self._row_index = len(self._current_rows)
            return result

        def __enter__(self):
            return self

        def __exit__(self, *args):
            pass

    return _FakeCursor()


def _make_fake_connection(has_km_api_role, has_km_auth_role, databases, has_marker):
    """Factory that creates a fake connection context manager."""

    class _FakeConnection:
        def __enter__(self):
            return self

        def __exit__(self, *args):
            pass

        def cursor(self):
            return _make_fake_cursor(has_km_api_role, has_km_auth_role, databases, has_marker)

    return _FakeConnection()


def fake_driver_with_state(dbname, host, databases, has_km_api_role=False, has_km_auth_role=False, has_marker=True):
    """Create a fake driver with configurable database state."""
    return SimpleNamespace(
        conninfo=SimpleNamespace(
            conninfo_to_dict=lambda dsn: {"dbname": dbname, "host": host}
        ),
        connect=lambda *args, **kwargs: _make_fake_connection(
            has_km_api_role, has_km_auth_role, databases, has_marker
        ),
    )


def test_database_tests_need_explicit_opt_in(monkeypatch):
    monkeypatch.setenv("KM_TEST_DATABASE_URL", "postgresql://localhost/km_test_example")
    monkeypatch.delenv("KM_ALLOW_DISPOSABLE_DB_TESTS", raising=False)
    with pytest.raises(AssertionError, match="opt-in"):
        require_disposable_database(fake_driver_with_state(
            "km_test_example", "localhost", databases=["km_test_example"],
            has_km_api_role=False, has_km_auth_role=False, has_marker=True))


@pytest.mark.parametrize("dbname,host", [
    ("production", "localhost"),
    ("km_test_example", "db.production.example"),
])
def test_database_tests_refuse_unsafe_targets_before_connect(monkeypatch, dbname, host):
    monkeypatch.setenv("KM_TEST_DATABASE_URL", "postgresql://placeholder")
    monkeypatch.setenv("KM_ALLOW_DISPOSABLE_DB_TESTS", "YES")
    with pytest.raises(AssertionError):
        require_disposable_database(fake_driver_with_state(
            dbname, host, databases=["km_test_example"],
            has_km_api_role=False, has_km_auth_role=False, has_marker=True))


def test_guard_allows_marked_disposable_database(monkeypatch):
    """Fresh disposable database with marker and only postgres + test db — safe to proceed."""
    monkeypatch.setenv("KM_TEST_DATABASE_URL", "postgresql://localhost/km_test_example")
    monkeypatch.setenv("KM_ALLOW_DISPOSABLE_DB_TESTS", "YES")
    # databases includes both postgres and the expected km_test_ database
    dsn = require_disposable_database(fake_driver_with_state(
        "km_test_example", "localhost", databases=["postgres", "km_test_example"],
        has_km_api_role=False, has_km_auth_role=False, has_marker=True))
    assert dsn == "postgresql://localhost/km_test_example"


def test_guard_refuses_shared_cluster_with_extra_databases(monkeypatch):
    """Extra non-template databases indicate a shared cluster — reject."""
    monkeypatch.setenv("KM_TEST_DATABASE_URL", "postgresql://localhost/km_test_example")
    monkeypatch.setenv("KM_ALLOW_DISPOSABLE_DB_TESTS", "YES")
    # databases=["postgres", "km_test_example", "other_db"] exceeds allowed = {"postgres", "km_test_example"}
    with pytest.raises(AssertionError, match="Found unexpected databases"):
        require_disposable_database(fake_driver_with_state(
            "km_test_example", "localhost", databases=["postgres", "km_test_example", "other_db"],
            has_km_api_role=False, has_km_auth_role=False, has_marker=True))


def test_guard_refuses_database_without_marker(monkeypatch):
    """Database missing the disposable test marker is rejected."""
    monkeypatch.setenv("KM_TEST_DATABASE_URL", "postgresql://localhost/km_test_example")
    monkeypatch.setenv("KM_ALLOW_DISPOSABLE_DB_TESTS", "YES")
    # databases=["postgres", "km_test_example"] passes allowed_databases,
    # but has_marker=False causes the marker check to fail
    with pytest.raises(AssertionError, match="disposable test marker"):
        require_disposable_database(fake_driver_with_state(
            "km_test_example", "localhost", databases=["postgres", "km_test_example"],
            has_km_api_role=False, has_km_auth_role=False, has_marker=False))


def test_guard_refuses_pre_existing_km_api_role(monkeypatch):
    """Pre-existing km_api role indicates a non-disposable database — reject."""
    monkeypatch.setenv("KM_TEST_DATABASE_URL", "postgresql://localhost/km_test_example")
    monkeypatch.setenv("KM_ALLOW_DISPOSABLE_DB_TESTS", "YES")
    with pytest.raises(AssertionError, match="pre-existing km_api role"):
        require_disposable_database(fake_driver_with_state(
            "km_test_example", "localhost", databases=["postgres"],
            has_km_api_role=True, has_km_auth_role=False, has_marker=True))


def test_guard_refuses_pre_existing_km_auth_role(monkeypatch):
    """Pre-existing km_auth role indicates a non-disposable database — reject."""
    monkeypatch.setenv("KM_TEST_DATABASE_URL", "postgresql://localhost/km_test_example")
    monkeypatch.setenv("KM_ALLOW_DISPOSABLE_DB_TESTS", "YES")
    with pytest.raises(AssertionError, match="pre-existing km_auth role"):
        require_disposable_database(fake_driver_with_state(
            "km_test_example", "localhost", databases=["postgres"],
            has_km_api_role=False, has_km_auth_role=True, has_marker=True))