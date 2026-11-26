import React from "react";
import { motion } from "motion/react";
import type { InfrastructureAsset, InfrastructureType } from "../../types/cyclone";
import ShieldRounded from "@mui/icons-material/ShieldRounded";
import LocalHospitalRounded from "@mui/icons-material/LocalHospitalRounded";
import ElectricBoltRounded from "@mui/icons-material/ElectricBoltRounded";
import AltRouteRounded from "@mui/icons-material/AltRouteRounded";
import WaterDamageRounded from "@mui/icons-material/WaterDamageRounded";
import CellTowerRounded from "@mui/icons-material/CellTowerRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import WarningAmberRounded from "@mui/icons-material/WarningAmberRounded";
import BuildRounded from "@mui/icons-material/BuildRounded";

interface AssetCardProps {
  asset: InfrastructureAsset;
  onToggleHardening: (id: string) => void;
}

function getTypeInfo(type: InfrastructureType): { icon: React.ReactNode; label: string } {
  switch (type) {
    case "power_substation":
      return { icon: <ElectricBoltRounded />, label: "Power Station" };
    case "arterial_highway":
      return { icon: <AltRouteRounded />, label: "Evacuation Road" };
    case "hospital_shelter":
      return { icon: <LocalHospitalRounded />, label: "Hospital & Shelter" };
    case "water_facility":
      return { icon: <WaterDamageRounded />, label: "Clean Water Plant" };
    case "telecom_tower":
      return { icon: <CellTowerRounded />, label: "Emergency Radio/Phone" };
  }
}

export const AssetCard: React.FC<AssetCardProps> = ({ asset, onToggleHardening }) => {
  const isHardened = asset.isHardened;
  const info = getTypeInfo(asset.type);

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className={`p-4 rounded-3xl border-2 transition-all shadow-xs ${
        isHardened
          ? "bg-emerald-50/50 border-emerald-300"
          : asset.riskLevel === "CRITICAL"
            ? "bg-rose-50/50 border-rose-300"
            : "bg-white border-slate-200"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-2xl bg-white border border-slate-200 shadow-xs text-sky-700">
            {info.icon}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-xs sm:text-sm">{asset.name}</h3>
            <span className="text-xs text-slate-600 font-semibold">
              {info.label} · {asset.capacityOrRating}
            </span>
          </div>
        </div>

        <div>
          {isHardened ? (
            <span className="text-xs font-bold text-emerald-900 bg-emerald-100 border border-emerald-300 px-2.5 py-1 rounded-full flex items-center gap-1">
              <CheckCircleRounded fontSize="inherit" />
              <span>Protected</span>
            </span>
          ) : (
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full border flex items-center gap-1 ${
                asset.riskLevel === "CRITICAL"
                  ? "bg-rose-100 text-rose-900 border-rose-300"
                  : "bg-amber-100 text-amber-900 border-amber-300"
              }`}
            >
              <WarningAmberRounded fontSize="inherit" />
              <span>{asset.riskLevel === "CRITICAL" ? "Flood Alert" : "Wind Watch"}</span>
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-slate-200/80 text-xs text-slate-700">
        <div className="bg-white/80 p-2 rounded-xl border border-slate-200/60">
          <span className="text-slate-600 text-[10px] block">Ground Height:</span>
          <span className="font-bold text-slate-900">{asset.elevationM}m above sea</span>
        </div>
        <div className="bg-white/80 p-2 rounded-xl border border-slate-200/60">
          <span className="text-slate-600 text-[10px] block">Distance to Beach:</span>
          <span className="font-bold text-slate-900">{asset.distanceToCoastKm} km</span>
        </div>
        <div className="bg-white/80 p-2 rounded-xl border border-slate-200/60">
          <span className="text-slate-600 text-[10px] block">Expected Water:</span>
          <span className={asset.inundationDepthM > 1 ? "text-rose-800 font-black" : "font-bold text-slate-900"}>
            +{asset.inundationDepthM}m
          </span>
        </div>
      </div>

      <div className="mt-3 p-3 rounded-2xl bg-white border border-slate-200 text-xs text-slate-700 leading-snug flex items-start gap-2">
        <BuildRounded className="text-slate-600 shrink-0 mt-0.5" fontSize="small" />
        <div>
          <span className="font-bold text-slate-900 block mb-0.5">What Helpers Are Doing:</span>
          {asset.hardeningAction}
        </div>
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onToggleHardening(asset.id)}
        className={`mt-3 w-full py-2 text-xs font-bold rounded-xl transition-all cursor-pointer border flex items-center justify-center gap-1.5 ${
          isHardened
            ? "bg-emerald-100 text-emerald-900 border-emerald-300 hover:bg-emerald-200"
            : "bg-sky-700 hover:bg-sky-800 text-white border-transparent shadow-xs"
        }`}
      >
        <ShieldRounded fontSize="small" />
        <span>{isHardened ? "Protected & Prepared (Click to Reset)" : "Mark as Protected"}</span>
      </motion.button>
    </motion.div>
  );
};
