import type { Metadata } from "next";
import { SHOWCASE_CATEGORIES } from "@/lib/showcase";
import { keywords, publicMetadata, showcaseCollectionGraph } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { ShowcaseCard } from "@/components/showcase/showcase-card";

export function generateMetadata(): Metadata {
  return publicMetadata({
    title: "Showcase",
    description: `Browse ${SHOWCASE_CATEGORIES.length} demonstration website categories — from storefronts and marketplaces to portfolios and platforms.`,
    path: "/showcase",
    keywords: keywords(
      "website showcase",
      "web design examples",
      "demonstration websites",
      "website categories",
    ),
  });
}

export default function ShowcasePage() {
  return (
    <div className="s-milk">
    <JsonLd data={showcaseCollectionGraph()} />
      <section className="section showcase-hero">
        <div className="container">
          <p className="mono eyebrow">Khalifa!! — Showcase</p>
          <h1 className="h2" style={{ marginTop: 26 }}>
            Ten kinds of website,
            <br />
            <em className="italic">one standard.</em>
          </h1>
          <p className="lede">
            A curated exhibition of the kinds of websites we build. Each
            example is a complete, single-page experience — scroll through it
            the way a visitor would. Demonstration brands, real craft.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="showcase-grid">
          {SHOWCASE_CATEGORIES.map((category, i) => (
            <ShowcaseCard key={category.slug} category={category} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
