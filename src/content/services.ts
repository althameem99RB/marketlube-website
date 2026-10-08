/**
 * Services across three pillars (Grow · Brand · Build); every list, menu,
 * sitemap and count on the site derives from this array.
 * Order = display order. Titles ≤ 47 chars (layout appends " | Marketlube").
 * Meta descriptions 140–160 chars. `outcomes` are service-level targets or
 * benchmarks we plan against — never invented client results.
 * `tagline` = the big display word of the hero H1; `h1` = the keyword line
 * rendered inside the same H1 (seo-architecture.md §2.2 / §5.2). Phase B
 * (SEO-KEYWORDS §1.2, PRACTICES §3): titles verbatim from the keyword map;
 * every `h1` carries the primary keyword AND the same place as the title.
 * Pillars without a Calicut page say "Calicut, Kerala"; web, branding,
 * software and SEO (which get Calicut pages) stay Kerala-only. Only the
 * kicker's words changed: the poster word (`tagline`) and the capsule are
 * as before, so the hero design is unchanged.
 * `relatedIndustries` = industries where we have real proof for the service
 * (projects, case and brand studies, credited AI films; rechecked 1 Oct 2026);
 * a gated (noindex) industry stays in the data but isn't linked (ServiceWork).
 * FAQ `informational: true` = FAQPage markup (ranges, timelines,
 * regulations, neutral comparisons only; never a pitch).
 * Price ranges in FAQs are planning ranges — confirm before launch.
 * AI video, portals, AI automation and IT support carry no prices (quoted
 * per brief). SaaS explainer videos carry the first fixed pack price on a
 * service page (founder, 4 Oct 2026), held in `pricing`: the home FAQ's
 * typical starting points and the cost FAQs here are ranges, this is a
 * pack price. Every sentence that names it is built from those numbers
 * (src/lib/price.ts), so a price change is one edit. Terms the founder
 * hasn't set (length, formats, rounds of changes, delivery dates, tax,
 * music licences, file handover) are "agreed in your brief", never invented.
 * Release 16 (4 Oct 2026) added SaaS explainer videos (Brand) and AI
 * automation (Build): 16 services.
 */
import type { Service, ServicePricing } from "@/content/types";
import { aed, inr } from "@/lib/price";

/**
 * The three-video pack (founder, 4 Oct 2026: "prices for 3 video packages
 * starts at just 10K inr, equivalent round figure aed as well"). AED 400 is
 * the round figure for ₹10,000 at Wise's mid-market rate on 4 Oct 2026
 * (1 AED = ₹26.18, so ₹10,000 ≈ AED 382): a fixed figure, never a live
 * conversion. Read as one pack of three videos until the founder says
 * otherwise (FOUNDER-CHECKLIST, Release 16).
 */
const SAAS_PACK: ServicePricing = {
  name: "The three-video pack",
  units: 3,
  unitName: "videos",
  from: { inr: 10000, aed: 400 },
  source: "Founder, 4 Oct 2026; AED at Wise mid-market 26.18, rounded up to AED 400",
};
/** "₹10,000" and "AED 400", from the pack itself */
const PACK_INR = inr(SAAS_PACK.from.inr);
const PACK_AED = aed(SAAS_PACK.from.aed);

export const services: Service[] = [
  /* ———————————————————————— Grow ———————————————————————— */
  {
    slug: "performance-marketing",
    name: "Performance Marketing",
    pillar: "grow",
    icon: "TrendingUp",
    tagline: "Performance.",
    short: "Meta and Google ads tracked to revenue, not reach.",
    keyword: "performance marketing agency Kerala",
    title: "Performance Marketing Agency in Calicut, Kerala",
    metaDescription:
      "Performance marketing agency in Calicut, Kerala running Meta, Google and click-to-WhatsApp ads for India and UAE brands, tracked to revenue. Book an ad audit.",
    h1: "Performance marketing agency in Calicut, Kerala",
    summary:
      "Marketlube is a performance marketing agency in Calicut, Kerala, running Meta, Google and YouTube ads for brands across India, the UAE and the wider GCC. Every campaign is tracked to leads and revenue, not impressions, and budget only scales once the numbers prove it.",
    intro:
      "Your ads are live and the dashboard says reach is up. Sales are flat. If you can't say what a customer costs and what they're worth, you don't have a marketing channel. You have a monthly expense.\n\nWe fix measurement before we touch budget: pixel plus Conversions API, GA4 events and CRM feedback wired end to end. Then we run structured creative tests across Meta and Google Ads, kill losers inside a week and move money to what produces revenue. For businesses that sell in conversation, click-to-WhatsApp ads send buyers straight into a chat your team can track.\n\nThe same discipline works on both sides of the Arabian Sea. Kerala and Indian brands buy in rupees; Dubai and GCC brands buy in dirhams and riyals, around Ramadan and DSF peaks. Different auctions and different creative, but one numbers-first playbook.",
    deliverables: [
      { title: "Meta ads", body: "Facebook and Instagram campaigns from prospecting to retargeting, across lead forms, catalogue ads and Reels placements." },
      { title: "Google & YouTube ads", body: "Search, Performance Max and YouTube built on intent keywords, clean negatives and conversion-based bidding." },
      { title: "Click-to-WhatsApp funnels", body: "Ads that open a WhatsApp chat routed into your CRM, because WhatsApp is where Kerala and Gulf buyers actually reply." },
      { title: "Tracking & reporting", body: "Pixel + Conversions API, GA4 events and offline conversions feeding one weekly view: spend, CPL, ROAS, revenue." },
      { title: "Creative testing", body: "New hooks, angles and formats every week: static, carousel and video, all made by our own design and video team." },
      { title: "Landing page CRO", body: "Speed, message match and form fixes on the page the click lands on. Doubling conversion halves your cost per lead." },
    ],
    process: [
      { title: "Audit", body: "We tear down your ad accounts, tracking and last 90 days of spend, then hand you a written verdict." },
      { title: "Instrument", body: "Conversion events, CAPI, GA4 and CRM wiring go live before any budget moves." },
      { title: "Test", body: "Three to five angles per audience, with kill and scale thresholds agreed in advance." },
      { title: "Scale", body: "Budget follows evidence. Winners get fed and creative is refreshed before fatigue sets in." },
      { title: "Report", body: "A two-minute weekly dashboard and a monthly review: what we learned, what we cut, what's next." },
    ],
    outcomes: [
      { value: "< 7 days", label: "to kill a losing ad set" },
      { value: "100%", label: "of spend tracked to a source" },
      { value: "Weekly", label: "revenue reporting cadence" },
    ],
    tools: ["Meta Ads", "Google Ads", "YouTube Ads", "GA4", "Google Tag Manager", "Conversions API", "Looker Studio", "WhatsApp Business API"],
    faqs: [
      { question: "How much should I spend on ads?", answer: "In India, plan at least ₹50,000 a month in media so the algorithm has enough data to optimise; in the UAE and wider GCC, AED 5,000+. Below that, campaigns rarely leave the learning phase and every result is noise.", informational: true },
      { question: "How do you charge?", answer: "A flat monthly retainer based on scope. It's never a percentage of spend, so we have no incentive to inflate your budget. Ad spend is billed to you directly, and the ad accounts, pixels and data stay in your own business manager." },
      { question: "How fast will I see results?", answer: "Tracking and first tests go live in week one or two. Expect a clear read on cost per lead within 30 days and stable, scalable numbers by day 60–90.", informational: true },
      { question: "Are you a Google Ads agency or a Meta ads agency?", answer: "Both, and we don't pick the channel first. Google Ads captures people already searching; Meta creates demand among people who aren't yet. Most Kerala businesses need both, weighted by what the first 30 days of data say." },
      { question: "Do you run performance marketing in Dubai and Saudi Arabia?", answer: "Yes. We run Gulf campaigns from Calicut, with market-specific creative, AED and SAR budgets, and seasonal plans around Ramadan, Eid and the Dubai Shopping Festival." },
      { question: "What are click-to-WhatsApp ads?", answer: "Facebook and Instagram ads whose button opens a WhatsApp chat with your business instead of a form. They suit considered purchases such as property, education, clinics and cars, where buyers want to ask before they commit. We pair them with a CRM so no chat goes unanswered or untracked.", informational: true },
    ],
    relatedIndustries: ["education", "real-estate", "construction-interiors"],
    art: { type: "media", key: "performanceDash" },
  },
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    pillar: "grow",
    icon: "Megaphone",
    tagline: "Social.",
    short: "Reels, content and community that turn followers into buyers.",
    keyword: "social media marketing agency Kerala",
    title: "Social Media Marketing Agency, Calicut & Kerala",
    metaDescription:
      "Social media marketing agency in Calicut & Kerala: reels, content calendars and community management, with Big Deals and Willmount in our portfolio. Let's talk.",
    h1: "Social media marketing agency in Calicut & Kerala",
    summary:
      "Marketlube is a social media marketing agency in Calicut, Kerala, planning, producing and managing Instagram, Facebook, LinkedIn and YouTube content for brands across India and the Gulf. Strategy, reels, design, captions and community management come from one team, measured by saves, shares and enquiries rather than likes.",
    intro:
      "Posting every day and still hearing nothing back? Most brand feeds fail the same way: content made to fill a calendar, not to make anyone stop, save or send a message. Followers creep up; enquiries don't.\n\nWe start with what your buyers actually search, save and share, then build a monthly calendar around a few repeatable formats: reels first, carousels for depth, stories for conversion. Every post is designed, written and edited in Calicut, captioned in English or Malayalam as the audience needs, and published on a rhythm the algorithm rewards.\n\nSocial is where Kerala shops, Dubai restaurants and GCC service brands get judged before anyone calls. We run the community side too, from comments and DMs to creator and influencer collaborations. And we report on what moved enquiries, so the feed earns its budget.",
    deliverables: [
      { title: "Social strategy", body: "Audience, content pillars, formats and tone of voice written down, so every post has a job before it's made." },
      { title: "Monthly content calendar", body: "Posts, reels and stories planned 30 days ahead and approved by you in one sitting." },
      { title: "Reels production", body: "Scripted, shot and edited short-form video built for the first three seconds, which decide reach." },
      { title: "Design & copywriting", body: "Carousels, statics and captions in your brand system, in English or Malayalam." },
      { title: "Community management", body: "Comments and DMs answered in business hours, with sales enquiries handed to your team or CRM." },
      { title: "Influencer & creator collabs", body: "Kerala and Gulf creators shortlisted by audience fit, briefed, contracted and tracked by code or link." },
    ],
    process: [
      { title: "Listen", body: "We audit your feed, your competitors and what customers save, share and ask about in DMs." },
      { title: "Plan", body: "Pillars, formats and a 30-day calendar, agreed with you before production starts." },
      { title: "Produce", body: "Shoots, edits, design and captions made in batches, so quality doesn't slip mid-month." },
      { title: "Publish & engage", body: "Posts go out when your audience is online; replies and DM hand-offs are handled daily." },
      { title: "Review", body: "A monthly report on reach, saves, shares and enquiries, and on what changes next month." },
    ],
    outcomes: [
      { value: "30 days", label: "of content approved before the month starts" },
      { value: "< 4 hours", label: "reply target on comments and DMs, business hours" },
      { value: "2", label: "caption languages: English and Malayalam" },
    ],
    tools: ["Instagram", "Facebook", "LinkedIn", "YouTube Shorts", "Meta Business Suite", "Meta Ads", "Adobe Creative Cloud", "Figma"],
    faqs: [
      { question: "How much does social media management cost in Kerala?", answer: "Most retainers fall between ₹25,000 and ₹80,000 a month, depending on how many reels, posts and platforms you need; shoot days and ad spend are separate. Gulf retainers usually start around AED 3,500 a month. You get a fixed monthly scope in writing before we start.", informational: true },
      { question: "How many posts and reels will we get?", answer: "It depends on the plan, but a typical growth scope is 12–16 feed posts and 6–10 reels a month, plus stories. We'd rather publish fewer, better pieces than fill a grid with filler." },
      { question: "Do you shoot the content, or do we?", answer: "Either works. We run planned shoot days in Calicut and across Kerala for reels and product content, and turn your own phone footage into edits when speed matters more than polish." },
      { question: "Are you an Instagram marketing company, or do you handle other platforms?", answer: "Instagram is usually the centre for consumer brands in Calicut and across Kerala, but we also run Facebook, LinkedIn for B2B and YouTube Shorts. We pick platforms by where your buyers are, not by habit." },
      { question: "Do you do influencer marketing in Kerala and the UAE?", answer: "Yes. We shortlist creators by audience fit and engagement quality rather than follower count, handle briefs and usage rights, and track each collaboration with codes or links so you can see what it returned." },
      { question: "Can you manage social media for our Dubai brand?", answer: "Yes. We run Gulf accounts from Calicut, as for Tailor on Wheels in the UAE, with GCC posting hours and seasonal calendars for Ramadan, Eid, National Day and DSF. Approvals happen over WhatsApp or email, whichever you prefer." },
    ],
    relatedIndustries: ["education", "construction-interiors", "real-estate", "hotels-tourism", "fashion-textiles"],
    art: { type: "media", key: "evergreenFeed" },
  },
  {
    slug: "seo",
    name: "SEO & AI Search",
    pillar: "grow",
    icon: "Search",
    tagline: "Found.",
    short: "Rank on Google and get cited in AI answers.",
    keyword: "SEO company Kerala",
    title: "SEO Company in Kerala for Google & AI Search",
    metaDescription:
      "SEO company in Kerala for Google and AI search: technical SEO, local SEO, Google Business Profile and GEO for brands in India and the Gulf. Get an SEO audit.",
    h1: "SEO company in Kerala for Google & AI search",
    summary:
      "Marketlube is an SEO company in Calicut, Kerala, helping businesses across India and the Gulf rank on Google and get cited by AI answer engines such as ChatGPT, Gemini and Google's AI Overviews. Technical SEO, local SEO, content and generative engine optimization (GEO) run as one programme.",
    intro:
      "Your competitors show up when someone in Calicut searches for what you sell. You don't. Or you're on page two, which amounts to the same thing. And buyers now ask ChatGPT and Google's AI Overviews for recommendations, and those answers quote someone else.\n\nWe start with the technical floor: crawlability, Core Web Vitals, schema and a clean site architecture. Then local SEO (Google Business Profile, reviews and location pages that genuinely serve each area) and content built around the questions buyers actually type. For online stores, e-commerce SEO means category and product pages structured to rank, not just a blog.\n\nGenerative engine optimization (GEO) is the newest layer: answer-first pages, structured data and mentions across the web, so AI engines can understand and quote you accurately. It's the work good SEO has always needed, written for machines that summarise as well as the ones that rank.",
    deliverables: [
      { title: "Technical SEO audit", body: "A prioritised fix list covering crawl, indexation, Core Web Vitals, schema and redirects, then the fixes." },
      { title: "Local SEO & Google Business Profile", body: "Profile optimisation, categories, photos, a review flow and consistent NAP, so you win the map pack." },
      { title: "Keyword & content strategy", body: "Pages and articles mapped to buyer intent, with service, location and comparison queries first." },
      { title: "GEO for AI answers", body: "Answer-first copy, structured data and entity signals that help ChatGPT, Gemini and AI Overviews cite you." },
      { title: "E-commerce SEO", body: "Category architecture, product schema, faceted-navigation control and feeds for Shopify and WooCommerce stores." },
      { title: "Links & digital PR", body: "Directory, partner and press mentions earned the clean way. No link farms, no private blog networks." },
    ],
    process: [
      { title: "Audit", body: "Technical crawl, rankings, competitors and Search Console data, summarised in a plain-English report." },
      { title: "Fix", body: "Technical and on-page fixes ship first, because they're the fastest wins and everything else depends on them." },
      { title: "Build", body: "New pages and content on a monthly plan, each targeting one clear search intent." },
      { title: "Earn", body: "Reviews, citations and mentions that build authority with Google and with AI engines." },
      { title: "Measure", body: "Monthly reporting on rankings, organic leads and AI-answer visibility, plus next month's plan." },
    ],
    outcomes: [
      { value: "2.5 seconds", label: "maximum LCP we target on every money page" },
      { value: "3–6 months", label: "typical window to move competitive terms" },
      { value: "Monthly", label: "rankings, leads and AI-visibility report" },
    ],
    tools: ["Google Search Console", "GA4", "Semrush", "Ahrefs", "Screaming Frog", "PageSpeed Insights", "Google Business Profile", "Schema.org"],
    faqs: [
      { question: "How long does SEO take to work?", answer: "Technical fixes and local SEO can move within 4–8 weeks. Competitive terms usually take 3–6 months of consistent work. Anyone promising page one in two weeks is selling something else.", informational: true },
      { question: "How much do SEO services cost in Kerala?", answer: "Most monthly SEO programmes fall between ₹20,000 and ₹75,000, depending on site size, competition and how much content you need. Gulf-market SEO typically starts around AED 3,500 a month. One-off technical audits are also available.", informational: true },
      { question: "What is GEO (generative engine optimization)?", answer: "GEO is making your site easy for AI engines such as ChatGPT, Gemini, Perplexity and Google's AI Overviews to understand, trust and quote. In practice: clear answers near the top of pages, structured data, consistent business information and mentions on sites those engines already cite.", informational: true },
      { question: "Do you do local SEO for Calicut and Kerala businesses?", answer: "Yes, and for most local businesses it's the highest-return part of SEO. We optimise your Google Business Profile, fix citations, set up a review flow and build location pages that genuinely serve each area, never thin doorway pages." },
      { question: "Can you do SEO for Dubai, the UAE and Saudi Arabia?", answer: "Yes. Gulf SEO needs its own research: English and Arabic queries, local directories and a Google Business Profile per location. We build market-specific pages rather than stretching one page across every country." },
      { question: "Do you guarantee rankings?", answer: "No, and nobody honestly can. Google doesn't sell positions. We commit to the work, the fixes and transparent monthly numbers, and agree target keywords and traffic goals with you up front." },
    ],
    relatedIndustries: ["education"],
    art: { type: "media", key: "skymarkLaptop" },
  },

  /* ———————————————————————— Brand ———————————————————————— */
  {
    slug: "branding",
    name: "Branding",
    pillar: "brand",
    icon: "PenTool",
    tagline: "Brand.",
    short: "Identity systems that make you the obvious choice.",
    keyword: "branding agency Kerala",
    title: "Branding Agency in Kerala for India & the Gulf",
    metaDescription:
      "Branding agency in Kerala: brand strategy, logo design, identity systems and rebranding for businesses in Calicut, India and the Gulf. Start with a workshop.",
    h1: "Branding agency in Kerala for India & the Gulf",
    summary:
      "Marketlube is a branding agency in Calicut, Kerala, creating brand strategy, logo design and complete identity systems for businesses across India and the GCC. We then carry the identity onto signage, packaging, websites and social, so the brand looks the same everywhere it's seen.",
    intro:
      "Customers decide whether you're premium or cheap in the first second, before they read a word. If your logo was made in a hurry, your signage doesn't match your Instagram and your packaging looks like a competitor's, you pay a trust tax on every sale.\n\nOur branding starts with strategy: who you're for, what you stand against and the one idea the brand has to own. From that comes brand identity design, covering logo and monogram, colour, type, photography direction and a guidelines book your team, printers and future agencies can actually follow.\n\nRebranding an established business is a different job: we keep the equity customers recognise and fix what holds you back. Either way, the identity ships onto real touchpoints, from signage, vehicles and uniforms to packaging, web and social, for brands in Kerala, across India and in Dubai and the wider Gulf.",
    deliverables: [
      { title: "Brand strategy", body: "Positioning, audience, personality and messaging pillars: the thinking the visuals stand on." },
      { title: "Logo & monogram", body: "A primary logo, lockups (Arabic or Malayalam where needed) and a mark that still works at app-icon size." },
      { title: "Visual identity system", body: "Colour, typography, iconography, patterns and photography direction, designed as one system." },
      { title: "Brand guidelines", body: "A clear, practical guide your team, printers and future agencies can apply without calling us." },
      { title: "Touchpoint rollout", body: "Stationery, signage, vehicles, uniforms and social templates, designed and print-ready." },
      { title: "Rebrands & refreshes", body: "An audit of the equity worth keeping, then a staged rollout so customers follow you through the change." },
    ],
    process: [
      { title: "Discover", body: "A workshop with founders and key staff, plus a review of competitors, customers and every current touchpoint." },
      { title: "Define", body: "Positioning, personality and the one idea the brand has to own, agreed in writing." },
      { title: "Design", body: "Three distinct creative routes shown in real contexts. Then we refine the one you choose." },
      { title: "Deliver", body: "Final artwork, guidelines and source files, rolled out across your priority touchpoints." },
    ],
    outcomes: [
      { value: "3", label: "distinct creative routes before we refine one" },
      { value: "4–6 weeks", label: "typical workshop-to-guidelines timeline" },
      { value: "100%", label: "of source files and IP handed to you" },
    ],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "After Effects", "Figma", "Pantone"],
    faqs: [
      { question: "How much does branding cost in Kerala?", answer: "A focused logo-and-essentials package typically starts around ₹60,000. A complete identity with strategy, guidelines and rollout usually lands between ₹1.5 and ₹4 lakh. Gulf projects typically run AED 8,000–25,000, depending on scope.", informational: true },
      { question: "How long does a branding project take?", answer: "Most identity projects take 4–6 weeks from workshop to final guidelines. A rebrand with a large rollout across signage, fleet and packaging takes longer, so we plan it in phases.", informational: true },
      { question: "Do you only design logos?", answer: "We'll design a standalone logo if that's what you need, but the logo is the signature, not the brand. The brand is the whole system of positioning, colour, type and tone, and it's that system that makes you recognisable even when the logo isn't visible." },
      { question: "Should we rebrand or refresh?", answer: "If customers already recognise you and the problem is inconsistency or dated execution, refresh. If your positioning has changed, whether that's a new market, a new price point or a move into the Gulf, rebrand. You'll get a straight recommendation after the discovery workshop.", informational: true },
      { question: "Do we own the logo and files?", answer: "Yes. On final payment, full intellectual property and every source file (AI, PDF, SVG, PNG) transfer to you. We keep the right to show the work in our portfolio unless you ask us not to." },
      { question: "Can you design Arabic versions for the Gulf market?", answer: "Yes. We draw Arabic lockups that match the Latin logo in weight and rhythm, instead of typing the name in a default Arabic font." },
    ],
    relatedIndustries: ["restaurants-cafes", "education", "hotels-tourism", "automotive"],
    art: { type: "media", key: "kursiiHero" },
  },
  {
    slug: "packaging-design",
    name: "Packaging Design",
    pillar: "brand",
    icon: "Package",
    tagline: "Shelf.",
    short: "Packs and labels that win the shelf in Kerala and the Gulf.",
    keyword: "packaging design company Kerala",
    // Wave 3 (content-wave-3-plan §5, 7 Oct 2026): "Label" joins the title (Kerala searches "label design" more
    // than "packaging design", Google Trends IN-KL 2022 to 2025); the H1 kicker carries "product packaging design
    // company in kerala" (autocomplete). Never "product design" in the title (in Kerala that means industrial
    // design and courses), and the page never claims FSSAI approval (the FSSAI FAQ answers the search instead).
    title: "Packaging & Label Design Company in Kerala",
    metaDescription:
      "Packaging design company in Kerala for food, FMCG and D2C brands: product packs, FSSAI labels, pouches, boxes and Gulf packs, as for Proteinuts. Get a quote.",
    h1: "Product packaging and label design company in Kerala",
    summary:
      "Marketlube is a packaging design company in Calicut, Kerala, designing product packaging, labels, pouches and boxes for food, spice, tea, beauty and D2C brands selling in shops, online and in the GCC. Structure, graphics, bilingual Arabic/English layouts, print collateral and print-ready artwork are handled by one team.",
    intro:
      "On a crowded shelf you get about three seconds. If a shopper can't tell what you are, why you're better and which variant they're holding from two metres away, the brand beside you gets the sale, however good your product is.\n\nWe design packaging for how it's actually bought: shelf blocking, a hierarchy that reads at distance, flavour and variant systems that scale across a range, and label design that fits FSSAI declarations without wrecking the front panel. Then we sweat the unglamorous part (dielines, bleeds, colour separations and printer proofs) so what comes off the press matches the screen.\n\nKerala food, spice and tea brands increasingly sell into Dubai and the wider Gulf, and GCC shelves have their own rules: bilingual Arabic/English packs, different nutrition panels and importer details. We design for both markets from the start, along with the catalogues, brochures and point-of-sale material that go with a launch.",
    deliverables: [
      // wave 3 (plan §5 item 5): renamed from "Pack & label design"; laid out "to the rules", never "approved" (see the FSSAI FAQ)
      {
        title: "Label design to FSSAI rules",
        body: "A front-of-pack hierarchy that reads in seconds, then the label laid out to the FSS Labelling and Display Regulations and the Legal Metrology rules, checked by your food technologist before print.",
      },
      { title: "FMCG range architecture", body: "One system across SKUs, sizes and sub-brands, so the whole range blocks together on shelf." },
      { title: "Bilingual Arabic/English packs", body: "GCC-ready layouts with Arabic set properly, right to left and with matched weights." },
      { title: "Structure & dielines", body: "Boxes, pouches, jars, sleeves and mailers, with dielines built to your converter's specs." },
      { title: "3D renders & mock-ups", body: "Photoreal renders for pitch decks and pre-launch ads before stock is printed, and the listing images marketplaces ask for." },
      // the catalogues FAQ folded in here (plan §5 item 6: nine FAQs were too many)
      {
        title: "Print & catalogues",
        body: "Catalogues, brochures, company profiles, POS and shelf talkers in the same system as the packs, pre-press checked and proofed with your printer.",
      },
    ],
    process: [
      { title: "Shelf audit", body: "We study your category on real shelves and marketplaces to see what the leaders do and where the gap is." },
      { title: "Concepts", body: "Two or three design directions on the hero SKU, shown as renders in shelf context." },
      { title: "Range rollout", body: "The chosen route extended across every SKU, size and language version." },
      { title: "Pre-press", body: "Dielines, colour, barcodes and legal text checked; proofs approved with your printer before the run." },
    ],
    outcomes: [
      { value: "2 metres", label: "shelf-distance test every front panel must pass" },
      { value: "EN + AR", label: "bilingual packs set natively for GCC shelves" },
      { value: "3–5 weeks", label: "typical brief-to-print-ready timeline per range" },
    ],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "Adobe Substance 3D", "Blender", "Pantone"],
    faqs: [
      { question: "How much does packaging design cost?", answer: "Label or pack design for a single SKU typically starts around ₹20,000–₹40,000. A full range system with structure, variants and renders usually lands between ₹75,000 and ₹3 lakh. Bilingual GCC packs typically start from AED 2,500 per SKU.", informational: true },
      // Checked on fssai.gov.in, 7 Oct 2026 (wave 3 plan §3.1 and §5 item 6: never "FSSAI approved"):
      // - FSS Act, 2006 (fssai.gov.in/upload/uploadfiles/files/FOOD_ACT.pdf): s. 23(1), no packaged food may be sold
      //   unless "marked and labelled in the manner as may be specified by regulations"; s. 23(2), every food business
      //   operator "shall ensure" its labelling doesn't mislead; s. 38, a Food Safety Officer may sample food on sale and
      //   seize food that contravenes the Act or the regulations.
      // - FSS (Labelling and Display) Regulations, 2020, compendium Version VIII of 09.09.2025
      //   (fssai.gov.in/upload/uploadfiles/files/Comp_Labelling%20Display_Version%20VIII_09_09_2025.pdf): reg. 1(2)
      //   "prescribe the labelling requirements of pre-packaged foods"; reg. 1(3) the "Food Business Operator shall
      //   comply". The regulations set no step where FSSAI approves a label or pack design before print.
      // "Most" packaged foods because some products need FSSAI's own approval before sale (non-specified foods go
      // through product approval: FSSAI's food import FAQ, fssai.gov.in/upload/uploadfiles/files/FAQs_Food_Import_15_01_2020.pdf).
      {
        question: "Is your label design FSSAI approved?",
        answer:
          "No, because for most packaged foods FSSAI doesn't approve label or pack designs before they are printed. Its Labelling and Display Regulations, 2020 set what a label must say, the food business is responsible for following them, and food safety officers check packs on sale. We lay out the mandatory details to those regulations and the Legal Metrology rules, and your food technologist or regulatory consultant signs off the text before the print run.",
        informational: true,
        link: { text: "Labelling and Display Regulations, 2020", href: "/blog/fssai-labelling-requirements" },
      },
      { question: "Do you design bilingual Arabic/English packaging for the GCC?", answer: "Yes. GCC labelling standards require Arabic on food and many consumer products, so we design both languages into the layout from day one instead of squeezing Arabic in later. Final regulatory text comes from your importer or compliance consultant; we set it correctly." },
      // Proteinuts: only what its two /work pages publish (the flavour-banded tubs, the renders, the store matched to the
      // packaging system). Where it sells and the store's address are not published (plan §11 Q6), so neither is named.
      {
        question: "Can you design packaging for products sold on Amazon, Flipkart or your own store?",
        answer:
          "Yes. A pack that sells online has to read as a small square on a phone as well as on a shelf. For Proteinuts we designed a white tub with a colour band for each flavour and the product renders for its launch, and its online store was designed to match the same packaging system, so the pack, the renders and the store read as one brand. For marketplaces we also make the renders and listing images they ask for.",
        link: { text: "its online store", href: "/work/proteinuts-ecommerce" },
      },
      { question: "Can you handle FMCG packaging for a whole product range?", answer: "Yes. Range architecture is where a lot of FMCG packaging in India goes wrong, so we build one system for colour coding, variant naming and hierarchy. The fifteenth SKU should look as intentional as the first." },
      // "product design" in Kerala searches means industrial design, courses and jobs (plan §3.1): answered, never claimed
      {
        question: "Do you do product design as well as packaging?",
        answer:
          "We design the packaging, labels and 3D renders for physical products, and the screens of digital products through our UI/UX design work. We don't do industrial or mould design, so the shape of the product itself needs an industrial designer, and we're happy to work alongside one.",
        link: { text: "UI/UX design", href: "/services/ui-ux-design" },
      },
      { question: "Do you work with our printer?", answer: "Yes. We build dielines from your converter's specs, prepare separations and barcodes, and check proofs with the printer before the run. If you don't have a printer yet, we can suggest options in Kerala for you to quote." },
      { question: "How long does packaging design take?", answer: "A single label can be print-ready in two to three weeks. A full range with structure and bilingual versions typically takes three to five weeks, plus printer proofing time.", informational: true },
    ],
    relatedIndustries: ["fmcg-food-brands", "restaurants-cafes", "hotels-tourism"],
    art: { type: "media", key: "teaBoxes" },
    // wave 3: retitled, the label deliverable renamed, the FSSAI, e-commerce and product design FAQs added (catalogues folded into a deliverable)
    updated: "2026-10-07",
  },
  {
    slug: "video-production",
    name: "Video Production",
    pillar: "brand",
    icon: "Clapperboard",
    tagline: "Motion.",
    short: "Ad films, reels and product shoots that stop the scroll.",
    keyword: "video production company Kerala",
    title: "Video Production Company in Calicut, Kerala",
    metaDescription:
      "Video production company in Calicut, Kerala making ad films, reels, product shoots and 3D product films for Kerala and Gulf brands like Bosq. Plan your shoot.",
    h1: "Video production company in Calicut, Kerala",
    summary:
      "Marketlube is a video production company in Calicut, Kerala, making ad films, reels, product shoots and brand films for businesses across India and the GCC. Scripting, shooting, editing, motion graphics and sound are handled by one team, and every edit is cut for the platform it will run on.",
    intro:
      "Beautiful video that nobody watches past the second second is an expensive screensaver. Most brand films are made for the launch event, then chopped into ads that were never designed to work in a feed.\n\nWe plan video backwards from where it will run. A reel needs a hook in the first three seconds and has to make sense on mute; a YouTube pre-roll has to land before the skip button; a product shoot has to sell texture and scale on a phone screen. Scripts, storyboards and shot lists are written with that in mind before a camera comes out.\n\nFrom our base in Calicut we shoot studio product work, locations, events and festivals across Kerala, and deliver every project in vertical, square and wide cuts. When a product is better rendered than shot, we make 3D product films too, like the three chair films we made for Bosq. As ad film makers for Kerala and Gulf brands, we also edit with the performance data: when a hook wins, we cut more versions of it.",
    deliverables: [
      { title: "Ad films", body: "Scripted TV and digital commercials, from concept and casting to final grade and sound mix." },
      { title: "Reels production", body: "Short-form video scripted, shot and edited in batches for Instagram, YouTube Shorts and Stories." },
      { title: "Product shoots", body: "Studio video and stills that show texture, scale and use, made for ads, marketplaces and your website." },
      { title: "Brand & corporate films", body: "Founder stories, facility tours, event coverage and testimonials that build trust before the sales call." },
      // release 16: software and app explainers have their own page (no shared intent)
      {
        title: "Motion graphics",
        body: "Animated logos, kinetic type and subtitles that make video work on mute. Explainer videos for software and apps have their own page.",
        link: { text: "Explainer videos for software and apps", href: "/services/saas-explainer-videos" },
      },
      { title: "Ad-ready cutdowns", body: "Every shoot delivered in 9:16, 1:1 and 16:9, with hook variants ready for testing." },
    ],
    process: [
      { title: "Brief & script", body: "Objective, audience and platform first; then script, storyboard and shot list for approval." },
      { title: "Pre-production", body: "Locations, talent, props and schedule locked, so shoot day runs to plan." },
      { title: "Shoot", body: "A lean crew, the right kit for the job and a director who knows what the edit needs." },
      { title: "Edit & finish", body: "Edit, colour grade, sound design and captions, with one structured round of feedback." },
      { title: "Versions", body: "Cutdowns for every placement and hook variants for ad testing." },
    ],
    outcomes: [
      { value: "< 3 seconds", label: "to the hook in every ad edit" },
      { value: "3 formats", label: "vertical, square and wide from every shoot" },
      { value: "72 hours", label: "target first cut for reel batches" },
    ],
    tools: ["DaVinci Resolve", "Adobe Premiere Pro", "After Effects", "Adobe Audition", "Frame.io", "Instagram Reels", "YouTube"],
    faqs: [
      { question: "How much does video production cost in Kerala?", answer: "Monthly reel batches typically work out at ₹8,000–₹25,000 per finished reel. Product shoots start around ₹30,000 a day. Ad films usually range from ₹1.5 lakh to ₹6 lakh depending on cast, locations and post-production; Gulf productions are quoted per project in AED.", informational: true },
      { question: "Are you ad film makers or a reels agency?", answer: "Both, and the same team does both on purpose: ad films sharpen the craft, reels teach us what holds attention. Most Kerala brands need a hero film a year and a steady stream of reels, cut from the same shoots where possible." },
      { question: "Can you shoot in our factory, store or in Dubai?", answer: "We shoot on location in factories, showrooms, restaurants and resorts across Kerala, and in studio for tabletop product work. Dubai and GCC brands can ship products to Calicut for studio shoots; on-location Gulf shoots are scoped per project." },
      { question: "How long does a video take?", answer: "Reel batches usually go from shoot to first cuts within a few days. An ad film typically takes 3–5 weeks from brief to final delivery, most of it in pre-production, which is where good films are really made.", informational: true },
      { question: "Who owns the footage?", answer: "You own the final videos outright. Raw footage is archived and available on request, and talent and music rights are cleared for the platforms and duration agreed in the brief." },
      { question: "Do you add Malayalam or English subtitles?", answer: "Yes. We subtitle and version edits in English and Malayalam, and design captions to be legible on a phone with the sound off. That's how most social video is watched." },
    ],
    relatedIndustries: ["education", "real-estate", "construction-interiors", "fmcg-food-brands"],
    art: { type: "media", key: "videoKV" },
  },
  {
    slug: "ai-video-production",
    name: "AI Video Production",
    pillar: "brand",
    icon: "Film",
    tagline: "Imagined.",
    // release 16 (plan §1.1 with the critique): no count of films while the lounge-chair film's status is open,
    // no "explainers" (none on file), no GCC beyond the UAE, and the films this page plays named once. Labels:
    // only our own showcase is checked (every film labelled AI-made); clients' own posts are not (FOUNDER-CHECKLIST
    // R16-19), so the copy speaks for the showcase. Ynad Mount Resort's film plays in the gallery and its name is
    // in the meta description, but the intro doesn't use it until R16-18 (is the resort shown the real property?)
    short: "AI ad, festive and product films, directed by people.",
    keyword: "AI video production company Kerala",
    title: "AI Video Production Company in Kerala & UAE",
    metaDescription:
      "AI video production company in Kerala: AI films for ZAJEL in Dubai, Selvi Furniture and Ynad Mount Resort, scripted and edited in Calicut. Let's talk.",
    h1: "AI video production company in Kerala & UAE",
    summary:
      "Marketlube is an AI video production company in Calicut, Kerala, making ad films, festive and product films and reels with generative AI for brands across India and the UAE. Our video team writes, directs and edits every film, using AI for the scenes that would be slow or costly to shoot, and every film on our showcase is labelled AI-made.",
    intro:
      "Some films are too expensive to shoot and too important to skip. A sofa flown over the city by helicopter, a launch ad set in the monsoon, a story about a place you can't fly a crew to: that's where AI video earns its place.\n\nWe treat AI as a production tool, not a shortcut. Every film starts with a script and style frames you approve. Scenes are generated, reviewed and regenerated until they hold together, then our editors add voice, music, captions and your real brand assets. When your actual product, premises or people need to be on screen, we film them, or mix that footage with generated scenes.\n\nAmong the films on this page are ZAJEL's Dubai courier film “Every city has its rhythm”, Tailor on Wheels' Eid film “Once, she stitched” for the UAE, and festive and product films for Selvi Furniture. We're open about how they're made: every film on our showcase is labelled AI-made, and we follow each platform's rules on AI disclosure. You get the speed of AI video creation with the judgement of the team that makes our ad films and reels.",
    deliverables: [
      { title: "AI ad films", body: "15–60 second ads built scene by scene from an approved script, cut for every placement they'll run in." },
      // release 16: designed motion from a product's own screens is the SaaS videos page's, not this one's
      {
        title: "Service explainers",
        body: "Short films that show how a service works, for your website, sales decks and WhatsApp, without a shoot. For software, we animate your real screens instead: see SaaS explainer videos.",
        link: { text: "SaaS explainer videos", href: "/services/saas-explainer-videos" },
      },
      { title: "AI reels", body: "Vertical films in monthly batches, with hooks and captions written for Instagram and YouTube Shorts." },
      { title: "Hybrid edits", body: "Your real product and brand footage combined with generated scenes, motion graphics and subtitles." },
      // no Malayalam voice-over or dub on file yet (R16-10): a capability "on request", never a delivered one
      { title: "Voice-over & dubbing", body: "English voice-overs, with Malayalam and other languages on request." },
      { title: "Versions for testing", body: "Hook, language and format variants in 9:16, 1:1 and 16:9, ready for ad testing." },
    ],
    process: [
      { title: "Brief & script", body: "Objective, audience and platform first; then a script and scene list for your approval." },
      { title: "Style frames", body: "Key frames generated to lock the look, characters and colour before anything moves." },
      { title: "Generate", body: "Scenes generated, reviewed and regenerated until they're consistent, accurate and on brand." },
      { title: "Edit & finish", body: "Edit, voice, music, sound design and captions, with one structured round of feedback." },
      { title: "Label & deliver", body: "Final cuts in every format you need, each AI film labelled as AI-made." },
    ],
    // targets (critique §3): whole films are labelled, never a promise about every shot (no hybrid film is on file)
    outcomes: [
      { value: "Every AI film", label: "we deliver, labelled as AI-made" },
      { value: "24 hours", label: "to your AI video, polished for your brand" },
      { value: "3 formats", label: "vertical, square and wide from every film" },
    ],
    // Tool categories, not brands — swap in the exact AI tools the team uses
    tools: ["Text-to-video", "Image-to-video", "AI voice & dubbing", "AI upscaling", "Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Frame.io"],
    // Release 16 (critique §2): the FAQs answer questions about hiring us. The informational intents (AI or a
    // shoot, labelling rules, AI video costs) are C26's (ai-video-ads-vs-shoot), so the answers here are short
    // and link down to it; only the definition keeps FAQPage markup (one item: no FAQPage block is emitted).
    // "Can you make AI videos in Malayalam?" is off until the founder confirms a Malayalam voice-over or dub
    // exists (AI video Q7, FOUNDER-CHECKLIST Release 16), and the commercial-use line on tools waits for Q5.
    faqs: [
      { question: "What is AI video production?", answer: "Making video with generative AI tools (text-to-video, image-to-video, AI voice and upscaling) inside a normal production process. A person still writes the script, directs the look, picks every shot and edits the film; AI replaces the camera for scenes that would be slow, costly or impossible to film.", informational: true },
      {
        question: "When is AI the better choice than a shoot?",
        answer: "When the idea needs places, seasons or scale you can't easily film, or many versions fast. When buyers need to see your actual product, premises or team, film it, and many projects mix both. Our guide to AI video ads and a real shoot walks through the choice.",
        link: { text: "Our guide to AI video ads and a real shoot", href: "/blog/ai-video-ads-vs-shoot" },
      },
      { question: "Can you use our real product, team or voice?", answer: "Your product, yes: we work from your real photos and footage and check every frame against the real thing, because AI can drift on logos, labels and shapes. Your team or your voice, only with each person's written consent. We never recreate anyone's face or voice without it." },
      // India's labelling rules (the IT Rules amendment, G.S.R. 120(E), and ASCI's guideline) are C26's to set
      // out (critique §2): this answer says what we do and points down to the post (plain text until 5 Nov).
      // Only our own showcase is checked for labels; clients' own posts are not yet (FOUNDER-CHECKLIST R16-19)
      {
        question: "How do you label AI films?",
        answer: "Every film on our showcase is labelled AI-made, and we follow each platform's disclosure rules wherever a film runs; YouTube and Meta both ask for realistic AI-generated content to be disclosed. India's labelling rules, and when a label is required, are in our guide to AI-generated video ads.",
        link: { text: "our guide to AI-generated video ads", href: "/blog/ai-video-ads-vs-shoot" },
      },
      // The buyer's "best" phrase (critique §11) in a neutral checklist that ranks nobody: FAQ questions render as
      // summary text, never as a title or heading. "AI video agency" once, in the answer (no tool claim until Q5)
      { question: "How do you choose the best AI video production company in Kerala?", answer: "Whichever AI video agency you talk to, us included, ask to watch whole films with sound, not a reel of highlights; whether AI footage is labelled; whether faces and voices are used only with written consent; who owns the files and prompts; and which scenes are filmed and which are generated. Our answers: every film on this page plays in full and is labelled AI-made, we never recreate a face or voice without written consent, you own the films we deliver, and the scene list you approve says what is generated." },
      { question: "How do you price an AI video?", answer: "Per brief. The price follows the film's length, the number of scenes, how many versions and formats you need, and whether real footage or a voice-over goes in. You get a written quote before anything starts." },
      { question: "Who owns the finished AI videos?", answer: "You own the final films we deliver. Music and fonts are licensed for the platforms and period agreed in the brief. Copyright law on AI-generated material is still evolving, so we keep scripts, prompts and project files on record." },
    ],
    relatedIndustries: ["retail-ecommerce", "hotels-tourism", "fashion-textiles"],
    art: {
      type: "mock",
      variant: "video",
      brand: "AI Films",
      palette: ["#0b0d12", "#ffd23f", "#f1ece2"],
      headline: "Labelled as AI-made",
    },
  },
  {
    // Release 16 (founder, 4 Oct 2026: "make this a page too ... prices for 3 video packages starts at just
    // 10K inr"): motion videos made from a software product's own screens, proven by the ten we made for Xale
    // CRM (content/showcase/saas-videos.ts, the only VideoObjects for them). Software, apps and AI products
    // only: shoots and physical products stay with video production, generated scenes with AI video.
    slug: "saas-explainer-videos",
    name: "SaaS Explainer Videos",
    pillar: "brand",
    icon: "Video",
    tagline: "Explained.",
    short: "Short motion videos that show your software doing its job.",
    keyword: "SaaS explainer video company",
    title: "SaaS Explainer Video Company in Calicut, Kerala",
    metaDescription: `SaaS explainer videos, three from ${PACK_INR}: short motion videos made in Calicut, Kerala from your product's own screens. Watch the ten we made for Xale CRM.`,
    h1: "SaaS explainer video company in Calicut, Kerala",
    summary: `Marketlube is a SaaS explainer video company in Calicut, Kerala, making short motion videos from your software's own screens for ads, websites, sales decks and WhatsApp. A pack of three videos starts at ${PACK_INR}, or from ${PACK_AED} for companies in the UAE and GCC. The ten videos we made for Xale CRM, built by the team behind Marketlube, play in full on this page.`,
    intro:
      "People don't buy software from a feature list. They buy it when they see it working, and a feed gives you a few seconds to show them.\n\nWe make short motion graphics videos from your product's own screens: animated explainer videos, product demo videos and launch videos for SaaS products, apps and AI tools. Each one takes a problem your buyer has, shows the feature that fixes it in your real interface, and ends on one step, such as booking a demo, starting a trial or messaging you on WhatsApp. Scripts, motion, voice-over and music are handled by one team in Calicut, and every video is cut for the place it will run, from a Meta feed to a sales follow-up.\n\nWe learned this on a product our own team built. Xale CRM, made for study abroad consultancies by the team behind Marketlube, needed videos a busy owner would watch to the end, so we made the ten on this page: hook ads, feature explainers, two films on Xale AI and a one-minute product tour. As a growth partner, we judge a video by what happens after it's posted, which is why each one gets a single job and a single call to action. Software companies anywhere in India or the Gulf can run the whole job with us on calls and WhatsApp.",
    deliverables: [
      { title: "Hook ads", body: "Short ads that open on your buyer's problem and show the fix inside your product, cut for Meta, YouTube and LinkedIn." },
      { title: "Feature explainers", body: "One feature per video, shown working in your real interface, so a buyer gets it in a single watch." },
      { title: "AI feature demos", body: "A question asked and the answer on screen: what your AI does, shown on demo data, as in our two films on Xale AI." },
      { title: "Product tours", body: "A walk through your app for your website, sales decks and demo follow-ups, like Xale's one-minute tour." },
      // shoots stay with video production ("motion graphics company kerala" too: SEO-KEYWORDS §1.2)
      {
        title: "Launch videos",
        body: "Short films for a new product, feature or price, ready for the day you announce it. When a launch needs people or a physical product on camera, our video production team films it.",
        link: { text: "video production", href: "/services/video-production" },
      },
      { title: "Captions & versions", body: "On-screen text that works on mute, other formats such as 9:16, 1:1 and 16:9, and hook variants for ad testing." },
    ],
    process: [
      { title: "Brief", body: "A short call or a WhatsApp voice note: who buys, what slows them down and which features to show. You send screenshots or a demo login, and the brief puts lengths, formats and dates in writing." },
      { title: "Scripts & style frame", body: "A script for each video, timed to the second, and one style frame in your brand. You approve both before anything moves." },
      { title: "Motion & sound", body: "We animate your real screens, add the voice-over, music, sound and on-screen text, and share the first cuts." },
      { title: "Changes & delivery", body: "The rounds of changes agreed in your brief, then the final MP4 files, handed over as the brief sets out." },
    ],
    // targets, never client results; no pack terms the founder hasn't set (length, rounds, days)
    outcomes: [
      { value: "< 3 seconds", label: "to the hook in every video" },
      { value: "1 job", label: "per video: one feature, one call to action" },
      { value: "Demo data", label: "on screen, never a real customer's records" },
    ],
    // none listed until the founder names the tools behind the films (FOUNDER-CHECKLIST, Release 16)
    tools: [],
    // Hiring questions only, unmarked (critique §2), so no FAQPage block is emitted, as on the AI video page.
    // V1 (saas-explainer-video-examples, 11 Nov) owns the length and format guidance: the length answer says
    // what the brief fixes and links down to it (plain text until its day). No question repeats a post's.
    faqs: [
      { question: `What does the ${PACK_INR} pack include?`, answer: `Three short motion videos made from your product's own screens, like the ten on this page, from ${PACK_INR} (from ${PACK_AED} in the UAE and GCC). Each video's length, format, voice-over and rounds of changes, the delivery date and the tax are agreed in your brief, in writing, before we start.` },
      // every price read 4 Oct 2026 (scratchpad product-video/research.md §4): dir.indiamart.com/impcat/explainer-videos.html
      // (per-minute listings from ₹1,000 to ₹78,999, the top one a 3D "AI Animated Video Creator Explainer"; still
      // listed on 5 Oct 2026), motioncube.agency/blog/exploring-2024-costs-of-animated-explainer-videos-in-india/
      // (guide, March 2026), dubaiceberg.com/price-video-production-dubai.html,
      // skimbox.co/en/resources/blogs/explainer-video-production-dubai
      { question: "How does the pack compare with market prices?", answer: `Published prices vary widely. On IndiaMART, sellers list explainer and motion videos at ₹1,000 to ₹78,999 a minute; MotionCube's India guide (March 2026) puts a 30-second 2D motion graphics video at ₹25,000 to ₹50,000; in Dubai, published packages start around AED 1,500 (Dubaiceberg), and a simple 60-second explainer from about AED 4,000 (Skimbox). All were read on 4 October 2026. Our pack is three videos from ${PACK_INR}, or from ${PACK_AED} in the UAE and GCC.` },
      {
        question: "How long will our videos be?",
        answer: "Each video's length is agreed in your brief before we start. For feeds and ads, 15 to 30 seconds usually works, and nine of the ten Xale videos on this page run 15 to 33 seconds. Our SaaS explainer video examples show which length suits which placement.",
        link: { text: "SaaS explainer video examples", href: "/blog/saas-explainer-video-examples" },
      },
      { question: "Who writes the scripts?", answer: "We can write them from a short call and a look at your product, or tighten yours to time; your brief says which. Either way, you approve every script before anything is animated." },
      { question: "What do you need from us, and will our customer data show?", answer: "Your logo, colours and fonts, and screenshots or a demo login. If your product holds customer data, we record in a demo account or swap names, numbers and emails for sample data, so no real customer appears in a video, as in the Xale videos on this page." },
      { question: "When will the videos be ready?", answer: "On the date agreed in your brief, before any work starts. For comparison, published turnarounds for motion explainers we checked in October 2026 ran from a few days to six weeks." },
      // usage and music licences are the founder's to set (FOUNDER-CHECKLIST R16-2): no "run them anywhere" promise
      { question: "Who owns the videos, and can we run them as ads?", answer: "You own the finished videos. Where they can run, as ads or anywhere else, the music licences and which files are handed over are set out in your brief before we start." },
      // the voice (human or AI) is open (R16-3), so the answer never opens with a "No" that reads as "no AI"
      {
        question: "Is any of it made with AI?",
        answer: "The motion is designed from your product's real screens, with no generated footage. Whether the voice-over is a human or an AI voice is agreed in your brief. For films with generated scenes, see our AI video production.",
        link: { text: "AI video production", href: "/services/ai-video-production" },
      },
      { question: "Do you work with companies in the UAE and GCC?", answer: `Yes. The pack starts from ${PACK_AED} for companies in the UAE and the wider GCC, and briefs, reviews and changes run on video calls and WhatsApp from our office in Calicut.` },
    ],
    // none: the buyers are software companies, and education is only Xale's market (as on the AI automation page)
    relatedIndustries: [],
    art: {
      type: "mock",
      variant: "video",
      brand: "Product videos",
      palette: ["#0b0d12", "#3cd282", "#f1ece2"],
      headline: "Software, shown working",
    },
    pricing: SAAS_PACK,
  },

  /* ———————————————————————— Build ———————————————————————— */
  {
    slug: "web-development",
    // Nav label per SEO-KEYWORDS §1.2 (the page owns "web design company kerala")
    name: "Web Design & Development",
    pillar: "build",
    icon: "CodeXml",
    tagline: "Web.",
    short: "Fast, search-ready websites that turn visits into leads.",
    // Wave 3 (content-wave-3-plan §6.4, 7 Oct 2026): "website development company" has out-searched "web design
    // company" in India since 2022 (Google Trends), so the title leads with both. Kerala only: Calicut has its own
    // page now (/web-design-company-calicut, KEYWORDS §0 rule 2).
    keyword: "website development company Kerala",
    title: "Website Design & Development Company in Kerala",
    metaDescription:
      "Website development company in Kerala: fast Next.js and WordPress sites for India and Gulf brands, like zajel.com and Clarix, built for search and leads.",
    h1: "Website design and development company in Kerala",
    summary:
      "Marketlube is a website design and development company in Calicut, Kerala, designing and building fast, search-ready websites for businesses across India and the GCC. We work in Next.js and WordPress, handle design, content structure, SEO and analytics in-house, and hand you full ownership at launch.",
    intro:
      "Your website is the one salesperson who works every hour, and right now it may be losing the deal. Slow on mobile, hard to update, invisible on Google, and asking visitors to fill in a form nobody answers.\n\nWe build websites around a single job: turning the right visitor into an enquiry. That means content structured around what buyers ask, pages that load in under two and a half seconds on a phone, technical SEO from day one, and call and WhatsApp buttons wired into analytics. As a web design company in Calicut, we design the pages around your buyers, on a custom build or a theme we customise properly.\n\nWe build on Next.js when speed, scale and custom features matter, and on WordPress when your team needs to publish on its own. A website redesign keeps your hard-won rankings with proper redirects and content mapping. Kerala businesses, Dubai companies and Gulf-facing brands get the same thing: a site that's fast, findable and yours.",
    deliverables: [
      { title: "UX & web design", body: "Sitemap, wireframes and custom visual design for desktop and mobile, not a stretched template." },
      { title: "Next.js websites", body: "React-based sites with static rendering, near-instant navigation and room to grow into custom features." },
      { title: "WordPress websites", body: "Custom WordPress builds with a clean editor, so your team can publish without breaking layouts." },
      { title: "Technical SEO built in", body: "Schema, metadata, sitemaps, Core Web Vitals and clean URLs from day one, not bolted on later." },
      { title: "Website redesign", body: "Redirect maps, content migration and ranking protection, so a new site doesn't reset your traffic." },
      { title: "Analytics & lead capture", body: "GA4 events, call and WhatsApp tracking, and forms that route straight to email or your CRM." },
      // wave 3 (plan §6.4 item 5; KEYWORDS §1.2 "website maintenance / AMC"): what the care plan covers, never a fee
      {
        title: "Website care and maintenance",
        body: "An annual maintenance contract (AMC) for updates, security patches, backups, uptime checks and small content changes, with the scope and the fee agreed in writing for your site.",
      },
    ],
    process: [
      { title: "Discover", body: "Goals, audience, competitors and content inventory, agreed as a written scope and sitemap." },
      { title: "Design", body: "Wireframes, then full visual design of key pages, reviewed as clickable Figma prototypes." },
      { title: "Build", body: "Development on a staging link you can check any time, with CMS, integrations and SEO in place." },
      { title: "Launch", body: "Speed, accessibility and SEO checks, redirects and analytics verified before go-live." },
      { title: "Support", body: "Training for your team, plus optional care plans for updates, hosting and improvements." },
    ],
    outcomes: [
      { value: "90+", label: "Lighthouse performance score target" },
      { value: "4–8 weeks", label: "typical build from sign-off to launch" },
      { value: "100%", label: "code, domain and hosting in your name" },
    ],
    tools: ["Next.js", "React", "WordPress", "Tailwind CSS", "Payload CMS", "Vercel", "Figma", "GA4"],
    faqs: [
      { question: "How much does website development cost in Kerala?", answer: "A focused business website typically costs ₹60,000–₹2 lakh, depending on pages, content and integrations. Custom Next.js builds with a CMS, multilingual pages or portals usually run ₹2–6 lakh. For Gulf clients, most projects fall between AED 8,000 and AED 30,000.", informational: true },
      { question: "Should we build on Next.js or WordPress?", answer: "WordPress suits content-heavy sites where your team publishes often and wants familiar tools. Next.js suits sites where speed, custom features or scale matter, paired with a headless CMS for editing. We recommend one based on your team and goals, not our preference.", informational: true },
      { question: "How long does it take to build a website?", answer: "Most business websites take 4–8 weeks from signed scope to launch. The biggest variable is content: projects move fastest when copy and photos are ready, or when we write and shoot them for you.", informational: true },
      { question: "Will a website redesign hurt our Google rankings?", answer: "Not if it's done properly. We crawl your current site, map every URL that earns traffic or links, set up 301 redirects and keep proven content, then monitor Search Console after launch." },
      { question: "Do we own the website?", answer: "Yes. The code, content, domain and hosting accounts are in your name. No lock-in and no proprietary builder, so any competent developer can take it over." },
      // wave 3 (plan §6.4 item 4, §11 Q4): zajel.com is live and English only (read 7 Oct 2026), and our published Arabic
      // work is design, so this no longer promises Arabic (right-to-left) builds
      {
        question: "Do you build websites for Dubai and GCC companies?",
        answer:
          "Yes. We designed and built zajel.com for ZAJEL, a Dubai courier, with a page for every service and shipment tracking in its first screen. The site is in English today. Our Arabic work so far is design, such as Tea Today's bilingual identity, so if you need an Arabic version we'll scope the right-to-left layout and a native Arabic writer with you before we quote.",
        link: { text: "We designed and built zajel.com", href: "/case-studies/zajel" },
      },
      // the AMC section (plan §6.4 item 5): no fees are published, so none is printed here
      {
        question: "Do you offer website maintenance (AMC) after launch?",
        answer:
          "Yes, if you want it. An annual maintenance contract covers updates, security patches, backups, uptime checks and small content changes, and we agree its scope and fee in writing once we know the platform and how often your site changes. If your team would rather run the site, we train them and hand it over.",
      },
    ],
    relatedIndustries: ["education", "real-estate", "construction-interiors", "automotive"],
    art: { type: "media", key: "hilineLaptop" },
    // wave 3: retitled for "website development company", ZAJEL in the proof, the Gulf FAQ without an Arabic promise, the AMC deliverable and FAQ
    updated: "2026-10-07",
  },
  {
    slug: "ecommerce-development",
    name: "E-commerce Development",
    pillar: "build",
    icon: "ShoppingBag",
    tagline: "Store.",
    short: "Shopify and WooCommerce stores built to sell.",
    keyword: "ecommerce website development company Kerala",
    title: "E-commerce Website Development, Calicut, Kerala",
    metaDescription:
      "E-commerce website development company in Calicut, Kerala: Shopify and WooCommerce stores with UPI checkout, built to sell from day one. Get a quote.",
    h1: "E-commerce website development company in Calicut, Kerala",
    summary:
      "Marketlube builds e-commerce websites from Calicut, Kerala, for D2C and retail brands selling across India and the GCC. We design and develop Shopify, WooCommerce and headless Next.js stores with payments, shipping, tracking and product feeds set up, ready for ads on day one.",
    intro:
      "A store that looks good but loses people at checkout is a leaking bucket, and every rupee you spend on ads pours into it. Slow product pages, surprise shipping costs, no COD, a five-step checkout: each one quietly kills conversion.\n\nWe design stores around the buying journey: product pages that answer the questions a shop assistant would, collections that make browsing easy, and a checkout with UPI, cards, COD and wallets, the payment options Indian buyers expect. As a Shopify development company in Kerala we build custom or carefully customised themes, never a template left as it came; for brands that need full control, we build on WooCommerce or headless Next.js.\n\nSelling to Dubai and the GCC adds its own layer: AED and SAR pricing, Arabic storefronts, Tabby and Tamara instalments, cross-border shipping and VAT-ready invoices. We plan for both markets from the start, and wire GA4 e-commerce events and Meta Conversions API before launch so your ads optimise to real purchases.",
    deliverables: [
      { title: "Shopify stores", body: "Custom or carefully customised Shopify themes, with apps configured for speed, merchandising and easy day-to-day running." },
      { title: "WooCommerce stores", body: "WordPress-based stores when you need rich content, custom logic or no platform transaction fees." },
      { title: "Headless commerce", body: "Next.js storefronts on Shopify or custom back-ends, for brands that have outgrown themes." },
      { title: "Payments & shipping", body: "Razorpay, UPI, COD, Stripe, Tabby and Tamara, with Shiprocket and GCC couriers integrated." },
      { title: "Conversion-first UX", body: "Product pages, search, filters and a short checkout designed around how your buyers decide." },
      { title: "Tracking & feeds", body: "GA4 e-commerce events, Meta CAPI, Google Merchant Center and catalogue feeds live at launch." },
    ],
    process: [
      { title: "Plan", body: "Catalogue, operations, payments and shipping mapped, and the right platform chosen for your business." },
      { title: "Design", body: "Home, collection, product, cart and checkout designed mobile-first and prototyped in Figma." },
      { title: "Build", body: "Theme or storefront development, product import, integrations and testing on a staging store." },
      { title: "Launch", body: "Payment and order-flow testing, tracking verification and speed checks, then the store opens for business." },
      { title: "Grow", body: "Post-launch CRO, feed management and ads, or a clean hand-over to your team." },
    ],
    outcomes: [
      { value: "Day 1", label: "GA4 e-commerce events and Meta CAPI live" },
      { value: "≤ 3 steps", label: "target from cart to paid order" },
      { value: "6–10 weeks", label: "typical build from sign-off to launch" },
    ],
    tools: ["Shopify", "WooCommerce", "Next.js", "Razorpay", "Stripe", "Tabby", "Shiprocket", "Google Merchant Center", "GA4"],
    faqs: [
      { question: "Shopify or WooCommerce: which is better?", answer: "Shopify is faster to launch, easier to run and very reliable, with a monthly fee and some transaction costs. WooCommerce gives you more control and no platform fees, but needs more upkeep. Most D2C brands in Kerala start well on Shopify; content-heavy or highly custom stores often suit WooCommerce.", informational: true },
      { question: "How much does an e-commerce website cost in Kerala?", answer: "A custom Shopify store typically costs ₹1.2–3 lakh; WooCommerce builds with custom features usually run ₹1.5–4 lakh, and headless builds start higher. GCC stores with Arabic storefronts typically fall between AED 12,000 and AED 40,000.", informational: true },
      { question: "Can we sell to the UAE and Saudi Arabia from India?", answer: "Yes. We set up multi-currency pricing, Arabic storefronts, GCC payment options like Tabby and Tamara, and cross-border shipping. We also flag where you may need a local entity or VAT registration, so your accountant can confirm the details before launch." },
      { question: "Do you support COD and UPI?", answer: "Yes. Cash on delivery, UPI, cards, net banking and wallets through Razorpay or similar gateways, with COD verification rules to cut fake orders and returns-to-origin." },
      { question: "How long does it take to launch an online store?", answer: "Most stores launch 6–10 weeks after sign-off. Product data (photos, descriptions and variants) is usually the slowest part, so we start on it early.", informational: true },
      { question: "Can you run the marketing after launch?", answer: "Yes. The same team runs performance marketing, SEO and social, so the tracking set up at launch feeds straight into campaigns. Or we hand over cleanly, with training and documentation." },
    ],
    relatedIndustries: ["fmcg-food-brands", "retail-ecommerce"],
    art: { type: "media", key: "proteinMobile" },
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    pillar: "build",
    icon: "Layers",
    tagline: "Interface.",
    short: "Apps, dashboards and portals people understand on first use.",
    keyword: "UI UX design company Kerala",
    title: "UI/UX Design Company in Kerala",
    metaDescription:
      "UI/UX design company in Kerala: UX audits, app UI design and dashboard design that make complex products simple for users in India and the Gulf. Book an audit.",
    h1: "UI/UX design company in Kerala",
    summary:
      "Marketlube is a UI/UX design company in Calicut, Kerala, designing mobile apps, web apps, dashboards and customer portals for businesses and product teams across India and the GCC. We research, prototype and test before handing developers a clean, documented design system.",
    intro:
      "If your staff need training to use your software, or customers abandon your app halfway through sign-up, the problem isn't the users. It's the interface, and every confused tap costs you support time, lost sales or both.\n\nWe start with evidence. A UX audit combines heuristic review, analytics and session recordings to find where people stall; short interviews and usability tests tell us why. Then we redesign flows first and pixels second, with information architecture, wireframes and clickable prototypes tested with real users before a line of code is written.\n\nOur app UI design and dashboard design work is built for the people who use it every day: sales teams on phones in Kerala, operations managers in Dubai, customers who read Arabic right to left. Developers get a Figma design system with components, states and specs, so what ships matches what was approved.",
    deliverables: [
      { title: "UX audit", body: "Heuristic review, analytics and session recordings turned into a ranked list of fixes, each with the why." },
      { title: "User research", body: "Interviews, task analysis and usability tests with the people who actually use the product." },
      { title: "App UI design", body: "iOS, Android and cross-platform screens designed with platform conventions, not against them." },
      { title: "Dashboard design", body: "Data-dense CRM, ERP and admin views that surface the next action, not just the numbers." },
      { title: "Prototypes & testing", body: "Clickable Figma prototypes tested with real users before development starts." },
      { title: "Design systems", body: "Components, tokens, states and handoff specs, so developers ship exactly what was approved." },
    ],
    process: [
      { title: "Understand", body: "Stakeholder workshop, analytics review and user interviews to map goals and pain points." },
      { title: "Structure", body: "User flows, information architecture and low-fidelity wireframes for the critical journeys." },
      { title: "Design", body: "High-fidelity UI, interaction details and a component library in Figma." },
      { title: "Test", body: "Usability sessions with at least five users per round; we fix what they stumble on." },
      { title: "Hand off", body: "Dev-ready specs, a documented design system and design QA during the build." },
    ],
    outcomes: [
      { value: "5+", label: "users per usability-testing round" },
      { value: "WCAG AA", label: "contrast and accessibility target" },
      { value: "1 week", label: "to first wireframes after the workshop" },
    ],
    tools: ["Figma", "FigJam", "Maze", "Hotjar", "Microsoft Clarity", "Lottie", "Storybook"],
    faqs: [
      { question: "What does a UX audit include?", answer: "A heuristic review against usability principles, a look at your analytics and session recordings, and a walkthrough of key journeys. Usually within two to three weeks, you get a prioritised report on what to fix, why it matters and roughly how hard it is.", informational: true },
      { question: "How much does UI/UX design cost?", answer: "A UX audit typically costs ₹40,000–₹1 lakh. Full app or dashboard design usually runs ₹1.5–6 lakh, depending on the number of flows and screens. For Gulf clients, most projects fall between AED 7,000 and AED 30,000.", informational: true },
      { question: "Do you also build what you design?", answer: "Yes. Our web, app and CRM developers can build it. We're equally happy to design for your in-house developers or another agency and support them through the build." },
      { question: "Can you redesign our existing dashboard or app?", answer: "Yes. We start by learning how people use it today, keep what works and fix what doesn't, so your team isn't retrained from scratch." },
      { question: "Do you design Arabic (right-to-left) interfaces?", answer: "Yes. RTL is more than mirroring the layout. Icons, number formats, charts and mixed-language text all need care. We design and test both directions for Gulf products." },
      { question: "What do we receive at the end?", answer: "Figma files with every screen and state, a clickable prototype, a component library and handoff specs. You own all design files outright." },
    ],
    relatedIndustries: ["education", "real-estate", "automotive"],
    art: { type: "media", key: "motoWeb" },
  },
  {
    slug: "crm-development",
    name: "CRM Development",
    pillar: "build",
    icon: "LayoutDashboard",
    tagline: "Pipeline.",
    short: "Custom CRMs and WhatsApp inboxes that stop leads leaking.",
    keyword: "custom CRM development Kerala",
    title: "Custom CRM Development in Calicut, Kerala",
    metaDescription:
      "Custom CRM development in Calicut, Kerala: lead, WhatsApp and AI-assisted CRMs built around how your team sells, from the team behind Xale CRM. Let's talk.",
    h1: "Custom CRM development in Calicut, Kerala",
    // release 16 (critique §3): what is on file, Xale and the CRMs on this page, never a GCC track record; Xale's
    // niche (study abroad, academies) stays on xale.in, which owns education "ai crm" (plan §1.4)
    summary:
      "Marketlube builds custom CRMs and lead management software in Calicut, Kerala, from the team behind Xale CRM. Every lead from Meta, Google, your website, portals and WhatsApp lands in one place, is assigned instantly and is followed up until it closes.",
    intro:
      "Leads come in from Meta forms, Google, your website, property portals and half a dozen WhatsApp numbers. Some get called, some get forgotten, and when a salesperson leaves, their leads leave with their phone. You're paying for enquiries you never convert.\n\nWe build CRMs around how your team actually sells. Every lead lands in one pipeline with its source attached, is assigned by rules you set, and triggers follow-up reminders until it's won or lost. A WhatsApp CRM on the official WhatsApp Business API puts chats in a shared inbox with templates, broadcasts and full history, all owned by the business, not a phone. AI goes in where it pays: it drafts, your team approves.\n\nWe design for industries where speed to lead decides the sale: real estate CRMs for Kerala builders and Dubai brokerages, admissions pipelines for education, appointment flows for clinics. And we close the loop, sending won deals back to Meta and Google so your ad budget learns which leads become customers. Sometimes Zoho or HubSpot is the better answer, and we'll tell you when.",
    deliverables: [
      { title: "Lead management software", body: "Leads from ads, your website, portals, calls and walk-ins land in one pipeline, de-duplicated and assigned by rule." },
      { title: "WhatsApp CRM", body: "A WhatsApp Business API inbox with routing, templates, broadcasts and full chat history per lead." },
      { title: "Real estate CRM", body: "Projects, units, site visits, bookings and broker tracking, built for how builders and brokers sell." },
      {
        title: "Automations & reminders",
        body: "Instant assignment, response-time alerts, follow-up tasks and drip messages, so no lead goes cold. For automations beyond the CRM, see AI automation.",
        link: { text: "automations beyond the CRM", href: "/services/ai-automation" },
      },
      { title: "Dashboards & reports", body: "Pipeline, source ROI and team performance, readable on a phone in under a minute." },
      { title: "Integrations", body: "Meta and Google lead ads, web forms, portals, telephony, accounting and offline conversions back to ad platforms." },
      // release 16: Xale AI as the proof (founder, 4 Oct 2026), as xale.in/ai-crm describes it, linked there (the
      // page that owns education "ai crm"). "AI writes": Xale's telecaller speaks to students, disclosed as an AI
      {
        title: "AI features",
        body: "Assistants that answer questions from your own CRM data by voice or chat, as Xale AI does in Malayalam or English, with anything AI writes for a customer approved by a person.",
        link: { text: "Xale AI", href: "https://www.xale.in/ai-crm" },
      },
    ],
    process: [
      { title: "Map", body: "We sit with your sales team and map every lead source, stage, hand-off and report you need." },
      { title: "Prototype", body: "Clickable screens of the pipeline and key flows, tested with the people who'll use them daily." },
      { title: "Build", body: "Development in short sprints, with a working version to try every two weeks." },
      { title: "Migrate & train", body: "Existing leads imported, integrations switched on and your team trained on real data." },
      { title: "Improve", body: "Usage reviews after launch, and new automations as your process evolves." },
    ],
    outcomes: [
      { value: "< 5 minutes", label: "target first response to a new lead" },
      { value: "1 inbox", label: "for every WhatsApp number and lead source" },
      { value: "100%", label: "of leads tagged with a source and an owner" },
    ],
    tools: ["Laravel", "Next.js", "PostgreSQL", "WhatsApp Business API", "Meta Lead Ads", "Google Ads API", "Zoho CRM", "HubSpot", "AWS"],
    faqs: [
      { question: "Custom CRM or Zoho / HubSpot: which should we choose?", answer: "If your process fits a standard pipeline and your team is small, Zoho or HubSpot is often the faster, cheaper answer, and we can set them up. A custom CRM makes sense when you're paying per seat for features you don't use, your process doesn't fit their model, or you need deep WhatsApp and portal integrations.", informational: true },
      { question: "How much does custom CRM development cost?", answer: "A focused lead management CRM typically costs ₹2–5 lakh to build; larger systems with WhatsApp API, portals and complex automation usually run ₹5–12 lakh. For GCC businesses, most builds fall between AED 10,000 and AED 50,000. WhatsApp messaging and hosting are billed at cost.", informational: true },
      { question: "What is a WhatsApp CRM?", answer: "A CRM connected to the official WhatsApp Business API, so every chat from every number lands in a shared inbox, is assigned to a salesperson and stays with the business when staff change. It's the fastest way to stop leads leaking into personal phones.", informational: true },
      { question: "Do you build real estate CRMs in Kerala?", answer: "Yes. A real estate CRM needs project and unit inventory, site-visit scheduling, booking stages, broker attribution and portal integrations, which is exactly where generic CRMs get awkward. We design them around how Kerala builders and Dubai brokerages actually sell." },
      // release 16 (critique §3): a capability, said as one, beside what is on file
      { question: "Do you build CRM software for Dubai companies?", answer: "Yes, we take on Gulf CRM builds: a UAE or GCC team gets Arabic support, multi-currency pipelines, WhatsApp routing across time zones and hosting in the region where data rules require it. The CRMs on this page so far were built for teams in India." },
      // the one pillar that answers "add AI to what we already run" for CRMs (the software page does ERPs); C1 owns the informational intent
      {
        question: "Can you add AI to our CRM, or to Zoho or HubSpot?",
        answer: "Often, yes. If the AI built into Zoho or HubSpot covers what you need, we'll tell you; a custom layer pays when you need Malayalam, data kept in your own cloud or lower costs at volume. For study abroad teams and academies, Xale CRM already does this with Xale AI. Our guide to AI in CRM compares what each includes, what pays off and what to fix first.",
        link: { text: "Our guide to AI in CRM", href: "/blog/ai-in-crm" },
      },
      { question: "How long does it take, and who owns it?", answer: "A first working version usually takes 6–12 weeks, depending on scope, and we iterate from there. You own the source code and all your data, hosted in your own cloud account." },
    ],
    relatedIndustries: ["education"],
    art: { type: "media", key: "accoundingsDash" },
  },
  {
    // A10 (EXECUTION-PLAN D3, KEYWORDS §1.2): the one software pillar. Was
    // "portal-development" before launch (never public; next.config 308s it)
    slug: "custom-software-development",
    name: "Portals & Custom Software",
    pillar: "build",
    icon: "Blocks",
    tagline: "Portals.",
    short: "Customer portals and internal tools built around your workflow.",
    keyword: "custom software development company Kerala",
    // release 16 (plan §1.3): retitled for ERP searches ("erp software development company in kerala" is typed);
    // "Portals" stays in the poster word, the nav name and the copy. SEO-KEYWORDS §1.2 carries the same title
    title: "Custom Software & ERP Development in Kerala",
    metaDescription:
      "Custom software development company in Kerala building portals, internal tools and ERPs, like the one ReelsBuddy runs on, for India and UAE businesses.",
    h1: "Custom software development company in Kerala",
    // release 16 review: no region clause beside "ERPs" (the one ERP on file is ReelsBuddy's, in India); the
    // places come from the work named in the next sentence, ZAJEL's Dubai portal and ReelsBuddy's ERP
    summary:
      "Marketlube is a custom software development company in Calicut, Kerala, designing and building customer and partner portals, internal tools, ERPs and operations dashboards. Current work includes the Dubai Customs portal we designed for ZAJEL, a Dubai courier, and ReelsBuddy, a Marketlube company, runs on an ERP we built.",
    intro:
      "If your team spends the day answering “what's the status?” on WhatsApp, you need a portal, not more staff. Documents arrive by email, approvals happen in chats, and the real process lives in a spreadsheet and one person's head.\n\nWe design and build the software that fixes it, from customer portals to AI-based ERP and CRM solutions: portals where customers and partners log in to submit requests, upload documents and follow progress; internal tools that replace spreadsheets for bookings, approvals and inventory; ERPs that run sales, production, accounts and hiring in one place; and dashboards that show managers what's happening today. For ZAJEL, a Dubai courier, we designed the portal its clients use to handle customs documents with Dubai Customs, and supported its development; it is live today. ReelsBuddy runs its leads, production, accounts, hiring and reports on an ERP we built.\n\nWe start from your workflow, not a feature list, and ship a focused first version in two-week sprints. Roles and permissions, audit trails, English and Arabic interfaces and integrations with payments, WhatsApp, email and accounting are designed in from day one, and the code and data are yours.",
    deliverables: [
      { title: "Customer & partner portals", body: "Secure logins where customers, dealers or agents submit requests, upload documents, pay and track status." },
      // release 16 (plan §1.3): ReelsBuddy's is the ERP on file; never a claim that AI runs in it (C7)
      {
        title: "ERP systems",
        body: "Leads and sales, production or job boards, accounts, HR and hiring, and reports in one system, like the ERP ReelsBuddy runs on.",
        link: { text: "the ERP ReelsBuddy runs on", href: "/case-studies/reelsbuddy" },
      },
      { title: "Internal tools", body: "Bookings, approvals and inventory built as software, so the process stops living in spreadsheets." },
      { title: "Operations dashboards", body: "Live views of orders, jobs, payments and workload for managers, drawn from the same data your team uses." },
      { title: "Roles & audit trails", body: "Who can see and change what, for staff, customers and partners, with a record of every action." },
      { title: "Integrations", body: "Payment gateways, WhatsApp Business API, email and SMS, accounting software and your existing CRM, through clean APIs." },
      // plan §6: lets the pillar answer "ai integration" searches; Xale AI's line as the repo words it. Release 16:
      // "draft replies" dropped (no example on file) and the work around it handed to the AI automation page. The
      // title stays "AI integrations": "ai in erp" and "ai in crm" are C7's and C1's (plan §1.4)
      {
        title: "AI integrations",
        body: "Language models inside your ERP, CRM or portal that answer questions from your own data, as Xale AI does in Malayalam or English, and we can automate the work around it.",
        link: { text: "automate the work around it", href: "/services/ai-automation" },
      },
      { title: "Support & releases", body: "Monitoring, backups, fixes and a roadmap of improvements after launch." },
    ],
    process: [
      { title: "Map", body: "We map the workflow with the people who run it: every request, document, approval and hand-off." },
      { title: "Blueprint", body: "A service blueprint, user roles and clickable prototypes, tested with real users before development." },
      { title: "Build", body: "Two-week sprints, each ending with a working version you can log in to." },
      { title: "Launch", body: "Data migrated, users trained and a controlled roll-out, starting with one team or customer group." },
      { title: "Improve", body: "Usage reviews and new releases as your process changes." },
    ],
    outcomes: [
      { value: "2 weeks", label: "per sprint, each ending in a version you can log in to" },
      { value: "Role-based", label: "access for staff, customers and partners" },
      { value: "100%", label: "of the source code and data in your name" },
    ],
    tools: ["Next.js", "React", "Node.js", "Laravel", "PostgreSQL", "Figma", "AWS", "WhatsApp Business API"],
    faqs: [
      { question: "What is a customer portal?", answer: "A secure website where your customers, dealers or agents log in to do what they'd otherwise phone or WhatsApp you for: submit a request, upload documents, pay, download invoices and check status. It cuts routine calls and gives everyone the same up-to-date answer.", informational: true },
      { question: "Portal, CRM or app: what's the difference?", answer: "A CRM is where your team manages leads and customers. A portal is the outside-facing side, where customers and partners log in. An app is the same idea on a phone. Many projects are one back-end with a CRM for staff, a portal for customers and, if needed, an app, designed together so data is entered once.", informational: true },
      { question: "Can you replace our spreadsheets with an internal tool?", answer: "Usually, yes. Bookings, approvals, job tracking, stock and reports are good candidates. ReelsBuddy, a Marketlube company, runs its leads, production board, accounts, hiring and reports on an ERP we built. We start with the spreadsheet that causes the most pain and replace it first." },
      // release 16: a hiring question for ERPs only (the CRM page answers it for CRMs); C7 owns "what does AI do inside an ERP"
      {
        question: "Can you add AI to the ERP we already run?",
        answer: "Often, yes, if it has an API or an export we can read: an assistant that answers questions from its data, reports you can ask for in plain words, or rules drafted from plain language that a person checks and saves. Xale AI, which our team built, already does this inside a CRM, in Malayalam or English. Our guide to AI in ERP covers what Odoo, Zoho Books, Tally and Business Central now ship themselves.",
        link: { text: "Our guide to AI in ERP", href: "/blog/ai-in-erp" },
      },
      { question: "Will it work in Arabic and connect to our other systems?", answer: "Yes. We design English and Arabic interfaces together, with proper right-to-left layouts, and connect portals to payment gateways, WhatsApp Business API, email and SMS, accounting software and your existing CRM wherever those systems offer an API." },
      { question: "How long does it take, and who owns it?", answer: "It depends on the roles, workflows and integrations involved, so we scope a focused first version with you and put the timeline in writing before you commit; larger systems ship in phases. You own the source code and the data, hosted in your own cloud account." },
    ],
    relatedIndustries: ["education"],
    art: {
      type: "mock",
      variant: "dashboard",
      brand: "Client Portal",
      palette: ["#0b1024", "#4cc9ff", "#f5f7ff"],
      headline: "Declaration status",
    },
  },
  {
    // Release 16 (founder, 4 Oct 2026: "for ai workflow, we dont have any proof, but our xale is ai powered ...
    // So make that the proof"): workflow automation, with AI where it pays. The proof is software our own team
    // built (Xale CRM, made by Xale Private Limited; ReelsBuddy's ERP) and one published client lead flow
    // (DiYES); no client AI build is claimed, no tools are listed until the founder names them, and the FAQs
    // answer questions about hiring us (C6, C3 and C8 own the informational ones). Xale AI's features as
    // xale.in/ai-crm (updated 25 Sep 2026) and xale.in/ai-telecaller (September 2026) describe them, read
    // 4 Oct 2026; quoting them is approved (FOUNDER-CHECKLIST R15-21).
    slug: "ai-automation",
    name: "AI Automation",
    pillar: "build",
    icon: "Workflow",
    tagline: "Automated.",
    short: "Workflows that do the routine work, with AI where it pays.",
    keyword: "AI automation company Kerala",
    title: "AI Automation Company in Calicut, Kerala",
    metaDescription:
      "AI automation company in Calicut, Kerala: lead, WhatsApp and back-office workflows, and AI on your own data, from the team that built Xale CRM. Let's talk.",
    h1: "AI automation company in Calicut, Kerala",
    // "AI workflows" and "agency" once each in plain copy for the founder's "ai workflow building agency in
    // calicut" (no autocomplete demand; the title and H1 keep the Kerala phrasing people type)
    summary:
      "Marketlube is an AI automation company in Calicut, Kerala, and a growth partner since 2022. We build AI workflows: lead, WhatsApp and back-office automations, with AI where it pays and a person approving anything AI writes for your customers. The proof is software our own team built: Xale CRM, whose 26 automation actions are retried and logged in plain English, and whose Xale AI answers questions about a team's reports by voice, in Malayalam or English.",
    // Xale AI as xale.in/ai-crm and xale.in/ai-telecaller describe it (re-read 5 Oct 2026): the voice call speaks
    // Malayalam by default with English a click away; the telecaller runs a call once a person opens it on one
    // student and hands the phone over (it never dials a list), says it is an AI (on by default) and hands the
    // student to their own counsellor
    intro:
      "Your team copies the same lead into three apps, and the follow-up still slips. Someone exports the day's report by hand, types the same WhatsApp update again and again, and chases the same overdue list every morning.\n\nWe build the automations that take that work off your team: enquiries moved from your ads, forms and sheets into your CRM with their campaign attached, WhatsApp updates sent on the official API with a person ready to take over, back-office queues that flag what's overdue, and reports you can simply ask. It's workflow automation first, with AI where it pays: rules do what rules can, AI goes in where reading, writing or answering in plain language saves real time, a person approves anything AI writes for a customer before it goes out, and an AI that talks to customers says up front that it is one and hands over to a person when asked.\n\nThe proof is software our own team built and runs. Xale CRM, made by Xale Private Limited and built by the team behind Marketlube, retries and logs every automated action in plain English. Its Xale AI takes questions about a team's reports by voice, in Malayalam or English, runs reports with charts and drafts automation rules from plain words for a person to save, and its telecaller mode takes a first call once a counsellor hands over the phone, says up front that it is an AI and hands the student to their own counsellor, as xale.in describes them (September 2026). ReelsBuddy, a Marketlube company, runs on an ERP we built, and the admissions page we built for DiYES International sends every enquiry to the school's CRM with the campaign it came from.",
    // AI, back-office and logging first (critique §7, release 16 review): what the CRM pillar doesn't sell. Leads
    // move between the tools a business already runs (DiYES, a published client flow); assigning and following
    // them up inside a CRM is the CRM page's (its "Lead management software"), linked from that deliverable
    deliverables: [
      {
        title: "AI assistants on your own data",
        body: "Ask your own records in plain words, by voice or chat, and get the number, the list or the chart, with the filters it used shown so any figure can be checked. Xale AI does this inside the CRM in Malayalam or English, answering lead and follow-up questions only from what the person asking may see: watch Xale AI answer by voice.",
        // opens the film in place (it plays on this page's hero wall too); the SaaS page is the no-JS fallback
        link: { text: "watch Xale AI answer by voice", href: "/services/saas-explainer-videos?film=xale-call-audit-ai", film: "xale-call-audit-ai" },
      },
      {
        title: "Reports that answer back",
        body: "Reports and day summaries from your own data, every number one tap from the records behind it, and an assistant that runs a report and draws the chart when you ask. Xale's reports open the exact leads behind every figure, and Xale AI reads them back on request.",
        link: { text: "Xale AI", href: "https://www.xale.in/ai-crm" },
      },
      {
        title: "Back-office workflows",
        body: "Queues, flags, job numbers and summaries that move work along without a spreadsheet. The ERP we built for ReelsBuddy gives every sold video a job ID and a deadline, flags what's overdue and shares WhatsApp-ready summaries.",
        link: { text: "The ERP we built for ReelsBuddy", href: "/case-studies/reelsbuddy" },
      },
      { title: "Logs, retries and approvals", body: "Every automated action logged in plain English and retried when it fails, as Xale's 26 automation actions are, and a person approving anything AI drafts before it runs or reaches a customer." },
      { title: "WhatsApp automations, with a person taking over", body: "Updates, reminders and replies sent on the official WhatsApp Business API, with a person stepping in from a shared inbox whenever a chat needs one. When a counsellor marks an offer letter received, Xale messages the student on WhatsApp and email by itself." },
      {
        title: "Leads between your tools",
        body: "Enquiries from ads, forms, sheets and WhatsApp moved into the CRM you already use, with their campaign attached, so nobody copies a lead from one app to another. The admissions page we built for DiYES International sends each enquiry to the school's CRM tagged with its campaign and grade. Assigning and following up those leads inside the CRM is part of our custom CRM development.",
        link: { text: "custom CRM development", href: "/services/crm-development" },
      },
    ],
    process: [
      { title: "Map the work", body: "We sit with the people who do the work and list every step, hand-off, copy-paste and report in the process you want automated." },
      { title: "Rules first", body: "Each step gets the simplest thing that works: a rule where a rule will do, AI only where reading, writing or answering in plain language saves real time." },
      { title: "Pilot one workflow", body: "One workflow goes live on real work first, with every run logged, so you can see what it did before anything else is automated." },
      { title: "Build and hand over", body: "The rest is built in short steps, each with its logs, its approvals and a plain-English note on what it does." },
      { title: "Improve", body: "We read the logs with you, fix what fails and add the next workflow once the last one has earned it." },
    ],
    // targets we hold ourselves to, never client results (critique §3: no pilot length or ownership percentage)
    outcomes: [
      { value: "Every run", label: "logged in plain English, as Xale's automations are" },
      { value: "1 workflow", label: "proved on real work before the next one starts" },
      { value: "A person", label: "approves anything AI writes for a customer before it goes out" },
    ],
    // none listed until the founder names what we build automations on (FOUNDER-CHECKLIST, Release 16)
    tools: [],
    faqs: [
      // the agency twin of the AI video page's choosing question: our answers are the page's own promises
      { question: "What should you ask an AI automation agency before you hire one?", answer: "Ask to see a workflow running with its logs, not a demo; who approves what the AI writes for your customers; whose name the WhatsApp Business account, the CRM and the other tools are in; whether Malayalam is tested on your own messages and calls; and whether one workflow is piloted on real work before the rest are built. Our answers: every run is logged in plain English, a person approves anything AI writes for a customer, what we build runs in accounts in your company's name, every Malayalam workflow is tested on your own messages and calls, and one workflow goes live first." },
      { question: "Who owns the automations and the data?", answer: "You do. What we build for you runs in accounts in your company's name, from your WhatsApp Business account to your CRM and cloud, and you get the logs and a written note on how each workflow works. If you run Xale CRM, its automations and Xale AI come with Xale's own subscription, from Xale Private Limited." },
      // an AI that talks to customers (Xale's telecaller) can't wait for approval line by line: it discloses and hands over
      { question: "How does a person stay in control?", answer: "Rules run on their own and every run is logged in plain English, so anyone can see what ran and why. Anything AI writes for a customer, a reply, a message or a status change, waits for a person to approve it. An AI that speaks to customers, like Xale's telecaller, says up front that it is an AI and hands over to a person when asked, and an assistant answers only from data the person asking is allowed to see." },
      { question: "Can the automations and the AI work in Malayalam?", answer: "Yes. Xale AI, which our team built, speaks Malayalam by default on a voice call, with English a click away, answers in either by chat, and drafts automation rules from Malayalam as well as English. We test every Malayalam workflow on your own messages and calls before it goes live." },
      { question: "How do we start?", answer: "With one workflow that costs your team time every day. We map it with the people who run it, build the simplest version that works and run it on real work, logged, before anything else is automated. A call or a WhatsApp voice note is enough to begin." },
      // consultant release (spec §7.6): the hiring FAQ for "ai consulting services / company"; pitch, so no informational flag
      {
        question: "Do you offer AI consulting before a build?",
        answer: "Yes. Althameem Ali (Thameem), our co-founder, takes a paid one-hour consultation on AI in your business, free for Marketlube clients, and you get a written action plan within 24 hours. Book it on his page.",
        link: { text: "Book it on his page", href: "/people/althameem-ali#topic-ai" },
      },
      { question: "What do you need from us?", answer: "An hour with the people who do the work today, admin access to the tools involved (your WhatsApp Business account, CRM, sheets or ERP) and a few real examples of the messages, forms and reports the workflow handles. If your data is sensitive, we build on a test copy first." },
      {
        question: "Do you build AI agents and chatbots?",
        answer: "Yes, where a rule can't do the job: an assistant that answers from your own data, drafts automation rules for a person to save, or takes a call once someone on your team hands over the phone and then passes the caller to a person, as Xale AI does. Most businesses get more from reliable rules first; our guide to AI agents for business explains when an agent is worth it.",
        link: { text: "our guide to AI agents for business", href: "/blog/ai-agents-for-business" },
      },
    ],
    // none: every proof point is our own product's or a client lead flow, so no industry is claimed for it
    relatedIndustries: [],
    art: {
      type: "mock",
      variant: "dashboard",
      brand: "Automations",
      palette: ["#0b0d12", "#ff5b4a", "#f1ece2"],
      headline: "Every run logged",
    },
  },
  {
    slug: "app-development",
    name: "App Development",
    pillar: "build",
    icon: "Smartphone",
    tagline: "Apps.",
    short: "Web and mobile apps built around how your business runs.",
    keyword: "mobile app development company Calicut",
    title: "Mobile App Development Company in Calicut",
    metaDescription:
      "Mobile app development company in Calicut building Flutter, React Native and web apps for bookings, field teams and customer portals, built around how you run.",
    h1: "Mobile app development company in Calicut",
    summary:
      "Marketlube designs and builds web and mobile apps in Calicut, Kerala, for businesses across India and the GCC: booking apps, field-team tools, customer portals and internal software. We build cross-platform with Flutter or React Native, or as Next.js web apps and PWAs when an app-store listing isn't needed.",
    intro:
      "Most businesses don't need another app on the store. They need the job done with fewer calls, spreadsheets and WhatsApp forwards. Bookings taken by phone, field staff reporting by voice note, customers chasing order status: that's where software pays for itself.\n\nWe start from operations, not features. We map how work actually moves through your business, find the steps that waste the most time, and design the smallest app that removes them. Often that's a mobile app for customers or field teams plus a web dashboard for the office, sharing one back-end.\n\nFor iOS and Android we build cross-platform with Flutter or React Native, so one codebase serves both. When a web app or PWA does the job, we'll say so, because it's faster to ship and easier to update. As a custom software development partner in Kerala for teams from Calicut to Dubai, we keep scope honest: a focused first version, real-world use, then the next release.",
    deliverables: [
      { title: "Product scoping", body: "Workflow mapping, feature priorities and a costed first-version plan before any design starts." },
      { title: "Flutter & React Native apps", body: "One cross-platform codebase for iOS and Android, with native modules where performance counts." },
      { title: "Web apps & PWAs", body: "Next.js web apps and installable PWAs for portals and tools that don't need an app store." },
      { title: "Admin dashboards", body: "The office side for managing bookings, orders, users, content and reports, built alongside the app." },
      { title: "APIs & integrations", body: "Payments, WhatsApp, maps, SMS, accounting and your existing CRM, connected through clean APIs." },
      { title: "Launch & support", body: "App Store and Play Store submission, crash monitoring, OS updates and a support plan after launch." },
    ],
    process: [
      { title: "Scope", body: "Workflows, users and must-have features shaped into a first version you can afford and launch." },
      { title: "Design", body: "UX flows and UI in Figma, prototyped and tested before development starts." },
      { title: "Build", body: "Two-week sprints, each ending with a working build you can try on your own phone." },
      { title: "Launch", body: "Testing, store submission, analytics and a controlled roll-out to your first users." },
      { title: "Iterate", body: "Usage data and feedback turned into the next release." },
    ],
    outcomes: [
      { value: "1 codebase", label: "for iOS and Android via Flutter or React Native" },
      { value: "2 weeks", label: "per sprint, each ending in a build on your phone" },
      { value: "Day 1", label: "crash reporting and analytics live at launch" },
    ],
    tools: ["Flutter", "React Native", "Next.js", "Firebase", "Node.js", "PostgreSQL", "App Store Connect", "Google Play Console"],
    faqs: [
      { question: "How much does app development cost in Kerala?", answer: "A focused first version with one app and an admin dashboard typically costs ₹4–12 lakh, depending on features and integrations. For Dubai and GCC businesses, most first versions fall between AED 20,000 and AED 60,000. You get a written scope and quote before you commit.", informational: true },
      { question: "Flutter or React Native?", answer: "Both build iOS and Android apps from one codebase. Flutter gives very consistent UI and strong performance; React Native shares more with web code and suits teams already using React. We recommend one per project, based on features, integrations and who will maintain it.", informational: true },
      { question: "Do we need a native app, or would a web app work?", answer: "Often a web app or PWA is enough: it's faster to build, updated instantly and free of store approvals. You need a store app for heavy offline use, frequent push notifications or deep device features like Bluetooth or background location. We'll give you an honest recommendation.", informational: true },
      { question: "How long does it take to build an app?", answer: "A focused first version usually takes 10–16 weeks from signed scope to store launch, including design, testing and store review. Larger platforms are delivered in phases.", informational: true },
      { question: "Who owns the app and the code?", answer: "You do. The source code, App Store and Play Store developer accounts, and cloud hosting are all set up in your company's name." },
      { question: "Do you maintain the app after launch?", answer: "Yes, through a monthly support plan covering OS updates, bug fixes, monitoring and small improvements. Or we hand documented code over to your in-house team." },
    ],
    relatedIndustries: ["education"],
    // Gated (SEO-KEYWORDS §1.2, BRIEF A11, EXECUTION-PLAN D3): noindex, out of
    // the sitemap, nav, footer and llms.txt until the gate below is met.
    indexable: false,
    gateNote: "Needs 2 shipped apps with store links",
    art: {
      type: "mock",
      variant: "phones",
      brand: "Marketlube Apps",
      palette: ["#0b1024", "#3a63ff", "#f5f7ff"],
      headline: "Book in two taps",
    },
  },
  {
    slug: "it-support",
    name: "IT Support & Managed Services",
    pillar: "build",
    icon: "MonitorSmartphone",
    tagline: "Sorted.",
    short: "Email, devices, backups and a helpdesk for growing teams.",
    keyword: "IT support services Kerala",
    title: "IT Support & Managed Services in Kerala & UAE",
    metaDescription:
      "IT support and managed services for small teams in Kerala and the UAE: devices, Google Workspace, Microsoft 365, email, backups, security and a helpdesk.",
    h1: "IT support & managed services in Kerala & UAE",
    summary:
      "Marketlube provides IT support and managed services from Calicut, Kerala, for small and mid-sized teams in Kerala and the UAE. We set up and look after devices and office networks, Google Workspace or Microsoft 365, business email and domains, backups and security basics, and run a helpdesk for day-to-day problems, with every account kept in your company's name.",
    intro:
      "Most small businesses don't have an IT department; they have the one colleague who's good with computers. That works until email stops, a laptop dies with the only copy of the accounts, or someone who left last year still has the admin password.\n\nWe take that job on properly. We set up and look after laptops, phones, printers and office Wi-Fi; run Google Workspace or Microsoft 365, business email and domains; switch on backups and security basics; and give your team one place to ask for help. Everything is written down: which devices you own, which accounts exist, who has admin access and when the domain renews.\n\nWe support teams in Kerala and in the UAE, working UAE hours for Gulf clients from our Calicut office. It's the same team that builds websites, portals and CRMs, so the systems behind your marketing and operations are looked after by people who know how they fit together. For Evergreen, a furniture maker whose videos, social media and ads we also handled, we set up Google Workspace.",
    deliverables: [
      { title: "Devices & office network", body: "Laptops, desktops, phones, printers and Wi-Fi set up, secured and recorded in one inventory." },
      { title: "Google Workspace & Microsoft 365", body: "Accounts, shared drives, calendars and licences managed, and tidied when people join or leave." },
      { title: "Business email & domains", body: "Domains and DNS looked after, email authenticated with SPF, DKIM and DMARC, and migrations without lost mail." },
      { title: "Backups", body: "Automatic backups of email, files and key systems, with test restores so you know they work." },
      { title: "Security basics", body: "Two-factor sign-in, a password manager, admin rights where they belong, updates and phishing awareness for staff." },
      { title: "Helpdesk", body: "One place for your team to report problems and ask for help, with every request tracked to a fix." },
    ],
    process: [
      { title: "Audit", body: "We list every device, account, domain, licence and admin, then flag the risks in plain English." },
      { title: "Fix the basics", body: "Two-factor sign-in, backups, admin access and renewals sorted first, because they prevent the worst days." },
      { title: "Standardise", body: "Devices, Workspace or 365, email and network set up to one standard and documented." },
      { title: "Support", body: "Day-to-day requests handled through the helpdesk, remotely or on site as agreed in your plan." },
      { title: "Review", body: "Regular checks of devices, accounts, backups and licences, plus a list of what to upgrade next." },
    ],
    outcomes: [
      { value: "100%", label: "of admin accounts on two-factor sign-in" },
      { value: "Daily", label: "backups, with restores tested rather than assumed" },
      { value: "UAE hours", label: "support for Gulf teams from our Calicut office" },
    ],
    tools: ["Google Workspace", "Microsoft 365", "Windows", "macOS", "Android & iOS", "Cloudflare", "Google Drive", "OneDrive & SharePoint"],
    faqs: [
      { question: "What does your IT support cover?", answer: "Devices and office Wi-Fi, Google Workspace or Microsoft 365, business email and domains, backups, security basics and a helpdesk for your team. The users, devices and systems covered are listed in your plan, along with how to raise a request and what's billed separately, such as hardware and licences." },
      { question: "Do you offer IT AMC in Kerala?", answer: "Yes, as a monthly or annual support plan, which is what most Kerala businesses call an IT AMC. It covers the users, devices and systems listed in the plan. Requests are handled remotely wherever possible, and on-site visits are agreed in the plan." },
      { question: "Can you support our team in Dubai from Calicut?", answer: "Yes. We already support a Dubai team, working UAE hours from our Calicut office. Most IT work, from accounts and email to security, backups and helpdesk requests, can be done remotely. Anything that needs hands on site, like cabling or hardware swaps, is planned with you in advance." },
      { question: "Google Workspace or Microsoft 365: which should we use?", answer: "Workspace suits teams that live in the browser, Gmail and shared docs. Microsoft 365 suits teams that rely on the Excel and Word desktop apps, Teams or Windows device management. We'll recommend one based on how you work, then set it up or migrate you to it.", informational: true },
      { question: "Can you move our email without losing messages?", answer: "Yes. We plan the move, copy existing mailboxes, switch DNS records on a quiet day and set up SPF, DKIM and DMARC so your mail doesn't land in spam. Staff keep their old email, and nobody has to rebuild their inbox by hand." },
      { question: "Who owns the accounts and licences?", answer: "Your company does. Domains, Workspace or 365 accounts, licences and admin access are registered in your name and bought directly from Google, Microsoft or your vendor, with our access documented and removable at any time. You're never locked in to us." },
    ],
    relatedIndustries: ["construction-interiors"],
    art: {
      type: "mock",
      variant: "dashboard",
      brand: "Helpdesk",
      palette: ["#0b1024", "#3cd282", "#f5f7ff"],
      headline: "Backups checked",
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
