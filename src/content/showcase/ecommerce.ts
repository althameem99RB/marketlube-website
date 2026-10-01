/**
 * E-commerce showcase: "Stores we've built" (/services/ecommerce-development#stores)
 * and the home teaser strip. Facts come from docs/research/ecommerce.md.
 *
 * REAL stores
 * - Marketlube's part is "Design + build". The founder reported it; neither
 *   live site carries a credit. Don't add scope (SEO, ads, photography…)
 *   until the founder confirms it.
 * - Platform, category, market and the one-line description were checked on
 *   the live sites on 2026-09-28.
 * - No metrics, reviews or results. Any numbers on these sites are the
 *   clients' own claims, not ours.
 * - Screenshots were captured 2026-09-28 (public/work/ecommerce/). The long
 *   home captures deliberately end before demo copy and placeholder ratings.
 * - A store whose site is on hold in the capture manifest (src/lib/site-captures.ts
 *   `hold`: Furnixr, whose live store still shows hard-coded reviews, a 4.7/5
 *   rating on every product and "Only 1 left" on every card) is left out of
 *   `realStores` on the live site: no stills, no "Visit store", no card on the
 *   home page or the service page. The review copy keeps it. The hold lifts
 *   with the manifest's, once the founder has had the store fixed.
 * - `platform` prints only what is confirmed: Proteinuts' Shopify is still
 *   unverified (real.ts `stackUnverified`, PENDING #23), so it reads
 *   "Online store" until the founder confirms the stack.
 *
 * CONCEPT stores (`concept: true`)
 * - Proposals that show how we'd approach a category. They are never client
 *   work and are always tagged "Concept".
 * - Photos are Unsplash placeholders (each URL returned HTTP 200 on
 *   2026-09-29), and are never captioned as client work. Two use a flat
 *   colour composition instead of a photo.
 */
import type { MediaKey } from "@/content/media";
import { IS_LIVE } from "@/lib/env";
import { siteCaptures } from "@/lib/site-captures";

/** A capture in /public (known size, so next/image can lay it out) */
export interface StoreShot {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface RealStore {
  slug: string;
  name: string;
  /** Live store: rendered as "Visit store ↗" and opens in a new tab */
  url?: string;
  /** Shown in the browser frame's address bar */
  domain?: string;
  platform: string;
  category: string;
  /** Where the business is based */
  market: string;
  /** Marketlube's part. Founder-reported, nothing more. */
  scope: "Design + build";
  /** One factual line about the store (checked on the live site) */
  line: string;
  /** Tall home-page capture, hero → best sellers (scrolls on hover) */
  desktop?: StoreShot;
  /** Phone capture of the home page */
  mobile?: StoreShot;
  /** Real work from the Cloudinary library, used when there are no raw captures */
  media?: MediaKey;
  /** This store's project page on marketlube, when one exists */
  href?: string;
  /** Flat panel behind the frames (the store's own colour) + type on it */
  palette: { panel: string; ink: string };
}

export type ConceptArt =
  | {
      kind: "photo";
      src: string;
      alt: string;
      /** Unsplash photographer (placeholder photo) */
      credit: string;
      /** CSS object-position */
      position?: string;
    }
  | {
      kind: "color";
      /** Lowercase wordmark set big on the colour block */
      word: string;
      /** The storefront's hero line, set small above it */
      tagline: string;
    };

export interface ConceptStore {
  slug: string;
  name: string;
  concept: true;
  /** One-liner: what the store would do */
  line: string;
  market: string;
  platform: string;
  /** Brand colour: caption swatch, and the block fill for colour art */
  color: string;
  /** Type colour on `color` */
  ink: string;
  art: ConceptArt;
}

const shot = (file: string, width: number, height: number, alt: string): StoreShot => ({
  src: `/work/ecommerce/${file}`,
  width,
  height,
  alt,
});

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

/* ——————————————————————— Real stores (real first, live first) ——————————————————————— */

const realStoreList: RealStore[] = [
  {
    slug: "the-healthy-sugar-company",
    name: "The Healthy Sugar Company",
    url: "https://thehealthysugarcompany.com",
    domain: "thehealthysugarcompany.com",
    platform: "WooCommerce",
    category: "Stevia sweetener",
    market: "Ernakulam, Kerala",
    scope: "Design + build", // founder-reported
    line: "A Kerala-made stevia sweetener, sold across India with one-click UPI checkout.",
    desktop: shot(
      "site-the-healthy-sugar-company-desktop-long.webp",
      2000,
      3778,
      "The Healthy Sugar Company home page, from the hero to the best sellers",
    ),
    mobile: shot(
      "site-the-healthy-sugar-company-mobile.webp",
      1170,
      2532,
      "The Healthy Sugar Company home page on a phone",
    ),
    href: "/work/healthy-sugar-company-ecommerce",
    palette: { panel: "#de3844", ink: "#ffffff" }, // the store's own red
  },
  {
    slug: "furnixr",
    name: "Furnixr",
    url: "https://furnixr.com",
    domain: "furnixr.com",
    platform: "Shopify",
    category: "Furniture & decor",
    market: "India", // city not on the site: confirm with founder
    scope: "Design + build", // founder-reported
    line: "Chairs, tables and decor, with a cart that hands the order to WhatsApp.",
    desktop: shot(
      "site-furnixr-desktop-long.webp",
      2000,
      3556,
      "Furnixr home page, from the hero to the best sellers",
    ),
    mobile: shot("site-furnixr-mobile.webp", 1170, 2532, "Furnixr home page on a phone"),
    href: "/work/furnixr-ecommerce",
    palette: { panel: "#d4af37", ink: "#1a1a1a" }, // the store's own gold
  },
  {
    slug: "proteinuts",
    name: "Proteinuts Store",
    // no public URL recorded: add `url` + `domain` once the founder confirms one
    // Shopify is unconfirmed (real.ts stackUnverified, PENDING #23): restore it only with the founder's word
    platform: "Online store",
    category: "Peanut butter",
    market: "Kerala",
    scope: "Design + build", // founder-reported
    line: "A bright, mobile-first store for a peanut butter brand, matched to its packaging.",
    media: "proteinMobile",
    href: "/work/proteinuts-ecommerce",
    palette: { panel: "#9ccc3c", ink: "#0b0d12" },
  },
];

/** Stores whose site the capture manifest holds off the live site (its `hold`, by store slug or project) */
const HELD = new Set(siteCaptures.filter((c) => c.hold).flatMap((c) => [c.slug, ...(c.project ? [`/work/${c.project}`] : [])]));

/** What pages render: on the live site, no store that is on hold (Furnixr until its store is fixed) */
export const realStores: RealStore[] = IS_LIVE
  ? realStoreList.filter((st) => !HELD.has(st.slug) && !(st.href && HELD.has(st.href)))
  : realStoreList;

/* ——————————————————————— Concept stores (proposals, never client work) ——————————————————————— */

/** Concept proposals: shown on the review copy and previews, never on the live site (BRIEF A1) */
const conceptStoreList: ConceptStore[] = [
  {
    slug: "mistline-coffee",
    name: "Mistline Coffee",
    concept: true,
    line: "Wayanad estate coffee, roasted to order and sent on a schedule.",
    market: "Wayanad, Kerala",
    platform: "Shopify + subscriptions",
    color: "#f0543c",
    ink: "#170d0a",
    art: {
      kind: "photo",
      // Unsplash: Tina Guina — placeholder, replace with real photo
      src: unsplash("1524350876685-274059332603"),
      alt: "Roasted coffee beans in an open jute sack",
      credit: "Tina Guina",
    },
  },
  {
    slug: "kayavi-store",
    name: "Kayavi Store",
    concept: true,
    line: "A retreat's Ayurvedic oils, shipped to guests after they fly home.",
    market: "Varkala, Kerala",
    platform: "Shopify Markets",
    color: "#dba43e",
    ink: "#1f2b1c",
    art: { kind: "color", word: "kayavi", tagline: "The oils our doctors use" },
  },
  {
    slug: "drapewell",
    name: "Drapewell",
    concept: true,
    line: "Abayas chosen by height, not by S, M and L, in English and Arabic.",
    market: "Dubai, UAE",
    platform: "Shopify, bilingual",
    color: "#f29fb5",
    ink: "#1e0f1c",
    art: {
      kind: "photo",
      // Unsplash: Abdul Raheem Kannath — placeholder, replace with real photo
      src: unsplash("1752794673269-dc356838c5fd"),
      alt: "Woman in a long neutral abaya against a white wall",
      credit: "Abdul Raheem Kannath",
      position: "50% 30%",
    },
  },
  {
    slug: "ohmline",
    name: "Ohmline",
    concept: true,
    line: "Chargers, cables and cases, matched to your device before you buy.",
    market: "Sharjah, UAE",
    platform: "WooCommerce",
    color: "#ff3fb4",
    ink: "#08070d",
    art: {
      kind: "photo",
      // Unsplash: Lucian Alexe — placeholder, replace with real photo
      src: unsplash("1572721546624-05bf65ad7679"),
      alt: "Orange braided charging cables on a blue background",
      credit: "Lucian Alexe",
      position: "60% 50%",
    },
  },
  {
    slug: "barhi-house",
    name: "Barhi House",
    concept: true,
    line: "Date gift boxes built for the Ramadan rush and corporate orders.",
    market: "Al Ain, UAE",
    platform: "Headless Shopify",
    color: "#f1ece2",
    ink: "#1b0f17",
    art: { kind: "color", word: "barhi house", tagline: "Ramadan gifting, sorted" },
  },
  {
    slug: "lumira-store",
    name: "Lumira Store",
    concept: true,
    line: "Everyday gold, priced live from the day's rate.",
    market: "Calicut, Kerala",
    platform: "Custom (Next.js + Medusa)",
    color: "#d4a55c",
    ink: "#101727",
    art: {
      kind: "photo",
      // Unsplash: Zayed Ahmed Zadu — placeholder, replace with real photo
      src: unsplash("1758995116383-f51775896add"),
      alt: "Stack of gold bangles on a dark surface",
      credit: "Zayed Ahmed Zadu",
    },
  },
];

/** What pages render: no concept stores on the live site (SEO-PRACTICES §5.2) */
export const conceptStores: ConceptStore[] = IS_LIVE ? [] : conceptStoreList;
