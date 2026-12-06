"use server";

import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  getSettings,
  saveSettings,
  type Capability,
  type Engagement,
  type Faq,
  type NavItem,
  type Project,
  projectSlug,
  type Settings,
  type Social,
} from "@/lib/settings";
import { resetAnalytics } from "@/lib/analytics";
import {
  markEnquiriesRead,
  markEnquiryRead,
  removeEnquiry,
} from "@/lib/enquiries";
import { approveTestimonial, deleteTestimonial } from "@/lib/testimonials";
import { cleanUploads, createBackup } from "@/lib/maintenance";

const COOKIE = "khalifa_admin";
const MAX_AGE = 60 * 60 * 12;
const UPLOAD_DIR = join(process.cwd(), "public", "uploads");
const IMAGES_PAGE = "/admin/images";

export type FormState = { error?: string; ok?: boolean };

function hash(value: string) {
  return createHash("sha256").update(value).digest();
}

function expected() {
  const password = process.env.ADMIN_PASSWORD;
  return password ? hash(`khalifa:${password}`) : null;
}

export async function isAuthed() {
  const token = (await cookies()).get(COOKIE)?.value;
  const expectedToken = expected();
  if (!token || !expectedToken) return false;
  const given = Buffer.from(token, "hex");
  return given.length === expectedToken.length && timingSafeEqual(given, expectedToken);
}

function field(formData: FormData, key: string, max = 2000) {
  const value = formData.get(key);
  return typeof value === "string" ? value.slice(0, max) : "";
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const expectedToken = expected();
  if (!expectedToken) {
    return {
      error:
        "Admin is locked. Set ADMIN_PASSWORD in .env.local, then restart the server.",
    };
  }

  const password = String(formData.get("password") ?? "");
  const given = hash(`khalifa:${password}`);
  if (given.length !== expectedToken.length || !timingSafeEqual(given, expectedToken)) {
    return { error: "That password is not correct." };
  }

  (await cookies()).set(COOKIE, given.toString("hex"), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect("/");
}

const SECTIONS = ["copy", "offering", "work", "navigation"] as const;

function collect(formData: FormData): Partial<Settings> {
  const current = getSettings();
  const patch: Partial<Settings> = {};
  const present = (key: keyof Settings) => formData.has(key);

  const nav: NavItem[] = [];
  for (let i = 0; i < 8; i += 1) {
    const label = field(formData, `navLabel-${i}`, 40).trim();
    const href = field(formData, `navHref-${i}`, 160).trim();
    if (label && href) nav.push({ label, href });
  }

  const socials: Social[] = [];
  for (let i = 0; i < 6; i += 1) {
    const label = field(formData, `socialLabel-${i}`, 30).trim();
    const href = field(formData, `socialHref-${i}`, 200).trim();
    if (label && href) socials.push({ label, href });
  }

  const capabilities: Capability[] = [];
  for (let i = 0; i < 6; i += 1) {
    const title = field(formData, `capTitle-${i}`, 60).trim();
    const copy = field(formData, `capCopy-${i}`, 400).trim();
    if (title) capabilities.push({ title, copy });
  }

  const engagements: Engagement[] = [];
  for (let i = 0; i < 4; i += 1) {
    const title = field(formData, `engagementTitle-${i}`, 80).trim();
    const copy = field(formData, `engagementCopy-${i}`, 600).trim();
    const detail = field(formData, `engagementDetail-${i}`, 80).trim();
    if (title) engagements.push({ title, copy, detail });
  }

  const faqs: Faq[] = [];
  for (let i = 0; i < 8; i += 1) {
    const q = field(formData, `faqQuestion-${i}`, 200).trim();
    const a = field(formData, `faqAnswer-${i}`, 1200).trim();
    if (q && a) faqs.push({ q, a });
  }

  const projects: Project[] = current.projects.map((project, i) => {
    const title = field(formData, `projectTitle-${i}`, 80).trim() || project.title;
    return {
      title,
      slug:
        projectSlug(field(formData, `projectSlug-${i}`, 60).trim(), "") ||
        projectSlug(title, `project-${i + 1}`),
      discipline: field(formData, `projectDiscipline-${i}`, 120).trim(),
      summary: field(formData, `projectSummary-${i}`, 400).trim(),
      body: field(formData, `projectBody-${i}`, 4000).trim(),
      image: project.image,
    };
  });

  const textKeys = [
    "name",
    "tagline",
    "description",
    "email",
    "phone",
    "whatsapp",
    "location",
    "eyebrow",
    "heroTitle",
    "heroLede",
    "workTitle",
    "workNote",
    "studioTitle",
    "studioBody",
    "capabilitiesIntro",
    "engagementsIntro",
    "faqsIntro",
    "ctaTitle",
    "ctaNote",
  ] as const;

  for (const key of textKeys) {
    if (present(key)) patch[key] = field(formData, key, 2400).trim();
  }

  if (formData.has("navLabel-0")) patch.nav = nav.length > 0 ? nav : current.nav;
  if (formData.has("socialLabel-0")) patch.socials = socials;
  if (formData.has("capTitle-0")) {
    patch.capabilities = capabilities.length > 0 ? capabilities : current.capabilities;
  }
  if (formData.has("engagementTitle-0")) {
    patch.engagements = engagements.length > 0 ? engagements : current.engagements;
  }
  if (formData.has("faqQuestion-0")) {
    patch.faqs = faqs.length > 0 ? faqs : current.faqs;
  }
  if (formData.has("projectTitle-0")) {
    patch.projects = projects;
  }

  return patch;
}

export async function saveSite(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await isAuthed())) return { error: "Session expired. Sign in again." };

  const email = field(formData, "email", 160).trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { error: "Enter a valid business email address." };
  }

  saveSettings(collect(formData));
  revalidatePath("/", "layout");
  const page = field(formData, "page", 20);
  const dest = SECTIONS.includes(page as (typeof SECTIONS)[number])
    ? `/admin/${page}`
    : "/admin";
  redirect(`${dest}?saved=content`);
}

const IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);
const VIDEO_TYPES = new Set(["video/mp4", "video/webm", "video/quicktime"]);
const IMAGE_MAX = 50 * 1024 * 1024;
const VIDEO_MAX = 120 * 1024 * 1024;
const IMAGE_WIDTH = 2400;

function targetImage(current: Settings, target: string): string | null {
  if (target === "hero") return current.heroImage;
  if (target === "heroVideo") return current.heroVideo;
  if (target === "studio") return current.studioImage;
  if (target.startsWith("gallery")) {
    const index = Number(target.replace("gallery", ""));
    return Number.isInteger(index) && index >= 0
      ? (current.studioImages[index] ?? "")
      : null;
  }
  if (target.startsWith("project")) {
    const index = Number(target.replace("project", ""));
    return Number.isInteger(index) && index >= 0 && index < current.projects.length
      ? current.projects[index].image
      : null;
  }
  return null;
}

function withImage(current: Settings, target: string, image: string): Partial<Settings> {
  if (target === "hero") return { heroImage: image };
  if (target === "heroVideo") return { heroVideo: image };
  if (target === "studio") return { studioImage: image };
  if (target.startsWith("gallery")) {
    const index = Number(target.replace("gallery", ""));
    const next = Array.from({ length: 8 }, (_, i) => current.studioImages[i] ?? "");
    next[index] = image;
    return { studioImages: next };
  }
  return {
    projects: current.projects.map((project, i) =>
      `project${i}` === target ? { ...project, image } : project,
    ),
  };
}

function removeUpload(path: string) {
  if (!path.startsWith("/uploads/")) return;
  try {
    unlinkSync(join(UPLOAD_DIR, path.replace("/uploads/", "")));
  } catch {}
}

// Readable, unique, sortable: hero-2026-12-05-1432-9f3c.webp
function mediaName(target: string, ext: string) {
  const slot =
    target === "hero"
      ? "hero"
      : target === "heroVideo"
        ? "hero-film"
        : target.startsWith("gallery")
          ? `studio-${Number(target.replace("gallery", "")) + 1}`
          : target.startsWith("project")
            ? `work-${Number(target.replace("project", "")) + 1}`
            : target;
  const now = new Date();
  const date = now.toISOString().slice(0, 10);
  const time = now.toTimeString().slice(0, 5).replace(":", "");
  return `${slot}-${date}-${time}-${randomBytes(3).toString("hex")}.${ext}`;
}

async function compressImage(input: Buffer): Promise<Buffer> {
  const sharp = (await import("sharp")).default;
  return sharp(input, { failOn: "none" })
    .rotate()
    .resize({ width: IMAGE_WIDTH, height: IMAGE_WIDTH, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();
}

function ffmpegPath(): string | null {
  const names = ["ffmpeg.exe", "ffmpeg"];
  for (const name of names) {
    const candidate = join(process.cwd(), "node_modules", "ffmpeg-static", name);
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

async function compressVideo(input: string, output: string): Promise<boolean> {
  const binary = ffmpegPath();
  if (!binary) return false;
  return new Promise((resolve) => {
    const child = spawn(
      binary,
      [
        "-y",
        "-i", input,
        "-vf", "scale='min(1280,iw)':-2",
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-crf", "28",
        "-movflags", "+faststart",
        "-an",
        output,
      ],
      { stdio: "ignore" },
    );
    child.on("error", () => resolve(false));
    child.on("close", (code) => resolve(code === 0));
  });
}

export async function saveImage(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await isAuthed())) return { error: "Session expired. Sign in again." };

  const target = field(formData, "target", 40);
  if (targetImage(getSettings(), target) === null) {
    return { error: "Unknown image slot." };
  }

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Choose an image file first." };
  }
  if (!IMAGE_TYPES.has(file.type)) {
    return { error: "Use a JPG, PNG, WebP, AVIF or GIF image." };
  }
  if (file.size > IMAGE_MAX) {
    return { error: "Images must be 50 MB or smaller." };
  }

  const raw = Buffer.from(await file.arrayBuffer());
  let optimised: Buffer;
  try {
    optimised = await compressImage(raw);
  } catch {
    return { error: "That image could not be processed. Try another file." };
  }

  mkdirSync(UPLOAD_DIR, { recursive: true });
  const current = getSettings();
  const previous = targetImage(current, target);
  const name = mediaName(target, "webp");
  writeFileSync(join(UPLOAD_DIR, name), optimised);

  try {
    saveSettings(withImage(current, target, `/uploads/${name}`));
  } catch {
    removeUpload(`/uploads/${name}`);
    return { error: "The image could not be saved. Try again." };
  }
  if (previous) removeUpload(previous);

  revalidatePath("/", "layout");
  redirect(`${IMAGES_PAGE}?saved=image`);
}

export async function saveVideo(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await isAuthed())) return { error: "Session expired. Sign in again." };

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Choose a video file first." };
  }
  if (!VIDEO_TYPES.has(file.type)) {
    return { error: "Use an MP4, WebM or MOV video." };
  }
  if (file.size > VIDEO_MAX) {
    return { error: "Videos must be 120 MB or smaller." };
  }

  mkdirSync(UPLOAD_DIR, { recursive: true });
  const current = getSettings();
  const previous = current.heroVideo;
  const name = mediaName("heroVideo", "mp4");
  const destination = join(UPLOAD_DIR, name);
  const source = join(UPLOAD_DIR, `${name}.source`);

  writeFileSync(source, Buffer.from(await file.arrayBuffer()));
  const compressed = await compressVideo(source, destination);
  try {
    unlinkSync(source);
  } catch {}
  if (!compressed) {
    return {
      error:
        "Video processing is not available on this machine, so the film was not saved.",
    };
  }

  try {
    saveSettings({ heroVideo: `/uploads/${name}` });
  } catch {
    removeUpload(`/uploads/${name}`);
    return { error: "The video could not be saved. Try again." };
  }
  if (previous) removeUpload(previous);

  revalidatePath("/", "layout");
  redirect(`${IMAGES_PAGE}?saved=image`);
}

export async function clearImage(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await isAuthed())) return { error: "Session expired. Sign in again." };

  const target = field(formData, "target", 40);
  const current = getSettings();
  const previous = targetImage(current, target);
  if (previous === null) return { error: "Unknown image slot." };

  saveSettings(withImage(current, target, ""));
  if (previous) removeUpload(previous);
  revalidatePath("/", "layout");
  redirect(`${IMAGES_PAGE}?saved=image`);
}

export async function deleteEnquiry(formData: FormData): Promise<void> {
  if (!(await isAuthed())) redirect("/admin");
  const id = field(formData, "id", 40);
  if (id) removeEnquiry(id);
  revalidatePath("/admin");
  redirect("/admin?saved=enquiry");
}

export async function readEnquiries(): Promise<void> {
  if (!(await isAuthed())) redirect("/admin");
  markEnquiriesRead();
  revalidatePath("/admin");
  redirect("/admin?saved=enquiry");
}

export async function resetStats(): Promise<void> {
  if (!(await isAuthed())) redirect("/admin");
  resetAnalytics();
  revalidatePath("/admin");
  redirect("/admin?saved=stats");
}

export async function deleteEnquiryFrom(formData: FormData): Promise<void> {
  if (!(await isAuthed())) redirect("/admin");
  const id = field(formData, "id", 40);
  if (id) removeEnquiry(id);
  revalidatePath("/admin");
  redirect("/admin/enquiries?saved=enquiry");
}

export async function publishWords(formData: FormData): Promise<void> {
  if (!(await isAuthed())) redirect("/admin");
  const id = field(formData, "id", 40);
  if (id) approveTestimonial(id);
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  redirect("/admin/testimonials?saved=words");
}

export async function deleteWords(formData: FormData): Promise<void> {
  if (!(await isAuthed())) redirect("/admin");
  const id = field(formData, "id", 40);
  if (id) deleteTestimonial(id);
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  redirect("/admin/testimonials?saved=words");
}

export async function runBackup(): Promise<void> {
  if (!(await isAuthed())) redirect("/admin");
  const snapshot = createBackup();
  revalidatePath("/admin/health");
  redirect(`/admin/health?saved=${snapshot ? "backup" : "backup-failed"}`);
}

export async function sweepUploads(): Promise<void> {
  if (!(await isAuthed())) redirect("/admin");
  const result = cleanUploads();
  revalidatePath("/admin/health");
  revalidatePath("/", "layout");
  redirect(`/admin/health?saved=clean&removed=${result.removed}`);
}

export async function markEnquiryReadAction(formData: FormData): Promise<void> {
  if (!(await isAuthed())) redirect("/admin");
  const id = field(formData, "id", 40);
  if (id) markEnquiryRead(id);
  revalidatePath("/admin/enquiries");
  redirect(`/admin/enquiries/${id}`);
}
