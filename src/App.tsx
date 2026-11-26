import React, { Suspense, lazy, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import ScienceRounded from "@mui/icons-material/ScienceRounded";
import ChatBubbleOutlineRounded from "@mui/icons-material/ChatBubbleOutlineRounded";
import ViewInArRounded from "@mui/icons-material/ViewInArRounded";
import { DashboardTab, ExperienceMode } from "./types/cyclone";
import { useCycloneWorkspace } from "./hooks/useCycloneWorkspace";
import { useLanguage } from "./context/useLanguage";
import { Navbar } from "./components/Navbar";
import { FamilySafetyHub } from "./components/family/FamilySafetyHub";
import { DisasterChatModal } from "./components/DisasterChatModal";
import { CustomScenarioModal } from "./components/CustomScenarioModal";
import { OverviewExploreCards } from "./components/overview/OverviewExploreCards";
import { AiAnalysisModal } from "./components/modals/AiAnalysisModal";
import { LegalInfoModals } from "./components/modals/LegalInfoModals";

const GeospatialMap = lazy(() =>
  import("./components/GeospatialMap").then((m) => ({ default: m.GeospatialMap }))
);
const CycloneThreeVisualizer = lazy(() =>
  import("./components/CycloneThreeVisualizer").then((m) => ({
    default: m.CycloneThreeVisualizer,
  }))
);
const ForecastBustDetectionPanel = lazy(() =>
  import("./components/ForecastBustDetectionPanel").then((m) => ({
    default: m.ForecastBustDetectionPanel,
  }))
);
const SurgeModelPanel = lazy(() =>
  import("./components/SurgeModelPanel").then((m) => ({ default: m.SurgeModelPanel }))
);
const RainfallRunoffPanel = lazy(() =>
  import("./components/RainfallRunoffPanel").then((m) => ({ default: m.RainfallRunoffPanel }))
);
const InfrastructurePanel = lazy(() =>
  import("./components/InfrastructurePanel").then((m) => ({ default: m.InfrastructurePanel }))
);
const EarlyWarningAdvisories = lazy(() =>
  import("./components/EarlyWarningAdvisories").then((m) => ({
    default: m.EarlyWarningAdvisories,
  }))
);
const ParametricInsurancePanel = lazy(() =>
  import("./components/ParametricInsurancePanel").then((m) => ({
    default: m.ParametricInsurancePanel,
  }))
);
const OfflineCoordinationPanel = lazy(() =>
  import("./components/OfflineCoordinationPanel").then((m) => ({
    default: m.OfflineCoordinationPanel,
  }))
);
const PresentationScriptModal = lazy(() =>
  import("./components/PresentationScriptModal").then((m) => ({
    default: m.PresentationScriptModal,
  }))
);

const FORECASTER_ONLY_TABS: ReadonlySet<DashboardTab> = new Set<DashboardTab>([
  "3d-vortex",
  "bust-detection",
  "surge",
  "rainfall",
  "infrastructure",
  "parametric",
]);

function TabLoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-white border-2 border-sky-100 rounded-3xl p-8 text-center text-sm font-semibold text-slate-700 shadow-xs"
    >
      Loading storm safety module...
    </div>
  );
}

export default function App() {
  const workspace = useCycloneWorkspace();
  const { t } = useLanguage();
  const [experienceMode, setExperienceMode] = useState<ExperienceMode>("family");
  const [activeTab, setActiveTab] = useState<DashboardTab>("family-home");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isCustomScenarioOpen, setIsCustomScenarioOpen] = useState(false);
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);
  const [showTosModal, setShowTosModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showVideoScriptModal, setShowVideoScriptModal] = useState(false);

  const handleSelectTab = (tab: DashboardTab) => {
    if (FORECASTER_ONLY_TABS.has(tab)) {
      setExperienceMode("forecaster");
    }
    setActiveTab(tab);
  };

  const handleChangeExperienceMode = (mode: ExperienceMode) => {
    setExperienceMode(mode);
    if (mode === "family") {
      setActiveTab("family-home");
    } else if (activeTab === "family-home") {
      setActiveTab("geospatial");
    }
  };

  const handleTriggerGeminiAnalysis = async () => {
    const ok = await workspace.runVulnerabilityAssessment();
    if (ok) setShowAnalysisModal(true);
  };

  const handleExportIAP = () => window.print();

  return (
    <div className="min-h-screen bg-[#f1f6fb] text-slate-800 flex flex-col font-sans">
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => handleSelectTab(tab as DashboardTab)}
        currentCyclone={workspace.activeCyclone}
        scenarios={workspace.scenarios}
        onSelectScenario={workspace.handleSelectScenario}
        isOfflineMode={workspace.isOfflineMode}
        onToggleOfflineMode={workspace.handleToggleOffline}
        onRunGeminiAssessment={handleTriggerGeminiAnalysis}
        isAnalyzing={workspace.isAnalyzing}
        onOpenAiAssistant={() => setIsChatOpen(true)}
        onOpenCustomModal={() => setIsCustomScenarioOpen(true)}
        onOpenVideoScriptModal={() => setShowVideoScriptModal(true)}
        onExportIAP={handleExportIAP}
        experienceMode={experienceMode}
        onChangeExperienceMode={handleChangeExperienceMode}
        queuedRadioCount={
          workspace.outboxMessages.filter((m) => m.status === "QUEUED_OFFLINE").length
        }
      />

      <main
        id="main-content"
        className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-3 sm:py-6 space-y-4 sm:space-y-5 pb-24 sm:pb-8"
      >
        {(workspace.rainfallMetrics.totalBreachingRiversCount || 0) > 0 && (
          <div
            role="status"
            aria-live="polite"
            className="p-3 sm:p-3.5 rounded-2xl bg-gradient-to-r from-rose-700 via-red-700 to-amber-800 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-rose-400"
          >
            <div className="flex items-center gap-2.5">
              <span className="p-1.5 bg-white/20 rounded-xl text-lg shrink-0" aria-hidden="true">
                🚨
              </span>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="bg-white text-rose-800 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                    DEMO DATA · FLOOD WATCH
                  </span>
                  <span className="text-xs font-black text-white">{t.redAlertTitle}</span>
                </div>
                <p className="text-[11px] text-rose-50 mt-0.5">
                  Simulated scenario: Baitarani (+1.15m), Budhabalanga (+0.49m), Subarnarekha above
                  danger mark · Official India Emergency Helpline: <strong>112</strong>.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleSelectTab("rainfall")}
              className="px-3.5 py-1.5 bg-white hover:bg-rose-50 text-rose-800 text-xs font-black rounded-xl transition-all shadow-xs shrink-0 self-start sm:self-auto cursor-pointer"
            >
              {t.redAlertAction}
            </button>
          </div>
        )}

        {activeTab !== "family-home" && (
          <div className="bg-white border-2 border-sky-100 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div
                className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-2xl shrink-0"
                aria-hidden="true"
              >
                🌀
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-bold text-slate-900 text-base">
                    Tracking {workspace.activeCyclone.name}
                  </h1>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-300">
                    {workspace.activeCyclone.category}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-950 border border-sky-200">
                    Arrives in {workspace.activeCyclone.landfallEstimateHours} hours
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-300">
                    Demo Scenario
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-snug">
                  Heading towards <strong>{workspace.activeCyclone.landfallZone}</strong> with winds
                  up to <strong>{workspace.activeCyclone.maxWindSpeedKmph} km/h</strong>. Waves may
                  rise <strong>+{workspace.surgeMetrics.totalWaterLevelMeters}m</strong> above
                  normal high tide.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0 self-stretch sm:self-auto">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSelectTab("3d-vortex")}
                className="flex-1 sm:flex-none px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <ViewInArRounded fontSize="small" className="text-indigo-700" aria-hidden="true" />
                <span>3D Storm View</span>
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setIsCustomScenarioOpen(true)}
                className="flex-1 sm:flex-none px-3.5 py-2 bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <ScienceRounded fontSize="small" className="text-sky-700" aria-hidden="true" />
                <span>Test Storm Lab</span>
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setIsChatOpen(true)}
                className="flex-1 sm:flex-none px-3.5 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <ChatBubbleOutlineRounded fontSize="small" aria-hidden="true" />
                <span>Ask Storm Guide</span>
              </motion.button>
            </div>
          </div>
        )}

        <Suspense fallback={<TabLoadingFallback />}>
          <AnimatePresence mode="wait">
            {activeTab === "family-home" && (
              <motion.div
                key="family-home"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <FamilySafetyHub
                  cyclone={workspace.activeCyclone}
                  surgeMetrics={workspace.surgeMetrics}
                  rainfallMetrics={workspace.rainfallMetrics}
                  infrastructure={workspace.infrastructure}
                  offlineTasks={workspace.offlineTasks}
                  isAnalyzing={workspace.isAnalyzing}
                  onSelectTab={handleSelectTab}
                  onRunSafetyCheck={handleTriggerGeminiAnalysis}
                  onOpenChat={() => setIsChatOpen(true)}
                  onEnterForecasterMode={() => handleChangeExperienceMode("forecaster")}
                />
              </motion.div>
            )}

            {activeTab === "geospatial" && (
              <motion.div
                key="geospatial"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <GeospatialMap
                  cyclone={workspace.activeCyclone}
                  infrastructure={workspace.infrastructure}
                  surgeMetrics={workspace.surgeMetrics}
                  rainfallMetrics={workspace.rainfallMetrics}
                  onToggleHardening={workspace.handleToggleHardening}
                  onSimulateCustom={() => setIsCustomScenarioOpen(true)}
                  geminiAnalysis={workspace.geminiAnalysis}
                  onRunGeminiAssessment={handleTriggerGeminiAnalysis}
                  isAnalyzing={workspace.isAnalyzing}
                  onSwitchTo3D={() => handleSelectTab("3d-vortex")}
                />
                <OverviewExploreCards
                  surgeMetrics={workspace.surgeMetrics}
                  rainfallMetrics={workspace.rainfallMetrics}
                  infrastructure={workspace.infrastructure}
                  parametricPolicy={workspace.parametricPolicy}
                  onSelectTab={handleSelectTab}
                />
              </motion.div>
            )}

            {activeTab === "3d-vortex" && (
              <motion.div
                key="3d-vortex"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <CycloneThreeVisualizer
                  cyclone={workspace.activeCyclone}
                  surgeMetrics={workspace.surgeMetrics}
                  onSwitchTo2DMap={() => handleSelectTab("geospatial")}
                />
              </motion.div>
            )}

            {activeTab === "bust-detection" && (
              <motion.div
                key="bust-detection"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <ForecastBustDetectionPanel
                  onNavigateTab={(tab) => handleSelectTab(tab as DashboardTab)}
                />
              </motion.div>
            )}

            {activeTab === "surge" && (
              <motion.div
                key="surge"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <SurgeModelPanel
                  cyclone={workspace.activeCyclone}
                  surgeMetrics={workspace.surgeMetrics}
                  onUpdateSurgeParams={workspace.handleUpdateSurgeParams}
                />
              </motion.div>
            )}

            {activeTab === "rainfall" && (
              <motion.div
                key="rainfall"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <RainfallRunoffPanel
                  cyclone={workspace.activeCyclone}
                  rainfallMetrics={workspace.rainfallMetrics}
                />
              </motion.div>
            )}

            {activeTab === "infrastructure" && (
              <motion.div
                key="infrastructure"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <InfrastructurePanel
                  infrastructure={workspace.infrastructure}
                  onToggleHardening={workspace.handleToggleHardening}
                />
              </motion.div>
            )}

            {activeTab === "advisories" && (
              <motion.div
                key="advisories"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <EarlyWarningAdvisories
                  advisories={workspace.advisories}
                  onRegenerate={workspace.handleRegenerateAdvisories}
                  cyclone={workspace.activeCyclone}
                  surgeMetrics={workspace.surgeMetrics}
                  rainfallMetrics={workspace.rainfallMetrics}
                  isGenerating={workspace.isGeneratingAdvisories}
                />
              </motion.div>
            )}

            {activeTab === "parametric" && (
              <motion.div
                key="parametric"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <ParametricInsurancePanel
                  policy={workspace.parametricPolicy}
                  cyclone={workspace.activeCyclone}
                  surgeMetrics={workspace.surgeMetrics}
                />
              </motion.div>
            )}

            {activeTab === "offline-coordination" && (
              <motion.div
                key="offline-coordination"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <OfflineCoordinationPanel
                  tasks={workspace.offlineTasks}
                  onToggleTask={workspace.handleToggleTask}
                  onAddTask={workspace.handleAddTask}
                  outboxMessages={workspace.outboxMessages}
                  onAddOutboxMessage={workspace.handleAddOutboxMessage}
                  onTransmitAllQueued={workspace.handleTransmitAllQueued}
                  isOfflineMode={workspace.isOfflineMode}
                  cyclone={workspace.activeCyclone}
                  surgeMetrics={workspace.surgeMetrics}
                  rainfallMetrics={workspace.rainfallMetrics}
                  onExportIAP={handleExportIAP}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </Suspense>
      </main>

      <div className="fixed bottom-20 sm:bottom-6 right-3 sm:right-6 z-40">
        <button
          type="button"
          onClick={() => setIsChatOpen(true)}
          className="px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-sky-700 hover:bg-sky-800 text-white border-2 border-white text-xs font-bold shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5 sm:gap-2"
        >
          <span className="text-sm sm:text-base" aria-hidden="true">💬</span>
          <span>{t.navAskGuide}</span>
        </button>
      </div>

      <footer className="mt-10 border-t border-slate-200 bg-white text-xs text-slate-700 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <span className="text-2xl" aria-hidden="true">🌱</span>
            <div>
              <div className="text-slate-900 font-bold">
                CycloneWatch · Community Weather Safety &amp; Learning Platform
              </div>
              <div className="text-slate-700 text-xs">
                Demo preparedness platform · Official India Emergency: <strong>112</strong> · NDMA:{" "}
                <strong>1078</strong> · Follow official IMD/NDMA bulletins.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setShowTosModal(true)}
              className="text-sky-800 hover:text-sky-950 underline cursor-pointer"
            >
              How It Works &amp; Safety Terms
            </button>
            <span className="text-slate-400" aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setShowPrivacyModal(true)}
              className="text-sky-800 hover:text-sky-950 underline cursor-pointer"
            >
              Privacy &amp; Family Safety
            </button>
            <span className="text-slate-400" aria-hidden="true">·</span>
            <span className="text-slate-700">Community Edition</span>
          </div>
        </div>
      </footer>

      <AiAnalysisModal
        isOpen={showAnalysisModal}
        isAnalyzing={workspace.isAnalyzing}
        geminiAnalysis={workspace.geminiAnalysis}
        surgeMetrics={workspace.surgeMetrics}
        rainfallMetrics={workspace.rainfallMetrics}
        onClose={() => setShowAnalysisModal(false)}
      />

      <LegalInfoModals
        showTosModal={showTosModal}
        showPrivacyModal={showPrivacyModal}
        onCloseTos={() => setShowTosModal(false)}
        onClosePrivacy={() => setShowPrivacyModal(false)}
      />

      <DisasterChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        cyclone={workspace.activeCyclone}
        surgeMetrics={workspace.surgeMetrics}
        rainfallMetrics={workspace.rainfallMetrics}
      />

      <CustomScenarioModal
        isOpen={isCustomScenarioOpen}
        onClose={() => setIsCustomScenarioOpen(false)}
        onApplyCustomScenario={workspace.handleApplyCustomScenario}
        baseCyclone={workspace.activeCyclone}
      />

      {showVideoScriptModal && (
        <Suspense fallback={null}>
          <PresentationScriptModal
            isOpen={showVideoScriptModal}
            onClose={() => setShowVideoScriptModal(false)}
            onNavigateTab={(tab) => handleSelectTab(tab as DashboardTab)}
          />
        </Suspense>
      )}
    </div>
  );
}
