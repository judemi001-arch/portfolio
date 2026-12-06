import { existsSync, mkdirSync, readdirSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { blobToken } from "@/lib/storage";
import { emailDeliveryConfigured } from "@/lib/mail";
import type { Settings } from "@/lib/settings";

export type HealthCheck = {
  label: string;
  detail: string;
  ok: boolean;
};

export function uploadsUsage() {
  const dir = join(process.cwd(), "public", "uploads");
  try {
    const files = readdirSync(dir);
    let bytes = 0;
    for (const file of files) {
      try {
        bytes += statSync(join(dir, file)).size;
      } catch {}
    }
    return { files: files.length, bytes };
  } catch {
    return { files: 0, bytes: 0 };
  }
}

function writable(dir: string) {
  try {
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    const probe = join(dir, `.health-${process.pid}`);
    writeFileSync(probe, "");
    unlinkSync(probe);
    return true;
  } catch {
    return false;
  }
}

export function siteHealth(settings: Settings): HealthCheck[] {
  const dataDir = join(process.cwd(), "data");
  const uploads = uploadsUsage();
  const withImages = settings.projects.filter((p) => p.image).length;

  // In production the filesystem is read-only and all small documents and
 // media live in the blob store, so a read-only disk is not a failure.
 const blob = Boolean(blobToken());
 return [
 {
 label: "Settings store",
 detail: blob
 ? "Sonnet Blob · portfolio-data/"
 : writable(dataDir)
 ? "Writable · data/site.json"
 : "Not writable",
 ok: blob || writable(dataDir),
 },
 {
 label: "Image uploads",
 detail: blob
 ? "Sonnet Blob"
 : `${uploads.files} files · ${(uploads.bytes / 1024 / 1024).toFixed(1)} MB`,
 ok: blob || writable(join(process.cwd(), "public", "uploads")),
 },
 {
 label: "Visit analytics",
 detail: blob || writable(dataDir) ? "Recording" : "Not writable",
 ok: blob || writable(dataDir),
 },
    {
      label: "Admin password",
      detail: process.env.ADMIN_PASSWORD
        ? "Configured from environment"
        : "ADMIN_PASSWORD missing — admin locked",
      ok: Boolean(process.env.ADMIN_PASSWORD),
    },
    {
      label: "Public domain",
      detail: process.env.NEXT_PUBLIC_SITE_URL
        ? process.env.NEXT_PUBLIC_SITE_URL
        : "NEXT_PUBLIC_SITE_URL missing",
      ok: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
    },
    {
      label: "Business email",
      detail: settings.email,
      ok: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(settings.email),
    },
 {
 label: "Email delivery",
 detail: emailDeliveryConfigured()
 ? "Resend configured"
 : "RESEND_API_KEY and RESEND_FROM_EMAIL missing",
 ok: emailDeliveryConfigured(),
 },
    {
      label: "WhatsApp button",
      detail: settings.whatsapp
        ? `+${settings.whatsapp.replace(/[^\d]/g, "")}`
        : "Add a number to enable the floating button",
      ok: settings.whatsapp.replace(/[^\d]/g, "").length >= 7,
    },
    {
      label: "Project imagery",
      detail: `${withImages} of ${settings.projects.length} projects have an image`,
      ok: withImages === settings.projects.length,
    },
    {
      label: "Social links",
      detail:
        settings.socials.length > 0
          ? `${settings.socials.length} linked in the footer`
          : "None added yet",
      ok: settings.socials.length > 0,
    },
  ];
}
