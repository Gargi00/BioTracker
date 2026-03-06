import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { LoginRequestBody } from "../types/auth-types";

export function loginController(params: {
  jwtSecret: string;
  username: string;
  password: string;
}): (req: Request<unknown, unknown, LoginRequestBody>, res: Response) => void {
  return (req, res) => {
    const { username, password } = req.body;

    if (username !== params.username || password !== params.password) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }

    const token = jwt.sign(
      { sub: "staff", username },
      params.jwtSecret,
      { expiresIn: "2h" }
    );

    res.json({ token });
  };
}

