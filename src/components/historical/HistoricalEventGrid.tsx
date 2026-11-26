import React from "react";
import { HistoricalYearRecord } from "../../data/historicalErrorData";

interface HistoricalEventGridProps {
  records: HistoricalYearRecord[];
  unit: string;
  onSelectEvent: (record: HistoricalYearRecord) => void;
}

export const HistoricalEventGrid: React.FC<HistoricalEventGridProps> = ({
  records,
  unit,
  onSelectEvent,
}) => {
  return (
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
        {records.map((rec) => (
          <button
            key={rec.year}
            type="button"
            onClick={() => onSelectEvent(rec)}
            className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer hover:shadow-xs space-y-2 ${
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
                <span className="text-slate-500 text-[10px] block">Model Forecast:</span>
                <span className="font-bold text-sky-700">
                  {rec.forecastValue} {unit}
                </span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Actual Outcome:</span>
                <span className="font-bold text-emerald-700">
                  {rec.actualValue} {unit}
                </span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Error Delta:</span>
                <span className={`font-black ${rec.isBust ? "text-rose-600" : "text-slate-700"}`}>
                  {rec.errorDelta > 0 ? `+${rec.errorDelta}` : rec.errorDelta} {unit}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-slate-600 leading-snug line-clamp-2">
              <strong className="text-slate-700">Root Cause:</strong> {rec.primaryCause}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};
