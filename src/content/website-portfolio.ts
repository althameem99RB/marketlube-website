/**
 * The website portfolio (/website-portfolio): the copy of the client PDF (docs/portfolio/source/content.py, 18 Nov
 * 2026) for the web page, which shows it two ways: a landing page you scroll and slides, one at a time. Every fact
 * is one marketlube.in already publishes (sources beside each entry: CS = src/content/case-studies.ts, RT =
 * src/content/projects/real.ts, SC = src/lib/site-captures.ts, site.ts).
 *
 * Wording rules kept from the PDF:
 *   - Skymark = design only; Yesjay = "built", website only; Furnixr's scope is founder-reported.
 *   - ZAJEL: the site we built is live at zajel.com (CS, read 7 Oct 2026); its screens are the pre-launch
 *     capture (30 Sep 2026) and say so; no results claimed.
 *   - Xale = "built by the team behind Marketlube", never "our own" or a client.
 *   - Concept builds are always labelled concept builds, never proof.
 *   - Hiline and The Healthy Sugar Company are left out (founder, 18 Nov 2026).
 *   - The price is the founder's website offer (16 Nov 2026), before GST.
 *   - No em dashes (scripts/check-dashes.mjs), units written out.
 *
 * Plain data: no IS_LIVE reads, so the client slides can import it. The page (server) adds the living captures.
 */

/** The PDF's signal colours: flat blocks with ink or white type */
export type PfTone = "electric" | "sun" | "white" | "lime" | "cream" | "surf";

export const PF_TONES: Record<PfTone, { bg: string; fg: string }> = {
  electric: { bg: "#280cf2", fg: "#ffffff" },
  sun: { bg: "#ffd23f", fg: "#0b0d12" },
  white: { bg: "#f5f7ff", fg: "#0b0d12" },
  lime: { bg: "#c6f432", fg: "#0b0d12" },
  cream: { bg: "#f1ece2", fg: "#0b0d12" },
  surf: { bg: "#161d38", fg: "#f5f7ff" },
};

export const PF_PATH = "/website-portfolio";
export const PF_PDF = {
  href: "/website-portfolio/marketlube-website-portfolio.pdf",
  label: "Website portfolio",
  meta: "PDF · 18 slides · 4.9 MB",
};

export const PF_INTRO = {
  eyebrow: "Website portfolio 2026",
  coverLine: "Websites, online stores and SEO pages we've designed and built for brands in Kerala and the Gulf.",
  markets: ["Kerala", "India", "UAE", "The GCC"],
  lead:
    "Marketlube is a growth partner for brands across India and the Gulf, based in Calicut. We design and build websites, get them found on Google and in AI search, and send every enquiry to your sales team.",
  // site.ts (33 brands, since 2022), areaServed IN AE SA QA OM BH KW
  stats: [
    { value: 2022, label: "Growing brands since", tone: "electric" as PfTone, count: false },
    { value: 33, label: "Brands we've partnered with", tone: "sun" as PfTone, count: true },
    { value: 7, label: "Countries we work across: India and the six GCC states", tone: "lime" as PfTone, count: true },
  ],
};

export const PF_SERVICES: { title: string; body: string; tone: PfTone }[] = [
  { title: "Business websites", body: "Custom-designed sites with clear pages, built for phones, with an enquiry one tap away.", tone: "electric" },
  { title: "Online stores", body: "Shopify and custom stores, with WhatsApp ordering, delivery checks and collections.", tone: "sun" },
  { title: "Landing pages", body: "Admission and campaign pages built for your ads, with forms that reach you fast.", tone: "white" },
  { title: "SEO pages", body: "Guides and location pages written around what your buyers actually search.", tone: "lime" },
  { title: "AI search", body: "llms.txt, structured data and answer-first pages, so AI assistants can find and quote you.", tone: "cream" },
  { title: "Connected to your CRM", body: "Every enquiry lands in Xale CRM, with WhatsApp and call follow-up built in.", tone: "surf" },
];

export type PfLogo = {
  src: string;
  width: number;
  height: number;
  bg: string;
  /** % of the tile's width */
  size: number;
  dark?: boolean;
  /** a mark with its name set beside it (Xale's file is the mark alone) */
  wordmark?: string;
};

export type PfProject = {
  id: string;
  name: string;
  kind: string;
  tone: PfTone;
  line: string;
  built: string[];
  result?: { value: string; label: string; note: string };
  highlights?: string[];
  domain: string;
  href: string;
  /** src/lib/site-captures.ts slug: its home page scrolls in the frames */
  capture: string;
  /** the case study or project page */
  more: { href: string; label: string };
  caption?: string;
  logo: PfLogo;
};

export const PF_PROJECTS: PfProject[] = [
  {
    // CS:1141-1260, 6551; SC xale; kind-label rule
    id: "xale",
    name: "Xale CRM",
    kind: "SaaS website, SEO and AI search",
    tone: "electric",
    line: "The website, buyer-search pages and AI-search setup for Xale CRM, built by the team behind Marketlube.",
    built: ["Website", "Buyer-intent pages", "Location pages", "llms.txt", "AI crawler access"],
    result: {
      value: "Page 1",
      label: "on Google for “best study abroad industry crm” and “best edtech industry crm”",
      note: "Google, seen from Kerala. Our check on 2 Oct 2026.",
    },
    domain: "xale.in",
    href: "https://www.xale.in",
    capture: "xale",
    more: { href: "/case-studies/xale", label: "The Xale case study" },
    logo: { src: "/website-portfolio/logos/xale.webp", width: 512, height: 512, bg: "#ffffff", size: 44, wordmark: "Xale" },
  },
  {
    // CS:1421, 1610-1619, 1979-2017; RT:1168-1186
    id: "clarix",
    name: "Clarix Education",
    kind: "College discovery portal, SEO",
    tone: "sun",
    line: "A college discovery website with its own CMS and admin panel, and course-and-city guides built to rank.",
    built: ["Next.js website", "CMS and admin panel", "OTP login", "College comparison", "SEO guides"],
    result: {
      value: "#2",
      label: "on Google for “best bca colleges in kerala”",
      note: "Google, seen from Kerala. Our check on 2 Oct 2026.",
    },
    domain: "clarixeducation.com",
    href: "https://www.clarixeducation.com",
    capture: "clarix",
    more: { href: "/case-studies/clarix", label: "The Clarix case study" },
    logo: { src: "/website-portfolio/logos/clarix.webp", width: 519, height: 200, bg: "#ffffff", size: 56 },
  },
  {
    // CS:5799-5841 (live at zajel.com since 7 Oct 2026), 59-79
    id: "zajel",
    name: "ZAJEL",
    kind: "Courier, Dubai",
    tone: "white",
    line: "The new website for a Dubai courier, now live at zajel.com, with the customs portal design and app UI.",
    built: ["Website design and build", "Customs portal design", "App UI", "SEO"],
    highlights: ["Shipment tracking from the home page", "Pages for same-day, international and sea freight", "Rates and customs, one tap away"],
    domain: "zajel.com",
    href: "https://zajel.com",
    capture: "zajel",
    more: { href: "/case-studies/zajel", label: "The ZAJEL case study" },
    caption: "Pre-launch screens, captured 30 Sep 2026",
    logo: { src: "/website-portfolio/logos/zajel.webp", width: 230, height: 80, bg: "#f7fafb", size: 60 },
  },
  {
    // CS:4264-4359, 4538-4553
    id: "luxart",
    name: "Luxart Builders",
    kind: "Builders, Calicut",
    tone: "cream",
    line: "luxartbuilders.com, designed and built by us, with a WhatsApp enquiry on every page.",
    built: ["Design and build", "Project pages", "WhatsApp enquiries", "Reels on the site"],
    highlights: ["“Enquire now” opens a WhatsApp chat", "A page for every project", "Live since July 2025"],
    domain: "luxartbuilders.com",
    href: "https://www.luxartbuilders.com",
    capture: "luxart",
    more: { href: "/case-studies/luxart-builders", label: "The Luxart case study" },
    logo: { src: "/website-portfolio/logos/luxart.svg", width: 89, height: 56, bg: "#f1ece2", size: 46 },
  },
  {
    // CS:4598-4615, 4760-4825; SC yesjay ("built", not "designed")
    id: "yesjay",
    name: "Yesjay Associates",
    kind: "Chartered accountants, Kochi",
    tone: "lime",
    line: "We built its new website, yesjay.in, with a page for each of its 14 services.",
    built: ["Next.js website", "14 service pages", "Enquiry forms", "Insights and careers"],
    highlights: ["Enquiries sorted by service", "Consultations booked on WhatsApp", "Live since early 2026"],
    domain: "yesjay.in",
    href: "https://www.yesjay.in",
    capture: "yesjay",
    more: { href: "/case-studies/yesjay", label: "The Yesjay case study" },
    logo: { src: "/website-portfolio/logos/yesjay.svg", width: 507, height: 141, bg: "#0b1024", size: 58, dark: true },
  },
  {
    // CS:172, 4096; RT:198-221 (design only, build not claimed)
    id: "skymark",
    name: "Skymark Education",
    kind: "Study abroad, Kerala",
    tone: "electric",
    line: "We designed skymark.in for a study abroad consultancy with six offices across Kerala.",
    built: ["Website design", "Mobile-first layout"],
    highlights: ["A clear promise beside a dotted globe", "Proof right under the hero", "Designed for phones alongside desktop"],
    domain: "skymark.in",
    href: "https://www.skymark.in/",
    capture: "skymark",
    more: { href: "/case-studies/skymark-education", label: "The Skymark case study" },
    logo: { src: "/website-portfolio/logos/skymark.webp", width: 640, height: 160, bg: "#ffffff", size: 66 },
  },
  {
    // CS:2061-2303; SC diyes (the admissions page only)
    id: "diyes",
    name: "DiYES International School",
    kind: "Admissions landing page, Trivandrum",
    tone: "sun",
    line: "The 2026–27 admissions landing page, designed and built by us.",
    built: ["Landing page", "Next.js", "GA4 and Meta Pixel", "Enquiry forms"],
    highlights: ["4 places to enquire on one page", "11 school bus routes on a map", "34 answers in the FAQ"],
    domain: "admission.diyesinternational.edu.in",
    href: "https://admission.diyesinternational.edu.in",
    capture: "diyes",
    more: { href: "/case-studies/diyes", label: "The DiYES case study" },
    logo: { src: "/website-portfolio/logos/diyes.webp", width: 640, height: 487, bg: "#0b1024", size: 30, dark: true },
  },
  {
    // RT:1113-1150 (founder-reported scope)
    id: "furnixr",
    name: "Furnixr",
    kind: "Furniture, online store",
    tone: "white",
    line: "A Shopify furniture store where the cart becomes a WhatsApp conversation.",
    built: ["Shopify store", "WhatsApp ordering", "Pincode delivery check", "Collections and mega menu"],
    highlights: ["Order from the cart on WhatsApp", "Delivery estimate by pincode", "Shop by room"],
    domain: "furnixr.com",
    href: "https://furnixr.com",
    capture: "furnixr",
    more: { href: "/work/furnixr-ecommerce", label: "The Furnixr project" },
    logo: { src: "/website-portfolio/logos/furnixr.webp", width: 640, height: 213, bg: "#0b1024", size: 64, dark: true },
  },
];

/** The order of the logo wall (the PDF's) */
export const PF_LOGO_ORDER = ["skymark", "xale", "furnixr", "zajel", "clarix", "luxart", "diyes", "yesjay"];

// CS:1979-2017 (Clarix), CS:1199-1248 (Xale)
export const PF_RESULTS = {
  cards: [
    { client: "Clarix Education", value: "#2", label: "on Google for “best bca colleges in kerala”", tone: "sun" as PfTone },
    {
      client: "Clarix Education",
      value: "Page 1",
      label: "for “best bba colleges in kerala” and “best college for work integrated bca”",
      tone: "lime" as PfTone,
    },
    { client: "Xale CRM", value: "Page 1", label: "for “best study abroad industry crm” and “best edtech industry crm”", tone: "electric" as PfTone },
  ],
  note: "Google, seen from Kerala. Our check on 2 Oct 2026.",
  proofLead: "Google search screenshots, seen from Kerala on 2 October 2026.",
  proof: [
    {
      src: "/case-studies/clarix/serp-best-bca-colleges-in-kerala-2026-10-02.webp",
      width: 1500,
      height: 615,
      client: "Clarix Education",
      what: "#2 for “best bca colleges in kerala”",
      alt: "Google results for best bca colleges in kerala, seen from Kerala on 2 October 2026, with Clarix Education second",
    },
    {
      src: "/case-studies/xale/serp-best-study-abroad-industry-crm-2026-10-02.webp",
      width: 1500,
      height: 804,
      client: "Xale CRM",
      what: "first page for “best study abroad industry crm”",
      alt: "Google results for best study abroad industry crm, seen from Kerala on 2 October 2026, with Xale CRM on the first page",
    },
  ],
};

// CS:23-26, 1094, 1141-1144, 6551
export const PF_XALE = {
  eyebrow: "Built in: Xale CRM",
  points: [
    "Every form and WhatsApp enquiry in one place",
    "Follow-ups on WhatsApp and calls, with call recording",
    "Reports you build yourself, in Malayalam or English",
  ],
  lead: "The websites we build send enquiries straight into Xale CRM, the AI-first CRM built by the team behind Marketlube.",
  note:
    "Xale is made by Xale Private Limited and built by the team behind Marketlube. Used by JAIN (Deemed-to-be University), Skymark Education, Clarix Education and more, as reported by Xale (Sep 2026).",
  capture: "xale-study-abroad-crm",
};

// concept-builds.ts:7-17
export const PF_CONCEPTS = {
  eyebrow: "Concept builds",
  lead:
    "Fictional brands, made to show how we'd build for your industry in Kerala and the Gulf: concept builds, not client work.",
  /** the PDF's six, first; the rest follow */
  first: [
    "car-rental-website-dubai",
    "clinic-website-kochi",
    "restaurant-website-dubai",
    "school-website-abu-dhabi",
    "jewellery-website-bahrain",
    "construction-company-website-jeddah",
  ],
};

export const PF_PROCESS = {
  steps: [
    { title: "Discover", body: "Your goals, your buyers and the searches that matter.", tone: "electric" as PfTone },
    { title: "Design", body: "Page by page, on phone and desktop. You approve before we build.", tone: "sun" as PfTone },
    { title: "Build", body: "Next.js or Shopify, a CMS you can edit, made for phones.", tone: "white" as PfTone },
    { title: "Get found", body: "SEO and AI search: schema, sitemaps, llms.txt and pages for real searches.", tone: "lime" as PfTone },
    { title: "Launch and grow", body: "Analytics, Search Console and every enquiry in Xale CRM.", tone: "cream" as PfTone },
  ],
  note: "Most business websites go live in 4 to 8 weeks.",
};

export const PF_PRICE = {
  value: "₹49,999",
  tax: "+ GST",
  includes: "Design, build, SEO and launch. Most business websites go live in 4 to 8 weeks.",
};
