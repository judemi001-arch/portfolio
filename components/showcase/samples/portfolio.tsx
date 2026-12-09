"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { buildCtaHref, findCategory } from "@/lib/showcase";
import "@/app/showcase-portfolio.css";

type Cat = "Brand" | "Digital" | "Motion" | "Editorial";
type Art = "poster" | "system" | "screen" | "type" | "grid" | "wave" | "stack" | "orbit";

type Project = {
 id: string;
 title: string;
 cat: Cat;
 year: string;
 tagline: string;
 art: Art;
 palette: [string, string, string];
 challenge: string;
 approach: string;
 outcome: string;
 metrics: { n: string; l: string }[];
};

const PROJECTS: Project[] = [
 {
  id: "itan", title: "Ìtàn Festival", cat: "Brand", year: "2026",
  tagline: "Identity for a storytelling festival that refuses to whisper.",
  art: "poster", palette: ["#111111", "#d7ff3e", "#f4f1ea"],
  challenge: "A ten-year-old festival had grown loud and organic, but its identity was ageing — one logo, no system, nothing that could carry ten programme strands.",
  approach: "We built a typographic system from oral-tradition motifs: a display face stretched like a talking drum, a colour script that changes per strand, and a poster grammar the volunteer team could run themselves.",
  outcome: "Six weeks from kickoff to launch. Volunteer-designed posters that still look on-system, and a festival brand that finally scales.",
  metrics: [{ n: "3.2×", l: "ticket sales YoY" }, { n: "10", l: "programme strands" }, { n: "6 wks", l: "to launch" }],
 },
 {
  id: "grocer", title: "Grocer Co", cat: "Brand", year: "2025",
  tagline: "A neighbourhood grocer with the confidence of a national brand.",
  art: "system", palette: ["#a12d12", "#ff7a59", "#f4f1ea"],
  challenge: "Competing with supermarket chains on price while beloved for its produce. Needed packaging that felt premium without losing its market grit.",
  approach: "A crate-and-stamp system: one grid, one bold ink colour per category, and hand-set numbering that turns every crate into a limited run.",
  outcome: "Packaging rolled across 40 stores; the crate became the shelf-blocking device buyers now ask for.",
  metrics: [{ n: "40", l: "stores rebranded" }, { n: "+18%", l: "dwell time" }, { n: "1", l: "ink per category" }],
 },
 {
  id: "mute", title: "Mute Speaker", cat: "Digital", year: "2025",
  tagline: "Launch site and product film for a speaker that does nothing.",
  art: "screen", palette: ["#155e9e", "#8ad8ff", "#0d1b2a"],
  challenge: "A deliberate no-noise speaker needed a launch story that felt honest about silence — impossible to show on a feed built on noise.",
  approach: "A site that mutes itself as you scroll, with a WebGL-free canvas film rendered as layered type and grain. Every interaction removes something instead of adding it.",
  outcome: "Sold out its first production run; the launch film was picked up by three design newsletters.",
  metrics: [{ n: "0", l: "units left, run one" }, { n: "92s", l: "avg site dwell" }, { n: "3", l: "press features" }],
 },
 {
  id: "archive9", title: "Archive 9", cat: "Editorial", year: "2024",
  tagline: "A printed and digital archive of nine forgotten Lagos studios.",
  art: "type", palette: ["#8f887a", "#e8e2d4", "#2b2a26"],
  challenge: "Oral histories existed as scattered tapes and photos. No owner, no budget, no reason for people over forty to care.",
  approach: "We treated the archive as a character: monospaced transcripts set against large archival plates, an index that reads like a set of contact sheets.",
  outcome: "A 220-page book and a site that now serves university courses — the archive found its audience a decade late but all at once.",
  metrics: [{ n: "220", l: "pages" }, { n: "9", l: "studios restored" }, { n: "4", l: "uni courses" }],
 },
 {
  id: "fieldnote", title: "Fieldnote", cat: "Digital", year: "2026",
  tagline: "A research tool that feels like a paper notebook, not a dashboard.",
  art: "grid", palette: ["#22443a", "#9fdcb8", "#101f1a"],
  challenge: "Field researchers wanted calm software. Every competitor was a metric wall; adoption kept dying at onboarding.",
  approach: "One column, one question, one capture per screen. Structure appears only when you ask for it — the interface stays out of the field.",
  outcome: "Onboarding drop-off fell by two thirds; the tool is now the default kit for two research agencies.",
  metrics: [{ n: "−67%", l: "onboarding drop-off" }, { n: "1", l: "question per screen" }, { n: "2", l: "agency rollouts" }],
 },
 {
  id: "radioke", title: "Radio Ké", cat: "Motion", year: "2025",
  tagline: "Motion identity for an internet radio built on static.",
  art: "wave", palette: ["#3d1f5c", "#c9a6ff", "#12081f"],
  challenge: "A station streaming lo-fi and static needed a visual language that made *noise* feel curated.",
  approach: "Audio-reactive generative waveforms as the only brand asset: every show, every drop, every host gets their own signature band of static.",
  outcome: "The waveform now identifies shows faster than the title cards it replaced; the system runs without a designer in the loop.",
  metrics: [{ n: "∞", l: "unique assets" }, { n: "48", l: "show signatures" }, { n: "0", l: "designer hours/mo" }],
 },
 {
  id: "cutlass", title: "Cutlass Coffee", cat: "Brand", year: "2024",
  tagline: "Specialty coffee with a packaging line named after pirates.",
  art: "stack", palette: ["#5c1f1f", "#f0b429", "#1a0d0d"],
  challenge: "A roaster's origins stories were rich but invisible; bags all read the same at shelf distance.",
  approach: "Each origin got a crew, a flag and a cut — an illustrated hierarchy that makes the range readable from three metres.",
  outcome: "The range now sells itself by curiosity; two blends crossed into national retail the same season.",
  metrics: [{ n: "7", l: "origins, one grid" }, { n: "2", l: "national listings" }, { n: "3m", l: "shelf readability" }],
 },
 {
  id: "orbita", title: "Óríta Bank", cat: "Digital", year: "2026",
  tagline: "Onboarding for a bank that explains itself before it asks.",
  art: "orbit", palette: ["#1b2a6b", "#7ce8ff", "#0b1026"],
  challenge: "A challenger bank had brilliant product and a 40% onboarding cliff. Compliance language met first-time smartphone users.",
  approach: "We rewrote the journey as a conversation: one decision per screen, plain language first, legal in plain sight — never in a modal.",
  outcome: "Drop-off halved before launch week; the copy system now underwrites every product announcement.",
  metrics: [{ n: "−50%", l: "onboarding cliff" }, { n: "1", l: "decision per screen" }, { n: "11", l: "days to ship" }],
 },
];

const CAPS = [
 { n: "Art direction", d: "A point of view, enforced weekly." },
 { n: "Brand identity", d: "Systems built to outlive launches." },
 { n: "Motion design", d: "Movement with intent, not decoration." },
 { n: "Web design & build", d: "Sites that load like they're printed." },
 { n: "Editorial", d: "Print, digital, or both at once." },
 { n: "3D & render", d: "Depth when flat won't carry it." },
];

const PROCESS = [
 { n: "01", t: "Listen", d: "Two weeks of interviews, audits and honest questions. No decks yet." },
 { n: "02", t: "Draw", d: "Ugly, fast, many. We show everything and defend nothing." },
 { n: "03", t: "Build the system", d: "The version that survives your team without us." },
 { n: "04", t: "Ship & hand over", d: "Files, guidelines, and a working session. Then we get out of the way." },
];

const TESTIMONIALS = [
 { q: "They shipped our identity in six weeks and it's still the loudest thing in the category.", n: "Adéola B., Ìtàn Festival" },
 { q: "First studio that showed us the ugly versions on purpose. It bought a year of trust.", n: "Kunle O., Grocer Co" },
 { q: "Our onboarding cliff wasn't a design problem until it was. That's the whole review.", n: "Simi A., Óríta Bank" },
];

const CATS: ("All" | Cat)[] = ["All", "Brand", "Digital", "Motion", "Editorial"];

const ctaHref = buildCtaHref(findCategory("portfolio")!, "showcase");

/* ---------- Original SVG artwork, one composition per project ---------- */

function ProjectArt({ p, big }: { p: Project; big?: boolean }) {
 const [ink, pop, paper] = p.palette;
 const g = `kf-${p.id}${big ? "-b" : ""}`;
 const wrap = (children: React.ReactNode, bg = ink) => (
  <svg viewBox="0 0 400 300" className="kf-art" role="img" aria-label={`${p.title} artwork`} preserveAspectRatio="xMidYMid slice">
   <defs>
    <linearGradient id={`${g}-bg`} x1="0" y1="0" x2="1" y2="1">
     <stop offset="0" stopColor={bg} />
     <stop offset="1" stopColor={ink} />
    </linearGradient>
   </defs>
   <rect width="400" height="300" fill={`url(#${g}-bg)`} />
   {children}
  </svg>
 );

 switch (p.art) {
  case "poster":
   return wrap(
    <>
     <text x="200" y="118" textAnchor="middle" fontSize="86" fontWeight="900" fill={pop} fontFamily="inherit" letterSpacing="-4">ÌTÀN</text>
     <text x="200" y="160" textAnchor="middle" fontSize="20" fill={paper} fontFamily="monospace" letterSpacing="10">FESTIVAL 26</text>
     {[70, 110, 150, 190, 230, 270, 310, 350].map((x, i) => (
      <rect key={x} x={x - 4} y={190} width="8" height={40 + (i % 3) * 22} rx="4" fill={i % 2 ? paper : pop} opacity={i % 2 ? 0.5 : 0.9} />
     ))}
     <circle cx="352" cy="52" r="26" fill="none" stroke={pop} strokeWidth="3" />
     <circle cx="48" cy="256" r="14" fill={pop} />
    </>, "#161616");
  case "system":
   return wrap(
    <>
     {[[40, 40, 140, 100], [195, 40, 165, 100], [40, 155, 90, 105], [145, 155, 100, 105], [260, 155, 100, 105]].map(([x, y, w, h], i) => (
      <rect key={i} x={x} y={y} width={w} height={h} rx="10" fill={i % 2 ? paper : pop} opacity={i % 2 ? 0.92 : 0.85} />
     ))}
     <text x="110" y="100" textAnchor="middle" fontSize="52" fontWeight="900" fill={ink}>G</text>
     <text x="277" y="96" textAnchor="middle" fontSize="15" fill={ink} fontFamily="monospace" letterSpacing="4">CRATE No.7</text>
     <text x="85" y="215" textAnchor="middle" fontSize="26" fontWeight="800" fill={ink}>01</text>
     <text x="195" y="215" textAnchor="middle" fontSize="26" fontWeight="800" fill={paper}>02</text>
     <text x="310" y="215" textAnchor="middle" fontSize="26" fontWeight="800" fill={ink}>03</text>
    </>);
  case "screen":
   return wrap(
    <>
     <rect x="60" y="36" width="280" height="188" rx="14" fill={paper} opacity="0.1" stroke={pop} strokeWidth="2" />
     <rect x="84" y="60" width="120" height="10" rx="5" fill={pop} />
     <rect x="84" y="82" width="200" height="6" rx="3" fill={paper} opacity="0.4" />
     <rect x="84" y="96" width="170" height="6" rx="3" fill={paper} opacity="0.25" />
     <circle cx="200" cy="164" r="30" fill="none" stroke={pop} strokeWidth="3" />
     <circle cx="200" cy="164" r="8" fill={pop} />
     <text x="200" y="262" textAnchor="middle" fontSize="14" fill={pop} fontFamily="monospace" letterSpacing="8">SILENCE, SHIPPING</text>
    </>);
  case "type":
   return wrap(
    <>
     {[60, 108, 156].map((y, i) => (
      <text key={y} x="34" y={y + 40} fontSize="44" fontWeight={700 - i * 8} fill={i ? paper : pop} fontFamily="monospace" opacity={i ? 0.55 : 1}>archive_{9 - i}</text>
     ))}
     <rect x="34" y="200" width="332" height="1.5" fill={paper} opacity="0.4" />
     <text x="34" y="232" fontSize="12" fill={paper} fontFamily="monospace" letterSpacing="3" opacity="0.7">NINE STUDIOS / 1974—1991 / ORAL HISTORY</text>
     <rect x="300" y="30" width="66" height="88" fill={pop} opacity="0.85" />
    </>, "#2b2a26");
  case "grid":
   return wrap(
    <>
     {Array.from({ length: 24 }).map((_, i) => {
      const x = 40 + (i % 6) * 56;
      const y = 34 + Math.floor(i / 6) * 62;
      return <rect key={i} x={x} y={y} width="44" height="50" rx="6" fill={i % 7 === 2 ? pop : paper} opacity={i % 7 === 2 ? 0.95 : 0.14} />;
     })}
     <text x="40" y="290" fontSize="13" fill={pop} fontFamily="monospace" letterSpacing="4">FIELDNOTE — CAPTURE 07 / 07</text>
    </>);
  case "wave":
   return wrap(
    <>
     {[0, 1, 2].map((row) => (
      <path key={row} d={`M0 ${90 + row * 46} ${Array.from({ length: 20 }).map((_, i) => `q 10 ${i % 2 ? 26 - row * 6 : -(26 - row * 6)} 20 0`).join(" ")}`} fill="none" stroke={row === 1 ? pop : paper} strokeWidth={row === 1 ? 4 : 2} opacity={row === 1 ? 1 : 0.45} />
     ))}
     <circle cx="330" cy="52" r="22" fill={pop} opacity="0.9" />
     <text x="34" y="52" fontSize="13" fill={paper} fontFamily="monospace" letterSpacing="5" opacity="0.8">RADIO KÉ · 88.7</text>
    </>, "#1a0f2e");
  case "stack":
   return wrap(
    <>
     {[[80, 30, "#5c1f1f"], [50, 70, "#7a2b2b"], [20, 110, "#8f3535"]].map(([x, y, c], i) => (
      <rect key={i} x={Number(x) - 30 + i * 14} y={Number(y) + 40} width="200" height="240" rx="12" fill={c as string} stroke={paper} strokeWidth="2" transform={`rotate(${-6 + i * 6} ${Number(x) + 70} 160)`} />
     ))}
     <circle cx="300" cy="90" r="44" fill={pop} />
     <text x="300" y="98" textAnchor="middle" fontSize="34" fontWeight="900" fill="#1a0d0d">C7</text>
     <text x="255" y="266" fontSize="12" fill={paper} fontFamily="monospace" letterSpacing="3" opacity="0.8">CUT &amp; FLAG No.7</text>
    </>, "#2e1212");
  case "orbit":
   return wrap(
    <>
     {[50, 82, 114].map((r) => (
      <circle key={r} cx="200" cy="150" r={r} fill="none" stroke={paper} strokeWidth="1.5" opacity="0.3" />
     ))}
     <circle cx="200" cy="150" r="22" fill={pop} />
     <circle cx="282" cy="150" r="9" fill={paper} />
     <circle cx="128" cy="86" r="6" fill={pop} opacity="0.8" />
     <circle cx="248" cy="230" r="5" fill={paper} opacity="0.6" />
     <text x="200" y="286" textAnchor="middle" fontSize="13" fill={pop} fontFamily="monospace" letterSpacing="6">ÓRÍTA — OPEN AN ACCOUNT</text>
    </>, "#10173d");
 }
}

/* ---------- Overlay with focus trap ---------- */

function ProjectOverlay({ p, onClose }: { p: Project; onClose: () => void }) {
 const panel = useRef<HTMLDivElement>(null);
 const closeBtn = useRef<HTMLButtonElement>(null);

 useEffect(() => {
  closeBtn.current?.focus();
  const prev = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  const onKey = (e: KeyboardEvent) => {
   if (e.key === "Escape") onClose();
   if (e.key !== "Tab" || !panel.current) return;
   const focusable = Array.from(
    panel.current.querySelectorAll<HTMLElement>('button, a[href], input, [tabindex]:not([tabindex="-1"])')
   ).filter((el) => !el.hasAttribute("disabled"));
   if (!focusable.length) return;
   const first = focusable[0];
   const last = focusable[focusable.length - 1];
   if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
   else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  window.addEventListener("keydown", onKey);
  return () => {
   window.removeEventListener("keydown", onKey);
   document.body.style.overflow = prev;
  };
 }, [onClose]);

 return (
  <div className="kf-overlay-layer">
   <button type="button" className="kf-overlay-scrim" aria-label="Close project" onClick={onClose} />
   <div ref={panel} className="kf-overlay" role="dialog" aria-modal="true" aria-labelledby="kf-overlay-title">
    <div className="kf-overlay__head">
     <span className="kf-overlay__cat">{p.cat} · {p.year}</span>
     <button type="button" ref={closeBtn} className="kf-overlay__close" aria-label="Close project" onClick={onClose}>×</button>
    </div>
    <div className="kf-overlay__hero">
     <ProjectArt p={p} big />
     <h2 id="kf-overlay-title" className="kf-overlay__title">{p.title}</h2>
     <p className="kf-overlay__tagline">{p.tagline}</p>
    </div>
    <div className="kf-overlay__metrics">
     {p.metrics.map((m) => (
      <div key={m.l}><strong>{m.n}</strong><span>{m.l}</span></div>
     ))}
    </div>
    <div className="kf-overlay__body">
     {[["Challenge", p.challenge], ["Approach", p.approach], ["Outcome", p.outcome]].map(([h, t]) => (
      <section key={h}>
       <h3>{h}</h3>
       <p>{t}</p>
      </section>
     ))}
    </div>
    <div className="kf-overlay__cta">
     <a className="kf-btn" href={ctaHref}>Build something like this ↗</a>
    </div>
   </div>
  </div>
 );
}

/* ---------- Main ---------- */

export function PortfolioSample() {
 const [filter, setFilter] = useState<"All" | Cat>("All");
 const [open, setOpen] = useState<Project | null>(null);
 const [menuOpen, setMenuOpen] = useState(false);
 const menuBtn = useRef<HTMLButtonElement>(null);

 const [form, setForm] = useState({ name: "", email: "", brief: "" });
 const [errors, setErrors] = useState<Record<string, string>>({});
 const [sent, setSent] = useState(false);

 const closeOverlay = useCallback(() => setOpen(null), []);

 useEffect(() => {
  if (!menuOpen) return;
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenuOpen(false); menuBtn.current?.focus(); } };
  window.addEventListener("keydown", onKey);
  return () => window.removeEventListener("keydown", onKey);
 }, [menuOpen]);

 const shown = PROJECTS.filter((p) => filter === "All" || p.cat === filter);

 const submit = (e: React.FormEvent) => {
  e.preventDefault();
  const next: Record<string, string> = {};
  if (!form.name.trim()) next.name = "Tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "A valid email, please.";
  if (form.brief.trim().length < 12) next.brief = "A sentence or two about the project.";
  setErrors(next);
  if (!Object.keys(next).length) { setSent(true); setForm({ name: "", email: "", brief: "" }); }
 };

 const navLinks = [["Work", "#kf-work"], ["Studio", "#kf-studio"], ["Process", "#kf-process"], ["Contact", "#kf-contact"]] as const;

 return (
  <div className="kf2" onClick={() => menuOpen && setMenuOpen(false)}>
   <header className="kf2-head">
    <a className="kf2-logo" href="#kf-top" onClick={(e) => { e.preventDefault(); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
     Studio Ọ̀nà<span>✳</span>
    </a>
    <nav className="kf2-nav kf2-nav--desktop" aria-label="Studio">
     {navLinks.map(([l, h]) => <a key={l} href={h} onClick={() => setMenuOpen(false)}>{l}</a>)}
    </nav>
    <a className="kf2-head__cta" href={ctaHref}>Start a project ↗</a>
    <button
     type="button"
     ref={menuBtn}
     className="kf2-burger"
     aria-expanded={menuOpen}
     aria-controls="kf2-menu"
     aria-label={menuOpen ? "Close menu" : "Open menu"}
     onClick={(e) => { e.stopPropagation(); setMenuOpen((m) => !m); }}
    >
     <span /><span /><span />
    </button>
    {menuOpen && (
     <nav id="kf2-menu" className="kf2-menu" aria-label="Studio mobile">
      {navLinks.map(([l, h]) => <a key={l} href={h} onClick={() => setMenuOpen(false)}>{l}</a>)}
      <a className="kf2-menu__cta" href={ctaHref}>Start a project ↗</a>
     </nav>
    )}
   </header>
   <main id="kf-top">
    <section className="kf2-hero">
     <p className="kf2-kicker">Independent design studio — Lagos / remote</p>
     <h1>
      We make brands
      <span className="kf2-hero__loud">impossible</span>
      to scroll past.
     </h1>
     <div className="kf2-hero__foot">
      <p>A two-person studio taking on a few loud projects a year — identity, motion and websites for people tired of tasteful.</p>
      <a className="kf2-btn" href={ctaHref}>Start a project ↗</a>
     </div>
    </section>

    <div className="kf2-ticker" aria-hidden="true">
     <div className="kf2-ticker__track">
      {[0, 1].map((g) => (
       <span key={g}>Selected work 2024–2026 · Identity · Motion · Web · Packaging · Editorial ·&nbsp;</span>
      ))}
     </div>
    </div>

    <section className="kf2-work" id="kf-work">
     <div className="kf2-work__head">
      <h2>Selected work</h2>
      <div className="kf2-filters" role="group" aria-label="Filter projects">
       {CATS.map((c) => (
        <button key={c} type="button" className="kf2-chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
       ))}
      </div>
     </div>
     <div className="kf2-grid">
      {shown.map((p, i) => (
       <button
        type="button"
        key={p.id}
        className={`kf2-card kf2-card--${i % 3}`}
        onClick={() => setOpen(p)}
        aria-haspopup="dialog"
       >
        <span className="kf2-card__art"><ProjectArt p={p} /></span>
        <span className="kf2-card__foot">
         <strong>{p.title}</strong>
         <span>{p.cat} · {p.year}</span>
        </span>
        <span className="kf2-card__view" aria-hidden="true">View ↗</span>
       </button>
      ))}
     </div>
     {shown.length === 0 && <p className="kf2-empty">Nothing filed under {filter} yet — check back soon.</p>}
    </section>

    <section className="kf2-studio" id="kf-studio">
     <div className="kf2-studio__grid">
      <div>
       <h2 className="kf2-h2">Studio</h2>
       <p className="kf2-studio__big">Founded 2022. Previously in-house at two agencies and one very loud festival. We still answer our own emails.</p>
       <p className="kf2-studio__small">We work with four to six clients a year. One project at a time, senior hands only, and a rule against decks that describe work instead of showing it.</p>
      </div>
      <ul className="kf2-caps">
       {CAPS.map((c, i) => (
        <li key={c.n}><span>{String(i + 1).padStart(2, "0")}</span><strong>{c.n}</strong><em>{c.d}</em></li>
       ))}
      </ul>
     </div>
    </section>

    <section className="kf2-process" id="kf-process">
     <h2 className="kf2-h2">How it goes</h2>
     <ol className="kf2-process__steps">
      {PROCESS.map((s) => (
       <li key={s.n}>
        <span>{s.n}</span>
        <h3>{s.t}</h3>
        <p>{s.d}</p>
       </li>
      ))}
     </ol>
    </section>

    <section className="kf2-words" aria-label="Testimonials">
     {TESTIMONIALS.map((t) => (
      <figure key={t.n}>
       <blockquote>“{t.q}”</blockquote>
       <figcaption>— {t.n}</figcaption>
      </figure>
     ))}
    </section>

    <section className="kf2-contact" id="kf-contact">
     <h2>Let&apos;s make noise.</h2>
     {sent ? (
      <div className="kf2-sent" role="status">
       <p><strong>Got it, {form.name || "friend"}.</strong> We reply within two working days — usually with questions.</p>
       <button type="button" className="kf2-chip" onClick={() => setSent(false)}>Send another</button>
      </div>
     ) : (
      <form className="kf2-form" onSubmit={submit} noValidate>
       <div className="kf2-form__row">
        <label>
         <span>Name</span>
         <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} aria-invalid={!!errors.name} />
         {errors.name && <em role="alert">{errors.name}</em>}
        </label>
        <label>
         <span>Email</span>
         <input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} aria-invalid={!!errors.email} />
         {errors.email && <em role="alert">{errors.email}</em>}
        </label>
       </div>
       <label>
        <span>The project</span>
        <textarea rows={4} value={form.brief} onChange={(e) => setForm((f) => ({ ...f, brief: e.target.value }))} aria-invalid={!!errors.brief} />
        {errors.brief && <em role="alert">{errors.brief}</em>}
       </label>
       <div className="kf2-form__foot">
        <button type="submit" className="kf2-btn">Send the brief</button>
        <span>Demo form — nothing is sent anywhere.</span>
       </div>
      </form>
     )}
     <a className="kf2-contact__alt" href={ctaHref}>Prefer a guided brief? Use the khalifa! configurator ↗</a>
    </section>
   </main>
   <footer className="kf2-foot">
    <span>© Studio Ọ̀nà — demonstration site by Khalifa!!</span>
    <span>Instagram · Are.na · Behance</span>
   </footer>
   {open && <ProjectOverlay p={open} onClose={closeOverlay} />}
  </div>
 );
}