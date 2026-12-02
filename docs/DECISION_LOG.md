# Kisan Mitra — Decision Log

**Status:** Register of explicitly approved owner decisions, superseded requirements, unresolved contradictions, and pending decisions.  
**Rule:** Do not invent owner approvals. Only decisions marked "APPROVED" are authorized. Decisions marked "PENDING" require owner sign-off before implementation depends on them.

---

## 1. Explicitly Approved Owner Decisions

| ID | Decision | Approved | Scope / Notes | Source |
|----|----------|----------|---------------|--------|
| DEC-AUTH-001 | Login method: mobile/password **or** mobile/OTP for all four roles (Farmer, Shop, Consultant, Owner/Admin). Stronger optional Admin factors remain a recommendation, not mandatory MFA. | 2026-11-27 | Applies to all roles eventually; Farmer path active; other roles await provisioning gates. | `docs/PHASE1_AUTH_POLICY_PROPOSAL.md`, `docs/TASK_COMPLETION_LOG.md` |
| DEC-PLOT-001 | Every eligible active Farmer may manage multiple own plots (Stage 2A). Supersedes the older Pro-only plot gate **for plot management only**. Agricultural advisory and subscription rules remain undecided. | 2026-11-27 | Plot management only; not a blanket Pro gate removal. | `docs/PHASED_IMPLEMENTATION_ROADMAP.md` (line 4), `docs/STAGE2A_PLOTS_WEATHER.md` |
| DEC-RS256-001 | Replace HS256 signing with RS256 asymmetric token architecture (2048-bit min, kid-indexed public ring, issuer `https://api.kisanmitra.in`). Old HS256 tokens invalid at deployment. | 2026-11-27 | Local code/test contract; production key provisioning/rotation gate pending. | `docs/TASK_COMPLETION_LOG.md` (P1-RS-006), `backend/app/auth.py` |
| DEC-SUB-001 | Subscription validity: exactly one calendar year from activation date, IST, stored as TIMESTAMPTZ. Leap-year Feb-29 → next Feb 28. Early renewal extends from current expiry; lapsed renewal starts from new activation date. | Specified in PRD/architecture | Schema-level rule; not yet implemented in migrations. | `docs/product-documentation/01_PRD_KISAN_MITRA.md` §10.1 |
| DEC-WA-001 | WhatsApp architecture: `wa.me` click-to-chat deep link only; zero WhatsApp Business API, zero bots, zero auto-responders. Owner number dynamic from `system_configurations`. | Specified in PRD/security | Pre-created `upgrade_enquiries` lead (status `NEW`) before launching WhatsApp; 7-day duplicate suppression. | `docs/product-documentation/01_PRD_KISAN_MITRA.md` §7.1, `03_SECURITY_AND_ACCESS_KISAN_MITRA.md` §3.10 |
| DEC-AI-001 | Free-tier AI only; `AI_ENABLED=false` master kill switch; 429 never triggers paid fallback; knowledge base first (similarity ≥ 0.78); no invented dosage. | Specified in PRD/README | Actual Gemini project tier not verified (DEC-005 pending). | `README.md` §Features, `03_SECURITY_AND_ACCESS_KISAN_MITRA.md` §7 |

---

## 2. Superseded Requirements

| ID | Superseded requirement | Replaced by | Approval | Notes |
|----|------------------------|-------------|----------|-------|
| SUP-PLOT-001 | Pro-only plot registration gate (Phase 3 roadmap) | Stage 2A: all eligible active farmers may manage plots (plot management only) | DEC-PLOT-001 | Subscription/advisory rules remain undecided; this is **not** a blanket Pro gate removal. |
| SUP-CALLING-001 | Separate "Calling Plot" concept | Consolidated "Primary Plot" (`farms.is_primary_plot`) drives both schedule and IVR call; first-added plot defaults to Primary | PRD v2.2.0 §2.2 / §10.7 | Eliminates duplicate calling-plot concept. |

---

## 3. Unresolved Contradictions (specification vs specification)

These are cross-document conflicts that must be reconciled by owner decision before dependent implementation.

| # | Contradiction | Documents involved | Blocker | Status |
|---|---------------|-------------------|---------|--------|
| CON-001 | Product name: PRD and documentation review mandate "Kisan Mitra"; previous primary artwork read "Krushi Mitra AI" | PRD §1 / final review vs `brand/KISAN-MITRA-BRAND/01-Primary-Logo/` | DEC-001 | RESOLVED — replacement artwork reads "Kisan Mitra AI" |
| CON-002 | Free access to medicine/articles: PRD §8.1 restricts Free to Schedule Search + Limited KB Chat; security matrix (§3) and frontend spec (§1.1) grant Free read access to knowledge base and medicine directory | PRD §8.1 vs `03_SECURITY_AND_ACCESS_KISAN_MITRA.md` §3.8 vs `04_FRONTEND_SPECIFICATION_KISAN_MITRA.md` | DEC-002 | PENDING — blocks API/screens/tests |
| CON-003 | Schema table count: architecture §6 says 24 tables; final review says 35; architecture document contains 48 `CREATE TABLE` statements | `02_TECHNICAL_ARCHITECTURE_KISAN_MITRA.md` vs `KISAN_MITRA_DOCUMENTATION_FINAL_REVIEW.md` | None assigned | OPEN — normalize to a single executable schema and count before Phase 2 |
| CON-004 | Color palette: brand guidelines (`#174C38` Deep Forest primary, `#34785A` secondary, `#C5A451` accent) vs frontend spec (`#1B5E20` primary green, `#F57F17` Harvest Gold accent) | `brand/BRAND.md` vs `04_FRONTEND_SPECIFICATION_KISAN_MITRA.md` §1.1 | None assigned | OPEN — blocks frontend design tokens |
| CON-005 | `KM-AIRT-001` dependency: older roadmap makes AI cost controls depend on AI features while requiring cost controls before external AI is enabled | `DEVELOPMENT_ROADMAP.md` vs `PHASED_IMPLEMENTATION_ROADMAP.md` | None assigned | OPEN — use phased roadmap dependency order |
| CON-006 | `KM-AICHT-001` self-reference: listed as depending on itself in dependency chain | `DEVELOPMENT_ROADMAP.md` Module 7 | None assigned | OPEN — correct dependency |
| CON-007 | Schedule vs knowledge ingestion pipeline: one PRD journey describes a consultant schedule going through the 16-step knowledge pipeline; architecture specifies a separate 9-step schedule pipeline | `01_PRD_KISAN_MITRA.md` vs `02_TECHNICAL_ARCHITECTURE_KISAN_MITRA.md` | None assigned | OPEN — preserve separation; correct acceptance tests |

---

## 4. Pending Business and Technical Decisions

| ID | Decision | Needed to unblock | Status |
|----|----------|-------------------|--------|
| DEC-001 | Product name: "Kisan Mitra AI"; Marathi: किसान मित्र AI; Tagline: Farm • Learn • Grow; replace Krushi Mitra AI branding; preserve graphical logo symbol | UI copy, domain, app-store, legal text frozen | APPROVED — owner directive 2026-12-01; website redesign completed with Kisan Mitra AI branding |
| DEC-002 | Free visibility of medicine/articles; whether Free access consumes quota | API screens, frontend, tests | PENDING — owner decision |
| DEC-003 | Delegated Admin permission matrix (what delegated admins can/cannot do vs Super Admin) | Partner approval, Admin credential provisioning | PARTIALLY RESOLVED — login policy approved; permission decision pending |
| DEC-004 | Exact subscription expiry instant (IST vs UTC), failed IVR call quota consumption, former-partner historical message visibility | Schema state-transition and timestamp rules; worker implementation | PENDING — owner decision |
| DEC-005 | Gemini project tier, quota, privacy terms, data terms, actual live model availability for this account | External AI enablement, farmer-facing consent | PENDING — external state + owner decision |
| DEC-CONSENT-001 | Approved consent document wording and version (farmer AI-visibility consent, external-model processing disclosure, free-tier data-training disclosure) | Farmer onboarding completion (migration 0006 seeds nothing; fails closed until document installed) | PENDING — owner decision |
| DEC-SCHEMA-001 | Normalize single executable schema and table count (resolve CON-003) | Phase 2 migrations | PENDING — engineering decision with owner awareness |

---

## 4.1 Owner Decision Register — Detailed Options

### DEC-002: Free visibility of medicine/articles; whether Free access consumes quota

| Field | Value |
|-------|-------|
| Existing policy | PRD §8.1 restricts Free to Schedule Search + Limited KB Chat only. Security matrix §3 and frontend spec grant Free read access to KB and medicine directory. Contradiction unresolved (CON-002). |
| Options | A) Free = Schedule Search + Limited KB Chat only (PRD §8.1). No medicine/articles access. B) Free read access to medicine/articles without quota consumption. C) Free read access to medicine/articles with quota consumption (counts toward 3-use monthly limit). |
| Recommended | Option A — aligns with PRD §8.1, resolves CON-002 contradiction, simplest to implement |
| Impact | Blocks API screens, frontend medicine/articles pages, and quota tracking tests until decided |

### DEC-003: Delegated Admin permission matrix

| Field | Value |
|-------|-------|
| Existing policy | DEC-AUTH-001 approves login method for all roles. Stronger optional Admin factors are a recommendation, not mandatory MFA. |
| Options | A) Delegated Admins = full Admin capabilities except Super Admin actions. B) Delegated Admins = limited to partner approval only (approve/reject/suspend/reactivate). C) Delegated Admins = configurable permission matrix set by Super Admin. |
| Recommended | Option C — flexible, aligns with "Delegated Admin" concept, allows gradual rollout |
| Impact | Blocks Admin credential provisioning and partner approval workflow until decided |

### DEC-004: Exact subscription expiry instant (IST vs UTC), failed IVR call quota consumption, former-partner historical message visibility

| Field | Value |
|-------|-------|
| Existing policy | DEC-SUB-001 specifies one calendar year from activation date, IST. Leap-year Feb-29 → next Feb 28. Early renewal extends from current expiry; lapsed renewal starts from new activation date. Exact IST expiry instant not specified. |
| Options | A) Expiry at 00:00 IST on anniversary date. B) Expiry at exact activation timestamp on anniversary date. C) Expiry at 23:59:59 IST on day before anniversary. |
| Failed IVR quota | Options: A) Failed IVR call does not consume daily quota. B) Failed IVR call consumes daily quota (1 call/day). |
| Former-partner visibility | Options: A) Former partners (expired/suspended) lose all historical visibility. B) Former partners retain read-only historical visibility. |
| Recommended | Option A for all three — simplest, most conservative, aligns with data preservation policy |
| Impact | Blocks subscription engine, IVR worker, and partner data retention implementation |

### DEC-005: Gemini project tier, quota, privacy and billing

| Field | Value |
|-------|-------|
| Existing policy | DEC-AI-001 approves free-tier AI only, kill switch, KB-first routing. Actual Gemini project tier not verified. |
| Options | A) Verify Gemini project is on Free tier before enabling any farmer-facing AI. B) Do not enable farmer-facing Gemini until paid tier confirmed acceptable. C) Enable Gemini with cost monitoring and automatic kill switch at quota limit. |
| Recommended | Option A — aligns with DEC-AI-001 (free-tier AI only, 429 never triggers paid fallback) |
| Impact | Blocks all external AI activation, farmer-facing AI features, and AI cost telemetry until verified |

### DEC-CONSENT-001: Approved consent document wording and version

| Field | Value |
|-------|-------|
| Existing policy | Migration 0006 seeds no approved consent document. Farmer onboarding completion fails closed until document installed. |
| Options | A) Owner provides consent document text and version; migration seeds it. B) Consent document provided via separate admin upload; migration checks for installed document. C) Consent document provided via API endpoint; onboarding checks for acknowledged document. |
| Recommended | Option A — simplest, migration-owned, aligns with existing migration 0006 design |
| Impact | Blocks farmer onboarding completion until document installed and approved |

### DEC-SCHEMA-001: Normalize single executable schema and table count

| Field | Value |
|-------|-------|
| Existing policy | CON-003: architecture §6 says 24 tables; final review says 35; architecture document contains 48 CREATE TABLE statements. |
| Options | A) Normalize to single executable schema; count all CREATE TABLE statements; document final count. B) Keep separate documents; accept table count discrepancy. |
| Recommended | Option A — required before Phase 2 migrations to avoid schema drift |
| Impact | Blocks Phase 2 migration planning until schema is normalized |

---

## 5. Decisions Explicitly NOT Made

The following are recorded so no future model assumes approval:

- No payment gateway or WhatsApp Business API integration is approved (explicitly prohibited: BR-03, BR-19, PRD §7.1).
- No live external AI call (Gemini) is authorized until DEC-005 and consent gates pass.
- No production database migration is approved to run (disposable local/staging only).
- No deployment, paid integration, or live database migration is included in Phase 1 roadmap approval.
- No actual Owner account has been provisioned in the repository.
- No frontend (mobile/web) build has been verified.
- No branding change (logo, color, name) beyond the working-tree replacement is approved as deployed.

## 6. Owner RAG directive (2026-12-03)

**Approved requirements:** Complete Owner/Admin Knowledge Management dashboard for direct PDF/DOCX/TXT/supported scanned uploads; secure shared ingestion and future explicit-path importer; common/Shop/Consultant/farmer-specific scopes; authorization at every data boundary; human review and publication before answer retrieval; multilingual hybrid RAG, citations, agricultural safety and evaluation. The owner supplies the initial local collection path only after pipeline readiness. No private collection or paid provider is authorized for this planning checkpoint.

**Proposed, not approved choices:** pgvector exact/HNSW index policy; Marathi FTS and RRF; Docling/PyMuPDF/OCR engines; BGE-M3/E5/rerankers; worker and storage products; Ragas/Promptfoo/Langfuse. Primary-source research, pinned versions, licensing, hardware, privacy and cost verification precede selection. Existing DEC-002/003/004/005, DEC-CONSENT-001 and DEC-SCHEMA-001 remain open. No Phase 2 implementation approval is inferred.

## 7. D3-01 owner question set (2026-12-03)

The six individual questions, existing policies, options, recommendations and implementation impacts are in [D3-01 evidence](D3_01_FOUNDATION_EVIDENCE.md#individual-owner-decision-questions-no-approvals-inferred). None has been approved by this checkpoint. A separate significant security architecture choice is required to narrow the trusted `km_api` credential boundary without breaking login, reset, change, session creation or rehash. The owner has authorized investigation and correction of confirmed flaws, but no particular credential architecture or migration is approved here.

## 8. Approved D3-02 security architecture decision (2026-12-03)

The Owner explicitly approved a separate server-only `km_auth` PostgreSQL role and dedicated authentication connection for credential authorization remediation only. Keep one PostgreSQL database and a separate `km_api` login; no new database, paid service, Phase 2 or RAG implementation is authorized by this decision. Source implementation is in migration 0011 and backend auth adapters. This approval supersedes the final sentence of Section 7 regarding the credential architecture, but does **not** resolve DEC-002/003/004/005, DEC-CONSENT-001 or DEC-SCHEMA-001. Live PostgreSQL verification remains pending. [D3-02 design](D3_02_CREDENTIAL_AUTHORIZATION.md).
