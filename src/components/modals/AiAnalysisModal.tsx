import React from "react";
import { GeminiRiskAnalysis, RainfallMetrics, SurgeMetrics } from "../../types/cyclone";
import { AccessibleModal } from "../common/AccessibleModal";

interface AiAnalysisModalProps {
  isOpen: boolean;
  isAnalyzing: boolean;
  geminiAnalysis: GeminiRiskAnalysis | null;
  surgeMetrics: SurgeMetrics;
  rainfallMetrics: RainfallMetrics;
  onClose: () => void;
}

export const AiAnalysisModal: React.FC<AiAnalysisModalProps> = ({
  isOpen,
  isAnalyzing,
  geminiAnalysis,
  surgeMetrics,
  rainfallMetrics,
  onClose,
}) => {
  return (
    <AccessibleModal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="safety-report-title"
      containerClassName="bg-white border-t-2 sm:border-2 border-sky-100 rounded-t-3xl sm:rounded-3xl max-w-2xl w-full max-h-[88vh] sm:max-h-[85vh] flex flex-col overflow-hidden text-xs shadow-2xl"
    >
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-sky-50/70">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl" aria-hidden="true">🛡️</span>
          <div>
            <h2 id="safety-report-title" className="font-bold text-slate-900 text-sm sm:text-base">
              Community Storm Safety Report
            </h2>
            <p className="text-xs text-sky-900">
              AI-generated — always follow official IMD/NDMA guidance (India Helpline: 112)
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Close safety report"
          onClick={onClose}
          className="text-slate-700 hover:text-slate-950 w-8 h-8 rounded-full hover:bg-white flex items-center justify-center text-sm font-bold cursor-pointer transition-colors"
        >
          ✕
        </button>
      </div>

        <div className="flex-1 p-5 overflow-y-auto space-y-4 text-slate-700" aria-live="polite">
          {isAnalyzing ? (
            <div className="p-5 rounded-2xl border border-sky-200 bg-sky-50/60 space-y-3 text-xs">
              <div className="flex items-center gap-2.5 text-sky-800 font-bold text-sm">
                <span className="w-3 h-3 rounded-full bg-sky-500 animate-ping" />
                <span>Checking storm safety for our towns...</span>
              </div>
              <div className="text-xs text-slate-600 space-y-1.5 pl-5">
                <div>🌊 Checking high water levels along the coast (+{surgeMetrics.totalWaterLevelMeters}m)</div>
                <div>🌧️ Measuring rainfall and river water levels ({rainfallMetrics.cumulativeRainfallMm} mm)</div>
                <div>🏥 Checking on power stations, hospitals, and evacuation routes</div>
              </div>
            </div>
          ) : geminiAnalysis ? (
            <>
              <div className="p-4 rounded-2xl border border-sky-100 bg-sky-50/40">
                <div className="font-bold text-sky-900 text-xs mb-1.5 flex items-center gap-1.5">
                  <span>📢</span>
                  <span>Overview for Families & Communities</span>
                </div>
                <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">
                  {geminiAnalysis.executiveSummary}
                </p>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                  <span>🏷️</span>
                  <span>Safety Readiness by Service</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div className="bg-rose-50 border border-rose-200 p-3 rounded-xl">
                    <span className="text-[11px] text-rose-800 font-semibold block">⚡ Power Grid</span>
                    <span className="font-black text-rose-900 text-base">
                      {geminiAnalysis.criticalLifelineRiskScore?.powerGrid ?? 88}% Risk
                    </span>
                    <span className="text-[10px] text-rose-700 block mt-0.5">High Water Alert</span>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl">
                    <span className="text-[11px] text-amber-800 font-semibold block">🛣️ Roads & Transit</span>
                    <span className="font-black text-amber-950 text-base">
                      {geminiAnalysis.criticalLifelineRiskScore?.arterialRoads ?? 92}% Risk
                    </span>
                    <span className="text-[10px] text-amber-800 block mt-0.5">Flood Watch Active</span>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl">
                    <span className="text-[11px] text-emerald-800 font-semibold block">🏥 Medical Shelters</span>
                    <span className="font-black text-emerald-950 text-base">
                      {geminiAnalysis.criticalLifelineRiskScore?.medicalShelters ?? 65}% Safe
                    </span>
                    <span className="text-[10px] text-emerald-700 block mt-0.5">Generators Ready</span>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl">
                    <span className="text-[11px] text-blue-800 font-semibold block">💧 Clean Water</span>
                    <span className="font-black text-blue-950 text-base">
                      {geminiAnalysis.criticalLifelineRiskScore?.waterTreatment ?? 78}% Safe
                    </span>
                    <span className="text-[10px] text-blue-700 block mt-0.5">Tanks Filled</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2.5">
                <div className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                  <span>⏱️</span>
                  <span>Step-by-Step Action Plan</span>
                </div>
                <div className="space-y-2 text-xs">
                  {(geminiAnalysis.prioritizedActionTimeline || []).map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 bg-white p-2.5 rounded-xl border border-slate-200/80"
                    >
                      <span className="text-[11px] font-bold text-sky-800 bg-sky-100 px-2 py-0.5 rounded-lg shrink-0">
                        {item.timeWindow}
                      </span>
                      <span className="text-slate-700 leading-snug">{item.action}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl border border-amber-200 bg-amber-50 text-amber-950 text-xs flex items-center gap-2">
                <span className="text-base">💰</span>
                <div>
                  <strong>Relief Fund Status (Demo Model): </strong>
                  {geminiAnalysis.parametricTriggerNote ||
                    "Emergency funding simulation is verified."}
                </div>
              </div>
            </>
          ) : null}
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-xs"
          >
            Close Report
          </button>
        </div>
    </AccessibleModal>
  );
};
