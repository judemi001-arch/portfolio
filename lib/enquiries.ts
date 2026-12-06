import { readFileSync, writeFileSync, renameSync, mkdirSync } from "node:fs";
import { join } from "node:path";

export type Enquiry = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  company: string;
  timeline: string;
  message: string;
  read: boolean;
};

const DIR = join(process.cwd(), "data");
const FILE = join(DIR, "enquiries.json");
const LIMIT = 300;

function load(): Enquiry[] {
  try {
    const raw = JSON.parse(readFileSync(FILE, "utf8"));
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (item): item is Enquiry =>
        !!item &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.email === "string" &&
        typeof item.message === "string",
    );
  } catch {
    return [];
  }
}

function store(items: Enquiry[]) {
  mkdirSync(DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  writeFileSync(tmp, `${JSON.stringify(items.slice(0, LIMIT), null, 2)}\n`, "utf8");
  renameSync(tmp, FILE);
}

export function getEnquiries(): Enquiry[] {
  return load().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function addEnquiry(input: Omit<Enquiry, "id" | "createdAt" | "read">): Enquiry {
  const enquiry: Enquiry = {
    ...input,
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    read: false,
  };
  store([enquiry, ...load()]);
  return enquiry;
}

export function removeEnquiry(id: string): void {
  store(load().filter((item) => item.id !== id));
}

export function markEnquiriesRead(): void {
  store(load().map((item) => ({ ...item, read: true })));
}

export function markEnquiryRead(id: string): void {
  store(load().map((item) => (item.id === id ? { ...item, read: true } : item)));
}

export function unreadCount(): number {
  return load().filter((item) => !item.read).length;
}
