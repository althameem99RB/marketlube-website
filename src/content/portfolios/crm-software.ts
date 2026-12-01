/**
 * The CRM and software portfolio (/crm-software-portfolio): the CRM, ERP, portal and app work the site already
 * tells, with the real screens it already shows.
 *
 * Sources: CS = src/content/case-studies.ts (Xale 722-1290, ReelsBuddy 5504-5760, ZAJEL 5823-6100, Clarix 1412-2030),
 * SV = src/content/services.ts (crm-development, erp-development, custom-software-development, app-development,
 * ai-automation), PF = src/content/website-portfolio.ts (the Xale lines already live there), PR = src/content/prices.ts.
 *
 * Wording rules kept (CS:17-33, SV:45-55, scripts/lib/xale-lint.mjs):
 *   - Xale is "made by Xale Private Limited and built by the team behind Marketlube", never "our own" or "owned by";
 *     what only our team has said carries "reported by our team", what xale.in says is "as xale.in describes it";
 *   - none of Xale's usage or plan figures is printed here, and no price of ours: the price list is /pricing;
 *   - ReelsBuddy is a Marketlube company (our own venture), said so; its screens are the live ERP's, names blurred;
 *   - ZAJEL: "we designed the portal and supported its development" (CS:5907), the same for the app (CS:5927);
 *   - Clarix's CMS is "reported by our team" (SV:1489-1495) and is described, not shown;
 *   - the ready products have no customer yet (CS:1078) and their tours run on made-up data: said on the slide;
 *   - left out: the Branch Accounts dashboard (nothing new shows it until G27c, CONSENT-REGISTER:46), Skymark's
 *     first CRM (never named or shown, CS:150-178), our accounting software (private, SV:1743-1747).
 */
import { caseStat, WHO_STATS } from "./shared";
import type { Portfolio } from "./types";

// read from the Clarix case study, never typed (CS:1870)
const CLARIX_PAGES = caseStat("clarix", /^URLs in the sitemap$/);

export const crmSoftwarePortfolio: Portfolio = {
  slug: "crm-software-portfolio",
  label: "CRM and software portfolio",
  short: "CRM and software",
  title: "CRM and Software Portfolio: What We've Built",
  description:
    "CRM, ERP, portal and app work by Marketlube's team: Xale CRM, ReelsBuddy's ERP, ZAJEL's customs portal and app and Clarix's CMS, shown with real screens.",
  updated: "2026-12-01",
  cardAlt: "The cover of Marketlube's CRM and software portfolio: Software we've built, beside screens of the systems",
  cover: {
    eyebrow: "CRM and software portfolio 2026",
    lines: ["Software", "we've *built*."],
    line: "CRMs, ERPs, portals and apps our team has designed and built for brands in Kerala and the Gulf.",
    markets: ["Kerala", "India", "UAE", "The GCC"],
    words: [
      { word: "crm", tone: "electric" },
      { word: "erp", tone: "sun" },
      { word: "apps", tone: "lime" },
      { word: "ai", tone: "cream" },
    ],
    wall: "wide",
    extra: [
      "/case-studies/xale/xale-home-hero-desktop.webp",
      "/case-studies/xale/xale-whatsapp-crm-section.webp",
      "/case-studies/reelsbuddy/site-home-hero-desktop.webp",
      "/case-studies/clarix/clarix-home-colleges.webp",
    ],
  },
  intro: {
    head: "Systems your team *actually uses*.",
    // SV crm-development summary: "on Xale, the CRM platform by Xale Private Limited (reported by our team)"
    lead:
      "Marketlube is a growth partner for brands across India and the Gulf, based in Calicut. We build CRMs, ERPs, portals and apps around how your team works, on Xale, the CRM platform by Xale Private Limited (reported by our team).",
    stats: WHO_STATS,
  },
  // SV crm-development deliverables, PR:248-309 (the price list's own descriptions, without their figures)
  services: {
    head: "Built around *how you work*.",
    items: [
      { title: "CRM", body: "Every lead from Meta, Google, your website and WhatsApp in one pipeline, assigned and followed up.", tone: "electric" },
      { title: "WhatsApp CRM", body: "A WhatsApp Business API inbox with routing, templates, broadcasts and chat history per lead.", tone: "sun" },
      { title: "ERP", body: "Sales, production, accounts, HR and reports as linked modules, built around your process.", tone: "white" },
      { title: "Portals and web apps", body: "Customer and partner portals with roles, logins and the integrations you need.", tone: "lime" },
      { title: "Apps", body: "One app on Android and iOS from one codebase, with an admin dashboard.", tone: "cream" },
      { title: "AI automation", body: "Assistants that answer from your own data, and workflows with an approval step.", tone: "surf" },
    ],
  },
  clients: {
    head: "What we've *built and designed*.",
    names: [
      { name: "Xale CRM", to: "xale" },
      { name: "Xale AI", to: "xale-films" },
      { name: "ReelsBuddy ERP", to: "reelsbuddy" },
      { name: "ZAJEL customs portal", to: "zajel" },
      { name: "ZAJEL app", to: "zajel" },
      { name: "Clarix CMS", to: "clarix" },
      { name: "Odanta", to: "products" },
      { name: "Lintora", to: "products" },
    ],
    note: "Xale is made by Xale Private Limited and built by the team behind Marketlube. ReelsBuddy is a Marketlube company. Odanta and Lintora are ready products with no customer yet.",
  },
  work: {
    head: "Real screens, *not mockups*.",
    lead: "Each system below is shown as it is: its own site, its own screens or its own product film. Where the data on screen is demo data, the slide says so.",
  },
  projects: [
    {
      // CS:737-741, 1094; PF:263-274 (the points and the note are the lines already live on /website-portfolio)
      id: "xale",
      name: "Xale CRM",
      kind: "CRM platform · Built by our team",
      tone: "electric",
      line: "An AI-first CRM, made by Xale Private Limited and built by the team behind Marketlube.",
      made: ["Web app", "Android app", "WhatsApp inbox", "Call recording", "Reports"],
      madeLabel: "What it has",
      highlights: [
        "Every form and WhatsApp enquiry in one place",
        "Follow-ups on WhatsApp and calls, with call recording",
        "Reports you build yourself, in Malayalam or English",
      ],
      fine: "Used by JAIN (Deemed-to-be University), Skymark Education, Clarix Education and more, as reported by Xale (Sep 2026).",
      links: [
        { href: "https://www.xale.in", label: "xale.in", external: true },
        { href: "/case-studies/xale", label: "The Xale case study" },
      ],
      media: { kind: "site", capture: "xale" },
    },
    {
      // CS:862 ("Names and numbers on screen are demo data"), CS:980 (Xale AI, as xale.in describes it), SV saas-videos
      id: "xale-films",
      name: "Inside Xale",
      kind: "Product films · Xale CRM",
      tone: "lime",
      line: "The product itself, in motion: a one-minute tour, call reports answered by Xale AI, and WhatsApp updates sent by an automation.",
      made: ["Dashboard", "Follow-ups", "Pipeline", "WhatsApp inbox", "Automations", "Call analytics"],
      madeLabel: "On screen",
      highlights: ["Xale AI answers by chat or a live voice call, as xale.in describes it", "Malayalam by default, English on a click"],
      fine: "Names and numbers on screen are demo data.",
      links: [{ href: "/services/saas-explainer-videos", label: "All the Xale films" }],
      media: { kind: "films", from: "saas", ids: ["xale-product-tour", "xale-call-audit-ai", "xale-whatsapp-automation"] },
    },
    {
      // CS:5648 (the ERP, the private team app, quotations and invoices: reported by our team), CS:5746-5755
      id: "reelsbuddy",
      name: "ReelsBuddy ERP",
      kind: "ERP · A Marketlube company",
      tone: "sun",
      line: "The whole ERP behind our video brand: leads and sales CRM, production board, accounts, HR and hiring, and reports, in one phone-first web app.",
      made: ["Leads and sales CRM", "Production board", "Accounts", "HR and hiring", "Reports"],
      highlights: ["Quotations and invoices raised from the ERP's own data (reported by our team)", "A private team app on the same system"],
      links: [{ href: "/case-studies/reelsbuddy", label: "The ReelsBuddy case study" }],
      caption: "Screens from the live ERP, September 2026. Names are blurred.",
      media: {
        kind: "pages",
        frame: "browser",
        pages: [
          { src: "/case-studies/reelsbuddy/leads.webp", width: 2400, height: 1313, alt: "ReelsBuddy Leads CRM: KPI tiles above a lead list with status, priority, sales team, package and videos" },
          { src: "/case-studies/reelsbuddy/projects-board.webp", width: 2288, height: 1806, alt: "ReelsBuddy production board with scripting, shooting and editing lanes" },
          { src: "/case-studies/reelsbuddy/hiring.webp", width: 2400, height: 1287, alt: "ReelsBuddy hiring pipeline: candidates by role, experience, assessment, progress and availability" },
          { src: "/case-studies/reelsbuddy/reports.webp", width: 2400, height: 1087, alt: "ReelsBuddy sales report for 1–28 Sep 2026: period comparison tiles including 389 videos sold, a balances panel" },
        ],
      },
    },
    {
      // CS:5907 ("We designed the portal and supported its development. It is live today"), CS:5927 (the app)
      id: "zajel",
      gate: "zajel",
      name: "ZAJEL",
      kind: "Customs portal and app · Courier, Dubai",
      tone: "white",
      line: "For a Dubai courier, we designed the customs portal and the app's interface, and supported their development.",
      made: ["Customs portal design", "App interface", "Development support"],
      highlights: ["The portal is live today", "Tracking from the app's home screen", "Shipment details and live tracking on a map"],
      links: [{ href: "/case-studies/zajel", label: "The ZAJEL case study" }],
      caption: "The portal's sign-in: a screenshot from our team, September 2026. It shows no client data.",
      media: {
        kind: "pages",
        fit: "contain",
        pages: [
          { src: "/case-studies/zajel/zajel-customs-portal-login.webp", width: 1600, height: 900, alt: "Sign-in screen of ZAJEL's Dubai Customs Portal: the ZAJEL logo in collaboration with Dubai Customs" },
          { src: "/case-studies/zajel/zajel-app-home.webp", width: 768, height: 1440, alt: "ZAJEL app home screen on a tilted phone: a tracking search, the line Delivering Trust, Every Time" },
          { src: "/case-studies/zajel/zajel-app-track.webp", width: 768, height: 1440, alt: "ZAJEL app shipment details and live tracking: a rider's route from Dubai towards Sharjah and Ajman on the map" },
        ],
      },
    },
    {
      // CS:1633 ("managed in Clarix's own CMS and admin panel"), SV:1489-1495 (reported by our team), CS:1870-1878
      id: "clarix",
      name: "Clarix Education",
      kind: "CMS and admin panel · College portal",
      tone: "cream",
      line: "A college discovery website, with everything on it managed in Clarix's own CMS and admin panel (reported by our team).",
      made: ["CMS and admin panel", "OTP login", "College comparison"],
      result: {
        value: CLARIX_PAGES.value,
        label: "pages in its sitemap: college profiles, guides and course pages",
        note: `${CLARIX_PAGES.source}, read ${CLARIX_PAGES.asOf}.`,
      },
      links: [
        { href: "https://www.clarixeducation.com", label: "clarixeducation.com", external: true },
        { href: "/case-studies/clarix", label: "The Clarix case study" },
      ],
      media: { kind: "site", capture: "clarix" },
    },
    {
      // CS:1078 (ready products on the platform, none with a customer yet, reported by our team); films.ts (the tours:
      // sample screens with made-up data, motion designed in code, AI voice-over)
      id: "products",
      name: "Ready products",
      kind: "Product tours · Dental, construction, school transport",
      tone: "electric",
      line: "Ready products on the platform, each with a narrated tour: Odanta for dental clinics, Lintora for contractors and builders, and SafarDesk for school transport companies in Kuwait.",
      made: ["Odanta", "Lintora", "SafarDesk"],
      madeLabel: "The products",
      fine: "None has a customer yet (reported by our team). The screens in each tour are sample screens with made-up data.",
      links: [{ href: "/proposals", label: "The product pages" }],
      media: { kind: "films", from: "tours", ids: ["odanta-tour", "lintora-tour", "safardesk-tour"] },
    },
  ],
  process: {
    head: "From your process to a *live system*.",
    note: "Built on the Xale platform, so the foundation is already there on day one (reported by our team).",
    steps: [
      { title: "Map", body: "How your team sells, serves and reports today, step by step.", tone: "electric" },
      { title: "Design", body: "Fields, pipelines, roles and screens, agreed before the build.", tone: "sun" },
      { title: "Build", body: "Your modules and automations, set up on the platform.", tone: "white" },
      { title: "Move in", body: "Your data brought across and your team trained on their own screens.", tone: "lime" },
      { title: "Go live and care", body: "Launch, then changes and support as your process changes.", tone: "cream" },
    ],
  },
  contact: {
    head: "Let's build *yours*.",
    points: ["A first call about how your team works today", "A scope and a quote, with our price list open on the site", "Your data and your configuration stay yours"],
    cta: "Start your system",
  },
};
