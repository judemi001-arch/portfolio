
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    let observer: IntersectionObserver | undefined;
    let failsafe: number | undefined;

    // Wait until the browser has completed the current rendering cycle.
    // This avoids changing React-managed classes during initial hydration.
    const frame = window.requestAnimationFrame(() => {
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

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).classList.add("data-in");
              observer?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "320px 0px 320px 0px", threshold: 0 },
      );

      nodes.forEach((node) => observer?.observe(node));

      failsafe = window.setTimeout(() => {
        nodes.forEach((node) => node.classList.add("data-in"));
      }, 6000);
    });

    return () => {
      window.cancelAnimationFrame(frame);

      if (failsafe !== undefined) {
        window.clearTimeout(failsafe);
      }

      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
