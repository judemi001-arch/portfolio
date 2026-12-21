import { mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { blobToken } from "@/lib/storage";

// Small JSON documents (settings, enquiries, analytics) live in Vercel Blob
// in production — the deployment filesystem is read-only — and mirror to
// data/ locally so development works without a token.
//
// Reads never take the local mirror when the blob read *failed* (as opposed
// to the document simply not existing): a transient error must surface to
// writers, otherwise a stale local copy would be written back over newer
// blob data. Use mutateDoc for read-modify-write so concurrent requests in
// this process are serialised per document.

const DIR = join(process.cwd(), "data");
const PREFIX = "portfolio-data/";

function localPath(doc: string): string {
  return join(DIR, doc);
}

/** Serialises work per document within this process (bounded by doc count). */
const locks = new Map<string, Promise<unknown>>();

async function withLock<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const previous = locks.get(key) ?? Promise.resolve();
  const run = previous.then(fn, fn);
  locks.set(
    key,
    run.then(
      () => undefined,
      () => undefined,
    ),
  );
  return run;
}

function localOrFallback<T>(doc: string, fallback: () => T): T {
  try {
    return JSON.parse(readFileSync(localPath(doc), "utf8")) as T;
  } catch {
    return fallback();
  }
}

/**
 * Strict read used by writers: blob errors propagate. A document that does
 * not exist in blob (fresh deploy) falls back to the local mirror, then to
 * the provided fallback.
 */
async function readDocRaw<T>(doc: string, fallback: () => T): Promise<T> {
  const token = blobToken();
  if (token) {
    const { get } = await import("@vercel/blob");
    const result = await get(PREFIX + doc, { token, access: "public", useCache: false });
    if (!result) return localOrFallback(doc, fallback);
    const text = await new Response(result.stream).text();
    return JSON.parse(text) as T;
  }
  return localOrFallback(doc, fallback);
}

/** Resilient read for rendering: falls back to the local mirror on blob errors. */
export async function readDoc<T>(doc: string, fallback: () => T): Promise<T> {
  try {
    return await readDocRaw(doc, fallback);
  } catch {
    return localOrFallback(doc, fallback);
  }
}

async function writeDocUnlocked(doc: string, value: unknown): Promise<void> {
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

export async function writeDoc(doc: string, value: unknown): Promise<void> {
  await withLock(doc, () => writeDocUnlocked(doc, value));
}

/**
 * Read-modify-write under a per-process lock. The read is strict: if the
 * blob store errors, this throws instead of writing a stale mirror back.
 */
export async function mutateDoc<T>(
  doc: string,
  fallback: () => T,
  mutate: (current: T) => T,
): Promise<T> {
  return withLock(doc, async () => {
    const current = await readDocRaw(doc, fallback);
    const next = mutate(current);
    await writeDocUnlocked(doc, next);
    return next;
  });
}

/** Last time a document changed — blob upload time, else local file mtime. */
export async function docUpdatedAt(doc: string): Promise<Date | null> {
  const token = blobToken();
  if (token) {
    try {
      const { list } = await import("@vercel/blob");
      const page = await list({ prefix: PREFIX + doc, token, limit: 1 });
      const hit = page.blobs.find((blob) => blob.pathname === PREFIX + doc);
      if (hit) return new Date(hit.uploadedAt);
    } catch {}
  }
  try {
    return statSync(localPath(doc)).mtime;
  } catch {
    return null;
  }
}
