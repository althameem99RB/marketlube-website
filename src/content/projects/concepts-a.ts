/**
 * PLACEHOLDER concept projects — fictional brands with code-rendered
 * mockup art. They fill the portfolio until real work is swapped in.
 * `real: false` → pages are noindex and excluded from the sitemap.
 * Names must not match real companies.
 *
 * Batch A = seo-architecture.md §4.5 rows 1–3, 6–11 and 14–20 (the
 * metric-led case studies first, then visual-first showcases). Metrics
 * here are illustrative only — the project page labels them as such.
 * Case studies carry exactly 3 (the results grid is 3-up); showcases
 * carry none, so their outcome renders as the big closing statement.
 * Row 6 ("MedCare Clinics") ships as Medcove Clinics: "Medcare" is an
 * established GCC healthcare brand, so the fictional name moved away.
 */
import type { Project } from "@/content/types";

export const conceptProjectsA: Project[] = [
  /* ———————————————————————— Case studies ———————————————————————— */

  /* ——— Harbourline Realty — lead CRM (Kochi) ——— */
  {
    slug: "harbourline-realty-crm",
    title: "Harbourline Realty",
    client: "Harbourline Realty",
    tagline: "A lead CRM that follows every enquiry to the site visit.",
    category: "crm-software",
    categories: ["crm-software", "ui-ux"],
    deliverables: ["Lead CRM", "WhatsApp inbox", "Site-visit scheduler", "Sales dashboard", "Offline-conversion sync"],
    services: ["crm-development", "ui-ux-design"],
    industry: "real-estate",
    market: "kerala",
    location: "Kochi, Kerala",
    year: 2025,
    template: "case-study",
    real: false,
    cover: {
      type: "mock",
      variant: "dashboard",
      brand: "Harbourline",
      palette: ["#0b1024", "#3a63ff", "#f5f7ff"],
      headline: "Pipeline",
      mark: "H",
    },
    gallery: [
      { type: "mock", variant: "phone", brand: "Harbourline", palette: ["#0b1024", "#4cc9ff", "#f5f7ff"], headline: "Today's visits", mark: "H" },
      { type: "mock", variant: "browser", brand: "Harbourline", palette: ["#08132b", "#3a63ff", "#f5f7ff"], headline: "Homes by the harbour", mark: "H" },
      { type: "mock", variant: "ads", brand: "Harbourline", palette: ["#0b1024", "#3a63ff", "#f5f7ff"], headline: "3BHK by the backwaters", mark: "H" },
    ],
    summary:
      "Harbourline's sales team ran on personal WhatsApp and a shared spreadsheet. We built a lightweight CRM that captures every enquiry, assigns it in seconds and tracks it to the site visit.",
    challenge:
      "Enquiries arrived from property portals, Meta lead forms and WhatsApp, and lived in eight different phones. Nobody knew response times, leads left with the salesperson who left, and management couldn't see which campaign produced bookings.\n\nThe team had tried an off-the-shelf CRM once. It asked for twenty fields per lead, nobody filled them in, and within a month everyone was back on WhatsApp.",
    approach: [
      { title: "Map the funnel", body: "Shadowed the sales team for a week to map every hand-off from first enquiry to token payment, then cut every field nobody would fill in." },
      { title: "One inbox", body: "Portal, form and WhatsApp leads land in one queue with auto-assignment by project, and replies go out from a shared business number." },
      { title: "Visit scheduler", body: "Reps book site visits from their phones; buyers get WhatsApp reminders with a map pin the evening before." },
      { title: "Close the loop", body: "Booked and completed visits flow back to Meta and Google as offline conversions, so bidding learns what a real buyer looks like." },
    ],
    outcome:
      "Every enquiry now has an owner, a timestamp and a source. Campaigns optimise toward site visits instead of raw leads.",
    metrics: [
      { value: "4", label: "median minutes to first response" },
      { value: "2.3x", label: "more site visits booked" },
      { value: "100%", label: "leads with a tracked source" },
    ],
    stack: ["Next.js", "PostgreSQL", "WhatsApp Business API", "Meta CAPI"],
    accent: "#3a63ff",
  },

  /* ——— Nexbuild Properties — off-plan lead generation (Dubai) ——— */
  {
    slug: "nexbuild-properties-lead-generation",
    title: "Nexbuild Properties",
    client: "Nexbuild Properties",
    tagline: "Off-plan launches that fill the sales gallery, not just the lead sheet.",
    category: "performance",
    categories: ["performance", "crm-software"],
    deliverables: ["Launch campaigns (Meta, Google, YouTube)", "Multilingual landing pages", "Lead-scoring CRM", "WhatsApp nurture flows", "Broker hand-off dashboard"],
    services: ["performance-marketing", "crm-development"],
    industry: "real-estate",
    market: "uae",
    location: "Dubai, UAE",
    year: 2025,
    template: "case-study",
    real: false,
    cover: {
      type: "mock",
      variant: "ads",
      brand: "Nexbuild",
      palette: ["#0d0f16", "#e7c08a", "#fbf6ee"],
      headline: "Creekside homes, 60/40 plan",
      mark: "N",
    },
    gallery: [
      { type: "mock", variant: "browser", brand: "Nexbuild", palette: ["#0d0f16", "#e7c08a", "#fbf6ee"], headline: "Live by the creek. Pay as it rises.", mark: "N" },
      { type: "mock", variant: "dashboard", brand: "Nexbuild", palette: ["#0b0d14", "#e7c08a", "#fbf6ee"], headline: "Lead scoring", mark: "N" },
      { type: "mock", variant: "video", brand: "Nexbuild", palette: ["#0d0f16", "#f0c98f", "#fbf6ee"], headline: "Inside the show apartment", mark: "N" },
    ],
    summary:
      "Nexbuild sells off-plan apartments in Dubai to investors in more than twenty countries. We rebuilt its launch engine, from campaigns and landing pages to a lead-scoring CRM, so the sales team spends its day on buyers, not form-fillers.",
    challenge:
      "Each launch drew thousands of form fills, and most went nowhere: budgets that didn't match the tower, time zones nobody could call, and people who thought they were entering a giveaway. Agents cherry-picked the leads they liked, the rest went cold, and cost per lead looked healthy while cost per sale kept climbing.\n\nOff-plan buyers also take months to decide. With no way to stay in touch between launches, Nexbuild paid to find the same investors again at every new tower.",
    approach: [
      { title: "Budget before lead", body: "Lead forms ask for budget, timeline and buyer type up front, in English, Arabic and Russian. Fewer leads, far more buyers." },
      { title: "Score and route", body: "The CRM scores every enquiry on fit and intent and routes it to the right language desk within minutes, whatever the buyer's time zone." },
      { title: "Nurture on WhatsApp", body: "Floor plans, payment-plan breakdowns and construction updates go out on WhatsApp, so cold leads are warm again by the next launch." },
      { title: "Optimise for viewings", body: "Sales-gallery visits and reservations flow back to Meta and Google as offline conversions, so bidding chases buyers, not clicks." },
    ],
    outcome:
      "Across two launches, raw lead volume fell while qualified leads and reservations rose, and the sales team trusted the pipeline enough to stop keeping their own spreadsheets.",
    metrics: [
      { value: "1,400", label: "qualified leads in six months" },
      { value: "−38%", label: "cost per qualified lead" },
      { value: "22", label: "units reserved from digital leads" },
    ],
    stack: ["Meta Ads", "Google Ads", "Next.js", "PostgreSQL", "WhatsApp Business API"],
    featured: true,
    accent: "#e7c08a",
  },

  /* ——— Aveora Skincare — D2C performance (India) ——— */
  {
    slug: "aveora-skincare-performance",
    title: "Aveora Skincare",
    client: "Aveora Skincare",
    tagline: "Scaling a barrier-care skincare brand profitably on Meta.",
    category: "performance",
    categories: ["performance", "social"],
    deliverables: ["Meta & Google campaigns", "UGC creative system", "Creator seeding", "Always-on content calendar", "Weekly profit reporting"],
    services: ["performance-marketing", "social-media-marketing"],
    industry: "retail-ecommerce",
    market: "india",
    location: "Mumbai, Maharashtra",
    year: 2024,
    template: "case-study",
    real: false,
    cover: {
      type: "mock",
      variant: "ads",
      brand: "Aveora",
      palette: ["#0c1713", "#8fdcb0", "#f1fbf5"],
      headline: "Gentle enough for every day",
      mark: "A",
    },
    gallery: [
      { type: "mock", variant: "social", brand: "Aveora", palette: ["#0c1713", "#8fdcb0", "#f1fbf5"], headline: "Skin that feels like skin", mark: "A" },
      { type: "mock", variant: "storefront", brand: "Aveora", palette: ["#0e1a15", "#9fe3bd", "#f1fbf5"], headline: "The barrier ritual", mark: "A" },
      { type: "mock", variant: "video", brand: "Aveora", palette: ["#0c1713", "#8fdcb0", "#f1fbf5"], headline: "A 30-second routine", mark: "A" },
    ],
    summary:
      "Aveora makes gentle, barrier-first skincare and sells it direct across India. We rebuilt its paid and social engine around one hero product and a steady flow of creator content, and scaled spend only as fast as profit allowed.",
    challenge:
      "Aveora's first year ran on discounts and founder instinct. Spend jumped in sale weeks and stopped when cash got tight, so Meta never had a stable signal to learn from, and every launch felt like starting over.\n\nThe creative was beautiful but interchangeable: polished product shots that looked like every other brand in the feed, with nothing that showed the product working on real skin.",
    approach: [
      { title: "One hero, one promise", body: "We led with the barrier serum, the product with the best reviews and repeat rate, and built every campaign around a single, provable promise." },
      { title: "Creator content at volume", body: "A monthly batch of UGC and dermatologist-led explainers, tested hook by hook, kept fresh ads in the account every week." },
      { title: "Budget by margin", body: "Spend scaled on contribution margin after shipping and returns, not platform ROAS, so growth never outran cash." },
      { title: "Social that sells", body: "Organic posts answered what buyers asked in DMs about texture, routines and sensitive skin, and the best performers became ads." },
    ],
    outcome:
      "Six months in, Aveora had a paid engine it could forecast: steady daily spend, a creative pipeline that never ran dry and a customer cost the founders could plan around.",
    metrics: [
      { value: "4.2x", label: "blended return on ad spend" },
      { value: "−34%", label: "customer acquisition cost" },
      { value: "₹68L", label: "attributed revenue in six months" },
    ],
    stack: ["Meta Ads", "Google Ads", "Shopify", "GA4"],
    accent: "#8fdcb0",
  },

  /* ——— FitFuel Nutrition — subscription e-commerce (India) ——— */
  {
    slug: "fitfuel-nutrition-ecommerce",
    title: "FitFuel Nutrition",
    client: "FitFuel Nutrition",
    tagline: "A protein store rebuilt around subscriptions, not discount codes.",
    category: "ecommerce",
    categories: ["ecommerce", "performance", "ui-ux"],
    deliverables: ["Shopify storefront", "Subscribe-and-save flows", "Stack-builder quiz", "Product page system", "Performance campaigns"],
    services: ["ecommerce-development", "ui-ux-design", "performance-marketing"],
    industry: "retail-ecommerce",
    market: "india",
    location: "Hyderabad, Telangana",
    year: 2025,
    template: "case-study",
    real: false,
    cover: {
      type: "mock",
      variant: "storefront",
      brand: "FitFuel",
      palette: ["#0a0c06", "#c6f03a", "#f8ffe6"],
      headline: "Clean protein. Real flavour.",
      mark: "FF",
    },
    gallery: [
      { type: "mock", variant: "phones", brand: "FitFuel", palette: ["#0a0c06", "#c6f03a", "#f8ffe6"], headline: "Build your stack", mark: "FF" },
      { type: "mock", variant: "ads", brand: "FitFuel", palette: ["#0b0e07", "#c6f03a", "#f8ffe6"], headline: "Whey, without the chalk", mark: "FF" },
      { type: "mock", variant: "phone", brand: "FitFuel", palette: ["#0a0c06", "#b8e632", "#f8ffe6"], headline: "Your refill ships Friday", mark: "FF" },
    ],
    summary:
      "FitFuel makes clean-label protein and pre-workout for Indian gym-goers. We rebuilt its store around subscriptions and a goal-based stack builder, then pointed ad spend at customers worth keeping.",
    challenge:
      "FitFuel's old store was a stock theme with a permanent discount banner. Mobile pages took six seconds to load on 4G, product pages buried the lab reports buyers kept asking for, and almost every order needed a coupon to happen.\n\nWorse, customers bought once and drifted to marketplaces, where FitFuel earned less and owned nothing: not the email, not the reorder, not the relationship.",
    approach: [
      { title: "Speed first", body: "A lean custom Shopify theme that loads product pages in under two seconds on a mid-range Android over 4G." },
      { title: "Proof on the page", body: "Lab reports, macros per scoop and flavour reviews sit above the fold, not in a PDF link at the bottom." },
      { title: "Subscribe and save", body: "Monthly refills with one-tap skip and swap, so subscribing feels like a convenience rather than a trap." },
      { title: "Stack builder", body: "A three-question quiz recommends a stack by goal, lifting basket size without a single discount code." },
    ],
    outcome:
      "The store now sells on proof and convenience instead of coupons, and a growing base of subscribers gives FitFuel revenue it can plan inventory around.",
    metrics: [
      { value: "3.4x", label: "revenue in six months" },
      { value: "2.9%", label: "conversion rate, up from 1.1%" },
      { value: "41%", label: "of orders from returning customers" },
    ],
    stack: ["Shopify", "Liquid", "Shopify Subscriptions", "Klaviyo", "Meta CAPI"],
    accent: "#b9e534",
  },

  /* ——— Medcove Clinics — bilingual booking website (Doha) ——— */
  {
    slug: "medcove-clinics-website",
    title: "Medcove Clinics",
    client: "Medcove Clinics",
    tagline: "A clinic website that turns searches in Doha into booked appointments.",
    category: "websites",
    categories: ["websites", "performance"],
    deliverables: ["Bilingual website (EN/AR)", "Online booking", "Branch location pages", "Local SEO & Google profiles", "Search campaigns"],
    services: ["web-development", "seo", "performance-marketing"],
    industry: "healthcare",
    market: "qatar",
    location: "Doha, Qatar",
    year: 2024,
    template: "case-study",
    real: false,
    cover: {
      type: "mock",
      variant: "browser",
      brand: "Medcove",
      palette: ["#051a26", "#38c3f2", "#eefaff"],
      headline: "Care that's close to home",
      mark: "M",
    },
    gallery: [
      { type: "mock", variant: "phone", brand: "Medcove", palette: ["#051a26", "#38c3f2", "#eefaff"], headline: "Book an appointment", mark: "M" },
      { type: "mock", variant: "ads", brand: "Medcove", palette: ["#061d2a", "#38c3f2", "#eefaff"], headline: "Same-week dermatology", mark: "M" },
      { type: "mock", variant: "dashboard", brand: "Medcove", palette: ["#051a26", "#4fd0f7", "#eefaff"], headline: "Bookings", mark: "M" },
    ],
    summary:
      "Medcove runs three family and specialist clinics across Doha. We replaced a brochure website with a fast, bilingual booking site and a local search programme, so patients find the nearest branch and book in under a minute.",
    challenge:
      "Patients searched for a dermatologist nearby and found competitors. Medcove's site was English-only, slow on mobile and ended every page with a phone number that went unanswered after 9 PM, which is exactly when many families plan appointments.\n\nAll three branches shared one generic Google profile, so map results sent people to the wrong location, and paid search spent heavily on terms that brought in job seekers rather than patients.",
    approach: [
      { title: "Bilingual by design", body: "English and Arabic built as equals. Right-to-left layouts are designed, not flipped, and doctor profiles appear in both languages." },
      { title: "Booking in three taps", body: "Branch, specialty, slot. The flow works on any phone and confirms by SMS and WhatsApp, day or night." },
      { title: "Local, branch by branch", body: "A Google Business Profile, location page and schema for each branch, with a review request after every visit." },
      { title: "Search that pays", body: "Campaigns rebuilt around high-intent specialties, with negative keywords that filter out job seekers and bargain hunters." },
    ],
    outcome:
      "Online booking became Medcove's biggest source of new patients, and the front desk now spends its evenings confirming appointments instead of missing calls.",
    metrics: [
      { value: "+220%", label: "online bookings" },
      { value: "14", label: "keywords ranking in the map pack" },
      { value: "QAR 38", label: "cost per booked appointment" },
    ],
    stack: ["Next.js", "Sanity CMS", "Twilio", "Google Business Profile", "GA4"],
    accent: "#38c3f2",
  },

  /* ——— EduRise Academy — admissions CRM (Bengaluru) ——— */
  {
    slug: "edurise-academy-crm",
    title: "EduRise Academy",
    client: "EduRise Academy",
    tagline: "An admissions CRM that turns course enquiries into enrolled students.",
    category: "crm-software",
    categories: ["crm-software", "performance"],
    deliverables: ["Admissions CRM", "Counsellor workspace", "Automated follow-ups", "Lead-source attribution", "Lead-gen campaigns"],
    services: ["crm-development", "performance-marketing"],
    industry: "education",
    market: "india",
    location: "Bengaluru, Karnataka",
    year: 2026,
    template: "case-study",
    real: false,
    cover: {
      type: "mock",
      variant: "dashboard",
      brand: "EduRise",
      palette: ["#0e1133", "#ffc83f", "#fffbea"],
      headline: "Admissions",
      mark: "E",
    },
    gallery: [
      { type: "mock", variant: "phone", brand: "EduRise", palette: ["#0e1133", "#ffc83f", "#fffbea"], headline: "Today's follow-ups", mark: "E" },
      { type: "mock", variant: "ads", brand: "EduRise", palette: ["#0c0f2c", "#ffc83f", "#fffbea"], headline: "New batch starts 6 July", mark: "E" },
      { type: "mock", variant: "browser", brand: "EduRise", palette: ["#0e1133", "#ffd25c", "#fffbea"], headline: "Careers that start on day one", mark: "E" },
    ],
    summary:
      "EduRise runs job-focused courses in data, design and digital marketing from Bengaluru. We built an admissions CRM that gives every counsellor a clear daily queue and tells marketing exactly which campaigns fill batches.",
    challenge:
      "EduRise generated thousands of enquiries a month from Meta, Google, course portals and walk-ins, but worked them from a shared spreadsheet. Hot leads waited a day for a call, cold ones were called five times, and counsellors argued over who owned whom.\n\nMarketing could report cost per lead but not cost per enrolment, so budget kept flowing to the cheapest leads rather than the ones who actually joined a batch.",
    approach: [
      { title: "A queue, not a sheet", body: "Every counsellor opens a prioritised queue: new leads first, then scheduled callbacks, then leads about to go cold." },
      { title: "Speed to lead", body: "Enquiries are assigned by course and language in seconds, with an instant WhatsApp reply carrying the brochure and batch dates." },
      { title: "Follow-ups on autopilot", body: "Missed calls, demo-class no-shows and fee reminders trigger timed sequences, so nothing depends on memory." },
      { title: "Pay for enrolments", body: "Enrolments sync back to Meta and Google, so campaigns optimise toward students who pay the first instalment." },
    ],
    outcome:
      "Counsellors now work fewer, better leads. Every Monday, marketing reports cost per enrolment, the number the founders actually cared about.",
    metrics: [
      { value: "9,000+", label: "enquiries managed in year one" },
      { value: "+31%", label: "enquiry-to-enrolment conversion" },
      { value: "−36%", label: "cost per enrolment" },
    ],
    stack: ["Laravel", "Vue.js", "MySQL", "WhatsApp Business API", "Cloud telephony"],
    accent: "#ffc83f",
  },

  /* ——— Zayn Motors — test-drive campaigns + video (Sharjah) ——— */
  {
    slug: "zayn-motors-performance",
    title: "Zayn Motors",
    client: "Zayn Motors",
    tagline: "Short car films and campaigns that book test drives, not just views.",
    category: "performance",
    categories: ["performance", "video"],
    deliverables: ["Meta & Google campaigns", "Vertical walkaround films", "Test-drive landing pages", "WhatsApp booking flow", "Weekly showroom report"],
    services: ["performance-marketing", "video-production"],
    industry: "automotive",
    market: "uae",
    location: "Sharjah, UAE",
    year: 2025,
    template: "case-study",
    real: false,
    cover: {
      type: "mock",
      variant: "ads",
      brand: "Zayn Motors",
      palette: ["#0c0c0f", "#ff3b30", "#fafafa"],
      headline: "Weekend test drives, booked",
      mark: "Z",
    },
    gallery: [
      { type: "mock", variant: "video", brand: "Zayn Motors", palette: ["#0c0c0f", "#ff3b30", "#fafafa"], headline: "The night drive", mark: "Z" },
      { type: "mock", variant: "phone", brand: "Zayn Motors", palette: ["#0e0e12", "#ff453a", "#fafafa"], headline: "Test drive booked", mark: "Z" },
      { type: "mock", variant: "browser", brand: "Zayn Motors", palette: ["#0c0c0f", "#ff3b30", "#fafafa"], headline: "Drive it before you decide", mark: "Z" },
    ],
    summary:
      "Zayn Motors sells new and certified pre-owned cars from two showrooms in Sharjah. We paired fast, vertical walkaround films with test-drive campaigns, so a buyer can go from a reel to a booked slot in under a minute.",
    challenge:
      "Zayn's ads used the same glossy manufacturer stills every dealer in the emirate was running. Clicks were cheap, but buyers called to ask for a 'best price' and never visited. The sales floor couldn't tell a serious buyer from a browser.\n\nWeekends were packed and weekdays were empty, and there was no way to move demand across the week without discounting.",
    approach: [
      { title: "Film the real stock", body: "Thirty-second vertical walkarounds of cars actually on the floor, shot in fortnightly batches with features, boot space and price on screen." },
      { title: "Book, don't call", body: "Every ad lands on a two-step booking page: pick the car, pick a slot. Confirmation and directions arrive on WhatsApp." },
      { title: "Fill the weekdays", body: "Weekday slots carry a complimentary detailing voucher, and campaigns lean on the weekday calendar first." },
      { title: "Optimise to arrivals", body: "Showroom check-ins feed back to Meta as conversions, so the algorithm learns who actually turns up." },
    ],
    outcome:
      "Test drives now arrive booked, spread across the week and pre-qualified by the car the buyer chose, so the sales team spends its time driving, not dialling.",
    metrics: [
      { value: "+160%", label: "test-drive bookings" },
      { value: "4.8x", label: "return on Meta ad spend" },
      { value: "AED 45", label: "cost per booked test drive" },
    ],
    stack: ["Meta Ads", "Google Ads", "Next.js", "WhatsApp Business API"],
    accent: "#ff3b30",
  },

  /* ———————————————————————— Showcases ———————————————————————— */

  /* ——— Palmgrove Resorts — direct-booking website (Wayanad) ——— */
  {
    slug: "palmgrove-resorts-website",
    title: "Palmgrove Resorts",
    client: "Palmgrove Resorts",
    tagline: "A direct-booking website that sells the mist before the villa.",
    category: "websites",
    categories: ["websites", "ui-ux"],
    deliverables: ["Website design & build", "Direct booking engine", "Villa & experience pages", "Seasonal packages", "SEO foundations"],
    services: ["web-development", "ui-ux-design", "seo"],
    industry: "hotels-tourism",
    market: "kerala",
    location: "Wayanad, Kerala",
    year: 2026,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "browser",
      brand: "Palmgrove",
      palette: ["#0a1a13", "#f0b35a", "#fbf6ea"],
      headline: "Wake up above the clouds",
      mark: "P",
    },
    gallery: [
      { type: "mock", variant: "phone", brand: "Palmgrove", palette: ["#0a1a13", "#f0b35a", "#fbf6ea"], headline: "Book your villa", mark: "P" },
      { type: "mock", variant: "phones", brand: "Palmgrove", palette: ["#0b1c15", "#f4bd6a", "#fbf6ea"], headline: "Plan your stay", mark: "P" },
    ],
    summary:
      "Palmgrove is a boutique plantation resort of eighteen pool villas in the Wayanad hills. We designed and built a direct-booking website that sells the experience first and lets guests book without an OTA in the way.",
    challenge:
      "Palmgrove paid a heavy commission on nearly every booking because its own site was a slow gallery with an enquiry form. Guests who did find it went to an OTA to check availability and ended up booking there.\n\nThe resort's real draw, from the morning mist and coffee-estate walks to the treehouse dinners, was invisible behind a room list and a handful of dated photos.",
    approach: [
      { title: "Experience first", body: "Pages follow the order guests actually decide in: mornings, trails and food first, then the villas." },
      { title: "Book without leaving", body: "Live availability and a three-step checkout on every villa page, with direct rates that match or beat the OTAs." },
      { title: "Seasons, not specials", body: "Monsoon, harvest and holiday packages the resort team can publish in minutes, without a developer." },
    ],
    outcome:
      "Guests can now see, choose and book a villa on Palmgrove's own site in minutes, and the resort keeps the relationship, the data and the margin.",
    stack: ["Next.js", "Sanity CMS", "Booking engine API", "Razorpay", "Vercel"],
    accent: "#f0b35a",
  },

  /* ——— Coastline Interiors — identity + portfolio site (Kochi) ——— */
  {
    slug: "coastline-interiors-website",
    title: "Coastline Interiors",
    client: "Coastline Interiors",
    tagline: "An identity and portfolio site for a coastal-modern interiors studio.",
    category: "websites",
    categories: ["websites", "branding"],
    deliverables: ["Identity refresh", "Portfolio website", "Project case pages", "Consultation booking", "Local SEO"],
    services: ["web-development", "branding", "seo"],
    industry: "construction-interiors",
    market: "kerala",
    location: "Kochi, Kerala",
    year: 2024,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "browser",
      brand: "Coastline",
      palette: ["#14100d", "#e27b52", "#fbf2ea"],
      headline: "Homes shaped by the coast",
      mark: "C",
    },
    gallery: [
      { type: "mock", variant: "brand", brand: "Coastline", palette: ["#14100d", "#e27b52", "#fbf2ea"], headline: "Calm, coastal, considered", mark: "C" },
      { type: "mock", variant: "phone", brand: "Coastline", palette: ["#16120e", "#e8875f", "#fbf2ea"], headline: "Our projects", mark: "C" },
    ],
    summary:
      "Coastline Interiors designs homes and villas across Kochi in a calm, coastal-modern style. We refreshed its identity and built a portfolio website that lets finished projects do the selling.",
    challenge:
      "Coastline's work was beautiful and its online presence wasn't: an old logo, a template website and a social album of site photos. High-budget clients arrived through referrals, then hesitated when the website looked nothing like the homes they'd heard about.\n\nMost web enquiries asked for a modular-kitchen price, not the full-home projects the studio wanted to take on.",
    approach: [
      { title: "An identity with tide lines", body: "A refined wordmark, a wave-line monogram and a palette drawn from laterite, lime plaster and backwater blue." },
      { title: "Projects as stories", body: "Each project page walks through the brief, the plan and the finished rooms, with before-and-after sliders and material notes." },
      { title: "Filter the brief", body: "The consultation form asks for scope, budget band and timeline, steering enquiries toward full-home projects." },
    ],
    outcome: "The website finally looks like the work, and the enquiries it brings are for whole homes, not kitchen quotes.",
    stack: ["Next.js", "Sanity CMS", "Cloudinary", "Vercel"],
    accent: "#e27b52",
  },

  /* ——— Brightbite Dental — website + social (Dubai) ——— */
  {
    slug: "brightbite-dental-website",
    title: "Brightbite Dental",
    client: "Brightbite Dental",
    tagline: "A warm, bilingual dental website and a feed that makes check-ups feel easy.",
    category: "websites",
    categories: ["websites", "social"],
    deliverables: ["Website design & build", "Online booking", "Treatment & pricing pages", "Social content system", "Local SEO"],
    services: ["web-development", "social-media-marketing", "seo"],
    industry: "healthcare",
    market: "uae",
    location: "Dubai, UAE",
    year: 2025,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "browser",
      brand: "Brightbite",
      palette: ["#032a2d", "#2ee6c9", "#f0fffc"],
      headline: "Smile. We've got this.",
      mark: "B",
    },
    gallery: [
      { type: "mock", variant: "social", brand: "Brightbite", palette: ["#032a2d", "#2ee6c9", "#f0fffc"], headline: "Floss facts, every Friday", mark: "B" },
      { type: "mock", variant: "phone", brand: "Brightbite", palette: ["#04302f", "#4ef0d4", "#f0fffc"], headline: "Book a check-up", mark: "B" },
    ],
    summary:
      "Brightbite is a family dental clinic in Dubai. We built a warm, fast website with online booking, and a social content system that answers the questions nervous patients are too shy to ask.",
    challenge:
      "Brightbite competes with dozens of clinics within a few kilometres, most with near-identical websites full of stock smiles. Its own site hid the three things new patients check first: insurance details, starting prices and dentist profiles.\n\nOn social, the clinic posted offers and public-holiday greetings, and most of the engagement came from other clinics.",
    approach: [
      { title: "Answer first", body: "Insurance accepted, starting prices and what-to-expect pages up front, in plain English and Arabic." },
      { title: "Meet the dentists", body: "Team portraits and short intros on every treatment page, because patients book people, not clinics." },
      { title: "Social that reassures", body: "A weekly rhythm of myth-busters, treatment explainers and first-visit stories for kids, all made to be saved and shared." },
    ],
    outcome:
      "Brightbite now looks like the calm, friendly clinic it is, and new patients arrive already knowing the dentist, the treatment and the price range.",
    stack: ["Next.js", "Sanity CMS", "Booking API", "GA4"],
    accent: "#2ee6c9",
  },

  /* ——— CareNest Clinics — patient booking app (Malappuram) ——— */
  {
    slug: "carenest-clinics-booking-app",
    title: "CareNest Clinics",
    client: "CareNest Clinics",
    tagline: "A booking app with a live token tracker, so patients wait at home, not in the corridor.",
    category: "apps",
    categories: ["apps", "crm-software", "ui-ux"],
    deliverables: ["Patient app (iOS & Android)", "Live token tracker", "Front-desk console", "Doctor schedule manager", "Malayalam & English UI"],
    services: ["app-development", "ui-ux-design", "crm-development"],
    industry: "healthcare",
    market: "kerala",
    location: "Malappuram, Kerala",
    year: 2026,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "phones",
      brand: "CareNest",
      palette: ["#0b1a2b", "#34d399", "#effff7"],
      headline: "Wait at home, not in line",
      mark: "CN",
    },
    gallery: [
      { type: "mock", variant: "phone", brand: "CareNest", palette: ["#0b1a2b", "#34d399", "#effff7"], headline: "3 tokens to go", mark: "CN" },
      { type: "mock", variant: "dashboard", brand: "CareNest", palette: ["#0a1726", "#34d399", "#effff7"], headline: "Today's queue", mark: "CN" },
      { type: "mock", variant: "brand", brand: "CareNest", palette: ["#0b1a2b", "#4ade9e", "#effff7"], headline: "Care, closer to home", mark: "CN" },
    ],
    summary:
      "CareNest runs four multi-specialty clinics across Malappuram district. We designed and built a patient app and front-desk system around tokens, the way Kerala clinics already work, and made the queue visible from home.",
    challenge:
      "Like most clinics in Kerala, CareNest ran on paper tokens. Patients, including the elderly and parents with small children, arrived at 7 AM to collect a number, then waited for hours in crowded corridors with no idea when they'd be called.\n\nMany families book for parents while working in the Gulf, and could only do it by phone, during clinic hours, on Indian time.",
    approach: [
      { title: "Keep the token", body: "Instead of forcing appointments on patients used to tokens, the app issues a digital token and shows the live queue." },
      { title: "Leave when it's time", body: "A WhatsApp and push alert goes out when a patient is a few tokens away, with travel time factored in." },
      { title: "Book from anywhere", body: "Family accounts let a son in Doha book for his father in Tirur, pay online and receive the visit summary." },
      { title: "One console at the desk", body: "Walk-ins and app bookings merge into one queue the front desk runs from a single screen." },
    ],
    outcome:
      "Corridors are quieter, doctors start on time, and families abroad can manage a parent's visit from their own phone.",
    stack: ["Flutter", "Firebase", "Node.js", "PostgreSQL", "WhatsApp Business API"],
    featured: true,
    accent: "#34d399",
  },

  /* ——— Wheelhouse Motors — showroom lead CRM (Thrissur) ——— */
  {
    slug: "wheelhouse-motors-lead-crm",
    title: "Wheelhouse Motors",
    client: "Wheelhouse Motors",
    tagline: "A showroom CRM that tracks every buyer from first call to delivery day.",
    category: "crm-software",
    categories: ["crm-software"],
    deliverables: ["Lead CRM", "Test-drive scheduler", "Exchange evaluation module", "Finance tracker", "Live stock feed"],
    services: ["crm-development"],
    industry: "automotive",
    market: "kerala",
    location: "Thrissur, Kerala",
    year: 2025,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "dashboard",
      brand: "Wheelhouse",
      palette: ["#111315", "#ff6a1f", "#fafafa"],
      headline: "Showroom pipeline",
      mark: "W",
    },
    gallery: [
      { type: "mock", variant: "phone", brand: "Wheelhouse", palette: ["#111315", "#ff6a1f", "#fafafa"], headline: "Test drive at 4:30", mark: "W" },
      { type: "mock", variant: "browser", brand: "Wheelhouse", palette: ["#131517", "#ff7a33", "#fafafa"], headline: "Certified pre-owned, ready to drive", mark: "W" },
    ],
    summary:
      "Wheelhouse Motors sells certified pre-owned cars from two showrooms in Thrissur. We built a CRM that pulls leads from every listing site and ad into one pipeline and walks each buyer from test drive to finance to delivery.",
    challenge:
      "Leads came from classifieds, Meta ads, walk-ins and a busy phone line, and all of them lived in a register at the front desk. Cars sold before their listings came down, buyers were called about vehicles already gone, and exchange valuations were done on paper and forgotten.\n\nThe owners had no way to see which sources brought buyers and which brought time-wasters.",
    approach: [
      { title: "Every source, one pipeline", body: "Classifieds, ad forms, WhatsApp and walk-ins land in one pipeline, tagged by source and matched to the car they asked about." },
      { title: "Stock that stays true", body: "Reserve a car and it leaves the website and is flagged on every open lead. No more calls about sold cars." },
      { title: "Exchange and finance, tracked", body: "Trade-in evaluations with photos and loan applications by lender sit on the lead, so no deal stalls on a missing document." },
    ],
    outcome: "Every buyer now has an owner and a next step, and the partners can see at a glance which sources actually sell cars.",
    stack: ["Laravel", "React", "MySQL", "WhatsApp Business API"],
    accent: "#ff6a1f",
  },

  /* ——— Tilecraft — dealer order portal (Oman) ——— */
  {
    slug: "tilecraft-dealer-portal",
    title: "Tilecraft",
    client: "Tilecraft Trading",
    tagline: "A dealer order portal that replaced phone orders and PDF price lists.",
    category: "crm-software",
    categories: ["crm-software", "ui-ux"],
    deliverables: ["Dealer order portal", "Live stock & dealer pricing", "Credit-limit controls", "Order tracking", "Arabic & English UI"],
    services: ["crm-development", "ui-ux-design"],
    industry: "construction-interiors",
    market: "oman",
    location: "Muscat, Oman",
    year: 2026,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "dashboard",
      brand: "Tilecraft",
      palette: ["#14120f", "#3d7bff", "#f7f4ee"],
      headline: "Dealer orders",
      mark: "T",
    },
    gallery: [
      { type: "mock", variant: "storefront", brand: "Tilecraft", palette: ["#14120f", "#3d7bff", "#f7f4ee"], headline: "Porcelain, in stock in Muscat", mark: "T" },
      { type: "mock", variant: "phone", brand: "Tilecraft", palette: ["#161410", "#5a8dff", "#f7f4ee"], headline: "Reorder in two taps", mark: "T" },
    ],
    summary:
      "Tilecraft distributes tiles and sanitaryware to more than 120 dealers across Oman. We designed and built a portal where dealers see live stock and their own prices, place orders in minutes and track them to delivery.",
    challenge:
      "Dealers ordered by phone and WhatsApp from printed price lists that were out of date the day they went out. Sales reps spent their mornings checking stock in the warehouse, orders were keyed in twice, and credit limits were enforced after the truck had already left.\n\nDealers in Sohar, Nizwa and Salalah could wait days just to learn whether a design was available.",
    approach: [
      { title: "Their prices, live", body: "Instead of a PDF price list, each dealer sees live stock and their negotiated price by design, size and finish." },
      { title: "Order like a shop", body: "Search by look, size or project, add to cart, and repeat a past order in two taps." },
      { title: "Credit built in", body: "Credit limits and overdue balances are checked at checkout, so finance approves before dispatch, not after." },
      { title: "Built for the counter", body: "A bilingual, mobile-first interface made for the dealer's counter and the rep's phone, not a desktop ERP screen." },
    ],
    outcome: "Orders now arrive clean, priced and credit-checked, and dealers across Oman can see what's in stock the moment a customer asks.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "ERP integration"],
    accent: "#3d7bff",
  },

  /* ——— Pepperleaf Spices — cross-border spice store (Idukki → GCC) ——— */
  {
    slug: "pepperleaf-spices-ecommerce",
    title: "Pepperleaf Spices",
    client: "Pepperleaf Spices",
    tagline: "A single-estate spice store shipping from the Kerala hills to kitchens in the Gulf.",
    category: "ecommerce",
    categories: ["ecommerce", "packaging-print"],
    deliverables: ["Shopify store (INR, AED, SAR)", "Gift & subscription boxes", "Pouch and tin design", "Product photo direction", "GCC shipping setup"],
    services: ["ecommerce-development", "packaging-design"],
    industry: "fmcg-food-brands",
    market: "kerala",
    location: "Idukki, Kerala",
    year: 2025,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "storefront",
      brand: "Pepperleaf",
      palette: ["#1f0906", "#ff9a1f", "#fff3e0"],
      headline: "Spice, straight from the estate",
      mark: "P",
    },
    gallery: [
      { type: "mock", variant: "packaging", brand: "Pepperleaf", palette: ["#1f0906", "#ff9a1f", "#fff3e0"], headline: "Malabar Black Pepper", mark: "P" },
      { type: "mock", variant: "phone", brand: "Pepperleaf", palette: ["#230b07", "#ffa733", "#fff3e0"], headline: "Gift a spice box", mark: "P" },
    ],
    summary:
      "Pepperleaf sources pepper, cardamom and cloves from small farms in Idukki. We built a store that sells in rupees and dirhams alike, and a pack range that looks as good on a Dubai shelf as it does in a Kerala kitchen.",
    challenge:
      "Pepperleaf's most loyal customers were Malayali families in the Gulf who stocked up when visiting home, then had no way to reorder. The brand sold through a WhatsApp number and hand-labelled pouches.\n\nIt needed a store that handled currencies, customs-friendly shipping and gifting, and packaging premium enough to justify a single-estate price.",
    approach: [
      { title: "Two markets, one store", body: "INR, AED and SAR pricing, duties shown up front and GCC delivery estimates on every product page." },
      { title: "Packs with provenance", body: "Resealable kraft pouches and gift tins that name the farm, the harvest month and the altitude, because those details justify the price." },
      { title: "Gifting as a channel", body: "Curated spice boxes for Onam, Ramadan and Diwali, with gift notes and scheduled delivery." },
    ],
    outcome: "Pepperleaf now sells from the hills to kitchens across India and the Gulf, with packs that tell the farm's story before they're opened.",
    stack: ["Shopify", "Shopify Markets", "Klaviyo", "Cross-border shipping API"],
    accent: "#ff9a1f",
  },

  /* ——— Oudhaus Perfumes — brand + store (Dubai) ——— */
  {
    slug: "oudhaus-perfumes-ecommerce",
    title: "Oudhaus Perfumes",
    client: "Oudhaus Perfumes",
    tagline: "A modern oud house, with a store that helps you choose a scent you can't smell.",
    category: "ecommerce",
    categories: ["ecommerce", "branding"],
    deliverables: ["Brand identity", "Shopify storefront", "Scent-finder quiz", "Discovery-set flow", "Arabic & English store"],
    services: ["ecommerce-development", "branding"],
    industry: "retail-ecommerce",
    market: "uae",
    location: "Dubai, UAE",
    year: 2026,
    template: "showcase",
    real: false,
    cover: {
      type: "mock",
      variant: "storefront",
      brand: "Oudhaus",
      palette: ["#0b0908", "#c9a14a", "#f6eedd"],
      headline: "Oud, reimagined",
      mark: "O",
    },
    gallery: [
      { type: "mock", variant: "brand", brand: "Oudhaus", palette: ["#0b0908", "#c9a14a", "#f6eedd"], headline: "Scent is memory", mark: "O" },
      { type: "mock", variant: "packaging", brand: "Oudhaus", palette: ["#0d0b09", "#d4ad5a", "#f6eedd"], headline: "Amber Dune", mark: "O" },
      { type: "mock", variant: "phone", brand: "Oudhaus", palette: ["#0b0908", "#c9a14a", "#f6eedd"], headline: "Find your signature", mark: "O" },
    ],
    summary:
      "Oudhaus blends traditional oud into lighter, modern compositions for a younger UAE audience. We shaped the brand and built a store that solves perfume's hardest online problem: choosing a scent you can't smell.",
    challenge:
      "Buying perfume online is a leap of faith, and Oudhaus had no boutique where people could try its blends. Its first store was a grid of dark bottles with notes lists that meant little to anyone outside the trade.\n\nThe brand also sat awkwardly between heritage attar houses and global luxury labels, and looked like neither.",
    approach: [
      { title: "Heritage, lightened", body: "A crisp wordmark, an arch monogram and a black-and-gold palette with generous space, so oud feels modern rather than ornate." },
      { title: "Find your scent", body: "A five-question quiz maps moods and moments to scent families and ends in a personal shortlist of three." },
      { title: "Try before you commit", body: "A discovery set of five 2 ml vials, credited against a full bottle, turns hesitation into a first order." },
    ],
    outcome: "Oudhaus now looks like the modern oud house it set out to be, and its store guides first-time buyers from curiosity to a confident choice.",
    stack: ["Shopify", "Shopify Markets", "React", "Klaviyo"],
    featured: true,
    accent: "#c9a14a",
  },
];
