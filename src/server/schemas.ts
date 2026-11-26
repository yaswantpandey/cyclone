import { z } from "zod";

export const cycloneInputSchema = z
  .object({
    name: z.string().trim().min(1, "Cyclone name is required").max(120),
    category: z.string().trim().min(1, "Cyclone category is required").max(120),
    maxWindSpeedKmph: z.number().finite().min(0).max(450),
    landfallEstimateHours: z.number().finite().min(0).max(240),
    landfallZone: z.string().trim().max(240).optional(),
  })
  .passthrough();

export const surgeMetricsInputSchema = z
  .object({
    totalWaterLevelMeters: z.number().finite().min(0).max(50),
    peakSurgeMeters: z.number().finite().min(0).max(40).optional(),
    inlandPenetrationKm: z.number().finite().min(0).max(100).optional(),
  })
  .passthrough();

export const rainfallMetricsInputSchema = z
  .object({
    cumulativeRainfallMm: z.number().finite().min(0).max(5000),
    soilSaturationPercent: z.number().finite().min(0).max(100).optional(),
  })
  .passthrough();

export const infrastructureStatsInputSchema = z
  .object({
    substationsAtRisk: z.number().int().min(0).max(10000).optional(),
    arteriesAtRisk: z.number().int().min(0).max(10000).optional(),
    sheltersInZone: z.number().int().min(0).max(10000).optional(),
  })
  .passthrough()
  .optional();

export const vulnerabilityAnalysisRequestSchema = z.object({
  cyclone: cycloneInputSchema,
  surgeMetrics: surgeMetricsInputSchema,
  rainfallMetrics: rainfallMetricsInputSchema,
  infrastructureStats: infrastructureStatsInputSchema,
  infrastructure: z.array(z.unknown()).max(100).optional(),
  geeLayersActive: z.unknown().optional(),
});

export const generateAdvisoriesRequestSchema = z.object({
  cyclone: cycloneInputSchema,
  surgeMetrics: surgeMetricsInputSchema,
  rainfallMetrics: rainfallMetricsInputSchema,
  infrastructure: z.array(z.unknown()).max(100).optional(),
});

export const disasterChatRequestSchema = z.object({
  message: z.string().trim().min(1, "Message cannot be empty").max(1000),
  cyclone: cycloneInputSchema,
  surgeMetrics: surgeMetricsInputSchema,
  rainfallMetrics: rainfallMetricsInputSchema,
});

export const forecastBustDetectionRequestSchema = z.object({
  scenarioTitle: z.string().trim().min(1, "Scenario title is required").max(300),
  synopticPhenomenon: z.string().trim().min(1, "Synoptic phenomenon is required").max(500),
  leadDay: z.number().int().min(1).max(10),
  leadHours: z.number().finite().min(1).max(240),
  ensembleSpread: z
    .object({
      ncum: z.string().max(400).optional(),
      ecmwf: z.string().max(400).optional(),
      gfs: z.string().max(400).optional(),
      ensembleVariance: z.unknown().optional(),
    })
    .passthrough()
    .optional(),
  regionName: z.string().trim().max(200).optional(),
});

export const vulnerabilityAnalysisOutputSchema = z.object({
  executiveSummary: z.string().trim().min(1),
  criticalLifelineRiskScore: z.object({
    powerGrid: z.number().finite().min(0).max(100),
    arterialRoads: z.number().finite().min(0).max(100),
    medicalShelters: z.number().finite().min(0).max(100),
    waterTreatment: z.number().finite().min(0).max(100),
  }),
  prioritizedActionTimeline: z
    .array(
      z.object({
        timeWindow: z.string().trim().min(1),
        action: z.string().trim().min(1),
      })
    )
    .min(1),
  parametricTriggerNote: z.string().trim().min(1),
});

export const advisoryItemOutputSchema = z.object({
  role: z.string().trim().min(1),
  priority: z.enum(["CRITICAL", "URGENT", "HIGH"]),
  timeframe: z.string().trim().min(1),
  subject: z.string().trim().min(1),
  keyDirectives: z.array(z.string().trim().min(1)).min(1),
  fullDispatchText: z.string().trim().min(1),
  broadcastSnippet: z.string().trim().min(1),
  language: z.string().trim().min(1),
});

/**
 * Accepts either a strict array of advisory items or `{ advisories: [...] }`
 * and always normalizes to a non-empty typed array (rejecting non-array shapes).
 */
export const advisoriesOutputSchema = z
  .union([
    z.array(advisoryItemOutputSchema).min(1),
    z.object({
      advisories: z.array(advisoryItemOutputSchema).min(1),
    }),
  ])
  .transform((val): AdvisoryItemOutput[] => (Array.isArray(val) ? val : val.advisories));

export const forecastBustOutputSchema = z.object({
  synopticDiagnosis: z.string().trim().min(1),
  keyBustDrivers: z.array(z.string().trim().min(1)).min(1),
  confidenceAssessment: z.string().trim().min(1),
  operationalRecommendation: z.string().trim().min(1),
  analogousHistoricalEvent: z.string().trim().min(1),
});

export type VulnerabilityAnalysisRequest = z.infer<typeof vulnerabilityAnalysisRequestSchema>;
export type GenerateAdvisoriesRequest = z.infer<typeof generateAdvisoriesRequestSchema>;
export type DisasterChatRequest = z.infer<typeof disasterChatRequestSchema>;
export type ForecastBustDetectionRequest = z.infer<typeof forecastBustDetectionRequestSchema>;
export type VulnerabilityAnalysisOutput = z.infer<typeof vulnerabilityAnalysisOutputSchema>;
export type AdvisoryItemOutput = z.infer<typeof advisoryItemOutputSchema>;
export type ForecastBustOutput = z.infer<typeof forecastBustOutputSchema>;

/**
 * Safely strips optional markdown JSON fences and parses JSON strings.
 * Returns null if the input is empty or not valid JSON.
 */
export function parseJsonSafe(raw: string | null | undefined): unknown | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const fencedMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  const candidate = fencedMatch ? fencedMatch[1].trim() : trimmed;

  try {
    return JSON.parse(candidate);
  } catch {
    return null;
  }
}

export function formatZodError(error: z.ZodError): Array<{ field: string; message: string }> {
  return error.issues.map((issue) => ({
    field: issue.path.length > 0 ? issue.path.join(".") : "body",
    message: issue.message,
  }));
}
