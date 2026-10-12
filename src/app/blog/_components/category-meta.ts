/**
 * Per-category SEO + display copy for /blog/category/[slug]
 * (seo-architecture §3.1): keyword kicker for the H1, a unique meta
 * description, the pillar pages each category links up to, and a short
 * fallback intro used until `categoryIntros` (company.ts) is filled.
 */
import type { BlogCategory, ServiceSlug } from "@/content/types";
import { categoryIntros } from "@/content/company";
import { getService } from "@/content/services";
import { locations } from "@/content/locations";
import { locationIndexable, serviceIndexable } from "@/lib/gates";

interface CategoryMeta {
  /** Keyword line rendered inside the H1 under the big category name */
  kicker: string;
  /** 140–160 chars, unique */
  description: string;
  /** Used only while categoryIntros[slug] is empty */
  fallback: string;
  /** Pillar service pages this category links up to */
  services: ServiceSlug[];
}

export const categoryMeta: Record<BlogCategory, CategoryMeta> = {
  "performance-marketing": {
    kicker: "Meta, Google & WhatsApp ads that pay for themselves",
    description:
      "Guides to Meta, Google and click-to-WhatsApp ads for Kerala, India and GCC brands: budgets, cost per lead, tracking and what actually drives revenue.",
    fallback:
      "Budgets, bidding, creative testing and tracking for Meta, Google and click-to-WhatsApp ads, written for brands buying media in rupees, dirhams and riyals.",
    services: ["performance-marketing"],
  },
  "social-and-video": {
    kicker: "Reels, content and video that sell in Kerala & the Gulf",
    description:
      "Social media and video guides for India and Gulf brands: reels formats, content calendars, creators and short-form video that turns views into sales.",
    fallback:
      "Formats, hooks, content calendars and production notes for social media and short-form video that earns attention in Kerala and across the GCC.",
    services: ["social-media-marketing", "video-production", "saas-explainer-videos"],
  },
  "seo-and-ai-search": {
    kicker: "Rank on Google, the map pack and AI answers",
    description:
      "SEO and AI search guides for Kerala and Gulf businesses: local SEO, Google Business Profile, technical fixes and getting cited by ChatGPT and Google AI.",
    fallback:
      "How businesses in Kerala and the Gulf get found and cited: local SEO, Google Business Profile, technical fixes and generative engine optimisation.",
    services: ["seo"],
  },
  "branding-and-design": {
    kicker: "Identity, packaging and product design that earns trust",
    description:
      "Branding and design guides for Indian and GCC brands: identity costs, rebrand vs refresh, packaging for Gulf shelves and UI/UX that converts visitors.",
    fallback:
      "What branding costs, when to rebrand, packaging that stands out on Gulf shelves and interface design that turns visitors into customers.",
    services: ["branding", "packaging-design", "ui-ux-design"],
  },
  "websites-and-ecommerce": {
    kicker: "Websites and online stores built to convert",
    description:
      "Website and e-commerce guides for Kerala, India and Gulf brands: build costs, Shopify vs WooCommerce, speed, payments and redesigns that keep rankings.",
    fallback:
      "Practical notes on websites and online stores for brands selling across India and the GCC, from build costs and platforms to payments, speed and redesigns.",
    services: ["web-development", "ecommerce-development"],
  },
  // Xale platform release (12 Oct 2026, docs/research/xale-platform-2026-10-12/narrative.md 3.12 and plan.md 4.5): the
  // blurb no longer sets a custom CRM against a packaged one. It is the deck's sentence, with "for your team" added
  // so it stays inside the lint's 140 to 160 characters (147); the fallback is the plan's
  "crm-and-automation": {
    kicker: "CRMs, WhatsApp and automation that stop leads leaking",
    description:
      "CRM and automation guides for sales teams in India and the Gulf: WhatsApp CRM, lead routing, follow-up rules and how to choose a CRM for your team.",
    fallback:
      "How sales teams in Kerala and the Gulf stop losing enquiries after the ad click, with WhatsApp CRMs, lead routing, follow-up rules and systems built on Xale.",
    services: ["crm-development", "ai-automation"],
  },
  // push 25 (IT plan §17.4.14): the description measured at 151. Xale platform release (12 Oct 2026; plan.md 2.2
  // rule 1): its last clause no longer sets a custom system against a packaged one ("when a custom system pays for
  // itself"); it is neutral, and still 151 characters
  "software-erp-and-apps": {
    kicker: "Custom software, ERPs and apps, priced and compared",
    description:
      "Software, ERP and app guides for India and Gulf businesses: build costs, Odoo and Zoho compared, e-invoicing, and how to choose a system for your team.",
    fallback:
      "What custom software, ERPs and apps cost, how they compare with Odoo and Zoho, and the rules a system has to follow, for businesses in India and the Gulf.",
    services: ["custom-software-development", "erp-development", "app-development"],
  },
  playbooks: {
    kicker: "Marketing playbooks by industry, season and market",
    description:
      "Industry and market playbooks for Kerala and GCC brands: real estate, clinics, education, restaurants, jewellery, Ramadan campaigns and UAE launches.",
    fallback:
      "Season-by-season and market-by-market plans for the industries we work with most, from Kerala builders and clinics to brands launching in the UAE.",
    services: [],
  },
};

/** Intro paragraphs — the 150–250 word SEO intro when written, else the fallback line */
export function categoryIntro(slug: BlogCategory): string[] {
  const intro = categoryIntros[slug]?.trim();
  return (intro || categoryMeta[slug].fallback).split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

/**
 * Pillar links for a category: its services, or industries + markets for playbooks. Only pages that pass their
 * gate (SpiderWorks plan 24b-2, D53k): the playbooks' three markets are Kerala, Dubai and GCC while Kochi is held
 */
export function categoryPillars(slug: BlogCategory): { name: string; href: string }[] {
  const services = categoryMeta[slug].services
    .map((s) => getService(s))
    .filter((s): s is NonNullable<typeof s> => s !== undefined && serviceIndexable(s))
    .map((s) => ({ name: s.name, href: `/services/${s.slug}` }));
  if (slug !== "playbooks") return services;
  return [
    { name: "Industries we serve", href: "/industries" },
    ...locations.filter(locationIndexable).slice(0, 3).map((l) => ({ name: `Marketing in ${l.city}`, href: `/${l.slug}` })),
  ];
}
