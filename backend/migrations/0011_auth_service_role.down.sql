-- Security rollback is deliberately fail-closed: it removes km_auth execution
-- without restoring the old km_api grants. Restore service via a reviewed
-- forward migration after confirming the replacement authorization boundary.
BEGIN;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA km_private FROM km_auth;
REVOKE USAGE ON SCHEMA km_private FROM km_auth;
-- Keep the NOLOGIN role: operator-created login memberships may depend on it.
COMMIT;
