<div align="center">

<img alt="Kisan Mitra AI" src="brand/KISAN-MITRA-BRAND/01-Primary-Logo/kisan-mitra-ai-primary.png" width="240">

<br />
<br />

**Your trusted farming companion.**

A Marathi-first agronomy platform for grape growers. Crop schedules, AI diagnosis grounded in verified knowledge, and a direct line to the shop and consultant who advise them.

<br />

![Status](https://img.shields.io/badge/status-pre--alpha-orange)
![Backend](https://img.shields.io/badge/backend-FastAPI-blue)
![Mobile](https://img.shields.io/badge/mobile-React%20Native%20%2F%20Expo-purple)
![Database](https://img.shields.io/badge/database-PostgreSQL%2016%20%2B%20pgvector-blue)
![AI](https://img.shields.io/badge/AI-Gemini%20free%20tier-green)
![License](https://img.shields.io/badge/license-proprietary-red)

[Overview](#overview) &nbsp;·&nbsp; [Features](#features) &nbsp;·&nbsp; [Architecture](#architecture) &nbsp;·&nbsp; [Status](#status) &nbsp;·&nbsp; [Getting Started](#getting-started) &nbsp;·&nbsp; [Documentation](#documentation)

</div>

<br />

---

## Overview

Kisan Mitra puts an agronomy advisor in a grape grower's pocket. It tells a farmer what to do on which day of the crop cycle, answers questions in Marathi, diagnoses problems from a photo, and keeps the farmer connected to the shop or consultant they already trust.

**Vision:** Empower every Indian grape grower with trustworthy, localized agronomy intelligence — free from hallucinated chemical dosages, accessible in Marathi, and connected to the human advisors they already rely on.

**Mission:** Build a Marathi-first, knowledge-grounded AI platform that reduces input costs, improves yield quality, and strengthens the farmer–advisor relationship — without locking farmers into paid APIs or unreadable interfaces.

### The Problem

| Challenge | Impact |
|-----------|--------|
| **Generic AI hallucinates dosages** | LLMs invent chemical recommendations that can damage crops, violate MRL limits, and expose farmers to legal risk |
| **Language barrier** | Most agronomy apps are English-only; Marathi-speaking farmers cannot read schedules, labels, or advisories |
| **Disconnected advisors** | Shops and consultants use WhatsApp informally — no audit trail, no structured schedule, no shared context |
| **Subscription complexity** | Paid apps require payment gateways, auto-renewals, and digital literacy that many farmers lack |
| **No offline resilience** | Cloud-only apps fail in rural areas with poor connectivity |

### The Solution

| Principle | Implementation |
|-----------|----------------|
| **Knowledge base first** | Answers come from verified viticulture documents (ICAR, SAUs, CIB labels). AI never acts as an unanchored oracle. |
| **The server decides** | Mobile app has no authority over subscriptions or usage quotas. Every entitlement is checked on the backend. |
| **Free by default** | AI runs on free-tier models only. Hitting a limit degrades gracefully. It never escalates to a paid API. |
| **Marathi first** | Marathi UI, Marathi voice, Marathi messages. Voice uses on-device speech, so reading ability is not a barrier. |
| **Owner-assisted upgrades** | Farmer taps a WhatsApp link → enquiry recorded as lead → owner activates Pro after payment. No payment gateway, no WhatsApp Business API. |

### Target Users

| Role | Description | Primary Interface |
|------|-------------|-------------------|
| **Farmer (Free/Pro)** | Grape growers in Maharashtra. Follows daily schedule, asks questions, sends photos, receives calls. | Mobile app |
| **Shop Partner** | Agro-input retailers supporting linked farmers. Advisory schedule, direct chat, farmer oversight. | Mobile app |
| **Consultant** | Professional viticulture advisors with private knowledge base and schedule overrides. Auto-replaces shop link. | Mobile app |
| **Owner / Admin** | Activates Pro, manages leads, approves partners, uploads master KB, reviews AI telemetry. | Web dashboard |

---

## Features

### Free vs Pro

| Feature | Free | Pro (one calendar year) |
|---------|:----:|:-----------------------:|
| Schedule search from a pruning date | Global schedule only | ✓ Personalized |
| Knowledge-base chat (Marathi) | ✓ | ✓ |
| Usage allowance | 3 combined uses / month | Daily limits per feature |
| Marathi AI chatbot with Gemini fallback | | ✓ |
| Crop photo diagnosis | | 5 per day |
| Ask by voice (on-device Marathi speech) | | ✓ |
| Multiple vineyard plots with primary plot | | ✓ |
| Personalized daily schedule | | ✓ |
| Medicine directory with pre-harvest intervals | | ✓ |
| One automated Marathi call per day | | ✓ |
| Weather and rain alerts | | ✓ |
| Direct messaging with shop or consultant | | ✓ |

### Who Uses It

| Role | Surface | What They Do |
| :--- | :--- | :--- |
| **Farmer** | Mobile app | Global, shop-managed, or consultant-managed. Follows the schedule, asks questions, sends photos. |
| **Shop Partner** | Mobile app | Supports linked farmers, keeps an advisory schedule of their own, and chats with them directly. |
| **Consultant** | Mobile app | Advises linked farmers with their own knowledge base and schedule overrides. A consultant link automatically replaces a shop link. |
| **Owner** | Web dashboard | Activates Pro, manages leads, approves partners, uploads the master knowledge base, reviews AI telemetry. |

### How the AI Answers

Every request goes through one router. The knowledge base is always asked first.

```mermaid
flowchart TD
  Q["Question or photo"] --> V["Validate and compress"]
  V --> K{"Knowledge base match<br/>similarity ≥ 0.78?"}
  K -- yes --> A["Answer from verified knowledge"]
  K -- no --> P{"Pro plan and<br/>quota left?"}
  P -- yes --> G["Free-tier Gemini<br/>with guardrails"]
  P -- no --> C["Consultant escalation<br/>or Marathi retry message"]
  G --> R["Answer with no invented dosage"]
```

An `AI_ENABLED=false` switch turns off every external AI call at once. Non-AI features stay up.

---

## Architecture

One backend serves three independent frontends. Row Level Security in Postgres keeps every shop and consultant inside their own data.

```mermaid
flowchart LR
  subgraph Frontends
    SITE["Public Website<br/>`site/` — Next.js 16<br/>Port 3000"]
    WEB["Owner/Admin Console<br/>`web/` — Next.js 16<br/>Port 3001"]
    MOB["Mobile App<br/>`mobile/` — React Native / Expo<br/>iOS & Android"]
  end
  SITE --> EDGE["Cloudflare Edge"]
  WEB --> EDGE
  MOB --> EDGE
  EDGE --> API["FastAPI Backend<br/>`backend/` — Python 3.12"]
  API --> DB[("PostgreSQL 16<br/>+ pgvector<br/>48 tables, RLS")]
  API --> REDIS[("Redis 7.2<br/>Cache & Rate Limits")]
  API --> STORAGE["Supabase Storage<br/>Private Files"]
  API --> GEMINI["Gemini Free Tier<br/>Controlled Fallback"]
  API --> EXT["Weather, SMS, IVR, Push"]
```

### Application Boundaries

| Application | Directory | Purpose | Port | Auth |
|-------------|-----------|---------|------|------|
| **Public Website** | `site/` | Marketing, public info, crop knowledge, contact | 3000 | None |
| **Owner/Admin Console** | `web/` | Private admin dashboard, lead management, KB upload, AI telemetry | 3001 | HttpOnly cookies, CSRF, 5-min reauth |
| **Mobile App** | `mobile/` | Farmer, Shop, Consultant interfaces | — | JWT (access + refresh), SecureStore |
| **Backend API** | `backend/` | Central APIs, business logic, auth, AI router, RLS | 8000 | RS256 JWT, role/tier lookup |

- **Public Website** (`site/`) — No authentication, no private data. Links to Owner Console via `NEXT_PUBLIC_ADMIN_URL`.
- **Owner Console** (`web/`) — Server-side session via `HttpOnly` `SameSite=Strict` cookies. `AUTH_API_URL` proxies to backend. Mutations require CSRF. Admin reauth (5-min RS256 proof) for sensitive decisions.
- **Mobile App** (`mobile/`) — Access tokens in memory, refresh token in Expo SecureStore. Single refresh promise coordinates requests. Admin accounts refused.
- **Backend** — Stateless FastAPI. Validates JWT, resolves role/tier from DB on every request. RLS policies enforce tenant isolation.

### Technology Stack

| Layer | Technology | Status |
|-------|------------|--------|
| **Backend** | Python 3.12, FastAPI, Pydantic v2 | Implemented (shell + core services) |
| **Database** | PostgreSQL 16 + pgvector (Supabase), 48 tables with RLS | Migrations written, not applied to live DB |
| **Cache** | Redis 7.2 | Configured, not connected |
| **Storage** | Supabase Storage | Configured, not wired |
| **Mobile** | React Native / Expo SDK 58, TypeScript | Source complete; builds not yet run |
| **Owner Dashboard** | Next.js 16 App Router, React 19, Tailwind | Source complete; builds not yet run |
| **Public Website** | Next.js 16 App Router, React 19 | Source complete; builds not yet run |
| **AI** | Google Gemini free tier (central router, KB-first) | Helpers implemented; no live calls |
| **Voice** | On-device Marathi STT/TTS (native module) | Wrapper implemented; native module not linked |
| **Weather** | Open-Meteo / IMD | Planned; Stage 2A returns `unavailable` |
| **Notifications** | Firebase Cloud Messaging | Planned |
| **Edge** | Cloudflare | Planned |
| **SMS/OTP** | DLT-compliant gateway (Exotel planned) | No live sender configured |
| **IVR/Telephony** | Exotel / Twilio | Planned |

---

## Repository Structure

```text
.
├── backend/                    # FastAPI backend
│   ├── app/
│   │   ├── main.py            # API app factory, all routes
│   │   ├── auth.py            # RS256 JWT, sessions, OTP interface
│   │   ├── postgres_auth.py   # PostgreSQL session functions
│   │   ├── passwords.py       # Scrypt credential hashing
│   │   ├── credentials.py     # Credential store
│   │   ├── identity.py        # User identity resolution
│   │   ├── farmer_onboarding.py
│   │   ├── partners.py        # Shop/Consultant applications
│   │   ├── admin_provision.py # Owner bootstrap
│   │   ├── plots.py           # Farmer plot CRUD
│   │   ├── weather.py         # Weather context (stub)
│   │   └── services/
│   │       ├── ai_router.py       # KB-first AI router
│   │       ├── gemini_client.py   # Free-tier Gemini client
│   │       ├── image_pipeline.py  # Validation, compress, hash
│   │       └── usage_monitor.py   # Quotas, rate limits, kill switch
│   ├── migrations/            # 0001–0011 (additive, versioned)
│   ├── tests/                 # 154 passing (unit + guarded PG)
│   ├── requirements.txt
│   └── requirements-dev.txt
│
├── mobile/                     # React Native / Expo app
│   ├── src/
│   │   ├── auth/              # Auth screens, client, tokens
│   │   └── services/
│   │       └── nativeSpeech.ts   # On-device Marathi speech wrapper
│   ├── app.json
│   ├── package.json
│   └── .env.example
│
├── site/                       # Public marketing website (Next.js 16)
│   ├── app/                    # App Router pages
│   ├── components/             # Shared UI components
│   ├── public/                 # Static assets
│   ├── package.json
│   └── .env.example            # NEXT_PUBLIC_ADMIN_URL
│
├── web/                        # Owner/Admin console (Next.js 16)
│   ├── app/                    # App Router: /admin, /login, /api/auth
│   ├── lib/
│   │   └── server-auth.ts      # HttpOnly cookies, CSRF, reauth
│   ├── proxy.ts                # Backend API proxy
│   ├── package.json
│   └── .env.example            # AUTH_API_URL
│
├── brand/                      # Official brand assets
│   ├── KISAN-MITRA-BRAND/
│   │   ├── 01-Primary-Logo/
│   │   ├── 02-Logo-Variations/
│   │   ├── 03-Standalone-Symbol/
│   │   ├── 04-App-Icons/
│   │   ├── 05-Favicon/
│   │   └── 07-Brand-Colors/
│   ├── forge/                  # FORGE endorsement logos
│   └── BRAND.md                # Authoritative brand rules
│
├── docs/                       # All documentation
│   ├── product-documentation/  # PRD, Architecture, Security, Frontend, Tickets, Review
│   ├── architecture-diagrams/  # 6 generated HTML diagrams
│   ├── audits/                 # Security and implementation audits
│   ├── DEVELOPMENT_ROADMAP.md  # Task-ID dependency inventory
│   ├── PHASED_IMPLEMENTATION_ROADMAP.md  # Prioritized build order
│   ├── IMPLEMENTATION_AUDIT.md # Code-verified status
│   ├── TASK_COMPLETION_LOG.md  # Permanent task history
│   ├── PROJECT_ARCHITECTURE.md # Implemented vs planned
│   ├── PROJECT_STATUS.md       # Phase-wise completion
│   ├── KNOWN_ISSUES.md         # Issue register
│   ├── DECISION_LOG.md         # Owner decisions
│   ├── AI_HANDOVER.md          # Checkpoint for next AI session
│   ├── BRANDING_STATUS.md      # Branding concerns
│   ├── AGRICULTURAL_INTELLIGENCE_IMPLEMENTATION_PLAN.md
│   ├── AI_COST_OPTIMIZATION_REPORT.md
│   ├── AI_PROVIDER_EVALUATION.md
│   ├── SYSTEM_DESIGN_STANDARDS.md
│   ├── INTEGRATION_ROADMAP.md
│   ├── ENGINEERING_QUALITY_SCORECARD.md
│   ├── QUALITY_GATES.md
│   └── ...
│
├── .env.example                # Backend environment template
├── .gitignore
├── AGENTS.md                   # AI agent instructions
└── README.md                   # This file
```

---

## User Roles and Permissions

| Role | Mobile Access | Web Access | Data Scope | Key Permissions |
|------|---------------|------------|------------|-----------------|
| **Farmer (Free)** | ✓ | ✗ | Own plots, global schedule | KB chat (3/mo), global schedule search |
| **Farmer (Pro)** | ✓ | ✗ | Own plots, primary plot, linked partner data | All Pro features, 5 photo/day, voice, calls, weather |
| **Shop Partner** | ✓ (pending→approved) | ✗ | Linked farmers only | Advisory schedule, chat, farmer oversight |
| **Consultant** | ✓ (pending→approved) | ✗ | Linked farmers only | Private KB, schedule overrides, auto-replaces shop |
| **Owner / Admin** | ✗ | ✓ (protected) | All data (RLS-bounded) | Pro activation, lead mgmt, KB upload, AI telemetry, partner approval |

**Role Resolution:** Backend resolves role/tier from database on every request — never trusts token claims. Consultant link takes precedence over shop link (priority rule). Pending partners see application status only.

---

## Authentication and Security Architecture

### Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant M as Mobile / Web
    participant B as Backend
    participant DB as PostgreSQL
    
    U->>M: Enter mobile number
    M->>B: POST /auth/otp/request
    B->>DB: Create OTP challenge (rate limited)
    B-->>M: OTP sent (via configured provider)
    U->>M: Enter OTP
    M->>B: POST /auth/otp/verify
    B->>DB: Validate OTP, create session
    B-->>M: Access token (15m) + Refresh token (30d)
    M->>B: Request with Authorization: Bearer <access>
    B->>DB: Validate JWT, resolve role/tier from DB
    B-->>M: Protected response
```

### Security Layers

| Layer | Implementation |
|-------|----------------|
| **Transport** | HTTPS enforced in production; `HttpOnly`, `SameSite=Strict`, `Secure` cookies for web |
| **Tokens** | RS256 JWT, 2048-bit RSA, `kid`-indexed public key ring, 15-min access / 30-day refresh with rotation |
| **Session Store** | PostgreSQL functions (migration 0002+); dedicated `km_auth` role, separate `AUTH_DATABASE_URL` |
| **Credentials** | Salted scrypt in private credential table; `PASSWORD_RATE_PEPPER` ≥ 32 bytes |
| **OTP** | Rate limited (5 attempts/15min per mobile+IP, 3 requests/hour); `OTP_PEPPER` |
| **Authorization** | Server-side role/tier lookup on every request; RLS deny-by-default |
| **Admin Reauth** | 5-minute RS256 proof bound to current session for sensitive decisions |
| **Secrets** | Backend-only (`.env`); zero secrets in client bundles (verified by source scan) |
| **AI Kill Switch** | `AI_ENABLED=false` disables all external AI calls instantly |

### Database Security (RLS)

- **48 tables** with Row Level Security enabled
- **No direct runtime grants** — all access via SECURITY DEFINER functions owned by migration owner
- **Service roles:** `km_api` (general API) and `km_auth` (auth-only) — neither inherits the other
- **Cross-tenant isolation:** Shop and consultant data partitioned by `farmer_relationships`
- **Fail-closed:** Missing/invalid config denies protected operations

---

## Database Architecture

### Schema Overview (48 Tables)

**Core Identity & Auth**
- `users`, `mobile_identities`, `sessions`, `otp_challenges`, `password_credentials`, `credential_enrollments`

**Farmer & Profiles**
- `farmer_profiles`, `farms` (plots), `farmer_onboarding_consent`, `farmer_relationships`, `farmer_relationship_history`

**Subscription & Entitlements**
- `subscription_plans`, `plan_entitlements`, `subscriptions`, `upgrade_enquiries`, `pending_pro_activations`, `daily_usage_records`

**Knowledge & AI**
- `master_knowledge_documents`, `master_knowledge_chunks`, `consultant_knowledge_documents`, `consultant_knowledge_chunks`, `knowledge_document_versions`, `knowledge_approval_records`, `knowledge_processing_jobs`, `ai_conversations`, `ai_messages`, `ai_retrieval_logs`, `ai_response_logs`, `gemini_fallback_logs`, `uploaded_photos`

**Agronomy & Scheduling**
- `crops`, `crop_stages`, `farm_activities`, `personalized_farm_schedules`, `farm_schedule_items`, `schedule_revisions`, `schedule_configurations`, `schedule_events`, `farm_observations`, `recommendation_sources`, `medicine_products`

**Partners & Ecosystem**
- `shops`, `consultants`, `partner_applications`, `chat_conversations`, `chat_messages`

**System & Audit**
- `audit_logs`, `system_configurations`, `weather_alert_events`, `farmer_calling_settings`, `daily_call_ledger`

### Migrations

| Migration | Description |
|-----------|-------------|
| `0001_identity_foundation` | Core users, mobile_identities |
| `0002_auth_state` | Sessions, OTP challenges, SECURITY DEFINER functions |
| `0003_farmer_identity` | Farmer profiles, onboarding |
| `0004_password_credentials` | Scrypt credential store |
| `0005_otp_recovery` | OTP recovery, rate limiting |
| `0006_farmer_onboarding` | Consent documents, onboarding flow |
| `0007_partner_applications` | Shop/consultant applications, approvals |
| `0008_admin_identity` | Admin provisioning, roles |
| `0009_farmer_plots` | Plot CRUD, weather context |
| `0010_password_credential_cas` | Credential CAS operations |
| `0011_auth_service_role` | `km_auth` role, separate auth connection, revoke from `km_api` |

**Apply order:** 0001 → 0011 (additive, versioned). Run on disposable DB first. No production migration authorized.

---

## AI and Agricultural Knowledge System

### Knowledge-Base-First Protocol

```
User Query
    │
    ▼
┌─────────────────────────┐
│  Validate & Compress    │  (image: magic-byte, resize, SHA-256)
└───────────┬─────────────┘
            │
            ▼
┌─────────────────────────┐
│  KB Similarity Search   │  (pgvector, threshold ≥ 0.78)
└───────────┬─────────────┘
            │
      ┌─────┴─────┐
      ▼           ▼
   Match ≥ 0.78  Match < 0.78
      │           │
      ▼           ▼
┌──────────┐  ┌─────────────────┐
│ Answer   │  │ Pro + Quota?    │
│ from KB  │  └────────┬────────┘
└──────────┘           │
                   ┌───┴───┐
                   ▼       ▼
                Yes      No
                   │       │
                   ▼       ▼
            ┌──────────┐  ┌──────────────────┐
            │ Gemini   │  │ Consultant       │
            │ Free Tier│  │ Escalation /     │
            │ + Guard  │  │ Marathi Retry    │
            └──────────┘  └──────────────────┘
                   │
                   ▼
            ┌────────────────┐
            │ No Invented    │
            │ Dosage Output  │
            └────────────────┘
```

### Implemented AI Services

| Service | File | Status |
|---------|------|--------|
| **AI Router** | `backend/app/services/ai_router.py` | Helper implemented; KB-first, Gemini fallback, consultant escalation |
| **Gemini Client** | `backend/app/services/gemini_client.py` | Free-tier guard; rejects paid models at init |
| **Image Pipeline** | `backend/app/services/image_pipeline.py` | Magic-byte validation, resize, compress, SHA-256 cache key |
| **Usage Monitor** | `backend/app/services/usage_monitor.py` | Per-user/platform quotas, RPM limits, emergency switch, Marathi messages |

### AI Cost Controls (Implemented)

| Control | Configuration |
|---------|---------------|
| Platform daily ceiling | `AI_MAX_REQUESTS_PER_DAY=5000` |
| Per-user daily limit | `AI_MAX_REQUESTS_PER_USER_PER_DAY=50` |
| Per-user rate limit | `AI_MAX_REQUESTS_PER_USER_PER_MINUTE=6` |
| Image upload ceiling | `AI_MAX_IMAGE_BYTES=5242880` (5 MB) |
| Audio clip ceiling | `AI_MAX_AUDIO_SECONDS=60` |
| Master switch | `AI_ENABLED=false` stops ALL external calls |
| Router priority | `AI_PROVIDER_PRIORITY=kb,gemini_free,consultant` |
| KB threshold | `AI_KB_THRESHOLD=0.78` |

**Guarantee:** A 429 from Gemini never triggers a paid fallback. Free-tier only.

---

## Weather Integration

- **Provider:** Open-Meteo (primary) / IMD (fallback) — planned
- **Current status:** Stage 2A implemented; returns `unavailable` until live provider injected
- **API:** `GET /api/v1/farmer/plots/{plot_id}/weather/context`
- **Mobile:** Farmer plot manager requests weather for active plot
- **GPS:** Optional coordinates; requires checked Farmer permission control
- **Rain alerts:** Feed into daily IVR call (Module 8)

---

## Farmer and Plot Management

### Farmer Onboarding
1. Mobile number verification via OTP
2. Consent document version check (backend-enforced)
3. Profile creation: name, village, taluka, district, primary language
4. Free tier by default; Pro via owner-assisted WhatsApp enquiry

### Plot Management (Pro only)
- **CRUD:** Create, list, edit, select primary, archive
- **Actors:** Farmer (owner), linked Shop, linked Consultant, Owner (global console)
- **Audit:** Every mutation logged with actor, timestamp, diff
- **Primary Plot:** Single `is_primary_plot` per farmer (partial unique index); drives schedule and IVR call
- **Weather Context:** Per-plot weather request; GPS optional

### Multi-Actor Permissions
| Action | Farmer | Shop | Consultant | Owner |
|--------|:------:|:----:|:----------:|:-----:|
| Create plot | ✓ | ✗ | ✗ | ✓ (global) |
| Edit own plot | ✓ | ✗ | ✗ | ✓ |
| Select primary | ✓ | ✗ | ✗ | ✓ |
| Archive plot | ✓ | ✗ | ✗ | ✓ |
| Delete plot | ✗ | ✗ | ✗ | ✗ |
| View linked plots | ✓ | ✓ | ✓ | ✓ |

---

## Development Status

**Current Phase:** Phase 1 (Foundation and Security Skeleton) — **IN PROGRESS**

### Implementation Status by Module

| Module | Key Tasks | Status |
|--------|-----------|--------|
| **1. Core Foundation** | `KM-FOUND-001` Monorepo/DB, `KM-AUTH-001` Auth/OTP, `KM-DS-001` Design System | `NOT STARTED` (DB/migrations written, not applied) |
| **2. Subscriptions & Admin** | `KM-SUB-001` Subscription engine, `KM-ADMIN-002` Pro activation, `KM-FREE-002/003` Free quota, `KM-PRO-001` WhatsApp link, `KM-ADM-004` Owner WhatsApp config | `NOT STARTED` |
| **3. Agronomy & AI** | `KM-AI-001` KB Ingestion, `KM-FARM-001` Crop Stage, `KM-AI-002` Pro Chat, `KM-VIS-001` Vision, `KM-AIRT-001` Cost Controls | `IN PROGRESS` (Cost controls, Vision, Speech helpers done) |
| **4. Multi-Role & Security** | `KM-REL-001` Partner portals, `KM-SEC-001` RLS Audits, `KM-UAT-001` Field UAT | `NOT STARTED` |
| **5. Knowledge Management** | `KM-KB-001` Master KB Desk, `KM-KB-002` Consultant KB, `KM-KB-003` 16-Step Pipeline, `KM-KB-004` Dosage Approval | `NOT STARTED` |
| **6. Intelligent RAG** | `KM-RAG-001` Multi-Tier RAG, `KM-RAG-002` Safety Arbiter, `KM-RAG-003` Gemini Fallback, `KM-RAG-004` Telemetry, `KM-AGR-001/002` Schedules | `NOT STARTED` |
| **7. Ecosystem & Messaging** | `KM-REL-004/005` Priority/Preservation, `KM-CHT-001/002` Chat, `KM-AICHT-001/002` AI Chat View, `KM-ADM-003` Relationship Desk | `NOT STARTED` |
| **8. Multi-Plot & Calling** | `KM-PLOT-001` Multi-Plot, `KM-IVR-001/002` IVR/Primary, `KM-MED-001` Medicine Dir, `KM-SCHED-001` Schedules, `KM-GLB-001` Global Console, `KM-MED-002` Voice/Photo, `KM-WTH-002` Weather Alerts | `NOT STARTED` (Plot API done in Stage 2A) |

### What Exists in Code Today

- `backend/app/services/ai_router.py` — Central router (KB-first, Gemini free, consultant escalation)
- `backend/app/services/gemini_client.py` — Free-tier-only client (429 never triggers paid fallback)
- `backend/app/services/usage_monitor.py` — Per-user/platform quotas, rate limits, emergency switch, Marathi messages
- `backend/app/services/image_pipeline.py` — Magic-byte validation, resize, compression, SHA-256 response caching
- `mobile/src/services/nativeSpeech.ts` — Native Marathi speech wrapper (native module not linked)
- `backend/app/main.py` — Complete API shell with all route modules
- `backend/migrations/0001–0011` — Full schema as versioned SQL
- `site/` — Public marketing site (12 routes, Next.js 16)
- `web/` — Owner console (admin auth, dashboard, proxy, reauth)
- `mobile/` — Auth screens, onboarding, partner applications, plot manager (Stage 2A)

### Blocked Owner Decisions

| Decision | Description | Impact |
|----------|-------------|--------|
| **DEC-001** | Product name: "Kisan Mitra" vs "Krushi Mitra" | Resolved by new artwork: "Kisan Mitra AI" |
| **DEC-002** | Free medicine/article access scope | Blocks `KM-MED-001` |
| **DEC-003** | Delegated Admin powers | Blocks `KM-ADM-003` |
| **DEC-004** | Subscription expiry rules | Blocks `KM-SUB-001` |
| **DEC-005** | Gemini tier/terms verification | Blocks live AI calls |

---

## Getting Started

### Prerequisites

- Python 3.12+
- Node.js 20+ (for `site/`, `web/`, `mobile/`)
- PostgreSQL 16 + pgvector (for backend)
- Redis 7.2 (for backend)
- Expo CLI (`npm install -g expo-cli`)

### Backend (FastAPI)

```bash
# From repository root
cd backend

# Create virtual environment
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements-dev.txt

# Configure environment
cp ../.env.example .env
# Edit .env with your values (see Environment Variables below)

# Apply migrations (to a DISPOSABLE database first!)
# See backend/README.md for migration owner procedure

# Run tests
python -m pytest backend/tests -q

# Run API server
python -m uvicorn app.main:app --reload --port 8000
```

### Public Website (Next.js) — Port 3000

```bash
cd site
npm install
cp .env.example .env.local
# Set NEXT_PUBLIC_ADMIN_URL=http://localhost:3001
npm run dev
```

### Owner/Admin Console (Next.js) — Port 3001

```bash
cd web
npm install
cp .env.example .env.local
# Set AUTH_API_URL=http://localhost:8000
npm run dev
```

### Mobile App (React Native / Expo)

```bash
cd mobile
npm install
cp .env.example .env.local
# Set EXPO_PUBLIC_API_URL=http://localhost:8000 (HTTPS in production)
npm run typecheck
npx expo config --type public
npm start  # Scan QR with Expo Go
```

---

## Environment Variables

### Backend (`.env`)

```bash
# --- AI (backend-only; never expose to mobile) ---
GEMINI_API_KEY=                    # Free-tier key only
GEMINI_MODEL=gemini-3.8-flash      # Free-tier eligible model
AI_ENABLED=false                   # Master switch: false = all external AI off
AI_PROVIDER_PRIORITY=kb,gemini_free,consultant
AI_KB_THRESHOLD=0.78
AI_MAX_REQUESTS_PER_DAY=5000
AI_MAX_REQUESTS_PER_USER_PER_DAY=50
AI_MAX_REQUESTS_PER_USER_PER_MINUTE=6
AI_MAX_IMAGE_BYTES=5242880
AI_MAX_AUDIO_SECONDS=60

# --- Core ---
DATABASE_URL=                      # km_api login (general API)
AUTH_DATABASE_URL=                 # km_auth login (auth only, same DB)
REDIS_URL=
JWT_PRIVATE_KEY_PEM=               # RS256 2048-bit PEM
JWT_PUBLIC_KEYS_JSON=              # kid-indexed public key ring
JWT_ACTIVE_KID=                    # Active key ID
OTP_PEPPER=                        # OTP HMAC secret
PASSWORD_RATE_PEPPER=              # ≥32 bytes, scrypt pepper
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=

# --- Telephony / Messaging (paid; require owner approval) ---
EXOTEL_API_KEY=
EXOTEL_API_SECRET=
DLT_SENDER_ID=
OWNER_WHATSAPP_NUMBER=
```

### Public Website (`site/.env.local`)

```bash
NEXT_PUBLIC_ADMIN_URL=http://localhost:3001
```

### Owner Console (`web/.env.local`)

```bash
AUTH_API_URL=http://localhost:8000  # HTTPS in production
```

### Mobile App (`mobile/.env.local`)

```bash
EXPO_PUBLIC_API_URL=http://localhost:8000  # HTTPS in production
```

**Security Rule:** Never commit `.env` files. Never ship backend secrets to mobile or web bundles.

---

## Database Migrations

```bash
# From repository root
cd backend

# 1. Create a DISPOSABLE PostgreSQL 16 database with pgvector
# 2. Create migration owner role with CREATEROLE
# 3. Apply migrations in order (0001 → 0011)
for f in migrations/*_up.sql; do
  psql "$MIGRATION_OWNER_URL" -f "$f"
done

# 4. Verify RLS policies and function ownership
# 5. Create runtime logins: km_api, km_auth (no CREATEROLE)
# 6. Grant each exactly one service role (no inheritance between them)
# 7. Set DATABASE_URL (km_api) and AUTH_DATABASE_URL (km_auth) in .env
```

**Critical:** Migration 0011 creates `km_auth` as `NOLOGIN`, keeps SECURITY DEFINER functions owned by migration owner, revokes credential/OTP/session EXECUTE from `km_api` and PUBLIC, grants to `km_auth`. Rollback fails closed. No production migration authorized without owner approval.

---

## Testing

```bash
# Backend tests (154 passing, 10 skipped = guarded PostgreSQL)
cd backend
python -m pytest tests -q

# With PostgreSQL integration (requires running PG at port 55432)
python -m pytest tests -q --run-postgres

# Mobile typecheck
cd mobile
npm run typecheck

# Web typecheck & build
cd web
npm run typecheck
npm run build

# Site typecheck & build
cd site
npm run typecheck
npm run build
```

---

## Deployment

| Component | Status | Notes |
|-----------|--------|-------|
| **Backend** | Not deployed | Requires PostgreSQL 16 + pgvector, Redis, Supabase, migration owner approval |
| **Public Website** | Not deployed | Static export possible; `site/` is independent |
| **Owner Console** | Not deployed | Requires `AUTH_API_URL` (HTTPS), secure cookie config |
| **Mobile App** | Not built | Expo EAS build pending; npm registry access required |

**Verified:** None deployed to production. All deployment steps are planned.

---

## Contributing

1. **Read the documentation** in `docs/` — especially `AGENTS.md`, `DEVELOPMENT_ROADMAP.md`, `PROJECT_ARCHITECTURE.md`
2. **Follow the roadmap** — tasks must complete in dependency order (`Depends On` column)
3. **Definition of Done** — Implementation + Testing + Verification + Documentation
4. **No dates or deadlines** — progress reported by task ID and status only
5. **Security first** — no secrets in client bundles, RLS deny-by-default, fail-closed config
6. **Free-tier AI only** — `AI_ENABLED=false` by default; paid APIs require explicit owner approval
7. **Database migrations** require owner approval before execution
8. **Run tests** before committing: `python -m pytest backend/tests -q`
9. **Type-check frontends**: `npm run typecheck` in `site/`, `web/`, `mobile/`

---

## Documentation

| Document | Covers |
|----------|--------|
| [Product Requirements](docs/product-documentation/01_PRD_KISAN_MITRA.md) | Users, features, business rules |
| [Technical Architecture](docs/product-documentation/02_TECHNICAL_ARCHITECTURE_KISAN_MITRA.md) | System design, 48-table schema, API, ADRs |
| [Security and Access](docs/product-documentation/03_SECURITY_AND_ACCESS_KISAN_MITRA.md) | Roles, RLS, entitlements |
| [Frontend Specification](docs/product-documentation/04_FRONTEND_SPECIFICATION_KISAN_MITRA.md) | Screens, navigation, design tokens |
| [Feature Tickets](docs/product-documentation/05_FEATURE_TICKET_LIST_KISAN_MITRA.md) | Engineering tickets, acceptance criteria |
| [Documentation Review](docs/product-documentation/KISAN_MITRA_DOCUMENTATION_FINAL_REVIEW.md) | Full documentation audit |
| [Development Roadmap](docs/DEVELOPMENT_ROADMAP.md) | Modules, dependencies, verification |
| [Implementation Audit](docs/IMPLEMENTATION_AUDIT.md) | Code-verified status, gaps, decisions |
| [Phased Implementation Roadmap](docs/PHASED_IMPLEMENTATION_ROADMAP.md) | Prioritized step-by-step build |
| [Task Completion Log](docs/TASK_COMPLETION_LOG.md) | Completed, in-progress, pending, blocked |
| [Project Architecture](docs/PROJECT_ARCHITECTURE.md) | Implemented vs planned components |
| [Project Status](docs/PROJECT_STATUS.md) | Phase-wise completion |
| [Known Issues](docs/KNOWN_ISSUES.md) | Security, verification, AI, Git, branding |
| [Decision Log](docs/DECISION_LOG.md) | Owner decisions, superseded requirements |
| [AI Handover](docs/AI_HANDOVER.md) | Checkpoint for next AI session |
| [Branding Status](docs/BRANDING_STATUS.md) | Branding concerns register |
| [AI Cost Optimization](docs/AI_COST_OPTIMIZATION_REPORT.md) | Free-tier AI architecture |
| [AI Provider Evaluation](docs/AI_PROVIDER_EVALUATION.md) | FreeLLMAPI evaluation, provider matrix |
| [System Design Standards](docs/SYSTEM_DESIGN_STANDARDS.md) | TRACEN, rate limiting, caching, circuit breakers |
| [Integration Roadmap](docs/INTEGRATION_ROADMAP.md) | External integrations plan |
| [Engineering Quality Scorecard](docs/ENGINEERING_QUALITY_SCORECARD.md) | 9.9/10 measurable framework |
| [Quality Gates](docs/QUALITY_GATES.md) | Verification gates per stage |

---

## Brand

Kisan Mitra logos, app icons, favicons, and print files live in [`brand/`](brand/). FORGE endorsement logos are in [`brand/forge/`](brand/forge/). Usage rules are in [`brand/BRAND.md`](brand/BRAND.md).

| | Name | Hex | Role |
| :---: | :--- | :--- | :--- |
| ![deep-forest](docs/assets/swatches/deep-forest.svg) | Deep Forest | `#174C38` | Primary (~75–80%) |
| ![agricultural-green](docs/assets/swatches/agricultural-green.svg) | Agricultural Green | `#34785A` | Secondary |
| ![harvest-gold](docs/assets/swatches/harvest-gold.svg) | Harvest Gold | `#C5A451` | Accent (<5%) |
| ![warm-ivory](docs/assets/swatches/warm-ivory.svg) | Warm Ivory | `#F7F7F2` | Background |
| ![deep-charcoal](docs/assets/swatches/deep-charcoal.svg) | Deep Charcoal | `#202923` | Text, dark surfaces |

**Typeface:** Inter

**Note:** Frontend specification (`docs/product-documentation/04_FRONTEND_SPECIFICATION_KISAN_MITRA.md` §1.1) defines a conflicting palette (`#1B5E20`, `#F57F17`). Reconciliation pending (CONC-BRAND-002).

---

## License

Proprietary and confidential. All rights reserved.

---

<div align="center">

<sub>A PRODUCT OF</sub>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/forge/FORGE-horizontal-paper-on-ink.svg">
  <img alt="FORGE" src="brand/forge/FORGE-horizontal.svg" width="84">
</picture>

</div>