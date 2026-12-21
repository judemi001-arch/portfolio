// In-memory stand-in for lib/json-doc so storage-dependent modules can be
// tested without touching the filesystem or Vercel Blob.
import { vi } from "vitest";

export const store = new Map<string, string>();

export const jsonDocMock = {
  readDoc: vi.fn(async <T>(doc: string, fallback: () => T): Promise<T> =>
    store.has(doc) ? (JSON.parse(store.get(doc)!) as T) : fallback(),
  ),
  writeDoc: vi.fn(async (doc: string, value: unknown): Promise<void> => {
    store.set(doc, JSON.stringify(value));
  }),
  mutateDoc: vi.fn(
    async <T>(
      doc: string,
      fallback: () => T,
      mutate: (current: T) => T,
    ): Promise<T> => {
      const current = store.has(doc)
        ? (JSON.parse(store.get(doc)!) as T)
        : fallback();
      const next = mutate(current);
      store.set(doc, JSON.stringify(next));
      return next;
    },
  ),
  docUpdatedAt: vi.fn(async () => null),
};

export function resetStore() {
  store.clear();
}
