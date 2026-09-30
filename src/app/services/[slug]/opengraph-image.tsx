/**
 * /services/[slug] share card (PRACTICES §3, BRIEF B3): the service's title
 * from services.ts beside a flat tile in its tone with its craft word.
 * Renderer and fonts: src/components/og/pageCard.tsx (bundled Poppins, no
 * network at build). Static params mirror the page.
 */
import { serviceCard } from "@/components/og/pageCard";
import { services } from "@/content/services";

export const alt = "A Marketlube service: its title beside a flat colour tile naming the craft";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return serviceCard((await params).slug);
}
