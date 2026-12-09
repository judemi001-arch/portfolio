"use client";

import { useEffect, useRef, useState } from "react";
import { buildCtaHref, findCategory } from "@/lib/showcase";
import "@/app/showcase-business.css";

/* ---------- data ---------- */

type Service = {
  id: string;
  n: string;
  title: string;
  copy: string;
  scope: string[];
  process: string[];
  engagement: string;
  faq: { q: string; a: string }[];
};

const SERVICES: Service[] = [
  {
    id: "planning",
    n: "01",
    title: "Financial planning",
    copy: "Multi-year models, cash-flow forecasting and board-ready reporting that survive scrutiny.",
    scope: [
      "Integrated 3-statement model build or rebuild",
      "13-week and rolling cash-flow forecasting",
      "Board packs and investor reporting templates",
      "Scenario and sensitivity analysis",
    ],
    process: [
      "Diagnostic of current reporting and data quality",
      "Model architecture agreed with your finance lead",
      "Build, stress-test and hand-over with documentation",
      "Quarterly review for the first year",
    ],
    engagement: "Fixed-fee scope from ₦4.5m, 6–10 weeks.",
    faq: [
      { q: "Do you replace our accountant?", a: "No. We build the modelling layer your finance team runs on, and train them to own it." },
      { q: "What tools do you use?", a: "Excel and Google Sheets first — portable and auditable. We only add software when the model outgrows spreadsheets." },
    ],
  },
  {
    id: "funds",
    n: "02",
    title: "Fund advisory",
    copy: "Independent guidance through fundraising, structuring and due diligence.",
    scope: [
      "Fundraise narrative, data room and financials",
      "Instrument structuring — equity, SAFEs, convertible notes",
      "Investor due-diligence preparation and Q&A",
      "Term-sheet negotiation support",
    ],
    process: [
      "Readiness assessment against investor expectations",
      "Materials build: model, deck financials, appendix",
      "Managed process through to signed terms",
    ],
    engagement: "Retainer from ₦2.8m/month, or success-fee structures.",
    faq: [
      { q: "Do you take equity in clients?", a: "Never. Our independence is the product — we are paid in fees only." },
      { q: "Which rounds do you cover?", a: "Seed through Series B for software and services companies, plus bridge and growth facilities." },
    ],
  },
  {
    id: "ma",
    n: "03",
    title: "M&A support",
    copy: "Buy-side and sell-side support from valuation through close.",
    scope: [
      "Sell-side preparation and vendor due diligence",
      "Buy-side valuation and target screening",
      "Deal structuring and post-close integration planning",
      "Fairness and valuation opinions",
    ],
    process: [
      "Valuation range and readiness report",
      "Process design — approach, NDAs, information memorandum",
      "Negotiation and close support",
    ],
    engagement: "Project fees from ₦8m depending on deal size.",
    faq: [
      { q: "Do you work with SMEs?", a: "Yes — our sweet spot is owner-managed businesses between ₦200m and ₦2bn in enterprise value." },
      { q: "Can you act for both sides?", a: "No. We act for one party per transaction, full stop." },
    ],
  },
  {
    id: "governance",
    n: "04",
    title: "CFO services",
    copy: "Fractional CFO cover for companies that need senior finance leadership without the full-time hire.",
    scope: [
      "Fractional CFO retainers, 2–4 days per month",
      "Hiring support for finance managers and analysts",
      "Banking, treasury and controls overhaul",
      "Investor and board liaison",
    ],
    process: [
      "Finance-function audit",
      "90-day stabilisation plan",
      "Ongoing retainer with monthly board reporting",
    ],
    engagement: "Retainer from ₦1.9m/month.",
    faq: [
      { q: "How quickly can a CFO start?", a: "Typically within two weeks — we keep capacity reserved for retainer clients." },
      { q: "Do you replace the company secretary function?", a: "We coordinate it. Statutory filings stay with your corporate service provider." },
    ],
  },
  {
    id: "assurance",
    n: "05",
    title: "Transaction assurance",
    copy: "Vendor due diligence, quality-of-earnings reviews and forensic support for acquirers.",
    scope: [
      "Quality of earnings and normalised EBITDA",
      "Working-capital and net-debt mechanisms",
      "Post-completion account scrutiny",
      "Forensic accounting reviews",
    ],
    process: [
      "Scoping against the SPA timetable",
      "Fieldwork with your data room access",
      "Findings memo and completion-accounts strategy",
    ],
    engagement: "Fixed fee per transaction, quoted after scoping.",
    faq: [
      { q: "How fast can you turn a QoE?", a: "Ten working days is standard; five for competitive processes." },
      { q: "Do you sign off statutory accounts?", a: "We work alongside your auditors — audit sign-off requires an independent audit firm." },
    ],
  },
  {
    id: "tax",
    n: "06",
    title: "Tax & structuring",
    copy: "Group structures, holding-company reorganisations and cross-border tax coordination.",
    scope: [
      "Holding company and subsidiary structures",
      "Transfer-pricing documentation",
      "Founder and employee share-plan tax review",
      "Coordination with your corporate tax advisers",
    ],
    process: [
      "Current-structure review and risk map",
      "Target structure with implementation sequence",
      "Filing calendar and adviser handover",
    ],
    engagement: "Project fees from ₦3.2m.",
    faq: [
      { q: "Do you file our taxes?", a: "No — we design the structure and coordinate; filing stays with licensed tax agents." },
      { q: "Is a Delaware or UK holdco always right?", a: "No. We model the actual cost of each structure before recommending one." },
    ],
  },
];

const TEAM = [
  {
    name: "Adéọlá Falade",
    role: "Managing partner",
    bio: "18 years in corporate finance. Previously CFO of a Lagos-listed services group; advises boards on capital strategy.",
    hues: ["#12314f", "#c8a24b"],
  },
  {
    name: "Ngozi Eze",
    role: "Partner, M&A",
    bio: "Led 40+ sell-side and buy-side transactions across West Africa. CFA; former Big Four transaction services director.",
    hues: ["#1c4368", "#e3c98a"],
  },
  {
    name: "Samuel Osei",
    role: "Partner, Fund advisory",
    bio: "Helped 25+ founder-led companies raise seed to Series B. Runs our investor-readiness programme.",
    hues: ["#0d2438", "#c8a24b"],
  },
  {
    name: "Hauwa Bello",
    role: "Director, CFO services",
    bio: "Former finance director of a pan-African logistics firm. Chartered accountant, ICAN and ACCA.",
    hues: ["#12314f", "#8fa7c4"],
  },
];

const CASES = [
  {
    id: "vantia",
    client: "Vantia Systems",
    sector: "B2B software · Series B",
    title: "A model that survived two rounds",
    summary: "Rebuilt the operating model during a down round; closed Series B nine weeks later at target.",
    detail: [
      "Vantia arrived with an accrual-heavy model that investors could not reconcile. We rebuilt it cash-first in three weeks.",
      "The new model became the anchor of the data room and survived scrutiny from four lead investors.",
      "Outcome: ₦6.2bn Series B closed nine weeks after process launch, with no valuation-adjustment mechanics.",
    ],
    stat: "₦6.2bn raised",
  },
  {
    id: "halewood",
    client: "Halewood Foods",
    sector: "FMCG · Owner-managed",
    title: "From family books to institutional quality",
    summary: "Vendor due diligence for a strategic acquirer; normalised EBITDA moved 14%.",
    detail: [
      "The seller needed an independent view before entering a competitive process. Our QoE reframed the story around margin quality.",
      "We sat with the buyer's advisers through negotiation and the completion-accounts phase.",
      "Outcome: sale completed at the top of the range with a clean completion-accounts settlement.",
    ],
    stat: "+14% EBITDA reframed",
  },
  {
    id: "corven",
    client: "Corven Health",
    sector: "Health services · Growth",
    title: "Fractional CFO through 3× growth",
    summary: "Retained CFO cover took the finance function from two people to nine without losing control.",
    detail: [
      "Corven tripled headcount in eighteen months. Controls designed for a five-person company were buckling.",
      "Our director installed a monthly close routine, a treasury policy and a reporting cadence the board actually reads.",
      "Outcome: close cycle cut from 21 days to 6; audit findings cleared without qualification.",
    ],
    stat: "Close time: 21 → 6 days",
  },
];

const FAQS = [
  { q: "How do engagements usually start?", a: "With a 30-minute call and, if there is mutual interest, a paid diagnostic. We prefer small, well-defined first projects over big uncertain ones." },
  { q: "Do you work with pre-revenue companies?", a: "Selectively. For fundraising we take on founders with a prototype or early traction; pure idea-stage work is better served elsewhere." },
  { q: "Where are you based?", a: "Lagos and Abuja, with remote coverage across West Africa and the UK. Travel is billed at cost." },
  { q: "What does a typical engagement cost?", a: "Most projects land between ₦2.8m and ₦12m. We quote fixed fees after scoping — never hourly open-ended billing." },
  { q: "Are you regulated?", a: "We are registered with the FCTI as corporate finance advisers and hold ICAN and CFA-chartered staff. We do not provide investment advice on listed securities." },
];

const TESTIMONIALS = [
  { q: "Falade rebuilt our model in three weeks and it has survived two funding rounds and one acquisition approach. Worth every kobo.", n: "M. Osei", r: "CFO, Vantia Systems" },
  { q: "They told us things other advisers were paid too much to say. The QoE alone paid for the engagement.", n: "A. Nwosu", r: "Founder, Halewood Foods" },
  { q: "Our board finally reads the monthly pack. That alone changed how we are run.", n: "K. Adebayo", r: "CEO, Corven Health" },
];

const CREDENTIALS = [
  { label: "FCTI registered", sub: "Corporate finance adviser" },
  { label: "ICAN & ACCA", sub: "Chartered staff" },
  { label: "CFA charterholders", sub: "Investment discipline" },
  { label: "Est. 2012", sub: "Partner-led practice" },
];

/* ---------- small pieces ---------- */

function Portrait({ hues, name }: { hues: [string, string]; name: string }) {
  const g = `fp-port-${name.replace(/\W/g, "")}`;
  return (
    <svg viewBox="0 0 120 120" className="fp-portrait" role="img" aria-label={`Abstract portrait of ${name}`}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={hues[0]} />
          <stop offset="1" stopColor="#1c4368" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill={`url(#${g})`} />
      <circle cx="60" cy="46" r="22" fill={hues[1]} opacity="0.92" />
      <path d="M22 120 q4 -34 38 -34 q34 0 38 34 z" fill={hues[1]} opacity="0.55" />
      <circle cx="88" cy="26" r="10" fill="#fff" opacity="0.14" />
      <path d="M8 96 h30 M8 102 h20" stroke="#fff" strokeWidth="2" opacity="0.2" strokeLinecap="round" />
    </svg>
  );
}

function Monogram({ n }: { n: string }) {
  return (
    <span className="fp-mono" aria-hidden="true">
      {n}
    </span>
  );
}

/* ---------- component ---------- */

export function BusinessSample() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openService, setOpenService] = useState<Service | null>(null);
  const [openCase, setOpenCase] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState({ name: "", email: "", company: "", need: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const serviceClose = useRef<HTMLButtonElement>(null);
  const servicePanel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!openService) return;
    serviceClose.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenService(null);
      if (e.key !== "Tab" || !servicePanel.current) return;
      const f = Array.from(
        servicePanel.current.querySelectorAll<HTMLElement>(
          "button, a[href], input, [tabindex]:not([tabindex='-1'])"
        )
      ).filter((el) => !el.hasAttribute("disabled"));
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) {
        e.preventDefault();
        f[f.length - 1].focus();
      } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
        e.preventDefault();
        f[0].focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [openService]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid work email.";
    if (!form.need) errs.need = "Choose what you need help with.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSent(true);
  };

  const ctaHref = buildCtaHref(findCategory("business")!, "showcase");
  const navLinks = [
    ["Services", "fp-services"],
    ["Firm", "fp-firm"],
    ["Work", "fp-work"],
    ["Contact", "fp-contact"],
  ] as const;

  return (
    <div className="fp">
      <a className="fp-skip" href="#fp-main">
        Skip to content
      </a>

      <header className="fp-head">
        <a className="fp-logo" href="#fp-top">
          Falade<em>&amp; Partners</em>
        </a>
        <nav className="fp-nav" aria-label="Primary">
          {navLinks.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="fp-btn fp-btn--solid fp-head__cta" href="#fp-contact">
          Book a call
        </a>
        <button
          type="button"
          className="fp-burger"
          aria-expanded={menuOpen}
          aria-controls="fp-mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </button>
      </header>
      {menuOpen ? (
        <nav id="fp-mobile-nav" className="fp-mobilenav" aria-label="Mobile">
          {navLinks.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#fp-contact" onClick={() => setMenuOpen(false)}>
            Book a call
          </a>
        </nav>
      ) : null}

      <main id="fp-main">
        <section className="fp-hero" id="fp-top">
          <p className="fp-kicker">Independent financial advisory · Est. 2012</p>
          <h1>
            Clear-headed finance advice for companies that <em>plan ahead.</em>
          </h1>
          <p className="fp-lede">
            We help founder-led companies make confident financial decisions —
            without the politics of a large firm. The partner you meet is the
            partner who does the work.
          </p>
          <div className="fp-hero__actions">
            <a className="fp-btn fp-btn--solid" href="#fp-contact">
              Book a call
            </a>
            <a className="fp-btn" href="#fp-services">
              See services
            </a>
          </div>
          <dl className="fp-stats" aria-label="Firm figures">
            <div>
              <dt>₦40bn+</dt>
              <dd>Transaction value advised</dd>
            </div>
            <div>
              <dt>120+</dt>
              <dd>Engagements since 2012</dd>
            </div>
            <div>
              <dt>96%</dt>
              <dd>Clients who return or refer</dd>
            </div>
            <div>
              <dt>1 day</dt>
              <dd>Response commitment</dd>
            </div>
          </dl>
        </section>

        <div className="fp-trust" aria-label="Selected clients">
          {["Vantia", "Corven", "Halewood", "Briscot", "Oxley & Partners", "Meret"].map(
            (c) => (
              <span key={c}>{c}</span>
            )
          )}
        </div>

        <section className="fp-credentials" aria-label="Credentials">
          {CREDENTIALS.map((c) => (
            <div className="fp-credential" key={c.label}>
              <svg viewBox="0 0 24 24" className="fp-credential__seal" aria-hidden="true">
                <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <path d="M7.5 12.5 l3 3 l6 -7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div>
                <strong>{c.label}</strong>
                <span>{c.sub}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="fp-services" id="fp-services">
          <div className="fp-sec-head">
            <h2>Services</h2>
            <p>Six focused practices. Every engagement is senior-led and fixed-fee.</p>
          </div>
          <div className="fp-services__grid">
            {SERVICES.map((s) => (
              <button
                type="button"
                className="fp-service"
                key={s.id}
                onClick={() => setOpenService(s)}
                aria-haspopup="dialog"
              >
                <Monogram n={s.n} />
                <span className="fp-service__body">
                  <h3>{s.title}</h3>
                  <p>{s.copy}</p>
                </span>
                <span className="fp-service__arrow" aria-hidden="true">
                  →
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="fp-firm" id="fp-firm">
          <div className="fp-firm__copy">
            <p className="fp-kicker">The firm</p>
            <h2>A small firm with senior hands on your file.</h2>
            <p>
              Falade &amp; Partners is a partner-led practice of fourteen. We
              take fewer clients than a big firm would, and we stay through
              delivery — not just diagnosis. Our sector focus is software and
              services, where the numbers tell a story investors can act on.
            </p>
            <ul className="fp-check">
              <li>Senior advisors on every engagement</li>
              <li>Fixed-fee scopes, agreed upfront</li>
              <li>No equity, no commissions — ever</li>
              <li>Response within one working day</li>
            </ul>
          </div>
          <div className="fp-team" aria-label="Partners">
            {TEAM.map((m) => (
              <article className="fp-member" key={m.name}>
                <Portrait hues={m.hues as [string, string]} name={m.name} />
                <div>
                  <h3>{m.name}</h3>
                  <p className="fp-member__role">{m.role}</p>
                  <p className="fp-member__bio">{m.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="fp-work" id="fp-work">
          <div className="fp-sec-head">
            <h2>Selected work</h2>
            <p>Representative engagements. Details anonymised with client consent.</p>
          </div>
          <div className="fp-cases">
            {CASES.map((c) => {
              const open = openCase === c.id;
              return (
                <article className="fp-case" key={c.id}>
                  <button
                    type="button"
                    className="fp-case__head"
                    aria-expanded={open}
                    onClick={() => setOpenCase(open ? null : c.id)}
                  >
                    <span className="fp-case__tag">
                      {c.client} · {c.sector}
                    </span>
                    <span className="fp-case__title">{c.title}</span>
                    <span className="fp-case__stat">{c.stat}</span>
                    <span className="fp-case__chevron" aria-hidden="true">
                      {open ? "−" : "+"}
                    </span>
                  </button>
                  {open ? (
                    <div className="fp-case__detail">
                      <p className="fp-case__summary">{c.summary}</p>
                      {c.detail.map((d) => (
                        <p key={d.slice(0, 24)}>{d}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="fp-case__summary fp-case__summary--closed">{c.summary}</p>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="fp-quotes" aria-label="Testimonials">
          {TESTIMONIALS.map((t) => (
            <figure key={t.n}>
              <blockquote>“{t.q}”</blockquote>
              <figcaption>
                {t.n} <span>{t.r}</span>
              </figcaption>
            </figure>
          ))}
        </section>

        <section className="fp-faq" aria-labelledby="fp-faq-title">
          <div className="fp-sec-head">
            <h2 id="fp-faq-title">Questions we hear often</h2>
          </div>
          <div className="fp-faq__list">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div className="fp-faq__item" key={f.q}>
                  <button
                    type="button"
                    className="fp-faq__q"
                    aria-expanded={open}
                    aria-controls={`fp-faq-a-${i}`}
                    id={`fp-faq-q-${i}`}
                    onClick={() => setOpenFaq(open ? null : i)}
                  >
                    {f.q}
                    <span aria-hidden="true">{open ? "−" : "+"}</span>
                  </button>
                  <div
                    className="fp-faq__a"
                    id={`fp-faq-a-${i}`}
                    role="region"
                    aria-labelledby={`fp-faq-q-${i}`}
                    hidden={!open}
                  >
                    <p>{f.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="fp-contact" id="fp-contact">
          <div className="fp-contact__copy">
            <h2>Tell us where you&apos;re headed.</h2>
            <p>
              A 30-minute call, no preparation needed. If we&apos;re not the
              right firm, we&apos;ll say so — and point you somewhere better.
            </p>
            <p className="fp-contact__meta">
              Lagos · Abuja · Port Harcourt
              <br />
              hello@faladepartners.example
            </p>
          </div>
          {sent ? (
            <div className="fp-sent" role="status">
              <svg viewBox="0 0 24 24" className="fp-sent__icon" aria-hidden="true">
                <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M7 12.5 l3.2 3.2 L17 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h3>Request received</h3>
              <p>
                Thank you, {form.name.split(" ")[0]}. A partner will reply
                within one working day to arrange your call. (This is a
                demonstration — nothing was sent.)
              </p>
              <button type="button" className="fp-btn" onClick={() => setSent(false)}>
                Send another request
              </button>
            </div>
          ) : (
            <form className="fp-form" onSubmit={submit} noValidate>
              <div className="fp-form__row">
                <label>
                  Name
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    aria-invalid={!!errors.name}
                    autoComplete="name"
                  />
                  {errors.name ? <span className="fp-error">{errors.name}</span> : null}
                </label>
                <label>
                  Work email
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-invalid={!!errors.email}
                    autoComplete="email"
                  />
                  {errors.email ? <span className="fp-error">{errors.email}</span> : null}
                </label>
              </div>
              <label>
                Company
                <input
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  autoComplete="organization"
                />
              </label>
              <label>
                What do you need help with?
                <select
                  value={form.need}
                  onChange={(e) => setForm({ ...form, need: e.target.value })}
                  aria-invalid={!!errors.need}
                >
                  <option value="">Select a service…</option>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Not sure yet">Not sure yet</option>
                </select>
                {errors.need ? <span className="fp-error">{errors.need}</span> : null}
              </label>
              <button type="submit" className="fp-btn fp-btn--solid">
                Request a call
              </button>
            </form>
          )}
        </section>
      </main>

      <footer className="fp-foot">
        <span>© Falade &amp; Partners — demonstration site by Khalifa!!</span>
        <a href={ctaHref}>
          Build a site like this <span aria-hidden="true">↗</span>
        </a>
      </footer>

      {openService ? (
        <div className="fp-modal-layer">
          <button
            type="button"
            className="fp-scrim"
            aria-label="Close service detail"
            onClick={() => setOpenService(null)}
          />
          <section
            ref={servicePanel}
            className="fp-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="fp-modal-title"
          >
            <div className="fp-modal__head">
              <div>
                <Monogram n={openService.n} />
                <h2 id="fp-modal-title">{openService.title}</h2>
              </div>
              <button
                type="button"
                ref={serviceClose}
                className="fp-modal__close"
                aria-label="Close"
                onClick={() => setOpenService(null)}
              >
                ×
              </button>
            </div>
            <div className="fp-modal__grid">
              <div>
                <h3>Scope</h3>
                <ul className="fp-check">
                  {openService.scope.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <h3>How we work</h3>
                <ol className="fp-steps">
                  {openService.process.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ol>
              </div>
              <div>
                <p className="fp-modal__engagement">{openService.engagement}</p>
                <h3>Common questions</h3>
                {openService.faq.map((f) => (
                  <div className="fp-modal__faq" key={f.q}>
                    <strong>{f.q}</strong>
                    <p>{f.a}</p>
                  </div>
                ))}
                <a className="fp-btn fp-btn--solid fp-modal__cta" href="#fp-contact" onClick={() => setOpenService(null)}>
                  Discuss this service
                </a>
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}