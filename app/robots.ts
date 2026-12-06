import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/url";

const PRIVATE_PATHS = ["/portdevfolio", "/api/", "/preview", "/words/*"];

// Search and AI crawlers get the same policy as everyone else: public pages only.
const PUBLIC_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "YandexBot",
  "Baiduspider",
  "DuckDuckBot",
  "Slurp",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "Google-Extended",
  "PerplexityBot",
  "CCBot",
  "Amazonbot",
  "Bytespider",
  "Meta-ExternalAgent",
];

export default function robots(): MetadataRoute.Robots {
  const rule = { allow: "/", disallow: PRIVATE_PATHS };
  return {
    rules: [
      { userAgent: PUBLIC_CRAWLERS, ...rule },
      { userAgent: "*", ...rule },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
