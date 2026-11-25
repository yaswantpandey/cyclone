import { describe, it, expect } from "vitest";
import {
  CYCLONE_SCENARIOS,
  INITIAL_INFRASTRUCTURE,
  INITIAL_OFFLINE_TASKS,
  INITIAL_OUTBOX_MESSAGES,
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
import { OfflineActionTask } from "../types/cyclone";

describe("CycloneWatch State Transition Functions", () => {
  describe("handleSelectScenario (selectScenarioState)", () => {
    it("switches to a Very Severe Cyclonic Storm (VSCS) and computes base surge of 2.9m", () => {
      const currentCyclone = CYCLONE_SCENARIOS[2]; // Super Cyclone
      const initialSurge = { ...INITIAL_SURGE_METRICS, astronomicalTideMeters: 1.4 };

      const result = selectScenarioState(
        "chandra-2026",
        CYCLONE_SCENARIOS,
        currentCyclone,
        initialSurge
      );

      expect(result.activeCyclone.id).toBe("chandra-2026");
      expect(result.activeCyclone.name).toBe("CHANDRA");
      expect(result.surgeMetrics.peakSurgeMeters).toBe(2.9);
      expect(result.surgeMetrics.totalWaterLevelMeters).toBe(4.3);
      expect(result.surgeMetrics.inlandPenetrationKm).toBe(7.3);
    });

    it("switches to an Extremely Severe Cyclonic Storm (ESCS) and computes base surge of 4.3m", () => {
      const initialSurge = { ...INITIAL_SURGE_METRICS, astronomicalTideMeters: 1.5 };

      const result = selectScenarioState(
        "varuna-2026",
        CYCLONE_SCENARIOS,
        CYCLONE_SCENARIOS[0],
        initialSurge
      );

      expect(result.activeCyclone.id).toBe("varuna-2026");
      expect(result.activeCyclone.category).toContain("Extremely");
      expect(result.surgeMetrics.peakSurgeMeters).toBe(4.3);
      expect(result.surgeMetrics.totalWaterLevelMeters).toBe(5.8);
      expect(result.surgeMetrics.inlandPenetrationKm).toBe(9.9);
    });

    it("switches to a Super Cyclonic Storm (SuCS) and computes base surge of 5.8m", () => {
      const initialSurge = { ...INITIAL_SURGE_METRICS, astronomicalTideMeters: 1.2 };

      const result = selectScenarioState(
        "sagar9-2026",
        CYCLONE_SCENARIOS,
        CYCLONE_SCENARIOS[0],
        initialSurge
      );

      expect(result.activeCyclone.id).toBe("sagar9-2026");
      expect(result.activeCyclone.category).toContain("Super");
      expect(result.surgeMetrics.peakSurgeMeters).toBe(5.8);
      expect(result.surgeMetrics.totalWaterLevelMeters).toBe(7.0);
      expect(result.surgeMetrics.inlandPenetrationKm).toBe(11.9);
    });

    it("preserves existing cyclone and surge metrics when given an unknown scenario ID", () => {
      const currentCyclone = CYCLONE_SCENARIOS[0];
      const currentSurge = { ...INITIAL_SURGE_METRICS };

      const result = selectScenarioState(
        "non-existent-cyclone",
        CYCLONE_SCENARIOS,
        currentCyclone,
        currentSurge
      );

      expect(result.activeCyclone).toBe(currentCyclone);
      expect(result.surgeMetrics).toBe(currentSurge);
    });

    it("does not mutate the input surge metrics object", () => {
      const originalSurge = { ...INITIAL_SURGE_METRICS, astronomicalTideMeters: 1.0 };
      const snapshot = { ...originalSurge };

      const updated = calculateSurgeForCyclone(CYCLONE_SCENARIOS[2], originalSurge);

      expect(originalSurge).toEqual(snapshot);
      expect(updated).not.toBe(originalSurge);
      expect(updated.astronomicalTideMeters).toBe(1.0);
    });
  });

  describe("handleToggleHardening (toggleInfrastructureHardening)", () => {
    it("toggles isHardened from false to true for the matching asset ID", () => {
      const target = INITIAL_INFRASTRUCTURE.find((asset) => !asset.isHardened);
      expect(target).toBeDefined();

      const updated = toggleInfrastructureHardening(INITIAL_INFRASTRUCTURE, target!.id);
      const updatedTarget = updated.find((asset) => asset.id === target!.id);

      expect(updatedTarget?.isHardened).toBe(true);
    });

    it("toggles isHardened back from true to false on a second invocation", () => {
      const targetId = INITIAL_INFRASTRUCTURE[0].id;
      const initialFlag = INITIAL_INFRASTRUCTURE[0].isHardened;

      const once = toggleInfrastructureHardening(INITIAL_INFRASTRUCTURE, targetId);
      const twice = toggleInfrastructureHardening(once, targetId);

      expect(once[0].isHardened).toBe(!initialFlag);
      expect(twice[0].isHardened).toBe(initialFlag);
    });

    it("leaves all non-matching infrastructure assets untouched and preserves immutability", () => {
      const targetId = INITIAL_INFRASTRUCTURE[0].id;
      const updated = toggleInfrastructureHardening(INITIAL_INFRASTRUCTURE, targetId);

      expect(updated).not.toBe(INITIAL_INFRASTRUCTURE);
      expect(updated.length).toBe(INITIAL_INFRASTRUCTURE.length);
      for (let i = 1; i < INITIAL_INFRASTRUCTURE.length; i++) {
        expect(updated[i]).toEqual(INITIAL_INFRASTRUCTURE[i]);
      }
    });

    it("returns an identical list of asset values when asset ID does not exist", () => {
      const updated = toggleInfrastructureHardening(INITIAL_INFRASTRUCTURE, "unknown-asset-id");
      expect(updated).toEqual(INITIAL_INFRASTRUCTURE);
    });
  });

  describe("handleAddTask (addOfflineTask)", () => {
    it("prepends a new uncompleted task with a deterministic task-* ID", () => {
      const newTaskInput: Omit<OfflineActionTask, "id" | "completed"> = {
        category: "EVACUATION",
        timeframe: "T-12h",
        task: "Move elderly residents from low-lying Bhadrak wards to school shelter",
        assignedTo: "Ward 4 Volunteers",
        isCrucial: true,
      };
      const fixedNow = 1730000000000;

      const updated = addOfflineTask(INITIAL_OFFLINE_TASKS, newTaskInput, fixedNow);

      expect(updated.length).toBe(INITIAL_OFFLINE_TASKS.length + 1);
      expect(updated[0]).toEqual({
        ...newTaskInput,
        id: `task-${fixedNow}`,
        completed: false,
      });
      expect(updated.slice(1)).toEqual(INITIAL_OFFLINE_TASKS);
    });

    it("does not mutate the existing tasks array", () => {
      const original = [...INITIAL_OFFLINE_TASKS];
      const updated = addOfflineTask(
        original,
        {
          category: "COMMS",
          timeframe: "T-6h",
          task: "Verify VHF Channel 16 handsets and spare battery packs",
          assignedTo: "Comms Desk",
          isCrucial: false,
        },
        1730000001234
      );

      expect(original.length).toBe(INITIAL_OFFLINE_TASKS.length);
      expect(updated.length).toBe(INITIAL_OFFLINE_TASKS.length + 1);
    });

    it("works correctly when adding the first task to an empty list", () => {
      const updated = addOfflineTask(
        [],
        {
          category: "LOGISTICS",
          timeframe: "T-24h",
          task: "Stage 500L clean drinking water jerrycans",
          assignedTo: "Relief Logistics",
          isCrucial: true,
        },
        1730000009999
      );

      expect(updated).toHaveLength(1);
      expect(updated[0].id).toBe("task-1730000009999");
      expect(updated[0].completed).toBe(false);
    });
  });

  describe("Additional Core State Transitions", () => {
    it("handleToggleTask marks a task completed with timestamp and clears timestamp when unchecked", () => {
      const target = INITIAL_OFFLINE_TASKS.find((t) => !t.completed) || INITIAL_OFFLINE_TASKS[0];
      const baseTasks = INITIAL_OFFLINE_TASKS.map((t) =>
        t.id === target.id ? { ...t, completed: false, completedAt: undefined } : t
      );

      const completedList = toggleOfflineTask(baseTasks, target.id, "09:45 AM");
      const completedItem = completedList.find((t) => t.id === target.id);
      expect(completedItem?.completed).toBe(true);
      expect(completedItem?.completedAt).toBe("09:45 AM");

      const revertedList = toggleOfflineTask(completedList, target.id, "09:50 AM");
      const revertedItem = revertedList.find((t) => t.id === target.id);
      expect(revertedItem?.completed).toBe(false);
      expect(revertedItem?.completedAt).toBeUndefined();
    });

    it("handleUpdateSurgeParams merges partial surge parameter updates", () => {
      const updated = updateSurgeParams(INITIAL_SURGE_METRICS, {
        astronomicalTideMeters: 2.1,
        bathymetryShelfDepthMeters: 18,
      });

      expect(updated.astronomicalTideMeters).toBe(2.1);
      expect(updated.bathymetryShelfDepthMeters).toBe(18);
      expect(updated.peakSurgeMeters).toBe(INITIAL_SURGE_METRICS.peakSurgeMeters);
    });

    it("handleAddOutboxMessage prepends a QUEUED_OFFLINE VHF message and handleTransmitAllQueued marks it TRANSMITTED", () => {
      const added = addOutboxMessage(
        INITIAL_OUTBOX_MESSAGES,
        {
          recipient: "NDRF Sector Alpha",
          frequencyOrChannel: "VHF CH-16",
          content: "Akhuapada right embankment breach confirmed; deploy 2 rafts.",
          priority: "FLASH",
        },
        1730000005555,
        "10:15 AM"
      );

      expect(added.length).toBe(INITIAL_OUTBOX_MESSAGES.length + 1);
      expect(added[0]).toEqual({
        id: "radio-1730000005555",
        timestamp: "10:15 AM",
        status: "QUEUED_OFFLINE",
        recipient: "NDRF Sector Alpha",
        frequencyOrChannel: "VHF CH-16",
        content: "Akhuapada right embankment breach confirmed; deploy 2 rafts.",
        priority: "FLASH",
      });

      const transmitted = transmitAllQueuedMessages(added);
      expect(transmitted.every((m) => m.status !== "QUEUED_OFFLINE")).toBe(true);
      expect(transmitted[0].status).toBe("TRANSMITTED");
    });
  });
});
