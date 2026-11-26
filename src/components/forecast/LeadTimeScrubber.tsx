import React from "react";
import TimelineRounded from "@mui/icons-material/TimelineRounded";
import { DayLeadConfidence } from "../../types/cyclone";
import { ConfidenceBadge } from "./ConfidenceBadge";

interface LeadTimeScrubberProps {
  leadDays: DayLeadConfidence[];
  selectedLeadDayIndex: number;
  currentLead: DayLeadConfidence;
  onSelectLeadDay: (index: number) => void;
}

export const LeadTimeScrubber: React.FC<LeadTimeScrubberProps> = ({
  leadDays,
  selectedLeadDayIndex,
  currentLead,
  onSelectLeadDay,
}) => {
  return (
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

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {leadDays.map((ld, idx) => {
          const isSelected = idx === selectedLeadDayIndex;
          const isCriticalBust = ld.overallBustProbabilityPercent >= 40;
          return (
            <button
              key={ld.leadDay}
              type="button"
              onClick={() => onSelectLeadDay(idx)}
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

      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <ConfidenceBadge confidence={currentLead.overallConfidencePercent} />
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
  );
};
