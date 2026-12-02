"""Guarded live PostgreSQL verification for the D3-02 auth role split."""

from pathlib import Path
from uuid import uuid4

import pytest

psycopg = pytest.importorskip('psycopg')
from psycopg import sql

from backend.app.passwords import hash_password
from backend.tests.postgres_test_guard import require_disposable_database


def test_auth_service_role_denies_api_credential_access():
    dsn = require_disposable_database(psycopg)
    migrations = Path(__file__).resolve().parents[1] / 'migrations'
    names = ('0001_identity_foundation', '0002_auth_state', '0003_farmer_identity',
             '0004_password_credentials', '0005_otp_recovery', '0006_farmer_onboarding',
             '0007_partner_applications', '0008_admin_identity', '0009_farmer_plots',
             '0010_password_credential_cas', '0011_auth_service_role')
    subject = uuid4()
    api_login = 'km_d302_api_' + uuid4().hex[:10]
    auth_login = 'km_d302_auth_' + uuid4().hex[:10]
    original_hash = hash_password('OriginalPassword123')
    replacement_hash = hash_password('ReplacementPassword123')

    with psycopg.connect(dsn, autocommit=True) as owner:
        with owner.cursor() as cursor:
            for name in names:
                cursor.execute((migrations / f'{name}.up.sql').read_text(encoding='utf-8'))
            try:
                cursor.execute("INSERT INTO users(id,mobile_number,role,account_state,is_verified) VALUES (%s,'9876543231','farmer','active',TRUE)", (subject,))
                cursor.execute('SELECT km_private.set_password_credential(%s,%s,FALSE)', (subject, original_hash))
                cursor.execute(sql.SQL('CREATE ROLE {} LOGIN').format(sql.Identifier(api_login)))
                cursor.execute(sql.SQL('CREATE ROLE {} LOGIN').format(sql.Identifier(auth_login)))
                cursor.execute(sql.SQL('GRANT km_api TO {}').format(sql.Identifier(api_login)))
                cursor.execute(sql.SQL('GRANT km_auth TO {}').format(sql.Identifier(auth_login)))

                with psycopg.connect(dsn, autocommit=True) as api_connection:
                    with api_connection.cursor() as api_cursor:
                        api_cursor.execute(sql.SQL('SET SESSION AUTHORIZATION {}').format(sql.Identifier(api_login)))
                        with pytest.raises(psycopg.errors.InsufficientPrivilege):
                            api_cursor.execute('SELECT km_private.read_password_credential(%s)', (subject,))
                        with pytest.raises(psycopg.errors.InsufficientPrivilege):
                            api_cursor.execute('SELECT km_private.compare_and_update_password_credential(%s,%s,%s)',
                                               (subject, original_hash, replacement_hash))
                        with pytest.raises(psycopg.errors.InsufficientPrivilege):
                            api_cursor.execute('SELECT km_private.create_password_session(%s,%s,%s,%s)',
                                               (subject, 'a' * 64, 60, original_hash))
                        with pytest.raises(psycopg.errors.InsufficientPrivilege):
                            api_cursor.execute('SELECT km_private.issue_otp(%s,%s,%s,%s)',
                                               ('9876543231', 'a' * 64, 'b' * 64, 'c' * 64))
                        for signature in (
                            'km_private.complete_password_reset(text,text)',
                            'km_private.change_password_credential(uuid,text,text)',
                            'km_private.complete_farmer_onboarding(text,text,text,text,text,text,text,text,text,text,text)',
                            'km_private.activate_admin(text,text)',
                            'km_private.complete_partner_application(text,text,text,text,text,text,text,text,text,text,text,text,text,text,text,text)',
                        ):
                            assert api_cursor.execute('SELECT has_function_privilege(current_user,%s,%s)',
                                                      (signature, 'EXECUTE')).fetchone() == (False,)
                        with pytest.raises(psycopg.errors.InsufficientPrivilege):
                            api_cursor.execute('SET ROLE km_auth')

                with psycopg.connect(dsn, autocommit=True) as auth_connection:
                    with auth_connection.cursor() as auth_cursor:
                        auth_cursor.execute(sql.SQL('SET SESSION AUTHORIZATION {}').format(sql.Identifier(auth_login)))
                        with pytest.raises(psycopg.errors.InsufficientPrivilege):
                            auth_cursor.execute('SELECT * FROM km_private.password_credentials')
                        assert auth_cursor.execute('SELECT km_private.read_password_credential(%s)', (subject,)).fetchone() == (original_hash,)
                        assert auth_cursor.execute('SELECT km_private.compare_and_update_password_credential(%s,%s,%s)',
                                                   (subject, original_hash, replacement_hash)).fetchone() == (True,)
                        session_id = auth_cursor.execute('SELECT km_private.create_password_session(%s,%s,%s,%s)',
                                                         (subject, 'b' * 64, 60, replacement_hash)).fetchone()[0]
                        assert session_id is not None
                        assert auth_cursor.execute('SELECT km_private.session_active(%s,%s)', (subject, session_id)).fetchone() == (True,)
                        auth_cursor.execute('SELECT km_private.revoke_session(%s)', (session_id,))
                        assert auth_cursor.execute('SELECT km_private.session_active(%s,%s)', (subject, session_id)).fetchone() == (False,)
            finally:
                for login, role in ((api_login, 'km_api'), (auth_login, 'km_auth')):
                    cursor.execute(sql.SQL('REVOKE {} FROM {}').format(sql.Identifier(role), sql.Identifier(login)))
                    cursor.execute(sql.SQL('DROP ROLE {}').format(sql.Identifier(login)))
                cursor.execute((migrations / '0011_auth_service_role.down.sql').read_text(encoding='utf-8'))
                cursor.execute('DROP ROLE km_auth')
                for name in reversed(names[:-1]):
                    cursor.execute((migrations / f'{name}.down.sql').read_text(encoding='utf-8'))
