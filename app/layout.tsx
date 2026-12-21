import type { Metadata, Viewport } from "next";
import { getSettings, refreshSettings } from "@/lib/settings";
import { absoluteUrl, keywords, siteGraph } from "@/lib/seo";
import { siteUrl } from "@/lib/url";
import { JsonLd } from "@/components/seo/json-ld";

// Self-hosted fonts (fontsource). Building must never depend on reaching
// fonts.googleapis.com, and these ship with font-display: swap already.
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/inter-tight/wght-italic.css";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource/instrument-serif";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  await refreshSettings();
  const site = getSettings();
  const homeTitle = `${site.name} — Independent digital studio`;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: homeTitle, template: `%s — ${site.name}` },
    description: site.description,
    applicationName: site.name,
    keywords: keywords(
      "independent digital studio",
      "premium websites",
      "product interfaces",
      "brand systems",
    ),
    referrer: "strict-origin-when-cross-origin",
    alternates: { canonical: absoluteUrl("/") },
    openGraph: {
      type: "website",
      url: absoluteUrl("/"),
      siteName: site.name,
      title: homeTitle,
      description: site.description,
      locale: "en_GB",
 images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, alt: homeTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: homeTitle,
 images: [absoluteUrl("/opengraph-image")],
      description: site.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f2ea" },
    { media: "(prefers-color-scheme: dark)", color: "#1e1e1d" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeScript = `(function(){try{var r=document.documentElement;var t=localStorage.getItem("khalifa-theme");var m=window.matchMedia("(prefers-color-scheme: dark)").matches;r.dataset.theme=(t==="light"||t==="dark")?t:(m?"dark":"light");r.dataset.direction="1";}catch(e){document.documentElement.dataset.theme="light";document.documentElement.dataset.direction="1";}})();`;

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await refreshSettings();
  const jsonLd = siteGraph();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-theme="light"
      data-direction="1"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <JsonLd data={jsonLd} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
