import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "nhi_admin_session";

function getAdminSecret() {
  return process.env.ADMIN_SECRET || "novahighinteriors-noida-cms-secret-key";
}

export function getAdminEmail() {
  return (process.env.ADMIN_EMAIL || "novahighinteriors@gmail.com")
    .trim()
    .toLowerCase();
}

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "novahigh2026";
}

export async function verifyAdminCredentials(email, password) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (!normalizedEmail || normalizedEmail !== getAdminEmail()) {
    return false;
  }
  return String(password || "") === getAdminPassword();
}

export function createSessionToken(email) {
  const payload = `${String(email).trim().toLowerCase()}|${Date.now()}`;
  const encoded = Buffer.from(payload, "utf-8").toString("base64url");
  const hmac = crypto
    .createHmac("sha256", getAdminSecret())
    .update(encoded)
    .digest("hex");
  return `${encoded}.${hmac}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, signature] = parts;
  const expected = crypto
    .createHmac("sha256", getAdminSecret())
    .update(encoded)
    .digest("hex");

  const sigBuf = Buffer.from(signature, "utf-8");
  const expBuf = Buffer.from(expected, "utf-8");
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const decoded = Buffer.from(encoded, "base64url").toString("utf-8");
    const [email, issuedAtStr] = decoded.split("|");
    if (!email || email !== getAdminEmail()) return null;

    const ageMs = Date.now() - Number(issuedAtStr);
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    if (!Number.isFinite(ageMs) || ageMs < 0 || ageMs >= sevenDaysMs) {
      return null;
    }
    return email;
  } catch {
    return null;
  }
}

export async function getAuthenticatedEmail() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function isAuthenticated() {
  const email = await getAuthenticatedEmail();
  return Boolean(email);
}
