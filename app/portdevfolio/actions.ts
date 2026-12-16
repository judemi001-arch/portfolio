"use server";

import { randomBytes, timingSafeEqual } from "node:crypto";
import { spawn } from "node:child_process";
import { existsSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { cookies, headers as headersList } from "next/headers";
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
  type Social, saveSettingsSynced,} from "@/lib/settings";
import { resetAnalytics } from "@/lib/analytics";
import {
  markEnquiriesRead,
  markEnquiryRead,
  removeEnquiry,
} from "@/lib/enquiries";
import { approveTestimonial, deleteTestimonial } from "@/lib/testimonials";
import { cleanUploads, createBackup } from "@/lib/maintenance";
import { removeMedia, storeMedia } from "@/lib/storage";
import { expectedToken, setPassword, verifyPassword } from "@/lib/admin-credentials";

const COOKIE = "khalifa_admin";
const MAX_AGE = 60 * 60 * 12;
const UPLOAD_DIR = join(process.cwd(), "public", "uploads");
const IMAGES_PAGE = "/portdevfolio/images";

export type FormState = { error?: string; ok?: boolean };

export async function isAuthed() {
  const token = (await cookies()).get(COOKIE)?.value;
  const expected = await expectedToken();
  if (!token || !expected) return false;
  const given = Buffer.from(token, "hex");
  const want = Buffer.from(expected, "hex");
  return given.length === want.length && timingSafeEqual(given, want);
}

// Simple in-memory throttle: bots get locked out per IP after 5 tries.
const loginAttempts = new Map<string, { count: number; until: number }>();

function throttled(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(key);
  if (!entry || entry.until < now) {
    loginAttempts.set(key, { count: 1, until: now + windowMs });
    return false;
  }
  entry.count += 1;
  if (entry.count > limit) return true;
  return false;
}

function clientKey(headers: Record<string, string | undefined>): string {
  return headers["x-forwarded-for"]?.split(",")[0]?.trim() || headers["x-real-ip"] || "local";
}

function field(formData: FormData, key: string, max = 2000) {
  const value = formData.get(key);
  return typeof value === "string" ? value.slice(0, max) : "";
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const expected = await expectedToken();
  if (!expected) {
    return {
      error:
        "Admin is locked. Set ADMIN_PASSWORD in .env.local, then restart the server.",
    };
  }

  const headers = (await headersList()) as unknown as Record<string, string | undefined>;
  if (throttled(clientKey(headers), 5, 15 * 60 * 1000)) {
    return {
      error: "Too many attempts. Wait 15 minutes and try again.",
    };
  }

  const password = String(formData.get("password") ?? "");
  if (!(await verifyPassword(password))) {
    return { error: "That password is not correct." };
  }

  (await cookies()).set(COOKIE, expected, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
  redirect("/portdevfolio");
}

export async function changePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await isAuthed())) return { error: "Session expired. Sign in again." };

  const headers = (await headersList()) as unknown as Record<string, string | undefined>;
  if (throttled(`change:${clientKey(headers)}`, 10, 15 * 60 * 1000)) {
    return { error: "Too many attempts. Wait 15 minutes and try again." };
  }

  const current = field(formData, "current", 200);
  const next = field(formData, "next", 200);
  const confirm = field(formData, "confirm", 200);
  if (next.length < 12) {
    return { error: "Choose a new password of at least 12 characters." };
  }
  if (next !== confirm) {
    return { error: "The two new passwords do not match." };
  }
  if (!(await verifyPassword(current))) {
    return { error: "The current password is not correct." };
  }
  setPassword(next);

  // Keep the owner signed in with the new expected token.
  const updated = await expectedToken();
  if (updated) {
    (await cookies()).set(COOKIE, updated, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: MAX_AGE,
    });
  }
  return { ok: true };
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
      video: project.video,
      mockup: project.mockup,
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

  await saveSettingsSynced(collect(formData));
  revalidatePath("/", "layout");
  const page = field(formData, "page", 20);
  const dest = SECTIONS.includes(page as (typeof SECTIONS)[number])
    ? `/portdevfolio/${page}`
    : "/portdevfolio";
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
// The hosting platform rejects request bodies over ~4.5 MB before this
// code runs, so anything larger never reaches the server (500 on upload).
const VIDEO_MAX = 4.5 * 1024 * 1024;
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
      `project${i}` === target
        ? { ...project, image, video: "" }
        : project,
    ),
  };
}

const VIDEO_EXT: Record<string, string> = {
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
};

function projectIndexOf(target: string): number {
  const index = Number(target.replace("project", ""));
  return Number.isInteger(index) && index >= 0 ? index : -1;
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
  let optimised: Buffer = raw;
  let ext =
    { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif", "image/gif": "gif" }[
      file.type
    ] ?? "img";
  const contentType = file.type;
  try {
    optimised = await compressImage(raw);
    ext = "webp";
  } catch {
    // Without sharp (e.g. a fresh production install) keep the original.
  }

  const current = getSettings();
  const previous = targetImage(current, target);
  const name = mediaName(target, ext);
  let url: string | null;
  try {
    url = await storeMedia(name, contentType, optimised);
  } catch {
    return { error: "Upload failed — check the Vercel Blob token and try again." };
  }
  if (!url) {
    return {
      error:
        "No storage configured. Add BLOB_READ_WRITE_TOKEN to the environment.",
    };
  }

  try {
    saveSettingsSynced(withImage(current, target, url));
  } catch {
    await removeMedia(url);
    return { error: "The image could not be saved. Try again." };
  }
  if (previous && previous !== url) await removeMedia(previous);

  revalidatePath("/", "layout");
  redirect(`${IMAGES_PAGE}?saved=image`);
}

export async function saveVideo(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await isAuthed())) return { error: "Session expired. Sign in again." };

  const target = field(formData, "target", 40) || "heroVideo";
  if (targetImage(getSettings(), target) === null) {
    return { error: "Unknown media slot." };
  }

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Choose a video file first." };
  }
  if (!VIDEO_TYPES.has(file.type)) {
    return { error: "Use an MP4, WebM or MOV video." };
  }
  if (file.size > VIDEO_MAX) {
    return {
 error: `That video is ${(file.size / 1024 / 1024).toFixed(1)} MB. Keep videos under 4.5 MB — the host rejects larger uploads.`,
 };
  }

  const raw = Buffer.from(await file.arrayBuffer());
  const ext = VIDEO_EXT[file.type] ?? "mp4";

  // Compress locally when ffmpeg is available; on Vercel upload as-is.
  let payload = raw;
  let contentType = file.type;
  if (ffmpegPath()) {
    const name = mediaName(target, `${ext}.source`);
    const source = join(UPLOAD_DIR, name);
    const destination = join(UPLOAD_DIR, `${name}.out`);
    try {
      writeFileSync(source, raw);
      const ok = await compressVideo(source, destination);
      if (ok) {
        payload = Buffer.from(readFileSync(destination));
        contentType = "video/mp4";
      }
    } catch {
      // Fall through and keep the original.
    } finally {
      try {
        unlinkSync(source);
      } catch {}
      try {
        unlinkSync(destination);
      } catch {}
    }
  }

  const current = getSettings();
  const previous = targetImage(current, target);
  const finalExt = contentType === "video/mp4" ? "mp4" : ext;
  const name = mediaName(target, finalExt);
  let url: string | null;
  try {
    url = await storeMedia(name, contentType, payload);
  } catch {
    return { error: "Upload failed — check the Vercel Blob token and try again." };
  }
  if (!url) {
    return {
      error:
        "No storage configured. Add BLOB_READ_WRITE_TOKEN to the environment.",
    };
  }

  try {
    if (target === "heroVideo") {
      saveSettingsSynced({ heroVideo: url });
    } else if (target.startsWith("project")) {
      const index = projectIndexOf(target);
      saveSettingsSynced({
        projects: current.projects.map((project, i) =>
          i === index ? { ...project, video: url as string, image: "" } : project,
        ),
      });
    } else {
      saveSettingsSynced(withImage(current, target, ""));
    }
  } catch {
    await removeMedia(url);
    return { error: "The video could not be saved. Try again." };
  }
  if (previous && previous !== url) await removeMedia(previous);

  revalidatePath("/", "layout");
  redirect(`${IMAGES_PAGE}?saved=image`);
}

export async function clearImage(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await isAuthed())) return { error: "Session expired. Sign in again." };

  const target = field(formData, "target", 40);
  const current = getSettings();
  const previous = targetImage(current, target);
  if (previous === null) return { error: "Unknown media slot." };

  const index = projectIndexOf(target);
  const previousVideo =
    index >= 0 ? (current.projects[index]?.video ?? "") : "";

  saveSettingsSynced(withImage(current, target, ""));
  if (previous) await removeMedia(previous);
  if (previousVideo) await removeMedia(previousVideo);
  revalidatePath("/", "layout");
  redirect(`${IMAGES_PAGE}?saved=image`);
}

export async function setProjectMockup(formData: FormData): Promise<void> {
  if (!(await isAuthed())) redirect("/portdevfolio");
  const index = projectIndexOf(field(formData, "target", 40));
  const mockup = formData.get("mockup") === "on";
  if (index >= 0) {
    const current = getSettings();
    saveSettingsSynced({
      projects: current.projects.map((project, i) =>
        i === index ? { ...project, mockup } : project,
      ),
    });
    revalidatePath("/", "layout");
  }
  redirect(`${IMAGES_PAGE}?saved=content`);
}

export async function deleteEnquiry(formData: FormData): Promise<void> {
  if (!(await isAuthed())) redirect("/portdevfolio");
  const id = field(formData, "id", 40);
  if (id) await removeEnquiry(id);
  revalidatePath("/portdevfolio");
  redirect("/portdevfolio?saved=enquiry");
}

export async function readEnquiries(): Promise<void> {
  if (!(await isAuthed())) redirect("/portdevfolio");
  await markEnquiriesRead();
  revalidatePath("/portdevfolio");
  redirect("/portdevfolio?saved=enquiry");
}

export async function resetStats(): Promise<void> {
  if (!(await isAuthed())) redirect("/portdevfolio");
  await resetAnalytics();
  revalidatePath("/portdevfolio");
  redirect("/portdevfolio?saved=stats");
}

export async function deleteEnquiryFrom(formData: FormData): Promise<void> {
  if (!(await isAuthed())) redirect("/portdevfolio");
  const id = field(formData, "id", 40);
  if (id) await removeEnquiry(id);
  revalidatePath("/portdevfolio");
  redirect("/portdevfolio/enquiries?saved=enquiry");
}

export async function publishWords(formData: FormData): Promise<void> {
  if (!(await isAuthed())) redirect("/portdevfolio");
  const id = field(formData, "id", 40);
  if (id) await approveTestimonial(id);
  revalidatePath("/");
  revalidatePath("/portdevfolio/testimonials");
  redirect("/portdevfolio/testimonials?saved=words");
}

export async function deleteWords(formData: FormData): Promise<void> {
  if (!(await isAuthed())) redirect("/portdevfolio");
  const id = field(formData, "id", 40);
  if (id) await deleteTestimonial(id);
  revalidatePath("/");
  revalidatePath("/portdevfolio/testimonials");
  redirect("/portdevfolio/testimonials?saved=words");
}

export async function setMaintenance(formData: FormData): Promise<void> {
 if (!(await isAuthed())) redirect("/portdevfolio");
 const on = field(formData, "mode", 10) === "on";
 await saveSettingsSynced({ maintenance: on });
 revalidatePath("/", "layout");
 redirect(`/portdevfolio?saved=${on ? "maintenance-on" : "maintenance-off"}`);
}

export async function runBackup(): Promise<void> {
  if (!(await isAuthed())) redirect("/portdevfolio");
  const snapshot = createBackup();
  revalidatePath("/portdevfolio/health");
  redirect(`/portdevfolio/health?saved=${snapshot ? "backup" : "backup-failed"}`);
}

export async function sweepUploads(): Promise<void> {
  if (!(await isAuthed())) redirect("/portdevfolio");
  const result = cleanUploads();
  revalidatePath("/portdevfolio/health");
  revalidatePath("/", "layout");
  redirect(`/portdevfolio/health?saved=clean&removed=${result.removed}`);
}

export async function markEnquiryReadAction(formData: FormData): Promise<void> {
  if (!(await isAuthed())) redirect("/portdevfolio");
  const id = field(formData, "id", 40);
  if (id) await markEnquiryRead(id);
  revalidatePath("/portdevfolio/enquiries");
  redirect(`/portdevfolio/enquiries/${id}`);
}
