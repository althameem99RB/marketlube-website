/**
 * /proposals/pet-care-management-software: Tailora, the pet care business
 * software proposal (11 Oct 2026; docs/research/pets-2026-10-11/plan.md). An
 * open proposal, a ready product on the Xale platform (reported by our team;
 * no pet business runs it yet) offered to any vet clinic, grooming salon,
 * boarding and daycare centre or pet shop, priced "from" by
 * src/content/prices.ts, rendered by ../_components/OpenProposalPage.tsx from
 * its content file (src/content/proposals/pet-care-management-software.ts).
 *
 * Its own route folder, as Odanta's (../dental-clinic-management-software/
 * page.tsx says why): a route loads every client component its modules
 * import, so the pets kit (./kit.tsx: its screens and CSS modules) loads here
 * alone, and no other proposal's kit loads here.
 *
 * SEO: the content's title (59 characters, so an absolute title: the suffix
 * would pass 60), meta and canonical through buildMetadata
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

const SLUG = "pet-care-management-software";

export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const p = getProposal(SLUG);
  return p ? proposalMetadata(p) : {};
}

export default function PetCareProposalPage() {
  const p = getProposal(SLUG);
  if (!p || !isOpenProposal(p)) notFound();
  return <OpenProposalPage p={p} kit={kit} />;
}
