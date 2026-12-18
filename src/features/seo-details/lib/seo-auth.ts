import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";

export const SEO_SESSION_COOKIE = "allcompo_seo_session";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

function getConfiguredCredentials() {
  const email = process.env.SEO_DASHBOARD_EMAIL?.trim() ?? "";
  const password = process.env.SEO_DASHBOARD_PASSWORD ?? "";
  const secret =
    process.env.SEO_DASHBOARD_SECRET?.trim() ||
    crypto
      .createHash("sha256")
      .update(`${email}:${password}:allcompo-seo-lock`)
      .digest("hex");

  return { email, password, secret };
}

export function isSeoAuthConfigured(): boolean {
  const { email, password } = getConfiguredCredentials();
  return Boolean(email && password);
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifySeoCredentials(emailInput: string, passwordInput: string): boolean {
  const { email, password } = getConfiguredCredentials();
  if (!email || !password) return false;
  return (
    safeEqual(emailInput.trim().toLowerCase(), email.toLowerCase()) &&
    safeEqual(passwordInput, password)
  );
}

export function createSeoSessionToken(emailInput: string): string {
  const { secret } = getConfiguredCredentials();
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = Buffer.from(`${emailInput.trim().toLowerCase()}|${expiresAt}`).toString(
    "base64url"
  );
  const signature = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");
  return `${payload}.${signature}`;
}

export function verifySeoSessionToken(token: string | undefined): boolean {
  if (!token || !isSeoAuthConfigured()) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, signature] = parts;
  if (!payload || !signature) return false;

  const { email, secret } = getConfiguredCredentials();
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  if (!safeEqual(signature, expectedSig)) return false;

  try {
    const decoded = Buffer.from(payload, "base64url").toString("utf8");
    const [tokenEmail, expiresStr] = decoded.split("|");
    const expiresAt = Number(expiresStr);
    if (!tokenEmail || !Number.isFinite(expiresAt) || Date.now() > expiresAt) {
      return false;
    }
    return safeEqual(tokenEmail.toLowerCase(), email.toLowerCase());
  } catch {
    return false;
  }
}

export async function isSeoAuthenticated(): Promise<boolean> {
  await connection();
  const cookieStore = await cookies();
  const token = cookieStore.get(SEO_SESSION_COOKIE)?.value;
  return verifySeoSessionToken(token);
}
