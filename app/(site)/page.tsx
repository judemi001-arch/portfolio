
import type { Metadata } from "next";
import Image from "next/image";
import { StudioFallbackSlot } from "@/components/project-mocks";
import { principles, processSteps } from "@/lib/site";
import { getSettings, refreshSettings, type Project } from "@/lib/settings";
import {
  HOME_CRUMB,
  keywords,
  publicMetadata,
  webPageGraph,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { publishedTestimonials } from "@/lib/testimonials";
import { WorkIndex } from "@/components/work-index";
import { ContactForm } from "@/components/contact-form";
import { HeroVideo } from "@/components/hero-video";
import { SlabSpotlight } from "@/components/slab-spotlight";
import { StickyCta } from "@/components/sticky-cta";
import {
  ContactMascot,
  FaqMascot,
  ProcessGlyph,
  StudioMascot,
} from "@/components/mascots";

function TitleLines({ text }: { text: string }) {
  const lines = text.split("\n").filter((line) => line.trim().length > 0);

  return (
    <>
      {lines.map((line, i) => {
        const last = i === lines.length - 1 && lines.length > 1;

        return (
          <span className="line" key={`${i}-${line}`}>
            <span>{last ? <em>{line}</em> : line}</span>
          </span>
        );
      })}
    </>
  );
}

function EmphasisedHeading({ text }: { text: string }) {
  const words = text.trim().split(/\s+/);
  const last = words.pop() ?? "";

  return (
    <>
      {words.join(" ")}{" "}
      <em className="italic">{last}</em>
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  await refreshSettings();
  const site = getSettings();

  return publicMetadata({
    title: site.tagline,
    description: site.heroLede || site.description,
    path: "/",
    keywords: keywords(
      "independent digital studio",
      "website design and development",
      "web applications",
      "digital product development",
    ),
  });
}

export default async function HomePage() {
  await refreshSettings();

  const site = getSettings();
  const disciplines = site.capabilities.map((capability) => capability.title);

  const studioParagraphs = site.studioBody
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  const galleryItems: { src: string; slot: number }[] = [];

  for (const src of site.studioImages) {
    if (src) {
      galleryItems.push({ src, slot: galleryItems.length });
    }
  }

  while (galleryItems.length < 3) {
    galleryItems.push({ src: "", slot: galleryItems.length });
  }

  const projects: Project[] = site.projects;
  const words = await publishedTestimonials();

  // Section numbers follow what actually renders: the Words block is
  // conditional, so hard-coded numbers would skip ahead without it.
  let sectionNo = 0;
  const eyebrow = (label: string) =>
    `${String(++sectionNo).padStart(2, "0")} — ${label}`;

  return (
    <div id="top">
      <JsonLd
        data={webPageGraph({
          path: "/",
          name: site.tagline,
          description: site.description,
        crumbs: [HOME_CRUMB],
        image: site.heroImage || undefined,
      })}
    />

    <SlabSpotlight />
    <StickyCta />

      <section className="hero s-ink" aria-labelledby="hero-title">
        <div className="hero__scene" aria-hidden="true" />

        {site.heroImage ? (
          <div
            className="hero__backdrop"
            style={{ backgroundImage: `url(${site.heroImage})` }}
            aria-hidden="true"
          />
        ) : null}

        <div className="hero__inner container">
          <div className="hero__grid">
            <div className="hero__copy">
              <p className="mono hero__eyebrow">{site.eyebrow}</p>

              <h1 className="hero__title" id="hero-title">
                <TitleLines text={site.heroTitle} />
              </h1>

              <div className="hero__body">
                <p>{site.heroLede}</p>

                <a className="btn" href="#contact">
                  <span>Start a conversation</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="hero__art" aria-hidden="true">
              <div
                className="hero__frame"
                data-media={site.heroVideo ? "film" : "still"}
              >
                {site.heroVideo ? (
                  <HeroVideo
                    src={site.heroVideo}
                    poster={site.heroImage}
                  />
                ) : site.heroImage ? (
                  <Image
                    src={site.heroImage}
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                ) : (
                  <div className="study study--1" />
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="hero__foot">
          <div className="container">
            <dl className="hero__meta">
              <dt>Our work</dt>
              <dd>Websites · Software · Identity</dd>
            </dl>

            <dl className="hero__meta">
              <dt>Based</dt>
              <dd>{site.location}</dd>
            </dl>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((group) => (
            <div className="marquee__group" key={group}>
              {disciplines.map((item) => (
                <span className="marquee__item" key={`${group}-${item}`}>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section
        className="s-milk section"
        id="studio"
        aria-labelledby="studio-title"
      >
        <div className="container studio__grid">
          <div className="studio__sticky">
            <p className="mono eyebrow" data-reveal>
              {eyebrow("About")}
            </p>

            <div className="studio__mascot" aria-hidden="true" data-reveal>
              <StudioMascot />
            </div>
          </div>

          <div>
            <h2 className="studio__statement" id="studio-title" data-reveal>
              <EmphasisedHeading text={site.studioTitle} />
            </h2>

            <div className="studio__cols">
              {studioParagraphs.map((paragraph, i) => (
                <p
                  key={i}
                  data-reveal
                  style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              className={`studio__gallery studio__gallery--${galleryItems.length}`}
            >
              {galleryItems.map(({ src, slot }) => (
                <figure
                  className="studio__figure"
                  data-reveal
                  key={src || `fallback-${slot}`}
                >
                  {src ? (
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="(max-width: 900px) 100vw, 33vw"
                    />
                  ) : (
                    <StudioFallbackSlot slot={slot} />
                  )}

                  <span className="mono studio__figure__index">
                    {String(slot + 1).padStart(2, "0")}
                  </span>
                </figure>
              ))}
            </div>

            <div className="principles">
              {principles.map((principle, i) => (
                <div
                  className="principle"
                  key={principle.title}
                  data-reveal
                  style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
                >
                  <span className="mono principle__index">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <h3>{principle.title}</h3>
                  <p>{principle.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="s-ink section"
        id="work"
        aria-labelledby="work-title"
      >
        <i className="edge-line" aria-hidden="true" data-reveal />
        <div className="container">
          <div className="work__head">
            <div data-reveal>
              <p className="mono eyebrow" style={{ marginBottom: 26 }}>
                {eyebrow("Selected work")}
              </p>

              <h2 className="h2" id="work-title">
                <EmphasisedHeading text={site.workTitle} />
              </h2>
            </div>

            {site.workNote ? (
              <p className="work__note" data-reveal>
                {site.workNote}
              </p>
            ) : null}
          </div>

          <WorkIndex items={projects} />
        </div>
      </section>

      {words.length > 0 ? (
        <section
          className="s-milk section words"
          id="words"
          aria-labelledby="words-title"
        >
          <div className="container">
            <div className="words__head">
              <p className="mono eyebrow" data-reveal>
                {eyebrow("From our clients")}
              </p>

              <h2 className="h2" id="words-title" data-reveal>
                A few kind <em className="italic">words.</em>
              </h2>
            </div>

            <div className="words__grid">
              {words.map((word, i) => (
                <figure
                  className="words__item"
                  key={word.id}
                  data-reveal
                  style={{ "--d": `${(i % 3) * 70}ms` } as React.CSSProperties}
                >
                  <blockquote>{word.quote}</blockquote>

                  <figcaption>
                    <strong>{word.name}</strong>
                    {word.role ? <span>{word.role}</span> : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section
        className="s-ink section"
        id="capabilities"
        aria-labelledby="capabilities-title"
      >
        <div className="container">
          <div className="cap__head">
            <p className="mono eyebrow" data-reveal>
              {eyebrow("What we do")}
            </p>

            <div>
              <h2 className="h2" id="capabilities-title" data-reveal>
                What we <em className="italic">do.</em>
              </h2>

              <p className="cap__intro" data-reveal style={{ marginTop: 28 }}>
                {site.capabilitiesIntro}
              </p>
            </div>
          </div>

          <div className="cap__list">
            {site.capabilities.map((cap, i) => (
              <div
                className="cap-row"
                key={`${cap.title}-${i}`}
                data-reveal
                style={{ "--d": `${i * 50}ms` } as React.CSSProperties}
              >
                <span className="cap-row__index">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3 className="cap-row__title">{cap.title}</h3>
                <p className="cap-row__copy">{cap.copy}</p>

                <span className="cap-row__arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            ))}
          </div>

          <div className="philosophy">
            <p className="mono eyebrow" data-reveal>
              Our approach
            </p>

            <blockquote className="philosophy__quote" data-reveal>
              A website should look good, make sense to use and do what your
              business needs it to do.
            </blockquote>
          </div>
        </div>
      </section>

      <section
        className="s-milk section"
        id="engagements"
        aria-labelledby="engagements-title"
      >
        <div className="container">
          <div className="process__head">
            <div data-reveal>
              <p className="mono eyebrow" style={{ marginBottom: 26 }}>
                {eyebrow("Ways we can help")}
              </p>

              <h2 className="h2" id="engagements-title">
                What we can <em className="italic">build.</em>
              </h2>
            </div>

            <p className="small" style={{ maxWidth: 340 }} data-reveal>
              {site.engagementsIntro}
            </p>
          </div>

          <div className="engagements">
            {site.engagements.map((item, i) => (
              <article
                className="engagement"
                key={item.title}
                data-reveal
                style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
              >
                <span className="engagement__index mono">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3>{item.title}</h3>
                <p>{item.copy}</p>

                <span className="engagement__meta mono">
                  {item.detail}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="s-ink section"
        id="process"
        aria-labelledby="process-title"
      >
        <div className="container">
          <div className="process__head">
            <div data-reveal>
              <p className="mono eyebrow" style={{ marginBottom: 26 }}>
                {eyebrow("The process")}
              </p>

              <h2 className="h2" id="process-title">
                From first conversation to <em className="italic">launch.</em>
              </h2>
            </div>

            <p className="small" style={{ maxWidth: 320 }} data-reveal>
              We keep you involved throughout the project. You’ll know what
              we’re working on, when we need your input and what comes next.
            </p>
          </div>

          <div className="process__grid">
            {processSteps.map((step, i) => (
              <div
                className="process-step"
                key={step.index}
                data-reveal
                style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
              >
                <span className="process-step__index">{step.index}</span>
                <span
                  className="process-step__glyph"
                  aria-hidden="true"
                  style={{ "--gd": `${420 + i * 140}ms` } as React.CSSProperties}
                >
                  <ProcessGlyph kind={i} />
                </span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="s-milk section"
        id="faq"
        aria-labelledby="faq-title"
      >
        <div className="container faq">
          <div className="faq__head">
            <p className="mono eyebrow" data-reveal>
              {eyebrow("Common questions")}
            </p>

            <h2 className="h2" id="faq-title" data-reveal>
              Good to <em className="italic">know.</em>
            </h2>

            <p className="small faq__intro" data-reveal>
              {site.faqsIntro}
            </p>

            <div className="faq__mascot" aria-hidden="true" data-reveal>
              <FaqMascot />
            </div>
          </div>

          <div className="faq__list">
            {site.faqs.map((item) => (
              <details className="faq__item" key={item.q}>
                <summary>
                  <span>{item.q}</span>
                  <span className="faq__sign" aria-hidden="true" />
                </summary>

                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        className="s-ink section cta"
        id="contact"
        aria-labelledby="cta-title"
      >
        <i className="edge-line" aria-hidden="true" data-reveal />
        <div className="container cta__inner">
          <div className="cta__intro">
            <p className="mono eyebrow" data-reveal>
              {eyebrow("Get in touch")}
            </p>

            <h2 className="cta__title" id="cta-title" data-reveal>
              <EmphasisedHeading text={site.ctaTitle} />
            </h2>

            <p className="cta__note" data-reveal>
              {site.ctaNote}
            </p>

            <div className="cta__mascot" aria-hidden="true" data-reveal>
              <ContactMascot />
            </div>
          </div>

          <div className="cta__panel" data-reveal>
            <ContactForm replyTime={site.replyTime} />
          </div>

          <div className="cta__meta">
            <a href={`mailto:${site.email}`}>{site.email}</a>

            {site.phone ? (
              <a href={`tel:${site.phone.replace(/\s+/g, "")}`}>
                {site.phone}
              </a>
            ) : null}

            <span className="mono">{site.location}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
