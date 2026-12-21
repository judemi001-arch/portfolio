import type { MetadataRoute } from "next";
import { getSettings, refreshSettings } from "@/lib/settings";
import { absoluteUrl } from "@/lib/seo";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  await refreshSettings();
  const site = getSettings();
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: absoluteUrl("/"),
    scope: absoluteUrl("/"),
    display: "standalone",
    background_color: "#1e1e1d",
    theme_color: "#1e1e1d",
    lang: "en",
    dir: "ltr",
    categories: ["business", "productivity"],
    icons: [
      {
        src: absoluteUrl("/favicon.svg"),
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
