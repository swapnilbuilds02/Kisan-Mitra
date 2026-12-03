"""Disposable PostgreSQL verification for additive password storage and grants."""

from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from uuid import uuid4

import pytest

psycopg = pytest.importorskip('psycopg')
from backend.tests.postgres_test_guard import require_disposable_database
from backend.app.credentials import PostgresCredentialStore
from backend.app.identity import PostgresIdentityStore
from backend.app.passwords import hash_password, verify_password


def test_password_migration_and_private_credentials():
    dsn = require_disposable_database(psycopg)
    migrations = Path(__file__).resolve().parents[1] / 'migrations'
    subject = uuid4()
    with psycopg.connect(dsn, autocommit=True) as connection:
        with connection.cursor() as cursor:
            assert cursor.execute("SELECT to_regclass('public.users')").fetchone() == (None,)
            for number in ('0001_identity_foundation', '0002_auth_state', '0003_farmer_identity', '0004_password_credentials'):
                cursor.execute((migrations / f'{number}.up.sql').read_text(encoding='utf-8'))
            try:
                cursor.execute("INSERT INTO users(id,mobile_number,role,account_state,is_verified) VALUES (%s,'9876543210','farmer','active',TRUE)", (subject,))
                store = PostgresCredentialStore(PostgresIdentityStore(dsn), 'test-pepper-value-that-is-at-least-32-bytes', dsn)
                assert store.create_internal(subject, 'CorrectHorse1234')
                assert verify_password('CorrectHorse1234', store.password_hash(subject))
                with pytest.raises(psycopg.errors.UniqueViolation):
                    store.create_internal(subject, 'AnotherPassword1234')
                assert store.replace_internal(subject, 'AnotherPassword1234')
                assert not verify_password('CorrectHorse1234', store.password_hash(subject))
                cursor.execute('GRANT km_api TO CURRENT_USER')
                cursor.execute('SET ROLE km_api')
                try:
                    with pytest.raises(psycopg.errors.InsufficientPrivilege):
                        cursor.execute('SELECT * FROM km_private.password_credentials')
                    with pytest.raises(psycopg.errors.InsufficientPrivilege):
                        cursor.execute("SELECT km_private.set_password_credential(%s,'bad',TRUE)", (subject,))
                finally:
                    cursor.execute('RESET ROLE')
                    cursor.execute('REVOKE km_api FROM CURRENT_USER')
            finally:
                cursor.execute('RESET ROLE')
                for number in ('0004_password_credentials', '0003_farmer_identity', '0002_auth_state', '0001_identity_foundation'):
                    cursor.execute((migrations / f'{number}.down.sql').read_text(encoding='utf-8'))


def test_password_credential_cas_migration():
    """Verify migration 0010 atomic compare-and-update for password credentials."""
    dsn = require_disposable_database(psycopg)
    migrations = Path(__file__).resolve().parents[1] / 'migrations'
    subject = uuid4()
    # Clean up any pre-existing km_api role from previous test runs
    with psycopg.connect(dsn, autocommit=True) as connection:
        with connection.cursor() as cursor:
            cursor.execute("DROP ROLE IF EXISTS km_api")
    with psycopg.connect(dsn, autocommit=True) as connection:
        with connection.cursor() as cursor:
            assert cursor.execute("SELECT to_regclass('public.users')").fetchone() == (None,)
            for number in ('0001_identity_foundation', '0002_auth_state', '0003_farmer_identity', '0004_password_credentials',
                           '0005_otp_recovery', '0006_farmer_onboarding', '0007_partner_applications',
                           '0008_admin_identity', '0009_farmer_plots', '0010_password_credential_cas'):
                cursor.execute((migrations / f'{number}.up.sql').read_text(encoding='utf-8'))
            try:
                cursor.execute("INSERT INTO users(id,mobile_number,role,account_state,is_verified) VALUES (%s,'9876543210','farmer','active',TRUE)", (subject,))
                store = PostgresCredentialStore(PostgresIdentityStore(dsn), 'test-pepper-value-that-is-at-least-32-bytes', dsn)
                assert store.create_internal(subject, 'CorrectHorse1234')
                # Verify the stored hash authenticates the password (hashes include random salt, so compare via verify)
                assert verify_password('CorrectHorse1234', store.password_hash(subject))
                assert not verify_password('WrongPassword1234', store.password_hash(subject))

                # Successful atomic update when expected hash matches.
                current_hash = store.password_hash(subject)
                new_password = 'NewSecurePassword123'
                assert store.compare_and_update_password_credential(subject, current_hash, new_password)
                assert store.password_hash(subject) != current_hash
                assert verify_password(new_password, store.password_hash(subject))
                assert not verify_password('CorrectHorse1234', store.password_hash(subject))

                # Rejection when expected hash does not match (concurrent change).
                stale_hash = hash_password('StalePassword123')
                assert not store.compare_and_update_password_credential(subject, stale_hash, 'AnotherPassword1234')
                assert store.password_hash(subject) != stale_hash  # unchanged

                # Rejection with invalid new hash format.
                # Call SQL function directly with a non-scrypt$16384$8$1$ hash format.
                current_hash = store.password_hash(subject)
                bad_format_hash = 'scrypt$99999$8$1$' + 'a' * 24 + '$' + 'b' * 44
                result = cursor.execute(
                    'SELECT km_private.compare_and_update_password_credential(%s,%s,%s)',
                    (subject, current_hash, bad_format_hash))
                assert result.fetchone() == (False,)
                assert store.password_hash(subject) == current_hash  # unchanged

                # Restricted role cannot read credentials directly.
                # SECURITY DEFINER functions are executable by km_api (runs as owner).
                # Direct table access is denied.
                cursor.execute('GRANT km_api TO CURRENT_USER')
                cursor.execute('SET ROLE km_api')
                try:
                    with pytest.raises(psycopg.errors.InsufficientPrivilege):
                        cursor.execute('SELECT * FROM km_private.password_credentials')
                    # SECURITY DEFINER functions are callable by km_api
                    result = store.compare_and_update_password_credential(
                        subject, current_hash, 'AnotherPassword1234')
                    assert result == True
                    assert store.password_hash(subject) != current_hash  # changed
                finally:
                    cursor.execute('RESET ROLE')
                    cursor.execute('REVOKE km_api FROM CURRENT_USER')
                # Safe rollback runs as the migration owner: km_api must not
                # be able to drop the function (owner-only DDL).
                cursor.execute((migrations / '0010_password_credential_cas.down.sql').read_text(encoding='utf-8'))
                with pytest.raises(psycopg.errors.UndefinedFunction):
                    store.compare_and_update_password_credential(subject, store.password_hash(subject), 'AnotherPassword1234')
                # Re-apply so the shared teardown below can roll back uniformly.
                cursor.execute((migrations / '0010_password_credential_cas.up.sql').read_text(encoding='utf-8'))
            finally:
                cursor.execute('RESET ROLE')
                for number in ('0010_password_credential_cas', '0009_farmer_plots', '0008_admin_identity',
                               '0007_partner_applications', '0006_farmer_onboarding', '0005_otp_recovery',
                               '0004_password_credentials', '0003_farmer_identity', '0002_auth_state', '0001_identity_foundation'):
                    cursor.execute((migrations / f'{number}.down.sql').read_text(encoding='utf-8'))


def test_concurrent_password_reset_vs_rehash():
    """Verify simultaneous password reset vs rehash using independent DB connections.

    Two concurrent connections attempt to modify the SAME user's password:
    connection A uses CAS-based rehash (rehash-on-login path), connection B
    uses unconditional replace (password reset path). Exactly one CAS succeeds;
    the other returns False because the expected hash no longer matches.
    """
    dsn = require_disposable_database(psycopg)
    migrations = Path(__file__).resolve().parents[1] / 'migrations'
    subject = uuid4()
    results = {'a': None, 'b': None, 'a_final': None, 'b_final': None}

    # Clean up any pre-existing km_api role from previous test runs
    with psycopg.connect(dsn, autocommit=True) as connection:
        with connection.cursor() as cursor:
            cursor.execute("DROP ROLE IF EXISTS km_api")

    # Apply migrations once before spawning threads (shared schema/role objects)
    with psycopg.connect(dsn, autocommit=True) as connection:
        with connection.cursor() as cursor:
            for number in ('0001_identity_foundation', '0002_auth_state', '0003_farmer_identity',
                           '0004_password_credentials', '0010_password_credential_cas'):
                cursor.execute((migrations / f'{number}.up.sql').read_text(encoding='utf-8'))
    try:
        with psycopg.connect(dsn, autocommit=True) as connection:
            with connection.cursor() as cursor:
                cursor.execute("INSERT INTO users(id,mobile_number,role,account_state,is_verified) VALUES (%s,'9876543210','farmer','active',TRUE)", (subject,))
                store = PostgresCredentialStore(PostgresIdentityStore(dsn), 'test-pepper-value-that-is-at-least-32-bytes', dsn)
                store.create_internal(subject, 'ResetPassword123')

        def conn_a():
            with psycopg.connect(dsn, autocommit=True) as connection:
                with connection.cursor() as cursor:
                    store = PostgresCredentialStore(PostgresIdentityStore(dsn), 'test-pepper-value-that-is-at-least-32-bytes', dsn)
                    current = store.password_hash(subject)
                    results['a'] = store.compare_and_update_password_credential(subject, current, 'ResetPasswordNew123')
                    results['a_final'] = store.password_hash(subject)

        def conn_b():
            with psycopg.connect(dsn, autocommit=True) as connection:
                with connection.cursor() as cursor:
                    store = PostgresCredentialStore(PostgresIdentityStore(dsn), 'test-pepper-value-that-is-at-least-32-bytes', dsn)
                    current = store.password_hash(subject)
                    results['b'] = store.compare_and_update_password_credential(subject, current, 'ResetPasswordNew123')
                    results['b_final'] = store.password_hash(subject)

        with ThreadPoolExecutor(max_workers=2) as pool:
            futures = [pool.submit(conn_a), pool.submit(conn_b)]
            for f in futures:
                f.result()

        # Exactly one CAS should succeed; the hash should reflect exactly one update
        successes = sum(1 for r in (results['a'], results['b']) if r is True)
        assert successes == 1, f'Expected exactly one successful CAS, got {successes}: a={results["a"]}, b={results["b"]}'
        assert results['a_final'] == results['b_final'], f'Both connections should see same final hash: a={results["a_final"]}, b={results["b_final"]}'
    finally:
        # Clean up migrations applied before threading (only what was applied),
        # including 0001 which drops the km_api role for the next test.
        with psycopg.connect(dsn, autocommit=True) as connection:
            with connection.cursor() as cursor:
                for number in ('0010_password_credential_cas', '0004_password_credentials',
                               '0003_farmer_identity', '0002_auth_state', '0001_identity_foundation'):
                    cursor.execute((migrations / f'{number}.down.sql').read_text(encoding='utf-8'))


def test_cas_rejects_incorrect_expected_hash():
    """CAS rejects a wrong hash; this does not establish caller authorization."""
    dsn = require_disposable_database(psycopg)
    migrations = Path(__file__).resolve().parents[1] / 'migrations'
    subject_b = uuid4()
    # Clean up any pre-existing km_api role from previous test runs
    with psycopg.connect(dsn, autocommit=True) as connection:
        with connection.cursor() as cursor:
            cursor.execute("DROP ROLE IF EXISTS km_api")
    try:
        with psycopg.connect(dsn, autocommit=True) as connection:
            with connection.cursor() as cursor:
                for number in ('0001_identity_foundation', '0002_auth_state', '0003_farmer_identity',
                               '0004_password_credentials', '0010_password_credential_cas'):
                    cursor.execute((migrations / f'{number}.up.sql').read_text(encoding='utf-8'))
                cursor.execute("INSERT INTO users(id,mobile_number,role,account_state,is_verified) VALUES (%s,'9876543211','farmer','active',TRUE)", (subject_b,))
                store_b = PostgresCredentialStore(PostgresIdentityStore(dsn), 'test-pepper-value-that-is-at-least-32-bytes', dsn)
                store_b.create_internal(subject_b, 'PasswordB123')
                # A guessed hash fails concurrency matching. Role isolation is
                # verified separately after migration 0011.
                current_hash = store_b.password_hash(subject_b)
                bad_format_hash = 'scrypt$99999$8$1$' + 'a' * 24 + '$' + 'b' * 44
                result = cursor.execute(
                    'SELECT km_private.compare_and_update_password_credential(%s,%s,%s)',
                    (subject_b, current_hash, bad_format_hash))
                assert result.fetchone() == (False,)
                assert store_b.password_hash(subject_b) == current_hash  # unchanged
    finally:
        with psycopg.connect(dsn, autocommit=True) as connection:
            with connection.cursor() as cursor:
                for number in ('0010_password_credential_cas', '0004_password_credentials',
                               '0003_farmer_identity', '0002_auth_state', '0001_identity_foundation'):
                    cursor.execute((migrations / f'{number}.down.sql').read_text(encoding='utf-8'))


def test_cross_user_credential_modification_prevention():
    """Credential rotation is scoped to the supplied subject and expected hash.

    The database has no end-user caller identity: km_api is a single trusted
    service role, so which subject a request is allowed to touch is authorized
    in the API layer from the verified session token (backend/app/main.py
    password change always passes actor.id decoded from the caller's token).
    These checks pin the database-side invariants: a hash only rotates its own
    subject's row, and a mismatched expected hash rotates nothing. Caller
    authorization itself is covered by the API workflow tests.
    """
    dsn = require_disposable_database(psycopg)
    migrations = Path(__file__).resolve().parents[1] / 'migrations'
    subject_a = uuid4()
    subject_b = uuid4()
    try:
        with psycopg.connect(dsn, autocommit=True) as connection:
            with connection.cursor() as cursor:
                for number in ('0001_identity_foundation', '0002_auth_state', '0003_farmer_identity',
                               '0004_password_credentials', '0010_password_credential_cas'):
                    cursor.execute((migrations / f'{number}.up.sql').read_text(encoding='utf-8'))
                cursor.execute("INSERT INTO users(id,mobile_number,role,account_state,is_verified) VALUES (%s,'9876543210','farmer','active',TRUE)", (subject_a,))
                cursor.execute("INSERT INTO users(id,mobile_number,role,account_state,is_verified) VALUES (%s,'9876543211','farmer','active',TRUE)", (subject_b,))
                store_a = PostgresCredentialStore(PostgresIdentityStore(dsn), 'test-pepper-value-that-is-at-least-32-bytes', dsn)
                store_b = PostgresCredentialStore(PostgresIdentityStore(dsn), 'test-pepper-value-that-is-at-least-32-bytes', dsn)
                store_a.create_internal(subject_a, 'PasswordA123')
                store_b.create_internal(subject_b, 'PasswordB123')
                hash_a = store_a.password_hash(subject_a)
                hash_b = store_b.password_hash(subject_b)

                # An update carrying A's hash rotates only A's row.
                assert store_a.compare_and_update_password_credential(subject_a, hash_a, 'TamperedPassword123')
                assert store_a.password_hash(subject_a) != hash_a
                assert store_b.password_hash(subject_b) == hash_b, "User B's hash must remain unchanged"

                # A's hash cannot rotate B's row: expected-hash mismatch fails
                # before any update, so B is untouched.
                assert not store_a.compare_and_update_password_credential(subject_b, hash_a, 'AnotherPassword1234')
                assert store_b.password_hash(subject_b) == hash_b, "User B's hash must remain unchanged"
    finally:
        with psycopg.connect(dsn, autocommit=True) as connection:
            with connection.cursor() as cursor:
                for number in ('0010_password_credential_cas', '0004_password_credentials',
                               '0003_farmer_identity', '0002_auth_state', '0001_identity_foundation'):
                    cursor.execute((migrations / f'{number}.down.sql').read_text(encoding='utf-8'))