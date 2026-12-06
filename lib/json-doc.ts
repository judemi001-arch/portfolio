import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { blobToken } from "@/lib/storage";

// Small JSON documents (settings, enquiries, analytics) live in Vercel Blob
// in production — the deployment filesystem is read-only — and mirror to
// data/ locally so development works without a token.

const DIR = join(process.cwd(), "data");
const PREFIX = "portfolio-data/";

function localPath(doc: string): string {
  return join(DIR, doc);
}

export async function readDoc<T>(doc: string, fallback: () => T): Promise<T> {
  const token = blobToken();
  if (token) {
    try {
      const { get } = await import("@vercel/blob");
      const result = await get(PREFIX + doc, { token, access: "public", useCache: false });
      if (result) {
        const text = await new Response(result.stream).text();
        return JSON.parse(text) as T;
      }
    } catch {}
  }
  try {
    return JSON.parse(readFileSync(localPath(doc), "utf8")) as T;
  } catch {
    return fallback();
  }
}

export async function writeDoc(doc: string, value: unknown): Promise<void> {
  const body = `${JSON.stringify(value, null, 2)}\n`;
  const token = blobToken();
  if (token) {
    const { put } = await import("@vercel/blob");
    await put(PREFIX + doc, body, {
      access: "public",
      token,
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });
  }
  try {
    mkdirSync(DIR, { recursive: true });
    const tmp = `${localPath(doc)}.tmp`;
    writeFileSync(tmp, body);
    renameSync(tmp, localPath(doc));
  } catch {}
}