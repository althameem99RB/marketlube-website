/**
 * /coaching-centre-website-design: the coaching and training centre website page (founder, 28 Oct 2026; docs/research/gcc-web-2026-10-27/plan.md §7).
 * Content in src/content/industry-web/; layout and schema in <IndustryWebPageView>. Indexable while its content holds
 * (gates.ts industryWebPageIndexable).
 */
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { IndustryWebPageView, industryWebPageMetadata } from "@/components/sections/IndustryWebPage";
import { getIndustryWebPage } from "@/content/industry-web";

const SLUG = "coaching-centre-website-design";

export function generateMetadata(): Metadata {
  return industryWebPageMetadata(SLUG);
}

export default function Page() {
  const page = getIndustryWebPage(SLUG);
  if (!page) notFound();
  return <IndustryWebPageView page={page} />;
}
