/**
 * Organization constants — one source of truth for NAP, schema and nav.
 * NAP must stay byte-identical across the site, JSON-LD and the Google
 * Business Profile.
 *
 * Imported by client components (Header, WhatsAppPill, ContactForm…), so
 * this file stays plain data: never import IS_LIVE (@/lib/env) here.
 */

/**
 * Marketlube's legacy aggregate numbers (from the previous site). "₹12Cr+"
 * and "96%" are not evidenced (SEO-AUDIT-REPORT §6.3), so they are off.
 * Kept here so the founder can restore them by flipping SHOW_LEGACY_STATS
 * once the evidence is supplied.
 */
export interface SiteStat {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
}

export const legacyStats: readonly SiteStat[] = [
  { value: 59, suffix: "+", label: "Projects delivered" },
  // the same recount as countableStats below (the lint checks both): never fewer than the clients the site names
  { value: 33, suffix: "", label: "Brands partnered" },
  { value: 12, prefix: "₹", suffix: "Cr+", label: "Client revenue driven" },
  { value: 96, suffix: "%", label: "Client retention" },
];

/**
 * Plain data, not IS_LIVE: the review copy shows exactly what goes live, and
 * server and client render the same numbers.
 */
export const SHOW_LEGACY_STATS = false;

/**
 * Countable, true numbers (founder default, 30 Sep 2026). Same order as
 * legacyStats: [0] = projects, [1] = brands for every consumer.
 * - "Portfolio projects" = every card in /work's "Real work" grid: each a
 *   page of real work (projects with a page of their own, case studies,
 *   brand books and the AI films page; never a concept or the brand
 *   proposal), counted in src/content/stats.ts from the portfolio data
 *   (src/lib/portfolio.ts countedEntries). Its value is never typed here
 *   (founder, 8 Oct 2026: the number derives from the data and rises by
 *   itself when a case study or brand book is added), so this entry carries
 *   only the label: site.ts ships to client bundles and must not import the
 *   portfolio. The SEO lint recounts it from the data and the build, fails
 *   when any page prints another number, and fails if a value is typed back
 *   in here. History: 22 "Published projects" until 1 Oct 2026 (/work pages
 *   only), then every real project in the grid (25, 26, and 27 with Tejori
 *   on 7 Oct 2026); 39 on 8 Oct 2026, when case studies, brand books and
 *   the AI films page joined the grid as cards (work plan 2.3: the same work,
 *   counted by its pages), and 41 with Drillshore Academy's and Zealous
 *   Learning's case studies the same day.
 * - 33 = the client brands the live site shows as ours, recounted 1 Oct
 *   2026 (Phase B N13a): the client of every /work page, case study and brand
 *   study in the sitemaps, plus the "For <brand>" credits on /ai-videos. 32
 *   are named; the Branch Accounts CRM's client is withheld but has its own
 *   page. Furnixr counts again since its hold was lifted (1 Oct 2026, 20:04;
 *   29 while it was held). Our own products (Xale, ReelsBuddy), the mixed
 *   Brand Reels and the Welt proposal don't count. The SEO lint recounts it
 *   from the build and fails when they differ. (23 until 30 Sep 2026: the
 *   old site's figure, which the clients the site names had overtaken.)
 *   31 since 7 Oct 2026, when Tejori's /work page joined (30 before); 32 when Drillshore
 *   Academy's case study joined and 33 when Zealous Learning's did (both 8 Oct 2026).
 * - 2022 = founding year (site.founded). 16 = entries in services.ts
 *   (14 until release 16 added SaaS explainer videos and AI automation,
 *   4 Oct 2026). Nothing recounts it: change it with services.ts.
 */
export const countableStats = [
  { suffix: "", label: "Portfolio projects" },
  { value: 33, suffix: "", label: "Brands partnered" },
  { value: 2022, suffix: "", label: "Growth partner since" },
  { value: 16, suffix: "", label: "Services" },
] as const satisfies readonly [Omit<SiteStat, "value">, ...SiteStat[]];

/** Where the /contact form's Send goes: see `site.contact.mode` */
export type ContactMode = "whatsapp" | "email";

export const site = {
  name: "Marketlube",
  legalName: "Marketlube",
  url: "https://marketlube.in",
  tagline: "A growth partner for brands across India & the Gulf",
  description:
    "Marketlube is a digital marketing agency in Calicut (Kozhikode): a growth partner building brands, websites, CRMs and performance campaigns for businesses across Kerala, India and the Gulf. Every rupee a client spends with us has to earn its keep.",
  email: "hello@marketlube.in",
  phone: "+91 90616 63675",
  phoneHref: "tel:+919061663675",
  whatsapp: "https://wa.me/919061663675",
  /**
   * The /contact form's Send, one line to switch (founder, 2 Oct 2026: "for
   * forms, instead of submit to mail, when clicked on submit, give that
   * enquiry to whatsapp with all details and services from the form").
   *  · "whatsapp" (now, while no mail line is set up): Send opens WhatsApp to
   *    `whatsapp` above with the whole brief typed in, and the visitor presses
   *    send there. Nothing goes to our server; the page shows "Open WhatsApp"
   *    and "Prefer email?" (a pre-filled mailto) in case nothing opened.
   *  · "email": Send posts the brief to /api/contact (Resend), and offers it
   *    pre-filled on WhatsApp and email when the server can't send. Switch
   *    back once RESEND_API_KEY and CONTACT_FROM_EMAIL are set in Production.
   * The /contact copy (Send label, "What happens next") and the privacy
   * policy's form passages (how a brief reaches us, what it carries, who
   * handles it) follow this setting; bump the policy's UPDATED date when a
   * switch ships.
   */
  contact: { mode: "whatsapp" as ContactMode },
  founded: 2022,
  /**
   * Master NAP (BRIEF A5, PRACTICES §1.6): matches the "Marketlube" Maps
   * place (/g/11vzs1jlmz, pin 11.2478273, 75.8341349). `locality` is written
   * as the listing writes it ("Kozhikode") and feeds JSON-LD and NAP blocks;
   * `city` ("Calicut") is for prose. Print a NAP block as `site.nap`, or as
   * `${street}, ${locality}, …`; never "{locality} (Kozhikode)".
   * Street confirmed by the founder on 8 Oct 2026 ("1414, Phase 1, Hilite
   * Business Park, Calicut, 673014"); the Business Profile writes "1414, 4th
   * floor, HiLITE Business Park", so the line carries both. Main phone:
   * +91 90616 63675 (founder, 8 Oct 2026).
   */
  address: {
    street: "1414, 4th Floor, Phase 1, HiLITE Business Park",
    locality: "Kozhikode",
    city: "Calicut",
    region: "Kerala",
    postalCode: "673014",
    country: "IN",
    geo: { lat: 11.2478273, lng: 75.8341349 },
    mapsUrl: "https://maps.app.goo.gl/difZZMt53BvzCKUG8",
  },
  /** The one NAP string, pasted verbatim on the site and every citation (EXECUTION-PLAN §4.3) */
  nap: "Marketlube, 1414, 4th Floor, Phase 1, HiLITE Business Park, Kozhikode, Kerala 673014, India",
  hours: "Mo-Sa 09:30-18:30",
  social: {
    instagram: "https://www.instagram.com/marketlube/",
    linkedin: "https://www.linkedin.com/company/marketlube/",
    facebook: "https://www.facebook.com/people/Marketlube/61552007369195/",
  },
  areaServed: ["IN", "AE", "SA", "QA", "OM", "BH", "KW"],
} as const;

/** Primary header links (Services + Industries open mega menus) */
export const mainNav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services", menu: "services" },
  { href: "/industries", label: "Industries", menu: "industries" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
] as const;

/** Markets we actively serve — route slugs live in locations.ts */
export const pillars = {
  grow: { label: "Grow", blurb: "Demand you can measure" },
  brand: { label: "Brand", blurb: "Identity people remember" },
  // "Systems", not "Products": Build also covers IT support & managed services
  build: { label: "Build", blurb: "Systems that do the work" },
} as const;

export type PillarKey = keyof typeof pillars;

/** Market labels used on project cards and filters */
export const marketLabels = {
  kerala: "Kerala",
  india: "India",
  uae: "UAE",
  ksa: "Saudi Arabia",
  qatar: "Qatar",
  oman: "Oman",
  bahrain: "Bahrain",
  kuwait: "Kuwait",
} as const;

/** Portfolio filter chips — label + short description (display order) */
export const projectCategories = [
  { slug: "websites", label: "Websites" },
  { slug: "ecommerce", label: "E-commerce" },
  { slug: "crm-software", label: "CRM & Software" },
  { slug: "apps", label: "Apps" },
  { slug: "ui-ux", label: "UI/UX" },
  { slug: "branding", label: "Branding" },
  { slug: "packaging-print", label: "Packaging & Print" },
  { slug: "social", label: "Social Media" },
  { slug: "performance", label: "Performance" },
  { slug: "video", label: "Video" },
  // SEO results (B7): cards link to the case study, not a /work page. The
  // /work chip only shows once a project carries this category.
  { slug: "seo", label: "SEO" },
] as const;

/** Blog categories — slug, name, pillar intro (150–250 words each lives in blog.ts) */
export const blogCategories = [
  { slug: "performance-marketing", name: "Performance Marketing" },
  { slug: "social-and-video", name: "Social & Video" },
  { slug: "seo-and-ai-search", name: "SEO & AI Search" },
  { slug: "branding-and-design", name: "Branding & Design" },
  { slug: "websites-and-ecommerce", name: "Websites & E-commerce" },
  { slug: "crm-and-automation", name: "CRM & Automation" },
  { slug: "playbooks", name: "Industry & Market Playbooks" },
] as const;

/**
 * Blog authors: real people (SEO-PRACTICES §4, BRIEF A2; founder decision
 * 29 Sep 2026). Photos and LinkedIn are pending, so posts ship with name and
 * title (EXECUTION-PLAN D5); add `image` and `sameAs` when they arrive.
 * Candidate LinkedIn URLs in docs/research are NOT used until confirmed.
 *
 * - `url`: site-relative. Both founders have a person page (/people/{key},
 *   BRIEF A3: linked from every author box). Althameem's owns the expert
 *   and founder queries (SEO-KEYWORDS §1.1); Fidal's is his name-first
 *   founder profile and the author URL of his posts.
 * - `id`: the JSON-LD @id. Althameem is the site-wide /#founder node;
 *   Fidal is /people/fidal-p#person.
 * - `rankingProof`: false until the Clarix, Xale and ReelsBuddy ranking
 *   screenshots are linked. While false the person page is a founder
 *   profile and must not carry "SEO Expert" in its title (PRACTICES §2.6).
 */
export interface Author {
  name: string;
  alternateName?: string;
  jobTitle: string;
  /** Byline line under the name (kept for ArticleHeader / ArticleFooter) */
  role: string;
  initials: string;
  url: string;
  id: string;
  /** Has its own /people/{key} page */
  page: boolean;
  rankingProof?: boolean;
  /** Square photo path in /public, when supplied */
  image?: string;
  /** Profiles that identify the person (LinkedIn…), once confirmed */
  sameAs: readonly string[];
  /** Person markup `description`: one line from the person page's own copy (src/app/people/_lib/profile.ts) */
  description: string;
  /** Person markup `knowsAbout`: the subjects of the posts the person is bylined on (src/content/blog), never a credential */
  knowsAbout: readonly string[];
}

/** Keys a post's `author:` frontmatter may use (the post validator mirrors this list) */
export const AUTHOR_KEYS = ["althameem-ali", "fidal-p"] as const;

export const authors: Record<(typeof AUTHOR_KEYS)[number], Author> = {
  "althameem-ali": {
    name: "Althameem Ali",
    alternateName: "Thameem",
    jobTitle: "Co-founder, Marketlube",
    role: "Co-founder, Marketlube",
    initials: "AA",
    url: "/people/althameem-ali",
    id: "https://marketlube.in/#founder",
    page: true,
    // 2 Oct 2026: the dated "Seen on Google" screenshots are linked on all three studies
    rankingProof: true,
    image: undefined,
    sameAs: [],
    description: `Co-founder of Marketlube, the growth partner in Calicut (Kozhikode), Kerala, that he started with Fidal P in ${site.founded}. His posts cover SEO and AI search, performance marketing, CRMs and websites.`,
    // one of his posts behind each: the map-pack and GEO guides, the ads and cost-per-lead guides, the
    // restaurant and short-form video plans, the CRM guides, the website cost and store guides
    knowsAbout: ["Search engine optimisation", "Generative engine optimisation", "Local SEO", "Performance marketing", "Social media marketing", "CRM", "Website development"],
  },
  "fidal-p": {
    name: "Fidal P",
    jobTitle: "Co-founder, Marketlube",
    role: "Co-founder, Marketlube",
    initials: "FP",
    url: "/people/fidal-p",
    id: "https://marketlube.in/people/fidal-p#person",
    page: true,
    sameAs: [],
    // the second sentence is his person page's own (profile.ts)
    description: `Co-founder of Marketlube, the growth partner in Calicut (Kozhikode), Kerala, that he started with Althameem Ali in ${site.founded}. His posts cover what branding costs, when to rebrand and how to take a pack to the Gulf.`,
    knowsAbout: ["Branding", "Brand identity", "Rebranding", "Packaging design"],
  },
};

export type AuthorKey = keyof typeof authors;
