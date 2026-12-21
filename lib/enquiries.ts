import { mutateDoc, readDoc } from "@/lib/json-doc";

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

const LIMIT = 300;

function valid(raw: unknown): Enquiry[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (item): item is Enquiry =>
      !!item &&
      typeof item.id === "string" &&
      typeof item.name === "string" &&
      typeof item.email === "string" &&
      typeof item.message === "string",
  );
}

const EMPTY: Enquiry[] = [];

async function load(): Promise<Enquiry[]> {
  return valid(await readDoc<unknown>("enquiries.json", () => EMPTY));
}

export async function getEnquiries(): Promise<Enquiry[]> {
  const items = await load();
  return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function addEnquiry(
  input: Omit<Enquiry, "id" | "createdAt" | "read">,
): Promise<Enquiry> {
  const enquiry: Enquiry = {
    ...input,
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    read: false,
  };
  await mutateDoc<Enquiry[]>(
    "enquiries.json",
    () => EMPTY,
    (current) => [enquiry, ...valid(current)].slice(0, LIMIT),
  );
  return enquiry;
}

export async function removeEnquiry(id: string): Promise<void> {
  await mutateDoc<Enquiry[]>("enquiries.json", () => EMPTY, (current) =>
    valid(current).filter((item) => item.id !== id),
  );
}

export async function markEnquiriesRead(): Promise<void> {
  await mutateDoc<Enquiry[]>("enquiries.json", () => EMPTY, (current) =>
    valid(current).map((item) => ({ ...item, read: true })),
  );
}

export async function markEnquiryRead(id: string): Promise<void> {
  await mutateDoc<Enquiry[]>("enquiries.json", () => EMPTY, (current) =>
    valid(current).map((item) => (item.id === id ? { ...item, read: true } : item)),
  );
}

export async function unreadCount(): Promise<number> {
  return (await load()).filter((item) => !item.read).length;
}
