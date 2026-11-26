import { startServer } from "./src/server/index";

startServer().catch((err) => {
  console.error("[CycloneWatch] Fatal startup error:", err);
  process.exit(1);
});
