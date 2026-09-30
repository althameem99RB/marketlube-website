/**
 * Which cover each post gets. Covers are flat, editorial compositions in
 * the language of the home work wall — solid signal-colour tiles with one
 * big word, butted against real photography:
 *   photo  — one full-bleed photo
 *   split  — a colour word tile beside a photo
 *   versus — two colour word tiles (comparison posts)
 *   pair   — two photos side by side
 *   type   — one colour tile, one big word
 * Real Marketlube work comes from src/content/media.ts. Where we have no
 * real photo, natural Unsplash photography stands in (placeholders —
 * credited as stock, never captioned as client work or results).
 * Posts without an entry fall back to a type cover in their topic colour.
 */
import type { BlogCategory } from "@/content/types";
import { media, cldSrc, type MediaKey } from "@/content/media";
import { INK, TOPICS } from "@/components/blog/topics";

/* Signal palette (docs/BUILD-GUIDE.md, art direction v3) */
const LIME = "#c6f432";
const GREEN = "#3cd282";
const CORAL = "#ff5b4a";
const TANGERINE = "#ff6b2c";
const SUN = "#ffd23f";
const CYAN = "#4cc9ff";
const CREAM = "#f1ece2";
const INDIGO = "#280cf2";
const CHARCOAL = "#15181f";

export interface Photo {
  src: string;
  alt: string;
  /** object-position */
  pos?: string;
  /** Caption credit: real work is labelled as Marketlube work, stock as Unsplash */
  credit: { kind: "work"; text: string } | { kind: "stock"; name: string };
}

export interface Word {
  /** "\n" forces a line break */
  word: string;
  bg: string;
  fg?: string;
  /** Small caption in the tile's top-left (hidden on thumbnails) */
  label?: string;
}

export type CoverDef =
  | { kind: "photo"; photo: Photo }
  | { kind: "split"; tile: Word; photo: Photo; side?: "left" | "right"; share?: number }
  | { kind: "versus"; a: Word; b: Word }
  | { kind: "pair"; a: Photo; b: Photo }
  | { kind: "type"; tile: Word };

/** Real Marketlube work from the media library */
const work = (key: MediaKey, text: string, pos?: string): Photo => ({
  src: cldSrc(media[key]),
  alt: media[key].alt,
  pos,
  credit: { kind: "work", text },
});

/** Unsplash placeholder photo (replace with a real photo when we have one) */
const stock = (id: string, name: string, alt: string, pos?: string): Photo => ({
  src: `https://images.unsplash.com/${id}`,
  alt,
  pos,
  credit: { kind: "stock", name },
});

const COVERS: Record<string, CoverDef> = {
  "digital-marketing-cost-kerala": {
    kind: "split",
    side: "left",
    tile: { word: "pricing", bg: LIME, label: "2026 price guide" },
    // Unsplash: Saad Ahmad — placeholder, replace with real photo
    photo: stock("photo-1753184863498-72e77c60888b", "Saad Ahmad", "A small neighbourhood shop stocked with snacks and drinks", "50% 45%"),
  },
  "whatsapp-crm-guide": {
    kind: "split",
    side: "right",
    tile: { word: "whatsapp", bg: GREEN, label: "CRM guide" },
    // Unsplash: Sushmita Nag — placeholder, replace with real photo
    photo: stock("photo-1645538165779-81d7f49baa6f", "Sushmita Nag", "A woman reading a message on her phone outdoors", "50% 35%"),
  },
  "website-development-cost-kerala": {
    kind: "split",
    side: "left",
    tile: { word: "websites", bg: CREAM, label: "Price guide" },
    photo: work("hilineLaptop", "Marketlube work: the Hiline real-estate website"),
  },
  "jewellery-wedding-season-marketing": {
    kind: "photo",
    // Unsplash: Zayed Ahmed Zadu — placeholder, replace with real photo
    photo: stock("photo-1758995116383-f51775896add", "Zayed Ahmed Zadu", "A stack of ornate gold bangles on a dark surface"),
  },
  "indian-brands-launch-uae": {
    kind: "split",
    side: "right",
    share: 0.36,
    tile: { word: "UAE", bg: TANGERINE, label: "Launch playbook" },
    // Unsplash: Shreyas Gupta — placeholder, replace with real photo
    photo: stock("photo-1583384542511-ce679f74592c", "Shreyas Gupta", "A palm-lined street of office buildings in the Gulf", "50% 60%"),
  },
  "real-estate-crm-kerala": {
    kind: "photo",
    // Unsplash: Jacob Vathikulam — placeholder, replace with real photo
    photo: stock("photo-1663985139222-6af2f8646104", "Jacob Vathikulam", "A residential tower in Kerala against a pale sky", "50% 30%"),
  },
  "ramadan-marketing-strategy": {
    kind: "split",
    side: "left",
    tile: { word: "ramadan", bg: SUN, label: "2027 plan" },
    // Unsplash: Craig Manners — placeholder, replace with real photo
    photo: stock("photo-1776663158496-c98cbea8289f", "Craig Manners", "An ornate lantern glowing against a twilight sky", "88% 50%"),
  },
  "real-estate-lead-generation-dubai": {
    kind: "photo",
    // Unsplash: Emma Harrisova — placeholder, replace with real photo
    photo: stock("photo-1611577810610-642f8ac05c32", "Emma Harrisova", "Dubai Marina towers across the water at sunset", "50% 55%"),
  },
  "meta-ads-vs-google-ads-kerala": {
    kind: "versus",
    a: { word: "meta", bg: LIME, label: "Creates demand" },
    b: { word: "google", bg: CYAN, label: "Captures intent" },
  },
  "branding-cost-india": {
    kind: "photo",
    photo: work("kursiiHero", "Marketlube work: the Kursii seating identity"),
  },
  "shopify-vs-woocommerce-india": {
    kind: "versus",
    a: { word: "shopify", bg: CREAM, label: "Hosted, fast to launch" },
    b: { word: "woo\ncommerce", bg: INDIGO, fg: "#ffffff", label: "Your server, full control" },
  },
  "local-seo-calicut-google-map-pack": {
    kind: "split",
    side: "right",
    tile: { word: "near me", bg: CYAN, label: "Local SEO · Calicut" },
    // Unsplash: Faras VV — placeholder, replace with real photo
    photo: stock("photo-1654673285799-272434e0ef00", "Faras VV", "Aerial view of Kozhikode beach road and the city", "50% 50%"),
  },
  "click-to-whatsapp-ads-guide": {
    kind: "photo",
    // Unsplash: Kelli McClintock — placeholder, replace with real photo
    photo: stock("photo-1593733925160-6f78dc0be8b6", "Kelli McClintock", "Hands holding a phone mid-conversation", "50% 45%"),
  },
  "clinic-marketing-kerala": {
    kind: "split",
    side: "right",
    tile: { word: "bookings", bg: SUN, label: "Clinic playbook" },
    // Unsplash: Atikah Akhtar — placeholder, replace with real photo
    photo: stock("photo-1598256989800-fe5f95da9787", "Atikah Akhtar", "A bright dental clinic with an orange treatment chair", "40% 55%"),
  },
  "education-admission-marketing-kerala": {
    kind: "split",
    side: "left",
    tile: { word: "90 days", bg: INDIGO, fg: "#ffffff", label: "Admissions plan" },
    photo: work("skymarkLaptop", "Marketlube work: the Skymark study-abroad website"),
  },
  "generative-engine-optimization-guide": {
    kind: "type",
    tile: { word: "ai\nsearch", bg: CYAN, label: "GEO guide" },
  },
  "rebrand-vs-refresh": {
    kind: "split",
    side: "left",
    share: 0.38,
    tile: { word: "refresh", bg: TANGERINE, label: "Or rebrand?" },
    photo: work("teaStages", "Marketlube work: the Tea Today logo, from sketch to final", "50% 40%"),
  },
  "cost-per-lead-benchmarks-india-uae": {
    kind: "versus",
    a: { word: "india", bg: LIME, label: "Cost per lead" },
    b: { word: "UAE", bg: CHARCOAL, fg: CREAM, label: "Benchmarks 2026" },
  },
  "how-to-choose-digital-marketing-agency": {
    kind: "photo",
    // Unsplash: Sanket Mishra — placeholder, replace with real photo
    photo: stock("photo-1682962232755-f1d051ddb638", "Sanket Mishra", "A group of colleagues talking around a table", "50% 40%"),
  },
  "instagram-marketing-restaurants-kerala": {
    kind: "photo",
    photo: work("teaSign", "Marketlube work: Tea Today café signage", "60% 50%"),
  },
  "short-form-video-formats-gulf": {
    kind: "split",
    side: "right",
    tile: { word: "reels", bg: CORAL, label: "Short-form video" },
    photo: work("videoKV", "Marketlube work: brand films on phone screens"),
  },
  "packaging-design-kerala-gulf": {
    kind: "pair",
    a: work("proteinPineapple", "Marketlube work: Proteinuts and Tea Today packaging"),
    b: work("teaBoxes", "Marketlube work: Proteinuts and Tea Today packaging"),
  },
  "zoho-crm-vs-custom-crm": {
    kind: "versus",
    a: { word: "zoho", bg: CYAN, label: "Live in weeks" },
    b: { word: "custom", bg: GREEN, label: "Built around you" },
  },
  "resort-direct-bookings-kerala": {
    kind: "photo",
    // Unsplash: Praswin Prakashan — placeholder, replace with real photo
    photo: stock("photo-1662543713250-d734701de793", "Praswin Prakashan", "A lakeside Kerala cottage framed by coconut palms", "50% 55%"),
  },
};

/** The cover for a post (bespoke, else a type cover in its topic colour) */
export function coverFor(slug: string | undefined, category: BlogCategory | undefined): CoverDef {
  const def = slug ? COVERS[slug] : undefined;
  if (def) return def;
  const t = TOPICS[category ?? "performance-marketing"] ?? TOPICS["performance-marketing"];
  return { kind: "type", tile: { word: t.word, bg: t.accent, fg: INK, label: t.short } };
}

/** Photos in a cover, in reading order */
export function coverPhotos(def: CoverDef): Photo[] {
  if (def.kind === "photo" || def.kind === "split") return [def.photo];
  if (def.kind === "pair") return [def.a, def.b];
  return [];
}

/** One-line caption for a cover (article masthead), or null for type-only covers */
export function coverCaption(def: CoverDef): string | null {
  const credits = coverPhotos(def).map((p) =>
    p.credit.kind === "work" ? p.credit.text : `Photo: ${p.credit.name} on Unsplash`,
  );
  const unique = [...new Set(credits)];
  return unique.length ? unique.join(" · ") : null;
}

/** The big word for OG images and fallbacks */
export function coverWord(def: CoverDef, category: BlogCategory | undefined): { word: string; bg: string; fg: string } {
  const t = TOPICS[category ?? "performance-marketing"] ?? TOPICS["performance-marketing"];
  const tile = def.kind === "split" || def.kind === "type" ? def.tile : def.kind === "versus" ? def.a : null;
  return tile
    ? { word: tile.word.replace(/\n/g, " "), bg: tile.bg, fg: tile.fg ?? INK }
    : { word: t.word, bg: t.accent, fg: INK };
}

/** Real Marketlube work appears in this post's cover */
export const hasBespokeCover = (slug: string) => {
  const def = COVERS[slug];
  return def ? coverPhotos(def).some((p) => p.credit.kind === "work") : false;
};
