"""Farmer claim and pre-registration checks on an isolated localhost database."""

from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from uuid import uuid4

import pytest

psycopg = pytest.importorskip("psycopg")
from backend.tests.postgres_test_guard import require_disposable_database

from backend.app.identity import PostgresIdentityStore
from backend.app.auth import AuthWorkflow, AuthenticationError
from backend.app.postgres_auth import PostgresOtpProvider, PostgresSessionStore
from backend.app.farmer_onboarding import PostgresFarmerOnboarding
from backend.tests.key_material import token_service


class RecordingSender:
    def __init__(self):
        self.sent = []

    def send(self, mobile, code):
        self.sent.append((mobile, code))

    def ready(self):
        return True


def test_farmer_claim_is_atomic_and_audited():
    """Test that concurrent OTP verification for farmer account claim is atomic:
    exactly one verification succeeds, creates one onboarding authorization,
    and the OTP is consumed so replay is rejected.
    Then complete onboarding through the approved workflow."""
    dsn = require_disposable_database(psycopg)
    migrations = Path(__file__).resolve().parents[1] / "migrations"
    admin_id = uuid4()
    with psycopg.connect(dsn, autocommit=True) as connection:
        with connection.cursor() as cursor:
            assert cursor.execute("SELECT to_regclass('public.users')").fetchone() == (None,)
            assert cursor.execute("SELECT 1 FROM pg_roles WHERE rolname='km_api'").fetchone() is None
            cursor.execute((migrations / "0001_identity_foundation.up.sql").read_text(encoding="utf-8"))
            try:
                cursor.execute((migrations / "0002_auth_state.up.sql").read_text(encoding="utf-8"))
                try:
                    cursor.execute((migrations / "0003_farmer_identity.up.sql").read_text(encoding="utf-8"))
                    try:
                        cursor.execute((migrations / "0004_password_credentials.up.sql").read_text(encoding="utf-8"))
                        try:
                            cursor.execute((migrations / "0005_otp_recovery.up.sql").read_text(encoding="utf-8"))
                            try:
                                cursor.execute((migrations / "0006_farmer_onboarding.up.sql").read_text(encoding="utf-8"))
                                try:
                                    cursor.execute("INSERT INTO users(id,mobile_number,role,account_state,is_verified) VALUES (%s,'9876543200','admin','active',TRUE)", (admin_id,))
                                    identities = PostgresIdentityStore(dsn)
                                    prepared = identities.prepare_farmer("9876543210", admin_id, "Owner registration request")
                                    assert identities.prepare_farmer("9876543210", admin_id, "Owner registration request") == prepared
                                    cursor.execute("SELECT is_verified, account_state FROM users WHERE id=%s", (prepared,))
                                    assert cursor.fetchone() == (False, "pending_approval")

                                    sender = RecordingSender()
                                    otp = PostgresOtpProvider(dsn, "local-test-pepper-32-bytes-minimum-value", sender)
                                    # Use onboarding flow (ACCOUNT_CLAIM) for farmer in pending_approval state
                                    # Bind the ACCOUNT_CLAIM challenge to the prepared farmer UUID (subject=prepared)
                                    challenge_id = otp.request_purpose("9876543210", "127.0.0.1", "ACCOUNT_CLAIM", prepared)
                                    assert challenge_id is not None
                                    assert len(sender.sent) == 1
                                    code = sender.sent[0][1]
                                    code_digest = otp._hash("otp", f"ONBOARDING:9876543210:{code}")
                                    # Generate independent authorization digests for concurrent verification attempts
                                    auth_digest_1 = otp._hash("auth", f"auth1:{code}")
                                    auth_digest_2 = otp._hash("auth", f"auth2:{code}")
                                    with ThreadPoolExecutor(max_workers=2) as executor:
                                        futures = [
                                            executor.submit(otp.verify_onboarding, challenge_id, "9876543210", code, auth_digest_1),
                                            executor.submit(otp.verify_onboarding, challenge_id, "9876543210", code, auth_digest_2),
                                        ]
                                        outcomes = []
                                        for future in futures:
                                            try:
                                                outcomes.append(future.result())
                                            except Exception:
                                                outcomes.append(False)
                                    # Exactly one should return True, one False
                                    assert sum(1 for o in outcomes if o is True) == 1
                                    assert sum(1 for o in outcomes if o is False) == 1

                                    # Verify exactly one onboarding authorization was created
                                    cursor.execute("SELECT count(*) FROM km_private.farmer_onboarding_authorizations WHERE mobile_number='9876543210' AND consumed_at IS NULL")
                                    assert cursor.fetchone() == (1,)

                                    # Verify OTP replay is rejected (challenge consumed)
                                    replay_auth = otp._hash("auth", f"replay:{code}")
                                    replay_result = otp.verify_onboarding(challenge_id, "9876543210", code, replay_auth)
                                    assert replay_result is False

                                    # Complete onboarding through approved password/profile/consent workflow
                                    # Insert a consent document first
                                    cursor.execute("INSERT INTO km_private.consent_documents(document_id,version,approved_for_use) VALUES ('terms','v1',TRUE)")
                                    # Get the authorization digest that was created
                                    cursor.execute("SELECT token_hash FROM km_private.farmer_onboarding_authorizations WHERE mobile_number='9876543210' AND consumed_at IS NULL")
                                    auth_row = cursor.fetchone()
                                    assert auth_row is not None
                                    authorization_digest = auth_row[0]

                                    onboarding = PostgresFarmerOnboarding(identities, dsn)
                                    completed_id = onboarding.complete(
                                        authorization_digest, "TestPassword123!",
                                        {
                                            "full_name": "Test Farmer",
                                            "preferred_language": "mr",
                                            "village": "Test Village",
                                            "taluka": "Test Taluka",
                                            "district": "Test District",
                                            "state": "Maharashtra",
                                            "pincode": "400001",
                                            "consent_document_id": "terms",
                                            "consent_version": "v1"
                                        }
                                    )
                                    assert completed_id is not None
                                    assert completed_id == prepared  # Original farmer ID preserved

                                    # Verify final state
                                    cursor.execute("SELECT count(*) FROM users WHERE mobile_number='9876543210'")
                                    assert cursor.fetchone() == (1,)
                                    cursor.execute("SELECT is_verified, account_state FROM users WHERE id=%s", (prepared,))
                                    assert cursor.fetchone() == (True, "active")

                                    # Verify exactly one password credential, farmer profile, consent record
                                    cursor.execute("SELECT count(*) FROM km_private.password_credentials WHERE user_id=%s", (prepared,))
                                    assert cursor.fetchone() == (1,)
                                    cursor.execute("SELECT count(*) FROM public.farmer_profiles WHERE user_id=%s", (prepared,))
                                    assert cursor.fetchone() == (1,)
                                    cursor.execute("SELECT count(*) FROM public.farmer_consents WHERE user_id=%s", (prepared,))
                                    assert cursor.fetchone() == (1,)

                                    # Verify expected audit events
                                    cursor.execute("SELECT action, count(*) FROM audit_logs WHERE action IN ('FARMER_PREPARED','FARMER_ONBOARDED','FARMER_PREPARE_EXISTING') GROUP BY action")
                                    audit_counts = dict(cursor.fetchall())
                                    assert audit_counts.get("FARMER_PREPARED") == 1
                                    assert audit_counts.get("FARMER_ONBOARDED") == 1
                                    assert audit_counts.get("FARMER_PREPARE_EXISTING") == 1

                                    # Test self-registration path (new mobile)
                                    with ThreadPoolExecutor(max_workers=2) as executor:
                                        futures = [executor.submit(identities.claim_farmer, "9876543211") for _ in range(2)]
                                        new_claims = [future.result() for future in futures]
                                    assert len({actor.id for actor in new_claims}) == 1
                                    assert identities.claim_farmer("9876543200") is None  # admin mobile cannot be claimed
                                    with pytest.raises(Exception):
                                        identities.prepare_farmer("9876543212", prepared, "Unauthorized request")

                                    cursor.execute("GRANT km_api TO CURRENT_USER")
                                    cursor.execute("GRANT SELECT ON users TO km_api")
                                    cursor.execute("SET ROLE km_api")
                                    try:
                                        assert cursor.execute("SELECT count(*) FROM users").fetchone() == (0,)
                                        with pytest.raises(psycopg.errors.InsufficientPrivilege):
                                            cursor.execute("UPDATE users SET is_verified=FALSE WHERE id=%s", (prepared,))
                                    finally:
                                        cursor.execute("RESET ROLE")
                                        cursor.execute("REVOKE SELECT ON users FROM km_api")
                                        cursor.execute("REVOKE km_api FROM CURRENT_USER")
                                finally:
                                    cursor.execute((migrations / "0006_farmer_onboarding.down.sql").read_text(encoding="utf-8"))
                            finally:
                                cursor.execute((migrations / "0005_otp_recovery.down.sql").read_text(encoding="utf-8"))
                        finally:
                            cursor.execute((migrations / "0004_password_credentials.down.sql").read_text(encoding="utf-8"))
                    finally:
                        cursor.execute((migrations / "0003_farmer_identity.down.sql").read_text(encoding="utf-8"))
                finally:
                    cursor.execute((migrations / "0002_auth_state.down.sql").read_text(encoding="utf-8"))
            finally:
                cursor.execute((migrations / "0001_identity_foundation.down.sql").read_text(encoding="utf-8"))
