import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

export type Analytics = {
  views: number;
  firstVisit: string;
  lastVisit: string;
  days: Record<string, number>;
  referrers: Record<string, number>;
  paths: Record<string, number>;
};

const DIR = join(process.cwd(), "data");
const FILE = join(DIR, "analytics.json");

const EMPTY: Analytics = {
  views: 0,
  firstVisit: "",
  lastVisit: "",
  days: {},
  referrers: {},
  paths: {},
};

function today() {
  return new Date().toISOString().slice(0, 10);
}

function bump(map: Record<string, number>, key: string) {
  const next = { ...map, [key]: (map[key] ?? 0) + 1 };
  const entries = Object.entries(next).sort((a, b) => b[1] - a[1]);
  return Object.fromEntries(entries.slice(0, 20));
}

export function getAnalytics(): Analytics {
  try {
    const raw = JSON.parse(readFileSync(FILE, "utf8")) as Partial<Analytics>;
    return {
      views: typeof raw.views === "number" ? raw.views : 0,
      firstVisit: typeof raw.firstVisit === "string" ? raw.firstVisit : "",
      lastVisit: typeof raw.lastVisit === "string" ? raw.lastVisit : "",
      days: raw.days && typeof raw.days === "object" ? raw.days : {},
      referrers:
        raw.referrers && typeof raw.referrers === "object" ? raw.referrers : {},
      paths: raw.paths && typeof raw.paths === "object" ? raw.paths : {},
    };
  } catch {
    return EMPTY;
  }
}

function write(next: Analytics) {
  if (!existsSync(DIR)) mkdirSync(DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  writeFileSync(tmp, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  renameSync(tmp, FILE);
}

export function recordVisit(path: string, referrer: string) {
  const current = getAnalytics();
  const now = new Date().toISOString();
  const safePath = path.slice(0, 120) || "/";
  const host = referrer
    ? (() => {
        try {
          return new URL(referrer).hostname.replace(/^www\./, "").slice(0, 80);
        } catch {
          return "direct";
        }
      })()
    : "direct";

  write({
    views: current.views + 1,
    firstVisit: current.firstVisit || now,
    lastVisit: now,
    days: bump(current.days, today()),
    referrers: bump(current.referrers, host),
    paths: bump(current.paths, safePath),
  });
}

export function resetAnalytics() {
  write({ ...EMPTY });
}

export function analyticsUpdatedAt(): Date | null {
  try {
    return statSync(FILE).mtime;
  } catch {
    return null;
  }
}

export function viewsToday(data: Analytics) {
  return data.days[today()] ?? 0;
}

export function viewsLastDays(data: Analytics, count: number) {
  const now = new Date();
  let total = 0;
  for (let i = 0; i < count; i += 1) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    total += data.days[d.toISOString().slice(0, 10)] ?? 0;
  }
  return total;
}
