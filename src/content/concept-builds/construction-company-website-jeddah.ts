import type { ConceptEntry } from "../concept-builds";

const entry: ConceptEntry = {
  slug: "construction-company-website-jeddah",
  brand: "Matanah",
  brandAr: "متانة",
  tagline: "Built to hold.",
  industry: "Construction",
  kind: "construction company website",
  city: "Jeddah",
  country: "Saudi Arabia",
  market: "ksa",
  title: "Construction Company Website for Jeddah: Concept Build",
  description:
    "A concept build: a working website for a fictional Jeddah contractor, with a filterable project index, a tender pack picker and a full Arabic version.",
  kicker: "Construction company website design for Jeddah, a concept build",
  summary:
    "We designed and built a working homepage for Matanah, a fictional main contractor in Jeddah working across commercial, residential, infrastructure and industrial sites. Its readers are the people who commission and price buildings: developers, tender teams and engineers looking for site roles. Matanah is invented; the English and Arabic versions are built and running, interactions included.",
  decisions: [
    {
      title: "Laid out like drawings",
      body:
        "Contractors and their clients read drawing sets every day, so the hero has a title block with a sheet number, a grid reference for Jeddah and a revision letter. Headings are set in Archivo at its widest, heaviest setting, and every specification, project number and programme length sits in IBM Plex Mono, the way a spec sheet would print it.",
    },
    {
      title: "Concrete, teal and safety yellow",
      body:
        "Wide, flat fields of poured-concrete grey and Red Sea teal carry the page. Safety yellow is kept for the few things that matter most, the call to action band, the active filter and the focus rings, always with concrete-black text so it stays readable.",
    },
    {
      title: "Built for tender teams",
      body:
        "Procurement teams need documents before they invite a bid, so the prequalification picker lets them tick what their tender asks for and shows a live count, with audited accounts marked as sent under NDA. Credentials a real contractor would publish, such as classification numbers and safety statistics, sit in clearly labelled design slots instead of invented figures.",
    },
    {
      title: "Jeddah ground and climate",
      body:
        "Every project sits in a named district of the city, Al Shati, Obhur, South Jeddah and Al Khumrah, and a stylised map of the coastline shows where each one stands. The safety section plans for the Saudi summer, with midday work stopped and heavy pours moved to night shifts, and morning toolbox talks run in six languages, from Arabic and Urdu to Bengali and Malayalam.",
    },
  ],
  sections: [
    "Hero with title block",
    "Sectors",
    "Projects index",
    "Capabilities",
    "How we deliver",
    "Safety",
    "Vision 2030 context",
    "Careers and open roles",
    "Prequalification pack",
    "Site visit band",
    "Contact and map",
    "Footer",
  ],
  features: [
    "Sector chips that filter the project index, reordering the rows with a Flip animation and a live count of what is showing",
    "A sticky photograph on desktop that follows the project row you hover, focus or scroll to",
    "Project sheets that open in a dialog with size, floors, scope, programme length and site notes",
    "A swipe carousel for the project index on phones",
    "A prequalification picker that counts the documents you select as you tick them",
    "Open roles that open an application form with the role already chosen",
    "A delivery timeline, pinned on wide screens, that scrolls sideways from survey peg to handover",
  ],
  languages: ["English", "Arabic (right to left)"],
  palette: [
    { hex: "#1E2124", name: "Concrete black" },
    { hex: "#E4E1DB", name: "Poured concrete" },
    { hex: "#0E5459", name: "Red Sea teal" },
    { hex: "#0A3D41", name: "Deep teal" },
    { hex: "#F2C230", name: "Safety yellow" },
  ],
  fonts: ["Archivo", "IBM Plex Mono", "Noto Kufi Arabic"],
  stack: [
    "Hand-built HTML, CSS and JavaScript, no framework",
    "GSAP 3.15.0 with ScrollTrigger, SplitText and Flip",
    "Lenis 1.3.26 smooth scrolling",
    "Photographs generated with Higgsfield (Nano Banana Pro), served as WebP, with AVIF for the hero",
    "Native dialog elements for the project sheets and the job application",
    "Inline SVG map of the Jeddah coastline",
  ],
  extraPages: [{ label: "Arabic version", href: "/demos/construction-company-website-jeddah/ar.html" }],
  countryPage: "/website-development-company-saudi-arabia",
  faqs: [
    {
      question: "What do developers and consultants look for on a contractor's website in Jeddah?",
      answer:
        "The sectors you work in, a project list with sizes, scopes and handover years, and the work you carry out with your own crews rather than through subcontractors. They also look for your safety practice, a clear way to request prequalification documents and a contact route to the people who price work. Open site roles are worth listing too, because engineers and foremen check a contractor's website before they apply.",
      informational: true,
    },
    {
      question: "Does a contractor's website in Saudi Arabia need an Arabic version?",
      answer:
        "Yes. Many clients, consultants and public bodies in the Kingdom read Arabic first, so a full right-to-left Arabic page matters more than a translated summary. The Arabic should use the construction terms Saudi engineers actually use, and the layout, menus and timelines should mirror properly rather than simply swap the text.",
      informational: true,
    },
    {
      question: "Can a contractor's website take prequalification requests?",
      answer:
        "Yes, and it saves time on both sides. Tender teams usually need a set of documents, such as a company profile, project references, HSE and quality plans and an equipment list, so a short form that lets them pick what they need saves a round of emails. Sensitive items like audited accounts can be marked as sent under an NDA. General enquiries need only a simple form that asks what the request is about, a new project, a site visit, a tender or supply, so it reaches the right team.",
      informational: true,
    },
  ],
  added: "2026-10-27",
};

export default entry;
