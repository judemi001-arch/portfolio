import { createHash, randomBytes } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  email: string;
  createdAt: string;
 editedAt: string;
  approvedAt: string;
  status: "pending" | "published";
  tokenHash: string;
};

const DIR = join(process.cwd(), "data");
const FILE = join(DIR, "testimonials.json");
const LIMIT = 200;

function hash(value: string) {
  return createHash("sha256").update(`words:${value}`).digest("hex");
}

function load(): Testimonial[] {
  try {
    const raw = JSON.parse(readFileSync(FILE, "utf8"));
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (item): item is Testimonial =>
        !!item &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.quote === "string" &&
        typeof item.tokenHash === "string" &&
        (item.status === "pending" || item.status === "published"),
    );
  } catch {
    return [];
  }
}

function store(items: Testimonial[]) {
  mkdirSync(DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  writeFileSync(tmp, `${JSON.stringify(items.slice(0, LIMIT), null, 2)}\n`, "utf8");
  renameSync(tmp, FILE);
}

export function getTestimonials(): Testimonial[] {
  return load().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function publishedTestimonials(): Testimonial[] {
  return getTestimonials()
    .filter((item) => item.status === "published")
    .slice(0, 12);
}

export function pendingTestimonialCount(): number {
  return load().filter((item) => item.status === "pending").length;
}

export function addTestimonial(input: {
  name: string;
  role: string;
  quote: string;
  email: string;
}): { id: string; token: string } {
  const token = randomBytes(16).toString("hex");
  const item: Testimonial = {
    ...input,
    id: `${Date.now().toString(36)}${randomBytes(3).toString("hex")}`,
    createdAt: new Date().toISOString(),
 editedAt: "",
    approvedAt: "",
    status: "pending",
    tokenHash: hash(token),
  };
  store([item, ...load()]);
  return { id: item.id, token };
}

export function testimonialWithToken(id: string, token: string) {
  const item = load().find((entry) => entry.id === id);
  if (!item) return null;
  if (!token || hash(token) !== item.tokenHash) return null;
  return item;
}

export function updateTestimonial(
  id: string,
  token: string,
  input: { name: string; role: string; quote: string },
): boolean {
  const items = load();
  const item = items.find((entry) => entry.id === id);
  if (!item || hash(token) !== item.tokenHash) return false;
  // Once approved the words are permanent.
  if (item.status === "published") return false;
  store(
    items.map((entry) =>
      entry.id === id
 ? { ...entry, ...input, editedAt: new Date().toISOString() }
 : entry,
    ),
  );
  return true;
}

export function approveTestimonial(id: string) {
  store(
    load().map((item) =>
      item.id === id
        ? { ...item, status: "published", approvedAt: new Date().toISOString() }
        : item,
    ),
  );
}

export function unpublishTestimonial(id: string) {
  store(
    load().map((item) =>
      item.id === id ? { ...item, status: "pending", approvedAt: "" } : item,
    ),
  );
}

export function deleteTestimonial(id: string) {
  store(load().filter((item) => item.id !== id));
}
