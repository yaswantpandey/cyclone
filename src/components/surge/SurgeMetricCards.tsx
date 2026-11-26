import React from "react";
import { motion } from "motion/react";
import type { CycloneSystem, SurgeMetrics } from "../../types/cyclone";
import AirRounded from "@mui/icons-material/AirRounded";
import DarkModeRounded from "@mui/icons-material/DarkModeRounded";
import WarningAmberRounded from "@mui/icons-material/WarningAmberRounded";
import BeachAccessRounded from "@mui/icons-material/BeachAccessRounded";

interface SurgeMetricCardsProps {
  cyclone: CycloneSystem;
  surgeMetrics: SurgeMetrics;
  activeTidalPhase: SurgeMetrics["tidalPhase"];
}

export const SurgeMetricCards: React.FC<SurgeMetricCardsProps> = ({
  cyclone,
  surgeMetrics,
  activeTidalPhase,
}) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      className="bg-white border-2 border-sky-200 rounded-2xl p-4 shadow-xs"
    >
      <div className="text-xs font-bold text-sky-800 uppercase tracking-wide flex items-center gap-1.5">
        <AirRounded fontSize="small" />
        <span>Wind-Pushed Wave Rise</span>
      </div>
      <div className="mt-1 flex items-baseline gap-1.5">
        <span className="text-3xl font-black text-sky-950">+{surgeMetrics.peakSurgeMeters}m</span>
        <span className="text-xs text-slate-600 font-semibold">Wave Height</span>
      </div>
      <p className="mt-1.5 text-xs text-slate-600 leading-snug">
        Caused by {cyclone.maxWindSpeedKmph} km/h winds pushing across the shallow bay.
      </p>
    </motion.div>

    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      className="bg-white border-2 border-amber-300 rounded-2xl p-4 shadow-xs"
    >
      <div className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1.5">
        <DarkModeRounded fontSize="small" />
        <span>Moon &amp; Ocean Tide</span>
      </div>
      <div className="mt-1 flex items-baseline gap-1.5">
        <span className="text-3xl font-black text-amber-950">
          +{surgeMetrics.astronomicalTideMeters}m
        </span>
        <span className="text-xs text-slate-600 font-semibold">{activeTidalPhase}</span>
      </div>
      <p className="mt-1.5 text-xs text-slate-600 leading-snug">
        During full moon or new moon, tides are naturally higher!
      </p>
    </motion.div>

    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      className="bg-rose-50 border-2 border-rose-300 rounded-2xl p-4 shadow-xs"
    >
      <div className="text-xs font-bold text-rose-900 uppercase tracking-wide flex items-center gap-1.5">
        <WarningAmberRounded fontSize="small" />
        <span>Total Water Level</span>
      </div>
      <div className="mt-1 flex items-baseline gap-1.5">
        <span className="text-3xl font-black text-rose-950">
          +{surgeMetrics.totalWaterLevelMeters}m
        </span>
        <span className="text-xs text-rose-800 font-bold">Above Normal</span>
      </div>
      <p className="mt-1.5 text-xs text-rose-900 leading-snug font-medium">
        High enough to flow over coastal sea walls and road bridges.
      </p>
    </motion.div>

    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      className="bg-white border-2 border-teal-200 rounded-2xl p-4 shadow-xs"
    >
      <div className="text-xs font-bold text-teal-800 uppercase tracking-wide flex items-center gap-1.5">
        <BeachAccessRounded fontSize="small" />
        <span>How Far Inshore?</span>
      </div>
      <div className="mt-1 flex items-baseline gap-1.5">
        <span className="text-3xl font-black text-teal-950">
          {surgeMetrics.inlandPenetrationKm} km
        </span>
        <span className="text-xs text-slate-600 font-semibold">Inland Reach</span>
      </div>
      <p className="mt-1.5 text-xs text-slate-600 leading-snug">
        Water flows up rivers and low creeks into nearby farm fields.
      </p>
    </motion.div>
  </div>
);
