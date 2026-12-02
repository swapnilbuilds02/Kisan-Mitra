-- D3-02: separate credential/OTP/session authority from the general API role.
-- Apply as the same migration owner that owns the existing SECURITY DEFINER functions.
-- Runtime login memberships and passwords are provisioned out of band.
BEGIN;

CREATE ROLE km_auth NOLOGIN NOINHERIT;
REVOKE km_auth FROM km_api;
REVOKE km_api FROM km_auth;
REVOKE CREATE ON SCHEMA public FROM PUBLIC, km_api, km_auth;
REVOKE ALL ON SCHEMA km_private FROM PUBLIC;
GRANT USAGE ON SCHEMA km_private TO km_auth;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA km_private FROM PUBLIC;

DO $migration$
DECLARE
    restricted_names TEXT[] := ARRAY[
        'claim_farmer', 'farmer_onboarding_target', 'complete_farmer_onboarding',
        'partner_registration_eligible', 'complete_partner_application',
        'admin_provisioning_candidate', 'activate_admin',
        'create_session', 'session_active', 'rotate_session', 'revoke_session',
        'revoke_user_sessions', 'issue_otp', 'consume_otp', 'issue_purpose_otp',
        'consume_reset_otp', 'consume_onboarding_otp', 'issue_partner_otp',
        'consume_partner_registration_otp', 'consume_partner_login_otp',
        'issue_partner_reset_otp', 'consume_admin_verification_otp',
        'consume_admin_login_otp', 'issue_admin_reset_otp',
        'password_login_attempt', 'admin_auth_attempt', 'read_password_credential',
        'compare_and_update_password_credential', 'complete_password_reset',
        'change_password_credential', 'create_password_session',
        'create_partner_session', 'create_admin_session'
    ];
    function_name TEXT;
    function_row RECORD;
BEGIN
    FOREACH function_name IN ARRAY restricted_names LOOP
        IF NOT EXISTS (
            SELECT 1 FROM pg_proc p
            WHERE p.pronamespace = 'km_private'::regnamespace AND p.proname = function_name
        ) THEN
            RAISE EXCEPTION 'Required authentication function missing: %', function_name;
        END IF;
    END LOOP;
    FOR function_row IN
        SELECT p.oid, p.proowner, p.prosecdef FROM pg_proc p
        WHERE p.pronamespace = 'km_private'::regnamespace
          AND p.proname = ANY(restricted_names)
    LOOP
        IF pg_get_userbyid(function_row.proowner) <> current_user OR NOT function_row.prosecdef THEN
            RAISE EXCEPTION 'Authentication function ownership/security mismatch: %', function_row.oid::regprocedure;
        END IF;
        EXECUTE format('ALTER FUNCTION %s SET search_path = pg_catalog, public, km_private', function_row.oid::regprocedure);
        EXECUTE format('REVOKE ALL ON FUNCTION %s FROM PUBLIC, km_api', function_row.oid::regprocedure);
        EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO km_auth', function_row.oid::regprocedure);
    END LOOP;
    IF pg_has_role('km_api', 'km_auth', 'MEMBER') OR pg_has_role('km_auth', 'km_api', 'MEMBER') THEN
        RAISE EXCEPTION 'km_api and km_auth must not have role membership';
    END IF;
END
$migration$;

COMMIT;
