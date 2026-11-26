import { useCallback, useEffect, useRef } from "react";
import L from "leaflet";
import { CycloneSystem, GEELayer, RainfallMetrics, SurgeMetrics } from "../types/cyclone";
import { OSM_STYLES, OsmStyleKey } from "../data/osmStyles";
import { CalculatedAssetRisk, HeatmapStats } from "../utils/mapVulnerability";
import { escapeHtml } from "../utils/htmlEscape";

interface UseLeafletCycloneMapOptions {
  cyclone: CycloneSystem;
  selectedOsmStyle: OsmStyleKey;
  geeLayers: GEELayer[];
  filterInfraType: string;
  showConeOfUncertainty: boolean;
  showWindRadii: boolean;
  showSurgePolygon: boolean;
  showVulnerabilityHeatmap: boolean;
  showRedAlertFloodZones: boolean;
  heatmapOpacity: number;
  heatmapRadiusMultiplier: number;
  pulseThreshold: number;
  calculatedRisks: CalculatedAssetRisk[];
  heatmapStats: HeatmapStats;
  activeEyeData: { pos: [number, number]; wind: number; pressure: number };
  surgeMetrics: SurgeMetrics;
  rainfallMetrics?: RainfallMetrics;
  onToggleHardening: (id: string) => void;
}

const COASTAL_SURGE_POLYGON: [number, number][] = [
  [20.72, 87.05],
  [20.85, 87.02],
  [21.15, 87.08],
  [21.42, 87.12],
  [21.65, 87.25],
  [21.72, 87.45],
  [21.68, 87.55],
  [21.45, 87.28],
  [21.28, 86.95],
  [21.12, 86.88],
  [20.95, 86.84],
  [20.75, 86.92],
];

const LOW_ELEVATION_CONTOURS: [number, number][] = [
  [20.65, 86.85],
  [20.88, 86.82],
  [21.22, 86.75],
  [21.55, 86.85],
  [21.75, 87.15],
  [21.62, 87.12],
  [21.32, 86.88],
  [20.85, 86.9],
];

const REGIONAL_CORRIDOR: [number, number][] = [
  [20.7, 87.05],
  [20.82, 86.96],
  [21.15, 87.08],
  [21.35, 86.78],
  [21.46, 87.01],
  [21.65, 87.25],
  [21.75, 87.45],
  [21.68, 87.55],
  [21.5, 87.25],
  [21.25, 86.95],
  [20.95, 86.85],
  [20.75, 86.9],
];

function getInfraEmoji(type: string): string {
  if (type === "power_substation") return "⚡";
  if (type === "arterial_highway") return "🛣️";
  if (type === "hospital_shelter") return "🏥";
  if (type === "water_facility") return "💧";
  return "📡";
}

export function useLeafletCycloneMap(options: UseLeafletCycloneMapOptions) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  const initialCenterRef = useRef<[number, number]>(
    options.cyclone?.currentPosition || [20.5, 87.5]
  );

  // Initialize Leaflet map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: initialCenterRef.current,
      zoom: 7,
      zoomControl: false,
      attributionControl: false,
    });

    const layerGroup = L.layerGroup().addTo(map);
    layerGroupRef.current = layerGroup;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      layerGroupRef.current = null;
      tileLayerRef.current = null;
    };
  }, []);

  // Swap OpenStreetMap tile layer when style changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const config = OSM_STYLES[options.selectedOsmStyle] || OSM_STYLES["osm-standard"];
    const tileLayer = L.tileLayer(config.url, {
      maxZoom: config.maxZoom,
      subdomains: config.subdomains || "abc",
      attribution: config.attribution,
    }).addTo(map);

    tileLayer.bringToBack();
    tileLayerRef.current = tileLayer;
  }, [options.selectedOsmStyle]);

  // Render cyclone overlays, heatmap, infrastructure markers, and flood red zones
  const {
    cyclone,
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
  } = options;

  useEffect(() => {
    const map = mapInstanceRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    const activeEyePos = activeEyeData.pos;
    const trackHistory = cyclone?.trackHistory || [];
    const forecastTrack = cyclone?.forecastTrack || [];

    const historyLatLngs: L.LatLngExpression[] = trackHistory.map((p) => [p.lat, p.lng]);
    if (historyLatLngs.length > 1) {
      L.polyline(historyLatLngs, { color: "#06b6d4", weight: 2.5, opacity: 0.85 }).addTo(group);
    }

    const forecastLatLngs: L.LatLngExpression[] = [
      activeEyePos,
      ...forecastTrack.map((p) => [p.lat, p.lng] as [number, number]),
    ];
    if (forecastLatLngs.length > 1) {
      L.polyline(forecastLatLngs, {
        color: "#f97316",
        weight: 2.5,
        dashArray: "4, 6",
        opacity: 0.9,
      }).addTo(group);
    }

    if (showConeOfUncertainty && forecastTrack.length > 0) {
      forecastTrack.forEach((p) => {
        L.circle([p.lat, p.lng], {
          radius: (p.coneRadiusKm || 40) * 1000,
          color: "#f97316",
          weight: 1,
          dashArray: "3, 6",
          fillColor: "#ea580c",
          fillOpacity: 0.05,
        })
          .bindTooltip(
            `<strong>${escapeHtml(p.label)}</strong><br/>Winds: ${escapeHtml(p.windSpeedKmph)} km/h | Pressure: ${escapeHtml(p.centralPressureHpa)} hPa<br/>Cone: ±${escapeHtml(p.coneRadiusKm)} km`,
            { className: "custom-map-tooltip" }
          )
          .addTo(group);
      });
    }

    if (showWindRadii && cyclone?.windRadii) {
      const windRings = [
        { radius: cyclone.windRadii.r34Km || 280, color: "#eab308", weight: 1, fillOpacity: 0.04, label: `R34 Gale Field: ${escapeHtml(cyclone.windRadii.r34Km)} km (&gt;63 km/h)` },
        { radius: cyclone.windRadii.r50Km || 140, color: "#f97316", weight: 1, fillOpacity: 0.08, label: `R50 Storm Field: ${escapeHtml(cyclone.windRadii.r50Km)} km (&gt;93 km/h)` },
        { radius: cyclone.windRadii.r64Km || 65, color: "#ef4444", weight: 1.5, fillOpacity: 0.12, label: `R64 Destructive Core: ${escapeHtml(cyclone.windRadii.r64Km)} km (&gt;119 km/h)` },
      ];
      windRings.forEach((ring) => {
        L.circle(activeEyePos, {
          radius: ring.radius * 1000,
          color: ring.color,
          weight: ring.weight,
          fillColor: ring.color,
          fillOpacity: ring.fillOpacity,
        })
          .bindTooltip(ring.label, { className: "custom-map-tooltip" })
          .addTo(group);
      });
    }

    const sarLayer = geeLayers.find((l) => l.id === "sentinel-1-sar");
    const demLayer = geeLayers.find((l) => l.id === "srtm-dem");
    const radarLayer = geeLayers.find((l) => l.id === "imd-radar");

    if (sarLayer?.enabled && showSurgePolygon) {
      L.polygon(COASTAL_SURGE_POLYGON, {
        color: "#06b6d4",
        weight: 1.5,
        fillColor: "#0284c7",
        fillOpacity: (sarLayer.opacity || 0.75) * 0.35,
        dashArray: "3, 3",
      })
        .bindPopup(
          `<div style="font-family: inherit; color: #0f172a; max-width: 250px;">
            <div style="font-weight: 700; font-size: 12px; color: #0369a1;">Sentinel-1 SAR Inundation Zone (Demo)</div>
            <div style="font-size: 11px; margin-top: 4px; color: #475569;">Simulated C-band SAR water extent penetrating <strong>${escapeHtml(surgeMetrics?.inlandPenetrationKm || 9.4)} km</strong> inland.</div>
            <div style="margin-top: 6px; font-size: 11px;">Total Water Level: +${escapeHtml(surgeMetrics?.totalWaterLevelMeters || 5.5)}m MSL</div>
          </div>`
        )
        .addTo(group);
    }

    if (demLayer?.enabled) {
      L.polygon(LOW_ELEVATION_CONTOURS, {
        color: "#ef4444",
        weight: 1,
        fillColor: "#f87171",
        fillOpacity: (demLayer.opacity || 0.65) * 0.25,
      })
        .bindPopup(
          `<div style="font-family: inherit; color: #0f172a; max-width: 240px;">
            <div style="font-weight: 700; font-size: 12px; color: #b91c1c;">SRTM DEM Shelf (&lt;3.5m MSL)</div>
            <div style="font-size: 11px; margin-top: 4px; color: #475569;">Low-lying elevation shelf vulnerable to saltwater ingress.</div>
          </div>`
        )
        .addTo(group);
    }

    if (radarLayer?.enabled) {
      L.circle(activeEyePos, {
        radius: 42000,
        color: "#06b6d4",
        weight: 2,
        fillColor: "#0891b2",
        fillOpacity: (radarLayer.opacity || 0.7) * 0.2,
        dashArray: "6, 6",
      })
        .bindTooltip("Doppler Radar Reflectivity: &gt;52 dBZ (&gt;50mm/hr)", {
          className: "custom-map-tooltip",
        })
        .addTo(group);
    }

    if (showVulnerabilityHeatmap && calculatedRisks.length > 0) {
      const corridorColor =
        heatmapStats.avgScore >= 80 ? "#dc2626" : heatmapStats.avgScore >= 65 ? "#ea580c" : "#ca8a04";

      L.polygon(REGIONAL_CORRIDOR, {
        color: corridorColor,
        weight: 1,
        fillColor: corridorColor,
        fillOpacity: 0.1 * heatmapOpacity,
        dashArray: "4, 4",
      })
        .bindTooltip(
          `Vulnerability Corridor Index: ${heatmapStats.avgScore}/100 · Critical: ${heatmapStats.criticalCount} · Hardened: ${heatmapStats.hardenedCount}/${heatmapStats.totalCount}`,
          { className: "custom-heat-tooltip" }
        )
        .addTo(group);

      calculatedRisks.forEach((risk) => {
        if (filterInfraType !== "all" && risk.asset.type !== filterInfraType) return;
        const coords = risk.asset.coordinates;
        const score = risk.finalScore;
        const color = risk.color;

        L.circle(coords, {
          radius: (24 + (score / 100) * 14) * 1000 * heatmapRadiusMultiplier,
          color,
          weight: 0,
          fillColor: color,
          fillOpacity: 0.06 * heatmapOpacity,
        }).addTo(group);

        L.circle(coords, {
          radius: (12 + (score / 100) * 8) * 1000 * heatmapRadiusMultiplier,
          color,
          weight: 0,
          fillColor: color,
          fillOpacity: 0.18 * heatmapOpacity,
        }).addTo(group);

        L.circle(coords, {
          radius: (5 + (score / 100) * 5) * 1000 * heatmapRadiusMultiplier,
          color,
          weight: 1,
          opacity: 0.5 * heatmapOpacity,
          fillColor: color,
          fillOpacity: 0.35 * heatmapOpacity,
        })
          .bindTooltip(
            `<div style="font-family: inherit;">
              <div style="font-weight: 600; color: #fff; font-size: 11px;">${escapeHtml(risk.asset.name)}</div>
              <div style="font-size: 10px; color: ${escapeHtml(color)};">
                Risk: ${escapeHtml(score)}/100 [${escapeHtml(risk.riskCategory)}] · ${escapeHtml(risk.lifelineLabel)}
              </div>
            </div>`,
            { className: "custom-heat-tooltip" }
          )
          .addTo(group);
      });
    }

    calculatedRisks.forEach((risk) => {
      const asset = risk.asset;
      if (filterInfraType !== "all" && asset.type !== filterInfraType) return;

      const isHardened = asset.isHardened;
      const isExceedingThreshold = showVulnerabilityHeatmap && risk.finalScore > pulseThreshold;
      const iconEmoji = getInfraEmoji(asset.type);
      const iconBg = isHardened ? "#10b981" : isExceedingThreshold ? "#ef4444" : "#0284c7";

      const iconHtml = `
        <div style="position: relative; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; cursor: pointer;">
          ${isExceedingThreshold ? `<div class="infra-border-ripple" style="position: absolute; width: 34px; height: 34px; border-radius: 9999px; background: rgba(239, 68, 68, 0.35); pointer-events: none; z-index: 1;"></div>` : ""}
          <div class="${isExceedingThreshold ? "infra-border-pulse-high" : ""}" style="background: ${iconBg}; width: 30px; height: 30px; border-radius: 10px; display: flex; align-items: center; justify-content: center; border: 2px solid #ffffff; box-shadow: 0 4px 10px rgba(0,0,0,0.18); position: relative; z-index: 2; font-size: 14px;">
            <span>${isHardened ? "✅" : iconEmoji}</span>
          </div>
          ${showVulnerabilityHeatmap ? `<div style="position: absolute; bottom: -3px; right: -4px; background: #ffffff; border: 1.5px solid ${isExceedingThreshold ? "#ef4444" : "#0284c7"}; color: ${isExceedingThreshold ? "#dc2626" : "#0369a1"}; font-size: 9px; font-weight: 800; padding: 1px 3px; border-radius: 6px; line-height: 1; z-index: 3;">${escapeHtml(risk.finalScore)}</div>` : ""}
        </div>`;

      const marker = L.marker(asset.coordinates, {
        icon: L.divIcon({
          html: iconHtml,
          className: "custom-infra-div-icon",
          iconSize: [36, 36],
          iconAnchor: [18, 18],
        }),
      });

      const popupContent = document.createElement("div");
      popupContent.style.fontFamily = "inherit";
      popupContent.style.maxWidth = "290px";
      popupContent.style.color = "#0f172a";
      popupContent.innerHTML = `
        <div style="padding: 2px;">
          <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
            <span style="font-size: 18px;">${iconEmoji}</span>
            <div style="font-weight: 800; font-size: 13px; color: #0f172a; line-height: 1.2;">${escapeHtml(asset.name)}</div>
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
            <span style="font-size: 11px; font-weight: 700; color: ${isHardened ? "#059669" : escapeHtml(risk.color)};">
              ${isHardened ? "✅ Protected & Prepared" : `${escapeHtml(risk.riskCategory)} Priority`}
            </span>
            <span style="font-size: 11px; font-weight: 800; background: #f0f9ff; color: #0284c7; padding: 1px 6px; border-radius: 6px; border: 1px solid #bae6fd;">
              Risk: ${escapeHtml(risk.finalScore)}/100
            </span>
          </div>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 6px 8px; font-size: 11px; color: #475569; margin-bottom: 6px;">
            <div>🌊 Expected water depth: <strong>+${escapeHtml(asset.inundationDepthM)}m</strong></div>
            <div>📍 Distance to coast: <strong>${escapeHtml(asset.distanceToCoastKm)} km</strong></div>
            <div>🏔️ Elevation above sea: <strong>${escapeHtml(asset.elevationM)}m</strong></div>
          </div>
          <div style="font-size: 11px; color: #334155; background: #fffbeb; border: 1px solid #fef3c7; border-radius: 8px; padding: 6px 8px; margin-bottom: 6px; line-height: 1.3;">
            <strong style="color: #92400e;">Safety Plan:</strong> ${escapeHtml(asset.hardeningAction)}
          </div>
        </div>`;

      const actionButton = document.createElement("button");
      actionButton.type = "button";
      actionButton.style.cssText =
        "margin-top:4px;width:100%;padding:7px 8px;font-size:11px;font-weight:700;border-radius:8px;border:none;cursor:pointer;";
      actionButton.style.background = isHardened ? "#dcfce7" : "#0284c7";
      actionButton.style.color = isHardened ? "#15803d" : "#ffffff";
      actionButton.textContent = isHardened ? "✅ Protected (Click to Reset)" : "🛡️ Mark as Protected";
      actionButton.onclick = () => {
        onToggleHardening(asset.id);
        marker.closePopup();
      };

      popupContent.appendChild(actionButton);
      marker.bindPopup(popupContent);
      marker.addTo(group);
    });

    if (showRedAlertFloodZones) {
      (rainfallMetrics?.redAlertZones || []).forEach((zone) => {
        L.polygon(zone.coordinates as L.LatLngExpression[], {
          color: "#dc2626",
          weight: 2.5,
          dashArray: "6, 6",
          fillColor: "#ef4444",
          fillOpacity: 0.18,
        })
          .bindPopup(
            `<div style="font-family: inherit; font-size: 12px; max-width: 270px; line-height: 1.4;">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
                <span style="background: #dc2626; color: #fff; font-weight: 900; font-size: 10px; padding: 2px 7px; border-radius: 9999px;">${escapeHtml(zone.status)}</span>
                <span style="color: #64748b; font-size: 11px; font-weight: bold;">${escapeHtml(zone.district)}, ${escapeHtml(zone.state)}</span>
              </div>
              <div style="font-weight: 900; color: #0f172a; font-size: 13px; margin-bottom: 2px;">${escapeHtml(zone.zoneName)}</div>
              <div style="color: #dc2626; font-size: 11px; font-weight: bold; margin-bottom: 6px;">⚠️ ${escapeHtml(zone.severity)}</div>
              <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 6px 8px; margin-bottom: 6px; font-size: 11px; color: #991b1b;">
                <strong>Ground Issues:</strong><br/>${escapeHtml(zone.keyIssues)}
              </div>
              <div style="font-size: 10px; color: #475569; margin-bottom: 4px;">
                <strong>Swollen Rivers:</strong> ${escapeHtml(zone.riversInvolved.join(", "))}<br/>
                <strong>Cut-Off Blocks:</strong> ${escapeHtml(zone.affectedBlocks.join(", "))}
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 10px; font-weight: bold; border-top: 1px solid #e2e8f0; padding-top: 5px; color: #1e293b;">
                <span>👥 ${escapeHtml(zone.evacuatedPeople.toLocaleString())} Evacuated</span>
                <span style="color: #059669;">🛡️ ${escapeHtml(zone.ndrfTeams)} NDRF Teams</span>
              </div>
            </div>`,
            { maxWidth: 300 }
          )
          .bindTooltip(
            `<strong>🚨 ${escapeHtml(zone.zoneName)}</strong><br/><span style="color: #dc2626; font-weight: bold;">${escapeHtml(zone.severity)}</span> · Evacuated: ${escapeHtml(zone.evacuatedPeople.toLocaleString())}`,
            { className: "custom-heat-tooltip" }
          )
          .addTo(group);
      });

      (rainfallMetrics?.riverBasinAlerts || []).forEach((river) => {
        const delta = parseFloat((river.currentLevelM - river.dangerLevelM).toFixed(2));
        const isBreaching = river.status === "Breaching" || delta > 0;
        const beaconColor = isBreaching ? "#dc2626" : "#b45309";
        const issuesHtml = (river.groundIssues || [])
          .slice(0, 2)
          .map((iss) => `• ${escapeHtml(iss)}`)
          .join("<br/>");

        L.marker(river.coordinates, {
          icon: L.divIcon({
            html: `<div style="position: relative; width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; cursor: pointer;">
              ${isBreaching ? `<div style="position: absolute; width: 100%; height: 100%; border-radius: 9999px; background: ${beaconColor}; opacity: 0.6;"></div>` : ""}
              <div style="width: 28px; height: 28px; border-radius: 9999px; background: ${beaconColor}; border: 2.5px solid #fff; display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 900; font-size: 14px;">🌊</div>
              <div style="position: absolute; bottom: -6px; background: #0f172a; color: #fff; font-size: 9px; font-weight: 800; padding: 1px 4px; border-radius: 4px; white-space: nowrap;">${escapeHtml(river.currentLevelM)}m</div>
            </div>`,
            className: "river-flood-marker",
            iconSize: [34, 34],
            iconAnchor: [17, 17],
          }),
        })
          .bindPopup(
            `<div style="font-family: inherit; font-size: 12px; max-width: 280px; line-height: 1.4;">
              <div style="font-weight: 900; color: #0f172a; font-size: 14px;">${escapeHtml(river.river)}</div>
              <div style="color: #64748b; font-size: 11px; margin-bottom: 6px;">Station: <strong>${escapeHtml(river.stationName)}</strong> (${escapeHtml(river.state)})</div>
              <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 6px; margin-bottom: 6px; font-size: 11px; color: #991b1b;">
                <strong>Ground Issues:</strong><br/>${issuesHtml}
              </div>
              <div style="font-size: 10px; color: #059669; font-weight: bold;">🛡️ ${escapeHtml(river.rescueAction)}</div>
            </div>`,
            { maxWidth: 300 }
          )
          .bindTooltip(
            `<strong>🌊 ${escapeHtml(river.river)} (${escapeHtml(river.stationName)})</strong><br/>Level: <strong>${escapeHtml(river.currentLevelM)}m</strong>`,
            { className: "custom-map-tooltip" }
          )
          .addTo(group);
      });
    }

    L.marker(activeEyePos, {
      icon: L.divIcon({
        html: `<div style="position: relative; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;">
          <div style="position: absolute; width: 36px; height: 36px; border-radius: 50%; border: 1.5px solid #ef4444; opacity: 0.7;"></div>
          <div style="width: 14px; height: 14px; border-radius: 50%; background: #dc2626; border: 2px solid #ffffff;"></div>
          <div style="position: absolute; width: 1px; height: 40px; background: rgba(239,68,68,0.6);"></div>
          <div style="position: absolute; width: 40px; height: 1px; background: rgba(239,68,68,0.6);"></div>
        </div>`,
        className: "custom-cyclone-eye-icon",
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      }),
    })
      .bindPopup(
        `<div style="font-family: inherit; color: #0f172a; max-width: 240px; font-size: 11px;">
          <div style="font-weight: 700; color: #b91c1c;">CYCLONE ${escapeHtml(cyclone?.name || "ALERT")}</div>
          <div style="color: #64748b; font-size: 10px;">${escapeHtml(cyclone?.category || "VSCS")}</div>
          <div style="margin-top: 4px; font-family: monospace;">
            <div>Winds: ${escapeHtml(activeEyeData.wind)} km/h</div>
            <div>Pressure: ${escapeHtml(activeEyeData.pressure)} hPa</div>
            <div>Zone: ${escapeHtml(cyclone?.landfallZone || "Coastal Sector")}</div>
          </div>
        </div>`
      )
      .addTo(group);
  }, [
    cyclone,
    geeLayers,
    filterInfraType,
    showConeOfUncertainty,
    showWindRadii,
    showSurgePolygon,
    showVulnerabilityHeatmap,
    showRedAlertFloodZones,
    heatmapOpacity,
    heatmapRadiusMultiplier,
    calculatedRisks,
    activeEyeData,
    surgeMetrics,
    heatmapStats,
    onToggleHardening,
    pulseThreshold,
    rainfallMetrics,
  ]);

  const zoomIn = useCallback(() => mapInstanceRef.current?.zoomIn(), []);
  const zoomOut = useCallback(() => mapInstanceRef.current?.zoomOut(), []);
  const recenterEye = useCallback(() => {
    if (mapInstanceRef.current && cyclone?.currentPosition) {
      mapInstanceRef.current.setView(cyclone.currentPosition, 7, { animate: true });
    }
  }, [cyclone]);
  const zoomLandfall = useCallback(() => {
    mapInstanceRef.current?.setView([21.1, 87.1], 9, { animate: true });
  }, []);

  return { mapContainerRef, zoomIn, zoomOut, recenterEye, zoomLandfall };
}
