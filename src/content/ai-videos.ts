/**
 * AI videos — the showcase behind /ai-videos and the home teaser.
 *
 * ADDING A FILM = ONE ENTRY in `aiVideos` below:
 *   1. Put a short muted preview MP4 (8–15 s, ≤ 2.5 MB, H.264) and a WebP
 *      poster in /public/ai-videos/, or paste a Cloudinary URL as `src`
 *      (Cloudinary sources get a trimmed, muted, width-capped preview and a
 *      first-frame poster automatically).
 *   2. Link the original as `full` (e.g. its Google Drive view link) and
 *      set `length` to its real running time.
 *   3. Put the whole film with sound, encoded for the web, at
 *      /public/ai-videos/full/<id>.mp4 and set `film` to that path: the film
 *      viewer plays it (H.264 + AAC 128 kbit/s, fast-start, 720 px on the
 *      short side, CRF 25 capped at 2 Mbit/s; recipe in
 *      docs/research/ai-videos.md).
 *   4. Set `client` only when the brand is plainly in the film and it's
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
 * - No film is held back from the live site (founder, 1 Oct 2026: "dont
 *   hold from launch for furnix, no projects need hold back"): the review
 *   copy and marketlube.in show the same films. An open question about a
 *   film (the lounge-chair film's export typo, which AI tools to credit:
 *   PENDING-FROM-FOUNDER #18) is a note there, never a hold.
 */
import type { IndustrySlug } from "@/content/types";

export type AiVideoFormat = "9:16" | "3:4" | "1:1" | "16:9";

export type AiVideoCategory =
  | "festive"
  | "product-film"
  | "brand-film"
  | "scroll-stopper"
  | "real-estate"
  | "explainer"
  /** a client's own shoot, edited by us (not AI-made): /video-edits only (src/content/video-edits.ts) */
  | "reel-edit"
  /** motion graphics our team animates in code, no footage (not AI-made): /videos only (src/content/motion-videos.ts) */
  | "motion";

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
  /**
   * A real shoot of the client's, edited by our team (not made with AI): /video-edits only. The film viewer then
   * carries no "AI-made" label and its VideoObject says it was cut from the client's own shoot.
   */
  edit?: boolean;
  /**
   * Motion graphics our team animated in code (type, colour blocks, our sites' screens; no footage, not AI-generated):
   * src/content/motion-videos.ts. The film viewer carries no "AI-made" label.
   */
  motion?: boolean;
  /** links the caption to /industries/[slug] */
  industry?: IndustrySlug;
  /** tools really used on this film, e.g. ["Veo", "Premiere Pro"] */
  tools?: string[];
  /** muted preview MP4: "/ai-videos/film.mp4" or a Cloudinary video URL */
  src?: string;
  /** poster image URL; optional for Cloudinary sources (first frame is derived) */
  poster?: string;
  /** the original with sound, e.g. its Drive view link (the source of `film`) */
  full?: string;
  /**
   * The whole film with sound, self-hosted: what the film viewer plays when a
   * tile is opened (/public/ai-videos/full/<id>.mp4, sized as FILM_SIZE)
   */
  film?: string;
  /** running time of the whole film, in seconds */
  length?: number;
  /** "YYYY-MM-DD", the VideoObject uploadDate */
  date?: string;
  /** the big word on a sample tile; defaults to the category's word */
  word?: string;
  /** true = sample slot with no film yet; never shown as real work */
  placeholder: boolean;
  /**
   * A client campaign (a key of `aiVideoCampaigns`): its films show together in
   * their own justified row above the grid, so the grid's curated rows stay as
   * they are. They still count, play and carry VideoObjects like every film.
   */
  campaign?: AiVideoCampaign;
}

export type AiVideoCampaign = "tagus" | "selvi-deepavali";

/** Campaign rows on /ai-videos, in display order */
export const aiVideoCampaigns: Record<AiVideoCampaign, { title: string; lead: string }> = {
  // founder, 27 Oct 2026: "post these ai videos to our website"
  // 10 Nov 2026 (founder: "post the tagus and selvi videos on our website"): the fourth film, a car moved from
  // Riyadh to Dubai, from the client's own script
  tagus: {
    // 12 Nov 2026 (founder: "make new video for tagus. once done, both should be added on our website"): the fifth film,
    // a car shipped from Jeddah to London, from the storyboard the client selected
    title: "Tagus Global: five films for a Saudi international mover",
    lead: "A fast reel from enquiry to new home, a cinematic brand film, a reel on why stronger 5-ply boxes matter, a car moved door to door from Riyadh to Dubai, and one shipped from Jeddah to London. Built from the client's own scripts and storyboards, with one Saudi cast and the client's logo on every carton, truck, container and uniform.",
  },
  // 10 Nov 2026 (same request): the client asked for a modern, contemporary Deepavali film; storyboarded first,
  // approved, then made. The store is never shown (client's wish); Selvi arrives with the delivery.
  "selvi-deepavali": {
    title: "Selvi Furniture: a modern Deepavali film",
    lead: "Their first Deepavali in their own flat, twelve family members coming, and one very small sofa. A curved sofa from Selvi grows with the guest list. Storyboarded first, approved by the client, then made with AI and finished by our team.",
  },
};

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
  "reel-edit": { label: "Reel edit", word: "edit", bg: "#c6f432", fg: "#0b0d12" },
  motion: { label: "Motion video", word: "motion", bg: "#ff6b2c", fg: "#0b0d12" },
};

/** Pixel size of the viewer's copy (`film`) per format: 720 on the short side */
export const FILM_SIZE: Record<AiVideoFormat, { width: number; height: number }> = {
  "9:16": { width: 720, height: 1280 },
  "3:4": { width: 720, height: 960 },
  "1:1": { width: 720, height: 720 },
  "16:9": { width: 1280, height: 720 },
};

/** width ÷ height */
export const AI_VIDEO_RATIO: Record<AiVideoFormat, number> = {
  "9:16": 9 / 16,
  "3:4": 3 / 4,
  "1:1": 1,
  "16:9": 16 / 9,
};

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;
/** The film viewer's copy of a film (see `film`) */
const hosted = (id: string) => `/ai-videos/full/${id}.mp4`;
const SELVI = "Selvi Furniture";
const TAGUS = "Tagus Global";

/*
 * The films in the founder's "AI Videos by marketlube" Drive folder. Each
 * preview is a muted 8–15 s cut; `film` is the whole film with sound, which
 * the film viewer plays (`full` is the Drive original it was made from).
 * ORDER IS THE DISPLAY ORDER, curated for the justified rows (row height
 * follows the grid's width, ai-videos.module.css), so every row is full,
 * the last one too, with all 15 films: the review copy and the live site
 * show the same list. W = 16:9, T = 3:4, V = 9:16:
 *   from 1280 px   WTVVV · VWTVV · WTVVV
 *   768-1279 px    WT · VVVV · WT · VVW · TVVV
 * Kinds of film alternate down the list. Adding or removing a film moves
 * every break after it: re-check from 768 to 3440 px, and keep each 9:16
 * tile at least as wide as its widest caption line ("For Ynad Mount
 * Resort" 134 px, "Retail & E-commerce" 128 px; the narrowest is 134 px at
 * 768). The phone list shows the first four (all three formats); the home
 * teaser picks its own films, newest first.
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
    film: hosted("every-city-has-its-rhythm"),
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
    film: hosted("a-divine-visit"),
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
    film: hosted("maveli-comes-home"),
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
    film: hosted("aadi-offer-airlift"),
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
    film: hosted("escape-to-the-hills"),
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
    film: hosted("blank-to-beautiful"),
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
    film: hosted("diwali-at-home"),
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
    film: hosted("comfort-with-a-view"),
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
    film: hosted("once-she-stitched"),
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
    film: hosted("lounge-chair-in-the-round"),
    length: 14,
    date: "2026-07-01",
    placeholder: false,
    // no brand on screen, so no `client` (its Drive file is "Selvi - b.mp4"). Notes in PENDING #18, not a
    // hold: the export has "SIMLY ICONIC" baked in (a re-export without the typo replaces this preview),
    // and which AI tools to credit is open (no `tools` until the founder names them)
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
    film: hosted("time-changes-comfort-remains"),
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
    film: hosted("made-for-your-moments"),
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
    film: hosted("every-long-stand"),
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
    film: hosted("the-best-bonds"),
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
    film: hosted("land-on-luxury"),
    length: 15,
    date: "2026-06-30",
    placeholder: false,
  },
  // Tagus Global's campaign (founder, 27 Oct 2026): its own row above the grid (`campaign`), so the rows above
  // keep their curated order. Made on Higgsfield; `date` is each final's export date.
  {
    id: "moving-abroad-made-easy",
    title: "Moving abroad, made easy",
    brief: "From one enquiry to a new home abroad, in 46 fast seconds.",
    format: "9:16",
    category: "scroll-stopper",
    client: TAGUS,
    tools: ["Higgsfield", "Nano Banana Pro", "Kling 4.0", "ElevenLabs", "Sonilo"],
    src: "/ai-videos/moving-abroad-made-easy.mp4",
    poster: "/ai-videos/moving-abroad-made-easy.webp",
    film: hosted("moving-abroad-made-easy"),
    length: 46,
    date: "2026-10-26",
    placeholder: false,
    campaign: "tagus",
  },
  {
    id: "every-move-begins-with-a-question",
    title: "Every move begins with a question",
    brief: "A cinematic film: the survey, the packing, then road, sea and air.",
    format: "16:9",
    category: "brand-film",
    client: TAGUS,
    tools: ["Higgsfield", "Nano Banana Pro", "Kling 4.0", "ElevenLabs", "Sonilo", "Mirelo"],
    src: "/ai-videos/every-move-begins-with-a-question.mp4",
    poster: "/ai-videos/every-move-begins-with-a-question.webp",
    film: hosted("every-move-begins-with-a-question"),
    length: 46,
    date: "2026-10-26",
    placeholder: false,
    campaign: "tagus",
  },
  {
    id: "ordinary-boxes-crush",
    title: "Ordinary boxes crush",
    brief: "Why Tagus packs in 5-ply board, not standard 3-ply.",
    format: "9:16",
    category: "explainer",
    client: TAGUS,
    tools: ["Higgsfield", "Nano Banana Pro", "GPT Image 2.5", "Kling 4.0", "ElevenLabs", "Sonilo", "Mirelo"],
    src: "/ai-videos/ordinary-boxes-crush.mp4",
    poster: "/ai-videos/ordinary-boxes-crush.webp",
    film: hosted("ordinary-boxes-crush"),
    length: 24,
    date: "2026-10-27",
    placeholder: false,
    campaign: "tagus",
  },
  {
    id: "your-vehicles-journey-made-easier",
    title: "Your vehicle's journey, made easier",
    brief: "A car moved door to door, from Riyadh to Dubai.",
    format: "9:16",
    category: "explainer",
    client: TAGUS,
    tools: ["Higgsfield", "GPT Image 2.6", "Kling 4.0", "ElevenLabs", "Sonilo"],
    src: "/ai-videos/your-vehicles-journey-made-easier.mp4",
    poster: "/ai-videos/your-vehicles-journey-made-easier.webp",
    film: hosted("your-vehicles-journey-made-easier"),
    length: 41,
    date: "2026-11-07",
    placeholder: false,
    campaign: "tagus",
  },
  {
    id: "from-saudi-arabia-to-the-world",
    title: "From Saudi Arabia, to the world",
    brief: "A car shipped from Jeddah to a new doorstep in London.",
    format: "9:16",
    category: "explainer",
    client: TAGUS,
    tools: ["Higgsfield", "GPT Image 2.6", "Kling 4.0", "ElevenLabs", "Sonilo"],
    src: "/ai-videos/from-saudi-arabia-to-the-world.mp4",
    poster: "/ai-videos/from-saudi-arabia-to-the-world.webp",
    film: hosted("from-saudi-arabia-to-the-world"),
    length: 43,
    date: "2026-11-12",
    placeholder: false,
    campaign: "tagus",
  },
  // Selvi Furniture's modern Deepavali film (10 Nov 2026): its own campaign row, so the grid's curated rows stay
  // as they are. `date` is the final's export date. The earlier traditional cut the client turned down is not shown.
  {
    id: "room-for-everyone",
    title: "Room for everyone",
    brief: "Twelve guests, one tiny sofa, and a first Deepavali in a new flat.",
    format: "9:16",
    category: "festive",
    client: SELVI,
    industry: "retail-ecommerce",
    tools: ["Higgsfield", "GPT Image 2.6", "Kling 4.0", "ElevenLabs", "Mirelo"],
    src: "/ai-videos/room-for-everyone.mp4",
    poster: "/ai-videos/room-for-everyone.webp",
    film: hosted("room-for-everyone"),
    length: 45,
    date: "2026-11-07",
    placeholder: false,
    campaign: "selvi-deepavali",
  },
];

/**
 * The films, in display order: the same list on the review copy and the
 * live site (no film is held back). Every page and helper reads this list.
 */
export const aiVideos: AiVideo[] = allFilms;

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
