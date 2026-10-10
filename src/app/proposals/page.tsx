/**
 * /proposals: the proposals hub (docs/research/proposals-2026-10-10/plan.md
 * §1). Every proposal in the registry (src/content/proposals), newest first,
 * each a card linking its page. It stays noindex and out of the sitemaps
 * until it lists PROPOSAL_HUB_MIN (3) proposals, so it is never a thin page;
 * src/lib/indexable.ts reads the same switch (proposalHubIndexable).
 *
 * Schema: CollectionPage with the proposals as its ItemList, BreadcrumbList
 * via the crumbs. Server-rendered, no client JavaScript of its own.
 */
import Link from "@/components/ui/IntentLink";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { proposalHubIndexable, proposalPath, proposals } from "@/content/proposals";
import { buildMetadata, collectionPageJsonLd } from "@/lib/seo";
import { isoDay } from "./_lib/proposal-seo";

const PATH = "/proposals";
const TITLE = "Software Proposals, Prices and Sample Screens";
const DESCRIPTION =
  "Real software proposals from Marketlube: what each buyer asked for, what we would build, sample screens, the timeline and the price. Buyers are never named.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, noindex: !proposalHubIndexable() });

export default function ProposalsHub() {
  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: PATH,
          items: proposals.map((p) => ({ name: `${p.productName}: ${p.h1}`, path: proposalPath(p.slug) })),
        })}
      />
      <PageHero
        crumbs={[{ name: "Proposals", path: PATH }]}
        eyebrow="Proposals · Build"
        title={["Proposals."]}
        kicker="Software proposals with the scope, sample screens, timeline and price"
        size="l"
        summary={
          <p>
            Each proposal shows what the buyer asked for, what we would build, sample screens with made-up data, the timeline and the price. Buyers are
            never named.
          </p>
        }
      />
      <section aria-label="Proposals" className="container-x section-y-tight">
        <ul className="grid gap-4 border-t border-line pt-6 sm:grid-cols-2 sm:pt-8 lg:grid-cols-3">
          {proposals.map((p) => {
            const day = isoDay(p.date);
            return (
              <li key={p.slug}>
                <Link
                  href={proposalPath(p.slug)}
                  className="group/card flex h-full flex-col overflow-hidden rounded-media border border-line bg-surface-1 transition-colors duration-hover ease-hover hover:border-line-3"
                >
                  <span className="flex aspect-[16/9] items-end bg-[#c6f432] p-5 text-[#0b0d12] sm:p-6">
                    <span className="text-[clamp(2rem,1.6rem+1.6vw,3rem)] font-semibold leading-none tracking-[-0.05em]">{p.productName}</span>
                  </span>
                  <span className="flex flex-1 flex-col p-5 sm:p-6">
                    <span className="text-[0.8125rem] leading-snug text-fg-3">{day ? <time dateTime={day}>{p.date}</time> : p.date}</span>
                    <span className="mt-1 text-h4 font-semibold text-fg">{p.h1}</span>
                    <span className="mt-2 text-[0.9375rem] leading-relaxed text-fg-2">{p.subtitle}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.9375rem] font-medium text-fg underline decoration-line-3 underline-offset-[5px] group-hover/card:text-blue-300 group-hover/card:decoration-blue-300">
                      Read the proposal
                      <span aria-hidden className="inline-block transition-transform duration-hover-move ease-hover group-hover/card:translate-x-1">
                        →
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
