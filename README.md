# GigPilot — Round 1 Frontend Mockup

> **Aethermind 2026 — Round 1 preliminary submission.**
> This repository contains a **static, frontend-only UI prototype**. There is **no
> backend, no database, and no AI/ML code** in it. All data shown is local demo
> seed data served from memory (see [`lib/api.ts`](lib/api.ts)). The full working
> product — backend, database, and AI — will be built during the official build
> window (Dec 11–20, 2026) in a separate repository.

GigPilot is an AI co-pilot for freelancers: discover remote jobs, score your fit,
and draft proposals in your own voice. This mockup demonstrates the core user flow.

> **TODO before submitting — replace these placeholders:**
> - Category: _one of the six Aethermind categories_
> - UN SDG target: _e.g. SDG 8, Target 8.3 (decent work / entrepreneurship)_
> - Team name & members
> - Copyright holder in [`LICENSE`](LICENSE)

## What's in this build

- **Landing page** — product overview and pricing.
- **Job feed** (`/app`) — browse demo jobs, filter by platform / min score, sort.
- **Job detail** (`/app/jobs/[id]`) — fit score breakdown and a mock proposal draft.
- **Proposals** (`/app/proposals`) — track drafts and win/loss outcomes.
- **Dashboard** (`/app/dashboard`) — win-rate and analytics charts (demo data).
- **Settings** (`/app/settings`) — profile, writing samples, plan (UI only).
- **Login / Signup** screens are included as UI; they are **mocked** — any input
  "signs you in" to the demo. There is no real authentication.

## Tech stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · TanStack Query ·
React Hook Form + Zod · Recharts · lucide-react.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

Build:

```bash
npm run build
```

## Deploy to Vercel

This is a standard Next.js app at the repository root, so Vercel auto-detects it —
**no environment variables and no configuration are required.**

1. Push this repository to GitHub.
2. On [vercel.com](https://vercel.com) → **Add New… → Project** → import the repo.
3. Framework preset: **Next.js** (auto). Click **Deploy**.

## AI & third-party tools disclosure (Rulebook §7.2)

- This mockup was scaffolded from the team's earlier UI work and adapted into a
  frontend-only prototype with assistance from AI coding tools.
- Open-source libraries used are listed in [`package.json`](package.json).
- No external AI API is called by this frontend; all "scoring" and "drafting" in
  the demo returns static placeholder content.

## License

[MIT](LICENSE) — see Rulebook §7.1.
