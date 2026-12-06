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

const ROOT = process.cwd();
const DATA = join(ROOT, "data");
const UPLOADS = join(ROOT, "public", "uploads");
const BACKUPS = join(ROOT, "backups");
const KEEP = 5;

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

export function dataSize(): number {
  return size(DATA);
}

export function listBackups(): Backup[] {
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

export function lastBackupAt(): string | null {
  return listBackups()[0]?.name ?? null;
}

export function createBackup(): Backup | null {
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
    for (const old of listBackups().slice(KEEP)) {
      rmSync(join(BACKUPS, old.name), { recursive: true, force: true });
    }
    return { name, createdAt: name, bytes: size(target) };
  } catch {
    return null;
  }
}

function referencedMedia(): Set<string> {
  const settings = getSettings();
  const paths = new Set<string>();
  const add = (value: string) => {
    if (value.startsWith("/uploads/")) {
      paths.add(value.replace("/uploads/", ""));
    }
  };
  add(settings.heroImage);
  add(settings.heroVideo);
  add(settings.studioImage);
  for (const image of settings.studioImages) add(image);
  for (const project of settings.projects) add(project.image);
  return paths;
}

// Files that no page points at any more: replaced uploads whose removal
// failed, or leftovers from an interrupted upload. Anything newer than an
// hour is left alone so an upload in progress is never pulled out from under
// the person doing it.
export function cleanUploads(): { removed: number; bytes: number } {
  const keep = referencedMedia();
  let removed = 0;
  let bytes = 0;
  const cutoff = Date.now() - 60 * 60 * 1000;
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
