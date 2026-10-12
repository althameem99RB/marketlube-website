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
 *
 * Open proposals (11 Oct 2026, the dental build manifest §5.2): seven
 * currencies (Kuwait, Oman and Bahrain from a row's `dinar` figures); a row
 * only a proposal prints (`listedOn: "proposal"`) points its Offer at that
 * proposal's #price and is never in /pricing's catalogue; the proposal's
 * own Service passes its page's #price as the Offer's `url`.
 *
 * The subscription (the founder, 13 Oct 2026): never an Offer. A build
 * taken as a subscription runs on one of Xale's own plans, whose prices
 * are xale.in's to publish, so no Offer here carries a price for each user
 * (scripts/it-services.test.mjs holds every Offer to a build's
 * PriceSpecification or a plan's UnitPriceSpecification per month).
 */
import { prices as allPrices, getPrice, type Currency, type Price, type PriceId } from "@/content/prices";
import type { Service } from "@/content/types";
import { pageUrl } from "@/lib/page-url";
import { ORG_ID, SITE_URL, WEBSITE_ID } from "@/lib/seo";

/** Where each currency's figure applies (IT plan §8.3; Kuwait, Oman and Bahrain for an open proposal's dinar figures) */
export const COUNTRY: Record<Currency, string> = {
  INR: "India",
  AED: "United Arab Emirates",
  QAR: "Qatar",
  SAR: "Saudi Arabia",
  KWD: "Kuwait",
  OMR: "Oman",
  BHD: "Bahrain",
};

/** /pricing's four currencies (the dinars print only on a proposal) */
const PRICING_CURRENCIES = ["INR", "AED", "QAR", "SAR"] as const;

/** A row's figure in one currency (seven): a build-time error where the row has none, never an Offer without a price */
function figure(p: Price, c: Currency): number {
  const n =
    c === "INR"
      ? p.from.inr
      : c === "AED"
        ? p.from.aed
        : c === "QAR"
          ? p.from.qar
          : c === "SAR"
            ? p.from.sar
            : c === "KWD"
              ? p.dinar?.kwd
              : c === "OMR"
                ? p.dinar?.omr
                : p.dinar?.bhd;
  if (n === undefined) throw new Error(`src/content/prices.ts: "${p.id}" has no ${c} figure to offer`);
  return n;
}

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
  // the dental proposal's two rows /pricing lists (plan §6.7), then the five only the proposal prints: its #price
  "dental-core": "crm-and-erp",
  "dental-care": "crm-and-erp",
  "dental-branch": "price",
  "dental-voice-flow": "price",
  "dental-arabic": "price",
  "dental-paylink": "price",
  "dental-apps": "price",
  // the pet care proposal's seven rows (Tailora, 11 Oct 2026): all print on the proposal alone, so each points at its #price
  "pets-core": "price",
  "pets-branch": "price",
  "pets-care": "price",
  "pets-voice-flow": "price",
  "pets-arabic": "price",
  "pets-paylink": "price",
  "pets-apps": "price",
  // the construction ERP proposal's ten rows (Lintora, 11 Oct 2026): all print on the proposal alone, so each points at its #price
  "construction-core": "price",
  "construction-care": "price",
  "construction-branch": "price",
  "construction-company": "price",
  "construction-site-view": "price",
  "construction-payroll-gcc": "price",
  "construction-arabic": "price",
  "construction-sales": "price",
  "construction-paylink": "price",
  "construction-apps": "price",
};

/** Where an Offer for a row points by default: /pricing's table, or the proposal's #price for a row only it prints */
function offerUrl(p: Price): string {
  const where = p.listedOn === "proposal" && p.page ? p.page : "/pricing";
  return `${pageUrl(where)}#${PRICE_SECTION[p.id]}`;
}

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

/** One Offer for one price in one currency, with an @id on `page`; `url` (optional) is where the price is printed (default: offerUrl) */
export function priceOffer(id: PriceId, c: Currency, page: string, itemOffered?: Record<string, unknown>, url?: string) {
  const p = getPrice(id);
  return {
    "@type": "Offer",
    "@id": `${page}#offer-${p.id}-${c.toLowerCase()}`,
    name: offerName(p),
    ...offerDescription(p),
    url: url ?? offerUrl(p),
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
 * /pricing's JSON-LD: the WebPage and its OfferCatalog, every price it lists
 * in rupees, dirhams, Qatari riyals and Saudi riyals (IT plan §8.4); a row
 * only an open proposal prints (`listedOn: "proposal"`) is never offered
 * here, so the markup never offers what the page doesn't print. `listed`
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
  const list = (args.prices ?? allPrices).filter((p) => p.listedOn !== "proposal");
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
      itemListElement: list.flatMap((p) => PRICING_CURRENCIES.map((c) => priceOffer(p.id, c, url, offeredService(p, args.listed)))),
    },
  };
}
