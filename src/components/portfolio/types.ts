/**
 * What the portfolio engine draws: a definition (src/content/portfolios) with its films, captures and pictures
 * resolved on the server (data.ts) into plain props, so the landing page (server) and the slides (client) share them.
 */
import type { FilmItem } from "@/components/film/film-link";
import type { PfFrames } from "@/app/website-portfolio/_components/types";
import type { PkImage, PkProject, Portfolio } from "@/content/portfolios/types";

/** A film on a slide: a muted preview that opens the whole film in the site's film viewer */
export type PkFilm = {
  id: string;
  title: string;
  /** who it was for, or what it is: "iGads" */
  sub?: string;
  /** "0:59" */
  length?: string;
  /** width / height */
  ratio: number;
  /** the muted preview and its poster */
  preview: string;
  poster: string;
  /** what the viewer plays */
  item: FilmItem;
};

export type PkMedia =
  | { kind: "pages"; pages: PkImage[]; frame: "plain" | "browser"; fit: "cover" | "contain" }
  | { kind: "films"; films: PkFilm[] }
  | { kind: "site"; frames: PfFrames; domain?: string }
  | { kind: "grid"; images: PkImage[]; cols: 2 | 3; ratio: string };

export type PkProjectData = Omit<PkProject, "media"> & {
  media: PkMedia;
  /** a small picture of it for the grid of slides */
  thumb?: string;
};

export type PkWallTile = { src: string } | { word: string; tone: "electric" | "sun" | "lime" | "cream" | "white" };

export type PkData = {
  def: Omit<Portfolio, "projects">;
  path: string;
  projects: PkProjectData[];
  wall: PkWallTile[];
  /** the other portfolios, for the closing links */
  others: { href: string; label: string }[];
  contact: { whatsapp: string; email: string; phone: string; address: string };
};

/** Where each part sits in the deck (0-based), the same in both views so they open on each other's place */
export function slideOrder(d: Pick<PkData, "projects" | "def">) {
  const firstProject = 4;
  let i = firstProject + d.projects.length;
  const results = d.def.results ? i++ : -1;
  const proof = d.def.proof ? i++ : -1;
  const process = i++;
  const contact = i++;
  return { firstProject, results, proof, process, contact, total: i };
}
