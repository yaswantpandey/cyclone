import React from "react";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import WarningAmberRounded from "@mui/icons-material/WarningAmberRounded";
import DangerousRounded from "@mui/icons-material/DangerousRounded";

interface ConfidenceBadgeProps {
  confidence: number;
}

export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({ confidence }) => {
  if (confidence >= 80) {
    return (
      <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
        <CheckCircleRounded fontSize="inherit" />
        <span>High Confidence</span>
      </span>
    );
  }
  if (confidence >= 55) {
    return (
      <span className="bg-amber-100 text-amber-800 border border-amber-300 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
        <WarningAmberRounded fontSize="inherit" />
        <span>Moderate Uncertainty</span>
      </span>
    );
  }
  return (
    <span className="bg-rose-100 text-rose-800 border border-rose-300 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
      <DangerousRounded fontSize="inherit" />
      <span>Critical Bust Risk</span>
    </span>
  );
};
