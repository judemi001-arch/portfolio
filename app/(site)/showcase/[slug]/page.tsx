import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  SHOWCASE_CATEGORIES,
  buildCtaHref,
  findCategory,
} from "@/lib/showcase";
import {
  keywords,
  privateMetadata,
  publicMetadata,
  showcaseDetailGraph,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EcommerceSample } from "@/components/showcase/samples/ecommerce";
import { BusinessSample } from "@/components/showcase/samples/business";
import { MarketplaceSample } from "@/components/showcase/samples/oja";
import { CorporateSample } from "@/components/showcase/samples/corporate";
import { SaasSample } from "@/components/showcase/samples/saas";
import { RestaurantSample } from "@/components/showcase/samples/restaurant";
import { PortfolioSample } from "@/components/showcase/samples/portfolio";
import { RealEstateSample } from "@/components/showcase/samples/realestate";
import { CryptoSample } from "@/components/showcase/samples/crypto";
import { FashionSample } from "@/components/showcase/samples/fashion";

const SAMPLES = {
  ecommerce: EcommerceSample,
  business: BusinessSample,
  marketplace: MarketplaceSample,
  corporate: CorporateSample,
  saas: SaasSample,
  restaurant: RestaurantSample,
  portfolio: PortfolioSample,
  realestate: RealEstateSample,
  crypto: CryptoSample,
  fashion: FashionSample,
} as const;

export function generateStaticParams() {
  return SHOWCASE_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = findCategory(slug);
  if (!category) {
    return privateMetadata("Showcase example", `/showcase/${slug}`);
  }
  return publicMetadata({
    title: `${category.label} — Showcase`,
    description: `${category.description} This is a demonstration example, not a client project.`,
    path: `/showcase/${slug}`,
    keywords: keywords(
      "website showcase",
      category.label,
      category.title,
      "demonstration website",
    ),
 ogImage: null,
  });
}

export default function ShowcaseSamplePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="sample-page" />}>
      <ShowcaseSampleView params={params} />
    </Suspense>
  );
}

async function ShowcaseSampleView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = findCategory(slug);
  const Sample = SAMPLES[slug as keyof typeof SAMPLES];

  if (!category || !Sample) notFound();

  const index = SHOWCASE_CATEGORIES.indexOf(category);
  const next =
    SHOWCASE_CATEGORIES[(index + 1) % SHOWCASE_CATEGORIES.length];

  return (
    <div className="sample-page">
    <JsonLd data={showcaseDetailGraph(category)} />
      <div className="sample-chrome">
        <Link href="/showcase">← Showcase</Link>
        <span className="sample-chrome__title">
          {String(index + 1).padStart(2, "0")} · {category.label} —{" "}
          {category.brand} · demonstration site
        </span>
        <Link className="sample-chrome__build" href={buildCtaHref(category, "showcase")}>
          Build something like this <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <Sample />

      <nav className="container section" style={{ paddingBottom: 0 }} aria-label="More examples">
        <Link href={`/showcase/${next.slug}`} className="btn">
          <span>
            Next — {next.label}
          </span>
          <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </div>
  );
}
