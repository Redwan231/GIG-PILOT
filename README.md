# GigPilot 🚀

**An AI co-pilot for freelancers — discover the right gigs, score your fit, and draft winning proposals in your own voice.**

> **Aethermind 2026 · National Innovation Challenge** — *AI & Software for Social Good with a Sustainable Business Model*

[![Status](https://img.shields.io/badge/Round%201-Frontend%20Mockup%20(Live)-brightgreen)]()
[![Next.js](https://img.shields.io/badge/Next.js-14-black)]()
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

🔗 **Live demo:** `<ADD-YOUR-VERCEL-URL-HERE>` · 💻 **Repo:** https://github.com/Redwan231/GIG-PILOT

---

## 📍 Status

| Phase | Deliverable | Status |
|-------|-------------|--------|
| **Round 1** | Deployed **frontend mockup** (static UI + demo data) | ✅ Done — live |
| **Round 3 (Dec 11–20)** | Real backend, database & AI | 🔜 Planned |
| **Round 4 (Dec 21)** | Demo Day working product | 🔜 Upcoming |

This repo currently contains **only the frontend** — no backend, DB, or AI code. All data is local mock data ([`lib/api.ts`](lib/api.ts)). The full product is built fresh during the Dec 11–20 window.

## 🎯 Problem

- **Noisy discovery** — good remote jobs are scattered across many platforms.
- **No sense of fit** — freelancers waste applications on gigs they can't win.
- **Proposals are hard** — personalized English cover letters are slow and draining.

Bangladesh has one of the world's largest freelancer populations — this directly affects their income.

## 💡 Solution

**Discover** jobs in one feed → **Score** fit (0–100, explainable) → **Draft** a proposal in your voice → **Learn** from won/lost outcomes. Human always reviews & sends — never auto-apply.

## 💰 Business model

Freemium: free tier (daily scoring + limited drafts) → **Pro** subscription (more drafts, priority scoring, analytics). AI cost is capped by a credit system, keeping unit economics positive at scale.

---

## 🏗️ Architecture (detailed)

### Design principles

- **Decoupled frontend.** The UI talks to the backend only through one API client. Today that client returns mock data; in Round 3 it points at the real API — **zero UI rewrites**.
- **Reactive, explainable AI.** Jobs are pre-filtered by vector similarity *before* any LLM call, so scoring is cheap and every score comes with a reason — not a black box.
- **Human-in-the-loop.** GigPilot drafts; the user edits and submits.
- **Cost & safety by default.** AI calls are cached and metered (credit spent only on success); all external job text is treated as untrusted and sanitized.

### System overview (planned full product)

```
┌─────────────────────────────────────────────────────────────────────┐
│  CLIENT (Vercel)                                                      │
│  Next.js App Router · React · TanStack Query                         │
│  Landing · Job Feed · Job Detail · Proposals · Dashboard · Settings  │
└───────────────┬─────────────────────────────────────────────────────┘
                │  HTTPS · REST · JWT (access + refresh)
                ▼
┌─────────────────────────────────────────────────────────────────────┐
│  API LAYER — FastAPI                                                  │
│  Auth · Jobs · Scoring · Drafting · Proposals · Credits · Analytics  │
└───┬───────────────┬────────────────────┬────────────────────────────┘
    │               │                    │
    ▼               ▼                    ▼
┌────────┐   ┌──────────────┐   ┌──────────────────────────────────┐
│  DATA  │   │  WORKERS     │   │  AI LAYER                         │
│ Postgres│  │ Redis+Celery │   │ Embeddings → vector match        │
│ +pgvector│ │ scheduled    │   │ LLM → scoring + drafting         │
│  Redis  │  │ ingest+score │   │ Guardrails → injection/PII clean │
└────────┘   └──────┬───────┘   └──────────────────────────────────┘
                    │  fetch & normalize
                    ▼
        RemoteOK · Remotive · Himalayas · WeWorkRemotely
```

### Layers

- **Client** — Next.js (App Router) on Vercel. Server-renders static shells; data fetched client-side via TanStack Query. No secrets.
- **API** — FastAPI service exposing REST endpoints; validates all input, enforces JWT auth, and filters every query by the authenticated user.
- **Workers** — Celery + Redis run scheduled job ingestion and background scoring so the request path stays fast.
- **Data** — PostgreSQL for relational data; **pgvector** for skill/job embeddings and similarity search; Redis for cache + task broker.
- **AI** — an embedding model (semantic matching) and an LLM (scoring + drafting), wrapped in guardrails for untrusted text.

### Data flow A — discovery & scoring (background)

```
Scheduler ─▶ Adapters fetch jobs ─▶ normalize + upsert (Postgres)
         ─▶ embed job text (pgvector)
         ─▶ pre-filter candidates by vector similarity to user profile
         ─▶ LLM scores top candidates (skills · seniority · rate · freshness)
         ─▶ cache score + reasoning ─▶ feed reads via API
```

### Data flow B — proposal drafting (on demand)

```
User clicks "Generate" ─▶ API checks credits ─▶ build prompt
   (job + user profile + retrieved writing samples)
   ─▶ guardrails sanitize job text ─▶ LLM drafts proposal
   ─▶ deduct 1 credit (only on success) + log usage
   ─▶ return draft ─▶ user edits/saves ─▶ logs outcome ─▶ analytics update
```

### Required components

| # | Component | Layer | Responsibility | Technology | Status |
|---|-----------|-------|----------------|------------|--------|
| 1 | Web App | Client | Routing, screens, UX | Next.js 14, React 18, TS | ✅ Done |
| 2 | UI Library | Client | Buttons, forms, modals, charts, states | Tailwind, Recharts, lucide | ✅ Done |
| 3 | API Client | Client | Single gateway to backend (mock now) | fetch wrapper (`lib/api.ts`) | ✅ Done (mock) |
| 4 | Auth Context | Client | Session/user state in UI | React context (`lib/auth.tsx`) | ✅ Done (mock) |
| 5 | API Gateway | API | REST endpoints, validation, JWT | FastAPI, Pydantic | 🔜 Planned |
| 6 | Auth Service | API | Signup/login/refresh, hashing | FastAPI, JWT, bcrypt | 🔜 Planned |
| 7 | Job Ingestion | Workers | Fetch + normalize + upsert jobs | Celery, Redis, adapters | 🔜 Planned |
| 8 | Source Adapters | Workers | RemoteOK/Remotive/Himalayas/WWR | HTTP clients | 🔜 Planned |
| 9 | Scoring Service | AI/API | 4-dimension fit score + reasoning | Embeddings + LLM | 🔜 Planned |
| 10 | Drafting Service | AI/API | Proposal grounded on user voice | LLM + retrieval | 🔜 Planned |
| 11 | Guardrails | AI | Prompt-injection / PII sanitization | Validation layer | 🔜 Planned |
| 12 | Credits/Quota | API | Metering, plan limits | FastAPI + DB | 🔜 Planned |
| 13 | Analytics | API | Win rate, trends, recalibration | SQL aggregation | 🔜 Planned |
| 14 | Relational DB | Data | Users, jobs, proposals, usage | PostgreSQL | 🔜 Planned |
| 15 | Vector Store | Data | Skill/job embeddings + search | pgvector | 🔜 Planned |
| 16 | Cache/Broker | Data | Cache + Celery task queue | Redis | 🔜 Planned |
| 17 | Scheduler | Infra | Periodic ingest/score jobs | Celery beat / cron | 🔜 Planned |
| 18 | Frontend Hosting | Infra | Build & serve the web app | Vercel | ✅ Done |

---

## 🖥️ In the mockup now

Landing · Job feed (filter/sort) · Job detail (fit-score breakdown + mock draft) · Proposals (outcome tracking) · Dashboard (charts) · Settings · mocked Login/Signup. Responsive, dark-themed, accessible.

## 🛣️ Build roadmap (Dec 11–20)

Auth → job ingestion → fit-scoring → drafting → credits → analytics → guardrails/evals → deploy backend. (Maps to components 5–17 above.)

## 🧩 Tech stack

**Frontend:** Next.js 14 · React 18 · TypeScript · Tailwind · TanStack Query · RHF+Zod · Recharts.
**Backend (planned):** Python · FastAPI · PostgreSQL + pgvector · Redis + Celery · LLM + embeddings.

## 🚀 Run & deploy

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

Standard Next.js at repo root → Vercel auto-detects it (no env vars). Push to `main` = auto-deploy.

## 🎓 Competition · 🤖 AI disclosure · 📄 License

- **Category / SDG:** _fill in — e.g. Edtech · SDG 8.3 (decent work) / 4.4 (job-ready skills)._
- **Team:** _add names here._
- AI coding tools assisted this mockup; libraries listed in [`package.json`](package.json). The deployed mockup calls **no external AI API**. (Rulebook §7.2)
- Licensed under [MIT](LICENSE). (Rulebook §7.1)
