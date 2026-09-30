/**
 * Case studies — five long-form stories on one system (/case-studies/[slug]).
 *
 * Sources (read, don't re-research): docs/research/xale.json,
 * docs/research/clarix.json, docs/research/reelsbuddy.md,
 * docs/research/zajel.md, docs/research/diyes-landing.md +
 * docs/research/diyes-brand.md. Honesty rules (docs/BUILD-GUIDE.md):
 * - Rankings: "checked-found" = seen in OUR search check on 28 Sep 2026
 *   (a US-based web index unless the engine says otherwise — not Google
 *   India). "reported" = the founder's claim, always labelled "Reported by
 *   our team" (never promise proof on the page; swap the row to
 *   "checked-found" when a dated screenshot or Search Console export
 *   exists). "Not found" rows are never rendered.
 * - Stats carry a source and an as-of date. No traffic, lead, revenue or
 *   money figures are invented or published.
 * - Xale is made by Xale Private Limited (a separate company co-founded by
 *   Marketlube's founder): "from the house of / built by the team behind
 *   Marketlube", never "owned by Marketlube".
 * - ZAJEL is an engagement in progress: deliverables only, no results, and
 *   its page is noindex until the client signs off. Its customs-portal
 *   concept screen renders only off-live (IS_LIVE, PRACTICES §5.2), so this
 *   module is server-only: never import it into a "use client" file.
 * - No native-speaker Arabic claims until the founder names the reviewer
 *   (PRACTICES §4, PENDING-FROM-FOUNDER #22).
 * - DiYES: scope (landing page, marketing, ads, video) is founder-reported.
 *   No enquiry/admission numbers and no rankings; ads are described from the
 *   public ad libraries on 29 Sep 2026 without counts, and no specific film
 *   is named as ours until the founder confirms which ones are.
 * - TasHeel Moral Academy + Willmount (Instagram growth; sources
 *   docs/research/ig-tasheel-moral-academy.md + ig-willmount.md): follower,
 *   post and like counts are public figures read on 29 Sep 2026. Starting
 *   counts, "+50K", "organic" and "more bookings" are the founder's and are
 *   always labelled "reported by our team" (so "organic" never appears in a
 *   tagline, oneLiner, seo or fact). No reach, engagement-rate, growth-% or
 *   booking figures. TasHeel's story reels are not claimed as ours (only the
 *   painterly scenes are called AI-generated; Instagram's "AI content" label
 *   was seen on one reel); ReelsBuddy shot presenter reels for the academy
 *   (its sample is public on reelsbuddy.co.in), not necessarily all of them.
 *   Neither account is described as run by us today: "What's next" stays
 *   conditional, and Willmount's Sep 2026 reels are shown as the account's,
 *   not ours. Children's faces are blurred in every capture.
 * - Stock photos (Unsplash) are captioned by place + photographer, never as
 *   client work.
 */
import type { IndustrySlug, Market, ServiceSlug } from "@/content/types";
import type { MediaKey } from "@/content/media";
import { IS_LIVE } from "@/lib/env";

export type CaseStudySlug =
  | "xale"
  | "clarix"
  | "diyes"
  | "tasheel-moral-academy"
  | "willmount"
  | "reelsbuddy"
  | "zajel";

export interface CaseImage {
  /** /case-studies/… (real capture) or https://images.unsplash.com/photo-… (placeholder) */
  src: string;
  alt: string;
  caption?: string;
  /** Intrinsic size — known for screenshots; photos render with `fill` */
  width?: number;
  height?: number;
  /** "screenshot" = real product/site capture · "photo" = stock placeholder */
  kind: "screenshot" | "photo";
  /** Where the crop should anchor (CSS object-position) */
  position?: string;
}

export interface CaseChapter {
  eyebrow: string;
  title: string;
  /** Paragraphs separated by a blank line */
  body: string;
  points?: string[];
  image?: CaseImage;
  /** A smaller frame layered over the main one (e.g. the phone view) */
  second?: CaseImage;
  /** Flat typographic tile instead of an image (e.g. "EN / عربي") */
  tile?: { big: string; small: string; dir?: "ltr" | "rtl" };
  /** A labelled empty frame for proof that is on its way — never a mock */
  pending?: { title: string; body: string };
  /** Renders a clearly-labelled concept screen */
  concept?: "customs-portal";
  /** Smaller card in a 2-up grid instead of a full editorial row */
  compact?: boolean;
}

export interface CaseStat {
  value: string;
  label: string;
  source: string;
  asOf: string;
}

export interface CaseRanking {
  query: string;
  engine: string;
  /** "#1 of 9 results" · or the reported label */
  result: string;
  status: "checked-found" | "reported";
  position?: number;
  /** Path of the page that ranked (on the client's site) */
  page?: string;
  checked?: string;
  note?: string;
}

export interface CaseTool {
  module: string;
  title: string;
  body: string;
  points: string[];
  image: CaseImage;
  stat?: { value: string; label: string };
  color: string;
}

export interface CaseStudy {
  slug: CaseStudySlug;
  name: string;
  /** Organisation behind the project (JSON-LD "about") */
  org: string;
  url: string;
  urlLabel: string;
  kind: "Product" | "Client";
  status: "Live" | "In progress";
  /** Keyword line that sits inside the H1 under the name */
  tagline: string;
  /** One sentence for cards, the hub and the home section */
  oneLiner: string;
  /** 2–3 sentence answer capsule under the H1 */
  summary: string;
  seo: { title: string; description: string };
  industry: { label: string; slug?: IndustrySlug };
  services: ServiceSlug[];
  markets: Market[];
  /** Hero fact strip */
  facts: { label: string; value: string }[];
  /** Flat accent block + the type colour that sits on it */
  color: string;
  ink: string;
  /** Hero word tile, like the home work wall */
  word: { big: string; small: string };
  hero: CaseImage;
  heroSide: CaseImage;
  /** Card image for the hub + home */
  cover: CaseImage;
  chapters: CaseChapter[];
  /** `eyebrow` names the section (default "Internal tools"); `nav` is its short phone-rail label (default "Tools") */
  tools?: { eyebrow?: string; nav?: string; title: string; intro: string; note: string; items: CaseTool[] };
  features?: { title: string; groups: { title: string; items: string[] }[] };
  stats?: CaseStat[];
  /** Small heading over the stats row */
  statsTitle?: string;
  rankings: CaseRanking[];
  /** Big statement at the top of the proof block */
  proofTitle?: string;
  /** What the ranking/stat labels mean + caveats (one or two lines) */
  proofNote: string;
  /** UAE-presence block (ZAJEL): honest proof points + real UAE work */
  presence?: {
    title: string;
    body: string;
    points: string[];
    work: { title: string; line: string; href: string; media: MediaKey }[];
  };
  /**
   * "Used by" (products only): organisations using the product, as reported
   * by its maker — never presented as Marketlube clients, endorsements,
   * partnerships or results. Official names, in the order given. `href` =
   * their own site (rendered nofollow, new tab); `work` = our /work page
   * when the org is ALSO a Marketlube client (shown apart from the list).
   */
  usedBy?: { name: string; place?: string; kind?: string; href?: string; work?: string }[];
  /** Source + date line under the "Used by" list */
  usedByNote?: string;
  cta: { eyebrow: string; title: string; lead: string };
  /** A related study shown in the credits, e.g. the brand study for the same client (like BrandStudy.related) */
  related?: { href: string; label: string; text: string };
  noindex?: boolean;
  /**
   * ZAJEL only: its written permission to show the engagement (name, scope,
   * screens) on the live site (PENDING-FROM-FOUNDER #25, SEO-KEYWORDS §1.1).
   * Until true, marketlube.in drops ZAJEL from every card, rail, hub and
   * "next story" link (src/components/case-studies/linkable.ts); the review
   * copy keeps it. The "For ZAJEL" AI film credit is separate (B18).
   */
  zajelPermission?: boolean;
  /** JSON-LD SoftwareApplication (only where accurate) */
  software?: { name: string; category: string; os: string; publisher: string };
  published: string;
  modified: string;
}

const CHECKED = "28 Sep 2026";
const US_INDEX = "Web search · US index";
const REPORTED = "Reported by our team";

/* ———————————————————————— Xale CRM ———————————————————————— */

const xale: CaseStudy = {
  slug: "xale",
  name: "Xale CRM",
  org: "Xale Private Limited",
  url: "https://www.xale.in",
  urlLabel: "xale.in",
  kind: "Product",
  status: "Live",
  tagline: "Study abroad and academy CRM software, from the house of Marketlube",
  oneLiner:
    "A CRM for study abroad consultancies and academies, built by the team behind Marketlube and grown through search and AI answers.",
  summary:
    "Xale CRM runs a study abroad consultancy's whole student journey in one pipeline: enquiry, counselling, one deal per university application, deposit, visa and enrolment, with Meta lead ads, WhatsApp and counsellor calls built in. It's made by Xale Private Limited in Kozhikode, co-founded by Marketlube's founder, and it's where we practise the SEO and AI-search work we sell.",
  seo: {
    title: "Xale CRM case study: study abroad CRM & SEO",
    description:
      "How the team behind Marketlube built Xale CRM for study abroad consultancies and academies, then grew it with SEO, location pages and AI-search groundwork.",
  },
  industry: { label: "Education", slug: "education" },
  services: ["crm-development", "app-development", "ui-ux-design", "web-development", "seo"],
  markets: ["kerala", "india"],
  facts: [
    { label: "Made by", value: "Xale Private Limited, Kozhikode" },
    { label: "Built for", value: "Study abroad teams, colleges and academies" },
    { label: "Platform", value: "Web app + Android counsellor app" },
    { label: "Languages", value: "English and Malayalam" },
  ],
  color: "#3cd282",
  ink: "#0b0d12",
  word: { big: "CRM", small: "for study abroad & academies" },
  hero: {
    src: "/case-studies/xale/xale-home-hero-desktop.webp",
    width: 1440,
    height: 900,
    kind: "screenshot",
    alt: "Xale CRM homepage: study abroad and education CRM that turns Meta and WhatsApp enquiries into enrolled students",
    caption: "xale.in, September 2026",
  },
  heroSide: {
    src: "/case-studies/xale/xale-home-hero-mobile.webp",
    width: 780,
    height: 1480,
    kind: "screenshot",
    alt: "Xale CRM homepage on a phone",
    caption: "The same page on a phone",
  },
  cover: {
    src: "/case-studies/xale/xale-home-hero-desktop.webp",
    width: 1440,
    height: 900,
    kind: "screenshot",
    alt: "Xale CRM homepage on desktop",
    position: "top",
  },
  chapters: [
    {
      eyebrow: "The product",
      title: "One pipeline from first enquiry to enrolled student.",
      body:
        "A study abroad student never makes one decision. They apply to four universities, chase an offer, pay a deposit, file a visa and maybe a loan, with a telecaller, a counsellor and a visa officer each owning a piece. Most consultancies run that on spreadsheets and staff WhatsApp groups, and leads leak at every hand-off.\n\nXale gives every university application its own deal, with its own stage, owner, payments and team chat, while the student counts once in conversions. Parallel tracks run loans, scholarships and accommodation beside the main pipeline.",
      points: [
        "Inquiry → Qualify → Application → Deposit → Visa → Enrolled, ready on day one",
        "Stage rules that block a move until the named documents are in",
        "Six industry templates, from study abroad to academies and travel",
      ],
      image: {
        src: "/case-studies/xale/xale-feature-grid.webp",
        width: 1240,
        height: 1300,
        kind: "screenshot",
        alt: "Grid of Xale CRM features: pipeline, follow-ups, tracks, documents, reports and automations",
        caption: "Feature overview on xale.in",
        position: "top",
      },
    },
    {
      eyebrow: "Where leads come from",
      title: "Meta ads, WhatsApp and calls, captured at the source.",
      body:
        "Leads arrive from Meta lead ads with their campaign and form tags, from website forms and from WhatsApp through the official Cloud API, with a shared inbox scoped by role. The Android app syncs each counsellor's own call log and recordings to the right lead, with no per-minute charges, and Xale never marks up WhatsApp messages.",
      points: [
        "Daily ad-spend sync, so cost per lead is always current",
        "Duplicate-phone detection and fair lead distribution across branches",
        "Xale AI answers questions from your own data, in Malayalam or English",
      ],
      image: {
        src: "/case-studies/xale/xale-whatsapp-crm-section.webp",
        width: 1440,
        height: 710,
        kind: "screenshot",
        alt: "Xale CRM WhatsApp section: shared inbox, templates and broadcasts for education teams",
        caption: "The WhatsApp CRM section on xale.in",
      },
    },
    {
      eyebrow: "Search",
      title: "Pages built for the questions buyers actually ask.",
      body:
        "xale.in is a 161-URL build around buying questions: solution pages such as best study abroad CRM, best education CRM and best academy CRM; five competitor-alternative pages; 26 city and country pages from Kochi and Hyderabad to the UAE and the UK; 59 guides and a CRM glossary.\n\nKey pages open with a short, plain verdict and carry FAQ, SoftwareApplication and breadcrumb schema, so both people and search engines get the answer in the first screen.",
      image: {
        src: "/case-studies/xale/xale-best-study-abroad-crm-page.webp",
        width: 1440,
        height: 900,
        kind: "screenshot",
        alt: "The best study abroad CRM page on xale.in, opening with a short verdict",
        caption: "/best-study-abroad-crm, one of the solution pages",
      },
      second: {
        src: "/case-studies/xale/xale-hyderabad-location-page.webp",
        width: 1440,
        height: 900,
        kind: "screenshot",
        alt: "Xale CRM location page for study abroad teams in Hyderabad",
        caption: "The Hyderabad page, #2 in our check for 'study abroad crm software hyderabad'",
      },
    },
    {
      eyebrow: "AI answers",
      title: "Written to be quoted by ChatGPT, Gemini and Perplexity.",
      body:
        "AI assistants recommend what they can read and trust. So xale.in publishes llms.txt and llms-full.txt summaries, a fact sheet written to be quoted, and a comparison page that discloses its method: vendor pages only, checked September 2026, no vendor paid.\n\nIts robots.txt welcomes 19 AI crawlers by name, from GPTBot and OAI-SearchBot to ClaudeBot and PerplexityBot, and Bing, one of the sources behind ChatGPT search, already has the September 2026 pages indexed.",
      image: {
        src: "/case-studies/xale/xale-llms-txt-excerpt.webp",
        width: 1400,
        height: 830,
        kind: "screenshot",
        alt: "Excerpt of the llms.txt file published on xale.in",
        caption: "llms.txt on xale.in",
      },
      second: {
        src: "/case-studies/xale/xale-robots-ai-crawlers.webp",
        width: 1200,
        height: 753,
        kind: "screenshot",
        alt: "robots.txt on xale.in allowing GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and other AI crawlers",
        caption: "robots.txt: AI crawlers allowed by name",
      },
    },
  ],
  features: {
    title: "What's inside Xale",
    groups: [
      {
        title: "Pipeline",
        items: [
          "One deal per university application; the student counts once",
          "Follow-ups owned by telecaller, counsellor and visa officer",
          "Parallel tracks for loans, visas, scholarships and housing",
          "A document vault per student, with stage requirements",
        ],
      },
      {
        title: "Leads & conversations",
        items: [
          "Meta lead ads sync with campaign and form tagging",
          "WhatsApp Cloud API inbox, templates and broadcasts",
          "Call recording from the counsellor's own Android phone",
          "Team chat on every lead and application",
        ],
      },
      {
        title: "Control & reporting",
        items: [
          "Report builder where every number opens the leads behind it",
          "26 automation actions, retried and logged in plain English",
          "Five-level access per stage, branch and field",
          "A student portal to follow each application",
        ],
      },
    ],
  },
  stats: [
    { value: "161", label: "URLs in the sitemap", source: "xale.in/sitemap.xml", asOf: CHECKED },
    { value: "26", label: "city and country pages", source: "xale.in sitemap", asOf: CHECKED },
    { value: "19", label: "AI crawlers allowed by name", source: "xale.in/robots.txt", asOf: CHECKED },
    { value: "6", label: "industry templates", source: "xale.in", asOf: CHECKED },
  ],
  statsTitle: "The build, by the numbers",
  rankings: [
    {
      query: "study abroad crm software hyderabad",
      engine: US_INDEX,
      result: "#2 of 9 results",
      status: "checked-found",
      position: 2,
      page: "/locations/hyderabad",
      checked: CHECKED,
    },
    {
      query: "study abroad crm with whatsapp and call recording",
      engine: US_INDEX,
      result: "#2 of 9 results",
      status: "checked-found",
      position: 2,
      page: "/best-education-crm",
      checked: CHECKED,
    },
    {
      query: "sim call recording vs cloud telephony",
      engine: US_INDEX,
      result: "#2 of 9 results",
      status: "checked-found",
      position: 2,
      page: "/blog/sim-call-recording-vs-cloud-telephony",
      checked: CHECKED,
      note: "A how-to guide",
    },
    {
      query: "education crm software malayalam",
      engine: US_INDEX,
      result: "#5 of 9 results",
      status: "checked-found",
      position: 5,
      page: "/best-education-crm",
      checked: CHECKED,
    },
    {
      query: "xale crm",
      engine: "Bing India",
      result: "#1",
      status: "checked-found",
      position: 1,
      checked: CHECKED,
      note: "Brand search: Bing has the new pages",
    },
    { query: "best crm for study abroad", engine: "Google India", result: REPORTED, status: "reported" },
    {
      query: "best crm for study abroad consultancies",
      engine: "ChatGPT",
      result: REPORTED,
      status: "reported",
    },
    { query: "best crm for academies", engine: "Google India", result: REPORTED, status: "reported" },
  ],
  proofTitle: "Found for the exact searches study abroad teams type.",
  proofNote:
    "Checked rows are our own search on 28 Sep 2026, with a US-based web index (Bing India for the brand search), not Google India, which differs by city and device. Rankings move daily. Reported rows are what our team has seen on Google and ChatGPT, not part of our dated check. Xale CRM is made by Xale Private Limited; the build and search work was done by the team behind Marketlube.",
  // Source: Xale's co-founder (Marketlube's founder), 29 Sep 2026; the same
  // names are listed on xale.in. Users of the product, not Marketlube
  // clients (Skymark and Clarix are both, so their work links are shown
  // apart). Order follows xale.in's list. Campusways (campusways.com,
  // Karunagappally, Kollam) and Clarix are separate firms, competitors in
  // college search: nothing here links them.
  usedBy: [
    { name: "JAIN (Deemed-to-be University)", kind: "Higher education", place: "Bengaluru" },
    { name: "Sterling Study Abroad", kind: "Study abroad", place: "Kozhikode" },
    {
      name: "Skymark Education",
      kind: "Study abroad",
      place: "Malappuram",
      work: "/work/skymark-education-website",
    },
    { name: "Campusways", kind: "Admissions platform", place: "Kollam" },
    { name: "Clarix Education", kind: "College guidance", place: "Kochi", work: "/case-studies/clarix" },
    { name: "Adi Group of Institutions", kind: "Training institutes", place: "Kochi" },
    { name: "Grow Learn", kind: "Online academy", place: "Kozhikode" },
  ],
  usedByNote: "Teams using Xale, as reported by Xale · Sep 2026",
  cta: {
    eyebrow: "Build something like Xale",
    title: "Need a CRM that fits how your team really sells?",
    lead: "We design and build CRMs, portals and apps, then grow them with search. Tell us how your leads move today and we'll show you the plan.",
  },
  software: {
    name: "Xale CRM",
    category: "BusinessApplication",
    os: "Web, Android",
    publisher: "Xale Private Limited",
  },
  published: "2026-09-29",
  modified: "2026-09-29",
};

/* ———————————————————————— Clarix Education ———————————————————————— */

const clarix: CaseStudy = {
  slug: "clarix",
  name: "Clarix Education",
  org: "Clarix Education",
  url: "https://www.clarixeducation.com",
  urlLabel: "clarixeducation.com",
  kind: "Client",
  status: "Live",
  tagline: "A college-discovery website we designed, built and ranked in Kerala",
  oneLiner:
    "A college and course discovery platform for Kerala students: research, design, a headless build with its own CMS and admin panel, and the SEO behind it.",
  summary:
    "Clarix Education helps Class 12 students and their parents choose a college and a course. We mapped its course-by-city content, designed and built the site on Next.js with its own CMS and admin panel, and ran the SEO. In our own check on 28 Sep 2026, Clarix guides ranked in the top ten for ten course-and-city searches, including #1 for “best BCA colleges in Trivandrum”.",
  seo: {
    title: "Clarix Education: website & SEO case study",
    description:
      "How Marketlube designed, built and ranked Clarix Education: course × city research, a Next.js build with CMS and admin panel, schema, speed and SEO results.",
  },
  industry: { label: "Education", slug: "education" },
  services: ["seo", "web-development", "ui-ux-design"],
  markets: ["kerala", "india"],
  facts: [
    { label: "Client", value: "Clarix Education, Kochi and Calicut" },
    { label: "Built for", value: "Students and parents choosing UG and PG courses" },
    { label: "Stack", value: "Next.js on Vercel, headless CMS and API" },
    { label: "First guides", value: "April 2026" },
  ],
  color: "#c6f432",
  ink: "#0b0d12",
  word: { big: "4,013", small: "pages in its sitemap" },
  hero: {
    src: "/case-studies/clarix/clarix-home-desktop.webp",
    width: 1440,
    height: 900,
    kind: "screenshot",
    alt: "Clarix Education homepage: find your perfect college, course and career in India",
    caption: "clarixeducation.com, September 2026",
  },
  heroSide: {
    src: "/case-studies/clarix/clarix-bca-kerala-mobile.webp",
    width: 390,
    height: 844,
    kind: "screenshot",
    alt: "Clarix guide to the best BCA colleges in Kerala on a phone",
    caption: "The Kerala BCA guide on a phone",
  },
  cover: {
    src: "/case-studies/clarix/clarix-bca-trivandrum-desktop.webp",
    width: 1440,
    height: 900,
    kind: "screenshot",
    alt: "Clarix guide: best BCA colleges in Trivandrum, Kerala 2026",
  },
  chapters: [
    {
      eyebrow: "Research & information architecture",
      title: "Every course a family searches, in every city they search it.",
      body:
        "Families don't search for “colleges”. They search “best BCA colleges in Calicut” or “B.Com colleges in Trivandrum with fees”. So the site is built on that grid: courses such as BCA, BBA, B.Com, B.Tech, MBA, nursing, law and B.Pharm, across six Kerala cities and about fourteen Indian metros, with a guide for each pair and hubs that tie them together.",
      points: [
        "Course × city matrix: Kochi, Calicut, Trivandrum, Thrissur, Kottayam, Kannur and the metros",
        "Comparisons (BCA vs BSc CS), fee, salary and entrance-exam guides",
        "Hubs for colleges, courses, exams, scholarships and careers",
      ],
      image: {
        src: "/case-studies/clarix/clarix-home-explore.webp",
        width: 1440,
        height: 1160,
        kind: "screenshot",
        alt: "Clarix homepage sections to explore colleges by state and by stream",
        caption: "Explore by state and by stream",
        position: "top",
      },
    },
    {
      eyebrow: "Design",
      title: "Calm, photo-led, and made for parents on phones.",
      body:
        "Choosing a college is a family decision, usually made on a phone. The design keeps it calm: real photography, plain language, filters by reviews, placements and fees, side-by-side comparison, and one clear enquiry form on every page, with WhatsApp a tap away.",
      image: {
        src: "/case-studies/clarix/clarix-home-colleges.webp",
        width: 1440,
        height: 900,
        kind: "screenshot",
        alt: "Clarix compare-colleges section with filters for reviews, placements and fees",
        caption: "Compare colleges by reviews, placements and fees",
      },
      second: {
        src: "/case-studies/clarix/clarix-home-mobile.webp",
        width: 390,
        height: 844,
        kind: "screenshot",
        alt: "Clarix Education homepage on a phone",
        caption: "Homepage on a phone",
      },
    },
    {
      eyebrow: "Development",
      title: "A headless build that publishes thousands of pages.",
      body:
        "The front end runs on Next.js at Vercel's Mumbai edge, and the content comes from a separate API and CMS. That split lets the Clarix team publish thousands of college profiles and guides without touching code, while pages stay cached close to Indian readers.",
      points: [
        "Next.js App Router on Vercel, served from Mumbai",
        "A REST API for colleges, courses, exams, scholarships and the blog",
        "Search across colleges, courses, exams and scholarships",
        "OTP login, saved lists, reviews and side-by-side comparison",
      ],
      image: {
        src: "/case-studies/clarix/clarix-college-profile.webp",
        width: 1440,
        height: 790,
        kind: "screenshot",
        alt: "A Clarix college profile with approvals, apply, compare and brochure actions and tabbed sections",
        caption: "A college profile: apply, compare, brochure and tabbed details",
      },
    },
    {
      eyebrow: "CMS & admin panel",
      title: "An admin panel the Clarix team runs themselves.",
      body:
        "Everything on the site, from college profiles, courses, exams and scholarships to the guides, the homepage and the footer, is managed in Clarix's own CMS and admin panel. Their counsellors publish and update content without waiting for a developer.",
      tile: { big: "CMS", small: "Colleges, courses, exams, scholarships and guides, edited by Clarix's own team" },
    },
    {
      eyebrow: "On-page SEO & schema",
      title: "Every page tells Google exactly what it is.",
      body:
        "Guides follow one clear pattern, “Best {course} colleges in {city} 2026: top picks, fees & rankings”, each with a unique title and description and a self-referencing canonical. Structured data does the rest: Article on guides, EducationalOrganization with address and breadcrumbs on college profiles, and Organization and WebSite search on every page.",
      image: {
        src: "/case-studies/clarix/clarix-bca-trivandrum-article.webp",
        width: 1440,
        height: 1000,
        kind: "screenshot",
        alt: "Clarix guide to the best BCA colleges in Trivandrum with a numbered college list",
        caption: "The Trivandrum BCA guide, #1 in our check",
        position: "top",
      },
    },
    {
      eyebrow: "Internal linking",
      title: "Every guide leads to the next one a family needs.",
      body:
        "Breadcrumbs, “similar articles” on every guide and a footer that links colleges, courses, exams, scholarships and states give each page 50 to 90 internal links, so authority flows from the hubs to the city guides and readers keep going.",
    },
    {
      eyebrow: "Speed",
      title: "Cached at the edge, close to readers.",
      body:
        "Pages are served from Vercel's edge cache in Mumbai, so the first byte reaches readers in India in about half a second (our check, September 2026). One XML sitemap and clean robots rules keep crawlers on the pages that matter.",
    },
    {
      eyebrow: "AI search",
      title: "Structured for AI answers, not just blue links.",
      body:
        "AI assistants quote pages that state facts plainly and consistently. Clarix guides carry dated Article schema, FAQ blocks and the same college facts everywhere they appear. Our team also reports Clarix showing up in AI answers for Kerala college questions; dated screenshots will follow.",
    },
  ],
  features: {
    title: "Everything we delivered",
    groups: [
      {
        title: "Research & design",
        items: [
          "Keyword research and the course × city content map",
          "Information architecture and URL and title patterns",
          "UI design for desktop and mobile",
          "Enquiry, WhatsApp and newsletter capture",
        ],
      },
      {
        title: "Build",
        items: [
          "Next.js front end on Vercel",
          "Content API and CMS for every content type",
          "Admin panel for the Clarix team",
          "Search, compare, saved lists, OTP login and reviews",
        ],
      },
      {
        title: "SEO & AI search",
        items: [
          "Unique titles, descriptions and canonicals",
          "Article, EducationalOrganization, Breadcrumb and WebSite schema",
          "Breadcrumbs, related guides and footer hubs",
          "XML sitemap, robots rules and Open Graph images",
        ],
      },
    ],
  },
  stats: [
    { value: "4,013", label: "URLs in the sitemap", source: "clarixeducation.com/sitemap.xml", asOf: CHECKED },
    { value: "2,239", label: "college profiles", source: "clarixeducation.com sitemap", asOf: CHECKED },
    { value: "1,364", label: "guides published", source: "clarixeducation.com sitemap", asOf: CHECKED },
    { value: "379", label: "course pages", source: "clarixeducation.com sitemap", asOf: CHECKED },
  ],
  statsTitle: "The site, by the numbers",
  rankings: [
    {
      query: "best bca colleges in trivandrum",
      engine: US_INDEX,
      result: "#1 of 9 results",
      status: "checked-found",
      position: 1,
      page: "/blog/clarix-kerala-best-bca-trivandrum",
      checked: CHECKED,
    },
    {
      query: "best bca colleges in calicut",
      engine: US_INDEX,
      result: "#3 of 10 results",
      status: "checked-found",
      position: 3,
      page: "/blog/clarix-kerala-best-bca-calicut",
      checked: CHECKED,
    },
    {
      query: "best bba colleges in trivandrum",
      engine: US_INDEX,
      result: "#3 of 9 results",
      status: "checked-found",
      position: 3,
      page: "/blog/clarix-kerala-best-bba-trivandrum",
      checked: CHECKED,
    },
    {
      query: "best bba colleges in kerala",
      engine: US_INDEX,
      result: "#4 of 9 results",
      status: "checked-found",
      position: 4,
      page: "/blog/clarix-seo-best-bba-colleges-kerala",
      checked: CHECKED,
    },
    {
      query: "best bca colleges in kerala 2026",
      engine: US_INDEX,
      result: "#5 of 9 results",
      status: "checked-found",
      position: 5,
      page: "/blog/clarix-kerala-best-bca-kerala-complete",
      checked: CHECKED,
    },
    {
      query: "best bca colleges in kottayam",
      engine: US_INDEX,
      result: "#5 of 10 results",
      status: "checked-found",
      position: 5,
      page: "/blog/clarix-kerala-best-bca-kottayam",
      checked: CHECKED,
    },
    {
      query: "best bca colleges in thrissur",
      engine: US_INDEX,
      result: "#5 of 10 results",
      status: "checked-found",
      position: 5,
      page: "/blog/clarix-kerala-best-bca-thrissur",
      checked: CHECKED,
    },
    {
      query: "top bca colleges in kochi",
      engine: US_INDEX,
      result: "#5 of 10 results",
      status: "checked-found",
      position: 5,
      page: "/blog/clarix-kerala-best-bca-kochi",
      checked: CHECKED,
    },
    {
      query: "best bpharm colleges in kerala",
      engine: US_INDEX,
      result: "#5 of 9 results",
      status: "checked-found",
      position: 5,
      page: "/blog/clarix-kerala-best-bpharm-kerala",
      checked: CHECKED,
    },
    {
      query: "best bca colleges in kannur",
      engine: US_INDEX,
      result: "#6 of 10 results",
      status: "checked-found",
      position: 6,
      page: "/blog/clarix-kerala-best-bca-kannur",
      checked: CHECKED,
    },
    { query: "best bca colleges in kerala", engine: "Google India", result: REPORTED, status: "reported" },
    { query: "best bca colleges in hyderabad", engine: "Google India", result: REPORTED, status: "reported" },
  ],
  proofTitle: "#1 for “best BCA colleges in Trivandrum”, and top ten for nine more.",
  proofNote:
    "Checked rows are our own search on 28 Sep 2026 across 40+ course-and-city queries, with a US-based web index, not Google India, which differs by city and device. Positions are the order the tool returned. Rankings move daily. Reported rows are what our team has seen on Google, not part of our dated check.",
  cta: {
    eyebrow: "Grow through search",
    // the no-break space (\u00a0) binds the last two words: "search?" never sits alone on the last line
    title: "Want customers to find you when they\u00a0search?",
    lead: "We plan the content, build the site and do the SEO as one team, so the design, the code and the rankings pull in the same direction.",
  },
  related: {
    href: "/case-studies/branding/clarix-education",
    label: "Clarix brand identity case study",
    text: "Where the site's look comes from: the Clarix identity we designed.",
  },
  published: "2026-09-29",
  modified: "2026-09-29",
};

/* ———————————————————————— DiYES International School ———————————————————————— */

/** Date of the live-page reads, Lighthouse run and ad-library snapshot */
const DIYES_CHECKED = "29 Sep 2026";
const DIYES_PAGE = "admission.diyesinternational.edu.in";
/** Stat source label: the bare hostname has no break points and overflows the 2-up stats grid on phones */
const DIYES_SOURCE = "DiYES admissions page";

const diyes: CaseStudy = {
  slug: "diyes",
  name: "DiYES International",
  org: "DiYES International School",
  url: "https://admission.diyesinternational.edu.in/",
  urlLabel: DIYES_PAGE,
  kind: "Client",
  status: "Live",
  tagline: "An admissions page, ads and video for a Cambridge school in Trivandrum",
  oneLiner:
    "The 2026–27 admissions landing page we designed and built for a Cambridge school in Trivandrum, plus the ads and video we run for it.",
  summary:
    "DiYES International School is a Cambridge school in Parassala, Trivandrum, taking children from 18 months to Grade 6. We designed and built its 2026–27 admissions landing page, one page that answers a parent's questions in order and ends in a campus visit or a callback, and we run the marketing around it, from ads to video production. The page can change its headline to match the campaign a parent came from, and every enquiry reaches the admissions team tagged with it.",
  seo: {
    title: "DiYES International: school admissions & ads",
    description:
      "How Marketlube designed and built DiYES International School's admissions landing page in Trivandrum, and runs the ads and short films around it.",
  },
  industry: { label: "Education", slug: "education" },
  services: ["web-development", "performance-marketing", "video-production"],
  markets: ["kerala", "india"],
  facts: [
    { label: "Client", value: "DiYES International School, Parassala, Trivandrum" },
    { label: "Admissions for", value: "2026–27, Toddlers (1.5 years) to Grade 6" },
    { label: "Our work", value: "Landing page, ads and video production" },
    { label: "Stack", value: "Next.js on Vercel, GA4 and Meta Pixel" },
  ],
  color: "#52b788",
  ink: "#0b0d12",
  word: { big: "3", small: "headlines, matched to where parents come from" },
  hero: {
    src: "/case-studies/diyes/diyes-hero-desktop.webp",
    width: 2000,
    height: 1250,
    kind: "screenshot",
    alt: "DiYES International School admissions page: the curriculum took 5 years to build, your child gets it from day one",
    caption: `${DIYES_PAGE}, September 2026`,
    position: "left top",
  },
  heroSide: {
    src: "/case-studies/diyes/diyes-hero-mobile.webp",
    width: 1170,
    height: 2532,
    kind: "screenshot",
    alt: "The DiYES admissions page on a phone, with a Call Now, WhatsApp and Enquire bar",
    caption: "On a phone, with the Call, WhatsApp and Enquire bar",
  },
  cover: {
    src: "/case-studies/diyes/diyes-hero-desktop.webp",
    width: 2000,
    height: 1250,
    kind: "screenshot",
    alt: "DiYES International School admissions landing page on desktop",
    position: "left top",
  },
  chapters: [
    {
      eyebrow: "The school & the parents",
      title: "A new kind of school, explained to parents on a phone.",
      body:
        "DiYES stands for Do-it-Yourself Experiential School. Founded in 2021 in Parassala, on the Kerala–Tamil Nadu border, it pairs Cambridge Early Years, Primary and Lower Secondary with its own DiYES Curriculum, and for 2026–27 it takes children from 18 months to Grade 6.\n\nParents choosing a first school ask the same four things: what will my child learn, can I trust this school, can we get there every day, and how do we see it for ourselves. The page is built for parents arriving from an ad on a phone, so it has to answer all four before they scroll away.",
      points: [
        "Five programmes, from Toddlers (1.5 years) to Grade 6",
        "Families across south Trivandrum and the Tamil Nadu border belt",
        "Every path ends in a campus visit or a counsellor's call",
      ],
      image: {
        src: "/case-studies/diyes/diyes-programs-desktop.webp",
        width: 1600,
        height: 2786,
        kind: "screenshot",
        alt: "The five DiYES programmes on the admissions page, Toddlers to Grade 6, each with its age band and curriculum",
        caption: "Five programmes, each with its age band and curriculum",
        position: "top",
      },
      second: {
        src: "/case-studies/diyes/diyes-programs-mobile.webp",
        width: 1170,
        height: 2532,
        kind: "screenshot",
        alt: "The Toddlers programme card on a phone",
        caption: "A programme card on a phone",
      },
    },
    {
      eyebrow: "The landing page",
      title: "Every question a parent asks, answered in order.",
      body:
        "The page runs like a campus tour. It opens on the school's big idea, a curriculum five years in the making, then shows its Cambridge and STEM.org recognition and why parents choose DiYES. A campus film, the five programmes, real photos of classrooms and activities and a parent on video come next.\n\nThen the practical question every family has: can we get there each morning? An interactive map shows all 11 transport routes, ten buses and a Bolero, from Neyyattinkara and Poovar to Kaliyakkavilai across the border, and a two-tab FAQ answers 34 questions on curriculum, ages and timings.",
      points: [
        "Real campus photography, not stock",
        "A campus film and click-to-load parent videos",
        "A 24-page brochure one tap away",
      ],
      image: {
        src: "/case-studies/diyes/diyes-transport-map-desktop.webp",
        width: 2000,
        height: 1168,
        kind: "screenshot",
        alt: "DiYES admissions page: 11 school transport routes listed beside an interactive map of the Parassala area",
        caption: "11 transport routes on a map parents can zoom into",
      },
      second: {
        src: "/case-studies/diyes/diyes-transport-map-mobile.webp",
        width: 1170,
        height: 2532,
        kind: "screenshot",
        alt: "The DiYES bus-route map on a phone, with the routes as swipeable chips",
        caption: "The map on a phone",
      },
    },
    {
      eyebrow: "Enquiries & tracking",
      title: "Four ways to enquire, and every one of them measured.",
      body:
        "A parent can enquire from an eight-second pop-up, from the campus-film section, from a mid-page banner or from the form at the end, and on phones a Call, WhatsApp and Enquire bar never leaves the screen. Each form asks for the grade first, then a name, email and phone, with dial codes for every country, not just +91. A confirmation replaces the form at once, promising a counsellor's call within 24 hours.\n\nEvery call-to-action tap, including the brochure download, plus every call, WhatsApp tap and pop-up open or close, is tracked in GA4 and the Meta Pixel, and each enquiry is recorded as a lead with its grade and campaign, the same tags the admissions CRM receives with it.",
      points: [
        "Grade, name, email, phone: four fields",
        "Leads tagged with grade and campaign in GA4, Meta and the CRM",
        "Lighthouse: 96 desktop / 67 mobile performance, 100 SEO (our run, 29 Sep 2026)",
      ],
      image: {
        src: "/case-studies/diyes/diyes-popup-form-desktop.webp",
        width: 2000,
        height: 1250,
        kind: "screenshot",
        alt: "DiYES admissions pop-up form with grade buttons, parent name, email and a phone field with a country-code picker",
        caption: "The pop-up form, eight seconds after the page opens",
      },
      second: {
        src: "/case-studies/diyes/diyes-enquiry-form-mobile.webp",
        width: 1170,
        height: 2532,
        kind: "screenshot",
        alt: "The Check Seat Availability form on a phone",
        caption: "The final form on a phone",
      },
    },
    {
      eyebrow: "Ads",
      title: "Ads for each age group, and a page that can match them.",
      body:
        "We run DiYES's ads, and the landing page is built for them. A link tagged for the early-years campaign opens on “The first 5 years shape the next 50”, a Grade 1–5 link opens on “Future-ready by design”, and each pre-selects the matching grade in the form, so a parent from an early-years ad can land on the promise that ad made, and the enquiry reaches the CRM with the campaign it came from.\n\nIn Meta's public Ad Library on 29 Sep 2026, DiYES's ads were almost all short vertical films, in English and, from late September, Malayalam: parent testimonials, toddler admissions, coding in Grades 1 to 5 and learning beyond textbooks. Google's Ads Transparency Center lists search ads for school tours and admissions that point to the same page.",
      points: [
        "Headline and grade matched to the campaign link",
        "DiYES's Meta ads: short videos in English and Malayalam",
        "DiYES's Google Search ads link to the same page",
      ],
      image: {
        src: "/case-studies/diyes/diyes-hero-variant-early-years-desktop.webp",
        width: 2000,
        height: 1250,
        kind: "screenshot",
        alt: "The early-years version of the DiYES hero: the first 5 years shape the next 50",
        caption: "What a parent from an early-years ad sees",
      },
      second: {
        src: "/case-studies/diyes/diyes-hero-variant-primary-desktop.webp",
        width: 2000,
        height: 1250,
        kind: "screenshot",
        alt: "The Grade 1–5 version of the DiYES hero: future-ready by design",
        caption: "The Grade 1–5 version",
      },
    },
    {
      eyebrow: "Video",
      title: "Short films for a school you have to see to understand.",
      body:
        "An experiential school is easier to show than to describe, so film carries the campaigns, and video production is part of our work for DiYES.\n\nThe same stories run beyond the ads, in DiYES's Instagram reels and its Google Business Profile posts, so a parent hears one message wherever they meet the school.",
      tile: { big: "9:16", small: "Short vertical films, in English and Malayalam" },
    },
    {
      eyebrow: "What's next",
      title: "The 2026–27 intake is still open, so the work goes on.",
      body:
        "With final seats still open for 2026–27, the campaigns are still moving: a wave of new ads went live in September, including Malayalam versions. The page's campaign versions mean a new audience needs a new headline, not a new page.\n\nThe numbers that matter here are enquiries and campus visits by campaign, which is why every enquiry reaches the CRM tagged with the campaign it came from. Those numbers are the school's own, so they stay with DiYES.",
    },
  ],
  features: {
    title: "What the page does",
    groups: [
      {
        title: "Enquiries",
        items: [
          "Four enquiry points, including an eight-second pop-up",
          "A grade-first form with dial codes for every country",
          "Call, WhatsApp and Enquire bar on phones",
          "Instant confirmation with a 24-hour callback promise",
        ],
      },
      {
        title: "Campaigns & tracking",
        items: [
          "Three hero versions keyed to the campaign link",
          "The matching grade pre-selected in every form",
          "Campaign and grade sent to the CRM with each enquiry",
          "CTA taps, calls, WhatsApp, pop-ups and leads in GA4 and Meta",
        ],
      },
      {
        title: "Content & build",
        items: [
          "Five programme cards, Toddlers to Grade 6",
          "An interactive map of 11 transport routes",
          "34 FAQ answers and a brochure download",
          "Next.js on Vercel, with click-to-load videos",
        ],
      },
    ],
  },
  stats: [
    { value: "4", label: "places to enquire on one page", source: DIYES_SOURCE, asOf: DIYES_CHECKED },
    { value: "11", label: "school transport routes on an interactive map", source: DIYES_SOURCE, asOf: DIYES_CHECKED },
    { value: "34", label: "FAQ answers for parents", source: DIYES_SOURCE, asOf: DIYES_CHECKED },
    { value: "96", label: "Lighthouse performance, desktop (mobile: 67)", source: "Lighthouse 13.5, our run", asOf: DIYES_CHECKED },
  ],
  statsTitle: "The page, by the numbers",
  rankings: [],
  proofTitle: "Built to turn an ad tap into a campus visit.",
  proofNote:
    "Counts are read from the live page on 29 Sep 2026. The Lighthouse scores are our own desktop and mobile runs that day and vary between runs. Ads are described from Meta's Ad Library and Google's Ads Transparency Center, checked the same day. We don't publish DiYES's enquiry or admission numbers, and claims on the page are the school's own, not our results.",
  cta: {
    eyebrow: "Admissions season",
    title: "Filling seats for your next intake?",
    lead: "We build the admissions page, run the ads and make the films that point parents to it, as one team in Calicut. Tell us about your school and we'll show you the plan.",
  },
  published: "2026-09-29",
  modified: "2026-09-29",
};

/* ———————————————————————— ReelsBuddy ———————————————————————— */

const reelsbuddy: CaseStudy = {
  slug: "reelsbuddy",
  name: "ReelsBuddy",
  // Trading name as quoted on reelsbuddy.co.in's footer; "ReelsBuddy" everywhere else
  org: "Reelsbuddy Studios",
  url: "https://reelsbuddy.co.in",
  urlLabel: "reelsbuddy.co.in",
  kind: "Product",
  status: "Live",
  tagline: "Self-described as Kerala's biggest video production agency by volume: 500+ videos a month, from ₹1,999",
  oneLiner:
    "ReelsBuddy, which calls itself Kerala's biggest video production agency by volume: 500+ videos a month (its own figure), from ₹1,999 a video. Our own brand, run end to end on the ERP we built.",
  summary:
    "ReelsBuddy is Marketlube's own video production brand. It makes 500+ videos a month (its own figure) and keeps the price affordable: from ₹1,999 a video for shoot and edit, with 50+ presenters to choose from, Sony FX3 and Cinema Line cameras and lenses, and professional editors. We built its entire ERP: leads & sales CRM, production board, accounts, HR & hiring, and reports.",
  seo: {
    title: "ReelsBuddy: Kerala video production + ERP",
    description:
      "ReelsBuddy, which calls itself Kerala's biggest video production agency by volume: 500+ videos a month (its own figure) from ₹1,999, on an ERP we built.",
  },
  industry: { label: "Video & content production" },
  services: ["video-production", "crm-development", "web-development", "seo"],
  markets: ["kerala", "uae"],
  facts: [
    { label: "Company", value: "ReelsBuddy, a Marketlube company" },
    { label: "Output", value: "500+ videos a month" },
    { label: "Pricing", value: "From ₹1,999 a video, shoot + edit" },
    { label: "Presenters", value: "50+, in Malayalam, English and Hindi" },
    { label: "Kit", value: "Sony FX3 and Cinema Line cameras and lenses" },
    { label: "Based at", value: "HiLITE Business Park, Calicut" },
  ],
  color: "#ffd23f",
  ink: "#0b0d12",
  word: { big: "500+", small: "videos a month, from ₹1,999 each" },
  hero: {
    src: "/case-studies/reelsbuddy/site-home-hero-desktop.webp",
    width: 2000,
    height: 1250,
    kind: "screenshot",
    alt: "ReelsBuddy homepage: best reel creation agency in Kerala, with a strip of vertical client reels",
    caption: "reelsbuddy.co.in, September 2026",
  },
  heroSide: {
    src: "/case-studies/reelsbuddy/site-home-hero-mobile.webp",
    width: 1170,
    height: 2532,
    kind: "screenshot",
    alt: "ReelsBuddy homepage on a phone",
    caption: "The homepage on a phone",
  },
  cover: {
    src: "/case-studies/reelsbuddy/projects-board.webp",
    width: 2288,
    height: 1806,
    kind: "screenshot",
    alt: "ReelsBuddy production board with scripting, shooting and editing lanes",
  },
  chapters: [
    {
      eyebrow: "The volume",
      title: "Built for volume: 500+ videos a month.",
      body:
        "ReelsBuddy makes 500+ videos a month for Kerala businesses (its own figure). The price stays affordable, on a fixed public menu instead of day rates and proposals.\n\nShoot and edit starts at ₹1,999 a video, a paid presenter at ₹2,999 and premium at ₹4,999, each card with sample reels and a WhatsApp button to book. Other agencies can buy raw footage from ₹999.",
      image: {
        src: "/case-studies/reelsbuddy/site-pricing-desktop.webp",
        width: 2000,
        height: 1482,
        kind: "screenshot",
        alt: "ReelsBuddy pricing: four fixed-price packages, each with sample reels",
        caption: "The public price menu on reelsbuddy.co.in",
        position: "top",
      },
      second: {
        src: "/case-studies/reelsbuddy/site-pricing-mobile.webp",
        width: 1170,
        height: 2532,
        kind: "screenshot",
        alt: "ReelsBuddy pricing cards on a phone with Talk to Sales buttons",
        caption: "Pricing on a phone",
      },
    },
    {
      eyebrow: "The production line",
      title: "50+ presenters, cinema cameras, professional editors.",
      body:
        "Volume only works if the quality holds. Clients pick from 50+ presenters, videos are shot on Sony FX3 and Sony Cinema Line cameras and lenses, and professional editors cut them. The studio is ReelsBuddy's own, at HiLITE Business Park, Calicut.\n\nReelsBuddy quotes 48-hour delivery, and every video moves through the same script, shoot and edit board in the ERP we built.",
      tile: { big: "50+", small: "presenters to choose from, in Malayalam, English and Hindi" },
    },
    {
      eyebrow: "Search",
      title: "Built to be found for “best reel creation agency in Kerala”.",
      body:
        "The homepage is built around one search. Its title, H1, meta description and local-business schema all target “best reel creation agency in Kerala”, with Calicut and Kochi variants, opening hours and the HiLITE Business Park address. Our team reports it ranking for that search on Google.",
      image: {
        src: "/case-studies/reelsbuddy/site-offers-presenters-desktop.webp",
        width: 2000,
        height: 811,
        kind: "screenshot",
        alt: "ReelsBuddy offers: pick your presenters, first video offer from ₹1,999, agency raw footage from ₹999",
        caption: "Productised offers: presenters, a first-video offer and raw footage for agencies",
      },
    },
    {
      eyebrow: "From the house of Marketlube",
      title: "Our own brand, and it says so.",
      body:
        "ReelsBuddy is a Marketlube company. Every page of reelsbuddy.co.in ends with “© 2026 Reelsbuddy Studios… A Marketlube Company” and a link back to us, and it shares our building and our habit of measuring everything.\n\nSpreadsheets can't run 500+ videos a month, so we built ReelsBuddy its entire ERP.",
      image: {
        src: "/case-studies/reelsbuddy/site-footer-marketlube-company-desktop.webp",
        width: 2000,
        height: 881,
        kind: "screenshot",
        alt: "ReelsBuddy footer crediting it as a Marketlube company, with a link to the parent company's website",
        caption: "The footer: “A Marketlube Company”",
      },
    },
  ],
  tools: {
    eyebrow: "Built by Marketlube",
    nav: "ERP",
    title: "The ERP we built to run it.",
    intro:
      "Marketlube built ReelsBuddy's entire ERP: leads & sales CRM, production board, accounts, HR & hiring, and reports, in one phone-first web app. At 500+ videos a month, spreadsheets couldn't keep up with the leads, advances, balances, scripts, shoots and edits. Now every one of them, with every file, hire and attendance mark, lives in one place.",
    note: "Screens from the live ERP, September 2026. Client, staff and candidate names are blurred.",
    items: [
      {
        module: "Leads & sales CRM",
        title: "Every lead, quote, advance and balance in one list.",
        body:
          "Status, priority, sales team, source, package and videos per client, with one-tap calls and a fast “new sales entry” for walk-ins. Live tiles keep this period's numbers apart from balances owed today, and tooltips explain how each figure is counted.",
        points: ["Quotations builder", "Balance-pending and my-leads views", "Needs-attention queue"],
        image: {
          src: "/case-studies/reelsbuddy/leads.webp",
          width: 2400,
          height: 1313,
          kind: "screenshot",
          alt: "ReelsBuddy Leads CRM: KPI tiles above a lead list with status, priority, sales team, package and videos",
        },
        stat: { value: "5,408", label: "leads handled" },
        color: "#ffd23f",
      },
      {
        module: "Production board",
        title: "Script, shoot, edit: one card per video.",
        body:
          "Every sold video becomes a card with an auto job ID, its deadline, the presenter and the payment still due, so production and collections never drift apart. Teams filter by writer, shooter, editor or presenter and drag cards across stages.",
        points: ["Scripting → Shooting → Editing lanes", "Overdue and days-left flags", "Files library and archives"],
        image: {
          src: "/case-studies/reelsbuddy/projects-board.webp",
          width: 2288,
          height: 1806,
          kind: "screenshot",
          alt: "ReelsBuddy production board: scripting lane with pending, writing and script done columns of job cards",
        },
        stat: { value: "423", label: "cards on the live board" },
        color: "#4cc9ff",
      },
      {
        module: "HR & hiring",
        title: "Hiring for five roles without a spreadsheet.",
        body:
          "Public application links per role feed one pipeline with experience, availability, expected pay, portfolio and one-tap call or WhatsApp. Roles, hiring analytics and daily attendance live alongside.",
        points: ["Application links per role", "Assessment and progress tracking", "Attendance check-in"],
        image: {
          src: "/case-studies/reelsbuddy/hiring.webp",
          width: 2400,
          height: 1287,
          kind: "screenshot",
          alt: "ReelsBuddy hiring pipeline: candidates by role, experience, assessment, progress and availability",
        },
        stat: { value: "706", label: "job applications" },
        color: "#ff5b4a",
      },
      {
        module: "Reports",
        title: "Reports that compare like with like.",
        body:
          "Daily, weekly and monthly views compare the same days of the previous period, with notes on how every number is counted, day-by-day and 12-month charts, and an export for the accountant.",
        points: ["Like-for-like period deltas", "Balances counted from the advance date", "Export to PDF or sheet"],
        image: {
          src: "/case-studies/reelsbuddy/reports.webp",
          width: 2400,
          height: 1087,
          kind: "screenshot",
          alt: "ReelsBuddy sales report for 1–28 Sep 2026: period comparison tiles including 389 videos sold, a balances panel and a day-by-day chart",
        },
        stat: { value: "389", label: "videos sold, 1–28 Sep 2026" },
        color: "#f1ece2",
      },
    ],
  },
  features: {
    title: "Also inside the ERP",
    groups: [
      {
        title: "Accounts",
        items: [
          "A ledger of every entry, with receipts",
          "Expenses, transfers and loans",
          "Budget planner and daily report",
        ],
      },
      {
        title: "Settings",
        items: [
          "Package and presenter catalogues",
          "Configurable statuses and teams",
          "Users, roles and permissions",
        ],
      },
      {
        title: "Everywhere",
        items: [
          "One date bar: today to financial year",
          "Share links and WhatsApp-ready summaries",
          "Installable, phone-first web app",
        ],
      },
    ],
  },
  stats: [
    { value: "500+", label: "videos produced a month", source: "ReelsBuddy", asOf: "Sep 2026" },
    { value: "50+", label: "presenters to choose from", source: "ReelsBuddy", asOf: "Sep 2026" },
    { value: "₹1,999", label: "starting price per video, shoot + edit", source: "reelsbuddy.co.in pricing", asOf: CHECKED },
    { value: "5,408", label: "leads handled, all time", source: "ReelsBuddy ERP · Leads", asOf: CHECKED },
    { value: "389", label: "videos sold, 1–28 Sep 2026", source: "ReelsBuddy ERP · Sales reports", asOf: CHECKED },
    { value: "3,775", label: "videos on sold deals, all time", source: "ReelsBuddy ERP · Leads", asOf: CHECKED },
    { value: "423", label: "cards on the live production board", source: "ReelsBuddy ERP · Projects", asOf: CHECKED },
    { value: "706", label: "job applications", source: "ReelsBuddy ERP · Hiring", asOf: CHECKED },
  ],
  statsTitle: "ReelsBuddy's own figures, then counts read from the ERP's dashboards",
  rankings: [
    {
      query: "best reel creation agency in kerala",
      engine: "Google India",
      result: REPORTED,
      status: "reported",
      note: "The homepage title, H1, description and schema all target this search (checked 28 Sep 2026).",
    },
  ],
  proofTitle: "Busy enough to need its own ERP.",
  proofNote:
    "“500+ videos a month” (the only basis for ReelsBuddy's own “biggest by volume” description; we have not compared it with other agencies' output) and “50+ presenters” are ReelsBuddy's own figures; ₹1,999 is from its public menu. The other counts are read from the ERP's dashboards on 28 Sep 2026: “389” counts only videos on deals sold 1–28 Sep, and “3,775” every video on a sold deal, all time; “423” counts only the cards on the live production board that day. The ranking is reported by our team, not part of our dated check. Rankings move daily.",
  cta: {
    eyebrow: "Outgrown spreadsheets?",
    title: "Want an ERP like this for your business?",
    lead: "We build ERPs, CRMs and internal tools for teams that have outgrown spreadsheets, designed for phones and built around how you already work.",
  },
  published: "2026-09-29",
  modified: "2026-09-29",
};

/* ———————————————————————— ZAJEL (UAE, in progress) ———————————————————————— */

const zajel: CaseStudy = {
  slug: "zajel",
  // no written permission yet (PENDING #25): hidden on the live site, noindex everywhere
  zajelPermission: false,
  name: "ZAJEL",
  org: "ZAJEL Courier Services",
  url: "https://zajel.com",
  urlLabel: "zajel.com",
  kind: "Client",
  status: "In progress",
  tagline: "Rebuilding a UAE courier's digital front door",
  oneLiner:
    "Website, SEO, brand, AI video, IT support and a customs clearance portal design for ZAJEL, a Dubai courier since 2008. Work in progress.",
  summary:
    "ZAJEL has moved documents and parcels across the UAE since 2008, from express courier and freight to government services such as customs clearance and attestation (as described on zajel.com). We're working with the ZAJEL team on six workstreams at once. The project is being finalised, so this page describes the work, not results.",
  seo: {
    title: "ZAJEL (UAE): website, SEO & customs portal",
    description:
      "Work in progress with ZAJEL, a Dubai courier since 2008: a bilingual website, SEO, brand, AI video, IT support and a customs clearance portal design.",
  },
  industry: { label: "Logistics & courier" },
  services: ["web-development", "seo", "branding", "video-production", "ui-ux-design"],
  markets: ["uae"],
  facts: [
    { label: "Client", value: "ZAJEL Courier Services, Dubai" },
    { label: "Operating since", value: "2008 (per ZAJEL)" },
    { label: "Offices listed", value: "Dubai, Abu Dhabi and Al Ain" },
    { label: "Status", value: "In progress, being finalised" },
  ],
  color: "#ff6b2c",
  ink: "#0b0d12",
  word: { big: "UAE", small: "six workstreams, one partner" },
  // Unsplash: Nick Fewings — placeholder, replace with real photo
  hero: {
    src: "https://images.unsplash.com/photo-1579524655638-351438cb80d2",
    kind: "photo",
    alt: "Dhows and abras on Dubai Creek with Bur Dubai behind",
    caption: "Dubai Creek, UAE. Photo: Nick Fewings, Unsplash",
  },
  // Unsplash: Jef Galas — placeholder, replace with real photo
  heroSide: {
    src: "https://images.unsplash.com/photo-1772990897658-cee32540f47b",
    kind: "photo",
    alt: "A wooden dhow moored at the Deira wharf at sunset",
    caption: "Dhow Wharfage, Deira. Photo: Jef Galas, Unsplash",
    position: "center",
  },
  // Unsplash: Nick Fewings — placeholder, replace with real photo
  cover: {
    src: "https://images.unsplash.com/photo-1579524655638-351438cb80d2",
    kind: "photo",
    alt: "Dhows on Dubai Creek",
  },
  chapters: [
    {
      eyebrow: "Website",
      title: "Rebuilding zajel.com in English and Arabic.",
      body:
        "We're rebuilding the site around what people come to do: track a shipment, book a pickup, get a quote or clear goods through customs. English and Arabic get their own pages with proper right-to-left layouts, and every service and office gets a clear page of its own.",
      points: [
        "Information architecture and UX wireframes",
        "A UI design system for English and Arabic",
        "Content structure, development and launch plan",
      ],
      tile: { big: "EN · ع", small: "English and Arabic, built together" },
    },
    {
      eyebrow: "Customs clearance portal",
      title: "Designing the tool customs clients live in.",
      body:
        "Customs clearance runs on documents, codes and deadlines. We're designing a portal where clients submit shipments and declarations, upload documents against a checklist, see duty and VAT estimates before they pay, and follow every step from filing to release, with role-based access for their team and ZAJEL's agents, in English and Arabic.",
      points: [
        "Service blueprint and UX flows",
        "Document checklists per declaration type",
        "Transparent duty and VAT estimates",
        "Status timeline from draft to delivered",
      ],
      // PRACTICES §5.2: concepts never ship to the live site (same rule as
      // services/_components/looks.ts). Review copy and previews keep the
      // labelled concept screen; marketlube.in shows a flat word tile.
      ...(IS_LIVE ? { tile: { big: "Portal", small: "Customs clearance, in design" } } : { concept: "customs-portal" as const }),
    },
    {
      eyebrow: "SEO",
      title: "Answering the searches ZAJEL's customers already make.",
      body:
        "People already search for ZAJEL tracking, customs clearance and document delivery, and many of those answers live on third-party sites. We're building the foundation, from sitemaps and separate Arabic URLs to structured data and service content, so the answers come from ZAJEL itself. No rankings claimed yet.",
      compact: true,
      // Unsplash: Jakub Klucký — placeholder, replace with real photo
      image: {
        src: "https://images.unsplash.com/photo-1770982400725-825fe938c830",
        kind: "photo",
        alt: "Aerial view of a Sheikh Zayed Road interchange with Dubai towers",
        caption: "Sheikh Zayed Road, Dubai. Photo: Jakub Klucký, Unsplash",
      },
    },
    {
      eyebrow: "Branding",
      title: "One company at every touchpoint.",
      body:
        "ZAJEL's name has been on UAE streets since 2008. We're shaping how the brand shows up across the website, the portal, social and video, so every touchpoint looks and sounds like one company.",
      compact: true,
      // Unsplash: Big Dodzy — placeholder, replace with real photo
      image: {
        src: "https://images.unsplash.com/photo-1647702504702-6b3dc40eafe5",
        kind: "photo",
        alt: "A white van driving past tall buildings in Business Bay, Dubai",
        caption: "Business Bay, Dubai. Photo: Big Dodzy, Unsplash",
      },
    },
    {
      eyebrow: "AI video",
      title: "Films that explain a service faster than a brochure.",
      body:
        "We're producing short AI-assisted videos about ZAJEL's services. Each film will be labelled as AI-made when it's published here, alongside the approved final cut.",
      compact: true,
      // Unsplash: Muhammed Sultan Ali — placeholder, replace with real photo
      image: {
        src: "https://images.unsplash.com/photo-1776958183865-9ccc51cb8459",
        kind: "photo",
        alt: "A highway through the Hajar mountains near Khor Fakkan with UAE flags",
        caption: "Khor Fakkan, Sharjah. Photo: Muhammed Sultan Ali, Unsplash",
      },
    },
    {
      eyebrow: "IT support",
      title: "Day-to-day IT, on UAE hours.",
      body:
        "We support ZAJEL's team with day-to-day IT, working UAE hours from our Calicut office, so the systems behind the website and the portal stay looked after.",
      compact: true,
      // Unsplash: Valentin Lacoste — placeholder, replace with real photo
      image: {
        src: "https://images.unsplash.com/photo-1785682117346-4b114502e9b8",
        kind: "photo",
        alt: "A technician's hands testing a server rack",
        caption: "Illustrative. Photo: Valentin Lacoste, Unsplash",
      },
    },
  ],
  rankings: [],
  proofNote:
    "This engagement is being finalised. We'll add screens, films and numbers once ZAJEL signs them off; until then this page describes the work, not results. Facts about ZAJEL come from zajel.com. Photos are stock images of UAE places from Unsplash, captioned by place; none of them is ZAJEL's work.",
  presence: {
    title: "A Kerala team, on UAE time.",
    body:
      "Calicut is 90 minutes ahead of Dubai, so our working day overlaps yours almost completely. We design English and Arabic together, fly in for kick-offs and launches, and keep marketing, design and technology in one team, so the website, search, brand and portal don't drift apart.",
    points: [
      "A 10 am call in Business Bay is 11:30 am in Calicut",
      "No borrowed Dubai address: we travel for kick-offs and shoots",
    ],
    work: [
      {
        title: "Tea Today",
        line: "Bilingual identity and packaging for a Gulf tea café",
        href: "/work/tea-today-brand-identity",
        media: "teaSign",
      },
      {
        title: "Tailor on Wheels",
        line: "Social campaign for a UAE doorstep-tailoring service",
        href: "/work/tailor-on-wheels-social",
        media: "socialTailor",
      },
    ],
  },
  cta: {
    eyebrow: "Working in the UAE?",
    title: "Running operations in the UAE? Let's talk.",
    lead: "Websites, portals and growth plans in English and Arabic, on your hours. Tell us what you're building and we'll show you how we'd approach it.",
  },
  noindex: true,
  published: "2026-09-29",
  modified: "2026-09-29",
};

/* ———————————————————————— TasHeel Moral Academy (Instagram growth) ———————————————————————— */

/** Date of the public follower / like reads (Instagram logged-out data, Social Blade) */
const IG_CHECKED = "29 Sep 2026";
const OUR_TEAM = "Reported by our team";

const tasheel: CaseStudy = {
  slug: "tasheel-moral-academy",
  name: "TasHeel Moral Academy",
  org: "TasHeel International Moral Academy",
  url: "https://www.instagram.com/tasheelmoralacademy/",
  urlLabel: "@tasheelmoralacademy",
  kind: "Client",
  status: "Live",
  tagline: "Instagram growth for an online madrasa, built on Malayalam reels",
  oneLiner:
    "Instagram growth for an online Quran and Arabic academy, on Malayalam story reels and presenter talks: 39,064 followers on 29 Sep 2026.",
  summary:
    "TasHeel International Moral Academy teaches Quran, Arabic and Islamic studies online, in English and Malayalam, to families in Kerala and around the world. The account grew on reels: Malayalam stories from Islamic history and presenter-led talks, and ReelsBuddy, our video production brand, shot presenter reels for it. Our team reports the account at about 300 followers when we started, grown organically with no paid follower campaigns; on 29 Sep 2026 Instagram's public profile data showed 39,064.",
  seo: {
    title: "TasHeel Moral Academy: Instagram growth",
    description:
      "Instagram growth for TasHeel Moral Academy, an online Quran and Arabic academy: Malayalam story reels, presenter talks and 39,064 followers (Sep 2026).",
  },
  industry: { label: "Education", slug: "education" },
  services: ["social-media-marketing", "video-production"],
  markets: ["kerala", "india"],
  facts: [
    { label: "Client", value: "TasHeel International Moral Academy, online" },
    { label: "Teaches", value: "Quran, Arabic and Islamic studies, one-to-one and in groups" },
    { label: "Languages", value: "English and Malayalam" },
    { label: "Our work", value: "Instagram growth, with presenter reels shot by ReelsBuddy" },
  ],
  color: "#280cf2",
  ink: "#ffffff",
  word: { big: "39K", small: "Instagram followers on 29 Sep 2026" },
  hero: {
    src: "/case-studies/tasheel-moral-academy/ig-profile-header-mobile-wide.webp",
    width: 1360,
    height: 850,
    kind: "screenshot",
    alt: "Instagram profile of @tasheelmoralacademy with a blue tick: TasHeel International Moral Academy, 39K followers, bio “Explore the Beauty of Virtual Madrasa”",
    caption: `Instagram, ${IG_CHECKED}`,
    position: "center",
  },
  heroSide: {
    src: "/case-studies/tasheel-moral-academy/ig-profile-grid-mobile.webp",
    width: 1003,
    height: 2000,
    kind: "screenshot",
    alt: "The academy's Instagram grid: Malayalam story reels from Islamic history, festival posters and a presenter reel",
    caption: "The grid that day, children's faces blurred",
    position: "bottom",
  },
  cover: {
    src: "/case-studies/tasheel-moral-academy/ig-profile-header-mobile-card-wide.webp",
    width: 1320,
    height: 1200,
    kind: "screenshot",
    alt: "TasHeel Moral Academy's Instagram profile with 39K followers",
    position: "center",
  },
  chapters: [
    {
      eyebrow: "The academy",
      title: "A virtual madrasa, and an Instagram almost nobody saw.",
      body:
        "TasHeel International Moral Academy teaches Quran recitation, memorisation and tajweed, Arabic and Islamic studies online, one-to-one or in groups. It teaches in Malayalam as well as English, so its audience is Malayali families in Kerala and abroad; a 2025 poster even advertised a European batch.\n\nOur team reports the account at about 300 followers when we started. The public record fits a small audience: the three course posters pinned in February 2025 still have three likes each.",
      points: [
        "Quran, madrasa, Arabic foundation and Islamic lifestyle batches",
        "One-to-one and group classes, plus weekend batches",
        "About 300 followers at the start, as our team reports it",
      ],
      tile: { big: "EN · മ", small: "Classes in English and Malayalam, online, for families anywhere" },
    },
    {
      eyebrow: "The strategy",
      title: "Reels first, in the language the audience thinks in.",
      body:
        "A poster tells people a course exists; it rarely makes anyone follow. So reels sit at the centre, in Malayalam, and each one gives people a reason to come back: a story worth finishing or a talk worth sharing.\n\nFour pillars carry the feed: stories from Islamic history told like short films, a presenter explaining faith and character in plain Malayalam, branded posters for courses and festivals, and story highlights that make followers feel part of the academy.",
      points: [
        "Islamic-history story reels with bold Malayalam captions",
        "Presenter-led talks from a studio set",
        "Course and festival posters in the academy's navy and gold",
        "Highlights for updates, quizzes, best performers and values",
      ],
      image: {
        src: "/case-studies/tasheel-moral-academy/ig-profile-desktop-header.webp",
        width: 1900,
        height: 830,
        kind: "screenshot",
        alt: "TasHeel Moral Academy on Instagram, desktop: 39K followers, a blue tick, the bio, the website link and six highlights: Updates, Best Performers, Quiz, Features, Values and Kit",
        caption: `Six highlights: updates, best performers, quizzes, features, values and the student kit. Instagram, ${IG_CHECKED}`,
        position: "left center",
      },
    },
    {
      eyebrow: "The reels",
      title: "Stories from Islamic history, told in under a minute.",
      body:
        "The reels that travel furthest retell stories from Islamic history in Malayalam: the Prophet returning the key of the Kaaba, Abu Bakr, Mus'ab ibn Umair, the drought of Makkah, the believing beautician in Pharaoh's palace. Each opens on a painterly scene and one bold Malayalam line. The painterly visuals are AI-generated; Instagram labels the most-liked one as AI content.\n\nThe presenter reels are filmed for real, on a studio set with coloured light and moving Malayalam captions. ReelsBuddy, our video production brand, shot and edited presenter reels for the academy; its public sample reel for the academy, uploaded in January 2026, shows the same presenter and set as a reel on the grid.",
      points: [
        "Malayalam first, with English alongside",
        "AI-generated story visuals",
        "ReelsBuddy shot and edited presenter reels for the academy",
      ],
      image: {
        src: "/case-studies/tasheel-moral-academy/ig-grid-reels-2026-09-29.webp",
        width: 1003,
        height: 889,
        kind: "screenshot",
        alt: "Six posts on the academy's grid: a Dhul-Hijjah reel over a crowd of pilgrims at the Kaaba, painterly story reels of Pharaoh's palace, a doorway, an old man and the drought of Makkah with Malayalam captions, and an Eid poster with children blurred",
        caption: "Story reels on the grid, seen on 29 Sep 2026; children's faces blurred",
      },
      second: {
        src: "/case-studies/tasheel-moral-academy/reelsbuddy-presenter-reel-frame.webp",
        width: 1080,
        height: 1920,
        kind: "screenshot",
        alt: "A frame from a presenter reel: an adult presenter on a dark studio set with a Malayalam caption",
        caption: "a presenter reel shot by ReelsBuddy",
      },
    },
    {
      eyebrow: "Results",
      title: "39,064 followers, and a reel liked more times than that.",
      body:
        "On 29 Sep 2026 Instagram's public profile data showed 39,064 followers for @tasheelmoralacademy, which Instagram rounds to 39K, and Social Blade showed the same count that morning. No public archive holds the account's early follower count, so the starting figure of about 300 is our team's.\n\nThe public like counts show which posts travelled. One story reel, posted on 2 April 2026, had 52,742 likes and 444 comments, more likes than the account has followers, so it was seen well beyond them. Other story reels from December 2025 to March 2026 drew 828 to 1,930 likes each; static posters and greetings drew 3 to 11.",
      points: [
        "39,064 followers on 29 Sep 2026: Instagram, matched by Social Blade",
        "52,742 likes and 444 comments on one story reel",
        "Posters and greetings: 3 to 11 likes each",
      ],
      image: {
        src: "/case-studies/tasheel-moral-academy/ig-reel-viral-2026-04-02.webp",
        width: 1362,
        height: 1215,
        kind: "screenshot",
        alt: "A Malayalam story reel on Instagram, labelled AI content, about a believing beautician in Pharaoh's palace: 52.7K likes and 444 comments, posted on 2 April",
        caption: `The beautician in Pharaoh's palace: 52.7K likes by ${IG_CHECKED}. The child's face and the commenter are blurred`,
      },
    },
    {
      eyebrow: "What's next",
      title: "Turning an audience into enrolments.",
      body:
        "Followers are the start, not the goal. The step that would count next is linking the audience to admissions: course reels that point to a batch with open seats, and highlights that answer a parent's questions before they message.\n\nWe'll publish enquiry or enrolment figures only when the academy approves them, with their source and date.",
    },
  ],
  stats: [
    { value: "39,064", label: "Instagram followers", source: "Instagram profile data · Social Blade", asOf: IG_CHECKED },
    { value: "52,742", label: "likes on one Malayalam story reel", source: "Instagram, reel of 2 Apr 2026", asOf: IG_CHECKED },
    { value: "82", label: "posts on the account", source: "Instagram profile", asOf: IG_CHECKED },
    { value: "≈300", label: "followers at the start, as our team reports it", source: OUR_TEAM, asOf: "no public archive" },
  ],
  statsTitle: "Public counts first, then what our team reports",
  rankings: [],
  proofTitle: "39,064 followers, grown on Malayalam reels.",
  proofNote:
    "Follower, post and like counts are public figures read on 29 Sep 2026 around 10:10 IST: the exact follower count from Instagram's logged-out profile data (Instagram shows 39K), matched by Social Blade. No public archive holds the account's history, so the starting count of about 300 and the growth being organic, with no paid follower campaigns, are reported by our team. We don't publish enquiry or enrolment numbers, and the academy's own student counts are its figures, not our results.",
  cta: {
    eyebrow: "Grow on Instagram",
    title: "Want an audience that finds you on its own?",
    lead: "We plan the content, make the reels with ReelsBuddy and post on a rhythm people come back for, in Malayalam and English. Tell us about your brand and we'll show you the plan.",
  },
  published: "2026-09-29",
  modified: "2026-09-29",
};

/* ———————————————————————— Willmount (Instagram growth) ———————————————————————— */

const willmount: CaseStudy = {
  slug: "willmount",
  name: "Willmount",
  org: "Willmount Pvt. Ltd.",
  url: "https://www.instagram.com/willmount_/",
  urlLabel: "@willmount_",
  kind: "Client",
  status: "Live",
  tagline: "Instagram growth for experiential stays in Kerala's hills",
  oneLiner:
    "Instagram growth for a Kerala stays brand, with story-led posts that sell the view first, and 119,416 followers on 29 Sep 2026.",
  summary:
    "Willmount runs experiential stays in Kerala's hills: wooden cabins near Munnar; Willmount Geodesic Domes in Vagamon, billed as Kerala's first geodesic dome stay; and a villa in Wayanad. We shaped its Instagram around the places and the feeling of being there, with seasonal offers kept in view. Our team reports growing the account by more than 50,000 followers organically, with bookings for the properties rising alongside; on 29 Sep 2026 Instagram's public profile data showed 119,416 followers.",
  seo: {
    title: "Willmount: Instagram growth for Kerala stays",
    description:
      "Instagram growth for Willmount's hill stays in Munnar, Vagamon and Wayanad: story-led posts that sell the view, and 119,416 followers (Sep 2026).",
  },
  industry: { label: "Hotels & Tourism", slug: "hotels-tourism" },
  services: ["social-media-marketing"],
  markets: ["kerala"],
  facts: [
    { label: "Client", value: "Willmount, Kochi, founded in 2018" },
    { label: "Stays", value: "Cabin Homes, Munnar · Geodesic Domes, Vagamon · Glen, Wayanad" },
    { label: "Bookings", value: "Direct online and on WhatsApp, plus travel sites" },
    { label: "Our work", value: "Instagram growth: strategy, post design and copy" },
  ],
  color: "#ff5b4a",
  ink: "#0b0d12",
  word: { big: "119K", small: "Instagram followers on 29 Sep 2026" },
  hero: {
    src: "/case-studies/willmount/willmount-ig-profile-header-2026-09-29-wide.webp",
    width: 1270,
    height: 794,
    kind: "screenshot",
    alt: "Instagram profile of @willmount_ on 29 Sep 2026: Willmount, 119K followers, 27 following, bio “You belong here!”",
    caption: `Instagram, ${IG_CHECKED}`,
    position: "center",
  },
  heroSide: {
    src: "/case-studies/willmount/willmount-our-grid-2025-01-tiles.webp",
    width: 538,
    height: 794,
    kind: "screenshot",
    alt: "Six posts from the Willmount grid we designed: the Anjuruli sunset, domes in the forest from above, a Vagamon getaway, a winter offer at 15% off bookings, a traveller on a hilltop and a summer retreat at 10% off",
    caption: "Posts we designed, on a profile screenshot uploaded on 28 Jan 2025",
    position: "center",
  },
  cover: {
    src: "/case-studies/willmount/willmount-our-grid-2025-01.webp",
    width: 1080,
    height: 1080,
    kind: "screenshot",
    alt: "Willmount's Instagram grid designed by Marketlube, on a phone",
    position: "center",
  },
  chapters: [
    {
      eyebrow: "The brand",
      title: "Stays people book for the view, the walk and the company.",
      body:
        "Four friends started Willmount in 2018 with wooden cabins on a cardamom plantation near Munnar. Today it runs three stays: Willmount Cabin Homes in Kallar, Munnar; Willmount Geodesic Domes in Vagamon, billed as Kerala's first geodesic dome stay; and Willmount Glen in Wayanad, with sunset hikes, jeep safaris and campfires around them.\n\nGuests book directly on willmount.com or on WhatsApp, where direct bookings get exclusive offers, or through travel sites such as MakeMyTrip and Goibibo. Instagram is where a traveller first falls for a stay; a direct booking is where it should end.",
      points: [
        "8 wooden cabins on 3.5 acres of cardamom in Kallar, Munnar",
        "9 geodesic domes on about 13 acres in Elappara, Vagamon",
        "Direct bookings online and on WhatsApp",
      ],
      tile: { big: "3", small: "stays in Kerala's hills: Munnar, Vagamon and Wayanad" },
    },
    {
      eyebrow: "The strategy",
      title: "Sell the place first, and keep the booking in sight.",
      body:
        "Experiential travel is bought on feeling, and a feed of room photos doesn't sell it. So we put the places first: posts that named where you'd be, travellers in the frame so viewers could picture themselves there, and questions that invited replies.\n\nOffers ran in the same look, so a percentage-off post still felt like Willmount, and a regular rhythm of fresh posts kept a growing audience coming back.",
      points: [
        "Places with a name, like the sunset at Anjuruli",
        "People in the frame, so viewers see themselves there",
        "Questions like “How did travelling change your life?”",
        "Seasonal offers in the same forest-green look",
      ],
      image: {
        src: "/case-studies/willmount/willmount-our-grid-2025-01.webp",
        width: 1080,
        height: 1080,
        kind: "screenshot",
        alt: "Willmount's Instagram grid designed by Marketlube, on a phone: the Anjuruli sunset, a Vagamon getaway, domes in the forest, a winter offer, a summer retreat and a traveller quote series",
        caption: "Places first, on our grid: a profile screenshot uploaded on 28 Jan 2025 (110K followers). A child's face is blurred",
      },
    },
    {
      eyebrow: "What we made",
      title: "A story-led grid, with offers that still feel like a getaway.",
      body:
        "We set the content strategy, designed the posts and wrote the copy: destination hooks like “Chasing the sunset in Anjuruli” and “The perfect getaway in Vagamon”, drone shots of the domes in the forest, traveller portraits, and a quote series asking “How did travelling change your life?”.\n\nThe offers sat in the same forest-green template, from “Winter is here!” with 15% off bookings to a summer retreat at 10% off, so a discount post read like an invitation, not a sale board.",
    },
    {
      eyebrow: "Results",
      title: "119,416 followers, checked on 29 Sep 2026.",
      body:
        "On 29 Sep 2026 Instagram's public profile data showed 119,416 followers for @willmount_, which Instagram rounds to 119K, and 643 posts. A screenshot of the profile in our own portfolio, uploaded on 28 Jan 2025, shows 110K followers and 375 posts.\n\nOur team reports that the work grew the account by more than 50,000 followers organically, and that bookings for the properties rose with it. The archived copies we found show only a login page, so both carry our team's label, and we don't publish Willmount's booking figures.",
    },
    {
      eyebrow: "What's next",
      title: "Making every reel easier to book.",
      body:
        "On 29 Sep 2026 the account's latest posts were almost all reels: Kerala destination reels, Malayalam trend formats and property reels from Munnar, Vagamon and Wayanad. For a stay, the gain still open is the hand-off: a clear route from a reel to a direct booking on the website or WhatsApp, with every booking tagged by where it came from. That's where we'd put the next effort.\n\nWe'll publish booking figures only when Willmount approves them, with their source and date.",
      image: {
        src: "/case-studies/willmount/willmount-reels-strip-2026-09.webp",
        width: 1476,
        height: 640,
        kind: "screenshot",
        alt: "Four reel covers on @willmount_: a sunset over the Western Ghats, a Neelakurinji sunrise trek above the clouds in Munnar, Banasura Hill in Wayanad and the Willmount Glen villa at night",
        caption: "The account's reels as seen on 29 Sep 2026",
      },
    },
  ],
  stats: [
    { value: "119,416", label: "Instagram followers", source: "Instagram profile data", asOf: IG_CHECKED },
    { value: "110K", label: "followers on our portfolio screenshot (375 posts)", source: "Marketlube portfolio", asOf: "uploaded 28 Jan 2025" },
    { value: "643", label: "posts on the account", source: "Instagram profile", asOf: IG_CHECKED },
    { value: "+50K", label: "followers grown organically", source: OUR_TEAM, asOf: "dates not yet published" },
  ],
  statsTitle: "Public counts first, then what our team reports",
  rankings: [],
  proofTitle: "119,416 followers, on the public record.",
  proofNote:
    "Follower and post counts come from Instagram's logged-out profile data on 29 Sep 2026 at 10:11 IST (Instagram shows 119K). The 110K figure is from a profile screenshot in our own portfolio, uploaded on 28 Jan 2025. Archived copies of the profile show only a login page, and the public trackers we tried were blocked or showed no history without a login, so the +50K organic growth and the rise in bookings are reported by our team. We don't publish Willmount's booking numbers.",
  cta: {
    eyebrow: "Sell the stay",
    title: "Want Instagram to bring you direct bookings?",
    lead: "We plan the feed around your place, design the posts and keep your offers and direct-booking links in view. Tell us about your property and we'll show you the plan.",
  },
  published: "2026-09-29",
  modified: "2026-09-29",
};

/* ———————————————————————— Exports ———————————————————————— */

/** Display order (hub and home group them by kind; this is the "next story" order) */
export const caseStudies: CaseStudy[] = [xale, clarix, diyes, tasheel, willmount, reelsbuddy, zajel];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export const caseStudyPath = (slug: CaseStudySlug) => `/case-studies/${slug}`;

/** Short blurbs for the home "From the house of Marketlube" section */
export interface HomeProofItem {
  slug: CaseStudySlug;
  group: "house" | "client";
  label: string;
  name: string;
  line: string;
  /** Big-type proof: the number/word + what it refers to + its source */
  proof: { big: string; what: string; source: string };
  /** Founder's claim, labelled — rendered small */
  reported?: string;
  image: CaseImage;
  color: string;
  ink: string;
}

export const homeProof: HomeProofItem[] = [
  {
    slug: "xale",
    group: "house",
    label: "Product · Live",
    name: "Xale CRM",
    line: "The study abroad & academy CRM, built by the team behind Marketlube. Used by JAIN (Deemed-to-be University), Skymark Education, Clarix Education and more, as reported by Xale (Sep 2026).",
    proof: {
      big: "#2",
      what: "study abroad crm software hyderabad",
      source: "Our search check, 28 Sep 2026 · US web index",
    },
    reported: "Reported by our team: “best crm for study abroad” on Google and ChatGPT.",
    image: xale.cover,
    color: xale.color,
    ink: xale.ink,
  },
  {
    slug: "reelsbuddy",
    group: "house",
    label: "A Marketlube company · Live",
    name: "ReelsBuddy",
    line: "Our own brand, which calls itself Kerala's biggest video production agency by volume: 500+ videos a month (its own figure) from ₹1,999, run on the ERP we built.",
    proof: { big: "500+", what: "videos produced a month", source: "ReelsBuddy, Sep 2026" },
    reported: "Reported by our team: “best reel creation agency in kerala” on Google.",
    image: reelsbuddy.cover,
    color: reelsbuddy.color,
    ink: reelsbuddy.ink,
  },
  {
    slug: "clarix",
    group: "client",
    label: "Client · Live",
    name: "Clarix Education",
    line: "A college-discovery site we designed, built and ranked.",
    proof: {
      big: "#1",
      what: "best bca colleges in trivandrum",
      source: "Our search check, 28 Sep 2026 · US web index",
    },
    reported: "Also reported by our team: “best bca colleges in kerala” and “in hyderabad” on Google.",
    image: clarix.cover,
    color: clarix.color,
    ink: clarix.ink,
  },
  {
    slug: "zajel",
    group: "client",
    label: "Client · Dubai · In progress",
    name: "ZAJEL",
    line: "Website, SEO, brand, AI video, IT support and a customs portal for a UAE courier since 2008.",
    proof: { big: "UAE", what: "six workstreams, one partner", source: "Engagement in progress" },
    image: zajel.cover,
    color: zajel.color,
    ink: zajel.ink,
  },
];
