/**
 * /industries/[slug]/[segment] share card (push 23 spec §1.8; PRACTICES §3,
 * BRIEF B3): the buyer page's title beside a flat tile in its industry's
 * colour with the buyer as its word ("study abroad"). Renderer and fonts:
 * src/components/og/pageCard.tsx (bundled Poppins, no network at build).
 * Static params mirror the page. The path is in SEGMENT_OG (src/lib/seo.ts),
 * so this file, not the default card, is the og:image.
 */
import { segmentAlt, segmentCard } from "@/components/og/pageCard";
import { segments } from "@/content/industries/segments";

/*
 * Next takes one static alt per image file. With one buyer page it is that
 * page's own ("Study abroad marketing for consultancies in Kerala, by
 * Marketlube"); from a second page on, a line that fits every card, until
 * the file moves to generateImageMetadata (whose image route is not
 * prerendered from these params: it would render on request, reading the
 * fonts at run time).
 */
export const alt =
  segments.length === 1
    ? segmentAlt(segments[0].industry, segments[0].slug)
    : "A Marketlube buyer page: its title beside a flat tile in the industry's colour, naming the buyer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return segments.map((s) => ({ slug: s.industry, segment: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string; segment: string }> }) {
  const { slug, segment } = await params;
  return segmentCard(slug, segment);
}
