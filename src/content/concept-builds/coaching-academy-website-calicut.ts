import type { ConceptEntry } from "../concept-builds";

const entry: ConceptEntry = {
  slug: "coaching-academy-website-calicut",
  brand: "Padavu Entrance Academy",
  tagline: "One step, every day.",
  industry: "Coaching academy",
  kind: "coaching centre website",
  city: "Calicut",
  country: "India",
  market: "kerala",
  title: "Coaching Centre Website for Calicut: Concept Build",
  description:
    "A concept build by Marketlube: a coaching centre website for a fictional Calicut entrance academy, with a batch timetable finder and fees with a refund rule.",
  kicker: "Coaching centre website design for Calicut, a concept build",
  summary:
    "We designed and built a complete homepage for Padavu Entrance Academy, a fictional NEET, JEE Main and KEAM coaching academy in Calicut, for students of 16 and over and for their parents, many of whom work in the Gulf and decide from a phone. Padavu does not exist, but its page does what an academy site should: course tabs, a batch timetable finder, a fee table with instalments and a refund rule, and a free demo class form, all usable on the page.",
  decisions: [
    {
      title: "A design made of steps",
      body: "A padavu is one of the laterite steps that lead down into a Kerala temple pond, so the whole design is made of steps. A stepped marigold mark, marigold blocks that climb into the hero photo, and a Learn, Test and Review staircase that fills in turn as you scroll all carry the idea of steady daily work rather than a crash course.",
    },
    {
      title: "Facts a parent can check",
      body: "Parents in Kozhikode and in the Gulf want plain facts before they choose an academy. The page leads with a week-by-week timetable, a fee table in rupees with every instalment and the refund rule beside it, and the name of the teacher who takes each subject. Each course card links straight to its own row in the fee table.",
    },
    {
      title: "How results are counted",
      body: "Entrance coaching in Kerala is often sold with topper photographs and rank claims. Padavu has none: instead the site describes a once-a-year report that counts every enrolled student, shown here as a sample layout with no figures, and lists the rules from India's 2024 guidelines for coaching centres that the academy keeps.",
    },
    {
      title: "Malayalam beside English",
      body: "Classes and books are in English, the exam's language, so the detail stays in English. Malayalam headings, day names and menu labels sit beside it, set in Anek Malayalam with Archivo, so a parent or grandparent who reads Malayalam first can still find their way around.",
    },
  ],
  sections: [
    "Hero",
    "Courses by exam: NEET UG, JEE Main and KEAM",
    "Batches and timetable",
    "Study material and weekly tests",
    "Faculty",
    "How we report results",
    "Fees and refund rule",
    "Hostel help",
    "Student care rules",
    "Free demo class booking",
    "Questions parents ask",
    "Closing call to action",
  ],
  features: [
    "Batch finder: pick the exam and the batch to see the whole week's timetable, as a grid on a desktop and a day-by-day list on a phone",
    "Course tabs for NEET UG, JEE Main and KEAM, with arrow key support, and links from each course to its row in the fee table",
    "Fee table with a switch that shows every instalment",
    "A Learn, Test and Review loop that fills step by step as you scroll",
    "Free demo class form that offers the next four Saturdays from today's date (the demo never sends it)",
    "Course and faculty cards that swipe sideways on a phone, a question accordion and a full-screen menu with Malayalam labels",
  ],
  languages: ["English", "Malayalam (headings and short lines)"],
  palette: [
    { hex: "#F2A71B", name: "Marigold" },
    { hex: "#15171D", name: "Ink" },
    { hex: "#FAF7F0", name: "Paper white" },
    { hex: "#EFE8D8", name: "Paper shade" },
    { hex: "#8E3A1C", name: "Laterite" },
  ],
  fonts: ["Archivo", "Anek Malayalam"],
  stack: [
    "Hand-built HTML, CSS and JavaScript, no framework",
    "GSAP 3.15.0 with ScrollTrigger, SplitText and Flip (the timetable)",
    "Lenis 1.3.26 smooth scrolling",
    "Photographs generated with Higgsfield (Nano Banana Pro), served as WebP, with AVIF for the hero",
    "Timetables built in the browser from one schedule per batch, readable by screen readers",
    "About 790 KB on desktop and 480 KB on a phone, measured on our machine on 27 Oct 2026",
  ],
  countryPage: "/web-design-company-calicut",
  faqs: [
    {
      question: "What should an entrance coaching centre website in Calicut include?",
      answer:
        "The courses for each exam, the batch timings for each day of the week, the full fees with instalments and the refund rule, and the teachers who take each subject. Parents also look for where students can stay, how progress is reported and how to book a demo class. All of it should be easy to read on a phone.",
      informational: true,
    },
    {
      question: "Should a coaching academy website show toppers and ranks?",
      answer:
        "India's 2024 guidelines for coaching centres ask academies not to make false claims about ranks or results, and many parents now read rank posters with caution. A clear account of how results are counted, across every enrolled student, is easier to trust. Any student's name or score should appear only with their written permission.",
      informational: true,
    },
    {
      question: "How should a Calicut coaching website handle enquiries from parents in the Gulf?",
      answer:
        "By making admission possible from abroad. Explain how it works at a distance, such as a video call with the class teacher, documents by email and fees paid online in instalments, and say whether the timetable is in Indian time. Keep the demo class form short, because a parent filling it in from Dubai or Doha will not finish a long application.",
      informational: true,
    },
  ],
  added: "2026-10-27",
};

export default entry;
