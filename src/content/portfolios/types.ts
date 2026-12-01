/**
 * The category portfolios (founder, 1 Dec 2026: "give me a portfolio link for each of the categories we are in, like
 * how we made slides thing for website ... for branding, websites, crm, videos, ai videos, etc"). One definition per
 * portfolio (src/content/portfolios/<name>.ts), all drawn by one engine (src/components/portfolio): a landing page you
 * scroll and the same story as slides, one at a time, like /website-portfolio (which keeps its own files).
 *
 * Rules every definition keeps (the website portfolio's):
 *   - every fact is one marketlube.in already publishes: a source sits beside each entry (CS = case-studies.ts,
 *     BS = brand-studies.ts, RT = projects/real.ts, VE = video-edits.ts, AV = ai-videos.ts, SV = saas-videos.ts);
 *   - only real pictures and playable films: never a generated stand-in (media.ts, 27 Oct 2026) as proof;
 *   - Xale = "built by the team behind Marketlube", concept and demo work is labelled as such;
 *   - no em dashes (scripts/check-dashes.mjs), units written out, never "studio" for Marketlube.
 *
 * Plain data: no IS_LIVE reads here, so client components can import the types. The server (data.ts) resolves
 * films, captures and gates.
 */
import type { PfTone } from "@/content/website-portfolio";

export type { PfTone };

/** A headline with its bold words between asterisks: "Brands we've *named and drawn*." */
export type Rich = string;

export type PkImage = { src: string; width: number; height: number; alt: string };

/**
 * Where a film's facts live, the list its id is looked up in: the client edits (video-edits.ts), the AI films
 * (ai-videos.ts), our motion ads (motion-videos.ts), the Xale product films (saas-videos.ts), our own films and the
 * product tours (films.ts), or a case study's reels ("case": the id is "<case-study slug>/<file name>").
 */
export type PkFilmSource = "edits" | "ai" | "motion" | "saas" | "tours" | "case";

/** What a project shows beside its details */
export type PkMediaSpec =
  /** pages or screens, one at a time, with a strip of the rest (a brand book, an app's screens) */
  | { kind: "pages"; pages: PkImage[]; frame?: "plain" | "browser"; fit?: "cover" | "contain" }
  /** films in one row, each at its own ratio: a muted preview that opens the whole film, with sound */
  | { kind: "films"; from: PkFilmSource; ids: string[] }
  /**
   * a site scrolling in a browser and on a phone (src/lib/site-captures.ts slug); `poster` = its first screens
   * (desktop 16:10, phone 390:844) when public/website-portfolio/wall has none for it
   */
  | { kind: "site"; capture: string; poster?: { d: string; m: string } }
  /** pictures in a grid (posts, stills) */
  | { kind: "grid"; images: PkImage[]; cols?: 2 | 3; ratio?: string };

export type PkLink = { href: string; label: string; external?: boolean };

export type PkProject = {
  id: string;
  name: string;
  /** the line over the name: what it is and where */
  kind: string;
  tone: PfTone;
  line: string;
  /** the short list under "What we made" */
  made: string[];
  madeLabel?: string;
  result?: { value: string; label: string; note: string };
  highlights?: string[];
  links?: PkLink[];
  /** a small line inside the media block ("Pages from the brand book") */
  caption?: string;
  /** a line of small print under the details (a disclosure, a label) */
  fine?: string;
  /** shown only where ZAJEL may be linked (src/components/case-studies/linkable.ts ZAJEL_LINKABLE) */
  gate?: "zajel";
  media: PkMediaSpec;
};

export type PkStat = { value: number | string; label: string; tone: PfTone; count?: boolean };
export type PkTile = { title: string; body: string; tone: PfTone };

export type Portfolio = {
  /** the route, without its slash: "branding-portfolio" */
  slug: string;
  /** the deck's name and the breadcrumb: "Branding portfolio" */
  label: string;
  /** the word the other portfolios link this one with: "Branding" */
  short: string;
  /** <title> without " | Marketlube" (max 47) and the meta description (140 to 160) */
  title: string;
  description: string;
  /** the day its copy last changed (sitemap lastmod) */
  updated: string;
  /**
   * A portfolio is a link to share, like /videos: noindex, follow and out of the sitemaps, because it repeats work
   * whose own pages are the indexed ones (the case studies, the brand studies, /video-edits, /ai-videos). true only
   * with a keyword plan behind it (docs/SEO-KEYWORDS.md): the page then also needs its line in src/lib/indexable.ts.
   */
  indexable?: boolean;
  /** what the share card shows, for its alt text */
  cardAlt: string;
  cover: {
    eyebrow: string;
    /** the H1, two lines */
    lines: [Rich, Rich];
    line: string;
    markets: string[];
    /** the solid word tiles between the pictures of the wall */
    words: { word: string; tone: Exclude<PfTone, "surf"> }[];
    /** the wall's tiles: wide (16:10 pages and screens), tall (9:16 films), square (posts) */
    wall: "wide" | "tall" | "square";
    /** extra pictures for the wall, after the projects' own */
    extra?: string[];
  };
  intro: { head: Rich; lead: string; stats: [PkStat, PkStat, PkStat] };
  services: { head: Rich; items: PkTile[] };
  clients: {
    head: Rich;
    /** a name tile per brand; `to` = the id of its project slide */
    names: { name: string; to?: string }[];
    note?: string;
  };
  work: { head: Rich; lead: string };
  projects: PkProject[];
  results?: {
    head: Rich;
    cards: { client: string; value: string; label: string; tone: PfTone; note?: string }[];
    note: string;
  };
  proof?: {
    eyebrow: string;
    head: Rich;
    lead: string;
    items: (PkImage & { client: string; what: string })[];
  };
  process: { head: Rich; note: string; steps: [PkTile, PkTile, PkTile, PkTile, PkTile] };
  contact: {
    head: Rich;
    /** a published price only (src/content/prices.ts, services.ts): never a new figure */
    price?: { k: string; value: string; tax?: string; note: string };
    /** shown when there is no price */
    points?: string[];
    cta: string;
  };
};
