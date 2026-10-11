/**
 * The shape of a proposal's own components (its "kit"): its interactive
 * sample screens, their static copy for print, a client proposal's film,
 * an open proposal's logo. Types only, so any route can name them without
 * pulling a kit's code into its bundle.
 *
 * Where kits live (11 Oct 2026, measured on a LIVE build of the dental
 * branch): /proposals/[slug] is one route, and every client component its
 * modules import (statically or through next/dynamic) loads on every page
 * that route renders, with its CSS. So each kit is imported only by the
 * route that renders it: client proposals through ./kits.tsx and [slug];
 * an open proposal through its own folder's kit.tsx and page.tsx
 * (src/app/proposals/dental-clinic-management-software/), so neither
 * proposal's screens, CSS or fonts reach the other's page.
 */
import type { ComponentType } from "react";
import type { Film } from "@/content/films";
import type { Proposal } from "@/content/proposals/types";

/** What the page passes a proposal's screens: the content's screen list, in order, and the product's name */
export type ProposalScreensProps = { screens: Proposal["screens"]; productName: string };

/** What the page passes a product's logo: the ground's tone and the mark's height in px (`mono` on a periwinkle or mint ground) */
export type ProposalLogoProps = { tone: "light" | "dark"; height: number; mono?: "charcoal" | "white"; decorative?: boolean };

export type ProposalKit = {
  /** The interactive sample screens (a client component), each labelled "Sample screen with made-up data" */
  Screens?: ComponentType<ProposalScreensProps>;
  /** The same screens, static, for print and the PDF */
  ScreensPrint?: ComponentType<ProposalScreensProps>;
  /** The product tour as a film (a client proposal; its files are the content's tour.src and tour.poster) */
  film?: Film;
  /** An open proposal's lockup (the product bar on charcoal, the cover card on its accent): tone "light" gives the dark wordmark */
  Logo?: ComponentType<ProposalLogoProps>;
  /** NEW (Tailora, 11 Oct 2026): an open proposal's hero picture under the header (its sample screens in device frames); absent: no hero, as on Odanta's page */
  Hero?: ComponentType<{ productName: string }>;
};
