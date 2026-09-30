/**
 * /industries/[slug] share card (PRACTICES §3, BRIEF B3): the industry's
 * title from content/industries beside a flat tile in the industry's own
 * colour. Renderer and fonts: src/components/og/pageCard.tsx (bundled
 * Poppins, no network at build). Static params mirror the page.
 */
import { industryCard } from "@/components/og/pageCard";
import { industries } from "@/content/industries";

export const alt = "A Marketlube industry page: its title beside a flat colour tile naming the sector";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return industryCard((await params).slug);
}
