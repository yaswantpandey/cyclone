import type { NextFunction, Request, RequestHandler, Response } from "express";

export interface RateLimiterOptions {
  windowMs: number;
  maxRequests: number;
  now?: () => number;
}

export interface RateLimiterMiddleware extends RequestHandler {
  reset: () => void;
}

interface Bucket {
  count: number;
  resetAt: number;
}

export function createRateLimiter(options: RateLimiterOptions): RateLimiterMiddleware {
  const { windowMs, maxRequests, now = () => Date.now() } = options;
  const buckets = new Map<string, Bucket>();

  const middleware = ((req: Request, res: Response, next: NextFunction) => {
    const key =
      (typeof req.headers["x-forwarded-for"] === "string"
        ? req.headers["x-forwarded-for"].split(",")[0]?.trim()
        : undefined) ||
      req.ip ||
      req.socket?.remoteAddress ||
      "unknown";

    const currentTime = now();
    const existing = buckets.get(key);

    if (!existing || currentTime >= existing.resetAt) {
      buckets.set(key, { count: 1, resetAt: currentTime + windowMs });
      res.setHeader("X-RateLimit-Limit", String(maxRequests));
      res.setHeader("X-RateLimit-Remaining", String(Math.max(0, maxRequests - 1)));
      next();
      return;
    }

    existing.count += 1;
    const remaining = Math.max(0, maxRequests - existing.count);
    res.setHeader("X-RateLimit-Limit", String(maxRequests));
    res.setHeader("X-RateLimit-Remaining", String(remaining));

    if (existing.count > maxRequests) {
      const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - currentTime) / 1000));
      res.setHeader("Retry-After", String(retryAfterSeconds));
      res.status(429).json({
        error: "Too many requests. Please slow down and try again shortly.",
        retryAfterSeconds,
      });
      return;
    }

    next();
  }) as RateLimiterMiddleware;

  middleware.reset = () => {
    buckets.clear();
  };

  return middleware;
}
