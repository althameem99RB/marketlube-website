/**
 * Share cards for page types (PRACTICES §3: "OG image: generated per page
 * type — services, industries and market pages too"). 1200×630, in the root
 * card's v3 language (app/opengraph-image.tsx): ink field, the one-line logo
 * (white "marketlube" + gradient full stop), the page's own title in
 * Poppins 600, and one flat signal-colour tile carrying a lowercase word,
 * like the home hero's word tiles. No glows, no glass, no gradients beyond
 * the logo's dot. Everything sits inside the centre 1080×600.
 *
 * Titles are read from content (service / industry / location `title`, the
 * same string the page's <title> is built from), so retitles flow through.
 * The card shows no projects, numbers or claims, so nothing on it depends
 * on the live/review split.
 *
 * Fonts: the bundled Poppins TTFs via ogFonts() — no network at build.
 * Sizes are fitted with Poppins SemiBold's real advance widths (read from
 * the TTF's hmtx table), so titles and tile words never clip.
 *
 * Server-only: imported by opengraph-image.tsx route files, never by pages.
 */
import { ImageResponse } from "next/og";
import { ogFonts } from "@/components/layout/og/fonts";
import { lookFor, TONES } from "@/app/services/_components/looks";
import { industryLook } from "@/app/industries/_components/industry-look";
import { identities, INK } from "@/components/sections/places/markets";
import { getService } from "@/content/services";
import { getIndustry } from "@/content/industries";
import { getLocation } from "@/content/locations";
import { getCityPage } from "@/content/city-pages";
import { getGccWebPage } from "@/content/gcc-web";
import { getIndustryWebPage, industryWord } from "@/content/industry-web";
import { getSegment, segmentPath } from "@/content/industries/segments";
import { pillars, site } from "@/content/site";
import type { IndustrySlug } from "@/content/types";

export const OG_SIZE = { width: 1200, height: 630 };

export interface PageCard {
  /** The page title as content holds it (no " | Marketlube" suffix) */
  title: string;
  /** Eyebrow above the title, e.g. "Services · Grow" */
  label: string;
  /** Lowercase word on the colour tile ("seo", "ai films") */
  word: string;
  /** Flat tile fill and the type colour that sits on it (AA) */
  tile: { bg: string; fg: string };
  /** Route path, shown as marketlube.in/… */
  path: string;
  /**
   * Optional art at the top of the tile (11 Oct 2026, an open proposal's card: its product's lockup as an SVG data
   * URI, since the renderer can't load the product's font), with `word` set under it as a label at a label's size.
   * Absent on every other card, which renders exactly as before
   */
  art?: { src: string; ratio: number };
}

/* ———————————————— Layout ———————————————— */

const PAD_Y = 64;
const PAD_X = 72;
const TILE_W = 372;
const GAP = 48;
const INNER_H = OG_SIZE.height - PAD_Y * 2; // 502
const TEXT_W = OG_SIZE.width - PAD_X * 2 - TILE_W - GAP; // 636
/** Room for eyebrow + title between the logo and the URL line */
const TITLE_H = 292;
const TILE_PAD = 24;

const BG = "#04060e";
const DOT_BG = "linear-gradient(135deg, #8bddff 0%, #4cc9ff 20%, #1f48ff 55%, #280cf2 85%)";

/* ———————————————— Measuring ———————————————— */

/**
 * Poppins SemiBold advance widths in em (unitsPerEm 1000), read from the
 * bundled TTF's cmap + hmtx. Unlisted characters count as a wide 0.7em.
 */
const ADV: Record<string, number> = {
  " ": 0.238, a: 0.678, b: 0.678, c: 0.602, d: 0.678, e: 0.617, f: 0.345, g: 0.678, h: 0.661, i: 0.278,
  j: 0.278, k: 0.584, l: 0.278, m: 1.048, n: 0.661, o: 0.638, p: 0.678, q: 0.678, r: 0.404, s: 0.545,
  t: 0.388, u: 0.661, v: 0.599, w: 0.844, x: 0.54, y: 0.605, z: 0.483, A: 0.716, B: 0.643, C: 0.768,
  D: 0.717, E: 0.532, F: 0.53, G: 0.768, H: 0.717, I: 0.278, J: 0.57, K: 0.663, L: 0.459, M: 0.899,
  N: 0.735, O: 0.785, P: 0.608, Q: 0.787, R: 0.641, S: 0.609, T: 0.577, U: 0.697, V: 0.711, W: 1.024,
  X: 0.686, Y: 0.636, Z: 0.576, "0": 0.646, "1": 0.362, "2": 0.574, "3": 0.599, "4": 0.661, "5": 0.644,
  "6": 0.64, "7": 0.548, "8": 0.643, "9": 0.626, "&": 0.778, "/": 0.486, ".": 0.26, ",": 0.254,
  ":": 0.263, ";": 0.324, "(": 0.485, ")": 0.485, "-": 0.583, "–": 0.702, "'": 0.195,
  "’": 0.275, "é": 0.617, "+": 0.674, "!": 0.354, "?": 0.538, "|": 0.309, "·": 0.27,
  // em dash, keyed by code point so no literal dash sits in the source
  [String.fromCharCode(0x2014)]: 0.927,
};

/** Rendered width in em of `text` at a letter-spacing of `track` em */
function widthEm(text: string, track: number) {
  let w = 0;
  for (const ch of text) w += (ADV[ch] ?? 0.7) + track;
  return w;
}

/** Greedy word wrap at `size` px into `maxW` px — how satori breaks lines */
function wrap(text: string, size: number, maxW: number, track: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && widthEm(next, track) * size > maxW) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

const TITLE_TRACK = -0.035;
const TITLE_LH = 1.06;
/** Biggest size first; 4 lines only once the type is already small */
const TITLE_SIZES = [72, 66, 62, 58, 54, 50, 46, 42];

function fitTitle(title: string) {
  const maxW = TEXT_W * 0.95; // margin for kerning and rounding
  for (const size of TITLE_SIZES) {
    const lines = wrap(title, size, maxW, TITLE_TRACK);
    const widest = Math.max(...lines.map((l) => widthEm(l, TITLE_TRACK) * size));
    if (lines.length <= (size >= 58 ? 3 : 4) && lines.length * size * TITLE_LH <= TITLE_H && widest <= maxW)
      return size;
  }
  return TITLE_SIZES[TITLE_SIZES.length - 1];
}

const WORD_TRACK = -0.06;
const WORD_LH = 0.92;

/**
 * The tile word at the biggest size that fits the tile, on one line or one
 * word per line (whichever is bigger). Capped so short words ("seo") stay a
 * word, not a wall.
 */
function fitWord(word: string) {
  const innerW = (TILE_W - TILE_PAD * 2) * 0.94;
  const innerH = INNER_H - TILE_PAD * 2 - 24; // room for descenders
  const layouts = [[word], ...(word.includes(" ") ? [word.split(/\s+/)] : [])];
  let best = { size: 0, lines: [word] };
  for (const lines of layouts) {
    const widest = Math.max(...lines.map((l) => widthEm(l, WORD_TRACK)));
    const size = Math.floor(Math.min(innerW / widest, innerH / (lines.length * WORD_LH), 176));
    if (size > best.size) best = { size, lines };
  }
  return best;
}

/**
 * The label under a tile's art: the biggest size at which the words fit the tile's width in at most three lines
 * (each way of breaking them), capped at 72 px so it reads as a label, never a wall
 */
function fitLabel(word: string, maxH: number) {
  const innerW = (TILE_W - TILE_PAD * 2) * 0.94;
  const words = word.split(/\s+/);
  const layouts: string[][] = [[word]];
  for (let i = 1; i < words.length; i++) {
    layouts.push([words.slice(0, i).join(" "), words.slice(i).join(" ")]);
    for (let j = i + 1; j < words.length; j++) layouts.push([words.slice(0, i).join(" "), words.slice(i, j).join(" "), words.slice(j).join(" ")]);
  }
  let best = { size: 0, lines: [word] };
  for (const lines of layouts) {
    const widest = Math.max(...lines.map((l) => widthEm(l, WORD_TRACK)));
    const size = Math.floor(Math.min(innerW / widest, maxH / (lines.length * WORD_LH), 72));
    if (size > best.size) best = { size, lines };
  }
  return best;
}

/** The tile with art: the art at its top, the label at its foot */
function ArtTile({ card, art }: { card: PageCard; art: NonNullable<PageCard["art"]> }) {
  const artW = TILE_W - TILE_PAD * 2;
  const artH = Math.round(artW / art.ratio);
  const label = fitLabel(card.word, INNER_H - TILE_PAD * 2 - artH - 48);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: TILE_W,
        height: INNER_H,
        borderRadius: 10,
        padding: TILE_PAD,
        backgroundColor: card.tile.bg,
        color: card.tile.fg,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- satori draws <img>, not next/image */}
      <img src={art.src} width={artW} height={artH} alt="" />
      <div style={{ display: "flex", flexDirection: "column" }}>
        {label.lines.map((line) => (
          <div key={line} style={{ display: "flex", fontSize: label.size, fontWeight: 600, lineHeight: WORD_LH, letterSpacing: `${WORD_TRACK}em` }}>
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ———————————————— Card ———————————————— */

function Logo({ size: fs }: { size: number }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline" }}>
      <div style={{ display: "flex", fontSize: fs, fontWeight: 600, letterSpacing: "-0.045em", lineHeight: 1, color: "#ffffff" }}>
        marketlube
      </div>
      <div
        style={{
          display: "flex",
          width: Math.round(fs * 0.24),
          height: Math.round(fs * 0.24),
          marginLeft: Math.round(fs * 0.05),
          borderRadius: 999,
          backgroundImage: DOT_BG,
        }}
      />
    </div>
  );
}

/**
 * The address line at 21 px, or smaller when it is wider than the text
 * column (a buyer page's path: marketlube.in/industries/education/
 * study-abroad-consultancies), never under 15 px. One unbroken word, so it
 * can't wrap. Measured with the SemiBold widths, a little wider than the
 * Regular the line is set in.
 */
function fitUrl(url: string) {
  return Math.max(15, Math.min(21, Math.floor((TEXT_W * 0.95) / widthEm(url, 0))));
}

export async function renderPageCard(card: PageCard) {
  const fonts = await ogFonts([400, 600]);
  const titleSize = fitTitle(card.title);
  const word = fitWord(card.word);
  const host = new URL(site.url).host;
  const urlSize = fitUrl(`${host}${card.path}`);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          padding: `${PAD_Y}px ${PAD_X}px`,
          fontFamily: "Poppins",
          color: "#f5f7ff",
          backgroundColor: BG,
        }}
      >
        {/* Left: logo, eyebrow + the page's title, its address */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: TEXT_W }}>
          <Logo size={42} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, lineHeight: 1.2, color: "#b4bcd6" }}>
              <div style={{ display: "flex", width: 12, height: 12, backgroundColor: card.tile.bg }} />
              {card.label}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 22,
                fontSize: titleSize,
                fontWeight: 600,
                lineHeight: TITLE_LH,
                letterSpacing: `${TITLE_TRACK}em`,
                color: "#ffffff",
              }}
            >
              {card.title}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: urlSize, lineHeight: 1.2, color: "#8189a6" }}>
            {`${host}${card.path}`}
          </div>
        </div>

        {/* Right: one flat colour tile with its word (or, on an open proposal's card, its art and label) */}
        {card.art ? <ArtTile card={card} art={card.art} /> : <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            width: TILE_W,
            height: INNER_H,
            borderRadius: 10,
            padding: `${TILE_PAD}px ${TILE_PAD}px ${TILE_PAD + Math.round(word.size * 0.08)}px`,
            backgroundColor: card.tile.bg,
            color: card.tile.fg,
          }}
        >
          {word.lines.map((line) => (
            <div
              key={line}
              style={{
                display: "flex",
                fontSize: word.size,
                fontWeight: 600,
                lineHeight: WORD_LH,
                letterSpacing: `${WORD_TRACK}em`,
              }}
            >
              {line}
            </div>
          ))}
        </div>}
      </div>
    ),
    { ...OG_SIZE, fonts },
  );
}

/** Plain 404 for a slug the page doesn't render (the loader drops dynamicParams) */
function notFound() {
  return new Response("Not found", { status: 404 });
}

/* ———————————————— Page types ———————————————— */

/** /services/[slug]: the service's tone and craft word from services/_components/looks */
export function serviceCard(slug: string) {
  const service = getService(slug);
  if (!service) return notFound();
  const look = lookFor(service);
  const tone = TONES[look.tone];
  return renderPageCard({
    title: service.title,
    label: `Services · ${pillars[service.pillar].label}`,
    word: look.word,
    tile: { bg: tone.c, fg: tone.ink },
    path: `/services/${service.slug}`,
  });
}

/** Tile words for the industries: a short, plain noun for what the sector sells */
const INDUSTRY_WORD: Partial<Record<IndustrySlug, string>> = {
  "real-estate": "homes",
  healthcare: "clinics",
  education: "campus",
  "restaurants-cafes": "cafés",
  "hotels-tourism": "resorts",
  "retail-ecommerce": "stores",
  jewellery: "gold",
  "construction-interiors": "interiors",
  automotive: "auto",
  "fashion-textiles": "fashion",
  "fmcg-food-brands": "fmcg",
  "beauty-wellness": "wellness",
};

/** /industries/[slug]: the industry's own colour from industries/_components/industry-look */
export function industryCard(slug: string) {
  const industry = getIndustry(slug);
  if (!industry) return notFound();
  const look = industryLook(industry.slug);
  return renderPageCard({
    title: industry.title,
    label: `Industries · ${industry.name}`,
    word: INDUSTRY_WORD[industry.slug] ?? industry.name.split(/\s+/)[0].toLowerCase(),
    tile: { bg: look.bg, fg: look.fg },
    path: `/industries/${industry.slug}`,
  });
}

/**
 * Buyer pages under an industry (/industries/education/study-abroad-consultancies,
 * push 23 spec §1.8): the page's title on the industry's own colour, the
 * buyer as the tile's word, from its tagline ("Study abroad." → "study abroad")
 */
export function segmentCard(industrySlug: string, segmentSlug: string) {
  const seg = getSegment(industrySlug, segmentSlug);
  const industry = seg ? getIndustry(seg.industry) : undefined;
  if (!seg || !industry) return notFound();
  const look = industryLook(industry.slug);
  return renderPageCard({
    title: seg.title,
    label: `Industries · ${industry.name}`,
    word: seg.tagline.replace(/[.!?]+$/, "").trim().toLowerCase(),
    tile: { bg: look.bg, fg: look.fg },
    path: segmentPath(seg),
  });
}

/** og:image:alt for a buyer page's card: "Study abroad marketing for consultancies in Kerala, by Marketlube" */
export function segmentAlt(industrySlug: string, segmentSlug: string) {
  const seg = getSegment(industrySlug, segmentSlug);
  return seg ? `${seg.linkName}, by ${site.name}` : "A Marketlube industry page";
}

/** Market pages (/digital-marketing-agency-*): the market's colour from places/markets */
export function marketCard(slug: string) {
  const loc = getLocation(slug);
  if (!loc) return notFound();
  const bg = identities[slug]?.color ?? "#f1ece2";
  return renderPageCard({
    title: loc.title,
    label: `Markets · ${loc.country}`,
    word: loc.city.toLowerCase(),
    tile: { bg, fg: bg === "#280cf2" ? "#ffffff" : INK },
    path: `/${loc.slug}`,
  });
}

/** og:image:alt for a market card, from the same title the card shows */
export function marketAlt(slug: string) {
  const loc = getLocation(slug);
  return loc ? `${loc.title}: Marketlube, growth partner from Calicut, Kerala` : "Marketlube market page";
}

/** City-service pages (/web-design-company-calicut): the pillar's own tone, the city as the tile word */
export function cityCard(slug: string) {
  const page = getCityPage(slug);
  const service = page ? getService(page.service) : undefined;
  if (!page || !service) return notFound();
  const tone = TONES[lookFor(service).tone];
  return renderPageCard({
    title: page.title,
    label: `Services · ${page.city}`,
    word: page.city.toLowerCase(),
    tile: { bg: tone.c, fg: tone.ink },
    path: `/${page.slug}`,
  });
}

/** og:image:alt for a city-service card */
export function cityAlt(slug: string) {
  const page = getCityPage(slug);
  return page ? `${page.title}: Marketlube, growth partner at HiLITE Business Park, Calicut` : "Marketlube city page";
}

/** The Gulf country web pages (/website-development-company-dubai ...; 27 Oct 2026): the web pillar's tone, the country as the word */
export function gccCard(slug: string) {
  const page = getGccWebPage(slug);
  const service = getService("web-development");
  if (!page || !service) return notFound();
  const tone = TONES[lookFor(service).tone];
  return renderPageCard({
    title: page.title,
    label: `Web development · ${page.countryShort}`,
    word: page.countryShort.toLowerCase(),
    tile: { bg: tone.c, fg: tone.ink },
    path: `/${page.slug}`,
  });
}

/** og:image:alt for a Gulf country web page */
export function gccAlt(slug: string) {
  const page = getGccWebPage(slug);
  return page ? `${page.title}: Marketlube, a web team in Calicut, Kerala` : "Marketlube web development page";
}

/** /<industry>-website-design (src/content/industry-web/): the page's title beside a tile in the web pillar's colour, the industry as its word */
export function industryWebCard(slug: string) {
  const page = getIndustryWebPage(slug);
  const service = getService("web-development");
  if (!page || !service) return notFound();
  const tone = TONES[lookFor(service).tone];
  return renderPageCard({
    title: page.title,
    label: `Web development · ${page.navLabel}`,
    word: industryWord(page),
    tile: { bg: tone.c, fg: tone.ink },
    path: `/${page.slug}`,
  });
}

/** og:image:alt for an industry website page */
export function industryWebAlt(slug: string) {
  const page = getIndustryWebPage(slug);
  return page ? `${page.title}: Marketlube, a web team in Calicut, Kerala` : "Marketlube website design page";
}
