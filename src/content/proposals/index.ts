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
 * an open proposal (Odanta, 11 Oct 2026: a ready product on the Xale
 * platform, reported by our team, offered to any clinic and priced "from"
 * by prices.ts ids; Tailora, the pet care proposal,
 * the same day); isOpenProposal tells them apart. With Tailora the registry
 * holds three, so the hub turns indexable (PROPOSAL_HUB_MIN). Lintora, the
 * construction ERP proposal, the same day, makes four.
 */
import type { OpenProposal, Proposal, ProposalLink } from "./types";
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
  ProposalBuilder,
  ProposalCoverage,
  ProposalExtra,
  ProposalFit,
  ProposalImage,
  ProposalKind,
  ProposalLink,
  ProposalMarketRow,
  ProposalMarkets,
  ProposalNeed,
  ProposalWalkthrough,
  ProposalWork,
} from "./types";

/** An open proposal (a ready product on the Xale platform, priced "from" by prices.ts ids), not one buyer's quote */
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

/* ———————————————— SEO release 1 (12 Oct 2026; docs/research/product-seo-pages-2026-10-11/plan.md) ———————————————— */

/** Whether a proposal's H1 already names its product: at its start ("SafarDesk: a school ...") or at its end ("...: Lintora") */
const h1NamesProduct = (p: Proposal) => p.h1.startsWith(`${p.productName}:`) || p.h1.endsWith(`: ${p.productName}`);

/**
 * A proposal's name in a list (the hub's ItemList, llms.txt, a client proposal's Service): its H1 alone when the H1
 * already names the product, else "<product>: <H1>". Release 1 puts the phrase first and the name last on the open
 * pages, so a check on the start alone would print "Lintora: Custom construction ERP software ...: Lintora"
 */
export const proposalListName = (p: Proposal) => (h1NamesProduct(p) ? p.h1 : `${p.productName}: ${p.h1}`);

/** A proposal's H1 without its product's name, as a sentence: "A school transport management system for a student transport company in Kuwait" */
export function proposalPhrase(p: Proposal): string {
  const name = p.productName;
  const bare = p.h1.startsWith(`${name}:`) ? p.h1.slice(name.length + 1) : p.h1.endsWith(`: ${name}`) ? p.h1.slice(0, -(name.length + 2)) : p.h1;
  const t = bare.trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}

/**
 * The site-wide list "Software we build" (the footer; plan 4.1.6): each product page in the buyer's words, in the
 * registry's order, then the hub. No buyer looks for a "proposal", so that word is never the link. A page joins the
 * list only when its label is written here; the hub only while it is indexable (SEO-PRACTICES 5.2: a site-wide list
 * shows only pages that pass their gate).
 */
const NAV_LABELS: Record<string, string> = {
  "construction-erp-software": "Construction ERP software",
  "dental-clinic-management-software": "Dental clinic software",
  "pet-care-management-software": "Pet care software",
  "school-transport-management-system-kuwait": "School transport software",
};
export const PROPOSAL_NAV_TITLE = "Software we build";
export const PROPOSAL_NAV_ALL = "All designs";
export function proposalNav(): { links: ProposalLink[]; all?: ProposalLink } {
  return {
    // in the order written above (the plan's), never a page the registry does not hold
    links: Object.entries(NAV_LABELS)
      .filter(([slug]) => Boolean(getProposal(slug)))
      .map(([slug, label]) => ({ label, href: proposalPath(slug) })),
    all: proposalHubIndexable() ? { label: PROPOSAL_NAV_ALL, href: "/proposals" } : undefined,
  };
}
