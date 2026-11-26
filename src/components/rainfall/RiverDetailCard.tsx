import React from "react";
import ReportProblemRounded from "@mui/icons-material/ReportProblemRounded";
import ShieldRounded from "@mui/icons-material/ShieldRounded";
import { RiverBasinAlert } from "../../types/cyclone";

interface RiverDetailCardProps {
  river: RiverBasinAlert;
}

export const RiverDetailCard: React.FC<RiverDetailCardProps> = ({ river }) => {
  const delta = parseFloat((river.currentLevelM - river.dangerLevelM).toFixed(2));
  const isBreaching = river.status === "Breaching" || delta > 0;

  return (
    <div className="bg-white border-2 border-slate-200 rounded-3xl p-4 sm:p-6 shadow-xs flex flex-col justify-between h-full">
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm sm:text-base font-black text-slate-900">{river.river}</span>
              <span className="text-xs bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded-md">
                {river.district}, {river.state}
              </span>
              {river.isRedZone && (
                <span className="text-xs bg-rose-600 text-white font-extrabold px-2 py-0.5 rounded-full animate-pulse">
                  HIGH ALERT RED ZONE
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Official Gauge Station: <strong>{river.stationName}</strong> · Trend:{" "}
              <strong>{river.trend} ↗</strong>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right">
              <div className="text-xs text-slate-500">Water Height</div>
              <div className={`text-xl font-black ${isBreaching ? "text-rose-600" : "text-slate-900"}`}>
                {river.currentLevelM} meters
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-200 mb-4 text-center">
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-500">Current Level</div>
            <div className="text-sm sm:text-base font-black text-slate-900">{river.currentLevelM}m</div>
            <span className="text-[10px] text-rose-600 font-bold">
              {delta > 0 ? `+${delta}m Over Bank` : "Within Bank"}
            </span>
          </div>
          <div className="border-x border-slate-200">
            <div className="text-[10px] uppercase font-bold text-rose-700">Danger Mark (Lal Nishaan)</div>
            <div className="text-sm sm:text-base font-black text-rose-700">{river.dangerLevelM}m</div>
            <span className="text-[10px] text-slate-500">CWC Threshold</span>
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-500">Historic HFL Record</div>
            <div className="text-sm sm:text-base font-black text-slate-900">
              {river.highestFloodLevelM}m
            </div>
            <span className="text-[10px] text-slate-500">All-Time Peak</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center gap-1.5 text-xs font-black text-rose-900 mb-2">
            <ReportProblemRounded fontSize="small" className="text-rose-600" />
            <span>Kaha Pe Kya Dikkat Hai: Ground Damage & Village Flooding Log</span>
          </div>

          <div className="space-y-2">
            {(river.groundIssues || []).map((issue, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-rose-50/80 border border-rose-200 text-xs text-rose-950 flex items-start gap-2.5"
              >
                <span className="w-5 h-5 rounded-full bg-rose-200 text-rose-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed font-medium">{issue}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200">
            <div className="text-xs font-bold text-amber-800">Marooned Villages</div>
            <div className="text-2xl font-black text-amber-950 mt-0.5">
              {river.maroonedVillagesCount} Villages Cut Off
            </div>
            <p className="text-[11px] text-amber-700 mt-1">Water surrounded all 4 access roads</p>
          </div>
          <div className="p-3 bg-sky-50 rounded-2xl border border-sky-200">
            <div className="text-xs font-bold text-sky-800">Affected Population</div>
            <div className="text-2xl font-black text-sky-950 mt-0.5">
              {river.affectedPopulation.toLocaleString()} People
            </div>
            <p className="text-[11px] text-sky-700 mt-1">Receiving emergency aid packets</p>
          </div>
        </div>
      </div>

      <div className="p-3.5 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <ShieldRounded className="text-emerald-400" fontSize="small" />
          <div>
            <div className="text-xs font-bold text-white">Emergency Response Deployed:</div>
            <div className="text-xs text-slate-300">{river.rescueAction}</div>
          </div>
        </div>
        <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 px-2.5 py-1 rounded-full shrink-0">
          Live Response Active
        </span>
      </div>
    </div>
  );
};
