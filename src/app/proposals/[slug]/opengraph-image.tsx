/**
 * /proposals/[slug] share card (PRACTICES §3: a card per page type): the
 * proposal's title beside a flat tile in the Build pillar's cyan with
 * "proposal" as its word, as /pricing's card. Renderer and fonts:
 * src/components/og/pageCard.tsx (bundled Poppins, no network at build).
 * Its path is in SEGMENT_OG (src/lib/seo.ts), so this file, not the
 * default card, is the og:image. No figures on the card: a revised price
 * never leaves a stale picture behind. Static params mirror the page.
 * An open proposal's card is its own folder's (11 Oct 2026: Odanta's
 * periwinkle tile with its lockup, src/app/proposals/dental-clinic-
 * management-software/opengraph-image.tsx), as its page is.
 */
import { renderPageCard } from "@/components/og/pageCard";
import { getProposal, isOpenProposal, proposalPath, proposals } from "@/content/proposals";

export const alt = "A Marketlube proposal: its title beside a flat colour tile";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return proposals.filter((p) => !isOpenProposal(p)).map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProposal(slug);
  if (!p) return new Response("Not found", { status: 404 });
  return renderPageCard({
    title: p.title,
    label: "Proposal · Build",
    word: "proposal",
    tile: { bg: "#4cc9ff", fg: "#0b0d12" },
    path: proposalPath(slug),
  });
}
