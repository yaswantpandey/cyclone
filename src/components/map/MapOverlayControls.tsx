import React from "react";
import { motion } from "motion/react";
import AddRounded from "@mui/icons-material/AddRounded";
import RemoveRounded from "@mui/icons-material/RemoveRounded";
import CenterFocusStrongRounded from "@mui/icons-material/CenterFocusStrongRounded";
import WavesRounded from "@mui/icons-material/WavesRounded";
import LocalFireDepartmentRounded from "@mui/icons-material/LocalFireDepartmentRounded";
import LayersRounded from "@mui/icons-material/LayersRounded";
import PlayArrowRounded from "@mui/icons-material/PlayArrowRounded";
import PauseRounded from "@mui/icons-material/PauseRounded";
import RestartAltRounded from "@mui/icons-material/RestartAltRounded";
import ViewInArRounded from "@mui/icons-material/ViewInArRounded";
import { OSM_STYLES, OsmStyleKey } from "../../data/osmStyles";
import { HeatmapStats } from "../../utils/mapVulnerability";

interface MapHudControlsProps {
  onSwitchTo3D?: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onRecenter: () => void;
  onZoomLandfall: () => void;
  showVulnerabilityHeatmap: boolean;
  onToggleHeatmap: () => void;
  showRedAlertFloodZones: boolean;
  onToggleRedZones: () => void;
  selectedOsmStyle: OsmStyleKey;
  onSelectOsmStyle: (style: OsmStyleKey) => void;
  showLayerPanel: boolean;
  onToggleLayerPanel: () => void;
}

export const MapHudControls: React.FC<MapHudControlsProps> = ({
  onSwitchTo3D,
  onZoomIn,
  onZoomOut,
  onRecenter,
  onZoomLandfall,
  showVulnerabilityHeatmap,
  onToggleHeatmap,
  showRedAlertFloodZones,
  onToggleRedZones,
  selectedOsmStyle,
  onSelectOsmStyle,
  showLayerPanel,
  onToggleLayerPanel,
}) => {
  return (
    <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
      {onSwitchTo3D && (
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onSwitchTo3D}
          className="px-3 py-1.5 rounded-xl border-2 border-indigo-200 bg-gradient-to-r from-indigo-500 to-sky-600 text-white flex items-center justify-center gap-1.5 transition-all text-xs font-black cursor-pointer shadow-md"
          title="Launch Three.js 3D Storm Simulator"
        >
          <ViewInArRounded fontSize="small" />
          <span>3D Storm View</span>
        </motion.button>
      )}
      <div className="flex items-center gap-1">
        <motion.button
          type="button"
          aria-label="Zoom in map"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onZoomIn}
          className="w-8 h-8 rounded-xl bg-white border-2 border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center justify-center transition-colors text-base font-bold shadow-xs cursor-pointer"
          title="Zoom In"
        >
          <AddRounded fontSize="small" />
        </motion.button>
        <motion.button
          type="button"
          aria-label="Zoom out map"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onZoomOut}
          className="w-8 h-8 rounded-xl bg-white border-2 border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center justify-center transition-colors text-base font-bold shadow-xs cursor-pointer"
          title="Zoom Out"
        >
          <RemoveRounded fontSize="small" />
        </motion.button>
      </div>
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onRecenter}
        className="px-2.5 h-8 rounded-xl bg-white border-2 border-sky-200 text-sky-700 hover:bg-sky-50 flex items-center justify-center gap-1 transition-colors text-xs font-bold shadow-xs cursor-pointer"
        title="Recenter on Cyclone Eye"
      >
        <CenterFocusStrongRounded fontSize="inherit" className="text-sky-600" />
        <span>Eye</span>
      </motion.button>
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onZoomLandfall}
        className="px-2.5 h-8 rounded-xl bg-white border-2 border-amber-200 text-amber-800 hover:bg-amber-50 flex items-center justify-center gap-1 transition-colors text-xs font-bold shadow-xs cursor-pointer"
        title="Focus Landfall Arc"
      >
        <WavesRounded fontSize="inherit" className="text-amber-700" />
        <span>Waves</span>
      </motion.button>
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onToggleHeatmap}
        className={`px-3 py-1 rounded-xl border-2 flex items-center justify-center gap-1 transition-all text-xs font-bold cursor-pointer shadow-xs ${
          showVulnerabilityHeatmap
            ? "bg-rose-600 border-rose-700 text-white"
            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
        }`}
        title="Toggle Vulnerability Heatmap"
      >
        <LocalFireDepartmentRounded fontSize="inherit" />
        <span>Heatmap</span>
      </motion.button>
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onToggleRedZones}
        className={`px-2.5 sm:px-3 py-1 rounded-xl border-2 flex items-center justify-center gap-1.5 transition-all text-xs font-black cursor-pointer shadow-xs ${
          showRedAlertFloodZones
            ? "bg-rose-600 border-rose-700 text-white shadow-rose-200 shadow-md"
            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
        }`}
        title="Toggle River Flood Red Zones & CWC Gauging Stations"
      >
        <span>🚨</span>
        <span className="hidden sm:inline">Flood Red Zones</span>
        <span className="sm:hidden">Red Zones</span>
      </motion.button>
      <div className="hidden sm:flex items-center bg-white border-2 border-slate-200 rounded-xl px-2 py-1 text-xs shadow-xs">
        <label htmlFor="quick-osm-select" className="text-slate-600 font-bold mr-1 flex items-center gap-1">
          <span>🗺️</span>
          <span className="hidden lg:inline text-[11px] text-slate-600">OSM:</span>
        </label>
        <select
          id="quick-osm-select"
          value={selectedOsmStyle}
          onChange={(e) => onSelectOsmStyle(e.target.value as OsmStyleKey)}
          className="bg-transparent text-slate-800 font-bold focus:outline-none cursor-pointer text-xs"
          title="Switch OpenStreetMap base layer"
        >
          {(Object.keys(OSM_STYLES) as OsmStyleKey[]).map((k) => (
            <option key={k} value={k}>
              {OSM_STYLES[k].shortName}
            </option>
          ))}
        </select>
      </div>
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onToggleLayerPanel}
        className={`px-3 py-1 rounded-xl border-2 flex items-center justify-center gap-1 transition-all text-xs font-bold cursor-pointer shadow-xs ${
          showLayerPanel
            ? "bg-sky-600 border-sky-700 text-white"
            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
        }`}
        title="Toggle Map Layers"
      >
        <LayersRounded fontSize="inherit" />
        <span>Layers</span>
      </motion.button>
    </div>
  );
};

interface MapFooterOverlaysProps {
  selectedOsmStyle: OsmStyleKey;
  heatmapStats: HeatmapStats;
  pulsingCount: number;
  pulseThreshold: number;
  isPlayingTimeline: boolean;
  selectedTimeHour: number;
  onTogglePlay: () => void;
  onSelectHour: (hr: number) => void;
  onResetTimeline: () => void;
}

export const MapFooterOverlays: React.FC<MapFooterOverlaysProps> = ({
  selectedOsmStyle,
  heatmapStats,
  pulsingCount,
  pulseThreshold,
  isPlayingTimeline,
  selectedTimeHour,
  onTogglePlay,
  onSelectHour,
  onResetTimeline,
}) => {
  return (
    <>
      <div className="absolute bottom-16 sm:bottom-20 left-3 z-10 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-xl px-2.5 py-1 text-[11px] text-slate-700 shadow-md flex items-center gap-1.5 pointer-events-auto">
        <span className="font-extrabold text-sky-800 flex items-center gap-1">
          <span>🗺️</span>
          <span>{OSM_STYLES[selectedOsmStyle]?.shortName || "OpenStreetMap"}</span>
        </span>
        <span className="text-slate-300">|</span>
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-600 hover:text-sky-700 underline font-medium"
        >
          © OSM Contributors
        </a>
      </div>

      <div className="hidden sm:flex absolute bottom-16 right-3 z-10 bg-white/95 backdrop-blur-xs border-2 border-slate-200 rounded-2xl p-3 text-xs flex-col gap-1.5 max-w-xs shadow-lg">
        <div className="flex items-center justify-between gap-4 text-slate-800">
          <span className="font-bold text-xs">Risk Heatmap Scale</span>
          <span className="font-black text-rose-700 text-xs">{heatmapStats.avgScore}/100 Average</span>
        </div>

        <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden flex">
          <div className="h-full bg-emerald-500 w-1/4" title="Low Risk" />
          <div className="h-full bg-amber-400 w-1/4" title="Moderate" />
          <div className="h-full bg-orange-500 w-1/4" title="High Risk" />
          <div className="h-full bg-rose-600 w-1/4" title="Severe Alert" />
        </div>

        <div className="flex justify-between text-[10px] font-bold">
          <span className="text-emerald-700">Safe</span>
          <span className="text-amber-800">Watch</span>
          <span className="text-orange-700">High</span>
          <span className="text-rose-700">Severe</span>
        </div>

        <div className="flex items-center justify-between pt-1.5 border-t border-slate-100 text-slate-600 text-xs">
          <span>Protected Places:</span>
          <strong className="text-emerald-700">
            {heatmapStats.hardenedCount} of {heatmapStats.totalCount} ready
          </strong>
        </div>

        {pulsingCount > 0 && (
          <div className="flex items-center justify-between text-rose-700 font-bold text-xs bg-rose-50 px-2 py-0.5 rounded-lg border border-rose-200">
            <span>⚠️ High Alert (&gt;{pulseThreshold}):</span>
            <span>{pulsingCount} places</span>
          </div>
        )}
      </div>

      <div className="bg-white border-t border-slate-200 p-2.5 sm:p-3 px-3 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 text-xs z-10 rounded-b-3xl shadow-xs">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onTogglePlay}
            className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs flex items-center gap-1"
          >
            {isPlayingTimeline ? <PauseRounded fontSize="small" /> : <PlayArrowRounded fontSize="small" />}
            <span>{isPlayingTimeline ? "Pause" : "Play Motion"}</span>
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onResetTimeline}
            className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1"
          >
            <RestartAltRounded fontSize="small" />
            <span>Reset</span>
          </motion.button>
          <span className="text-sky-800 text-xs font-black ml-1.5 hidden sm:inline">
            {selectedTimeHour === 0
              ? "🌀 Storm Landfall (Peak)"
              : selectedTimeHour < 0
                ? `⏳ In ${Math.abs(selectedTimeHour)}h: Approaching Coast`
                : `💨 In +${selectedTimeHour}h: Storm Moving Inland`}
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {[-36, -24, -12, 0, 6, 12, 18, 24].map((hr) => (
            <motion.button
              key={hr}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectHour(hr)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedTimeHour === hr
                  ? "bg-sky-600 text-white shadow-xs scale-105"
                  : hr === 0
                    ? "bg-rose-100 text-rose-800 border border-rose-300 hover:bg-rose-200"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {hr === 0 ? "Landfall" : hr > 0 ? `+${hr}h` : `${hr}h`}
            </motion.button>
          ))}
        </div>
      </div>
    </>
  );
};
