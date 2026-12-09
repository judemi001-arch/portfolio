"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import "@/app/showcase-ecommerce.css";
import {
  ADDRESSES,
  CATS,
  DELIVERY_OPTIONS,
  DISHES,
  PAYMENTS,
  PROMOS,
  VENDORS,
  naira,
  type Dish,
} from "./ecommerce/data";
import { DishArt, EmptyArt, Heart } from "./ecommerce/art";
import { buildCtaHref, findCategory } from "@/lib/showcase";

type View =
  | { kind: "home" }
  | { kind: "vendors" }
  | { kind: "store"; vendor: string }
  | { kind: "orders" }
  | { kind: "account" };

type OrderItem = { id: string; qty: number };
type Order = {
  id: string;
  items: OrderItem[];
  total: number;
  placedAt: number;
  demo?: boolean;
};

const STAGES = ["Order confirmed", "Cooking your food", "Rider on the way", "Delivered"];
const STAGE_MS = 8000;

const MOCK_ORDERS: Order[] = [
  {
    id: "CP-482103",
    items: [
      { id: "jollof", qty: 1 },
      { id: "zobo", qty: 2 },
    ],
    total: 6900,
    placedAt: 0,
    demo: true,
  },
  {
    id: "CP-470655",
    items: [{ id: "suya", qty: 2 }],
    total: 6400,
    placedAt: 0,
    demo: true,
  },
];

function stageFor(order: Order, now: number) {
  if (order.demo) return STAGES.length - 1;
  return Math.min(STAGES.length - 1, Math.floor((now - order.placedAt) / STAGE_MS));
}

function useDialog(open: boolean, onClose: () => void) {
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("button, a[href], input, select, [tabindex]:not([tabindex='-1'])")?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          "button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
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
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [open, onClose]);
  return panelRef;
}

type SortKey = "popular" | "price-asc" | "price-desc" | "rating" | "fastest";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "popular", label: "Most popular" },
  { key: "rating", label: "Top rated" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "fastest", label: "Fastest delivery" },
];

export function EcommerceSample() {
  const [view, setView] = useState<View>({ kind: "home" });
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState<SortKey>("popular");
  const [favsOnly, setFavsOnly] = useState(false);
  const [favs, setFavs] = useState<Record<string, boolean>>({});
  const [cart, setCart] = useState<Record<string, number>>({});
  const [detail, setDetail] = useState<Dish | null>(null);
  const [detailQty, setDetailQty] = useState(1);
  const [bagOpen, setBagOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [addrId, setAddrId] = useState(ADDRESSES[0].id);
  const [deliveryId, setDeliveryId] = useState(DELIVERY_OPTIONS[0].id);
  const [paymentId, setPaymentId] = useState(PAYMENTS[0].id);
  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState<{ code: string; off: number } | null>(null);
  const [promoError, setPromoError] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [toast, setToast] = useState("");

  const category = findCategory("ecommerce");
  const ctaHref = category ? buildCtaHref(category, "showcase") : "/start";

  useEffect(() => {
    if (orders.length === 0 || placedOrder === null) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [orders.length, placedOrder]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(id);
  }, [toast]);

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = DISHES.reduce((sum, d) => sum + (cart[d.id] ?? 0) * d.price, 0);
  const deliveryFee = DELIVERY_OPTIONS.find((o) => o.id === deliveryId)?.fee ?? 0;
  const discount = promo?.off ?? 0;
  const grandTotal = Math.max(0, subtotal - discount) + (cartCount ? deliveryFee : 0);

  const addToCart = (id: string, qty = 1) => {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + qty }));
    setToast("Added to bag");
  };

  const decrement = (id: string) => {
    setCart((c) => {
      const next = { ...c };
      if ((next[id] ?? 0) <= 1) delete next[id];
      else next[id] = next[id] - 1;
      return next;
    });
  };

  const removeItem = (id: string) => {
    setCart((c) => {
      const next = { ...c };
      delete next[id];
      return next;
    });
  };

  const toggleFav = (id: string) => {
    setFavs((f) => ({ ...f, [id]: !f[id] }));
    setToast(favs[id] ? "Removed from favourites" : "Saved to favourites");
  };

  const closeBag = () => setBagOpen(false);
  const closeCheckout = () => {
    setCheckout(false);
    setCheckoutStep(0);
    setPlacedOrder(null);
  };

  const detailRef = useDialog(detail !== null, () => setDetail(null));
  const bagRef = useDialog(bagOpen, closeBag);
  const checkoutRef = useDialog(checkout, closeCheckout);

  const openCheckout = () => {
    setBagOpen(false);
    setCheckoutStep(0);
    setCheckout(true);
  };

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    const found = PROMOS[code];
    if (!code) return;
    if (found) {
      setPromo({ code, off: found.off });
      setPromoError("");
      setToast(`${found.note} applied`);
    } else {
      setPromo(null);
      setPromoError(`"${code}" isn't a valid code. Try CHOP150.`);
    }
  };

  const placeOrder = () => {
    const order: Order = {
      id: `CP-${Math.floor(100000 + Math.random() * 900000)}`,
      items: Object.entries(cart).map(([id, qty]) => ({ id, qty })),
      total: grandTotal,
      placedAt: Date.now(),
    };
    setOrders((o) => [order, ...o]);
    setPlacedOrder(order);
    setCart({});
    setPromo(null);
    setPromoInput("");
    setCheckoutStep(4);
    setNow(Date.now());
  };

  const go = (v: View) => {
    setView(v);
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = DISHES.filter((d) => {
      if (cat !== "All" && d.cat !== cat) return false;
      if (favsOnly && !favs[d.id]) return false;
      if (q && !(d.name.toLowerCase().includes(q) || d.vendor.toLowerCase().includes(q) || d.cat.toLowerCase().includes(q)))
        return false;
      return true;
    });
    list = [...list];
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "fastest":
        list.sort((a, b) => a.mins - b.mins);
        break;
      default:
        list.sort((a, b) => b.popularity - a.popularity);
    }
    return list;
  }, [query, cat, sort, favsOnly, favs]);

  const favCount = Object.values(favs).filter(Boolean).length;
  const activeOrders = orders.map((o) => ({ order: o, stage: stageFor(o, now) }));
  const detailVendor = detail ? VENDORS.find((v) => v.name === detail.vendor) : undefined;

  const dishRow = (d: Dish) => (
    <article className="chp-card" key={d.id}>
      <button
        type="button"
        className="chp-card__art"
        onClick={() => {
          setDetailQty(1);
          setDetail(d);
        }}
        aria-label={`View ${d.name}`}
      >
        <DishArt id={d.id} variant={d.variant} />
        {d.tag ? <span className="chp-tag">{d.tag}</span> : null}
      </button>
      <button
        type="button"
        className="chp-fav"
        aria-pressed={!!favs[d.id]}
        aria-label={`Save ${d.name} to favourites`}
        onClick={() => toggleFav(d.id)}
      >
        <Heart filled={!!favs[d.id]} />
      </button>
      <div className="chp-card__body">
        <button
          type="button"
          className="chp-card__name"
          onClick={() => {
            setDetailQty(1);
            setDetail(d);
          }}
        >
          <h3>{d.name}</h3>
        </button>
        <button
          type="button"
          className="chp-vendor"
          onClick={() => go({ kind: "store", vendor: d.vendor })}
        >
          {d.vendor}
        </button>
        <p className="chp-meta">
          <span className="chp-rating">★ {d.rating}</span> · {d.mins} min
        </p>
        <div className="chp-card__foot">
          <span className="chp-price">{naira(d.price)}</span>
          {cart[d.id] ? (
            <div className="chp-stepper" aria-label={`Quantity of ${d.name} in bag`}>
              <button type="button" aria-label={`Remove one ${d.name}`} onClick={() => decrement(d.id)}>
                −
              </button>
              <span>{cart[d.id]}</span>
              <button type="button" aria-label={`Add one ${d.name}`} onClick={() => addToCart(d.id)}>
                +
              </button>
            </div>
          ) : (
            <button type="button" className="chp-add" onClick={() => addToCart(d.id)}>
              Add
            </button>
          )}
        </div>
      </div>
    </article>
  );

  const filterBar = (
    <div className="chp-filterbar">
      <nav className="chp-cats" aria-label="Food categories">
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            className="chp-chip"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
        <button
          type="button"
          className={`chp-chip chp-chip--fav${favsOnly ? " is-on" : ""}`}
          aria-pressed={favsOnly}
          onClick={() => setFavsOnly((v) => !v)}
        >
          ♥ Favourites {favCount ? `(${favCount})` : ""}
        </button>
      </nav>
      <label className="chp-sort">
        <span>Sort by</span>
        <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
          {SORTS.map((s) => (
            <option key={s.key} value={s.key}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );

  return (
    <div className="chp">
      <div className="chp-topbar">
        <span>Deliver to: Lekki Phase 1, Lagos</span>
        <span>Free delivery on your first order over ₦10,000</span>
      </div>

      <header className="chp-head">
        <button type="button" className="chp-logo" onClick={() => go({ kind: "home" })}>
          chopify<span>.</span>
        </button>
        <form className="chp-search" onSubmit={(e) => e.preventDefault()} role="search">
          <svg viewBox="0 0 24 24" className="chp-search__icon" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M15.5 15.5 L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value && view.kind !== "home") setView({ kind: "home" });
            }}
            placeholder="Search jollof, suya, puff-puff…"
            aria-label="Search dishes and vendors"
          />
          {query ? (
            <button type="button" className="chp-search__clear" aria-label="Clear search" onClick={() => setQuery("")}>
              ×
            </button>
          ) : null}
        </form>
        <nav className="chp-nav" aria-label="Chopify">
          {(
            [
              { label: "Home", v: { kind: "home" } as View, on: view.kind === "home" },
              { label: "Vendors", v: { kind: "vendors" } as View, on: view.kind === "vendors" || view.kind === "store" },
              { label: "Orders", v: { kind: "orders" } as View, on: view.kind === "orders" },
              { label: "Account", v: { kind: "account" } as View, on: view.kind === "account" },
            ]
          ).map((item) => (
            <button
              key={item.label}
              type="button"
              className={`chp-nav__link${item.on ? " is-on" : ""}`}
              aria-current={item.on ? "page" : undefined}
              onClick={() => go(item.v)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          className="chp-cart"
          aria-haspopup="dialog"
          aria-expanded={bagOpen}
          onClick={() => setBagOpen(true)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="chp-cart__icon">
            <path
              d="M4 5h3l2.6 10.4A2 2 0 0 0 11.5 17h7a2 2 0 0 0 1.9-1.5L22 8H8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="11" cy="20" r="1.6" fill="currentColor" />
            <circle cx="18" cy="20" r="1.6" fill="currentColor" />
          </svg>
          {cartCount > 0 && <span className="chp-cart__badge">{cartCount}</span>}
          <span>{cartCount > 0 ? `${cartCount} · ${naira(subtotal)}` : "Bag is empty"}</span>
        </button>
        <button
          type="button"
          className="chp-burger"
          aria-expanded={menuOpen}
          aria-controls="chp-mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>
      {menuOpen ? (
        <nav className="chp-mnav" id="chp-mobile-nav" aria-label="Chopify mobile">
          {(
            [
              { label: "Home", v: { kind: "home" } as View },
              { label: "Vendors", v: { kind: "vendors" } as View },
              { label: "Orders", v: { kind: "orders" } as View },
              { label: "Account", v: { kind: "account" } as View },
            ]
          ).map((item) => (
            <button key={item.label} type="button" onClick={() => go(item.v)}>
              {item.label}
            </button>
          ))}
        </nav>
      ) : null}

      {view.kind === "home" ? (
        <>
          <section className="chp-hero">
            <p className="chp-kicker">Food marketplace · Lagos, Abuja &amp; Port Harcourt</p>
            <h1>
              Hot chops, delivered <em>fast.</em>
            </h1>
            <p>
              Order from the best kitchens near you — jollof, suya, swallow and cold drinks, at
              your door in about 30 minutes.
            </p>
            <div className="chp-hero__row">
              <span className="chp-promo">
                First order? Use code <strong>CHOP150</strong> for ₦1,500 off.
              </span>
              <a className="chp-btn" href="#chp-popular">
                Order now
              </a>
            </div>
          </section>

          {filterBar}

          <section className="chp-popular" id="chp-popular">
            <div className="chp-sec-head">
              <h2>
                {favsOnly
                  ? "Your favourites"
                  : cat === "All"
                    ? query
                      ? `Results for “${query.trim()}”`
                      : "Popular near you"
                    : cat}
              </h2>
              <span className="chp-note">
                {shown.length} dish{shown.length === 1 ? "" : "es"}
              </span>
            </div>
            {shown.length === 0 ? (
              <div className="chp-empty">
                <EmptyArt label="No dishes found" />
                <h3>
                  {favsOnly && !query && cat === "All"
                    ? "No favourites yet"
                    : "Nothing matches that search"}
                </h3>
                <p>
                  {favsOnly && !query && cat === "All"
                    ? "Tap the heart on any dish to keep it here for later."
                    : "Try a different spelling, or browse the full menu."}
                </p>
                <button
                  type="button"
                  className="chp-btn chp-btn--ghost"
                  onClick={() => {
                    setQuery("");
                    setCat("All");
                    setFavsOnly(false);
                  }}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="chp-grid">{shown.map(dishRow)}</div>
            )}
          </section>

          <section className="chp-vendors" aria-label="Featured kitchens">
            <div className="chp-sec-head">
              <h2>Kitchens on Chopify</h2>
              <button type="button" className="chp-link" onClick={() => go({ kind: "vendors" })}>
                View all →
              </button>
            </div>
            <div className="chp-vendors__row">
              {VENDORS.slice(0, 3).map((v) => (
                <button
                  type="button"
                  className="chp-kitchen"
                  key={v.name}
                  onClick={() => go({ kind: "store", vendor: v.name })}
                >
                  <div className="chp-kitchen__art" style={{ background: v.tint }} aria-hidden="true">
                    <span>{v.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h3>{v.name}</h3>
                    <p>
                      {v.tag} · {v.area}
                    </p>
                    <p className="chp-meta">
                      <span className="chp-rating">★ {v.rating}</span> · {v.orders}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="chp-offer" aria-label="Offer">
            <div>
              <p className="chp-kicker">Owobe Friday</p>
              <h2>₦500 off every order above ₦5,000, Fridays only.</h2>
              <p className="chp-offer__hint">
                Apply code <strong>OWOBEE500</strong> at checkout.
              </p>
              <a className="chp-btn" href="#chp-popular">
                Start an order
              </a>
            </div>
            <div className="chp-offer__art" aria-hidden="true">
              <svg viewBox="0 0 200 120" role="img">
                <circle cx="60" cy="60" r="46" fill="#fff" opacity="0.14" />
                <circle cx="140" cy="52" r="34" fill="#fff" opacity="0.1" />
                <path
                  d="M20 96 q80 -50 160 -10"
                  stroke="#fff"
                  strokeWidth="4"
                  fill="none"
                  opacity="0.35"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </section>
        </>
      ) : null}

      {view.kind === "vendors" ? (
        <section className="chp-storelist">
          <h1>Kitchens on Chopify</h1>
          <p className="chp-lede">
            Six kitchens cooking right now across Lagos. Tap one to see its full menu.
          </p>
          <div className="chp-storelist__grid">
            {VENDORS.map((v) => (
              <button
                type="button"
                className="chp-kitchen chp-kitchen--wide"
                key={v.name}
                onClick={() => go({ kind: "store", vendor: v.name })}
              >
                <div className="chp-kitchen__art" style={{ background: v.tint }} aria-hidden="true">
                  <span>{v.name.charAt(0)}</span>
                </div>
                <div>
                  <h3>{v.name}</h3>
                  <p>
                    {v.tag} · {v.area}
                  </p>
                  <p className="chp-meta">
                    <span className="chp-rating">★ {v.rating}</span> · {v.orders}
                  </p>
                  <p className="chp-blurb">{v.blurb}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {view.kind === "store" ? (
        <StoreView
          vendorName={view.vendor}
          query={query}
          cart={cart}
          favs={favs}
          onBack={() => go({ kind: "vendors" })}
          onDish={(d) => {
            setDetailQty(1);
            setDetail(d);
          }}
          onAdd={addToCart}
          onDecrement={decrement}
          onFav={toggleFav}
        />
      ) : null}

      {view.kind === "orders" ? (
        <section className="chp-orders">
          <h1>Orders</h1>
          {activeOrders.length === 0 ? (
            <div className="chp-empty">
              <EmptyArt label="No orders yet" />
              <h3>No orders yet</h3>
              <p>When you place an order, you can follow it here from kitchen to doorstep.</p>
              <button type="button" className="chp-btn" onClick={() => go({ kind: "home" })}>
                Browse dishes
              </button>
            </div>
          ) : (
            <ul className="chp-orders__list">
              {activeOrders.map(({ order, stage }) => (
                <li className="chp-order" key={order.id}>
                  <div className="chp-order__head">
                    <div>
                      <strong>{order.id}</strong>
                      <p className="chp-meta">
                        {order.items.reduce((a, i) => a + i.qty, 0)} item
                        {order.items.reduce((a, i) => a + i.qty, 0) === 1 ? "" : "s"} ·{" "}
                        {naira(order.total)}
                        {order.demo ? " · demonstration order" : ""}
                      </p>
                    </div>
                    <span className={`chp-badge${stage === 3 ? " is-done" : ""}`}>
                      {stage === 3 ? "Delivered" : STAGES[stage]}
                    </span>
                  </div>
                  <ol className="chp-track" aria-label={`Order ${order.id} progress`}>
                    {STAGES.map((s, i) => (
                      <li key={s} className={i <= stage ? "is-on" : ""}>
                        <span className="chp-track__dot" aria-hidden="true" />
                        <span className="chp-track__label">{s}</span>
                      </li>
                    ))}
                  </ol>
                  {stage < 3 ? (
                    <p className="chp-order__eta" role="status">
                      Estimated arrival in{" "}
                      {Math.max(
                        1,
                        Math.ceil((STAGE_MS - ((now - order.placedAt) % STAGE_MS)) / 1000) +
                          (3 - stage) * 6
                      )}{" "}
                      min · rider updates every few seconds
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}

      {view.kind === "account" ? (
        <AccountView
          favCount={favCount}
          orderCount={orders.length + MOCK_ORDERS.length}
          addresses={ADDRESSES}
          ctaHref={ctaHref}
          onBrowse={() => go({ kind: "home" })}
        />
      ) : null}

      <footer className="chp-foot">
        <span>© Chopify — demonstration marketplace by Khalifa!!</span>
        <a className="chp-foot__cta" href={ctaHref}>
          Build a marketplace like this ↗
        </a>
      </footer>

      {detail ? (
        <div className="chp-modal-layer">
          <button type="button" className="chp-scrim" aria-label="Close dish details" onClick={() => setDetail(null)} />
          <section
            ref={detailRef}
            className="chp-modal chp-detail"
            role="dialog"
            aria-modal="true"
            aria-labelledby="chp-detail-title"
          >
            <div className="chp-modal__art">
              <DishArt id={detail.id} variant={detail.variant} />
              {detail.tag ? <span className="chp-tag">{detail.tag}</span> : null}
            </div>
            <div className="chp-modal__body">
              <button type="button" className="chp-modal__close" aria-label="Close" onClick={() => setDetail(null)}>
                ×
              </button>
              <p className="chp-kicker">{detail.cat}</p>
              <h2 id="chp-detail-title">{detail.name}</h2>
              <p className="chp-meta">
                <span className="chp-rating">★ {detail.rating}</span> · {detail.mins} min ·{" "}
                <button
                  type="button"
                  className="chp-link"
                  onClick={() => {
                    setDetail(null);
                    go({ kind: "store", vendor: detail.vendor });
                  }}
                >
                  {detail.vendor}
                </button>
                {detailVendor ? ` · ${detailVendor.area}` : ""}
              </p>
              <p className="chp-detail__desc">{detail.desc}</p>
              <div className="chp-detail__row">
                <div className="chp-stepper chp-stepper--lg" aria-label="Quantity">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={detailQty <= 1}
                    onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                  >
                    −
                  </button>
                  <span>{detailQty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setDetailQty((q) => Math.min(20, q + 1))}
                  >
                    +
                  </button>
                </div>
                <span className="chp-price chp-price--lg">{naira(detail.price * detailQty)}</span>
              </div>
              <button
                type="button"
                className="chp-btn chp-detail__add"
                onClick={() => {
                  addToCart(detail.id, detailQty);
                  setDetail(null);
                }}
              >
                Add {detailQty > 1 ? `${detailQty} ` : ""}to bag · {naira(detail.price * detailQty)}
              </button>
            </div>
          </section>
        </div>
      ) : null}

      {bagOpen ? (
        <div className="chp-bag-layer">
          <button type="button" className="chp-scrim" aria-label="Close bag" onClick={closeBag} />
          <section ref={bagRef} className="chp-bag" role="dialog" aria-modal="true" aria-labelledby="chp-bag-title">
            <div className="chp-bag__head">
              <h2 id="chp-bag-title">Your bag</h2>
              <button type="button" className="chp-modal__close" aria-label="Close bag" onClick={closeBag}>
                ×
              </button>
            </div>
            {cartCount === 0 ? (
              <div className="chp-empty chp-empty--sm">
                <EmptyArt label="Bag is empty" />
                <h3>Nothing here yet</h3>
                <p>Add something tasty — the jollof is 22 minutes from your door.</p>
                <button type="button" className="chp-btn chp-btn--ghost" onClick={closeBag}>
                  Keep browsing
                </button>
              </div>
            ) : (
              <>
                <ul className="chp-bag__items">
                  {DISHES.filter((d) => cart[d.id]).map((d) => (
                    <li key={d.id}>
                      <div className="chp-bag__art">
                        <DishArt id={d.id} variant={d.variant} />
                      </div>
                      <div className="chp-bag__info">
                        <h3>{d.name}</h3>
                        <p>{d.vendor}</p>
                        <div className="chp-stepper">
                          <button type="button" aria-label={`Remove one ${d.name}`} onClick={() => decrement(d.id)}>
                            −
                          </button>
                          <span>{cart[d.id]}</span>
                          <button type="button" aria-label={`Add one ${d.name}`} onClick={() => addToCart(d.id)}>
                            +
                          </button>
                        </div>
                        <button type="button" className="chp-bag__remove" onClick={() => removeItem(d.id)}>
                          Remove
                        </button>
                      </div>
                      <strong>{naira(d.price * cart[d.id])}</strong>
                    </li>
                  ))}
                </ul>
                <div className="chp-bag__total">
                  <span>
                    Subtotal · {cartCount} item{cartCount > 1 ? "s" : ""}
                  </span>
                  <strong>{naira(subtotal)}</strong>
                </div>
                <button type="button" className="chp-btn" onClick={openCheckout}>
                  Checkout · {naira(grandTotal)}
                </button>
              </>
            )}
          </section>
        </div>
      ) : null}

      {checkout ? (
        <div className="chp-modal-layer">
          <button type="button" className="chp-scrim" aria-label="Close checkout" onClick={closeCheckout} />
          <section
            ref={checkoutRef}
            className="chp-modal chp-checkout"
            role="dialog"
            aria-modal="true"
            aria-labelledby="chp-checkout-title"
          >
            <div className="chp-checkout__head">
              <h2 id="chp-checkout-title">
                {placedOrder ? "Order placed" : "Checkout"}
              </h2>
              <button type="button" className="chp-modal__close" aria-label="Close checkout" onClick={closeCheckout}>
                ×
              </button>
            </div>

            {placedOrder && checkoutStep === 4 ? (
              <div className="chp-confirm">
                <svg viewBox="0 0 64 64" className="chp-confirm__check" aria-hidden="true">
                  <circle cx="32" cy="32" r="30" fill="#ff5a00" />
                  <path d="M20 33 l8 8 16 -18" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <h3>Order {placedOrder.id} confirmed!</h3>
                <p>
                  {naira(placedOrder.total)} · paid by{" "}
                  {PAYMENTS.find((p) => p.id === paymentId)?.label.toLowerCase()}. This is a
                  demonstration — no real order was created.
                </p>
                <div className="chp-confirm__actions">
                  <button
                    type="button"
                    className="chp-btn"
                    onClick={() => {
                      closeCheckout();
                      go({ kind: "orders" });
                    }}
                  >
                    Track order
                  </button>
                  <button
                    type="button"
                    className="chp-btn chp-btn--ghost"
                    onClick={() => {
                      closeCheckout();
                      go({ kind: "home" });
                    }}
                  >
                    Order again
                  </button>
                </div>
              </div>
            ) : (
              <>
                <ol className="chp-steps" aria-label="Checkout progress">
                  {["Address", "Delivery", "Payment", "Review"].map((s, i) => (
                    <li key={s} className={i === checkoutStep ? "is-on" : i < checkoutStep ? "is-done" : ""}>
                      <span>{i + 1}</span> {s}
                    </li>
                  ))}
                </ol>

                {checkoutStep === 0 ? (
                  <div className="chp-step">
                    <h3>Where should we deliver?</h3>
                    <div className="chp-options">
                      {ADDRESSES.map((a) => (
                        <label key={a.id} className={`chp-option${addrId === a.id ? " is-on" : ""}`}>
                          <input
                            type="radio"
                            name="addr"
                            value={a.id}
                            checked={addrId === a.id}
                            onChange={() => setAddrId(a.id)}
                          />
                          <div>
                            <strong>{a.label}</strong>
                            <span>{a.detail}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="chp-btn chp-btn--ghost"
                      onClick={() => setToast("Demonstration only — saved addresses are fixed here.")}
                    >
                      + Add a new address
                    </button>
                  </div>
                ) : null}

                {checkoutStep === 1 ? (
                  <div className="chp-step">
                    <h3>How fast do you need it?</h3>
                    <div className="chp-options">
                      {DELIVERY_OPTIONS.map((o) => (
                        <label key={o.id} className={`chp-option${deliveryId === o.id ? " is-on" : ""}`}>
                          <input
                            type="radio"
                            name="delivery"
                            value={o.id}
                            checked={deliveryId === o.id}
                            onChange={() => setDeliveryId(o.id)}
                          />
                          <div>
                            <strong>{o.label}</strong>
                            <span>
                              {o.eta} · {o.fee === 0 ? "Free" : naira(o.fee)}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                ) : null}

                {checkoutStep === 2 ? (
                  <div className="chp-step">
                    <h3>Pay &amp; save</h3>
                    <div className="chp-options">
                      {PAYMENTS.map((p) => (
                        <label key={p.id} className={`chp-option${paymentId === p.id ? " is-on" : ""}`}>
                          <input
                            type="radio"
                            name="payment"
                            value={p.id}
                            checked={paymentId === p.id}
                            onChange={() => setPaymentId(p.id)}
                          />
                          <div>
                            <strong>{p.label}</strong>
                            <span>{p.detail}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                    <div className="chp-promo">
                      <label htmlFor="chp-promo-input">Promo code</label>
                      <div className="chp-promo__row">
                        <input
                          id="chp-promo-input"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="CHOP150"
                          autoCapitalize="characters"
                        />
                        <button type="button" onClick={applyPromo}>
                          Apply
                        </button>
                      </div>
                      {promo ? (
                        <p className="chp-promo__ok" role="status">
                          {promo.code} applied — {naira(promo.off)} off.
                        </p>
                      ) : promoError ? (
                        <p className="chp-promo__err" role="alert">
                          {promoError}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                {checkoutStep === 3 ? (
                  <div className="chp-step">
                    <h3>Review your order</h3>
                    <ul className="chp-review">
                      {DISHES.filter((d) => cart[d.id]).map((d) => (
                        <li key={d.id}>
                          <span>
                            {cart[d.id]} × {d.name}
                          </span>
                          <strong>{naira(d.price * cart[d.id])}</strong>
                        </li>
                      ))}
                    </ul>
                    <dl className="chp-summary">
                      <div>
                        <dt>Subtotal</dt>
                        <dd>{naira(subtotal)}</dd>
                      </div>
                      {discount ? (
                        <div className="is-off">
                          <dt>Discount ({promo?.code})</dt>
                          <dd>−{naira(discount)}</dd>
                        </div>
                      ) : null}
                      <div>
                        <dt>
                          Delivery · {DELIVERY_OPTIONS.find((o) => o.id === deliveryId)?.label}
                        </dt>
                        <dd>{deliveryFee === 0 ? "Free" : naira(deliveryFee)}</dd>
                      </div>
                      <div className="chp-summary__total">
                        <dt>Total</dt>
                        <dd>{naira(grandTotal)}</dd>
                      </div>
                    </dl>
                    <p className="chp-meta">
                      Delivering to {ADDRESSES.find((a) => a.id === addrId)?.detail} ·{" "}
                      {PAYMENTS.find((p) => p.id === paymentId)?.label}
                    </p>
                  </div>
                ) : null}

                <div className="chp-checkout__nav">
                  {checkoutStep > 0 ? (
                    <button type="button" className="chp-btn chp-btn--ghost" onClick={() => setCheckoutStep((s) => s - 1)}>
                      Back
                    </button>
                  ) : (
                    <button type="button" className="chp-btn chp-btn--ghost" onClick={closeCheckout}>
                      Keep shopping
                    </button>
                  )}
                  <button
                    type="button"
                    className="chp-btn"
                    onClick={() => (checkoutStep === 3 ? placeOrder() : setCheckoutStep((s) => s + 1))}
                  >
                    {checkoutStep === 3 ? `Place order · ${naira(grandTotal)}` : "Continue"}
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      ) : null}

      {toast ? (
        <div className="chp-toast" role="status">
          {toast}
        </div>
      ) : null}
    </div>
  );
}

function StoreView({
  vendorName,
  query,
  cart,
  favs,
  onBack,
  onDish,
  onAdd,
  onDecrement,
  onFav,
}: {
  vendorName: string;
  query: string;
  cart: Record<string, number>;
  favs: Record<string, boolean>;
  onBack: () => void;
  onDish: (d: Dish) => void;
  onAdd: (id: string) => void;
  onDecrement: (id: string) => void;
  onFav: (id: string) => void;
}) {
  const vendor = VENDORS.find((v) => v.name === vendorName);
  const menu = DISHES.filter(
    (d) =>
      d.vendor === vendorName &&
      (!query.trim() || d.name.toLowerCase().includes(query.trim().toLowerCase()))
  );
  if (!vendor) return null;

  return (
    <section className="chp-store">
      <div className="chp-store__banner" style={{ background: `linear-gradient(120deg, ${vendor.tint}, #8a2600)` }}>
        <div className="chp-store__banner-art" aria-hidden="true">
          {DISHES.filter((d) => d.vendor === vendor.name)
            .slice(0, 3)
            .map((d) => (
              <DishArt key={d.id} id={`st-${d.id}`} variant={d.variant} />
            ))}
        </div>
        <div className="chp-store__banner-copy">
          <p className="chp-kicker">
            {vendor.tag} · {vendor.area}
          </p>
          <h1>{vendor.name}</h1>
          <p className="chp-meta">
            <span className="chp-rating">★ {vendor.rating}</span> · {vendor.orders} · open until 11pm
          </p>
          <p className="chp-blurb">{vendor.blurb}</p>
        </div>
      </div>
      <div className="chp-store__head">
        <button type="button" className="chp-link" onClick={onBack}>
          ← All kitchens
        </button>
        <span className="chp-note">
          {menu.length} item{menu.length === 1 ? "" : "s"} on the menu
        </span>
      </div>
      {menu.length === 0 ? (
        <div className="chp-empty">
          <EmptyArt label="Nothing on this menu" />
          <h3>Nothing matches your search here</h3>
          <p>Clear the search to see {vendor.name}&apos;s full menu.</p>
        </div>
      ) : (
        <div className="chp-grid">
          {menu.map((d) => (
            <article className="chp-card" key={d.id}>
              <button type="button" className="chp-card__art" onClick={() => onDish(d)} aria-label={`View ${d.name}`}>
                <DishArt id={d.id} variant={d.variant} />
                {d.tag ? <span className="chp-tag">{d.tag}</span> : null}
              </button>
              <button
                type="button"
                className="chp-fav"
                aria-pressed={!!favs[d.id]}
                aria-label={`Save ${d.name} to favourites`}
                onClick={() => onFav(d.id)}
              >
                <Heart filled={!!favs[d.id]} />
              </button>
              <div className="chp-card__body">
                <button type="button" className="chp-card__name" onClick={() => onDish(d)}>
                  <h3>{d.name}</h3>
                </button>
                <p className="chp-detail__desc">{d.desc}</p>
                <div className="chp-card__foot">
                  <span className="chp-price">{naira(d.price)}</span>
                  {cart[d.id] ? (
                    <div className="chp-stepper">
                      <button type="button" aria-label={`Remove one ${d.name}`} onClick={() => onDecrement(d.id)}>
                        −
                      </button>
                      <span>{cart[d.id]}</span>
                      <button type="button" aria-label={`Add one ${d.name}`} onClick={() => onAdd(d.id)}>
                        +
                      </button>
                    </div>
                  ) : (
                    <button type="button" className="chp-add" onClick={() => onAdd(d.id)}>
                      Add
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function AccountView({
  favCount,
  orderCount,
  addresses,
  ctaHref,
  onBrowse,
}: {
  favCount: number;
  orderCount: number;
  addresses: { id: string; label: string; detail: string }[];
  ctaHref: string;
  onBrowse: () => void;
}) {
  return (
    <section className="chp-account">
      <h1>Account</h1>
      <div className="chp-account__card">
        <div className="chp-account__avatar" aria-hidden="true">
          AD
        </div>
        <div>
          <h2>Adaeze Demo</h2>
          <p className="chp-meta">adaeze@example.com · member since 2024</p>
        </div>
      </div>
      <div className="chp-account__stats">
        <div>
          <strong>{orderCount}</strong>
          <span>orders placed</span>
        </div>
        <div>
          <strong>{favCount}</strong>
          <span>favourite dishes</span>
        </div>
        <div>
          <strong>{addresses.length}</strong>
          <span>saved addresses</span>
        </div>
      </div>
      <h3>Saved addresses</h3>
      <ul className="chp-addresses">
        {addresses.map((a) => (
          <li key={a.id}>
            <strong>{a.label}</strong>
            <span>{a.detail}</span>
          </li>
        ))}
      </ul>
      <button type="button" className="chp-btn chp-btn--ghost" onClick={onBrowse}>
        Browse dishes
      </button>
      <p className="chp-account__demo">
        This account is demonstration data — nothing here is a real profile.{" "}
        <a href={ctaHref}>Want a real marketplace like this? Talk to Khalifa!! ↗</a>
      </p>
    </section>
  );
}