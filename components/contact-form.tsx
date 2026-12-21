
"use client";

import { useState, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useSearchParams } from "next/navigation";
import { submitEnquiry, type EnquiryState } from "@/app/(site)/actions";

const initial: EnquiryState = {};

const CARRIED_KEYS = [
  "category",
  "style",
  "palette",
  "typography",
  "hero",
  "nav",
  "buttons",
  "sections",
  "reference",
] as const;

function carriedPreferences(params: URLSearchParams): string[] {
  const lines: string[] = [];

  for (const key of CARRIED_KEYS) {
    const value = params.get(key);
    if (value) lines.push(`${key}: ${value}`);
  }

  return lines;
}

function Send() {
  const { pending } = useFormStatus();

  return (
    <button className="btn btn--solid btn--lg" type="submit" disabled={pending}>
      <span>{pending ? "Sending…" : "Send message"}</span>
      <span aria-hidden="true">↗</span>
    </button>
  );
}

export function ContactForm({
  replyTime = "two working days",
}: {
  replyTime?: string;
}) {
  const params = useSearchParams();
  const [state, action] = useActionState(submitEnquiry, initial);
  // "Send another message" dismisses the current confirmation; the next
  // submission produces a fresh state object and the confirmation returns.
  const [dismissed, setDismissed] = useState<EnquiryState | null>(null);
  const showSuccess = Boolean(state.sent) && state !== dismissed;

  const carried = carriedPreferences(params);
  const source = params.get("source") ?? "";

  const prefill = carried.length
    ? `${
        source === "playground"
          ? "I tried out some designs in your Playground and would like to discuss a similar direction:"
          : "I saw your Showcase example and would like to discuss something similar:"
      }\n\n${carried.join("\n")}\n\nAbout my project: `
    : undefined;

  if (showSuccess) {
    return (
      <div className="enquiry__done" role="status">
        <p className="mono eyebrow">Message received</p>
        <h3>Thanks for getting in touch.</h3>
        <p>
          We’ve got it — we’ll review your message and reply to your email,
          usually within {replyTime}.
        </p>
        <p className="enquiry__note">
          Need to add something?{" "}
          <button
            type="button"
            className="enquiry__again"
            onClick={() => setDismissed(state)}
          >
            Send another message
          </button>
        </p>
      </div>
    );
  }

  return (
    <form className="enquiry" action={action}>
      <div className="enquiry__row">
        <label className="enquiry__field">
          <span>Your name</span>
          <input name="name" autoComplete="name" required maxLength={80} />
        </label>

        <label className="enquiry__field">
          <span>Email address</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={160}
          />
        </label>
      </div>

      <div className="enquiry__row">
        <label className="enquiry__field">
          <span>Business name (optional)</span>
          <input name="company" autoComplete="organization" maxLength={120} />
        </label>

        <label className="enquiry__field">
          <span>When would you like to start?</span>
          <select name="timeline" defaultValue="">
            <option value="">I’m flexible</option>
            <option value="As soon as possible">As soon as possible</option>
            <option value="Within a month">Within a month</option>
            <option value="One to three months">Within 1–3 months</option>
            <option value="Later this year">Later this year</option>
          </select>
        </label>
      </div>

      <label className="enquiry__field enquiry__field--full">
        <span>Tell us about your project</span>
        <textarea
          name="message"
          rows={7}
          required
          minLength={20}
          maxLength={4000}
          defaultValue={prefill}
          placeholder="What does your business do? What would you like us to build? Tell us anything that will help us understand the project."
        />
        <small>A little detail helps us understand what you need.</small>
      </label>

      {carried.length ? (
        <p className="enquiry__note" role="note">
          Your selections from the{" "}
          {source === "playground" ? "Playground" : "Showcase"}:{" "}
          {carried.join(" · ")}. These give us an idea of your preferences;
          we can discuss the details together.
        </p>
      ) : null}

      <input
        type="text"
        name="honeypot"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="enquiry__trap"
      />

      {state.error ? (
        <p className="enquiry__error" role="alert">
          {state.error} If it keeps failing, email us directly at{" "}
          <a href="mailto:hello@damshi.ng">hello@damshi.ng</a>.
        </p>
      ) : null}

      <div className="enquiry__foot">
        <Send />
        <p className="enquiry__note">
          We’ll only use your details to respond to your message.
        </p>
      </div>
    </form>
  );
}
