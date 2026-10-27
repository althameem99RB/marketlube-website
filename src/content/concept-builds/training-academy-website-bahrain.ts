import type { ConceptEntry } from "../concept-builds";

const entry: ConceptEntry = {
  slug: "training-academy-website-bahrain",
  brand: "Fasht Institute",
  brandAr: "معهد فَشت",
  tagline: "Solid ground for your next certification.",
  industry: "Training institute",
  kind: "training institute website",
  city: "Manama",
  country: "Bahrain",
  market: "bahrain",
  title: "Training Institute Website for Bahrain: Concept Build",
  description:
    "A concept build: a training institute website for a fictional Manama institute, with a start date timetable, a course filter and a team fee estimate in dinars.",
  kicker: "Training institute website design for Manama, a concept build",
  summary:
    "Fasht Institute is a fictional professional training academy in Seef, Manama, and this is the complete website we designed and built for it: a homepage set like a printed course prospectus, with a live timetable, a course filter and a team fee estimate in Bahraini dinars. It is written for working professionals who need a certification that fits around a Sunday to Thursday job, and for the HR managers who buy training for their teams. Fasht is invented for this concept; the timetable, the filter and the estimate can all be tried on the page.",
  decisions: [
    {
      title: "A timetable, not a brochure",
      body: "People choosing a certification course in Manama usually start with one question: when does it start, and does it fit around work? So the schedule is the centrepiece, with month tabs, a classroom or online toggle and start dates set big like a departures board. On a phone each start becomes a date tile with its own Hold a seat button.",
    },
    {
      title: "Sunday to Thursday, said plainly",
      body: "The working week in Bahrain runs Sunday to Thursday, so the page names the slots outright: evening classes on Sunday and Tuesday from 6:30 to 9:30 pm, Saturday intensives, and nothing on Friday. The rhythm sits in the hero's fact strip and again above the timetable, so nobody has to open a course to find out whether they can attend.",
    },
    {
      title: "Every fee in dinars",
      body: "Each course shows its fee per learner in Bahraini dinars, with the exam fee and VAT named as extras rather than hidden. For HR buyers, a team estimate shows the group discount and the total live, to three decimals as dinars are written, as the slider moves. One button turns that estimate into a proposal request with the course and headcount filled in.",
    },
    {
      title: "Honest about the exams",
      body: "Training centres prepare learners; independent awarding bodies set and mark the exams. The page says so in five plain steps, from checking the entry rules to keeping a certification current, and states that the exam fee goes to the awarding body, not to the institute. The licence and support scheme panels are left empty and marked for a live site.",
    },
  ],
  sections: [
    "Header and menu",
    "Hero with fact strip",
    "Course catalogue and track filter",
    "Start date timetable",
    "Classroom or live online",
    "Team training and fee estimate",
    "How certification exams work",
    "Instructors",
    "Fees and what is included",
    "FAQ",
    "Enquiry form and map",
    "Footer",
  ],
  features: [
    "Timetable with month tabs (arrow keys work) and a classroom or online toggle",
    "Hold a seat buttons that fill in the enquiry form with the course, start date, track and format",
    "Course filter by track, reflowed with GSAP Flip and announced to screen readers",
    "Team fee estimate: a 1 to 40 slider and number field kept in sync, showing the group rate and total in dinars",
    "Enquiry form that asks for the number of learners only when My team is chosen",
    "Exam path rail with a crimson line that draws once it comes into view",
    "Timetable rows that become date tiles on a phone, each with a full-width Hold a seat button",
  ],
  languages: ["English"],
  palette: [
    { hex: "#F7F4EF", name: "Pearl" },
    { hex: "#9B1B30", name: "Crimson" },
    { hex: "#6F1322", name: "Deep crimson" },
    { hex: "#25313C", name: "Slate" },
    { hex: "#141A20", name: "Ink" },
  ],
  fonts: ["Archivo", "IBM Plex Sans", "IBM Plex Sans Arabic (for the Arabic name and tagline)"],
  stack: [
    "Hand-built HTML, CSS and JavaScript, no framework",
    "GSAP 3.15.0 with ScrollTrigger, SplitText and Flip",
    "Lenis 1.3.26 smooth scrolling",
    "Photographs generated with Higgsfield (Nano Banana Pro), served as WebP, with AVIF for the hero",
    "Intl.NumberFormat for dinar amounts and native details elements for the FAQ",
    "About 450 KB loaded on desktop and 400 KB on a phone at first view, measured on our machine on 27 Oct 2026",
  ],
  countryPage: "/website-development-company-bahrain",
  faqs: [
    {
      question: "What should a training institute website in Bahrain include?",
      answer:
        "A course list that gives each course's length, format and fee, and a schedule of real start dates that people can filter by month and by classroom or online. Add a plain explanation of how the exams work and who sets them, the working experience of your instructors, and what the fee includes and leaves out. Finish with an enquiry form short enough to fill in on a phone.",
      informational: true,
    },
    {
      question: "How should learners book a place or enquire on a training academy website?",
      answer:
        "Let them start from a specific start date: a button on each timetable row that opens the enquiry form with the course, date and format already filled in. Company buyers need their own route that asks for the number of learners, rather than the same form as a single learner. Office hours and how quickly you reply belong right next to the form.",
      informational: true,
    },
    {
      question: "Does a training academy website in Manama need Arabic as well as English?",
      answer:
        "It depends on who you teach and who pays. Many professional certifications are taught and examined in English, and many learners in Bahrain are expatriates, so English usually leads. If you teach some courses in Arabic, or sell to HR teams and government-linked buyers who expect it, add Arabic pages for those courses and those buyers first, written for them rather than translated line by line.",
      informational: true,
    },
  ],
  added: "2026-10-27",
};

export default entry;
