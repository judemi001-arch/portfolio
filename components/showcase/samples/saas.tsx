"use client";

const features = [
  { icon: "◔", title: "Live pipelines", copy: "Every deal, task and hand-off in one board that updates as your team works." },
  { icon: "⌁", title: "Automations", copy: "Trigger follow-ups, assignments and reports without writing a line of code." },
  { icon: "◫", title: "Client portals", copy: "Share the right slice of the board with clients — read-only, on your domain." },
  { icon: "⌘", title: "Deep integrations", copy: "Calendar, mail, storage and billing connect natively, not through Zapier." },
];

const tiers = [
  { name: "Starter", price: "$0", note: "Up to 3 seats", items: ["1 board", "Core automations", "Community support"] },
  { name: "Growth", price: "$24", note: "per user / month", items: ["Unlimited boards", "Automations + webhooks", "Client portals", "Priority support"], featured: true },
  { name: "Scale", price: "Custom", note: "Annual billing", items: ["SSO & audit logs", "Dedicated success manager", "Custom SLAs"] },
];

export function SaasSample() {
  return (
    <div className="fx">
      <header className="fx-head">
        <span className="fx-logo">◧ Fluxboard</span>
        <nav className="fx-nav" aria-label="Product">
          <a href="#fx-features">Features</a>
          <a href="#fx-app">Product</a>
          <a href="#fx-pricing">Pricing</a>
        </nav>
        <div className="fx-head__actions">
          <a href="#fx-pricing">Sign in</a>
          <a className="fx-btn fx-btn--sm" href="#fx-cta">Start free</a>
        </div>
      </header>

      <section className="fx-hero">
        <span className="fx-badge">New · AI pipeline summaries</span>
        <h1>The workspace where <em>work moves itself.</em></h1>
        <p>
          Fluxboard turns scattered tasks into one live picture — pipelines,
          automations and client views your team actually keeps up to date.
        </p>
        <div className="fx-hero__actions">
          <a className="fx-btn" href="#fx-pricing">Start free</a>
          <a className="fx-btn fx-btn--ghost" href="#fx-app">See the product</a>
        </div>
        <p className="fx-hero__fine">No card required · Illustrative pricing</p>
      </section>

      <section className="fx-app" id="fx-app" aria-label="Dashboard preview">
        <div className="fx-window">
          <div className="fx-window__bar" aria-hidden="true">
            <i /><i /><i />
            <span>fluxboard.app / akara-foods / q4-pipeline</span>
          </div>
          <div className="fx-window__body">
            <aside className="fx-side" aria-hidden="true">
              <span className="on">Pipeline</span>
              <span>Tasks</span>
              <span>Clients</span>
              <span>Reports</span>
            </aside>
            <div className="fx-cols" aria-hidden="true">
              {["Lead", "Proposal", "Won"].map((col, ci) => (
                <div className="fx-col" key={col}>
                  <span className="fx-col__t">{col}</span>
                  {[0, 1, 2].slice(0, ci === 2 ? 2 : 3).map((r) => (
                    <div className="fx-card" key={r} style={{ "--w": `${90 - r * 14}%` } as React.CSSProperties}>
                      <i style={{ background: ci === 2 ? "#22d3ee" : ci === 1 ? "#6e6bff" : "#8b93b8" }} />
                      <em />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="fx-features" id="fx-features">
        <h2>Everything the board needs. Nothing it doesn&apos;t.</h2>
        <div className="fx-features__grid">
          {features.map((f) => (
            <article key={f.title}>
              <span className="fx-features__icon" aria-hidden="true">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="fx-quote" aria-label="Testimonial">
        <blockquote>
          “We replaced three tools with Fluxboard in a week. The portals alone
          pay for it.”
          <cite>— Dana R., Ops lead, illustration client</cite>
        </blockquote>
      </section>

      <section className="fx-pricing" id="fx-pricing">
        <h2>Pricing that reads like a product, not a contract.</h2>
        <div className="fx-pricing__grid">
          {tiers.map((t) => (
            <article className={`fx-tier${t.featured ? " fx-tier--featured" : ""}`} key={t.name}>
              {t.featured ? <span className="fx-tier__tag">Most popular</span> : null}
              <h3>{t.name}</h3>
              <p className="fx-tier__price">{t.price}<small>{t.note}</small></p>
              <ul>
                {t.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
              <a className={`fx-btn${t.featured ? "" : " fx-btn--ghost"}`} href="#fx-cta">Choose {t.name}</a>
            </article>
          ))}
        </div>
      </section>

      <section className="fx-cta" id="fx-cta">
        <h2>Put your work on one board.</h2>
        <a className="fx-btn fx-btn--lg" href="#fx-cta">Start free</a>
      </section>

      <footer className="fx-foot">
        <span>© Fluxboard — demonstration product site by Khalifa!!</span>
        <span>Status · Security · Changelog</span>
      </footer>
    </div>
  );
}