"use client";

const cats = [
  { name: "Handmade", count: "12.4k items", art: "linear-gradient(140deg,#ff8a00,#c22e5b)" },
  { name: "Electronics", count: "38.1k items", art: "linear-gradient(140deg,#2ec27e,#0e7f6a)" },
  { name: "Fashion", count: "51.7k items", art: "linear-gradient(140deg,#7a5cff,#4531b8)" },
  { name: "Home & Living", count: "22.9k items", art: "linear-gradient(140deg,#ffb347,#e0642e)" },
  { name: "Vintage", count: "9.3k items", art: "linear-gradient(140deg,#4ecdc4,#2b7fa8)" },
];

const vendors = [
  { name: "Aya's Atelier", tag: "Handmade · Lagos", rating: "4.9", sales: "2.1k sales", art: "linear-gradient(135deg,#ff8c69,#c22e5b)" },
  { name: "Circuit Lane", tag: "Electronics · Abuja", rating: "4.8", sales: "5.6k sales", art: "linear-gradient(135deg,#2ec27e,#155e43)" },
  { name: "Aṣọ-Ọ̀wọ́ Textiles", tag: "Fashion · Kano", rating: "4.7", sales: "3.4k sales", art: "linear-gradient(135deg,#7a5cff,#3b2e86)" },
];

const deals = [
  { name: "Wireless Earbuds Pro", now: "₦58,000", was: "₦115,000", off: "-50%", art: "earbuds" as const },
  { name: "Ceramic Dinner Set", now: "₦76,000", was: "₦120,000", off: "-37%", art: "ceramics" as const },
  { name: "Ankara Weekender", now: "₦52,000", was: "₦78,000", off: "-33%", art: "ankara" as const },
  { name: "Brass Desk Lamp", now: "₦41,000", was: "₦64,000", off: "-36%", art: "lamp" as const },
];


function DealArt({ kind }: { kind: "earbuds" | "ceramics" | "ankara" | "lamp" }) {
  return (
    <svg viewBox="0 0 200 140" className="bz-item" role="img" aria-hidden="true">
      <rect width="200" height="140" fill="#181c2c" />
      <circle cx="170" cy="18" r="30" fill="#ffffff" opacity="0.04" />
      {kind === "earbuds" ? (
        <g>
          <rect x="52" y="54" width="96" height="52" rx="14" fill="#2b3148" stroke="#454d6b" strokeWidth="2" />
          <rect x="52" y="54" width="96" height="10" rx="5" fill="#22d3ee" opacity="0.5" />
          <circle cx="82" cy="80" r="14" fill="#e8eaf6" />
          <circle cx="118" cy="80" r="14" fill="#e8eaf6" />
          <circle cx="82" cy="80" r="6" fill="#6e6bff" />
          <circle cx="118" cy="80" r="6" fill="#6e6bff" />
          <rect x="94" y="96" width="12" height="4" rx="2" fill="#454d6b" />
        </g>
      ) : null}
      {kind === "ceramics" ? (
        <g>
          <path d="M46 70 a26 22 0 0 0 52 0 z" fill="#e8dcc4" />
          <ellipse cx="72" cy="66" rx="26" ry="7" fill="#fff7ea" />
          <path d="M108 62 a22 18 0 0 0 44 0 z" fill="#c9a227" />
          <ellipse cx="130" cy="58" rx="22" ry="6" fill="#e5c96a" />
          <rect x="58" y="94" width="84" height="6" rx="3" fill="#454d6b" />
        </g>
      ) : null}
      {kind === "ankara" ? (
        <g>
          <rect x="56" y="46" width="88" height="58" rx="10" fill="#e0642e" />
          <path d="M56 66 q22 12 44 0 t44 0 M56 84 q22 12 44 0 t44 0" stroke="#ffdd66" strokeWidth="4" fill="none" />
          <circle cx="76" cy="58" r="5" fill="#2ec27e" />
          <circle cx="100" cy="56" r="5" fill="#fff" opacity="0.85" />
          <circle cx="124" cy="58" r="5" fill="#2ec27e" />
          <path d="M76 46 q24 -18 48 0" stroke="#ffdd66" strokeWidth="4" fill="none" />
        </g>
      ) : null}
      {kind === "lamp" ? (
        <g>
          <path d="M78 96 h44 l-6 8 h-32 z" fill="#454d6b" />
          <rect x="96" y="44" width="8" height="52" fill="#c9a227" />
          <path d="M76 44 a24 20 0 0 1 48 0 z" fill="#c9a227" />
          <circle cx="100" cy="30" r="5" fill="#ffe9a8" />
          <path d="M120 60 l20 -12 M120 72 l24 0" stroke="#ffe9a8" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        </g>
      ) : null}
    </svg>
  );
}

export function MarketplaceSample() {
  return (
    <div className="bz">
      <header className="bz-head">
        <span className="bz-logo">ọjà<span>.</span></span>
        <form className="bz-search" onSubmit={(e) => e.preventDefault()}>
          <input placeholder="Search 130,000+ items from 4,200 vendors" aria-label="Search marketplace" />
          <button type="submit" aria-label="Search">⌕</button>
        </form>
        <nav className="bz-nav" aria-label="Marketplace">
          <a href="#bz-deals">Deals</a>
          <a href="#bz-vendors">Vendors</a>
          <a className="bz-sell" href="#bz-vendors">Sell on ọjà</a>
        </nav>
      </header>

      <section className="bz-hero">
        <div className="bz-hero__band" aria-hidden="true">
          <span>Dettagi December · up to 60% off · this week only</span>
          <span>Free returns for 30 days</span>
          <span>Dettagi December · up to 60% off · this week only</span>
        </div>
        <h1>One market.<br /><em>Four thousand sellers.</em></h1>
        <p>Independent vendors across Nigeria, honest ratings, buyer protection on every order.</p>
      </section>

      <section className="bz-cats" aria-label="Categories">
        {cats.map((c) => (
          <a className="bz-cat" href="#bz-trending" key={c.name} style={{ ["--art"]: c.art } as React.CSSProperties}>
            <div className="bz-cat__art" aria-hidden="true" />
            <h3>{c.name}</h3>
            <p>{c.count}</p>
          </a>
        ))}
      </section>

      <section className="bz-deals" id="bz-deals">
        <div className="bz-sec-head">
          <h2>Today&apos;s deals</h2>
          <span className="bz-pill">Ends at midnight</span>
        </div>
        <div className="bz-deals__row">
          {deals.map((d) => (
            <article className="bz-deal" key={d.name}>
              <div className="bz-deal__art">
                <DealArt kind={d.art} />
                <span className="bz-off">{d.off}</span>
              </div>
              <h3>{d.name}</h3>
              <p><strong>{d.now}</strong> <s>{d.was}</s></p>
            </article>
          ))}
        </div>
      </section>

      <section className="bz-vendors" id="bz-vendors">
        <div className="bz-sec-head">
          <h2>Featured vendors</h2>
          <span className="bz-pill">4,200+ stores across Nigeria</span>
        </div>
        <div className="bz-vendors__grid">
          {vendors.map((v) => (
            <article className="bz-vendor" key={v.name}>
              <div className="bz-vendor__art" style={{ background: v.art }} aria-hidden="true" />
              <div className="bz-vendor__body">
                <h3>{v.name}</h3>
                <p>{v.tag}</p>
                <div className="bz-vendor__meta">
                  <span className="bz-rating">★ {v.rating}</span>
                  <span>{v.sales}</span>
                  <span className="bz-visit">Visit store →</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bz-trending" id="bz-trending">
        <h2>Trending right now</h2>
        <div className="bz-trending__row" aria-hidden="true">
          {["Beaded Tote", "Retro Console", "Ankara Shirt", "Brass Lamp", "Trail Runner", "Adire Scarf", "Vinyl Bundle", "Espresso Kit"].map((t, i) => (
            <span className="bz-chip" key={t} style={{ ["--i"]: String(i) } as React.CSSProperties}>{t}</span>
          ))}
        </div>
        <div className="bz-sellband">
          <div>
            <h3>Sell on ọjà</h3>
            <p>Zero listing fees. Open your store in under an hour.</p>
          </div>
          <a className="bz-btn" href="#bz-vendors">Become a vendor</a>
        </div>
      </section>

      <footer className="bz-foot">
        <span>© ọjà — demonstration marketplace by Khalifa!!</span>
        <span>Buyer protection · Vendor hub · Help</span>
      </footer>
    </div>
  );
}