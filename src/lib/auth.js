import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "nhi_admin_session";

function getAdminSecret() {
  return process.env.ADMIN_SECRET || "novahighinteriors-noida-cms-secret-key";
}

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "novahigh2026";
}

export function createSessionToken() {
  const issuedAt = Date.now().toString();
  const hmac = crypto
    .createHmac("sha256", getAdminSecret())
    .update(issuedAt)
    .digest("hex");
  return `${issuedAt}.${hmac}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [issuedAt, signature] = parts;
  const expected = crypto
    .createHmac("sha256", getAdminSecret())
    .update(issuedAt)
    .digest("hex");

  const sigBuf = Buffer.from(signature, "utf-8");
  const expBuf = Buffer.from(expected, "utf-8");
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;

  const ageMs = Date.now() - Number(issuedAt);
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  return Number.isFinite(ageMs) && ageMs >= 0 && ageMs < sevenDaysMs;
}

export async function isAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
