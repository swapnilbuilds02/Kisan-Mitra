-- Add atomic compare-and-update for password credential rotation.
-- Apply after 0009, as migration owner.
BEGIN;

CREATE FUNCTION km_private.compare_and_update_password_credential(
    subject UUID,
    expected_hash TEXT,
    new_hash TEXT
) RETURNS BOOLEAN LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, public, km_private SET row_security = off AS $$
BEGIN
    IF new_hash !~ '^scrypt\$16384\$8\$1\$' OR length(new_hash) > 512 THEN
        RETURN FALSE;
    END IF;
    -- Atomic compare-and-update: only rotates if the stored hash still
    -- matches the expected value read at login time. Prevents a concurrent
    -- password reset or change from being silently overwritten by rehash.
    UPDATE km_private.password_credentials
    SET password_hash = new_hash, updated_at = now()
    WHERE user_id = subject AND password_hash = expected_hash;
    IF NOT FOUND THEN RETURN FALSE; END IF;
    INSERT INTO public.audit_logs(actor_user_id, action, target_entity, target_id, reason)
    VALUES (subject, 'PASSWORD_CREDENTIAL_REHASHED', 'users', subject,
            'atomic compare-and-update on login');
    RETURN TRUE;
END $$;
REVOKE ALL ON FUNCTION km_private.compare_and_update_password_credential(UUID,TEXT,TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION km_private.compare_and_update_password_credential(UUID,TEXT,TEXT) TO km_api;

COMMIT;
