/**
 * The IT price list as JSON-LD (push 25, IT plan §8.3 and §8.4), built from
 * src/content/prices.ts, so every Offer says exactly what the page prints.
 * Kept out of src/lib/seo.ts (push 23's file, IT plan §10.3); the SaaS
 * pack's Offers stay with serviceOffersJsonLd there.
 *
 * - On a service page with `priceIds`: one Offer per price in rupees for
 *   India and one in dirhams for the UAE, inside the page's Service node
 *   (serviceOffers). Qatar and Saudi Arabia are offered on /pricing only.
 * - On /pricing: a WebPage whose main entity is an OfferCatalog of every
 *   price in all four currencies, each Offer naming the Service it belongs
 *   to (pricingJsonLd).
 * Each Offer carries its "from" price as a PriceSpecification `minPrice`
 * (a monthly plan as a UnitPriceSpecification per month) and no `price`,
 * which would read as the exact figure. Never Product, AggregateRating or
 * Review (SEO-PRACTICES §5.4). Pure: imports content and constants only.
 */
import { prices as allPrices, getPrice, type Currency, type Price, type PriceId } from "@/content/prices";
import type { Service } from "@/content/types";
import { pageUrl } from "@/lib/page-url";
import { ORG_ID, SITE_URL, WEBSITE_ID } from "@/lib/seo";

/** Where each currency's figure applies (IT plan §8.3) */
const COUNTRY: Record<Currency, string> = {
  INR: "India",
  AED: "United Arab Emirates",
  QAR: "Qatar",
  SAR: "Saudi Arabia",
};

const figure = (p: Price, c: Currency) => (c === "INR" ? p.from.inr : c === "AED" ? p.from.aed : c === "QAR" ? p.from.qar : p.from.sar);

/** The /pricing section each price is listed in (its table's id): the Offers' `url` points there */
export const PRICE_SECTION: Record<PriceId, string> = {
  "web-site": "websites",
  "web-nextjs": "websites",
  "store-shopify": "stores-and-apps",
  "store-custom": "stores-and-apps",
  "sw-portal": "stores-and-apps",
  "sw-tool": "stores-and-apps",
  app: "stores-and-apps",
  "crm-focused": "crm-and-erp",
  "crm-whatsapp": "crm-and-erp",
  "erp-first": "crm-and-erp",
  "erp-module": "crm-and-erp",
  "erp-suite": "crm-and-erp",
  "docs-auto": "crm-and-erp",
  "ai-workflow": "ai-automation",
  "ai-step": "ai-automation",
  "ai-whatsapp": "ai-automation",
  "ai-assistant": "ai-automation",
  "ai-voice": "ai-automation",
  "care-web": "care-and-support",
  "care-sw": "care-and-support",
  "it-support": "care-and-support",
};

/**
 * An Offer's name is the price's name, once ("Business website", "ERP: each further module"), and its description
 * the line /pricing prints under that name, which never repeats it ("Custom design, up to 8 pages"; none where the
 * name says it all). Push 25 final pass: "name: scope" read "ERP: each further module: each further module".
 */
export const offerName = (p: Price) => p.name;
const offerDescription = (p: Price) => (p.detail ? { description: p.detail } : {});

function priceSpecification(p: Price, c: Currency) {
  const base = { minPrice: figure(p, c), priceCurrency: c, valueAddedTaxIncluded: false };
  return p.unit === "month"
    ? { "@type": "UnitPriceSpecification", ...base, unitCode: "MON", unitText: "month" }
    : { "@type": "PriceSpecification", ...base };
}

/** One Offer for one price in one currency, with an @id on `page` */
export function priceOffer(id: PriceId, c: Currency, page: string, itemOffered?: Record<string, unknown>) {
  const p = getPrice(id);
  return {
    "@type": "Offer",
    "@id": `${page}#offer-${p.id}-${c.toLowerCase()}`,
    name: offerName(p),
    ...offerDescription(p),
    url: `${pageUrl("/pricing")}#${PRICE_SECTION[p.id]}`,
    priceCurrency: c,
    priceSpecification: priceSpecification(p, c),
    areaServed: { "@type": "Country", name: COUNTRY[c] },
    seller: { "@id": ORG_ID },
    ...(itemOffered ? { itemOffered } : {}),
  };
}

/**
 * A service page's Offers (its Service node's `offers`): each of its
 * `priceIds` in INR for India and AED for the UAE, the figures its cost FAQ
 * prints. Empty for a service with no prices.
 */
export function serviceOffers(service: Pick<Service, "slug" | "priceIds">) {
  const page = pageUrl(`/services/${service.slug}`);
  return (service.priceIds ?? []).flatMap((id) => (["INR", "AED"] as const).map((c) => priceOffer(id, c, page)));
}

/** The Service an Offer on /pricing is for: by @id with its name and URL while its page is listed, else by name only */
function offeredService(p: Price, listed: (slug: Service["slug"]) => { name: string } | undefined) {
  const s = listed(p.service);
  return s
    ? { "@type": "Service", "@id": `${SITE_URL}/services/${p.service}#service`, name: s.name, url: pageUrl(`/services/${p.service}`) }
    : { "@type": "Service", name: p.name };
}

/**
 * /pricing's JSON-LD: the WebPage and its OfferCatalog, every price in
 * rupees, dirhams, Qatari riyals and Saudi riyals (IT plan §8.4). `listed`
 * returns a service only when its page is indexable, so an Offer never
 * points at a page held out of search.
 */
export function pricingJsonLd(args: {
  name: string;
  description: string;
  listed: (slug: Service["slug"]) => { name: string } | undefined;
  prices?: readonly Price[];
}) {
  const url = pageUrl("/pricing");
  const list = args.prices ?? allPrices;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: args.name,
    description: args.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: {
      "@type": "OfferCatalog",
      "@id": `${url}#prices`,
      name: "Marketlube's starting prices",
      itemListElement: list.flatMap((p) =>
        (["INR", "AED", "QAR", "SAR"] as const).map((c) => priceOffer(p.id, c, url, offeredService(p, args.listed))),
      ),
    },
  };
}
