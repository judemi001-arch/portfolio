export type Variant =
  | "earbuds"
  | "headphones"
  | "phone"
  | "sneaker"
  | "fabric"
  | "handbag"
  | "skincare"
  | "blender"
  | "lamp"
  | "scarf"
  | "espresso"
  | "power";

export type Review = {
  name: string;
  stars: number;
  text: string;
  date: string;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  seller: string;
  price: number;
  was?: number;
  rating: number;
  reviewsCount: number;
  sold: number;
  addedDays: number;
  variant: Variant;
  tag?: string;
  description: string;
  specs: [string, string][];
  reviews: Review[];
};

export type Seller = {
  id: string;
  name: string;
  area: string;
  since: string;
  rating: number;
  sales: string;
  onTime: number;
  gradient: string;
  bio: string;
  reviews: Review[];
};

export const CATEGORIES = [
  "Electronics",
  "Fashion",
  "Home & Living",
  "Beauty",
  "Handmade",
] as const;

export const SELLERS: Seller[] = [
  {
    id: "circuit",
    name: "Circuit Lane",
    area: "Wuse 2, Abuja",
    since: "2019",
    rating: 4.8,
    sales: "5.6k orders",
    onTime: 96,
    gradient: "linear-gradient(135deg,#2ec27e,#0e5f43)",
    bio: "Genuine audio, phones and power gear. Every unit tested before dispatch, 12-month warranty on everything we sell.",
    reviews: [
      { name: "Uche N.", stars: 5, text: "Earbuds were authentic, sealed and delivered in two days. Circuit Lane never disappoints.", date: "Nov 2026" },
      { name: "Halima Y.", stars: 5, text: "Bought the power station ahead of our wedding — fast delivery and they threw in a carry bag.", date: "Oct 2026" },
    ],
  },
  {
    id: "aya",
    name: "Aya's Atelier",
    area: "Yaba, Lagos",
    since: "2021",
    rating: 4.9,
    sales: "2.1k orders",
    onTime: 98,
    gradient: "linear-gradient(135deg,#ff8a00,#c22e5b)",
    bio: "Handmade bags, beads and leather goods from a small studio in Yaba. Each piece is cut and stitched to order.",
    reviews: [
      { name: "Tobi A.", stars: 5, text: "The beaded handbag is even better in person. Stitching is flawless.", date: "Nov 2026" },
    ],
  },
  {
    id: "aso",
    name: "Aṣọ-Ọ̀wọ́ Textiles",
    area: "Kano",
    since: "2018",
    rating: 4.7,
    sales: "3.4k orders",
    onTime: 93,
    gradient: "linear-gradient(135deg,#7a5cff,#3b2e86)",
    bio: "Family-run textile house. Authentic adire, ankara and premium damask, sourced from weavers we know by name.",
    reviews: [
      { name: "Kemi O.", stars: 5, text: "Real adire, deep indigo, exactly as described. My owambe outfit was a hit.", date: "Sep 2026" },
      { name: "Musa D.", stars: 4, text: "Fabric quality is top. Delivery to Kano took a day longer than promised.", date: "Aug 2026" },
    ],
  },
  {
    id: "naya",
    name: "Naya Glow",
    area: "Port Harcourt",
    since: "2020",
    rating: 4.9,
    sales: "1.8k orders",
    onTime: 97,
    gradient: "linear-gradient(135deg,#e0642e,#8a2600)",
    bio: "Small-batch skincare formulated for Nigerian weather. NAFDAC-registered, cruelty free, no fillers.",
    reviews: [
      { name: "Ada E.", stars: 5, text: "Four weeks in and my skin has never been clearer. Naya Glow for life.", date: "Nov 2026" },
    ],
  },
  {
    id: "ivoire",
    name: "Ivoire Living",
    area: "Ikeja, Lagos",
    since: "2022",
    rating: 4.6,
    sales: "940 orders",
    onTime: 91,
    gradient: "linear-gradient(135deg,#4ecdc4,#2b7fa8)",
    bio: "Kitchen and home essentials for modern Nigerian living — tested in real homes, not showrooms.",
    reviews: [
      { name: "Femi B.", stars: 4, text: "Blender is powerful and looks great on the counter. Good value.", date: "Oct 2026" },
    ],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "earbuds-pro",
    name: "Wireless Earbuds Pro — ANC",
    category: "Electronics",
    seller: "circuit",
    price: 58000,
    was: 115000,
    rating: 4.8,
    reviewsCount: 412,
    sold: 1900,
    addedDays: 6,
    variant: "earbuds",
    tag: "-50%",
    description:
      "Flagship noise-cancelling earbuds with 32-hour battery, wireless charging case and a fit that survives Lagos danfo traffic. Sealed units with 12-month Circuit Lane warranty.",
    specs: [
      ["Battery", "8h + 24h case"],
      ["Noise cancelling", "Hybrid ANC, -35dB"],
      ["Connectivity", "Bluetooth 5.3, multipoint"],
      ["Water rating", "IPX5"],
    ],
    reviews: [
      { name: "Uche N.", stars: 5, text: "ANC actually works on the bus. Calls are clear even in wind.", date: "Nov 2026" },
      { name: "Sola K.", stars: 5, text: "Battery lasts my whole work week. Case charges wirelessly, no cable clutter.", date: "Oct 2026" },
    ],
  },
  {
    id: "studio-headphones",
    name: "Studio Headphones H-700",
    category: "Electronics",
    seller: "circuit",
    price: 132000,
    rating: 4.9,
    reviewsCount: 156,
    sold: 640,
    addedDays: 40,
    variant: "headphones",
    description:
      "Closed-back studio headphones with 40mm drivers, memory-foam cups and a detachable cable. Flat, honest sound for mixing and long sessions.",
    specs: [
      ["Drivers", "40mm dynamic"],
      ["Impedance", "32 Ω"],
      ["Cable", "Detachable 3m, coiled option"],
      ["Weight", "265 g"],
    ],
    reviews: [
      { name: "DJ Marc", stars: 5, text: "Mixing translation is honest. These replaced a pair twice the price.", date: "Sep 2026" },
    ],
  },
  {
    id: "kora-x5",
    name: "Kora X5 Smartphone 256GB",
    category: "Electronics",
    seller: "circuit",
    price: 385000,
    was: 429000,
    rating: 4.7,
    reviewsCount: 98,
    sold: 320,
    addedDays: 12,
    variant: "phone",
    tag: "-10%",
    description:
      "6.7\" AMOLED, 108MP camera, 5,500mAh battery with 66W fast charge. Dual SIM, imported and network-unlocked with a full year of local warranty.",
    specs: [
      ["Display", "6.7\" AMOLED 120Hz"],
      ["Camera", "108MP + 8MP ultrawide"],
      ["Battery", "5,500 mAh · 66W"],
      ["Storage", "256 GB · 12 GB RAM"],
    ],
    reviews: [
      { name: "Ife V.", stars: 5, text: "Camera is unreal for lowlight harmattan shots. Charges to full in under an hour.", date: "Nov 2026" },
    ],
  },
  {
    id: "power-station",
    name: "PowerStation 1000 — Sola Backup",
    category: "Electronics",
    seller: "circuit",
    price: 310000,
    rating: 4.8,
    reviewsCount: 74,
    sold: 210,
    addedDays: 25,
    variant: "power",
    description:
      "1000Wh lithium backup power with pure sine wave output. Runs a fridge for 6 hours or a full home-office setup for a whole night of light.",
    specs: [
      ["Capacity", "1000 Wh (LiFePO4)"],
      ["Output", "1200W pure sine, 6 outlets"],
      ["Recharge", "Mains 1.5h · solar 3h"],
      ["Cycle life", "3,000+ cycles"],
    ],
    reviews: [
      { name: "Halima Y.", stars: 5, text: "We ran fan, TV and routers through the whole Dettagi power outage. Worth every naira.", date: "Oct 2026" },
    ],
  },
  {
    id: "ankara-weekender",
    name: "Ankara Weekender Bag",
    category: "Fashion",
    seller: "aya",
    price: 52000,
    was: 78000,
    rating: 4.9,
    reviewsCount: 88,
    sold: 410,
    addedDays: 3,
    variant: "handbag",
    tag: "Hot",
    description:
      "Cabin-sized weekender in wax-print ankara with full-grain leather trim, brass zip and a padded laptop sleeve. Every panel cut from a different bolt — no two are identical.",
    specs: [
      ["Material", "Wax-print cotton + leather"],
      ["Size", "45 × 30 × 20 cm"],
      ["Laptop sleeve", "Fits 14\""],
      ["Made in", "Yaba studio, Lagos"],
    ],
    reviews: [
      { name: "Tobi A.", stars: 5, text: "Survived two local trips and looks better each time. Aya's finishing is next level.", date: "Nov 2026" },
    ],
  },
  {
    id: "trail-runner",
    name: "Trail Runner Sneakers — 'Harmattan'",
    category: "Fashion",
    seller: "aya",
    price: 64000,
    rating: 4.7,
    reviewsCount: 205,
    sold: 780,
    addedDays: 9,
    variant: "sneaker",
    description:
      "Grippy trail runners with a breathable mesh upper and dust-sealed seams, made for harmattan mornings and rainy-season crossings alike.",
    specs: [
      ["Upper", "Engineered mesh + suede"],
      ["Sole", "High-abrasion rubber lugs"],
      ["Sizes", "38 – 46 (half sizes)"],
      ["Weight", "290 g (size 42)"],
    ],
    reviews: [
      { name: "Chike M.", stars: 5, text: "Ran three rainy-season routes in them. Grip and drainage are excellent.", date: "Sep 2026" },
    ],
  },
  {
    id: "adire-scarf",
    name: "Indigo Adire Scarf",
    category: "Fashion",
    seller: "aso",
    price: 22000,
    rating: 4.8,
    reviewsCount: 143,
    sold: 960,
    addedDays: 18,
    variant: "scarf",
    description:
      "Hand-drawn adire in deep indigo, resist-dyed by the aloko method in Kano. Soft pre-washed cotton that drapes beautifully and only gets richer with age.",
    specs: [
      ["Dye", "Natural indigo, aloko resist"],
      ["Fabric", "100% pre-washed cotton"],
      ["Size", "180 × 45 cm"],
      ["Care", "Hand wash cold, dry in shade"],
    ],
    reviews: [
      { name: "Kemi O.", stars: 5, text: "The indigo pattern is crisp and unique — I get asked about it everywhere.", date: "Oct 2026" },
    ],
  },
  {
    id: "ankara-fabric",
    name: "Premium Ankara Fabric — 6 yards",
    category: "Fashion",
    seller: "aso",
    price: 48000,
    rating: 4.7,
    reviewsCount: 310,
    sold: 1400,
    addedDays: 30,
    variant: "fabric",
    description:
      "Six yards of premium Dutch wax-print ankara with colour that survives decades of washing. Same bolts we have supplied tailors in Kano for eight years.",
    specs: [
      ["Length", "6 yards (5.5 m)"],
      ["Width", "140 cm"],
      ["Weight", "Premium Dutch wax"],
      ["Match", "Cut with full panel matching"],
    ],
    reviews: [
      { name: "Bisi R.", stars: 5, text: "Ordered for my mother's owambe — the tailor said the cloth is tailor-royal grade.", date: "Aug 2026" },
    ],
  },
  {
    id: "hydra-serum",
    name: "Naya Hydra Glow Serum 30ml",
    category: "Beauty",
    seller: "naya",
    price: 18500,
    rating: 4.9,
    reviewsCount: 342,
    sold: 1600,
    addedDays: 5,
    variant: "skincare",
    tag: "NAFDAC",
    description:
      "Lightweight hyaluronic serum with shea-derived ceramides, formulated for humid climates. Fragrance-free, non-comedogenic, and kind to deep skin tones.",
    specs: [
      ["Volume", "30 ml"],
      ["Key actives", "Hyaluronic acid, niacinamide"],
      ["Skin type", "All, incl. sensitive"],
      ["Registration", "NAFDAC verified"],
    ],
    reviews: [
      { name: "Ada E.", stars: 5, text: "Absorbs fast, no stickiness in the humidity. My tone is visibly even.", date: "Nov 2026" },
    ],
  },
  {
    id: "espresso-kit",
    name: "Brew House Espresso Kit",
    category: "Home & Living",
    seller: "ivoire",
    price: 96000,
    was: 128000,
    rating: 4.6,
    reviewsCount: 61,
    sold: 190,
    addedDays: 15,
    variant: "espresso",
    description:
      "Manual espresso maker, hand-built tamper and a burr grinder in one box. Café-grade shots without a machine, tested over a hundred kitchen counters.",
    specs: [
      ["Pressure", "9-bar manual"],
      ["Grinder", "38-step ceramic burr"],
      ["Capacity", "Double shot, 68g basket"],
      ["Warranty", "12 months"],
    ],
    reviews: [
      { name: "Femi B.", stars: 4, text: "Takes practice, but the shots are genuinely café quality once dialled in.", date: "Oct 2026" },
    ],
  },
  {
    id: "power-blender",
    name: "PowerBlend 1200W Blender",
    category: "Home & Living",
    seller: "ivoire",
    price: 89500,
    rating: 4.6,
    reviewsCount: 189,
    sold: 520,
    addedDays: 22,
    variant: "blender",
    description:
      "1200W copper-motor blender with hardened steel blades that turn tomatoes, pepper and wet akara corn into silk. Glass jar, dishwasher-safe.",
    specs: [
      ["Motor", "1200 W copper"],
      ["Jar", "2L borosilicate glass"],
      ["Speeds", "2 + pulse, 30 min timer"],
      ["Noise", "Dampened base"],
    ],
    reviews: [
      { name: "Ngozi I.", stars: 5, text: "Turns egusi smooth in under a minute. The glass jar feels premium.", date: "Sep 2026" },
    ],
  },
  {
    id: "brass-lamp",
    name: "Brass Desk Lamp — Benin Craft",
    category: "Home & Living",
    seller: "ivoire",
    price: 41000,
    was: 64000,
    rating: 4.8,
    reviewsCount: 77,
    sold: 260,
    addedDays: 8,
    variant: "lamp",
    tag: "Handmade",
    description:
      "Cast brass desk lamp made by Benin City metalworkers, finished by hand and wired for Nigerian 230V with a fabric-lined shade for warm, glare-free light.",
    specs: [
      ["Material", "Cast brass, cotton shade"],
      ["Height", "42 cm"],
      ["Bulb", "E27, 9W max included"],
      ["Finish", "Hand-burnished, unlacquered"],
    ],
    reviews: [
      { name: "Emeka J.", stars: 5, text: "It looks like an heirloom. The warm pool of light is perfect for evening reading.", date: "Nov 2026" },
    ],
  },
];

export const MOCK_ADDRESSES = [
  { id: "a1", label: "Home", line: "14 Adeniyi Jones, Ikeja, Lagos" },
  { id: "a2", label: "Office", line: "7 Kingsway Road, Ikoyi, Lagos" },
  { id: "a3", label: "Mum's place", line: "22 Wuse 2, Abuja" },
];

export const DELIVERY_OPTIONS = [
  { id: "d1", name: "Standard", eta: "3 – 5 working days", price: 3500 },
  { id: "d2", name: "Express", eta: "1 – 2 working days", price: 8000 },
  { id: "d3", name: "Same-day (Lagos & Abuja only)", eta: "Today, by 8pm", price: 12000 },
];

export const PAYMENT_OPTIONS = [
  { id: "p1", name: "Pay on delivery" },
  { id: "p2", name: "Card (simulated)" },
  { id: "p3", name: "Bank transfer (simulated)" },
];

export const ORDER_STAGES = [
  "Order confirmed",
  "Packed by vendor",
  "Dispatched",
  "Out for delivery",
  "Delivered",
];

export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

export const sellerById = (id: string) =>
  SELLERS.find((s) => s.id === id)!;

export const productById = (id: string) =>
  PRODUCTS.find((p) => p.id === id)!;