import type { Metadata } from "next";
import Link from "next/link";
import { getSettings, refreshSettings } from "@/lib/settings";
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
    title: "Privacy",
    description: `What happens to the details you share with the ${site.name} studio — the short version: we use them to reply, and nothing else. A reply usually comes within ${site.replyTime}.`,
    path: "/privacy",
    keywords: keywords(
      "studio privacy",
      "data privacy",
      "khalifa privacy policy",
    ),
  });
}

export default async function PrivacyPage() {
  await refreshSettings();
  const site = getSettings();

  return (
    <section className="s-milk section words-page">
      <JsonLd
        data={webPageGraph({
          path: "/privacy",
          name: "Privacy",
          description:
            "What the studio does with the details you share, in plain language.",
          crumbs: [HOME_CRUMB, { name: "Privacy", path: "/privacy" }],
          type: "WebPage",
        })}
      />
      <div className="container words-page__inner">
        <p className="mono eyebrow">
          <Link href="/">Home</Link> — Privacy
        </p>
        <h1 className="words-page__title">
          Your details, <em>plainly.</em>
        </h1>
        <p className="words-page__lede">
          No legal theatre. If you write to this studio, here is exactly what
          happens to what you send — and what never does.
        </p>

        <div className="prose">
          <h2>What we collect</h2>
          <p>
            When you send a project brief or an enquiry, we receive the fields
            you fill in: your name, email, business name, timeline and the
            message itself. If you email us directly, we have your email
            address and whatever you write. The Words page stores what you
            submit there until we publish it — always with your say-so first.
          </p>

          <h2>What we do with it</h2>
          <p>
            We use your details to read your message and reply to it — usually
            within {site.replyTime} — and to keep a record of our
            correspondence while we work together. That is the whole job of
            the data.
          </p>

          <h2>What we never do</h2>
          <p>
            We do not sell your details, rent them out, or add you to a mailing
            list you did not ask for. There are no advertising trackers and no
            cross-site profiling on this site. The only thing stored on your
            device is your theme preference (light or dark) in your own
            browser.
          </p>

          <h2>Visits &amp; analytics</h2>
          <p>
            We keep anonymous counters — which pages are viewed, where visits
            came from — so we know what is useful. They cannot identify you
            and are never matched to the messages you send.
          </p>

          <h2>WhatsApp</h2>
          <p>
            The floating chat button opens WhatsApp directly. What travels
            from there on is governed by WhatsApp&apos;s own privacy policy,
            not ours.
          </p>

          <h2>How long we keep things</h2>
          <p>
            Enquiries stay on file as a business record. Testimonials stay
            published while they are accurate. If you would like your message
            or details deleted, write to{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a> and it will be
            done — no forms, no runaround.
          </p>

          <h2>Questions</h2>
          <p>
            Anything unclear? Ask us at{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>. A person will
            answer, usually within {site.replyTime}.
          </p>
        </div>

        <p className="words-page__note">
          Last updated December 2026. If this policy changes in a way that
          matters, we will say so here.
        </p>
      </div>
    </section>
  );
}
