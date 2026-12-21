// Best-effort in-process throttle. On serverless each instance keeps its own
// counters, so this is a speed bump rather than a hard limit — the real
// defence is the platform WAF — but it must not grow without bound either:
// expired entries are purged and each bucket is capped.

type Entry = { count: number; until: number };

const stores = new Map<string, Map<string, Entry>>();
const MAX_KEYS_PER_STORE = 2_000;

/**
 * Records one attempt for `key`/`subject`. Returns true when the caller is
 * over the limit for the current window.
 */
export function overLimit(
  key: string,
  subject: string,
  limit: number,
  windowMs: number,
): boolean {
  const now = Date.now();
  let store = stores.get(key);
  if (!store) {
    store = new Map();
    stores.set(key, store);
  }

  if (store.size >= MAX_KEYS_PER_STORE) {
    for (const [k, entry] of store) {
      if (entry.until < now) store.delete(k);
    }
    // Still full of live entries: drop the oldest half rather than grow.
    if (store.size >= MAX_KEYS_PER_STORE) {
      const drop = Math.floor(store.size / 2);
      let i = 0;
      for (const k of store.keys()) {
        if (i++ >= drop) break;
        store.delete(k);
      }
    }
  }

  const entry = store.get(subject);
  if (!entry || entry.until < now) {
    store.set(subject, { count: 1, until: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}

/** First hop of the forwarded client address, else "local". */
export function clientKey(headers: Headers): string {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "local"
  );
}
