import type { ConceptEntry } from "../concept-builds";

const entry: ConceptEntry = {
  slug: "college-website-kochi",
  brand: "Ilanchira College of Arts and Science",
  tagline: "Rooted in Kochi. Reading the world.",
  industry: "College",
  kind: "college website",
  city: "Kochi",
  country: "India",
  market: "kerala",
  title: "College Website Design for Kochi: Concept Build",
  description:
    "A concept build by Marketlube: a college website for a fictional arts and science college in Kochi, with a programme finder, admissions dates and full fees.",
  kicker: "College website design for Kochi, a concept build",
  summary:
    "Our concept for Ilanchira College of Arts and Science, a fictional arts and science college in Thrikkakara, Kochi, is a complete homepage for students choosing a degree and the parents who pay for it. The college is fictional. The page is not: its programme index filters and searches, its admissions timeline reads today's date, its fee table switches to the whole course and its documents checklist remembers your ticks.",
  decisions: [
    {
      title: "Monsoon greens and brass",
      body: "Deep pond greens, aged brass and a laterite red saved for deadlines come from a Kerala campus in the monsoon. Fraunces, with its old-press feel, sets the headlines over Hanken Grotesk for reading. Short Malayalam labels such as പ്രവേശനം (admissions) sit above the English section titles.",
    },
    {
      title: "A prospectus on a phone",
      body: "Families in Kochi tend to compare colleges programme by programme, and much of that happens on a phone. All 18 programmes sit in one index with stream, duration, seats and annual fee on each row, and each opens to show what you study and where it leads. A level switch, stream filters and a search box narrow the list as you type.",
    },
    {
      title: "Every date, every fee",
      body: "Admissions in Kerala turn on a handful of dates, so the timeline marks each step as upcoming, open now or closed from today's date, and the call to action counts the days until applications open. The fee table switches between per year and the whole course, and a side panel lists every other charge, from the caution deposit to the hostel.",
    },
    {
      title: "Space for the affiliation",
      body: "A real college shows its university affiliation, approvals and accreditation, so the page keeps a panel for them and leaves it empty rather than borrowing a real university's name. There are no rankings, results or testimonials anywhere, and the map of Kochi is drawn in SVG rather than embedded.",
    },
  ],
  sections: [
    "Hero, with key facts",
    "Notices and events",
    "Programme index",
    "Admissions timeline and documents",
    "Fees",
    "Scholarships",
    "Library and labs",
    "Campus life",
    "Careers support",
    "Alumni",
    "Affiliation and approvals",
    "Visit, contact and enquiry",
  ],
  features: [
    "Programme index of 18 programmes, filtered by level and stream and searchable as you type, with each row opening to what you study and where it leads",
    "Admissions timeline that marks each step as upcoming, open now or closed from today's date, and a countdown to the day applications open",
    "Fee table that switches between per year and the whole course, in rupees",
    "Documents checklist with a progress bar that remembers your ticks in your own browser and sends nothing",
    "Notices filtered by admissions, exams, events and scholarships, which become a row of cards you swipe through on phones",
    "Enquiry form for students, parents, postgraduate applicants and alumni (the demo never sends it)",
    "A drawn SVG map of Kochi with the college marked at Thrikkakara, with no embedded map",
  ],
  languages: ["English", "Malayalam (section labels and short lines)"],
  palette: [
    { hex: "#12352B", name: "Pond green" },
    { hex: "#2F5D4C", name: "Monsoon green" },
    { hex: "#A4472D", name: "Laterite red" },
    { hex: "#B08A3E", name: "Aged brass" },
    { hex: "#F4EEDF", name: "Cream" },
  ],
  fonts: ["Fraunces", "Hanken Grotesk", "Noto Serif Malayalam"],
  stack: [
    "Hand-built HTML, CSS and JavaScript, no framework",
    "GSAP 3.15.0 with ScrollTrigger and SplitText",
    "Lenis 1.3.26 smooth scrolling",
    "Photographs generated with Higgsfield (Nano Banana Pro), served as WebP, with AVIF for the hero",
    "Malayalam font loaded only for the letters the page uses, and an inline SVG map",
    "About 665 KB on desktop and 530 KB on a phone, measured on our machine on 27 Oct 2026",
  ],
  countryPage: "/web-design-company-calicut",
  faqs: [
    {
      question: "What should an arts and science college website in Kochi include?",
      answer:
        "Every programme with its stream, duration, seats and fee, and a short note on what students study and where it leads. The admissions dates, eligibility and the documents to keep ready should be on the same site, along with the full fee structure, scholarships and the university affiliation. Students should be able to ask a question or plan a campus visit from any part of the page, without hunting for a phone number.",
      informational: true,
    },
    {
      question: "What do parents and students in Kerala look for on a college website?",
      answer:
        "Parents look first for fees, hostel and safety details, and whether there is any donation or capitation fee. Students look for the programmes, the campus, clubs and what graduates go on to do. Both want the admission dates and rank list dates in one place, so they do not have to wait for a notice board or a phone call.",
      informational: true,
    },
    {
      question: "How should a college website in Kerala handle notices?",
      answer:
        "As dated web pages that can be searched and filtered by type, such as admissions, exams, events and scholarships, rather than scanned PDFs pinned to the home page. Admission notices and rank list dates should also show on the admissions timeline, so a student does not have to check two places. Notices whose date has passed can move to an archive.",
      informational: true,
    },
  ],
  added: "2026-10-27",
};

export default entry;
