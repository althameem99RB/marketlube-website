/**
 * Work-slider data rules (src/lib/work-slides.ts, docs/progress/work-slider-spec.md 2.10):
 *   node --experimental-strip-types --test scripts/work-slides.test.mjs
 * Live mode (what marketlube.in shows): VERCEL_ENV=production, NOINDEX unset.
 *   VERCEL_ENV=production node --experimental-strip-types --test scripts/work-slides.test.mjs
 * Plain `node scripts/work-slides.test.mjs` works too: without type stripping (Node 22 has it
 * behind the flag), the file runs itself again with the flag and exits with that run's code.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { pathToFileURL, fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import path from "node:path";

if (!process.features.typescript) {
  const run = spawnSync(
    process.execPath,
    ["--experimental-strip-types", "--no-warnings", ...process.execArgv, fileURLToPath(import.meta.url), ...process.argv.slice(2)],
    { stdio: "inherit" },
  );
  process.exit(run.status ?? 1);
}

// The app's module resolution ("@/..." to src/, extensionless siblings) and JSON imports: scripts/lib/ts-hooks.mjs
const { SRC } = await import("./lib/ts-hooks.mjs");

const W = await import(pathToFileURL(SRC + "lib/work-slides.ts").href);
const { projects } = await import(pathToFileURL(SRC + "content/projects.ts").href);
// HSC's six screens show its WooCommerce store, not our build (founder, 7 Oct 2026), Tejori's two stat posts carry its own claims, and
// Drillshore's Instagram capture is its own profile (DS-4, 8 Oct 2026): never in a slider
const { EXCLUDED_KEYS } = { EXCLUDED_KEYS: ["performanceDash", "brandingKV", "videoKV", "woodux", "accoundingsDashAlt", "proteinMobileAlt", "hscHome", "hscHomeLong", "hscHomeMobile", "hscProduct", "hscProductMobile", "hscCollection", "furnixrHomeLong", "bosqFilmGrey", "tejoriFlakeStat", "tejoriOilStats", "drillshoreIgReels"] };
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

test("pictures of a client's own site (clientSitePictures) are never a slide; its cards' block has a label and a colour", () => {
  const own = projects.filter((p) => p.clientSitePictures);
  assert.ok(own.some((p) => p.slug === "healthy-sugar-company-ecommerce"), "HSC's WooCommerce store is not our build (founder, 7 Oct 2026)");
  for (const p of own) {
    for (const a of [p.cover, ...p.gallery]) {
      if (a.type === "media") assert.ok(!lib.some((s) => s.mediaKey === a.key || s.id === `p:${a.key}`), `${p.slug}: ${a.key} is a slide`);
    }
    assert.ok(p.clientSitePictures.label?.trim(), `${p.slug}: no label for its block`);
    assert.match(p.accent, /^#[0-9a-f]{6}$/i, `${p.slug}: accent`);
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

test("4:5 frames (the phone sheet's Recent work): portrait and square work first, the head kept", () => {
  const f = W.frameFriendly([{ ratio: 1.6 }, { ratio: 1.6 }, { ratio: 0.8 }, { ratio: 1 }, { ratio: 1.5 }], 5);
  assert.deepEqual(f.map((x) => x.ratio), [1.6, 0.8, 1]);
});

test("menu sliders: the feed's head first, fresh clients before any repeats, one client never fills it", async () => {
  // navPick: every fresh client's first piece, then each one's second, then older clients and the rest by turns
  const p = (id, client, added) => ({ id, client, added });
  const old = "2024-01-01";
  const list = [p("a1", "A", DAY), p("a2", "A", DAY), p("a3", "A", DAY), p("b1", "B", DAY), p("o1", "Old", old), p("o2", "Old", old), p("u1", undefined, old)];
  assert.deepEqual(W.navPick(list, 8, DAY).map((s) => s.id), ["a1", "b1", "a2", "o1", "u1", "a3", "o2"]);
  // three: a1, b1, a2 would loop a2 back onto a1, so the next piece with another client ends it
  assert.deepEqual(W.navPick(list, 3, DAY).map((s) => s.id), ["a1", "b1", "o1"]);
  const { services } = await import(pathToFileURL(SRC + "content/services.ts").href);
  const n = W.navPreviews(services.filter((s) => s.indexable !== false).map((s) => s.slug), DAY);
  const feed = (k, slug) => W.slides({ [k]: [slug], exclude: W.hiddenIds() }, { salt: `menu:${slug}`, head: 1, max: 99, perClient: W.NAV_MAX }, DAY);
  for (const k of ["services", "industries"]) {
    for (const [slug, v] of Object.entries(n[k])) {
      if (!Array.isArray(v)) continue;
      const rows = v.map((i) => n.slides[i]);
      const pool = feed(k, slug);
      const picked = rows.map((r) => pool.find((s) => W.toClient(s).src === r[0]));
      assert.ok(picked.every(Boolean), `${slug}: a piece outside its feed`);
      const same = (a, b) => (a.client && b.client ? W.sameClient(a.client, b.client) : a.id === b.id);
      // the head stays first (a row change shows the feed's own lead); only when nothing in the feed is
      // fresh and one client (as the menu names it) holds most of it, that client's first piece opens, so
      // the others' pieces stand between its pieces (real estate opens on Hiline)
      const who = (s) => s.client ?? s.title;
      const sameWho = (a, b) => (who(a) && who(b) ? W.sameClient(who(a), who(b)) : a.id === b.id);
      const top = pool.find((s) => 2 * pool.filter((x) => sameWho(x, s)).length > pool.length);
      const lead = top && !pool.some((s) => W.daysBetween(s.added, DAY) <= W.FRESH_DAYS) ? top : pool[0];
      assert.equal(rows[0][0], W.toClient(lead).src, `${slug} opens on ${rows[0][1]}`);
      // as many pieces as the item has, up to 8; fewer only where all that is left is the last piece's
      // client or the first piece's (the slider loops), which would show back to back (it ends instead)
      if (v.length !== Math.min(W.NAV_MAX, pool.length)) {
        const left = pool.filter((s) => !picked.includes(s));
        const ok = left.every((s) => sameWho(s, picked.at(-1)) || sameWho(s, picked[0]));
        assert.ok(v.length < W.NAV_MAX && ok, `${slug}: ${v.length} of ${pool.length}`);
      }
      // every fresh client shows before any client shows twice; with two clients or more, one never fills it
      const distinct = (list) => list.filter((s, i) => !list.slice(0, i).some((x) => same(x, s)));
      const firstRepeat = picked.findIndex((s, i) => picked.slice(0, i).some((x) => same(x, s)));
      const head = firstRepeat < 0 ? picked : picked.slice(0, firstRepeat);
      const freshClients = distinct(pool.filter((s) => W.daysBetween(s.added, DAY) <= W.FRESH_DAYS));
      if (freshClients.length <= W.NAV_MAX) for (const c of freshClients) assert.ok(head.some((s) => same(s, c)), `${slug}: ${c.client ?? c.id} only after a repeat`);
      if (distinct(pool).length >= 2) assert.ok(distinct(picked).length >= 2, `${slug}: one client fills it`);
    }
  }
});

test("menu sliders: never one client twice in a row while another client still has a piece", () => {
  const p = (id, client, added) => ({ id, client, added });
  const old = "2024-01-01";
  const ids = (list, n = 8) => W.navPick(list, n, DAY).map((s) => s.id);
  // a fresh client's second piece would follow its first: the older client comes between them
  assert.deepEqual(ids([p("h1", "H", DAY), p("h2", "H", DAY), p("b1", "B", old), p("c1", "C", old)]), ["h1", "b1", "h2", "c1"]);
  // the slider loops, so with one other piece the second would meet the first at the loop: two pieces
  assert.deepEqual(ids([p("h1", "H", DAY), p("h2", "H", DAY), p("b1", "B", old)]), ["h1", "b1"]);
  // nothing fresh, one client holding most of it: that client opens, so the others stand between its pieces
  assert.deepEqual(ids([p("b1", "B", old), p("h1", "H", old), p("h2", "H", old), p("h3", "H", old), p("c1", "C", old)]), ["h1", "b1", "h2", "c1"]);
  assert.deepEqual(ids([p("b1", "B", old), p("h1", "H", old), p("h2", "H", old)]), ["h1", "b1"]);
  // only the last piece's client left: the slider ends rather than show it back to back, and a last
  // piece of the first piece's client goes too (it would follow its own client at the loop)
  const tail = [p("y1", "Y", DAY), p("w1", "W", DAY), p("y2", "Y", DAY), p("y3", "Y", DAY), p("y4", "Y", DAY)];
  assert.deepEqual(ids(tail), ["y1", "w1"]);
  // one client only: all its pieces (its work is all there is)
  assert.deepEqual(ids([p("m1", "M", old), p("m2", "M", old), p("m3", "M", old)]), ["m1", "m2", "m3"]);
  // a last piece of the first piece's client moves back between two other clients, after every
  // fresh client's first piece; with no such place, the next piece with another client ends it
  assert.deepEqual(ids([p("a1", "A", DAY), p("b1", "B", DAY), p("a2", "A", DAY), p("c1", "C", old), p("d1", "D", old), p("a3", "A", DAY)]), ["a1", "b1", "a2", "c1", "a3", "d1"]);
  assert.deepEqual(ids([p("a1", "A", DAY), p("b1", "B", DAY), p("c1", "C", DAY), p("a2", "A", DAY), p("b2", "B", DAY)], 4), ["a1", "b1", "c1", "b2"]);
  // one client holding most of the work: the others' three pieces stand between three of its pieces
  const many = [p("y1", "Y", DAY), p("y2", "Y", DAY), p("y3", "Y", DAY), p("y4", "Y", DAY), p("w1", "W", DAY), p("w2", "W", DAY), p("k1", "K", old)];
  assert.deepEqual(ids(many, 7), ["y1", "w1", "y2", "w2", "y3", "k1"]);
});

test("menu sliders loop: no two neighbours share a client, the last piece and the first included (92 days)", async () => {
  // MegaMenu steps (j + 1) % n, so the first piece follows the last; every day's rotation, both menus
  // and the idle sliders, from the reference day until all of today's fresh work has aged out
  const { services } = await import(pathToFileURL(SRC + "content/services.ts").href);
  const slugs = services.filter((s) => s.indexable !== false).map((s) => s.slug);
  const same = (a, b) => a === b || W.sameClient(a, b);
  let mixed = 0;
  for (let d = 0; d < 92; d++) {
    const day = new Date(Date.parse(`${DAY}T00:00:00Z`) + d * 864e5).toISOString().slice(0, 10);
    const n = W.navPreviews(slugs, day);
    const sliders = [
      ...["services", "industries"].flatMap((k) => Object.entries(n[k]).map(([slug, v]) => [`${k} ${slug}`, v])),
      ...["services", "industries"].map((k) => [`idle ${k}`, n.idle[k]]),
    ];
    for (const [name, v] of sliders) {
      if (!Array.isArray(v)) continue;
      // the client as the menu names it (an unnamed piece: its own name)
      const who = v.map((i) => n.slides[i][1]);
      if (!who.some((c) => !same(c, who[0]))) continue; // one client: its work is all there is
      mixed++;
      const at = who.findIndex((c, i) => same(c, who[(i + 1) % who.length]));
      assert.equal(at, -1, `${day} ${name}: ${who.join(" | ")} (${at === who.length - 1 ? "the loop" : `at ${at + 1}`})`);
    }
  }
  assert.ok(mixed > 92 * 15, `${mixed} sliders with two clients or more`);
});

test("Google results (ranking proof crops) feed SEO only, as the client's Google result", () => {
  const serp = lib.filter((s) => /\/serp-[a-z0-9-]+\.webp$/.test(s.src));
  assert.ok(serp.length >= 5, `${serp.length} Google results`);
  for (const s of serp) {
    assert.equal(s.craft, "seo", s.id);
    assert.equal(s.words, "Google result", s.id);
    assert.deepEqual(s.services, ["seo"], s.id);
    assert.match(s.label, / · Google result$/, s.label);
    assert.ok(/^Google results for/.test(s.alt), s.alt);
  }
  const feed = W.serviceSlides("seo", { salt: "t", head: 3, max: 99, perClient: 99 }, undefined, undefined, DAY);
  assert.ok(feed.filter((s) => s.words === "Google result").length >= 5, "SEO feed carries the Google results");
});

test("the process story's Discover and Strategise (3 Oct 2026): real pieces, labelled for what they are, outside the library", async () => {
  const { brandStudies } = await import(pathToFileURL(SRC + "content/brand-studies.ts").href);
  const ids = new Set(lib.map((s) => s.id));
  const checks = W.checkSlides();
  assert.ok(checks.filter((s) => s.words === "Google result").length >= 6, `${checks.length} checks`);
  assert.ok(checks.some((s) => s.words === "Meta Ad Library"), "a Meta Ad Library lookup");
  for (const s of checks) {
    assert.ok(s.src.startsWith("/case-studies/") && !/unsplash/.test(s.src), s.src);
    assert.match(s.label, / · (Google result|Meta Ad Library)$/, s.label);
    assert.ok(s.alt && s.client && !ids.has(s.id), s.id);
  }
  const plans = W.planSlides();
  assert.ok(plans.length >= 5, `${plans.length} plan pages`);
  for (const s of plans) {
    assert.match(s.label, / · (logo concept|logo construction|brand architecture)$/, s.label);
    const study = brandStudies.find((b) => s.src.includes(`/branding/${b.slug}/`));
    assert.ok(study && !study.proposal && !study.noindex, `${s.src}: never the proposal or a noindex book`);
    const page = study.pages.find((p) => p.src === s.src);
    assert.ok(page && !page.hide && page.role !== "application" && page.role !== "photo", `${s.src}: never a mockup or a photo`);
    assert.ok(!ids.has(s.id), s.id);
  }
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
  assert.ok(list.every((c) => !["furnixr"].includes(c.slug)), "a store in the websites feed");
  const stores = W.sites({ kind: "store", salt: "stores", max: 8 });
  assert.ok(stores.every((c) => ["furnixr"].includes(c.slug)));
  assert.equal(W.siteLabel(W.captureFor({ caseStudy: "skymark-education" })), "Skymark Education · website design");
  assert.equal(W.captureFor({ project: "furnixr-ecommerce" })?.slug, "furnixr");
  // HSC's WooCommerce store is not our build (founder, 7 Oct 2026): no capture of it, anywhere
  assert.equal(W.captureFor({ project: "healthy-sugar-company-ecommerce" }), undefined);
  assert.ok(W.sites({ salt: "t", max: 99 }).every((c) => c.slug !== "healthy-sugar"), "HSC's store as a site we built");
});

test("a page capture (a ranking guide) is pageCapture()'s alone: never in sites() or captureFor()", () => {
  const all = W.sites({ salt: "t", max: 99 });
  assert.ok(all.every((c) => !c.page), "a page capture in sites()");
  // Clarix's own home page stays the study's capture everywhere else
  assert.equal(W.captureFor({ caseStudy: "clarix" })?.slug, "clarix");
  const guide = W.pageCapture({ caseStudy: "clarix", page: "/blog/clarix-kerala-best-bca-trivandrum" });
  assert.equal(guide?.slug, "clarix-bca-trivandrum");
  assert.equal(W.pageCapture({ caseStudy: "xale", page: "/blog/clarix-kerala-best-bca-trivandrum" }), undefined);
});

test("nav previews: word blocks where there is no work, at most 8 slides an item, no piece twice", async () => {
  const n = W.navPreviews(["performance-marketing", "branding", "it-support", "ai-video-production"], DAY);
  assert.ok(!Array.isArray(n.services["it-support"]), "IT support should be a word block");
  assert.ok(Array.isArray(n.services.branding) && n.services.branding.length <= W.NAV_MAX);
  assert.equal(new Set(n.slides.map((s) => s[0])).size, n.slides.length);
  // four items plus both idle sliders
  assert.ok(JSON.stringify(n).length < 12000, `nav payload ${JSON.stringify(n).length} bytes`);
  const { services } = await import(pathToFileURL(SRC + "content/services.ts").href);
  const full = W.navPreviews(services.filter((s) => s.indexable !== false).map((s) => s.slug), DAY);
  // /nav-previews.json, fetched once on the first menu intent (never in a page's HTML): about 4 KB gzip
  assert.ok(JSON.stringify(full).length < 16384, `full nav payload ${JSON.stringify(full).length} bytes`);
  for (const block of [...Object.values(full.services), ...Object.values(full.industries)]) {
    if (Array.isArray(block)) {
      assert.ok(block.length <= W.NAV_MAX && new Set(block).size === block.length, `slider ${block.join(",")}`);
      assert.equal(new Set(block.map((i) => full.slides[i][0])).size, block.length, "an image twice in one slider");
    }
  }
  // each menu's idle slider (no row lit): recent work, one piece per client
  for (const k of ["services", "industries"]) {
    const idle = full.idle[k];
    assert.ok(idle.length >= 4 && idle.length <= W.NAV_MAX, `idle ${k}: ${idle.length}`);
    assert.equal(new Set(idle.map((i) => full.slides[i][1])).size, idle.length, `idle ${k}: a client twice`);
  }
  for (const k of ["healthcare", "jewellery"]) assert.ok(!Array.isArray(n.industries[k]), k);
  // beauty and wellness has real work since Tejori's Instagram designs (7 Oct 2026): its row shows them
  assert.ok(Array.isArray(n.industries["beauty-wellness"]), "beauty-wellness: Tejori's posts");
  // a word block's caption is one line in the mega preview (13 px type in a 264 px box, nowrap):
  // 38 characters at most, or it ends in an ellipsis (it-support read "…for teams i…")
  for (const block of [...Object.values(full.services), ...Object.values(full.industries)]) {
    if (!Array.isArray(block)) assert.ok(block.cat.length <= 38, `menu caption "${block.cat}" (${block.cat.length} characters)`);
  }
});

test("G27c: the Branch Accounts dashboard never fills in for a Gulf feed; the India feeds that show it today keep it", () => {
  const branchAccounts = (s) => s.mediaKey === "accoundingsDash";
  assert.ok(lib.some(branchAccounts), "it is still in the library (its Kerala and unmarketed feeds, as live today)");
  // every piece a Gulf card of these services could reach, on 60 days: the Dubai page's UI/UX card (push 25) relayed it
  for (let i = 0; i < 60; i++) {
    const day = new Date(Date.UTC(2026, 9, 10 + i)).toISOString().slice(0, 10);
    for (const slug of ["ui-ux-design", "crm-development", "custom-software-development"]) {
      const gulf = W.serviceSlides(slug, { salt: `loc:digital-marketing-agency-dubai:${slug}`, head: 1, max: 999, perClient: 999 }, new Set(), "gulf", day);
      assert.ok(gulf.length > 0, `${day}: the Gulf ${slug} feed is empty`);
      assert.ok(!gulf.some(branchAccounts), `${day}: the Gulf ${slug} feed fills in with the Branch Accounts dashboard`);
    }
  }
  const india = W.slides({ services: ["crm-development"], market: "india" }, { salt: "loc:digital-marketing-agency-kerala:crm-development", head: 1, max: 999, perClient: 999 }, DAY);
  assert.ok(india.some(branchAccounts), "the Kerala page's CRM card keeps it");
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
  // two weeks after the launch day: the founder adds one project (kursiiHighway is a real key no gallery uses).
  // Not 7 Oct 2026: Tejori, a real project, went on the site that day, so the fixture would share the lead
  // with it; by 14 Oct Tejori is past NEW_DAYS and the fixture is the only brand-new work. Moved to 14 Nov on
  // 27 Oct 2026: Tagus Global's films (26 and 27 Oct) are brand-new work on any day before then. Moved to 20 Nov on
  // 12 Nov 2026: Tagus's "From Saudi Arabia, to the world" (dated 12 Nov) is brand-new work until 15 Nov (NEW_DAYS 3)
  const LATER = "2026-11-20";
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
    const later = F.slides({ services: ["branding"] }, { salt: "svc:branding", head: 1, max: 30, perClient: 3 }, "2026-12-04");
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
