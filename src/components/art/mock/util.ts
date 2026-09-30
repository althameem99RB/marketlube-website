/**
 * Deterministic helpers for the concept-mockup system. Everything is
 * seeded from the brand name so a cover renders identically on every
 * request (server output must be stable — never Math.random here).
 */
import type { CSSProperties } from "react";
import type { MockArt, MockVariant } from "@/content/types";
import { appKind, brandInfo, brandPhoto, type AppKind, type BrandInfo, type MockPhoto } from "./brands";

export function cx(...names: (string | false | null | undefined)[]) {
  return names.filter(Boolean).join(" ");
}

/* ———————————————————————— Seeded randomness ———————————————————————— */

/** FNV-1a 32-bit */
export function hashString(input: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export interface Rng {
  (): number;
  /** Inclusive integer range */
  int(min: number, max: number): number;
  pick<T>(items: readonly T[]): T;
  chance(p: number): boolean;
}

/** mulberry32 — tiny, fast, good enough for layout variety */
export function createRng(seed: number): Rng {
  let a = seed >>> 0 || 0x9e3779b9;
  const next = (() => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }) as Rng;
  next.int = (min, max) => min + Math.floor(next() * (max - min + 1));
  next.pick = (items) => items[Math.floor(next() * items.length)];
  next.chance = (p) => next() < p;
  return next;
}

/* ———————————————————————— Colour ———————————————————————— */

function rgbOf(hex: string): [number, number, number] {
  const m = hex.trim().replace("#", "");
  const full = m.length === 3 ? m.replace(/./g, (ch) => ch + ch) : m.slice(0, 6);
  const n = Number.parseInt(full, 16);
  if (Number.isNaN(n) || full.length !== 6) return [58, 99, 255];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const toHex = (rgb: number[]) =>
  "#" + rgb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("").toUpperCase();

/** Linear sRGB mix, t = share of b */
export function mixHex(a: string, b: string, t: number) {
  const x = rgbOf(a);
  const y = rgbOf(b);
  return toHex(x.map((v, i) => v + (y[i] - v) * t));
}

export function luminance(hex: string) {
  const [r, g, b] = rgbOf(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const DARK_INK = "#0B0D12";

/** Whichever of white / near-black reads better on the given fill */
export function inkOn(hex: string) {
  const l = luminance(hex);
  return 1.05 / (l + 0.05) >= (l + 0.05) / 0.055 ? "#FFFFFF" : DARK_INK;
}

export const normHex = (hex: string) => toHex(rgbOf(hex));

/* ———————————————————————— Copy banks ———————————————————————— */

const FALLBACK_HEADLINES: Record<MockVariant, readonly string[]> = {
  browser: ["Made to be remembered", "Built for what comes next", "Designed around you"],
  storefront: ["New season essentials", "Made for every day", "The new collection"],
  dashboard: ["Overview", "Pipeline", "Performance"],
  phone: ["Good morning", "Your day, sorted", "Welcome back"],
  phones: ["Everything in one place", "Made for your pocket", "Book in seconds"],
  brand: ["A mark with meaning", "Built to be recognised", "Simple. Distinct. Yours."],
  packaging: ["Small batch", "Pure & simple", "Everyday goodness"],
  social: ["New drop", "Made to share", "This week only"],
  ads: ["Book today", "Limited slots"],
  video: ["Chapter one", "The long way home", "Made by hand"],
};

/** Names for lead lists / reviews in UI mockups (Kerala + Gulf) */
export const PEOPLE = [
  "Anjali Menon",
  "Rahul Nair",
  "Fatima Al Suwaidi",
  "Arjun Pillai",
  "Sara Thomas",
  "Mohammed Rafi",
  "Neha Varghese",
  "Omar Haddad",
  "Divya Krishnan",
  "Joseph Mathew",
] as const;

/* ———————————————————————— Context ———————————————————————— */

export type StageTone = "accent" | "paper" | "sand";

export interface MockCtx {
  variant: MockVariant;
  brand: string;
  mark: string;
  headline: string;
  domain: string;
  handle: string;
  info: BrandInfo;
  app: AppKind;
  /** Palette as normalised hex */
  hex: { bg: string; ac: string; ink: string; onAc: string; stage: string; onStage: string; soft: string };
  stageTone: StageTone;
  /** light (ink ground, dark type) or dark (brand ground, light type) screens */
  theme: "light" | "dark";
  cur: string;
  r: Rng;
  seed: number;
  /** k-th placeholder photo for this brand */
  photo: (k: number) => MockPhoto | undefined;
  /** next/image `sizes` of the whole mockup (photos scale it by their share) */
  sizes: string;
  /** above the fold (case hero): load photos eagerly */
  priority: boolean;
  /** luxury / heritage brands set their type in a serif */
  serif: boolean;
  /** CSS custom properties for the root */
  vars: CSSProperties;
}

function initials(brand: string) {
  const words = brand.replace(/[^\p{L}\p{N}\s]/gu, " ").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "M";
  return words.length > 1 ? (words[0][0] + words[1][0]).toUpperCase() : words[0][0].toUpperCase();
}

/** Which stage colours suit a variant (seeded pick) */
const STAGES: Record<MockVariant, readonly StageTone[]> = {
  browser: ["accent", "accent", "sand"],
  storefront: ["accent", "sand"],
  dashboard: ["accent", "sand"],
  phone: ["accent", "accent", "paper"],
  phones: ["accent", "paper"],
  brand: ["paper", "sand"],
  packaging: ["paper", "sand", "accent"],
  social: ["accent", "paper"],
  ads: ["sand", "accent"],
  video: ["accent"],
};

/** Brands whose own sites would be set in a serif (variety across the archive) */
const SERIF = /oudhaus|lumira|aurum|kayavi|palmgrove|halcyon|threadloom|coastline|dunebridge|crumb|nexbuild/i;

export function makeCtx(art: MockArt, sizes = "(min-width: 1024px) 30vw, 90vw", priority = false): MockCtx {
  const brand = art.brand?.trim() || "Brand";
  const seed = hashString(`${brand}·${art.variant}·${art.headline ?? ""}`);
  const r = createRng(seed);
  const [bgRaw, acRaw, inkRaw] = art.palette;
  const bg = normHex(bgRaw ?? "#0b1024");
  const ac = normHex(acRaw ?? "#3a63ff");
  const ink = normHex(inkRaw ?? "#f5f7ff");
  const onAc = inkOn(ac);
  const info = brandInfo(brand);
  const slug = brand.toLowerCase().replace(/[^a-z0-9]+/g, "") || "brand";
  const headline = art.headline?.trim() || r.pick(FALLBACK_HEADLINES[art.variant] ?? FALLBACK_HEADLINES.browser);

  const stageTone = r.pick(STAGES[art.variant] ?? STAGES.browser);
  // paper = the brand's own light ink; sand = a warm neutral seamless paper
  const stage = stageTone === "accent" ? ac : stageTone === "paper" ? mixHex(ink, "#e9e4da", 0.35) : "#E7E1D6";
  const onStage = inkOn(stage);
  const theme: "light" | "dark" = r.chance(0.55) ? "light" : "dark";
  // a pale tint of the accent for chips, cards and empty photo slots
  const soft = mixHex(ac, "#FFFFFF", 0.78);

  return {
    variant: art.variant,
    brand,
    mark: (art.mark?.trim() || initials(brand)).slice(0, 2),
    headline,
    domain: `${slug}${r.pick([".com", ".com", ".in", ".co"])}`,
    handle: slug,
    info,
    app: appKind(headline),
    hex: { bg, ac, ink, onAc, stage, onStage, soft },
    stageTone,
    theme,
    cur: info.cur ?? "₹",
    r,
    seed,
    photo: (k) => brandPhoto(info, k),
    sizes,
    priority,
    serif: SERIF.test(brand),
    vars: {
      "--bg": bg,
      "--ac": ac,
      "--ink": ink,
      "--on-ac": onAc,
      "--stage": stage,
      "--on-stage": onStage,
      "--soft": soft,
    } as CSSProperties,
  };
}

/** Compact number formatting for decorative UI figures */
export function compact(n: number) {
  if (n >= 100000) return `${(n / 100000).toFixed(1)}L`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(Math.round(n));
}

/** Indian-style grouping for prices: 125000 → "1,25,000" */
export function inr(n: number) {
  const s = String(Math.round(n));
  if (s.length <= 3) return s;
  const last = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${rest},${last}`;
}

/**
 * Scale a `sizes` attribute by the share of the mockup a photo covers:
 * "(min-width: 1024px) 30vw, 90vw" × 0.4 → "(min-width: 1024px) 12vw, 36vw".
 * Only the trailing length of each entry changes; media conditions stay.
 */
export function scaleSizes(sizes: string, share: number) {
  if (share >= 1) return sizes;
  return sizes
    .split(",")
    .map((part) =>
      part.replace(/(\d+(?:\.\d+)?)(vw|px)\s*$/, (_, n: string, unit: string) => {
        const v = Number(n) * share;
        return `${unit === "px" ? Math.max(48, Math.round(v)) : Math.max(4, Math.round(v * 10) / 10)}${unit}`;
      }),
    )
    .join(",");
}
