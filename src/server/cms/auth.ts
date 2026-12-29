import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { sessionSecret } from "./config";

const SESSION_TTL_MS = 1000 * 60 * 60 * 12;

export function hashPassword(password: string): string {
  const salt = randomBytes(16);
  const derived = scryptSync(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${derived.toString("hex")}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [scheme, saltHex, hashHex] = stored.split("$");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = scryptSync(password, Buffer.from(saltHex, "hex"), expected.length);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

type SessionPayload = { uid: number; ver: number; exp: number };

function sign(payload: string): string {
  return createHmac("sha256", sessionSecret()).update(payload).digest("base64url");
}

export function createSessionToken(userId: number, sessionVersion: number): string {
  const payload = Buffer.from(
    JSON.stringify({
      uid: userId,
      ver: sessionVersion,
      exp: Date.now() + SESSION_TTL_MS,
    } satisfies SessionPayload),
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readSessionToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = sign(payload);
  if (
    signature.length !== expected.length ||
    !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
  ) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as SessionPayload;
    if (typeof parsed.uid !== "number" || typeof parsed.ver !== "number" || parsed.exp < Date.now())
      return null;
    return parsed;
  } catch {
    return null;
  }
}

export function createApiToken(): string {
  return `vtek_${randomBytes(24).toString("base64url")}`;
}

export function hashApiToken(token: string): string {
  return createHmac("sha256", sessionSecret()).update(token).digest("hex");
}
