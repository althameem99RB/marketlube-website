/**
 * The pictures of each portfolio entry (work plan 2.1, D11), for /work and
 * the cards: kept apart from src/lib/portfolio.ts so the projects number
 * never pulls the slide library into home, /about, llms.txt or the lint.
 *
 *  - "All" shows each entry's cover: a project's own cover (as its tiles
 *    draw it), a case study's cover, a brand book's cover page, and for the
 *    AI films card the newest wide film of the client with no other card
 *    (Selvi Furniture's, never the lounge-chair concept).
 *  - In a chip, a case study shows its own picture of that discipline from
 *    the work library: its folded projects' pictures first (Skymark's laptop
 *    for Websites, Xale's SEO page for SEO), then its own slides, then a film
 *    credited to its client (ZAJEL's AI film for Video). With none it draws its word tile (its colour,
 *    its big word and line: the Deep dives tile), never another discipline's
 *    picture captioned as that work. Projects and brand books keep their
 *    cover in every chip: their cover is that work.
 *  - Every picture brings its own fit (its keep box: media-fit.ts, or the
 *    cover's own `keep`), its mat and its own living layer (a site we built
 *    scrolling over its own still, never over a reel poster or a word tile).
 *
 * Server only by convention: it reads the work library (work-slides.ts),
 * which reads IS_LIVE. Pages hand the client plain props.
 */
import type { ProjectCategory } from "@/content/types";
import { media } from "@/content/media";
import { anchorFor, keepOf, KEEP_SRC, KIND_KEEP } from "@/content/media-fit";
import { projects } from "@/content/projects";
import { caseStudies, type CaseImage, type CaseStudy } from "@/content/case-studies";
import { brandStudies, coverOf, type BrandStudy } from "@/content/brand-studies";
import { aiVideos, isLiveAiVideo, AI_VIDEO_RATIO, FILM_SIZE } from "@/content/ai-videos";
import { library, sameClient, type Craft, type WorkSlide } from "@/lib/work-slides";
import { liveImage, liveMedia, liveProject, liveStill, type LiveStill } from "@/lib/live-stills";
import { ANY_FIT, fitRange, type Fit, type Keep, type Mat } from "@/lib/fit";
import { matOf } from "@/lib/mats";
import { coverFit, coverMat, coverRatio } from "@/app/work/_components/project-meta";
import { SERVICE_CHIP, portfolioEntries, type PortfolioEntry } from "@/lib/portfolio";

export type ArtRef =
  /** a project's cover as its tiles draw it (TileArt: its still or poster, a mockup, or the flat block for a client's own site) */
  | { type: "project"; slug: string }
  /** a still: a /public path or a Cloudinary image URL, drawn from its anchor */
  | { type: "image"; src: string; alt: string; position?: string }
  /** a film's first frame */
  | { type: "poster"; src: string; alt: string }
  /** a case study's word tile: no picture of this discipline */
  | { type: "word"; big: string; small: string; color: string; ink: string };

export interface Picture {
  art: ArtRef;
  /** width / height (a word tile or a mockup takes its box's shape: none) */
  ratio?: number;
  /** the source's own width in px, where the data says it */
  width?: number;
  /** the box aspects it survives under cover */
  fit: Fit;
  /** its edge colours, the mat it is drawn whole on */
  mat?: Mat;
  /** a site we built, alive over this still */
  live?: LiveStill;
  /** one per picture: a chip whose picture is the cover needs no picture of its own */
  key: string;
}

export interface EntryArt {
  /** the cover: what "All" shows */
  all: Picture;
  /** the picture per chip, where it differs from the cover (case studies only) */
  for: Partial<Record<ProjectCategory, Picture>>;
}

/* ———————— keep boxes for stills in /public ———————— */

/** Crafts that are screens: a desktop page keeps its logo and headline corner, a phone capture its top */
const SCREEN: ReadonlySet<Craft> = new Set(["website", "store", "seo", "ui", "app", "software", "crm"]);

/** Every cover's own measured box, by path (CaseImage.keep, BrandPage.keep), then the stills media-fit.ts measured */
let covers: Map<string, Keep> | undefined;
function measured(src: string): Keep | undefined {
  covers ??= new Map([
    ...caseStudies.flatMap((cs) => (cs.cover.keep ? [[cs.cover.src, cs.cover.keep] as [string, Keep]] : [])),
    ...brandStudies.flatMap((b) => {
      const c = coverOf(b);
      return c.keep ? [[c.src, c.keep] as [string, Keep]] : [];
    }),
    ...Object.entries(KEEP_SRC),
  ]);
  return covers.get(src);
}

/** A screenshot's default anchor, as the case hubs draw one (CaseList: a site from the left top) */
const screenAnchor = (img: Pick<CaseImage, "position" | "kind">) => img.position ?? (img.kind === "photo" ? "center" : "left top");

/** The box a still with no measured one keeps: a desktop page's corner, a phone capture's top, else the whole */
function defaultKeep(ratio: number, screen: boolean): Keep {
  if (screen && ratio >= 1.3) return KIND_KEEP.site;
  if (screen && ratio < 0.6) return KIND_KEEP.phoneCapture;
  return KIND_KEEP.whole;
}

/* ———————— pictures ———————— */

function projectPicture(slug: string): Picture {
  const p = projects.find((x) => x.slug === slug)!;
  return {
    art: { type: "project", slug },
    ratio: coverRatio(p),
    fit: coverFit(p),
    mat: coverMat(p),
    live: liveProject(p),
    key: `p:${slug}`,
  };
}

function casePicture(cs: CaseStudy): Picture {
  const c = cs.cover;
  const ratio = c.width && c.height ? c.width / c.height : 1.6;
  const position = screenAnchor(c);
  return {
    art: { type: "image", src: c.src, alt: c.alt, position },
    ratio,
    width: c.width,
    fit: fitRange(ratio, c.keep ?? defaultKeep(ratio, c.kind === "screenshot"), position),
    mat: matOf(c.src),
    // a site we built: its home page scrolls over the still (never ZAJEL's `loop` MP4 on /work)
    live: liveImage(c),
    key: c.src,
  };
}

function brandPicture(b: BrandStudy): Picture {
  const c = coverOf(b);
  const ratio = c.width / c.height;
  const position = b.thumbPosition ?? "50% 50%";
  return {
    // the book's own 1,800 to 2,000 px cover, never the 960 px hub thumb (a 7- or 8-column tile would upscale it)
    art: { type: "image", src: c.src, alt: c.caption, position },
    ratio,
    width: c.width,
    fit: fitRange(ratio, c.keep ?? KIND_KEEP.whole, position),
    mat: matOf(c.src),
    key: c.src,
  };
}

/**
 * The AI films card's picture (D7): a film of the client with the most films and no other card of its
 * own (Selvi Furniture, 11 of 15), the newest wide one; never a film with no client (the lounge chair)
 */
function filmsPicture(): Picture | undefined {
  const live = aiVideos.filter((v) => isLiveAiVideo(v) && !v.placeholder && v.client && v.poster);
  const others = portfolioEntries().filter((e) => e.kind !== "films");
  const count = new Map<string, number>();
  for (const v of live) count.set(v.client!, (count.get(v.client!) ?? 0) + 1);
  const lead = [...count]
    .filter(([client]) => !others.some((e) => sameClient(e.client, client)))
    .sort((a, b) => b[1] - a[1])[0]?.[0];
  const theirs = live.filter((v) => v.client === lead).sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  const v = theirs.find((x) => AI_VIDEO_RATIO[x.format] > 1) ?? theirs[0];
  if (!v?.poster) return undefined;
  const ratio = AI_VIDEO_RATIO[v.format];
  return {
    art: { type: "image", src: v.poster, alt: `${v.title}, an AI film for ${v.client}` },
    ratio,
    width: FILM_SIZE[v.format].width,
    fit: fitRange(ratio, measured(v.poster) ?? KIND_KEEP.whole),
    mat: matOf(v.poster),
    key: v.poster,
  };
}

/** A work-library slide as a tile draws it: a film's first frame as a poster, a still from its anchor */
function slidePicture(s: WorkSlide): Picture {
  const item = s.mediaKey ? media[s.mediaKey] : undefined;
  const poster = s.source === "film" || item?.kind === "video";
  const anchor = s.mediaKey ? anchorFor(s.mediaKey) : (s.focus ?? (SCREEN.has(s.craft) && s.ratio >= 1.3 ? "left top" : undefined));
  const keep = s.mediaKey ? keepOf(s.mediaKey) : (measured(s.src) ?? defaultKeep(s.ratio, SCREEN.has(s.craft)));
  return {
    art: poster ? { type: "poster", src: s.src, alt: s.alt } : { type: "image", src: s.src, alt: s.alt, position: anchor },
    ratio: s.ratio,
    fit: fitRange(s.ratio, keep, anchor),
    mat: matOf(s.src),
    // a still of a site we built comes alive; a film's poster never does
    live: poster ? undefined : s.mediaKey ? liveMedia(s.mediaKey) : liveStill(s.src),
    key: s.src,
  };
}

/** A slide shows a discipline when one of its services maps to that chip */
const shows = (s: WorkSlide, chip: ProjectCategory) => s.services.some((v) => SERVICE_CHIP[v] === chip);

/**
 * A case study's picture of one discipline: its folded projects' pictures first (the chapter pages' own
 * covers and frames), then its own slides, then a film credited to its client; else its word tile
 */
function chipPicture(e: PortfolioEntry, cs: CaseStudy, chip: ProjectCategory): Picture {
  const lib = library();
  const own = lib.filter((s) => s.id.startsWith(`c:${cs.slug}:`));
  const folded = lib.filter((s) => s.source === "project" && (s.href === e.href || e.folds.some((f) => s.href === `/work/${f}`)));
  const films = lib.filter((s) => s.source === "film" && sameClient(s.client, cs.name));
  const hit = [...folded, ...own, ...films].find((s) => shows(s, chip));
  if (hit) return slidePicture(hit);
  return { art: { type: "word", ...e.word! }, fit: ANY_FIT, key: `word:${cs.slug}` };
}

const memo = new Map<string, EntryArt>();

/** An entry's pictures: its cover for "All", and per chip where a case study's picture differs */
export function entryArt(e: PortfolioEntry): EntryArt {
  const hit = memo.get(e.id);
  if (hit) return hit;
  let art: EntryArt;
  if (e.kind === "project") art = { all: projectPicture(e.slug), for: {} };
  else if (e.kind === "brand") art = { all: brandPicture(brandStudies.find((b) => b.slug === e.slug)!), for: {} };
  else if (e.kind === "films") {
    const all = filmsPicture();
    art = { all: all ?? { art: { type: "word", big: "AI", small: "films", color: "#ff6b2c", ink: "#0b0d12" }, fit: ANY_FIT, key: "word:ai" }, for: {} };
  } else {
    const cs = caseStudies.find((c) => c.slug === e.slug)!;
    const all = casePicture(cs);
    const per: EntryArt["for"] = {};
    for (const chip of e.chips) {
      const pic = chipPicture(e, cs, chip);
      if (pic.key !== all.key) per[chip] = pic;
    }
    art = { all, for: per };
  }
  memo.set(e.id, art);
  return art;
}
