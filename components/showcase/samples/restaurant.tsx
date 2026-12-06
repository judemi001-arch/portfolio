"use client";

const menu = [
  { name: "Charred suya skirt, yaji spice", note: "Red onion, dodo on the side", price: "₦3,500" },
  { name: "Ofada rice & ayamase", note: "Locally milled peppers, bleek", price: "₦5,200" },
  { name: "Party jollof & grilled tilapia", note: "Obiwobe pepper sauce", price: "₦6,800" },
  { name: "Peppered snail skewers", note: "Scent leaf, palm oil", price: "₦4,000" },
  { name: "Puff-puff & zobo flight", note: "Three zobo infusions", price: "₦2,500" },
];

const offers = [
  { title: "Sunday owambe", copy: "Two plates, one pot of jollof — ₦12,000 per person." },
  { title: "Chef's table", copy: "Six plates from the grill, Thursdays, eight seats." },
];

export function RestaurantSample() {
  return (
    <div className="sf">
      <header className="sf-head">
        <span className="sf-logo">Eko <em>&amp;</em> Grill</span>
        <nav className="sf-nav" aria-label="Restaurant">
          <a href="#sf-menu">Menu</a>
          <a href="#sf-about">Our story</a>
          <a className="sf-btn sf-btn--sm" href="#sf-book">Reserve</a>
        </nav>
      </header>

      <section className="sf-hero">
        <p className="sf-kicker">Wood fire · Small plates · Lekki, since 2019</p>
        <h1>Cooked over fire,<br /><em>served without haste.</em></h1>
        <p>A twelve-table courtyard in Lekki Phase 1. The menu moves with the market; the fire never goes out.</p>
        <a className="sf-btn" href="#sf-book">Reserve a table</a>
      </section>

      <section className="sf-gallery" aria-label="The room">
        <div className="sf-shot sf-shot--1" aria-hidden="true"><span>The grill</span></div>
        <div className="sf-shot sf-shot--2" aria-hidden="true"><span>Courtyard</span></div>
        <div className="sf-shot sf-shot--3" aria-hidden="true"><span>The pot</span></div>
      </section>

      <section className="sf-menu" id="sf-menu">
        <h2>Menu highlights</h2>
        <p className="sf-menu__note">Tonight&apos;s market plates — full menu at the table.</p>
        <ul>
          {menu.map((m) => (
            <li key={m.name}>
              <div>
                <strong>{m.name}</strong>
                <span>{m.note}</span>
              </div>
              <em>{m.price}</em>
            </li>
          ))}
        </ul>
      </section>

      <section className="sf-offers" aria-label="Special offers">
        {offers.map((o) => (
          <article key={o.title}>
            <h3>{o.title}</h3>
            <p>{o.copy}</p>
          </article>
        ))}
      </section>

      <section className="sf-about" id="sf-about">
        <div className="sf-about__art" aria-hidden="true" />
        <div>
          <h2>A courtyard with a memory.</h2>
          <p>
            We opened with one rule: nothing leaves the fire that we wouldn&apos;t
            serve at our own owambe. Six years on, the walls have soaked up more
            smoke than we have.
          </p>
        </div>
      </section>

      <section className="sf-book" id="sf-book">
        <h2>Join us</h2>
        <form className="sf-book__form" onSubmit={(e) => e.preventDefault()}>
          <input type="date" aria-label="Date" />
          <select aria-label="Party size" defaultValue="2 guests">
            <option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5+ guests</option>
          </select>
          <button type="submit">Check availability</button>
        </form>
        <p className="sf-book__info">
          14 Admiralty Way, Lekki Phase 1 · Tue–Sun, 16:00–late · +234 802 000 0118
        </p>
      </section>

      <footer className="sf-foot">
        <span>© Eko Grill — demonstration site by Khalifa!!</span>
        <span>Find us · Gift cards · Press</span>
      </footer>
    </div>
  );
}