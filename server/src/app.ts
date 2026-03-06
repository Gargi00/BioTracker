import express from "express";
import cors from "cors";
import { buildInventoryRouter } from "./routes/inventory-routes";

export function buildApp(): express.Express {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use("/api/inventory", buildInventoryRouter());

  return app;
}

