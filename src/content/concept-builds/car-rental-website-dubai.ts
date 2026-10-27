import type { ConceptEntry } from "../concept-builds";

const entry: ConceptEntry = {
  slug: "car-rental-website-dubai",
  brand: "Leyl",
  brandAr: "ليل",
  tagline: "Self-drive, delivered.",
  industry: "Car rental",
  kind: "car rental website",
  city: "Dubai",
  country: "UAE",
  market: "uae",
  title: "Car Rental Website Design for Dubai: Concept Build",
  description:
    "A concept build: the car rental website we designed for a fictional self-drive firm in Dubai, with an instant AED quote, a fleet by class and delivery zones.",
  kicker: "Car rental website design for Dubai, a concept build",
  summary:
    "Leyl is a fictional self-drive car rental firm in Dubai that delivers daily, weekly and monthly cars to the door from 7 am to midnight. We made up the firm, its fleet and its prices, then designed and built its whole homepage as working code. The quote card adds up a real total as you change the class, dates or area, and the fleet rail, price table, delivery zone map and monthly plan calculator are just as live.",
  decisions: [
    {
      title: "The total, in the hero",
      body: "Someone renting in Dubai usually has three or four firms open in other tabs and wants the full cost before writing to any of them. So the hero carries a working quote card: pick a class, areas, dates and handover, and it shows the total in AED with VAT, delivery, cover and the deposit held on the card. A rate ladder beside it marks whether the daily, weekly or monthly price applies to the chosen dates.",
    },
    {
      title: "Night ink and one amber",
      body: "The name means night, and the firm delivers until midnight, so the page is built from deep night-ink colour blocks, warm sand and paper, with a single signal-amber accent for prices and buttons. Headlines are set in condensed Archivo to read like road signs, and the photographs show Dubai at blue hour. The header and footer pair the Latin wordmark with ليل in Arabic script.",
    },
    {
      title: "Dubai's rules in plain words",
      body: "Renters here ask the same questions every time: does my licence work, when do I get my deposit back, what is the excess, and how are Salik tolls and fines charged. Each has its own section, with separate document lists for residents and visitors, a side-by-side cover table and a worked Salik example. The insurer, the policy wording and the trade licence are left as marked gaps for a real firm's details.",
    },
    {
      title: "Cars by class, one price switch",
      body: "Rental firms in the city rarely promise an exact car, so the fleet shows nine car types by class with \"or similar\" wording and no real makes or models. The fleet rail and the full price table share one Day, Week and Month switch, so the numbers on the page always match.",
    },
  ],
  sections: [
    "Hero and instant quote",
    "Fleet by class",
    "Prices in full",
    "Delivery zones",
    "What you need to rent",
    "Deposit and cover",
    "Salik and fines",
    "Monthly plans",
    "How a rental goes",
    "FAQ",
    "Call to action",
  ],
  features: [
    "Instant quote that adds up the car, delivery, full cover and the no-deposit option in dirhams, with the tax and the card deposit shown",
    "Rate ladder that marks whether the daily, weekly or monthly band applies to the chosen dates",
    "Fleet rail of nine cars with class filters, drag on desktop, arrow-key and button scrolling, and a Day, Week and Month switch shared with the price table",
    "Stylised delivery zone map drawn in SVG that highlights each zone as you hover, focus or pick it, with a text description for screen readers",
    "Monthly plan calculator with 3, 6 and 12 month terms that shows the monthly price and the saving",
    "Slim booking bar on phones that keeps the current quote one tap away once the quote card scrolls out of view",
    "Moving headings, photo wipes and prices that count up, none of which run when a device asks for reduced motion",
  ],
  languages: ["English"],
  palette: [
    { hex: "#0E1A2B", name: "Night ink" },
    { hex: "#E8A33D", name: "Signal amber" },
    { hex: "#E9DCC4", name: "Warm sand" },
    { hex: "#F6F1E7", name: "Paper" },
    { hex: "#08111D", name: "Deep night" },
  ],
  fonts: ["Archivo", "Instrument Sans", "IBM Plex Sans Arabic"],
  stack: [
    "Hand-built HTML, CSS and JavaScript, no framework",
    "GSAP 3.15.0 with ScrollTrigger, SplitText and Flip",
    "Lenis 1.3.26 smooth scrolling",
    "Photographs generated with Higgsfield (Nano Banana Pro), served as WebP, with AVIF for the hero",
    "Archivo, Instrument Sans and IBM Plex Sans Arabic from Google Fonts",
    "Homepage weight about 590 KB on desktop and about 520 KB on a phone, measured on our machine on 27 Oct 2026",
  ],
  countryPage: "/website-development-company-dubai",
  faqs: [
    {
      question: "What should a car rental website in Dubai include?",
      answer:
        "Renters look first for the price with VAT included, the deposit, the cover and excess, and whether the car can be delivered to them. They also expect clear answers on which licences are accepted for residents and visitors, how Salik tolls and fines are charged, and when the deposit is released. A fleet shown by class with seats, bags and daily, weekly and monthly prices helps them choose quickly.",
      informational: true,
    },
    {
      question: "Should a car rental website show an instant quote or ask for an enquiry?",
      answer:
        "An instant quote, wherever the prices allow it. A renter who can see a total has less reason to leave and ask elsewhere. The quote should add up the car, delivery, extra cover and VAT, and show the deposit separately. After that, the booking step needs little more than a name, a mobile number and where the car should go.",
      informational: true,
    },
    {
      question: "How should a Dubai car rental website explain Salik, fines and the deposit?",
      answer:
        "In plain numbers, before the booking. Say how each Salik toll gate passage is charged, whether an admin fee is added and how traffic fines are passed on, with one worked example. For the deposit, give the amount for each car class, how it is held on the card and how many days after return it is released.",
      informational: true,
    },
  ],
  added: "2026-10-27",
};

export default entry;
