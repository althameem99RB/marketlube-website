/**
 * /industries/[slug]/[segment] — a buyer page under an industry (push 23,
 * spec §1 and §4.6): /industries/education/study-abroad-consultancies first.
 * Content lives in src/content/industries/segments.ts; layout and schema in
 * <SegmentPage>. Gated (src/lib/gates.ts segmentIndexable): below two
 * published client case studies tagged with the buyer and three proof
 * points the page renders noindex and leaves the sitemap and llms.txt.
 * A dynamic segment, not a static app/industries/education/ folder, so
 * /industries/education keeps resolving through [slug].
 */
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SegmentPage } from "@/app/industries/_components/SegmentPage";
import { getIndustry } from "@/content/industries";
import { getSegment, segmentPath, segments } from "@/content/industries/segments";
import { site } from "@/content/site";
import { segmentIndexable } from "@/lib/gates";
import { buildMetadata } from "@/lib/seo";

// true, not false, as on the parent route: the publish tick revalidates this page (revalidatePath), and a
// self-hosted server answers 404 for a revalidated path of a dynamicParams = false route (NoFallbackError).
// Unknown pairs still 404 through notFound() below.
export const dynamicParams = true;
// hourly: the reading list picks up a scheduled post on its day (src/lib/publish.ts)
export const revalidate = 3600;

// both params from the entries: the parent's generateStaticParams lives in its page, which this route doesn't run
export function generateStaticParams() {
  return segments.map((s) => ({ slug: s.industry, segment: s.slug }));
}

type Props = { params: Promise<{ slug: string; segment: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, segment } = await params;
  const seg = getSegment(slug, segment);
  if (!seg) return {};
  // SEO-KEYWORDS §1.4a's title verbatim: " | Marketlube" only while the whole stays ≤ 60
  const withBrand = `${seg.title} | ${site.name}`;
  const absolute = withBrand.length > 60;
  return {
    ...buildMetadata({
      title: absolute ? seg.title : withBrand,
      absoluteTitle: true,
      description: seg.metaDescription,
      path: segmentPath(seg),
      noindex: !segmentIndexable(seg),
    }),
    keywords: [seg.keyword],
  };
}

export default async function Page({ params }: Props) {
  const { slug, segment } = await params;
  const seg = getSegment(slug, segment);
  const industry = seg ? getIndustry(seg.industry) : undefined;
  if (!seg || !industry) notFound();
  return <SegmentPage segment={seg} industry={industry} />;
}
