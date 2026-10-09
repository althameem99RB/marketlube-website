/**
 * Per-market look for the /digital-marketing-agency-* pages — presentation
 * only (all copy lives in src/content/locations.ts). v3 "natural, not AI":
 * a real photograph of the place (Unsplash placeholders until Marketlube
 * shoots its own — captioned by PLACE, never as client work), two flat
 * signal colours for the solid blocks, the languages the market's buyers
 * read (set in their own scripts) and one piece of real Marketlube work to sit beside
 * the photo. Every fact restates something already in the page copy or
 * site.ts (office hours converted to local time, languages from the
 * page's own "local" notes).
 */
import type { MediaKey } from "@/content/media";
import type { ServiceSlug } from "@/content/types";

/** Flat signal palette (ink #0b0d12 on all of them except indigo) */
export const C = {
  lime: "#c6f432",
  green: "#3cd282",
  coral: "#ff5b4a",
  tangerine: "#ff6b2c",
  sun: "#ffd23f",
  cyan: "#4cc9ff",
  cream: "#f1ece2",
  indigo: "#280cf2",
} as const;
export const INK = "#0b0d12";

export type Photo = {
  /** https://images.unsplash.com/photo-… (placeholder) */
  src: string;
  alt: string;
  /** Caption: the place, never a client */
  place: string;
  /** Unsplash photographer, shown as a small credit; omit for Marketlube's own photos */
  credit?: string;
  /** object-position */
  pos?: string;
};

export type Clock = { city: string; tz: string; zone: string };

export interface MarketIdentity {
  /** Main block colour (time tile, first local note) */
  color: string;
  /** Second block colour (languages tile) */
  color2: string;
  /** Local clock(s) — India pages use IST; the GCC page lists six */
  clocks: Clock[];
  /** Languages the market's buyers read, each in its own script (a fact about the place, not a copywriting claim: PENDING #22) */
  scripts: { text: string; lang: string; dir?: "rtl" }[];
  /** Hero photograph of the place */
  photo: Photo;
  /** Second photograph (the "market" section) */
  photo2: Photo;
  /** One piece of real Marketlube work for the hero wall */
  work: { id: MediaKey; client: string; craft: string; href: string };
  /** Short line for the sibling-market tile */
  postcard: string;
}

const IST: Clock = { city: "Calicut", tz: "Asia/Kolkata", zone: "IST" };

const ML = { text: "മലയാളം", lang: "ml" };
const EN = { text: "English", lang: "en" };
const AR = { text: "العربية", lang: "ar", dir: "rtl" as const };
const HI = { text: "हिन्दी", lang: "hi" };

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const identities: Record<string, MarketIdentity> = {
  "digital-marketing-agency-kerala": {
    color: C.green,
    color2: C.cream,
    clocks: [IST],
    scripts: [ML, EN, { text: "Manglish", lang: "en" }],
    // Unsplash: Tim Broadbent — placeholder, replace with real photo
    photo: {
      src: unsplash("1677475455506-1e429162f44f"),
      alt: "Boats moored on a backwater canal lined with coconut palms",
      place: "Alappuzha backwaters, Kerala",
      credit: "Tim Broadbent",
      pos: "50% 60%",
    },
    // Unsplash: Asif Asharaf — placeholder, replace with real photo
    photo2: {
      src: unsplash("1577875025339-f7d48cfe9afb"),
      alt: "A snack stall under bright umbrellas on Kozhikode beach",
      place: "Kozhikode beach, Calicut",
      credit: "Asif Asharaf",
      pos: "50% 55%",
    },
    work: { id: "reelHills", client: "Brand Reels", craft: "Travel reel", href: "/work/brand-reels-collection" },
    postcard: "Backwaters to boardrooms, all 14 districts",
  },

  "digital-marketing-agency-kochi": {
    color: C.cyan,
    color2: C.tangerine,
    clocks: [{ ...IST, city: "Kochi" }],
    scripts: [EN, { text: "Manglish", lang: "en" }, ML],
    // Unsplash: Sammy Wong — placeholder, replace with real photo
    photo: {
      src: unsplash("1759651423961-1bf24b76007e"),
      alt: "Chinese fishing nets on timber frames over the water beside a small boat",
      place: "Chinese fishing nets, Kerala coast",
      credit: "Sammy Wong",
      pos: "50% 45%",
    },
    // Unsplash: Mohnish Landge — placeholder, replace with real photo
    photo2: {
      src: unsplash("1679022578185-c5df8eaa01df"),
      alt: "A man walking down a narrow street of small shops",
      place: "Fort Kochi",
      credit: "Mohnish Landge",
      pos: "50% 50%",
    },
    work: { id: "socialDefzen", client: "Defzen Projects, Kochi", craft: "Social media", href: "/work/defzen-projects-social" },
    postcard: "Metro pace, Infopark to Fort Kochi",
  },

  "digital-marketing-agency-dubai": {
    color: C.sun,
    color2: C.cream,
    clocks: [{ city: "Dubai", tz: "Asia/Dubai", zone: "GST" }],
    scripts: [EN, AR, HI, ML],
    // Unsplash: Nick Fewings — placeholder, replace with real photo
    photo: {
      src: unsplash("1579524655638-351438cb80d2"),
      alt: "Dhows and abras on Dubai Creek with Bur Dubai behind",
      place: "Dubai Creek",
      credit: "Nick Fewings",
      pos: "50% 55%",
    },
    // Unsplash: Jef Galas — placeholder, replace with real photo
    photo2: {
      src: unsplash("1772990897658-cee32540f47b"),
      alt: "A wooden dhow moored at the Deira wharf at sunset",
      place: "Dhow wharf, Deira",
      credit: "Jef Galas",
      pos: "50% 60%",
    },
    work: { id: "teaSign", client: "Tea Today, GCC", craft: "Bilingual café identity", href: "/work/tea-today-brand-identity" },
    postcard: "Loud city, clear brand, same working day",
  },

  "digital-marketing-agency-gcc": {
    color: C.cyan,
    color2: C.lime,
    clocks: [
      { city: "Dubai", tz: "Asia/Dubai", zone: "GST" },
      { city: "Riyadh", tz: "Asia/Riyadh", zone: "AST" },
      { city: "Doha", tz: "Asia/Qatar", zone: "AST" },
      { city: "Muscat", tz: "Asia/Muscat", zone: "GST" },
      { city: "Manama", tz: "Asia/Bahrain", zone: "AST" },
      { city: "Kuwait", tz: "Asia/Kuwait", zone: "AST" },
    ],
    scripts: [AR, EN],
    // Unsplash: Anfal Shamsudeen — placeholder, replace with real photo
    photo: {
      src: unsplash("1606813332135-228593b6e201"),
      alt: "The Muttrah Corniche curving along the harbour below rocky hills at dusk",
      place: "Muttrah Corniche, Muscat",
      credit: "Anfal Shamsudeen",
      pos: "50% 58%",
    },
    // Unsplash: Jef Galas — placeholder, replace with real photo
    photo2: {
      src: unsplash("1772990897658-cee32540f47b"),
      alt: "A wooden dhow moored at the Deira wharf at sunset",
      place: "Dhow wharf, Deira, Dubai",
      credit: "Jef Galas",
      pos: "50% 60%",
    },
    work: { id: "socialTailor", client: "Tailor on Wheels, UAE", craft: "Social campaign", href: "/work/tailor-on-wheels-social" },
    postcard: "Six markets, six calendars, one team",
  },

  "digital-marketing-agency-riyadh": {
    color: C.green,
    color2: C.sun,
    clocks: [{ city: "Riyadh", tz: "Asia/Riyadh", zone: "AST" }],
    scripts: [AR, EN],
    // Unsplash: Ibrahim Abdullah — placeholder, replace with real photo
    photo: {
      src: unsplash("1694018359679-49465b4c0d61"),
      alt: "The Kingdom Centre tower against a warm orange evening sky",
      place: "Kingdom Centre, Riyadh",
      credit: "Ibrahim Abdullah",
      pos: "50% 40%",
    },
    // Unsplash: Tati Odintsova — placeholder, replace with real photo
    photo2: {
      src: unsplash("1784637578383-dc0cf70d641a"),
      alt: "A man in a white thobe walking along a sunny, tree-lined pavement",
      place: "A quiet street in Riyadh",
      credit: "Tati Odintsova",
      pos: "50% 50%",
    },
    work: { id: "teaLogoArabic", client: "Tea Today, GCC", craft: "Arabic wordmark", href: "/work/tea-today-brand-identity" },
    postcard: "Arabic first, vertical first",
  },

  "digital-marketing-agency-qatar": {
    color: C.coral,
    color2: C.cream,
    clocks: [{ city: "Doha", tz: "Asia/Qatar", zone: "AST" }],
    scripts: [AR, EN, ML],
    // Unsplash: Lukhmanul Hakeem — placeholder, replace with real photo
    photo: {
      src: unsplash("1639236653834-4693d2f67b7f"),
      alt: "Wooden dhows moored in the bay in front of a stone museum building",
      place: "Doha bay",
      credit: "Lukhmanul Hakeem",
      pos: "50% 62%",
    },
    // Unsplash: Lukhmanul Hakeem — placeholder, replace with real photo
    photo2: {
      src: unsplash("1639236653806-fc40e8934a8a"),
      alt: "A woman on a scooter looking across the water at the Doha skyline",
      place: "Doha waterfront",
      credit: "Lukhmanul Hakeem",
      pos: "50% 50%",
    },
    work: { id: "socialBlazeemco", client: "Blaze Electromechanical, Doha", craft: "Instagram launch", href: "/work/blaze-electromechanical-social" },
    postcard: "Word travels, winter is the season",
  },
};

/** Calicut head office tile in the sibling row (links to the homepage) */
export const hqCard = {
  name: "Calicut",
  line: "Head office · HiLITE Business Park",
  path: "/",
  color: C.indigo,
};

/* ———————————————— Service creatives (real Marketlube work) ———————————————— */

export type ServiceArt = {
  india?: MediaKey;
  gulf?: MediaKey;
  /** Block colour when there's no real media for the service */
  color: string;
  /** Big word on that block */
  word?: string;
};

export const serviceArt: Record<ServiceSlug, ServiceArt> = {
  "performance-marketing": { india: "performanceDash", gulf: "performanceDash", color: C.lime },
  "social-media-marketing": { india: "evergreenFeed", gulf: "socialTailor", color: C.coral },
  seo: { color: C.cyan, word: "Search." },
  branding: { india: "kursiiHero", gulf: "teaLogoArabic", color: C.sun },
  "packaging-design": { india: "proteinJar", gulf: "teaBoxes", color: C.tangerine },
  "video-production": { india: "reelFestival", gulf: "proteinReel", color: C.coral },
  "web-development": { india: "hilineLaptop", gulf: "skymarkLaptop", color: C.cyan },
  "ecommerce-development": { india: "proteinTablet", gulf: "proteinTablet", color: C.green },
  // accoundingsDashAlt is a byte duplicate real.ts says not to use; the location grid relays real UI work anyway
  "ui-ux-design": { india: "accoundingsDash", gulf: "accoundingsDash", color: C.cream },
  "crm-development": { india: "accoundingsDash", gulf: "accoundingsDash", color: C.green },
  // gated until two shipped apps: a mobile website never stands in for an app
  "app-development": { color: C.lime, word: "Apps." },
  "ai-video-production": { color: C.sun, word: "AI video." },
  "saas-explainer-videos": { color: C.green, word: "Explained." },
  "custom-software-development": { color: C.tangerine, word: "Portals." },
  // push 25: the custom ERP page (no client ERP pictures to show: ReelsBuddy's is our own)
  "erp-development": { color: C.sun, word: "ERP." },
  "ai-automation": { color: C.coral, word: "Workflows." },
  "it-support": { color: C.cream, word: "IT support." },
};
