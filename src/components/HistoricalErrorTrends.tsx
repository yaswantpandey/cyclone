import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  Cell,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from "recharts";
import {
  HISTORICAL_ERROR_DATA,
  HistoricalYearRecord,
  RegionHistoricalData,
} from "../data/historicalErrorData";

import TimelineRounded from "@mui/icons-material/TimelineRounded";
import TrendingDownRounded from "@mui/icons-material/TrendingDownRounded";
import WarningAmberRounded from "@mui/icons-material/WarningAmberRounded";
import DangerousRounded from "@mui/icons-material/DangerousRounded";
import AssessmentRounded from "@mui/icons-material/AssessmentRounded";
import BarChartRounded from "@mui/icons-material/BarChartRounded";
import ShowChartRounded from "@mui/icons-material/ShowChartRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import FilterListRounded from "@mui/icons-material/FilterListRounded";
import ContentCopyRounded from "@mui/icons-material/ContentCopyRounded";
import CheckRounded from "@mui/icons-material/CheckRounded";

interface HistoricalErrorTrendsProps {
  initialRegionId?: string;
  onSelectEvent?: (record: HistoricalYearRecord) => void;
}

export const HistoricalErrorTrends: React.FC<HistoricalErrorTrendsProps> = ({
  initialRegionId = "EAST_ODISHA",
  onSelectEvent,
}) => {
  const [selectedRegionKey, setSelectedRegionKey] = useState<string>(initialRegionId);
  const [viewMode, setViewMode] = useState<"dual_comparison" | "error_residual" | "bust_severity">(
    "dual_comparison"
  );
  const [activeEventModal, setActiveEventModal] = useState<HistoricalYearRecord | null>(null);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  const activeData: RegionHistoricalData =
    HISTORICAL_ERROR_DATA[selectedRegionKey] || HISTORICAL_ERROR_DATA["EAST_ODISHA"];

  // Format data for Recharts
  const chartData = activeData.records.map((r) => ({
    year: r.year,
    name: `${r.year}`,
    eventName: r.eventName,
    forecast: r.forecastValue,
    actual: r.actualValue,
    errorDelta: r.errorDelta,
    absError: Math.abs(r.errorDelta),
    isBust: r.isBust,
    bustSeverity: r.bustSeverity,
    nwpModel: r.nwpModel,
    primaryCause: r.primaryCause,
    dangerThreshold: activeData.dangerThreshold,
    // Severity numeric score for visualization
    severityScore:
      r.bustSeverity === "Severe Forecast Failure"
        ? 3
        : r.bustSeverity === "Major Bust"
        ? 2
        : r.bustSeverity === "Minor Divergence"
        ? 1
        : 0,
  }));

  const handleCopySummary = () => {
    const text = `
NCMRWF 10-YEAR HISTORICAL FORECAST BUST REPORT (2015-2024)
Region: ${activeData.regionName}
Target Metric: ${activeData.metricLabel} (${activeData.unit})
Total Recorded Busts: ${activeData.summary.totalBusts} of 10 events
Mean Absolute Error (MAE): ${activeData.summary.meanAbsoluteError} ${activeData.unit}
Max Recorded Bust: ${activeData.summary.maxErrorRecord.year} ${activeData.summary.maxErrorRecord.event} (Error: +${activeData.summary.maxErrorRecord.error} ${activeData.unit})
10-Year Skill Improvement: +${activeData.summary.tenYearImprovementPercent}% reduction in model departure
    `.trim();

    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  // Custom Glassmorphism Tooltip for Recharts
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data: HistoricalYearRecord = payload[0].payload;
      return (
        <div className="bg-slate-900/95 backdrop-blur-md border border-indigo-400/40 rounded-2xl p-3.5 shadow-2xl text-white text-xs max-w-[280px] space-y-2">
          <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
            <span className="font-black text-indigo-300 text-sm">{data.year}</span>
            <span
              className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                data.bustSeverity === "Severe Forecast Failure"
                  ? "bg-rose-600 text-white"
                  : data.bustSeverity === "Major Bust"
                  ? "bg-amber-600 text-white"
                  : data.bustSeverity === "Minor Divergence"
                  ? "bg-sky-600 text-white"
                  : "bg-emerald-600 text-white"
              }`}
            >
              {data.bustSeverity}
            </span>
          </div>

          <div>
            <div className="font-extrabold text-white text-xs">{data.eventName}</div>
            <div className="text-[10px] text-slate-300">
              Model: <strong className="text-sky-300">{data.nwpModel}</strong> · Lead: +{data.leadTimeHours}h
            </div>
          </div>

          <div className="bg-white/10 p-2 rounded-xl grid grid-cols-2 gap-2 text-[11px]">
            <div>
              <span className="text-slate-400 block text-[10px]">NWP Forecast:</span>
              <span className="font-black text-sky-300">
                {data.forecastValue} {activeData.unit}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Actual Outcome:</span>
              <span className="font-black text-emerald-300">
                {data.actualValue} {activeData.unit}
              </span>
            </div>
          </div>

          <div className="text-[11px] text-amber-200">
            <strong>Error Residual:</strong>{" "}
            {data.errorDelta > 0 ? `+${data.errorDelta}` : data.errorDelta} {activeData.unit}
          </div>

          <p className="text-[10px] text-slate-300 italic border-t border-white/10 pt-1.5 leading-snug">
            "{data.primaryCause}"
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-5 text-slate-800">
      {/* 🧭 HEADER & REGION SELECTION TOOLBAR */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white flex items-center justify-center text-xl shadow-md shrink-0">
            <TimelineRounded fontSize="medium" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-indigo-100 text-indigo-800 border border-indigo-200 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                10-Year Recharts Telemetry
              </span>
              <span className="text-xs font-bold text-slate-500">2015 – 2024 Archive</span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 mt-0.5 tracking-tight">
              Historical Forecast Bust Trends vs. Actual Weather Outcomes
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Visualizing past medium-range model errors, unpredicted surges, and AI skill improvement
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {/* View Mode Toggle */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            <button
              onClick={() => setViewMode("dual_comparison")}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1 ${
                viewMode === "dual_comparison"
                  ? "bg-white text-indigo-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              title="Compare Forecast vs Actual Values"
            >
              <ShowChartRounded fontSize="inherit" />
              <span className="hidden sm:inline">Forecast vs Actual</span>
            </button>
            <button
              onClick={() => setViewMode("error_residual")}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1 ${
                viewMode === "error_residual"
                  ? "bg-white text-indigo-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              title="View Error Residuals & Departures"
            >
              <BarChartRounded fontSize="inherit" />
              <span className="hidden sm:inline">Error Residuals</span>
            </button>
          </div>

          <button
            onClick={handleCopySummary}
            className="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Copy 10-year statistical summary"
          >
            {copiedSummary ? (
              <>
                <CheckRounded fontSize="small" className="text-emerald-600" />
                <span className="text-emerald-700">Copied!</span>
              </>
            ) : (
              <>
                <ContentCopyRounded fontSize="small" />
                <span>Copy Summary</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 🗺️ REGION FILTER CHIPS */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        <span className="text-xs font-bold text-slate-500 flex items-center gap-1 shrink-0">
          <FilterListRounded fontSize="small" />
          Region:
        </span>
        {Object.values(HISTORICAL_ERROR_DATA).map((reg) => {
          const isSelected = reg.regionId === selectedRegionKey;
          return (
            <button
              key={reg.regionId}
              onClick={() => setSelectedRegionKey(reg.regionId)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 border ${
                isSelected
                  ? "bg-indigo-600 text-white border-indigo-700 shadow-xs"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
              }`}
            >
              {reg.regionName}
            </button>
          );
        })}
      </div>

      {/* 📈 10-YEAR STATISTICAL KPI CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-3.5 space-y-1">
          <div className="text-[10px] font-bold text-rose-700 uppercase tracking-wide flex items-center gap-1">
            <DangerousRounded fontSize="inherit" />
            <span>Recorded Major Busts</span>
          </div>
          <div className="text-2xl font-black text-rose-950">
            {activeData.summary.totalBusts}{" "}
            <span className="text-xs font-bold text-rose-700">/ 10 Years</span>
          </div>
          <div className="text-[10px] text-rose-700 font-semibold">
            Departure &gt; {activeData.bustThresholdDelta} {activeData.unit}
          </div>
        </div>

        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-3.5 space-y-1">
          <div className="text-[10px] font-bold text-amber-700 uppercase tracking-wide flex items-center gap-1">
            <AssessmentRounded fontSize="inherit" />
            <span>Mean Absolute Error (MAE)</span>
          </div>
          <div className="text-2xl font-black text-amber-950">
            {activeData.summary.meanAbsoluteError}{" "}
            <span className="text-xs font-bold text-amber-700">{activeData.unit}</span>
          </div>
          <div className="text-[10px] text-amber-700 font-semibold">10-Year Average Model Delta</div>
        </div>

        <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-3.5 space-y-1">
          <div className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide flex items-center gap-1">
            <TrendingDownRounded fontSize="inherit" />
            <span>Skill Improvement Trend</span>
          </div>
          <div className="text-2xl font-black text-emerald-950">
            +{activeData.summary.tenYearImprovementPercent}%
          </div>
          <div className="text-[10px] text-emerald-700 font-semibold">
            Error reduction 2015 vs 2024
          </div>
        </div>

        <div className="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-3.5 space-y-1">
          <div className="text-[10px] font-bold text-indigo-700 uppercase tracking-wide flex items-center gap-1">
            <WarningAmberRounded fontSize="inherit" />
            <span>Worst Historical Bust</span>
          </div>
          <div className="text-xl font-black text-indigo-950 truncate">
            +{activeData.summary.maxErrorRecord.error} {activeData.unit}
          </div>
          <div className="text-[10px] text-indigo-700 font-semibold truncate">
            {activeData.summary.maxErrorRecord.year} · {activeData.summary.maxErrorRecord.event}
          </div>
        </div>
      </div>

      {/* 📊 RECHARTS VISUALIZATION CANVAS */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="font-black text-slate-900 text-xs sm:text-sm">
              {viewMode === "dual_comparison"
                ? `NWP Forecast Predicted vs. Actual Observed (${activeData.metricLabel})`
                : `Forecast Error Residuals (Actual - Forecast Departure in ${activeData.unit})`}
            </span>
            <span className="text-[11px] text-slate-500 block">
              Hover over data points to inspect synoptic drivers and root cause autopsies
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-sky-500"></span>
              <span className="text-slate-600 font-bold">NWP Forecast</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
              <span className="text-slate-600 font-bold">Actual Outcome</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500"></span>
              <span className="text-slate-600 font-bold">Bust Event</span>
            </div>
          </div>
        </div>

        {/* Recharts Container */}
        <div className="w-full h-80 pt-2">
          <ResponsiveContainer width="100%" height={320}>
            {viewMode === "dual_comparison" ? (
              <ComposedChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="year"
                  stroke="#64748b"
                  tick={{ fontSize: 11, fontWeight: 700 }}
                  tickLine={false}
                />
                <YAxis
                  stroke="#64748b"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  unit={` ${activeData.unit}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />

                {/* Danger threshold reference line */}
                <ReferenceLine
                  y={activeData.dangerThreshold}
                  stroke="#f43f5e"
                  strokeDasharray="4 4"
                  label={{
                    value: `Danger: ${activeData.dangerThreshold} ${activeData.unit}`,
                    fill: "#e11d48",
                    fontSize: 10,
                    position: "insideTopRight",
                  }}
                />

                {/* Shaded confidence spread area */}
                <Area
                  type="monotone"
                  dataKey="actual"
                  fill="#10b981"
                  fillOpacity={0.12}
                  stroke="none"
                  name="Observed Inundation"
                />

                {/* Forecast Line */}
                <Line
                  type="monotone"
                  dataKey="forecast"
                  stroke="#0284c7"
                  strokeWidth={2.5}
                  dot={{ r: 4, stroke: "#0284c7", strokeWidth: 2, fill: "#ffffff" }}
                  activeDot={{ r: 6, fill: "#0284c7" }}
                  name="NWP Model Forecast"
                />

                {/* Actual Outcome Line */}
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  dot={(props: any) => {
                    const { cx, cy, payload } = props;
                    if (payload.isBust) {
                      return (
                        <circle
                          key={`dot-${payload.year}`}
                          cx={cx}
                          cy={cy}
                          r={6}
                          fill="#ef4444"
                          stroke="#ffffff"
                          strokeWidth={2}
                          className="animate-pulse cursor-pointer"
                        />
                      );
                    }
                    return (
                      <circle
                        key={`dot-${payload.year}`}
                        cx={cx}
                        cy={cy}
                        r={4}
                        fill="#10b981"
                        stroke="#ffffff"
                        strokeWidth={1.5}
                      />
                    );
                  }}
                  activeDot={{ r: 7, fill: "#10b981" }}
                  name="Actual Weather Outcome"
                />
              </ComposedChart>
            ) : (
              <ComposedChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="year"
                  stroke="#64748b"
                  tick={{ fontSize: 11, fontWeight: 700 }}
                  tickLine={false}
                />
                <YAxis
                  stroke="#64748b"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  unit={` ${activeData.unit}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />

                <ReferenceLine y={0} stroke="#94a3b8" />
                <ReferenceLine
                  y={activeData.bustThresholdDelta}
                  stroke="#dc2626"
                  strokeDasharray="4 4"
                  label={{
                    value: `Major Bust (+${activeData.bustThresholdDelta} ${activeData.unit})`,
                    fill: "#dc2626",
                    fontSize: 10,
                    position: "insideTopRight",
                  }}
                />

                <Bar
                  dataKey="errorDelta"
                  name="Forecast Departure (Actual - Forecast)"
                  fill="#6366f1"
                  radius={[4, 4, 0, 0]}
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.isBust
                          ? "#ef4444"
                          : Math.abs(entry.errorDelta) > 40
                          ? "#f59e0b"
                          : "#10b981"
                      }
                    />
                  ))}
                </Bar>
              </ComposedChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* 📜 HISTORICAL BUST EVENT AUDIT LOG (10-YEAR CASE STUDIES) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">📋</span>
            <h4 className="font-black text-slate-900 text-xs sm:text-sm">
              10-Year Synoptic Event Autopsy & Error Log
            </h4>
          </div>
          <span className="text-xs text-slate-500">
            Click on any event for meteorological parameterization breakdown
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeData.records.map((rec) => {
            return (
              <div
                key={rec.year}
                onClick={() => setActiveEventModal(rec)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer hover:shadow-xs space-y-2 ${
                  rec.isBust
                    ? "bg-rose-50/40 border-rose-200 hover:border-rose-400"
                    : "bg-slate-50/70 border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-slate-900 text-xs">{rec.year}</span>
                      <span className="font-extrabold text-slate-800 text-xs truncate max-w-[170px]">
                        {rec.eventName}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-500 font-semibold mt-0.5">
                      System: <strong>{rec.synopticSystem}</strong> · Model: <strong>{rec.nwpModel}</strong>
                    </div>
                  </div>

                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase shrink-0 ${
                      rec.bustSeverity === "Severe Forecast Failure"
                        ? "bg-rose-600 text-white"
                        : rec.bustSeverity === "Major Bust"
                        ? "bg-amber-600 text-white"
                        : rec.bustSeverity === "Minor Divergence"
                        ? "bg-sky-600 text-white"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {rec.bustSeverity}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] bg-white p-2 rounded-xl border border-slate-200/80">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Model Forecast:</span>
                    <span className="font-bold text-sky-700">
                      {rec.forecastValue} {activeData.unit}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Actual Outcome:</span>
                    <span className="font-bold text-emerald-700">
                      {rec.actualValue} {activeData.unit}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Error Delta:</span>
                    <span
                      className={`font-black ${
                        rec.isBust ? "text-rose-600" : "text-slate-700"
                      }`}
                    >
                      {rec.errorDelta > 0 ? `+${rec.errorDelta}` : rec.errorDelta} {activeData.unit}
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-600 leading-snug line-clamp-2">
                  <strong className="text-slate-700">Root Cause:</strong> {rec.primaryCause}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 🔍 MODAL: EVENT DEEP-DIVE AUTOPSY */}
      <AnimatePresence>
        {activeEventModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-5 space-y-4 text-slate-800"
            >
              <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                      {activeEventModal.year} Synoptic Autopsy
                    </span>
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${
                        activeEventModal.isBust
                          ? "bg-rose-100 text-rose-800 border border-rose-300"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {activeEventModal.bustSeverity}
                    </span>
                  </div>
                  <h4 className="text-base font-black text-slate-900 mt-1">
                    {activeEventModal.eventName}
                  </h4>
                </div>

                <button
                  onClick={() => setActiveEventModal(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 grid grid-cols-3 gap-2 text-center text-xs">
                <div>
                  <div className="text-[10px] text-slate-400 font-semibold">Forecast</div>
                  <div className="font-black text-sky-700 text-base">
                    {activeEventModal.forecastValue} {activeData.unit}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-semibold">Actual</div>
                  <div className="font-black text-emerald-700 text-base">
                    {activeEventModal.actualValue} {activeData.unit}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-semibold">Error Residual</div>
                  <div className="font-black text-rose-600 text-base">
                    {activeEventModal.errorDelta > 0
                      ? `+${activeEventModal.errorDelta}`
                      : activeEventModal.errorDelta}{" "}
                    {activeData.unit}
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="font-bold text-slate-900">Synoptic Weather Regime:</span>
                  <p className="text-slate-600">{activeEventModal.synopticSystem}</p>
                </div>
                <div>
                  <span className="font-bold text-slate-900">Evaluating NWP Model & Horizon:</span>
                  <p className="text-slate-600">
                    {activeEventModal.nwpModel} Operational Run at +{activeEventModal.leadTimeHours}h Lead Time
                  </p>
                </div>
                <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-amber-950">
                  <span className="font-black block mb-0.5">Physical Cause of Forecast Bust:</span>
                  <p className="leading-relaxed">{activeEventModal.primaryCause}</p>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-100">
                <button
                  onClick={() => setActiveEventModal(null)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  Close Autopsy
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
