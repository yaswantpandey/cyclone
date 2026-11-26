import React from "react";
import type { SurgeMetrics } from "../../types/cyclone";

interface CoastalCrossSectionSvgProps {
  surgeMetrics: SurgeMetrics;
}

export const CoastalCrossSectionSvg: React.FC<CoastalCrossSectionSvgProps> = ({ surgeMetrics }) => (
  <div className="w-full h-52 bg-gradient-to-b from-sky-100 to-sky-50 rounded-2xl p-2 relative overflow-hidden border border-sky-200 shadow-inner">
    <svg
      viewBox="0 0 700 200"
      className="w-full h-full"
      role="img"
      aria-label={`Coastal cross-section showing storm surge water level +${surgeMetrics.totalWaterLevelMeters}m above normal high tide reaching ${surgeMetrics.inlandPenetrationKm} km inland`}
    >
      <circle cx="80" cy="35" r="16" fill="#ffffff" opacity="0.8" />
      <circle cx="105" cy="30" r="22" fill="#ffffff" opacity="0.9" />
      <circle cx="130" cy="35" r="16" fill="#ffffff" opacity="0.8" />
      <circle cx="620" cy="30" r="20" fill="#fef08a" opacity="0.7" />
      <path
        d="M 0,175 L 150,165 L 300,150 L 430,120 L 510,85 L 560,75 L 700,75 L 700,200 L 0,200 Z"
        fill="#86efac"
        stroke="#22c55e"
        strokeWidth="2"
      />
      <line x1="0" y1="110" x2="510" y2="110" stroke="#0284c7" strokeDasharray="4 4" strokeWidth="1.5" />
      <text x="15" y="103" fill="#0369a1" fontSize="10" fontWeight="bold">
        Normal High Tide (0.0m)
      </text>
      <path
        d="M 0,110 Q 250,105 400,80 Q 480,60 510,45 L 610,55 L 640,75 L 510,85 L 430,120 L 300,150 L 150,165 L 0,175 Z"
        fill="#38bdf8"
        fillOpacity="0.5"
      />
      <path
        d="M 0,108 Q 30,100 60,108 T 120,108 T 180,104 T 240,98 T 300,90 T 360,78 T 420,62 T 480,48 T 510,42 L 580,48 L 630,75"
        fill="none"
        stroke="#0284c7"
        strokeWidth="2.5"
      />
      <rect x="525" y="58" width="10" height="26" fill="#b45309" stroke="#78350f" rx="2" />
      <text x="475" y="52" fill="#92400e" fontSize="10" fontWeight="bold">
        Sea Wall (Overtopped)
      </text>
      <rect x="545" y="72" width="100" height="15" fill="#f87171" fillOpacity="0.4" rx="2" />
      <text x="550" y="102" fill="#b91c1c" fontSize="10" fontWeight="bold">
        Flood: {surgeMetrics.inlandPenetrationKm} km Inland
      </text>
      <circle cx="510" cy="42" r="5" fill="#dc2626" />
      <rect x="425" y="10" width="170" height="24" fill="#ffffff" stroke="#dc2626" strokeWidth="1.5" rx="6" />
      <text x="435" y="26" fill="#991b1b" fontSize="11" fontWeight="bold">
        Total Water: +{surgeMetrics.totalWaterLevelMeters}m Above Normal
      </text>
    </svg>
  </div>
);
