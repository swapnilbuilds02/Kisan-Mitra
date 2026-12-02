-- Disposable database rollback only. Do not run where real credentials exist.
BEGIN;
DROP FUNCTION km_private.compare_and_update_password_credential(UUID,TEXT,TEXT);
COMMIT;
