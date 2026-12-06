"use client";

import { useActionState } from "react";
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
      <span>{pending ? "Sending…" : "Send enquiry"}</span>
      <span aria-hidden="true">↗</span>
    </button>
  );
}

export function ContactForm() {
  const params = useSearchParams();
  const [state, action] = useActionState(submitEnquiry, initial);

  const carried = carriedPreferences(params);
  const source = params.get("source") ?? "";
  const prefill = carried.length
    ? `${
        source === "playground"
          ? "I explored designs in your Playground and would like something in this direction:"
          : "I saw the Showcase example and would like something in this direction:"
      }\n\n${carried.join("\n")}\n\nAbout my project: `
    : undefined;

  if (state.sent) {
    return (
      <div className="enquiry__done" role="status">
        <p className="mono eyebrow">Received</p>
        <h3>Thank you — that is with us now.</h3>
        <p>
          We read every enquiry ourselves and reply to the address you gave,
          usually within two working days.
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
          <span>Email</span>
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
          <span>Company or organisation</span>
          <input name="company" autoComplete="organization" maxLength={120} />
        </label>
        <label className="enquiry__field">
          <span>Ideal timeline</span>
          <select name="timeline" defaultValue="">
            <option value="">Not decided yet</option>
            <option value="As soon as possible">As soon as possible</option>
            <option value="Within a month">Within a month</option>
            <option value="One to three months">One to three months</option>
            <option value="Later this year">Later this year</option>
          </select>
        </label>
      </div>

      <label className="enquiry__field enquiry__field--full">
        <span>About the project</span>
        <textarea
          name="message"
          rows={7}
          required
          minLength={20}
          maxLength={4000}
          defaultValue={prefill}
      placeholder="What you are building, who it is for, what it needs to do and anything else we should know."
        />
        <small>As much detail as you like — up to 4,000 characters.</small>
 </label>

      {carried.length ? (
        <p className="enquiry__note" role="note">
          Carried from the {source === "playground" ? "Playground" : "Showcase"}: {" "} 
          {carried.join(" · ")}. Creative preferences, not a specification.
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
          {state.error}
        </p>
      ) : null}

      <div className="enquiry__foot">
        <Send />
        <p className="enquiry__note">
          Your details are used only to reply to this enquiry.
        </p>
      </div>
    </form>
  );
}
