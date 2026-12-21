import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
} from "node:fs";
import { unlinkSync } from "node:fs";
import { join } from "node:path";
import { getSettings } from "@/lib/settings";
import { readDoc } from "@/lib/json-doc";
import { blobToken } from "@/lib/storage";

const ROOT = process.cwd();
const DATA = join(ROOT, "data");
const UPLOADS = join(ROOT, "public", "uploads");
const BACKUPS = join(ROOT, "backups");
const KEEP = 5;

// Everything a restore would need. The password override is included so a
// restored console still accepts the owner's current password.
const BACKUP_DOCS = [
  "site.json",
  "enquiries.json",
  "testimonials.json",
  "analytics.json",
  "mail-log.json",
  "admin-credentials.json",
] as const;

const BLOB_BACKUP_PREFIX = "portfolio-data/backups/";
const BLOB_DOCS_PREFIX = "portfolio-data/";

export type Backup = { name: string; createdAt: string; bytes: number };

function stamp() {
  return new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
}

function size(dir: string): number {
  let total = 0;
  try {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      try {
        total += entry.isDirectory() ? size(path) : statSync(path).size;
      } catch {}
    }
  } catch {}
  return total;
}

/**
 * Size of the site records (JSON documents). In production the documents
 * live in the blob store under `portfolio-data/`, minus the backups —
 * those are reported separately in the console.
 */
export async function dataSize(): Promise<number> {
  const token = blobToken();
  if (token) {
    try {
      const { list } = await import("@vercel/blob");
      let total = 0;
      let cursor: string | undefined;
      do {
        const page = await list({
          prefix: BLOB_DOCS_PREFIX,
          token,
          limit: 100,
          cursor,
        });
        for (const blob of page.blobs) {
          if (blob.pathname.startsWith(BLOB_BACKUP_PREFIX)) continue;
          total += blob.size;
        }
        cursor = page.hasMore ? page.cursor : undefined;
      } while (cursor);
      return total;
    } catch {}
  }
  return size(DATA);
}

export async function listBackups(): Promise<Backup[]> {
  const token = blobToken();
  if (token) {
    try {
      const { list } = await import("@vercel/blob");
      const found: Backup[] = [];
      let cursor: string | undefined;
      do {
        const page = await list({
          prefix: BLOB_BACKUP_PREFIX,
          token,
          limit: 100,
          cursor,
        });
        for (const blob of page.blobs) {
          found.push({
            name: blob.pathname.slice(BLOB_BACKUP_PREFIX.length).replace(/\.json$/, ""),
            createdAt: blob.uploadedAt.toISOString(),
            bytes: blob.size,
          });
        }
        cursor = page.hasMore ? page.cursor : undefined;
      } while (cursor);
      return found.sort((a, b) => b.name.localeCompare(a.name)).slice(0, KEEP);
    } catch {
      return [];
    }
  }
  try {
    return readdirSync(BACKUPS, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => ({
        name: entry.name,
        createdAt: entry.name,
        bytes: size(join(BACKUPS, entry.name)),
      }))
      .sort((a, b) => b.name.localeCompare(a.name));
  } catch {
    return [];
  }
}

export async function lastBackupAt(): Promise<string | null> {
  return (await listBackups())[0]?.name ?? null;
}

/**
 * Snapshots every JSON document. In production the snapshot itself goes to
 * blob storage (the deployment filesystem is read-only and ephemeral, so a
 * local copy would vanish with the instance); locally it copies data/ and
 * public/uploads as before.
 */
export async function createBackup(): Promise<Backup | null> {
  const token = blobToken();
  if (token) {
    try {
      const docs: Record<string, unknown> = {};
      for (const doc of BACKUP_DOCS) {
        docs[doc] = await readDoc(doc, () => null);
      }
      const body = JSON.stringify(
        { createdAt: new Date().toISOString(), docs },
        null,
        2,
      );
      const name = stamp();
      const { put } = await import("@vercel/blob");
      await put(`${BLOB_BACKUP_PREFIX}${name}.json`, body, {
        access: "public",
        token,
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json",
      });
      return { name, createdAt: name, bytes: Buffer.byteLength(body) };
    } catch {
      return null;
    }
  }

  try {
    const name = stamp();
    const target = join(BACKUPS, name);
    mkdirSync(target, { recursive: true });
    cpSync(DATA, join(target, "data"), {
      recursive: true,
      filter: (source) => !source.endsWith(".tmp"),
    });
    if (existsSync(UPLOADS)) {
      cpSync(UPLOADS, join(target, "uploads"), { recursive: true });
    }
    const local = await listBackups();
    for (const old of local.slice(KEEP)) {
      rmSync(join(BACKUPS, old.name), { recursive: true, force: true });
    }
    return { name, createdAt: name, bytes: size(target) };
  } catch {
    return null;
  }
}

function referencedMedia(): Set<string> {
  const settings = getSettings();
  const keep = new Set<string>();
  const add = (value: string) => {
    if (!value) return;
    if (value.startsWith("/uploads/")) {
      keep.add(value.replace("/uploads/", ""));
    } else if (value.includes("vercel-storage.com")) {
      // Blob media: keep by pathname so replace-then-delete still works.
      try {
        keep.add(new URL(value).pathname.replace(/^\//, ""));
      } catch {}
    }
  };
  add(settings.heroImage);
  add(settings.heroVideo);
  add(settings.studioImage);
  for (const image of settings.studioImages) add(image);
  for (const project of settings.projects) {
    add(project.image);
    add(project.video);
  }
  return keep;
}

/**
 * Files that no page points at any more: replaced uploads whose removal
 * failed, or leftovers from an interrupted upload. Anything newer than an
 * hour is left alone so an upload in progress is never pulled out from
 * under the person doing it. With blob storage configured, orphaned blobs
 * are swept too — settings must be refreshed first so newly referenced
 * media is not deleted.
 */
export async function cleanUploads(): Promise<{ removed: number; bytes: number }> {
  const keep = referencedMedia();
  const cutoff = Date.now() - 60 * 60 * 1000;
  const token = blobToken();

  if (token) {
    let removed = 0;
    let bytes = 0;
    try {
      const { list, del } = await import("@vercel/blob");
      let cursor: string | undefined;
      do {
        const page = await list({ token, limit: 100, cursor });
        for (const blob of page.blobs) {
          if (blob.pathname.startsWith("portfolio-data/")) continue;
          if (keep.has(blob.pathname)) continue;
          if (new Date(blob.uploadedAt).getTime() > cutoff) continue;
          try {
            await del(blob.url, { token });
            removed += 1;
            bytes += blob.size;
          } catch {}
        }
        cursor = page.hasMore ? page.cursor : undefined;
      } while (cursor);
    } catch {}
    return { removed, bytes };
  }

  let removed = 0;
  let bytes = 0;
  try {
    for (const file of readdirSync(UPLOADS)) {
      if (keep.has(file)) continue;
      const path = join(UPLOADS, file);
      try {
        const info = statSync(path);
        if (!info.isFile() || info.mtimeMs > cutoff) continue;
        bytes += info.size;
        unlinkSync(path);
        removed += 1;
      } catch {}
    }
  } catch {}
  return { removed, bytes };
}
