/**
 * MOCK API — frontend-only Round 1 static mockup.
 *
 * This file replaces the real backend client. There is NO network, NO database,
 * and NO AI call here — every response is local seed data served from memory so
 * the UI can be demoed and deployed as a pure static frontend (Vercel/Netlify).
 *
 * The public surface (api.get/post/patch/delete, ApiError) is identical to the
 * real client, so the page components did not need to change.
 */

export class ApiError extends Error {
  constructor(public status: number, message: string, public data?: unknown) {
    super(message);
    this.name = "ApiError";
  }
}

let accessToken: string | null = "demo-token";
export function setAccessToken(token: string | null) {
  accessToken = token;
}
export function getAccessToken() {
  return accessToken;
}

/* ──────────────────────────  Seed data  ────────────────────────── */

const hoursAgo = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString();
const daysAgo = (d: number) => new Date(Date.now() - d * 86_400_000).toISOString();

interface MockJob {
  id: string;
  title: string;
  platform: string;
  snippet: string;
  description: string;
  source_url: string;
  budget_min?: number;
  budget_max?: number;
  budget_type?: string;
  skills: string[];
  posted_at: string;
  score?: number;
  score_dimensions?: { skills: number; seniority: number; rate: number; freshness: number };
}

const jobs: MockJob[] = [
  {
    id: "job-1",
    title: "Senior React Developer for SaaS Dashboard",
    platform: "remoteok",
    snippet: "Build a data-heavy analytics dashboard with React, TypeScript, and Recharts. Long-term contract.",
    description:
      "We're a fast-growing SaaS startup looking for a senior React developer to own our analytics dashboard.\n\nResponsibilities:\n• Build reusable, accessible components in React + TypeScript\n• Integrate charting (Recharts / D3) for real-time metrics\n• Collaborate with design on a polished, responsive UI\n\nRequirements:\n• 4+ years React, strong TypeScript\n• Experience with TanStack Query and design systems\n• Available 30+ hrs/week",
    source_url: "https://remoteok.com/remote-jobs/example-1",
    budget_min: 45,
    budget_max: 70,
    budget_type: "hourly",
    skills: ["React", "TypeScript", "Recharts", "TanStack Query", "Tailwind"],
    posted_at: hoursAgo(2),
    score: 88,
    score_dimensions: { skills: 24, seniority: 22, rate: 21, freshness: 21 },
  },
  {
    id: "job-2",
    title: "Next.js Landing Page + CMS Integration",
    platform: "remotive",
    snippet: "Design-forward marketing site in Next.js 14 (App Router) wired to a headless CMS. Fixed-price project.",
    description:
      "Looking for a developer to build a high-converting marketing site.\n\nScope:\n• Next.js 14 App Router, server components\n• Headless CMS integration (Sanity or Contentful)\n• SEO, performance (Lighthouse 95+), and smooth animations\n\nDeliverable: fully deployed site on Vercel with a handover doc.",
    source_url: "https://remotive.com/remote-jobs/example-2",
    budget_min: 1500,
    budget_max: 3000,
    budget_type: "fixed",
    skills: ["Next.js", "CMS", "SEO", "Vercel", "Framer Motion"],
    posted_at: hoursAgo(6),
    score: 76,
    score_dimensions: { skills: 20, seniority: 18, rate: 20, freshness: 18 },
  },
  {
    id: "job-3",
    title: "Full-Stack Engineer — AI Writing Tool (MVP)",
    platform: "himalayas",
    snippet: "Help ship the MVP of an AI copywriting product. React front end, Python API, LLM integration.",
    description:
      "Early-stage team building an AI writing assistant. You'll work across the stack to ship an MVP in 6 weeks.\n\nStack: React, FastAPI, Postgres, an LLM provider.\nYou: pragmatic, fast, comfortable with ambiguity, product sense.",
    source_url: "https://himalayas.app/jobs/example-3",
    budget_min: 50,
    budget_max: 80,
    budget_type: "hourly",
    skills: ["React", "FastAPI", "Python", "PostgreSQL", "LLM"],
    posted_at: hoursAgo(14),
  },
  {
    id: "job-4",
    title: "Shopify Theme Customization & Speed Optimization",
    platform: "weworkremotely",
    snippet: "Customize a Shopify theme, improve Core Web Vitals, and add a few Liquid sections. Short gig.",
    description:
      "We need a Shopify expert to polish our storefront, fix layout shift, and add two custom sections in Liquid. Quick turnaround.",
    source_url: "https://weworkremotely.com/remote-jobs/example-4",
    budget_min: 400,
    budget_max: 800,
    budget_type: "fixed",
    skills: ["Shopify", "Liquid", "CSS", "Performance"],
    posted_at: daysAgo(1),
  },
  {
    id: "job-5",
    title: "Design System & Component Library in React",
    platform: "remoteok",
    snippet: "Stand up a documented, accessible component library (Storybook) for a product team.",
    description:
      "You'll create a reusable, accessible React component library with tokens, Storybook docs, and tests. WCAG AA required.",
    source_url: "https://remoteok.com/remote-jobs/example-5",
    budget_min: 55,
    budget_max: 85,
    budget_type: "hourly",
    skills: ["React", "Storybook", "Accessibility", "Design Systems", "TypeScript"],
    posted_at: daysAgo(2),
    score: 71,
    score_dimensions: { skills: 21, seniority: 17, rate: 18, freshness: 15 },
  },
  {
    id: "job-6",
    title: "Frontend Dev to Polish a Dashboard UI",
    platform: "remotive",
    snippet: "Refine an existing admin dashboard: empty/loading/error states, dark mode, and micro-interactions.",
    description:
      "Our dashboard works but feels rough. Help us add proper loading/empty/error states, a dark theme, and subtle motion. React + Tailwind.",
    source_url: "https://remotive.com/remote-jobs/example-6",
    budget_min: 35,
    budget_max: 55,
    budget_type: "hourly",
    skills: ["React", "Tailwind", "UX", "Dark Mode"],
    posted_at: daysAgo(3),
  },
];

const WHY_TEXT: Record<string, string> = {
  default:
    "Strong skills match: the role's core stack (React + TypeScript) lines up closely with your profile. Seniority and rate are within your target band, and the posting is fresh, which tends to improve response rates. Consider emphasising your dashboard and charting experience in the proposal.",
};

const SAMPLE_DRAFT = `Hi there,

I read your posting carefully and this is squarely in my wheelhouse. Over the last few years I've shipped exactly this kind of data-heavy React dashboard — reusable TypeScript components, charts wired to live data, and a clean, accessible UI.

A quick plan for your project:
1. Set up the component and charting foundation (React + TypeScript + Recharts).
2. Build the core views with proper loading / empty / error states.
3. Polish responsiveness, dark mode, and micro-interactions before handover.

I keep communication tight and ship in small, reviewable steps. I'm available 30+ hrs/week and could start this week.

Would it help if I shared a short Loom walking through a similar dashboard I built? Happy to.

Best,
[Your name]`;

interface MockProposal {
  id: string;
  job_id: string;
  job_title: string;
  platform: string;
  content: string;
  status: "draft" | "used" | "won" | "lost" | "no-response";
  created_at: string;
  updated_at: string;
}

let proposals: MockProposal[] = [
  {
    id: "prop-1",
    job_id: "job-1",
    job_title: "Senior React Developer for SaaS Dashboard",
    platform: "remoteok",
    content: SAMPLE_DRAFT,
    status: "won",
    created_at: daysAgo(12),
    updated_at: daysAgo(10),
  },
  {
    id: "prop-2",
    job_id: "job-2",
    job_title: "Next.js Landing Page + CMS Integration",
    platform: "remotive",
    content: SAMPLE_DRAFT,
    status: "no-response",
    created_at: daysAgo(9),
    updated_at: daysAgo(9),
  },
  {
    id: "prop-3",
    job_id: "job-5",
    job_title: "Design System & Component Library in React",
    platform: "remoteok",
    content: SAMPLE_DRAFT,
    status: "lost",
    created_at: daysAgo(7),
    updated_at: daysAgo(5),
  },
  {
    id: "prop-4",
    job_id: "job-3",
    job_title: "Full-Stack Engineer — AI Writing Tool (MVP)",
    platform: "himalayas",
    content: SAMPLE_DRAFT,
    status: "used",
    created_at: daysAgo(2),
    updated_at: daysAgo(2),
  },
];

interface MockSample {
  id: string;
  title: string;
  created_at: string;
}
let samples: MockSample[] = [
  { id: "sample-1", title: "Dashboard project proposal (won)", created_at: daysAgo(20) },
  { id: "sample-2", title: "My intro + portfolio blurb", created_at: daysAgo(18) },
];

const stats = {
  win_rate: 0.33,
  total_proposals: 12,
  won: 4,
  lost: 3,
  no_response: 5,
  avg_score_won: 82,
  avg_score_lost: 61,
  credits_used: 7,
  credits_limit: 30,
  proposals_over_time: [
    { date: "Nov 15", count: 1 },
    { date: "Nov 20", count: 2 },
    { date: "Nov 25", count: 3 },
    { date: "Nov 30", count: 2 },
    { date: "Dec 03", count: 4 },
  ],
};

/* ──────────────────────────  Mock router  ────────────────────────── */

const DELAY = 350; // ms, so skeletons/loading states are visible in the demo
function delay<T>(value: T, ms = DELAY): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

let proposalSeq = proposals.length;
let sampleSeq = samples.length;

function stripJob(j: MockJob) {
  // list view fields
  const { description: _d, source_url: _s, score_dimensions: _sd, ...rest } = j;
  void _d;
  void _s;
  void _sd;
  return rest;
}

async function route(method: string, rawPath: string, body?: any): Promise<any> {
  const [path, qs = ""] = rawPath.split("?");
  const q = new URLSearchParams(qs);

  /* Jobs */
  if (method === "GET" && path === "/jobs") {
    let items = jobs.map(stripJob);
    const platform = q.get("platform");
    if (platform) items = items.filter((j) => j.platform === platform);
    const minScore = q.get("min_score");
    if (minScore) items = items.filter((j) => (j.score ?? -1) >= Number(minScore));
    if (q.get("sort") === "score") {
      items = [...items].sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
    }
    return delay({ items });
  }

  let m = path.match(/^\/jobs\/([^/]+)\/score\/why$/);
  if (m && method === "GET") {
    return delay({ reasoning: WHY_TEXT[m[1]] ?? WHY_TEXT.default });
  }

  m = path.match(/^\/jobs\/([^/]+)\/score$/);
  if (m && method === "POST") {
    const job = jobs.find((j) => j.id === m![1]);
    const dims = job?.score_dimensions ?? { skills: 20, seniority: 18, rate: 19, freshness: 17 };
    const score = job?.score ?? dims.skills + dims.seniority + dims.rate + dims.freshness;
    if (job) {
      job.score = score;
      job.score_dimensions = dims;
    }
    return delay({ score, dimensions: dims }, 700);
  }

  m = path.match(/^\/jobs\/([^/]+)\/draft$/);
  if (m && method === "POST") {
    return delay({ content: SAMPLE_DRAFT }, 900);
  }

  m = path.match(/^\/jobs\/([^/]+)$/);
  if (m && method === "GET") {
    const job = jobs.find((j) => j.id === m![1]);
    if (!job) throw new ApiError(404, "Job not found");
    return delay(job);
  }

  /* Proposals */
  if (path === "/proposals" && method === "GET") {
    return delay({ items: proposals.map(({ content: _c, ...rest }) => { void _c; return rest; }) });
  }
  if (path === "/proposals" && method === "POST") {
    const job = jobs.find((j) => j.id === body?.job_id);
    const p: MockProposal = {
      id: `prop-${++proposalSeq}`,
      job_id: body?.job_id ?? "job-1",
      job_title: job?.title ?? "New proposal",
      platform: job?.platform ?? "remoteok",
      content: body?.content ?? SAMPLE_DRAFT,
      status: "used",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    proposals = [p, ...proposals];
    return delay(p);
  }

  m = path.match(/^\/proposals\/([^/]+)$/);
  if (m) {
    const id = m[1];
    const p = proposals.find((x) => x.id === id);
    if (method === "GET") {
      if (!p) throw new ApiError(404, "Proposal not found");
      return delay(p);
    }
    if (method === "PATCH") {
      if (p) {
        if (body?.status) p.status = body.status;
        if (typeof body?.content === "string") p.content = body.content;
        p.updated_at = new Date().toISOString();
      }
      return delay(p ?? {});
    }
    if (method === "DELETE") {
      proposals = proposals.filter((x) => x.id !== id);
      return delay(undefined);
    }
  }

  /* Me / profile / samples / stats */
  if (path === "/me" && method === "GET") return delay(DEMO_USER);
  if (path === "/me" && method === "DELETE") return delay(undefined);
  if (path === "/me/stats" && method === "GET") return delay(stats);
  if (path === "/me/profile" && method === "PATCH") return delay({ ok: true });

  if (path === "/me/samples" && method === "GET") return delay(samples);
  if (path === "/me/samples" && method === "POST") {
    const s: MockSample = {
      id: `sample-${++sampleSeq}`,
      title: body?.title || "Writing sample",
      created_at: new Date().toISOString(),
    };
    samples = [s, ...samples];
    return delay(s);
  }
  m = path.match(/^\/me\/samples\/([^/]+)$/);
  if (m && method === "DELETE") {
    samples = samples.filter((x) => x.id !== m![1]);
    return delay(undefined);
  }

  /* Auth (all succeed instantly in the demo) */
  if (path.startsWith("/auth/")) {
    if (path === "/auth/login" || path === "/auth/signup") {
      return delay({ access_token: "demo-token", user: DEMO_USER });
    }
    return delay({ ok: true });
  }

  throw new ApiError(404, `Mock endpoint not found: ${method} ${path}`);
}

// Shared demo user (kept here so /me and auth return the same shape as lib/auth)
const DEMO_USER = {
  id: "demo-user",
  email: "demo@gigpilot.app",
  profile_complete: true,
  display_name: "Demo User",
  credits_remaining: 23,
  credits_reset_date: new Date(Date.now() + 20 * 86_400_000).toISOString(),
};

export const api = {
  get: <T>(path: string) => route("GET", path) as Promise<T>,
  post: <T>(path: string, body?: unknown) => route("POST", path, body) as Promise<T>,
  patch: <T>(path: string, body?: unknown) => route("PATCH", path, body) as Promise<T>,
  delete: <T>(path: string) => route("DELETE", path) as Promise<T>,
  refresh: async () => true,
};
