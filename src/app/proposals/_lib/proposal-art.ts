/**
 * An open proposal's logo art for the surfaces that draw it as a picture,
 * not a component: its share card (src/components/og/pageCard.tsx, whose
 * renderer can't load the product's font, so the outlined lockup goes in as
 * SVG) and its card on the /proposals hub. Each entry is the lockup for the
 * product's accent ground (brand.colors.accent): on Odanta's periwinkle that
 * is the all-charcoal lockup, because the colour crown vanishes on
 * periwinkle and a white crown there is banned (plan §2.4; logo.tsx).
 *
 * Server only and light: the logo module imports nothing but React's types,
 * so the share card and the hub never pull in a kit (kits.tsx stays the
 * page's).
 */
import { ODANTA_LOCKUP_MONO_SVG } from "@/components/proposals/dental/logo";
import { TAILORA_LOCKUP_ON_ACCENT_SVG, TAILORA_LOCKUP_RATIO } from "@/components/proposals/pets/logo-art";
import { LINTORA_LOCKUP_ON_ACCENT_SVG, LINTORA_LOCKUP_RATIO } from "@/components/proposals/construction/logo-art";

export type ProposalArt = {
  /** The lockup's SVG markup for the accent ground */
  onAccent: string;
  /** Its width over its height (the SVG's viewBox) */
  ratio: number;
};

const ART: Record<string, ProposalArt> = {
  // the lockup's viewBox: -4 -84 418 92
  "dental-clinic-management-software": { onAccent: ODANTA_LOCKUP_MONO_SVG, ratio: 418 / 92 },
  // Tailora (11 Oct 2026): the colour lockup on tangerine, since its ink tile carries the paw (pets/logo-art.ts)
  "pet-care-management-software": { onAccent: TAILORA_LOCKUP_ON_ACCENT_SVG, ratio: TAILORA_LOCKUP_RATIO },
  // Lintora (11 Oct 2026): the colour lockup on amber, since its night tile carries the lintel (construction/logo-art.ts)
  "construction-erp-software": { onAccent: LINTORA_LOCKUP_ON_ACCENT_SVG, ratio: LINTORA_LOCKUP_RATIO },
};

/** A proposal's logo art, or undefined (a client proposal keeps its word tile) */
export const artFor = (slug: string): ProposalArt | undefined => ART[slug];

/** SVG markup as a data URI an <img> (or the share card's renderer) can draw */
export const svgDataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg, "utf8").toString("base64")}`;
