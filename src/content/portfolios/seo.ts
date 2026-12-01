/**
 * The SEO portfolio (/seo-portfolio): the search work the case studies tell, with the Google results they hold
 * screenshots of. Rankings are the case studies' "verified" rows only (seen on Google from Kerala, dated), worded as
 * /website-portfolio already words them; the "checked-found" rows (a US web index) and the "reported" rows are not
 * used as headline figures.
 *
 * Sources: CS = src/content/case-studies.ts (Clarix rankings 1887-2030, Xale 1147-1256, ReelsBuddy 5746-5760),
 * PF = src/content/website-portfolio.ts (the results cards and the two search screenshots already live there),
 * SV = src/content/services.ts:342-361 (the SEO service's own list and steps).
 *
 * Rules kept:
 *   - every ranking names its query, the place it was seen from and the day of our check; nothing says "ranks" in the
 *     present tense without its date;
 *   - Xale is built by the team behind Marketlube and ReelsBuddy is a Marketlube company: said on their slides;
 *   - Clarix's own figures (colleges, students a month) are never restated (CS:50-60);
 *   - no traffic, lead or revenue figure: none is on file for this work.
 */
import { WHO_STATS } from "./shared";
import type { Portfolio } from "./types";

const SEEN = "Google, seen from Kerala. Our check on 2 Oct 2026.";

export const seoPortfolio: Portfolio = {
  slug: "seo-portfolio",
  label: "SEO portfolio",
  short: "SEO",
  title: "SEO Portfolio: Rankings We've Earned",
  description:
    "SEO and AI search work by Marketlube for a college portal, a CRM and a video brand, with the Google results seen from Kerala and the pages that earned them.",
  updated: "2026-12-01",
  cardAlt: "The cover of Marketlube's SEO portfolio: Rankings we've earned, beside the pages and the Google results",
  cover: {
    eyebrow: "SEO portfolio 2026",
    lines: ["Rankings", "we've *earned*."],
    line: "SEO and AI search work for a college portal, a CRM and a video brand, with the Google results to show for it.",
    markets: ["Kerala", "India", "UAE", "The GCC"],
    words: [
      { word: "seo", tone: "electric" },
      { word: "page one", tone: "sun" },
      { word: "ai search", tone: "lime" },
      { word: "guides", tone: "cream" },
    ],
    wall: "wide",
    extra: [
      "/case-studies/clarix/clarix-bca-trivandrum-article.webp",
      "/case-studies/xale/xale-best-study-abroad-crm-page.webp",
      "/case-studies/xale/xale-hyderabad-location-page.webp",
      "/case-studies/clarix/clarix-home-explore.webp",
      "/case-studies/reelsbuddy/site-pricing-desktop.webp",
      "/case-studies/clarix/clarix-home-desktop.webp",
    ],
  },
  intro: {
    head: "Found on Google, *and by AI*.",
    lead:
      "Marketlube is a growth partner for brands across India and the Gulf, based in Calicut. We fix what holds a site back, write pages around what buyers actually search, and set a site up so AI assistants can find and quote it.",
    stats: WHO_STATS,
  },
  // SV:342-354
  services: {
    head: "Pages for *real searches*.",
    items: [
      { title: "Technical SEO", body: "A prioritised fix list covering crawl, indexation, Core Web Vitals, schema and redirects, then the fixes.", tone: "electric" },
      { title: "Local SEO", body: "Google Business Profile, categories, photos and a review flow, so you win the map pack.", tone: "sun" },
      { title: "Keyword and content plan", body: "Pages and articles mapped to buyer intent: service, location and comparison searches first.", tone: "white" },
      { title: "AI search", body: "llms.txt, structured data and answer-first pages, so AI assistants can find and quote you.", tone: "lime" },
      { title: "E-commerce SEO", body: "Category architecture, product schema and feeds for Shopify and WooCommerce stores.", tone: "cream" },
      { title: "Links and digital PR", body: "Directory, partner and press mentions earned the clean way. No link farms.", tone: "surf" },
    ],
  },
  clients: {
    head: "Sites we've *got found*.",
    names: [
      { name: "Clarix Education", to: "clarix" },
      { name: "Xale CRM", to: "xale" },
      { name: "ReelsBuddy", to: "reelsbuddy" },
      { name: "Xale: AI search", to: "ai-search" },
    ],
    note: "Xale CRM is built by the team behind Marketlube. ReelsBuddy is a Marketlube company.",
  },
  work: {
    head: "The pages, *and where they rank*.",
    lead: "Each ranking below names its search, the place it was seen from and the day we checked. The pages scroll as they are on the live sites.",
  },
  projects: [
    {
      // CS:1979-2025 (verified, 2 Oct 2026); PF:113-131
      id: "clarix",
      name: "Clarix Education",
      kind: "College discovery portal · SEO",
      tone: "sun",
      line: "A college discovery portal with course-and-city guides built to rank, each on its own page.",
      made: ["Course and city guides", "College profiles", "Course pages"],
      result: { value: "#2", label: "on Google for “best bca colleges in kerala”", note: SEEN },
      links: [
        { href: "https://www.clarixeducation.com", label: "clarixeducation.com", external: true },
        { href: "/case-studies/clarix", label: "The Clarix case study" },
      ],
      media: { kind: "site", capture: "clarix-bca-trivandrum" },
    },
    {
      // CS:1199-1248 (verified, 2 Oct 2026); PF:95-112
      id: "xale",
      name: "Xale CRM",
      kind: "SaaS product · SEO, built by our team",
      tone: "electric",
      line: "Buyer-search pages and location pages for Xale CRM, built by the team behind Marketlube.",
      made: ["The website", "Buyer-intent pages", "Location pages"],
      result: { value: "Page 1", label: "on Google for “best study abroad industry crm” and “best edtech industry crm”", note: SEEN },
      links: [
        { href: "https://www.xale.in", label: "xale.in", external: true },
        { href: "/case-studies/xale", label: "The Xale case study" },
      ],
      media: { kind: "site", capture: "xale-study-abroad-crm" },
    },
    {
      // CS:5746-5760 (ranking verified 2 Oct 2026, searched from Kerala); our own brand
      id: "reelsbuddy",
      name: "ReelsBuddy",
      kind: "Video brand · A Marketlube company",
      tone: "lime",
      line: "The website and the SEO for ReelsBuddy, our own video brand.",
      made: ["Website", "SEO", "Pricing pages"],
      result: { value: "#1", label: "on Google for “best reel creation agency in kerala”", note: "Google, searched from Kerala. Our check on 2 Oct 2026." },
      links: [{ href: "/case-studies/reelsbuddy", label: "The ReelsBuddy case study" }],
      media: {
        kind: "site",
        capture: "reelsbuddy",
        poster: { d: "/case-studies/reelsbuddy/site-home-hero-desktop.webp", m: "/case-studies/reelsbuddy/site-home-hero-mobile.webp" },
      },
    },
    {
      // CS:1094-1140 chapter 4 (llms.txt, AI crawlers); PF:101 ("llms.txt", "AI crawler access")
      id: "ai-search",
      name: "Xale: found by AI",
      kind: "AI search · Xale CRM",
      tone: "white",
      line: "So AI assistants can find and quote the product: an llms.txt file, AI crawlers allowed in robots.txt and pages that open with a short verdict.",
      made: ["llms.txt", "AI crawler access", "Answer-first pages"],
      highlights: ["An llms.txt file published on xale.in", "GPTBot, ClaudeBot, PerplexityBot and other AI crawlers allowed", "Pages that open with the answer"],
      links: [{ href: "/case-studies/xale", label: "The Xale case study" }],
      caption: "From xale.in: its llms.txt, its robots.txt and a buyer page.",
      media: {
        kind: "pages",
        frame: "browser",
        fit: "contain",
        pages: [
          { src: "/case-studies/xale/xale-llms-txt-excerpt.webp", width: 1400, height: 830, alt: "Excerpt of the llms.txt file published on xale.in" },
          { src: "/case-studies/xale/xale-robots-ai-crawlers.webp", width: 1200, height: 753, alt: "robots.txt on xale.in allowing GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and other AI crawlers" },
          { src: "/case-studies/xale/xale-best-study-abroad-crm-page.webp", width: 1440, height: 900, alt: "The best study abroad CRM page on xale.in, opening with a short verdict" },
        ],
      },
    },
  ],
  // PF:229-240 (Clarix, Xale), CS:5746-5760 (ReelsBuddy)
  results: {
    head: "On page one, *with the date*.",
    cards: [
      { client: "Clarix Education", value: "#2", label: "on Google for “best bca colleges in kerala”", tone: "sun" },
      { client: "ReelsBuddy", value: "#1", label: "on Google for “best reel creation agency in kerala”", tone: "lime" },
      { client: "Xale CRM", value: "Page 1", label: "for “best study abroad industry crm” and “best edtech industry crm”", tone: "electric" },
    ],
    note: SEEN,
  },
  proof: {
    eyebrow: "Seen on Google",
    head: "The results, *as we saw them*.",
    lead: "Google search screenshots, seen from Kerala on 2 October 2026.",
    items: [
      {
        src: "/case-studies/clarix/serp-best-bca-colleges-in-kerala-2026-10-02.webp",
        width: 1500,
        height: 615,
        client: "Clarix Education",
        what: "#2 for “best bca colleges in kerala”",
        alt: "Google results for best bca colleges in kerala, seen from Kerala on 2 October 2026, with Clarix Education second",
      },
      {
        src: "/case-studies/reelsbuddy/serp-best-reel-creation-agency-in-kerala-2026-10-02.webp",
        width: 1500,
        height: 871,
        client: "ReelsBuddy",
        what: "first for “best reel creation agency in kerala”",
        alt: "Google results for best reel creation agency in kerala, searched from Kerala on 2 October 2026, with reelsbuddy.co.in first",
      },
    ],
  },
  // SV:357-361
  process: {
    head: "From an audit to *page one*.",
    note: "Monthly reporting on rankings, organic leads and AI-answer visibility, plus next month's plan.",
    steps: [
      { title: "Audit", body: "Technical crawl, rankings, competitors and Search Console data, in plain English.", tone: "electric" },
      { title: "Fix", body: "Technical and on-page fixes ship first: the fastest wins.", tone: "sun" },
      { title: "Build", body: "New pages and content on a monthly plan, each for one clear search.", tone: "white" },
      { title: "Earn", body: "Reviews, citations and mentions that build authority with Google and AI engines.", tone: "lime" },
      { title: "Measure", body: "Rankings, organic leads and AI answers, reported every month.", tone: "cream" },
    ],
  },
  contact: {
    head: "Let's get *you found*.",
    points: ["A plain-English audit of your site and your rankings", "Fixes first, then pages for real searches", "Monthly reporting on rankings, organic leads and AI answers"],
    cta: "Start your SEO",
  },
};
