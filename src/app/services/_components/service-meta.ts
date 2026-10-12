/**
 * Services-page lookups that don't belong in content: service → portfolio
 * filter, curated cross-links (seo-architecture.md §6), case studies, pillar
 * copy for /services and the three engagement models. Every lookup has a
 * fallback, so a service added to services.ts renders without edits here.
 */
import type { ProjectCategory, Project, Service } from "@/content/types";
import type { PillarKey } from "@/content/site";
import { projects, projectsByService } from "@/content/projects";
import { services } from "@/content/services";
import type { CaseStudy, CaseStudySlug } from "@/content/case-studies";
import { linkableCaseStudies } from "@/components/case-studies/linkable";
import { cityPages } from "@/content/city-pages";
import { cityPageIndexable } from "@/lib/gates";
import { lookFor } from "./looks";

type Slug = Service["slug"];

/** /work?type=… filter that best matches each service */
const CATEGORY: Partial<Record<Slug, ProjectCategory>> = {
  "performance-marketing": "performance",
  "social-media-marketing": "social",
  seo: "seo",
  branding: "branding",
  "packaging-design": "packaging-print",
  "video-production": "video",
  "web-development": "websites",
  "ecommerce-development": "ecommerce",
  "ui-ux-design": "ui-ux",
  "crm-development": "crm-software",
  "app-development": "apps",
};

export function workHref(service: Service): string {
  const cat = CATEGORY[service.slug];
  return cat ? `/work?type=${cat}` : "/work";
}

/** 2–3 services that are genuinely bought together */
const RELATED: Partial<Record<Slug, Slug[]>> = {
  "performance-marketing": ["crm-development", "social-media-marketing", "web-development"],
  "social-media-marketing": ["video-production", "performance-marketing", "branding"],
  seo: ["web-development", "ecommerce-development", "performance-marketing"],
  branding: ["packaging-design", "web-development", "social-media-marketing"],
  "packaging-design": ["branding", "video-production", "ecommerce-development"],
  "video-production": ["social-media-marketing", "performance-marketing", "branding"],
  // the films run as ads; software teams that want their own screens animated go to the SaaS videos page
  "ai-video-production": ["video-production", "saas-explainer-videos", "performance-marketing"],
  // the videos run as ads and reels; AI automation links here three times (a deliverable, its proof row and its
  // hero films), so this page links back (product video plan §2.9), in place of UI/UX design
  "saas-explainer-videos": ["performance-marketing", "social-media-marketing", "ai-automation"],
  "web-development": ["seo", "ui-ux-design", "ecommerce-development"],
  "ecommerce-development": ["performance-marketing", "seo", "web-development"],
  "ui-ux-design": ["app-development", "web-development", "crm-development"],
  // AI automation in place of app development (gated): the work around a CRM
  "crm-development": ["performance-marketing", "ai-automation", "web-development"],
  "custom-software-development": ["ai-automation", "ui-ux-design", "saas-explainer-videos"],
  // push 25 (IT plan §5.7, its links out): the ERP page's own list, never the pillar fallback, whose UI/UX card
  // shows the Branch Accounts dashboard as its thumbnail (G27c: no new page shows it until the founder answers;
  // CONSENT-REGISTER, "Our accounting software"). Covers: Xale's home, ReelsBuddy's board and a Xale AI film
  "erp-development": ["crm-development", "custom-software-development", "ai-automation"],
  "ai-automation": ["crm-development", "custom-software-development", "performance-marketing"],
  "app-development": ["ui-ux-design", "crm-development", "web-development"],
};

export function relatedServices(service: Service): Service[] {
  const curated = (RELATED[service.slug] ?? [])
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is Service => Boolean(s));
  if (curated.length) return curated;
  // New service: its pillar siblings
  return services.filter((s) => s.pillar === service.pillar && s.slug !== service.slug).slice(0, 3);
}

/**
 * Real client work tagged with this service (featured first). When none is
 * tagged yet it falls back to featured real work — `tagged: false`, shown
 * under an honest "more work from the team" heading. Concepts never show.
 */
export function workForService(
  service: Service,
  count = 3,
  /** case studies already shown: a project that only points at one of them would repeat it */
  shownCases: readonly string[] = [],
): { items: Project[]; tagged: boolean } {
  const byFeatured = (a: Project, b: Project) => Number(Boolean(b.featured)) - Number(Boolean(a.featured));
  const tagged = projectsByService(service.slug)
    .filter((p) => p.real && !(p.caseStudy && shownCases.includes(p.caseStudy)))
    .sort(byFeatured)
    .slice(0, count);
  if (tagged.length) return { items: tagged, tagged: true };
  return {
    items: projects.filter((p) => p.real && p.featured && !(p.caseStudy && shownCases.includes(p.caseStudy))).slice(0, count),
    tagged: false,
  };
}

/**
 * Case studies that prove a service without listing it in case-studies.ts
 * (the three newest services). The first one leads when the service has no
 * look of its own; the rest join the case studies' own `services` listing.
 */
const PROOF: Partial<Record<Slug, CaseStudySlug[]>> = {
  // AI video is part of ZAJEL's (founder-reported) scope; ZAJEL is published (PENDING #25, 30 Sep 2026).
  // ReelsBuddy's story is about reels and its platform, not AI films, so it stays off this page.
  "ai-video-production": ["zajel"],
  // ZAJEL's Dubai Customs portal leads (client software we designed and supported in development), then
  // ReelsBuddy's internal platform and the Xale CRM (KEYWORDS §1.2 software proof)
  "custom-software-development": ["zajel", "reelsbuddy", "xale"],
  // IT support is part of the ZAJEL engagement; Evergreen's Google Workspace setup proves it through its
  // project (tagged it-support). ReelsBuddy's story doesn't cover IT support, so it stays off this page.
  "it-support": ["zajel"],
  // A mobile website never stands in for an app: ZAJEL's app (UI designed, development supported) leads,
  // Xale (its Android counsellor app, listed in its own services) follows
  "app-development": ["zajel", "xale"],
  // Release 16: the ten product films we made for Xale CRM (the case study's "Product videos" chapter)
  "saas-explainer-videos": ["xale"],
  // Release 16 (founder, 4 Oct 2026: Xale's AI is the proof): Xale (its AI and its 26 logged automation
  // actions) leads; ReelsBuddy's ERP (workflows, never AI: C7) and DiYES's campaign-tagged enquiries (a
  // published client lead flow, not AI) prove the workflow side without listing the service themselves
  "ai-automation": ["xale", "reelsbuddy", "diyes"],
  // DiYES and VONA list these services themselves; naming them here puts them first in the links.
  // Drillshore leads (push 24a, SpiderWorks plan 24a-8; decision D53m, SW15; the look's pick in looks.ts): Meta's
  // own counts for its 43 campaigns, with the spend, read from its Ads Manager export (case-studies.ts DRILLSHORE_ADS).
  // VONA next: its sprint figures (reported by our team). Clarix then (4 Oct 2026): Meta's counts in its Ads
  // Manager export (lead-form enquiries in the 2026 admission season; case-studies.ts CLARIX_ADS).
  // Skymark then: over ₹15 lakh of Meta ad spend on a steady run of video creatives (reported by our team)
  "performance-marketing": ["drillshore-academy", "vona-school-of-design", "clarix", "skymark-education", "diyes"],
  // Instagram growth stories; TasHeel's account grew on reels (we shot its presenter reels; credit Marketlube, never ReelsBuddy)
  // Skymark: 60+ video creatives a month plus social creatives (reported by our team)
  // Hiline: 2 million+ organic Instagram views for a Calicut builder (reported by our team), beside the public counts
  "social-media-marketing": ["tasheel-moral-academy", "willmount", "hiline-developers", "skymark-education"],
  // Bosq first: the only story that is all video (three 3D product films); ReelsBuddy leads via the look
  // Skymark second: the biggest run of reels we publish (60+ a month, reported), with its conclave film
  // Drillshore third (8 Oct 2026): presenter reels we scripted and shot, beside Meta's counts for its campaigns
  // Big Deals then: the only location shoots we publish (at the Sobha and Prestige projects it sells, reported)
  "video-production": ["bosq", "skymark-education", "drillshore-academy", "big-deals-realtors", "diyes", "tasheel-moral-academy"],
  // ZAJEL first (wave 3, 7 Oct 2026): the new zajel.com we designed and built went live (read 7 Oct 2026, English only);
  // Clarix stays the lead (the look's pick: it carries published rankings) until zajel.com has been indexed for a
  // month (content-wave-3-plan §6.4 item 3). Then DiYES, Luxart (designed and built) and Yesjay (built; design
  // unconfirmed): whole websites, each with our footer credit
  "web-development": ["zajel", "diyes", "luxart-builders", "yesjay"],
};

/**
 * The case study to feature (the look's pick, else PROOF's first, else the
 * first live one that lists the service) plus the others, for a line of links.
 * Only stories the site may link to (components/case-studies/linkable); ZAJEL
 * is published, so it leads on AI video, custom software, IT support and apps.
 */
export function caseStudiesFor(service: Service): { lead?: CaseStudy; more: CaseStudy[] } {
  const extra = (PROOF[service.slug] ?? [])
    .map((slug) => linkableCaseStudies.find((c) => c.slug === slug))
    .filter((c): c is CaseStudy => Boolean(c));
  const listing = [...new Set([...extra, ...linkableCaseStudies.filter((c) => c.services.includes(service.slug))])];
  const pick = lookFor(service).caseStudy;
  const picked = pick ? linkableCaseStudies.find((c) => c.slug === pick) : undefined;
  const lead =
    pick === null
      ? undefined
      : (picked ?? extra[0] ?? listing.find((c) => c.status === "Live") ?? listing[0]);
  return { lead, more: listing.filter((c) => c !== lead) };
}

export interface ProofLink {
  href: string;
  label: string;
}

/** Showcase pages that prove a service, listed with its other case studies */
export const MORE_PROOF: Partial<Record<Slug, ProofLink[]>> = {
  "video-production": [
    { href: "/ai-videos", label: "AI videos" },
    // motion videos made from a software product's own screens have their own page (release 16)
    { href: "/services/saas-explainer-videos#videos", label: "SaaS product videos" },
  ],
  // Xale AI and the WhatsApp automation, shown working in the films we made for Xale CRM
  "ai-automation": [{ href: "/services/saas-explainer-videos#videos", label: "Xale's product films" }],
  "web-development": [
    { href: "/services/ecommerce-development#stores", label: "Stores we've built" },
    // the city-service pages for this pillar (the Calicut web page), only while their proof gate holds
    ...cityPages
      .filter((c) => c.service === "web-development" && cityPageIndexable(c))
      .map((c) => ({ href: `/${c.slug}`, label: c.navLabel })),
  ],
  // wave 3 (content-wave-3-plan §5 item 7): the Proteinuts store, matched to the packaging system we designed
  // (its /work page says so); pack and store as one system, without tagging the store as packaging work
  "packaging-design": [{ href: "/work/proteinuts-ecommerce", label: "Proteinuts' store, matched to its packs" }],
};

/** The proof section's header link when a showcase beats the work archive */
export const SEE_ALL: Partial<Record<Slug, ProofLink>> = {
  "ai-video-production": { href: "/ai-videos", label: "See our AI videos" },
};

/** Pillar keyword line + short SEO copy per group on /services */
export const PILLAR_COPY: Record<PillarKey, { line: string; body: string }> = {
  grow: {
    line: "Performance marketing, social media & SEO",
    body: "Ads, content and search run as one demand engine and are tracked from the first click to the closed sale, whether you sell in rupees, dirhams or riyals.",
  },
  brand: {
    line: "Branding, packaging design, video, AI video & SaaS explainer videos",
    body: "Strategy, identity, packs and films from one team in Calicut, so your logo, your shelf and your reels look like the same company in Kerala and the Gulf.",
  },
  build: {
    line: "Websites, e-commerce, UI/UX, CRMs, portals, AI automation, apps & IT support",
    body: "Websites, stores, product design, CRMs, portals, automations and apps engineered in-house to be fast, search-ready and wired into the way your team actually sells, plus the IT support that keeps them running.",
  },
};

/** How clients buy — three engagement models (no invented prices) */
export const ENGAGE: {
  name: string;
  cadence: string;
  body: string;
  bestFor: Slug[];
}[] = [
  {
    name: "Retainer",
    cadence: "Monthly",
    body: "An ongoing, written monthly scope for work that compounds. A flat fee, never a percentage of ad spend, with numbers every week.",
    bestFor: ["performance-marketing", "social-media-marketing", "seo"],
  },
  // Xale platform release (12 Oct 2026; plan.md rule 7): it read "Every source file, account and line of code is yours
  // at handover", a promise of code that a system on Xale cannot keep (the platform is Xale Private Limited's). A brand
  // or a website is still handed over whole; a system sits in a workspace in the client's name
  {
    name: "Project",
    cadence: "Fixed scope",
    body: "A fixed scope, quote and milestones for things that ship once and last. A brand or a website is yours at handover, with its files and code. A system we build on Xale (reported by our team) sits in a workspace in your company's name, with your data and your configuration yours to export.",
    bestFor: ["branding", "web-development", "crm-development"],
  },
  {
    name: "Sprint",
    cadence: "Two weeks",
    body: "A short, focused burst to prove something fast: an ad-account audit, a landing page, a UX fix list or a launch campaign.",
    bestFor: ["ui-ux-design", "video-production", "packaging-design"],
  },
];

/** Split "Hook sentence. Rest of paragraph…" for the overview statement */
export function splitIntro(intro: string): { hook: string; paragraphs: string[] } {
  const paras = intro
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (!paras.length) return { hook: "", paragraphs: [] };
  const [first, ...rest] = paras;
  const m = /^(.+?[.?!])\s+(.+)$/s.exec(first);
  // Only promote short hooks — a 40-word first sentence stays a paragraph
  if (m && m[1].length <= 110) return { hook: m[1], paragraphs: [m[2], ...rest] };
  return { hook: "", paragraphs: paras };
}

/** "Five", "Six"… for headings; digits past twelve */
const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
export const numberWord = (n: number) => WORDS[n] ?? String(n);
