import React from "react";
import ViewInArRounded from "@mui/icons-material/ViewInArRounded";
import CenterFocusStrongRounded from "@mui/icons-material/CenterFocusStrongRounded";
import WavesRounded from "@mui/icons-material/WavesRounded";
import GridViewRounded from "@mui/icons-material/GridViewRounded";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import RestartAltRounded from "@mui/icons-material/RestartAltRounded";
import { CameraPreset } from "../../hooks/useCycloneThreeScene";

interface VortexCameraControlsProps {
  selectedCameraPreset: CameraPreset;
  showOceanWireframe: boolean;
  showAnatomyLabels: boolean;
  onSelectPreset: (preset: CameraPreset) => void;
  onToggleWireframe: () => void;
  onToggleAnatomy: () => void;
}

export const VortexCameraControls: React.FC<VortexCameraControlsProps> = ({
  selectedCameraPreset,
  showOceanWireframe,
  showAnatomyLabels,
  onSelectPreset,
  onToggleWireframe,
  onToggleAnatomy,
}) => {
  return (
    <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
      <div className="bg-white/95 backdrop-blur-xs border-2 border-slate-200 rounded-2xl p-1.5 shadow-md flex flex-col gap-1 text-[11px] font-bold">
        <span className="text-[10px] uppercase tracking-wide text-slate-500 px-2 pt-0.5">
          Camera Views
        </span>
        <button
          type="button"
          onClick={() => onSelectPreset("isometric")}
          className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
            selectedCameraPreset === "isometric"
              ? "bg-sky-600 text-white shadow-xs"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          <ViewInArRounded fontSize="inherit" />
          <span>3D Orbit</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectPreset("satellite")}
          className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
            selectedCameraPreset === "satellite"
              ? "bg-sky-600 text-white shadow-xs"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          <CenterFocusStrongRounded fontSize="inherit" />
          <span>Top Satellite</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectPreset("shore")}
          className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
            selectedCameraPreset === "shore"
              ? "bg-sky-600 text-white shadow-xs"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          <WavesRounded fontSize="inherit" />
          <span>Beach View</span>
        </button>
      </div>

      <div className="bg-white/95 backdrop-blur-xs border-2 border-slate-200 rounded-2xl p-1.5 shadow-md flex flex-col gap-1 text-xs">
        <button
          type="button"
          onClick={onToggleWireframe}
          className={`px-3 py-1 rounded-xl font-bold flex items-center gap-1.5 transition-colors cursor-pointer text-[11px] ${
            showOceanWireframe ? "bg-indigo-600 text-white" : "text-slate-700 hover:bg-slate-100"
          }`}
          title="Toggle Ocean Surface Grid"
        >
          <GridViewRounded fontSize="inherit" />
          <span>Wave Grid</span>
        </button>
        <button
          type="button"
          onClick={onToggleAnatomy}
          className={`px-3 py-1 rounded-xl font-bold flex items-center gap-1.5 transition-colors cursor-pointer text-[11px] ${
            showAnatomyLabels ? "bg-emerald-600 text-white" : "text-slate-700 hover:bg-slate-100"
          }`}
          title="Toggle Storm Anatomy Callouts"
        >
          <InfoOutlined fontSize="inherit" />
          <span>Anatomy Tips</span>
        </button>
      </div>
    </div>
  );
};

interface VortexBottomBarProps {
  speedMultiplier: number;
  onSelectSpeed: (speed: number) => void;
  onResetView: () => void;
}

export const VortexBottomBar: React.FC<VortexBottomBarProps> = ({
  speedMultiplier,
  onSelectSpeed,
  onResetView,
}) => {
  return (
    <div className="bg-white border-t border-slate-200 p-3 px-4 flex items-center justify-between gap-3 text-xs z-10 rounded-b-3xl shadow-xs">
      <div className="flex items-center gap-2">
        <span className="font-bold text-slate-700 hidden sm:inline">Rotation Speed:</span>
        {[0.5, 1, 2].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onSelectSpeed(s)}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              speedMultiplier === s
                ? "bg-sky-600 text-white shadow-xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {s}x Speed
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 text-slate-600 text-xs font-medium">
        <span className="hidden md:inline">Drag or use Arrow keys to orbit · +/- to zoom</span>
        <button
          type="button"
          onClick={onResetView}
          className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors cursor-pointer flex items-center gap-1"
        >
          <RestartAltRounded fontSize="inherit" />
          <span>Reset 3D View</span>
        </button>
      </div>
    </div>
  );
};
