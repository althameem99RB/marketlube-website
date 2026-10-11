/**
 * Content contracts for the Midnight redesign. Every page reads typed
 * local data from src/content/* (blog posts are markdown in
 * src/content/blog/*.md). Shapes are CMS-ready: they map 1:1 onto
 * collections if/when a CMS is added at /admin.
 */
import type { MediaKey } from "@/content/media";
import type { CaseStudySlug } from "@/content/case-studies";
import type { PriceId } from "@/content/prices";

/* ———————————————————————— Taxonomies ———————————————————————— */

/** MUST match /services/[slug] routes (services.ts is the source) */
export type ServiceSlug =
  // Grow
  | "performance-marketing"
  | "social-media-marketing"
  | "seo"
  // Brand
  | "branding"
  | "packaging-design"
  | "video-production"
  | "ai-video-production"
  // Release 16 (founder, 4 Oct 2026): short motion videos made from a software product's own screens
  | "saas-explainer-videos"
  // Build
  | "web-development"
  | "ecommerce-development"
  | "ui-ux-design"
  | "crm-development"
  // A10: renamed from "portal-development" before launch (next.config 308s the old path)
  | "custom-software-development"
  // Push 25 (IT plan §5.7, D55): custom ERPs, a module at a time; indexable at 3 distinct proof subjects (proofGate)
  | "erp-development"
  // Release 16 (founder, 4 Oct 2026): workflow automation, with AI where it pays; Xale's AI is the proof
  | "ai-automation"
  | "app-development"
  | "it-support";

/** MUST match /industries/[slug] routes (industries.ts is the source) */
export type IndustrySlug =
  | "real-estate"
  | "healthcare"
  | "education"
  | "restaurants-cafes"
  | "hotels-tourism"
  | "retail-ecommerce"
  | "jewellery"
  | "construction-interiors"
  | "automotive"
  | "fashion-textiles"
  | "fmcg-food-brands"
  | "beauty-wellness";

/** Portfolio filter chips — order = display order on /work */
export type ProjectCategory =
  | "websites"
  | "ecommerce"
  | "crm-software"
  | "apps"
  | "ui-ux"
  | "branding"
  | "packaging-print"
  | "social"
  | "performance"
  | "video"
  // SEO results (B7). These projects link to their /case-studies page and get no /work page
  | "seo";

export type Market =
  | "kerala"
  | "india"
  | "uae"
  | "ksa"
  | "qatar"
  | "oman"
  | "bahrain"
  | "kuwait";

/* ———————————————————————— Shared bits ———————————————————————— */

export interface FAQ {
  question: string;
  answer: string;
  /**
   * Opt-in to FAQPage JSON-LD (SEO-PRACTICES §3). Tag ONLY answers that give
   * ranges, timelines, regulations or a neutral comparison. Untagged items
   * ("Do you…", "Why work with…", "Do we own…") stay visible in the page's
   * <details> but get no markup, because a pitch is not an informational answer.
   */
  informational?: true;
  /**
   * An in-answer link, as a Step's: the first `text` in `answer` links to
   * `href` (<LinkedText>; a post that isn't public yet stays plain text
   * until its day). FAQPage markup keeps the plain answer. The build fails
   * if `answer` stops containing `text`.
   */
  link?: { text: string; href: string };
  /**
   * More in-answer links (push 23, the education hub's academies answer):
   * each `text` links its first occurrence in `answer`, beside `link` if
   * that is set too (<MultiLinkedText>, the same rules: a post that isn't
   * public yet, or a buyer page below its gate, stays plain text, and the
   * build fails if `answer` stops containing a `text` or two overlap).
   */
  links?: InlineLink[];
}

/**
 * A link written into a content string: `text` must occur in the string
 * (the build fails if it stops doing so), and its first occurrence links
 * to `href` (src/lib/linked-text.ts, <MultiLinkedText>).
 */
export interface InlineLink {
  text: string;
  href: string;
}

/**
 * A full film a visitor can watch (SEO-PRACTICES §3: VideoObject only for
 * full films, never for texture loops or muted previews). Set only when the
 * founder has named the film as public and it has a YouTube upload.
 */
export interface Film {
  youtubeId: string;
  /** ISO 8601 duration, e.g. "PT1M32S" */
  duration: string;
  /** ISO date of the public upload, e.g. "2026-10-02" */
  uploadDate: string;
}

export interface Step {
  title: string;
  body: string;
  /**
   * An in-body link: the first `text` in `body` links to `href` (rendered by
   * <LinkedText>, so the plain body stays plain wherever else it is read).
   * The build fails if `body` stops containing `text`.
   */
  link?: {
    text: string;
    href: string;
    /**
     * Deliverables only: the id of one of the Xale product films
     * (content/showcase/saas-videos.ts) that already plays on the page. The
     * link then opens that film in place, in the page's film viewer with its
     * sound; `href` (the page the film lives on, with ?film=) is followed
     * only without JS or with a modifier key, as a full page load. The build
     * fails on an unknown id.
     */
    film?: string;
  };
}

export interface Stat {
  value: string; // "4.2x" | "₹12Cr+" | "38%"
  label: string;
}

/* ———————————————————————— Visuals ———————————————————————— */

/**
 * Code-rendered mockup art (no stock photos). <MockArt> draws each variant
 * as crisp SVG/HTML using the palette + copy below.
 */
export type MockVariant =
  | "browser" // website in a browser window
  | "storefront" // e-commerce product grid in a browser
  | "dashboard" // CRM / SaaS dashboard (sidebar, KPIs, chart, table)
  | "phone" // single app screen in an iPhone frame
  | "phones" // three staggered phone screens
  | "brand" // identity board: monogram, wordmark, palette, type specimen
  | "packaging" // box + pouch/label silhouettes
  | "social" // 3x3 Instagram grid
  | "ads" // ad-performance dashboard (ROAS, CPL, spend chart)
  | "video"; // cinematic frame + timeline scrubber

export interface MockArt {
  type: "mock";
  variant: MockVariant;
  /** Brand/product name printed inside the mockup */
  brand: string;
  /** [background, accent, ink] — hex. Keep bg dark or rich; accent vivid */
  palette: [string, string, string];
  /** Hero line printed in the mockup (websites/social/ads) */
  headline?: string;
  /** 1–2 letters for brand monograms */
  mark?: string;
}

export interface MediaArt {
  type: "media";
  key: MediaKey;
}

export type Art = MockArt | MediaArt;

/**
 * A service whose hero art slot shows its labelled sample screen
 * (Service.sample, placement "hero"; push 25, IT plan §17.4.7) instead of
 * the work wall. Services only: projects never show a sample screen.
 */
export interface SampleSlot {
  type: "sample";
}

/* ———————————————————————— Services ———————————————————————— */

/**
 * One proof point described on a service page under "Work that proves it."
 * (H3 "Also from our team"; push 25, IT plan §17.3), facts exactly as they
 * are published, each with its label. A note counts toward its page's gate
 * (src/lib/gates.ts serviceProof) as one subject: its `href`, or its title
 * when it has none, and never a second time beside a case study that the
 * page already counts. Own builds never count toward a city or market gate
 * (D53d, D54).
 */
export interface ProofNote {
  /** "ReelsBuddy's ERP" */
  title: string;
  /** One or two sentences, facts as published */
  body: string;
  /** Shown beside the note, so every fact carries where it comes from */
  label: "reported by our team" | "checked" | "as xale.in describes it" | "client withheld" | "our own venture";
  /** "own" = Xale, ReelsBuddy, our accounting software: never counted toward a city or market gate */
  kind: "client" | "own";
  /** A case study, /work page or xale.in page, when one exists (the note then links it) */
  href?: string;
}

/**
 * A labelled sample screen (push 25, IT plan §16 and §17.6): an image of a
 * screen designed for the page with made-up data, never a client's system
 * and never one of our own products, rendered from scripts/sample-screens
 * (not shipped) to public/samples/ (or Cloudinary, public IDs under
 * `samples/`). <SampleScreen> draws the flat frame around it, prints
 * `caption` under it and marks its <figure> data-sample="true"; the SEO lint
 * fails a sample figure whose alt doesn't start "Sample screen:" or whose
 * caption lacks "Sample screen". Never on a case study, a work slider or a
 * share card.
 */
export interface SampleArt {
  /** The screen: 2880 × 1800 for "mac" (the Mac's screen, 16:10); a portrait phone screen for "phone" */
  src: string;
  /** Starts "Sample screen:", then what it shows, ending "Made-up data." */
  alt: string;
  /** "Sample screen with made-up data, designed for this page. Not a client's system, and not one of our own products." */
  caption: string;
  /**
   * "mac": a flat Mac frame around `src`. "phone": a flat phone frame around
   * `src`. "mac+phone": the Mac frame around `src` and a phone frame around
   * each of `phones` in front of it; without `phones`, `src` is the whole
   * scene, its frames drawn in the render, and shows as it is.
   */
  frame: "mac" | "phone" | "mac+phone";
  /** "hero": the hero art slot (the page's `art` is { type: "sample" }); "proof": under "Work that proves it." */
  placement: "hero" | "proof";
  /** "mac+phone": one or two portrait phone screens (about 1170 × 2532), drawn in phone frames over the Mac's right side */
  phones?: string[];
  /** Intrinsic size of `src` when it isn't the default (2880 × 1800 for "mac" and "mac+phone", 1170 × 2532 for "phone") */
  width?: number;
  height?: number;
}

export interface Service {
  slug: ServiceSlug;
  name: string; // "Performance Marketing"
  /** Pillar used to group services on /services */
  pillar: "grow" | "brand" | "build";
  /** lucide-react icon name, PascalCase, e.g. "TrendingUp" */
  icon: string;
  tagline: string; // ≤ 9 words, the big display line on the service hero
  short: string; // one sentence for cards / menus
  /** SEO */
  keyword: string;
  title: string; // ≤ 60ch WITHOUT "| Marketlube"
  metaDescription: string; // 140–160ch
  h1: string;
  /** Answer capsule under the H1 — 2–3 extraction-friendly sentences */
  summary: string;
  intro: string; // 2–3 paragraphs, \n\n separated
  deliverables: Step[]; // 6
  process: Step[]; // 4–5
  outcomes: Stat[]; // 3 — service-level promises/benchmarks, not client claims
  tools: string[]; // platforms/stack chips
  faqs: FAQ[]; // 5–6
  relatedIndustries: IndustrySlug[];
  /** Kept for the CMS shape; the service page draws its looks.ts wall, or the sample screen when this is { type: "sample" } */
  art: Art | SampleSlot;
  /**
   * The question H2 that replaces "What's included" over the deliverables
   * (push 25: one buyer question per IT page, eight shapes; its anchor stays
   * #included-title)
   */
  includedTitle?: string;
  /** A local proof section (SpiderWorks plan 24b-7 and 24b-8: the video and social pillars): a buyer-question H2, a lead and one line per Calicut and Malabar client, each linking its case study, with the place and the labels the case study prints (CONSENT-REGISTER §1). No VideoObject. */
  localProof?: { h2: string; lead: string; items: { caseStudy: string; place: string; line: string }[] };
  /**
   * Proof gate (SEO-KEYWORDS §1.2). `false` = the page renders but is
   * noindex and stays out of the sitemap, nav, footer and llms.txt until the
   * gate in `gateNote` is met. Omit for indexable pillars.
   */
  indexable?: false;
  /**
   * The distinct-subject proof gate (push 25, IT plan §17.3; every new
   * service page from now on): the page is indexable only while
   * src/lib/gates.ts serviceProof() counts 3 or more distinct proof
   * subjects, its published case studies and its `proofNotes`, each once.
   */
  proofGate?: true;
  /** Proof described on the page under "Work that proves it." (H3 "Also from our team"), each with its label */
  proofNotes?: ProofNote[];
  /** A labelled sample screen: in the hero art slot or under "Work that proves it.", by its placement */
  sample?: SampleArt;
  /**
   * Ids in src/content/prices.ts this page prints (its cost FAQ) and puts in
   * its Service JSON-LD as Offers in INR and AED (src/lib/offers.ts)
   */
  priceIds?: PriceId[];
  /** What lifts the gate, in plain words (shown to editors, not visitors) */
  gateNote?: string;
  /** ISO date. Set ONLY alongside a described content change (PRACTICES §3) */
  updated?: string;
  /**
   * A published "from" price (SaaS explainer videos only, founder, 4 Oct
   * 2026: the first fixed pack price on a service page; the home FAQ's
   * typical starting points are ranges). One source for the hero's price
   * line, the #pricing block, the llms.txt line and the JSON-LD Offers;
   * copy that names the price builds it from the same numbers
   * (src/lib/price.ts), so a price change can't leave a stale figure.
   */
  pricing?: ServicePricing;
}

/**
 * A fixed "from" price for a pack of work. Only the founder's own terms:
 * whatever he hasn't set (length, formats, rounds of changes, delivery
 * dates, tax) is agreed in the client's brief and never invented here.
 */
export interface ServicePricing {
  /** "The three-video pack" */
  name: string;
  /** How many pieces the pack holds (3 videos) */
  units: number;
  /** The noun for one piece, plural ("videos") */
  unitName: string;
  /** Starting prices: rupees for India, dirhams for the UAE and GCC (a fixed round figure, never a live conversion) */
  from: { inr: number; aed: number };
  /** The founder's words and the date, for editors (never rendered) */
  source: string;
}

/* ———————————————————————— Portfolio ———————————————————————— */

export interface Project {
  slug: string; // /work/[slug]
  title: string; // "Kursii" — card title (brand name)
  client: string;
  /** One-line result/positioning statement shown under the title */
  tagline: string;
  category: ProjectCategory; // primary filter
  categories: ProjectCategory[]; // all filters it appears under (incl. primary)
  deliverables: string[]; // "Logo system", "Brand guidelines"...
  services: ServiceSlug[];
  industry: IndustrySlug;
  market: Market;
  location: string; // "Calicut, Kerala" | "Dubai, UAE"
  year: number;
  /** "case-study" = metric-led deep page; "showcase" = visual-first page */
  template: "case-study" | "showcase";
  /**
   * true  = real Marketlube work shown on the previous site (real media).
   * false = placeholder concept project — swap for a real client later.
   */
  real: boolean;
  /** One of our own ventures (Xale's /work row) or a business a co-founder has a stake in (The Healthy Sugar Company): never counts toward a city or market gate, never on a location page's proof rail, never a 24b-5 pick (SpiderWorks plan 24b-3, D53d) */
  ownStake?: true;
  cover: Art;
  gallery: Art[]; // 2–6 extra visuals
  /**
   * Set when the cover and gallery show the client's own site, which is not
   * our build (The Healthy Sugar Company: its WooCommerce store, which we
   * gave inputs on; founder, 7 Oct 2026). Those pictures then show only in
   * the project page's gallery, cover first, headed and captioned with these
   * words instead of "The work" and galleryCaption(). Everywhere else the
   * project stands as a flat block in its `accent` with its name in ink and
   * `label` (<NameBlock>): every card (TileArt, the industry and city pages)
   * and its own hero. The page keeps the site's own share card (no og:image
   * of that store) and its CreativeWork carries no image. Its media keys stay
   * out of every slider too (src/lib/work-slides.ts EXCLUDE), and their alt
   * text names the site.
   */
  clientSitePictures?: {
    heading: string;
    caption: string;
    /** What we made, in a few words, on the flat block ("First store, on Shopify") */
    label: string;
  };
  summary: string; // 2 sentences
  challenge: string; // paragraph(s), \n\n separated
  approach: Step[]; // 3–4
  outcome: string; // paragraph
  /**
   * Plain paragraphs under the outcome, in body size: a reported result
   * with its label, and any disclosure that must sit beside it (The Healthy
   * Sugar Company: its 30 days and the partner disclosure, CONSENT-REGISTER
   * §1). Never in `tagline`, `summary` or a card.
   */
  outcomeNotes?: string[];
  /** A line every card of this project prints under it (The Healthy Sugar Company's partner disclosure, CONSENT-REGISTER §1; SpiderWorks plan 24b-6) */
  disclosure?: string;
  /** Only on placeholder projects (real work never gets invented numbers) */
  metrics?: Stat[];
  stack?: string[]; // tech/tools for websites, software, apps — CONFIRMED only (rendered as "Built with")
  /**
   * Tools we believe were used but nobody has confirmed (PENDING-FROM-FOUNDER
   * #23). Never rendered; move them to `stack` once the founder confirms.
   */
  stackUnverified?: string[];
  /**
   * true once the founder has confirmed `year`, or public evidence dates the
   * work itself. The live site shows the year and emits CreativeWork
   * `dateCreated` only when true (PRACTICES §3 "real dates only"); the review
   * copy keeps showing the estimate. Read it through `projectYear()`
   * (src/content/projects.ts).
   */
  yearVerified?: boolean;
  /**
   * true = `industry` is a closest-fit guess nobody has confirmed (e.g. a
   * finance CRM filed under retail). Such a project never counts as industry
   * proof (industry pages, their counts and gates, related-work scoring) and
   * /work doesn't name its industry. Read it through `projectIndustry()`
   * (src/content/projects.ts). Clear it, or fix `industry`, once confirmed.
   */
  industryUnconfirmed?: boolean;
  featured?: boolean; // home page gallery
  /** The project's own colour (hex): the flat block that stands in for pictures of a client's site (clientSitePictures) */
  accent: string;
  /**
   * true only once the founder has confirmed the client's city in `location`.
   * City pages count only verified local projects (PRACTICES §2.4, BRIEF A8/A13).
   */
  locationVerified?: boolean;
  /**
   * The project's proof lives on this case study. Such a project gets no
   * /work page (one intent, one URL): cards link to /case-studies/{caseStudy}.
   */
  caseStudy?: CaseStudySlug;
  /**
   * A case study this project is one part of (Skymark: the website and the
   * reels). Unlike `caseStudy`, the project keeps its own /work page; the
   * page links to the full story.
   */
  story?: CaseStudySlug;
  /** A full, public film for a video project (VideoObject only for these) */
  film?: Film;
  /** ISO date. Set ONLY alongside a described content change (PRACTICES §3) */
  updated?: string;
  /**
   * ISO date the project went on the site. The work sliders show new work
   * first by it (src/lib/work-slides.ts: the first slots of every slider,
   * for FRESH_DAYS days), so a new real project needs it to surface; without
   * it the project sorts by its estimated `year`. Never a content-edit date
   * (that is `updated`).
   */
  added?: string;
}

/* ———————————————————————— Industries ———————————————————————— */

export interface Industry {
  slug: IndustrySlug;
  name: string; // "Real Estate"
  icon: string; // lucide-react name
  short: string; // one sentence for cards
  keyword: string;
  title: string;
  metaDescription: string;
  h1: string;
  tagline: string; // big display line
  summary: string; // answer capsule
  challenges: Step[]; // 3–4 pains specific to the vertical
  solutions: (Step & { service: ServiceSlug })[]; // 4–6
  playbook: Step[]; // 4 steps
  benchmarks: Stat[]; // 3 industry-typical targets we plan against
  faqs: FAQ[]; // 4–5
  services: ServiceSlug[];
  art: Art;
  /**
   * The kinds of buyer the industry markets to, one block each (push 23:
   * education's six, spec §2.2), drawn by <BuyerSections> after "What we
   * do about it.". Content only: moving a block to its own buyer page later
   * is a content move.
   */
  buyerSections?: BuyerSections;
  /** ISO date. Set ONLY alongside a described content change (PRACTICES §3) */
  updated?: string;
}

/**
 * An industry page's section of buyer blocks: one H2 with its label and
 * lead, then an <article> per kind of buyer with a shareable id
 * (/industries/education#schools lands on the block, under the fixed nav).
 */
export interface BuyerSections {
  /** The small plain label over the H2 ("Who we market") */
  label: string;
  /** A content H2 (the h2-family lint counts it) */
  h2: string;
  lead: string;
  blocks: BuyerBlock[];
}

export interface BuyerBlock {
  /** The block's anchor, unique on the page ("schools" → #schools) */
  id: string;
  h3: string;
  /**
   * A short card that points to the buyer's own page (`button`) instead of
   * a full block. A card whose button links a buyer page below its gate is
   * left out (src/lib/gates.ts segmentIndexable), so it never links a
   * noindex page.
   */
  card?: true;
  paragraphs: string[];
  /** In-paragraph links: each `text` links its first occurrence in the first paragraph that holds it */
  links?: InlineLink[];
  /** "Read next": a short link list under the block (a post that isn't public yet shows as plain text) */
  readNext?: { label: string; href: string }[];
  /** The card's one button */
  button?: { label: string; href: string };
}

/* ———————————————————————— Buyer pages under an industry ———————————————————————— */

/**
 * The buyer pages an industry may have, at /industries/{industry}/{buyer}
 * (SEO-PRACTICES §2.2 and §2.4, SEO-KEYWORDS §1.4a; push 23). Only an entry
 * in src/content/industries/segments.ts makes a page, and only an entry
 * above its gate (src/lib/gates.ts segmentIndexable) is indexed. Case
 * studies carry the tags the gate counts (CaseStudy.segments).
 */
export type SegmentSlug = "study-abroad-consultancies" | "training-institutes" | "coaching-and-tuition" | "schools" | "colleges";

/** A figure on a proof card, as its case study prints it: the value, its label and who measured it */
export interface SegmentStat {
  value: string;
  label: string;
  /** "Reported by our team, Sep 2026" · "Meta's count" · "Our screenshot from Kerala, 2 Oct 2026" */
  source: string;
}

/**
 * One client's proof on a buyer page. Facts and figures exactly as the
 * client's case study prints them, each figure with its label
 * (CONSENT-REGISTER rows first). Rendered as a card: the client's own
 * colour block, the body, the stats and the links under it.
 */
export interface SegmentProof {
  caseStudy: CaseStudySlug;
  /** The kind of buyer the client is ("Study abroad") */
  eyebrow: string;
  body: string;
  stats: SegmentStat[];
  /** Rendered as a link list under the card ("Read the … case study"): `text` is the link's label */
  links: { text: string; href: string }[];
}

/**
 * A buyer page's sections, in page order, each with its own content H2
 * (the h2-family lint reads them): prose, the services grid (each item
 * names the service page it links), or the proof cards (the entry's
 * `proof` and `xale`, drawn where this section stands).
 */
export type SegmentSection =
  | { kind: "text"; id: string; h2: string; body: string[]; links?: InlineLink[] }
  | { kind: "services"; id: string; h2: string; lead: string; items: (Step & { service: ServiceSlug })[] }
  | { kind: "proof"; id: string; h2: string; intro: string };

/**
 * A buyer page under an industry (push 23 spec §1.12): its own title, H1
 * and H2s, its own proof, and a recorded intent check, so it is never the
 * hub with a new noun (SEO-PRACTICES §2.3). Rendered by
 * src/app/industries/_components/SegmentPage.tsx.
 */
export interface IndustrySegment {
  industry: IndustrySlug;
  slug: SegmentSlug;
  /** The buyer in a few words: the breadcrumb ("Study abroad consultancies") */
  name: string;
  /** The line a tagged case study's credits show under its industry, linking this page */
  creditLabel: string;
  keyword: string;
  /** SEO-KEYWORDS §1.4a's title, verbatim (absolute when " | Marketlube" would pass 60) */
  title: string;
  /** The title as a sentence, for llms.txt and the share card's alt */
  linkName: string;
  /** llms.txt's note after the link */
  short: string;
  /** 140–160 characters */
  metaDescription: string;
  /** The display line inside the H1 ("Study abroad.") */
  tagline: string;
  /** The keyword line inside the same H1 */
  h1: string;
  /** Answer capsule under the H1 */
  summary: string;
  /** One short paragraph under the capsule: who the page is for, with the first link to the hub */
  audience: { text: string; link: InlineLink };
  /** The hero still: real work, adults only, at its own ratio (never cropped) */
  hero: { src: string; width: number; height: number; alt: string; caption: string; position?: string };
  /** The hero's buttons: the primary one, then WhatsApp with this topic */
  primaryCta: { text: string; href: string; whatsapp: string };
  sections: SegmentSection[];
  proof: SegmentProof[];
  /** The line under the proof cards about Xale, the CRM built by the team behind Marketlube; `links` render as a list under it */
  xale?: { text: string; links: { text: string; href: string }[] };
  /** The FAQ's heading (a template heading for the h2-family lint) */
  faqTitle: string;
  faqs: FAQ[];
  cta: { eyebrow: string; title: string; lead: string };
  /** The line just above the CTA, back to the hub */
  closing: { text: string; link: InlineLink };
  /** The reading list's heading; its posts are src/content/reading.ts `segments` */
  reading: { title: string };
  services: ServiceSlug[];
  /** JSON-LD: the Service's serviceType, its BusinessAudience and the state it serves (in India) */
  schema: { serviceType: string; audienceType: string; state: string };
  /**
   * The recorded intent check (KEYWORDS §1.4a): the day, what was read, and
   * Google's own first page for the keyword once it is read
   */
  intentCheck: { date: string; source: string; googleRead?: string };
  /** Day 90: a third client case study or a 301 back to the hub (one logged extension) */
  gate: { day90: string; extension?: string };
  /** ISO date of the last described content change (PRACTICES §3) */
  updated: string;
}

/* ———————————————————————— Locations ———————————————————————— */

export interface Location {
  /** Route segment, e.g. "digital-marketing-agency-calicut" */
  slug: string;
  city: string; // "Calicut"
  region: string; // "Kerala"
  country: string; // "India"
  /** Markets this page covers (drives the project grid) */
  markets: Market[];
  keyword: string;
  title: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  summary: string;
  intro: string; // \n\n separated
  /** Local context blocks: seasons, pricing, channels — unique per city */
  local: Step[]; // 3
  whyUs: Step[]; // 4
  areas: string[]; // neighbourhoods / cities served
  services: ServiceSlug[]; // highlighted
  industries: IndustrySlug[]; // highlighted
  faqs: FAQ[];
  hasOffice: boolean;
  /**
   * "local-proof" = a city page that needs ≥3 real projects with a verified
   * client location there (PRACTICES §2.4). Below the gate it is noindex and
   * out of every sitemap and llms.txt.
   */
  gate?: "local-proof";
  /** ISO date. Set ONLY alongside a described content change (PRACTICES §3) */
  updated?: string;
}

/* ———————————————————————— City-service pages ———————————————————————— */

/**
 * One local proof on a city-service page: a published case study whose
 * client is in the page's city or its region, with the place exactly as
 * that case study publishes it. The gate (src/lib/gates.ts cityPageProof)
 * counts only rows whose case study is indexable and lists the page's
 * service, and whose `place` names the city or its region.
 */
export interface CityProof {
  caseStudy: CaseStudySlug;
  /** The client's place as its case study prints it: "Calicut (Kozhikode)", "Manjeri, Malappuram" */
  place: string;
  /** What we did, in the case study's own words: "Designed and built luxartbuilders.com" */
  work: string;
  /** One or two sentences about the site: facts already published in the case study only */
  line: string;
  /** A real capture of the website, from the case study's own folder */
  image: { src: string; alt: string; width: number; height: number; position?: string };
  /** Where the place comes from (editors only, never rendered) */
  source: string;
}

/**
 * A city-service page (SEO-BUILD-BRIEF A13, SEO-KEYWORDS §1.3): one service
 * in one city, at the root (`/{service}-{company|agency}-{city}`), owning
 * "[service] company [city]" while the pillar stays Kerala-wide (KEYWORDS §0
 * rule 2). Indexable only with ≥ 3 local proofs (gates.ts cityPageIndexable);
 * 700–1,000+ words of its own, 5–7 local FAQs, the real office and map, and
 * no lists of place names (PRACTICES §2.4).
 */
export interface CityPage {
  /** Route segment, e.g. "web-design-company-calicut" */
  slug: string;
  /** The pillar this page is the city version of */
  service: ServiceSlug;
  city: string; // "Calicut"
  /** The official name, when the city has two ("Kozhikode") */
  cityAlt?: string;
  region: string; // "Kerala"
  country: string; // "India"
  keyword: string;
  /** ≤ 47 characters, so " | Marketlube" fits (the SEO-KEYWORDS §1.3 title, verbatim) */
  title: string;
  metaDescription: string;
  /** Short link label for the footer and the pillar's proof row ("Web design in Calicut") */
  navLabel: string;
  eyebrow: string;
  /** The big display lines of the H1, one string per line */
  tagline: string[];
  /** The keyword line inside the H1: the keyword and the title's place */
  h1: string;
  /** Answer capsule: who, what, where, the local proof */
  summary: string;
  /** The H2 over the intro, phrased as the buyer's question */
  introTitle: string;
  intro: string; // \n\n separated
  /** Local notes under the intro (H3s) */
  local: Step[];
  /** The H2 over the proof, phrased as the buyer's question */
  proofTitle: string;
  proof: CityProof[];
  /** The closing line under the proof, with its one link */
  proofMore: Step;
  /** How a project runs here (the process band) */
  process: Step[];
  /** The H2 over the reasons */
  whyTitle: string;
  whyUs: Step[];
  /** Industries the local proof covers (linked only where their page is indexable) */
  industries: IndustrySlug[];
  faqs: FAQ[];
  /** ISO date. Set ONLY alongside a described content change (PRACTICES §3) */
  updated?: string;
}

/* ———————————————————————— Blog ———————————————————————— */

export type BlogCategory =
  | "performance-marketing"
  | "social-and-video"
  | "seo-and-ai-search"
  | "branding-and-design"
  | "websites-and-ecommerce"
  | "crm-and-automation"
  // push 25 (IT plan §17.4.14; Critic, SEO 18): custom software, ERPs and apps, priced and compared
  | "software-erp-and-apps"
  | "playbooks";

export interface BlogFrontmatter {
  title: string;
  description: string; // 140–160ch meta description
  date: string; // ISO yyyy-mm-dd: the day it goes public (09:00 IST, src/lib/publish.ts)
  /** Optional go-live time on `date`, ISO 8601 with an offset ("2026-10-12T18:30:00+05:30") */
  publishAt?: string;
  updated?: string;
  category: BlogCategory;
  tags: string[];
  keyword: string;
  author: string; // key into authors in site.ts
  /** Cover art hue pair for the generated cover */
  cover: { from: string; to: string; motif: CoverMotif };
  services?: ServiceSlug[];
  industries?: IndustrySlug[];
  featured?: boolean;
}

export type CoverMotif = "rings" | "grid" | "bars" | "orbit" | "wave" | "prism";

export interface BlogPost extends BlogFrontmatter {
  slug: string;
  content: string; // markdown body
  readingMinutes: number;
  headings: { id: string; text: string; level: 2 | 3 }[];
}

/* ———————————————————————— People & proof ———————————————————————— */

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** true = placeholder (never shown on the live site). A real quote is `false` AND has `consent` */
  placeholder: boolean;
  /** Written permission to publish: who gave it and when (ISO date). Required for a real quote */
  consent?: { name: string; date: string };
}
