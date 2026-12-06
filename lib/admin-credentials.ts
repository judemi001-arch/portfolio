import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Overrides ADMIN_PASSWORD once the owner changes it from the console.
// Delete this file on the server to fall back to the env password.
const FILE = join(process.cwd(), "data", "admin-credentials.json");

type Stored = { salt: string; hash: string; updatedAt: string };

function stored(): Stored | null {
  try {
    return JSON.parse(readFileSync(FILE, "utf8")) as Stored;
  } catch {
    return null;
  }
}

export function verifyPassword(password: string): boolean {
  const record = stored();
  if (record) {
    const given = scryptSync(password, record.salt, 64);
    const want = Buffer.from(record.hash, "hex");
    return given.length === want.length && timingSafeEqual(given, want);
  }
  const env = process.env.ADMIN_PASSWORD;
  if (!env) return false;
  const a = Buffer.from(password);
  const b = Buffer.from(env);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function setPassword(password: string): void {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  mkdirSync(dirname(FILE), { recursive: true });
  writeFileSync(FILE, `${JSON.stringify({ salt, hash, updatedAt: new Date().toISOString() }, null, 2)}\n`);
}

export function hasStoredPassword(): boolean {
  return existsSync(FILE);
}

/**
 * The session cookie is derived from the stored scrypt hash (or the env
 * password), never from the plaintext password itself, so a leaked cookie
 * cannot be brute-forced back to the password.
 */
export function expectedToken(): string | null {
  const record = stored();
  if (record) {
    return createHash("sha256").update(`khalifa:${record.hash}`).digest("hex");
  }
  const env = process.env.ADMIN_PASSWORD;
  return env ? createHash("sha256").update(`khalifa:${env}`).digest("hex") : null;
}