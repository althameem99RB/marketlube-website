/**
 * The industry website pages (founder, 28 Oct 2026; src/content/industry-web/, rendered by
 * src/components/sections/IndustryWebPage.tsx): the content rules held in code, so a fifteenth page or a long headline
 * cannot drift past the lint. The slugs match the three hand-kept lists (INDUSTRY_WEB_PAGES in scripts/lib/it-lint.mjs,
 * SEGMENT_OG in src/lib/seo.ts, WORDS in src/content/industry-web/index.ts); every need is a short headline with its
 * reasoning in `why`; every feature is a sentence; the facts carry the Samples and Team rows; every sample resolves;
 * the title, meta description and H1 fit the SEO rules; and every page passes its substance gate.
 *   node scripts/industry-web.test.mjs
 *   node --experimental-strip-types --test scripts/industry-web.test.mjs
 * (On a Node that doesn't strip types by default, the first form runs itself again with the flag.)
 */
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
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
const { INDUSTRY_WEB_PAGES } = await import("./lib/it-lint.mjs");
const { caseStudies } = await load("content/case-studies.ts");
const G = await load("lib/gates.ts");

/* Each page file by its absolute path (the files import only a type from ./index, which stripping removes) */
const DIR = path.join(SRC, "content/industry-web");
const files = readdirSync(DIR)
  .filter((f) => f.endsWith(".ts") && f !== "index.ts")
  .sort();
const pages = [];
for (const f of files) pages.push({ file: f, page: (await import(pathToFileURL(path.join(DIR, f)).href)).default });
const indexText = readFileSync(path.join(DIR, "index.ts"), "utf8");
const seoText = readFileSync(path.join(SRC, "lib/seo.ts"), "utf8");

const TEAM = "Calicut, Kerala; no Gulf office";
const SUFFIX = " | Marketlube";

test("fourteen pages, and every hand-kept list names exactly them", () => {
  assert.equal(pages.length, 14, `fourteen page files in src/content/industry-web/ (found ${files.join(", ")})`);
  const paths = pages.map(({ page }) => `/${page.slug}`);
  assert.equal(new Set(paths).size, 14, "fourteen different slugs");
  for (const { file, page } of pages) assert.match(page.slug, /^[a-z-]+-website-design$/, `${file}: the slug is "<industry>-website-design"`);

  // the lint's list (the sibling overlap, unique-facts and price checks read it)
  assert.deepEqual([...paths].sort(), [...INDUSTRY_WEB_PAGES].sort(), "INDUSTRY_WEB_PAGES in scripts/lib/it-lint.mjs equals the page files' slugs");

  // the share card's route pattern
  const og = /const SEGMENT_OG =\s*\/(.+)\/([a-z]*);/.exec(seoText);
  assert.ok(og, "SEGMENT_OG found in src/lib/seo.ts");
  const SEGMENT_OG = new RegExp(og[1], og[2]);
  for (const p of paths) assert.ok(SEGMENT_OG.test(p), `${p}: matched by SEGMENT_OG in src/lib/seo.ts (its share card)`);

  // the hero wall's colour tile and the share card word
  const words = /const WORDS: Record<string, string> = \{([\s\S]*?)\};/.exec(indexText);
  assert.ok(words, "WORDS found in src/content/industry-web/index.ts");
  const keys = [...words[1].matchAll(/"([a-z-]+)":\s*"[^"]+"/g)].map((m) => `/${m[1]}`);
  assert.deepEqual([...keys].sort(), [...paths].sort(), "WORDS in src/content/industry-web/index.ts has one entry per page");

  // the registry imports every file once
  for (const { file } of pages) assert.match(indexText, new RegExp(`from "\\./${file.replace(/\.ts$/, "")}";`), `index.ts imports ./${file}`);
});

test("every need is a short headline, every feature a sentence", () => {
  for (const { file, page } of pages) {
    assert.ok(page.needs.length >= 6, `${file}: at least six needs`);
    for (const n of page.needs) {
      assert.ok(n.need.length <= 80, `${file}: need of ${n.need.length} characters (80 at most; the reasoning goes in why): "${n.need}"`);
      assert.ok(n.feature.trim().endsWith("."), `${file}: feature does not end with a full stop: "${n.feature}"`);
      if (n.why !== undefined) assert.ok(n.why.trim().length > 0, `${file}: an empty why under "${n.need}"`);
      assert.ok(n.youGet.length > 0, `${file}: "${n.need}" lists what you get`);
    }
    assert.equal(new Set(page.needs.map((n) => n.need)).size, page.needs.length, `${file}: every need headline is different (they are React keys)`);
  }
});

test("the At a glance panel: five or six rows, with the Samples and Team rows", () => {
  for (const { file, page } of pages) {
    assert.ok(page.facts.length >= 5 && page.facts.length <= 6, `${file}: ${page.facts.length} facts rows (5 or 6)`);
    const samples = page.facts.find((f) => f.label === "Samples");
    assert.ok(samples, `${file}: a "Samples" row`);
    assert.match(samples.value, /concept builds?/i, `${file}: the Samples row says concept build or concept builds`);
    const team = page.facts.find((f) => f.label === "Team");
    assert.ok(team, `${file}: a "Team" row`);
    assert.equal(team.value, TEAM, `${file}: the Team row reads "${TEAM}"`);
  }
});

test("every sample resolves: concept builds have their files, real work its case study", () => {
  const slugs = new Set(caseStudies.map((c) => c.slug));
  for (const { file, page } of pages) {
    assert.ok(page.concepts.length > 0 || (page.work?.length ?? 0) > 0, `${file}: something to show`);
    for (const s of page.concepts) assert.ok(existsSync(path.join(SRC, "content/concept-builds", `${s}.ts`)), `${file}: concept build "${s}" has src/content/concept-builds/${s}.ts`);
    for (const w of page.work ?? []) {
      assert.ok(slugs.has(w.caseStudy), `${file}: work "${w.caseStudy}" is a case study in src/content/case-studies.ts`);
      assert.ok(w.image.width > 0 && w.image.height > 0, `${file}: "${w.caseStudy}" image has its size`);
    }
  }
});

test("title, meta description and H1 fit the SEO rules", () => {
  for (const { file, page } of pages) {
    const d = page.metaDescription.length;
    assert.ok(d >= 140 && d <= 160, `${file}: meta description of ${d} characters (140 to 160)`);
    assert.ok(page.title.length <= 60, `${file}: title of ${page.title.length} characters (60 at most)`);
    // 47 characters or fewer gets " | Marketlube" (industryWebPageMetadata's absoluteTitle), and the whole still fits
    const shown = page.title.length <= 47 ? page.title + SUFFIX : page.title;
    assert.ok(shown.length <= 60, `${file}: the title as shown, "${shown}", is ${shown.length} characters`);
    assert.ok(page.h1.toLowerCase().includes(page.keyword.toLowerCase()), `${file}: the H1 "${page.h1}" contains the keyword "${page.keyword}"`);
  }
});

test("every page passes its substance gate (gates.ts industryWebPageIndexable)", () => {
  for (const { file, page } of pages) assert.ok(G.industryWebPageIndexable(page), `${file}: industryWebPageIndexable`);
});
