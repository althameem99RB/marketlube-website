/**
 * /proposals/[slug] (docs/research/proposals-2026-10-10/plan.md): a real
 * proposal as a public, indexable page, and the source of its PDF
 * (scripts/proposal-pdf.mjs prints this page to public/proposals/<slug>.pdf),
 * so the page and the PDF never disagree. Every line comes from the
 * proposal's content file (src/content/proposals/<slug>.ts, the contract in
 * types.ts); the section headings are the template's.
 *
 * Order (the contract's): header (the print cover, with "Start this
 * project", the PDF and "Contact us"), the product tour, at a glance,
 * summary, the needs, roles, the sample screens (the proposal's own kit:
 * _components/kits.tsx; none, no section), a day, tech, customise and other
 * software, our work, timeline, price (the buttons again), extras, included
 * and not, terms, FAQs, next steps and contact (the buttons a third time),
 * related pages.
 *
 * SEO (plan §3): the content's title (absolute: " | Marketlube" would pass
 * 60), meta description and canonical through buildMetadata, a share card
 * of its own (./opengraph-image.tsx, in seo.ts SEGMENT_OG), keywords from
 * the content. JSON-LD (_lib/proposal-seo.ts): a Service with one Offer
 * (the total, in INR), a VideoObject for the tour (also in the video
 * sitemap, src/lib/video-objects.ts) and the crumbs' BreadcrumbList. No
 * FAQPage. In the "proposals" sitemap (src/lib/indexable.ts).
 *
 * Print (../_components/proposal.css): the site's chrome hidden, a cover
 * page from the header, a light page with the colour blocks kept, major
 * sections on new pages, the tour as a block saying where to watch it
 * (the film plays on the page only), the screens as their static copy.
 *
 * Client proposals only (11 Oct 2026). An open proposal (Odanta, a ready
 * design priced "from") has its own route folder, which renders
 * ../_components/OpenProposalPage.tsx with its own kit: every client
 * component this route's modules import loads on every page it renders,
 * so a second kit here would put its screens, CSS and fonts on SafarDesk's
 * page (measured on a LIVE build). Static params and the page below skip
 * open proposals; their folders serve their paths.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { getProposal, isOpenProposal, proposalPath, proposals } from "@/content/proposals";
import { proposalMetadata, proposalServiceJsonLd, proposalVideoObject } from "../_lib/proposal-seo";
import { kitFor } from "../_components/kits";
import {
  CustomiseAndOtherSoftware,
  DaySection,
  ExtrasSection,
  FaqSection,
  GlanceSection,
  IncludedSection,
  NeedsSection,
  NextStepsSection,
  PriceSection,
  ProposalHeader,
  RelatedSection,
  RolesSection,
  ScreensSection,
  SummarySection,
  TechSection,
  TermsSection,
  TimelineSection,
  TourSection,
  WorkSection,
} from "../_components/ProposalSections";
import "../_components/proposal.css";

type Params = { slug: string };

// Only the registry's proposals exist (an unknown slug is a 404), as the case studies
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  // an open proposal's own folder serves its path (see above)
  return proposals.filter((p) => !isOpenProposal(p)).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getProposal((await params).slug);
  return p ? proposalMetadata(p) : {};
}

export default async function ProposalPage({ params }: { params: Promise<Params> }) {
  const p = getProposal((await params).slug);
  if (!p || isOpenProposal(p)) notFound();
  const kit = kitFor(p.slug);

  return (
    <div data-proposal="" data-proposal-name={p.productName} className="pp">
      <JsonLd data={[proposalServiceJsonLd(p), proposalVideoObject(p)]} />
      <ProposalHeader p={p} path={proposalPath(p.slug)} />
      <TourSection p={p} kit={kit} />
      <GlanceSection p={p} />
      <SummarySection p={p} />
      <NeedsSection p={p} />
      <RolesSection p={p} />
      <ScreensSection p={p} kit={kit} />
      <DaySection p={p} />
      <TechSection p={p} />
      <CustomiseAndOtherSoftware p={p} />
      <WorkSection p={p} />
      <TimelineSection p={p} />
      <PriceSection p={p} />
      <ExtrasSection p={p} />
      <IncludedSection p={p} />
      <TermsSection p={p} />
      <FaqSection p={p} />
      <NextStepsSection p={p} />
      <RelatedSection p={p} />
    </div>
  );
}
