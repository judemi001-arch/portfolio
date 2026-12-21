import { docUpdatedAt, mutateDoc, readDoc, writeDoc } from "@/lib/json-doc";

export type Analytics = {
  views: number;
  firstVisit: string;
  lastVisit: string;
  days: Record<string, number>;
  referrers: Record<string, number>;
  paths: Record<string, number>;
};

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

export async function getAnalytics(): Promise<Analytics> {
  try {
    const raw = (await readDoc<Partial<Analytics>>("analytics.json", () => ({}))) ?? {};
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

export async function recordVisit(path: string, referrer: string) {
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

  // Read-modify-write under the document lock so concurrent visits in this
  // process never overwrite each other's counts.
  await mutateDoc<Analytics>("analytics.json", () => ({ ...EMPTY }), (current) => ({
    views: (typeof current.views === "number" ? current.views : 0) + 1,
    firstVisit: current.firstVisit || now,
    lastVisit: now,
    days: bump(current.days ?? {}, today()),
    referrers: bump(current.referrers ?? {}, host),
    paths: bump(current.paths ?? {}, safePath),
  }));
}

export async function resetAnalytics() {
  await writeDoc("analytics.json", { ...EMPTY });
}

export async function analyticsUpdatedAt(): Promise<Date | null> {
  return docUpdatedAt("analytics.json");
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
