/**
 * The indexable-URL registry (SEO-PRACTICES §5.2, BRIEF B1): ONE list of
 * every URL that may be indexed. It feeds the child sitemaps, llms.txt and
 * the SEO lint, so a page that fails its gate (src/lib/gates.ts) is absent
 * from all three at once.
 *
 * lastmod only from real dates (§5.2): a content `updated` field, a post's
 * `updated ?? date`, a case study's `modified`. Unknown → omitted.
 */
import "server-only";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { segmentPath, segments } from "@/content/industries/segments";
import { locations } from "@/content/locations";
import { cityPages } from "@/content/city-pages";
import { gccWebPages } from "@/content/gcc-web";
import { industryWebPages } from "@/content/industry-web";
import { realProjects } from "@/content/projects/real";
import { caseStudies } from "@/content/case-studies";
import { brandStudies, brandStudyPath } from "@/content/brand-studies";
import { aiVideosLive } from "@/content/ai-videos";
import { conceptBuilds } from "@/content/concept-builds";
import { authors, blogCategories } from "@/content/site";
import { proposalHubIndexable, proposalPath, proposals } from "@/content/proposals";
import { getAllPosts } from "@/lib/blog";
import {
  brandStudyIndexable,
  caseStudyIndexable,
  cityPageIndexable,
  gccWebPageIndexable,
  industryWebPageIndexable,
  industryIndexable,
  locationIndexable,
  projectIndexable,
  segmentIndexable,
  serviceIndexable,
} from "@/lib/gates";
import { newest, type SitemapEntry } from "@/lib/sitemap";
import { personPageIndexable } from "@/app/people/_lib/profile";
import { isoDay } from "@/app/proposals/_lib/proposal-seo";

export const SITEMAP_GROUPS = ["pages", "services", "industries", "locations", "work", "case-studies", "blog", "proposals"] as const;
export type SitemapGroup = (typeof SITEMAP_GROUPS)[number];

export interface IndexableUrl extends SitemapEntry {
  group: SitemapGroup;
}

/** A real `updated` date on a content entry, if it carries one */
function updatedOf(entry: object): string | undefined {
  const v = (entry as Record<string, unknown>).updated;
  return typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : undefined;
}

/** Author keys whose /people page exists AND passes the ≥ 300-word showcase rule (else it is noindex) */
export function peopleWithPages(): string[] {
  return Object.entries(authors)
    .filter(([key, a]) => a.page === true && personPageIndexable(key))
    .map(([key]) => key);
}

export function indexableUrls(): IndexableUrl[] {
  const posts = getAllPosts();
  const postDate = (p: (typeof posts)[number]) => p.updated ?? p.date;
  const stories = caseStudies.filter(caseStudyIndexable);
  const brandBooks = brandStudies.filter(brandStudyIndexable);

  const pages: IndexableUrl[] = [
    { path: "/", group: "pages" },
    { path: "/about", group: "pages" },
    { path: "/contact", group: "pages" },
    // the consultant release: the one booking URL for the paid hour with either co-founder or both
    { path: "/business-consultation", group: "pages" },
    // founder, 27 Oct 2026: Marketlube as an AI-first agency for UAE and Kerala companies (one page, no city pages)
    { path: "/ai-first-agency", group: "pages", lastmod: "2026-10-27" },
    // founder, 27 Oct 2026: corporate AI training (Thameem's full-day workshop) and AI implementation, one page each
    { path: "/corporate-ai-training", group: "pages", lastmod: "2026-10-27" },
    { path: "/ai-implementation", group: "pages", lastmod: "2026-10-27" },
    // founder, 27 Oct 2026 (growth keywords plan): the AI marketing and motion graphics pages
    { path: "/ai-marketing-agency", group: "pages", lastmod: "2026-10-27" },
    { path: "/motion-graphics-company", group: "pages", lastmod: "2026-10-27" },
    // founder, 27 Oct 2026: the concept builds' hub and write-ups (src/content/concept-builds.ts). The live demos
    // under /projects/<slug>/live are noindex and never listed
    ...(conceptBuilds.length
      ? [
          { path: "/projects", group: "pages" as const, lastmod: newest(conceptBuilds.map((c) => c.added)) },
          ...conceptBuilds.map((c) => ({ path: `/projects/${c.slug}`, group: "pages" as const, lastmod: c.added })),
        ]
      : []),
    // push 25 (IT plan §5.11, D67): the IT price list, one page (never one per city or country); lastmod = the day
    // its prices last changed: 9 Oct 2026 (push 25), then 11 Oct 2026, when Odanta's two rows, their Offers and
    // the note joined (the dental release; review round 1)
    { path: "/pricing", group: "pages", lastmod: "2026-10-11" }, // RELEASE_DAY (Odanta)
    { path: "/careers", group: "pages" },
    { path: "/work", group: "pages" },
    { path: "/services", group: "pages" },
    { path: "/industries", group: "pages" },
    { path: "/blog", group: "pages", lastmod: newest(posts.map(postDate)) },
    // indexable once at least one real film is up (content/ai-videos.ts)
    ...(aiVideosLive ? [{ path: "/ai-videos", group: "pages" as const }] : []),
    // the client reels we edited from their own shoots (founder, 12 Nov 2026: "take best videos and post on our website")
    { path: "/video-edits", group: "pages" },
    // the website portfolio, a landing page and slides (founder, 18 Nov 2026); lastmod = when its copy last changed
    { path: "/website-portfolio", group: "pages", lastmod: "2026-11-18" },
    ...peopleWithPages().map((key) => ({ path: `/people/${key}`, group: "pages" as const })),
    { path: "/editorial-policy", group: "pages" },
    { path: "/privacy-policy", group: "pages" },
    { path: "/terms", group: "pages" },
  ];

  const serviceUrls: IndexableUrl[] = [
    ...services.filter(serviceIndexable).map((s) => ({ path: `/services/${s.slug}`, group: "services" as const, lastmod: updatedOf(s) })),
    // the industry website pages (founder, 28 Oct 2026), indexable while their content holds (gates.ts industryWebPageIndexable)
    ...industryWebPages
      .filter(industryWebPageIndexable)
      .map((p) => ({ path: `/${p.slug}`, group: "services" as const, lastmod: p.updated ?? "2026-10-28" })),
  ];

  // each industry, then its buyer pages that pass their gate (gates.ts segmentIndexable; push 23)
  const industryUrls: IndexableUrl[] = industries
    .filter((i) => industryIndexable(i.slug))
    .flatMap((i) => [
      { path: `/industries/${i.slug}`, group: "industries" as const, lastmod: updatedOf(i) },
      ...segments
        .filter((s) => s.industry === i.slug && segmentIndexable(s))
        .map((s) => ({ path: segmentPath(s), group: "industries" as const, lastmod: updatedOf(s) })),
    ]);

  // Calicut is the homepage (listed under pages); the city-service pages (the Calicut web page) join the
  // market pages here, each behind its own proof gate (gates.ts cityPageIndexable)
  const locationUrls: IndexableUrl[] = [
    ...locations.filter(locationIndexable).map((l) => ({ path: `/${l.slug}`, group: "locations" as const, lastmod: updatedOf(l) })),
    ...cityPages.filter(cityPageIndexable).map((c) => ({ path: `/${c.slug}`, group: "locations" as const, lastmod: updatedOf(c) })),
    // the Gulf country web pages (founder, 27 Oct 2026), indexable while their content holds (gates.ts gccWebPageIndexable)
    ...gccWebPages.filter(gccWebPageIndexable).map((g) => ({ path: `/${g.slug}`, group: "locations" as const, lastmod: g.updated ?? "2026-10-27" })),
  ];

  const workUrls: IndexableUrl[] = realProjects
    .filter(projectIndexable)
    .map((p) => ({ path: `/work/${p.slug}`, group: "work", lastmod: updatedOf(p) }));

  const caseUrls: IndexableUrl[] = [
    { path: "/case-studies", group: "case-studies", lastmod: newest(stories.map((c) => c.modified)) },
    ...stories.map((c) => ({ path: `/case-studies/${c.slug}`, group: "case-studies" as const, lastmod: c.modified })),
    { path: "/case-studies/branding", group: "case-studies" },
    ...brandBooks.map((b) => ({ path: brandStudyPath(b.slug), group: "case-studies" as const, lastmod: updatedOf(b) })),
  ];

  // Categories with posts only (empty ones are noindex); pagination pages are crawl paths, not landing pages
  const blogUrls: IndexableUrl[] = [
    ...posts.map((p) => ({ path: `/blog/${p.slug}`, group: "blog" as const, lastmod: postDate(p) })),
    ...blogCategories.flatMap((c) => {
      const inCat = posts.filter((p) => p.category === c.slug);
      return inCat.length
        ? [{ path: `/blog/category/${c.slug}`, group: "blog" as const, lastmod: newest(inCat.map(postDate)) }]
        : [];
    }),
  ];

  // the proposals (10 Oct 2026, docs/research/proposals-2026-10-10/plan.md): each proposal page, lastmod its own date
  // (the day it went public); the hub only once it lists PROPOSAL_HUB_MIN proposals (until then it is noindex)
  const proposalUrls: IndexableUrl[] = [
    ...(proposalHubIndexable()
      ? [{ path: "/proposals", group: "proposals" as const, lastmod: newest(proposals.map((p) => isoDay(p.date))) }]
      : []),
    ...proposals.map((p) => ({ path: proposalPath(p.slug), group: "proposals" as const, lastmod: isoDay(p.date) })),
  ];

  return [...pages, ...serviceUrls, ...industryUrls, ...locationUrls, ...workUrls, ...caseUrls, ...blogUrls, ...proposalUrls];
}

export function indexableUrlsIn(group: SitemapGroup): IndexableUrl[] {
  return indexableUrls().filter((u) => u.group === group);
}

/** Is this path in the registry? (llms.txt, cross-checks) */
export function isIndexablePath(path: string): boolean {
  return indexableUrls().some((u) => u.path === path);
}
