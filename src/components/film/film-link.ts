/**
 * One film for the site-wide film viewer (FilmViewer.tsx), and the link that
 * opens it. Every film surface renders its film as a plain link to the file
 * (filmLink): without JS, with a modifier key or a middle click it opens the
 * MP4 itself in a tab, sound and all; a plain click or tap is caught by the
 * one delegated listener (FilmViewerHost, in the root layout) and the film
 * opens in the viewer, with every other film of the same set (same
 * data-film-set, in page order) a swipe, a button or an arrow key away.
 * A link that changes what it shows (a relay cell's pieces, the showreel's
 * tabs) carries its films as a list in step with its pieces (filmListLink,
 * null for a piece that is not a film): it is a film link, named after that
 * film, only while a film is on show, and not a link at all while another
 * piece is (FilmViewerHost keeps a relay cell's link in step as it
 * changes). No React and no content imports, so client and server
 * components can both use it; the builders that turn the site's content
 * into films live in film-items.ts (server only).
 */

export type FilmItem = {
  /** Unique on its page: the ?film= value of the share link */
  id: string;
  title: string;
  /** Who it was for and what it is: "For Selvi Furniture · Festive campaign" */
  line?: string;
  /** How AI made it, as a label ("AI-made"): the site labels AI-made media as AI-made */
  ai?: string;
  /** The file the viewer plays: the whole film, with its sound when it has any */
  src: string;
  poster?: string;
  /** The file's pixel size: the viewer frames it at this ratio, never cropped */
  width: number;
  height: number;
  /** false: a cut with no sound (the viewer says so) */
  sound?: boolean;
  /** Running time in seconds */
  seconds?: number;
  /** WebVTT captions (the native CC button) */
  captions?: string;
  /** A cut framed for a tall screen, played below 768 px instead (the brand film's 4:5) */
  phone?: { src: string; width: number; height: number; poster?: string };
};

/**
 * What a film link carries (spread on an <a>; give it a className and an
 * aria-label). Without JS, or with a modifier key, the file opens in a new tab.
 */
export type FilmLinkProps = {
  href: string;
  target: "_blank";
  rel: "noopener";
  "data-film-open": string;
  "data-film-set": string;
};

/** The props that make a link open `film` in the viewer, in the set `set` */
export function filmLink(film: FilmItem, set: string): FilmLinkProps {
  return { href: film.src, target: "_blank", rel: "noopener", "data-film-open": JSON.stringify(film), "data-film-set": set };
}

/** A film link's accessible name: "Watch Escape to the hills, with sound" (no sound claim for a silent cut) */
export function watchName(f: FilmItem): string {
  return `Watch ${f.title}${f.sound === false ? "" : ", with sound"}`;
}

/** What a list link carries (see filmListLink): href, target, rel and the name only while a film is on show */
export type FilmListLinkProps = {
  href?: string;
  target?: "_blank";
  rel?: "noopener";
  "aria-label"?: string;
  "data-film-open": string;
  "data-film-set": string;
  "data-film-at"?: number;
};

/**
 * The link around something that changes what it shows, `films` in step
 * with its pieces (null where a piece is not a film), piece `at` on show: a
 * link to that film, named after it, or no link at all (no href, no name:
 * the press does nothing) while a piece that is not a film is on show.
 * `at` (data-film-at) is the caller's own state (the showreel's tab); leave
 * it out for a relay cell, whose runtime marks the piece on show
 * (data-relay-at) and whose link FilmViewerHost keeps in step. Undefined
 * when no piece is a film.
 */
export function filmListLink(films: (FilmItem | null)[], set: string, at?: number): FilmListLinkProps | undefined {
  if (!films.some(Boolean)) return undefined;
  const on = films[at ?? 0];
  return {
    ...(on ? { href: on.src, target: "_blank" as const, rel: "noopener" as const, "aria-label": watchName(on) } : {}),
    "data-film-open": JSON.stringify(films),
    "data-film-set": set,
    ...(at !== undefined ? { "data-film-at": at } : {}),
  };
}

/** The file a film plays on this screen: its phone cut below 768 px when it has one (client only) */
export function filmCut(f: FilmItem): { src: string; width: number; height: number; poster?: string } {
  const p = f.phone && window.matchMedia("(max-width: 767px)").matches ? f.phone : undefined;
  return p
    ? { src: p.src, width: p.width, height: p.height, poster: p.poster ?? f.poster }
    : { src: f.src, width: f.width, height: f.height, poster: f.poster };
}

/** The share link of a film on this page: the page's own path with ?film=<id> */
export function filmShareUrl(id: string): string {
  const u = new URL(window.location.pathname, window.location.origin);
  u.searchParams.set("film", id);
  return u.href;
}
