import React, { useState } from "react";
import { motion } from "motion/react";
import type { InfrastructureAsset } from "../types/cyclone";
import ShieldRounded from "@mui/icons-material/ShieldRounded";
import LocalHospitalRounded from "@mui/icons-material/LocalHospitalRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import WarningAmberRounded from "@mui/icons-material/WarningAmberRounded";
import LocationCityRounded from "@mui/icons-material/LocationCityRounded";
import { AssetCard } from "./infrastructure/AssetCard";

interface InfrastructurePanelProps {
  infrastructure: InfrastructureAsset[];
  onToggleHardening: (id: string) => void;
}

export const InfrastructurePanel: React.FC<InfrastructurePanelProps> = ({
  infrastructure = [],
  onToggleHardening,
}) => {
  const [selectedType, setSelectedType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterRisk, setFilterRisk] = useState<string>("all");

  const safeInfra = infrastructure || [];
  const hardenedCount = safeInfra.filter((a) => a.isHardened).length;
  const criticalCount = safeInfra.filter((a) => a.riskLevel === "CRITICAL" && !a.isHardened).length;
  const highCount = safeInfra.filter((a) => a.riskLevel === "HIGH" && !a.isHardened).length;

  const filteredAssets = safeInfra.filter((asset) => {
    if (selectedType !== "all" && asset.type !== selectedType) return false;
    if (filterRisk !== "all") {
      if (filterRisk === "hardened" && !asset.isHardened) return false;
      if (filterRisk === "critical" && (asset.riskLevel !== "CRITICAL" || asset.isHardened))
        return false;
      if (filterRisk === "high" && (asset.riskLevel !== "HIGH" || asset.isHardened)) return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        asset.name.toLowerCase().includes(q) ||
        asset.capacityOrRating.toLowerCase().includes(q) ||
        asset.hardeningAction.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 text-xs font-sans"
    >
      <div className="bg-white border-2 border-emerald-100 rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-2xl">
            <LocalHospitalRounded fontSize="medium" />
          </div>
          <div>
            <h2 className="font-extrabold text-slate-900 text-sm sm:text-base">
              City Helpers &amp; Safe Shelters
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Explore how cities protect hospitals, keep the lights on, keep roads clear, and guarantee clean water during big storms.
            </p>
          </div>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 self-start sm:self-auto shrink-0">
          Demo Scenario Data
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
        <motion.div whileHover={{ y: -3, scale: 1.01 }} className="bg-white border-2 border-slate-200 rounded-2xl p-4 shadow-xs">
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
            <LocationCityRounded fontSize="small" />
            <span>Important Town Places</span>
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-3xl font-black text-slate-900">{infrastructure.length}</span>
            <span className="text-xs text-slate-600 font-semibold">Key Facilities</span>
          </div>
          <p className="mt-1.5 text-xs text-slate-600 leading-snug">
            Power stations, hospitals, main highways, and water supply plants.
          </p>
        </motion.div>

        <motion.div whileHover={{ y: -3, scale: 1.01 }} className="bg-rose-50 border-2 border-rose-300 rounded-2xl p-4 shadow-xs">
          <div className="text-xs font-bold text-rose-900 uppercase tracking-wide flex items-center gap-1.5">
            <WarningAmberRounded fontSize="small" />
            <span>Needs Sandbags or Care</span>
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-3xl font-black text-rose-950">{criticalCount}</span>
            <span className="text-xs text-rose-800 font-bold">In Flood Path</span>
          </div>
          <p className="mt-1.5 text-xs text-rose-900 leading-snug font-medium">
            Places close to the beach where wave waters might reach electrical equipment.
          </p>
        </motion.div>

        <motion.div whileHover={{ y: -3, scale: 1.01 }} className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 shadow-xs">
          <div className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1.5">
            <ShieldRounded fontSize="small" />
            <span>High Wind Watch</span>
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-3xl font-black text-amber-950">{highCount}</span>
            <span className="text-xs text-amber-900 font-bold">Locations</span>
          </div>
          <p className="mt-1.5 text-xs text-amber-900 leading-snug font-medium">
            Watching for flying tree branches and strong wind gusts.
          </p>
        </motion.div>

        <motion.div whileHover={{ y: -3, scale: 1.01 }} className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 shadow-xs">
          <div className="text-xs font-bold text-emerald-900 uppercase tracking-wide flex items-center gap-1.5">
            <CheckCircleRounded fontSize="small" />
            <span>Protected &amp; Ready</span>
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-3xl font-black text-emerald-950">
              {hardenedCount} of {infrastructure.length}
            </span>
            <span className="text-xs text-emerald-800 font-bold">
              ({Math.round((hardenedCount / Math.max(1, infrastructure.length)) * 100)}%)
            </span>
          </div>
          <div className="w-full bg-emerald-200 h-2 rounded-full mt-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(hardenedCount / Math.max(1, infrastructure.length)) * 100}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="bg-emerald-700 h-full rounded-full transition-all"
            />
          </div>
          <p className="mt-1.5 text-xs text-emerald-900 leading-snug font-medium">
            Sandbagged, backup power tested, and emergency staff ready!
          </p>
        </motion.div>
      </div>

      <div className="bg-white border-2 border-slate-200 rounded-2xl p-3.5 flex flex-col md:flex-row items-center justify-between gap-3 shadow-xs">
        <div className="w-full md:w-80 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-600">
            <SearchRounded fontSize="small" />
          </div>
          <input
            type="text"
            aria-label="Search infrastructure facilities"
            placeholder="Search hospital, power station, highway..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-1.5 text-slate-900 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 text-xs font-medium"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <select
            aria-label="Filter facilities by category"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="bg-slate-50 border border-slate-300 text-slate-800 rounded-xl px-3 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 cursor-pointer"
          >
            <option value="all">Show All Categories</option>
            <option value="power_substation">Power Stations (PWR)</option>
            <option value="arterial_highway">Evacuation Highways (HWY)</option>
            <option value="hospital_shelter">Hospitals &amp; Shelters (MED)</option>
            <option value="water_facility">Clean Water Plants (WTR)</option>
            <option value="telecom_tower">Cell &amp; Radio Towers (TEL)</option>
          </select>

          <select
            aria-label="Filter facilities by preparedness status"
            value={filterRisk}
            onChange={(e) => setFilterRisk(e.target.value)}
            className="bg-slate-50 border border-slate-300 text-slate-800 rounded-xl px-3 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 cursor-pointer"
          >
            <option value="all">All Preparedness Statuses</option>
            <option value="critical">Needs Immediate Care</option>
            <option value="high">High Risk Watch</option>
            <option value="hardened">Protected &amp; Ready</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredAssets.map((asset) => (
          <AssetCard key={asset.id} asset={asset} onToggleHardening={onToggleHardening} />
        ))}
      </div>
    </motion.div>
  );
};
