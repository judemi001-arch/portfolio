"use client";

const assets = [
  { sym: "BTC", name: "Bitcoin", price: "$67,420", change: "+2.4%", up: true, color: "#f7931a" },
  { sym: "ETH", name: "Ethereum", price: "$3,210", change: "+1.1%", up: true, color: "#6e6bff" },
  { sym: "SOL", name: "Solana", price: "$148", change: "-0.8%", up: false, color: "#22d3ee" },
  { sym: "NGN", name: "Naira basket", price: "₦1,580/$", change: "+0.3%", up: true, color: "#2ec27e" },
];

function Chart() {
  return (
    <svg viewBox="0 0 320 120" className="cy-chart" role="img" aria-label="Portfolio value, last 30 days">
      <defs>
        <linearGradient id="cy-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.5" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[20, 50, 80].map((y) => (
        <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="#1d2233" strokeWidth="1" />
      ))}
      <path d="M0 96 L40 88 L80 92 L120 70 L160 76 L200 52 L240 58 L280 34 L320 28 L320 120 L0 120 Z" fill="url(#cy-fill)" />
      <path d="M0 96 L40 88 L80 92 L120 70 L160 76 L200 52 L240 58 L280 34 L320 28" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="320" cy="28" r="4" fill="#22d3ee" />
    </svg>
  );
}

function CoinIcon({ color, sym }: { color: string; sym: string }) {
  return (
    <svg viewBox="0 0 40 40" className="cy-coin" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill={color} opacity="0.16" />
      <circle cx="20" cy="20" r="13" fill="none" stroke={color} strokeWidth="2.5" />
      <text x="20" y="24" textAnchor="middle" fontSize="9" fontWeight="700" fill={color} fontFamily="monospace">
        {sym.slice(0, 3)}
      </text>
    </svg>
  );
}

export function CryptoSample() {
  return (
    <div className="cy">
      <header className="cy-head">
        <span className="cy-logo">Mara<span>Coin</span></span>
        <nav className="cy-nav" aria-label="Platform">
          <a href="#cy-market">Markets</a>
          <a href="#cy-learn">Learn</a>
          <a href="#cy-market">Wallet</a>
          <a className="cy-btn cy-btn--sm" href="#cy-market">Get started</a>
        </nav>
      </header>

      <section className="cy-hero">
        <p className="cy-kicker">Crypto, made simple</p>
        <h1>Your money, <em>moving</em> while you sleep.</h1>
        <p>Buy, hold and grow digital assets with the platform built for Nigeria.</p>
        <div className="cy-hero__row">
          <span className="cy-promo">Fund your wallet in naira — no card gymnastics.</span>
          <a className="cy-btn" href="#cy-market">Start investing</a>
        </div>
      </section>

      <section className="cy-market" id="cy-market">
        <div className="cy-sec-head">
          <h2>Markets</h2>
          <span className="cy-note">Live prices · demo data</span>
        </div>

        <div className="cy-market__grid">
          <div className="cy-portfolio">
            <p className="cy-note">Portfolio value</p>
            <p className="cy-value">$12,480.22</p>
            <p className="cy-change">+$310.44 today</p>
            <Chart />
          </div>
          <div className="cy-assets">
            {assets.map((a) => (
              <article className="cy-asset" key={a.sym}>
                <CoinIcon color={a.color} sym={a.sym} />
                <div className="cy-asset__name">
                  <h3>{a.name}</h3>
                  <span>{a.sym}</span>
                </div>
                <div className="cy-asset__price">
                  <strong>{a.price}</strong>
                  <span className={a.up ? "cy-up" : "cy-down"}>{a.change}</span>
                </div>
                <button type="button" className="cy-trade">Trade</button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cy-steps" id="cy-learn">
        <h2>Start in three steps</h2>
        <div className="cy-steps__row">
          {[
            { n: "1", t: "Create your wallet", c: "Two minutes, no paperwork." },
            { n: "2", t: "Fund in naira", c: "Bank transfer, instant." },
            { n: "3", t: "Buy & hold", c: "Bitcoin, Ethereum and more." },
          ].map((s) => (
            <article key={s.n}>
              <span className="cy-step-n">{s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.c}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cy-trust" aria-label="Trust signals">
        <div>
          <h2>Custody you can sleep on.</h2>
          <p>Assets held in cold storage, withdrawals protected by biometrics, and support that answers in minutes — not days.</p>
        </div>
        <ul>
          <li>Cold-storage custody</li>
          <li>Naira on/off ramps</li>
          <li>Transparent fees</li>
        </ul>
      </section>

      <footer className="cy-foot">
        <span>© Maracoin — demonstration platform by Khalifa!!</span>
        <span>Status · Fees · Help</span>
      </footer>
    </div>
  );
}