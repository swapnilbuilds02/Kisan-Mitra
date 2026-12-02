# Kisan Mitra — Quality Gates

**Status:** Active — mandatory quality gates for every development stage and release.  
**Objective:** Ensure all code meets the 9.9/10 engineering objective before promotion.  
**Applies to:** All present and future KISAN MITRA development agents.  
**Verification references:** OWASP ASVS, AISVS, MASVS, NIST SSDF, and other appropriate engineering standards.

---

## 1. Stage Entry Gates (Before Starting Any Stage)

| Gate ID | Gate | Requirement | Evidence | Status |
|---------|------|-------------|----------|--------|
| G-ENTRY-01 | Read documentation | All AGENTS.md-listed docs reviewed | Agent confirmation | — |
| G-ENTRY-02 | Verify checkpoint | Current phase, last task, next task confirmed against source | Source inspection | — |
| G-ENTRY-03 | Identify missing technologies | Gap analysis documented | Integration evaluation template | — |
| G-ENTRY-04 | Research alternatives | Options compared on reliability, security, license, cost, scalability, maintainability | Comparison notes | — |
| G-ENTRY-05 | Identify risks & dependencies | Risk register with acceptance criteria | Risk register | — |
| G-ENTRY-06 | Owner approval | Significant changes approved before implementation | Approval record | — |

**No implementation may begin until all entry gates are satisfied.**

---

## 2. Stage Exit Gates (Before Completing Any Stage)

| Gate ID | Gate | Requirement | Evidence | Status |
|---------|------|-------------|----------|--------|
| G-EXIT-01 | Automated tests | All applicable unit, integration, API tests pass | Test results (passed/failed/skipped/not-executed) | — |
| G-EXIT-02 | PostgreSQL integration | Migration/RLS/concurrency tests pass on real database | Guarded test results | — |
| G-EXIT-03 | Frontend builds | Type check and production build pass | Build output | — |
| G-EXIT-04 | Mobile builds | Type check and Expo config pass | Build output | — |
| G-EXIT-05 | Security review | SAST, dependency scan, RLS verification pass | Scan reports | — |
| G-EXIT-06 | Independent code review | Peer review completed where practical | Review record | — |
| G-EXIT-07 | Security & privacy review | No secrets exposed; PII protected; consent enforced | Review record | — |
| G-EXIT-08 | Performance review | Latency, throughput within acceptable bounds | Benchmark results | — |
| G-EXIT-09 | Data integrity | Backup/restore tested; migrations reversible | Test record | — |
| G-EXIT-10 | Update scorecard | Engineering quality scorecard refreshed | Scorecard entry | — |
| G-EXIT-11 | Update documentation | Architecture, status, handover current | Doc links | — |
| G-EXIT-12 | Recommend next stage | Next development stage identified with integrations | Recommendation record | — |
| G-EXIT-13 | Git commit & push | Reviewed commit pushed when authorized; repo privacy verified | Commit hash, push confirmation | — |

**No stage is complete until all applicable exit gates are satisfied.**

---

## 3. Release Gates (Before Any Release)

| Gate ID | Gate | Requirement | Evidence | Status |
|---------|------|-------------|----------|--------|
| G-REL-01 | Full regression | All test suites pass on release candidate | Regression report | — |
| G-REL-02 | Branch coverage | ≥85% branch coverage for business logic | Coverage report | — |
| G-REL-03 | SAST/dependency scan | No critical or high findings | Scan report | — |
| G-REL-04 | Migration & restore | Disaster recovery rehearsal documented | Rehearsal record | — |
| G-REL-05 | Accessibility & localization | Marathi/English UI verified on narrow Android layouts | UAT checklist | — |
| G-REL-06 | Low-connectivity testing | Operation over degraded 2G/3G networks | Test results | — |
| G-REL-07 | Physical device testing | Real devices with Marathi-speaking farmers | UAT checklist | — |
| G-REL-08 | Four role journeys | Farmer, Shop, Consultant, Owner verified end-to-end | Journey test results | — |
| G-REL-09 | Negative permission tests | Cross-tenant denial verified at API + RLS levels | Test results | — |
| G-REL-10 | Subscription boundaries | Expiry/renewal edge cases verified | Test results | — |
| G-REL-11 | Provider failures | Weather, SMS, IVR failure behavior verified | Fault injection results | — |
| G-REL-12 | Audit trails | All mutations auditable with actor/target/reason/before/after | Audit log samples | — |
| G-REL-13 | Owner sign-off | Explicit approval for deployment | Sign-off record | — |

**No release may proceed until all release gates are satisfied and owner signs off.**

---

## 4. Security Verification Standards

| Standard | Scope | Application |
|----------|-------|-------------|
| OWASP ASVS | Application security verification | Authentication, authorization, session management, input validation, cryptography |
| OWASP MASVS | Mobile application security | Mobile client security, data storage, communication, platform interaction |
| NIST SSDF | Secure software development framework | Secure development practices, vulnerability management, dependency scanning |
| AISVS | AI security verification | AI model security, prompt injection, data poisoning, output validation |

**Minimum requirement:** All security gates must pass with zero critical or high findings before any farmer-facing feature is enabled.

---

## 5. Test Evidence Classification

| Classification | Meaning | Treatment |
|----------------|---------|-----------|
| Passed | Test executed and succeeded | Counts toward scorecard |
| Failed | Test executed and failed | Blocks stage completion; must fix |
| Skipped | Test not executed (environment, guard) | Documents gap; does not count as pass |
| Not executed | Test could not run (missing infrastructure) | Documents blocker; must resolve before stage close |

**Never treat source implementation as production readiness.** Never claim successful verification when tests were skipped.

---

## 6. Gate Failure Procedure

When any gate fails:

1. Document the failure with evidence (test output, scan report, etc.).
2. Identify the root cause.
3. Fix the issue or document the limitation.
4. Re-run the failed gate.
5. If the gate cannot pass, record as a known issue in `docs/KNOWN_ISSUES.md` and obtain owner decision on whether to proceed.
6. Never remove security checks or tests to make the suite pass.
7. Never fabricate test results.

---

## 7. Current Gate Status (Phase 1)

| Gate | Status | Evidence |
|------|--------|----------|
| G-ENTRY-01 to G-ENTRY-06 | Complete | Documentation review done |
| G-EXIT-01 (unit tests) | Pass | 154 pass, 0 fail, 10 skipped (PostgreSQL integration tests skipped without live server) |
| G-EXIT-02 (PostgreSQL) | Pass | 10/10 integration tests passed on live clusters (Admin: 9 on port 55434, Plot: 1 on port 55435) |
| G-EXIT-03 (frontend build) | Pass | Web TypeScript clean; Next.js build all 18 routes |
| G-EXIT-04 (mobile build) | Pass | Mobile TypeScript clean; Expo config valid |
| G-EXIT-05 (security) | Partial | SAST/dependency scan not run; code review and security testing completed |
| G-EXIT-06 to G-EXIT-13 | Not complete | Stage 1 not yet closed |

### D3-01 evidence correction (2026-12-03; supersedes Section 7 status where inconsistent)

The full [D3-01 gate matrix](D3_01_FOUNDATION_EVIDENCE.md#acceptance-gates) gives each gate's evidence, next action and Phase 2 versus production impact. Current collection is **166 tests: 154 non-PostgreSQL plus 12 guarded PostgreSQL**. The 10/10 disposable PostgreSQL pass is a D2-07 historical report; the two later D2-08 tests have no recorded live execution. A current sandbox run yielded 153 passed, 12 skipped and one temporary-directory setup error; the affected test passed separately with the required filesystem access. Web build artifacts exist from 2026-12-02, while mobile success is a historical report. G-EXIT-01 through G-EXIT-05 are therefore not unqualified current passes. Credential CAS uses a trusted `km_api` service-role boundary and has no database-enforced actor check; do not infer cross-user authorization from stale-hash rejection. Phase 1 remains open.
