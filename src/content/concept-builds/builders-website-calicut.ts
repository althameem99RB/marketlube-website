import type { ConceptEntry } from "../concept-builds";

const entry: ConceptEntry = {
  slug: "builders-website-calicut",
  brand: "Mukhappu Homes",
  tagline: "Built for the rain. Built to stay.",
  industry: "Home builder",
  kind: "builder website",
  city: "Calicut",
  country: "India",
  market: "kerala",
  title: "Builder Website Design for Calicut: Concept Build",
  description:
    "A concept build by Marketlube: a builder website for a fictional Calicut home builder, with project stages, scale floor plans and a plot cost estimator.",
  kicker: "Builder website design for Calicut, a concept build",
  summary:
    "Mukhappu Homes is a fictional villa and apartment builder in Calicut, and this is the homepage we built for it, aimed at families buying a home or building on their own plot, many of them working in the Gulf. There is no Mukhappu Homes, but every tool on its page can be tried: project cards with build stages, floor plans drawn to scale, a ten-part build sheet, a plot cost estimator and an EMI guide.",
  decisions: [
    {
      title: "Laterite, teak and lime",
      body: "Laterite red, teak brown and lime white are the materials a Calicut house is made of, and they fill the page as broad flat panels. Headlines are in Fraunces, a warm serif, and the body is in Anek Malayalam, which carries both Latin and Malayalam letters, so the Malayalam lines sit in the same type as the English.",
    },
    {
      title: "Every project shows its stage",
      body: "A buyer looking at a project under construction wants to know how far it has got. Each card shows the starting price, the current stage as a progress bar and the handover date, and a filter splits ongoing from completed and villas from apartments. Real builders show RERA and occupancy certificate numbers, so the demo has clearly marked slots for them instead of invented numbers.",
    },
    {
      title: "Plans before the brochure",
      body: "The floor plans are drawn to scale in the browser, with tabs for each plan and room sizes that switch between feet and metres. A room list beside each plan gives every room's size and the built-up area, so a family can compare homes room by room without downloading anything.",
    },
    {
      title: "For families working in the Gulf",
      body: "Many families building in Kozhikode district work in Dubai, Doha or Riyadh and visit once or twice a year. The NRI section is built around a weekly site note, Gulf-time call hours and payment by stage, and the site visit form has a box for a video call instead. The plot cost estimator splits the total into eight payment stages in lakh and crore, the way the payments are actually made.",
    },
  ],
  sections: [
    "Hero",
    "At a glance",
    "Projects, filtered by stage and type",
    "Villas and apartments",
    "Floor plans",
    "Build sheet",
    "Build on your plot, with a cost guide",
    "For NRIs in the Gulf",
    "Home loan help and EMI guide",
    "How we build",
    "Site visit booking",
    "Contact and area map",
  ],
  features: [
    "Project filter by stage and type",
    "Floor plans drawn to scale in the browser, with plan tabs, a feet and metres switch and a room list",
    "A ten-part build sheet in an accordion, from the structure to the finishes",
    "Plot cost estimator: choose a built-up area and a package to see the total split into eight payment stages, in lakh and crore",
    "EMI guide that works from the interest rate the bank quoted",
    "Site visit request with a Saturday picker and a Gulf video call option (the form is not connected in the demo)",
    "A drawn map of the office and the six project areas, with no embedded map",
  ],
  languages: ["English", "Malayalam (headings and short lines)"],
  palette: [
    { hex: "#9E3B22", name: "Laterite red" },
    { hex: "#5A3A22", name: "Teak brown" },
    { hex: "#2A1C12", name: "Teak ink" },
    { hex: "#F6F1E8", name: "Lime white" },
    { hex: "#3F5B3A", name: "Monsoon green" },
  ],
  fonts: ["Fraunces", "Anek Malayalam"],
  stack: [
    "Hand-built HTML, CSS and JavaScript, no framework",
    "GSAP 3.15.0 with ScrollTrigger, SplitText and Flip (the project filter)",
    "Lenis 1.3.26 smooth scrolling",
    "Photographs generated with Higgsfield (Nano Banana Pro), served as WebP, with AVIF for the hero",
    "Floor plans built as SVG in the browser, and an inline SVG area map",
    "About 925 KB on desktop and 810 KB on a phone, measured on our machine on 27 Oct 2026",
  ],
  countryPage: "/web-design-company-calicut",
  faqs: [
    {
      question: "What should a builder website in Calicut include?",
      answer:
        "Ongoing and completed projects with their location, current stage and handover date, floor plans with room sizes, and a full list of the materials that go into each home. Registration details such as the RERA number belong on each project, where buyers look for them. Finish with a short site visit form, with the open Saturdays to pick from.",
      informational: true,
    },
    {
      question: "How should a Kerala builder's website serve NRI buyers in the Gulf?",
      answer:
        "Show how they can follow the build from abroad: stage photographs, video walkthroughs, call times in Gulf hours and payments tied to finished stages. Explain plainly how paperwork such as a power of attorney and payments from an NRE or NRO account are handled. The enquiry form should take a phone number with a country code and ask whether they would like a video call.",
      informational: true,
    },
    {
      question: "How much Malayalam should a Calicut builder's website use?",
      answer:
        "Enough to sound local without splitting the detail. Plans, specifications and loan papers are usually read in English, so they can stay in English, while Malayalam works well in headings, the site visit invitation and short lines an older relative might read aloud. A typeface that carries both scripts keeps the two looking like one design.",
      informational: true,
    },
  ],
  added: "2026-10-27",
};

export default entry;
