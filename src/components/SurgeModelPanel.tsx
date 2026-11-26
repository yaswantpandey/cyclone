import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { CycloneSystem, SurgeMetrics } from "../types/cyclone";
import WavesRounded from "@mui/icons-material/WavesRounded";
import TuneRounded from "@mui/icons-material/TuneRounded";
import PlaceRounded from "@mui/icons-material/PlaceRounded";
import ShieldRounded from "@mui/icons-material/ShieldRounded";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { SurgeMetricCards } from "./surge/SurgeMetricCards";
import { CoastalCrossSectionSvg } from "./surge/CoastalCrossSectionSvg";

interface SurgeModelPanelProps {
  cyclone: CycloneSystem;
  surgeMetrics: SurgeMetrics;
  onUpdateSurgeParams: (shelfDepth: number, tidalPhase: SurgeMetrics["tidalPhase"]) => void;
}

export const SurgeModelPanel: React.FC<SurgeModelPanelProps> = ({
  cyclone,
  surgeMetrics,
  onUpdateSurgeParams,
}) => {
  const [shelfDepthInput, setShelfDepthInput] = useState<number>(
    surgeMetrics.bathymetryShelfDepthMeters
  );
  const [activeTidalPhase, setActiveTidalPhase] = useState<SurgeMetrics["tidalPhase"]>(
    surgeMetrics.tidalPhase
  );
  const debouncedShelfDepth = useDebouncedValue(shelfDepthInput, 120);

  useEffect(() => {
    if (debouncedShelfDepth !== surgeMetrics.bathymetryShelfDepthMeters) {
      onUpdateSurgeParams(debouncedShelfDepth, activeTidalPhase);
    }
  }, [debouncedShelfDepth, activeTidalPhase, surgeMetrics.bathymetryShelfDepthMeters, onUpdateSurgeParams]);

  const handleShelfDepthChange = (val: number) => {
    setShelfDepthInput(val);
  };

  const handleTidalPhaseChange = (phase: SurgeMetrics["tidalPhase"]) => {
    setActiveTidalPhase(phase);
    onUpdateSurgeParams(shelfDepthInput, phase);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 text-xs font-sans"
    >
      <div className="bg-white border-2 border-sky-100 rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-sky-100 text-sky-800 rounded-2xl">
            <WavesRounded fontSize="medium" />
          </div>
          <div>
            <h2 className="font-extrabold text-slate-900 text-sm sm:text-base">
              How High Will Ocean Waves Rise? (Storm Surge Model)
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Strong cyclone winds push sea water toward the shore like a giant wall of water. Try moving the sliders below to see how waves change!
            </p>
          </div>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 self-start md:self-auto shrink-0">
          Demo Simulation Model
        </span>
      </div>

      <SurgeMetricCards
        cyclone={cyclone}
        surgeMetrics={surgeMetrics}
        activeTidalPhase={activeTidalPhase}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white border-2 border-slate-200 rounded-3xl p-4 sm:p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-3 mb-3 gap-2">
            <div>
              <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <TuneRounded className="text-sky-700" fontSize="small" />
                <span>See the Wave in Action: Coastal Cross-Section</span>
              </span>
              <p className="text-xs text-slate-600 mt-0.5">
                Watch how deep water pushes up into shallow beaches and overtops dikes
              </p>
            </div>
            <span className="bg-sky-100 text-sky-900 text-xs font-bold px-2.5 py-1 rounded-full border border-sky-200 self-start sm:self-auto">
              Sea Floor Depth: {shelfDepthInput}m
            </span>
          </div>

          <CoastalCrossSectionSvg surgeMetrics={surgeMetrics} />

          <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="bg-sky-50/70 p-3 rounded-2xl border border-sky-100">
              <div className="flex justify-between font-bold text-slate-800 mb-1">
                <label htmlFor="surge-shelf-depth">Sea Floor Slope &amp; Depth:</label>
                <span className="text-sky-800">{shelfDepthInput} meters</span>
              </div>
              <input
                id="surge-shelf-depth"
                type="range"
                min="8"
                max="35"
                value={shelfDepthInput}
                onChange={(e) => handleShelfDepthChange(parseInt(e.target.value, 10))}
                className="w-full accent-sky-700 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <span className="text-[11px] text-slate-600 block mt-1.5 leading-snug">
                {shelfDepthInput < 15
                  ? "Very shallow coast! Water has nowhere to go but up, making big waves!"
                  : "Deeper water allows wave energy to disperse more easily."}
              </span>
            </div>

            <div className="bg-amber-50/70 p-3 rounded-2xl border border-amber-200">
              <div className="font-bold text-slate-800 mb-1.5">Moon &amp; Ocean Tide Level:</div>
              <div className="flex items-center gap-1.5 flex-wrap" role="group" aria-label="Moon and ocean tide phase">
                {(["Spring High Tide", "Neap High Tide", "Ebb Tide"] as const).map((phase) => (
                  <button
                    key={phase}
                    type="button"
                    aria-pressed={activeTidalPhase === phase}
                    onClick={() => handleTidalPhaseChange(phase)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeTidalPhase === phase
                        ? "bg-amber-800 text-white shadow-xs"
                        : "bg-white text-slate-800 hover:bg-slate-100 border border-slate-300"
                    }`}
                  >
                    {phase === "Spring High Tide"
                      ? "🌕 Full Moon"
                      : phase === "Neap High Tide"
                        ? "🌓 Half Moon"
                        : "🌊 Low Tide"}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-slate-600 block mt-1.5">
                Full moon tides add an extra +1.2m to the storm surge wave!
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white border-2 border-slate-200 rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2.5">
              <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <PlaceRounded className="text-rose-600" fontSize="small" />
                <span>Coastal Towns to Protect</span>
              </span>
              <span className="text-xs text-sky-800 font-semibold bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
                Active Watch
              </span>
            </div>
            <p className="text-xs text-slate-600 mb-3">
              Expected water rise for each area based on coastline shape:
            </p>

            <div className="space-y-2">
              {(surgeMetrics?.highestRiskSectors || []).map((sector, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.02 }}
                  className="p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sky-300 transition-colors flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-800 text-xs">{sector.sector}</div>
                    <div className="text-[11px] text-slate-600 mt-0.5">
                      Low-lying beach &amp; estuary zone
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-black text-rose-700 text-sm">+{sector.surgeM}m</span>
                    <span className="text-[10px] font-bold text-amber-900 bg-amber-100 px-1.5 py-0.5 rounded border border-amber-300 block mt-0.5">
                      {sector.risk}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 leading-snug flex items-start gap-2">
            <ShieldRounded className="text-emerald-700 shrink-0" fontSize="small" />
            <div>
              <strong>Family Safety Advice:</strong> Everyone living within 5 km of the beach or near tidal rivers should move to high-ground shelters before the storm arrives.
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
