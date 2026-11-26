import { Router } from "express";
import type { ServerConfig } from "../config";
import type { GeminiClientLike } from "../services/gemini";
import type { HealthResponse } from "../../types/api";

export interface HealthRouterDeps {
  config: ServerConfig;
  resolveClient: () => GeminiClientLike | null;
}

export function createHealthRouter({ config, resolveClient }: HealthRouterDeps): Router {
  const router = Router();

  router.get("/api/health", (_req, res) => {
    const payload: HealthResponse = {
      status: "ok",
      geminiConfigured: Boolean(resolveClient() || config.geminiApiKey),
      model: config.geminiModel,
      timestamp: new Date().toISOString(),
    };
    res.json(payload);
  });

  return router;
}
