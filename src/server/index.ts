import "dotenv/config";
import express from "express";
import path from "path";
import { createApp } from "./app";
import { loadServerConfig } from "./config";

const PROJECT_ROOT = process.cwd();

export async function startServer(): Promise<void> {
  // Validates GEMINI_MODEL and env configuration loudly at startup
  const config = loadServerConfig();
  const { app } = createApp({ config });

  if (config.nodeEnv !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(PROJECT_ROOT, "dist");
    app.use(
      "/assets",
      express.static(path.join(distPath, "assets"), {
        immutable: true,
        maxAge: "1y",
      })
    );
    app.use(
      express.static(distPath, {
        maxAge: "1h",
        setHeaders(res, filePath) {
          if (filePath.endsWith(".html")) {
            res.setHeader("Cache-Control", "no-cache");
          }
        },
      })
    );
    app.get("*", (_req, res) => {
      res.setHeader("Cache-Control", "no-cache");
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(config.port, "0.0.0.0", () => {
    console.log(
      `[CycloneWatch] Server running on http://localhost:${config.port} (model: ${config.geminiModel})`
    );
  });
}

const isDirectExecution =
  typeof process.argv[1] === "string" && process.argv[1].endsWith("src/server/index.ts");

if (isDirectExecution) {
  startServer().catch((err) => {
    console.error("[CycloneWatch] Fatal startup error:", err);
    process.exit(1);
  });
}
