export const VALID_GEMINI_MODELS = new Set<string>([
  "gemini-4-hydrogen",
  "gemini-4-neon",
  "gemini-3.1-flash-lite",
  "gemini-3.1-pro-preview",
  "gemini-3-flash-preview",
  "gemini-2.5-flash",
  "gemini-2.5-pro",
]);

export const DEFAULT_GEMINI_MODEL = "gemini-4-hydrogen";

export interface ServerConfig {
  readonly port: number;
  readonly nodeEnv: string;
  readonly geminiModel: string;
  readonly geminiApiKey: string;
  readonly jsonBodyLimit: string;
  readonly rateLimitWindowMs: number;
  readonly apiRateLimitMax: number;
  readonly rateLimitMaxRequests: number;
  readonly geminiTimeoutMs: number;
  readonly corsAllowedOrigins: readonly string[];
  readonly cacheTtlMs: number;
  readonly cacheMaxEntries: number;
}

function parsePositiveInt(raw: string | undefined, fallback: number, name: string): number {
  if (raw === undefined || raw.trim() === "") {
    return fallback;
  }
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(
      `Invalid server configuration: ${name} must be a positive integer (got "${raw}")`
    );
  }
  return parsed;
}

export function parseCorsAllowlist(
  rawOrigins: string | undefined,
  appUrl: string | undefined,
  port: number
): readonly string[] {
  const origins = new Set<string>([
    `http://localhost:${port}`,
    `http://127.0.0.1:${port}`,
  ]);

  const addOrigin = (candidate: string | undefined) => {
    if (!candidate) return;
    const trimmed = candidate.trim();
    if (!trimmed) return;
    try {
      const url = new URL(trimmed);
      if (url.protocol === "http:" || url.protocol === "https:") {
        origins.add(url.origin);
      }
    } catch {
      // Ignore malformed origin entries rather than crashing with wildcard
    }
  };

  if (rawOrigins) {
    for (const part of rawOrigins.split(",")) {
      addOrigin(part);
    }
  }
  addOrigin(appUrl);

  return Object.freeze(Array.from(origins));
}

export function validateGeminiModel(model: string): string {
  const trimmed = model.trim();
  if (!trimmed || !VALID_GEMINI_MODELS.has(trimmed)) {
    const allowed = Array.from(VALID_GEMINI_MODELS).join(", ");
    throw new Error(
      `Invalid GEMINI_MODEL "${model}". Must be one of the supported models: ${allowed}`
    );
  }
  return trimmed;
}

export function loadServerConfig(
  env: Record<string, string | undefined> = process.env
): ServerConfig {
  const port = parsePositiveInt(env.PORT, 3000, "PORT");
  const geminiModel = validateGeminiModel(env.GEMINI_MODEL ?? DEFAULT_GEMINI_MODEL);
  const rateLimitWindowMs = parsePositiveInt(
    env.RATE_LIMIT_WINDOW_MS,
    60_000,
    "RATE_LIMIT_WINDOW_MS"
  );
  const apiRateLimitMax = parsePositiveInt(env.API_RATE_LIMIT_MAX, 120, "API_RATE_LIMIT_MAX");
  const rateLimitMaxRequests = parsePositiveInt(
    env.GEMINI_RATE_LIMIT_MAX ?? env.RATE_LIMIT_MAX_REQUESTS,
    30,
    "GEMINI_RATE_LIMIT_MAX"
  );
  const geminiTimeoutMs = parsePositiveInt(env.GEMINI_TIMEOUT_MS, 20_000, "GEMINI_TIMEOUT_MS");
  const cacheTtlMs = parsePositiveInt(env.CACHE_TTL_MS, 300_000, "CACHE_TTL_MS");
  const cacheMaxEntries = parsePositiveInt(env.CACHE_MAX_ENTRIES, 200, "CACHE_MAX_ENTRIES");
  const corsAllowedOrigins = parseCorsAllowlist(env.CORS_ALLOWED_ORIGINS, env.APP_URL, port);

  return Object.freeze({
    port,
    nodeEnv: env.NODE_ENV ?? "development",
    geminiModel,
    geminiApiKey: (env.GEMINI_API_KEY ?? "").trim(),
    jsonBodyLimit: (env.JSON_BODY_LIMIT ?? "50kb").trim() || "50kb",
    rateLimitWindowMs,
    apiRateLimitMax,
    rateLimitMaxRequests,
    geminiTimeoutMs,
    corsAllowedOrigins,
    cacheTtlMs,
    cacheMaxEntries,
  });
}
