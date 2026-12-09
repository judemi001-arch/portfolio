"use client";

import { useEffect, useRef, useState } from "react";
import { buildCtaHref, findCategory } from "@/lib/showcase";
import "@/app/showcase-corporate.css";

type View = "home" | "divisions" | "leadership" | "careers" | "investor" | "contact";

const VIEWS: { id: View; label: string }[] = [
  { id: "home", label: "Overview" },
  { id: "divisions", label: "Divisions" },
  { id: "leadership", label: "Leadership" },
  { id: "careers", label: "Careers" },
  { id: "investor", label: "Investors" },
  { id: "contact", label: "Contact" },
];

type Division = {
  id: string;
  n: string;
  title: string;
  copy: string;
  long: string;
  facts: { value: string; label: string }[];
};

const DIVISIONS: Division[] = [
  {
    id: "infrastructure",
    n: "Division 01",
    title: "Infrastructure",
    copy: "Ports, rail and energy programmes delivered across West and East Africa.",
    long: "Harmattan Infrastructure plans, finances and operates the physical backbone of emerging economies — deep-water terminals, standard-gauge rail and distributed energy. We hold long concessions rather than short contracts, which means our assets outlive the political cycle and our communities outlive the construction phase.",
    facts: [
      { value: "₦3.1tn", label: "Capital programme under management" },
      { value: "14", label: "Concessions across 9 countries" },
      { value: "4,200 km", label: "Rail and road under operation" },
    ],
  },
  {
    id: "capital",
    n: "Division 02",
    title: "Capital",
    copy: "Fund structuring and long-horizon investment for institutional clients.",
    long: "Harmattan Capital structures and manages patient capital for pension funds, sovereign investors and family offices. Our mandate horizon is fifteen years by design — we invest where others cannot, and we report accordingly. The Cassia Fund has completed two full investment cycles without a distressed exit.",
    facts: [
      { value: "$4.8bn", label: "Assets under management" },
      { value: "15-year", label: "Standard fund horizon" },
      { value: "97%", label: "Client retention over five years" },
    ],
  },
  {
    id: "advisory",
    n: "Division 03",
    title: "Advisory",
    copy: "Strategy, risk and transformation advice for boards and executives.",
    long: "Harmattan Advisory is a partner-led practice serving boards and executive committees on the decisions that cannot be deferred: market entry, regulatory posture, capital allocation and institutional transformation. Every engagement is staffed by a named partner who remains accountable to close.",
    facts: [
      { value: "120+", label: "Board engagements since 1998" },
      { value: "31", label: "Jurisdictions advised in" },
      { value: "1 partner", label: "Accountable on every file" },
    ],
  },
  {
    id: "agribusiness",
    n: "Division 04",
    title: "Agribusiness",
    copy: "Integrated food value chains from farm gate to export terminal.",
    long: "Harmattan Agribusiness builds integrated value chains in cashew, cocoa and rice — outgrower networks, processing capacity and export logistics owned end to end. The goal is simple: keep more of the value of African food on the continent that grows it.",
    facts: [
      { value: "46,000", label: "Outgrower households supported" },
      { value: "3", label: "Processing hubs in operation" },
      { value: "22%", label: "Average outgrower income uplift" },
    ],
  },
];

const STATS = [
  { value: 6.2, prefix: "₦", suffix: "tn", label: "Projects delivered since 1998", decimals: 1 },
  { value: 31, prefix: "", suffix: "", label: "Countries with active programmes", decimals: 0 },
  { value: 2800, prefix: "", suffix: "", label: "People across 14 offices", decimals: 0 },
  { value: 97, prefix: "", suffix: "%", label: "Client retention over five years", decimals: 0 },
];

const PROJECTS = [
  {
    name: "Harbour Line",
    type: "Infrastructure · Lekki, Lagos",
    art: (
      <svg viewBox="0 0 320 180" role="img" aria-label="Illustration of a deep-water terminal at dusk">
        <defs>
          <linearGradient id="hg-p1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#28405c" />
            <stop offset="1" stopColor="#0f1c2e" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#hg-p1)" />
        <circle cx="262" cy="38" r="18" fill="#c9d6e8" opacity="0.85" />
        <rect x="0" y="120" width="320" height="60" fill="#0b1523" />
        <rect x="30" y="70" width="8" height="52" fill="#8fa7c4" />
        <rect x="28" y="62" width="120" height="6" fill="#8fa7c4" />
        <path d="M148 68 v54 M100 68 l-30 54 M100 68 l50 54" stroke="#8fa7c4" strokeWidth="3" fill="none" />
        <rect x="180" y="96" width="70" height="26" fill="#1c2c42" stroke="#8fa7c4" />
        <rect x="188" y="102" width="12" height="8" fill="#b99a5b" />
        <rect x="206" y="102" width="12" height="8" fill="#b99a5b" />
        <path d="M0 128 q80 8 160 0 t160 0" stroke="#22384f" strokeWidth="4" fill="none" />
        <path d="M0 142 q80 8 160 0 t160 0" stroke="#1a2c40" strokeWidth="4" fill="none" />
      </svg>
    ),
  },
  {
    name: "Cassia Fund",
    type: "Capital · London & Lagos",
    art: (
      <svg viewBox="0 0 320 180" role="img" aria-label="Illustration of a financial district skyline">
        <defs>
          <linearGradient id="hg-p2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4a5d74" />
            <stop offset="1" stopColor="#20303f" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#hg-p2)" />
        <rect x="34" y="70" width="34" height="110" fill="#0f1c2e" />
        <rect x="80" y="44" width="40" height="136" fill="#16273b" />
        <rect x="132" y="86" width="30" height="94" fill="#0f1c2e" />
        <rect x="174" y="56" width="46" height="124" fill="#1c2c42" />
        <rect x="232" y="98" width="36" height="82" fill="#0f1c2e" />
        {[52, 66, 80, 94].map((y) =>
          [86, 98, 110].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="8" height="6" fill="#b99a5b" opacity="0.7" />)
        )}
        <path d="M0 150 h320" stroke="#8fa7c4" strokeWidth="2" opacity="0.5" />
        <circle cx="266" cy="34" r="12" fill="none" stroke="#c9d6e8" strokeWidth="2" opacity="0.7" />
      </svg>
    ),
  },
  {
    name: "Meridian Tower",
    type: "Advisory seat · Abuja",
    art: (
      <svg viewBox="0 0 320 180" role="img" aria-label="Illustration of a tower against harmattan haze">
        <defs>
          <linearGradient id="hg-p3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5c718a" />
            <stop offset="1" stopColor="#2c3d50" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#hg-p3)" />
        <path d="M150 20 l30 20 v140 h-60 v-140 z" fill="#0f1c2e" />
        <path d="M150 20 l30 20 h-60 z" fill="#1c2c42" />
        {[56, 76, 96, 116, 136, 156].map((y) => (
          <rect key={y} x="128" y={y} width="54" height="5" fill="#8fa7c4" opacity="0.55" />
        ))}
        <rect x="60" y="110" width="44" height="70" fill="#16273b" />
        <rect x="216" y="122" width="40" height="58" fill="#16273b" />
        <path d="M0 168 q80 -14 160 -4 t160 -6" stroke="#c9d6e8" strokeWidth="3" fill="none" opacity="0.35" />
      </svg>
    ),
  },
];

const PEOPLE = [
  { name: "Adu Falade", role: "Group Chairman", bio: "Founded the group in 1998 after two decades in project finance at the Development Bank of Southern Africa.", tint: "#28405c" },
  { name: "Ngozi Eze", role: "Group Chief Executive", bio: "Former infrastructure secretary; led the Lekki concession renegotiation that halved the state's cost of capital.", tint: "#1c2c42" },
  { name: "Samuel Oyerinde", role: "Chief Financial Officer", bio: "Twenty years in capital markets; built Cassia into the group's flagship long-horizon fund.", tint: "#3a4f68" },
  { name: "Amina Bello", role: "Managing Director, Agribusiness", bio: "Agricultural economist who converted the northern rice programme into a profitable outgrower network.", tint: "#22384f" },
];

const NEWS = [
  {
    date: "November 2026",
    title: "Harbour Line phase two opens eleven months early",
    body: "The expanded deep-water terminal at Lekki will handle 1.8 million TEU from January, four months ahead of the contractual date. Phase two added 900 metres of quay and the group's first rail-linked dry port.",
  },
  {
    date: "October 2026",
    title: "Cassia Fund completes second secondary purchase",
    body: "Cassia II has acquired a $210m portfolio of infrastructure debt across three West African markets, extending the fund's weighted-average horizon to 11.4 years.",
  },
  {
    date: "September 2026",
    title: "Group publishes its twelfth annual impact statement",
    body: "The statement records a 22% average income uplift across 46,000 outgrower households and confirms the group's 2030 emissions targets remain on track.",
  },
];

const PILLARS = [
  { title: "Clean energy transition", copy: "₦480bn committed to grid solar, gas-to-power and interconnection through 2030.", pct: 68, note: "68% of 2030 target committed" },
  { title: "Community capital", copy: "Every concession carries a local development fund governed by community boards.", pct: 100, note: "All 14 concessions covered" },
  { title: "Operational emissions", copy: "Scope 1 and 2 emissions down 31% from the 2019 baseline, ahead of schedule.", pct: 62, note: "62% of 2030 reduction achieved" },
];

const JOBS = [
  { title: "Head of Rail Operations", div: "Infrastructure", loc: "Lagos", type: "Full-time · Senior" },
  { title: "Infrastructure Analyst", div: "Infrastructure", loc: "Abuja", type: "Full-time · Mid-level" },
  { title: "Fund Accountant", div: "Capital", loc: "London / Lagos", type: "Full-time · Mid-level" },
  { title: "Portfolio Manager, Debt", div: "Capital", loc: "London", type: "Full-time · Senior" },
  { title: "Partner, Transformation", div: "Advisory", loc: "Lagos", type: "Full-time · Partner" },
  { title: "Regulatory Counsel", div: "Advisory", loc: "Abuja", type: "Full-time · Senior" },
  { title: "Outgrower Programme Lead", div: "Agribusiness", loc: "Kaduna", type: "Full-time · Senior" },
];

const REPORTS = [
  {
    date: "Q3 2026",
    title: "Quarterly trading statement",
    sum: "Group revenue up 14% year on year, driven by the Lekki terminal expansion and first full year of the Cassia II management fee. Headline operating margin held at 38%.",
  },
  {
    date: "FY 2025",
    title: "Annual report & accounts",
    sum: "Total assets crossed ₦9.4tn for the first time. The board has proposed a final dividend of ₦4.20 per share, a 12% increase, citing infrastructure cash flow visibility.",
  },
  {
    date: "FY 2025",
    title: "Sustainability & impact statement",
    sum: "Twelfth annual statement: outgrower income up 22%, operational emissions down 31%, and community development funds now governing every concession.",
  },
];

const DIV_NAMES = ["All divisions", ...DIVISIONS.map((d) => d.title)];

function CountUp({ target, prefix, suffix, decimals }: { target: number; prefix: string; suffix: string; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [val, setVal] = useState(reduce ? target : 0);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setVal(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          obs.disconnect();
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, reduce]);
  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

function Portrait({ name, tint }: { name: string; tint: string }) {
  const initials = name.split(" ").map((p) => p[0]).join("");
  return (
    <svg viewBox="0 0 80 80" role="img" aria-label={`${name}, abstract portrait`}>
      <defs>
        <linearGradient id={`hg-pt-${initials}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={tint} />
          <stop offset="1" stopColor="#0f1c2e" />
        </linearGradient>
      </defs>
      <rect width="80" height="80" rx="40" fill={`url(#hg-pt-${initials})`} />
      <circle cx="40" cy="30" r="12" fill="#c9d6e8" opacity="0.9" />
      <path d="M18 68 a22 16 0 0 1 44 0 z" fill="#c9d6e8" opacity="0.75" />
      <text x="40" y="76" textAnchor="middle" fontSize="9" fill="#8fa7c4" fontFamily="Georgia, serif" letterSpacing="2">
        {initials}
      </text>
    </svg>
  );
}

export function CorporateSample() {
  const [view, setView] = useState<View>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [division, setDivision] = useState<Division | null>(null);
  const [openArticle, setOpenArticle] = useState<number | null>(null);
  const [openReport, setOpenReport] = useState<number | null>(null);
  const [dlNote, setDlNote] = useState<number | null>(null);
  const [jobFilter, setJobFilter] = useState("All divisions");
  const [job, setJob] = useState<(typeof JOBS)[number] | null>(null);
  const [applied, setApplied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", topic: "General enquiry", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view]);

  useEffect(() => {
    if (!job && !sent) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setJob(null);
        setApplied(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [job, sent]);

  const go = (v: View) => {
    setView(v);
    setMenuOpen(false);
    setDivision(null);
  };
  const ctaHref = buildCtaHref(findCategory("corporate")!, "showcase");
  const shownJobs = JOBS.filter((j) => jobFilter === "All divisions" || j.div === jobFilter);

  const submitContact = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) errs.message = "Please tell us a little more (10+ characters).";
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSent(true);
  };

  return (
    <div className="hg">
      <header className="hg-nav">
        <button type="button" className="hg-logo" onClick={() => go("home")}>
          HARMATTAN <em>Group</em>
        </button>
        <button
          type="button"
          className="hg-burger"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav className={`hg-links${menuOpen ? " hg-links--open" : ""}`} aria-label="Corporate sections">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              className="hg-link"
              aria-current={view === v.id}
              onClick={() => go(v.id)}
            >
              {v.label}
            </button>
          ))}
        </nav>
      </header>

      {view === "home" ? (
        <>
          <section className="hg-hero">
            <p className="hg-kicker">Established 1998 · Lagos &amp; Abuja</p>
            <h1>
              Built for the <em>long horizon.</em>
            </h1>
            <p className="hg-lede">
              Harmattan Group invests in and operates the infrastructure, capital,
              advisory and agribusiness services that economies run on — patiently,
              measurably, and for the very long term.
            </p>
            <div className="hg-hero__row">
              <button type="button" className="hg-btn hg-btn--solid" onClick={() => go("divisions")}>
                Explore the group
              </button>
              <button type="button" className="hg-btn" onClick={() => go("investor")}>
                Investor information
              </button>
            </div>
          </section>

          <section className="hg-sec" aria-label="Key figures">
            <h2>The group in figures.</h2>
            <p className="hg-sec__sub">Twenty-eight years of compounding, across four divisions and thirty-one countries.</p>
            <div className="hg-stats">
              {STATS.map((s) => (
                <div className="hg-stat" key={s.label}>
                  <strong>
                    <CountUp target={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
                  </strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <p className="hg-note">Figures shown are illustrative demonstration data.</p>
          </section>

          <section className="hg-sec" style={{ paddingTop: 0 }}>
            <h2>Four divisions, one standard.</h2>
            <p className="hg-sec__sub">Each division is operated independently and held to the same test: would we sign our own name to this?</p>
            <div className="hg-divgrid">
              {DIVISIONS.map((d) => (
                <button key={d.id} type="button" className="hg-div" onClick={() => { setDivision(d); }}>
                  <span className="hg-div__n">{d.n}</span>
                  <h3>{d.title}</h3>
                  <p>{d.copy}</p>
                  <span className="hg-div__more">Read the division brief →</span>
                </button>
              ))}
            </div>
          </section>

          <section className="hg-sec" style={{ paddingTop: 0 }} aria-label="Selected work">
            <h2>Selected work.</h2>
            <p className="hg-sec__sub">A fraction of the programme portfolio. Each asset is held for decades, not deal cycles.</p>
            <div className="hg-projs">
              {PROJECTS.map((p) => (
                <figure className="hg-proj" key={p.name}>
                  {p.art}
                  <figcaption>
                    <strong>{p.name}</strong>
                    <span>{p.type}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </>
      ) : null}

      {view === "divisions" ? (
        <section className="hg-sec">
          {division ? (
            <div className="hg-detail">
              <button type="button" className="hg-back" onClick={() => setDivision(null)}>← All divisions</button>
              <p className="hg-kicker" style={{ color: "#b99a5b" }}>{division.n}</p>
              <h3>{division.title}</h3>
              <p className="hg-detail__copy">{division.long}</p>
              <div className="hg-detail__facts">
                {division.facts.map((f) => (
                  <div className="hg-fact" key={f.label}>
                    <strong>{f.value}</strong>
                    <span>{f.label}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 30, display: "flex", gap: 12, flexWrap: "wrap" }}>
                {DIVISIONS.filter((d) => d.id !== division.id).map((d) => (
                  <button key={d.id} type="button" className="hg-chip" onClick={() => setDivision(d)}>
                    Next: {d.title} →
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <h2>The divisions.</h2>
              <p className="hg-sec__sub">Select a division to read its brief, mandate and current figures.</p>
              <div className="hg-divgrid">
                {DIVISIONS.map((d) => (
                  <button key={d.id} type="button" className="hg-div" onClick={() => setDivision(d)}>
                    <span className="hg-div__n">{d.n}</span>
                    <h3>{d.title}</h3>
                    <p>{d.copy}</p>
                    <span className="hg-div__more">Read the division brief →</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </section>
      ) : null}

      {view === "leadership" ? (
        <section className="hg-sec">
          <h2>Leadership.</h2>
          <p className="hg-sec__sub">The group is led by a small executive committee with an average of nineteen years&rsquo; tenure.</p>
          <div className="hg-people">
            {PEOPLE.map((p) => (
              <article className="hg-person" key={p.name}>
                <Portrait name={p.name} tint={p.tint} />
                <h3>{p.name}</h3>
                <p className="role">{p.role}</p>
                <p className="bio">{p.bio}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {view === "careers" ? (
        <section className="hg-sec">
          <h2>Careers at Harmattan.</h2>
          <p className="hg-sec__sub">We hire slowly and keep people for decades. Current openings across the group:</p>
          <div className="hg-jobfilters" role="group" aria-label="Filter jobs by division">
            {DIV_NAMES.map((d) => (
              <button key={d} type="button" className="hg-chip" aria-pressed={jobFilter === d} onClick={() => setJobFilter(d)}>
                {d}
              </button>
            ))}
          </div>
          {shownJobs.length === 0 ? (
            <p className="hg-jobs__empty">No openings in this division right now — try another.</p>
          ) : (
            <div className="hg-jobs">
              {shownJobs.map((j) => (
                <button key={j.title} type="button" className="hg-job" onClick={() => { setJob(j); setApplied(false); }}>
                  <strong>{j.title}</strong>
                  <span className="meta">
                    {j.div} · {j.loc} · {j.type}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      ) : null}

      {view === "investor" ? (
        <section className="hg-sec">
          <h2>Investor information.</h2>
          <p className="hg-sec__sub">Reporting the group publishes each quarter and year. Select a report to read its summary.</p>
          <div className="hg-reports">
            {REPORTS.map((r, i) => (
              <article className="hg-report" key={r.title}>
                <div className="hg-report__row">
                  <strong>{r.title}</strong>
                  <time>{r.date}</time>
                  <button
                    type="button"
                    className="hg-toggle"
                    aria-expanded={openReport === i}
                    onClick={() => setOpenReport(openReport === i ? null : i)}
                  >
                    {openReport === i ? "Hide summary −" : "Read summary +"}
                  </button>
                </div>
                {openReport === i ? (
                  <>
                    <p className="hg-report__sum">{r.sum}</p>
                    <button type="button" className="hg-report__dl" onClick={() => setDlNote(dlNote === i ? null : i)}>
                      Download PDF
                    </button>
                    {dlNote === i ? (
                      <p className="hg-note">Downloads are disabled in this demonstration — the full report ships with the production site.</p>
                    ) : null}
                  </>
                ) : null}
              </article>
            ))}
          </div>
          <p className="hg-note">All financial figures are illustrative demonstration data.</p>
        </section>
      ) : null}

      {view === "contact" ? (
        <section className="hg-sec hg-sec--dark">
          <h2>Speak with the group.</h2>
          <p className="hg-sec__sub">Press, investor relations and partnership enquiries are handled by our Lagos office within one working day.</p>
          {sent ? (
            <div className="hg-ok" role="status">
              <strong>Enquiry received.</strong>
              Thank you, {form.name.split(" ")[0]}. This is a demonstration form — no message was sent, but in the production
              site your enquiry would reach our Lagos office immediately with a reference number.
            </div>
          ) : (
            <form className="hg-form" onSubmit={submitContact} noValidate>
              <label>
                Full name
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                {errors.name ? <span className="hg-err">{errors.name}</span> : null}
              </label>
              <label>
                Email
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                {errors.email ? <span className="hg-err">{errors.email}</span> : null}
              </label>
              <label>
                Enquiry type
                <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                  {["General enquiry", "Investor relations", "Press", "Partnership", "Careers"].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label>
                Message
                <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                {errors.message ? <span className="hg-err">{errors.message}</span> : null}
              </label>
              <div>
                <button type="submit" className="hg-btn hg-btn--solid">Send enquiry</button>
              </div>
            </form>
          )}
        </section>
      ) : null}

      {view === "home" ? (
        <>
          <section className="hg-sec hg-sec--dark" aria-label="Sustainability">
            <p className="hg-kicker">Impact &amp; sustainability</p>
            <h2 style={{ color: "#fff" }}>The ledger we also keep.</h2>
            <p className="hg-sec__sub">Every concession is measured against three commitments, published annually.</p>
            <div className="hg-pillars">
              {PILLARS.map((p) => (
                <article className="hg-pillar" key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.copy}</p>
                  <div className="hg-pillar__meter" aria-hidden="true"><i style={{ width: `${p.pct}%` }} /></div>
                  <small>{p.note}</small>
                </article>
              ))}
            </div>
          </section>

          <section className="hg-sec" aria-label="News">
            <h2>News &amp; insights.</h2>
            <p className="hg-sec__sub">From the group&rsquo;s newsroom. Select an item to read the full note.</p>
            <div className="hg-news">
              {NEWS.map((a, i) => (
                <article className="hg-article" key={a.title}>
                  <time>{a.date}</time>
                  <h3>{a.title}</h3>
                  <button
                    type="button"
                    className="hg-toggle"
                    aria-expanded={openArticle === i}
                    onClick={() => setOpenArticle(openArticle === i ? null : i)}
                  >
                    {openArticle === i ? "Collapse −" : "Read note +"}
                  </button>
                  {openArticle === i ? <p className="hg-article__body">{a.body}</p> : null}
                </article>
              ))}
            </div>
          </section>

          <section className="hg-quote" aria-label="Testimonial">
            <blockquote>
              “In fifteen years of working with Harmattan, the deliverable has never been
              the surprise. The judgement has always been.”
              <cite>— Chair, Cassia Fund</cite>
            </blockquote>
          </section>
        </>
      ) : null}

      <div className="hg-build">
        <a href={ctaHref}>
          Build something like this <span aria-hidden="true">↗</span>
        </a>
      </div>

      <footer className="hg-foot">
        <span>© Harmattan Group — demonstration site by Khalifa!!</span>
        <span>Registered in England &amp; Wales · Illustrative data</span>
      </footer>

      {job ? (
        <div className="hg-overlay" role="dialog" aria-modal="true" aria-labelledby="hg-job-title" ref={overlayRef}>
          <button type="button" className="hg-overlay__scrim" aria-label="Close job details" onClick={() => { setJob(null); setApplied(false); }} />
          <div className="hg-sheet">
            <div className="hg-sheet__head">
              <h3 id="hg-job-title">{job.title}</h3>
              <button type="button" ref={closeRef} className="hg-sheet__close" aria-label="Close" onClick={() => { setJob(null); setApplied(false); }}>×</button>
            </div>
            <div className="hg-tagrow">
              <span>{job.div}</span>
              <span>{job.loc}</span>
              <span>{job.type}</span>
            </div>
            {applied ? (
              <div className="hg-ok" style={{ color: "#45596e", borderColor: "var(--hg-line)" }} role="status">
                <strong style={{ color: "var(--hg-ink)" }}>Application noted (demo).</strong>
                In the production site this would open a secure application form and email you a reference number. Nothing was submitted here.
              </div>
            ) : (
              <>
                <p>
                  You would report directly into the division&rsquo;s leadership team and own outcomes, not
                  hours. Harmattan operates a four-day intensive cycle followed by protected recovery
                  weeks — the work is long-horizon, and so are the people who do it.
                </p>
                <p style={{ marginTop: 10 }}>
                  We assess for judgement and integrity first; the CV only opens the conversation.
                </p>
                <div style={{ marginTop: 18 }}>
                  <button type="button" className="hg-btn hg-btn--dark" onClick={() => setApplied(true)}>
                    Apply for this role
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}