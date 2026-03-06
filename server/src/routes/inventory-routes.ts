import { Router } from "express";
import {
  createInventoryController,
  getInventoryController
} from "../controllers/inventory-controller";

export function buildInventoryRouter(): Router {
  const router = Router();

  router.get("/", getInventoryController);
  router.post("/", createInventoryController);

  return router;
}

