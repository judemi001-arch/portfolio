export type ArtKind = "skewers" | "bowl" | "plated" | "drink" | "dessert" | "soup";

export type MenuItem = {
  id: string;
  name: string;
  cat: string;
  note: string;
  desc: string;
  price: number;
  art: ArtKind;
  hue: [string, string];
  tags: string[];
  spice: 0 | 1 | 2 | 3;
  pairs: string;
};

export const CATS = ["Starters", "Grills", "Swallow & Soups", "Drinks", "Desserts"] as const;

export const MENU: MenuItem[] = [
  {
    id: "suya-skirt", name: "Charred suya skirt", cat: "Starters", art: "skewers",
    note: "Yaji spice, red onion, lime", price: 6500,
    desc: "Thin-cut skirt beef pressed over white charcoal, dusted with our house yaji and finished with raw red onion and lime. Served with dodo on the side.",
    hue: ["#3a1d0f", "#7c2d12"], tags: ["Signature", "Gluten free"], spice: 2,
    pairs: "Chapman, large",
  },
  {
    id: "snail", name: "Peppered snail skewers", cat: "Starters", art: "skewers",
    note: "Scent leaf, palm-oil butter", price: 8000,
    desc: "Giant land snails, slow-simmered then glazed in scotch bonnet and palm oil, grilled with scent leaf. Plated with charred spring onion.",
    hue: ["#4a2c0a", "#92400e"], tags: ["Chef's pick"], spice: 3,
    pairs: "Zobo spritz",
  },
  {
    id: "moimoi", name: "Moi moi, steamed", cat: "Starters", art: "bowl",
    note: "Keke of processed beans, pepper, egg", price: 4500,
    desc: "A silken steamed pudding of beans and peppers wrapped in leaf. Light, savoury and quietly Nigerian.",
    hue: ["#7c5a12", "#ca8a04"], tags: ["Vegetarian"], spice: 1,
    pairs: "Kulikuli",
  },
  {
    id: "pepper-snail-soup", name: "Small pepper, big table", cat: "Grills", art: "plated",
    note: "Grilled tilapia, obiwhiobewu", price: 14500,
    desc: "Whole tilapia grilled over hardwood, basted with obiwhiobewu pepper sauce and served with boiled yam paddles and garden egg salad.",
    hue: ["#14532d", "#166534"], tags: ["Signature", "Gluten free"], spice: 3,
    pairs: "Chapman, large",
  },
  {
    id: "asun", name: "Asun, smoked goat", cat: "Grills", art: "skewers",
    note: "Ibadan-style, scotch bonnet", price: 9500,
    desc: "Goat cubes marinated overnight, smoked over hardwood and finished on the grill with peppers and onions.",
    hue: ["#431407", "#9a3412"], tags: ["Smoky"], spice: 3,
    pairs: "Ofada porter",
  },
  {
    id: "chicken", name: "Fire chicken, half", cat: "Grills", art: "plated",
    note: "Yaji glaze, burnt lime", price: 11000,
    desc: "Free-range chicken brined in buttermilk, grilled hard and glazed with honeyed yaji. Served with burnt-lime jollof.",
    hue: ["#78350f", "#b45309"], tags: ["Gluten free"], spice: 1,
    pairs: "Chapman, large",
  },
  {
    id: "ofada", name: "Ofada rice & ayamase", cat: "Swallow & Soups", art: "bowl",
    note: "Locally milled peppers, bleek", price: 8500,
    desc: "Unpolished ofada rice under ayamase sauce — a deep, green pepper stew with assorted meats and bleek. Served in the raw rice bowl.",
    hue: ["#14532d", "#3f6212"], tags: ["Signature"], spice: 2,
    pairs: "Zobo spritz",
  },
  {
    id: "egusi", name: "Egusi & pounded yam", cat: "Swallow & Soups", art: "soup",
    note: "Spinach, stockfish, goat", price: 9000,
    desc: "Melon-seed soup rich with stockfish and goat, served with hand-pounded yam and a side of bitterleaf.",
    hue: ["#3f6212", "#65a30d"], tags: ["House favourite"], spice: 1,
    pairs: "Ofada porter",
  },
  {
    id: "jollof", name: "Party jollof, table pot", cat: "Swallow & Soups", art: "bowl",
    note: "Smoked base, grilled prawns", price: 12000,
    desc: "The long-grain jollof we cook for our own owambe — smoky, tomato-deep, served from a table pot with grilled prawns.",
    hue: ["#7f1d1d", "#c2410c"], tags: ["For two"], spice: 2,
    pairs: "Chapman, large",
  },
  {
    id: "zobo", name: "Zobo spritz", cat: "Drinks", art: "drink",
    note: "Hibiscus, ginger, lime", price: 3500,
    desc: "House zobo reduced with ginger and clove, lengthened with soda and poured over ice with a lime fan.",
    hue: ["#831843", "#9f1239"], tags: ["Non-alcoholic"], spice: 0,
    pairs: "Puff-puff flight",
  },
  {
    id: "kulikuli", name: "Kulikuli fizz", cat: "Drinks", art: "drink",
    note: "Baobab fruit, honey, sparkling", price: 4000,
    desc: "Baobab-fruit sorrel brightened with honey and top-pressed — our house aperitif, no alcohol required.",
    hue: ["#9a3412", "#dc2626"], tags: ["Non-alcoholic"], spice: 0,
    pairs: "Moi moi",
  },
  {
    id: "puffpuff", name: "Puff-puff flight", cat: "Desserts", art: "dessert",
    note: "Twelve pieces, honey dip", price: 4500,
    desc: "Warm puff-puff fried to order, dusted in cinnamon sugar, with a pot of akara honey for dipping.",
    hue: ["#78350f", "#d97706"], tags: ["Sweet"], spice: 0,
    pairs: "Zobo spritz",
  },
  {
    id: "coconut", name: "Coconut & chin chin terrine", cat: "Desserts", art: "dessert",
    note: "Toasted coconut, condensed milk", price: 5000,
    desc: "A chilled terrine of coconut and chin chin crumb layered with sweetened condensed cream, finished with toasted coconut.",
    hue: ["#713f12", "#a16207"], tags: ["Sweet"], spice: 0,
    pairs: "Kulikuli fizz",
  },
];

export const SIGNATURE_IDS = ["suya-skirt", "pepper-snail-soup", "ofada"];

export const TESTIMONIALS = [
  { q: "The suya at Eko Grill is the closest Lagos gets to a pilgrimage. Book early — the courtyard fills by 7.", n: "Adaeze N., culinary writer" },
  { q: "We hosted our engagement dinner in the courtyard. Twelve tables, one fire, zero notes we didn't love.", n: "Mr & Mrs Adebayo" },
  { q: "Chef's table was the best meal of my year. Every plate arrived hot, every plate had a story.", n: "Tunde O., regular since 2020" },
];

export const HOURS = [
  ["Tue – Thu", "16:00 – 23:00"],
  ["Fri – Sat", "12:00 – late"],
  ["Sunday", "13:00 – 22:00"],
  ["Monday", "Closed — market day"],
] as const;

export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;