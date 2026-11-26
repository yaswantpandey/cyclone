import React from "react";
import { motion } from "motion/react";
import AutoAwesomeRounded from "@mui/icons-material/AutoAwesomeRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import { DayLeadConfidence } from "../../types/cyclone";
import { ForecastBustDiagnostic } from "../../types/api";

interface EnsembleExplainabilityColumnProps {
  currentLead: DayLeadConfidence;
  liveAiDiagnostic: Partial<ForecastBustDiagnostic> | null;
}

export const EnsembleExplainabilityColumn: React.FC<EnsembleExplainabilityColumnProps> = ({
  currentLead,
  liveAiDiagnostic,
}) => {
  return (
    <div className="lg:col-span-5 space-y-4">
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

      {liveAiDiagnostic && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-2xl p-4 shadow-lg border border-indigo-400/50 space-y-3"
        >
          <div className="flex items-center justify-between border-b border-indigo-500/30 pb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-black text-xs text-indigo-200">
                AI Synoptic Diagnostic (Follow Official IMD/NCMRWF Bulletins)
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
  );
};
