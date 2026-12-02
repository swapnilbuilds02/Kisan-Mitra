# Agricultural intelligence implementation plan

**Status:** Stage 1F architecture preparation, updated for authorized Stage 2A source work on 2026-11-27. No AI, embedding, or live weather provider is activated. Plot and weather foundation details are in [Stage 2A](STAGE2A_PLOTS_WEATHER.md). Other proposed components remain unimplemented.

## Existing evidence

| Component | Status | Repository evidence / next gap |
| --- | --- | --- |
| Knowledge-first AI routing | **Partial** | `backend/app/services/ai_router.py` has a `KnowledgeBase` protocol, threshold, text/image routing, escalation, and safety prompts. No authenticated production route, approved corpus, citations, or tenant-aware retrieval. |
| Gemini abstraction | **Partial** | `gemini_client.py` has provider selection and a free-tier guard. Actual account tier, rate limits, data terms, and live model compatibility have not been checked. No external calls are authorized. |
| Usage and cost controls | **Partial** | `usage_monitor.py` has local counters, limits, and a kill switch. Counters are not durable or transactionally reserved across instances. |
| Photo preprocessing | **Partial** | `image_pipeline.py` validates, resizes, and hashes images. Storage, privacy, entitlement, per-Farmer quotas, and real device flows are absent. |
| Farmer plots | **Source implemented, database unverified** | `0009_farmer_plots`, `backend/app/plots.py`, authenticated API routes, and mobile plot manager exist. PostgreSQL and mobile builds have not run. |
| Plot-specific weather context | **Partial** | `backend/app/weather.py` defines injected provider, plot/location-scoped in-process cache, stale labeling, and unavailable fallback. No live provider, durable cache, or real forecast validation. |
| Document ingestion/versioning | **Missing** | No PDF, Word, Excel, CSV, or text ingestion worker or approved-document lifecycle. |
| Hybrid RAG and consultant isolation | **Missing** | No persisted chunks, embeddings, scoped retrieval, reranking, or citation verifier. |
| Agricultural evaluation | **Missing** | No curated bilingual answer set, dosage safety gate, or expert review loop. |

## Proposed implementation order

1. **Independent Farmer plots.** Reuse `users`/Farmer profile identity. Add owner- and Farmer-authorized plot records with unique Farmer-scoped plot IDs, optional coarse location, crop, and one transactionally enforced primary plot. Do not require Shop or Consultant relationship. Plot permissions come from the later relationship engine, not plot ownership by a partner.
2. **Weather context.** Define a provider protocol returning source, observed/forecast time, units, location precision, expiry, and confidence. Use plot location only after consent; default to a coarse district forecast. Cache by provider, coarse location, time window, and units with stale-data labeling. On timeout or provider failure, show the last safe cached result with age or report unavailable. Never silently invent current weather.
3. **Approved knowledge lifecycle.** Accept PDF, DOCX, XLSX, CSV, and UTF-8 text through private storage; validate MIME and size, scan for malware, reject spreadsheet formulas/macros for processing, and preserve source checksums. Extract page/sheet/row references and metadata including crop, growth stage, region, language, author, effective date, and approval status. Keep immutable document versions and review events. No private Consultant file leaves the approved storage boundary.
4. **Chunking and indexing.** Split by headings, tables, pages, and semantic sections while preserving dosage units and provenance. Store chunk text, source offsets, approval version, scope (`global` or Consultant ID), language, and active/withdrawn state. Build PostgreSQL full-text indexes first. Evaluate pgvector in a disposable PostgreSQL environment; its official project supports exact search, HNSW/IVFFlat approximate indexes, and hybrid use with PostgreSQL full-text search. Measure recall and tenant filtering before selecting an approximate index. [pgvector project](https://github.com/pgvector/pgvector).
5. **Hybrid retrieval.** Apply authorization and approved-version filters **before** ranking. Combine keyword and semantic candidates, rerank a small bounded set, and return chunk-level citations with document title, version, page/row, and effective date. After relationship revocation, invalidate access to Consultant-private chunks and cached results immediately. Do not treat an embedding match alone as evidence.
6. **Knowledge-first answer service.** Extend the existing `AIRouter` instead of creating another engine. Prefer approved retrieved evidence. Permit Gemini only behind the existing kill switch, entitlement, consent, quota reservation, provider contract, and owner approval. Keep prompts and tool outputs scoped to the requesting Farmer/plot. Return Marathi or English based on stored preference; preserve source wording and units in both languages.
7. **Safety and evaluation.** Build a bilingual gold set from approved agronomy material and Consultant review. Score citation correctness, retrieval recall, plot relevance, uncertainty, language quality, and harmful dosage claims. Refuse pesticide names, mixtures, concentrations, and schedules when no approved source and explicit rule support them. Escalate uncertain or severe cases to a human; log a safe audit trace without private document content.

## Acceptance gates before any live provider

- PostgreSQL migrations, RLS, restricted-role reads, tenant isolation, and cache revocation pass on a disposable database.
- Consent, knowledge approval, retention, external processing, and Consultant-private visibility rules are owner-approved.
- Weather and Gemini provider accounts, current terms, model availability, quotas, and cost ceilings are verified for this project; no assumptions from generic provider pricing.
- Bilingual agronomy evaluation passes a reviewed threshold and adversarial pesticide/dosage tests. Human review is required for high-risk advice.
- No actual Farmer data or private Consultant knowledge is uploaded to an external service during prototype preparation.

**Recommended next isolated prototype:** build plot and weather-provider interfaces with fake adapters and agronomy evaluation fixtures, while Track A completes authentication verification and frontend builds. Do not apply Phase 2 migrations or activate live APIs in Stage 1F.

## Appendix A — Phase 2 Multi-Tenant RAG Architecture Outline (Planning Only)

**This section is a planning outline only. No Phase 2 implementation is authorized until Phase 1 gates close and the owner approves Phase 2.**

### A.1 Knowledge Tenant Model

| Tenant | Scope | Isolation Level | Access Control |
|--------|-------|-----------------|----------------|
| Common agricultural knowledge | All farmers | Global | Verified crop/pest/disease content; RLS by `tenant_scope = 'global'` |
| Shop-specific | Assigned Shop's farmers | Shop-level | Shop ID scoped; farmer-shop relationship required |
| Consultant-specific | Assigned Consultant's farmers | Consultant-level | Consultant ID scoped; farmer-consultant relationship required |
| Farmer-specific context | Individual farmer | Farmer-level | Farmer's own plot context, pruning date, crop stage; farmer-scoped |

### A.2 PostgreSQL + pgvector Design

| Component | Implementation |
|-----------|---------------|
| Document storage | `km_private.knowledge_documents` with document_id, version, scope (global/shop/consultant), approved status |
| Chunk storage | `km_private.knowledge_chunks` with chunk_id, document_id, chunk_text, source_offsets, embedding (pgvector) |
| Vector index | pgvector HNSW/IVFFlat on `embedding` column with cosine distance |
| Hybrid search | PostgreSQL full-text search (`to_tsvector`) + pgvector cosine similarity, combined with weighted scoring |
| Tenant filtering | `WHERE scope = 'global' OR scope = 'shop' AND shop_id = X OR scope = 'consultant' AND consultant_id = Y` enforced at SQL level |
| RLS | Row Level Security on `km_private.knowledge_chunks` with `km_api` having no direct table access; SECURITY DEFINER lookup functions only |

### A.3 Secure Relationship-Based Retrieval

1. **Farmer context:** Farmer's primary plot, pruning date, current crop stage, village/district
2. **Shop relationship:** Shop's assigned farmers; shop-specific advisory content visible to linked farmers only
3. **Consultant relationship:** Consultant's assigned farmers; consultant-specific prescriptions visible to linked farmers only
4. **Relationship-based access:** A farmer can only access chunks where `scope = 'global'` OR `(scope = 'shop' AND shop_id IN (SELECT shop_id FROM farmer_shop_relationships WHERE farmer_id = X))` OR `(scope = 'consultant' AND consultant_id IN (SELECT consultant_id FROM farmer_consultant_relationships WHERE farmer_id = X))`
5. **Revocation:** On relationship revocation, immediately invalidate cached results for that farmer-consultant/shop pair

### A.4 Marathi and English Embeddings

| Language | Embedding Model | Use Case |
|----------|----------------|----------|
| English | pgvector-compatible embedding model (to be selected) | Common agricultural knowledge, technical terms |
| Marathi | Marathi-compatible embedding model (to be selected) | Farmer-facing answers, local crop names, Marathi queries |
| Hybrid | Language detection on query; route to matching embedding index | Farmer asks in Marathi; receive Marathi response with English technical terms preserved |

### A.5 Document Approval and Versioning

| Aspect | Implementation |
|--------|---------------|
| Approval state | `approved_for_use BOOLEAN NOT NULL DEFAULT FALSE` on knowledge documents |
| Versioning | `document_id + version` composite primary key; immutable document versions |
| Review events | Audit trail: who approved, when, what changed |
| Effective date | Document effective date stored; only effective documents served |
| Withdrawal | `withdrawn_at TIMESTAMPTZ`; withdrawn chunks excluded from retrieval |
| Citation | Every answer cites document title, version, page/row, effective date |

### A.6 Gemini Grounded Answer Generation (Gated)

| Gate | Requirement |
|------|-------------|
| DEC-005 | Gemini project tier, quota, privacy terms verified |
| DEC-CONSENT-001 | Approved consent document installed and acknowledged by farmer |
| Kill switch | `AI_ENABLED=false` disables all external AI calls |
| 429 protection | Never triggers paid fallback; degrades gracefully |
| Consent | Farmer consent required for external AI processing |
| Quota | Reservation checked before call; no quota overrun |
| Safety | No fabricated dosages; CIB/NRCG safety limits enforced |
| Citations | Grounded answers cite KB chunks with document title, version, page/row, effective date |

**Planning note:** This outline references pgvector as an evaluated option (per existing plan). Final selection requires disposable PostgreSQL benchmarking for recall and tenant filtering before Phase 2 implementation.