/**
 * Each proposal's own components, by slug: its interactive sample screens
 * and their static copy for print and the PDF. Content files stay plain
 * data (src/content/proposals), so the components are wired here; a
 * future proposal brings its own screens and adds one line.
 *
 * A proposal with no kit, or a kit with no Screens, renders no sample
 * screens section at all. With Screens but no ScreensPrint, the interactive
 * screens also print as they stand.
 *
 * The Kuwait proposal's kit is SafarDesk's screens
 * (src/components/proposals/transport, wired 10 Oct 2026 once it
 * type-checked): to ship without them, set its entry to {} and the page
 * drops the section. TransportTour is the recordable tour behind the
 * page's MP4: the page plays the file, never the component. `film` is the
 * tour as one of our films (src/content/films.ts): the page plays it with
 * FilmPlayer (muted in view, sound, captions, "Watch full screen"), as the
 * home page plays the brand film; with no film the page plays `tour.src`
 * in a plain player (TourPlayer).
 */
import type { ComponentType } from "react";
import { TransportScreens, TransportScreensPrint } from "@/components/proposals/transport";
import { safardeskTour, type Film } from "@/content/films";
import type { Proposal } from "@/content/proposals/types";

/** What the page passes a proposal's screens: the content's screen list, in order, and the product's name */
export type ProposalScreensProps = { screens: Proposal["screens"]; productName: string };

export type ProposalKit = {
  /** The interactive sample screens (a client component), each labelled "Sample screen with made-up data" */
  Screens?: ComponentType<ProposalScreensProps>;
  /** The same screens, static, for print and the PDF */
  ScreensPrint?: ComponentType<ProposalScreensProps>;
  /** The product tour as a film (its files are the content's tour.src and tour.poster) */
  film?: Film;
};

const KITS: Record<string, ProposalKit> = {
  "school-transport-management-system-kuwait": { Screens: TransportScreens, ScreensPrint: TransportScreensPrint, film: safardeskTour },
};

export function kitFor(slug: string): ProposalKit {
  return KITS[slug] ?? {};
}
