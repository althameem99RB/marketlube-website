/**
 * Home client row — the case page each client's mark links to and what we
 * made for them (used in the link's accessible name). `label`, when set,
 * replaces the "<kind> case study" part of that name. Names must match
 * `clients` in src/content/company.ts.
 */
export const CLIENT_LOOK: Record<string, { href: string; kind: string; label?: string }> = {
  Kursii: { href: "/work/kursii-seating-brand-identity", kind: "Brand identity" },
  Proteinuts: { href: "/work/proteinuts-packaging", kind: "Packaging" },
  "Big Deals": { href: "/work/big-deals-social", kind: "Social media" },
  Hiline: { href: "/work/hiline-website", kind: "Website" },
  "Skymark Education": { href: "/work/skymark-education-website", kind: "Website" },
  // The case study carries the checked follower counts; /work/willmount-social stays in the /work archive
  Willmount: { href: "/case-studies/willmount", kind: "Social media" },
  Evergreen: { href: "/work/evergreen-brand-print", kind: "Brand & print" },
  "Moto Craze": { href: "/work/moto-craze-brand-identity", kind: "Brand identity" },
  "Tea Today": { href: "/work/tea-today-brand-identity", kind: "Brand identity" },
  // Our client, and on Xale CRM too: the strip captions it with what we made
  "Clarix Education": { href: "/case-studies/clarix", kind: "Website & SEO", label: "website & SEO case study" },
  "Blaze Electromechanical": { href: "/work/blaze-electromechanical-social", kind: "Social media" },
  "Defzen Projects": { href: "/work/defzen-projects-social", kind: "Social media" },
  "Kuruva Island Resort": { href: "/work/kuruva-island-resort-social", kind: "Social media" },
  "Shine On Cleaning": { href: "/work/shine-on-cleaning-social", kind: "Social media" },
  "Tailor on Wheels": { href: "/work/tailor-on-wheels-social", kind: "Social media" },
  // Xale CRM customers: they run on the product, so the mark links to its case.
  // The label says only that: Xale's case study is anonymised, not about them.
  "JAIN (Deemed-to-be University)": { href: "/case-studies/xale", kind: "Xale CRM", label: "uses Xale CRM" },
  "Sterling Study Abroad": { href: "/case-studies/xale", kind: "Xale CRM", label: "uses Xale CRM" },
  Campusways: { href: "/case-studies/xale", kind: "Xale CRM", label: "uses Xale CRM" },
  "Adi Group of Institutions": { href: "/case-studies/xale", kind: "Xale CRM", label: "uses Xale CRM" },
  "Grow Learn": { href: "/case-studies/xale", kind: "Xale CRM", label: "uses Xale CRM" },
};
