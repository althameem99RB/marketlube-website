#!/usr/bin/env node
/**
 * SEO lint: runs after `next build` (package.json "build"), so a build that
 * breaks an SEO rule fails and never deploys (SEO-PRACTICES §13, BRIEF B2).
 *
 *   node --experimental-strip-types scripts/seo-lint.mjs [--dir .next]
 *
 * It reads what the build actually produced, the prerendered HTML
 * (.next/server/app/**\/*.html) and the sitemap / llms.txt bodies, so it
 * checks resolved metadata, not path prefixes (§5.2). Mode comes from the
 * same switch as the site (src/lib/env.ts): LIVE = the real marketlube.in
 * build (VERCEL_ENV=production, no NOINDEX=1); anything else is REVIEW.
 *
 * Checks (each failure names the page and the rule):
 *   titles ≤ 60 incl. " | Marketlube" · descriptions 140–160 on indexable
 *   pages · exactly one <h1>, whose text never runs two of its parts
 *   together ("the GulfWe", h1-join) · each page's HTML ≤ 1.5 MB (a
 *   warning past 1 MB) · the SEO-KEYWORDS §1 title verbatim where one
 *   is given (a cell ending "(absolute, N)" without " | Marketlube"; a
 *   person page may show one of its PERSON_FALLBACK titles only while the
 *   site.ts flags behind its registry title are not all true) ·
 *   person-proof (PRACTICES §2.6): in a /people/* title, "SEO Expert"
 *   needs rankingProof, a linked /case-studies/ page and a "Seen on Google"
 *   row; "AI Consultant" needs aiProof and links to xale.in/ai-crm,
 *   /services/ai-automation and two of the AI posts; "Marketing
 *   Consultant" (with or without "Digital") needs campaignProof,
 *   bioApproved and links to three campaign case studies ·
 *   hsc-disclosure and hsc-wording (CONSENT-REGISTER §1): within 400
 *   characters of "Healthy Sugar" in a page's visible text or llms.txt, a
 *   figure (1,000+ units, ₹3,000 a day, ₹399, 30 days) needs the partner
 *   disclosure on that page; since push 24b (SpiderWorks plan 24b-6) any
 *   mention of The Healthy Sugar Company in <main> of an indexable page
 *   needs it too, figure or not; and the never-list (a cost per unit,
 *   revenue, ROAS, "first 1,000", "launch month", ₹399, store wording
 *   beyond the two published store facts) fails ·
 *   free-consultation: never on /people/* or
 *   /business-consultation, nor in src/components/consult/** (the hour is
 *   paid, and free for clients) · no "best" in a
 *   title or H1 (§2.5) · no "studio" for Marketlube (§1.11) · no "@gmail" ·
 *   every ld+json parses and every pure @id reference resolves · no
 *   hreflang (none until the .ae pairs, KEYWORDS §2) · sitemaps ⇄ robots
 *   meta agree both ways, every sitemap URL has a page · llms.txt links
 *   only indexable URLs · ≤ 12 indexed commercial city/market pages
 *   (§2.2) · every services.ts slug, route and post has a row in
 *   SEO-KEYWORDS.md / SEO-BLOG-PLAN.md (KEYWORDS §0.6; allowlist below) ·
 *   one projects number (src/content/stats.ts: every real project in the
 *   /work portfolio), recounted from the data and the build, in site.ts and
 *   on every page, meta tag, JSON-LD block and llms.txt line that prints a
 *   projects count · "Brands partnered" = the client brands the build shows
 *   (shownBrands) · no "use client" module imports @/lib/env or a module
 *   that depends on it, nor src/content/stats.ts (the project list) ·
 *   no em dash and no spaced en dash in a page's HTML (JSON-LD and meta
 *   tags included; <style> and other <script> skipped), llms.txt or the
 *   manifest (BUILD-GUIDE, Art direction v3; source: check-dashes.mjs)
 *   · scheduled posts (src/lib/publish.ts): a post whose time has not come
 *   has no page, and its URL is in no prerendered page (HTML or RSC
 *   payload), sitemap or llms.txt (a post that went public while the build
 *   ran may be listed before it has a page: it renders on first request)
 *   · LIVE only (BRIEF A1): no concept project, placeholder testimonial,
 *   placeholder opening or concept store in any HTML.
 *   · buyer pages under an industry (push 23, spec §4.7; the logic in
 *   scripts/lib/buyer-lint.mjs, proven by scripts/segments.test.mjs):
 *   their titles from SEO-KEYWORDS §1.4a (keyword-title, as §1.1 to §1.3);
 *   island: each indexable /industries/<i>/<s> and /industries/<i> link
 *   each other from <main>, outside the breadcrumb; overlap: 8-word
 *   sequences of visible main text (data-lint-template elements, the
 *   breadcrumb, nav and footer left out) shared by the hub and each buyer
 *   page, by buyer pages with each other, by a buyer page and the post that
 *   owns its ground (Page 1 and E2), and by the hub's buyer sections and E7,
 *   at most 20% of the smaller side; h2-family: no two pages or posts in an
 *   industry's family (education: the hub, its buyer pages and every post
 *   whose front matter names it, scheduled ones too) share more than two
 *   H2s once buyer nouns are stripped (data-lint-h2="skip" headings left out).
 *   · root-url (src/lib/page-url.ts): every page's canonical and og:url is
 *   its own URL in the one form, the homepage as "https://marketlube.in/"
 *   with its slash and every other path without one; no JSON-LD value, no
 *   sitemap <loc> and no llms.txt link is the bare origin (Google chose the
 *   slash form as the homepage canonical, 7 Oct 2026).
 *   · push 25, the IT pages (IT plan §17.11; the logic in scripts/lib/it-lint.mjs, proven by
 *   scripts/it-services.test.mjs and by scripts/agent-tools/it-lint-negatives.mjs on a scratch copy):
 *   service-gate: a proofGate service page is indexable (and in the sitemaps) exactly while
 *   src/lib/gates.ts counts 3 distinct proof subjects; with the ERP entry in, the ERP and app pages
 *   are gated at exactly 3 each (EXPECTED_PROOF); a note linking a counted case study adds nothing ·
 *   partner-wording: no "Odoo partner", "Zoho partner", "certified Odoo/Zoho" or "implementation
 *   partner" in a title, H1, H2 or meta description, and no "we are an Odoo/Zoho" anywhere (the
 *   scheduled posts' markdown too) · own-brand: no "Our own product" within 80 characters of "Xale",
 *   no "Marketlube product" · price-consistency: every "from ₹…" or "from AED …" on a service page,
 *   /pricing, the Calicut page and posts B11, N3, W9, A2 and IT1 to IT3 is a price in
 *   src/content/prices.ts (ranges skipped, quoted market figures in PRICE_ALLOW) · sample-screen: every
 *   <figure data-sample="true"> has an alt starting "Sample screen:" and a caption saying "Sample
 *   screen", no sample image sits outside one, none on a case study or /work page or a share card ·
 *   it-overlap: the sibling IT pages (the nine IT service pages, /pricing, the Calicut web page) share
 *   at most 20% of the smaller page's 8-word sequences (template modules left out) · unique-facts:
 *   each carries at least 5 numbers, dates or names no sibling carries · the vendor posts (cut 2, item 8):
 *   B14, IT3, A6 and IT2, scheduled ones too, share no more than two H2s (h2-family) and at most 20%
 *   of the smaller post's 8-word sequences (overlap), push 23's limits.
 *   · the proposals (11 Oct 2026, the dental build manifest §6.B item 8; the logic in scripts/lib/it-lint.mjs,
 *   proven by scripts/it-services.test.mjs and scripts/proposals.test.mjs): an open proposal
 *   (OPEN_PROPOSAL_PATHS) is a price page, read in seven currencies (a client's quote stays exempt) ·
 *   proposal-ld: never Product, SoftwareApplication, AggregateRating, Review or FAQPage on a proposal; an
 *   open proposal's Service offers one Offer per currency of its core price (seven for Odanta), each a
 *   priceSpecification minPrice, never price; a VideoObject only with a dated uploadDate · proposal-family:
 *   each proposal's visible main text (data-lint-template elements left out) shares at most 20% of the
 *   smaller one's 8-word sequences with any other proposal and carries at least 5 numbers, dates or names
 *   no other carries · dental-cluster: the same limits across the dental page, the other proposals and
 *   every dental post on disk (read as markdown).
 *   · SEO release 1 (12 Oct 2026; docs/research/product-seo-pages-2026-10-11/plan.md 8.2; the logic in
 *   scripts/lib/it-lint.mjs, proven by scripts/proposals.test.mjs): two WARNINGS, printed under the notes and
 *   never a failure, so neither can stop a deploy · proposal-reach (L10): every indexable proposal, and the
 *   hub, is linked from the main content of at least 3 indexable pages outside /proposals (the footer links all
 *   five from every page, so it is not counted) · screen-heading (L16): no <h1> or <h2> inside a proposal's
 *   sample screens or its header's picture.
 *   · the Xale platform release (12 Oct 2026; docs/research/xale-platform-2026-10-12/plan.md 9.3 and links.md
 *   section 4; the logic in scripts/lib/xale-lint.mjs, proven by scripts/xale.test.mjs): xale-url: every link to
 *   xale.in on a page is a page in xale.in's sitemap (scripts/data/xale-urls.txt), written as
 *   https://www.xale.in/... (the bare host redirects, so it fails with the address to write) · xale-rel: no Xale
 *   link carries nofollow, sponsored, ugc, noreferrer or a UTM tag · xale-count: at most 8 Xale links in a page's
 *   body, the footer pair not counted (20 on /case-studies/xale, the one named exception) · xale-footer: every
 *   page with the site footer carries the platform credit there, exactly two links (xale.in's home and
 *   /platform), each rel="noopener" · a scheduled post's markdown gets the address, UTM and count checks, and
 *   llms.txt the address and UTM checks ·
 *   xale-phrase: the retired lines ("from scratch", "off-the-shelf", the source-code promises, "custom CRM
 *   beats", "evolved into Xale", "grew into Xale", "two years on Xale", and from the founder's decisions of 13
 *   Oct 2026 "our price for a system we set up on Xale" and "became Xale") are in no copy under src/content,
 *   src/app, src/components or src/lib (GATE_DIRS; comments are not read), but for the named lines in
 *   PHRASE_ALLOW and "from scratch" as the route other builders sell (ROUTE_CONTEXT). "Per workspace" and "no
 *   per-user licence" left the list that day: they are xale.in's words for its plans. The same rule, in the
 *   same four folders, fails the lines retired only where they are said of Xale (XALE_PHRASES: the old usage
 *   figures "5 lakh+ leads" and "1,000+ users", "the platform our team made", "from the house of Marketlube",
 *   "practise the SEO", "practise the search work"; and beside Xale or AWS what nobody can prove: "zero
 *   downtime" unless it is an aim, an uptime percentage, "never goes down", "nobody at Xale can", "not even
 *   Xale's team", "cannot open or decode", "never been attacked", "no attacks", "unhackable", "100% secure",
 *   "bank-grade", "military-grade", "loved switching"; "Xale" within 120 characters, in the same sentence or in
 *   the same table), and a price said of Xale or of a subscription (PRICE_PHRASES: our withdrawn per-user price,
 *   "a user a month" in a sentence about Xale or a subscription, and Xale's own plan prices; another seller's
 *   per-user price passes). The source half runs alone, with no build: node scripts/lib/xale-lint.mjs
 *   · video sitemap (/sitemap-videos.xml, src/lib/sitemap.ts videoUrlset):
 *   its pages are exactly the indexable pages with VideoObject JSON-LD, all
 *   in the other sitemaps; each page's <video:video> entries equal its
 *   VideoObjects one for one (title, description, thumbnail, file, seconds,
 *   date); thumbnails and files are absolute https URLs on marketlube.in or
 *   Cloudinary, and robots.txt disallows none of them.
 *
 * Review mode: the root layout marks every page "noindex, nofollow"; a
 * page's OWN noindex (below its proof gate) renders as "noindex, follow"
 * (buildMetadata). The sitemap check reads that difference.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { getFrontmatter } from "next-mdx-remote-client/utils";
import { computeIsLive } from "../src/lib/env.ts";
import * as BL from "./lib/buyer-lint.mjs";
import { istLabel, publishNow, publishTime } from "../src/lib/publish.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const argDir = process.argv.indexOf("--dir");
const NEXT_DIR = path.resolve(ROOT, argDir > -1 ? process.argv[argDir + 1] : ".next");
const APP = path.join(NEXT_DIR, "server", "app");
const SITE = "https://marketlube.in";
/** A page's URL in the site's one form (src/lib/page-url.ts): the homepage keeps its trailing slash */
const pageUrlOf = (p) => (p === "/" ? `${SITE}/` : `${SITE}${p}`);
const SUFFIX = " | Marketlube";
const LIVE = computeIsLive(process.env);

const failures = [];
const notes = [];
/** Checks that only warn (SEO release 1: a new check lands as a warning for one release): printed, never a failure */
const warnings = [];
const fail = (rule, where, msg) => failures.push({ rule, where, msg });
const warn = (rule, where, msg) => warnings.push({ rule, where, msg });

/* ———————————————— helpers ———————————————— */

const read = (p) => fs.readFileSync(p, "utf8");
const exists = (p) => fs.existsSync(p);

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", mdash: "—", ndash: "–" };
function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

const attr = (tag, name) => {
  const m = new RegExp(`\\s${name}="([^"]*)"`, "i").exec(tag);
  return m ? decode(m[1]) : undefined;
};

function metaContent(html, name) {
  const re = /<meta\s[^>]*>/gi;
  let m;
  while ((m = re.exec(html))) {
    if ((attr(m[0], "name") ?? "").toLowerCase() === name) return attr(m[0], "content");
  }
  return undefined;
}

const stripTags = (s) => decode(s.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

/** "/" ↔ index.html, "/about" ↔ about.html */
const fileToPath = (file) => {
  const rel = path.relative(APP, file).replace(/\\/g, "/").replace(/\.html$/, "");
  return rel === "index" ? "/" : `/${rel}`;
};

function urlsIn(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
    const u = decode(m[1]).replace(SITE, "");
    return u === "" ? "/" : u;
  });
}

/* ———————————————— load the build ———————————————— */

if (!exists(APP)) {
  console.error(`seo-lint: no build output at ${APP}. Run next build first.`);
  process.exit(1);
}

const pages = new Map(); // path → { html, title, description, robots, h1s, file }
for (const file of walk(APP)) {
  if (!file.endsWith(".html")) continue;
  const p = fileToPath(file);
  if (p === "/_not-found" || p === "/_global-error" || p.startsWith("/dev")) continue;
  const metaFile = file.replace(/\.html$/, ".meta");
  if (exists(metaFile)) {
    try {
      const status = JSON.parse(read(metaFile)).status;
      if (status && status >= 400) continue;
    } catch {
      /* no status: a normal 200 page */
    }
  }
  const html = read(file);
  const titleM = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html);
  const h1Html = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/gi)].map((m) => m[0]);
  pages.set(p, {
    file,
    html,
    title: titleM ? decode(titleM[1]).trim() : undefined,
    description: metaContent(html, "description"),
    robots: (metaContent(html, "robots") ?? "").toLowerCase(),
    h1s: h1Html.map(stripTags),
    h1Html,
  });
}

const body = (name) => {
  const f = path.join(APP, name);
  return exists(f) ? read(f) : undefined;
};

const sitemapIndex = body("sitemap.xml.body");
if (!sitemapIndex) fail("sitemap", "/sitemap.xml", "not prerendered");
const childNames = sitemapIndex ? urlsIn(sitemapIndex).map((u) => u.replace(/^\//, "")) : [];
const sitemap = new Map(); // path → child
// the video sitemap repeats pages the other children list, with video details: checked on its own below
const VIDEO_CHILD = "sitemap-videos.xml";
const videoXml = childNames.includes(VIDEO_CHILD) ? body(`${VIDEO_CHILD}.body`) : undefined;
if (childNames.includes(VIDEO_CHILD) && !videoXml) fail("sitemap", `/${VIDEO_CHILD}`, "listed in the index but not prerendered");
for (const child of childNames) {
  if (child === VIDEO_CHILD) continue;
  const xml = body(`${child}.body`);
  if (!xml) {
    fail("sitemap", `/${child}`, "listed in the index but not prerendered");
    continue;
  }
  for (const u of urlsIn(xml)) {
    if (sitemap.has(u)) fail("sitemap", u, `listed twice (${sitemap.get(u)} and ${child})`);
    sitemap.set(u, child);
  }
}
const llms = body("llms.txt.body") ?? "";

/**
 * Every post and the instant it goes public (src/lib/publish.ts: `date` at
 * 09:00 IST or `publishAt`, "now" = BLOG_NOW where the site honours it).
 * The lint runs after the build, so a post still scheduled now was
 * scheduled for the whole build. One that went public in the last
 * BUILD_SLACK_MS may be in routes rendered after its time (the sitemap)
 * and still have no prerendered page: it renders on its first request.
 */
const LINT_NOW = publishNow();
const BUILD_SLACK_MS = 45 * 60_000;
const POSTS_DIR = path.join(ROOT, "src/content/blog");
const posts = fs
  .readdirSync(POSTS_DIR)
  .filter((f) => f.endsWith(".md"))
  .map((f) => ({ slug: f.replace(/\.md$/, ""), at: publishTime(getFrontmatter(read(path.join(POSTS_DIR, f))).frontmatter) }));
const scheduledPosts = posts.filter((p) => p.at > LINT_NOW).sort((a, b) => a.at - b.at);
const wentLiveInBuild = (u) => posts.some((p) => u === `/blog/${p.slug}` && p.at <= LINT_NOW && p.at > LINT_NOW - BUILD_SLACK_MS);

/** Page's own noindex (gate), in either mode */
function pageNoindex(robots) {
  if (!robots.includes("noindex")) return false;
  if (LIVE) return true;
  // review: the layout's blanket "noindex, nofollow" is not the page's own
  return !/nofollow/.test(robots);
}

/* ———————————————— docs: rows, titles ———————————————— */

for (const doc of ["docs/SEO-KEYWORDS.md", "docs/SEO-BLOG-PLAN.md"]) {
  if (!exists(path.join(ROOT, doc))) {
    console.error(
      `seo-lint: ${doc} is missing from this build. The lint checks titles and keyword rows against it, so every build ` +
        `(snapshots and Vercel uploads) must carry docs/SEO-KEYWORDS.md and docs/SEO-BLOG-PLAN.md: rsync with ` +
        `--include 'docs/' --include 'docs/SEO-KEYWORDS.md' --include 'docs/SEO-BLOG-PLAN.md' --exclude 'docs/**' ` +
        `instead of --exclude docs (SEO-BUILD-STATUS §7).`,
    );
    process.exit(1);
  }
}
const KEYWORDS = read(path.join(ROOT, "docs/SEO-KEYWORDS.md"));
const BLOGPLAN = read(path.join(ROOT, "docs/SEO-BLOG-PLAN.md"));

/** Backticked paths in a doc, with {a,b} brace groups expanded */
function docPaths(md) {
  const out = new Set();
  for (const m of md.matchAll(/`(\/[^`\s]*)`/g)) {
    const raw = m[1];
    const brace = /^(.*)\{([^}]+)\}(.*)$/.exec(raw);
    if (brace) for (const part of brace[2].split(",")) out.add(`${brace[1]}${part.trim()}${brace[3]}`);
    else out.add(raw);
  }
  return out;
}
const keywordPaths = docPaths(KEYWORDS);
const blogSlugs = new Set([...BLOGPLAN.matchAll(/`([a-z0-9-]+)`/g)].map((m) => m[1]));

/** Routes that need no keyword row, and why */
const ROW_ALLOW = [
  [/^\/(privacy-policy|terms|editorial-policy)$/, "legal / policy page, no search intent"],
  [/^\/blog\/category\/[^/]+$/, "blog category hub (crawl path)"],
  [/^\/blog\/page\/\d+$/, "blog pagination (crawl path)"],
  [/^\/case-studies(\/branding)?(\/[^/]+)?$/, "proof page: '[client] case study' long tail (KEYWORDS §1.1)"],
  [/^\/industries$/, "industries hub (navigational)"],
  [/^\/work\/[^/]+$/, "client + deliverable long tail via /work/{slug} (KEYWORDS §1.1)"],
  // the proposals (10 Oct 2026, docs/research/proposals-2026-10-10/plan.md §3): each page targets its own
  // solution + place long tail through its content file's title and slug (src/content/proposals/<slug>.ts)
  [/^\/proposals\/[^/]+$/, "proposal page: its solution + place long tail, from its content file (proposals plan §3)"],
  [/^\/proposals$/, "proposals hub: noindex until it lists 3 proposals (proposals plan §1)"],
];
const rowAllowed = (p) => ROW_ALLOW.find(([re]) => re.test(p));

/** Split a markdown table row on unescaped pipes */
function cells(line) {
  return line
    .trim()
    .replace(/^\||\|$/g, "")
    .split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, "|"));
}

/** path → expected rendered title, from KEYWORDS §1.1–§1.3 and §1.4a, the buyer pages (+ the Dubai hub in §1.5) */
function keywordTitles() {
  const map = new Map();
  const section = (from, to) => {
    const a = KEYWORDS.indexOf(from);
    const b = KEYWORDS.indexOf(to, a + 1);
    return a < 0 ? "" : KEYWORDS.slice(a, b < 0 ? undefined : b);
  };
  // "### 1.3" stops at "### 1.4" (the industries' gate table, which has no Title column): its heading comes
  // before "### 1.4a", so indexOf finds it first
  for (const [from, to] of [
    ["### 1.1", "### 1.2"],
    ["### 1.2", "### 1.3"],
    ["### 1.3", "### 1.4"],
    ["### 1.4a", "### 1.5"],
  ]) {
    const lines = section(from, to).split("\n").filter((l) => l.trim().startsWith("|"));
    if (lines.length < 3) continue;
    const head = cells(lines[0]);
    const ti = head.findIndex((h) => /^title/i.test(h));
    if (ti < 0) continue;
    for (const line of lines.slice(2)) {
      const row = cells(line);
      const raw = (row[ti] ?? "").replace(/\*/g, "");
      if (!raw || raw === "—") continue;
      // "(absolute, 51)": the page renders the title as written, without " | Marketlube". A note may follow the
      // count after a semicolon, "(absolute, 60; the city kept for …)" (push 22's 00741cd wrote one, which read
      // as part of the title until 9 Oct 2026)
      const absolute = /\(absolute,?\s*\d+(?:;[^)]*)?\)\s*$/i.test(raw);
      const t = raw.replace(/\s*\((?:absolute,?\s*)?\d+(?:;[^)]*)?\)\s*$/i, "").trim();
      if (!t) continue;
      const full = absolute || t.includes(SUFFIX.trim()) ? t : `${t}${SUFFIX}`;
      // the title belongs to the row's own URLs, not to brace-expanded children
      // ("`/case-studies` + `/case-studies/{xale,…}`": the hub title only)
      for (const m of row[0].matchAll(/`(\/[^`\s{}]*)`/g)) map.set(m[1], full);
    }
  }
  const dubai = /Title \*([^*]+)\* \(absolute/.exec(section("### 1.5", "### 1.6"));
  if (dubai) map.set("/digital-marketing-agency-dubai", dubai[1].trim());
  return map;
}
const expectedTitles = keywordTitles();

/* ———————————————— source data (placeholders, flags) ———————————————— */

const src = (p) => read(path.join(ROOT, p));
const SITE_TS = src("src/content/site.ts");
/** site.ts as data (plain data, no runtime imports): the authors' proof flags here, the stats mirror below */
const siteData = await loadData("src/content/site.ts");

/**
 * Person pages (PRACTICES §2.6, consultant release): a title word claims an
 * expertise, and each one needs its flags in the site.ts author registry
 * (each set with a dated comment) and its proof linked on the built page.
 * `flags` are the booleans on authors[key]; `proof` checks the page's links
 * and visible text and says what is missing.
 */
const authorFlags = (key) => siteData.authors?.[key] ?? {};
/** Posts that back "AI Consultant": at least two linked */
const AI_POSTS = [
  "ai-agents-for-business",
  "ai-automation-cost-india",
  "ai-in-crm",
  "ai-in-erp",
  "ai-lead-scoring",
  "llm-integration-guide",
  "whatsapp-ai-chatbot-business",
  "how-to-use-ai-in-business-operations",
].map((s) => `/blog/${s}`);
/** Campaign case studies that back "Marketing Consultant": at least three linked */
const CAMPAIGN_STUDIES = [
  "clarix",
  "vona-school-of-design",
  "skymark-education",
  "hiline-developers",
  "big-deals-realtors",
  "luxart-builders",
  "diyes",
  "tasheel-moral-academy",
  "willmount",
].map((s) => `/case-studies/${s}`);
const PROOF_WORDS = [
  {
    word: "SEO Expert",
    re: /\bseo expert\b/i,
    flags: ["rankingProof"],
    proof: (links, text) => [
      ...([...links].some((l) => /^\/case-studies\/./.test(l)) ? [] : ["a link to a /case-studies/ page"]),
      ...(/seen on google/i.test(text) ? [] : ['a "Seen on Google" row']),
    ],
  },
  {
    word: "AI Consultant",
    re: /\bai consultant\b/i,
    flags: ["aiProof"],
    proof: (links) => {
      const n = AI_POSTS.filter((l) => links.has(l)).length;
      return [
        ...["https://www.xale.in/ai-crm", "/services/ai-automation"].filter((l) => !links.has(l)).map((l) => `a link to ${l}`),
        ...(n >= 2 ? [] : [`links to two of the AI posts (${n} found: ${AI_POSTS.map((l) => l.slice(6)).join(", ")})`]),
      ];
    },
  },
  {
    word: "Marketing Consultant",
    re: /\b(?:digital\s+)?marketing\s+consultant\b/i,
    flags: ["campaignProof", "bioApproved"],
    proof: (links) => {
      const n = CAMPAIGN_STUDIES.filter((l) => links.has(l)).length;
      return n >= 3 ? [] : [`links to three campaign case studies (${n} found)`];
    },
  },
];
/** The flags a title's expertise words need */
const flagsBehind = (title) => [...new Set(PROOF_WORDS.filter((w) => w.re.test(title)).flatMap((w) => w.flags))];
/**
 * What a person page may show instead of its registry title, and only while
 * the flags behind the registry title are not all true: the SEO-only title
 * (it needs rankingProof itself, person-proof checks that), then the
 * founder profile.
 */
const PERSON_FALLBACK = new Map([
  ["/people/althameem-ali", ["SEO Expert in Kerala: Althameem Ali, Calicut | Marketlube", "Althameem Ali, Co-founder of Marketlube, Calicut"]],
  ["/people/fidal-p", ["Fidal P, Co-founder of Marketlube, Calicut"]],
]);

/** Every <a href> on a page, in one comparable form: our own as a path, others as written, no #hash, ?query or trailing slash */
function pageLinks(html) {
  const out = new Set();
  for (const m of html.matchAll(/<a\s[^>]*?\bhref="([^"]*)"/gi)) {
    let href = decode(m[1]).split("#")[0].split("?")[0];
    if (href.startsWith(SITE)) href = href.slice(SITE.length) || "/";
    if (href.length > 1) href = href.replace(/\/$/, "");
    if (href) out.add(href);
  }
  return out;
}

/**
 * The Healthy Sugar Company (CONSENT-REGISTER §1, consultant spec §1 rule
 * 7). Its figures are two things in the same 30 days, never divided, and
 * every page that prints one carries the partner disclosure. Checked in a
 * window around each "Healthy Sugar" in a page's visible text (and in
 * llms.txt), so a page that names the brand and an unrelated "30 days"
 * elsewhere doesn't trip it. If a neighbouring card trips a rule on a built
 * page, narrow the window (250); never add a page exception.
 */
const HSC_NAME = /Healthy Sugar/g;
const HSC_WINDOW = 400;
const HSC_DISCLOSURE = "is a small partner in The Healthy Sugar Company";
const HSC_FIGURES = /1,000\+?\s*units|₹\s?3,000 a day|₹\s?399|\b30 days\b/gi;
const HSC_NEVER = [
  /\bper unit\b|₹\s?[\d,]+ a unit|\bROAS\b|return on ad spend|\bfirst 1,000\b|\blaunch month\b|\brevenue\b|₹\s?399/gi,
  // only the two published store facts ever appear: its first store (Shopify, our build) and our inputs on today's
  /\b(?:re-?buil[dt]\w*|revamp\w*|re-?platform\w*|migrat\w*|new store|next store)\b/gi,
];
/** Each match of `re` within HSC_WINDOW characters of a "Healthy Sugar", with its context */
function nearHsc(text, re) {
  const names = [...text.matchAll(HSC_NAME)].map((m) => [m.index, m.index + m[0].length]);
  if (!names.length) return [];
  const hits = [];
  for (const m of text.matchAll(re)) {
    const [a, b] = [m.index, m.index + m[0].length];
    if (names.some(([s, e]) => Math.max(0, a - e, s - b) <= HSC_WINDOW))
      hits.push(`"${m[0]}" in …${text.slice(Math.max(0, a - 60), b + 40).replace(/\s+/g, " ").trim()}…`);
  }
  return hits;
}
function hscChecks(where, text) {
  const figures = nearHsc(text, HSC_FIGURES);
  if (figures.length && !text.includes(HSC_DISCLOSURE))
    fail("hsc-disclosure", where, `an HSC figure without the partner disclosure ("Althameem Ali, Marketlube's co-founder, is a small partner in The Healthy Sugar Company."): ${figures[0]}`);
  for (const re of HSC_NEVER) for (const hit of nearHsc(text, re)) fail("hsc-wording", where, `never near The Healthy Sugar Company: ${hit}`);
}

/** "free consultation": the hour is paid, and free for Marketlube clients (critique 1.4a). The live clinic post uses the phrase correctly, so only these */
const FREE_CONSULT = /free\s+consultation/i;
const FREE_CONSULT_PAGES = (p) => p.startsWith("/people/") || p === "/business-consultation";

const between = (text, start, endRe = /\n\];/) => {
  const a = text.indexOf(start);
  if (a < 0) return "";
  const rest = text.slice(a);
  const b = rest.search(endRe);
  return b < 0 ? rest : rest.slice(0, b);
};

function conceptProjects() {
  const out = [];
  for (const f of ["src/content/projects/concepts-a.ts", "src/content/projects/concepts-b.ts"]) {
    if (!exists(path.join(ROOT, f))) continue;
    for (const m of src(f).matchAll(/slug:\s*"([^"]+)",\s*\n\s*title:\s*"([^"]+)"/g)) out.push({ slug: m[1], title: m[2] });
  }
  return out;
}

function placeholderQuotes() {
  const f = "src/content/testimonials.ts";
  if (!exists(path.join(ROOT, f))) return [];
  const text = src(f);
  const out = [];
  // each object literal that is a placeholder
  for (const m of text.matchAll(/\{[^{}]*?quote:\s*"((?:[^"\\]|\\.)+)"[^{}]*?placeholder:\s*true[^{}]*?\}/g)) {
    out.push(m[1].replace(/\\(.)/g, "$1"));
  }
  return out;
}

function placeholderOpenings() {
  const f = "src/content/company.ts";
  if (!exists(path.join(ROOT, f))) return [];
  const block = between(src(f), "placeholderOpenings");
  return [...block.matchAll(/slug:\s*"[^"]+",\s*\n\s*title:\s*"([^"]+)"/g)].map((m) => m[1]);
}

function conceptStores() {
  const f = "src/content/showcase/ecommerce.ts";
  if (!exists(path.join(ROOT, f))) return [];
  return [...src(f).matchAll(/name:\s*"([^"]+)",\s*\n\s*concept:\s*true/g)].map((m) => m[1]);
}

/* ———————————————— checks: per page ———————————————— */

/**
 * "Studio" is fine for other businesses (a photo or film set, "Looker
 * Studio", ReelsBuddy's shoot floor, a client's interiors studio). It is
 * never Marketlube (PRACTICES §1.11): flag first-person and Marketlube-named
 * uses only.
 */
const STUDIO_BAD = [
  /\bour\s+(?:own\s+)?(?:design\s+|creative\s+|digital\s+|video\s+|branding\s+|in-house\s+)?studio\b/i,
  /\bmarketlube(?:['’]s)?\s+(?:is\s+an?\s+)?(?:[a-z-]+\s+)?studio\b/i,
  /\bstudio\s*(?:[-–—|:]\s*)?marketlube\b/i,
  /\bwe(?:['’]re|\s+are)\s+an?\s+(?:[a-z-]+\s+){0,2}studio\b/i,
  /\b(?:join|visit|inside)\s+(?:the|our)\s+studio\b/i,
];
const STUDIO_OK_CONTEXT = /reels\s*buddy|looker\s+studio/i;

function studioHits(text) {
  const hits = [];
  for (const m of text.matchAll(/.{0,50}\bstudios?\b.{0,50}/gi)) {
    const ctx = m[0];
    if (STUDIO_BAD.some((re) => re.test(ctx)) && !STUDIO_OK_CONTEXT.test(ctx)) hits.push(ctx.trim());
  }
  return hits;
}

/**
 * Em dashes and spaced en dashes read as AI-written (founder, 30 Sep 2026;
 * BUILD-GUIDE, Art direction v3). Checked in everything a visitor, screen
 * reader, crawler or share card sees: the HTML with <style> and non-JSON-LD
 * <script> removed, so attributes (alt, aria-label, title), meta tags and
 * JSON-LD stay in scope. Unspaced ranges ("4–6 weeks", "Mon–Sat") are fine.
 */
const DASH = /—|\s–(?=\s)/g;
function dashHits(text) {
  const plain = decode(text).replace(/\\u2014/gi, "—").replace(/\\u2013/gi, "–");
  return [...plain.matchAll(DASH)].map((m) =>
    plain
      .slice(Math.max(0, m.index - 45), m.index + m[0].length + 45)
      .replace(/\s+/g, " ")
      .trim(),
  );
}
const visibleHtml = (html) =>
  html
    .replace(/<script\b(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, ""); // React's text-node separators ("am –<!-- --> 6:30")

/**
 * Words run together in an H1 (SEO-V2 §5.1 #8b, 4 Oct 2026). A heading built
 * from separate elements ("…the Gulf" in one span, "We make brands…" in the
 * next) shows as two lines, but with only a tag between them its text, the
 * part Bing, AI crawlers and anything reading the raw HTML get, says
 * "GulfWe". Only joins where the text crosses a tag or a comment count, so a
 * word written in one piece ("HiLITE", "ReelsBuddy", "WooCommerce") never
 * trips it. Two kinds:
 *   - a lowercase letter, then an uppercase one ("Gulf|We"), unless the
 *     joined word is written whole somewhere in the build (a camel-case
 *     name styled in two spans);
 *   - any character, then a letter, digit or opening quote across a line
 *     break: a <br>, or the end or start of a block (a block-level tag, or
 *     a class of "block", "flex" or "grid"): "studies.|Work", "TBJ|Brand",
 *     "brands|impossible". Punctuation that closes the line before it
 *     ("Bosq" + ": ") is fine.
 */
const BLOCK_TAGS = new Set(["br", "div", "p", "li", "ul", "ol", "section", "article", "header", "footer", "figure", "figcaption", "blockquote", "h1", "h2", "h3", "h4", "h5", "h6"]);
const VOID_TAGS = new Set(["br", "img", "wbr", "hr", "input", "source", "meta", "link"]);
const isBlockTag = (tag, name) => BLOCK_TAGS.has(name) || /(?:^|\s)(?:block|flex|grid)(?:\s|$)/.test(attr(tag, "class") ?? "");
let camelWords; // camel-case words written in one piece somewhere in the build (built on the first candidate)
function wholeCamelWords() {
  if (camelWords) return camelWords;
  camelWords = new Set();
  for (const { html } of pages.values())
    for (const run of visibleHtml(html).split(/<[^>]+>/))
      for (const m of decode(run).matchAll(/\p{L}*\p{Ll}\p{Lu}\p{L}*/gu)) camelWords.add(m[0]);
  return camelWords;
}
function h1Joins(h1) {
  const parts = h1.replace(/^<h1\b[^>]*>|<\/h1>$/gi, "").split(/(<!--[\s\S]*?-->|<[^>]+>)/);
  const open = []; // { name, block }
  const joins = [];
  let text = "";
  let crossed = false; // a tag or comment since the last text
  let line = false; // ...and one of them breaks the line
  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith("<!--")) {
      crossed = true;
      continue;
    }
    if (part.startsWith("<")) {
      crossed = true;
      const name = (/^<\/?([a-z0-9-]+)/i.exec(part)?.[1] ?? "").toLowerCase();
      if (part.startsWith("</")) {
        // close up to the matching element; a block among them ends a line
        let k = open.length - 1;
        while (k >= 0 && open[k].name !== name) k--;
        if (k >= 0) {
          if (open.slice(k).some((e) => e.block)) line = true;
          open.length = k;
        }
      } else {
        const block = isBlockTag(part, name);
        if (block) line = true;
        if (!VOID_TAGS.has(name) && !part.endsWith("/>")) open.push({ name, block });
      }
      continue;
    }
    const t = decode(part);
    if (!t) continue;
    if (crossed && text) {
      const a = text.at(-1);
      const b = t[0];
      const at = `${text.slice(-14)}|${t.slice(0, 14)}`.replace(/\s+/g, " ");
      if (!/\s/.test(a) && !/\s/.test(b)) {
        if (line && /[\p{L}\p{N}"'“‘(]/u.test(b)) joins.push(at);
        else if (/\p{Ll}/u.test(a) && /\p{Lu}/u.test(b)) {
          const word = `${/\p{L}*$/u.exec(text)[0]}${/^\p{L}*/u.exec(t)[0]}`;
          if (!wholeCamelWords().has(word)) joins.push(at);
        }
      }
    }
    text += t;
    crossed = false;
    line = false;
  }
  return joins;
}

/**
 * HTML weight per page, uncompressed as Googlebot counts it (SEO-V2 §5.2
 * #13): Google reads only the first 2 MB of an HTML file, so a page warns
 * past 1 MB and fails past 1.5 MB (the home page, the heaviest, was 855 KB
 * at push 11).
 */
const HTML_WARN = 1_000_000;
const HTML_FAIL = 1_500_000;
const kb = (n) => `${Math.round(n / 1000)} KB`;
const heavyPages = [];
let heaviest = { p: "", bytes: 0 };

const siteGraphIds = new Set();
const concepts = LIVE ? conceptProjects() : [];
const quotes = LIVE ? placeholderQuotes() : [];
const openings = LIVE ? placeholderOpenings() : [];
const stores = LIVE ? conceptStores() : [];

for (const [p, pg] of pages) {
  const { html, title, description, robots, h1s } = pg;
  const indexable = !pageNoindex(robots);

  // title
  if (!title) fail("title", p, "missing <title>");
  else if (title.length > 60) fail("title", p, `${title.length} chars (max 60 incl. suffix): "${title}"`);
  if (title && /\bbest\b/i.test(title)) fail("best", p, `"best" in the title: "${title}"`);

  // expected title (KEYWORDS §1); a person page may fall back while its registry title's flags are not all true
  const want = expectedTitles.get(p);
  const personKey = p.startsWith("/people/") ? p.slice("/people/".length) : undefined;
  if (want && title && title !== want) {
    const held = personKey !== undefined && !flagsBehind(want).every((f) => authorFlags(personKey)[f] === true);
    const personFallback = held && (PERSON_FALLBACK.get(p) ?? []).includes(title);
    if (!personFallback) fail("keyword-title", p, `title "${title}" ≠ SEO-KEYWORDS "${want}"`);
  }

  // person-proof: each expertise word in a person page's title needs its flags and its linked proof (PRACTICES §2.6)
  if (personKey !== undefined && title) {
    const flags = authorFlags(personKey);
    let links;
    for (const w of PROOF_WORDS) {
      if (!w.re.test(title)) continue;
      const off = w.flags.filter((f) => flags[f] !== true);
      if (off.length) fail("person-proof", p, `"${w.word}" in the title, but ${off.join(" and ")} ${off.length > 1 ? "are" : "is"} not true for "${personKey}" in src/content/site.ts`);
      links ??= pageLinks(html);
      const missing = w.proof(links, stripTags(html));
      if (missing.length) fail("person-proof", p, `"${w.word}" in the title, but the page lacks ${missing.join("; ")}`);
    }
  }

  // description (indexable pages)
  if (indexable) {
    if (!description) fail("description", p, "missing meta description");
    else if (description.length < 140 || description.length > 160)
      fail("description", p, `${description.length} chars (140–160): "${description}"`);
  }

  // H1
  if (h1s.length !== 1) fail("h1", p, `${h1s.length} <h1> elements (exactly 1)`);
  for (const h of h1s) if (/\bbest\b/i.test(h)) fail("best", p, `"best" in the H1: "${h}"`);
  for (const raw of pg.h1Html)
    for (const j of h1Joins(raw))
      fail("h1-join", p, `words run together in the H1's text: "…${j}…" (a tag but no space at "|": add {" "} between the elements)`);

  // HTML weight
  const bytes = Buffer.byteLength(html);
  if (bytes > HTML_FAIL) fail("html-size", p, `${kb(bytes)} of HTML (max ${kb(HTML_FAIL)}: Googlebot reads only the first 2 MB)`);
  else if (bytes > HTML_WARN) heavyPages.push(`${p} ${kb(bytes)}`);
  if (bytes > heaviest.bytes) heaviest = { p, bytes };

  // share card (PRACTICES §3): every page carries og:image
  if (!/<meta\s+property="og:image"\s+content="[^"]+"/i.test(html)) fail("og-image", p, "no og:image");

  // hreflang
  if (/<link[^>]+hreflang=/i.test(html)) fail("hreflang", p, "hreflang link present (KEYWORDS §2: none on .in until the .ae pairs)");

  // canonical and og:url: the page's own URL in the one form (page-url.ts; the homepage with its slash)
  const canonical = /<link rel="canonical" href="([^"]*)"/i.exec(html)?.[1];
  const ogUrl = /<meta property="og:url" content="([^"]*)"/i.exec(html)?.[1];
  if (canonical === undefined) {
    if (indexable) fail("root-url", p, "no canonical link");
  } else if (decode(canonical) !== pageUrlOf(p)) fail("root-url", p, `canonical ${decode(canonical)} (want ${pageUrlOf(p)})`);
  if (ogUrl !== undefined && decode(ogUrl) !== pageUrlOf(p)) fail("root-url", p, `og:url ${decode(ogUrl)} (want ${pageUrlOf(p)})`);

  // gmail
  if (/@gmail/i.test(html)) fail("gmail", p, "a Gmail address in the HTML (public email is hello@marketlube.in)");

  // studio
  const text = stripTags(html);
  for (const hit of studioHits(`${text} ${description ?? ""}`)) fail("studio", p, `"studio" used for Marketlube? …${hit}…`);

  // The Healthy Sugar Company: the partner disclosure beside any figure, and the never-list
  hscChecks(p, text);
  // SpiderWorks plan 24b-6: any mention of The Healthy Sugar Company in <main> of an indexable page carries the partner disclosure
  if (indexable) {
    const mainText = stripTags(/<main[\s\S]*?<\/main>/i.exec(html)?.[0] ?? "");
    if (/Healthy Sugar/.test(mainText) && !mainText.includes(HSC_DISCLOSURE))
      fail("hsc-disclosure", p, "names The Healthy Sugar Company in <main> without the partner disclosure");
  }

  // "free consultation" on the consultation pages (anywhere in the HTML: text, attributes, JSON-LD)
  if (FREE_CONSULT_PAGES(p) && FREE_CONSULT.test(decode(html)))
    fail("free-consultation", p, `"free consultation" (the hour is paid, and free for Marketlube clients)`);

  // dashes
  for (const hit of dashHits(visibleHtml(html))) fail("dashes", p, `em dash or spaced en dash in the HTML: …${hit}…`);

  // JSON-LD
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  const declared = new Set();
  const refs = [];
  let graphSeen = false;
  const visit = (node, top) => {
    if (Array.isArray(node)) return node.forEach((n) => visit(n, false));
    if (!node || typeof node !== "object") return;
    const keys = Object.keys(node).filter((k) => k !== "@context");
    if (typeof node["@id"] === "string") {
      if (keys.length === 1) refs.push(node["@id"]);
      else declared.add(node["@id"]);
    }
    for (const k of keys) if (k !== "@id") visit(node[k], false);
  };
  for (const [, raw] of blocks) {
    let data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      fail("json-ld", p, `ld+json does not parse: ${e.message}`);
      continue;
    }
    if (data && data["@graph"]) {
      graphSeen = true;
      for (const n of data["@graph"]) if (n && n["@id"]) siteGraphIds.add(n["@id"]);
    }
    visit(data, true);
    const bare = (v) =>
      Array.isArray(v) ? v.some(bare) : v && typeof v === "object" ? Object.values(v).some(bare) : v === SITE;
    if (bare(data)) fail("root-url", p, `JSON-LD states the homepage as the bare "${SITE}" (want "${SITE}/")`);
  }
  if (!graphSeen) fail("json-ld", p, "site graph (@graph with /#organization) missing");
  for (const r of refs) if (!declared.has(r)) fail("json-ld", p, `@id reference ${r} is not declared on the page`);

  // A1: placeholders on the live site
  if (LIVE) {
    const plain = decode(html);
    for (const c of concepts) {
      if (plain.includes(`/work/${c.slug}`) || plain.includes(`"${c.slug}"`)) fail("placeholder", p, `concept project slug "${c.slug}"`);
      if (plain.includes(c.title)) fail("placeholder", p, `concept project "${c.title}"`);
    }
    for (const q of quotes) if (plain.includes(q.slice(0, 60))) fail("placeholder", p, `placeholder testimonial "${q.slice(0, 50)}…"`);
    for (const o of openings) if (plain.includes(o)) fail("placeholder", p, `placeholder opening "${o}"`);
    for (const s of stores) if (plain.includes(s)) fail("placeholder", p, `concept store "${s}"`);
  }
}

notes.push(
  `html: heaviest ${heaviest.p} ${kb(heaviest.bytes)}${heavyPages.length ? `; WARNING, over ${kb(HTML_WARN)}: ${heavyPages.join(", ")}` : ` (warn above ${kb(HTML_WARN)}, fail above ${kb(HTML_FAIL)})`}`,
);

/* ———————————————— checks: sitemaps ⇄ pages ———————————————— */

for (const [u, child] of sitemap) {
  const pg = pages.get(u);
  if (!pg) {
    if (wentLiveInBuild(u)) notes.push(`${u}: went public during the build, in ${child} and rendered on its first request`);
    else fail("sitemap", u, `in ${child} but no prerendered page`);
    continue;
  }
  if (pageNoindex(pg.robots)) fail("sitemap", u, `in ${child} but the page says ${pg.robots}`);
}
for (const [p, pg] of pages) {
  if (pageNoindex(pg.robots)) continue;
  if (/^\/blog\/page\/\d+$/.test(p)) continue; // pagination: crawl paths, not landing pages
  if (!sitemap.has(p)) fail("sitemap", p, "indexable page missing from every sitemap");
}

// a sitemap URL must answer 200 itself, never through a redirect
const manifestFile = path.join(NEXT_DIR, "routes-manifest.json");
if (exists(manifestFile)) {
  const redirects = (JSON.parse(read(manifestFile)).redirects ?? []).filter((r) => !r.internal && !r.has?.length);
  for (const u of sitemap.keys()) {
    const r = redirects.find((x) => new RegExp(x.regex).test(u));
    if (r) fail("sitemap", u, `listed, but redirects (${r.source} → ${r.destination})`);
  }
}

/* ———————————————— checks: video sitemap ———————————————— */

/** ISO 8601 duration → seconds ("PT1M15S" → 75), as src/lib/sitemap.ts isoSeconds */
const isoSec = (d) => {
  const m = typeof d === "string" ? /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(d) : null;
  return m && d !== "PT" ? Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0) : undefined;
};
/** Every VideoObject in a page's JSON-LD, in document order */
function pageVideoObjects(html) {
  const out = [];
  const walkLd = (n) => {
    if (Array.isArray(n)) return n.forEach(walkLd);
    if (!n || typeof n !== "object") return;
    if (n["@type"] === "VideoObject") out.push(n);
    Object.values(n).forEach(walkLd);
  };
  for (const [, raw] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      walkLd(JSON.parse(raw));
    } catch {
      /* reported by the JSON-LD check */
    }
  }
  return out;
}
const robotsTxt = body("robots.txt.body") ?? "";
const disallowed = [...robotsTxt.matchAll(/^Disallow:\s*(\S+)/gim)].map((m) => m[1]);
const VIDEO_HOSTS = new Set(["marketlube.in", "res.cloudinary.com"]);
const videoPagesInBuild = [...pages].filter(([, pg]) => !pageNoindex(pg.robots) && pg.html.includes('"VideoObject"'));
if (videoPagesInBuild.length && !videoXml) fail("video-sitemap", "/sitemap.xml", `no ${VIDEO_CHILD} in the index, but ${videoPagesInBuild.map(([p]) => p).join(", ")} carry VideoObject`);
if (videoXml) {
  if (!videoXml.includes('xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"'))
    fail("video-sitemap", `/${VIDEO_CHILD}`, "no xmlns:video namespace (http://www.google.com/schemas/sitemap-video/1.1)");
  const listed = new Map(); // path → [{ field: value }]
  for (const [, block] of videoXml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const u = urlsIn(`<loc>${/<loc>([^<]+)<\/loc>/.exec(block)?.[1] ?? ""}</loc>`)[0];
    if (listed.has(u)) fail("video-sitemap", u, "listed twice");
    listed.set(
      u,
      [...block.matchAll(/<video:video>([\s\S]*?)<\/video:video>/g)].map(([, v]) =>
        Object.fromEntries([...v.matchAll(/<video:([a-z_]+)>([^<]*)<\/video:\1>/g)].map(([, k, val]) => [k, decode(val)])),
      ),
    );
  }
  for (const [p] of videoPagesInBuild) if (!listed.has(p)) fail("video-sitemap", p, `carries VideoObject JSON-LD but is not in ${VIDEO_CHILD}`);
  for (const [u, entries] of listed) {
    const pg = pages.get(u);
    if (!pg) {
      fail("video-sitemap", u, "no prerendered page");
      continue;
    }
    if (!sitemap.has(u)) fail("video-sitemap", u, "not in the page sitemaps (a video page must be indexable and listed)");
    const nodes = pageVideoObjects(pg.html);
    if (nodes.length !== entries.length) fail("video-sitemap", u, `${entries.length} <video:video> but ${nodes.length} VideoObjects on the page`);
    nodes.slice(0, entries.length).forEach((n, i) => {
      const e = entries[i];
      const want = {
        thumbnail_loc: n.thumbnailUrl,
        title: n.name,
        description: n.description,
        content_loc: n.contentUrl,
        player_loc: n.embedUrl,
        duration: isoSec(n.duration) === undefined ? undefined : String(isoSec(n.duration)),
        publication_date: n.uploadDate,
      };
      for (const [k, v] of Object.entries(want))
        if ((e[k] ?? undefined) !== (v ?? undefined)) fail("video-sitemap", u, `film ${i + 1} ${k}: sitemap "${e[k] ?? ""}" ≠ JSON-LD "${v ?? ""}"`);
      if (!e.content_loc && !e.player_loc) fail("video-sitemap", u, `film ${i + 1}: neither content_loc nor player_loc`);
      if (e.content_loc && e.content_loc === pageUrlOf(u)) fail("video-sitemap", u, `film ${i + 1}: content_loc is the page itself`);
      if ((e.description ?? "").length > 2048) fail("video-sitemap", u, `film ${i + 1}: description over 2048 characters`);
      for (const k of ["thumbnail_loc", "content_loc", "player_loc"]) {
        if (!e[k]) continue;
        let url;
        try {
          url = new URL(e[k]);
        } catch {
          fail("video-sitemap", u, `film ${i + 1} ${k} is not an absolute URL: ${e[k]}`);
          continue;
        }
        if (url.protocol !== "https:" || !VIDEO_HOSTS.has(url.host)) fail("video-sitemap", u, `film ${i + 1} ${k} not https on ${[...VIDEO_HOSTS].join(" or ")}: ${e[k]}`);
        if (url.host === "marketlube.in" && disallowed.some((d) => url.pathname.startsWith(d))) fail("video-sitemap", u, `film ${i + 1} ${k} is disallowed by robots.txt: ${url.pathname}`);
      }
    });
  }
  notes.push(`video sitemap: ${listed.size} pages, ${[...listed.values()].reduce((a, e) => a + e.length, 0)} films`);
}

// llms.txt lists only indexable URLs
for (const m of llms.matchAll(/\]\((https:\/\/marketlube\.in[^)\s]*)\)/g)) {
  const u = m[1].replace(SITE, "").split("#")[0] || "/";
  if (u.endsWith(".xml")) continue;
  if (!sitemap.has(u)) fail("llms", u, "linked from llms.txt but not in the sitemaps");
}
if (/@gmail/i.test(llms)) fail("gmail", "/llms.txt", "a Gmail address");
hscChecks("/llms.txt", llms.replace(/\s+/g, " "));

// the consultation form's own source (src/components/consult/**): never "free consultation" in its copy or comments
const CONSULT_SRC = path.join(ROOT, "src/components/consult");
if (exists(CONSULT_SRC))
  for (const f of walk(CONSULT_SRC))
    if (FREE_CONSULT.test(read(f))) fail("free-consultation", path.relative(ROOT, f), `"free consultation" in the source (the hour is paid, and free for Marketlube clients)`);
if (llms.includes(`](${SITE})`)) fail("root-url", "/llms.txt", `links the homepage as the bare "${SITE}" (want "${SITE}/")`);
for (const child of childNames)
  if ((body(`${child}.body`) ?? "").includes(`<loc>${SITE}</loc>`)) fail("root-url", `/${child}`, `<loc>${SITE}</loc> (want ${SITE}/)`);
for (const [where, text] of [
  ["/llms.txt", llms],
  ["/manifest.webmanifest", body("manifest.webmanifest.body") ?? ""],
])
  for (const hit of dashHits(text)) fail("dashes", where, `em dash or spaced en dash: …${hit}…`);
for (const child of childNames) if (/@gmail/i.test(body(`${child}.body`) ?? "")) fail("gmail", `/${child}`, "a Gmail address");

/* ———————————————— checks: scheduled posts ———————————————— */

// A scheduled post exists nowhere in the build. A link to it from another post's body or from page
// copy (LinkedText, CopyLink: isHeldPost in src/lib/blog.ts) renders as plain text until its day
// (components/blog/scheduled-links.ts); a link from anywhere else fails here.
if (scheduledPosts.length) {
  const when = new Map(scheduledPosts.map((p) => [p.slug, istLabel(p.at)]));
  const slugs = [...when.keys()].map((sl) => sl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  // our own URLs only: relative, or on marketlube.in (another site's /blog/<same slug> is not ours)
  const url = new RegExp(`(?<=^|[^a-z0-9.-]|marketlube\\.in)/blog/(${slugs})(?![a-z0-9-])`);
  // a served snapshot also holds each requested post's own cached 404 (blog/<slug>.html, .rsc, .segments/): not a page
  const ownFiles = new RegExp(`^blog/(${slugs})[./]`);
  for (const [slug, at] of when) if (pages.has(`/blog/${slug}`)) fail("scheduled", `/blog/${slug}`, `prerendered, but scheduled for ${at}`);
  for (const file of walk(APP)) {
    const rel = path.relative(APP, file).replace(/\\/g, "/");
    if (!/\.(html|rsc)$|\.(xml|txt|json|webmanifest)\.body$/.test(rel) || ownFiles.test(rel)) continue;
    const m = url.exec(read(file));
    if (m) fail("scheduled", rel, `carries /blog/${m[1]}, which is scheduled for ${when.get(m[1])}`);
  }
}
notes.push(
  `posts: ${posts.length - scheduledPosts.length} published, ${scheduledPosts.length} scheduled` +
    (scheduledPosts.length ? ` (next: ${scheduledPosts[0].slug}, ${istLabel(scheduledPosts[0].at)})` : ""),
);

// ≤ 12 indexed commercial city / market pages (root-level /{service}-{company|agency}-{place}). The industry website
// pages (28 Oct 2026) are not places: /travel-agency-website-design only looks like one, so the fourteen are left out by name
const { INDUSTRY_WEB_PAGES } = await import("./lib/it-lint.mjs");
const geo = [...sitemap.keys()].filter((u) => /^\/[a-z0-9-]+-(company|agency)-[a-z0-9-]+$/.test(u) && !INDUSTRY_WEB_PAGES.includes(u));
if (geo.length > 12) fail("geo-cap", "sitemaps", `${geo.length} indexed city/market pages (max 12): ${geo.join(", ")}`);
notes.push(`geo pages indexed: ${geo.length}/12`);

/* ———————————————— checks: buyer pages and their family (push 23, spec §4.7) ———————————————— */

const BUYER_PATH = /^\/industries\/([^/]+)\/([^/]+)$/;
const hubOf = (p) => `/industries/${BUYER_PATH.exec(p)[1]}`;
const buyerPages = [...pages.keys()].filter((p) => BUYER_PATH.test(p));
const openBuyers = buyerPages.filter((p) => sitemap.has(p) && !pageNoindex(pages.get(p).robots));
/** A post's body (front matter off), or undefined while it has no file */
const postBody = (slug) => {
  const f = path.join(POSTS_DIR, `${slug}.md`);
  return exists(f) ? getFrontmatter(read(f)).strippedSource : undefined;
};

// island: an indexable buyer page and its hub link each other from <main>, outside the breadcrumb
for (const p of openBuyers)
  for (const gap of BL.islandGaps(p, pages.get(p).html, hubOf(p), pages.get(hubOf(p))?.html)) fail("island", p, gap);

// overlap: 8-word sequences of visible main text, at most 20% of the smaller side's
/** The post that owns a buyer page's ground (its first money link points there), and the hub sections' post */
const OVERLAP_POSTS = new Map([["/industries/education/study-abroad-consultancies", ["education-consultancy-marketing-strategy"]]]);
const SECTION_POSTS = new Map([["/industries/education", ["digital-marketing-for-educational-institutions"]]]);
const overlapPairs = []; // [name a, text a, name b, text b]
const mainText = (p) => BL.visibleMainText(pages.get(p).html);
for (const [i, p] of openBuyers.entries()) {
  if (pages.has(hubOf(p))) overlapPairs.push([hubOf(p), mainText(hubOf(p)), p, mainText(p)]);
  for (const q of openBuyers.slice(i + 1)) overlapPairs.push([p, mainText(p), q, mainText(q)]);
  for (const slug of OVERLAP_POSTS.get(p) ?? []) {
    const md = postBody(slug);
    if (md) overlapPairs.push([p, mainText(p), `/blog/${slug}`, BL.markdownText(md)]);
    else notes.push(`overlap: /blog/${slug} has no file yet (${p} is checked against it once it does)`);
  }
}
for (const [hub, slugs] of SECTION_POSTS) {
  const sections = pages.has(hub) ? BL.markedText(pages.get(hub).html, "data-lint-buyer-sections") : undefined;
  if (!sections) continue;
  for (const slug of slugs) {
    const md = postBody(slug);
    if (md) overlapPairs.push([`${hub} (buyer sections)`, sections, `/blog/${slug}`, BL.markdownText(md)]);
    else notes.push(`overlap: /blog/${slug} has no file yet (${hub}'s buyer sections are checked against it once it does)`);
  }
}
const overlapLines = [];
for (const [a, ta, b, tb] of overlapPairs) {
  const r = BL.overlap(ta, tb);
  const pct = `${(100 * r.share).toFixed(1)}%`;
  overlapLines.push(`${a} ~ ${b} ${pct}`);
  if (r.share > BL.OVERLAP_MAX)
    fail("overlap", `${a} ~ ${b}`, `${r.shared} of ${r.of} ${BL.OVERLAP_N}-word sequences shared (${pct}, max ${100 * BL.OVERLAP_MAX}%), e.g. "${r.sample[0]}"`);
}
if (overlapLines.length) notes.push(`overlap: ${overlapLines.join("; ")}`);

// h2-family: the hub, its buyer pages and every post that names the industry (scheduled ones too)
const H2_FAMILIES = ["education"];
const postFiles = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));
for (const ind of H2_FAMILIES) {
  const members = [];
  for (const p of [`/industries/${ind}`, ...buyerPages.filter((q) => hubOf(q) === `/industries/${ind}`)])
    if (pages.has(p)) members.push({ name: p, h2s: BL.htmlH2s(pages.get(p).html) });
  for (const f of postFiles) {
    const { frontmatter, strippedSource } = getFrontmatter(read(path.join(POSTS_DIR, f)));
    if ((frontmatter?.industries ?? []).includes(ind)) members.push({ name: `/blog/${f.replace(/\.md$/, "")}`, h2s: BL.markdownH2s(strippedSource) });
  }
  const fam = BL.h2Family(members);
  const pairs = (r) => r.pairs.map(([x, y, sc]) => `"${x}" ~ "${y}" (${sc})`).join("; ");
  for (const r of fam.fails) fail("h2-family", `${r.a} ~ ${r.b}`, `${r.shared} H2s alike once buyer nouns are stripped (max ${BL.H2_LIMIT}): ${pairs(r)}`);
  notes.push(
    `h2-family (${ind}): ${members.length} pages and posts, worst pair shares ${fam.worst}` +
      (fam.notes.length ? `; at the limit of ${BL.H2_LIMIT}: ${fam.notes.map((r) => `${r.a} ~ ${r.b}: ${pairs(r)}`).join(" | ")}` : ""),
  );
}
notes.push(`buyer pages: ${buyerPages.length} built, ${openBuyers.length} indexable${openBuyers.length ? ` (${openBuyers.join(", ")})` : ""}`);

/* ———————————————— checks: keyword rows ———————————————— */

const serviceSlugs = [...src("src/content/services.ts").matchAll(/^\s{4}slug:\s*"([^"]+)"/gm)].map((m) => m[1]);
const routePaths = new Set([...pages.keys(), ...serviceSlugs.map((s) => `/services/${s}`)]);
for (const p of routePaths) {
  if (p.startsWith("/blog/") && !p.startsWith("/blog/category/") && !p.startsWith("/blog/page/")) continue; // posts: BLOG-PLAN
  if (keywordPaths.has(p) || rowAllowed(p)) continue;
  fail("keyword-row", p, "no row in docs/SEO-KEYWORDS.md (KEYWORDS §0.6)");
}
// every post, scheduled ones too: a post needs its registry row before it is merged
for (const { slug } of posts) if (!blogSlugs.has(slug)) fail("keyword-row", `/blog/${slug}`, "no row in docs/SEO-BLOG-PLAN.md");

/* ———————————————— checks: stats ———————————————— */

/**
 * One projects number (src/content/stats.ts; 1 Oct 2026, recounted 8 Oct
 * 2026, work plan 2.3): every card in /work's "Real work" grid, each a page
 * of real work (projects with a page of their own, case studies, brand books
 * and the AI films page), never a concept or the brand proposal, the same in
 * both builds. Recounted here from the data (src/lib/portfolio.ts
 * countedEntries) and from the build (the /work grid's "Real work, N
 * projects" section, its CollectionPage list, which must name those cards in
 * grid order, and in a LIVE build the grid's result line). Every projects
 * count a page prints (text, aria-label, alt, meta tags, JSON-LD) or llms.txt
 * prints must be that number: one different figure anywhere fails the build.
 * Home, /about, /work and llms.txt must each print it, so a renamed label
 * can't slip past unseen. The number is never typed (founder, 8 Oct 2026):
 * site.ts carries only its label, and a value typed back in there fails.
 * /work's grid must link every counted card (its static HTML carries the
 * "All" state), never a noindex page (the proposal sits in its own row), and
 * its body must link the three hubs. Off while the legacy stats are on ("59+
 * projects delivered" is the old site's claim, not a count).
 */
/** site.ts loads as plain data; the portfolio through the TypeScript hooks (scripts/lib/ts-hooks.mjs) */
async function loadData(rel) {
  try {
    return await import(pathToFileURL(path.join(ROOT, rel)).href);
  } catch (e) {
    console.error(`seo-lint: could not load ${rel} (${String(e.message).split("\n")[0]}). The projects recount imports it with --experimental-strip-types and scripts/lib/ts-hooks.mjs.`);
    process.exit(1);
  }
}
// siteData (src/content/site.ts) is loaded with the source data above: the person-proof flags read it too
await import("./lib/ts-hooks.mjs");
const { countedEntries } = await loadData("src/lib/portfolio.ts");
// [0] carries the label only: the number is derived, never typed
const [projectsMirror] = siteData.countableStats;
const portfolioCards = countedEntries();
const portfolioCount = portfolioCards.length;

const reEscape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const LABEL_RE = reEscape(projectsMirror.label.toLowerCase()).replace(/\s+/g, "\\s+");
/** <dt>/<dd> pairs that state it: "Portfolio projects | 26" (stat tiles, /work hero), "Published | 26 projects" (home facts) */
const COUNT_LABELS = new Set([projectsMirror.label.toLowerCase(), "portfolio projects", "published projects", "real projects"]);
const COUNT_KEYS = new Set(["portfolio", "published"]); // only with "N projects" as the value
/** ...and in running text: "26 portfolio projects" (home rail, /about description and JSON-LD), "Portfolio projects: 26" (llms.txt) */
const COUNT_PROSE = [
  new RegExp(`\\b(\\d+)\\s+${LABEL_RE}\\b`, "gi"),
  new RegExp(`\\b${LABEL_RE}\\s*:\\s*(\\d+)`, "gi"),
  /\b(\d+)\s+(?:portfolio|published)\s+projects\b/gi,
  /\b(?:portfolio|published|real)\s+projects\s*:\s*(\d+)/gi,
];
const DT_DD = /<dt\b[^>]*>([\s\S]*?)<\/dt>\s*<dd\b[^>]*>([\s\S]*?)<\/dd>/gi;
const ATTR_TEXT = /\s(?:content|alt|aria-label|title)="([^"]*)"/gi;

/** Every projects count in a page's HTML (or a plain-text body), as { n, phrase } */
function projectCounts(markup) {
  const out = [];
  const rest = visibleHtml(markup).replace(DT_DD, (pair, dt, dd) => {
    const k = stripTags(dt).toLowerCase();
    const v = /^(\d+)(\s+projects?)?$/i.exec(stripTags(dd));
    if (!v || !(COUNT_LABELS.has(k) || (COUNT_KEYS.has(k) && v[2]))) return pair;
    out.push({ n: Number(v[1]), phrase: `${stripTags(dt)} | ${stripTags(dd)}` });
    return " ";
  });
  const attrs = [...rest.matchAll(ATTR_TEXT)].map((m) => decode(m[1]));
  const text = `${decode(rest.replace(/<[^>]+>/g, " "))} ${attrs.join(" ")}`.replace(/\s+/g, " ");
  const at = new Set();
  for (const re of COUNT_PROSE)
    for (const m of text.matchAll(re)) {
      if (at.has(m.index)) continue; // two patterns, one phrase
      at.add(m.index);
      out.push({ n: Number(m[1]), phrase: m[0] });
    }
  return out;
}

if (siteData.SHOW_LEGACY_STATS !== true) {
  const want = portfolioCount;
  const recount = [`data ${portfolioCount}`];
  if ("value" in projectsMirror)
    fail(
      "stats",
      "src/content/site.ts",
      `countableStats[0] ("${projectsMirror.label}") types a number (${projectsMirror.value}): the projects number is derived from the portfolio data in src/content/stats.ts and never typed (founder, 8 Oct 2026)`,
    );

  // the build: what /work shows
  const work = pages.get("/work");
  if (!work) fail("stats", "/work", "not prerendered, so the portfolio can't be recounted from the build");
  else {
    const grid = /aria-label="Real work, (\d+) projects?"/.exec(work.html);
    recount.push(`/work grid ${grid ? grid[1] : "?"}`);
    if (!grid) fail("stats", "/work", `no "Real work, N projects" grid section to recount`);
    else if (Number(grid[1]) !== want) fail("stats", "/work", `the "Real work" grid shows ${grid[1]} projects, the portfolio data has ${want}`);
    let listedUrls;
    for (const [, raw] of work.html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
      try {
        for (const n of [JSON.parse(raw)].flat())
          if (n?.["@type"] === "CollectionPage") listedUrls = (n.mainEntity?.itemListElement ?? []).map((it) => it.url);
      } catch {
        /* reported by the JSON-LD check */
      }
    }
    const listed = listedUrls?.length;
    if (listed !== want) fail("stats", "/work", `the CollectionPage JSON-LD lists ${listed ?? "no"} projects, the portfolio has ${want}`);
    // the list names the grid's cards, in grid order
    const wantUrls = portfolioCards.map((e) => `${SITE}${e.href}`);
    const at = (listedUrls ?? []).findIndex((u, i) => u !== wantUrls[i]);
    if (listedUrls && listed === want && at >= 0)
      fail("stats", "/work", `the CollectionPage list's item ${at + 1} is ${listedUrls[at]}, the grid's card ${at + 1} is ${wantUrls[at]}`);

    // the static HTML carries the "All" grid (the Suspense fallback): every counted card is a link in it, and
    // the "Real work" section links no noindex page (the proposal sits in its own row)
    const gridStart = work.html.indexOf('aria-label="Real work, ');
    const gridEnd = (() => {
      const ends = ['aria-label="Proposals, ', 'aria-label="Case studies, brand studies and AI films"', 'aria-label="Concept lab, ']
        .map((m) => work.html.indexOf(m, gridStart + 1))
        .filter((i) => i > gridStart);
      return ends.length ? Math.min(...ends) : work.html.length;
    })();
    const gridHtml = gridStart >= 0 ? work.html.slice(gridStart, gridEnd) : "";
    const gridHrefs = new Set([...gridHtml.matchAll(/href="([^"#?]+)"/g)].map((m) => m[1]));
    for (const e of portfolioCards) if (!gridHrefs.has(e.href)) fail("stats", "/work", `the "Real work" grid doesn't link ${e.href} (${e.id}), a counted card`);
    for (const h of gridHrefs) {
      const pg = pages.get(h);
      if (pg && pageNoindex(pg.robots)) fail("stats", "/work", `the "Real work" grid links ${h}, a noindex page (a proposal or a gated page belongs outside it)`);
    }
    // the three hubs, linked from the page's body (the line under the grid), not only the header and footer
    const mainHtml = /<main[\s\S]*?<\/main>/i.exec(work.html)?.[0] ?? "";
    for (const hub of ["/case-studies", "/case-studies/branding", "/ai-videos"])
      if (!mainHtml.includes(`href="${hub}"`)) fail("stats", "/work", `the page body doesn't link ${hub} (the hubs line under the grid)`);
    if (LIVE) {
      // the result line counts every tile shown; only real work is shown on the live site
      const line = /aria-live="polite"[^>]*>\s*<span[^>]*>(\d+)<\/span>\s*(?:<!-- -->)?\s*projects?\b/.exec(work.html);
      if (!line) fail("stats", "/work", `no "N projects" result line to recount`);
      else if (Number(line[1]) !== want) fail("stats", "/work", `the result line says ${line[1]} projects, the portfolio has ${want}`);
    }
  }

  // everywhere it is printed
  const printed = new Map(); // path → counts
  for (const [p, pg] of pages) {
    const counts = projectCounts(pg.html);
    if (counts.length) printed.set(p, counts);
  }
  const llmsCounts = projectCounts(llms.replace(/</g, "&lt;"));
  if (llmsCounts.length) printed.set("/llms.txt", llmsCounts);
  let times = 0;
  for (const [where, counts] of printed)
    for (const c of counts) {
      times++;
      if (c.n !== want)
        fail("stats", where, `prints "${c.phrase}", but the portfolio has ${want} real projects (one number site-wide: src/content/stats.ts)`);
    }
  for (const p of ["/", "/about", "/work", "/llms.txt"])
    if (!printed.has(p))
      fail("stats", p, `prints no projects count the lint can find (label "${projectsMirror.label}"): if the label or markup changed, update COUNT_LABELS / COUNT_PROSE`);
  notes.push(`projects: ${want} (${recount.join(", ")}); printed ${times} times on ${printed.size} pages and files`);
}

/**
 * "Brands partnered" (both stat sets in site.ts) = the client brands this
 * build shows as Marketlube's (Phase B N13a, 30 Sep 2026): the `about` name
 * of the CreativeWork on every /work page and brand study, and of the
 * Article on every case study, in the sitemaps (so gated pages and the Welt
 * proposal never count), plus the "For <brand>" film credits on /ai-videos.
 * Our own products (Xale, ReelsBuddy) and mixed collections are left out,
 * and one brand named two ways ("Hiline" and "Hiline Developers") counts
 * once: two names are one brand when one's words start the other's.
 */
function shownBrands() {
  const names = [];
  for (const u of sitemap.keys()) {
    if (!/^\/(work|case-studies)\/.+/.test(u)) continue;
    const pg = pages.get(u);
    if (!pg) continue;
    for (const [, raw] of pg.html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
      let data;
      try {
        data = JSON.parse(raw);
      } catch {
        continue; // reported by the JSON-LD check
      }
      for (const n of [data].flat()) {
        if (!n || n["@graph"] || !["CreativeWork", "Article"].includes(n["@type"])) continue;
        if (n.creativeWorkStatus === "Proposal" || typeof n.about?.name !== "string") continue;
        names.push(n.about.name);
      }
    }
  }
  const ai = pages.get("/ai-videos");
  if (ai && !pageNoindex(ai.robots))
    for (const m of ai.html.matchAll(/metaStrong[^"]*">For ([^<]{2,60})<\/span>/g)) names.push(decode(m[1]).trim());
  const words = (s) =>
    s
      .toLowerCase()
      .replace(/\([^)]*\)/g, " ")
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .split(" ")
      .filter(Boolean);
  const startsWith = (a, b) => b.every((w, i) => a[i] === w);
  const brands = []; // { name, w }
  for (const name of names) {
    if (/^(xale|reelsbuddy|marketlube)\b|\bvarious\b|\bmixed clients\b/i.test(name)) continue;
    const w = words(name);
    if (!w.length) continue;
    const same = brands.find((b) => startsWith(w, b.w) || startsWith(b.w, w));
    if (!same) brands.push({ name, w });
    else if (w.length > same.w.length) Object.assign(same, { name, w }); // keep the fuller name
  }
  return brands.map((b) => b.name);
}
const brands = shownBrands();
notes.push(`client brands shown: ${brands.length}`);
// "Services" (site.ts countableStats, typed by hand) = the entries in services.ts (push 25 adds the ERP page: 17)
for (const m of SITE_TS.matchAll(/\{\s*value:\s*(\d+),[^}]*label:\s*"Services"\s*\}/g))
  if (Number(m[1]) !== serviceSlugs.length)
    fail("stats", "src/content/site.ts", `"Services" says ${m[1]}, services.ts has ${serviceSlugs.length} entries: change the number with services.ts`);
for (const m of SITE_TS.matchAll(/\{\s*value:\s*(\d+),[^}]*label:\s*"Brands partnered"\s*\}/g))
  if (Number(m[1]) !== brands.length)
    fail("stats", "src/content/site.ts", `"Brands partnered" says ${m[1]}, the build shows ${brands.length} client brands: ${brands.join(", ")}`);

/* ———————————————— checks: the IT pages and prices (push 25, IT plan §17.11; scripts/lib/it-lint.mjs) ———————————————— */

const IT = await import("./lib/it-lint.mjs");
const { prices: itPrices } = await loadData("src/content/prices.ts");
const { services: allServices } = await loadData("src/content/services.ts");
const GATE = await loadData("src/lib/gates.ts");
const { reading } = await loadData("src/content/reading.ts");
const { caseStudies } = await loadData("src/content/case-studies.ts");

/**
 * Service proof gate (item 1; Critic, proof 6): a proofGate page is indexable exactly while gates.ts
 * counts SERVICE_MIN_PROOF distinct subjects, and then sits in the sitemaps. Once the ERP page exists, it
 * and the app page are both gated at exactly the plan's three subjects each (a fourth real proof raises
 * EXPECTED_PROOF here, with the plan's dated note); and a note whose href is a case study the page already
 * counts adds nothing (the self-test below, on whichever page counts a case study).
 */
const EXPECTED_PROOF = { "erp-development": 3, "app-development": 3 };
const gateLines = [];
for (const s of allServices.filter((x) => x.proofGate)) {
  const p = `/services/${s.slug}`;
  const pg = pages.get(p);
  const n = GATE.serviceProof(s);
  const open = GATE.serviceIndexable(s);
  gateLines.push(`${s.slug} ${n} (${open ? "open" : "held"})`);
  if (!pg) {
    fail("service-gate", p, "a proofGate service with no prerendered page");
    continue;
  }
  if (open && pageNoindex(pg.robots)) fail("service-gate", p, `counts ${n} distinct proof subjects (open at ${GATE.SERVICE_MIN_PROOF}), but the page says ${pg.robots}`);
  if (!open && !pageNoindex(pg.robots)) fail("service-gate", p, `counts ${n} distinct proof subjects (below ${GATE.SERVICE_MIN_PROOF}), but the page is indexable`);
  if (open && !sitemap.has(p)) fail("service-gate", p, "open by its proof, but in no sitemap");
}
if (allServices.some((s) => s.slug === "erp-development")) {
  for (const [slug, want] of Object.entries(EXPECTED_PROOF)) {
    const s = allServices.find((x) => x.slug === slug);
    if (!s) fail("service-gate", `/services/${slug}`, "no entry in services.ts");
    else if (!s.proofGate) fail("service-gate", `/services/${slug}`, "push 25 gates this page on its proof: proofGate: true (IT plan §17.3)");
    else if (GATE.serviceProof(s) !== want)
      fail("service-gate", `/services/${slug}`, `counts ${GATE.serviceProof(s)} distinct proof subjects, the plan's ${want} (IT plan §17.11, item 1; a new real proof updates EXPECTED_PROOF)`);
  }
} else notes.push("service gate: no erp-development entry in services.ts yet; the ERP and app pages' 3-subject assertion starts with it");
{
  const probe = allServices.find((s) => caseStudies.some((c) => GATE.caseStudyIndexable(c) && c.services.includes(s.slug)));
  if (probe) {
    const cs = caseStudies.find((c) => GATE.caseStudyIndexable(c) && c.services.includes(probe.slug));
    const base = GATE.serviceProof({ ...probe, proofNotes: [] });
    const dup = GATE.serviceProof({ ...probe, proofNotes: [{ title: "probe", body: "", label: "checked", kind: "client", href: `/case-studies/${cs.slug}` }] });
    const own = GATE.serviceProof({ ...probe, proofNotes: [{ title: "probe", body: "", label: "checked", kind: "client" }] });
    if (dup !== base) fail("service-gate", "src/lib/gates.ts", `a note linking /case-studies/${cs.slug}, already counted on ${probe.slug}, added a subject (${base} → ${dup})`);
    if (own !== base + 1) fail("service-gate", "src/lib/gates.ts", `a note with no href should add one subject on ${probe.slug} (${base} → ${own})`);
  }
}
if (gateLines.length) notes.push(`service gate: ${gateLines.join(", ")}`);

// partner wording (item 4) and own-brand wording (item 5): every page, llms.txt and the scheduled posts
const scheduledSlugs = new Set(scheduledPosts.map((sp) => sp.slug));
for (const [p, pg] of pages) {
  for (const hit of IT.partnerHeadHits(IT.headsOf(pg.html, pg))) fail("partner-wording", p, `a partner status in ${hit} (we aren't Odoo or Zoho partners)`);
  const plain = IT.pageText(pg.html);
  for (const hit of IT.partnerTextHits(plain)) fail("partner-wording", p, `"we are an Odoo/Zoho …": ${hit}`);
  for (const hit of IT.ownBrandHits(plain)) fail("own-brand", p, hit);
}
for (const hit of [...IT.partnerTextHits(llms), ...IT.ownBrandHits(llms)]) fail(/odoo|zoho/i.test(hit) ? "partner-wording" : "own-brand", "/llms.txt", hit);
for (const slug of scheduledSlugs) {
  const f = path.join(POSTS_DIR, `${slug}.md`);
  const { frontmatter, strippedSource } = getFrontmatter(read(f));
  const heads = [
    { where: "title", text: frontmatter?.title },
    { where: "meta description", text: frontmatter?.description },
    ...BL.markdownH2s(strippedSource).map((h) => ({ where: "H2", text: h })),
  ];
  for (const hit of IT.partnerHeadHits(heads)) fail("partner-wording", `/blog/${slug} (scheduled)`, `a partner status in ${hit}`);
  const body = BL.markdownText(strippedSource);
  for (const hit of IT.partnerTextHits(body)) fail("partner-wording", `/blog/${slug} (scheduled)`, hit);
  for (const hit of IT.ownBrandHits(body)) fail("own-brand", `/blog/${slug} (scheduled)`, hit);
}

/**
 * Price consistency (item 2): every "from ₹…" or "starts from AED …" figure on a service page, /pricing,
 * the Calicut page and posts B11, N3, W9, A2 and IT1 to IT3 is one of our prices (src/content/prices.ts,
 * its add-ons, a service's own pack). A "from X to Y" range is skipped. PRICE_ALLOW lists, per page, the
 * figures it quotes from others (market ranges and sellers' prices), each with why.
 * The proposals (/proposals/<slug>) are exempt, and only they: each prints one client's quote for one
 * scope (INR 2,50,000 for the Kuwait transport system), never a list price, so it is never held to
 * prices.ts (IT.pricePagePath excludes them by name, IT.isClientQuotePath; scripts/proposals.test.mjs
 * proves the service pages, /pricing and the Calicut page are still checked).
 */
/**
 * The dental software vendors' published prices DN8 and DN7 quote (plan §7.3, seo.md §3.2, §3.5; each read on
 * 11 Oct 2026 at the vendor's own page, the post links and dates it), normalised: "INR 3990" matches "₹3,990" and
 * "INR 3,990". The posts' re-reads (DN7 at 06:51 IST, DN8 at 07:38 to 07:49 IST, 11 Oct 2026) changed no figure here;
 * four descriptions were corrected after them (Densmart, Qvickbill, Smile Ledger, Aumy: lane N, 11 Oct 2026). Aumy
 * then changed its pricing page the same day: the review's re-read (19:40 IST) and the fix round's (20:20 IST, 11 Oct
 * 2026) both found "starts from ₹3,000 / month" and no set-up fee, so its ₹5,000, ₹50,000 and ₹1,00,000 left this list
 * and the posts (₹1,00,000 is now only our own Odanta Core, checked against prices.ts). The
 * posts also print MolarPlus's ₹3,830 and ₹9,590 a year, its Growth plan's ₹1,500 a month (₹14,400 a year), Dentomate
 * Pro's ₹666 a month (₹7,990 a year), Dentospire Enterprise's ₹29,997 a year, Dentobees' further branches (₹5,000,
 * ₹7,500, ₹10,000) and WhatsApp rates (₹0.19, ₹0.95), and heyAnaya's AED 2,000 and AED 2,500; none follows "from", so
 * none is listed (a figure joins only when a post quotes it after "from")
 */
const DENTAL_VENDOR_FIGURES = [
  // MolarPlus, https://www.molarplus.com/ : Plus from ₹399 a month, ₹319 a month billed yearly; plus GST (read 11 Oct 2026)
  "INR 399",
  "INR 319",
  // Dentomate, https://dentomate.in/ : Starter ₹399 a month or ₹333 billed yearly, ₹3,990 a year (read 11 Oct 2026)
  "INR 333",
  "INR 3990",
  // DentiSoft, https://dentisoft.in/ : ₹799 (Clinic) and ₹1,799 (Clinic Plus) a month, tax included; its ₹1,499 and
  // ₹2,999 are struck-through "full prices" (read 11 Oct 2026)
  "INR 799",
  "INR 1799",
  // Densmart, https://www.densmart.in/ : ₹1,499 a month for a clinic; ₹2,999 a month is its plan for dental colleges
  // (read 11 Oct 2026)
  "INR 1499",
  "INR 2999",
  // Dentospire, https://dentospire.com/ : free, ₹7,497 and ₹14,997 a year (read 11 Oct 2026)
  "INR 7497",
  "INR 14997",
  // Dentobees, https://www.dentobees.com/ : ₹12,000, ₹20,000 and ₹38,000 a year plus GST (read 11 Oct 2026)
  "INR 12000",
  "INR 20000",
  "INR 38000",
  // Qvickbill, https://qvickbill.in/ : software for dental labs, not clinics: ₹800 a month or ₹8,000 a year
  // (read 11 Oct 2026)
  "INR 800",
  "INR 8000",
  // D-Dental (Trichy), https://www.ddental.in/ : ₹6,999 and ₹8,999 a year (read 11 Oct 2026)
  "INR 6999",
  "INR 8999",
  // Smile Ledger, https://smileledger.in/ : an Excel billing and records file, ₹999 once as a founding price for its
  // first 50 clinics (list ₹7,999); the same page asks ₹2,999 to pay at once by UPI (as Densmart's figure above)
  // (read 11 Oct 2026)
  "INR 999",
  "INR 7999",
  // Aumy, https://www.aumai.co.in/pricing : its Clinic OS "starts from ₹3,000 / month", "One monthly fee for the
  // software your clinic runs on. That is the whole of it" (no set-up fee); the AI receptionist, AI calls and
  // follow-up automation are priced on top; prices exclude GST (re-read 11 Oct 2026, 20:20 IST; that morning the page
  // said ₹5,000 a month plus a one-time set-up of ₹50,000 to ₹1,00,000)
  "INR 3000",
  // Sphyx, https://sphyx.in/erp-for/dental-clinic/ : custom, from ₹50,000, "you own the code" (read 11 Oct 2026)
  "INR 50000",
  // heyAnaya, https://heyanaya.ai/ : "three plans from AED 1,500 a month" (read 11 Oct 2026)
  "AED 1500",
  // Mawidi, https://mawidi.com/en/ai-receptionist-for-dental-clinics : "from ~SAR 840/mo" (read 11 Oct 2026)
  "SAR 840",
];

const PRICE_ALLOW = {
  // packaging's planning range for bilingual GCC packs ("typically start from AED 2,500 per SKU"): not an IT price
  // (it equals the AI step's Gulf figure today only by chance)
  "/services/packaging-design": ["AED 2,500"],
  // N3's sellers' published prices, each linked and dated in the post: managed retainers "from ₹35,000 a month",
  // enterprise "from ₹10 lakh", simple workflows "usually start from ₹20,000"
  "/blog/ai-automation-cost-india": ["₹35,000", "₹10 lakh", "₹20,000"],
  // W9's providers' published plans, linked and dated in the post: "Care plans from ₹999 a month"
  "/blog/website-maintenance-cost-india": ["₹999"],
  // IT3's implementers' published prices, each linked and dated in the post: Scidecs' support "starts from ₹1.2 lakh
  // a year" (it equals the Shopify store's figure today only by chance). IT1, IT2 and A2's national section quote
  // their market figures as ranges, which the check skips, so they need no entry
  "/blog/odoo-pricing-india": ["₹1.2 lakh"],
  // DN8 and DN7 (the dental posts, 11 Oct 2026): the dental software vendors' published prices, each linked and dated
  // in the post, all read on 11 Oct 2026 (docs/research/dental-2026-10-11/plan.md §7.3, seo.md §3.2 and §3.5), in the
  // normalised form (currency code, digits without commas: it matches "₹3,990" and "INR 3,990")
  "/blog/dental-software-cost-india": DENTAL_VENDOR_FIGURES,
  "/blog/custom-vs-monthly-dental-software": DENTAL_VENDOR_FIGURES,
  // CN1 (the construction posts, 11 Oct 2026): the sellers' prices it quotes after "from", each named and dated in the
  // post, read on 11 Oct 2026, most as search summaries, and re-read at the vendor's own page before its day
  // (docs/research/construction-2026-10-11/seo.md §6, CN1): CloudHouse's custom ERP "from ₹2.5 lakh" (₹2,50,000 in its
  // three-year table), Powerplay "from ₹71,999 a year" (Techjockey's listing), FirstBit's cloud ERP "from AED 475 a
  // month"; normalised as for the dental posts
  "/blog/construction-erp-cost-india": ["INR 250000", "INR 71999", "AED 475"],
};
/** Each DN post's packs (a service's own pack prices) and this page's own allowed set, per path (a proposal-only row counts only on its page and its posts) */
const servicePacks = allServices.filter((s) => s.pricing).map((s) => s.pricing.from);
const allowedOn = (path) => IT.allowedValues(itPrices, servicePacks, { path });
let priceChecked = 0;
for (const [p, pg] of pages) {
  if (!IT.pricePagePath(p)) continue;
  priceChecked++;
  const blocks = [...IT.mainBlocks(pg.html), pg.description ?? ""];
  for (const m of IT.priceMismatches(blocks, allowedOn(p), PRICE_ALLOW[p] ?? []))
    fail("price-consistency", p, `"from ${m.figure}" is not a price in src/content/prices.ts (nor a listed quote): ${m.phrase}`);
}
for (const slug of IT.PRICE_POSTS) {
  const f = path.join(POSTS_DIR, `${slug}.md`);
  if (!exists(f)) {
    notes.push(`price consistency: /blog/${slug} has no file yet (checked once it does)`);
    continue;
  }
  priceChecked++;
  const { frontmatter, strippedSource } = getFrontmatter(read(f));
  const blocks = [...IT.markdownBlocks(strippedSource), frontmatter?.description ?? ""];
  for (const m of IT.priceMismatches(blocks, allowedOn(`/blog/${slug}`), PRICE_ALLOW[`/blog/${slug}`] ?? []))
    fail("price-consistency", `/blog/${slug}`, `"from ${m.figure}" is not a price in src/content/prices.ts (nor a listed quote): ${m.phrase}`);
}
notes.push(`price consistency: ${priceChecked} pages and posts against ${itPrices.length} prices`);

// sample-screen labels (item 3): every page
let sampleFigures = 0;
for (const [p, pg] of pages) {
  sampleFigures += (pg.html.match(/<figure\b[^>]*\sdata-sample="true"/gi) ?? []).length;
  for (const gap of IT.sampleGaps(p, pg.html)) fail("sample-screen", p, gap);
}
notes.push(`sample screens: ${sampleFigures} labelled figure(s)`);

// overlap (item 6) and unique facts (item 7) among the sibling IT pages present in the build
const siblings = IT.IT_PAGES.filter((p) => pages.has(p));
const missingSiblings = IT.IT_PAGES.filter((p) => !pages.has(p));
const ov = IT.siblingOverlap(siblings.map((p) => ({ path: p, text: BL.visibleMainText(pages.get(p).html) })));
for (const r of ov.filter((x) => x.share > IT.OVERLAP_MAX))
  fail("it-overlap", `${r.a} ~ ${r.b}`, `${r.shared} of ${r.of} ${BL.OVERLAP_N}-word sequences shared (${(100 * r.share).toFixed(1)}%, max ${100 * IT.OVERLAP_MAX}%), e.g. "${r.sample[0]}"`);
notes.push(
  `it-overlap: ${siblings.length} sibling pages, worst ${ov
    .slice(0, 3)
    .map((r) => `${r.a.replace("/services/", "")} ~ ${r.b.replace("/services/", "")} ${(100 * r.share).toFixed(1)}%`)
    .join("; ")}${missingSiblings.length ? `; not built yet: ${missingSiblings.join(", ")}` : ""}`,
);
const uf = IT.uniqueFacts(siblings.map((p) => ({ path: p, blocks: IT.mainBlocks(pages.get(p).html) })));
for (const r of uf.filter((x) => x.unique.length < IT.UNIQUE_MIN))
  fail("unique-facts", r.path, `${r.unique.length} numbers, dates or names no sibling IT page carries (min ${IT.UNIQUE_MIN}): ${r.unique.join(", ") || "none"}`);
notes.push(`unique facts: ${uf.map((r) => `${r.path.replace("/services/", "")} ${r.unique.length}`).join(", ")}`);

// IT plan §17.11, item 8 (cut 2; Critic, SEO 5): push 23's h2-family and overlap checks over the vendor posts that
// share Odoo and Zoho ground: B14 owns the decision, IT3 Odoo's price list and implementation cost, A6 the CRM
// decision, IT2 the implementation process. Scheduled posts too (their markdown), so a heading can't drift into a
// sibling's before its day; push 26 widens the family to every vendor post
const IT_POST_FAMILY = ["custom-erp-vs-odoo-zoho", "odoo-pricing-india", "zoho-crm-vs-custom-crm", "erp-implementation"];
const itPostMembers = [];
for (const slug of IT_POST_FAMILY) {
  const md = postBody(slug);
  if (md) itPostMembers.push({ name: `/blog/${slug}`, h2s: BL.markdownH2s(md), text: BL.markdownText(md) });
  else notes.push(`it-posts: /blog/${slug} has no file yet (checked once it does)`);
}
const itFam = BL.h2Family(itPostMembers);
for (const r of itFam.fails)
  fail("h2-family", `${r.a} ~ ${r.b}`, `${r.shared} H2s alike (max ${BL.H2_LIMIT}): ${r.pairs.map(([x, y, sc]) => `"${x}" ~ "${y}" (${sc})`).join("; ")}`);
const itPostOverlap = [];
for (let i = 0; i < itPostMembers.length; i++)
  for (let j = i + 1; j < itPostMembers.length; j++) {
    const [a, b] = [itPostMembers[i], itPostMembers[j]];
    const r = BL.overlap(a.text, b.text);
    itPostOverlap.push(`${a.name.slice(6)} ~ ${b.name.slice(6)} ${(100 * r.share).toFixed(1)}%`);
    if (r.share > BL.OVERLAP_MAX)
      fail("overlap", `${a.name} ~ ${b.name}`, `${r.shared} of ${r.of} ${BL.OVERLAP_N}-word sequences shared (${(100 * r.share).toFixed(1)}%, max ${100 * BL.OVERLAP_MAX}%), e.g. "${r.sample[0]}"`);
  }
notes.push(`it-posts (B14, IT3, A6, IT2): h2-family worst pair shares ${itFam.worst}; overlap ${itPostOverlap.join("; ")}`);

/* ———————————————— checks: the proposals (11 Oct 2026, the dental build manifest §6.B item 8) ———————————————— */

const { proposals: allProposals } = await loadData("src/content/proposals/index.ts");
const { marketsFor } = await loadData("src/lib/price.ts");
const proposalPages = [...pages.keys()].filter((p) => /^\/proposals\/[^/]+$/.test(p));
const ldBlocks = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].flatMap(([, raw]) => {
    try {
      return [JSON.parse(raw)];
    } catch {
      return []; // reported by the JSON-LD check
    }
  });

// proposal-ld: the markup each proposal may carry (an open one: a Service with one minPrice Offer per currency)
const openSlugs = allProposals.filter((x) => x.kind === "open").map((x) => `/proposals/${x.slug}`);
if (openSlugs.join("|") !== [...IT.OPEN_PROPOSAL_PATHS].join("|"))
  fail("proposal-ld", "scripts/lib/it-lint.mjs", `OPEN_PROPOSAL_PATHS (${IT.OPEN_PROPOSAL_PATHS.join(", ")}) ≠ the registry's open proposals (${openSlugs.join(", ") || "none"})`);
for (const p of proposalPages) {
  const content = allProposals.find((x) => `/proposals/${x.slug}` === p);
  const open = content?.kind === "open";
  for (const gap of IT.proposalLdGaps(ldBlocks(pages.get(p).html), { open, currencies: open ? [...marketsFor(content.prices.core)] : [] }))
    fail("proposal-ld", p, gap);
}

// proposal-family: each proposal's own words (template elements left out) against every other proposal
const famMembers = proposalPages.map((p) => ({ path: p, text: BL.visibleMainText(pages.get(p).html), blocks: IT.mainBlocks(pages.get(p).html) }));
const fam = IT.familyGaps(famMembers);
for (const r of fam.overlaps)
  fail("proposal-family", `${r.a} ~ ${r.b}`, `${r.shared} of ${r.of} ${BL.OVERLAP_N}-word sequences shared (${(100 * r.share).toFixed(1)}%, max ${100 * IT.OVERLAP_MAX}%), e.g. "${r.sample[0]}"`);
for (const r of fam.thin)
  fail("proposal-family", r.path, `${r.unique.length} numbers, dates or names no other proposal carries (min ${IT.UNIQUE_MIN}): ${r.unique.join(", ") || "none"}`);
if (proposalPages.length)
  notes.push(
    `proposal family: ${proposalPages.length} proposals; overlap ${fam.pairs.map((r) => `${r.a.slice(11)} ~ ${r.b.slice(11)} ${(100 * r.share).toFixed(1)}%`).join("; ") || "none to compare"}; unique facts ${fam.unique.map((r) => `${r.path.slice(11)} ${r.unique.length}`).join(", ") || "n/a"}`,
  );

// SEO release 1 (plan 8.2): two warnings only. Neither calls fail(), so neither can stop a build.
// screen-heading (L16): a sample screen's title is not a page heading
for (const p of proposalPages) for (const hit of IT.screenHeadingHits(pages.get(p).html)) warn("screen-heading", p, hit);
// proposal-reach (L10): each indexable proposal and the hub, linked from the main content of at least REACH_MIN
// indexable pages outside /proposals (three of these pages were islands on 11 Oct 2026: linked from the hub alone)
const reachTargets = [...proposalPages, "/proposals"].filter((p) => pages.has(p) && !pageNoindex(pages.get(p).robots));
const reach = IT.proposalReach(
  reachTargets,
  [...pages].filter(([p]) => !IT.isProposalPath(p)).map(([p, pg]) => ({ path: p, indexable: !pageNoindex(pg.robots), links: BL.mainLinks(pg.html) })),
);
for (const r of reach.filter((x) => x.short))
  warn("proposal-reach", r.path, `linked from the main content of ${r.from.length} indexable page(s) outside /proposals (want ${IT.REACH_MIN}): ${r.from.join(", ") || "none"}`);
if (reach.length) notes.push(`proposal reach (content links from outside /proposals): ${reach.map((r) => `${r.path === "/proposals" ? "hub" : r.path.slice(11)} ${r.from.length}`).join(", ")}`);

// dental-cluster: the dental page, the other proposals and every dental post on disk (scheduled ones too, as markdown)
const DENTAL_PAGE = "/proposals/dental-clinic-management-software";
const DENTAL_POSTS = [
  "custom-vs-monthly-dental-software",
  "dental-clinic-software-kerala",
  "dental-software-dubai-uae",
  "dental-software-cost-india",
  "dental-clinic-software-kuwait",
  "dental-clinic-software-qatar",
  "dental-recall-follow-up-automation",
  "whatsapp-reminders-dental-clinic",
  "dental-software-rules-india-gcc",
  "dental-clinic-software-features-checklist",
];
if (pages.has(DENTAL_PAGE)) {
  const cluster = [...famMembers];
  for (const slug of DENTAL_POSTS) {
    const md = postBody(slug);
    if (md) cluster.push({ path: `/blog/${slug}`, text: BL.markdownText(md), blocks: IT.markdownBlocks(md) });
  }
  const cl = IT.familyGaps(cluster);
  for (const r of cl.overlaps)
    fail("dental-cluster", `${r.a} ~ ${r.b}`, `${r.shared} of ${r.of} ${BL.OVERLAP_N}-word sequences shared (${(100 * r.share).toFixed(1)}%, max ${100 * IT.OVERLAP_MAX}%), e.g. "${r.sample[0]}"`);
  for (const r of cl.thin)
    fail("dental-cluster", r.path, `${r.unique.length} numbers, dates or names no sibling in the dental cluster carries (min ${IT.UNIQUE_MIN}): ${r.unique.join(", ") || "none"}`);
  notes.push(
    `dental cluster: ${cluster.length} members, worst overlap ${cl.pairs
      .slice(0, 2)
      .map((r) => `${r.a} ~ ${r.b} ${(100 * r.share).toFixed(1)}%`)
      .join("; ")}; fewest unique facts ${[...cl.unique].sort((a, b) => a.unique.length - b.unique.length).slice(0, 2).map((r) => `${r.path} ${r.unique.length}`).join(", ")}`,
  );
}

// pets-cluster (Tailora, 11 Oct 2026; docs/research/pets-2026-10-11/plan.md §7): the pet care page, the other
// proposals and every pet care post on disk (held ones too, as markdown), held to the same overlap and unique-fact
// limits as the dental cluster
const PETS_PAGE = "/proposals/pet-care-management-software";
const PETS_POSTS = ["pet-dog-licence-kerala", "pet-registration-dubai", "pet-vaccine-reminder-calendar-india", "pet-grooming-software-cost-india"];
if (pages.has(PETS_PAGE)) {
  const cluster = [...famMembers];
  for (const slug of PETS_POSTS) {
    const md = postBody(slug);
    if (md) cluster.push({ path: `/blog/${slug}`, text: BL.markdownText(md), blocks: IT.markdownBlocks(md) });
  }
  const cl = IT.familyGaps(cluster);
  for (const r of cl.overlaps)
    fail("pets-cluster", `${r.a} ~ ${r.b}`, `${r.shared} of ${r.of} ${BL.OVERLAP_N}-word sequences shared (${(100 * r.share).toFixed(1)}%, max ${100 * IT.OVERLAP_MAX}%), e.g. "${r.sample[0]}"`);
  for (const r of cl.thin)
    fail("pets-cluster", r.path, `${r.unique.length} numbers, dates or names no sibling in the pet care cluster carries (min ${IT.UNIQUE_MIN}): ${r.unique.join(", ") || "none"}`);
  notes.push(
    `pets cluster: ${cluster.length} members, worst overlap ${cl.pairs
      .slice(0, 2)
      .map((r) => `${r.a} ~ ${r.b} ${(100 * r.share).toFixed(1)}%`)
      .join("; ")}; fewest unique facts ${[...cl.unique].sort((a, b) => a.unique.length - b.unique.length).slice(0, 2).map((r) => `${r.path} ${r.unique.length}`).join(", ")}`,
  );
}

// construction-cluster (Lintora, 11 Oct 2026; docs/research/construction-2026-10-11/seo.md §6.3): the construction
// ERP page, the other proposals and every construction post on disk (held ones too, as markdown), held to the same
// overlap and unique-fact limits as the dental and pet care clusters
const CONSTRUCTION_PAGE = "/proposals/construction-erp-software";
const CONSTRUCTION_POSTS = [
  "construction-erp-cost-india",
  "construction-software-kerala",
  "construction-software-uae",
  "construction-software-saudi-arabia",
  "ra-bill-retention-contractors",
  "construction-payroll-wps-gcc",
  "construction-erp-vs-site-app",
  "construction-site-camera-privacy",
  "construction-crm-contractors",
  "construction-software-cost-gcc",
];
if (pages.has(CONSTRUCTION_PAGE)) {
  const cluster = [...famMembers];
  for (const slug of CONSTRUCTION_POSTS) {
    const md = postBody(slug);
    if (md) cluster.push({ path: `/blog/${slug}`, text: BL.markdownText(md), blocks: IT.markdownBlocks(md) });
  }
  const cl = IT.familyGaps(cluster);
  for (const r of cl.overlaps)
    fail("construction-cluster", `${r.a} ~ ${r.b}`, `${r.shared} of ${r.of} ${BL.OVERLAP_N}-word sequences shared (${(100 * r.share).toFixed(1)}%, max ${100 * IT.OVERLAP_MAX}%), e.g. "${r.sample[0]}"`);
  for (const r of cl.thin)
    fail("construction-cluster", r.path, `${r.unique.length} numbers, dates or names no sibling in the construction cluster carries (min ${IT.UNIQUE_MIN}): ${r.unique.join(", ") || "none"}`);
  notes.push(
    `construction cluster: ${cluster.length} members, worst overlap ${cl.pairs
      .slice(0, 2)
      .map((r) => `${r.a} ~ ${r.b} ${(100 * r.share).toFixed(1)}%`)
      .join("; ")}; fewest unique facts ${[...cl.unique].sort((a, b) => a.unique.length - b.unique.length).slice(0, 2).map((r) => `${r.path} ${r.unique.length}`).join(", ")}`,
  );
}

// reading lists may name a planned post before its file exists (src/lib/blog.ts): say which still wait
const planned = new Set();
for (const list of [...Object.values(reading.services), ...Object.values(reading.industries), ...Object.values(reading.segments), reading.home])
  for (const slug of [...list.picks, ...(list.fallbacks ?? [])]) if (!exists(path.join(POSTS_DIR, `${slug}.md`))) planned.add(slug);
if (planned.size) notes.push(`reading lists: planned picks with no file yet: ${[...planned].join(", ")}`);

/* ———————————————— checks: Xale links and the retired lines (the Xale platform release, 12 Oct 2026; scripts/lib/xale-lint.mjs) ———————————————— */

const XL = await import("./lib/xale-lint.mjs");
/** xale.in's sitemap, the only pages we may link there (links.md principle 6); under scripts/, so every build snapshot carries it */
const XALE_LIST = "scripts/data/xale-urls.txt";
if (!exists(path.join(ROOT, XALE_LIST))) fail("xale-url", XALE_LIST, "xale.in's sitemap list is missing from this build, so no Xale link can be checked");
else {
  const xaleAllowed = XL.parseUrlList(src(XALE_LIST));
  let credited = 0;
  let bodyPages = 0;
  let bodyLinks = 0;
  const targets = new Map();
  const bare = [];
  for (const [p, pg] of pages) {
    const { gaps, links } = XL.pageGaps(p, pg.html, xaleAllowed);
    for (const g of gaps) fail(g.rule, p, g.msg);
    if (!links.hasFooter) bare.push(p);
    else if (links.credit?.length === XL.FOOTER_PAIR.length) credited++;
    if (links.body.length) bodyPages++;
    bodyLinks += links.body.length;
    for (const l of links.body) {
      const t = XL.readXale(l.href)?.path ?? l.href;
      targets.set(t, (targets.get(t) ?? 0) + 1);
    }
  }
  // a scheduled post has no page yet, and it can go public without a new build: its markdown gets the same checks
  for (const slug of scheduledSlugs)
    for (const g of XL.markdownLinkGaps(read(path.join(POSTS_DIR, `${slug}.md`)), xaleAllowed)) fail(g.rule, `/blog/${slug} (scheduled)`, `line ${g.line}: ${g.msg}`);
  // llms.txt names xale.in for AI crawlers: the same addresses, by the same rule
  for (const g of XL.sourceUrlGaps(llms, xaleAllowed)) fail(g.rule, "/llms.txt", `line ${g.line}: ${g.msg}`);
  const top = [...targets].sort((a, b) => b[1] - a[1]);
  notes.push(
    `xale links: the footer credit on ${credited} of ${pages.size} pages (${credited * XL.FOOTER_PAIR.length} links); ${bodyLinks} body links on ${bodyPages} pages, to ${targets.size} xale.in pages` +
      (top.length ? ` (most linked: ${top.slice(0, 6).map(([t, n]) => `${t} ×${n}`).join(", ")})` : "") +
      (bare.length ? `; no site footer on: ${bare.slice(0, 8).join(", ")}${bare.length > 8 ? ` and ${bare.length - 8} more` : ""}` : ""),
  );
}

// the phrase gate, on the source: the retired lines stay out of the copy (comments are not read)
const phraseGate = XL.phraseGate(XL.readSource(ROOT));
for (const h of phraseGate.fails) fail("xale-phrase", `${h.file}:${h.line}`, `"${h.phrase}" (${h.why}): …${h.excerpt}…`);
{
  const byName = new Map();
  for (const h of phraseGate.allowed) byName.set(h.allowed, (byName.get(h.allowed) ?? 0) + 1);
  notes.push(
    `xale-phrase: ${phraseGate.allowed.length} lines let through by name (${[...byName].map(([n, c]) => `${n} ×${c}`).join("; ") || "none"})` +
      (phraseGate.stale.length ? `; allow-list entries that let nothing through any more (they can go): ${phraseGate.stale.join("; ")}` : ""),
  );
}

/* ———————————————— checks: client modules vs @/lib/env ———————————————— */

const SRC = path.join(ROOT, "src");
const files = walk(SRC).filter((f) => /\.(ts|tsx)$/.test(f));
const resolve = (from, spec) => {
  let base;
  if (spec.startsWith("@/")) base = path.join(SRC, spec.slice(2));
  else if (spec.startsWith(".")) base = path.resolve(path.dirname(from), spec);
  else return undefined;
  for (const cand of [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts"), path.join(base, "index.tsx")])
    if (exists(cand) && fs.statSync(cand).isFile()) return cand;
  return undefined;
};
const imports = new Map();
const isClient = new Map();
for (const f of files) {
  const text = read(f);
  isClient.set(f, /^\s*(?:\/\*[\s\S]*?\*\/\s*|\/\/[^\n]*\n\s*)*["']use client["']/.test(text));
  const deps = [];
  for (const m of text.matchAll(/^\s*(import|export)\s+(type\s+)?[^;]*?from\s+["']([^"']+)["']/gm)) {
    if (m[2]) continue; // type-only
    const r = resolve(f, m[3]);
    if (r) deps.push(r);
  }
  imports.set(f, deps);
}
/** `root` and every server module that imports it, directly or through other server modules */
function dependents(root) {
  const tainted = new Set([root]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const [f, deps] of imports) {
      if (tainted.has(f) || isClient.get(f)) continue;
      if (deps.some((d) => tainted.has(d))) {
        tainted.add(f);
        grew = true;
      }
    }
  }
  return tainted;
}
for (const [root, rule, why] of [
  [path.join(SRC, "lib", "env.ts"), "client-env", "depends on @/lib/env (IS_LIVE is server-only)"],
  // the projects number's module imports the whole project list, which must never ship to the browser
  [path.join(SRC, "content", "stats.ts"), "client-stats", "depends on src/content/stats.ts (it would ship the project list to the browser)"],
]) {
  const tainted = dependents(root);
  for (const [f, deps] of imports) {
    if (!isClient.get(f)) continue;
    for (const d of deps.filter((x) => tainted.has(x)))
      fail(rule, path.relative(ROOT, f), `"use client" module imports ${path.relative(ROOT, d)}, which ${why}`);
  }
}

/* ———————————————— report ———————————————— */

const mode = LIVE ? "LIVE (marketlube.in)" : "REVIEW (noindex deployment)";
console.log(`seo-lint: ${pages.size} pages, ${sitemap.size} sitemap URLs, mode ${mode}${LIVE ? "" : " — placeholder checks run only in LIVE builds"}`);
for (const n of notes) console.log(`  · ${n}`);
// warnings: printed in every build, counted in no failure
for (const w of warnings) console.log(`  ! warning (${w.rule}) ${w.where}: ${w.msg}`);
if (!failures.length) {
  console.log("seo-lint: all checks passed");
  process.exit(0);
}
const byRule = new Map();
for (const f of failures) byRule.set(f.rule, [...(byRule.get(f.rule) ?? []), f]);
for (const [rule, list] of byRule) {
  console.error(`\n✗ ${rule} (${list.length})`);
  for (const f of list.slice(0, 60)) console.error(`  ${f.where}: ${f.msg}`);
  if (list.length > 60) console.error(`  … and ${list.length - 60} more`);
}
console.error(`\nseo-lint: ${failures.length} failure(s). Fix them or the deploy stops here (SEO-PRACTICES §13).`);
process.exit(1);
