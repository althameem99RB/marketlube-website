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
 *   from others are listed per page in the lint's config.
 * - sample-screen labels: every <figure data-sample="true"> holds an <img>
 *   whose alt starts "Sample screen:" and a <figcaption> with "Sample
 *   screen"; a sample image never shows outside such a figure, nor on a
 *   case study or a /work page, nor as a share card.
 * - overlap: 8-word sequences of visible main text (template modules left
 *   out) shared by two sibling IT pages, above 20% of the smaller page's,
 *   fail (buyer-lint.mjs's overlap, over the IT siblings).
 * - unique facts: each IT page carries at least 5 numbers, dates or names
 *   that no sibling carries.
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
export const IT_PAGES = [...IT_SERVICE_SLUGS.map((s) => `/services/${s}`), "/pricing", "/web-design-company-calicut"];

/** The posts whose "our price" lines the price check reads (IT plan §17.11, item 2): B11, N3, W9, A2, IT1 to IT3 */
export const PRICE_POSTS = [
  "custom-software-development-cost-india",
  "ai-automation-cost-india",
  "website-maintenance-cost-india",
  "website-development-cost-kerala",
  "app-development-cost-india",
  "erp-implementation",
  "odoo-pricing-india",
];

/**
 * A proposal page (/proposals/<slug>, 10 Oct 2026): one client's quote for one scope, never a list price, so the
 * price check never reads it, whatever the list of price pages becomes. The exemption is for these pages only.
 */
export const isClientQuotePath = (p) => /^\/proposals(?:\/|$)/.test(p);

/** The pages whose "from" figures the price check reads: every service page, /pricing and the Calicut page (never a proposal) */
export const pricePagePath = (p) =>
  !isClientQuotePath(p) && (/^\/services\/[^/]+$/.test(p) || p === "/pricing" || p === "/web-design-company-calicut");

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

const FIGURE = String.raw`(₹|Rs\.?\s?|AED\s?)(\d[\d,]*(?:\.\d+)?)(\s?(?:lakh|lakhs|crore|crores|cr)\b)?`;
/** "from ₹60,000", "starts from ₹2 lakh", "From AED 8,000" */
export const FROM_FIGURE = new RegExp(String.raw`\b(?:starts?\s+from|from)\s+` + FIGURE, "gi");
/**
 * What follows a figure that makes it the start of a range: "… to ₹6 lakh", "… a workflow to ₹10 lakh", "–₹8,000".
 * Never "up to": "from ₹60,000 for up to 8 pages" and "from ₹8,000 a month for up to 10 users" are our own prices
 * with their scope, not a range, so they are checked (push 25 round 1: the lookbehind closed that hole)
 */
const RANGE_TAIL = /^\s*(?:[a-z][a-z ,]{0,30}?\s)?(?<!\bup\s)(?:to|–|-)\s*(?:₹|Rs\.?|AED)?\s?\d/i;

/** "₹1.2 lakh" → { cur: "INR", value: 120000 }; "AED 8,000" → { cur: "AED", value: 8000 } */
export function parseFigure(sign, digits, unit) {
  const n = Number(digits.replace(/,/g, ""));
  const u = (unit ?? "").trim().toLowerCase();
  const mult = u.startsWith("lakh") ? 1e5 : u.startsWith("cr") ? 1e7 : 1;
  return { cur: /aed/i.test(sign) ? "AED" : "INR", value: Math.round(n * mult) };
}

/**
 * Every value our prices allow: each price's INR and AED (QAR and SAR are the same figure), each add-on on
 * its own, and any service's own pack (the SaaS explainer videos' `pricing`). `combos`: a base plus k
 * add-ons (15 pages = ₹60,000 + 7 × ₹5,000 = ₹95,000), allowed only where the words before the figure name
 * a count of the add-on's unit ("15 pages start from ₹95,000"), so a seller's ₹35,000 never passes as 10 users
 * plus 45, and "our pricing page" before a figure never passes it as a page count.
 */
export function allowedValues(prices, packs = []) {
  const inr = new Set();
  const aed = new Set();
  const combos = [];
  for (const p of prices) {
    inr.add(p.from.inr);
    aed.add(p.from.aed);
    if (p.extra) {
      inr.add(p.extra.inr);
      aed.add(p.extra.gulf);
      const c = { per: p.extra.per, INR: new Set(), AED: new Set() };
      for (let k = 1; k <= 60; k++) {
        c.INR.add(p.from.inr + k * p.extra.inr);
        c.AED.add(p.from.aed + k * p.extra.gulf);
      }
      combos.push(c);
    }
  }
  for (const pk of packs) {
    inr.add(pk.inr);
    aed.add(pk.aed);
  }
  return { INR: inr, AED: aed, combos };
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
const MONEY = /(?:₹|Rs\.?\s?|AED\s?|QAR\s?|SAR\s?|USD\s?|\$)\s?\d(?:[\d,]*\d)?(?:\.\d+)?(?:\s?(?:lakh|crore|million|billion))?/gi;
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
