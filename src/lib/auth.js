import crypto from "crypto";
import { cookies } from "next/headers";
import { getMongoDb, hasMongoUri } from "@/lib/mongodb";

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

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(String(password), salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function verifyPasswordHash(password, storedHash) {
  if (!storedHash || !storedHash.includes(":")) return false;
  const [salt, keyHex] = storedHash.split(":");
  const derived = crypto.scryptSync(String(password), salt, 64);
  const storedBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

async function getStoredAdminAccount() {
  if (globalThis.__NHI_ADMIN_ACCOUNT__) {
    return globalThis.__NHI_ADMIN_ACCOUNT__;
  }
  if (!hasMongoUri()) return null;
  try {
    const db = await getMongoDb();
    const doc = await db
      .collection("site_settings")
      .findOne({ _id: "admin_account" });
    if (doc) {
      globalThis.__NHI_ADMIN_ACCOUNT__ = doc;
    }
    return doc;
  } catch {
    return null;
  }
}

export async function verifyAdminCredentials(email, password) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (!normalizedEmail || normalizedEmail !== getAdminEmail()) {
    return false;
  }

  const stored = await getStoredAdminAccount();
  if (stored?.passwordHash) {
    return verifyPasswordHash(password, stored.passwordHash);
  }

  return String(password || "") === getAdminPassword();
}

export async function updateSingleAdminPassword(currentPassword, newPassword) {
  const email = getAdminEmail();
  const validCurrent = await verifyAdminCredentials(email, currentPassword);
  if (!validCurrent) {
    throw new Error("Current password is incorrect.");
  }

  if (!newPassword || String(newPassword).length < 6) {
    throw new Error("New password must be at least 6 characters.");
  }

  const nextAccount = {
    _id: "admin_account",
    email,
    passwordHash: hashPassword(newPassword),
    updatedAt: new Date().toISOString(),
  };

  globalThis.__NHI_ADMIN_ACCOUNT__ = nextAccount;

  if (hasMongoUri()) {
    const db = await getMongoDb();
    await db
      .collection("site_settings")
      .updateOne(
        { _id: "admin_account" },
        { $set: nextAccount },
        { upsert: true }
      );
  }

  return { email, updatedAt: nextAccount.updatedAt };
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
