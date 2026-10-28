import type { ConceptEntry } from "../concept-builds";

const entry: ConceptEntry = {
  slug: "contracting-company-website-doha",
  brand: "Qirmiz",
  brandAr: "قرمز",
  tagline: "Finished as carefully as it was drawn.",
  industry: "Fit-out and contracting",
  kind: "contracting company website",
  city: "Doha",
  country: "Qatar",
  market: "qatar",
  title: "Contracting Company Website for Doha: Concept Build",
  description:
    "A concept build by Marketlube: a contracting company website for a fictional Doha fit-out firm, with a before and after slider and a fit-out estimator.",
  kicker: "Contracting company website design for Doha, a concept build",
  summary:
    "Qirmiz is a fictional interior fit-out and joinery contractor in Doha, and we gave it a working homepage as a concept build. It is made for the people who hire a fit-out firm in Qatar: companies moving into office floors in West Bay and Lusail, hotel and restaurant operators, mall tenants with an opening date, and families finishing a villa. Qirmiz exists only for this concept, but the slider, the estimator and the process rail all run in the browser.",
  decisions: [
    {
      title: "Maroon, lacquer and stone",
      body: "The colours are the finishes a fit-out firm puts into a room: deep maroon, lacquer black, limestone and travertine, laid down across whole sections of the page. A high-contrast Bodoni Moda serif carries the headlines and a light Jost sans carries the detail, so the site feels like a well-finished room rather than a brochure.",
    },
    {
      title: "Show the shell, then the finish",
      body: "Someone hiring a fit-out contractor wants to see what happens between bare concrete and handover. A drag slider shows the same West Bay office floor as the shell it was received in and the reception it became, with both photographs framed on the same point so the change reads at a glance.",
    },
    {
      title: "Programme before price",
      body: "Offices, hotels and mall units in Doha plan around an opening date, so the site leads with weeks. A pinned rail walks through six stages from first survey to handover with a week marker on each, and the estimator gives an indicative programme next to a price band in Qatari riyals, clearly labelled as a guide and not a quote.",
    },
    {
      title: "A workshop worth showing",
      body: "A fit-out firm that makes its own joinery controls its finish and its dates, so the workshop gets a section of its own: veneers conditioned before pressing, every panel numbered to its drawing and a finishing booth with controlled humidity. Quality reads the same way, as habits such as a full-size mock-up of each repeated detail and a written site report every Thursday.",
    },
  ],
  sections: [
    "Hero",
    "Services",
    "Work: before and after",
    "Process",
    "Materials and finishes",
    "Timelines and pricing",
    "Safety and quality",
    "The workshop",
    "Careers",
    "Call to action",
    "Contact and map",
    "Footer",
  ],
  features: [
    "Before and after slider you can drag, tap or move with the arrow keys",
    "Pinned horizontal process rail on desktop, with six stages, a week marker on each and a progress bar that fills as you scroll",
    "Seven material swatches, each showing where the finish is used, why it is chosen and how it is cared for in the Doha climate",
    "Fit-out estimator: pick a project type and floor area to get an indicative programme in weeks and a price band in Qatari riyals, beside a table of typical sizes and rates",
    "Project enquiry form that asks for floor area, project type, location and handover month",
    "Inline application forms that open under each of four job openings",
    "Mobile menu that keeps keyboard focus inside and closes with Escape, and motion that switches off for visitors who ask for reduced motion",
  ],
  languages: ["English"],
  palette: [
    { hex: "#5B1621", name: "Qirmiz maroon" },
    { hex: "#120E0D", name: "Lacquer black" },
    { hex: "#D8C3A0", name: "Champagne" },
    { hex: "#F4EEE4", name: "Limestone" },
    { hex: "#E6DACA", name: "Travertine" },
  ],
  fonts: ["Bodoni Moda", "Jost", "Amiri"],
  stack: [
    "Hand-built HTML, CSS and JavaScript, no framework",
    "GSAP 3.15.0 with ScrollTrigger and SplitText",
    "Lenis 1.3.26 smooth scrolling",
    "Photographs generated with Higgsfield (Nano Banana Pro), served as WebP, with AVIF for the hero",
    "Inline SVG for the mark and a stylised map of Doha Bay",
    "About 920 KB on desktop and 465 KB on a phone, measured on our machine on 27 Oct 2026",
  ],
  countryPage: "/website-development-company-qatar",
  faqs: [
    {
      question: "How should a fit-out company in Doha show its finished work?",
      answer:
        "Give each project its type, floor area, scope and the finishes used, and where you can, a before and after view taken from the same spot, so the change from bare shell to handover is plain. Group the work by offices, hospitality, retail and villas so each buyer finds their own kind of room quickly. A few close photographs of joinery, stone and metalwork say more about the finish than another wide shot.",
      informational: true,
    },
    {
      question: "What should a fit-out enquiry form ask?",
      answer:
        "Whatever makes the first call useful: project type, floor area, location, the target handover month and what the client already has, whether that is a bare shell, a set of drawings or only a date. Put one clear action, such as booking a site visit, in the header and again at the end of the page. Say who will reply, so the client knows a project lead and not a sales inbox is on the other end.",
      informational: true,
    },
    {
      question: "How much of the fit-out process should a contractor's website explain?",
      answer:
        "Enough for a client to plan around it. Name each stage from survey and brief to snagging and handover, say what the client approves or supplies at each one, such as samples or landlord submissions, and explain the checks that protect the finish, like hold points before a ceiling is closed. Laid out this way, the process answers most first-call questions before the call.",
      informational: true,
    },
  ],
  added: "2026-10-27",
};

export default entry;
