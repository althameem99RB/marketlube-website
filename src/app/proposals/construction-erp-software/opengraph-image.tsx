/**
 * Lintora's share card (11 Oct 2026): the proposal's title beside an amber
 * tile carrying its lockup, drawn as an image because the card's renderer
 * draws SVG art, not the kit (../_lib/proposal-art.ts), and "A Marketlube
 * proposal" under it in the accent's ink (#15181E on #FFB81C, 10.26:1,
 * brand.md §4.1). Renderer and fonts: src/components/og/pageCard.tsx. No
 * figures on the card: a revised price never leaves a stale picture behind.
 */
import { renderPageCard } from "@/components/og/pageCard";
import { getProposal, isOpenProposal, proposalPath } from "@/content/proposals";
import { artFor, svgDataUri } from "../_lib/proposal-art";

const SLUG = "construction-erp-software";

export const alt = "A Marketlube proposal: Lintora, construction ERP software, beside its lintel logo on an amber tile";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const p = getProposal(SLUG);
  const art = artFor(SLUG);
  if (!p || !isOpenProposal(p) || !art) return new Response("Not found", { status: 404 });
  return renderPageCard({
    title: p.title,
    label: "Proposal · Build",
    word: "A Marketlube proposal",
    tile: { bg: p.brand.colors.accent, fg: p.brand.colors.onAccent },
    path: proposalPath(SLUG),
    art: { src: svgDataUri(art.onAccent), ratio: art.ratio },
  });
}
