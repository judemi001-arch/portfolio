import { ImageResponse } from "next/og";
import { getSettings, refreshSettings } from "@/lib/settings";
import { findCategory, SHOWCASE_CATEGORIES } from "@/lib/showcase";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Studio showcase example";

export function generateStaticParams() {
  return SHOWCASE_CATEGORIES.map((category) => ({ slug: category.slug }));
}

function readableInk(hex: string) {
  const raw = hex.replace("#", "");
  const full = raw.length === 3 ? raw.replace(/(.)/g, "$1$1") : raw;
  const red = parseInt(full.slice(0, 2), 16);
  const green = parseInt(full.slice(2, 4), 16);
  const blue = parseInt(full.slice(4, 6), 16);
  return (red * 299 + green * 587 + blue * 114) / 1000 > 145
    ? "#111417"
    : "#f7f5ee";
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = findCategory(slug);
  if (!category) return new Response("Not found", { status: 404 });

  await refreshSettings();
  const site = getSettings();
  const [background, accent, detail] = category.swatch;
  const ink = readableInk(background);
  const muted =
    ink === "#111417"
      ? "rgba(17,20,23,0.62)"
      : "rgba(247,245,238,0.62)";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background,
          color: ink,
          padding: 68,
          border: `16px solid ${accent}`,
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 21,
            letterSpacing: 5,
            color: muted,
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                width: 14,
                height: 14,
                marginRight: 16,
                background: detail,
              }}
            />
            <span style={{ display: "flex" }}>
              {site.name.toUpperCase()} · SHOWCASE
            </span>
          </div>
          <span style={{ display: "flex" }}>
            {category.label.toUpperCase()}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            width: "100%",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 88,
              height: 8,
              marginBottom: 32,
              background: accent,
            }}
          />
          <div
            style={{
              display: "flex",
              width: "100%",
              fontSize: 90,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 1.05,
            }}
          >
            {category.title}
          </div>
          <div
            style={{
              display: "flex",
              width: 950,
              marginTop: 26,
              fontSize: 29,
              lineHeight: 1.35,
              color: muted,
            }}
          >
            {category.description}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: "100%",
            alignItems: "flex-end",
            justifyContent: "space-between",
            paddingTop: 24,
            borderTop: `1px solid ${muted}`,
          }}
        >
          <span style={{ display: "flex", fontSize: 23, color: accent }}>
            {category.brand} · demonstration
          </span>
          <span
            style={{
              display: "flex",
              fontSize: 19,
              letterSpacing: 3,
              color: muted,
            }}
          >
            WEB · IDENTITY · PRODUCT
          </span>
        </div>
      </div>
    ),
    size,
  );
}