export type ShowcaseCategory = {
  slug: string;
  label: string;
  title: string;
  description: string;
  brand: string;
  swatch: [string, string, string];
  font: "serif" | "soft" | "sans" | "mono";
};

export const SHOWCASE_CATEGORIES: ShowcaseCategory[] = [
  {
    slug: "ecommerce",
    label: "Food marketplace",
    title: "Delivery storefront",
    description:
      "A Chopify-style food market: dish catalogue, vendors, cart and favourites — Lagos chops delivered.",
    brand: "Chopify",
    swatch: ["#fff4ea", "#ff5a00", "#8a2600"],
    font: "sans",
  },
  {
    slug: "business",
    label: "Single-page business",
    title: "Landing page",
    description:
      "One focused page that introduces a business, sells its services and turns visitors into enquiries.",
    brand: "Falade & Partners",
    swatch: ["#12314f", "#ffffff", "#c8a24b"],
    font: "sans",
  },
  {
    slug: "marketplace",
    label: "Marketplace",
    title: "Multi-vendor platform",
    description:
      "Category discovery, vendor storefronts and trending deals — a ọjà that makes a crowded market navigable.",
    brand: "Ọjà",
    swatch: ["#0e2a1c", "#ff8a00", "#2ec27e"],
    font: "sans",
  },
  {
    slug: "corporate",
    label: "Corporate",
    title: "Business website",
    description:
      "Divisions, figures and featured work presented with the restraint a serious organisation asks for.",
    brand: "Harmattan Group",
    swatch: ["#0f1c2e", "#8fa7c4", "#c9d6e8"],
    font: "serif",
  },
  {
    slug: "saas",
    label: "SaaS / web app",
    title: "Product presentation",
    description:
      "Feature story, dashboard preview and pricing — the language of a product people subscribe to.",
    brand: "Fluxboard",
    swatch: ["#0b0d17", "#6e6bff", "#22d3ee"],
    font: "sans",
  },
  {
    slug: "restaurant",
    label: "Industry-specific",
    title: "Restaurant",
    description:
      "Menu highlights, atmosphere and reservations — a table's worth of detail in one scroll.",
    brand: "Eko Grill",
    swatch: ["#14251c", "#d9a441", "#efe3cd"],
    font: "serif",
  },
  {
    slug: "portfolio",
    label: "Creative portfolio",
    title: "Studio portfolio",
    description:
      "Oversized type, selected work and capabilities — a portfolio with a point of view.",
    brand: "Studio Ọ̀nà",
    swatch: ["#111111", "#d7ff3e", "#f4f1ea"],
    font: "mono",
  },
  {
    slug: "realestate",
    label: "Real estate",
    title: "Property listings",
    description:
      "Listings, agents and valuations — a property platform that feels as trustworthy as it looks.",
    brand: "Harmattan Realty",
    swatch: ["#f7f4ec", "#1f4e3d", "#e9b44c"],
    font: "serif",
  },
  {
    slug: "crypto",
    label: "Crypto investment",
    title: "Investment platform",
    description:
      "Markets, portfolio tracking and onboarding — crypto made simple for a Nigerian audience.",
    brand: "Maracoin",
    swatch: ["#0b0e1a", "#22d3ee", "#6e6bff"],
    font: "sans",
  },
  {
    slug: "fashion",
    label: "Fashion & lifestyle",
    title: "Editorial commerce",
    description:
      "A premium fashion storefront: editorial browsing, variants, wishlist and a polished checkout — commerce with a house style.",
    brand: "Atelier Nōir",
    swatch: ["#f5f2ec", "#1c1a17", "#b08d57"],
    font: "serif",
  },
];

export function findCategory(slug: string): ShowcaseCategory | undefined {
  return SHOWCASE_CATEGORIES.find((c) => c.slug === slug);
}

/** Link into the existing configurator, carrying a reference. */
export function buildCtaHref(category: ShowcaseCategory, source: string) {
  const params = new URLSearchParams({
    category: category.label,
    reference: `${category.brand} (${category.title})`,
    source,
  });
  return `/start?${params.toString()}`;
}