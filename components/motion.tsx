"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      nodes.forEach((node) => node.classList.add("data-in"));
      return;
    }

    // Reveal well before a section enters the viewport, at the first pixel
    // of intersection, so content is never gated behind slow scroll handlers.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("data-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "320px 0px 320px 0px", threshold: 0 },
    );

    // Safety net: if observation ever fails, nothing stays hidden forever.
    const failsafe = window.setTimeout(() => {
      nodes.forEach((node) => node.classList.add("data-in"));
    }, 6000);

    nodes.forEach((node) => observer.observe(node));
    return () => {
      window.clearTimeout(failsafe);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}