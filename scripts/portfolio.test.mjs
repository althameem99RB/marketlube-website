/**
 * The portfolio list (src/lib/portfolio.ts, work plan 2.1 and 2.8 #1):
 *   node --experimental-strip-types --test scripts/portfolio.test.mjs
 * Live mode (what marketlube.in shows): VERCEL_ENV=production. Plain `node scripts/portfolio.test.mjs` works
 * too: without type stripping the file runs itself again with the flag.
 */
import test from "node:test";
import assert from "node:assert/strict";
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
const P = await import(pathToFileURL(SRC + "lib/portfolio.ts").href);
const { projects } = await import(pathToFileURL(SRC + "content/projects.ts").href);
const { caseStudies } = await import(pathToFileURL(SRC + "content/case-studies.ts").href);
const { brandStudies, brandStudyPath } = await import(pathToFileURL(SRC + "content/brand-studies.ts").href);
const { aiVideos, isLiveAiVideo } = await import(pathToFileURL(SRC + "content/ai-videos.ts").href);
const { linkableCaseStudies, isCaseStudyLinkable } = await import(pathToFileURL(SRC + "components/case-studies/linkable.ts").href);
const { services } = await import(pathToFileURL(SRC + "content/services.ts").href);
const { IS_LIVE } = await import(pathToFileURL(SRC + "lib/env.ts").href);

const entries = P.portfolioEntries();
const counted = P.countedEntries();
const real = projects.filter((p) => p.real);

/** "--count" prints this mode's count for the other mode's run to compare */
if (process.argv.includes("--count")) {
  console.log(`COUNT ${counted.length}`);
  process.exit(0);
}

test("one card per canonical page, and every page a card or folded into one", () => {
  const hrefs = entries.map((e) => e.href);
  assert.equal(new Set(hrefs).size, hrefs.length, `a page twice: ${hrefs.filter((h, i) => hrefs.indexOf(h) !== i)}`);
  assert.equal(new Set(entries.map((e) => e.id)).size, entries.length, "an id twice");
  for (const cs of linkableCaseStudies) assert.ok(hrefs.includes(`/case-studies/${cs.slug}`), `case study ${cs.slug} missing`);
  for (const cs of caseStudies.filter((c) => !isCaseStudyLinkable(c.slug))) assert.ok(!hrefs.includes(`/case-studies/${cs.slug}`), `${cs.slug} is not linkable on this build`);
  for (const b of brandStudies) assert.ok(hrefs.includes(brandStudyPath(b.slug)), `brand study ${b.slug} missing`);
  for (const p of real) {
    const own = entries.find((e) => e.id === `p:${p.slug}`);
    const host = entries.find((e) => e.folds.includes(p.slug));
    assert.ok(Boolean(own) !== Boolean(host), `${p.slug}: ${own ? "a card and folded" : "neither a card nor folded"}`);
    if (host) assert.equal(host.href, `/case-studies/${p.caseStudy ?? p.story}`, `${p.slug} folds into the wrong card`);
    if (own) assert.equal(own.href, `/work/${p.slug}`);
  }
  const live = aiVideos.filter((v) => isLiveAiVideo(v) && !v.placeholder);
  assert.equal(hrefs.includes("/ai-videos"), live.length > 0, "the AI films card");
  // nothing else: projects, case studies, brand studies and the films page only
  for (const e of entries) assert.match(e.href, /^\/(work\/[a-z0-9-]+|case-studies\/[a-z0-9-]+|case-studies\/branding\/[a-z0-9-]+|ai-videos)$/, e.href);
});

test("fold (D2): projects with no page of their own and the chapter pages show through their case study", () => {
  for (const p of real.filter((x) => x.caseStudy)) assert.ok(P.entryForProject(p.slug)?.kind === "case", `${p.slug} has no page: it must fold`);
  for (const p of real.filter((x) => x.story && isCaseStudyLinkable(x.story)))
    assert.equal(P.entryForProject(p.slug)?.kind, P.FOLD_STORY ? "case" : "project", `${p.slug}: FOLD_STORY is ${P.FOLD_STORY}`);
});

test("counted (D9): every real entry but the proposal, the same number on the live and review builds", () => {
  const unfolded = real.filter((p) => !P.entryForProject(p.slug)?.folds.includes(p.slug)).length;
  const books = brandStudies.filter((b) => !(b.proposal || b.noindex)).length;
  const films = entries.some((e) => e.kind === "films") ? 1 : 0;
  assert.equal(counted.length, unfolded + linkableCaseStudies.length + books + films, "counted = projects with a card + linkable case studies + brand books + the films card");
  for (const e of entries.filter((x) => x.proposal || !x.real)) assert.ok(!counted.includes(e), `${e.id} counted`);
  for (const e of counted) assert.ok(e.real && !e.proposal, `${e.id} counted`);
  // the other build
  const other = spawnSync(process.execPath, ["--experimental-strip-types", "--no-warnings", fileURLToPath(import.meta.url), "--count"], {
    env: { ...process.env, VERCEL_ENV: IS_LIVE ? "preview" : "production" },
    encoding: "utf8",
  });
  const n = Number(/COUNT (\d+)/.exec(other.stdout)?.[1]);
  assert.equal(n, counted.length, `the ${IS_LIVE ? "review" : "live"} build counts ${n}`);
});

test("the proposal (D6): Welt shown apart, labelled, never counted", () => {
  for (const b of brandStudies.filter((x) => x.proposal || x.noindex)) {
    const e = entries.find((x) => x.id === `b:${b.slug}`);
    assert.ok(e?.proposal && !e.counted, `${b.slug}`);
    assert.equal(e.label, b.kind);
  }
  assert.deepEqual(P.proposalEntries().map((e) => e.id), entries.filter((e) => e.proposal).map((e) => e.id));
});

test("chips (D3, D4, D5): from services through SERVICE_CHIP, folded projects add theirs, a related brand book takes Branding, Apps hidden while gated", () => {
  const gated = services.filter((s) => s.indexable === false).map((s) => s.slug);
  for (const e of entries) {
    assert.ok(e.chips.length > 0, `${e.id}: no chip`);
    assert.ok(e.chips.includes(e.primary), `${e.id}: primary ${e.primary} not among its chips`);
    if (gated.includes("app-development")) assert.ok(!e.chips.includes("apps"), `${e.id}: Apps while the app page is gated`);
    if (e.kind === "case") {
      const cs = caseStudies.find((c) => c.slug === e.slug);
      const book = brandStudies.find((b) => b.related?.href === e.href && !(b.proposal || b.noindex));
      const want = new Set([
        ...P.chipsOf(cs.services),
        ...e.folds.flatMap((s) => real.find((p) => p.slug === s).categories).filter(P.chipOpen),
      ]);
      if (book) for (const c of P.chipsOf(book.services)) want.delete(c);
      assert.deepEqual([...e.chips].sort(), [...want].sort(), `${e.id} chips`);
      assert.equal(e.label, "Case study");
      assert.ok(e.word?.big && e.word.color && e.word.ink, `${e.id}: no word tile`);
    }
    if (e.kind === "brand") assert.deepEqual([...e.chips].sort(), [...P.chipsOf(brandStudies.find((b) => b.slug === e.slug).services)].sort(), `${e.id} chips`);
  }
  // Clarix's branding is its brand book's (D3)
  const clarix = entries.find((e) => e.id === "c:clarix");
  if (clarix) assert.ok(!clarix.chips.includes("branding"), "Clarix's case card keeps Branding");
});

test("a case card's caption names what its cover pictures (cover.shows), one of its own chips", () => {
  for (const e of entries.filter((x) => x.kind === "case")) {
    const cs = caseStudies.find((c) => c.slug === e.slug);
    assert.ok(cs.cover.shows, `${e.id}: its cover doesn't say which discipline it shows (case-studies.ts cover.shows)`);
    assert.ok(e.chips.includes(cs.cover.shows), `${e.id}: cover.shows ${cs.cover.shows} is not one of its chips`);
    assert.equal(e.primary, cs.cover.shows, `${e.id}: captioned ${e.primary} over a picture of ${cs.cover.shows}`);
  }
});

test("the AI films card (D7): its numbers counted from ai-videos.ts, one card for the films page", () => {
  const card = entries.find((e) => e.kind === "films");
  if (!card) return;
  const live = aiVideos.filter((v) => isLiveAiVideo(v) && !v.placeholder);
  assert.equal(card.films.total, live.length);
  assert.equal(card.films.forClients, live.filter((v) => v.client).length);
  assert.deepEqual(card.films.clients, [...new Set(live.filter((v) => v.client).map((v) => v.client))]);
  // a film with no client is "Marketlube concept" on /ai-videos: the card's line names it, so the two numbers
  // account for every film the caption counts
  assert.equal(card.films.concepts, live.filter((v) => !v.client).length);
  assert.equal(card.films.forClients + card.films.concepts, card.films.total, "the films line leaves a film unaccounted for");
  assert.deepEqual(card.chips, ["video"]);
  assert.equal(card.industry, undefined, "the films card has no industry");
});

test("order (D8): newest first, no two neighbours on one primary chip or one client where avoidable, stable", () => {
  const again = P.orderEntries(entries.filter((e) => e.counted));
  assert.deepEqual(again.map((e) => e.id), counted.map((e) => e.id), "not stable");
  for (let i = 1; i < counted.length; i++) {
    const [a, b] = [counted[i - 1], counted[i]];
    if (a.client && b.client) assert.notEqual(a.client, b.client, `${a.id} then ${b.id}: one client twice`);
  }
  // newest first within the spread's look-ahead: nothing jumps more than five places ahead of a newer entry
  const byDate = [...counted].sort((a, b) => b.added.localeCompare(a.added));
  counted.forEach((e, i) => assert.ok(i - byDate.findIndex((x) => x.added === e.added) <= 5 + counted.filter((x) => x.added === e.added).length, `${e.id} far from its date`));
});

test("report: the counted grid", () => {
  const by = (k) => counted.filter((e) => e.kind === k).length;
  console.log(`# counted ${counted.length}: ${by("project")} projects, ${by("case")} case studies, ${by("brand")} brand books, ${by("films")} films card; proposals ${P.proposalEntries().length}`);
  const chips = {};
  for (const e of counted) for (const c of e.chips) chips[c] = (chips[c] ?? 0) + 1;
  console.log(`# chips ${JSON.stringify(chips)}`);
  console.log(`# order ${counted.map((e) => e.id.replace(/^[a-z]:/, "")).join(", ")}`);
});

/* ———————— step 4: the data fixes and the pictures ———————— */

const A = await import(pathToFileURL(SRC + "lib/portfolio-art.ts").href);
const W = await import(pathToFileURL(SRC + "lib/work-slides.ts").href);
const LS = await import(pathToFileURL(SRC + "lib/live-stills.ts").href);
const { media } = await import(pathToFileURL(SRC + "content/media.ts").href);
const { KEEP } = await import(pathToFileURL(SRC + "content/media-fit.ts").href);
const fs = await import("node:fs");
const path = await import("node:path");

test("D4: every project's chips agree with its services (a store may carry Websites without web development)", () => {
  for (const p of real) {
    const fromServices = new Set(P.chipsOf(p.services));
    for (const c of p.categories.filter(P.chipOpen)) {
      const storeException = c === "websites" && p.services.includes("ecommerce-development");
      assert.ok(fromServices.has(c) || storeException, `${p.slug}: the ${c} chip without its service`);
    }
    for (const c of fromServices) assert.ok(p.categories.includes(c), `${p.slug}: the service for ${c} without the chip`);
  }
});

test("pictures (D11): every card has a picture or a word tile for each of its chips; a case card never another discipline's picture", () => {
  const lib = W.library();
  for (const e of entries) {
    const art = A.entryArt(e);
    assert.ok(art.all.fit[0] >= 0 && art.all.fit[1] > art.all.fit[0], `${e.id}: no fit`);
    if (e.kind !== "case") {
      assert.deepEqual(Object.keys(art.for), [], `${e.id}: a ${e.kind} keeps its cover in every chip`);
      continue;
    }
    for (const chip of e.chips) {
      const pic = art.for[chip] ?? art.all;
      if (pic.art.type === "word") {
        assert.equal(pic.live, undefined, `${e.id} ${chip}: a word tile carries a living layer`);
        continue;
      }
      // the picture is one of the work library's pieces that shows this discipline
      const slide = lib.find((s) => s.src === pic.key && s.services.some((v) => P.SERVICE_CHIP[v] === chip));
      assert.ok(slide, `${e.id} ${chip}: ${pic.key} is not a picture of ${chip} work`);
    }
  }
});

test("pictures: never an excluded or client-site picture; every one drawn whole has a mat; every living layer is its own picture's", () => {
  const banned = new Set(
    projects
      .filter((p) => p.clientSitePictures)
      .flatMap((p) => [p.cover, ...p.gallery])
      .filter((a) => a.type === "media")
      .map((a) => media[a.key].path),
  );
  for (const e of entries) {
    const art = A.entryArt(e);
    for (const pic of [art.all, ...Object.values(art.for)]) {
      if (pic.art.type === "image" || pic.art.type === "poster") {
        assert.ok(![...banned].some((b) => pic.art.src.endsWith(b)), `${e.id}: ${pic.art.src} is a client's own site`);
        assert.ok(pic.mat && (pic.mat.l || pic.mat.t), `${e.id}: no mat for ${pic.key} (node scripts/agent-tools/mat-colors.mjs)`);
      }
      if (pic.live) {
        assert.equal(pic.art.type === "poster", false, `${e.id}: a living layer over a film's poster`);
        if (pic.art.type === "image") {
          const own = LS.liveStill(pic.art.src) ?? (e.kind === "case" && pic === art.all ? LS.liveImage(caseStudies.find((c) => c.slug === e.slug).cover) : undefined);
          assert.ok(own, `${e.id}: ${pic.key} carries a living layer that isn't its own`);
        }
      }
    }
  }
});

test("the AI films card's picture is a client's film (Selvi Furniture's, which has no other card), never the lounge-chair concept", () => {
  const card = entries.find((e) => e.kind === "films");
  if (!card) return;
  const pic = A.entryArt(card).all;
  assert.equal(pic.art.type, "image");
  const film = aiVideos.find((v) => v.poster === pic.art.src);
  assert.ok(film?.client, `the films card shows ${pic.art.src}, a film with no client`);
  assert.ok(!entries.some((e) => e.kind !== "films" && e.client && W.sameClient(e.client, film.client)), `${film.client} has a card of its own`);
});

test("every phone mockup (a 2:1 still in /public) has a measured keep, a JPEG share card and alt text that says what is blurred", () => {
  const ROOT = path.resolve(SRC, "..");
  for (const [key, item] of Object.entries(media)) {
    if (!(item.path.startsWith("/") && item.ratio === 2)) continue;
    assert.ok(KEEP[key], `${key}: no keep in media-fit.ts`);
    assert.ok(item.share && fs.existsSync(path.join(ROOT, "public", item.share)), `${key}: no share card`);
    assert.match(item.alt, /blurred/, `${key}: the alt text doesn't say what is blurred`);
  }
});
