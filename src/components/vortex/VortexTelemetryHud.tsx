import React from "react";
import { motion, AnimatePresence } from "motion/react";
import ScienceRounded from "@mui/icons-material/ScienceRounded";
import SpeedRounded from "@mui/icons-material/SpeedRounded";
import WaterDropRounded from "@mui/icons-material/WaterDropRounded";
import { CycloneSystem, SurgeMetrics } from "../../types/cyclone";

const ANATOMY_ITEMS = [
  {
    id: "eye",
    name: "🌀 The Calm Eye",
    color: "border-cyan-300 bg-cyan-50 text-cyan-900",
    desc: "🌀 The Calm Eye: The peaceful center of the cyclone where air gently sinks. Skies can be clear inside the eye!",
  },
  {
    id: "eyewall",
    name: "💨 The Fierce Eyewall",
    color: "border-amber-300 bg-amber-50 text-amber-900",
    desc: "💨 The Fierce Eyewall: The thick ring of towering thunderstorms right outside the eye. This is where winds blow the hardest!",
  },
  {
    id: "surge",
    name: "🌊 Coastal Wave Rise",
    color: "border-sky-300 bg-sky-50 text-sky-900",
    desc: "🌊 Coastal Wave Rise: Winds push the ocean water against the shallow coastline, causing water levels to rise like a giant snowplow.",
  },
  {
    id: "rainbands",
    name: "🌧️ Spiral Rainbands",
    color: "border-indigo-300 bg-indigo-50 text-indigo-900",
    desc: "🌧️ Spiral Rainbands: Curved arms of rain and wind that spiral inward toward the storm center, extending for hundreds of miles.",
  },
] as const;

interface VortexTelemetryHudProps {
  cyclone: CycloneSystem;
  surgeMetrics: SurgeMetrics;
  simulatedWindSpeed: number;
  particleCount: number;
  showAnatomyLabels: boolean;
  activeCallout: string | null;
  onWindSpeedChange: (windSpeed: number) => void;
  onSelectCallout: (calloutId: string | null) => void;
}

export const VortexTelemetryHud: React.FC<VortexTelemetryHudProps> = ({
  cyclone,
  surgeMetrics,
  simulatedWindSpeed,
  particleCount,
  showAnatomyLabels,
  activeCallout,
  onWindSpeedChange,
  onSelectCallout,
}) => {
  const selectedAnatomy = ANATOMY_ITEMS.find((i) => i.id === activeCallout);

  return (
    <>
      <div className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-xs border-2 border-sky-100 rounded-3xl p-3.5 shadow-lg max-w-xs space-y-2 text-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-1.5 text-slate-900 font-extrabold">
            <ScienceRounded className="text-indigo-600" fontSize="small" />
            <span>Storm Dynamics</span>
          </div>
          <span className="text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            {cyclone.category}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-slate-700">
          <div className="bg-sky-50/70 p-2 rounded-xl border border-sky-100">
            <span className="text-[10px] text-slate-600 block">Sustained Winds:</span>
            <span className="font-black text-slate-900 text-sm">{simulatedWindSpeed} km/h</span>
          </div>
          <div className="bg-amber-50/70 p-2 rounded-xl border border-amber-100">
            <span className="text-[10px] text-slate-600 block">Wave Rise (Surge):</span>
            <span className="font-black text-amber-900 text-sm">
              +{surgeMetrics.totalWaterLevelMeters}m
            </span>
          </div>
          <div className="bg-indigo-50/70 p-2 rounded-xl border border-indigo-100">
            <span className="text-[10px] text-slate-600 block">Eye Radius:</span>
            <span className="font-black text-indigo-900 text-sm">~14 km</span>
          </div>
          <div className="bg-emerald-50/70 p-2 rounded-xl border border-emerald-100">
            <span className="text-[10px] text-slate-600 block">3D Particles:</span>
            <span className="font-black text-emerald-900 text-sm">
              {particleCount.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 space-y-1">
          <div className="flex justify-between font-bold text-slate-800 text-[11px]">
            <label htmlFor="vortex-wind-slider" className="flex items-center gap-1">
              <SpeedRounded fontSize="inherit" className="text-rose-500" />
              <span>Simulate Wind Speed:</span>
            </label>
            <span className="text-rose-700 font-extrabold">{simulatedWindSpeed} km/h</span>
          </div>
          <input
            id="vortex-wind-slider"
            type="range"
            min="90"
            max="260"
            value={simulatedWindSpeed}
            onChange={(e) => onWindSpeedChange(parseInt(e.target.value, 10))}
            className="w-full accent-rose-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-600 font-semibold">
            <span>Cat 1 (100)</span>
            <span>Cat 3 (185)</span>
            <span>Super (250+)</span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showAnatomyLabels && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-16 left-3 z-10 bg-white/95 backdrop-blur-xs border-2 border-slate-200 rounded-2xl p-2.5 sm:p-3 shadow-lg max-w-[calc(100%-24px)] sm:max-w-sm text-xs space-y-2"
          >
            <div className="font-bold text-slate-900 text-xs flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <WaterDropRounded className="text-sky-500" fontSize="small" />
                <span>3D Storm Anatomy:</span>
              </span>
              <span className="text-[10px] text-slate-500 font-normal hidden sm:inline">
                Click a label to learn
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {ANATOMY_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectCallout(activeCallout === item.id ? null : item.id)}
                  className={`px-2.5 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer ${item.color} ${
                    activeCallout === item.id ? "ring-2 ring-sky-500 shadow-xs" : "opacity-90 hover:opacity-100"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {selectedAnatomy && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-xs leading-relaxed"
              >
                {selectedAnatomy.desc}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
