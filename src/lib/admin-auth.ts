import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "wedding_admin_session";

const DEFAULT_USERNAME = process.env.ADMIN_USERNAME || "admin@wedding.pk";
const DEFAULT_PASSWORD = process.env.ADMIN_PASSWORD || "ZoyaAarish@2027";
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || "luxury-urdu-wedding-secret-2027";

function signToken(username: string, expiresAt: number): string {
  const payload = `${username}:${expiresAt}`;
  const sig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("hex");
  return Buffer.from(`${payload}:${sig}`).toString("base64url");
}

function verifyToken(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf-8");
    const parts = decoded.split(":");
    if (parts.length !== 3) return false;
    const [username, expiresStr, sig] = parts;
    const expiresAt = Number(expiresStr);
    if (!username || Number.isNaN(expiresAt) || Date.now() > expiresAt) {
      return false;
    }
    const expectedSig = crypto
      .createHmac("sha256", SESSION_SECRET)
      .update(`${username}:${expiresStr}`)
      .digest("hex");
    return crypto.timingSafeEqual(
      Buffer.from(sig, "utf-8"),
      Buffer.from(expectedSig, "utf-8")
    );
  } catch {
    return false;
  }
}

export function validateAdminCredentials(
  username: string,
  password: string
): boolean {
  return (
    username.trim().toLowerCase() === DEFAULT_USERNAME.toLowerCase() &&
    password === DEFAULT_PASSWORD
  );
}

export function createAdminSessionCookieValue(username: string): {
  value: string;
  maxAgeSeconds: number;
} {
  const maxAgeSeconds = 60 * 60 * 12; // 12 hours
  const expiresAt = Date.now() + maxAgeSeconds * 1000;
  return {
    value: signToken(username.trim().toLowerCase(), expiresAt),
    maxAgeSeconds,
  };
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyToken(token);
}
