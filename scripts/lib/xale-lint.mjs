/**
 * The Xale platform release's checks (12 Oct 2026; docs/research/xale-platform-2026-10-12/plan.md 9.3 and
 * links.md section 4). scripts/seo-lint.mjs runs them on the build and on the source; scripts/xale.test.mjs
 * proves each one bites. The functions take strings and lists, so they need no build and no network.
 *
 * Links (on every built page; a link is an <a href> to xale.in or one of its hosts):
 * - xale-url: every link is a page in xale.in's sitemap (scripts/data/xale-urls.txt, 184 URLs read 12 Oct 2026,
 *   plus the three files in XALE_FILES), written the way the sitemap writes it: https://www.xale.in/...
 *   (https://xale.in/... answers with a redirect to www, so it fails with the address to write instead). A query
 *   string fails; a #section is fine.
 * - xale-rel: no link carries nofollow, sponsored, ugc or noreferrer, and none a UTM tag. A Xale link is followed
 *   and keeps the referrer: rel="noopener" only (src/lib/xale-links.ts).
 * - xale-count: at most 8 links in a page's body (XALE_MAX_BODY; the site footer's pair is not counted). One named
 *   exception: /case-studies/xale, the story's home, may carry 20 (XALE_MAX_BODY_BY_PATH).
 * - xale-footer: a page with the site footer carries the platform credit there: exactly two links, to xale.in's
 *   home and /platform, each with rel="noopener", and no other Xale link in the footer.
 * A post with no built page yet (a scheduled one) gets the same checks on its markdown (markdownLinkGaps).
 *
 * Words (the phrase gate, on src/content, src/app, src/components and src/lib; rule xale-phrase): the lines the
 * release retires must not come back. PHRASES lists them. Only copy is read: in .ts and .tsx the string literals,
 * template text and JSX text (comments and code are skipped, so a comment may name a phrase to forbid it); in .md
 * everything but YAML comments in the front matter and HTML comments. Two ways a hit is allowed, both by name:
 * - PHRASE_ALLOW: one line of one file (the lines plan 4.6's "Not touched" row names, and the few uses that are
 *   not about a build at all). The entry's `near` words must cover the hit, so the allowance never spreads.
 * - ROUTE_CONTEXT ("three-route"): "from scratch" as the third route of a three-route comparison, where it names
 *   what other builders sell. A block (a paragraph, a string, or a whole markdown table) must say the from-scratch
 *   route is not ours ("other builders", "we don't build ...", "no platform fits"). In a post that names Xale,
 *   one such block lets the post name the route again in its other paragraphs; in a .ts or .tsx file each string
 *   stands alone. Or the block must name Xale and set the from-scratch build against it ("costs less than a
 *   from-scratch build").
 * Words said of Xale (XALE_PHRASES; the same rule, the same allow-list): lines retired only where they are said
 * of Xale. The old usage figures ("1,000+ users", "5 lakh+ leads": xale.in no longer publishes them), "the platform
 * our team made", "from the house of Marketlube", and "practise the SEO" or "practise the search work". Each is a
 * hit when "Xale" (the name however it is written: Xale's, xale.in, /case-studies/xale) sits in copy within
 * XALE_NEAR characters of it in the file, or in its sentence, or, for a row of a markdown table, anywhere in that
 * table. So the home page's section heading "From the house of Marketlube." and ReelsBuddy's eyebrow, with no
 * "Xale" beside them, pass; the same words in a string beside Xale's name do not.
 * The founder's decisions of 13 Oct 2026 (docs/CONTENT-AUTHORING.md 5a) changed the list:
 * - Gone: "per workspace, never per user", "no per-user licence" and "charges per workspace". They are xale.in's own
 *   words for Xale's plans now, and wanted.
 * - PHRASES gained the withdrawn price's own-price line ("our price for a system we set up on Xale") and the retired
 *   Skymark wording ("became Xale": "that build became Xale", "the first team on what became the Xale platform").
 * - XALE_PHRASES gained what nobody can prove about the platform, read beside "Xale" or "AWS": "zero downtime" (but
 *   as an aim: "the aim is zero downtime"), an uptime percentage ("100% uptime"), "never goes down", and three lines
 *   on who can see data that xale.in's platform page does not say ("nobody at Xale can", "not even Xale's team",
 *   "cannot open or decode"); and, from his section D the same night, the track record said as an absolute ("never
 *   been attacked", "no attacks"), a superlative with no mechanism ("unhackable", "100% secure", "bank-grade",
 *   "military-grade") and "loved switching". The approved lines pass: "the aim is zero downtime", and "To date, no
 *   customer has reported an outage, and there has been no known breach of any workspace's data".
 * - PRICE_PHRASES (the same rule): a price said of Xale or of a subscription. Our per-user price is withdrawn, so
 *   "₹1,000 a user a month", "1,000 a user" and "AED 50 a user" fail wherever the sentence, or the 120 characters
 *   around it, names Xale, a subscription or SaaS, and "a user a month" with any figure or none fails where its
 *   sentence is about Xale or a subscription. Xale's own plan prices are never printed ("Xale's plans start at
 *   ₹999"). Whose price it is decides (whosePrice): another seller's ("Zoho CRM Professional lists ₹1,400 a user a
 *   month", "₹725 a user a month on Odoo Standard", "Zoho ERP Standard licences (₹999)") passes, in the same sentence
 *   as Xale too.
 *
 * Run the source checks alone, with no build (the phrase gate and every xale.in address in src):
 *   node scripts/lib/xale-lint.mjs             (--allowed also prints each line an allowance let through)
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as BL from "./buyer-lint.mjs";

/* ———————————————— the address ———————————————— */

/** xale.in's one host: its sitemap and canonical tags use www, and https://xale.in/... redirects there (read 12 Oct 2026) */
export const XALE_HOST = "www.xale.in";
/** Files xale.in serves that a sitemap never lists (links.md section 2 names them as targets; each answered 200 on 12 Oct 2026) */
export const XALE_FILES = ["/llms.txt", "/llms-full.txt", "/rss.xml"];
/** Links to xale.in in a page's body, the footer pair left out (links.md principle 4) */
export const XALE_MAX_BODY = 8;
/** The named exceptions to XALE_MAX_BODY: the Xale case study is the story's home (the coordinator, 12 Oct 2026) */
export const XALE_MAX_BODY_BY_PATH = { "/case-studies/xale": 20 };
/** rel words a Xale link never carries: it is followed, and it keeps the referrer */
export const BANNED_REL = ["nofollow", "sponsored", "ugc", "noreferrer"];
/** The footer credit's two targets, in order (src/components/layout/Footer.tsx) */
export const FOOTER_PAIR = ["/", "/platform"];

const XALE_HREF = /^https?:\/\/(?:[a-z0-9-]+\.)*xale\.in(?:[/?#:]|$)/i;
/** True for an http(s) address on xale.in or one of its hosts (the same test as src/lib/xale-links.ts isXaleHref) */
export const isXaleHref = (href) => typeof href === "string" && XALE_HREF.test(href.trim());

/** A page's path in one form: no trailing slash, the home page as "/" */
const cleanPath = (p) => p.replace(/\/+$/, "") || "/";

/** The sitemap list (one URL a line, # lines are notes) as a set of paths */
export function parseUrlList(text) {
  const out = new Set();
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    out.add(cleanPath(new URL(line).pathname));
  }
  return out;
}

/** A Xale address in parts, or null when `href` is not on xale.in */
export function readXale(href) {
  if (!isXaleHref(href)) return null;
  let u;
  try {
    u = new URL(href.trim());
  } catch {
    return { href, bad: true };
  }
  return {
    href,
    https: u.protocol === "https:",
    host: u.hostname.toLowerCase(),
    path: cleanPath(u.pathname),
    query: u.search,
    utm: [...u.searchParams.keys()].filter((k) => /^utm_/i.test(k)),
  };
}

/** Why a Xale address is not one we may link, as a list of messages (empty: it is fine). `allowed`: parseUrlList's set */
export function urlGaps(href, allowed) {
  const x = readXale(href);
  if (!x) return [];
  if (x.bad) return [`"${href}" is not a readable address`];
  const want = `https://${XALE_HOST}${x.path === "/" ? "/" : x.path}`;
  const out = [];
  if (x.host !== XALE_HOST && x.host !== "xale.in") out.push(`"${href}": ${x.host} is not xale.in's site (only pages in its sitemap, on ${XALE_HOST})`);
  else if (!x.https || x.host !== XALE_HOST) out.push(`"${href}" goes through a redirect: xale.in answers on https://${XALE_HOST}, so write ${want}`);
  const others = x.query && x.utm.length === 0;
  if (others) out.push(`"${href}" carries a query string, so it is not a page in xale.in's sitemap`);
  if (!allowed.has(x.path) && !XALE_FILES.includes(x.path)) out.push(`"${href}": ${x.path} is not in xale.in's sitemap (scripts/data/xale-urls.txt)`);
  return out;
}

/** The UTM tags on a Xale address (empty: none) */
export const utmTags = (href) => readXale(href)?.utm ?? [];

/* ———————————————— links in a built page ———————————————— */

const attr = (tag, name) => {
  const m = new RegExp(`\\s${name}="([^"]*)"`, "i").exec(tag);
  return m ? BL.decode(m[1]) : undefined;
};
const textOf = (html) => BL.decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const clean = (html) =>
  html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, "");

/** Every link to xale.in in a piece of HTML: { href, rel (words), target, text } */
export function xaleAnchors(html) {
  const out = [];
  for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const tag = `<a${m[1]}>`;
    const href = attr(tag, "href");
    if (!isXaleHref(href)) continue;
    out.push({
      href: href.trim(),
      rel: (attr(tag, "rel") ?? "").toLowerCase().split(/\s+/).filter(Boolean),
      target: attr(tag, "target"),
      text: textOf(m[2]),
    });
  }
  return out;
}

const opens = (html, re) => {
  const m = re.exec(html);
  return m ? m.index : -1;
};
const SITE_FOOTER = /<footer\b[^>]*\sdata-site-footer(?:=|\s|>|\/)/i;
const CREDIT = /<[a-zA-Z][^>]*\sdata-xale-credit(?:=|\s|>|\/)/i;

/**
 * A page's Xale links by place: `body` (everything outside the site footer), `footer` (inside it) and `credit`
 * (inside the footer's [data-xale-credit] line; null when the footer has no such line). `hasFooter`: the page
 * renders the site footer at all.
 */
export function pageXaleLinks(html) {
  const page = clean(html);
  const at = opens(page, SITE_FOOTER);
  if (at < 0) return { hasFooter: false, body: xaleAnchors(page), footer: [], credit: null };
  const footerHtml = BL.elementAt(page, at);
  const creditAt = opens(footerHtml, CREDIT);
  return {
    hasFooter: true,
    body: xaleAnchors(page.slice(0, at) + page.slice(at + footerHtml.length)),
    footer: xaleAnchors(footerHtml),
    credit: creditAt < 0 ? null : xaleAnchors(BL.elementAt(footerHtml, creditAt)),
  };
}

/** What is wrong with one link's rel and tags, as messages (empty: nothing) */
export function relGaps(link) {
  const out = [];
  const bad = link.rel.filter((w) => BANNED_REL.includes(w));
  if (bad.length) out.push(`"${link.href}" ("${link.text}") carries rel="${link.rel.join(" ")}": a link to xale.in is followed and keeps the referrer, so its rel is "noopener" only (never ${bad.join(", ")})`);
  const utm = utmTags(link.href);
  if (utm.length) out.push(`"${link.href}" ("${link.text}") carries a UTM tag (${utm.join(", ")}): no Xale link is tagged`);
  return out;
}

/** The most Xale links a page's body may carry */
export const maxBodyLinks = (pagePath) => XALE_MAX_BODY_BY_PATH[pagePath] ?? XALE_MAX_BODY;

/** What is wrong with the footer credit, as messages (empty: nothing; a page without the site footer has none to check) */
export function footerGaps(links) {
  if (!links.hasFooter) return [];
  if (!links.credit) return ["the site footer has no platform credit line ([data-xale-credit], src/components/layout/Footer.tsx)"];
  const out = [];
  const paths = links.credit.map((l) => readXale(l.href)?.path);
  if (paths.join(" ") !== FOOTER_PAIR.join(" "))
    out.push(`the footer credit links ${links.credit.map((l) => l.href).join(" and ") || "nothing"}: it is exactly two links, to xale.in's home and /platform, in that order`);
  for (const l of links.credit) if (l.rel.join(" ") !== "noopener") out.push(`the footer credit's link to ${l.href} has rel="${l.rel.join(" ")}": it is "noopener" only`);
  if (links.footer.length !== links.credit.length) out.push(`the site footer links xale.in ${links.footer.length} times: only the credit's pair belongs there`);
  return out;
}

/**
 * Every Xale link check for one built page: { gaps: [{ rule, msg }], links } (links as pageXaleLinks gives them).
 * `allowed`: parseUrlList's set.
 */
export function pageGaps(pagePath, html, allowed) {
  const links = pageXaleLinks(html);
  const gaps = [];
  for (const l of [...links.body, ...links.footer]) {
    for (const msg of urlGaps(l.href, allowed)) gaps.push({ rule: "xale-url", msg });
    for (const msg of relGaps(l)) gaps.push({ rule: "xale-rel", msg });
  }
  const max = maxBodyLinks(pagePath);
  if (links.body.length > max)
    gaps.push({
      rule: "xale-count",
      msg: `${links.body.length} links to xale.in in the body (max ${max}, the footer pair not counted): ${links.body.map((l) => readXale(l.href)?.path ?? l.href).join(", ")}`,
    });
  for (const msg of footerGaps(links)) gaps.push({ rule: "xale-footer", msg });
  return { gaps, links };
}

/* ———————————————— links in the source ———————————————— */

const SOURCE_URL = /https?:\/\/(?:[a-z0-9-]+\.)*xale\.in(?![a-z0-9.-])[^\s"'`<>)\]\\}|]*/gi;
const lineAt = (text, index) => text.slice(0, index).split("\n").length;

/** Every xale.in address written in a piece of source (markdown, TypeScript): [{ href, line }] */
export function sourceXaleUrls(text) {
  // a full stop, comma, colon or semicolon that ends the sentence is not part of the address
  return [...text.matchAll(SOURCE_URL)].map((m) => ({ href: m[0].replace(/[.,;:!?]+$/, ""), line: lineAt(text, m.index) }));
}

/** The address checks (xale-url, and xale-rel's UTM half) on every Xale address in a piece of source: [{ rule, line, msg }] */
export function sourceUrlGaps(text, allowed) {
  const out = [];
  for (const { href, line } of sourceXaleUrls(text)) {
    for (const msg of urlGaps(href, allowed)) out.push({ rule: "xale-url", line, msg });
    const utm = utmTags(href);
    if (utm.length) out.push({ rule: "xale-rel", line, msg: `"${href}" carries a UTM tag (${utm.join(", ")}): no Xale link is tagged` });
  }
  return out;
}

/**
 * A post's markdown, for a post with no built page yet: its Xale addresses (sourceUrlGaps) and the body cap (its
 * markdown links to xale.in, at most XALE_MAX_BODY): [{ rule, line, msg }]
 */
export function markdownLinkGaps(md, allowed, max = XALE_MAX_BODY) {
  const out = sourceUrlGaps(md, allowed);
  const links = [...md.matchAll(/\]\(\s*<?(https?:\/\/[^)\s>]+)/g)].filter((m) => isXaleHref(m[1]));
  if (links.length > max) out.push({ rule: "xale-count", line: lineAt(md, links[max].index), msg: `${links.length} links to xale.in in the post (max ${max})` });
  return out;
}

/* ———————————————— the phrase gate ———————————————— */

/** Between two words of a phrase: spaces, a line break, or a hyphen of any kind ("from scratch", "from-scratch") */
const GAP = String.raw`[\s ‐‑-]+`;
const words = (...w) => new RegExp(String.raw`\b` + w.join(GAP) + String.raw`\b`, "gi");
/** A few words between two parts of a promise, inside one clause ("the source code and the data are yours") */
const SAME_SENTENCE = String.raw`[^.!?:;\n\u0001]{0,60}?`;

/**
 * The retired lines (narrative.md section 5, "Never"; plan 9.3; the founder's decisions of 13 Oct 2026). `id` is the
 * phrase as the brief names it; `re` also catches its close forms (a hyphen for a space, a plural, a few words in
 * between), so a small rewording does not slip by. The three lines on how Xale charges ("per workspace, never per
 * user", "no per-user licence", "charges per workspace") left the list on 13 Oct 2026: they are xale.in's own words
 * for its plans, and the subscription is now one of those plans.
 */
export const PHRASES = [
  { id: "from scratch", re: words("from", "scratch"), why: "we do not sell from-scratch builds; say it only as the third route, what other builders sell" },
  { id: "off-the-shelf", re: words("off", "the", "shelf"), why: 'never a sneer at packaged software; say "packaged" or name the product' },
  { id: "own the source code", re: new RegExp(String.raw`\bown(?:s|ed|ing)?\s+(?:all\s+)?the\s+source\s+code\b`, "gi"), why: "no source-code promise: the platform is Xale Private Limited's (rule 7)" },
  { id: "source code is yours", re: new RegExp(String.raw`\bsource\s+code\b${SAME_SENTENCE}\b(?:is|are)\s+yours\b`, "gi"), why: "no source-code promise (rule 7)" },
  { id: "source code is handed over", re: new RegExp(String.raw`\bsource\s+code\b${SAME_SENTENCE}\b(?:is|are|be|gets?)\s+handed\s+over\b`, "gi"), why: "no source-code promise (rule 7)" },
  { id: "custom CRM beats", re: new RegExp(String.raw`\bcustom\s+CRMs?\s+beats?\b`, "gi"), why: "no comparison puts Xale on the losing side (rule 1)" },
  { id: "evolved into Xale", re: new RegExp(String.raw`\bevolv(?:ed|es|ing)\s+into\s+(?:the\s+)?Xale\b`, "gi"), why: "the origin line is narrative 3.11's (rule 4)" },
  { id: "grew into Xale", re: new RegExp(String.raw`\bgr(?:ew|own|ows|owing)\s+into\s+(?:the\s+)?Xale\b`, "gi"), why: "the origin line is narrative 3.11's (rule 4)" },
  { id: "two years on Xale", re: new RegExp(String.raw`\b(?:two|2)\s+years\s+on\s+Xale\b`, "gi"), why: "never said (rule 4)" },
  {
    id: "our price for a system we set up on Xale",
    re: new RegExp(String.raw`\bour${GAP}(?:own${GAP})?price${GAP}for${GAP}(?:a|the|any)${GAP}(?:system|CRM|ERP|build|workspace)s?${GAP}(?:that${GAP})?we${GAP}set${GAP}up${GAP}on${GAP}Xale\b`, "gi"),
    why: "retired with the per-user price it explained (the founder, 13 Oct 2026): a subscription runs on one of Xale's own plans, and we print no figure for it",
  },
  {
    id: "became Xale",
    re: new RegExp(String.raw`\b(?:bec(?:ame|omes?|oming)|turn(?:ed|s|ing)${GAP}into|what${GAP}is${GAP}now)${GAP}(?:the${GAP})?Xale\b`, "gi"),
    why: 'the retired Skymark wording (the founder, 13 Oct 2026): our team built a CRM for Skymark, and what it taught us helped us build Xale; Skymark moved onto Xale in March 2026. Never "that build became Xale" or "the first team on what became the Xale platform" (CONTENT-AUTHORING 5a)',
  },
];

/**
 * The named lines the gate lets through. `file` is the path from the repository root, `phrase` a PHRASES or
 * XALE_PHRASES id, and `near` the words around the hit (spaces and hyphens read alike): the hit must sit inside
 * them. A new entry needs a reason a reviewer would accept: the line is not about how we build, or the plan names
 * it as staying. No line said of Xale (XALE_PHRASES) is on the list today: each one found was reworded.
 */
export const PHRASE_ALLOW = [
  {
    name: "how-to-scale-a-service-business: quoted from scratch",
    file: "src/content/blog/how-to-scale-a-service-business.md",
    phrase: "from scratch",
    near: "quoted from scratch",
    why: "about pricing each job anew, not a build (plan 4.6, Not touched)",
  },
  {
    name: "custom-erp-vs-odoo-zoho: tax compliance",
    file: "src/content/blog/custom-erp-vs-odoo-zoho.md",
    phrase: "from scratch",
    near: "rebuild tax compliance from scratch",
    why: "advice that stays true: keep tax rules in a product that tracks them (plan 4.6, Not touched)",
  },
  {
    name: "shopify-vs-woocommerce-india: a ready theme",
    file: "src/content/blog/shopify-vs-woocommerce-india.md",
    phrase: "off-the-shelf",
    near: "off-the-shelf Shopify theme",
    why: "a ready Shopify theme, not a CRM or an ERP (plan 4.6, Not touched)",
  },
  {
    name: "custom-vs-monthly-dental-software: its keyword",
    file: "src/content/blog/custom-vs-monthly-dental-software.md",
    phrase: "off-the-shelf",
    near: "custom vs off the shelf dental software",
    why: "the post's keyword, in its front matter and once in its intro (rule 5: the keywords stay)",
  },
  {
    name: "whatsapp-crm-guide: an off-the-shelf inbox",
    file: "src/content/blog/whatsapp-crm-guide.md",
    phrase: "off-the-shelf",
    near: "off-the-shelf inbox",
    why: 'plan 4.6\'s own words for this post ("when a CRM built on Xale beats an off-the-shelf inbox"): the name of its packaged route',
  },
  {
    name: "whatsapp-crm-guide: its question H2",
    file: "src/content/blog/whatsapp-crm-guide.md",
    phrase: "off-the-shelf",
    near: "Should you buy an off-the-shelf WhatsApp tool or build a custom CRM",
    why: "a question H2, and question H2s do not change in this release (plan 9.3, the SEO reviewer's check)",
  },
  {
    name: "ui-ux FAQ: a team retrained from scratch",
    file: "src/content/services.ts",
    phrase: "from scratch",
    near: "retrained from scratch",
    why: "about a team's training after a redesign, not a build",
  },
  {
    name: "Blaze: a social presence from scratch",
    file: "src/content/projects/real.ts",
    phrase: "from scratch",
    near: "social presence from scratch",
    why: "a client's social media, not a build",
  },
  {
    name: "FMCG FAQ: stock off the shelf",
    file: "src/content/industries/part-2.ts",
    phrase: "off-the-shelf",
    near: "move stock off the shelf",
    why: "a shop's shelf",
  },
];

/**
 * The three-route allowance: "from scratch" as the third route of a comparison (plan 4.6; narrative 3.12; rule 1:
 * from-scratch is what we argue against). A hit is let through when
 * - its block (its paragraph, its string, or its whole markdown table) says the from-scratch route is not ours
 *   (`notOurs`: "what other builders sell", "we don't build from scratch", "only when no platform fits"); or
 * - it is in a markdown post that names Xale and has such a block: the post has said whose route it is, so its
 *   other paragraphs may name the route again ("a from-scratch build takes months"). A post is one page; a .ts or
 *   .tsx file holds many pages' copy, so there each string stands alone; or
 * - its block names Xale (`xale`) and sets the from-scratch build against it (`against`, read just before the
 *   hit: "costs less than a from-scratch build", "a configured platform vs from-scratch code").
 * A page that offers a from-scratch build and never says it is someone else's route has none of these, so it fails.
 */
export const ROUTE_CONTEXT = {
  name: "three-route",
  phrases: ["from scratch"],
  notOurs: [
    // someone else who builds software: never a bare "other teams" or "most companies", which say nothing about the route
    /\b(?:other|most|another)\s+(?:builders?|developers?|agenc(?:y|ies)|vendors?|build\s+partners?|software\s+(?:houses?|compan(?:y|ies)|firms?))\b/i,
    /\bwe\s+(?:don['’]t|do\s+not|never)\s+(?:sell|build|offer|start|do|write|code|quote|take)\b/i,
    /\bno\s+platform\s+fits\b/i,
    /\bnot\s+(?:what|something|a\s+route)\s+we\b/i,
  ],
  xale: /\bXale\b/,
  against: /\b(?:than|vs\.?|versus|instead\s+of|rather\s+than|unlike)\s+(?:(?:a|an|the|to|one|build|building|built|start|starting|code|coding|write|writing|it)\s+){0,3}$/i,
};

/** True when a block says the from-scratch route is not ours */
export const saysNotOurs = (route, context) => route.notOurs.some((re) => re.test(context));

/** True when the three-route allowance lets a hit through by its own block: `context` is the block, `before` the text just before the hit in it */
export function routeAllows(route, context, before) {
  return saysNotOurs(route, context) || (route.xale.test(context) && route.against.test(before));
}

const ts = createRequire(import.meta.url)("typescript");
/** One parse of a file serves both readers of it (codeBlocks and copyMap) */
let lastParse = null;
const parseCode = (file, text) => {
  if (lastParse?.file !== file || lastParse.text !== text) {
    const kind = /x$/.test(file) ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
    lastParse = { file, text, sf: ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, kind) };
  }
  return lastParse.sf;
};
const MORE_ENTITIES = { rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", hellip: "…" };
const decodeCopy = (s) => BL.decode(s.replace(/&(rsquo|lsquo|rdquo|ldquo|hellip);/g, (m, e) => MORE_ENTITIES[e]));

/**
 * Copy as blocks, one per paragraph: { line, text, context, real } (`context`: what the three-route allowance
 * reads; `real`: the text's line breaks are the file's own, so a hit's line can be counted from them. A quoted
 * string sits on one line of the file whatever "\n" it holds, so its hits all report the string's line).
 */
const paragraphs = (line, text, real) => {
  const out = [];
  let at = 0;
  for (const part of text.split(/(\n[ \t]*\n)/)) {
    if (part.trim()) out.push({ line: real ? line + text.slice(0, at).split("\n").length - 1 : line, text: part, context: part, real });
    at += part.length;
  }
  return out;
};

/** The copy in a .ts or .tsx file: string literals, whole templates (a ${...} reads as a gap) and JSX text, a block per paragraph */
export function codeBlocks(file, text) {
  const sf = parseCode(file, text);
  const out = [];
  const lineOf = (node) => sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
  const visit = (node) => {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) return;
    if (ts.isTemplateExpression(node)) {
      // one sentence may run across ${...}: the parts read as one string, each hole a gap no phrase crosses
      out.push(...paragraphs(lineOf(node), [node.head.text, ...node.templateSpans.map((s) => s.literal.text)].join(" \u0001 "), true));
      for (const span of node.templateSpans) visit(span.expression);
      return;
    }
    if (ts.isStringLiteral(node)) out.push(...paragraphs(lineOf(node), node.text, false));
    else if (ts.isNoSubstitutionTemplateLiteral(node)) out.push(...paragraphs(lineOf(node), node.text, true));
    else if (ts.isJsxText(node) && node.text.trim()) {
      // a JSX text's start is the end of the tag before it: count from there
      const start = sf.getLineAndCharacterOfPosition(node.getFullStart()).line + 1;
      out.push(...paragraphs(start, decodeCopy(node.text), true));
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return out;
}

/** A markdown file's lines with what is never rendered taken out: HTML comments (blanked in place) and the front matter's YAML comments (cut) */
function markdownLines(text) {
  const lines = text.replace(/<!--[\s\S]*?-->/g, (c) => c.replace(/[^\n]/g, " ")).split("\n");
  // front matter: a YAML comment (a # after the value, outside quotes) is never rendered
  if (lines[0]?.trim() === "---") {
    for (let i = 1; i < lines.length && lines[i].trim() !== "---"; i++) {
      let quote = "";
      for (let c = 0; c < lines[i].length; c++) {
        const ch = lines[i][c];
        if (quote) quote = ch === quote && lines[i][c - 1] !== "\\" ? "" : quote;
        else if (ch === '"' || ch === "'") quote = ch;
        else if (ch === "#" && (c === 0 || /\s/.test(lines[i][c - 1]))) {
          lines[i] = lines[i].slice(0, c);
          break;
        }
      }
    }
  }
  return lines;
}

const isRow = (l) => /^\s*\|/.test(l);

/** The copy in a markdown file, a block per line; a table row's context is its whole table. YAML and HTML comments are left out */
export function markdownBlocks(text) {
  const lines = markdownLines(text);
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    let context = lines[i];
    if (isRow(lines[i])) {
      let a = i;
      let b = i;
      while (a > 0 && isRow(lines[a - 1])) a--;
      while (b < lines.length - 1 && isRow(lines[b + 1])) b++;
      context = lines.slice(a, b + 1).join("\n");
    }
    out.push({ line: i + 1, text: lines[i], context, real: true });
  }
  return out;
}

const nearRe = (near) => new RegExp(near.trim().split(/[\s-]+/).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(GAP), "gi");
const excerpt = (text, at, len) => text.slice(Math.max(0, at - 70), at + len + 70).replace(/\s+/g, " ").trim();

/* ———————————————— the phrase gate: lines retired only where they are said of Xale ———————————————— */

/** How near "Xale" has to sit for a line to be said of it: this many characters of the file on either side (or the same sentence) */
export const XALE_NEAR = 120;
/** The name however copy writes it: "Xale", "Xale's", "xale.in", "/case-studies/xale" */
const XALE_NAME = /\bxale\b/gi;
/** A figure starts at its own first digit (never the tail of "15 lakh" or "21,000") and is not a price ("₹1,000", "INR 5 lakh") */
const FIGURE = String.raw`(?<![\w.,₹$])(?<!\b(?:INR|Rs\.?|AED|QAR|SAR|USD)\s?)`;
const MAYBE_GAP = String.raw`[\s ‐‑-]*`;
const PLUS = String.raw`(?:\s*\+|${GAP}plus\b)`;
/** A word or two between a figure and what it counts ("1,000+ active users", "5 lakh+ student leads") */
const FEW = String.raw`(?:[\w'’&-]+\s+){0,2}`;
const FACTS_WHY =
  "a retired figure: xale.in no longer publishes it. Print Xale's figures only as https://www.xale.in/xale-facts states them on the day, with that page's own date (CONTENT-AUTHORING 5a)";
const CREDIT_WHY = 'the attribution is "Xale CRM, made by Xale Private Limited and built by the team behind Marketlube" (CONTENT-AUTHORING 5a)';
const PRACTISE_WHY = "Xale is not where we practise: say that we do this search work for Xale, and what was measured (the coordinator, 12 Oct 2026)";
const PRACTISE = String.raw`\bpracti[sc](?:e|es|ed|ing)${GAP}(?:(?:the|our)${GAP})?`;
/** The platform by name or by its host: an uptime claim is read beside either (the founder's decision C, 13 Oct 2026) */
const PLATFORM_NAME = /\bxale\b|\bAWS\b|\bAmazon\s+Web\s+Services\b/gi;
const UPTIME_WHY =
  'no guarantee about the platform: say "the aim is zero downtime" or "built to stay up", never a promise and never an uptime percentage (the founder, 13 Oct 2026; CONTENT-AUTHORING 5a)';
const ACCESS_WHY =
  'xale.in says otherwise: "Xale\'s own team operates the platform and its backups, and helps inside your workspace when you ask for onboarding or support." Print who can see data in those words (CONTENT-AUTHORING 5a)';
const TRACK_WHY =
  'the track record is said as what is known, with its label and date: "To date, no customer has reported an outage, and there has been no known breach of any workspace\'s data, as our team reports (October 2026)." Every public service is probed all day; what can be true is that none got in (CONTENT-AUTHORING 5a)';
const SUPERLATIVE_WHY = "no superlative without a mechanism beside it: name the measure xale.in documents and say what it stops (CONTENT-AUTHORING 5a)";
const SWITCHING_WHY =
  'say how a team moved, in xale.in\'s words: Skymark "Moved from their previous CRM", and "A live bridge kept the old system and Xale in step until the previous CRM was retired". Never "loved", never an unnamed "enterprises" (CONTENT-AUTHORING 5a)';
const PLAN_PRICE_WHY = "Xale's own plan prices are never printed: they change, and https://www.xale.in/pricing is their one source (the founder, 13 Oct 2026)";
/** A rupee figure that starts at its own first digit and ends at its last ("₹999", never the head of "₹9,99,000" or "₹999.50") */
const RUPEES = String.raw`(?:₹|\bRs\.?|\bINR)\s?`;
const FIGURE_END = String.raw`(?![\d,]*\d|\.\d)`;

/**
 * The lines retired only where they are said of Xale (the coordinator, 12 Oct 2026). Elsewhere the same words are
 * fine: ReelsBuddy is "from the house of Marketlube", and another product may have 1,000+ users. `re` catches the
 * close forms too ("5 lakh leads", "five lakh+ leads", "5,00,000 leads", "1,000 users", "1,000+ active users",
 * "the platform that our team made", "house of Marketlube", "practice our SEO", "practising the AI-search work").
 */
export const XALE_PHRASES = [
  {
    id: "5 lakh+ leads",
    re: new RegExp(String.raw`${FIGURE}(?:(?:5|five)${MAYBE_GAP}lakhs?|5,?00,?000)${PLUS}?${GAP}${FEW}leads?\b`, "gi"),
    why: FACTS_WHY,
  },
  {
    id: "1,000+ users",
    re: new RegExp(
      String.raw`${FIGURE}(?:(?:1,?000|1k)${PLUS}${MAYBE_GAP}${FEW}users?\b|(?:1,?000|1k|(?:a|one)${GAP}thousand)${GAP}users\b)`,
      "gi",
    ),
    why: FACTS_WHY,
  },
  {
    id: "the platform our team made",
    re: new RegExp(
      String.raw`\b(?:the${GAP})?platform${GAP}(?:(?:that|which)${GAP})?our${GAP}(?:own${GAP})?team${GAP}(?:(?:has|had|have)${GAP})?made\b` +
        String.raw`|\b(?:the${GAP})?platform${GAP}made${GAP}by${GAP}our${GAP}(?:own${GAP})?team\b`,
      "gi",
    ),
    why: CREDIT_WHY,
  },
  { id: "from the house of Marketlube", re: new RegExp(String.raw`\b(?:from${GAP})?(?:the${GAP})?house${GAP}of${GAP}Marketlube\b`, "gi"), why: CREDIT_WHY },
  { id: "practise the SEO", re: new RegExp(String.raw`${PRACTISE}SEO\b`, "gi"), why: PRACTISE_WHY },
  { id: "practise the search work", re: new RegExp(String.raw`${PRACTISE}(?:AI${GAP})?search\b`, "gi"), why: PRACTISE_WHY },
  // the founder's decision C (13 Oct 2026): what nobody can prove about the platform, read beside Xale or AWS.
  // "zero downtime" is fine as an aim: "aim" or "aims" within 40 characters before it, in its sentence
  {
    id: "zero downtime",
    re: new RegExp(String.raw`(?<!\baims?\b[^.!?\u0001]{0,40})\b(?:zero|no|0)${GAP}down${MAYBE_GAP}time\b`, "gi"),
    names: PLATFORM_NAME,
    why: UPTIME_WHY,
  },
  {
    id: "100% uptime",
    re: new RegExp(String.raw`(?<![\d.])\d{2,3}(?:\.\d+)?\s?(?:%|per${MAYBE_GAP}cent)${GAP}(?:up${MAYBE_GAP}time|availability|available)\b`, "gi"),
    names: PLATFORM_NAME,
    why: UPTIME_WHY,
  },
  {
    id: "never goes down",
    re: new RegExp(String.raw`\bnever${GAP}(?:go(?:es|ing)?|went)${GAP}(?:down|offline)\b`, "gi"),
    names: PLATFORM_NAME,
    why: UPTIME_WHY,
  },
  { id: "nobody at Xale can", re: new RegExp(String.raw`\b(?:nobody|no${GAP}one|none)${GAP}at${GAP}Xale${GAP}(?:ever${GAP})?can\b`, "gi"), why: ACCESS_WHY },
  {
    id: "not even Xale's team",
    re: new RegExp(String.raw`\bnot${GAP}even${GAP}Xale(?:['’]s)?${GAP}(?:own${GAP})?(?:team|staff|engineers|people|developers)\b`, "gi"),
    why: ACCESS_WHY,
  },
  {
    id: "cannot open or decode",
    re: new RegExp(
      String.raw`\b(?:can${MAYBE_GAP}not|can['’]t|could${GAP}not|couldn['’]t|unable${GAP}to)${GAP}(?:open|read|see|decode|decrypt)${GAP}or${GAP}(?:open|read|see|decode|decrypt)\b`,
      "gi",
    ),
    why: ACCESS_WHY,
  },
  // the founder's section D (13 Oct 2026, later the same night): the track record is said as what is known ("no
  // customer has reported an outage", "no known breach"), never as an absolute, and no superlative stands in for a
  // mechanism; a team's move onto Xale is told with xale.in's own facts, never as "enterprises loved switching"
  {
    id: "never been attacked",
    re: new RegExp(String.raw`\b(?:never|not)${GAP}(?:once${GAP}|ever${GAP})?(?:been${GAP})?(?:attacked|hacked|breached)\b`, "gi"),
    names: PLATFORM_NAME,
    why: TRACK_WHY,
  },
  {
    id: "no attacks",
    re: new RegExp(String.raw`\b(?:no|zero|0)${GAP}(?:cyber${MAYBE_GAP})?attacks?\b|\b(?:never|not|n['’]t)${GAP}had${GAP}(?:an?|any)${GAP}(?:cyber${MAYBE_GAP})?attacks?\b`, "gi"),
    names: PLATFORM_NAME,
    why: TRACK_WHY,
  },
  { id: "unhackable", re: new RegExp(String.raw`\bun${MAYBE_GAP}hackable\b|\bhack${MAYBE_GAP}proof\b`, "gi"), names: PLATFORM_NAME, why: SUPERLATIVE_WHY },
  {
    id: "100% secure",
    re: new RegExp(String.raw`(?<![\d.])100\s?(?:%|per${MAYBE_GAP}cent)${GAP}(?:secure|safe|protected|security)\b`, "gi"),
    names: PLATFORM_NAME,
    why: SUPERLATIVE_WHY,
  },
  { id: "bank-grade", re: new RegExp(String.raw`\bbank(?:ing)?${GAP}(?:grade|level)\b`, "gi"), names: PLATFORM_NAME, why: SUPERLATIVE_WHY },
  { id: "military-grade", re: new RegExp(String.raw`\bmilitary${GAP}(?:grade|level)\b`, "gi"), names: PLATFORM_NAME, why: SUPERLATIVE_WHY },
  {
    id: "loved switching",
    re: new RegExp(String.raw`\blov(?:e|es|ed|ing)${GAP}(?:switching|moving|migrating|the${GAP}(?:switch|move))\b`, "gi"),
    names: PLATFORM_NAME,
    why: SWITCHING_WHY,
  },
];

/** Closes a piece of copy in a copy map: no phrase and no sentence reads across it */
const SEP = "\u0001";

/**
 * A file's copy at the file's own offsets: every character that is not copy is a space, and each piece of copy (a
 * string, a part of a template, a JSX text, a line of markdown) has \u0001 on both sides. A distance in characters
 * is then the file's own, while a comment, a tag or a ${...} between two pieces names nothing. The copy is what
 * codeBlocks and markdownBlocks read; an escape that prints as a gap ("\n") and &nbsp; are blanked in place.
 */
export function copyMap(file, text) {
  if (/\.mdx?$/.test(file)) {
    const raw = text.split("\n");
    return markdownLines(text).map((l, i) => l.padEnd(raw[i].length)).join(SEP);
  }
  const sf = parseCode(file, text);
  const out = new Array(text.length).fill(" ");
  const close = (...at) => {
    for (const i of at) if (i >= 0 && i < out.length) out[i] = SEP;
  };
  const keep = (from, to, escapes) => {
    for (let i = from; i < to; i++) {
      if (escapes && text[i] === "\\" && i + 1 < to) {
        // an escape: the backslash goes, and what \n, \r or \t prints is a gap
        i++;
        out[i] = "nrt".includes(text[i]) ? " " : text[i];
      } else out[i] = text[i];
    }
  };
  const visit = (node) => {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) return;
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      const [a, b] = [node.getStart(sf), node.getEnd()];
      keep(a + 1, b - 1, true);
      close(a, b - 1);
    } else if (ts.isTemplateExpression(node)) {
      for (const part of [node.head, ...node.templateSpans.map((span) => span.literal)]) {
        const [a, b] = [part.getStart(sf), part.getEnd()];
        // a tail ends in "`"; the head and each middle part end in "${"
        const end = b - (part.kind === ts.SyntaxKind.TemplateTail ? 1 : 2);
        keep(a + 1, end, true);
        close(a, end, b - 1);
      }
    } else if (ts.isJsxText(node) && node.text.trim()) {
      const [a, b] = [node.getFullStart(), node.getEnd()];
      keep(a, b, false);
      close(a - 1, b);
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return out.join("").replace(/&nbsp;/g, "      ");
}

const SENTENCE_END = /[.!?]["'”’)\]*_]*(?=\s|$)/;

/**
 * Whether the words at [s, e) of a copy map are said of Xale, as a short note for the report ("Xale 12 characters
 * before"), else "". `names`: where the map names Xale. `post`: a markdown file, where a table row also answers for
 * its table.
 */
function saidOfXale(map, names, s, e, post, label = "Xale") {
  // within XALE_NEAR characters of the file, on either side
  let best = Infinity;
  let side = "";
  for (const n of names) {
    const gap = n >= e ? n - e : s - (n + 4);
    if (gap < best) [best, side] = [gap, n >= e ? "after" : "before"];
  }
  if (best <= XALE_NEAR) return `${label} ${Math.max(best, 0)} characters ${side}`;
  // in the same sentence of the same piece of copy
  const a = map.lastIndexOf(SEP, s) + 1;
  const b = map.indexOf(SEP, e) < 0 ? map.length : map.indexOf(SEP, e);
  let from = a;
  for (const m of map.slice(a, s).matchAll(new RegExp(SENTENCE_END, "g"))) from = a + m.index + m[0].length;
  const stop = SENTENCE_END.exec(map.slice(e, b));
  const to = stop ? e + stop.index : b;
  if (names.some((n) => n >= from && n < to)) return `${label} in the same sentence`;
  // a row of a markdown table: the table's header or another row may be what names Xale
  if (post && isRow(map.slice(a, b))) {
    let [ta, tb] = [a, b];
    while (ta > 0 && isRow(map.slice(map.lastIndexOf(SEP, ta - 2) + 1, ta - 1))) ta = map.lastIndexOf(SEP, ta - 2) + 1;
    while (tb < map.length) {
      const next = map.indexOf(SEP, tb + 1) < 0 ? map.length : map.indexOf(SEP, tb + 1);
      if (!isRow(map.slice(tb + 1, next))) break;
      tb = next;
    }
    if (names.some((n) => n >= ta && n < tb)) return `${label} in the same table`;
  }
  return "";
}

/**
 * The lines said of Xale in one file: hits shaped as phraseHits gives them, plus `near` (how Xale is beside the
 * words). `allowed` is the name of the PHRASE_ALLOW entry whose words cover the hit, else undefined: a failure.
 */
export function xaleHits(file, text, { allow = PHRASE_ALLOW } = {}) {
  if (!/xale|\bAWS\b|Amazon\s+Web\s+Services/i.test(text)) return [];
  const post = /\.mdx?$/.test(file);
  const map = copyMap(file, text);
  // where the map names Xale, or what a phrase is read beside instead (`names`: the platform by its host too)
  const found = new Map();
  const namesOf = (re) => {
    if (!found.has(re)) found.set(re, [...map.matchAll(re)].map((m) => m.index));
    return found.get(re);
  };
  const hits = [];
  for (const phrase of XALE_PHRASES) {
    const names = namesOf(phrase.names ?? XALE_NAME);
    if (!names.length) continue;
    for (const m of map.matchAll(phrase.re)) {
      const end = m.index + m[0].length;
      const near = saidOfXale(map, names, m.index, end, post, phrase.names ? "Xale or AWS" : "Xale");
      if (!near) continue;
      const a = map.lastIndexOf(SEP, m.index) + 1;
      const b = map.indexOf(SEP, end) < 0 ? map.length : map.indexOf(SEP, end);
      const named = allow.find(
        (x) => x.file === file && x.phrase === phrase.id && [...map.slice(a, b).matchAll(nearRe(x.near))].some((n) => a + n.index <= m.index && a + n.index + n[0].length >= end),
      );
      hits.push({
        file,
        line: lineAt(text, m.index),
        phrase: phrase.id,
        why: phrase.why,
        // the words around the hit, a bar where one piece of copy ends and the next begins
        excerpt: map
          .slice(Math.max(0, m.index - 90), end + 90)
          .replace(/[\s\u0001]*\u0001[\s\u0001]*/g, " | ")
          .replace(/\s+/g, " ")
          .trim(),
        near,
        allowed: named?.name,
      });
    }
  }
  return hits.sort((x, y) => x.line - y.line);
}

/* ———————————————— the phrase gate: a price said of Xale or of a subscription ———————————————— */

/**
 * Other sellers whose per-user price a page may quote (the comparison posts and the Zoho and Odoo answers do, with
 * the source and the day it was read). A per-user price that one of them owns passes the gate. Names as copy writes
 * them, capitals and all; add a seller here when a page quotes its price beside Xale's name.
 */
export const OTHER_SELLERS = [
  "Zoho",
  "Bigin",
  "Zia",
  "Odoo",
  "HubSpot",
  "Sales Hub",
  "Salesforce",
  "Agentforce",
  "Microsoft",
  "Dynamics",
  "Business Central",
  "Copilot",
  "Azure",
  "Power Apps",
  "AppSheet",
  "Google",
  "Freshsales",
  "Freshworks",
  "Pipedrive",
  "LeadSquared",
  "Kylas",
  "Tally",
  "SAP",
  "NetSuite",
  "Oracle",
  "ERPNext",
  "Airtable",
  "Zapier",
  "Slack",
  "Shopify",
  "Procore",
  "Braincuber",
];
const SELLER = new RegExp(String.raw`\b(?:${OTHER_SELLERS.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+")).join("|")})\b`, "g");
/** Whose route a withdrawn figure is said of: Xale by name, a subscription, or SaaS ("as SaaS, from ...") */
const OURS_FIGURE = /\bxale\b|\bsubscriptions?\b|\bSaaS\b/gi;
/** Whose route the bare wording is said of: Xale by name, a subscription, or a build "as SaaS" (never SaaS as a kind of product) */
const OURS_WORDING = new RegExp(String.raw`\bxale\b|\bsubscriptions?\b|\b(?:as|taken${GAP}as)${GAP}(?:a${GAP})?SaaS\b`, "gi");
/** "a user", "per user", "each user", "for every user", "/user", "a month for each user": what makes a figure a price for each user */
const PER_USER = String.raw`(?:${GAP}(?:a|per|each|every)${GAP}user\b|${GAP}for${GAP}(?:each|every)${GAP}user\b|\s*\/\s*user\b|${GAP}(?:a|per)${GAP}month${GAP}(?:a|per|for${GAP}(?:each|every))${GAP}user\b)`;
/** The withdrawn figures: 1,000 in rupees (with its sign or bare, "1,000 rupees") and the Gulf's 50 ("AED 50", "AED, QAR or SAR 50") */
const WITHDRAWN = String.raw`(?:(?<![\w.,₹])(?:${RUPEES})?1,?000${FIGURE_END}(?:${GAP}rupees)?|\b(?:AED|QAR|SAR)(?:(?:\s*,\s*|${GAP}(?:or|and)${GAP})(?:AED|QAR|SAR))*\s?50${FIGURE_END}(?:${GAP}(?:dirhams|riyals))?)`;
const PER_USER_WHY =
  "our per-user price is withdrawn (the founder, 13 Oct 2026): a subscription runs on one of Xale's own plans, priced per workspace with no per-user licence, as https://www.xale.in/pricing lists them, and no figure for it is printed (CONTENT-AUTHORING 5a)";

/**
 * A price said of Xale or of a subscription (the same rule, the same allow-list). `figure`: the withdrawn per-user
 * figures themselves, ₹1,000 and the Gulf's 50 with a per-user unit, read in their sentence and, when that names
 * nobody, within XALE_NEAR characters or in their table. `wording`: "a user a month" with any figure or none, read in
 * its sentence only. `plan`: one of Xale's own plan prices as xale.in/pricing listed them on 13 Oct 2026 (₹499, ₹949,
 * ₹999, ₹9,999), read in its sentence only and said of Xale by name (nearness alone would fail Zoho ERP's ₹999 and
 * ReelsBuddy's menu). A markdown table's cell is a sentence of its own. See whosePrice for who owns a hit.
 */
export const PRICE_PHRASES = [
  {
    id: "₹1,000 a user a month",
    kind: "figure",
    ours: OURS_FIGURE,
    // the figure, then its unit ("₹1,000 a user a month", "AED 50 per user"); or the unit just before it in its
    // sentence ("Priced per user: from ₹1,000 a month")
    re: new RegExp(
      String.raw`${WITHDRAWN}${PER_USER}(?:${GAP}(?:a|per|each|every)${GAP}month\b)?|\b(?:per|each|every)${GAP}user\b[^.!?;|\u0001]{0,30}?${WITHDRAWN}(?:${GAP}(?:a|per|each|every)${GAP}month\b)?`,
      "gi",
    ),
    why: PER_USER_WHY,
  },
  {
    id: "a user a month",
    kind: "wording",
    ours: OURS_WORDING,
    re: new RegExp(
      String.raw`\b(?:a|per|each|every)${GAP}user,?${GAP}(?:a|per|each|every)${GAP}month\b|\b(?:a|per)${GAP}month${GAP}(?:a|per|for${GAP}(?:each|every))${GAP}user\b|\/\s*user\s*\/\s*(?:month|mo)\b`,
      "gi",
    ),
    why: PER_USER_WHY,
  },
  { id: "Xale's plan price", kind: "plan", ours: XALE_NAME, re: new RegExp(String.raw`${RUPEES}(?:499|949|999|9,?999)${FIGURE_END}`, "gi"), why: PLAN_PRICE_WHY },
];

/**
 * A seller named right after a price owns it: ", billed yearly, for Zoho CRM Professional", " on Odoo Custom". Only
 * how it is billed may stand between ("billed yearly", "before GST", a bracket): "is level with Zoho's AED 51" names
 * Zoho without giving it the price
 */
const BILLED = String.raw`(?:\s*,?\s*(?:billed\s+(?:yearly|annually|monthly)|yearly|annually|a\s+year|before\s+(?:GST|VAT|tax)|excluding\s+(?:GST|VAT|tax))\b)*`;
const ATTRIBUTED = new RegExp(String.raw`^${BILLED}\s*,?\s*(?:\([^)]{0,60}\)\s*,?\s*)?(?:for|on|at|from|in)\s+(?:(?:the|its|a|an)\s+)?(?:${SELLER.source})`);
/** Words that deny the price just before it: "priced per workspace, not per user a month" */
const DENIED = /(?:\b(?:no|not|never|without|rather\s+than|instead\s+of)|n['’]t)\s+(?:[\w'’-]+\s+){0,3}$/i;
/** A seller's own subscription is the seller's: "Odoo's subscription", "an Azure subscription", "Zoho One subscriptions" */
const SELLERS_OWN = new RegExp(String.raw`(?:${SELLER.source})(?:['’]s)?\s+(?:[\w-]+\s+){0,2}$`);
/** Where `re` names whose price it is in `text`: every match, but a "subscription" or "SaaS" that a seller's name owns */
const namesIn = (re, text) => [...text.matchAll(re)].filter((m) => /^xale$/i.test(m[0]) || !SELLERS_OWN.test(text.slice(0, m.index)));
const lastAt = (re, text) => namesIn(re, text).at(-1)?.index ?? -1;
const firstAt = (re, text) => namesIn(re, text)[0]?.index ?? -1;
const wordAt = (re, text, at) => namesIn(re, text).find((m) => m.index === at)?.[0] ?? "";

/**
 * Whose price the words at [s, e) of a copy map are, as a short note when they are said of Xale or of a subscription
 * ('"Xale" before it in its sentence'), else "" (another seller's price, or nobody's). In order:
 * - a seller named right after the price owns it (ATTRIBUTED), unless Xale stands between;
 * - else the nearest name before it in its sentence decides: ours fails, another seller's passes;
 * - else what follows it in its sentence: for the bare wording and a plan price the first name decides; a withdrawn figure fails when
 *   the rest of its sentence names Xale, a subscription or SaaS at all ("from AED 50 a user a month is level with
 *   Zoho CRM Standard's AED 51, so a CRM on Xale costs ...");
 * - else, a withdrawn figure only: in a row of a markdown table, a seller named earlier in the row owns it; failing
 *   that it is ours when Xale, a subscription or SaaS is within XALE_NEAR characters, or names its table.
 * A sentence is what saidOfXale reads; a cell of a markdown table is a sentence of its own. The bare wording passes
 * where the words before it deny it (DENIED).
 */
export function whosePrice(map, phrase, s, e, post) {
  const a = map.lastIndexOf(SEP, s) + 1;
  const b = map.indexOf(SEP, e) < 0 ? map.length : map.indexOf(SEP, e);
  let from = a;
  for (const m of map.slice(a, s).matchAll(new RegExp(SENTENCE_END, "g"))) from = a + m.index + m[0].length;
  const stop = SENTENCE_END.exec(map.slice(e, b));
  let to = stop ? e + stop.index : b;
  const row = post && isRow(map.slice(a, b));
  if (row) {
    from = Math.max(from, map.lastIndexOf("|", s - 1) + 1);
    const bar = map.indexOf("|", e);
    if (bar >= 0 && bar < to) to = bar;
  }
  const before = map.slice(from, s);
  const after = map.slice(e, to);
  const ours = phrase.ours;
  const attributed = ATTRIBUTED.exec(after);
  if (attributed && firstAt(ours, attributed[0]) < 0) return "";
  if (phrase.kind === "wording" && DENIED.test(before)) return "";
  const [oursBefore, sellerBefore] = [lastAt(ours, before), lastAt(SELLER, before)];
  if (oursBefore >= 0 && oursBefore > sellerBefore) return `"${wordAt(ours, before, oursBefore)}" before it in its sentence`;
  if (sellerBefore >= 0) return "";
  const [oursAfter, sellerAfter] = [firstAt(ours, after), firstAt(SELLER, after)];
  if (phrase.kind !== "figure") return oursAfter >= 0 && (sellerAfter < 0 || oursAfter < sellerAfter) ? `"${wordAt(ours, after, oursAfter)}" after it in its sentence` : "";
  if (oursAfter >= 0) return `"${wordAt(ours, after, oursAfter)}" after it in its sentence`;
  if (row && lastAt(SELLER, map.slice(a, s)) > lastAt(ours, map.slice(a, s))) return "";
  return saidOfXale(map, namesIn(ours, map).map((m) => m.index), s, e, post, "Xale, a subscription or SaaS");
}

/**
 * The prices said of Xale or of a subscription in one file: hits shaped as xaleHits gives them (`near`: whose words
 * make it ours). The bare wording is not reported again where a withdrawn figure already covers it.
 */
export function priceHits(file, text, { allow = PHRASE_ALLOW } = {}) {
  if (!/\buser\b|xale/i.test(text)) return [];
  const post = /\.mdx?$/.test(file);
  const map = copyMap(file, text);
  const hits = [];
  const taken = [];
  for (const phrase of PRICE_PHRASES) {
    for (const m of map.matchAll(phrase.re)) {
      const end = m.index + m[0].length;
      if (phrase.kind === "wording" && taken.some(([s, e]) => m.index < e && end > s)) continue;
      if (phrase.kind === "figure") taken.push([m.index, end]);
      const near = whosePrice(map, phrase, m.index, end, post);
      if (!near) continue;
      const a = map.lastIndexOf(SEP, m.index) + 1;
      const b = map.indexOf(SEP, end) < 0 ? map.length : map.indexOf(SEP, end);
      const named = allow.find(
        (x) => x.file === file && x.phrase === phrase.id && [...map.slice(a, b).matchAll(nearRe(x.near))].some((n) => a + n.index <= m.index && a + n.index + n[0].length >= end),
      );
      hits.push({
        file,
        line: lineAt(text, m.index),
        phrase: phrase.id,
        why: phrase.why,
        excerpt: map
          .slice(Math.max(0, m.index - 90), end + 90)
          .replace(/[\s\u0001]*\u0001[\s\u0001]*/g, " | ")
          .replace(/\s+/g, " ")
          .trim(),
        near,
        allowed: named?.name,
      });
    }
  }
  return hits.sort((x, y) => x.line - y.line);
}

/**
 * The gate on one file: every hit as { file, line, phrase, why, excerpt, allowed } (`allowed`: the name of the
 * PHRASE_ALLOW entry or "three-route" that lets it through, else undefined: a failure). `file` is the path from the
 * repository root (forward slashes). The lines said of Xale (xaleHits), then the prices said of Xale or of a
 * subscription (priceHits), come after the others, each with `near`.
 */
export function phraseHits(file, text, { allow = PHRASE_ALLOW, route = ROUTE_CONTEXT } = {}) {
  const post = /\.mdx?$/.test(file);
  const blocks = post ? markdownBlocks(text) : codeBlocks(file, text);
  const routePhrases = PHRASES.filter((p) => route.phrases.includes(p.id));
  // a post that names Xale and says, where it names the from-scratch route, that the route is not ours
  const declared =
    post && route.xale.test(text) && blocks.some((b) => saysNotOurs(route, b.context) && routePhrases.some((p) => new RegExp(p.re.source, "i").test(b.text)));
  const hits = [];
  for (const block of blocks) {
    for (const phrase of PHRASES) {
      for (const m of block.text.matchAll(phrase.re)) {
        const end = m.index + m[0].length;
        const named = allow.find(
          (a) => a.file === file && a.phrase === phrase.id && [...block.text.matchAll(nearRe(a.near))].some((n) => n.index <= m.index && n.index + n[0].length >= end),
        );
        const routed =
          !named && route.phrases.includes(phrase.id) && (declared || routeAllows(route, block.context, block.text.slice(Math.max(0, m.index - 60), m.index)));
        hits.push({
          file,
          line: block.real ? block.line + block.text.slice(0, m.index).split("\n").length - 1 : block.line,
          phrase: phrase.id,
          why: phrase.why,
          excerpt: excerpt(block.text, m.index, m[0].length),
          allowed: named ? named.name : routed ? route.name : undefined,
        });
      }
    }
  }
  return [...hits, ...xaleHits(file, text, { allow }), ...priceHits(file, text, { allow })];
}

/**
 * The gate on a set of files ([{ file, text }]): { fails, allowed, stale }. `stale`: the PHRASE_ALLOW entries whose
 * file is in the set and that let nothing through any more (the line changed or left: the entry can go).
 */
export function phraseGate(files, opts = {}) {
  const allow = opts.allow ?? PHRASE_ALLOW;
  const hits = files.flatMap(({ file, text }) => phraseHits(file, text, opts));
  const used = new Set(hits.map((h) => h.allowed).filter(Boolean));
  const present = new Set(files.map((f) => f.file));
  return {
    fails: hits.filter((h) => !h.allowed),
    allowed: hits.filter((h) => h.allowed),
    stale: allow.filter((a) => present.has(a.file) && !used.has(a.name)).map((a) => a.name),
  };
}

/**
 * Where the gate reads: the content, the pages, and the shared components and helpers that print copy of their own
 * (the footer credit, a home tile's caption, a showcase's lead). src/app/dev is a 404 in production.
 */
export const GATE_DIRS = ["src/content", "src/app", "src/components", "src/lib"];
const GATE_SKIP = ["src/app/dev/"];

/** Every file under `dirs` (from `root`) with one of the extensions: [{ file, text }], `file` from the root with forward slashes */
export function readSource(root, dirs = GATE_DIRS, ext = /\.(tsx?|mdx?)$/) {
  const out = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      const rel = path.relative(root, p).split(path.sep).join("/");
      if (GATE_SKIP.some((s) => `${rel}/`.startsWith(s))) continue;
      if (e.isDirectory()) walk(p);
      else if (ext.test(e.name)) out.push({ file: rel, text: fs.readFileSync(p, "utf8") });
    }
  };
  for (const d of dirs) if (fs.existsSync(path.join(root, d))) walk(path.join(root, d));
  return out;
}

/* ———————————————— run alone: the source checks, no build needed ———————————————— */

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  const allowed = parseUrlList(fs.readFileSync(path.join(ROOT, "scripts/data/xale-urls.txt"), "utf8"));
  let failed = 0;

  const gate = phraseGate(readSource(ROOT));
  const byName = new Map();
  for (const h of gate.allowed) byName.set(h.allowed, (byName.get(h.allowed) ?? 0) + 1);
  console.log(`xale-phrase: ${gate.fails.length} to fix, ${gate.allowed.length} allowed (${[...byName].map(([n, c]) => `${n} ×${c}`).join("; ") || "none"})`);
  for (const name of gate.stale) console.log(`  · allow-list entry "${name}" lets nothing through any more`);
  // --allowed: the lines each allowance let through, for a reviewer
  if (process.argv.includes("--allowed")) for (const h of gate.allowed) console.log(`  · allowed (${h.allowed}) ${h.file}:${h.line}  "${h.phrase}": …${h.excerpt}…`);
  for (const h of gate.fails) console.error(`  ✗ ${h.file}:${h.line}  "${h.phrase}"${h.near ? ` said of Xale (${h.near})` : ""} (${h.why}): …${h.excerpt}…`);
  failed += gate.fails.length;

  // every xale.in address written in the source, links and JSON-LD alike (the build check reads the pages' links)
  const urls = readSource(ROOT, ["src"], /\.(tsx?|mdx?|json)$/).flatMap(({ file, text }) => sourceUrlGaps(text, allowed).map((g) => ({ file, ...g })));
  console.log(`xale-url (source): ${urls.length} to fix`);
  for (const g of urls) console.error(`  ✗ ${g.file}:${g.line}  ${g.msg}`);
  failed += urls.length;

  if (failed) {
    console.error(`\nxale-lint: ${failed} failure(s) in the source. The link count, rel and footer checks need the build (scripts/seo-lint.mjs).`);
    process.exit(1);
  }
  console.log("xale-lint: the source passes (the link count, rel and footer checks run on the build, in scripts/seo-lint.mjs)");
}
