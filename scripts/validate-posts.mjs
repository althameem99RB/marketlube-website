// Validates src/content/blog/*.md frontmatter + basic content rules, for every
// post: published and scheduled alike (scheduled publishing, src/lib/publish.ts).
// Usage: node scripts/validate-posts.mjs [slug...]
import fs from "node:fs";
import path from "node:path";
import { getFrontmatter } from "next-mdx-remote-client/utils";
import { z } from "zod";

const DIR = path.join(process.cwd(), "src/content/blog");
const Frontmatter = z.object({
  // SEO-PRACTICES §3 / SEO-BLOG-PLAN: title ≤ 60 characters, description 140–160
  title: z.string().min(10).max(60),
  description: z.string().min(140).max(160),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  // optional exact go-live time on `date`, ISO 8601 with an offset (src/lib/publish.ts)
  publishAt: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/).optional(),
  updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  // mirrors CATEGORY in src/lib/blog.ts (push 25 added software-erp-and-apps, IT plan §17.4.14)
  category: z.enum(["performance-marketing", "social-and-video", "seo-and-ai-search", "branding-and-design", "websites-and-ecommerce", "crm-and-automation", "software-erp-and-apps", "playbooks"]),
  tags: z.array(z.string()),
  keyword: z.string(),
  // Mirrors AUTHOR_KEYS in src/content/site.ts (real, named people: SEO-PRACTICES §4)
  author: z.enum(["althameem-ali", "fidal-p"]),
  cover: z.object({ from: z.string().regex(/^#[0-9a-fA-F]{6}$/), to: z.string().regex(/^#[0-9a-fA-F]{6}$/), motif: z.enum(["rings", "grid", "bars", "orbit", "wave", "prism"]) }),
  services: z.array(z.string()).optional(),
  industries: z.array(z.string()).optional(),
  featured: z.boolean().optional(),
});
const ROUTES = new Set(JSON.parse(fs.readFileSync(path.join(process.cwd(), "scripts/routes.json"), "utf8")));
/** /services/<slug> for each services.ts entry held with `indexable: false` (read as text: this script can't import TypeScript) */
function heldServices() {
  const src = fs.readFileSync(path.join(process.cwd(), "src/content/services.ts"), "utf8");
  const out = [];
  for (const m of src.matchAll(/\n {4}slug: "([^"]+)"[\s\S]*?(?=\n {4}slug: "|\n\];)/g))
    if (/\n {4}indexable: false\b/.test(m[0])) out.push(`/services/${m[1]}`);
  return out;
}
const FILES = fs.readdirSync(DIR).filter((f) => f.endsWith(".md"));
/*
 * Post images: `![alt](/path.webp "caption")`. The template renders only images registered with their
 * size in src/content/blog-figures.ts (read here as text: this script can't import TypeScript), so each
 * one must be listed there, have alt text and exist in public/. Images are not links: they are taken out
 * of the source before the link checks.
 */
const IMAGE = /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g;
const FIGURES = new Set(
  [...fs.readFileSync(path.join(process.cwd(), "src/content/blog-figures.ts"), "utf8").matchAll(/^\s*"(\/[^"]+)":\s*\{\s*width:\s*\d+,\s*height:\s*\d+\s*\}/gm)].map((m) => m[1]),
);

/*
 * Scheduled publishing, mirroring src/lib/publish.ts (this script runs on plain node and can't import
 * TypeScript): a post goes public at its `date` 09:00 IST, or at `publishAt`. "Now" is BLOG_NOW where
 * the site honours it (anywhere but the live Vercel deployment). Posts may link to a post scheduled
 * after them, or to a planned one with no file yet (a /blog/ route in scripts/routes.json): the link
 * renders as plain text until that post is public (components/blog/scheduled-links.ts).
 */
const IST_MS = 330 * 60_000;
const istDay = (ms) => new Date(ms + IST_MS).toISOString().slice(0, 10);
const istLabel = (ms) => `${new Date(ms + IST_MS).toISOString().slice(0, 16).replace("T", " ")} IST`;
const publishTime = (fm) => Date.parse(fm.publishAt ?? `${fm.date}T09:00:00+05:30`);
const onLiveSite = process.env.VERCEL === "1" && process.env.VERCEL_ENV === "production" && process.env.NOINDEX !== "1";
const PINNED = onLiveSite ? "" : process.env.BLOG_NOW?.trim() ?? "";
const NOW = PINNED ? Date.parse(PINNED) : Date.now();
if (PINNED && (!/T\d{2}:\d{2}.*(?:Z|[+-]\d{2}:\d{2})$/.test(PINNED) || Number.isNaN(NOW))) {
  console.error(`BLOG_NOW="${PINNED}" is not an ISO date-time with an offset, e.g. 2026-10-20T10:00:00+05:30`);
  process.exit(1);
}
/** slug → go-live instant, for every post that has a parseable date */
const LIVE_AT = new Map(
  FILES.map((f) => {
    const { frontmatter } = getFrontmatter(fs.readFileSync(path.join(DIR, f), "utf8"));
    return [f.replace(/\.md$/, ""), publishTime(frontmatter ?? {})];
  }),
);
// SEO-PRACTICES §3: a post's first link to a money page (/services/*, /industries/*,
// a buyer page under an industry such as /industries/education/study-abroad-consultancies
// (push 23), /digital-marketing-agency-*) comes within 150 body words — and it must be an
// INDEXABLE one. GATED mirrors the noindex money pages on 30 Sep 2026 (industry and city
// gates in src/lib/gates.ts); update it when a gate flips. It gains any buyer page below its
// gate (gates.ts segmentIndexable; none in push 23). A service page held with
// `indexable: false` in services.ts joins it by itself (push 25: the app page left it when its
// proof opened it, D22); a proofGate page counts its proof in gates.ts, and
// scripts/seo-lint.mjs checks the built truth.
const GATED = new Set([
  ...heldServices(),
  "/industries/healthcare",
  "/industries/jewellery",
  "/industries/beauty-wellness",
  "/industries/fashion-textiles",
  "/digital-marketing-agency-kochi",
  "/digital-marketing-agency-qatar",
  "/digital-marketing-agency-riyadh",
]);
/*
 * Consultation links (CONTENT-AUTHORING §4): a post's closing paragraph may link a co-founder's
 * consultation with a fragment that ticks a topic in the form, /people/<key>#topic-<slug> or
 * /business-consultation#topic-<slug>, or the form's own section (#consult, #book). The route check
 * reads a link up to its "#", so this list catches a mistyped topic. It mirrors TOPICS in
 * src/components/consult/consult.ts; scripts/consult.test.mjs checks it.
 */
const CONSULT_FRAGMENTS = new Set([
  "topic-marketing",
  "topic-ads-audit",
  "topic-social",
  "topic-branding",
  "topic-systems",
  "topic-leads",
  "topic-crm-erp",
  "topic-ai",
  "topic-projects",
  "topic-tech",
  "topic-seo",
  "topic-scaling",
  "topic-sales",
  "topic-ecommerce",
  "topic-not-sure",
  "consult",
  "book",
]);
const CONSULT_LINK = /\]\((\/people\/[a-z0-9-]+|\/business-consultation)#([^)\s"]*)/g;
const MONEY = /^\/(services\/[^/]+|industries\/[^/]+(?:\/[^/]+)?|digital-marketing-agency-[a-z-]+)$/;
const FIRST_MONEY_MAX = 150;
/** Words before the first indexable money-page link (markdown tokens without letters/digits don't count) */
function firstMoneyLink(body) {
  for (const m of body.matchAll(/\[[^\]]*\]\((\/[^)\s#]*)/g)) {
    const href = m[1].replace(/\/$/, "") || "/";
    if (!MONEY.test(href) || GATED.has(href)) continue;
    const words = body.slice(0, m.index).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
    return { href, words };
  }
  return undefined;
}
const only = process.argv.slice(2);
let bad = 0;
for (const f of FILES) {
  const slug = f.replace(/\.md$/, "");
  if (only.length && !only.includes(slug)) continue;
  const raw = fs.readFileSync(path.join(DIR, f), "utf8");
  const { frontmatter, strippedSource } = getFrontmatter(raw);
  const r = Frontmatter.safeParse(frontmatter);
  const words = strippedSource.split(/\s+/).filter(Boolean).length;
  const images = [...strippedSource.matchAll(IMAGE)].map((m) => ({ alt: m[1].trim(), src: m[2], caption: m[3] ?? "" }));
  const linkSource = strippedSource.replace(IMAGE, " ");
  const links = [...linkSource.matchAll(/\]\((\/[^)\s#]*)/g)].map((m) => m[1].replace(/\/$/, "") || "/");
  // a post's own route counts from the file, so a post can link to one that is still scheduled
  const isPost = (l) => l.startsWith("/blog/") && LIVE_AT.has(l.slice(6));
  const broken = links.filter((l) => !ROUTES.has(l) && !isPost(l));
  const issues = [];
  const notes = [];
  if (!r.success) issues.push("frontmatter: " + r.error.issues.map((i) => i.path.join(".") + " " + i.message).join("; "));
  const liveAt = LIVE_AT.get(slug);
  if (r.success && r.data.publishAt && (Number.isNaN(liveAt) || istDay(liveAt) !== r.data.date))
    issues.push(`publishAt ${r.data.publishAt} is not a time on the post's date (${r.data.date}, India time): publishAt sets the hour, date sets the day`);
  // a link to a post that goes public after this one does (or after now) shows as plain text until then
  for (const l of new Set(links.filter(isPost))) {
    const at = LIVE_AT.get(l.slice(6));
    if (at > Math.max(NOW, liveAt)) notes.push(`links to ${l}, which goes public later (${istLabel(at)}): plain text until then`);
  }
  for (const l of new Set(links.filter((l) => /^\/blog\/[a-z0-9-]+$/.test(l) && !isPost(l) && ROUTES.has(l))))
    notes.push(`links to ${l}, a planned post with no file yet: plain text until it is written and public`);
  if (words < 1200) issues.push(`only ${words} words`);
  if (/<[A-Za-z]/.test(strippedSource.replace(/```[\s\S]*?```/g, ""))) issues.push("contains HTML/JSX tags — use plain markdown");
  if (broken.length) issues.push("internal links to unknown routes: " + [...new Set(broken)].join(", "));
  for (const frag of new Set([...linkSource.matchAll(CONSULT_LINK)].map((m) => m[2])))
    if (!CONSULT_FRAGMENTS.has(frag)) issues.push(`unknown consultation fragment #${frag}`);
  for (const im of images) {
    if (!im.alt) issues.push(`image ${im.src} has no alt text`);
    if (!FIGURES.has(im.src)) issues.push(`image ${im.src} is not registered with its size in src/content/blog-figures.ts`);
    else if (!fs.existsSync(path.join(process.cwd(), "public", im.src))) issues.push(`image ${im.src} is not in public/`);
    // a labelled sample screen (push 25, IT plan §16 and §17.6): the alt starts "Sample screen:" and the caption says so
    if (im.src.startsWith("/samples/") && (!im.alt.startsWith("Sample screen:") || !im.caption.includes("Sample screen")))
      issues.push(`image ${im.src} is a sample screen: its alt must start "Sample screen:" and its caption (the markdown title) say "Sample screen"`);
  }
  const money = firstMoneyLink(linkSource);
  if (!money) issues.push("no link to an indexable money page (/services/, /industries/ and the buyer pages under them, /digital-marketing-agency-)");
  else if (money.words > FIRST_MONEY_MAX)
    issues.push(`first indexable money-page link (${money.href}) comes after ${money.words} words; max ${FIRST_MONEY_MAX}`);
  if (!/^## /m.test(strippedSource)) issues.push("no H2 sections");
  if (/^# /m.test(strippedSource)) issues.push("contains an H1 (#) — the title is the H1; start at ##");
  const when = liveAt > NOW ? ` (scheduled: ${istLabel(liveAt)})` : "";
  console.log(`${issues.length ? "✗" : "✓"} ${slug}${when} — ${words} words, ${links.length} internal links${money ? `, first money link at word ${money.words}` : ""}${issues.length ? "\n   " + issues.join("\n   ") : ""}${notes.length ? "\n   note: " + notes.join("\n   note: ") : ""}`);
  if (issues.length) bad++;
}

// the schedule (information only: two posts may share a day)
const ahead = [...LIVE_AT].filter(([, at]) => at > NOW).sort((a, b) => a[1] - b[1]);
const days = new Map();
for (const [slug, at] of ahead) days.set(istDay(at), [...(days.get(istDay(at)) ?? []), slug]);
console.log(
  `\n${LIVE_AT.size} posts: ${LIVE_AT.size - ahead.length} published, ${ahead.length} scheduled` +
    (ahead.length ? `\n${ahead.map(([slug, at]) => `  ${istLabel(at)}  ${slug}`).join("\n")}` : ""),
);
for (const [day, slugs] of days) if (slugs.length > 1) console.log(`note: ${slugs.length} posts go public on ${day}: ${slugs.join(", ")}`);
process.exit(bad ? 1 : 0);
