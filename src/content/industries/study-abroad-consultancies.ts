/**
 * /industries/education/study-abroad-consultancies: the first buyer page
 * under an industry (push 23, spec §1; plan
 * docs/research/education-segments-2026-10-08/plan.md, approved 8 Oct 2026).
 * Copy: docs/research/education-segments-2026-10-08/build/pages/
 * study-abroad-consultancies.md, final after two fact checks (8 Oct 2026),
 * entered word for word. Client facts exactly as the Skymark, Clarix and
 * Xale case studies print them, each with its label (CONSENT-REGISTER §1,
 * §2, §8). Never on this page: Skymark's ad claims or counters, any Skymark
 * lead, enquiry or admission number, any figure from Skymark's Xale
 * workspace, Xale's customer strip, "built skymark.in", Clarix's
 * universities or programmes, Clarix beside Campusways, "two years on Xale".
 *
 * 12 Oct 2026 (Xale as the platform, docs/research/xale-platform-2026-10-12:
 * plan.md 2.2 rules 2 to 4, narrative.md 3.7 and 3.11, links.md "Industries"):
 * three changes to the 8 Oct copy. The Skymark card tells its CRM history
 * (since 13 Oct 2026 in the founder's words of that day, the long form,
 * once on this page: our team built Skymark a CRM, building it later
 * helped us build Xale, and Skymark moved onto Xale in March 2026, as
 * xale.in's story of the move tells it; never that Skymark's CRM is what
 * Xale came from). The CRM step names Xale first and links xale.in's study
 * abroad template. The FAQ on moving leads closes with xale.in's own guide
 * to choosing. Every xale.in address here is in that folder's xale-urls.txt,
 * one link a target. The title, H1, H2s, slug and `updated` did not change.
 *
 * Gate (src/lib/gates.ts segmentIndexable): Skymark and Clarix are the two
 * published client case studies tagged `study-abroad-consultancies`; Xale
 * is product proof only and never counts. Day 90 (`gate.day90`): a third
 * consultancy case study, or the page folds back into the hub with a 301.
 */
import type { IndustrySegment } from "@/content/types";

/**
 * The title switch (spec §1.13). "primary" ships: "Study Abroad Marketing
 * for Consultancies in Kerala". Set it to "fallback" if the 9 Oct Google
 * read (Cowork, docs/prompts/cowork-education-volumes-2026-10-09.md, STEP 4
 * search 4) shows fewer than 3 consultancy-marketing pages (agency or guide
 * pages written for consultancies) in Google's first 10 for "study abroad
 * marketing". Flip it together with SEO-KEYWORDS §1.4a (the Title cell,
 * which the lint's keyword-title check compares with the built title, and
 * the primary keyword) and the rank tracker (K83 to P2, K84 to P1).
 */
const TITLE_SWITCH: keyof typeof TITLE_HEADS = "primary";

/** The parts the switch changes: title, keyword, H1, meta description, the capsule's first sentence and H2 2 (exported for the tests) */
export const TITLE_HEADS = {
  primary: {
    keyword: "study abroad marketing",
    title: "Study Abroad Marketing for Consultancies in Kerala",
    linkName: "Study abroad marketing for consultancies in Kerala",
    h1: "Study abroad marketing in Kerala for overseas education and admission consultancies",
    metaDescription:
      "Study abroad marketing for consultancies in Kerala: reels, Meta ads, pages and a CRM. We make Skymark 60+ videos a month, as our team reports. Plan your intake.",
    capsuleOpening:
      "Marketlube is a study abroad digital marketing agency in Calicut for consultancies across Kerala: the overseas education firms that send students abroad and the admission consultants who guide them at home.",
    servicesH2: "What does our digital marketing for study abroad consultants cover?",
  },
  fallback: {
    keyword: "digital marketing for study abroad consultants",
    title: "Digital Marketing for Study Abroad Consultants in Kerala",
    linkName: "Digital marketing for study abroad consultants in Kerala",
    h1: "Digital marketing for study abroad consultants and admission consultancies in Kerala",
    metaDescription:
      "Digital marketing for study abroad consultants in Kerala: reels, ads and a CRM. We make Skymark 60+ videos a month, as our team reports. Plan your next intake.",
    capsuleOpening:
      "Marketlube is a study abroad digital marketing agency in Calicut, and our study abroad marketing serves consultancies across Kerala: the overseas education firms that send students abroad and the admission consultants who guide them at home.",
    servicesH2: "What does our study abroad marketing cover?",
  },
} as const;

const head = TITLE_HEADS[TITLE_SWITCH];

export const studyAbroadConsultancies: IndustrySegment = {
  industry: "education",
  slug: "study-abroad-consultancies",
  name: "Study abroad consultancies",
  creditLabel: "Study abroad and admission consultancies",
  keyword: head.keyword,
  // SEO-KEYWORDS §1.4a: "(absolute, 50)", so no " | Marketlube" suffix (63 with it)
  title: head.title,
  linkName: head.linkName,
  short:
    "reels, Meta and Google ads, destination pages and a counselling CRM for study abroad and admission consultancies; work for Skymark Education and Clarix Education.",
  metaDescription: head.metaDescription,
  tagline: "Study abroad.",
  h1: head.h1,
  // the capsule names Google ads as part of the offer only: no Google Ads work is claimed for Skymark anywhere on the page
  summary: `${head.capsuleOpening} One team makes the reels, runs the Meta and Google ads, builds the destination pages and sets up the counselling CRM, each timed to the intake you are selling. Our work includes Skymark Education, a study abroad consultancy with six offices across Kerala, and Clarix Education, a college-guidance consultancy in Kochi and Calicut.`,
  // the first link to the hub, inside the first 150 words (the island lint's link back)
  audience: {
    text: "This page is for owners and marketing heads of study abroad and admission consultancies, and it is one part of our education marketing work. We market consultancies; we don't place students or teach marketing courses.",
    link: { text: "education marketing work", href: "/industries/education" },
  },
  // the Skymark case study's own hero (case-studies.ts skymark.hero): its alt and caption, adults only
  hero: {
    src: "/case-studies/skymark/reel-frames.webp",
    width: 2160,
    height: 1280,
    position: "center",
    alt: "Frames from three Skymark Education reels side by side: a presenter under the words Free education in Austria, a presenter in a courtyard under Physics Chemistry Maths, and a presenter beside the Abroad Edu Conclave 2024 logo",
    caption: "Frames from three of our Skymark reels: a country, a course and an event",
  },
  primaryCta: { text: "Plan your next intake", href: "/contact", whatsapp: "study abroad marketing" },
  sections: [
    {
      kind: "text",
      id: "how-families-choose",
      h2: "How do Kerala families choose a consultancy?",
      // Google's suggestions for "consultancy in kerala", re-read 8 Oct 2026, 15:59 and 22:19 IST (India settings):
      // "for abroad jobs" first, "educational consultancy in kerala" fifth (edu-build/sources/ac-consultancy-in-kerala.json)
      body: [
        "Slowly, and together, in our experience. The student usually starts, watching reels about countries, courses, costs and visas for months before a first call. A parent, often one working in the Gulf, pays the fees and wants to meet a counsellor before anything is signed.",
        "The word “consultancy” works against you on its own. When we checked Google's suggestions on 8 October 2026, “consultancy in kerala” completed first to “for abroad jobs”, and the education meaning came later. That is why every ad and page we write for you says “study abroad” in its first line and names the country: a family looking for an overseas job agency scrolls past, and a student planning a degree stops.",
        "And a cheap lead is not the goal. What matters to a consultancy is how many students sit down with a counsellor and how many files get opened, so that is what we report on, every week.",
      ],
    },
    {
      kind: "services",
      id: "what-we-run",
      h2: head.servicesH2,
      lead: "Everything from the first reel to the counselling desk, run by one team in Calicut, so the reel, the ad, the page and the counsellor tell a family the same thing.",
      items: [
        {
          title: "A video engine",
          body: "Short videos that each answer one student question, with the question on screen in the first second: a country, a course, a cost or a visa step. Presenters talk to camera in Malayalam, with course and country names in English.",
          service: "video-production",
        },
        {
          title: "Social creatives",
          body: "Posters, carousels and stories for every intake, scholarship and deadline, in the same look as the reels, so a family recognises you before they read the name.",
          service: "social-media-marketing",
        },
        {
          title: "Meta and Google ads",
          body: "Lead forms and chat ads on Meta, with students and parents in separate ads, and Google Search ads for a country and a course searched from a Kerala town. We plan the budget per destination and per intake.",
          service: "performance-marketing",
        },
        {
          title: "Destination and course pages",
          body: "A page for each country and each course you place students in, with costs, entry requirements and a “last checked” date, so enquiries keep coming in the weeks the ads are paused.",
          service: "seo",
        },
        {
          title: "A website for the whole family",
          body: "A site a parent working in Dubai or Doha can use on a phone: who you are, which countries you cover, your offices and counsellors, and one way to book a session.",
          service: "web-development",
        },
        {
          title: "Seminars and conclaves",
          body: "Video before an event to fill the room, and after it to show the room to everyone who missed it, as we did for Skymark's Abroad Edu Conclave.",
          service: "video-production",
        },
        {
          // Xale platform release (docs/research/xale-platform-2026-10-12: plan.md 2.2 rule 2, narrative.md 3.7, links.md
          // "Industries"): Xale first. Study abroad is sold on xale.in itself, so the step never says "a CRM built on Xale"
          title: "A counselling CRM",
          body: "Every enquiry in one place with an owner and a next step, in Xale or the CRM you already use, and one record per student with a track for each university application.",
          service: "crm-development",
          link: { text: "Xale", href: "https://www.xale.in/industries/study-abroad" },
        },
      ],
    },
    {
      // the proof cards and the Xale line render here
      kind: "proof",
      id: "proof",
      h2: "What has this looked like for Skymark and Clarix?",
      intro:
        "Skymark sends students abroad; Clarix guides them to colleges in India. Both sell a decision a family has to trust, which is why the work looks alike. Every figure carries a label saying who measured it.",
    },
    {
      kind: "text",
      id: "cost-and-reporting",
      h2: "What will it cost, and how will we know it's working?",
      // ₹120 and ₹374: CLARIX_ADS.february and .may, per enquiry on the ads that brought enquiries in (CONSENT-REGISTER §8)
      body: [
        "Two costs, kept apart. The media budget goes to Meta and Google, planned per destination and per intake, with a share held back for the weeks before deadlines, when enquiries get dearer. In Clarix's admission season, an enquiry from a lead-form ad launched in February cost ₹120, and one from an ad launched in May ₹374 (Meta's count, on the ads that brought enquiries in). Our fee is separate, agreed after a call, and never mixed into the media figures.",
        "You'll know it's working from a weekly report in the terms a consultancy runs on: enquiries, counselling sessions booked and files opened, by destination and campaign, each with its cost. Cost per lead tells us where to look; cost per counselling session and per file opened tell us what worked.",
        "For the dates, our education marketing calendar maps Kerala's season; for strategy country by country, see our education consultancy marketing guide; and for running intakes in a CRM, Xale's guide to intake season planning.",
      ],
      links: [
        { text: "education marketing calendar", href: "/blog/education-marketing-calendar-kerala" },
        { text: "education consultancy marketing guide", href: "/blog/education-consultancy-marketing-strategy" },
        { text: "intake season planning", href: "https://www.xale.in/blog/intake-season-planning-for-consultancies" },
      ],
    },
    {
      kind: "text",
      id: "ad-rules",
      h2: "Will our ads stay within the visa and claims rules?",
      // ASCI's education guidelines §3, §4, §5(a); the CCPA's 2024 coaching guidelines apply to anyone engaged in
      // coaching, tuition and language classes included (PIB, 13 Nov 2024): fifty students only defines a "coaching centre"
      body: [
        "Yes: nothing runs until it passes. We hold every ad to the standard ASCI sets for education advertising: no promised admission, job or salary that can't be proved, no “100%” claims about things nobody can measure, and results only from the latest completed academic year.",
        "Visa rules change by country and by date, so every visa fact in an ad or on a page carries the date we last checked it. And if you run IELTS or language classes, their ads also fall under the consumer authority's 2024 coaching guidelines. Our education consultancy marketing guide sets out the rules with their sources, and a table of risky claims with safer wording.",
      ],
      links: [{ text: "education consultancy marketing guide", href: "/blog/education-consultancy-marketing-strategy" }],
    },
    {
      kind: "text",
      id: "crm",
      h2: "Which CRM will our counsellors work in?",
      // never "crm" in this page's title, H1 or keyword (xale.in owns those); the anchor stays descriptive
      body: [
        "Yours, or Xale. Xale is the CRM built by the team behind Marketlube, so we say so: one record per student, a separate track for each university application, and Meta lead forms and WhatsApp coming straight in. If your team already works in another CRM, we connect your forms and ads to it instead, and the weekly report stays the same.",
        "Follow-up cadences, old leads and the questions a lead form should ask are covered on Xale's own site, so we don't repeat them here: start with Xale's page for study abroad teams.",
      ],
      links: [{ text: "Xale's page for study abroad teams", href: "https://www.xale.in/best-study-abroad-crm" }],
    },
  ],
  proof: [
    {
      caseStudy: "skymark-education",
      eyebrow: "Study abroad",
      // the CRM history in the founder's words of 13 Oct 2026, the long form (they replace the origin line of 12 Oct
      // and the EQ-2 wording of 8 Oct): what our team built and what it taught us is founder-reported; the move onto
      // Xale in March 2026 is xale.in's own account (its customer story of Skymark, read 13 Oct 2026). The conclave
      // pieces as the case study lists them
      body: "Skymark Education is a study abroad consultancy with six offices across Kerala, from Trivandrum to Kannur. We make its video and social media creatives, more than 60 videos a month, and run its Meta ads, with over ₹15 lakh of Meta ad spend behind them, as our team reports. We made the promo reel and an event film for its Abroad Edu Conclave, and designed skymark.in. Our team built a CRM for Skymark Education (reported by our team). Building it for a large consultancy gave us the research, the product thinking and the automation know-how that later helped us build a bigger product, Xale. Skymark moved onto Xale in March 2026, as xale.in's story of the move tells it.",
      stats: [
        { value: "60+", label: "video creatives a month", source: "Reported by our team, Sep 2026" },
        // no period: the founder gave none
        { value: "₹15+", label: "lakh of Meta ad spend, media only", source: "Reported by our team, Sep 2026" },
        // Skymark's own standing, not a result we claim
        { value: "2,042", label: "Google reviews across Skymark's six offices, rated 4.6 to 4.9", source: "Our sum of Google Maps counts, 30 Sep 2026" },
      ],
      links: [
        { text: "Read the Skymark Education case study", href: "/case-studies/skymark-education" },
        { text: "See the reels", href: "/work/skymark-reels" },
      ],
    },
    {
      caseStudy: "clarix",
      eyebrow: "Admission and career guidance",
      // CLARIX_ADS and the verified ranking row (2 Oct 2026); no spend figure on this page (CONSENT-REGISTER §8)
      body: "Clarix Education helps Class 12 students and their parents choose a college, a course and a career, from offices in Kochi and Calicut. Its Meta ads brought in 1,466 lead-form enquiries in the 2026 admission season, at ₹262 each on the 87 ads that brought enquiries in. One idea, “Build your career”, run as eight ads, brought 742 of them at ₹215 each, and its version for parents brought 145 at ₹185 (Meta's count).",
      stats: [
        { value: "1,466", label: "lead-form enquiries from Meta ads in the 2026 admission season", source: "Meta's count, Clarix's export to 3 Oct 2026" },
        { value: "₹262", label: "per enquiry, on the 87 ads that brought enquiries in", source: "Meta's count" },
        { value: "#2", label: "on Google for “best bca colleges in kerala”", source: "Our screenshot from Kerala, 2 Oct 2026" },
      ],
      links: [{ text: "Read the Clarix Education case study", href: "/case-studies/clarix" }],
    },
  ],
  // Xale's figures as xale.in's fact sheet states them (https://www.xale.in/xale-facts, read 12 Oct 2026), with that
  // page's own date; "best study abroad industry crm" is a verified row (2 Oct 2026)
  xale: {
    text: "Skymark runs on Xale today, and Clarix's team works its leads in it, as reported by Xale. Xale is the CRM built by the team behind Marketlube: 10,000+ new leads captured every month and 150+ user seats in its largest single workspace (Xale's platform figures, September 2026). On Google, searched from Kerala on 2 October 2026, xale.in was on the first page for “best study abroad industry crm” (our screenshot).",
    links: [{ text: "Read the Xale case study", href: "/case-studies/xale" }],
  },
  faqTitle: "Questions consultancies ask us",
  // two informational answers (1 and 2), so FAQPage markup carries exactly those two
  faqs: [
    {
      // moved word for word from /industries/education (push 23)
      question: "What does a study-abroad consultancy spend on ads?",
      answer:
        "Most start between ₹60,000 and ₹1.5 lakh a month in media for two or three destination countries, plus a flat management fee. Cost per lead swings widely by country and course, so we report cost per counselling session and per file opened. Those are the numbers that actually drive revenue.",
      informational: true,
    },
    {
      // carries the hub's moved "6–9 months" benchmark
      question: "How early should we start marketing for an intake?",
      answer:
        "Six to nine months before it: that is the lead window we plan before each study abroad intake. Families take months to decide, and in the accounts we run, enquiries cost more as deadlines close in. Deadlines differ by country and course, so check each one's official dates; our education marketing calendar maps Kerala's own season.",
      informational: true,
      link: { text: "education marketing calendar", href: "/blog/education-marketing-calendar-kerala" },
    },
    {
      question: "Do you work with admission and career-guidance consultancies too?",
      answer:
        "Yes. Clarix Education, which helps Class 12 students and their parents choose a college, a course and a career in India, is one of them; its case study shows the Meta ads, the website and the search work. The job is much the same as for study abroad: one family decision, a counsellor and a season to time it to.",
      link: { text: "its case study", href: "/case-studies/clarix" },
    },
    {
      // Xale platform release (links.md "Industries"): the closing sentence and its link to xale.in's own guide
      // ("How to Choose a Study Abroad CRM: 10-Step Guide", read 12 Oct 2026)
      question: "Do we have to move our leads to Xale?",
      answer:
        "No. Xale is the CRM built by the team behind Marketlube, and Skymark and Clarix both work in it, but we can connect your ads and forms to the CRM you already use and report from there. If you are still choosing one, Xale's ten-step guide shows what to test before you sign.",
      link: { text: "Xale's ten-step guide", href: "https://www.xale.in/how-to-choose-a-study-abroad-crm" },
    },
    {
      // the coaching guidelines bind anyone engaged in coaching, whatever its size (fact check, 8 Oct 2026, 22:00 IST)
      question: "Can you also market our IELTS or language classes?",
      answer:
        "Yes. A language class sells like a batch, with a start date, a test date and a fee, so its campaigns run to those dates. Those ads also fall under the consumer authority's 2024 coaching guidelines, which count tuition as coaching and apply to anyone who coaches, not only to centres with more than fifty students: no guaranteed scores or selections, and a student's name or photo only with written consent taken after their result. We haven't published a case study for a language class yet.",
    },
    {
      question: "Do you work with consultancies outside Kerala, or in the Gulf?",
      answer:
        "Yes, across India, from our office in Calicut. Many of the parents who pay work in the Gulf, so their campaigns run in Gulf evenings; our guide to targeting Gulf NRIs on Facebook and Instagram covers how. We don't have an office in the Gulf.",
      link: { text: "targeting Gulf NRIs on Facebook and Instagram", href: "/blog/how-to-target-nris-facebook-ads" },
    },
  ],
  cta: {
    eyebrow: "Study abroad marketing",
    title: "Plan your next intake.",
    lead: "Tell us which countries and intakes you're selling and what a counselling session is worth to you. We'll come back with a plan in writing, built as one team in Calicut so every rupee you spend has to earn its keep.",
  },
  closing: {
    text: "Not a consultancy? Our education marketing page covers schools, colleges, academies, training institutes and coaching centres.",
    link: { text: "education marketing page", href: "/industries/education" },
  },
  // the posts: src/content/reading.ts segments["education/study-abroad-consultancies"]
  reading: { title: "Reading for consultancy teams." },
  services: ["video-production", "social-media-marketing", "performance-marketing", "seo", "web-development", "crm-development"],
  schema: {
    serviceType: "Study abroad consultancy marketing",
    audienceType: "Study abroad and education consultancies",
    state: "Kerala",
  },
  intentCheck: {
    date: "2026-10-08",
    source:
      "serps.md (DuckDuckGo 7 Oct: 'study abroad consultancy marketing' 6 study abroad agency pages and 3 guides in 10; 'digital marketing for study abroad consultants kerala' five Kerala agency pages), demand.md §5, discover-analysis.md §2, Google autocomplete re-read 8 Oct 14:40 IST and again 15:59 IST",
    // googleRead: Google's own first page for "study abroad marketing", from the 9 Oct Cowork report (STEP 4 search 4) when it lands
  },
  // about 8 to 10 January 2027
  gate: { day90: "2027-01-08" },
  updated: "2026-10-09", // RELEASE_DAY (push 23): the page goes live
};
