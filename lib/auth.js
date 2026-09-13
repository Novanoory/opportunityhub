import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const COOKIE_NAME = "opportunityhub_token";

function getJwtSecret() {
  if (!process.env.JWT_SECRET) throw new Error("Please add JWT_SECRET to your .env.local file.");
  return process.env.JWT_SECRET;
}

export function createToken(user) {
  return jwt.sign({ userId: user._id.toString(), role: user.role }, getJwtSecret(), { expiresIn: "7d" });
}

export function getCookieOptions() {
  return { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 };
}

export function getPublicUser(user) {
  return { id: user._id.toString(), name: user.name, email: user.email, role: user.role, createdAt: user.createdAt };
}

export async function getCurrentUser() {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    return jwt.verify(token, getJwtSecret());
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") return null;
  return user;
}

export { COOKIE_NAME };
