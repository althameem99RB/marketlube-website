/**
 * SEO helpers: metadata and JSON-LD (docs/SEO-PRACTICES.md §3, §5.4).
 * Every route: unique title/description, self-referencing canonical,
 * server-rendered JSON-LD (never lazy client scripts).
 *
 * Entity graph (PRACTICES §5.4): the root layout renders ONE site graph,
 * siteGraph(), with fixed @ids — /#organization, /#website, /#localbusiness
 * (the Calicut office, ProfessionalService) and a Person per author
 * (/#founder is Althameem Ali). Page builders below emit only the page's own
 * node (Service, Article, BlogPosting, CreativeWork, CollectionPage…) and
 * point at those entities by @id; no page declares them again. Where Google
 * needs a name on a reference (Article author/publisher, ProfilePage
 * mainEntity), the reference carries @id plus the same name — one entity,
 * identical facts.
 *
 * Forbidden (§5.4): ratings or reviews about ourselves, a LocalBusiness for
 * a place we are not, invented dates, an invented author persona.
 */
import type { Metadata } from "next";
import { AUTHOR_KEYS, authors, site, type Author } from "@/content/site";
import type { Film, ServicePricing } from "@/content/types";
import { HOME_URL, pageUrl } from "@/lib/page-url";
import { isXaleHref, XALE_SOFTWARE_REF } from "@/lib/xale-links";

export const SITE_URL = site.url;

/**
 * The root share card (app/opengraph-image.tsx, 1200×630). A child segment's
 * `openGraph` object REPLACES the parent's, so without this every page built
 * with buildMetadata() lost og:image (46 of 104 URLs). Pages with their own
 * picture overwrite `openGraph.images`. twitter:image follows openGraph.images
 * (Next fills it when `twitter.images` is unset, so it's deliberately left
 * out below).
 */
export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Marketlube, growth partner and digital marketing agency in Calicut for brands across India & the Gulf",
};

/**
 * Routes whose segment has its own opengraph-image.tsx (PRACTICES §3: a share
 * card per page type; renderer src/components/og/pageCard.tsx; BRIEF B3).
 * Next applies a segment's image file ONLY when the same level's metadata
 * has no `openGraph.images` key (Next 16 lib/metadata/resolve-metadata.js,
 * mergeStaticMetadata), so buildMetadata leaves the key out for these paths.
 * Keep in step with the files: app/blog/[slug], app/services/[slug],
 * app/industries/[slug], app/industries/[slug]/[segment] (the buyer pages,
 * push 23), app/digital-marketing-agency-{kerala,kochi,dubai,gcc,riyadh,
 * qatar}, app/web-design-company-calicut (the city-service page, 7 Oct
 * 2026), app/pricing (push 25), app/proposals/[slug] (the proposals, 10 Oct
 * 2026), app/website-development-company-{dubai,saudi-arabia,qatar,kuwait,
 * bahrain,oman} (27 Oct 2026) and the fourteen app/<industry>-website-design
 * pages (28 Oct 2026). A path matched here without a file would lose og:image; the SEO
 * lint fails any page without one.
 */
const SEGMENT_OG =
  /^\/(?:blog|services|industries|proposals|projects)\/[^/]+$|^\/industries\/[^/]+\/[^/]+$|^\/digital-marketing-agency-(?:kerala|kochi|dubai|gcc|riyadh|qatar)$|^\/web-design-company-calicut$|^\/website-development-company-(?:dubai|saudi-arabia|qatar|kuwait|bahrain|oman)$|^\/(?:car-rental|college|school|coaching-centre|construction|real-estate|restaurant|hotel|clinic|jewellery|law-firm|gym|travel-agency|ayurveda)-website-design$|^\/pricing$/;

export function hasSegmentOgImage(path: string) {
  return SEGMENT_OG.test(path);
}

/**
 * Canonical-bearing metadata builder — Next does NOT auto-inject canonicals.
 * `absoluteTitle` skips the " | Marketlube" template (use when the keyword
 * title would exceed 60 chars with the suffix). `noindex` for pages below
 * their proof gate (src/lib/gates.ts) and utility pages. On non-live
 * deployments the root layout already sets noindex, nofollow for every page.
 */
export function buildMetadata({
  title,
  description,
  path,
  ogTitle,
  absoluteTitle = false,
  noindex = false,
  type = "website",
}: {
  title: string;
  description: string;
  /** route path starting with "/" */
  path: string;
  ogTitle?: string;
  absoluteTitle?: boolean;
  noindex?: boolean;
  type?: "website" | "article" | "profile";
}): Metadata {
  const url = pageUrl(path);
  return {
    // Next drops a root URL's slash whenever a metadataBase applies (resolveAbsoluteUrlWithPathname), so the
    // homepage resolves without one: its canonical and og:url keep "https://marketlube.in/" (page-url.ts)
    ...(path === "/" ? { metadataBase: null } : {}),
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: ogTitle ?? title,
      description,
      url,
      siteName: site.name,
      locale: "en_IN",
      type,
      // a segment opengraph-image file wins only while this key is absent
      ...(hasSegmentOgImage(path) ? {} : { images: [DEFAULT_OG_IMAGE] }),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description,
    },
  };
}

/* ———————————————— Fixed @ids (PRACTICES §5.4) ———————————————— */

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOCALBUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const FOUNDER_ID = `${SITE_URL}/#founder`;
export const LOGO_ID = `${SITE_URL}/#logo`;

/** Marketlube's Clutch profile (EXECUTION-PLAN §4.3, Appendix B) */
export const CLUTCH_URL = "https://clutch.co/profile/marketlube";

const LANG = "en-IN";
const CONTEXT = "https://schema.org";

/**
 * A day as an ISO 8601 date-time in India's time zone ("2026-09-29" →
 * "2026-09-29T00:00:00+05:30"): Google asks for a time zone on article,
 * profile and video dates, and assumes Googlebot's own without one. A value
 * that already carries a time, or only a year, passes through. Real dates
 * only (PRACTICES §3): this adds a zone, never a date.
 */
export function isoDate(day: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(day) ? `${day}T00:00:00+05:30` : day;
}

/** Every @id the site graph declares (the SEO lint checks references against these) */
export function siteGraphIds(): string[] {
  return [ORG_ID, WEBSITE_ID, LOCALBUSINESS_ID, LOGO_ID, ...AUTHOR_KEYS.map((k) => authors[k].id)];
}

const abs = (path: string) => (/^https?:\/\//.test(path) ? path : pageUrl(path));

function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  };
}

const countries = () => site.areaServed.map((c) => ({ "@type": "Country", name: c }));

/** Reference to the organisation, with its name (for fields where Google wants one) */
const orgRef = () => ({ "@type": "Organization", "@id": ORG_ID, name: site.name, url: HOME_URL });

/* ———————————————— People ———————————————— */

export type PersonKey = (typeof AUTHOR_KEYS)[number];

function authorOf(key: PersonKey): Author {
  return authors[key];
}

/**
 * Full Person node for an author (lives in the site graph). `worksFor` is
 * Marketlube by @id, then any other company the person co-founded (Xale)
 * as its own node with its own @id; `hasOccupation` is what the person
 * page's title claims (site.ts `occupations`, consultant spec §2.9, §3.9),
 * each located in Kerala: one Occupation as an object, more as a list.
 */
export function personJsonLd(key: PersonKey) {
  const a = authorOf(key);
  const occupations = (a.occupations ?? []).map((name) => ({
    "@type": "Occupation",
    name,
    occupationLocation: { "@type": "State", name: site.address.region },
  }));
  return {
    "@type": "Person",
    "@id": a.id,
    name: a.name,
    ...(a.alternateName ? { alternateName: a.alternateName } : {}),
    jobTitle: a.jobTitle,
    description: a.description,
    url: abs(a.url),
    worksFor: a.alsoWorksFor?.length
      ? [{ "@id": ORG_ID }, ...a.alsoWorksFor.map((o) => ({ "@type": "Organization", "@id": o.id, name: o.name, url: o.url }))]
      : { "@id": ORG_ID },
    ...(occupations.length ? { hasOccupation: occupations.length === 1 ? occupations[0] : occupations } : {}),
    knowsAbout: [...a.knowsAbout],
    ...(a.image ? { image: abs(a.image) } : {}),
    ...(a.sameAs.length ? { sameAs: [...a.sameAs] } : {}),
  };
}

/** Reference to a Person with the identifying facts (author, mainEntity) */
function personRef(a: Pick<Author, "id" | "name" | "url" | "jobTitle"> & { alternateName?: string }) {
  return {
    "@type": "Person",
    "@id": a.id,
    name: a.name,
    ...(a.alternateName ? { alternateName: a.alternateName } : {}),
    url: abs(a.url),
    jobTitle: a.jobTitle,
  };
}

/**
 * ProfilePage for /people/[slug] (BRIEF A3, PRACTICES §2.6). The Person
 * itself is the site graph's node; mainEntity references it by @id with
 * its name so the ProfilePage validates on its own. `dateCreated` must be
 * a real date (the day the page shipped); `dateModified` only with a
 * described change.
 */
export function profilePageJsonLd({
  path,
  authorKey,
  dateCreated,
  dateModified,
}: {
  path: string;
  authorKey: PersonKey;
  dateCreated: string;
  dateModified?: string;
}) {
  const a = authorOf(authorKey);
  const url = abs(path);
  return {
    "@context": CONTEXT,
    "@type": "ProfilePage",
    "@id": `${url}#profile`,
    url,
    name: `${a.name}, ${a.jobTitle}`,
    inLanguage: LANG,
    isPartOf: { "@id": WEBSITE_ID },
    dateCreated: isoDate(dateCreated),
    ...(dateModified ? { dateModified: isoDate(dateModified) } : {}),
    mainEntity: personRef(a),
  };
}

/* ———————————————— The site graph (root layout only) ———————————————— */

export function siteGraph() {
  const founders = AUTHOR_KEYS.map((k) => ({ "@id": authors[k].id }));
  return {
    "@context": CONTEXT,
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: site.name,
        // Stays "Marketlube" until the founder confirms the registered name (EXECUTION-PLAN §4.1 mentions an LLP certificate)
        legalName: site.legalName,
        url: HOME_URL,
        description: site.description,
        logo: {
          "@type": "ImageObject",
          "@id": LOGO_ID,
          url: `${SITE_URL}/logo.png`,
          contentUrl: `${SITE_URL}/logo.png`,
          width: 600,
          height: 600,
          caption: site.name,
        },
        image: { "@id": LOGO_ID },
        foundingDate: String(site.founded),
        founder: founders,
        email: site.email,
        telephone: site.phone,
        address: postalAddress(),
        areaServed: countries(),
        sameAs: [site.social.instagram, site.social.linkedin, site.social.facebook, CLUTCH_URL, site.address.mapsUrl],
      },
      {
        // No SearchAction: the sitelinks search box is retired
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: HOME_URL,
        name: site.name,
        publisher: { "@id": ORG_ID },
        inLanguage: LANG,
      },
      {
        // The one real office (Calicut). Never a LocalBusiness for a place we are not (§5.4, §6.4)
        "@type": "ProfessionalService",
        "@id": LOCALBUSINESS_ID,
        name: site.name,
        url: HOME_URL,
        description: site.description,
        image: `${SITE_URL}/logo.png`,
        logo: { "@id": LOGO_ID },
        telephone: site.phone,
        email: site.email,
        parentOrganization: { "@id": ORG_ID },
        address: postalAddress(),
        geo: {
          "@type": "GeoCoordinates",
          latitude: site.address.geo.lat,
          longitude: site.address.geo.lng,
        },
        hasMap: site.address.mapsUrl,
        openingHours: site.hours,
        areaServed: countries(),
      },
      ...AUTHOR_KEYS.map((k) => personJsonLd(k)),
    ],
  };
}

/* ———————————————— Page nodes ———————————————— */

export function serviceJsonLd(args: { name: string; description: string; path: string }) {
  return {
    "@context": CONTEXT,
    "@type": "Service",
    name: args.name,
    serviceType: args.name,
    description: args.description,
    url: abs(args.path),
    provider: { "@id": ORG_ID },
    areaServed: countries(),
  };
}

/**
 * /business-consultation (consultant release, spec §4.3): the paid hour
 * with one or both co-founders, as a Service from the Organization.
 * `description` is the page capsule's first sentence. No Offer (no
 * published price), and never a rating or review.
 */
export function consultationServiceJsonLd(description: string) {
  const url = abs("/business-consultation");
  return {
    "@context": CONTEXT,
    "@type": "Service",
    "@id": `${url}#service`,
    name: "Business consultation",
    serviceType: "Business consulting",
    description,
    url,
    provider: { "@id": ORG_ID },
    areaServed: countries(),
    audience: { "@type": "BusinessAudience", audienceType: "Business owners" },
  };
}

/**
 * A service's published "from" price as Offers (release 16, the SaaS
 * explainer videos' three-video pack; founder, 4 Oct 2026): one in rupees
 * for India, one in dirhams for the UAE and the GCC (site.areaServed minus
 * India), each the founder's own fixed figure, never a conversion. Both
 * point at the visible #pricing block, whose text prints the same numbers
 * (src/lib/price.ts). No tax flag: GST and VAT are agreed in each brief
 * until the founder says otherwise. There is no rich result for Service
 * offers; this is for entity clarity and AI answers, and it must equal the
 * visible text. Never Product, AggregateRating or Review (PRACTICES §5.4).
 */
export function serviceOffersJsonLd(args: { path: string; offerName: string; pricing: ServicePricing }) {
  const page = abs(args.path);
  const offer = (currency: "INR" | "AED", price: number, regions: readonly string[]) => ({
    "@type": "Offer",
    "@id": `${page}#offer-${currency.toLowerCase()}`,
    name: args.offerName,
    url: `${page}#pricing`,
    price: String(price),
    priceCurrency: currency,
    priceSpecification: { "@type": "PriceSpecification", minPrice: price, priceCurrency: currency },
    eligibleRegion: regions.map((c) => ({ "@type": "Country", name: c })),
    seller: { "@id": ORG_ID },
  });
  return [
    offer("INR", args.pricing.from.inr, ["IN"]),
    offer("AED", args.pricing.from.aed, site.areaServed.filter((c) => c !== "IN")),
  ];
}

/** seconds → ISO 8601 duration, rounded to the second (32.6 → "PT33S", 75 → "PT1M15S") */
export function isoDuration(sec: number): string {
  const whole = Math.round(sec);
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `PT${m ? `${m}M` : ""}${s || !m ? `${s}S` : ""}`;
}

/**
 * VideoObject for a self-hosted whole film that plays in full, with sound,
 * on the page it is marked up on (PRACTICES §3: never a muted preview): the
 * Xale product films on /services/saas-explainer-videos. contentUrl is the
 * file the film viewer plays; no embedUrl (the ?film= link opens the page
 * itself, never a player). `uploadDate` is a real day: the day the files
 * first went public.
 */
export function hostedVideoJsonLd(args: {
  path: string;
  id: string;
  name: string;
  description: string;
  thumbnailUrl: string;
  contentUrl: string;
  uploadDate: string;
  seconds: number;
  width: number;
  height: number;
}) {
  return {
    "@context": CONTEXT,
    "@type": "VideoObject",
    "@id": `${abs(args.path)}#film-${args.id}`,
    name: args.name,
    description: args.description,
    thumbnailUrl: abs(args.thumbnailUrl),
    contentUrl: abs(args.contentUrl),
    uploadDate: isoDate(args.uploadDate),
    duration: isoDuration(args.seconds),
    width: args.width,
    height: args.height,
    inLanguage: "en",
    creator: { "@id": ORG_ID },
  };
}

/**
 * Article (case studies, case-study projects). Dates are REQUIRED and must
 * be real (PRACTICES §3): the caller passes the story's own published and
 * modified dates; there are no defaults. The author is Marketlube itself, a
 * real organisation (not a persona), referenced by @id.
 */
export function articleJsonLd(args: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  aboutName?: string; // client org name for case studies
  /** a full node for "about" (wins over aboutName), e.g. a client's EducationalOrganization */
  about?: Record<string, unknown>;
  mentionServices?: { name: string; path: string }[];
  image?: string;
}) {
  const url = abs(args.path);
  return {
    "@context": CONTEXT,
    "@type": "Article",
    headline: args.headline,
    description: args.description,
    url,
    mainEntityOfPage: url,
    datePublished: isoDate(args.datePublished),
    dateModified: isoDate(args.dateModified),
    author: orgRef(),
    publisher: orgRef(),
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: LANG,
    ...(args.image ? { image: args.image } : {}),
    ...(args.about
      ? { about: args.about }
      : args.aboutName
        ? { about: { "@type": "Organization", name: args.aboutName } }
        : {}),
    ...(args.mentionServices?.length
      ? {
          mentions: args.mentionServices.map((s) => ({
            "@type": "Service",
            name: s.name,
            url: abs(s.path),
          })),
        }
      : {}),
  };
}

/**
 * A product case study's software in JSON-LD (CaseStudy.software): what the study's Article is `about`, or a
 * node of the page's own. Never both.
 * - A product whose home is xale.in (Xale CRM): the entity is xale.in's own, declared there with its own
 *   description, image and publisher. This page does not define it again: the Article points at it by `about`,
 *   with the reference and nothing else (@type, @id, name, url, and the publisher by @id). No
 *   SoftwareApplication node of ours, so marketlube.in never states a second description of Xale's entity.
 * - Any other product: the full node, as published on the product's own site. No offers or ratings.
 */
export function caseStudySoftwareLd(args: {
  software?: { name: string; category: string; os: string; publisher: string };
  /** the product's own address (CaseStudy.url) */
  url?: string;
  description: string;
  image?: string;
}): { about?: Record<string, unknown>; node?: Record<string, unknown> } {
  if (!args.software) return {};
  if (isXaleHref(args.url)) return { about: { ...XALE_SOFTWARE_REF } };
  return {
    node: {
      "@context": CONTEXT,
      "@type": "SoftwareApplication",
      name: args.software.name,
      applicationCategory: args.software.category,
      operatingSystem: args.software.os,
      url: args.url,
      description: args.description,
      publisher: { "@type": "Organization", name: args.software.publisher },
      ...(args.image ? { image: args.image } : {}),
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function collectionPageJsonLd(args: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  const url = abs(args.path);
  return {
    "@context": CONTEXT,
    "@type": "CollectionPage",
    "@id": url,
    name: args.name,
    description: args.description,
    url,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: LANG,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: args.items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: abs(item.path),
      })),
    },
  };
}

/**
 * FAQPage only for informational answers (PRACTICES §3): ranges, timelines,
 * regulations, neutral comparisons — never pitch. Keeps items tagged
 * `informational: true`; `{ all: true }` for blog posts, whose FAQs are
 * informational by their nature (a post never targets a money query).
 * Returns null (JsonLd renders nothing) when fewer than 2 items remain.
 */
export function faqJsonLd(
  items: { question: string; answer: string; informational?: boolean }[],
  { all = false }: { all?: boolean } = {},
) {
  const kept = all ? items : items.filter((f) => f.informational === true);
  if (kept.length < 2) return null;
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: kept.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/**
 * CreativeWork: THE builder for every /work project page (B4). Dates: only
 * `dateCreated` as the project's year — no invented datePublished or day
 * precision (PRACTICES §3: a year is valid).
 */
export function creativeWorkJsonLd(args: {
  name: string;
  description: string;
  path: string;
  client: string;
  genre: string;
  image?: string;
  /** the confirmed year (projectYear); dateCreated is omitted without one */
  year?: number;
}) {
  const url = abs(args.path);
  return {
    "@context": CONTEXT,
    "@type": "CreativeWork",
    "@id": `${url}#project`,
    name: args.name,
    description: args.description,
    url,
    genre: args.genre,
    ...(args.year ? { dateCreated: String(args.year) } : {}),
    creator: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@type": "Organization", name: args.client },
    ...(args.image ? { image: args.image } : {}),
  };
}

/**
 * VideoObject: ONLY for a full film a visitor can watch (PRACTICES §3,
 * BRIEF B5): the video pillar's showreel and a video project's `film`.
 * Never for muted previews or texture loops. Everything comes from the
 * `film` record (YouTube ID, ISO duration, real upload date).
 */
export function videoObjectJsonLd(args: {
  name: string;
  description: string;
  film: Film;
  /** absolute or site-relative; defaults to YouTube's own frame */
  thumbnailUrl?: string;
  /** the page the film is shown on */
  path?: string;
}) {
  const id = encodeURIComponent(args.film.youtubeId);
  return {
    "@context": CONTEXT,
    "@type": "VideoObject",
    ...(args.path ? { "@id": `${abs(args.path)}#film` } : {}),
    name: args.name,
    description: args.description,
    thumbnailUrl: args.thumbnailUrl ? abs(args.thumbnailUrl) : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    uploadDate: isoDate(args.film.uploadDate),
    duration: args.film.duration,
    embedUrl: `https://www.youtube.com/embed/${id}`,
    contentUrl: `https://www.youtube.com/watch?v=${id}`,
    publisher: { "@id": ORG_ID },
    creator: { "@id": ORG_ID },
    inLanguage: LANG,
  };
}

/**
 * BlogPosting. `author` is a real person from the authors registry
 * (content/site.ts; PRACTICES §4, BRIEF A2), emitted as a Person with the
 * registry's @id (the layout's site graph declares the full node). An entry
 * whose @id is the organisation falls back to Marketlube itself, never an
 * invented persona. `image`: the post's cover photos when it has any (Google
 * prefers a picture to an image of text), else its share card;
 * `primaryImage` (the first photo) becomes the page's primaryImageOfPage,
 * on the WebPage the post is the main entity of. Dates carry India's zone.
 */
export function blogPostingJsonLd(args: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  author: Pick<Author, "id" | "name" | "url" | "jobTitle"> & { alternateName?: string };
  image?: string | string[];
  primaryImage?: string;
  /** The entity the post is about (a post whose subject is Xale points at Xale's own node on xale.in) */
  about?: readonly object[];
  /** Entities the post names and links (a post that links xale.in mentions Xale's node) */
  mentions?: readonly object[];
}) {
  const url = abs(args.path);
  return {
    "@context": CONTEXT,
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: args.headline,
    description: args.description,
    url,
    mainEntityOfPage: args.primaryImage
      ? { "@type": "WebPage", "@id": url, url, primaryImageOfPage: { "@type": "ImageObject", url: args.primaryImage } }
      : url,
    datePublished: isoDate(args.datePublished),
    dateModified: isoDate(args.dateModified),
    author: args.author.id !== ORG_ID ? personRef(args.author) : orgRef(),
    publisher: orgRef(),
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: LANG,
    ...(args.image?.length ? { image: args.image } : {}),
    ...(args.about?.length ? { about: args.about } : {}),
    ...(args.mentions?.length ? { mentions: args.mentions } : {}),
  };
}
