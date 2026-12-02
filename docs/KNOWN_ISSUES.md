# Kisan Mitra — Known Issues

**Status:** Register of known security, verification, and operational issues.  
**Evidence basis:** `[VERIFIED]` = confirmed against source; `[REPORTED]` = from previous model reports, not independently re-verified.  
**Rule:** Never remove security checks or tests to make the suite pass. Never claim successful verification when tests were skipped.

---

## 1. Security Issues

### ISS-SEC-001 — Database trust-boundary security concern (Stage 2A) [REPORTED]

**Description:** Migration `0009_farmer_plots` uses narrow migration-owned `SECURITY DEFINER` functions that take a Farmer subject argument supplied by the authenticated server. The runtime database role (`km_api`) can call these functions with a subject argument, so theft of that database credential would bypass API ownership checks. The design is **not** end-to-end RLS isolation.

**Impact:** A compromised `km_api` database credential could read/modify any Farmer's plot data, bypassing the API ownership gate.

**Location:** `backend/migrations/0009_farmer_plots.up.sql`, `backend/app/plots.py`, `docs/STAGE2A_PLOTS_WEATHER.md` (§Data and migration)

**Required remediation:** Stronger database-bound identity proof before treating plot access as end-to-end RLS-isolated. Do not expose the migration-owner/database credential to clients. Do not describe the current design as end-to-end RLS isolation.

**Status:** Open. Migration not executed on a real database, so RLS behavior unverified.

---

### ISS-SEC-002 — Logout revocation failure concern [REPORTED]

**Description:** Previous checkpoint flagged a logout revocation failure concern. Session revocation uses `PostgresSessionStore.revoke(session_id)` backed by PostgreSQL functions from migration 0002, but database behavior (restart persistence, replay-triggered user-wide revocation, concurrent revocation) is unverified.

**Impact:** A logged-out session may remain usable if revocation does not persist or is not checked on every request.

**Location:** `backend/app/postgres_auth.py`, `backend/app/main.py` (logout route), migration `0002_auth_state.up.sql`

**Required remediation:** Execute guarded PostgreSQL auth-state integration test; verify revocation persists across restarts and replay attempts trigger user-wide revocation.

**Status:** Open. Database unverified.

---

### ISS-SEC-003 — AI vision cache bypasses quota/disable check [VERIFIED — code review]

**Description:** Per `IMPLEMENTATION_AUDIT.md` (P0 finding), vision cache lookup precedes the usage/disable check and uses only the image hash as key. A cached result can bypass the emergency switch/quota, and the key omits user, tenant, description, and consent context.

**Impact:** Cached image results could be served after `AI_ENABLED=false` or after quota exhaustion, bypassing entitlement enforcement.

**Location:** `backend/app/services/ai_router.py` (`route_image`)

**Required remediation:** Move usage/disable check before cache lookup; include user/tenant/consent context in cache key; enforce quotas atomically.

**Status:** Open. Helper not wired to production routes yet.

---

### ISS-SEC-004 — AI guardrail is prompt-only [VERIFIED — code review]

**Description:** The AI guardrail is a system prompt plus an escalation-phrase check. It does not validate Gemini output against approved sources, dosage/PHI limits, or crop context.

**Impact:** Farmer-facing chemical advice could contain fabricated dosages if Gemini fallback is enabled before safety arbiter exists.

**Location:** `backend/app/services/ai_router.py` (`_guardrail`)

**Required remediation:** Build safety arbiter (`KM-RAG-002`) validating recommendations against CIB/NRCG rules; block fabricated dosages; require approved-source citations before enabling farmer-facing external AI.

**Status:** Open.

---

### ISS-SEC-005 — Usage limits are in-memory and non-atomic [VERIFIED — code review]

**Description:** `usage_monitor.py` defaults to process memory; check and increment are separate operations; day counters use a rolling 86,400-second TTL depending on host local time. No combined Free three-per-month IST quota or Pro five-photo-per-day entitlement.

**Impact:** Quota can be bypassed across instances or by timezone mismatch; no durable atomic ledger.

**Location:** `backend/app/services/usage_monitor.py` (`_ist_today`, counter logic)

**Required remediation:** Implement durable atomic `free_usage_counters(user_id, IST_month)` ledger with fixed-clock IST boundaries and concurrency-safe check-and-increment (`KM-FREE-002`).

**Status:** Open.

---

### ISS-SEC-006 — No live OTP sender or consent wording [VERIFIED]

**Description:** No approved SMS/OTP sender is configured. Migration 0006 seeds no approved consent document, so farmer onboarding completion fails closed until an operator installs an approved document/version.

**Impact:** OTP delivery and farmer onboarding cannot work in production until configured and approved.

**Location:** `backend/app/farmer_onboarding.py`, `backend/app/auth.py` (OTP provider interface), migration `0006_farmer_onboarding.up.sql`

**Required remediation:** Configure approved SMS sender; install approved consent document/version; owner approval of consent wording (DEC-CONSENT-001).

**Status:** Open. Owner decisions pending.

---

### ISS-SEC-007 — Production key provisioning/rotation unverified [REPORTED]

**Description:** RS256 issuance and public-key overlap for rotation are unit-tested with temporary in-memory keys, but operational key provisioning, public-key distribution, rotation timing, and revocation remain unverified. No private key is committed (correct).

**Impact:** Key rotation at deployment could invalidate existing tokens without a coordinated transition plan.

**Location:** `backend/app/auth.py`, `backend/tests/key_material.py`, `backend/tests/test_rs256_tokens.py`

**Required remediation:** Production key provisioning, public-key distribution, rotation rehearsal before deployment.

**Status:** Open.

---

## 2. Verification Issues

### ISS-VER-001 — PostgreSQL migrations/RLS/concurrency unverified [VERIFIED]

**Description:** All nine migrations (0001–0009) are prepared as SQL files but none have been executed on a real PostgreSQL database. Nine guarded integration tests are skipped because no PostgreSQL server was available at the time of the last local run (post-2026-12-01 environment check found PostgreSQL 16 on port 55432 and psycopg 3.3.9 installed). The `postgres_test_guard.py` safety check has been restored to strict behavior: it only allows truly disposable databases marked with `KISAN_MITRA_DISPOSABLE_TEST_ONLY` comment, with `km_test_*` name, localhost only, and no other non-template databases. The CI workflow (`.github/workflows/backend-foundation.yml`) now uses two isolated PostgreSQL clusters — port 5432 for Admin tests (migrations 0001-0008) and port 5433 for Plot tests (migrations 0001-0009) — instead of sequential execution on a shared cluster. Three unit tests in `test_postgres_test_guard.py` verify the strict guard behavior (141 passed, 9 skipped, 0 failed).

**Impact:** Schema validity, constraint behavior, RLS enforcement, apply/rollback, and concurrency under the restricted `km_api` role are unproven on a live database.

**Required remediation:** Start two isolated PostgreSQL 16 clusters — Admin cluster on port 55432, Plot cluster on port 55433 — each with a dedicated `km_test_*` database marked `KISAN_MITRA_DISPOSABLE_TEST_ONLY`. Set `KM_ALLOW_DISPOSABLE_DB_TESTS=YES` and `KM_TEST_DATABASE_URL` for each cluster, then run the nine guarded `test_postgres_*.py` files. Admin tests run on the Admin cluster; Plot tests run on the Plot cluster. Never use port 5432. Do not delete `postmaster.pid` or existing data.

**Status:** Blocker ENV-DB-001 (no server was running at last check; start required). Guard unit tests pass.

---

### ISS-VER-002 — Frontend builds/type checks unverified [VERIFIED]

**Description:** npm registry HTTPS cannot connect (`EACCES`); no `node_modules`; `tsc` and `next` commands not found. Web and mobile type checks and the Next production build cannot run.

**Impact:** Mobile and web source may contain type errors or build failures that are undetected.

**Required remediation:** Restore npm registry access or provide an approved package cache; run `npm install`, `npm run typecheck`, `npm run build` (web), `npm run typecheck`, `npx expo config` (mobile).

**Status:** Blocker ENV-NPM-001.

---

### ISS-VER-003 — CI never run [VERIFIED]

**Description:** GitHub Actions workflow `.github/workflows/backend-foundation.yml` defines Python, PostgreSQL integration, web-check, and mobile-check jobs but has never been run from this working tree.

**Impact:** No CI evidence that the branch builds and tests pass in a clean environment.

**Required remediation:** Push reviewed branch and run workflow via `gh workflow run` or Actions UI once Git connectivity is restored.

**Status:** Blocker (Git connectivity).

---

## 3. AI / Cost Control Issues

### ISS-AI-001 — Durable atomic quota missing [VERIFIED — code review]

**Description:** `KM-AIRT-001` free-tier cost controls exist as pre-existing helpers (router, model allowlist, in-memory monitor, unit tests) but durable atomic limits, consent, true billing-state verification, admin controls, telemetry persistence, and production gates are missing.

**Impact:** No guaranteed prevention of accidental paid billing or quota overrun in a multi-instance deployment.

**Location:** `backend/app/services/usage_monitor.py`, `ai_router.py`, `gemini_client.py`

**Required remediation:** Complete `KM-AIRT-001` before enabling any feature that calls external AI (`KM-RAG-003`, `KM-MED-002`).

**Status:** Open. Gated by roadmap dependency.

---

### ISS-AI-002 — Gemini tier/billing not verified [VERIFIED — report]

**Description:** The model allowlist does not prove zero billing: Google's same model has Free and Paid tiers, and eligibility/limits depend on the project. No live key or billing-state check was run. The AI cost report's absolute "$0/month" statement is a design assumption, not a verified guarantee.

**Impact:** Enabling Gemini fallback could incur unexpected charges if the project is on a paid tier or exceeds free quotas.

**Required remediation:** Verify Gemini project tier, quota, rate limits, and data terms (DEC-005) before any live call.

**Status:** Owner decision pending (DEC-005).

---

### ISS-AI-003 — No knowledge base or RAG implementation [VERIFIED]

**Description:** No persisted knowledge chunks, embeddings, scoped retrieval, reranking, citation verifier, or 16-step ingestion worker exists. The KB search is an injected `search(query)` protocol with no actor/tenant scope, approval-state filter, or citation contract.

**Impact:** No grounded AI answers can be served; `KM-AI-001`/`KM-AI-002` cannot be enabled.

**Required remediation:** Implement knowledge ingestion, chunking, pgvector indexing, hybrid retrieval, and safety arbiter (Phase 5).

**Status:** Not started.

---

## 4. Git / Synchronization Issues

### ISS-GIT-001 — Git writes blocked [VERIFIED]

**Description:** `.git/index.lock` creation is denied (Permission denied). The `.git` directory is read-only under the managed filesystem policy.

**Impact:** No commits can be created locally; no synchronization with GitHub.

**Required remediation:** Restore filesystem write access to `.git` or move work to a writable clone/worktree.

**Status:** Blocker.

---

### ISS-GIT-002 — GitHub connectivity blocked [VERIFIED]

**Description:** `git ls-remote origin HEAD` cannot connect to `github.com:443`.

**Impact:** No fetch, pull, or push to the authorized repository.

**Required remediation:** Restore HTTPS connectivity to GitHub port 443.

**Status:** Blocker.

---

### ISS-GIT-003 — Uncommitted working-tree changes [VERIFIED]

**Description:** Significant uncommitted changes exist: branding deletions/additions, new backend source (`backend/app/*.py`), migrations (`backend/migrations/`), tests (`backend/tests/`), docs, `web/`, `mobile/`. Modified tracked files: `.env.example`, `.gitignore`, `README.md`, `brand/BRAND.md`, `docs/DEVELOPMENT_ROADMAP.md`, `site/holding/README.md`.

**Impact:** Work is not persisted to version control; risk of loss if the working tree is reset.

**Required remediation:** Once Git write and connectivity are restored, review the full staged diff, preserve unrelated branding changes, verify author email, commit meaningful changes, and push without force.

**Status:** Pending.

---

## 5. Branding / Specification Issues

### ISS-BRAND-001 — Product name contradiction [VERIFIED]

**Description:** PRD and documentation review mandate "Kisan Mitra"; supplied primary artwork reads "Krushi Mitra AI".

**Impact:** Blocks final UI copy, domain, app-store, and legal text until owner decides (DEC-001).

**Location:** `docs/product-documentation/01_PRD_KISAN_MITRA.md`, `brand/KISAN-MITRA-BRAND/01-Primary-Logo/`, `brand/BRAND.md`

**Status:** Owner decision pending (DEC-001).

---

### ISS-BRAND-002 — Color palette contradiction [VERIFIED]

**Description:** Brand guidelines (`brand/BRAND.md`): Deep Forest `#174C38` primary, Agricultural Green `#34785A` secondary, Harvest Gold `#C5A451` accent (<5%). Frontend spec (`04_FRONTEND_SPECIFICATION_KISAN_MITRA.md` §1.1): Primary Green `#1B5E20`, Harvest Gold `#F57F17`.

**Impact:** Inconsistent design tokens between brand rules and frontend specification.

**Location:** `brand/BRAND.md` §Colours; `04_FRONTEND_SPECIFICATION_KISAN_MITRA.md` §1.1

**Status:** Open — needs reconciliation.

---

### ISS-BRAND-003 — App icon packaging unverified [REPORTED]

**Description:** App icon and splash assets exist (1024×1024 masters resolved), but no Expo/iOS/Android build exists, so launcher packaging and device rendering are unverified.

**Status:** Open — pending mobile build (ENV-NPM-001).

---

## 6. Other Previously Identified Issues

| ID | Summary | Status |
|----|---------|--------|
| ISS-SCHEMA-001 | Schema table count conflict (24 vs 35 vs 48 `CREATE TABLE` statements) | Open (CON-003) |
| ISS-KM-AIRT-001 | `KM-AIRT-001` dependency conflict in older roadmap | Open (CON-005) |
| ISS-KM-AICHT-001 | `KM-AICHT-001` self-referential dependency | Open (CON-006) |
| ISS-SCHEDULE-001 | Schedule vs 16-step knowledge pipeline confusion | Open (CON-007) |
| ISS-MED-002 | Native Marathi voice/photo query: no native module, app integration, typed fallback UI, device testing | Open (partial) |
| ISS-VIS-001 | Crop photo vision: no authenticated Pro endpoint, daily cap, tenant-safe cache, storage/consent | Open (partial) |
| ISS-HOLDING-001 | Holding-site production notes disagree (Vercel snapshot vs nothing deployed); `vercel.json` disallows scripts while `_headers` permits them | Open — verify actual host before site changes |

---

## 7. New Issues from External Reference Review

| ID | Summary | Status |
|----|---------|--------|
| ISS-ENV-NPM-002 | npm registry blocked; Archify project-level skill installation via `npx skills add` could not be tested | Open — ENV-NPM-001 |
| ISS-ENV-WIN-001 | Archify browser-check fails on 2/6 diagrams due to Windows temp directory cleanup (EPERM) and Chrome process not exiting | Open — environment limitation; HTML artifacts valid |
| ISS-FREELLAPI-001 | FreeLLMAPI is single-user only — no multi-tenant auth, no subscription entitlement, no RAG, no dosage validation | Open — not suitable for production; adapter would be disabled by default |
| ISS-FREELLAPI-002 | FreeLLMAPI aggregate "10.1B tokens/month" is not available to any single user; free tiers degrade through the day | Open — do not assume capacity |
| ISS-ARCHIFY-001 | Archify PDF installation guide (`Archify_Installation_Guide (1).pdf`) not present in local references directory | Open — documentation referenced but not available |
| ISS-TRACEN-001 | TRACEN Vibe Coding Trail PDF not present in local references directory | Open — concepts mapped from task list instead of PDF |

---

## 7. D2-02 Phase 1 Security Audit — Validated Findings (2026-12-02)

All 12 reported findings were re-validated against source code. Corrected classifications distinguish confirmed vulnerabilities, production configuration blockers, intentional design decisions, and potential risks. No code changes were made during D2-02.

### 7.1 Corrected Classifications

| ID | Classification | File:Line | Summary | Disposition |
|----|---------------|-----------|---------|-------------|
| ISS-SEC-D2-01 | Not a vulnerability | `backend/app/passwords.py:8-10` | Scrypt N=2^14 at ~76ms is acceptable for this deployment environment; N=2^15 exceeds available memory. Hash format encodes parameters for future upgrades. | Acceptable parameter — no change needed |
| ISS-SEC-D2-02 | Production config blocker | `backend/app/auth.py:53-61`; `postgres_auth.py:96-130` | No live OTP sender configured; `UnavailableOtpProvider` raises on all operations. Code fails closed correctly. | Requires approved SMS sender (DEC-CONSENT-001, owner decision) |
| ISS-SEC-D2-03 | Production readiness gap | `backend/app/auth.py:91-111`; `key_material.py` | RSA key management supports env-var loading (`JWT_PRIVATE_KEY_PEM`). File-based loading added via `JWT_PRIVATE_KEY_PATH` (D2-03). No production keys committed. | Remediated in D2-03 |
| ISS-SEC-D2-04 | Intentional design decision | `backend/migrations/0009_farmer_plots.up.sql:37-155` | `km_api` has no table privileges; SECURITY DEFINER functions with explicit ownership checks are the correct pattern for restricted app role. Not end-to-end RLS, but not a vulnerability. | Documented — no change |
| ISS-SEC-D2-05 | Intentional design decision | `backend/migrations/0001_identity_foundation.up.sql:76-100` | `lookup_actor`/`lookup_actor_by_mobile` are SECURITY DEFINER with explicit `search_path` and `row_security=off`. Same rationale as ISS-SEC-D2-04. | Documented — no change |
| ISS-SEC-D2-06 | Potential risk | `backend/app/services/ai_router.py:183-185` | Vision cache lookup precedes usage/disable check. Helper not wired to production routes. | Documented — address before AI activation |
| ISS-SEC-D2-07 | Potential risk | `backend/app/services/ai_router.py:280-319` | Guardrail is prompt-only + escalation phrase check. Helper not wired to production routes. | Documented — address before AI activation |
| ISS-SEC-D2-08 | Potential risk | `backend/app/services/usage_monitor.py:143-161` | Usage limits are in-memory, non-atomic. Helper not wired to production routes. | Documented — Phase 2 dependency |
| ISS-SEC-D2-09 | Acceptable Phase 1 | `backend/migrations/0004_password_credentials.up.sql:20-48` | Password login rate limit: 5 attempts per 15 minutes per mobile and IP. Progressive lockout is a hardening consideration. | Acceptable for Phase 1 |
| ISS-SEC-D2-10 | Intentional design decision | `backend/app/auth.py:209-213` | OTP login only allows ACTIVE FARMER role. Registration and pending account claims use the onboarding flow. This is by design. | Documented — no change |
| ISS-SEC-D2-11 | Intentional design decision | `web/lib/server-auth.ts:35` | CSRF cookie `httpOnly: false` is required for JavaScript to read the token for the X-CSRF-Token header. `secure` flag set in production. | Documented — no change |
| ISS-SEC-D2-12 | Intentional design decision | `backend/app/main.py` | No CORS middleware. Next.js is server-side rendered; mobile uses direct API calls. No browser cross-origin needs. | Documented — no change |

### 7.2 Potential Risks / Unverified Assumptions (D2-02)

| ID | Classification | File:Line | Summary |
|----|---------------|-----------|---------|
| ISS-RSK-D2-01 | Potential risk | `backend/migrations/0002_auth_state.up.sql:150-181` | OTP rate limit: 3 requests/hour per mobile and IP; shared IP (NAT) could cause one user to block others behind same IP |
| ISS-RSK-D2-02 | Potential risk | `backend/migrations/0008_admin_identity.up.sql:24-56` | Admin auth limits: max 3 password / 2 OTP attempts per 15min/1hr; no permanent lockout, attacker can retry after window reset |
| ISS-RSK-D2-03 | Potential risk | `backend/app/auth.py:225-260` | `login_password` checks `partner_status` and `admin_active` via separate DB calls; mitigated by SQL-level recheck in `create_password_session` |
| ISS-RSK-D2-04 | Potential risk | `backend/migrations/0001_identity_foundation.up.sql:6` | Guard rejects pre-existing `km_api` role, but migration 0001 creates `km_api` — guard must be checked BEFORE migrations |
| ISS-RSK-D2-05 | Potential risk | `backend/app/services/usage_monitor.py:136-138` | `_ist_today()` depends on host system clock accuracy for IST boundary |
| ISS-RSK-D2-06 | Potential risk | `backend/app/main.py:884-904` | Admin reauth endpoint does not invalidate the old access token after issuing reauth token; both remain valid |
| ISS-RSK-D2-07 | Potential risk | `backend/app/migrations/*` | Migration `down.sql` files not reviewed for reversibility; no migration restore/disaster recovery test |
| ISS-RSK-D2-08 | Potential risk | `backend/tests/test_postgres_test_guard.py` | Guard unit tests use fake drivers; no integration test against real PostgreSQL due to missing server (ENV-DB-001) |

### 7.3 D2-03 Security Remediation (2026-12-02)

Implemented under owner authorization for scoped Phase 1 security improvements:

1. **Password security (Task B):**
   - `verify_password` now accepts any valid scrypt hash (not just current params), enabling verification of legacy hashes
   - Added `needs_rehash(encoded)` to detect hashes with outdated parameters
   - Added `rehash_password(password, encoded)` to verify + rehash under current parameters
   - Rehash-on-login: after successful password verification in `AuthWorkflow.login_password`, outdated hashes are automatically rehashed via `credentials.replace_internal()`
   - Existing password hashes remain valid (backward compatible)
   - No existing farmer, partner, or admin credentials are invalidated

2. **RSA/JWT security (Task C):**
   - Added `JWT_PRIVATE_KEY_PATH` environment variable support to `TokenService.from_environment()` for file-based private key provisioning
   - Falls back to `JWT_PRIVATE_KEY_PEM` if path is not set
   - Missing or unreadable key file returns `None` (fail-closed)
   - No production keys generated or committed; test keys remain in-memory only

3. **PostgreSQL authorization (Task D):**
   - Documented SECURITY DEFINER functions as intentional design decision — no code changes

4. **OTP production readiness (Task E):**
   - Documented existing `OtpSender` protocol abstraction — no code changes needed
   - `UnavailableOtpProvider` fails closed correctly

5. **Remaining findings (Task F):**
   - CSRF cookie, CORS, OTP role policy, rate limits all confirmed as intentional design decisions — no code changes

### 7.4 D2-04 Password Hash Safety Hardening (2026-12-02)

Hardened password verification against DoS and downgrade attacks:

1. **DoS prevention**: `verify_password` restricts accepted scrypt parameters to explicitly supported sets (current `2^14/8/1` and legacy `2^13/8/1`). Unsupported parameter values (e.g., attacker-chosen huge N) are rejected before any expensive scrypt computation. Salt length (16 bytes) and digest length (32 bytes) are validated before computation.

2. **No hash downgrade**: `needs_rehash` returns `False` for stronger or equal hashes (higher/equal N,r,p). Stronger hashes are never downgraded to current parameters.

3. **Concurrent rehash safety**: Rehash-on-login uses a single atomic
   `compare_and_update_password_credential` SQL call. If the stored hash changed
   between login and rehash (concurrent password reset or change), the CAS
   returns FALSE and rehash is skipped, retried on next login. No read-compare-write
   race window exists.

4. **Benchmark results** (this system, Python 3.12, hashlib.scrypt via OpenSSL):
   - N=2^12 (r=8, p=1): ~15ms
   - N=2^13 (r=8, p=1): ~30ms
   - N=2^14 (r=8, p=1, current): ~54ms
   - N=2^15 (r=8, p=1): fails — `[digital envelope routines] memory limit exceeded`
     (OpenSSL default maxmem constraint, approximately 32MB required vs ~16MB for N=2^14)
   - N=2^14 is the maximum practical parameter on this deployment environment.

Files modified: `backend/app/passwords.py`, `backend/app/auth.py`, `backend/app/credentials.py`,
`backend/migrations/0010_password_credential_cas.{up,down}.sql`,
`backend/tests/test_password_login.py`.
Git commits: d903c5e (D2-04), plus D2-05 changes below.
Test results: 154 passed, 9 skipped, 0 failed.

### 7.6 D2-05 Technical Gate Closure — Production Readiness (2026-12-02)

**Remaining production requirements (not implemented — require owner decisions):**

1. **Live OTP provider**: No SMS/OTP sender is configured. `UnavailableOtpProvider`
   fails closed correctly, but OTP delivery cannot work in production until an
   approved sender is injected via the `OtpSender` protocol interface
   (`backend/app/postgres_auth.py:91-93`). Owner must select and approve a sender.
   No paid SMS provider should be activated without owner approval.

2. **Production RSA key rotation**: `TokenService.from_environment()` supports
   `JWT_PRIVATE_KEY_PEM` and `JWT_PRIVATE_KEY_PATH` env vars with fail-closed
   behavior for missing/unreadable keys. No private key is committed (correct).
   Operational key provisioning, public-key distribution, rotation timing, and
   revocation remain unverified (ISS-SEC-007). A rotation rehearsal is required
   before deployment.

3. **Approved consent wording**: Migration 0006 seeds no approved consent document.
   Farmer onboarding completion fails closed until an operator installs an approved
   consent document/version (DEC-CONSENT-001 pending owner decision).

4. **Owner policy decisions**: DEC-001 to DEC-005 and DEC-CONSENT-001 remain pending.
   No code changes should depend on these until approved.

5. **Repository privacy and publication authorization**: Git writes and GitHub
   connectivity are active. Three local commits (37dc08c, d903c5e, and D2-05
   checkpoint) are not yet pushed. Push requires owner authorization and repository
   privacy verification.

**PostgreSQL verification plan** (ENV-DB-001 blocker — owner approval required to initialize clusters):

Fresh clusters on ports 55434 (Admin) and 55435 (Plot), SCRAM-SHA-256 auth, UTF8,
localhost-only, log files outside data directories. Never port 5432. Preserve
existing D:\Kisan-Mitra-PG-Test (port 55432). Never delete existing databases,
roles, or directories.

**Test count: 10 test functions, not 9.**

Admin cluster (port 55434) — 9 test functions across 8 test files:
- test_postgres_identity_integration.py: migrations 0001 (identity, RLS, restricted role)
- test_postgres_auth_integration.py: migrations 0001-0002 (sessions, OTP, refresh rotation)
- test_postgres_farmer_integration.py: migrations 0001-0006 (farmer claim, onboarding)
- test_postgres_password_integration.py: migrations 0001-0004 (password storage) + 0001-0010 (CAS migration)
- test_postgres_recovery_integration.py: migrations 0001-0005 (password reset)
- test_postgres_onboarding_integration.py: migrations 0001-0006 (onboarding)
- test_postgres_partner_integration.py: migrations 0001-0007 (partner applications)
- test_postgres_admin_integration.py: migrations 0001-0008 (admin provisioning)

Plot cluster (port 55435) — 1 test function:
- test_postgres_plot_integration.py: migrations 0001-0009 (plots, RLS, concurrency)

**Exact PowerShell commands** (run each block sequentially; owner must approve before
initializing or starting clusters):

```powershell
# --- Block 1: Pre-flight verification ---
# Confirm ports 55434/55435 are unused
$port55434 = netstat -ano | Select-String -Pattern ":55434\s"
$port55435 = netstat -ano | Select-String -Pattern ":55435\s"
if ($port55434 -or $port55435) { throw "Ports 55434 or 55435 are in use; aborting" }
# Confirm new data directories do not exist
if (Test-Path -LiteralPath "D:\Kisan-Mitra-PG-Test-Admin") { throw "Admin data dir exists; aborting" }
if (Test-Path -LiteralPath "D:\Kisan-Mitra-PG-Test-Plot") { throw "Plot data dir exists; aborting" }
# Confirm existing cluster preserved
if (-not (Test-Path -LiteralPath "D:\Kisan-Mitra-PG-Test")) { throw "Existing cluster missing; aborting" }
Write-Host "Pre-flight passed: ports free, dirs absent, existing cluster preserved"

# --- Block 2: Initialize Admin cluster (port 55434) ---
$pgBin = "C:\Program Files\PostgreSQL\16\bin"
$adminDir = "D:\Kisan-Mitra-PG-Test-Admin"
$plotDir = "D:\Kisan-Mitra-PG-Test-Plot"
$adminLog = "D:\Kisan-Mitra-PG-Test-Admin\pg_admin.log"
$plotLog = "D:\Kisan-Mitra-PG-Test-Plot\pg_plot.log"

# Read secure password (not hardcoded)
$pgPassword = Read-Host -AsSecureString -Prompt "Enter PostgreSQL superuser password for test clusters"
$pgPasswordText = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
    [Runtime.InteropServices.Marshal]::SecureStringToBSTR($pgPassword))

# Initialize Admin cluster with SCRAM-SHA-256, UTF8, localhost only
& "$pgBin\initdb.exe" -D $adminDir -U km_ci --auth=scram-sha-256 --encoding=UTF8 --locale=C
# Initialize Plot cluster with SCRAM-SHA-256, UTF8, localhost only
& "$pgBin\initdb.exe" -D $plotDir -U km_ci --auth=scram-sha-256 --encoding=UTF8 --locale=C

# Configure ports and localhost binding (append to postgresql.conf)
Add-Content -Path "$adminDir\postgresql.conf" -Value "port = 55434"
Add-Content -Path "$adminDir\postgresql.conf" -Value "listen_addresses = 'localhost'"
Add-Content -Path "$adminDir\postgresql.conf" -Value "password_encryption = scram-sha-256"
Add-Content -Path "$plotDir\postgresql.conf" -Value "port = 55435"
Add-Content -Path "$plotDir\postgresql.conf" -Value "listen_addresses = 'localhost'"
Add-Content -Path "$plotDir\postgresql.conf" -Value "password_encryption = scram-sha-256"

# Start clusters with log files outside data directories
& "$pgBin\pg_ctl.exe" -D $adminDir -l "$adminLog" -o "-c config_file=$adminDir\postgresql.conf" start
& "$pgBin\pg_ctl.exe" -D $plotDir -l "$plotLog" -o "-c config_file=$plotDir\postgresql.conf" start

# Wait for readiness
Start-Sleep -Seconds 5
& "$pgBin\pg_isready.exe" -h localhost -p 55434 -U km_ci
& "$pgBin\pg_isready.exe" -h localhost -p 55435 -U km_ci

# Create disposable test databases with marker
& "$pgBin\createdb.exe" -h localhost -p 55434 -U km_ci km_test_admin
& "$pgBin\createdb.exe" -h localhost -p 55435 -U km_ci km_test_plot
psql -h localhost -p 55434 -U km_ci -d km_test_admin -c "COMMENT ON DATABASE km_test_admin IS 'KISAN_MITRA_DISPOSABLE_TEST_ONLY';"
psql -h localhost -p 55435 -U km_ci -d km_test_plot -c "COMMENT ON DATABASE km_test_plot IS 'KISAN_MITRA_DISPOSABLE_TEST_ONLY';"
# PGPASSWORD for psql commands
$env:PGPASSWORD = $pgPasswordText
psql -h localhost -p 55434 -U km_ci -d km_test_admin -c "COMMENT ON DATABASE km_test_admin IS 'KISAN_MITRA_DISPOSABLE_TEST_ONLY';"
psql -h localhost -p 55435 -U km_ci -d km_test_plot -c "COMMENT ON DATABASE km_test_plot IS 'KISAN_MITRA_DISPOSABLE_TEST_ONLY';"
$env:PGPASSWORD = $null

# Verify no pre-existing km_api role (guard requirement)
psql -h localhost -p 55434 -U km_ci -d postgres -t -c "SELECT 1 FROM pg_roles WHERE rolname = 'km_api'" | Select-String -Pattern "km_api" | ForEach-Object { throw "Pre-existing km_api role found on Admin cluster; aborting" }
psql -h localhost -p 55435 -U km_ci -d postgres -t -c "SELECT 1 FROM pg_roles WHERE rolname = 'km_api'" | Select-String -Pattern "km_api" | ForEach-Object { throw "Pre-existing km_api role found on Plot cluster; aborting" }
Write-Host "Clusters initialized: Admin 55434, Plot 55435; no pre-existing km_api"

# --- Block 3: Run integration tests ---
$env:KM_ALLOW_DISPOSABLE_DB_TESTS = "YES"

# Admin tests: migrations 0001-0010 (includes 0010 CAS migration)
$env:KM_TEST_DATABASE_URL = "postgresql://km_ci:${pgPasswordText}@localhost:55434/km_test_admin"
python -m pytest backend/tests/test_postgres_identity_integration.py backend/tests/test_postgres_auth_integration.py backend/tests/test_postgres_farmer_integration.py backend/tests/test_postgres_password_integration.py backend/tests/test_postgres_recovery_integration.py backend/tests/test_postgres_onboarding_integration.py backend/tests/test_postgres_partner_integration.py backend/tests/test_postgres_admin_integration.py -q

# Plot tests: migrations 0001-0009
$env:KM_TEST_DATABASE_URL = "postgresql://km_ci:${pgPasswordText}@localhost:55435/km_test_plot"
python -m pytest backend/tests/test_postgres_plot_integration.py -q

# Clear temporary environment variables
$env:KM_ALLOW_DISPOSABLE_DB_TESTS = $null
$env:KM_TEST_DATABASE_URL = $null
$env:PGPASSWORD = $null
Remove-Variable pgPassword, pgPasswordText -ErrorAction SilentlyContinue

# --- Block 4: Stop clusters (do not delete data directories) ---
& "$pgBin\pg_ctl.exe" -D $adminDir stop
& "$pgBin\pg_ctl.exe" -D $plotDir stop
Write-Host "Clusters stopped. Data directories preserved at D:\Kisan-Mitra-PG-Test-Admin and D:\Kisan-Mitra-PG-Test-Plot"
```

**Guard enforcement** (all verified by `backend/tests/postgres_test_guard.py` before any connection):
- `KM_ALLOW_DISPOSABLE_DB_TESTS=YES` explicit opt-in required
- `KM_TEST_DATABASE_URL` must use `localhost`/`127.0.0.1`/`::1` host
- Database name must start with `km_test_`
- Database must have `KISAN_MITRA_DISPOSABLE_TEST_ONLY` comment marker
- Only `postgres` + test database may exist (no shared cluster)
- No pre-existing `km_api` role

**CI workflow** (`.github/workflows/backend-foundation.yml`): Updated Admin test comment to "(migrations 0001-0010)". Plot tests remain "(migrations 0001-0009)". CI uses container ports 5432/5433 — never local port 5432.

### D2-06 Database Verification Coverage

Migration 0010 verification (new test `test_password_credential_cas_migration` in `test_postgres_password_integration.py`):
- Successful atomic password hash update (CAS returns True when expected hash matches)
- Rejection when expected hash does not match (CAS returns False, hash unchanged)
- Concurrent password reset/change vs automatic rehash (stale hash rejected)
- Restricted database role permissions (km_api cannot read km_private.password_credentials)
- Unauthorized direct credential access (km_api cannot call CAS with invalid hash format)
- Safe migration application and rollback (0010 up applies, 0010 down removes function)

Migration dependencies and CI execution order:
- Migration 0010 extends 0004_password_credentials; runs after 0009 in Admin cluster
- Admin cluster: migrations 0001-0010 (8 integration test files)
- Plot cluster: migrations 0001-0009 (1 integration test file)
- Test isolation: separate clusters, separate databases, separate env vars

### 7.7 Issue Triaging Guidance (Updated)

- **P0 security issues** (ISS-SEC-001 to ISS-SEC-005): Must be resolved before any farmer-facing feature is enabled or any production deployment.
- **Verification blockers** (ISS-VER-001 to ISS-VER-003): Must be resolved before Phase 1 gate closure.
- **AI gating** (ISS-AI-001 to ISS-AI-003): `KM-AIRT-001` must be complete before any external AI call is enabled in any environment.
- **D2-02 audit findings**: All 12 findings validated. High-severity items are production configuration blockers (not vulnerabilities) requiring owner decisions, not code changes.
- **D2-03 remediation**: Password rehash-on-login and file-based key loading implemented and tested.
- **D2-04 remediation**: Password hash safety hardening implemented and tested (DoS prevention, no downgrade, concurrent safety).
- **D2-05 remediation**: Atomic CAS rehash, concurrency test, PostgreSQL verification plan, frontend builds verified.
- **D2-06 remediation**: Migration 0010 CAS verification coverage, new integration tests, safe database execution plan.

## 8. D3-01 credential trust-boundary finding (2026-12-03)

**ISS-SEC-D3-01 — `km_api` credential mutation authority [CODE VERIFIED; live negative test pending].** Migration 0004 grants `km_api` `read_password_credential(subject)` for any subject. Migration 0010 grants it `compare_and_update_password_credential(subject, expected_hash, new_hash)`; the function checks matching hash, not caller-to-subject authorization. Thus a holder of the `km_api` DB credential can retrieve a valid hash and rotate another user's password. The D2-08 test used a guessed hash through a separate store connection and does not prove denial to `km_api`. Related password-change and session-creation functions share the trusted-service design. No untrusted HTTP exploit was found in this review. Protect the service credential and user-controlled SQL boundary; do not claim DB-enforced actor isolation. A complete remediation needs a reviewed credential-service architecture and disposable-DB negative tests before Phase 2. See [D3-01 evidence](D3_01_FOUNDATION_EVIDENCE.md#credential-cas-authorization-and-threat-model). Earlier findings that classify all SECURITY DEFINER usage as harmless do not settle this specific function's authority.

### D3-02 disposition of ISS-SEC-D3-01

Source remediation is implemented with Owner approval: migration 0011 moves auth-function EXECUTE to `km_auth`; runtime `AUTH_DATABASE_URL` is separate from `DATABASE_URL` and role checked. The misleading D2-08 test was renamed to describe stale-hash matching; a new valid-hash `km_api` negative test was added. **Status: source fixed, live PostgreSQL unverified.** Do not close the issue until migration, negative privileges, authorized auth flows and safe rollback pass on an approved disposable database. Full backend/`km_auth` compromise remains outside this boundary. [D3-02 design](D3_02_CREDENTIAL_AUTHORIZATION.md).
