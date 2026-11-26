import React from "react";
import { motion } from "motion/react";
import WavesRounded from "@mui/icons-material/WavesRounded";
import WaterDropRounded from "@mui/icons-material/WaterDropRounded";
import ShieldRounded from "@mui/icons-material/ShieldRounded";
import MonetizationOnRounded from "@mui/icons-material/MonetizationOnRounded";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import {
  DashboardTab,
  InfrastructureAsset,
  ParametricInsurancePolicy,
  RainfallMetrics,
  SurgeMetrics,
} from "../../types/cyclone";

interface OverviewExploreCardsProps {
  surgeMetrics: SurgeMetrics;
  rainfallMetrics: RainfallMetrics;
  infrastructure: InfrastructureAsset[];
  parametricPolicy: ParametricInsurancePolicy;
  onSelectTab: (tab: DashboardTab) => void;
}

export const OverviewExploreCards: React.FC<OverviewExploreCardsProps> = ({
  surgeMetrics,
  rainfallMetrics,
  infrastructure,
  parametricPolicy,
  onSelectTab,
}) => {
  const hardenedCount = infrastructure.filter((i) => i.isHardened).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-2.5 px-1">
        <span className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
          <span>📊</span>
          <span>Explore What the Storm is Doing</span>
        </span>
        <span className="text-xs text-slate-600">Click any card to dive in and learn more!</span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
        <motion.button
          type="button"
          whileHover={{ y: -4, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelectTab("surge")}
          className="text-left p-4 rounded-2xl border-2 border-sky-200 bg-gradient-to-b from-sky-50/70 to-white hover:border-sky-400 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-sky-700 uppercase tracking-wide flex items-center gap-1">
              <WavesRounded fontSize="small" />
              <span>Sea & Waves</span>
            </span>
            <span className="text-xs text-sky-600 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center">
              <ArrowForwardRounded fontSize="inherit" />
            </span>
          </div>
          <div className="mt-2 text-2xl font-black text-sky-950">
            +{surgeMetrics.totalWaterLevelMeters}m
          </div>
          <div className="text-xs font-bold text-sky-800 mt-0.5">Above Normal High Tide</div>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            Ocean water pushing up to {surgeMetrics.inlandPenetrationKm} km into coastal bays and beaches.
          </p>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -4, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelectTab("rainfall")}
          className="text-left p-4 rounded-2xl border-2 border-teal-200 bg-gradient-to-b from-teal-50/70 to-white hover:border-teal-400 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-teal-700 uppercase tracking-wide flex items-center gap-1">
              <WaterDropRounded fontSize="small" />
              <span>Rain & Rivers</span>
            </span>
            <span className="text-xs text-teal-600 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center">
              <ArrowForwardRounded fontSize="inherit" />
            </span>
          </div>
          <div className="mt-2 text-2xl font-black text-teal-950">
            {rainfallMetrics.cumulativeRainfallMm} mm
          </div>
          <div className="text-xs font-bold text-teal-800 mt-0.5">Expected Over 2 Days</div>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            Ground is {rainfallMetrics.soilSaturationPercent}% full of water. Rivers are rising fast!
          </p>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -4, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelectTab("infrastructure")}
          className="text-left p-4 rounded-2xl border-2 border-emerald-200 bg-gradient-to-b from-emerald-50/70 to-white hover:border-emerald-400 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wide flex items-center gap-1">
              <ShieldRounded fontSize="small" />
              <span>City Helpers</span>
            </span>
            <span className="text-xs text-emerald-600 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center">
              <ArrowForwardRounded fontSize="inherit" />
            </span>
          </div>
          <div className="mt-2 text-2xl font-black text-emerald-950">
            {hardenedCount} of {infrastructure.length}
          </div>
          <div className="text-xs font-bold text-emerald-800 mt-0.5">Places Protected & Ready</div>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            Hospitals, emergency power stations, and clear highway escape routes.
          </p>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -4, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelectTab("parametric")}
          className="text-left p-4 rounded-2xl border-2 border-amber-200 bg-gradient-to-b from-amber-50/70 to-white hover:border-amber-400 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wide flex items-center gap-1">
              <MonetizationOnRounded fontSize="small" />
              <span>Relief Fund</span>
            </span>
            <span className="text-xs text-amber-700 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center">
              <ArrowForwardRounded fontSize="inherit" />
            </span>
          </div>
          <div className="mt-2 text-2xl font-black text-amber-950">
            ${(parametricPolicy.disbursedAmountUsd / 1000000).toFixed(1)} Million
          </div>
          <div className="text-xs font-bold text-amber-800 mt-0.5">Demo Aid Pool Ready</div>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            Pre-funded contingency model for bottled water, shelter food, and medicine.
          </p>
        </motion.button>
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.005 }}
        onClick={() => onSelectTab("bust-detection")}
        className="w-full text-left mt-3 p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 text-white border border-indigo-400/40 shadow-sm cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-sky-400 flex items-center justify-center text-xl shadow-md shrink-0">
            🧠
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-indigo-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                MoES · NCMRWF Innovation
              </span>
              <span className="font-black text-xs sm:text-sm text-white">
                AI-Based Forecast Bust Detection Engine (Day 1 - Day 10)
              </span>
            </div>
            <p className="text-[11px] text-slate-300 mt-0.5">
              Detect regions & lead times where medium-range NWP models (NCUM, ECMWF, GFS) suffer large forecast errors during cyclones, depressions, and cloudbursts.
            </p>
          </div>
        </div>

        <span className="px-3.5 py-1.5 rounded-xl bg-white text-indigo-950 text-xs font-black group-hover:bg-sky-50 transition-colors shadow-xs shrink-0 self-start sm:self-auto flex items-center gap-1">
          <span>Open AI Bust Lab</span>
          <ArrowForwardRounded fontSize="inherit" />
        </span>
      </motion.button>
    </div>
  );
};
