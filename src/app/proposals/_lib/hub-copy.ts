/**
 * The /proposals hub's title, description and H1 (SEO release 1, 12 Oct 2026;
 * docs/research/product-seo-pages-2026-10-11/plan.md 4.1.2, measured in its
 * Appendix B), kept as plain strings beside the page so the tests can read
 * them (scripts/proposals.test.mjs pins each to the plan's exact text).
 *
 * The hub has no search phrase of its own: it is the browseable top of the
 * product pages and the long answer to "why this team". Never "best", "top"
 * or "#1" here; never "Marketlube products" (the own-brand lint).
 *
 * Xale as the platform (12 Oct 2026; docs/research/xale-platform-2026-10-12/
 * plan.md 2.1 and 4.8): the title and the description are held as SEO
 * release 1 set them that morning (they change once, then wait 28 days), so
 * the description still says "designs" and "built to order". The H1's
 * lighter line changed once more the same day, with the founder's decision
 * that the four are ready products on the Xale platform: "four ready
 * products on the Xale platform", never "ready designs". The claim is the
 * founder's report, and its label sits in the sentence right under the H1:
 * the page's first paragraph says "All four are made on the Xale platform
 * (reported by our team)." Since the review of that release the page's body
 * agrees with the H1: it says "products", and that we set each one up for
 * each company (it said "designs" and "build it to order"). Only the held
 * description keeps the older words, until its 28 days are over.
 */

/** 55 characters, so an absolute title (the " | Marketlube" suffix would pass 60) */
export const HUB_TITLE = "Software We Design and Build: Screens, Scope and Prices";

/** 160 characters. It names four trades, so the tests hold it to a registry of exactly these four designs */
export const HUB_DESCRIPTION =
  "Four software designs from Marketlube, built to order: construction ERP, dental clinic, pet care and school transport. See the screens, scope and price of each.";

/** The H1's big line; the lighter line under it is hubKicker, and the two read as one sentence */
export const HUB_H1 = "Software we design and build:";

/** "four ready products on the Xale platform, each with its screens, scope and price": the count as a word, read from the registry by the page */
export const hubKicker = (count: string) => `${count} ready products on the Xale platform, each with its screens, scope and price`;
