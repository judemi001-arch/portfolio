"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { findCategory, buildCtaHref } from "@/lib/showcase";
import { CATS, MENU, SIGNATURE_IDS, TESTIMONIALS, HOURS, naira, type MenuItem } from "./data";
import { FoodArt, CourtyardArt, GrillArt, MapArt } from "./illustrations";
import "@/app/showcase-restaurant.css";

const CATEGORY = findCategory("restaurant")!;
const CTA = buildCtaHref(CATEGORY, "showcase");

const TIME_SLOTS = ["16:00", "17:30", "19:00", "20:30", "22:00"];

function useFocusTrap(open: boolean, ref: React.RefObject<HTMLElement | null>, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = ref.current;
    const focusable = () =>
      panel
        ? Array.from(panel.querySelectorAll<HTMLElement>("button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])")).filter(
            (el) => !el.hasAttribute("disabled"),
          )
        : [];
    focusable()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, ref, onClose]);
}

function Spice({ level }: { level: number }) {
  return (
    <span className="eg-spice" aria-label={`Spice level ${level} of 3`}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < level ? "eg-spice__on" : ""} aria-hidden="true">●</span>
      ))}
    </span>
  );
}

function ReservationForm() {
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: TIME_SLOTS[2], guests: "2" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [code, setCode] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!/^[+\d][\d\s-]{7,}$/.test(form.phone.trim())) next.phone = "Enter a reachable phone number.";
    if (!form.date) next.date = "Pick a date.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setCode(`EG-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  if (code) {
    return (
      <div className="eg-confirm" role="status">
        <span className="eg-confirm__mark" aria-hidden="true">✓</span>
        <h3>The table is held, {form.name.split(" ")[0]}.</h3>
        <p>
          {form.guests} guest{form.guests === "1" ? "" : "s"} · {form.date} at {form.time}.
          Show this code at the door: <strong className="eg-code">{code}</strong>
        </p>
        <p className="eg-confirm__note">Demonstration only — no real booking is made.</p>
        <button type="button" className="eg-btn eg-btn--ghost" onClick={() => { setCode(null); setForm({ name: "", phone: "", date: "", time: TIME_SLOTS[2], guests: "2" }); }}>
          Make another reservation
        </button>
      </div>
    );
  }

  return (
    <form className="eg-form" onSubmit={submit} noValidate>
      <div className="eg-form__grid">
        <label>
          Name
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors.name} placeholder="Adaeze Nwosu" />
          {errors.name && <span className="eg-err">{errors.name}</span>}
        </label>
        <label>
          Phone
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} inputMode="tel" aria-invalid={!!errors.phone} placeholder="+234 802 000 0118" />
          {errors.phone && <span className="eg-err">{errors.phone}</span>}
        </label>
        <label>
          Date
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} aria-invalid={!!errors.date} />
          {errors.date && <span className="eg-err">{errors.date}</span>}
        </label>
        <label>
          Time
          <select value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })}>
            {TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>
          Guests
          <select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })}>
            {["1", "2", "3", "4", "5", "6", "7+"].map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
      </div>
      <button type="submit" className="eg-btn">Hold my table</button>
    </form>
  );
}

function EventsForm() {
  const [form, setForm] = useState({ name: "", email: "", occasion: "Private dining", guests: "12", date: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Who should we reply to?";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email.";
    if (!form.date) next.date = "Pick a preferred date.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="eg-confirm" role="status">
        <span className="eg-confirm__mark" aria-hidden="true">✓</span>
        <h3>Enquiry received.</h3>
        <p>Our events team replies within one working day to plan the {form.occasion.toLowerCase()} for {form.guests}.</p>
        <p className="eg-confirm__note">Demonstration only — no real enquiry is sent.</p>
        <button type="button" className="eg-btn eg-btn--ghost" onClick={() => setSent(false)}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="eg-form" onSubmit={submit} noValidate>
      <div className="eg-form__grid">
        <label>
          Name
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors.name} placeholder="Your name" />
          {errors.name && <span className="eg-err">{errors.name}</span>}
        </label>
        <label>
          Email
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!errors.email} placeholder="you@example.com" />
          {errors.email && <span className="eg-err">{errors.email}</span>}
        </label>
        <label>
          Occasion
          <select value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value })}>
            {["Private dining", "Chef's table buyout", "Corporate dinner", "Celebration"].map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label>
          Guests
          <select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })}>
            {["8", "10", "12", "16", "20", "30+"].map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
        <label>
          Preferred date
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} aria-invalid={!!errors.date} />
          {errors.date && <span className="eg-err">{errors.date}</span>}
        </label>
      </div>
      <button type="submit" className="eg-btn">Request the courtyard</button>
    </form>
  );
}

function MenuOverlay({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const panel = useRef<HTMLElement>(null);
  useFocusTrap(true, panel, onClose);
  return (
    <div className="eg-overlay">
      <button type="button" className="eg-scrim" aria-label="Close dish details" onClick={onClose} />
      <section ref={panel} className="eg-panel" role="dialog" aria-modal="true" aria-labelledby="eg-panel-title">
        <button type="button" className="eg-panel__close" onClick={onClose} aria-label="Close">×</button>
        <div className="eg-panel__art"><FoodArt item={item.id} kind={item.art} hue={item.hue} /></div>
        <div className="eg-panel__body">
          <p className="eg-kicker">{item.cat}</p>
          <h3 id="eg-panel-title">{item.name}</h3>
          <p className="eg-panel__desc">{item.desc}</p>
          <div className="eg-panel__meta">
            <span className="eg-price">{naira(item.price)}</span>
            <Spice level={item.spice} />
          </div>
          <ul className="eg-tags">
            {item.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className="eg-pairs"><strong>Pairs with</strong> {item.pairs}</p>
          <a className="eg-btn" href="#eg-visit" onClick={onClose}>Reserve to taste it</a>
        </div>
      </section>
    </div>
  );
}

export function RestaurantSample() {
  const [cat, setCat] = useState<string>(CATS[0]);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [detail, setDetail] = useState<MenuItem | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const navPanel = useRef<HTMLElement>(null);
  const navToggle = useRef<HTMLButtonElement>(null);
  useFocusTrap(navOpen, navPanel, () => setNavOpen(false));
  useEffect(() => {
    if (!navOpen) return;
    const toggle = navToggle.current;
    return () => toggle?.focus();
  }, [navOpen]);

  const shown = MENU.filter((m) => m.cat === cat);
  const signatures = SIGNATURE_IDS.map((id) => MENU.find((m) => m.id === id)!);

  return (
    <div className="eg">
      <header className="eg-head">
        <a className="eg-logo" href="#eg-top">Eko <em>&amp;</em> Grill</a>
        <nav className="eg-nav" aria-label="Restaurant">
          <a href="#eg-signatures">Signatures</a>
          <a href="#eg-menu">Menu</a>
          <a href="#eg-events">Private dining</a>
          <a href="#eg-visit">Visit</a>
          <a className="eg-btn eg-btn--sm" href="#eg-reserve">Reserve</a>
        </nav>
        <button type="button" className="eg-burger" ref={navToggle} aria-expanded={navOpen} aria-controls="eg-nav-drawer" onClick={() => setNavOpen(true)}>
          <span /> <span /> <span />
          <span className="sr-only">Open menu</span>
        </button>
      </header>

      {navOpen && (
        <div className="eg-drawer">
          <button type="button" className="eg-scrim" aria-label="Close menu" onClick={() => setNavOpen(false)} />
          <nav ref={navPanel} id="eg-nav-drawer" className="eg-drawer__panel" aria-label="Restaurant menu" role="dialog" aria-modal="true">
            <button type="button" className="eg-panel__close" onClick={() => setNavOpen(false)} aria-label="Close menu">×</button>
            <a className="eg-logo" href="#eg-top" onClick={() => setNavOpen(false)}>Eko <em>&amp;</em> Grill</a>
            {[
              ["Signatures", "#eg-signatures"],
              ["Menu", "#eg-menu"],
              ["Private dining", "#eg-events"],
              ["Visit", "#eg-visit"],
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setNavOpen(false)}>{label}</a>
            ))}
            <a className="eg-btn" href="#eg-reserve" onClick={() => setNavOpen(false)}>Reserve a table</a>
          </nav>
        </div>
      )}

      <main id="eg-top">
        <section className="eg-hero">
          <p className="eg-kicker">Wood fire · Small plates · Lekki Phase 1, since 2019</p>
          <h1>Cooked over fire,<br /><em>served without haste.</em></h1>
          <p className="eg-lede">
            A twelve-table courtyard in Lekki. The menu moves with the market;
            the fire never goes out. Lunch is slow, dinner is slower, and the
            night ends with zobo by candlelight.
          </p>
          <div className="eg-hero__actions">
            <a className="eg-btn" href="#eg-reserve">Reserve a table</a>
            <a className="eg-btn eg-btn--ghost" href="#eg-menu">Read the menu</a>
          </div>
        </section>

        <section className="eg-scenes" aria-label="The room">
          <figure className="eg-scene-card">
            <CourtyardArt />
            <figcaption><strong>The courtyard</strong>Twelve tables under string lights and one open sky.</figcaption>
          </figure>
          <figure className="eg-scene-card">
            <GrillArt />
            <figcaption><strong>The grill</strong>Hardwood, white charcoal and a chef who measures in smoke.</figcaption>
          </figure>
        </section>

        <section className="eg-signatures" id="eg-signatures">
          <p className="eg-kicker">The house three</p>
          <h2>Signatures</h2>
          <div className="eg-signatures__grid">
            {signatures.map((item, i) => (
              <button type="button" key={item.id} className="eg-sig" onClick={() => setDetail(item)}>
                <span className="eg-sig__n" aria-hidden="true">0{i + 1}</span>
                <FoodArt item={item.id} kind={item.art} hue={item.hue} />
                <strong>{item.name}</strong>
                <span className="eg-sig__note">{item.note}</span>
                <span className="eg-price">{naira(item.price)}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="eg-menu" id="eg-menu">
          <p className="eg-kicker">Tonight&apos;s market plates</p>
          <h2>The menu</h2>
          <div className="eg-tabs" role="tablist" aria-label="Menu categories">
            {CATS.map((c) => (
              <button key={c} type="button" role="tab" aria-selected={cat === c} className={cat === c ? "is-on" : ""} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
          <div className="eg-menu__controls">
            <span className="eg-menu__count">{shown.length} plate{shown.length === 1 ? "" : "s"}</span>
            <div className="eg-viewtoggle" role="group" aria-label="Menu layout">
              <button type="button" aria-pressed={view === "grid"} className={view === "grid" ? "is-on" : ""} onClick={() => setView("grid")}>
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
                  <rect x="1" y="1" width="6" height="6" rx="1" /><rect x="9" y="1" width="6" height="6" rx="1" />
                  <rect x="1" y="9" width="6" height="6" rx="1" /><rect x="9" y="9" width="6" height="6" rx="1" />
                </svg>
                Grid
              </button>
              <button type="button" aria-pressed={view === "list"} className={view === "list" ? "is-on" : ""} onClick={() => setView("list")}>
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
                  <rect x="1" y="2" width="14" height="3" rx="1" /><rect x="1" y="7" width="14" height="3" rx="1" />
                  <rect x="1" y="12" width="14" height="3" rx="1" />
                </svg>
                List
              </button>
            </div>
          </div>
          <div className={view === "list" ? "eg-menu__grid eg-menu__grid--list" : "eg-menu__grid"} role="tabpanel" aria-label={cat}>
            {shown.map((item) => (
              <article className="eg-dish" key={item.id}>
                <button type="button" className="eg-dish__art" onClick={() => setDetail(item)} aria-label={`View ${item.name}`}>
                  <FoodArt item={item.id} kind={item.art} hue={item.hue} />
                </button>
                <div className="eg-dish__body">
                  <h3>{item.name}</h3>
                  <p>{item.note}</p>
                  <div className="eg-dish__foot">
                    <span className="eg-price">{naira(item.price)}</span>
                    <button type="button" className="eg-dish__more" onClick={() => setDetail(item)}>Details →</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="eg-events" id="eg-events">
          <p className="eg-kicker">The courtyard, to yourselves</p>
          <h2>Private dining &amp; events</h2>
          <p className="eg-lede">
            Owambe tables for twenty, chef&apos;s-table buyouts on Thursdays, or
            the whole courtyard with its own server and sound. Enquiries answered
            within a working day.
          </p>
          <EventsForm />
        </section>

        <section className="eg-visit" id="eg-visit">
          <div className="eg-visit__map">
            <MapArt />
          </div>
          <div className="eg-visit__info">
            <p className="eg-kicker">Find us</p>
            <h2>Visit</h2>
            <address>
              14 Admiralty Way, Lekki Phase 1, Lagos<br />
              <a href="tel:+2348020000118">+234 802 000 0118</a> · <a href="mailto:table@ekogrill.example">table@ekogrill.example</a>
            </address>
            <dl className="eg-hours">
              {HOURS.map(([d, h]) => (
                <div key={d}><dt>{d}</dt><dd>{h}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="eg-reserve" id="eg-reserve">
          <p className="eg-kicker">Join us</p>
          <h2>Reserve a table</h2>
          <p className="eg-lede">
            Tables open fourteen days ahead. For parties over seven, use the
            private dining form above — the kitchen will call you.
          </p>
          <ReservationForm />
        </section>

        <section className="eg-words" aria-label="What guests say">
          <h2>From the courtyard</h2>
          <div className="eg-words__grid">
            {TESTIMONIALS.map((t) => (
              <figure key={t.n}>
                <blockquote>“{t.q}”</blockquote>
                <figcaption>— {t.n}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <footer className="eg-foot">
        <span>© Eko Grill — demonstration site by Khalifa!</span>
        <a className="eg-btn eg-btn--ghost eg-btn--sm" href={CTA}>Build a site like this <span aria-hidden="true">↗</span></a>
      </footer>

      {detail && <MenuOverlay item={detail} onClose={() => setDetail(null)} />}
    </div>
  );
}