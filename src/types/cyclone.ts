export type CycloneCategory =
  | "Deep Depression"
  | "Cyclonic Storm (CS)"
  | "Severe Cyclonic Storm (SCS)"
  | "Very Severe Cyclonic Storm (VSCS)"
  | "Extremely Severe Cyclonic Storm (ESCS)"
  | "Super Cyclonic Storm (SuCS)";

export interface TrackPoint {
  timeOffsetHours: number; // e.g., -24, -12, 0 (current), +6, +12, +24
  lat: number;
  lng: number;
  windSpeedKmph: number;
  centralPressureHpa: number;
  coneRadiusKm: number;
  label: string;
  isLandfall?: boolean;
}

export interface WindRadii {
  r34Km: number; // Gale force winds (34 kt / 63 kmph)
  r50Km: number; // Storm force winds (50 kt / 93 kmph)
  r64Km: number; // Hurricane/Destructive force winds (64 kt / 119 kmph)
}

export interface CycloneSystem {
  id: string;
  name: string;
  basin: string;
  category: CycloneCategory;
  centralPressureHpa: number;
  maxWindSpeedKmph: number;
  gustsKmph: number;
  forwardSpeedKmph: number;
  headingDeg: number;
  landfallEstimateHours: number;
  landfallZone: string;
  currentPosition: [number, number];
  trackHistory: TrackPoint[];
  forecastTrack: TrackPoint[];
  windRadii: WindRadii;
  satelliteImageUrl?: string;
  synopticOverview: string;
}

export interface GEELayer {
  id: string;
  name: string;
  satellite: "Sentinel-1 SAR" | "Sentinel-2 MSI" | "SRTM / NASADEM" | "Landsat-8/9 SST" | "IMD Doppler Radar";
  description: string;
  badge: string;
  enabled: boolean;
  opacity: number;
  colorScale: string[];
  unit: string;
}

export interface SurgeMetrics {
  peakSurgeMeters: number;
  astronomicalTideMeters: number;
  totalWaterLevelMeters: number;
  inlandPenetrationKm: number;
  bathymetryShelfDepthMeters: number;
  tidalPhase: "Spring High Tide" | "Neap High Tide" | "Ebb Tide";
  highestRiskSectors: { sector: string; surgeM: number; risk: "Extreme" | "Severe" | "Moderate" }[];
}

export interface RiverBasinAlert {
  river: string;
  stationName: string;
  district: string;
  state: string;
  coordinates: [number, number]; // [lat, lng]
  currentLevelM: number;
  dangerLevelM: number;
  highestFloodLevelM: number;
  trend: "Rising" | "Falling" | "Steady";
  status: "Breaching" | "Critical" | "Warning" | "Normal";
  isRedZone: boolean;
  groundIssues: string[]; // "kaha pe kya dikkat hai"
  maroonedVillagesCount: number;
  affectedPopulation: number;
  rescueAction: string;
}

export interface RedAlertZone {
  id: string;
  zoneName: string;
  district: string;
  state: string;
  status: "RED ALERT" | "ORANGE WATCH" | "HIGH ALERT";
  severity: "Extreme Flooding" | "River Breach & Flash Flood" | "Tidal Saline Inundation";
  riversInvolved: string[];
  keyIssues: string;
  affectedBlocks: string[];
  coordinates: [number, number][]; // Polygon coordinates
  evacuatedPeople: number;
  ndrfTeams: number;
}

export interface RainfallMetrics {
  cumulativeRainfallMm: number;
  peakRateMmPerHour: number;
  soilSaturationPercent: number;
  riverBasinAlerts: RiverBasinAlert[];
  flashFloodChokePoints: { location: string; elevationM: number; riskLevel: "Critical" | "High"; issues?: string }[];
  redAlertZones?: RedAlertZone[];
  totalBreachingRiversCount?: number;
  totalMaroonedPeople?: number;
}

export type InfrastructureType = "power_substation" | "arterial_highway" | "hospital_shelter" | "water_facility" | "telecom_tower";

export interface InfrastructureAsset {
  id: string;
  name: string;
  type: InfrastructureType;
  coordinates: [number, number];
  elevationM: number;
  distanceToCoastKm: number;
  capacityOrRating: string;
  riskLevel: "CRITICAL" | "HIGH" | "MODERATE" | "HARDENED";
  inundationDepthM: number;
  windImpactRating: string;
  hardeningAction: string;
  isHardened: boolean;
  notes: string;
}

export interface ParametricTrigger {
  id: string;
  parameter: string;
  threshold: string;
  currentObserved: string;
  status: "TRIGGERED" | "PRIMED" | "MONITORING";
  payoutAmountUsd: number;
  verificationSource: string;
}

export interface ParametricInsurancePolicy {
  policyNumber: string;
  insuredEntity: string;
  totalLiquidityPoolUsd: number;
  triggers: ParametricTrigger[];
  disbursedAmountUsd: number;
  claimStatus: "APPROVED - IMMEDIATE PAYOUT" | "PRIMED FOR LANDFALL" | "STANDBY";
  payoutAllocation: { category: string; amountUsd: number; percentage: number }[];
}

export interface EarlyWarningAdvisory {
  role: string;
  priority: "CRITICAL" | "URGENT" | "HIGH";
  timeframe: string;
  subject: string;
  keyDirectives: string[];
  fullDispatchText: string;
  broadcastSnippet: string;
  language: string;
}

export interface OfflineActionTask {
  id: string;
  category: "EVACUATION" | "GRID HARDENING" | "HEALTH & SHELTER" | "LOGISTICS" | "COMMS";
  timeframe: "T-24h" | "T-12h" | "T-6h" | "Landfall" | "Post-Landfall";
  task: string;
  assignedTo: string;
  completed: boolean;
  completedAt?: string;
  isCrucial: boolean;
}

export interface OutboxRadioMessage {
  id: string;
  timestamp: string;
  recipient: string;
  frequencyOrChannel: string;
  content: string;
  status: "TRANSMITTED" | "QUEUED_OFFLINE" | "FAILED";
  priority: "FLASH" | "IMMEDIATE" | "PRIORITY";
}

export type ExperienceMode = "family" | "forecaster";

export type DashboardTab =
  | "family-home"
  | "geospatial"
  | "3d-vortex"
  | "bust-detection"
  | "surge"
  | "rainfall"
  | "infrastructure"
  | "parametric"
  | "advisories"
  | "offline-coordination";

// NCMRWF / MoES Forecast Bust Detection System Types
export type BustScenarioType =
  | "cyclone_rapid_intensification"
  | "monsoon_depression"
  | "heavy_rainfall_cloudburst"
  | "western_disturbance"
  | "heat_wave_spike"
  | "break_active_monsoon";

export interface RegionConfidenceRecord {
  regionId: string;
  regionName: string;
  stateFocus: string;
  confidenceScore: number; // 0 - 100%
  bustProbabilityPercent: number; // 0 - 100%
  status: "HIGH CONFIDENCE" | "MODERATE UNCERTAINTY" | "CRITICAL BUST RISK";
  primaryParameter: string; // e.g. "Precipitation Accumulation", "Max 2m Temp", "Wind Field / Vorticity"
  modelDisagreementStdDev: number; // in relevant units or sigma
  historicalErrorAnalogue: string;
  keyErrorDrivers: string[];
  coordinates: [number, number]; // [lat, lng]
}

export interface DayLeadConfidence {
  leadDay: number; // 1 to 10
  leadHours: number; // 24 to 240
  overallConfidencePercent: number;
  overallBustProbabilityPercent: number;
  dominantErrorRisk: string;
  regions: RegionConfidenceRecord[];
  nwpEnsembleSpread: {
    ncum: string; // NCMRWF Unified Model
    ecmwf: string;
    gfs: string;
    ensembleVariance: "Low" | "Moderate" | "High" | "Extreme Spread";
  };
  explainableMeteorology: {
    synopticReason: string;
    physicalDynamics: string;
    parameterizationIssue: string;
    operationalAdvisory: string;
  };
}

export interface ForecastBustScenarioData {
  id: BustScenarioType;
  title: string;
  category: string;
  description: string;
  synopticPhenomenon: string;
  criticalLeadThresholdDay: number;
  highRiskRegions: string[];
  leadDays: DayLeadConfidence[];
}

export interface GeminiRiskAnalysis {
  executiveSummary: string;
  criticalLifelineRiskScore: {
    powerGrid: number;
    arterialRoads: number;
    medicalShelters: number;
    waterTreatment: number;
  };
  prioritizedActionTimeline: {
    timeWindow: string;
    action: string;
  }[];
  parametricTriggerNote: string;
}
