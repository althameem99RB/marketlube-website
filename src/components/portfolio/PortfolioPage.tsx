/**
 * A category portfolio's page (founder, 1 Dec 2026: "a portfolio link for each of the categories we are in, like how
 * we made slides thing for website"): the landing page (this server render, the page Google and AI crawlers read)
 * with the same story as slides over it (the default view; the page alone is ?view=page), drawn from one definition
 * (src/content/portfolios). Each
 * route (src/app/<slug>/page.tsx) is three lines that name its definition. /website-portfolio keeps its own files;
 * the look, the deck and the view store are shared with it.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPortfolio } from "@/content/portfolios";
import { buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";
import { portfolioData } from "./data";
import { Host } from "./Host";
import { Landing } from "./Landing";
import "@/components/deck/deck.css";
import "@/app/website-portfolio/portfolio.css";
import "./kit.css";

/** The slides are the default view: cover the page before it paints, until they are in (portfolio.css, pf-boot); not on ?view=page */
const BOOT = `if(!/[?&]view=page(&|$)/.test(location.search))document.documentElement.setAttribute("data-pf-boot","")`;

/**
 * noindex, follow unless the definition says otherwise (types.ts `indexable`): a portfolio repeats work whose own
 * pages are the indexed ones, as /videos does. Its share card is its cover slide (public/portfolios/og/<slug>.jpg,
 * 1200 x 630 JPEG: LinkedIn and WhatsApp show no WebP; made by scripts/agent-tools/portfolio-og.mjs).
 */
export function portfolioMetadata(slug: string): Metadata {
  const def = getPortfolio(slug);
  if (!def) return {};
  const metadata = buildMetadata({ title: def.title, description: def.description, path: `/${def.slug}`, noindex: !def.indexable });
  const card = { url: `${SITE_URL}/portfolios/og/${def.slug}.jpg`, width: 1200, height: 630, alt: def.cardAlt, type: "image/jpeg" };
  metadata.openGraph = { ...metadata.openGraph, images: [card] };
  metadata.twitter = { ...metadata.twitter, images: [card] };
  return metadata;
}

export function PortfolioPage({ slug }: { slug: string }) {
  const def = getPortfolio(slug);
  if (!def) notFound();
  const d = portfolioData(def);
  const url = `${SITE_URL}${d.path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    name: def.title,
    description: def.description,
    url,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: d.projects.length,
      itemListElement: d.projects.map((p, i) => {
        const more = p.links?.find((l) => !l.external)?.href;
        return {
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "CreativeWork", name: `${p.name}: ${p.kind}`, description: p.line, ...(more ? { url: `${SITE_URL}${more}` } : {}) },
        };
      }),
    },
  };

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      {/* the list of work as structured data only on a portfolio that is indexed: the work's own pages state it */}
      {def.indexable && <JsonLd data={jsonLd} />}
      <div className="pf pk" data-portfolio={def.slug}>
        <Landing data={d} />
        <Host data={d} />
      </div>
    </>
  );
}
