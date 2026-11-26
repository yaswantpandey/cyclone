import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import type { Request, RequestHandler, Response } from "express";
import type { RequestWithId } from "./errorHandler";

export class CorsForbiddenError extends Error {
  readonly statusCode = 403;
  constructor() {
    super("Origin not allowed by CORS policy.");
    this.name = "CorsForbiddenError";
  }
}

/**
 * Helmet security headers with a strict Content-Security-Policy compatible with:
 * - Leaflet CSS/markers (unpkg.com)
 * - OpenStreetMap Standard, Humanitarian (HOT), and OpenTopoMap tiles
 * - Google Fonts (Plus Jakarta Sans, JetBrains Mono)
 * - Three.js WebGL canvas & Vite runtime
 */
export function createHelmetMiddleware(): RequestHandler {
  return helmet({
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: "cross-origin" },
    frameguard: false,
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://unpkg.com", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
        imgSrc: [
          "'self'",
          "data:",
          "blob:",
          "https://*.tile.openstreetmap.org",
          "https://*.tile.openstreetmap.fr",
          "https://*.tile.opentopomap.org",
          "https://tile.openstreetmap.org",
          "https://unpkg.com",
        ],
        connectSrc: ["'self'", "ws:", "wss:"],
        workerSrc: ["'self'", "blob:"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: [
          "'self'",
          "https://*.google.com",
          "https://*.googleusercontent.com",
          "https://*.run.app",
        ],
      },
    },
  });
}

/**
 * Explicit CORS allowlist middleware. Allows same-origin / server-to-server requests
 * with no Origin header and explicitly configured origins; rejects unlisted origins with 403.
 */
export function createCorsMiddleware(allowedOrigins: readonly string[]): RequestHandler {
  const allowSet = new Set(allowedOrigins);
  return cors({
    origin(origin, callback) {
      if (!origin || allowSet.has(origin)) {
        callback(null, true);
        return;
      }
      callback(new CorsForbiddenError());
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Accept", "X-Request-Id"],
    exposedHeaders: ["X-Request-Id", "X-Cache", "Retry-After"],
    credentials: false,
    maxAge: 600,
  });
}

export interface ExpressRateLimiterConfig {
  windowMs: number;
  apiMax: number;
  geminiMax: number;
}

export function createApiRateLimiters(cfg: ExpressRateLimiterConfig): {
  apiLimiter: RequestHandler;
  geminiLimiter: RequestHandler;
} {
  const makeHandler =
    (message: string) =>
    (req: Request, res: Response): void => {
      const requestId = (req as RequestWithId).requestId;
      const retryAfterSeconds = Math.max(1, Math.ceil(cfg.windowMs / 1000));
      res.setHeader("Retry-After", String(retryAfterSeconds));
      res.status(429).json({
        error: message,
        retryAfterSeconds,
        ...(requestId ? { requestId } : {}),
      });
    };

  const apiLimiter = rateLimit({
    windowMs: cfg.windowMs,
    limit: cfg.apiMax,
    standardHeaders: true,
    legacyHeaders: false,
    handler: makeHandler("Too many API requests. Please try again shortly."),
  });

  const geminiLimiter = rateLimit({
    windowMs: cfg.windowMs,
    limit: cfg.geminiMax,
    standardHeaders: true,
    legacyHeaders: false,
    handler: makeHandler("Too many AI requests. Please slow down and try again shortly."),
  });

  return { apiLimiter, geminiLimiter };
}
