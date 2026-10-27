import type { ConceptEntry } from "../concept-builds";

const entry: ConceptEntry = {
  slug: "car-rental-website-kuwait",
  brand: "Sanbouk",
  brandAr: "سنبوك",
  tagline: "Lease it monthly. We look after the rest.",
  industry: "Car rental",
  kind: "car rental website",
  city: "Kuwait City",
  country: "Kuwait",
  market: "kuwait",
  title: "Car Rental Website Design for Kuwait: Concept Build",
  description:
    "A concept build: the car rental website we designed for a fictional leasing firm in Kuwait City, with a live lease calculator in dinars and delivery areas.",
  kicker: "Car rental website design for Kuwait City, a concept build",
  summary:
    "Sanbouk is a fictional car leasing and rental company in Kuwait City, and its homepage is our model of a car rental website for Kuwait. Sanbouk itself is made up. Its price board, lease calculator in Kuwaiti dinars, delivery areas with fees, document checklists and quote forms for people and for company fleets are working code you can try.",
  decisions: [
    {
      title: "One price, shown in full",
      body: "People leasing a car in Kuwait want to know what they will pay each month and what that covers before they call anyone. So the price board shows a monthly figure for each class in dinars, with the daily rate, deposit and what is excluded written beside it. The list of what is included (servicing, insurance, registration, roadside help and a replacement car) sits right below.",
    },
    {
      title: "Build the lease, then ask",
      body: "Instead of a form that promises a quote later, the page lets visitors build the lease themselves: car, term from 1 to 36 months, kilometres a month and extras. The monthly price, the total over the term and the deposit update as they choose, and the quote form opens with that exact choice already written in.",
    },
    {
      title: "Delivery by governorate",
      body: "In Kuwait the car usually comes to the customer, so delivery gets its own section. A plain table lists each area from Kuwait City and Sharq to Jahra, Ahmadi and the airport, with the fee and when the car arrives, next to a stylised map of Kuwait Bay drawn in SVG. The requirements tabs split what residents, companies and visitors need to bring, from Civil ID to an international driving permit.",
    },
    {
      title: "Gulf blue, not chrome",
      body: "Sanbouk takes its name from a working Kuwaiti dhow rather than a sports car, so the page uses white space, Gulf blue and deep navy blocks, with coral kept for prices and buttons and large rounded Urbanist figures that read at a glance.",
    },
  ],
  sections: [
    "Hero and key facts",
    "Monthly price board",
    "What's included",
    "Lease calculator",
    "Daily rental",
    "Delivery areas and map",
    "Company fleets",
    "Requirements",
    "How it works",
    "Service yard",
    "Family band",
    "FAQ",
  ],
  features: [
    "Lease calculator with four car classes, six terms, two kilometre allowances and three extras, giving the monthly price, total and deposit as you choose",
    "Price board links that load the chosen car into the calculator and scroll to it",
    "Quote form that opens with the calculator's choice written in, and a separate fleet quote form (neither sends anything)",
    "Requirements tabs for residents, companies and visitors, with arrow-key navigation",
    "Delivery table of areas, fees and arrival times beside a stylised SVG map of Kuwait Bay",
    "Price board that becomes a swipe row on phones, with prices that count up on scroll",
    "Headline that rises in line by line and gentle scroll reveals; with reduced motion on, the page arrives fully drawn",
  ],
  languages: ["English"],
  palette: [
    { hex: "#FFFFFF", name: "White" },
    { hex: "#0A4D8C", name: "Gulf blue" },
    { hex: "#072A4A", name: "Deep Gulf" },
    { hex: "#FF6F59", name: "Coral" },
    { hex: "#0E1B26", name: "Ink" },
  ],
  fonts: ["Urbanist", "Figtree", "Readex Pro"],
  stack: [
    "Hand-built HTML, CSS and JavaScript, no framework",
    "GSAP 3.15.0 with ScrollTrigger and SplitText",
    "Lenis 1.3.26 smooth scrolling",
    "Photographs generated with Higgsfield (Nano Banana Pro), served as WebP, with AVIF for the hero",
    "Urbanist, Figtree and Readex Pro from Google Fonts, with Readex Pro loaded only for the Arabic name",
    "About 790 KB on desktop and 460 KB on a phone, measured on our machine on 27 Oct 2026",
  ],
  countryPage: "/website-development-company-kuwait",
  faqs: [
    {
      question: "What should a car rental and leasing website in Kuwait include?",
      answer:
        "Start with the monthly and daily price of each car class in dinars, and say plainly what the price includes and what it leaves out. Then cover the delivery areas and fees, the documents people need to bring and how to get a quote. Companies look for a separate fleet section with terms and a direct way to reach the fleet desk.",
      informational: true,
    },
    {
      question: "Should a car leasing website in Kuwait show prices?",
      answer:
        "Yes, at least a monthly figure for each class. A lease runs for months or years, and a customer who can see the monthly price, the deposit and what servicing, insurance and replacement cars are covered arrives at the call already settled on a class. A calculator for term, kilometres and extras lets them test the trade-offs on their own.",
      informational: true,
    },
    {
      question: "How should a leasing website in Kuwait serve company fleets?",
      answer:
        "Give fleets their own section rather than folding them into the personal lease. Fleet buyers look for the smallest fleet on offer, the contract terms, how quickly a broken-down car is replaced and what usage and fines reporting the admin team receives. A separate quote form that asks for the company, the number and type of vehicles and the term lets the fleet desk reply with a real figure.",
      informational: true,
    },
  ],
  added: "2026-10-27",
};

export default entry;
