/**
 * Home hero "work wall": a contact sheet of solid-colour WORD tiles (what we
 * do) mixed with REAL WORK, drawn from every piece of real work on the site
 * (src/lib/work-slides.ts library(): real projects, brand studies, live AI
 * films, case-study stills) plus the case-study stills of the sites we built
 * that carry a living capture and every verified search result a study shows
 * (its rankings' screenshots), newest first. One source of truth: a project,
 * study, film, capture or ranking screenshot added later joins the wall with
 * no change here.
 *
 * The page renders 44 media cards and the word tiles. The newest work sits
 * centre stage at first paint; every shuffle (by hand, or on its own every
 * few seconds) deals the cards again and brings the next pieces of the
 * queue in, so the whole body of work cycles through the middle. The page
 * carries the first paint's pieces and the queue's next few; the whole
 * queue is /wall-deck.json (src/app/wall-deck.json/route.ts), fetched after
 * load.
 *
 * Rules (the content audits of 30 Sep and 1 Oct 2026, applied by the data
 * itself): real work only, linked where the site links it; labels name the
 * client as the data does plus the craft ("Skymark Education", "Website
 * design"; Hiline's pictures say "First website", from their own alt text);
 * stills only for case studies (a site we built carries its living capture:
 * hovering the tile scrolls the page); no stock, no account captures, no
 * concepts or placeholders (library() drops them, IS_LIVE included).
 *
 * Server only: it reads IS_LIVE through the content helpers. The client
 * components take the plain props built here (WallDeck).
 */
import { library, orderSlides, sameClient, captureFor, siteLabel, today, fnv, CRAFT_LABEL, type WorkSlide } from "@/lib/work-slides";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { isCaseStudyLinkable } from "@/components/case-studies/linkable";
import { hasFilm, media, type MediaKey } from "@/content/media";
import { aiVideos } from "@/content/ai-videos";
import { packSrc } from "@/components/work-slider/pack";
import { CLASS_ASPECT, CLASS_JITTER, classOf, wallHeight } from "@/components/home/wall/layout";
import { dealOrder, dealRows, fitWidth, seeded } from "@/components/home/wall/deal";
import type { ServiceSlug } from "@/content/types";

/* ———————————————————————— Client props ———————————————————————— */

/** A solid-colour word tile */
export interface WallWord {
  word: string;
  /** rendered width of `word` in em (Poppins 600, -0.06em tracking) */
  em: number;
  bg: string;
  fg: string;
  href: string;
  /** hover label, line 1 */
  t: string;
  /** hover label, line 2 */
  c: string;
}

/** One piece of real work, as the client gets it (short keys: the page carries 54, /wall-deck.json all of them) */
export interface WallPiece {
  id: string;
  /** raw src for next/image (packed, work-slider/pack.ts): the picture, or a video's first frame */
  s: string;
  /** width / height of `s` */
  r: number;
  /** shape (layout.ts CLASS_ASPECT): a piece only ever swaps into a card of its own shape */
  q: number;
  alt: string;
  /** hover label: the client (or the piece's own name) and the craft */
  t: string;
  c: string;
  href: string;
  /** resting veil opacity */
  d: number;
  /** CSS object-position */
  f?: string;
  /** a moving piece: its file in /public ("/ai-videos/x.mp4"), played as it is */
  v?: string;
  /** a site we built: its living capture (tall image), scrolled while the tile is hovered */
  l?: { s: string; w: number; h: number; bg: string };
}

/** A piece as /wall-deck.json serves it (decorative once dealt: no alt text) */
export type WallQueuePiece = Omit<WallPiece, "alt">;

export interface WallCard {
  /** aspect (width in row heights); fixed for the card's life */
  a: number;
  /** aspect class of a media card (-1 for a word) */
  q: number;
  word?: WallWord;
}

export interface WallDeck {
  cards: WallCard[];
  /** the first paint's pieces (card i shows piece i), then the head of the queue */
  pieces: WallPiece[];
  /** card → piece index at first paint (-1 for words) */
  assign: number[];
  /** first-paint rows (card indices, left to right); placeRows() gives the boxes on either side */
  rows: number[][];
  /** plane size in row heights */
  width: number;
  height: number;
  /** the "hi" card (always dealt into the first view), or -1 */
  anchor: number;
  /** the first card dealt: a wide still, top centre, the first view's largest picture */
  lead: number;
}

/* ———————————————————————— Word tiles ———————————————————————— */

/** Measured in headless Chrome at 100px (Poppins 600, -0.06em) */
const EM: Record<string, number> = {
  hi: 0.819,
  websites: 4.032,
  branding: 4.236,
  videos: 2.995,
  marketing: 4.796,
  crm: 1.874,
  social: 2.659,
  seo: 1.62,
  apps: 2.339,
  design: 3.097,
  reels: 2.161,
  ads: 1.721,
  packaging: 4.975,
  growth: 3.253,
  "ui/ux": 2.326,
};

/* Confident solids that sit well on black-blue */
const C = {
  electric: "#280cf2",
  blue: "#1f48ff",
  cyan: "#4cc9ff",
  lime: "#c6f432",
  tangerine: "#ff6b2c",
  sun: "#ffd23f",
  cream: "#f1ece2",
  white: "#f5f7ff",
  navy: "#0a1873",
  ink: "#0b1024",
} as const;

const svc = (slug: ServiceSlug) => `/services/${slug}`;

/** [word, aspect, bg, fg, href, title, discipline] */
const WORDS: [string, number, string, string, string, string, string][] = [
  ["hi", 0.95, C.electric, C.white, "/contact", "Say hi", "Start a project"],
  ["websites", 1.9, C.cream, C.electric, svc("web-development"), "Websites", "Web development"],
  ["branding", 2.1, C.tangerine, C.ink, svc("branding"), "Branding", "Brand identity"],
  ["marketing", 2.3, C.lime, C.ink, svc("performance-marketing"), "Marketing", "Performance marketing"],
  ["social", 1.5, C.sun, C.ink, svc("social-media-marketing"), "Social", "Social media marketing"],
  ["videos", 1.6, C.ink, C.lime, svc("video-production"), "Videos", "Video production"],
  ["crm", 1.6, C.navy, C.cyan, svc("crm-development"), "CRM", "CRM development"],
  ["design", 1.6, C.white, C.ink, svc("branding"), "Design", "Brand & graphic design"],
  ["seo", 1.4, C.cyan, C.navy, svc("seo"), "SEO", "Search engine optimisation"],
  ["packaging", 2.3, C.navy, C.cream, svc("packaging-design"), "Packaging", "Packaging design"],
  ["ads", 1.45, C.sun, C.electric, svc("performance-marketing"), "Ads", "Meta & Google ads"],
  ["growth", 1.7, C.blue, C.lime, svc("performance-marketing"), "Growth", "Growth marketing"],
  // app development is gated (noindex until 2 shipped apps, KEYWORDS §1.2): the tile points at app UI design
  ["apps", 1.6, C.cream, C.ink, svc("ui-ux-design"), "App UI", "UI/UX design"],
  ["reels", 1.6, C.ink, C.tangerine, svc("social-media-marketing"), "Reels", "Short-form video"],
  ["ui/ux", 1.6, C.white, C.electric, svc("ui-ux-design"), "UI/UX", "UI/UX design"],
];

/* ———————————————————————— Media cards ———————————————————————— */

/** 44 media cards (tall, square, 4:3, wide): about 49 row heights of work beside the words' 26 */
const QUOTA = [11, 14, 6, 13];
const ROWS = 7;
/** First-paint cards dealt first (with "hi" and two words among them): the newest work, centre stage */
const LEAD = 10;
/** Pieces of the queue the page carries (a laptop's first deal brings in 8): the rest is /wall-deck.json */
const CARRY = 10;
/** Cards a client may hold at first paint, beyond its first */
const PER_CLIENT = 3;

/** Resting veils tuned by eye for the wall's first pieces (bright white mockups up, dark stage shots down) */
const DIM: Partial<Record<MediaKey, number>> = {
  evergreenCover: 0.7,
  proteinMobile: 0.52,
  kursiiFleet: 0.55,
  teaCup: 0.66,
  motoLogo: 0.5,
  proteinPineapple: 0.64,
  teaLogoOrange: 0.66,
  hilineMobile: 0.55,
  motoIdCards: 0.6,
  reelSkymarkAustria: 0.55,
  evergreenStationery: 0.64,
  proteinLogo: 0.64,
  motoCap: 0.62,
  skymarkLaptop: 0.64,
  bosqFilmRed: 0.6,
  kursiiHero: 0.42,
  teaBoxes: 0.55,
  proteinChoco: 0.55,
  motoWeb: 0.5,
  proteinReel: 0.55,
  teaHero: 0.45,
  motoSignage: 0.6,
  teaLogoArabic: 0.66,
  kursiiBillboard: 0.64,
  accoundingsDash: 0.64,
  bosqFilmLime: 0.6,
  proteinJar: 0.64,
  evergreenSpread: 0.66,
  skymarkMobile: 0.55,
  socialTailor: 0.66,
  hilineLaptop: 0.55,
  reelFestival: 0.55,
  kursiiPattern: 0.5,
  kursiiStorefront: 0.55,
  motoHoodies: 0.55,
  proteinTablet: 0.64,
  evergreenFeed: 0.6,
  proteinBillboard: 0.6,
  teaScooter: 0.62,
  teaSign: 0.6,
  // Tejori's posts (7 Oct 2026), set from each post's mean brightness until checked by eye: the white
  // ones rest like the white screens, the dark close-ups a little lighter (its two stat posts never
  // reach the wall: work-slides.ts EXCLUDE)
  tejoriSearchSolution: 0.76,
  tejoriGoodbye: 0.74,
  tejoriHidingScalp: 0.7,
  tejoriGuys: 0.7,
  tejoriFace: 0.56,
  tejoriHairline: 0.55,
  tejoriScalpStandard: 0.48,
  // its profile on the phone mockup: a light teal ground (mean 0.6) around a dark phone
  tejoriProfile: 0.62,
};

/** Everything else by craft: screens are mostly white (a heavier veil, so they rest as low as the rest), films darker */
const CRAFT_DIM: Record<WorkSlide["craft"], number> = {
  website: 0.76,
  store: 0.76,
  seo: 0.76,
  crm: 0.74,
  software: 0.7,
  ui: 0.74,
  app: 0.66,
  identity: 0.64,
  packaging: 0.64,
  print: 0.66,
  social: 0.64,
  ads: 0.6,
  video: 0.56,
  film3d: 0.58,
  aifilm: 0.56,
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Hover label: [client or the piece's own name, craft]; "First website" where the data says so (Hiline) */
function labelOf(s: WorkSlide): [string, string] {
  const k = s.label.indexOf(" · ");
  const words = k >= 0 ? s.label.slice(k + 3) : s.client ? CRAFT_LABEL[s.craft] : s.label;
  const title = s.client ?? s.title ?? s.label;
  const cat = /\bfirst website\b/i.test(s.alt) ? "First website" : cap(words);
  return [title, cat === title ? cap(CRAFT_LABEL[s.craft]) : cat];
}

type Found = { src?: string; alt?: string; width?: number; height?: number; kind?: string; live?: string; position?: string };

/** Every image in the case studies that carries a living capture (`live`), each file once */
function liveStills(): Map<string, Found> {
  const out = new Map<string, Found>();
  const seen = new Set<object>();
  const walk = (o: unknown) => {
    if (!o || typeof o !== "object" || seen.has(o)) return;
    seen.add(o);
    if (Array.isArray(o)) return o.forEach(walk);
    const f = o as Found & Record<string, unknown>;
    if (typeof f.src === "string" && typeof f.live === "string" && typeof f.alt === "string" && f.width && f.height && !out.has(f.src))
      out.set(f.src, f);
    for (const v of Object.values(f)) if (v && typeof v === "object") walk(v);
  };
  caseStudies.forEach(walk);
  return out;
}

/** The capture shot a still pairs with: desktop for a landscape still, the phone for a portrait one */
function liveOf(cap: ReturnType<typeof captureFor>, ratio: number): WallPiece["l"] {
  if (!cap) return undefined;
  const shot = ratio >= 1 ? cap.desktop : cap.mobile;
  return { s: shot.src, w: shot.width, h: shot.height, bg: shot.bg };
}

/** A project's home-page still (its alt says so) pairs with the project's capture */
const HOME = /\bhome ?page\b/i;

/** A ranking proof's words, as the slide library words its own (work-slides.ts GOOGLE) */
const GOOGLE = "Google result";

type Item = WorkSlide & { piece: WallPiece };

/** Every piece the wall may show, newest first (the fresh head rotating daily, as every placement does) */
function pool(day: string): Item[] {
  const lib = library();
  const known = new Set(lib.map((s) => s.src));
  const live = liveStills();
  const films = new Map(aiVideos.map((v) => [`f:${v.id}`, v]));

  // 1. Stills of the sites we built that the case studies pair with a living capture and no slide carries yet
  const extra: WorkSlide[] = [];
  let n = 0;
  for (const [src, f] of live) {
    const cs = f.live ? getCaseStudy(f.live) : undefined;
    const site = cs ? captureFor({ caseStudy: cs.slug }) : undefined;
    if (known.has(src) || !cs || !site || !isCaseStudyLinkable(cs.slug) || f.kind === "photo") continue;
    extra.push({
      id: `c:${cs.slug}:live:${n++}`,
      src,
      ratio: f.width! / f.height!,
      alt: f.alt!,
      client: cs.name,
      craft: "website",
      // the capture's own words: "website", or "website design" for a site we designed but did not build (Skymark)
      label: `${cs.name} · ${siteLabel(site).split(" · ")[1] ?? "website"}`,
      href: `/case-studies/${cs.slug}`,
      services: ["web-development"],
      market: "india",
      added: cs.published.slice(0, 10),
      source: "case",
      order: 0,
      focus: f.position,
    });
  }

  // 2. Every verified search result a case study shows (rankings[].evidence: a dated screenshot of a
  //    real search) that no slide carries yet: ranking proof joins the wall the day it joins its study,
  //    with no table to keep in step (the slide library lists some of them, not all)
  for (const cs of caseStudies) {
    if (!isCaseStudyLinkable(cs.slug)) continue;
    cs.rankings.forEach((r, k) => {
      const ev = r.status === "verified" ? r.evidence : undefined;
      if (!ev || known.has(ev.src)) return;
      known.add(ev.src);
      const words = /\bgoogle\b/i.test(r.engine) ? GOOGLE : `${r.engine.split(" · ")[0]} result`;
      extra.push({
        id: `c:${cs.slug}:rank:${k}`,
        src: ev.src,
        ratio: ev.width / ev.height,
        alt: ev.alt,
        client: cs.name,
        craft: "seo",
        label: `${cs.name} · ${words}`,
        href: `/case-studies/${cs.slug}`,
        services: ["seo"],
        market: "india",
        added: cs.published.slice(0, 10),
        source: "case",
        order: 0,
        // the crop runs from the search box down to the client's result, left aligned: near the top
        // in a screenshot of the top of the results (it has a position), at the bottom in a scrolled one
        focus: r.position ? "0% 0%" : "0% 100%",
        words,
      });
    });
  }

  // 3. A client whose case study is new counts as new work on the wall (Hiline, Big Deals, Willmount:
  //    their pictures came from the old portfolio, their stories went up this week)
  const studyDate = (client?: string) =>
    caseStudies.filter((cs) => isCaseStudyLinkable(cs.slug) && sameClient(cs.name, client)).reduce((d, cs) => (cs.published > d ? cs.published.slice(0, 10) : d), "");

  const items: Item[] = [];
  for (const s of [...lib, ...extra]) {
    if (!s.href) continue; // every tile links somewhere true
    if (s.id === "f:lounge-chair-in-the-round") continue; // "SIMLY ICONIC" baked in until the re-export (PENDING #18)
    const [t, c] = labelOf(s);
    const item = s.mediaKey ? media[s.mediaKey] : undefined;
    const film = films.get(s.id);
    // a film that plays: its file (a lost film's still, media.ts filmStill, is a picture with no reel)
    const v = item && hasFilm(item) ? item.path : film?.src;
    // the living capture: a still the case study pairs with one, or a project's home page
    const stillLive = live.get(s.src)?.live;
    const project = s.href.startsWith("/work/") ? s.href.slice(6) : undefined;
    const capture = stillLive
      ? captureFor({ caseStudy: stillLive })
      : (s.craft === "website" || s.craft === "store") && project && HOME.test(s.alt)
        ? captureFor({ project })
        : undefined;
    const piece: WallPiece = {
      id: s.id,
      s: packSrc(s.src),
      r: Math.round(s.ratio * 1000) / 1000,
      q: classOf(s.ratio),
      alt: s.alt,
      t,
      c,
      href: s.href,
      d: (s.mediaKey && DIM[s.mediaKey]) || CRAFT_DIM[s.craft],
      ...(s.focus && s.focus !== "50% 50%" ? { f: s.focus } : {}),
      ...(v ? { v } : {}),
      ...(capture && !v ? { l: liveOf(capture, s.ratio) } : {}),
    };
    const fresh = studyDate(s.client);
    items.push({ ...s, added: fresh > s.added ? fresh : s.added, piece });
  }
  return orderSlides(items, { salt: "wall", head: 24, max: items.length, perClient: 99 }, day);
}

/**
 * The 44 cards' first pieces: one per client in the pool's order (newest
 * first), each from a shape with places left, then the rest in order. The
 * first card dealt (centre stage, the laptop's largest image) is a wide
 * still: no later piece is ever bigger than the first view's largest. It is
 * a piece of the work itself, never a search result (proof of the work, dealt
 * among the rest: a client's Google page is not what the hero leads with).
 */
function firstPieces(list: Item[]): number[] {
  const left = [...QUOTA];
  const picked: number[] = [];
  const taken = new Set<number>();
  const take = (i: number) => {
    picked.push(i);
    taken.add(i);
    left[list[i].piece.q]--;
  };
  const clients: string[] = [];
  list.forEach((s) => {
    const k = s.client ?? s.id;
    if (!clients.includes(k)) clients.push(k);
  });
  for (const k of clients) {
    const i = list.findIndex((s, j) => !taken.has(j) && (s.client ?? s.id) === k && left[s.piece.q] > 0);
    if (i >= 0) take(i);
  }
  // then the rest in order, three cards a client at most (one name, "Brand Reels", for the unnamed reels)
  for (const most of [PER_CLIENT, Infinity]) {
    list.forEach((s, i) => {
      if (taken.has(i) || left[s.piece.q] <= 0) return;
      if (picked.filter((j) => list[j].piece.t === s.piece.t).length >= most) return;
      take(i);
    });
  }
  const lead = picked.findIndex((i) => list[i].piece.q === 3 && !list[i].piece.v && !list[i].words);
  if (lead > 0) picked.unshift(...picked.splice(lead, 1));
  return picked;
}

/**
 * The wall as the page renders it today. The page carries only what first paint and the first deals
 * need: the first paint's pieces and the next CARRY of the queue. The rest of the queue is
 * /wall-deck.json (wallQueue), fetched once the page has loaded and settled, so the page's HTML and
 * its hydration stay as light as a fixed wall's.
 */
export function wallDeck(day = today()): WallDeck {
  const list = pool(day);
  const first = firstPieces(list);
  const shown = new Set(first);
  const next = list.flatMap((_, i) => (shown.has(i) ? [] : [i])).slice(0, CARRY);
  // the wall is aria-hidden: alt text rides only with the newest work, centre stage at first paint (in
  // the HTML for search engines too); every other picture is decorative (alt ""), as is a piece a
  // shuffle deals in later. Each one is described on the page its card links to. (The other 34 alt
  // texts were about 3.5 KB of the page, gzip: twice over, in the HTML and in the page's data.)
  const decor = (i: number) => ({ ...list[i].piece, alt: "" });
  const pieces = [...first.map((i, k) => (k < LEAD ? list[i].piece : decor(i))), ...next.map(decor)];
  const rng = seeded(fnv(`wall:${day}`));

  // cards: the media (fixed shapes, a little organic jitter in width) and then the words
  const cards: WallCard[] = [
    ...first.map((_, i) => {
      const q = pieces[i].q;
      return { a: Math.round(CLASS_ASPECT[q] * (1 + CLASS_JITTER * Math.sin(i * 2.39)) * 1000) / 1000, q };
    }),
    ...WORDS.map(([word, a, bg, fg, href, t, c]) => ({ a, q: -1, word: { word, em: EM[word] ?? word.length * 0.55, bg, fg, href, t, c } })),
  ];
  // card i shows piece i at first paint; the pieces after the cards' are the queue's head
  const assign = cards.map((_, i) => (i < first.length ? i : -1));
  const aspects = cards.map((c) => c.a);
  const isWord = cards.map((c) => !!c.word);
  const group = cards.map((c, i) => (c.word ? "w" : pieces[assign[i]].t));
  const anchor = cards.findIndex((c) => c.word?.href === "/contact");
  const media = cards.map((_, i) => i).filter((i) => !isWord[i]);
  const words = cards.map((_, i) => i).filter((i) => isWord[i]);

  let width = fitWidth(aspects, group, isWord, anchor, ROWS);
  // the newest work centre stage ("hi" beside the first card), then the rest of the wall newest first
  const order = dealOrder(media.slice(0, LEAD), media, words, anchor, rng, true, 1);
  let rows = dealRows(order, aspects, group, ROWS, width);
  while (!rows && width > 3) {
    width = Math.round((width - 0.05) * 100) / 100;
    rows = dealRows(order, aspects, group, ROWS, width);
  }
  rows ??= [cards.map((_, i) => i)];
  return { cards, pieces, assign, rows, width, height: wallHeight(rows.length), anchor, lead: order[0] };
}

/**
 * Every piece the wall may deal, newest first, for /wall-deck.json (no alt text: a piece dealt in
 * later is decorative). The whole pool, not only what the page leaves out: the page and the file are
 * regenerated at different moments of the day (layout.tsx revalidate), so the client adds whatever
 * it does not hold yet, by id, in this order.
 */
export function wallQueue(day = today()): WallQueuePiece[] {
  return pool(day).map(({ piece }) => {
    const { alt: _alt, ...rest } = piece;
    return rest;
  });
}
