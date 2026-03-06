import { Router } from "express";
import {
  createInventoryController,
  getInventoryController
} from "../controllers/inventory-controller";
import { requireJwt } from "../middleware/jwt-middleware";

export function buildInventoryRouter(params: { jwtSecret: string }): Router {
  const router = Router();

  router.get("/", getInventoryController);
  router.post("/", requireJwt(params.jwtSecret), createInventoryController);

  return router;
}

