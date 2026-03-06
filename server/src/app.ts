import express from "express";
import cors from "cors";
import { buildAuthRouter } from "./routes/auth-routes";
import { buildInventoryRouter } from "./routes/inventory-routes";

export function buildApp(params: {
  jwtSecret: string;
  authUsername: string;
  authPassword: string;
}): express.Express {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use(
    "/api/auth",
    buildAuthRouter({
      jwtSecret: params.jwtSecret,
      username: params.authUsername,
      password: params.authPassword
    })
  );

  app.use(
    "/api/inventory",
    buildInventoryRouter({ jwtSecret: params.jwtSecret })
  );

  return app;
}

