"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { buildCtaHref, findCategory } from "@/lib/showcase";
import {
  CATEGORIES,
  DELIVERY_OPTIONS,
  MOCK_ADDRESSES,
  ORDER_STAGES,
  PAYMENT_OPTIONS,
  PRODUCTS,
  SELLERS,
  naira,
  productById,
  sellerById,
  type Product,
} from "./data";
import { ProductArt } from "./art";
import "@/app/showcase-marketplace.css";

type View = "home" | "shop" | "product" | "seller" | "wishlist" | "account" | "checkout";

type Order = {
  id: string;
  items: { product: Product; qty: number }[];
  total: number;
  delivery: string;
  address: string;
  payment: string;
  placedAt: number;
};

const SORTS = [
  { id: "popular", label: "Most popular" },
  { id: "new", label: "Newest" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "rating", label: "Top rated" },
] as const;

function Stars({ value }: { value: number }) {
  return (
    <span className="mk-stars" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= Math.round(value) ? "mk-stars__on" : ""}>
          ★
        </span>
      ))}
    </span>
  );
}

function Heart({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="mk-heart" aria-hidden="true">
      <path
        d="M12 21s-7.5-4.9-10-9.6C.6 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.6h4C15 6.1 16.3 5 18.3 5c3.4 0 5.1 3.6 3.7 6.4C19.5 16.1 12 21 12 21z"
        transform="translate(1 0) scale(0.92)"
        fill={filled ? "#ff8a00" : "none"}
        stroke={filled ? "#ff8a00" : "currentColor"}
        strokeWidth="1.8"
      />
    </svg>
  );
}

/** A little paper bag with a face — the market's empty-state mascot. */
function MkBagArt() {
  return (
    <svg viewBox="0 0 120 96" aria-hidden="true" className="mk-empty__art">
      <g className="m-bob">
        <path
          d="M28 36 h64 l6 46 a7 7 0 0 1 -7 8 h-62 a7 7 0 0 1 -7 -8 z"
          fill="#ffffff"
          stroke="#0e2a1c"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M45 36 v-8 a15 15 0 0 1 30 0 v8"
          fill="none"
          stroke="#0e2a1c"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <g className="m-eyes">
          <circle cx="51" cy="58" r="3.6" fill="#0e2a1c" />
          <circle cx="69" cy="58" r="3.6" fill="#0e2a1c" />
        </g>
        <ellipse cx="42" cy="66" rx="4.5" ry="2.6" fill="#ff8a00" opacity="0.55" />
        <ellipse cx="78" cy="66" rx="4.5" ry="2.6" fill="#ff8a00" opacity="0.55" />
        <path
          d="M53 68 q7 5.5 14 0"
          stroke="#0e2a1c"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

function useFocusTrap(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const panel = ref.current;
    panel?.querySelector<HTMLElement>("button, a[href], input")?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          "button, a[href], input, select, [tabindex]:not([tabindex='-1'])"
        )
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
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  return ref;
}

export function MarketplaceSample() {
  const [view, setView] = useState<View>("home");
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [sort, setSort] = useState<(typeof SORTS)[number]["id"]>("popular");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [wish, setWish] = useState<Record<string, boolean>>({});
  const [activeProduct, setActiveProduct] = useState<string | null>(null);
  const [activeSeller, setActiveSeller] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [now, setNow] = useState(() => Date.now());

  // checkout state
  const [addressId, setAddressId] = useState("a1");
  const [deliveryId, setDeliveryId] = useState("d1");
  const [paymentId, setPaymentId] = useState("p1");
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!orders.length) return;
    const t = setInterval(() => setNow(Date.now()), 4000);
    return () => clearInterval(t);
  }, [orders.length]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const drawerRef = useFocusTrap(drawerOpen, () => setDrawerOpen(false));

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartSubtotal = PRODUCTS.reduce(
    (sum, p) => sum + (cart[p.id] ?? 0) * p.price,
    0
  );
  const delivery = DELIVERY_OPTIONS.find((d) => d.id === deliveryId)!;
  const cartTotal = cartSubtotal + (cartCount ? delivery.price : 0);
  const wishCount = Object.values(wish).filter(Boolean).length;

  const go = (v: View) => {
    setView(v);
    setMenuOpen(false);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openProduct = (id: string) => {
    setActiveProduct(id);
    go("product");
  };
  const openSeller = (id: string) => {
    setActiveSeller(id);
    go("seller");
  };

  const addToCart = (id: string, qty = 1) => {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + qty }));
    setToast(`${productById(id).name} added to bag`);
  };

  const setQty = (id: string, delta: number) => {
    setCart((c) => {
      const next = { ...c };
      const v = (next[id] ?? 0) + delta;
      if (v <= 0) delete next[id];
      else next[id] = v;
      return next;
    });
  };

  const toggleWish = (id: string) => {
    setWish((w) => ({ ...w, [id]: !w[id] }));
    setToast(wish[id] ? "Removed from wishlist" : "Saved to wishlist");
  };

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter(
      (p) =>
        (cat === "All" || p.category === cat) &&
        (query.trim() === "" ||
          p.name.toLowerCase().includes(query.trim().toLowerCase()) ||
          p.category.toLowerCase().includes(query.trim().toLowerCase()) ||
          sellerById(p.seller).name.toLowerCase().includes(query.trim().toLowerCase()))
    );
    switch (sort) {
      case "new":
        list = [...list].sort((a, b) => a.addedDays - b.addedDays);
        break;
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        list = [...list].sort((a, b) => b.sold - a.sold);
    }
    return list;
  }, [cat, query, sort]);

  const placeOrder = () => {
    const order: Order = {
      id: `OJA-${Math.floor(100000 + Math.random() * 900000)}`,
      items: PRODUCTS.filter((p) => cart[p.id]).map((p) => ({
        product: p,
        qty: cart[p.id],
      })),
      total: cartTotal,
      delivery: `${delivery.name} · ${delivery.eta}`,
      address: MOCK_ADDRESSES.find((a) => a.id === addressId)!.line,
      payment: PAYMENT_OPTIONS.find((p) => p.id === paymentId)!.name,
      placedAt: Date.now(),
    };
    setOrders((o) => [order, ...o]);
    setCart({});
    setConfirmedOrder(order);
    setNow(Date.now());
    go("account");
  };

  const stageOf = (order: Order) =>
    Math.min(
      ORDER_STAGES.length - 1,
      Math.floor((now - order.placedAt) / 4000) + 1
    );

  const deals = PRODUCTS.filter((p) => p.was).slice(0, 4);
  const active = activeProduct ? productById(activeProduct) : null;
  const seller = activeSeller ? sellerById(activeSeller) : null;

  return (
    <div className="mk">
      <header className="mk-head">
        <button
          type="button"
          className="mk-burger"
          aria-expanded={menuOpen}
          aria-controls="mk-menu"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((m) => !m)}
        >
          <span /><span /><span />
        </button>
        <button type="button" className="mk-logo" onClick={() => go("home")}>
          ọjà<span>.</span>
        </button>
        <form
          className="mk-search"
          onSubmit={(e) => {
            e.preventDefault();
            go("shop");
          }}
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 130,000+ items from 4,200 vendors"
            aria-label="Search marketplace"
          />
          <button type="submit" aria-label="Search">⌕</button>
        </form>
        <div className="mk-head__actions">
          <button type="button" className="mk-headbtn" onClick={() => go("wishlist")}>
            <Heart filled={wishCount > 0} /> {wishCount > 0 ? wishCount : ""}
          </button>
          <button type="button" className="mk-headbtn" onClick={() => go("account")}>
            <svg viewBox="0 0 24 24" className="mk-headbtn__icon" aria-hidden="true">
              <circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M4 21 q8 -10 16 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="mk-headbtn__label">Account</span>
          </button>
          <button
            type="button"
            className="mk-headbtn mk-headbtn--cart"
            onClick={() => setDrawerOpen(true)}
          >
            <svg viewBox="0 0 24 24" className="mk-headbtn__icon" aria-hidden="true">
              <path d="M4 5h3l2.6 10.4A2 2 0 0 0 11.5 17h7a2 2 0 0 0 1.9-1.5L22 8H8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="11" cy="20" r="1.6" fill="currentColor" />
              <circle cx="18" cy="20" r="1.6" fill="currentColor" />
            </svg>
            <span className="mk-headbtn__label">
              {cartCount > 0 ? `${cartCount} · ${naira(cartSubtotal)}` : "Bag"}
            </span>
          </button>
        </div>
      </header>

      {menuOpen ? (
        <nav className="mk-menu" id="mk-menu" aria-label="Marketplace sections">
          <form
            className="mk-menu__search"
            onSubmit={(e) => {
              e.preventDefault();
              go("shop");
            }}
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ọjà…"
              aria-label="Search marketplace"
            />
            <button type="submit" aria-label="Search">⌕</button>
          </form>
          {[
            ["home", "Home"],
            ["shop", "Shop all"],
            ["wishlist", `Wishlist (${wishCount})`],
            ["account", "Account & orders"],
          ].map(([v, label]) => (
            <button key={v} type="button" onClick={() => go(v as View)}>
              {label}
            </button>
          ))}
          {SELLERS.slice(0, 3).map((s) => (
            <button key={s.id} type="button" onClick={() => openSeller(s.id)}>
              {s.name}
            </button>
          ))}
        </nav>
      ) : null}

      {view === "home" ? (
        <>
          <section className="mk-hero">
            <div className="mk-hero__band" aria-hidden="true">
              <span>Dettagi December · up to 60% off · this week only</span>
              <span>Free returns for 30 days</span>
              <span>Dettagi December · up to 60% off · this week only</span>
            </div>
            <div className="mk-hero__inner">
              <h1>
                One market.
                <br />
                <em>Four thousand sellers.</em>
              </h1>
              <p>
                Independent vendors across Nigeria, honest ratings and buyer
                protection on every order. Find it on ọjà, get it this week.
              </p>
              <div className="mk-hero__actions">
                <button type="button" className="mk-btn" onClick={() => go("shop")}>
                  Start shopping
                </button>
                <button type="button" className="mk-btn mk-btn--ghost" onClick={() => openSeller("aya")}>
                  Meet the vendors
                </button>
              </div>
            </div>
          </section>

          <section className="mk-cats" aria-label="Categories">
            {CATEGORIES.map((c) => (
              <button
                type="button"
                className="mk-cat"
                key={c}
                onClick={() => {
                  setCat(c);
                  go("shop");
                }}
              >
                <div className="mk-cat__art" aria-hidden="true">
                  <ProductArt
                    variant={
                      c === "Electronics" ? "earbuds"
                      : c === "Fashion" ? "handbag"
                      : c === "Home & Living" ? "blender"
                      : c === "Beauty" ? "skincare"
                      : "scarf"
                    }
                    id={`cat-${c.replace(/\W/g, "")}`}
                  />
                </div>
                <h3>{c}</h3>
                <p>{PRODUCTS.filter((p) => p.category === c).length * 2 + 3}k items</p>
              </button>
            ))}
          </section>

          <section className="mk-sec">
            <div className="mk-sec-head">
              <h2>Today&apos;s deals</h2>
              <span className="mk-pill">Ends at midnight</span>
            </div>
            <div className="mk-grid">
              {deals.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  wished={!!wish[p.id]}
                  onWish={() => toggleWish(p.id)}
                  onOpen={() => openProduct(p.id)}
                  onAdd={() => addToCart(p.id)}
                  inCart={cart[p.id] ?? 0}
                />
              ))}
            </div>
          </section>

          <section className="mk-sec">
            <div className="mk-sec-head">
              <h2>Featured vendors</h2>
              <span className="mk-pill">4,200+ stores across Nigeria</span>
            </div>
            <div className="mk-vendors">
              {SELLERS.slice(0, 4).map((s) => (
                <button type="button" className="mk-vendor" key={s.id} onClick={() => openSeller(s.id)}>
                  <div className="mk-vendor__art" style={{ background: s.gradient }} aria-hidden="true">
                    <span>{s.name.charAt(0)}</span>
                  </div>
                  <h3>{s.name}</h3>
                  <p>{s.area} · since {s.since}</p>
                  <div className="mk-vendor__meta">
                    <Stars value={s.rating} /> {s.rating}
                  </div>
                  <span className="mk-vendor__cta">Visit store →</span>
                </button>
              ))}
            </div>
          </section>

          <section className="mk-sec">
            <div className="mk-sec-head">
              <h2>Trending right now</h2>
            </div>
            <div className="mk-trend-row" aria-hidden="true">
              {["Beaded Tote", "Retro Console", "Ankara Shirt", "Brass Lamp", "Trail Runner", "Adire Scarf", "Vinyl Bundle", "Espresso Kit"].map((t, i) => (
                <span className="mk-chip" key={t} style={{ ["--i"]: String(i) } as React.CSSProperties}>
                  {t}
                </span>
              ))}
            </div>
            <div className="mk-sellband">
              <div>
                <h3>Sell on ọjà</h3>
                <p>Zero listing fees. Open your store in under an hour.</p>
              </div>
              <Link
                className="mk-btn"
                href={buildCtaHref(findCategory("marketplace")!, "showcase")}
              >
                Build your own marketplace
              </Link>
            </div>
          </section>
        </>
      ) : null}

      {view === "shop" ? (
        <section className="mk-sec">
          <div className="mk-sec-head">
            <h2>{cat === "All" ? "All products" : cat}</h2>
            <span className="mk-pill">{filtered.length} results</span>
          </div>
          <div className="mk-filters">
            <div className="mk-filters__cats" role="group" aria-label="Filter by category">
              {["All", ...CATEGORIES].map((c) => (
                <button
                  key={c}
                  type="button"
                  className="mk-chipbtn"
                  aria-pressed={cat === c}
                  onClick={() => setCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="mk-sort">
              Sort
              <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </label>
          </div>
          {filtered.length === 0 ? (
            <div className="mk-empty">
              <svg viewBox="0 0 120 80" aria-hidden="true" className="mk-empty__art">
                <rect x="24" y="26" width="72" height="42" rx="8" fill="#dcefe4" />
                <circle cx="56" cy="44" r="10" fill="none" stroke="#0e2a1c" strokeWidth="3" />
                <path d="M64 52 l12 12" stroke="#0e2a1c" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <h3>Nothing in this corner of the market</h3>
              <p>Try a different search or clear the filters.</p>
              <button type="button" className="mk-btn" onClick={() => { setQuery(""); setCat("All"); }}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className="mk-grid">
              {filtered.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  wished={!!wish[p.id]}
                  onWish={() => toggleWish(p.id)}
                  onOpen={() => openProduct(p.id)}
                  onAdd={() => addToCart(p.id)}
                  inCart={cart[p.id] ?? 0}
                />
              ))}
            </div>
          )}
        </section>
      ) : null}

      {view === "product" && active ? (
        <section className="mk-sec">
          <button type="button" className="mk-back" onClick={() => go("shop")}>← Back to shopping</button>
          <div className="mk-detail">
            <div className="mk-detail__gallery">
              <ProductArt variant={active.variant} id={`detail-${active.id}`} />
              <div className="mk-detail__thumbs" aria-hidden="true">
                {[0.7, 0.85, 1].map((op, i) => (
                  <span key={i} style={{ opacity: op }}>
                    <ProductArt variant={active.variant} id={`thumb-${active.id}-${i}`} />
                  </span>
                ))}
              </div>
            </div>
            <div className="mk-detail__info">
              <p className="mk-detail__cat">
                {active.category} · sold by{" "}
                <button type="button" onClick={() => openSeller(active.seller)}>
                  {sellerById(active.seller).name}
                </button>
              </p>
              <h1>{active.name}</h1>
              <div className="mk-detail__rating">
                <Stars value={active.rating} /> <strong>{active.rating}</strong>
                <span>· {active.reviewsCount} reviews · {active.sold.toLocaleString()} sold</span>
              </div>
              <div className="mk-detail__price">
                <strong>{naira(active.price)}</strong>
                {active.was ? <s>{naira(active.was)}</s> : null}
                {active.tag ? <span className="mk-off">{active.tag}</span> : null}
              </div>
              <p className="mk-detail__desc">{active.description}</p>
              <dl className="mk-specs">
                {active.specs.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mk-detail__buy">
                <input
                  type="number"
                  min={1}
                  max={9}
                  defaultValue={1}
                  aria-label="Quantity"
                  className="mk-qty"
                  id="mk-qty"
                />
                <button type="button" className="mk-btn" onClick={() => {
                  const el = document.getElementById("mk-qty") as HTMLInputElement | null;
                  const qty = Math.max(1, Math.min(9, el?.value ? Number(el.value) : 1));
                  addToCart(active.id, qty);
                }}>
                  Add to bag
                </button>
                <button
                  type="button"
                  className="mk-btn mk-btn--ghost"
                  aria-pressed={!!wish[active.id]}
                  onClick={() => toggleWish(active.id)}
                >
                  <Heart filled={!!wish[active.id]} /> {wish[active.id] ? "Saved" : "Save"}
                </button>
              </div>
              <p className="mk-detail__ship">
                Free returns within 30 days · buyer protection on every order
              </p>
            </div>
          </div>

          <div className="mk-reviews">
            <h2>Reviews ({active.reviews.length})</h2>
            {active.reviews.map((r) => (
              <article className="mk-review" key={r.name}>
                <Stars value={r.stars} />
                <p>{r.text}</p>
                <footer>— {r.name} · {r.date}</footer>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {view === "seller" && seller ? (
        <section className="mk-sec">
          <button type="button" className="mk-back" onClick={() => go("shop")}>← Back to shopping</button>
          <div className="mk-seller__head">
            <div className="mk-seller__art" style={{ background: seller.gradient }} aria-hidden="true">
              <span>{seller.name.charAt(0)}</span>
            </div>
            <div>
              <h1>{seller.name}</h1>
              <p>{seller.area} · on ọjà since {seller.since}</p>
              <div className="mk-seller__stats">
                <span><Stars value={seller.rating} /> {seller.rating}</span>
                <span>{seller.sales}</span>
                <span>{seller.onTime}% on-time dispatch</span>
              </div>
              <p className="mk-seller__bio">{seller.bio}</p>
            </div>
          </div>
          <h2 className="mk-seller__listtitle">Listings</h2>
          <div className="mk-grid">
            {PRODUCTS.filter((p) => p.seller === seller.id).map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                wished={!!wish[p.id]}
                onWish={() => toggleWish(p.id)}
                onOpen={() => openProduct(p.id)}
                onAdd={() => addToCart(p.id)}
                inCart={cart[p.id] ?? 0}
              />
            ))}
          </div>
          <div className="mk-reviews">
            <h2>Store reviews</h2>
            {seller.reviews.map((r) => (
              <article className="mk-review" key={r.name}>
                <Stars value={r.stars} />
                <p>{r.text}</p>
                <footer>— {r.name} · {r.date}</footer>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {view === "wishlist" ? (
        <section className="mk-sec">
          <div className="mk-sec-head">
            <h2>Your wishlist</h2>
            <span className="mk-pill">{wishCount} saved</span>
          </div>
          {wishCount === 0 ? (
            <div className="mk-empty">
              <MkBagArt />
              <h3>No saved items yet</h3>
              <p>Tap the heart on anything you want to keep an eye on.</p>
              <button type="button" className="mk-btn" onClick={() => go("shop")}>Browse the market</button>
            </div>
          ) : (
            <div className="mk-grid">
              {PRODUCTS.filter((p) => wish[p.id]).map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  wished={!!wish[p.id]}
                  onWish={() => toggleWish(p.id)}
                  onOpen={() => openProduct(p.id)}
                  onAdd={() => addToCart(p.id)}
                  inCart={cart[p.id] ?? 0}
                />
              ))}
            </div>
          )}
        </section>
      ) : null}

      {view === "checkout" ? (
        <section className="mk-sec">
          <button type="button" className="mk-back" onClick={() => go("shop")}>← Keep shopping</button>
          <h1 className="mk-checkout__title">Checkout</h1>
          <div className="mk-checkout">
            <div className="mk-checkout__steps">
              <fieldset>
                <legend>1 · Delivery address</legend>
                {MOCK_ADDRESSES.map((a) => (
                  <label key={a.id} className="mk-option">
                    <input
                      type="radio"
                      name="address"
                      checked={addressId === a.id}
                      onChange={() => setAddressId(a.id)}
                    />
                    <span><strong>{a.label}</strong> — {a.line}</span>
                  </label>
                ))}
              </fieldset>
              <fieldset>
                <legend>2 · Delivery speed</legend>
                {DELIVERY_OPTIONS.map((d) => (
                  <label key={d.id} className="mk-option">
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryId === d.id}
                      onChange={() => setDeliveryId(d.id)}
                    />
                    <span>
                      <strong>{d.name}</strong> — {d.eta}
                      <em>{naira(d.price)}</em>
                    </span>
                  </label>
                ))}
              </fieldset>
              <fieldset>
                <legend>3 · Payment</legend>
                {PAYMENT_OPTIONS.map((p) => (
                  <label key={p.id} className="mk-option">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentId === p.id}
                      onChange={() => setPaymentId(p.id)}
                    />
                    <span>{p.name}</span>
                  </label>
                ))}
              </fieldset>
            </div>
            <aside className="mk-summary">
              <h2>Order summary</h2>
              <ul>
                {PRODUCTS.filter((p) => cart[p.id]).map((p) => (
                  <li key={p.id}>
                    <span>{p.name} × {cart[p.id]}</span>
                    <strong>{naira(p.price * cart[p.id])}</strong>
                  </li>
                ))}
              </ul>
              <div className="mk-summary__row"><span>Subtotal</span><span>{naira(cartSubtotal)}</span></div>
              <div className="mk-summary__row"><span>Delivery</span><span>{naira(delivery.price)}</span></div>
              <div className="mk-summary__row mk-summary__row--total"><span>Total</span><strong>{naira(cartTotal)}</strong></div>
              <button type="button" className="mk-btn mk-btn--wide" onClick={placeOrder}>
                Place order (demo)
              </button>
              <p className="mk-summary__note">
                Demonstration only — no real order, payment or data leaves this page.
              </p>
            </aside>
          </div>
        </section>
      ) : null}

      {view === "account" ? (
        <section className="mk-sec">
          <h1 className="mk-account__title">Your account</h1>
          <div className="mk-account">
            <div className="mk-account__profile">
              <div className="mk-account__avatar" aria-hidden="true">AO</div>
              <div>
                <h2>Adaeze Okonkwo</h2>
                <p>adaeze@example.com · Member since 2024</p>
              </div>
            </div>
            <div className="mk-account__stats">
              <button type="button" onClick={() => go("wishlist")}>
                <strong>{wishCount}</strong> saved items
              </button>
              <button type="button" onClick={() => setDrawerOpen(true)}>
                <strong>{cartCount}</strong> in your bag
              </button>
              <span>
                <strong>{orders.length}</strong> orders
              </span>
            </div>
          </div>

          <h2 className="mk-orders__title">Order history</h2>
          {orders.length === 0 ? (
            <div className="mk-empty">
              <MkBagArt />
              <h3>No orders yet</h3>
              <p>When you place a demo order it will appear here with live tracking.</p>
              <button type="button" className="mk-btn" onClick={() => go("shop")}>Start shopping</button>
            </div>
          ) : (
            orders.map((o) => {
              const stage = stageOf(o);
              return (
                <article className="mk-order" key={o.id}>
                  <header>
                    <div>
                      <strong>{o.id}</strong>
                      <p>{o.delivery} · to {o.address}</p>
                    </div>
                    <strong className="mk-order__total">{naira(o.total)}</strong>
                  </header>
                  <ol className="mk-track" aria-label={`Order ${o.id} progress`}>
                    {ORDER_STAGES.map((s, i) => (
                      <li
                        key={s}
                        className={
                          i < stage ? "done" : i === stage ? "active" : ""
                        }
                        aria-current={i === stage ? "step" : undefined}
                      >
                        <span className="mk-track__dot" aria-hidden="true" />
                        {s}
                      </li>
                    ))}
                  </ol>
                  <ul className="mk-order__items">
                    {o.items.map((it) => (
                      <li key={it.product.id}>
                        <span>{it.product.name} × {it.qty}</span>
                        <span>{naira(it.product.price * it.qty)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })
          )}
        </section>
      ) : null}

      {toast ? (
        <div className="mk-toast" role="status">{toast}</div>
      ) : null}

      {drawerOpen ? (
        <div className="mk-drawer-layer">
          <button
            type="button"
            className="mk-scrim"
            aria-label="Close bag"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            ref={drawerRef}
            className="mk-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mk-drawer-title"
          >
            <div className="mk-drawer__head">
              <h2 id="mk-drawer-title">Your bag</h2>
              <button
                type="button"
                className="mk-drawer__close"
                aria-label="Close bag"
                onClick={() => setDrawerOpen(false)}
              >
                ×
              </button>
            </div>
            {cartCount === 0 ? (
              <div className="mk-empty">
                <MkBagArt />
                <h3>Your bag is empty</h3>
                <p>Add something you love — the market is waiting.</p>
                <button type="button" className="mk-btn" onClick={() => { setDrawerOpen(false); go("shop"); }}>
                  Browse the market
                </button>
              </div>
            ) : (
              <>
                <ul className="mk-drawer__items">
                  {PRODUCTS.filter((p) => cart[p.id]).map((p) => (
                    <li key={p.id}>
                      <div className="mk-drawer__art">
                        <ProductArt variant={p.variant} id={`drawer-${p.id}`} />
                      </div>
                      <div className="mk-drawer__info">
                        <h3>{p.name}</h3>
                        <p>{sellerById(p.seller).name}</p>
                        <div className="mk-drawer__qty">
                          <button type="button" aria-label={`Remove one ${p.name}`} onClick={() => setQty(p.id, -1)}>−</button>
                          <span>{cart[p.id]}</span>
                          <button type="button" aria-label={`Add one ${p.name}`} onClick={() => setQty(p.id, 1)}>+</button>
                          <button type="button" className="mk-drawer__remove" onClick={() => setQty(p.id, -cart[p.id])}>
                            Remove
                          </button>
                        </div>
                      </div>
                      <strong>{naira(p.price * cart[p.id])}</strong>
                    </li>
                  ))}
                </ul>
                <div className="mk-drawer__total">
                  <span>Subtotal · {cartCount} item{cartCount > 1 ? "s" : ""}</span>
                  <strong>{naira(cartSubtotal)}</strong>
                </div>
                <button
                  type="button"
                  className="mk-btn mk-btn--wide"
                  onClick={() => go("checkout")}
                >
                  Checkout · {naira(cartSubtotal)}
                </button>
              </>
            )}
          </div>
        </div>
      ) : null}

      {confirmedOrder ? (
        <div className="mk-drawer-layer">
          <button
            type="button"
            className="mk-scrim"
            aria-label="Close confirmation"
            onClick={() => setConfirmedOrder(null)}
          />
          <div className="mk-drawer mk-confirm" role="dialog" aria-modal="true" aria-labelledby="mk-confirm-title">
            <div className="mk-drawer__head">
              <h2 id="mk-confirm-title">Order placed 🎉</h2>
              <button type="button" className="mk-drawer__close" aria-label="Close confirmation" onClick={() => setConfirmedOrder(null)}>
                ×
              </button>
            </div>
            <p>
              Order <strong>{confirmedOrder.id}</strong> is confirmed — total{" "}
              <strong>{naira(confirmedOrder.total)}</strong>. Simulated tracking is
              now running in your account.
            </p>
            <button
              type="button"
              className="mk-btn mk-btn--wide"
              onClick={() => {
                setConfirmedOrder(null);
                go("account");
              }}
            >
              Track this order
            </button>
          </div>
        </div>
      ) : null}

      <footer className="mk-foot">
        <span>© ọjà — demonstration marketplace by Khalifa!!</span>
        <span>Buyer protection · Vendor hub · Help</span>
      </footer>
    </div>
  );
}

function ProductCard({
  product: p,
  wished,
  onWish,
  onOpen,
  onAdd,
  inCart,
}: {
  product: Product;
  wished: boolean;
  onWish: () => void;
  onOpen: () => void;
  onAdd: () => void;
  inCart: number;
}) {
  return (
    <article className="mk-card">
      <button type="button" className="mk-card__art" onClick={onOpen} aria-label={`View ${p.name}`}>
        <ProductArt variant={p.variant} id={p.id} />
        {p.tag ? <span className="mk-off">{p.tag}</span> : null}
      </button>
      <button
        type="button"
        className="mk-fav"
        aria-pressed={wished}
        aria-label={`${wished ? "Remove" : "Save"} ${p.name} ${wished ? "from" : "to"} wishlist`}
        onClick={onWish}
      >
        <Heart filled={wished} />
      </button>
      <div className="mk-card__body">
        <button type="button" className="mk-card__name" onClick={onOpen}>
          {p.name}
        </button>
        <p className="mk-card__seller">{sellerById(p.seller).name}</p>
        <div className="mk-card__rating">
          <Stars value={p.rating} /> {p.rating} <span>· {p.reviewsCount}</span>
        </div>
        <div className="mk-card__foot">
          <div>
            <span className="mk-card__price">{naira(p.price)}</span>
            {p.was ? <s>{naira(p.was)}</s> : null}
          </div>
          <button type="button" className="mk-add" onClick={onAdd}>
            {inCart ? `In bag (${inCart})` : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}