import type { ArtId } from "./art";

export type Product = {
  id: string;
  name: string;
  cat: "Clothing" | "Shoes" | "Bags" | "Accessories";
  price: number;
  rating: number;
  art: ArtId;
  base: string;
  accent: string;
  alt: { base: string; accent: string };
  sizes: string[];
  colors: string[];
  desc: string;
  tag?: "New" | "Limited";
  added: number;
};

export const PRODUCTS: Product[] = [
  { id: "noir-runner", name: "Nōir Runner sneaker", cat: "Shoes", price: 148000, rating: 4.8, art: "sneaker", base: "#2b2624", accent: "#b08d57", alt: { base: "#8a7a5c", accent: "#2b2624" }, sizes: ["38", "39", "40", "41", "42", "43"], colors: ["Charcoal", "Camel"], desc: "A low-profile runner cut from full-grain leather on a sculpted ivory sole. Quiet hardware, hand-finished edges.", tag: "New", added: 12 },
  { id: "oxford", name: "Meridian oxford", cat: "Shoes", price: 172000, rating: 4.9, art: "formal", base: "#4a3524", accent: "#2e2018", alt: { base: "#241d16", accent: "#b08d57" }, sizes: ["39", "40", "41", "42", "43", "44"], colors: ["Cognac", "Espresso"], desc: "Goodyear-welted oxford with brogue perforations and a last drawn for a clean evening silhouette.", added: 6 },
  { id: "satchel", name: "Rue satchel", cat: "Bags", price: 210000, rating: 4.7, art: "handbag", base: "#b08d57", accent: "#8a6c3c", alt: { base: "#2b2624", accent: "#b08d57" }, sizes: ["One size"], colors: ["Camel", "Noir"], desc: "Structured satchel in vegetable-tanned leather with a brass turn-lock and suede-lined interior.", tag: "Limited", added: 11 },
  { id: "crescent", name: "Lune shoulder bag", cat: "Bags", price: 165000, rating: 4.6, art: "shoulder", base: "#6d5843", accent: "#b08d57", alt: { base: "#c9bfa9", accent: "#6d5843" }, sizes: ["One size"], colors: ["Taupe", "Oat"], desc: "A soft crescent hobo with an adjustable strap and magnetic closure. Made to carry a full day.", added: 4 },
  { id: "slip-dress", name: "Atelier slip dress", cat: "Clothing", price: 128000, rating: 4.8, art: "dress", base: "#1c1a17", accent: "#b08d57", alt: { base: "#8f8577", accent: "#1c1a17" }, sizes: ["XS", "S", "M", "L", "XL"], colors: ["Noir", "Stone"], desc: "Bias-cut midi in washed silk with a cowl neck and concealed seam finishing throughout.", tag: "New", added: 12 },
  { id: "poplin-shirt", name: "Column poplin shirt", cat: "Clothing", price: 74000, rating: 4.5, art: "shirt", base: "#efe9dd", accent: "#b08d57", alt: { base: "#a9b3a4", accent: "#efe9dd" }, sizes: ["S", "M", "L", "XL"], colors: ["Ivory", "Sage"], desc: "Crisp Japanese poplin with a low-profile collar and mother-of-pearl buttons.", added: 7 },
  { id: "pleated-trouser", name: "Quai pleated trouser", cat: "Clothing", price: 88000, rating: 4.6, art: "trousers", base: "#5c5346", accent: "#3a342b", alt: { base: "#2b2624", accent: "#8f8577" }, sizes: ["28", "30", "32", "34", "36"], colors: ["Umber", "Noir"], desc: "Single-pleat trouser in wool twill with a defined waistband and full break.", added: 5 },
  { id: "field-jacket", name: "Harmattan field jacket", cat: "Clothing", price: 156000, rating: 4.9, art: "jacket", base: "#8f8577", accent: "#5c5346", alt: { base: "#3f4a3c", accent: "#c9bfa9" }, sizes: ["S", "M", "L", "XL"], colors: ["Stone", "Olive"], desc: "Unlined field jacket in dry cotton twill with utility pockets and a storm collar.", tag: "New", added: 12 },
  { id: "meridian-watch", name: "Meridian chronometre", cat: "Accessories", price: 320000, rating: 5.0, art: "watch", base: "#2b2624", accent: "#b08d57", alt: { base: "#b08d57", accent: "#2b2624" }, sizes: ["One size"], colors: ["Noir/Gold", "Gold/Noir"], desc: "A 38mm automatic with applied indices, sapphire crystal and an alligator-embossed strap.", tag: "Limited", added: 10 },
  { id: "cat-eye", name: "Solstice sunglasses", cat: "Accessories", price: 62000, rating: 4.4, art: "sunglasses", base: "#3a342b", accent: "#b08d57", alt: { base: "#8a6c3c", accent: "#3a342b" }, sizes: ["One size"], colors: ["Smoke", "Amber"], desc: "Acetate frames with a soft cat-eye line and gradient mineral lenses.", added: 8 },
  { id: "wool-scarf", name: "Dune wool scarf", cat: "Accessories", price: 46000, rating: 4.5, art: "scarf", base: "#c9bfa9", accent: "#b08d57", alt: { base: "#8f8577", accent: "#c9bfa9" }, sizes: ["One size"], colors: ["Oat", "Stone"], desc: "Brushed lambswool with hand-knotted fringe, woven in a two-tone dobby.", added: 3 },
  { id: "reversible-belt", name: "Ceinture reversible belt", cat: "Accessories", price: 54000, rating: 4.6, art: "belt", base: "#4a3524", accent: "#b08d57", alt: { base: "#2b2624", accent: "#8a6c3c" }, sizes: ["30", "32", "34", "36"], colors: ["Cognac", "Noir"], desc: "Reversible leather belt with a brushed-gold buckle and raw-cut edges.", added: 9 },
];

export const CATS = ["All", "New arrivals", "Clothing", "Shoes", "Bags", "Accessories"] as const;
export type Cat = (typeof CATS)[number];

export const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "new", label: "Newest" },
  { id: "price-asc", label: "Price · low to high" },
  { id: "price-desc", label: "Price · high to low" },
  { id: "rating", label: "Top rated" },
] as const;
export type SortId = (typeof SORTS)[number]["id"];

export const PRICE_BANDS: { id: string; label: string; min: number; max: number }[] = [
  { id: "any", label: "Any price", min: 0, max: Infinity },
  { id: "u75", label: "Under ₦75,000", min: 0, max: 75000 },
  { id: "u150", label: "Under ₦150,000", min: 0, max: 150000 },
  { id: "u250", label: "Under ₦250,000", min: 0, max: 250000 },
  { id: "o250", label: "₦250,000+", min: 250000, max: Infinity },
];

export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

export const ADDRESSES = [
  { id: "a1", label: "Home", line: "14 Adeola Odeku St, Victoria Island, Lagos" },
  { id: "a2", label: "Studio", line: "3 Runsewe St, Ikeja GRA, Lagos" },
];

export const DELIVERY = [
  { id: "std", label: "Standard", note: "3–5 working days", fee: 4500 },
  { id: "express", label: "Express", note: "Next working day", fee: 9500 },
];

export const PAYMENTS = [
  { id: "card", label: "Card", note: "Visa, Mastercard, Verve" },
  { id: "transfer", label: "Bank transfer", note: "Pay from your bank app" },
  { id: "cod", label: "Pay on delivery", note: "Lagos & Abuja only" },
];

export const MOCK_ORDERS = [
  {
    id: "AN-2381",
    date: "2 Nov 2026",
    items: [{ name: "Lune shoulder bag", qty: 1, price: 165000 }],
    status: "Delivered",
    total: 169500,
  },
  {
    id: "AN-2207",
    date: "18 Sep 2026",
    items: [{ name: "Column poplin shirt", qty: 2, price: 74000 }],
    status: "Delivered",
    total: 152500,
  },
];