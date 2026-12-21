import type { Metadata } from "next";
import Link from "next/link";
import { WordsForm } from "@/components/words-form";
import {
  HOME_CRUMB,
  keywords,
  publicMetadata,
  webPageGraph,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { WordsMascot } from "@/components/mascots";

export function generateMetadata(): Metadata {
  return publicMetadata({
    title: "Add your words",
    description:
      "If we have worked together, you can send a few words about it. Nothing is published until we have read it and confirmed it with you.",
    path: "/words",
    keywords: keywords(
      "client feedback",
      "testimonial submission",
      "studio feedback",
      "words from collaborators",
    ),
  });
}

export default function WordsPage() {
  return (
    <section className="s-milk section words-page">
    <JsonLd
      data={webPageGraph({
        path: "/words",
        name: "Add your words",
        description:
          "A form for collaborators to submit words about working with the studio, subject to review and approval.",
        crumbs: [HOME_CRUMB, { name: "Words", path: "/words" }],
      })}
    />
      <div className="container words-page__inner">
        <p className="mono eyebrow">Words</p>
        <h1 className="words-page__title">
          Say it in your <em>own words.</em>
        </h1>
        <p className="words-page__lede">
          If we have worked together, a few honest sentences are worth more than
          any badge. Send yours below — we read every one, and nothing appears
          on the site until you have seen it back and agreed.
        </p>

        <div className="words-page__mascot" aria-hidden="true">
          <WordsMascot />
        </div>

        <WordsForm />

        <p className="words-page__note">
          Once published, words stay as they are — so read yours once more
          before you send.
        </p>

        <div className="page-back">
          <Link className="btn" href="/">
            <span>Back to home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
