// @vitest-environment jsdom
import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  CYCLONE_SCENARIOS,
  INITIAL_OFFLINE_TASKS,
  INITIAL_OUTBOX_MESSAGES,
  INITIAL_RAINFALL_METRICS,
  INITIAL_SURGE_METRICS,
} from "../data/cycloneScenarios";

vi.mock("motion/react", async () => {
  const actual = await vi.importActual<typeof import("motion/react")>("motion/react");
  return {
    ...actual,
    AnimatePresence: ({ children }: { children?: React.ReactNode }) => <>{children}</>,
  };
});

// Mock canvas/WebGL/Leaflet-heavy child components so App tab switching runs deterministically in jsdom
vi.mock("../components/GeospatialMap", () => ({
  GeospatialMap: ({ cyclone }: { cyclone: { name: string } }) => (
    <div data-testid="geospatial-map-mock">2D Map Active for {cyclone.name}</div>
  ),
}));

vi.mock("../components/CycloneThreeVisualizer", () => ({
  CycloneThreeVisualizer: ({ cyclone }: { cyclone: { name: string } }) => (
    <div data-testid="three-visualizer-mock">3D Storm Lab Active for {cyclone.name}</div>
  ),
}));

vi.mock("../components/HistoricalErrorTrends", () => ({
  HistoricalErrorTrends: () => (
    <div data-testid="historical-trends-mock">Historical Error Trends Chart</div>
  ),
}));

import App from "../App";
import { LanguageProvider } from "../context/LanguageContext";
import { DisasterChatModal } from "../components/DisasterChatModal";
import { OfflineCoordinationPanel } from "../components/OfflineCoordinationPanel";

describe("Component Tests (React Testing Library)", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  describe("App Main Tabs Navigation", () => {
    it("renders Family Safety Hub initially, switches to 2D Map, unlocks Forecaster Mode, and opens chat", async () => {
      const user = userEvent.setup();
      render(
        <LanguageProvider>
          <App />
        </LanguageProvider>
      );

      // Default landing view: Family Safety 3-step hub
      expect(await screen.findByText(/Stay Safe Together: Your 3-Step Storm Plan/i)).toBeInTheDocument();
      expect(screen.getByText(/Am I Safe\?/i)).toBeInTheDocument();
      expect(screen.getByText(/What Do I Pack\?/i)).toBeInTheDocument();
      expect(screen.getByText(/Where Do I Go\?/i)).toBeInTheDocument();

      // Open 2D Flood Map from Step 1
      await user.click(screen.getByRole("button", { name: /Open 2D Flood Map/i }));
      expect(await screen.findByTestId("geospatial-map-mock")).toBeInTheDocument();

      // Switch to Forecaster Mode to unlock 3D Lab, NCMRWF Bust Detect, and Sea & Waves
      await user.click(screen.getAllByRole("button", { name: /Forecaster Mode/i })[0]);

      // Switch to 3D Storm Lab
      await user.click(screen.getAllByRole("button", { name: /3D Storm Lab/i })[0]);
      expect(await screen.findByTestId("three-visualizer-mock")).toBeInTheDocument();

      // Switch to AI Bust Detect (MoES / NCMRWF)
      await user.click(screen.getAllByRole("button", { name: /AI Bust Detect/i })[0]);
      expect(await screen.findByText(/AI-Based Forecast Bust Detection/i)).toBeInTheDocument();

      // Switch to Sea & Waves (Storm Surge)
      await user.click(screen.getAllByRole("button", { name: /Sea & Waves/i })[0]);
      expect(await screen.findByText(/How High Will Ocean Waves Rise/i)).toBeInTheDocument();

      // Switch to Emergency Kit (Offline Checklist)
      await user.click(screen.getAllByRole("button", { name: /Emergency Kit/i })[0]);
      expect(await screen.findByText(/Go-Bag Packing Readiness/i)).toBeInTheDocument();

      // Open Chat Modal from header button
      await user.click(screen.getAllByRole("button", { name: /Ask Guide/i })[0]);
      expect(await screen.findByText("Friendly Storm Safety Guide")).toBeInTheDocument();
    });
  });

  describe("DisasterChatModal", () => {
    const baseProps = {
      isOpen: true,
      onClose: vi.fn(),
      cyclone: CYCLONE_SCENARIOS[0],
      surgeMetrics: INITIAL_SURGE_METRICS,
      rainfallMetrics: INITIAL_RAINFALL_METRICS,
    };

    it("renders nothing when isOpen is false", () => {
      const { container } = render(<DisasterChatModal {...baseProps} isOpen={false} />);
      expect(container).toBeEmptyDOMElement();
    });

    it("displays initial storm greeting and submits a user question to /api/gemini/disaster-chat", async () => {
      const user = userEvent.setup();
      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          reply: "Keep 3 days of clean drinking water and move to high ground early.",
        }),
      });
      vi.stubGlobal("fetch", fetchMock);

      render(<DisasterChatModal {...baseProps} />);

      expect(screen.getByText("Friendly Storm Safety Guide")).toBeInTheDocument();
      expect(screen.getByText(new RegExp(`Cyclone ${CYCLONE_SCENARIOS[0].name}`, "i"))).toBeInTheDocument();

      const input = screen.getByPlaceholderText(/Ask a question about the storm/i);
      const sendButton = screen.getByRole("button", { name: /Send/i });
      expect(sendButton).toBeDisabled();

      await user.type(input, "How much water should we store?");
      expect(sendButton).toBeEnabled();

      await user.click(sendButton);

      await waitFor(() => {
        expect(
          screen.getByText("Keep 3 days of clean drinking water and move to high ground early.")
        ).toBeInTheDocument();
      });

      expect(fetchMock).toHaveBeenCalledWith(
        "/api/gemini/disaster-chat",
        expect.objectContaining({
          method: "POST",
        })
      );
      expect(input).toHaveValue("");
    });

    it("handles quick prompt chips and falls back gracefully when fetch rejects", async () => {
      const user = userEvent.setup();
      vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network offline")));

      render(<DisasterChatModal {...baseProps} />);

      const quickChip = screen.getByRole("button", {
        name: /What should we pack in our storm safety bag/i,
      });
      await user.click(quickChip);

      await waitFor(() => {
        expect(screen.getByText(/stay inside a sturdy shelter away from large windows/i)).toBeInTheDocument();
      });
    });

    it("invokes onClose when the close button is clicked", async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();
      render(<DisasterChatModal {...baseProps} onClose={onClose} />);

      await user.click(screen.getByRole("button", { name: /Close storm safety guide/i }));
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("OfflineCoordinationPanel (Offline Checklist & VHF Radio)", () => {
    const createProps = () => ({
      tasks: INITIAL_OFFLINE_TASKS,
      onToggleTask: vi.fn(),
      onAddTask: vi.fn(),
      outboxMessages: INITIAL_OUTBOX_MESSAGES,
      onAddOutboxMessage: vi.fn(),
      onTransmitAllQueued: vi.fn(),
      isOfflineMode: true,
      cyclone: CYCLONE_SCENARIOS[0],
      surgeMetrics: INITIAL_SURGE_METRICS,
      rainfallMetrics: INITIAL_RAINFALL_METRICS,
      onExportIAP: vi.fn(),
    });

    it("renders Go-Bag checklist, toggles item packing status, and filters by category and unpacked state", async () => {
      const user = userEvent.setup();
      render(<OfflineCoordinationPanel {...createProps()} />);

      expect(screen.getByText("Go-Bag Packing Readiness")).toBeInTheDocument();
      const waterItem = screen.getByText("Water Purification Tablets or Filter");
      expect(waterItem).toBeInTheDocument();

      const initialTabButton = screen.getByRole("button", { name: /Go-Bag Checklist/i });
      const initialLabel = initialTabButton.textContent;

      await user.click(waterItem);
      expect(initialTabButton.textContent).not.toBe(initialLabel);

      await user.click(screen.getByRole("button", { name: /^Water$/i }));
      expect(screen.getByText("3-Day Drinking Water Rations")).toBeInTheDocument();
      expect(screen.queryByText("Manual Hand Can Opener")).not.toBeInTheDocument();

      const unpackedCheckbox = screen.getByLabelText(/Show Unpacked Only/i);
      await user.click(unpackedCheckbox);
      expect(screen.queryByText("3-Day Drinking Water Rations")).not.toBeInTheDocument();
    });

    it("switches to Safety Tasks tab, toggles an existing task, and submits a new task", async () => {
      const user = userEvent.setup();
      const props = createProps();
      render(<OfflineCoordinationPanel {...props} />);

      await user.click(screen.getByRole("button", { name: /Safety Tasks/i }));
      expect(screen.getByText("Cyclone Readiness Task Checklist")).toBeInTheDocument();

      const firstTask = INITIAL_OFFLINE_TASKS[0];
      await user.click(screen.getByText(firstTask.task));
      expect(props.onToggleTask).toHaveBeenCalledWith(firstTask.id);

      await user.click(screen.getByRole("button", { name: /Add Task/i }));
      const titleInput = screen.getByPlaceholderText(/Check backup flashlight batteries/i);
      await user.type(titleInput, "Verify satellite phone charging dock");
      await user.click(screen.getByRole("button", { name: /Save Task/i }));

      expect(props.onAddTask).toHaveBeenCalledTimes(1);
      expect(props.onAddTask).toHaveBeenCalledWith(
        expect.objectContaining({
          task: "Verify satellite phone charging dock",
        })
      );
    });

    it("switches to VHF Walkie-Talkie tab and broadcasts queued messages", async () => {
      const user = userEvent.setup();
      const props = createProps();
      render(<OfflineCoordinationPanel {...props} />);

      await user.click(screen.getByRole("button", { name: /VHF Walkie-Talkie/i }));
      expect(screen.getByText(/VHF Walkie-Talkie Emergency Dispatcher/i)).toBeInTheDocument();

      const broadcastBtn = screen.getByRole("button", { name: /Broadcast All/i });
      await user.click(broadcastBtn);

      await waitFor(
        () => {
          expect(props.onTransmitAllQueued).toHaveBeenCalledTimes(1);
        },
        { timeout: 2500 }
      );
    });
  });
});
