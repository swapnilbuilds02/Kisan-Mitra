-- Disposable test rollback only. Revoke role membership before dropping 0001.
BEGIN;
-- Functions created by 0001
REVOKE ALL ON FUNCTION km_private.lookup_actor(UUID) FROM PUBLIC;
REVOKE ALL ON FUNCTION km_private.lookup_actor_by_mobile(TEXT) FROM PUBLIC;
DROP FUNCTION km_private.lookup_actor(UUID);
DROP FUNCTION km_private.lookup_actor_by_mobile(TEXT);

-- Tables created by 0001
DROP TABLE audit_logs;
DROP TABLE partner_profiles;
DROP TABLE farmer_profiles;
DROP TABLE users;

-- Role and schema created by 0001
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA km_private FROM km_api;
REVOKE USAGE ON SCHEMA km_private FROM km_api;
DROP ROLE IF EXISTS km_api;
DROP SCHEMA km_private;

-- Enum types created by 0001
DROP TYPE account_state_enum;
DROP TYPE account_tier_enum;
DROP TYPE user_role_enum;
COMMIT;
