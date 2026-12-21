
import { unstable_noStore } from "next/cache";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { docUpdatedAt, mutateDoc, readDoc } from "@/lib/json-doc";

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
  /** How long a first reply takes, e.g. "two working days". */
  replyTime: string;

  projects: Project[];
  maintenance: boolean;
  nav: NavItem[];
  socials: Social[];
};

const FILE = join(process.cwd(), "data", "site.json");

const defaultCapabilities: Capability[] = [
  {
    title: "Business websites",
    copy: "Websites that explain what your business offers, answer customers' questions and make it easy to get in touch. We handle the page structure, visual design and development.",
  },
  {
    title: "Web applications",
    copy: "Custom software that runs in the browser, from customer-facing platforms to internal business tools. We build the screens, features and workflows around the actual requirements.",
  },
  {
    title: "Online stores",
    copy: "E-commerce websites with product listings, categories, shopping carts and checkout flows. We focus on making it straightforward for customers to find and buy what they need.",
  },
  {
    title: "Brand identity",
    copy: "Logo design, typography, colour selection and visual guidelines. The result is a consistent identity that can be used across your website, documents and other business materials.",
  },
  {
    title: "Portals & dashboards",
    copy: "Secure areas where customers, staff or administrators can sign in, view information and complete tasks. Features are planned around the people who will use them.",
  },
  {
    title: "Animation & interaction",
    copy: "Page transitions, scrolling effects and interactive elements that respond to visitors. Every effect should support the experience without slowing the site down or getting in the way.",
  },
];

const defaultEngagements: Engagement[] = [
  {
    title: "Website design & development",
    copy: "A complete website for your business, including page planning, visual design, responsive development and launch. Suitable for businesses that need to explain their services, show their work and receive enquiries online.",
    detail: "Typical timeline: 4–8 weeks",
  },
  {
    title: "Custom web applications",
    copy: "A web-based product built around your business requirements. This can include user accounts, dashboards, forms, payments, administrative tools and other features your users need.",
    detail: "Typical timeline: 6–12 weeks",
  },
  {
    title: "Brand identity design",
    copy: "A complete visual identity for a new or existing business. Depending on the brief, this can include a logo, typography, colour palette and guidelines for using the identity.",
    detail: "Typical timeline: 3–6 weeks",
  },
];

const defaultFaqs: Faq[] = [
  {
    q: "How do I start a project?",
    a: "Use the enquiry form to tell us about your business, what you want built and what you need it to achieve. We'll review your message and usually respond within two working days. If the project is a good fit, we'll discuss the requirements and prepare a proposal.",
  },
  {
    q: "What information do you need before starting?",
    a: "We'll need to understand your business, who the project is for and what it needs to do. Any existing logo, text, images or examples you can share will also help. You don't need to have everything prepared before contacting us.",
  },
  {
    q: "Will I be able to manage the website myself?",
    a: "Where content management is included in the agreed scope, you'll be able to update the relevant text, images or other content yourself. We'll explain exactly what you can manage and demonstrate how to use it before handover.",
  },
  {
    q: "How much will my project cost?",
    a: "The cost depends on the size of the project, the features required and the amount of design and development involved. After discussing your requirements, we'll send you a proposal setting out the work, price and expected delivery period.",
  },
  {
    q: "What happens when the project is finished?",
    a: "We'll test the agreed features, prepare the project for launch and provide the handover information. If you need help after launch, we can discuss maintenance, technical support or additional development separately.",
  },
];

const defaultProjects: Project[] = [
  {
    title: "Business Platform",
    slug: "atlas",
    body: "",
    discipline: "Brand identity · Web platform",
    summary:
      "A business platform concept combining a visual identity with a website and product interface. The project explores how the same branding can be applied consistently across different parts of a product.",
    image: "",
    video: "",
    mockup: false,
  },
  {
    title: "Online Store",
    slug: "kiln",
    body: "",
    discipline: "E-commerce · Website development",
    summary:
      "An online shop concept with product categories, product pages and a shopping experience designed to help customers browse a catalogue and complete an order.",
    image: "",
    video: "",
    mockup: false,
  },
  {
    title: "Management Dashboard",
    slug: "morrow",
    body: "",
    discipline: "Web application · Interface design",
    summary:
      "A dashboard concept for presenting business information in one place. The interface focuses on readable data, clear navigation and controls for common tasks.",
    image: "",
    video: "",
    mockup: false,
  },
  {
    title: "Editorial Website",
    slug: "vessel",
    body: "",
    discipline: "Website design · Editorial layout",
    summary:
      "An editorial website concept built around articles and visual content, using strong typography, structured page layouts and responsive image presentation.",
    image: "",
    video: "",
    mockup: false,
  },
];

export const DEFAULT_SETTINGS: Settings = {
  name: "khalifa!",
  tagline: "Independent web design & development studio",
  description:
    "khalifa! is an independent studio designing and developing business websites, online stores and web applications.",
  email: "hello@khalifa.studio",
  phone: "",
  whatsapp: "2348038273488",
  location: "Independent · Working worldwide",

  eyebrow: "khalifa! · Independent digital studio",
  heroTitle: "Websites and software,\nbuilt to do their job.",
  heroLede:
    "We design and develop business websites, online stores and web applications. From the first design to the working product, the work is handled by one studio.",
  heroImage: "",
  heroVideo: "",

  workTitle: "A look at the\nwork we've done.",
  workNote: "A selection of website, identity and application concepts.",

  studioTitle: "A small studio, involved in every detail.",
  studioBody:
    "khalifa! is an independent digital studio focused on website design, software development and digital products. We take projects from the initial idea through design, development and launch, keeping the process under one roof.\n\nYou work directly with the people doing the work. We discuss the requirements, explain the decisions and keep you involved as the project develops. No unnecessary layers between you and the work, and no features added just to make a project look more complicated.",
  studioImage: "",
  studioImages: [],

  capabilitiesIntro:
    "We handle both the design and the development. That means you can bring us a business website, an online store or a more complex application without having to coordinate separate teams.",
  capabilities: defaultCapabilities,

  engagementsIntro:
    "You can commission a complete website, a custom application or an identity for your business. If you need more than one, we can plan the work as a single project.",
  engagements: defaultEngagements,

  faqsIntro:
    "Straight answers to common questions about projects, pricing and delivery.",
  faqs: defaultFaqs,

  ctaTitle: "Let's discuss your project.",
  ctaNote:
    "Tell us what your business does, what you want to build and what the finished result needs to achieve. We'll review your enquiry and get back to you personally.",
  replyTime: "two working days",

  projects: defaultProjects,
  maintenance: false,

  nav: [
    { label: "Work", href: "#work" },
    { label: "Studio", href: "#studio" },
    { label: "Services", href: "#capabilities" },
    { label: "Process", href: "#process" },
  ],

  socials: [
    {
      label: "whatsapp",
      href: "https://wa.me/2348038273488",
    },
  ],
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
  if (!Array.isArray(raw) || raw.length === 0) {
    return DEFAULT_SETTINGS.capabilities;
  }

  const items = raw
    .filter(
      (item): item is Capability =>
        !!item &&
        typeof item.title === "string" &&
        typeof item.copy === "string",
    )
    .slice(0, 6)
    .map((item) => ({
      title: clean(item.title, "Service", 60),
      copy: clean(item.copy, "", 400),
    }));

  return items.length > 0 ? items : DEFAULT_SETTINGS.capabilities;
}

function normaliseProjects(raw: unknown): Project[] {
  if (!Array.isArray(raw) || raw.length === 0) {
    return DEFAULT_SETTINGS.projects;
  }

  return raw
    .filter(
      (item): item is Project =>
        !!item && typeof item.title === "string",
    )
    .slice(0, 4)
    .map((item, index) => {
      const title = clean(item.title, "Untitled", 80);

      return {
        title,
        slug:
          optional(item.slug, 60) ||
          projectSlug(title, `project-${index + 1}`),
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
  if (!Array.isArray(raw) || raw.length === 0) {
    return DEFAULT_SETTINGS.engagements;
  }

  const items = raw
    .filter(
      (item): item is Engagement =>
        !!item &&
        typeof item.title === "string" &&
        typeof item.copy === "string",
    )
    .slice(0, 4)
    .map((item) => ({
      title: clean(item.title, "Project", 80),
      copy: clean(item.copy, "", 600),
      detail: optional(item.detail, 80),
    }));

  return items.length > 0 ? items : DEFAULT_SETTINGS.engagements;
}

function normaliseFaqs(raw: unknown): Faq[] {
  if (!Array.isArray(raw) || raw.length === 0) {
    return DEFAULT_SETTINGS.faqs;
  }

  const items = raw
    .filter(
      (item): item is Faq =>
        !!item &&
        typeof item.q === "string" &&
        typeof item.a === "string",
    )
    .slice(0, 8)
    .map((item) => ({
      q: clean(item.q, "Question", 200),
      a: clean(item.a, "", 1200),
    }));

  return items.length > 0 ? items : DEFAULT_SETTINGS.faqs;
}

export function normaliseSettings(raw: unknown): Settings {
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
    replyTime: clean(data.replyTime, DEFAULT_SETTINGS.replyTime, 60),

    projects: normaliseProjects(data.projects),
    maintenance: data.maintenance === true,

    nav: normaliseNav(data.nav),
    socials: normaliseSocials(data.socials),
  };
}

let cache: Settings | null = null;

function local(): Settings {
  try {
    return normaliseSettings(JSON.parse(readFileSync(FILE, "utf8")));
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function getSettings(): Settings {
  return cache ?? local();
}

export async function refreshSettings(): Promise<Settings> {
  unstable_noStore();

  const data = await readDoc<unknown>("site.json", () => null);
  cache = data ? normaliseSettings(data) : local();

  return cache;
}

export function saveSettings(input: Partial<Settings>): Settings {
  const next = normaliseSettings({ ...getSettings(), ...input });
  cache = next;

  return next;
}

export async function saveSettingsSynced(
  input: Partial<Settings>,
): Promise<Settings> {
  // Read-modify-write against the authoritative store (blob in production)
  // under the document lock, so a save never starts from a stale local copy.
  const next = await mutateDoc<Settings>(
    "site.json",
    () => DEFAULT_SETTINGS,
    (current) => normaliseSettings({ ...current, ...input }),
  );
  cache = next;

  return next;
}

export async function settingsUpdatedAt(): Promise<Date | null> {
  return docUpdatedAt("site.json");
}
