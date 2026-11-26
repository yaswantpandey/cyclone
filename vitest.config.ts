import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "node",
    include: ["src/tests/**/*.test.{ts,tsx}"],
    exclude: ["node_modules", "dist", "e2e"],
    setupFiles: ["./src/tests/setup.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary", "lcov"],
      include: ["src/server/**/*.ts", "src/utils/**/*.ts"],
      exclude: ["**/*.d.ts", "src/tests/**", "src/server/index.ts"],
      thresholds: {
        "src/server/**": {
          lines: 80,
          functions: 80,
          branches: 80,
          statements: 80,
        },
      },
    },
  },
});
