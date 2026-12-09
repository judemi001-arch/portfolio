export type Variant = "bowl" | "skewers" | "swallow" | "drink" | "snacks" | "grill";

export type Dish = {
  id: string;
  name: string;
  vendor: string;
  price: number;
  rating: number;
  popularity: number;
  mins: number;
  variant: Variant;
  cat: string;
  tag?: string;
  desc: string;
};

export type Vendor = {
  name: string;
  tag: string;
  area: string;
  rating: number;
  orders: string;
  tint: string;
  blurb: string;
};

export const DISHES: Dish[] = [
  {
    id: "jollof",
    name: "Jollof rice & chicken",
    vendor: "Mama Kemi's Kitchen",
    price: 4500,
    rating: 4.9,
    popularity: 98,
    mins: 25,
    variant: "bowl",
    cat: "Nigerian",
    tag: "Bestseller",
    desc: "Smoky party jollof with a tender grilled chicken quarter, fried plantain on the side and a house pepper sauce that means business.",
  },
  {
    id: "ayamase",
    name: "Peppered ayamase & rice",
    vendor: "Mama Kemi's Kitchen",
    price: 4800,
    rating: 4.7,
    popularity: 70,
    mins: 25,
    variant: "bowl",
    cat: "Nigerian",
    desc: "Whole peppered trout sautéed with peppers, onions and seasonings, served over fragrant long-grain rice.",
  },
  {
    id: "suya",
    name: "Beef suya platter",
    vendor: "Dapo's Grill",
    price: 3200,
    rating: 4.8,
    popularity: 95,
    mins: 20,
    variant: "skewers",
    cat: "Proteins",
    desc: "Flame-kissed beef skewers dusted with yaji spice, served with raw onion, tomato and a side of sweet grilled plantain.",
  },
  {
    id: "kilishi",
    name: "Kilishi & beef sticks",
    vendor: "Dapo's Grill",
    price: 4000,
    rating: 4.7,
    popularity: 65,
    mins: 22,
    variant: "skewers",
    cat: "Proteins",
    desc: "Northern-style kilishi jerky with honey-glazed beef sticks — the perfect snack that insists on being a meal.",
  },
  {
    id: "snail",
    name: "Peppered snail bites",
    vendor: "Dapo's Grill",
    price: 5500,
    rating: 4.6,
    popularity: 58,
    mins: 28,
    variant: "snacks",
    cat: "Proteins",
    tag: "Chef's pick",
    desc: "Tender snail pieces tossed in scotch bonnet and red oil, plated with lemon wedges and a chilli-thread glaze.",
  },
  {
    id: "pounded",
    name: "Pounded yam & ewedu",
    vendor: "Iya Tunde's",
    price: 3800,
    rating: 4.7,
    popularity: 80,
    mins: 30,
    variant: "swallow",
    cat: "Swallow",
    desc: "Silky pounded yam rolled by hand, swimming in ewedu soup with assorted meats, ponmo and a spoon of palm oil.",
  },
  {
    id: "ofada",
    name: "Ofada rice & assorted stew",
    vendor: "Iya Tunde's",
    price: 5200,
    rating: 4.8,
    popularity: 75,
    mins: 30,
    variant: "bowl",
    cat: "Nigerian",
    desc: "Unpolished ofada rice ladled with a rich ayamo stew — assorted meats, green peppers and that unmistakable indigenous aroma.",
  },
  {
    id: "zobo",
    name: "Zobo, 500ml",
    vendor: "Naya's Cold drinks",
    price: 1200,
    rating: 4.6,
    popularity: 90,
    mins: 10,
    variant: "drink",
    cat: "Drinks",
    desc: "Deep-red hibiscus brew infused with ginger, pineapple and clove. Served ice-cold, lightly sweetened, dangerously refreshing.",
  },
  {
    id: "chapman",
    name: "Chapman, large",
    vendor: "Naya's Cold drinks",
    price: 1800,
    rating: 4.5,
    popularity: 60,
    mins: 10,
    variant: "drink",
    cat: "Drinks",
    desc: "The party classic — Fanta, sprite, bitters, cucumber and apple in a tall curvy glass with a sprig of mint.",
  },
  {
    id: "puffpuff",
    name: "Puff-puff, 12 pieces",
    vendor: "Sweetie Bun Café",
    price: 1500,
    rating: 4.8,
    popularity: 85,
    mins: 10,
    variant: "snacks",
    cat: "Snacks",
    tag: "Sweet",
    desc: "Golden, pillowy spheres of fried dough, still warm when they reach you. Best eaten by the handful, immediately.",
  },
  {
    id: "moinmoin",
    name: "Moin moin, steamed",
    vendor: "Sweetie Bun Café",
    price: 2000,
    rating: 4.7,
    popularity: 72,
    mins: 15,
    variant: "snacks",
    cat: "Snacks",
    desc: "Steamed bean pudding wrapped in leaves — beans, peppers and crayfish blended smooth and steamed to a savoury set.",
  },
  {
    id: "tilapia",
    name: "Grilled tilapia & pepper sauce",
    vendor: "Eko Grill",
    price: 6800,
    rating: 4.9,
    popularity: 88,
    mins: 35,
    variant: "grill",
    cat: "Proteins",
    tag: "New",
    desc: "Whole tilapia grilled over coals until the skin crackles, served with ata dindin, grilled onions and lime.",
  },
];

export const CATS = ["All", "Nigerian", "Proteins", "Swallow", "Snacks", "Drinks"];

export const VENDORS: Vendor[] = [
  {
    name: "Mama Kemi's Kitchen",
    tag: "Nigerian home cooking",
    area: "Ikeja",
    rating: 4.9,
    orders: "2.1k orders",
    tint: "#ff5a00",
    blurb: "Ikeja's most-loved home kitchen. Mama Kemi cooks the jollof her grandmother swore by — smoky, deep-red and unapologetic.",
  },
  {
    name: "Dapo's Grill",
    tag: "Proteins & suya",
    area: "Yaba",
    rating: 4.8,
    orders: "3.4k orders",
    tint: "#c0392b",
    blurb: "The suya spot Yaba talks about. Open flame, yaji dusted to order, and a kilishi recipe passed down from Kano.",
  },
  {
    name: "Iya Tunde's",
    tag: "Swallow & soups",
    area: "Surulere",
    rating: 4.7,
    orders: "1.6k orders",
    tint: "#2e7d32",
    blurb: "Swallow done properly. Ewedu pounded fresh each morning, ofada stew simmered low, yam beaten by hand.",
  },
  {
    name: "Naya's Cold drinks",
    tag: "Smoothies & native drinks",
    area: "Victoria Island",
    rating: 4.6,
    orders: "2.8k orders",
    tint: "#7c3aed",
    blurb: "Zobo, kunu and Chapman built to order. No concentrated syrups — just fruit, spice and a lot of ice.",
  },
  {
    name: "Sweetie Bun Café",
    tag: "Snacks & small chops",
    area: "Lekki",
    rating: 4.8,
    orders: "1.9k orders",
    tint: "#db2777",
    blurb: "A Lekki café counter that smuggles in the classics: puff-puff by the box, moin moin still steaming.",
  },
  {
    name: "Eko Grill",
    tag: "Charcoal grill house",
    area: "Ikoyi",
    rating: 4.9,
    orders: "980 orders",
    tint: "#0f766e",
    blurb: "Ikoyi's charcoal grill house. Whole fish, prawns and pepper sauce with a smile — dinner that smells like Sunday.",
  },
];

export type SavedAddress = { id: string; label: string; detail: string };

export const ADDRESSES: SavedAddress[] = [
  { id: "home", label: "Home", detail: "14 Admiralty Way, Lekki Phase 1, Lagos" },
  { id: "office", label: "Office", detail: "3 Bode Thomas Street, Surulere, Lagos" },
];

export type DeliveryOption = { id: string; label: string; eta: string; fee: number };

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  { id: "standard", label: "Standard delivery", eta: "40–50 min", fee: 1000 },
  { id: "express", label: "Express delivery", eta: "20–30 min", fee: 2000 },
  { id: "pickup", label: "Pickup at hub", eta: "Ready in 25 min", fee: 0 },
];

export const PAYMENTS = [
  { id: "card", label: "Pay with card", detail: "Visa •••• 4921 — demonstration card" },
  { id: "transfer", label: "Bank transfer", detail: "One-time account, valid for 15 minutes" },
  { id: "cash", label: "Cash on delivery", detail: "Pay the rider when the food arrives" },
];

export const PROMOS: Record<string, { off: number; note: string }> = {
  CHOP150: { off: 1500, note: "₦1,500 off your order" },
  OWOBEE500: { off: 500, note: "₦500 Owobe Friday discount" },
};

export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;