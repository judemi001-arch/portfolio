import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getSettings, refreshSettings } from "@/lib/settings";
import { ContactForm } from "@/components/contact-form";
import {
  HOME_CRUMB,
  keywords,
  publicMetadata,
  webPageGraph,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";

export async function generateMetadata(): Promise<Metadata> {
  await refreshSettings();
  const site = getSettings();
  return publicMetadata({
    title: "Start a project",
    description: `Tell us what you are building, what it has to do and when it needs to be live. A short reply usually comes within ${site.replyTime}.`,
    path: "/start",
    keywords: keywords(
      "project enquiry",
      "website brief",
      "digital studio contact",
      "start a website project",
    ),
  });
}

export default async function StartPage() {
  await refreshSettings();
  const site = getSettings();

  return (
    <section className="s-milk section words-page">
    <JsonLd
      data={webPageGraph({
        path: "/start",
        name: "Start a project",
        description:
          "Send a project brief to the studio and receive a short personal reply.",
        crumbs: [HOME_CRUMB, { name: "Start a project", path: "/start" }],
        type: "ContactPage",
      })}
    />
      <div className="container words-page__inner">
        <p className="mono eyebrow">
          <Link href="/">Home</Link> — Start a project
        </p>
        <h1 className="words-page__title">
          Begin with the <em>brief.</em>
        </h1>
        <p className="words-page__lede">
          Tell us what you are building, what it has to do and when it needs to
          be live. Every message is read; a short reply usually comes within{" "}
          {site.replyTime}.
        </p>

        <Suspense fallback={null}>
          <ContactForm replyTime={site.replyTime} />
        </Suspense>

        <p className="words-page__note">
          Your details are used only to reply to this enquiry.
          {site.email ? (
            <>
              {" "}
              Prefer email? <a href={`mailto:${site.email}`}>{site.email}</a>.
            </>
          ) : null}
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
