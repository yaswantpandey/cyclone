import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "../server/app";
import type { GeminiClientLike, GeminiGenerateParams } from "../server/services/gemini";

const validCyclone = {
  id: "chandra-2026",
  name: "CHANDRA",
  category: "Very Severe Cyclonic Storm",
  maxWindSpeedKmph: 185,
  landfallEstimateHours: 18,
  landfallZone: "Dhamra-Balasore Coast, Odisha",
};

const validSurge = {
  peakSurgeMeters: 3.4,
  astronomicalTideMeters: 1.5,
  totalWaterLevelMeters: 4.9,
  inlandPenetrationKm: 8.3,
};

const validRain = {
  cumulativeRainfallMm: 295,
  soilSaturationPercent: 84,
};

const validVulnerabilityPayload = {
  cyclone: validCyclone,
  surgeMetrics: validSurge,
  rainfallMetrics: validRain,
  infrastructureStats: { substationsAtRisk: 3, arteriesAtRisk: 2, sheltersInZone: 8 },
};

const validAdvisoriesPayload = {
  cyclone: validCyclone,
  surgeMetrics: validSurge,
  rainfallMetrics: validRain,
};

const validChatPayload = {
  message: "Where should coastal families move before landfall?",
  cyclone: validCyclone,
  surgeMetrics: validSurge,
  rainfallMetrics: validRain,
};

const validForecastBustPayload = {
  scenarioTitle: "Bay of Bengal Monsoon Depression",
  synopticPhenomenon: "Rapid intensification with upper-level divergence",
  leadDay: 5,
  leadHours: 120,
  ensembleSpread: {
    ncum: "190mm",
    ecmwf: "130mm",
    gfs: "250mm",
  },
  regionName: "Coastal Odisha & West Bengal",
};

const mockVulnerabilityResponse = {
  executiveSummary: "Cyclone Chandra is bringing strong winds and rising coastal waves.",
  criticalLifelineRiskScore: {
    powerGrid: 86,
    arterialRoads: 80,
    medicalShelters: 45,
    waterTreatment: 72,
  },
  prioritizedActionTimeline: [
    { timeWindow: "18 Hours Before Landfall", action: "Pack family go-bag and check water supply." },
    { timeWindow: "12 Hours Before Landfall", action: "Move to designated high-ground shelters." },
  ],
  parametricTriggerNote: "Demo model note: pre-arranged relief supplies help shelters.",
};

const mockAdvisoriesArray = [
  {
    role: "Families & Neighbors",
    priority: "CRITICAL",
    timeframe: "12 Hours Before",
    subject: "Coastal Evacuation Advisory for Cyclone CHANDRA",
    keyDirectives: ["Pack 3-day water supply", "Charge flashlights and radios"],
    fullDispatchText: "Move early to safe concrete shelters away from coastal inlets.",
    broadcastSnippet: "Cyclone CHANDRA approaching: Move to shelters before dark.",
    language: "English / Odia",
  },
];

const mockForecastBustResponse = {
  synopticDiagnosis: "High upper-tropospheric shear creates major track divergence at Day 5.",
  keyBustDrivers: [
    "Convective parameterization trigger spread",
    "Mid-latitude trough interaction uncertainty",
  ],
  confidenceAssessment: "Critical Forecast Bust Risk",
  operationalRecommendation: "Issue probabilistic ensemble bounds rather than deterministic tracks.",
  analogousHistoricalEvent: "July 2023 Odisha Depression NCMRWF Archive",
};

function createMockGeminiClient(
  impl: (params: GeminiGenerateParams) => Promise<{ text?: string | null }>
): GeminiClientLike {
  return {
    models: {
      generateContent: (params) => impl(params),
    },
  };
}

describe("API Integration Tests (Supertest)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  describe("GET /api/health & Malformed HTTP JSON", () => {
    it("returns 200 ok with model, timestamp, request id, and geminiConfigured boolean", async () => {
      const mockClient = createMockGeminiClient(vi.fn());
      const { app } = createApp({ geminiClient: mockClient });

      const res = await request(app).get("/api/health");

      expect(res.status).toBe(200);
      expect(res.headers["x-request-id"]).toBeTruthy();
      expect(res.body.status).toBe("ok");
      expect(res.body.geminiConfigured).toBe(true);
      expect(res.body.model).toBe("gemini-4-hydrogen");
      expect(typeof res.body.timestamp).toBe("string");
    });

    it("returns 400 with generic message and requestId on malformed JSON body", async () => {
      const { app } = createApp({ geminiClient: null });

      const res = await request(app)
        .post("/api/gemini/disaster-chat")
        .set("Content-Type", "application/json")
        .send("{ invalid json");

      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/Malformed JSON/i);
      expect(res.body.requestId).toBeTruthy();
    });

    it("returns 413 when JSON payload exceeds 50kb limit", async () => {
      const { app } = createApp({ geminiClient: null });
      const oversized = { ...validChatPayload, message: "x".repeat(60_000) };

      const res = await request(app).post("/api/gemini/disaster-chat").send(oversized);

      expect(res.status).toBe(413);
      expect(res.body.error).toMatch(/exceeds/i);
    });
  });

  describe("POST /api/gemini/vulnerability-analysis", () => {
    it("returns 200 with structured AI analysis on success", async () => {
      const generateContent = vi.fn().mockResolvedValue({
        text: JSON.stringify(mockVulnerabilityResponse),
      });
      const { app } = createApp({ geminiClient: createMockGeminiClient(generateContent) });

      const res = await request(app)
        .post("/api/gemini/vulnerability-analysis")
        .send(validVulnerabilityPayload);

      expect(res.status).toBe(200);
      expect(res.body.status).toBe("success");
      expect(res.body.analysis).toEqual(mockVulnerabilityResponse);
      expect(generateContent).toHaveBeenCalledTimes(1);
    });

    it("returns 200 simulated fallback when Gemini client is unconfigured", async () => {
      const { app } = createApp({ geminiClient: null });

      const res = await request(app)
        .post("/api/gemini/vulnerability-analysis")
        .send(validVulnerabilityPayload);

      expect(res.status).toBe(200);
      expect(res.body.status).toBe("simulated");
      expect(res.body.analysis.executiveSummary).toContain("CHANDRA");
    });

    it("returns 400 with generic error on invalid input payload", async () => {
      const { app } = createApp({ geminiClient: null });

      const res = await request(app)
        .post("/api/gemini/vulnerability-analysis")
        .send({ cyclone: { name: "" }, surgeMetrics: {} });

      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/Invalid vulnerability analysis request/i);
      expect(res.body.requestId).toBeTruthy();
    });

    it("returns 429 when rate limit is exceeded", async () => {
      const { app } = createApp({
        geminiClient: null,
        rateLimitMaxRequests: 1,
        rateLimitWindowMs: 60_000,
      });

      const first = await request(app)
        .post("/api/gemini/vulnerability-analysis")
        .send(validVulnerabilityPayload);
      expect(first.status).toBe(200);

      const second = await request(app)
        .post("/api/gemini/vulnerability-analysis")
        .send(validVulnerabilityPayload);
      expect(second.status).toBe(429);
      expect(second.headers["retry-after"]).toBeDefined();
    });

    it("falls back cleanly when Gemini SDK throws an error", async () => {
      const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
      const generateContent = vi.fn().mockRejectedValue(new Error("Upstream quota error"));
      const { app } = createApp({ geminiClient: createMockGeminiClient(generateContent) });

      const res = await request(app)
        .post("/api/gemini/vulnerability-analysis")
        .send(validVulnerabilityPayload);

      expect(res.status).toBe(200);
      expect(res.body.status).toBe("fallback");
      expect(res.body.fallbackReason).toBe("gemini_error");
      expect(res.body.analysis.executiveSummary).toContain("CHANDRA");
      errSpy.mockRestore();
    });

    it("falls back cleanly when model outputs malformed JSON or invalid schema", async () => {
      const generateContent = vi
        .fn()
        .mockResolvedValueOnce({ text: "not-json-at-all" })
        .mockResolvedValueOnce({ text: JSON.stringify({ executiveSummary: "missing fields" }) });
      const { app } = createApp({ geminiClient: createMockGeminiClient(generateContent) });

      const badJson = await request(app)
        .post("/api/gemini/vulnerability-analysis")
        .send(validVulnerabilityPayload);
      expect(badJson.status).toBe(200);
      expect(badJson.body.status).toBe("fallback");
      expect(badJson.body.fallbackReason).toBe("invalid_json");
      expect(badJson.body.analysis.prioritizedActionTimeline.length).toBeGreaterThan(0);

      const badSchema = await request(app)
        .post("/api/gemini/vulnerability-analysis")
        .send(validVulnerabilityPayload);
      expect(badSchema.status).toBe(200);
      expect(badSchema.body.status).toBe("fallback");
      expect(badSchema.body.fallbackReason).toBe("schema_mismatch");
      expect(badSchema.body.analysis.criticalLifelineRiskScore.powerGrid).toBeGreaterThan(0);
    });
  });

  describe("POST /api/gemini/generate-advisories", () => {
    it("returns 200 with advisories when Gemini returns an array or wrapped object", async () => {
      const generateContent = vi
        .fn()
        .mockResolvedValueOnce({ text: JSON.stringify(mockAdvisoriesArray) })
        .mockResolvedValueOnce({ text: JSON.stringify({ advisories: mockAdvisoriesArray }) });
      const { app } = createApp({ geminiClient: createMockGeminiClient(generateContent) });

      const resArray = await request(app)
        .post("/api/gemini/generate-advisories")
        .send(validAdvisoriesPayload);
      expect(resArray.status).toBe(200);
      expect(resArray.body.status).toBe("success");
      expect(resArray.body.advisories).toEqual(mockAdvisoriesArray);

      const resWrapped = await request(app)
        .post("/api/gemini/generate-advisories")
        .send(validAdvisoriesPayload);
      expect(resWrapped.status).toBe(200);
      expect(resWrapped.body.status).toBe("success");
      expect(resWrapped.body.advisories).toEqual(mockAdvisoriesArray);
    });

    it("falls back when Gemini returns a non-array object shape (fixes parsed?.advisories || parsed bug)", async () => {
      const generateContent = vi.fn().mockResolvedValueOnce({
        text: JSON.stringify({ advisories: { invalid: true } }),
      });
      const { app } = createApp({ geminiClient: createMockGeminiClient(generateContent) });

      const res = await request(app)
        .post("/api/gemini/generate-advisories")
        .send(validAdvisoriesPayload);

      expect(res.status).toBe(200);
      expect(res.body.status).toBe("fallback");
      expect(res.body.fallbackReason).toBe("schema_mismatch");
      expect(Array.isArray(res.body.advisories)).toBe(true);
      expect(res.body.advisories).toHaveLength(6);
    });

    it("returns 200 simulated advisories when Gemini client is null", async () => {
      const { app } = createApp({ geminiClient: null });

      const res = await request(app)
        .post("/api/gemini/generate-advisories")
        .send(validAdvisoriesPayload);

      expect(res.status).toBe(200);
      expect(res.body.status).toBe("simulated");
      expect(res.body.advisories).toHaveLength(6);
    });

    it("returns 400 on invalid input payload", async () => {
      const { app } = createApp({ geminiClient: null });

      const res = await request(app)
        .post("/api/gemini/generate-advisories")
        .send({ cyclone: validCyclone, surgeMetrics: { totalWaterLevelMeters: -5 } });

      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/Invalid advisory generation request/i);
    });

    it("returns 429 when rate limit is exceeded", async () => {
      const { app } = createApp({ geminiClient: null, rateLimitMaxRequests: 1 });

      await request(app).post("/api/gemini/generate-advisories").send(validAdvisoriesPayload);
      const limited = await request(app)
        .post("/api/gemini/generate-advisories")
        .send(validAdvisoriesPayload);

      expect(limited.status).toBe(429);
    });

    it("falls back cleanly on Gemini failure and malformed model output", async () => {
      const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
      const generateContent = vi
        .fn()
        .mockRejectedValueOnce(new Error("Network timeout"))
        .mockResolvedValueOnce({ text: "{invalid" })
        .mockResolvedValueOnce({ text: JSON.stringify([{ role: "OnlyRole" }]) });
      const { app } = createApp({ geminiClient: createMockGeminiClient(generateContent) });

      const onError = await request(app)
        .post("/api/gemini/generate-advisories")
        .send(validAdvisoriesPayload);
      expect(onError.status).toBe(200);
      expect(onError.body.status).toBe("fallback");
      expect(onError.body.fallbackReason).toBe("gemini_error");
      expect(onError.body.advisories).toHaveLength(6);

      const onMalformed = await request(app)
        .post("/api/gemini/generate-advisories")
        .send(validAdvisoriesPayload);
      expect(onMalformed.status).toBe(200);
      expect(onMalformed.body.status).toBe("fallback");
      expect(onMalformed.body.fallbackReason).toBe("invalid_json");
      expect(onMalformed.body.advisories).toHaveLength(6);

      const onMismatch = await request(app)
        .post("/api/gemini/generate-advisories")
        .send(validAdvisoriesPayload);
      expect(onMismatch.status).toBe(200);
      expect(onMismatch.body.status).toBe("fallback");
      expect(onMismatch.body.fallbackReason).toBe("schema_mismatch");
      expect(onMismatch.body.advisories).toHaveLength(6);

      errSpy.mockRestore();
    });
  });

  describe("POST /api/gemini/disaster-chat", () => {
    it("returns 200 with AI reply on success", async () => {
      const generateContent = vi.fn().mockResolvedValue({
        text: "Move to the nearest concrete shelter before coastal roads flood.",
      });
      const { app } = createApp({ geminiClient: createMockGeminiClient(generateContent) });

      const res = await request(app).post("/api/gemini/disaster-chat").send(validChatPayload);

      expect(res.status).toBe(200);
      expect(res.body.status).toBe("success");
      expect(res.body.reply).toBe(
        "Move to the nearest concrete shelter before coastal roads flood."
      );
    });

    it("returns 200 simulated reply when Gemini client is null", async () => {
      const { app } = createApp({ geminiClient: null });

      const res = await request(app).post("/api/gemini/disaster-chat").send(validChatPayload);

      expect(res.status).toBe(200);
      expect(res.body.status).toBe("simulated");
      expect(res.body.reply).toContain("CHANDRA");
    });

    it("returns 400 when message is empty or missing", async () => {
      const { app } = createApp({ geminiClient: null });

      const res = await request(app)
        .post("/api/gemini/disaster-chat")
        .send({ ...validChatPayload, message: "   " });

      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/Invalid disaster chat request/i);
    });

    it("returns 429 when rate limit is exceeded", async () => {
      const { app } = createApp({ geminiClient: null, rateLimitMaxRequests: 1 });

      await request(app).post("/api/gemini/disaster-chat").send(validChatPayload);
      const limited = await request(app).post("/api/gemini/disaster-chat").send(validChatPayload);

      expect(limited.status).toBe(429);
    });

    it("falls back cleanly on Gemini error and empty/malformed model output", async () => {
      const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
      const generateContent = vi
        .fn()
        .mockRejectedValueOnce(new Error("Service unavailable"))
        .mockResolvedValueOnce({ text: "   " });
      const { app } = createApp({ geminiClient: createMockGeminiClient(generateContent) });

      const onError = await request(app).post("/api/gemini/disaster-chat").send(validChatPayload);
      expect(onError.status).toBe(200);
      expect(onError.body.status).toBe("fallback");
      expect(onError.body.fallbackReason).toBe("gemini_error");
      expect(onError.body.reply).toContain("Safety Tip");

      const onEmpty = await request(app).post("/api/gemini/disaster-chat").send(validChatPayload);
      expect(onEmpty.status).toBe(200);
      expect(onEmpty.body.status).toBe("fallback");
      expect(onEmpty.body.fallbackReason).toBe("empty_output");
      expect(onEmpty.body.reply).toContain("Safety Tip");

      errSpy.mockRestore();
    });
  });

  describe("POST /api/gemini/forecast-bust-detection", () => {
    it("returns 200 with structured NCMRWF forecast bust analysis on success", async () => {
      const generateContent = vi.fn().mockResolvedValue({
        text: JSON.stringify(mockForecastBustResponse),
      });
      const { app } = createApp({ geminiClient: createMockGeminiClient(generateContent) });

      const res = await request(app)
        .post("/api/gemini/forecast-bust-detection")
        .send(validForecastBustPayload);

      expect(res.status).toBe(200);
      expect(res.body.status).toBe("success");
      expect(res.body.analysis).toEqual(mockForecastBustResponse);
    });

    it("returns 200 simulated analysis when Gemini client is null", async () => {
      const { app } = createApp({ geminiClient: null });

      const res = await request(app)
        .post("/api/gemini/forecast-bust-detection")
        .send(validForecastBustPayload);

      expect(res.status).toBe(200);
      expect(res.body.status).toBe("simulated");
      expect(res.body.analysis.synopticDiagnosis).toContain("Lead Day 5");
    });

    it("returns 400 when leadDay is out of bounds or required fields are missing", async () => {
      const { app } = createApp({ geminiClient: null });

      const res = await request(app)
        .post("/api/gemini/forecast-bust-detection")
        .send({
          scenarioTitle: "Monsoon Depression",
          synopticPhenomenon: "Low pressure",
          leadDay: 15,
          leadHours: 360,
        });

      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/Invalid forecast bust detection request/i);
    });

    it("returns 429 when rate limit is exceeded", async () => {
      const { app } = createApp({ geminiClient: null, rateLimitMaxRequests: 1 });

      await request(app)
        .post("/api/gemini/forecast-bust-detection")
        .send(validForecastBustPayload);
      const limited = await request(app)
        .post("/api/gemini/forecast-bust-detection")
        .send(validForecastBustPayload);

      expect(limited.status).toBe(429);
    });

    it("falls back cleanly on Gemini failure and malformed model output", async () => {
      const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
      const generateContent = vi
        .fn()
        .mockRejectedValueOnce(new Error("API failure"))
        .mockResolvedValueOnce({ text: "plain text not json" })
        .mockResolvedValueOnce({ text: JSON.stringify({ synopticDiagnosis: "incomplete" }) });
      const { app } = createApp({ geminiClient: createMockGeminiClient(generateContent) });

      const onError = await request(app)
        .post("/api/gemini/forecast-bust-detection")
        .send(validForecastBustPayload);
      expect(onError.status).toBe(200);
      expect(onError.body.status).toBe("fallback");
      expect(onError.body.fallbackReason).toBe("gemini_error");
      expect(onError.body.analysis.keyBustDrivers.length).toBeGreaterThan(0);

      const onMalformed = await request(app)
        .post("/api/gemini/forecast-bust-detection")
        .send(validForecastBustPayload);
      expect(onMalformed.status).toBe(200);
      expect(onMalformed.body.status).toBe("fallback");
      expect(onMalformed.body.fallbackReason).toBe("invalid_json");
      expect(onMalformed.body.analysis.keyBustDrivers.length).toBeGreaterThan(0);

      const onMismatch = await request(app)
        .post("/api/gemini/forecast-bust-detection")
        .send(validForecastBustPayload);
      expect(onMismatch.status).toBe(200);
      expect(onMismatch.body.status).toBe("fallback");
      expect(onMismatch.body.fallbackReason).toBe("schema_mismatch");
      expect(onMismatch.body.analysis.operationalRecommendation).toBeTruthy();

      errSpy.mockRestore();
    });
  });
});
