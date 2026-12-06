import { unstable_noStore } from "next/cache";
import { readFileSync, statSync } from "node:fs";
import { readDoc, writeDoc } from "@/lib/json-doc";
import { join } from "node:path";
import { engagements as defaultEngagements, faqs as defaultFaqs } from "@/lib/site";

export type NavItem = { label: string; href: string };
export type Social = { label: string; href: string };
export type Capability = { title: string; copy: string };
export type Engagement = { title: string; copy: string; detail: string };
export type Faq = { q: string; a: string };
export type Project = {
  title: string;
  slug: string;
  discipline: string;
  summary: string;
  body: string;
  image: string;
  video: string;
  mockup: boolean;
};

export function projectSlug(title: string, fallback: string) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return slug || fallback;
}

export type Settings = {
  name: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  whatsapp: string;
  location: string;

  eyebrow: string;
  heroTitle: string;
  heroLede: string;
  heroImage: string;
  heroVideo: string;

  workTitle: string;
  workNote: string;

  studioTitle: string;
  studioBody: string;
  studioImage: string;
  studioImages: string[];

  capabilitiesIntro: string;
  capabilities: Capability[];

  engagementsIntro: string;
  engagements: Engagement[];
  faqsIntro: string;
  faqs: Faq[];

  ctaTitle: string;
  ctaNote: string;

  projects: Project[];
 maintenance: boolean;
  nav: NavItem[];
  socials: Social[];
};

const FILE = join(process.cwd(), "data", "site.json");

const defaultCapabilities: Capability[] = [
  {
    title: "Brand systems",
    copy: "Identity, art direction and typography built as a coherent system — not a logo and a colour swatch.",
  },
  {
    title: "Web experiences",
    copy: "Editorial websites designed and engineered in equal measure, from first sketch to production build.",
  },
  {
    title: "Product interfaces",
    copy: "Clear, considered interfaces for products that people return to — flows, states and design systems that hold up.",
  },
  {
    title: "E-commerce",
    copy: "Storefronts that treat the buying experience as part of the brand, engineered for speed and conversion.",
  },
  {
    title: "Motion & interaction",
    copy: "Purposeful movement, restrained transitions and detail that rewards attention without demanding it.",
  },
  {
    title: "Platforms & portals",
    copy: "Content-managed platforms, client portals and dashboards built on a foundation that can grow.",
  },
];

const defaultProjects: Project[] = [
  {
    title: "Atlas",
    slug: "atlas",
    body: "",
    discipline: "Brand system · Platform",
    summary:
      "A complete identity system — wordmark, type scale, tokens and components — proving one language can hold a brand across web and product.",
    image: "",
    video: "",
    mockup: false,
  },
  {
    title: "Kiln",
    slug: "kiln",
    body: "",
    discipline: "E-commerce · Art direction",
    summary:
      "A storefront where product storytelling sets the buying pace: photography, editorial spacing and a checkout that stays out of the way.",
    image: "",
    video: "",
    mockup: false,
  },
  {
    title: "Morrow",
    slug: "morrow",
    body: "",
    discipline: "Product design · Design system",
    summary:
      "A dense product interface made legible — hierarchy, empty states, form behaviour and accessibility treated as part of the visual design.",
    image: "",
    video: "",
    mockup: false,
  },
  {
    title: "Vessel",
    slug: "vessel",
    body: "",
    discipline: "Web experience · Motion",
    summary:
      "An editorial site built on typographic scale, deliberate pacing and motion that confirms a decision rather than performs for attention.",
    image: "",
    video: "",
    mockup: false,
  },
];

export const DEFAULT_SETTINGS: Settings = {
  name: "Khalifa!!",
  tagline: "Digital experiences. Engineered with intention.",
  description:
    "Khalifa!! is an independent digital studio designing and engineering premium websites, product interfaces and brand systems.",
  email: "hello@khalifa.studio",
  phone: "",
  whatsapp: "",
  location: "Independent · Working worldwide",

  eyebrow: "Khalifa!! — Independent digital studio",
  heroTitle: "Digital experiences,\nengineered with\nintention.",
  heroLede:
    "We design and build premium websites, product interfaces and digital identities for brands that take their presence seriously.",
  heroImage: "",
  heroVideo: "",

  workTitle: "Work that earns\nits place.",
  workNote: "Self-initiated projects across brand, product and web.",

  studioTitle: "A small studio with an outsized standard.",
  studioBody:
    "Khalifa!! is an independent digital studio designing and engineering websites and digital products. We work where editorial design meets precise front-end engineering — building experiences that feel considered, move beautifully and perform properly.\n\nWe take on a focused number of projects, working directly with the people who own the outcome. No layers of account management, no work that exists only in a presentation deck. Just a tight team, a clear process and a high standard applied from the first sketch to the final build.",
  studioImage: "",
  studioImages: [],

  capabilitiesIntro:
    "Six disciplines, one continuous process — from positioning and identity through to interface design and production engineering.",
  capabilities: defaultCapabilities,

  engagementsIntro:
    "Most work starts as one of these. If your project sits between them, say so — the shape is decided with you, not for you.",
  engagements: defaultEngagements,
  faqsIntro: "The questions that come up most often, answered plainly.",
  faqs: defaultFaqs,

  ctaTitle: "Let's make something deliberate.",
  ctaNote:
    "Tell us what you are building, who it is for and when it needs to exist. We reply to every serious enquiry personally, usually within two working days.",

  projects: defaultProjects,
 maintenance: false,
  nav: [
    { label: "Studio", href: "#studio" },
    { label: "Work", href: "#work" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Process", href: "#process" },
  ],
  socials: [],
};

function clean(value: unknown, fallback: string, max = 600): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim().slice(0, max);
  return trimmed || fallback;
}

function optional(value: unknown, max = 600): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

const STUDIO_SLOTS = 8;

// Slots are fixed-length so an image stays in the slot it was uploaded to.
function normaliseImages(raw: unknown, legacy?: unknown): string[] {
  const list = Array.isArray(raw) ? raw : [];
  const slots = Array.from({ length: STUDIO_SLOTS }, (_, i) => {
    const item = list[i];
    return typeof item === "string" ? item.trim().slice(0, 300) : "";
  });
  const legacyPath = typeof legacy === "string" ? legacy.trim() : "";
  if (legacyPath && !slots.includes(legacyPath)) {
    const free = slots.indexOf("");
    if (free >= 0) slots[free] = legacyPath;
  }
  return slots;
}

function normaliseNav(raw: unknown): NavItem[] {
  if (!Array.isArray(raw)) return DEFAULT_SETTINGS.nav;
  const items = raw
    .filter(
      (item): item is NavItem =>
        !!item &&
        typeof item.label === "string" &&
        typeof item.href === "string" &&
        item.label.trim().length > 0 &&
        item.href.trim().length > 0,
    )
    .slice(0, 8)
    .map((item) => ({
      label: item.label.trim().slice(0, 40),
      href: item.href.trim().slice(0, 160),
    }));
  return items.length > 0 ? items : DEFAULT_SETTINGS.nav;
}

function normaliseSocials(raw: unknown): Social[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is Social =>
        !!item &&
        typeof item.label === "string" &&
        typeof item.href === "string" &&
        item.label.trim().length > 0 &&
        item.href.trim().length > 0,
    )
    .slice(0, 6)
    .map((item) => ({
      label: item.label.trim().slice(0, 30),
      href: item.href.trim().slice(0, 200),
    }));
}

function normaliseCapabilities(raw: unknown): Capability[] {
  if (!Array.isArray(raw) || raw.length === 0) return DEFAULT_SETTINGS.capabilities;
  const items = raw
    .filter(
      (item): item is Capability =>
        !!item && typeof item.title === "string" && typeof item.copy === "string",
    )
    .slice(0, 6)
    .map((item) => ({
      title: clean(item.title, "Capability", 60),
      copy: clean(item.copy, "", 400),
    }));
  return items.length > 0 ? items : DEFAULT_SETTINGS.capabilities;
}

function normaliseProjects(raw: unknown): Project[] {
  if (!Array.isArray(raw) || raw.length === 0) return DEFAULT_SETTINGS.projects;
  return raw
    .filter((item): item is Project => !!item && typeof item.title === "string")
    .slice(0, 4)
    .map((item, index) => {
      const title = clean(item.title, "Untitled", 80);
      return {
        title,
        slug: optional(item.slug, 60) || projectSlug(title, `project-${index + 1}`),
        discipline: clean(item.discipline, "", 120),
        summary: clean(item.summary, "", 400),
        body: clean(item.body, "", 4000),
        image: optional(item.image, 300),
        video: optional(item.video, 300),
        mockup: item.mockup === true,
      };
    });
}

function normaliseEngagements(raw: unknown): Engagement[] {
  if (!Array.isArray(raw) || raw.length === 0) return DEFAULT_SETTINGS.engagements;
  const items = raw
    .filter(
      (item): item is Engagement =>
        !!item && typeof item.title === "string" && typeof item.copy === "string",
    )
    .slice(0, 4)
    .map((item) => ({
      title: clean(item.title, "Engagement", 80),
      copy: clean(item.copy, "", 600),
      detail: optional(item.detail, 80),
    }));
  return items.length > 0 ? items : DEFAULT_SETTINGS.engagements;
}

function normaliseFaqs(raw: unknown): Faq[] {
  if (!Array.isArray(raw) || raw.length === 0) return DEFAULT_SETTINGS.faqs;
  const items = raw
    .filter(
      (item): item is Faq =>
        !!item && typeof item.q === "string" && typeof item.a === "string",
    )
    .slice(0, 8)
    .map((item) => ({
      q: clean(item.q, "Question", 200),
      a: clean(item.a, "", 1200),
    }));
  return items.length > 0 ? items : DEFAULT_SETTINGS.faqs;
}

function normalise(raw: unknown): Settings {
  const data = (raw ?? {}) as Partial<Settings>;
  return {
    name: clean(data.name, DEFAULT_SETTINGS.name, 80),
    tagline: clean(data.tagline, DEFAULT_SETTINGS.tagline, 160),
    description: clean(data.description, DEFAULT_SETTINGS.description, 400),
    email: clean(data.email, DEFAULT_SETTINGS.email, 160),
    phone: optional(data.phone, 60),
    whatsapp: optional(data.whatsapp, 60),
    location: clean(data.location, DEFAULT_SETTINGS.location, 120),

    eyebrow: clean(data.eyebrow, DEFAULT_SETTINGS.eyebrow, 120),
    heroTitle: clean(data.heroTitle, DEFAULT_SETTINGS.heroTitle, 240),
    heroLede: clean(data.heroLede, DEFAULT_SETTINGS.heroLede, 400),
    heroImage: optional(data.heroImage, 300),
    heroVideo: optional(data.heroVideo, 300),

    workTitle: clean(data.workTitle, DEFAULT_SETTINGS.workTitle, 160),
    workNote: optional(data.workNote, 300),

    studioTitle: clean(data.studioTitle, DEFAULT_SETTINGS.studioTitle, 200),
    studioBody: clean(data.studioBody, DEFAULT_SETTINGS.studioBody, 2000),
    studioImage: optional(data.studioImage, 300),
    studioImages: normaliseImages(data.studioImages, data.studioImage),

    capabilitiesIntro: clean(
      data.capabilitiesIntro,
      DEFAULT_SETTINGS.capabilitiesIntro,
      400,
    ),
    capabilities: normaliseCapabilities(data.capabilities),

    engagementsIntro: clean(
      data.engagementsIntro,
      DEFAULT_SETTINGS.engagementsIntro,
      400,
    ),
    engagements: normaliseEngagements(data.engagements),
    faqsIntro: clean(data.faqsIntro, DEFAULT_SETTINGS.faqsIntro, 300),
    faqs: normaliseFaqs(data.faqs),

    ctaTitle: clean(data.ctaTitle, DEFAULT_SETTINGS.ctaTitle, 160),
    ctaNote: clean(data.ctaNote, DEFAULT_SETTINGS.ctaNote, 400),

    projects: normaliseProjects(data.projects),
 maintenance: data.maintenance === true,
    nav: normaliseNav(data.nav),
    socials: normaliseSocials(data.socials),
  };
}

let cache: Settings | null = null;

function local(): Settings {
  try {
    return normalise(JSON.parse(readFileSync(FILE, "utf8")));
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/** Sync read for components already inside a rendered tree. */
export function getSettings(): Settings {
  return cache ?? local();
}

/** Pull the latest settings (Vercel Blob in production) into the cache. */
export async function refreshSettings(): Promise<Settings> {
  // Admin edits must appear on the public site immediately, so every route
  // that renders settings re-renders per request instead of serving a
  // build-time snapshot.
  unstable_noStore();
  const data = await readDoc<unknown>("site.json", () => null);
  cache = data ? normalise(data) : local();
  return cache;
}

export function saveSettings(input: Partial<Settings>): Settings {
  const next = normalise({ ...getSettings(), ...input });
  cache = next;
  return next;
}

/** Save and persist to Vercel Blob (plus a best-effort local mirror). */
export async function saveSettingsSynced(input: Partial<Settings>): Promise<Settings> {
  const next = saveSettings(input);
  await writeDoc("site.json", next);
  return next;
}

export function settingsUpdatedAt(): Date | null {
  try {
    return statSync(FILE).mtime;
  } catch {
    return null;
  }
}
