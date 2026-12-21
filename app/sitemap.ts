import type { MetadataRoute } from "next";
import { getSettings, settingsUpdatedAt } from "@/lib/settings";
import { SHOWCASE_CATEGORIES } from "@/lib/showcase";
import { absoluteUrl, assetUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = getSettings();
  const builtAt = new Date();
  const settingsModified = (await settingsUpdatedAt()) ?? builtAt;

  const entries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: settingsModified,
      changeFrequency: "weekly",
      priority: 1,
      ...(site.heroImage ? { images: [assetUrl(site.heroImage)] } : {}),
    },
    {
      url: absoluteUrl("/showcase"),
      lastModified: builtAt,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...SHOWCASE_CATEGORIES.map((category) => ({
      url: absoluteUrl(`/showcase/${category.slug}`),
      lastModified: builtAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: absoluteUrl("/playground"),
      lastModified: builtAt,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/start"),
      lastModified: settingsModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/words"),
      lastModified: builtAt,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/privacy"),
      lastModified: settingsModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...site.projects.map((project) => ({
      url: absoluteUrl(`/work/${project.slug}`),
      lastModified: settingsModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      ...(project.image ? { images: [assetUrl(project.image)] } : {}),
    })),
  ];

  return entries;
}
