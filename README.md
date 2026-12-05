# GigPilot 🚀

**An AI co-pilot for freelancers — discover the right gigs, score your fit, and draft winning proposals in your own voice.**

> **Aethermind 2026 · National Innovation Challenge**
> Theme: *AI and Software for Social Good with a Sustainable Business Model*

[![Status](https://img.shields.io/badge/Round%201-Frontend%20Mockup%20(Live)-brightgreen)]()
[![Next.js](https://img.shields.io/badge/Next.js-14-black)]()
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

🔗 **Live demo:** `<ADD-YOUR-VERCEL-URL-HERE>`
💻 **Repository:** https://github.com/Redwan231/GIG-PILOT

---

## 📍 Project status — what's done *now*

This repository currently holds the **Round 1 deliverable: a static, frontend-only UI
prototype**. It is fully built and **deployed on Vercel**. There is **no backend, no
database, and no AI/ML code** here yet — every number and job you see is local demo data
served from memory ([`lib/api.ts`](lib/api.ts)) so the complete user journey can be
clicked through without a server.

| Phase | What | Status |
|-------|------|--------|
| **Round 1** | Problem, business model, pitch, and a deployed **frontend mockup** | ✅ **Done — live on Vercel** |
| **Round 3 (Dec 11–20)** | Build the real product: backend, database, and AI | 🔜 Planned (see [Roadmap](#️-roadmap--what-will-be-built-dec-1120)) |
| **Round 4 (Dec 21)** | Demo Day — working product showcase | 🔜 Upcoming |

> Per competition rules, all functional backend and AI code will be written **fresh**
> during the official Dec 11–20 build window, in commits by each team member.

---

## 🎯 The problem

Bangladesh is one of the **largest sources of online freelancers in the world** — hundreds
of thousands of young people earn in USD through remote work. But most of them lose time and
income to three things:

1. **Discovery is noisy.** Good-fit remote jobs are scattered across many platforms
   (RemoteOK, Remotive, Himalayas, WeWorkRemotely…). Scrolling every site daily is slow,
   and most postings aren't a real match for a given freelancer's skills or rate.
2. **No idea where they actually stand.** Freelancers waste applications on gigs they were
   never going to win, instead of focusing on the ones they *can*.
3. **Proposals are hard — especially in English.** Writing a convincing, personalized cover
   letter for every job is draining, and generic templates get ignored by clients.

The result: wasted hours, low win rates, and lost earnings for people whose income depends
on it.

## 💡 The solution — how GigPilot works

GigPilot is one clean workspace that turns that daily grind into a focused routine:

1. **Discover** — Jobs from multiple remote platforms are aggregated into a single, filterable
   feed, so there's one place to look instead of ten.
2. **Score your fit** — Each job gets an AI **fit score (0–100)** broken into four dimensions —
   **skills, seniority, rate, and freshness** — so a freelancer instantly sees which gigs are
   worth pursuing and *why*.
3. **Draft in your voice** — With one click, GigPilot writes a tailored proposal draft that
   matches the job *and* the freelancer's own writing style (learned from samples they add).
   The human always edits and sends — GigPilot never auto-submits.
4. **Learn & improve** — Freelancers log outcomes (won / lost / no-response). A dashboard shows
   win rate and trends, and scoring recalibrates over time so the feed keeps getting smarter.

### User flow

```
Landing ─▶ Job Feed ─▶ Job Detail ─▶ Fit Score + "Why" ─▶ Generate Proposal ─▶ Edit & Copy
                                                                 │
                                        Proposals (track outcomes) ─▶ Dashboard (win-rate analytics)
```

---

## 🖥️ What's in this mockup (clickable now)

- **Landing page** — product story and pricing.
- **Job feed** (`/app`) — browse demo jobs; filter by platform & minimum score; sort by newest / best match.
- **Job detail** (`/app/jobs/[id]`) — fit-score breakdown with a "Why this score?" explanation, and a one-click proposal draft you can edit, copy, or export.
- **Proposals** (`/app/proposals`) — list of proposals with status badges and win/lost tracking.
- **Dashboard** (`/app/dashboard`) — win rate, outcome breakdown, and proposals-over-time charts (Recharts).
- **Settings** (`/app/settings`) — profile, writing samples, and plan/credits UI.
- **Login / Signup** — included as UI; **mocked** (any input "signs you in"). No real auth yet.

Everything is **responsive**, **dark-themed**, and built with **accessible** components
(focus states, semantic markup, no color-only meaning).

---

## 🏗️ Architecture

**Now (Round 1 — live):** a pure client app. No server, no secrets.

```
Browser ──▶ Next.js (App Router) on Vercel ──▶ in-memory mock data (lib/api.ts, lib/auth.tsx)
```

**Planned (Round 3 build — the real product):**

```
Browser ──▶ Next.js (Vercel)
                │  REST over HTTPS (JWT auth)
                ▼
          FastAPI (Python)
           ├─ PostgreSQL + pgvector   → users, jobs, proposals, skill/job embeddings
           ├─ Redis + Celery          → scheduled job fetching & background scoring
           ├─ Source adapters         → RemoteOK · Remotive · Himalayas · WeWorkRemotely
           └─ AI layer
                ├─ Embeddings          → semantic skill↔job matching (vector search)
                ├─ LLM                 → fit scoring + proposal drafting in user's voice
                └─ Guardrails          → prompt-injection & PII sanitization on untrusted text
```

The frontend is deliberately decoupled from the backend through a single API client, so
swapping today's mock layer for the real FastAPI endpoints during the build phase requires
**no changes to the UI components.**

---

## 🧠 How the AI will work (Round 3)

- **Fit scoring is reactive and explainable.** Instead of blindly calling an LLM on every job,
  GigPilot pre-filters candidates with vector similarity between the freelancer's skill profile
  and the job embedding, then uses an LLM to produce a transparent four-dimension score with a
  short reasoning note — not a black box.
- **Drafting is personalized, not a template.** The model is grounded on the specific job *plus*
  the freelancer's own past writing samples, so proposals sound like them.
- **It's a co-pilot, not an autopilot.** A human reviews and sends every proposal. GigPilot never
  auto-applies.
- **Cost-controlled & safe.** AI calls are cached and metered (a credit is only spent on a
  successful draft), and all external job text is treated as untrusted and sanitized before use.

> This goes beyond a "prompt wrapper": the value is in the matching, scoring logic, grounding on
> user data, and the feedback loop — not a single call to a chatbot.

---

## 💰 Business model (sustainable by design)

- **Freemium.** Free tier: daily scoring + a limited number of AI drafts/month. **Pro** tier
  (monthly subscription): higher draft limits, priority scoring, and advanced analytics.
- **Why it scales:** the cost per user is dominated by metered AI usage, which is capped by the
  credit system — so unit economics stay positive as the user base grows across Bangladesh's
  large freelancer community and, later, the wider region.

---

## 🛣️ Roadmap — what will be built (Dec 11–20)

- [ ] **Auth:** real email/password sign-up, JWT + refresh sessions, onboarding.
- [ ] **Job ingestion:** adapters for the 4 remote platforms with scheduled, idempotent fetching.
- [ ] **AI fit-scoring:** embeddings + LLM producing the four-dimension score and reasoning.
- [ ] **Proposal generation:** grounded on job + the user's writing samples.
- [ ] **Credits & quotas:** usage metering and plan limits.
- [ ] **Analytics:** real win/loss data powering the dashboard and score recalibration.
- [ ] **Safety:** prompt-injection / PII guardrails and basic evaluation suite.
- [ ] **Deploy:** backend + database live, connected to this frontend.

---

## 🧩 Tech stack

**Frontend (this repo):** Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS ·
TanStack Query · React Hook Form + Zod · Recharts · lucide-react.

**Planned backend:** Python · FastAPI · PostgreSQL + pgvector · Redis + Celery · an LLM provider
+ embedding model.

---

## 🚀 Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

Production build:

```bash
npm run build && npm run start
```

## ☁️ Deployment

This is a standard Next.js app at the repo root, so **Vercel auto-detects it — no environment
variables, no configuration.** Import the repo on [vercel.com](https://vercel.com) → **Deploy**.
Every push to `main` triggers a new deployment automatically.

---

## 🎓 Competition details

> **Team: fill in before final submission.**
> - **Category:** _(one of the six Aethermind categories — e.g. Education / Edtech)_
> - **UN SDG target:** _(e.g. SDG 8.3 — decent work & entrepreneurship, and/or SDG 4.4 — job-ready skills)_
> - **How it helps:** GigPilot raises the income and win rate of Bangladeshi online freelancers
>   by making remote work easier to find, qualify for, and apply to.

## 🤖 AI & third-party tools disclosure (Rulebook §7.2)

- This frontend mockup was adapted into a frontend-only prototype with help from AI coding tools.
- Open-source libraries used are listed in [`package.json`](package.json).
- The deployed mockup calls **no external AI API** — all "scoring" and "drafting" shown here
  return static placeholder content.

## 📄 License

[MIT](LICENSE) — open source, per Rulebook §7.1.

## 👥 Team

_Add your team name and members here._
