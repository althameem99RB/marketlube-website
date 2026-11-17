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
 * Pillars without a Calicut page say "Calicut, Kerala"; web, branding and
 * SEO (which get Calicut pages) stay Kerala-only. Push 25 (IT plan §17.8,
 * SEO-KEYWORDS §0 rule 2): software left that list, because the Calicut
 * software page left the plan, so the software pillar and the new ERP page
 * carry "Calicut, Kerala" too. Only the
 * kicker's words changed: the poster word (`tagline`) and the capsule are
 * as before, so the hero design is unchanged.
 * `relatedIndustries` = industries where we have real proof for the service
 * (projects, case and brand studies, credited AI films; rechecked 1 Oct 2026);
 * a gated (noindex) industry stays in the data but isn't linked (ServiceWork).
 * FAQ `informational: true` = FAQPage markup (ranges, timelines,
 * regulations, neutral comparisons only; never a pitch).
 * Price ranges in FAQs are planning ranges — confirm before launch.
 * Push 25 (IT plan §15 and §17.4): the nine IT pages print our own "from"
 * prices, every figure built from src/content/prices.ts through the helpers
 * below (the SEO lint fails any "from ₹…" figure that isn't in that file),
 * and an answer that states our prices is a pitch, so it carries no
 * `informational` flag (Critic, proof 15). `priceIds` names the rows each
 * page prints and offers in its JSON-LD. AI video carries no price (quoted
 * per brief). SaaS explainer videos carry the first fixed pack price on a
 * service page (founder, 4 Oct 2026), held in `pricing`: the home FAQ's
 * typical starting points and the cost FAQs here are ranges, this is a
 * pack price. Every sentence that names it is built from those numbers
 * (src/lib/price.ts), so a price change is one edit. Terms the founder
 * hasn't set (length, formats, rounds of changes, delivery dates, tax,
 * music licences, file handover) are "agreed in your brief", never invented.
 * Release 16 (4 Oct 2026) added SaaS explainer videos (Brand) and AI
 * automation (Build): 16 services. Push 25 (IT plan §5.7, D55) added custom
 * ERP development (Build): 17 services (site.ts's "Services" stat with it).
 * One home per proof (IT plan §5, rule 1): each build is told in full on one
 * page and named in one plain sentence elsewhere (the AI page tells Xale's
 * telecaller and the AI receptionist we have in place for Skymark
 * Education; the ERP page ReelsBuddy's ERP, our accounting software's
 * modules and the quotation and invoice module; the app page the three app
 * builds; the software page ZAJEL's customs portal and Clarix's CMS).
 * Xale as the platform (12 Oct 2026; docs/research/xale-platform-2026-10-12:
 * plan.md 4.2 and 4.7, narrative.md 3.1 to 3.5 and 3.8, links.md): every
 * CRM, ERP, AI build, portal and app is made on the Xale platform, so the
 * CRM, ERP, software, app and AI pages say so in the deck's words. What
 * xale.in publishes about Xale is said in its words, with a link ("as
 * xale.in describes it"); what only the founder has said (we build on Xale;
 * our team built Xale's CRM and builds ERP and HR modules on the same
 * platform; portals and apps use it as the backend; the four products run
 * on it) carries "reported by our team".
 * Two ways to pay (the founder, 13 Oct 2026: "Pricing keep to what xale
 * says"): one fee for the build (the prices as before), or a subscription
 * on one of Xale's own plans, said in xale.in/pricing's words with no
 * figure of ours or of Xale's (prices.ts SUBSCRIPTION_LINE, then
 * ENTERPRISE_LINE: enterprise deployment and pricing on request). The
 * per-user price of 12 Oct 2026 is withdrawn with every sum built on it.
 * Hosting and security (the founder, 13 Oct 2026): Xale is hosted on Amazon
 * Web Services (AWS), as our team reports; how it keeps a workspace is said
 * in xale.in/platform's words (read 13 Oct 2026), each page in its own
 * sentences, in the FAQ that already answers who owns the data. Never a
 * guarantee ("the aim is zero downtime" at most), never a region or a city,
 * and who at Xale can see data only as xale.in says it.
 * Xale's own plan prices are never printed, nothing is promised about
 * source code (rule 7: OWNERSHIP below), and no timeline is printed beyond
 * the ones prices.ts holds (the founder has not confirmed shorter ones).
 * Titles, H1s, question H2s, FAQ questions, slugs and `updated` dates did
 * not change (rule 5).
 * Links to xale.in: literal https://www.xale.in/... addresses from
 * xale.in's sitemap (scripts/data/xale-urls.txt), one per target on a page
 * and at most eight in a page's body (scripts/lib/xale-lint.mjs). Each page
 * that names Xale as what we build on links the story's home once
 * (PLATFORM_CHAPTER); an intro takes no link, so that link sits in an FAQ.
 */
import type { PriceId } from "@/content/prices";
import { ENTERPRISE_LINE, getPrice, SUBSCRIPTION_LINE, TAX_LINE } from "@/content/prices";
import { getCaseStudy } from "@/content/case-studies";
import type { SampleArt, Service, ServicePricing } from "@/content/types";
import { aed, fromLine, gulfFigure, inr, lakh, priceIn } from "@/lib/price";

/* ———————— push 25: the IT price list in the copy (src/content/prices.ts, the one source) ———————— */

/** A price's rupee figure as the copy says it: "₹60,000", "₹1.2 lakh", "₹2 lakh" */
const rs = (id: PriceId) => lakh(getPrice(id).from.inr);
/** Its Gulf figure, the same number in AED, QAR and SAR: "AED 8,000" */
const gulf = (id: PriceId) => aed(getPrice(id).from.aed);
/** The Gulf figure without its currency, for a list that named it once ("AED 1,500, 2,500 …") */
const gulfNum = (id: PriceId) => gulfFigure(getPrice(id).from.aed);
/** A monthly plan in rupees: "₹3,000 a month" */
const rsMonth = (id: PriceId) => priceIn(id, "in");
/** A monthly plan's Gulf figure: "AED 500 a month" */
const gulfMonth = (id: PriceId) => priceIn(id, "ae");
/** A per-page or per-user add-on in rupees: "₹5,000" */
const rsExtra = (id: PriceId) => inr(getPrice(id).extra?.inr ?? 0);
/** The base price plus `n` add-ons in rupees (15 pages = 8 in the base + 7 more): "₹95,000" */
const rsWith = (id: PriceId, n: number) => {
  const p = getPrice(id);
  return inr(p.from.inr + n * (p.extra?.inr ?? 0));
};
/**
 * The tax line every cost FAQ carries beside its prices (IT plan §15.1, item 2: "Tax line everywhere a price
 * shows"; prices.ts TAX_LINE): "Prices are before GST (18%) in India and before VAT where it applies in the Gulf."
 */
const TAX = `Prices are ${TAX_LINE}.`;

/* ———————— Xale as the platform (12 Oct 2026): the second way to pay, the ownership line, the story's home ———————— */

/**
 * The second way to pay for a build (the founder, 13 Oct 2026: "Pricing keep to what xale says, also for enterprise
 * custom deployement and enterprise pricing on request is also available."), as two sentences from prices.ts: "As a
 * subscription, it runs on one of Xale's own plans: priced per workspace, with every feature included and no
 * per-user licence, as Xale's pricing page lists them. Enterprise custom deployment and enterprise pricing are
 * available on request." No figure, ours or Xale's: xale.in/pricing is the one source of Xale's plan prices. The
 * answer that prints it links "Xale's pricing page" to that page, once on its page (the CRM, ERP and AI cost answers).
 */
const SUBSCRIPTION_WAY = `${SUBSCRIPTION_LINE} ${ENTERPRISE_LINE}`;
/** The one link that sentence carries, on the words it prints */
const XALE_PRICING_LINK = { text: "Xale's pricing page", href: "https://www.xale.in/pricing" };
/**
 * Where a system's hosting location is asked for (the founder's decision C, 13 Oct 2026): never a city or a region
 * for the Xale platform, word for word wherever a page answers it
 */
const HOSTING_LOCATION = "If your contract needs the hosting location in writing, ask and we get it from Xale.";
/**
 * Who owns what (plan.md rule 7, the founder's decision 2 of 12 Oct 2026), word for word wherever a page answers
 * it. No promise about source code: the platform is Xale Private Limited's.
 */
const OWNERSHIP =
  "Everything in it is customisable: fields, pipelines, roles, modules, automations and reports. Your data and your configuration are yours, exportable any time, in a workspace in your company's name.";
/** The one home of the platform story (plan.md 4.1): the chapter on the Xale case study */
const PLATFORM_CHAPTER = "/case-studies/xale#built-on-xale";

/**
 * The caption every sample screen carries (IT plan §17.6; Critic, proof 1, 2 and 18), as
 * src/components/art/SampleScreen.tsx's SAMPLE_CAPTION: the lint fails a sample figure without it
 */
const SAMPLE_CAPTION = "Sample screen with made-up data, designed for this page. Not a client's system, and not one of our own products.";

/** A labelled sample screen in public/samples (rendered from scripts/sample-screens, never shipped as HTML) */
const sample = (file: string, rest: Omit<SampleArt, "src" | "caption">): SampleArt => ({
  src: `/samples/${file}`,
  caption: SAMPLE_CAPTION,
  ...rest,
});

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

/**
 * Drillshore Academy's course enquiries as its case study prints them (its word tile: DRILLSHORE_ADS.enquiries,
 * Meta's count; push 24a, SpiderWorks plan 24a-8), read from the case study, never typed here, so a change to the
 * constant (D51a) changes the performance page's meta in the same edit; seo-lint re-measures its length every build
 */
const DRILLSHORE_ENQUIRIES = getCaseStudy("drillshore-academy")!.word.big;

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
    metaDescription: `Performance marketing agency in Calicut, Kerala: ads tracked to leads, like Drillshore Academy's ${DRILLSHORE_ENQUIRIES} course enquiries on Meta (Meta's count). Talk to us.`,
    h1: "Performance marketing agency in Calicut, Kerala",
    // push 24b (SpiderWorks plan 24b-1): the buyer question over the deliverables (Included.tsx)
    includedTitle: "What does a performance marketing agency in Kerala run for you?",
    summary:
      "Marketlube is a performance marketing agency in Calicut, Kerala, running Meta, Google and YouTube ads for brands across India, the UAE and the wider GCC. Every campaign is tracked to leads and revenue, not impressions, and budget only scales once the numbers prove it.",
    intro:
      "Your ads are live and the dashboard says reach is up. Sales are flat. If you can't say what a customer costs and what they're worth, you don't have a marketing channel. You have a monthly expense.\n\nWe fix measurement before we touch budget: pixel plus Conversions API, GA4 events and CRM feedback wired end to end. Then we run structured creative tests across Meta and Google Ads, kill losers inside a week and move money to what produces revenue. For businesses that sell in conversation, click-to-WhatsApp ads send buyers straight into a chat your team can track.\n\nThe same discipline works on both sides of the Arabian Sea. Kerala and Indian brands buy in rupees; Dubai and GCC brands buy in dirhams and riyals, around Ramadan and DSF peaks. Different auctions and different creative, but one numbers-first playbook.",
    deliverables: [
      // Xale platform (links.md, the performance row): an offer, in "can"; Xale's part in xale.in's words ("credits each
      // ad set and ad", xale.in/meta-lead-ads-crm, read 12 Oct 2026)
      {
        title: "Meta ads",
        body: "Facebook and Instagram campaigns from prospecting to retargeting, across lead forms, catalogue ads and Reels placements. Leads from those forms can land in Xale with the campaign attached, each one credited to its ad set and ad, as Xale's Meta Lead Ads page describes it.",
        link: { text: "Xale's Meta Lead Ads page", href: "https://www.xale.in/meta-lead-ads-crm" },
      },
      { title: "Google & YouTube ads", body: "Search, Performance Max and YouTube built on intent keywords, clean negatives and conversion-based bidding." },
      // "every chat on the lead": xale.in/whatsapp-crm's own H1, read 12 Oct 2026
      {
        title: "Click-to-WhatsApp funnels",
        body: "Ads that open a WhatsApp chat routed into your CRM, because WhatsApp is where Kerala and Gulf buyers actually reply. In Xale's WhatsApp CRM, every chat sits on the lead it belongs to, as xale.in describes it.",
        link: { text: "Xale's WhatsApp CRM", href: "https://www.xale.in/whatsapp-crm" },
      },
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
      // 27 Oct 2026: the AI marketing page and the AI campaign management post (AF wave G)
      {
        question: "Do you use AI to run campaigns?",
        answer: "Yes, with people in charge. Meta's Advantage+ and Google's AI Max and Performance Max find buyers and test variations, our AI films keep the creative fresh, and our team owns the offer, the budget, the exclusions and the checks. How we split the work is in our post on AI campaign management, and the rest of our AI marketing is on its own page.",
        links: [
          { text: "our post on AI campaign management", href: "/blog/ai-campaign-management" },
          { text: "AI marketing", href: "/ai-marketing-agency" },
        ],
      },
      { question: "How much should I spend on ads?", answer: "In India, plan at least ₹50,000 a month in media so the algorithm has enough data to optimise; in the UAE and wider GCC, AED 5,000+. Below that, campaigns rarely leave the learning phase and every result is noise.", informational: true },
      { question: "How do you charge?", answer: "A flat monthly retainer based on scope. It's never a percentage of spend, so we have no incentive to inflate your budget. Ad spend is billed to you directly, and the ad accounts, pixels and data stay in your own business manager." },
      { question: "How fast will I see results?", answer: "Tracking and first tests go live in week one or two. Expect a clear read on cost per lead within 30 days and stable, scalable numbers by day 60–90.", informational: true },
      { question: "Are you a Google Ads agency or a Meta ads agency?", answer: "Both, and we don't pick the channel first. Google Ads captures people already searching; Meta creates demand among people who aren't yet. Most Kerala businesses need both, weighted by what the first 30 days of data say." },
      { question: "Do you run performance marketing in Dubai and Saudi Arabia?", answer: "Yes. We run Gulf campaigns from Calicut, with market-specific creative, AED and SAR budgets, and seasonal plans around Ramadan, Eid and the Dubai Shopping Festival." },
      { question: "What are click-to-WhatsApp ads?", answer: "Facebook and Instagram ads whose button opens a WhatsApp chat with your business instead of a form. They suit considered purchases such as property, education, clinics and cars, where buyers want to ask before they commit. We pair them with a CRM so no chat goes unanswered or untracked.", informational: true },
    ],
    relatedIndustries: ["education", "real-estate", "construction-interiors"],
    art: { type: "media", key: "performanceDash" },
    // RELEASE_DAY (push 24a, SpiderWorks plan 24a-8; D53m): Drillshore Academy leads the proof (looks.ts, service-meta),
    // and the meta quotes its course enquiries in Meta's count, read from the case study (CONSENT-REGISTER §1 and §10)
    // RELEASE_DAY (push 24b, 24b-1): the question heading
    updated: "2026-10-11",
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
    // push 24b (SpiderWorks plan 24b-1): the buyer question over the deliverables (Included.tsx)
    includedTitle: "What does a social media marketing agency in Kerala take off your hands?",
    summary:
      "Marketlube is a social media marketing agency in Calicut, Kerala, planning, producing and managing Instagram, Facebook, LinkedIn and YouTube content for brands across India and the Gulf. Strategy, reels, design, captions and community management come from one team, measured by saves, shares and enquiries rather than likes.",
    intro:
      "Posting every day and still hearing nothing back? Most brand feeds fail the same way: content made to fill a calendar, not to make anyone stop, save or send a message. Followers creep up; enquiries don't.\n\nWe start with what your buyers actually search, save and share, then build a monthly calendar around a few repeatable formats: reels first, carousels for depth, stories for conversion. Every post is designed, written and edited in Calicut, captioned in English or Malayalam as the audience needs, and published on a rhythm the algorithm rewards.\n\nSocial is where Kerala shops, Dubai restaurants and GCC service brands get judged before anyone calls. We run the community side too, from comments and DMs to creator and influencer collaborations. And we report on what moved enquiries, so the feed earns its budget.",
    deliverables: [
      { title: "Social strategy", body: "Audience, content pillars, formats and tone of voice written down, so every post has a job before it's made." },
      { title: "Monthly content calendar", body: "Posts, reels and stories planned 30 days ahead and approved by you in one sitting." },
      { title: "Reels production", body: "Scripted, shot and edited short-form video built for the first three seconds, which decide reach." },
      { title: "Design & copywriting", body: "Carousels, statics and captions in your brand system, in English or Malayalam." },
      // Xale platform (links.md, the social row): an offer, in "can", and only for chats that move to WhatsApp (xale.in
      // lists no Instagram or Facebook inbox, read 12 Oct 2026)
      {
        title: "Community management",
        body: "Comments and DMs answered in business hours, with sales enquiries handed to your team or CRM. Once an enquiry moves to WhatsApp, the chat can sit on its lead in Xale's WhatsApp CRM.",
        link: { text: "Xale's WhatsApp CRM", href: "https://www.xale.in/whatsapp-crm" },
      },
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
    // push 24b (SpiderWorks plan 24b-8): each Calicut and Malabar client with the social scope and label its case study prints; Hiline's and Big Deals' reels never claimed as ours (D26f); names and scope only, no figures
    // (re-read 11 Oct 2026 in case-studies.ts: Skymark's "We make its video and social media creatives", Zealous's
    // "reels and creatives for its Instagram, and the Meta ads that put them in front of parents", word for word)
    localProof: {
      h2: "Which Calicut and Malabar brands have we handled social media for?",
      lead: "We're a social media marketing agency in Calicut, and these local brands are our published proof, each with the scope and labels its case study uses.",
      items: [
        { caseStudy: "clarix", place: "Kochi and Calicut", line: "Presenter-led Shorts and reels for its Instagram and YouTube, as reported by our team." },
        { caseStudy: "vona-school-of-design", place: "Kozhikode", line: "Video creatives for its Instagram and its Meta campaigns on Facebook and Instagram, as reported by our team." },
        { caseStudy: "skymark-education", place: "head office in Manjeri, Malappuram", line: "Its video and social media creatives, as reported by our team." },
        { caseStudy: "luxart-builders", place: "Calicut", line: "Instagram management, as reported by our team." },
        { caseStudy: "big-deals-realtors", place: "Kozhikode (Calicut)", line: "The Instagram feed we made, with listing templates and Malayalam posts; its reels are its own posts, never claimed as ours." },
        { caseStudy: "hiline-developers", place: "Kozhikode (Calicut)", line: "Ads and social media management, with Instagram at the centre, as reported by our team." },
        { caseStudy: "zealous-learning", place: "Kozhikode (Calicut)", line: "Reels and creatives for its Instagram, and the Meta ads that put them in front of parents, as reported by our team." },
      ],
    },
    relatedIndustries: ["education", "construction-interiors", "real-estate", "hotels-tourism", "fashion-textiles"],
    art: { type: "media", key: "evergreenFeed" },
    updated: "2026-10-11", // RELEASE_DAY (push 24b, 24b-1 and 24b-8): the question heading and the Calicut and Malabar section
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
      "SEO company in Kerala: Clarix Education's guide was #2 for “best bca colleges in kerala”, seen on Google from Kerala on 2 Oct 2026. Ask for an SEO audit.",
    h1: "SEO company in Kerala for Google & AI search",
    // push 24b (SpiderWorks plan 24b-1): the buyer question over the deliverables (Included.tsx)
    includedTitle: "What does an SEO company in Kerala actually do for you?",
    summary:
      "Marketlube is an SEO company in Calicut, Kerala, helping businesses across India and the Gulf rank on Google and get cited by AI answer engines such as ChatGPT, Gemini and Google's AI Overviews. Technical SEO, local SEO, content and generative engine optimization (GEO) run as one programme.",
    intro:
      "Your competitors show up when someone in Calicut searches for what you sell. You don't. Or you're on page two, which amounts to the same thing. And buyers now ask ChatGPT and Google's AI Overviews for recommendations, and those answers quote someone else.\n\nWe start with the technical floor: crawlability, Core Web Vitals, schema and a clean site architecture. Then local SEO (Google Business Profile, reviews and location pages that genuinely serve each area) and content built around the questions buyers actually type. For online stores, e-commerce SEO means category and product pages structured to rank, not just a blog.\n\nGenerative engine optimization (GEO) is the newest layer: answer-first pages, structured data and mentions across the web, so AI engines can understand and quote you accurately. It's the work good SEO has always needed, written for machines that summarise as well as the ones that rank.",
    deliverables: [
      { title: "Technical SEO audit", body: "A prioritised fix list covering crawl, indexation, Core Web Vitals, schema and redirects, then the fixes." },
      { title: "Local SEO & Google Business Profile", body: "Profile optimisation, categories, photos, a review flow and consistent NAP, so you win the map pack." },
      { title: "Keyword & content strategy", body: "Pages and articles mapped to buyer intent, with service, location and comparison queries first." },
      // Xale platform (links.md, the SEO row): xale.in as our Xale case study describes it ("llms.txt and llms-full.txt
      // summaries, a fact sheet written to be quoted"); the fact sheet is xale.in/xale-facts (in its sitemap). The
      // map's second target, xale.in/llms.txt, is not a sitemap page, so it is not linked
      {
        title: "GEO for AI answers",
        body: "Answer-first copy, structured data and entity signals that help ChatGPT, Gemini and AI Overviews cite you, as on xale.in, which publishes llms.txt summaries and a fact sheet written to be quoted.",
        link: { text: "a fact sheet written to be quoted", href: "https://www.xale.in/xale-facts" },
      },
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
      {
        question: "How do you choose an SEO company in Kerala?",
        answer:
          "Ask for rankings the company has reached for named clients, each with the search, the search engine and the date it was checked, and ask to see the page that ranks. Ask what changes in the first month, how results will be reported (enquiries and calls, not just traffic), and whether your website, Search Console and Business Profile stay in your name. Our checklist of questions to ask an agency covers the rest.",
        link: { text: "Our checklist of questions to ask an agency", href: "/blog/how-to-choose-digital-marketing-agency" },
        informational: true,
      },
    ],
    relatedIndustries: ["education"],
    art: { type: "media", key: "skymarkLaptop" },
    // RELEASE_DAY (push 24a, SpiderWorks plan 24a-6): the meta with Clarix's #2 on Google (its label, "Seen on Google from
    // Kerala · 2 Oct 2026"), the three dated Google rows on the proof card (ServiceWork) and the choosing FAQ (linking A12)
    // RELEASE_DAY (push 24b, 24b-1): the question heading
    updated: "2026-10-11",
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
      "Branding agency in Kerala: brand strategy, logos and identity systems for Kerala and Gulf brands, from Damascas in Kozhikode to Tagus Global. See the work.",
    h1: "Branding agency in Kerala for India & the Gulf",
    // push 24b (SpiderWorks plan 24b-1): the buyer question over the deliverables (Included.tsx)
    includedTitle: "What should a branding agency in Kerala hand over?",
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
      {
        question: "How do you choose a branding agency in Kerala?",
        answer:
          "Ask to see whole identity systems the agency has delivered, not single logos, and how they look on real products, signs and screens. Ask what research comes before the first design and how many directions you'll see. Our brand guidelines examples show what a full system covers.",
        link: { text: "brand guidelines examples", href: "/blog/brand-guidelines-examples" },
        informational: true,
      },
    ],
    relatedIndustries: ["restaurants-cafes", "education", "hotels-tourism", "automotive"],
    art: { type: "media", key: "kursiiHero" },
    // RELEASE_DAY (push 24a, SpiderWorks plan 24a-7): the meta names Damascas and Tagus Global (both shown on the page
    // by BrandStudiesStrip); the choosing FAQ linking C28, the brand guidelines examples
    // RELEASE_DAY (push 24b, 24b-1): the question heading
    updated: "2026-10-11",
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
      // 27 Oct 2026: motion graphics has its own page (it took "motion graphics company kerala" from this page's H3)
      {
        question: "Do you make motion graphics and explainer videos?",
        answer: "Yes. Logo animations, explainers, product walkthroughs and ad motion graphics have their own page, motion graphics; explainers made from a software product's own screens are on our SaaS explainer videos page.",
        links: [
          { text: "motion graphics", href: "/motion-graphics-company" },
          { text: "SaaS explainer videos", href: "/services/saas-explainer-videos" },
        ],
      },
      // 18 Nov 2026 (Search Console: /video-edits crawled, not indexed, linked from few pages): the client edits
      {
        question: "Can we see reels you've edited from a client's own footage?",
        answer: "Yes. Our video edits page plays client reels we cut from their own shoots, each graded, captioned and mixed, in full with sound.",
        link: { text: "video edits", href: "/video-edits" },
      },
      { question: "How much does video production cost in Kerala?", answer: "Monthly reel batches typically work out at ₹8,000–₹25,000 per finished reel. Product shoots start around ₹30,000 a day. Ad films usually range from ₹1.5 lakh to ₹6 lakh depending on cast, locations and post-production; Gulf productions are quoted per project in AED.", informational: true },
      { question: "Are you ad film makers or a reels agency?", answer: "Both, and the same team does both on purpose: ad films sharpen the craft, reels teach us what holds attention. Most Kerala brands need a hero film a year and a steady stream of reels, cut from the same shoots where possible." },
      { question: "Can you shoot in our factory, store or in Dubai?", answer: "We shoot on location in factories, showrooms, restaurants and resorts across Kerala, and in studio for tabletop product work. Dubai and GCC brands can ship products to Calicut for studio shoots; on-location Gulf shoots are scoped per project." },
      { question: "How long does a video take?", answer: "Reel batches usually go from shoot to first cuts within a few days. An ad film typically takes 3–5 weeks from brief to final delivery, most of it in pre-production, which is where good films are really made.", informational: true },
      { question: "Who owns the footage?", answer: "You own the final videos outright. Raw footage is archived and available on request, and talent and music rights are cleared for the platforms and duration agreed in the brief." },
      { question: "Do you add Malayalam or English subtitles?", answer: "Yes. We subtitle and version edits in English and Malayalam, and design captions to be legible on a phone with the sound off. That's how most social video is watched." },
    ],
    // push 24b (SpiderWorks plan 24b-7, D53a): each client's video work shown as its case study shows it; title, H1 and URL unchanged until the 1 Dec rule (L1); the page's one "video production company in Kerala"
    // Zealous (re-read 11 Oct 2026): its case study shows muted cuts of three reels our team made and never names a
    // reel Hook 1, 2 or 3 (which video was which isn't on file), so the line keeps the cuts and the hook test apart
    localProof: {
      h2: "Which video work have we made for Calicut and Malabar brands?",
      lead: "We're a video production company in Kerala with our office in Calicut. These are the Calicut and Malabar brands we've made video work for, each shown the way its case study shows it.",
      items: [
        { caseStudy: "bosq", place: "Kozhikode and Bengaluru", line: "Three vertical 3D product films for its office chairs, each playing in full with sound on the case study." },
        { caseStudy: "skymark-education", place: "head office in Manjeri, Malappuram", line: "Study-abroad reels and a conclave event film, shown as stills since the outage; 60+ video creatives a month, as reported by our team." },
        { caseStudy: "vona-school-of-design", place: "Kozhikode", line: "The two video ads of its 45-day Meta sprint, shown as muted cuts; our video work as reported by our team." },
        { caseStudy: "luxart-builders", place: "Calicut", line: "Walkthrough reels as muted previews; the video work as reported by our team." },
        { caseStudy: "big-deals-realtors", place: "Kozhikode (Calicut)", line: "Location shoots at the projects it sells, as reported by our team; its reels shown only as its own public posts." },
        { caseStudy: "clarix", place: "Kochi and Calicut", line: "Presenter-led Shorts and reels, as reported by our team, shown as covers from its YouTube channel." },
        { caseStudy: "zealous-learning", place: "Kozhikode (Calicut)", line: "Muted cuts of three reels our team made; in its hook test, the strongest of three hook videos brought 227 enquiries in its first month, at ₹36.74 each (Meta's count)." },
      ],
    },
    relatedIndustries: ["education", "real-estate", "construction-interiors", "fmcg-food-brands"],
    art: { type: "media", key: "videoKV" },
    updated: "2026-10-11", // RELEASE_DAY (push 24b, 24b-7): the Calicut and Malabar section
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
    // 27 Oct 2026 (founder: "post these ai videos to our website"): Tagus Global's three films for Saudi Arabia are
    // the first GCC work beyond the UAE, so the intro, a FAQ and the tools now name them and what they were made with;
    // 10 Nov 2026: a fourth Tagus film (vehicle relocation, from the client's script) joined them; 12 Nov 2026: a fifth
    // (Saudi Arabia to the world, from the storyboard the client selected)
    short: "AI ad, festive and product films, directed by people.",
    keyword: "AI video production company Kerala",
    title: "AI Video Production Company in Kerala & UAE",
    // 27 Oct 2026: Tagus Global (Saudi Arabia) in the meta in place of Ynad Mount Resort (its film stays in the gallery)
    metaDescription:
      "AI video production company in Kerala: AI films for ZAJEL in Dubai, Tagus Global in Saudi Arabia and Selvi Furniture, written and edited in Calicut. Let's talk.",
    h1: "AI video production company in Kerala & UAE",
    // push 24b (SpiderWorks plan 24b-1): the buyer question over the deliverables (Included.tsx)
    includedTitle: "Which films can an AI video production company in Kerala make for you?",
    summary:
      "Marketlube is an AI video production company in Calicut, Kerala, making ad films, festive and product films and reels with generative AI for brands across India and the UAE. Our video team writes, directs and edits every film, using AI for the scenes that would be slow or costly to shoot, and every film on our showcase is labelled AI-made.",
    intro:
      "Some films are too expensive to shoot and too important to skip. A sofa flown over the city by helicopter, a launch ad set in the monsoon, a story about a place you can't fly a crew to: that's where AI video earns its place.\n\nWe treat AI as a production tool, not a shortcut. Every film starts with a script and style frames you approve. Scenes are generated, reviewed and regenerated until they hold together, then our editors add voice, music, captions and your real brand assets. When your actual product, premises or people need to be on screen, we film them, or mix that footage with generated scenes.\n\nAmong the films on this page are ZAJEL's Dubai courier film “Every city has its rhythm”, Tailor on Wheels' Eid film “Once, she stitched” for the UAE, festive and product films for Selvi Furniture, and five films for Tagus Global, an international mover in Saudi Arabia, built from the client's own scripts and storyboard with a Saudi cast and its logo on every carton and truck. We're open about how they're made: every film on our showcase is labelled AI-made, and we follow each platform's rules on AI disclosure. You get the speed of AI video creation with the judgement of the team that makes our ad films and reels.",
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
    // the AI tools named are the ones on our Tagus Global films (credits on /ai-videos); the rest are categories
    tools: ["Higgsfield", "Kling", "Nano Banana Pro", "ElevenLabs", "Text-to-video", "Image-to-video", "AI upscaling", "Adobe Premiere Pro", "After Effects", "DaVinci Resolve"],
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
      // 27 Oct 2026: the UAE and Saudi question (a FAQ question is summary text, never a heading: the one-sentence rule holds)
      { question: "Do you make AI videos for companies in the UAE and Saudi Arabia?", answer: "Yes. ZAJEL's courier film for Dubai, Tailor on Wheels' Eid film for the UAE and Tagus Global's five films for Saudi Arabia were made by our team in Calicut, from a brief, a storyboard and the brand's own logo and assets, with reviews over WhatsApp and calls. Each film is cast and set for its market, so a Saudi brand's film shows Saudi people and places. How we run AI work for Gulf companies is on our AI-first agency page.", link: { text: "our AI-first agency page", href: "/ai-first-agency" } },
      { question: "How do you price an AI video?", answer: "Per brief. The price follows the film's length, the number of scenes, how many versions and formats you need, and whether real footage or a voice-over goes in. You get a written quote before anything starts." },
      { question: "Who owns the finished AI videos?", answer: "You own the final films we deliver. Music and fonts are licensed for the platforms and period agreed in the brief. Copyright law on AI-generated material is still evolving, so we keep scripts, prompts and project files on record." },
      // 18 Nov 2026 (Search Console): the two video pages beside this one, from the page their buyers start on
      {
        question: "Can you also edit footage we've shot, or make motion graphics?",
        answer: "Yes. Reels we cut from clients' own shoots are on our video edits page, and our motion graphics page covers logo animations, explainers and animated ads.",
        links: [
          { text: "video edits", href: "/video-edits" },
          { text: "motion graphics", href: "/motion-graphics-company" },
        ],
      },
    ],
    relatedIndustries: ["retail-ecommerce", "hotels-tourism", "fashion-textiles"],
    art: {
      type: "mock",
      variant: "video",
      brand: "AI Films",
      palette: ["#0b0d12", "#ffd23f", "#f1ece2"],
      headline: "Labelled as AI-made",
    },
    updated: "2026-10-27", // Tagus Global's films (push 24b, 24b-1 before)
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
    metaDescription: `SaaS explainer videos, three from ${PACK_INR}: short motion videos made in Calicut, Kerala from your product's own screens. Watch the 13 we made for Xale CRM.`,
    h1: "SaaS explainer video company in Calicut, Kerala",
    // push 24b (SpiderWorks plan 24b-1): the buyer question over the deliverables (Included.tsx)
    includedTitle: "What do you get from a SaaS explainer video company?",
    summary: `Marketlube is a SaaS explainer video company in Calicut, Kerala, making short motion videos from your software's own screens for ads, websites, sales decks and WhatsApp. A pack of three videos starts at ${PACK_INR}, or from ${PACK_AED} for companies in the UAE and GCC. The 13 videos we made for Xale CRM, built by the team behind Marketlube, play in full on this page.`,
    intro:
      "People don't buy software from a feature list. They buy it when they see it working, and a feed gives you a few seconds to show them.\n\nWe make short motion graphics videos from your product's own screens: animated explainer videos, product demo videos and launch videos for SaaS products, apps and AI tools. Each one takes a problem your buyer has, shows the feature that fixes it in your real interface, and ends on one step, such as booking a demo, starting a trial or messaging you on WhatsApp. Scripts, motion, voice-over and music are handled by one team in Calicut, and every video is cut for the place it will run, from a Meta feed to a sales follow-up.\n\nWe learned this on a product our own team built. Xale CRM, made for study abroad consultancies by the team behind Marketlube, needed videos a busy owner would watch to the end, so we made the 13 on this page: hook ads, feature explainers, two films on Xale AI, a one-minute product tour, and three films for colleges, upskilling academies and schools. As a growth partner, we judge a video by what happens after it's posted, which is why each one gets a single job and a single call to action. Software companies anywhere in India or the Gulf can run the whole job with us on calls and WhatsApp.",
    deliverables: [
      { title: "Hook ads", body: "Short ads that open on your buyer's problem and show the fix inside your product, cut for Meta, YouTube and LinkedIn." },
      { title: "Feature explainers", body: "One feature per video, shown working in your real interface, so a buyer gets it in a single watch." },
      // Xale platform (links.md, the SaaS videos row): the AI film pair links Xale's AI page, the tour links xale.in
      {
        title: "AI feature demos",
        body: "A question asked and the answer on screen: what your AI does, shown on demo data, as in our two films on Xale AI.",
        link: { text: "Xale AI", href: "https://www.xale.in/ai-crm" },
      },
      {
        title: "Product tours",
        body: "A walk through your app for your website, sales decks and demo follow-ups, like Xale's one-minute tour.",
        link: { text: "Xale", href: "https://www.xale.in" },
      },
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
        answer: "Each video's length is agreed in your brief before we start. For feeds and ads, 15 to 30 seconds usually works, and nine of the 13 Xale videos on this page run 15 to 33 seconds; the three for colleges, academies and schools run 40 to 43 seconds. Our SaaS explainer video examples show which length suits which placement.",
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
      // 18 Nov 2026 (Search Console: /motion-graphics-company linked from few pages)
      {
        question: "Do you make motion graphics for anything other than software?",
        answer: "Yes. Our motion graphics page covers logo animations, animated ads and explainers for products that aren't software.",
        link: { text: "motion graphics", href: "/motion-graphics-company" },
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
    updated: "2026-10-11", // RELEASE_DAY (push 24b, 24b-1)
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
    // Push 25 (IT plan §5.1 and §17.4.1; 24a-5's retitle, D53j, moved into push 25): "web design company kerala" is
    // the page's biggest search (1K to 10K a month in Kerala), so the title says it as people type it and the H1
    // keeps "website development company". Kerala only: Calicut has its own page (/web-design-company-calicut,
    // KEYWORDS §0 rule 2), so the intro says "in Kerala" too. The plan's condition (no top-20 position for "website
    // development company in kerala" or "website design company in kerala" on the build day) holds: the page was not
    // indexed on 8 Oct 2026, and Google's 9 Oct read shows marketlube.in nowhere on page 1 for "website development
    // company in kerala" (docs/research/it-services-2026-10-09/google-serp-2026-10-09), so the retitle ships.
    keyword: "web design company Kerala",
    title: "Web Design Company in Kerala",
    metaDescription: `Web design company in Kerala: fast, search-ready business websites from ${rs("web-site")}, like the site with its own CMS we built for Clarix Education. Talk to us.`,
    h1: "Web design and website development company in Kerala",
    // push 25 (Critic, SEO 2): the title already carries "web design company in Kerala", so the question doesn't
    includedTitle: "What does your website come with at launch?",
    summary: `Marketlube is a web design and website development company in Kerala, with our office in Calicut, building fast, search-ready websites for businesses across India and the GCC since 2022. Business websites start ${fromLine("web-site")}, and the code, content, domain and hosting are yours at launch.`,
    intro:
      "Your website is the one salesperson who works every hour, and right now it may be losing the deal. Slow on mobile, hard to update, invisible on Google, and asking visitors to fill in a form nobody answers.\n\nWe build websites around a single job: turning the right visitor into an enquiry. That means content structured around what buyers ask, pages that load in under two and a half seconds on a phone, technical SEO from day one, and call and WhatsApp buttons wired into analytics. As a web design company in Kerala, we design the pages around your buyers, on a custom build or a theme we customise properly. That is what custom website development means to us: pages designed for your buyers and built for your content, not a bought theme left as it came.\n\nWe build on Next.js when speed, scale and custom features matter, and on WordPress when your team needs to publish on its own. A website redesign keeps your hard-won rankings with proper redirects and content mapping. Kerala businesses, Dubai companies and Gulf-facing brands get the same thing: a site that's fast, findable and yours.",
    deliverables: [
      { title: "UX & web design", body: "Sitemap, wireframes and custom visual design for desktop and mobile, not a stretched template." },
      // push 25 (IT plan §17.4.1; SEO 9): the founder's "custom website development", with the build that proves it
      {
        title: "Custom website development",
        body: "Pages designed around your buyers and built on Next.js for speed, with a headless CMS your team can edit, like the site with its own CMS we built for Clarix Education.",
        link: { text: "the site with its own CMS we built for Clarix Education", href: "/case-studies/clarix" },
      },
      { title: "WordPress websites", body: "Custom WordPress builds with a clean editor, so your team can publish without breaking layouts." },
      { title: "Technical SEO built in", body: "Schema, metadata, sitemaps, Core Web Vitals and clean URLs from day one, not bolted on later." },
      { title: "Website redesign", body: "Redirect maps, content migration and ranking protection, so a new site doesn't reset your traffic." },
      // Xale platform (narrative.md 3.8, word for word: an offer, in "can"; nothing claims a client site does this
      // today). The link is the xale.in page that answers the sentence: its web forms, where "every enquiry lands in
      // your CRM as a lead with its source" (xale.in/web-forms-crm, read 12 Oct 2026)
      {
        title: "Analytics & lead capture",
        body: "GA4 events, call and WhatsApp tracking, and forms that route straight to email or your CRM. Every enquiry a site or store we build brings in can land in Xale with its campaign attached, so the leads your ads win never leak after the click.",
        link: { text: "land in Xale with its campaign attached", href: "https://www.xale.in/web-forms-crm" },
      },
      // wave 3 (plan §6.4 item 5; KEYWORDS §1.2 "website maintenance / AMC"); push 25: the care plan's price from
      // prices.ts (care-web). Its "hour of small edits" waits for G27o (Critic, proof 12)
      {
        title: "Website care and maintenance",
        body: `An annual maintenance contract (AMC) for updates, security patches, backups, uptime checks and small content changes, from ${rsMonth("care-web")} billed yearly, with the scope agreed in writing for your site.`,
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
      // push 25 (IT plan §17.4.1; Critic, SEO 2 and proof 15): our own prices, opened by this page's own cost driver
      // (layouts and content). A pitch answer, so no FAQPage markup
      {
        question: "What does a website cost with Marketlube?",
        answer: `The number of page layouts and how much content we write or shoot move a website's price more than anything else. A custom-designed business website starts from ${rs("web-site")} for up to 8 pages, and each extra page from ${rsExtra("web-site")}, so 15 pages start from ${rsWith("web-site", 7)}. A custom Next.js build with a headless CMS starts from ${rs("web-nextjs")} for up to 15 pages. In the UAE the same sites start from ${gulf("web-site")} and ${gulf("web-nextjs")} (the same figure in QAR or SAR). Prices are before GST or VAT, and hosting and the domain are billed at cost, in your name. Every starting price is on our pricing page.`,
        link: { text: "our pricing page", href: "/pricing" },
      },
      { question: "Should we build on Next.js or WordPress?", answer: "WordPress suits content-heavy sites where your team publishes often and wants familiar tools. Next.js suits sites where speed, custom features or scale matter, paired with a headless CMS for editing. We recommend one based on your team and goals, not our preference.", informational: true },
      { question: "How long does it take to build a website?", answer: "Most business websites take 4–8 weeks from signed scope to launch. The biggest variable is content: projects move fastest when copy and photos are ready, or when we write and shoot them for you.", informational: true },
      { question: "Will a website redesign hurt our Google rankings?", answer: "Not if it's done properly. We crawl your current site, map every URL that earns traffic or links, set up 301 redirects and keep proven content, then monitor Search Console after launch." },
      { question: "Do we own the website?", answer: "Yes. The code, content, domain and hosting accounts are in your name. No lock-in and no proprietary builder, so any competent developer can take it over." },
      // wave 3 (plan §6.4 item 4, §11 Q4): zajel.com is live and English only (read 7 Oct 2026), and our published Arabic
      // work is design, so this no longer promises Arabic (right-to-left) builds. Push 25: UAE hours and the Gulf price
      {
        question: "Do you build websites for Dubai and GCC companies?",
        answer: `Yes. We designed and built zajel.com for ZAJEL, a Dubai courier, with a page for every service and shipment tracking in its first screen. The site is in English today. We work UAE hours from our Calicut office, 90 minutes ahead of the UAE, and websites for UAE companies start from ${gulf("web-site")}. Our Arabic work so far is design, such as Tea Today's bilingual identity, so if you need an Arabic version we'll scope the right-to-left layout and a native Arabic writer with you before we quote. What a site needs differs by country, so each has its own page: websites for the UAE, for Saudi Arabia, for Qatar, for Kuwait, for Bahrain and for Oman. Our concept builds are working homepages for fictional Gulf brands that you can open live, and some have an Arabic version too.`,
        link: { text: "We designed and built zajel.com", href: "/case-studies/zajel" },
        // the Gulf country web pages and the concept builds (27 Oct 2026)
        links: [
          { text: "websites for the UAE", href: "/website-development-company-dubai" },
          { text: "for Saudi Arabia", href: "/website-development-company-saudi-arabia" },
          { text: "for Qatar", href: "/website-development-company-qatar" },
          { text: "for Kuwait", href: "/website-development-company-kuwait" },
          { text: "for Bahrain", href: "/website-development-company-bahrain" },
          { text: "for Oman", href: "/website-development-company-oman" },
          { text: "concept builds", href: "/projects" },
        ],
      },
      // the industry website pages (28 Oct 2026); a "Do you" question, so no markup
      {
        question: "Do you build websites for my industry?",
        answer:
          "Very likely. Each of these industries has its own page, with what the site has to do, the pages we usually build, a concept build you can open live and the starting price: car rental firms, colleges, schools, coaching centres, construction companies, real estate developers and brokers, restaurants and cafés, hotels and resorts, clinics, jewellers, law firms, gyms, travel agencies and Ayurveda centres. If yours is not on the list, we start the same way: with what your customers need to find, book or ask before they call.",
        links: [
          { text: "car rental firms", href: "/car-rental-website-design" },
          { text: "colleges", href: "/college-website-design" },
          { text: "schools", href: "/school-website-design" },
          { text: "coaching centres", href: "/coaching-centre-website-design" },
          { text: "construction companies", href: "/construction-website-design" },
          { text: "real estate developers and brokers", href: "/real-estate-website-design" },
          { text: "restaurants and cafés", href: "/restaurant-website-design" },
          { text: "hotels and resorts", href: "/hotel-website-design" },
          { text: "clinics", href: "/clinic-website-design" },
          { text: "jewellers", href: "/jewellery-website-design" },
          { text: "law firms", href: "/law-firm-website-design" },
          { text: "gyms", href: "/gym-website-design" },
          { text: "travel agencies", href: "/travel-agency-website-design" },
          { text: "Ayurveda centres", href: "/ayurveda-website-design" },
        ],
      },
      // push 25: the care plan's price (care-web); a "Do you" question, so no markup. "Up to an hour of small edits a
      // month" waits for G27o (Critic, proof 12)
      {
        question: "Do you offer website maintenance (AMC) after launch?",
        answer: `Yes, if you want it. Our website care plan starts from ${rsMonth("care-web")}, billed yearly (${gulfMonth("care-web")} in the UAE), and covers updates, security patches, backups and uptime checks, with small content changes agreed in writing for your site. Hosting, the domain and paid plugin renewals are billed by the providers in your name. If your team would rather run the site, we train them and hand it over.`,
      },
      // push 25 (24a-5): the choosing question the Kerala results page asks; neutral, so FAQPage
      {
        question: "How do you choose a web design company in Kerala?",
        answer:
          "Open sites the company has built and check them on your phone: how fast they load, whether the forms reach a person, and whether the pages answer what buyers ask before they call. Then ask who will design and who will build, and how the site will be found on Google once it's live.",
        informational: true,
      },
      // push 25 (serp-kerala §5): the founder's "custom website development", answered for both routes
      {
        question: "Do you build custom websites or start from a template?",
        answer:
          "Both, and we'll tell you which fits. A custom website suits a brand that needs its own layouts, speed and features; a theme we customise properly suits a smaller budget or a quick launch. Either way, the code, content, domain and hosting are in your name.",
        informational: true,
      },
    ],
    relatedIndustries: ["education", "real-estate", "construction-interiors", "automotive"],
    art: { type: "media", key: "hilineLaptop" },
    // push 25 (IT plan §17.4.1): the prices this page prints (its cost and AMC FAQs, the capsule, the meta description)
    // and offers in its JSON-LD
    priceIds: ["web-site", "web-nextjs", "care-web"],
    // RELEASE_DAY (push 25): retitled "Web Design Company in Kerala", the question H2, our prices in the capsule, the care
    // deliverable and the cost, Gulf and AMC FAQs, the custom website deliverable, two new FAQs
    updated: "2026-10-09",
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
    // push 25 (IT plan §5.3; 24a-9's draft): one proof point, Furnixr's store, in the meta
    metaDescription:
      "E-commerce website development company in Calicut, Kerala: Shopify and WooCommerce stores built to sell, like Furnixr's Shopify furniture store. Get a quote.",
    h1: "E-commerce website development company in Calicut, Kerala",
    // push 25 (Critic, SEO 2): the H1 already carries the place, so the question asks what a buyer needs ready
    includedTitle: "What's set up before your store takes its first order?",
    summary:
      "Marketlube builds e-commerce websites from Calicut, Kerala, for D2C and retail brands selling across India and the GCC. We design and develop Shopify, WooCommerce and headless Next.js stores with payments, shipping, tracking and product feeds set up, ready for ads on day one.",
    intro:
      "A store that looks good but loses people at checkout is a leaking bucket, and every rupee you spend on ads pours into it. Slow product pages, surprise shipping costs, no COD, a five-step checkout: each one quietly kills conversion.\n\nWe design stores around the buying journey: product pages that answer the questions a shop assistant would, collections that make browsing easy, and a checkout with UPI, cards, COD and wallets, the payment options Indian buyers expect. As a Shopify development company in Kerala we build custom or carefully customised themes, never a template left as it came; for brands that need full control, we build on WooCommerce or headless Next.js.\n\nSelling to Dubai and the GCC adds its own layer: AED and SAR pricing, Tabby and Tamara instalments, cross-border shipping and VAT-ready invoices, and an Arabic storefront where your market needs one, scoped with a native Arabic writer before we quote. We plan for both markets from the start, and wire GA4 e-commerce events and Meta Conversions API before launch so your ads optimise to real purchases.",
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
      // push 25 (IT plan §17.4.2; Critic, SEO 2, SEO 4 and proof 15): was "How much does an e-commerce website cost in
      // Kerala?", a market question A2 owns. Our prices, opened by this service's own cost driver; no FAQPage markup
      {
        question: "What does an online store cost with us?",
        answer: `Your catalogue and payments set the price: how many products we load, and which gateways, COD rules and couriers we connect. A Shopify store starts from ${rs("store-shopify")} and a custom store on WooCommerce or a headless build from ${rs("store-custom")}, with up to 50 products set up from your sheet. In the UAE they start from ${gulf("store-shopify")} and ${gulf("store-custom")} (the same figure in QAR or SAR); an Arabic storefront is scoped separately, with a native Arabic writer. ${TAX} Shopify's plan and apps, gateway fees and hosting are billed at cost. Most stores launch 6 to 10 weeks after the scope is signed, or 8 to 12 for a custom build.`,
        link: { text: `starts from ${rs("store-shopify")}`, href: "/pricing" },
      },
      // push 25 (Critic, proof 7; D64): the stores we've built are in English, so Arabic is scoped, never promised
      {
        question: "Can we sell to the UAE and Saudi Arabia from India?",
        answer:
          "Yes. We set up multi-currency pricing, GCC payment options like Tabby and Tamara, and cross-border shipping. Saudi buyers expect an Arabic storefront, so it's scoped with a native Arabic writer before we quote; the stores we've built so far are in English. We also flag where you may need a local entity or VAT registration, so your accountant can confirm the details before launch.",
      },
      { question: "Do you support COD and UPI?", answer: "Yes. Cash on delivery, UPI, cards, net banking and wallets through Razorpay or similar gateways, with COD verification rules to cut fake orders and returns-to-origin." },
      { question: "How long does it take to launch an online store?", answer: "Most stores launch 6–10 weeks after sign-off. Product data (photos, descriptions and variants) is usually the slowest part, so we start on it early.", informational: true },
      // Xale platform (narrative.md 3.8, word for word: an offer, in "can"). The link is the xale.in page that answers
      // the sentence: its Meta Lead Ads page ("Source, campaign, form, Page and ad account on every lead", read 12 Oct 2026)
      {
        question: "Can you run the marketing after launch?",
        answer:
          "Yes. The same team runs performance marketing, SEO and social, so the tracking set up at launch feeds straight into campaigns. Every enquiry a site or store we build brings in can land in Xale with its campaign attached, so the leads your ads win never leak after the click. Or we hand over cleanly, with training and documentation.",
        link: { text: "land in Xale with its campaign attached", href: "https://www.xale.in/meta-lead-ads-crm" },
      },
    ],
    relatedIndustries: ["fmcg-food-brands", "retail-ecommerce"],
    art: { type: "media", key: "proteinMobile" },
    // push 25 (IT plan §17.4.2): the store prices its cost FAQ prints, as Offers. The website care plan left them in the
    // final pass: this page never prints it, and an Offer says only what its page does (SEO-KEYWORDS §1.2's row)
    priceIds: ["store-shopify", "store-custom"],
    // RELEASE_DAY (push 25): the meta with Furnixr's store, the question H2, the cost FAQ with our prices, the Arabic
    // storefront scoped with a native writer (intro and the UAE and Saudi FAQ)
    updated: "2026-10-09",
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
    // push 25 (IT plan §5.4; 24a-9's draft): the meta's fact, the ZAJEL app and portal, is on the page (App UI design)
    metaDescription:
      "UI/UX design company in Kerala: apps, dashboards and portals people understand on first use, like the ZAJEL app and customs portal we designed. Talk to us.",
    h1: "UI/UX design company in Kerala",
    // push 25 (Critic, SEO 2): the title already carries the phrase
    includedTitle: "What do we research, design and test before anything is built?",
    summary:
      "Marketlube is a UI/UX design company in Calicut, Kerala, designing mobile apps, web apps, dashboards and customer portals for businesses and product teams across India and the GCC. We research, prototype and test before handing developers a clean, documented design system.",
    intro:
      "If your staff need training to use your software, or customers abandon your app halfway through sign-up, the problem isn't the users. It's the interface, and every confused tap costs you support time, lost sales or both.\n\nWe start with evidence. A UX audit combines heuristic review, analytics and session recordings to find where people stall; short interviews and usability tests tell us why. Then we redesign flows first and pixels second, with information architecture, wireframes and clickable prototypes tested with real users before a line of code is written.\n\nOur app UI design and dashboard design work is built for the people who use it every day: sales teams on phones in Kerala, operations managers in Dubai, customers who read Arabic right to left. Developers get a Figma design system with components, states and specs, so what ships matches what was approved.",
    deliverables: [
      { title: "UX audit", body: "Heuristic review, analytics and session recordings turned into a ranked list of fixes, each with the why." },
      { title: "User research", body: "Interviews, task analysis and usability tests with the people who actually use the product." },
      // push 25 (IT plan §17.4.3): the app and portal interfaces we designed for ZAJEL, as its case study publishes them
      {
        title: "App UI design",
        body: "iOS, Android and cross-platform screens designed with platform conventions, not against them. We designed the ZAJEL app's interface and the customs portal its clients use with Dubai Customs, and supported both builds.",
        link: { text: "the ZAJEL app's interface", href: "/case-studies/zajel" },
      },
      // Xale platform (links.md, the UI/UX row): Xale's reports in xale.in's words ("every number opens its leads",
      // xale.in/crm-reports-analytics, read 12 Oct 2026); an example of the idea, never a claim about who designed them
      {
        title: "Dashboard design",
        body: "Data-dense CRM, ERP and admin views that surface the next action, not just the numbers. In Xale's reports, every number opens the leads behind it, as xale.in describes them.",
        link: { text: "Xale's reports", href: "https://www.xale.in/crm-reports-analytics" },
      },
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
      // push 25 (Critic, proof 7; D64): our Arabic work so far is design, so the Arabic copy is scoped, never promised
      {
        question: "Do you design Arabic (right-to-left) interfaces?",
        answer:
          "We design right-to-left layouts with a native Arabic writer on the project: icons, number formats, charts and mixed-language text all need care. Our Arabic work so far is design, such as Tea Today's bilingual identity, so we scope the Arabic copy and its review with you before we quote.",
      },
      { question: "What do we receive at the end?", answer: "Figma files with every screen and state, a clickable prototype, a component library and handoff specs. You own all design files outright." },
    ],
    relatedIndustries: ["education", "real-estate", "automotive"],
    art: { type: "media", key: "motoWeb" },
    // RELEASE_DAY (push 25): the meta with the ZAJEL app and portal, the question H2, the ZAJEL line in App UI design,
    // the Arabic FAQ without its promise
    updated: "2026-10-09",
  },
  {
    slug: "crm-development",
    name: "CRM Development",
    pillar: "build",
    icon: "LayoutDashboard",
    tagline: "Pipeline.",
    // Xale platform (narrative.md 3.1): the nav and home line, with "Custom" kept (it prints on the service cards,
    // the home bento, and the location and industry pages)
    short: "Custom CRMs built on Xale that stop leads leaking.",
    keyword: "custom CRM development Kerala",
    title: "Custom CRM Development in Calicut, Kerala",
    // Xale platform (narrative.md 3.2): the deck's meta without its closing "Let's talk.", which took it to 172
    // characters (the lint's limit is 160; this measures 160)
    metaDescription:
      "Custom CRM development in Calicut, Kerala: lead, WhatsApp and AI-assisted CRMs built around how your team sells, on the Xale platform, so they go live in weeks.",
    h1: "Custom CRM development in Calicut, Kerala",
    // push 25 (IT plan §5.5; Critic, SEO 2): keeps tracker K25's phrase, which the title lacks, in a shape no sibling uses
    includedTitle: "How does a CRM development company in Kerala stop your leads leaking?",
    // release 16 (critique §3): what is on file, Xale and the CRMs on this page, never a GCC track record; Xale's
    // niche (study abroad, academies) stays on xale.in, which owns education "ai crm" (plan §1.4).
    // Xale platform (narrative.md 3.2): "custom" stays the first word after the name, and the platform line carries
    // its label here, its first use on the page
    summary:
      "Marketlube builds custom CRMs and lead management software in Calicut, Kerala, on Xale, the CRM platform by Xale Private Limited (reported by our team). Every lead from Meta, Google, your website, portals and WhatsApp lands in one place, is assigned instantly and is followed up until it closes.",
    // Xale platform (narrative.md 3.2): the three sentences after "actually sells". The deck's fourth, "Read how the
    // platform works, and what we add on top.", needs its link and an intro takes none, so it closes the time and
    // ownership FAQ below
    intro:
      "Leads come in from Meta forms, Google, your website, property portals and half a dozen WhatsApp numbers. Some get called, some get forgotten, and when a salesperson leaves, their leads leave with their phone. You're paying for enquiries you never convert.\n\nWe build CRMs around how your team actually sells. Custom means built around your process. On Xale it also means fast: the pipeline, roles, automations, call and WhatsApp capture and reports already exist and are tested, so we spend the weeks on your stages, your rules and your integrations, not on plumbing. Every lead lands in one pipeline with its source attached, is assigned by rules you set, and triggers follow-up reminders until it's won or lost. A WhatsApp CRM on the official WhatsApp Business API puts chats in a shared inbox with templates, broadcasts and full history, all owned by the business, not a phone. AI goes in where it pays: it drafts, your team approves.\n\nWe design for industries where speed to lead decides the sale: real estate CRMs for Kerala builders and Dubai brokerages, admissions pipelines for education, appointment flows for clinics. And we close the loop, sending won deals back to Meta and Google so your ad budget learns which leads become customers. Sometimes Zoho or HubSpot is the better answer, and we'll tell you when.",
    deliverables: [
      // Xale platform (links.md, the CRM row): three deliverables each gain one sentence on what the platform already
      // does, in xale.in's own words with the page that says it (each read 12 Oct 2026): "a repeat enquiry becomes a
      // re-enquiry on the original lead" (xale.in/lead-management-software), chats "answered from one role-scoped
      // inbox" (xale.in/whatsapp-crm), "every number opens its leads" (xale.in/crm-reports-analytics)
      {
        title: "Lead management software",
        body: "Leads from ads, your website, portals, calls and walk-ins land in one pipeline, de-duplicated and assigned by rule. On Xale, a repeat enquiry becomes a re-enquiry on the original lead, as Xale's lead management page describes it.",
        link: { text: "Xale's lead management page", href: "https://www.xale.in/lead-management-software" },
      },
      {
        title: "WhatsApp CRM",
        body: "A WhatsApp Business API inbox with routing, templates, broadcasts and full chat history per lead. On Xale, chats are answered from one role-scoped inbox, as Xale's WhatsApp CRM page puts it.",
        link: { text: "Xale's WhatsApp CRM page", href: "https://www.xale.in/whatsapp-crm" },
      },
      { title: "Real estate CRM", body: "Projects, units, site visits, bookings and broker tracking, built for how builders and brokers sell." },
      {
        title: "Automations & reminders",
        body: "Instant assignment, response-time alerts, follow-up tasks and drip messages, so no lead goes cold. For automations beyond the CRM, see AI automation.",
        link: { text: "automations beyond the CRM", href: "/services/ai-automation" },
      },
      {
        title: "Dashboards & reports",
        body: "Pipeline, source ROI and team performance, readable on a phone in under a minute. On Xale, every number opens the leads behind it, as Xale's reports page describes it.",
        link: { text: "Xale's reports page", href: "https://www.xale.in/crm-reports-analytics" },
      },
      // push 25 (IT plan §17.4.4; Critic, proof 2 and SEO 2): quotations and invoices are a module of the ERP page,
      // their home, named here in one plain sentence (never beside "AI": G27e)
      {
        title: "Integrations",
        body: "Meta and Google lead ads, web forms, portals, telephony, accounting and offline conversions back to ad platforms. Quotations and invoices from the same records are a module of the ERPs we build.",
        link: { text: "the ERPs we build", href: "/services/erp-development" },
      },
      // release 16: Xale AI as the proof (founder, 4 Oct 2026), as xale.in/ai-crm describes it, linked there (the
      // page that owns education "ai crm"). "AI writes": Xale's telecaller speaks to students, disclosed as an AI.
      // Push 25 (Critic, SEO 2 and proof 3): the voice builds' home is the AI page, so they get one plain sentence
      // here, with Skymark's receptionist in the founder's verb ("we have in place for"; D66, never "built").
      // Xale platform (plan.md 4.2): "on your Xale workspace"; the receptionist's words are as they were
      {
        title: "AI features",
        body: "Assistants that answer questions from your own CRM data by voice or chat on your Xale workspace, as Xale AI does in Malayalam or English, with anything AI writes for a customer approved by a person. AI voice agents, and the AI receptionist we have in place for Skymark Education (reported by our team), are covered on our AI automation page.",
        link: { text: "Xale AI", href: "https://www.xale.in/ai-crm" },
      },
    ],
    // Xale platform (narrative.md 3.2): Map, Configure on Xale, Extend (your modules and integrations), Migrate and
    // train, Improve. No sprint length or go-live figure in the two new steps (the founder has not confirmed them)
    process: [
      { title: "Map", body: "We sit with your sales team and map every lead source, stage, hand-off and report you need." },
      { title: "Configure on Xale", body: "Your pipeline, stages, roles, fields and automations set up in your own Xale workspace, then tested with the people who'll use it daily." },
      { title: "Extend", body: "Your modules and integrations built on top, in short sprints that each end in a version your team can try." },
      { title: "Migrate and train", body: "Existing leads imported, integrations switched on and your team trained on real data." },
      { title: "Improve", body: "Usage reviews after launch, and new automations as your process evolves." },
    ],
    outcomes: [
      { value: "< 5 minutes", label: "target first response to a new lead" },
      { value: "1 inbox", label: "for every WhatsApp number and lead source" },
      { value: "100%", label: "of leads tagged with a source and an owner" },
    ],
    // push 25 (IT plan §5.5): Zoho CRM and HubSpot leave the list: no set-up of either is on file, and listing them could
    // read as a partnership (we aren't partners of either).
    // Xale platform (narrative.md 3.2): the platform first; Laravel, Next.js, PostgreSQL and AWS leave unless the
    // founder wants the platform's stack shown (G27h)
    tools: ["Xale platform", "WhatsApp Business API", "Meta Lead Ads", "Google Ads API"],
    faqs: [
      // Xale platform (narrative.md 3.2; plan.md 5.3; the founder's price of 12 Oct 2026): the question is the live
      // one, word for word (a question heading on a service page never changes, so the deck's "A CRM on Xale or
      // Zoho / HubSpot" was put back by the reviewers); only the answer is new. It had a break-even sum for a build
      // from nothing. The sum is gone (it priced a route we no longer sell). The founder's decision of 13 Oct 2026
      // withdrew our per-user price too, so the answer argues from how each is priced, with no sum: Zoho and
      // HubSpot by the user or seat, with Zoho CRM Professional's ₹1,400 a user a month billed yearly as the dated
      // example (Zoho's own price data for INR, zohowebstatic crm-pricing-val.json, as
      // zoho.com/crm/zohocrm-pricing.html shows it from India, read 9 Oct 2026, 08:20 IST); Xale's own plans per
      // workspace with no per-user licence, in xale.in/pricing's words (read 13 Oct 2026; no Xale figure, and no
      // second link to that page: the cost answer below carries it); a one-fee build at our published prices.
      // It states our route, so it is a pitch: no FAQPage markup (the flag left with the sum). "From scratch" stays
      // only as the route we don't sell.
      // Accepted consequence: `informational: true` is now on one answer of this page ("What is a WhatsApp CRM?"), and
      // src/lib/seo.ts faqJsonLd needs two, so the CRM page no longer emits FAQPage JSON-LD. Never re-flag a pitch answer
      {
        question: "Custom CRM or Zoho / HubSpot: which should we choose?",
        answer: `If your process fits a standard pipeline and your team is small, Zoho or HubSpot is fine and we'll say so. A CRM on Xale fits a distinctive process, many users or heavy WhatsApp and portal work: it is configured and extended on a platform that already exists, and it goes live in weeks. They are priced in different ways. Zoho and HubSpot sell their paid plans by the user or seat: Zoho CRM Professional lists ₹1,400 a user a month, billed yearly, on Zoho's India price list (read 9 Oct 2026). Xale's own plans are priced per workspace, with no per-user licence, as xale.in puts it, and a one-fee build has our published prices. We don't build from scratch; the platform already covers what a from-scratch build spends its first year on. Our comparison sets the routes side by side.`,
        link: { text: "Our comparison", href: "/blog/zoho-crm-vs-custom-crm" },
        links: [{ text: "a platform that already exists", href: "https://www.xale.in/platform" }],
      },
      // push 25 (Critic, SEO 2 and proof 15): was "How much does custom CRM development cost?". Our prices, with this
      // service's own cost driver (what you connect); a pitch answer, so no FAQPage markup.
      // Xale platform (narrative.md 3.2): two ways to pay. The timelines are the ones prices.ts holds (crm-focused,
      // crm-whatsapp); the closing line sends education teams to xale.in first (plan.md rule 2), with no Xale price.
      // The founder, 13 Oct 2026: the subscription is one of Xale's own plans, in xale.in's words and with no figure
      // (SUBSCRIPTION_WAY); the page's one link to xale.in/pricing moved from the closing line to that sentence
      {
        question: "What does a custom CRM cost with us?",
        answer: `Two ways to pay. One fee for the build: a focused lead CRM starts from ${rs("crm-focused")}, and a CRM with a WhatsApp Business API inbox and automations from ${rs("crm-whatsapp")}; in the UAE they start from ${gulf("crm-focused")} and ${gulf("crm-whatsapp")} (the same figure in QAR or SAR). ${SUBSCRIPTION_WAY} What you connect sets the fee: each lead source, the WhatsApp Business API inbox and any portal or telephony integration adds work. ${TAX} WhatsApp messages, telephony and hosting are billed at cost. A first working version takes 6 to 12 weeks, or 10 to 16 with the WhatsApp inbox. Study abroad consultancies, academies and colleges can start on xale.in directly.`,
        link: { text: `starts from ${rs("crm-focused")}`, href: "/pricing" },
        links: [XALE_PRICING_LINK],
      },
      { question: "What is a WhatsApp CRM?", answer: "A CRM connected to the official WhatsApp Business API, so every chat from every number lands in a shared inbox, is assigned to a salesperson and stays with the business when staff change. It's the fastest way to stop leads leaking into personal phones.", informational: true },
      { question: "Do you build real estate CRMs in Kerala?", answer: "Yes. A real estate CRM needs project and unit inventory, site-visit scheduling, booking stages, broker attribution and portal integrations, which is exactly where generic CRMs get awkward. We design them around how Kerala builders and Dubai brokerages actually sell." },
      // release 16 (critique §3): a capability, said as one, beside what is on file. Push 25 (D64, D16-IT): the Arabic
      // interface is scoped with a native writer, never promised.
      // Xale platform (plan.md 4.2 and rule 2; links.md): the Arabic interface waits for xale.in's own word (plan.md
      // 11.6), plus xale.in's own UAE page for education buyers ("CRM for Education Consultants in Dubai, Abu Dhabi
      // and the UAE", xale.in/locations/uae, read 12 Oct 2026).
      // The founder's decision C (13 Oct 2026): it promised "hosting in the region where data rules require it", and
      // no region is named for the Xale platform. This is the page's home for where a CRM is hosted and who can see
      // it: AWS as our team reports, then how the platform keeps a workspace in xale.in/platform's words (read 13 Oct
      // 2026: "Your workspace is kept to itself", "Hourly database backups stream to off-site object storage",
      // "stage by stage, branch by branch and field by field", snapshots an admin can "run one on demand and
      // download", and Xale's team "helps inside your workspace when you ask for onboarding or support"), then the
      // location line. No link: the Zoho answer above carries this page's link to xale.in/platform
      {
        question: "Do you build CRM software for Dubai companies?",
        answer:
          "Yes, we take on Gulf CRM builds, working UAE hours from Calicut, with multi-currency pipelines and WhatsApp routing across time zones; an Arabic interface is scoped with a native Arabic writer before we quote. Your CRM runs on the Xale platform, hosted on Amazon Web Services (AWS) (reported by our team). As xale.in describes it, your workspace is kept apart from every other, the database is backed up every hour to off-site storage, and Xale's team helps inside your workspace when you ask for onboarding or support. It also says who sees what is set stage by stage, branch by branch and field by field, and that your admins can download a snapshot whenever they like. " + HOSTING_LOCATION + " The CRMs on this page so far were built for teams in India. Education consultants in Dubai and the UAE have their own page on xale.in.",
        link: { text: "their own page on xale.in", href: "https://www.xale.in/locations/uae" },
      },
      // the one pillar that answers "add AI to what we already run" for CRMs (the software page does ERPs); C1 owns the informational intent.
      // Xale platform (narrative.md 3.2): the deck's answer, Xale AI in xale.in's words with the page that says "rules
      // Xale AI drafts from plain words" (xale.in/crm-automation; its AI page is linked from the AI features
      // deliverable, one link a target); the guide's sentence and link stay
      {
        question: "Can you add AI to our CRM, or to Zoho or HubSpot?",
        answer: "On Xale, Xale AI is already there: questions answered by chat or voice in Malayalam or English, reports you can ask for, rules drafted from plain words, as xale.in describes it. For Zoho or HubSpot we can add an AI layer that writes back into their records. Our guide to AI in CRM compares what each includes, what pays off and what to fix first.",
        link: { text: "Our guide to AI in CRM", href: "/blog/ai-in-crm" },
        links: [{ text: "rules drafted from plain words", href: "https://www.xale.in/crm-automation" }],
      },
      // push 25 (Critic, SEO 7): 24a-11's SaaS line, so the SaaS page keeps its two service-page links.
      // Xale platform (narrative.md 3.2; plan.md rule 7): the timeline is the one prices.ts holds (crm-focused: the
      // deck's shorter figures wait for the founder), the ownership line is rule 7's, and the deck's "Read how the
      // platform works" sentence sits here with its link to the story's home
      {
        question: "How long does it take, and who owns it?",
        answer: `A first working version usually takes 6 to 12 weeks, depending on scope, and we iterate from there. ${OWNERSHIP} Read how the platform works, and what we add on top. Building a CRM to sell as a product? We also make SaaS explainer videos from a product's own screens, like the ten we made for Xale.`,
        link: { text: "SaaS explainer videos", href: "/services/saas-explainer-videos" },
        links: [{ text: "how the platform works, and what we add on top", href: PLATFORM_CHAPTER }],
      },
    ],
    relatedIndustries: ["education"],
    art: { type: "media", key: "accoundingsDash" },
    // push 25 (IT plan §17.4.4): the CRM prices its cost FAQ prints, as Offers. No proof notes: Skymark's receptionist
    // has its home on the AI page and is never counted in a gate (Critic, proof 3)
    priceIds: ["crm-focused", "crm-whatsapp"],
    // push 25, cut 2 (IT plan §17.6): a CRM pipeline with a voice agent's call note, under "Work that proves it."
    sample: sample("crm-ai-call-note.webp", {
      alt: "Sample screen: a CRM pipeline with a voice agent's call note, the booked callback and the salesperson it hands the lead to. Made-up data.",
      frame: "mac",
      placement: "proof",
    }),
    // RELEASE_DAY (push 25): the question H2, the voice builds and quotations named once with their homes linked, Zoho CRM
    // and HubSpot off the tools, the Zoho comparison's dated break-even, the cost FAQ with our prices, the Dubai FAQ
    // without the Arabic promise, the SaaS line, the sample screen
    updated: "2026-10-09",
  },
  {
    // A10 (EXECUTION-PLAN D3, KEYWORDS §1.2): the one software pillar. Was
    // "portal-development" before launch (never public; next.config 308s it)
    slug: "custom-software-development",
    // push 25 (IT plan §5.6): was "Portals & Custom Software"; web apps lead, as in the title
    name: "Custom Software & Web Apps",
    pillar: "build",
    icon: "Blocks",
    tagline: "Portals.",
    // Xale platform (narrative.md 3.1): the nav and home line, with "Customer portals and internal tools" kept from
    // the line it replaced
    short: "Customer portals and internal tools that open into Xale.",
    keyword: "custom software development company Kerala",
    // push 25 (IT plan §5.6; Critic, SEO 10 and proof 19): the ERP searches moved to /services/erp-development, so the
    // title names web apps; and with no Calicut software page (IT-4) the pillar carries "Calicut, Kerala" like the CRM,
    // AI, app, e-commerce, IT support and ERP pages (KEYWORDS §0 rule 2, updated). Measured 56: it renders on its own.
    // "Portals" stays in the poster word and the copy
    title: "Custom Software & Web App Development in Calicut, Kerala",
    metaDescription:
      "Custom software development company in Kerala: web apps, customer portals and internal tools, like the customs portal we designed for ZAJEL. Talk to us.",
    h1: "Custom software and web app development company in Calicut, Kerala",
    // push 25 (Critic, SEO 2): IT-5's phrase, which the title lacks, answered by the deliverables and the spreadsheet FAQ
    includedTitle: "What should a software development company in Kerala replace first?",
    // push 25 (Critic, SEO 2): this page's own proof leads (ZAJEL's portal, Xale's web app); ReelsBuddy keeps one plain
    // sentence here, the intro's, since its home is the ERP page
    summary:
      "Marketlube is a custom software development company in Calicut, Kerala, building web apps, customer and partner portals, internal tools and operations dashboards. Current work includes the Dubai Customs portal we designed for ZAJEL, a Dubai courier, and the web app of Xale CRM, built by the team behind Marketlube.",
    // push 25 (IT plan §17.4.5): the founder's "AI-based ERP and CRM solutions" and the ERP list moved to the ERP page
    // (its one owner, Critic, SEO 14); the Arabic interface is no longer promised (D64, D16-IT).
    // Xale platform (narrative.md 3.4): the front-door sentences open the third paragraph, a paragraph away from
    // ZAJEL's portal and ReelsBuddy's web app (nothing says either runs on Xale), with the label on this page's first
    // platform claim; "the code and data are yours" became rule 7's "your data and your configuration are yours"
    intro:
      "If your team spends the day answering “what's the status?” on WhatsApp, you need a portal, not more staff. Documents arrive by email, approvals happen in chats, and the real process lives in a spreadsheet and one person's head.\n\nWe design and build the software that fixes it: web applications and portals where customers and partners log in to submit requests, upload documents and follow progress; internal tools that replace spreadsheets for bookings, approvals and inventory; and dashboards that show managers what's happening today. For ZAJEL, a Dubai courier, we designed the portal its clients use to handle customs documents with Dubai Customs, and supported its development; it is live today. ReelsBuddy, a Marketlube company, runs its leads, production, accounts, hiring and reports on a phone-first web app we built.\n\nA portal or a web app is a front door. What it opens into is Xale: customer logins, partner portals and internal tools we build read and write the same workspace your team already works in (reported by our team), so there is one record of every lead, job, invoice and file. We start from your workflow, not a feature list, and ship a focused first version in two-week sprints. Roles and permissions, audit trails and integrations with payments, WhatsApp, email and accounting are designed in from day one, and your data and your configuration are yours. When the job is an ERP, with sales, projects, HR and accounts in one system, it has its own page.",
    deliverables: [
      // push 25 (IT plan §17.4.5; Critic, SEO 2): "web application" on the page for the first time, with Xale's web app,
      // this page's own proof (not a third ReelsBuddy mention)
      {
        title: "Web applications",
        body: "Browser-based web apps your customers or staff log in to, installable on a phone where that helps, like the web app of Xale CRM, built by the team behind Marketlube.",
        link: { text: "the web app of Xale CRM", href: "/case-studies/xale" },
      },
      // Xale platform (links.md, the software row): three deliverables each gain one sentence on what the platform
      // already does, in xale.in's own words with the page that says it (each read 12 Oct 2026): a form embedded "with
      // one snippet, and every enquiry lands in your CRM as a lead with its source" (xale.in/web-forms-crm); "Every
      // change to a lead or deal is logged on its activity timeline with who made it and when" (xale.in/platform);
      // "Push CRM data to your ERP, LMS or finance system when it changes", "Every request queued, retried, paced and
      // logged" (xale.in/crm-integrations)
      {
        title: "Customer & partner portals",
        body: "Secure logins where customers, dealers or agents submit requests, upload documents, pay and track status. A request can also start from a form on any website: Xale's web forms embed with one snippet, and every enquiry lands as a lead with its source, as xale.in describes them.",
        link: { text: "Xale's web forms", href: "https://www.xale.in/web-forms-crm" },
      },
      { title: "Internal tools", body: "Bookings, approvals and inventory built as software, so the process stops living in spreadsheets." },
      { title: "Operations dashboards", body: "Live views of orders, jobs, payments and workload for managers, drawn from the same data your team uses." },
      {
        title: "Roles & audit trails",
        body: "Who can see and change what, for staff, customers and partners, with a record of every action. On Xale, every change to a lead or deal is logged with who made it and when, as Xale's platform page describes it.",
        link: { text: "Xale's platform page", href: "https://www.xale.in/platform" },
      },
      {
        title: "Integrations",
        body: "Payment gateways, WhatsApp Business API, email and SMS, accounting software and your existing CRM, through clean APIs. Xale itself pushes data to an ERP, LMS or finance system when it changes, each request queued, retried and logged, as Xale's integrations page describes it.",
        link: { text: "Xale's integrations page", href: "https://www.xale.in/crm-integrations" },
      },
      // plan §6: lets the pillar answer "ai integration" searches; Xale AI's line as the repo words it. Release 16:
      // "draft replies" dropped (no example on file) and the work around it handed to the AI automation page. The
      // title stays "AI integrations": "ai in erp" and "ai in crm" are C7's and C1's (plan §1.4)
      {
        title: "AI integrations",
        body: "Language models inside your ERP, CRM or portal that answer questions from your own data, as Xale AI does in Malayalam or English, and we can automate the work around it.",
        link: { text: "automate the work around it", href: "/services/ai-automation" },
      },
      // push 25 (IT plan §17.4.5): ERPs have their own page now (D55); "Support & releases" left (its content is FAQ 8)
      {
        title: "ERP systems",
        body: "Sales, projects, HR and accounts in one system, built a module at a time: see custom ERP development.",
        link: { text: "custom ERP development", href: "/services/erp-development" },
      },
    ],
    process: [
      { title: "Map", body: "We map the workflow with the people who run it: every request, document, approval and hand-off." },
      { title: "Blueprint", body: "A service blueprint, user roles and clickable prototypes, tested with real users before development." },
      { title: "Build", body: "Two-week sprints, each ending with a working version you can log in to." },
      { title: "Launch", body: "Data migrated, users trained and a controlled roll-out, starting with one team or customer group." },
      { title: "Improve", body: "Usage reviews and new releases as your process changes." },
    ],
    // Xale platform (plan.md rule 7): the third target promised the source code; it is the data and the configuration now
    outcomes: [
      { value: "2 weeks", label: "per sprint, each ending in a version you can log in to" },
      { value: "Role-based", label: "access for staff, customers and partners" },
      { value: "100%", label: "of your data and configuration in your name" },
    ],
    // Xale platform: the platform first; Node.js, Laravel, PostgreSQL and AWS leave (a back-end stack of our own
    // beside "runs on Xale" said two things), as they left the CRM page's list
    tools: ["Xale platform", "Next.js", "React", "Figma", "WhatsApp Business API"],
    faqs: [
      { question: "What is a customer portal?", answer: "A secure website where your customers, dealers or agents log in to do what they'd otherwise phone or WhatsApp you for: submit a request, upload documents, pay, download invoices and check status. It cuts routine calls and gives everyone the same up-to-date answer.", informational: true },
      { question: "Portal, CRM or app: what's the difference?", answer: "A CRM is where your team manages leads and customers. A portal is the outside-facing side, where customers and partners log in. An app is the same idea on a phone. Many projects are one back-end with a CRM for staff, a portal for customers and, if needed, an app, designed together so data is entered once.", informational: true },
      // push 25 final pass (IT plan §17.4.5; Critic, SEO 2): ReelsBuddy's ERP keeps one plain sentence on this page,
      // the intro's, so this answer no longer names it
      { question: "Can you replace our spreadsheets with an internal tool?", answer: "Usually, yes. Bookings, approvals, job tracking, stock and reports are good candidates. We start with the spreadsheet that causes the most pain and replace it first." },
      // push 25 (IT plan §17.4.5; Critic, proof 15, SEO 2, proof 11): our prices, opened by this service's own cost
      // driver (roles and integrations), with the care plan at B11's own floor; a pitch answer, so no FAQPage markup
      {
        question: "What does custom software cost with you?",
        // RELEASE_DAY (Odanta, dental plan §7.5): the proposals line closes this answer; never a proof note (a proposal is never proof)
        // Xale platform (narrative.md 3.6, the founder's decision 4): the four are ready products on the Xale platform,
        // with the label and "no customer yet"; the names, the link words and their targets are as they were
        answer: `The number of user roles and integrations sets the price more than the number of screens. A small internal tool that replaces one spreadsheet starts from ${rs("sw-tool")}, and a web app or customer portal with two user roles and one integration from ${rs("sw-portal")}. In the UAE they start from ${gulf("sw-tool")} and ${gulf("sw-portal")} (the same figure in QAR or SAR). ${TAX} Hosting and usage are billed at cost, and a care plan starts ${fromLine("care-sw")}. Our 2026 guide shows what lean Kerala teams charge and why. Four ready products on the Xale platform (reported by our team), each with its prices and sample screens and no customer yet: SafarDesk for school transport, Odanta for dental clinics, Tailora for pet care and Lintora for construction companies. All four are on one page: the software we design and build.`,
        link: { text: "Our 2026 guide", href: "/blog/custom-software-development-cost-india" },
        // SEO release 1 (docs/research/product-seo-pages-2026-10-11/plan.md 4.1.6): Tailora and Lintora join the line
        // (their pages had no link from outside /proposals), and the line points at the hub
        links: [
          { text: "SafarDesk for school transport", href: "/proposals/school-transport-management-system-kuwait" },
          { text: "Odanta for dental clinics", href: "/proposals/dental-clinic-management-software" },
          { text: "Tailora for pet care", href: "/proposals/pet-care-management-software" },
          { text: "Lintora for construction companies", href: "/proposals/construction-erp-software" },
          { text: "the software we design and build", href: "/proposals" },
        ],
      },
      // push 25 (keywords.md IT-15): the India bridge as an FAQ, never a Dubai service page on .in (rule 4)
      {
        question: "Can you build software for a company in the UAE, Saudi Arabia or Qatar?",
        answer:
          "Yes. We designed the customs portal ZAJEL's clients use with Dubai Customs and supported its development, and we work UAE hours from our Calicut office, 90 minutes ahead of the UAE. Our guide to outsourcing software work from the UAE to India covers contracts, data rules, VAT and time zones.",
        link: { text: "Our guide to outsourcing software work from the UAE to India", href: "/blog/outsource-software-development-india-uae" },
      },
      // push 25 (24a-11's line): SaaS and MVP, so the SaaS page keeps this page's link
      {
        question: "Can you help us launch a software product?",
        answer:
          "Yes. We scope a first version you can sell, an MVP, build it in two-week sprints and set up the analytics that show who uses it. Selling software of your own? We also make SaaS explainer videos from a product's own screens, like the ten we made for Xale.",
        link: { text: "SaaS explainer videos", href: "/services/saas-explainer-videos" },
      },
      // push 25 (D64, D16-IT): the systems on this page run in English, so the Arabic interface is scoped, never promised
      {
        question: "Will it connect to our other systems, and can it work in Arabic?",
        answer:
          "It connects to payment gateways, the WhatsApp Business API, email and SMS, accounting software and your existing CRM wherever those offer an API. An Arabic interface with a proper right-to-left layout is scoped with a native Arabic writer before we quote; the systems on this page so far run in English.",
      },
      // push 25 (Critic, proof 15 and proof 11): it states our care price now, so no FAQPage markup.
      // Xale platform (narrative.md 3.4; plan.md rule 7): the source-code promise is gone for rule 7's line, and the
      // answer links the story's home once (the page names Xale as what we build on). The timelines are prices.ts's.
      // The founder's decision C (13 Oct 2026): this page's home for where the system is hosted and who can see it:
      // AWS as our team reports, then xale.in/platform's words (read 13 Oct 2026: "Your workspace is kept to
      // itself", "Hourly database backups stream to off-site object storage", passwords "Stored as bcrypt hashes,
      // never in plain text", access enforced on the server). No link here: the Roles deliverable carries the
      // page's link to xale.in/platform
      {
        question: "How long does it take, and who owns it?",
        answer: `A small internal tool usually takes 6 to 10 weeks and a portal about 12, from signed scope; larger systems ship in phases, with the timeline in writing before you commit. ${OWNERSHIP} It runs on the Xale platform, hosted on Amazon Web Services (AWS), as our team reports. As Xale's platform page describes it, each workspace is kept to itself, the whole database is backed up every hour to off-site storage, and Xale's team helps inside your workspace when you ask for onboarding or support. Every login's password is stored as a hash, never in plain text, and access rules are enforced on the server, as the same page says. A care plan from ${rsMonth("care-sw")} keeps it patched and backed up. The platform underneath, and what we build on it, has its own chapter in our Xale case study.`,
        link: { text: "our Xale case study", href: PLATFORM_CHAPTER },
      },
    ],
    relatedIndustries: ["education"],
    art: {
      type: "mock",
      variant: "dashboard",
      brand: "Client Portal",
      palette: ["#0b1024", "#4cc9ff", "#f5f7ff"],
      headline: "Declaration status",
    },
    // push 25 (IT plan §17.4.5 and §5.6: this page is the home of ZAJEL's customs portal and Clarix's CMS): Xale's web
    // app and Clarix's CMS and admin panel, each as its case study publishes it. Critic (proof 1): the Branch Accounts
    // dashboard is not a note here, and nothing new links /work/accounts-crm-dashboard, until G27c is answered
    proofNotes: [
      {
        title: "Xale's web app",
        body: "Built by the team behind Marketlube: one pipeline for a study abroad team, with one deal per university application, five-level access by stage, branch and field, a document vault for each student and a student portal to follow every application.",
        // Xale platform: was "our own venture"; Xale is a product of a separate company, Xale Private Limited
        label: "as xale.in describes it",
        kind: "own",
        href: "/case-studies/xale",
      },
      // the Clarix case study's "Website build" and "CMS & admin panel" chapters, reported by our team
      {
        title: "Clarix Education's CMS",
        body: "A content API and CMS behind a Next.js front end, with an admin panel where Clarix's own team publishes thousands of college profiles and guides without touching code, and OTP login, saved lists, reviews and side-by-side comparison for students.",
        label: "reported by our team",
        kind: "client",
        href: "/case-studies/clarix",
      },
    ],
    // push 25: the software prices its cost FAQ prints, and the software and AI care plan, as Offers
    priceIds: ["sw-portal", "sw-tool", "care-sw"],
    // RELEASE_DAY (push 25): retitled "Custom Software & Web App Development in Calicut, Kerala" (nav "Custom Software &
    // Web Apps"), the question H2, the capsule and intro without the ERP list, the Web applications deliverable, ERP
    // systems pointing to its page, the cost, UAE, product and Arabic FAQs, our prices, Xale's web app and Clarix's CMS as notes.
    // RELEASE_DAY (Odanta, 11 Oct 2026): the product FAQ's answer gained the proposals line ("Odanta for dental clinics")
    // RELEASE_DAY (SEO release 1, 12 Oct 2026): that line names Tailora and Lintora too, and links the hub
    updated: "2026-10-12",
  },
  {
    // Push 25 (IT plan §5.7 and §17.4.7; D55): custom ERPs, a module at a time: the money page the ERP, Odoo and Zoho
    // posts point to. Indexable only while gates.ts serviceProof() counts 3 distinct proof subjects (`proofGate`; D54:
    // our own builds count for service pages, never for city or market gates): ReelsBuddy's ERP (its case study and
    // its note, counted once), our accounting software (its module names only: it stays private, is never named,
    // linked or shown, and the Branch Accounts system on /work is neither counted nor linked until G27c) and the CRM,
    // ERP and HR modules on Xale (our team built Xale's CRM and builds ERP and HR modules on the same platform, as our
    // team reports; no link, because xale.in and our Xale case study don't mention ERP or HR modules: G27n).
    // Exit test (D55; Critic, SEO 10): 90 days after Google indexes the page, fewer than 20 impressions in
    // 28 days on the ERP query group (page-filtered) merges it into the software page with a 301. Never "AI" beside the
    // quotation and invoice module (G27e); no Skymark claim on this page (G27d). At most 1,400 words (Critic, SEO 19)
    slug: "erp-development",
    name: "ERP Development",
    pillar: "build",
    icon: "Boxes",
    tagline: "One system.",
    // Xale platform (narrative.md 3.1): the nav and home line, with "Custom" kept
    // The live wording, word for word: with no hook on this page the Overview H2 prints `short`, and headings on a
    // service page do not change with the Xale platform release (the platform claim sits in the intro, labelled)
    short: "Custom ERPs for sales, projects, HR and accounts, built a module at a time.",
    keyword: "custom ERP development company Kerala",
    // Critic (SEO 10, proof 19): rule 2, the title names the H1's place; measured 49, so it renders on its own
    title: "Custom ERP Development Company in Calicut, Kerala",
    metaDescription:
      "Custom ERP development company in Kerala: sales, projects, HR and accounts in one system, like the ERP ReelsBuddy runs on. Compare it with Odoo first.",
    h1: "Custom ERP development company in Calicut, Kerala",
    // Critic (SEO 2): the deliverables are the eight modules, and the intro says the first phase puts live the one that
    // hurts most
    includedTitle: "Which module should a custom ERP start with?",
    summary: `Marketlube is a custom ERP development company in Calicut, Kerala, and a growth partner since 2022. We build ERPs a module at a time, from sales and projects to HR and accounts with branch-wise profit and loss, and a first module starts from ${rs("erp-first")}. ReelsBuddy, a Marketlube company, runs its sales, production, HR and accounts on an ERP we built.`,
    // P2 is the one owner of the founder's "AI-powered ERP and CRM solutions" (Critic, SEO 14); P3 tells ReelsBuddy's
    // module list, here and on its case study only (rule 1).
    // Xale platform (narrative.md 3.3; the founder's decision 3: ERP and HR on Xale too): P2 opens with the deck's three
    // sentences, the label on the page's first platform claim ("on the Xale platform"), once in the paragraph; its AI
    // lines are as they were. P1's packaged-ERP sentence no longer says "charges for every user you add" (it left on
    // 12 Oct 2026 and stays out). xale.in does not say Xale has ERP or HR modules (its guide calls it a
    // CRM for the before-enrolment side), so P2, P3 and the third proof note say what our team does: it built Xale's
    // CRM, and builds ERP and HR modules on the same platform. P3 says nothing new about ReelsBuddy's ERP (plan.md
    // 4.9: only if the founder confirms it runs on the platform)
    intro: [
      "Most growing firms run on Tally for the books, Excel for everything Tally doesn't do, and WhatsApp for the rest. Sales can't see what's been invoiced, accounts chase payments by phone, and each new branch adds another spreadsheet. A packaged ERP fixes some of that, then bends your process to fit its own.",
      "We build the ERP around how your business already runs, a module at a time, on the Xale platform (reported by our team). The foundation every module needs, users, roles, branches, an audit log and backups, already exists there, so the first phase puts one module live instead of laying groundwork; the next module is built only once that one is earning its keep. Our team built Xale's CRM, and builds ERP and HR modules on the same platform; your modules are configured and extended beside them. AI goes in where it saves real time: an assistant that answers questions from your own data, and voice agents that take a first call and hand over to a person, with a person approving anything that reaches a customer. That's what we mean by AI-powered ERP and CRM solutions.",
      "The proof is software our own team built and runs. ReelsBuddy runs its leads and sales, production board, file sharing, HR and hiring, and accounts and auditing on our ERP, as a phone-first web app and a private mobile app for its team (reported by our team). Our team also built accounting software, whose modules you'll find below. Our team built Xale CRM, made by Xale Private Limited, and builds ERP and HR modules on the same platform, as our team reports. We aren't Odoo or Zoho partners: when a packaged ERP fits you better, we'll say so, and the questions below show when each one costs less.",
    ].join("\n\n"),
    deliverables: [
      {
        title: "Sales and CRM",
        body: "Leads, pipeline, follow-ups and quotations in the same system as your accounts, so sales can see what's been invoiced and paid. For a CRM on its own, see custom CRM development.",
        link: { text: "custom CRM development", href: "/services/crm-development" },
      },
      {
        title: "Projects and tasks",
        body: "Every won deal becomes a job with an owner, a deadline and its tasks. The ERP we built for ReelsBuddy gives every sold video a job ID and a deadline and flags what's overdue.",
        link: { text: "The ERP we built for ReelsBuddy", href: "/case-studies/reelsbuddy" },
      },
      // Xale platform (links.md, the ERP row: roles and branches): the platform's access rules in xale.in's own words,
      // with the page that says them (read 12 Oct 2026): "Xale CRM sets access stage by stage, branch by branch and
      // field by field" (xale.in/platform, and its access control page, linked here); "managers see their branches'
      // leads and applications" (linked from Accounts and audit trail, below)
      {
        title: "Files and documents",
        body: "File sharing and management by role, so contracts, briefs and delivery files live with the customer or job they belong to, not on someone's phone. The roles come with the platform: Xale sets access stage by stage, branch by branch and field by field, as Xale's access control page describes it.",
        link: { text: "Xale's access control page", href: "https://www.xale.in/role-based-access-control-crm" },
      },
      // the count is the case study's dashboard read of 28 Sep 2026
      {
        title: "HR and hiring",
        body: "Staff records, leave and attendance, a payroll export and a hiring pipeline. ReelsBuddy's ERP had handled 706 job applications by 28 September 2026, as its dashboard showed that day.",
      },
      // Critic (proof 1): the founder's module names only (8 Oct 2026, 23:58), never the software's name, layout or a
      // link to /work/accounts-crm-dashboard until G27c; the audit log is ours to build, not a module he listed
      {
        title: "Accounts and audit trail",
        body: "A daybook, ledgers, receivables with payment reminders, branch-wise profit and loss, assets, capital and liabilities, a budget planner and commission: the modules of the accounting software our team built, which stays private. In the ERPs we build, every entry also goes into an audit log you can read. Branch scope comes with the platform too: on Xale a manager sees their own branches, as Xale's multi-branch page describes it.",
        link: { text: "Xale's multi-branch page", href: "https://www.xale.in/multi-branch-crm" },
      },
      // Critic (proof 2; G27e): never called AI until the founder confirms a model drafts them; this page is its home
      {
        title: "Quotations and invoices",
        body: "Proposals and quotations made from the ERP's own data, for a person to check and send, and invoices raised automatically when a job is done, with your numbering and tax fields. Our team built this for ReelsBuddy, a Marketlube company (reported by our team).",
      },
      // Critic (proof 3: no Skymark claim here; SEO 2: one pointer to the voice builds' home, the AI page)
      {
        title: "AI on your ERP data",
        body: "An assistant that answers questions from your own records in plain words, so a manager can ask for the overdue list or one branch's month without building a report. Voice agents and AI receptionists that take a first call are part of our AI automation work.",
        link: { text: "AI automation work", href: "/services/ai-automation" },
      },
      // Critic (proof 5): we connect to a provider and never call ourselves one
      {
        title: "Integrations and e-invoicing",
        body: "Payment gateways, the WhatsApp Business API, email and exports to Tally, plus connections to an Indian Invoice Registration Portal and, from 2027, the UAE Accredited Service Provider you choose. We connect to your provider; we aren't one, and your tax adviser confirms the set-up.",
        link: { text: "the UAE Accredited Service Provider you choose", href: "/blog/uae-e-invoicing" },
      },
    ],
    process: [
      { title: "Map", body: "Every branch, approval, report and spreadsheet in the process, mapped with the people who run it." },
      // Xale platform: was "Foundation and first module", which sold as work the foundation the intro says the
      // platform already has; the weeks are prices.ts's (erp-first)
      { title: "First module", body: "The module that hurts most today, set up on the platform's users, roles, branches, audit log and backups, live in 8 to 12 weeks." },
      { title: "Live and earning", body: "That module runs on real work, with your team trained, before anything else is built." },
      { title: "Next module", body: "Each further module, 4 to 8 weeks, sharing the same data so nothing is entered twice." },
      { title: "Improve", body: "Reports, AI and automations added where the logs show time being lost." },
    ],
    // targets we hold ourselves to, never client results.
    // Xale platform (plan.md rule 7): the third target promised the code; it is the data and the configuration now
    outcomes: [
      { value: "1 module", label: "live and earning before the next is built" },
      { value: "Every entry", label: "in an audit log you can read" },
      { value: "100%", label: "of your data and configuration in your name" },
    ],
    // none until the founder confirms the stacks (G27h); no industry is claimed
    tools: [],
    faqs: [
      // Critic (SEO 2, proof 15): our prices, opened by this service's own cost driver; a pitch answer, no FAQPage.
      // Push 25 final pass: the care plan's own figures (the page's JSON-LD offers them), since "support at 15 to 20%
      // of the build a year" alone sat below its ₹10,000-a-month floor on a small build.
      // Xale platform (the founder, 13 Oct 2026: "Pricing keep to what xale says"): the figures above are the one
      // fee for the build, and the second way to pay follows them in words alone: a subscription on one of Xale's
      // own plans, then the enterprise line (SUBSCRIPTION_WAY), with this page's one link to xale.in/pricing
      {
        question: "What does a custom ERP cost with us?",
        answer: `The number of modules and how much data moves in from Tally or Excel set the price. A first module, on the foundation the platform already has (users, roles, branches, an audit log and backups), starts from ${rs("erp-first")}, each further module from ${rs("erp-module")}, and four to six linked modules with data migration from ${rs("erp-suite")}; quotations and automatic invoices on your data, as one module, start from ${rs("docs-auto")}. In the UAE: ${gulf("erp-first")}, ${gulf("erp-module")}, ${gulf("erp-suite")} and ${gulf("docs-auto")} (the same figure in QAR or SAR). Each is one fee for the build. ${SUBSCRIPTION_WAY} ${TAX} Hosting and usage are billed at cost, and our care plan starts ${fromLine("care-sw")}; on larger builds it typically runs at 15 to 20% of the build a year. The first module takes 8 to 12 weeks; four to six modules, 5 to 8 months in phases.`,
        link: { text: `starts from ${rs("erp-first")}`, href: "/pricing" },
        links: [XALE_PRICING_LINK],
      },
      // SEO release 1 (docs/research/product-seo-pages-2026-10-11/plan.md 4.1.6 and 4.7): one short paragraph, a
      // sentence for each design we have scoped and priced, so each product page has a link from this page. Never an
      // industry heading here, and never proof: a design nobody runs is not past work. A pitch answer, so no FAQPage.
      // Xale platform (the coordinator, 12 Oct 2026; narrative.md 3.6, the founder's decision 4): the release's
      // register, in the fewest words. Lintora and SafarDesk are named (it read "a construction ERP we have scoped"
      // and "a school transport system we quoted"), the four are ready products on the Xale platform with the label
      // once and "no customer yet" (it read "each is a design we build to order"); the link targets are as they
      // were. The dental and pet care systems keep their plain names here: Odanta's and Tailora's stay the software
      // page's, so that page keeps names no sibling carries (the unique-facts lint)
      {
        question: "Can we see a system you have already designed, with its price?",
        answer:
          "Yes, four of them, each with its sample screens, its scope and a starting price: Lintora, a construction ERP; a dental clinic system; a pet care system for clinics, groomers, boarding and shops; and SafarDesk, a school transport system. Each is a ready product on the Xale platform (reported by our team), with no customer yet.",
        links: [
          { text: "four of them", href: "/proposals" },
          { text: "Lintora, a construction ERP", href: "/proposals/construction-erp-software" },
          { text: "a dental clinic system", href: "/proposals/dental-clinic-management-software" },
          { text: "a pet care system", href: "/proposals/pet-care-management-software" },
          { text: "SafarDesk, a school transport system", href: "/proposals/school-transport-management-system-kuwait" },
        ],
      },
      // Critic (proof 8, SEO 5): the break-even build in one sentence; B14 has the sums. Odoo's India price list as
      // odoo.com/pricing shows it from India, read 9 Oct 2026, 08:16 IST: Standard ₹725 a user a month billed yearly
      // (₹580 for 12 months for initial users; ₹950 monthly), Custom ₹1,350 (₹1,080; ₹1,690 monthly). Break-even at 50
      // users ₹11.7 to 14 lakh (IT plan §15.3). At 10 users "most" plans (push 25 final pass): Zoho One Flexible breaks
      // even at ₹6.75 to 7.45 lakh, above two modules with us (B14's table).
      // Xale platform (narrative.md 3.3; plan.md 5.3; the founder's decision of 13 Oct 2026): Odoo's dated figures
      // stay; the break-even sums for a build from nothing are gone (they priced a route we no longer sell), and so
      // is every line set against our per-user price (withdrawn). Our side is an ERP on Xale, argued from how each is
      // priced: Odoo for each user; the one fee paid once; a subscription on one of Xale's own plans, per workspace
      // with no per-user licence, in xale.in/pricing's words (no Xale figure, no sum). It states our route, so it is
      // a pitch: no FAQPage markup (the flag left with the sums; the page keeps two marked answers, so its FAQPage
      // block stays)
      {
        question: "Custom ERP or Odoo: which costs less?",
        answer: "It depends on your team size and on how you pay. Odoo charges for each user: on its India price list (read 9 Oct 2026), Standard costs ₹725 a user a month and Custom ₹1,350, billed yearly, with a lower price in the first year for initial users. With us it is an ERP on Xale. The one fee, at our published prices, is paid once for the build, so it doesn't rise with each user you add. As a subscription it runs on one of Xale's own plans, priced per workspace with no per-user licence, as xale.in puts it. For a small team on a standard process Odoo is often the cheaper answer, and we'll say so. Our comparison shows the working for Odoo, Zoho and Tally.",
        link: { text: "Our comparison", href: "/blog/custom-erp-vs-odoo-zoho" },
      },
      // Xale platform (narrative.md 3.3; plan.md 4.7: "adds 'we build on Xale'"): the plain "No" and its first
      // sentence stay; "We build custom systems" became the deck's sentence, linked to the story's home (the one
      // link to it on this page)
      {
        question: "Are you an Odoo or Zoho partner?",
        answer:
          "No. We aren't partners, resellers or certified implementers of Odoo or Zoho. We build on Xale, the CRM platform by Xale Private Limited (reported by our team), and when Odoo or Zoho fits your team better, we'll say so.",
        link: { text: "Xale, the CRM platform by Xale Private Limited", href: PLATFORM_CHAPTER },
      },
      // Critic (SEO 13): replaces the glossary post IT30; neutral, so FAQPage
      {
        question: "What is an ERP, in plain words?",
        answer:
          "An ERP is one system that holds the records your teams now keep apart: leads and sales, jobs and projects, staff, and the accounts. Because they share one database, a sale becomes a job, the job becomes an invoice, and the invoice reaches the books without anyone typing it twice. Packaged ERPs such as Odoo or Zoho sell those modules by the user; a custom ERP builds only the modules you need, around how you already work.",
        informational: true,
      },
      // Critic (proof 5): explains the rules, never "Yes.". Read 9 Oct 2026: GSTN's e-invoice overview (IITF 2025
      // leaflet, gstn.org.in: aggregate turnover above ₹5 crore in any year since 2017-18, from 1 August 2023; worded as
      // Notification 10/2023 words it, "exceeds", as in B14 and IT2, push 25 final pass; B2B
      // invoices, credit and debit notes, exports and SEZ supplies, so "each business-to-business invoice", not every
      // invoice); the UAE Ministry of Finance's Ministerial Decision No. 244 of 2025, Article 5 (implement by 1 January
      // 2027 at AED 50 million or more, by 1 July 2027 below it, government entities by 1 October 2027; business-to-
      // consumer transactions outside until a further decision), with Decision No. 66 of 2026 moving only the large
      // group's provider deadline to 30 October 2026 (mof.gov.ae news, 10 May 2026). A regulation answer: FAQPage
      {
        question: "What do GST, UAE VAT and e-invoicing rules ask of an ERP?",
        answer:
          "Invoices need your GSTIN or TRN, the tax fields and a numbering series, and larger businesses must send them electronically. In India, businesses whose aggregate turnover exceeds ₹5 crore report each business-to-business invoice to an Invoice Registration Portal (since 1 August 2023). In the UAE, businesses with revenue of AED 50 million or more must go live with an Accredited Service Provider by 1 January 2027, other businesses by 1 July 2027 and government entities by 1 October 2027; sales only to consumers stay outside the system for now (Ministry of Finance, read 9 Oct 2026). We build the invoice data and the connection to the provider you choose; we aren't a provider, the invoicing we've built so far runs in India, and your tax adviser should confirm the set-up. Our UAE e-invoicing guide has the full timeline.",
        link: { text: "Our UAE e-invoicing guide", href: "/blog/uae-e-invoicing" },
        informational: true,
      },
      // moved from the software page (push 25), answer and link unchanged: a hiring question, so no markup, as before.
      // Xale platform (links.md, the ERP row): the same answer, with Xale AI linked to xale.in's own page for it
      {
        question: "Can you add AI to the ERP we already run?",
        answer: "Often, yes, if it has an API or an export we can read: an assistant that answers questions from its data, reports you can ask for in plain words, or rules drafted from plain language that a person checks and saves. Xale AI, which our team built, already does this inside a CRM, in Malayalam or English. Our guide to AI in ERP covers what Odoo, Zoho Books, Tally and Business Central now ship themselves.",
        link: { text: "Our guide to AI in ERP", href: "/blog/ai-in-erp" },
        links: [{ text: "Xale AI", href: "https://www.xale.in/ai-crm" }],
      },
      {
        question: "Can you move us off Tally or Excel?",
        answer:
          "Yes. We map your ledgers, customers, items and open balances, import them into the new system and run both side by side for a closing period, so nothing is lost and your accountant can check the numbers before you switch. Migration from one source is part of the four-to-six-module build; more sources are scoped in your quote.",
      },
      // Xale platform (plan.md rule 7; the founder's decisions 2 and 3): it promised the source code, the client's own
      // cloud account and no fee for each user. An ERP on Xale runs in a workspace on a platform that is Xale Private
      // Limited's, so the answer is rule 7's line, who the platform belongs to, and how it keeps a workspace.
      // The founder's decision C (13 Oct 2026): this page's home for where the ERP is hosted and who can see it. AWS
      // as our team reports; then xale.in/platform's own words (read 13 Oct 2026): "Your workspace is kept to
      // itself", "Hourly database backups stream to off-site object storage" with "each backup is verified", the
      // system log's "with the user, IP address and device", snapshots an admin can "run one on demand and
      // download", and "Xale's own team operates the platform and its backups, and helps inside your workspace when
      // you ask for onboarding or support"; then the location line (never a region)
      {
        question: "Who owns the ERP and the data?",
        answer: `${OWNERSHIP} The platform underneath is Xale Private Limited's, and it is hosted on Amazon Web Services (AWS), as our team reports. As Xale's platform page describes it, each workspace is kept to itself, the whole database is backed up every hour to off-site storage with each backup verified, every sign-in and deletion is logged with the user, IP address and device, and your admins can download a snapshot of your workspace. In the same page's words, Xale's own team operates the platform and its backups, and helps inside your workspace when you ask for onboarding or support. ${HOSTING_LOCATION}`,
        link: { text: "Xale's platform page", href: "https://www.xale.in/platform" },
      },
    ],
    relatedIndustries: [],
    // the labelled sample screen in the hero art slot (src/components/art/SampleScreen.tsx)
    art: { type: "sample" },
    proofGate: true,
    // Critic (proof 6): three distinct subjects, each counted once (EXPECTED_PROOF in scripts/seo-lint.mjs)
    proofNotes: [
      {
        title: "ReelsBuddy's ERP",
        body: "Leads and sales, the production board, file sharing, HR and hiring, and accounts and auditing in one phone-first web app, with a private mobile app for its team. Its dashboards showed 5,408 leads handled, 3,775 videos on sold deals and 706 job applications on 28 September 2026.",
        label: "our own venture",
        kind: "own",
        // counted once with the case study, which lists this service (case-studies.ts)
        href: "/case-studies/reelsbuddy",
      },
      // Critic (proof 1): no link, no name, no screen until G27c
      {
        title: "Our accounting software",
        body: "The accounting software our team built, with the modules listed under Accounts and audit trail. It stays private, so it's described, not shown.",
        label: "reported by our team",
        kind: "own",
      },
      // the founder, 8 Oct 2026, 23:50; G27n asks whether they are in the product Xale sells
      {
        title: "CRM, ERP and HR modules on Xale",
        body: "Our team built Xale CRM, made by Xale Private Limited, and builds ERP and HR modules on the same platform, as our team reports.",
        label: "reported by our team",
        kind: "own",
      },
    ],
    // IT plan §17.6 (cut 1): designed fresh for this page with a generic navigation, never our accounting software's
    // module sequence or layout (Critic, proof 1); the hero text stays the LCP (Critic, SEO 19)
    sample: sample("erp-ai-accounting.webp", {
      alt: "Sample screen: an AI accounting dashboard with receivables due this week, profit and loss by branch and an assistant answering a question about overdue payments. Made-up data.",
      frame: "mac",
      placement: "hero",
    }),
    priceIds: ["erp-first", "erp-module", "erp-suite", "docs-auto", "care-sw"],
    // RELEASE_DAY (push 25, 9 Oct 2026): the page goes live
    // RELEASE_DAY (SEO release 1, 12 Oct 2026): the FAQ that names the four designs we have scoped and priced, each linked
    updated: "2026-10-12",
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
    // Xale platform (narrative.md 3.1): the nav and home line
    short: "AI agents and workflows on Xale, with a person in control.",
    keyword: "AI automation company Kerala",
    title: "AI Automation Company in Calicut, Kerala",
    // push 25 (IT plan §5.8): this page is the home of the voice builds, so they lead the meta
    metaDescription:
      "AI automation company in Calicut, Kerala: workflows, WhatsApp bots, AI voice agents and receptionists, from the team that built Xale CRM. Let's talk.",
    h1: "AI automation company in Calicut, Kerala",
    // push 25 (keywords.md IT-8: this page owns "ai development company"; Critic, SEO 2: a shape no sibling uses)
    includedTitle: "Which jobs can an AI development company in Kerala take off your team?",
    // "AI workflows" and "agency" once each in plain copy for the founder's "ai workflow building agency in
    // calicut" (no autocomplete demand; the title and H1 keep the Kerala phrasing people type)
    summary:
      "Marketlube is an AI automation company in Calicut, Kerala, and a growth partner since 2022. We build AI workflows: lead, WhatsApp and back-office automations, with AI where it pays and a person approving anything AI writes for your customers. The proof is software our own team built: Xale CRM, whose 26 automation actions are retried and logged in plain English, and whose Xale AI answers questions about a team's reports by voice, in Malayalam or English.",
    // Xale AI as xale.in/ai-crm and xale.in/ai-telecaller describe it (re-read 5 Oct 2026): the voice call speaks
    // Malayalam by default with English a click away; the telecaller runs a call once a person opens it on one
    // student and hands the phone over (it never dials a list), says it is an AI (on by default) and hands the
    // student to their own counsellor.
    // Xale platform (narrative.md 3.5; the founder's decision 6: AI is the top layer, Xale the base layer): the third
    // paragraph opens with the deck's four sentences, the label on the page's first platform claim; the proof lines
    // that follow, Xale AI and its telecaller in xale.in's words, are as they were
    intro:
      "Your team copies the same lead into three apps, and the follow-up still slips. Someone exports the day's report by hand, types the same WhatsApp update again and again, and chases the same overdue list every morning.\n\nWe build the automations that take that work off your team: enquiries moved from your ads, forms and sheets into your CRM with their campaign attached, WhatsApp updates sent on the official API with a person ready to take over, back-office queues that flag what's overdue, and reports you can simply ask. It's workflow automation first, with AI where it pays: rules do what rules can, AI goes in where reading, writing or answering in plain language saves real time, a person approves anything AI writes for a customer before it goes out, and an AI that talks to customers says up front that it is one and hands over to a person when asked.\n\nAI is the top layer. A voice agent, a receptionist or a WhatsApp bot needs somewhere to put what it learns: every call and chat saved as a lead with its context, handed to a person when it should be, and in the reports the next morning. We build the AI on the Xale platform, so that floor already exists: leads, follow-ups, call records, roles, automations and reports (reported by our team). The AI only has to do the talking. The proof is software our own team built and runs. Xale CRM, made by Xale Private Limited and built by the team behind Marketlube, retries and logs every automated action in plain English. Its Xale AI takes questions about a team's reports by voice, in Malayalam or English, runs reports with charts and drafts automation rules from plain words for a person to save, and its telecaller mode takes a first call once a counsellor hands over the phone, says up front that it is an AI and hands the student to their own counsellor, as xale.in describes them (September 2026). ReelsBuddy, a Marketlube company, runs on an ERP we built, and the admissions page we built for DiYES International sends every enquiry to the school's CRM with the campaign it came from.",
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
      // Xale platform (links.md, the AI row: reports): the same words; the link moved from "Xale AI" (xale.in/ai-crm,
      // now linked from the Malayalam FAQ: one link a target on a page) to "Xale's reports" and the xale.in page that
      // says it ("Every number opens the leads behind it", xale.in/crm-reports-analytics, read 12 Oct 2026)
      {
        title: "Reports that answer back",
        body: "Reports and day summaries from your own data, every number one tap from the records behind it, and an assistant that runs a report and draws the chart when you ask. Xale's reports open the exact leads behind every figure, and Xale AI reads them back on request.",
        link: { text: "Xale's reports", href: "https://www.xale.in/crm-reports-analytics" },
      },
      {
        title: "Back-office workflows",
        body: "Queues, flags, job numbers and summaries that move work along without a spreadsheet. The ERP we built for ReelsBuddy gives every sold video a job ID and a deadline, flags what's overdue and shares WhatsApp-ready summaries.",
        // push 25 (IT plan §5 rule 1, §5.7 "Links in", §17.13): ReelsBuddy's ERP is named here in one sentence and
        // linked to its home, the ERP page (the case study stays linked from this page's proof row)
        link: { text: "The ERP we built for ReelsBuddy", href: "/services/erp-development" },
      },
      // Xale platform (links.md): the same words, linked to the xale.in page that lists the actions ("26 automation
      // actions, from Auto-distribute to Sync deals", xale.in/crm-automation, read 12 Oct 2026)
      {
        title: "Logs, retries and approvals",
        body: "Every automated action logged in plain English and retried when it fails, as Xale's 26 automation actions are, and a person approving anything AI drafts before it runs or reaches a customer.",
        link: { text: "Xale's 26 automation actions", href: "https://www.xale.in/crm-automation" },
      },
      { title: "WhatsApp automations, with a person taking over", body: "Updates, reminders and replies sent on the official WhatsApp Business API, with a person stepping in from a shared inbox whenever a chat needs one. When a counsellor marks an offer letter received, Xale messages the student on WhatsApp and email by itself." },
      {
        title: "Leads between your tools",
        body: "Enquiries from ads, forms, sheets and WhatsApp moved into the CRM you already use, with their campaign attached, so nobody copies a lead from one app to another. The admissions page we built for DiYES International sends each enquiry to the school's CRM tagged with its campaign and grade. Assigning and following up those leads inside the CRM is part of our custom CRM development.",
        link: { text: "custom CRM development", href: "/services/crm-development" },
      },
      // push 25 (IT plan §17.4.6; Critic, SEO 2: this page is the home of the voice builds). Xale's telecaller in
      // xale.in's own words ("an AI voice agent built into Xale CRM ... it runs the call in Malayalam or English",
      // xale.in/ai-telecaller, read 9 Oct 2026, 08:15 IST); Skymark's receptionist in the founder's verb ("we have in
      // place for"; D66, Critic, proof 3: never "built for Skymark" until G27d); the rules line (Critic, proof 14).
      // Xale platform (narrative.md 3.5): the deck's "on the Xale platform, every call saved as a lead with its context
      // and reported", with the label straight after the platform ("reported (reported by our team)" would stumble).
      // Nothing says where Skymark's receptionist runs: its words are as they were
      {
        title: "AI voice agents and receptionists",
        body: "An AI that takes a first call or answers incoming ones, says up front that it is an AI, writes the note and the callback, and hands the caller to a person when asked. We build it on the Xale platform (reported by our team), every call saved as a lead with its context and reported. Xale's telecaller is an AI voice agent built into Xale CRM that runs the call in Malayalam or English, as xale.in describes it, and we have an AI receptionist in place for Skymark Education (reported by our team). AI calls to customers in India fall under TRAI's rules on commercial calls and the DPDP Act's consent rules, so each call flow's consent and recording settings are agreed with you before it goes live.",
        link: { text: "an AI voice agent built into Xale CRM", href: "https://www.xale.in/ai-telecaller" },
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
      // push 25 (IT plan §17.4.6; Critic, SEO 2 and proof 15): replaces 24a-11's "we don't publish our own fees". Our
      // prices, with this service's own cost driver (whether a step needs AI at all); a pitch answer, no FAQPage.
      // Xale platform (narrative.md 3.5: "two ways to pay, as 3.2"; the founder's price of 12 Oct 2026): the five
      // prices are the one fee, and the second way follows them. The closing line tells an education team what
      // plan.md's finding F6 said the page never did (Xale AI comes with Xale itself): "Every feature is on every
      // plan", Xale AI among them (xale.in/pricing, read 12 Oct 2026); no Xale price is printed.
      // The founder, 13 Oct 2026: the subscription is one of Xale's own plans, in xale.in's words and with no figure
      // (SUBSCRIPTION_WAY); the page's one link to xale.in/pricing moved from the closing line to that sentence,
      // which the closing line points back to ("as that page says")
      {
        question: "What does AI automation cost with you?",
        answer: `Two ways to pay. One fee for the build: a logged workflow starts from ${rs("ai-workflow")}, a workflow with an AI step and an approval screen from ${rs("ai-step")}, a WhatsApp chatbot from ${rs("ai-whatsapp")}, an assistant that answers from your own data from ${rs("ai-assistant")}, and an AI voice agent or receptionist, one call flow in English or Malayalam, from ${rs("ai-voice")} plus a 30-day pilot on real calls. In the UAE: ${gulf("ai-workflow")}, ${gulfNum("ai-step")}, ${gulfNum("ai-whatsapp")}, ${gulfNum("ai-assistant")} and ${gulfNum("ai-voice")}. ${SUBSCRIPTION_WAY} Whether a step needs AI at all sets the fee: rules are cheap, and each AI step, voice flow or data source adds testing on your own messages and calls. ${TAX} Messages, call minutes and model usage are billed at cost, in your accounts. Our cost guide compares other sellers' published prices. A study abroad consultancy, an academy or a college can start on xale.in itself, where Xale AI is part of every plan, as that page says.`,
        link: { text: "Our cost guide", href: "/blog/ai-automation-cost-india" },
        links: [XALE_PRICING_LINK],
      },
      // Xale platform (narrative.md 3.5; plan.md rule 7 and decision 6): the deck's answer. What was an aside about
      // Xale's own subscription is the main answer now; the workspace links xale.in's page on how a workspace is kept
      // ("Your workspace is kept to itself", xale.in/platform), and the closing line links the story's home once.
      // The founder's decision C (13 Oct 2026): this page's home for where the workflows are hosted and who can see
      // the data. AWS and "the practices AWS recommends" as our team reports, with the aim (never a promise) of zero
      // downtime; then xale.in/platform's words (read 13 Oct 2026): "Your workspace is kept to itself", automations on
      // "a separate worker server" that retry, connected app secrets "stored encrypted with AES-256-GCM", and Xale's
      // team "helps inside your workspace when you ask for onboarding or support"
      {
        question: "Who owns the automations and the data?",
        answer:
          "You do. Your workflows run in a Xale workspace in your company's name, your WhatsApp Business account is yours, and you get the logs and a written note on how each workflow works. Xale AI and the platform's automations come with the workspace, from Xale Private Limited. The platform is hosted on Amazon Web Services (AWS) (reported by our team), and our team runs it with the practices AWS recommends; the aim is zero downtime. As xale.in describes it, your workspace is kept apart from every other, automations run on a separate worker server and retry on their own, connected app secrets are encrypted with AES-256-GCM, and Xale's team helps inside your workspace when you ask for onboarding or support. The platform underneath, and what we build on it, has its own chapter in our Xale case study.",
        link: { text: "a Xale workspace", href: "https://www.xale.in/platform" },
        links: [{ text: "our Xale case study", href: PLATFORM_CHAPTER }],
      },
      // an AI that talks to customers (Xale's telecaller) can't wait for approval line by line: it discloses and hands over.
      // Xale platform (links.md, the AI row): the same answer, with the telecaller linked to xale.in's page on how its
      // AI call works ("It hands the student to their own counsellor", xale.in/best-ai-calling-crm, read 12 Oct 2026;
      // xale.in/ai-telecaller is linked from the voice agents deliverable)
      {
        question: "How does a person stay in control?",
        answer:
          "Rules run on their own and every run is logged in plain English, so anyone can see what ran and why. Anything AI writes for a customer, a reply, a message or a status change, waits for a person to approve it. An AI that speaks to customers, like Xale's telecaller, says up front that it is an AI and hands over to a person when asked, and an assistant answers only from data the person asking is allowed to see.",
        link: { text: "Xale's telecaller", href: "https://www.xale.in/best-ai-calling-crm" },
      },
      // Xale platform (links.md, the AI row): the same answer, with Xale AI linked to xale.in's own page for it
      {
        question: "Can the automations and the AI work in Malayalam?",
        answer:
          "Yes. Xale AI, which our team built, speaks Malayalam by default on a voice call, with English a click away, answers in either by chat, and drafts automation rules from Malayalam as well as English. We test every Malayalam workflow on your own messages and calls before it goes live.",
        link: { text: "Xale AI", href: "https://www.xale.in/ai-crm" },
      },
      { question: "How do we start?", answer: "With one workflow that costs your team time every day. We map it with the people who run it, build the simplest version that works and run it on real work, logged, before anything else is automated. A call or a WhatsApp voice note is enough to begin." },
      // consultant release (spec §7.6): the hiring FAQ for "ai consulting services / company"; pitch, so no informational flag
      {
        question: "Do you offer AI consulting before a build?",
        answer: "Yes. Althameem Ali (Thameem), our co-founder, takes a paid one-hour consultation on AI in your business, free for Marketlube clients, and you get a written action plan within 24 hours. Book it on his page. How we work as an AI-first agency, for UAE and Kerala companies alike, is on our AI-first agency page; for a whole company there's AI implementation, and for your people a full-day corporate AI training.",
        links: [
          { text: "Book it on his page", href: "/people/althameem-ali#topic-ai" },
          // founder, 27 Oct 2026: the inbound links of the AI-first agency, AI implementation and AI training pages
          { text: "our AI-first agency page", href: "/ai-first-agency" },
          { text: "AI implementation", href: "/ai-implementation" },
          { text: "corporate AI training", href: "/corporate-ai-training" },
        ],
      },
      { question: "What do you need from us?", answer: "An hour with the people who do the work today, admin access to the tools involved (your WhatsApp Business account, CRM, sheets or ERP) and a few real examples of the messages, forms and reports the workflow handles. If your data is sensitive, we build on a test copy first." },
      // push 25 (IT plan §17.4.6): names the voice agent and the AI receptionist, this page's own builds
      {
        question: "Do you build AI agents and chatbots?",
        answer: "Yes, where a rule can't do the job: an assistant that answers from your own data, a voice agent or AI receptionist that takes a first call and hands over to a person, or rules drafted from plain words for a person to save, as Xale AI does. Most businesses get more from reliable rules first; our guide to AI agents for business explains when an agent is worth it.",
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
    // push 25 (IT plan §17.4.6; Critic, proof 3): the receptionist's home, under "Also from our team", with no link until
    // G27d and never counted (this page has no proofGate). Skymark's six offices are its case study's own fact.
    // Critic (proof 2): revision 1's ReelsBuddy proposal-maker note is gone (not AI proof until G27e)
    proofNotes: [
      {
        title: "An AI receptionist for Skymark Education",
        body: "We have an AI receptionist in place for Skymark Education, a study abroad consultancy with six offices across Kerala.",
        label: "reported by our team",
        kind: "client",
      },
    ],
    // push 25: the five AI prices its cost FAQ prints, as Offers (Critic, proof 2: the quotation module is the ERP page's)
    priceIds: ["ai-workflow", "ai-step", "ai-whatsapp", "ai-assistant", "ai-voice"],
    // push 25, cut 2 (IT plan §17.6; Critic, proof 2 and SEO 19): an approval screen for an AI step, under "Work that
    // proves it.", never the hero
    sample: sample("ai-step-approval.webp", {
      alt: "Sample screen: AI-sorted enquiries and drafted replies waiting for a person to approve them, with the run log. Made-up data.",
      frame: "mac",
      placement: "proof",
    }),
    // RELEASE_DAY (push 25): the meta with the voice builds, the question H2, the voice agents and receptionists
    // deliverable, the cost FAQ with our prices, the agents FAQ naming them, Skymark's receptionist as a note, the sample
    updated: "2026-10-09",
  },
  {
    // Push 25 (IT plan §5.9 and §17.4.8; D22, settled 8 Oct 2026: "dont question it"): opened. What ungates it is the
    // proof described on the page, three app builds with their labels, each counted once (Critic, proof 6 and 10):
    // Xale's Android app in xale.in's own words, ReelsBuddy's web app and private team app (not public, so described,
    // never shown), and the ZAJEL app, which counts for its published development support (UI design alone is not app
    // development). Indexable only while gates.ts serviceProof() counts 3 distinct subjects (proofGate; D54, D67).
    // Never "in daily use by Xale's customers" (no source says it) and no "App Store" for ZAJEL's app (Reviser: our
    // case study shows its Google Play listing)
    slug: "app-development",
    name: "App Development",
    pillar: "build",
    icon: "Smartphone",
    tagline: "Apps.",
    // Xale platform (narrative.md 3.1): the nav and home line
    short: "Web and mobile apps with Xale as the backend.",
    // Kerala 100 to 1K; the Calicut wording is 10 to 100 (keywords.md), so the keyword names Kerala and the title both
    keyword: "mobile app development company Kerala",
    // measured 49: it renders on its own
    title: "Mobile App Development Company in Calicut, Kerala",
    metaDescription:
      "Mobile app development company in Calicut, Kerala: Android and iOS apps from the team behind Xale's Android app and ReelsBuddy's team app. Talk to us.",
    h1: "Mobile app development company in Calicut, Kerala",
    // Critic (SEO 2): the title and H1 carry the phrase; the deliverables answer it (the admin dashboard, APIs, store
    // launch and support)
    includedTitle: "What does an app need besides the screens on your phone?",
    summary:
      "Marketlube designs and builds mobile and web apps in Calicut, Kerala, for businesses across India and the GCC. Our team built Xale's Android app for counsellors and ReelsBuddy's web app and private team app, and designed the ZAJEL app for a Dubai courier while supporting its development.",
    // P4 (Critic, proof 10): xale.in's own words for Xale's app (xale.in, read 9 Oct 2026, 08:15 IST: "The Xale Android
    // app syncs each call from the counsellor's own phone to the right lead with direction, duration and outcome");
    // ReelsBuddy's module list stays on the ERP page (Critic, proof 13 and SEO 2).
    // Xale platform (narrative.md 3.4): the deck's two sentences close the second paragraph, where the shared
    // back-end is named, with the label on the page's first platform claim; the fourth paragraph's proof (Xale's
    // Android app in xale.in's words, ReelsBuddy's apps, the ZAJEL app) is as it was, and nothing says ReelsBuddy's or
    // ZAJEL's app runs on Xale
    intro:
      "Most businesses don't need another app on the store. They need the job done with fewer calls, spreadsheets and WhatsApp forwards. Bookings taken by phone, field staff reporting by voice note, customers chasing order status: that's where software pays for itself.\n\nWe start from operations, not features. We map how work actually moves through your business, find the steps that waste the most time, and design the smallest app that removes them. Often that's a mobile app for customers or field teams plus a web dashboard for the office, sharing one back-end. Every app we now build has a backend before the first screen is designed: the Xale platform, with its roles, data and automations (reported by our team). Xale's own Android app is the pattern, one workspace on a phone, with each call synced to the right lead, as xale.in describes it.\n\nFor iOS and Android we build cross-platform with Flutter or React Native, so one codebase serves both. When a web app or PWA does the job, we'll say so, because it's faster to ship and easier to update. As a custom software development partner in Kerala for teams from Calicut to Dubai, we keep scope honest: a focused first version, real-world use, then the next release.\n\nApps we've built run real businesses. Xale's Android app, built by the team behind Marketlube, “syncs each call from the counsellor's own phone to the right lead with direction, duration and outcome”, as xale.in describes it. ReelsBuddy, a Marketlube company, runs its team on a web app and a private mobile app our team built on its ERP; they aren't public, so we describe them rather than show them. For ZAJEL we designed the app its customers use for booking, tracking and delivery changes, and supported its development; it's public on Google Play.",
    deliverables: [
      { title: "Product scoping", body: "Workflow mapping, feature priorities and a costed first-version plan before any design starts." },
      { title: "Flutter & React Native apps", body: "One cross-platform codebase for iOS and Android, with native modules where performance counts." },
      { title: "Web apps & PWAs", body: "Next.js web apps and installable PWAs for portals and tools that don't need an app store." },
      // push 25 (IT plan §17.4.8): the office side ReelsBuddy's team app has, linked to its home
      {
        title: "Admin dashboards",
        body: "The office side for managing bookings, orders, users, content and reports, built alongside the app, as ReelsBuddy's team app has.",
        link: { text: "ReelsBuddy's team app", href: "/case-studies/reelsbuddy" },
      },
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
    // Xale platform: the platform first (it is the app's backend); Next.js, Firebase, Node.js and PostgreSQL leave
    tools: ["Xale platform", "Flutter", "React Native", "App Store Connect", "Google Play Console"],
    faqs: [
      // push 25 (IT plan §17.4.8; Critic, SEO 2, SEO 4 and proof 15): was "How much does app development cost in
      // Kerala?". Our price, opened by this service's own cost driver (what sits behind the screens); a pitch answer,
      // so no FAQPage markup. IT1 is plain text until its day
      {
        question: "What does an app cost with us?",
        answer: `Most of an app's price sits behind the screens: the admin dashboard, payments, maps and offline sync. One app on Android and iOS from one codebase, with an admin dashboard, starts from ${rs("app")}; in the UAE from ${gulf("app")} (the same figure in QAR or SAR). ${TAX} A second app for drivers or vendors is scoped in your quote, and the App Store and Play Store fees are paid in your company's name. A focused first version takes 10 to 16 weeks from signed scope to store launch. Our app cost guide breaks it down by feature.`,
        link: { text: "Our app cost guide", href: "/blog/app-development-cost-india" },
      },
      { question: "Flutter or React Native?", answer: "Both build iOS and Android apps from one codebase. Flutter gives very consistent UI and strong performance; React Native shares more with web code and suits teams already using React. We recommend one per project, based on features, integrations and who will maintain it.", informational: true },
      { question: "Do we need a native app, or would a web app work?", answer: "Often a web app or PWA is enough: it's faster to build, updated instantly and free of store approvals. You need a store app for heavy offline use, frequent push notifications or deep device features like Bluetooth or background location. We'll give you an honest recommendation.", informational: true },
      { question: "How long does it take to build an app?", answer: "A focused first version usually takes 10–16 weeks from signed scope to store launch, including design, testing and store review. Larger platforms are delivered in phases.", informational: true },
      // Xale platform (plan.md rule 7; narrative.md 3.4): it promised the source code and cloud hosting in the client's
      // name. An app's backend is a workspace on a platform that is Xale Private Limited's, so the answer says what is
      // the client's (the store accounts, the workspace, the data and the configuration) and whose the platform is,
      // and links the story's home once. Whether the client also takes the app's own code is the founder's to say.
      // The founder's decision C (13 Oct 2026): this page's home for where an app's backend is hosted and who can
      // see its data. AWS as our team reports; then xale.in/platform's words (read 13 Oct 2026): "Your workspace is
      // kept to itself", "Hourly database backups stream to off-site object storage", access enforced on the server,
      // passwords "Stored as bcrypt hashes, never in plain text", and Xale's team "helps inside your workspace when
      // you ask for onboarding or support". This page had no link to xale.in/platform, so the answer carries one
      {
        question: "Who owns the app and the code?",
        answer:
          "The App Store and Play Store developer accounts are set up in your company's name, and so is the app's backend, a workspace on the Xale platform. Your data and your configuration are yours, exportable any time; the platform itself is Xale Private Limited's. It is hosted on Amazon Web Services (AWS) (reported by our team). As xale.in's platform page describes it, your workspace is kept apart from every other and the database is backed up every hour to off-site storage. The same page says access rules are enforced on the server, passwords are stored as hashes, never in plain text, and Xale's team helps inside your workspace when you ask for onboarding or support. The platform underneath, and what we build on it, has its own chapter in our Xale case study.",
        link: { text: "its own chapter in our Xale case study", href: PLATFORM_CHAPTER },
        links: [{ text: "xale.in's platform page", href: "https://www.xale.in/platform" }],
      },
      // push 25 (Critic, proof 11): the software and AI care plan at B11's own floor.
      // Xale platform (plan.md rule 7): it ended "or we hand documented code over to your in-house team", a promise
      // about code, then "or we hand over to your in-house team", which still read as one. Now it says what an
      // in-house team gets from us: training and the documentation
      {
        question: "Do you maintain the app after launch?",
        answer: `Yes, through a care plan ${fromLine("care-sw")}, covering OS updates, bug fixes, monitoring and small improvements. If your own team will look after the app, we train them and give them the documentation.`,
      },
      // push 25 (Critic, proof 10 and SEO 19; Reviser): what can be seen, and what can't, with each app's label.
      // Xale platform (links.md, the apps row): the same answer, with "as xale.in describes it" linked to the page
      // that describes the Android app ("The Xale Android app: the CRM in a counsellor's pocket", xale.in/features)
      {
        question: "Can we see apps you've built?",
        answer:
          "Partly. Xale's Android app is part of Xale CRM, as xale.in describes it, and our Xale case study covers it. ReelsBuddy's apps are private to its team, so we describe them rather than show them. ZAJEL's app is public on Google Play; our part was its interface design and development support.",
        link: { text: "our Xale case study", href: "/case-studies/xale" },
        links: [{ text: "as xale.in describes it", href: "https://www.xale.in/features" }],
      },
    ],
    relatedIndustries: ["education"],
    // the labelled sample screens in the hero art slot (src/components/art/SampleScreen.tsx)
    art: { type: "sample" },
    proofGate: true,
    // Critic (proof 6): three distinct subjects, each counted once with its case study (EXPECTED_PROOF in seo-lint)
    proofNotes: [
      // Critic (proof 10): xale.in's words, read 9 Oct 2026, 08:15 IST (the home page's call recording section)
      {
        title: "Xale's Android app",
        body: "The Xale Android app syncs each call from the counsellor's own phone to the right lead with direction, duration and outcome, no per-minute charges, and attaches the phone's own recording.",
        label: "as xale.in describes it",
        kind: "own",
        href: "/case-studies/xale",
      },
      // Critic (proof 13): no module list here; its home is the ERP page
      {
        title: "ReelsBuddy's web app and team app",
        body: "A web app and a private mobile app for ReelsBuddy's team, both on the ERP our team built. Not public, so described, not shown; its modules are on our ERP page.",
        label: "reported by our team",
        kind: "own",
        href: "/case-studies/reelsbuddy",
      },
      {
        title: "The ZAJEL app",
        body: "We designed the app's interface for booking, tracking and delivery changes, and supported its development.",
        label: "reported by our team",
        kind: "client",
        href: "/case-studies/zajel",
      },
    ],
    // IT plan §17.6 (cut 1): a sample field-sales app, two phone screens in front of its admin view on a laptop; the
    // hero text stays the LCP (Critic, SEO 19). The phones repeat what the alt already says, so they carry none
    sample: sample("app-field-sales.webp", {
      alt: "Sample screen: a field-sales app on a phone and its admin dashboard. Made-up data.",
      frame: "mac+phone",
      placement: "hero",
      phones: ["/samples/app-field-sales-visits.webp", "/samples/app-field-sales-order.webp"],
    }),
    priceIds: ["app", "care-sw"],
    // RELEASE_DAY (push 25): opened (D22: the three app builds described, counted once each), retitled for Calicut,
    // Kerala, the question H2, the capsule and intro with the apps our team built, the cost, care and "Can we see apps
    // you've built?" FAQs, the sample screens
    updated: "2026-10-09",
  },
  {
    slug: "it-support",
    name: "IT Support & Managed Services",
    pillar: "build",
    icon: "MonitorSmartphone",
    tagline: "Sorted.",
    short: "Email, devices, backups and a helpdesk for growing teams.",
    keyword: "IT support services Kerala",
    // Push 25 (IT plan §5.10, D57; rule 4) planned "IT Support & Managed Services in Calicut, Kerala" on a condition: the
    // page's own Search Console row with under 20 impressions and no top-10 position in 28 days. It fails: Search
    // Console showed the page at position 6.0 (1 impression, 2 to 6 Oct 2026; IT plan inventory.md). So the title, H1
    // and meta stay as live until the 2 Nov re-check (L6, SEO-KEYWORDS §1.2), and the rest of the upgrade ships
    title: "IT Support & Managed Services in Kerala & UAE",
    metaDescription:
      "IT support and managed services for small teams in Kerala and the UAE: devices, Google Workspace, Microsoft 365, email, backups, security and a helpdesk.",
    h1: "IT support & managed services in Kerala & UAE",
    // push 25 (IT plan §17.4.9): the plan's price from prices.ts (it-support). The question H2 waits to 2 Nov, with this
    // page's own Search Console row read first (SpiderWorks L6)
    summary: `Marketlube provides IT support and managed services from Calicut, Kerala, for small and mid-sized teams: devices and office networks, Google Workspace or Microsoft 365, business email and domains, backups, security basics and a helpdesk, with every account in your company's name. Plans start from ${rsMonth("it-support")} for up to 10 users, and we already support a Dubai team on UAE hours.`,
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
      // push 25 (IT plan §17.4.9; Critic, SEO 2, proof 15 and proof 12): our plan's price, opened by this service's own
      // cost driver (users and on-site work); a pitch answer, so no FAQPage markup. "A monthly report" waits for G27o
      {
        question: "What does IT support cost with us?",
        answer: `The number of users and how much on-site work you need set the price. Plans start from ${rsMonth("it-support")} for up to 10 users, plus ${rsExtra("it-support")} a month for each extra user, covering the helpdesk, Google Workspace or Microsoft 365 administration, email security and backups; on-site visits in Calicut are agreed in the plan. In the UAE, plans start from ${gulfMonth("it-support")} for 10 users. ${TAX} Licences and hardware are bought in your company's name and billed separately.`,
        link: { text: `Plans start from ${rsMonth("it-support")}`, href: "/pricing" },
      },
    ],
    relatedIndustries: ["construction-interiors"],
    art: {
      type: "mock",
      variant: "dashboard",
      brand: "Helpdesk",
      palette: ["#0b1024", "#3cd282", "#f5f7ff"],
      headline: "Backups checked",
    },
    // push 25: the plan this page prints, as Offers (INR and AED, a month)
    priceIds: ["it-support"],
    // RELEASE_DAY (push 25): the capsule with the plan's price, the cost FAQ (the title, H1 and meta as live: D57's
    // condition failed)
    updated: "2026-10-09",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
