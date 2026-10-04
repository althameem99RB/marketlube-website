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
 * AI video, portals and IT support carry no prices (quoted per brief).
 */
import type { Service } from "@/content/types";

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
    title: "Packaging Design Company in Kerala: Food & FMCG",
    metaDescription:
      "Packaging design company in Kerala for food and FMCG brands: tubs, labels, snack bags and takeaway packs, as for Proteinuts and Tea Today. Get a quote.",
    h1: "Packaging design company in Kerala for food & FMCG brands",
    summary:
      "Marketlube is a packaging design company in Calicut, Kerala, designing FMCG packs, labels, pouches, boxes and print collateral for food, spice, tea, beauty and D2C brands across India and the GCC. Structure, graphics, bilingual Arabic/English layouts and print-ready artwork are handled by one team.",
    intro:
      "On a crowded shelf you get about three seconds. If a shopper can't tell what you are, why you're better and which variant they're holding from two metres away, the brand beside you gets the sale, however good your product is.\n\nWe design packaging for how it's actually bought: shelf blocking, a hierarchy that reads at distance, flavour and variant systems that scale across a range, and label design that fits FSSAI declarations without wrecking the front panel. Then we sweat the unglamorous part (dielines, bleeds, colour separations and printer proofs) so what comes off the press matches the screen.\n\nKerala food, spice and tea brands increasingly sell into Dubai and the wider Gulf, and GCC shelves have their own rules: bilingual Arabic/English packs, different nutrition panels and importer details. We design for both markets from the start, along with the catalogues, brochures and point-of-sale material that go with a launch.",
    deliverables: [
      { title: "Pack & label design", body: "Front-of-pack hierarchy, variant systems and labels that carry FSSAI declarations cleanly." },
      { title: "FMCG range architecture", body: "One system across SKUs, sizes and sub-brands, so the whole range blocks together on shelf." },
      { title: "Bilingual Arabic/English packs", body: "GCC-ready layouts with Arabic set properly, right to left and with matched weights." },
      { title: "Structure & dielines", body: "Boxes, pouches, jars, sleeves and mailers, with dielines built to your converter's specs." },
      { title: "3D renders & mock-ups", body: "Photoreal renders for marketplace listings, pitch decks and pre-launch ads before stock is printed." },
      { title: "Print & catalogues", body: "Catalogues, brochures, POS and shelf talkers, pre-press checked and proofed with your printer." },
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
      { question: "Do you design bilingual Arabic/English packaging for the GCC?", answer: "Yes. GCC labelling standards require Arabic on food and many consumer products, so we design both languages into the layout from day one instead of squeezing Arabic in later. Final regulatory text comes from your importer or compliance consultant; we set it correctly." },
      { question: "Can you handle FMCG packaging for a whole product range?", answer: "Yes. Range architecture is where a lot of FMCG packaging in India goes wrong, so we build one system for colour coding, variant naming and hierarchy. The fifteenth SKU should look as intentional as the first." },
      { question: "Do you work with our printer?", answer: "Yes. We build dielines from your converter's specs, prepare separations and barcodes, and check proofs with the printer before the run. If you don't have a printer yet, we can suggest options in Kerala for you to quote." },
      { question: "How long does packaging design take?", answer: "A single label can be print-ready in two to three weeks. A full range with structure and bilingual versions typically takes three to five weeks, plus printer proofing time.", informational: true },
      { question: "Do you also design catalogues and print collateral?", answer: "Yes. We design product catalogues, brochures, company profiles, shelf talkers and trade-show material in the same system as the packs, so a launch looks like one brand." },
    ],
    relatedIndustries: ["fmcg-food-brands", "restaurants-cafes", "hotels-tourism"],
    art: { type: "media", key: "teaBoxes" },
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
      { title: "Motion graphics", body: "Animated logos, explainers, kinetic type and subtitles that make video work on mute." },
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
    short: "AI films for ads and explainers, directed by people.",
    keyword: "AI video production company Kerala",
    title: "AI Video Production Company in Kerala & UAE",
    metaDescription:
      "AI video production company in Kerala making AI ad films, explainers and reels for India and UAE brands. Scripted, directed and labelled by people. Let's talk.",
    h1: "AI video production company in Kerala & UAE",
    summary:
      "Marketlube is an AI video production company in Calicut, Kerala, making ad films, service explainers and reels with generative AI for brands across India, the UAE and the wider GCC. Our video team writes, directs and edits every film, uses AI for the scenes that would be slow or costly to shoot, and labels AI-made footage as AI-made.",
    intro:
      "Some films are too expensive to shoot and too important to skip. A service explainer that needs ten locations, a launch ad set in the monsoon, a story about a place you can't fly a crew to: that's where AI video earns its place.\n\nWe treat AI as a production tool, not a shortcut. Every film starts with a script and style frames you approve. Scenes are generated, reviewed and regenerated until they hold together, then our editors add voice, music, captions and your real brand assets. When your actual product, premises or people need to be on screen, we film them, or mix that footage with generated scenes.\n\nWe're open about how it's made: AI footage is labelled as AI-made, and we follow each platform's rules on AI disclosure. You get the speed of generative video with the judgement of the same team that makes our ad films and reels for Kerala and Gulf brands.",
    deliverables: [
      { title: "AI ad films", body: "15–60 second ads built scene by scene from an approved script, cut for every placement they'll run in." },
      { title: "Service explainers", body: "Short films that show how a service works, for your website, sales decks and WhatsApp, without a shoot." },
      { title: "AI reels", body: "Vertical films in monthly batches, with hooks and captions written for Instagram and YouTube Shorts." },
      { title: "Hybrid edits", body: "Your real product and brand footage combined with generated scenes, motion graphics and subtitles." },
      { title: "Voice-over & dubbing", body: "English and Malayalam voice-overs and dubbed versions." },
      { title: "Versions for testing", body: "Hook, language and format variants in 9:16, 1:1 and 16:9, ready for ad testing." },
    ],
    process: [
      { title: "Brief & script", body: "Objective, audience and platform first; then a script and scene list for your approval." },
      { title: "Style frames", body: "Key frames generated to lock the look, characters and colour before anything moves." },
      { title: "Generate", body: "Scenes generated, reviewed and regenerated until they're consistent, accurate and on brand." },
      { title: "Edit & finish", body: "Edit, voice, music, sound design and captions, with one structured round of feedback." },
      { title: "Label & deliver", body: "Final cuts in every format you need, with AI-made footage clearly labelled." },
    ],
    outcomes: [
      { value: "100%", label: "of AI-made footage labelled as AI-made" },
      { value: "24 hours", label: "to your AI video, polished for your brand" },
      { value: "3 formats", label: "vertical, square and wide from every film" },
    ],
    // Tool categories, not brands — swap in the exact AI tools the team uses
    tools: ["Text-to-video", "Image-to-video", "AI voice & dubbing", "AI upscaling", "Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Frame.io"],
    faqs: [
      { question: "What is AI video production?", answer: "Making video with generative AI tools (text-to-video, image-to-video, AI voice and upscaling) inside a normal production process. A person still writes the script, directs the look, picks every shot and edits the film; AI replaces the camera for scenes that would be slow, costly or impossible to film.", informational: true },
      { question: "When is AI video a better choice than a shoot?", answer: "When the idea needs places, seasons or scale you can't easily film, when you need many versions quickly, or when explaining matters more than real footage. When buyers need to see your actual product, premises or team (a jewellery collection, a showroom, a doctor), film it. Many projects mix both.", informational: true },
      { question: "Can you use our real product, team or voice?", answer: "Your product, yes: we work from your real photos and footage and check every frame against the real thing, because AI can drift on logos, labels and shapes. Your team or your voice, only with each person's written consent. We never recreate anyone's face or voice without it." },
      // IT (Intermediary Guidelines and Digital Media Ethics Code) Amendment Rules, 2026: G.S.R. 120(E) of
      // 10 Feb 2026, in force 20 Feb 2026, rules 3(3) and 4(1A) (MeitY, read 4 Oct 2026):
      // https://www.meity.gov.in/static/uploads/2026/02/f55fe52418b03f58b0669f6a8bc03b6d.pdf
      // ASCI's labelling guidelines, released 29 Sep 2026, in effect three months after publication:
      // https://www.ascionline.in/wp-content/uploads/2026/09/Press-Release_Guidelines-for-Responsible-Labelling-of-Synthetically-Generated-Content-in-Advertising.pdf
      { question: "Will people know the video is made with AI?", answer: "They should. We label AI-made footage as AI-made, including on our own showcase, and follow the disclosure rules of the platforms it runs on; YouTube and Meta both ask for realistic AI-generated content to be disclosed. In India, the IT Rules amendment of 10 February 2026 (G.S.R. 120(E), in force since 20 February 2026) makes platforms label AI-made video, images and audio that look real, and the largest platforms must ask uploaders to declare it; ASCI's guideline on labelling AI content in ads applies from December 2026. Honest labelling protects your brand's credibility.", informational: true },
      { question: "Can you make AI videos in Malayalam?", answer: "Yes. Scripts, voice-overs, subtitles and on-screen text in English and Malayalam. AI voices work well for drafts and some finals; for campaigns where tone matters most, we can cast a human voice artist instead." },
      { question: "Who owns the finished AI videos?", answer: "You own the final films we deliver. We use AI tools whose terms allow commercial use, and license music and fonts for the platforms and period agreed in the brief. Copyright law on AI-generated material is still evolving, so we keep scripts, prompts and project files on record." },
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

  /* ———————————————————————— Build ———————————————————————— */
  {
    slug: "web-development",
    // Nav label per SEO-KEYWORDS §1.2 (the page owns "web design company kerala")
    name: "Web Design & Development",
    pillar: "build",
    icon: "CodeXml",
    tagline: "Web.",
    short: "Fast, search-ready websites that turn visits into leads.",
    keyword: "web design company Kerala",
    title: "Web Design & Development Company in Kerala",
    metaDescription:
      "Web design company in Kerala: fast Next.js and WordPress websites for India and Gulf brands, like Clarix and Yesjay, built for search and leads. Get a quote.",
    h1: "Web design and development company in Kerala",
    summary:
      "Marketlube is a web design and development company in Calicut, Kerala, designing and building fast, search-ready websites for businesses across India and the GCC. We work in Next.js and WordPress, handle design, content structure, SEO and analytics in-house, and hand you full ownership at launch.",
    intro:
      "Your website is the one salesperson who works every hour, and right now it may be losing the deal. Slow on mobile, hard to update, invisible on Google, and asking visitors to fill in a form nobody answers.\n\nWe build websites around a single job: turning the right visitor into an enquiry. That means content structured around what buyers ask, pages that load in under two and a half seconds on a phone, technical SEO from day one, and call and WhatsApp buttons wired into analytics. As a web design company in Calicut, we design the pages around your buyers, on a custom build or a theme we customise properly.\n\nWe build on Next.js when speed, scale and custom features matter, and on WordPress when your team needs to publish on its own. A website redesign keeps your hard-won rankings with proper redirects and content mapping. Kerala businesses, Dubai companies and Gulf-facing brands get the same thing: a site that's fast, findable and yours.",
    deliverables: [
      { title: "UX & web design", body: "Sitemap, wireframes and custom visual design for desktop and mobile, not a stretched template." },
      { title: "Next.js websites", body: "React-based sites with static rendering, near-instant navigation and room to grow into custom features." },
      { title: "WordPress websites", body: "Custom WordPress builds with a clean editor, so your team can publish without breaking layouts." },
      { title: "Technical SEO built in", body: "Schema, metadata, sitemaps, Core Web Vitals and clean URLs from day one, not bolted on later." },
      { title: "Website redesign", body: "Redirect maps, content migration and ranking protection, so a new site doesn't reset your traffic." },
      { title: "Analytics & lead capture", body: "GA4 events, call and WhatsApp tracking, and forms that route straight to email or your CRM." },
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
      { question: "Do you build websites for Dubai and GCC companies?", answer: "Yes. We build English and Arabic (right-to-left) websites for Gulf businesses, with WhatsApp-first contact options and local SEO for the UAE, Saudi Arabia and Qatar." },
    ],
    relatedIndustries: ["education", "real-estate", "construction-interiors", "automotive"],
    art: { type: "media", key: "hilineLaptop" },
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
      "E-commerce website development company in Calicut, Kerala: Shopify and WooCommerce stores with UPI checkout, like The Healthy Sugar Company. Get a quote.",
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
      "Custom CRM development in Calicut, Kerala: lead management and WhatsApp CRMs built around how your team sells, from the team behind Xale CRM. Let's talk.",
    h1: "Custom CRM development in Calicut, Kerala",
    summary:
      "Marketlube builds custom CRMs and lead management software in Calicut, Kerala, for sales teams across India and the GCC. Every lead from Meta, Google, your website, portals and WhatsApp lands in one place, is assigned instantly and is followed up until it closes.",
    intro:
      "Leads come in from Meta forms, Google, your website, property portals and half a dozen WhatsApp numbers. Some get called, some get forgotten, and when a salesperson leaves, their leads leave with their phone. You're paying for enquiries you never convert.\n\nWe build CRMs around how your team actually sells. Every lead lands in one pipeline with its source attached, is assigned by rules you set, and triggers follow-up reminders until it's won or lost. A WhatsApp CRM on the official WhatsApp Business API puts chats in a shared inbox with templates, broadcasts and full history, all owned by the business, not a phone.\n\nWe design for industries where speed to lead decides the sale: real estate CRMs for Kerala builders and Dubai brokerages, admissions pipelines for education, appointment flows for clinics. And we close the loop, sending won deals back to Meta and Google so your ad budget learns which leads become customers. Sometimes Zoho or HubSpot is the better answer, and we'll tell you when.",
    deliverables: [
      { title: "Lead management software", body: "Leads from ads, your website, portals, calls and walk-ins land in one pipeline, de-duplicated and assigned by rule." },
      { title: "WhatsApp CRM", body: "A WhatsApp Business API inbox with routing, templates, broadcasts and full chat history per lead." },
      { title: "Real estate CRM", body: "Projects, units, site visits, bookings and broker tracking, built for how builders and brokers sell." },
      { title: "Automations & reminders", body: "Instant assignment, response-time alerts, follow-up tasks and drip messages, so no lead goes cold." },
      { title: "Dashboards & reports", body: "Pipeline, source ROI and team performance, readable on a phone in under a minute." },
      { title: "Integrations", body: "Meta and Google lead ads, web forms, portals, telephony, accounting and offline conversions back to ad platforms." },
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
      { question: "Do you build CRM software for Dubai companies?", answer: "Yes. We build CRMs for UAE and GCC teams with Arabic support, multi-currency pipelines, WhatsApp routing across time zones and hosting in the region where data rules require it." },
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
    title: "Custom Software & Portal Development in Kerala",
    metaDescription:
      "Custom software development company in Kerala building customer portals, internal tools and dashboards for India and UAE businesses, built around how you work.",
    h1: "Custom software development company in Kerala",
    summary:
      "Marketlube is a custom software development company in Calicut, Kerala, designing and building customer and partner portals, internal tools and operations dashboards for businesses across India and the GCC. Current work includes the Dubai Customs portal we designed for ZAJEL, a Dubai courier, and ReelsBuddy, a Marketlube company, runs on an internal platform we built.",
    intro:
      "If your team spends the day answering “what's the status?” on WhatsApp, you need a portal, not more staff. Documents arrive by email, approvals happen in chats, and the real process lives in a spreadsheet and one person's head.\n\nWe design and build the software that fixes it: customer and partner portals where people log in to submit requests, upload documents and follow progress; internal tools that replace spreadsheets for bookings, approvals, inventory and operations; and dashboards that show managers what's happening today. For ZAJEL, a Dubai courier, we designed the portal its clients use to handle customs documents with Dubai Customs, and supported its development; it is live today. ReelsBuddy runs its leads, production, accounts, hiring and reports on a platform we built.\n\nWe start from your workflow, not a feature list, and ship a focused first version in two-week sprints. Roles and permissions, audit trails, English and Arabic interfaces and integrations with payments, WhatsApp, email and accounting are designed in from day one, and the code and data are yours.",
    deliverables: [
      { title: "Customer & partner portals", body: "Secure logins where customers, dealers or agents submit requests, upload documents, pay and track status." },
      { title: "Internal tools", body: "Bookings, approvals, inventory and job boards built as software, so the process stops living in spreadsheets." },
      { title: "Operations dashboards", body: "Live views of orders, jobs, payments and workload for managers, drawn from the same data your team uses." },
      { title: "Roles & audit trails", body: "Who can see and change what, for staff, customers and partners, with a record of every action." },
      { title: "Integrations", body: "Payment gateways, WhatsApp Business API, email and SMS, accounting software and your existing CRM, through clean APIs." },
      // plan §6: lets the pillar answer "ai integration" searches; Xale AI's line as the repo words it
      { title: "AI integrations", body: "Language models inside your CRM, ERP or portal that answer questions from your own data, as Xale AI does in Malayalam or English, or draft replies for a person to approve." },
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
      { question: "Can you build a customs clearance or logistics portal?", answer: "Yes. For ZAJEL, a Dubai courier, we designed the portal its clients use to register, sign in and handle their customs documents with Dubai Customs in one place, and supported its development; it is live today. The same patterns suit freight, courier and clearing businesses." },
      { question: "Can you replace our spreadsheets with an internal tool?", answer: "Usually, yes. Bookings, approvals, job tracking, stock and reports are good candidates. ReelsBuddy, a Marketlube company, runs its leads, production board, accounts, hiring and reports on a platform we built. We start with the spreadsheet that causes the most pain and replace it first." },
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
