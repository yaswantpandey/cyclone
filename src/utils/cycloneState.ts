import {
  CycloneSystem,
  InfrastructureAsset,
  OfflineActionTask,
  OutboxRadioMessage,
  SurgeMetrics,
} from "../types/cyclone";

/**
 * Computes updated storm surge metrics based on a cyclone's intensity category
 * and the current astronomical tide baseline.
 */
export function calculateSurgeForCyclone(
  cyclone: CycloneSystem,
  currentSurge: SurgeMetrics
): SurgeMetrics {
  const baseSurge = cyclone.category.includes("Super")
    ? 5.8
    : cyclone.category.includes("Extremely")
    ? 4.3
    : 2.9;
  const totalWater = parseFloat((baseSurge + currentSurge.astronomicalTideMeters).toFixed(1));
  return {
    ...currentSurge,
    peakSurgeMeters: baseSurge,
    totalWaterLevelMeters: totalWater,
    inlandPenetrationKm: parseFloat((totalWater * 1.7).toFixed(1)),
  };
}

/**
 * Pure state transition for `handleSelectScenario`.
 * Finds a cyclone scenario by ID and returns updated cyclone and surge states.
 * If the scenario ID is not found, returns the existing states unchanged.
 */
export function selectScenarioState(
  id: string,
  scenarios: CycloneSystem[],
  currentCyclone: CycloneSystem,
  currentSurge: SurgeMetrics
): { activeCyclone: CycloneSystem; surgeMetrics: SurgeMetrics } {
  const found = scenarios.find((c) => c.id === id);
  if (!found) {
    return {
      activeCyclone: currentCyclone,
      surgeMetrics: currentSurge,
    };
  }

  return {
    activeCyclone: found,
    surgeMetrics: calculateSurgeForCyclone(found, currentSurge),
  };
}

/**
 * Pure state transition for `handleToggleHardening`.
 * Flips the `isHardened` flag on the matching infrastructure asset without mutating input arrays.
 */
export function toggleInfrastructureHardening(
  infrastructure: InfrastructureAsset[],
  id: string
): InfrastructureAsset[] {
  return infrastructure.map((item) =>
    item.id === id ? { ...item, isHardened: !item.isHardened } : item
  );
}

/**
 * Pure state transition for `handleUpdateSurgeParams`.
 * Merges partial surge metric updates into the current surge state.
 */
export function updateSurgeParams(
  currentSurge: SurgeMetrics,
  updated: Partial<SurgeMetrics>
): SurgeMetrics {
  return { ...currentSurge, ...updated };
}

/**
 * Pure state transition for `handleToggleTask`.
 * Toggles completion status on a matching offline action task and records/clears `completedAt`.
 */
export function toggleOfflineTask(
  tasks: OfflineActionTask[],
  id: string,
  completedAtTime: string = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })
): OfflineActionTask[] {
  return tasks.map((t) =>
    t.id === id
      ? {
          ...t,
          completed: !t.completed,
          completedAt: !t.completed ? completedAtTime : undefined,
        }
      : t
  );
}

/**
 * Pure state transition for `handleAddTask`.
 * Creates a new uncompleted offline action task with a generated ID and prepends it to the list.
 */
export function addOfflineTask(
  tasks: OfflineActionTask[],
  newTask: Omit<OfflineActionTask, "id" | "completed">,
  nowMs: number = Date.now()
): OfflineActionTask[] {
  const created: OfflineActionTask = {
    ...newTask,
    id: `task-${nowMs}`,
    completed: false,
  };
  return [created, ...tasks];
}

/**
 * Pure state transition for `handleAddOutboxMessage`.
 * Creates a queued offline VHF radio message and prepends it to the outbox list.
 */
export function addOutboxMessage(
  messages: OutboxRadioMessage[],
  msg: {
    recipient: string;
    frequencyOrChannel: string;
    content: string;
    priority: "FLASH" | "IMMEDIATE" | "PRIORITY";
  },
  nowMs: number = Date.now(),
  timestamp: string = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })
): OutboxRadioMessage[] {
  const newMsg: OutboxRadioMessage = {
    id: `radio-${nowMs}`,
    timestamp,
    status: "QUEUED_OFFLINE",
    ...msg,
  };
  return [newMsg, ...messages];
}

/**
 * Pure state transition for `handleTransmitAllQueued`.
 * Transitions all `QUEUED_OFFLINE` radio messages to `TRANSMITTED`.
 */
export function transmitAllQueuedMessages(
  messages: OutboxRadioMessage[]
): OutboxRadioMessage[] {
  return messages.map((m) =>
    m.status === "QUEUED_OFFLINE" ? { ...m, status: "TRANSMITTED" } : m
  );
}
