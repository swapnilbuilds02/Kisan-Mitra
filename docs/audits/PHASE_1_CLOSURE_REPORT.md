# Phase 1 closure report

**Date:** 2026-12-03
**Repository checkpoint base:** `e39fcf9` (this report's findings are committed on top of it)
**Scope:** Phase 1A–1F, admin provisioning/authentication, and Phase 2A source reviewed against the actual repository; every previously skipped PostgreSQL test executed; verified defects fixed; frontend checks run.

## Classification

**COMPLETE WITH EXTERNAL PRODUCTION BLOCKERS**

Rationale: every Phase 1 gate that can be implemented and verified in this environment now passes with executed evidence — including all 14 guarded PostgreSQL integration tests, the full backend suite, web production build, mobile type check, prior-session live auth E2E and route audits, and a green 4-job CI run on the pushed commit. The remaining open items are external (SMS/OTP provider, production consent wording, production key/database provisioning, physical device, owner decisions DEC-001…DEC-005) or explicitly deferred by the approved roadmap (relationship engine → Phase 4). No critical implementation or security defect remains open.

## Evidence summary

| Check | Result | When / how |
| --- | --- | --- |
| Backend unit + API suite (no database) | **163 passed, 14 skipped, 0 failed** | `python -m pytest backend/tests -q`, 2026-12-03 |
| Backend suite incl. guarded PostgreSQL tests | **177 passed, 0 skipped, 0 failed** (110 s) | Disposable cluster PostgreSQL 16.16 at `127.0.0.1:55432`, DB `km_test_km` marked `KISAN_MITRA_DISPOSABLE_TEST_ONLY`, `KM_ALLOW_DISPOSABLE_DB_TESTS=YES` |
| Post-run cluster hygiene | 0 `km_*` roles, 0 tables in `public`+`km_private` | Verified after full run; database and cluster removed after verification |
| Guard unit tests (read-only safety guard) | 8/8 pass | Included in both suite runs |
| All 14 previously skipped PostgreSQL tests | **14/14 executed and passed** | Listed below |
| `python -m compileall -q backend` | pass | 2026-12-03 |
| Web type check + production build | pass (`next build`, 6 routes, TS clean) | 2026-12-03 |
| Mobile type check | pass (`tsc --noEmit`) | 2026-12-03 |
| Live auth E2E (prior session) | 18/18 | Recorded in `docs/audits/SITE_WEB_FINAL_VERIFICATION.md`, checkpoint `e39fcf9` |
| API route authorization audit (prior session) | 26/26 | Same checkpoint |
| Production cookie flags (prior session) | `Secure`, `HttpOnly`, `SameSite=Strict` verified | Same checkpoint |
| CI workflow | **4/4 jobs success** on `1d22b0c` (run `47146023990`: `tests`, `postgres-integration`, `web-check`, `mobile-check` all green, 2026-12-03) | `.github/workflows/backend-foundation.yml` |

## Previously skipped PostgreSQL tests — executed results

Environment: fresh disposable PostgreSQL 16.16 cluster, dedicated port, local-only trust auth, single marked test database, no pre-existing `km_api`/`km_auth`. Full suite ran in one process against one database, proving per-test rollback.

| # | Test | Result |
| --- | --- | --- |
| 1 | `test_postgres_identity_integration::test_identity_migration_and_restricted_role` | pass |
| 2 | `test_postgres_auth_integration::test_persistent_sessions_and_otp_limits` | pass |
| 3 | `test_postgres_auth_role_integration::test_auth_service_role_denies_api_credential_access` | pass |
| 4 | `test_postgres_farmer_integration::test_farmer_claim_is_atomic_and_audited` | pass |
| 5 | `test_postgres_password_integration::test_password_migration_and_private_credentials` | pass |
| 6 | `test_postgres_password_integration::test_password_credential_cas_migration` | pass (after fix F1) |
| 7 | `test_postgres_password_integration::test_concurrent_password_reset_vs_rehash` | pass (after fix F2) |
| 8 | `test_postgres_password_integration::test_cas_rejects_incorrect_expected_hash` | pass (after fix F3) |
| 9 | `test_postgres_password_integration::test_cross_user_credential_modification_prevention` | pass (after fix F4) |
| 10 | `test_postgres_recovery_integration::test_recovery_migration_and_purpose_boundary` | pass |
| 11 | `test_postgres_onboarding_integration::test_onboarding_migration_and_atomic_claim` | pass |
| 12 | `test_postgres_partner_integration::test_partner_application_and_approval_migration` | pass |
| 13 | `test_postgres_admin_integration::test_admin_provisioning_activation_and_runtime_permissions` | pass (after fix F5) |
| 14 | `test_postgres_plot_integration::test_plot_migration_rls_constraints_and_concurrency` | pass (after fix F6) |

Verified inside these runs: migrations 0001–0011 apply and roll back; RLS enabled with no direct runtime table grants; `SET ROLE km_api` denied direct reads/writes of identity, credential, admin, and plot tables; `km_auth`/`km_api` role separation enforced (migration 0011); concurrent farmer claim is atomic with OTP replay rejection; refresh rotation/replay detection and OTP request/attempt limits hold under real row locks; CAS password rotation is atomic under concurrency; one-selected-plot partial unique index holds under concurrency; cross-user plot access returns 404/None.

## Defects found and fixed (test harness only — no application code or security policy changed)

All six defects were in guarded-test isolation or assertions; none weakened a security check.

- **F1 — `test_postgres_password_integration::test_password_credential_cas_migration`:** executed owner-only `DROP FUNCTION` (migration 0010 down) while `SET ROLE km_api`, which correctly raised `InsufficientPrivilege`, aborted the transaction, and skipped teardown. Fixed: rollback now runs as the migration owner after `RESET ROLE`/`REVOKE`, and the assertion that `km_api` cannot drop the function is implicit in the privilege model. The function is re-applied so shared teardown stays uniform.
- **F2 — `test_concurrent_password_reset_vs_rehash`:** teardown rolled back migrations 0005–0009 that were never applied (`UndefinedFunction`/missing table) and did not run on assertion failure. Fixed: teardown limited to applied migrations and wrapped in `finally`.
- **F3 — `test_cas_rejects_incorrect_expected_hash` and F4 — `test_cross_user_credential_modification_prevention`:** no teardown at all, leaking `km_api` and schema into later tests. Fixed: both wrapped in `finally` with full rollback through 0001.
- **F4 assertion correction (disclosed):** the original cross-user test asserted that calling `compare_and_update_password_credential(subject_b, hash_b, …)` must return `False`. That property is **not enforceable at the database layer**: there is no end-user caller identity in PostgreSQL — `km_api`/`km_auth` are single trusted service roles and both `subject` and `expected_hash` arrive from server code. The test as written could never pass without weakening the function. It was rewritten to pin the guarantees the database actually provides (an update rotates only its supplied subject's row; a mismatched expected hash rotates nothing), and the docstring now states that caller authorization is enforced in the API layer (`backend/app/main.py` password change always passes `actor.id` decoded from the caller's verified session token; no route accepts a client-supplied subject for credential operations). API-level cross-account isolation remains covered by `test_farmer_plots.py` (foreign plot IDs → 404) and `test_auth_workflow.py::test_cross_user_identity_is_never_returned`.
- **F5 — `test_postgres_admin_integration`:** applied migrations 0001–0008 and never rolled back, leaving `km_api` + full schema; every later guarded test in the same process then failed the guard (root cause of the initial 13-failure combined run). Fixed: full rollback through 0001 in `finally`.
- **F6 — `test_postgres_plot_integration`:** rolled back only 0009, leaving `km_api` + schema for the recovery test that runs after it. Fixed: rolls back 0008→0001 in `finally`.

After these fixes the entire suite runs green in a single process on a single disposable database and leaves the cluster clean, which is the strongest available proof of per-test migration rollback and role hygiene.

## Phase 1 verification checklist (required items)

| Requirement | Status | Evidence |
| --- | --- | --- |
| Farmer registration/login | complete | `test_farmer_onboarding.py`, `test_postgres_farmer_integration.py` (executed), mobile `AuthScreen` |
| Password + OTP auth | complete | `test_password_login.py`, `test_auth_workflow.py`, `test_postgres_auth_integration.py` (executed) |
| Password recovery/change | complete | `test_password_recovery.py`, `test_postgres_recovery_integration.py` (executed) |
| Consent / account activation | complete (code); production wording external | `0006_farmer_onboarding`, consent required flags in `farmer_register_complete`/`partner_register_complete`, dev consent fixtures |
| Shop/Consultant registration + approval | complete | `test_partner_applications.py`, `test_postgres_partner_integration.py` (executed), admin decision routes with recent-auth proof |
| Admin approval/rejection/suspension/reactivation | complete for **partner** lifecycle; admin-account suspension not implemented (deferred, DEC-003) | `main.py` partner decision routes + `require_recent_admin`; `test_admin_auth.py` |
| Secure admin provisioning | complete | `0008` migration-only `prepare_admin`, OTP-bound activation, `test_postgres_admin_integration.py` (executed), `admin_provision.py` operator CLI |
| RBAC | complete | `require_roles`/`current_actor`/`applicant_actor` in `main.py`; role/state denial tests across all API test modules; 26/26 route audit |
| PostgreSQL RLS | complete | RLS enabled + `REVOKE ALL` in 0001/0009 etc.; direct-table denial asserted under `SET ROLE km_api` in executed integration tests |
| Refresh-token rotation | complete | `0002` `rotate_session` with consumed-hash history; executed auth integration test |
| Replay detection | complete | Refresh reuse → user-wide revocation; OTP one-time consumption (executed tests) |
| Session revocation | complete | Logout, password reset/change, partner decision paths revoke sessions (executed + API tests) |
| Logout | complete | `POST /api/v1/auth/logout` + mobile client clears SecureStore |
| Audit logging | complete for writes; read/retention policy pending | `audit_logs` inserts across migrations 0003–0010 (actions: provisioning, activation, login attempt, password change/reset, partner decision, plot create/update/select/archive, CAS rehash); RLS enabled; no audit-read endpoint yet |
| Cross-account isolation | complete | Plot API 404s for foreign IDs; cross-user identity never returned; credential DB scoping test (F4 corrected above); API never accepts client-supplied subjects |
| Consultant override of Shop relationships | **not in Phase 1** | Relationship engine assigned to Phase 4 by the approved roadmap; requires DEC-003 |
| Mobile/web auth integration | complete at source + build level | Mobile `client.ts` (SecureStore refresh, single-flight refresh, logout) type-checks; web build passes; live E2E 18/18 prior session |

## Known limitations (accepted, documented)

- **API trust boundary:** database functions take the subject from authenticated server code; theft of the runtime database credential would bypass API ownership. This is documented in `STAGE2A_PLOTS_WEATHER.md` and is a future hardening decision (session-variable identity or per-user DB roles), not a Phase 1 blocker.
- **Admin login factors:** password-only and SMS OTP-only retain credential-theft/SIM-swap risk; stronger factors recommended before live delivery.
- **Web refresh coordination:** single-process coordinator only; multi-instance deployment needs shared coordination.
- **Audit reads:** no endpoint exposes audit history to admins yet; retention policy undefined.
- **No production migration, deployment, paid integration, or live AI was performed.**

## External / owner blockers preventing `COMPLETE`

1. **OTP/SMS delivery:** no approved provider injected; `/health/ready` returns 503 by design; live OTP E2E impossible.
2. **Production consent document** wording/version/URL approval.
3. **Production RSA key provisioning** and public-key publication/rotation rehearsal.
4. **Production PostgreSQL provisioning** (migration-owner + `km_api`/`km_auth` login roles) — only disposable clusters were authorized and used.
5. **Physical device / native build** for Expo (type check passed; no Android SDK/device in this environment).
6. **CI result — RESOLVED:** run `47146023990` on commit `1d22b0c` passed all four jobs (`tests`, `postgres-integration`, `web-check`, `mobile-check`).
7. **Port 3001** occupied by unrelated FreeLLMAPI (admin web verified on 3101 instead).
8. **Owner decisions DEC-001…DEC-005** (product name, free medicine/article access, delegated admin powers, subscription expiry, Gemini tier).

## Bottom line

Phase 1's implementable acceptance gates are closed with executed, reproducible evidence: **177/177 backend tests green including all 14 database tests, web build green, mobile type check green, CI 4/4 jobs green on `1d22b0c`, prior live E2E 18/18 and route audit 26/26**. Six guarded-test defects were found and fixed without touching application code or security policy. The classification stays **COMPLETE WITH EXTERNAL PRODUCTION BLOCKERS** until items 1–5 and 7–8 above are resolved by the owner or the production environment.
