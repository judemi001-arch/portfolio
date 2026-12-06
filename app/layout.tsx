import type { Metadata, Viewport } from "next";
import {
  Fraunces,
  IBM_Plex_Mono,
  Instrument_Serif,
  Inter_Tight,
} from "next/font/google";
import { getSettings } from "@/lib/settings";
import { absoluteUrl, keywords, siteGraph } from "@/lib/seo";
import { siteUrl } from "@/lib/url";
import { JsonLd } from "@/components/seo/json-ld";
import "./globals.css";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const serifSoft = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif-soft",
  display: "swap",
});

const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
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
  maximumScale: 1,
  userScalable: false,
};

const themeScript = `(function(){try{var r=document.documentElement;var t=localStorage.getItem("khalifa-theme");var m=window.matchMedia("(prefers-color-scheme: dark)").matches;r.dataset.theme=(t==="light"||t==="dark")?t:(m?"dark":"light");r.dataset.direction="1";}catch(e){document.documentElement.dataset.theme="light";document.documentElement.dataset.direction="1";}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = siteGraph();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-theme="light"
      data-direction="1"
      className={`${serif.variable} ${serifSoft.variable} ${sans.variable} ${mono.variable}`}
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
