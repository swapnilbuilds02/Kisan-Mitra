"""Disposable PostgreSQL verification for additive password storage and grants."""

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
                initial = hash_password('CorrectHorse1234')
                assert store.create_internal(subject, 'CorrectHorse1234')
                assert store.password_hash(subject) == initial

                # Successful atomic update when expected hash matches.
                new_password = 'NewSecurePassword123'
                new_hash = hash_password(new_password)
                assert store.compare_and_update_password_credential(subject, initial, new_password)
                assert store.password_hash(subject) == new_hash
                assert verify_password(new_password, store.password_hash(subject))
                assert not verify_password('CorrectHorse1234', store.password_hash(subject))

                # Rejection when expected hash does not match (concurrent change).
                stale_hash = hash_password('StalePassword123')
                assert not store.compare_and_update_password_credential(subject, stale_hash, 'AnotherPassword1234')
                assert store.password_hash(subject) == new_hash  # unchanged

                # Rejection with invalid new hash format.
                assert not store.compare_and_update_password_credential(subject, new_hash, 'weak')

                # Restricted role cannot read credentials directly.
                cursor.execute('GRANT km_api TO CURRENT_USER')
                cursor.execute('SET ROLE km_api')
                try:
                    with pytest.raises(psycopg.errors.InsufficientPrivilege):
                        cursor.execute('SELECT * FROM km_private.password_credentials')
                    with pytest.raises(psycopg.errors.InsufficientPrivilege):
                        cursor.execute("SELECT km_private.compare_and_update_password_credential(%s,'bad','weak')", (subject,))
                finally:
                    cursor.execute('RESET ROLE')
                    cursor.execute('REVOKE km_api FROM CURRENT_USER')

                # Safe rollback: migration 0010 down removes the function.
                cursor.execute((migrations / '0010_password_credential_cas.down.sql').read_text(encoding='utf-8'))
                with pytest.raises(psycopg.errors.UndefinedFunction):
                    store.compare_and_update_password_credential(subject, new_hash, 'AnotherPassword1234')
            finally:
                cursor.execute('RESET ROLE')
                for number in ('0010_password_credential_cas', '0009_farmer_plots', '0008_admin_identity',
                               '0007_partner_applications', '0006_farmer_onboarding', '0005_otp_recovery',
                               '0004_password_credentials', '0003_farmer_identity', '0002_auth_state', '0001_identity_foundation'):
                    cursor.execute((migrations / f'{number}.down.sql').read_text(encoding='utf-8'))
