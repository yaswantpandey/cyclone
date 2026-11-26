import React, { useState } from "react";
import { motion } from "motion/react";
import type {
  CycloneSystem,
  EarlyWarningAdvisory,
  RainfallMetrics,
  SurgeMetrics,
} from "../types/cyclone";
import CampaignRounded from "@mui/icons-material/CampaignRounded";
import FamilyRestroomRounded from "@mui/icons-material/FamilyRestroomRounded";
import MedicalServicesRounded from "@mui/icons-material/MedicalServicesRounded";
import ElectricBoltRounded from "@mui/icons-material/ElectricBoltRounded";
import RadioRounded from "@mui/icons-material/RadioRounded";
import RefreshRounded from "@mui/icons-material/RefreshRounded";
import ShieldRounded from "@mui/icons-material/ShieldRounded";
import { AdvisoryDetailCard } from "./advisories/AdvisoryDetailCard";

interface EarlyWarningAdvisoriesProps {
  advisories: EarlyWarningAdvisory[];
  cyclone: CycloneSystem;
  onQueueRadioMessage?: (msg: {
    recipient: string;
    content: string;
    priority: "FLASH" | "IMMEDIATE" | "PRIORITY";
  }) => void;
  onRegenerateAdvisories?: () => void;
  isGenerating?: boolean;
  onRegenerate?: () => void;
  surgeMetrics?: SurgeMetrics;
  rainfallMetrics?: RainfallMetrics;
}

function getRoleIcon(role: string): React.ReactNode {
  const lower = role.toLowerCase();
  if (lower.includes("executive") || lower.includes("family")) return <FamilyRestroomRounded />;
  if (lower.includes("rescue") || lower.includes("ndrf")) return <MedicalServicesRounded />;
  if (lower.includes("power") || lower.includes("electric")) return <ElectricBoltRounded />;
  if (lower.includes("radio") || lower.includes("broadcast")) return <RadioRounded />;
  return <ShieldRounded />;
}

export const EarlyWarningAdvisories: React.FC<EarlyWarningAdvisoriesProps> = ({
  advisories = [],
  cyclone,
  onQueueRadioMessage,
  onRegenerateAdvisories,
  onRegenerate,
  isGenerating = false,
}) => {
  const [selectedRoleIndex, setSelectedRoleIndex] = useState(0);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [queuedSnippet, setQueuedSnippet] = useState<boolean>(false);

  const triggerRegenerate = onRegenerateAdvisories || onRegenerate;
  const safeAdvisories = Array.isArray(advisories) && advisories.length > 0 ? advisories : [];
  const activeAdvisory = safeAdvisories[selectedRoleIndex] || safeAdvisories[0] || null;

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard?.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleQueueToRadio = () => {
    if (!activeAdvisory || !onQueueRadioMessage) return;
    onQueueRadioMessage({
      recipient: activeAdvisory.role,
      content: activeAdvisory.broadcastSnippet || activeAdvisory.subject,
      priority: activeAdvisory.priority === "CRITICAL" ? "FLASH" : "IMMEDIATE",
    });
    setQueuedSnippet(true);
    setTimeout(() => setQueuedSnippet(false), 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 text-xs font-sans"
    >
      <div className="bg-white border-2 border-indigo-100 rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-100 text-indigo-700 rounded-2xl">
            <CampaignRounded fontSize="medium" />
          </div>
          <div>
            <h2 className="font-extrabold text-slate-900 text-sm sm:text-base">
              Helpful Storm Safety Action Guides
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Clear, easy-to-follow safety plans for families, emergency rescue workers, power crews, and coastal radio stations.
            </p>
          </div>
        </div>

        {triggerRegenerate && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={triggerRegenerate}
            disabled={isGenerating}
            className="px-4 py-2 bg-indigo-700 hover:bg-indigo-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs disabled:opacity-50 cursor-pointer self-start md:self-auto flex items-center gap-1.5"
          >
            <RefreshRounded fontSize="small" className={isGenerating ? "animate-spin" : ""} />
            <span>{isGenerating ? "Writing Guides..." : "Refresh Safety Guides"}</span>
          </motion.button>
        )}
      </div>

      {isGenerating ? (
        <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 space-y-3 text-xs" aria-live="polite">
          <div className="flex items-center gap-2.5 text-indigo-800 font-bold text-sm">
            <span className="w-3 h-3 rounded-full bg-indigo-600 animate-ping" aria-hidden="true" />
            <span>Writing easy safety tips for Cyclone {cyclone.name}...</span>
          </div>
          <div className="text-xs text-slate-600 space-y-1.5 pl-5">
            <div>Creating simple checklists for families and school shelters</div>
            <div>Preparing instructions for power and water teams</div>
            <div>Formatting helpful announcements for emergency radio</div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-white border-2 border-slate-200 rounded-3xl p-4 space-y-2 shadow-xs">
            <div className="text-xs font-bold text-slate-700 mb-2">
              Choose Who Needs Safety Tips:
            </div>

            {safeAdvisories.map((advisory, idx) => {
              const isSelected = selectedRoleIndex === idx;
              const icon = getRoleIcon(advisory.role);

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedRoleIndex(idx)}
                  aria-pressed={isSelected}
                  className={`w-full text-left p-3 rounded-2xl border-2 transition-all cursor-pointer text-xs ${
                    isSelected
                      ? "bg-indigo-50 border-indigo-500 text-indigo-950 shadow-xs"
                      : "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1 gap-2">
                    <span className="font-bold text-xs flex items-center gap-1.5">
                      <span className="text-indigo-700">{icon}</span>
                      <span>{advisory.role}</span>
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        advisory.priority === "CRITICAL"
                          ? "bg-rose-100 text-rose-900 border border-rose-300"
                          : "bg-amber-100 text-amber-900 border border-amber-300"
                      }`}
                    >
                      {advisory.priority === "CRITICAL" ? "Urgent" : "Important"}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 truncate">{advisory.subject}</div>
                </button>
              );
            })}
          </div>

          {activeAdvisory && (
            <AdvisoryDetailCard
              advisory={activeAdvisory}
              roleIcon={getRoleIcon(activeAdvisory.role)}
              copiedIndex={copiedIndex}
              queuedSnippet={queuedSnippet}
              onCopy={handleCopy}
              onQueueToRadio={onQueueRadioMessage ? handleQueueToRadio : undefined}
            />
          )}
        </div>
      )}
    </motion.div>
  );
};
