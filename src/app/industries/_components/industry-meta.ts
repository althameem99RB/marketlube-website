/**
 * Industry view-model helpers (server-only by convention — they read the
 * content arrays). Keeps the hub + detail pages free of filtering logic,
 * and builds the industry-specific JSON-LD locally so lib/seo.ts stays
 * generic (Service + BusinessAudience, seo-architecture.md §5.3).
 */
import type { Industry, IndustrySlug, Project, ServiceSlug } from "@/content/types";
import { industries } from "@/content/industries";
import { projectsByIndustry } from "@/content/projects";
import { getService } from "@/content/services";
import { locations } from "@/content/locations";
import { site } from "@/content/site";
import { ORG_ID, SITE_URL } from "@/lib/seo";
import { locationIndexable } from "@/lib/gates";
import { projectHref, serviceName } from "@/app/work/_components/project-meta";

/* ———————————————— Projects ———————————————— */

/** Real work first, then placeholder concepts (stable within each group) */
export function industryProjects(slug: IndustrySlug): Project[] {
  return [...projectsByIndustry(slug)].sort((a, b) => Number(b.real) - Number(a.real));
}

/** Count shown on cards — real Marketlube work only (honesty rules) */
export function realProjectCount(slug: IndustrySlug): number {
  return projectsByIndustry(slug).filter((p) => p.real).length;
}

/* ———————————————— Indexing gate (SEO-BUILD-BRIEF A8) ———————————————— */

/**
 * The one proof gate (@/lib/gates): ≥2 real projects or one published case
 * or brand study; concepts never count. Re-exported under the old name so
 * the page, the sitemaps and llms.txt keep reading the same function.
 */
export { industryIndexable as isIndexable } from "@/lib/gates";

/* ———————————————— Linking ———————————————— */

/** Two neighbouring verticals per page (internal-linking matrix §6) */
const NEIGHBOURS: Record<IndustrySlug, IndustrySlug[]> = {
  "real-estate": ["construction-interiors", "hotels-tourism"],
  healthcare: ["beauty-wellness", "education"],
  education: ["healthcare", "real-estate"],
  "restaurants-cafes": ["hotels-tourism", "fmcg-food-brands"],
  "hotels-tourism": ["restaurants-cafes", "real-estate"],
  "retail-ecommerce": ["fashion-textiles", "fmcg-food-brands"],
  jewellery: ["fashion-textiles", "retail-ecommerce"],
  "construction-interiors": ["real-estate", "hotels-tourism"],
  automotive: ["real-estate", "retail-ecommerce"],
  "fashion-textiles": ["jewellery", "retail-ecommerce"],
  "fmcg-food-brands": ["retail-ecommerce", "restaurants-cafes"],
  "beauty-wellness": ["healthcare", "fashion-textiles"],
};

/** Neighbours that actually have content (other pages may still be stubs) */
export function neighbourIndustries(slug: IndustrySlug): Industry[] {
  return (NEIGHBOURS[slug] ?? [])
    .map((s) => industries.find((i) => i.slug === s))
    .filter((i): i is Industry => Boolean(i));
}

/**
 * Market landing pages this playbook runs in (Kerala + Gulf pages). A page held out of Google is `held`: the
 * list states the markets we serve, so it shows the name as plain text, unlinked, until the page passes its
 * gate (SpiderWorks plan 24b-2, D53k)
 */
export function marketLinks(): { name: string; path: string; held: boolean }[] {
  return locations.map((l) => ({ name: l.city, path: `/${l.slug}`, held: !locationIndexable(l) }));
}

/** Slim service chip data — name + icon from services.ts, safe fallbacks */
export function serviceChip(slug: ServiceSlug) {
  const s = getService(slug);
  return { slug, name: serviceName(slug), icon: s?.icon ?? "Sparkles", live: Boolean(s) };
}

/* ———————————————— Copy helpers ———————————————— */

/** "Real Estate" → "real estate"; keeps acronyms (D2C, FMCG) intact */
export function lowerName(name: string): string {
  return name
    .split(" ")
    .map((w) => (/^[A-Z][a-zà-ÿ]+$/.test(w) ? w.toLowerCase() : w))
    .join(" ");
}

/**
 * The industry as a modifier before "brands": plural names read wrong there
 * ("restaurants & cafés brands"), so those take their singular, spelled-out
 * form. Everything else is its lower-case name ("real estate brands").
 */
const BRAND_MODIFIER: Record<string, string> = {
  "Restaurants & Cafés": "restaurant and café",
  "Hotels & Tourism": "hotel and tourism",
  "Fashion & Textiles": "fashion and textile",
  "Construction & Interiors": "construction and interiors",
};
export function brandsLabel(name: string): string {
  return `${BRAND_MODIFIER[name] ?? lowerName(name)} brands`;
}

/** "Real Estate" → "Real estate" (serviceType, eyebrows) */
export function sentenceName(name: string): string {
  const lower = lowerName(name);
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

const NUMBER_WORDS = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six",
  "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
];
export function numberWord(n: number): string {
  return NUMBER_WORDS[n] ?? String(n);
}

/**
 * Tagline → HeroTitle lines: "More site visits. Fewer tyre-kickers." →
 * one line per sentence, plain white type. No *accent* words — the v3
 * direction drops gradient text; the kicker line under the title is the
 * only tonal change in the H1.
 */
export function heroLines(tagline: string): string[] {
  const sentences = tagline.trim().split(/(?<=[.!?])\s+/).filter(Boolean);
  return sentences.length ? sentences.map((s) => s.replace(/\*/g, "")) : [tagline];
}

/**
 * Pick the hero display size so the longest single word never overflows a
 * 390px viewport (words are unbreakable inline-blocks). Rough Poppins
 * SemiBold advance widths in em — deliberately generous.
 */
export function heroSize(tagline: string): "xl" | "l" {
  const em = (word: string) =>
    [...word].reduce((sum, ch) => {
      if (/[iljtfr.,:;'!\-\s|]/.test(ch)) return sum + 0.3;
      if (/[mwMW]/.test(ch)) return sum + 0.9;
      if (/[A-Z]/.test(ch)) return sum + 0.7;
      return sum + 0.6;
    }, 0);
  const longest = Math.max(0, ...tagline.split(/\s+/).map(em));
  return longest > 6.6 || tagline.length > 46 ? "l" : "xl";
}

/* ———————————————— JSON-LD ———————————————— */

/**
 * Service schema for an industry page: serviceType "<Industry> marketing",
 * a BusinessAudience, and an OfferCatalog of the mapped solutions.
 */
export function industryServiceJsonLd(industry: Industry) {
  const path = `/industries/${industry.slug}`;
  const offers = industry.solutions.map((s) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: s.title,
      description: s.body,
      ...(getService(s.service) ? { url: `${SITE_URL}/services/${s.service}` } : {}),
    },
  }));
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name: industry.title,
    serviceType: `${sentenceName(industry.name)} marketing`,
    description: industry.summary,
    url: `${SITE_URL}${path}`,
    provider: { "@id": ORG_ID },
    areaServed: site.areaServed.map((c) => ({ "@type": "Country", name: c })),
    audience: {
      "@type": "BusinessAudience",
      name: `${industry.name} businesses`,
      audienceType: industry.name,
    },
    ...(offers.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${sentenceName(industry.name)} marketing services`,
            itemListElement: offers,
          },
        }
      : {}),
  };
}

/** ItemList of the real projects shown on the page (concepts are noindex) */
export function industryProjectsJsonLd(industry: Industry, list: Project[]) {
  const real = list.filter((p) => p.real);
  if (!real.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${industry.name} projects by ${site.name}`,
    itemListElement: real.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.title,
      url: `${SITE_URL}${projectHref(p)}`,
    })),
  };
}
