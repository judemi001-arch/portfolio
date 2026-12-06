const divisions = [
  { title: "Infrastructure", copy: "Ports, rail and energy programmes delivered across West and East Africa." },
  { title: "Capital", copy: "Fund structuring and long-horizon investment for institutional clients." },
  { title: "Advisory", copy: "Strategy, risk and transformation advice for boards and executives." },
];

const stats = [
  { value: "₦6.2 trillion", label: "Projects delivered since 1998" },
  { value: "31", label: "Countries with active programmes" },
  { value: "2,800", label: "People across 14 offices" },
  { value: "97%", label: "Client retention over five years" },
];

const projects = [
  { name: "Harbour Line", type: "Infrastructure · Lekki", art: "linear-gradient(150deg,#28405c,#0f1c2e)" },
  { name: "Cassia Fund", type: "Capital · London & Lagos", art: "linear-gradient(150deg,#4a5d74,#20303f)" },
  { name: "Meridian Tower", type: "Advisory · Abuja", art: "linear-gradient(150deg,#5c718a,#2c3d50)" },
];

export function CorporateSample() {
  return (
    <div className="mg">
      <header className="mg-head">
        <span className="mg-logo">HARMATTAN <em>Group</em></span>
        <nav className="mg-nav" aria-label="Corporate">
          <a href="#mg-divisions">Divisions</a>
          <a href="#mg-work">Work</a>
          <a href="#mg-contact">Contact</a>
        </nav>
      </header>

      <section className="mg-hero">
        <p className="mg-kicker">Established 1998 · Lagos & Abuja</p>
        <h1>Built for the long horizon.</h1>
        <p>
          Harmattan Group invests in and operates the infrastructure, capital
          and advisory services that economies run on.
        </p>
        <a className="mg-btn" href="#mg-divisions">Explore the group</a>
      </section>

      <section className="mg-stats" aria-label="Key figures">
        {stats.map((s) => (
          <div className="mg-stat" key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
        <p className="mg-stats__note">Figures shown are illustrative demonstration data.</p>
      </section>

      <section className="mg-divisions" id="mg-divisions">
        <h2>Three divisions, one standard.</h2>
        <div className="mg-divisions__grid">
          {divisions.map((d) => (
            <article key={d.title}>
              <h3>{d.title}</h3>
              <p>{d.copy}</p>
              <span className="mg-link">Division report →</span>
            </article>
          ))}
        </div>
      </section>

      <section className="mg-work" id="mg-work">
        <h2>Selected work</h2>
        <div className="mg-work__grid">
          {projects.map((p) => (
            <figure key={p.name}>
              <div className="mg-work__art" style={{ background: p.art }} aria-hidden="true" />
              <figcaption>
                <strong>{p.name}</strong>
                <span>{p.type}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mg-quote" aria-label="Testimonial">
        <blockquote>
          “In fifteen years of working with Harmattan, the deliverable has never
          been the surprise. The judgement has always been.”
          <cite>— Chair, Cassia Fund</cite>
        </blockquote>
      </section>

      <section className="mg-contact" id="mg-contact">
        <h2>Speak with the group.</h2>
        <p>Press, investor relations and partnership enquiries are handled by our Lagos office.</p>
        <a className="mg-btn mg-btn--light" href="#mg-contact">Make an enquiry</a>
      </section>

      <footer className="mg-foot">
        <span>© Harmattan Group — demonstration site by Khalifa!!</span>
        <span>Registered in England &amp; Wales · Illustrative data</span>
      </footer>
    </div>
  );
}