import type { Enquiry } from "@/lib/enquiries";
import { readDoc, writeDoc } from "@/lib/json-doc";

const RESEND_EMAILS_URL = "https://api.resend.com/emails";

// Outcome of the most recent notification attempt, surfaced in the owner
// console so a broken Resend key never silently eats enquiries.
export type MailLog = { ok: boolean; at: string; error?: string };

const MAIL_LOG_DOC = "mail-log.json";

export async function recordMailFailure(error: unknown): Promise<void> {
  await writeDoc(MAIL_LOG_DOC, {
    ok: false,
    at: new Date().toISOString(),
    error: String(error instanceof Error ? error.message : error).slice(0, 300),
  });
}

export async function recordMailSuccess(): Promise<void> {
  await writeDoc(MAIL_LOG_DOC, { ok: true, at: new Date().toISOString() });
}

export async function getMailLog(): Promise<MailLog | null> {
  return readDoc<MailLog | null>(MAIL_LOG_DOC, () => null);
}

export function emailDeliveryConfigured() {
 return Boolean(
 process.env.RESEND_API_KEY?.trim() && process.env.RESEND_FROM_EMAIL?.trim(),
 );
}

function escapeHtml(value: string) {
 return value
 .replace(/&/g, "&amp;")
 .replace(/</g, "&lt;")
 .replace(/>/g, "&gt;")
 .replace(/"/g, "&quot;")
 .replace(/'/g, "&#39;");
}

export async function sendEnquiryEmail(enquiry: Enquiry, recipient: string) {
 const apiKey = process.env.RESEND_API_KEY?.trim();
 const from = process.env.RESEND_FROM_EMAIL?.trim();

 if (!apiKey || !from || !recipient) {
 throw new Error("Email delivery is not configured");
 }

 const subject = `New project enquiry — ${enquiry.name}`;
 const text = [
 `Name: ${enquiry.name}`,
 `Email: ${enquiry.email}`,
 `Company: ${enquiry.company || "—"}`,
 `Timeline: ${enquiry.timeline || "—"}`,
 "",
 enquiry.message,
 ].join("\n");
 const html = `
 <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1e1e1d">
 <h2>New project enquiry</h2>
 <p><strong>Name:</strong> ${escapeHtml(enquiry.name)}<br>
 <strong>Email:</strong> ${escapeHtml(enquiry.email)}<br>
 <strong>Company:</strong> ${escapeHtml(enquiry.company || "—")}<br>
 <strong>Timeline:</strong> ${escapeHtml(enquiry.timeline || "—")}</p>
 <p>${escapeHtml(enquiry.message).replace(/\n/g, "<br>")}</p>
 </div>`;

 const response = await fetch(RESEND_EMAILS_URL, {
 method: "POST",
 headers: {
 Authorization: `Bearer ${apiKey}`,
 "Content-Type": "application/json",
 },
 body: JSON.stringify({
 from,
 to: [recipient],
 reply_to: enquiry.email,
 subject,
 text,
 html,
 }),
 signal: AbortSignal.timeout(10_000),
 });

 if (!response.ok) {
 const detail = (await response.text().catch(() => "")).slice(0, 200);
 throw new Error(`Resend returned ${response.status}${detail ? `: ${detail}` : ""}`);
 }
}
