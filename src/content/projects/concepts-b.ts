/**
 * PLACEHOLDER concept projects, batch B — see concepts-a.ts header rules.
 * Fictional brands with code-rendered mockup art; `real: false` → pages
 * are noindex and excluded from the sitemap. Metrics are illustrative
 * (the page labels them as such) and must never move onto real work.
 *
 * Mock currency (₹ / AED) is seeded from brand + variant + headline, so
 * headlines were chosen to print ₹ on Kerala work and AED on UAE work.
 * Bahrain, Qatar and KSA projects avoid price-showing variants (storefront,
 * ads, dashboard, product phone) until MockArt supports other currencies.
 */
import type { Project } from "@/content/types";

export const conceptProjectsB: Project[] = [
  /* ——— Threadloom — e-commerce ——— */
  {
    slug: "threadloom-ethnic-ecommerce",
    title: "Threadloom",
    client: "Threadloom",
    tagline: "Kannur handloom, from the loom to a one-thumb checkout.",
    category: "ecommerce",
    categories: ["ecommerce", "social"],
    deliverables: ["Shopify storefront", "Weaver-story product pages", "Prepaid-first checkout", "WhatsApp order updates", "Instagram launch content"],
    services: ["ecommerce-development", "ui-ux-design", "social-media-marketing"],
    industry: "fashion-textiles",
    market: "kerala",
    location: "Kannur, Kerala",
    year: 2025,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "storefront",
      brand: "Threadloom",
      palette: ["#131a44", "#ff8a3d", "#fbf3e6"],
      headline: "Handwoven in Kannur",
      mark: "T",
    },
    gallery: [
      { type: "mock", variant: "phones", brand: "Threadloom", palette: ["#131a44", "#ff8a3d", "#fbf3e6"], headline: "Kasavu is back", mark: "T" },
      { type: "mock", variant: "social", brand: "Threadloom", palette: ["#1a1f4d", "#f1c27d", "#fbf3e6"], headline: "Meet the weavers", mark: "T" },
    ],
    summary:
      "Threadloom sells handwoven sarees, set-mundus and kurtas made by weaving co-operatives around Kannur. We built a mobile-first Shopify store that sells the cloth and the story behind it, and made cash on delivery the exception rather than the rule.",
    challenge:
      "Threadloom sold through Instagram DMs and a WhatsApp catalogue. Every order meant a back-and-forth about sizes, stock and blouse pieces, and nearly two in three buyers insisted on cash on delivery, which drove returns and tied up money for weeks.\n\nThe family also wanted the site to credit each weaver by name without turning product pages into essays, and to survive Onam and Vishu, when a large share of the year's sarees sell in about three weeks.",
    approach: [
      { title: "Shop by occasion", body: "Navigation built around how Kerala shops for handloom (Onam, weddings, office wear) instead of fabric codes, with filters for border colour and zari." },
      { title: "Loom-to-cart pages", body: "Each product carries its weaver, cluster and days on the loom in one swipeable card, plus drape videos shot the same day as the flat-lays." },
      { title: "Prepaid by default", body: "UPI and cards up front with a small prepaid saving, COD kept but capped by pin code, and WhatsApp updates from dispatch to doorstep." },
      { title: "Festival-ready", body: "Pre-built Onam and Vishu collections, back-in-stock alerts and a lean theme that stays fast on mid-range Android phones." },
    ],
    outcome:
      "Threadloom now takes most orders on its own store, prepaid, with every saree credited to the hands that wove it.",
    stack: ["Shopify", "Razorpay", "Shiprocket", "WhatsApp Business API"],
    accent: "#ff8a3d",
  },

  /* ——— Northstar IELTS Academy — website ——— */
  {
    slug: "northstar-ielts-website",
    title: "Northstar IELTS Academy",
    client: "Northstar IELTS Academy",
    tagline: "A website that turns anxious test-takers into booked mock tests.",
    category: "websites",
    categories: ["websites", "performance"],
    deliverables: ["Website design & build", "Free mock-test booking", "Batch & fee finder", "Band-score results wall", "Course landing pages"],
    services: ["web-development", "seo", "performance-marketing"],
    industry: "education",
    market: "kerala",
    location: "Kottayam, Kerala",
    year: 2025,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "browser",
      brand: "Northstar",
      palette: ["#0a1a33", "#ffd23f", "#f4f7ff"],
      headline: "Your band 7 starts here",
      mark: "N",
    },
    gallery: [
      { type: "mock", variant: "phone", brand: "Northstar", palette: ["#0a1a33", "#ffd23f", "#f4f7ff"], headline: "Book a free mock test", mark: "N" },
      { type: "mock", variant: "ads", brand: "Northstar", palette: ["#0b1830", "#5aa9ff", "#f4f7ff"], headline: "Mock test bookings", mark: "N" },
    ],
    summary:
      "Northstar coaches nurses, students and families across central Kerala for IELTS and OET. We rebuilt its website around one action, booking a free mock test, and made batches, fees and results easy to compare on a phone.",
    challenge:
      "Most of Northstar's students arrive nervous and in a hurry: a UK nursing offer, a Canadian intake or a visa deadline. The old site was a brochure with a phone number, a photo gallery and a PDF timetable that was always out of date.\n\nAds sent people to the homepage, where they had to call during office hours to ask about batch timings. Evening and weekend enquiries, the ones from working nurses, waited until the next day.",
    approach: [
      { title: "One primary action", body: "Every page leads to a free 45-minute mock test that students can book for the next open slot in two taps." },
      { title: "Batches without a phone call", body: "A live batch finder filters by test, weekday or weekend, online or in-centre, and shows fees up front." },
      { title: "Proof that's specific", body: "A band-score wall and short student stories grouped by goal: UK nursing, Canada study, Australia PR." },
      { title: "A page for every search", body: "Separate landing pages for IELTS, OET, PTE and spoken English, each matched to its own ad group and search intent." },
    ],
    outcome:
      "The website now does the first counselling conversation. Students arrive at their mock test already knowing the batch they want.",
    stack: ["Next.js", "Sanity", "Cal.com", "GA4", "Meta Pixel"],
    accent: "#ffd23f",
  },

  /* ——— Keystone Builders — website ——— */
  {
    slug: "keystone-builders-website",
    title: "Keystone Builders",
    client: "Keystone Builders",
    tagline: "A builder's website that shows the work, floor by floor.",
    category: "websites",
    categories: ["websites", "performance"],
    deliverables: ["Website design & build", "Build-timeline project pages", "Cost-estimate enquiry flow", "Client progress pages", "Google Business Profile", "Search campaigns"],
    services: ["web-development", "seo", "performance-marketing"],
    industry: "construction-interiors",
    market: "kerala",
    location: "Calicut, Kerala",
    year: 2024,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "browser",
      brand: "Keystone",
      palette: ["#1a1c1f", "#d9643a", "#f2eee8"],
      headline: "Built to outlast us",
      mark: "K",
    },
    gallery: [
      { type: "mock", variant: "phone", brand: "Keystone", palette: ["#1a1c1f", "#d9643a", "#f2eee8"], headline: "Your build, this week", mark: "K" },
      { type: "mock", variant: "browser", brand: "Keystone", palette: ["#22252a", "#e38a5f", "#f2eee8"], headline: "Homes we've handed over", mark: "K" },
      { type: "mock", variant: "ads", brand: "Keystone", palette: ["#16181b", "#d9643a", "#f2eee8"], headline: "Estimate requests", mark: "K" },
    ],
    summary:
      "Keystone has built homes and commercial blocks across Calicut for two decades, almost entirely on referrals. We gave it a website that proves that track record with real build timelines, and a simple way for NRI families to start a project from abroad.",
    challenge:
      "Keystone's reputation was strong locally but invisible online. Families searching for a builder in Calicut found portals and listings, not Keystone, and clients working in the Gulf, who fund many Kerala home builds, had no way to judge its work without flying home.\n\nThe team also lost hours to enquiries that were never going to proceed, because budgets and plot details only came up on the second call.",
    approach: [
      { title: "Show the process, not renders", body: "Each project page follows the build from foundation to handover with dated site photos, specs and a short note from the site engineer." },
      { title: "Estimate before the call", body: "A four-step enquiry (plot size, floors, finish level, timeline) returns a ballpark range and sends a qualified brief to sales." },
      { title: "Built for families abroad", body: "WhatsApp and video-call booking in Gulf time zones, plus a private progress page per client with weekly site photos." },
      { title: "Found locally", body: "Locality pages, a rebuilt Google Business Profile and search campaigns on house-construction terms around Calicut." },
    ],
    outcome:
      "Keystone's site now qualifies enquiries before the first call, and shows families abroad exactly how their home is being built.",
    stack: ["WordPress", "ACF Pro", "Google Business Profile", "Google Ads", "WhatsApp Business"],
    accent: "#d9643a",
  },

  /* ——— Crumb & Co. — social (case study) ——— */
  {
    slug: "crumb-and-co-social",
    title: "Crumb & Co.",
    client: "Crumb & Co.",
    tagline: "A neighbourhood bakery café that became Calicut's weekend plan.",
    category: "social",
    categories: ["social", "branding", "video"],
    deliverables: ["Social media strategy", "Monthly content calendar", "Reels production", "Visual refresh & templates", "Creator collaborations", "Community management"],
    services: ["social-media-marketing", "branding", "video-production"],
    industry: "restaurants-cafes",
    market: "kerala",
    location: "Calicut, Kerala",
    year: 2025,
    template: "case-study",
    real: false,
    cover: {
      type: "mock",
      variant: "social",
      brand: "Crumb & Co.",
      palette: ["#2b1d16", "#ffb547", "#fff5e8"],
      headline: "Fresh from the oven",
      mark: "C",
    },
    gallery: [
      { type: "mock", variant: "video", brand: "Crumb & Co.", palette: ["#241812", "#ffb547", "#fff5e8"], headline: "The 7am bake", mark: "C" },
      { type: "mock", variant: "brand", brand: "Crumb & Co.", palette: ["#2b1d16", "#ffb547", "#fff5e8"], headline: "Baked slow, served warm", mark: "C" },
      { type: "mock", variant: "phone", brand: "Crumb & Co.", palette: ["#2b1d16", "#f39a4b", "#fff5e8"], headline: "Today's bakes", mark: "C" },
    ],
    summary:
      "Crumb & Co. bakes sourdough, croissants and Kerala-inspired pastries in a small café off Calicut's beach road. We rebuilt its social presence around the bake itself, from the 7am oven to the daily sell-outs, and turned a quiet Instagram into the reason people plan their weekend there.",
    challenge:
      "The café's pastries were excellent and its feed didn't show it: phone photos under yellow light, sporadic posts and offers that looked like every other café in town. Weekends were full, but weekday afternoons were empty, and new customers mostly came by chance.\n\nThe owners had no time to post daily and no budget for a big production crew. Whatever we built had to run on one lean shoot a month and a phone in the kitchen.",
    approach: [
      { title: "Find the ritual", body: "The 7am bake became the brand's recurring story (steam, lamination, the first tray out), filmed once a month and cut into a season of reels." },
      { title: "A feed that looks like the food", body: "A warm, grain-rich visual system with templates for menus, sell-out alerts and specials that staff update in minutes." },
      { title: "Weekday reasons to visit", body: "Weekly drops, like a Thursday croissant flavour and a Tuesday bread club, announced only on Instagram and redeemed with an in-store code." },
      { title: "Local creators, not influencers", body: "Paid, properly briefed collaborations with Calicut food walkers and students who already loved the place." },
    ],
    outcome:
      "Within six months Instagram became Crumb & Co.'s main source of new customers, and the weekday drops brought afternoons close to weekend levels. The in-store code showed exactly which posts filled seats.",
    metrics: [
      { value: "3.1x", label: "average reel reach" },
      { value: "38%", label: "more weekday walk-ins" },
      { value: "11k", label: "new local followers in six months" },
    ],
    featured: true,
    accent: "#ffb547",
  },

  /* ——— Lumira Jewels — branding (case study) ——— */
  {
    slug: "lumira-jewels-branding",
    title: "Lumira Jewels",
    client: "Lumira Jewels",
    tagline: "One identity for a jeweller opening in Calicut and Dubai at once.",
    category: "branding",
    categories: ["branding", "video", "social"],
    deliverables: ["Brand strategy", "Logo & monogram", "Bilingual brand guidelines", "Box & pouch system", "Showroom signage", "Launch film & social kit"],
    services: ["branding", "packaging-design", "video-production", "social-media-marketing"],
    industry: "jewellery",
    market: "kerala",
    location: "Kerala & Dubai, UAE",
    year: 2025,
    template: "case-study",
    real: false,
    cover: {
      type: "mock",
      variant: "brand",
      brand: "Lumira",
      palette: ["#101727", "#d4a55c", "#f7f0e2"],
      headline: "Light, worn close",
      mark: "L",
    },
    gallery: [
      { type: "mock", variant: "video", brand: "Lumira", palette: ["#0d121f", "#d4a55c", "#f7f0e2"], headline: "The bridal edit", mark: "L" },
      { type: "mock", variant: "social", brand: "Lumira", palette: ["#101727", "#d4a55c", "#f7f0e2"], headline: "New in bridal", mark: "L" },
      { type: "mock", variant: "packaging", brand: "Lumira", palette: ["#101727", "#e2bb78", "#f7f0e2"], headline: "Bridal Collection", mark: "L" },
    ],
    summary:
      "Lumira is a second-generation jeweller launching a new name for a younger bridal customer, with showrooms in Calicut and Deira, Dubai. We built an identity that feels light and modern in both markets without losing the trust of an old gold house.",
    challenge:
      "The family's original store name carried decades of trust in Calicut but read as dated to brides in their twenties, and it meant nothing in Dubai, where the second showroom would compete with hundreds of jewellers within walking distance.\n\nThe new brand had to work in English and Arabic, on a ring box and a 12-metre storefront, and it had to launch in both cities within the same wedding season.",
    approach: [
      { title: "One idea, two cities", body: "Positioned around light, how gold is chosen and worn, rather than weight and price per gram, the language every competitor uses." },
      { title: "A mark that engraves", body: "A fine-line L monogram that works stamped in foil, engraved on a clasp or lit in brass on a storefront, with a matching Arabic wordmark." },
      { title: "The unboxing", body: "A box and pouch system in midnight and antique gold, sized from studs to bridal sets, so every purchase leaves as an advertisement." },
      { title: "Launch in motion", body: "A bridal launch film and social kit shot once and cut for Malayalam, English and Arabic audiences." },
    ],
    outcome:
      "Lumira opened both showrooms under one identity in the same season, and the bridal line, the reason for the rebrand, became the most-enquired collection on Instagram in both markets.",
    metrics: [
      { value: "2.6x", label: "bridal enquiries via Instagram" },
      { value: "18%", label: "higher average bridal ticket" },
      { value: "9 weeks", label: "from approved mark to both launches" },
    ],
    featured: true,
    accent: "#d4a55c",
  },

  /* ——— Dunebridge Developments — branding ——— */
  {
    slug: "dunebridge-developments-branding",
    title: "Dunebridge Developments",
    client: "Dunebridge Developments",
    tagline: "A calm, confident identity for a new Riyadh developer.",
    category: "branding",
    categories: ["branding", "websites"],
    deliverables: ["Brand strategy", "Arabic–English wordmark", "Brand guidelines", "Project sub-brand system", "Hoardings & sales gallery", "Launch website"],
    services: ["branding", "web-development"],
    industry: "real-estate",
    market: "ksa",
    location: "Riyadh, Saudi Arabia",
    year: 2026,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "brand",
      brand: "Dunebridge",
      palette: ["#0f1c24", "#e0a86b", "#f5ede2"],
      headline: "Built for the long view",
      mark: "D",
    },
    gallery: [
      { type: "mock", variant: "browser", brand: "Dunebridge", palette: ["#0f1c24", "#e0a86b", "#f5ede2"], headline: "Residences in North Riyadh", mark: "D" },
      { type: "mock", variant: "phone", brand: "Dunebridge", palette: ["#13232d", "#e0a86b", "#f5ede2"], headline: "Register your interest", mark: "D" },
    ],
    summary:
      "Dunebridge is a new residential developer building mid-rise communities in North Riyadh. We created its identity and sub-brand system so the company, and every project it launches, reads as one confident family.",
    challenge:
      "Saudi Arabia's housing push has filled Riyadh with new developers, and many brand themselves the same way: gold, skylines and superlatives. Dunebridge wanted to stand for something quieter (build quality, shade, walkable streets) and to earn the trust of families buying off-plan from a company with no finished projects yet.\n\nEverything had to be designed Arabic-first, with English as an equal partner rather than a translation.",
    approach: [
      { title: "Position on patience", body: "A brand story built around the long view (materials, climate-aware design, handover promises) instead of luxury clichés." },
      { title: "Arabic-first letterforms", body: "A custom Arabic wordmark drawn alongside the Latin one, sharing stroke contrast and a bridge motif that links the two." },
      { title: "A family of projects", body: "A sub-brand system that gives each community its own colour and name while staying unmistakably Dunebridge." },
      { title: "Hoardings to handover", body: "Construction hoardings, sales-gallery wayfinding and a bilingual launch site, all designed to one grid." },
    ],
    outcome:
      "Dunebridge launched its first community with a complete bilingual identity, ready for every project it builds next.",
    stack: ["Next.js", "Sanity", "HubSpot"],
    accent: "#e0a86b",
  },

  /* ——— Kayavi Ayurveda — branding ——— */
  {
    slug: "kayavi-ayurveda-branding",
    title: "Kayavi Ayurveda",
    client: "Kayavi Ayurveda",
    tagline: "Old Ayurvedic wisdom, presented with modern calm.",
    category: "branding",
    categories: ["branding", "social"],
    deliverables: ["Naming & brand story", "Logo & leaf monogram", "Brand guidelines", "Oil & product labels", "Treatment menu design", "Instagram launch kit"],
    services: ["branding", "packaging-design", "social-media-marketing"],
    industry: "beauty-wellness",
    market: "kerala",
    location: "Varkala, Kerala",
    year: 2024,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "brand",
      brand: "Kayavi",
      palette: ["#1f2b1c", "#dba43e", "#f2eee0"],
      headline: "Slow rituals, old wisdom",
      mark: "K",
    },
    gallery: [
      { type: "mock", variant: "social", brand: "Kayavi", palette: ["#1f2b1c", "#dba43e", "#f2eee0"], headline: "Rest is a ritual", mark: "K" },
      { type: "mock", variant: "packaging", brand: "Kayavi", palette: ["#243220", "#dba43e", "#f2eee0"], headline: "Kumkumadi Oil", mark: "K" },
    ],
    summary:
      "Kayavi is an Ayurveda spa and wellness retreat on the Varkala cliff, run by a family of practitioners. We built a brand that carries its clinical credibility and its calm into everything: the treatment menu, the oils it sells and the feed guests find before they book.",
    challenge:
      "Varkala has dozens of spas with near-identical names, lotus logos and laminated menus. Kayavi's doctors were properly trained and its treatments genuine, but nothing on the outside said so, and international guests couldn't tell it apart from the massage stalls along the cliff.\n\nThe family also wanted to sell its in-house oils to guests after they flew home, which the old handwritten labels were never designed to do.",
    approach: [
      { title: "A name with roots", body: "Kayavi, drawn from the Sanskrit for body and care, framed around rest as treatment rather than indulgence." },
      { title: "Calm, not clichés", body: "No lotuses or Om symbols: a leaf-and-drop monogram, a moss and turmeric palette and generous whitespace." },
      { title: "Menus that explain", body: "Treatment menus that describe each therapy, its duration and who it suits in plain English, with German and French editions." },
      { title: "Labels that travel", body: "A label system with ingredients and usage in a clear hierarchy, ready for an online shop and export." },
    ],
    outcome:
      "Kayavi now looks like what it is, a serious Ayurveda practice, from the cliff-top sign to the bottle guests take home.",
    accent: "#dba43e",
  },

  /* ——— Charcoal Street Kitchen — social ——— */
  {
    slug: "charcoal-street-kitchen-social",
    title: "Charcoal Street Kitchen",
    client: "Charcoal Street Kitchen",
    tagline: "A late-night grill kitchen whose feed smells of smoke.",
    category: "social",
    categories: ["social", "performance"],
    deliverables: ["Social media management", "Reels & food photography", "Weekend offer campaigns", "Delivery-app creative", "Meta ads for direct orders"],
    services: ["social-media-marketing", "performance-marketing", "video-production"],
    industry: "restaurants-cafes",
    market: "kerala",
    location: "Calicut, Kerala",
    year: 2025,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "social",
      brand: "Charcoal Street",
      palette: ["#121212", "#ff5a1f", "#f5f1ea"],
      headline: "Fire. Smoke. Street.",
      mark: "CS",
    },
    gallery: [
      { type: "mock", variant: "ads", brand: "Charcoal Street", palette: ["#121212", "#ff5a1f", "#f5f1ea"], headline: "Friday night orders", mark: "CS" },
      { type: "mock", variant: "video", brand: "Charcoal Street", palette: ["#0e0e0e", "#ff7a3d", "#f5f1ea"], headline: "Straight off the grill", mark: "CS" },
    ],
    summary:
      "Charcoal Street is a late-night grill kitchen in Calicut serving alfaham, shawarma and kebabs to dine-in and delivery crowds. We gave it a social presence as loud as its grill, and tied every post to a reason to order tonight.",
    challenge:
      "Calicut is one of Kerala's most competitive food cities, and alfaham and shawarma are everywhere. Charcoal Street's food stood out; its feed didn't, with stock-looking photos, festival greetings and price lists.\n\nMost revenue came through delivery apps, where the kitchen competed on discounts. The owners wanted more direct orders and a following that came back without a coupon.",
    approach: [
      { title: "Shoot the fire", body: "Monthly night shoots at the grill (flames, char, the late crowd) cut into short reels and slow-motion loops." },
      { title: "Late-night rhythm", body: "Posting built around the hours people actually order: 8pm cravings, the 11pm drop and match nights." },
      { title: "Direct over discount", body: "Meta ads to a WhatsApp order line with a combo only available direct, so the margin stays with the kitchen." },
      { title: "Same brand everywhere", body: "Delivery-app banners and menu photos restyled to match, so the kitchen looks the same wherever it's found." },
    ],
    outcome:
      "Charcoal Street's feed now sends orders straight to its own WhatsApp line instead of discount-hunting on the apps.",
    accent: "#ff5a1f",
  },

  /* ——— Greenacre Villas — performance ——— */
  {
    slug: "greenacre-villas-performance",
    title: "Greenacre Villas",
    client: "Greenacre Villas",
    tagline: "Lead campaigns tuned for site visits, not form fills.",
    category: "performance",
    categories: ["performance", "video"],
    deliverables: ["Meta & Google lead campaigns", "GCC-based NRI targeting", "Qualifying lead forms", "Drone & walkthrough films", "Offline-conversion setup"],
    services: ["performance-marketing", "video-production"],
    industry: "real-estate",
    market: "kerala",
    location: "Calicut, Kerala",
    year: 2025,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "ads",
      brand: "Greenacre",
      palette: ["#0c1f18", "#5fd38d", "#ecf7f0"],
      headline: "Villa site visits",
      mark: "G",
    },
    gallery: [
      { type: "mock", variant: "video", brand: "Greenacre", palette: ["#0c1f18", "#5fd38d", "#ecf7f0"], headline: "A morning at Greenacre", mark: "G" },
      { type: "mock", variant: "phone", brand: "Greenacre", palette: ["#0f241c", "#7ee0a3", "#ecf7f0"], headline: "Book a site visit", mark: "G" },
    ],
    summary:
      "Greenacre is a gated community of 42 villas on the edge of Calicut, sold to local families and NRIs working in the Gulf. We rebuilt its campaigns around the only number sales cared about, booked site visits, and filmed the project so buyers abroad could see it properly.",
    challenge:
      "The previous campaigns reported cheap leads, but the sales team called most of them junk: wrong numbers, people looking for rentals, budgets half the villa price. Nearly half the buyers lived in the UAE, Qatar or Saudi Arabia and had no way to see the site before deciding to call.\n\nNothing connected a campaign to a site visit, so budget kept flowing to the ads that produced the most forms, not the most buyers.",
    approach: [
      { title: "Qualify in the form", body: "Lead forms ask budget, timeline and country, and route Gulf enquiries to an NRI desk with a video-call option." },
      { title: "Film it for buyers abroad", body: "A drone film, a villa walkthrough and a 60-second 'morning at Greenacre', scheduled for Gulf evenings." },
      { title: "Split the audiences", body: "Separate Kerala and GCC campaigns with their own creative, hours and budgets, plus search on project and locality terms." },
      { title: "Optimise to visits", body: "Site visits logged in the CRM flow back to Meta and Google as offline conversions, so bidding learns what a buyer looks like." },
    ],
    outcome:
      "Campaigns now optimise toward booked site visits, and Gulf buyers arrive at the gate already sold on the walkthrough.",
    metrics: [
      { value: "61%", label: "lower cost per site visit" },
      { value: "44%", label: "of visits from GCC-based buyers" },
    ],
    stack: ["Meta Ads", "Google Ads", "Meta CAPI", "GA4", "Zoho CRM"],
    accent: "#5fd38d",
  },

  /* ——— SkillForge Bootcamp — performance ——— */
  {
    slug: "skillforge-bootcamp-performance",
    title: "SkillForge Bootcamp",
    client: "SkillForge Bootcamp",
    tagline: "Filling coding cohorts with applicants who finish the course.",
    category: "performance",
    categories: ["performance"],
    deliverables: ["Always-on Meta & Google campaigns", "Cohort landing pages", "Counselling-call booking", "Lead scoring & nurture", "Weekly performance reports"],
    services: ["performance-marketing"],
    industry: "education",
    market: "kerala",
    location: "Kochi, Kerala",
    year: 2026,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "ads",
      brand: "SkillForge",
      palette: ["#0b1220", "#2dd4bf", "#eaf2ff"],
      headline: "Start your tech career",
      mark: "SF",
    },
    gallery: [
      { type: "mock", variant: "browser", brand: "SkillForge", palette: ["#0b1220", "#2dd4bf", "#eaf2ff"], headline: "Job-ready in 16 weeks", mark: "SF" },
      { type: "mock", variant: "phone", brand: "SkillForge", palette: ["#0e1628", "#2dd4bf", "#eaf2ff"], headline: "Talk to a mentor", mark: "SF" },
    ],
    summary:
      "SkillForge runs 16-week full-stack and data bootcamps near Kochi's Infopark, with online cohorts across Kerala. We rebuilt its paid acquisition around counselling calls and fit, so every cohort fills with people likely to finish, not just sign up.",
    challenge:
      "Ed-tech advertising in Kerala is loud and expensive, and SkillForge competes with national platforms that outspend it many times over. Its campaigns produced plenty of leads, but most were students looking for free courses or quick certificates.\n\nCounsellors spent their days calling people who never picked up, while many of the applicants who did enrol dropped out by week three.",
    approach: [
      { title: "Talk to the right people", body: "Audiences built around career switchers and recent graduates, with creative that states the fee, schedule and effort honestly." },
      { title: "A page per cohort", body: "Fast landing pages for each cohort with curriculum, mentors, placement support and a real start date." },
      { title: "Book, don't just fill", body: "Leads book a counselling slot on the spot, and a short aptitude quiz scores fit before a counsellor calls." },
      { title: "Optimise to enrolments", body: "Enrolments and 30-day retention feed back into bidding, so spend moves to the audiences that finish." },
    ],
    outcome:
      "SkillForge's cohorts now fill from counselling calls, not cold lists, with fewer drop-outs in the first month.",
    metrics: [
      { value: "47%", label: "lower cost per enrolment" },
      { value: "72%", label: "counselling-call show rate" },
    ],
    stack: ["Google Ads", "Meta Ads", "Webflow", "Cal.com", "HubSpot"],
    accent: "#2dd4bf",
  },

  /* ——— Aurum Lane Jewellers — video ——— */
  {
    slug: "aurum-lane-jewellers-film",
    title: "Aurum Lane Jewellers",
    client: "Aurum Lane Jewellers",
    tagline: "A festive film that sells gold by the feeling, not the gram.",
    category: "video",
    categories: ["video", "social"],
    deliverables: ["Concept & script", "Two-day studio & location shoot", "60-second hero film", "15- and 6-second cutdowns", "Reels & Stories edits", "Grade & Arabic supers"],
    services: ["video-production", "social-media-marketing"],
    industry: "jewellery",
    market: "uae",
    location: "Dubai, UAE",
    year: 2025,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "video",
      brand: "Aurum Lane",
      palette: ["#0a0a0b", "#e8cf96", "#fbf7ef"],
      headline: "Heirlooms in the making",
      mark: "AL",
    },
    gallery: [
      { type: "mock", variant: "social", brand: "Aurum Lane", palette: ["#0a0a0b", "#e8cf96", "#fbf7ef"], headline: "The festive edit", mark: "AL" },
      { type: "mock", variant: "video", brand: "Aurum Lane", palette: ["#0d0b08", "#f0d9a8", "#fbf7ef"], headline: "Passed down, lit anew", mark: "AL" },
    ],
    summary:
      "Aurum Lane is a family jeweller in Dubai serving South Asian and Arab families who buy for weddings and festivals. We wrote, shot and cut a festive film and a full set of social edits that sell the moment a piece is given, not its price per gram.",
    challenge:
      "In Dubai's gold market, most jewellery advertising looks the same: a rate board, a discount on making charges and a model in a studio. Aurum Lane wanted a film that felt like its customers, multi-generational families who come back for every wedding.\n\nThe film had to work for Diwali, Eid and wedding season with small changes, and run as well on Instagram Reels as on in-store screens.",
    approach: [
      { title: "A story of hands", body: "Three generations and one bangle passed on, told almost entirely through close-ups of hands, fabric and light." },
      { title: "One shoot, many seasons", body: "Scenes planned so the same footage cuts into Diwali, Eid and wedding-season versions with new titles and music." },
      { title: "Macro that respects gold", body: "Probe-lens macro and controlled reflections so every piece reads true to colour on a phone screen." },
      { title: "Edits for every screen", body: "A 60-second hero, 15- and 6-second cutdowns, vertical reels and silent in-store loops with Arabic and English supers." },
    ],
    outcome:
      "One two-day shoot gave Aurum Lane a year of festive content, and a film customers now mention at the counter.",
    stack: ["Sony FX6", "Laowa probe macro", "DaVinci Resolve"],
    accent: "#e8cf96",
  },

  /* ——— Coconut Grove Naturals — packaging ——— */
  {
    slug: "coconut-grove-naturals-packaging",
    title: "Coconut Grove Naturals",
    client: "Coconut Grove Naturals",
    tagline: "Cold-pressed coconut oil, packed to hold its own on a Gulf shelf.",
    category: "packaging-print",
    categories: ["packaging-print", "branding"],
    deliverables: ["Packaging system for 9 SKUs", "Logo refresh", "Bottle, pouch & carton design", "Arabic–English back labels", "Shelf strips & trade collateral"],
    services: ["packaging-design", "branding"],
    industry: "fmcg-food-brands",
    market: "kerala",
    location: "Palakkad, Kerala",
    year: 2024,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "packaging",
      brand: "Coconut Grove",
      palette: ["#2e2419", "#9ad97b", "#fbf6ec"],
      headline: "Virgin Coconut Oil",
      mark: "CG",
    },
    gallery: [
      { type: "mock", variant: "brand", brand: "Coconut Grove", palette: ["#2e2419", "#9ad97b", "#fbf6ec"], headline: "Pressed the same day", mark: "CG" },
      { type: "mock", variant: "packaging", brand: "Coconut Grove", palette: ["#33281c", "#f2c14e", "#fbf6ec"], headline: "Coconut Chips", mark: "CG" },
    ],
    summary:
      "Coconut Grove presses virgin coconut oil and makes coconut snacks with a farmer cooperative near Palakkad, and exports to supermarkets in the UAE, Oman and Qatar. We redesigned its packaging so a small Kerala producer can stand beside multinational brands on a Gulf shelf.",
    challenge:
      "The product was premium, cold-pressed within hours of harvest, but the packaging looked like a local market pouch: busy, generic green and hard to read from two metres away. Gulf buyers liked the oil and kept asking for a more premium pack.\n\nEvery label also needed Arabic and English back panels for GCC import rules, across bottles, pouches and cartons printed by three different vendors.",
    approach: [
      { title: "Own a colour", body: "Warm coir brown with a fresh leaf green, so the range reads as one block across oils, milk powder and snacks." },
      { title: "Freshness you can see", body: "A front-of-pack story built on 'pressed the same day', with a harvest-date strip on every SKU." },
      { title: "Bilingual by design", body: "Back panels designed in Arabic and English from the start, with a dieline library matched to each printer's specs." },
      { title: "Shelf-tested", body: "Printed mock-ups photographed on real supermarket shelves before sign-off, next to the brands they compete with." },
    ],
    outcome:
      "Coconut Grove's range now reads as one premium brand on the shelf, in Kerala and across the Gulf.",
    accent: "#9ad97b",
  },

  /* ——— Dough Republic — packaging ——— */
  {
    slug: "dough-republic-packaging",
    title: "Dough Republic",
    client: "Dough Republic",
    tagline: "Bakery boxes people keep after the cake is gone.",
    category: "packaging-print",
    categories: ["packaging-print", "branding"],
    deliverables: ["Cake & pastry box system", "Bread bags & seal stickers", "Takeaway cups & sleeves", "Menu boards", "Logo refresh"],
    services: ["packaging-design", "branding"],
    industry: "restaurants-cafes",
    market: "kerala",
    location: "Calicut, Kerala",
    year: 2026,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "packaging",
      brand: "Dough Republic",
      palette: ["#0f2433", "#ff7b54", "#fff3e3"],
      headline: "Sourdough Loaf",
      mark: "DR",
    },
    gallery: [
      { type: "mock", variant: "brand", brand: "Dough Republic", palette: ["#0f2433", "#ff7b54", "#fff3e3"], headline: "Flour, water, time", mark: "DR" },
      { type: "mock", variant: "social", brand: "Dough Republic", palette: ["#122a3b", "#ff7b54", "#fff3e3"], headline: "Fresh loaves daily", mark: "DR" },
    ],
    summary:
      "Dough Republic is a Calicut bakery known for sourdough, celebration cakes and a queue on Sunday mornings. We designed a packaging system that makes every box, bread bag and cup part of the brand, and cheap enough to print by the thousand.",
    challenge:
      "Dough Republic's cakes were made for Instagram; its boxes were not. Plain white cartons with a sticker, in eight sizes from different suppliers, carried its cakes to parties across the city with nothing to say where they came from.\n\nPackaging is a real cost for a single bakery, so the system had to work in one or two print colours on kraft and white board, with as few custom dies as possible.",
    approach: [
      { title: "One pattern, many sizes", body: "A hand-drawn wheat-and-crust pattern that scales from a cupcake box to a three-tier cake carton." },
      { title: "Two colours, big impact", body: "Navy and tomato on kraft, printed in one or two colours to keep unit costs close to plain boxes." },
      { title: "Fewer dielines", body: "Eight box sizes rationalised to five standard dielines that fit the whole menu and stack in delivery bags." },
      { title: "Made to be kept", body: "Seal stickers for 'best before tomorrow' and cake-box lids designed to be photographed at the party." },
    ],
    outcome:
      "Dough Republic's boxes now travel across Calicut as its best advertising, at almost the price of plain ones.",
    accent: "#ff7b54",
  },

  /* ——— Rentwise — app ——— */
  {
    slug: "rentwise-app",
    title: "Rentwise",
    client: "Rentwise",
    tagline: "Renting in the UAE, without the cheque book.",
    category: "apps",
    categories: ["apps", "ui-ux"],
    deliverables: ["Product strategy", "iOS & Android app", "Tenant onboarding & KYC", "Monthly rent payments", "Maintenance requests", "Landlord dashboard"],
    services: ["app-development", "ui-ux-design"],
    industry: "real-estate",
    market: "uae",
    location: "Dubai, UAE",
    year: 2026,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "phones",
      brand: "Rentwise",
      palette: ["#0b1026", "#5b8cff", "#f3f5ff"],
      headline: "Rent that fits payday",
      mark: "R",
    },
    gallery: [
      { type: "mock", variant: "phone", brand: "Rentwise", palette: ["#0b1026", "#5b8cff", "#f3f5ff"], headline: "Your home, sorted", mark: "R" },
      { type: "mock", variant: "dashboard", brand: "Rentwise", palette: ["#0a0f22", "#5b8cff", "#f3f5ff"], headline: "Properties", mark: "R" },
    ],
    summary:
      "Rentwise is a UAE rental start-up that lets tenants pay rent monthly instead of in one to four post-dated cheques. We designed and built its tenant app and landlord dashboard, from ID-verified onboarding to maintenance requests.",
    challenge:
      "Many UAE leases are still paid in one to four post-dated cheques, which locks up months of salary for tenants and creates admin for landlords. Rentwise's model solved the money problem, but it lived or died on trust: tenants had to hand ID and bank details to an app they'd never heard of.\n\nThe founders needed an MVP in market within one leasing season, working in English and Arabic, and simple enough for a building manager to run from a phone.",
    approach: [
      { title: "Trust in the first minute", body: "Onboarding that explains exactly what is checked and why, with Emirates ID scanning and fees in plain language." },
      { title: "Rent as a subscription", body: "A home screen built around the next payment, the lease timeline and one-tap maintenance requests with photos." },
      { title: "Landlords on one screen", body: "A web dashboard for owners and managers covering occupancy, collections, renewals and open tickets." },
      { title: "Ship in slices", body: "One Flutter codebase for both platforms, released in two-week slices with a usability test at every step." },
    ],
    outcome:
      "Rentwise launched on both app stores within a single leasing season, turning a cheque-book ritual into a monthly tap.",
    stack: ["Flutter", "Node.js", "PostgreSQL", "Stripe", "Firebase"],
    featured: true,
    accent: "#5b8cff",
  },

  /* ——— Tripnest — UI/UX ——— */
  {
    slug: "tripnest-booking-ux",
    title: "Tripnest",
    client: "Tripnest",
    tagline: "Holiday booking, redesigned for families who plan on their phones.",
    category: "ui-ux",
    categories: ["ui-ux", "websites"],
    deliverables: ["UX research & funnel audit", "Booking flow redesign", "Design system", "Responsive web UI", "Usability testing", "Developer handoff"],
    services: ["ui-ux-design", "web-development"],
    industry: "hotels-tourism",
    market: "uae",
    location: "Abu Dhabi, UAE",
    year: 2025,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "phone",
      brand: "Tripnest",
      palette: ["#06222b", "#2fc6e0", "#effbfd"],
      headline: "Where to next?",
      mark: "T",
    },
    gallery: [
      { type: "mock", variant: "browser", brand: "Tripnest", palette: ["#06222b", "#2fc6e0", "#effbfd"], headline: "Stays for the whole family", mark: "T" },
      { type: "mock", variant: "phones", brand: "Tripnest", palette: ["#082830", "#2fc6e0", "#effbfd"], headline: "Three taps to booked", mark: "T" },
    ],
    summary:
      "Tripnest is a UAE travel platform selling hotel stays and holiday packages to resident families, mostly on their phones. We redesigned its search and booking flow, from research to design system, and cut the steps between 'where to?' and 'booked'.",
    challenge:
      "Tripnest's traffic was healthy but bookings stalled at checkout. Families re-entered children's ages twice, prices jumped between the listing and payment once fees appeared, and the mobile flow was a squeezed desktop page.\n\nThe in-house engineering team also needed a design system it could build from, not a folder of polished screens.",
    approach: [
      { title: "Watch real bookings", body: "Session recordings, a funnel audit and twelve moderated tests with families in Abu Dhabi and Dubai." },
      { title: "Price once, honestly", body: "All-in pricing with tourism fees and VAT from the first result, and a clear breakdown one tap away." },
      { title: "Three steps, not seven", body: "Guests, room and payment, with saved traveller profiles, Apple Pay and a sticky summary on mobile." },
      { title: "A system, not screens", body: "A Figma component library with tokens, states and right-to-left variants, handed off with annotated flows." },
    ],
    outcome:
      "Booking on Tripnest now takes three steps on a phone, with one price that never changes at checkout.",
    stack: ["Figma", "Maze", "Hotjar", "React"],
    accent: "#2fc6e0",
  },

  /* ——— Cartwise — app ——— */
  {
    slug: "cartwise-grocery-app",
    title: "Cartwise",
    client: "Cartwise",
    tagline: "Weekly groceries in Bahrain, reordered in two taps.",
    category: "apps",
    categories: ["apps", "ui-ux", "ecommerce"],
    deliverables: ["Customer app (iOS & Android)", "Picker & driver app", "Delivery-slot engine", "Smart reorder lists", "Store admin panel"],
    services: ["app-development", "ui-ux-design", "ecommerce-development"],
    industry: "retail-ecommerce",
    market: "bahrain",
    location: "Manama, Bahrain",
    year: 2025,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "phones",
      brand: "Cartwise",
      palette: ["#101418", "#b8f04a", "#f4f8ee"],
      headline: "Your basket, again",
      mark: "C",
    },
    gallery: [
      { type: "mock", variant: "phone", brand: "Cartwise", palette: ["#101418", "#b8f04a", "#f4f8ee"], headline: "Out for delivery", mark: "C" },
      { type: "mock", variant: "browser", brand: "Cartwise", palette: ["#131a1f", "#b8f04a", "#f4f8ee"], headline: "Groceries, sorted by Sunday", mark: "C" },
    ],
    summary:
      "Cartwise runs five neighbourhood supermarkets across Manama and Muharraq. We built its customer app, a picker-and-driver app and the admin behind them, so a week's shopping becomes a two-tap reorder.",
    challenge:
      "Cartwise took phone and WhatsApp orders that staff typed into the till, and delivery slots were promised from memory. Substitutions caused arguments, drivers called customers for directions, and loyal families listed the same forty items every week.\n\nThe app had to handle Arabic and English, cash or card on delivery, and a catalogue of around 8,000 items synced with in-store stock.",
    approach: [
      { title: "Built around the list", body: "Smart reorder lists learn each household's weekly basket, so a repeat order takes two taps." },
      { title: "Honest delivery slots", body: "A slot engine that checks picker capacity and driver routes before it offers a time." },
      { title: "Substitutions, agreed", body: "Pickers propose swaps in the app and customers approve in real time, so nothing is a surprise at the door." },
      { title: "One admin, five stores", body: "Stock sync with the POS, slot capacity, promotions and driver tracking from one panel." },
    ],
    outcome:
      "Cartwise families now reorder a week's shopping in two taps, and every substitution is agreed before it reaches the door.",
    stack: ["Flutter", "Laravel", "MySQL", "Google Maps Platform", "Firebase"],
    accent: "#b8f04a",
  },

  /* ——— Glow Theory Salon — social ——— */
  {
    slug: "glow-theory-salon-social",
    title: "Glow Theory Salon",
    client: "Glow Theory Salon",
    tagline: "A Doha salon whose Instagram fills the chairs.",
    category: "social",
    categories: ["social", "performance"],
    deliverables: ["Social strategy", "Faces-optional content system", "Reels & stylist features", "Booking-link setup", "Seasonal Instagram ads"],
    services: ["social-media-marketing", "performance-marketing"],
    industry: "beauty-wellness",
    market: "qatar",
    location: "Doha, Qatar",
    year: 2025,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "social",
      brand: "Glow Theory",
      palette: ["#221512", "#ff9e6d", "#fff1e8"],
      headline: "Your glow, by appointment",
      mark: "GT",
    },
    gallery: [
      { type: "mock", variant: "video", brand: "Glow Theory", palette: ["#221512", "#ff9e6d", "#fff1e8"], headline: "Behind the chair", mark: "GT" },
      { type: "mock", variant: "phone", brand: "Glow Theory", palette: ["#261915", "#ffb68c", "#fff1e8"], headline: "Book your stylist", mark: "GT" },
    ],
    summary:
      "Glow Theory is a women-only hair, skin and nails salon in Doha's West Bay. We made its Instagram the front desk, with stylist-led content, clear pricing and a booking link behind every post, and backed it with targeted ads before Eid and wedding season.",
    challenge:
      "Doha's salon scene is crowded and intensely visual, but many clients prefer not to appear on camera, which makes before-and-after content hard. Glow Theory's feed was a mix of reposted trends and product shots that never showed what its stylists could do.\n\nBookings came through DMs and phone calls, so busy weeks meant missed messages and quiet weeks meant empty chairs.",
    approach: [
      { title: "Content without faces", body: "A shooting style built on hair, hands and detail, so results shine without asking clients to show their faces." },
      { title: "Stylists as the brand", body: "Short features on each stylist's speciality, so clients book a person, not just a slot." },
      { title: "Book from every post", body: "A booking link in bio, Story stickers and a pinned price guide, so DMs became confirmations instead of questions." },
      { title: "Ads for the peaks", body: "Instagram campaigns ahead of Eid, National Day and wedding season, targeted by neighbourhood." },
    ],
    outcome:
      "Glow Theory's calendar now fills ahead of every Eid, booked from the post rather than the DMs.",
    accent: "#ff9e6d",
  },

  /* ——— Harvest Bowl Foods — video ——— */
  {
    slug: "harvest-bowl-foods-film",
    title: "Harvest Bowl Foods",
    client: "Harvest Bowl Foods",
    tagline: "Breakfast films made for a Saudi family table.",
    category: "video",
    categories: ["video", "performance"],
    deliverables: ["Campaign concept", "Product & lifestyle shoot", "30-second hero film", "Recipe reels", "Paid-social cutdowns", "Arabic voice-over & supers"],
    services: ["video-production", "performance-marketing"],
    industry: "fmcg-food-brands",
    market: "ksa",
    location: "Jeddah, Saudi Arabia",
    year: 2026,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "video",
      brand: "Harvest Bowl",
      palette: ["#16130d", "#f4a340", "#fdf6ea"],
      headline: "Mornings, made together",
      mark: "HB",
    },
    gallery: [
      { type: "mock", variant: "video", brand: "Harvest Bowl", palette: ["#1a150c", "#f4a340", "#fdf6ea"], headline: "Suhoor, made simple", mark: "HB" },
      { type: "mock", variant: "social", brand: "Harvest Bowl", palette: ["#1b170f", "#f7b95e", "#fdf6ea"], headline: "Oats, three ways", mark: "HB" },
    ],
    summary:
      "Harvest Bowl makes oats, granola and date-sweetened cereals in Jeddah for supermarkets across Saudi Arabia. We produced a campaign film and a library of recipe reels, cut specifically for paid social during Ramadan and back-to-school.",
    challenge:
      "Breakfast cereal in Saudi Arabia is dominated by global brands running global ads. Harvest Bowl had a local story (Saudi dates, a Jeddah plant, recipes for suhoor), but its content was product-on-white photography that vanished in the feed.\n\nThe brand needed footage that could work as one hero film and as dozens of short, testable ads.",
    approach: [
      { title: "Local, not generic", body: "A family-kitchen story set around suhoor and school mornings, cast and styled for a Saudi home." },
      { title: "Shoot for the edit", body: "A two-day shoot planned in modular scenes, so hooks, recipes and endings can be recombined." },
      { title: "Recipes that stop the scroll", body: "Top-down recipe reels (date-oat bowls, overnight oats, granola bars), each under 20 seconds." },
      { title: "Test, then scale", body: "Cutdowns tested on Meta and Snapchat with different hooks, with spend moving to the winners every week." },
    ],
    outcome:
      "Harvest Bowl now has a hero film and a tested library of recipe ads, built for Ramadan and ready for every season after.",
    stack: ["Sony FX3", "DaVinci Resolve", "Meta Ads", "Snapchat Ads"],
    accent: "#f4a340",
  },
];
