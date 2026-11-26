import React from "react";
import { motion } from "motion/react";
import ReportProblemRounded from "@mui/icons-material/ReportProblemRounded";
import { RedAlertZone } from "../../types/cyclone";

interface RedAlertZonesGridProps {
  redAlertZones: RedAlertZone[];
}

export const RedAlertZonesGrid: React.FC<RedAlertZonesGridProps> = ({ redAlertZones }) => {
  return (
    <div className="bg-white border-2 border-rose-200 rounded-3xl p-4 sm:p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-rose-100 pb-3 mb-3">
        <div>
          <h3 className="font-black text-slate-900 text-sm sm:text-base flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-600 animate-ping" />
            <span>Kaha Kaha Pe Flood Aaya Hai: District Red Alert Zones</span>
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Government-designated Red Zones where river breach and storm tide backflow pose immediate danger to life
          </p>
        </div>
        <span className="text-xs font-black text-rose-700 bg-rose-100 px-3 py-1 rounded-full border border-rose-300">
          Immediate Evacuation Mandate
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {redAlertZones.map((zone) => (
          <motion.div
            key={zone.id}
            whileHover={{ scale: 1.01 }}
            className="p-4 rounded-2xl border-2 border-rose-200 bg-gradient-to-br from-rose-50/70 via-white to-red-50/50 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black px-2 py-0.5 rounded-full bg-rose-600 text-white uppercase tracking-wider">
                      {zone.status}
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      {zone.district}, {zone.state}
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-slate-900 mt-1">{zone.zoneName}</h4>
                </div>
                <span className="text-[11px] font-bold text-rose-700 bg-white border border-rose-300 px-2 py-0.5 rounded-lg shrink-0">
                  {zone.severity}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white border border-rose-200 text-xs text-slate-700 my-2 space-y-1">
                <strong className="text-rose-900 flex items-center gap-1 font-bold">
                  <ReportProblemRounded fontSize="inherit" className="text-rose-600" />
                  <span>Kya Dikkat Hai (Ground Issues & Failures):</span>
                </strong>
                <p className="text-slate-700 text-xs leading-relaxed">{zone.keyIssues}</p>
              </div>

              <div className="text-xs text-slate-600 space-y-1">
                <div>
                  <strong>Swollen Rivers:</strong> {zone.riversInvolved.join(", ")}
                </div>
                <div>
                  <strong>Marooned Blocks:</strong> {zone.affectedBlocks.join(", ")}
                </div>
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-rose-200/80 flex items-center justify-between text-xs font-semibold">
              <span className="text-rose-800">
                👥 <strong>{zone.evacuatedPeople.toLocaleString()}</strong> people evacuated
              </span>
              <span className="text-slate-700 bg-rose-100/70 px-2 py-0.5 rounded-md">
                🛡️ {zone.ndrfTeams} NDRF Teams Active
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
