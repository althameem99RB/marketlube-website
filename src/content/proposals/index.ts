/**
 * The proposals registry (docs/research/proposals-2026-10-10/plan.md): every
 * published proposal, newest first. One content file per proposal
 * (./<slug>.ts, typed by ./types.ts); a new proposal is one import and one
 * line in PROPOSALS below. Its sample screens, if it has any, are wired
 * separately in src/app/proposals/_components/kits.tsx (components never
 * live in content).
 *
 * Read by the route (src/app/proposals), the sitemap registry
 * (src/lib/indexable.ts), the video sitemap (src/lib/video-objects.ts) and
 * the tests (scripts/proposals.test.mjs), so it stays plain data.
 *
 * The /proposals hub stays noindex and out of the sitemaps until it lists
 * PROPOSAL_HUB_MIN proposals (plan §1: never a thin page).
 *
 * Two kinds (types.ts): a client proposal (SafarDesk: one buyer's quote) and
 * an open proposal (Odanta, 11 Oct 2026: a ready design offered to any
 * clinic, priced "from" by prices.ts ids; Tailora, the pet care proposal,
 * the same day); isOpenProposal tells them apart. With Tailora the registry
 * holds three, so the hub turns indexable (PROPOSAL_HUB_MIN). Lintora, the
 * construction ERP proposal, the same day, makes four.
 */
import type { OpenProposal, Proposal } from "./types";
import * as schoolTransportKuwait from "./school-transport-management-system-kuwait";
import * as dentalClinic from "./dental-clinic-management-software";
import * as petCare from "./pet-care-management-software";
import * as constructionErp from "./construction-erp-software";

export type {
  ClientPrice,
  ClientProposal,
  ClientTour,
  OpenHeadings,
  OpenPrices,
  OpenProposal,
  OpenTour,
  Proposal,
  ProposalAi,
  ProposalAiBlock,
  ProposalBrand,
  ProposalCoverage,
  ProposalExtra,
  ProposalImage,
  ProposalKind,
  ProposalLink,
  ProposalMarketRow,
  ProposalMarkets,
  ProposalWork,
} from "./types";

/** An open proposal (a ready design priced "from" by prices.ts ids), not one buyer's quote */
export const isOpenProposal = (p: Proposal): p is OpenProposal => p.kind === "open";

/** The hub (/proposals) is indexable, and in the sitemaps, from this many proposals */
export const PROPOSAL_HUB_MIN = 3;

/**
 * A content module's proposal: whichever export carries the slug (a named `proposal`, a default
 * export or any other name), so the registry never depends on how a content file names it
 */
function pick(mod: object, slug: string): Proposal {
  const hit = Object.values(mod).find(
    (v): v is Proposal => typeof v === "object" && v !== null && (v as { slug?: unknown }).slug === slug,
  );
  if (!hit) throw new Error(`src/content/proposals/${slug}.ts exports no proposal with slug "${slug}"`);
  return hit;
}

/* Compile-time check: each content module exports at least one value that is a whole Proposal */
type ProposalExport<M> = { [K in keyof M]: M[K] extends Proposal ? K : never }[keyof M];
type HasProposal<M> = [ProposalExport<M>] extends [never] ? false : true;
type Assert<T extends true> = T;
export type ContentChecks = [
  Assert<HasProposal<typeof schoolTransportKuwait>>,
  Assert<HasProposal<typeof dentalClinic>>,
  Assert<HasProposal<typeof petCare>>,
  Assert<HasProposal<typeof constructionErp>>,
];

/** Newest first: Lintora, Tailora and Odanta (all 11 Oct 2026; each built after the one below it), then SafarDesk (10 Oct 2026) */
const PROPOSALS: Proposal[] = [
  pick(constructionErp, "construction-erp-software"),
  pick(petCare, "pet-care-management-software"),
  pick(dentalClinic, "dental-clinic-management-software"),
  pick(schoolTransportKuwait, "school-transport-management-system-kuwait"),
];

export const proposals: readonly Proposal[] = PROPOSALS;

export function getProposal(slug: string): Proposal | undefined {
  return proposals.find((p) => p.slug === slug);
}

export const proposalPath = (slug: string) => `/proposals/${slug}`;

/** The hub is a real page only once it holds enough proposals (until then: noindex, in no sitemap) */
export const proposalHubIndexable = () => proposals.length >= PROPOSAL_HUB_MIN;
