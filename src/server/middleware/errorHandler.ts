import crypto from "crypto";
import type { NextFunction, Request, Response } from "express";
import { CorsForbiddenError } from "./security";

export interface RequestWithId extends Request {
  requestId?: string;
}

export function attachRequestId(req: RequestWithId, res: Response, next: NextFunction): void {
  const id = crypto.randomUUID();
  req.requestId = id;
  res.setHeader("X-Request-Id", id);
  next();
}

export function jsonErrorHandler(
  err: unknown,
  req: RequestWithId,
  res: Response,
  next: NextFunction
): void {
  if (err instanceof CorsForbiddenError) {
    res.status(403).json({
      error: "Cross-origin request denied.",
      requestId: req.requestId,
    });
    return;
  }

  if (
    err &&
    typeof err === "object" &&
    "type" in err &&
    (err as { type?: string }).type === "entity.too.large"
  ) {
    res.status(413).json({
      error: "Request payload exceeds the maximum allowed size.",
      requestId: req.requestId,
    });
    return;
  }

  if (err instanceof SyntaxError && "body" in err) {
    res.status(400).json({
      error: "Malformed JSON request body.",
      requestId: req.requestId,
    });
    return;
  }

  if (err) {
    console.error(`[server][${req.requestId ?? "no-id"}] Unhandled error:`, err);
    res.status(500).json({
      error: "An unexpected internal error occurred.",
      requestId: req.requestId,
    });
    return;
  }

  next();
}
