export type Option<T extends string = string> = {
  value: T;
  label: string;
  note?: string;
};

export type WebsiteStyle =
  | "clean"
  | "luxury"
  | "editorial"
  | "corporate"
  | "modern"
  | "bold"
  | "cinematic"
  | "playful"
  | "futuristic";

export type PaletteId =
  | "charcoal-cream"
  | "black-gold"
  | "forest-ivory"
  | "navy-white"
  | "terracotta-beige"
  | "pastel"
  | "bold";

export type TypographyId = "serif-sans" | "soft-sans" | "mono-sans" | "sans-mono" | "grand-serif";
export type HeroId = "centred" | "split" | "editorial" | "image-led" | "full-width" | "asymmetric";
export type NavId = "classic" | "centred" | "underline" | "boxed";
export type ButtonId = "sharp" | "rounded" | "pill" | "outline";
export type ArrangementId = "classic" | "impact" | "story";
export type DeviceId = "desktop" | "tablet" | "mobile";

export const WEBSITE_STYLES: Option<WebsiteStyle>[] = [
  { value: "clean", label: "Clean & minimal" },
  { value: "luxury", label: "Luxury" },
  { value: "editorial", label: "Editorial" },
  { value: "corporate", label: "Corporate" },
  { value: "modern", label: "Modern" },
  { value: "bold", label: "Bold & graphic" },
  { value: "cinematic", label: "Dark & cinematic" },
  { value: "playful", label: "Playful" },
  { value: "futuristic", label: "Futuristic" },
];

export const PALETTES: (Option<PaletteId> & { colors: [string, string, string, string, string] })[] = [
  { value: "charcoal-cream", label: "Charcoal & warm cream", colors: ["#efe9db", "#26241f", "#e5ddcb", "#6f6a5c", "#c0562f"] },
  { value: "black-gold", label: "Black & gold", colors: ["#121212", "#f0e6d2", "#1c1a16", "#9a917d", "#c9a227"] },
  { value: "forest-ivory", label: "Forest green & ivory", colors: ["#f4f0e4", "#1d3527", "#e6dfcd", "#5f6f5d", "#2e5c3f"] },
  { value: "navy-white", label: "Navy & white", colors: ["#ffffff", "#0f2540", "#e9edf3", "#5c6f85", "#1d4e89"] },
  { value: "terracotta-beige", label: "Terracotta & beige", colors: ["#f1e7d8", "#5c3a28", "#e4d5c0", "#93765c", "#b85c38"] },
  { value: "pastel", label: "Pastel combination", colors: ["#fdf6f0", "#52414e", "#f6e4ec", "#a08a9b", "#d98aa6"] },
  { value: "bold", label: "Bold contemporary", colors: ["#f2f2ee", "#141414", "#e0e0d8", "#6e6e66", "#ff4d2e"] },
];

export const TYPOGRAPHY: Option<TypographyId>[] = [
  { value: "serif-sans", label: "Serif headings, simple text" },
  { value: "soft-sans", label: "Soft serif headings" },
  { value: "mono-sans", label: "Typewriter-style text" },
  { value: "sans-mono", label: "Modern sans, mono details" },
  { value: "grand-serif", label: "Elegant big-serif feel" },
];

export const HEROES: Option<HeroId>[] = [
  { value: "centred", label: "Headline in the middle" },
  { value: "split", label: "Text beside an image" },
  { value: "editorial", label: "Big text headline" },
  { value: "image-led", label: "Large photo background" },
  { value: "full-width", label: "Full-width headline" },
  { value: "asymmetric", label: "Off-centre layout" },
];

export const NAVS: Option<NavId>[] = [
  { value: "classic", label: "Standard bar" },
  { value: "centred", label: "Logo in the middle" },
  { value: "underline", label: "Simple underline links" },
  { value: "boxed", label: "Boxed with borders" },
];

export const BUTTONS: Option<ButtonId>[] = [
  { value: "sharp", label: "Square corners" },
  { value: "rounded", label: "Soft corners" },
  { value: "pill", label: "Pill shape" },
  { value: "outline", label: "Outlined" },
];

export const ARRANGEMENTS: Option<ArrangementId>[] = [
  { value: "classic", label: "Standard order" },
  { value: "impact", label: "Bold statement first" },
  { value: "story", label: "Story first" },
];

export const DEVICES: Option<DeviceId>[] = [
  { value: "desktop", label: "Desktop" },
  { value: "tablet", label: "Tablet" },
  { value: "mobile", label: "Mobile" },
];

/** Showcase categories, reused for the handoff. */
export const CATEGORY_OPTIONS: Option[] = [
  { value: "E-commerce store", label: "E-commerce store" },
  { value: "Business website", label: "Single-page business" },
  { value: "Marketplace", label: "Marketplace" },
  { value: "Corporate website", label: "Corporate" },
  { value: "SaaS / web app", label: "SaaS / web app" },
  { value: "Restaurant website", label: "Restaurant" },
  { value: "Creative portfolio", label: "Creative portfolio" },
];

export type DesignPrefs = {
  category: string;
  style: WebsiteStyle;
  palette: PaletteId;
  typography: TypographyId;
  hero: HeroId;
  nav: NavId;
  buttons: ButtonId;
  arrangement: ArrangementId;
};

export const DEFAULT_PREFS: DesignPrefs = {
  category: "Business website",
  style: "clean",
  palette: "charcoal-cream",
  typography: "serif-sans",
  hero: "split",
  nav: "classic",
  buttons: "rounded",
  arrangement: "classic",
};

const LABELS: Record<string, (id: string) => string> = {
  style: (id) => WEBSITE_STYLES.find((o) => o.value === id)?.label ?? id,
  palette: (id) => PALETTES.find((o) => o.value === id)?.label ?? id,
  typography: (id) => TYPOGRAPHY.find((o) => o.value === id)?.label ?? id,
  hero: (id) => HEROES.find((o) => o.value === id)?.label ?? id,
  nav: (id) => NAVS.find((o) => o.value === id)?.label ?? id,
  buttons: (id) => BUTTONS.find((o) => o.value === id)?.label ?? id,
  arrangement: (id) => ARRANGEMENTS.find((o) => o.value === id)?.label ?? id,
};

export function prefsSummary(prefs: DesignPrefs): string[] {
  return [
    `Website type: ${prefs.category}`,
    `Style: ${LABELS.style(prefs.style)}`,
    `Palette: ${LABELS.palette(prefs.palette)}`,
    `Typography: ${LABELS.typography(prefs.typography)}`,
    `Hero layout: ${LABELS.hero(prefs.hero)}`,
    `Navigation: ${LABELS.nav(prefs.nav)}`,
    `Buttons: ${LABELS.buttons(prefs.buttons)}`,
    `Sections: ${LABELS.arrangement(prefs.arrangement)}`,
  ];
}

export function prefsHref(prefs: DesignPrefs): string {
  const params = new URLSearchParams({
    source: "playground",
    category: prefs.category,
    style: LABELS.style(prefs.style),
    palette: LABELS.palette(prefs.palette),
    typography: LABELS.typography(prefs.typography),
    hero: LABELS.hero(prefs.hero),
    nav: LABELS.nav(prefs.nav),
    buttons: LABELS.buttons(prefs.buttons),
    sections: LABELS.arrangement(prefs.arrangement),
  });
  return `/start?${params.toString()}`;
}