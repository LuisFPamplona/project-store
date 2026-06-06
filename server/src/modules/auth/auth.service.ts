import { AppError } from "../../errors/AppError";
import { prisma } from "../../lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const getJwtSecret = () => {
  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET environment variable is not set");
  }
  return JWT_SECRET;
};

export const register = async (
  name: string,
  email: string,
  password: string,
) => {
  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    throw new AppError("User already exists", 400);
  }

  const SALT = bcrypt.genSaltSync(10);

  const hashedPassword = await bcrypt.hash(password, SALT);

  const data = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      cart: { create: {} },
    },
    select: { id: true, name: true, email: true },
  });

  if (!data) {
    throw new AppError("User creation failed", 400);
  }

  return data;
};

export const loginService = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      name: true,
      email: true,
      password: true,
      role: true,
      cart: { select: { id: true } },
    },
  });

  if (!user || user.cart === null) {
    throw new AppError("Invalid credentials", 401);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new AppError("Invalid credentials", 401);
  }

  const token = jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      cartId: user.cart.id,
    },
    getJwtSecret(),
    {
      expiresIn: "1h",
    },
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      cartId: user.cart.id,
    },
  };
};
