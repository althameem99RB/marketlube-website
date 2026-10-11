/**
 * Tailora's kit (the pet care proposal, 11 Oct 2026): the components only its
 * page renders. Imported by ./page.tsx alone, never by the [slug] route or
 * ../_components/kits.tsx, so nothing here reaches another proposal's page
 * (../_components/kit-types.ts says why).
 *
 * - Logo: TailoraLockup (server-safe, no CSS), on the product bar (tone
 *   "dark") and on the tangerine cover card (tone "light": the ink tile
 *   carries the colour paw, the wordmark is ink).
 * - Hero: TailoraHero, the laptop with Today and the phone with the parent
 *   app, under the header (server-rendered, still; screen only).
 * - Screens: TailoraScreens, the twelve sample screens, interactive (a
 *   client component; hidden in print).
 * - ScreensPrint: ./print-sheets.tsx, the twelve screens two to an A4 sheet,
 *   drawn only when the page is printed.
 *
 * Static imports, each from its own file, never the folder's index.ts (which
 * also exports the tour and its CSS).
 */
import { TailoraLockup } from "@/components/proposals/pets/logo";
import { TailoraHero } from "@/components/proposals/pets/Hero";
import { TailoraScreens } from "@/components/proposals/pets/TailoraScreens";
import type { ProposalKit } from "../_components/kit-types";
import { TailoraPrintSheets } from "./print-sheets";

export const kit: ProposalKit = { Logo: TailoraLockup, Hero: TailoraHero, Screens: TailoraScreens, ScreensPrint: TailoraPrintSheets };
