import { Request, Response } from "express";
import { loginService, register } from "./auth.service";
import { setAuthCookie } from "../../helpers/auth-cookie";
import { success } from "zod";

export const createUser = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  const user = await register(name, email, password);

  return res.status(201).json({
    success: true,
    data: user,
    message: "User created successfully",
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const { token, user } = await loginService(email, password);

  setAuthCookie(res, token);

  res.status(200).json({
    success: true,
    data: {
      user,
    },
    message: "Login successful",
  });
};

export const logout = async (req: Request, res: Response) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });

  return res.status(200).json({
    success: true,
    data: null,
    message: "Logout successful",
  });
};

export const authMe = async (req: Request, res: Response) => {
  const user = (req as any).user;

  return res.status(200).json({
    success: true,
    data: user,
    message: "User retrieved",
  });
};
