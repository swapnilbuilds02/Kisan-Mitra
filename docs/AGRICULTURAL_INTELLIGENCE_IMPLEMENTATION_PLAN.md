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

## Appendix B — Owner-approved RAG requirements and planning checkpoint (2026-12-03)

**Status:** Requirements approved by the owner; architecture and products below are proposals for research and later approval. This is documentation only. Phase 1 gates and the approved phase order remain in force. No Phase 2 or RAG code, dependency, live provider, private document, or production migration is authorized by this checkpoint. The owner will provide the local path to the initial agricultural collection **after** controlled ingestion and retrieval pipelines are ready; do not request it now. Use synthetic and suitably licensed public samples for development.

### B.1 Required product and trust boundaries

- The Owner/Admin Next.js dashboard must include a complete Knowledge Management module using the existing Kisan Mitra AI design system. Normal PDF, DOCX, TXT, and supported scanned-document uploads must work in the dashboard without source edits, shell commands, or coding assistance. Scope/crop/source metadata, bulk upload, processing status, extracted text/table preview, review, approve/reject, publish/unpublish, retry, versions, retrieval playground, and monitoring belong in this module. Delegated Admin powers remain subject to DEC-003; Owner authority is explicit.
- Use one centralized FastAPI backend and four logical scopes: common agricultural knowledge, Shop-private knowledge, Consultant-private knowledge, and farmer-specific structured context. The last is authoritative per-farmer data, not a shared document corpus. Enforce actor, relationship, entitlement, consent, consultant override, publication, effective/withdrawn state, and version rules in backend services and database access. A prompt is never an authorization boundary.
- Apply authorization at upload, quarantine/original storage, processing metadata, chunks/indexes, retrieval, reranking, assembled context, cache lookup/write/invalidation, citations, and signed download. Recheck access when a result or download is delivered. Revocation/unpublication must deny new reads immediately and invalidate or bypass stale caches. Preserve existing farmer relationships, consultant priority, subscriptions, audit, and historical data policies; do not infer unresolved former-partner visibility.
- Only **published, currently valid, currently authorized** document versions may enter answer retrieval. Review previews and retrieval playground access must be separately authorized and unmistakably marked as non-published; unpublished content cannot feed generation. Keep immutable originals and versions, auditable transitions, idempotent jobs, bounded retries, dead-letter/failure review, reprocessing, deletion/withdrawal, and retention rules. Physical purge timing requires a later retention decision.

### B.2 Proposed data flow and invariants

1. Authorized upload or local importer creates an idempotency key and SHA-256 checksum, validates type by content/signature and parser limits, stores the original in a private quarantine area, and records actor, tenant scope, crop, source, license, version, and integrity metadata. Duplicate policy is scope-aware: identical bytes may be detected globally, but one tenant must never learn another tenant's document exists. Malware or validation failure remains quarantined and cannot be previewed or indexed.
2. A background job with a durable state machine and bounded retry budget scans, extracts text and tables, performs Marathi/Hindi/English OCR when needed, records page/row coordinates and confidence, and sends failures to manual review. Parser and OCR workers must be sandboxed with resource/time limits; do not send confidential bytes to cloud processors without specific approval.
3. Agricultural structure-aware chunking preserves crop/variety, crop stage, disease/pest, nutrient/product, dose with units, application method, region, language, publication, source page/row, version, effective dates, scope, and review state. Do not split a dosage from its units or conditions. Embeddings and lexical indexes inherit the same authorization and publication identifiers.
4. Human review compares original and extracted content, checks source quality, license, conflicts, OCR/table uncertainty and agronomic safety, then approves and separately publishes a specific immutable version. Rejection, withdrawal, supersession, expiry and reprocessing are audited transitions. Publishing cannot silently promote a new version.
5. Retrieval filters authorized published candidates at the data boundary before lexical/vector search; a bounded hybrid result is reranked, reauthorized, and assembled with provenance. Exact search is the initial benchmark; HNSW is optional only after filtered recall and latency tests. A multilingual keyword strategy must be tested with Marathi morphology and transliteration. Reciprocal Rank Fusion is a candidate, not selected policy.
6. Extend the existing `AIRouter` for grounded Gemini generation only after DEC-005, consent, entitlement, quota and safety gates. Validate every cited claim against accessible chunks and source coordinates, keep source language/units intact, refuse insufficient or conflicting evidence, and route severe uncertainty to qualified human review. Never invent pesticide dosages, fertilizer quantities, treatment schedules or unapproved mixtures.

**Proposed schema concepts, not migrations:** immutable document/version records; private object references; scope-specific ownership and publication grants; processing jobs/attempts; extraction and OCR artifacts; chunks and per-model embeddings; review/publication events; retrieval/citation audit. Use existing PostgreSQL identity, relationship, audit and plot structures. Resolve DEC-SCHEMA-001 before new tables. Evaluate restricted-role functions/RLS together, including search and vector index behavior; never rely on API-only predicates.

### B.3 Local initial-collection importer (later task)

The future importer accepts an **explicitly supplied** folder path and uses the same validation, quarantine, deduplication, extraction, review and publication services as dashboard uploads. Dry-run inventory reports count/type/size/checksum candidates without creating documents; scope mapping and Owner confirmation precede writes. Persist resumable checkpoints, per-file progress and failure reports. It must not publish automatically or send confidential data to any external provider. The owner has not supplied the path and no personal folder should be accessed during planning.

### B.4 Research plan — all selections pending verification

Use official product documentation and primary papers, pinned versions, reproducible benchmarks and license/model cards. For each candidate record license and redistribution restrictions, runtime/dependency versions, CPU/GPU/RAM and disk needs, Marathi/Hindi/English quality, security/privacy, local versus cloud cost, failure modes, and maintenance burden. All current cost, limit, license and compatibility claims are **unverified in this checkpoint**; no tool or model is selected by popularity.

| Question | Candidates and evidence to collect | Decision test |
| --- | --- | --- |
| Storage and vector search | PostgreSQL/pgvector official version docs; exact scan versus HNSW under tenant/publication filters | Recall@k, p95 latency, index size, updates, filtered-result leakage and revocation |
| Lexical and hybrid | PostgreSQL FTS with Marathi normalization/transliteration alternatives; lexical+vector fusion including RRF | Marathi/Hindi/English and code-mixed gold queries; exact names, units and citations |
| Parsing and OCR | Docling, PyMuPDF and alternate PDF/DOCX parsers; Marathi/Hindi/English OCR engines | Tables, page coordinates, scanned pages, unsafe files, throughput, hardware/license |
| Embedding and reranking | BGE-M3, multilingual E5 and alternatives; multilingual rerankers | Model-card terms, dimensions/token limits, cross-language recall, dose/unit fidelity, local hardware |
| Workers and objects | PostgreSQL-backed jobs versus a queue; local private files versus approved S3-compatible storage | Crash recovery, idempotency, antivirus, encryption, signed download, backup and operational cost |
| Provider and evaluation | Gemini official privacy/limits/billing; Ragas, Promptfoo, Langfuse; OWASP RAG guidance | DEC-005 and consent; data processor review, licensing, redacted telemetry, injection/citation tests |

Build a synthetic and licensed-public bilingual/trilingual evaluation set with tenant leakage, revocation, poisoned documents, stale versions, conflicting advice, OCR/table errors, citation forgery, and no-evidence questions. Agronomists must review dosage and treatment safety. Set measured acceptance thresholds before rollout; report actual confidence intervals and failures, never a fabricated 9.9/10 score.

### B.5 Ordered work inventory (RAG-00 through RAG-21)

These are **planned task IDs, not implementation authorization**. RAG-00 is the next RAG planning/research task after this checkpoint; Phase 1 gate closure remains the next approved development work. Each implementation task needs the applicable phase gate, owner decisions, and negative tenant tests.

| ID | Task | Required exit evidence |
| --- | --- | --- |
| RAG-00 | Research and decision matrix | Primary-source, pinned-version, license, hardware, cost, privacy and benchmark plan |
| RAG-01 | Infrastructure readiness | Disposable PostgreSQL, private storage, malware scanner and worker threat model |
| RAG-02 | Tenant knowledge schema | Scope/version/publication RLS and restricted-role cross-tenant tests |
| RAG-03 | Storage and upload API | Owner authorization, quarantine, validation, SHA-256, deduplication and signed download tests |
| RAG-04 | Admin Knowledge Management dashboard | Existing design system, upload/bulk metadata, status, review and accessibility checks |
| RAG-05 | Processing workers | Durable idempotent jobs, bounded retries, recovery and audit tests |
| RAG-06 | Document extraction | PDF/DOCX/TXT text and provenance fidelity tests |
| RAG-07 | OCR and table extraction | Marathi/Hindi/English scan and table quality review |
| RAG-08 | Agricultural chunking | Units, conditions, structure and source-span preservation tests |
| RAG-09 | Multilingual embeddings | Model compatibility, isolation, versioning and measured benchmark |
| RAG-10 | Semantic retrieval | Published/authorized-only exact baseline and recall tests |
| RAG-11 | Hybrid retrieval | Marathi lexical and vector fusion benchmark, filtered recall |
| RAG-12 | Multilingual reranking | Bounded rerank, source fidelity and latency benchmark |
| RAG-13 | Tenant isolation verification | End-to-end cross-tenant, revocation, cache, citation and download negative tests |
| RAG-14 | Local bulk importer | Explicit-path dry run, confirmation, resume, failure report; shared ingestion service |
| RAG-15 | Publication and versioning | Review, approve/reject, publish/unpublish, reprocess, withdrawal and audit tests |
| RAG-16 | Gemini grounded generation | DEC-005, consent/quota/kill-switch and no-paid-fallback tests |
| RAG-17 | Agricultural safety | Conflicts, source ranking, dosage/unit checks, no-evidence refusal, agronomist sign-off |
| RAG-18 | RAG playground and monitoring | Authorized diagnostics, redacted logs and published-only generation tests |
| RAG-19 | Actual document ingestion | Owner supplies path only after pipeline readiness; controlled import/review, no auto-publication |
| RAG-20 | Evaluation | Retrieval, citation, language, safety, latency, leakage and farmer test results |
| RAG-21 | Mobile integration | Entitlement/relationship-aware cited answers, localization and device verification |

**Dependency note:** RAG-02 and RAG-03 include security before any ingestion; RAG-13 is a formal verification milestone, not the first tenant test. RAG-15 defines the publication state machine before RAG-10 can serve live answers even though its numbered milestone follows importer work. RAG-16–21 remain gated by Phase 1/roadmap prerequisites and owner approvals. The separate 9-step schedule pipeline is unchanged.
