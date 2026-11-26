import React from "react";
import { DayLeadConfidence, RegionConfidenceRecord } from "../../types/cyclone";
import { ConfidenceBadge } from "./ConfidenceBadge";

interface RegionalConfidenceMatrixProps {
  currentLead: DayLeadConfidence;
  displayedRegions: RegionConfidenceRecord[];
  selectedRegionId: string;
  onSelectRegion: (regionId: string) => void;
}

const ERROR_HOTSPOTS = [
  {
    icon: "🏔️",
    title: "Western Ghats Steep Escarpment",
    body: "Orographic cloudburst trigger failure: 12km grid resolution smooths coastal ridges, underpredicting peak precipitation by up to 140 mm/24h.",
    theme: "bg-amber-50/80 border-amber-200 text-amber-900",
    bodyColor: "text-amber-800",
  },
  {
    icon: "🌊",
    title: "Baitarani & Subarnarekha Estuaries",
    body: "Shallow shelf marine surge feedback: Models underestimate tidal locking, leading to delayed river flood drainage and sudden embankment overflow.",
    theme: "bg-rose-50/80 border-rose-200 text-rose-900",
    bodyColor: "text-rose-800",
  },
  {
    icon: "🌪️",
    title: "Subtropical Westerly Jet Streak Left Exit",
    body: "Upper-tropospheric divergence positioning: Model errors propagate 300km eastwards within 48 hours, altering thunderstorm and squall loci.",
    theme: "bg-indigo-50/80 border-indigo-200 text-indigo-900",
    bodyColor: "text-indigo-800",
  },
  {
    icon: "🌱",
    title: "Central India Wet Soil Saturated Catchments",
    body: "Brown Ocean Effect: Overly rapid inland depression dissipation in GFS due to insufficient soil latent heat flux representation.",
    theme: "bg-blue-50/80 border-blue-200 text-blue-900",
    bodyColor: "text-blue-800",
  },
];

export const RegionalConfidenceMatrix: React.FC<RegionalConfidenceMatrixProps> = ({
  currentLead,
  displayedRegions,
  selectedRegionId,
  onSelectRegion,
}) => {
  return (
    <div className="lg:col-span-7 space-y-4">
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="text-lg">🗺️</span>
            <div>
              <h3 className="font-black text-slate-900 text-sm">
                Regional Forecast Confidence & Bust Probability Matrix
              </h3>
              <div className="text-[11px] text-slate-500">
                Day {currentLead.leadDay} (+{currentLead.leadHours}h) Operational Assessment by Synoptic Sector
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <label htmlFor="ncmrwf-region-filter" className="text-slate-500 font-semibold">
              Filter:
            </label>
            <select
              id="ncmrwf-region-filter"
              value={selectedRegionId}
              onChange={(e) => onSelectRegion(e.target.value)}
              className="bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg px-2 py-1 font-bold text-slate-800 cursor-pointer"
            >
              <option value="ALL">All Regions ({currentLead.regions.length})</option>
              {currentLead.regions.map((r) => (
                <option key={r.regionId} value={r.regionId}>
                  {r.regionName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-3">
          {displayedRegions.map((region) => {
            const isHighBust = region.bustProbabilityPercent >= 35;
            return (
              <div
                key={region.regionId}
                className={`p-3.5 rounded-2xl border transition-all ${
                  isHighBust
                    ? "bg-rose-50/50 border-rose-200 hover:border-rose-300"
                    : "bg-slate-50/70 border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 pb-2 mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-slate-900 text-xs sm:text-sm">
                        {region.regionName}
                      </span>
                      <span className="text-[10px] text-slate-500 font-semibold">
                        ({region.stateFocus})
                      </span>
                    </div>
                    <div className="text-[11px] text-indigo-700 font-bold mt-0.5">
                      Target Parameter: {region.primaryParameter}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <ConfidenceBadge confidence={region.confidenceScore} />
                    <span className="text-xs font-black text-rose-700 bg-rose-100 px-2 py-0.5 rounded-md border border-rose-200">
                      {region.bustProbabilityPercent}% Bust
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-2.5">
                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-1">
                      <span>Forecast Confidence:</span>
                      <span>{region.confidenceScore}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          region.confidenceScore >= 80
                            ? "bg-emerald-500"
                            : region.confidenceScore >= 55
                              ? "bg-amber-500"
                              : "bg-rose-500"
                        }`}
                        style={{ width: `${region.confidenceScore}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-1">
                      <span>Bust Probability:</span>
                      <span>{region.bustProbabilityPercent}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          region.bustProbabilityPercent >= 50
                            ? "bg-rose-600"
                            : region.bustProbabilityPercent >= 25
                              ? "bg-amber-500"
                              : "bg-emerald-500"
                        }`}
                        style={{ width: `${region.bustProbabilityPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-slate-600 space-y-1 bg-white p-2 rounded-xl border border-slate-200/80">
                  <div>
                    <strong className="text-slate-800">Physical Error Drivers:</strong>{" "}
                    {region.keyErrorDrivers.join(" · ")}
                  </div>
                  <div className="text-slate-500 text-[10px] flex items-center justify-between border-t border-slate-100 pt-1">
                    <span>
                      <strong>Historical Analogue:</strong> {region.historicalErrorAnalogue}
                    </span>
                    <span className="font-mono text-indigo-700">
                      Spread σ: {region.modelDisagreementStdDev}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">⚠️</span>
          <div>
            <h4 className="font-black text-slate-900 text-xs sm:text-sm">
              Error-Prone Area Detection Board (Model Unreliability Hotspots)
            </h4>
            <div className="text-[11px] text-slate-500">
              Sub-grid topography and rapid thermodynamics where deterministic models fail
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {ERROR_HOTSPOTS.map((spot) => (
            <div key={spot.title} className={`border rounded-xl p-3 space-y-1 ${spot.theme}`}>
              <div className="font-extrabold text-xs flex items-center gap-1.5">
                <span>{spot.icon}</span>
                <span>{spot.title}</span>
              </div>
              <p className={`text-[11px] leading-snug ${spot.bodyColor}`}>{spot.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
