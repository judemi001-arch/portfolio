import type { Metadata } from "next";
import { getSettings, type Project, type Settings } from "@/lib/settings";
import { SHOWCASE_CATEGORIES, type ShowcaseCategory } from "@/lib/showcase";
import { siteUrl } from "@/lib/url";

export type JsonLdObject = Record<string, unknown>;
export type Breadcrumb = { name: string; path: string };

const BASE_KEYWORDS = [
  "digital studio",
  "web design",
  "web development",
  "brand identity",
  "product design",
];

const INDEXABLE_ROBOTS: NonNullable<Metadata["robots"]> = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

const PRIVATE_ROBOTS: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: false,
};

export const HOME_CRUMB: Breadcrumb = { name: "Home", path: "/" };

/** Every canonical, social URL and sitemap entry is built from the configured origin. */
export function absoluteUrl(path = "/"): string {
  const suffix = path === "/" ? "/" : `/${path.replace(/^\/+/, "")}`;
  return `${siteUrl}${suffix}`;
}

export function assetUrl(path: string): string {
  return /^https?:\/\//i.test(path) ? path : absoluteUrl(path);
}

export function keywords(...topics: string[]): string[] {
  return [...new Set([...BASE_KEYWORDS, ...topics])];
}

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  robots?: NonNullable<Metadata["robots"]>;
 ogImage?: string | null;
};

export function publicMetadata({
  title,
  description,
  path,
  keywords: pageKeywords,
  robots = INDEXABLE_ROBOTS,
 ogImage = "/opengraph-image",
}: PageMetadataOptions): Metadata {
  const site = getSettings();
  const url = absoluteUrl(path);
 const image = ogImage ? absoluteUrl(ogImage) : null;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: site.name,
    keywords: pageKeywords ?? keywords(),
    referrer: "strict-origin-when-cross-origin",
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title,
      description,
      locale: "en_GB",
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: {
     card: "summary_large_image",
     title,
     description,
     ...(image ? { images: [image] } : {}),
    },
    robots,
  };
}

export function privateMetadata(
  title: string,
  path: string,
  description?: string,
): Metadata {
  return publicMetadata({
    title,
    description: description ?? getSettings().description,
    path,
    keywords: [],
    robots: PRIVATE_ROBOTS,
  });
}

function siteOrganization(site: Settings) {
  const sameAs = site.socials
    .map((social) => social.href.trim())
    .filter((href) => /^https?:\/\//i.test(href));

  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: site.name,
    url: siteUrl,
    description: site.description,
    email: site.email,
    areaServed: "Worldwide",
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/** Site-wide graph rendered once by the root layout. */
export function siteGraph(): JsonLdObject {
  const site = getSettings();
  return {
    "@context": "https://schema.org",
    "@graph": [
      siteOrganization(site),
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: site.name,
        url: siteUrl,
        description: site.description,
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en",
      },
    ],
  };
}

export function breadcrumbList(crumbs: Breadcrumb[]): JsonLdObject {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

type WebPageOptions = {
  path: string;
  name: string;
  description: string;
  crumbs: Breadcrumb[];
  type?: "WebPage" | "ContactPage" | "CollectionPage";
  mainEntity?: JsonLdObject;
  image?: string;
};

export function webPageGraph({
  path,
  name,
  description,
  crumbs,
  type = "WebPage",
  mainEntity,
  image,
}: WebPageOptions): JsonLdObject {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    breadcrumb: breadcrumbList(crumbs),
    ...(image ? { image: assetUrl(image) } : {}),
    ...(mainEntity ? { mainEntity } : {}),
  };
}

/** Demonstration websites are described as works, never as client businesses. */
export function showcaseWork(category: ShowcaseCategory): JsonLdObject {
  const path = `/showcase/${category.slug}`;
  return {
    "@type": "CreativeWork",
    name: category.title,
    description: category.description,
    genre: category.label,
    url: absoluteUrl(path),
    creator: { "@id": `${siteUrl}/#organization` },
  };
}

export function showcaseDetailGraph(category: ShowcaseCategory): JsonLdObject {
  const path = `/showcase/${category.slug}`;
  return webPageGraph({
    path,
    name: `${category.title} — ${category.label}`,
    description: `${category.description} This is a demonstration example, not a client project.`,
    crumbs: [
      HOME_CRUMB,
      { name: "Showcase", path: "/showcase" },
      { name: category.label, path },
    ],
    mainEntity: showcaseWork(category),
  });
}

export function workProjectGraph(project: Project): JsonLdObject {
  const path = `/work/${project.slug}`;
  const url = absoluteUrl(path);
  const site = getSettings();
  return webPageGraph({
    path,
    name: project.title,
    description: project.summary || site.description,
    crumbs: [
      HOME_CRUMB,
      { name: "Work", path: "/#work" },
      { name: project.title, path },
    ],
    image: project.image || undefined,
    mainEntity: {
      "@type": "CreativeWork",
      name: project.title,
      description: project.summary || site.description,
      url,
      creator: { "@id": `${siteUrl}/#organization` },
      ...(project.discipline ? { genre: project.discipline } : {}),
      ...(project.image ? { image: assetUrl(project.image) } : {}),
    },
  });
}

export function showcaseCollectionGraph(): JsonLdObject {
  return webPageGraph({
    path: "/showcase",
    name: "Showcase",
    description: getSettings().description,
    crumbs: [HOME_CRUMB, { name: "Showcase", path: "/showcase" }],
    type: "CollectionPage",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: SHOWCASE_CATEGORIES.length,
      itemListElement: SHOWCASE_CATEGORIES.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.label,
        url: absoluteUrl(`/showcase/${category.slug}`),
      })),
    },
  });
}