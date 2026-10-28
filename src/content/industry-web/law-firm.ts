/**
 * Law firm website design (industry page), 28 Oct 2026.
 * Sample: the Bunood Legal concept build (law-firm-website-doha), a fictional Doha firm, named only as a concept build.
 * Real work: none in this industry, so `work` is left out and the copy says the samples are concept builds.
 * Facts read on 28 Oct 2026: BCI Rule 36 and its 2008 website proviso (itatonline, India Legal), Qatar Law No. 19 of
 * 2025 (QNA), Qatar e-commerce law Arts. 51 and 52 (WIPO Lex), Qatar PDPPL marketing consent (Clyde & Co), UAE Federal
 * Law 34 of 2022 and the Dubai Legal Affairs Department (Norton Rose Fulbright), UAE PDPL (u.ae), Saudi Code of Conduct
 * for Legal Professionals 2021 (Clyde & Co), Saudi PDPL (DLA Piper), India DPDP Rules 2025 (Mondaq).
 * Left out on purpose: UAE advertising rules for lawyers (no primary text found), the Saudi Bar's current advertising
 * article (not read), and the language of QFC court proceedings (not stated on QICDRC's own page).
 * Review 28 Oct 2026: sources re-read; dropped the unsupported "legal consultants advise only through their firm", the
 * ADGM data law line and "easy to withdraw" consent; Saudi code "announced" (not "approved") on 4 Sep 2021; Qatar's 2006
 * law named as the Legal Profession Law (QNA's wording); Qatar no-VAT sourced to PwC.
 */
import type { IndustryWebPage } from "./index";

const READ = "28 Oct 2026";

const page: IndustryWebPage = {
  slug: "law-firm-website-design",
  industry: "Law firms",
  keyword: "law firm website design",
  title: "Law Firm Website Design for Gulf and Kerala Practices",
  metaDescription:
    "Law firm websites for Gulf and Kerala practices: lawyer profiles, a conflict-check enquiry form, Arabic built in and the bar's advertising limits respected.",
  navLabel: "Law firm websites",
  eyebrow: "Websites for law firms",
  tagline: ["Precise words.", "A site to match."],
  h1: "Law firm website design for advocates and legal consultants",
  summary:
    "Marketlube designs and builds websites for law firms, advocates and legal consultancies in Kerala and the Gulf. Our team works in Calicut, Kerala, and meets Gulf partners by video; we have no Gulf office. A law firm site has to explain the work without promising results, show who may act and in what capacity, and take an enquiry without collecting confidential detail too early. We build practice pages, lawyer profiles, a conflict-check enquiry form and an Arabic version where the clients need one. We have not built a site for a real law firm yet; the sample here is our Bunood Legal concept build, made for a fictional Doha practice.",
  facts: [
    { label: "Samples", value: "Bunood Legal (Doha), a concept build" },
    { label: "Real law firm work", value: "None yet" },
    { label: "Languages", value: "English, Arabic, Malayalam on request" },
    { label: "Core features", value: "Practice pages, profiles, conflict check" },
    { label: "Usual size", value: "8 to 12 sections, plus practice pages" },
    { label: "Team", value: "Calicut, Kerala; no Gulf office" },
  ],
  introTitle: "A law firm website is read before anyone calls.",
  intro:
    "Someone looking for a lawyer usually arrives with a problem and very little patience: a contract that has gone wrong, an employee who has left, a property deal stuck with a developer. They read practice pages to see whether the firm handles their kind of matter, look at the people to see who would take it, and then decide whether to send an enquiry. A site that lists twenty practice areas in a grid and a contact form at the bottom answers none of that.\n\nThe rules on what a lawyer may publish also change by country, and they are stricter than for most businesses. In India, the Bar Council of India's Rule 36 still restricts advertising by advocates and allows a website only within set limits. Qatar opened the door to promotion by electronic means in 2025, under rules from its admission committee. Saudi Arabia's 2021 code of conduct restricts advertising of legal services through electronic means. So a law firm site is designed around what the firm is allowed to say before it is designed around how it looks.\n\nWe build the features and the structure; the firm and its own lawyers decide the wording of disclaimers, profiles and claims. Nothing on this page is legal advice, and every rule below carries its source and the date we read it.",
  needsTitle: "What the site must say, and what it must not.",
  needs: [
    {
      need: "Show who may act, and in what capacity",
      feature:
        "Lawyer profiles built on fields, not free text: role, admission or licence, languages, practice areas and the office each lawyer works from. In the UAE, Federal Law 34 of 2022 separates advocates, who have rights of audience before the UAE courts, from legal consultants, who may not appear in court, so a profile should never blur the two titles.",
      youGet: [
        "A profile template with a fixed field for title and admission, filled from the firm's own records",
        "Practice areas on each profile that link both ways to the practice pages",
        "Languages each lawyer works in, so an Arabic or Malayalam speaker finds the right person",
        "Plainly marked empty slots for licence details until the firm confirms them",
      ],
      source: {
        name: "Norton Rose Fulbright, New UAE and Dubai laws bring in tighter regulation of UAE legal professionals",
        url: "https://www.nortonrosefulbright.com/en/knowledge/publications/a3002b1d/new-uae-and-dubai-laws-bring-in-tighter-regulation-of-uae-legal-professionals",
        read: READ,
      },
    },
    {
      need: "Explain practice areas without promising outcomes",
      feature:
        "A practice page per area, written around the matter rather than the firm: what this kind of matter usually involves, which forum or authority it tends to reach, what the first meeting needs and what the firm will tell the client before work starts. No win rates, case values or directory badges unless the firm's regulator allows them and the firm signs them off.",
      youGet: [
        "One page per practice area with its own heading, summary and fold-out detail",
        "A short list of documents to bring, specific to that area",
        "A general-information note under every article, worded by the firm",
        "Links from each area to the lawyers who handle it",
      ],
    },
    {
      need: "Take an enquiry without receiving confidences too early",
      feature:
        "An enquiry form designed for a conflict check: the client's name, the names of the other parties and a one-line summary, then the practice area and preferred language. It tells people not to send confidential documents until the firm confirms it can act, and asks them to confirm that an enquiry does not create a lawyer and client relationship. Under Qatar's data law guidelines, consent to direct marketing has to be explicit and affirmative, and pre-ticked boxes may no longer count, so newsletter consent sits apart from the enquiry.",
      youGet: [
        "Fields for the other parties' names, so the conflict check can start before anyone reads the matter",
        "No file upload on the first form, by design",
        "An acknowledgement checkbox and a separate, unticked consent for updates",
        "Routing by practice area to the right lawyer's inbox",
        "A reply promise the firm sets: who answers and within how many working days",
      ],
      source: {
        name: "Clyde & Co, New regulatory guidelines on the Qatar Personal Data Privacy Protection Law",
        url: "https://www.clydeco.com/en/insights/2021/03/new-regulatory-guidelines-on-the-qatar-persona-1",
        read: READ,
      },
    },
    {
      need: "Help a client work out where their matter starts",
      feature:
        "A short matter triage: three questions on who the client is, what the matter concerns and how soon a date falls, answered in the browser with the lawyer who usually leads, what to prepare and a likely first step. The answer carries the matter type into the enquiry form. Every result ends with a line saying it is general information to help the client prepare, not a decision on their case.",
      youGet: [
        "Three questions with plain answers, built and tested with the firm's partners",
        "A result that names a practice group, never a predicted outcome",
        "A printable checklist of what to bring to the first meeting",
        "The answers passed into the form, so the client does not type them twice",
      ],
    },
    {
      need: "Carry the details a regulated profession must publish",
      feature:
        "A footer and legal notices page that hold the firm's registration and professional details in one place. Qatar's e-commerce law (Decree-Law No. 16 of 2010) asks a provider to keep its name, address, email and register details easily accessible, and Article 52 adds, for a regulated profession, the professional body it is registered with, its professional title and the country that granted it, and how to reach the professional rules that apply.",
      youGet: [
        "A legal notices page with the firm's registration, licensing body and professional titles",
        "Links to the professional rules that apply, where the regulator publishes them",
        "The same details in the footer of every page, in each language",
        "Disclaimer, privacy and cookie notices placed where the firm's lawyers want them",
      ],
      source: {
        name: "WIPO Lex, Qatar Decree-Law No. 16 of 2010 on Electronic Commerce and Transactions (unofficial English text)",
        url: "https://www.wipo.int/wipolex/en/text/236945",
        read: READ,
      },
    },
    {
      need: "Stay inside the Bar Council of India's limits",
      feature:
        "For an Indian practice, a site that keeps to what Rule 36 and its 2008 proviso allow: name, contact details, enrolment, qualifications and areas of practice, with no client lists, results or testimonials. The site also carries a disclaimer, and many Indian firms show it before the site opens, asking the visitor to confirm they are seeking information of their own accord; we build that as a light, accessible screen that remembers the answer.",
      youGet: [
        "A disclaimer screen worded by the firm, shown once and remembered",
        "Profiles limited to the particulars the firm decides it may publish",
        "No testimonial, ratings or results blocks in the build at all",
        "Insight articles framed as general information on the law",
      ],
      source: {
        name: "India Legal, Rule 36 at the crossroads (Supreme Court revisits rule banning advocates from self-promotion)",
        url: "https://indialegallive.com/cover-story-articles/il-feature-news/supreme-court-revisits-rule-banning-advocates-from-self-promotion/",
        read: READ,
      },
    },
    {
      need: "Arabic that says the same thing as the English",
      feature:
        "An Arabic version drafted for Arabic readers, laid out right to left with its own addresses, and linked to the English with hreflang. Legal terms rarely carry over word for word, so the Arabic text is written by a native writer and checked by one of the firm's Arabic-speaking lawyers before launch, so that both versions make the same promises and carry the same disclaimers.",
      youGet: [
        "A mirrored right-to-left layout with Arabic type set properly, not a translate button",
        "Matching page names and numbering in both languages",
        "A review round reserved for the firm's lawyer to check the Arabic",
        "A language switch that opens the same page, not the home page",
      ],
    },
    {
      need: "Set out fees and engagement before work begins",
      feature:
        "A fees and engagement page that explains how the firm charges, in words: fixed fees for defined work, hourly rates with stage estimates, or a monthly retainer, and what is paid at cost, such as court fees, translation and notarisation. It then walks through the steps from first message to engagement letter, so a client knows what will be agreed in writing.",
      youGet: [
        "Fee bases explained without figures, unless the firm chooses to show them",
        "A numbered timeline from enquiry to conflict check, meeting and engagement letter",
        "A note on disbursements and the currency fees are quoted in",
        "First-meeting terms the firm confirms when a client books",
      ],
    },
  ],
  pagesTitle: "A site map built around practices and people.",
  pages: [
    {
      name: "Home",
      body: "Who the firm acts for, its main practice areas and the way to start: the triage, the enquiry form or a call. Office hours for that country's working week sit in the first screen.",
    },
    {
      name: "Practice areas",
      body: "An index of the areas the firm handles, grouped for companies and for individuals, each with a one-line description of the matters it covers.",
    },
    {
      name: "One page per practice area",
      body: "Corporate, employment, property, disputes, family or whatever the firm does: what the matter involves, what to bring, the lawyers who lead it and a general-information note.",
    },
    {
      name: "People",
      body: "A profile per lawyer with title, admission, languages and practice areas, plus a filter by area and language. Photographs only where each lawyer agrees.",
    },
    {
      name: "Start here",
      body: "The matter triage and the first-meeting checklist on one page, for visitors who do not yet know which practice area they need.",
    },
    {
      name: "Fees and engagement",
      body: "How fees are set and the steps from first message to engagement letter, including what happens about conflicts of interest.",
    },
    {
      name: "Insights",
      body: "Dated articles on changes in the law, each with an author, the jurisdiction it covers and a reviewed-on date, so an old note is never read as current.",
    },
    {
      name: "Careers",
      body: "Openings for associates, paralegals and interns or articled clerks, with what the firm looks for and how to apply.",
    },
    {
      name: "Contact and enquiry",
      body: "The conflict-check form, the office address with parking or access notes, a map, and the hours in the local time.",
    },
    {
      name: "Arabic version",
      body: "Every page above in Arabic, right to left, for Gulf firms, or a Malayalam summary for Kerala practices whose clients prefer it.",
    },
    {
      name: "Legal notices",
      body: "The disclaimer, privacy notice, cookie notice and the firm's registration and professional details, in each language the site uses.",
    },
  ],
  marketsTitle: "What changes in Qatar, the UAE, Saudi Arabia and Kerala.",
  markets: [
    {
      market: "Qatar",
      body:
        "Law No. 19 of 2025 amended the Legal Profession Law (Law No. 23 of 2006) so that lawyers may promote their services through traditional and electronic means, under regulations set by the Attorneys' Admission Committee. That makes a fuller website possible, but the committee's regulations decide what goes on it, so we leave claims and badges out until the firm has checked them. Our Bunood Legal concept build is set in Doha, with an Arabic version and a forum guide for national courts, the QFC and arbitration.",
      source: {
        name: "QNA, Ministry of Justice: amendments to Legal Profession Law",
        url: "https://qna.org.qa/en/News-Area/News/2025-9/11/ministry-of-justice-amendments-to-legal-profession-law-represent-major-leap-in-advancing-profession-supporting-private-sector",
        read: READ,
      },
    },
    {
      market: "The UAE",
      body:
        "Federal Law 34 of 2022 on the advocacy and legal consultancy profession has applied since 2 January 2023, and in Dubai the Legal Affairs Department regulates lawyers, with its own conduct and violations committees. A Dubai firm's site therefore names each person's title as the regulator records it. Enquiry forms follow the federal data law, Decree-Law 45 of 2021, which covers processing inside or outside the country, so it still applies when the site is built from Calicut; the government's data law page lists the DIFC's own Data Protection Law (DIFC Law No. 5 of 2020) beside it, which a firm in that centre checks with its own lawyers.",
      source: {
        name: "u.ae, Data protection laws",
        url: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws",
        read: READ,
      },
    },
    {
      market: "Saudi Arabia",
      body:
        "The Code of Conduct for Legal Professionals, announced on 4 September 2021, has a chapter that restricts the advertisement of legal services in the mass media and through electronic means, social media included. A Saudi firm's site is kept factual: practice areas, people and how to get in touch. Enquiry data falls under the PDPL, which has applied since 14 September 2023, reaches processing outside the Kingdom of data about its residents, and expects breaches to be reported to SDAIA within 72 hours.",
      source: {
        name: "Clyde & Co, New rules of professional conduct for lawyers in the Kingdom of Saudi Arabia",
        url: "https://www.clydeco.com/en/insights/2021/10/ksa-legal-update-new-rules-of-professional-conduct",
        read: READ,
      },
    },
    {
      market: "Kerala and India",
      body:
        "Rule 36 of the Bar Council of India Rules bars advocates from soliciting work or advertising, and a proviso added in 2008 lets them publish website information set out in a schedule, under intimation to and as approved by the Bar Council of India, such as name, contact details, enrolment, qualifications and areas of practice; anything beyond the approved particulars can be treated as misconduct. India Legal reports that in 2026 the Supreme Court sought responses from state bar councils on a petition about advocates' online solicitation under the rule; there is no decision yet. A Kerala practice's site is built to the current limits, and its enquiry form is ready for the DPDP Rules, whose notice and consent duties apply from May 2027.",
      source: {
        name: "itatonline, Advertisement by Advocates (BCI resolution amending Rule 36)",
        url: "https://itatonline.org/info/advertisement-by-advocates/",
        read: READ,
      },
    },
  ],
  samplesTitle: "Bunood Legal: a concept build to click through.",
  concepts: ["law-firm-website-doha"],
  pricesTitle: "What a law firm website costs.",
  prices: ["web-site", "web-nextjs", "care-web"],
  priceNote:
    "Figures are before GST in India and before VAT where it applies in the Gulf; Qatar has no VAT or sales tax in force. The written quote for a law firm lists the number of practice and profile pages, the Arabic or Malayalam version and who drafts and checks it, the triage questions, enquiry routing by practice area and any second office.",
  included: [
    "A practice page per area, with documents to bring and the lawyers who lead it",
    "Lawyer profiles with title, admission, languages and practice areas as fixed fields",
    "A conflict-check enquiry form with acknowledgement, routing and separate marketing consent",
    "A matter triage and a printable first-meeting checklist",
    "A fees and engagement page explaining the firm's fee bases in words",
    "An Arabic right-to-left version linked with hreflang, for Gulf firms that need one",
    "A legal notices page and footer with the firm's registration and professional details",
    "An insights section with authors, jurisdictions and reviewed-on dates",
    "LegalService structured data for each office and Person markup on each lawyer's profile, so searches for a lawyer's name find the right page",
  ],
  notIncluded: [
    "Writing the disclaimer, privacy notice or terms: the firm's own lawyers word them, and we place them",
    "Checking the site with the bar council or admission committee, or any notification it requires",
    "Certified legal translation; we arrange a native Arabic writer, and the firm's lawyer checks the text",
    "A secure client portal for sharing documents, which is quoted as separate software",
    "Photography of the lawyers and the office",
  ],
  process: [
    {
      title: "A call about what the firm may say",
      body:
        "The first conversation is with the managing partner, not the marketing team. Before any design, we ask which bar or regulator each lawyer answers to, what the firm already publishes and what it will not publish, because that sets the limits for every page.",
    },
    {
      title: "Practice and people inventory",
      body:
        "You send the list of practice areas and lawyers, and we turn it into a site map and a profile field list. We agree the triage questions and the documents list for each area with the partners who handle that work.",
    },
    {
      title: "Design, then both languages",
      body:
        "We design the practice page, a profile and the enquiry form first, then the rest. The firm writes or approves every claim; where there is an Arabic version, the firm's Arabic-speaking lawyer checks it in its own review round.",
    },
    {
      title: "Build and test the enquiry path",
      body:
        "We build the site and test the path from triage to form to the right lawyer's inbox, on phones first. Test enquiries use made-up names, and nothing confidential goes into the system while we build.",
    },
    {
      title: "Sign-off, launch and care",
      body:
        "Nothing goes live until a partner has signed off every profile, practice page and notice in each language. After launch, the care plan covers the jobs a firm forgets: a new associate's profile, a lawyer who leaves, and a reviewed-on date on any insight that a change in the law has overtaken.",
    },
  ],
  faqs: [
    {
      question: "Can advocates in India have a website?",
      answer:
        "Yes, within limits. Rule 36 of the Bar Council of India Rules restricts advertising and soliciting work, but a proviso added in 2008 lets advocates publish website information set out in a schedule, such as name, contact details, enrolment, qualifications and areas of practice. Anything beyond the approved particulars can be treated as misconduct. In 2026 the Supreme Court sought responses from state bar councils on a petition about advocates' online solicitation under the rule; there is no decision yet. Check the current position with the Bar Council of India and your state bar council before launch; this is not legal advice.",
      informational: true,
    },
    {
      question: "Why do Indian law firm websites show a disclaimer before the home page?",
      answer:
        "Because of the Bar Council of India's restriction on advertising. Many firms ask the visitor to confirm that they are seeking information of their own accord and that nothing on the site is an invitation or legal advice, before the site opens. It is a firm's own precaution rather than a set wording, so the firm's lawyers write it and the site remembers the answer so it is not asked on every page.",
      informational: true,
    },
    {
      question: "What should a law firm's enquiry form ask for?",
      answer:
        "At first, only what a conflict check needs: the client's name, the names of the other parties and a one-line summary, plus the practice area and preferred language. Say that an enquiry does not create a lawyer and client relationship, ask people not to send confidential documents until the firm confirms it can act, and keep any newsletter consent as a separate, unticked box.",
      informational: true,
    },
    {
      question: "Can lawyers in Qatar advertise online?",
      answer:
        "Since Law No. 19 of 2025 amended the Legal Profession Law, lawyers in Qatar may promote their services through traditional and electronic means, under regulations set by the Attorneys' Admission Committee, and breaches can bring disciplinary action. A website is allowed; what it may claim depends on those regulations, so the firm should check its wording against them before launch.",
      informational: true,
    },
    {
      question: "Should a law firm website show case results and client testimonials?",
      answer:
        "Usually not. Indian advocates are limited to set particulars, Saudi Arabia's code of conduct restricts advertising through electronic means, and outcomes in legal work depend on facts that one result does not show. Practice pages that explain what a matter involves and what to prepare tend to help a reader more than a list of wins.",
      informational: true,
    },
    {
      question: "Should a UAE law firm publish its practice pages in Arabic as well as English?",
      answer:
        "No single rule requiring it was found when this page was written, but a firm with Arabic-speaking clients, or one that handles matters for Emirati companies and families, is read more easily with a full Arabic version. It should be drafted for Arabic readers rather than translated word for word, laid out right to left, and checked by one of the firm's own lawyers so both versions say the same thing.",
      informational: true,
    },
  ],
  related: [
    { text: "Our Bunood Legal concept build, a law firm website for a fictional Doha firm", href: "/projects/law-firm-website-doha" },
    { text: "Website development for Qatar", href: "/website-development-company-qatar" },
    { text: "Website development for Dubai and the UAE", href: "/website-development-company-dubai" },
    { text: "Website development for Saudi Arabia", href: "/website-development-company-saudi-arabia" },
    { text: "Designing a site in Arabic and English", href: "/blog/arabic-english-website-design" },
    { text: "A DPDP compliance checklist for Indian businesses", href: "/blog/dpdp-compliance-checklist" },
    { text: "Web development", href: "/services/web-development" },
    { text: "Pricing", href: "/pricing" },
    { text: "All our projects and concept builds", href: "/projects" },
  ],
  sources: [
    {
      name: "QNA, Ministry of Justice: amendments to Legal Profession Law (Law No. 19 of 2025)",
      url: "https://qna.org.qa/en/News-Area/News/2025-9/11/ministry-of-justice-amendments-to-legal-profession-law-represent-major-leap-in-advancing-profession-supporting-private-sector",
      read: READ,
    },
    {
      name: "Norton Rose Fulbright, New UAE and Dubai laws bring in tighter regulation of UAE legal professionals",
      url: "https://www.nortonrosefulbright.com/en/knowledge/publications/a3002b1d/new-uae-and-dubai-laws-bring-in-tighter-regulation-of-uae-legal-professionals",
      read: READ,
    },
    {
      name: "DLA Piper, Data Protection Laws of the World: Saudi Arabia",
      url: "https://www.dlapiperdataprotection.com/?c=SA",
      read: READ,
    },
    {
      name: "India Legal, Rule 36 at the crossroads",
      url: "https://indialegallive.com/cover-story-articles/il-feature-news/supreme-court-revisits-rule-banning-advocates-from-self-promotion/",
      read: READ,
    },
    {
      name: "itatonline, Advertisement by Advocates (BCI resolution amending Rule 36)",
      url: "https://itatonline.org/info/advertisement-by-advocates/",
      read: READ,
    },
    {
      name: "PwC Worldwide Tax Summaries, Qatar: other taxes (no VAT or sales tax in force)",
      url: "https://taxsummaries.pwc.com/qatar/corporate/other-taxes",
      read: READ,
    },
    {
      name: "Mondaq, Digital Personal Data Protection Rules, 2025 notified",
      url: "https://www.mondaq.com/india/data-protection/1708164/digital-personal-data-protection-rules-2025-notified",
      read: READ,
    },
  ],
  updated: "2026-10-28",
};

export default page;
