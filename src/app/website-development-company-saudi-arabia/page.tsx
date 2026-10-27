/**
 * /website-development-company-saudi-arabia: the Saudi Arabia web development page (founder, 27 Oct 2026; docs/research/gcc-web-2026-10-27/plan.md).
 * Content in src/content/gcc-web/ksa.ts; layout and schema in <GccWebPageView>. Indexable by the founder's
 * decision while its content holds (gates.ts gccWebPageIndexable).
 */
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GccWebPageView, gccWebPageMetadata } from "@/components/sections/GccWebPage";
import { getGccWebPage } from "@/content/gcc-web";

const SLUG = "website-development-company-saudi-arabia";

export function generateMetadata(): Metadata {
  return gccWebPageMetadata(SLUG);
}

export default function Page() {
  const page = getGccWebPage(SLUG);
  if (!page) notFound();
  return <GccWebPageView page={page} />;
}
