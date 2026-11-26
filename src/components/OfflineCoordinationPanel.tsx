import React, { useState } from "react";
import { motion } from "motion/react";
import {
  OfflineActionTask,
  OutboxRadioMessage,
  CycloneSystem,
  SurgeMetrics,
  RainfallMetrics,
} from "../types/cyclone";
import BackpackRounded from "@mui/icons-material/BackpackRounded";
import RadioRounded from "@mui/icons-material/RadioRounded";
import PrintRounded from "@mui/icons-material/PrintRounded";
import WifiOffRounded from "@mui/icons-material/WifiOffRounded";
import WifiRounded from "@mui/icons-material/WifiRounded";
import EmojiEventsRounded from "@mui/icons-material/EmojiEventsRounded";
import LocalPhoneRounded from "@mui/icons-material/LocalPhoneRounded";
import CalculateRounded from "@mui/icons-material/CalculateRounded";
import CheckBoxRounded from "@mui/icons-material/CheckBoxRounded";
import {
  DEFAULT_DETECTIVE_MISSIONS,
  DEFAULT_KIT_ITEMS,
  DetectiveMission,
  KitCategory,
  KitItem,
} from "../data/emergencyKitItems";
import { GoBagSection } from "./offline/GoBagSection";
import { RationCalculatorSection } from "./offline/RationCalculatorSection";
import { SafetyTasksSection } from "./offline/SafetyTasksSection";
import { RadioOutboxSection } from "./offline/RadioOutboxSection";
import { ContactCardSection } from "./offline/ContactCardSection";
import { DetectiveMissionsSection } from "./offline/DetectiveMissionsSection";

interface OfflineCoordinationPanelProps {
  tasks: OfflineActionTask[];
  onToggleTask: (id: string) => void;
  onAddTask: (task: Omit<OfflineActionTask, "id" | "completed">) => void;
  outboxMessages: OutboxRadioMessage[];
  onAddOutboxMessage: (msg: {
    recipient: string;
    frequencyOrChannel: string;
    content: string;
    priority: "FLASH" | "IMMEDIATE" | "PRIORITY";
  }) => void;
  onTransmitAllQueued: () => void;
  isOfflineMode: boolean;
  cyclone: CycloneSystem;
  surgeMetrics: SurgeMetrics;
  rainfallMetrics: RainfallMetrics;
  onExportIAP: () => void;
}

type OfflineSection = "gobag" | "calculator" | "tasks" | "radio" | "contacts" | "detective";

export const OfflineCoordinationPanel: React.FC<OfflineCoordinationPanelProps> = ({
  tasks = [],
  onToggleTask,
  onAddTask,
  outboxMessages = [],
  onAddOutboxMessage,
  onTransmitAllQueued,
  isOfflineMode,
  cyclone,
  onExportIAP,
}) => {
  const [activeSection, setActiveSection] = useState<OfflineSection>("gobag");
  const [kitItems, setKitItems] = useState<KitItem[]>(DEFAULT_KIT_ITEMS);
  const [radioChannel, setRadioChannel] = useState("VHF 145.225 MHz / Marine Ch 16");
  const [detectiveMissions, setDetectiveMissions] = useState<DetectiveMission[]>(
    DEFAULT_DETECTIVE_MISSIONS
  );

  const packedPercentage =
    kitItems.length > 0
      ? Math.round((kitItems.filter((item) => item.isPacked).length / kitItems.length) * 100)
      : 0;
  const completedTaskCount = tasks.filter((t) => t.completed).length;
  const queuedRadioCount = outboxMessages.filter((m) => m.status === "QUEUED_OFFLINE").length;
  const detectiveDoneCount = detectiveMissions.filter((m) => m.done).length;

  const handleTogglePackItem = (id: string) => {
    setKitItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isPacked: !item.isPacked } : item))
    );
  };

  const handleAddCustomItem = (name: string, category: KitCategory, reason: string) => {
    const newItem: KitItem = {
      id: `custom-${Date.now()}`,
      name,
      category,
      rationDetails: "Custom family item",
      whyNeeded: reason || "Important for our family's safety.",
      isPacked: true,
      priority: "recommended",
    };
    setKitItems((prev) => [newItem, ...prev]);
  };

  const handleToggleMission = (id: number) => {
    setDetectiveMissions((prev) =>
      prev.map((m) => (m.id === id ? { ...m, done: !m.done } : m))
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25 }}
      className="space-y-4 text-xs font-sans touch-manipulation pb-8"
    >
      <div className="bg-white border-2 border-rose-100 rounded-3xl p-3.5 sm:p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-600 flex items-center justify-center text-white shadow-md shrink-0">
              <BackpackRounded fontSize="medium" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  Emergency Go-Bag & Family Kit Hub
                </h2>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border flex items-center gap-1 ${
                    isOfflineMode
                      ? "bg-rose-100 text-rose-800 border-rose-300"
                      : "bg-emerald-100 text-emerald-800 border-emerald-300"
                  }`}
                >
                  {isOfflineMode ? <WifiOffRounded fontSize="inherit" /> : <WifiRounded fontSize="inherit" />}
                  <span>{isOfflineMode ? "Offline Mode (Saved Locally)" : "Live Synced"}</span>
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Pack your 3-day survival go-bag, calculate water & food rations, write emergency cards, and practice radio drills!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onExportIAP}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
              title="Print your complete action plan and packing checklist"
            >
              <PrintRounded fontSize="small" />
              <span>Print Kit Checklist</span>
            </motion.button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-3 text-xs">
          <button
            type="button"
            onClick={() => setActiveSection("gobag")}
            className={`px-3.5 py-2 rounded-xl font-extrabold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
              activeSection === "gobag"
                ? "bg-rose-600 text-white shadow-xs"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <BackpackRounded fontSize="inherit" />
            <span>Go-Bag Checklist ({packedPercentage}%)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection("calculator")}
            className={`px-3.5 py-2 rounded-xl font-extrabold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
              activeSection === "calculator"
                ? "bg-amber-700 text-white shadow-xs"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <CalculateRounded fontSize="inherit" />
            <span>Ration Calculator</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection("tasks")}
            className={`px-3.5 py-2 rounded-xl font-extrabold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
              activeSection === "tasks"
                ? "bg-sky-600 text-white shadow-xs"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <CheckBoxRounded fontSize="inherit" />
            <span>
              Safety Tasks ({completedTaskCount}/{tasks.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection("radio")}
            className={`px-3.5 py-2 rounded-xl font-extrabold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
              activeSection === "radio"
                ? "bg-indigo-600 text-white shadow-xs"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <RadioRounded fontSize="inherit" />
            <span>VHF Walkie-Talkie</span>
            {queuedRadioCount > 0 && (
              <span className="bg-rose-600 text-white text-[10px] px-1.5 rounded-full font-black">
                {queuedRadioCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveSection("contacts")}
            className={`px-3.5 py-2 rounded-xl font-extrabold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
              activeSection === "contacts"
                ? "bg-emerald-700 text-white shadow-xs"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <LocalPhoneRounded fontSize="inherit" />
            <span>Emergency ID Card</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection("detective")}
            className={`px-3.5 py-2 rounded-xl font-extrabold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
              activeSection === "detective"
                ? "bg-purple-700 text-white shadow-xs"
                : "bg-purple-50 text-purple-800 hover:bg-purple-100 border border-purple-200"
            }`}
          >
            <EmojiEventsRounded fontSize="inherit" />
            <span>
              Kid Detective ({detectiveDoneCount}/{detectiveMissions.length})
            </span>
          </button>
        </div>
      </div>

      {activeSection === "gobag" && (
        <GoBagSection
          kitItems={kitItems}
          onTogglePackItem={handleTogglePackItem}
          onAddCustomItem={handleAddCustomItem}
          onResetKit={() => setKitItems(DEFAULT_KIT_ITEMS)}
        />
      )}

      {activeSection === "calculator" && <RationCalculatorSection cycloneName={cyclone.name} />}

      {activeSection === "tasks" && (
        <SafetyTasksSection tasks={tasks} onToggleTask={onToggleTask} onAddTask={onAddTask} />
      )}

      {activeSection === "radio" && (
        <RadioOutboxSection
          outboxMessages={outboxMessages}
          radioChannel={radioChannel}
          onChangeRadioChannel={setRadioChannel}
          onAddOutboxMessage={onAddOutboxMessage}
          onTransmitAllQueued={onTransmitAllQueued}
        />
      )}

      {activeSection === "contacts" && (
        <ContactCardSection
          cycloneName={cyclone.name}
          radioChannel={radioChannel}
          onExportIAP={onExportIAP}
        />
      )}

      {activeSection === "detective" && (
        <DetectiveMissionsSection
          missions={detectiveMissions}
          onToggleMission={handleToggleMission}
        />
      )}
    </motion.div>
  );
};
