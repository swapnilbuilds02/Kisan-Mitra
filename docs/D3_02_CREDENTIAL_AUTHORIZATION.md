# D3-02 — Credential authorization remediation checkpoint

**Owner authorization:** Separate server-only `km_auth` role and authentication connection, limited to credential authorization remediation. **Status:** Source implemented; live PostgreSQL migration and privilege tests not executed. Phase 1 gates remain open. RAG requirements from `0f991aa` remain unchanged; the Owner dashboard upload requirement and later owner-supplied collection path still apply.

## Confirmed weakness and boundary

Before migration 0011, `km_api` could execute `read_password_credential(subject)` and `compare_and_update_password_credential(subject, expected_hash, new_hash)`. Matching the hash was a concurrency condition, not actor authorization. A holder of the `km_api` database credential could obtain another user's hash and use CAS to change it. The same service-role authority extended to password change and session functions. No public arbitrary-subject CAS API route was found. This is a database service-role separation fix, **not protection against full backend or `km_auth` credential compromise**.

Migration 0011 creates a `NOLOGIN NOINHERIT` `km_auth` role in the **existing PostgreSQL database**. SECURITY DEFINER functions remain owned by the same migration owner; the migration verifies ownership and SECURITY DEFINER status, fixes search paths, revokes unintended PUBLIC grants, removes auth-function EXECUTE from `km_api`, and grants it only to `km_auth`. Neither service role is a member of the other. No direct table access is granted to `km_auth`. API login and auth login must be distinct and each must inherit exactly its own service role. Operator provisioning of those logins and passwords is external to the migration and was not performed here.

| Capability | Before 0011 | After 0011 |
| --- | --- | --- |
| General identity, profile, partner decision and plot API functions | `km_api` | `km_api` |
| Password hash read, login limits, reset, change, CAS and credential-backed session | `km_api` | `km_auth` only |
| OTP issue/consume, purpose-specific OTP, session create/read/rotate/revoke | `km_api` | `km_auth` only |
| Farmer claim/onboarding completion, partner application completion, Admin activation | `km_api` | `km_auth` only |
| Raw credential/OTP/session tables | No direct runtime grant | No direct runtime grant |
| Privilege inheritance | One shared API authority | Separate logins; runtime rejects either login with both memberships |

The migration restricts additional onboarding lookup functions used only to start authenticated flows. `set_password_credential` remains migration-owner-only; runtime enrollment continues through OTP-authorized Farmer, Partner and Admin completion functions. Existing business and role policies are unchanged.

## Backend connections and transaction order

`DATABASE_URL` is the general API login; `AUTH_DATABASE_URL` is a separate server-only login to the **same host, port and database**. `AuthDatabase` rejects absent credentials, identical logins, different databases and invalid URLs without printing their values. Every authentication connection checks actual PostgreSQL role membership and refuses a login that can also assume `km_api`. The normal identity connection checks `km_api` membership and refuses `km_auth`. Missing auth configuration leaves protected operations unavailable; it never falls back to the API connection. OTP delivery still requires an injected approved sender.

Credential, OTP and session methods use the auth connection. General identity/profile/partner decisions/plots use the API connection. Farmer claim, Farmer onboarding completion, Partner application completion and Admin activation use the auth connection while their non-credential reads/decisions remain on the API connection. Password reset/change and session revocation remain atomic inside their existing SQL functions. Login first creates a session against the verified original password hash, then optionally performs atomic CAS rehash; the previous order could reject a valid legacy-password login after rehash. Concurrent reset/change revokes sessions and causes stale CAS to fail. Separate SQL calls do not form one application transaction; a session created immediately before a concurrent reset can be returned but will be revoked by that reset and denied on the next access check.

**Rollback:** `0011_auth_service_role.down.sql` revokes `km_auth` EXECUTE/USAGE but deliberately does not restore the vulnerable `km_api` grants. It leaves the `NOLOGIN` role so operator-created memberships are not silently destroyed. This is a fail-closed security rollback, not automatic restoration of authentication availability; recovery requires a reviewed forward migration and deployment plan. Historical migrations 0001–0010 were not changed.

## Verification and remaining work

- Targeted auth/role-config tests: **57 passed** before the login-order change; the focused login-order/config rerun then passed **8/8**. Final full-suite result is recorded in project status after the final run.
- New guarded `test_postgres_auth_role_integration.py` applies 0001–0011 on a marked disposable database, tests `km_api` denial with a **valid matching hash**, denies OTP/session/other auth grants and role assumption, tests `km_auth` function access without direct table access, and tests session creation/revocation. It is **not executed** without an approved disposable database. Existing 12 guarded tests remain required; total guarded count is now 13.
- No PostgreSQL cluster was created, started, deleted or accessed for D3-02. No local port 5432 was accessed. CI source was updated to use host ports 55434/55435, but no CI job was run.
- Live verification must use an already approved, stopped disposable cluster if safe, or obtain separate Owner approval before creating another. Run the strict `require_disposable_database` preflight: localhost, `km_test_*`, marker, isolated cluster, no pre-existing `km_api`. Apply 0001–0011 as the migration owner, provision ephemeral distinct test logins only inside that disposable cluster, run all Admin tests including the new role test on port 55434 and the Plot test on 55435, then stop the clusters without deleting prior data. Record pass/fail and privilege catalog queries. Do not run against port 5432 or any shared/production database.

**Remaining Phase 1 gates:** all 13 guarded PostgreSQL tests and migration/rollback evidence, current web/mobile checks, SAST/dependency and independent review, approved consent text, live OTP sender, production RSA key operations, CI, backup/restore, owner decisions DEC-002/003/004/005 and DEC-CONSENT-001/DEC-SCHEMA-001, repository privacy/push authorization. Phase 2, RAG, Gemini and weather implementation remain stopped.

**Exact next task:** obtain approval to reuse/start the existing disposable PostgreSQL test clusters or to create an additional disposable cluster if necessary; then execute all 13 guarded integration tests and review the actual role privilege results before claiming database verification.
