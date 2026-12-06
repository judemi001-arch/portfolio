import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { readDoc, writeDoc } from "@/lib/json-doc";

// Overrides ADMIN_PASSWORD once the owner changes it from the console.
// Stored in the blob JSON store so it survives serverless deploys; delete
// the document to fall back to the env password.
const DOC = "admin-credentials.json";

type Stored = { salt: string; hash: string; updatedAt: string };

async function stored(): Promise<Stored | null> {
 const record = await readDoc<unknown>(DOC, () => null);
 if (!record || typeof record !== "object") return null;
 const { salt, hash, updatedAt } = record as Record<string, unknown>;
 if (typeof salt !== "string" || typeof hash !== "string") return null;
 return { salt, hash, updatedAt: typeof updatedAt === "string" ? updatedAt : "" };
}

export async function verifyPassword(password: string): Promise<boolean> {
 const record = await stored();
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

export async function setPassword(password: string): Promise<void> {
 const salt = randomBytes(16).toString("hex");
 const hash = scryptSync(password, salt, 64).toString("hex");
 await writeDoc(DOC, { salt, hash, updatedAt: new Date().toISOString() });
}

export async function hasStoredPassword(): Promise<boolean> {
 return (await stored()) !== null;
}

/**
 * The session cookie is derived from the stored scrypt hash (or the env
 * password), never from the plaintext password itself, so a leaked cookie
 * cannot be brute-forced back to the password.
 */
export async function expectedToken(): Promise<string | null> {
 const record = await stored();
 if (record) {
 return createHash("sha256").update(`khalifa:${record.hash}`).digest("hex");
 }
 const env = process.env.ADMIN_PASSWORD;
 return env ? createHash("sha256").update(`khalifa:${env}`).digest("hex") : null;
}