"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { buildCtaHref, findCategory } from "@/lib/showcase";
import "@/app/showcase-realestate.css";

/* ---------------- data ---------------- */

type Scene = "duplex" | "terrace" | "flat" | "villa" | "estate";
type Purpose = "buy" | "rent";
type Interior = "living" | "bedroom" | "pool" | "kitchen";

type Listing = {
  id: string;
  title: string;
  area: string;
  city: string;
  purpose: Purpose;
  type: "Duplex" | "Terrace" | "Apartment" | "Detached";
  price: number; // ₦ per year for rent, outright for sale
  beds: number;
  baths: number;
  size: number; // sqm
  parking: number;
  amenities: string[];
  desc: string;
  agent: string;
  scene: Scene;
  added: number; // higher = newer
  featured?: boolean;
};

const LISTINGS: Listing[] = [
  { id: "ikoyi-terrace", title: "4-bed terrace with BQ, Ikoyi", area: "Ikoyi", city: "Lagos", purpose: "buy", type: "Terrace", price: 380_000_000, beds: 4, baths: 5, size: 410, parking: 4, amenities: ["Swimming pool", "Serviced estate", "Gas fitting", "Fitted kitchen"], desc: "A rare freehold terrace in the heart of old Ikoyi, set within a gated close of six houses. Double-height living room, private garden and a two-room boyspace, delivered fully serviced.", agent: "bimpe", scene: "terrace", added: 9, featured: true },
  { id: "lekki-duplex", title: "5-bed semi-detached duplex, Lekki Phase 1", area: "Lekki Phase 1", city: "Lagos", purpose: "rent", type: "Duplex", price: 9_500_000, beds: 5, baths: 6, size: 320, parking: 3, amenities: ["24/7 power", "Swimming pool", "CCTV", "Smart home"], desc: "Contemporary semi-detached duplex moments from the Admiralty strip. En-suite rooms, family lounge, and a rooftop terrace with skyline views. Landlord requires one year upfront.", agent: "zainab", scene: "duplex", added: 12 },
  { id: "vi-apartment", title: "3-bed serviced apartment, Victoria Island", area: "Ahmadu Bello Way", city: "Lagos", purpose: "rent", type: "Apartment", price: 12_000_000, beds: 3, baths: 4, size: 210, parking: 2, amenities: ["Gym", "Pool", "24/7 power", "Concierge"], desc: "High-floor apartment in a full-service tower on AB way. Floor-to-ceiling glazing, dedicated parking and access to the residents' gym, pool and lounge.", agent: "zainab", scene: "flat", added: 11, featured: true },
  { id: "banana-villa", title: "6-bed waterfront villa, Banana Island", area: "Banana Island", city: "Lagos", purpose: "buy", type: "Detached", price: 2_400_000_000, beds: 6, baths: 8, size: 780, parking: 6, amenities: ["Waterfront", "Private jetty", "Cinema", "Staff quarters"], desc: "Waterfront villa with a 30-metre jetty on Diamond Island. Immersive cinema, wine room, spa-grade bathrooms and a rooftop entertaining deck over the lagoon.", agent: "bimpe", scene: "villa", added: 7, featured: true },
  { id: "ikeja-gra", title: "4-bed detached house, Ikeja GRA", area: "Opebi Road axis", city: "Lagos", purpose: "buy", type: "Detached", price: 295_000_000, beds: 4, baths: 4, size: 350, parking: 3, amenities: ["BQ", "Serviced", "Borehole", "Garden"], desc: "Well-kept detached family home on a quiet Ikeja GRA close, five minutes from the airport road. Generous lawn, boys' quarters and full estate servicing.", agent: "bimpe", scene: "estate", added: 8 },
  { id: "ajah-flat", title: "2-bed flat, Ajah", area: "Off Badore Road", city: "Lagos", purpose: "rent", type: "Apartment", price: 3_200_000, beds: 2, baths: 2, size: 120, parking: 1, amenities: ["Water heater", "Parking", "Security"], desc: "Bright two-bedroom in a new build off Badore, close to the expressway. Tiled throughout, fitted wardrobes and reliable water storage.", agent: "zainab", scene: "flat", added: 10 },
  { id: "lekkki-terrace2", title: "3-bed terrace, Chevron Lemmon", area: "Chevron", city: "Lagos", purpose: "buy", type: "Terrace", price: 145_000_000, beds: 3, baths: 3, size: 220, parking: 2, amenities: ["Gated community", "Playground", "Serviced roads"], desc: "Family terrace within a serviced Chevron close. Open plan kitchen, family lounge and a rooftop lounge with views across the creek.", agent: "zainab", scene: "terrace", added: 6 },
  { id: "maitama-duplex", title: "5-bed duplex with BQ, Maitama", area: "Maitama", city: "Abuja", purpose: "buy", type: "Duplex", price: 520_000_000, beds: 5, baths: 6, size: 460, parking: 4, amenities: ["Serviced", "BQ", "Solar backup", "Home office"], desc: "Elegant duplex in diplomatic Maitama with a self-contained BQ, sunken lounge and landscaped courtyard. Fully serviced with solar backup.", agent: "kunle", scene: "duplex", added: 5, featured: true },
  { id: "asokoro-apt", title: "3-bed apartment, Asokoro", area: "Asokoro Extension", city: "Abuja", purpose: "rent", type: "Apartment", price: 8_800_000, beds: 3, baths: 3, size: 190, parking: 2, amenities: ["Pool", "Gym", "24/7 security"], desc: "Serviced three-bedroom with pool and gym access, a short drive from the three ministries. Quiet, green and strictly residential.", agent: "kunle", scene: "flat", added: 4 },
  { id: "gracefield-land", title: "640sqm dry land, Gracefield", area: "Gracefield", city: "Abuja", purpose: "buy", type: "Terrace", price: 48_000_000, beds: 0, baths: 0, size: 640, parking: 0, amenities: ["Gazette", "Dry land", "Corner plot"], desc: "Gazetted corner plot on a tarred road with immediate title. Ready to build; electricity poles on site.", agent: "kunle", scene: "estate", added: 3 },
  { id: "lekki-terrace3", title: "4-bed terrace, Festes Migra", area: "Festes Migra", city: "Lagos", purpose: "buy", type: "Terrace", price: 165_000_000, beds: 4, baths: 4, size: 260, parking: 2, amenities: ["Swimming pool", "Gym", "Gated"], desc: "Neat terrace in a well-run Festes community with pool, gym and children's play area. Tenanted potential above ₦8m.", agent: "zainab", scene: "terrace", added: 2 },
  { id: "ikonosi-duplex", title: "4-bed duplex, Ikorodu (Ibeshe axis)", area: "Ibeshe", city: "Lagos", purpose: "rent", type: "Duplex", price: 4_500_000, beds: 4, baths: 4, size: 240, parking: 2, amenities: ["BQ", "Water treatment", "Security post"], desc: "Affordable serviced duplex along the Ibeshe axis, ten minutes from the Lekki bridge. BQ included; good for young families.", agent: "zainab", scene: "duplex", added: 1 },
];

type Agent = { id: string; name: string; title: string; area: string; phone: string; years: number; bio: string };

const AGENTS: Agent[] = [
  { id: "bimpe", name: "Bimpe Alabi", title: "Luxury sales & rentals", area: "Ikoyi · Victoria Island", phone: "0801 234 5678", years: 12, bio: "Twelve years closing prime Island homes. Bimpe handles every Ikoyi and Banana Island mandate personally, from valuation to handover." },
  { id: "kunle", name: "Kunle Ojo", title: "Land & development", area: "Maitama · Asokoro", phone: "0802 345 6789", years: 9, bio: "Abuja specialist in gazetted land and development deals. Kunle verifies every title before it reaches this page." },
  { id: "zainab", name: "Zainab Yusuf", title: "Mainland & Lekki corridors", area: "Lekki · Ajah · Ikeja", phone: "0803 456 7890", years: 7, bio: "The Lekki–Ajah corridor is home turf. Zainab knows every serviced close from Chevron to Badore — and prices them honestly." },
];

const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;
const priceLabel = (l: Listing) =>
  l.purpose === "rent" ? `${naira(l.price)}/yr` : naira(l.price);

const agentOf = (id: string) => AGENTS.find((a) => a.id === id)!;

/* ---------------- artwork ---------------- */

function SceneArt({
  scene,
  tint,
  interior,
  className,
}: {
  scene: Scene;
  tint: string;
  interior?: Interior;
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const sky = `hr-sky-${uid}`;
  const glass = `hr-glass-${uid}`;
  const water = `hr-water-${uid}`;

  if (interior) {
    return (
      <svg viewBox="0 0 240 160" className={className} role="img" aria-hidden="true">
        <defs>
          <linearGradient id={`${sky}-w`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fdf8ee" />
            <stop offset="1" stopColor="#f1e8d6" />
          </linearGradient>
          <linearGradient id={`${glass}-w`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ec" />
            <stop offset="1" stopColor="#eaf4f8" />
          </linearGradient>
        </defs>
        <rect width="240" height="160" fill={`url(#${sky}-w)`} />
        <rect y="118" width="240" height="42" fill="#d9c9a8" />
        <rect y="118" width="240" height="4" fill="#c8b48d" />
        {interior === "living" ? (
          <g>
            <rect x="150" y="18" width="70" height="86" rx="3" fill={`url(#${glass}-w)`} stroke="#c8b48d" strokeWidth="2" />
            <path d="M185 18 v86 M150 60 h70" stroke="#c8b48d" strokeWidth="2" />
            <rect x="20" y="78" width="96" height="34" rx="8" fill={tint} />
            <rect x="26" y="64" width="40" height="22" rx="7" fill={tint} opacity="0.85" />
            <rect x="70" y="64" width="40" height="22" rx="7" fill={tint} opacity="0.85" />
            <rect x="60" y="112" width="60" height="8" rx="4" fill="#8a6a44" />
            <ellipse cx="90" cy="132" rx="52" ry="9" fill="#e6d8bd" />
            <path d="M138 66 v46 M132 66 h12" stroke="#5f7052" strokeWidth="3" strokeLinecap="round" />
            <circle cx="138" cy="52" r="10" fill="#7fae7a" />
          </g>
        ) : null}
        {interior === "bedroom" ? (
          <g>
            <rect x="150" y="18" width="70" height="86" rx="3" fill={`url(#${glass}-w)`} stroke="#c8b48d" strokeWidth="2" />
            <rect x="24" y="72" width="110" height="44" rx="6" fill="#fff" stroke="#d9c9a8" strokeWidth="2" />
            <rect x="24" y="60" width="110" height="16" rx="4" fill={tint} />
            <rect x="34" y="82" width="40" height="12" rx="4" fill="#efe6d2" />
            <rect x="84" y="82" width="40" height="12" rx="4" fill="#efe6d2" />
            <rect x="14" y="96" width="10" height="30" fill="#8a6a44" />
            <path d="M138 96 v22 M134 92 h8" stroke="#c8a24b" strokeWidth="3" strokeLinecap="round" />
            <circle cx="138" cy="84" r="7" fill="#f5d58a" />
          </g>
        ) : null}
        {interior === "pool" ? (
          <g>
            <rect x="150" y="18" width="70" height="86" rx="3" fill={`url(#${glass}-w)`} stroke="#c8b48d" strokeWidth="2" />
            <ellipse cx="86" cy="128" rx="66" ry="20" fill={`url(#${water}-w)`} />
            <defs>
              <linearGradient id={`${water}-w`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#7cc4d8" />
                <stop offset="1" stopColor="#3f97b5" />
              </linearGradient>
            </defs>
            <path d="M40 126 q14 6 28 0 M96 132 q14 6 28 0" stroke="#eaf7fb" strokeWidth="2" fill="none" opacity="0.8" />
            <rect x="176" y="112" width="34" height="7" rx="3" fill="#8a6a44" />
            <path d="M176 112 l6 -12 h22 l6 12" fill="#f0e4cc" stroke="#c8b48d" strokeWidth="1.5" />
            <circle cx="30" cy="52" r="14" fill="#f5d58a" opacity="0.9" />
          </g>
        ) : null}
        {interior === "kitchen" ? (
          <g>
            <rect x="20" y="40" width="120" height="76" rx="3" fill="#fff" stroke="#d9c9a8" strokeWidth="2" />
            <path d="M20 66 h120 M60 40 v76 M100 40 v76" stroke="#d9c9a8" strokeWidth="2" />
            <rect x="150" y="86" width="70" height="30" rx="4" fill={tint} />
            <rect x="158" y="94" width="22" height="14" rx="2" fill="#fdf8ee" opacity="0.6" />
            <circle cx="196" cy="100" r="6" fill="#fdf8ee" opacity="0.6" />
            <rect x="20" y="116" width="120" height="6" fill="#c8b48d" />
            <circle cx="185" cy="46" r="12" fill="#f5d58a" opacity="0.9" />
          </g>
        ) : null}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 160" className={className} role="img" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dff0f5" />
          <stop offset="0.7" stopColor="#f7efdc" />
        </linearGradient>
        <linearGradient id={glass} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bcd8e6" />
          <stop offset="1" stopColor="#dcecf2" />
        </linearGradient>
        <linearGradient id={water} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7cc4d8" />
          <stop offset="1" stopColor="#3f97b5" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${sky})`} />
      <circle cx="206" cy="26" r="15" fill="#f5d58a" />
      <path d="M0 118 Q60 106 120 114 T240 110 V160 H0 Z" fill="#bcd6a8" />
      <path d="M0 128 Q80 120 160 126 T240 124 V160 H0 Z" fill="#a4c78d" />

      {scene === "terrace" ? (
        <g>
          {[28, 100, 172].map((x) => (
            <g key={x}>
              <rect x={x} y="58" width="56" height="62" fill="#fffdf6" stroke="#cbbfa6" strokeWidth="2" />
              <path d={`M${x - 5} 58 L${x + 28} 34 L${x + 61} 58 Z`} fill={tint} />
              <rect x={x + 8} y="70" width="14" height="14" fill={`url(#${glass})`} />
              <rect x={x + 34} y="70" width="14" height="14" fill={`url(#${glass})`} />
              <rect x={x + 20} y="98" width="16" height="22" fill="#8a6a44" />
            </g>
          ))}
          <circle cx="14" cy="112" r="10" fill="#6d9a63" />
          <rect x="12" y="118" width="4" height="14" fill="#7a5c3a" />
          <circle cx="228" cy="110" r="11" fill="#6d9a63" />
          <rect x="226" y="117" width="4" height="15" fill="#7a5c3a" />
        </g>
      ) : null}

      {scene === "duplex" ? (
        <g>
          <rect x="52" y="40" width="120" height="80" fill="#fffdf6" stroke="#cbbfa6" strokeWidth="2" />
          <rect x="52" y="40" width="120" height="12" fill={tint} />
          <rect x="66" y="62" width="22" height="18" fill={`url(#${glass})`} stroke="#cbbfa6" strokeWidth="1.5" />
          <rect x="100" y="62" width="22" height="18" fill={`url(#${glass})`} stroke="#cbbfa6" strokeWidth="1.5" />
          <rect x="134" y="62" width="22" height="18" fill={`url(#${glass})`} stroke="#cbbfa6" strokeWidth="1.5" />
          <rect x="66" y="90" width="22" height="16" fill={`url(#${glass})`} stroke="#cbbfa6" strokeWidth="1.5" />
          <rect x="128" y="90" width="30" height="30" fill="#8a6a44" />
          <path d="M52 40 h120" stroke="#5c4326" strokeWidth="1" />
          <rect x="182" y="70" width="30" height="50" fill="#f7f3ea" stroke="#cbbfa6" strokeWidth="2" />
          <rect x="190" y="82" width="14" height="12" fill={`url(#${glass})`} />
          <circle cx="26" cy="106" r="12" fill="#6d9a63" />
          <rect x="24" y="114" width="4" height="16" fill="#7a5c3a" />
        </g>
      ) : null}

      {scene === "flat" ? (
        <g>
          <rect x="76" y="22" width="88" height="98" fill="#fffdf6" stroke="#cbbfa6" strokeWidth="2" />
          <rect x="76" y="22" width="88" height="8" fill={tint} />
          {[36, 54, 72, 90].map((y) => (
            <g key={y}>
              <rect x="88" y={y} width="16" height="12" fill={`url(#${glass})`} />
              <rect x="112" y={y} width="16" height="12" fill={`url(#${glass})`} />
              <rect x="136" y={y} width="16" height="12" fill={`url(#${glass})`} />
            </g>
          ))}
          <rect x="108" y="106" width="24" height="14" fill="#8a6a44" />
          <rect x="70" y="118" width="100" height="5" fill="#d9c9a8" />
          <circle cx="196" cy="104" r="14" fill="#6d9a63" />
          <rect x="194" y="112" width="4" height="18" fill="#7a5c3a" />
          <circle cx="44" cy="112" r="10" fill="#7fae7a" />
          <rect x="42" y="119" width="4" height="12" fill="#7a5c3a" />
        </g>
      ) : null}

      {scene === "villa" ? (
        <g>
          <rect x="40" y="52" width="150" height="68" rx="3" fill="#fffdf6" stroke="#cbbfa6" strokeWidth="2" />
          <rect x="40" y="52" width="150" height="10" fill={tint} />
          <path d="M60 66 h110 v20 h-110 z" fill={`url(#${glass})`} stroke="#cbbfa6" strokeWidth="1.5" />
          <path d="M86 66 v20 M114 66 v20 M142 66 v20" stroke="#cbbfa6" strokeWidth="1.5" />
          <rect x="96" y="94" width="34" height="26" fill="#8a6a44" />
          <ellipse cx="120" cy="140" rx="96" ry="16" fill={`url(#${water})`} />
          <path d="M50 138 q16 6 32 0 M130 142 q16 6 32 0" stroke="#eaf7fb" strokeWidth="2" fill="none" opacity="0.85" />
          <circle cx="212" cy="104" r="12" fill="#6d9a63" />
          <rect x="210" y="112" width="4" height="16" fill="#7a5c3a" />
        </g>
      ) : null}

      {scene === "estate" ? (
        <g>
          <rect x="66" y="58" width="108" height="62" fill="#fffdf6" stroke="#cbbfa6" strokeWidth="2" />
          <path d="M60 58 L120 28 L180 58 Z" fill={tint} />
          <rect x="82" y="72" width="18" height="15" fill={`url(#${glass})`} stroke="#cbbfa6" strokeWidth="1.5" />
          <rect x="140" y="72" width="18" height="15" fill={`url(#${glass})`} stroke="#cbbfa6" strokeWidth="1.5" />
          <rect x="106" y="92" width="28" height="28" fill="#8a6a44" />
          <path d="M10 126 h220" stroke="#e9dfc8" strokeWidth="8" />
          <circle cx="34" cy="102" r="13" fill="#6d9a63" />
          <rect x="32" y="110" width="4" height="18" fill="#7a5c3a" />
          <circle cx="206" cy="98" r="15" fill="#6d9a63" />
          <rect x="204" y="108" width="4" height="20" fill="#7a5c3a" />
          <path d="M196 132 q10 -10 20 0" stroke="#5f7052" strokeWidth="2.5" fill="none" />
        </g>
      ) : null}
    </svg>
  );
}

function Avatar({ name, tone }: { name: string; tone: string }) {
  return (
    <span className="hr-avatar" style={{ background: tone }} aria-hidden="true">
      {name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
    </span>
  );
}

/* ---------------- overlays ---------------- */

function useDialog(open: boolean, onClose: () => void) {
  const panel = useRef<HTMLDivElement>(null);
  const restore = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!open) return;
    restore.current = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("button, input, select, a[href]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const items = Array.from(
        panel.current.querySelectorAll<HTMLElement>("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")
      ).filter((el) => !el.hasAttribute("disabled"));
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
      document.body.style.overflow = prev;
      restore.current?.focus();
    };
  }, [open, onClose]);
  return panel;
}

/* ---------------- main component ---------------- */

type View = "browse" | "agents" | "account";
type Modal = null | "viewing" | "valuation" | "enquiry";
type Booking = { ref: string; listing: string; date: string; slot: string; name: string; phone: string };

const TYPES = ["Any", "Duplex", "Terrace", "Apartment", "Detached"] as const;
const PRICE_BUCKETS: Record<Purpose, { label: string; min: number; max: number }[]> = {
  buy: [
    { label: "Any price", min: 0, max: Infinity },
    { label: "Under ₦100m", min: 0, max: 100_000_000 },
    { label: "₦100m – ₦300m", min: 100_000_000, max: 300_000_000 },
    { label: "₦300m – ₦600m", min: 300_000_000, max: 600_000_000 },
    { label: "Above ₦600m", min: 600_000_000, max: Infinity },
  ],
  rent: [
    { label: "Any price", min: 0, max: Infinity },
    { label: "Under ₦4m/yr", min: 0, max: 4_000_000 },
    { label: "₦4m – ₦8m/yr", min: 4_000_000, max: 8_000_000 },
    { label: "₦8m – ₦12m/yr", min: 8_000_000, max: 12_000_000 },
    { label: "Above ₦12m/yr", min: 12_000_000, max: Infinity },
  ],
};
const BED_OPTIONS = ["Any", "1+", "2+", "3+", "4+", "5+"];
const SORTS = [
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "size-desc", label: "Largest" },
] as const;

const REF = (n: number) => `HR-${String(n).padStart(4, "0")}`;

export function RealEstateSample() {
  const ctaHref = buildCtaHref(findCategory("realestate")!, "showcase");

  const [view, setView] = useState<View>("browse");
  const [menuOpen, setMenuOpen] = useState(false);
  const [purpose, setPurpose] = useState<Purpose>("buy");
  const [query, setQuery] = useState("");
  const [type, setType] = useState<(typeof TYPES)[number]>("Any");
  const [bucket, setBucket] = useState(0);
  const [beds, setBeds] = useState("Any");
  const [sort, setSort] = useState<(typeof SORTS)[number]["id"]>("newest");

  const [detailId, setDetailId] = useState<string | null>(null);
  const [gallery, setGallery] = useState(0);
  const [agentId, setAgentId] = useState<string | null>(null);

  const [saved, setSaved] = useState<string[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [modal, setModal] = useState<Modal>(null);
  const [counter, setCounter] = useState(108);

  const [valuationAddr, setValuationAddr] = useState("");
  const [valuationType, setValuationType] = useState("Duplex");
  const [valuationResult, setValuationResult] = useState<{ addr: string; est: string } | null>(null);

  const [formError, setFormError] = useState("");
  const [confirm, setConfirm] = useState<Booking | null>(null);
  const [enquirySent, setEnquirySent] = useState(false);
  const [enqName, setEnqName] = useState("");
  const [enqPhone, setEnqPhone] = useState("");
  const [enqMsg, setEnqMsg] = useState("");
  const [vwName, setVwName] = useState("");
  const [vwPhone, setVwPhone] = useState("");
  const [vwDate, setVwDate] = useState("");
  const [vwSlot, setVwSlot] = useState("");

  const detail = detailId ? LISTINGS.find((l) => l.id === detailId) ?? null : null;
  const detailAgent = detail ? agentOf(detail.agent) : null;
  const agent = agentId ? agentOf(agentId) : null;

  const results = useMemo(() => {
    const b = PRICE_BUCKETS[purpose][bucket];
    const q = query.trim().toLowerCase();
    let list = LISTINGS.filter((l) => {
      if (l.purpose !== purpose) return false;
      if (type !== "Any" && l.type !== type) return false;
      if (l.price < b.min || l.price >= b.max) return false;
      if (beds !== "Any") {
        const n = Number(beds.replace("+", ""));
        if (l.beds < n) return false;
      }
      if (q && !`${l.title} ${l.area} ${l.city}`.toLowerCase().includes(q)) return false;
      return true;
    });
    list = [...list].sort((a, z) => {
      switch (sort) {
        case "price-asc": return a.price - z.price;
        case "price-desc": return z.price - a.price;
        case "size-desc": return z.size - a.size;
        default: return z.added - a.added;
      }
    });
    return list;
  }, [purpose, query, type, bucket, beds, sort]);

  const toggleSave = (id: string) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const openDetail = (id: string) => {
    setDetailId(id);
    setGallery(0);
    setMenuOpen(false);
  };

  const changePurpose = (p: Purpose) => {
    setPurpose(p);
    setBucket(0);
  };

  const dialogPanel = useDialog(!!detail || !!agent || !!confirm, () => {
    if (detail) setDetailId(null);
    else if (agent) setAgentId(null);
    else setConfirm(null);
  });
  const modalPanel = useDialog(modal !== null, () => {
    setModal(null);
    setFormError("");
    setConfirm(null);
    setValuationResult(null);
  });

  const submitViewing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!detail) return;
    if (!vwName.trim() || !vwPhone.trim()) {
      setFormError("Name and phone are required.");
      return;
    }
    if (!/^[0-9+\s-]{7,}$/.test(vwPhone.trim())) {
      setFormError("Enter a valid phone number.");
      return;
    }
    if (!vwDate || !vwSlot) {
      setFormError("Pick a date and time slot.");
      return;
    }
    const booking: Booking = {
      ref: REF(counter),
      listing: detail.title,
      date: vwDate,
      slot: vwSlot,
      name: vwName.trim(),
      phone: vwPhone.trim(),
    };
    setBookings((b) => [booking, ...b]);
    setCounter((c) => c + 1);
    setConfirm(booking);
    setModal(null);
    setFormError("");
    setVwName("");
    setVwPhone("");
    setVwDate("");
    setVwSlot("");
  };

  const submitValuation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valuationAddr.trim()) {
      setFormError("Enter the property address.");
      return;
    }
    const base = LISTINGS.reduce((s, l) => s + l.price, 0) / LISTINGS.length;
    const factor = { Duplex: 1, Terrace: 0.7, Apartment: 0.55, Detached: 1.3 }[valuationType] ?? 1;
    const jitter = 0.85 + ((valuationAddr.length * 37) % 30) / 100;
    setValuationResult({
      addr: valuationAddr.trim(),
      est: naira(Math.round((base * factor * jitter) / 1_000_000) * 1_000_000),
    });
    setFormError("");
  };

  const submitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enqName.trim() || !enqPhone.trim()) {
      setFormError("Name and phone are required.");
      return;
    }
    setEnquirySent(true);
    setFormError("");
  };

  const navTo = (v: View) => {
    setView(v);
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  const savedListings = saved
    .map((id) => LISTINGS.find((l) => l.id === id))
    .filter((l): l is Listing => !!l);

  return (
    <div className="hr">
      <header className="hr-head">
        <button type="button" className="hr-logo" onClick={() => navTo("browse")}>
          Harmattan <em>Realty</em>
        </button>
        <nav className={`hr-nav ${menuOpen ? "hr-nav--open" : ""}`} aria-label="Realty">
          <button type="button" aria-current={view === "browse" ? "page" : undefined} onClick={() => navTo("browse")}>Browse</button>
          <button type="button" aria-current={view === "agents" ? "page" : undefined} onClick={() => navTo("agents")}>Agents</button>
          <button type="button" aria-current={view === "account" ? "page" : undefined} onClick={() => navTo("account")}>
            Saved{saved.length ? ` (${saved.length})` : ""}
          </button>
          <button type="button" className="hr-btn hr-btn--sm" onClick={() => setModal("valuation")}>Get a valuation</button>
        </nav>
        <button
          type="button"
          className="hr-burger"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((m) => !m)}
        >
          <span /><span /><span />
        </button>
      </header>

      {view === "browse" ? (
        <>
          <section className="hr-hero">
            <p className="hr-kicker">Verified listings · Lagos &amp; Abuja</p>
            <h1>Homes that feel like <em>home.</em></h1>
            <p className="hr-lede">
              Ikoyi, Lekki, Maitama and the best of the North — every listing viewed
              properly before you pay a kobo.
            </p>
            <form
              className="hr-search"
              onSubmit={(e) => {
                e.preventDefault();
                document.getElementById("hr-listings")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search an area — e.g. Ikoyi, Gracefield, Ajah"
                aria-label="Search by area"
              />
              <div className="hr-search__row">
                <div className="hr-seg" role="group" aria-label="Purpose">
                  <button type="button" aria-pressed={purpose === "buy"} onClick={() => changePurpose("buy")}>Buy</button>
                  <button type="button" aria-pressed={purpose === "rent"} onClick={() => changePurpose("rent")}>Rent</button>
                </div>
                <button type="submit" className="hr-btn">Search homes</button>
              </div>
            </form>
          </section>

          <section className="hr-listings" id="hr-listings">
            <div className="hr-sec-head">
              <h2>{purpose === "buy" ? "Homes for sale" : "Homes for rent"}</h2>
              <span className="hr-count">{results.length} result{results.length === 1 ? "" : "s"}</span>
            </div>

            <div className="hr-filters" aria-label="Filters">
              <label>
                <span>Type</span>
                <select value={type} onChange={(e) => setType(e.target.value as (typeof TYPES)[number])}>
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label>
                <span>Price</span>
                <select value={bucket} onChange={(e) => setBucket(Number(e.target.value))}>
                  {PRICE_BUCKETS[purpose].map((b, i) => <option key={b.label} value={i}>{b.label}</option>)}
                </select>
              </label>
              <label>
                <span>Bedrooms</span>
                <select value={beds} onChange={(e) => setBeds(e.target.value)}>
                  {BED_OPTIONS.map((b) => <option key={b}>{b}</option>)}
                </select>
              </label>
              <label>
                <span>Sort</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
                  {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
              </label>
              {(query || type !== "Any" || bucket !== 0 || beds !== "Any") ? (
                <button
                  type="button"
                  className="hr-clear"
                  onClick={() => { setQuery(""); setType("Any"); setBucket(0); setBeds("Any"); }}
                >
                  Clear filters
                </button>
              ) : null}
            </div>

            {results.length === 0 ? (
              <div className="hr-empty" role="status">
                <SceneArt scene="estate" tint="#1f4e3d" className="hr-empty__art" />
                <h3>No homes match those filters</h3>
                <p>Try widening the price range, or search a different area.</p>
                <button type="button" className="hr-btn" onClick={() => { setQuery(""); setType("Any"); setBucket(0); setBeds("Any"); }}>
                  Reset search
                </button>
              </div>
            ) : (
              <div className="hr-grid">
                {results.map((l) => (
                  <article className={`hr-card ${l.featured ? "hr-card--featured" : ""}`} key={l.id}>
                    <div className="hr-card__art">
                      <SceneArt scene={l.scene} tint="#1f4e3d" className="hr-scene" />
                      <span className="hr-kind">{l.purpose === "buy" ? "For sale" : "For rent"}</span>
                      <button
                        type="button"
                        className="hr-fav"
                        aria-pressed={saved.includes(l.id)}
                        aria-label={saved.includes(l.id) ? `Remove ${l.title} from saved` : `Save ${l.title}`}
                        onClick={() => toggleSave(l.id)}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="hr-fav__icon">
                          <path d="M12 21s-7.5-4.9-10-9.6C.6 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.6h4C15 6.1 16.3 5 18.3 5c3.4 0 5.1 3.6 3.7 6.4C19.5 16.1 12 21 12 21z" fill={saved.includes(l.id) ? "#e9b44c" : "none"} stroke={saved.includes(l.id) ? "#e9b44c" : "currentColor"} strokeWidth="1.8" />
                        </svg>
                      </button>
                    </div>
                    <div className="hr-card__body">
                      <p className="hr-card__loc">{l.area} · {l.city}</p>
                      <h3>
                        <button type="button" onClick={() => openDetail(l.id)}>{l.title}</button>
                      </h3>
                      <p className="hr-card__specs">
                        {l.beds > 0 ? `${l.beds} bed · ${l.baths} bath · ` : ""}{l.size} sqm · {l.type}
                      </p>
                      <div className="hr-card__foot">
                        <span className="hr-price">{priceLabel(l)}</span>
                        <button type="button" className="hr-link" onClick={() => openDetail(l.id)}>View details →</button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="hr-quote" aria-label="Testimonial">
            <blockquote>
              “They drove me across Lagos twice to check a property. No agent has ever
              cared that much.”
              <cite>— Mrs. F. Adeyemi, owner in Ikeja GRA</cite>
            </blockquote>
          </section>

          <section className="hr-cta" aria-label="Valuation">
            <h2>Thinking of selling?</h2>
            <p>Free valuation. Honest price. No stories.</p>
            <div className="hr-cta__actions">
              <button type="button" className="hr-btn" onClick={() => setModal("valuation")}>Get a valuation</button>
              <a className="hr-btn hr-btn--ghost" href={ctaHref}>Build a site like this</a>
            </div>
          </section>
        </>
      ) : null}

      {view === "agents" ? (
        <section className="hr-agents">
          <div className="hr-sec-head"><h2>Our agents</h2></div>
          <div className="hr-agents__row">
            {AGENTS.map((a) => (
              <article className="hr-agent" key={a.id}>
                <Avatar name={a.name} tone={a.id === "bimpe" ? "#1f4e3d" : a.id === "kunle" ? "#5c4326" : "#8a6a44"} />
                <h3>{a.name}</h3>
                <p className="hr-agent__title">{a.title}</p>
                <p className="hr-meta">{a.area} · {LISTINGS.filter((l) => l.agent === a.id).length} live listings</p>
                <button type="button" className="hr-link" onClick={() => setAgentId(a.id)}>View profile →</button>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {view === "account" ? (
        <section className="hr-account">
          <div className="hr-sec-head"><h2>Your account</h2></div>
          <div className="hr-account__grid">
            <div className="hr-panel">
              <h3>Saved homes <span className="hr-count">{savedListings.length}</span></h3>
              {savedListings.length === 0 ? (
                <div className="hr-empty hr-empty--inline">
                  <p>Nothing saved yet. Tap the heart on any listing.</p>
                  <button type="button" className="hr-link" onClick={() => navTo("browse")}>Browse listings →</button>
                </div>
              ) : (
                <ul className="hr-saved">
                  {savedListings.map((l) => (
                    <li key={l.id}>
                      <button type="button" className="hr-saved__main" onClick={() => openDetail(l.id)}>
                        <span className="hr-saved__art"><SceneArt scene={l.scene} tint="#1f4e3d" /></span>
                        <span>
                          <strong>{l.title}</strong>
                          <span className="hr-meta">{l.area} · {priceLabel(l)}</span>
                        </span>
                      </button>
                      <button type="button" className="hr-icon-btn" aria-label={`Remove ${l.title} from saved`} onClick={() => toggleSave(l.id)}>×</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="hr-panel">
              <h3>Viewing requests <span className="hr-count">{bookings.length}</span></h3>
              {bookings.length === 0 ? (
                <div className="hr-empty hr-empty--inline">
                  <p>No viewings booked. Open a listing and request a visit.</p>
                  <button type="button" className="hr-link" onClick={() => navTo("browse")}>Find a home →</button>
                </div>
              ) : (
                <ul className="hr-bookings">
                  {bookings.map((b) => (
                    <li key={b.ref}>
                      <span className="hr-badge">{b.ref}</span>
                      <div>
                        <strong>{b.listing}</strong>
                        <p className="hr-meta">{b.date} at {b.slot} · {b.name}</p>
                      </div>
                      <span className="hr-status">Pending agent call-back</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      ) : null}

      <footer className="hr-foot">
        <span>© Harmattan Realty — demonstration site by Khalifa!!</span>
        <span>Lagos · Abuja · Port Harcourt</span>
      </footer>

      {/* detail overlay */}
      {detail && detailAgent ? (
        <div className="hr-layer">
          <button type="button" className="hr-scrim" aria-label="Close details" onClick={() => setDetailId(null)} />
          <div
            ref={dialogPanel}
            className="hr-dialog hr-dialog--wide"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hr-detail-title"
          >
            <div className="hr-dialog__head">
              <div>
                <p className="hr-card__loc">{detail.area} · {detail.city}</p>
                <h2 id="hr-detail-title">{detail.title}</h2>
                <p className="hr-price hr-price--lg">{priceLabel(detail)}</p>
              </div>
              <button type="button" className="hr-icon-btn" aria-label="Close details" onClick={() => setDetailId(null)}>×</button>
            </div>

            <div className="hr-gallery">
              <SceneArt
                scene={detail.scene}
                tint="#1f4e3d"
                interior={gallery === 0 ? undefined : (["living", "bedroom", "pool", "kitchen"] as Interior[])[gallery - 1]}
                className="hr-scene"
              />
              <div className="hr-gallery__nav">
                <button
                  type="button"
                  className="hr-icon-btn"
                  aria-label="Previous image"
                  onClick={() => setGallery((g) => (g + 3) % 4)}
                >←</button>
                <span>{gallery === 0 ? "Exterior" : `${(["Living room", "Bedroom", "Pool", "Kitchen"] as const)[gallery - 1]}`}</span>
                <button
                  type="button"
                  className="hr-icon-btn"
                  aria-label="Next image"
                  onClick={() => setGallery((g) => (g + 1) % 4)}
                >→</button>
              </div>
            </div>

            <div className="hr-specs">
              {detail.beds > 0 ? <span><strong>{detail.beds}</strong> bedrooms</span> : null}
              {detail.baths > 0 ? <span><strong>{detail.baths}</strong> bathrooms</span> : null}
              <span><strong>{detail.size}</strong> sqm</span>
              <span><strong>{detail.parking}</strong> parking</span>
              <span><strong>{detail.type}</strong></span>
            </div>

            <p className="hr-desc">{detail.desc}</p>

            <ul className="hr-amenities">
              {detail.amenities.map((a) => <li key={a}>{a}</li>)}
            </ul>

            <div className="hr-agentcard">
              <Avatar name={detailAgent.name} tone="#1f4e3d" />
              <div>
                <h3>{detailAgent.name}</h3>
                <p className="hr-meta">{detailAgent.title} · {detailAgent.phone}</p>
              </div>
              <button type="button" className="hr-link" onClick={() => setAgentId(detailAgent.id)}>Profile →</button>
            </div>

            <div className="hr-dialog__actions">
              <button type="button" className="hr-btn" onClick={() => { setModal("viewing"); setFormError(""); }}>Request a viewing</button>
              <button type="button" className="hr-btn hr-btn--ghost" onClick={() => { setModal("enquiry"); setEnquirySent(false); setFormError(""); }}>Enquire</button>
              <button
                type="button"
                className="hr-btn hr-btn--ghost"
                aria-pressed={saved.includes(detail.id)}
                onClick={() => toggleSave(detail.id)}
              >
                {saved.includes(detail.id) ? "Saved ✓" : "Save home"}
              </button>
            </div>
            <p className="hr-demo-note">Demonstration only — requests stay on this page and are not sent anywhere.</p>
          </div>
        </div>
      ) : null}

      {/* agent overlay */}
      {agent ? (
        <div className="hr-layer">
          <button type="button" className="hr-scrim" aria-label="Close profile" onClick={() => setAgentId(null)} />
          <div ref={dialogPanel} className="hr-dialog" role="dialog" aria-modal="true" aria-labelledby="hr-agent-title">
            <div className="hr-dialog__head">
              <div>
                <h2 id="hr-agent-title">{agent.name}</h2>
                <p className="hr-meta">{agent.title} · {agent.area}</p>
              </div>
              <button type="button" className="hr-icon-btn" aria-label="Close profile" onClick={() => setAgentId(null)}>×</button>
            </div>
            <Avatar name={agent.name} tone="#1f4e3d" />
            <p className="hr-desc">{agent.bio}</p>
            <div className="hr-specs">
              <span><strong>{agent.years}</strong> years</span>
              <span><strong>{LISTINGS.filter((l) => l.agent === agent.id).length}</strong> live listings</span>
              <span>{agent.phone}</span>
            </div>
            <h3 className="hr-agents__sub">Listings by {agent.name.split(" ")[0]}</h3>
            <ul className="hr-agentlist">
              {LISTINGS.filter((l) => l.agent === agent.id).map((l) => (
                <li key={l.id}>
                  <button type="button" className="hr-link" onClick={() => { setAgentId(null); openDetail(l.id); }}>
                    {l.title} — {priceLabel(l)} →
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      {/* booking confirmation */}
      {confirm ? (
        <div className="hr-layer">
          <button type="button" className="hr-scrim" aria-label="Close" onClick={() => setConfirm(null)} />
          <div ref={dialogPanel} className="hr-dialog" role="dialog" aria-modal="true" aria-labelledby="hr-confirm-title">
            <div className="hr-dialog__head">
              <h2 id="hr-confirm-title">Viewing requested</h2>
              <button type="button" className="hr-icon-btn" aria-label="Close" onClick={() => setConfirm(null)}>×</button>
            </div>
            <p className="hr-badge">Reference {confirm.ref}</p>
            <p className="hr-desc">
              {confirm.name}, your viewing of <strong>{confirm.listing}</strong> is pencilled in for{" "}
              <strong>{confirm.date}</strong> at <strong>{confirm.slot}</strong>. An agent will call {confirm.phone} to confirm.
            </p>
            <p className="hr-demo-note">Simulated confirmation — this demonstration sends nothing.</p>
            <div className="hr-dialog__actions">
              <button type="button" className="hr-btn" onClick={() => { setConfirm(null); setView("account"); }}>See my requests</button>
              <button type="button" className="hr-btn hr-btn--ghost" onClick={() => setConfirm(null)}>Keep browsing</button>
            </div>
          </div>
        </div>
      ) : null}

      {/* modal forms */}
      {modal ? (
        <div className="hr-layer">
          <button type="button" className="hr-scrim" aria-label="Close" onClick={() => { setModal(null); setFormError(""); }} />
          <div ref={modalPanel} className="hr-dialog" role="dialog" aria-modal="true" aria-labelledby="hr-modal-title">
            <div className="hr-dialog__head">
              <h2 id="hr-modal-title">
                {modal === "viewing" ? "Request a viewing" : modal === "valuation" ? "Request a valuation" : "Send an enquiry"}
              </h2>
              <button type="button" className="hr-icon-btn" aria-label="Close" onClick={() => { setModal(null); setFormError(""); }}>×</button>
            </div>

            {modal === "viewing" && detail ? (
              <form className="hr-form" onSubmit={submitViewing} noValidate>
                <p className="hr-meta">For: {detail.title}</p>
                <label><span>Full name</span><input value={vwName} onChange={(e) => setVwName(e.target.value)} required /></label>
                <label><span>Phone</span><input value={vwPhone} onChange={(e) => setVwPhone(e.target.value)} inputMode="tel" required /></label>
                <label><span>Preferred date</span><input type="date" value={vwDate} onChange={(e) => setVwDate(e.target.value)} required /></label>
                <label>
                  <span>Time slot</span>
                  <select value={vwSlot} onChange={(e) => setVwSlot(e.target.value)} required>
                    <option value="">Choose…</option>
                    {["Morning (9–12)", "Midday (12–3)", "Afternoon (3–6)"].map((s) => <option key={s}>{s}</option>)}
                  </select>
                </label>
                {formError ? <p className="hr-error" role="alert">{formError}</p> : null}
                <button type="submit" className="hr-btn">Request viewing</button>
                <p className="hr-demo-note">Simulated — nothing is sent or stored beyond this page.</p>
              </form>
            ) : null}

            {modal === "valuation" ? (
              valuationResult ? (
                <div className="hr-valuation-result" role="status">
                  <h3>Indicative value</h3>
                  <p className="hr-price hr-price--lg">{valuationResult.est}</p>
                  <p className="hr-meta">for {valuationResult.addr} ({valuationType})</p>
                  <p className="hr-desc">
                    Based on recent comparable sales in the area. Book a full valuation with an
                    agent for a inspected, signed report.
                  </p>
                  <div className="hr-dialog__actions">
                    <button type="button" className="hr-btn" onClick={() => { setModal(null); setValuationResult(null); setValuationAddr(""); }}>Done</button>
                    <a className="hr-btn hr-btn--ghost" href={ctaHref}>Build a site like this</a>
                  </div>
                  <p className="hr-demo-note">Estimate generated locally for the demonstration.</p>
                </div>
              ) : (
                <form className="hr-form" onSubmit={submitValuation} noValidate>
                  <label><span>Property address</span><input value={valuationAddr} onChange={(e) => setValuationAddr(e.target.value)} placeholder="e.g. 12 Adeniyi Jones, Ikeja" required /></label>
                  <label>
                    <span>Property type</span>
                    <select value={valuationType} onChange={(e) => setValuationType(e.target.value)}>
                      {["Duplex", "Terrace", "Apartment", "Detached"].map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </label>
                  {formError ? <p className="hr-error" role="alert">{formError}</p> : null}
                  <button type="submit" className="hr-btn">Estimate value</button>
                </form>
              )
            ) : null}

            {modal === "enquiry" ? (
              enquirySent ? (
                <div role="status">
                  <p className="hr-badge">Reference {REF(counter)}</p>
                  <p className="hr-desc">Thank you — {detail ? `your enquiry about ${detail.title} ` : "your enquiry "}is with {detail ? detailAgent?.name : "our team"}. They will call you within one working day.</p>
                  <p className="hr-demo-note">Simulated confirmation for this demonstration.</p>
                  <div className="hr-dialog__actions">
                    <button type="button" className="hr-btn" onClick={() => { setModal(null); setEnquirySent(false); setEnqName(""); setEnqPhone(""); setEnqMsg(""); }}>Done</button>
                  </div>
                </div>
              ) : (
                <form className="hr-form" onSubmit={submitEnquiry} noValidate>
                  <label><span>Name</span><input value={enqName} onChange={(e) => setEnqName(e.target.value)} required /></label>
                  <label><span>Phone</span><input value={enqPhone} onChange={(e) => setEnqPhone(e.target.value)} inputMode="tel" required /></label>
                  <label><span>Message</span><textarea value={enqMsg} onChange={(e) => setEnqMsg(e.target.value)} rows={3} placeholder={detail ? `I'm interested in ${detail.title}…` : "Tell us what you're looking for…"} /></label>
                  {formError ? <p className="hr-error" role="alert">{formError}</p> : null}
                  <button type="submit" className="hr-btn">Send enquiry</button>
                </form>
              )
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}