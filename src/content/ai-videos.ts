/**
 * AI videos — the showcase behind /ai-videos and the home teaser.
 *
 * ADDING A FILM = ONE ENTRY in `aiVideos` below:
 *   1. Put a short muted preview MP4 (8–15 s, ≤ 2.5 MB, H.264) and a WebP
 *      poster in /public/ai-videos/, or paste a Cloudinary URL as `src`
 *      (Cloudinary sources get a trimmed, muted, width-capped preview and a
 *      first-frame poster automatically).
 *   2. Link the whole film with sound as `full` (e.g. its Google Drive view
 *      link) and set `length` to its real running time.
 *   3. Set `client` only when the brand is plainly in the film and it's
 *      that client's own ad.
 *
 * Honesty rules:
 * - `placeholder: true` entries are sample slots: flat colour tiles labelled
 *   "Sample · AI film coming soon". Never present them as client work.
 * - `concept: true` marks our own spec work; it's captioned as a concept.
 * - `tools` only lists tools we really used on that film — never guessed.
 * - `date` is a real date (VideoObject uploadDate): for the films below,
 *   the export date stored in each MP4's own metadata, never made up.
 * - /ai-videos stays noindex until at least one real film has a `src`
 *   (see `aiVideosLive`).
 * - `hold` keeps a film off the live marketlube.in until the founder answers
 *   the question it names (the lounge-chair film: AI film or 3D render, and
 *   whose? PENDING-FROM-FOUNDER #18). `aiVideos` leaves held films out when
 *   IS_LIVE, so the gallery, the home teaser, the work sliders, industry
 *   proof and any VideoObject all follow; the review copy keeps them so the
 *   founder can still see them. Server only in practice (IS_LIVE): never
 *   import this file into a "use client" module.
 */
import type { IndustrySlug } from "@/content/types";
import { IS_LIVE } from "@/lib/env";

export type AiVideoFormat = "9:16" | "3:4" | "1:1" | "16:9";

export type AiVideoCategory =
  | "festive"
  | "product-film"
  | "brand-film"
  | "scroll-stopper"
  | "real-estate"
  | "explainer";

export interface AiVideo {
  /** stable kebab-case id (also the /public/ai-videos file name) */
  id: string;
  title: string;
  /** one line, ≤ ~70 characters (it sits under narrow 9:16 tiles) */
  brief: string;
  format: AiVideoFormat;
  category: AiVideoCategory;
  /** the brand the film was made for, only when it's plainly in the film */
  client?: string;
  /** our own spec work, not made for a client */
  concept?: boolean;
  /** links the caption to /industries/[slug] */
  industry?: IndustrySlug;
  /** tools really used on this film, e.g. ["Veo", "Premiere Pro"] */
  tools?: string[];
  /** muted preview MP4: "/ai-videos/film.mp4" or a Cloudinary video URL */
  src?: string;
  /** poster image URL; optional for Cloudinary sources (first frame is derived) */
  poster?: string;
  /** the whole film with sound (opens in a new tab), e.g. a Drive view link */
  full?: string;
  /** running time of the whole film, in seconds */
  length?: number;
  /** "YYYY-MM-DD", the VideoObject uploadDate */
  date?: string;
  /** the big word on a sample tile; defaults to the category's word */
  word?: string;
  /** true = sample slot with no film yet; never shown as real work */
  placeholder: boolean;
  /** on hold for the live site: the open question, e.g. a PENDING-FROM-FOUNDER item (review copy only until answered) */
  hold?: string;
}

/**
 * Categories in filter order. Each carries its flat colour (ink or cream
 * type on it) and the big word printed on sample tiles. Only categories
 * that have films show up in the filter.
 */
export const aiVideoCategories: Record<
  AiVideoCategory,
  { label: string; word: string; bg: string; fg: string }
> = {
  festive: { label: "Festive campaign", word: "festive", bg: "#ffd23f", fg: "#0b0d12" },
  "product-film": { label: "Product film", word: "product", bg: "#c6f432", fg: "#0b0d12" },
  "brand-film": { label: "Brand film", word: "film", bg: "#280cf2", fg: "#f1ece2" },
  "scroll-stopper": { label: "Scroll-stopper", word: "stop", bg: "#ff5b4a", fg: "#0b0d12" },
  "real-estate": { label: "Real-estate walkthrough", word: "tour", bg: "#f1ece2", fg: "#0b0d12" },
  explainer: { label: "Explainer", word: "how", bg: "#4cc9ff", fg: "#0b0d12" },
};

/** width ÷ height */
export const AI_VIDEO_RATIO: Record<AiVideoFormat, number> = {
  "9:16": 9 / 16,
  "3:4": 3 / 4,
  "1:1": 1,
  "16:9": 16 / 9,
};

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;
const SELVI = "Selvi Furniture";

/*
 * The films in the founder's "AI Videos by marketlube" Drive folder. Each
 * preview is a muted 8–15 s cut; `full` opens the whole film with sound.
 * ORDER IS THE DISPLAY ORDER, curated for the justified rows (row height
 * follows the grid's width, ai-videos.module.css), so every row is full,
 * the last one too, in BOTH lists: all 15 films on the review copy and the
 * 14 the live site shows while the lounge-chair film is on hold (`hold`).
 * W = 16:9, T = 3:4, V = 9:16, L = the held film:
 *   from 1280 px   WTVVV · VWTVL · WTVVV        live: WTVVV · VWTV · WTVVV
 *   768-1279 px    WT · VVVV · WT · VLW · TVVV  live: the 4th row is VW
 * Kinds of film alternate down the list. Adding, removing or holding a film
 * moves every break after it: re-check both lists from 768 to 3440 px, and
 * keep each 9:16 tile at least as wide as its widest caption line ("For
 * Ynad Mount Resort" 134 px, "Retail & E-commerce" 128 px; the narrowest
 * is 134 px at 768). The phone list shows the first four (all three
 * formats); the home teaser picks its own films, newest first.
 */
const allFilms: AiVideo[] = [
  {
    id: "every-city-has-its-rhythm",
    title: "Every city has its rhythm",
    brief: "A courier film across sea, air, the sorting hall and Dubai's roads.",
    format: "16:9",
    category: "brand-film",
    client: "ZAJEL",
    src: "/ai-videos/every-city-has-its-rhythm.mp4",
    poster: "/ai-videos/every-city-has-its-rhythm.webp",
    full: drive("1PhVd07KBbSdoXsQ9OsKRcJW_nUd0vemb"),
    length: 32,
    date: "2026-09-22",
    placeholder: false,
  },
  {
    id: "a-divine-visit",
    title: "A divine visit",
    brief: "Little Ganesha and his mouse tour the showroom, for Ganesh Chaturthi.",
    format: "3:4",
    category: "festive",
    client: SELVI,
    industry: "retail-ecommerce",
    src: "/ai-videos/a-divine-visit.mp4",
    poster: "/ai-videos/a-divine-visit.webp",
    full: drive("1f0CJ3am1pDhrM5CyxhXmj483sFjVZNR6"),
    length: 31,
    date: "2026-09-11",
    placeholder: false,
  },
  {
    id: "maveli-comes-home",
    title: "Maveli comes home",
    brief: "King Mahabali sits down on a new sofa beside the pookalam, for Onam.",
    format: "9:16",
    category: "festive",
    client: SELVI,
    industry: "retail-ecommerce",
    src: "/ai-videos/maveli-comes-home.mp4",
    poster: "/ai-videos/maveli-comes-home.webp",
    full: drive("1wBPh8QQ1S1hjnTMM5DUPjWWKVt5j7QvN"),
    length: 12,
    date: "2026-08-13",
    placeholder: false,
  },
  {
    id: "aadi-offer-airlift",
    title: "Aadi offer airlift",
    brief: "A helicopter flies a gift-loaded sofa over the city for the Aadi sale.",
    format: "9:16",
    category: "scroll-stopper",
    client: SELVI,
    industry: "retail-ecommerce",
    src: "/ai-videos/aadi-offer-airlift.mp4",
    poster: "/ai-videos/aadi-offer-airlift.webp",
    full: drive("1s8lwfsI3xSTOiuMKsq0umc1DMgq4sgeO"),
    length: 12,
    date: "2026-07-28",
    placeholder: false,
  },
  {
    id: "escape-to-the-hills",
    title: "Escape to the hills",
    brief: "From a desk piled with files to a family drive up to a hill resort.",
    format: "9:16",
    category: "brand-film",
    client: "Ynad Mount Resort",
    industry: "hotels-tourism",
    src: "/ai-videos/escape-to-the-hills.mp4",
    poster: "/ai-videos/escape-to-the-hills.webp",
    full: drive("1zzIrtl7SAmExEgZ3CAK68plYvM-aHSHW"),
    length: 39,
    date: "2026-03-09",
    placeholder: false,
  },
  {
    id: "blank-to-beautiful",
    title: "Blank to beautiful",
    brief: "An empty white room furnishes itself, piece by piece.",
    format: "9:16",
    category: "product-film",
    client: SELVI,
    industry: "retail-ecommerce",
    src: "/ai-videos/blank-to-beautiful.mp4",
    poster: "/ai-videos/blank-to-beautiful.webp",
    full: drive("1FdLM2atrhgy5FYa4Ptz-sMga2ZNm5kbd"),
    length: 13,
    date: "2026-07-21",
    placeholder: false,
  },
  {
    id: "diwali-at-home",
    title: "Diwali at home",
    brief: "A family Diwali, from sweets on the sofa to fireworks on the balcony.",
    format: "16:9",
    category: "festive",
    client: SELVI,
    industry: "retail-ecommerce",
    src: "/ai-videos/diwali-at-home.mp4",
    poster: "/ai-videos/diwali-at-home.webp",
    full: drive("1-7EFPNG4-TIKyqHDmBmexFpaLkYrMME_"),
    length: 24,
    date: "2025-10-16",
    placeholder: false,
  },
  {
    id: "comfort-with-a-view",
    title: "Comfort with a view",
    brief: "Two armchairs on a terrace, open to the clouds.",
    format: "3:4",
    category: "product-film",
    client: SELVI,
    industry: "retail-ecommerce",
    src: "/ai-videos/comfort-with-a-view.mp4",
    poster: "/ai-videos/comfort-with-a-view.webp",
    full: drive("1hWt5AmCPjTHaSw6wKylDjsWeK7oYwkoT"),
    length: 10,
    date: "2026-09-08",
    placeholder: false,
  },
  {
    id: "once-she-stitched",
    title: "Once, she stitched",
    brief: "An Eid story of a mother, a son and the clothes she stitched.",
    format: "9:16",
    category: "festive",
    client: "Tailor on Wheels",
    industry: "fashion-textiles",
    src: "/ai-videos/once-she-stitched.mp4",
    poster: "/ai-videos/once-she-stitched.webp",
    full: drive("1JJCbCSGyrqgTOZJdvdS8uBxWCknlKFGF"),
    length: 34,
    date: "2025-06-02",
    placeholder: false,
  },
  {
    id: "lounge-chair-in-the-round",
    title: "Lounge chair in the round",
    brief: "A lounge chair, lamp and side table turning in a clean studio set.",
    format: "9:16",
    category: "product-film",
    src: "/ai-videos/lounge-chair-in-the-round.mp4",
    poster: "/ai-videos/lounge-chair-in-the-round.webp",
    full: drive("1_eEFHnuodTrryOOidn5VQJZo52kpktqi"),
    length: 14,
    date: "2026-07-01",
    placeholder: false,
    // no brand on screen, a CGI look that frames alone can't tell from a 3D render (H5: a 3D render is
    // never called AI), Drive file "Selvi - b.mp4", and "SIMLY ICONIC" baked into the export
    hold: "PENDING #18: is it an AI film or a 3D render, and whose is it? Re-export without the SIMLY ICONIC typo if it stays",
  },
  {
    id: "time-changes-comfort-remains",
    title: "Time changes, comfort remains",
    brief: "A couple's living room, from vintage cane to a modern sofa, in one cut.",
    format: "16:9",
    category: "brand-film",
    client: SELVI,
    industry: "retail-ecommerce",
    src: "/ai-videos/time-changes-comfort-remains.mp4",
    poster: "/ai-videos/time-changes-comfort-remains.webp",
    full: drive("1KNN2vdbj403DP9PTsmEviTxwaBqrnpIL"),
    length: 23,
    date: "2026-09-10",
    placeholder: false,
  },
  {
    id: "made-for-your-moments",
    title: "Made for your moments",
    brief: "A book, a nap and a dog, all on the same white sofa.",
    format: "3:4",
    category: "product-film",
    client: SELVI,
    industry: "retail-ecommerce",
    src: "/ai-videos/made-for-your-moments.mp4",
    poster: "/ai-videos/made-for-your-moments.webp",
    full: drive("1labplGYVCrtRMC8F37NdrT5gHEkZs_91"),
    length: 8,
    date: "2026-09-08",
    placeholder: false,
  },
  {
    id: "every-long-stand",
    title: "Every long stand",
    brief: "A banner atop a city mast: every long stand deserves a comfortable end.",
    format: "9:16",
    category: "scroll-stopper",
    client: SELVI,
    industry: "retail-ecommerce",
    src: "/ai-videos/every-long-stand.mp4",
    poster: "/ai-videos/every-long-stand.webp",
    full: drive("1pEwSQIETFJrFdfCVguEUco5zbM-iZMV1"),
    length: 9,
    date: "2026-07-04",
    placeholder: false,
  },
  {
    id: "the-best-bonds",
    title: "The best bonds feel like home",
    brief: "A sister ties a rakhi on the living-room sofa, for Raksha Bandhan.",
    format: "9:16",
    category: "festive",
    client: SELVI,
    industry: "retail-ecommerce",
    src: "/ai-videos/the-best-bonds.mp4",
    poster: "/ai-videos/the-best-bonds.webp",
    full: drive("1xw16mON9rKeL0fn6Ji5Jv5Y-s1V8G02m"),
    length: 15,
    date: "2026-08-13",
    placeholder: false,
  },
  {
    id: "land-on-luxury",
    title: "Land on luxury",
    brief: "A run, a leap and a soft landing on a deep, textured sofa.",
    format: "9:16",
    category: "product-film",
    client: SELVI,
    industry: "retail-ecommerce",
    src: "/ai-videos/land-on-luxury.mp4",
    poster: "/ai-videos/land-on-luxury.webp",
    full: drive("1vGjVVqX67aOkW81K1g7btn73Ecq8ZTrK"),
    length: 15,
    date: "2026-06-30",
    placeholder: false,
  },
];

/**
 * The films this build shows, in display order: all of them on the review
 * copy, none on hold on the live site (`hold`). Every page and helper reads
 * this list, so a held film can't surface anywhere on marketlube.in.
 */
export const aiVideos: AiVideo[] = IS_LIVE ? allFilms.filter((v) => !v.hold) : allFilms;

/** A real, playable film (not a sample slot) */
export function isLiveAiVideo(v: AiVideo): boolean {
  return !v.placeholder && Boolean(v.src);
}

/** At least one real film is up → /ai-videos may be indexed */
export const aiVideosLive = aiVideos.some(isLiveAiVideo);

/** Display order: real films first, then sample slots, each as written */
export function sortAiVideos(list: AiVideo[] = aiVideos): AiVideo[] {
  return [...list.filter(isLiveAiVideo), ...list.filter((v) => !isLiveAiVideo(v))];
}

/** Categories that have at least one entry, in filter order */
export function aiVideoCategoriesIn(list: AiVideo[] = aiVideos) {
  return (Object.keys(aiVideoCategories) as AiVideoCategory[])
    .filter((key) => list.some((v) => v.category === key))
    .map((key) => ({ key, label: aiVideoCategories[key].label, color: aiVideoCategories[key].bg }));
}

/** "0:32" */
export function formatLength(seconds: number): string {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
