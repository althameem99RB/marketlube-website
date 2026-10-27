/**
 * Market landing pages (seo-architecture.md §2.4). Calicut is the HOMEPAGE
 * (no separate page). Order = footer / contact / sibling-link order.
 * Each page: 700+ unique words across summary/intro/local/whyUs/faqs, no
 * copy-swap between cities. `city` is the display name the template drops
 * into headings ("The GCC, decoded.", "Why Qatar brands pick us.").
 * Honesty: real NAP only on Calicut entities (hasOffice true only for
 * Kerala) — Gulf and Kochi pages say plainly that the team is in Calicut
 * and travels in. Proof names only real projects from projects/real.ts.
 * Budgets in FAQs are planning ranges (match services.ts) — confirm before
 * launch. Seasonal dates and regulations checked Sept 2026: Ramadan 2027
 * start is an estimate; UAE Advertiser Permit (1 Feb 2026), Dubai
 * Trakheesi, Saudi Mawthooq (GAMR, formerly GCAM), Qatar MoCI promotion
 * licence, K-RERA QR code on ads, Oman National Day moved to 20–21 Nov.
 *
 * Phase B (SEO-BUILD-BRIEF A8, A12; SEO-KEYWORDS §1.5; PRACTICES §1.2):
 * - `areas` lists only places where a named real project exists (Kerala:
 *   Calicut, Kochi, Wayanad). No "Areas we cover" on any market without an
 *   office, so the Gulf and Kochi pages have none.
 * - `gate: "local-proof"` (Kochi, Qatar, Riyadh): noindex and out of every
 *   sitemap and llms.txt until ≥3 real projects with a verified client
 *   location exist there (src/lib/gates.ts).
 * - Dubai is the sole owner of the India-bridge intent ("digital marketing
 *   agency in Dubai for Indian brands"). Its `local` blocks are the
 *   engagement model (hours, permits, AED bands) and render as H2s; no
 *   "SEO in Dubai" / "branding in Dubai" sections (Dubai service intents
 *   belong to marketlube.ae). Services and industries list only those with
 *   a named UAE project (Tea Today, Tailor on Wheels).
 * - FAQ `informational: true` = FAQPage markup (regulations, budget
 *   planning ranges, neutral comparisons only).
 *
 * Xale as the platform (12 Oct 2026, docs/research/xale-platform-2026-10-12/
 * links.md "Locations"): each market's page links the page xale.in has for
 * the same place, once, from a "why us" note, in a sentence of its own (no
 * sentence is shared between markets). Xale's place pages are written for
 * study abroad consultancies and education teams (read 12 Oct 2026), so each
 * sentence speaks to them and makes an offer in "can", never a claim about
 * a client. Kerala links xale.in's Kerala and Kozhikode pages, Kochi its
 * Kochi page, Dubai its UAE page, the GCC and Qatar its Gulf page (which
 * covers Qatar, Oman, Kuwait and Bahrain) and Riyadh its Saudi Arabia page.
 * Every address is in that folder's xale-urls.txt. The first mention of
 * Xale CRM on a page says who builds it.
 */
import type { Location } from "@/content/types";

export const locations: Location[] = [
  /* ———————————————————————— Kerala (HQ state) ———————————————————————— */
  {
    slug: "digital-marketing-agency-kerala",
    city: "Kerala",
    region: "Kerala",
    country: "India",
    markets: ["kerala", "india"],
    keyword: "digital marketing agency Kerala",
    title: "Digital Marketing Agency in Kerala",
    metaDescription:
      "Digital marketing agency in Kerala, based in Calicut: Malayalam and English ads, reels, websites and CRMs, with work for Clarix Education and Bosq. Let's talk.",
    h1: "Digital marketing agency in Kerala, for all 14 districts",
    tagline: "Kerala-born. Gulf-ready.",
    summary:
      "Marketlube is a digital marketing agency in Kerala, based at HiLITE Business Park in Calicut and serving brands across Kerala. We run Malayalam and English campaigns, build brands, websites and CRMs, and plan every quarter around Onam, Vishu, wedding season and the Gulf holiday calendar.",
    intro:
      "Kerala is one state that behaves like several markets. An office-chair brand in Kozhikode (Bosq), a college-guidance firm in Kochi and Calicut (Clarix Education) and a resort in Wayanad (Ynad Mount Resort), all brands we've worked with, sell to very different people on very different calendars. And for many Kerala businesses, a large slice of customers live in Dubai, Doha or Riyadh.\n\nBuyers here research on Instagram and YouTube, ask questions on WhatsApp, read Google reviews and then decide in person or on a call. Word of mouth still moves money: a neighbour's recommendation, a family WhatsApp group, a cousin home from the Gulf. Marketing that works in Kerala earns trust at every one of those steps, not just a click at the first.\n\nThat is the work we do as a digital marketing company in Kerala, from our office in Calicut. We write hooks and scripts in Malayalam, English and the Manglish most people actually speak, shoot vertical video for Reels and Shorts, and send click-to-WhatsApp enquiries straight into a CRM so none vanish into a salesperson's phone. Our Kerala work ranges from Kursii's seating identity and Proteinuts' packaging and online store to Skymark Education's reels and Big Deals' property feed.\n\nBecause so many Kerala families earn in dirhams and riyals, we often run two audiences for one brand: people at home, and Keralites across the GCC. A villa launch, a bridal jewellery collection or a school admission drive can find its buyer in Sharjah as easily as in Thrissur. The targeting, timing and creative just have to change.",
    local: [
      {
        title: "Onam to Karkidakam",
        body: "Onam in Chingam (August–September) is the state's biggest buying season for textiles, gold, furniture and electronics, with Vishu in April close behind. Karkidakam, the monsoon month before it, is traditionally quiet for weddings, housewarmings and big purchases, but it's peak season for Ayurveda packages. Christmas weighs most in central Kerala, Ramzan and Eid in Malabar. We book shoots weeks ahead of each. Digital marketing for a small business in Kerala follows the same calendar: build an audience in the quiet months, then spend hardest just before your peak.",
        // C12, the small-business plan (wave 2 plan §8.2, SEO-V2 §5.2 #12): plain text until its day (LinkedText)
        link: { text: "Digital marketing for a small business in Kerala", href: "/blog/digital-marketing-small-business-kerala" },
      },
      {
        title: "Malayalam, English, Manglish",
        body: "Language changes cost per lead here. We test Malayalam, English and mixed-language hooks side by side on the same audience, write captions the way people actually text, and cast voices that fit the region you sell in. An ad for Malabar and an ad for Travancore shouldn't sound the same. Software is no different: an AI assistant your customers or staff talk to should answer in Malayalam as well as English, as Xale AI, built by the team behind Marketlube, does.",
        // the AI automation page (release 16), whose proof is Xale AI in Malayalam or English (CONSENT-REGISTER §2)
        link: { text: "AI assistant", href: "/services/ai-automation" },
      },
      {
        title: "Rupee budgets, WhatsApp endings",
        body: "Kerala media usually costs less per impression than Mumbai or Bengaluru, but audiences are smaller and tire of an ad sooner, so creative refresh matters more than raw spend. Most lead campaigns start from ₹50,000 a month in media. Nearly every journey ends in a WhatsApp chat, so we route those chats into a CRM and report cost per real conversation, not per click. Comparing digital marketing agencies in Kerala? Ask each one how it reports.",
        // B5, the shortlist of Kerala agencies (wave 2 plan §8.2, SEO-V2 §5.2 #12): plain text until its day (LinkedText)
        link: { text: "digital marketing agencies in Kerala", href: "/blog/digital-marketing-agencies-kerala" },
      },
    ],
    whyUs: [
      {
        title: "An office you can visit",
        body: "We're at HiLITE Business Park in Calicut. Clients across Malabar drop in for reviews; for Kochi, Thrissur and Trivandrum we travel down for kick-offs and shoots. If you're nearby, start with the websites we've built in Calicut.",
        // the Calicut web design page (SpiderWorks plan 24a-3 and 24a-4): rendered by LinkedText in LocationPage
        link: { text: "websites we've built in Calicut", href: "/web-design-company-calicut" },
      },
      {
        title: "Every discipline, one floor",
        body: "Strategy, design, video, web development and media buying sit in the same office, so the person editing your reel is a few desks from the person spending your budget. Xale CRM is made in the same city, by Xale Private Limited, and built by the team behind Marketlube: Xale's Kozhikode page is for study abroad and education teams in Malabar.",
        // Xale platform release (links.md "Locations"): xale.in's own page for Kozhikode (Calicut)
        link: { text: "Xale's Kozhikode page", href: "https://www.xale.in/locations/kozhikode" },
      },
      {
        title: "Numbers you can check",
        body: "Tracking goes live before spend does. Reports show cost per lead, cost per sale and revenue wherever we can see it, never just follower counts.",
      },
      {
        title: "Both sides of the Arabian Sea",
        body: "We market to Keralites at home and across the GCC, with separate audiences, timing and creative for each. It all runs from one team, in one account you own. A study abroad consultancy that sells to both can keep every enquiry in Xale CRM with its campaign attached, and Xale's page for Kerala sets out what to look for in a CRM here.",
        // Xale platform release (links.md "Locations"): xale.in's own page for Kerala
        link: { text: "Xale's page for Kerala", href: "https://www.xale.in/locations/kerala" },
      },
    ],
    // Places with a named real project only (Big Deals, Calicut · Defzen and Shine On, Kochi · Kuruva, Wayanad)
    areas: ["Calicut", "Kochi", "Wayanad"],
    // AI video: Ynad Mount Resort's labelled AI film (Wayanad) is the Kerala proof (AI SEO plan §4, release 16;
    // whether the resort it shows is the real property is FOUNDER-CHECKLIST R16-18). SEO, the eighth card (release
    // 16 review: eight cards fill two rows of four, where seven left one alone): Clarix's and ReelsBuddy's Kerala
    // rankings, seen on Google (their case studies)
    services: [
      "performance-marketing",
      "social-media-marketing",
      "branding",
      "web-development",
      "crm-development",
      "video-production",
      "ai-video-production",
      "seo",
    ],
    industries: ["real-estate", "healthcare", "education", "jewellery", "restaurants-cafes", "retail-ecommerce"],
    faqs: [
      {
        question: "Where is Marketlube based in Kerala?",
        answer:
          "Our office is at 1414, 4th Floor, Phase 1, HiLITE Business Park, Calicut (Kozhikode). We serve brands across Kerala: clients in Malabar usually visit us, and we travel to Kochi, Thrissur and Trivandrum for kick-offs, shoots and quarterly reviews.",
      },
      {
        // A12's own question, kept this short (SpiderWorks plan 24a-3; the watch line in posts.md §W1); Google's
        // "Do you need an SEO?" page (last updated 5 Jun 2026, re-read 10 Oct 2026): "No one can guarantee a #1 ranking on Google."
        question: "How do you choose a digital marketing agency in Kerala?",
        answer:
          "Ask each agency for named work in your industry, with its figures and where each figure comes from, such as an ad account's own count or a dated ranking check. Ask who will run your account day to day, how you'll see cost per lead and cost per sale, and whether the ad accounts, pages and data stay in your name. Be wary of guaranteed rankings or fixed results: Google's own advice is that no one can guarantee a #1 ranking. Our checklist of questions to ask an agency covers the rest.",
        link: { text: "checklist of questions to ask an agency", href: "/blog/how-to-choose-digital-marketing-agency" },
        informational: true,
      },
      {
        question: "Do you create Malayalam content?",
        answer:
          "Yes. We produce scripts, captions, ad copy and voice-overs in Malayalam, English or a mix of both, depending on who you sell to. We test languages against each other in live campaigns rather than guessing, because the right language can change your cost per lead noticeably.",
      },
      {
        question: "How much should a Kerala business budget for digital marketing?",
        answer:
          "Plan two lines: media and management. Most lead-generation campaigns in Kerala need at least ₹50,000 a month in ad spend to give Meta and Google enough data to optimise. Our management fee is a flat monthly retainer based on scope, never a percentage of spend, and branding, websites and CRMs are quoted as fixed-price projects. Our Kerala cost guide breaks both lines down.",
        link: { text: "Kerala cost guide", href: "/blog/digital-marketing-cost-kerala" },
        informational: true,
      },
      {
        question: "What do real estate ads in Kerala need to include?",
        answer:
          "K-RERA requires registered projects to show the RERA registration number, the authority's website address and the project's QR code on every advertisement, from newspapers, brochures and hoardings to websites and social media posts. We build all three into property creatives from the first draft.",
        informational: true,
      },
      {
        question: "Can you reach Keralites living in the Gulf?",
        answer:
          "Yes, and for many Kerala businesses that's where a big share of buyers live. We run separate campaigns for non-resident Keralites in the UAE, Saudi Arabia, Qatar, Oman, Bahrain and Kuwait, scheduled for Gulf hours and weighted towards the months families fly home: the summer school holidays and December.",
      },
    ],
    hasOffice: true,
    // the office address in the first FAQ answer: 1414, 4th Floor, Phase 1 (founder, 8 Oct 2026; live with push 20b, 12:30 IST)
    // RELEASE_DAY (push 24a, SpiderWorks plan 24a-3): the intro names Bosq, Clarix Education and Ynad Mount Resort beside their
    // places and carries the "company in Kerala" phrase once (tracker K111); the meta with Clarix and Bosq; the choosing FAQ (linking A12)
    // and the cost guide in the budget FAQ; the why-us link to the Calicut web page; the rail leads with the client case studies.
    // The Xale platform release (12 Oct 2026): two why-us notes link xale.in's Kozhikode and Kerala pages. `updated`
    // stays where it was on all six market pages: a sentence written to carry a link is not a substantial change
    // (Riyadh and Qatar got the same kind of sentence and carry no date at all)
    updated: "2026-10-10",
  },

  /* ———————————————————————— Kochi (wave 2) ———————————————————————— */
  {
    slug: "digital-marketing-agency-kochi",
    city: "Kochi",
    region: "Kerala",
    country: "India",
    markets: ["kerala"],
    keyword: "digital marketing agency Kochi",
    title: "Digital Marketing Agency in Kochi (Cochin)",
    metaDescription:
      "Digital marketing agency for Kochi and Ernakulam brands. We handle Meta and Google ads, local SEO, branding and reels from Calicut, with on-site Kochi shoots.",
    h1: "Digital marketing agency in Kochi & Ernakulam",
    tagline: "Kochi. Metro pace.",
    summary:
      "Marketlube is a digital marketing agency serving Kochi (Cochin) and Ernakulam from our office in Calicut. We run ads, local SEO, branding and video for Kochi brands, travel down for kick-offs and shoots, and build campaigns sharp enough for the most crowded feed in Kerala.",
    intro:
      "Kochi is where Kerala does business. Many of the state's biggest retailers, builders, hospitals and hotel groups are based here or spend heavily here, which makes Ernakulam's Instagram feed and Google results the most contested in Kerala. Standing out in Kochi takes sharper creative and cleaner targeting than anywhere else in the state.\n\nIt's also a city of distinct audiences a few kilometres apart: young IT professionals who compare everything online and reply in English, shoppers who come in from across central Kerala, visitors, and established families. One citywide campaign usually wastes money on at least half of them.\n\nWe're a Calicut team a few hours up the coast, and we're upfront about it. Strategy calls, creative reviews and day-to-day work run over Google Meet and WhatsApp; kick-offs, shoots and quarterly reviews happen in Kochi, in person. Our Kochi work includes Defzen Projects, an architecture, interiors and contracting firm whose Instagram we built around texture, craft and honest talk about budgets.\n\nWorking from outside the city has one real advantage: we plan Kochi campaigns alongside audiences in the rest of Kerala and the Gulf. When a Kochi brand is ready to open in Thrissur or Kottayam, or to sell to Malayalis in Dubai, the tracking, creative system and learnings are already in place.",
    local: [
      {
        title: "Carnival, Biennale, monsoon",
        body: "Kochi's year runs from Onam sales in August–September to Christmas and the Cochin Carnival at New Year. In Biennale years, art tourism stretches from December into March. The monsoon slows outdoor shoots and tourism but lifts delivery, e-commerce and indoor retail, so we shift ad weight and shoot dates with it.",
      },
      {
        title: "The busiest auction in Kerala",
        body: "More advertisers chase the same Ernakulam audience than anywhere else in the state, so auctions here tend to cost more than in Calicut or Kannur. The fix is rarely a bigger budget: it's tighter radius targeting, stronger first-three-second hooks, and landing pages that load fast on a phone in a Metro coach.",
      },
      {
        title: "English-first, Manglish-friendly",
        body: "Kochi's urban audiences tend to take English and mixed Manglish hooks in their stride, while family and property buyers still trust Malayalam. LinkedIn earns its place for IT companies and B2B brands, Google Search for clinics and services, and Instagram Reels for almost everyone else.",
      },
    ],
    whyUs: [
      {
        title: "Close enough to show up",
        body: "Calicut to Kochi is a morning on the train. We're there for kick-offs, shoots, launches and quarterly reviews, and on WhatsApp the rest of the week.",
      },
      {
        title: "Calicut overheads",
        body: "Our costs are Calicut's, not a Kochi high-rise's, so more of what you spend goes into media, production and testing instead of rent.",
      },
      {
        title: "Search and social, one plan",
        body: "SEO, Google Ads and Meta run from a single plan, so a Kochi buyer who watches your reel on Monday finds you again when they search on Friday. Education consultants and study abroad teams in Kochi can keep those enquiries in Xale CRM, built by the team behind Marketlube: Xale's Kochi page is written for them.",
        // Xale platform release (links.md "Locations"): xale.in's own page for Kochi
        link: { text: "Xale's Kochi page", href: "https://www.xale.in/locations/kochi" },
      },
      // Xale platform release (12 Oct 2026; rule 7): accounts, domains, hosting, files and a website stay the client's;
      // a system sits in a Xale workspace in the client's name, and no line promises its source code. The founder's
      // report carries its label: the page's first use
      {
        title: "Everything in your name",
        body: "Ad accounts, pixels, domains, hosting, files and your website stay registered to your business. A system we build on Xale (reported by our team) sits in a workspace in your company's name, with your data and configuration yours to export at any time. If we ever part ways, you keep what is yours.",
      },
    ],
    areas: [],
    services: [
      "performance-marketing",
      "seo",
      "social-media-marketing",
      "branding",
      "video-production",
      "web-development",
    ],
    industries: [
      "real-estate",
      "construction-interiors",
      "healthcare",
      "education",
      "hotels-tourism",
      "retail-ecommerce",
    ],
    faqs: [
      {
        question: "Do you have an office in Kochi?",
        answer:
          "No. Our office is in Calicut, at HiLITE Business Park. We serve Kochi clients from there, run weekly work over Google Meet and WhatsApp, and travel to Kochi for kick-offs, shoots, launches and quarterly reviews.",
      },
      {
        question: "Why hire a Calicut agency for a Kochi brand?",
        answer:
          "Because what matters is whether your campaigns make money, not the agency's postcode. You get strategy, design, video, web and media buying in one team, Malayalam and English creative, and reach into the Gulf's Malayali audience. Our overheads also leave more of your budget for media.",
      },
      {
        question: "Can you shoot in Kochi?",
        answer:
          "Yes. We plan shoots in batches, so a day or two in Kochi produces a month or more of reels, product films and photography and travel doesn't eat the budget. The location can be your showroom, site, office or clinic.",
      },
      {
        question: "Do you do local SEO for Kochi businesses?",
        answer:
          "Yes. For a Kochi business that means Google Business Profile optimisation, a review strategy, technical SEO and one clear page for each service you sell, never a page for each neighbourhood. For clinics, builders and service businesses in Ernakulam, local search can become one of the cheapest sources of high-intent enquiries once it's set up properly.",
      },
      {
        question: "How much should a Kochi business spend on ads?",
        answer:
          "For lead generation, plan at least ₹50,000 a month in media, and more for categories like real estate, hospitals and higher education where Kochi's auctions are busiest. Our management fee is a flat monthly retainer, never a percentage of your spend.",
        informational: true,
      },
    ],
    hasOffice: false,
    // Needs 3 Kochi projects with a verified client location (3 tagged Kochi/Ernakulam today, unconfirmed)
    gate: "local-proof",
    // RELEASE_DAY (push 24a): the place lists out (SpiderWorks plan 24a-2; PRACTICES §1.2 and §12).
    // The Xale platform release (12 Oct 2026): a why-us note links xale.in's Kochi page; `updated` stays (see Kerala)
    updated: "2026-10-10",
  },

  /* ———————————————————————— Dubai & the UAE ———————————————————————— */
  {
    slug: "digital-marketing-agency-dubai",
    city: "Dubai",
    region: "Dubai",
    country: "UAE",
    markets: ["uae"],
    keyword: "digital marketing agency in Dubai for Indian brands",
    // 51 characters: used as an absolute title (no suffix)
    title: "Digital Marketing Agency in Dubai for Indian Brands",
    metaDescription:
      "Digital marketing agency in Dubai for Indian brands entering the UAE, run from Calicut on UAE hours. Our UAE work includes ZAJEL, a Dubai courier. Let's talk.",
    h1: "Digital marketing agency in Dubai for Indian brands",
    tagline: "Loud city. Clear brand.",
    summary:
      "Marketlube is a digital marketing agency for Indian and Kerala brands entering or selling in Dubai and the UAE, run from our office in Calicut, Kerala, which is about four hours' flight away and 90 minutes ahead. We have no Dubai office: we plan campaigns around Ramadan, Eid and the Dubai Shopping Festival, and can fly in for kick-offs and shoots when a project needs it.",
    intro:
      "Few feeds anywhere are as crowded as Dubai's. Every brand is premium, every launch has a light show, and your customer scrolls past a dozen polished ads before breakfast. Budget alone doesn't cut through here. A clear idea does, made well and shown to the right slice of a very mixed city.\n\nAnd it is a mixed city. Emirati families, Arab expats, South Asian professionals, Western residents and millions of visitors share the same malls but not the same language, platforms or price sensitivity. Abu Dhabi leans more Emirati, more Arabic and closer to government; Sharjah is family-first and more conservative, with many residents commuting into Dubai. We plan audiences by emirate, language and nationality before we design a single ad.\n\nWe do this from Calicut, and we don't pretend otherwise. There's no Dubai address on this page because we don't have one. What we have is a full team for strategy, design, video, web and media buying. The team works on UAE hours a four-hour flight away, with travel built into every engagement for kick-offs, shoots and launches.\n\nOur UAE work includes the customs portal and app we designed for ZAJEL, a Dubai courier, and the new website we built for it. For Tea Today, a Gulf tea café brand, we designed a bilingual English–Arabic identity and its packaging, and for Tailor on Wheels, a doorstep tailoring service, a social campaign. We can also help Indian and Kerala brands enter the UAE: restaurants, jewellers, textile and FMCG names whose first Gulf customers already know them from home.",
    // The engagement model: rendered as H2s on this page (LocationPage ENGAGEMENT_H2)
    local: [
      {
        title: "How do we work on Dubai time?",
        body: "Calicut runs 90 minutes ahead of Dubai, so our working day overlaps yours almost completely: a 10 am call in Business Bay is 11:30 am in Calicut. Weekly calls and WhatsApp carry the day-to-day, and we can fly in for kick-offs, shoots and launches when a project needs it. Outsourcing software work to India from the UAE runs on the same overlap: agree the hours in writing.",
        // C24, the UAE outsourcing guide (wave 2 plan §8.2, SEO-V2 §5.2 #12): plain text until its day (LinkedText)
        link: { text: "Outsourcing software work to India from the UAE", href: "/blog/outsource-software-development-india-uae" },
      },
      {
        title: "Which permits do UAE campaigns need?",
        body: "Since 1 February 2026, anyone publishing paid or unpaid ads on social media from the UAE needs a UAE Media Council Advertiser Permit, and every Dubai property ad needs a Trakheesi permit number. We check permits before we brief a creator or ship a property creative. Creative runs in English, with Malayalam versions when the buyer is from Kerala, across Instagram, TikTok, Snapchat, LinkedIn and Google.",
        // the off-plan guide's "What must every Dubai property ad carry?" (SEO-V2 §5.1 #8d)
        link: { text: "every Dubai property ad", href: "/blog/real-estate-lead-generation-dubai" },
      },
      {
        title: "What does it cost in dirhams?",
        body: "UAE media costs more per impression than India, so every dirham has to earn its place. As planning ranges: at least AED 5,000 a month in ad spend for most lead or sales campaigns, paid from your own ad account; brand identities typically AED 8,000–25,000; websites typically AED 8,000–30,000. Because our team is in Kerala, the management retainer reflects Calicut costs rather than Dubai rents.",
        // the UAE launch playbook's 90-day budget (SEO-V2 §5.2 #12). A14 (Ramadan) waits: it belongs in
        // the "Planned around UAE seasons" reason, and the whyUs notes don't render links (LocationPage)
        link: { text: "at least AED 5,000 a month in ad spend", href: "/blog/indian-brands-launch-uae" },
      },
    ],
    whyUs: [
      {
        title: "No borrowed Dubai address",
        body: "We're a Calicut team serving the UAE remotely, and we say so on page one. You get that honesty up front, and a team that flies in when being in the room matters.",
      },
      {
        title: "Planned around UAE seasons",
        body: "Ramadan, expected to begin around 8 February in 2027, moves viewing late into the night, and Eid brings the year's heaviest gifting. UAE National Day on 2 December runs straight into the Dubai Shopping Festival, early December to mid-January. We book shoots and approvals weeks ahead of each.",
      },
      {
        title: "Bilingual by design",
        body: "Identities and layouts are designed for English and Arabic side by side, like Tea Today's, not mirrored at the end.",
      },
      {
        title: "The India–UAE bridge",
        body: "For Indian brands entering the UAE, we already know your home audience, and the Indian diaspora customers in the UAE who'll be your first buyers. For education consultants and admissions teams in Dubai, Abu Dhabi and Sharjah, see Xale's UAE page: Xale CRM is built by the team behind Marketlube.",
        // Xale platform release (links.md "Locations"): xale.in's own page for the UAE
        link: { text: "Xale's UAE page", href: "https://www.xale.in/locations/uae" },
      },
    ],
    areas: [],
    // Only services and industries with a named UAE project: Tea Today (branding,
    // packaging; café brand), Tailor on Wheels (social; tailoring service) and the
    // labelled AI films for ZAJEL and Tailor on Wheels (AI video, release 16). Push 25
    // (IT plan §5.12 and §17.4.12; keywords.md C12): ZAJEL's website (web), customs
    // portal (software), app and portal design (UI/UX) and IT support, as links, never
    // H2s (rule 4: Dubai service intents belong to marketlube.ae)
    services: [
      "branding",
      "packaging-design",
      "social-media-marketing",
      "ai-video-production",
      "web-development",
      "custom-software-development",
      "ui-ux-design",
      "it-support",
    ],
    industries: ["restaurants-cafes", "fashion-textiles"],
    faqs: [
      {
        question: "Do you have an office in Dubai?",
        answer:
          "No. Our only office is in Calicut, Kerala. UAE clients get a dedicated team working UAE business hours, weekly calls, and visits to Dubai for kick-offs, shoots and launches when a project needs them.",
      },
      // push 25 (IT plan §17.4.12; D63): only what each client's pages already publish. Panashi in its own words
      // (panashi.ae, read 9 Oct 2026: "an end to end Self Service kiosk machine solution provider based in Dubai,
      // UAE"); our work for it is never described, and it is never IT proof or counted toward a gate. A pitch answer,
      // so no FAQPage markup
      {
        question: "Which UAE companies have you worked with?",
        answer:
          "ZAJEL, a Dubai courier: we designed its customs portal and app, supporting their development, and designed and built its new website. Tailor on Wheels, for a social campaign and an AI film. And Panashi, a Dubai self-service kiosk company. We have no Dubai office: we work UAE hours from Calicut.",
        link: { text: "ZAJEL, a Dubai courier", href: "/case-studies/zajel" },
      },
      {
        question: "Why work with a Kerala agency instead of a Dubai agency?",
        answer:
          "Three practical reasons: one team handles strategy, creative, video, web and ads without hand-offs; our retainers reflect Kerala costs rather than Dubai overheads; and we understand the Indian and Malayali customers who make up a large share of UAE buyers. What we don't offer is a local office. If daily face-to-face meetings matter most to you, we'll say so honestly. For AI work, from AI films to agents and CRMs, see our AI-first agency page.",
        // founder, 27 Oct 2026: the AI-first agency page's inbound links
        link: { text: "our AI-first agency page", href: "/ai-first-agency" },
      },
      {
        question: "Do you handle Arabic design?",
        answer:
          "Yes. We design in English and Arabic side by side, including Arabic wordmarks like the one we designed for Tea Today. Right-to-left layouts are designed properly from the start, not mirrored at the last minute.",
      },
      {
        question: "Do influencers in the UAE need a licence?",
        answer:
          "Yes. From 1 February 2026, anyone publishing paid or unpaid advertising content on social media from within the UAE needs an Advertiser Permit from the UAE Media Council, and visiting creators must work through licensed UAE agencies. Fines run up to AED 1 million, so we check permits before we brief any creator.",
        informational: true,
      },
      {
        question: "What does digital marketing in Dubai cost with you?",
        answer:
          "Management is a flat monthly retainer based on scope, kept separate from ad spend, which you pay to Meta, Google or TikTok directly. For most UAE campaigns we suggest starting at AED 5,000 a month in media. Branding, websites and e-commerce builds are quoted as fixed-price projects.",
        informational: true,
      },
    ],
    hasOffice: false,
    // RELEASE_DAY (push 25): web, software, UI/UX and IT support in the services list; the UAE clients FAQ.
    // The Xale platform release (12 Oct 2026): a why-us note links xale.in's UAE page; `updated` stays (see Kerala)
    updated: "2026-10-09",
  },

  /* ———————————————————————— GCC (six markets) ———————————————————————— */
  {
    slug: "digital-marketing-agency-gcc",
    city: "GCC",
    region: "Gulf",
    country: "Middle East",
    markets: ["uae", "ksa", "qatar", "oman", "bahrain", "kuwait"],
    keyword: "digital marketing agency GCC",
    title: "Digital Marketing Agency for GCC Brands",
    metaDescription:
      "GCC digital marketing agency for brands in all six Gulf markets: ads, social, branding, video and websites, with work for ZAJEL and Tagus Global. Let's talk.",
    h1: "Digital marketing agency for GCC & Middle East brands",
    tagline: "Six markets. One team.",
    summary:
      "Marketlube is a digital marketing agency for brands across the GCC (the UAE, Saudi Arabia, Qatar, Oman, Bahrain and Kuwait), run from our office in Calicut, Kerala. We build one strategy with market-by-market creative, budgets and calendars, and can travel in for kick-offs and shoots when a project needs it.",
    intro:
      "The GCC looks like one market on a slide and behaves like six on a media plan. The six countries share Ramadan, Eid, a love of video and a habit of closing deals on WhatsApp, but they differ in size, dialect, platforms, rules and what a customer will pay. A campaign that flies in Dubai can stall in Riyadh, and a Kuwaiti viewer can hear a Dubai voice-over from the first word.\n\nThe UAE is the region's most international market: English and Arabic, dozens of nationalities and the fiercest competition. Saudi Arabia, the largest, is Arabic-first, young, heavy on Snapchat and TikTok, and changing fast under Vision 2030. Qatar is small, affluent and dense, where reputation travels quickly. Oman is calmer and more traditional, with Muscat and Salalah's Khareef season as its peaks. Bahrain is compact and business-friendly, and Kuwait is a high-spending, Instagram- and Snapchat-literate market with a strong local voice of its own.\n\nWe serve all six from Calicut, and we're clear about it: no Gulf offices, one office in Kerala, and travel for the moments that need people in the room. The whole region runs 90 minutes to two and a half hours behind us, so our working day overlaps yours almost entirely.\n\nOur Gulf work so far includes the customs portal and app we designed for ZAJEL, a Dubai courier, and its new website, plus master brand guidelines for Tagus Global, a Saudi group. There's also Tea Today's English–Arabic identity and packaging, Tailor on Wheels' UAE social campaign and a social launch for Blaze Electromechanical, an MEP contractor in Doha. We also run Gulf campaigns for Kerala brands whose customers live across the GCC. For some of them, that's a large share of their buyers.",
    local: [
      {
        title: "One region, six calendars",
        body: "Ramadan (expected to begin around 8 February in 2027) and the two Eids move every market at once. National days don't: Saudi Arabia on 23 September (Founding Day on 22 February), Oman on 20–21 November, the UAE on 2 December, Bahrain on 16 December, Qatar on 18 December and Kuwait on 25–26 February. Add White Friday, DSF and Riyadh Season, and somewhere is always peaking.",
      },
      {
        title: "Pegged currencies, split budgets",
        body: "The dirham, both riyals, the Omani rial and the Bahraini dinar are pegged to the US dollar, and the Kuwaiti dinar tracks a basket, so budgets hold steady month to month. We plan media per country instead of one GCC pot the biggest market quietly swallows. For the UAE, Saudi Arabia and Qatar, a country's media budget usually starts at around 5,000 a month in local currency.",
      },
      {
        title: "Platforms and permissions",
        body: "Snapchat and TikTok carry unusual weight in Saudi Arabia and Kuwait, X still drives Saudi conversation, LinkedIn matters for B2B in the UAE and Qatar, and WhatsApp closes deals everywhere. Rules differ too: the UAE needs a Media Council Advertiser Permit for social advertisers, Saudi Arabia a Mawthooq licence for paid creators, and Qatar a ministry licence before any promotion runs.",
      },
    ],
    whyUs: [
      {
        title: "One idea, local cuts",
        body: "A single strategy and brand system, then market-specific hooks, offers and budgets for each country, not one ad copied six ways.",
      },
      {
        title: "Straight about where we are",
        body: "Our team is in Calicut. We serve the Gulf remotely, overlap your working day almost entirely, and can fly in for kick-offs, shoots and launches when a project needs it.",
      },
      {
        title: "Rules checked before launch",
        body: "Creator permits, promotion licences and property-ad requirements sit on our launch checklist, not on a list your legal team discovers later.",
      },
      {
        title: "Reach in both directions",
        body: "Gulf brands with South Asian customers, and Indian brands with Gulf customers, get both sides of the Arabian Sea planned in one account. Study abroad consultancies and admissions desks in Qatar, Oman, Kuwait and Bahrain can run their enquiries on Xale CRM, built by the team behind Marketlube: Xale's Gulf page covers all four.",
        // Xale platform release (links.md "Locations"): xale.in's own page for the Gulf
        link: { text: "Xale's Gulf page", href: "https://www.xale.in/locations/gulf" },
      },
    ],
    areas: [],
    // push 25 (IT plan §5.12 and §17.4.12): web design and development and custom software join, with ZAJEL as the
    // proof (its website, and the customs portal we designed); links, never H2s (rule 4)
    services: [
      "performance-marketing",
      "social-media-marketing",
      "branding",
      "packaging-design",
      "video-production",
      "ecommerce-development",
      "web-development",
      "custom-software-development",
    ],
    industries: [
      "restaurants-cafes",
      "fmcg-food-brands",
      "construction-interiors",
      "retail-ecommerce",
      "real-estate",
      "fashion-textiles",
    ],
    faqs: [
      {
        question: "Which GCC countries do you work in?",
        answer:
          "All six: the United Arab Emirates, Saudi Arabia, Qatar, Oman, Bahrain and Kuwait. There are dedicated pages for Dubai, Riyadh and Qatar, and we run campaigns in Oman, Bahrain and Kuwait from the same Calicut team.",
      },
      {
        question: "Do you have offices in the Gulf?",
        answer:
          "No. Marketlube has one office, at HiLITE Business Park in Calicut, Kerala. We don't list Gulf addresses we don't have. For multi-country work we plan trips around whichever market needs people on the ground that quarter, usually for a launch or a batch of shoots.",
      },
      {
        question: "Can one campaign cover the whole GCC?",
        answer:
          "One strategy can; one set of ads rarely should. We build a shared brand idea, then cut creative, language and offers per country with separate budgets, so Saudi Arabia's scale or the UAE's competition doesn't swallow smaller markets like Bahrain or Oman.",
      },
      {
        question: "Do you produce Arabic content for Gulf audiences?",
        answer:
          "Our Arabic work so far is design: bilingual identities and wordmarks like Tea Today's. For campaigns we plan the hooks and formats for each market and set your Arabic copy properly in the creative. For expat audiences we add English and Malayalam versions.",
      },
      {
        question: "What does GCC digital marketing cost?",
        answer:
          "Management is a flat monthly retainer based on scope, and media is paid straight to the platforms from your own ad accounts. As a planning range, allow around 5,000 a month in local currency (AED, SAR or QAR) per major market for paid social or search, and smaller test budgets for Bahrain or Oman.",
        informational: true,
      },
    ],
    hasOffice: false,
    // RELEASE_DAY (push 25): web design and development and custom software in the services list.
    // The Xale platform release (12 Oct 2026): a why-us note links xale.in's Gulf page; `updated` stays (see Kerala)
    updated: "2026-10-09",
  },

  /* ———————————————————————— Riyadh / Saudi Arabia (wave 2) ———————————————————————— */
  {
    slug: "digital-marketing-agency-riyadh",
    city: "Riyadh",
    region: "Riyadh Province",
    country: "Saudi Arabia",
    markets: ["ksa"],
    keyword: "digital marketing agency Riyadh",
    title: "Digital Marketing Agency in Riyadh, KSA",
    metaDescription:
      "Digital marketing agency for Riyadh and Saudi brands: Snapchat, TikTok and Google ads for Arabic-first audiences, branding and video, run from Kerala.",
    h1: "Digital marketing agency in Riyadh, Saudi Arabia",
    tagline: "Riyadh. Arabic first.",
    summary:
      "Marketlube is a digital marketing agency for Riyadh and Saudi brands, run from our office in Calicut, Kerala, two and a half hours ahead of Riyadh. We plan Snapchat, TikTok, Instagram and Google campaigns for Arabic-first audiences, time them around Ramadan, Founding Day and National Day, and can fly in for kick-offs and shoots when a project needs it.",
    intro:
      "Few capitals are changing as fast as Riyadh. Vision 2030 has pulled regional headquarters, entertainment, tourism and a wave of new retail and F&B brands into the city, and the audience they're all chasing is young, mobile-first and fluent in video. Marketing here rewards speed and a steady supply of good creative, and it punishes anything that feels translated.\n\nArabic comes first. Saudi audiences expect copy and voice-over in a natural Saudi register, not Egyptian or Levantine Arabic and not a stiff translation of an English ad. English still matters for B2B, for the expat workforce and for companies setting up regional headquarters, but the hook, the humour and the trust signals should be built in Arabic from the start.\n\nPlatform habits differ from India and even from the UAE. Snapchat is part of daily life for a huge share of Saudis, TikTok is where trends start, and X remains the place for news and debate. E-commerce runs through Salla and Zid storefronts, Noon and Amazon.sa, with mada cards and instalment options like Tabby and Tamara at checkout, so the path from a Snap ad to a paid order has to be short.\n\nWe serve Saudi clients from Calicut: no Riyadh office, and no pretending otherwise. The team works Riyadh hours for most of its day, can travel in for kick-offs and shoots when a project needs it, and brings the same process behind our Gulf work so far, including master brand guidelines for Tagus Global, a Saudi group, Tea Today's bilingual identity for the Gulf and Blaze Electromechanical's social launch in Doha.",
    local: [
      {
        title: "A year of big moments",
        body: "Ramadan, which should start around 8 February in 2027, is the biggest media month, with viewing moving to after iftar and deep into the night. Founding Day (22 February) and National Day (23 September) call for green, pride-led creative handled with care. Riyadh Season fills the cooler months from autumn into spring, and White Friday and 11.11 drive November e-commerce.",
      },
      {
        title: "Vertical first, in riyals",
        body: "Saudi campaigns should be built for a vertical screen first: Snapchat and TikTok cuts and Instagram Reels, then search to catch the demand they create. These platforms burn through creative fast, so we plan fresh batches of hooks every month. Budgets run in riyals, usually from SAR 5,000 a month in media for a first campaign.",
      },
      {
        title: "Licensed creators only",
        body: "Anyone paid to advertise on social media in Saudi Arabia needs a Mawthooq licence from the General Authority for Media Regulation (formerly GCAM). It costs about SAR 15,000 for three years. We check licences before briefing any creator, and keep dress, family and religious references within Saudi norms.",
      },
    ],
    whyUs: [
      {
        title: "Planned for Arabic first",
        body: "Hooks, formats and on-screen text are planned for an Arabic-first audience from the brief, not adapted from an English ad at the end.",
      },
      {
        title: "No rented address",
        body: "Our office is in Calicut, two and a half hours ahead of Riyadh. We run daily work remotely and can fly in for kick-offs, shoots and launches when a project needs it, rather than rent an address we'd never staff. Education consultants in Riyadh, Jeddah and Dammam have a page of their own on xale.in: Xale's Saudi Arabia page, for the CRM built by the team behind Marketlube.",
        // Xale platform release (links.md "Locations"): xale.in's own page for Saudi Arabia
        link: { text: "Xale's Saudi Arabia page", href: "https://www.xale.in/locations/saudi-arabia" },
      },
      {
        title: "Creative at Saudi speed",
        body: "Design, motion and video work side by side, so a new batch of Snapchat and TikTok cuts moves from idea to live in days, not weeks.",
      },
      {
        title: "Right-to-left, done right",
        body: "Websites, apps and storefronts are designed for Arabic and right-to-left from the first wireframe, with English as a clean second language.",
      },
    ],
    areas: [],
    services: [
      "social-media-marketing",
      "performance-marketing",
      "video-production",
      "branding",
      "ecommerce-development",
      "ui-ux-design",
    ],
    industries: [
      "restaurants-cafes",
      "retail-ecommerce",
      "beauty-wellness",
      "fmcg-food-brands",
      "real-estate",
      "automotive",
    ],
    faqs: [
      {
        question: "Do you have an office in Riyadh?",
        answer:
          "No, and we won't invent one. Our only office is in Calicut, Kerala; Saudi work runs remotely on Riyadh hours, with visits for kick-offs, shoots and launches. If a project needs a Saudi-registered vendor, as some government work does, we'll tell you at the start.",
      },
      {
        question: "Which platforms work best in Saudi Arabia?",
        answer:
          "Usually Snapchat and TikTok for reach and discovery, Instagram for brand and community, Google Search and YouTube for intent, and X for news-led or B2B conversation. The mix depends on your audience and category. A Riyadh café and a B2B software firm should look nothing alike on a media plan.",
        informational: true,
      },
      {
        question: "Do Saudi influencers need a licence?",
        answer:
          "Yes. Individuals who earn money from advertising on social media need a Mawthooq licence, issued by the General Authority for Media Regulation (formerly GCAM). We only brief licensed creators and keep licence details on file for every campaign.",
        informational: true,
      },
      {
        question: "Can you build Arabic websites and online stores?",
        answer:
          "Yes. We design bilingual Arabic–English websites and storefronts with right-to-left layouts from the first wireframe, whether the store runs on Shopify, a custom build or a Saudi platform like Salla or Zid, with mada and instalment payments planned into checkout.",
      },
      {
        question: "What budget do Riyadh campaigns need?",
        answer:
          "As a planning range, start from around SAR 5,000 a month in media for a first campaign, paid directly from your own ad accounts, plus a flat monthly management retainer. Production for Ramadan or National Day is quoted separately so it can be booked months ahead.",
        informational: true,
      },
    ],
    hasOffice: false,
    // No Saudi proof yet: noindex until ≥3 projects with a verified Saudi client location
    gate: "local-proof",
  },

  /* ———————————————————————— Qatar / Doha (wave 2) ———————————————————————— */
  {
    slug: "digital-marketing-agency-qatar",
    city: "Qatar",
    region: "Doha",
    country: "Qatar",
    markets: ["qatar"],
    keyword: "digital marketing agency Qatar",
    title: "Digital Marketing Agency in Qatar (Doha)",
    metaDescription:
      "Digital marketing agency for Qatar and Doha brands: social, ads, branding and video from the Kerala team behind Blaze Electromechanical's Instagram launch.",
    h1: "Digital marketing agency in Doha, Qatar",
    tagline: "Qatar. Word travels.",
    summary:
      "Marketlube is a digital marketing agency for Qatar and Doha brands, run from our office in Calicut, Kerala, two and a half hours ahead of Doha. We handle social, paid media, branding and video, and can travel in for kick-offs and shoots when a project needs it. Our work in Doha includes the Instagram launch for Blaze Electromechanical.",
    intro:
      "Qatar is a small market in the best and hardest sense. Around three million people, most of them in and around Doha, means a well-made campaign can reach nearly everyone who matters, and a careless one gets noticed by all of them too. First impressions travel fast in a city where contractors, clinics and cafés all know each other.\n\nThe audience is layered. Qatari nationals are a minority with outsized influence and high expectations of Arabic content. Alongside them live large South Asian, Arab, Filipino and Western communities, including a big Malayali one. Each is on slightly different platforms, in different languages, at different price points. Lusail and The Pearl, Al Sadd and Al Waab, the Industrial Area and Al Wakrah behave almost like separate markets.\n\nMuch of Qatar's economy runs business to business: MEP and facilities contractors, engineering firms, suppliers and consultants that grew with the World Cup build-out and now compete for a steadier pipeline. That's where our Qatar work started. We built Blaze Electromechanical's Instagram from its first post, explaining HVAC, fire-fighting and cabling services one clear post at a time.\n\nWe serve Qatar from Calicut, with no Doha office and no pretence of one. The team works Doha hours for most of its day, can fly in for kick-offs and shoots when a project needs it, and pairs Arabic creative for Qatari and Arab audiences with Malayalam and English reach into the country's Keralite community.",
    local: [
      {
        title: "Winter is the season",
        body: "Qatar's marketing year peaks in the cooler months: National Day on 18 December, a packed events calendar from November to March, and National Sport Day in February. Ramadan (from about 8 February in 2027) and Eid move everything, while summer thins Doha out as residents travel, so July and August get leaner always-on budgets.",
      },
      {
        title: "Frequency over reach",
        body: "In a market this size, audiences saturate quickly. We cap frequency, rotate creative often and lean on LinkedIn, Google Search and WhatsApp for B2B buyers, who rarely buy from a Reel. Budgets are planned in riyals, usually from QAR 5,000 a month in media for a first campaign.",
      },
      {
        title: "Licences before offers",
        body: "Discounts and promotions in Qatar need a licence from the Ministry of Commerce and Industry before they run, and billboards and vehicle ads need their own advertising licence. We build that lead time into every sale calendar and design Arabic and English versions side by side, so both are ready the day approval lands.",
      },
    ],
    whyUs: [
      {
        title: "Proof in Doha",
        body: "Our Qatar work includes Blaze Electromechanical's social launch, a structured grid that explains technical services to facility managers and property owners.",
      },
      {
        title: "B2B that reads simply",
        body: "Contractors, suppliers and consultants get one clear promise per post, plus LinkedIn and search campaigns aimed at the people who sign purchase orders.",
      },
      {
        title: "Your Keralite audience",
        body: "Many Qatar businesses sell to or employ Malayalis. Malayalam is our team's first language, so that audience gets copy that sounds like home, not a translation. A study abroad consultancy or an admissions desk in Doha can run on Xale CRM, built by the team behind Marketlube: Xale's page for Qatar and its neighbours has the detail.",
        // Xale platform release (links.md "Locations"): xale.in's own page for the Gulf (Qatar, Oman, Kuwait, Bahrain)
        link: { text: "Xale's page for Qatar and its neighbours", href: "https://www.xale.in/locations/gulf" },
      },
      {
        title: "Remote, with a return ticket",
        body: "We're in Calicut, two and a half hours ahead of Doha. Daily work runs over calls and WhatsApp; kick-offs, shoots and launches happen in person.",
      },
    ],
    areas: [],
    services: [
      "social-media-marketing",
      "performance-marketing",
      "branding",
      "web-development",
      "video-production",
    ],
    industries: [
      "construction-interiors",
      "real-estate",
      "hotels-tourism",
      "restaurants-cafes",
      "healthcare",
      "retail-ecommerce",
    ],
    faqs: [
      {
        question: "Do you have an office in Qatar?",
        answer:
          "No. We work from our office in Calicut, Kerala, and fly to Doha when a kick-off, shoot or launch needs us in the room. Doha is two and a half hours behind us, so calls fit comfortably into your working morning.",
      },
      {
        question: "Have you worked with Qatar businesses before?",
        answer:
          "Yes. We built the Instagram presence for Blaze Electromechanical Company, a Doha contractor offering HVAC, MEP, fire-fighting and IT cabling services. We started from the very first post and set up a template system its team can keep using.",
      },
      {
        question: "Do we need a licence to run a sale in Qatar?",
        answer:
          "Yes. Businesses need a licence from the Ministry of Commerce and Industry before offering discounts or promotions, and billboard or vehicle ads need an advertising licence of their own. We plan campaign timelines so approvals are in hand before the creative goes live.",
        informational: true,
      },
      {
        question: "Which platforms work best in Qatar?",
        answer:
          "Instagram and Snapchat for consumer brands, TikTok for younger audiences, LinkedIn and Google Search for B2B, and WhatsApp for almost every conversation that leads to a sale. For expat audiences we add Facebook and YouTube, often in Malayalam, Hindi or English.",
        informational: true,
      },
      {
        question: "What should a Qatar business budget for digital marketing?",
        answer:
          "As a planning range, allow from around QAR 5,000 a month in media for a first paid campaign, paid directly from your own ad accounts, plus a flat monthly management retainer. Organic social without a media budget is also an option for B2B firms starting out.",
        informational: true,
      },
    ],
    hasOffice: false,
    // Blaze Electromechanical + 2 more verified Doha projects needed (SEO-KEYWORDS §1.5)
    gate: "local-proof",
  },
];

export function getLocation(slug: string) {
  return locations.find((l) => l.slug === slug);
}
