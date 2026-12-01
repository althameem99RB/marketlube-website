/**
 * The category portfolios (src/content/portfolios, drawn by src/components/portfolio; founder, 1 Dec 2026):
 *   node --experimental-strip-types --test scripts/portfolios.test.mjs
 * Every definition resolves (each film is one the site publishes, each capture exists), every picture and film
 * file is on disk, the copy keeps the house rules (no em dashes, never "studio", title and description lengths),
 * and each portfolio has its route, its routes.json line, its SEO-KEYWORDS row and its share card.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

if (!process.features.typescript) {
  const run = spawnSync(
    process.execPath,
    ["--experimental-strip-types", "--no-warnings", ...process.execArgv, fileURLToPath(import.meta.url), ...process.argv.slice(2)],
    { stdio: "inherit" },
  );
  process.exit(run.status ?? 1);
}

const { SRC } = await import("./lib/ts-hooks.mjs");
const ROOT = path.resolve(SRC, "..");
const { portfolios } = await import(pathToFileURL(SRC + "content/portfolios/index.ts").href);
const { portfolioData } = await import(pathToFileURL(SRC + "components/portfolio/data.ts").href);
const { slideOrder } = await import(pathToFileURL(SRC + "components/portfolio/types.ts").href);

const onDisk = (src) => fs.existsSync(path.join(ROOT, "public", src.split("?")[0]));
const routes = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts/routes.json"), "utf8"));
const keywords = fs.readFileSync(path.join(ROOT, "docs/SEO-KEYWORDS.md"), "utf8");

/** Every string in a definition, with where it sits */
function strings(o, at = "", out = []) {
  if (typeof o === "string") out.push([at, o]);
  else if (Array.isArray(o)) o.forEach((x, i) => strings(x, `${at}[${i}]`, out));
  else if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) strings(v, at ? `${at}.${k}` : k, out);
  return out;
}

test("there are portfolios, each with its own slug", () => {
  assert.ok(portfolios.length >= 1);
  assert.equal(new Set(portfolios.map((p) => p.slug)).size, portfolios.length);
  for (const p of portfolios) assert.match(p.slug, /^[a-z0-9-]+-portfolio$/, p.slug);
});

for (const def of portfolios) {
  test(`${def.slug}: the definition resolves and every file is on disk`, () => {
    const d = portfolioData(def);
    assert.ok(d.projects.length >= 3, "at least three projects");
    assert.equal(new Set(d.projects.map((p) => p.id)).size, d.projects.length, "project ids are unique");
    for (const p of d.projects) {
      const m = p.media;
      if (m.kind === "pages") {
        assert.ok(m.pages.length >= 1, `${p.id}: pages`);
        for (const x of m.pages) assert.ok(onDisk(x.src), `${p.id}: missing ${x.src}`);
        for (const x of m.pages) assert.ok(x.alt.trim().length > 8, `${p.id}: alt for ${x.src}`);
      } else if (m.kind === "grid") {
        for (const x of m.images) assert.ok(onDisk(x.src), `${p.id}: missing ${x.src}`);
        for (const x of m.images) assert.ok(x.alt.trim().length > 8, `${p.id}: alt for ${x.src}`);
      } else if (m.kind === "films") {
        assert.ok(m.films.length >= 1 && m.films.length <= 5, `${p.id}: one to five films`);
        for (const f of m.films) {
          assert.ok(onDisk(f.poster), `${p.id}: missing poster ${f.poster}`);
          if (f.preview) assert.ok(onDisk(f.preview), `${p.id}: missing preview ${f.preview}`);
          assert.ok(onDisk(f.item.src), `${p.id}: missing film ${f.item.src}`);
          assert.ok(f.ratio > 0.4 && f.ratio < 2, `${p.id}: ratio of ${f.id}`);
        }
      } else if (m.kind === "site") {
        assert.ok(onDisk(m.frames.poster.d) && onDisk(m.frames.poster.m), `${p.id}: the capture's first screens`);
        assert.ok(m.frames.desktop && m.frames.mobile, `${p.id}: both frames`);
      }
      for (const l of p.links ?? []) {
        if (l.external) assert.match(l.href, /^https:\/\//, `${p.id}: ${l.href}`);
        else assert.ok(l.href.startsWith("/"), `${p.id}: ${l.href}`);
      }
    }
    for (const t of d.wall) if ("src" in t) assert.ok(onDisk(t.src), `wall: missing ${t.src}`);
    assert.ok(d.wall.filter((t) => "src" in t).length >= 8, "the wall has at least eight pictures");
    for (const x of def.proof?.items ?? []) assert.ok(onDisk(x.src), `proof: missing ${x.src}`);
    const ids = new Set(def.projects.map((p) => p.id));
    for (const c of def.clients.names) if (c.to) assert.ok(ids.has(c.to), `client tile "${c.name}" points at a project (${c.to})`);
    assert.equal(slideOrder(d).total, 4 + d.projects.length + (def.results ? 1 : 0) + (def.proof ? 1 : 0) + 2);
  });

  test(`${def.slug}: copy rules`, () => {
    assert.ok(def.title.length <= 47, `title ${def.title.length} chars (max 47 before " | Marketlube")`);
    assert.ok(!/\bbest\b/i.test(def.title), "no 'best' in the title");
    assert.ok(def.description.length >= 140 && def.description.length <= 160, `description ${def.description.length} chars (140 to 160)`);
    assert.equal(def.services.items.length, 6, "six service tiles");
    assert.equal(def.process.steps.length, 5, "five steps");
    assert.equal(def.intro.stats.length, 3);
    if (def.results) assert.equal(def.results.cards.length, 3, "three result cards");
    assert.ok(def.contact.price || def.contact.points?.length, "a price or points on the closing card");
    for (const [at, s] of strings(def)) {
      // an en dash only inside a number range ("1–28 Sep"), never as punctuation; never an em dash
      assert.ok(!/—/.test(s), `em dash at ${at}: ${s}`);
      assert.ok(!/–/.test(s.replace(/\d–\d/g, "")), `en dash as punctuation at ${at}: ${s}`);
      assert.ok(!/\bstudios?\b/i.test(s) || /Navex Design Studio/.test(s), `"studio" at ${at}: ${s}`);
      assert.ok(!/free consultation/i.test(s), `"free consultation" at ${at}`);
      assert.ok(!/@gmail/i.test(s), `a Gmail address at ${at}`);
    }
    for (const p of def.projects) {
      assert.ok(p.result || p.highlights?.length || p.fine, `${p.id}: a result, highlights or a note under the details`);
      assert.ok(p.line.length <= 190, `${p.id}: line is ${p.line.length} chars (max 190, it sits in a narrow block)`);
    }
  });

  test(`${def.slug}: route, registry rows and share card`, () => {
    assert.ok(fs.existsSync(path.join(ROOT, "src/app", def.slug, "page.tsx")), "src/app/<slug>/page.tsx");
    assert.ok(routes.includes(`/${def.slug}`), "scripts/routes.json");
    const row = keywords.split("\n").find((l) => l.startsWith(`| \`/${def.slug}\` |`));
    assert.ok(row, "a row in docs/SEO-KEYWORDS.md");
    assert.ok(row.includes(`| ${def.title} |`), "the row's title is the page's title");
    assert.ok(onDisk(`/portfolios/og/${def.slug}.jpg`), "public/portfolios/og/<slug>.jpg (scripts/agent-tools/portfolio-og.mjs)");
  });
}
