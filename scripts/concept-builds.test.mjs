/**
 * The concept builds and the Gulf country web pages (founder, 27 Oct 2026; docs/research/gcc-web-2026-10-27/plan.md):
 * the honesty rules held in code. A concept build is a real website for a FICTIONAL brand, so every write-up says so,
 * every demo page carries the kit's label bar, says noindex and cannot reach a real person, and nothing counts a
 * concept as client proof. The six country pages pass their substance gate and say where the team is.
 *   node --experimental-strip-types --test scripts/concept-builds.test.mjs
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
const PUB = path.join(ROOT, "public");
const { conceptBuilds } = await load("content/concept-builds.ts");
const { gccWebPages } = await load("content/gcc-web/index.ts");
const G = await load("lib/gates.ts");
const { caseStudies } = await load("content/case-studies.ts");
const { realProjects } = await load("content/projects/real.ts");
const routes = JSON.parse(readFileSync(path.join(ROOT, "scripts/routes.json"), "utf8"));

const demoPages = (c) => ["index.html", ...(c.extraPages ?? []).map((p) => p.href.split("/").pop())];

test("twenty-two concept builds, each with a write-up route, a demo and its pictures", () => {
  assert.equal(conceptBuilds.length, 22, "the twelve builds of 27 Oct 2026 and the ten of wave 2, 28 Oct (an entry shows only once shots.json has its pictures)");
  assert.ok(routes.includes("/projects"), "the hub is a known route");
  for (const c of conceptBuilds) {
    assert.ok(routes.includes(`/projects/${c.slug}`), `${c.slug}: in scripts/routes.json`);
    assert.ok(existsSync(path.join(PUB, "demos", c.slug, "index.html")), `${c.slug}: public/demos/${c.slug}/index.html`);
    for (const s of [c.shots.cover, c.shots.desktop, c.shots.mobile, c.shots.mobileTop]) assert.ok(existsSync(path.join(PUB, s.src)), `${c.slug}: ${s.src}`);
    assert.ok(existsSync(path.join(PUB, c.shots.coverJpg)), `${c.slug}: ${c.shots.coverJpg}`);
  }
  assert.equal(new Set(conceptBuilds.map((c) => c.brand.toLowerCase())).size, 22, "twenty-two different brands");
});

test("every write-up says it is a concept build and claims nothing a concept cannot", () => {
  for (const c of conceptBuilds) {
    assert.match(c.title, /Concept Build$/, `${c.slug}: the title ends "Concept Build"`);
    assert.match(c.description, /concept build/i, `${c.slug}: the description says concept build`);
    assert.match(c.kicker, /concept build/i, `${c.slug}: the H1 kicker says concept build`);
    assert.ok(c.description.length >= 120 && c.description.length <= 160, `${c.slug}: description ${c.description.length} characters`);
    assert.ok(!("metrics" in c) && !("testimonial" in c) && !("rating" in c), `${c.slug}: no metrics, testimonial or rating fields`);
    const text = [c.summary, ...c.decisions.flatMap((d) => [d.title, d.body]), ...(c.faqs ?? []).flatMap((f) => [f.question, f.answer])].join(" ");
    assert.doesNotMatch(text, /—/, `${c.slug}: no em dash`);
    // "a client" is fine in a buyer's FAQ (the fictional firm's own customers); the brand is never ours
    assert.doesNotMatch(text, /\bour clients?\b|\bclients? of (?:ours|Marketlube)\b|\bfor our client\b/i, `${c.slug}: never called our client`);
    assert.doesNotMatch(text, /\b(?:best|world-class|#1)\b/i, `${c.slug}: no superlatives`);
  }
});

test("every demo page loads the label kit, says noindex, names its build and reaches no one", () => {
  for (const c of conceptBuilds) {
    for (const page of demoPages(c)) {
      const html = readFileSync(path.join(PUB, "demos", c.slug, page), "utf8");
      const where = `${c.slug}/${page}`;
      assert.match(html, /<link[^>]+href="\/demos\/_kit\/concept\.css"/, `${where}: the kit's CSS`);
      assert.match(html, /<script[^>]+src="\/demos\/_kit\/concept\.js"/, `${where}: the kit's script`);
      assert.match(html, new RegExp(`data-concept="${c.slug}"`), `${where}: data-concept names the write-up`);
      assert.match(html, /<meta\s+name="robots"\s+content="noindex/i, `${where}: meta robots noindex`);
      for (const [, digits] of html.matchAll(/href="tel:\+?(\d[\d\s-]*)"/g)) {
        const d = digits.replace(/\D/g, "");
        // the country code, at most a two-digit area code, then zeros only ("+971 4 000 0000", "+966 11 000 0000")
        assert.match(d, /^(?:971|966|965|974|973|968|91)\d{0,2}0{6,}$/, `${where}: tel:${digits} is not the reserved all-zero pattern`);
      }
      for (const [, mail] of html.matchAll(/mailto:([^"?]+)/g)) assert.match(mail, /\.example$/, `${where}: ${mail} must end in .example`);
      assert.doesNotMatch(html, /<form[^>]+action=/i, `${where}: no form posts anywhere`);
    }
  }
});

test("the kit blocks forms and app links, and the demos are never indexed", () => {
  const kit = readFileSync(path.join(PUB, "demos/_kit/concept.js"), "utf8");
  assert.match(kit, /addEventListener\("submit"/);
  assert.match(kit, /tel:\|mailto:\|sms:/);
  assert.match(kit, /wa\\\.me\|whatsapp\\\.com/);
  assert.match(kit, /Concept build by Marketlube\./);
  const cfg = readFileSync(path.join(ROOT, "next.config.ts"), "utf8");
  assert.match(cfg, /source: "\/demos\/:path\*", headers: \[\{ key: "X-Robots-Tag", value: "noindex, nofollow" \}\]/);
  assert.match(cfg, /source: "\/projects\/:slug\(\[a-z0-9-\]\+\)\/live", headers: \[\{ key: "X-Robots-Tag", value: "noindex, nofollow" \}\]/);
  assert.match(cfg, /source: "\/projects\/:slug\(\[a-z0-9-\]\+\)\/live", destination: "\/demos\/:slug\/index\.html"/);
  assert.doesNotMatch(cfg, /source: "\/projects", destination: "\/work"/, "the old /projects redirect is gone");
});

test("no concept build is client proof anywhere", () => {
  const slugs = new Set(conceptBuilds.map((c) => c.slug));
  const brands = new Set(conceptBuilds.map((c) => c.brand.toLowerCase()));
  for (const cs of caseStudies) assert.ok(!slugs.has(cs.slug) && !brands.has(String(cs.name).toLowerCase()), `case study ${cs.slug}`);
  for (const p of realProjects) assert.ok(!slugs.has(p.slug) && !brands.has(String(p.client).toLowerCase()), `real project ${p.slug}`);
});

test("the six Gulf country pages pass their substance gate and say the team is in Calicut", () => {
  assert.deepEqual(
    gccWebPages.map((g) => g.slug),
    ["dubai", "saudi-arabia", "qatar", "kuwait", "bahrain", "oman"].map((k) => `website-development-company-${k}`),
  );
  const builds = new Set(conceptBuilds.map((c) => c.slug));
  for (const g of gccWebPages) {
    assert.ok(G.gccWebPageIndexable(g), `${g.slug}: the gate holds`);
    assert.match(g.summary, /Calicut/, `${g.slug}: the summary says where the team is`);
    assert.ok(g.title.length <= 60, `${g.slug}: title ${g.title.length}`);
    assert.doesNotMatch(g.title, /\bin (?:Dubai|Riyadh|Doha|Kuwait|Manama|Muscat|Saudi|Qatar|Bahrain|Oman)\b/, `${g.slug}: the title never claims an office ("for", not "in")`);
    for (const s of g.concepts) assert.ok(builds.has(s), `${g.slug}: concept ${s} exists`);
    for (const n of g.needs) if (n.source) assert.match(n.source.url, /^https:\/\//, `${g.slug}: ${n.title} source`);
    assert.deepEqual([...g.prices], ["web-site", "web-nextjs", "care-web"], `${g.slug}: the web rows from prices.ts`);
  }
});
