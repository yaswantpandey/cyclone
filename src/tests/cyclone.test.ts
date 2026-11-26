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
import { OfflineActionTask, OutboxRadioMessage } from "../types/cyclone";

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

    it("generates a default timestamp-based ID when nowMs is omitted", () => {
      const updated = addOfflineTask([], {
        category: "COMMS",
        timeframe: "T-6h",
        task: "Test siren battery backup",
        assignedTo: "Ops Team",
        isCrucial: true,
      });

      expect(updated[0].id).toMatch(/^task-\d+$/);
    });
  });

  describe("handleUpdateSurgeParams (updateSurgeParams)", () => {
    it("merges multiple partial surge fields while preserving all unmodified fields", () => {
      const updated = updateSurgeParams(INITIAL_SURGE_METRICS, {
        astronomicalTideMeters: 2.1,
        bathymetryShelfDepthMeters: 18,
        inlandPenetrationKm: 11.4,
      });

      expect(updated.astronomicalTideMeters).toBe(2.1);
      expect(updated.bathymetryShelfDepthMeters).toBe(18);
      expect(updated.inlandPenetrationKm).toBe(11.4);
      expect(updated.peakSurgeMeters).toBe(INITIAL_SURGE_METRICS.peakSurgeMeters);
      expect(updated.totalWaterLevelMeters).toBe(INITIAL_SURGE_METRICS.totalWaterLevelMeters);
      expect(updated.tidalPhase).toBe(INITIAL_SURGE_METRICS.tidalPhase);
    });

    it("updates a single parameter cleanly without altering any sibling values", () => {
      const updated = updateSurgeParams(INITIAL_SURGE_METRICS, {
        peakSurgeMeters: 6.4,
      });

      expect(updated.peakSurgeMeters).toBe(6.4);
      expect(updated.astronomicalTideMeters).toBe(INITIAL_SURGE_METRICS.astronomicalTideMeters);
      expect(updated.bathymetryShelfDepthMeters).toBe(
        INITIAL_SURGE_METRICS.bathymetryShelfDepthMeters
      );
    });

    it("handles an empty partial update by returning a shallow clone with identical values", () => {
      const updated = updateSurgeParams(INITIAL_SURGE_METRICS, {});

      expect(updated).toEqual(INITIAL_SURGE_METRICS);
      expect(updated).not.toBe(INITIAL_SURGE_METRICS);
    });

    it("does not mutate the original surge metrics object", () => {
      const original = { ...INITIAL_SURGE_METRICS };
      const snapshot = { ...original };

      const updated = updateSurgeParams(original, {
        totalWaterLevelMeters: 8.2,
        tidalPhase: "Neap High Tide",
      });

      expect(original).toEqual(snapshot);
      expect(updated).not.toBe(original);
      expect(updated.tidalPhase).toBe("Neap High Tide");
    });
  });

  describe("handleToggleTask (toggleOfflineTask)", () => {
    it("marks an incomplete task as completed and records completedAt", () => {
      const target = INITIAL_OFFLINE_TASKS[0];
      const baseTasks = INITIAL_OFFLINE_TASKS.map((t) =>
        t.id === target.id ? { ...t, completed: false, completedAt: undefined } : t
      );

      const updated = toggleOfflineTask(baseTasks, target.id, "09:45 AM");
      const toggled = updated.find((t) => t.id === target.id);

      expect(toggled?.completed).toBe(true);
      expect(toggled?.completedAt).toBe("09:45 AM");
    });

    it("marks a completed task as incomplete and clears completedAt", () => {
      const target = INITIAL_OFFLINE_TASKS[0];
      const baseTasks = INITIAL_OFFLINE_TASKS.map((t) =>
        t.id === target.id ? { ...t, completed: true, completedAt: "08:30 AM" } : t
      );

      const updated = toggleOfflineTask(baseTasks, target.id, "10:00 AM");
      const toggled = updated.find((t) => t.id === target.id);

      expect(toggled?.completed).toBe(false);
      expect(toggled?.completedAt).toBeUndefined();
    });

    it("populates a default formatted completedAt timestamp when completedAtTime is omitted", () => {
      const baseTasks: OfflineActionTask[] = [
        {
          id: "task-default-ts",
          category: "EVACUATION",
          timeframe: "T-12h",
          task: "Verify shelter signage",
          assignedTo: "Team A",
          isCrucial: true,
          completed: false,
        },
      ];

      const updated = toggleOfflineTask(baseTasks, "task-default-ts");
      expect(updated[0].completed).toBe(true);
      expect(typeof updated[0].completedAt).toBe("string");
      expect((updated[0].completedAt ?? "").length).toBeGreaterThan(0);
    });

    it("leaves non-matching tasks untouched and does not mutate the input array", () => {
      const baseTasks = INITIAL_OFFLINE_TASKS.map((t) => ({ ...t }));
      const snapshot = INITIAL_OFFLINE_TASKS.map((t) => ({ ...t }));
      const targetId = baseTasks[0].id;

      const updated = toggleOfflineTask(baseTasks, targetId, "11:15 AM");

      expect(baseTasks).toEqual(snapshot);
      expect(updated).not.toBe(baseTasks);
      for (let i = 1; i < baseTasks.length; i++) {
        expect(updated[i]).toEqual(baseTasks[i]);
      }
    });

    it("returns equivalent tasks when given a non-existent task ID", () => {
      const updated = toggleOfflineTask(INITIAL_OFFLINE_TASKS, "non-existent-task", "12:00 PM");
      expect(updated).toEqual(INITIAL_OFFLINE_TASKS);
    });
  });

  describe("handleTransmitAllQueued (transmitAllQueuedMessages) & handleAddOutboxMessage", () => {
    it("transitions every QUEUED_OFFLINE message to TRANSMITTED while preserving TRANSMITTED and FAILED messages", () => {
      const mixedMessages: OutboxRadioMessage[] = [
        {
          id: "msg-1",
          timestamp: "09:00 AM",
          recipient: "NDRF Sector A",
          frequencyOrChannel: "VHF CH-16",
          content: "Deploy rescue boats to Pier 2",
          priority: "FLASH",
          status: "QUEUED_OFFLINE",
        },
        {
          id: "msg-2",
          timestamp: "09:05 AM",
          recipient: "District Collector",
          frequencyOrChannel: "HF 7.05 MHz",
          content: "Shelter occupancy reached 85%",
          priority: "PRIORITY",
          status: "TRANSMITTED",
        },
        {
          id: "msg-3",
          timestamp: "09:10 AM",
          recipient: "Grid Control",
          frequencyOrChannel: "VHF CH-12",
          content: "33kV feeder isolated",
          priority: "IMMEDIATE",
          status: "FAILED",
        },
        {
          id: "msg-4",
          timestamp: "09:12 AM",
          recipient: "Coast Guard",
          frequencyOrChannel: "VHF CH-16",
          content: "Fishing trawler safely docked",
          priority: "IMMEDIATE",
          status: "QUEUED_OFFLINE",
        },
      ];

      const transmitted = transmitAllQueuedMessages(mixedMessages);

      expect(transmitted.map((m) => m.status)).toEqual([
        "TRANSMITTED",
        "TRANSMITTED",
        "FAILED",
        "TRANSMITTED",
      ]);
      // Ensure original objects were not mutated
      expect(mixedMessages[0].status).toBe("QUEUED_OFFLINE");
      expect(mixedMessages[3].status).toBe("QUEUED_OFFLINE");
      // Non-queued objects keep their data intact
      expect(transmitted[1]).toBe(mixedMessages[1]);
      expect(transmitted[2]).toBe(mixedMessages[2]);
    });

    it("handles an empty message list cleanly", () => {
      expect(transmitAllQueuedMessages([])).toEqual([]);
    });

    it("leaves an already-transmitted queue unchanged", () => {
      const alreadySent: OutboxRadioMessage[] = INITIAL_OUTBOX_MESSAGES.map((m) => ({
        ...m,
        status: "TRANSMITTED",
      }));

      const result = transmitAllQueuedMessages(alreadySent);
      expect(result).toEqual(alreadySent);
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

    it("handleAddOutboxMessage generates default ID and timestamp when omitted", () => {
      const added = addOutboxMessage([], {
        recipient: "Shelter Desk",
        frequencyOrChannel: "VHF CH-09",
        content: "Backup generator online.",
        priority: "PRIORITY",
      });

      expect(added).toHaveLength(1);
      expect(added[0].id).toMatch(/^radio-\d+$/);
      expect(added[0].timestamp.length).toBeGreaterThan(0);
      expect(added[0].status).toBe("QUEUED_OFFLINE");
    });
  });
});
