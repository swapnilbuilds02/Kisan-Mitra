-- Disposable database rollback only. Do not run where real Admin identities exist.
BEGIN;
DROP FUNCTION km_private.consume_admin_login_otp(UUID,TEXT,UUID,TEXT);
DROP FUNCTION km_private.admin_auth_attempt(TEXT,TEXT,TEXT);
DROP FUNCTION km_private.create_admin_session(UUID,TEXT,INTEGER);
DROP FUNCTION km_private.issue_admin_reset_otp(TEXT,TEXT,TEXT,TEXT,UUID);
DROP FUNCTION km_private.consume_admin_verification_otp(UUID,TEXT,TEXT,TEXT);
DROP FUNCTION km_private.admin_active(UUID);
DROP FUNCTION km_private.admin_provisioning_candidate(TEXT);
DROP FUNCTION km_private.activate_admin(TEXT,TEXT);
DROP FUNCTION km_private.prepare_admin(TEXT,TEXT,UUID,BOOLEAN);
DROP TABLE km_private.admin_auth_limits;
DROP TABLE km_private.admin_onboarding_authorizations;
DROP TABLE km_private.admin_provisioning;
COMMIT;
