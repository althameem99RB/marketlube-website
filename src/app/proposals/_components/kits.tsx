/**
 * Each client proposal's own components, by slug: its interactive sample
 * screens and their static copy for print and the PDF. Content files stay
 * plain data (src/content/proposals), so the components are wired here; a
 * future client proposal brings its own screens and adds one line.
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
 *
 * Only the [slug] route imports this file (11 Oct 2026). Every client
 * component a route's modules import loads on every page that route renders,
 * with its CSS, whether it is imported statically or through next/dynamic
 * (measured on a LIVE build: both proposals loaded the same 16 scripts and
 * 5 stylesheets while the dental entry sat here). So an open proposal's kit
 * lives in its own route folder instead (Odanta's:
 * src/app/proposals/dental-clinic-management-software/kit.tsx), and this
 * file stays SafarDesk's, as it shipped. The types: ./kit-types.ts.
 */
import { TransportScreens, TransportScreensPrint } from "@/components/proposals/transport";
import { safardeskTour } from "@/content/films";
import type { ProposalKit } from "./kit-types";

export type { ProposalKit, ProposalLogoProps, ProposalScreensProps } from "./kit-types";

const KITS: Record<string, ProposalKit> = {
  "school-transport-management-system-kuwait": { Screens: TransportScreens, ScreensPrint: TransportScreensPrint, film: safardeskTour },
};

export function kitFor(slug: string): ProposalKit {
  return KITS[slug] ?? {};
}
