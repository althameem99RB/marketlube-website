/**
 * Construction company website design: contractors, fit-out firms and home builders (28 Oct 2026).
 * Facts: the construction post (/blog/website-for-construction-companies), with Qanoniah, CMS, Constro Facilitator (K-RERA's
 * QR code) and K-RERA's order of 5 November 2024 (archived copy, as on the real estate page), AZB & Partners (DPDP Rules), Ashghal and the Oman Observer all re-read 28 Oct 2026. Dubai Law 7 of 2025 rests
 * on Fenwick Elliott and Mayer Brown (read 28 Oct 2026), not Kennedys (403 to every fetch); the 8 January 2027 deadline
 * is Neo Legal's (July 2026, read 28 Oct 2026; Al Tamimi, 11 Dec 2025, also calls the year extendable). K-RERA's registration threshold is left out on purpose: a K-RERA order on it is before the Kerala High Court.
 * Real work: Luxart Builders and Hiline Developers (both Calicut), in their case studies' own words; Hiline's first
 * site has been replaced by another team's, and the line says so. Concept builds are named only as concept builds.
 */
import type { IndustryWebPage } from "./index";

const READ = "28 Oct 2026";

const page: IndustryWebPage = {
  slug: "construction-website-design",
  industry: "Construction companies, contractors and builders",
  keyword: "construction company website design",
  title: "Construction Company Website Design, Gulf and Kerala",
  metaDescription:
    "Construction company websites for Gulf contractors and Kerala builders: project sheets, classification, prequalification packs, Arabic pages and careers.",
  navLabel: "Construction company websites",
  eyebrow: "Websites for contractors and builders",
  tagline: ["Read by tender teams.", "Built to get you shortlisted."],
  h1: "Construction company website design for contractors and builders",
  summary:
    "Marketlube plans, designs and builds construction company websites for main contractors and fit-out firms in Saudi Arabia, the UAE, Qatar and Oman, and home builders in Kerala. The team sits in Calicut and answers in Gulf working hours; there is no Marketlube office in the Gulf. A contractor's site from us is built around what a procurement team checks before it invites a bid: registration and classification, project sheets, safety practice, a prequalification pack and open roles. A builder's site leads with each project's stage, its plans and its K-RERA details. In Calicut we designed and built the Luxart Builders website and Hiline Developers' first website.",
  facts: [
    { label: "Read first by", value: "Procurement and tender teams" },
    { label: "Core pages", value: "Projects, credentials, prequalification" },
    { label: "Languages", value: "English, Arabic, Malayalam where it helps" },
    { label: "Real work", value: "Luxart Builders; Hiline's first site" },
    { label: "Samples", value: "Matanah, Qirmiz, Hasik, Mukhappu (concept builds)" },
    { label: "Team", value: "Calicut, Kerala; no Gulf office" },
  ],
  introTitle: "Contractor websites are read with a scoring sheet open.",
  intro:
    "A contractor's website is read by the people who decide whether it gets on a tender list: a developer's procurement team, a consultant or a public tender committee. They want the issuing body, the grade, the expiry date and three projects like theirs, with the size, the scope and the programme. If the site cannot answer those, the phone does not ring.\n\nSo we plan a contractor's site from the documents its last tenders asked for, not from a homepage template. Projects become sheets with fields a tender team can filter. Credentials become dated facts that one edit updates across the site. The prequalification pack is split into what anyone may download and what is sent only after a request. Careers get a section of their own, because engineers check a contractor's website before they apply.\n\nKerala home builders sell to a different reader, a family making the biggest purchase of its life, often from Dubai, Doha or Riyadh. Their sites lead with each project's build stage, plans with room sizes and the registration details K-RERA asks for. We have built for that reader: the Luxart Builders site in Calicut is ours, and so was Hiline Developers' first website. Our Gulf contractor samples are concept builds, working homepages for fictional firms, and are labelled that way. This page is not legal advice; your lawyer confirms how each rule below applies to you.",
  needsTitle: "What a construction company website has to prove.",
  needs: [
    {
      need: "Credentials a tender team can check with the issuer",
      why:
        "In Saudi Arabia the classification certificate is issued electronically and project owners verify it on the Ministry's website, and it is valid for two Gregorian years, so a stale line is easy to spot.",
      feature:
        "A credentials panel fed by one content field per certificate, showing the issuing body, the field, the grade and the expiry date in plain text, on the home page, the About page and every download that repeats them.",
      youGet: [
        "Issuer, field, grade and expiry date as text, never a badge image",
        "One edit that updates every page and PDF cover showing the certificate",
        "A reminder to your team before a certificate expires",
        "Labelled slots for grades you are applying for, kept apart from grades you hold",
      ],
      source: {
        name: "Qanoniah, Implementing Regulation of the Contractor Classification Law (Saudi Arabia)",
        url: "https://qanoniah.com/en/File/5EWdAN8a3LJ0ZVvnJMD9pz2mP-Implementing-Regulation-of-the-Contractor-Classification-Law",
        read: READ,
      },
    },
    {
      need: "Projects a buyer can compare with their own",
      feature:
        "A project index with sector filters and a sheet for each job: sector, client type, your role (main contractor, subcontractor, design and build or joint venture), scope, size in the units the reader uses, a contract value band where your contract allows one, planned and actual programme, and the city and district.",
      youGet: [
        "Sector chips that narrow the list to work like the reader's",
        "A sheet per project in the order a prequalification form asks",
        "A permission flag, so a client is named only where they agreed",
        "Value bands instead of exact figures for confidential contracts",
      ],
    },
    {
      need: "A prequalification pack without a week of emails",
      feature:
        "A document request where the reader ticks what their tender needs. Public items, such as the company profile, certificates and HSE and quality policies, download at once; audited accounts, bank references and full reference letters go to your team to approve and send, under NDA where you require it.",
      youGet: [
        "A public and an on-request list, set by you",
        "A live count of the documents ticked",
        "Each request routed to the person who approves it, with who asked and for which tender",
        "Every PDF dated on its cover and swapped when a certificate renews",
      ],
    },
    {
      need: "Hiring site staff without breaking data law",
      why:
        "In Saudi Arabia the Personal Data Protection Law has been enforceable since 14 September 2024, and SDAIA's guideline lists what a privacy policy must say, including the data collected, where it is stored, how long it is kept and the person's rights.",
      feature:
        "A careers section with open roles by site or yard and what each job involves, and a CV form kept apart from the tender enquiry.",
      youGet: [
        "Roles that open an application with the role already chosen",
        "A consent box that is never pre-ticked, beside a linked privacy notice",
        "CVs sent to a restricted inbox, not the sales one",
        "A stated retention period your team can act on",
      ],
      source: {
        name: "CMS, New SDAIA rules and guidelines as KSA's personal data protection framework is now enforceable",
        url: "https://cms.law/en/omn/legal-updates/new-sdaia-rules-and-guidelines-published-as-ksa-s-personal-data-protection-framework-is-now-enforceable",
        read: READ,
      },
    },
    {
      need: "Arabic for the people who sign the contract",
      feature:
        "A full right-to-left Arabic version of the pages buyers read: home, about, credentials, projects, HSE and the prequalification request. The construction terms come from a native Arabic writer who knows what Gulf engineers call things, and filters, timelines and project sheets mirror properly instead of swapping text.",
      youGet: [
        "Separate Arabic addresses linked to the English pages with hreflang",
        "Mirrored layouts for the project index and delivery timeline",
        "An Arabic writer scoped with you before we quote",
        "Arabic PDFs in the pack where your tenders ask for them",
      ],
    },
    {
      need: "Safety practice a consultant can score",
      feature:
        "An HSE and quality section written as practice, not slogans: the policies, the certifications you hold, how toolbox talks run and in which languages, how summer working hours and night pours are planned, and the hold points that protect quality. Figures such as lost-time rates appear only where you can stand behind them.",
      youGet: [
        "Policies and certificates linked to the pack",
        "Site routines written in a form a consultant can paste into a scoring sheet",
        "Labelled slots instead of invented safety statistics",
      ],
    },
    {
      need: "K-RERA details on every Kerala project page",
      feature:
        "For builders selling registered projects in Kerala, each project page carries the K-RERA registration number, the K-RERA website address and the project's QR code, which K-RERA has required beside the number and address since 1 September 2023, legible and scannable. The same fields feed brochures and landing pages, so no page goes live without them.",
      youGet: [
        "A registration block on each project page, near the price and handover date",
        "The QR code from the promoter's K-RERA dashboard, sized to scan on a phone",
        "A build stage bar and handover date on every project card",
        "Slots for the occupancy certificate once it is issued",
      ],
      source: {
        name: "Constro Facilitator, Kerala RERA makes QR code mandatory for real estate projects from Sep\u00a01",
        url: "https://constrofacilitator.com/kerala-rera-makes-qr-code-mandatory-for-real-estate-projects-from-sep-1/",
        read: READ,
      },
    },
    {
      need: "Families following a build from the Gulf",
      feature:
        "An NRI section for Kerala builders whose buyers live in Dubai, Doha or Riyadh: stage photographs, video walkthroughs, call hours in Gulf time, payments tied to finished stages and a site visit form with a video call option and a phone field that takes a country code.",
      youGet: [
        "A stage gallery per project that your site team can update from a phone",
        "Floor plans with room sizes in feet and metres",
        "Enquiries that open WhatsApp with the project already named",
        "A plain explanation of how power of attorney and NRE or NRO payments are handled, written with your lawyer",
      ],
    },
  ],
  pagesTitle: "Eleven pages a tender team and a buyer will open.",
  pages: [
    {
      name: "Home",
      body:
        "The sectors you work in, your credentials with their expiry dates, three recent projects and the two next steps that matter: request the prequalification pack or ask for a site visit.",
    },
    {
      name: "About and credentials",
      body:
        "Who owns and runs the company, the trades you self-perform, and every registration and classification as a dated line with its issuer, so a reader can check it.",
    },
    {
      name: "Sectors",
      body:
        "Commercial, residential, infrastructure, industrial, marine or fit-out, each with what you do in it and a link straight to the filtered project list.",
    },
    {
      name: "Projects index",
      body:
        "Every project you are allowed to show, filterable by sector, client type and role, with a count of what is showing and a map where your work is spread across a country.",
    },
    {
      name: "Project sheet",
      body:
        "One page per project with the tender fields in order: scope, size, value band, planned and actual programme, location, photographs and, for fit-out, a before and after view from the same spot.",
    },
    {
      name: "Capabilities and plant",
      body:
        "What your own crews do, and the plant you own by type, earthmoving, lifting, paving or marine, with where it is kept, so a client knows what you would hire in.",
    },
    {
      name: "HSE and quality",
      body:
        "Policies, certifications, toolbox talks, summer working practice and quality hold points, linked to the documents in the pack.",
    },
    {
      name: "Prequalification pack",
      body:
        "The public downloads and the request form for everything else, with each document dated and the request routed to the person who approves it.",
    },
    {
      name: "Careers",
      body:
        "Open roles by site or yard, a graduate or technician programme if you run one, and a CV form with its own privacy notice, separate from client enquiries.",
    },
    {
      name: "Contact and tender enquiry",
      body:
        "A form that asks what the request is about, a new project, a tender, supply or a site visit, plus sector, location and expected start, so it reaches the right desk.",
    },
    {
      name: "For home builders: ongoing projects and plans",
      body:
        "In place of the tender pages, a Kerala builder's site carries projects by stage, floor plans with room sizes, a build specification, the K-RERA block and an NRI page for buyers in the Gulf.",
    },
  ],
  marketsTitle: "Where the rules change the build.",
  markets: [
    {
      market: "Saudi Arabia",
      body:
        "Classification decides who may bid, and the 2025 Implementing Regulation says project owners verify a contractor's certificate on the Ministry's website. Article 7 counts previous projects from a single contract value of SAR 500,000 for government work and SAR 5 million for private work, so project sheets that show a value band in riyals and the client type help a reader see which jobs count. Our Matanah concept build, a contractor website for a fictional Jeddah firm, shows a filterable project index and a prequalification pack in English and Arabic.",
      source: {
        name: "Qanoniah, Implementing Regulation of the Contractor Classification Law",
        url: "https://qanoniah.com/en/File/5EWdAN8a3LJ0ZVvnJMD9pz2mP-Implementing-Regulation-of-the-Contractor-Classification-Law",
        read: READ,
      },
    },
    {
      market: "Dubai and the UAE",
      body:
        "Dubai's Law No. 7 of 2025 regulating contracting activities took effect in January 2026. Fenwick Elliott's review says Dubai Municipality keeps a unified register of contractors working in the emirate, free zones and the DIFC included; Mayer Brown's note for employers says they may not engage contractors who fail its registration and classification requirements, and that contractors have one year to meet them, which Neo Legal's July 2026 note dates to 8 January 2027. Once a Dubai contractor is registered and classified, its site should state both as dated facts, because employers now have a reason to check.",
      source: {
        name: "Fenwick Elliott, Industry update: regulating contractor activities in Dubai",
        url: "https://www.fenwickelliott.com/knowledge-hub/annual-review/ar-2025/industry-update-regulating-contractor-activities-in-dubai/",
        read: READ,
      },
    },
    {
      market: "Qatar and Oman",
      body:
        "Public work runs through formal portals. Ashghal, Qatar's Public Works Authority, keeps a pre-qualifications and expressions of interest section with open, closed and archived listings, and in Oman the Tender Board reported 3,056 tenders worth more than RO 584 million issued through the Esnad e-tendering system in the first quarter of 2024. A site that mirrors the documents those portals ask for shortens the paperwork. Our Qirmiz concept build, a fit-out contractor website for a fictional Doha firm, and our Hasik concept build, a contractor website for a fictional Muscat firm with a project map of Oman, show the two kinds of site.",
      source: {
        name: "Ashghal, Tenders: pre-qualifications and expressions of interest",
        url: "https://www.ashghal.gov.qa/en/Tenders/Pages/default.aspx",
        read: READ,
      },
    },
    {
      market: "Kerala",
      body:
        "Kerala builders selling registered projects must show the K-RERA registration number and website address in their advertising, and since 1 September 2023 the project's QR code beside them, so a project page carries all three. Enquiry and site visit forms collect personal data under India's Digital Personal Data Protection Act; its Rules were notified on 13 November 2025 and the main notice and consent duties apply from 13 May 2027, so a site visit form we build today names its purpose beside the phone field instead of waiting for 2027. The Luxart Builders site in Calicut is our real work here, and our Mukhappu Homes concept build shows a fictional Calicut builder's site with stage bars and floor plans.",
      source: {
        name: "AZB & Partners, India's Digital Personal Data Protection framework comes into effect",
        url: "https://www.azbpartners.com/bank/update-indias-digital-personal-data-protection-framework-comes-into-effect/",
        read: READ,
      },
    },
  ],
  samplesTitle: "Four construction sites you can open, all concept builds.",
  concepts: [
    "construction-company-website-jeddah",
    "contracting-company-website-doha",
    "construction-company-website-muscat",
    "builders-website-calicut",
  ],
  workTitle: "Builder websites we built in Calicut",
  work: [
    {
      caseStudy: "luxart-builders",
      line:
        "Luxart Builders builds premium homes in Calicut, and every home is designed by one of its empanelled architects. We designed and built luxartbuilders.com to show that model: each project sits under its architect, and an enquiry reaches Luxart on WhatsApp in one tap. Live since July 2025.",
      image: {
        src: "/case-studies/luxart/luxart-site-home-1440.webp",
        alt: "Luxart Builders website home page: Premium Housing at not so premium pricing, above Luxart's own counters and an Enquire now button",
        width: 1440,
        height: 900,
      },
    },
    {
      caseStudy: "hiline-developers",
      line:
        "Hiline Developers is a construction company in Kozhikode that builds homes and villas for families across Kerala. We designed and built Hiline's first website, live by December 2024, which showed those homes as a gallery of rounded project cards, with a property management section for owners. Hiline has since moved to a new website built by another team.",
      image: {
        src: "/case-studies/hiline/hiline-first-site-laptop.webp",
        alt: "Hiline's first website on a laptop, from our portfolio: Your Dream Place in light serif capitals over a white villa at dusk",
        width: 760,
        height: 1013,
        position: "50% 32%",
      },
    },
  ],
  pricesTitle: "Starting prices for a contractor or a home builder.",
  prices: ["web-site", "web-nextjs", "care-web"],
  priceNote:
    "Starting figures, before GST in India and before VAT where it applies in the Gulf. A contractor with a project index, a prequalification pack and Arabic pages usually suits the CMS build, because sheets and certificates keep changing; the written quote lists the Arabic writer, the document request routing, the careers form and the number of project sheets we load at launch.",
  included: [
    "A content plan built from your last three prequalification forms",
    "Project sheets for your first set of projects, loaded with the fields tender teams ask for",
    "A credentials panel with issuer, grade and expiry, edited in one place",
    "The prequalification request with public downloads and approval routing",
    "A careers section and CV form kept apart from client enquiries",
    "Privacy notices and consent boxes on every form",
    "The Arabic version, or Malayalam headings for a Kerala builder, where the quote includes it",
    "Analytics, search set-up and a hand-over session for the people who will add projects",
  ],
  notIncluded: [
    "Your registration, classification or K-RERA filings, which stay with your team and its consultants",
    "Drafting HSE, quality or privacy policies; we publish the versions you approve",
    "Project photography and drone filming, quoted separately if you need them",
    "Arabic legal or contract translation beyond the website's pages",
    "Hosting and domains, billed at cost in your name",
  ],
  process: [
    {
      title: "Gather what tenders ask for",
      body:
        "Before any design, we ask for your current certificates with their expiry dates, ten projects you can show and the documents your last three prequalification forms requested. Those three piles are most of the content plan.",
    },
    {
      title: "Fix the project fields",
      body:
        "We agree the fields every project sheet carries, which ones may be public for each client and where value bands replace figures, then load a first batch so the design is tested on your real projects, not placeholder text.",
    },
    {
      title: "Design the index, sheets and pack",
      body:
        "You see the home page, the project index, one project sheet and the prequalification request first, in English and in Arabic where it is part of the build, as links you can open on a phone on site.",
    },
    {
      title: "Build, route and test",
      body:
        "Development wires the document request to whoever approves it and the CV form to HR, sets each certificate's expiry reminder, then runs the project filters and every form over a throttled phone connection like a site cabin's.",
    },
    {
      title: "Train whoever adds projects",
      body:
        "We train whoever will add projects and swap certificates, usually a coordinator rather than a developer, and on the care plan we stay on call for the next certificate renewal, the next completed job and any fix the site needs.",
    },
  ],
  faqs: [
    {
      question: "What should a construction company put on each project page?",
      answer:
        "The fields a prequalification form asks for: sector, client type, your role, scope, size, a value band, programme and location. Name a client only with permission.",
      informational: true,
    },
    {
      question: "Should a contractor publish its prequalification documents online?",
      answer:
        "The profile, certificates, HSE and quality policies and ISO certificates can usually be downloaded; accounts, bank references, reference letters and CVs are better sent on request. Date every PDF and replace it when a certificate renews.",
      informational: true,
    },
    {
      question: "How should a Saudi contractor show its classification on its website?",
      answer:
        "As text a reader can check: the field, the grade and the expiry date. The Implementing Regulation of the Contractor Classification Law says certificates are issued electronically, that project owners verify them on the Ministry's website, and that a certificate is valid for two Gregorian years, so an out-of-date line is noticed. If you hold one grade and are applying for another, say exactly that.",
      informational: true,
    },
    {
      question: "Do Dubai contractors now need to be registered and classified?",
      answer:
        "Broadly yes, under Dubai Law No. 7 of 2025, which took effect in January 2026. Summaries by Fenwick Elliott and Mayer Brown say Dubai Municipality keeps a unified register of contractors, covering free zones and the DIFC, that employers may not engage contractors who do not meet the registration and classification requirements, and that contractors have one year to comply (to 8 January 2027, by Neo Legal's July 2026 note). How it applies to your licence and activities is a question for your lawyer.",
      informational: true,
    },
    {
      question: "What must a Kerala builder's website show for a K-RERA registered project?",
      answer:
        "The project's K-RERA registration number and the K-RERA website address, and since 1 September 2023 the project's QR code beside them, legible and scannable. Promoters download the QR code from their K-RERA dashboard. Put the block on each project page, near the price and handover date, and on every landing page and brochure that promotes the project.",
      informational: true,
    },
    {
      question: "What usually delays a contractor's website launch?",
      answer:
        "Paperwork more than code. A business website typically takes 4 to 8 weeks and a CMS build with a project index 8 to 14 weeks, and those dates hold when project sheets, current certificates and HSE policies arrive in the first fortnight; an Arabic version adds a writing and review round on top.",
      informational: true,
    },
  ],
  related: [
    { text: "Contractor website prequalification: what tender teams check", href: "/blog/website-for-construction-companies" },
    { text: "Website development for Saudi Arabia", href: "/website-development-company-saudi-arabia" },
    { text: "Website development for Qatar", href: "/website-development-company-qatar" },
    { text: "Website development for Oman", href: "/website-development-company-oman" },
    { text: "Web design in Calicut", href: "/web-design-company-calicut" },
    { text: "Website design and development", href: "/services/web-development" },
    { text: "Pricing", href: "/pricing" },
    { text: "Concept builds and client projects", href: "/projects" },
  ],
  sources: [
    {
      name: "K-RERA, Order of 5 November 2024 on QR codes and registration details in advertisements (archived copy)",
      url: "https://web.archive.org/web/20250417182911/https://rera.kerala.gov.in/storage/documents/332.pdf",
      read: READ,
    },
    {
      name: "Neo Legal, Dubai contractor registration under Law No. 7 of 2025 (July 2026)",
      url: "https://neolegal.ae/insights/dubai-contractor-registration-law-7-2025",
      read: READ,
    },
    {
      name: "Mayer Brown, Dubai overhauls construction sector with new law to regulate contracting activities: what employers need to know (part 2)",
      url: "https://www.mayerbrown.com/en/insights/publications/2025/09/dubai-overhauls-construction-sector-with-new-law-to-regulate-contracting-activities-what-employers-need-to-know-part-2",
      read: READ,
    },
    {
      name: "Oman Observer, 3,056 tenders issued through Esnad in Q1 2024 (citing the Tender Board)",
      url: "https://www.omanobserver.om/ampArticle/1154018",
      read: READ,
    },
  ],
  updated: "2026-10-28",
};

export default page;
