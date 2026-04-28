import { Request, Response } from "express";
import { getCurrentUser, loginUser, registerUser } from "../services/auth.service.js";

export async function register(req: Request, res: Response) {
  const { name, email, password } = req.body;
  const result = await registerUser(name, email, password);
  return res.status(201).json(result);
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const result = await loginUser(email, password);
  return res.json(result);
}

export async function me(req: Request, res: Response) {
  const user = await getCurrentUser(req.userId!);
  return res.json({ user });
}
