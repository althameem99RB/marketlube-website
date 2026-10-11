/**
 * Tailora's kit (the pet care proposal, 11 Oct 2026): the components only its
 * page renders. Imported by ./page.tsx alone, never by the [slug] route or
 * ../_components/kits.tsx, so nothing here reaches another proposal's page
 * (../_components/kit-types.ts says why).
 *
 * - Logo: TailoraLockup (server-safe, no CSS), on the product bar (tone
 *   "dark") and on the tangerine cover card (tone "light": the ink tile
 *   carries the colour paw, the wordmark is ink).
 */
import { TailoraLockup } from "@/components/proposals/pets/logo";
import type { ProposalKit } from "../_components/kit-types";

export const kit: ProposalKit = { Logo: TailoraLockup };
