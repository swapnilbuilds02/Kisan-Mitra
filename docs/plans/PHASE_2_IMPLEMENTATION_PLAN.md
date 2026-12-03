# Phase 2 implementation plan — plots, weather, and grapes-first readiness

**Date:** 2026-12-03
**Status:** plan only — no Phase 2 code was started. Depends on Phase 1 classification (`COMPLETE WITH EXTERNAL PRODUCTION BLOCKERS`, see `docs/audits/PHASE_1_CLOSURE_REPORT.md`) and the approved roadmap `docs/PHASED_IMPLEMENTATION_ROADMAP.md`.
**Authority:** owner instruction prioritises the plot/weather capability with **grapes as the first crop**; the roadmap's Phase 2 (free value loop) order otherwise stands. The earlier Pro-only plot gate remains superseded for plot management: every eligible active Farmer may manage plots.

## 1. Current baseline (verified, do not rebuild)

| Area | Already implemented and verified | Source |
| --- | --- | --- |
| Plot CRUD + select/archive | `POST/GET/PATCH /api/v1/farmer/plots…`, ownership enforced, 404 for foreign IDs, one-selected partial unique index, coordinate/permission constraints, audit actions | `backend/app/main.py`, `backend/app/plots.py`, migration `0009` |
| PostgreSQL verification | `test_postgres_plot_integration.py` executed and passing on disposable cluster (migration, RLS denial under `km_api`, concurrency) | 2026-12-03 run |
| API tests | two plots, selection/archive fallback, cross-farmer denial, forbidden update fields, coordinate permission, weather scope/stale/unavailable | `backend/tests/test_farmer_plots.py` |
| Weather context | `GET /api/v1/farmer/plots/{id}/weather/context`; provider protocol; farmer+plot+location cache key; explicit `unavailable`/`stale` states; no fabricated values | `backend/app/weather.py` |
| Mobile plot UI | `PlotManager.tsx`: create/edit/list/select/archive, grape stage vocabulary (dormant→harvest), Marathi/English copy, weather context display | `mobile/src/auth/PlotManager.tsx` (type check green) |
| Grapes as first crop | `crop_type` defaults to `grape`; `grape_variety` field; mobile labels and stage map are grape-specific | `PlotInput`, `PlotManager` |

## 2. Gap analysis (what Phase 2 must add)

### 2.1 Plots — grapes priority
1. **Crop registry (owner-approved):** `crop_type` is currently a free-form code pattern (`^[a-z][a-z0-9_]{1,39}$`); only `grape` has UI labels. Add a server-side allowlist seeded with `grape` first, extended only when the owner approves additional crops. Never invent crop names.
2. **Stage registry per crop:** `current_crop_stage` is free-form; mobile ships a grape vocabulary (not_set, dormant, pruned, budbreak, flowering, fruit_set, veraison, harvest). Move the approved vocabulary server-side, validate per crop, and keep language-neutral codes with mr/en display labels.
3. **Planting date:** owner requirement lists planting *and* pruning dates; schema has `pruning_date` only. Add an additive migration (`0012`) with `planting_date DATE` (no future dates, consistent with pruning validation), API field, mobile input, and tests. Do not modify historical migrations.
4. **Device verification:** run `PlotManager` on a physical Android device (layout, narrow screens, Marathi rendering, location-permission flow, offline error states). Type check alone is not a gate.

### 2.2 Weather
1. **Provider contract first:** owner-approved provider, units/source validation (already enforced for observations), rate limits, cost cap, retention, and a hard disable switch. No provider is selected in this plan.
2. **Forecast:** today's implementation returns observations only; add forecast rows (`forecast_for`, horizon ≤ 6 h validation already present for observations) behind the same protocol without changing response compatibility.
3. **Alerts:** threshold-based alerts (e.g., frost/heavy rain) only after the provider contract and owner-approved thresholds; alerts are derived data, never advisory/agronomic advice.
4. **Cache durability:** current cache is in-process; move to a durable/shared cache before multi-instance deployment (ties to the known single-process limitation).
5. **Location fallback:** district/state fallback already works; verify provider supports district-level lookups before enabling.

### 2.3 Roadmap Phase 2 items that remain (unchanged order)
Free usage counters (IST-month atomic ledger), minimum owner-approved Global KB with citations, Free schedule search + limited chat UI, Pro intercept, owner enquiry/WhatsApp handoff, lead desk, direct Pro activation, subscription engine — all per `docs/PHASED_IMPLEMENTATION_ROADMAP.md` Phase 2. Plot/weather work above runs in parallel as the Stage 2A continuation and does **not** alter commercial decisions (DEC-002, DEC-004).

## 3. Proposed execution slices (each independently verifiable)

| # | Slice | Contents | Acceptance evidence |
| --- | --- | --- | --- |
| P2-1 | Crop/stage registry | Server-side allowlists seeded with `grape` + approved grape stages; API 422 on unknown codes; mr/en labels unchanged in mobile | API tests: valid grape accepted, unknown crop/stage rejected; full suite green |
| P2-2 | Planting date | Additive migration `0012`, `PlantingInput` validation (no future date), API + mobile field, audit includes planting date | New migration applies/rolls back on disposable cluster; API + plot integration tests green |
| P2-3 | Mobile device pass | Physical-device run of login → plot create/select/archive → weather context; fix layout/a11y issues found | Screen recordings + checklist in `docs/audits/`; type check still green |
| P2-4 | Weather provider (owner-gated) | Owner-approved adapter behind `WeatherProvider`, forecast fields, durable cache, rate limit, kill switch | Contract tests with a mock provider; live adapter only after written owner approval; `unavailable` behaviour unchanged when disabled |
| P2-5 | Weather alerts (owner-gated) | Threshold alerts derived from approved provider data; opt-in/out; notification channel decision | Tests: no alert without provider data, opt-out respected, no agronomic wording beyond approved copy |
| P2-6 | Multi-crop extension | Additional crops **only** when the owner approves names/stages; registry-driven mobile labels | Owner approval recorded in `DECISION_LOG.md` before code |

Dependency order: P2-1 → P2-2 → P2-3 can start immediately after Phase 1 closure commit; P2-4 → P2-5 are owner-gated; P2-6 is owner-gated.

## 4. Explicit non-goals (this plan)

- No live weather/SMS/Gemini calls, no paid services, no deployment, no production migration.
- No relationship engine / Consultant override (Phase 4, DEC-003).
- No subscription or pricing changes (DEC-002, DEC-004).
- No redesign of Site/Web; no rebuild of existing plot/auth modules.
- No agronomic advice generation — plots and weather are structured data only.

## 5. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Crop/stage lists drift from agricultural reality | Registry is data, not code; only owner-approved entries ship; grapes first |
| Planting-date migration touches historical files | New additive `0012` only; historical migrations untouched; disposable apply/rollback proof |
| Weather provider cost/abuse | Rate limit, cache, kill switch, cost cap agreed before activation |
| Device-only defects (Marathi fonts, GPS flow) | P2-3 physical-device gate before calling the plot feature verified |
| Scope creep into commercial rules | Non-goals list; owner decisions stay in `DECISION_LOG.md` |

## 6. Exit criteria for this plan

1. P2-1…P2-3 done with executed tests (backend 177+ green, new tests added, disposable migration proof, device checklist).
2. P2-4/P2-5 either executed with owner approval or explicitly recorded as owner-gated in `DECISION_LOG.md`.
3. Grapes flow demonstrable end-to-end on a device: register → create grape plot → select → prune/stage update → weather context (or explicit unavailable).
4. Task log, scorecard, and handover docs updated after each slice.
