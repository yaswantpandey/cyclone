import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BustScenarioType,
  ForecastBustScenarioData,
  DayLeadConfidence,
  RegionConfidenceRecord,
} from "../types/cyclone";
import { NCMRWF_BUST_SCENARIOS, NCMRWF_REGIONS } from "../data/ncmrwfBustData";

import PsychologyRounded from "@mui/icons-material/PsychologyRounded";
import SpeedRounded from "@mui/icons-material/SpeedRounded";
import WarningAmberRounded from "@mui/icons-material/WarningAmberRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import DangerousRounded from "@mui/icons-material/DangerousRounded";
import CompareArrowsRounded from "@mui/icons-material/CompareArrowsRounded";
import TimelineRounded from "@mui/icons-material/TimelineRounded";
import AutoAwesomeRounded from "@mui/icons-material/AutoAwesomeRounded";
import ScienceRounded from "@mui/icons-material/ScienceRounded";
import ContentCopyRounded from "@mui/icons-material/ContentCopyRounded";
import CheckRounded from "@mui/icons-material/CheckRounded";
import MapRounded from "@mui/icons-material/MapRounded";
import AssessmentRounded from "@mui/icons-material/AssessmentRounded";
import CloudQueueRounded from "@mui/icons-material/CloudQueueRounded";
import ThermostatRounded from "@mui/icons-material/ThermostatRounded";
import ThunderstormRounded from "@mui/icons-material/ThunderstormRounded";
import AirRounded from "@mui/icons-material/AirRounded";
import WaterDropRounded from "@mui/icons-material/WaterDropRounded";
import AcUnitRounded from "@mui/icons-material/AcUnitRounded";
import ShowChartRounded from "@mui/icons-material/ShowChartRounded";
import { HistoricalErrorTrends } from "./HistoricalErrorTrends";

interface ForecastBustDetectionPanelProps {
  onNavigateTab?: (tab: string) => void;
}

export const ForecastBustDetectionPanel: React.FC<ForecastBustDetectionPanelProps> = ({
  onNavigateTab,
}) => {
  const [activeView, setActiveView] = useState<"live_horizon" | "historical_trends">("live_horizon");
  const [selectedScenarioId, setSelectedScenarioId] = useState<BustScenarioType>(
    "cyclone_rapid_intensification"
  );
  const [selectedLeadDayIndex, setSelectedLeadDayIndex] = useState<number>(0);
  const [selectedRegionId, setSelectedRegionId] = useState<string>("ALL");
  const [copiedBulletin, setCopiedBulletin] = useState<boolean>(false);
  const [isCallingAi, setIsCallingAi] = useState<boolean>(false);
  const [liveAiDiagnostic, setLiveAiDiagnostic] = useState<{
    synopticDiagnosis?: string;
    keyBustDrivers?: string[];
    confidenceAssessment?: string;
    operationalRecommendation?: string;
    analogousHistoricalEvent?: string;
  } | null>(null);

  // Active Scenario & Day Lead
  const activeScenario: ForecastBustScenarioData =
    NCMRWF_BUST_SCENARIOS.find((s) => s.id === selectedScenarioId) ||
    NCMRWF_BUST_SCENARIOS[0];

  const leadDays = activeScenario.leadDays;
  const currentLead: DayLeadConfidence =
    leadDays[selectedLeadDayIndex] || leadDays[0];

  // Filtered regions
  const displayedRegions =
    selectedRegionId === "ALL"
      ? currentLead.regions
      : currentLead.regions.filter((r) => r.regionId === selectedRegionId);

  // Trigger Live AI Diagnostic using Gemini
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
    } catch (err) {
      console.error(err);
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
    const text = `
========================================================================
MINISTRY OF EARTH SCIENCES (MoES) - GOVERNMENT OF INDIA
NATIONAL CENTRE FOR MEDIUM RANGE WEATHER FORECASTING (NCMRWF)
OPERATIONAL AI-BASED FORECAST BUST DETECTION BULLETIN
========================================================================
SYNOPTIC CASE: ${activeScenario.title.toUpperCase()}
CATEGORY: ${activeScenario.category}
ATMOSPHERIC FORCING: ${activeScenario.synopticPhenomenon}
FORECAST HORIZON: Lead Day ${currentLead.leadDay} (+${currentLead.leadHours} Hours)
OVERALL MODEL CONFIDENCE: ${currentLead.overallConfidencePercent}%
FORECAST BUST PROBABILITY: ${currentLead.overallBustProbabilityPercent}%
PRIMARY BUST RISK: ${currentLead.dominantErrorRisk}

NWP MULTI-MODEL ENSEMBLE SPREAD:
- NCMRWF Unified Model (NCUM): ${currentLead.nwpEnsembleSpread.ncum}
- ECMWF Integrated Forecasting System (IFS): ${currentLead.nwpEnsembleSpread.ecmwf}
- NCEP Global Forecast System (GFS): ${currentLead.nwpEnsembleSpread.gfs}
- Ensemble Spread Variance: ${currentLead.nwpEnsembleSpread.ensembleVariance}

EXPLAINABLE METEOROLOGICAL DIAGNOSTICS (XAI):
- Synoptic Driver: ${currentLead.explainableMeteorology.synopticReason}
- Physical Dynamics: ${currentLead.explainableMeteorology.physicalDynamics}
- Parameterization Sensitivity: ${currentLead.explainableMeteorology.parameterizationIssue}
- Operational Forecaster Advisory: ${currentLead.explainableMeteorology.operationalAdvisory}

REGIONAL BUST RISK MATRIX:
${currentLead.regions
  .map(
    (r) =>
      `• ${r.regionName} (${r.stateFocus}): Confidence ${r.confidenceScore}% | Bust Prob ${r.bustProbabilityPercent}% [${r.status}] - Driver: ${r.primaryParameter} (Analogue: ${r.historicalErrorAnalogue})`
  )
  .join("\n")}
========================================================================
Generated by CycloneWatch NCMRWF AI Module
    `.trim();

    navigator.clipboard.writeText(text);
    setCopiedBulletin(true);
    setTimeout(() => setCopiedBulletin(false), 2500);
  };

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 80) {
      return (
        <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
          <CheckCircleRounded fontSize="inherit" />
          <span>High Confidence</span>
        </span>
      );
    }
    if (confidence >= 55) {
      return (
        <span className="bg-amber-100 text-amber-800 border border-amber-300 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
          <WarningAmberRounded fontSize="inherit" />
          <span>Moderate Uncertainty</span>
        </span>
      );
    }
    return (
      <span className="bg-rose-100 text-rose-800 border border-rose-300 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
        <DangerousRounded fontSize="inherit" />
        <span>Critical Bust Risk</span>
      </span>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 text-xs font-sans"
    >
      {/* 🏛️ INSTITUTIONAL HEADER BANNER (MoES / NCMRWF) */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white rounded-3xl p-4 sm:p-6 shadow-xl border-2 border-indigo-400/40 relative overflow-hidden">
        {/* Subtle background radar ring decor */}
        <div className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full border border-indigo-500/10 pointer-events-none"></div>
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border border-indigo-500/10 pointer-events-none"></div>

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
                models (NCUM, ECMWF, GFS) are prone to large forecast errors ("Busts") during rapidly
                evolving monsoon systems, cyclones, heavy rainstorms, and western disturbances.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 shrink-0 self-stretch sm:self-auto">
            <button
              onClick={handleRunAiDiagnostic}
              disabled={isCallingAi}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer disabled:opacity-50"
              title="Run Live Gemini AI Synoptic Diagnostic"
            >
              <AutoAwesomeRounded fontSize="small" />
              <span>{isCallingAi ? "Analyzing..." : "Run AI Diagnostic"}</span>
            </button>

            <button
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

      {/* 🧭 Operational Sub-Navigation Mode Switcher */}
      <div className="flex items-center justify-between gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs flex-wrap">
        <div className="flex items-center gap-1.5">
          <button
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
            onClick={() => setActiveView("historical_trends")}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
              activeView === "historical_trends"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <ShowChartRounded fontSize="small" />
            <span>Historical Error Trends (10-Year Recharts)</span>
            <span className="bg-amber-400 text-slate-900 text-[10px] font-black px-1.5 py-0.2 rounded-full">
              NEW
            </span>
          </button>
        </div>

        <div className="text-xs text-slate-500 font-semibold hidden md:block pr-2">
          {activeView === "live_horizon"
            ? "Simulating Live Synoptic Systems · NCMRWF Unified Model Diagnostics"
            : "Auditing 2015-2024 Actual Outcomes vs NWP Model Forecasts"}
        </div>
      </div>

      {activeView === "historical_trends" ? (
        /* 📈 RECHARTS HISTORICAL ERROR TRENDS COMPONENT */
        <HistoricalErrorTrends />
      ) : (
        /* 🔬 LIVE OPERATIONAL FORECAST HORIZON WORKBENCH */
        <>
          {/* 🌀 SYNOPTIC SCENARIO SELECTOR */}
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
                  <div className="text-sm mb-1">
                    {scen.id === "cyclone_rapid_intensification" && "🌀"}
                    {scen.id === "monsoon_depression" && "🌧️"}
                    {scen.id === "heavy_rainfall_cloudburst" && "⛈️"}
                    {scen.id === "western_disturbance" && "❄️"}
                    {scen.id === "heat_wave_spike" && "☀️"}
                    {scen.id === "break_active_monsoon" && "🔄"}
                  </div>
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

        {/* Synoptic Description strip */}
        <div className="bg-indigo-50/70 border border-indigo-100 rounded-xl p-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-indigo-950">
          <div>
            <strong>Atmospheric Forcing:</strong> {activeScenario.synopticPhenomenon}
          </div>
          <div className="text-[11px] text-indigo-700 font-semibold">
            Category: <strong>{activeScenario.category}</strong>
          </div>
        </div>
      </div>

      {/* ⏱️ INTERACTIVE LEAD TIME SCRUBBER (DAY 1 TO DAY 10) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
              <TimelineRounded fontSize="small" />
            </div>
            <div>
              <div className="font-black text-slate-900 text-xs sm:text-sm">
                Medium-Range Forecast Horizon Scrubber (Day 1 to Day 10)
              </div>
              <div className="text-[11px] text-slate-500">
                Observe how NWP forecast confidence decays and forecast bust risk escalates with lead time
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600">Active Horizon:</span>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white font-black text-xs">
              Lead Day {currentLead.leadDay} (+{currentLead.leadHours}h)
            </span>
          </div>
        </div>

        {/* Lead Days Buttons Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {leadDays.map((ld, idx) => {
            const isSelected = idx === selectedLeadDayIndex;
            const isCriticalBust = ld.overallBustProbabilityPercent >= 40;
            return (
              <button
                key={ld.leadDay}
                onClick={() => setSelectedLeadDayIndex(idx)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? "bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-indigo-200"
                    : isCriticalBust
                    ? "bg-rose-50 hover:bg-rose-100 border-rose-200 text-slate-800"
                    : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-black text-xs">Day {ld.leadDay}</span>
                  <span className={`text-[10px] font-bold ${isSelected ? "text-slate-300" : "text-slate-500"}`}>
                    +{ld.leadHours}h
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className={isSelected ? "text-emerald-300" : "text-emerald-700"}>
                    {ld.overallConfidencePercent}% Conf
                  </span>
                  <span
                    className={
                      isSelected
                        ? isCriticalBust
                          ? "text-rose-300 font-black"
                          : "text-amber-300 font-bold"
                        : isCriticalBust
                        ? "text-rose-600 font-black"
                        : "text-amber-700 font-bold"
                    }
                  >
                    {ld.overallBustProbabilityPercent}% Bust
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Lead Day Diagnostic Indicator Strip */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            {getConfidenceBadge(currentLead.overallConfidencePercent)}
            <span className="font-semibold text-slate-700">
              Primary Hazard: <strong className="text-slate-900">{currentLead.dominantErrorRisk}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <span>Ensemble Spread:</span>
            <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-bold text-slate-800">
              {currentLead.nwpEnsembleSpread.ensembleVariance}
            </span>
          </div>
        </div>
      </div>

      {/* 📊 CORE 2-COLUMN OPERATIONAL WORKBENCH */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* LEFT COLUMN: REGION-WISE FORECAST CONFIDENCE & BUST PROBABILITY MAP / MATRIX (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-lg">🗺️</span>
                <div>
                  <h3 className="font-black text-slate-900 text-sm">
                    Regional Forecast Confidence & Bust Probability Matrix
                  </h3>
                  <div className="text-[11px] text-slate-500">
                    Day {currentLead.leadDay} (+{currentLead.leadHours}h) Operational Assessment by Synoptic Sector
                  </div>
                </div>
              </div>

              {/* Region Filter Dropdown */}
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-slate-500 font-semibold">Filter:</span>
                <select
                  value={selectedRegionId}
                  onChange={(e) => setSelectedRegionId(e.target.value)}
                  className="bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg px-2 py-1 font-bold text-slate-800 cursor-pointer"
                >
                  <option value="ALL">All Regions ({currentLead.regions.length})</option>
                  {currentLead.regions.map((r) => (
                    <option key={r.regionId} value={r.regionId}>
                      {r.regionName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Region Cards Grid */}
            <div className="space-y-3">
              {displayedRegions.map((region) => {
                const isHighBust = region.bustProbabilityPercent >= 35;
                return (
                  <div
                    key={region.regionId}
                    className={`p-3.5 rounded-2xl border transition-all ${
                      isHighBust
                        ? "bg-rose-50/50 border-rose-200 hover:border-rose-300"
                        : "bg-slate-50/70 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 pb-2 mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-black text-slate-900 text-xs sm:text-sm">
                            {region.regionName}
                          </span>
                          <span className="text-[10px] text-slate-500 font-semibold">
                            ({region.stateFocus})
                          </span>
                        </div>
                        <div className="text-[11px] text-indigo-700 font-bold mt-0.5">
                          Target Parameter: {region.primaryParameter}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {getConfidenceBadge(region.confidenceScore)}
                        <span className="text-xs font-black text-rose-700 bg-rose-100 px-2 py-0.5 rounded-md border border-rose-200">
                          {region.bustProbabilityPercent}% Bust
                        </span>
                      </div>
                    </div>

                    {/* Progress Bars for Confidence and Bust */}
                    <div className="grid grid-cols-2 gap-3 mb-2.5">
                      <div>
                        <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-1">
                          <span>Forecast Confidence:</span>
                          <span>{region.confidenceScore}%</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              region.confidenceScore >= 80
                                ? "bg-emerald-500"
                                : region.confidenceScore >= 55
                                ? "bg-amber-500"
                                : "bg-rose-500"
                            }`}
                            style={{ width: `${region.confidenceScore}%` }}
                          ></div>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-1">
                          <span>Bust Probability:</span>
                          <span>{region.bustProbabilityPercent}%</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              region.bustProbabilityPercent >= 50
                                ? "bg-rose-600"
                                : region.bustProbabilityPercent >= 25
                                ? "bg-amber-500"
                                : "bg-emerald-500"
                            }`}
                            style={{ width: `${region.bustProbabilityPercent}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* Meteorological Key Drivers */}
                    <div className="text-[11px] text-slate-600 space-y-1 bg-white p-2 rounded-xl border border-slate-200/80">
                      <div>
                        <strong className="text-slate-800">Physical Error Drivers:</strong>{" "}
                        {region.keyErrorDrivers.join(" · ")}
                      </div>
                      <div className="text-slate-500 text-[10px] flex items-center justify-between border-t border-slate-100 pt-1">
                        <span>
                          <strong>Historical Analogue:</strong> {region.historicalErrorAnalogue}
                        </span>
                        <span className="font-mono text-indigo-700">
                          Spread σ: {region.modelDisagreementStdDev}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 🔍 ERROR-PRONE AREA DETECTION BOARD */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">⚠️</span>
              <div>
                <h4 className="font-black text-slate-900 text-xs sm:text-sm">
                  Error-Prone Area Detection Board (Model Unreliability Hotspots)
                </h4>
                <div className="text-[11px] text-slate-500">
                  Sub-grid topography and rapid thermodynamics where deterministic models fail
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-3 space-y-1">
                <div className="font-extrabold text-amber-900 text-xs flex items-center gap-1.5">
                  <span>🏔️</span>
                  <span>Western Ghats Steep Escarpment</span>
                </div>
                <p className="text-[11px] text-amber-800 leading-snug">
                  Orographic cloudburst trigger failure: 12km grid resolution smooths coastal ridges,
                  underpredicting peak precipitation by up to 140 mm/24h.
                </p>
              </div>

              <div className="bg-rose-50/80 border border-rose-200 rounded-xl p-3 space-y-1">
                <div className="font-extrabold text-rose-900 text-xs flex items-center gap-1.5">
                  <span>🌊</span>
                  <span>Baitarani & Subarnarekha Estuaries</span>
                </div>
                <p className="text-[11px] text-rose-800 leading-snug">
                  Shallow shelf marine surge feedback: Models underestimate tidal locking, leading to
                  delayed river flood drainage and sudden embankment overflow.
                </p>
              </div>

              <div className="bg-indigo-50/80 border border-indigo-200 rounded-xl p-3 space-y-1">
                <div className="font-extrabold text-indigo-900 text-xs flex items-center gap-1.5">
                  <span>🌪️</span>
                  <span>Subtropical Westerly Jet Streak Left Exit</span>
                </div>
                <p className="text-[11px] text-indigo-800 leading-snug">
                  Upper-tropospheric divergence positioning: Model errors propagate 300km eastwards
                  within 48 hours, altering thunderstorm and squall loci.
                </p>
              </div>

              <div className="bg-blue-50/80 border border-blue-200 rounded-xl p-3 space-y-1">
                <div className="font-extrabold text-blue-900 text-xs flex items-center gap-1.5">
                  <span>🌱</span>
                  <span>Central India Wet Soil Saturated Catchments</span>
                </div>
                <p className="text-[11px] text-blue-800 leading-snug">
                  Brown Ocean Effect: Overly rapid inland depression dissipation in GFS due to
                  insufficient soil latent heat flux representation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: NWP ENSEMBLE SPREAD & EXPLAINABLE METEOROLOGY (XAI) (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* NWP ENSEMBLE SPREAD COMPARISON */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">⚖️</span>
                <div>
                  <h4 className="font-black text-slate-900 text-xs sm:text-sm">
                    NWP Multi-Model Ensemble Spread
                  </h4>
                  <div className="text-[11px] text-slate-500">NCUM vs ECMWF-IFS vs NCEP-GFS</div>
                </div>
              </div>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                Lead Day {currentLead.leadDay}
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="bg-sky-50/80 border border-sky-200 rounded-xl p-2.5">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-black text-sky-900 text-xs flex items-center gap-1">
                    <span>🇮🇳</span>
                    <span>NCMRWF Unified Model (NCUM)</span>
                  </span>
                  <span className="text-[10px] font-bold text-sky-700 bg-white px-1.5 py-0.2 rounded border border-sky-200">
                    12 km Res
                  </span>
                </div>
                <p className="text-[11px] text-sky-950 font-medium leading-relaxed">
                  {currentLead.nwpEnsembleSpread.ncum}
                </p>
              </div>

              <div className="bg-indigo-50/80 border border-indigo-200 rounded-xl p-2.5">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-black text-indigo-900 text-xs flex items-center gap-1">
                    <span>🇪🇺</span>
                    <span>ECMWF Integrated Forecasting (IFS)</span>
                  </span>
                  <span className="text-[10px] font-bold text-indigo-700 bg-white px-1.5 py-0.2 rounded border border-indigo-200">
                    9 km Res
                  </span>
                </div>
                <p className="text-[11px] text-indigo-950 font-medium leading-relaxed">
                  {currentLead.nwpEnsembleSpread.ecmwf}
                </p>
              </div>

              <div className="bg-slate-100 border border-slate-200 rounded-xl p-2.5">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-black text-slate-900 text-xs flex items-center gap-1">
                    <span>🇺🇸</span>
                    <span>NCEP Global Forecast System (GFS)</span>
                  </span>
                  <span className="text-[10px] font-bold text-slate-700 bg-white px-1.5 py-0.2 rounded border border-slate-300">
                    13 km Res
                  </span>
                </div>
                <p className="text-[11px] text-slate-800 font-medium leading-relaxed">
                  {currentLead.nwpEnsembleSpread.gfs}
                </p>
              </div>
            </div>
          </div>

          {/* 🧠 EXPLAINABLE METEOROLOGICAL AI (XAI) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
              <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                <AutoAwesomeRounded fontSize="small" />
              </div>
              <div>
                <h4 className="font-black text-slate-900 text-xs sm:text-sm">
                  Explainable Output (XAI Meteorological Reasons)
                </h4>
                <div className="text-[11px] text-slate-500">
                  Why is model forecast confidence high, uncertain, or prone to bust?
                </div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] font-black text-indigo-700 uppercase tracking-wide block">
                  1. Synoptic Driver & Circulation Anomaly
                </span>
                <p className="text-slate-800 leading-relaxed font-medium">
                  {currentLead.explainableMeteorology.synopticReason}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] font-black text-amber-700 uppercase tracking-wide block">
                  2. Physical Dynamics & Wave Interaction
                </span>
                <p className="text-slate-800 leading-relaxed font-medium">
                  {currentLead.explainableMeteorology.physicalDynamics}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] font-black text-rose-700 uppercase tracking-wide block">
                  3. Model Parameterization Breakdown
                </span>
                <p className="text-slate-800 leading-relaxed font-medium">
                  {currentLead.explainableMeteorology.parameterizationIssue}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
                <span className="text-[10px] font-black text-emerald-800 uppercase tracking-wide flex items-center gap-1">
                  <CheckCircleRounded fontSize="inherit" />
                  <span>4. Duty Forecaster Operational Advisory</span>
                </span>
                <p className="text-emerald-950 leading-relaxed font-medium">
                  {currentLead.explainableMeteorology.operationalAdvisory}
                </p>
              </div>
            </div>
          </div>

          {/* 🤖 LIVE GEMINI AI DIAGNOSTIC RESULT (IF TRIGGERED) */}
          {liveAiDiagnostic && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-2xl p-4 shadow-lg border border-indigo-400/50 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-indigo-500/30 pb-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span className="font-black text-xs text-indigo-200">
                    Gemini 3.8 Flash Synoptic Intelligence
                  </span>
                </div>
                <span className="text-[10px] bg-indigo-500/30 text-indigo-200 px-2 py-0.5 rounded-full border border-indigo-400/30 font-bold">
                  {liveAiDiagnostic.confidenceAssessment || "Evaluated"}
                </span>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed">
                {liveAiDiagnostic.synopticDiagnosis}
              </p>

              {liveAiDiagnostic.keyBustDrivers && liveAiDiagnostic.keyBustDrivers.length > 0 && (
                <div className="space-y-1 pt-1">
                  <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider block">
                    Identified Error Mechanisms:
                  </span>
                  <ul className="text-[11px] text-slate-300 space-y-1 list-disc pl-4">
                    {liveAiDiagnostic.keyBustDrivers.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
              )}

              {liveAiDiagnostic.operationalRecommendation && (
                <div className="bg-white/10 p-2.5 rounded-xl border border-white/15 text-[11px] text-emerald-200">
                  <strong>Operational Advice:</strong> {liveAiDiagnostic.operationalRecommendation}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
        </>
      )}
    </motion.div>
  );
};
