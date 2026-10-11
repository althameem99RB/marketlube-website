/**
 * Lintora's kit (the construction ERP proposal, 11 Oct 2026): the components
 * only its page renders. Imported by ./page.tsx alone, never by the [slug]
 * route or ../_components/kits.tsx, so nothing here reaches another
 * proposal's page (../_components/kit-types.ts says why).
 *
 * - Logo: LintoraLogo below, LintoraLockup (server-safe, no CSS) on the
 *   product bar (tone "dark": the hairline tile, the white wordmark) and on
 *   the amber cover card (tone "light"). The template asks the cover card for
 *   a one-colour "charcoal" lockup, which Odanta needs on periwinkle; on
 *   amber, Lintora's night tile carries the lintel (10.37:1), so brand.md
 *   §2.2 keeps the colour tile with the ink wordmark there, as on the share
 *   card and the hub. A "white" one-colour request passes through.
 * - the laptop with the owner's Today and the phone
 *   with the client portal, under the header (server-rendered, still; screen
 *   only).
 * - Screens: ConstructionScreens, the sixteen sample screens, interactive (a
 *   client component; hidden in print).
 * - ScreensPrint: ./print-sheets.tsx, the sixteen screens two to an A4 sheet,
 *   drawn only when the page is printed.
 *
 * Static imports, each from its own file, never the folder's index.ts (which
 * exports every part of the kit, and will export the tour and its CSS).
 */
import { LintoraLockup } from "@/components/proposals/construction/logo";
import { ConstructionHero } from "@/components/proposals/construction/Hero";
import { ConstructionScreens } from "@/components/proposals/construction/ConstructionScreens";
import type { ProposalKit, ProposalLogoProps } from "../_components/kit-types";
import { LintoraPrintSheets } from "./print-sheets";
// Lintora's own print rules (its cover and price panel on paper), scoped to its data-product; see the file's head
import "./print.css";

function LintoraLogo({ tone, height, mono, decorative }: ProposalLogoProps) {
  return <LintoraLockup tone={tone} height={height} mono={mono === "white" ? "white" : undefined} decorative={decorative} />;
}

export const kit: ProposalKit = { Logo: LintoraLogo, Hero: ConstructionHero, Screens: ConstructionScreens, ScreensPrint: LintoraPrintSheets };
