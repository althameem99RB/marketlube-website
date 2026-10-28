/**
 * Colleges and universities: the website page for the head term "college website design" (28 Oct 2026).
 * Facts reused from the published posts /blog/ugc-public-self-disclosure-guidelines and /blog/digital-marketing-for-colleges
 * (read 28 Oct 2026), /blog/dpdp-compliance-checklist, and the gcc-web research briefs (uae.json, ksa.json, qatar.json);
 * new Gulf higher-education facts confirmed on 28 Oct 2026 (Gulf News on the CAA, ETEC's centres page, FBSU's NCAAA note).
 * KHDA's own pages and u.ae's regulator page could not be read on 28 Oct 2026, so nothing rests on them alone.
 * Real work: Clarix Education is a college-guidance brand, not a college, and is labelled so; it is the only real education
 * website build we can show that deals with colleges (DiYES is a school and belongs to the schools page). The college
 * samples are concept builds for fictional colleges, named only as concept builds.
 */
import type { IndustryWebPage } from "./index";

const READ = "28 Oct 2026";

const page: IndustryWebPage = {
  slug: "college-website-design",
  industry: "Colleges and universities",
  keyword: "college website design",
  title: "College Website Design for Kerala and Gulf Institutions",
  metaDescription:
    "College website design for Kerala and the Gulf: a programme finder, fees, admission dates and the UGC, NIRF and AICTE pages your office updates itself.",
  navLabel: "College websites",
  eyebrow: "Websites for colleges and universities",
  tagline: ["Every programme,", "every fee, in the open."],
  h1: "College website design for Kerala and the Gulf",
  summary:
    "Colleges and universities in Kerala and the Gulf get their websites from Marketlube's team in Calicut, Kerala; Gulf institutions we serve remotely, as we have no office there. A college site we build puts every programme on its own page with eligibility, fee and approvals, runs the admissions dates from the real calendar, and carries the public self-disclosure pages the UGC expects, edited by the college office in its own CMS. No college has hired us for its own website yet, so the two college sites on this page are concept builds, Ilanchira for a fictional Kochi college and Corvale for a fictional Dubai one, and the closest real work we can show is the website we built for Clarix Education, a college-guidance platform rather than a college.",
  facts: [
    { label: "Built for", value: "Colleges of every kind, and universities" },
    { label: "India's checklist", value: "UGC public self-disclosure, June 2024" },
    { label: "Usual site map", value: "12 sections, one page per programme" },
    { label: "Second language", value: "Malayalam in Kerala, Arabic in the Gulf" },
    { label: "Samples", value: "Ilanchira and Corvale, concept builds" },
    { label: "Team", value: "Calicut, Kerala; no Gulf office" },
  ],
  introTitle: "A college website is read by four people at once.",
  intro:
    "The Plus Two student wants to know whether they can get in and what campus life looks like. The parent wants the full fee, the hostel charge and whether the course is approved. The IQAC coordinator needs the NIRF data, the annual reports and the committees published where an inspector can find them. And the admissions office wants every enquiry before the university's allotment closes. Most college sites serve none of them well: a welcome note, a gallery, and a prospectus PDF that no search can read.\n\nWe build the other way round. Each programme gets a page that answers eligibility, fee, approvals, admission route and careers in plain text. The disclosures the UGC's 2024 guidelines list become pages with an owner and a last-updated date, not scanned files only the developer can replace. Notices are dated pages you can filter, and the admissions timeline marks what is open today. In the Gulf the same structure carries an Arabic version, the licence and accreditation details a student can check, and a visa section in plain steps.\n\nThis page reads the rules from their published sources, each dated. It is not legal advice: how a rule applies to your college is for your management, your affiliating university and your advisers to confirm.",
  needsTitle: "Eight jobs, from the Plus Two results to the IQAC audit.",
  needs: [
    {
      need: "Disclosures open to anyone, with a search box",
      why: "The UGC's Guidelines on Public Self-Disclosure by Higher Education Institutions (11 June 2024) say every institution shall keep a functional website whose disclosures open without any login or registration and which has a search facility, then list ten headings, a to j, under which institutions may publish, from About and Administration to Student Life and an Information Corner.",
      feature: "A disclosure section built on the UGC's ten headings, as text pages the site search can read, with PDFs attached only where the original document matters.",
      youGet: [
        "One page or sub-page for each of the ten headings, a to j",
        "Site search across programmes, notices and disclosures",
        "A named owner and a last-updated date printed on every disclosure page",
        "Grievance, anti-ragging and equal opportunity pages linked from every footer",
      ],
      source: {
        name: "UGC, Guidelines on Public Self-Disclosure by Higher Education Institutions, 2024",
        url: "https://www.ugc.gov.in/pdfnews/7822003_GUIDELINES-ON-PUBLIC-SELF-DISCLOSURE-BY-HIGHER-EDUCATION-INSTITUTIONS.pdf",
        read: READ,
      },
    },
    {
      need: "A page for every programme a family can shortlist from",
      why: "Each course has its own eligibility, seats, fee, approvals, admission route and searches, and an ad for one programme should land on that programme, not on a general admissions page.",
      feature: "A programme finder that filters by level, stream and department and searches as you type, with each programme opening to its own page.",
      youGet: [
        "Programme pages with eligibility, duration, seats, fee and the approving body",
        "The allotment codes students must enter for your college and course",
        "What graduates go on to do, with placement figures only where you can evidence them",
        "An enquiry form on each programme page that records which course was asked about",
      ],
    },
    {
      need: "Fees, the refund policy and the prospectus in public",
      why: "Under heading d, Admissions and Fee, the UGC guidelines list a prospectus including the fee structure for each programme, the admission process and guidelines, and the fee refund policy.",
      feature: "A fee table as a web page, one row per programme, with a switch between per year and the whole course and every other charge listed beside it.",
      youGet: [
        "Tuition per year and for the whole course, in rupees or dirhams",
        "Exam fee, caution deposit, hostel and bus charges listed, not hidden in a PDF",
        "The refund policy on its own page, in text the site search finds",
        "Each year's prospectus kept as a dated download, with older years archived",
      ],
      source: {
        name: "UGC, Guidelines on Public Self-Disclosure by Higher Education Institutions, 2024",
        url: "https://www.ugc.gov.in/pdfnews/7822003_GUIDELINES-ON-PUBLIC-SELF-DISCLOSURE-BY-HIGHER-EDUCATION-INSTITUTIONS.pdf",
        read: READ,
      },
    },
    {
      need: "An admissions calendar that matches the university's",
      why: "In 2026 the University of Calicut's main window for four-year undergraduate applications ran from 2 to 12 June, with the first allotment on 22 June and classes from 1 July, so a college has a few weeks after the Plus Two results to be on a student's option list.",
      feature: "An admissions timeline that marks each step as upcoming, open now or closed from today's date, with the documents checklist beside it.",
      youGet: [
        "A countdown to the date applications open or close",
        "Each step linked to the university's own portal where the student registers",
        "A documents checklist students can tick through on a phone",
        "Separate tracks for merit, management quota and NRI seats where you have them",
      ],
      source: {
        name: "University of Calicut, Directorate of Admissions, Revised schedule for FYUG-CAP 2026 admission",
        url: "https://admission.uoc.ac.in/downloads/1787118652_Press_Release_ug5157.pdf",
        read: READ,
      },
    },
    {
      need: "NIRF data and AICTE's mandatory disclosure, kept by year",
      why: "NIRF's notice of March 2024 said the data institutions submitted for India Rankings 2024 had been hosted on their own websites for public comment, and that responsibility for the data rests with the institution. Colleges running AICTE-approved programmes also have to disclose, at a prominent place on their website, the information set out in Annexure 18 of AICTE's Approval Process Handbook 2024-27, as AICTE's 2026-27 approval letters remind them.",
      feature: "NIRF and Mandatory Disclosure pages linked from the homepage, each holding one entry per year that the IQAC adds through the CMS.",
      youGet: [
        "A homepage link labelled NIRF, as inspectors and families expect",
        "Year-by-year archives for NIRF data, approval letters and audited accounts",
        "Department-wise infrastructure, approved intake, faculty details, student-faculty and cadre ratios, and three years of audited accounts, as AICTE lists them",
        "Older years left public instead of overwritten",
      ],
      source: {
        name: "National Institutional Ranking Framework, Notice of 8 March 2024",
        url: "https://www.nirfindia.org/source/published_08-03-2024.pdf",
        read: READ,
      },
    },
    {
      need: "Notices, circulars and RTI details that stay findable",
      why: "A government college, and often an aided one, is a public authority under the Right to Information Act, 2005, which asks it to publish a set list of information under Section 4(1)(b), update it every year and keep disclosing proactively, including through the internet.",
      feature: "A notices section of dated pages filtered by admissions, exams, events and scholarships, and an RTI page naming the Public Information Officer and the appellate authority.",
      youGet: [
        "Notices as searchable pages, with expired ones moved to an archive",
        "The Section 4(1)(b) documents with the year each was last updated",
        "Redirects whenever a page moves, so links in old circulars keep working",
      ],
      source: {
        name: "Department of Personnel and Training, The Right to Information Act, 2005",
        url: "https://rti.dopt.gov.in/Writereaddata/RTI-Act.pdf",
        read: READ,
      },
    },
    {
      need: "Enquiry forms that handle applicants under 18",
      why: "Many Plus Two applicants are minors, and from 13 May 2027 India's Digital Personal Data Protection Act and Rules require verifiable consent from a parent before processing a child's data, and bar targeted advertising directed at children.",
      feature: "An enquiry form that asks who is filling it in, takes a parent's details and consent for a minor, and says what it collects and why.",
      youGet: [
        "A short notice beside the form, in plain words",
        "A parent or guardian route for applicants under 18",
        "Marketing opt-ins left unticked and separate from the enquiry",
        "A privacy page and a way to ask for data to be corrected or erased",
      ],
      source: {
        name: "MeitY, Digital Personal Data Protection Rules, 2025 (G.S.R. 846(E))",
        url: "https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf",
        read: READ,
      },
    },
    {
      need: "Affiliation and approvals named exactly",
      why: "ASCI's guidelines for advertising by educational institutions say an ad must not present an institution or programme as recognised, approved, accredited or affiliated unless that can be substantiated with evidence, and that where an institution is not itself recognised by a mandatory authority but is affiliated to one that is, the affiliating institution's full name and location must be stated. They are written for advertising, and a prospective student reading your programme page deserves no less.",
      feature: "An approvals panel that names the affiliating university, each approving body and every accreditation as its letter states it, with the validity date and a link to check.",
      youGet: [
        "The affiliating university's full name and place on every programme page",
        "NAAC, NBA or AICTE status with its validity, removed when it lapses",
        "Rankings shown only with the publisher's full name and date",
        "In the Gulf, the licence and programme accreditation with their reference numbers",
      ],
      source: {
        name: "ASCI, Guidelines for Advertising of Educational Institutions, Programmes and Platforms",
        url: "https://www.ascionline.in/wp-content/uploads/2023/05/ASCI-GUIDELINES-FOR-EDUCATIONAL-INSTITUTIONS-PROGRAMMES-AND-PLATFORMS.pdf",
        read: READ,
      },
    },
  ],
  pagesTitle: "From the programme finder to the RTI page: twelve sections.",
  pages: [
    {
      name: "Home",
      body: "Key facts, the admissions status for this year, the latest notices, and links labelled NIRF, Mandatory Disclosure and RTI where they apply.",
    },
    {
      name: "Programmes",
      body: "The programme finder, then one page per programme: eligibility, seats, fee, approvals, admission route, allotment codes and careers.",
    },
    {
      name: "Admissions",
      body: "The timeline from today's date, eligibility by route, the documents checklist, NRI and management quota seats, and a link to the university's portal; for a Gulf college, the student visa steps in plain order.",
    },
    {
      name: "Fees and refund policy",
      body: "The fee table by programme, every other charge, scholarships, and the refund policy on a page of its own.",
    },
    {
      name: "About and approvals",
      body: "History, the sponsoring body, the affiliating university, NAAC, NBA and AICTE status, and annual reports and audited accounts by year.",
    },
    {
      name: "Administration and committees",
      body: "The principal, the governing body, the finance officer and controller of examinations where you have them, and the Internal Complaint Committee, with profiles, photographs and contacts as the UGC lists.",
    },
    {
      name: "Departments and faculty",
      body: "A page per department with its programmes, faculty profiles and photographs, labs and research.",
    },
    {
      name: "IQAC, NIRF and disclosures",
      body: "IQAC reports, NIRF data and AICTE's mandatory disclosure, each kept by year so earlier submissions stay public.",
    },
    {
      name: "Student life",
      body: "Hostel, sports, NCC and NSS, clubs, placement cell, health, and the grievance, anti-ragging and equal opportunity pages.",
    },
    {
      name: "Notices and circulars",
      body: "Dated pages filtered by admissions, exams, events and scholarships, with an archive and an RSS feed.",
    },
    {
      name: "Alumni and careers",
      body: "The alumni association, where graduates work and study, and placement figures from the latest completed year with the class size beside them.",
    },
    {
      name: "Contact and campus visit",
      body: "The telephone directory by office, the address and map, and a form to book a campus visit or an open day.",
    },
  ],
  marketsTitle: "Affiliation in Kerala, licensing and Arabic in the Gulf.",
  markets: [
    {
      market: "Kerala and India",
      body: "Most arts and science colleges in Kerala are affiliated to a university, so the site names the affiliating university on every programme and links to its admission portal, since students register there, not with you. The season is short: the 2026 Plus Two results came out on 26 May and the University of Calicut's main application window closed on 12 June, with late registration only after the allotments had run. Where a parent works in the Gulf and reads along from there, pages that load fast on a phone abroad and enquiry hours given in IST and Gulf time keep that parent in the conversation. Short Malayalam labels beside the English headings help parents who read Malayalam first.",
      source: {
        name: "Kerala Public Relations Department, Plus Two results 2026",
        url: "https://prdlive.kerala.gov.in/news/404429",
        read: READ,
      },
    },
    {
      market: "United Arab Emirates",
      body: "Gulf News (May 2023) describes the Commission for Academic Accreditation as the federal quality assurance agency that licenses and accredits higher education institutions outside the free zones, with lists of licensed institutions and accredited programmes on its website. Institutions in Dubai's free zones go through KHDA's UQAIB quality assurance, which, Gulf News says, complements the CAA's. So a UAE college site gives its licence and each programme's accreditation a slot with the reference number and a link to the official list. The UAE's personal data law, Federal Decree-Law No. 45 of 2021, is written to reach processing done abroad too, so an applicant form built in Kerala for a Sharjah or Dubai college is covered.",
      source: {
        name: "Gulf News, How to find out if your university is accredited in the UAE",
        url: "https://gulfnews.com/living-in-uae/education/how-to-find-out-if-your-university-is-accredited-in-the-uae-1.1684165402073",
        read: READ,
      },
    },
    {
      market: "Saudi Arabia",
      body: "Institutional accreditation in the Kingdom comes from the National Center for Academic Accreditation and Evaluation (NCAAA), which the Education and Training Evaluation Commission lists among its centres, and universities announce it on their own sites, as Fahad Bin Sultan University did for its full institutional accreditation. A Saudi college site starts Arabic-first, right to left, with English alongside. Saudi Arabia's data protection law, in effect from 14 September 2023, also binds an organisation outside the Kingdom that handles the data of people resident in it, and it asks for a privacy policy to be made available before any data is collected, so it sits beside the application form.",
      source: {
        name: "Fahad Bin Sultan University, Full institutional accreditation from the NCAAA",
        url: "https://www.fbsu.edu.sa/All/Custom/Pages/Fahad-Bin-Sultan-University-Achieves-Full-Institutional-Accreditation-from-the-NCAAA",
        read: READ,
      },
    },
    {
      market: "Qatar and the other Gulf states",
      body: "According to a Shura Council note of November 2021, Qatar's Law No. 7 of 2019 on protecting the Arabic language obliges educational and public institutions to use Arabic and names publications and advertisements among the places it must be used, so a Qatari college plans an Arabic-first or fully bilingual site. Where a Qatari college's forms reach applicants who are still children, Qatar's data protection law (Law No. 13 of 2016), as DLA Piper summarises it, requires a notice explaining the use of their data and a parent's approval before it is processed. Domain zones such as .edu.qa and .edu.kw are reserved for recognised educational bodies in each country, so the college registers its own domain and we connect the site to it.",
      source: {
        name: "Shura Council of Qatar, News of 15 November 2021 on the Arabic language law",
        url: "https://shura.qa/en/Pages/MediaCenter/News/15112021",
        read: READ,
      },
    },
  ],
  samplesTitle: "Two college concept builds to open, in Kochi and Dubai.",
  concepts: ["college-website-kochi", "college-website-dubai"],
  workTitle: "Real work: a college-guidance platform, not a college",
  work: [
    {
      caseStudy: "clarix",
      line:
        "Clarix Education, a college-guidance brand rather than a college, helps Class 12 students and their parents choose a college, a course and a career, from offices in Kochi and Calicut. We built its website with its own CMS and admin panel: the front end runs on Next.js at Vercel's Mumbai edge, the content comes from a separate API and CMS, and its team publishes thousands of college profiles and guides without touching code.",
      image: {
        src: "/case-studies/clarix/clarix-college-profile.webp",
        alt: "A Clarix college profile with approvals, apply, compare and brochure actions and tabbed sections",
        width: 1440,
        height: 790,
      },
    },
  ],
  pricesTitle: "What a college website costs.",
  prices: ["web-site", "web-nextjs", "care-web"],
  priceNote:
    "GST is added to these figures for an Indian college, and VAT for a Gulf one where it applies. A college site with programme pages and the full disclosure section usually runs past the smaller tier's page count and needs the CMS, so your written quote lists the number of programme and department pages, the disclosure and archive pages, the move of old PDFs with redirects, any application fee payment gateway, and a Malayalam or Arabic version with who writes and checks it.",
  included: [
    "A sitemap mapped against the UGC's ten headings, with the gaps on your current site marked",
    "The programme finder and one page per programme, built from your list of courses",
    "The admissions timeline, documents checklist and fee table, all editable by your office",
    "Disclosure, NIRF and Mandatory Disclosure pages with year-by-year archives",
    "A notices section with filters, an archive and dated pages",
    "Enquiry and campus visit forms with a parent route for applicants under 18",
    "Programme and organisation structured data, a sitemap and redirects from your old addresses",
    "A training session for the office and IQAC staff who will keep the pages current",
  ],
  notIncluded: [
    "Writing your NAAC self-study report or NIRF submission; we publish what your IQAC prepares",
    "The university's admission portal or allotment, which we link to rather than rebuild",
    "Legal advice on RTI, DPDP or Gulf licensing; your management and advisers confirm what applies",
    "Campus photography and video, quoted separately if you need them",
    "Admission season ads and lead campaigns, which are a separate engagement",
  ],
  process: [
    {
      title: "Audit what you publish today",
      body: "We read your current site against the UGC's ten headings, NIRF, AICTE where it applies and the RTI list, and send back a table of what is there, what is missing and what lives only in a scanned PDF.",
    },
    {
      title: "Agree the sitemap and the owners",
      body: "We draft the site map with your principal's office, IQAC and admissions team, and give each page an owner: who updates the committees, who updates the fees, who posts notices. That list becomes the CMS permissions.",
    },
    {
      title: "Design for the student's phone",
      body: "We design the programme finder, a programme page, the admissions timeline and the fee table first, because that is where students and parents decide. Your admissions team tries the designs on their own phones before a line of the CMS is built.",
    },
    {
      title: "Build, migrate, redirect",
      body: "Programme pages, the disclosure section and the CMS go up first; then notices, reports and approval letters move into dated pages, and redirect every old address so links in past circulars and in Google keep working.",
    },
    {
      title: "Train the office, then launch",
      body: "We train the staff who will edit the site, then launch well before the Plus Two results so the programme pages are indexed in time. After launch, the care plan covers the yearly rush: new fee tables, the next timeline and the fresh NIRF entry.",
      link: { text: "care plan", href: "/pricing" },
    },
  ],
  faqs: [
    {
      question: "What does the UGC require on a college website?",
      answer:
        "The UGC's Guidelines on Public Self-Disclosure by Higher Education Institutions (June 2024) say every institution shall keep a functional website for self-disclosure, open without any login or registration, with a search facility. They then list information an institution may publish under ten headings: About, Administration, Academics, Admissions and Fee, Research, Student Life, Alumni, an Information Corner with RTI details, a Picture Gallery and Contact. The guidelines cover colleges as well as universities, naming the affiliating university in the case of colleges.",
      informational: true,
      link: { text: "Public Self-Disclosure", href: "/blog/ugc-public-self-disclosure-guidelines" },
    },
    {
      question: "Should a college publish its NIRF data on its own website?",
      answer:
        "If it takes part in the rankings, yes. NIRF's notice of March 2024 said the data institutions submitted for India Rankings 2024 had been hosted on their own websites, invited stakeholders to comment on it, and said responsibility for the data rests entirely with the institution. The usual pattern is a homepage link labelled NIRF that opens a page holding each year's submission.",
      informational: true,
    },
    {
      question: "What happens to institutions that do not put their disclosures online?",
      answer:
        "The UGC has started naming them. In September 2025 Careers360 reported that the UGC had identified 54 state private universities that had not submitted information under Section 13 of the UGC Act or had not uploaded their public self-disclosure on their websites, and had asked them to comply immediately with a link on the home page. Colleges were not the subject of that list, but it shows the website is now part of how the regulator checks an institution.",
      informational: true,
    },
    {
      question: "Should a college website show fees, or only in the prospectus?",
      answer:
        "On the website, as a table, with the prospectus as a download beside it. The UGC guidelines list a prospectus with the fee structure for each programme, the admission process and the fee refund policy among what an institution may publish, and a table on a web page is what both the site search and Google can read. List every charge beside tuition: exam fee, caution deposit, hostel and transport.",
      informational: true,
    },
    {
      question: "How should a college handle enquiries from students under 18?",
      answer:
        "Ask who is filling in the form and take a parent's details and consent for a minor. India's Digital Personal Data Protection Act requires verifiable parental consent before processing data of anyone under 18 and bans targeted advertising directed at children, with those duties applying from 13 May 2027. The Rules' exemption for educational institutions covers tracking and monitoring for educational activities and the safety of enrolled children, not marketing.",
      informational: true,
      link: { text: "Digital Personal Data Protection Act", href: "/blog/dpdp-compliance-checklist" },
    },
    {
      question: "Does a UAE college website need to show its licence and accreditation?",
      answer:
        "Students are told to check both. Outside the free zones, the Commission for Academic Accreditation licenses institutions and accredits programmes, and publishes lists of each, and Gulf News (May 2023) reports the ministry's advice that students confirm their chosen programme is accredited so the qualification can be attested. A college site that shows its licence and each programme's accreditation, with reference numbers and a link to the CAA's lists, saves the student a search.",
      informational: true,
    },
    {
      question: "How long before the Plus Two results should a new college website go live?",
      answer:
        "Count back from the Plus Two results, because the site needs to be live and indexed before they come out: in 2026 the University of Calicut's main application window closed 17 days after them. How long the build takes depends mostly on the content, not the design: how many programmes and departments there are, and how much of the disclosure material already exists as editable text rather than scanned PDFs. The quote sets the dates once we have your programme list and the audit of your current site.",
    },
  ],
  related: [
    { text: "UGC public self-disclosure: a college website checklist", href: "/blog/ugc-public-self-disclosure-guidelines" },
    { text: "Digital marketing for colleges and universities in Kerala", href: "/blog/digital-marketing-for-colleges" },
    { text: "SEO for educational institutions", href: "/blog/seo-for-educational-institutions" },
    { text: "Website design and development", href: "/services/web-development" },
    { text: "Web design company in Calicut", href: "/web-design-company-calicut" },
    { text: "Website development for Dubai and the UAE", href: "/website-development-company-dubai" },
    { text: "Our prices", href: "/pricing" },
    { text: "Projects and concept builds", href: "/projects" },
  ],
  sources: [
    { name: "UGC, Guidelines page", url: "https://www.ugc.gov.in/Guideline", read: READ },
    {
      name: "College of Engineering Trivandrum, AICTE extension of approval corrigendum 2026-27",
      url: "https://www.cet.ac.in/wp-content/uploads/2026/05/EOA-Corrigendum-Report-2026-27.pdf",
      read: READ,
    },
    {
      name: "Careers360, UGC identifies 54 state private universities for non-compliance with public self-disclosure norms",
      url: "https://news.careers360.com/ugc-identifies-54-state-private-universities-non-compliance-public-self-disclosure-norms-section-13-ugc-act-1956-official-website",
      read: READ,
    },
    { name: "Education and Training Evaluation Commission, NCAAA", url: "https://etec.gov.sa/en/centers/ncaaa", read: READ },
    { name: "DLA Piper, Data protection laws: Saudi Arabia", url: "https://www.dlapiperdataprotection.com/?c=SA", read: READ },
    {
      name: "Clyde & Co, Saudi Arabia issues Personal Data Protection Law (privacy policy before collection)",
      url: "https://www.clydeco.com/en/insights/2021/09/saudi-arabia-issues-personal-data-protection-law",
      read: READ,
    },
    { name: "u.ae, Data protection laws (Federal Decree-Law No. 45 of 2021)", url: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws", read: READ },
    { name: "DLA Piper, Data protection laws: Qatar", url: "https://www.dlapiperdataprotection.com/index.html?t=law&c=QA", read: READ },
    {
      name: "CMS, New SDAIA rules and guidelines published as KSA's personal data protection framework is now enforceable",
      url: "https://cms.law/en/omn/legal-updates/new-sdaia-rules-and-guidelines-published-as-ksa-s-personal-data-protection-framework-is-now-enforceable",
      read: READ,
    },
    { name: "Communications Regulatory Authority (Qatar), Domain registrants", url: "https://www.cra.gov.qa/en/Services/Domains/Registrants", read: READ },
    { name: "CITRA, Kuwait domain .kw", url: "https://citra.gov.kw/sites/en/Pages/KuwaitDomainKw.aspx", read: READ },
  ],
  updated: "2026-10-28",
};

export default page;
