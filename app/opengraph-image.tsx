import { ImageResponse } from "next/og";
import { getSettings, refreshSettings } from "@/lib/settings";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Independent digital studio — design and engineering for premium brands";

export default async function Image() {
  await refreshSettings();
  const site = getSettings();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1e1e1d",
          color: "#f5f2ea",
          padding: 72,
          border: "18px solid #1e1e1d",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            letterSpacing: 6,
            color: "rgba(245,242,234,0.55)",
          }}
        >
          <span style={{ display: "flex" }}>INDEPENDENT DIGITAL STUDIO</span>
          <span style={{ display: "flex" }}>DESIGN · ENGINEERING</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              fontSize: 148,
              letterSpacing: -4,
              fontWeight: 600,
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 40,
              lineHeight: 1.25,
              maxWidth: 880,
              color: "rgba(245,242,234,0.78)",
            }}
          >
            {site.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 22,
            letterSpacing: 4,
            color: "rgba(245,242,234,0.5)",
            borderTop: "1px solid rgba(245,242,234,0.18)",
            paddingTop: 28,
          }}
        >
          <span style={{ display: "flex" }}>WEB · IDENTITY · PRODUCT</span>
          <span style={{ display: "flex" }}>{site.email}</span>
        </div>
      </div>
    ),
    size,
  );
}
