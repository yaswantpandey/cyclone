import type {
  EarlyWarningAdvisory,
  GeminiRiskAnalysis,
} from "./cyclone";

export type ApiResponseStatus = "success" | "simulated" | "fallback";

export type FallbackReason =
  | "empty_output"
  | "invalid_json"
  | "schema_mismatch"
  | "gemini_error"
  | "timeout";

export interface HealthResponse {
  status: "ok";
  geminiConfigured: boolean;
  model: string;
  timestamp: string;
}

export interface CycloneSummaryPayload {
  name: string;
  category: string;
  maxWindSpeedKmph: number;
  landfallEstimateHours: number;
  landfallZone?: string;
}

export interface SurgeMetricsPayload {
  totalWaterLevelMeters: number;
  peakSurgeMeters?: number;
  inlandPenetrationKm?: number;
}

export interface RainfallMetricsPayload {
  cumulativeRainfallMm: number;
  soilSaturationPercent?: number;
}

export interface InfrastructureStatsPayload {
  substationsAtRisk?: number;
  arteriesAtRisk?: number;
  sheltersInZone?: number;
}

export interface VulnerabilityAnalysisRequestBody {
  cyclone: CycloneSummaryPayload;
  surgeMetrics: SurgeMetricsPayload;
  rainfallMetrics: RainfallMetricsPayload;
  infrastructureStats?: InfrastructureStatsPayload;
  infrastructure?: unknown[];
  geeLayersActive?: unknown;
}

export interface VulnerabilityAnalysisResponseBody {
  status: ApiResponseStatus;
  fallbackReason?: FallbackReason;
  analysis: GeminiRiskAnalysis;
  cached?: boolean;
}

export interface GenerateAdvisoriesRequestBody {
  cyclone: CycloneSummaryPayload;
  surgeMetrics: SurgeMetricsPayload;
  rainfallMetrics: RainfallMetricsPayload;
  infrastructure?: unknown[];
}

export interface GenerateAdvisoriesResponseBody {
  status: ApiResponseStatus;
  fallbackReason?: FallbackReason;
  advisories: EarlyWarningAdvisory[];
  cached?: boolean;
}

export interface DisasterChatRequestBody {
  message: string;
  cyclone: CycloneSummaryPayload;
  surgeMetrics: SurgeMetricsPayload;
  rainfallMetrics: RainfallMetricsPayload;
}

export interface DisasterChatResponseBody {
  status: ApiResponseStatus;
  fallbackReason?: FallbackReason;
  reply: string;
  cached?: boolean;
}

export interface ForecastBustRequestBody {
  scenarioTitle: string;
  synopticPhenomenon: string;
  leadDay: number;
  leadHours: number;
  ensembleSpread?: {
    ncum?: string;
    ecmwf?: string;
    gfs?: string;
    ensembleVariance?: unknown;
  };
  regionName?: string;
}

export interface ForecastBustDiagnostic {
  synopticDiagnosis: string;
  keyBustDrivers: string[];
  confidenceAssessment: string;
  operationalRecommendation: string;
  analogousHistoricalEvent: string;
}

export interface ForecastBustResponseBody {
  status: ApiResponseStatus;
  fallbackReason?: FallbackReason;
  analysis: ForecastBustDiagnostic;
  cached?: boolean;
}

export interface ApiErrorResponse {
  error: string;
  requestId?: string;
}
