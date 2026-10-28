import type { ConceptEntry } from "../concept-builds";

const entry: ConceptEntry = {
  slug: "law-firm-website-doha",
  brand: "Bunood Legal",
  brandAr: "بنود للمحاماة",
  tagline: "Clear terms, clause by clause.",
  industry: "Legal",
  kind: "law firm website",
  city: "Doha",
  country: "Qatar",
  market: "qatar",
  title: "Law Firm Website Design for Doha: Concept Build",
  description:
    "A concept build by Marketlube: a law firm website for a fictional Doha practice, with a three-question matter triage, a forum guide and an Arabic version.",
  kicker: "Law firm website design for Doha, a concept build",
  summary:
    "Bunood Legal is a made-up commercial and private-client firm set in West Bay, Doha, built in English and in Arabic to show what a law firm website for Qatar can do. It speaks to companies and employers, families and individuals, and investors arriving from abroad, most of whom want to know where their matter will be heard and what to prepare before they get in touch. Its lawyers are invented and the page offers no legal advice, but the matter triage, the forum guide, the first-meeting checklist and the switch between languages all respond in the browser.",
  decisions: [
    {
      title: "Set like a statute book",
      body: "A law firm sells precision, so the page is laid out the way a well-set statute book is. Practice areas are numbered articles with large EB Garamond numerals in the margin, side notes sit in a right-hand column, and the forum explainer carries footnotes that link to dated official sources. The colours are graphite green, paper and sandstone in flat blocks, with no gradients or effects.",
    },
    {
      title: "Three answers, one starting point",
      body: "Most people who contact a lawyer in Doha first want to know who would handle the matter and what to bring. A three-question triage asks who you are, what the matter is about and how soon there is a date, then shows the lead lawyer, a document list, a likely first step and an example slot counted in Sunday to Thursday working days. One button carries the matter type into the enquiry form.",
    },
    {
      title: "Which forum hears it",
      body: "Qatar has national courts that work in Arabic, the QFC court where proceedings are usually in English, and arbitration by agreement, and a client's first question is often which one applies. A neutral guide asks whether the company is mainland, QFC or free zone, what the contract says about disputes and whether it is an employment matter, then gives a short general note. It is labelled as information to help you prepare, not a decision on your case.",
    },
    {
      title: "Arabic in its own right",
      body: "The Arabic page is its own piece of writing, not a word-for-word copy of the English. It mirrors the whole layout right to left, sets the type in Noto Naskh Arabic, numbers articles and dates in Arabic-Indic digits, and a link under the triage result opens the same answers in Arabic. Where a real firm would list licences and qualifications, both pages show plainly marked empty slots instead.",
    },
  ],
  sections: [
    "Hero",
    "Contents and a preliminary note",
    "Practice articles",
    "Matter triage",
    "Where your matter is heard",
    "What to bring to a first meeting",
    "How fees are set",
    "People",
    "From first message to engagement letter",
    "Office and parking",
    "Call to action and enquiry form",
    "Footer with dated sources",
  ],
  features: [
    "Matter triage: three questions give the lead lawyer, what to prepare, a likely first step and an example slot counted in working days, with a button that fills the matter type in the enquiry form",
    "Forum guide that gives a short general note on national courts, the QFC court or arbitration from three answers about the company, the contract and the matter",
    "First-meeting checklist in five tabs you can move through with the arrow keys, with a button that prints only the list",
    "Practice articles that fold into Read article buttons on phones, and contents links that open the article they point to",
    "Enquiry form with a conflict check field, a live character count, preferred language and meeting choices, and an acknowledgement that an enquiry does not create a lawyer and client relationship",
    "Arabic version that mirrors the layout right to left, shows dates and counts in Arabic-Indic digits, and opens with your triage answers from a link under the result",
    "Numbered footnotes in the courts and arbitration summary that jump to four official sources, each dated as read on 28 October 2026, with a link back to the sentence it supports",
  ],
  languages: ["English", "Arabic (right to left)"],
  palette: [
    { hex: "#2E3B34", name: "Graphite green" },
    { hex: "#F4F1EA", name: "Paper" },
    { hex: "#CDBFA6", name: "Sandstone" },
    { hex: "#17191C", name: "Ink" },
    { hex: "#2D5D7B", name: "Link blue" },
  ],
  fonts: ["EB Garamond", "Public Sans", "Noto Naskh Arabic"],
  stack: [
    "Hand-built HTML, CSS and JavaScript, no framework",
    "GSAP 3.15.0 with ScrollTrigger and SplitText",
    "Lenis 1.3.26 smooth scrolling",
    "Photographs generated with Higgsfield (Nano Banana Pro), served as WebP, with AVIF for the hero",
    "Inline SVG for the mark and a stylised map of West Bay and Doha Bay, and a print stylesheet for the first-meeting checklist",
    "Homepage weight about 650 KB on desktop and about 430 KB on a phone, measured on our machine on 28 Oct 2026",
  ],
  extraPages: [{ label: "Arabic version", href: "/demos/law-firm-website-doha/ar.html" }],
  countryPage: "/website-development-company-qatar",
  faqs: [
    {
      question: "What should a law firm website in Doha include?",
      answer:
        "Clear practice areas with what each one usually involves, the people a client will work with and the languages they speak, and how fees are set, even when no figures are shown. Add a plain note that the site is general information and not legal advice, and say how an enquiry turns into an engagement letter. Office hours for the Sunday to Thursday week, the address and parking details help clients who visit in person.",
      informational: true,
    },
    {
      question: "Should a law firm in Qatar have its website in Arabic as well as English?",
      answer:
        "For most firms in Doha, yes. The national courts work in Arabic and many clients would rather read about their matter in Arabic, while QFC work and many international clients run in English. Legal terms rarely carry over word for word, so the Arabic page should be drafted for Arabic readers, laid out right to left and checked by a lawyer, so that both versions make the same promises.",
      informational: true,
    },
    {
      question: "How should a law firm's enquiry form handle confidentiality?",
      answer:
        "Ask only for what the conflict check needs at first: the client's name, the names of the other parties and a one-line summary. Say plainly that an enquiry does not create a lawyer and client relationship and ask the client to confirm it. Tell people not to send confidential documents until the firm confirms it can act, and say who will reply and when.",
      informational: true,
    },
  ],
  added: "2026-10-27",
};

export default entry;
