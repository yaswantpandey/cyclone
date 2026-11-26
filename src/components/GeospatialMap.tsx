import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  CycloneSystem,
  GEELayer,
  InfrastructureAsset,
  SurgeMetrics,
  RainfallMetrics,
  GeminiRiskAnalysis,
} from "../types/cyclone";
import { INITIAL_GEE_LAYERS } from "../data/cycloneScenarios";
import { OsmStyleKey } from "../data/osmStyles";
import { computeAssetRisks, computeHeatmapStats } from "../utils/mapVulnerability";
import { useLeafletCycloneMap } from "../hooks/useLeafletCycloneMap";
import { MapLayerDock } from "./map/MapLayerDock";
import { MapFooterOverlays, MapHudControls } from "./map/MapOverlayControls";

export interface GeospatialMapProps {
  cyclone: CycloneSystem;
  geeLayers?: GEELayer[];
  onToggleGeeLayer?: (id: string) => void;
  onUpdateGeeOpacity?: (id: string, opacity: number) => void;
  infrastructure: InfrastructureAsset[];
  onToggleHardening: (id: string) => void;
  surgeMetrics: SurgeMetrics;
  rainfallMetrics?: RainfallMetrics;
  selectedTimeHour?: number;
  onSelectTimeHour?: (hr: number | ((prev: number) => number)) => void;
  onSimulateCustom?: () => void;
  geminiAnalysis?: GeminiRiskAnalysis | null;
  onRunGeminiAssessment?: () => void;
  isAnalyzing?: boolean;
  onSwitchTo3D?: () => void;
}

const TIMELINE_HOURS = [-36, -24, -12, 0, 6, 12, 18, 24] as const;

export const GeospatialMap: React.FC<GeospatialMapProps> = ({
  cyclone,
  geeLayers: propGeeLayers,
  onToggleGeeLayer: propOnToggleGeeLayer,
  infrastructure = [],
  onToggleHardening,
  surgeMetrics,
  rainfallMetrics,
  selectedTimeHour: propSelectedTimeHour,
  onSelectTimeHour: propOnSelectTimeHour,
  geminiAnalysis,
  onSwitchTo3D,
}) => {
  const [selectedOsmStyle, setSelectedOsmStyle] = useState<OsmStyleKey>("osm-standard");
  const [showRedAlertFloodZones, setShowRedAlertFloodZones] = useState<boolean>(true);
  const [internalGeeLayers, setInternalGeeLayers] = useState<GEELayer[]>(INITIAL_GEE_LAYERS);
  const geeLayers = propGeeLayers || internalGeeLayers;

  const handleToggleGee = (id: string) => {
    if (propOnToggleGeeLayer) {
      propOnToggleGeeLayer(id);
    } else {
      setInternalGeeLayers((prev) =>
        prev.map((l) => (l.id === id ? { ...l, enabled: !l.enabled } : l))
      );
    }
  };

  const [internalTimeHour, setInternalTimeHour] = useState<number>(0);
  const selectedTimeHour =
    propSelectedTimeHour !== undefined ? propSelectedTimeHour : internalTimeHour;

  const setSelectedTimeHour = useCallback(
    (hr: number | ((prev: number) => number)) => {
      if (propOnSelectTimeHour) {
        propOnSelectTimeHour(hr);
      } else {
        setInternalTimeHour(hr);
      }
    },
    [propOnSelectTimeHour]
  );

  const [isPlayingTimeline, setIsPlayingTimeline] = useState(false);
  const [showLayerPanel, setShowLayerPanel] = useState(true);
  const [filterInfraType, setFilterInfraType] = useState<string>("all");
  const [showConeOfUncertainty, setShowConeOfUncertainty] = useState(true);
  const [showWindRadii, setShowWindRadii] = useState(true);
  const [showSurgePolygon, setShowSurgePolygon] = useState(true);
  const [showVulnerabilityHeatmap, setShowVulnerabilityHeatmap] = useState(true);
  const [heatmapOpacity, setHeatmapOpacity] = useState(0.65);
  const [heatmapRadiusMultiplier, setHeatmapRadiusMultiplier] = useState(1.0);
  const [pulseThreshold, setPulseThreshold] = useState<number>(80);
  const [showTextSummary, setShowTextSummary] = useState<boolean>(false);

  const activeEyeData = useMemo(() => {
    let pos: [number, number] = cyclone?.currentPosition || [20.5, 87.5];
    let wind = cyclone?.maxWindSpeedKmph || 160;
    let pressure = cyclone?.centralPressureHpa || 960;
    const allPoints = [...(cyclone?.trackHistory || []), ...(cyclone?.forecastTrack || [])];
    const matched = allPoints.find((p) => p.timeOffsetHours === selectedTimeHour);
    if (matched) {
      pos = [matched.lat, matched.lng];
      wind = matched.windSpeedKmph;
      pressure = matched.centralPressureHpa;
    }
    return { pos, wind, pressure };
  }, [cyclone, selectedTimeHour]);

  const calculatedRisks = useMemo(
    () => computeAssetRisks(infrastructure, geminiAnalysis, activeEyeData.pos, cyclone),
    [infrastructure, geminiAnalysis, activeEyeData.pos, cyclone]
  );

  const heatmapStats = useMemo(() => computeHeatmapStats(calculatedRisks), [calculatedRisks]);

  const pulsingCount = useMemo(
    () => calculatedRisks.filter((r) => r.finalScore > pulseThreshold).length,
    [calculatedRisks, pulseThreshold]
  );

  const { mapContainerRef, zoomIn, zoomOut, recenterEye, zoomLandfall } = useLeafletCycloneMap({
    cyclone,
    selectedOsmStyle,
    geeLayers,
    filterInfraType,
    showConeOfUncertainty,
    showWindRadii,
    showSurgePolygon,
    showVulnerabilityHeatmap,
    showRedAlertFloodZones,
    heatmapOpacity,
    heatmapRadiusMultiplier,
    pulseThreshold,
    calculatedRisks,
    heatmapStats,
    activeEyeData,
    surgeMetrics,
    rainfallMetrics,
    onToggleHardening,
  });

  useEffect(() => {
    if (!isPlayingTimeline) return;
    const interval = window.setInterval(() => {
      setSelectedTimeHour((prev: number) => {
        const currentIndex = TIMELINE_HOURS.indexOf(prev as (typeof TIMELINE_HOURS)[number]);
        if (currentIndex === -1 || currentIndex >= TIMELINE_HOURS.length - 1) {
          return TIMELINE_HOURS[0];
        }
        return TIMELINE_HOURS[currentIndex + 1];
      });
    }, 1500);
    return () => window.clearInterval(interval);
  }, [isPlayingTimeline, setSelectedTimeHour]);

  return (
    <div className="space-y-3">
    <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden border-2 border-sky-100 bg-sky-50 shadow-md flex flex-col">
      <div
        ref={mapContainerRef}
        role="region"
        aria-label={`Interactive cyclone track and flood risk map for Cyclone ${cyclone.name}`}
        className="w-full flex-1 z-0"
      />

      <MapHudControls
        onSwitchTo3D={onSwitchTo3D}
        onZoomIn={zoomIn}
        onZoomOut={zoomOut}
        onRecenter={recenterEye}
        onZoomLandfall={zoomLandfall}
        showVulnerabilityHeatmap={showVulnerabilityHeatmap}
        onToggleHeatmap={() => setShowVulnerabilityHeatmap((prev) => !prev)}
        showRedAlertFloodZones={showRedAlertFloodZones}
        onToggleRedZones={() => setShowRedAlertFloodZones((prev) => !prev)}
        selectedOsmStyle={selectedOsmStyle}
        onSelectOsmStyle={setSelectedOsmStyle}
        showLayerPanel={showLayerPanel}
        onToggleLayerPanel={() => setShowLayerPanel((prev) => !prev)}
      />

      {showLayerPanel && (
        <MapLayerDock
          selectedOsmStyle={selectedOsmStyle}
          onSelectOsmStyle={setSelectedOsmStyle}
          showVulnerabilityHeatmap={showVulnerabilityHeatmap}
          onToggleHeatmap={() => setShowVulnerabilityHeatmap((prev) => !prev)}
          heatmapOpacity={heatmapOpacity}
          onChangeHeatmapOpacity={setHeatmapOpacity}
          heatmapRadiusMultiplier={heatmapRadiusMultiplier}
          onChangeHeatmapRadius={setHeatmapRadiusMultiplier}
          pulseThreshold={pulseThreshold}
          onChangePulseThreshold={setPulseThreshold}
          geminiAnalysis={geminiAnalysis}
          geeLayers={geeLayers}
          onToggleGee={handleToggleGee}
          showRedAlertFloodZones={showRedAlertFloodZones}
          onToggleRedAlertZones={() => setShowRedAlertFloodZones((prev) => !prev)}
          showConeOfUncertainty={showConeOfUncertainty}
          onToggleCone={() => setShowConeOfUncertainty((prev) => !prev)}
          showWindRadii={showWindRadii}
          onToggleWindRadii={() => setShowWindRadii((prev) => !prev)}
          showSurgePolygon={showSurgePolygon}
          onToggleSurgePolygon={() => setShowSurgePolygon((prev) => !prev)}
          filterInfraType={filterInfraType}
          onChangeFilterInfra={setFilterInfraType}
          infraCount={infrastructure.length}
          onClose={() => setShowLayerPanel(false)}
        />
      )}

      <MapFooterOverlays
        selectedOsmStyle={selectedOsmStyle}
        heatmapStats={heatmapStats}
        pulsingCount={pulsingCount}
        pulseThreshold={pulseThreshold}
        isPlayingTimeline={isPlayingTimeline}
        selectedTimeHour={selectedTimeHour}
        onTogglePlay={() => setIsPlayingTimeline((prev) => !prev)}
        onSelectHour={(hr) => {
          setIsPlayingTimeline(false);
          setSelectedTimeHour(hr);
        }}
        onResetTimeline={() => {
          setIsPlayingTimeline(false);
          setSelectedTimeHour(0);
        }}
      />
    </div>

    <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-xs space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-bold text-slate-900 text-xs sm:text-sm">
            Accessible Map Text Summary &amp; Data Table (Demo Simulation Data)
          </h2>
          <p className="text-slate-600 text-[11px]">
            Cyclone {cyclone.name} ({cyclone.category}) at {activeEyeData.wind} km/h ·{" "}
            {activeEyeData.pressure} hPa · Peak coastal wave rise +{surgeMetrics.totalWaterLevelMeters}m ·{" "}
            {calculatedRisks.length} tracked community lifelines.
          </p>
        </div>
        <button
          type="button"
          aria-expanded={showTextSummary}
          onClick={() => setShowTextSummary((prev) => !prev)}
          className="px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 font-bold cursor-pointer"
        >
          {showTextSummary ? "Hide Text & Table View" : "Show Text & Table View"}
        </button>
      </div>

      {showTextSummary && (
        <div className="space-y-4 pt-2 border-t border-slate-100">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <caption className="text-left font-bold text-slate-800 pb-2">
                Tracked Shelters &amp; Community Lifelines ({calculatedRisks.length})
              </caption>
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                  <th scope="col" className="py-2 px-2.5 font-bold">Facility</th>
                  <th scope="col" className="py-2 px-2.5 font-bold">Risk Score</th>
                  <th scope="col" className="py-2 px-2.5 font-bold">Status</th>
                  <th scope="col" className="py-2 px-2.5 font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {calculatedRisks.map(({ asset, finalScore }) => (
                  <tr key={asset.id} className="border-b border-slate-100">
                    <td className="py-2 px-2.5 font-semibold text-slate-900">{asset.name}</td>
                    <td className="py-2 px-2.5 text-slate-800">{Math.round(finalScore)} / 100</td>
                    <td className="py-2 px-2.5">
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold text-[11px] ${
                          asset.isHardened
                            ? "bg-emerald-100 text-emerald-900"
                            : finalScore >= 80
                              ? "bg-rose-100 text-rose-900"
                              : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {asset.isHardened ? "Hardened" : asset.riskLevel}
                      </span>
                    </td>
                    <td className="py-2 px-2.5">
                      <button
                        type="button"
                        onClick={() => onToggleHardening(asset.id)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold cursor-pointer"
                      >
                        {asset.isHardened ? "Undo Hardening" : "Mark Hardened"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {(rainfallMetrics?.redAlertZones?.length ?? 0) > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <caption className="text-left font-bold text-slate-800 pb-2">
                  Simulated River Flood Red Alert Zones (Demo Data)
                </caption>
                <thead>
                  <tr className="border-b border-slate-200 bg-rose-50 text-rose-950">
                    <th scope="col" className="py-2 px-2.5 font-bold">Zone</th>
                    <th scope="col" className="py-2 px-2.5 font-bold">District / State</th>
                    <th scope="col" className="py-2 px-2.5 font-bold">Rivers</th>
                    <th scope="col" className="py-2 px-2.5 font-bold">Ground Summary</th>
                  </tr>
                </thead>
                <tbody>
                  {rainfallMetrics?.redAlertZones?.map((z) => (
                    <tr key={z.id} className="border-b border-slate-100">
                      <td className="py-2 px-2.5 font-bold text-rose-900">{z.zoneName}</td>
                      <td className="py-2 px-2.5 text-slate-800">
                        {z.district}, {z.state}
                      </td>
                      <td className="py-2 px-2.5 text-slate-800">{z.riversInvolved.join(", ")}</td>
                      <td className="py-2 px-2.5 text-slate-700">{z.keyIssues}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  </div>
  );
};
