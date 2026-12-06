"use client";

import { useEffect, useRef } from "react";

export function HeroVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    const play = () => {
      el.play().catch(() => {});
    };
    play();
    // Some phones only allow playback after the first touch.
    document.addEventListener("pointerdown", play, { once: true });
    document.addEventListener("touchstart", play, { once: true });
    return () => {
      document.removeEventListener("pointerdown", play);
      document.removeEventListener("touchstart", play);
    };
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster || undefined}
      muted
      loop
      autoPlay
      playsInline
      preload="auto"
      aria-hidden="true"
    />
  );
}
