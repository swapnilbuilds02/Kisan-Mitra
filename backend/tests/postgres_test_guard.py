"""Read-only safety guard for disposable PostgreSQL databases.

This guard validates that a PostgreSQL database is suitable for disposable test runs.
It performs check-only operations and never modifies database state.
"""

import os

import pytest

MARKER = "KISAN_MITRA_DISPOSABLE_TEST_ONLY"


def require_disposable_database(psycopg):
    """Validate disposable database safety checks - read-only, no modifications.

    Checks performed:
    1. Explicit disposable database opt-in via KM_ALLOW_DISPOSABLE_DB_TESTS
    2. Database name starts with 'km_test_'
    3. Host is localhost/127.0.0.1/::1
    4. No pre-existing km_api or km_auth roles
    5. Database name present in allowed list
    6. Disposable test marker in database description
    7. current_database() matches expected database
    """
    dsn = os.getenv("KM_TEST_DATABASE_URL")
    if not dsn:
        pytest.skip("KM_TEST_DATABASE_URL is not set")
    assert os.getenv("KM_ALLOW_DISPOSABLE_DB_TESTS") == "YES", "Explicit disposable database opt-in is required"
    options = psycopg.conninfo.conninfo_to_dict(dsn)
    assert options.get("dbname", "").startswith("km_test_"), "Refusing a non-test database"
    assert options.get("host", "localhost") in ("localhost", "127.0.0.1", "::1"), "Refusing a non-local database"

    expected_database = options["dbname"]
    allowed_databases = {"postgres", expected_database}

    with psycopg.connect(dsn, autocommit=True) as connection:
        with connection.cursor() as cursor:
            # Check: no pre-existing km_api role
            cursor.execute("SELECT 1 FROM pg_roles WHERE rolname = 'km_api'")
            assert cursor.fetchone() is None, "Refusing a database with pre-existing km_api role"

            # Check: no pre-existing km_auth role
            cursor.execute("SELECT 1 FROM pg_roles WHERE rolname = 'km_auth'")
            assert cursor.fetchone() is None, "Refusing a database with pre-existing km_auth role"

            # Check: database name is in the allowed list
            cursor.execute("SELECT datname FROM pg_database WHERE NOT datistemplate")
            databases = {name for (name,) in cursor.fetchall()}
            assert expected_database in databases, f"Expected database {expected_database} not found in {databases}"
            assert databases <= allowed_databases, f"Found unexpected databases: {databases - allowed_databases}"

            # Verify: current_database() matches expected_database
            cursor.execute("SELECT current_database()")
            actual_db = cursor.fetchone()[0]
            assert actual_db == expected_database, f"current_database()={actual_db} != expected={expected_database}"

            # Check: disposable test marker in database description
            cursor.execute("SELECT shobj_description(oid, 'pg_database') FROM pg_database WHERE datname=current_database()")
            assert cursor.fetchone() == (MARKER,), "Database lacks disposable test marker"
    return dsn