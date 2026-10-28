/**
 * School website design, 28 Oct 2026. The website counterpart of the education proposals, for private schools in the
 * Gulf and Kerala. Facts reuse the sourced lines of /blog/school-website-requirements-uae (ADEK, KHDA, sch.ae, read
 * 28 Oct 2026), /blog/digital-marketing-for-schools (CBSE, ASCI, DPDP; CBSE, ASCI and the DPDP Rules reconfirmed by
 * search on 28 Oct 2026) and the Qatar and Oman research briefs (children's data, Arabic law).
 * Real work: DiYES International School's admissions landing page (case study "diyes", kind "Client"), in its own words;
 * it is a landing page, not a full school website, and the copy says so. Lanternfield is a concept build only.
 */
import type { IndustryWebPage } from "./index";

const READ = "28 Oct 2026";

const ADEK_FEES = {
  name: "ADEK, School Fees Policy (version 1.1, September 2024)",
  url: "https://www.adek.gov.ae/-/media/Project/TAMM/ADEK/Policies/School-Policies/Governance-and-Operations/ADEK_S_Fees-Policy_EN.pdf",
  read: READ,
};
const ADEK_DIGITAL = {
  name: "ADEK, School Policy on Digital (version 1.1, September 2024)",
  url: "https://www.adek.gov.ae/-/media/Project/TAMM/ADEK/Policies/School-Policies/Health-safety-and-wellbeing/ADEK_S_Digital-Policy_EN.pdf",
  read: READ,
};

const page: IndustryWebPage = {
  slug: "school-website-design",
  industry: "Schools",
  keyword: "school website design",
  title: "School Website Design for Gulf and Kerala Schools",
  metaDescription:
    "School websites for the Gulf and Kerala: fees in full, admissions dates, tour booking, ADEK, KHDA and CBSE disclosures, Arabic and Malayalam. From Calicut.",
  navLabel: "School websites",
  eyebrow: "Website design for schools",
  tagline: ["Fees, dates and tours,", "answered before the call."],
  h1: "School website design for Gulf and Kerala schools",
  summary:
    "Marketlube's team in Calicut, Kerala designs and builds websites for private schools and nurseries in the UAE, the wider Gulf and Kerala; we work with Gulf schools remotely and have no office there. A school site we build puts the full fee table, the admissions timeline, tour booking, bus routes and the regulator's documents where a parent looks for them, in English with Arabic or Malayalam as the school needs. Our real school work is the 2026–27 admissions landing page we built for DiYES International School in Trivandrum; the school homepage you can click through is Lanternfield, a concept build for a fictional Abu Dhabi school.",
  facts: [
    { label: "For", value: "CBSE, ICSE, state and international schools" },
    { label: "Regulator pages", value: "ADEK, KHDA fact sheet, CBSE disclosure" },
    { label: "Languages", value: "English, Arabic, Malayalam" },
    { label: "Real school work", value: "DiYES admissions page, Trivandrum" },
    { label: "Samples", value: "Lanternfield, a concept build" },
    { label: "Team", value: "Calicut, Kerala; no Gulf office" },
  ],
  introTitle: "A parent compares five schools on a phone, late at night.",
  intro:
    "Most school websites are written for the prospectus: a principal's message, a mission statement, a gallery of sports day. The family choosing a school is usually reading on a phone after the children are asleep, with four or five tabs open, and it wants five answers: what will my child learn at this age, when do we apply, what does it cost in full, how does the bus work and when can we visit. The school that answers those on the page gets the tour request; the one that says \"contact admissions for fees\" gets closed.\n\nThe regulators now ask for much of the same. In Abu Dhabi, ADEK's policies treat the website as marketing material and list what it must carry, from every fee to the inspection reports. In Dubai, KHDA asks each private school to post its School Fees Fact Sheet. In India, a CBSE school's website carries the Mandatory Public Disclosure. So a school site has two readers, a parent and an inspector, and we plan it for both.\n\nOur real school work so far is an admissions landing page for DiYES International School, which we designed and built, and we run the marketing around it. The school homepage on this page is Lanternfield, a concept build: a working homepage for a fictional British-style school in Abu Dhabi, not a client. What we describe below is how we read the rules into pages, not legal advice; your governing board signs off the content and your adviser confirms the current rules.",
  needsTitle: "What parents and inspectors look for on a school site.",
  needs: [
    {
      need: "Fees shown in full, matching the approved schedule",
      feature:
        "A fees page by year group, built from the regulator-approved figures, with every component a parent pays listed beside the tuition and an instalment table under it.",
      why:
        "ADEK's Fees Policy asks Abu Dhabi schools to publish the approved fees and payment schedules and, from AY 2025/26, the stamped approved fee schedule itself, with board exam fees shown separately by grade.",
      youGet: [
        "A fee table per year group that a parent can read on a phone",
        "Tuition, resources, uniform, transport and activities as separate lines",
        "The stamped fee schedule as a download beside the table",
        "A sibling and bus-zone calculator that adds it up",
        "Board exam fees in their own rows, by grade",
      ],
      source: ADEK_FEES,
    },
    {
      need: "Dubai's School Fees Fact Sheet, current every year",
      feature:
        "A fixed place on the fees page for the KHDA School Fees Fact Sheet, the one-page list of mandatory and optional fees that every Dubai private school receives before each academic year and, in KHDA's words, posts to its own website. The sheet is valid for one year, so the slot names the academic year and is swapped the day the new sheet arrives.",
      youGet: [
        "The current fact sheet, named with its academic year",
        "A fee table that matches the sheet line for line",
        "A yearly reminder in the care plan to replace it",
      ],
      source: {
        name: "KHDA, School Fees Fact Sheet FAQs",
        url: "https://web.khda.gov.ae/en/Guides/Parents/Schools-Fees-Fact-Sheet-FAQs",
        read: READ,
      },
    },
    {
      need: "An admissions route a family can follow by date",
      feature:
        "A dated admissions timeline from applications opening to the first day, which reads today's date and marks where the intake has got, with the documents list folded under it.",
      why:
        "In Abu Dhabi, the Fees Policy (section 5.2.1) says schools shall not request or accept deposits, application fees or first-time enrolment fees before a student is enrolled, so the application form there takes no payment on submit.",
      youGet: [
        "Steps with real dates for your intake, not \"rolling admissions\"",
        "A documents checklist, including attestation for transfers from abroad",
        "A mid-year seats line for relocating families",
        "An application form set up for your emirate's payment rules",
      ],
      source: ADEK_FEES,
    },
    {
      need: "Tour requests that turn into a visit",
      feature:
        "A short tour form that offers the actual tour mornings to choose from, instead of a free date box, and asks only what the first call needs: the parent's name, email, phone with a country code and the child's year group. Each campaign link can arrive with the year group already chosen.",
      youGet: [
        "The next tour slots listed from your timetable",
        "A phone field that accepts Gulf and Indian numbers",
        "A confirmation that names the tour morning, the meeting point and parking",
        "Each request reaching the admissions inbox with the year group and the advert that brought it",
      ],
    },
    {
      need: "Children's data handled with a parent's consent",
      feature:
        "Enquiry and application forms that collect the least a step needs, with an unticked consent box and a plain privacy notice.",
      why:
        "India's Digital Personal Data Protection Rules, 2025 (Rule 10) require a parent's verifiable consent before a child's data is processed, from 13 May 2027, and the Rules' exemption for schools covers tracking and safety, not marketing. ADEK's Digital Policy asks for written parental consent before a school publishes content involving students, and the UAE's federal data protection law, as the government portal u.ae summarises it, prohibits processing personal data without its owner's consent, with some exceptions.",
      youGet: [
        "Forms that ask for the child's name and date of birth only at the application stage",
        "A consent record kept with each submission",
        "A privacy notice written for parents, linked from every form",
        "Gallery and news templates built around rooms, teachers and work, not children's faces",
      ],
      source: {
        name: "MeitY, Digital Personal Data Protection Rules, 2025",
        url: "https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf",
        read: READ,
      },
    },
    {
      need: "A policies and inspection library parents and inspectors can find",
      feature:
        "One library page with a stable address and a publication date for each document.",
      why:
        "ADEK's Digital Policy (section 8.5) sets the minimum website content, including fees with transport and optional activities, inspection reports and the policies relevant to parents and students, and section 1.1 asks for seven digital documents, from the digital strategy to the data protection policy, in Arabic and English or the language of instruction.",
      youGet: [
        "The latest inspection report, linked to the original with its date",
        "Policies in two languages, side by side",
        "A dated archive, so last year's version never sits on the live page",
        "The school's name and registration number in every footer",
      ],
      source: ADEK_DIGITAL,
    },
    {
      need: "CBSE's Mandatory Public Disclosure, readable by search engines",
      feature:
        "For a CBSE-affiliated school, the Appendix IX Mandatory Public Disclosure built as a web page, linked from the homepage and every admissions page, rather than a scanned PDF.",
      why:
        "CBSE's Circular No. 03 of 5 March 2021 asks for it at a prominent place on the website, and it holds the fee structure, the academic calendar, three years of board results and the building and fire safety certificates.",
      youGet: [
        "A disclosure page in CBSE's order, with each certificate linked",
        "A homepage link that stays visible on phones",
        "Teacher and results tables you can update each year without us",
      ],
      source: {
        name: "CBSE, Circular No. 03/2021 on the Mandatory Public Disclosure",
        url: "https://saras.cbse.gov.in/saras/Circulars/Circular3.pdf",
        read: READ,
      },
    },
    {
      need: "A daily site for the families already enrolled",
      feature:
        "The pages current parents open every week: a term calendar that filters by stage, bus zones or routes with pick-up times, the uniform list and where to buy it, the lunch menu and a clear link to the parent portal your school already uses.",
      youGet: [
        "A calendar filtered by Early Years, primary, secondary and admissions",
        "Bus routes on a map, also described in words",
        "Uniform items by stage, with the supplier and its opening hours",
        "A visible sign-in link to your existing parent app or portal",
      ],
    },
  ],
  pagesTitle: "Curriculum, admissions, fees, transport: the school site map.",
  pages: [
    { name: "Home", body: "The five answers in order: curriculum by stage, admissions dates, fees, transport and a tour slot, with the school's key facts in one strip." },
    { name: "Curriculum by stage", body: "Early Years, primary, secondary and sixth form or Plus Two, each with ages, year groups, subjects and the languages taught." },
    { name: "Admissions", body: "The dated timeline, the documents list, age cut-offs per grade and the mid-year seats line." },
    { name: "Fees", body: "The fee table by year group, every extra cost, instalments, the stamped schedule or KHDA fact sheet, and the calculator." },
    { name: "Book a tour", body: "Tour mornings to choose from, who shows families round, how long it takes and the short form." },
    { name: "Transport", body: "Zones or routes, pick-up times, supervision on the bus and how to register, with the fare per zone." },
    { name: "Inspection, policies and disclosure", body: "The inspection report, licence or affiliation details, policies in each required language and, for CBSE schools, the Mandatory Public Disclosure." },
    { name: "Wellbeing and inclusion", body: "Who checks in with each child, the counsellors and nurse, and how support for additional needs is planned with parents." },
    { name: "School calendar", body: "Term dates, open mornings, exams and events, filterable by stage and addable to a phone calendar." },
    { name: "News and school life", body: "Posts written for parents and search, illustrated with rooms, work and teachers rather than identifiable children." },
    { name: "Careers", body: "Teaching vacancies with the role, curriculum, start date and how to apply, for staff recruited from abroad." },
    { name: "Contact and parent portal", body: "Office hours by weekday, the map, admissions contacts and the sign-in link for enrolled families." },
  ],
  marketsTitle: "What changes in Abu Dhabi, Dubai, the wider Gulf and Kerala.",
  markets: [
    {
      market: "Abu Dhabi",
      body:
        "ADEK's School Policy on Marketing counts the school website as marketing material. It asks every piece to show the school's name and registration number, bars disclaimers and footnotes that contradict the headline message, rules out pictures of facilities and results that mislead, and needs ADEK's approval before its logo is used. So a fee table carries no asterisked \"estimate only\" line, and campus photos are the school's own. Our Lanternfield concept build is set in Khalifa City; its fictional timeline shows an application fee and a seat deposit with the offer, both of which a live Abu Dhabi build would remove, because the Fees Policy (section 5.2.1) bars deposits and application fees before a student is enrolled.",
      source: {
        name: "ADEK, School Policy on Marketing (version 1.1, September 2024)",
        url: "https://adek.gov.ae/-/media/Project/TAMM/ADEK/Policies/School-Policies/Governance-and-Operations/ADEK_S_Marketing-Policy_EN.pdf",
        read: READ,
      },
    },
    {
      market: "Dubai",
      body:
        "Besides the fee fact sheet, KHDA runs an approval service for private schools' specific advertising and marketing materials: fees of AED 120 in all (an AED 100 application fee and the AED 20 knowledge and innovation fee), a stated three working days and an approval that lasts three months. The service page does not say whether website pages count, so we leave room in the admissions calendar for KHDA's review of campaign pages and adverts, and for a fresh approval when three months run out.",
      source: {
        name: "KHDA, Approve Advertising for a Private School",
        url: "https://web.khda.gov.ae/en/Services/School-Permit-Services/Request-for-a-private-school-advertisement-approva",
        read: READ,
      },
    },
    {
      market: "Qatar and Oman",
      body:
        "Qatar's Law No. 7 of 2019 on protecting the Arabic language requires educational bodies to use Arabic in their publications and adverts, so a Doha school site is planned Arabic-first or fully bilingual, with right-to-left layouts designed alongside the English. Both countries put children's data behind a parent: Qatar's personal data law (Law No. 13 of 2016, as DLA Piper summarises it) asks websites aimed at children for a notice on how their data is used and a parent's express approval, and Oman's Personal Data Protection Law (Article 6) needs a guardian's approval to process a child's data. Admissions forms in both carry that consent step.",
      source: {
        name: "Shura Council of Qatar, Law No. 7 of 2019 on protecting the Arabic language",
        url: "https://shura.qa/en/Pages/MediaCenter/News/15112021",
        read: READ,
      },
    },
    {
      market: "Kerala and India",
      body:
        "A Kerala family is usually choosing between boards as much as schools: CBSE, ICSE, state syllabus, Cambridge or IB, in its own town. So we give each board and stage its own page, named the way parents search, with the fee or a fee range on it. Some families apply while working in the Gulf, so forms take a +971 or +966 number and campaign pages run in Malayalam and English. ASCI's guidelines for education advertising bar a false sense of urgency among students or parents, and require campus pictures to be real and results to come from the latest completed academic year, which shapes the admissions pages as much as the ads.",
      source: {
        name: "ASCI, Guidelines for Advertising of Educational Institutions, Programmes and Platforms",
        url: "https://www.ascionline.in/wp-content/uploads/2023/05/ASCI-GUIDELINES-FOR-EDUCATIONAL-INSTITUTIONS-PROGRAMMES-AND-PLATFORMS.pdf",
        read: READ,
      },
    },
  ],
  samplesTitle: "A school homepage to try, and an admissions page we built.",
  concepts: ["school-website-abu-dhabi"],
  workTitle: "Client work for a school",
  work: [
    {
      caseStudy: "diyes",
      line:
        "DiYES International School is a Cambridge school in Parassala, Trivandrum, taking children from 18 months to Grade 6. We designed and built its 2026–27 admissions landing page, one page that answers a parent's questions in order and ends in a campus visit or a callback, and we run the marketing around it, from ads to video production.",
      image: {
        src: "/case-studies/diyes/diyes-transport-map-desktop.webp",
        alt: "DiYES admissions page: 11 school transport routes listed beside an interactive map of the Parassala area",
        width: 2000,
        height: 1168,
        position: "50% 0%",
      },
    },
  ],
  pricesTitle: "What a school website costs.",
  prices: ["web-site", "web-nextjs", "care-web"],
  priceNote:
    "The figures exclude GST in India, and VAT where it applies in the Gulf. A school's written quote lists the page count, the fee calculator and tour booking, the Arabic or Malayalam version and who writes and checks it, the policies and disclosure library, and any link to your parent portal or admissions software; a bilingual site with a full policies library usually sits on the Next.js tier.",
  included: [
    "A page plan built around your intake dates and your regulator's list",
    "Layouts drawn for a parent reading at night on a phone, in English and Arabic or Malayalam where agreed",
    "A fees page with a sibling and transport calculator",
    "A dated admissions timeline and documents checklist",
    "A tour booking form with your real tour slots and a consent box",
    "A policies, inspection and disclosure library you can update yourselves",
    "A filterable school calendar and transport page",
    "Search set-up: titles per board and stage, school structured data and a sitemap",
    "Training for the admissions office on changing fees, dates and documents",
  ],
  notIncluded: [
    "Writing or approving the school's policies, fee schedule or disclosure content",
    "Regulator approvals, such as KHDA advertising approval or ADEK logo use",
    "A student information system, timetabling or online fee collection",
    "Photography and filming of the campus, quoted separately",
    "Arabic translation where the school has no writer, quoted separately",
  ],
  process: [
    {
      title: "Start from your intake calendar",
      body:
        "On a video call we take your intake month, the date applications open, your board or emirate and the grades you most need to fill, then work backwards so the new site is live before parents start comparing schools.",
    },
    {
      title: "Audit the documents",
      body:
        "We list every document the site must carry, from the fee schedule or KHDA fact sheet to the inspection report, policies and CBSE disclosure, and mark which version is current and who in the school owns each one.",
    },
    {
      title: "A parent's five questions first",
      body:
        "We design the homepage, fees, admissions and tour pages first, as links you open on a phone, and lay out the Arabic or Malayalam version alongside the English rather than adding it later.",
    },
    {
      title: "Load the fees, test the forms",
      body:
        "We build the site, load the approved fees and documents, set the tour slots and form routing to your admissions inbox, and test every form with a Gulf and an Indian phone number before your board signs off the content.",
    },
    {
      title: "Launch before applications open",
      body:
        "We go live in the weeks before your intake opens, not in the middle of it, and spend a session with the admissions office on changing fees, dates and documents. After that, the care plan handles the yearly jobs: the new fee sheet, the new inspection report and the next academic year's calendar.",
    },
  ],
  faqs: [
    {
      question: "What must an Abu Dhabi private school show on its website?",
      answer:
        "ADEK's School Policy on Digital (section 8.5) sets a minimum: contact information, the school's services, fees including transport and optional activities, inspection reports, aggregate achievement data or individual awards shared with consent, public versions of the annual report and the policies relevant to parents and students. The Fees Policy adds the approved fees, payment schedules and, from AY 2025/26, the stamped approved fee schedule. The post on school website requirements in the UAE goes through each line.",
      informational: true,
      link: { text: "school website requirements in the UAE", href: "/blog/school-website-requirements-uae" },
    },
    {
      question: "Does a Dubai school have to post its KHDA fee fact sheet online?",
      answer:
        "Yes. KHDA describes the School Fees Fact Sheet as a one-page reference listing all mandatory and optional fees a school may charge in an academic year, and says each school will post its own fact sheet to its website. It is valid for one academic year and carries a QR code to verify it, so replace the file when the new year's sheet arrives and keep any fee table on the site identical to it.",
      informational: true,
    },
    {
      question: "What does a CBSE school have to publish on its website?",
      answer:
        "CBSE's Circular No. 03 of 5 March 2021 asks affiliated schools to keep a website with their affiliation status, buildings and facilities, teachers and qualifications, student numbers, contact details and fees, and to place the Appendix IX Mandatory Public Disclosure prominently on it. That disclosure includes the fee structure, the academic calendar, three years of board results and building and fire safety certificates. Check CBSE's latest circulars, because the format has been revised since.",
      informational: true,
    },
    {
      question: "Can a school website show photos of students?",
      answer:
        "With care. In Abu Dhabi, ADEK's Digital Policy asks for written parental consent before a school publishes content involving students. In India, a recognisable photo is personal data, and from 13 May 2027 Rule 10 of the DPDP Rules needs a parent's verifiable consent before a child's data is processed. The simpler course for admissions pages is to show rooms, teachers and children's work, and keep faces out of frame unless consent is on file.",
      informational: true,
    },
    {
      question: "Which school web pages need Arabic, in Abu Dhabi, Qatar and elsewhere?",
      answer:
        "It depends on the place and the page. ADEK asks Abu Dhabi schools to publish seven digital policy documents in Arabic and English or their language of instruction. Qatar's Law No. 7 of 2019 requires educational bodies to use Arabic in publications and adverts, so a Doha school plans Arabic-first or fully bilingual. Elsewhere, Arabic for the admissions and fees pages helps Arabic-speaking families compare schools. A guide to Arabic and English website design covers right-to-left layouts.",
      informational: true,
      link: { text: "Arabic and English website design", href: "/blog/arabic-english-website-design" },
    },
    {
      question: "When should a school's new website go live for the next intake?",
      answer:
        "Count back from the day applications open. A school site of up to 8 pages usually needs 4 to 8 weeks, and a bilingual site with a policies library and a content system 8 to 14 weeks; the wait is usually for the approved fee schedule, the signed-off policies and campus photos, not for the build. In Kerala, the education marketing calendar puts the decisions of families choosing CBSE and international schools between December and March, so a June intake wants the site live by late November.",
      informational: true,
      link: { text: "education marketing calendar", href: "/blog/education-marketing-calendar-kerala" },
    },
    {
      question: "Can a UAE school use a .sch.ae domain?",
      answer:
        "Possibly. sch.ae is one of the UAE's restricted zones, with extra eligibility rules, and registration goes through an accredited registrar based in the UAE. Ask the registrar what proof it needs before planning a launch around the name, and register any domain in the school's own name, not the agency's.",
      informational: true,
    },
  ],
  related: [
    { text: "School website requirements in the UAE: ADEK and KHDA", href: "/blog/school-website-requirements-uae" },
    { text: "Digital marketing for schools: a Kerala admissions plan", href: "/blog/digital-marketing-for-schools" },
    { text: "SEO for educational institutions", href: "/blog/seo-for-educational-institutions" },
    { text: "DiYES International School case study", href: "/case-studies/diyes" },
    { text: "Website development for the UAE", href: "/website-development-company-dubai" },
    { text: "Website development services", href: "/services/web-development" },
    { text: "Prices", href: "/pricing" },
    { text: "Projects and concept builds", href: "/projects" },
  ],
  sources: [
    {
      name: "Gulf News, KHDA school fees fact sheet (Zainab Husain, updated 11 August 2025)",
      url: "https://gulfnews.com/living-in-uae/education/khda-school-fees-fact-sheet-find-out-about-all-the-fees-you-will-need-to-pay-1.1654231826655",
      read: READ,
    },
    {
      name: "Morgan Lewis, Guide to UAE domains and domain names",
      url: "https://www.morganlewis.com/blogs/sourcingatmorganlewis/2022/10/guide-to-uae-domains-and-domain-names",
      read: READ,
    },
    {
      name: "u.ae, Data protection laws",
      url: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws",
      read: READ,
    },
    {
      name: "MeitY, Digital Personal Data Protection Act, 2023",
      url: "https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf",
      read: READ,
    },
    {
      name: "PIB, DPDP Rules notified, with an eighteen-month phase for compliance",
      url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655",
      read: READ,
    },
    {
      name: "DLA Piper, Data protection laws: Qatar",
      url: "https://www.dlapiperdataprotection.com/index.html?t=law&c=QA",
      read: READ,
    },
    {
      name: "Royal Decree 6/2022, Oman Personal Data Protection Law",
      url: "https://decree.om/2022/rd20220006/",
      read: READ,
    },
  ],
  updated: "2026-10-28",
};

export default page;
