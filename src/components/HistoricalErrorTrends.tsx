import React, { useMemo, useState } from "react";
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
import FilterListRounded from "@mui/icons-material/FilterListRounded";
import ContentCopyRounded from "@mui/icons-material/ContentCopyRounded";
import CheckRounded from "@mui/icons-material/CheckRounded";
import {
  HistoricalChartDatum,
  HistoricalErrorChart,
} from "./historical/HistoricalErrorChart";
import { HistoricalEventGrid } from "./historical/HistoricalEventGrid";
import { EventAutopsyModal } from "./historical/EventAutopsyModal";

interface HistoricalErrorTrendsProps {
  initialRegionId?: string;
  onSelectEvent?: (record: HistoricalYearRecord) => void;
}

export const HistoricalErrorTrends: React.FC<HistoricalErrorTrendsProps> = ({
  initialRegionId = "EAST_ODISHA",
  onSelectEvent,
}) => {
  const [selectedRegionKey, setSelectedRegionKey] = useState<string>(initialRegionId);
  const [viewMode, setViewMode] = useState<"dual_comparison" | "error_residual">("dual_comparison");
  const [showDataTable, setShowDataTable] = useState<boolean>(false);
  const [activeEventModal, setActiveEventModal] = useState<HistoricalYearRecord | null>(null);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  const activeData: RegionHistoricalData =
    HISTORICAL_ERROR_DATA[selectedRegionKey] || HISTORICAL_ERROR_DATA["EAST_ODISHA"];

  const chartData: HistoricalChartDatum[] = useMemo(
    () =>
      activeData.records.map((r) => ({
        year: r.year,
        name: `${r.year}`,
        eventName: r.eventName,
        forecastValue: r.forecastValue,
        actualValue: r.actualValue,
        forecast: r.forecastValue,
        actual: r.actualValue,
        errorDelta: r.errorDelta,
        absError: Math.abs(r.errorDelta),
        isBust: r.isBust,
        bustSeverity: r.bustSeverity,
        nwpModel: r.nwpModel,
        leadTimeHours: r.leadTimeHours,
        primaryCause: r.primaryCause,
        dangerThreshold: activeData.dangerThreshold,
      })),
    [activeData]
  );

  const handleCopySummary = () => {
    const text = [
      "NCMRWF 10-YEAR HISTORICAL FORECAST BUST REPORT (2015-2024)",
      `Region: ${activeData.regionName}`,
      `Target Metric: ${activeData.metricLabel} (${activeData.unit})`,
      `Total Recorded Busts: ${activeData.summary.totalBusts} of 10 events`,
      `Mean Absolute Error (MAE): ${activeData.summary.meanAbsoluteError} ${activeData.unit}`,
      `Max Recorded Bust: ${activeData.summary.maxErrorRecord.year} ${activeData.summary.maxErrorRecord.event} (Error: +${activeData.summary.maxErrorRecord.error} ${activeData.unit})`,
      `10-Year Skill Improvement: +${activeData.summary.tenYearImprovementPercent}% reduction in model departure`,
    ].join("\n");

    navigator.clipboard?.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  const handleEventClick = (rec: HistoricalYearRecord) => {
    setActiveEventModal(rec);
    onSelectEvent?.(rec);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-5 text-slate-800">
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

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            <button
              type="button"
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
              type="button"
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
            type="button"
            aria-expanded={showDataTable}
            onClick={() => setShowDataTable((prev) => !prev)}
            className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 text-xs font-bold transition-colors cursor-pointer"
          >
            {showDataTable ? "Hide Data Table" : "Show Data Table"}
          </button>

          <button
            type="button"
            onClick={handleCopySummary}
            className="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Copy 10-year statistical summary"
          >
            {copiedSummary ? (
              <>
                <CheckRounded fontSize="small" className="text-emerald-700" />
                <span className="text-emerald-800">Copied!</span>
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
              type="button"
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
          <div className="text-[10px] text-emerald-700 font-semibold">Error reduction 2015 vs 2024</div>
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

      <HistoricalErrorChart activeData={activeData} chartData={chartData} viewMode={viewMode} />

      {showDataTable && (
        <div className="overflow-x-auto bg-slate-50 rounded-2xl border border-slate-200 p-3">
          <table className="w-full text-left border-collapse text-xs">
            <caption className="text-left font-bold text-slate-900 pb-2">
              {activeData.regionName} — 10-Year Historical Forecast vs Actual ({activeData.unit}, Demo Archive)
            </caption>
            <thead>
              <tr className="border-b border-slate-300 text-slate-800">
                <th scope="col" className="py-2 px-2 font-bold">Year</th>
                <th scope="col" className="py-2 px-2 font-bold">Event</th>
                <th scope="col" className="py-2 px-2 font-bold">Forecast ({activeData.unit})</th>
                <th scope="col" className="py-2 px-2 font-bold">Actual ({activeData.unit})</th>
                <th scope="col" className="py-2 px-2 font-bold">Error Delta</th>
                <th scope="col" className="py-2 px-2 font-bold">Classification</th>
              </tr>
            </thead>
            <tbody>
              {activeData.records.map((rec) => (
                <tr key={rec.year} className="border-b border-slate-200/80">
                  <td className="py-2 px-2 font-bold text-slate-900">{rec.year}</td>
                  <td className="py-2 px-2 font-semibold text-slate-800">{rec.eventName}</td>
                  <td className="py-2 px-2 text-sky-900">{rec.forecastValue}</td>
                  <td className="py-2 px-2 text-emerald-900">{rec.actualValue}</td>
                  <td className="py-2 px-2 font-bold text-rose-800">
                    {rec.errorDelta > 0 ? `+${rec.errorDelta}` : rec.errorDelta}
                  </td>
                  <td className="py-2 px-2">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        rec.isBust ? "bg-rose-100 text-rose-900" : "bg-emerald-100 text-emerald-900"
                      }`}
                    >
                      {rec.bustSeverity}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <HistoricalEventGrid
        records={activeData.records}
        unit={activeData.unit}
        onSelectEvent={handleEventClick}
      />

      <EventAutopsyModal
        event={activeEventModal}
        unit={activeData.unit}
        onClose={() => setActiveEventModal(null)}
      />
    </div>
  );
};
