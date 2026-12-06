import { mkdirSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const UPLOAD_DIR = join(process.cwd(), "public", "uploads");

export function blobToken(): string | undefined {
  return process.env.BLOB_READ_WRITE_TOKEN?.trim() || undefined;
}

/**
 * Media lives in Vercel Blob in production (the deployment filesystem is
 * read-only) and on local disk while developing. Returns the public URL,
 * or null when no storage is configured.
 */
export async function storeMedia(
  name: string,
  contentType: string,
  data: Buffer,
): Promise<string | null> {
  const token = blobToken();
  if (token) {
    const { put } = await import("@vercel/blob");
    const blob = await put(name, data, {
      access: "public",
      token,
      contentType,
      addRandomSuffix: false,
    });
    return blob.url;
  }
  if (process.env.NODE_ENV === "development") {
    mkdirSync(UPLOAD_DIR, { recursive: true });
    writeFileSync(join(UPLOAD_DIR, name), data);
    return `/uploads/${name}`;
  }
  return null;
}

export async function removeMedia(url: string): Promise<void> {
  if (!url) return;
  const token = blobToken();
  if (token && url.includes("vercel-storage.com")) {
    try {
      const { del } = await import("@vercel/blob");
      await del(url);
    } catch {}
    return;
  }
  if (url.startsWith("/uploads/")) {
    try {
      unlinkSync(join(UPLOAD_DIR, url.replace("/uploads/", "")));
    } catch {}
  }
}