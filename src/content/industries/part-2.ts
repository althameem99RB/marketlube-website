/**
 * Industries part 2 — jewellery, construction-interiors, automotive,
 * fashion-textiles, fmcg-food-brands, beauty-wellness.
 * Titles ≤ 47 chars (layout appends " | Marketlube"); meta descriptions
 * 140–160 chars. `tagline` = the big display word of the hero H1; `h1` =
 * the keyword line rendered inside the same H1 (seo-architecture.md §2.3).
 * `benchmarks` are industry-typical targets we plan against, never invented
 * client results. Budget ranges in FAQs are planning ranges — confirm
 * before launch. Regulatory FAQs summarise public rules; they are not legal
 * advice, and each campaign is checked with the client's compliance lead.
 *
 * Phase B (SEO-KEYWORDS §1.4, PRACTICES §2.1 and §3): every `h1` kicker
 * carries the page's primary keyword and Kerala, the same place as the
 * title (≤ 47 + suffix, or absolute ≤ 60). FAQ `informational: true` =
 * FAQPage markup (regulations, ranges, timelines, neutral comparisons only).
 */
import type { Industry } from "@/content/types";

export const industriesPart2: Industry[] = [
  /* ———————————————————————— Jewellery ———————————————————————— */
  {
    slug: "jewellery",
    name: "Jewellery",
    icon: "Gem",
    short: "Bridal footfall and festive-day walk-ins for jewellers in Kerala and the Gulf.",
    keyword: "jewellery digital marketing agency Kerala",
    title: "Jewellery Digital Marketing Agency in Kerala",
    metaDescription:
      "Jewellery digital marketing agency in Kerala: bridal films, Akshaya Tritiya and wedding-season campaigns, and WhatsApp funnels that book showroom visits.",
    h1: "Jewellery digital marketing agency in Kerala for showrooms",
    tagline: "Jewellery.",
    summary:
      "Marketlube is a jewellery digital marketing agency in Calicut that helps showrooms in Kerala and the GCC turn festive and wedding-season demand into booked store visits. We plan around Akshaya Tritiya, Onam, the wedding calendar and the Dubai Shopping Festival, and run bridal films, Instagram, Google search and WhatsApp appointments as one plan.",
    challenges: [
      { title: "Every jeweller says the same thing", body: "Purity, trust and 'latest designs' are table stakes. Every showroom on the street claims them. Without a distinct bridal point of view, a signature collection or a clear story behind your making charges, your ads blend into a feed of identical necklace close-ups and price becomes the only lever left." },
      { title: "Demand arrives in spikes", body: "Akshaya Tritiya, Onam, Dhanteras and the wedding months decide much of the year's revenue, while Karkidakam goes quiet. Campaigns that start the week before a festival pay peak ad prices, and the families who planned ahead chose their showroom weeks earlier." },
      { title: "Bridal sets are a family decision", body: "A Kerala bridal set is chosen by the bride, her mother and often a relative in Dubai or Doha, over weeks, on WhatsApp. If your team can't share a collection, hold a design or book a private viewing across time zones, the family visits the jeweller that can." },
      { title: "Online interest, offline sale", body: "Almost every sale closes at the counter, so ad platforms only ever see clicks and chats. Without store-visit tracking you can't tell whether Instagram, Google or the highway hoarding brought in the family that bought the bridal set." },
    ],
    solutions: [
      { title: "Festive campaigns, planned early", body: "Akshaya Tritiya pre-bookings, Onam offers and DSF promotions launch weeks ahead on Meta and Google, so you build the audience while attention is still affordable.", service: "performance-marketing" },
      { title: "Bridal and collection films", body: "Macro films of stonework and filigree, bride-and-family stories and 9:16 reels, lit so a 22-karat necklace looks as good on a phone as it does under showroom lights.", service: "video-production" },
      { title: "Instagram that feels like a showroom", body: "Collection drops, styling reels, gold-rate posts and creator try-ons on a calendar that follows the wedding season rather than a posting quota.", service: "social-media-marketing" },
      { title: "A brand beyond 916", body: "Positioning, naming and identity for showrooms and signature collections: the story that justifies your making charges before a customer asks for a discount.", service: "branding" },
      // Xale platform release (docs/research/xale-platform-2026-10-12: plan.md 4.7, narrative.md 3.7, links.md "Industries"):
      // each CRM step says once that the CRM is built on Xale, a fact about our delivery, labelled "reported by our team"
      // on its first use on the page, and links one xale.in page (in xale-urls.txt). Never "Xale for" this industry
      { title: "WhatsApp viewing appointments", body: "Click-to-WhatsApp ads route enquiries to showroom staff who share catalogues, hold designs and book private bridal viewings, with every chat logged against the campaign that started it, in a CRM built on Xale (reported by our team).", service: "crm-development", link: { text: "a CRM built on Xale", href: "https://www.xale.in/crm-for-small-business" } },
      { title: "Found on 'jewellers near me'", body: "Google Business Profiles for every branch, a steady review programme and collection pages that rank for bridal, diamond and gold-rate searches in Kerala and the UAE.", service: "seo" },
    ],
    playbook: [
      { title: "Map the gold calendar", body: "Wedding muhurthams, Akshaya Tritiya, Onam, Diwali, Eid and DSF plotted against your stock, offers and the capacity of each branch." },
      { title: "Build the bridal story", body: "One signature collection, one film and one reason to visit, cut for Instagram, YouTube, WhatsApp and the showroom screen." },
      { title: "Launch before the rush", body: "Awareness and pre-booking campaigns go live three to six weeks before each peak, then shift to appointment and store-visit ads." },
      { title: "Tie footfall to spend", body: "Appointments, redemption codes and billing data flow back into the CRM, so budget follows the channels that bring in buying families." },
    ],
    benchmarks: [
      { value: "3–6 weeks", label: "lead time we plan before each festival peak" },
      { value: "< 10 minutes", label: "target reply time on a WhatsApp jewellery enquiry" },
      { value: "15–25%", label: "typical enquiry-to-store-visit goal for bridal campaigns" },
    ],
    faqs: [
      { question: "Can our ads say 'BIS hallmarked' or '916'?", answer: "Yes, as long as every piece shown is. BIS hallmarking with a six-digit HUID is mandatory for gold jewellery sold in the districts BIS has notified, which now cover most of India's jewellery trade, and advertising codes expect purity and price claims to be exact. So we feature hallmarked pieces, name the karat, keep offer conditions (such as making-charge discounts) visible, and avoid blanket lines like '100% pure'. Gulf campaigns state the karat and follow your store's own certification.", informational: true },
      { question: "How do you market around gold-rate swings?", answer: "We never hard-code a price into long-running ads. Gold-rate posts are refreshed daily from your board rate, while campaigns lean on making-charge offers, old-gold exchange and gold savings schemes. Those messages hold up whether the rate rises or falls. When the rate dips, a 'book at today's rate' push can go live within hours." },
      { question: "Can you reach NRI families buying bridal jewellery?", answer: "Yes. We target Malayali families in the UAE, Qatar, Saudi Arabia and Oman with bridal campaigns timed to their home-leave months and to Gulf evenings, and route chats to staff who can walk them through designs on a video call. For showrooms in the Gulf we flip it: DSF, Diwali, Akshaya Tritiya and Eid campaigns for Indian expat buyers in Dubai, Sharjah and Abu Dhabi." },
      { question: "Should a jewellery showroom sell online?", answer: "Partly. Lightweight, daily-wear and gifting lines can sell online; bridal and diamond pieces convert better as a WhatsApp consultation followed by a store appointment. For most showrooms we build a website that sells the visit (collections, gold-rate updates and booking) and add a store only for the lines that suit it.", informational: true },
      { question: "What budget does a jewellery campaign need?", answer: "Single-showroom jewellers in Kerala usually start between ₹75,000 and ₹2 lakh a month in media, rising around Akshaya Tritiya, Onam and the wedding months. Multi-branch and Gulf campaigns are planned per branch, from about AED 10,000 a month in the UAE. We set budgets against target store visits, not impressions.", informational: true },
    ],
    services: ["video-production", "social-media-marketing", "branding", "performance-marketing"],
    art: {
      type: "mock",
      variant: "brand",
      brand: "Aurum Lane",
      mark: "AL",
      palette: ["#0b0a14", "#d4af6a", "#f5efe2"],
      headline: "Gold for every muhurtham.",
    },
  },

  /* ———————————————————————— Construction & Interiors ———————————————————————— */
  {
    slug: "construction-interiors",
    name: "Construction & Interiors",
    icon: "HardHat",
    short: "Qualified project enquiries for builders, architects and interior designers.",
    keyword: "digital marketing for interior designers Kerala",
    // 50 characters: used as an absolute title (no suffix)
    title: "Digital Marketing for Interior Designers in Kerala",
    metaDescription:
      "Digital marketing for interior designers, architects and builders in Kerala: portfolio films, lead ads and NRI funnels. See the Luxart Builders site we built.",
    h1: "Digital marketing for interior designers and builders in Kerala",
    tagline: "Build.",
    summary:
      "Marketlube runs digital marketing for interior designers, architects and construction companies in Kerala and the Gulf. We turn finished projects into portfolio films and reels, run lead campaigns that qualify by plot, budget and timeline, and route NRI homeowners in the GCC into a CRM that follows every quote from first call to handover. Our work includes the luxartbuilders.com website we designed and built for Luxart Builders, a premium home builder in Calicut.",
    challenges: [
      { title: "Long, expensive decisions", body: "A new home or a full interior is a six-to-eighteen-month decision worth lakhs or crores. Most enquiries aren't ready to sign this month, and a sales team that only chases hot leads loses the families who will be ready by next Onam." },
      { title: "The client lives in Dubai", body: "Many Kerala homes are funded and decided from Dubai, Doha or Riyadh. The owner can't walk the site, so they choose the firm that shares progress, answers on WhatsApp at Gulf hours and looks trustworthy on a phone screen." },
      { title: "Portfolios that undersell the work", body: "Beautiful projects end up as dim phone photos and unlabelled renders. Without proper shoots, walkthroughs and before-and-after stories, a buyer can't tell your finish quality from a contractor who charges half as much." },
      { title: "Enquiries with no budget attached", body: "'Rate per square foot?' messages arrive from people comparing ten firms at once. Without qualifying questions, designers spend site visits and free 3D drawings on enquiries that were never going to convert." },
    ],
    solutions: [
      { title: "Lead ads that qualify first", body: "Meta and Google campaigns that ask about plot location, built-up area, budget band and start date before the form submits, so every sales call starts with the facts.", service: "performance-marketing" },
      { title: "Walkthrough and handover films", body: "Cinematic walkthroughs, site time-lapses and homeowner handover stories: proof of finish quality that renders alone can never give.", service: "video-production" },
      { title: "A portfolio that books consultations", body: "Fast project pages filtered by style, budget and location, with cost guides and consultation booking, built to rank for searches like 'interior designers in Calicut'. See the sites on our Calicut web design page.", service: "web-development", link: { text: "our Calicut web design page", href: "/web-design-company-calicut" } },
      // SEO release 1 (docs/research/product-seo-pages-2026-10-11/plan.md 4.1.6): one sentence to Lintora, whose page had
      // no link from outside /proposals. Never past work: nothing here says we built software for a builder
      // Xale platform release (plan.md 4.7; plan.md 3 decision 4, narrative.md 3.6): the CRM clause and the page's one
      // "reported by our team" label; Lintora is a ready product on the Xale platform with no customer yet. A step carries
      // one link and this one's is Lintora's, so the page's Xale links are the footer's
      { title: "A CRM for long sales cycles", body: "Every enquiry tagged by stage, value and source in a CRM built on Xale (reported by our team), with follow-up reminders, quote tracking and WhatsApp nurture that keeps you front of mind for months. Need software, not marketing? See Lintora, a construction ERP: a ready product on the Xale platform, with no customer yet.", service: "crm-development", link: { text: "Lintora, a construction ERP", href: "/proposals/construction-erp-software" } },
      { title: "Site-progress storytelling", body: "Weekly reels from live sites, material close-ups and design tips that build trust with homeowners in Kerala and NRI owners watching from the Gulf.", service: "social-media-marketing" },
      { title: "Profiles that win the pitch", body: "Identity, company profiles and proposal decks that look as well made as your projects, for homeowner pitches, institutional tenders and fit-out bids.", service: "branding" },
    ],
    playbook: [
      { title: "Shoot the proof", body: "Photograph and film your best three to five projects properly, with the homeowner's story and the brief behind each one." },
      { title: "Qualify at the door", body: "Lead forms and WhatsApp flows capture plot, area, budget and start date, then score each enquiry before sales picks up the phone." },
      { title: "Nurture for months", body: "Progress reels, cost guides and CRM reminders keep planners warm until they're ready to sign, including NRI owners on Gulf time." },
      { title: "Measure signed value", body: "Quotes, contracts and project value flow back from the CRM, so campaigns are judged on signed work, not lead volume." },
    ],
    benchmarks: [
      { value: "< 1 hour", label: "target first call-back on a qualified project enquiry" },
      { value: "6–18 months", label: "buying cycle our nurture sequences are built to cover" },
      { value: "10–15%", label: "typical enquiry-to-site-visit goal for residential interiors" },
    ],
    faqs: [
      { question: "Do builder ads need a RERA number?", answer: "If you're selling units in a project that has to register with K-RERA (broadly, projects on more than 500 sq m of land or with more than eight apartments), the registration number must appear in ads and on the landing page. Contract builders and interior firms working on a client's own plot usually aren't selling a registered project, but we check every campaign before it goes live.", informational: true },
      { question: "Can we show 3D renders in our ads?", answer: "Yes, as long as they're labelled as renders. Advertising codes such as ASCI's treat a render passed off as a finished project as misleading, and it backfires at the site visit anyway. We pair renders with real photographs and handover films so the promise and the finish match.", informational: true },
      { question: "How do you reach NRI homeowners in the Gulf?", answer: "We target Malayalis in the UAE, Qatar, Saudi Arabia, Oman, Kuwait and Bahrain by language, location and interests, run ads in Gulf evenings and weekends, and hand chats to someone who can video-call the site. Monthly progress reels and a shared project tracker keep owners confident from 3,000 km away." },
      { question: "Do you work with fit-out and interior firms in Dubai?", answer: "Yes. For villa renovations, office fit-outs and joinery firms in the UAE we run Google search on high-intent terms, LinkedIn and Meta for commercial decision-makers, and project films that show fit-out quality. Budgets and reporting are in AED." },
      { question: "When is the best time to advertise in Kerala?", answer: "Before the monsoon. Families lock in designers and builders in the dry months so work can finish in time for a house-warming around Onam, Vishu or a wedding. Most avoid starting in Karkidakam. We build the pipeline from January to May and use the monsoon for content, consultations and nurture rather than heavy spend.", informational: true },
    ],
    services: ["performance-marketing", "video-production", "web-development", "crm-development"],
    art: { type: "media", key: "evergreenSpread" },
    // RELEASE_DAY (push 24a, SpiderWorks plan 24a-10 and 24a-4): the capsule names the Luxart Builders site in its case
    // study's words; the portfolio step links the Calicut web design page; the meta with Luxart (24a-9)
    // RELEASE_DAY (SEO release 1, 12 Oct 2026): the CRM step's sentence to Lintora, the construction ERP design
    updated: "2026-10-12",
  },

  /* ———————————————————————— Automotive ———————————————————————— */
  {
    slug: "automotive",
    name: "Automotive",
    icon: "Car",
    short: "Test drives, bookings and service visits for car and two-wheeler dealers.",
    keyword: "car dealership marketing Kerala",
    title: "Car Dealership Marketing Agency in Kerala",
    metaDescription:
      "Car and two-wheeler dealership marketing in Kerala: test-drive lead ads and walkaround films. Our work so far: Moto Craze's identity and website. Talk to us.",
    h1: "Car dealership marketing agency in Kerala that books test drives",
    tagline: "Automotive.",
    summary:
      "Marketlube is a car dealership marketing agency in Calicut for car and two-wheeler dealers and brands in Kerala. Our automotive work so far is the identity and website of Moto Craze, a Kerala motorbike brand. We can run test-drive and finance lead campaigns inside your manufacturer's brand rules, film walkarounds and delivery days, and connect every enquiry to a CRM so both bookings and service visits trace back to the ad that started them.",
    challenges: [
      { title: "Same model, same city, five dealers", body: "Buyers collect quotes from every dealer of the brand within driving distance, then check the used market too. If your ads look like the manufacturer's national creative, the only thing left to compete on is discount." },
      { title: "Leads go stale in hours", body: "A test-drive request that waits until tomorrow has usually been booked elsewhere. Showroom staff juggle walk-ins, deliveries and calls, while web, portal and WhatsApp leads sit in separate inboxes that nobody owns." },
      { title: "Rules from the manufacturer", body: "OEM brand guidelines, approved offers, price disclaimers and co-op approvals slow every campaign down. Dealers who can't move quickly inside those rules miss the Onam delivery window or the Eid offer period." },
      { title: "The sale ends, the relationship doesn't", body: "Service, insurance renewals, accessories and the next upgrade are where lifetime margin sits, yet most dealers stop talking to a buyer the day the keys are handed over." },
    ],
    solutions: [
      { title: "Test-drive and finance lead ads", body: "Model-level Meta and Google campaigns with test-drive, EMI and exchange-value forms, built to OEM guidelines and geo-fenced to your territory.", service: "performance-marketing" },
      // Xale platform release (plan.md 4.7, links.md "Industries"): the clause, its label and one link to xale.in/platform
      { title: "One inbox for every lead", body: "Web, portal, call and WhatsApp enquiries land in one CRM built on Xale (reported by our team), with auto-assignment, response timers and follow-up tasks, so no test-drive request waits past lunch.", service: "crm-development", link: { text: "Xale", href: "https://www.xale.in/platform" } },
      { title: "Walkaround and delivery films", body: "Walkaround reels, feature explainers in Malayalam and English, and delivery-day moments that turn happy owners into your best creative.", service: "video-production" },
      { title: "A local face for the showroom", body: "Launch countdowns, customer deliveries, service tips and team stories that give your dealership a personality the national brand page can't.", service: "social-media-marketing" },
      { title: "Identity for independent dealers", body: "For multi-brand, pre-owned, EV and bike showrooms without an OEM rulebook: naming, logo, facade signage and team merch that hold their own on the highway.", service: "branding" },
      { title: "Stock pages that convert", body: "Fast model and used-stock pages with on-road price enquiries, EMI calculators and test-drive booking, built to rank for local showroom searches.", service: "web-development" },
    ],
    playbook: [
      { title: "Read the territory", body: "Map models, stock, OEM offers and competing dealers, then set monthly targets per model for test drives, bookings and service visits." },
      { title: "Pre-clear the creative", body: "Campaign templates with the manufacturer's rules built in, so a new offer goes live in hours instead of waiting on approvals." },
      { title: "Launch around the calendar", body: "Onam, Vishu, Navaratri–Diwali and year-end in Kerala; Ramadan, Eid and the Dubai Shopping Festival in the UAE." },
      { title: "Keep the owner", body: "Service reminders, insurance renewals and upgrade offers on WhatsApp, tracked from the first lead to the fifth service." },
    ],
    benchmarks: [
      { value: "< 15 minutes", label: "target response time on a test-drive request" },
      { value: "20–30%", label: "typical lead-to-test-drive goal for new-model campaigns" },
      { value: "12 months", label: "post-sale journey planned for service and renewals" },
    ],
    faqs: [
      { question: "Can we run our own ads alongside the manufacturer's?", answer: "Usually yes, as long as you stay within your OEM's dealer marketing guidelines. We use approved logos, model imagery and offer wording, carry the ex-showroom or on-road price disclaimers your brand requires, and submit creative for co-op approval where funding depends on it. Local proof is where a dealer can genuinely stand out: your team, your deliveries, your service bay.", informational: true },
      { question: "When do vehicle dealers in Kerala sell the most?", answer: "Chingam and Onam are the biggest delivery season, followed by Vishu, Navaratri–Diwali and the December year-end. Many buyers want delivery on an auspicious day, so we start booking campaigns four to six weeks ahead and switch to delivery-date urgency in the final fortnight.", informational: true },
      { question: "Do you work with two-wheeler, used-car and EV dealers?", answer: "Yes. Bike, pre-owned and EV showrooms often have more creative freedom than franchised car dealers, which makes brand and content work go further. Our identity and website for Moto Craze, a motorbike business in Kerala, are on this page." },
      { question: "Can you market dealerships in the UAE?", answer: "Yes. Ramadan and Eid offers, the Dubai Shopping Festival and model-year changeovers shape the UAE calendar. We plan creative and targeting by emirate and audience, for franchised showrooms and used-car dealers competing on listing sites alike." },
      { question: "How do you prove which ads sold vehicles?", answer: "Every lead carries its campaign source into the CRM. When a booking or delivery is logged, it's sent back to Meta and Google as an offline conversion, so bidding optimises for buyers rather than form-fillers, and you see cost per booking, not just cost per lead." },
    ],
    services: ["performance-marketing", "crm-development", "video-production", "branding"],
    art: { type: "media", key: "motoSignage" },
  },

  /* ———————————————————————— Fashion & Textiles ———————————————————————— */
  {
    slug: "fashion-textiles",
    name: "Fashion & Textiles",
    icon: "Shirt",
    short: "Festive footfall and online sales for textile showrooms and fashion labels.",
    keyword: "fashion & textile marketing Kerala",
    title: "Fashion & Textile Marketing Agency in Kerala",
    metaDescription:
      "Fashion and textile marketing agency in Kerala: Onam and wedding-season campaigns, creator reels, lookbook films and online stores that ship to the GCC.",
    h1: "Fashion & textile marketing agency in Kerala for showrooms and labels",
    tagline: "Fashion.",
    summary:
      "Marketlube is a fashion and textile marketing agency in Calicut for textile showrooms, bridal houses and fashion labels in Kerala and the Gulf. We plan around Onam, the wedding season, Eid and the Dubai Shopping Festival, and combine lookbook films, creator reels, Instagram and online stores that ship to NRI shoppers across the GCC.",
    challenges: [
      { title: "A year decided in weeks", body: "Onakkodi, wedding silks and Eid collections pack a large share of annual sales into a few short windows. Stock, staff and ads that aren't ready a month early end up competing for attention at the most expensive moment of the year." },
      { title: "Collections outpace content", body: "New arrivals land every week, but shoots happen twice a year. The feed fills with flat-lay phone photos, and customers can't see drape, fall or fit, the very things that make them visit or buy." },
      { title: "The bride is in Dubai", body: "A Kerala bride working in Dubai or Doha wants to see the silk, the zari and the colour in daylight before she flies home. Showrooms that can't run video-call selection or hold pieces lose the order to one that can." },
      { title: "Returns eat the margin", body: "Labels selling online fight size-related returns, refused cash-on-delivery orders and GCC shipping costs. Without size guides, fit content and clear delivery promises, every order carries margin risk." },
    ],
    solutions: [
      { title: "Instagram that sells the drape", body: "Weekly new-arrival reels, styling series and creator try-ons planned around collection drops, so the feed moves as fast as the racks.", service: "social-media-marketing" },
      { title: "Lookbook and campaign films", body: "Festive and bridal films shot 9:16 first, with fabric in motion, zari in close-up and real customers alongside the models.", service: "video-production" },
      { title: "A store that ships to the Gulf", body: "Shopify or WooCommerce stores with size guides, WhatsApp support and GCC shipping, duties and cash-on-delivery rules set up before launch.", service: "ecommerce-development" },
      { title: "Catalogue and footfall ads", body: "Catalogue ads for online labels and store-visit campaigns for showrooms, split by festival, collection and market so budget follows what's selling.", service: "performance-marketing" },
      // Xale platform release (plan.md 4.7, links.md "Industries"): the clause, its label and one link to xale.in's small business page
      { title: "Video-call bridal selection", body: "WhatsApp booking for video-call viewings, piece holds and payment links, with each bride's shortlist saved for the day she visits, in a CRM built on Xale (reported by our team).", service: "crm-development", link: { text: "a CRM built on Xale", href: "https://www.xale.in/crm-for-small-business" } },
      { title: "Labels with a point of view", body: "Naming, identity, swing tags and carry bags for new labels and showroom rebrands, so your bag is recognisable across the mall.", service: "branding" },
    ],
    playbook: [
      { title: "Plan the season", body: "Onam, the wedding months, Vishu, Eid, Christmas and DSF mapped against collection drops, stock depth and branch events." },
      { title: "Shoot in bulk", body: "One production day per season yields campaign films, reels, product photos and creator content for eight to twelve weeks." },
      { title: "Launch in waves", body: "Tease, launch and last-call phases, with creators and WhatsApp broadcasts timed to each and ad budget following what sells." },
      { title: "Keep the regulars", body: "Post-purchase flows, festive early access and birthday offers that bring customers back every season." },
    ],
    benchmarks: [
      { value: "4–6 weeks", label: "lead time we plan before Onam and the wedding months" },
      { value: "2.5–4x", label: "typical ROAS goal for catalogue ads on proven lines" },
      { value: "< 10 minutes", label: "target reply time on a WhatsApp product enquiry" },
    ],
    faqs: [
      { question: "Do influencer posts need to be labelled?", answer: "Yes. In India, ASCI's influencer guidelines require paid or gifted creator content to carry a clear disclosure such as #ad or a 'Paid partnership' label. In the UAE, anyone publishing paid or gifted promotions needs an Advertiser Permit from the UAE Media Council. We brief every creator on both and keep the paperwork on file.", informational: true },
      { question: "Can you run video-call shopping for NRI brides?", answer: "Yes. Ads and WhatsApp flows book a video-call slot with your bridal team, pieces can be held against a deposit, and shortlists are saved so the family can finish the purchase in the showroom when they fly home, or have it shipped to the Gulf." },
      { question: "Should a textile showroom sell online?", answer: "Often not the whole store. Showrooms usually win by selling the visit with new-arrival reels, WhatsApp catalogues and festive offers, while an online store carries bestsellers, ready-to-wear and repeat lines. Fashion labels and D2C brands are the reverse: online first, then pop-ups and marketplaces.", informational: true },
      { question: "Which season should we plan for first?", answer: "In Kerala, Onam: Chingam weddings and Onakkodi buying make August and September the biggest window for most showrooms, followed by the later wedding months, Vishu and Eid. In the GCC, Ramadan, Eid and the Dubai Shopping Festival lead. We start planning each campaign about six weeks ahead.", informational: true },
      { question: "How much content does a fashion brand need?", answer: "For an active showroom or label, three to five reels and a steady run of stories every week, plus a campaign film each season. We produce it in seasonal shoot days rather than weekly shoots, which keeps quality high and the cost per piece low.", informational: true },
    ],
    services: ["social-media-marketing", "video-production", "ecommerce-development", "performance-marketing"],
    art: { type: "media", key: "socialTailor" },
  },

  /* ———————————————————————— FMCG & Food ———————————————————————— */
  {
    slug: "fmcg-food-brands",
    name: "FMCG & Food",
    icon: "Wheat",
    short: "Packaging, launches and retail demand for food and FMCG brands in India and the GCC.",
    keyword: "FMCG branding agency Kerala",
    title: "FMCG Branding Agency in Kerala for Food Brands",
    metaDescription:
      "FMCG branding agency in Kerala for food brands: shelf-winning packaging, product films and online stores, as for Proteinuts' peanut butter tubs. Let's talk.",
    h1: "FMCG branding agency in Kerala for food brands",
    tagline: "FMCG.",
    summary:
      "Marketlube is an FMCG branding agency in Kerala, based in Calicut, for food, snack and household brands selling across India and into the GCC. We design packaging that wins the shelf, as for Proteinuts' peanut butter tubs, shoot the films that sell the product on the scroll and plan launch and retail campaigns.",
    challenges: [
      { title: "Three seconds on the shelf", body: "In a crowded aisle, or a quick-commerce grid of thumbnails, a pack has seconds to say what it is, why it's better and what it costs. Most regional brands design for the pack in hand, not the pack at two metres or at 200 pixels." },
      { title: "Distribution before demand", body: "Distributors and supermarket buyers want proof of pull before they give you shelf space, but shoppers can't pull what they can't find. A launch has to build consumer demand and trade confidence at the same time." },
      { title: "Kerala flavour, Gulf rules", body: "The Malayali and wider Indian diaspora in the GCC is a natural export market, but packs need Arabic labelling to GSO standards, import registration and a price that survives freight and retailer margins." },
      { title: "Claims that get you pulled", body: "Nutrition and health claims such as 'high protein', 'no preservatives' and 'sugar free' are regulated in India and the GCC. A claim the formulation can't back up means a rejected ad, a complaint or a costly reprint." },
    ],
    solutions: [
      { title: "Packaging that wins the aisle", body: "Structure, labels and range architecture tested at shelf distance and thumbnail size, with FSSAI and GSO panels laid out from your regulatory data.", service: "packaging-design" },
      { title: "A brand people ask for by name", body: "Naming, identity and a flavour or variant system that stays recognisable from the pickle jar to the delivery truck.", service: "branding" },
      { title: "Product films and recipe reels", body: "Slow-motion product films, recipe reels and 3D pack renders that put appetite appeal in the first second a shopper sees.", service: "video-production" },
      { title: "Marketplace and quick-commerce ads", body: "Sponsored listings on Amazon and quick-commerce apps, plus Meta and Google campaigns that send shoppers to the nearest store or the app they already use.", service: "performance-marketing" },
      { title: "Sampling and creator launches", body: "Creator seeding, sampling drives and festive recipe content that build word of mouth in the cities where distribution goes live first.", service: "social-media-marketing" },
      { title: "A D2C store for the hero range", body: "A lean online store for hero SKUs, gift boxes and subscriptions. It's the place to launch new flavours and learn what sells before retail.", service: "ecommerce-development" },
    ],
    playbook: [
      { title: "Audit the shelf", body: "Competitor packs, price points and real shelf conditions in Kerala stores, quick-commerce apps and GCC hypermarkets." },
      { title: "Design the range", body: "Brand, pack system and label panels for every SKU and market, delivered as print-ready files and 3D renders." },
      { title: "Launch city by city", body: "Sampling, creators and geo-targeted ads that follow the distribution roll-out, so demand arrives where the stock is." },
      { title: "Win the season", body: "Onam kits, Ramadan and Eid gifting, Diwali boxes and DSF promotions planned with trade partners months ahead." },
    ],
    benchmarks: [
      { value: "3 seconds", label: "shelf-read test every pack design must pass" },
      { value: "8–12 weeks", label: "typical lead time from pack brief to print-ready files" },
      { value: "AR + EN", label: "bilingual label panels planned for every GCC-bound pack" },
    ],
    faqs: [
      { question: "Can you design packs for export to the GCC?", answer: "Yes. Food packs sold in GCC countries need Arabic labelling under GSO standards, plus importer details, and many products need registering in markets such as the UAE and Saudi Arabia. Most brands print Arabic and English side by side. We design bilingual panels and layouts from your regulatory data; your importer or food-safety consultant signs off compliance before print." },
      { question: "What do FSSAI rules mean for our packs and ads?", answer: "Packs sold in India must carry the FSSAI logo and licence number, ingredients, nutrition information, allergen declarations and the veg or non-veg mark under the Labelling and Display Regulations, 2020. Claims such as 'high protein' or 'no added sugar' must meet the conditions in FSSAI's Advertising and Claims Regulations, 2018, so we check every pack and ad claim against the formulation before it runs.", informational: true },
      { question: "Can you help us get into supermarkets and quick commerce?", answer: "We don't broker listings, but we help you win them: sell sheets, trade presentations, shelf-ready packaging and launch plans that show a buyer the demand you'll create. Once you're listed, we run sponsored-listing and local campaigns that move stock off the shelf." },
      { question: "When are the big seasons for food brands?", answer: "In Kerala, Onam leads with sadya staples, payasam mixes, chips and gift hampers, followed by Vishu, Christmas and Ramzan. In the GCC, Ramadan and Eid are the peak for dates, snacks and cooking staples, with Diwali gifting for Indian expats and DSF promotions in Dubai. We plan packs and campaigns 8–12 weeks ahead.", informational: true },
      { question: "Do you work with new brands or only established ones?", answer: "Both. For Proteinuts, a peanut butter brand, we designed the logotype, tub label system, product renders, a product film and its online store. New brands usually start with brand and packaging for two or three hero SKUs, then scale content and media as distribution grows." },
    ],
    services: ["packaging-design", "branding", "video-production", "performance-marketing"],
    art: { type: "media", key: "proteinJar" },
  },

  /* ———————————————————————— Beauty & Wellness ———————————————————————— */
  {
    slug: "beauty-wellness",
    name: "Beauty & Wellness",
    icon: "HeartPulse",
    short: "Bookings and memberships for salons, spas, gyms and Ayurveda wellness centres.",
    keyword: "salon, gym & wellness marketing Kerala",
    title: "Salon, Gym & Wellness Marketing in Kerala",
    metaDescription:
      "Salon, gym and wellness marketing in Kerala: bridal-season campaigns, booking ads, Ayurveda and spa films, and WhatsApp reminders that cut no-shows.",
    h1: "Salon, gym & wellness marketing in Kerala that books appointments",
    tagline: "Wellness.",
    summary:
      "Marketlube runs salon and wellness marketing for beauty salons, bridal studios, spas, gyms and Ayurveda centres in Kerala and the Gulf. We build the local search and Instagram presence people trust, run booking campaigns inside Meta's and Google's health-and-beauty ad rules, and automate WhatsApp reminders and rebooking so clients come back on schedule.",
    challenges: [
      { title: "Full Saturdays, empty Tuesdays", body: "Weekends and the bridal season are fully booked; Tuesday afternoons aren't. Without off-peak offers, memberships and rebooking prompts, revenue swings with the calendar and staff sit idle between rushes." },
      { title: "Ad rules that trip up beauty brands", body: "Before-and-after photos, weight-loss promises and treatment results are restricted by Meta and Google and by advertising codes in India and the UAE. Many salons and clinics find their best-performing creative rejected, or their ad account restricted." },
      { title: "Trust is local and visual", body: "People choose a salon, spa or gym from Google reviews, Instagram and a friend's recommendation. A thin profile, stock photos or a handful of old reviews sends them to the place down the road." },
      { title: "No-shows and one-time visitors", body: "A missed appointment is time you can't resell, and most first-time clients never return because nobody asked them to. The booking data that could fix both sits in a diary or an app no one checks." },
    ],
    solutions: [
      { title: "Instagram that shows the craft", body: "Reels of technique, ambience, product rituals and the stylists behind the chair: creative that builds desire without breaking ad-platform rules.", service: "social-media-marketing" },
      { title: "Booking campaigns, not likes", body: "Local Meta and Google campaigns for bridal packages, memberships and off-peak slots, optimised to bookings in your salon software or WhatsApp, not to reach.", service: "performance-marketing" },
      { title: "First on 'salon near me'", body: "Google Business Profiles, a review programme and service pages that rank for local searches like 'bridal makeup in Calicut' or 'spa in JLT'.", service: "seo" },
      // Xale platform release (plan.md 4.7, links.md "Industries"): the clause, its label and one link to xale.in's small business page
      { title: "Reminders and rebooking on WhatsApp", body: "Automatic confirmations, reminders, rebooking nudges and membership renewals on WhatsApp, in a CRM built on Xale (reported by our team), connected to your booking system to cut no-shows.", service: "crm-development", link: { text: "CRM built on Xale", href: "https://www.xale.in/crm-for-small-business" } },
      { title: "A brand that feels like the visit", body: "Identity, signage, service menus and retail packaging for salons, spas and wellness brands, so the calm you sell is visible before the first appointment.", service: "branding" },
      { title: "Ambience and ritual films", body: "Short films of treatments, rituals and spaces (the steam, the oils, the quiet) that sell an Ayurveda retreat or a Dubai spa day better than any price list.", service: "video-production" },
    ],
    playbook: [
      { title: "Fill the gaps first", body: "Read your booking data to find empty slots, high-margin services and lapsed clients before spending on new audiences." },
      { title: "Build local trust", body: "Google Business Profile, review requests and a steady Instagram of real work, real staff and the real space." },
      { title: "Book, don't boost", body: "Campaigns for bridal packages, memberships and off-peak offers, measured by bookings and show-ups, not likes." },
      { title: "Bring them back", body: "WhatsApp reminders, rebooking prompts and birthday or membership offers that turn first visits into regulars." },
    ],
    benchmarks: [
      { value: "< 10%", label: "target no-show rate once WhatsApp reminders are live" },
      { value: "30–40%", label: "typical first-visit-to-return goal for retention flows" },
      { value: "4.5★+", label: "Google rating our review programmes build towards" },
    ],
    faqs: [
      { question: "Can we use before-and-after photos in ads?", answer: "Not in most paid ads. Meta's advertising policies don't allow before-and-after images for weight-loss or cosmetic procedures, and result claims for medical-aesthetic treatments are tightly controlled in both India and the UAE. With client consent, they can work on your website and in organic posts; paid ads are built around technique, ambience and reviews instead.", informational: true },
      { question: "Do skin and aesthetic clinics need approval for ads?", answer: "Clinics offering medical treatments sit under stricter rules than salons. In Dubai, health-related ads generally need Dubai Health Authority approval before they run; in India, doctors' self-promotion is restricted by National Medical Commission rules and treatment claims fall under ASCI's code. We plan clinic campaigns around education and booking, and route anything medical through your compliance lead.", informational: true },
      { question: "Do you market Ayurveda centres and wellness retreats?", answer: "Yes. It's one of Kerala's strongest categories. Karkidakam, the monsoon month, is the traditional season for Ayurvedic rejuvenation, so we build campaigns for Gulf and domestic guests months ahead, with films of treatments and spaces and booking flows that answer questions on duration, diet and doctors. We steer clear of cure claims." },
      { question: "Can you help gyms and fitness studios?", answer: "Yes. January and the run-up to the wedding season are the big sign-up windows in Kerala; in the GCC it's the September return from summer and the weeks after Ramadan. We run trial-pass and membership campaigns, track trials to paid sign-ups, and use WhatsApp to win back members who stop showing up." },
      { question: "Which booking systems do you work with?", answer: "Whatever you already use, whether that's Fresha, Zenoti, a clinic system or a WhatsApp diary. We connect bookings to the ad platforms where the software allows it; where it doesn't, we build a lightweight CRM on Xale so every campaign is judged on appointments kept." },
    ],
    services: ["social-media-marketing", "performance-marketing", "seo", "branding"],
    art: {
      type: "mock",
      variant: "phone",
      brand: "Halcyon Spa",
      mark: "H",
      palette: ["#0a1513", "#a8d5c2", "#f4efe6"],
      headline: "Book your calm.",
    },
  },
];
