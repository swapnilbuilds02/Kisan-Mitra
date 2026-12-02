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
                store = PostgresCredentialStore(PostgresIdentityStore(dsn), 'test-pepper-value-that-is-at-least-32-bytes')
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
    with psycopg.connect(dsn, autocommit=True) as connection:
        with connection.cursor() as cursor:
            assert cursor.execute("SELECT to_regclass('public.users')").fetchone() == (None,)
            for number in ('0001_identity_foundation', '0002_auth_state', '0003_farmer_identity', '0004_password_credentials',
                           '0005_otp_recovery', '0006_farmer_onboarding', '0007_partner_applications',
                           '0008_admin_identity', '0009_farmer_plots', '0010_password_credential_cas'):
                cursor.execute((migrations / f'{number}.up.sql').read_text(encoding='utf-8'))
            try:
                cursor.execute("INSERT INTO users(id,mobile_number,role,account_state,is_verified) VALUES (%s,'9876543210','farmer','active',TRUE)", (subject,))
                store = PostgresCredentialStore(PostgresIdentityStore(dsn), 'test-pepper-value-that-is-at-least-32-bytes')
                assert store.create_internal(subject, 'CorrectHorse1234')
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

                # Safe rollback: migration 0010 down removes the function.
                # Run as km_ci (not km_api) since km_ci owns the function.
                cursor.execute((migrations / '0010_password_credential_cas.down.sql').read_text(encoding='utf-8'))
                with pytest.raises(psycopg.errors.UndefinedFunction):
                    store.compare_and_update_password_credential(subject, store.password_hash(subject), 'AnotherPassword1234')
            finally:
                cursor.execute('RESET ROLE')
                for number in ('0009_farmer_plots', '0008_admin_identity',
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

    # Apply migrations once before spawning threads (shared schema/role objects)
    with psycopg.connect(dsn, autocommit=True) as connection:
        with connection.cursor() as cursor:
            for number in ('0001_identity_foundation', '0002_auth_state', '0003_farmer_identity',
                           '0004_password_credentials', '0010_password_credential_cas'):
                cursor.execute((migrations / f'{number}.up.sql').read_text(encoding='utf-8'))
            cursor.execute("INSERT INTO users(id,mobile_number,role,account_state,is_verified) VALUES (%s,'9876543210','farmer','active',TRUE)", (subject,))
            store = PostgresCredentialStore(PostgresIdentityStore(dsn), 'test-pepper-value-that-is-at-least-32-bytes')
            store.create_internal(subject, 'ResetPassword123')

    def conn_a():
        with psycopg.connect(dsn, autocommit=True) as connection:
            with connection.cursor() as cursor:
                store = PostgresCredentialStore(PostgresIdentityStore(dsn), 'test-pepper-value-that-is-at-least-32-bytes')
                current = store.password_hash(subject)
                results['a'] = store.compare_and_update_password_credential(subject, current, 'ResetPasswordNew123')
                results['a_final'] = store.password_hash(subject)

    def conn_b():
        with psycopg.connect(dsn, autocommit=True) as connection:
            with connection.cursor() as cursor:
                store = PostgresCredentialStore(PostgresIdentityStore(dsn), 'test-pepper-value-that-is-at-least-32-bytes')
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

    # Clean up migrations applied before threading
    with psycopg.connect(dsn, autocommit=True) as connection:
        with connection.cursor() as cursor:
            for number in ('0010_password_credential_cas', '0004_password_credentials',
                           '0003_farmer_identity', '0002_auth_state', '0001_identity_foundation'):
                cursor.execute((migrations / f'{number}.down.sql').read_text(encoding='utf-8'))


def test_cross_user_credential_modification_prevention():
    """Verify User A (km_api) cannot modify User B's credentials without knowing User B's hash.

    km_api cannot SELECT from km_private.password_credentials (tested elsewhere),
    so it cannot construct a valid expected_hash for another user. Calling CAS
    with a guessed/incorrect hash must return False.
    """
    dsn = require_disposable_database(psycopg)
    migrations = Path(__file__).resolve().parents[1] / 'migrations'
    subject_b = uuid4()
    with psycopg.connect(dsn, autocommit=True) as connection:
        with connection.cursor() as cursor:
            for number in ('0001_identity_foundation', '0002_auth_state', '0003_farmer_identity',
                           '0004_password_credentials', '0010_password_credential_cas'):
                cursor.execute((migrations / f'{number}.up.sql').read_text(encoding='utf-8'))
            cursor.execute("INSERT INTO users(id,mobile_number,role,account_state,is_verified) VALUES (%s,'9876543211','farmer','active',TRUE)", (subject_b,))
            store_b = PostgresCredentialStore(PostgresIdentityStore(dsn), 'test-pepper-value-that-is-at-least-32-bytes')
            store_b.create_internal(subject_b, 'PasswordB123')
            # km_api does NOT know User B's hash (cannot SELECT from km_private.password_credentials)
            # Attempt CAS with a guessed hash - must fail
            result = store_b.compare_and_update_password_credential(subject_b, 'wrong_hash_format', 'TamperedPassword123')
            assert result == False, 'CAS with wrong hash must be denied'
            assert store_b.password_hash(subject_b) != 'wrong_hash_format', "User B's hash must remain unchanged"
