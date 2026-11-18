/**
 * Home client row — the case page each client's mark links to and what we
 * made for them (used in the link's accessible name). `label`, when set,
 * replaces the "<kind> case study" part of that name. Names must match
 * `clients` in src/content/company.ts.
 *
 * Xale as the platform (12 Oct 2026, docs/research/xale-platform-2026-10-12/
 * links.md "Home"): a Xale CRM customer's mark, with its "on Xale CRM"
 * caption, links that customer's own page on xale.in (a new tab), where
 * xale.in has one; each address is in xale-urls.txt. Three marks do, not
 * all four that have a page: the row prints twice in the HTML (the copy that
 * keeps it moving), the lint counts every link, and a page's body may carry
 * eight to xale.in (xale-lint.mjs XALE_MAX_BODY: these six, the Xale tile
 * and the CRM tile's credit). Grow Learn (xale.in/customers/growlearn) and
 * Campusways (no page of its own) keep the Xale case study. If the lint
 * comes to count a hidden copy once, Grow Learn takes its page too.
 */
export const CLIENT_LOOK: Record<string, { href: string; kind: string; label?: string }> = {
  Kursii: { href: "/work/kursii-seating-brand-identity", kind: "Brand identity" },
  // Its three reels lead /video-edits (founder, 18 Nov 2026)
  iGads: { href: "/video-edits", kind: "Video edits", label: "reels we edited" },
  Proteinuts: { href: "/work/proteinuts-packaging", kind: "Packaging" },
  // The case study tells the video and ads work (location shoots at the projects it sells); /work/big-deals-social links to it
  "Big Deals": { href: "/case-studies/big-deals-realtors", kind: "Video & ads", label: "location video and ads case study" },
  // The case study tells the whole engagement (first website, ads, Instagram, villa sales); /work/hiline-website links to it
  Hiline: { href: "/case-studies/hiline-developers", kind: "Website, ads & social", label: "website, ads and Instagram case study" },
  // The case study tells the whole engagement (reels, Meta ads, CRM, website); both /work pages link to it
  "Skymark Education": { href: "/case-studies/skymark-education", kind: "Video, ads & CRM", label: "video, Meta ads and CRM case study" },
  // The case study carries the checked follower counts; /work/willmount-social links to it as the full story
  Willmount: { href: "/case-studies/willmount", kind: "Social media" },
  // The whole engagement (founder, 30 Sep 2026): videos, marketing and ads, social media, Google Workspace and print
  Evergreen: { href: "/work/evergreen-video-ads-print", kind: "Video, ads & print", label: "videos, ads and print case study" },
  "Moto Craze": { href: "/work/moto-craze-brand-identity", kind: "Brand identity" },
  "Tea Today": { href: "/work/tea-today-brand-identity", kind: "Brand identity" },
  // Our client, and on Xale CRM too: the strip captions it with what we made
  // The case study tells the whole 360 engagement (marketing, brand, website, leads, sales, videos, SEO)
  "Clarix Education": { href: "/case-studies/clarix", kind: "Marketing, web & SEO", label: "marketing, website and SEO case study" },
  "Blaze Electromechanical": { href: "/work/blaze-electromechanical-social", kind: "Social media" },
  "Defzen Projects": { href: "/work/defzen-projects-social", kind: "Social media" },
  "Kuruva Island Resort": { href: "/work/kuruva-island-resort-social", kind: "Social media" },
  "Shine On Cleaning": { href: "/work/shine-on-cleaning-social", kind: "Social media" },
  "Tailor on Wheels": { href: "/work/tailor-on-wheels-social", kind: "Social media" },
  // Xale CRM customers: they run on the product, so the mark links to xale.in's own page about them, or, without
  // one here, to the product's case study. The label says only that: Xale's case study is anonymised, not about them.
  "JAIN (Deemed-to-be University)": { href: "https://www.xale.in/customers/jain-university", kind: "Xale CRM", label: "uses Xale CRM" },
  "Sterling Study Abroad": { href: "https://www.xale.in/customers/sterling-abroad", kind: "Xale CRM", label: "uses Xale CRM" },
  Campusways: { href: "/case-studies/xale", kind: "Xale CRM", label: "uses Xale CRM" },
  "Adi Group of Institutions": { href: "https://www.xale.in/customers/adi-institute", kind: "Xale CRM", label: "uses Xale CRM" },
  "Grow Learn": { href: "/case-studies/xale", kind: "Xale CRM", label: "uses Xale CRM" },
};
