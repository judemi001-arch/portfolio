import { cloneElement } from "react";
import {
  PALETTES,
  type DesignPrefs,
} from "@/lib/playground";

const STATS = [
  { value: "120+", label: "Projects delivered" },
  { value: "14", label: "Design awards" },
  { value: "9", label: "Countries" },
];

const SERVICES = [
  { n: "01", title: "Brand identity", copy: "Naming, marks and systems that hold across every touchpoint." },
  { n: "02", title: "Web design", copy: "Sites designed and engineered as one, from first sketch to launch." },
  { n: "03", title: "Art direction", copy: "Photography, motion and campaign worlds with a consistent voice." },
];

const GALLERY = [
  { title: "Alder House", art: "linear-gradient(150deg, var(--pv-accent), color-mix(in srgb, var(--pv-accent) 40%, var(--pv-fg)))" },
  { title: "Northlight", art: "linear-gradient(150deg, color-mix(in srgb, var(--pv-accent) 55%, var(--pv-bg)), var(--pv-fg))" },
  { title: "Terrace One", art: "linear-gradient(150deg, var(--pv-muted), var(--pv-accent))" },
  { title: "Studio Kiln", art: "linear-gradient(200deg, var(--pv-fg), color-mix(in srgb, var(--pv-accent) 60%, var(--pv-fg)))" },
];

const WORDS = [
  { quote: "They understood the business before touching the design. The site pays for itself.", who: "E. Marsh, Founder" },
  { quote: "The most considered studio we've worked with — every detail earned its place.", who: "J. Okafor, CMO" },
];

function Hero({ prefs }: { prefs: DesignPrefs }) {
  const kicker = <p className="pv-kicker">Studio Alder — Design practice</p>;
  const title = <h1>Design that means <em>something.</em></h1>;
  const lede = (
    <p className="pv-lede">
      We are a design practice building brands, websites and campaigns for
      companies with something real to say.
    </p>
  );
  const actions = (
    <div className="pv-hero__actions">
      <a className="pv-btn" href="#pv-contact">Start a project</a>
      <a className="pv-btn pv-btn--ghost" href="#pv-services">Our work</a>
    </div>
  );

  switch (prefs.hero) {
    case "centred":
      return (
        <section className="pv-hero pv-hero--centred">
          {kicker}
          {title}
          {lede}
          {actions}
        </section>
      );
    case "editorial":
      return (
        <section className="pv-hero pv-hero--editorial">
          {kicker}
          <h1 className="pv-hero__huge">
            Design<br />that <em>means</em><br />something.
          </h1>
          <div className="pv-hero__editorial-foot">
            {lede}
            {actions}
          </div>
        </section>
      );
    case "image-led":
      return (
        <section className="pv-hero pv-hero--image">
          <div className="pv-hero__image" aria-hidden="true" />
          <div className="pv-hero__image-copy">
            {kicker}
            {title}
            {lede}
            {actions}
          </div>
        </section>
      );
    case "full-width":
      return (
        <section className="pv-hero pv-hero--full">
          <h1>Design that means something.</h1>
          <div className="pv-hero__full-foot">
            {lede}
            {actions}
          </div>
        </section>
      );
    case "asymmetric":
      return (
        <section className="pv-hero pv-hero--asym">
          <div className="pv-hero__asym-copy">
            {kicker}
            {title}
            {lede}
            {actions}
          </div>
          <div className="pv-hero__asym-art" aria-hidden="true" />
        </section>
      );
    case "split":
    default:
      return (
        <section className="pv-hero pv-hero--split">
          <div className="pv-hero__split-copy">
            {kicker}
            {title}
            {lede}
            {actions}
          </div>
          <div className="pv-hero__art" aria-hidden="true" />
        </section>
      );
  }
}

function Nav({ prefs }: { prefs: DesignPrefs }) {
  const links = (
    <nav className="pv-nav" aria-label="Preview site">
      <a href="#pv-about">About</a>
      <a href="#pv-services">Services</a>
      <a href="#pv-gallery">Work</a>
      <a href="#pv-contact">Contact</a>
    </nav>
  );

  switch (prefs.nav) {
    case "centred":
      return (
        <header className="pv-head pv-head--centred">
          <span className="pv-logo">Alder<span aria-hidden="true">.</span></span>
          {links}
          <a className="pv-btn pv-btn--sm pv-nav__cta" href="#pv-contact">Enquire</a>
        </header>
      );
    case "underline":
      return (
        <header className="pv-head pv-head--minimal">
          <span className="pv-logo">Alder.</span>
          {links}
        </header>
      );
    case "boxed":
      return (
        <header className="pv-head pv-head--boxed">
          <span className="pv-logo">Alder.</span>
          <div className="pv-head__right">
            {links}
            <a className="pv-btn pv-btn--sm" href="#pv-contact">Enquire</a>
          </div>
        </header>
      );
    case "classic":
    default:
      return (
        <header className="pv-head">
          <span className="pv-logo">Alder.</span>
          {links}
          <a className="pv-btn pv-btn--sm pv-nav__cta" href="#pv-contact">Enquire</a>
        </header>
      );
  }
}

export function PlaygroundPreview({ prefs }: { prefs: DesignPrefs }) {
  const palette = PALETTES.find((p) => p.value === prefs.palette) ?? PALETTES[0];
  const [bg, fg, surface, muted, accent] = palette.colors;

  const vars = {
    "--pv-bg": bg,
    "--pv-fg": fg,
    "--pv-surface": surface,
    "--pv-muted": muted,
    "--pv-accent": accent,
  } as Record<string, string>;

  if (prefs.style === "cinematic") {
    vars["--pv-bg"] = "#0b0b0d";
    vars["--pv-fg"] = "#ece9e1";
    vars["--pv-surface"] = "#16161a";
    vars["--pv-muted"] = "#8f8c84";
  }

  const sections: Record<string, React.ReactElement> = {
    about: (
      <section className="pv-section pv-about" id="pv-about">
        <div>
          <p className="pv-kicker">About</p>
          <h2>A practice built on patience.</h2>
        </div>
        <div className="pv-about__body">
          <p>
            Studio Alder works with founders and teams who care about craft.
            We take a small number of projects each year and give each one the
            attention it deserves.
          </p>
          <ul className="pv-stats">
            {STATS.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
    services: (
      <section className="pv-section pv-services" id="pv-services">
        <p className="pv-kicker">Services</p>
        <h2>What we do</h2>
        <div className="pv-services__grid">
          {SERVICES.map((s) => (
            <article key={s.n}>
              <span className="pv-services__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.copy}</p>
            </article>
          ))}
        </div>
      </section>
    ),
    gallery: (
      <section className="pv-section pv-gallery" id="pv-gallery">
        <p className="pv-kicker">Selected work</p>
        <h2>Recent projects</h2>
        <div className="pv-gallery__grid">
          {GALLERY.map((g) => (
            <figure key={g.title}>
              <div className="pv-gallery__art" style={{ background: g.art }} aria-hidden="true" />
              <figcaption>{g.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    ),
    words: (
      <section className="pv-section pv-words" aria-label="Testimonials">
        <p className="pv-kicker">Words</p>
        <div className="pv-words__grid">
          {WORDS.map((w) => (
            <figure key={w.who}>
              <blockquote>“{w.quote}”</blockquote>
              <figcaption>— {w.who}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    ),
    contact: (
      <section className="pv-section pv-contact" id="pv-contact">
        <h2>Let&apos;s talk.</h2>
        <p>Tell us about your project — we reply within two working days.</p>
        <form className="pv-contact__form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Your email" aria-label="Your email" />
          <button className="pv-btn" type="submit">Send</button>
        </form>
      </section>
    ),
  };

  const orders: Record<string, string[]> = {
    classic: ["about", "services", "gallery", "words", "contact"],
    impact: ["services", "words", "about", "gallery", "contact"],
    story: ["about", "gallery", "words", "services", "contact"],
  };

  return (
    <div
      className="pv"
      data-style={prefs.style}
      data-type={prefs.typography}
      data-hero={prefs.hero}
      data-nav={prefs.nav}
      data-btn={prefs.buttons}
      data-arr={prefs.arrangement}
      style={vars as React.CSSProperties}
    >
      <Nav prefs={prefs} />
      <Hero prefs={prefs} />
      {orders[prefs.arrangement].map((key) => cloneElement(sections[key], { key }))}
      <footer className="pv-foot">
        <span>© Studio Alder — playground demonstration</span>
        <span>Top of page ↑</span>
      </footer>
    </div>
  );
}