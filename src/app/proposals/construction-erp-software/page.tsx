/**
 * /proposals/construction-erp-software: Lintora, the construction ERP
 * proposal (11 Oct 2026; docs/research/construction-2026-10-11/). An open
 * proposal, a ready product on the Xale platform (reported by our team; no
 * construction company runs it yet) offered to any contractor, builder,
 * developer or interior fit-out firm, priced "from" by src/content/prices.ts,
 * rendered by ../_components/OpenProposalPage.tsx from its content file
 * (src/content/proposals/construction-erp-software.ts).
 *
 * Its own route folder, as Odanta's and Tailora's (../dental-clinic-
 * management-software/page.tsx says why): a route loads every client
 * component its modules import, so the construction kit (./kit.tsx: its
 * screens and CSS modules) loads here alone, and no other proposal's kit
 * loads here.
 *
 * SEO: the content's title (57 characters since SEO release 1, 12 Oct 2026,
 * so an absolute title: the suffix would pass 60), meta and canonical through
 * buildMetadata
 * (proposalMetadata); its share card is ./opengraph-image.tsx. In the
 * "proposals" sitemap from the registry (src/lib/indexable.ts); its tour in
 * the video sitemap once the lead adds the film. Hourly: a post the page
 * links prints its link once the post is public, without a deploy.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProposal, isOpenProposal } from "@/content/proposals";
import { proposalMetadata } from "../_lib/proposal-seo";
import { OpenProposalPage } from "../_components/OpenProposalPage";
import { kit } from "./kit";

const SLUG = "construction-erp-software";

export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const p = getProposal(SLUG);
  return p ? proposalMetadata(p) : {};
}

export default function ConstructionErpProposalPage() {
  const p = getProposal(SLUG);
  if (!p || !isOpenProposal(p)) notFound();
  return <OpenProposalPage p={p} kit={kit} />;
}
