import { createHash, randomBytes } from "node:crypto";
import { mutateDoc, readDoc } from "@/lib/json-doc";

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

const LIMIT = 200;

function hash(value: string) {
 return createHash("sha256").update(`words:${value}`).digest("hex");
}

function valid(raw: unknown): Testimonial[] {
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
}

async function load(): Promise<Testimonial[]> {
 return valid(await readDoc<unknown>("testimonials.json", () => []));
}

async function mutateAll(
 fn: (items: Testimonial[]) => Testimonial[],
): Promise<void> {
 await mutateDoc<Testimonial[]>(
 "testimonials.json",
 () => [],
 (raw) => fn(valid(raw)).slice(0, LIMIT),
 );
}

export async function getTestimonials(): Promise<Testimonial[]> {
 return (await load()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function publishedTestimonials(): Promise<Testimonial[]> {
 return (await getTestimonials())
 .filter((item) => item.status === "published")
 .slice(0, 12);
}

export async function pendingTestimonialCount(): Promise<number> {
 return (await load()).filter((item) => item.status === "pending").length;
}

export async function addTestimonial(input: {
 name: string;
 role: string;
 quote: string;
 email: string;
}): Promise<{ id: string; token: string }> {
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
 await mutateAll((items) => [item, ...items]);
 return { id: item.id, token };
}

export async function testimonialWithToken(id: string, token: string) {
 const items = await load();
 const item = items.find((entry) => entry.id === id);
 if (!item) return null;
 if (!token || hash(token) !== item.tokenHash) return null;
 return item;
}

export async function updateTestimonial(
 id: string,
 token: string,
 input: { name: string; role: string; quote: string },
): Promise<boolean> {
 const items = await load();
 const item = items.find((entry) => entry.id === id);
 if (!item || hash(token) !== item.tokenHash) return false;
 // Once approved the words are permanent.
 if (item.status === "published") return false;
 let updated = false;
 await mutateAll((list) =>
 list.map((entry) => {
 if (entry.id !== id || entry.status === "published") return entry;
 updated = true;
 return { ...entry, ...input, editedAt: new Date().toISOString() };
 }),
 );
 return updated;
}

export async function approveTestimonial(id: string) {
 await mutateAll((items) =>
 items.map((item) =>
 item.id === id
 ? { ...item, status: "published", approvedAt: new Date().toISOString() }
 : item,
 ),
 );
}

export async function unpublishTestimonial(id: string) {
 await mutateAll((items) =>
 items.map((item) =>
 item.id === id ? { ...item, status: "pending", approvedAt: "" } : item,
 ),
 );
}

export async function deleteTestimonial(id: string) {
 await mutateAll((items) => items.filter((item) => item.id !== id));
}