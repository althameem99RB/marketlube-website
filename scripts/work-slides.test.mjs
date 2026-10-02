/**
 * Work-slider data rules (src/lib/work-slides.ts, docs/progress/work-slider-spec.md 2.10):
 *   node --experimental-strip-types --test scripts/work-slides.test.mjs
 * Live mode (what marketlube.in shows): VERCEL_ENV=production, NOINDEX unset.
 *   VERCEL_ENV=production node --experimental-strip-types --test scripts/work-slides.test.mjs
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { register } from "node:module";
import { pathToFileURL } from "node:url";
import path from "node:path";

const SRC = path.resolve(import.meta.dirname, "../src") + "/";
// The app resolves "@/..." to src/ and imports siblings without an extension (bundler resolution)
register(
  "data:text/javascript," +
    encodeURIComponent(`
      import fs from "node:fs";
      import { pathToFileURL, fileURLToPath } from "node:url";
      const SRC = ${JSON.stringify(SRC)};
      const find = (base) => [base + ".ts", base + ".tsx", base + "/index.ts", base].find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
      export async function resolve(s, c, next) {
        if (s.startsWith("@/")) {
          const hit = find(SRC + s.slice(2));
          if (hit) return { url: pathToFileURL(hit).href, shortCircuit: true };
        }
        if (s.startsWith(".") && !/\\.[cm]?[jt]sx?$/.test(s) && c.parentURL?.startsWith("file:")) {
          const hit = find(fileURLToPath(new URL(s, c.parentURL)));
          if (hit) return { url: pathToFileURL(hit).href, shortCircuit: true };
        }
        return next(s, c);
      }
    `),
);

const W = await import(pathToFileURL(SRC + "lib/work-slides.ts").href);
const { projects } = await import(pathToFileURL(SRC + "content/projects.ts").href);
const { EXCLUDED_KEYS } = { EXCLUDED_KEYS: ["performanceDash", "brandingKV", "videoKV", "woodux", "accoundingsDashAlt", "proteinMobileAlt", "hscHomeLong", "furnixrHomeLong", "bosqFilmGrey"] };
const { ZAJEL_LINKABLE } = await import(pathToFileURL(SRC + "components/case-studies/linkable.ts").href);
const { IS_LIVE } = await import(pathToFileURL(SRC + "lib/env.ts").href);

const DAY = "2026-09-30";
const lib = W.library();
const all = W.slides({}, { salt: "cta", head: 3, max: 200, perClient: 99 }, DAY);

test("the library is real work only: no concept project, no stock, no excluded key", () => {
  const conceptKeys = new Set(
    projects.filter((p) => !p.real).flatMap((p) => [p.cover, ...p.gallery]).filter((a) => a.type === "media").map((a) => `p:${a.key}`),
  );
  assert.ok(lib.length > 100, `library has ${lib.length} slides`);
  for (const s of lib) {
    assert.ok(!s.src.includes("images.unsplash.com"), `stock photo ${s.id}`);
    assert.ok(!EXCLUDED_KEYS.some((k) => s.id === `p:${k}`), `excluded key ${s.id}`);
    if (s.source === "project") assert.ok(projects.some((p) => p.real && [p.cover, ...p.gallery].some((a) => a.type === "media" && `p:${a.key}` === s.id)), `not from a real project ${s.id}`);
    assert.ok(!conceptKeys.has(s.id) || lib.some((x) => x.id === s.id && x.source === "project"), `concept ${s.id}`);
  }
});

test("every slide has alt text, a label and a ratio", () => {
  for (const s of lib) {
    assert.ok(s.alt && s.alt.length > 3, `alt ${s.id}`);
    assert.ok(s.label && !/[—]/.test(s.label) && !/\s–\s/.test(s.label), `label ${s.id}: ${s.label}`);
    assert.ok(s.ratio > 0.2 && s.ratio < 6, `ratio ${s.id}`);
  }
});

test("ZAJEL follows its one switch: real screens and capture only where linkable, never stock or its address", () => {
  const own = lib.filter((s) => s.id.startsWith("c:zajel"));
  assert.equal(own.length > 0, ZAJEL_LINKABLE, "ZAJEL screens in the library");
  for (const s of own) {
    assert.ok(!/unsplash|pexels|stock/i.test(s.src), `stock ${s.src}`);
    assert.ok(!/vercel\.app/i.test(`${s.src} ${s.alt} ${s.label} ${s.href ?? ""}`), "preview address printed");
  }
  const caps = W.sites({ salt: "t", max: 20 });
  assert.equal(caps.some((c) => c.slug === "zajel"), ZAJEL_LINKABLE);
  assert.equal(Boolean(W.captureFor({ caseStudy: "zajel" })), ZAJEL_LINKABLE);
  for (const c of caps) if (c.gate === "zajel") assert.ok(!W.siteProps(c, "desktop").domain, "ZAJEL domain printed");
});

test("live mode: no concept, and no real work held back (founder, 1 Oct 2026)", { skip: !IS_LIVE }, () => {
  assert.ok(!projects.some((p) => !p.real));
  assert.ok(lib.some((s) => s.id === "p:furnixrHome"), "Furnixr's stills are missing from the live library");
  assert.ok(lib.some((s) => s.id === "f:lounge-chair-in-the-round"), "the lounge-chair film is missing from the live library");
});

test("perClient holds and no client runs twice in a row when avoidable", () => {
  for (const [salt, perClient] of [["cta", 2], ["recent", 1], ["about", 2]]) {
    const list = W.slides({}, { salt, head: 3, max: 24, perClient }, DAY);
    const n = new Map();
    for (const s of list) n.set(s.client ?? s.id, (n.get(s.client ?? s.id) ?? 0) + 1);
    for (const [k, v] of n) assert.ok(v <= perClient, `${salt}: ${k} ${v} > ${perClient}`);
    for (let i = 1; i < list.length; i++) if (list[i].client) assert.notEqual(list[i].client, list[i - 1].client, `${salt}: ${list[i].client} twice at ${i}`);
  }
});

test("the head is fresh and named", () => {
  for (const salt of ["cta", "create", "about", "x", "y", "z"]) {
    const list = W.slides({}, { salt, head: 3, max: 12, perClient: 2 }, DAY);
    for (const s of list.slice(0, 3)) {
      assert.ok(s.client, `${salt}: unnamed head ${s.id}`);
      assert.ok((Date.parse(DAY) - Date.parse(s.added)) / 864e5 <= W.FRESH_DAYS, `${salt}: stale head ${s.id} ${s.added}`);
    }
  }
});

test("the visible head shows different clients when the fresh tier has them", () => {
  for (const salt of ["cta", "about", "create", "rail"]) {
    const list = W.slides({}, { salt, head: 6, max: 12, perClient: 2 }, DAY);
    const clients = list.slice(0, 6).map((s) => s.client);
    assert.equal(new Set(clients).size, clients.length, `${salt}: ${clients.join(", ")}`);
  }
});

test("same day and salt give the same order; another day changes the tail", () => {
  const a = W.slides({}, { salt: "cta", head: 3, max: 16, perClient: 2 }, DAY).map((s) => s.id);
  const b = W.slides({}, { salt: "cta", head: 3, max: 16, perClient: 2 }, DAY).map((s) => s.id);
  assert.deepEqual(a, b);
  const days = ["2026-10-01", "2026-10-02", "2026-10-03"].map((d) => W.slides({}, { salt: "cta", head: 3, max: 16, perClient: 2 }, d).map((s) => s.id).slice(3).join());
  assert.ok(days.some((t) => t !== a.slice(3).join()), "the tail never changed");
});

test("every service feed holds only that service", () => {
  const svc = ["performance-marketing", "social-media-marketing", "seo", "branding", "packaging-design", "video-production", "ai-video-production", "web-development", "ecommerce-development", "ui-ux-design", "crm-development", "custom-software-development"];
  for (const slug of svc) {
    const list = W.slides({ services: [slug] }, { salt: `svc:${slug}`, head: 1, max: 12, perClient: 3 }, DAY);
    assert.ok(list.length > 0, `${slug} is empty`);
    for (const s of list) assert.ok(s.services.includes(slug), `${slug}: ${s.id}`);
  }
  // print is packaging design's print only: never branding (no identity claimed for Evergreen), performance or IT support
  const evergreen = lib.filter((s) => s.id === "p:evergreenBrochure")[0];
  assert.deepEqual(evergreen?.services.sort(), ["packaging-design"]);
  // a platform or portal never stands for a CRM (ZAJEL's customs portal, ReelsBuddy's boards)
  for (const s of W.slides({ services: ["crm-development"] }, { salt: "svc:crm", head: 1, max: 24, perClient: 6 }, DAY)) {
    assert.equal(s.craft, "crm", `crm-development: ${s.id} (${s.label})`);
  }
  // a site we only designed says so (Skymark: the build is not claimed)
  for (const s of lib.filter((x) => x.client === "Skymark Education" && x.craft === "website")) {
    assert.equal(s.label, "Skymark Education · website design", s.id);
  }
});

test("deal: every piece suits its cell, none twice, and cells side by side show different clients", () => {
  for (const [salt, perClient] of [["create", 2], ["x", 2], ["y", 2], ["z", 2]]) {
    const list = W.slides({ crafts: ["identity", "packaging", "print", "social", "video", "film3d"] }, { salt, head: 3, max: 18, perClient }, DAY);
    const cells = W.deal(list, ["wide", "square", "square"]);
    const [wide, a, b] = cells;
    const dealt = [...wide, ...a, ...b];
    assert.ok(dealt.length <= list.length && dealt.length >= list.length - 6, `${salt}: dealt ${dealt.length} of ${list.length}`);
    assert.equal(new Set(dealt.map((s) => s.id)).size, dealt.length, "a piece dealt twice");
    assert.ok(wide.every((s) => s.ratio >= 1.3), `${salt}: a portrait piece in the wide cell`);
    assert.ok([...a, ...b].every((s) => s.ratio > 0.72 && s.ratio < 1.9), `${salt}: a thin piece in a square cell`);
    // cells change one at a time: cell c's round r sits beside the others' rounds r and r - 1
    let clashes = 0;
    for (let c = 0; c < 3; c++)
      for (let r = 0; r < cells[c].length; r++)
        for (let o = 0; o < 3; o++)
          if (o !== c) for (const x of [cells[o][r - 1], cells[o][r]]) if (x?.client && x.client === cells[c][r].client) clashes++;
    assert.ok(clashes <= 2, `${salt}/${perClient}: ${clashes} side-by-side repeats`);
  }
});

test("recency: `updated` (a content edit) never makes old work new; the rotation moves one place a day", () => {
  // Hiline's 2024 website carries updated: "2026-09-30" (a content edit), so it must not be fresh
  const hiline = projects.find((p) => p.updated && p.real);
  if (hiline) {
    for (const s of lib.filter((x) => x.source === "project" && [hiline.cover, ...hiline.gallery].some((a) => a.type === "media" && `p:${a.key}` === x.id))) {
      // dated by the day it went on the site (`added`), else its year: never by the edit
      assert.equal(s.added, hiline.added ?? `${hiline.year}-07-01`, `${s.id} dated ${s.added}`);
      assert.notEqual(s.added, hiline.updated, `${s.id} dated by its content edit`);
    }
  }
  // every piece of a small fresh pool leads once over as many days as it has pieces
  const pool = Array.from({ length: 7 }, (_, i) => ({ id: `t${i}`, client: `C${i}`, craft: "website", added: "2026-09-20", source: "case", order: -i }));
  const leads = new Set();
  for (let d = 0; d < 7; d++) leads.add(W.orderSlides(pool, { salt: "proof:client", head: 1, max: 1, perClient: 1 }, `2026-10-${String(d + 1).padStart(2, "0")}`)[0].id);
  assert.equal(leads.size, 7, `only ${[...leads].join(", ")} led in a week`);
});

test("uniforms are identity, not packaging; menus give unnamed films their own name", () => {
  for (const s of lib.filter((x) => /\buniforms?\b/i.test(x.alt) && x.source === "brand")) assert.notEqual(s.craft, "packaging", s.id);
  const n = W.navPreviews(["ai-video-production"], DAY);
  for (const i of n.services["ai-video-production"]) {
    const [, title, cat] = n.slides[i];
    assert.notEqual(title, cat, `menu row "${title}" / "${cat}"`);
  }
  for (const r of W.recentWork(DAY)) assert.notEqual(r.title, r.cat);
});

test("4:5 frames: portrait and square work first, the head kept", () => {
  const n = W.navPreviews(["branding", "web-development"], DAY);
  for (const k of ["branding", "web-development"]) {
    const rows = n.services[k].map((i) => n.slides[i]);
    const later = rows.slice(1).map((r) => r[4]);
    const firstWide = later.findIndex((r) => r > 1.3);
    if (firstWide >= 0) assert.ok(later.slice(firstWide).every((r) => r > 1.3), `${k}: ${later.join(", ")}`);
  }
  const f = W.frameFriendly([{ ratio: 1.6 }, { ratio: 1.6 }, { ratio: 0.8 }, { ratio: 1 }, { ratio: 1.5 }], 5);
  assert.deepEqual(f.map((x) => x.ratio), [1.6, 0.8, 1]);
});

test("new work needs an `added` date (the content patch in work-slider-spec.md 2.9)", (t) => {
  const real = projects.filter((p) => p.real);
  const dated = real.filter((p) => typeof p.added === "string");
  if (!dated.length) {
    t.todo("Project has no `added` field yet: apply the content patch (src/content/types.ts, projects/real.ts, brand-studies.ts)");
    return;
  }
  for (const p of real) assert.match(String(p.added ?? ""), /^\d{4}-\d{2}-\d{2}$/, `${p.slug} has no ISO added date`);
});

test("sites and captures: newest first, one per site, labels", () => {
  const list = W.sites({ kind: "website", salt: "launch", max: 8 });
  assert.ok(list.length >= 5);
  assert.equal(new Set(list.map((c) => c.slug)).size, list.length);
  assert.ok(list.every((c) => !["healthy-sugar", "furnixr"].includes(c.slug)), "a store in the websites feed");
  const stores = W.sites({ kind: "store", salt: "stores", max: 8 });
  assert.ok(stores.every((c) => ["healthy-sugar", "furnixr"].includes(c.slug)));
  assert.equal(W.siteLabel(W.captureFor({ caseStudy: "skymark-education" })), "Skymark Education · website design");
  assert.equal(W.captureFor({ project: "healthy-sugar-company-ecommerce" })?.slug, "healthy-sugar");
});

test("nav previews: word blocks where there is no work, at most 5 slides, no duplicates", async () => {
  const n = W.navPreviews(["performance-marketing", "branding", "it-support", "ai-video-production"], DAY);
  assert.ok(!Array.isArray(n.services["it-support"]), "IT support should be a word block");
  assert.ok(Array.isArray(n.services.branding) && n.services.branding.length <= 5);
  assert.equal(new Set(n.slides.map((s) => s[0])).size, n.slides.length);
  assert.ok(JSON.stringify(n).length < 8000, `nav payload ${JSON.stringify(n).length} bytes`);
  const { services } = await import(pathToFileURL(SRC + "content/services.ts").href);
  const full = W.navPreviews(services.filter((s) => s.indexable !== false).map((s) => s.slug), DAY);
  assert.ok(JSON.stringify(full).length < 8192, `full nav payload ${JSON.stringify(full).length} bytes`);
  for (const k of ["healthcare", "jewellery", "beauty-wellness"]) assert.ok(!Array.isArray(n.industries[k]), k);
  // a word block's caption is one line in the mega preview (13 px type in a 264 px box, nowrap):
  // 38 characters at most, or it ends in an ellipsis (it-support read "…for teams i…")
  for (const block of [...Object.values(full.services), ...Object.values(full.industries)]) {
    if (!Array.isArray(block)) assert.ok(block.cat.length <= 38, `menu caption "${block.cat}" (${block.cat.length} characters)`);
  }
});

test("freshLead: tiles side by side open on different clients, never old work over a fresh lead", () => {
  const f = (client, added) => ({ client, added });
  const leads = new Set(["A"]);
  // a fresh alternative with a new client leads
  assert.equal(W.freshLead([f("A", "2026-09-29"), f("B", "2026-09-28")], new Set(leads), DAY)[0].client, "B");
  // only an old one: the fresh lead stays
  assert.equal(W.freshLead([f("A", "2026-09-29"), f("C", "2024-07-01")], new Set(leads), DAY)[0].client, "A");
  // an old lead may give way to anything
  assert.equal(W.freshLead([f("A", "2024-07-01"), f("C", "2024-07-01")], new Set(leads), DAY)[0].client, "C");
});

test("the feeds on every page never show ReelsBuddy (founder: no ReelsBuddy mention on the VONA or Skymark pages)", async () => {
  const { services } = await import(pathToFileURL(SRC + "content/services.ts").href);
  const rb = (t) => /reels ?buddy/i.test(t);
  const n = W.navPreviews(services.map((s) => s.slug), DAY);
  for (const row of n.slides) assert.ok(!rb(row.join(" ")), `menu preview ${row[1]}`);
  for (const w of W.recentWork(DAY)) assert.ok(!rb(`${w.title} ${w.href} ${w.alt}`), `recent work ${w.title}`);
  // the closing card's pool (CTABand): hiddenIds() leaves ReelsBuddy out; a page's own client too
  const hidden = W.hiddenIds(["Xale CRM"]);
  const pool = W.slides({ exclude: hidden }, { salt: "cta:t", head: 3, max: 200, perClient: 99 }, DAY);
  assert.ok(pool.length > 50);
  for (const s of pool) {
    assert.ok(!rb(`${s.label} ${s.href ?? ""}`), `card ${s.label}`);
    assert.ok(!/^Xale\b/.test(s.label), `own client ${s.label}`);
  }
  // one client however a source names it
  assert.ok(W.sameClient("Xale CRM", "Xale") && W.sameClient("Yesjay", "Yesjay Associates") && W.sameClient("Reels Buddy", "ReelsBuddy"));
  assert.ok(!W.sameClient("Clarix Education", "Xale") && !W.sameClient("Big Deals Realtors", "Bosq"));
});

test("a new real project appears first in its category and in `all` with no slider change", async () => {
  // a fixture copy of the content: one extra real project, added today, a real media key
  const { realProjects } = await import(pathToFileURL(SRC + "content/projects/real.ts").href);
  // a week after the launch day: the founder adds one project (kursiiHighway is a real key no gallery uses)
  const LATER = "2026-10-07";
  const fake = {
    ...realProjects[0],
    slug: "fixture-new-brand",
    title: "Fixture Brand",
    client: "Fixture Brand",
    category: "branding",
    categories: ["branding"],
    services: ["branding"],
    cover: { type: "media", key: "kursiiHighway" },
    gallery: [],
    featured: false,
    added: LATER,
  };
  // library() is memoised: rebuild it over the fixture in an isolated module instance
  const url = pathToFileURL(SRC + "lib/work-slides.ts").href + "?fixture";
  projects.push(fake);
  try {
    const F = await import(url);
    const ID = "p:kursiiHighway";
    const brand = F.slides({ services: ["branding"] }, { salt: "svc:branding", head: 1, max: 12, perClient: 3 }, LATER);
    assert.equal(brand[0]?.id, ID, `branding opens on ${brand[0]?.id}`);
    for (const salt of ["cta:Let's grow.", "about", "menu:branding", "create"]) {
      const list = F.slides(salt === "create" ? { crafts: ["identity", "packaging", "print", "social", "video", "film3d"] } : {}, { salt, head: 3, max: 16, perClient: 2 }, LATER);
      assert.equal(list[0]?.id, ID, `${salt} opens on ${list[0]?.id}`);
    }
    const s = F.library().find((x) => x.id === ID);
    assert.equal(s.label, "Fixture Brand · brand identity");
    assert.equal(s.href, "/work/fixture-new-brand");
    assert.deepEqual(s.services, ["branding"]);
    // it leaves the lead after NEW_DAYS and joins the rotating fresh tier
    const later = F.slides({ services: ["branding"] }, { salt: "svc:branding", head: 1, max: 30, perClient: 3 }, "2026-10-20");
    assert.ok(later.some((x) => x.id === ID), "gone from its feed after a fortnight");
    // no other feed changes: a web feed never shows it
    assert.ok(!F.slides({ services: ["web-development"] }, { salt: "w", head: 1, max: 30, perClient: 3 }, LATER).some((x) => x.id === ID));
  } finally {
    projects.pop();
  }
});

test("the pools are the size the 30 Sep 2026 reference run found", () => {
  const bySource = lib.reduce((a, s) => ((a[s.source] = (a[s.source] || 0) + 1), a), {});
  // films: all 15 on both builds (no film is held back, founder, 1 Oct 2026)
  assert.ok(bySource.brand >= 30 && bySource.film >= 15 && bySource.case >= 15 && bySource.project >= 70, JSON.stringify(bySource));
});

test("every piece the mega menu shows whole has its mat colour (scripts/agent-tools/nav-preview-colors.mjs)", async () => {
  const { WHOLE_OVER } = await import(pathToFileURL(SRC + "components/layout/navTypes.ts").href);
  const { packSrc } = await import(pathToFileURL(SRC + "components/work-slider/pack.ts").href);
  const mats = JSON.parse(fs.readFileSync(SRC + "components/layout/nav-preview-colors.json", "utf8")).colors;
  const missing = lib.filter((s) => Math.round(s.ratio * 100) / 100 > WHOLE_OVER && !(packSrc(s.src) in mats)).map((s) => s.id);
  assert.deepEqual(missing, [], "run: node --experimental-strip-types scripts/agent-tools/nav-preview-colors.mjs");
});
