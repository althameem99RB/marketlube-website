#!/usr/bin/env node
/**
 * Proves the SEO lint's push 25 IT checks still bite (IT plan §17.11): on a SCRATCH copy of a finished
 * build and of the source, never the real ones, it plants one violation of each rule and runs
 * scripts/seo-lint.mjs, which must fail with every rule named below.
 *
 *   node scripts/agent-tools/it-lint-negatives.mjs --next <snapshot>/.next --scratch <empty scratch dir>
 *
 * 1. HTML (a clone of <next>/server/app, cp -c): partner-wording (an "implementation partner" H2 and a
 *    "We are an Odoo partner" line on /pricing), own-brand ("Our own product" beside Xale and "a
 *    Marketlube product" on the CRM page), price-consistency (/pricing's meta description from ₹55,000;
 *    "from ₹1,23,456" on the web page; the Calicut cost FAQ's "starts from ₹52,000 for up to 8 pages",
 *    the shape push 25 round 1 found unread, each named on its own line), sample-screen (an unlabelled sample figure and a stray sample
 *    image on the IT support page; a labelled one on the Xale case study), it-overlap (the CRM page's
 *    copy pasted into the AI page) and unique-facts (the UI/UX page's copy replaced by the web page's).
 * 2. Source (a copy of this checkout without node_modules, which it links): the app page opened by four
 *    proof notes while the build still holds it (once push 25's content is in and the build shows the app
 *    page open, the other way round: held by one unlinked note, with no case study listing app
 *    development), an ERP entry with four subjects and no page (until the real entry exists), and
 *    gates.ts counting every note the way revision 1 did: service-gate. The vendor posts (cut 2, item 8):
 *    three of B14's H2s copied into IT3 (h2-family) and A6's body pasted into IT2 (overlap). IT1's own
 *    price after "our pricing page" moved to ₹3.5 lakh (price-consistency: the add-on rule once read the
 *    bare word "page" as a page count; push 25 round 1).
 * Light (no browser, no build); the scratch dir is left for reading, delete it after.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const arg = (k) => {
  const i = process.argv.indexOf(`--${k}`);
  return i > -1 ? process.argv[i + 1] : undefined;
};
const NEXT = arg("next");
const SCRATCH = arg("scratch");
if (!NEXT || !SCRATCH || !fs.existsSync(path.join(NEXT, "server", "app"))) {
  console.error("usage: it-lint-negatives.mjs --next <a built .next> --scratch <an empty scratch dir>");
  process.exit(2);
}
if (fs.existsSync(SCRATCH) && fs.readdirSync(SCRATCH).length) {
  console.error(`${SCRATCH} is not empty`);
  process.exit(2);
}
fs.mkdirSync(SCRATCH, { recursive: true });

const lint = (root, nextDir) =>
  spawnSync(process.execPath, ["--experimental-strip-types", "--no-warnings", path.join(root, "scripts/seo-lint.mjs"), "--dir", nextDir], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, VERCEL_ENV: "production" },
  });
// rule names may hold digits ("h2-family")
const rulesIn = (out) => new Set([...out.matchAll(/^✗ ([a-z0-9-]+) \(\d+\)/gm)].map((m) => m[1]));
/** The failure lines one rule printed ("  <where>: <message>") */
const linesOf = (out, rule) =>
  [...out.matchAll(/^✗ ([a-z0-9-]+) \(\d+\)\n((?: {2}.*(?:\n|$))*)/gm)].find((m) => m[1] === rule)?.[2].split("\n").filter(Boolean) ?? [];
let bad = 0;
const expect = (label, out, rules) => {
  const got = rulesIn(out);
  for (const r of rules) {
    const ok = got.has(r);
    if (!ok) bad++;
    console.log(`${ok ? "✓" : "✗"} ${label}: ${r} ${ok ? "fails, as it should" : "did NOT fail"}`);
  }
};
/** One plant, on its own: the rule names it on a line of its own for that page (a rule failing for another plant proves nothing) */
const expectLine = (label, out, rule, where, needle) => {
  const ok = linesOf(out, rule).some((l) => l.trimStart().startsWith(`${where}:`) && l.includes(needle));
  if (!ok) bad++;
  console.log(`${ok ? "✓" : "✗"} ${label}: ${rule} ${ok ? "names" : "does NOT name"} ${needle} on ${where}`);
};

/* ———————————————— 1. HTML ———————————————— */

const nextCopy = path.join(SCRATCH, "next");
fs.mkdirSync(nextCopy);
spawnSync("cp", ["-Rc", path.join(NEXT, "server"), path.join(nextCopy, "server")]);
fs.copyFileSync(path.join(NEXT, "routes-manifest.json"), path.join(nextCopy, "routes-manifest.json"));
const app = path.join(nextCopy, "server", "app");
const rw = (rel, fn) => {
  const f = path.join(app, rel);
  const before = fs.readFileSync(f, "utf8");
  const after = fn(before);
  if (after === before) throw new Error(`nothing planted in ${rel}`);
  fs.rmSync(f); // a clone shares blocks: write a new file
  fs.writeFileSync(f, after);
};
const mainOf = (t) => /<main\b[^>]*>([\s\S]*)<\/main>/.exec(t)[1];
const atMain = (t, html) => t.replace('<main id="main">', `<main id="main">${html}`);

rw("pricing.html", (t) => atMain(t.replace(">How do we set our prices?<", ">Why hire an Odoo implementation partner?<"), "<p>We are an Odoo partner in Calicut.</p>"));
rw("services/crm-development.html", (t) =>
  atMain(t.replace("Case study · Built by the team behind Marketlube", "Case study · Our own product"), "<p>ReelsBuddy is a Marketlube product.</p>"),
);
rw("pricing.html", (t) => t.replaceAll("business websites from ₹60,000", "business websites from ₹55,000"));
rw("services/web-development.html", (t) => atMain(t, "<p>Business websites start from ₹1,23,456.</p>"));
// our own price with its scope after it ("for up to 8 pages"), once read as the start of a range and skipped
rw("web-design-company-calicut.html", (t) => t.replaceAll("starts from ₹60,000 for up to 8 pages", "starts from ₹52,000 for up to 8 pages"));
rw("services/it-support.html", (t) =>
  atMain(
    t,
    '<figure data-sample="true"><img alt="Our dashboard" src="/_img/2048/samples/erp-ai-accounting.webp"><figcaption>Our accounting dashboard.</figcaption></figure><img alt="x" src="/samples/app-field-sales.webp">',
  ),
);
rw("case-studies/xale.html", (t) =>
  atMain(t, '<figure data-sample="true"><img alt="Sample screen: a dashboard. Made-up data." src="/samples/x.webp"><figcaption>Sample screen with made-up data.</figcaption></figure>'),
);
const crm = mainOf(fs.readFileSync(path.join(app, "services/crm-development.html"), "utf8"));
rw("services/ai-automation.html", (t) => t.replace("</main>", `<div>${crm}</div></main>`));
const web = mainOf(fs.readFileSync(path.join(app, "services/web-development.html"), "utf8"));
rw("services/ui-ux-design.html", (t) => t.replace(/(<main\b[^>]*>)[\s\S]*(<\/main>)/, (_, a, b) => a + web + b));

const html = lint(ROOT, nextCopy);
fs.writeFileSync(path.join(SCRATCH, "html.log"), html.stdout + html.stderr);
expect("html", html.stdout + html.stderr, ["partner-wording", "own-brand", "price-consistency", "sample-screen", "it-overlap", "unique-facts"]);
expectLine("html", html.stdout + html.stderr, "price-consistency", "/pricing", "₹55,000");
expectLine("html", html.stdout + html.stderr, "price-consistency", "/services/web-development", "₹1,23,456");
expectLine("html", html.stdout + html.stderr, "price-consistency", "/web-design-company-calicut", "₹52,000");

/* ———————————————— 2. source ———————————————— */

const src = path.join(SCRATCH, "src-copy");
spawnSync("rsync", ["-a", "--exclude", "node_modules", "--exclude", ".next", "--exclude", ".git", `${ROOT}/`, `${src}/`]);
fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(src, "node_modules"));
const edit = (rel, fn) => {
  const f = path.join(src, rel);
  const before = fs.readFileSync(f, "utf8");
  const after = fn(before);
  if (after === before) throw new Error(`nothing planted in ${rel}`);
  fs.writeFileSync(f, after);
};
const notes = (n) =>
  `proofGate: true,\n    proofNotes: [\n${Array.from({ length: n }, (_, i) => `      { title: "Probe ${i + 1}", body: "x", label: "reported by our team", kind: "own" },`).join("\n")}\n    ],`;
// Before push 25's content landed, the build holds the app page (indexable: false) and the source opens it with four
// notes: the lint must say the page "says noindex". Once the content is in (the app page opened by its proof, push 25
// builder 2), the build shows it open, so the source holds it instead: one unlinked note, and no case study listing
// app development; the lint must then say the page "is indexable".
const appOpen = /\n {4}slug: "app-development",[\s\S]*?\n {4}proofGate: true,/.test(fs.readFileSync(path.join(src, "src/content/services.ts"), "utf8"));
if (appOpen)
  edit("src/content/case-studies.ts", (t) => t.replace(/\n\s*"app-development",(?=\n)/g, "").replace(/"app-development", /g, ""));
edit("src/content/services.ts", (t) => {
  // the app page: held in the build, opened here by four notes (or, once open in the build, held here by one note)
  let out = t.replace(/\n {4}slug: "app-development",[\s\S]*?(?=\n {4}slug: "|\n\];)/, (block) =>
    appOpen
      ? block.replace(/\n {4}proofNotes: \[[\s\S]*?\n {4}\],/, `\n    proofNotes: [{ title: "Probe", body: "x", label: "reported by our team", kind: "own" }],`)
      : block.replace(/\n {4}indexable: false,/, "").replace(/\n {4}gateNote: "[^"]*",/, "").replace(/\n {4}art: \{/, `\n    ${notes(4)}\n    art: {`),
  );
  // an ERP entry with four subjects and no page in the build
  const crmEntry = /\n {2}\{\n {4}slug: "crm-development",[\s\S]*?\n {2}\},\n/.exec(out)?.[0];
  if (crmEntry && !/slug: "erp-development"/.test(out))
    out = out.replace(crmEntry, crmEntry + crmEntry.replace('slug: "crm-development"', 'slug: "erp-development"').replace(/\n {2}\},\n$/, `\n    ${notes(4)}\n  },\n`));
  return out;
});
edit("src/lib/gates.ts", (t) => t.replace("  for (const n of s.proofNotes ?? []) keys.add(n.href ?? `note:${n.title}`);\n  return keys.size;", "  return keys.size + (s.proofNotes ?? []).length;"));
// the vendor posts (IT plan §17.11, item 8; push 25, builder 3): three of B14's own H2s copied into IT3, and A6's
// body (its H2s turned into H3s, so only the overlap check sees it) pasted into IT2
const blog = (slug) => fs.readFileSync(path.join(src, "src/content/blog", `${slug}.md`), "utf8");
const b14h2 = [...blog("custom-erp-vs-odoo-zoho").matchAll(/^## (.+)$/gm)]
  .map((m) => m[1])
  .filter((h) => !/^(Frequently asked questions|What to do next|Changelog)$/.test(h))
  .slice(0, 3);
edit("src/content/blog/odoo-pricing-india.md", (t) =>
  t.replace("\n## Frequently asked questions", `\n${b14h2.map((h) => `## ${h}\n\nProbe.\n`).join("\n")}\n## Frequently asked questions`),
);
const a6 = blog("zoho-crm-vs-custom-crm").replace(/^---[\s\S]*?---\n/, "").replace(/^## /gm, "### ");
edit("src/content/blog/erp-implementation.md", (t) => `${t}\n${a6}`);
// IT1's own price in its table row after "our pricing page": ₹3.5 lakh is ₹60,000 plus 58 pages, which the add-on
// rule passed while the bare word "page" stood before it
edit("src/content/blog/app-development-cost-india.md", (t) => t.replace("([our pricing page](/pricing)) | from ₹4 lakh:", "([our pricing page](/pricing)) | from ₹3.5 lakh:"));
const gate = lint(src, NEXT);
fs.writeFileSync(path.join(SCRATCH, "gate.log"), gate.stdout + gate.stderr);
expect("source", gate.stdout + gate.stderr, ["service-gate", "h2-family", "overlap", "price-consistency"]);
expectLine("source", gate.stdout + gate.stderr, "price-consistency", "/blog/app-development-cost-india", "₹3.5 lakh");
for (const want of [appOpen ? "but the page is indexable" : "but the page says noindex", "the plan's 3", "added a subject"])
  if (!(gate.stdout + gate.stderr).includes(want)) {
    bad++;
    console.log(`✗ source: no "${want}" failure`);
  } else console.log(`✓ source: "${want}"`);

console.log(bad ? `\n${bad} check(s) did not bite: see ${SCRATCH}/*.log` : `\nevery IT check failed when it should (logs in ${SCRATCH})`);
process.exit(bad ? 1 : 0);
