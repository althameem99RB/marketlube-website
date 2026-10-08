/**
 * /web-design-company-calicut — the Calicut web page (SEO-KEYWORDS §1.3,
 * BRIEF A13; built 7 Oct 2026, content-wave-3-plan §6.5). Content lives in
 * src/content/city-pages.ts; layout and schema in <CityServicePage>.
 * Gated (gates.ts cityPageIndexable): noindex below three counted local
 * proofs (published case studies with a Calicut or Malabar client).
 */
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CityServicePage, cityPageMetadata } from "@/components/sections/CityPage";
import { getCityPage } from "@/content/city-pages";

const SLUG = "web-design-company-calicut";

export function generateMetadata(): Metadata {
  return cityPageMetadata(SLUG);
}

export default function Page() {
  const page = getCityPage(SLUG);
  if (!page) notFound();
  return <CityServicePage page={page} />;
}
