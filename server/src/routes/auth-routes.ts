import { Router } from "express";
import { loginController } from "../controllers/auth-controller";

export function buildAuthRouter(params: {
  jwtSecret: string;
  username: string;
  password: string;
}): Router {
  const router = Router();

  router.post("/login", loginController(params));

  return router;
}

