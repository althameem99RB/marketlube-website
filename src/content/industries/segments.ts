/**
 * Buyer pages under an industry, at /industries/{industry}/{buyer} (push 23,
 * spec §1.12 and §4.6; SEO-PRACTICES §2.2 and §2.4, SEO-KEYWORDS §1.4a).
 *
 * One entry per built page, each in its own content file. A buyer page
 * below its gate is never added here (nothing placeholder in production):
 * the gate in code (src/lib/gates.ts segmentIndexable: two published client
 * case studies tagged with the buyer, three proof points, a recorded intent
 * check) is the safety net if a case study is later unpublished, and then
 * the page renders noindex and leaves the sitemap, llms.txt, the hub's card
 * and every credit link at once.
 *
 * Gated and unbuilt (KEYWORDS §1.4a): training-institutes, coaching-and-tuition,
 * schools and colleges. Until each passes, its buyers read the education
 * page's sections (#training-institutes, #coaching-and-tuition, #schools,
 * #colleges) and the posts.
 */
import type { IndustrySegment } from "@/content/types";
import { studyAbroadConsultancies } from "@/content/industries/study-abroad-consultancies";

export const segments: IndustrySegment[] = [studyAbroadConsultancies];

/** The page's path */
export const segmentPath = (s: Pick<IndustrySegment, "industry" | "slug">) => `/industries/${s.industry}/${s.slug}`;

/** The entry for /industries/{industry}/{slug}, if there is one */
export function getSegment(industry: string, slug: string): IndustrySegment | undefined {
  return segments.find((s) => s.industry === industry && s.slug === slug);
}

/** /industries/{industry}/{slug} (a relative path or one on marketlube.in, any #hash or ?query): its two parts */
const SEGMENT_PATH = /^(?:https:\/\/marketlube\.in)?\/industries\/([a-z0-9-]+)\/([a-z0-9-]+)\/?(?:[?#].*)?$/;

/** The industry and buyer a link points at, when it is a buyer page's address */
export function segmentOfPath(href: string): { industry: string; slug: string } | undefined {
  const m = SEGMENT_PATH.exec(href);
  return m ? { industry: m[1], slug: m[2] } : undefined;
}
