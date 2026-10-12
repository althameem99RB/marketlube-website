/**
 * The Xale platform release (12 Oct 2026; docs/research/xale-platform-2026-10-12/plan.md 9.3, links.md section 4):
 * the link helper every outside link uses (src/lib/xale-links.ts), the checks in scripts/lib/xale-lint.mjs, each
 * proven to bite on a small made-up page or file (the links, the retired lines, and the lines retired only where
 * they are said of Xale: the old usage figures and two credits), the shared code the release added (the footer credit, the
 * components that set rel, the case-study CTA's fields and a chapter's fixed anchor), Xale's entity in JSON-LD (the
 * reference a post and the Xale case study point at, and that no page describes xale.in's node), and the sitemap list.
 * The real pages and the real copy are checked by scripts/seo-lint.mjs after a build, not here.
 *   node scripts/xale.test.mjs
 *   node --experimental-strip-types --test scripts/xale.test.mjs
 * (On a Node that doesn't strip types by default, the first form runs itself again with the flag.)
 */
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

if (!process.features?.typescript) {
  const run = spawnSync(
    process.execPath,
    ["--experimental-strip-types", "--no-warnings", ...process.execArgv, fileURLToPath(import.meta.url), ...process.argv.slice(2)],
    { stdio: "inherit" },
  );
  process.exit(run.status ?? 1);
}

const { SRC } = await import("./lib/ts-hooks.mjs");
const load = (rel) => import(pathToFileURL(SRC + rel).href);
const ROOT = path.resolve(SRC, "..");
const src = (rel) => readFileSync(path.join(ROOT, rel), "utf8");
const H = await load("lib/xale-links.ts");
const XL = await import("./lib/xale-lint.mjs");

const LIST = src("scripts/data/xale-urls.txt");
const allowed = XL.parseUrlList(LIST);

/* ———————————————— the helper ———————————————— */

test("isXaleHref: xale.in and its hosts, nothing else", () => {
  for (const yes of ["https://www.xale.in", "https://www.xale.in/", "https://xale.in/platform", "http://xale.in", "https://www.xale.in/ai-crm#voice", "https://WWW.XALE.IN/pricing", "https://app.xale.in/login", "https://www.xale.in?x=1"])
    assert.equal(H.isXaleHref(yes), true, yes);
  for (const no of ["https://xale.info", "https://notxale.in/", "https://example.com/?u=https://www.xale.in", "/case-studies/xale", "xale.in/pricing", "mailto:hi@xale.in", "https://xale.in.example.com/", "", undefined, null])
    assert.equal(H.isXaleHref(no), false, String(no));
});

test("xaleRel: a Xale link keeps the referrer, every other outside link hides it", () => {
  assert.equal(H.xaleRel("https://www.xale.in/platform"), "noopener");
  assert.equal(H.xaleRel("https://wa.me/919999999999"), "noopener noreferrer");
  assert.equal(H.xaleRel("https://www.zoho.com/crm/"), "noopener noreferrer");
  assert.deepEqual(H.outsideLinkProps("https://www.xale.in/"), { target: "_blank", rel: "noopener" });
  assert.deepEqual(H.outsideLinkProps("https://www.instagram.com/marketlube"), { target: "_blank", rel: "noopener noreferrer" });
  assert.equal(H.XALE_REL, "noopener");
  assert.equal(H.OUTSIDE_REL, "noopener noreferrer");
});

test("the helper's addresses are xale.in's own form, and both are in its sitemap", () => {
  assert.equal(H.XALE_ORIGIN, `https://${XL.XALE_HOST}`);
  assert.equal(H.XALE_HOME, "https://www.xale.in/");
  assert.equal(H.XALE_PLATFORM, "https://www.xale.in/platform");
  assert.deepEqual(XL.urlGaps(H.XALE_HOME, allowed), []);
  assert.deepEqual(XL.urlGaps(H.XALE_PLATFORM, allowed), []);
  assert.deepEqual([H.XALE_HOME, H.XALE_PLATFORM].map((u) => XL.readXale(u).path), XL.FOOTER_PAIR);
});

test("the lint and the helper agree on what a Xale link is", () => {
  for (const href of ["https://www.xale.in", "https://xale.in/x", "http://app.xale.in", "https://xale.info", "https://example.com", "/pricing", "", "https://xale.in.example.com/"])
    assert.equal(XL.isXaleHref(href), H.isXaleHref(href), href);
});

/* ———————————————— the sitemap list ———————————————— */

test("the sitemap list: 184 pages, the ones the link map needs among them", () => {
  const lines = LIST.split("\n").filter((l) => l.trim() && !l.startsWith("#"));
  assert.equal(lines.length, 184);
  assert.equal(allowed.size, 184);
  for (const l of lines) assert.match(l, /^https:\/\/www\.xale\.in(\/[a-z0-9/-]*)?$/, l);
  for (const p of ["/", "/platform", "/pricing", "/features", "/ai-crm", "/ai-telecaller", "/crm-automation", "/customers/skymark-education", "/best-study-abroad-crm", "/whatsapp-crm-for-education"])
    assert.ok(allowed.has(p), p);
  // the copy the lint reads is the list the plan saved (the docs folder is not in every build snapshot)
  const saved = path.join(ROOT, "docs/research/xale-platform-2026-10-12/xale-urls.txt");
  if (existsSync(saved)) assert.deepEqual([...XL.parseUrlList(readFileSync(saved, "utf8"))].sort(), [...allowed].sort());
});

/* ———————————————— xale-url ———————————————— */

test("xale-url: a page in the sitemap passes, with or without a slash or a #section", () => {
  for (const ok of ["https://www.xale.in", "https://www.xale.in/", "https://www.xale.in/platform", "https://www.xale.in/platform/", "https://www.xale.in/ai-crm#voice", "https://www.xale.in/llms.txt", "https://www.xale.in/llms-full.txt", "https://www.xale.in/rss.xml"])
    assert.deepEqual(XL.urlGaps(ok, allowed), [], ok);
  // not a Xale link: nothing to say
  assert.deepEqual(XL.urlGaps("https://www.zoho.com/crm/", allowed), []);
});

test("xale-url bites: a page that is not in the sitemap, the bare host, http, a query string, another host", () => {
  const one = (href) => XL.urlGaps(href, allowed);
  assert.match(one("https://www.xale.in/build-on-xale")[0], /not in xale\.in's sitemap/);
  assert.match(one("https://www.xale.in/customers/skymark")[0], /not in xale\.in's sitemap/);
  // the bare host redirects: the message gives the address to write
  assert.equal(one("https://xale.in/platform").length, 1);
  assert.match(one("https://xale.in/platform")[0], /redirect.*write https:\/\/www\.xale\.in\/platform$/);
  assert.match(one("https://xale.in/")[0], /write https:\/\/www\.xale\.in\/$/);
  assert.match(one("http://www.xale.in/pricing")[0], /write https:\/\/www\.xale\.in\/pricing$/);
  assert.match(one("https://www.xale.in/pricing?plan=pro")[0], /query string/);
  assert.match(one("https://app.xale.in/login")[0], /app\.xale\.in is not xale\.in's site/);
  // a page that is wrong twice says both
  assert.equal(one("https://xale.in/build-on-xale").length, 2);
});

/* ———————————————— built pages ———————————————— */

const a = (href, { rel = "noopener", text = "Xale", target = "_blank" } = {}) => `<a href="${href}"${target ? ` target="${target}"` : ""}${rel ? ` rel="${rel}"` : ""}>${text}</a>`;
const FOOTER = `<footer data-site-footer="true" class="x"><nav><a href="/work">Work</a></nav><div><p data-xale-credit="">Every system we build runs on ${a("https://www.xale.in/", { text: "Xale" })}, the CRM platform by Xale Private Limited. ${a("https://www.xale.in/platform", { text: "See the platform." })}</p><p>© 2026</p></div></footer>`;
const page = (body, footer = FOOTER) => `<!doctype html><html><head><title>t</title><style>a{color:red}</style></head><body><header data-site-header=""><a href="/">home</a></header><main>${body}</main>${footer}<script>self.__next_f.push([1,"<a href=\\"https://www.xale.in/not-a-page\\">x</a>"])</script></body></html>`;
const PAGES = ["/platform", "/pricing", "/features", "/ai-crm", "/ai-telecaller", "/crm-automation", "/customers", "/whatsapp-crm", "/crm-integrations", "/best-education-crm", "/best-academy-crm", "/study-abroad-crm", "/meta-lead-ads-crm", "/web-forms-crm", "/crm-reports-analytics", "/multi-branch-crm", "/lead-management-software", "/follow-up-management-crm", "/crm-with-call-recording", "/industries/education", "/industries/academy"];
const bodyWith = (n) => PAGES.slice(0, n).map((p) => `<p>Read ${a(`https://www.xale.in${p}`, { text: `Xale's ${p.slice(1)} page` })}.</p>`).join("");
const rules = (r) => r.gaps.map((g) => g.rule);

test("pageXaleLinks: the body, the footer and the credit apart; scripts and other sites left out", () => {
  const links = XL.pageXaleLinks(page(`${bodyWith(2)}<p><a href="https://www.zoho.com/crm/" rel="noopener noreferrer">Zoho</a> <a href="/case-studies/xale">our story</a></p>`));
  assert.equal(links.hasFooter, true);
  assert.deepEqual(links.body.map((l) => l.href), ["https://www.xale.in/platform", "https://www.xale.in/pricing"]);
  assert.deepEqual(links.footer.map((l) => l.href), ["https://www.xale.in/", "https://www.xale.in/platform"]);
  assert.deepEqual(links.credit.map((l) => l.text), ["Xale", "See the platform."]);
  assert.deepEqual(links.body[0], { href: "https://www.xale.in/platform", rel: ["noopener"], target: "_blank", text: "Xale's platform page" });
});

test("a clean page passes every link check", () => {
  assert.deepEqual(XL.pageGaps("/services/crm-development", page(bodyWith(8)), allowed).gaps, []);
  assert.deepEqual(XL.pageGaps("/about", page("<p>No Xale link in the body.</p>"), allowed).gaps, []);
});

test("xale-count bites: nine body links fail, eight pass, and the footer pair is never counted", () => {
  assert.equal(XL.XALE_MAX_BODY, 8);
  assert.deepEqual(rules(XL.pageGaps("/blog/a-post", page(bodyWith(8)), allowed)), []);
  const nine = XL.pageGaps("/blog/a-post", page(bodyWith(9)), allowed);
  assert.deepEqual(rules(nine), ["xale-count"]);
  assert.match(nine.gaps[0].msg, /^9 links to xale\.in in the body \(max 8, the footer pair not counted\)/);
});

test("xale-count: the Xale case study is the one named exception, at 20", () => {
  assert.deepEqual(XL.XALE_MAX_BODY_BY_PATH, { "/case-studies/xale": 20 });
  assert.equal(XL.maxBodyLinks("/case-studies/xale"), 20);
  assert.equal(XL.maxBodyLinks("/case-studies/skymark-education"), 8);
  assert.equal(XL.maxBodyLinks("/"), 8);
  assert.deepEqual(rules(XL.pageGaps("/case-studies/xale", page(bodyWith(20)), allowed)), []);
  assert.deepEqual(rules(XL.pageGaps("/case-studies/xale", page(bodyWith(21)), allowed)), ["xale-count"]);
  assert.deepEqual(rules(XL.pageGaps("/case-studies/skymark-education", page(bodyWith(20)), allowed)), ["xale-count"]);
});

test("xale-rel bites: nofollow, sponsored, ugc, noreferrer and a UTM tag, each on its own", () => {
  for (const rel of ["nofollow", "sponsored", "ugc", "noopener noreferrer", "nofollow noopener noreferrer", "NoFollow"]) {
    const r = XL.pageGaps("/p", page(`<p>${a("https://www.xale.in/pricing", { rel })}</p>`), allowed);
    assert.deepEqual(rules(r), ["xale-rel"], rel);
    assert.match(r.gaps[0].msg, /followed and keeps the referrer/);
  }
  const utm = XL.pageGaps("/p", page(`<p>${a("https://www.xale.in/pricing?utm_source=marketlube&amp;utm_medium=referral")}</p>`), allowed);
  assert.deepEqual(rules(utm), ["xale-rel"]);
  assert.match(utm.gaps[0].msg, /UTM tag \(utm_source, utm_medium\)/);
  // the same words on a link to another site are that link's own business
  assert.deepEqual(XL.pageGaps("/p", page(`<p><a href="https://example.com" rel="nofollow noopener noreferrer">x</a></p>`), allowed).gaps, []);
  // no rel at all, or noopener alone, is fine
  assert.deepEqual(XL.pageGaps("/p", page(`<p>${a("https://www.xale.in/pricing", { rel: "" })}${a("https://www.xale.in/features")}</p>`), allowed).gaps, []);
});

test("xale-url bites on a built page, and names the link", () => {
  const r = XL.pageGaps("/p", page(`<p>${a("https://xale.in/ai-crm")} ${a("https://www.xale.in/build-on-xale")}</p>`), allowed);
  assert.deepEqual(rules(r), ["xale-url", "xale-url"]);
  assert.match(r.gaps[0].msg, /write https:\/\/www\.xale\.in\/ai-crm$/);
  assert.match(r.gaps[1].msg, /\/build-on-xale is not in xale\.in's sitemap/);
});

test("xale-footer bites: no credit, a changed pair, a wrong rel, a third link", () => {
  const foot = (inner) => `<footer data-site-footer="">${inner}</footer>`;
  const credit = (x, y) => `<p data-xale-credit="">${x} ${y}</p>`;
  const home = a("https://www.xale.in/");
  const platform = a("https://www.xale.in/platform", { text: "See the platform." });
  const only = (footer) => XL.pageGaps("/p", page("<p>x</p>", footer), allowed).gaps.filter((g) => g.rule === "xale-footer").map((g) => g.msg);
  assert.deepEqual(only(foot(credit(home, platform))), []);
  assert.match(only(foot("<p>© 2026</p>"))[0], /no platform credit line/);
  assert.match(only(foot(credit(platform, home)))[0], /exactly two links, to xale\.in's home and \/platform, in that order/);
  assert.match(only(foot(credit(home, a("https://www.xale.in/pricing"))))[0], /exactly two links/);
  assert.match(only(foot(credit(home, "")))[0], /exactly two links/);
  assert.match(only(foot(credit(home, a("https://www.xale.in/platform", { rel: "noopener noreferrer" }))))[0], /rel="noopener noreferrer": it is "noopener" only/);
  assert.match(only(foot(credit(home, a("https://www.xale.in/platform", { rel: "" }))))[0], /it is "noopener" only/);
  assert.match(only(foot(`${credit(home, platform)}<p>${a("https://www.xale.in/pricing")}</p>`))[0], /links xale\.in 3 times/);
  // a page that renders no site footer has no credit to check, and its links all count as body links
  const bare = XL.pageGaps("/p", `<html><body><main>${bodyWith(2)}</main></body></html>`, allowed);
  assert.deepEqual(bare.gaps, []);
  assert.equal(bare.links.hasFooter, false);
  assert.equal(bare.links.body.length, 2);
});

/* ———————————————— a post with no built page yet ———————————————— */

test("markdownLinkGaps: a scheduled post's Xale links get the address, UTM and count checks, with the line", () => {
  const ok = "---\ntitle: \"A post\"\n---\n\nRead [Xale's AI CRM page](https://www.xale.in/ai-crm). And [pricing](https://www.xale.in/pricing).\n";
  assert.deepEqual(XL.markdownLinkGaps(ok, allowed), []);
  const bad = "Intro.\n\nSee [the platform](https://xale.in/platform), [a page](https://www.xale.in/nope) and [tagged](https://www.xale.in/pricing?utm_source=ml).\n";
  const gaps = XL.markdownLinkGaps(bad, allowed);
  assert.deepEqual(gaps.map((g) => [g.rule, g.line]), [["xale-url", 3], ["xale-url", 3], ["xale-rel", 3]]);
  const many = PAGES.slice(0, 9).map((p) => `[x](https://www.xale.in${p})`).join("\n\n");
  assert.deepEqual(XL.markdownLinkGaps(many, allowed).map((g) => g.rule), ["xale-count"]);
  assert.deepEqual(XL.markdownLinkGaps(PAGES.slice(0, 8).map((p) => `[x](https://www.xale.in${p})`).join("\n\n"), allowed), []);
  // an address that ends a sentence: the full stop is not part of it
  assert.deepEqual(XL.sourceXaleUrls("Its plans are on https://www.xale.in/pricing. Next."), [{ href: "https://www.xale.in/pricing", line: 1 }]);
});

/* ———————————————— the phrase gate ———————————————— */

const hits = (file, text, opts) => XL.phraseHits(file, text, opts);
const failed = (file, text, opts) => hits(file, text, opts).filter((h) => !h.allowed).map((h) => h.phrase);
const POST = "src/content/blog/some-post.md";

test("the gate knows every retired line by name", () => {
  assert.deepEqual(XL.PHRASES.map((p) => p.id), [
    "from scratch",
    "off-the-shelf",
    "own the source code",
    "source code is yours",
    "source code is handed over",
    "custom CRM beats",
    "evolved into Xale",
    "grew into Xale",
    "two years on Xale",
    "our price for a system we set up on Xale",
    "became Xale",
  ]);
  // the three lines on how Xale charges left the list on 13 Oct 2026: they are xale.in's own words for its plans now
  for (const gone of ["per workspace, never per user", "no per-user licence", "charges per workspace"]) assert.ok(![...XL.PHRASES, ...XL.XALE_PHRASES, ...XL.PRICE_PHRASES].some((p) => p.id === gone), gone);
  // the gate reads the content, the pages, and the shared components and helpers that print copy of their own
  assert.deepEqual(XL.GATE_DIRS, ["src/content", "src/app", "src/components", "src/lib"]);
  const read = XL.readSource(ROOT).map((f) => f.file);
  for (const f of ["src/content/case-studies.ts", "src/app/page.tsx", "src/components/layout/Footer.tsx", "src/components/home/ProofStory.tsx", "src/lib/xale-links.ts"]) assert.ok(read.includes(f), f);
  assert.ok(read.some((f) => f.startsWith("src/content/blog/") && f.endsWith(".md")));
  assert.ok(!read.some((f) => f.startsWith("src/app/dev/")), "src/app/dev is a 404 in production");
});

test("xale-phrase bites on each retired line, in markdown", () => {
  const each = {
    "from scratch": "Built from scratch on a modern web stack with your own database.",
    "off-the-shelf": "When a custom build is better than an off-the-shelf tool.",
    "own the source code": "You own the source code and all your data.",
    "source code is yours": "After the last payment the source code is yours.",
    "source code is handed over": "The source code is handed over on request after the final payment.",
    "custom CRM beats": "Guides on when a custom CRM beats a packaged one.",
    "evolved into Xale": "Skymark first ran on a CRM our team built for it, which then evolved into Xale.",
    "grew into Xale": "That CRM then grew into Xale.",
    "two years on Xale": "Skymark has spent two years on Xale.",
    "our price for a system we set up on Xale": "It is our price for a system we set up on Xale, not one of xale.in's own plans.",
    "became Xale": "Skymark Education was the first team on what became the Xale platform.",
  };
  for (const [phrase, line] of Object.entries(each)) assert.deepEqual(failed(POST, `Intro.\n\n${line}\n`), [phrase], phrase);
  // the line number is the line's own
  assert.equal(hits(POST, "One.\n\nTwo.\n\nBuilt from scratch.\n")[0].line, 5);
});

test("xale-phrase catches the close forms too", () => {
  for (const line of [
    "A from-scratch build has to get all of this right.",
    "Buy one off the shelf when your work fits.",
    "an Off-The-Shelf ERP",
    "The client owns the source code.",
    "The source code and the data are yours, hosted in your own cloud.",
    "Ask for the source code and it is handed over.",
    "Ask for the source code once the last payment is made, and it is yours.",
    "why custom CRMs beat the rest",
    "the build that evolved into the Xale platform",
    "it has grown into Xale",
    "2 years on Xale",
    // the withdrawn price's own-price line, however it is put
    "It's our own price for a CRM we set up on Xale.",
    "our price for the system that we set up on Xale",
    // the retired Skymark wording (the founder, 13 Oct 2026), each form the release printed
    "our team built it a CRM, that build became Xale",
    "The CRM we built for Skymark became Xale.",
    "the first team on what became Xale",
    "Skymark Education was the first team on what became the Xale platform (reported by our team).",
    "a build that later becomes Xale",
    "It turned into Xale within a year.",
    "Skymark ran on what is now Xale.",
  ])
    assert.equal(failed(POST, line).length, 1, line);
  // and leaves the lines that only look alike
  for (const line of [
    "The ownership point no longer promises source code: your data and your configuration are yours.",
    "The contract should say who holds the source code.",
    "Accounts and source code are set up in your business's name or handed over on completion.",
    "Zoho charges per user; a Xale workspace is quoted on your users and modules.",
    // a per-user price that names neither Xale nor a subscription is nobody's here (the price lint reads it on a price page)
    "From ₹1,000 a user a month.",
    "Skymark runs on Xale today.",
    // the approved origin lines, long and short (the founder, 13 Oct 2026)
    "Our team built a CRM for Skymark Education (reported by our team). Building it for a large consultancy gave us the research, the product thinking and the automation know-how that later helped us build a bigger product, Xale. Skymark moved onto Xale in March 2026, as xale.in's story of the move tells it.",
    "Skymark's first CRM was built by our team (reported by our team), and it runs on Xale today.",
    // "became" of something else, and Xale becoming something
    "Xale became the team's daily tool within a week.",
    "The spreadsheet became a CRM on Xale.",
    "It is our price list, and a system we set up on Xale has a workspace in your name.",
    "scratch cards and shelf talkers",
    // xale.in's own words for its plans, which the gate failed until 13 Oct 2026 and now wants
    "Xale is priced per workspace, never per user.",
    "One fee or a subscription, no per-user licence, live in weeks.",
    "Xale charges per workspace rather than per user.",
    "per workspace never per user",
    "There are no per-user licence fees to us.",
    "no per user license",
    "Xale is charged per workspace.",
    "CRM pricing per workspace, every feature included. No per-user licence, no per-feature add-ons, no per-message markup.",
  ])
    assert.deepEqual(failed(POST, line), [], line);
});

test("the gate reads copy, not code: comments, imports and YAML notes are skipped", () => {
  const ts = [
    "/**",
    ' * The origin line, word for word (never "evolved into Xale" or "grew into Xale", never "two years on Xale").',
    " */",
    'import { x } from "./from-scratch";',
    "// no source-code promise: never \"You own the source code\"",
    "export const page = {",
    '  title: "A CRM on Xale", // was: built from scratch',
    "  body: `Configured and extended.",
    "",
    "Live in weeks.`,",
    "};",
  ].join("\n");
  assert.deepEqual(hits("src/content/x.ts", ts), []);
  const md = '---\ntitle: "A post"\nupdated: "2026-10-12" # the origin line no longer says "evolved into Xale"\ntags: ["crm"]\n---\n\n<!-- was: built from scratch -->\n\nBody.\n';
  assert.deepEqual(hits(POST, md), []);
  // the same words as copy do fail, in a string, a template, JSX text and a front matter value
  assert.deepEqual(failed("src/content/x.ts", 'export const a = "You own the source code.";'), ["own the source code"]);
  assert.deepEqual(failed("src/content/x.ts", "export const a = `Line one.\n\nBuilt from scratch, for ${name}.`;"), ["from scratch"]);
  assert.equal(hits("src/content/x.ts", "export const a = `Line one.\n\nBuilt from scratch, for ${name}.`;")[0].line, 3);
  assert.deepEqual(failed("src/app/x/page.tsx", "export default function P() {\n  return (\n    <p>\n      When a custom CRM beats\n      the rest.\n    </p>\n  );\n}\n"), ["custom CRM beats"]);
  assert.equal(hits("src/app/x/page.tsx", "export default function P() {\n  return (\n    <p>\n      When a custom CRM beats\n      the rest.\n    </p>\n  );\n}\n")[0].line, 4);
  assert.deepEqual(failed(POST, '---\ndescription: "When a custom CRM beats off-the-shelf."\n---\n'), ["off-the-shelf", "custom CRM beats"]);
  // a quoted string sits on one line: its hit reports that line, whatever line breaks it holds
  assert.equal(hits("src/content/x.ts", 'const a = 1;\nexport const b = "One.\\n\\nTwo.\\n\\nBuilt from scratch.";')[0].line, 2);
  // no phrase is read across a ${...}
  assert.deepEqual(failed("src/content/x.ts", "export const a = `built from ${x} scratch`;"), []);
});

test("the three-route allowance: from scratch as the route other builders sell, never as ours", () => {
  const verdict =
    "**Three routes.** A packaged subscription such as Zoho, HubSpot or Odoo fits a standard process and a small team. A system on Xale fits a distinctive process. A from-scratch build is what other builders sell; we don't, because the platform already covers what a from-scratch build spends its first year on.";
  assert.deepEqual(hits(POST, verdict).map((h) => h.allowed), ["three-route", "three-route"]);
  assert.deepEqual(hits("src/content/services.ts", `export const faq = { answer: "A CRM on Xale fits a distinctive process. We don't build from scratch; the platform already covers what a from-scratch build spends its first year on." };`).map((h) => h.allowed), ["three-route", "three-route"]);
  assert.deepEqual(hits(POST, "Pick Zoho if your pipeline is standard; pick a custom CRM on a platform such as Xale when it is not; a from-scratch build only when no platform fits, which is rare.").map((h) => h.allowed), ["three-route"]);
  // a table: the whole table is the context, so the header may name the route and a row say whose it is
  const table = ["| | Packaged subscription | A system on Xale | From scratch |", "|---|---|---|---|", "| Who sells it | Zoho, HubSpot | Marketlube | Other builders |", "| Live in | Days | Weeks | Months |"].join("\n");
  assert.deepEqual(hits(POST, `Intro.\n\n${table}\n\nAfter.`).map((h) => [h.line, h.allowed]), [[3, "three-route"]]);
  // the same table without the row that says whose route it is: fails
  assert.deepEqual(failed(POST, table.replace("Other builders", "A software firm")), ["from scratch"]);
  // set against the Xale route: fine. The same comparison with no Xale route beside it: fails
  assert.deepEqual(failed(POST, "It costs less than a from-scratch build because it is made on the Xale platform."), []);
  assert.deepEqual(failed(POST, "A configured platform vs from-scratch code: on Xale the hard parts are done."), []);
  assert.deepEqual(failed(POST, "It costs less than a from-scratch build."), ["from scratch"]);
  // a post that names Xale and has said whose route it is may name the route again in its other paragraphs
  const said = "A system on Xale is our route. A from-scratch build is what other builders sell; we don't.";
  assert.deepEqual(failed(POST, `${said}\n\nA CRM on Xale goes live in weeks, and a from-scratch build takes months.\n\n| Built from scratch | 8 to 16 weeks |\n`), []);
  assert.deepEqual(failed(POST, "A CRM on Xale goes live in weeks, and a from-scratch build takes months."), ["from scratch"]);
  assert.deepEqual(failed(POST, "A from-scratch CRM build, from another builder, starts at about ₹3 lakh. On Xale it is a setup fee."), []);
  // "we don't" somewhere else in the post is not the same as saying it of the from-scratch route
  assert.deepEqual(failed(POST, "We don't sell Zoho. Xale is our platform.\n\nWe build your CRM from scratch."), ["from scratch"]);
  // a post that never names Xale has no three routes to speak of
  assert.deepEqual(failed(POST, "Other builders sell a from-scratch build.\n\nA from-scratch build takes months."), ["from scratch"]);
  // in a .ts file each string stands alone: one page's disclaimer does not cover another page's line
  assert.deepEqual(
    failed("src/content/services.ts", `export const a = "A CRM on Xale. We don't build from scratch.";\nexport const b = "Your ERP, built from scratch around how you work.";`),
    ["from scratch"],
  );
  // as our offer it fails, with Xale in the paragraph or not
  assert.deepEqual(failed(POST, "1. **Built from scratch** on a modern web stack. You own every screen and every table."), ["from scratch"]);
  assert.deepEqual(failed(POST, "For what a from-scratch build has to get right as it grows, see what we learned building Xale."), ["from scratch"]);
  assert.deepEqual(failed(POST, "We build your CRM from scratch, the way we built Xale."), ["from scratch"]);
  // the allowance is for from scratch only: the other lines have no context that excuses them
  assert.deepEqual(failed(POST, "Other builders say you own the source code; we don't sell that."), ["own the source code"]);
  assert.deepEqual(XL.ROUTE_CONTEXT.phrases, ["from scratch"]);
});

test("the named allow-list: one line of one file, and only while its words cover the hit", () => {
  const names = XL.PHRASE_ALLOW.map((e) => e.name);
  assert.equal(new Set(names).size, names.length);
  for (const e of XL.PHRASE_ALLOW) {
    assert.ok([...XL.PHRASES, ...XL.XALE_PHRASES, ...XL.PRICE_PHRASES].some((p) => p.id === e.phrase), `${e.name}: ${e.phrase}`);
    assert.match(e.file, /^src\/(content|app|components|lib)\//, e.name);
    assert.ok(e.near.length >= 12 && e.why.length >= 10, e.name);
    // the entry's own words do carry the phrase it allows
    assert.equal(hits(e.file, /\.md$/.test(e.file) ? e.near : `export const a = ${JSON.stringify(e.near)};`).length, 1, e.name);
    assert.equal(failed(e.file, /\.md$/.test(e.file) ? `Before, ${e.near}, after.` : `export const a = ${JSON.stringify(`Before, ${e.near}, after.`)};`).length, 0, e.name);
  }
  // the lines plan 4.6's "Not touched" row names are on it
  for (const f of ["how-to-scale-a-service-business", "custom-erp-vs-odoo-zoho", "shopify-vs-woocommerce-india"])
    assert.ok(XL.PHRASE_ALLOW.some((e) => e.file === `src/content/blog/${f}.md`), f);
  const erp = "src/content/blog/custom-erp-vs-odoo-zoho.md";
  assert.deepEqual(hits(erp, "The lesson for a custom build: don't rebuild tax compliance from scratch.").map((h) => h.allowed), ["custom-erp-vs-odoo-zoho: tax compliance"]);
  // another from scratch in the same file is not covered, nor the same words in another file
  assert.deepEqual(failed(erp, "The lesson: don't rebuild tax compliance from scratch.\n\nWe build your ERP from scratch."), ["from scratch"]);
  assert.deepEqual(failed(POST, "Don't rebuild tax compliance from scratch."), ["from scratch"]);
  // the WhatsApp guide: the plan's own name for its packaged route and its question H2, and no other use
  const wa = "src/content/blog/whatsapp-crm-guide.md";
  assert.deepEqual(failed(wa, "when a CRM built on Xale beats an off-the-shelf inbox.\n\n## Should you buy an off-the-shelf WhatsApp tool or build a custom CRM?\n"), []);
  assert.deepEqual(failed(wa, "An off-the-shelf tool is enough if your team is small."), ["off-the-shelf"]);
  // DN7's keyword, with spaces or hyphens, and nothing else in that post
  const dn7 = "src/content/blog/custom-vs-monthly-dental-software.md";
  assert.deepEqual(failed(dn7, '---\nkeyword: "custom vs off the shelf dental software"\n---\n\nThis guide weighs custom vs off-the-shelf dental software the way an owner pays for it.\n'), []);
  assert.deepEqual(failed(dn7, "An off-the-shelf plan fits most clinics."), ["off-the-shelf"]);
});

test("phraseGate: fails, allowed and the allow-list entries that let nothing through any more", () => {
  const erp = "src/content/blog/custom-erp-vs-odoo-zoho.md";
  const gate = XL.phraseGate([
    { file: erp, text: "Don't rebuild tax compliance from scratch.\n\nYou own the source code." },
    { file: "src/content/blog/how-to-scale-a-service-business.md", text: "Chosen from a menu, priced once." },
    { file: POST, text: "A from-scratch build is what other builders sell." },
  ]);
  assert.deepEqual(gate.fails.map((h) => [h.file, h.line, h.phrase]), [[erp, 3, "own the source code"]]);
  assert.deepEqual(gate.allowed.map((h) => h.allowed), ["custom-erp-vs-odoo-zoho: tax compliance", "three-route"]);
  assert.deepEqual(gate.stale, ["how-to-scale-a-service-business: quoted from scratch"]);
  assert.match(gate.fails[0].excerpt, /You own the source code/);
  assert.match(gate.fails[0].why, /rule 7/);
});

/* ———————————————— the phrase gate: lines retired only where they are said of Xale ———————————————— */

const xhits = (file, text, opts) => XL.xaleHits(file, text, opts);
const xfailed = (file, text, opts) => xhits(file, text, opts).filter((h) => !h.allowed).map((h) => h.phrase);
/** `n` characters that end a sentence and name nothing: what sits between "Xale" and a line in the distance tests */
const filler = (n) => `. ${"a".repeat(n - 4)}. `;

test("the gate knows every line retired of Xale by name, and how near Xale has to be", () => {
  assert.deepEqual(XL.XALE_PHRASES.map((p) => p.id), [
    "5 lakh+ leads",
    "1,000+ users",
    "the platform our team made",
    "from the house of Marketlube",
    "practise the SEO",
    "practise the search work",
    // the founder's decision C and his section D (13 Oct 2026): what nobody can prove about the platform
    "zero downtime",
    "100% uptime",
    "never goes down",
    "nobody at Xale can",
    "not even Xale's team",
    "cannot open or decode",
    "never been attacked",
    "no attacks",
    "unhackable",
    "100% secure",
    "bank-grade",
    "military-grade",
    "loved switching",
  ]);
  assert.deepEqual(XL.PRICE_PHRASES.map((p) => [p.id, p.kind]), [["₹1,000 a user a month", "figure"], ["a user a month", "wording"], ["Xale's plan price", "plan"]]);
  assert.equal(XL.XALE_NEAR, 120);
  // the three lists share no name, so an allow-list entry names one line of one of them
  const ids = [...XL.PHRASES, ...XL.XALE_PHRASES, ...XL.PRICE_PHRASES].map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const p of [...XL.XALE_PHRASES, ...XL.PRICE_PHRASES]) assert.ok(p.re.global && p.re.ignoreCase && p.why.length >= 20, p.id);
  // each of them was reworded where it stood, so the allow-list names none of them
  assert.deepEqual(XL.PHRASE_ALLOW.filter((e) => [...XL.XALE_PHRASES, ...XL.PRICE_PHRASES].some((p) => p.id === e.phrase)), []);
});

test("xale-phrase bites on each line said of Xale, in markdown", () => {
  const each = {
    "5 lakh+ leads": "What a CRM has to get right, from Xale's 5 lakh+ leads and our builds.",
    "1,000+ users": "Xale has 1,000+ users today.",
    "the platform our team made": "Every enquiry can land in [Xale](https://www.xale.in/platform), the platform our team made (reported by our team).",
    "from the house of Marketlube": "Full disclosure: Xale is from the house of Marketlube, so we are not neutral about it.",
    "practise the SEO": "Xale CRM is where we practise the SEO and AI-search work we sell.",
    "practise the search work": "Xale is also where we practise the search work we sell.",
  };
  for (const [phrase, line] of Object.entries(each)) {
    assert.deepEqual(xfailed(POST, `Intro.\n\n${line}\n`), [phrase], phrase);
    // the gate itself reports it (phraseHits and phraseGate are what scripts/seo-lint.mjs runs)
    assert.deepEqual(failed(POST, `Intro.\n\n${line}\n`), [phrase], phrase);
  }
  // the old pair together, as eleven posts printed it: both figures, on the line's own number
  const pair = "---\ntitle: \"A post\"\n---\n\nXale runs with 1,000+ users and 5 lakh+ leads (Xale's own figures, October 2026).\n";
  assert.deepEqual(xhits(POST, pair).map((h) => [h.line, h.phrase]), [[5, "5 lakh+ leads"], [5, "1,000+ users"]]);
  // a title and a description in the front matter are copy too
  assert.deepEqual(xfailed(POST, '---\ntitle: "Scalable CRM: Lessons From 5 Lakh+ Leads on Xale"\n---\n\nBody.\n'), ["5 lakh+ leads"]);
  // a hit says what it is, why, and how Xale is beside it
  const [hit] = xhits(POST, "Xale has 1,000+ users today.");
  assert.match(hit.why, /xale\.in no longer publishes it.*https:\/\/www\.xale\.in\/xale-facts/);
  assert.equal(hit.near, "Xale 5 characters before");
  assert.match(hit.excerpt, /Xale has 1,000\+ users today\./);
  assert.match(xhits(POST, "Xale, the platform our team made.")[0].why, /made by Xale Private Limited and built by the team behind Marketlube/);
  // the figures xale.in publishes today, the attribution and the new credit all pass
  for (const line of [
    'Xale\'s fact sheet states "10,000+ new leads captured every month" and "150+ user seats in our largest single workspace" (Platform figures, September 2026).',
    "Xale CRM, made by Xale Private Limited and built by the team behind Marketlube.",
    "Every system we build runs on Xale, the CRM platform by Xale Private Limited. See the platform.",
    "Every system we build runs on Xale, the CRM platform our team built (reported by our team).",
    "We do this search work for Xale too: pages for the exact searches study abroad teams type.",
  ])
    assert.deepEqual(failed(POST, line), [], line);
});

test("said of Xale: the close forms are caught, and the lines that only look alike are left", () => {
  for (const line of [
    "Xale holds 5 lakh leads.",
    "Five lakh+ leads run through Xale.",
    "Xale: 5,00,000+ leads.",
    "Xale has 500,000 leads on it.",
    "Xale, the 5 lakh+ lead CRM.",
    "Xale's 5-lakh-lead backend.",
    "Xale's 5 lakh+ student leads.",
    "Xale has 5 lakh plus leads.",
    "Xale has 1,000 users.",
    "1000+ users work in Xale.",
    "Xale's 1,000+ active users.",
    "1,000-plus users trust Xale.",
    "Over a thousand users work in Xale.",
    "Xale has 1k+ users.",
    "Xale, the platform that our team made.",
    "Xale is a platform made by our team.",
    "Xale, the CRM platform our own team has made.",
    "Xale, a house of Marketlube product.",
    "Xale is a house-of-Marketlube product.",
    "Xale is where we practice our SEO.",
    "Xale is where our team is practising the AI-search work.",
    "On Xale we practised SEO before we sold it.",
  ])
    assert.equal(xfailed(POST, line).length, 1, line);
  // a per-user price is not a user count, so the usage-figure line leaves it alone; since 13 Oct 2026 the price rules
  // fail it instead (the per-user price is withdrawn), and the gate as a whole reports it once
  for (const line of ["A CRM on Xale, from ₹1,000 a user a month.", "On Xale as SaaS: INR 1,000 per user.", "On Xale it is 1,000 rupees a user a month."]) {
    assert.deepEqual(xfailed(POST, line), [], line);
    assert.deepEqual(failed(POST, line), ["₹1,000 a user a month"], line);
  }
  for (const line of [
    // a build's price is not a lead count
    "A CRM on Xale from ₹5 lakh; leads land in one pipeline.",
    "A CRM on Xale costs INR 5 lakh. Leads land in one pipeline.",
    "On Xale, a budget of ₹5 lakh leads to a CRM with a WhatsApp inbox.",
    "On Xale, INR 5 lakh leads to the same build.",
    // other figures: not the retired pair
    "Xale's ERP holds 5,408 leads.",
    "Xale: 2.5 lakh leads in a year.",
    "Xale: 21,000+ users.",
    "Xale: 150+ user seats in its largest single workspace.",
    // our team made other things for Xale, and built the platform
    "The product tour our team made for Xale plays in full.",
    "Ten videos we made for Xale CRM.",
    "Xale is the CRM platform our team built.",
    // practice, as a noun
    "Xale's blog follows best practice for SEO.",
    "A dental practice, the SEO it needs, and Xale.",
    // the house, of something else
    "Xale is in the house of a thousand CRMs.",
  ])
    assert.deepEqual(xfailed(POST, line), [], line);
});

test("said of Xale means near it: within 120 characters, in the same sentence, or in the same table", () => {
  const house = "From the house of Marketlube.";
  // with no Xale in the file, the same words are nobody's business
  for (const line of ["ReelsBuddy is from the house of Marketlube.", "Another product has 1,000+ users and 5 lakh+ leads.", "The platform our team made.", "Where we practise the SEO we sell."])
    assert.deepEqual(failed(POST, line), [], line);
  // 120 characters before the words is near; 121 is not (and a full stop has ended Xale's sentence)
  assert.deepEqual(xhits(POST, `Xale${filler(120)}${house}`).map((h) => h.near), ["Xale 120 characters before"]);
  assert.deepEqual(xhits(POST, `Xale${filler(121)}${house}`), []);
  // and the same on the other side
  assert.deepEqual(xhits(POST, `${house}${filler(119).slice(1)} Xale.`).map((h) => h.near), ["Xale 120 characters after"]);
  assert.deepEqual(xhits(POST, `${house}${filler(120).slice(1)} Xale.`), []);
  // the nearest Xale is the one that counts
  assert.equal(xhits(POST, `Xale${filler(200)}Xale is ${house}`)[0].near, "Xale 4 characters before");
  // the name however it is written: Xale's, xale.in, a link to the case study
  for (const name of ["Xale's", "xale.in", "[our CRM](/case-studies/xale)", "https://www.xale.in/platform", "XALE"]) assert.deepEqual(xfailed(POST, `${name}: 1,000+ users.`), ["1,000+ users"], name);
  for (const name of ["Xalen", "exhale", "xaleapp"]) assert.deepEqual(xfailed(POST, `${name}: 1,000+ users.`), [], name);
  // one long sentence: Xale is its subject, however far the figure sits
  const long = `Xale is the CRM that ${"a study abroad consultancy, an academy and a college ".repeat(3)}all work their enquiries in, with 1,000+ users.`;
  assert.ok(long.indexOf("1,000+") - 4 > 120);
  assert.deepEqual(xhits(POST, long).map((h) => h.near), ["Xale in the same sentence"]);
  // the same words in the next sentence, or in the next paragraph, are no longer said of Xale
  const far = "A study abroad consultancy, an academy and a college all work their enquiries in it, stage by stage and branch by branch, every day.";
  assert.ok(far.length > 120);
  assert.deepEqual(xhits(POST, `Xale is a CRM. ${far} Another product has 1,000+ users.`), []);
  assert.deepEqual(xhits(POST, `Xale is a CRM.\n\n${far}\n\nReelsBuddy is from the house of Marketlube.\n`), []);
  // a markdown table: its header names Xale, so a row's figure is Xale's even with no Xale in the row
  const table = ["| | Xale CRM | ReelsBuddy ERP |", "|---|---|---|", `| Built for | ${far} | Our video brand |`, "| Scale | 1,000+ users and 5 lakh+ leads | 3,000+ videos so far |"].join("\n");
  assert.deepEqual(xhits(POST, `Intro.\n\n${table}\n\nAfter.`).map((h) => [h.line, h.phrase, h.near]), [
    [6, "5 lakh+ leads", "Xale in the same table"],
    [6, "1,000+ users", "Xale in the same table"],
  ]);
  // a table that never names Xale answers for nothing, even in a post that names Xale far above it
  assert.deepEqual(xhits(POST, `Xale is a CRM.\n\n${far}\n\n${table.replace("Xale CRM", "Another CRM")}\n`), []);
});

test("said of Xale, in code: only copy names Xale, and each string is read where it stands", () => {
  const F = "src/content/case-studies.ts";
  // Xale's own tagline: the strings beside it name Xale
  const tagline = ['const xale = {', '  slug: "xale",', '  name: "Xale CRM",', '  kind: "Product",', '  tagline: "Study abroad and academy CRM software, from the house of Marketlube",', "};"].join("\n");
  assert.deepEqual(xhits(F, tagline).map((h) => [h.line, h.phrase]), [[5, "from the house of Marketlube"]]);
  assert.match(xhits(F, tagline)[0].excerpt, /Xale CRM \| Product \| Study abroad and academy CRM software, from the house of Marketlube/);
  // ReelsBuddy's eyebrow: the same words, and no Xale beside them
  const eyebrow = [
    "const reelsbuddy = {",
    '  slug: "reelsbuddy",',
    "  chapters: [",
    "    {",
    '      eyebrow: "From the house of Marketlube",',
    '      title: "Our own brand, and it says so.",',
    '      body: "ReelsBuddy is a Marketlube company. Every page of reelsbuddy.co.in ends with a link back to us, and it shares our building and our habit of measuring everything.",',
    "    },",
    "  ],",
    "};",
  ].join("\n");
  assert.deepEqual(xhits(F, eyebrow), []);
  // both in one file: the tagline is still the only hit, on its own line
  assert.deepEqual(xhits(F, `${tagline}\n\n${eyebrow}\n`).map((h) => h.line), [5]);
  // a label chosen in code: the comment beside it names Xale, and a comment is not copy
  const label = ['// Xale: "Built by the team behind Marketlube"; ReelsBuddy: "From the house of Marketlube"', "const ORIGIN = {", '  xale: "Built by the team behind Marketlube",', "};", 'export const label = (slug) => ORIGIN[slug] ?? "From the house of Marketlube";'].join("\n");
  assert.deepEqual(xhits("src/components/case-studies/kind-label.ts", label), []);
  // nor is a comment a hit, beside a string that names Xale
  assert.deepEqual(xhits(F, '// was: "Xale, the platform our team made", and "1,000+ users and 5 lakh+ leads"\nexport const name = "Xale CRM";\n'), []);
  // a caption and a FAQ answer
  assert.deepEqual(xfailed("src/components/home/ServiceVisual.tsx", 'export const tile = { alt: "The Xale CRM dashboard on demo data", caption: "Xale CRM, built on the platform our team made" };'), ["the platform our team made"]);
  assert.deepEqual(xfailed("src/content/services.ts", 'export const faq = { answer: "No. We build on Xale, the platform our team made (reported by our team), and when Odoo fits your team better, we\'ll say so." };'), ["the platform our team made"]);
  // a line break written as \n inside a quoted string reads as a gap, and the hit reports the string's own line
  assert.deepEqual(xhits(F, 'const a = 1;\nexport const b = "Xale.\\n\\nIt is the platform\\nour team made.";').map((h) => [h.line, h.phrase]), [[2, "the platform our team made"]]);
  // no line is read across a ${...}, and what a ${...} holds is code, not copy
  assert.deepEqual(xhits(F, "export const a = `Xale, the platform our ${own} team made`;"), []);
  assert.deepEqual(xhits(F, "export const a = `${xale.name} has 1,000+ users`;"), []);
  assert.deepEqual(xfailed(F, "export const a = `${name} is Xale. It has 1,000+ users`;"), ["1,000+ users"]);
  // an import's path is not copy
  assert.deepEqual(xhits(F, 'import { x } from "@/content/xale";\nexport const a = "From the house of Marketlube";\n'), []);
});

test("said of Xale, in JSX: the home heading is \"Built by our team.\", the old one beside Xale does not pass, nor the old footer credit or an old lead", () => {
  const HOME = "src/components/home/ProofStory.tsx";
  // the home section as it stood until 12 Oct 2026, with what may follow the lead
  const section = (title, lead, after = "") =>
    [
      "export function ProofStory() {",
      "  return (",
      '    <section aria-labelledby="proof-story-title">',
      "      {/* Xale, ReelsBuddy, Clarix: from the house of Marketlube */}",
      '      <h2 id="proof-story-title" className="max-w-[12ch] text-balance">',
      `        ${title}`,
      "      </h2>",
      `      <p>${lead}</p>`,
      ...(after ? [`      ${after}`] : []),
      "    </section>",
      "  );",
      "}",
    ].join("\n");
  const OLD = ["From the house of Marketlube.", "Our team builds and grows products of its own, then does the same for clients."];
  const NEW = ["Built by our team.", "Our team builds and grows products, then does the same for clients."];
  // the gate's rule, unchanged: a comment is not copy, so the old heading with Xale named only in a comment is no hit
  assert.deepEqual(xhits(HOME, section(...OLD)), []);
  // which is why the heading had to go by hand: its first card is Xale CRM. With that card's name in the copy
  // beside it, the old heading fails; the new heading and lead pass there
  const card = "<h3>Xale CRM</h3>";
  assert.deepEqual(xhits(HOME, section(...OLD, card)).map((h) => [h.line, h.phrase]), [[6, "from the house of Marketlube"]]);
  assert.deepEqual(xhits(HOME, section(...NEW, card)), []);
  assert.deepEqual(hits(HOME, section(...NEW, card)), []);
  // the real section: the new heading and lead, word for word, and the old heading nowhere in the file's copy
  const home = src(HOME);
  const jsx = (from, to) => home.slice(home.indexOf(">", home.indexOf(from)) + 1, home.indexOf(to, home.indexOf(from))).replace(/\s+/g, " ").trim();
  assert.equal(jsx('id="proof-story-title"', "</h2>"), NEW[0]);
  const leadAt = home.indexOf("<p", home.indexOf('id="proof-story-title"'));
  assert.equal(
    home.slice(home.indexOf(">", leadAt) + 1, home.indexOf("</p>", leadAt)).replace(/\s+/g, " ").trim(),
    `${NEW[1]} The proof is right here: real screens, and searches you can check.`,
  );
  assert.doesNotMatch(XL.copyMap(HOME, home), /house\s+of\s+Marketlube|products\s+of\s+its\s+own/i);
  assert.deepEqual(hits(HOME, home).filter((h) => !h.allowed), []);
  // the footer credit: "Xale" is a link's text, the words after it a text of their own
  const credit = (words) =>
    [
      "export function Credit() {",
      "  return (",
      '    <p data-xale-credit="">',
      '      Every system we build runs on{" "}',
      '      <a href={XALE_HOME} target="_blank" rel={XALE_REL} className={CREDIT_LINK}>',
      "        Xale",
      "      </a>",
      `      ${words}{" "}`,
      "      <a href={XALE_PLATFORM}>See the platform.</a>",
      "    </p>",
      "  );",
      "}",
    ].join("\n");
  const FOOT = "src/components/layout/Footer.tsx";
  assert.deepEqual(xhits(FOOT, credit(", the platform our team made.")).map((h) => [h.line, h.phrase]), [[8, "the platform our team made"]]);
  assert.match(xhits(FOOT, credit(", the platform our team made."))[0].excerpt, /Xale \| , the platform our team made\./);
  assert.deepEqual(xhits(FOOT, credit(", the CRM platform by Xale Private Limited.")), []);
  // a lead that wraps: the figures sit on the line after the one that names Xale, with an entity in between
  const lead = [
    "export function Lead() {",
    "  return (",
    '    <p className="max-w-[56ch] text-pretty text-lead text-fg-2">',
    "      Ten we made for Xale CRM, the AI-powered CRM for study abroad teams built by the team behind",
    "      Marketlube: 1,000+ users and 5 lakh+ leads (Xale&apos;s own figures, October 2026). Tap any video to",
    "      watch it in full, with sound.",
    "    </p>",
    "  );",
    "}",
  ].join("\n");
  assert.deepEqual(xhits("src/components/showcase/SaasVideoShowcase.tsx", lead).map((h) => [h.line, h.phrase]), [
    [5, "5 lakh+ leads"],
    [5, "1,000+ users"],
  ]);
  // an attribute that is read out or shown is copy; with Xale beside it, it fails
  assert.deepEqual(xfailed("src/app/case-studies/page.tsx", 'export default function P() {\n  return <CaseList label="From the house of Marketlube" title="Xale CRM and ReelsBuddy" />;\n}\n'), ["from the house of Marketlube"]);
  assert.deepEqual(xfailed("src/app/case-studies/page.tsx", 'export default function P() {\n  return <CaseList label="From the house of Marketlube" title="Products our team built, then grew." />;\n}\n'), []);
});

test("copyMap: a file's copy at the file's own offsets, each piece closed on both sides", () => {
  const code = '// Xale\nexport const a = "one"; /* two */\nexport const b = `three ${four} five`;\n';
  const map = XL.copyMap("src/content/x.ts", code);
  assert.equal(map.length, code.length);
  assert.deepEqual(map.split(/[\s\u0001]+/).filter(Boolean), ["one", "three", "five"]);
  assert.equal(map.indexOf("one"), code.indexOf("one"));
  assert.equal(map.indexOf("five"), code.indexOf("five"));
  for (const word of ["one", "three ", " five"]) assert.equal(map[map.indexOf(word) - 1] + map[map.indexOf(word) + word.length], "\u0001\u0001", word);
  const jsx = "export default function P() {\n  return (\n    <p>\n      One&nbsp;two <b>three</b>\n    </p>\n  );\n}\n";
  const jmap = XL.copyMap("src/app/x/page.tsx", jsx);
  assert.equal(jmap.length, jsx.length);
  assert.deepEqual(jmap.split(/[\s\u0001]+/).filter(Boolean), ["One", "two", "three"]);
  assert.equal(jmap.indexOf("three"), jsx.indexOf("three"));
  // markdown: a line a piece, comments blanked where they stand
  const md = '---\ntitle: "A post" # Xale\n---\n\nOne. <!-- Xale -->\nTwo.\n';
  const mmap = XL.copyMap(POST, md);
  assert.equal(mmap.length, md.length);
  assert.doesNotMatch(mmap, /Xale/);
  assert.equal(mmap.indexOf("Two."), md.indexOf("Two."));
  assert.equal(mmap.split("\u0001").length, md.split("\n").length);
});

test("said of Xale: a named allowance covers one line of one file, and the gate reports all of it", () => {
  const allow = [{ name: "a test line", file: POST, phrase: "from the house of Marketlube", near: "ReelsBuddy, from the house of Marketlube", why: "said of ReelsBuddy, in a sentence that also names Xale" }];
  const line = "Xale is made by Xale Private Limited; ReelsBuddy, from the house of Marketlube, is ours.";
  assert.deepEqual(xhits(POST, line, { allow }).map((h) => h.allowed), ["a test line"]);
  // the same words on another line of the file, and the same line in another file, still fail
  assert.deepEqual(xfailed(POST, `${line}\n\nXale is from the house of Marketlube.`, { allow }), ["from the house of Marketlube"]);
  assert.deepEqual(xfailed("src/content/blog/another-post.md", line, { allow }), ["from the house of Marketlube"]);
  // without the allowance the line fails: the real list names no such line
  assert.deepEqual(xfailed(POST, line), ["from the house of Marketlube"]);
  // phraseHits gives the always-retired lines first, then the lines said of Xale; phraseGate sorts them into fails and allowed
  const both = "We build your CRM from scratch.\n\nXale has 1,000+ users.\n";
  assert.deepEqual(hits(POST, both).map((h) => [h.line, h.phrase, h.near]), [
    [1, "from scratch", undefined],
    [3, "1,000+ users", "Xale 5 characters before"],
  ]);
  const gate = XL.phraseGate(
    [
      { file: POST, text: `${line}\n\nXale has 1,000+ users.\n` },
      { file: "src/components/layout/Footer.tsx", text: 'export const credit = "Everything we build runs on Xale, the platform our team made.";' },
      { file: "src/components/home/ProofStory.tsx", text: 'export const title = "From the house of Marketlube.";' },
    ],
    { allow },
  );
  assert.deepEqual(gate.fails.map((h) => [h.file, h.line, h.phrase]), [
    [POST, 3, "1,000+ users"],
    ["src/components/layout/Footer.tsx", 1, "the platform our team made"],
  ]);
  assert.deepEqual(gate.allowed.map((h) => h.allowed), ["a test line"]);
  assert.deepEqual(gate.stale, []);
  // an allowance whose line has gone is reported, as for any other
  assert.deepEqual(XL.phraseGate([{ file: POST, text: "Xale is a CRM." }], { allow }).stale, ["a test line"]);
});

/* ———————————————— Xale's entity in JSON-LD: we point at xale.in's nodes, and never describe them ———————————————— */

/** The lint's own rule (scripts/seo-lint.mjs, json-ld): a node whose only key is @id is a reference, any other node with an @id declares it */
function ldIds(...trees) {
  const declared = new Set();
  const refs = [];
  const visit = (node) => {
    if (Array.isArray(node)) return node.forEach(visit);
    if (!node || typeof node !== "object") return;
    const keys = Object.keys(node).filter((k) => k !== "@context");
    if (typeof node["@id"] === "string") (keys.length === 1 ? refs.push(node["@id"]) : declared.add(node["@id"]));
    for (const k of keys) if (k !== "@id") visit(node[k]);
  };
  trees.forEach(visit);
  return { declared, refs };
}
/** Every node in a tree that carries a xale.in @id */
function xaleNodes(tree, out = []) {
  if (Array.isArray(tree)) tree.forEach((n) => xaleNodes(n, out));
  else if (tree && typeof tree === "object") {
    if (H.isXaleHref(tree["@id"])) out.push(tree);
    for (const v of Object.values(tree)) xaleNodes(v, out);
  }
  return out;
}

test("the reference to Xale's software: the four fields xale.in's own node gives, and its publisher by @id only", () => {
  assert.equal(H.XALE_SOFTWARE_ID, "https://www.xale.in/#software");
  assert.equal(H.XALE_ORG_ID, "https://www.xale.in/#organization");
  assert.deepEqual(H.XALE_SOFTWARE_NODE, { "@type": "SoftwareApplication", "@id": "https://www.xale.in/#software", name: "Xale CRM", url: "https://www.xale.in" });
  assert.deepEqual(H.XALE_SOFTWARE_REF, {
    "@type": "SoftwareApplication",
    "@id": "https://www.xale.in/#software",
    name: "Xale CRM",
    url: "https://www.xale.in",
    publisher: { "@id": "https://www.xale.in/#organization" },
  });
  // nothing of ours under Xale's @id: no description, image, category, offers or ratings
  assert.deepEqual(Object.keys(H.XALE_SOFTWARE_NODE), ["@type", "@id", "name", "url"]);
  assert.deepEqual(Object.keys(H.XALE_SOFTWARE_REF), ["@type", "@id", "name", "url", "publisher"]);
});

test("the Xale case study: its Article is about xale.in's node, by reference, and the page emits no SoftwareApplication of its own", async () => {
  const S = await load("lib/seo.ts");
  const { caseStudies, getCaseStudy } = await load("content/case-studies.ts");
  const xale = getCaseStudy("xale");
  assert.ok(H.isXaleHref(xale.url) && xale.software, "the Xale study is a product whose home is xale.in");
  const image = `${S.SITE_URL}${xale.hero.src}`;
  const product = S.caseStudySoftwareLd({ software: xale.software, url: xale.url, description: xale.oneLiner, image });
  // exactly the reference: no node of ours, and none of the fields the page used to state under Xale's @id
  assert.deepEqual(product, { about: H.XALE_SOFTWARE_REF });
  assert.equal("node" in product, false);
  for (const ours of ["description", "image", "applicationCategory", "operatingSystem", "offers", "aggregateRating", "review"]) assert.equal(ours in product.about, false, ours);
  assert.doesNotMatch(JSON.stringify(product), /Marketlube|study abroad|\.webp/i);
  // the Article, as the page builds it: `about` is the reference, in place of a bare Organization name
  const article = S.articleJsonLd({ headline: `${xale.name}: ${xale.tagline}`, description: xale.seo.description, path: "/case-studies/xale", datePublished: xale.published, dateModified: xale.modified, aboutName: xale.org, about: product.about });
  assert.equal(article["@type"], "Article");
  assert.deepEqual(article.about, {
    "@type": "SoftwareApplication",
    "@id": "https://www.xale.in/#software",
    name: "Xale CRM",
    url: "https://www.xale.in",
    publisher: { "@id": "https://www.xale.in/#organization" },
  });
  // every node on the page that carries a xale.in @id is that reference or the pointer to its publisher
  const pageLd = [article];
  assert.deepEqual(xaleNodes(pageLd), [article.about, article.about.publisher]);
  assert.equal(pageLd.filter((n) => n["@type"] === "SoftwareApplication").length, 0);
  // the publisher is a pure @id reference, and the lint wants each one declared on the page: the layout's site
  // graph declares Xale Private Limited (a co-founder's worksFor) on every page, so it resolves
  const { declared, refs } = ldIds(S.siteGraph(), pageLd);
  assert.ok(refs.includes(H.XALE_ORG_ID));
  assert.deepEqual(refs.filter((r) => !declared.has(r)), []);
  // any address on xale.in is Xale's; a study with no `software` has nothing to say
  assert.deepEqual(S.caseStudySoftwareLd({ software: xale.software, url: "https://xale.in/platform", description: "d" }), { about: H.XALE_SOFTWARE_REF });
  assert.deepEqual(S.caseStudySoftwareLd({ url: "https://www.xale.in", description: "d", image }), {});
  // a product with another home keeps the full node, field for field as before, and gives the Article no `about`
  const other = { name: "ReelsBuddy ERP", category: "BusinessApplication", os: "Web", publisher: "ReelsBuddy" };
  assert.deepEqual(S.caseStudySoftwareLd({ software: other, url: "https://reelsbuddy.co.in", description: "The ERP a video team runs on.", image: "https://marketlube.in/x.webp" }), {
    node: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "ReelsBuddy ERP",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: "https://reelsbuddy.co.in",
      description: "The ERP a video team runs on.",
      publisher: { "@type": "Organization", name: "ReelsBuddy" },
      image: "https://marketlube.in/x.webp",
    },
  });
  assert.equal("image" in S.caseStudySoftwareLd({ software: other, url: "https://reelsbuddy.co.in", description: "d" }).node, false);
  // the page takes both from the helper and builds no SoftwareApplication by hand
  const casePage = src("src/app/case-studies/[slug]/page.tsx");
  assert.ok(casePage.includes("const product = caseStudySoftwareLd({ software: cs.software, url: cs.url, description: cs.oneLiner, image });"));
  assert.ok(casePage.includes("about: product.about ?? clientNode(cs, path),"));
  assert.ok(casePage.includes("if (product.node) jsonLd.push(product.node);"));
  assert.doesNotMatch(casePage, /"@type":\s*"SoftwareApplication"|XALE_SOFTWARE_ID/);
  // Xale is the one study with `software` today; no study with a client node of its own is a xale.in product
  assert.deepEqual(caseStudies.filter((c) => c.software).map((c) => c.slug), ["xale"]);
  for (const c of caseStudies) if (c.software && H.isXaleHref(c.url)) assert.equal(c.entity, undefined, `${c.slug}: the reference is its Article's about, so it has no client node`);
});

/** A post's title and tags from its front matter, and its body, the way the article page receives them */
function readPost(slug) {
  const md = src(`src/content/blog/${slug}.md`);
  const [, front = "", content = ""] = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(md) ?? [];
  const value = (key) => new RegExp(`^${key}:\\s*(.+)$`, "m").exec(front)?.[1].trim();
  return { slug, title: JSON.parse(value("title")), tags: JSON.parse(value("tags") ?? "[]"), content };
}

test("a post's BlogPosting: about Xale only when its title names Xale; tagged or linking xale.in, it mentions Xale", async () => {
  const S = await load("lib/seo.ts");
  const NODE = [H.XALE_SOFTWARE_NODE];
  const post = (title, { tags = [], content = "Body." } = {}) => ({ title, tags, content });
  const linked = "Its automation layer is on [Xale's platform page](https://www.xale.in/platform).";
  // the title names Xale: about, and never mentions beside it
  assert.deepEqual(H.xaleEntityOf(post("Scalable CRM: Lessons From Building Xale", { tags: ["crm", "xale"], content: linked })), { about: NODE });
  assert.deepEqual(H.xaleEntityOf(post("What Xale's Automations Do on a Bad Day")), { about: NODE });
  // tagged "xale" with a subject of its own (`about` until 12 Oct 2026): mentions
  assert.deepEqual(H.xaleEntityOf(post("AI in CRM: Use Cases That Pay Off for Sales Teams", { tags: ["ai", "crm", "xale"] })), { mentions: NODE });
  assert.deepEqual(H.xaleEntityOf(post("CRM Implementation: Steps, Timeline and Cost", { tags: ["crm", "xale"], content: linked })), { mentions: NODE });
  // not tagged, but it links xale.in: mentions
  assert.deepEqual(H.xaleEntityOf(post("WhatsApp CRM Guide", { tags: ["whatsapp"], content: linked })), { mentions: NODE });
  // neither: a post that only names xale.in in words, or links another site
  assert.deepEqual(H.xaleEntityOf(post("Meta Ads Updates", { tags: ["meta-ads"], content: "Plans are on xale.in. See [Zoho](https://www.zoho.com/crm/) and [a look-alike](https://xale.info/)." })), {});
  assert.deepEqual(H.xaleEntityOf(post("Meta Ads Updates", { tags: null, content: "" })), {});
  // the title test is a word, written as the name is
  for (const yes of ["Xale", "Lessons From Building Xale", "Xale's AI, in Malayalam", "10 We Made for Xale", "(Xale) CRM"]) assert.equal(H.titleNamesXale(yes), true, yes);
  for (const no of ["Plans on xale.in", "XALE in capitals", "Xalen CRM", "Exhale: a Rest Day Guide", "Scalable CRM", "", undefined, null]) assert.equal(H.titleNamesXale(no), false, String(no));
  // a tag has to be "xale" itself, and a link an address on xale.in
  assert.deepEqual(H.xaleEntityOf(post("CRM Implementation", { tags: ["xale-platform", "Xale"] })), {});
  for (const yes of ["[x](https://www.xale.in/)", "[x](https://xale.in/pricing)", "[x](<https://www.xale.in/ai-crm#voice>)", "[x]( https://www.xale.in)"]) assert.equal(H.linksXale(yes), true, yes);
  for (const no of ["https://www.xale.in/platform in plain text", "[x](https://xale.info/)", "[x](https://example.com/?u=https://www.xale.in)", "[x](/case-studies/xale)", "", undefined]) assert.equal(H.linksXale(no), false, String(no));
  // the BlogPosting carries the one it is given, and only that one
  const posting = (p) =>
    S.blogPostingJsonLd({ headline: p.title, description: "d", path: "/blog/a-post", datePublished: "2026-10-12", dateModified: "2026-10-12", author: { id: S.ORG_ID, name: "Marketlube", url: "/", jobTitle: "" }, ...H.xaleEntityOf(p) });
  const about = posting(post("Scalable CRM: Lessons From Building Xale", { tags: ["xale"], content: linked }));
  assert.deepEqual([about.about, "mentions" in about], [NODE, false]);
  const mentions = posting(post("AI in CRM: Use Cases That Pay Off for Sales Teams", { tags: ["xale"], content: linked }));
  assert.deepEqual(["about" in mentions, mentions.mentions], [false, NODE]);
  const none = posting(post("Meta Ads Updates"));
  assert.deepEqual(["about" in none, "mentions" in none], [false, false]);
  // the article page takes both from the helper, and reads no tag or link itself
  const view = src("src/app/blog/_components/ArticleView.tsx");
  assert.ok(view.includes("const xale = xaleEntityOf(post);"));
  assert.ok(view.includes("about: xale.about,") && view.includes("mentions: xale.mentions,"));
  assert.doesNotMatch(view, /includes\("xale"\)|xale\\\.in/);
});

test("the real posts: the one whose subject is Xale is about it, and the other posts tagged \"xale\" mention it", () => {
  const NODE = [H.XALE_SOFTWARE_NODE];
  assert.deepEqual(H.xaleEntityOf(readPost("scalable-crm-lessons-xale")), { about: NODE });
  // tagged "xale", each with a subject of its own: `about` before, `mentions` now
  for (const slug of ["ai-automation-cost-india", "ai-in-crm", "crm-implementation", "how-to-use-ai-in-business-operations"]) {
    const p = readPost(slug);
    assert.ok(p.tags.includes("xale") && !H.titleNamesXale(p.title), `${slug}: tagged "xale", and its title names another subject ("${p.title}")`);
    assert.deepEqual(H.xaleEntityOf(p), { mentions: NODE }, slug);
  }
  // every post: about exactly when its title names Xale, mentions exactly when it does not and is tagged or links xale.in
  const slugs = XL.readSource(ROOT, ["src/content/blog"], /\.md$/).map((f) => path.basename(f.file, ".md"));
  assert.ok(slugs.length > 50);
  let counted = 0;
  for (const slug of slugs) {
    const p = readPost(slug);
    const got = H.xaleEntityOf(p);
    assert.equal("about" in got, H.titleNamesXale(p.title), `${slug}: about`);
    assert.equal("mentions" in got, !H.titleNamesXale(p.title) && (p.tags.includes("xale") || H.linksXale(p.content)), `${slug}: mentions`);
    assert.ok(!("about" in got && "mentions" in got), slug);
    if (p.tags.includes("xale") || H.linksXale(p.content)) counted += Object.keys(got).length;
    else assert.deepEqual(Object.keys(got).filter((k) => k !== "about"), [], slug);
  }
  assert.ok(counted >= 6, "the posts that are tagged or link xale.in each point at Xale's node once");
});

/* ———————————————— our prices beside Xale's name (src/content/prices.ts, src/lib/offers.ts, /pricing) ———————————————— */

test("the subscription: one of Xale's own plans, in xale.in's words, with no figure, no row and no Offer", async () => {
  const P = await load("content/prices.ts");
  const F = await load("lib/price.ts");
  const O = await load("lib/offers.ts");
  // the row of 12 Oct 2026 is withdrawn (the founder, 13 Oct 2026), with the line that said whose price it was
  assert.ok(!P.PRICE_IDS.includes("xale-saas"));
  assert.throws(() => P.getPrice("xale-saas"), /has no price "xale-saas"/);
  assert.equal(P.SAAS_PRICE_ID, undefined);
  assert.equal(P.SAAS_OURS_LINE, undefined);
  assert.equal(F.saasLine, undefined);
  assert.deepEqual(P.prices.filter((p) => "per" in p), []);
  assert.throws(() => O.priceOffer("xale-saas", "INR", "https://marketlube.in/pricing"), /has no price "xale-saas"/);
  // no Offer under any name carries a per-user unit, or Xale's name beside a price
  const ld = O.pricingJsonLd({ name: "n", description: "d", listed: (slug) => ({ name: `Name of ${slug}` }) });
  for (const o of ld.mainEntity.itemListElement) {
    assert.equal(o.priceSpecification.referenceQuantity, undefined, o["@id"]);
    assert.notEqual(o.priceSpecification.unitText, "user", o["@id"]);
    assert.doesNotMatch(o.name, /xale|subscription|saas/i, o["@id"]);
  }
  // the two approved sentences, word for word, from prices.ts
  const SUB = "As a subscription, it runs on one of Xale's own plans: priced per workspace, with every feature included and no per-user licence, as Xale's pricing page lists them.";
  const ENT = "Enterprise custom deployment and enterprise pricing are available on request.";
  assert.equal(P.SUBSCRIPTION_LINE, SUB);
  assert.equal(P.ENTERPRISE_LINE, ENT);
  // the service pages print them through one constant, and never type the retired line or a per-user price of ours
  const services = src("src/content/services.ts");
  assert.ok(services.includes("const SUBSCRIPTION_WAY = `${SUBSCRIPTION_LINE} ${ENTERPRISE_LINE}`;"));
  assert.equal(services.split("${SUBSCRIPTION_WAY}").length - 1, 3, "the CRM, ERP and AI cost answers");
  assert.doesNotMatch(services, /SAAS_WAY|SAAS_OURS|SAAS_INR|saasLine|xale-saas/);
  assert.deepEqual(failed("src/content/services.ts", services), []);
  const { services: built } = await load("content/services.ts");
  for (const s of built) {
    const copy = [s.summary, s.intro, s.metaDescription, ...s.deliverables.map((d) => d.body), ...s.faqs.map((f) => f.answer)].join("\n\n");
    // the copy as the page prints it (the constants filled in) passes the rules of 13 Oct 2026, and names no withdrawn figure
    assert.deepEqual(XL.priceHits("src/content/blog/as-printed.md", copy).map((h) => h.phrase), [], s.slug);
    assert.deepEqual(XL.xaleHits("src/content/blog/as-printed.md", copy).map((h) => h.phrase), [], s.slug);
    assert.doesNotMatch(copy, /became (?:the )?Xale|our price for a system we set up on Xale/i, s.slug);
    assert.doesNotMatch(copy, /1,000 a user|AED 50 a user|It is our price for a system|An enterprise custom setup is quoted/, s.slug);
    // at most one link to xale.in/pricing on a page, on the sentence's own words
    const pricing = s.faqs.flatMap((f) => [f.link, ...(f.links ?? [])]).filter((l) => l?.href === "https://www.xale.in/pricing");
    assert.ok(pricing.length <= 1, `${s.slug}: ${pricing.length} links to xale.in/pricing`);
    for (const l of pricing) assert.equal(l.text, "Xale's pricing page", s.slug);
    for (const f of s.faqs.filter((x) => x.answer.includes(SUB))) {
      assert.ok(f.answer.includes(`${SUB} ${ENT}`), `${s.slug}: the enterprise line follows the subscription line`);
      assert.equal(pricing.length, 1, `${s.slug}: the sentence carries the page's link to Xale's pricing page`);
      assert.ok((f.links ?? []).some((l) => l.href === "https://www.xale.in/pricing"), `${s.slug}: on the answer that prints it`);
      assert.equal(f.answer.split("Xale's pricing page").length - 1, 1, `${s.slug}: the link's words once in the answer`);
    }
  }
  assert.deepEqual(built.filter((s) => s.faqs.some((f) => f.answer.includes(SUB))).map((s) => s.slug), ["crm-development", "erp-development", "ai-automation"]);
  const page = src("src/app/pricing/page.tsx");
  // /pricing: the block is the two sentences from prices.ts, between the one fee and the ownership line, typed nowhere
  assert.ok(page.includes("text: `One fee for the build: the prices in the table below. ${SUBSCRIPTION_LINE} ${ENTERPRISE_LINE} Either way, everything is customisable and your data exports any time.`,"));
  assert.equal(page.split("${SUBSCRIPTION_LINE}").length - 1, 1);
  assert.equal(page.split("${ENTERPRISE_LINE}").length - 1, 1);
  assert.doesNotMatch(page, /SAAS_OURS_LINE|saasLine|It is our price for a system|As a subscription, it runs/, "from prices.ts, never typed again");
  const twoWays = `One fee for the build: the prices in the table below. ${P.SUBSCRIPTION_LINE} ${P.ENTERPRISE_LINE} Either way, everything is customisable and your data exports any time.`;
  assert.equal(
    twoWays,
    "One fee for the build: the prices in the table below. As a subscription, it runs on one of Xale's own plans: priced per workspace, with every feature included and no per-user licence, as Xale's pricing page lists them. Enterprise custom deployment and enterprise pricing are available on request. Either way, everything is customisable and your data exports any time.",
  );
  // no figure for the subscription, ours or Xale's, and the block is shorter than the one it replaced (367 characters
  // against 501), so the page's height on a phone does not grow
  assert.doesNotMatch(twoWays, /\d|₹|\bAED\b|\bQAR\b|\bSAR\b/);
  assert.equal(twoWays.length, 367);
  assert.ok(twoWays.length < 501, `${twoWays.length} characters`);
  assert.deepEqual(failed("src/content/blog/as-printed.md", twoWays), []);
  // the block keeps its one link to Xale's pricing page, now on the sentence's own words
  assert.ok(page.includes('links: [{ text: "Xale\'s pricing page", href: "https://www.xale.in/pricing" }],'));
  assert.equal(twoWays.split("Xale's pricing page").length - 1, 1);
  // the page's own links to xale.in: the platform page from the lead and the pricing page from the block (the cap is 8)
  assert.deepEqual(XL.sourceXaleUrls(page.replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, "")).map((u) => u.href).sort(), ["https://www.xale.in/platform", "https://www.xale.in/pricing"]);
});

/* ———————————————— the founder's decisions of 13 Oct 2026: the price, the origin line, hosting and the track record ———————————————— */

test("a per-user price said of Xale or of a subscription fails; another seller's per-user price passes", () => {
  // the withdrawn figure, every way the release printed it
  for (const line of [
    "That leaves two ways to pay us: one fee for the build, or as SaaS on a Xale workspace from ₹1,000 a user a month, before GST.",
    "We set a CRM up on Xale for one fee, or from ₹1,000 a user a month as SaaS.",
    "As one fee, ours start from ₹4 lakh for a first module; as SaaS, from ₹1,000 a user a month.",
    "On Xale as SaaS: INR 1,000 per user.",
    "On Xale it is 1,000 rupees a user a month.",
    "A subscription starts at 1,000 a user.",
    "Our Gulf price for a CRM on Xale as SaaS starts from AED 50 a user a month.",
    "The subscription is AED, QAR or SAR 50 a user a month in the Gulf.",
    "On subscription from ₹1,000 a month for each user.",
    "The subscription is priced per user: from ₹1,000 a month.",
    "From ₹1,000/user as a subscription.",
    // Zoho is named after it, but the price is not Zoho's: the sentence goes on to Xale
    "In the Gulf the line moves: from AED 50 a user a month is level with Zoho CRM Standard's AED 51, so at 25 users a CRM on Xale costs AED 45,000.",
    // our column of a comparison table: a cell is a sentence of its own
    "| How you pay | Per user a month: Zoho CRM lists ₹800 to ₹2,600 | One fee for the build (from ₹2 lakh), or from ₹1,000 a user a month as SaaS. |",
  ])
    assert.deepEqual(failed(POST, line), ["₹1,000 a user a month"], line);
  // with no name in its sentence, the figure is ours when Xale or a subscription is within 120 characters, or names its table
  assert.deepEqual(failed(POST, "A CRM on Xale is paid as one fee. Or from ₹1,000 a user a month."), ["₹1,000 a user a month"]);
  assert.deepEqual(failed(POST, ["| | Zoho CRM | A CRM on Xale |", "|---|---|---|", "| Price | ₹1,400 a user a month | ₹1,000 a user a month |"].join("\n")), ["₹1,000 a user a month"]);
  assert.match(hits(POST, "A CRM on Xale is paid as one fee. Or from ₹1,000 a user a month.").at(-1).near, /Xale, a subscription or SaaS \d+ characters before/);
  assert.match(hits(POST, "We set a CRM up on Xale for one fee, or from ₹1,000 a user a month as SaaS.")[0].why, /our per-user price is withdrawn.*no per-user licence.*https:\/\/www\.xale\.in\/pricing/);
  assert.equal(hits(POST, "We set a CRM up on Xale for one fee, or from ₹1,000 a user a month as SaaS.")[0].near, '"Xale" before it in its sentence');
  // "a user a month" with another figure, or none, in a sentence about Xale or a subscription: no per-user price is ours
  for (const line of [
    "An ERP on Xale is paid as one fee for the build, in phases, or per user a month as SaaS.",
    "| A custom ERP with us | Modules on Xale: one fee for the build in phases, then support, or SaaS per user a month | One fee |",
    "As a subscription it costs ₹900 a user a month.",
    "A CRM on Xale costs ₹1,400 a user a month.",
    "Unlike Zoho, a CRM on Xale is charged per user per month.",
    "Unlike Zoho, as a subscription it costs ₹900 a user a month.",
    "Priced a user a month, as a subscription.",
    "Xale's plans cost ₹49/user/month.",
  ])
    assert.deepEqual(failed(POST, line), ["a user a month"], line);
  // another seller's per-user price passes, in the same sentence as Xale too: the nearest name before it owns it,
  // or the seller named right after it
  for (const line of [
    "Zoho CRM Professional lists ₹1,400 a user a month, billed yearly, on Zoho's India price list (read 9 Oct 2026). Xale's own plans are priced per workspace, with no per-user licence, as xale.in puts it.",
    "Odoo charges for each user: on its India price list (read 9 Oct 2026), Standard costs ₹725 a user a month and Custom ₹1,350, billed yearly. With us it is an ERP on Xale.",
    "A CRM on Xale is priced per workspace, against ₹1,400 a user a month, billed yearly, for Zoho CRM Professional.",
    "A CRM on Xale has no per-user licence; ₹725 a user a month on Odoo Standard adds up as you hire.",
    '| Your CRM | Zoho lists "AI agents" from its Standard edition, ₹800 a user a month billed yearly before GST; Xale AI answers, reports and drafts rules as above | In Xale, an admin switches it on |',
    "| Dynamics 365 Business Central | Copilot included | Plans at $80 (Essentials) and $110 (Premium) per user a month, yearly; agents use Copilot Credits, sold separately, and need an Azure subscription | The agent stops |",
    "| How you pay | Per user a month: Zoho CRM lists ₹800 to ₹2,600 | One fee for the build, or a subscription on one of Xale's own plans, priced per workspace |",
    "| Plan, per user a month | 25 users, a year | An ERP on Xale |",
    "Odoo's subscription is ₹725 a user a month.",
    "A Zoho One subscription is priced per user a month.",
    "A packaged subscription such as Zoho CRM costs ₹1,400 a user a month.",
    // a seller at the very figure we withdrew: still the seller's
    "Zoho One costs ₹1,000 a user a month. Xale's plans are per workspace.",
    "| Zoho Bigin | ₹1,000 a user a month | A subscription |",
    "A CRM on Xale sits beside ₹1,000 a user a month for Zoho One.",
    // the price denied, in xale.in's sense
    "Xale's plans are priced per workspace, not per user a month.",
    "A subscription on Xale is never charged a user a month.",
    // IT support's add-on is a price for each extra user of ours, and no subscription to Xale
    "IT support plans start from ₹8,000 a month for up to 10 users, plus ₹600 a user a month.",
    // 1,000 of something else
    "Xale holds 1,000 leads a user can open.",
    "A subscription for 1,000 users is quoted on request.",
  ])
    assert.deepEqual(failed(POST, line), [], line);
  // in code: a string, and a template whose figure comes from a ${...} (the words around it are still read)
  assert.deepEqual(failed("src/content/services.ts", 'export const a = "Or as SaaS on a Xale workspace, from ₹1,000 a user a month (AED 50 a user a month in the UAE).";'), ["₹1,000 a user a month", "₹1,000 a user a month"]);
  assert.deepEqual(failed("src/content/services.ts", "export const a = `As a subscription on Xale it starts from ${x} a user a month.`;"), []);
  assert.deepEqual(failed("src/content/services.ts", "export const a = `With us it is an ERP on Xale, on one fee or as SaaS, priced a user a month from ${x}.`;"), ["a user a month"]);
  assert.deepEqual(failed("src/content/services.ts", 'export const a = "Zoho CRM Professional lists ₹1,400 a user a month, billed yearly. Xale\'s own plans are priced per workspace.";'), []);
  // a comment may name the withdrawn price to forbid it
  assert.deepEqual(hits("src/content/prices.ts", '// the row of 12 Oct 2026 (INR 1,000 a user a month on a Xale workspace) is withdrawn\nexport const a = "One fee.";'), []);
  // the sellers the gate knows are names, capitals and all
  assert.ok(XL.OTHER_SELLERS.includes("Zoho") && XL.OTHER_SELLERS.includes("Odoo") && XL.OTHER_SELLERS.includes("HubSpot"));
  assert.ok(!XL.OTHER_SELLERS.some((n) => /xale|marketlube/i.test(n)));
});

test("Xale's own plan prices are never printed beside its name; the same figure of another seller passes", () => {
  for (const line of ["Xale's plans start at ₹999 a month.", "On Xale, Starter is ₹499 a month.", "₹9,999 a month buys Xale's largest plan.", "Xale Growth costs INR 949.", "Xale's top plan is Rs 9999."])
    assert.deepEqual(failed(POST, line), ["Xale's plan price"], line);
  assert.deepEqual(failed(POST, "On Xale, Starter is ₹499 and Scale ₹9,999."), ["Xale's plan price", "Xale's plan price"]);
  assert.match(hits(POST, "Xale's plans start at ₹999 a month.")[0].why, /never printed.*https:\/\/www\.xale\.in\/pricing/);
  for (const line of [
    // other sellers' prices at the same figures, as three posts print them
    "| | Zoho ERP Standard licences (₹999) | ₹3.60 lakh | An ERP on Xale |",
    "| Zoho ERP | Licences per user and per employee, plus set-up | ₹999 a user a month on Standard (five users at least) or ₹2,499 on Premium, billed yearly |",
    "ReelsBuddy has made 3,000+ videos, sold from a public menu that starts at ₹999. Xale is a separate company.",
    "Zoho's API add-on is ₹999 a month, and Xale's API is part of every plan.",
    // other figures, and a figure that only holds one of them
    "Xale's fact sheet counts 9,999 leads in a month.",
    "A CRM on Xale from ₹2 lakh, or ₹9,99,000 with every module.",
    "A care plan for a system on Xale starts from ₹10,000 a month.",
    "Xale's page reads in 499 words.",
  ])
    assert.deepEqual(failed(POST, line), [], line);
});

test("the platform's hosting and track record: an aim and what is known pass; a guarantee, an absolute or a superlative fails beside Xale or AWS", () => {
  const each = {
    "zero downtime": "Xale is hosted on AWS with zero downtime.",
    "100% uptime": "Xale gives you 100% uptime.",
    "never goes down": "Hosted on AWS, the platform never goes down.",
    "nobody at Xale can": "Nobody at Xale can read your data.",
    "not even Xale's team": "Not even Xale's team can see your leads.",
    "cannot open or decode": "Xale's engineers cannot open or decode your records.",
    "never been attacked": "Xale has never been attacked.",
    "no attacks": "None of Xale's customers have had any trouble: no attacks, ever.",
    unhackable: "Xale is unhackable.",
    "100% secure": "Your data on Xale is 100% secure.",
    "bank-grade": "Xale runs on bank-grade security.",
    "military-grade": "Xale uses military-grade encryption.",
    "loved switching": "Enterprises loved switching to Xale.",
  };
  assert.deepEqual(Object.keys(each), XL.XALE_PHRASES.slice(6).map((p) => p.id), "one line for each rule of 13 Oct 2026");
  for (const [phrase, line] of Object.entries(each)) {
    assert.deepEqual(failed(POST, `Intro.\n\n${line}\n`), [phrase], phrase);
    assert.deepEqual(failed("src/content/services.ts", `export const a = ${JSON.stringify(line)};`), [phrase], phrase);
  }
  // the close forms
  for (const line of [
    "On AWS, Xale has no downtime.",
    "Xale promises zero-downtime hosting.",
    "Xale has 0 downtime.",
    "Xale offers 99.99% uptime.",
    "Xale is 99.9 per cent available.",
    "AWS gives Xale 100% availability.",
    "Xale never went down in 2026.",
    "Xale never goes offline.",
    "No one at Xale can open your workspace.",
    "Not even Xale's own engineers see your data.",
    "Xale's team can't read or decrypt a single lead.",
    "Xale was never hacked.",
    "Xale has not once been breached.",
    "Xale has had zero attacks.",
    "Xale's customers have never had an attack.",
    "Xale is hack-proof.",
    "Xale is 100 per cent safe.",
    "Xale has banking-grade protection.",
    "Xale has military level security.",
    "Large teams love the switch to Xale.",
    "Teams loved moving to Xale.",
  ])
    assert.equal(failed(POST, line).length, 1, line);
  // the approved lines pass: the aim, the track record as what is known, who can see data in xale.in's words, the
  // move as xale.in tells it, and a measure beside what it stops
  for (const line of [
    "Our team runs Xale on AWS with the practices AWS recommends, and the aim is zero downtime.",
    "Xale is hosted on Amazon Web Services (AWS), and our team aims for zero downtime.",
    "Xale is built to stay up: one heavy import or one crashed process does not take the service down for everyone.",
    "To date, no customer has reported an outage, and there has been no known breach of any workspace's data, as our team reports (October 2026).",
    "Xale's own team operates the platform and its backups, and helps inside your workspace when you ask for onboarding or support.",
    "Skymark moved from their previous CRM, and a live bridge kept the old system and Xale in step until the previous CRM was retired, as xale.in tells it.",
    "On Xale, passwords are stored as bcrypt hashes, so even a stolen password table cannot be turned back into passwords at any useful speed.",
    "Under AWS's shared responsibility model AWS secures the buildings, the hardware, the power and the network, and Xale's team secures the application on top.",
    "It runs on the Xale platform, hosted on Amazon Web Services (AWS) (reported by our team). Your workspace is kept apart from every other, the database is backed up every hour to off-site storage, and Xale's team helps inside your workspace when you ask for onboarding or support, as xale.in describes it.",
    "If your contract needs the hosting location in writing, ask and we get it from Xale.",
  ])
    assert.deepEqual(failed(POST, line), [], line);
  // "zero downtime" is fine as an aim only: "aim" or "aims" within 40 characters before it, in its sentence
  assert.deepEqual(failed(POST, `Xale: the aim is ${"x".repeat(33)} zero downtime.`), []);
  assert.deepEqual(failed(POST, `Xale: the aim is ${"x".repeat(40)} zero downtime.`), ["zero downtime"]);
  assert.deepEqual(failed(POST, "That is our aim. Xale has zero downtime."), ["zero downtime"]);
  // near means beside Xale or AWS: the same words about something else are not this rule's business
  for (const line of ["A zero-downtime migration is a promise we do not make for any site.", "Your website gets 99.9% uptime checks from our care plan.", "The shop's old site was never hacked.", "Customers loved switching to the new menu.", "A bank-grade lock on the server room."])
    assert.deepEqual(failed(POST, line), [], line);
  assert.deepEqual(failed(POST, "AWS has zero downtime."), ["zero downtime"]);
  assert.equal(hits(POST, "Hosted on AWS, the platform never goes down.")[0].near, "Xale or AWS 14 characters before");
  assert.match(hits(POST, "Xale is unhackable.")[0].why, /no superlative without a mechanism/);
  assert.match(hits(POST, "Xale has never been attacked.")[0].why, /no customer has reported an outage.*no known breach/);
  assert.match(hits(POST, "Nobody at Xale can read your data.")[0].why, /helps inside your workspace when you ask for onboarding or support/);
});

test("/pricing: Odanta apart in the proof line, and its note folded with \"Two ways to pay\" on phones only", () => {
  const page = src("src/app/pricing/page.tsx");
  // the proof line: the two systems in use, then Odanta as a product no clinic runs yet
  const proof = "Xale CRM, built by the team behind Marketlube, and the ERP ReelsBuddy runs on. Odanta, our dental clinic software, is made on the Xale platform (reported by our team); no clinic runs it yet.";
  assert.ok(page.includes(`text: "${proof}",`));
  assert.doesNotMatch(page, /on the same platform \(reported by our team\)/);
  for (const [text, href] of [["Xale CRM", "/case-studies/xale"], ["the ERP ReelsBuddy runs on", "/case-studies/reelsbuddy"], ["made on the Xale platform", "/case-studies/xale#built-on-xale"]]) {
    assert.ok(page.includes(`{ text: "${text}", href: "${href}" },`), text);
    assert.equal(proof.split(text).length - 1, 1, `"${text}" once in the proof line`);
  }
  assert.deepEqual(failed("src/app/pricing/page.tsx", page), []);
  // the fold: the block's own row, closed on phones and always open from sm, with the section's notes inside it
  const block = page.slice(page.indexOf("function TwoWays("), page.indexOf("function PriceSection("));
  assert.match(block, /^function TwoWays\(\{ notes \}: \{ notes\?: Copy\[\] \}\) \{/);
  assert.ok(block.includes('id="two-ways-to-pay"') && block.includes('summary="Two ways to pay"') && block.includes('headingAs="h3"') && block.includes('openFrom="sm"'));
  const inside = block.slice(block.indexOf("<Disclosure"), block.indexOf("</Disclosure>"));
  assert.ok(inside.indexOf("TWO_WAYS.text") > 0 && inside.indexOf("notes?.map(") > inside.indexOf("TWO_WAYS.text"), "the two ways first, then the notes, both inside the row");
  assert.equal(inside.split("<MultiLinkedText").length - 1, 2);
  // a section with the block hands it its notes and prints them nowhere else; any other section prints its own
  const section = page.slice(page.indexOf("function PriceSection("));
  assert.match(section, /\{s\.twoWays \? \(\s*<TwoWays notes=\{s\.notes\} \/>\s*\) : \(\s*s\.notes\?\.map\(/);
  assert.equal(section.split("s.notes").length - 1, 2);
  // what folds is the note on Odanta: it prints no price, so no figure is hidden with it (the table keeps every one)
  const note = /notes: \[\s*\{\s*text: "(Odanta is the dental clinic software in our proposal:[^"]*)"/.exec(page)?.[1];
  assert.ok(note, "the note on Odanta is the CRM and ERP section's");
  assert.doesNotMatch(note, /\d|₹|\bINR\b|\bAED\b|\bQAR\b|\bSAR\b|lakh/);
  assert.match(note, /No clinic runs it yet\./);
  // and what it says of Odanta stays in view on phones, in the proof line under the table
  assert.match(proof, /no clinic runs it yet\.$/);
  // the section is the one with the block
  assert.equal(page.split("twoWays: true").length - 1, 1);
  assert.ok(page.indexOf("twoWays: true") > page.indexOf('id: "crm-and-erp"') && page.indexOf("twoWays: true") < page.indexOf('id: "ai-automation"'));
});

test("the ERP's first module: on the foundation the platform already has, at the same price", async () => {
  const P = await load("content/prices.ts");
  const row = P.getPrice("erp-first");
  assert.equal(row.scope, "the first module, on the foundation the platform already has (users, roles, branches, audit log, backups)");
  assert.equal(row.detail, "On the platform's roles, branches, audit log and backups");
  // nothing else about the row moved
  assert.deepEqual([row.id, row.service, row.name, row.from, row.unit, row.timeline], ["erp-first", "erp-development", "ERP: first module", { inr: 400000, aed: 20000, qar: 20000, sar: 20000 }, "once", "8 to 12 weeks"]);
  // no row sells the foundation as work any more
  for (const p of P.prices) assert.doesNotMatch(`${p.scope} ${p.detail ?? ""}`, /with (?:the|its) foundation/i, p.id);
});

/* ———————————————— the shared code ———————————————— */

test("the footer credit: the sentence, its two links from the helper, and no noreferrer on them", () => {
  const footer = src("src/components/layout/Footer.tsx");
  const at = footer.indexOf('<p data-xale-credit=""');
  assert.ok(at > 0, "the credit line is marked for the lint");
  const credit = footer.slice(at, footer.indexOf("</p>", at));
  // the words a visitor reads: the JSX's tags and its {" "} spaces taken out
  assert.equal(
    credit.replace(/\{" "\}/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").replace(/ ,/g, ",").trim(),
    "Every system we build runs on Xale, the CRM platform by Xale Private Limited. See the platform.",
  );
  // "every system", never "everything": the websites, stores, brands and videos we make are not on Xale
  assert.doesNotMatch(footer, /Everything we build/i);
  assert.deepEqual([...credit.matchAll(/href=\{(\w+)\}/g)].map((m) => m[1]), ["XALE_HOME", "XALE_PLATFORM"]);
  assert.deepEqual([...credit.matchAll(/rel=\{(\w+)\}/g)].map((m) => m[1]), ["XALE_REL", "XALE_REL"]);
  assert.equal((credit.match(/target="_blank"/g) ?? []).length, 2);
  assert.doesNotMatch(credit, /noreferrer|nofollow|utm_/);
  // the credit sits in the legal bar, before the copyright line, and SEO release 1's software list is still there
  assert.ok(at < footer.indexOf("Made in Calicut, Kerala"));
  assert.match(footer, /PROPOSAL_NAV_TITLE/);
});

test("every shared component that sets rel on an outside link takes it from the helper", () => {
  for (const f of [
    "src/components/ui/Button.tsx",
    "src/components/blog/mdx-components.tsx",
    "src/components/sections/CTABand.tsx",
    "src/app/services/_components/ServiceWork.tsx",
    "src/app/proposals/_components/ProposalSections.tsx",
    "src/app/proposals/_components/OpenSections.tsx",
  ]) {
    const text = src(f);
    assert.match(text, /import \{[^}]*\boutsideLinkProps\b[^}]*\} from "@\/lib\/xale-links";/, f);
    assert.match(text, /\{\.\.\.(?:\(offsite \? )?outsideLinkProps\(/, f);
  }
  // the "Used by" list: an organisation's own site stays nofollow, a xale.in page never is
  assert.match(src("src/components/case-studies/CaseUsedBy.tsx"), /rel=\{isXaleHref\(o\.href\) \? XALE_REL : "nofollow noopener noreferrer"\}/);
});

test("the case-study CTA: the new fields are used together, and a chapter's fixed anchor is safe", async () => {
  const { caseStudies } = await load("content/case-studies.ts");
  const FIXED = ["tools", "proof", "presence", "credits"];
  const slug = (s) => `ch-${s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  for (const cs of caseStudies) {
    const c = cs.cta;
    // one plain second link needs its address and its words
    assert.equal(Boolean(c.secondaryHref), Boolean(c.secondaryLabel), `${cs.slug}: secondaryHref and secondaryLabel go together`);
    // a button that leaves /contact says where it goes
    if (c.href) assert.ok(c.label, `${cs.slug}: cta.href needs cta.label`);
    // a handoff band sends its buyers to xale.in, to a page in its sitemap
    if (c.handoff) {
      assert.ok(H.isXaleHref(c.href), `${cs.slug}: a handoff band's button goes to xale.in`);
      assert.deepEqual(XL.urlGaps(c.href, allowed), [], cs.slug);
    }
    for (const href of [c.href, c.secondaryHref]) if (H.isXaleHref(href)) assert.deepEqual(XL.urlGaps(href, allowed), [], `${cs.slug}: ${href}`);
    // a chapter's own id: a plain anchor, one of a kind on its page
    const ids = cs.chapters.map((ch) => ch.id ?? slug(ch.eyebrow));
    for (const ch of cs.chapters) if (ch.id !== undefined) assert.match(ch.id, /^[a-z][a-z0-9-]*$/, `${cs.slug}: chapter id "${ch.id}"`);
    for (const ch of cs.chapters) if (ch.id !== undefined) assert.ok(!FIXED.includes(ch.id), `${cs.slug}: "${ch.id}" is a section's id`);
    const own = cs.chapters.filter((ch) => ch.id !== undefined).map((ch) => ch.id);
    for (const id of own) assert.equal(ids.filter((x) => x === id).length, 1, `${cs.slug}: two chapters answer #${id}`);
  }
  // chapterId honours the id (the component is JSX, so its rule is read from the source)
  assert.match(src("src/components/case-studies/CaseChapters.tsx"), /export const chapterId = \(c: Pick<CaseChapter, "eyebrow" \| "id">\) =>\s*c\.id \?\?\s*`ch-\$\{c\.eyebrow/);
  // the band takes the fields, and the case-study page passes them through
  const band = src("src/components/sections/CTABand.tsx");
  for (const prop of ["href?: string;", "label?: string;", "secondaryHref?: string;", "secondaryLabel?: string;", "handoff?: boolean;"]) assert.ok(band.includes(prop), prop);
  assert.match(band, /\{!handoff && <p[^>]*>Every rupee you spend with us has to earn its keep\.<\/p>\}/);
  assert.match(band, /\{!handoff && \(\s*<Link\s+href="\/contact"/);
  const casePage = src("src/app/case-studies/[slug]/page.tsx");
  for (const prop of ["href={cs.cta.href}", "label={cs.cta.label}", "secondaryHref={cs.cta.secondaryHref}", "secondaryLabel={cs.cta.secondaryLabel}", "handoff={cs.cta.handoff}"]) assert.ok(casePage.includes(prop), prop);
  // a handoff band has no asking tile and hands its island no questions: the island's runtime wires the tile only
  // when it finds one, and reads a question only inside that tile's own click, so zero tiles is a quiet no-op
  assert.ok(band.includes("const asks = handoff ? [] : ctaAsks(services);"));
  assert.match(band, /\{!handoff && \(\s*<Link\s+href="\/contact"[\s\S]*?data-ask=""/);
  assert.equal(band.split('data-ask=""').length - 1, 1, "the asking tile is the band's one [data-ask]");
  const runtime = src("src/components/sections/cta-runtime.ts");
  assert.ok(runtime.includes('const ask = root.querySelector<HTMLAnchorElement>("[data-ask]");'));
  assert.ok(runtime.includes('const stage = ask?.querySelector<HTMLElement>("[data-stage]");'));
  assert.ok(runtime.includes("if (ask && stage && data.asks.length > 1) offs.push(runAsk(ask, stage, data.asks, store, shown));"));
  const wiring = runtime.slice(runtime.indexOf("export function bootCta("));
  // every use of the tile or of a question sits behind `ask`: the cycle, the click and its removal
  assert.match(wiring, /if \(ask\) \{\s*const onClick = \(e: MouseEvent\) => \{\s*const a = data\.asks\[shown\.current\];[\s\S]*?\|\| !a\?\.need\) return;/);
  assert.equal(wiring.split("data.asks").length - 1, 3, "the questions are read in the guarded cycle and the tile's click, nowhere else");
  assert.deepEqual(wiring.match(/\bask\.\w+/g), ["ask.addEventListener", "ask.removeEventListener"], "the tile is touched only inside `if (ask)`");
  assert.ok(wiring.indexOf("ask.addEventListener") > wiring.indexOf("if (ask) {") && wiring.indexOf("ask.removeEventListener") < wiring.indexOf("// the column and the site tile"));
  // the island only passes the list on
  const island = src("src/components/sections/CtaIsland.tsx");
  assert.ok(island.includes("stop = bootCta(root, { phones, asks, more, sizes }, (href) => router.push(href));"));
  assert.doesNotMatch(island, /asks\[|asks\.(?:length|map|at)|data-ask/);
});

test("the Xale and Skymark case studies after the founder's answers of 13 Oct 2026: the link count, the hosting and security chapters, the track record once, and Skymark's CRM history", async () => {
  const { caseStudies } = await load("content/case-studies.ts");
  const xale = caseStudies.find((c) => c.slug === "xale");
  const skymark = caseStudies.find((c) => c.slug === "skymark-education");
  const chapterText = (c) => [c.title, c.body, ...(c.points ?? [])].join("\n");
  const copyOf = (cs) => [cs.tagline, cs.oneLiner, cs.summary, ...cs.facts.map((f) => f.value), ...cs.chapters.map(chapterText), cs.proofNote].join("\n");
  const count = (text, part) => text.split(part).length - 1;

  // Links to xale.in set in the study's data: its chapters, the ranking rows that name a page, the closing card.
  // The page's own parts add three more, all to xale.in's home (the hero's button, "Used by", the credits), so the
  // data may hold seventeen at most, each target once, each a page in xale.in's sitemap
  const links = [
    ...xale.chapters.flatMap((c) => (c.link ? [c.link].flat() : []).map((l) => l.href)).filter(H.isXaleHref),
    ...xale.rankings.filter((r) => r.page).map((r) => `${H.XALE_ORIGIN}${r.page}`),
    ...(H.isXaleHref(xale.cta.href) ? [xale.cta.href] : []),
  ];
  assert.ok(links.length + 3 <= XL.maxBodyLinks("/case-studies/xale"), `${links.length} links to xale.in in the data, and three more from the page's own parts`);
  assert.equal(new Set(links.map((l) => XL.readXale(l).path)).size, links.length, "one link for each target");
  for (const href of links) assert.deepEqual(XL.urlGaps(href, allowed), [], href);

  // The hosting and security story: two short chapters with no link of their own (the platform chapter links
  // xale.in/platform), the first at the fixed address other pages may link
  const at = (id) => xale.chapters.findIndex((c) => (c.id ?? `ch-${c.eyebrow.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`) === id);
  const [platform, hosting, safeguards] = [at("built-on-xale"), at("ch-hosting-security"), at("ch-safeguards")];
  assert.ok(platform >= 0 && hosting > platform && safeguards === hosting + 1, "the two chapters follow the platform chapter, side by side");
  assert.equal(xale.chapters[hosting].title, "Where your data lives, and who can see it.");
  assert.equal(xale.chapters[safeguards].title, "What each safeguard stops.");
  for (const i of [hosting, safeguards]) assert.equal(xale.chapters[i].link, undefined, "no link of its own");
  // the run of short chapters after the platform chapter fills whole rows (CaseChapters: two or four sit two-up,
  // any other count three-up), so a chapter added to the run never leaves a half-empty row on desktop
  const run = [];
  for (const c of xale.chapters.slice(platform + 1)) {
    if (c.image || c.tile || c.reels || c.films || c.gallery || c.compact || c.pending || c.pair || c.clip) break;
    run.push(c);
  }
  assert.ok(run.includes(xale.chapters[hosting]) && run.includes(xale.chapters[safeguards]));
  assert.ok(run.length === 2 || run.length === 4 || run.length % 3 === 0, `${run.length} short chapters in a row: a half-empty row on desktop`);

  const story = [hosting, safeguards].map((i) => chapterText(xale.chapters[i])).join("\n");
  // the track record: the founder's dated sentence, word for word, once on the page
  const RECORD = "To date, no customer has reported an outage, and there has been no known breach of any workspace's data, as our team reports (October 2026).";
  assert.equal(count(copyOf(xale), RECORD), 1);
  assert.ok(xale.chapters[hosting].body.startsWith(RECORD), "it opens the hosting chapter");
  // founder-reported, with its label; an aim, never a guarantee
  assert.ok(story.includes("Xale is hosted on Amazon Web Services (AWS) (reported by our team)."));
  assert.equal(count(copyOf(xale), "zero downtime"), 1);
  assert.equal(count(copyOf(xale), "the aim is zero downtime"), 1);
  // who at Xale can see data: xale.in's own sentence, whole and quoted, and the location on request
  assert.ok(story.includes("In xale.in's words: “Xale's own team operates the platform and its backups, and helps inside your workspace when you ask for onboarding or support.”"));
  assert.ok(story.includes("If your contract needs the hosting location in writing, ask and we get it from Xale."));
  // xale.in's "our operations team" is Xale's here
  assert.ok(story.includes("a failed backup alerts Xale's operations team") && !/\bour operations team\b/.test(story));
  // nothing xale.in does not publish, no place, no negative
  for (const never of [
    /\buptime\b/i,
    /\d\s?%/,
    /\brecovery time\b/i,
    /\bpenetration\b|\bpen test/i,
    /\b(?:restore|load) tests?\b/i,
    /\bISO\b|\bSOC\b|\bcertifi/i,
    /\benterprise[\s-]ready\b/i,
    /\bfirewall\b|\bWAF\b/i,
    /\bat rest\b/i,
    /\bVPC\b|\bprivate network\b/i,
    /\bmulti[\s-]factor\b|\bMFA\b|\btwo[\s-]factor\b/i,
    /\bfailover\b/i,
    /\bavailability zones?\b/i,
    /\bMumbai\b|\bBahrain\b|\bSingapore\b|\bHyderabad\b/i,
    /\bnot yet\b|\bnot audited\b/i,
  ])
    assert.doesNotMatch(story, never);

  // Skymark's CRM history, the founder's words of 13 Oct 2026: the long form once on each study, the title and the
  // fact as approved, how the move was made in xale.in's words on the Xale study, and no line of the retired telling
  const LONG =
    "Our team built a CRM for Skymark Education (reported by our team). Building it for a large consultancy gave us the research, the product thinking and the automation know-how that later helped us build a bigger product, Xale. Skymark moved onto Xale in March 2026, as xale.in's story of the move tells it.";
  for (const cs of [xale, skymark]) assert.equal(count(copyOf(cs), LONG), 1, `${cs.slug}: the long form, once`);
  const customers = xale.chapters[at("ch-customers")];
  assert.equal(customers.title, "Skymark Education ran on a CRM our team built, then moved to Xale.");
  assert.ok(customers.body.startsWith(LONG));
  assert.ok(customers.body.includes("Skymark moved every branch, student and application onto Xale behind a live bridge, with no gap on switch-over day, as xale.in tells it."));
  assert.ok(customers.link.some((l) => l.href === "https://www.xale.in/customers/skymark-education"), "the story it cites stays linked");
  assert.deepEqual(
    skymark.facts.find((f) => f.label === "CRM today"),
    { label: "CRM today", value: "Xale, since March 2026 (xale.in). Before it, a CRM our team built (reported by our team)" },
  );
  assert.ok(skymark.summary.includes("Skymark's first CRM was built by our team (reported by our team), and Skymark runs on Xale today."));
  for (const cs of [xale, skymark])
    for (const retired of [/\bbecame\b[^.]*\bXale\b/i, /\bfirst team on\b/i, /\bwhat became\b/i, /\b(?:grew|evolved|turned)\s+into\b/i, /\benterprises? loved\b/i, /\blarge enterprise\b/i])
      assert.doesNotMatch(copyOf(cs), retired, `${cs.slug}: ${retired}`);

  // the subscription on the Xale study: Xale's own plans in xale.in's words, enterprise on request, no figure
  const add = xale.chapters[at("ch-what-we-add")].body;
  assert.ok(add.includes("Or a subscription, which runs on one of Xale's own plans: priced per workspace, with every feature included and no per-user licence, as Xale's pricing page lists them."));
  assert.ok(add.includes("Enterprise custom deployment and enterprise pricing are available on request."));
  assert.doesNotMatch(add, /a user a month|per user\b|₹|AED|QAR|SAR/);
  assert.equal(xale.cta.href, "https://www.xale.in/pricing", "the closing card is the page's one link to Xale's pricing page");
});
