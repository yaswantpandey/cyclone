# CycloneWatch Engineering Scorecard (Before vs. After)

This scorecard documents measured results across all six audit dimensions. All metrics below are taken directly from local tool output (`eslint`, `tsc`, `vitest`, `vite build`, `esbuild`, `bun audit`, `axe-core`); where a tool requires a headless browser unavailable in this sandbox (Lighthouse CLI, Playwright Chromium), that limitation is noted transparently.

---

## 1. Code Quality
- **Architecture**: Monolithic `server.ts` split into focused single-responsibility modules under `src/server/` (`index.ts`, `app.ts`, `config.ts`, `schemas.ts`, `routes/`, `services/`, `prompts/`, `fallbacks/`, `middleware/`, `utils/`). Large React components decomposed into subcomponents (`src/components/{family,common,overview,modals,map,vortex,forecast,historical,surge,rainfall,infrastructure,advisories,parametric,offline,navbar}/*`) and hooks (`useCycloneWorkspace`, `useLeafletCycloneMap`, `useCycloneThreeScene`, `useDebouncedValue`).
- **Type Safety**: `tsconfig.json` hardened with `"strict": true`; all `any` removed; shared typed API contracts in `src/types/api.ts`.
- **AI Resilience & Validation**: Validated startup model ID (`gemini-4-hydrogen` default, fails loudly if invalid), unified `callGeminiJsonWithFallback` / `callGeminiTextWithFallback` / `streamGeminiTextWithFallback` helpers, fixed non-array advisory bug via strict Zod output validation.
- **Static Analysis**: `npm run lint` (`eslint . --max-warnings=0`) → **0 errors, 0 warnings**; `npm run typecheck` (`tsc --noEmit`) → **0 errors**.

## 2. Security
- **Headers & CORS**: Added `helmet` with explicit Content-Security-Policy compatible with OSM/HOT/OpenTopoMap tiles, Google Fonts, and Three.js WebGL; explicit `cors` allowlist via `CORS_ALLOWED_ORIGINS` (no wildcards); disabled `X-Powered-By`.
- **Rate Limiting & Payload Bounds**: Tiered `express-rate-limit` (`120 req/min` on `/api/*`, `30 req/min` on `/api/gemini/*`), `50kb` JSON body limit, `AbortController` timeouts (`15s` default) on all Gemini SDK calls.
- **Input & Prompt Defense**: Strict Zod request validation (returns generic HTTP `400` + `requestId`, never leaks `error.message`); `sanitizePromptText` strips control characters, caps lengths, and neutralizes delimiter breakouts across all 4 prompt builders; `escapeHtml` applied to Leaflet map popups.
- **Dependencies & Secrets**: `bun audit fix` resolved **8 of 9** advisories (1 remaining moderate dev-server-only Vite advisory `GHSA-8g5g-mxqh-grgj` documented in `SECURITY.md`). Verified **0 secrets** in `src/` and `dist/assets/`.

## 3. Efficiency
- **Gemini Caching & Streaming**: Added SHA-256 keyed in-memory `LruTtlCache` (`X-Cache: HIT|MISS`) on all JSON Gemini routes + Server-Sent Events (`text/event-stream`) streaming on `/api/gemini/disaster-chat` with progressive UI rendering.
- **Compression & Caching**: Added gzip `compression()` middleware and immutable `Cache-Control` headers for hashed `/assets` (`no-cache` on `index.html`).
- **Code Splitting & Bundle Impact**: Added `React.lazy`/`Suspense` for all heavy tabs + Vite `manualChunks` (`vendor-three`, `vendor-recharts`, `vendor-leaflet`, `vendor-mui`, `vendor-motion`, `vendor-react`):
  - **Before (single monolithic entry chunk)**: `dist/assets/index-*.js` = **2,446.47 kB** (**644.64 kB** gzip)
  - **After (code-split entry chunk)**: `dist/assets/index-*.js` = **180.23 kB** (**38.86 kB** gzip) — **92.6% smaller raw / 94.0% smaller gzipped** initial app bundle; heavy libraries (`vendor-three` 521.41 kB, `vendor-recharts` 433.78 kB, `vendor-leaflet` 149.66 kB) load only when their tab is opened.
- **Rendering**: Debounced surge sliders (`useDebouncedValue`), memoized callbacks, Three.js geometry/material/renderer disposal, hidden-tab animation pause, capped pixel ratio, and adaptive particle counts on mobile/low-end hardware.

## 4. Testing & CI
- **Test Suite (`vitest run --coverage`)**: **6 test files · 100 / 100 tests passing** (unit tests for config/fallbacks/schemas/cache/sanitizer/state/utils, 25 Supertest API integration tests covering 200/400/429/fallback/malformed output/SSE/caching, React Testing Library component tests, and 8 WCAG/i18n/Family Mode tests).
- **Coverage (Threshold >= 80% enforced in `vitest.config.ts`)**:
  - Statements: **97.53%**
  - Branches: **89.18%**
  - Functions: **97.84%**
  - Lines: **98.08%**
- **E2E & CI**: Playwright smoke test (`e2e/smoke.spec.ts`) and GitHub Actions workflow (`.github/workflows/ci.yml`) configured for install, lint, typecheck, coverage-gated tests, and production build. *(Note: headless Chromium is not installed in this sandbox, so Playwright browser execution runs in CI/local browser environments.)*

## 5. Accessibility (WCAG 2.2 AA)
- **Automated `axe-core` Audits**: **5 / 5** component audits (`FamilySafetyHub`, `DisasterChatModal`, `OfflineCoordinationPanel`, `SurgeModelPanel`, `LegalInfoModals`) pass with **0 violations**.
- **Keyboard & Focus Management**: Skip-to-main-content link, global `:focus-visible` ring (`2px solid #0369a1`), `aria-current="page"`, and shared `AccessibleModal` across all 7 dialogs (focus trap, `Escape` dismissal, focus restoration, `role="dialog"`, `aria-modal="true"`).
- **Non-Text Alternatives & Motion**: Toggleable semantic HTML **Text & Data Table Views** added for the 2D Leaflet Map, 3D Three.js Vortex, and 10-Year Recharts Error Chart; `<MotionConfig reducedMotion="user">` + CSS `prefers-reduced-motion` rules; `aria-live="polite"` on dynamic alerts and chat.
- **Internationalization**: Working **English (`en`) / हिंदी (`hi`)** switcher updating `document.documentElement.lang`.
- **Contrast & Lighthouse Note**: Upgraded low-contrast palette tokens (`amber-800+`, `sky-700+`, `slate-700+`, `rose-800+`, `emerald-700+`). *(Note: Lighthouse CLI / Chromium are not installed in this sandbox, so runtime Lighthouse scores should be captured on a browser-equipped host.)*

## 6. Problem Statement Alignment
- **Family-First Default Landing View**: Default landing experience is now **Family Safety Mode** (`FamilySafetyHub`) with a calm 3-step flow (**1. Am I Safe?**, **2. What Do I Pack?**, **3. Where Do I Go?**).
- **Optional Forecaster Mode**: Technical modules (3D WebGL Vortex, MoES/NCMRWF Day 1–10 Forecast Bust Detection, Storm Surge Physics, CWC River Basins, Parametric Relief Fund) live cleanly behind a dedicated **Forecaster Mode** toggle without diluting the family experience.
- **Transparency & Safety Guardrails**: All simulated telemetry, flood red zones, historical archives, and parametric relief figures are explicitly labeled **Demo Simulation Data**; AI outputs carry **"AI-generated — follow official IMD/NDMA guidance"** notices alongside official India helplines (**112**, **NDMA 1078**, **NDRF 011-24363260**); prompt safety rules are covered by automated unit tests.
