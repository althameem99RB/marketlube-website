/**
 * An open proposal's page (11 Oct 2026; the dental build manifest §6.B, plan
 * §5.4): a ready product on the Xale platform (reported by our team; none
 * has a customer yet) offered to any buyer of a kind, priced "from" by
 * src/content/prices.ts. Rendered by the proposal's own route folder (Odanta:
 * src/app/proposals/dental-clinic-management-software/page.tsx), which
 * passes its own kit, so no other proposal's screens, CSS or fonts load on
 * it, and its kit loads on no other page (./kit-types.ts says why).
 *
 * Order: header, the product bar, the tour (only once its film exists in
 * src/content/films.ts), at a glance with the jump row, in short, who it is
 * right for and who builds it (SEO release 1, 12 Oct 2026: each only once
 * the content has it), the needs, the AI front
 * desk, roles, sample screens (once the kit has them), a day, the coverage
 * table, the country table, tech, customise and other software, work,
 * timeline, the "From" price block, the priced extras, included, terms,
 * questions, next steps, related. data-product on the wrapper, with the
 * product's colours as custom properties there (OpenSections.tsx).
 * JSON-LD: a Service with one minPrice Offer per currency of its core price,
 * the VideoObject once the film exists (_lib/proposal-seo.ts), and the
 * crumbs' BreadcrumbList (the header's Breadcrumbs).
 */
import { JsonLd } from "@/components/seo/JsonLd";
import { proposalPath } from "@/content/proposals";
import type { OpenProposal } from "@/content/proposals/types";
import { proposalFilm, proposalServiceJsonLd, proposalVideoObject } from "../_lib/proposal-seo";
import type { ProposalKit } from "./kit-types";
import {
  AiSection,
  barItems,
  BuilderSection,
  CoverageSection,
  FitSection,
  JumpRow,
  MarketsSection,
  OpenDaySection,
  OpenExtrasSection,
  OpenFaqSection,
  OpenHeader,
  OpenNeedsSection,
  OpenNextStepsSection,
  OpenPriceSection,
  OpenProductBar,
  OpenRolesSection,
  OpenScreensSection,
  OpenTourSection,
  productStyle,
} from "./OpenSections";
import {
  CustomiseAndOtherSoftware,
  GlanceSection,
  IncludedSection,
  RelatedSection,
  SummarySection,
  TechSection,
  TermsSection,
  TimelineSection,
  WorkSection,
} from "./ProposalSections";
import "./proposal.css";

export function OpenProposalPage({ p, kit }: { p: OpenProposal; kit: ProposalKit }) {
  const film = proposalFilm(p);
  // the sections the product bar and the jump row may link: the tour once its film exists, the screens once the kit
  // has them, "who it is right for" and "who builds it" once the content has them
  const rendered = new Set([
    "at-a-glance",
    "summary",
    "needs",
    "ai",
    "roles",
    "a-day",
    "coverage",
    "countries",
    "price",
    "questions",
    "next-steps",
    ...(film ? ["tour"] : []),
    ...(kit.Screens ? ["screens"] : []),
    ...(p.fit ? ["fit"] : []),
    ...(p.builder ? ["builder"] : []),
  ]);
  return (
    <div data-proposal="" data-proposal-name={p.productName} data-product={p.slug} className="pp" style={productStyle(p)}>
      <JsonLd data={[proposalServiceJsonLd(p), proposalVideoObject(p)]} />
      {/* the product bar sits straight under the site's header from the top of the page (founder, 12 Oct 2026: it
          used to start under the hero, where it read as a stray line across the first screen); the hero's top
          padding makes room for it (OpenHeader) */}
      <OpenProductBar p={p} kit={kit} items={barItems(p, rendered)} />
      <OpenHeader p={p} path={proposalPath(p.slug)} kit={kit} />
      <OpenTourSection p={p} film={film} />
      <GlanceSection p={p} tpl after={<JumpRow p={p} rendered={rendered} />} />
      <SummarySection p={p} tpl />
      <FitSection p={p} hasScreens={Boolean(kit.Screens)} />
      <BuilderSection p={p} />
      <OpenNeedsSection p={p} />
      <AiSection p={p} />
      <OpenRolesSection p={p} />
      <OpenScreensSection p={p} kit={kit} />
      <OpenDaySection p={p} />
      <CoverageSection p={p} />
      <MarketsSection p={p} />
      <TechSection p={p} tpl />
      <CustomiseAndOtherSoftware p={p} wrap />
      <WorkSection p={p} tpl />
      <TimelineSection p={p} tpl />
      <OpenPriceSection p={p} />
      <OpenExtrasSection p={p} />
      <IncludedSection p={p} tpl />
      <TermsSection p={p} tpl />
      <OpenFaqSection p={p} />
      <OpenNextStepsSection p={p} />
      <RelatedSection p={p} tpl />
    </div>
  );
}
