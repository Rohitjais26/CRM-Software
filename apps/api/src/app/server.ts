import express from "express";
import cors from "cors";
import { env } from "../config/env.js";
import { healthRouter } from "../routes/health.routes.js";
import { notFoundMiddleware } from "../middlewares/notfound.middleware.js";
import { errorMiddleware } from "../middlewares/error.middleware.js";

export function createServer() {
  const app = express();

  // --- Global middlewares ---
  app.use(cors({ origin: true }));
  app.use(express.json()); // parses JSON body

  // --- Routes ---
  app.get("/", (req, res) => {
  res.json({ ok: true, message: "CRM API is running. Try /health" });
  });
  app.use("/health", healthRouter);

  // --- 404 + Error handling ---
  app.use(notFoundMiddleware);
  app.use(errorMiddleware);

  return app;
}

if (process.env.RUN_SERVER === "true") {
  const app = createServer();
  app.listen(env.PORT, () => {
    console.log(`✅ API running on http://localhost:${env.PORT}`);
  });
}
