"use client";

const services = [
  { n: "01", title: "Financial planning", copy: "Multi-year models, cash-flow forecasting and board-ready reporting." },
  { n: "02", title: "Fund advisory", copy: "Independent guidance through fundraising, structuring and due diligence." },
  { n: "03", title: "M&A support", copy: "Buy-side and sell-side support from valuation through close." },
];

const benefits = [
  "Senior advisors on every engagement",
  "Fixed-fee scopes, agreed upfront",
  "Sector focus: software & services",
  "Response within one working day",
];

export function BusinessSample() {
  return (
    <div className="nl">
      <header className="nl-head">
        <span className="nl-logo">Falade<em>&amp; Partners</em></span>
        <nav className="nl-nav" aria-label="Site">
          <a href="#nl-services">Services</a>
          <a href="#nl-why">Why us</a>
          <a href="#nl-contact">Contact</a>
        </nav>
        <a className="nl-cta" href="#nl-contact">Book a call</a>
      </header>

      <section className="nl-hero">
        <p className="nl-kicker">Independent financial advisory · Est. 2012</p>
        <h1>Clear-headed finance advice for companies that plan ahead.</h1>
        <p className="nl-lede">
          We help founder-led companies make confident financial decisions —
          without the politics of a large firm.
        </p>
        <div className="nl-hero__actions">
          <a className="nl-btn" href="#nl-contact">Book a call</a>
          <a className="nl-btn nl-btn--ghost" href="#nl-services">See services</a>
        </div>
      </section>

      <div className="nl-trust" aria-label="Clients">
        {["Vantia", "Corven", "Halewood", "Briscot", "Oxley & Partners"].map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>

      <section className="nl-about" id="nl-about">
        <div className="nl-about__art" aria-hidden="true">
          <div className="nl-about__shape" />
        </div>
        <div className="nl-about__copy">
          <h2>A small firm with senior hands on your file.</h2>
          <p>
            Northline Advisory is a partner-led practice. The person you meet
            is the person who does the work — a combination we believe is
            rare outside of boutique firms.
          </p>
          <ul className="nl-check">
            {benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="nl-services" id="nl-services">
        <h2>Services</h2>
        <div className="nl-services__rows">
          {services.map((s) => (
            <article className="nl-row" key={s.n}>
              <span className="nl-row__n">{s.n}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.copy}</p>
              </div>
              <span className="nl-row__arrow" aria-hidden="true">→</span>
            </article>
          ))}
        </div>
      </section>

      <section className="nl-quote-band" aria-label="Testimonial">
        <blockquote>
          “Falade rebuilt our model in three weeks and it has survived two
          funding rounds and one acquisition approach. Worth every kobo.”
          <cite>— M. Osei, CFO, Vantia Systems</cite>
        </blockquote>
      </section>

      <section className="nl-contact" id="nl-contact">
        <h2>Tell us where you&apos;re headed.</h2>
        <p>
          A 30-minute call, no preparation needed. If we&apos;re not the right
          firm, we&apos;ll say so.
        </p>
        <form className="nl-form" onSubmit={(e) => e.preventDefault()}>
          <input placeholder="Work email" aria-label="Work email" type="email" />
          <button type="submit">Request a call</button>
        </form>
      </section>

      <footer className="nl-foot">
        <span>© Falade &amp; Partners — demonstration site by Khalifa!!</span>
        <span>Lagos · Abuja · Port Harcourt</span>
      </footer>
    </div>
  );
}