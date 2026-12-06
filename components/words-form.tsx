"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import {
  editTestimonial,
  submitTestimonial,
  type WordsState,
} from "@/app/(site)/actions";
import { copyText } from "@/lib/clipboard";

const initial: WordsState = {};

function Send({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn--solid btn--lg enquiry__submit" type="submit" disabled={pending}>
      <span>{pending ? "Sending…" : label}</span>
      <span aria-hidden="true">↗</span>
    </button>
  );
}

function EditLink({ url }: { url: string }) {
 const [copied, setCopied] = useState(false);
 const [failed, setFailed] = useState(false);
 const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

 useEffect(() => () => {
 if (timer.current) clearTimeout(timer.current);
 }, []);

 async function copy() {
 const ok = await copyText(url);
 setCopied(ok);
 setFailed(!ok);
 if (timer.current) clearTimeout(timer.current);
 timer.current = setTimeout(() => {
 setCopied(false);
 setFailed(false);
 }, 3200);
 }

 return (
 <div className="words__link">
 <p className="words__link-label">Your private link</p>
 <code>{url}</code>
 <button className="btn" type="button" onClick={copy}>
 <span>{copied ? "Copied" : failed ? "Select the link above to copy" : "Copy link"}</span>
 </button>
 <p className="words__link-status" role="status" aria-live="polite">
 {copied ? "Copied to your clipboard." : failed ? "Copying was blocked. Long-press the link above instead." : ""}
 </p>
 </div>
 );
}

export function WordsForm() {
  const [state, action] = useActionState(submitTestimonial, initial);

  if (state.ok) {
    return (
      <div className="enquiry__done" role="status">
        <p className="mono eyebrow">Received</p>
        <h3>Thank you — your words are with us.</h3>
        <p>
          Nothing appears on the site until we have read it and confirmed it
          with you. Keep the link below if you want to change a word before then.
        </p>
        {state.editUrl ? <EditLink url={state.editUrl} /> : null}
        <p className="words__permanent">
          Once published, the words stay as they are.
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

      <label className="enquiry__field enquiry__field--full">
        <span>Company or role</span>
        <input name="role" maxLength={120} placeholder="Optional" />
      </label>

      <label className="enquiry__field enquiry__field--full">
        <span>Your words</span>
        <textarea
          name="quote"
          rows={6}
          required
          minLength={40}
          maxLength={800}
          placeholder="What it was like working with us, and what changed."
        />
        <small>Up to 800 characters. We only publish words you approve.</small>
      </label>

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
        <Send label="Send your words" />
        <p className="enquiry__note">
          Your email is used only to confirm the words are yours.
        </p>
      </div>
    </form>
  );
}

export function WordsEdit({
  id,
  token,
  name,
  role,
  quote,
  published,
}: {
  id: string;
  token: string;
  name: string;
  role: string;
  quote: string;
  published: boolean;
}) {
  const [state, action] = useActionState(editTestimonial, initial);

  if (published) {
    return (
      <div className="enquiry__done" role="status">
        <p className="mono eyebrow">Published</p>
        <h3>Your words are live.</h3>
        <p>
          They have been published and are now permanent. If something must
          change, write to us and we will handle it by hand.
        </p>
      </div>
    );
  }

  if (state.ok) {
    return (
      <div className="enquiry__done" role="status">
        <p className="mono eyebrow">Saved</p>
        <h3>Your words are updated.</h3>
        <p>
          Nothing is public yet. We will confirm with you before anything is
          published.
        </p>
      </div>
    );
  }

  return (
    <form className="enquiry" action={action}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="token" value={token} />

      <div className="enquiry__row">
        <label className="enquiry__field">
          <span>Your name</span>
          <input name="name" defaultValue={name} required maxLength={80} />
        </label>
        <label className="enquiry__field">
          <span>Company or role</span>
          <input name="role" defaultValue={role} maxLength={120} />
        </label>
      </div>

      <label className="enquiry__field enquiry__field--full">
        <span>Your words</span>
        <textarea
          name="quote"
          defaultValue={quote}
          rows={6}
          required
          minLength={40}
          maxLength={800}
        />
      </label>

      {state.error ? (
        <p className="enquiry__error" role="alert">
          {state.error}
        </p>
      ) : null}

      <div className="enquiry__foot">
        <Send label="Save changes" />
        <p className="enquiry__note">
          Changes are possible until the words are published.
        </p>
      </div>
    </form>
  );
}
