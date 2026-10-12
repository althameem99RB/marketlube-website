/**
 * /proposals/dental-clinic-management-software: Odanta, the dental clinic
 * software proposal (11 Oct 2026; docs/research/dental-2026-10-11/plan.md
 * §5, the build manifest §6.B). An open proposal, a ready product on the
 * Xale platform (reported by our team; no clinic runs it yet) offered to
 * any clinic and priced "from" by src/content/prices.ts, rendered by
 * ../_components/OpenProposalPage.tsx from its content file
 * (src/content/proposals/dental-clinic-management-software.ts).
 *
 * Its own route folder, not the [slug] route: a route loads every client
 * component its modules import, with its CSS, on every page it renders
 * (statically or through next/dynamic: measured on a LIVE build), so the
 * dental kit (./kit.tsx: its screens, CSS modules and the Outfit font)
 * loads here alone, and SafarDesk's kit stays on SafarDesk's page.
 *
 * SEO: the content's title (absolute since SEO release 1, 12 Oct 2026: 48
 * characters, so " | Marketlube" would pass 60), meta and canonical
 * through buildMetadata (proposalMetadata); its share card is
 * ./opengraph-image.tsx (the path is in seo.ts SEGMENT_OG). In the
 * "proposals" sitemap from the registry (src/lib/indexable.ts); its tour in
 * the video sitemap once lane M adds the film. Hourly: a post the page
 * links (the country table's guides, the AI rules note, related) prints
 * its link once the post is public, without a deploy. The PDF prints this
 * page (scripts/proposal-pdf.mjs).
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProposal, isOpenProposal } from "@/content/proposals";
import { proposalMetadata } from "../_lib/proposal-seo";
import { OpenProposalPage } from "../_components/OpenProposalPage";
import { kit } from "./kit";

const SLUG = "dental-clinic-management-software";

export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const p = getProposal(SLUG);
  return p ? proposalMetadata(p) : {};
}

export default function DentalProposalPage() {
  const p = getProposal(SLUG);
  if (!p || !isOpenProposal(p)) notFound();
  return <OpenProposalPage p={p} kit={kit} />;
}
