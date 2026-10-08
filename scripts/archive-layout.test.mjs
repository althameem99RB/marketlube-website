/**
 * The /work grid's crop rules (work plan 2.5 and 2.8 #2): src/lib/fit.ts, the keep boxes
 * (src/content/media-fit.ts) and the packer (src/app/work/_components/archive-layout.ts):
 *   node --experimental-strip-types --test scripts/archive-layout.test.mjs
 * Live mode (what marketlube.in shows): VERCEL_ENV=production. Plain `node scripts/archive-layout.test.mjs`
 * works too: without type stripping the file runs itself again with the flag.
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
const F = await import(pathToFileURL(SRC + "lib/fit.ts").href);
const L = await import(pathToFileURL(SRC + "app/work/_components/archive-layout.ts").href);
const M = await import(pathToFileURL(SRC + "app/work/_components/project-meta.ts").href);
const { media } = await import(pathToFileURL(SRC + "content/media.ts").href);
const { KEEP, keepOf, mediaFit } = await import(pathToFileURL(SRC + "content/media-fit.ts").href);
const { projects, projectIndustry } = await import(pathToFileURL(SRC + "content/projects.ts").href);
const { projectCategories } = await import(pathToFileURL(SRC + "content/site.ts").href);

const near = (a, b, tol = 0.01) => Math.abs(a - b) <= tol;

/* ———————— fit.ts ———————— */

test("anchorOf reads object-position as object-fit places a picture", () => {
  assert.deepEqual(F.anchorOf(undefined), [0.5, 0.5]);
  assert.deepEqual(F.anchorOf("left top"), [0, 0]);
  assert.deepEqual(F.anchorOf("top left"), [0, 0]);
  assert.deepEqual(F.anchorOf("left 30%"), [0, 0.3]);
  assert.deepEqual(F.anchorOf("50% 0%"), [0.5, 0]);
  assert.deepEqual(F.anchorOf("center"), [0.5, 0.5]);
  assert.deepEqual(F.anchorOf("top"), [0.5, 0]);
  assert.deepEqual(F.anchorOf("right bottom"), [1, 1]);
  assert.deepEqual(F.anchorOf("0% 100%"), [0, 1]);
});

test("fitRange: the audit's numbers (a phone on a square canvas 0.42 to 1.18; a site from the left top)", () => {
  const [lo, hi] = F.fitRange(1, [0.29, 0.07, 0.71, 0.92]);
  assert.ok(near(lo, 0.42) && near(hi, 1.163), `phone ${lo}..${hi}`);
  const site = F.fitRange(1.6, [0, 0, 0.62, 0.55], "left top");
  assert.ok(near(site[0], 0.992) && near(site[1], 2.909), `site ${site}`);
  // centred, a site screenshot survives no crop at all: its logo corner is at the edge
  assert.deepEqual(F.fitRange(1.6, [0, 0, 0.62, 0.55]), [1.6, 1.6]);
  // a 9:16 poster kept whole but for 6% an edge
  const poster = F.fitRange(0.5625, [0.06, 0.06, 0.94, 0.94]);
  assert.ok(near(poster[0], 0.495) && near(poster[1], 0.639), `poster ${poster}`);
});

test("drawnWidth: cover draws a picture wider than a narrower box, never narrower", () => {
  assert.equal(F.drawnWidth(2, 0.75), 2.667);
  assert.equal(F.drawnWidth(1, 1.5), 1);
  // drawn whole, a picture is never wider than its box
  assert.equal(F.drawnWidthIn(1, [0.42, 1.18], [1.8, 1.9]), 1);
  assert.equal(F.drawnWidthIn(2, [0.41, 2.38], [0.75, 0.75]), 2.667);
});

test("drawFor: whole on a mat only at the tiers whose box would cut the picture, with literal classes", () => {
  const phone = F.fitRange(1, [0.29, 0.07, 0.71, 0.92]);
  const d = F.drawFor(phone, { base: [0.8, 0.8], md: [16 / 9, 16 / 9], lg: [1.79, 1.91] });
  assert.deepEqual(d.whole, { md: "x", lg: "x" });
  assert.match(d.className, /md:max-lg:\[&_img\]:object-contain/);
  assert.match(d.className, /lg:mat-x/);
  assert.doesNotMatch(d.className, /max-md:/);
  assert.equal(d.liveClassName, "md:max-lg:hidden lg:hidden");
  // too tall a box: the mat runs above and below
  const wide = F.drawFor([1.5, 2.4], F.sameBox(0.75));
  assert.deepEqual(wide.whole, { base: "y", md: "y", lg: "y" });
  // a box inside the fit leaves the picture as it was
  assert.equal(F.drawFor(phone, F.sameBox(0.9)).className, "");
});

/* ———————— keep boxes ———————— */

test("every keep box is inside its picture, and every media picture has a fit", () => {
  for (const key of Object.keys(media)) {
    const k = keepOf(key);
    assert.ok(k[0] >= 0 && k[1] >= 0 && k[2] <= 1 && k[3] <= 1 && k[0] < k[2] && k[1] < k[3], `${key}: ${k}`);
    const [lo, hi] = mediaFit(key);
    assert.ok(lo > 0 && hi >= lo, `${key}: fit ${lo}..${hi}`);
  }
  for (const key of Object.keys(KEEP)) assert.ok(key in media, `KEEP names ${key}, which media.ts doesn't have`);
});

test("the founder's case: the Instagram phones survive 0.42 to 1.18, so a 6- or 8-column tile can't take them under cover", () => {
  for (const key of ["socialKuruva", "socialShine", "socialWillmount", "socialBigDeals", "socialBlazeemco", "socialDefzen", "evergreenProfile"]) {
    const fit = mediaFit(key);
    assert.ok(near(fit[0], 0.42) && near(fit[1], 1.163), `${key}: ${fit}`);
    assert.ok(!F.covers(fit, L.lgRange(6, "M")) && !F.covers(fit, L.lgRange(8, "L")), `${key} fits a wide slot`);
  }
});


/* ———————— the /work grid in every state: the portfolio entries, as /work packs them ———————— */

const P = await import(pathToFileURL(SRC + "lib/portfolio.ts").href);
const A = await import(pathToFileURL(SRC + "lib/portfolio-art.ts").href);
const entries = [...P.countedEntries(), ...P.proposalEntries(), ...P.conceptEntries()];
const items = entries.map((e) => ({
  slug: e.id,
  e,
  real: e.real,
  counted: e.counted,
  proposal: Boolean(e.proposal),
  categories: e.chips,
  industry: e.industry ?? "",
  art: A.entryArt(e),
}));
/** the shape /work gives a picture (page.tsx shapeOf) */
const shapeOfPic = (it, pic) =>
  L.shapeOfFit(
    pic.fit,
    it.e.kind === "project"
      ? M.tileShape(projects.find((p) => p.slug === it.e.slug).cover)
      : !pic.ratio
        ? "square"
        : pic.ratio < 0.8
          ? "tall"
          : pic.ratio >= 1.25
            ? "wide"
            : "square",
  );
/** a card as a chip shows it: a case study's picture of that discipline, else its cover */
const view = (it, chip) => {
  const pic = (chip && it.art.for[chip]) || it.art.all;
  return { slug: it.slug, shape: shapeOfPic(it, pic), fit: pic.fit, width: pic.width, pic };
};
const CHIPS = projectCategories.map((c) => c.slug).filter((c) => items.some((i) => i.counted && i.categories.includes(c)));
const INDUSTRIES = [...new Set(items.filter((i) => i.counted).map((i) => i.industry).filter(Boolean))];
const STATES = [
  { name: "All", chip: "", keep: () => true },
  ...CHIPS.map((c) => ({ name: `?type=${c}`, chip: c, keep: (i) => i.categories.includes(c) })),
  ...INDUSTRIES.map((ind) => ({ name: `?industry=${ind}`, chip: "", keep: (i) => i.industry === ind })),
];
const KINDS = ["real", "proposal", "concept"];
const inList = (kind, i) => (kind === "real" ? i.counted : kind === "proposal" ? i.proposal : !i.real);
const listFor = (state, kind) => items.filter((i) => inList(kind, i) && state.keep(i)).map((i) => view(i, state.chip));
const packed = (state, kind) => L.packArchive(listFor(state, kind), kind, true).filter((p) => !L.isFiller(p));

test("every slot's lg box is measured over 1024 to 2560 px (the audit's table, at its five widths: 6M 1.79 to 1.91, 3M 0.85 to 0.92)", () => {
  // every width, not five: at 1520 px the container is still 1360 while the row grows, so 6M dips to 1.72
  const [lo6, hi6] = L.lgRange(6, "M");
  assert.ok(lo6 > 1.7 && lo6 <= 1.79 && hi6 >= 1.91 && hi6 < 1.95, `6M ${lo6}..${hi6}`);
  const [lo3, hi3] = L.lgRange(3, "M");
  assert.ok(lo3 > 0.8 && hi3 < 0.95, `3M ${lo3}..${hi3}`);
});

test("safety net: in every /work state, every tile's box at every tier keeps its picture's subject or draws it whole", () => {
  for (const state of STATES)
    for (const kind of KINDS)
      for (const p of packed(state, kind))
        for (const t of F.TIERS) {
          const fits = F.covers(p.item.fit, p.boxes[t]);
          assert.equal(Boolean(p.draw.whole[t]), !fits, `${state.name} ${p.item.slug} at ${t}: box ${p.boxes[t]} fit ${p.item.fit}`);
          if (!fits) {
            assert.ok(p.draw.className.includes(`${t === "base" ? "max-md" : t === "md" ? "md:max-lg" : "lg"}:mat-`), `${p.item.slug} ${t}: no mat`);
            assert.ok(p.draw.liveClassName.includes(t === "base" ? "max-md:hidden" : t === "md" ? "md:max-lg:hidden" : "lg:hidden"), `${p.item.slug} ${t}: living layer shown`);
          }
        }
});

test("every picture the grid can draw whole has its mat (scripts/agent-tools/mat-colors.mjs)", () => {
  for (const it of items)
    for (const pic of [it.art.all, ...Object.values(it.art.for)]) {
      if (!pic.ratio || pic.art.type === "word") continue;
      assert.ok(pic.mat && (pic.mat.l || pic.mat.t), `${it.slug}: no mat for ${pic.key} (run node scripts/agent-tools/mat-colors.mjs)`);
    }
});

test("report: tiles the safety net draws whole, per state", () => {
  const rows = [];
  for (const state of STATES)
    for (const kind of ["real", "proposal"]) {
      const placed = packed(state, kind);
      const lg = placed.filter((p) => p.draw.whole.lg).map((p) => `${p.item.slug}@${p.span}${p.height}`);
      const md = placed.filter((p) => p.draw.whole.md).length;
      const sm = placed.filter((p) => p.draw.whole.base).length;
      if (lg.length || md || sm) rows.push(`${state.name} ${kind}: lg [${lg.join(", ")}] md ${md} phones ${sm}`);
    }
  console.log(`# drawn whole:\n# ${rows.join("\n# ") || "none"}`);
});

/* ———————— the fit-aware packer (step 2) ———————— */

test("packer: every piece placed once, every row fills 12 columns, the first piece in the first row, the same layout every time", () => {
  for (const state of STATES)
    for (const kind of KINDS) {
      const list = listFor(state, kind);
      if (!list.length) continue;
      const placed = L.packArchive(list, kind, true);
      const tiles = placed.filter((p) => !L.isFiller(p));
      assert.equal(tiles.length, list.length, `${state.name} ${kind}: ${tiles.length} of ${list.length} placed`);
      assert.equal(new Set(tiles.map((p) => p.item.slug)).size, list.length, `${state.name}: a piece placed twice`);
      // the first piece sits in the first row (left of it or beside the piece its slot needed)
      const firstRow = [];
      for (let k = 0, cols = 0; k < placed.length && cols < 12; k++) (cols += placed[k].span), firstRow.push(placed[k]);
      assert.ok(firstRow.some((p) => !L.isFiller(p) && p.item.slug === list[0].slug), `${state.name} ${kind}: the first piece isn't in the first row`);
      let sum = 0;
      for (const p of placed) {
        sum += p.span;
        assert.ok(sum <= 12, `${state.name} ${kind}: a row runs past 12 columns`);
        if (sum === 12) sum = 0;
      }
      assert.equal(sum, 0, `${state.name} ${kind}: the last row is short`);
      assert.deepEqual(L.packArchive(list, kind, true), placed, `${state.name}: not deterministic`);
    }
});

test("packer: no tile drawn whole at lg in ?type=social and ?type=video (the founder's screenshot)", () => {
  for (const name of ["?type=social", "?type=video"]) {
    const state = STATES.find((s) => s.name === name);
    if (!state) continue;
    const whole = packed(state, "real").filter((p) => p.draw.whole.lg);
    assert.deepEqual(whole.map((p) => `${p.item.slug}@${p.span}${p.height}`), [], name);
  }
});

test("packer: a tile drawn whole at lg is a piece no slot could take whole, or one of the last pieces no closing row seats whole (never a forced pick mid-grid)", () => {
  for (const state of STATES) {
    const placed = L.packArchive(listFor(state, "real"), "real", true);
    // the last row: where two leftover pieces of shapes no row pairs (a post grid and a 16:9 reel) may meet
    let cols = 0;
    let lastRow = 0;
    placed.forEach((p, i) => {
      cols += p.span;
      if (cols === 12 && i < placed.length - 1) (cols = 0), (lastRow = i + 1);
    });
    placed.forEach((p, i) => {
      if (L.isFiller(p) || !p.draw.whole.lg || i >= lastRow) return;
      const anySlot = L.REAL_SLOTS.find((s) => F.covers(p.item.fit, L.lgRange(s.span, s.height)));
      assert.ok(!anySlot, `${state.name}: ${p.item.slug} drawn whole in ${p.span}${p.height}, though ${anySlot?.span}${anySlot?.height} takes it whole`);
    });
  }
});

test(`packer: no 7- or 8-column feature gets a source under ${L.FEATURE_MIN_PX} px while one that wide in the look-ahead fits it`, () => {
  for (const state of STATES) {
    const list = listFor(state, "real");
    const placed = L.packArchive(list, "real", true);
    // replay the packer's queue row by row: its look-ahead is the first 8 pieces not yet placed
    const done = new Set();
    let row = [];
    for (const p of placed) {
      row.push(p);
      if (row.reduce((n, x) => n + x.span, 0) < 12) continue;
      const window = list.filter((x) => !done.has(x)).slice(0, 8);
      for (const f of row.filter((x) => !L.isFiller(x) && x.span >= 7 && x.item.width && x.item.width < L.FEATURE_MIN_PX)) {
        // a soft source in a feature is the head that had to lead, or no wider piece could take the slot
        const wide = window.find((x) => x !== f.item && x.width >= L.FEATURE_MIN_PX && F.covers(x.fit, L.lgRange(f.span, f.height)));
        assert.ok(window[0] === f.item || !wide, `${state.name}: ${f.item.slug} (${f.item.width} px) in ${f.span}${f.height} while ${wide?.slug} (${wide?.width} px) fits it`);
      }
      for (const x of row) if (!L.isFiller(x)) done.add(x.item);
      row = [];
    }
  }
});

test("md and phones: a full-width 16:9 tile only for a piece 16:9 keeps whole; a pair shares one shape", () => {
  for (const state of STATES) {
    const placed = L.packArchive(listFor(state, "real"), "real", true);
    for (const p of placed) {
      if (L.isFiller(p)) continue;
      if (p.cell.includes("md:col-span-12") && p.media.includes("md:aspect-[16/9]"))
        assert.ok(F.covers(p.item.fit, [16 / 9, 16 / 9]), `${state.name}: ${p.item.slug} full width at 16:9`);
    }
    // halves sit two by two on one shape (md)
    let run = [];
    const flush = () => {
      for (let k = 0; k + 1 < run.length; k += 2) assert.equal(run[k].boxes.md[0], run[k + 1].boxes.md[0], `${state.name}: md pair of two shapes`);
      run = [];
    };
    for (const p of placed) (p.cell.includes("md:col-span-6") ? run.push(p) : flush());
    flush();
  }
});
