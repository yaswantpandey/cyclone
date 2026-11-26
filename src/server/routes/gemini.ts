import { Router, type Request, type Response } from "express";
import type { ServerConfig } from "../config";
import {
  advisoriesOutputSchema,
  disasterChatRequestSchema,
  forecastBustDetectionRequestSchema,
  forecastBustOutputSchema,
  generateAdvisoriesRequestSchema,
  vulnerabilityAnalysisOutputSchema,
  vulnerabilityAnalysisRequestSchema,
} from "../schemas";
import {
  generateFallbackAdvisories,
  generateFallbackAnalysis,
  generateFallbackChatReply,
  generateFallbackForecastBust,
} from "../fallbacks";
import {
  ASSESSMENT_SYSTEM_INSTRUCTION,
  buildVulnerabilityAssessmentPrompt,
} from "../prompts/assessment";
import { ADVISORIES_SYSTEM_INSTRUCTION, buildAdvisoriesPrompt } from "../prompts/advisories";
import { DISASTER_CHAT_SYSTEM_INSTRUCTION, buildDisasterChatPrompt } from "../prompts/disasterChat";
import {
  BUST_DIAGNOSTIC_SYSTEM_INSTRUCTION,
  buildBustDiagnosticPrompt,
} from "../prompts/bustDiagnostic";
import {
  callGeminiJsonWithFallback,
  callGeminiTextWithFallback,
  streamGeminiTextWithFallback,
  type GeminiClientLike,
} from "../services/gemini";
import { hashCacheKey, LruTtlCache } from "../services/cache";
import type { RequestWithId } from "../middleware/errorHandler";
import type {
  DisasterChatResponseBody,
  ForecastBustResponseBody,
  GenerateAdvisoriesResponseBody,
  VulnerabilityAnalysisResponseBody,
} from "../../types/api";

export interface GeminiRouterDeps {
  config: ServerConfig;
  resolveClient: () => GeminiClientLike | null;
  cache?: LruTtlCache<unknown>;
}

function sendBadRequest(req: Request, res: Response, message: string): void {
  const reqId = (req as RequestWithId).requestId;
  res.status(400).json({
    error: message,
    ...(reqId ? { requestId: reqId } : {}),
  });
}

function wantsEventStream(req: Request): boolean {
  const accept = req.headers.accept ?? "";
  return accept.includes("text/event-stream") || req.query.stream === "true";
}

export function createGeminiRouter({ config, resolveClient, cache }: GeminiRouterDeps): Router {
  const router = Router();
  const responseCache =
    cache ??
    new LruTtlCache<unknown>({
      maxEntries: config.cacheMaxEntries,
      ttlMs: config.cacheTtlMs,
    });

  // 1. AI Vulnerability & Impact Assessment (LRU-cached)
  router.post("/vulnerability-analysis", async (req: Request, res: Response) => {
    const parsedReq = vulnerabilityAnalysisRequestSchema.safeParse(req.body);
    if (!parsedReq.success) {
      sendBadRequest(req, res, "Invalid vulnerability analysis request payload.");
      return;
    }

    const cacheKey = hashCacheKey("vulnerability-analysis", parsedReq.data);
    const cached = responseCache.get(cacheKey) as VulnerabilityAnalysisResponseBody | undefined;
    if (cached) {
      res.setHeader("X-Cache", "HIT");
      res.json({ ...cached, cached: true });
      return;
    }

    const { cyclone, infrastructureStats, surgeMetrics, rainfallMetrics } = parsedReq.data;
    const outcome = await callGeminiJsonWithFallback({
      client: resolveClient(),
      model: config.geminiModel,
      prompt: buildVulnerabilityAssessmentPrompt(parsedReq.data),
      systemInstruction: ASSESSMENT_SYSTEM_INSTRUCTION,
      temperature: 0.2,
      schema: vulnerabilityAnalysisOutputSchema,
      timeoutMs: config.geminiTimeoutMs,
      fallback: () =>
        generateFallbackAnalysis(cyclone, surgeMetrics, rainfallMetrics, infrastructureStats),
    });

    const body: VulnerabilityAnalysisResponseBody = {
      status: outcome.status,
      ...(outcome.fallbackReason ? { fallbackReason: outcome.fallbackReason } : {}),
      analysis: outcome.data,
    };

    if (outcome.status === "success") {
      responseCache.set(cacheKey, body);
    }

    res.setHeader("X-Cache", "MISS");
    res.json(body);
  });

  // 2. Automated Early-Warning Advisory Dispatches (LRU-cached)
  router.post("/generate-advisories", async (req: Request, res: Response) => {
    const parsedReq = generateAdvisoriesRequestSchema.safeParse(req.body);
    if (!parsedReq.success) {
      sendBadRequest(req, res, "Invalid advisory generation request payload.");
      return;
    }

    const cacheKey = hashCacheKey("generate-advisories", parsedReq.data);
    const cached = responseCache.get(cacheKey) as GenerateAdvisoriesResponseBody | undefined;
    if (cached) {
      res.setHeader("X-Cache", "HIT");
      res.json({ ...cached, cached: true });
      return;
    }

    const { cyclone, surgeMetrics, rainfallMetrics } = parsedReq.data;
    const outcome = await callGeminiJsonWithFallback({
      client: resolveClient(),
      model: config.geminiModel,
      prompt: buildAdvisoriesPrompt(parsedReq.data),
      systemInstruction: ADVISORIES_SYSTEM_INSTRUCTION,
      temperature: 0.3,
      schema: advisoriesOutputSchema,
      timeoutMs: config.geminiTimeoutMs,
      fallback: () => generateFallbackAdvisories(cyclone, surgeMetrics, rainfallMetrics),
    });

    const body: GenerateAdvisoriesResponseBody = {
      status: outcome.status,
      ...(outcome.fallbackReason ? { fallbackReason: outcome.fallbackReason } : {}),
      advisories: outcome.data,
    };

    if (outcome.status === "success") {
      responseCache.set(cacheKey, body);
    }

    res.setHeader("X-Cache", "MISS");
    res.json(body);
  });

  // 3. Interactive Storm Safety Assistant Chat (supports SSE streaming & JSON)
  router.post("/disaster-chat", async (req: Request, res: Response) => {
    const parsedReq = disasterChatRequestSchema.safeParse(req.body);
    if (!parsedReq.success) {
      sendBadRequest(req, res, "Invalid disaster chat request payload.");
      return;
    }

    const { message, cyclone, surgeMetrics } = parsedReq.data;
    const prompt = buildDisasterChatPrompt(parsedReq.data, message);

    if (wantsEventStream(req)) {
      res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-transform");
      res.setHeader("Connection", "keep-alive");
      res.flushHeaders?.();

      const streamResult = await streamGeminiTextWithFallback({
        client: resolveClient(),
        model: config.geminiModel,
        prompt,
        systemInstruction: DISASTER_CHAT_SYSTEM_INSTRUCTION,
        temperature: 0.3,
        timeoutMs: config.geminiTimeoutMs,
        simulated: () => generateFallbackChatReply(cyclone, surgeMetrics, "simulated"),
        fallback: () => generateFallbackChatReply(cyclone, surgeMetrics, "fallback"),
        onChunk: (chunk) => {
          res.write(`data: ${JSON.stringify({ chunk })}\n\n`);
        },
      });

      res.write(
        `data: ${JSON.stringify({
          done: true,
          status: streamResult.status,
          ...(streamResult.fallbackReason ? { fallbackReason: streamResult.fallbackReason } : {}),
        })}\n\n`
      );
      res.end();
      return;
    }

    const outcome = await callGeminiTextWithFallback({
      client: resolveClient(),
      model: config.geminiModel,
      prompt,
      systemInstruction: DISASTER_CHAT_SYSTEM_INSTRUCTION,
      temperature: 0.3,
      timeoutMs: config.geminiTimeoutMs,
      simulated: () => generateFallbackChatReply(cyclone, surgeMetrics, "simulated"),
      fallback: () => generateFallbackChatReply(cyclone, surgeMetrics, "fallback"),
    });

    const body: DisasterChatResponseBody = {
      status: outcome.status,
      ...(outcome.fallbackReason ? { fallbackReason: outcome.fallbackReason } : {}),
      reply: outcome.data,
    };
    res.json(body);
  });

  // 4. NCMRWF / MoES AI-Based Forecast Bust Detection (LRU-cached)
  router.post("/forecast-bust-detection", async (req: Request, res: Response) => {
    const parsedReq = forecastBustDetectionRequestSchema.safeParse(req.body);
    if (!parsedReq.success) {
      sendBadRequest(req, res, "Invalid forecast bust detection request payload.");
      return;
    }

    const cacheKey = hashCacheKey("forecast-bust-detection", parsedReq.data);
    const cached = responseCache.get(cacheKey) as ForecastBustResponseBody | undefined;
    if (cached) {
      res.setHeader("X-Cache", "HIT");
      res.json({ ...cached, cached: true });
      return;
    }

    const { scenarioTitle, synopticPhenomenon, leadDay, leadHours, regionName } = parsedReq.data;
    const fallbackInput = { scenarioTitle, synopticPhenomenon, leadDay, leadHours, regionName };

    const outcome = await callGeminiJsonWithFallback({
      client: resolveClient(),
      model: config.geminiModel,
      prompt: buildBustDiagnosticPrompt(parsedReq.data),
      systemInstruction: BUST_DIAGNOSTIC_SYSTEM_INSTRUCTION,
      temperature: 0.2,
      schema: forecastBustOutputSchema,
      timeoutMs: config.geminiTimeoutMs,
      simulated: () => generateFallbackForecastBust(fallbackInput, "simulated"),
      fallback: () => generateFallbackForecastBust(fallbackInput, "fallback"),
    });

    const body: ForecastBustResponseBody = {
      status: outcome.status,
      ...(outcome.fallbackReason ? { fallbackReason: outcome.fallbackReason } : {}),
      analysis: outcome.data,
    };

    if (outcome.status === "success") {
      responseCache.set(cacheKey, body);
    }

    res.setHeader("X-Cache", "MISS");
    res.json(body);
  });

  return router;
}
