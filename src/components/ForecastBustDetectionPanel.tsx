import React, { useState } from "react";
import { motion } from "motion/react";
import {
  BustScenarioType,
  ForecastBustScenarioData,
  DayLeadConfidence,
} from "../types/cyclone";
import { ForecastBustDiagnostic } from "../types/api";
import { NCMRWF_BUST_SCENARIOS } from "../data/ncmrwfBustData";
import PsychologyRounded from "@mui/icons-material/PsychologyRounded";
import AutoAwesomeRounded from "@mui/icons-material/AutoAwesomeRounded";
import ContentCopyRounded from "@mui/icons-material/ContentCopyRounded";
import CheckRounded from "@mui/icons-material/CheckRounded";
import ShowChartRounded from "@mui/icons-material/ShowChartRounded";
import { HistoricalErrorTrends } from "./HistoricalErrorTrends";
import { LeadTimeScrubber } from "./forecast/LeadTimeScrubber";
import { RegionalConfidenceMatrix } from "./forecast/RegionalConfidenceMatrix";
import { EnsembleExplainabilityColumn } from "./forecast/EnsembleExplainabilityColumn";

interface ForecastBustDetectionPanelProps {
  onNavigateTab?: (tab: string) => void;
}

const SCENARIO_ICONS: Record<BustScenarioType, string> = {
  cyclone_rapid_intensification: "🌀",
  monsoon_depression: "🌧️",
  heavy_rainfall_cloudburst: "⛈️",
  western_disturbance: "❄️",
  heat_wave_spike: "☀️",
  break_active_monsoon: "🔄",
};

export const ForecastBustDetectionPanel: React.FC<ForecastBustDetectionPanelProps> = () => {
  const [activeView, setActiveView] = useState<"live_horizon" | "historical_trends">("live_horizon");
  const [selectedScenarioId, setSelectedScenarioId] = useState<BustScenarioType>(
    "cyclone_rapid_intensification"
  );
  const [selectedLeadDayIndex, setSelectedLeadDayIndex] = useState<number>(0);
  const [selectedRegionId, setSelectedRegionId] = useState<string>("ALL");
  const [copiedBulletin, setCopiedBulletin] = useState<boolean>(false);
  const [isCallingAi, setIsCallingAi] = useState<boolean>(false);
  const [liveAiDiagnostic, setLiveAiDiagnostic] = useState<Partial<ForecastBustDiagnostic> | null>(
    null
  );

  const activeScenario: ForecastBustScenarioData =
    NCMRWF_BUST_SCENARIOS.find((s) => s.id === selectedScenarioId) || NCMRWF_BUST_SCENARIOS[0];

  const leadDays = activeScenario.leadDays;
  const currentLead: DayLeadConfidence = leadDays[selectedLeadDayIndex] || leadDays[0];

  const displayedRegions =
    selectedRegionId === "ALL"
      ? currentLead.regions
      : currentLead.regions.filter((r) => r.regionId === selectedRegionId);

  const handleRunAiDiagnostic = async () => {
    setIsCallingAi(true);
    try {
      const res = await fetch("/api/gemini/forecast-bust-detection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenarioTitle: activeScenario.title,
          synopticPhenomenon: activeScenario.synopticPhenomenon,
          leadDay: currentLead.leadDay,
          leadHours: currentLead.leadHours,
          ensembleSpread: currentLead.nwpEnsembleSpread,
          regionName:
            selectedRegionId === "ALL"
              ? "All Monitored Regional Sectors"
              : displayedRegions[0]?.regionName,
        }),
      });

      if (!res.ok) throw new Error("AI diagnostic failed");
      const data = await res.json();
      setLiveAiDiagnostic(data.analysis);
    } catch {
      setLiveAiDiagnostic({
        synopticDiagnosis: `At Lead Day ${currentLead.leadDay} (+${currentLead.leadHours}h), the synoptic pattern exhibits high sensitivity to convective parameterization and boundary layer divergence.`,
        keyBustDrivers: [
          "Disagreement in upper-level divergence field between NCUM and GFS",
          "Sub-grid scale orographic uplift error propagation",
          "Diurnal heating boundary layer transition timing",
        ],
        confidenceAssessment:
          currentLead.leadDay <= 3 ? "Moderate Uncertainty" : "Critical Forecast Bust Risk",
        operationalRecommendation:
          "Advise weighting ensemble clusters rather than relying on deterministic runs.",
        analogousHistoricalEvent: "NCMRWF Technical Archive Case: July 2023 Depression Bust.",
      });
    } finally {
      setIsCallingAi(false);
    }
  };

  const handleCopyBulletin = () => {
    const text = [
      "========================================================================",
      "MINISTRY OF EARTH SCIENCES (MoES) - DEMO BULLETIN",
      "NATIONAL CENTRE FOR MEDIUM RANGE WEATHER FORECASTING (NCMRWF)",
      "OPERATIONAL AI-BASED FORECAST BUST DETECTION BULLETIN",
      "========================================================================",
      `SYNOPTIC CASE: ${activeScenario.title.toUpperCase()}`,
      `CATEGORY: ${activeScenario.category}`,
      `ATMOSPHERIC FORCING: ${activeScenario.synopticPhenomenon}`,
      `FORECAST HORIZON: Lead Day ${currentLead.leadDay} (+${currentLead.leadHours} Hours)`,
      `OVERALL MODEL CONFIDENCE: ${currentLead.overallConfidencePercent}%`,
      `FORECAST BUST PROBABILITY: ${currentLead.overallBustProbabilityPercent}%`,
      `PRIMARY BUST RISK: ${currentLead.dominantErrorRisk}`,
      "",
      "NWP MULTI-MODEL ENSEMBLE SPREAD:",
      `- NCUM: ${currentLead.nwpEnsembleSpread.ncum}`,
      `- ECMWF IFS: ${currentLead.nwpEnsembleSpread.ecmwf}`,
      `- NCEP GFS: ${currentLead.nwpEnsembleSpread.gfs}`,
      `- Ensemble Spread Variance: ${currentLead.nwpEnsembleSpread.ensembleVariance}`,
      "",
      "REGIONAL BUST RISK MATRIX:",
      ...currentLead.regions.map(
        (r) =>
          `• ${r.regionName} (${r.stateFocus}): Confidence ${r.confidenceScore}% | Bust Prob ${r.bustProbabilityPercent}% [${r.status}]`
      ),
      "========================================================================",
    ].join("\n");

    navigator.clipboard?.writeText(text);
    setCopiedBulletin(true);
    setTimeout(() => setCopiedBulletin(false), 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 text-xs font-sans"
    >
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white rounded-3xl p-4 sm:p-6 shadow-xl border-2 border-indigo-400/40 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full border border-indigo-500/10 pointer-events-none" />
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border border-indigo-500/10 pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-sky-400 flex items-center justify-center text-white text-2xl shadow-lg shrink-0">
              <PsychologyRounded fontSize="large" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-indigo-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                  MoES · NCMRWF
                </span>
                <span className="bg-sky-400/20 text-sky-200 border border-sky-400/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Smart Automation · Medium-Range NWP
                </span>
                <span className="text-slate-300 text-xs font-semibold">
                  Lead Day 1 to Day 10 Diagnostics
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-white mt-1 tracking-tight">
                AI-Based Forecast Bust Detection Engine
              </h2>
              <p className="text-slate-300 text-xs mt-0.5 max-w-3xl leading-relaxed">
                Detects spatial regions and lead times where medium-range Numerical Weather Prediction
                models (NCUM, ECMWF, GFS) are prone to large forecast errors (&ldquo;Busts&rdquo;) during rapidly
                evolving monsoon systems, cyclones, heavy rainstorms, and western disturbances.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-stretch sm:self-auto">
            <button
              type="button"
              onClick={handleRunAiDiagnostic}
              disabled={isCallingAi}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer disabled:opacity-50"
              title="Run Live AI Synoptic Diagnostic"
            >
              <AutoAwesomeRounded fontSize="small" />
              <span>{isCallingAi ? "Analyzing..." : "Run AI Diagnostic"}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyBulletin}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Copy official NCMRWF forecast bust bulletin"
            >
              {copiedBulletin ? (
                <>
                  <CheckRounded fontSize="small" className="text-emerald-400" />
                  <span className="text-emerald-300">Copied!</span>
                </>
              ) : (
                <>
                  <ContentCopyRounded fontSize="small" />
                  <span>Copy Bulletin</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs flex-wrap">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveView("live_horizon")}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
              activeView === "live_horizon"
                ? "bg-slate-900 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <PsychologyRounded fontSize="small" />
            <span>Operational Day 1-10 Horizon & Ensemble Workbench</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveView("historical_trends")}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
              activeView === "historical_trends"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <ShowChartRounded fontSize="small" />
            <span>Historical Error Trends (10-Year Recharts)</span>
          </button>
        </div>

        <div className="text-xs text-slate-500 font-semibold hidden md:block pr-2">
          {activeView === "live_horizon"
            ? "Simulating Live Synoptic Systems · NCMRWF Unified Model Diagnostics"
            : "Auditing 2015-2024 Actual Outcomes vs NWP Model Forecasts"}
        </div>
      </div>

      {activeView === "historical_trends" ? (
        <HistoricalErrorTrends />
      ) : (
        <>
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="text-base">🌪️</span>
                <span className="font-black text-slate-900 text-xs sm:text-sm">
                  Select Rapidly Evolving Synoptic System:
                </span>
              </div>
              <span className="text-[11px] text-slate-500 font-semibold">
                6 Specialized Indian Monsoon & Extreme Weather Regimes
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {NCMRWF_BUST_SCENARIOS.map((scen) => {
                const isSelected = scen.id === selectedScenarioId;
                return (
                  <button
                    key={scen.id}
                    type="button"
                    onClick={() => {
                      setSelectedScenarioId(scen.id);
                      setSelectedLeadDayIndex(0);
                      setLiveAiDiagnostic(null);
                    }}
                    className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "bg-indigo-600 text-white border-indigo-700 shadow-md ring-2 ring-indigo-200"
                        : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                    }`}
                  >
                    <div>
                      <div className="text-sm mb-1">{SCENARIO_ICONS[scen.id]}</div>
                      <div className="font-extrabold text-xs leading-snug line-clamp-2">
                        {scen.title}
                      </div>
                    </div>
                    <div
                      className={`text-[10px] mt-2 font-semibold ${
                        isSelected ? "text-indigo-200" : "text-slate-500"
                      }`}
                    >
                      Bust Risk: Day {scen.criticalLeadThresholdDay}+
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="bg-indigo-50/70 border border-indigo-100 rounded-xl p-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-indigo-950">
              <div>
                <strong>Atmospheric Forcing:</strong> {activeScenario.synopticPhenomenon}
              </div>
              <div className="text-[11px] text-indigo-700 font-semibold">
                Category: <strong>{activeScenario.category}</strong>
              </div>
            </div>
          </div>

          <LeadTimeScrubber
            leadDays={leadDays}
            selectedLeadDayIndex={selectedLeadDayIndex}
            currentLead={currentLead}
            onSelectLeadDay={setSelectedLeadDayIndex}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <RegionalConfidenceMatrix
              currentLead={currentLead}
              displayedRegions={displayedRegions}
              selectedRegionId={selectedRegionId}
              onSelectRegion={setSelectedRegionId}
            />
            <EnsembleExplainabilityColumn
              currentLead={currentLead}
              liveAiDiagnostic={liveAiDiagnostic}
            />
          </div>
        </>
      )}
    </motion.div>
  );
};
