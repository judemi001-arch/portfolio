"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { buildCtaHref, findCategory } from "@/lib/showcase";
import "@/app/showcase-fashion.css";
import { ProductArt, type ArtId } from "./art";
import {
  ADDRESSES,
  CATS,
  DELIVERY,
  MOCK_ORDERS,
  PAYMENTS,
  PRICE_BANDS,
  PRODUCTS,
  SORTS,
  naira,
  type Cat,
  type Product,
  type SortId,
} from "./data";

type View = "shop" | "wishlist" | "account";
type CartLine = { id: string; size: string; color: string; qty: number };
type Order = { id: string; date: string; items: { name: string; qty: number; price: number }[]; total: number };

const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
const cta = buildCtaHref(findCategory("fashion")!, "showcase");

function useOverlay(open: boolean, panelRef: React.RefObject<HTMLElement | null>, onClose: () => void, restoreRef?: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const restore = restoreRef?.current;
    const first = panelRef.current?.querySelector<HTMLElement>("[data-autofocus]") ?? panelRef.current;
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('button, a[href], input, select, [tabindex]:not([tabindex="-1"])')
      ).filter((el) => !el.hasAttribute("disabled"));
      if (!focusable.length) return;
      const firstEl = focusable[0];
      const lastEl = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      restore?.focus();
    };
  }, [open, onClose, panelRef, restoreRef]);
}

function Heart({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="anr-heart" aria-hidden="true">
      <path
        d="M12 21s-7.5-4.9-10-9.6C.6 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.6h4C15 6.1 16.3 5 18.3 5c3.4 0 5.1 3.6 3.7 6.4C19.5 16.1 12 21 12 21z"
        fill={filled ? "#b08d57" : "none"}
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" className="anr-bagicon" aria-hidden="true">
      <path d="M6 8h12l1.5 12.5a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5Z" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9 10V6a3 3 0 0 1 6 0v4" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function ProductCard({
  p,
  fav,
  onFav,
  onOpen,
}: {
  p: Product;
  fav: boolean;
  onFav: () => void;
  onOpen: () => void;
}) {
  const [variant, setVariant] = useState(0);
  return (
    <article className="anr-card">
      <button type="button" className="anr-card__art" onClick={onOpen} aria-label={`View ${p.name}`}>
        <ProductArt id={p.art} base={variant === 0 ? p.base : p.alt.base} accent={variant === 0 ? p.accent : p.alt.accent} className="anr-art" />
        {p.tag ? <span className={`anr-tag${p.tag === "Limited" ? " anr-tag--gold" : ""}`}>{p.tag}</span> : null}
      </button>
      <button
        type="button"
        className={`anr-card__fav${fav ? " is-on" : ""}`}
        aria-pressed={fav}
        aria-label={fav ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
        onClick={onFav}
      >
        <Heart filled={fav} />
      </button>
      <div className="anr-card__body">
        <div className="anr-card__row">
          <h3>
            <button type="button" className="anr-card__name" onClick={onOpen}>{p.name}</button>
          </h3>
          <span className="anr-card__price">{naira(p.price)}</span>
        </div>
        <p className="anr-card__meta">{p.cat} · ★ {p.rating.toFixed(1)}</p>
        <div className="anr-swatches" role="group" aria-label={`${p.name} colourways`}>
          <button
            type="button"
            className={`anr-swatch${variant === 0 ? " is-on" : ""}`}
            style={{ background: p.base }}
            aria-pressed={variant === 0}
            aria-label={`${p.colors[0]} colourway`}
            onClick={() => setVariant(0)}
          />
          <button
            type="button"
            className={`anr-swatch${variant === 1 ? " is-on" : ""}`}
            style={{ background: p.alt.base }}
            aria-pressed={variant === 1}
            aria-label={`${p.colors[1]} colourway`}
            onClick={() => setVariant(1)}
          />
        </div>
      </div>
    </article>
  );
}

export function FashionSample() {
  const [view, setView] = useState<View>("shop");
  const [cat, setCat] = useState<Cat>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortId>("featured");
  const [band, setBand] = useState("any");
  const [favs, setFavs] = useState<Record<string, boolean>>({});
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [detail, setDetail] = useState<Product | null>(null);
  const [detailVariant, setDetailVariant] = useState(0);
  const [detailSize, setDetailSize] = useState("");
  const [detailColor, setDetailColor] = useState(0);
  const [detailQty, setDetailQty] = useState(1);
  const [checkoutStep, setCheckoutStep] = useState<"bag" | "address" | "delivery" | "payment" | "done">("bag");
  const [address, setAddress] = useState(ADDRESSES[0].id);
  const [delivery, setDelivery] = useState(DELIVERY[0].id);
  const [payment, setPayment] = useState(PAYMENTS[0].id);
  const [orders, setOrders] = useState<Order[]>([]);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [toast, setToast] = useState("");

  const cartBtnRef = useRef<HTMLButtonElement>(null);
  const heartBtnRef = useRef<HTMLButtonElement>(null);
  const detailBtnRef = useRef<HTMLButtonElement>(null);
  const cartPanelRef = useRef<HTMLElement>(null);
  const detailPanelRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const cartCount = cart.reduce((a, l) => a + l.qty, 0);
  const favCount = Object.values(favs).filter(Boolean).length;
  const subtotal = cart.reduce((a, l) => a + (byId.get(l.id)?.price ?? 0) * l.qty, 0);
  const deliveryFee = DELIVERY.find((d) => d.id === delivery)?.fee ?? 0;

  const shown = useMemo(() => {
    const b = PRICE_BANDS.find((x) => x.id === band)!;
    let list = PRODUCTS.filter((p) => {
      if (cat === "New arrivals" && p.tag !== "New") return false;
      if (cat !== "All" && cat !== "New arrivals" && p.cat !== cat) return false;
      if (p.price < b.min || p.price > b.max) return false;
      const q = query.trim().toLowerCase();
      if (q && !`${p.name} ${p.cat} ${p.desc}`.toLowerCase().includes(q)) return false;
      return true;
    });
    switch (sort) {
      case "new":
        list = [...list].sort((x, y) => y.added - x.added);
        break;
      case "price-asc":
        list = [...list].sort((x, y) => x.price - y.price);
        break;
      case "price-desc":
        list = [...list].sort((x, y) => y.price - x.price);
        break;
      case "rating":
        list = [...list].sort((x, y) => y.rating - x.rating);
        break;
    }
    return list;
  }, [cat, query, sort, band]);

  useOverlay(cartOpen, cartPanelRef, () => setCartOpen(false), cartBtnRef);
  useOverlay(!!detail, detailPanelRef, () => setDetail(null), detailBtnRef);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const toggleFav = (id: string) => setFavs((f) => ({ ...f, [id]: !f[id] }));

  const openDetail = (p: Product) => {
    setDetail(p);
    setDetailVariant(0);
    setDetailSize(p.sizes[0]);
    setDetailColor(0);
    setDetailQty(1);
  };

  const addToCart = (p: Product) => {
    setCart((c) => {
      const i = c.findIndex((l) => l.id === p.id && l.size === detailSize && l.color === p.colors[detailColor]);
      if (i >= 0) {
        const next = [...c];
        next[i] = { ...next[i], qty: next[i].qty + detailQty };
        return next;
      }
      return [...c, { id: p.id, size: detailSize, color: p.colors[detailColor], qty: detailQty }];
    });
    setDetail(null);
    setToast(`${p.name} added to bag`);
  };


  const changeQty = (i: number, delta: number) => {
    setCart((c) => {
      const next = [...c];
      const qty = next[i].qty + delta;
      if (qty <= 0) next.splice(i, 1);
      else next[i] = { ...next[i], qty };
      return next;
    });
  };

  const removeLine = (i: number) => setCart((c) => c.filter((_, j) => j !== i));

  const placeOrder = () => {
    const order: Order = {
      id: `AN-${Math.floor(3000 + Math.random() * 6000)}`,
      date: new Date().toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" }),
      items: cart.map((l) => ({ name: byId.get(l.id)?.name ?? "Item", qty: l.qty, price: byId.get(l.id)?.price ?? 0 })),
      total: subtotal + deliveryFee,
    };
    setOrders((o) => [order, ...o]);
    setLastOrder(order);
    setCart([]);
    setCheckoutStep("done");
  };

  const closeCart = () => {
    setCartOpen(false);
    setCheckoutStep("bag");
  };

  const goView = (v: View) => {
    setView(v);
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  const newArrivals = PRODUCTS.filter((p) => p.tag === "New");
  const limited = PRODUCTS.filter((p) => p.tag === "Limited");
  const allOrders = [...orders, ...MOCK_ORDERS.map((m) => ({ id: m.id, date: m.date, items: m.items, total: m.total }))];

  return (
    <div className="anr">
      <header className="anr-head">
        <span className="anr-logo">Atelier Nōir</span>
        <nav className="anr-nav" aria-label="Store">
          <button type="button" aria-current={view === "shop" ? "page" : undefined} onClick={() => goView("shop")}>Shop</button>
          <button type="button" aria-current={view === "wishlist" ? "page" : undefined} onClick={() => goView("wishlist")}>
            Wishlist{favCount > 0 ? <span className="anr-count">{favCount}</span> : null}
          </button>
          <button type="button" aria-current={view === "account" ? "page" : undefined} onClick={() => goView("account")}>Account</button>
        </nav>
        <div className="anr-head__actions">
          <button
            type="button"
            ref={heartBtnRef}
            className="anr-iconbtn"
            aria-label={`Wishlist, ${favCount} saved`}
            onClick={() => goView("wishlist")}
          >
            <Heart filled={favCount > 0} />
            {favCount > 0 ? <span className="anr-badge">{favCount}</span> : null}
          </button>
          <button
            type="button"
            ref={cartBtnRef}
            className="anr-iconbtn"
            aria-haspopup="dialog"
            aria-label={`Shopping bag, ${cartCount} item${cartCount === 1 ? "" : "s"}`}
            onClick={() => setCartOpen(true)}
          >
            <BagIcon />
            {cartCount > 0 ? <span className="anr-badge">{cartCount}</span> : null}
          </button>
          <button
            type="button"
            ref={menuBtnRef}
            className="anr-burger"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((m) => !m)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>
      {menuOpen ? (
        <nav className="anr-mobilenav" aria-label="Store menu">
          <button type="button" onClick={() => goView("shop")}>Shop</button>
          <button type="button" onClick={() => goView("wishlist")}>Wishlist ({favCount})</button>
          <button type="button" onClick={() => goView("account")}>Account</button>
          <a href={cta}>Build a store like this ↗</a>
        </nav>
      ) : null}

      {view === "shop" ? (
        <>
          <section className="anr-hero">
            <p className="anr-kicker">Autumn / Winter 2026 — Lagos atelier</p>
            <h1>
              Clothes for the
              <em> quiet hours.</em>
            </h1>
            <p className="anr-lede">
              Atelier Nōir is a demonstration fashion house — restrained silhouettes, honest materials
              and a wardrobe built to outlast the season.
            </p>
            <div className="anr-hero__row">
              <button type="button" className="anr-btn anr-btn--solid" onClick={() => document.getElementById("anr-catalogue")?.scrollIntoView({ behavior: "smooth" })}>
                Shop the collection
              </button>
              <a className="anr-btn" href={cta}>Build a store like this ↗</a>
            </div>
          </section>

          <section className="anr-band" aria-label="New arrivals">
            <div className="anr-band__head">
              <h2>New arrivals</h2>
              <button type="button" className="anr-linkbtn" onClick={() => { setCat("New arrivals"); document.getElementById("anr-catalogue")?.scrollIntoView({ behavior: "smooth" }); }}>
                View all
              </button>
            </div>
            <div className="anr-grid">
              {newArrivals.map((p) => (
                <ProductCard key={p.id} p={p} fav={!!favs[p.id]} onFav={() => toggleFav(p.id)} onOpen={() => openDetail(p)} />
              ))}
            </div>
          </section>

          <section className="anr-collections" aria-label="Featured collections">
            <h2>Featured collections</h2>
            <div className="anr-collections__row">
              {[
                { name: "The Ivory Edit", note: "Soft neutrals for daylight", cat: "All" as Cat, tint: "#e9e2d2" },
                { name: "Leather Goods", note: "Bags & small goods", cat: "Bags" as Cat, tint: "#d9c9ab" },
                { name: "The Watch Room", note: "Meridian automatics", cat: "Accessories" as Cat, tint: "#cfc6b6" },
              ].map((c) => (
                <button
                  key={c.name}
                  type="button"
                  className="anr-collection"
                  style={{ background: c.tint }}
                  onClick={() => { setCat(c.cat); document.getElementById("anr-catalogue")?.scrollIntoView({ behavior: "smooth" }); }}
                >
                  <span className="anr-collection__name">{c.name}</span>
                  <span className="anr-collection__note">{c.note}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="anr-catalogue" id="anr-catalogue">
            <div className="anr-catalogue__head">
              <h2>The catalogue</h2>
              <p>{shown.length} piece{shown.length === 1 ? "" : "s"}</p>
            </div>
            <div className="anr-filters">
              <label className="anr-search">
                <span className="anr-visually-hidden">Search products</span>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search dress, sneaker, watch…"
                  type="search"
                />
              </label>
              <label className="anr-select">
                <span className="anr-visually-hidden">Sort</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as SortId)}>
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
              </label>
              <label className="anr-select">
                <span className="anr-visually-hidden">Price</span>
                <select value={band} onChange={(e) => setBand(e.target.value)}>
                  {PRICE_BANDS.map((b) => (
                    <option key={b.id} value={b.id}>{b.label}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="anr-cats" role="group" aria-label="Categories">
              {CATS.map((c) => (
                <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
            {shown.length === 0 ? (
              <div className="anr-empty">
                <ProductArt id={"belt" as ArtId} base="#c9bfa9" accent="#b08d57" className="anr-empty__art" />
                <h3>Nothing matches that edit</h3>
                <p>Try a different category, price or search term.</p>
                <button type="button" className="anr-btn" onClick={() => { setCat("All"); setQuery(""); setBand("any"); setSort("featured"); }}>
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="anr-grid">
                {shown.map((p) => (
                  <ProductCard key={p.id} p={p} fav={!!favs[p.id]} onFav={() => toggleFav(p.id)} onOpen={() => openDetail(p)} />
                ))}
              </div>
            )}
          </section>

          <section className="anr-limited" aria-label="Limited edition">
            <div>
              <p className="anr-kicker">Numbered editions</p>
              <h2>Only a few hundred in the world.</h2>
              <p>Every limited piece is stamped, registered and delivered in a lacquered case.</p>
            </div>
            <div className="anr-limited__items">
              {limited.map((p) => (
                <button key={p.id} type="button" className="anr-limited__item" onClick={() => openDetail(p)}>
                  <ProductArt id={p.art} base={p.base} accent={p.accent} className="anr-art" />
                  <span>{p.name}</span>
                  <strong>{naira(p.price)}</strong>
                </button>
              ))}
            </div>
          </section>
        </>
      ) : null}

      {view === "wishlist" ? (
        <section className="anr-page">
          <h1>Wishlist</h1>
          {favCount === 0 ? (
            <div className="anr-empty">
              <ProductArt id={"shoulder" as ArtId} base="#c9bfa9" accent="#b08d57" className="anr-empty__art" />
              <h3>No saved pieces yet</h3>
              <p>Tap the heart on any piece to keep it here.</p>
              <button type="button" className="anr-btn" onClick={() => goView("shop")}>Browse the catalogue</button>
            </div>
          ) : (
            <div className="anr-grid">
              {PRODUCTS.filter((p) => favs[p.id]).map((p) => (
                <ProductCard key={p.id} p={p} fav onFav={() => toggleFav(p.id)} onOpen={() => openDetail(p)} />
              ))}
            </div>
          )}
        </section>
      ) : null}

      {view === "account" ? (
        <section className="anr-page">
          <h1>Account</h1>
          <div className="anr-account">
            <div className="anr-account__card">
              <h2>Adéọlá F.</h2>
              <p>adéọlá@example.ng · Victoria Island, Lagos</p>
              <dl>
                <div><dt>Saved addresses</dt><dd>{ADDRESSES.map((a) => a.line).join(" · ")}</dd></div>
                <div><dt>Member since</dt><dd>March 2024</dd></div>
                <div><dt>Wishlist</dt><dd>{favCount} piece{favCount === 1 ? "" : "s"}</dd></div>
              </dl>
            </div>
            <div className="anr-orders">
              <h2>Order history</h2>
              {allOrders.length === 0 ? (
                <p className="anr-muted">No orders yet.</p>
              ) : (
                <ul>
                  {allOrders.map((o) => (
                    <li key={o.id}>
                      <div>
                        <strong>{o.id}</strong>
                        <span className="anr-muted">{o.date}</span>
                      </div>
                      <p className="anr-muted">{o.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}</p>
                      <div className="anr-orders__row">
                        <span className="anr-status">{MOCK_ORDERS.some((m) => m.id === o.id) ? "Delivered" : "Processing"}</span>
                        <strong>{naira(o.total)}</strong>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      ) : null}

      <footer className="anr-foot">
        <span>© Atelier Nōir — demonstration storefront by Khalifa!!</span>
        <a href={cta}>Build a fashion store like this ↗</a>
      </footer>

      {detail ? (
        <div className="anr-layer">
          <button type="button" className="anr-scrim" aria-label="Close product details" onClick={() => setDetail(null)} />
          <section ref={detailPanelRef} className="anr-detail" role="dialog" aria-modal="true" aria-labelledby="anr-detail-title" tabIndex={-1}>
            <div className="anr-detail__art">
              <ProductArt
                id={detail.art}
                base={detailVariant === 0 ? detail.base : detail.alt.base}
                accent={detailVariant === 0 ? detail.accent : detail.alt.accent}
                className="anr-art anr-art--big"
              />
              <div className="anr-detail__thumbs" role="group" aria-label="Colourways">
                {[0, 1].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`anr-thumb${detailVariant === v ? " is-on" : ""}`}
                    aria-pressed={detailVariant === v}
                    aria-label={`${detail.colors[v]} view`}
                    onClick={() => setDetailVariant(v)}
                  >
                    <ProductArt id={detail.art} base={v === 0 ? detail.base : detail.alt.base} accent={v === 0 ? detail.accent : detail.alt.accent} className="anr-art" />
                  </button>
                ))}
              </div>
            </div>
            <div className="anr-detail__info">
              <p className="anr-kicker">{detail.cat}{detail.tag ? ` · ${detail.tag}` : ""}</p>
              <h2 id="anr-detail-title">{detail.name}</h2>
              <p className="anr-detail__price">{naira(detail.price)}</p>
              <p className="anr-detail__desc">{detail.desc}</p>
              <fieldset className="anr-fieldset">
                <legend>Colour — {detail.colors[detailColor]}</legend>
                <div className="anr-detail__swatches">
                  {detail.colors.map((c, i) => (
                    <button
                      key={c}
                      type="button"
                      className={`anr-swatch anr-swatch--lg${detailColor === i ? " is-on" : ""}`}
                      style={{ background: i === 0 ? detail.base : detail.alt.base }}
                      aria-pressed={detailColor === i}
                      onClick={() => setDetailColor(i)}
                    >
                      <span className="anr-visually-hidden">{c}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
              {detail.sizes.length > 1 || detail.sizes[0] !== "One size" ? (
                <fieldset className="anr-fieldset">
                  <legend>Size</legend>
                  <div className="anr-sizes">
                    {detail.sizes.map((s) => (
                      <button key={s} type="button" aria-pressed={detailSize === s} onClick={() => setDetailSize(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ) : null}
              <div className="anr-detail__actions">
                <label className="anr-qty">
                  <span className="anr-visually-hidden">Quantity</span>
                  <button type="button" aria-label="Decrease quantity" onClick={() => setDetailQty((q) => Math.max(1, q - 1))}>−</button>
                  <span>{detailQty}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => setDetailQty((q) => q + 1)}>+</button>
                </label>
                <button type="button" className="anr-btn anr-btn--solid" onClick={() => addToCart(detail)}>
                  Add to bag — {naira(detail.price * detailQty)}
                </button>
                <button type="button" className={`anr-btn${favs[detail.id] ? " anr-btn--gold" : ""}`} onClick={() => toggleFav(detail.id)}>
                  {favs[detail.id] ? "Saved ♥" : "Save"}
                </button>
              </div>
            </div>
            <button type="button" className="anr-close" aria-label="Close" onClick={() => setDetail(null)}>×</button>
          </section>
        </div>
      ) : null}

      {cartOpen ? (
        <div className="anr-layer">
          <button type="button" className="anr-scrim" aria-label="Close bag" onClick={closeCart} />
          <section ref={cartPanelRef} className="anr-drawer" role="dialog" aria-modal="true" aria-labelledby="anr-drawer-title" tabIndex={-1}>
            <div className="anr-drawer__head">
              <h2 id="anr-drawer-title">
                {checkoutStep === "bag" ? "Your bag" : checkoutStep === "done" ? "Order confirmed" : "Checkout"}
              </h2>
              <button type="button" className="anr-close" aria-label="Close bag" onClick={closeCart}>×</button>
            </div>

            {checkoutStep === "bag" ? (
              cartCount === 0 ? (
                <div className="anr-empty anr-empty--sm">
                  <svg
                    viewBox="0 0 120 96"
                    aria-hidden="true"
                    className="anr-empty__art"
                  >
                    <g className="m-bob">
                      <path
                        d="M30 38 h60 l5 42 a7 7 0 0 1 -7 8 h-56 a7 7 0 0 1 -7 -8 z"
                        fill="#ffffff"
                        stroke="#25231f"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M46 38 v-8 a14 14 0 0 1 28 0 v8"
                        fill="none"
                        stroke="#25231f"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <g className="m-eyes">
                        <circle cx="52" cy="60" r="3.2" fill="#25231f" />
                        <circle cx="68" cy="60" r="3.2" fill="#25231f" />
                      </g>
                      <ellipse cx="44" cy="67" rx="4" ry="2.4" fill="#b08d57" opacity="0.55" />
                      <ellipse cx="76" cy="67" rx="4" ry="2.4" fill="#b08d57" opacity="0.55" />
                      <path
                        d="M54 69 q6 5 12 0"
                        stroke="#25231f"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </g>
                  </svg>
                  <p>Your bag is empty.</p>
                  <button type="button" className="anr-btn" onClick={closeCart}>Keep browsing</button>
                </div>
              ) : (
                <>
                  <ul className="anr-lines">
                    {cart.map((l, i) => {
                      const p = byId.get(l.id)!;
                      return (
                        <li key={`${l.id}-${l.size}-${l.color}`}>
                          <div className="anr-lines__art">
                            <ProductArt id={p.art} base={l.color === p.colors[0] ? p.base : p.alt.base} accent={p.accent} className="anr-art" />
                          </div>
                          <div className="anr-lines__info">
                            <h3>{p.name}</h3>
                            <p className="anr-muted">{l.color} · {l.size}</p>
                            <div className="anr-qty anr-qty--sm">
                              <button type="button" aria-label={`Decrease ${p.name}`} onClick={() => changeQty(i, -1)}>−</button>
                              <span>{l.qty}</span>
                              <button type="button" aria-label={`Increase ${p.name}`} onClick={() => changeQty(i, 1)}>+</button>
                              <button type="button" className="anr-linkbtn" onClick={() => removeLine(i)}>Remove</button>
                            </div>
                          </div>
                          <strong>{naira(p.price * l.qty)}</strong>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="anr-total"><span>Subtotal</span><strong>{naira(subtotal)}</strong></div>
                  <button type="button" className="anr-btn anr-btn--solid anr-btn--wide" onClick={() => setCheckoutStep("address")}>
                    Checkout
                  </button>
                </>
              )
            ) : checkoutStep === "done" && lastOrder ? (
              <div className="anr-done">
                <p className="anr-kicker">Thank you</p>
                <h3>Order {lastOrder.id}</h3>
                <p>{lastOrder.items.length} item{lastOrder.items.length === 1 ? "" : "s"} · {naira(lastOrder.total)}</p>
                <p className="anr-muted">
                  Delivery: {ADDRESSES.find((a) => a.id === address)?.line} · {DELIVERY.find((d) => d.id === delivery)?.label}.
                  This is a demonstration checkout — no payment was made.
                </p>
                <button type="button" className="anr-btn anr-btn--solid anr-btn--wide" onClick={closeCart}>Continue browsing</button>
              </div>
            ) : (
              <div className="anr-steps">
                {checkoutStep === "address" ? (
                  <fieldset className="anr-fieldset">
                    <legend>Delivery address</legend>
                    {ADDRESSES.map((a) => (
                      <label key={a.id} className={`anr-option${address === a.id ? " is-on" : ""}`}>
                        <input type="radio" name="address" checked={address === a.id} onChange={() => setAddress(a.id)} />
                        <span><strong>{a.label}</strong>{a.line}</span>
                      </label>
                    ))}
                    <button type="button" className="anr-btn anr-btn--solid anr-btn--wide" onClick={() => setCheckoutStep("delivery")}>Continue</button>
                  </fieldset>
                ) : checkoutStep === "delivery" ? (
                  <fieldset className="anr-fieldset">
                    <legend>Delivery option</legend>
                    {DELIVERY.map((d) => (
                      <label key={d.id} className={`anr-option${delivery === d.id ? " is-on" : ""}`}>
                        <input type="radio" name="delivery" checked={delivery === d.id} onChange={() => setDelivery(d.id)} />
                        <span><strong>{d.label}</strong>{d.note} · {naira(d.fee)}</span>
                      </label>
                    ))}
                    <div className="anr-stepnav">
                      <button type="button" className="anr-btn" onClick={() => setCheckoutStep("address")}>Back</button>
                      <button type="button" className="anr-btn anr-btn--solid" onClick={() => setCheckoutStep("payment")}>Continue</button>
                    </div>
                  </fieldset>
                ) : (
                  <fieldset className="anr-fieldset">
                    <legend>Payment method</legend>
                    {PAYMENTS.map((m) => (
                      <label key={m.id} className={`anr-option${payment === m.id ? " is-on" : ""}`}>
                        <input type="radio" name="payment" checked={payment === m.id} onChange={() => setPayment(m.id)} />
                        <span><strong>{m.label}</strong>{m.note}</span>
                      </label>
                    ))}
                    <div className="anr-total"><span>Total</span><strong>{naira(subtotal + deliveryFee)}</strong></div>
                    <div className="anr-stepnav">
                      <button type="button" className="anr-btn" onClick={() => setCheckoutStep("delivery")}>Back</button>
                      <button type="button" className="anr-btn anr-btn--solid" onClick={placeOrder}>Place order</button>
                    </div>
                    <p className="anr-muted anr-fineprint">Demonstration only — no real payment is processed.</p>
                  </fieldset>
                )}
              </div>
            )}
          </section>
        </div>
      ) : null}

      {toast ? <div className="anr-toast" role="status">{toast}</div> : null}
    </div>
  );
}