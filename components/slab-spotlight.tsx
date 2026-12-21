"use client";

import { useEffect } from "react";

/**
 * A soft radial glow that follows the pointer across the two charcoal
 * slabs (#work and #contact). Desktop pointers only — touch devices and
 * reduced-motion users never get a listener.
 */
export function SlabSpotlight() {
  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const slabs = Array.from(
      document.querySelectorAll<HTMLElement>("#work, #contact"),
    );
    if (!slabs.length) return;

    const cleanups: Array<() => void> = [];

    for (const slab of slabs) {
      const onMove = (event: PointerEvent) => {
        const rect = slab.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        slab.style.setProperty("--mx", `${x.toFixed(2)}%`);
        slab.style.setProperty("--my", `${y.toFixed(2)}%`);
      };
      const onLeave = () => {
        slab.style.setProperty("--mx", "50%");
        slab.style.setProperty("--my", "18%");
      };

      slab.addEventListener("pointermove", onMove);
      slab.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        slab.removeEventListener("pointermove", onMove);
        slab.removeEventListener("pointerleave", onLeave);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
