"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { addEnquiry } from "@/lib/enquiries";
import { getSettings } from "@/lib/settings";
import { sendEnquiryEmail } from "@/lib/mail";
import { addTestimonial, updateTestimonial } from "@/lib/testimonials";

export type EnquiryState = { error?: string; sent?: boolean };

export type WordsState = {
  error?: string;
  ok?: boolean;
  editUrl?: string;
};

function text(formData: FormData, key: string, max: number) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function submitEnquiry(
  _prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  if (text(formData, "honeypot", 80)) {
    return { sent: true };
  }

  const name = text(formData, "name", 80);
  const email = text(formData, "email", 160);
  const company = text(formData, "company", 120);
  const timeline = text(formData, "timeline", 80);
  const message = text(formData, "message", 4000);

  if (name.length < 2) return { error: "Please add your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { error: "Please add an email address we can reply to." };
  }
  if (message.length < 20) {
    return {
      error: "Tell us a little more about the project — a sentence or two is enough.",
    };
  }

let enquiry;
 try {
 enquiry = addEnquiry({ name, email, company, timeline, message });
 } catch {
 return { error: "That could not be sent. Please try again in a moment." };
 }

 try {
 await sendEnquiryEmail(enquiry, getSettings().email);
 } catch (error) {
 console.error("Enquiry saved, but the email notification failed:", error);
 }

  revalidatePath("/admin");
  return { sent: true };
}

// The link is followed from wherever the person is reading right now, so it
// is built from the request rather than the production domain.
async function origin() {
  const head = await headers();
  const host = head.get("x-forwarded-host") ?? head.get("host");
  if (!host) {
    return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "";
  }
  const proto = head.get("x-forwarded-proto") ?? "http";
  return `${proto}://${host}`;
}

export async function submitTestimonial(
  _prev: WordsState,
  formData: FormData,
): Promise<WordsState> {
  if (text(formData, "honeypot", 80)) return { ok: true };

  const name = text(formData, "name", 80);
  const role = text(formData, "role", 120);
  const email = text(formData, "email", 160);
  const quote = text(formData, "quote", 800);

  if (name.length < 2) return { error: "Please add your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { error: "Please add an email address so we can confirm it is you." };
  }
  if (quote.length < 40) {
    return { error: "A few more words, please — at least a sentence." };
  }

  try {
    const { id, token } = addTestimonial({ name, role, quote, email });
    revalidatePath("/admin/testimonials");
    return { ok: true, editUrl: `${await origin()}/words/${id}?token=${token}` };
  } catch {
    return { error: "That could not be saved. Please try again in a moment." };
  }
}

export async function editTestimonial(
  _prev: WordsState,
  formData: FormData,
): Promise<WordsState> {
  const id = text(formData, "id", 40);
  const token = text(formData, "token", 80);
  const name = text(formData, "name", 80);
  const role = text(formData, "role", 120);
  const quote = text(formData, "quote", 800);

  if (name.length < 2) return { error: "Please keep your name." };
  if (quote.length < 40) {
    return { error: "A few more words, please — at least a sentence." };
  }

  if (!updateTestimonial(id, token, { name, role, quote })) {
    return {
      error:
        "These words can no longer be changed. They may already be published.",
    };
  }

  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  return { ok: true };
}
