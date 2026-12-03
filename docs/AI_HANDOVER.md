# Kisan Mitra — AI Handover

**Purpose:** Sufficient information for another AI model to continue development without access to previous conversations.
**Status:** Current as of Phase 1 closure audit and full PostgreSQL execution (2026-12-03).
**Mandatory:** The next model MUST read `AGENTS.md` and this file, then verify the checkpoint against actual source before making changes.

### 2026-12-03 Phase 1 closure audit + full PostgreSQL execution

- **New reports:** `docs/audits/PHASE_1_CLOSURE_REPORT.md` (classification: **COMPLETE WITH EXTERNAL PRODUCTION BLOCKERS**) and `docs/plans/PHASE_2_IMPLEMENTATION_PLAN.md` (plots/weather, grapes first; plan only — no Phase 2 code).
- **All 14 previously skipped guarded PostgreSQL tests executed and passed** on a fresh disposable PostgreSQL 16.16 cluster (local port 55432, marked `km_test_km`); full suite in one process: **177 passed, 0 skipped, 0 failed**; cluster left clean (0 roles, 0 tables) then removed. Without the database env the baseline is unchanged: **163 passed, 14 skipped**.
- **Six guarded-test defects fixed (test harness only, no app/security changes):** admin test never rolled back (root cause of the initial 13-failure combined run); plot test rolled back only 0009; CAS test ran owner-only DDL while `SET ROLE km_api`; concurrent/cas/cross-user tests lacked or mis-scoped teardown; the cross-user assertion was corrected to the properties the DB can actually enforce (subject+hash scoping) with caller authorization documented as API-layer — disclosed in the closure report §F4.
- **Frontend:** web `next build` + TypeScript pass; mobile `tsc --noEmit` pass. Native device build still not run (no device/SDK).
- **Verification checklist:** all Phase 1 required items mapped with evidence in the closure report; Consultant override and admin-account suspension remain Phase 4/DEC-003 items.
- **External blockers remaining:** OTP/SMS provider, consent wording, production keys/database, port 3001, device testing, DEC-001…DEC-005. CI is **green**: run `47146023990` on `1d22b0c` passed all 4 jobs (`tests`, `postgres-integration`, `web-check`, `mobile-check`).
- **Next approved development task:** execute Phase 2 plan slices P2-1→P2-3 (crop/stage registry, planting date migration 0012, device pass) per `docs/plans/PHASE_2_IMPLEMENTATION_PLAN.md`. Stage 2B and RAG implementation remain stopped.

### 2026-12-03 public site/admin web final verification

- **Commits pushed:** `e15c1d1` (read-only disposable PostgreSQL guard) and `1e73e35` (site/admin web cleanup and verification). This handover update is a follow-up docs commit on `origin/main`.
- **Report:** `docs/audits/SITE_WEB_FINAL_VERIFICATION.md`; screenshots under `docs/audits/screenshots/`.
- **Public site:** production build passed with 18 static entries and clean TypeScript. All 13 routes passed desktop and mobile audit (200, no overflow, one `h1`, unique titles, no broken images, no console/page/request errors). Header switches at the 1025 px `lg` breakpoint with no overlap. Mobile menu opens and contains all links.
- **Admin web:** production build passed. Live auth E2E passed 18/18; production cookies verified `Secure`, `HttpOnly`, `SameSite=Strict`; unauthenticated `/admin` redirects to `/login`; public site `/admin` and `/login` return 404.
- **Backend:** `python -m pytest backend/tests -q` -> 163 passed, 14 skipped, 0 failed. Read-only PostgreSQL guard tests 8/8.
- **Open blockers:** owner-approved contact channels, privacy/terms legal approval, photographic image rights, pricing decisions, production admin URL, OTP delivery, deployment database, and port 3001 occupied by an unrelated process during local testing.
- **Worktree:** extensive unrelated pre-existing backend, brand, site/holding and web changes remain uncommitted. Do not stage or overwrite them blindly.
- **Next approved development task:** reconcile and close the remaining Phase 1 gates. Stage 2B and RAG implementation remain stopped; this checkpoint made no Phase 2 or RAG application changes.

---

## 1. Project at a Glance

| Property | Value |
|----------|-------|
| Product | Kisan Mitra AI (formerly DrakshGuru); artwork reads "Krushi Mitra AI" — name conflict pending DEC-001 |
| Owner | Swapnil Pawar (jeeswapnil002@gmail.com) |
| Authorized repo | `https://github.com/swapnilbuilds02/Kisan-Mitra.git` (branch `main`, up to date with `origin/main`) |
| Working directory | `D:\Kisan Mitra APP` |
| External reference | `D:\Kisan-Mitra-References\build-your-own-x` (indexed in `docs/EXTERNAL_ENGINEERING_REFERENCES.md`) |
| Recovery evidence | `RECOVERY_WORKSPACE/` — do not `git add .` while this folder is inside the repo; preserve all recovery evidence |

### 2026-12-03 RAG documentation checkpoint (read before older task summaries)

Owner authorized **planning/documentation only** for permanent RAG requirements. Appendix B of `docs/AGRICULTURAL_INTELLIGENCE_IMPLEMENTATION_PLAN.md` now defines the full Knowledge Management dashboard, four logical knowledge scopes, secure upload-to-publication pipeline, local importer, research plan and RAG-00–RAG-21 inventory. `AGENTS.md`, master spec, integration roadmap, decision log and project status mirror the directive. The owner will provide the initial agricultural document folder only after pipelines are ready for controlled testing; do not request it now. Use synthetic and appropriately licensed public samples. No Phase 2/RAG application changes, dependency installs, private document access, paid API calls or push were authorized.

**Current checkpoint:** Phase 1 gates remain open, Stage 2B stopped. D2-07/D2-08 report disposable PostgreSQL integration and frontend checks, but older status/handover sections conflict; reconcile fresh evidence before closure. Live OTP, consent wording, production key operations, DEC-002/003/004/005, DEC-CONSENT-001, DEC-SCHEMA-001, CI/Git sync and repo privacy/push authorization remain visible. The worktree had extensive unrelated pre-existing backend, brand, site and web changes at this checkpoint; do not stage or overwrite them. **Exact next approved development task:** reconcile and close remaining Phase 1 gates under the approved roadmap. **Next RAG planning task:** RAG-00 primary-source research and decision matrix, after this documentation checkpoint; implementation remains gated.

### D3-01 update (2026-12-03; read before older test/security claims)

[D3-01 evidence](D3_01_FOUNDATION_EVIDENCE.md) is the current gate and test reconciliation. At start, HEAD `0f991aa`, `main`, nine commits ahead of `origin/main`; unrelated dirty files were preserved. Pytest collected 166 cases (154 non-DB, 12 guarded DB). The current sandbox run had 153 pass, 12 DB skip, one temp-directory setup error; that single test passed separately outside the sandbox. D2-07 reports 10/10 DB passes, but two D2-08 DB cases have no recorded live execution. Web artifacts date to 2026-12-02; mobile checks are reported, not freshly verified. **Security correction:** km_api can read any credential hash and call CAS with it; no DB actor authorization exists. The D2-08 cross-user test proves only stale/incorrect-hash rejection, not access control. No public arbitrary-subject route was found. Resolve the credential-service boundary and verify all 12 DB tests before Phase 2. Owner policy decisions and production gates remain open. RAG requirements remain unchanged; do not request the initial corpus location.

---

## 2. Last Completed Task

**FIX-USAGE-001 & FIX-TEST-001 — Bug fixes for usage monitor and PostgreSQL integration test** (completed 2026-11-30)

- **FIX-USAGE-001**: Fixed `InMemoryUsageStore.get()` window expiry comparison bug in `backend/app/services/usage_monitor.py:66` — changed `<=` to `<` so counters properly reset at exact window boundaries.
- **FIX-TEST-001**: Fixed syntax error in `backend/tests/test_postgres_farmer_integration.py` — restructured duplicate `finally:` blocks to proper nested try/finally pattern.
- **FIX-POSTGRES-CI-001**: PostgreSQL test isolation for Admin and Plot integration tests (completed 2026-12-01).
- **Full local test suite: 150 passed, 9 skipped, 0 failed** (verified 2026-12-02 via `python -m pytest backend/tests -q`).

**D2-02 — Phase 1 security audit** (completed via code review, 2026-12-02): All security audit areas A-D reviewed. 12 findings validated and classified (0 Critical, 0 High vulnerabilities; 2 production config blockers, 5 intentional design decisions, 3 potential risks, 2 acceptable Phase 1). NO code changes made during audit.

**D2-03 — Phase 1 security remediation** (completed 2026-12-02): Implemented scoped security improvements under owner authorization:
- Password security: `verify_password` accepts any valid scrypt hash; added `needs_rehash()` and `rehash_password()`; rehash-on-login in `AuthWorkflow.login_password`; backward compatible with existing hashes
- RSA/JWT security: Added `JWT_PRIVATE_KEY_PATH` env var for file-based private key provisioning; fail-closed on missing/unreadable key file
- No production keys generated or committed
- Regression tests added
- Files modified: `backend/app/passwords.py`, `backend/app/auth.py`, `backend/tests/test_password_login.py`, `backend/tests/test_rs256_tokens.py`
- Git commit: 37dc08c (local, not pushed)

**D2-04 — Phase 1 password hash safety hardening** (completed 2026-12-02): Hardened password verification against DoS and downgrade attacks:
- Restricted `verify_password` to explicitly supported scrypt parameter sets (current 2^14/8/1, legacy 2^13/8/1); rejects attacker-chosen N before expensive computation
- Fixed `needs_rehash` to never downgrade stronger hashes (higher/equal N,r,p)
- Validates salt length (16 bytes) and digest length (32 bytes) before scrypt
- Added read-compare before rehash-on-login to prevent overwriting concurrent password reset/change
- Added 6 regression tests
- Files modified: `backend/app/passwords.py`, `backend/app/auth.py`, `backend/tests/test_password_login.py`
- Git commit: d903c5e (local, not pushed)
- Test results: 154 passed, 9 skipped, 0 failed

**D2-05 — Phase 1 technical gate closure** (completed 2026-12-02):
- **Task A — Atomic CAS rehash**: Replaced read-compare-write rehash with a single atomic `compare_and_update_password_credential` SQL call (migration 0010). Concurrent password reset/change cannot be overwritten by rehash-on-login. Added concurrency regression test. Verified stronger hashes are not downgraded. Benchmarked scrypt: N=2^14 ~54ms max practical (N=2^15 fails OpenSSL maxmem). Documented production password config.
- **Task B — PostgreSQL verification plan**: Prepared fresh-cluster plan using ports 55434 (Admin) and 55435 (Plot), SCRAM-SHA-256 auth, UTF8, localhost-only, log files outside data dirs, disposable database marker required. Never port 5432. Preserve existing D:\Kisan-Mitra-PG-Test. Owner approval required to initialize clusters.
- **Task C — Frontend verification**: Web TypeScript clean, Web Next.js build all 18 routes, Mobile TypeScript clean, Mobile expo config valid public config.
- **Task D — Production readiness**: Documented live OTP provider, RSA key rotation, consent wording, owner decisions, repo privacy/push authorization.
- Files modified: `backend/app/passwords.py`, `backend/app/auth.py`, `backend/app/credentials.py`, `backend/migrations/0010_password_credential_cas.{up,down}.sql`, `backend/tests/test_password_login.py`, docs/
- Test results: 154 passed, 9 skipped, 0 failed

**D2-06 — Database verification** (completed 2026-12-02):
- **Task A — Migration 0010 verification**: Added `test_password_credential_cas_migration` to `test_postgres_password_integration.py` covering: successful atomic password hash update, rejection when expected hash doesn't match, concurrent reset/change vs rehash, restricted role permissions, unauthorized direct credential access, safe migration apply/rollback.
- **Task B — Database execution plan**: Exact PowerShell commands for fresh clusters on ports 55434/55435 (SCRAM-SHA-256, UTF8, localhost-only, log files outside data dirs, disposable marker required). Never port 5432. Preserve existing D:\Kisan-Mitra-PG-Test. Owner approval required to initialize.
- **Task C — CI update**: `.github/workflows/backend-foundation.yml` Admin test comment updated to "(migrations 0001-0010)". Plot tests remain "(migrations 0001-0009)".
- Files modified: `backend/tests/test_postgres_password_integration.py`, `.github/workflows/backend-foundation.yml`, docs/
- Test results: 154 passed, 10 skipped (new migration 0010 test also requires PostgreSQL), 0 failed

**D2-07 — Live PostgreSQL verification** (completed 2026-12-02):
- **Task 1 — Safety precheck**: Verified ports 55434/55435 unused, data directories absent, existing cluster preserved, PostgreSQL 16 binaries present. All read-only, no changes made.
- **Task 2 — Test execution**: All 10 guarded PostgreSQL integration tests executed against fresh clusters:
  - Admin cluster (port 55434): 9 test functions across 8 test files (migrations 0001-0010) — ALL PASS
  - Plot cluster (port 55435): 1 test function (migrations 0001-0009) — PASS
- **Task 3 — Migration 0010 security verification (verified against real PostgreSQL)**:
  - Successful atomic compare-and-update for password credentials
  - Rejection of stale expected hashes (concurrent change protection)
  - Rejection of invalid hash formats
  - Restricted role (km_api) cannot read credentials directly
  - Unauthorized credential modification blocked (SECURITY DEFINER functions callable by km_api)
  - Safe migration apply and rollback (0010 down removes function)
- **Task 4 — Integration tests**: All 10 passed. Clusters stopped after testing, data directories preserved.
- Files modified: `backend/migrations/0001_identity_foundation.down.sql`, `backend/migrations/0008_admin_identity.down.sql`, `backend/tests/test_postgres_password_integration.py`, docs/
- Test results: 154 passed, 10 skipped (PostgreSQL integration tests need live server), 0 failed
- Git commits: 37dc08c, d903c5e, a1508ca, e25b046, 39473a7, 2586576 (all local, not pushed)

**D2-08 — Foundation Acceptance** (completed 2026-12-02):
- **Task A — Final evidence check**: Verified concurrent password reset vs rehash using independent DB connections (exactly one CAS succeeds); verified cross-user credential modification prevention (km_api cannot modify another user's hash without knowing it). Added `test_concurrent_password_reset_vs_rehash` and `test_cross_user_credential_modification_prevention` to `test_postgres_password_integration.py`.
- **Task B — Owner decision register**: Expanded `docs/DECISION_LOG.md` section 4 with detailed options, recommended options, reasons, and impacts for DEC-002, DEC-003, DEC-004, DEC-005, DEC-CONSENT-001, DEC-SCHEMA-001.
- **Task C — Git readiness**: Verified branch (main), remote (configured but unreachable), 7 local commits ahead of origin/main, no secret scanning issues in changed files.
- **Task D — Phase 1 acceptance checklist**: Updated `docs/QUALITY_GATES.md` section 7 with actual results (154 pass, 10 skip; 10/10 PostgreSQL integration tests pass; Web build passes; Mobile typecheck passes).
- **Task E — Phase 2 RAG architecture outline**: Added Appendix A to `docs/AGRICULTURAL_INTELLIGENCE_IMPLEMENTATION_PLAN.md` with multi-tenant RAG architecture outline (tenant model, PostgreSQL+pgvector, relationship-based retrieval, Marathi/English embeddings, document approval/versioning, Gemini gated).
- Files modified: `backend/tests/test_postgres_password_integration.py`, `backend/migrations/0001_identity_foundation.down.sql`, `backend/migrations/0008_admin_identity.down.sql`, `docs/AGRICULTURAL_INTELLIGENCE_IMPLEMENTATION_PLAN.md`, `docs/DECISION_LOG.md`, `docs/QUALITY_GATES.md`, docs/AI_HANDOVER.md, docs/PROJECT_STATUS.md, docs/TASK_COMPLETION_LOG.md
- Test results: 154 passed, 10 skipped (guarded PostgreSQL), 0 failed
- Git commits: 37dc08c, d903c5e, a1508ca, e25b046, 39473a7, 2586576, a0ab873 (all local, not pushed)

**D3-02 — Credential authorization remediation** (completed 2026-12-03):
- **Task A — Credential authorization remediation**: Implemented separate `km_auth` role and authentication database connection under owner authorization. Migration 0011 creates `km_auth NOLOGIN NOINHERIT`, revokes 29 auth/security functions from `km_api`, grants EXECUTE to `km_auth`, enforces distinct login roles at runtime, fails closed on invalid configuration. All credential/OTP/session/admin onboarding functions route through AuthDatabase connection; general API functions use DATABASE_URL connection. Backward compatible — all existing auth flows unchanged.
- **Task B — Concurrent CAS rehash verification**: Verified that simultaneous password reset vs rehash on the same subject results in exactly one CAS success (stale CAS returns False, hash unchanged).
- **Task C — Cross-user credential modification prevention**: Verified that `km_api` cannot modify another user's credentials even with a valid hash — returns False, hash unchanged.
- **Task D — New test files**: `test_postgres_auth_role_integration.py` (guarded, tests km_api denial with valid hash, km_auth function access without table access, session create/revoke) and `test_auth_database_config.py` (AuthDatabase configuration validation, distinct login requirement, role validation).
- **Task E — Migration fixes**: Fixed `0001_identity_foundation.down.sql` to revoke from km_api before DROP ROLE; fixed `0008_admin_identity.down.sql` to add missing `DROP FUNCTION admin_auth_attempt`.
- Files modified: `backend/app/auth.py`, `backend/app/credentials.py`, `backend/app/admin_provision.py`, `backend/app/farmer_onboarding.py`, `backend/app/identity.py`, `backend/app/main.py`, `backend/app/partners.py`, `backend/app/postgres_auth.py`, `backend/migrations/0001_identity_foundation.down.sql`, `backend/migrations/0008_admin_identity.down.sql`, `backend/migrations/0011_auth_service_role.up.sql`, `backend/migrations/0011_auth_service_role.down.sql`, `backend/tests/test_postgres_password_integration.py`, `backend/tests/test_postgres_auth_role_integration.py`, `backend/tests/test_auth_database_config.py`, `docs/D3_02_CREDENTIAL_AUTHORIZATION.md`
- Test results: `python -m pytest backend/tests -q`: **162 passed, 13 skipped (guarded PostgreSQL), 0 failed**. 3 new tests added (4 config tests incl. 3 parametrized + 1 role integration test). `python -m compileall -q backend` passed. `git diff --check` passed.
- Git commits: 37dc08c, d903c5e, a1508ca, e25b046, 39473a7, 2586576, a0ab873, 074c68e (all local, not pushed)

**Previous: P2-PLOT-001 — Stage 2A Farmer plots and weather context** (source implemented 2026-11-27)

- Authenticated create/list/detail/update/select/archive/weather routes for active Farmers
- Farmer-only role gates; ownership-scoped plot repository
- Additive migration `0009_farmer_plots` (plot table, location/area constraints, one-selected-plot partial unique index, serialized selection/archive, audit events)
- Opt-in precise coordinates; injected weather provider protocol; per-Farmer/plot/location cache; stale/unavailable fallback (returns `unavailable`, no fabricated measurements)
- Mobile Farmer plot form and switcher; partner access fails closed
- **138 Python tests passed, 9 guarded PostgreSQL skipped, 0 failed** on 2026-11-27 `[REPORTED]`
- **Remaining:** PostgreSQL migration/RLS/concurrency verification, mobile type/build/device checks, live weather disabled (no provider configured)

Key files: `backend/app/main.py` (plot routes), `backend/app/plots.py`, `backend/app/weather.py`, `backend/migrations/0009_farmer_plots.{up,down}.sql`, `backend/tests/test_farmer_plots.py`, `backend/tests/test_postgres_plot_integration.py`, `mobile/src/` (plot manager), `docs/STAGE2A_PLOTS_WEATHER.md`.

---

## 3. Current Task

**D2-03 — Phase 1 security remediation** — Completed 2026-12-02 under owner authorization for scoped Phase 1 security improvements. All changes verified with regression tests.

| Item | Value |
|------|-------|
| Audit validation | 12 D2-02 findings re-validated; 0 Critical, 0 High vulnerabilities; 2 production config blockers, 5 intentional design decisions, 3 potential risks, 2 acceptable Phase 1 |
| Changes implemented | Password rehash-on-login (`passwords.py`, `auth.py`); file-based JWT private key loading (`auth.py`); regression tests (`test_password_login.py`, `test_rs256_tokens.py`) |
| Files modified | `backend/app/passwords.py`, `backend/app/auth.py`, `backend/tests/test_password_login.py`, `backend/tests/test_rs256_tokens.py` |
| Test results | 150 passed, 9 skipped, 0 failed (verified 2026-12-02) |
| Code changes pending | None — all D2-03 changes complete and tested |
| Git commit | 37dc08c fix(security): D2-03 Phase 1 password rehash-on-login and file-based JWT key loading (local only, not pushed) |

**Next approved task:** Phase 1 gate closure — PostgreSQL/RLS/concurrency verification on live database (ENV-DB-001), frontend builds, OTP delivery consent, Git commit and push.

**Website redesign (P2-WEB-001):** Source implemented, build/route/layout verified on 2026-12-01. Visual comparison pending owner review. Git write/connectivity blockers RESOLVED (git active, GitHub reachable).

---

## 4. Next Approved Task

**Phase 1 gate closure** — Present D2-02 security audit findings for owner approval. After approval, address high/medium findings and complete remaining gates:

- PostgreSQL/RLS/concurrency verification on live database (ENV-DB-001: start PostgreSQL 16 on port 55432, run 9 guarded integration tests)
- Frontend type checks & builds (ENV-NPM-001 reportedly resolved but not yet executed)
- Approved OTP delivery and consent wording (DEC-CONSENT-001 pending)
- Git commit and push of reviewed changes

**Then:** Phase 2 — Free value loop and owner-controlled conversion.

**Do not start Stage 2B.** Do not implement Phase 2 until Phase 1 gates close and owner approves.

---

## 5. External Reference Artifacts (This Review)

| Artifact | Path | Key Finding |
|----------|------|-------------|
| AI Provider Evaluation | `docs/AI_PROVIDER_EVALUATION.md` | FreeLLMAPI evaluated (MIT, commit `abbdc52`); not suitable for production; adapter disabled by default |
| System Design Standards | `docs/SYSTEM_DESIGN_STANDARDS.md` | All 20 TRACEN concepts mapped to roadmap |
| Architecture Diagrams | `docs/architecture-diagrams/` | 6 HTML diagrams generated (4/6 pass all gates incl. browser-check) |
| External Eng References (updated) | `docs/EXTERNAL_ENGINEERING_REFERENCES.md` | Added FreeLLMAPI (§M) and Archify (§N) sections |
| AGENTS.md (updated) | `AGENTS.md` | References all authoritative documents |
| Branding Status | `docs/BRANDING_STATUS.md` | Name contradiction (DEC-001), colour palette contradiction, icon packaging unverified |


---

## 5. Relevant Source Locations

### Backend (`backend/`)
- `app/main.py` — FastAPI app factory; all auth, onboarding, partner, admin, plot routes
- `app/auth.py` — RS256 JWT, AuthWorkflow, OTP/password/login flows
- `app/identity.py` — IdentityStore, Actor, Role, normalize_mobile
- `app/postgres_auth.py` — PostgresSessionStore (durable sessions/OTP)
- `app/credentials.py` — PostgresCredentialStore (scrypt credentials)
- `app/passwords.py` — scrypt hashing/validation
- `app/farmer_onboarding.py` — Farmer registration/complete/profile/consent
- `app/partners.py` — Shop/Consultant store (registration, status, profile, decisions)
- `app/admin_provision.py` — Admin preparation/activation/reauth
- `app/plots.py` — PostgresPlotStore (create/list/get/update/select/archive)
- `app/weather.py` — WeatherContextService (injected provider, cache, stale/unavailable)
- `app/services/ai_router.py` — AIRouter (KB-first, Gemini fallback, escalation) [helper only]
- `app/services/gemini_client.py` — free-tier Gemini client [helper only]
- `app/services/image_pipeline.py` — image validation/resize/compression/hash [helper only]
- `app/services/usage_monitor.py` — in-memory quota/rate-limit monitor [helper only]

### Migrations (`backend/migrations/`)
- `0001_identity_foundation` — users, farmer_profiles, partner_profiles, audit_logs
- `0002_auth_state` — sessions, consumed refresh, OTP challenge/request, security events
- `0003_farmer_identity` — admin preparation, OTP claim functions
- `0004_password_credentials` — password credential table
- `0005_otp_recovery` — OTP purposes, identity binding, reset authorizations
- `0006_farmer_onboarding` — profile completion, onboarding authorization, consent records
- `0007_partner_applications` — Shop/Consultant applications, consents, decision history, session revocation
- `0008_admin_identity` — Admin provisioning, onboarding authorization, persistent Admin counters
- `0009_farmer_plots` — farmer_plots table, constraints, unique selection index

### Tests (`backend/tests/`)
- Unit: `test_api_foundation.py`, `test_auth_workflow.py`, `test_rs256_tokens.py`, `test_password_login.py`, `test_password_recovery.py`, `test_farmer_onboarding.py`, `test_partner_applications.py`, `test_admin_auth.py`, `test_farmer_plots.py`, `test_ai_router.py`, `test_gemini_client.py`, `test_image_pipeline.py`, `test_usage_monitor.py`
- Guarded PostgreSQL integration: `test_postgres_identity_integration.py`, `test_postgres_auth_integration.py`, `test_postgres_farmer_integration.py`, `test_postgres_password_integration.py`, `test_postgres_recovery_integration.py`, `test_postgres_onboarding_integration.py`, `test_postgres_partner_integration.py`, `test_postgres_admin_integration.py`, `test_postgres_plot_integration.py`
- Guard: `postgres_test_guard.py`, `test_postgres_test_guard.py`, `key_material.py`, `conftest.py`

### Mobile (`mobile/`)
- `src/auth/client.ts` — typed API client with Expo SecureStore refresh rotation
- `src/auth/` — auth screens (bilingual), `AuthScreen.tsx`
- Plot manager (Stage 2A source)
- `App.tsx`, `app.json`, `package.json`, `tsconfig.json`
- `src/services/nativeSpeech.ts` — native Marathi speech wrapper [native module not linked]

### Web (`web/`)
- `app/` — Next.js App Router (owner login, partner decisions, admin overview)
- `lib/server-auth.ts` — server auth, HttpOnly cookies, CSRF/origin checks, Admin reauth
- `package.json`, `tsconfig.json`, `next-env.d.ts`

### Docs (`docs/`)
- `PHASED_IMPLEMENTATION_ROADMAP.md` — approved execution order & gates
- `DEVELOPMENT_ROADMAP.md` — task-ID & dependency inventory
- `TASK_COMPLETION_LOG.md` — completed/in-progress/pending/blocked history
- `IMPLEMENTATION_AUDIT.md` — code-verified status & gaps
- `MASTER_PROJECT_SPEC.md` — consolidated vision, requirements, roles, policies
- `PROJECT_ARCHITECTURE.md` — implemented vs planned architecture
- `PROJECT_STATUS.md` — phase-wise completion & verification status
- `DECISION_LOG.md` — approved decisions, contradictions, pending decisions
- `KNOWN_ISSUES.md` — issue register
- `EXTERNAL_ENGINEERING_REFERENCES.md` — build-your-own-x index
- `INITIAL_TAKEOVER_REPORT.md` — full takeover report
- `product-documentation/` — PRD, architecture, security, frontend, feature tickets, final review
- `AGRICULTURAL_INTELLIGENCE_IMPLEMENTATION_PLAN.md` — AI track plan
- `STAGE2A_PLOTS_WEATHER.md` — Stage 2A record
- `brand/BRAND.md` — brand rules

---

## 6. Test Baseline

| Check | Result |
|-------|--------|
| `python -m pytest backend/tests -q` | 154 passed, 10 skipped (guarded PostgreSQL), 0 failed (local, 2026-12-02) `[VERIFIED]` |
| `python -m compileall -q backend` | Passed `[VERIFIED]` |
| `git diff --check` | Passed `[VERIFIED]` |
| PostgreSQL integration tests | **10/10 passed** on fresh clusters (ports 55434 Admin, 55435 Plot) — migrations 0001-0010 verified including CAS migration `[VERIFIED — live database]` |
| Frontend type checks / builds | Web TypeScript clean; Next.js build all 18 routes `[VERIFIED]` |
| Mobile type checks / Expo config | Mobile TypeScript clean; Expo config valid `[VERIFIED]` |
| CI | Workflow prepared, never run `[VERIFIED — not run]` |

Integration test procedure (when PostgreSQL is available): start two isolated PostgreSQL 16 clusters — Admin cluster on port 55432, Plot cluster on port 55433 — each with a dedicated `km_test_*` database marked with `KISAN_MITRA_DISPOSABLE_TEST_ONLY` comment. Set `KM_ALLOW_DISPOSABLE_DB_TESTS=YES` and `KM_TEST_DATABASE_URL` for each cluster, then run the nine guarded `test_postgres_*.py` files. Admin tests (migrations 0001-0008) run on the Admin cluster; Plot tests (migrations 0001-0009) run on the Plot cluster. See `docs/PHASE1_AUTH_DB_VERIFICATION.md`.

---

## 7. Git Status

| Item | Status |
|------|--------|
| Remote | `https://github.com/swapnilbuilds02/Kisan-Mitra.git` |
| Branch | `main`, up to date with `origin/main` (last commit `9577137`) |
| Git writes | ACTIVE — `.git/index.lock` absent (verified 2026-12-03) |
| GitHub connectivity | ACTIVE — `github.com:443` reachable (verified 2026-12-03) |
| Commits/pushes pending | Yes — 8 local commits (37dc08c through 074c68e), not pushed |
| Author | Swapnil <jeeswapnil002@gmail.com> |

**Do not** run `git add .` while `RECOVERY_WORKSPACE/` is inside the repo. Stage specific approved paths only. Do not force push. Do not commit secrets, `.env`, database dumps, or recovery scripts. Commits 37dc08c, d903c5e, a1508ca, e25b046, 39473a7, 2586576, a0ab873, 074c68e are local, not pushed.

---

## 8. Known Blockers

| Blocker | Detail | Document |
|---------|--------|----------|
| ENV-DB-001 | PostgreSQL 16 cluster exists at `D:\Kisan-Mitra-PG-Test` (port 55432) but server not running at last check; `psycopg` 3.3.9 installed | `KNOWN_ISSUES.md`, `PHASE1_AUTH_DB_VERIFICATION.md` |
| ENV-NPM-001 | RESOLVED — npm registry reachable; `node_modules` exist for web and mobile; frontend builds not yet run | `KNOWN_ISSUES.md`, `PHASE1_AUTH_DB_VERIFICATION.md` |
| Git write blocked | RESOLVED — `.git/index.lock` absent | `KNOWN_ISSUES.md` |
| GitHub unreachable | RESOLVED — `github.com:443` reachable | `KNOWN_ISSUES.md` |
| DEC-001 to DEC-005 | Five pending owner decisions | `DECISION_LOG.md`, `PROJECT_STATUS.md` |
| Stage 2B stopped | Owner directive — do not begin | `AGENTS.md`, `PHASED_IMPLEMENTATION_ROADMAP.md` |

---

## 9. Instructions for the Next AI Model

1. **Read first:** `AGENTS.md`, then this file (`AI_HANDOVER.md`), then `MASTER_PROJECT_SPEC.md`, `PROJECT_ARCHITECTURE.md`, `PROJECT_STATUS.md`, `DECISION_LOG.md`, `KNOWN_ISSUES.md`.
2. **Verify checkpoint:** Confirm the current phase, last completed task, and open gates against actual source in `backend/app/`, `backend/migrations/`, `backend/tests/`, `mobile/src/`, `web/app/`. Do not trust reports blindly.
3. **Follow the workflow:** Read roadmap → verify completed work → inspect source → identify problem → consult official docs → consult relevant `EXTERNAL_ENGINEERING_REFERENCES.md` resource → plan → implement → test → document → commit/push when authorized → update handover.
4. **Respect priorities:** Owner decisions > master spec > roadmap > existing code > official docs > external tutorials. External tutorials never override requirements.
5. **Do not:** replace PostgreSQL/Redis/FastAPI/React Native/Next.js/Git with educational implementations; blindly copy tutorial code; invent agricultural dosages/business policies/pricing; remove security checks or tests; modify historical migrations without review; perform destructive Git operations; force push; claim verification when tests were skipped.
6. **Git:** Stage specific paths only (never `git add .` while `RECOVERY_WORKSPACE/` is present). Do not commit secrets, `.env`, database dumps, recovery scripts, or credentials. Push only when Git write and GitHub connectivity are restored and authorized.
7. **Stage 2B is stopped.** Do not begin it. Phase 1 gates must close first; then Phase 2.
8. **Pending owner decisions (DEC-001 to DEC-005):** Do not assume approvals. If a task depends on a pending decision, flag it as blocked and wait for owner direction.
9. **Update `TASK_COMPLETION_LOG.md` after each task** (name, description, implementation, files, tests/results, actual completion date, status) and `AI_HANDOVER.md` with the latest checkpoint.
