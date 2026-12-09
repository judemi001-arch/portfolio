"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { buildCtaHref, findCategory } from "@/lib/showcase";
import "@/app/showcase-crypto.css";

type Asset = {
  sym: string;
  name: string;
  color: string;
  price: number; // naira
  change: number; // 24h %
  series: number[];
};

const naira = (n: number, frac = false) =>
  `₦${n.toLocaleString("en-NG", {
    minimumFractionDigits: frac ? 2 : 0,
    maximumFractionDigits: frac ? 2 : 0,
  })}`;

const series = (base: number, drift: number[], seed = 1) => {
  let v = base;
  return drift.map((d, i) => {
    v = Math.max(0.01, v * (1 + d + Math.sin((i + seed) * 1.7) * 0.008));
    return v;
  });
};

const ASSETS: Asset[] = [
  { sym: "BTC", name: "Bitcoin", color: "#f7931a", price: 98_450_000, change: 2.41, series: series(94, [0.012, -0.004, 0.02, 0.008, -0.01, 0.015, 0.004, -0.006, 0.018, 0.009, -0.003, 0.011]) },
  { sym: "ETH", name: "Ethereum", color: "#6e6bff", price: 4_870_000, change: 1.12, series: series(4.7, [0.01, 0.02, -0.012, 0.006, 0.018, -0.004, 0.009, 0.014, -0.008, 0.02, 0.005, 0.007]) },
  { sym: "SOL", name: "Solana", color: "#22d3ee", price: 226_400, change: -0.84, series: series(0.23, [-0.01, 0.015, 0.02, -0.018, 0.006, -0.012, 0.01, 0.004, -0.016, 0.008, 0.012, -0.005]) },
  { sym: "USDC", name: "USD Coin", color: "#2775ca", price: 1_542, change: 0.03, series: series(1540, [0.0002, -0.0001, 0.0003, 0, 0.0001, -0.0002, 0.0002, 0.0001, -0.0001, 0.0002, 0, 0.0001], 3) },
  { sym: "BNB", name: "BNB", color: "#f0b90b", price: 9_980_000, change: -1.62, series: series(10.1, [-0.008, 0.006, -0.014, 0.004, -0.006, 0.01, -0.012, 0.005, -0.009, 0.007, -0.015, 0.004]) },
  { sym: "DAI", name: "Dai", color: "#f5ac37", price: 1_544, change: -0.02, series: series(1544, [0, 0.0001, -0.0002, 0.0001, 0, -0.0001, 0.0002, -0.0001, 0.0001, 0, -0.0002, 0.0001], 5) },
];

const HOLDINGS: { sym: string; qty: number; avgCost: number }[] = [
  { sym: "BTC", qty: 0.0142, avgCost: 84_200_000 },
  { sym: "ETH", qty: 0.65, avgCost: 4_120_000 },
  { sym: "SOL", qty: 12.4, avgCost: 198_000 },
  { sym: "USDC", qty: 850, avgCost: 1_530 },
];

const START_BALANCE = 1_250_000;
const FEE_RATE = 0.005;

type Tx = {
  id: number;
  sym: string;
  side: "buy" | "sell";
  ngn: number;
  qty: number;
  fee: number;
  when: string;
};

const seedTx: Tx[] = [
  { id: 3, sym: "BTC", side: "buy", ngn: 400_000, qty: 0.00041, fee: 2_000, when: "Tue, 14:22" },
  { id: 2, sym: "ETH", side: "buy", ngn: 250_000, qty: 0.051, fee: 1_250, when: "Mon, 09:10" },
  { id: 1, sym: "SOL", side: "sell", ngn: 180_000, qty: 0.8, fee: 900, when: "Fri, 17:48" },
];

const NOTIFS = [
  { t: "Price alert", b: "BTC crossed ₦98M — your alert fired." },
  { t: "Weekly report", b: "Your portfolio gained 2.1% this week." },
  { t: "Learn & earn", b: "New course: stablecoins 101 is live." },
];

function Sparkline({ data, color, w = 88, h = 30 }: { data: number[]; color: string; w?: number; h?: number }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / (max - min || 1)) * (h - 4) - 2}`)
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mc-spark" aria-hidden="true">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AreaChart({ data, color }: { data: number[]; color: string }) {
  const w = 560;
  const h = 200;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const xy = data.map((v, i) => [
    (i / (data.length - 1)) * w,
    h - ((v - min) / (max - min || 1)) * (h - 24) - 12,
  ]);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const gid = `mc-area-${color.replace("#", "")}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mc-area" role="img" aria-label="Mock 30-day price history">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.35" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[40, 90, 140].map((y) => (
        <line key={y} x1="0" y1={y} x2={w} y2={y} stroke="#1d2338" strokeWidth="1" />
      ))}
      <path d={`${line} L${w} ${h} L0 ${h} Z`} fill={`url(#${gid})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={xy[xy.length - 1][0]} cy={xy[xy.length - 1][1]} r="4" fill={color} />
    </svg>
  );
}

function Donut({ slices }: { slices: { label: string; value: number; color: string }[] }) {
  const total = slices.reduce((a, s) => a + s.value, 0) || 1;
  const r = 52;
  const c = 2 * Math.PI * r;
  const offsets = slices.reduce<number[]>((acc, s) => {
    const prev = acc.length ? acc[acc.length - 1] + s.value / total : 0;
    return [...acc, prev];
  }, []);
  return (
    <svg viewBox="0 0 140 140" className="mc-donut" role="img" aria-label="Portfolio allocation">
      <circle cx="70" cy="70" r={r} fill="none" stroke="#161b2e" strokeWidth="16" />
      {slices.map((s, i) => {
        const frac = s.value / total;
        const dash = `${frac * c} ${c}`;
        const off = -offsets[i] * c;
        return (
          <circle
            key={s.label}
            cx="70" cy="70" r={r}
            fill="none"
            stroke={s.color}
            strokeWidth="16"
            strokeDasharray={dash}
            strokeDashoffset={off}
            transform="rotate(-90 70 70)"
          />
        );
      })}
      <text x="70" y="66" textAnchor="middle" fill="#e8ecf6" fontSize="13" fontWeight="700">
        {slices.length}
      </text>
      <text x="70" y="82" textAnchor="middle" fill="#8b93ad" fontSize="9">assets</text>
    </svg>
  );
}

function CoinIcon({ color, sym }: { color: string; sym: string }) {
  return (
    <svg viewBox="0 0 40 40" className="mc-coin" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill={color} opacity="0.16" />
      <circle cx="20" cy="20" r="13" fill="none" stroke={color} strokeWidth="2.5" />
      <text x="20" y="24" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={color} fontFamily="monospace">
        {sym.slice(0, 3)}
      </text>
    </svg>
  );
}

type Trade = { asset: Asset; side: "buy" | "sell" } | null;
type View = "market" | "asset" | "portfolio" | "watchlist" | "activity" | "account";

export function CryptoSample() {
  const [mode, setMode] = useState<"site" | "app">("site");
  const [view, setView] = useState<View>("market");
  const [assetSym, setAssetSym] = useState("BTC");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"name" | "price" | "change">("change");
  const [watch, setWatch] = useState<Record<string, boolean>>({ BTC: true });
  const [balance, setBalance] = useState(START_BALANCE);
  const [holdings, setHoldings] = useState(HOLDINGS);
  const [txs, setTxs] = useState<Tx[]>(seedTx);
  const [trade, setTrade] = useState<Trade>(null);
  const [tradeAmt, setTradeAmt] = useState("");
  const [tradeErr, setTradeErr] = useState("");
  const [onboard, setOnboard] = useState(0);
  const [showOnboard, setShowOnboard] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const tradeBtnRef = useRef<HTMLButtonElement>(null);

  const asset = ASSETS.find((a) => a.sym === assetSym)!;

  useEffect(() => {
    if (!trade) return;
    tradeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setTrade(null);
        setTradeErr("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [trade]);

  const openTrade = (a: Asset, side: "buy" | "sell") => {
    setTrade({ asset: a, side });
    setTradeAmt("");
    setTradeErr("");
  };

  const submitTrade = () => {
    if (!trade) return;
    const amt = Number(tradeAmt.replace(/[,\s]/g, ""));
    if (!tradeAmt.trim() || Number.isNaN(amt) || amt <= 0) {
      setTradeErr("Enter a valid amount in naira.");
      return;
    }
    if (trade.side === "buy" && amt > balance) {
      setTradeErr(`Amount exceeds your demo balance of ${naira(balance)}.`);
      return;
    }
    if (trade.side === "sell") {
      const h = holdings.find((x) => x.sym === trade.asset.sym);
      const value = (h?.qty ?? 0) * trade.asset.price;
      if (amt > value + 0.01) {
        setTradeErr(`You hold ${naira(value, true)} of ${trade.asset.sym}.`);
        return;
      }
    }
    const fee = amt * FEE_RATE;
    const qty = amt / trade.asset.price;
    setBalance((b) => (trade.side === "buy" ? b - amt : b + amt - fee));
    setHoldings((hs) => {
      const existing = hs.find((x) => x.sym === trade.asset.sym);
      if (trade.side === "buy") {
        if (existing) {
          return hs.map((x) =>
            x.sym === trade.asset.sym
              ? { ...x, qty: x.qty + qty, avgCost: (x.avgCost * x.qty + amt) / (x.qty + qty) }
              : x
          );
        }
        return [...hs, { sym: trade.asset.sym, qty, avgCost: trade.asset.price }];
      }
      return hs
        .map((x) => (x.sym === trade.asset.sym ? { ...x, qty: x.qty - qty } : x))
        .filter((x) => x.qty > 1e-9);
    });
    setTxs((t) => [
      {
        id: Math.max(0, ...t.map((x) => x.id)) + 1,
        sym: trade.asset.sym,
        side: trade.side,
        ngn: amt,
        qty,
        fee,
        when: "Just now (demo)",
      },
      ...t,
    ]);
    setTrade(null);
    setView("activity");
  };

  const holdingsValue = useMemo(
    () => holdings.reduce((sum, h) => {
      const a = ASSETS.find((x) => x.sym === h.sym);
      return sum + (a ? h.qty * a.price : 0);
    }, 0),
    [holdings]
  );
  const totalValue = holdingsValue + balance;

  const shown = useMemo(() => {
    let list = ASSETS.filter(
      (a) =>
        a.name.toLowerCase().includes(query.toLowerCase()) ||
        a.sym.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === "price") list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === "change") list = [...list].sort((a, b) => b.change - a.change);
    else list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [query, sort]);

  const watched = ASSETS.filter((a) => watch[a.sym]);

  const openApp = () => {
    setMode("app");
    setShowOnboard(true);
    setOnboard(0);
  };

  const feePreview = Number(tradeAmt.replace(/[,\s]/g, "")) || 0;

  if (mode === "site") {
    return (
      <div className="mc mc--site">
        <header className="mc-nav">
          <span className="mc-logo">mara<span>coin</span></span>
          <nav className="mc-nav__links" aria-label="Maracoin">
            <a href="#mc-why">Why Maracoin</a>
            <a href="#mc-learn">Learn</a>
            <a href="#mc-security">Security</a>
            <a href="#mc-fees">Fees</a>
          </nav>
          <div className="mc-nav__actions">
            <button type="button" className="mc-btn mc-btn--ghost mc-btn--sm" onClick={openApp}>Sign in (demo)</button>
            <button type="button" className="mc-btn mc-btn--sm" onClick={openApp}>Open demo</button>
          </div>
          <button
            type="button"
            className="mc-burger"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >☰</button>
        </header>
        {menuOpen ? (
          <nav className="mc-nav__mobile" aria-label="Mobile">
            {[
              ["Why Maracoin", "#mc-why"],
              ["Learn", "#mc-learn"],
              ["Security", "#mc-security"],
              ["Fees", "#mc-fees"],
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <button type="button" className="mc-btn" onClick={openApp}>Open demo</button>
          </nav>
        ) : null}

        <section className="mc-hero">
          <span className="mc-badge">Demo data — no real money moves here</span>
          <p className="mc-kicker">Crypto investing for Nigeria</p>
          <h1>Own Bitcoin, Ethereum and more — <em>priced in naira.</em></h1>
          <p className="mc-lede">
            Maracoin makes digital assets feel local: naira balances, kobo-level
            clarity on fees, and a learning path that actually teaches.
          </p>
          <div className="mc-hero__row">
            <button type="button" className="mc-btn" onClick={openApp}>Open the demo app</button>
            <a className="mc-btn mc-btn--ghost" href="#mc-learn">Learn first</a>
          </div>
        </section>

        <section className="mc-stats" aria-label="Platform figures (fictional)">
          {[
            ["₦4.2B", "assets held (fictional)"],
            ["310k", "investors (fictional)"],
            ["0.5%", "flat trading fee"],
            ["24/7", "support in English & Yoruba"],
          ].map(([v, l]) => (
            <div key={l}>
              <strong>{v}</strong>
              <span>{l}</span>
            </div>
          ))}
        </section>

        <section className="mc-why" id="mc-why">
          <h2>Why people switch</h2>
          <div className="mc-cards">
            {[
              ["Naira first", "Fund with a bank transfer and see everything in ₦. No dollar conversions in your head."],
              ["Recurring buys", "Set a weekly amount and stack sats quietly in the background."],
              ["Learn & earn", "Short lessons with demo portfolios — practice before you risk a kobo."],
            ].map(([t, c]) => (
              <article key={t}>
                <h3>{t}</h3>
                <p>{c}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mc-markets-peek" id="mc-learn">
          <div className="mc-sec-head">
            <h2>Today&apos;s market</h2>
            <span className="mc-note">Mock prices · demo</span>
          </div>
          <div className="mc-peek__row">
            {ASSETS.slice(0, 4).map((a) => (
              <article key={a.sym} className="mc-peek">
                <CoinIcon color={a.color} sym={a.sym} />
                <div>
                  <h3>{a.name}</h3>
                  <span>{naira(a.price)}</span>
                </div>
                <div className="mc-peek__right">
                  <Sparkline data={a.series} color={a.change >= 0 ? "#2ec27e" : "#f43f5e"} />
                  <span className={a.change >= 0 ? "mc-up" : "mc-down"}>
                    {a.change >= 0 ? "+" : ""}{a.change}%
                  </span>
                </div>
              </article>
            ))}
          </div>
          <button type="button" className="mc-btn" onClick={openApp}>See all assets in the demo</button>
        </section>

        <section className="mc-security" id="mc-security">
          <div>
            <h2>Boring security is good security.</h2>
            <p>
              Assets sit in cold storage, withdrawals need a second factor, and
              every demo trade in this showcase is clearly marked as fictional.
            </p>
            <ul>
              <li>Cold-storage custody (fictional policy)</li>
              <li>Biometric + PIN withdrawals</li>
              <li>Transparent 0.5% fee, shown before you confirm</li>
            </ul>
          </div>
          <svg viewBox="0 0 160 160" className="mc-security__art" aria-hidden="true">
            <path d="M80 16 L136 40 V84 C136 118 112 140 80 148 C48 140 24 118 24 84 V40 Z" fill="#161b2e" stroke="#22d3ee" strokeWidth="3" />
            <path d="M58 82 L74 98 L106 62" fill="none" stroke="#22d3ee" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </section>

        <section className="mc-fees" id="mc-fees">
          <h2>One fee. No fine print.</h2>
          <div className="mc-fees__row">
            <article>
              <h3>Buy / sell</h3>
              <strong>0.5%</strong>
              <p>Shown before every confirmation, in the demo and in life.</p>
            </article>
            <article>
              <h3>Naira withdrawal</h3>
              <strong>₦100 flat</strong>
              <p>Bank transfer, usually instant during business hours.</p>
            </article>
            <article>
              <h3>Custody</h3>
              <strong>₦0</strong>
              <p>We don&apos;t charge for storage. Ever.</p>
            </article>
          </div>
        </section>

        <section className="mc-faq" aria-label="Frequently asked questions">
          <h2>Questions, answered</h2>
          {[
            ["Is this real money?", "No. Maracoin here is a frontend demonstration by Khalifa!! — every price, balance and trade is fictional."],
            ["Can I connect a wallet?", "Not in this demo. The showcase never touches wallets, exchanges or payment systems."],
            ["What would the real thing look like?", buildCtaHref(findCategory("crypto")!, "showcase") ? "Exactly this, wired to production rails. See the build link above." : ""],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>

        <footer className="mc-foot">
          <span>© Maracoin — demonstration platform by Khalifa!! · all data fictional</span>
          <a href={buildCtaHref(findCategory("crypto")!, "showcase")}>Build something like this ↗</a>
        </footer>
      </div>
    );
  }

  return (
    <div className="mc mc--app">
      {showOnboard ? (
        <div className="mc-overlay" role="dialog" aria-modal="true" aria-labelledby="mc-onb-title">
          <div className="mc-onboard" ref={modalRef}>
            <span className="mc-step">Step {onboard + 1} of 3</span>
            {onboard === 0 ? (
              <div>
                <h3 id="mc-onb-title">Welcome to the Maracoin demo</h3>
                <p>Everything you see — prices, balances, trades — is fictional demonstration data. Nothing connects to real markets.</p>
              </div>
            ) : null}
            {onboard === 1 ? (
              <div>
                <h3 id="mc-onb-title">Trade with fake money</h3>
                <p>Buy and sell assets with a simulated ₦1.25M balance. The 0.5% fee is previewed before every confirmation.</p>
              </div>
            ) : null}
            {onboard === 2 ? (
              <div>
                <h3 id="mc-onb-title">Watch your portfolio react</h3>
                <p>Holdings, allocation and activity update instantly so you can feel the product without risking a kobo.</p>
              </div>
            ) : null}
            <div className="mc-onboard__row">
              <button type="button" className="mc-btn mc-btn--ghost mc-btn--sm" onClick={() => { setShowOnboard(false); }}>Skip</button>
              {onboard < 2 ? (
                <button type="button" className="mc-btn mc-btn--sm" onClick={() => setOnboard((s) => s + 1)}>Next</button>
              ) : (
                <button type="button" className="mc-btn mc-btn--sm" onClick={() => setShowOnboard(false)}>Start exploring</button>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {trade ? (
        <div className="mc-overlay" role="dialog" aria-modal="true" aria-labelledby="mc-trade-title">
          <div className="mc-modal" ref={modalRef}>
            <div className="mc-modal__head">
              <h3 id="mc-trade-title">
                {trade.side === "buy" ? "Buy" : "Sell"} {trade.asset.sym}
              </h3>
              <button type="button" className="mc-modal__x" aria-label="Close" onClick={() => setTrade(null)}>×</button>
            </div>
            <label htmlFor="mc-trade-amt">Amount (₦)</label>
            <input
              id="mc-trade-amt"
              inputMode="decimal"
              placeholder="e.g. 50,000"
              value={tradeAmt}
              onChange={(e) => { setTradeAmt(e.target.value); setTradeErr(""); }}
              onKeyDown={(e) => { if (e.key === "Enter") submitTrade(); }}
            />
            <dl className="mc-modal__preview">
              <div><dt>Estimated {trade.side === "buy" ? "quantity" : "proceeds"}</dt><dd>{naira(feePreview, true)} worth</dd></div>
              <div><dt>Fee (0.5%)</dt><dd>{naira(feePreview * FEE_RATE, true)}</dd></div>
              {trade.side === "buy" ? (
                <div><dt>Balance after</dt><dd>{naira(balance - feePreview, true)}</dd></div>
              ) : null}
            </dl>
            {tradeErr ? <p className="mc-error" role="alert">{tradeErr}</p> : null}
            <div className="mc-modal__row">
              <button type="button" className="mc-btn mc-btn--ghost mc-btn--sm" onClick={() => setTrade(null)}>Cancel</button>
              <button type="button" ref={tradeBtnRef} className="mc-btn mc-btn--sm" onClick={submitTrade}>
                {trade.side === "buy" ? "Confirm buy (demo)" : "Confirm sell (demo)"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <aside className="mc-side" aria-label="App navigation">
        <span className="mc-logo">mara<span>coin</span></span>
        <nav>
          {([
            ["market", "Markets"],
            ["portfolio", "Portfolio"],
            ["watchlist", "Watchlist"],
            ["activity", "Activity"],
            ["account", "Account"],
          ] as [View, string][]).map(([v, label]) => (
            <button
              key={v}
              type="button"
              aria-current={view === v || (view === "asset" && v === "market") ? "page" : undefined}
              onClick={() => { setView(v); setMenuOpen(false); }}
            >
              {label}
            </button>
          ))}
        </nav>
        <a className="mc-side__cta" href={buildCtaHref(findCategory("crypto")!, "showcase")}>Build yours ↗</a>
      </aside>

      <div className="mc-main">
        <header className="mc-top">
          <button
            type="button"
            className="mc-burger"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >☰</button>
          <span className="mc-badge">Demo data</span>
          <div className="mc-top__right">
            <div className="mc-pop-wrap">
              <button type="button" className="mc-icon-btn" aria-label="Notifications" aria-expanded={notifOpen} onClick={() => setNotifOpen((v) => !v)}>
                🔔<span className="mc-dot" aria-hidden="true" />
              </button>
              {notifOpen ? (
                <div className="mc-pop" role="region" aria-label="Notifications">
                  {NOTIFS.map((n) => (
                    <article key={n.t}>
                      <strong>{n.t}</strong>
                      <p>{n.b}</p>
                    </article>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="mc-pop-wrap">
              <button type="button" className="mc-avatar" aria-label="Profile menu" aria-expanded={profileOpen} onClick={() => setProfileOpen((v) => !v)}>
                AD
              </button>
              {profileOpen ? (
                <div className="mc-pop mc-pop--right" role="region" aria-label="Profile">
                  <strong>Adaeze D. (demo)</strong>
                  <p>adaeze@example.com — fictional</p>
                  <button type="button" onClick={() => { setProfileOpen(false); setView("account"); }}>Account settings</button>
                  <button type="button" onClick={() => { setProfileOpen(false); setMode("site"); setMenuOpen(false); }}>Back to site</button>
                </div>
              ) : null}
            </div>
          </div>
        </header>
        {menuOpen ? (
          <nav className="mc-topnav" aria-label="App sections">
            {([
              ["market", "Markets"],
              ["portfolio", "Portfolio"],
              ["watchlist", "Watchlist"],
              ["activity", "Activity"],
              ["account", "Account"],
            ] as [View, string][]).map(([v, label]) => (
              <button key={v} type="button" aria-current={view === v ? "page" : undefined} onClick={() => { setView(v); setMenuOpen(false); }}>
                {label}
              </button>
            ))}
          </nav>
        ) : null}

        <main className="mc-content">
          {view === "market" ? (
            <section aria-labelledby="mc-market-h">
              <div className="mc-sec-head">
                <h2 id="mc-market-h">Markets</h2>
                <span className="mc-note">Mock prices, updated for the demo</span>
              </div>
              <div className="mc-controls">
                <input
                  className="mc-input"
                  placeholder="Search assets…"
                  aria-label="Search assets"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <label className="mc-sort">
                  Sort
                  <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
                    <option value="change">24h change</option>
                    <option value="price">Price</option>
                    <option value="name">Name</option>
                  </select>
                </label>
              </div>
              {shown.length === 0 ? (
                <p className="mc-empty">No assets match “{query}”. Try Bitcoin, SOL or USDC.</p>
              ) : (
                <ul className="mc-assetlist">
                  {shown.map((a) => (
                    <li key={a.sym} className="mc-assetrow">
                      <button type="button" className="mc-assetrow__main" onClick={() => { setAssetSym(a.sym); setView("asset"); }}>
                        <CoinIcon color={a.color} sym={a.sym} />
                        <span className="mc-assetrow__name">
                          <strong>{a.name}</strong>
                          <span>{a.sym}</span>
                        </span>
                        <Sparkline data={a.series} color={a.change >= 0 ? "#2ec27e" : "#f43f5e"} />
                        <span className="mc-assetrow__price">
                          <strong>{naira(a.price)}</strong>
                          <span className={a.change >= 0 ? "mc-up" : "mc-down"}>
                            {a.change >= 0 ? "+" : ""}{a.change}%
                          </span>
                        </span>
                      </button>
                      <div className="mc-assetrow__actions">
                        <button
                          type="button"
                          className="mc-icon-btn"
                          aria-pressed={!!watch[a.sym]}
                          aria-label={`${watch[a.sym] ? "Remove" : "Add"} ${a.sym} ${watch[a.sym] ? "from" : "to"} watchlist`}
                          onClick={() => setWatch((w) => ({ ...w, [a.sym]: !w[a.sym] }))}
                        >
                          {watch[a.sym] ? "★" : "☆"}
                        </button>
                        <button type="button" className="mc-btn mc-btn--sm" onClick={() => openTrade(a, "buy")}>Buy</button>
                        <button type="button" className="mc-btn mc-btn--ghost mc-btn--sm" onClick={() => openTrade(a, "sell")}>Sell</button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ) : null}

          {view === "asset" ? (
            <section aria-labelledby="mc-asset-h">
              <button type="button" className="mc-back" onClick={() => setView("market")}>← Markets</button>
              <div className="mc-asset-head">
                <CoinIcon color={asset.color} sym={asset.sym} />
                <div>
                  <h2 id="mc-asset-h">{asset.name} <span>{asset.sym}</span></h2>
                  <p>
                    <strong>{naira(asset.price)}</strong>{" "}
                    <span className={asset.change >= 0 ? "mc-up" : "mc-down"}>
                      {asset.change >= 0 ? "+" : ""}{asset.change}% (24h, mock)
                    </span>
                  </p>
                </div>
                <div className="mc-asset-head__actions">
                  <button type="button" className="mc-btn mc-btn--sm" onClick={() => openTrade(asset, "buy")}>Buy {asset.sym}</button>
                  <button type="button" className="mc-btn mc-btn--ghost mc-btn--sm" onClick={() => openTrade(asset, "sell")}>Sell</button>
                </div>
              </div>
              <AreaChart data={asset.series} color={asset.color} />
              <dl className="mc-stats-grid">
                <div><dt>24h high (mock)</dt><dd>{naira(asset.price * 1.03, true)}</dd></div>
                <div><dt>24h low (mock)</dt><dd>{naira(asset.price * 0.97, true)}</dd></div>
                <div><dt>Your holdings</dt><dd>{holdings.find((h) => h.sym === asset.sym)?.qty ?? 0} {asset.sym}</dd></div>
                <div><dt>Watchlist</dt><dd>
                  <button type="button" className="mc-link" aria-pressed={!!watch[asset.sym]} onClick={() => setWatch((w) => ({ ...w, [asset.sym]: !w[asset.sym] }))}>
                    {watch[asset.sym] ? "Watching ★" : "Watch ☆"}
                  </button>
                </dd></div>
              </dl>
            </section>
          ) : null}

          {view === "portfolio" ? (
            <section aria-labelledby="mc-pf-h">
              <div className="mc-sec-head">
                <h2 id="mc-pf-h">Portfolio</h2>
                <span className="mc-note">Fictional holdings</span>
              </div>
              <div className="mc-pf">
                <div className="mc-pf__total">
                  <span className="mc-note">Total value</span>
                  <strong>{naira(totalValue, true)}</strong>
                  <span className="mc-up">+₦310,440 today (mock)</span>
                  <span className="mc-note">Cash balance: {naira(balance, true)}</span>
                </div>
                <Donut
                  slices={holdings.map((h) => ({
                    label: h.sym,
                    value: h.qty * (ASSETS.find((a) => a.sym === h.sym)?.price ?? 0),
                    color: ASSETS.find((a) => a.sym === h.sym)?.color ?? "#6e6bff",
                  }))}
                />
              </div>
              {holdings.length === 0 ? (
                <p className="mc-empty">No holdings yet. Buy an asset in the Markets tab to fill your portfolio.</p>
              ) : (
                <ul className="mc-assetlist">
                  {holdings.map((h) => {
                    const a = ASSETS.find((x) => x.sym === h.sym)!;
                    const value = h.qty * a.price;
                    const pl = (a.price - h.avgCost) * h.qty;
                    return (
                      <li key={h.sym} className="mc-assetrow">
                        <button type="button" className="mc-assetrow__main" onClick={() => { setAssetSym(h.sym); setView("asset"); }}>
                          <CoinIcon color={a.color} sym={a.sym} />
                          <span className="mc-assetrow__name"><strong>{h.qty} {h.sym}</strong><span>avg {naira(h.avgCost)}</span></span>
                          <Sparkline data={a.series} color={pl >= 0 ? "#2ec27e" : "#f43f5e"} />
                          <span className="mc-assetrow__price">
                            <strong>{naira(value)}</strong>
                            <span className={pl >= 0 ? "mc-up" : "mc-down"}>{pl >= 0 ? "+" : ""}{naira(pl)}</span>
                          </span>
                        </button>
                        <div className="mc-assetrow__actions">
                          <button type="button" className="mc-btn mc-btn--sm" onClick={() => openTrade(a, "buy")}>Buy</button>
                          <button type="button" className="mc-btn mc-btn--ghost mc-btn--sm" onClick={() => openTrade(a, "sell")}>Sell</button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          ) : null}

          {view === "watchlist" ? (
            <section aria-labelledby="mc-wl-h">
              <div className="mc-sec-head">
                <h2 id="mc-wl-h">Watchlist</h2>
                <span className="mc-note">{watched.length} asset{watched.length === 1 ? "" : "s"}</span>
              </div>
              {watched.length === 0 ? (
                <p className="mc-empty">Nothing watched yet. Tap ☆ next to any asset in Markets to add it here.</p>
              ) : (
                <ul className="mc-assetlist">
                  {watched.map((a) => (
                    <li key={a.sym} className="mc-assetrow">
                      <button type="button" className="mc-assetrow__main" onClick={() => { setAssetSym(a.sym); setView("asset"); }}>
                        <CoinIcon color={a.color} sym={a.sym} />
                        <span className="mc-assetrow__name"><strong>{a.name}</strong><span>{a.sym}</span></span>
                        <Sparkline data={a.series} color={a.change >= 0 ? "#2ec27e" : "#f43f5e"} />
                        <span className="mc-assetrow__price">
                          <strong>{naira(a.price)}</strong>
                          <span className={a.change >= 0 ? "mc-up" : "mc-down"}>{a.change >= 0 ? "+" : ""}{a.change}%</span>
                        </span>
                      </button>
                      <div className="mc-assetrow__actions">
                        <button type="button" className="mc-icon-btn" aria-label={`Remove ${a.sym} from watchlist`} onClick={() => setWatch((w) => ({ ...w, [a.sym]: false }))}>★</button>
                        <button type="button" className="mc-btn mc-btn--sm" onClick={() => openTrade(a, "buy")}>Buy</button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ) : null}

          {view === "activity" ? (
            <section aria-labelledby="mc-act-h">
              <div className="mc-sec-head">
                <h2 id="mc-act-h">Activity</h2>
                <span className="mc-note">Simulated transactions</span>
              </div>
              <ul className="mc-txlist">
                {txs.map((t) => (
                  <li key={t.id}>
                    <span className={`mc-tx__side ${t.side}`}>{t.side === "buy" ? "Buy" : "Sell"}</span>
                    <span className="mc-tx__sym">{t.sym}</span>
                    <span className="mc-tx__qty">{t.qty.toFixed(t.qty < 1 ? 5 : 2)} {t.sym}</span>
                    <span className="mc-tx__amt">{naira(t.ngn, true)}</span>
                    <span className="mc-tx__when">{t.when}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {view === "account" ? (
            <section aria-labelledby="mc-acc-h">
              <div className="mc-sec-head">
                <h2 id="mc-acc-h">Account</h2>
                <span className="mc-note">Demo profile</span>
              </div>
              <div className="mc-acc">
                <article className="mc-acc__card">
                  <span className="mc-note">Cash balance</span>
                  <strong>{naira(balance, true)}</strong>
                  <p>Demo funds — top-ups are simulated.</p>
                  <button type="button" className="mc-btn mc-btn--sm" onClick={() => openTrade(ASSETS.find((a) => a.sym === "USDC")!, "buy")}>Simulate top-up</button>
                </article>
                <article className="mc-acc__card">
                  <span className="mc-note">Verification (KYC)</span>
                  <strong className="mc-up">Verified (demo)</strong>
                  <p>Level 2 — ₦10M monthly limit in this fictional tier.</p>
                </article>
                <article className="mc-acc__card">
                  <span className="mc-note">Profile</span>
                  <strong>Adaeze D.</strong>
                  <p>adaeze@example.com · joined March (fictional)</p>
                </article>
              </div>
            </section>
          ) : null}
        </main>

        <footer className="mc-foot">
          <span>© Maracoin demonstration — every figure fictional · by Khalifa!!</span>
          <a href={buildCtaHref(findCategory("crypto")!, "showcase")}>Build something like this ↗</a>
        </footer>
      </div>
    </div>
  );
}