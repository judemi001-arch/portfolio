"use client";

import { useEffect, useState } from "react";

export function whatsappHref(text: string) {
  // Client-only: called from the click handler so the server and client
  // render the same static href (no hydration mismatch).
  const from =
    typeof window !== "undefined" ? window.location.href : "damshi.ng";
  const message = encodeURIComponent(`${text} Sent from ${from}`);
  return `https://wa.me/2348038273488?text=${message}`;
}

export function WhatsAppButton() {
  const [hidden, setHidden] = useState(false);

  // Never cover the contact section or the footer — the button floats out
  // of the way once either of them is on screen.
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll("#contact, footer"),
    );
    if (!targets.length) return;
    const shown = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) shown.add(entry.target);
          else shown.delete(entry.target);
        }
        setHidden(shown.size > 0);
      },
      { threshold: 0 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      className="whatsapp-float"
      data-hidden={hidden}
      href="https://wa.me/2348038273488"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      onClick={(event) => {
        // Swap in the "sent from <page>" message at activation time; the
        // server-rendered href stays static for hydration.
        event.currentTarget.href = whatsappHref("");
      }}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path
          d="M8 1.5A6.5 6.5 0 0 0 2.4 11L1.5 14.5l3.6-.9A6.5 6.5 0 1 0 8 1.5Zm0 1.6a4.9 4.9 0 0 1 4.2 7.4 4.9 4.9 0 0 1-6.5 1.6l-.4-.2-2 .5.5-1.9-.3-.4A4.9 4.9 0 0 1 8 3.1Zm-2.2 2.3c-.2 0-.5.1-.7.4-.2.3-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 3.9 3.4 1.9.7 2.3.6 2.7.6.4 0 1.3-.5 1.5-1 .2-.5.2-.9.1-1l-.6-.3-1.4-.7c-.2-.1-.3-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5l.4-.5.3-.5v-.4l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.3Z"
          fill="currentColor"
        />
      </svg>
      <span className="whatsapp-float__label">Chat on WhatsApp</span>
    </a>
  );
}
