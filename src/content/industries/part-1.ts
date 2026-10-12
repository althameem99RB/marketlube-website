/**
 * Industries part 1 — real-estate, healthcare, education, restaurants-cafes,
 * hotels-tourism, retail-ecommerce (seo-architecture.md §2.3).
 *
 * Rules: titles ≤ 47 chars (suffix added by the page), meta descriptions
 * 140–160, every solution maps to a live service slug. `benchmarks` are
 * industry-typical planning targets, never client results. Compliance
 * FAQs (RERA, medical ads, coaching ads, dark patterns) are written to be
 * accurate as of 2026 — re-check them when the rules change.
 *
 * Phase B (SEO-KEYWORDS §1.4, PRACTICES §2.1 and §3): every `h1` kicker
 * carries the page's primary keyword and Kerala, the same place as the
 * title; industry pages target "[industry] marketing agency kerala", never
 * national head terms. FAQ `informational: true` = FAQPage markup
 * (regulations, ranges, timelines, neutral comparisons only).
 */
import type { Industry } from "@/content/types";

export const industriesPart1: Industry[] = [
  /* ———————————————————————— Real estate ———————————————————————— */
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: "Building2",
    short: "Qualified buyers and booked site visits for Kerala builders and realtors.",
    keyword: "real estate digital marketing agency Kerala",
    title: "Real Estate Digital Marketing Agency in Kerala",
    metaDescription:
      "Real estate digital marketing agency in Kerala for builders and realtors like Hiline Developers and Big Deals Realtors: lead ads, WhatsApp funnels. Talk to us.",
    h1: "Real estate digital marketing agency in Kerala",
    tagline: "Real estate.",
    summary:
      "Marketlube is a real estate digital marketing agency in Calicut that turns ad spend into booked site visits for Kerala builders and realtors, like Hiline Developers and Big Deals Realtors in Calicut. We run RERA-compliant lead campaigns, route every enquiry to WhatsApp and a CRM within minutes, and shoot the walkthrough films that get Gulf NRI buyers to book a visit.",
    challenges: [
      { title: "Leads that go cold in an hour", body: "A lead form fills at 11pm, sales calls back at noon the next day, and the buyer has already spoken to two other builders. Speed to lead decides more bookings than the ad itself." },
      { title: "Your best buyers live in another time zone", body: "Much of Kerala's apartment and villa demand comes from Malayalis working in Dubai, Doha, Riyadh and Muscat. They browse at 10pm Gulf time and decide during trips home. Neither fits a 10-to-6 sales desk." },
      { title: "Portals, brokers and ads blur together", body: "When 99acres, MagicBricks, channel partners and paid ads all feed one sales team through different WhatsApp numbers, nobody can say which rupee sold the flat, so budget gets cut from what's working." },
      // the Dubai off-plan guide covers both (SEO-V2 §5.1 #8d)
      { title: "Compliance on every creative", body: "Kerala projects must carry their K-RERA registration number and QR code on every ad, and Dubai adverts need a Trakheesi permit, plus a Madmoun QR code on print and video. Miss it and the launch becomes a liability.", link: { text: "Dubai adverts need a Trakheesi permit", href: "/blog/real-estate-lead-generation-dubai" } },
    ],
    solutions: [
      { title: "Lead campaigns that qualify", body: "Meta and Google campaigns with budget, location and possession-timeline questions built into the form, so sales spends the day on buyers, not browsers.", service: "performance-marketing" },
      { title: "Gulf-timed NRI campaigns", body: "Separate campaigns for Malayalis in all six GCC countries, scheduled for Gulf evenings and weekends, with creative that answers NRI questions: home loans, power of attorney, rental management.", service: "performance-marketing" },
      // Xale platform release (docs/research/xale-platform-2026-10-12: plan.md 4.7, narrative.md 3.7, links.md "Industries"):
      // each CRM step says once that the CRM is built on Xale, a fact about our delivery, labelled "reported by our team"
      // on its first use on the page, and links one xale.in page (in xale-urls.txt). Never "Xale for" this industry
      { title: "WhatsApp + CRM speed to lead", body: "Click-to-WhatsApp and form leads land in one CRM built on Xale (reported by our team), auto-assigned by project and language, with the brochure sent in seconds and a call reminder waiting for the rep.", service: "crm-development", link: { text: "CRM built on Xale", href: "https://www.xale.in/crm-for-small-business" } },
      { title: "Walkthrough films and reels", body: "Drone, sample-flat and neighbourhood films cut for Reels, YouTube and WhatsApp: the site visit a buyer in Dubai can take before booking the real one.", service: "video-production" },
      { title: "Project microsites", body: "Fast project pages with floor plans, an EMI calculator, brochure capture, call tracking and the RERA details in place, built to convert paid traffic, not just look expensive. Our page on web design for Calicut businesses shows the sites we've built.", service: "web-development", link: { text: "web design for Calicut businesses", href: "/web-design-company-calicut" } },
      { title: "Offline conversions", body: "Site visits and bookings flow from the CRM, built on Xale, back to Meta and Google, so the algorithms learn which enquiries become buyers and stop chasing cheap form fills.", service: "crm-development", link: { text: "built on Xale", href: "https://www.xale.in/platform" } },
    ],
    playbook: [
      { title: "Position the project", body: "Buyer persona, price anchor and the one reason to visit this month, written separately for the Kerala buyer and the Gulf NRI." },
      { title: "Launch the lead engine", body: "Qualifying forms, click-to-WhatsApp and RERA details on every creative, with Meta and Google live and tracked end to end." },
      { title: "Nurture to the visit", body: "Instant brochure, a rep call within minutes, then walkthrough reels and reminders until the site visit and pickup are confirmed." },
      { title: "Close the loop", body: "Visits and bookings sent back to the ad platforms each week, and budget moved to the channels that sell units, not leads." },
    ],
    benchmarks: [
      { value: "< 5 minutes", label: "target first response to every new enquiry" },
      { value: "5–10%", label: "lead-to-site-visit goal we plan paid campaigns around" },
      { value: "24/7", label: "WhatsApp cover target across India and Gulf hours" },
    ],
    faqs: [
      // K-RERA has required the project's QR code beside the registration number and website on every
      // advert since 1 Sep 2023: Constro Facilitator, 25 Aug 2023 (read 4 Oct 2026),
      // https://constrofacilitator.com/kerala-rera-makes-qr-code-mandatory-for-real-estate-projects-from-sep-1/
      { question: "Do our property ads need RERA details?", answer: "Yes. In Kerala, a project that needs K-RERA registration can't be advertised before it's registered, and every ad and landing page must show the registration number, the K-RERA website and, since 1 September 2023, the project's QR code. In Dubai, every property ad needs a Trakheesi permit from the Dubai Land Department, and print and video ads also carry a Madmoun QR code. We build both into our templates so no creative ships without them.", informational: true },
      { question: "Can you reach NRI buyers in the Gulf?", answer: "It's the core of the playbook. We run separate campaigns for Malayalis in the UAE, Saudi Arabia, Qatar, Oman, Kuwait and Bahrain, timed to Gulf evenings and weekends, and push hardest before the summer-vacation and December trips home, when families book visits. NRIs can buy residential and commercial property in India (not agricultural land), so creative answers the practical questions: NRI home loans, power of attorney and rental management." },
      { question: "How much should a builder budget for a launch?", answer: "Most Kerala launches run ₹1.5–3 lakh a month in media for the first 60–90 days; a single-tower project in a smaller town can start nearer ₹75,000. Dubai off-plan campaigns usually start from AED 15,000 a month. Our management fee is a flat retainer, never a percentage of spend, and the ad accounts stay in your name.", informational: true },
      // Xale platform release: our build is on Xale (the label is on the page once, in the first CRM step); the figure is unchanged
      { question: "Do you build the CRM, or work with ours?", answer: "Either. If you already run Zoho, LeadSquared, Salesforce or a property CRM, we connect every ad source and WhatsApp number to it. If leads live in phones and spreadsheets, we build a lightweight real estate CRM on Xale (typically ₹2–5 lakh) that assigns every enquiry, tracks the site visit and sends bookings back to the ad platforms." },
      { question: "Should we rely on property portals or run our own ads?", answer: "Both, measured separately. Portals such as 99acres and MagicBricks in India, or Property Finder and Bayut in Dubai, catch active searchers; your own Meta and Google campaigns build demand and keep the data. With source tracking in the CRM, you'll see cost per site visit by channel within two months and can move budget on evidence.", informational: true },
    ],
    services: ["performance-marketing", "crm-development", "video-production", "web-development"],
    art: { type: "media", key: "hilineLaptop" },
  },

  /* ———————————————————————— Healthcare ———————————————————————— */
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: "Stethoscope",
    short: "Ethical patient growth for hospitals, clinics and dental practices, Kerala to the Gulf.",
    keyword: "healthcare digital marketing agency Kerala",
    title: "Healthcare Digital Marketing Agency in Kerala",
    metaDescription:
      "Healthcare marketing for hospitals, clinics and dental practices in Kerala and the Gulf: local SEO, compliant ads, booking-ready websites and a patient CRM.",
    h1: "Healthcare digital marketing agency in Kerala for clinics and hospitals",
    tagline: "Healthcare.",
    summary:
      "Marketlube is a healthcare digital marketing agency in Calicut helping hospitals, clinics, dental practices and Ayurveda centres in Kerala and the GCC fill their appointment books. We combine local SEO, campaigns written within Indian and Gulf medical-advertising rules, booking-ready websites and a patient CRM that cuts no-shows.",
    challenges: [
      { title: "Patients choose on the map", body: "Many first appointments start in Google's map pack, from searches like 'dentist near me', 'ortho hospital Kozhikode' or 'skin clinic Karama'. That's where rating, review count and a complete profile beat a prettier website." },
      { title: "Rules shape every claim", body: "Indian medical-ethics rules stop doctors soliciting patients, the Drugs and Magic Remedies Act bans advertising remedies for a list of conditions, and Gulf regulators pre-approve health ads. Generic agency copy breaks at least one of them." },
      { title: "Enquiries that never become visits", body: "A WhatsApp message at 9pm asking what a knee replacement costs gets answered the next afternoon, and the consultation goes elsewhere. Booked slots that don't show cost the same empty chair." },
      { title: "Ad platforms guard health data", body: "Meta has removed health-condition targeting and tightened what health advertisers can track, and Google restricts ads for many treatments and medicines. Campaigns have to run on services, locations and consented first-party data." },
    ],
    solutions: [
      { title: "Local SEO and Google Maps", body: "Complete Business Profiles for every branch and senior doctor, treatment pages written the way patients search, and a review request sent at the right moment after each visit.", service: "seo" },
      { title: "High-intent search campaigns", body: "Google Search for treatments people book now, such as implants, cataract, IVF consults and physiotherapy. Campaigns are built on services and locations, with every claim checked before it goes live.", service: "performance-marketing" },
      { title: "Awareness within the rules", body: "Meta campaigns for health camps, screening drives, new departments and Gulf Malayalis planning treatment at home, kept informative, approved and free of outcome promises.", service: "performance-marketing" },
      { title: "Booking-ready websites", body: "Doctor profiles, speciality pages, OPD timings and one-tap booking or WhatsApp on every page. Fast on a 4G phone and bilingual where the audience needs it.", service: "web-development" },
      // Xale platform release (plan.md 4.7, links.md "Industries"): the clause, its label and one link to xale.in/platform
      { title: "Patient CRM and reminders", body: "Calls, forms and WhatsApp in one inbox, routed by department, with appointment reminders that cut no-shows, in a CRM built on Xale (reported by our team). Patient data stays minimal, consented and role-restricted.", service: "crm-development", link: { text: "built on Xale", href: "https://www.xale.in/platform" } },
      { title: "Doctor-led explainers", body: "Short, factual videos where your specialists answer what patients actually ask: recovery time, cost ranges, when to worry. Education builds trust that promotion can't.", service: "video-production" },
    ],
    playbook: [
      { title: "Compliance brief first", body: "What each speciality can and can't say under Indian rules and DHA, DoH or MoPH standards for Gulf branches, agreed before any copy." },
      { title: "Fix the front door", body: "Google profiles, speciality pages and booking routes, so demand that already exists stops leaking to the clinic down the road." },
      { title: "Switch on demand", body: "Search for high-intent treatments first, then Meta for camps, launches and GCC patients planning care in Kerala." },
      { title: "Measure booked, not clicked", body: "The CRM tracks enquiry to consultation to procedure; monthly reviews move budget to departments with spare capacity." },
    ],
    benchmarks: [
      { value: "< 15 minutes", label: "target reply to appointment enquiries in OPD hours" },
      { value: "Top 3", label: "Google Maps goal for core treatments near each branch" },
      { value: "80%+", label: "show-up goal for booked appointments, with reminders" },
    ],
    faqs: [
      { question: "Can hospitals and doctors advertise in India?", answer: "Hospitals and clinics can promote their services, facilities and specialities, but medical-ethics rules restrict individual doctors from soliciting patients, and the Drugs and Magic Remedies Act bans advertising remedies for the conditions it lists. ASCI also expects every health claim to be substantiated. We build campaigns around access and education: specialists, timings, technology and camps. Testimonials and outcome claims stay out of ads.", informational: true },
      { question: "What about clinics in Dubai, Abu Dhabi or Qatar?", answer: "Health advertising in the Gulf is approved before it runs. In Dubai, the DHA approves medical ads and sets standards for medical content on social media; Abu Dhabi's DoH and the federal MOHAP run their own approvals, and Qatar's Ministry of Public Health polices healthcare ads on social platforms. We build the approval step into the content calendar so campaigns don't stall.", informational: true },
      { question: "Which works better for a clinic, Google or Instagram?", answer: "Google first for most specialities: someone searching 'ENT doctor Calicut' or 'dental implant cost Kozhikode' wants an appointment now. Instagram and Facebook suit dental aesthetics, dermatology, health camps and Ayurveda, and reach Gulf Malayalis who plan treatment for trips home. Plan from about ₹50,000 a month in media in Kerala and AED 5,000+ in the UAE.", informational: true },
      { question: "Can you market Ayurveda treatments and wellness packages?", answer: "Yes, including the Karkidakam season from mid-July to mid-August, when Kerala's monsoon rejuvenation packages peak, and winter programmes for GCC and European guests. Ayurveda falls under the same remedy-advertising limits, so we sell the physicians, the programme and the experience, never cures." },
      // Xale platform release (plan.md 2.2 rule 7): no "a CRM you own". The data and its export are yours, in a workspace in
      // your organisation's name; the platform is Xale Private Limited's
      { question: "How do you handle patient data?", answer: "Minimally. Forms collect only what the front desk needs, the data sits in a workspace in your organisation's name, with access by role, and it is yours to export at any time. We never upload patient lists to ad platforms without consent. India's DPDP Act and Gulf health-data rules make that the only safe default." },
    ],
    services: ["seo", "performance-marketing", "web-development", "crm-development", "video-production"],
    art: {
      type: "mock",
      variant: "browser",
      brand: "Tidewell Clinic",
      palette: ["#061529", "#3cc4ff", "#eef7ff"],
      headline: "Same-day appointments",
      mark: "T",
    },
  },

  /* ———————————————————————— Education ———————————————————————— */
  /*
   * 7 Oct 2026 (founder: "best academy marketing agency in kerala, lets try to rank on this keyword too"):
   * this page owns the singular "best ... agency" query (SEO-KEYWORDS §0 rule 1), so "Academy" joins the
   * title, the H1 names schools, colleges and academies (keeping "Education marketing agency in Kerala"
   * verbatim), and the capsule, a fifth challenge and two hiring FAQs tell the founder's story: one team for
   * creatives and video, websites and landing pages, Meta and Google ads and SEO, with the enquiries in Xale.
   * The how-to intent ("coaching centre marketing strategy") is E6's, linked from the challenge and an FAQ.
   * Plan, evidence and the map of who owns what: docs/research/academy-marketing-plan.md.
   */
  {
    slug: "education",
    name: "Education",
    icon: "GraduationCap",
    short: "Admissions for schools, academies, coaching centres and study-abroad firms.",
    keyword: "education marketing agency Kerala",
    title: "Education & Academy Marketing Agency in Kerala",
    metaDescription:
      "Education and academy marketing agency in Kerala: videos, ads, websites and SEO from one team, with enquiries in Xale, the CRM our team built. Plan your intake.",
    h1: "Education marketing agency in Kerala for schools, colleges and academies",
    tagline: "Education.",
    summary:
      "Marketlube is an education and academy marketing agency in Calicut for schools, colleges, academies, training institutes, coaching centres and study-abroad consultancies across Kerala and India. One team makes the creatives and videos, builds the website and landing pages, runs Meta and Google ads and SEO, and puts every enquiry in Xale, the AI-powered CRM built by the team behind Marketlube, or in the CRM you already use. We time campaigns to results and intakes, and judge them by admissions, not clicks.",
    // RELEASE_DAY (push 23): six buyer sections ('Which kinds of institutions do you market?'), 'training
    // institutes' in the capsule, the study-abroad spend FAQ and the 6–9 months benchmark moved to
    // /industries/education/study-abroad-consultancies, and links from the academies and timing FAQs.
    // 8 Oct 2026: an oil and gas training institute (Drillshore Academy) and our first tuition client
    // (Zealous Learning) join the academies FAQ (their case studies, push 21).
    // 7 Oct 2026: the academy rewrite above (title, H1, capsule, the fifth challenge, two FAQs, video production)
    // RELEASE_DAY (push 23, 9 Oct 2026)
    // RELEASE_DAY (SEO release 1, 12 Oct 2026): the CRM step's sentence to SafarDesk, the school transport design
    updated: "2026-10-12",
    challenges: [
      { title: "Admissions happen in narrow windows", body: "Plus-two, NEET and KEAM results land between May and July, and study-abroad demand bunches months ahead of the September and January intakes. Miss the window and a year of leads goes to whoever was already running." },
      { title: "Two buyers, one decision", body: "The student scrolls Reels. The parent, often working in the Gulf, pays the fee and asks about results, hostels and refunds. Creative that speaks to only one of them stalls at the counselling desk." },
      { title: "Counsellors drown in weak enquiries", body: "Cheap lead forms bring in class-eight students asking about MBBS abroad, and wrong numbers. Without scoring and a CRM, counsellors call the easiest leads, not the best ones." },
      { title: "Claims now carry legal risk", body: "The CCPA's 2024 coaching guidelines ban misleading claims about selections, ranks and job guarantees, and require written consent from toppers after they qualify. The old rank-banner playbook needs a rethink." },
      {
        title: "Five vendors, nobody owns the enquiry",
        body: "The poster designer, the reel maker, the ad agency, the web developer and the CRM vendor each report their own number. When the ad promises one batch and the page shows another, or enquiries wait in a sheet nobody owns, no one answers for the admission. The fix is one plan for every channel.",
        link: { text: "one plan for every channel", href: "/blog/coaching-centre-marketing-strategy" },
      },
    ],
    solutions: [
      { title: "Result-timed admission campaigns", body: "Meta and Google campaigns that start before results day, with separate audiences for students, Kerala parents and Gulf parents, and forms that ask course, year and budget.", service: "performance-marketing" },
      { title: "Webinar and seminar funnels", body: "Free counselling webinars and city seminars in Calicut, Kochi and Thrissur, plus Gulf sessions for NRI families. They turn cold audiences into booked counselling slots.", service: "performance-marketing" },
      // SEO release 1 (docs/research/product-seo-pages-2026-10-11/plan.md 4.1.6): one sentence to SafarDesk. Never past work.
      // Xale platform release (plan.md 3 decision 4, narrative.md 3.6): a ready product on the Xale platform with no customer
      // yet, the page's one "reported by our team" label; the Xale-first line before it is unchanged
      { title: "Counselling CRM", body: "Every enquiry lands in Xale, the CRM built by the team behind Marketlube, or in the CRM you already run: handed to a counsellor at the right centre, followed up on WhatsApp and calls, and tracked from enquiry to fee paid, so no lead is forgotten. Need software, not marketing? See SafarDesk, a school transport system: a ready product on the Xale platform (reported by our team), with no customer yet.", service: "crm-development", link: { text: "SafarDesk, a school transport system", href: "/proposals/school-transport-management-system-kuwait" } },
      { title: "Faculty-led reels", body: "Teachers and counsellors explain exam patterns, visa steps and OET scores in 45 seconds, in Malayalam and English. Video like this builds trust before the first call.", service: "social-media-marketing" },
      { title: "Search for course and country", body: "Pages that answer 'study in Germany from Kerala', 'OET coaching Calicut' or 'NEET repeat batch fees', keeping enquiries coming between paid campaigns.", service: "seo" },
      { title: "Admission-ready websites", body: "Course pages with fees, batch dates and an application flow that works on a parent's phone in Riyadh, plus a landing page for each course or batch that says what its ad promised, tracked from first visit to fee paid.", service: "web-development" },
    ],
    // push 23 (spec §2.2): "Which kinds of institutions do you market?", six blocks with shareable ids, drawn by
    // <BuyerSections> after "What we do about it.". Copy: docs/research/education-segments-2026-10-08/build/pages/
    // education-buyer-sections.md, final after two fact checks (8 Oct 2026), word for word. Figures exactly as the
    // case studies print them, each with its label (CONSENT-REGISTER §1, §3, §10); the #consultancies card names
    // its clients only and shows while the study abroad page is indexable. Zealous is one-to-one tuition, never a
    // coaching centre; children are never shown (no images in the blocks).
    // Xale platform release (docs/research/xale-platform-2026-10-12/links.md "Industries"): each block's "Read next" ends
    // with the xale.in page that matches its buyer, one link a target (#training-institutes had its own since push 23):
    // /industries/academy under coaching, /industries/education under schools, /whatsapp-crm-for-education under colleges.
    // The fifth, /best-education-crm, is in the FAQ "What does one team handle". All five are in xale-urls.txt
    buyerSections: {
      label: "Who we market",
      h2: "Which kinds of institutions do you market?",
      lead: "We market six kinds of education business, and each one decides, pays and enrols differently. Across the education sector the tools are the same; the order, the timing and the proof are not. Each block below has its own link, so you can send the one that fits.",
      blocks: [
        {
          id: "consultancies",
          h3: "Study abroad and education consultancies",
          card: true,
          paragraphs: ["Students and their families choose a consultancy over months, and a parent working in the Gulf often pays. For study abroad and admission consultancies we run the reels, ads, destination pages and counselling CRM, and Skymark Education and Clarix Education are two of the consultancies we work for. Our page for them covers timing, budgets and the ad rules."],
          button: { label: "Marketing for study abroad consultancies", href: "/industries/education/study-abroad-consultancies" },
        },
        {
          id: "training-institutes",
          h3: "Academies and training institutes",
          paragraphs: ["We market institutes. We don't teach marketing courses. For owners of training institutes and career academies selling job-oriented courses, diplomas and short skill programmes to learners after Plus Two or a degree: the learner chooses, a parent often pays, and many have a Gulf job in mind, so batches fill all year, with a push after the results.", "Our training institute marketing leads with the job the course leads to, stated honestly: ASCI's education guidelines rule out “100%” job claims, and a placement figure needs the batch size beside it. We make Malayalam presenter reels, run course campaigns and the institute's own placement drives separately, and report cost per enquiry by course.", "Drillshore Academy, an oil and gas training institute in Kochi: its course campaigns brought in 5,761 lead-form enquiries at ₹47 each, one rig-training campaign 2,877 at ₹33 each, and its placement drives 9,602 job applications at ₹5.67 each, counted apart (Meta's count, to 4 Oct 2026). VONA School of Design: 50+ admissions in 45 days from ₹1.5 lakh of Meta ad spend, as our team reports."],
          readNext: [{ label: "How to market a training institute", href: "/blog/how-to-market-a-training-institute" }, { label: "What admission ads can claim", href: "/blog/education-admission-marketing-kerala" }, { label: "Drillshore Academy case study", href: "/case-studies/drillshore-academy" }, { label: "VONA School of Design case study", href: "/case-studies/vona-school-of-design" }, { label: "Xale's CRM for academies", href: "https://www.xale.in/best-academy-crm" }],
        },
        {
          id: "coaching-and-tuition",
          h3: "Coaching centres and tuition",
          paragraphs: ["Parents choose for school-age students, including families in the Gulf who buy online tuition; students choose for themselves for entrance and PSC coaching. Coaching institute marketing, as we run it, follows the exam calendar and the school term: batch pages with fees and dates, parent-facing reels, demo-class offers and lead forms, and a topper's written consent taken only after the result, as the consumer authority's 2024 coaching guidelines require (they count tuition as coaching). Campaigns for younger students speak to their parents, never to the children.", "Zealous Learning, one-to-one tuition for classes 5 to 12: on 5 Sep 2026 three hook videos went live for its centres on almost the same budget, and by 4 Oct they had brought 227, 198 and 38 enquiries, at ₹36.74, ₹42.65 and ₹215.23 each (Meta's count). Our team reports scaling the winner up afterwards.", "Language academies for OET, IELTS and German run on the same batch logic, timed to test dates and overseas recruitment drives. Sports and activity academies, where parents pay and a demo class fills the batch, work the same way."],
          readNext: [{ label: "Coaching centre marketing strategy", href: "/blog/coaching-centre-marketing-strategy" }, { label: "Zealous Learning case study", href: "/case-studies/zealous-learning" }, { label: "Xale's CRM template for coaching and skill academies", href: "https://www.xale.in/industries/academy" }],
        },
        {
          id: "schools",
          h3: "Schools and preschools",
          paragraphs: ["Parents decide, months before the school year starts; our 2027 admissions calendar has the months for each board. We build admission pages that open on the right grade for each campaign, run parent campaigns that reach Gulf-based parents in their evenings and count campus visits as well as enquiries: lead generation for schools judged by visits and admissions, not form fills. CBSE schools also have to show their fees on their website and the Appendix IX mandatory public disclosure in a prominent place, so we build those as proper pages. Preschool marketing works the same way, for parents of toddlers, with more weight on safety, the daily routine and a visit.", "DiYES International School, a Cambridge school in Trivandrum taking children from 18 months to Grade 6: the admissions page we built for it has three campaign-matched headlines, four places to enquire and 11 transport routes on a map, and its Google Search ads point to that page, as Google's Ads Transparency Center showed on 29 Sep 2026."],
          readNext: [{ label: "Digital marketing for schools", href: "/blog/digital-marketing-for-schools" }, { label: "Our 2027 admissions calendar", href: "/blog/education-marketing-calendar-kerala" }, { label: "Landing page checklist", href: "/blog/landing-page-checklist" }, { label: "SEO for schools and colleges", href: "/blog/seo-for-educational-institutions" }, { label: "DiYES International case study", href: "/case-studies/diyes" }, { label: "Xale's CRM template for schools and institutes", href: "https://www.xale.in/industries/education" }],
        },
        {
          id: "colleges",
          h3: "Colleges and universities",
          paragraphs: ["Students and parents decide together, from the Plus Two results through university registration. Our higher education marketing builds a page for each programme, runs campaigns from results day, offers help with the university's online application as the reason to enquire, and works higher education lead generation through a counselling CRM. Nursing and paramedical colleges get campaigns that name every approval exactly. Parents in the Gulf weigh NRI-quota seats too, so we reach them in their own evenings.", "We haven't published a college case study yet. The nearest proof is Clarix Education, a college-guidance brand: its guides reached #2 on Google for “best bca colleges in kerala” (our screenshot from Kerala, 2 Oct 2026), which shows what students search before they choose."],
          readNext: [{ label: "Digital marketing for colleges and universities", href: "/blog/digital-marketing-for-colleges" }, { label: "SEO for colleges and schools", href: "/blog/seo-for-educational-institutions" }, { label: "Our 90-day admission plan", href: "/blog/education-admission-marketing-kerala" }, { label: "Targeting Gulf NRIs on Facebook and Instagram", href: "/blog/how-to-target-nris-facebook-ads" }, { label: "Clarix Education case study", href: "/case-studies/clarix" }, { label: "Xale's WhatsApp CRM for education teams", href: "https://www.xale.in/whatsapp-crm-for-education" }],
        },
        {
          id: "edtech",
          h3: "Edtech and online academies",
          paragraphs: ["Learners and families buy from anywhere, in Kerala and abroad. As an edtech marketing agency we run Malayalam reels, organic growth and paid campaigns split by market, because an enquiry from a Gulf family costs more and has to be judged on its own.", "TasHeel Moral Academy, an online Quran and Arabic academy: 39,064 Instagram followers on 29 Sep 2026 (a public count), from about 300 at the start, as our team reports. Zealous Learning's online tuition: 124 enquiries from Kerala families at ₹249.63 each and 18 from Gulf families at ₹810.37 each (Meta's count, 13 Jun 2024 to 4 Oct 2026). And Xale, the CRM built by the team behind Marketlube, was on Google's first page for “best edtech industry crm”, searched from Kerala on 2 Oct 2026 (our screenshot)."],
          readNext: [{ label: "EdTech marketing strategy", href: "/blog/edtech-marketing-strategy-india" }, { label: "Social media marketing for educational institutions", href: "/blog/social-media-marketing-for-educational-institutions" }, { label: "TasHeel Moral Academy case study", href: "/case-studies/tasheel-moral-academy" }, { label: "Zealous Learning case study", href: "/case-studies/zealous-learning" }, { label: "Xale CRM case study", href: "/case-studies/xale" }],
        },
      ],
    },
    playbook: [
      { title: "Map the calendar", body: "Result dates, exam windows and intake deadlines for every course, so budget peaks when decisions are made, not after." },
      { title: "Build the counselling path", body: "CRM stages, lead scoring, WhatsApp templates and a first-call script, ready before the first rupee goes live." },
      { title: "Launch and learn", body: "Campaigns per course and audience, reported weekly as cost per counselling session and per enrolment, not just cost per lead." },
      { title: "Keep the off-season warm", body: "Reels, consented alumni stories, SEO and retargeting between intakes, so the next season starts with an audience." },
    ],
    benchmarks: [
      { value: "< 10 minutes", label: "first-call target for new enquiries in admission season" },
      { value: "20–30%", label: "enquiry-to-counselling-session goal we plan around" },
      // push 23: "6–9 months", the study-abroad lead window, moved to /industries/education/study-abroad-consultancies (its FAQ 2)
    ],
    faqs: [
      // hiring questions (no FAQPage markup): the academy scope and the one-team offer, 7 Oct 2026
      {
        // push 23: the closing clause points to the buyer sections above (#training-institutes, #coaching-and-tuition)
        question: "Do you market academies and coaching centres too?",
        answer: "Yes. Our published education work covers an online academy (TasHeel Moral Academy), a new design school (VONA School of Design), an oil and gas training institute (Drillshore Academy), a college-guidance brand (Clarix Education), a study-abroad consultancy (Skymark Education), a Cambridge school (DiYES International) and a tuition brand for classes 5 to 12 (Zealous Learning). For coaching centres and skill academies, from entrance and PSC coaching to OET, IELTS, German, ACCA and aviation courses, the plan runs to each exam's calendar and each batch's start date; the sections on training institutes and on coaching and tuition above show how.",
        link: { text: "coaching centres and skill academies", href: "/blog/coaching-centre-marketing-strategy" },
        links: [
          { text: "training institutes", href: "#training-institutes" },
          { text: "coaching and tuition", href: "#coaching-and-tuition" },
        ],
      },
      {
        // Xale's figures as xale.in's fact sheet states them (https://www.xale.in/xale-facts, read 12 Oct 2026), with
        // that page's own date; its Google result as the 7 Oct
        // screenshot supports it (scrolled: no position, no place; docs/research/ranking-evidence/2026-10-07)
        question: "What does one team handle, and where do the enquiries go?",
        answer: "Creatives and short videos, the website and a landing page for each course or batch, Meta and Google ads, SEO, and the CRM the enquiries land in. That CRM is usually Xale, built by the team behind Marketlube: 10,000+ new leads captured every month and 150+ user seats in its largest single workspace (Xale's platform figures, September 2026), and VONA's leads were managed in it. In our founder's own Google search on 7 Oct 2026, Xale's academy CRM page was on the first page for “best academy crm”, the first result after the sponsored one. Already on another CRM? We connect your ads and forms to it.",
        link: { text: "on the first page for “best academy crm”", href: "/case-studies/xale" },
        // Xale platform release (links.md "Industries"): the first "Xale" in the answer ("That CRM is usually Xale")
        links: [{ text: "Xale", href: "https://www.xale.in/best-education-crm" }],
      },
      {
        question: "When should we start admission campaigns?",
        answer: "Before the results, not after. For plus-two and entrance coaching, awareness starts in March and April and lead campaigns peak from results day through July. Study-abroad consultancies should start six to nine months before the September and January intakes, and language academies run all year with pushes before exam dates.",
        informational: true,
        // push 23: the study abroad page's link from the hub's own copy (beside the #consultancies card)
        link: { text: "Study-abroad consultancies should start six to nine months", href: "/industries/education/study-abroad-consultancies" },
      },
      { question: "Can we advertise our toppers and results?", answer: "Carefully. Under the CCPA's 2024 guidelines on coaching ads, you need the student's written consent taken after they've qualified, and the ad must disclose their rank, the course they took, its duration and whether it was paid, in the same font size as the claim. 'Guaranteed selection' and 100% placement claims are out. We set up consent capture and disclosure templates before the first creative.", informational: true },
      { question: "Do you target parents in the Gulf?", answer: "Yes. Many Kerala students' fees are paid by parents in the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain. We run parent-specific campaigns timed to Gulf evenings, with content on results, hostel safety and fees, and promote online or vacation batches to GCC-based students preparing for NEET and other entrance exams." },
      // push 23: "What does a study-abroad consultancy spend on ads?" moved word for word to /industries/education/study-abroad-consultancies (its FAQ 1)
      { question: "Can you promote OET, IELTS and German courses for nurses?", answer: "Yes. It's one of Kerala's busiest education niches. We plan around exam dates and overseas recruitment drives, target working nurses in Kerala and the Gulf, and keep claims about jobs and visas honest: no guarantees, clear fees and real batch dates." },
    ],
    services: ["performance-marketing", "video-production", "crm-development", "social-media-marketing", "seo", "web-development"],
    art: { type: "media", key: "skymarkLaptop" },
  },

  /* ———————————————————————— Restaurants & cafés ———————————————————————— */
  {
    slug: "restaurants-cafes",
    name: "Restaurants & Cafés",
    icon: "UtensilsCrossed",
    short: "Fuller weeknight tables and direct orders for restaurants, cafés and cloud kitchens.",
    keyword: "restaurant marketing agency Kerala",
    title: "Restaurant Marketing Agency in Kerala",
    metaDescription:
      "Restaurant marketing for cafés and cloud kitchens in Kerala and the Gulf: reels, Google Maps and branding, like the Damascas identity in Kozhikode. Let's talk.",
    h1: "Restaurant marketing agency in Kerala that fills weeknight tables",
    tagline: "Restaurants.",
    summary:
      "Marketlube is a restaurant marketing agency in Calicut for restaurants, cafés and cloud kitchens across Kerala and the GCC. We shoot reels that sell dishes, win Google Maps and reviews, design brands people photograph, and move regulars from delivery apps to direct WhatsApp orders, so weeknights fill, not just Fridays. Our restaurant work includes the brand identity for Damascas, a premium world-cuisine restaurant in Kozhikode.",
    challenges: [
      { title: "Weekends full, weeknights empty", body: "Friday and Sunday look after themselves. Tuesday dinner, weekday lunch and the monsoon months are where margins are won or lost, and generic 'visit us' posts don't move them." },
      { title: "Delivery apps own your customer", body: "Swiggy and Zomato in Kerala, Talabat and Deliveroo in the Gulf bring volume at commissions that typically run 20–30% of the bill, and the customer's number stays with the app." },
      { title: "Discovery happens on the map and the reel", body: "Diners choose from Google Maps, food-blogger reels and 'near me' lists. A 4.1 rating with stale photos loses to a 4.6 with last week's dishes, whatever the food tastes like." },
      { title: "Seasons swing the whole business", body: "Each season needs its own offer, creative and timing, from Ramadan iftars and late nights to Onam sadya pre-orders, Christmas cakes and the Gulf summer, when expat families fly home." },
    ],
    solutions: [
      { title: "Reels that sell a dish", body: "Weekly reels built around one dish, one moment or one person on the team, hooked in the first three seconds and captioned for mute, in Malayalam or English.", service: "social-media-marketing" },
      { title: "Food shoot days", body: "Planned shoots for menu, delivery-app and ad imagery, so every platform shows the same dish at its best instead of a dim phone photo.", service: "video-production" },
      { title: "Google Maps and reviews", body: "A complete, weekly-updated Business Profile with menu and photos, plus a review prompt at the table, so you rank for 'best biryani near me' and every review gets a reply.", service: "seo" },
      { title: "Local campaigns that fill slots", body: "Radius-targeted Meta and Google campaigns for weekday lunch, iftar, catering and events, measured against bookings and orders, not likes.", service: "performance-marketing" },
      { title: "Direct orders, not commissions", body: "Click-to-WhatsApp and search campaigns that send repeat customers to your own ordering link or WhatsApp catalogue, so the second order doesn't pay an app's cut.", service: "performance-marketing" },
      { title: "A brand people photograph", body: "Name, logo, signage, menus, cups and takeaway packaging designed as one system. The bag in a customer's reel is advertising you've already paid for.", service: "branding" },
    ],
    playbook: [
      { title: "Find the empty seats", body: "Covers by day, daypart and season from your POS and delivery data, to find the slots worth filling first." },
      { title: "Shoot and set up", body: "One shoot day, a refreshed Google profile, menu links and review prompts: the base every campaign builds on." },
      { title: "Run the calendar", body: "Weekly reels and slot-specific offers, with bigger pushes for Ramadan, Onam, Christmas and local festivals." },
      { title: "Own the regulars", body: "WhatsApp opt-ins, direct ordering and simple loyalty, so repeat guests come back without an app in the middle." },
    ],
    benchmarks: [
      { value: "4.5★+", label: "Google rating goal we build review flows toward" },
      { value: "3–4", label: "reels a week, the posting cadence we plan for" },
      { value: "< 24 hours", label: "target reply time to every Google review" },
    ],
    faqs: [
      { question: "How much does restaurant social media management cost?", answer: "For a single outlet in Kerala, most plans fall between ₹25,000 and ₹60,000 a month for content and management, with shoot days and a small ad budget on top. Multi-outlet brands and Gulf restaurants typically start from AED 3,500 a month. You get a fixed monthly scope in writing before we start.", informational: true },
      { question: "Should we work with food bloggers and influencers?", answer: "Yes, selectively. Kerala's food-creator scene can fill a new café in a weekend, but we pick creators by local audience and saves, not follower count, and brief them on one dish. In the UAE, anyone publishing paid or gifted promotions needs an Advertiser Permit from the UAE Media Council, so we check permits before booking.", informational: true },
      { question: "How do we reduce our dependence on Swiggy and Zomato?", answer: "Don't leave. Shift the repeat orders. Keep the apps for discovery, then use dine-in and takeaway guests, WhatsApp opt-ins and a direct ordering link to bring regulars to your own channel, where there's no commission and you keep the relationship. The same playbook works alongside Talabat and Deliveroo in the Gulf." },
      { question: "What's the busiest season to market a restaurant in Kerala?", answer: "For many Malabar restaurants it's Ramadan, which moves about 11 days earlier each year and brings iftar specials, late-night menus and catering. Then Onam, Christmas and New Year, and the summer and December weeks when Gulf families are home. The monsoon usually needs a delivery and comfort-food push instead.", informational: true },
      { question: "Do you design menus, signage and packaging too?", answer: "Yes. Branding, menus, signage and takeaway packaging are done in-house, with bilingual English–Arabic layouts for GCC outlets. Chains in India also need menus that follow FSSAI display rules, such as calorie counts for brands with ten or more outlets." },
    ],
    services: ["social-media-marketing", "video-production", "branding", "seo", "performance-marketing"],
    art: { type: "media", key: "teaSign" },
    // RELEASE_DAY (push 24a, SpiderWorks plan 24a-10): the capsule names the Damascas identity in its brand study's words;
    // the meta with Damascas (24a-9)
    updated: "2026-10-10",
  },

  /* ———————————————————————— Hotels & tourism ———————————————————————— */
  {
    slug: "hotels-tourism",
    name: "Hotels & Tourism",
    icon: "Hotel",
    short: "Direct bookings for resorts and experiential stays across Kerala.",
    keyword: "hotel & resort digital marketing Kerala",
    title: "Hotel & Resort Digital Marketing in Kerala",
    metaDescription:
      "Hotel and resort digital marketing in Kerala: Instagram, resort films and brand identities, like Ynad Mount Resort's brand guidelines. Plan your season.",
    h1: "Hotel & resort digital marketing in Kerala for direct bookings",
    tagline: "Hospitality.",
    summary:
      "Marketlube is a hotel and resort digital marketing agency in Calicut for resorts and experiential stays across Kerala, from Instagram growth for hill and forest resorts to brand guidelines and an AI film for Ynad Mount Resort. We run the Instagram and resort films that win bookings back from the OTAs, and can build a direct-booking website and rank it where trips are planned.",
    challenges: [
      { title: "OTAs take the margin", body: "Booking.com, MakeMyTrip, Agoda and Expedia fill rooms, then keep 15–25% of every stay and the guest's contact details. A property that sells mostly through OTAs is paying rent on its own guests." },
      { title: "A website that can't take a booking", body: "Slow galleries, a 'contact us for rates' form and no live availability send guests straight back to the OTA, often after they found you on Instagram." },
      { title: "Seasons pull in opposite directions", body: "October to March brings peak domestic and European demand; the monsoon brings Ayurveda guests and Gulf families escaping 45° summers. One generic campaign can't serve both." },
      { title: "Guests decide on visuals", body: "Travellers compare a dozen properties on Instagram and Google in minutes. Dated photos, no reels and unanswered reviews lose the shortlist before price is even considered." },
    ],
    solutions: [
      { title: "Direct-booking websites", body: "Fast, image-led sites with a live booking engine, book-direct perks and WhatsApp on every page, all connected to the channel manager you already use.", service: "web-development" },
      { title: "Search and Google Hotels", body: "Destination pages for Wayanad, Munnar, Alleppey, Kumarakom or Varkala, a complete Business Profile and free booking links in Google Hotels, so you show up where trips start.", service: "seo" },
      { title: "Instagram that sells the stay", body: "A feed and reels plan built around rooms, food, experiences and seasons, with creator stays chosen for reach and saves rather than vanity numbers.", service: "social-media-marketing" },
      { title: "Resort films", body: "Drone, room and experience films cut for Reels, YouTube and the website hero: the walk-through that gets a guest to book without calling first.", service: "video-production" },
      { title: "Domestic and Gulf demand", body: "Meta and Google campaigns for Bengaluru and Chennai weekenders, Kerala staycations and GCC families planning monsoon trips.", service: "performance-marketing" },
      { title: "Retargeting that beats the OTA", body: "Remarketing to site visitors and past guests with a direct-only perk, such as an upgrade, breakfast or a spa session, so the last click lands on your own engine.", service: "performance-marketing" },
    ],
    playbook: [
      { title: "Audit the booking path", body: "We look at channel mix, rate parity, site speed and the booking engine to find where direct bookings leak before spending on ads." },
      { title: "Rebuild the shop window", body: "Website, Google profile, photography and a first set of reels that make the property look as good as it is." },
      { title: "Season-by-season demand", body: "Peak, monsoon and festival campaigns planned six to eight weeks ahead, for domestic, NRI and Gulf audiences separately." },
      { title: "Grow the direct share", body: "Direct versus OTA revenue tracked monthly, with remarketing and past-guest campaigns doing the heavy lifting." },
    ],
    benchmarks: [
      { value: "15–25%", label: "typical OTA commission each direct booking saves" },
      { value: "35%+", label: "direct-booking share of revenue we plan toward" },
      { value: "6–8 weeks", label: "lead time we plan every seasonal campaign on" },
    ],
    faqs: [
      { question: "How do we get more direct bookings and fewer OTA bookings?", answer: "Don't switch the OTAs off. Use them for discovery and win the returning guest. That means a website with a live booking engine, a clear book-direct perk, Google Hotels booking links, and remarketing to people who looked but didn't book. Offering perks rather than lower rates keeps you within OTA rate-parity terms." },
      { question: "When should a Kerala resort start marketing each season?", answer: "Six to eight weeks before guests book: August and September for the October–March peak, April and May for monsoon and Ayurveda packages and for Gulf families planning July–August trips, and early October for Christmas and New Year, which sell out first.", informational: true },
      { question: "Can you market our property to GCC travellers?", answer: "Yes. Gulf families come to Kerala for the monsoon and the green hills, and Malayali expats book staycations while they're home. We can run campaigns for both across the GCC, timed to Gulf school holidays and Eid breaks." },
      { question: "Do you market Ayurveda resorts and wellness retreats?", answer: "Yes. We plan around the Karkidakam season in July and August and the winter season for European guests, lead with the physicians, programmes and Kerala Tourism Ayurveda classification, and keep treatment claims within Indian advertising rules." },
      { question: "What does a hotel website with a booking engine cost?", answer: "Most resort websites land between ₹80,000 and ₹3 lakh, depending on pages, languages and integrations; the booking engine and channel manager are usually a separate subscription you keep. GCC hotel sites typically fall between AED 10,000 and AED 30,000.", informational: true },
    ],
    // AI video: the summary names Ynad Mount Resort's AI film (AI SEO plan §4, release 16)
    services: ["web-development", "seo", "social-media-marketing", "video-production", "performance-marketing", "ai-video-production"],
    art: { type: "media", key: "socialKuruva" },
  },

  /* ———————————————————————— Retail & e-commerce ———————————————————————— */
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    icon: "ShoppingCart",
    short: "Profitable online growth for D2C brands and retailers in India and the GCC.",
    keyword: "ecommerce digital marketing agency Kerala",
    title: "E-commerce Digital Marketing Agency in Kerala",
    metaDescription:
      "E-commerce digital marketing agency in Kerala for D2C brands: Shopify stores like Furnixr's, Meta and Google ads and WhatsApp retention. Let's talk.",
    h1: "E-commerce digital marketing agency in Kerala for D2C brands",
    tagline: "D2C.",
    summary:
      "Marketlube is an e-commerce digital marketing agency in Kerala, based in Calicut, growing D2C and online brands across India and the GCC. We build Shopify and WooCommerce stores that convert on mobile, run Meta and Google ads judged on margin and ROAS, and set up WhatsApp and email retention that turns first orders into repeat revenue. Our store work includes Furnixr, a Shopify furniture store where the cart becomes a WhatsApp conversation, and the Proteinuts online store.",
    challenges: [
      { title: "ROAS that doesn't survive the P&L", body: "A 4x ROAS on Meta means little after COD returns, discounts, shipping and payment fees. Brands scale spend on a number that was never profit." },
      { title: "COD and RTO eat the margin", body: "Cash on delivery is still the default for much of India, and every refused parcel costs shipping both ways. Without order confirmation and pin-code rules, returns quietly cancel out growth." },
      { title: "One-time buyers", body: "Most young brands pay to acquire a customer and never talk to them again. With acquisition costs climbing every festive season, the profit sits in the second and third order." },
      { title: "Two markets, two checkouts", body: "Selling to the UAE and Saudi means AED and SAR pricing, Arabic storefronts, Tabby and Tamara instalments and a different sale calendar. White Friday, Ramadan and the Dubai Shopping Festival come on top of Onam and Diwali." },
    ],
    solutions: [
      { title: "Stores built to convert", body: "Shopify and WooCommerce stores with fast mobile pages, UPI and COD via Razorpay, Shiprocket shipping and reviews, plus Arabic, AED and SAR for the Gulf.", service: "ecommerce-development" },
      { title: "Margin-aware paid growth", body: "Meta Advantage+ and Google Performance Max on clean Merchant Center feeds and server-side tracking, judged on contribution margin, not platform-reported ROAS.", service: "performance-marketing" },
      { title: "Marketplaces and quick commerce", body: "Amazon, Flipkart, Noon and quick-commerce listings with sponsored ads, run beside your own store so marketplaces add reach without eating the brand.", service: "performance-marketing" },
      { title: "Creator and UGC content", body: "A steady pipeline of creator videos, unboxings and product reels, tested hook by hook. It's the creative volume paid social now needs.", service: "social-media-marketing" },
      // Xale platform release (plan.md 4.7, links.md "Industries"): the clause, its label and one link to xale.in/platform
      { title: "Retention on WhatsApp and email", body: "Abandoned-cart, COD-confirmation, reorder and win-back flows on the WhatsApp Business API and email, built on Xale (reported by our team), so the second order costs a fraction of the first.", service: "crm-development", link: { text: "Xale", href: "https://www.xale.in/platform" } },
      { title: "Packaging that sells on a screen", body: "Packs that read at thumbnail size on a product grid and look good in an unboxing, with Legal Metrology details and bilingual labels for the GCC.", service: "packaging-design" },
    ],
    playbook: [
      { title: "Unit economics first", body: "Contribution margin per order, break-even ROAS and RTO by pin code, so we know what a customer is worth before we buy one." },
      { title: "Fix the store and tracking", body: "Speed, checkout, COD confirmation, Conversions API and product feeds: the leaks that make every ad more expensive." },
      { title: "Scale what's profitable", body: "Creative testing at volume, then budget moved weekly to the products, audiences and markets that clear the margin target." },
      { title: "Compound with retention", body: "Flows, loyalty and reorder reminders that grow repeat revenue, tracked as a share of monthly sales." },
    ],
    benchmarks: [
      { value: "3x+", label: "blended ROAS target once prospecting is warm" },
      { value: "< 15%", label: "COD return-to-origin target with confirmation flows" },
      { value: "25%+", label: "repeat-customer share of revenue we plan toward" },
    ],
    faqs: [
      { question: "What ROAS should a D2C brand expect?", answer: "It depends on margin, not a magic number. A brand with 70% gross margin can grow profitably at 2x; one at 35% needs 4x or more. We work out your break-even ROAS in week one, then plan to a blended target, reported after returns and COD losses. For Indian D2C that's typically 2.5–4x once prospecting and retargeting are warm.", informational: true },
      { question: "How do you reduce COD returns?", answer: "With WhatsApp order confirmation before dispatch, pin-code rules that switch off COD where refusals run high, small prepaid incentives, and clear delivery dates at checkout. For most Indian D2C stores it's the fastest profit win available." },
      { question: "Can you help us sell in the UAE and Saudi Arabia?", answer: "Yes. We set up AED and SAR pricing, Arabic storefronts, Tabby and Tamara, and cross-border or local fulfilment, then run campaigns around Ramadan, White Friday and the Dubai Shopping Festival. Kerala brands with a Gulf Malayali following often find their first overseas customers there." },
      { question: "Are countdown timers and 'only 2 left' messages allowed?", answer: "Only if they're true. The CCPA's 2023 dark-pattern guidelines treat false urgency, basket sneaking and drip pricing as unfair practices, and India's e-commerce rules require clear seller details, return policies and country of origin. We design urgency that's real: genuine stock levels and real sale end dates.", informational: true },
      { question: "How much should we budget to start?", answer: "Plan ₹50,000–₹1.5 lakh a month in media in India, or AED 5,000+ in the GCC, for the first 60–90 days of testing, plus a flat management retainer. If the store needs rebuilding first, Shopify builds usually run ₹1.2–3 lakh.", informational: true },
    ],
    // AI video: festive and product AI films for a furniture retailer (Selvi Furniture on /ai-videos; release 16)
    services: ["ecommerce-development", "performance-marketing", "social-media-marketing", "crm-development", "packaging-design", "ai-video-production"],
    art: { type: "media", key: "proteinTablet" },
    // RELEASE_DAY (push 24a, SpiderWorks plan 24a-10): the capsule names Furnixr's Shopify store and the Proteinuts online
    // store in their own cards' words ("Online store", never Shopify, for Proteinuts: D26n); the meta with Furnixr (24a-9)
    updated: "2026-10-10",
  },
];
