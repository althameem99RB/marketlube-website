/**
 * Company content — clients, home FAQs, about story, values, timeline,
 * process, careers, blog category intros. PLACEHOLDER items are flagged.
 * Prices and timelines match the service FAQs in services.ts; company
 * numbers come from ownStats (content/stats.ts) only (honesty rules, docs/BUILD-GUIDE.md).
 */
import type { FAQ, InlineLink, Step } from "@/content/types";
import { legacyStats, SHOW_LEGACY_STATS } from "@/content/site";
import { IS_LIVE } from "@/lib/env";

/** "59+ projects" / "23 brands" from the legacy stats; only used while SHOW_LEGACY_STATS is on */
const [projectsStat, brandsStat] = legacyStats;
const projectsLabel = `${projectsStat.value}${projectsStat.suffix}`;
const brandsLabel = `${brandsStat.value}${brandsStat.suffix}`;

/** Real clients (from the previous site). `logo` = white PNG in /public/clients */
export const clients: { name: string; logo?: string; wordmark?: string }[] = [
  { name: "Kursii" },
  // Apple premium reseller in Kerala and Karnataka; we edit its reels (founder, 18 Nov 2026: "brands we worked
  // with iGads, since igads is a great brand"). Logo: the mark and wordmark from its own end card, in white
  { name: "iGads", logo: "/clients/igads.png" },
  { name: "Proteinuts", logo: "/clients/proteinuts.png" },
  { name: "Big Deals", logo: "/clients/big-deals.png" },
  { name: "Hiline", logo: "/clients/hiline.png" },
  { name: "Skymark Education", logo: "/clients/skymark.png" },
  { name: "Willmount", logo: "/clients/willmount.png" },
  { name: "Evergreen" },
  { name: "Moto Craze" },
  { name: "Tea Today" },
  // Website, SEO and brand identity by us; it also runs on Xale CRM
  { name: "Clarix Education" },
  { name: "Blaze Electromechanical" },
  { name: "Defzen Projects" },
  { name: "Kuruva Island Resort" },
  { name: "Shine On Cleaning" },
  { name: "Tailor on Wheels" },
  // Xale CRM customers (Xale is built by the team behind Marketlube; listed on
  // xale.in). Official names here; the strip draws the short form.
  // Skymark Education and Clarix Education, above, are both.
  { name: "JAIN (Deemed-to-be University)", wordmark: "JAIN" },
  { name: "Sterling Study Abroad" },
  { name: "Campusways" },
  { name: "Adi Group of Institutions" },
  { name: "Grow Learn" },
];

/**
 * Six buyer questions for the home page (prices = typical starting points).
 * `informational: true` (cost ranges, timelines) = FAQPage markup; the rest
 * stay visible without markup (SEO-PRACTICES §3).
 */
export const homeFaqs: FAQ[] = [
  {
    question: "Where is Marketlube based, and who do you work with?",
    answer:
      "Our office is at 1414, 4th Floor, Phase 1, HiLITE Business Park, Calicut (Kozhikode), Kerala. We're a growth partner to businesses across Kerala, the rest of India and the GCC: builders and realtors, education consultancies, food and furniture brands, resorts and Gulf service companies.",
  },
  {
    question: "What services does Marketlube offer?",
    answer:
      "Everything a brand needs to grow, under one roof: performance marketing, social media, SEO, branding, packaging, video production, AI films, SaaS explainer videos, websites, e-commerce, UI/UX, custom CRMs, software and AI automation. Most clients start with one service and add more as the numbers justify it.",
  },
  // Release 16 (critique §5: "ai digital marketing agency in calicut" is typed; the home page owns the Calicut
  // agency query, so one hiring answer here, no title change). Each claim is on its service page; labels: only
  // our own showcase is checked (FOUNDER-CHECKLIST R16-19), and "writes": an AI that talks to customers, like
  // Xale's telecaller, says it is an AI and hands over (the AI automation page)
  {
    question: "How do you use AI in your marketing?",
    answer:
      "Where it pays, with a person in charge: AI films, each labelled AI-made on our showcase, SEO for AI search so ChatGPT and Google's AI Overviews can find and quote you, and AI automation on your own data, like the Xale AI our team built, which answers in Malayalam or English. A person approves anything AI writes for a customer before it goes out.",
  },
  {
    question: "How much does it cost to work with you?",
    answer:
      "It depends on scope, so treat these as typical starting points. Monthly social media and SEO retainers usually start around ₹20,000–₹25,000 in India, or AED 3,500 in the Gulf. Brand identities start around ₹60,000, and business websites from ₹60,000 (AED 8,000 in the GCC). Ad spend is separate and paid directly to the platforms. You get a written quote before anything starts.",
    informational: true,
  },
  {
    question: "How long do projects take?",
    answer:
      "Tracking and first ad tests usually go live in week one or two. Brand identities typically take 4–6 weeks, business websites 4–8 weeks and a first version of a custom CRM 6–12 weeks. SEO is slower: technical and local fixes move in 4–8 weeks, competitive terms in 3–6 months.",
    informational: true,
  },
  {
    question: "Do you work with brands in Dubai and the GCC?",
    answer:
      // Named examples only (content audit, 30 Sep): no Arabic copy until PENDING #22 names a reviewer, no unevidenced SAR/QAR ad budgets
      "Yes. From our Calicut office we've worked with Gulf businesses such as ZAJEL and Tailor on Wheels in the UAE, Blaze Electromechanical in Doha and Tagus Global in Saudi Arabia, on websites, branding, video and social media. Calls run in Gulf hours, and as we don't have a Gulf office, we travel for kick-offs and shoots when a project needs it.",
  },
  // Xale platform release (12 Oct 2026; plan.md 2.2 rule 7, the founder's ownership decision): accounts, domains,
  // hosting, design files and a website stay the client's, as before. A system is built on Xale, so what is the
  // client's there is the workspace in its name, its data and its configuration; the platform is Xale Private
  // Limited's, and no answer promises a system's source code. That we build on Xale is the founder's report, labelled
  // here because the home page carries no label yet
  {
    question: "Who owns the ad accounts, website and code?",
    answer:
      "You do. Ad accounts, pixels, analytics, domains, hosting and design files are set up in your business's name or handed over on completion, and a website we build is yours, with its code and content. A system we build on Xale (reported by our team) sits in a workspace in your company's name, with your data and your configuration yours to export at any time; the platform itself is Xale Private Limited's. If we ever part ways, you keep what is yours, including the campaign history your future marketing depends on.",
  },
];

/**
 * The entity line (Xale platform release, 12 Oct 2026; docs/research/xale-platform-2026-10-12/narrative.md 3.14): one
 * sentence saying what Marketlube builds on, the same words on /about and in llms.txt, so people and AI answers read
 * one description. That we build on Xale is the founder's report, so it carries "reported by our team" on its first
 * use (narrative.md 6); the rest is the attribution line and whom xale.in sells to: its industries page lists six
 * templates (study abroad, education, academy, manpower, travel and video production; https://www.xale.in/industries,
 * read 12 Oct 2026), so the line no longer says it is sold to education teams only
 */
export const XALE_ENTITY_LINE =
  "Marketlube builds every CRM, ERP, AI agent, portal and product on Xale (reported by our team), the CRM platform made by Xale Private Limited and built by the team behind Marketlube, and sold on xale.in to study abroad consultancies, academies and colleges, with templates for manpower, travel and video production teams too.";

/** First paragraph renders as the scroll-lit manifesto — keep it short */
export const aboutStory: string[] = [
  "Marketlube started in Calicut in 2022 with one idea: a business shouldn't need five agencies to grow; it needs one growth partner. Marketing, design, technology and operations belong under one roof, planned together, built together and measured by the same number.",
  "Most growing businesses juggle a social media freelancer, an ad agency, a web developer and a spreadsheet of leads nobody owns. Everyone does their part; nobody owns the result. So we put strategists, designers, film-makers, engineers and media buyers on one team, in one office at HiLITE Business Park, and design the campaign, the website it lands on and the CRM that catches the enquiry as one system.",
  // Xale platform release (12 Oct 2026): the entity line, word for word as llms.txt prints it
  XALE_ENTITY_LINE,
  "From Calicut we work with builders and realtors, furniture makers, education consultancies, food brands, resorts and Gulf service companies across Kerala, the rest of India and the GCC. Kerala's ties to the Gulf run deep, and so do ours: we schedule around Onam as easily as Ramadan and keep our calls in Gulf hours.",
  "What hasn't changed since day one is how we keep score: every rupee you spend with us has to earn its keep. So before we design anything, we agree the number that matters, whether that's enquiries, sales or cost per lead, and every report answers to it. Likes and impressions are context, not results. That habit is still the most useful thing we sell.",
];

/**
 * The story's links, each on the first paragraph that holds its words (linksByParagraph, src/lib/linked-text.ts; the
 * build fails if a paragraph stops holding them). Xale platform release (links.md "about"): one link, to xale.in
 */
export const aboutStoryLinks: InlineLink[] = [{ text: "xale.in", href: "https://www.xale.in" }];

export const values: Step[] = [
  {
    title: "Numbers first",
    body: "We agree the number that matters before we design anything, and every report answers to it. Reach and likes are context, never the result.",
  },
  {
    title: "One roof, one team",
    body: "Strategy, design, film, code and media sit in the same room, so ideas survive the hand-offs and nobody gets to blame another agency.",
  },
  {
    title: "Straight talk",
    body: "Written scopes, flat fees and honest forecasts. If something won't work for your budget or market, we say so before you spend on it.",
  },
  // Xale platform release (12 Oct 2026; rule 7): never a system's source code. /about prints it under the story, whose
  // entity line is labelled already; /careers would print it too if it had no perks to show, with no other label on
  // that page, so the founder's report keeps its own label here
  {
    title: "Yours to keep",
    body: "Ad accounts, domains, hosting, designs and websites sit in your name from day one. A system we build on Xale (reported by our team) sits in a workspace in your company's name, with your data and configuration yours to export at any time. You stay because it works, not because you're locked in.",
  },
];

type TimelineRow = { year: string; title: string; body: string };

/**
 * The 2025 row restates the legacy "59+ projects" figure, which isn't
 * evidenced (SEO-AUDIT-REPORT §6.3). It returns with SHOW_LEGACY_STATS.
 */
const legacyMilestone: TimelineRow = {
  year: "2025",
  title: `${projectsLabel} projects milestone`,
  body: `${projectsLabel} projects delivered for ${brandsLabel} brands across real estate, education, food, furniture, hospitality and services.`,
};

/*
 * Only 2022 (site.founded) and 2026 (this relaunch) are confirmed. The
 * HiLITE move-in year, the first GCC client year and the CRM-practice year
 * are unverified (PENDING-FROM-FOUNDER #35), and "2023 First GCC clients"
 * contradicts /work, where Tea Today, Blaze and Tailor on Wheels are 2024.
 * PRACTICES §3 (real dates only): the live site shows the confirmed rows;
 * the review copy keeps the full draft. Move a row into `confirmedTimeline`
 * once the founder confirms its year.
 */
const foundedRow: TimelineRow = {
  year: "2022",
  title: "Marketlube starts in Calicut",
  body: "A simple brief to itself: marketing, design and technology under one roof, judged by results.",
};

const relaunchRow: TimelineRow = {
  year: "2026",
  title: "New brand & new site",
  body: "A sharper identity, a rebuilt website and a plain description of what we've always been: a growth partner for brands across India and the Gulf.",
};

/** Unconfirmed drafts (review copy only) — verify dates with founder */
const draftTimeline: TimelineRow[] = [
  {
    year: "2022",
    title: "Doors open at HiLITE Business Park",
    body: "Marketlube starts in Calicut with a simple brief to itself: marketing, design and technology under one roof, judged by results.",
  },
  {
    year: "2023",
    title: "First GCC clients",
    body: "Campaigns and brand work for Gulf businesses, run from Calicut and scheduled around Gulf hours and seasons.",
  },
  {
    year: "2024",
    title: "CRM & software practice launched",
    // Never "built on Xale" under a 2024 date (Xale platform release, plan.md 4.7), and since 13 Oct 2026 never that
    // this work is what Xale came from: in the founder's words of that day, what we learned building CRMs later
    // helped us build Xale
    body: "Custom CRMs and dashboards become part of what we build, so the leads our campaigns win stop leaking after the click. The know-how from that work later helps us build Xale.",
  },
  ...(SHOW_LEGACY_STATS ? [legacyMilestone] : []),
  relaunchRow,
];

/** Confirmed rows only (what marketlube.in shows) */
const confirmedTimeline: TimelineRow[] = [
  foundedRow,
  ...(SHOW_LEGACY_STATS ? [legacyMilestone] : []),
  relaunchRow,
];

export const timeline: TimelineRow[] = IS_LIVE ? confirmedTimeline : draftTimeline;

/** How every engagement runs (home + services) */
export const processSteps: Step[] = [
  {
    title: "Discover",
    body: "A working session on your business, customers and numbers. We audit your ads, site, tracking and sales process, and agree the one metric that defines success.",
  },
  {
    title: "Strategise",
    body: "A written plan: channels, messages, budget split, timelines and costs. You see exactly what we'll do, and what it will take, before any work starts.",
  },
  {
    title: "Create",
    body: "Brand, creative, content, website or CRM, designed and built in-house with a review at every milestone instead of one big reveal at the end.",
  },
  {
    title: "Launch",
    body: "Tracking verified, campaigns and builds shipped, and a live dashboard from day one, so you see the same numbers we do.",
  },
  {
    title: "Scale",
    body: "Weekly optimisation and a monthly review: double down on what works, cut what doesn't, and add channels or markets when the numbers say so.",
  },
];

export interface Opening {
  slug: string;
  title: string;
  team: string;
  type: string;
  location: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

/**
 * PLACEHOLDER openings, kept for the design review only. No real openings
 * have been supplied (founder default applied 30 Sep 2026: none), so the live
 * site lists none and /careers shows the general application path
 * (SEO-KEYWORDS §1.1, BRIEF A1).
 * A real role goes in `realOpenings` below; no JobPosting schema until then.
 */
export const placeholderOpenings: Opening[] = [
  {
    slug: "performance-marketing-executive",
    title: "Performance Marketing Executive",
    team: "Performance",
    type: "Full-time",
    location: "Calicut (on-site)",
    summary:
      "Plan, launch and optimise Meta and Google campaigns for brands in Kerala and the Gulf, and report on them in leads and revenue, not clicks.",
    responsibilities: [
      "Build and run Meta, Google and click-to-WhatsApp campaigns across India and GCC ad accounts",
      "Set up and audit tracking: pixels, Conversions API, GA4 events and UTM conventions",
      "Brief designers and editors on ad creative, and run structured creative tests",
      "Optimise budgets, audiences and bids weekly against each client's target cost per lead or ROAS",
      "Write clear monthly reports and walk clients through what changed and why",
    ],
    requirements: [
      "Hands-on experience running paid campaigns in Meta Ads Manager and Google Ads",
      "Comfortable with spreadsheets, GA4 and the numbers behind a dashboard",
      "Clear written and spoken English; Malayalam or Arabic is a plus",
      "Curious about why an ad works, not just whether it does",
      "Meta or Google certifications are welcome, not required",
    ],
  },
  {
    slug: "senior-graphic-designer",
    title: "Senior Graphic Designer",
    team: "Design",
    type: "Full-time",
    location: "Calicut (on-site)",
    summary:
      "Lead identity, packaging and campaign design for brands across India and the GCC, from the first sketch to print-ready files.",
    responsibilities: [
      "Design brand identities, guidelines and packaging systems from concept to final artwork",
      "Lead social and ad creative on monthly retainers, keeping every piece on-brand",
      "Present concepts to clients and turn feedback into sharper work",
      "Prepare print-ready files and work with printers on proofs and finishes",
      "Mentor junior designers and raise the team's craft bar",
    ],
    requirements: [
      "Several years in a studio or agency, with a portfolio of identity and packaging work",
      "Expert in Figma, Illustrator and Photoshop, with strong typography and layout",
      "Experience with bilingual English and Arabic layouts, or a real appetite to learn",
      "Able to explain design decisions in business terms",
      "Motion or 3D skills are a plus",
    ],
  },
  {
    slug: "video-editor-motion-designer",
    title: "Video Editor & Motion Designer",
    team: "Video",
    type: "Full-time",
    location: "Calicut (on-site)",
    summary:
      "Cut reels, product films and ads that hold attention from the first second, and add the motion design that makes them feel premium.",
    responsibilities: [
      "Edit reels, product videos, podcasts and brand films from raw footage to final grade",
      "Design motion graphics, titles and animated ads for social and paid campaigns",
      "Work with strategists on hooks, pacing and formats for Instagram, YouTube and TikTok",
      "Turn one shoot into multiple cuts, aspect ratios and language versions",
      "Keep projects, assets and versions organised for fast turnarounds",
    ],
    requirements: [
      "A showreel of short-form and commercial edits you're proud of",
      "Fluent in Premiere Pro or DaVinci Resolve, plus After Effects",
      "A sharp sense of rhythm, sound design and colour",
      "Happy to assist on shoot days with camera, lighting and sound",
      "Experience with Arabic subtitles or captions is a plus",
    ],
  },
  {
    slug: "full-stack-developer-nextjs",
    title: "Full-stack Developer (Next.js)",
    team: "Engineering",
    type: "Full-time",
    location: "Calicut (on-site)",
    summary:
      "Build fast websites, online stores, CRMs and dashboards with Next.js and TypeScript: the products our campaigns send people to.",
    responsibilities: [
      "Build marketing sites, stores and web apps in Next.js, React and TypeScript",
      "Design data models, APIs and integrations: payments, WhatsApp, CRMs and analytics",
      "Ship custom CRMs and internal dashboards for sales and operations teams",
      "Keep sites fast, accessible and search-friendly, with Core Web Vitals in the green",
      "Review code, document decisions and own deployments",
    ],
    requirements: [
      "Production experience with React and TypeScript; Next.js App Router preferred",
      "Solid back-end fundamentals: Node.js, Postgres and API design",
      "An eye for UI detail and performance, not just working features",
      "Comfortable with Git, code review and writing tests where they matter",
      "Shopify, headless CMS or React Native experience is a plus",
    ],
  },
];

/** Real, current roles only (none supplied as of 30 Sep 2026) */
const realOpenings: Opening[] = [];

/** What /careers renders: real roles on the live site; placeholders on the review copy and previews */
export const openings: Opening[] = IS_LIVE ? realOpenings : [...realOpenings, ...placeholderOpenings];

/** Perks that describe the work itself (true today) */
const workPerks: Step[] = [
  {
    title: "Real client work from week one",
    body: "You'll ship live work for brands in Kerala and the Gulf within your first weeks, not after months of internal mock-ups.",
  },
  {
    title: "Every craft under one roof",
    body: "Sit beside strategists, designers, editors and engineers, and learn how a campaign, a website and a CRM fit together.",
  },
  {
    title: "Gulf-market experience",
    // UAE: ZAJEL, Tailor on Wheels · Qatar: Blaze (Doha) · Saudi Arabia: the Tagus Global brand guidelines (brand study).
    // No "Arabic projects" claim until PENDING #22 names an Arabic reviewer.
    body: "Work on projects for Gulf brands in the UAE, Saudi Arabia and Qatar. It's experience that travels with your career.",
  },
];

/**
 * Employment benefits nobody has confirmed (written in the first commit,
 * 248dc98; no doc or founder note backs them). PRACTICES §12: nothing
 * invented on a live page, the same class as the placeholder openings.
 * Review copy only until the founder confirms them (PENDING-FROM-FOUNDER #36).
 */
const unconfirmedPerks: Step[] = [
  {
    title: "Learning budget",
    body: "Support for courses, certifications and tools that sharpen your craft, agreed with your lead.",
  },
  {
    title: "Room to grow",
    body: "Regular one-to-ones, honest reviews and a clear path into lead roles as the team grows.",
  },
];

/** What /careers renders: confirmed perks when live; the full draft list on review */
export const perks: Step[] = IS_LIVE ? workPerks : [...workPerks, ...unconfirmedPerks];

/** 150–220 word unique intro per blog category (SEO). Paragraphs split on blank lines */
export const categoryIntros: Record<string, string> = {
  "performance-marketing": `Performance marketing is advertising you judge by what it returns, not by how many people it reaches. This category collects our working notes on Meta, Google, YouTube and click-to-WhatsApp campaigns for businesses in Kerala, the rest of India and the Gulf: how to set a starting budget, how to structure accounts so the algorithms learn faster, which creative to test first, and how to read cost per lead without fooling yourself.

Most of what goes wrong in paid media happens before the ad runs. A pixel double-counts, a form goes unanswered, or a landing page crawls on a mid-range Android phone. So you'll find as much here about tracking, Conversions API, landing pages and lead quality as about bids and audiences. Budgets are shown as planning ranges in rupees, dirhams and riyals, never as promises. The same principles run our performance marketing service: agree the number that matters, measure it honestly and move money towards what works every week.`,

  "social-and-video": `Attention on social is won in the first second, and in Kerala and the Gulf it is increasingly won on video. This category covers the craft behind social media that sells: reel formats and hooks, content calendars built around festivals and seasons, working with creators, and the production choices that separate a scroll-past from a save.

We write from the edit bay as much as the strategy deck. Expect notes on planning a month of content in a single shoot day, scripting product videos that answer real buyer questions, choosing between polished brand films and phone-shot reels, and adapting one idea for Instagram, YouTube Shorts, TikTok and Snapchat without it feeling recycled. For Gulf audiences we cover bilingual captions, Ramadan and National Day calendars, and the creator and advertiser rules that now apply in markets like the UAE.

Everything here feeds two of our services: social media marketing, where we plan, publish and grow your channels month after month, and video production, where our in-house crew handles scripts, shoots and edits.`,

  "seo-and-ai-search": `Search has split in two. People still type queries into Google and pick from the map pack, but more of them now ask ChatGPT, Gemini or Google's AI answers and take the first recommendation they get. This category is about being findable in both places, whether you run a clinic in Kozhikode, a builder in Kochi or a trading company in Sharjah.

The guides start with the foundations that still decide most rankings: a complete Google Business Profile with a steady flow of reviews, pages that answer one question clearly, fast mobile load times, clean site structure and schema that tells machines what your business is. From there we move into generative engine optimisation, covering how AI assistants choose which brands to cite, why consistent name, address and phone details across directories matter, and how to write content that is easy to quote. We also cover local quirks, from Calicut versus Kozhikode to English and Arabic search in the Gulf.

It all maps to our SEO service, which rolls technical fixes, local SEO and content into one monthly programme.`,

  "branding-and-design": `A brand is the sum of small impressions: the logo on a delivery bag, the label on a shelf in Doha, the first screen of an app. This category is about designing those impressions on purpose, for businesses in Kerala, across India and in the GCC.

You'll find practical guides on what a brand identity actually includes and what it costs, how to tell whether you need a rebrand or just a refresh, and how to brief a designer so the first round lands close. For product brands we cover packaging: bilingual English and Arabic labels, standing out in crowded supermarket aisles, printer proofing and range systems that scale from one SKU to twenty. For digital products we cover UI and UX: interfaces that make sense on a first visit, dashboards people use without training, and design systems that keep a growing product consistent.

These guides sit under our branding, packaging design and UI/UX design services, because at Marketlube they are one discipline applied to different surfaces: one clear idea, applied consistently and tested against real customers rather than personal taste.`,

  "websites-and-ecommerce": `Your website is where every campaign, post and search result eventually lands, so it has to do more than look good. This category covers websites and online stores built to convert, for service businesses in Kerala, D2C brands across India and retailers selling into the UAE and Saudi Arabia.

The guides walk through the decisions owners actually face: what a business website or store should cost, when a template is enough and when a custom build pays for itself, Shopify versus WooCommerce versus headless, and how to redesign without losing the rankings you already have. We go deep on the details that quietly decide conversion, including page speed on mobile data, product pages that answer buyer questions, checkouts with UPI, cards, COD and Gulf options like Tabby and Tamara, and the tracking that tells your ad platforms who actually bought.

It all connects to our web development and e-commerce development services, where in-house engineers design, build and maintain sites on modern stacks like Next.js and Shopify. Use the guides to plan your next build, compare quotes with confidence or check whether your current site is holding your marketing back.`,

  // Xale platform release (12 Oct 2026, narrative.md 3.12 and plan.md 2.2 rule 1): the comparison is packaged tools
  // against a CRM built on Xale, never "custom-built" against "off-the-shelf"; the founder's claim carries its label
  "crm-and-automation": `Most businesses don't have a lead problem; they have a follow-up problem. Enquiries arrive from Meta ads, Google, the website and WhatsApp, then scatter across personal phones, spreadsheets and memory. This category is about closing that gap with CRMs and automation that sales teams in Kerala and the Gulf will actually use.

The guides cover lead routing and assignment, follow-up rules that fire before an enquiry goes cold, the WhatsApp Business API and shared inboxes, and dashboards that show owners where each lead came from and what happened to it. We compare packaged tools like Zoho and HubSpot with a CRM built on Xale, the CRM platform by Xale Private Limited (reported by our team), and explain when each fits. It usually comes down to how unusual your sales process is and how much of the work runs on WhatsApp and portals. For real estate, education, clinics and service businesses, we share the pipelines, stages and reports that tend to work.

This is the category closest to our CRM development service, where we build CRMs, portals and automations on Xale and connect them to the campaigns that fill them. It's the point where marketing becomes operations.`,

  // push 25 (IT plan §17.4.14): its own words, about 170; the pillar links under it are the category's services. It is
  // read only once IT1 (the app cost guide its first paragraph names) is public: the topic opens with IT1 (src/lib/blog.ts
  // TOPIC_OPENINGS). ZAJEL's portal is ours by design, not "built and runs" (ZAJEL runs it; push 25 round 1)
  "software-erp-and-apps": `These guides are for owners deciding whether to buy software or have it built. They price things with dated sources: what a custom web app, CRM or ERP costs from a lean Kerala team, what Odoo and Zoho cost over three years at 10, 25 and 50 users, and what an Android and iOS app costs by feature. They also cover the rules a system has to follow, such as e-invoicing in India and the UAE, and how to move off Tally or Excel without losing a month's books.

Where a packaged product is the better buy, they say so. The examples come from software our own team built and runs, ReelsBuddy's ERP and team apps and Xale CRM, built by the team behind Marketlube, and from the customs portal we designed for ZAJEL. When you're ready to build, our custom software, custom ERP and mobile app pages show what we make and what it starts at.`,

  playbooks: `Good marketing advice changes with the industry and the market. A builder in Calicut, a clinic in Kochi, a jewellery showroom before wedding season and a D2C brand launching in Dubai all need different channels, calendars and budgets. This category collects our playbooks for those specific situations.

Industry playbooks cover sectors such as real estate, healthcare, education, restaurants and cafés, hotels and tourism, retail and e-commerce, and jewellery. Each one sets out the problems specific to that sector, the services that tend to move the needle and the benchmarks we plan against. Market playbooks cover the places our clients sell: Kerala and the rest of India, the UAE, Saudi Arabia, Qatar and the wider GCC. They look at language, buying habits, platform mix, regulation and seasons such as Onam, Ramadan, Eid, the Dubai Shopping Festival and national days.

Each playbook links back to the matching industry or market page, where you'll find the services we recommend and the relevant work. Treat them as starting plans rather than rules: the first step in any engagement is checking the playbook against your own numbers.`,
};
