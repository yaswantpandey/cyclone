import React from "react";
import { GEELayer, GeminiRiskAnalysis } from "../../types/cyclone";
import { OSM_STYLES, OsmStyleKey } from "../../data/osmStyles";

interface MapLayerDockProps {
  selectedOsmStyle: OsmStyleKey;
  onSelectOsmStyle: (style: OsmStyleKey) => void;
  showVulnerabilityHeatmap: boolean;
  onToggleHeatmap: () => void;
  heatmapOpacity: number;
  onChangeHeatmapOpacity: (val: number) => void;
  heatmapRadiusMultiplier: number;
  onChangeHeatmapRadius: (val: number) => void;
  pulseThreshold: number;
  onChangePulseThreshold: (val: number) => void;
  geminiAnalysis?: GeminiRiskAnalysis | null;
  geeLayers: GEELayer[];
  onToggleGee: (id: string) => void;
  showRedAlertFloodZones: boolean;
  onToggleRedAlertZones: () => void;
  showConeOfUncertainty: boolean;
  onToggleCone: () => void;
  showWindRadii: boolean;
  onToggleWindRadii: () => void;
  showSurgePolygon: boolean;
  onToggleSurgePolygon: () => void;
  filterInfraType: string;
  onChangeFilterInfra: (type: string) => void;
  infraCount: number;
  onClose: () => void;
}

export const MapLayerDock: React.FC<MapLayerDockProps> = ({
  selectedOsmStyle,
  onSelectOsmStyle,
  showVulnerabilityHeatmap,
  onToggleHeatmap,
  heatmapOpacity,
  onChangeHeatmapOpacity,
  heatmapRadiusMultiplier,
  onChangeHeatmapRadius,
  pulseThreshold,
  onChangePulseThreshold,
  geminiAnalysis,
  geeLayers,
  onToggleGee,
  showRedAlertFloodZones,
  onToggleRedAlertZones,
  showConeOfUncertainty,
  onToggleCone,
  showWindRadii,
  onToggleWindRadii,
  showSurgePolygon,
  onToggleSurgePolygon,
  filterInfraType,
  onChangeFilterInfra,
  infraCount,
  onClose,
}) => {
  return (
    <div className="absolute top-3 left-3 z-10 w-80 max-h-[520px] flex flex-col bg-white/95 backdrop-blur-xs border-2 border-sky-100 rounded-3xl p-4 text-xs shadow-xl overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2.5">
        <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
          <span>🗺️</span>
          <span>Map Layers & Overlays</span>
        </span>
        <button
          type="button"
          aria-label="Close map layers panel"
          onClick={onClose}
          className="text-slate-500 hover:text-slate-800 w-6 h-6 rounded-full hover:bg-slate-100 flex items-center justify-center text-xs font-bold cursor-pointer"
        >
          ✕
        </button>
      </div>

      <div className="overflow-y-auto space-y-2.5 pr-1">
        <div className="p-3 rounded-2xl border-2 border-sky-100 bg-sky-50/70 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-sky-950 text-xs flex items-center gap-1.5">
              <span>🗺️</span>
              <span>OpenStreetMap Basemap</span>
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-200/80 text-sky-800">
              Live OSM
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {(Object.keys(OSM_STYLES) as OsmStyleKey[]).map((key) => {
              const item = OSM_STYLES[key];
              const isSelected = selectedOsmStyle === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectOsmStyle(key)}
                  className={`px-2 py-1.5 rounded-xl text-[10px] font-bold transition-all text-center flex flex-col items-center justify-center cursor-pointer border ${
                    isSelected
                      ? "bg-sky-600 text-white border-sky-700 shadow-xs"
                      : "bg-white text-slate-700 hover:bg-slate-100 border-slate-200"
                  }`}
                >
                  <span className="truncate w-full leading-tight">{item.shortName}</span>
                  <span className={`text-[8px] mt-0.5 opacity-90 ${isSelected ? "text-sky-100" : "text-slate-500"}`}>
                    {item.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-3 rounded-2xl border-2 border-rose-100 bg-rose-50/50">
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showVulnerabilityHeatmap}
                onChange={onToggleHeatmap}
                className="w-4 h-4 rounded text-rose-600 focus:ring-0 cursor-pointer"
              />
              <span className="font-bold text-rose-950 text-xs">🔥 Risk & Flood Heatmap</span>
            </label>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">
              AI Model
            </span>
          </div>

          {showVulnerabilityHeatmap && (
            <div className="mt-2.5 space-y-2 pt-2 border-t border-rose-200/80 text-xs">
              <div className="flex items-center gap-2">
                <label htmlFor="heatmap-opacity" className="text-slate-600 w-16 text-[11px]">
                  Glow:
                </label>
                <input
                  id="heatmap-opacity"
                  type="range"
                  min="0.15"
                  max="1"
                  step="0.05"
                  value={heatmapOpacity}
                  onChange={(e) => onChangeHeatmapOpacity(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-rose-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
                />
                <span className="text-slate-700 font-bold w-8 text-right text-[11px]">
                  {Math.round(heatmapOpacity * 100)}%
                </span>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="heatmap-radius" className="text-slate-600 w-16 text-[11px]">
                  Spread:
                </label>
                <input
                  id="heatmap-radius"
                  type="range"
                  min="0.6"
                  max="1.8"
                  step="0.1"
                  value={heatmapRadiusMultiplier}
                  onChange={(e) => onChangeHeatmapRadius(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-rose-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
                />
                <span className="text-slate-700 font-bold w-8 text-right text-[11px]">
                  {heatmapRadiusMultiplier.toFixed(1)}x
                </span>
              </div>

              <div className="flex items-center gap-2 pt-1 border-t border-rose-200/80">
                <label htmlFor="heatmap-threshold" className="text-slate-600 w-16 text-[11px]">
                  Alert &gt;:
                </label>
                <input
                  id="heatmap-threshold"
                  type="range"
                  min="60"
                  max="90"
                  step="5"
                  value={pulseThreshold}
                  onChange={(e) => onChangePulseThreshold(parseInt(e.target.value, 10))}
                  className="w-full h-1.5 bg-rose-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
                />
                <span className="text-rose-700 font-black w-8 text-right text-[11px]">
                  {pulseThreshold}
                </span>
              </div>

              <div className="p-2 bg-white rounded-xl border border-rose-200 grid grid-cols-2 gap-1.5 text-[10px]">
                <div className="flex justify-between text-slate-700">
                  <span>⚡ Power:</span>
                  <strong className="text-rose-700">
                    {geminiAnalysis?.criticalLifelineRiskScore?.powerGrid ?? 88}%
                  </strong>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>🛣️ Roads:</span>
                  <strong className="text-amber-800">
                    {geminiAnalysis?.criticalLifelineRiskScore?.arterialRoads ?? 92}%
                  </strong>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>🏥 Shelters:</span>
                  <strong className="text-emerald-700">
                    {geminiAnalysis?.criticalLifelineRiskScore?.medicalShelters ?? 65}%
                  </strong>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>💧 Water:</span>
                  <strong className="text-sky-700">
                    {geminiAnalysis?.criticalLifelineRiskScore?.waterTreatment ?? 78}%
                  </strong>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          {geeLayers.map((layer) => (
            <div
              key={layer.id}
              className="p-2 rounded-xl border border-slate-200 bg-white hover:border-sky-300 transition-colors"
            >
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={layer.enabled}
                  onChange={() => onToggleGee(layer.id)}
                  className="w-4 h-4 rounded text-sky-600 focus:ring-0 cursor-pointer"
                />
                <span className="text-slate-800 text-xs font-semibold">{layer.name}</span>
              </label>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={onToggleRedAlertZones}
            className={`px-3 py-1 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              showRedAlertFloodZones
                ? "bg-rose-600 text-white border-rose-700 shadow-xs"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            🚨 River Flood Red Zones
          </button>
          <button
            type="button"
            onClick={onToggleCone}
            className={`px-3 py-1 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              showConeOfUncertainty
                ? "bg-amber-700 text-white border-amber-800 shadow-xs"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            🎯 Storm Path
          </button>
          <button
            type="button"
            onClick={onToggleWindRadii}
            className={`px-3 py-1 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              showWindRadii
                ? "bg-rose-600 text-white border-rose-700 shadow-xs"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            💨 Strong Winds
          </button>
          <button
            type="button"
            onClick={onToggleSurgePolygon}
            className={`px-3 py-1 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              showSurgePolygon
                ? "bg-sky-600 text-white border-sky-700 shadow-xs"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            🌊 Flood Zone
          </button>
        </div>

        <div className="pt-2 border-t border-slate-100">
          <label htmlFor="map-infra-filter" className="text-[11px] font-bold text-slate-700 block mb-1">
            Filter Places on Map:
          </label>
          <select
            id="map-infra-filter"
            value={filterInfraType}
            onChange={(e) => onChangeFilterInfra(e.target.value)}
            className="w-full bg-white border border-slate-200 text-slate-800 rounded-xl px-2.5 py-1.5 text-xs font-semibold focus:outline-none cursor-pointer"
          >
            <option value="all">Show All Places ({infraCount})</option>
            <option value="power_substation">⚡ Power Stations (PWR)</option>
            <option value="arterial_highway">🛣️ Highways & Roads (HWY)</option>
            <option value="hospital_shelter">🏥 Hospitals & Shelters (MED)</option>
            <option value="water_facility">💧 Clean Water Plants (WTR)</option>
            <option value="telecom_tower">📡 Cell & Radio Towers (TEL)</option>
          </select>
        </div>
      </div>
    </div>
  );
};
