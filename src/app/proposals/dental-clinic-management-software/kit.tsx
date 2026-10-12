/**
 * Odanta's kit (the dental proposal, 11 Oct 2026): the components only its
 * page renders. Imported by ./page.tsx alone, never by the [slug] route or
 * ../_components/kits.tsx, so nothing here (the dental kit's screens, its
 * CSS modules, the Outfit font it loads) reaches SafarDesk's page, and
 * SafarDesk's kit never reaches this one (../_components/kit-types.ts says
 * why: one route loads every client component its modules import).
 *
 * - Logo: lane A's OdantaLockup (server-safe, no CSS), drawn on the product
 *   bar (tone "dark", 24 px) and on the cover card (all charcoal on the
 *   periwinkle accent, 48 px).
 * - Screens: lane J's DentalScreens, the ten sample screens, interactive (a
 *   client component; hidden in print).
 * - ScreensPrint: lane J's DentalScreensPrint (all ten two to an A4 sheet,
 *   then the extra sheets), drawn only when the page is printed
 *   (./print-sheets.tsx says why: server-rendered, its markup took the page
 *   past seo-lint's 1,500 KB HTML limit).
 *
 * Wired by lane N (step 5) with static imports, each from its own file and
 * never from the folder's index.ts: the index also re-exports DentalTour,
 * which would bring the tour's CSS module onto the page. With Screens set,
 * the page prints the "Sample screens" section (its lead from the content's
 * screensNote) and the product bar's Screens link. If the PDF passes 24
 * pages, drop extra sheets from the end in ./print-sheets.tsx
 * (<DentalScreensPrint … extras={1} />, or 0); both print today.
 *
 * The dev stages follow the same rule: Odanta's tour, screens and print
 * previews live at /dev/dental-tour, never on SafarDesk's stage
 * (/dev/proposal-tour). One page importing both kits put both kits' CSS
 * modules and Outfit's @font-face into a chunk both proposal pages loaded
 * (review round 1: SafarDesk's CSS grew 8.5 KB gzipped).
 */
import { OdantaLockup } from "@/components/proposals/dental/logo";
import { DentalScreens } from "@/components/proposals/dental/DentalScreens";
import type { ProposalKit } from "../_components/kit-types";
import { OdantaScreensPrint } from "./print-sheets";
// Odanta's own print rules (sections D and E, and the two colour panels, on paper), scoped to its data-product; see the file's head
import "./print.css";

export const kit: ProposalKit = { Logo: OdantaLockup, Screens: DentalScreens, ScreensPrint: OdantaScreensPrint };
