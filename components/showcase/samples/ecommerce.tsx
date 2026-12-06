"use client";

import { useEffect, useRef, useState } from "react";

type Variant = "bowl" | "skewers" | "swallow" | "drink" | "snacks" | "grill";

type Dish = {
  id: string;
  name: string;
  vendor: string;
  price: number;
  rating: number;
  mins: number;
  variant: Variant;
  cat: string;
  tag?: string;
};

const DISHES: Dish[] = [
  { id: "jollof", name: "Jollof rice & chicken", vendor: "Mama Kemi's Kitchen", price: 4500, rating: 4.9, mins: 25, variant: "bowl", cat: "Nigerian", tag: "Bestseller" },
  { id: "suya", name: "Beef suya platter", vendor: "Dapo's Grill", price: 3200, rating: 4.8, mins: 20, variant: "skewers", cat: "Proteins" },
  { id: "pounded", name: "Pounded yam & ewedu", vendor: "Iya Tunde's", price: 3800, rating: 4.7, mins: 30, variant: "swallow", cat: "Swallow" },
  { id: "zobo", name: "Zobo, 500ml", vendor: "Naya's Cold drinks", price: 1200, rating: 4.6, mins: 10, variant: "drink", cat: "Drinks" },
  { id: "puffpuff", name: "Puff-puff, 12 pieces", vendor: "Sweetie Bun Café", price: 1500, rating: 4.8, mins: 10, variant: "snacks", cat: "Snacks", tag: "Sweet" },
  { id: "tilapia", name: "Grilled tilapia & pepper sauce", vendor: "Eko Grill", price: 6800, rating: 4.9, mins: 35, variant: "grill", cat: "Proteins", tag: "New" },
  { id: "ayamase", name: "Peppered ayamase & rice", vendor: "Mama Kemi's Kitchen", price: 4800, rating: 4.7, mins: 25, variant: "bowl", cat: "Nigerian" },
  { id: "chapman", name: "Chapman, large", vendor: "Naya's Cold drinks", price: 1800, rating: 4.5, mins: 10, variant: "drink", cat: "Drinks" },
];

const CATS = ["All", "Nigerian", "Proteins", "Swallow", "Snacks", "Drinks"];

const VENDORS = [
  { name: "Mama Kemi's Kitchen", tag: "Nigerian home cooking · Ikeja", rating: 4.9, orders: "2.1k orders", tint: "#ff5a00" },
  { name: "Dapo's Grill", tag: "Proteins & suya · Yaba", rating: 4.8, orders: "3.4k orders", tint: "#c0392b" },
  { name: "Iya Tunde's", tag: "Swallow & soups · Surulere", rating: 4.7, orders: "1.6k orders", tint: "#2e7d32" },
];

const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

function DishArt({ id, variant }: { id: string; variant: Variant }) {
  const g = `cp-${id}`;
  return (
    <svg viewBox="0 0 200 140" className="cp-dish" role="img" aria-hidden="true">
      <defs>
        <linearGradient id={`${g}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff7ef" />
          <stop offset="1" stopColor="#ffe8d4" />
        </linearGradient>
        <radialGradient id={`${g}-food`} cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#f5871f" />
          <stop offset="1" stopColor="#c2410c" />
        </radialGradient>
      </defs>
      <rect width="200" height="140" fill={`url(#${g}-bg)`} />
      <ellipse cx="100" cy="112" rx="78" ry="14" fill="#e8c9a8" opacity="0.55" />

      {variant === "bowl" ? (
        <g>
          <path d="M30 78 a70 34 0 0 0 140 0 z" fill="#fffdf8" stroke="#e2b98f" strokeWidth="2" />
          <ellipse cx="100" cy="76" rx="58" ry="26" fill={`url(#${g}-food)`} />
          <circle cx="78" cy="70" r="4" fill="#2e7d32" />
          <circle cx="108" cy="64" r="4" fill="#facc15" />
          <circle cx="126" cy="76" r="4" fill="#2e7d32" />
          <circle cx="92" cy="82" r="3.4" fill="#fef3c7" />
          <path d="M84 34 q6 -12 0 -22 M104 38 q6 -12 0 -22" stroke="#d4a373" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
        </g>
      ) : null}

      {variant === "skewers" ? (
        <g>
          {[64, 100, 136].map((x) => (
            <g key={x}>
              <rect x={x - 2.5} y="26" width="5" height="86" rx="2.5" fill="#8a5a33" />
              {[40, 56, 72, 88].map((y, i) => (
                <rect key={y} x={x - 11} y={y} width="22" height="13" rx="6" fill={i % 2 ? "#9a3412" : "#7c2d12"} stroke="#431407" strokeWidth="1" />
              ))}
            </g>
          ))}
          <circle cx="76" cy="46" r="2" fill="#dc2626" />
          <circle cx="104" cy="78" r="2" fill="#dc2626" />
          <circle cx="140" cy="60" r="2" fill="#dc2626" />
        </g>
      ) : null}

      {variant === "swallow" ? (
        <g>
          <ellipse cx="70" cy="88" rx="40" ry="18" fill="#fffdf8" stroke="#e2b98f" strokeWidth="2" />
          <circle cx="62" cy="74" r="17" fill="#faf7f0" stroke="#e7dcc8" strokeWidth="2" />
          <circle cx="86" cy="78" r="12" fill="#faf7f0" stroke="#e7dcc8" strokeWidth="2" />
          <path d="M118 74 a30 26 0 0 0 60 0 z" fill="#fffdf8" stroke="#e2b98f" strokeWidth="2" />
          <ellipse cx="148" cy="72" rx="26" ry="10" fill="#3f6212" />
          <circle cx="140" cy="68" r="2.4" fill="#84cc16" />
          <circle cx="156" cy="70" r="2.4" fill="#a3e635" />
        </g>
      ) : null}

      {variant === "drink" ? (
        <g>
          <path d="M78 30 h44 l-6 84 h-32 z" fill="#ffffff" opacity="0.75" stroke="#e5c9b3" strokeWidth="2" />
          <path d="M82 52 h36 l-4.5 58 h-27 z" fill="#9f1239" />
          <rect x="92" y="60" width="12" height="12" rx="3" fill="#ffffff" opacity="0.65" />
          <rect x="104" y="80" width="10" height="10" rx="3" fill="#ffffff" opacity="0.5" />
          <rect x="100" y="14" width="5" height="52" rx="2.5" fill="#16a34a" transform="rotate(12 102 40)" />
          <circle cx="128" cy="46" r="9" fill="#facc15" stroke="#eab308" strokeWidth="2" />
          <circle cx="128" cy="46" r="3" fill="#fef9c3" />
        </g>
      ) : null}

      {variant === "snacks" ? (
        <g>
          {[
            [70, 84, 15], [95, 76, 17], [122, 84, 15], [82, 60, 12], [112, 58, 12], [100, 96, 13],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={`url(#${g}-food)`} stroke="#9a3412" strokeWidth="1.5" />
          ))}
          <circle cx="90" cy="70" r="3" fill="#fff7ed" opacity="0.7" />
          <circle cx="118" cy="82" r="3" fill="#fff7ed" opacity="0.7" />
        </g>
      ) : null}

      {variant === "grill" ? (
        <g>
          <path d="M40 78 q40 -34 96 -20 q30 8 26 20 q-6 18 -50 22 q-52 4 -72 -22 z" fill="#94a3b8" />
          <path d="M162 78 l24 -14 v28 z" fill="#64748b" />
          <path d="M58 70 q30 -16 74 -8" stroke="#334155" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M56 84 q34 -10 80 -2" stroke="#334155" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="52" cy="52" r="10" fill="#facc15" stroke="#eab308" strokeWidth="2" />
          <path d="M120 100 q10 12 26 6" stroke="#dc2626" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
      ) : null}
    </svg>
  );
}

function Heart({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="cp-heart" aria-hidden="true">
      <path
        d="M12 21s-7.5-4.9-10-9.6C.6 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.6h4C15 6.1 16.3 5 18.3 5c3.4 0 5.1 3.6 3.7 6.4C19.5 16.1 12 21 12 21z"
        transform="translate(1 0) scale(0.92)"
        fill={filled ? "#ff5a00" : "none"}
        stroke={filled ? "#ff5a00" : "currentColor"}
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function EcommerceSample() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [favs, setFavs] = useState<Record<string, boolean>>({});
  const [cat, setCat] = useState("All");
  const [bagOpen, setBagOpen] = useState(false);
  const bagButton = useRef<HTMLButtonElement>(null);
  const bagClose = useRef<HTMLButtonElement>(null);
  const bagPanel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!bagOpen) return;
    bagClose.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBagOpen(false);
        bagButton.current?.focus();
      }
      if (e.key !== "Tab" || !bagPanel.current) return;
      const focusable = Array.from(
        bagPanel.current.querySelectorAll<HTMLElement>("button, a[href], input, [tabindex]:not([tabindex='-1'])")
      ).filter((el) => !el.hasAttribute("disabled"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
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
      document.body.style.overflow = previousOverflow;
    };
  }, [bagOpen]);

  const closeBag = () => {
    setBagOpen(false);
    bagButton.current?.focus();
  };

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = DISHES.reduce(
    (sum, d) => sum + (cart[d.id] ?? 0) * d.price,
    0
  );

  const shown = DISHES.filter((d) => cat === "All" || d.cat === cat);

  return (
    <div className="cp">
      <div className="cp-topbar">
        <span>Deliver to: Ikeja, Lagos</span>
        <span>Free delivery on your first order over ₦10,000</span>
      </div>

      <header className="cp-head">
        <span className="cp-logo">chopify<span>.</span></span>
        <form className="cp-search" onSubmit={(e) => e.preventDefault()}>
          <input
            placeholder="Search jollof, suya, puff-puff…"
            aria-label="Search dishes"
          />
          <button type="submit" aria-label="Search">⌕</button>
        </form>
        <button
        type="button"
        className="cp-cart"
        ref={bagButton}
        aria-haspopup="dialog"
        aria-expanded={bagOpen}
        onClick={() => setBagOpen(true)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="cp-cart__icon">
            <path d="M4 5h3l2.6 10.4A2 2 0 0 0 11.5 17h7a2 2 0 0 0 1.9-1.5L22 8H8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="11" cy="20" r="1.6" fill="currentColor" />
            <circle cx="18" cy="20" r="1.6" fill="currentColor" />
          </svg>
          {cartCount > 0 ? (
            <span>
              {cartCount} item{cartCount > 1 ? "s" : ""} · {naira(cartTotal)}
            </span>
          ) : (
            <span>Bag is empty</span>
          )}
        </button>
      </header>

      <section className="cp-hero">
        <p className="cp-kicker">Food marketplace · Lagos, Abuja &amp; Port Harcourt</p>
        <h1>
          Hot chops, delivered <em>fast.</em>
        </h1>
        <p>
          Order from the best kitchens near you — jollof, suya, swallow and
          cold drinks, at your door in about 30 minutes.
        </p>
        <div className="cp-hero__row">
          <span className="cp-promo">
            First order? Use code <strong>CHOP150</strong> for ₦1,500 off.
          </span>
          <a className="cp-btn" href="#cp-popular">Order now</a>
        </div>
      </section>

      <nav className="cp-cats" aria-label="Food categories">
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            className="cp-chip"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </nav>

      <section className="cp-popular" id="cp-popular">
        <div className="cp-sec-head">
          <h2>{cat === "All" ? "Popular near you" : cat}</h2>
          <span className="cp-note">Popular this week</span>
        </div>
        <div className="cp-grid">
          {shown.map((d) => (
            <article className="cp-card" key={d.id}>
              <div className="cp-card__art">
                <DishArt id={d.id} variant={d.variant} />
                {d.tag ? <span className="cp-tag">{d.tag}</span> : null}
                <button
                  type="button"
                  className="cp-fav"
                  aria-pressed={!!favs[d.id]}
                  aria-label={`Save ${d.name} to favourites`}
                  onClick={() =>
                    setFavs((f) => ({ ...f, [d.id]: !f[d.id] }))
                  }
                >
                  <Heart filled={!!favs[d.id]} />
                </button>
              </div>
              <div className="cp-card__body">
                <h3>{d.name}</h3>
                <p className="cp-vendor">{d.vendor}</p>
                <p className="cp-meta">
                  <span className="cp-rating">★ {d.rating}</span> · {d.mins} min
                </p>
                <div className="cp-card__foot">
                  <span className="cp-price">{naira(d.price)}</span>
                  <button
                    type="button"
                    className="cp-add"
                    onClick={() =>
                      setCart((c) => ({ ...c, [d.id]: (c[d.id] ?? 0) + 1 }))
                    }
                  >
                    {cart[d.id] ? `In bag (${cart[d.id]})` : "Add"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cp-vendors" aria-label="Vendors">
        <div className="cp-sec-head">
          <h2>Kitchens on Chopify</h2>
          <span className="cp-note">Top kitchens</span>
        </div>
        <div className="cp-vendors__row">
          {VENDORS.map((v) => (
            <article className="cp-kitchen" key={v.name}>
              <div
                className="cp-kitchen__art"
                style={{ background: v.tint }}
                aria-hidden="true"
              >
                <span>{v.name.charAt(0)}</span>
              </div>
              <div>
                <h3>{v.name}</h3>
                <p>{v.tag}</p>
                <p className="cp-meta">
                  <span className="cp-rating">★ {v.rating}</span> · {v.orders}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cp-offer" aria-label="Offer">
        <div>
          <p className="cp-kicker">Owobe Friday</p>
          <h2>₦500 off every order above ₦5,000, Fridays only.</h2>
          <a className="cp-btn" href="#cp-popular">Start an order</a>
        </div>
        <div className="cp-offer__art" aria-hidden="true">
          <svg viewBox="0 0 200 120" role="img">
            <circle cx="60" cy="60" r="46" fill="#fff" opacity="0.14" />
            <circle cx="140" cy="52" r="34" fill="#fff" opacity="0.1" />
            <path d="M20 96 q80 -50 160 -10" stroke="#fff" strokeWidth="4" fill="none" opacity="0.35" strokeLinecap="round" />
          </svg>
        </div>
      </section>

      <section className="cp-words" aria-label="Customer words">
        <h2>What Lagos is saying</h2>
        <div className="cp-words__grid">
          {[
            { q: "Jollof landed hot, 22 minutes from order. My weekend is saved.", n: "Tolu A., Ikeja" },
            { q: "I use Chopify weekly — the suya from Dapo's is dangerous.", n: "Amaka O., Yaba" },
            { q: "Finally, a delivery app that actually shows the real price.", n: "Ibrahim S., Surulere" },
          ].map((t) => (
            <figure key={t.n}>
              <blockquote>“{t.q}”</blockquote>
              <figcaption>— {t.n}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <footer className="cp-foot">
        <span>© Chopify — demonstration marketplace by Khalifa!!</span>
        <span>Ride with us · Sell your kitchen · Help</span>
      </footer>
{bagOpen ? (
 <div className="cp-bag-layer">
 <button type="button" className="cp-bag-scrim" aria-label="Close bag" onClick={closeBag} />
  <section ref={bagPanel} className="cp-bag" role="dialog" aria-modal="true" aria-labelledby="cp-bag-title">
 <div className="cp-bag__head">
 <h2 id="cp-bag-title">Your bag</h2>
 <button type="button" ref={bagClose} className="cp-bag__close" aria-label="Close bag" onClick={closeBag}>×</button>
 </div>
 {cartCount === 0 ? (
 <p className="cp-bag__empty">Nothing here yet. Add something tasty.</p>
 ) : (
 <>
 <ul className="cp-bag__items">
 {DISHES.filter((d) => cart[d.id]).map((d) => (
 <li key={d.id}>
 <div className="cp-bag__art"><DishArt id={d.id} variant={d.variant} /></div>
 <div className="cp-bag__info">
 <h3>{d.name}</h3>
 <p>{d.vendor}</p>
 <div className="cp-bag__qty">
 <button type="button" aria-label={`Remove one ${d.name}`} onClick={() => setCart((c) => {
 const next = { ...c };
 if ((next[d.id] ?? 0) <= 1) delete next[d.id];
 else next[d.id] = next[d.id] - 1;
 return next;
 })}>−</button>
 <span>{cart[d.id]}</span>
 <button type="button" aria-label={`Add one ${d.name}`} onClick={() => setCart((c) => ({ ...c, [d.id]: (c[d.id] ?? 0) + 1 }))}>+</button>
 <button type="button" className="cp-bag__remove" onClick={() => setCart((c) => {
 const next = { ...c };
 delete next[d.id];
 return next;
 })}>Remove</button>
 </div>
 </div>
 <strong>{naira(d.price * cart[d.id])}</strong>
 </li>
 ))}
 </ul>
 <div className="cp-bag__total">
 <span>Subtotal · {cartCount} item{cartCount > 1 ? "s" : ""}</span>
 <strong>{naira(cartTotal)}</strong>
 </div>
 </>
 )}
 <button type="button" className="cp-btn cp-bag__done" onClick={closeBag}>Keep browsing</button>
 </section>
 </div>
) : null}
    </div>
  );
}