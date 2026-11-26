import React, { useState } from "react";
import { motion } from "motion/react";
import { CycloneSystem, ExperienceMode } from "../types/cyclone";
import HomeRounded from "@mui/icons-material/HomeRounded";
import MapRounded from "@mui/icons-material/MapRounded";
import ViewInArRounded from "@mui/icons-material/ViewInArRounded";
import WavesRounded from "@mui/icons-material/WavesRounded";
import WaterDropRounded from "@mui/icons-material/WaterDropRounded";
import ShieldRounded from "@mui/icons-material/ShieldRounded";
import MonetizationOnRounded from "@mui/icons-material/MonetizationOnRounded";
import CampaignRounded from "@mui/icons-material/CampaignRounded";
import BackpackRounded from "@mui/icons-material/BackpackRounded";
import ScienceRounded from "@mui/icons-material/ScienceRounded";
import HealthAndSafetyRounded from "@mui/icons-material/HealthAndSafetyRounded";
import WifiOffRounded from "@mui/icons-material/WifiOffRounded";
import WifiRounded from "@mui/icons-material/WifiRounded";
import ChatBubbleOutlineRounded from "@mui/icons-material/ChatBubbleOutlineRounded";
import AirRounded from "@mui/icons-material/AirRounded";
import OndemandVideoRounded from "@mui/icons-material/OndemandVideoRounded";
import PsychologyRounded from "@mui/icons-material/PsychologyRounded";
import TranslateRounded from "@mui/icons-material/TranslateRounded";
import { MobileBottomNav, MobilePrimaryTab, NavTabItem } from "./navbar/MobileBottomNav";
import { useLanguage } from "../context/useLanguage";

interface NavbarProps {
  currentCyclone: CycloneSystem;
  scenarios: CycloneSystem[];
  onSelectScenario: (id: string) => void;
  isOfflineMode: boolean;
  onToggleOfflineMode: () => void;
  onOpenAiAssistant: () => void;
  onOpenCustomModal: () => void;
  onOpenVideoScriptModal?: () => void;
  onExportIAP: () => void;
  queuedRadioCount?: number;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onRunGeminiAssessment: () => void;
  isAnalyzing: boolean;
  experienceMode: ExperienceMode;
  onChangeExperienceMode: (mode: ExperienceMode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentCyclone,
  scenarios,
  onSelectScenario,
  isOfflineMode,
  onToggleOfflineMode,
  onOpenAiAssistant,
  onOpenCustomModal,
  onOpenVideoScriptModal,
  queuedRadioCount = 0,
  activeTab,
  onSelectTab,
  onRunGeminiAssessment,
  isAnalyzing,
  experienceMode,
  onChangeExperienceMode,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  const familyTabs: NavTabItem[] = [
    {
      id: "family-home",
      label: t.navFamilyHome,
      shortLabel: t.navFamilyHome,
      icon: <HomeRounded fontSize="small" />,
      desc: "3-step safety flow: Am I safe? What do I pack? Where do I go?",
    },
    {
      id: "geospatial",
      label: t.navMap,
      shortLabel: "Map",
      icon: <MapRounded fontSize="small" />,
      desc: "Storm track, flood zones, shelters & text table view",
    },
    {
      id: "advisories",
      label: t.navGuides,
      shortLabel: "Guides",
      icon: <CampaignRounded fontSize="small" />,
      desc: "Family safety instructions & official helplines",
    },
    {
      id: "offline-coordination",
      label: t.navEmergencyKit,
      shortLabel: "Go-Bag",
      icon: <BackpackRounded fontSize="small" />,
      desc: "Interactive packing list, safety tasks & offline VHF radio",
    },
  ];

  const forecasterTabs: NavTabItem[] = [
    ...familyTabs,
    {
      id: "3d-vortex",
      label: "3D Storm Lab",
      shortLabel: "3D Lab",
      icon: <ViewInArRounded fontSize="small" />,
      desc: "WebGL Rankine vortex & storm anatomy simulator",
    },
    {
      id: "bust-detection",
      label: "AI Bust Detect",
      shortLabel: "NCMRWF",
      icon: <PsychologyRounded fontSize="small" />,
      highlight: true,
      badge: "MoES",
      desc: "NCMRWF Day 1–10 NWP forecast confidence & bust risk",
    },
    {
      id: "surge",
      label: "Sea & Waves",
      shortLabel: "Waves",
      icon: <WavesRounded fontSize="small" />,
      desc: "Storm surge & coastal inundation physics",
    },
    {
      id: "rainfall",
      label: "Rain & Rivers",
      shortLabel: "Rain",
      icon: <WaterDropRounded fontSize="small" />,
      desc: "24h rainfall & simulated river flood red zones",
    },
    {
      id: "infrastructure",
      label: "City Helpers",
      shortLabel: "City",
      icon: <ShieldRounded fontSize="small" />,
      desc: "Hospitals, power grid & shelter hardening",
    },
    {
      id: "parametric",
      label: "Help Fund",
      shortLabel: "Fund",
      icon: <MonetizationOnRounded fontSize="small" />,
      desc: "Demo parametric relief payout model",
    },
  ];

  const visibleTabs = experienceMode === "family" ? familyTabs : forecasterTabs;

  const mobilePrimaryTabs: MobilePrimaryTab[] = [
    { id: "family-home", label: "Safety", icon: <HomeRounded /> },
    { id: "geospatial", label: "Map", icon: <MapRounded /> },
    {
      id: "offline-coordination",
      label: "Go-Bag",
      icon: <BackpackRounded />,
      badge: isOfflineMode ? "OFF" : queuedRadioCount > 0 ? String(queuedRadioCount) : undefined,
    },
    { id: "advisories", label: "Guides", icon: <CampaignRounded /> },
  ];

  const isMoreTabActive = !mobilePrimaryTabs.some((tab) => tab.id === activeTab);

  return (
    <>
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs touch-manipulation">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <motion.button
              type="button"
              whileHover={{ rotate: 180, scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              onClick={() => onSelectTab("family-home")}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-sky-600 to-indigo-700 flex items-center justify-center text-white font-bold text-base sm:text-xl shadow-md cursor-pointer shrink-0"
              title="CycloneWatch Home"
              aria-label="CycloneWatch Home"
            >
              <span aria-hidden="true">🌀</span>
            </motion.button>
            <div>
              <button
                type="button"
                onClick={() => onSelectTab("family-home")}
                className="text-sm sm:text-lg font-black tracking-tight text-slate-900 flex items-center gap-1.5 cursor-pointer hover:text-sky-800 transition-colors"
              >
                <span>CycloneWatch</span>
                <span className="text-[10px] bg-sky-100 text-sky-900 font-extrabold px-2 py-0.5 rounded-full border border-sky-200 hidden md:inline">
                  {experienceMode === "family" ? t.modeFamily : t.modeForecaster}
                </span>
              </button>
              <div className="text-[10px] sm:text-[11px] text-slate-600 hidden lg:block leading-tight">
                {t.brandSubtitle}
              </div>
            </div>
          </div>

          <nav
            aria-label="Primary modules"
            className="hidden xl:flex items-center gap-1 bg-slate-100 p-1 rounded-2xl border border-slate-200 overflow-x-auto no-scrollbar max-w-[560px]"
          >
            {visibleTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => onSelectTab(tab.id)}
                  className={`px-2.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    isActive
                      ? "bg-white text-sky-800 shadow-xs border border-slate-300"
                      : tab.highlight
                        ? "text-indigo-900 bg-indigo-50 hover:bg-indigo-100 font-extrabold"
                        : "text-slate-700 hover:text-slate-950 hover:bg-slate-200/70"
                  }`}
                >
                  <span aria-hidden="true" className={isActive ? "text-sky-700" : tab.highlight ? "text-indigo-700" : "text-slate-600"}>
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="text-[9px] bg-indigo-700 text-white font-extrabold px-1.5 py-0.2 rounded-full">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === "en" ? "Switch language to Hindi" : "Switch language to English"}
              className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1"
            >
              <TranslateRounded fontSize="inherit" aria-hidden="true" />
              <span>{t.languageSwitchLabel}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onChangeExperienceMode(experienceMode === "family" ? "forecaster" : "family")
              }
              aria-pressed={experienceMode === "forecaster"}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer flex items-center gap-1 ${
                experienceMode === "forecaster"
                  ? "bg-indigo-700 hover:bg-indigo-800 text-white border-indigo-800"
                  : "bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border-indigo-300"
              }`}
              title={
                experienceMode === "family" ? t.switchToForecaster : t.switchToFamily
              }
            >
              <PsychologyRounded fontSize="small" aria-hidden="true" />
              <span className="hidden md:inline">
                {experienceMode === "family" ? t.modeForecaster : t.modeFamily}
              </span>
            </button>

            <div className="hidden sm:flex items-center bg-sky-50 border border-sky-200 rounded-xl px-2 py-1 text-xs max-w-[140px] md:max-w-[170px] shadow-xs">
              <label htmlFor="storm-selector" className="text-sky-900 font-bold mr-1 hidden lg:flex items-center gap-0.5">
                <AirRounded fontSize="inherit" className="text-sky-700" aria-hidden="true" />
                <span>{t.navStormLabel}</span>
              </label>
              <select
                id="storm-selector"
                aria-label="Select cyclonic system to inspect"
                value={currentCyclone?.id || ""}
                onChange={(e) => onSelectScenario(e.target.value)}
                className="bg-transparent text-sky-950 font-bold focus:outline-none cursor-pointer text-xs truncate w-full"
              >
                {(scenarios || []).map((s) => (
                  <option key={s.id} value={s.id} className="bg-white text-slate-900">
                    {s.name} ({s.maxWindSpeedKmph} km/h)
                  </option>
                ))}
              </select>
            </div>

            {experienceMode === "forecaster" && (
              <button
                type="button"
                onClick={onOpenCustomModal}
                className="p-1.5 sm:px-2.5 sm:py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                title="Design and test your own storm parameters"
              >
                <ScienceRounded fontSize="small" className="text-indigo-700" aria-hidden="true" />
                <span className="hidden 2xl:inline">Storm Lab</span>
              </button>
            )}

            <button
              type="button"
              onClick={onRunGeminiAssessment}
              disabled={isAnalyzing}
              className="p-1.5 sm:px-3 sm:py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs disabled:opacity-50 cursor-pointer flex items-center gap-1"
              title="Run AI Community Safety Analysis"
            >
              <HealthAndSafetyRounded fontSize="small" aria-hidden="true" />
              <span className="hidden md:inline">{isAnalyzing ? t.navChecking : t.navSafetyCheck}</span>
            </button>

            <button
              type="button"
              onClick={onToggleOfflineMode}
              aria-pressed={isOfflineMode}
              className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer flex items-center gap-1 ${
                isOfflineMode
                  ? "bg-rose-100 text-rose-900 border-rose-300"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300"
              }`}
              title="Toggle offline emergency kit mode"
              aria-label={isOfflineMode ? "Offline Kit mode active" : "Live mode active"}
            >
              {isOfflineMode ? (
                <WifiOffRounded fontSize="small" aria-hidden="true" />
              ) : (
                <WifiRounded fontSize="small" aria-hidden="true" />
              )}
              <span className="hidden 2xl:inline">{isOfflineMode ? "Offline" : "Live"}</span>
              {queuedRadioCount > 0 && (
                <span className="bg-rose-700 text-white text-[10px] px-1 rounded-full font-black">
                  {queuedRadioCount}
                </span>
              )}
            </button>

            {experienceMode === "forecaster" && onOpenVideoScriptModal && (
              <button
                type="button"
                onClick={onOpenVideoScriptModal}
                className="p-1.5 sm:px-2.5 sm:py-1.5 bg-amber-800 hover:bg-amber-900 text-white rounded-xl text-xs font-black transition-all shadow-xs cursor-pointer flex items-center gap-1"
                title="Open Presentation Video Script & Pitch Prompter"
                aria-label="Open Presentation Video Script"
              >
                <OndemandVideoRounded fontSize="small" aria-hidden="true" />
                <span className="hidden 2xl:inline">Pitch</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenAiAssistant}
              className="hidden sm:flex px-3 py-1.5 bg-sky-700 hover:bg-sky-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-xs items-center gap-1.5"
              title="Ask our friendly storm guide questions"
            >
              <ChatBubbleOutlineRounded fontSize="small" aria-hidden="true" />
              <span>{t.navAskGuide}</span>
            </button>
          </div>
        </div>

        <nav
          aria-label="Secondary module tabs"
          className="hidden md:flex xl:hidden items-center gap-1.5 px-3 py-1.5 bg-slate-50 border-t border-slate-200 overflow-x-auto no-scrollbar touch-pan-x"
        >
          {visibleTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => onSelectTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 min-h-[34px] ${
                  isActive
                    ? "bg-sky-700 text-white shadow-xs"
                    : tab.highlight
                      ? "bg-indigo-50 text-indigo-900 hover:bg-indigo-100 border border-indigo-200"
                      : "bg-white text-slate-800 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <span aria-hidden="true">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <MobileBottomNav
        tabs={forecasterTabs}
        mobilePrimaryTabs={mobilePrimaryTabs}
        activeTab={activeTab}
        isMoreTabActive={isMoreTabActive}
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={setIsMobileMenuOpen}
        onSelectTab={onSelectTab}
        onOpenAiAssistant={onOpenAiAssistant}
        onOpenCustomModal={onOpenCustomModal}
        onOpenVideoScriptModal={onOpenVideoScriptModal}
      />
    </>
  );
};
