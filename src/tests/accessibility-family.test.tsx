// @vitest-environment jsdom
import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import {
  CYCLONE_SCENARIOS,
  INITIAL_INFRASTRUCTURE,
  INITIAL_OFFLINE_TASKS,
  INITIAL_OUTBOX_MESSAGES,
  INITIAL_RAINFALL_METRICS,
  INITIAL_SURGE_METRICS,
} from "../data/cycloneScenarios";
import { LanguageProvider } from "../context/LanguageContext";
import { useLanguage } from "../context/useLanguage";
import { FamilySafetyHub } from "../components/family/FamilySafetyHub";
import { DisasterChatModal } from "../components/DisasterChatModal";
import { OfflineCoordinationPanel } from "../components/OfflineCoordinationPanel";
import { SurgeModelPanel } from "../components/SurgeModelPanel";
import { LegalInfoModals } from "../components/modals/LegalInfoModals";
import { AccessibleModal } from "../components/common/AccessibleModal";

async function runAxeAudit(container: HTMLElement) {
  return axe.run(container, {
    rules: {
      // jsdom does not compute layout/canvas color contrast accurately; contrast is verified in CSS palette
      "color-contrast": { enabled: false },
    },
  });
}

function LanguageHarness() {
  const { lang, toggleLang, t } = useLanguage();
  return (
    <div>
      <span data-testid="current-lang">{lang}</span>
      <h1>{t.familyHeroTitle}</h1>
      <button type="button" onClick={toggleLang}>
        {t.languageSwitchLabel}
      </button>
    </div>
  );
}

describe("Accessibility (WCAG 2.2 AA), Bilingual i18n & Family Safety Mode", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = "en";
  });

  describe("axe-core Automated Audits (Zero Violations)", () => {
    it("FamilySafetyHub passes axe-core with zero violations", async () => {
      const { container } = render(
        <LanguageProvider>
          <main>
            <FamilySafetyHub
              cyclone={CYCLONE_SCENARIOS[0]}
              surgeMetrics={INITIAL_SURGE_METRICS}
              rainfallMetrics={INITIAL_RAINFALL_METRICS}
              infrastructure={INITIAL_INFRASTRUCTURE}
              offlineTasks={INITIAL_OFFLINE_TASKS}
              isAnalyzing={false}
              onSelectTab={vi.fn()}
              onRunSafetyCheck={vi.fn()}
              onOpenChat={vi.fn()}
              onEnterForecasterMode={vi.fn()}
            />
          </main>
        </LanguageProvider>
      );

      const results = await runAxeAudit(container);
      expect(results.violations).toEqual([]);
    });

    it("DisasterChatModal passes axe-core with zero violations", async () => {
      const { container } = render(
        <DisasterChatModal
          isOpen={true}
          onClose={vi.fn()}
          cyclone={CYCLONE_SCENARIOS[0]}
          surgeMetrics={INITIAL_SURGE_METRICS}
          rainfallMetrics={INITIAL_RAINFALL_METRICS}
        />
      );

      const results = await runAxeAudit(container);
      expect(results.violations).toEqual([]);
    });

    it("OfflineCoordinationPanel passes axe-core with zero violations", async () => {
      const { container } = render(
        <main>
          <OfflineCoordinationPanel
            tasks={INITIAL_OFFLINE_TASKS}
            onToggleTask={vi.fn()}
            onAddTask={vi.fn()}
            outboxMessages={INITIAL_OUTBOX_MESSAGES}
            onAddOutboxMessage={vi.fn()}
            onTransmitAllQueued={vi.fn()}
            isOfflineMode={false}
            cyclone={CYCLONE_SCENARIOS[0]}
            surgeMetrics={INITIAL_SURGE_METRICS}
            rainfallMetrics={INITIAL_RAINFALL_METRICS}
            onExportIAP={vi.fn()}
          />
        </main>
      );

      const results = await runAxeAudit(container);
      expect(results.violations).toEqual([]);
    });

    it("SurgeModelPanel passes axe-core with zero violations", async () => {
      const { container } = render(
        <main>
          <SurgeModelPanel
            cyclone={CYCLONE_SCENARIOS[0]}
            surgeMetrics={INITIAL_SURGE_METRICS}
            onUpdateSurgeParams={vi.fn()}
          />
        </main>
      );

      const results = await runAxeAudit(container);
      expect(results.violations).toEqual([]);
    });

    it("LegalInfoModals passes axe-core with zero violations", async () => {
      const { container } = render(
        <LegalInfoModals
          showTosModal={true}
          showPrivacyModal={false}
          onCloseTos={vi.fn()}
          onClosePrivacy={vi.fn()}
        />
      );

      const results = await runAxeAudit(container);
      expect(results.violations).toEqual([]);
    });
  });

  describe("AccessibleModal Keyboard & Focus Trap", () => {
    it("renders role=dialog with aria-modal, closes on Escape, and traps Tab cycling", async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();

      render(
        <AccessibleModal isOpen={true} onClose={onClose} labelledBy="test-dialog-heading">
          <h2 id="test-dialog-heading">Emergency Alert Dialog</h2>
          <button type="button">First Action</button>
          <button type="button">Last Action</button>
        </AccessibleModal>
      );

      const dialog = screen.getByRole("dialog", { name: "Emergency Alert Dialog" });
      expect(dialog).toHaveAttribute("aria-modal", "true");

      // First focusable element receives focus on open
      expect(screen.getByRole("button", { name: "First Action" })).toHaveFocus();

      // Tab cycles to last, then wraps back to first
      await user.tab();
      expect(screen.getByRole("button", { name: "Last Action" })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole("button", { name: "First Action" })).toHaveFocus();

      // Escape closes modal
      await user.keyboard("{Escape}");
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("Bilingual English / Hindi Switcher & Official Helplines", () => {
    it("toggles between English and Hindi and updates document.documentElement.lang", async () => {
      const user = userEvent.setup();
      render(
        <LanguageProvider>
          <LanguageHarness />
        </LanguageProvider>
      );

      expect(screen.getByTestId("current-lang")).toHaveTextContent("en");
      expect(document.documentElement.lang).toBe("en");
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        /Stay Safe Together/i
      );

      await user.click(screen.getByRole("button", { name: "हिंदी" }));
      expect(screen.getByTestId("current-lang")).toHaveTextContent("hi");
      expect(document.documentElement.lang).toBe("hi");
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/सुरक्षित रहें/);
    });

    it("displays official India emergency helplines (112, 1078) and demo disclaimers on FamilySafetyHub", () => {
      render(
        <LanguageProvider>
          <FamilySafetyHub
            cyclone={CYCLONE_SCENARIOS[0]}
            surgeMetrics={INITIAL_SURGE_METRICS}
            rainfallMetrics={INITIAL_RAINFALL_METRICS}
            infrastructure={INITIAL_INFRASTRUCTURE}
            offlineTasks={INITIAL_OFFLINE_TASKS}
            isAnalyzing={false}
            onSelectTab={vi.fn()}
            onRunSafetyCheck={vi.fn()}
            onOpenChat={vi.fn()}
            onEnterForecasterMode={vi.fn()}
          />
        </LanguageProvider>
      );

      expect(screen.getByText(/National Emergency: 112/i)).toBeInTheDocument();
      expect(screen.getByText(/NDMA Disaster Helpline: 1078/i)).toBeInTheDocument();
      expect(screen.getAllByText(/DEMO SIMULATION DATA/i).length).toBeGreaterThan(0);
      expect(screen.getByText(/follow official IMD\/NDMA/i)).toBeInTheDocument();
    });
  });
});
