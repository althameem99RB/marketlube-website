/**
 * Proposal pages' SEO, built ONCE for every place that states it: the page's
 * metadata and JSON-LD (src/app/proposals/[slug]/page.tsx), the sitemap
 * registry's lastmod (src/lib/indexable.ts) and the video sitemap
 * (src/lib/video-objects.ts), so a date, a price or the tour's details are
 * the same values everywhere (docs/research/proposals-2026-10-10/plan.md §3).
 *
 * JSON-LD (plan §3, SEO-PRACTICES §5.4): a Service from the Organization
 * with one Offer, the proposal's total in its own currency (INR 2,50,000 →
 * price "250000", priceCurrency "INR"), valid until the proposal's date; a
 * VideoObject for the product tour, a whole film the page plays in full
 * with its sound and captions (FilmPlayer; name: the film's own name,
 * contentUrl: the full-size file, thumbnailUrl: its poster, duration,
 * uploadDate: the day the proposal went public, never invented). The BreadcrumbList
 * comes from the page's crumbs. No FAQPage: the answers are about our own
 * price and offer (PRACTICES §3: never pitch markup). Never Product,
 * AggregateRating or Review.
 *
 * Open proposals (11 Oct 2026, the dental build manifest §6.B item 4; plan
 * §5.7): a Service named "<product>: <keywords[0]> (custom build)", serviceType
 * "Custom software development", with one Offer per currency of its core
 * price row (seven for Odanta), each a PriceSpecification `minPrice` (a
 * "from" price, never `price`), its country, priceValidUntil the price
 * review day and the page's #price as its url; areaServed the countries of
 * its country table. Its VideoObject comes from the film (src/content/films.ts,
 * found by `tour.filmId`, proposalFilm) and is undefined until that film
 * exists, so the page, its JSON-LD and the video sitemap gain the tour by
 * themselves the day the film lands; its uploadDate is the film's own first
 * day (`published`) when the film went up after the page, else the page's
 * date. Never Product, SoftwareApplication,
 * AggregateRating, Review or FAQPage.
 *
 * Pure functions over the content (no "server-only"), so the tests load
 * them under node --experimental-strip-types.
 */
import type { Metadata } from "next";
import * as films from "@/content/films";
import type { Film } from "@/content/films";
import type { OpenProposal, Proposal } from "@/content/proposals/types";
import { proposalListName, proposalPath, proposalPhrase } from "@/content/proposals";
import { REVIEW_ON } from "@/content/prices";
import { COUNTRY, priceOffer } from "@/lib/offers";
import { marketsFor } from "@/lib/price";
import { pageUrl } from "@/lib/page-url";
import { buildMetadata, isoDate, isoDuration, ORG_ID } from "@/lib/seo";
import type { VideoObjectNode } from "@/lib/video-objects";

const CONTEXT = "https://schema.org";
const SUFFIX = " | Marketlube";
const TITLE_MAX = 60;

/* ———————————————— reading the content's plain-English values ———————————————— */

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

function month(name: string): number {
  const n = name.toLowerCase().replace(/\.$/, "");
  return n.length >= 3 ? MONTHS.findIndex((m) => m.startsWith(n)) + 1 : 0;
}

function ymd(y: string, m: number, d: string): string | undefined {
  const day = Number(d);
  if (m < 1 || m > 12 || day < 1 || day > 31) return undefined;
  return `${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/** A day as people write it ("10 October 2026", "October 10, 2026", "10 Oct 2026") or ISO, as "2026-10-10" */
export function isoDay(text: string): string | undefined {
  const t = text.trim();
  let m = /^(\d{4})-(\d{2})-(\d{2})\b/.exec(t);
  if (m) return ymd(m[1], Number(m[2]), m[3]);
  m = /^(\d{1,2})\s+([A-Za-z]+\.?),?\s+(\d{4})$/.exec(t);
  if (m) return ymd(m[3], month(m[2]), m[1]);
  m = /^([A-Za-z]+\.?)\s+(\d{1,2}),?\s+(\d{4})$/.exec(t);
  if (m) return ymd(m[3], month(m[1]), m[2]);
  return undefined;
}

/** The tour's length in seconds, from ISO 8601 ("PT48S", "PT1M5S"), "0:48", or words ("48 seconds", "1 minute 5 seconds") */
export function durationSeconds(text: string): number | undefined {
  const t = text.trim();
  let m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?$/i.exec(t);
  if (m && t.length > 2) return Math.round(Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0)) || undefined;
  m = /^(\d+):([0-5]\d)$/.exec(t);
  if (m) return Number(m[1]) * 60 + Number(m[2]) || undefined;
  const min = /(\d+)\s*(?:minutes?|mins?)\b/i.exec(t);
  const sec = /(\d+)\s*(?:seconds?|secs?)\b/i.exec(t);
  if (min || sec) return Number(min?.[1] ?? 0) * 60 + Number(sec?.[1] ?? 0) || undefined;
  return undefined;
}

/** 48 → "48 seconds", 65 → "1 minute 5 seconds", 120 → "2 minutes" */
export function durationWords(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  const part = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;
  return [m ? part(m, "minute") : "", s || !m ? part(s, "second") : ""].filter(Boolean).join(" ");
}

/** The first amount in a price line ("INR 2,50,000" → 250000, "₹1.2 lakh" → 120000) */
export function parseAmount(text: string): number | undefined {
  const m = /\d[\d,]*(?:\.\d+)?/.exec(text);
  if (!m) return undefined;
  const n = Number(m[0].replace(/,/g, ""));
  const tail = text.slice(m.index + m[0].length);
  const mult = /^\s*lakhs?\b/i.test(tail) ? 1e5 : /^\s*(?:crores?|cr)\b/i.test(tail) ? 1e7 : 1;
  return Number.isFinite(n) && n > 0 ? Math.round(n * mult) : undefined;
}

/** The currency a price line is written in (rupees unless it names another) */
export function currencyOf(text: string): string {
  const m = /\b(KWD|AED|QAR|SAR|OMR|BHD|USD)\b/.exec(text);
  return m ? m[1] : "INR";
}

/* ———————————————— metadata ———————————————— */

/** The page's metadata: its own title (absolute when " | Marketlube" would pass 60), canonical, share card, keywords */
export function proposalMetadata(p: Proposal): Metadata {
  return {
    ...buildMetadata({
      title: p.title,
      description: p.metaDescription,
      path: proposalPath(p.slug),
      absoluteTitle: p.title.length + SUFFIX.length > TITLE_MAX,
    }),
    keywords: p.keywords,
  };
}

/* ———————————————— the open proposal's film ———————————————— */

/** A Film object among films.ts's exports (the module also exports photos and types) */
const isFilm = (v: unknown): v is Film =>
  typeof v === "object" && v !== null && typeof (v as Film).id === "string" && typeof (v as Film).seconds === "number" && typeof (v as Film).wide === "object";

/**
 * An open proposal's tour film: the Film exported by src/content/films.ts whose id is the content's
 * `tour.filmId` (lane M adds odantaTour; nothing else changes). Undefined until it exists, and for a client
 * proposal (its film is wired in kits.tsx and its files named in its own `tour`).
 */
export function proposalFilm(p: Proposal): Film | undefined {
  if (p.kind !== "open") return undefined;
  return Object.values(films).find((v): v is Film => isFilm(v) && v.id === p.tour.filmId);
}

/* ———————————————— JSON-LD ———————————————— */

const abs = (path: string) => (/^https?:\/\//.test(path) ? path : pageUrl(path));

/**
 * An open proposal's tour as a VideoObject, from its film (undefined until the film exists, or without a readable
 * date). uploadDate: the day the film first went public, which is the film's `published` when it went up after
 * the page (Odanta's page went live on 11 Oct 2026 without its film), else the page's own date
 */
function openVideoObject(p: OpenProposal): VideoObjectNode | undefined {
  const film = proposalFilm(p);
  const day = (film?.published ? isoDay(film.published) : undefined) ?? isoDay(p.date);
  if (!film || !day) return undefined;
  return {
    "@context": CONTEXT,
    "@type": "VideoObject",
    "@id": `${pageUrl(proposalPath(p.slug))}#tour`,
    name: p.tour.name,
    description: p.tour.description,
    transcript: p.tour.transcript,
    thumbnailUrl: abs(film.wide.poster),
    contentUrl: abs(film.wide.src),
    uploadDate: isoDate(day),
    duration: isoDuration(film.seconds),
    inLanguage: "en",
    creator: { "@id": ORG_ID },
  };
}

/** The tour as a VideoObject (the page's JSON-LD and its video sitemap entry); undefined without a readable date (or, open, without its film) */
export function proposalVideoObject(p: Proposal): VideoObjectNode | undefined {
  if (p.kind === "open") return openVideoObject(p);
  const day = isoDay(p.date);
  if (!day || !p.tour?.src || !p.tour.poster) return undefined;
  const sec = durationSeconds(p.tour.duration);
  return {
    "@context": CONTEXT,
    "@type": "VideoObject",
    "@id": `${pageUrl(proposalPath(p.slug))}#tour`,
    // a name for video search: the product and the proposal's main phrase (its first keyword), not the section
    // heading, which says nothing on its own; an explicit tour.name only when there is no keyword
    name: p.keywords[0] ? `${p.productName} tour: ${p.keywords[0]}` : (p.tour.name ?? `${p.productName} tour`),
    description: p.tour.caption,
    thumbnailUrl: abs(p.tour.poster),
    contentUrl: abs(p.tour.src),
    uploadDate: isoDate(day),
    ...(sec ? { duration: isoDuration(sec) } : {}),
    inLanguage: "en",
    creator: { "@id": ORG_ID },
  };
}

/**
 * An open proposal as a Service from Marketlube: one Offer per currency of its core price row, each a "from"
 * price (minPrice, never price) for its country, valid until the price review, pointing at the page's #price
 */
function openServiceJsonLd(p: OpenProposal) {
  const url = pageUrl(proposalPath(p.slug));
  const tour = openVideoObject(p);
  const until = isoDay(p.validUntil) ?? REVIEW_ON;
  return {
    "@context": CONTEXT,
    "@type": "Service",
    "@id": `${url}#service`,
    name: `${p.productName}: ${p.keywords[0]} (custom build)`,
    serviceType: "Custom software development",
    description: p.metaDescription,
    url,
    provider: { "@id": ORG_ID },
    audience: { "@type": "BusinessAudience", audienceType: p.preparedFor },
    areaServed: p.markets.rows.map((r) => COUNTRY[r.currency]),
    ...(tour ? { subjectOf: { "@id": tour["@id"] } } : {}),
    offers: marketsFor(p.prices.core).map((c) => ({
      ...priceOffer(p.prices.core, c, url, undefined, `${url}#price`),
      priceValidUntil: until,
    })),
  };
}

/** The proposal as a Service from Marketlube, with its total as one Offer (the visible #price block prints the same figure); an open proposal's offers its "from" prices */
export function proposalServiceJsonLd(p: Proposal) {
  if (p.kind === "open") return openServiceJsonLd(p);
  const url = pageUrl(proposalPath(p.slug));
  const price = parseAmount(p.price.total);
  const until = isoDay(p.validUntil);
  const tour = proposalVideoObject(p);
  return {
    "@context": CONTEXT,
    "@type": "Service",
    "@id": `${url}#service`,
    // the product's name once: an H1 that already carries it is the name (SafarDesk's since SEO release 1), and the
    // service's type is that line without the name
    name: proposalListName(p),
    serviceType: proposalPhrase(p),
    description: p.metaDescription,
    url,
    provider: { "@id": ORG_ID },
    audience: { "@type": "BusinessAudience", audienceType: p.preparedFor },
    ...(tour ? { subjectOf: { "@id": tour["@id"] } } : {}),
    ...(price
      ? {
          offers: {
            "@type": "Offer",
            "@id": `${url}#offer`,
            name: `${p.productName}, the whole project`,
            description: p.price.includes,
            url: `${url}#price`,
            price: String(price),
            priceCurrency: currencyOf(p.price.total),
            ...(until ? { priceValidUntil: until } : {}),
            seller: { "@id": ORG_ID },
          },
        }
      : {}),
  };
}
