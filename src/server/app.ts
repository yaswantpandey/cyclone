import express from "express";
import compression from "compression";
import { loadServerConfig, type ServerConfig } from "./config";
import { attachRequestId, jsonErrorHandler } from "./middleware/errorHandler";
import {
  createApiRateLimiters,
  createCorsMiddleware,
  createHelmetMiddleware,
} from "./middleware/security";
import { createHealthRouter } from "./routes/health";
import { createGeminiRouter } from "./routes/gemini";
import { getGeminiClient, type GeminiClientLike } from "./services/gemini";

export interface CreateAppOptions {
  config?: ServerConfig;
  rateLimitWindowMs?: number;
  rateLimitMaxRequests?: number;
  apiRateLimitMax?: number;
  corsAllowedOrigins?: readonly string[];
  geminiClient?: GeminiClientLike | null;
}

export interface CycloneAppBundle {
  app: express.Express;
  config: ServerConfig;
}

export function createApp(options: CreateAppOptions = {}): CycloneAppBundle {
  const config = options.config ?? loadServerConfig();
  const app = express();

  app.disable("x-powered-by");
  app.use(attachRequestId);
  app.use(createHelmetMiddleware());
  app.use(compression());

  const allowedOrigins = options.corsAllowedOrigins ?? config.corsAllowedOrigins;
  app.use("/api", createCorsMiddleware(allowedOrigins));
  app.use(express.json({ limit: config.jsonBodyLimit }));
  app.use(jsonErrorHandler);

  const { apiLimiter, geminiLimiter } = createApiRateLimiters({
    windowMs: options.rateLimitWindowMs ?? config.rateLimitWindowMs,
    apiMax: options.apiRateLimitMax ?? config.apiRateLimitMax,
    geminiMax: options.rateLimitMaxRequests ?? config.rateLimitMaxRequests,
  });

  const resolveClient = (): GeminiClientLike | null => {
    if (options.geminiClient !== undefined) {
      return options.geminiClient;
    }
    return getGeminiClient(config.geminiApiKey);
  };

  app.use("/api", apiLimiter);
  app.use(createHealthRouter({ config, resolveClient }));
  app.use("/api/gemini", geminiLimiter, createGeminiRouter({ config, resolveClient }));
  app.use(jsonErrorHandler);

  return { app, config };
}
