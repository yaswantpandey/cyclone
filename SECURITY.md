# Security Policy & Architecture — CycloneWatch

## Supported Architecture & Threat Model

CycloneWatch is a full-stack React 19 + Express + TypeScript application that proxies all Google Gemini API requests through server-side routes (`/api/gemini/*`) so that API keys never enter browser code or client bundles.

### Core Security Controls Implemented

1. **Strict Input Validation (Zod)**
   - Every `POST /api/gemini/*` endpoint validates request payloads with strict Zod schemas (`src/server/schemas.ts`) enforcing data types, finite numeric bounds (e.g., wind speed `0–450 km/h`, surge `0–50m`, lead day `1–10`), and string length limits.
   - Invalid payloads return HTTP `400` with a generic error message and a correlation `requestId` (`X-Request-Id`). Internal stack traces and `error.message` strings are never returned to clients.

2. **HTTP Hardening (`helmet`, `cors`, `express-rate-limit`, Body Limits)**
   - **`x-powered-by`** is disabled.
   - **JSON body limit**: Strict `50kb` ceiling (`JSON_BODY_LIMIT`, returning HTTP `413` on oversize requests).
   - **Explicit CORS allowlist**: Configured via `CORS_ALLOWED_ORIGINS` (plus `APP_URL` and local loopback origins). Unlisted cross-origin browser requests are rejected with HTTP `403`.
   - **Tiered Rate Limiting (`express-rate-limit`)**:
     - General `/api/*`: `120` requests / 60s window (`API_RATE_LIMIT_MAX`).
     - AI `/api/gemini/*`: Stricter `30` requests / 60s window (`GEMINI_RATE_LIMIT_MAX`), returning HTTP `429` with `Retry-After` and `requestId`.
   - **Content-Security-Policy (CSP)**:
     - `default-src 'self'`
     - `img-src 'self' data: blob: https://*.tile.openstreetmap.org https://*.tile.openstreetmap.fr https://*.tile.opentopomap.org https://tile.openstreetmap.org https://unpkg.com`
     - `style-src 'self' 'unsafe-inline' https://unpkg.com https://fonts.googleapis.com` (`'unsafe-inline'` required by Leaflet inline tile transforms and Emotion/MUI icon style injection)
     - `font-src 'self' https://fonts.gstatic.com data:`
     - `worker-src 'self' blob:` (Three.js/WebGL compatibility)
     - `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`

3. **Prompt-Injection Defense & Output Validation**
   - All user-supplied strings across all 4 Gemini endpoints pass through `sanitizePromptText()` (`src/server/utils/sanitize.ts`), which strips ASCII control characters, neutralizes XML delimiter breakout tags (e.g., `</user_question>`, `<system>`), normalizes whitespace, and enforces maximum character caps.
   - Untrusted inputs are wrapped inside explicit data tags (`<user_question>`, `<storm_context>`, `<scenario_data>`, `<synoptic_input>`) and system instructions explicitly direct the model to treat tagged content as untrusted data only.
   - Structured JSON model outputs are validated against Zod schemas (`vulnerabilityAnalysisOutputSchema`, `advisoriesOutputSchema`, `forecastBustOutputSchema`) before returning to clients; malformed or schema-mismatched outputs fall back cleanly to safe deterministic responses.
   - All Gemini API calls enforce an `AbortController` timeout (`GEMINI_TIMEOUT_MS`, default `20000ms`).

4. **DOM XSS Prevention**
   - Dynamic strings interpolated into Leaflet popup/tooltip HTML templates are escaped through `escapeHtml()` (`src/utils/htmlEscape.ts`).

5. **Secret Hygiene**
   - `GEMINI_API_KEY` is read exclusively in server-side Node code (`src/server/config.ts`).
   - Verified via static scan across `src/` and production `dist/assets/` bundles that no API keys or secrets are present in client assets.
   - Note: This workspace is not initialized as a git repository (`.git` absent), so historical commit scanning could not be performed locally; CI pipelines should enable secret scanning (e.g., GitHub Secret Scanning / gitleaks) when pushed to a remote repository.

---

## Dependency Audit Results (`bun audit`)

### Before Hardening
8 advisories (3 high, 4 moderate, 1 low):
- `body-parser@1.20.8` (high — `GHSA-27r3-jxmh-p828`)
- `qs@6.16.0` (moderate — `GHSA-6pq8-jhm2-2vcw`)
- `source-map-js@1.2.1` (high — `GHSA-68fv-2mgg-jv7q`)
- `vite@6.4.3` (1 high, 3 moderate, 1 low — `GHSA-587h-7wmj-h5pm`, `GHSA-rq7h-c2jc-7f22`, `GHSA-698v-4r3x-3vcv`, `GHSA-r825-w8mm-5pxw`, `GHSA-9jrq-w75r-8gcw`)

### After `bun audit fix`
- **Fixed (8/8 initial advisories resolved)**:
  - `body-parser`: `1.20.8` → `1.20.9`
  - `qs`: `6.16.0` → `6.16.1`
  - `source-map-js`: `1.2.1` → `1.2.2`
  - `vite`: `6.4.3` → `6.4.4`
- **Remaining (1 moderate, dev-server only)**:
  - `vite@6.4.4` — `GHSA-8g5g-mxqh-grgj` (`server.fs.deny` query bypass in Vite dev middleware).
  - **Risk assessment & mitigation**: Affects only the local Vite development server (`NODE_ENV !== "production"`). In production (`NODE_ENV=production`), Vite middleware is not loaded and Express serves only static assets from `dist/`. Upgrading across major Vite versions (`vite@7+`) is tracked for a future dependency upgrade cycle once `@tailwindcss/vite` and `vitest` peer ranges align.

---

## Reporting a Vulnerability

If you discover a security issue in CycloneWatch, please do not open a public issue with exploit details. Report privately to the maintainers with reproduction steps and affected endpoints so a fix can be prepared and verified promptly.
