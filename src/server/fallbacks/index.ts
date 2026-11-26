import type {
  AdvisoryItemOutput,
  ForecastBustOutput,
  VulnerabilityAnalysisOutput,
} from "../schemas";

export interface FallbackCycloneInput {
  name?: string;
  category?: string;
  maxWindSpeedKmph?: number;
  landfallEstimateHours?: number;
  landfallZone?: string;
}

export interface FallbackSurgeInput {
  totalWaterLevelMeters?: number;
  peakSurgeMeters?: number;
  inlandPenetrationKm?: number;
}

export interface FallbackRainInput {
  cumulativeRainfallMm?: number;
  soilSaturationPercent?: number;
}

export interface FallbackForecastBustInput {
  scenarioTitle?: string;
  synopticPhenomenon?: string;
  leadDay?: number;
  leadHours?: number;
  regionName?: string;
}

export function generateFallbackAnalysis(
  cyclone?: FallbackCycloneInput,
  surge?: FallbackSurgeInput,
  _rain?: FallbackRainInput,
  _infra?: unknown
): VulnerabilityAnalysisOutput {
  const isSuper = Boolean(cyclone?.category?.includes("Super"));
  const isExtreme = Boolean(cyclone?.category?.includes("Extremely"));

  return {
    executiveSummary: `Cyclone ${cyclone?.name || "Chandra"} is a strong storm with winds around ${cyclone?.maxWindSpeedKmph ?? 185} km/h approaching the coast in about ${cyclone?.landfallEstimateHours ?? 18} hours. Seawater is pushed inland up to +${surge?.totalWaterLevelMeters ?? 5.5}m above normal, so families near the beach should move to community shelters early. Follow official IMD and NDMA instructions, and call 112 in an emergency.`,
    criticalLifelineRiskScore: {
      powerGrid: isSuper ? 92 : isExtreme ? 85 : 78,
      arterialRoads: isSuper ? 88 : isExtreme ? 82 : 74,
      medicalShelters: isSuper ? 60 : isExtreme ? 50 : 40,
      waterTreatment: isSuper ? 82 : isExtreme ? 72 : 65,
    },
    prioritizedActionTimeline: [
      {
        timeWindow: "18 Hours Before Storm",
        action:
          "Pack your family safety bag: drinking water, flashlights, warm blankets, medicines, and phone power banks.",
      },
      {
        timeWindow: "12 Hours Before Storm",
        action:
          "Move to an official cyclone shelter or higher ground away from beaches and tidal rivers before roads flood.",
      },
      {
        timeWindow: "6 Hours Before Storm",
        action:
          "Expect precautionary power shutoffs near floodwater. Keep flashlights ready and stay away from electrical poles.",
      },
      {
        timeWindow: "During the Storm",
        action:
          "Stay indoors away from glass windows—even if winds briefly calm during the eye. Never walk or drive through floodwater.",
      },
      {
        timeWindow: "After Storm Passes",
        action:
          "Wait for the official IMD/NDMA all-clear before going outside, and stay clear of downed power lines.",
      },
    ],
    parametricTriggerNote:
      "Demo model note: In a parametric relief trigger scenario, confirmed high winds unlock pre-arranged emergency liquidity for clean drinking water, dry rations, and shelter blankets.",
  };
}

export function generateFallbackAdvisories(
  cyclone?: FallbackCycloneInput,
  surge?: FallbackSurgeInput,
  _rain?: FallbackRainInput
): AdvisoryItemOutput[] {
  const stormName = cyclone?.name || "Chandra";
  const waterLevel = surge?.totalWaterLevelMeters ?? 5.2;

  return [
    {
      role: "Families & Neighbors",
      priority: "CRITICAL",
      timeframe: "12 to 18 Hours Before",
      subject: `Family Storm Prep Guide for Cyclone ${stormName}`,
      keyDirectives: [
        "Pack a 3-day supply of fresh drinking water, non-perishable snacks, essential medicines, and baby food",
        "Charge flashlights, power banks, and mobile phones fully; keep a battery radio tuned to official bulletins",
        "If you live near the beach or a tidal river, move to an official cyclone shelter early",
        "Keep pets indoors in a safe carrier or sheltered room with food and water bowls",
      ],
      fullDispatchText: `Family Safety Guide: Cyclone ${stormName} may bring coastal water rise up to +${waterLevel}m above normal. Follow official IMD and NDMA advisories, and call 112 if you need urgent assistance.`,
      broadcastSnippet: `Cyclone ${stormName} alert: Move to high-ground shelters early. Pack clean water & flashlights. Follow IMD/NDMA updates; dial 112 for emergencies.`,
      language: "English / Hindi",
    },
    {
      role: "Rescue Helpers & Volunteers",
      priority: "CRITICAL",
      timeframe: "12 Hours Before Landfall",
      subject: "Rescue Helper Guide: Safe Boat Stations & Checkpoints",
      keyDirectives: [
        "Stage rescue boats and medical vans on high ground above projected surge levels",
        "Check road-clearing equipment fuel and personal flotation gear before winds intensify",
        "Keep VHF radios charged and coordinate with District Disaster Management Authority (DDMA)",
        "Prepare community shelters with clean drinking water, blankets, and accessible ramps",
      ],
      fullDispatchText:
        "Volunteer Team Briefing: Coordinate all movements with official NDRF/ODRAF and district authorities. Never enter fast-moving floodwater without proper rescue gear.",
      broadcastSnippet:
        "Volunteer teams staging at elevated shelters. Coordinate with DDMA/NDRF and keep emergency line 112 accessible.",
      language: "English / Hindi",
    },
    {
      role: "Power & Light Teams",
      priority: "URGENT",
      timeframe: "6 Hours Before Landfall",
      subject: "Power Safety & Neighborhood Lighting Plan",
      keyDirectives: [
        "Safely de-energize flooded coastal feeders to prevent electrical hazards",
        "Verify hospital and water-station backup generators and fuel reserves",
        "Park repair crews on high ground to restore lines safely after official all-clear",
        "Remind residents: Never touch downed power lines or enter standing water near poles",
      ],
      fullDispatchText:
        "Power Safety Update: Precautionary power shutdowns in coastal flood zones protect residents from electrical shock during storm surge.",
      broadcastSnippet:
        "Coastal feeders may switch off before landfall for safety. Charge phones and flashlights now; stay away from fallen wires.",
      language: "English / Regional",
    },
    {
      role: "Health & Shelter Caretakers",
      priority: "HIGH",
      timeframe: "12 Hours Before Landfall",
      subject: "Shelter Health, Clean Water & Comfort Supplies",
      keyDirectives: [
        "Move vulnerable patients and essential medicines to upper floors above flood lines",
        "Stock potable water, ORS packets, bandages, and basic first-aid supplies",
        "Prepare quiet rest areas for elders, infants, and children inside shelters",
        "Ensure backup power generators have sufficient fuel and safe outdoor ventilation",
      ],
      fullDispatchText:
        "Shelter Health Notice: Ensure every multi-purpose cyclone shelter has clean water, first aid, and verified emergency contact numbers (112 / NDMA 1078).",
      broadcastSnippet:
        "Cyclone shelters stocked with clean water and first aid. Follow local authority guidance to reach your nearest shelter safely.",
      language: "English / Regional",
    },
    {
      role: "Community Radio Announcement",
      priority: "CRITICAL",
      timeframe: "Hourly Radio Broadcast",
      subject: "Weather Bulletin for Coastal Residents",
      keyDirectives: [
        "Stay indoors in a sturdy concrete building away from glass windows and tin roofs",
        "Keep a battery-powered radio tuned to All India Radio / IMD bulletins",
        "Stay away from beaches, sea walls, and swollen rivers until official all-clear",
        "Do NOT go outside during the calm cyclone 'Eye'—strong winds return rapidly from the opposite direction",
      ],
      fullDispatchText: `Community Radio Broadcast: Cyclone ${stormName} is bringing strong winds and high waves. Remain indoors in a sturdy structure or designated shelter until IMD and local authorities issue the official all-clear.`,
      broadcastSnippet: `Cyclone ${stormName} alert: Stay indoors away from windows—do not go out during the calm eye. Follow IMD/NDMA updates.`,
      language: "Bilingual (English + Hindi)",
    },
    {
      role: "Emergency Relief Fund",
      priority: "URGENT",
      timeframe: "Demo Parametric Simulation",
      subject: "Community Emergency Fund: Pre-Landfall Support Model (Demo)",
      keyDirectives: [
        "Simulated wind threshold check models rapid pre-landfall relief liquidity",
        "Prioritizes clean drinking water, dry rations, and medical supplies at shelters",
        "Illustrates how parametric triggers reduce post-disaster payout delays",
        "Demo scenario data—verify official state relief distributions via DDMA/SDMA",
      ],
      fullDispatchText:
        "Demo Parametric Relief Update: Illustrates how pre-agreed weather thresholds can unlock emergency funds for food, potable water, and shelter supplies before landfall.",
      broadcastSnippet:
        "Demo relief model: Pre-positioned shelter supplies prioritized for drinking water, dry rations, and medical kits.",
      language: "English",
    },
  ];
}

export function generateFallbackChatReply(
  cyclone?: FallbackCycloneInput,
  surge?: FallbackSurgeInput,
  mode: "simulated" | "fallback" = "simulated"
): string {
  if (mode === "fallback") {
    return "Safety Tip: Stay indoors inside a sturdy concrete building away from glass windows—even if the wind suddenly calms during the cyclone eye. Never walk or drive through floodwater or touch downed power lines. Keep a 3-day water supply and flashlight ready, follow official IMD/NDMA updates, and dial 112 in an emergency.";
  }

  const stormName = cyclone?.name || "Chandra";
  const peakSurge = surge?.peakSurgeMeters ?? surge?.totalWaterLevelMeters ?? 3.5;
  const landfallHours = cyclone?.landfallEstimateHours ?? 18;

  return `Safety guidance for Cyclone ${stormName} (Demo scenario): Coastal water may rise +${peakSurge}m as the storm nears land in ${landfallHours} hours. Move to an official cyclone shelter or higher ground early before roads flood, never walk or drive through floodwater, and stay indoors even if the calm eye passes overhead. Always follow official IMD/NDMA bulletins and dial 112 for emergencies.`;
}

export function generateFallbackForecastBust(
  params?: FallbackForecastBustInput,
  mode: "simulated" | "fallback" = "simulated"
): ForecastBustOutput {
  const leadDay = params?.leadDay ?? 5;
  const leadHours = params?.leadHours ?? leadDay * 24;
  const scenarioTitle = params?.scenarioTitle || "Medium-Range Synoptic System";

  if (mode === "fallback") {
    return {
      synopticDiagnosis:
        "Atmospheric predictability decays non-linearly beyond Day 4 due to convective feedback and boundary layer sensitivity.",
      keyBustDrivers: [
        "Convective parameterization trigger sensitivity",
        "Mid-latitude westerly trough interaction with tropical easterlies",
        "Orographic gravity wave drag resolution",
      ],
      confidenceAssessment: "Moderate Uncertainty",
      operationalRecommendation:
        "Rely on multi-model ensemble consensus and track anomaly spreads alongside official IMD/NCMRWF operational bulletins.",
      analogousHistoricalEvent: "NCMRWF Synoptic Study Archive (Monsoon Systems).",
    };
  }

  return {
    synopticDiagnosis: `At Lead Day ${leadDay} (${leadHours}h), the ${scenarioTitle} shows pronounced sensitivity to baroclinic shear and upper-level divergence. NWP models (NCUM vs ECMWF vs GFS) diverge primarily along the regional gradient.`,
    keyBustDrivers: [
      "Sub-grid convective parameterization breakdown during rapid diurnal heating",
      "Discrepancy in upper-tropospheric jet streak positioning and vorticity advection",
      "Boundary-layer moisture convergence disagreement between GFS and ECMWF",
    ],
    confidenceAssessment:
      leadDay <= 2
        ? "High Operational Reliability"
        : leadDay <= 4
        ? "Moderate Uncertainty - Ensemble Consensus Recommended"
        : "Critical Forecast Bust Risk - Probabilistic Guidance Only",
    operationalRecommendation: `For Day ${leadDay}, prioritize ensemble cluster weighting over single deterministic model runs. Issue confidence bounds alongside official IMD/NCMRWF bulletins.`,
    analogousHistoricalEvent:
      "Similar to July 2023 Central India depression track divergence (NCMRWF Technical Bulletin 2023/04).",
  };
}
