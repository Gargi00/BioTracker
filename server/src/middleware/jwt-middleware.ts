import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "../types/auth-types";

export interface AuthedRequest extends Request {
  user?: JwtPayload;
}

export function requireJwt(
  jwtSecret: string
): (req: AuthedRequest, res: Response, next: NextFunction) => void {
  return (req, res, next) => {
    const headerValue = req.header("authorization");
    const token = headerValue?.startsWith("Bearer ")
      ? headerValue.slice("Bearer ".length)
      : undefined;

    if (!token) {
      res.status(401).json({ message: "Missing Bearer token" });
      return;
    }

    try {
      const decoded = jwt.verify(token, jwtSecret) as JwtPayload;
      req.user = decoded;
      next();
    } catch {
      res.status(401).json({ message: "Invalid token" });
    }
  };
}

