import { test, expect } from "@playwright/test";

test.describe("CycloneWatch Smoke Test", () => {
  test("loads Family Safety home, toggles Hindi/English, enters Forecaster Mode, and uses accessible chat modal", async ({
    page,
  }) => {
    await page.goto("/");

    // Verify Family Safety default landing experience
    await expect(page.getByText("CycloneWatch").first()).toBeVisible();
    await expect(page.getByText(/Stay Safe Together: Your 3-Step Storm Plan/i)).toBeVisible();
    await expect(page.getByText(/National Emergency: 112/i)).toBeVisible();

    // Toggle Hindi language and back to English
    await page.getByRole("button", { name: /Switch language to Hindi/i }).click();
    await expect(page.getByText(/सुरक्षित रहें/)).toBeVisible();
    await page.getByRole("button", { name: /Switch language to English/i }).click();

    // Switch to Emergency Kit (Offline Coordination) tab
    await page.getByRole("button", { name: /Emergency Kit/i }).first().click();
    await expect(page.getByText(/Go-Bag Packing Readiness/i)).toBeVisible();

    // Enter Forecaster Mode and open MoES / NCMRWF AI Bust Detect tab
    await page.getByRole("button", { name: /Forecaster Mode/i }).first().click();
    await page.getByRole("button", { name: /AI Bust Detect/i }).first().click();
    await expect(page.getByText(/AI-Based Forecast Bust Detection/i).first()).toBeVisible();

    // Open Friendly Storm Safety Guide modal and close with Escape
    await page.getByRole("button", { name: /Ask Guide/i }).first().click();
    await expect(page.getByRole("dialog", { name: /Friendly Storm Safety Guide/i })).toBeVisible();

    const chatInput = page.getByPlaceholder(/Ask a question about the storm/i);
    await chatInput.fill("What should we pack in our storm safety bag?");
    await expect(chatInput).toHaveValue("What should we pack in our storm safety bag?");

    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: /Friendly Storm Safety Guide/i })).toBeHidden();
  });
});
