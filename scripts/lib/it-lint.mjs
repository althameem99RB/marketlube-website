/**
 * The SEO lint's IT checks (push 25, IT plan §17.11; scripts/seo-lint.mjs
 * runs them on the build, and scripts/it-services.test.mjs proves each one
 * fails when it should). Pure functions over HTML, markdown and plain
 * strings: no file reads, no build.
 *
 * - partner wording: never "Odoo partner", "Zoho partner", "certified Odoo
 *   or Zoho" or "implementation partner" in our titles, H1s, H2s or meta
 *   descriptions, and never "we are an Odoo" or "we are a Zoho" anywhere
 *   (we aren't partners of either; an FAQ question that asks it is not a
 *   heading, so "Are you an Odoo or Zoho partner?" stays fine).
 * - own-brand wording: never "Our own product" within 80 characters of
 *   "Xale" (Xale is built by the team behind Marketlube, made by Xale
 *   Private Limited), never "Marketlube product".
 * - price consistency: every "from ₹…" or "starts from AED …" figure on the
 *   IT pages and in the IT posts equals a price in src/content/prices.ts (or
 *   one of its add-ons, or a service's own pack); a "from X to Y" range is a
 *   market range, never a price of ours; the market figures a page quotes
 *   from others are listed per page in the lint's config. The list holds
 *   no price charged for each user (the subscription's figure of 12 Oct 2026
 *   was withdrawn on 13 Oct 2026), so "from ₹1,000 a user a month" fails
 *   here like any figure that is not ours, and the phrase gate
 *   (scripts/lib/xale-lint.mjs) fails it beside Xale or a subscription.
 * - sample-screen labels: every <figure data-sample="true"> holds an <img>
 *   whose alt starts "Sample screen:" and a <figcaption> with "Sample
 *   screen"; a sample image never shows outside such a figure, nor on a
 *   case study or a /work page, nor as a share card.
 * - overlap: 8-word sequences of visible main text (template modules left
 *   out) shared by two sibling IT pages, above 20% of the smaller page's,
 *   fail (buyer-lint.mjs's overlap, over the IT siblings).
 * - unique facts: each IT page carries at least 5 numbers, dates or names
 *   that no sibling carries.
 *
 * Open proposals (11 Oct 2026, the dental build manifest §6.B item 8; plan
 * §6.7, site.md §3.6): an open proposal (OPEN_PROPOSAL_PATHS) prints list
 * prices, so it is a price page; only a client's quote (SafarDesk) stays
 * exempt. The figures read in seven currencies (₹, Rs, INR, AED, QAR, SAR,
 * KWD, OMR, BHD, and a merged "AED, QAR or SAR 5,000"), each held to its
 * own currency's set (QAR and SAR the Gulf figure; KWD, OMR and BHD the
 * rows' dinar figures); a row only a proposal prints is allowed only on its
 * page and on the posts that sell it (PROPOSAL_ROW_POSTS).
 *
 * SEO release 1 (12 Oct 2026; docs/research/product-seo-pages-2026-10-11/
 * plan.md 8.2): two checks that land as WARNINGS and never fail a build
 * (the lint prints them; scripts/proposals.test.mjs proves each one bites).
 * - proposal-reach (L10): every indexable proposal, and the hub, is linked
 *   from the main content of at least 3 indexable pages outside /proposals.
 *   The footer links all five from every page, so a footer link is not
 *   counted: it would make the check say nothing.
 * - screen-heading (L16): no <h1> or <h2> inside a proposal's sample
 *   screens or its header's picture. A sample screen is a picture inside the
 *   page; its title is not a page heading.
 */
import { decode, dropElements, mainOf, overlap, OVERLAP_MAX } from "./buyer-lint.mjs";

/* ———————————————— the pages ———————————————— */

/** The sibling IT pages (IT plan §17.11, items 6 and 7): the nine IT service pages, /pricing and the Calicut page */
export const IT_SERVICE_SLUGS = [
  "web-development",
  "ecommerce-development",
  "ui-ux-design",
  "crm-development",
  "custom-software-development",
  "erp-development",
  "ai-automation",
  "app-development",
  "it-support",
];
// the Gulf country web pages (27 Oct 2026) join as siblings: the overlap and unique-facts checks keep them from becoming twins
export const GCC_WEB_PAGES = ["dubai", "saudi-arabia", "qatar", "kuwait", "bahrain", "oman"].map((k) => `/website-development-company-${k}`);
// the industry website pages (28 Oct 2026) join them too: fourteen sister pages written at once are the likeliest twins
export const INDUSTRY_WEB_PAGES = [
  "car-rental",
  "college",
  "school",
  "coaching-centre",
  "construction",
  "real-estate",
  "restaurant",
  "hotel",
  "clinic",
  "jewellery",
  "law-firm",
  "gym",
  "travel-agency",
  "ayurveda",
].map((k) => `/${k}-website-design`);
export const IT_PAGES = [...IT_SERVICE_SLUGS.map((s) => `/services/${s}`), "/pricing", "/web-design-company-calicut", ...GCC_WEB_PAGES, ...INDUSTRY_WEB_PAGES];

/**
 * The dental posts that print Odanta's prices (dental plan §6.7, §7): DN1 to DN4 and DN6 to DN8, each with local
 * prices. A post with no file yet is skipped with a note, as the IT posts were
 */
export const DENTAL_PRICE_POSTS = [
  "dental-clinic-software-kerala",
  "dental-software-dubai-uae",
  "dental-clinic-software-qatar",
  "dental-clinic-software-kuwait",
  "dental-software-rules-india-gcc",
  "custom-vs-monthly-dental-software",
  "dental-software-cost-india",
];

/**
 * The pet care posts that print Tailora's prices (docs/research/pets-2026-10-11/plan.md §7): held (dated 2099-01-01)
 * until the lead releases them; a post with no page yet is skipped as the dental ones were
 */
export const PETS_PRICE_POSTS = ["pet-grooming-software-cost-india"];

/**
 * The construction posts that print Lintora's prices (docs/research/construction-2026-10-11/pricing.md §7): CN1 to CN4,
 * CN6 and CN7 (CN5 and CN8 print no price of ours); a post with no page yet is skipped as the dental ones were
 */
export const CONSTRUCTION_PRICE_POSTS = [
  "construction-erp-cost-india",
  "construction-software-kerala",
  "construction-software-uae",
  "construction-software-saudi-arabia",
  "construction-payroll-wps-gcc",
  "construction-erp-vs-site-app",
  "construction-crm-contractors",
  "construction-software-cost-gcc",
];

/** The posts whose "our price" lines the price check reads (IT plan §17.11, item 2): B11, N3, W9, A2, IT1 to IT3, G8 to G10 (growth plan, 27 Oct 2026), the wave 2 posts that print our prices (28 Oct 2026), and the dental posts */
export const PRICE_POSTS = [
  "custom-software-development-cost-india",
  "ai-automation-cost-india",
  "website-maintenance-cost-india",
  "website-development-cost-kerala",
  "app-development-cost-india",
  "erp-implementation",
  "odoo-pricing-india",
  "nextjs-vs-wordpress-kerala-business",
  "ai-website-builder-vs-agency",
  "website-development-quotation",
  "website-design-cost-dubai",
  "saudi-ecommerce-law",
  "uae-ecommerce-law",
  "payment-gateway-uae-saudi-kuwait",
  "ae-domain-registration",
  "salla-vs-shopify",
  "how-to-choose-web-design-company-dubai",
  "car-rental-website-features",
  "school-website-requirements-uae",
  "ugc-public-self-disclosure-guidelines",
  "coaching-centre-guidelines-2024",
  "website-for-construction-companies",
  ...DENTAL_PRICE_POSTS,
  ...PETS_PRICE_POSTS,
  ...CONSTRUCTION_PRICE_POSTS,
];

/**
 * The open proposals (11 Oct 2026): a ready product on the Xale platform, offered to any buyer and priced "from" by
 * src/content/prices.ts, so each is a price page. scripts/proposals.test.mjs keeps this list equal to the registry's open slugs
 */
export const OPEN_PROPOSAL_PATHS = [
  "/proposals/construction-erp-software",
  "/proposals/pet-care-management-software",
  "/proposals/dental-clinic-management-software",
];

/** Where a row only an open proposal prints (prices.ts listedOn "proposal") may be quoted: its page, and these posts */
export const PROPOSAL_ROW_POSTS = {
  "/proposals/dental-clinic-management-software": DENTAL_PRICE_POSTS.map((s) => `/blog/${s}`),
  "/proposals/pet-care-management-software": PETS_PRICE_POSTS.map((s) => `/blog/${s}`),
  "/proposals/construction-erp-software": CONSTRUCTION_PRICE_POSTS.map((s) => `/blog/${s}`),
};

/**
 * A client's proposal (/proposals/<slug>, 10 Oct 2026): one client's quote for one scope, never a list price, so the
 * price check never reads it, whatever the list of price pages becomes. The exemption is for these pages only: an
 * open proposal (OPEN_PROPOSAL_PATHS) is a price page. (The hub, /proposals, prints each design's "from" price since
 * SEO release 1, built from prices.ts through marketsLine, never typed; it joins the price pages in release 2, as a
 * warning first: plan 8.2, L13.)
 */
export const isClientQuotePath = (p) => /^\/proposals(?:\/|$)/.test(p) && !OPEN_PROPOSAL_PATHS.includes(p);

/** /proposals and everything under it */
export const isProposalPath = (p) => /^\/proposals(?:\/|$)/.test(p);

/** The pages whose "from" figures the price check reads: every service page, /pricing, the Calicut page and every open proposal (never a client's quote) */
export const pricePagePath = (p) =>
  !isClientQuotePath(p) &&
  (/^\/services\/[^/]+$/.test(p) || p === "/pricing" || p === "/web-design-company-calicut" || OPEN_PROPOSAL_PATHS.includes(p) || INDUSTRY_WEB_PAGES.includes(p));

/* ———————————————— text ———————————————— */

const BLOCK = /<\/?(?:p|div|li|ul|ol|h[1-6]|section|article|header|footer|figure|figcaption|blockquote|table|thead|tbody|tr|td|th|caption|dt|dd|dl|details|summary|br|nav|main|aside)\b[^>]*>/gi;
const isTemplate = (tag) => /\sdata-lint-template(?:=|\s|>|\/)/i.test(tag);

/** The page's own copy as blocks of text: <main> without the breadcrumb and template modules, split at block tags */
export function mainBlocks(html) {
  const main = dropElements(mainOf(html), isTemplate);
  return decode(main.replace(BLOCK, "\n").replace(/<[^>]+>/g, " "))
    .split(/\n+/)
    .map((b) => b.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

/**
 * A whole page's visible text, one block per line (<head>, scripts, styles and comments out): phrases are
 * read inside a block, so a label and the heading beside it never read as one ("…house of Marketlube" +
 * "Products our team built")
 */
export function pageText(html) {
  const body = /<body\b[^>]*>([\s\S]*)<\/body>/i.exec(html)?.[1] ?? html;
  return decode(
    body
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(BLOCK, "\n")
      .replace(/<[^>]+>/g, " "),
  )
    .split(/\n+/)
    .map((b) => b.replace(/[ \t\u00a0]+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
}

/** A post's markdown as blocks of text (front matter already off): no code, images or link targets */
export function markdownBlocks(md) {
  return md
    .replace(/```[\s\S]*?```/g, "\n")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\]\([^)]*\)/g, "]")
    .split(/\n\s*\n|\n(?=\s*(?:[-*]|\d+\.|#|\|))/)
    .map((b) => b.replace(/[`*_>#[\]]/g, " ").replace(/\|/g, " | ").replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

/* ———————————————— partner wording ———————————————— */

export const PARTNER_HEAD = /\b(?:odoo partners?|zoho partners?|certified (?:odoo|zoho)|implementation partners?)\b/i;
export const PARTNER_ANYWHERE = /\bwe(?:[ \t]+are|['’]re)[ \t]+an?[ \t]+(?:odoo|zoho)\b/i;

/** Headings and metas of a built page that name a partner status ({ where, text }[] in, the failures out) */
export function partnerHeadHits(items) {
  return items.filter((it) => it.text && PARTNER_HEAD.test(it.text)).map((it) => `${it.where}: "${it.text}"`);
}

/** "we are an Odoo …" anywhere in a text */
export function partnerTextHits(text) {
  return [...text.matchAll(new RegExp(PARTNER_ANYWHERE, "gi"))].map((m) => context(text, m.index, m[0].length));
}

/** A page's <title>, meta description and every <h1> and <h2>, as { where, text } */
export function headsOf(html, { title, description } = {}) {
  const out = [];
  if (title) out.push({ where: "title", text: title });
  if (description) out.push({ where: "meta description", text: description });
  for (const m of html.matchAll(/<(h[12])\b[^>]*>([\s\S]*?)<\/\1>/gi))
    out.push({ where: m[1].toUpperCase(), text: decode(m[2].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim() });
  return out;
}

/* ———————————————— own-brand wording ———————————————— */

export const OWN_PRODUCT = /Our own product/g;
export const MARKETLUBE_PRODUCT = /\bMarketlube(?:['’]s)?[ \t]+products?\b/gi;
export const OWN_WINDOW = 80;

function context(text, at, len, pad = 50) {
  return `…${text.slice(Math.max(0, at - pad), at + len + pad).replace(/\s+/g, " ").trim()}…`;
}

/**
 * "Our own product" within 80 characters of "Xale" (across blocks: a card's label and the name under it),
 * and "Marketlube product" anywhere inside one block (`text`: blocks one per line, pageText)
 */
export function ownBrandHits(text) {
  const hits = [];
  const xale = [...text.matchAll(/Xale/g)].map((m) => [m.index, m.index + m[0].length]);
  for (const m of text.matchAll(OWN_PRODUCT)) {
    const [a, b] = [m.index, m.index + m[0].length];
    if (xale.some(([s, e]) => Math.max(0, a - e, s - b) <= OWN_WINDOW)) hits.push(`"Our own product" beside Xale: ${context(text, a, m[0].length)}`);
  }
  for (const m of text.matchAll(MARKETLUBE_PRODUCT)) hits.push(`"${m[0]}": ${context(text, m.index, m[0].length)}`);
  return hits;
}

/* ———————————————— price consistency ———————————————— */

const FIGURE = String.raw`(₹|Rs\.?\s?|(?:INR|AED|QAR|SAR|KWD|OMR|BHD)\s?)(\d[\d,]*(?:\.\d+)?)(\s?(?:lakh|lakhs|crore|crores|cr)\b)?`;
/** The currencies a merged figure lists before its last one ("AED, QAR or SAR 5,000", "OMR or BHD 500"): read as the last */
const CURRENCY_LIST = String.raw`(?:(?:AED|QAR|SAR|KWD|OMR|BHD)(?:\s*,\s*|\s+or\s+))*`;
/** "from ₹60,000", "starts from ₹2 lakh", "From AED 8,000", "from INR 1,00,000", "from KWD 400", "From AED, QAR or SAR 5,000" */
export const FROM_FIGURE = new RegExp(String.raw`\b(?:starts?\s+from|from)\s+` + CURRENCY_LIST + FIGURE, "gi");
/**
 * What follows a figure that makes it the start of a range: "… to ₹6 lakh", "… a workflow to ₹10 lakh", "–₹8,000".
 * Never "up to": "from ₹60,000 for up to 8 pages" and "from ₹8,000 a month for up to 10 users" are our own prices
 * with their scope, not a range, so they are checked (push 25 round 1: the lookbehind closed that hole)
 */
const RANGE_TAIL = /^\s*(?:[a-z][a-z ,]{0,30}?\s)?(?<!\bup\s)(?:to|–|-)\s*(?:₹|Rs\.?|INR|AED|QAR|SAR|KWD|OMR|BHD)?\s?\d/i;

/** Every currency a figure is read in (the allowed sets, one per currency) */
export const CURRENCIES = ["INR", "AED", "QAR", "SAR", "KWD", "OMR", "BHD"];

/** "₹1.2 lakh" → { cur: "INR", value: 120000 }; "AED 8,000" → { cur: "AED", value: 8000 }; "KWD 400" → { cur: "KWD", value: 400 } */
export function parseFigure(sign, digits, unit) {
  const n = Number(digits.replace(/,/g, ""));
  const u = (unit ?? "").trim().toLowerCase();
  const mult = u.startsWith("lakh") ? 1e5 : u.startsWith("cr") ? 1e7 : 1;
  const code = /^(INR|AED|QAR|SAR|KWD|OMR|BHD)/i.exec(sign.trim())?.[1]?.toUpperCase();
  return { cur: code ?? "INR", value: Math.round(n * mult) };
}

/** Whether a row only an open proposal prints may be quoted on `path`: its own page, or a post that sells it */
export function proposalRowAllowed(p, path) {
  if (p.listedOn !== "proposal") return true;
  if (!path || !p.page) return false;
  return path === p.page || (PROPOSAL_ROW_POSTS[p.page] ?? []).includes(path);
}

/**
 * Every value our prices allow, one set per currency: each price's INR, its Gulf figure in AED, QAR and SAR, its
 * KWD, OMR and BHD figures where it has them (`dinar`), each add-on on its own, and any service's own pack (the SaaS
 * explainer videos' `pricing`, in INR and AED). A row only an open proposal prints (`listedOn: "proposal"`) counts
 * only on `path` when that is its page or one of the posts that sell it (PROPOSAL_ROW_POSTS). `combos`: a base plus
 * k add-ons (15 pages = ₹60,000 + 7 × ₹5,000 = ₹95,000), allowed only where the words before the figure name a count
 * of the add-on's unit ("15 pages start from ₹95,000"), so a seller's ₹35,000 never passes as 10 users plus 45, and
 * "our pricing page" before a figure never passes it as a page count.
 */
export function allowedValues(prices, packs = [], { path } = {}) {
  const sets = Object.fromEntries(CURRENCIES.map((c) => [c, new Set()]));
  const combos = [];
  for (const p of prices) {
    if (!proposalRowAllowed(p, path)) continue;
    sets.INR.add(p.from.inr);
    sets.AED.add(p.from.aed);
    sets.QAR.add(p.from.qar ?? p.from.aed);
    sets.SAR.add(p.from.sar ?? p.from.aed);
    if (p.dinar) {
      sets.KWD.add(p.dinar.kwd);
      sets.OMR.add(p.dinar.omr);
      sets.BHD.add(p.dinar.bhd);
    }
    if (p.extra) {
      sets.INR.add(p.extra.inr);
      for (const g of ["AED", "QAR", "SAR"]) sets[g].add(p.extra.gulf);
      const c = { per: p.extra.per, INR: new Set(), AED: new Set(), QAR: new Set(), SAR: new Set(), KWD: new Set(), OMR: new Set(), BHD: new Set() };
      for (let k = 1; k <= 60; k++) {
        c.INR.add(p.from.inr + k * p.extra.inr);
        for (const g of ["AED", "QAR", "SAR"]) c[g].add(p.from.aed + k * p.extra.gulf);
      }
      combos.push(c);
    }
  }
  for (const pk of packs) {
    sets.INR.add(pk.inr);
    sets.AED.add(pk.aed);
  }
  return { ...sets, combos };
}

/**
 * The "from" figures in a set of text blocks that aren't our prices: each { phrase, cur, value }. A range
 * ("from X to Y") is skipped; `allow` lists a page's quoted market figures ("₹35,000", "AED 2,500").
 */
export function priceMismatches(blocks, allowed, allow = []) {
  const ok = new Set(allow.map((a) => a.replace(/\s+/g, " ").trim().toLowerCase()));
  const out = [];
  for (const text of blocks) {
    for (const m of text.matchAll(FROM_FIGURE)) {
      const tail = text.slice(m.index + m[0].length);
      if (RANGE_TAIL.test(tail)) continue;
      const fig = parseFigure(m[1], m[2], m[3]);
      if (allowed[fig.cur].has(fig.value)) continue;
      const before = text.slice(Math.max(0, m.index - 60), m.index).toLowerCase();
      // a base plus add-ons only where a count of the add-on's unit stands before the figure ("so 15 pages start from
      // ₹95,000", "for 12 users from …"), never the bare word: "our pricing page" before a price is no page count
      // (push 25 round 1: the bare word let "our pricing page: … from ₹3.5 lakh" through)
      if ((allowed.combos ?? []).some((c) => c[fig.cur].has(fig.value) && new RegExp(`\\b\\d+\\s+(?:extra\\s+|more\\s+)?${c.per}s?\\b`).test(before))) continue;
      const figText = `${m[1]}${m[2]}${m[3] ?? ""}`.replace(/\s+/g, " ").trim();
      if (ok.has(figText.toLowerCase()) || ok.has(`${fig.cur} ${fig.value}`.toLowerCase())) continue;
      out.push({ phrase: context(text, m.index, m[0].length, 40), cur: fig.cur, value: fig.value, figure: figText });
    }
  }
  return out;
}

/* ———————————————— sample-screen labels ———————————————— */

export const SAMPLE_ALT = /^Sample screen:/;
const SAMPLE_SRC = /(?:^|\/)samples\/[^"'\s]+\.(?:webp|png|jpe?g|avif)/i;

/** The page's <figure data-sample="true"> elements, each whole */
function sampleFigures(html) {
  const out = [];
  for (const m of html.matchAll(/<figure\b[^>]*\sdata-sample="true"[^>]*>/gi)) {
    const end = html.indexOf("</figure>", m.index);
    out.push(html.slice(m.index, end < 0 ? undefined : end + 9));
  }
  return out;
}

/**
 * What a page gets wrong about its sample screens (empty when right): a sample figure without an
 * "Sample screen:" alt or a caption saying "Sample screen"; a sample image outside such a figure; any sample
 * on a case study or /work page; a sample image as the share card.
 */
export function sampleGaps(path, html) {
  const gaps = [];
  const figures = sampleFigures(html);
  figures.forEach((fig, i) => {
    const alts = [...fig.matchAll(/<img\b[^>]*\salt="([^"]*)"/gi)].map((m) => decode(m[1]));
    if (!alts.some((a) => SAMPLE_ALT.test(a))) gaps.push(`sample figure ${i + 1}: no <img> whose alt starts "Sample screen:" (alts: ${alts.map((a) => `"${a}"`).join(", ") || "none"})`);
    const cap = /<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i.exec(fig);
    const capText = cap ? decode(cap[1].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim() : "";
    if (!/Sample screen/.test(capText)) gaps.push(`sample figure ${i + 1}: its <figcaption> doesn't say "Sample screen" (${cap ? `"${capText}"` : "no caption"})`);
  });
  if (figures.length && /^\/(?:case-studies|work)(?:\/|$)/.test(path)) gaps.push(`${figures.length} sample screen(s) on a case study or work page (never: IT plan §17.6)`);
  // a sample image anywhere outside a sample figure (its src, srcset or a share card)
  const outside = figures.reduce((h, fig) => h.replace(fig, " "), html);
  for (const m of outside.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    const src = `${/\ssrc="([^"]*)"/i.exec(tag)?.[1] ?? ""} ${/\ssrcset="([^"]*)"/i.exec(tag)?.[1] ?? ""}`;
    if (SAMPLE_SRC.test(decode(src))) gaps.push(`a sample image outside a data-sample figure: ${tag.slice(0, 160)}`);
  }
  for (const m of html.matchAll(/<meta\s[^>]*property="og:image"\s[^>]*content="([^"]*)"/gi))
    if (SAMPLE_SRC.test(decode(m[1]))) gaps.push(`a sample screen as the share card: ${decode(m[1])}`);
  return gaps;
}

/* ———————————————— overlap among the IT siblings ———————————————— */

/** Every pair of sibling texts ({ path, text }[]): { a, b, share, shared, of, sample }, worst first */
export function siblingOverlap(pages) {
  const rows = [];
  for (let i = 0; i < pages.length; i++)
    for (let j = i + 1; j < pages.length; j++) {
      const r = overlap(pages[i].text, pages[j].text);
      rows.push({ a: pages[i].path, b: pages[j].path, ...r });
    }
  return rows.sort((x, y) => y.share - x.share);
}
export { OVERLAP_MAX };

/* ———————————————— unique facts ———————————————— */

export const UNIQUE_MIN = 5;
const MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec";
const DATE = new RegExp(String.raw`\b\d{1,2}\s+(?:${MONTHS})\.?\s+\d{4}\b|\b(?:${MONTHS})\.?\s+\d{4}\b|\b\d{4}-\d{2}-\d{2}\b`, "g");
const MONEY = /(?:₹|Rs\.?\s?|INR\s?|AED\s?|QAR\s?|SAR\s?|KWD\s?|OMR\s?|BHD\s?|USD\s?|\$)\s?\d(?:[\d,]*\d)?(?:\.\d+)?(?:\s?(?:lakh|crore|million|billion))?/gi;
const NUMBER = /\b\d{1,3}(?:,\d{2,3})+(?:\.\d+)?\b|\b\d+(?:\.\d+)?\s?%|\b\d{2,}(?:\.\d+)?\b/g;
/** Capitalised words that start sentences or headings on any page: never a name by themselves */
const COMMON = new Set(
  "a an the and or but if when what which who how why where our we you your it its this that these those each every one two three four five six seven eight nine ten most more some any all no not yes do does can should will is are be by for from in on of to with at as so then also only first next last new".split(
    " ",
  ),
);

/**
 * The names in one sentence: runs of capitalised words, acronyms and camel-case brands. A lone word that
 * opens the sentence counts only when it is a known name (`known`: written with its capital mid-sentence
 * somewhere among the pages read), so "Tally, Odoo and Zoho …" keeps Tally and "Most firms …" drops Most.
 */
function namesIn(sentence, facts, known) {
  const words = sentence.split(/\s+/).filter(Boolean);
  let run = [];
  let start = 0;
  const flush = () => {
    let r = run;
    // a run that opens the sentence with a common word ("For ZAJEL", "What AI") loses that word
    if (start === 0 && r.length && COMMON.has(r[0].toLowerCase())) r = r.slice(1);
    if (r.length) {
      const opener = start === 0 && r === run;
      const special =
        r.length > 1 || /^[A-Z0-9]{2,}$/.test(r[0]) || /[a-z][A-Z]/.test(r[0]) || /\d/.test(r[0]) || Boolean(known?.has(r[0].toLowerCase()));
      if ((!opener || special) && !(r.length === 1 && COMMON.has(r[0].toLowerCase()))) facts.add(r.join(" ").toLowerCase());
    }
    run = [];
  };
  words.forEach((raw, i) => {
    const w = raw.replace(/^[("“‘'[]+|[)"”’'\].,!?:;]+$/g, "").replace(/['’]s$/, "");
    if (/^[A-Z][\w&.'’-]*$/.test(w) && w.length > 1) {
      if (!run.length) start = i;
      run.push(w);
    } else flush();
    if (/[.,;:!?)]$/.test(raw)) flush();
  });
  flush();
}

/**
 * One-word names written with a capital mid-sentence in these blocks (lower-cased): the names a sentence
 * may open with ("We still use Tally" makes "Tally holds the books" count). A word inside a longer name
 * ("Meta Lead Ads", "App Store") doesn't make that word a name on its own.
 */
export function knownNames(blocks) {
  const out = new Set();
  const cap = (raw) => {
    const w = (raw ?? "").replace(/^[("“‘'[]+|[)"”’'\].,!?:;]+$/g, "").replace(/['’]s$/, "");
    return /^[A-Z][\w&.'’-]*$/.test(w) && w.length > 1 ? w : undefined;
  };
  for (const block of blocks)
    for (const sentence of block.replace(DATE, " ").split(/(?<=[.!?:;])\s+/)) {
      const words = sentence.split(/\s+/);
      for (let i = 1; i < words.length; i++) {
        const w = cap(words[i]);
        if (!w || COMMON.has(w.toLowerCase())) continue;
        const joinedBefore = cap(words[i - 1]) && !/[.,;:!?)]$/.test(words[i - 1]);
        const joinedAfter = cap(words[i + 1]) && !/[.,;:!?)]$/.test(words[i]);
        if (!joinedBefore && !joinedAfter) out.add(w.toLowerCase());
      }
    }
  return out;
}

/** The numbers, dates and names in one page's copy (lower-cased), each counted once; `known` from knownNames */
export function factsOf(blocks, known = knownNames(blocks)) {
  const facts = new Set();
  for (const block of blocks) {
    for (const m of block.matchAll(DATE)) facts.add(m[0].toLowerCase().replace(/\s+/g, " "));
    let rest = block.replace(DATE, " ");
    for (const m of rest.matchAll(MONEY)) facts.add(m[0].toLowerCase().replace(/\s+/g, " ").replace(/^rs\.?\s?/, "₹"));
    rest = rest.replace(MONEY, " ");
    for (const m of rest.matchAll(NUMBER)) facts.add(m[0].toLowerCase().replace(/\s+/g, ""));
    rest = rest.replace(NUMBER, " ");
    for (const sentence of rest.split(/(?<=[.!?:;])\s+/)) namesIn(sentence, facts, known);
  }
  return facts;
}

/** Each page's facts no sibling carries ({ path, blocks }[] in; { path, unique: string[], total } out) */
export function uniqueFacts(pages) {
  const known = knownNames(pages.flatMap((p) => p.blocks));
  const sets = pages.map((p) => ({ path: p.path, facts: factsOf(p.blocks, known) }));
  return sets.map((s) => {
    const others = new Set(sets.filter((o) => o !== s).flatMap((o) => [...o.facts]));
    const unique = [...s.facts].filter((f) => !others.has(f));
    return { path: s.path, unique, total: s.facts.size };
  });
}

/* ———————————————— proposals: their JSON-LD and their family (11 Oct 2026, the dental build manifest §6.B item 8) ———————————————— */

/** Types never marked up on a proposal (plan §5.7; PRACTICES §5.4): no product, rating, review or pitch FAQ */
export const PROPOSAL_LD_NEVER = ["Product", "SoftwareApplication", "AggregateRating", "Review", "FAQPage"];

/** An ISO date-time with its time zone, as Google asks of a VideoObject's uploadDate ("2026-10-11T00:00:00+05:30") */
const DATED = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})$/;

/**
 * What a proposal page's JSON-LD gets wrong (empty when right), from its parsed blocks: a forbidden type anywhere;
 * a VideoObject without a dated uploadDate; and, on an open proposal (`open`), anything but one Service whose
 * Offers are exactly one per currency of `currencies` (its core price's markets), each a "from" price
 * (priceSpecification.minPrice, never `price`, on the Offer or its specification)
 */
export function proposalLdGaps(blocks, { open = false, currencies = [] } = {}) {
  const nodes = [];
  const walk = (n) => {
    if (Array.isArray(n)) return n.forEach(walk);
    if (!n || typeof n !== "object") return;
    if (n["@type"]) nodes.push(n);
    Object.values(n).forEach(walk);
  };
  walk(blocks);
  const types = (n) => [].concat(n["@type"] ?? []);
  const gaps = [];
  for (const n of nodes) for (const t of types(n)) if (PROPOSAL_LD_NEVER.includes(t)) gaps.push(`${t} markup (never on a proposal)`);
  for (const v of nodes.filter((n) => types(n).includes("VideoObject")))
    if (!DATED.test(v.uploadDate ?? "")) gaps.push(`a VideoObject without a dated uploadDate ("${v.uploadDate ?? ""}")`);
  if (open) {
    const services = nodes.filter((n) => types(n).includes("Service"));
    if (services.length !== 1) gaps.push(`${services.length} Service nodes (want 1)`);
    const offers = services.flatMap((s) => [].concat(s.offers ?? []));
    const got = offers.map((o) => o.priceCurrency).sort();
    const want = [...currencies].sort();
    if (got.join(",") !== want.join(",")) gaps.push(`Offers in ${got.join(", ") || "no currency"} (want one each in ${want.join(", ")})`);
    for (const o of offers) {
      if ("price" in o || (o.priceSpecification && "price" in o.priceSpecification)) gaps.push(`the ${o.priceCurrency} Offer states price (a "from" price is priceSpecification.minPrice)`);
      if (typeof o.priceSpecification?.minPrice !== "number") gaps.push(`the ${o.priceCurrency} Offer has no priceSpecification.minPrice`);
    }
  }
  return gaps;
}

/**
 * A family of texts (proposals, or the dental cluster: the page, SafarDesk and the dental posts), each
 * { path, text, blocks }: the pairs sharing more than OVERLAP_MAX of the smaller one's 8-word sequences, and the
 * members carrying fewer than UNIQUE_MIN numbers, dates or names no other member carries
 */
export function familyGaps(members, { overlapMax = OVERLAP_MAX, uniqueMin = UNIQUE_MIN } = {}) {
  const pairs = siblingOverlap(members.map((m) => ({ path: m.path, text: m.text })));
  const unique = members.length > 1 ? uniqueFacts(members.map((m) => ({ path: m.path, blocks: m.blocks }))) : [];
  return {
    pairs,
    overlaps: pairs.filter((r) => r.share > overlapMax),
    unique,
    thin: unique.filter((r) => r.unique.length < uniqueMin),
  };
}

/* ———————————————— SEO release 1: two warnings (plan 8.2; they never fail a build) ———————————————— */

/** proposal-reach (L10): the fewest indexable pages outside /proposals whose main content must link a proposal page or the hub */
export const REACH_MIN = 3;

/**
 * For each target (an indexable proposal page, or the hub): the indexable pages outside /proposals whose main
 * content links it. `sources`: { path, indexable, links } with `links` the page's main-content links as paths
 * (buyer-lint.mjs mainLinks: <main> without the breadcrumb, so never the header or the footer). `short` is true
 * below REACH_MIN.
 */
export function proposalReach(targets, sources, min = REACH_MIN) {
  return targets.map((path) => {
    const from = sources
      .filter((s) => s.indexable && !isProposalPath(s.path) && s.links.has(path))
      .map((s) => s.path)
      .sort();
    return { path, from, short: from.length < min };
  });
}

const headingText = (inner) => decode(inner.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

/**
 * screen-heading (L16): the <h1> and <h2> elements inside a proposal page's sample screens, as messages (empty when
 * there are none). Read in two places: the "Sample screens" section (from its opening tag, id "screens", to the next
 * of the page's sections, each marked by the class pp-section; its own heading, id "screens-title", is the section's
 * and is left out), and the header (class pp-cover), where an open proposal may show its first screen again as a
 * picture (there the page's own <h1> is the one heading allowed).
 */
export function screenHeadingHits(html) {
  const hits = [];
  const starts = [...html.matchAll(/<(?:section|div)\b[^>]*\sclass="[^"]*\bpp-section\b[^"]*"[^>]*>/gi)];
  const at = starts.findIndex((m) => /\sid="screens"/.test(m[0]));
  if (at >= 0) {
    const end = starts[at + 1]?.index ?? (html.indexOf("</main>", starts[at].index) < 0 ? html.length : html.indexOf("</main>", starts[at].index));
    const screens = html.slice(starts[at].index, end);
    for (const m of screens.matchAll(/<(h[12])\b([^>]*)>([\s\S]*?)<\/\1>/gi)) {
      if (m[1].toLowerCase() === "h2" && /\sid="screens-title"/.test(m[2])) continue;
      hits.push(`an <${m[1].toLowerCase()}> inside the sample screens: "${headingText(m[3]).slice(0, 80)}"`);
    }
  }
  const header = /<header\b[^>]*\sclass="[^"]*\bpp-cover\b[^"]*"[^>]*>[\s\S]*?<\/header>/i.exec(html)?.[0];
  if (header) {
    const h1s = [...header.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
    for (const m of h1s.slice(1)) hits.push(`a second <h1> in the header: "${headingText(m[1]).slice(0, 80)}"`);
    for (const m of header.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)) hits.push(`an <h2> in the header (a sample screen's title?): "${headingText(m[1]).slice(0, 80)}"`);
  }
  return hits;
}
