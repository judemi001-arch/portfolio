const work = [
  { title: "Ìtàn Festival", type: "Identity · Motion", year: "2026", art: "linear-gradient(140deg,#d7ff3e,#5a8f1e)" },
  { title: "Grocer Co", type: "Packaging · Web", year: "2025", art: "linear-gradient(140deg,#ff7a59,#a12d12)" },
  { title: "Mute Speaker", type: "Product · Film", year: "2025", art: "linear-gradient(140deg,#8ad8ff,#155e9e)" },
  { title: "Archive 9", type: "Exhibition · Type", year: "2024", art: "linear-gradient(140deg,#e8e2d4,#8f887a)" },
];

const caps = ["Art direction", "Brand identity", "Motion design", "Web design", "Editorial", "3D & render"];

export function PortfolioSample() {
  return (
    <div className="kf">
      <header className="kf-head">
        <span className="kf-logo">Studio Ọ̀nà</span>
        <nav className="kf-nav" aria-label="Studio">
          <a href="#kf-work">Work</a>
          <a href="#kf-caps">Capabilities</a>
          <a href="#kf-contact">Contact</a>
        </nav>
      </header>

      <section className="kf-hero">
        <p className="kf-kicker">Independent design studio — Lagos / remote</p>
        <h1>
          We make brands<br />
          <span className="kf-hero__loud">impossible</span><br />
          to scroll past.
        </h1>
      </section>

      <div className="kf-ticker" aria-hidden="true">
        <div className="kf-ticker__track">
          {[0, 1].map((g) => (
            <span key={g}>Selected work 2024–2026 · Identity · Motion · Web · Packaging ·&nbsp;</span>
          ))}
        </div>
      </div>

      <section className="kf-intro">
        <p className="kf-intro__big">
          KRFT is a two-person studio taking on a few loud projects a year —
          mostly identity, motion and websites for people who are tired of
          tasteful.
        </p>
      </section>

      <section className="kf-work" id="kf-work">
        <h2>Selected work</h2>
        <div className="kf-work__grid">
          {work.map((w, i) => (
            <article className={`kf-work__item kf-work__item--${i % 3}`} key={w.title}>
              <div className="kf-work__art" style={{ background: w.art }} aria-hidden="true" />
              <footer>
                <strong>{w.title}</strong>
                <span>{w.type} · {w.year}</span>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <section className="kf-caps" id="kf-caps">
        <h2>Capabilities</h2>
        <ul>
          {caps.map((c, i) => (
            <li key={c}><span>{String(i + 1).padStart(2, "0")}</span>{c}</li>
          ))}
        </ul>
      </section>

      <section className="kf-about">
        <h2>About</h2>
        <p>
          Founded 2022. Previously: in-house at two agencies and one very
          loud festival. We still answer our own emails.
        </p>
        <blockquote>“They shipped our identity in six weeks and it&apos;s still the loudest thing in the category.” — Ìtàn Festival</blockquote>
      </section>

      <section className="kf-contact" id="kf-contact">
        <h2>Let&apos;s make noise.</h2>
        <a className="kf-btn" href="#kf-contact">hello@hello@studioona.ng</a>
      </section>

      <footer className="kf-foot">
        <span>© Studio Ọ̀nà — demonstration site by Khalifa!!</span>
        <span>Instagram · Are.na · Behance</span>
      </footer>
    </div>
  );
}