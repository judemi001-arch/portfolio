"use client";

import { useEffect, useRef, useState } from "react";

export function HeroVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  // Kept honest by the video's own play/pause events — the effect below
  // never writes state directly, so there is no render cascade after mount.
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect the system motion preference: keep the still frame. The
    // play/pause control below can still start it on request.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.pause();
      // pause() on an already-paused video fires no event, so nudge the
      // control into showing "play" (the handler owns the state update).
      if (el.paused) el.dispatchEvent(new Event("pause"));
      return;
    }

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

  function toggle() {
    const el = ref.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster || undefined}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      />
      <button
        type="button"
        className="hero__video-toggle"
        onClick={toggle}
        aria-label={
          paused ? "Play the background film" : "Pause the background film"
        }
      >
        <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
      </button>
    </>
  );
}
