import { describe, it, expect, vi, beforeEach } from "vitest";
import type { Request, Response } from "express";
import {
  DEFAULT_GEMINI_MODEL,
  loadServerConfig,
  validateGeminiModel,
} from "../server/config";
import {
  generateFallbackAdvisories,
  generateFallbackAnalysis,
  generateFallbackChatReply,
  generateFallbackForecastBust,
} from "../server/fallbacks";
import {
  advisoriesOutputSchema,
  disasterChatRequestSchema,
  forecastBustDetectionRequestSchema,
  forecastBustOutputSchema,
  formatZodError,
  generateAdvisoriesRequestSchema,
  parseJsonSafe,
  vulnerabilityAnalysisOutputSchema,
  vulnerabilityAnalysisRequestSchema,
} from "../server/schemas";
import { createRateLimiter } from "../server/middleware/rateLimiter";

const mockGenerateContent = vi.fn();
const mockGoogleGenAIConstructor = vi.fn();

vi.mock("@google/genai", () => ({
  GoogleGenAI: class MockGoogleGenAI {
    models = {
      generateContent: mockGenerateContent,
    };
    constructor(opts: unknown) {
      mockGoogleGenAIConstructor(opts);
    }
  },
}));

import {
  callGeminiJsonWithFallback,
  callGeminiTextWithFallback,
  getGeminiClient,
} from "../server/services/gemini";

describe("Server Config & Model Validation", () => {
  it("loads default config with valid Gemini model and env overrides", () => {
    const defaults = loadServerConfig({});
    expect(defaults.port).toBe(3000);
    expect(defaults.geminiModel).toBe(DEFAULT_GEMINI_MODEL);
    expect(defaults.jsonBodyLimit).toBe("50kb");
    expect(defaults.apiRateLimitMax).toBe(120);
    expect(defaults.rateLimitMaxRequests).toBe(30);
    expect(defaults.corsAllowedOrigins).toContain("http://localhost:3000");

    const custom = loadServerConfig({
      PORT: "4000",
      GEMINI_MODEL: "gemini-3.1-flash-lite",
      RATE_LIMIT_MAX_REQUESTS: "25",
      RATE_LIMIT_WINDOW_MS: "30000",
      GEMINI_TIMEOUT_MS: "15000",
    });
    expect(custom.port).toBe(4000);
    expect(custom.geminiModel).toBe("gemini-3.1-flash-lite");
    expect(custom.rateLimitMaxRequests).toBe(25);
    expect(custom.rateLimitWindowMs).toBe(30000);
    expect(custom.geminiTimeoutMs).toBe(15000);
  });

  it("fails loudly when GEMINI_MODEL or numeric config is invalid", () => {
    expect(() => validateGeminiModel("gemini-3.8-flash")).toThrow(/Invalid GEMINI_MODEL/i);
    expect(() => validateGeminiModel("")).toThrow(/Invalid GEMINI_MODEL/i);
    expect(() => loadServerConfig({ GEMINI_MODEL: "not-a-real-model" })).toThrow(
      /Invalid GEMINI_MODEL/i
    );
    expect(() => loadServerConfig({ PORT: "-1" })).toThrow(/Invalid server configuration/i);
    expect(() => loadServerConfig({ RATE_LIMIT_MAX_REQUESTS: "abc" })).toThrow(
      /Invalid server configuration/i
    );
  });
});

describe("Server Fallback Generators", () => {
  describe("generateFallbackAnalysis", () => {
    it("computes Super Cyclone lifeline risk scores and matches output schema", () => {
      const analysis = generateFallbackAnalysis(
        {
          name: "SAGAR-9",
          category: "Super Cyclonic Storm",
          maxWindSpeedKmph: 245,
          landfallEstimateHours: 14,
        },
        { totalWaterLevelMeters: 7.2 }
      );

      expect(analysis.executiveSummary).toContain("SAGAR-9");
      expect(analysis.criticalLifelineRiskScore).toEqual({
        powerGrid: 92,
        arterialRoads: 88,
        medicalShelters: 60,
        waterTreatment: 82,
      });
      expect(vulnerabilityAnalysisOutputSchema.safeParse(analysis).success).toBe(true);
    });

    it("computes Extremely Severe Cyclonic Storm risk scores", () => {
      const analysis = generateFallbackAnalysis(
        {
          name: "VARUNA",
          category: "Extremely Severe Cyclonic Storm",
          maxWindSpeedKmph: 205,
          landfallEstimateHours: 18,
        },
        { totalWaterLevelMeters: 5.8 }
      );

      expect(analysis.criticalLifelineRiskScore.powerGrid).toBe(85);
      expect(analysis.criticalLifelineRiskScore.arterialRoads).toBe(82);
    });

    it("computes baseline risk scores and defaults gracefully when inputs are omitted", () => {
      const analysis = generateFallbackAnalysis();

      expect(analysis.executiveSummary).toContain("Chandra");
      expect(analysis.criticalLifelineRiskScore.powerGrid).toBe(78);
      expect(analysis.prioritizedActionTimeline).toHaveLength(5);
      expect(vulnerabilityAnalysisOutputSchema.safeParse(analysis).success).toBe(true);
    });
  });

  describe("generateFallbackAdvisories", () => {
    it("returns 6 valid advisories populated with cyclone name and surge level", () => {
      const advisories = generateFallbackAdvisories(
        { name: "CHANDRA" },
        { totalWaterLevelMeters: 4.9 }
      );

      expect(advisories).toHaveLength(6);
      expect(advisories[0].subject).toContain("CHANDRA");
      expect(advisories[0].fullDispatchText).toContain("+4.9m");
      expect(advisoriesOutputSchema.safeParse(advisories).success).toBe(true);
    });

    it("falls back to defaults when cyclone and surge are undefined", () => {
      const advisories = generateFallbackAdvisories();
      expect(advisories[0].subject).toContain("Chandra");
      expect(advisories[0].fullDispatchText).toContain("+5.2m");
    });
  });

  describe("generateFallbackChatReply", () => {
    it("generates contextual simulated reply using peakSurgeMeters", () => {
      const reply = generateFallbackChatReply(
        { name: "VARUNA", landfallEstimateHours: 12 },
        { peakSurgeMeters: 4.3, totalWaterLevelMeters: 5.6 },
        "simulated"
      );

      expect(reply).toContain("VARUNA");
      expect(reply).toContain("+4.3m");
      expect(reply).toContain("12 hours");
    });

    it("falls back to totalWaterLevelMeters or default values when peakSurgeMeters is absent", () => {
      const withTotal = generateFallbackChatReply(
        { name: "CHANDRA" },
        { totalWaterLevelMeters: 5.1 },
        "simulated"
      );
      expect(withTotal).toContain("+5.1m");

      const withDefaults = generateFallbackChatReply(undefined, undefined, "simulated");
      expect(withDefaults).toContain("Chandra");
      expect(withDefaults).toContain("+3.5m");
    });

    it("returns concise safety fallback message in fallback mode", () => {
      const reply = generateFallbackChatReply(undefined, undefined, "fallback");
      expect(reply).toContain("Safety Tip");
      expect(reply).toContain("112");
    });
  });

  describe("generateFallbackForecastBust", () => {
    it("scales confidenceAssessment across short, medium, and extended lead days", () => {
      const day2 = generateFallbackForecastBust(
        { scenarioTitle: "Bay Cyclone", leadDay: 2, leadHours: 48 },
        "simulated"
      );
      const day4 = generateFallbackForecastBust(
        { scenarioTitle: "Monsoon Depression", leadDay: 4, leadHours: 96 },
        "simulated"
      );
      const day7 = generateFallbackForecastBust(
        { scenarioTitle: "Western Disturbance", leadDay: 7, leadHours: 168 },
        "simulated"
      );

      expect(day2.confidenceAssessment).toContain("High Operational Reliability");
      expect(day4.confidenceAssessment).toContain("Moderate Uncertainty");
      expect(day7.confidenceAssessment).toContain("Critical Forecast Bust Risk");
      expect(forecastBustOutputSchema.safeParse(day7).success).toBe(true);
    });

    it("returns standard error-fallback diagnostic in fallback mode and handles missing params", () => {
      const fallback = generateFallbackForecastBust(undefined, "fallback");
      expect(fallback.synopticDiagnosis).toContain("Day 4");
      expect(forecastBustOutputSchema.safeParse(fallback).success).toBe(true);

      const defaultSim = generateFallbackForecastBust(undefined, "simulated");
      expect(defaultSim.synopticDiagnosis).toContain("Lead Day 5");
    });
  });
});

describe("Server Zod Schemas & JSON Helpers", () => {
  const validCyclone = {
    name: "CHANDRA",
    category: "Very Severe Cyclonic Storm",
    maxWindSpeedKmph: 175,
    landfallEstimateHours: 18,
    extraFieldAllowedByPassthrough: true,
  };
  const validSurge = { totalWaterLevelMeters: 5.2, peakSurgeMeters: 3.8, inlandPenetrationKm: 8.8 };
  const validRain = { cumulativeRainfallMm: 280, soilSaturationPercent: 85 };

  it("validates valid request payloads across all 4 endpoint schemas", () => {
    expect(
      vulnerabilityAnalysisRequestSchema.safeParse({
        cyclone: validCyclone,
        surgeMetrics: validSurge,
        rainfallMetrics: validRain,
        infrastructureStats: { substationsAtRisk: 3, arteriesAtRisk: 2, sheltersInZone: 8 },
      }).success
    ).toBe(true);

    expect(
      generateAdvisoriesRequestSchema.safeParse({
        cyclone: validCyclone,
        surgeMetrics: validSurge,
        rainfallMetrics: validRain,
      }).success
    ).toBe(true);

    expect(
      disasterChatRequestSchema.safeParse({
        message: "How should families prepare for storm surge?",
        cyclone: validCyclone,
        surgeMetrics: validSurge,
        rainfallMetrics: validRain,
      }).success
    ).toBe(true);

    expect(
      forecastBustDetectionRequestSchema.safeParse({
        scenarioTitle: "Monsoon Depression Over Odisha",
        synopticPhenomenon: "Bay of Bengal Low Pressure Intensification",
        leadDay: 5,
        leadHours: 120,
        ensembleSpread: { ncum: "180mm", ecmwf: "120mm", gfs: "240mm" },
        regionName: "Odisha Coast",
      }).success
    ).toBe(true);
  });

  it("rejects non-array advisories shapes in advisoriesOutputSchema", () => {
    expect(advisoriesOutputSchema.safeParse({ advisories: "not-an-array" }).success).toBe(false);
    expect(advisoriesOutputSchema.safeParse({ role: "SingleObjectNotArray" }).success).toBe(false);
    expect(advisoriesOutputSchema.safeParse([]).success).toBe(false);
  });

  it("rejects invalid inputs with structured Zod errors", () => {
    const badChat = disasterChatRequestSchema.safeParse({
      message: "   ",
      cyclone: { ...validCyclone, maxWindSpeedKmph: 900 },
      surgeMetrics: validSurge,
      rainfallMetrics: validRain,
    });
    expect(badChat.success).toBe(false);
    if (!badChat.success) {
      const formatted = formatZodError(badChat.error);
      expect(formatted.some((e) => e.field === "message")).toBe(true);
      expect(formatted.some((e) => e.field === "cyclone.maxWindSpeedKmph")).toBe(true);
    }

    const badBust = forecastBustDetectionRequestSchema.safeParse({
      scenarioTitle: "",
      synopticPhenomenon: "Test",
      leadDay: 14,
      leadHours: 336,
    });
    expect(badBust.success).toBe(false);

    const badRoot = vulnerabilityAnalysisRequestSchema.safeParse("not-an-object");
    expect(badRoot.success).toBe(false);
    if (!badRoot.success) {
      expect(formatZodError(badRoot.error)[0].field).toBe("body");
    }
  });

  it("parses raw and markdown-fenced JSON safely and rejects malformed strings", () => {
    expect(parseJsonSafe('{"ok":true}')).toEqual({ ok: true });
    expect(parseJsonSafe('```json\n{"count": 3}\n```')).toEqual({ count: 3 });
    expect(parseJsonSafe("```\n[1, 2, 3]\n```")).toEqual([1, 2, 3]);
    expect(parseJsonSafe("")).toBeNull();
    expect(parseJsonSafe("   ")).toBeNull();
    expect(parseJsonSafe(null)).toBeNull();
    expect(parseJsonSafe(undefined)).toBeNull();
    expect(parseJsonSafe("{broken json")).toBeNull();
  });
});

describe("Unified Gemini Service (Mocked @google/genai SDK)", () => {
  beforeEach(() => {
    mockGenerateContent.mockReset();
    mockGoogleGenAIConstructor.mockReset();
  });

  it("returns null when no API key is provided and builds client with User-Agent header", () => {
    expect(getGeminiClient("")).toBeNull();
    expect(getGeminiClient("   ")).toBeNull();

    const client = getGeminiClient("test-api-key-123");
    expect(client).not.toBeNull();
    expect(mockGoogleGenAIConstructor).toHaveBeenCalledWith(
      expect.objectContaining({
        apiKey: "test-api-key-123",
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      })
    );
  });

  it("callGeminiJsonWithFallback returns simulated, success, invalid_json, schema_mismatch, and timeout fallbacks", async () => {
    const fallbackObj = generateFallbackForecastBust({ leadDay: 3, leadHours: 72 }, "fallback");
    const validObj = generateFallbackForecastBust({ leadDay: 2, leadHours: 48 }, "simulated");

    const sim = await callGeminiJsonWithFallback({
      client: null,
      prompt: "Analyze",
      systemInstruction: "Return JSON",
      schema: forecastBustOutputSchema,
      fallback: () => fallbackObj,
    });
    expect(sim).toEqual({ status: "simulated", data: fallbackObj });

    const client = getGeminiClient("test-key");
    mockGenerateContent.mockResolvedValueOnce({ text: JSON.stringify(validObj) });
    const ok = await callGeminiJsonWithFallback({
      client,
      model: DEFAULT_GEMINI_MODEL,
      prompt: "Analyze",
      systemInstruction: "Return JSON",
      schema: forecastBustOutputSchema,
      fallback: () => fallbackObj,
    });
    expect(ok).toEqual({ status: "success", data: validObj });

    mockGenerateContent.mockResolvedValueOnce({ text: "   " });
    const empty = await callGeminiJsonWithFallback({
      client,
      prompt: "Analyze",
      systemInstruction: "Return JSON",
      schema: forecastBustOutputSchema,
      fallback: () => fallbackObj,
    });
    expect(empty.status).toBe("fallback");
    expect(empty.fallbackReason).toBe("empty_output");

    mockGenerateContent.mockResolvedValueOnce({ text: "{not valid json" });
    const invalidJson = await callGeminiJsonWithFallback({
      client,
      prompt: "Analyze",
      systemInstruction: "Return JSON",
      schema: forecastBustOutputSchema,
      fallback: () => fallbackObj,
    });
    expect(invalidJson.status).toBe("fallback");
    expect(invalidJson.fallbackReason).toBe("invalid_json");

    mockGenerateContent.mockResolvedValueOnce({ text: JSON.stringify({ synopticDiagnosis: "incomplete" }) });
    const mismatch = await callGeminiJsonWithFallback({
      client,
      prompt: "Analyze",
      systemInstruction: "Return JSON",
      schema: forecastBustOutputSchema,
      fallback: () => fallbackObj,
    });
    expect(mismatch.status).toBe("fallback");
    expect(mismatch.fallbackReason).toBe("schema_mismatch");

    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    mockGenerateContent.mockImplementationOnce(
      () => new Promise(() => {}) // never resolves -> triggers timeout
    );
    const timedOut = await callGeminiJsonWithFallback({
      client,
      prompt: "Analyze",
      systemInstruction: "Return JSON",
      schema: forecastBustOutputSchema,
      fallback: () => fallbackObj,
      timeoutMs: 25,
    });
    expect(timedOut.status).toBe("fallback");
    expect(timedOut.fallbackReason).toBe("timeout");
    errSpy.mockRestore();
  });

  it("callGeminiTextWithFallback handles simulated, success, empty, and error states", async () => {
    const sim = await callGeminiTextWithFallback({
      client: null,
      prompt: "Help",
      systemInstruction: "Be safe",
      fallback: () => "fallback reply",
      simulated: () => "simulated reply",
    });
    expect(sim).toEqual({ status: "simulated", data: "simulated reply" });

    const client = getGeminiClient("test-key");
    mockGenerateContent.mockResolvedValueOnce({ text: "  Stay indoors away from windows.  " });
    const ok = await callGeminiTextWithFallback({
      client,
      prompt: "Help",
      systemInstruction: "Be safe",
      fallback: () => "fallback reply",
    });
    expect(ok).toEqual({ status: "success", data: "Stay indoors away from windows." });

    mockGenerateContent.mockResolvedValueOnce({ text: "   " });
    const empty = await callGeminiTextWithFallback({
      client,
      prompt: "Help",
      systemInstruction: "Be safe",
      fallback: () => "fallback reply",
    });
    expect(empty).toEqual({
      status: "fallback",
      fallbackReason: "empty_output",
      data: "fallback reply",
    });
  });
});

describe("Rate Limiter Middleware", () => {
  function createMockRes() {
    const headers: Record<string, string> = {};
    let statusCode = 200;
    let body: unknown = null;

    const res = {
      setHeader(name: string, val: string) {
        headers[name] = val;
      },
      status(code: number) {
        statusCode = code;
        return res;
      },
      json(payload: unknown) {
        body = payload;
        return res;
      },
    } as unknown as Response;

    return { res, headers, getStatus: () => statusCode, getBody: () => body };
  }

  it("allows requests within quota, blocks excess with 429, and resets after window expires", () => {
    let fakeNow = 1_000_000;
    const limiter = createRateLimiter({
      windowMs: 60_000,
      maxRequests: 2,
      now: () => fakeNow,
    });

    const req = { ip: "10.0.0.1", headers: {} } as Request;
    const next = vi.fn();

    const r1 = createMockRes();
    limiter(req, r1.res, next);
    expect(next).toHaveBeenCalledTimes(1);
    expect(r1.headers["X-RateLimit-Remaining"]).toBe("1");

    const r2 = createMockRes();
    limiter(req, r2.res, next);
    expect(next).toHaveBeenCalledTimes(2);
    expect(r2.headers["X-RateLimit-Remaining"]).toBe("0");

    const r3 = createMockRes();
    limiter(req, r3.res, next);
    expect(next).toHaveBeenCalledTimes(2);
    expect(r3.getStatus()).toBe(429);
    expect(r3.headers["Retry-After"]).toBe("60");
    expect(r3.getBody()).toMatchObject({ retryAfterSeconds: 60 });

    fakeNow += 61_000;
    const r4 = createMockRes();
    limiter(req, r4.res, next);
    expect(next).toHaveBeenCalledTimes(3);

    limiter.reset();
    const r5 = createMockRes();
    limiter(req, r5.res, next);
    expect(next).toHaveBeenCalledTimes(4);
    expect(r5.headers["X-RateLimit-Remaining"]).toBe("1");
  });
});
