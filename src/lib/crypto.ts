import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { getSessionSecret } from "./env";

const BCRYPT_COST = 12;

export async function hashPassword(plainPassword: string): Promise<string> {
  return bcrypt.hash(plainPassword, BCRYPT_COST);
}

export async function verifyPassword(plainPassword: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plainPassword, hash);
}

export function generateRandomToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

export function hashSessionToken(rawToken: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(`session:${rawToken}`)
    .digest("hex");
}

export function generateOtpCode(): string {
  return crypto.randomInt(0, 1_000_000).toString().padStart(6, "0");
}

export function hashOtpCode(code: string, email: string, purpose: string): string {
  const normalizedEmail = email.trim().toLowerCase();
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(`otp:${purpose}:${normalizedEmail}:${code}`)
    .digest("hex");
}

export function verifyOtpHash(code: string, email: string, purpose: string, expectedHash: string): boolean {
  const candidate = hashOtpCode(code, email, purpose);
  const a = Buffer.from(candidate, "hex");
  const b = Buffer.from(expectedHash, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
