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
 *
 * Every photo is served from our own origin: public/blog/covers/<file>.webp
 * (the post's slug; at most 2048 px wide, WebP q80), which the prebuild
 * resizes into /_img/<w>/blog/covers/ (scripts/gen-image-variants.mjs).
 * The cover is the post's LCP element, and loading it from a third-party
 * origin (images.unsplash.com, res.cloudinary.com) held the post template
 * at a 5.3 s mobile Lighthouse LCP against 3.5 to 3.9 s for every other
 * template (1 Oct 2026). Stock files were downloaded once from the Unsplash
 * id in each entry's comment (images.unsplash.com/<id>?w=2048), work files
 * from the media item's original upload. A new photo goes in the same folder.
 */
import type { BlogCategory } from "@/content/types";
import { media, type MediaKey } from "@/content/media";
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

/** Our same-origin copy of a cover photo (see the note at the top) */
const coverSrc = (file: string) => `/blog/covers/${file}.webp`;

/** Real Marketlube work from the media library (its alt text), served from our copy `file` */
const work = (key: MediaKey, file: string, text: string, pos?: string): Photo => ({
  src: coverSrc(file),
  alt: media[key].alt,
  pos,
  credit: { kind: "work", text },
});

/** Real Marketlube work kept in /public (case-study assets outside the media library) */
const localWork = (src: string, alt: string, text: string, pos?: string): Photo => ({
  src,
  alt,
  pos,
  credit: { kind: "work", text },
});

/** Unsplash placeholder photo, served from our copy `file` (replace with a real photo when we have one) */
const stock = (file: string, name: string, alt: string, pos?: string): Photo => ({
  src: coverSrc(file),
  alt,
  pos,
  credit: { kind: "stock", name },
});

const COVERS: Record<string, CoverDef> = {
  "digital-marketing-cost-kerala": {
    kind: "split",
    side: "left",
    tile: { word: "pricing", bg: LIME, label: "2026 price guide" },
    // Unsplash photo-1753184863498-72e77c60888b by Saad Ahmad (placeholder, replace with a real photo)
    photo: stock("digital-marketing-cost-kerala", "Saad Ahmad", "A small neighbourhood shop stocked with snacks and drinks", "50% 45%"),
  },
  "whatsapp-crm-guide": {
    kind: "split",
    side: "right",
    tile: { word: "whatsapp", bg: GREEN, label: "CRM guide" },
    // Unsplash photo-1645538165779-81d7f49baa6f by Sushmita Nag (placeholder, replace with a real photo)
    photo: stock("whatsapp-crm-guide", "Sushmita Nag", "A woman reading a message on her phone outdoors", "50% 35%"),
  },
  "website-development-cost-kerala": {
    kind: "split",
    side: "left",
    tile: { word: "websites", bg: CREAM, label: "Price guide" },
    photo: work("hilineLaptop", "website-development-cost-kerala", "Marketlube work: Hiline's first website"),
  },
  "jewellery-wedding-season-marketing": {
    kind: "photo",
    // Unsplash photo-1758995116383-f51775896add by Zayed Ahmed Zadu (placeholder, replace with a real photo)
    photo: stock("jewellery-wedding-season-marketing", "Zayed Ahmed Zadu", "A stack of ornate gold bangles on a dark surface"),
  },
  "indian-brands-launch-uae": {
    kind: "split",
    side: "right",
    share: 0.36,
    tile: { word: "UAE", bg: TANGERINE, label: "Launch playbook" },
    // Unsplash photo-1583384542511-ce679f74592c by Shreyas Gupta (placeholder, replace with a real photo)
    photo: stock("indian-brands-launch-uae", "Shreyas Gupta", "A palm-lined street of office buildings in the Gulf", "50% 60%"),
  },
  "real-estate-crm-kerala": {
    kind: "photo",
    // Unsplash photo-1663985139222-6af2f8646104 by Jacob Vathikulam (placeholder, replace with a real photo)
    photo: stock("real-estate-crm-kerala", "Jacob Vathikulam", "A residential tower in Kerala against a pale sky", "50% 30%"),
  },
  "ramadan-marketing-strategy": {
    kind: "split",
    side: "left",
    tile: { word: "ramadan", bg: SUN, label: "2027 plan" },
    // Unsplash photo-1776663158496-c98cbea8289f by Craig Manners (placeholder, replace with a real photo)
    photo: stock("ramadan-marketing-strategy", "Craig Manners", "An ornate lantern glowing against a twilight sky", "88% 50%"),
  },
  "real-estate-lead-generation-dubai": {
    kind: "photo",
    // Unsplash photo-1611577810610-642f8ac05c32 by Emma Harrisova (placeholder, replace with a real photo)
    photo: stock("real-estate-lead-generation-dubai", "Emma Harrisova", "Dubai Marina towers across the water at sunset", "50% 55%"),
  },
  "meta-ads-vs-google-ads-kerala": {
    kind: "versus",
    a: { word: "meta", bg: LIME, label: "Creates demand" },
    b: { word: "google", bg: CYAN, label: "Captures intent" },
  },
  "branding-cost-india": {
    kind: "photo",
    photo: work("kursiiHero", "branding-cost-india", "Marketlube work: the Kursii seating identity"),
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
    // Unsplash photo-1654673285799-272434e0ef00 by Faras VV (placeholder, replace with a real photo)
    photo: stock("local-seo-calicut-google-map-pack", "Faras VV", "Aerial view of Kozhikode beach road and the city", "50% 50%"),
  },
  "click-to-whatsapp-ads-guide": {
    kind: "photo",
    // Unsplash photo-1593733925160-6f78dc0be8b6 by Kelli McClintock (placeholder, replace with a real photo)
    photo: stock("click-to-whatsapp-ads-guide", "Kelli McClintock", "Hands holding a phone mid-conversation", "50% 45%"),
  },
  "clinic-marketing-kerala": {
    kind: "split",
    side: "right",
    tile: { word: "bookings", bg: SUN, label: "Clinic playbook" },
    // Unsplash photo-1598256989800-fe5f95da9787 by Atikah Akhtar (placeholder, replace with a real photo)
    photo: stock("clinic-marketing-kerala", "Atikah Akhtar", "A bright dental clinic with an orange treatment chair", "40% 55%"),
  },
  "education-admission-marketing-kerala": {
    kind: "split",
    side: "left",
    tile: { word: "90 days", bg: INDIGO, fg: "#ffffff", label: "Admissions plan" },
    photo: work("skymarkLaptop", "education-admission-marketing-kerala", "Marketlube work: the Skymark study-abroad website"),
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
    photo: work("teaStages", "rebrand-vs-refresh", "Marketlube work: the Tea Today logo, from sketch to final", "50% 40%"),
  },
  "cost-per-lead-benchmarks-india-uae": {
    kind: "versus",
    a: { word: "india", bg: LIME, label: "Cost per lead" },
    b: { word: "UAE", bg: CHARCOAL, fg: CREAM, label: "Benchmarks 2026" },
  },
  "how-to-choose-digital-marketing-agency": {
    kind: "photo",
    // Unsplash photo-1682962232755-f1d051ddb638 by Sanket Mishra (placeholder, replace with a real photo)
    photo: stock("how-to-choose-digital-marketing-agency", "Sanket Mishra", "A group of colleagues talking around a table", "50% 40%"),
  },
  "instagram-marketing-restaurants-kerala": {
    kind: "photo",
    photo: work("teaSign", "instagram-marketing-restaurants-kerala", "Marketlube work: Tea Today café signage", "60% 50%"),
  },
  "short-form-video-formats-gulf": {
    kind: "split",
    side: "right",
    tile: { word: "reels", bg: CORAL, label: "Short-form video" },
    // Our Meta video ads for VONA (the case study's cover frames, no claim on screen). Until 30 Sep
    // this was videoKV, whose phones show Hiline and Willmount reels the site doesn't claim as ours
    // (docs/research/hiline.md §9, ig-willmount.md): not captioned "Marketlube work" until confirmed.
    photo: localWork(
      "/case-studies/vona/vona-ad-frames.webp",
      "Three frames from our Meta video ads for VONA School of Design: GCC, Admissions open and Real Projects",
      "Marketlube work: Meta video ads for VONA School of Design",
      "22% 50%",
    ),
  },
  "packaging-design-kerala-gulf": {
    kind: "pair",
    a: work("proteinPineapple", "packaging-design-kerala-gulf-1", "Marketlube work: Proteinuts and Tea Today packaging"),
    b: work("teaBoxes", "packaging-design-kerala-gulf-2", "Marketlube work: Proteinuts and Tea Today packaging"),
  },
  "zoho-crm-vs-custom-crm": {
    kind: "versus",
    a: { word: "zoho", bg: CYAN, label: "Live in weeks" },
    b: { word: "custom", bg: GREEN, label: "Built around you" },
  },
  // push 25 (IT plan §17.4.14): the "Software, ERP and Apps" category's eleven posts would otherwise all wear its
  // one topic tile ("software" on blue-200), a wall of identical covers on the category page; each gets its own
  // word and colour from the signal palette (type and versus tiles, no photos: none of our software is shown)
  "app-development-cost-india": {
    kind: "type",
    tile: { word: "apps", bg: CYAN, label: "2026 price guide" },
  },
  "odoo-pricing-india": {
    kind: "type",
    tile: { word: "odoo", bg: SUN, label: "India price list" },
  },
  "erp-implementation": {
    kind: "type",
    tile: { word: "phases", bg: LIME, label: "ERP implementation" },
  },
  "custom-erp-vs-odoo-zoho": {
    kind: "versus",
    a: { word: "custom", bg: GREEN, label: "Built around you" },
    b: { word: "packaged", bg: CREAM, label: "Odoo, Zoho, Tally" },
  },
  "custom-software-development-cost-india": {
    kind: "type",
    tile: { word: "costs", bg: TANGERINE, label: "Custom software, 2026" },
  },
  "ai-in-erp": {
    kind: "type",
    tile: { word: "ai\nin erp", bg: CORAL, label: "Practical uses" },
  },
  "pwa-vs-native-app": {
    kind: "versus",
    a: { word: "pwa", bg: SUN, label: "Install from the browser" },
    b: { word: "native", bg: CHARCOAL, fg: CREAM, label: "From the store" },
  },
  "low-code-vs-custom-software": {
    kind: "versus",
    a: { word: "low\ncode", bg: CYAN, label: "Built on a platform" },
    b: { word: "custom", bg: INDIGO, fg: "#ffffff", label: "Built for you" },
  },
  "how-to-choose-software-development-company": {
    kind: "type",
    tile: { word: "checklist", bg: CREAM, label: "15 questions" },
  },
  "outsource-software-development-india-uae": {
    kind: "versus",
    a: { word: "UAE", bg: TANGERINE, label: "Your business" },
    b: { word: "india", bg: LIME, label: "Your build team" },
  },
  "uae-e-invoicing": {
    kind: "type",
    tile: { word: "e-invoice", bg: INDIGO, fg: "#ffffff", label: "UAE, from 2027" },
  },
  "resort-direct-bookings-kerala": {
    kind: "photo",
    // Unsplash photo-1662543713250-d734701de793 by Praswin Prakashan (placeholder, replace with a real photo)
    photo: stock("resort-direct-bookings-kerala", "Praswin Prakashan", "A lakeside Kerala cottage framed by coconut palms", "50% 55%"),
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
