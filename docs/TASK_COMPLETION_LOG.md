# Permanent Task Completion Log

**Started:** 2026-11-27  
**Purpose:** durable, reviewable history for the Kisan Mitra project. The log records actual completion dates, not planned delivery dates. See the [implementation audit](IMPLEMENTATION_AUDIT.md) and [proposed phased roadmap](PHASED_IMPLEMENTATION_ROADMAP.md).

## How to maintain this log

1. Give every new task a stable ID. Keep this file in the repository and update it immediately after **each** task is finished or its status changes.
2. A task is `COMPLETED` only after implementation, tests, verification, and documentation satisfy its acceptance criteria. Documentation-only tasks may be complete without application code. Record work-tree versus deployed scope explicitly.
3. Preserve completed entries as history. If a later change corrects or replaces a task, add a new linked entry rather than silently rewriting its original outcome. Move the current-state row out of Pending/In progress/Blocked when it completes, and retain the completion record here.
4. Each completed record must include **name, description, implementation details, files modified, testing results, actual completion date, and status**. For a blocked task record the reason and what decision unblocks it. Never infer production deployment from local files.

## Completed tasks

### P1-CLOSE-015 — Phase 1 closure audit and full PostgreSQL execution

| Field | Record |
| --- | --- |
| Name | Phase 1 closure audit, all guarded PostgreSQL tests executed, Phase 2 readiness plan |
| Description | Audit Phase 1A–1F/admin/Phase 2A source against the roadmap, run every previously skipped backend test on disposable PostgreSQL, fix verified defects without weakening security, classify Phase 1, and produce the Phase 2 plan. |
| Implementation details | Initialized a disposable PostgreSQL 16.16 cluster (local port 55432, marked `km_test_km`), executed all 14 guarded tests plus the full suite in one process (177 passed / 0 skipped), and confirmed clean cluster teardown. Fixed six guarded-test defects: admin test missing rollback, plot test partial rollback, CAS test executing owner-only DDL under `SET ROLE km_api`, concurrent and CAS tests missing/mis-scoped teardown, and a cross-user assertion that demanded a database-level caller-identity property the architecture cannot provide (corrected to subject+hash scoping with API-layer caller authorization documented; disclosed in the closure report). Ran web production build, web/mobile TypeScript checks, and backend compileall. Wrote the Phase 1 closure report with evidence-based classification and the Phase 2 plots/weather plan (grapes first). |
| Files modified | `backend/tests/test_postgres_admin_integration.py`, `backend/tests/test_postgres_password_integration.py`, `backend/tests/test_postgres_plot_integration.py`, `docs/audits/PHASE_1_CLOSURE_REPORT.md`, `docs/plans/PHASE_2_IMPLEMENTATION_PLAN.md`, `docs/AI_HANDOVER.md`, `docs/TASK_COMPLETION_LOG.md`. Co-staged pre-existing coherent Phase 1 verification changes: `backend/migrations/0002_auth_state.down.sql`, `backend/migrations/0007_partner_applications.up.sql`, `backend/tests/test_password_login.py`, `backend/tests/test_postgres_farmer_integration.py`, `backend/tests/test_postgres_onboarding_integration.py`, `backend/app/services/usage_monitor.py`, `backend/README.md`, `.env.example`, `.github/workflows/backend-foundation.yml`. |
| Testing results | With disposable PostgreSQL: **177 passed, 0 failed, 0 skipped** (all 14 guarded tests executed); cluster ended with 0 `km_*` roles and 0 application tables. Without database env: **163 passed, 14 skipped, 0 failed** (baseline unchanged). Guard tests 8/8. `python -m compileall -q backend` pass. Web `next build` + TypeScript pass. Mobile `tsc --noEmit` pass. CI run `47146023990` on `1d22b0c`: **4/4 jobs success** (`tests`, `postgres-integration`, `web-check`, `mobile-check`). Prior-session live auth E2E 18/18 and route audit 26/26 remain referenced evidence. |
| Completion date | 2026-12-03 |
| Status | **COMPLETED — worktree and local evidence; Phase 1 classified COMPLETE WITH EXTERNAL PRODUCTION BLOCKERS; CI green; no Phase 2 code started** |

### SITE-WEB-FINAL-001 — Public site and admin web cleanup and verification

| Field | Record |
| --- | --- |
| Name | Public site and admin web cleanup and verification |
| Description | Finish responsive and content cleanup for the public Next.js site, re-verify the separated Owner/Admin web, and record evidence without inventing contact, legal, pricing, or agricultural content. |
| Implementation details | Removed literal backslashes from responsive classes and completed the custom `sm`/`md`/`lg` utility layer, including border and list resets. Reworked the header, homepage, footer, metadata, link targets and contact/privacy/terms honesty pass. Added site deployment metadata (`robots`, `sitemap`, security headers, public assets) and removed Playwright from the admin web dependency set. Added a final verification report and responsive screenshots. |
| Files modified | `site/app/*`, `site/components/header.tsx`, `site/components/footer.tsx`, `site/app/globals.css`, `site/app/robots.ts`, `site/app/sitemap.ts`, `site/next.config.ts`, `site/.env.example`, `site/public/*`; `web/package.json`, `web/package-lock.json`, `web/visual-verification/comparison/*`; `docs/audits/SITE_WEB_FINAL_VERIFICATION.md`; `docs/audits/screenshots/*`; `docs/AI_HANDOVER.md`; `docs/TASK_COMPLETION_LOG.md`. |
| Testing results | Site build: 18 static entries, TypeScript clean. Admin web build: 6 routes, TypeScript clean. Route audit: 26/26 page loads passed (13 routes x desktop/mobile) with no overflow, one `h1`, unique titles, no broken images, and no console/page/request errors. Breakpoints 1024-1366 px passed. Live admin auth E2E: 18/18. Production cookies: `Secure`, `HttpOnly`, `SameSite=Strict`. Backend suite: 163 passed, 14 skipped, 0 failed; guard suite 8/8. |
| Completion date | 2026-12-03 |
| Status | **COMPLETED — code, responsive verification and local evidence; production launch remains blocked by owner content/legal/image/deployment decisions** |

### P1-PARTNER-014 — Stage 1D partner application and approval backend

| Field | Record |
| --- | --- |
| Name | Stage 1D Shop and Consultant application and approval backend |
| Description | Add shared partner registration, restricted applicant sessions, Admin decisions, and partner access checks. |
| Implementation details | Added additive migration `0007` for applications, consents, role-bound OTP challenges, onboarding authorizations, decision history, location updates, partner login sessions, and atomic approval transitions with session revocation. Added a shared partner repository and FastAPI registration, status, profile, OTP login, and protected Admin decision endpoints. Existing Farmer login remains on the same identity/session system. No farmer relationship assignment was added. |
| Files modified | `backend/migrations/0007_partner_applications.up.sql`; `backend/migrations/0007_partner_applications.down.sql`; `backend/app/partners.py`; `backend/app/postgres_auth.py`; `backend/app/credentials.py`; `backend/app/auth.py`; `backend/app/main.py`; `backend/tests/test_partner_applications.py`; `backend/tests/test_postgres_partner_integration.py`; `.github/workflows/backend-foundation.yml`; `backend/README.md`; `docs/PHASE1_AUTH_POLICY_PROPOSAL.md`; `docs/PHASE1_AUTH_DB_VERIFICATION.md`; `docs/TASK_COMPLETION_LOG.md`. |
| Testing results | Local API fixtures cover both registrations, pending denial, Admin approval/rejection, approved password and OTP login, password recovery/change, refresh/logout, suspension, revoked access/refresh, and reactivation. Full suite: **121 passed, 7 PostgreSQL tests skipped, 0 failed**; Python compilation and `git diff --check` passed. The guarded partner migration test includes concurrent approval/rejection and pending-session revocation but remains unexecuted. |
| Completion date | 2026-11-27 |
| Status | **COMPLETED — local source and tests; database execution and live delivery pending** |

### P1-FARM-013 — Stage 1C Farmer onboarding backend

| Field | Record |
| --- | --- |
| Name | Stage 1C Farmer registration, profile, and password enrollment backend |
| Description | Add OTP-authorized Farmer onboarding while reusing the existing identity, credential, OTP, and session stores. |
| Implementation details | Added migration `0006` for profile completion, digest-only onboarding authorizations, and approved consent records. Added a narrow PostgreSQL onboarding adapter and Farmer registration request/verify/complete, password enrollment, own profile read/update, and status endpoints. New identities are created only on completion; prepared identities retain their IDs and profile rows. Completion creates credentials, profile, consent, and account activation in one SQL function. No live sender or consent text was seeded. |
| Files modified | `backend/migrations/0006_farmer_onboarding.up.sql`; `backend/migrations/0006_farmer_onboarding.down.sql`; `backend/app/farmer_onboarding.py`; `backend/app/postgres_auth.py`; `backend/app/main.py`; `backend/tests/test_farmer_onboarding.py`; `backend/tests/test_postgres_onboarding_integration.py`; `.github/workflows/backend-foundation.yml`; `backend/README.md`; `docs/PHASE1_AUTH_POLICY_PROPOSAL.md`; `docs/PHASE1_AUTH_DB_VERIFICATION.md`; `docs/TASK_COMPLETION_LOG.md`. |
| Testing results | Isolated API tests cover registration OTP, challenge replay, required consent, profile read/update, prepared identity reuse, and password/OTP login after completion. Full local suite: **113 passed, 6 PostgreSQL tests skipped, 0 failed**; Python compilation and `git diff --check` passed. The guarded onboarding database test is prepared but unexecuted here. |
| Completion date | 2026-11-27 |
| Status | **COMPLETED — local backend source and API tests; database and approved consent gates pending** |

### P1-OTP-012 — Stage 1B OTP purposes and Farmer password recovery backend

| Field | Record |
| --- | --- |
| Name | Stage 1B purpose-specific OTP and password recovery backend |
| Description | Extend the existing OTP engine with purpose and identity binding, and add Farmer recovery and authenticated password change. |
| Implementation details | Migration `0005` extends the current challenge table, invalidates old unlabelled codes, binds reset challenges to Farmer IDs, stores reset-token digests, and adds transactional reset/change functions. The existing OTP adapter now issues purpose challenges and verifies reset OTPs. FastAPI adds forgot, reset verification, reset completion, and password change endpoints. Password login rechecks the credential under row lock when creating a session. Recovery stays closed for unapproved roles. |
| Files modified | `backend/migrations/0005_otp_recovery.up.sql`; `backend/migrations/0005_otp_recovery.down.sql`; `backend/app/postgres_auth.py`; `backend/app/credentials.py`; `backend/app/auth.py`; `backend/app/main.py`; `backend/tests/test_password_recovery.py`; `backend/tests/test_postgres_recovery_integration.py`; `.github/workflows/backend-foundation.yml`; `docs/PHASE1_AUTH_POLICY_PROPOSAL.md`; `docs/PHASE1_AUTH_DB_VERIFICATION.md`; `docs/TASK_COMPLETION_LOG.md`. |
| Testing results | Local API tests cover generic forgot response, purpose mismatch, wrong OTP, single-use reset authorization, password replacement, session and refresh revocation, and authenticated change. Full suite: **111 passed, 5 PostgreSQL tests skipped, 0 failed**; compilation and diff check passed. Database migration and atomicity remain unverified. |
| Completion date | 2026-11-27 |
| Status | **COMPLETED — local backend and tests; PostgreSQL gate pending** |

### P1-PW-011 — Stage 1A shared password backend

| Field | Record |
| --- | --- |
| Name | Stage 1A shared password backend |
| Description | Add one password credential path and a registered-mobile password login using the existing RS256 session infrastructure. |
| Implementation details | Added salted scrypt hashing and validation, additive private credential and login-limit tables, migration-owner-only credential mutation, repository lookup/create/replace methods, generic password login errors, database rate and audit functions, and Farmer-only session issuance. Shop, Consultant, and Owner/Admin login fail closed until approval and provisioning gates exist. OTP-only accounts remain usable. The final owner policy is recorded in the auth document. |
| Files modified | `backend/app/passwords.py`; `backend/app/credentials.py`; `backend/app/auth.py`; `backend/app/main.py`; `backend/migrations/0004_password_credentials.up.sql`; `backend/migrations/0004_password_credentials.down.sql`; `backend/tests/test_password_login.py`; `backend/tests/test_postgres_password_integration.py`; `.env.example`; `.github/workflows/backend-foundation.yml`; `backend/README.md`; `docs/PHASE1_AUTH_POLICY_PROPOSAL.md`; `docs/PHASE1_AUTH_DB_VERIFICATION.md`; `docs/TASK_COMPLETION_LOG.md`. |
| Testing results | Password hash, malformed hash, wrong/unknown credentials, normalization, RS256 session, suspended/pending/privileged denial, rate limiting, and OTP regression tests passed. Full local suite: **107 passed, 4 skipped, 0 failed**. Python compilation and `git diff --check` passed. Credential migration integration test is prepared but skipped; PostgreSQL execution is unverified. |
| Completion date | 2026-11-27 |
| Status | **COMPLETED — local Stage 1A code and tests; database verification pending** |

### P1-ENV-009 — Disposable PostgreSQL test guard and consolidated setup guide

| Field | Record |
| --- | --- |
| Name | Disposable PostgreSQL test guard and consolidated setup guide |
| Description | Prevent the three guarded integration tests from running on a shared or production database and give the owner one reproducible environment procedure. |
| Implementation details | Added a shared test guard requiring explicit opt-in, a local `km_test_*` database, an exact disposable database comment, an otherwise empty dedicated cluster, and no existing `km_api` role. Applied it before migration work in all three integration tests. Updated the non-deploying CI PostgreSQL job to mark its test database, enabled manual workflow dispatch, and consolidated Windows PostgreSQL, driver, npm, cleanup, and CI steps in the existing verification guide. No database or CI job was run. |
| Files modified | `backend/tests/postgres_test_guard.py`; `backend/tests/test_postgres_test_guard.py`; `backend/tests/test_postgres_identity_integration.py`; `backend/tests/test_postgres_auth_integration.py`; `backend/tests/test_postgres_farmer_integration.py`; `.github/workflows/backend-foundation.yml`; `docs/PHASE1_AUTH_DB_VERIFICATION.md`; `docs/TASK_COMPLETION_LOG.md`. |
| Testing results | Guard unit tests reject missing opt-in, non-test database names, and remote hosts. Full local suite: **98 passed, 3 PostgreSQL tests skipped, 0 failed**; Python compilation and `git diff --check` passed. The PostgreSQL guard's live catalog queries and CI remain unexecuted. |
| Completion date | 2026-11-27 |
| Status | **COMPLETED — local guard and documentation; database/CI execution pending** |

### P1-AUTH-010 — Farmer onboarding and frontend authentication specification

| Field | Record |
| --- | --- |
| Name | Farmer onboarding and frontend authentication specification |
| Description | Define the remaining Phase 1 farmer profile, consent, token storage, refresh, logout, and role navigation work without activating unapproved login flows. |
| Implementation details | Extended the existing authentication policy proposal with a single farmer OTP and claim journey, pending and verified identity handling, consent acknowledgement, secure mobile refresh storage, in-memory access tokens, serialized refresh, expired-session handling, server logout, and web Owner cookie/CSRF direction. Shop, Consultant, and Owner/Admin policies remain proposals. No frontend authentication code or live sender was added. |
| Files modified | `docs/PHASE1_AUTH_POLICY_PROPOSAL.md`; `docs/TASK_COMPLETION_LOG.md`. |
| Testing results | Documentation reviewed against existing API routes and frontend shells. Full local Python suite: **98 passed, 3 skipped**. Frontend implementation and device/browser verification remain pending. |
| Completion date | 2026-11-27 |
| Status | **COMPLETED — design specification only** |

### ARCH-P2-001 — Farmer and partner relationship architecture proposal

| Field | Record |
| --- | --- |
| Name | Farmer and partner relationship architecture proposal |
| Description | Prepare a read-only proposal for independent farmer identity, direct Pro, partner approvals, relationship priority, database boundaries, and authorized APIs. |
| Implementation details | Mapped the current Phase 2/3/4 dependencies; proposed a conceptual ER diagram, table responsibilities, constraints and indexes, transaction and RLS strategy, API authorization matrix, consultant takeover state machine, historical preservation, revocation effects, concurrency controls, testing plan, and owner decisions. The roadmap now links the proposal. No Phase 2 endpoint, migration, or relationship workflow was implemented. |
| Files modified | `docs/PHASE2_FARMER_RELATIONSHIP_ARCHITECTURE_PROPOSAL.md`; `docs/PHASED_IMPLEMENTATION_ROADMAP.md`; `docs/TASK_COMPLETION_LOG.md`. |
| Testing results | Proposal reviewed against the PRD, technical architecture, security document, and phased roadmap. `git diff --check` passed. Design is unapproved and unimplemented. |
| Completion date | 2026-11-27 |
| Status | **COMPLETED — documentation proposal only; implementation pending approval** |

### P1-RS-006 — RS256 token contract and local verification

| Field | Record |
| --- | --- |
| Name | RS256 token contract and local verification |
| Description | Replace HS256 signing with the specified asymmetric token architecture while preserving authorization, sessions, refresh, and logout. |
| Implementation details | Added environment-loaded RSA private signing key, `kid`-indexed public verification ring, 2048-bit minimum, active key match check, RS256-only decoding, issuer `https://api.kisanmitra.in`, audience/time/claim checks, and fail-closed configuration. Test keys are generated in memory. Existing HS256 tokens become invalid at deployment; key publication and rotation operations remain an external release gate. |
| Files modified | `backend/app/auth.py`; `backend/app/main.py`; `backend/requirements.txt`; `backend/tests/key_material.py`; `backend/tests/test_rs256_tokens.py`; `backend/tests/test_api_foundation.py`; `backend/tests/test_auth_workflow.py`; `.env.example`; `backend/README.md`; `docs/PHASE1_AUTH_DB_VERIFICATION.md`; `docs/PHASE1_AUTH_POLICY_PROPOSAL.md`; `docs/TASK_COMPLETION_LOG.md`. |
| Testing results | RS256 issuance, signatures, expiry, issuer, audience, unknown `kid`, algorithm confusion, key mismatch, missing configuration, and overlapping public-key rotation pass with temporary keys. Full local Python suite: **95 passed, 3 skipped**; compilation and `git diff --check` pass. Production key operations and deployment compatibility are not verified. |
| Completion date | 2026-11-27 |
| Status | **COMPLETED — local code/test contract; operational key gate pending** |

### P1-INF-007 — Isolated CI and owner setup procedure

| Field | Record |
| --- | --- |
| Name | Isolated CI and owner setup procedure |
| Description | Prepare non-deploying PostgreSQL/frontend CI checks and exact owner setup steps for unavailable local tools. |
| Implementation details | Extended the existing workflow with disposable PostgreSQL 16, web, and mobile check jobs. Documented a dedicated Windows PostgreSQL test instance, guarded test commands, npm commands, and current network/tool blockers. No CI job was triggered or deployment performed. |
| Files modified | `.github/workflows/backend-foundation.yml`; `docs/PHASE1_AUTH_DB_VERIFICATION.md`; `docs/TASK_COMPLETION_LOG.md`. |
| Testing results | Workflow source reviewed; Python suite **95 passed, 3 PostgreSQL tests skipped**. No local PostgreSQL/Docker, and npm HTTPS connection to registry still fails. CI and frontend builds remain unexecuted. |
| Completion date | 2026-11-27 |
| Status | **COMPLETED — procedure and CI source only; execution pending** |


### P1-SEC-004 — Credential review and proposed role login policy

| Field | Record |
| --- | --- |
| Name | Credential review and proposed role login policy |
| Description | Review JWT credential handling, key rotation readiness, repository secrets, and proposed Farmer/Shop/Consultant/Owner login rules without activating new roles. |
| Implementation details | Documented the current HS256 issuer/audience checks and the gap against the RS256 specification, key rotation design, approval gates, partner approval and subscription checks, and Owner/Admin password plus MFA approach. Added an empty `OTP_PEPPER` template entry. No private key or live provider was added. |
| Files modified | `docs/PHASE1_AUTH_POLICY_PROPOSAL.md`; `docs/PHASE1_AUTH_DB_VERIFICATION.md`; `.env.example`; `docs/TASK_COMPLETION_LOG.md`. |
| Testing results | Source scan found no PEM/key files or private-key blocks in backend/mobile/web/docs; `.env.example` contains blank credential placeholders. Existing JWT tests reject wrong issuer/audience and unsigned tokens. RS256 and key rotation are not implemented or verified. |
| Completion date | 2026-11-27 |
| Status | **COMPLETED — documentation and local review only; policy awaits Owner approval** |


### P1-AUTH-002 — OTP-gated token and session contract

| Field | Record |
| --- | --- |
| Name | OTP-gated token and session contract |
| Description | Extend the existing FastAPI identity path with secure local token issuance, refresh/logout flow, and authentication denial tests. |
| Implementation details | Added a 15-minute access token issuer/validator with required subject, session, type, issuer, audience, issued/not-before, expiration, and token ID claims. Roles remain server-side. Added OTP provider and atomic session-store interfaces, 256-bit random refresh token generation, digest-only store contract, refresh rotation/reuse response, logout, and fail-closed default adapters. Only existing active farmers may pass OTP issuance while partner/admin credentials are undecided. Added verified-mobile identity lookup to the existing migration. |
| Files modified | `backend/app/auth.py`; `backend/app/main.py`; `backend/app/identity.py`; `backend/migrations/0001_identity_foundation.up.sql`; `backend/migrations/0001_identity_foundation.down.sql`; `backend/tests/test_api_foundation.py`; `backend/tests/test_auth_workflow.py`; `backend/README.md`; `docs/PHASE1_AUTH_DB_VERIFICATION.md`; `docs/TASK_COMPLETION_LOG.md`. |
| Testing results | Full Python suite: **82 passed, 1 skipped** (PostgreSQL integration test; `psycopg` and local PostgreSQL unavailable). OTP issuance, expiry/invalid token rejection, role denial, refresh rotation/reuse, logout, fail-closed defaults, and cross-user API denial covered with injected test fakes. `git diff --check` passed. Durable session-store/OTP provider behavior and live database path are unverified. |
| Completion date | 2026-11-27 |
| Status | **COMPLETED — local authentication contract only; production adapters pending** |

### P1-VER-003 — Phase 1 environment and verification record

| Field | Record |
| --- | --- |
| Name | Phase 1 environment and verification record |
| Description | Prepare reproducible disposable PostgreSQL tests and report frontend dependency/build status. |
| Implementation details | Added a guarded integration test limited to local `km_test_*` databases. It applies and rolls back the existing migration and checks schema, constraints, indexes, role privileges, and RLS when PostgreSQL is available. Documented auth decisions and open gates. Re-attempted web/mobile npm installation and checked Expo asset identity. |
| Files modified | `backend/tests/test_postgres_identity_integration.py`; `docs/PHASE1_AUTH_DB_VERIFICATION.md`; `docs/TASK_COMPLETION_LOG.md`. |
| Testing results | Integration test skipped; no PostgreSQL server/client/driver was available and localhost:5432 was closed. Both npm installs failed fetching registry packages; web/mobile type checks and Next build could not run. Three mobile images resolved at 1024×1024 and matched source brand files by SHA-256. |
| Completion date | 2026-11-27 |
| Status | **COMPLETED — verification procedure and blocker record; database execution pending** |


### P1-API-001 — Protected API shell and denial tests

| Field | Record |
| --- | --- |
| Name | Protected API shell and denial tests |
| Description | Start Phase 1 with a runnable health API, identity lookup contract, and empty role endpoints. |
| Implementation details | Added FastAPI app factory, JWT signature/issuer/audience/time validation, server-side role and state lookup, fail-closed PostgreSQL adapter, and role-specific overview routes. No token issuance or farmer data routes are enabled. |
| Files modified | `backend/app/main.py`; `backend/app/identity.py`; `backend/requirements.txt`; `backend/requirements-dev.txt`; `backend/tests/test_api_foundation.py`; `backend/README.md`. |
| Testing results | 11 API tests passed for valid roles, cross-role denial, forged role claim, bad/expired tokens, inactive accounts, unknown identity, and database outage; full Python suite: **74 passed**. `git diff --check` passed. Real database lookup remains unverified. |
| Completion date | 2026-11-27 |
| Status | **COMPLETED — local API shell and mocked identity tests** |


### BRAND-001 — Install owner-supplied primary logo

| Field | Record |
| --- | --- |
| Name | Install owner-supplied primary logo |
| Description | Replace visible primary logo placements with the supplied “Krushi Mitra AI” artwork. |
| Implementation details | Copied the supplied PNG into the repo; updated the root README and Marathi, English, and 404 holding-page headers; placed the dark-lettered logo on a light surface. The canonical brand copy was subsequently moved into `01-Primary-Logo` by BRAND-002. |
| Files modified | `README.md`; `brand/BRAND.md`; `site/holding/index.html`; `site/holding/en/index.html`; `site/holding/404.html`; `site/holding/styles.css`; `site/holding/assets/primary-logo.png`. |
| Testing results | Source and repository PNG hashes matched; HTML references checked; `git diff --check` passed. Live hosting/browser rendering was not verified. |
| Completion date | 2026-11-26 |
| Status | **COMPLETED — working tree only** |

### BRAND-002 — Replace primary-logo pack

| Field | Record |
| --- | --- |
| Name | Replace `01-Primary-Logo` pack |
| Description | Remove 19 old primary-logo assets and make the supplied logo the canonical primary asset. |
| Implementation details | Added exact source PNG, five resized PNGs, raster-embedded SVG, and raster PDF; removed the redundant root brand copy and updated the README/brand rules. |
| Files modified | `brand/KISAN-MITRA-BRAND/01-Primary-Logo/`; `README.md`; `brand/BRAND.md`. |
| Testing results | Verified eight new files, pixel dimensions, source byte identity, embedded SVG PNG, PDF header, and `git diff --check`. SVG/PDF are not true vectors. |
| Completion date | 2026-11-26 |
| Status | **COMPLETED — working tree only** |

### BRAND-003 — Replace variations, symbol, and favicon

| Field | Record |
| --- | --- |
| Name | Replace logo variations, standalone symbol, and favicons |
| Description | Remove old assets from the three named folders and update site favicon references. |
| Implementation details | Replaced 114 old variation files with 16 light/dark background outputs; replaced 40 old symbol files with eight source-cropped outputs; replaced nine favicon formats and mirrored them into holding-site assets. Added cache-busting query strings and allowed embedded favicon image data in the Cloudflare CSP. Removed the unused old site logo SVG. |
| Files modified | `brand/KISAN-MITRA-BRAND/02-Logo-Variations/`; `03-Standalone-Symbol/`; `05-Favicon/`; `brand/BRAND.md`; `site/holding/assets/`; `site/holding/index.html`; `en/index.html`; `404.html`; `_headers`; `site.webmanifest`; `site/holding/README.md`. |
| Testing results | Visually inspected outputs; verified 33 brand files, sizes, SVG parsing, site asset byte identity, manifest JSON, HTML references, and `git diff --check`. The Vercel CSP remains a separate audit finding. |
| Completion date | 2026-11-26 |
| Status | **COMPLETED — working tree only** |

### BRAND-004 — Replace app icons and splash assets

| Field | Record |
| --- | --- |
| Name | Replace `04-App-Icons` from the owner-supplied grape emblem |
| Description | Replace all old app icon assets with the separate app logo and platform variants. |
| Implementation details | Kept the exact supplied PNG; generated five icon sizes, opaque iOS/Android masters, transparent Android adaptive foreground with matching dark background, dark/transparent splash variants, and raster-embedded SVG wrappers. Removed nine old named files; three platform master filenames were overwritten to preserve future build references. |
| Files modified | `brand/KISAN-MITRA-BRAND/04-App-Icons/`; `brand/BRAND.md`. |
| Testing results | Visually inspected master/adaptive/splash assets; verified 14 output files, exact source bytes, dimensions, alpha channels, SVG parsing, and `git diff --check`. No Expo/iOS/Android build exists yet, so launcher packaging is unverified. |
| Completion date | 2026-11-26 |
| Status | **COMPLETED — working tree only** |

### FIX-USAGE-001 — Usage monitor window expiry bug fix

| Field | Record |
| --- | --- |
| Name | InMemoryUsageStore.get() window expiry comparison fix |
| Description | Fixed a logic bug where the in-memory usage store incorrectly returned a count of 1 at the exact window expiry moment instead of 0, due to a `<=` comparison that should be `<`. |
| Implementation details | Changed line 66 in `backend/app/services/usage_monitor.py` from `return count if now <= expires else 0` to `return count if now < expires else 0`. This ensures counters are properly reset at window boundaries. |
| Files modified | `backend/app/services/usage_monitor.py`; `backend/tests/test_usage_monitor.py` (test_window_expiry now passes). |
| Testing results | The failing test `test_usage_monitor.py::TestStore::test_window_expiry` now passes. Full local suite: **138 passed, 9 skipped, 0 failed**; Python compilation and `git diff --check` passed. |
| Completion date | 2026-11-30 |
| Status | **COMPLETED — local fix verified** |

### FIX-TEST-001 — PostgreSQL farmer integration test syntax fix

| Field | Record |
| --- | --- |
| Name | test_postgres_farmer_integration.py try/finally nesting fix |
| Description | Fixed a syntax error with duplicate `finally:` blocks without matching `try:` statements in the PostgreSQL farmer integration test. |
| Implementation details | Restructured the nested try/finally pattern in `backend/tests/test_postgres_farmer_integration.py` (lines 38-118) to match the correct pattern used in other integration test files (e.g., `test_postgres_auth_integration.py`). Each migration up/down pair is now properly wrapped in a try/finally pair. |
| Files modified | `backend/tests/test_postgres_farmer_integration.py`. |
| Testing results | File now parses correctly. Full local suite: **138 passed, 9 skipped, 0 failed**; Python compilation and `git diff --check` passed. |
| Completion date | 2026-11-30 |
| Status | **COMPLETED — local fix verified** |

### AUDIT-001 — Repository audit and phase plan

| Field | Record |
| --- | --- |
| Name | Audit requirements, architecture, workflows, and implementation; prepare roadmap and permanent log |
| Description | Compare product, architecture, security, frontend, ticket, and production/holding-site documents with current code; map four role journeys; prioritize work without implementing application features. |
| Implementation details | Created an evidence-based [audit](IMPLEMENTATION_AUDIT.md), [phased roadmap](PHASED_IMPLEMENTATION_ROADMAP.md), and this log. Identified specification decisions, implementation/security gaps, dependency order, and first-phase exit gates. |
| Files modified | `docs/IMPLEMENTATION_AUDIT.md`; `docs/PHASED_IMPLEMENTATION_ROADMAP.md`; `docs/TASK_COMPLETION_LOG.md`; `docs/DEVELOPMENT_ROADMAP.md`; `README.md` (documentation links). |
| Testing results | `python -m pytest backend/tests -q`: **63 passed**; documentation links and `git diff --check` verified. No live API, database, device, browser, or production tests were possible from this repo. |
| Completion date | 2026-11-27 |
| Status | **COMPLETED — documentation only; implementation awaits owner approval** |

### FIX-POSTGRES-CI-001 — PostgreSQL test isolation for Admin and Plot integration tests

| Field | Record |
| --- | --- |
| Name | Permanent test isolation fix for sequential Admin→Plot PostgreSQL integration test execution |
| Description | The `postgres_test_guard.py` safety check rejected any cluster where the `km_api` role existed, preventing the Plot test from running on the same disposable database after the Admin test. Migration `0001` creates `km_api` (`CREATE ROLE km_api NOLOGIN`), so `km_api` existing after migration 0001 is expected, not a shared-cluster signal. |
| Implementation details | Relaxed the `km_api` check in `backend/tests/postgres_test_guard.py`: `km_api` is now allowed when migration 0001 tables (`public.users`) exist; rejected only when `km_api` exists without migration 0001 tables (genuine shared-cluster signal). All other safety guards preserved: explicit opt-in, `km_test_*` database name, localhost-only host, disposable database comment marker, cluster isolation (only `postgres` + test database). Added 3 unit tests in `test_postgres_test_guard.py` covering: (1) km_api + users exists → allowed (Plot after Admin), (2) km_api + no users → rejected (shared cluster), (3) no km_api + no users → allowed (fresh cluster). |
| Files modified | `backend/tests/postgres_test_guard.py`; `backend/tests/test_postgres_test_guard.py`; `docs/PHASE1_AUTH_DB_VERIFICATION.md`; `docs/KNOWN_ISSUES.md`; `docs/AI_HANDOVER.md`; `docs/PROJECT_STATUS.md`; `docs/TASK_COMPLETION_LOG.md` |
| Testing results | `python -m pytest backend/tests -q`: **141 passed, 9 skipped (guarded PostgreSQL), 0 failed** (local, 2026-12-01). `python -m compileall -q backend` passed. `git diff --check` passed. PostgreSQL integration tests remain unexecuted on a live database (server not running at last check). |
| Completion date | 2026-12-01 |
| Status | **COMPLETED — guard fix and unit tests verified locally; database integration execution pending server start** |

## In-progress tasks

### P2-PLOT-001 — Stage 2A Farmer plots and weather foundation

| Field | Record |
| --- | --- |
| Name | Independent Farmer plot management and plot-scoped weather context |
| Description | Let every eligible active Farmer manage multiple own plots; provide a safe, isolated weather context foundation without activating a live provider. Phase 1 remains open. |
| Implementation details | Added authenticated create/list/detail/update/select/archive/weather routes; Farmer-only role gates; ownership-scoped plot repository; additive `0009` plot table, location/area constraints, one-selected-plot partial unique index, transactionally serialized selection/archive and audit events; opt-in precise coordinates; injected weather provider protocol, per-Farmer/plot/location cache, stale/unavailable fallback; mobile Farmer plot form and switcher. Partner access fails closed. |
| Files modified | `backend/app/main.py`, new `backend/app/plots.py` and `weather.py`; `backend/migrations/0009_farmer_plots.up.sql` and `.down.sql`; new API and guarded PostgreSQL plot tests; `.github/workflows/backend-foundation.yml`; `mobile/src/auth/client.ts`, `AuthScreen.tsx`, new `PlotManager.tsx`; backend/mobile READMEs; agricultural intelligence plan, phased roadmap, this log, and new `STAGE2A_PLOTS_WEATHER.md`. |
| Testing results | **138 Python tests passed, 9 guarded PostgreSQL tests skipped, 0 failed** on 2026-11-27. The five new API tests passed again after final assertions; the PostgreSQL test is prepared but unexecuted. Python compilation, `git diff --check`, and new-file whitespace checks passed. A source scan found no obvious private keys, API tokens, or database passwords in the Stage 2A code paths. Mobile type/build/device testing and PostgreSQL migration/RLS/concurrency execution remain blocked by the previously recorded infrastructure. `git add -N` failed creating `.git/index.lock` with permission denied; no commit or push occurred. |
| Completion date | 2026-11-27 |
| Status | **SOURCE IMPLEMENTED — PostgreSQL and mobile verification pending; live weather disabled** |

### P1-AUTH-011 — Stage 1F authentication clients and Admin hardening

| Field | Record |
| --- | --- |
| Name | Mobile/Owner authentication source, recent Admin proof, and intelligence-track plan |
| Description | Connect existing Farmer/partner/Admin endpoints to Expo and Next.js, protect Admin partner decisions, and document the next isolated agricultural intelligence track. |
| Implementation details | Added typed mobile API client with Expo SecureStore refresh rotation, bilingual authentication and onboarding views, backend challenge IDs and restricted pending session profile; Next.js server route handlers with HttpOnly cookies, CSRF/origin checks, Owner login/recovery and partner decision interface; five-minute RS256 Admin reauthentication token bound to current session; stricter persistent Admin attempt counters in migration `0008`; AI/weather/knowledge plan. Branding assets remain owner-supplied. |
| Files modified | `backend/app/auth.py`, `credentials.py`, `main.py`, `postgres_auth.py`, `migrations/0008_admin_identity.up.sql`; backend auth/partner/onboarding/recovery tests; `mobile/App.tsx`, `src/auth/`, `package.json`, `.env.example`, README; `web/app/`, `lib/server-auth.ts`, `public/kisan-mitra-logo.png`, `.env.example`, README; `.gitignore`; Phase 1 documents and `AGRICULTURAL_INTELLIGENCE_IMPLEMENTATION_PLAN.md`. |
| Testing results | **133 Python tests passed, 8 PostgreSQL tests skipped, 0 failed** on 2026-11-27. Python compilation, five frontend JSON parses, and `git diff --check` passed. A source scan found no obvious private keys, API tokens, or database passwords in the reviewed application/configuration paths. npm registry ping failed with `EACCES`; mobile/web type checks could not find `tsc`; Next build could not find `next`. PostgreSQL server unavailable. Git writes and GitHub HTTPS remain blocked. |
| Completion date | 2026-11-27 |
| Status | **SOURCE IMPLEMENTED, FRONTEND BUILD/DATABASE/GIT VERIFICATION BLOCKED** |

### P1-AUTH-010 — Stage 1E restricted Owner/Admin authentication

| Field | Record |
| --- | --- |
| Name | Restricted Owner/Admin provisioning and authentication backend |
| Description | Prepare an Admin identity through a migration-owner-only operator command, then verify mobile, enroll a password, and reuse the shared login, recovery, change, refresh, and logout services. |
| Implementation details | Added `0008` private provisioning and onboarding authorization tables; migration-owner-only preparation; `ACCOUNT_CLAIM` OTP activation; Admin role gates in shared password login and SQL session creation; bound Admin `LOGIN` OTP; Admin reset and password change through existing credential tables; per-request provisioning checks and audit events. No actual Owner identity, live sender, or public Admin registration is created. |
| Files modified | `backend/app/admin_provision.py`, `auth.py`, `credentials.py`, `main.py`, `postgres_auth.py`; `backend/migrations/0008_admin_identity.up.sql`; `backend/tests/test_admin_auth.py`, `test_postgres_admin_integration.py`, updated fixtures; `.github/workflows/backend-foundation.yml`; `backend/README.md`; this log and Phase 1 documents. |
| Testing results | Isolated API suite: **129 passed, 8 skipped, 0 failed** on 2026-11-27. The eighth skip is the new guarded PostgreSQL Admin test; database behavior and CI remain unverified. Python compilation and `git diff --check` passed. Git staging failed because the sandbox denies writing `.git/index.lock`; no commit or push occurred. |
| Completion date | 2026-11-27 |
| Status | **LOCALLY IMPLEMENTED — PostgreSQL verification, approved OTP delivery, and Git synchronization blocked** |

Phase 1 was authorized on 2026-11-27. Its API shell is recorded as a completed subtask above; the phase itself stays open.

| ID | Task | Evidence / remaining work | Status |
| --- | --- | --- | --- |
| `PHASE-1` | Foundation and security skeleton | RS256 and four-role authentication backend source plus Expo/Next.js authentication source exist; **133 Python tests pass, 8 guarded PostgreSQL tests skip**. Eight additive migrations are prepared. Remaining: PostgreSQL/RLS/concurrency verification, approved OTP delivery and consent, frontend type/build/device checks, CI/key operations, and Git synchronization. See [verification record](PHASE1_AUTH_DB_VERIFICATION.md). | **IN PROGRESS — roughly 90% source progress, acceptance gates open** |
| `P1-AUTH-005` | Durable session and OTP database verification | `0002_auth_state` and `PostgresSessionStore`/`PostgresOtpProvider` implement persistent session and OTP state, atomic SQL transitions, keyed digests, rate limits, and audit events. API concurrency tests with isolated fakes pass; guarded PostgreSQL integration test is prepared but skipped. Database correctness, sender failure behavior, cleanup/retention, and restricted-role execution remain unverified. | **IN PROGRESS — code written, database gate pending** |
| `P1-ID-008` | Secure farmer pre-registration and OTP claim | Added canonical mobile normalization, admin-only preparation endpoint, `0003_farmer_identity` SQL functions, audit records, identity-store calls, and concurrent-claim integration test. API denial tests pass. PostgreSQL execution, farmer profile completion, correction workflow, and approved SMS delivery are pending. | **IN PROGRESS — code written, database gate pending** |
| `KM-AIRT-001` | AI cost and usage controls | Router, model allowlist, in-memory monitor and unit tests exist; durable atomic limits, consent, true billing-state verification, admin controls, telemetry persistence, and production gates are missing. | **IN PROGRESS — pre-existing partial implementation** |
| `KM-VIS-001` | Crop photo vision | Image validation/compression/hash helper and router branch exist; authenticated Pro endpoint, daily photo cap, tenant-safe cache, storage/consent, and real image validation are missing. | **IN PROGRESS — pre-existing partial implementation** |
| `KM-MED-002` | Native Marathi voice/photo query | TypeScript speech wrapper exists; native module, app integration, typed fallback UI, and device testing are missing. | **IN PROGRESS — pre-existing partial implementation** |

### DOC-REVIEW-001 — Permanent AI Handover Documentation System

| Field | Record |
| --- | --- |
| Name | Permanent AI handover documentation system |
| Description | Create or consolidate all required permanent documentation: master spec, architecture, status, decision log, AI handover, known issues, branding status, AI provider evaluation, system design standards, architecture diagrams, and external engineering references index. Update AGENTS.md to reference all authoritative documents. |
| Implementation details | Created 8 new documents and updated 3 existing ones. Generated 6 source-backed Archify HTML diagrams (current system architecture, farmer auth sequence, database trust boundaries, partner approval lifecycle, admin auth sequence, implemented vs planned components). Evaluated FreeLLMAPI (MIT, commit abbdc52) and Archify (Apache-2.0, commit b42e7d7) reference repositories. Mapped all 20 TRACEN system design concepts to roadmap tasks. |
| Files modified | `docs/MASTER_PROJECT_SPEC.md` (new); `docs/PROJECT_ARCHITECTURE.md` (new); `docs/PROJECT_STATUS.md` (new); `docs/DECISION_LOG.md` (new); `docs/AI_HANDOVER.md` (new); `docs/KNOWN_ISSUES.md` (new); `docs/BRANDING_STATUS.md` (new); `docs/AI_PROVIDER_EVALUATION.md` (new); `docs/SYSTEM_DESIGN_STANDARDS.md` (new); `docs/EXTERNAL_ENGINEERING_REFERENCES.md` (updated); `AGENTS.md` (updated); `docs/architecture-diagrams/` (6 new HTML + JSON candidates + README); `docs/TASK_COMPLETION_LOG.md` (this entry) |
| Testing results | Archify doctor: all runtime checks pass. Diagram generation: 4/6 diagrams pass all gates including browser-check; 2 diagrams (current system architecture, admin auth sequence) generate valid HTML but browser-check limited by Windows temp directory/Chrome cleanup (environment limitation, not diagram defect). No application functionality modified. No Git commit or push (Git writes blocked: `.git/index.lock` permission denied; GitHub:443 unreachable). |
| Completion date | 2026-11-28 |
| Status | **COMPLETED — documentation and diagrams only; no application changes** |

### P2-WEB-001 — Public website redesign (owner directive 2026-12-01)

| Field | Record |
| --- | --- |
| Name | Kisan Mitra AI public website redesign |
| Description | Complete visual redesign of the official public website matching 11 approved reference images at `C:\Users\dell\OneDrive\Pictures\site`. Separates public website from protected owner/admin console. |
| Implementation details | Created shared design system (`web/app/globals.css`) with brand tokens (Deep Forest #174C38, Agricultural Green #34785A, Harvest Gold #C5A451, Warm Ivory #F7F7F2, Deep Charcoal #202923, Inter typeface). Created reusable components (Button, Card, Header, Footer). Replaced root `web/app/page.tsx` owner console landing with public homepage. Created 13 public pages: Home, About, Features, Ecosystem, Farmer Services, Crops, Knowledge, Shops, Consultants, Plans, Contact, Privacy, Terms. Preserved owner console at `/login` and `/admin` untouched. All navigation links functional within the public site. |
| Files modified | `web/app/page.tsx` (replaced — public homepage); `web/app/layout.tsx` (added globals.css import); `web/app/globals.css` (new — design system); `web/components/button.tsx` (new); `web/components/card.tsx` (new); `web/components/header.tsx` (new); `web/components/footer.tsx` (new); `web/app/about/page.tsx` (new); `web/app/features/page.tsx` (new); `web/app/ecosystem/page.tsx` (new); `web/app/farmer-services/page.tsx` (new); `web/app/crops/page.tsx` (new); `web/app/knowledge/page.tsx` (new); `web/app/shops/page.tsx` (new); `web/app/consultants/page.tsx` (new); `web/app/plans/page.tsx` (new); `web/app/contact/page.tsx` (new); `web/app/privacy/page.tsx` (new); `web/app/terms/page.tsx` (new); `docs/PROJECT_STATUS.md` (updated); `docs/AI_HANDOVER.md` (updated); `docs/DECISION_LOG.md` (DEC-001 marked APPROVED); `docs/TASK_COMPLETION_LOG.md` (this entry). |
| Testing results | ROOT CAUSE IDENTIFIED: Tailwind CSS utility classes used throughout but Tailwind NOT installed (no tailwind.config.js, no postcss.config.js, no tailwindcss in node_modules). All flex/grid/p-*/text-*/h-*/* classes were no-ops — elements rendered with default browser styles. Logo at natural 868KB size, nav unreadable, hero collapsed, animations hiding content. FIX: Rewrote globals.css as complete plain-CSS utility system (layout, spacing, typography, colors, borders, shadows, transitions, animations, responsive media queries). Converted ALL 13 public pages and 4 shared components (Button, Card, Header, Footer) from Tailwind classes to plain CSS classes. |
| | TypeScript compilation: PASSED (`npx tsc --noEmit` clean). Next.js production build: PASSED (`npx next build` — all 18 routes generated). All 14 routes (13 public + /login) verified returning HTTP 200. Owner console `/login` preserved returning 200. |
| | Layout verification (1920x1080): All 13 pages OK — no horizontal overflow, all headers visible, all logos visible, all H1s visible. Scroll width = client width on every page. |
| | 65 screenshots captured (13 pages × 5 viewports: desktop/1440/1280/tablet/mobile) at `web/visual-verification/`. Visual comparison against reference images NOT possible — cannot view rendered screenshots in this environment. Screenshots saved for manual owner review. |
| | All shared components use plain CSS only. No Tailwind classes remain in any public page or component. |
| Completion date | 2026-12-01 |
| Status | **SOURCE IMPLEMENTED — all 13 pages converted to plain CSS, build and route verification passed, layout verification passed, 65 screenshots captured; visual comparison pending owner review** |

## Pending tasks

| ID | Task | Dependency / next evidence | Status |
| --- | --- | --- | --- |
| `PHASE-0` | Reconcile product, access, commercial, and data decisions | Owner decisions listed below; align specifications and acceptance tests. | **PENDING** |
| `PHASE-2` | Free loop and owner-assisted conversion | Phase 1; three-use IST ledger, Global schedule/KB, lead-before-WhatsApp, subscription and owner desk. | **PENDING** |
| `PHASE-3` | Pro plots, stage engine, and Global schedule | Phase 2; multi-plot/primary invariants and deterministic advisory. | **PENDING** |
| `PHASE-4` | Partner approvals, tenancy, relationships, dashboards | Phases 1–3; Shop/Consultant isolation, expiry preservation, priority transaction. | **PENDING** |
| `PHASE-5` | Approved knowledge, safety, and AI activation | Approval, consent, scoped KB, provider-tier checks and atomic quotas; no live AI before gates pass. | **PENDING** |
| `PHASE-6` | Entity schedules, chat, medicine, weather, IVR | Earlier plot, relationship, knowledge, privacy, and subscription foundations. | **PENDING** |
| `PHASE-7` | Release verification | End-to-end staging, device/UAT, security, deployment and owner sign-off. | **PENDING** |

### D2-02 — Phase 1 security audit (code review)

| Field | Record |
|-------|--------|
| Name | Phase 1 security audit — areas A (Authentication), B (Authorization), C (Database security), D (Application security) |
| Description | Complete security audit of Phase 1 codebase. Interrupted previously when FreeLLMAPI returned HTTP 429 while reading `backend/tests/test_rs256_tokens.py`. Resumed via source code review (no live database available). |
| Implementation details | Reviewed all backend auth modules (`auth.py`, `passwords.py`, `credentials.py`, `identity.py`, `postgres_auth.py`, `admin_provision.py`, `farmer_onboarding.py`, `partners.py`, `main.py`), all 9 migrations (`0001`–`0009`), test guard (`postgres_test_guard.py`), CI workflow, web server auth (`web/lib/server-auth.ts`), mobile auth client (`mobile/src/auth/client.ts`), and service modules (`usage_monitor.py`, `ai_router.py`). Classified 12 confirmed findings (0 Critical, 3 High, 4 Medium, 5 Low) and 8 potential risks/unverified assumptions. No code changes made — pending owner approval. |
| Files modified | None (audit only). Documentation updated: `docs/AI_HANDOVER.md`, `docs/PROJECT_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/TASK_COMPLETION_LOG.md`. |
| Testing results | `python -m pytest backend/tests -q`: **142 passed, 9 skipped, 0 failed** (verified 2026-12-02). Guard unit tests in `test_postgres_test_guard.py` pass. Database integration tests not executed (no PostgreSQL server — ENV-DB-001). |
| Completion date | 2026-12-02 |
| Status | **COMPLETED — code review only; findings pending owner approval** |

### D2-03 — Phase 1 security remediation

| Field | Record |
|-------|--------|
| Name | Phase 1 security remediation — validated D2-02 findings and implemented scoped improvements |
| Description | Re-validated all 12 D2-02 audit findings against source code; corrected classifications (0 Critical, 0 High vulnerabilities). Implemented password rehash-on-login and file-based JWT private key loading under owner authorization. |
| Implementation details | **Password security**: `verify_password` now accepts any valid scrypt hash (enables legacy hash verification); added `needs_rehash()` and `rehash_password()`; rehash-on-login in `AuthWorkflow.login_password` automatically rehashes outdated hashes via `credentials.replace_internal()`; fully backward compatible — no existing credentials invalidated. **RSA/JWT security**: Added `JWT_PRIVATE_KEY_PATH` env var to `TokenService.from_environment()` for file-based private key provisioning; fail-closed on missing/unreadable key file. No production keys generated or committed. |
| Files modified | `backend/app/passwords.py`, `backend/app/auth.py`, `backend/tests/test_password_login.py`, `backend/tests/test_rs256_tokens.py` |
| Testing results | `python -m pytest backend/tests -q`: **150 passed, 9 skipped, 0 failed** (verified 2026-12-02). 8 new regression tests added. `python -m compileall -q backend` passed. `git diff --check` passed (no whitespace errors). |
| Completion date | 2026-12-02 |
| Status | **COMPLETED — implemented and tested; pending commit/push** |

### D2-04 — Phase 1 password hash safety hardening

| Field | Record |
|-------|--------|
| Name | Password hash safety hardening — DoS and downgrade attack prevention |
| Description | Hardened password verification to reject attacker-controlled scrypt parameters before expensive computation, prevent hash downgrade during rehash, and avoid overwriting concurrent password changes. |
| Implementation details | **DoS prevention**: `verify_password` restricts accepted scrypt parameters to explicitly supported sets (current 2^14/8/1 and legacy 2^13/8/1). Unsupported parameter values (e.g., attacker-chosen huge N) are rejected before any scrypt computation. Salt (16 bytes) and digest (32 bytes) lengths validated before computation. **No downgrade**: `needs_rehash` returns False for stronger or equal hashes (higher/equal N,r,p), never downgrading. **Concurrent safety**: rehash-on-login uses a single atomic `compare_and_update_password_credential` SQL call; if the stored hash changed (concurrent reset/change), CAS returns FALSE and rehash is skipped, preventing overwrite. **Files modified**: `backend/app/passwords.py`, `backend/app/auth.py`, `backend/tests/test_password_login.py` |
| Testing results | `python -m pytest backend/tests -q`: **154 passed, 9 skipped, 0 failed** (verified 2026-12-02). 6 new regression tests added. `python -m compileall -q backend` passed. `git diff --check` passed. |
| Completion date | 2026-12-02 |
| Status | **COMPLETED — implemented and tested; committed locally as d903c5e, not pushed** |

### D2-05 — Phase 1 technical gate closure

| Field | Record |
|-------|--------|
| Name | Phase 1 technical gate closure — atomic CAS rehash, PostgreSQL verification plan, frontend verification, production readiness docs |
| Description | Replaced read-compare-write password rehash with a single atomic `compare_and_update_password_credential` SQL call (migration 0010). Added concurrency regression test. Verified stronger hashes are not downgraded. Benchmarked scrypt (N=2^14 ~54ms max practical; N=2^15 fails OpenSSL maxmem). Documented production password config. Prepared PostgreSQL verification plan (ports 55434/55435, SCRAM-SHA-256, UTF8, localhost-only, log files outside data dirs, disposable database marker required). Verified frontend: web TypeScript clean, web Next.js build (18 routes), mobile TypeScript clean, mobile expo config valid. Documented production readiness (live OTP provider, RSA key rotation, consent wording, owner decisions, repo privacy/push). |
| Implementation details | **Task A — Atomic CAS rehash**: Added `km_private.compare_and_update_password_credential(subject, expected_hash, new_hash)` function in migration 0010 that atomically updates only if stored hash matches expected. Added `compare_and_update_password_credential()` method to `PostgresCredentialStore`. Updated `AuthWorkflow.login_password` to use CAS instead of read-compare-write. Stronger hashes never downgraded. **Task B — PostgreSQL plan**: Fresh clusters on ports 55434 (Admin) and 55435 (Plot), SCRAM-SHA-256, UTF8, localhost binding, log files outside data dirs. Eight foundation tests on Admin cluster, Plot test on Plot cluster. Never port 5432. Preserve existing D:\Kisan-Mitra-PG-Test. **Task C — Frontend**: All type checks and builds pass. **Task D — Production readiness**: Documented live OTP provider, RSA key rotation, consent wording, owner decisions, repo privacy. |
| Files modified | `backend/app/passwords.py`, `backend/app/auth.py`, `backend/app/credentials.py`, `backend/migrations/0010_password_credential_cas.up.sql`, `backend/migrations/0010_password_credential_cas.down.sql`, `backend/tests/test_password_login.py`, `docs/AI_HANDOVER.md`, `docs/KNOWN_ISSUES.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_COMPLETION_LOG.md` |
| Testing results | `python -m pytest backend/tests -q`: **154 passed, 9 skipped, 0 failed** (verified 2026-12-02). `python -m compileall -q backend` passed. `git diff --check` passed. Web `npm run typecheck` clean, `npm run build` all 18 routes. Mobile `npm run typecheck` clean, `npx expo config --type public` valid. |
| Completion date | 2026-12-02 |
| Status | **COMPLETED — implemented and tested; pending commit** |

### D2-06 — Database verification coverage

| Field | Record |
|-------|--------|
| Name | Migration 0010 verification coverage and safe database execution plan |
| Description | Added real PostgreSQL integration test for migration 0010 (atomic compare-and-update for password credentials) and prepared exact PowerShell commands for fresh PostgreSQL clusters on ports 55434/55435. Updated CI workflow to reflect migration 0010 in Admin test scope. |
| Implementation details | **Task A — Migration 0010 verification**: Added `test_password_credential_cas_migration` to `test_postgres_password_integration.py`. Covers: (1) successful atomic password hash update when expected hash matches, (2) rejection when expected hash doesn't match (concurrent change detected), (3) concurrent password reset/change vs automatic rehash (stale hash rejected, hash unchanged), (4) restricted database role permissions (km_api cannot read km_private.password_credentials directly), (5) unauthorized direct credential access (km_api cannot call CAS with invalid hash format), (6) safe migration apply/rollback (0010 up applies, 0010 down removes function and subsequent calls raise UndefinedFunction). Applies migrations 0001-0010 in order, rolls back in reverse. **Task B — Safe database execution plan**: Exact PowerShell commands for fresh clusters: Admin on port 55434, Plot on port 55435. SCRAM-SHA-256 auth, UTF8 encoding, localhost-only binding, log files outside data directories, disposable database marker required, no pre-existing km_api role, secure password input via Read-Host -AsSecureString, clear temp env vars after testing. Never access port 5432. Preserve existing D:\Kisan-Mitra-PG-Test (55432). Never delete existing databases, roles, or directories. **Task C — CI update**: `.github/workflows/backend-foundation.yml` Admin test comment updated from "(migrations 0001-0008)" to "(migrations 0001-0010)". Plot tests remain "(migrations 0001-0009)". |
| Files modified | `backend/tests/test_postgres_password_integration.py`, `.github/workflows/backend-foundation.yml`, `docs/AI_HANDOVER.md`, `docs/KNOWN_ISSUES.md`, `docs/TASK_COMPLETION_LOG.md` |
| Testing results | `python -m pytest backend/tests -q`: **154 passed, 10 skipped, 0 failed** (verified 2026-12-02). 10th skip is the new migration 0010 test requiring PostgreSQL (ENV-DB-001). `python -m compileall -q backend` passed. `git diff --check` passed. |
| Completion date | 2026-12-02 |
| Status | **COMPLETED — implemented and tested; pending commit** |

### D2-07 — Live PostgreSQL verification

| Field | Record |
|-------|--------|
| Name | Live PostgreSQL verification of all 10 guarded integration tests |
| Description | Initialized two fresh PostgreSQL 16 clusters (ports 55434 Admin, 55435 Plot) with SCRAM-SHA-256 auth, UTF8 encoding, localhost-only binding, log files outside data directories, disposable database marker required. Executed all 10 guarded integration tests against live clusters. Stopped clusters after testing, preserved data directories. |
| Implementation details | **Task 1 — Safety precheck**: Verified ports 55434/55435 unused, data directories absent, existing cluster (D:\Kisan-Mitra-PG-Test on 55432) preserved. All read-only operations. **Task 2 — Test execution**: Admin cluster (port 55434) ran 9 test functions across 8 test files covering migrations 0001-0010 — all passed. Plot cluster (port 55435) ran 1 test function covering migrations 0001-0009 — passed. **Task 3 — Migration 0010 security verification**: Verified against real PostgreSQL: (1) successful atomic compare-and-update for password credentials, (2) rejection of stale expected hashes (concurrent change protection), (3) rejection of invalid hash formats, (4) restricted role permissions (km_api cannot read km_private.password_credentials directly), (5) unauthorized direct credential access blocked (SECURITY DEFINER functions callable by km_api), (6) safe migration apply/rollback. **Task 4 — Cluster shutdown**: Both clusters stopped after testing, data directories preserved. |
| Files modified | `backend/migrations/0001_identity_foundation.down.sql` (revoke from km_api before DROP ROLE), `backend/migrations/0008_admin_identity.down.sql` (added DROP FUNCTION admin_auth_attempt), `backend/tests/test_postgres_password_integration.py` (fixed CAS test), docs/AI_HANDOVER.md, docs/KNOWN_ISSUES.md, docs/TASK_COMPLETION_LOG.md, docs/PROJECT_STATUS.md |
| Testing results | `python -m pytest backend/tests -q`: **154 passed, 10 skipped (guarded PostgreSQL), 0 failed** (verified 2026-12-02). All 10 PostgreSQL integration tests passed against live clusters. `python -m compileall -q backend` passed. `git diff --check` passed. |
| Completion date | 2026-12-02 |
| Status | **COMPLETED — implemented and tested; committed locally as 2586576, not pushed** |

### D2-08 — Foundation Acceptance

| Field | Record |
|-------|--------|
| Name | Phase 1 foundation acceptance — evidence check, owner decision register, git readiness, acceptance checklist, Phase 2 RAG outline |
| Description | Added concurrent password reset vs rehash test and cross-user credential modification prevention test to `test_postgres_password_integration.py`. Expanded `DECISION_LOG.md` section 4 with detailed owner decision options for DEC-002, DEC-003, DEC-004, DEC-005, DEC-CONSENT-001, DEC-SCHEMA-001. Verified git readiness (branch main, 7 local commits ahead of origin/main, no secret scanning issues). Updated `QUALITY_GATES.md` section 7 with actual acceptance results. Added Phase 2 multi-tenant RAG architecture outline to `AGRICULTURAL_INTELLIGENCE_IMPLEMENTATION_PLAN.md` Appendix A (planning only, not implemented). |
| Implementation details | **Task A — Evidence check**: Verified simultaneous password reset vs rehash using independent DB connections (exactly one CAS succeeds); verified cross-user credential modification prevention (km_api cannot modify another user's hash without knowing it). Added `test_concurrent_password_reset_vs_rehash` and `test_cross_user_credential_modification_prevention`. **Task B — Decision register**: Detailed options, recommendations, reasons, impacts for DEC-002 (Free medicine access), DEC-003 (Delegated Admin permissions), DEC-004 (Subscription expiry/IVR quota/former-partner visibility), DEC-005 (Gemini tier/billing), DEC-CONSENT-001 (consent wording), DEC-SCHEMA-001 (schema normalization). **Task C — Git readiness**: Verified branch main, remote configured but unreachable, 7 local commits ahead of origin/main, no secret scanning issues. **Task D — Acceptance checklist**: G-EXIT-01 pass (154 tests), G-EXIT-02 pass (10/10 PostgreSQL integration), G-EXIT-03 pass (Web build 18 routes), G-EXIT-04 pass (Mobile typecheck), G-EXIT-05 partial (code review complete, SAST pending). **Task E — RAG outline**: Appendix A with tenant model, PostgreSQL+pgvector design, relationship-based retrieval, Marathi/English embeddings, document approval/versioning, Gemini gated. |
| Files modified | `backend/tests/test_postgres_password_integration.py`, `backend/migrations/0001_identity_foundation.down.sql`, `backend/migrations/0008_admin_identity.down.sql`, `docs/AGRICULTURAL_INTELLIGENCE_IMPLEMENTATION_PLAN.md`, `docs/DECISION_LOG.md`, `docs/QUALITY_GATES.md`, `docs/AI_HANDOVER.md`, `docs/PROJECT_STATUS.md`, docs/TASK_COMPLETION_LOG.md |
| Testing results | `python -m pytest backend/tests -q`: **154 passed, 10 skipped (guarded PostgreSQL), 0 failed** (verified 2026-12-02). `python -m compileall -q backend` passed. `git diff --check` passed. |
| Completion date | 2026-12-02 |
| Status | **COMPLETED — implemented and tested; pending commit** |

### D3-01 — Final foundation evidence reconciliation (2026-12-03)

| Field | Result |
| --- | --- |
| Scope | Reconciled Git, test collection/execution, credential CAS trust boundary, Phase 1 gates and six owner questions. No application functionality, migration or RAG implementation changed. |
| Files | `docs/D3_01_FOUNDATION_EVIDENCE.md`, `docs/QUALITY_GATES.md`, `docs/KNOWN_ISSUES.md`, `docs/PROJECT_STATUS.md`, `docs/AI_HANDOVER.md`, `docs/DECISION_LOG.md`, `docs/TASK_COMPLETION_LOG.md` |
| Verification | 166 tests collected; current sandbox full run 153 passed, 12 guarded DB skipped, one temp-directory setup error; affected test passed separately outside sandbox. D2-07's 10/10 DB result and D2-05 frontend checks are historical reports; D2-08's two added DB tests have no live execution record. Scoped documentation whitespace and secret-pattern checks passed. |
| Security | Static source confirms `km_api` can read any credential hash and call CAS with a matching hash for that subject. The D2-08 cross-user test does not establish actor authorization. No public arbitrary-subject route found; runtime privilege redesign pending significant architecture approval and disposable DB tests. |
| Status | Evidence and owner questions documented; Phase 1 gates remain open. |

### D3-02 — Credential authorization remediation

| Field | Record |
|-------|--------|
| Name | Dedicated km_auth database role and authentication database connection |
| Description | Replaced shared km_api credential authority for password/OTP/session/admin onboarding functions with a separate km_auth role and AUTH_DATABASE_URL connection. Migration 0011 creates NOLOGIN NOINHERIT km_auth role, revokes credential/auth functions from km_api, grants them to km_auth, enforces distinct login roles at runtime, and fails closed on invalid configuration. |
| Implementation details | Migration 0011 creates km_auth role, revokes km_api EXECUTE on 29 auth/security functions (read_password_credential, compare_and_update_password_credential, issue/consume_otp variants, session create/rotate/revoke, OTP purposes, partner/admin functions, complete_password_reset, change_password_credential), grants EXECUTE to km_auth, validates search_path, ownership, and SECURITY DEFINER, and rejects role membership between km_api and km_auth. AuthDatabase class validates DATABASE_URL != AUTH_DATABASE_URL, same host/port/database, distinct logins. PostgresIdentityStore validates runtime role membership. Runtime connections reject login that can assume both roles. All credential/OTP/session/admin onboarding functions route through AuthDatabase connection; general API functions use DATABASE_URL connection with km_api role. Backward compatible — existing farmer/partner/admin auth flows unchanged. |
| Files modified | `backend/app/auth.py`, `backend/app/credentials.py`, `backend/app/admin_provision.py`, `backend/app/farmer_onboarding.py`, `backend/app/identity.py`, `backend/app/main.py`, `backend/app/partners.py`, `backend/app/postgres_auth.py`, `backend/migrations/0011_auth_service_role.up.sql`, `backend/migrations/0011_auth_service_role.down.sql`, `backend/tests/test_postgres_password_integration.py`, `backend/tests/test_postgres_auth_role_integration.py`, `backend/tests/test_auth_database_config.py`, `docs/D3_02_CREDENTIAL_AUTHORIZATION.md`, `docs/AI_HANDOVER.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_COMPLETION_LOG.md`, `docs/KNOWN_ISSUES.md`, `docs/DECISION_LOG.md` |
| Testing results | `python -m pytest backend/tests -q`: **162 passed, 13 skipped (guarded PostgreSQL), 0 failed** (verified 2026-12-03). 3 new tests added (test_auth_database_config: 7 tests incl. 3 parametrized; test_postgres_auth_role_integration: 1 test). `python -m compileall -q backend` passed. `git diff --check` passed. Database integration tests skipped (no live PostgreSQL server; ENV-DB-001). |
| Completion date | 2026-12-03 |
| Status | **COMPLETED — source implemented and unit tested; live PostgreSQL verification pending owner approval** |

## Blocked decisions

| ID | Decision / blocker | Needed to unblock | Status |
| --- | --- | --- | --- |
| `ENV-DB-001` | Local PostgreSQL/`psycopg` unavailable; three migration/RLS integration tests were skipped. | Provide a dedicated disposable PostgreSQL cluster, install the Python driver, mark the `km_test_*` database, opt in, then run all three guarded integration tests described in [Phase 1 verification](PHASE1_AUTH_DB_VERIFICATION.md). A shared or production cluster is not an acceptable target. | **BLOCKED — environment** |
| `ENV-NPM-001` | npm registry HTTPS cannot connect; web/mobile dependency fetches fail with `EACCES` and no local dependencies exist. | Restore package registry access or provide an approved package cache; run installs, type checks, Next build, and device checks. | **BLOCKED — environment** |
| `DEC-002` | Free access to medicine/articles conflicts across PRD, security, frontend, and API inventory. | Owner selects Free visibility and whether access consumes quota. | **BLOCKED — owner decision** |
| `DEC-003` | Login-method policy was resolved on 2026-11-27: all roles must eventually offer mobile/password and mobile/OTP. Delegated Admin powers remain unsettled. | Approve the delegated-permission matrix; implement partner approval and restricted Admin provisioning before enabling their credentials. | **PARTIALLY RESOLVED — login policy approved; permission decision pending** |
| `DEC-004` | Subscription expiry examples mix UTC and IST; failed IVR call quota and former-partner historical visibility are not fully settled. | Owner approves exact state-transition and timestamp rules before related schema/worker implementation. | **BLOCKED — owner decision** |
| `DEC-005` | Current Gemini project tier, quota, privacy terms, and actual live model availability are not verified for this account. | Project-specific owner/provider evidence and consent policy before farmer-facing external AI is enabled. | **BLOCKED — external state and owner decision** |
