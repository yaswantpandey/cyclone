import React, { useState } from "react";
import { motion } from "motion/react";
import { CycloneSystem, SurgeMetrics } from "../types/cyclone";
import AirRounded from "@mui/icons-material/AirRounded";
import WavesRounded from "@mui/icons-material/WavesRounded";
import PlayArrowRounded from "@mui/icons-material/PlayArrowRounded";
import PauseRounded from "@mui/icons-material/PauseRounded";
import ViewInArRounded from "@mui/icons-material/ViewInArRounded";
import CenterFocusStrongRounded from "@mui/icons-material/CenterFocusStrongRounded";
import ScienceRounded from "@mui/icons-material/ScienceRounded";
import { CameraPreset, useCycloneThreeScene } from "../hooks/useCycloneThreeScene";
import { VortexBottomBar, VortexCameraControls } from "./vortex/VortexControls";
import { VortexTelemetryHud } from "./vortex/VortexTelemetryHud";

interface CycloneThreeVisualizerProps {
  cyclone: CycloneSystem;
  surgeMetrics: SurgeMetrics;
  onSwitchTo2DMap?: () => void;
}

export const CycloneThreeVisualizer: React.FC<CycloneThreeVisualizerProps> = ({
  cyclone,
  surgeMetrics,
  onSwitchTo2DMap,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [showOceanWireframe, setShowOceanWireframe] = useState<boolean>(false);
  const [showAnatomyLabels, setShowAnatomyLabels] = useState<boolean>(true);
  const [selectedCameraPreset, setSelectedCameraPreset] = useState<CameraPreset>("isometric");
  const [windOverride, setWindOverride] = useState<{ cycloneId: string; speed: number } | null>(
    null
  );
  const [activeCallout, setActiveCallout] = useState<string | null>(null);
  const [showTextView, setShowTextView] = useState<boolean>(false);

  const simulatedWindSpeed =
    windOverride && windOverride.cycloneId === cyclone.id
      ? windOverride.speed
      : cyclone.maxWindSpeedKmph;

  const {
    containerRef,
    particleCount,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleWheel,
    applyPresetView,
    nudgeCamera,
  } = useCycloneThreeScene({
    isPlaying,
    speedMultiplier,
    simulatedWindSpeed,
    surgeHeightMeters: surgeMetrics.totalWaterLevelMeters,
    showOceanWireframe,
  });

  const handleSelectPreset = (preset: CameraPreset) => {
    setSelectedCameraPreset(preset);
    applyPresetView(preset);
  };

  const handleCanvasKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      nudgeCamera(0.15, 0);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nudgeCamera(-0.15, 0);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      nudgeCamera(0, -0.1);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      nudgeCamera(0, 0.1);
    } else if (e.key === "+" || e.key === "=") {
      e.preventDefault();
      nudgeCamera(0, 0, -6);
    } else if (e.key === "-") {
      e.preventDefault();
      nudgeCamera(0, 0, 6);
    } else if (e.key === " ") {
      e.preventDefault();
      setIsPlaying((prev) => !prev);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="space-y-4 text-xs font-sans select-none"
    >
      <div className="bg-gradient-to-r from-sky-50 via-white to-indigo-50 border-2 border-sky-100 rounded-3xl p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-sky-500 to-indigo-600 text-white rounded-2xl shadow-md">
            <ViewInArRounded fontSize="medium" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-extrabold text-slate-900 text-sm sm:text-base">
                3D Tropical Cyclone Vortex & Wave Simulator
              </h2>
              <span className="bg-sky-100 text-sky-800 text-[10px] font-black px-2 py-0.5 rounded-full border border-sky-200">
                Three.js WebGL
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-0.5">
              Drag around or use arrow keys to explore the calm eye, spiraling rainbands, and surging ocean waves in 3D!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          {onSwitchTo2DMap && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onSwitchTo2DMap}
              className="px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <CenterFocusStrongRounded fontSize="small" className="text-sky-600" />
              <span>Switch to 2D Map</span>
            </motion.button>
          )}

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setIsPlaying((prev) => !prev)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center gap-1.5 ${
              isPlaying
                ? "bg-sky-700 hover:bg-sky-800 text-white"
                : "bg-amber-800 hover:bg-amber-900 text-white"
            }`}
          >
            {isPlaying ? <PauseRounded fontSize="small" /> : <PlayArrowRounded fontSize="small" />}
            <span>{isPlaying ? "Pause 3D Motion" : "Play 3D Motion"}</span>
          </motion.button>

          <button
            type="button"
            aria-expanded={showTextView}
            onClick={() => setShowTextView((prev) => !prev)}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 text-xs font-bold cursor-pointer"
          >
            {showTextView ? "Hide Text Summary" : "Text-Only Summary"}
          </button>
        </div>
      </div>

      {showTextView && (
        <section
          aria-label="3D Cyclone Vortex Text Summary"
          className="bg-white border-2 border-sky-200 rounded-2xl p-4 space-y-3 text-slate-800 shadow-xs select-text"
        >
          <h3 className="font-bold text-slate-900 text-sm">
            Text Summary of 3D Storm Simulation — Cyclone {cyclone.name} (Demo Data)
          </h3>
          <p className="text-xs text-slate-700 leading-relaxed">
            This 3D model visualizes a Northern Hemisphere counterclockwise Rankine vortex for{" "}
            <strong>{cyclone.name}</strong> ({cyclone.category}) moving toward{" "}
            <strong>{cyclone.landfallZone}</strong>. Current simulated sustained winds are{" "}
            <strong>{simulatedWindSpeed} km/h</strong> with central pressure{" "}
            <strong>{cyclone.centralPressureHpa} hPa</strong> and an ocean surge mound of{" "}
            <strong>+{surgeMetrics.totalWaterLevelMeters} meters</strong> above normal tide.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <caption className="sr-only">3D Cyclone Anatomy and Live Parameters</caption>
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th scope="col" className="py-2 px-2.5 font-bold">Storm Zone / Parameter</th>
                  <th scope="col" className="py-2 px-2.5 font-bold">Simulated Value</th>
                  <th scope="col" className="py-2 px-2.5 font-bold">Safety Meaning</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-100">
                  <td className="py-2 px-2.5 font-semibold">Calm Eye Center</td>
                  <td className="py-2 px-2.5">{cyclone.centralPressureHpa} hPa</td>
                  <td className="py-2 px-2.5">Deceptively calm; do not go outside because the rear eyewall follows.</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-2 px-2.5 font-semibold">Eyewall Maximum Winds</td>
                  <td className="py-2 px-2.5">{simulatedWindSpeed} km/h (gusts {cyclone.gustsKmph} km/h)</td>
                  <td className="py-2 px-2.5">Strongest destructive winds; stay in an interior reinforced room.</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-2 px-2.5 font-semibold">Coastal Storm Surge Dome</td>
                  <td className="py-2 px-2.5">+{surgeMetrics.totalWaterLevelMeters} m ({surgeMetrics.inlandPenetrationKm} km inland)</td>
                  <td className="py-2 px-2.5">Evacuate low-lying beaches and estuaries early before roads flood.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[580px] rounded-3xl overflow-hidden border-2 border-sky-100 bg-[#e8f2fa] shadow-md flex flex-col">
        <div
          ref={containerRef}
          tabIndex={0}
          role="img"
          aria-label={`Interactive 3D simulation of Cyclone ${cyclone.name} with ${simulatedWindSpeed} km/h winds and ${surgeMetrics.totalWaterLevelMeters} meter storm surge. Use arrow keys to rotate, plus and minus to zoom, space to pause.`}
          onKeyDown={handleCanvasKeyDown}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
          className="w-full flex-1 z-0 cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          title="Drag or use arrow keys to rotate view | Scroll or +/- to zoom"
        />

        <VortexCameraControls
          selectedCameraPreset={selectedCameraPreset}
          showOceanWireframe={showOceanWireframe}
          showAnatomyLabels={showAnatomyLabels}
          onSelectPreset={handleSelectPreset}
          onToggleWireframe={() => setShowOceanWireframe((prev) => !prev)}
          onToggleAnatomy={() => setShowAnatomyLabels((prev) => !prev)}
        />

        <VortexTelemetryHud
          cyclone={cyclone}
          surgeMetrics={surgeMetrics}
          simulatedWindSpeed={simulatedWindSpeed}
          particleCount={particleCount}
          showAnatomyLabels={showAnatomyLabels}
          activeCallout={activeCallout}
          onWindSpeedChange={(speed) => setWindOverride({ cycloneId: cyclone.id, speed })}
          onSelectCallout={setActiveCallout}
        />

        <VortexBottomBar
          speedMultiplier={speedMultiplier}
          onSelectSpeed={setSpeedMultiplier}
          onResetView={() => handleSelectPreset("isometric")}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <motion.div
          whileHover={{ y: -3 }}
          className="bg-white border-2 border-sky-100 rounded-2xl p-4 shadow-xs space-y-1.5"
        >
          <div className="flex items-center gap-2 text-sky-800 font-bold text-xs uppercase tracking-wide">
            <AirRounded fontSize="small" />
            <span>Why Cyclones Spin in Circles</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            The Earth is constantly turning underneath the storm! In the Northern Hemisphere, this turning effect (called the <strong>Coriolis force</strong>) deflects winds to the right, causing the entire storm to spin counterclockwise.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3 }}
          className="bg-white border-2 border-amber-100 rounded-2xl p-4 shadow-xs space-y-1.5"
        >
          <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wide">
            <WavesRounded fontSize="small" />
            <span>Why Ocean Waves Mound Up</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Notice how the water bulges underneath the storm center in our 3D view? Low air pressure acts like a straw pulling water up, while ferocious winds drag deep water into shallow beaches.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3 }}
          className="bg-white border-2 border-emerald-100 rounded-2xl p-4 shadow-xs space-y-1.5"
        >
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-wide">
            <ScienceRounded fontSize="small" />
            <span>The Power of Early Warning</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Because satellites and 3D weather models track the spiral arms days before landfall, towns can move families to safety shelters, sandbag power stations, and save lives early!
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};
