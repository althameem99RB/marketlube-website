/**
 * Odanta's share card (11 Oct 2026; plan §5.2): the proposal's title beside
 * a tile in the product's accent (periwinkle) carrying its lockup, drawn as
 * an image because the card's renderer can't load the product's font
 * (../_lib/proposal-art.ts: the all-charcoal lockup, since the colour crown
 * vanishes on periwinkle), and "A Marketlube proposal" under it in the
 * accent's ink (charcoal, 6.03:1). Renderer and fonts:
 * src/components/og/pageCard.tsx (its optional `art`). No figures on the
 * card: a revised price never leaves a stale picture behind. Its path is in
 * SEGMENT_OG (src/lib/seo.ts), so this file is the page's og:image.
 */
import { renderPageCard } from "@/components/og/pageCard";
import { getProposal, isOpenProposal, proposalPath } from "@/content/proposals";
import { artFor, svgDataUri } from "../_lib/proposal-art";

const SLUG = "dental-clinic-management-software";

export const alt = "A Marketlube proposal: Odanta, dental clinic management software, beside its logo on a periwinkle tile";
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
