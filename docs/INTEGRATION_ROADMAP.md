# Kisan Mitra — Integration Roadmap

**Status:** Active — staged integration plan for external technologies and services.
**Objective:** Guide the sequenced integration of third-party tools, libraries, APIs, and services while preserving the 9.9/10 engineering objective.
**Applies to:** All present and future KISAN MITRA development agents.
**Priority order:** Owner decisions > master spec > approved roadmap > existing code > official docs > external tutorials.

---

## 1. Integration Principles

| Principle | Rule |
|-----------|------|
| No unnecessary replacement | Do not replace PostgreSQL, Redis, FastAPI, React Native, Next.js, or Gemini with educational implementations. |
| No duplicate systems | Never create duplicate authentication systems, API endpoints, or database structures. |
| Owner approval required | Significant architectural changes, paid services, or new external data processors need explicit owner approval. |
| License verified | Verify each upstream library/tool license before integration. |
| Confidentiality protected | Never upload Kisan Mitra code, credentials, or farmer-facing knowledge base content to external services. |
| Free tier default | All AI integrations use free-tier models only; never escalate to paid APIs. `AI_ENABLED=false` kill switch must work. |

---

## 2. Staged Integration Plan

### Stage 0 — Product & Architecture Decisions (Current — Owner Decisions Pending)

| Integration | Technology | Status | Owner Decision | Target Phase |
|-------------|------------|--------|---------------|--------------|
| Product name | "Kisan Mitra AI" owner directive recorded; deployment/legal copy still needs review | Approved requirement | DEC-001 | Phase 0 |
| Free medicine/articles access | Visibility + quota policy | Pending | DEC-002 | Phase 0 |
| Delegated Admin powers | Permission matrix | Pending | DEC-003 | Phase 0 |
| Subscription expiry rules | IST/UTC, Feb-29, early/lapsed renewal | Pending | DEC-004 | Phase 0 |
| Gemini tier/terms | Project tier, quota, privacy, model availability | Pending | DEC-005 | Phase 0 |

### Stage 1 — Foundation & Security Skeleton (In Progress — Gates Open)

| Integration | Technology | Status | Owner Decision | Target Phase |
|-------------|------------|--------|---------------|--------------|
| PostgreSQL 16 + pgvector | System of record + RLS | D2-07 reports 10/10 disposable PostgreSQL integration passes; pgvector not installed or benchmarked | ENV-DB-001 (environment) | Phase 1 / 5 |
| Redis 7.2 | Cache + rate limits | Not connected | ENV-NPM-001 (environment) | Phase 1 |
| RS256 JWT | Auth token signing | Code implemented; D2-07 reports disposable DB verification; production key operations open | — | Phase 1 |
| SMS/OTP (DLT) | OTP delivery | No sender configured | Owner decision (sender) | Phase 1 |
| Supabase Storage | Private file storage | Not wired | — | Phase 1 |
| Cloudflare Edge | WAF, TLS, rate limiting | Not configured | — | Phase 7 |
| GitHub Actions CI | Test workflow | Prepared; no CI run verified; connectivity previously reported restored | Repo privacy and push authorization | Phase 1 |

### Stage 2 — Free Value Loop & Owner-Assisted Conversion (Pending)

| Integration | Technology | Status | Owner Decision | Target Phase |
|-------------|------------|--------|---------------|--------------|
| Global Schedule | Deterministic DAP lookup | Not implemented | — | Phase 2 |
| `free_usage_counters` | IST-month atomic ledger | Not implemented (in-memory only) | — | Phase 2 |
| `wa.me` deep link | WhatsApp click-to-chat | Specified; not implemented | — | Phase 2 |
| Subscription engine | 1-calendar-year anniversary | Specified; not implemented | DEC-004 | Phase 2 |
| Cron jobs | Subscription expiry, IVR calling | Not implemented | — | Phase 2/6 |

### Stage 3 — Pro Plots, Stage Engine & Global Schedule (Pending)

| Integration | Technology | Status | Owner Decision | Target Phase |
|-------------|------------|--------|---------------|--------------|
| Crop stage/DAP engine | Phenological calculation | Not implemented | — | Phase 3 |
| Personalized schedules | Multi-factor planner | Not implemented | — | Phase 3 |

### Stage 4 — Partner Governance & Tenant Relationships (Pending)

| Integration | Technology | Status | Owner Decision | Target Phase |
|-------------|------------|--------|---------------|--------------|
| Shop/Consultant approval | Relationship engine | Source implemented; DB unverified | DEC-003 | Phase 4 |
| Direct chat | Farmer↔Shop/Consultant | Not implemented | — | Phase 4 |
| Chat media pipeline | Image/document/audio | Not implemented | — | Phase 4 |

### Stage 5 — Approved Knowledge & Safe AI (Pending — External Calls Gated)

| Integration | Technology | Status | Owner Decision | Target Phase |
|-------------|------------|--------|---------------|--------------|
| Knowledge ingestion | 16-step pipeline (PDF/DOCX/XLSX/CSV) | Not implemented | DEC-CONSENT-001 | Phase 5 |
| RAG engine | Multi-tier retrieval + citations | Not implemented | — | Phase 5 |
| Safety arbiter | CIB/NRCG dosage validation | Not implemented | — | Phase 5 |
| Gemini fallback | Free-tier gated | Client helper only; no live calls | DEC-005 | Phase 5 |
| FreeLLMAPI adapter | Experimental, disabled by default | Evaluated; not approved | Owner decision | Not scheduled |
| pgvector | Vector embeddings | Not installed | ENV-DB-001 | Phase 5 |

### Stage 6 — Advanced Advisory & Communication (Pending)

| Integration | Technology | Status | Owner Decision | Target Phase |
|-------------|------------|--------|---------------|--------------|
| 9-step schedules | Entity-isolated ingestion | Not implemented | — | Phase 6 |
| Weather provider | Open-Meteo / IMD | Not connected | Owner decision (provider) | Phase 6 |
| IVR calling | Exotel / Twilio | Not configured | Owner decision (provider) | Phase 6 |
| Push notifications | Firebase Cloud Messaging | Not configured | — | Phase 6 |
| Message queue | Async processing | Not implemented (not authorized for MVP) | — | Phase 6 |

### Stage 7 — Release Verification & Operations (Pending)

| Integration | Technology | Status | Owner Decision | Target Phase |
|-------------|------------|--------|---------------|--------------|
| Docker | Container packaging | Not implemented | — | Phase 7 |
| Reverse proxy | Nginx / Cloudflare | Not configured | — | Phase 7 |
| SAST/dependency scan | Security scanning | Not executed | — | Phase 7 |
| Backup/restore | Database rehearsal | Not executed | — | Phase 7 |
| UAT/device testing | Real devices with Marathi users | Not executed | — | Phase 7 |

---

## 3. Integration Evaluation Template

For every proposed integration, complete this template before implementation:

| Field | Value |
|-------|-------|
| Integration name | |
| Technology/vendor | |
| License | |
| Purpose | |
| Roadmap phase | |
| Owner decision required | Y/N — which DEC? |
| Reliability evidence | |
| Security assessment | |
| Cost (free/paid) | |
| Scalability assessment | |
| Maintainability assessment | |
| Risks | |
| Dependencies | |
| Acceptance criteria | |
| Approved by | |
| Approval date | |

---

## 4. Do Not Integrate (Without Owner Approval)

| Technology | Reason |
|------------|--------|
| Kubernetes | Unnecessary complexity for centralized architecture |
| Kafka / message queues | Not required for MVP; synchronous API sufficient |
| Distributed transaction frameworks | Single PostgreSQL database provides ACID |
| Additional databases | PostgreSQL + Redis only; pgvector for vectors |
| Microservices split | Preserve existing centralized FastAPI architecture |
| Paid AI APIs | Free-tier only; `AI_ENABLED=false` kill switch |
| FreeLLMAPI for production | Single-user tool; not multi-tenant; disabled by default if used |

---

## 5. Integration Approval Workflow

1. Research suitable open-source resources, libraries, APIs, and engineering standards.
2. Compare alternatives based on reliability, security, licensing, cost, scalability, and maintainability.
3. Complete the Integration Evaluation Template.
4. Obtain owner approval for significant architectural changes, paid services, or new external data processors.
5. Implement only the approved integration.
6. Run relevant tests and validation checks.
7. Update the integration roadmap with actual results.
8. Update AI handover documentation with the latest checkpoint.

## 6. RAG integration research gate (owner directive 2026-12-03)

The Owner approved the Knowledge Management and secure multi-tenant RAG **requirements**, not specific libraries, vendors or paid services. Work RAG-00–RAG-21 is inventoried in the [agricultural intelligence plan](AGRICULTURAL_INTELLIGENCE_IMPLEMENTATION_PLAN.md#appendix-b--owner-approved-rag-requirements-and-planning-checkpoint-2026-12-03). Phase 1 gate closure and the approved phased roadmap still govern implementation timing. The initial private collection path will be supplied only after controlled pipeline readiness; use synthetic and licensed public samples first.

At RAG-00 compare PostgreSQL/pgvector exact versus HNSW; Marathi-compatible lexical search and hybrid RRF; Docling/PyMuPDF/alternate parsers; Marathi/Hindi/English OCR; BGE-M3/multilingual E5/alternatives and rerankers; local versus cloud inference; durable workers; local versus S3-compatible private storage; Gemini account-specific privacy, limits and billing; Ragas/Promptfoo/Langfuse; and OWASP RAG security guidance. For each option fill the evaluation template with official documentation/primary papers, pinned versions, verified licenses, model terms, hardware, costs, privacy, failure handling, maintainability and measured quality. **All such option-specific claims remain unverified at this planning checkpoint.** New external data processors or significant architecture changes require owner approval. No confidential document may be sent to an unapproved service.

The existing Stage 5 row describing a 16-step pipeline is a historical roadmap summary, not an implemented upload path or a fixed dependency choice. The dashboard, backend authorization, private storage, worker, publication, retrieval, safety and evaluation requirements now provide its acceptance detail. Preserve the separate 9-step schedule pipeline.
