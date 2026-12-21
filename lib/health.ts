import { existsSync, mkdirSync, readdirSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { blobToken } from "@/lib/storage";
import { emailDeliveryConfigured, getMailLog } from "@/lib/mail";
import { hasStoredPassword } from "@/lib/admin-credentials";
import type { Settings } from "@/lib/settings";

export type HealthCheck = {
  label: string;
  detail: string;
  ok: boolean;
};

/**
 * Media usage. In production the pictures and film live in the blob store
 * (everything outside `portfolio-data/`); locally they are in public/uploads.
 */
export async function uploadsUsage(): Promise<{ files: number; bytes: number }> {
  const token = blobToken();
  if (token) {
    try {
      const { list } = await import("@vercel/blob");
      let files = 0;
      let bytes = 0;
      let cursor: string | undefined;
      do {
        const page = await list({ token, limit: 100, cursor });
        for (const blob of page.blobs) {
          if (blob.pathname.startsWith("portfolio-data/")) continue;
          files += 1;
          bytes += blob.size;
        }
        cursor = page.hasMore ? page.cursor : undefined;
      } while (cursor);
      return { files, bytes };
    } catch {}
  }
  const dir = join(process.cwd(), "public", "uploads");
  try {
    const local = readdirSync(dir);
    let bytes = 0;
    for (const file of local) {
      try {
        bytes += statSync(join(dir, file)).size;
      } catch {}
    }
    return { files: local.length, bytes };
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

export async function siteHealth(settings: Settings): Promise<HealthCheck[]> {
  const dataDir = join(process.cwd(), "data");
  const uploads = await uploadsUsage();
  const withImages = settings.projects.filter((p) => p.image).length;
  const storedPassword = await hasStoredPassword();
  const mailLog = await getMailLog();

  // In production the filesystem is read-only and all small documents and
 // media live in the blob store, so a read-only disk is not a failure.
 const blob = Boolean(blobToken());
 return [
 {
 label: "Settings store",
 detail: blob
 ? "Vercel Blob · portfolio-data/"
 : writable(dataDir)
 ? "Writable · data/site.json"
 : "Not writable",
 ok: blob || writable(dataDir),
 },
 {
 label: "Image uploads",
 detail: blob
 ? "Vercel Blob"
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
      detail: storedPassword
        ? "Set (console override or environment)"
        : process.env.ADMIN_PASSWORD
          ? "Configured from environment"
          : "ADMIN_PASSWORD missing — admin locked",
      ok: storedPassword || Boolean(process.env.ADMIN_PASSWORD),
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
 detail: !emailDeliveryConfigured()
 ? "RESEND_API_KEY and RESEND_FROM_EMAIL missing"
 : mailLog && !mailLog.ok
   ? `Last notification failed ${mailLog.at.slice(0, 10)}${mailLog.error ? ` — ${mailLog.error}` : ""}`
   : mailLog?.ok
     ? "Resend configured · last notification delivered"
     : "Resend configured",
 ok: emailDeliveryConfigured() && !(mailLog && !mailLog.ok),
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
