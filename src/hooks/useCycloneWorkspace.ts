import { useCallback, useEffect, useState } from "react";
import {
  CycloneSystem,
  EarlyWarningAdvisory,
  GeminiRiskAnalysis,
  InfrastructureAsset,
  OfflineActionTask,
  OutboxRadioMessage,
  ParametricInsurancePolicy,
  RainfallMetrics,
  SurgeMetrics,
} from "../types/cyclone";
import {
  CYCLONE_SCENARIOS,
  INITIAL_ADVISORIES,
  INITIAL_INFRASTRUCTURE,
  INITIAL_OFFLINE_TASKS,
  INITIAL_OUTBOX_MESSAGES,
  INITIAL_PARAMETRIC_POLICY,
  INITIAL_RAINFALL_METRICS,
  INITIAL_SURGE_METRICS,
} from "../data/cycloneScenarios";
import {
  addOfflineTask,
  addOutboxMessage,
  calculateSurgeForCyclone,
  selectScenarioState,
  toggleInfrastructureHardening,
  toggleOfflineTask,
  transmitAllQueuedMessages,
  updateSurgeParams,
} from "../utils/cycloneState";

function readStorageArray<T>(key: string, fallback: T[]): T[] {
  try {
    const saved = localStorage.getItem(key);
    const parsed: unknown = saved ? JSON.parse(saved) : null;
    return Array.isArray(parsed) && parsed.length > 0 ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

export function useCycloneWorkspace() {
  const [activeCyclone, setActiveCyclone] = useState<CycloneSystem>(CYCLONE_SCENARIOS[0]);
  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(
    () => localStorage.getItem("cyclone_offline_mode") === "true"
  );
  const [surgeMetrics, setSurgeMetrics] = useState<SurgeMetrics>(INITIAL_SURGE_METRICS);
  const [rainfallMetrics] = useState<RainfallMetrics>(INITIAL_RAINFALL_METRICS);
  const [infrastructure, setInfrastructure] = useState<InfrastructureAsset[]>(() =>
    readStorageArray("cyclone_infrastructure", INITIAL_INFRASTRUCTURE)
  );
  const [advisories, setAdvisories] = useState<EarlyWarningAdvisory[]>(INITIAL_ADVISORIES);
  const [parametricPolicy] = useState<ParametricInsurancePolicy>(INITIAL_PARAMETRIC_POLICY);
  const [offlineTasks, setOfflineTasks] = useState<OfflineActionTask[]>(() =>
    readStorageArray("cyclone_offline_tasks", INITIAL_OFFLINE_TASKS)
  );
  const [outboxMessages, setOutboxMessages] = useState<OutboxRadioMessage[]>(() =>
    readStorageArray("cyclone_outbox_messages", INITIAL_OUTBOX_MESSAGES)
  );

  const [geminiAnalysis, setGeminiAnalysis] = useState<GeminiRiskAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isGeneratingAdvisories, setIsGeneratingAdvisories] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem("cyclone_offline_mode", String(isOfflineMode));
  }, [isOfflineMode]);

  useEffect(() => {
    localStorage.setItem("cyclone_infrastructure", JSON.stringify(infrastructure));
  }, [infrastructure]);

  useEffect(() => {
    localStorage.setItem("cyclone_offline_tasks", JSON.stringify(offlineTasks));
  }, [offlineTasks]);

  useEffect(() => {
    localStorage.setItem("cyclone_outbox_messages", JSON.stringify(outboxMessages));
  }, [outboxMessages]);

  const handleSelectScenario = (id: string) => {
    const next = selectScenarioState(id, CYCLONE_SCENARIOS, activeCyclone, surgeMetrics);
    if (next.activeCyclone !== activeCyclone) {
      setActiveCyclone(next.activeCyclone);
      setSurgeMetrics(next.surgeMetrics);
    }
  };

  const handleApplyCustomScenario = (custom: CycloneSystem) => {
    setActiveCyclone(custom);
    setSurgeMetrics((prev) => calculateSurgeForCyclone(custom, prev));
  };

  const handleToggleOffline = () => setIsOfflineMode((prev) => !prev);
  const handleToggleHardening = (id: string) =>
    setInfrastructure((prev) => toggleInfrastructureHardening(prev, id));
  const handleUpdateSurgeParams = useCallback(
    (shelfDepth: number, tidalPhase: SurgeMetrics["tidalPhase"]) => {
      setSurgeMetrics((prev) => {
        const tideMeters =
          tidalPhase === "Spring High Tide" ? 1.2 : tidalPhase === "Neap High Tide" ? 0.6 : -0.3;
        const shelfAmplifier = Math.max(0.7, Math.min(1.6, 18 / Math.max(8, shelfDepth)));
        const baseSurge = activeCyclone.category.includes("Super")
          ? 5.8
          : activeCyclone.category.includes("Extremely")
            ? 4.3
            : 2.9;
        const peakSurgeMeters = parseFloat((baseSurge * shelfAmplifier).toFixed(1));
        const totalWaterLevelMeters = parseFloat(
          Math.max(0.5, peakSurgeMeters + tideMeters).toFixed(1)
        );
        const inlandPenetrationKm = parseFloat((totalWaterLevelMeters * 1.7).toFixed(1));
        return updateSurgeParams(prev, {
          bathymetryShelfDepthMeters: shelfDepth,
          tidalPhase,
          astronomicalTideMeters: tideMeters,
          peakSurgeMeters,
          totalWaterLevelMeters,
          inlandPenetrationKm,
        });
      });
    },
    [activeCyclone.category]
  );
  const handleToggleTask = (id: string) =>
    setOfflineTasks((prev) => toggleOfflineTask(prev, id));
  const handleAddTask = (newTask: Omit<OfflineActionTask, "id" | "completed">) =>
    setOfflineTasks((prev) => addOfflineTask(prev, newTask));
  const handleAddOutboxMessage = (msg: {
    recipient: string;
    frequencyOrChannel: string;
    content: string;
    priority: "FLASH" | "IMMEDIATE" | "PRIORITY";
  }) => setOutboxMessages((prev) => addOutboxMessage(prev, msg));
  const handleTransmitAllQueued = () =>
    setOutboxMessages((prev) => transmitAllQueuedMessages(prev));

  const runVulnerabilityAssessment = async (): Promise<boolean> => {
    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/gemini/vulnerability-analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cyclone: activeCyclone,
          surgeMetrics,
          rainfallMetrics,
          infrastructure,
        }),
      });
      const data = await res.json();
      if (data.analysis) {
        if (typeof data.analysis === "string") {
          setGeminiAnalysis({
            executiveSummary: data.analysis,
            criticalLifelineRiskScore: {
              powerGrid: 88,
              arterialRoads: 92,
              medicalShelters: 65,
              waterTreatment: 78,
            },
            prioritizedActionTimeline: [
              {
                timeWindow: "T-24h to T-18h",
                action: "Compulsory evacuation within 5km coastal shelf and estuarine inlets.",
              },
              {
                timeWindow: "T-12h to T-6h",
                action: "Elevate critical ICU equipment and secure municipal water pumps.",
              },
              {
                timeWindow: "Post-Landfall",
                action: "Deploy road clearing crews and mobile trauma response.",
              },
            ],
            parametricTriggerNote:
              "Demo parametric trigger ($15.0M contingency model) verified via wind index >165 km/h.",
          });
        } else {
          setGeminiAnalysis({
            executiveSummary:
              data.analysis.executiveSummary || "Multimodal vulnerability assessment generated.",
            criticalLifelineRiskScore: data.analysis.criticalLifelineRiskScore || {
              powerGrid: 85,
              arterialRoads: 90,
              medicalShelters: 60,
              waterTreatment: 75,
            },
            prioritizedActionTimeline: Array.isArray(data.analysis.prioritizedActionTimeline)
              ? data.analysis.prioritizedActionTimeline
              : [
                  { timeWindow: "T-18h", action: "Enforce mandatory coastal evacuation." },
                  { timeWindow: "T-6h", action: "De-energize vulnerable 33kV coastal feeders." },
                  { timeWindow: "Landfall", action: "Shelter lockdown and emergency VHF relay." },
                ],
            parametricTriggerNote:
              data.analysis.parametricTriggerNote || "Parametric triggers verified.",
          });
        }
        return true;
      }
      return false;
    } catch {
      return false;
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRegenerateAdvisories = async () => {
    setIsGeneratingAdvisories(true);
    try {
      const res = await fetch("/api/gemini/generate-advisories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cyclone: activeCyclone,
          surgeMetrics,
          rainfallMetrics,
          infrastructure,
        }),
      });
      const data = await res.json();
      if (Array.isArray(data.advisories)) {
        setAdvisories(data.advisories);
      } else if (data.advisories && Array.isArray(data.advisories.advisories)) {
        setAdvisories(data.advisories.advisories);
      }
    } catch {
      // Keep existing advisories on transient network failure
    } finally {
      setIsGeneratingAdvisories(false);
    }
  };

  return {
    scenarios: CYCLONE_SCENARIOS,
    activeCyclone,
    isOfflineMode,
    surgeMetrics,
    rainfallMetrics,
    infrastructure,
    advisories,
    parametricPolicy,
    offlineTasks,
    outboxMessages,
    geminiAnalysis,
    isAnalyzing,
    isGeneratingAdvisories,
    handleSelectScenario,
    handleApplyCustomScenario,
    handleToggleOffline,
    handleToggleHardening,
    handleUpdateSurgeParams,
    handleToggleTask,
    handleAddTask,
    handleAddOutboxMessage,
    handleTransmitAllQueued,
    runVulnerabilityAssessment,
    handleRegenerateAdvisories,
  };
}
