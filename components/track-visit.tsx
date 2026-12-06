"use client";

import { useEffect } from "react";

export function TrackVisit() {
  useEffect(() => {
    const key = "khalifa-visit";
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      return;
    }

    fetch("/api/visit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        path: window.location.pathname,
        referrer: document.referrer,
      }),
      keepalive: true,
    }).catch(() => {});
  }, []);

  return null;
}
