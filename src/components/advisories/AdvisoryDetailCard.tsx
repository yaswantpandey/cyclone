import React from "react";
import { motion } from "motion/react";
import type { EarlyWarningAdvisory } from "../../types/cyclone";
import RadioRounded from "@mui/icons-material/RadioRounded";
import ContentCopyRounded from "@mui/icons-material/ContentCopyRounded";
import CheckRounded from "@mui/icons-material/CheckRounded";
import SendRounded from "@mui/icons-material/SendRounded";

interface AdvisoryDetailCardProps {
  advisory: EarlyWarningAdvisory;
  roleIcon: React.ReactNode;
  copiedIndex: number | null;
  queuedSnippet: boolean;
  onCopy: (text: string, idx: number) => void;
  onQueueToRadio?: () => void;
}

export const AdvisoryDetailCard: React.FC<AdvisoryDetailCardProps> = ({
  advisory,
  roleIcon,
  copiedIndex,
  queuedSnippet,
  onCopy,
  onQueueToRadio,
}) => (
  <div className="lg:col-span-2 bg-white border-2 border-slate-200 rounded-3xl p-5 space-y-4 shadow-xs">
    <div className="flex items-start justify-between border-b border-slate-100 pb-3 gap-2">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-700">
          {roleIcon}
        </div>
        <div>
          <span className="text-xs font-bold text-indigo-700">Safety Guide For:</span>
          <div className="font-extrabold text-slate-900 text-sm sm:text-base">{advisory.role}</div>
          <div className="text-xs text-slate-600 mt-0.5">{advisory.subject}</div>
        </div>
      </div>

      <div className="text-right shrink-0">
        <span
          className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
            advisory.priority === "CRITICAL"
              ? "bg-rose-100 text-rose-900 border-rose-300"
              : "bg-amber-100 text-amber-900 border-amber-300"
          }`}
        >
          {advisory.priority === "CRITICAL" ? "Urgent Action" : "Early Preparation"}
        </span>
        <div className="text-[11px] text-slate-600 mt-1">Issued before landfall</div>
      </div>
    </div>

    <div className="space-y-2">
      <div className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
        <CheckRounded className="text-emerald-700" fontSize="small" />
        <span>Key Action Steps:</span>
      </div>
      <div className="space-y-2">
        {(advisory.keyDirectives || []).map((action, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.01 }}
            className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 flex items-start gap-2.5 leading-relaxed"
          >
            <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-900 font-bold flex items-center justify-center shrink-0 text-[11px]">
              {i + 1}
            </span>
            <span>{action}</span>
          </motion.div>
        ))}
      </div>
    </div>

    {advisory.broadcastSnippet && (
      <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200">
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-bold text-sky-900 text-xs flex items-center gap-1.5">
            <RadioRounded fontSize="small" />
            <span>Emergency Radio Announcement Script</span>
          </span>
          <button
            type="button"
            onClick={() => onCopy(advisory.broadcastSnippet, 99)}
            className="text-xs font-bold text-sky-800 hover:text-sky-950 cursor-pointer flex items-center gap-1"
          >
            <ContentCopyRounded fontSize="inherit" />
            <span>{copiedIndex === 99 ? "Copied!" : "Copy Script"}</span>
          </button>
        </div>
        <p className="text-xs text-slate-800 italic bg-white p-3 rounded-xl border border-sky-100 leading-relaxed">
          "{advisory.broadcastSnippet}"
        </p>
      </div>
    )}

    <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => onCopy(advisory.keyDirectives?.join("\n") || "", 1)}
        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
      >
        <ContentCopyRounded fontSize="small" />
        <span>{copiedIndex === 1 ? "Copied Checklist!" : "Copy Checklist"}</span>
      </motion.button>

      {onQueueToRadio && (
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onQueueToRadio}
          className="px-4 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
        >
          <SendRounded fontSize="small" />
          <span>{queuedSnippet ? "Added to Radio Outbox!" : "Queue to Emergency Radio"}</span>
        </motion.button>
      )}
    </div>
  </div>
);
