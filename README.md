# CycloneWatch — Community Cyclone Safety & Weather Forecasting Lab

CycloneWatch is a dual-mode disaster preparedness and meteorological learning platform built with **React 19, TypeScript (strict), Vite 6, Express, Three.js, Leaflet, Recharts, Tailwind CSS v4, and `@google/genai`**.

---

## 1. Problem Statement & Target Audience

Coastal families and students often struggle to turn dense meteorological bulletins into calm, actionable steps ("Am I safe? What do I pack? Where do I go?"), while weather researchers and emergency coordinators need intuitive tools to study storm surge physics, river flood zones, and medium-range NWP forecast uncertainty.

CycloneWatch serves both audiences without overwhelming families:

- **Family Safety Mode (Default Landing View)**: A calm, bilingual (**English / हिंदी**) 3-step emergency flow (**1. Am I Safe?**, **2. What Do I Pack?**, **3. Where Do I Go?**) with prominent **India Emergency Helplines (112, NDMA 1078, NDRF 011-24363260)**, an offline-ready Go-Bag checklist, a 2D Flood Map (with accessible text/table view), and an AI Storm Safety Guide.
- **Forecaster Mode (Optional Switch)**: Unlocks technical simulation and research modules including the **3D Three.js Rankine Vortex Simulator**, **MoES / NCMRWF Day 1–10 Forecast Bust Detection & 10-Year Historical Error Trends**, **Storm Surge Physics**, **Rain & Simulated River Flood Red Zones**, **City Infrastructure Hardening**, and a **Parametric Relief Fund Demo**.

> **Important Data & Safety Notice**: All storm tracks, CWC river levels, flood red zones, historical archives, and parametric relief figures ($15M demo pool) are **curated Demo Simulation Data** built for preparedness education and prototyping. AI-generated advice is explicitly labeled **"AI-generated — follow official IMD/NDMA guidance."** Never rely on simulated data in a live emergency.

---

## 2. Architecture Overview

```text
┌───────────────────────────────────────────────────────────────────────────┐
│  React 19 + TypeScript SPA (Vite 6 code-split chunks, WCAG 2.2 AA, i18n)  │
│  • Family Mode (Default): 3-Step Safety Hub, 2D Map + Table, Go-Bag, Chat │
│  • Forecaster Mode (Opt): 3D WebGL Vortex, NCMRWF Bust Detect, Surge/Rain │
└───────────────────────────────────┬───────────────────────────────────────┘
                                    │ HTTPS / JSON & SSE Stream (/api/*)
┌───────────────────────────────────▼───────────────────────────────────────┐
│  Express API Server (src/server/)                                         │
│  • Security: Helmet CSP, explicit CORS allowlist, 50kb limit, rate limits │
│  • Validation: Strict Zod input & output schemas + prompt-injection guard │
│  • Efficiency: SHA-256 LRU+TTL cache (X-Cache), gzip, SSE chat streaming  │
│  • Resilience: AbortController timeouts + deterministic safety fallbacks  │
│  • AI Model: Server-side @google/genai (validated model ID at startup)    │
└───────────────────────────────────────────────────────────────────────────┘
```

### Server Module Layout (`src/server/`)
- `config.ts` — Env-overridable port, model ID validation (fails loudly on invalid model), timeouts, CORS allowlist, rate limits, and cache settings.
- `middleware/security.ts` — Helmet (CSP configured for OSM/HOT/OpenTopoMap tiles, Google Fonts, and WebGL), explicit CORS allowlist, and tiered `express-rate-limit` limiters.
- `middleware/errorHandler.ts` — Structured error handler attaching `requestId` without leaking `error.message` or stack traces.
- `schemas.ts` — Strict Zod schemas for all request payloads and structured AI outputs.
- `utils/sanitize.ts` — Strips control characters, caps lengths, and neutralizes prompt-injection markers before wrapping user data in XML delimiters.
- `services/cache.ts` — In-memory LRU + TTL cache keyed by SHA-256 hash of canonical validated payloads.
- `services/gemini.ts` — Unified `callGeminiJsonWithFallback`, `callGeminiTextWithFallback`, and `streamGeminiTextWithFallback` with `AbortController` timeouts.
- `prompts/` & `fallbacks/` — Isolated prompt builders with explicit safety guardrails and deterministic offline fallbacks.

---

## 3. Quick Start & Environment Variables

```bash
npm install
cp .env.example .env
# Add GEMINI_API_KEY in .env (server-side only; app runs with safe fallbacks if omitted)
npm run dev
```

| Variable | Default | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | _(optional)_ | Server-side Gemini API key (never exposed to browser bundle). |
| `GEMINI_MODEL` | `gemini-4-hydrogen` | Validated Gemini model ID (validated loudly on startup). |
| `PORT` | `3000` | Express server listen port. |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3000,http://127.0.0.1:3000` | Comma-separated CORS allowlist (no wildcards). |
| `API_RATE_LIMIT_MAX` | `120` | General `/api/*` requests per rate-limit window. |
| `RATE_LIMIT_WINDOW_MS` | `60000` | Rate-limit window duration in milliseconds. |
| `RATE_LIMIT_MAX_REQUESTS` | `30` | Strict `/api/gemini/*` requests per window. |
| `GEMINI_TIMEOUT_MS` | `15000` | `AbortController` timeout per Gemini call. |
| `CACHE_TTL_MS` | `300000` | In-memory LRU response cache TTL (5 minutes). |
| `CACHE_MAX_ENTRIES` | `200` | Maximum cached Gemini JSON responses. |

---

## 4. API Reference

| Endpoint | Method | Notes |
| --- | --- | --- |
| `/api/health` | `GET` | Service status, active model ID, and configuration flag. |
| `/api/gemini/vulnerability-analysis` | `POST` | Zod-validated cyclone/surge/rain payload → structured lifeline risk JSON (`X-Cache: HIT\|MISS`). |
| `/api/gemini/generate-advisories` | `POST` | Returns validated array of role-based civil-defense & family advisories (`X-Cache: HIT\|MISS`). |
| `/api/gemini/disaster-chat` | `POST` | Family storm Q&A supporting SSE streaming (`Accept: text/event-stream` or `?stream=true`) and JSON fallback. |
| `/api/gemini/forecast-bust-detection` | `POST` | MoES / NCMRWF Day 1–10 NWP forecast confidence & bust diagnostic (`X-Cache: HIT\|MISS`). |

All endpoints return HTTP `400` with a generic error + `requestId` on invalid input and HTTP `429` when rate limits are exceeded.

---

## 5. Scripts, Testing & CI

```bash
npm run lint           # ESLint (--max-warnings=0)
npm run typecheck      # TypeScript strict mode (tsc --noEmit)
npm run format:check   # Prettier check
npm run test:coverage  # Vitest unit, API (Supertest), RTL, & axe-core tests (>=80% server coverage)
npm run test:e2e       # Playwright E2E smoke test (requires Chromium installed)
npm run build          # Production Vite code-split build + esbuild server bundle
```

GitHub Actions CI (`.github/workflows/ci.yml`) runs lint, typecheck, coverage-gated tests, and production build on every push and pull request.

---

## 6. Accessibility Statement (WCAG 2.2 AA)

CycloneWatch is engineered to meet **WCAG 2.2 Level AA**:
- Semantic landmarks (`<header>`, `<nav>`, `<main id="main-content">`, `<footer>`), single `<h1>` per view, and a keyboard **Skip to main content** link.
- Global visible `:focus-visible` outlines (`2px solid #0369a1`) and high-contrast color tokens (`slate-700+`, `sky-700+`, `amber-800+`, `emerald-700+`, `rose-800+`).
- All 7 modal dialogs share `AccessibleModal` with `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, Tab focus trapping, `Escape` dismissal, and focus restoration.
- Non-text visualizations (**2D Leaflet Map**, **3D Three.js Vortex**, and **10-Year Recharts Error Chart**) include ARIA descriptions, keyboard controls, and toggleable **Text & Data Table Views**.
- Honors `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">` and CSS fallbacks.
- Bilingual **English / हिंदी** switcher updating `<html lang>` dynamically.
- Automated `axe-core` checks pass with **0 violations** in Vitest.

---

## 7. Security & Limitations

- See [`SECURITY.md`](./SECURITY.md) for Helmet CSP, CORS allowlist, prompt-injection defense, dependency audit findings, and reporting guidelines.
- See [`SCORECARD.md`](./SCORECARD.md) for measured before/after metrics across Code Quality, Security, Efficiency, Testing, Accessibility, and Problem Statement Alignment.
- **Limitations**: Telemetry feeds (IMD tracks, CWC river gauges, parametric payouts) are curated demo datasets rather than live government telemetry APIs; headless Lighthouse/Playwright browser runs require a Chromium-equipped runner (configured in GitHub Actions CI).
