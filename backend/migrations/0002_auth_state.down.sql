-- Disposable local/staging rollback only; deletes auth state records.
BEGIN;
-- Functions created by 0002
REVOKE ALL ON FUNCTION km_private.create_session(UUID, TEXT, INTEGER),
    km_private.session_active(UUID, UUID),
    km_private.rotate_session(UUID, TEXT, TEXT, INTEGER),
    km_private.revoke_session(UUID),
    km_private.revoke_user_sessions(UUID),
    km_private.issue_otp(TEXT, TEXT, TEXT, TEXT),
    km_private.consume_otp(TEXT, TEXT, TEXT) FROM PUBLIC;
DROP FUNCTION km_private.create_session(UUID, TEXT, INTEGER);
DROP FUNCTION km_private.session_active(UUID, UUID);
DROP FUNCTION km_private.rotate_session(UUID, TEXT, TEXT, INTEGER);
DROP FUNCTION km_private.revoke_session(UUID);
DROP FUNCTION km_private.revoke_user_sessions(UUID);
DROP FUNCTION km_private.issue_otp(TEXT, TEXT, TEXT, TEXT);
DROP FUNCTION km_private.consume_otp(TEXT, TEXT, TEXT);

-- Tables created by 0002
DROP TABLE auth_security_events;
DROP TABLE auth_otp_requests;
DROP TABLE auth_otp_challenges;
DROP TABLE auth_refresh_history;
DROP TABLE auth_sessions;
COMMIT;
