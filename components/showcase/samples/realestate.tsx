"use client";

const listings = [
  {
    id: "ikoyi",
    title: "4-bed terrace, Ikoyi",
    meta: "Ikoyi · Lagos",
    price: "₦380m",
    kind: "For sale",
    art: "terrace" as const,
  },
  {
    id: "lekki",
    title: "Duplex with BQ, Lekki Phase 1",
    meta: "Lekki · Lagos",
    price: "₦7.5m/yr",
    kind: "For rent",
    art: "duplex" as const,
  },
  {
    id: "maitama",
    title: "Serviced flat, Maitama",
    meta: "Maitama · Abuja",
    price: "₦9m/yr",
    kind: "For rent",
    art: "flat" as const,
  },
  {
    id: "gracefield",
    title: "Land, 600sqm gracefield",
    meta: "Gracefield · Abuja",
    price: "₦45m",
    kind: "For sale",
    art: "land" as const,
  },
];

function ListingArt({ kind, tint }: { kind: "terrace" | "duplex" | "flat" | "land"; tint: string }) {
  return (
    <svg viewBox="0 0 200 130" className="re-art" aria-hidden="true">
      <rect width="200" height="130" fill="#f2ede4" />
      <rect y="96" width="200" height="34" fill="#e3dbc9" />
      <circle cx="168" cy="24" r="14" fill="#f5d58a" />

      {kind === "terrace" ? (
        <g>
          {[30, 88, 146].map((x) => (
            <g key={x}>
              <rect x={x} y="46" width="44" height="50" fill="#fff" stroke="#cbbfa6" strokeWidth="2" />
              <path d={`M${x - 4} 46 L${x + 22} 28 L${x + 48} 46 Z`} fill={tint} />
              <rect x={x + 8} y="58" width="10" height="12" fill="#bcd3e0" />
              <rect x={x + 26} y="58" width="10" height="12" fill="#bcd3e0" />
              <rect x={x + 16} y="78" width="12" height="18" fill="#8a6a44" />
            </g>
          ))}
        </g>
      ) : null}

      {kind === "duplex" ? (
        <g>
          <rect x="52" y="34" width="96" height="62" fill="#fff" stroke="#cbbfa6" strokeWidth="2" />
          <rect x="52" y="34" width="96" height="10" fill={tint} />
          <rect x="64" y="52" width="16" height="14" fill="#bcd3e0" />
          <rect x="92" y="52" width="16" height="14" fill="#bcd3e0" />
          <rect x="120" y="52" width="16" height="14" fill="#bcd3e0" />
          <rect x="64" y="72" width="16" height="12" fill="#bcd3e0" />
          <rect x="118" y="72" width="24" height="24" fill="#8a6a44" />
          <rect x="158" y="60" width="18" height="36" fill="#f7f3ea" stroke="#cbbfa6" strokeWidth="2" />
        </g>
      ) : null}

      {kind === "flat" ? (
        <g>
          <rect x="66" y="18" width="68" height="78" fill="#fff" stroke="#cbbfa6" strokeWidth="2" />
          {[28, 44, 60, 76].map((y) => (
            <g key={y}>
              <rect x="76" y={y} width="12" height="10" fill="#bcd3e0" />
              <rect x="112" y={y} width="12" height="10" fill="#bcd3e0" />
            </g>
          ))}
          <rect x="92" y="82" width="16" height="14" fill="#8a6a44" />
          <rect x="144" y="70" width="26" height="26" fill="#7fae7a" opacity="0.8" />
        </g>
      ) : null}

      {kind === "land" ? (
        <g>
          <path d="M10 110 L70 66 L190 66 L190 110 Z" fill="#9dc08b" />
          <path d="M10 110 L70 66 L130 66 L60 110 Z" fill="#b7d3a6" />
          <path d="M70 66 L190 66" stroke="#fff" strokeWidth="3" strokeDasharray="10 8" />
          <circle cx="150" cy="40" r="10" fill="#f5d58a" />
          <path d="M40 52 q6 -14 14 0 M44 52 v14" stroke="#6b8f5e" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      ) : null}
    </svg>
  );
}

export function RealEstateSample() {
  return (
    <div className="re">
      <header className="re-head">
        <span className="re-logo">Harmattan <em>Realty</em></span>
        <nav className="re-nav" aria-label="Realty">
          <a href="#re-listings">Buy</a>
          <a href="#re-listings">Rent</a>
          <a href="#re-listings">Land</a>
          <a className="re-btn re-btn--sm" href="#re-contact">List your property</a>
        </nav>
      </header>

      <section className="re-hero">
        <h1>Homes that feel like <em>home.</em></h1>
        <p>Verified listings in Ikoyi, Lekki, Maitama and the best of the North — viewed properly before you pay a kobo.</p>
        <form className="re-search" onSubmit={(e) => e.preventDefault()}>
          <input placeholder="Area, e.g. Ikeja GRA" aria-label="Search by area" />
          <select aria-label="Type" defaultValue="Any type">
            <option>Any type</option><option>Terrace</option><option>Duplex</option><option>Flat</option><option>Land</option>
          </select>
          <button type="submit">Search</button>
        </form>
      </section>

      <section className="re-listings" id="re-listings">
        <div className="re-sec-head">
          <h2>This week&apos;s picks</h2>
          <a href="#re-contact">See all listings →</a>
        </div>
        <div className="re-grid">
          {listings.map((l) => (
            <article className="re-card" key={l.id}>
              <div className="re-card__art">
                <ListingArt kind={l.art} tint="#1f4e3d" />
                <span className="re-kind">{l.kind}</span>
              </div>
              <div className="re-card__body">
                <h3>{l.title}</h3>
                <p className="re-meta">{l.meta}</p>
                <p className="re-price">{l.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="re-agents" aria-label="Agents">
        <h2>Agents you can trust</h2>
        <div className="re-agents__row">
          {[
            { n: "Bimpe Alabi", t: "Luxury rentals · Ikoyi", c: 34 },
            { n: "Kunle Ojo", t: "Land & development · Abuja", c: 21 },
            { n: "Zainab Yusuf", t: "Commercial · Lekki", c: 27 },
          ].map((a) => (
            <article className="re-agent" key={a.n}>
              <span className="re-agent__avatar" aria-hidden="true">{a.n.charAt(0)}</span>
              <div>
                <h3>{a.n}</h3>
                <p>{a.t}</p>
                <p className="re-meta">{a.c} active listings</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="re-quote" aria-label="Testimonial">
        <blockquote>
          “They drove me across Lagos twice to check a property. No agent has ever cared that much.”
          <cite>— Mrs. F. Adeyemi, owner in Ikeja GRA</cite>
        </blockquote>
      </section>

      <section className="re-contact" id="re-contact">
        <h2>Thinking of selling?</h2>
        <p>Free valuation. Honest price. No stories.</p>
        <a className="re-btn" href="#re-contact">Book a valuation</a>
      </section>

      <footer className="re-foot">
        <span>© Harmattan Realty — demonstration site by Khalifa!!</span>
        <span>Lagos · Abuja · Port Harcourt</span>
      </footer>
    </div>
  );
}