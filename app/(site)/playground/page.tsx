import type { Metadata } from "next";
import Link from "next/link";
import { Playground } from "@/components/playground/playground";
import {
  HOME_CRUMB,
  keywords,
  publicMetadata,
  webPageGraph,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";

export function generateMetadata(): Metadata {
  return publicMetadata({
    title: "Playground",
    description:
      "Explore visual directions, experiment with design choices and see your next digital experience take shape live.",
    path: "/playground",
    keywords: keywords(
      "design playground",
      "visual exploration",
      "interactive design preview",
      "website directions",
    ),
  });
}

export default function PlaygroundPage() {
  return (
    <div className="pg-page">
    <JsonLd
      data={webPageGraph({
        path: "/playground",
        name: "Playground",
        description:
          "An interactive space to explore visual directions and design choices for a digital experience.",
        crumbs: [HOME_CRUMB, { name: "Playground", path: "/playground" }],
      })}
    />
      <header className="pg-page__head">
        <div className="container">
          <p className="mono eyebrow">
            <Link href="/">Home</Link> — Playground
          </p>
          <h1 className="h2" style={{ marginTop: 22 }}>
            Play with <em className="italic">possibilities.</em>
          </h1>
          <p className="lede" style={{ marginTop: 20 }}>
            Try different looks for your website. Tap an option and watch the
            preview change. When you find one you like, take it to the project
            form.
          </p>
        </div>
      </header>

      <Playground />
    </div>
  );
}
