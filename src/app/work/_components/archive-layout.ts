/**
 * Archive grid packer for /work (pure + client-safe — no content imports).
 *
 * Desktop (lg): items are poured into row templates on a 12-column grid.
 * Every tile in a row shares one media height, so a row reads as one
 * designed strip. A slot takes a piece only when the slot's box, at every lg
 * width (1024 to 2560 px), keeps the piece's subject under cover: the piece's
 * fit (src/lib/fit.ts, from its keep box in src/content/media-fit.ts). Nothing
 * is forced into a slot that would cut it (crop fix, work plan 2.5 step 4):
 * when the scheduled row can't be filled from the look-ahead, the next row
 * that can is used, from the rotation and then rows made for portrait and
 * landscape heavy lists (four phones; three big squares; two sites; a 9:16
 * film whole in a 3-column large slot beside a phone, a square or a site).
 * The look-ahead keeps the curated order: the first piece in the queue is
 * always placed, and the earliest pieces that fit fill the rest; a feature
 * slot prefers a source wide enough for it (FEATURE_MIN_PX).
 *
 * Tablet (md) and phone: the same DOM re-flows. Row features go full width
 * at 16:9 only when 16:9 keeps their subject; neighbours pair up two by two
 * at the widest shared shape both survive (a phone in the pair makes it 1:1
 * or narrower); phones choose among 3:2, 5:4, 1:1, 4:5 and 3:4 the same way
 * (mobile plan: /work stays short, every client project shown).
 *
 * Every tile knows its box's aspect at each tier, and gets the draw rules for
 * any box that would still cut its piece: whole, centred, on a mat of its own
 * edge colours (the safety net, drawFor).
 */
import { covers, drawFor, type AspectRange, type Boxes, type Draw, type Fit } from "@/lib/fit";

export type TileShape = "wide" | "square" | "tall";
type Height = "L" | "M" | "S";

interface Template {
  height: Height;
  /** 12-column spans, left to right */
  slots: number[];
}

/** Client work: generous, varied rhythm (the rotation, tried first) */
const REAL: Template[] = [
  { height: "L", slots: [7, 5] },
  { height: "M", slots: [4, 4, 4] },
  { height: "M", slots: [3, 3, 6] },
  { height: "L", slots: [4, 8] },
  { height: "M", slots: [4, 4, 4] },
  { height: "M", slots: [6, 3, 3] },
];

/**
 * Rows for lists the rotation can't take whole: portrait and square heavy filters (social, video), and
 * the landscape run of case studies and brand books. 3L (0.58 to 0.65) holds a 9:16 film whole; 6L (about
 * 1.2 to 1.36) a site screenshot or a book cover; 9L (1.85 to 2.06) a wide feature beside a film.
 */
const EXTRA: Template[] = [
  { height: "M", slots: [3, 3, 3, 3] },
  { height: "L", slots: [4, 4, 4] },
  { height: "L", slots: [6, 6] },
  { height: "L", slots: [3, 4, 5] },
  { height: "L", slots: [5, 4, 3] },
  { height: "L", slots: [3, 3, 6] },
  { height: "L", slots: [6, 3, 3] },
  { height: "L", slots: [3, 9] },
  { height: "L", slots: [9, 3] },
  { height: "L", slots: [5, 7] },
  { height: "L", slots: [8, 4] },
  { height: "M", slots: [6, 6] },
  { height: "M", slots: [4, 8] },
];

/** Every client-work slot the rows offer, as span and height (the tests check a forced piece against them) */
export const REAL_SLOTS: readonly { span: number; height: Height }[] = [
  ...new Map([...REAL, ...EXTRA].flatMap((t) => t.slots.map((span) => [`${span}${t.height}`, { span, height: t.height }] as const))).values(),
];

/** Concept lab: denser, quieter (mockups drawn to suit any box) */
const CONCEPT: Template[] = [
  { height: "S", slots: [3, 3, 3, 3] },
  { height: "M", slots: [6, 6] },
  { height: "S", slots: [3, 3, 3, 3] },
  { height: "M", slots: [4, 4, 4] },
];

/** The proposals row under the grid: quiet medium tiles, closing short (the caller leaves out the filler) */
const PROPOSAL: Template[] = [{ height: "M", slots: [4, 4, 4] }];

/** Items per full concept cycle — the "Load more" batch */
export const CONCEPT_BATCH = CONCEPT.reduce((n, t) => n + t.slots.length, 0);

/** Short last rows of the concept lab (which stretches its last tile rather than closing on a filler) */
const CONCEPT_TAIL: Record<number, Template> = {
  1: { height: "M", slots: [6] },
  2: { height: "M", slots: [6, 6] },
  3: { height: "M", slots: [4, 4, 4] },
};

/** How far ahead a slot may look for a piece that fits it */
const LOOKAHEAD = 8;

export interface Placed<T> {
  item: T;
  /** 12-col span on lg */
  span: number;
  height: Height;
  /** row leader with span ≥ 7 */
  feature: boolean;
  /** classes for grid placement + media box */
  cell: string;
  media: string;
  /** the media box's aspect per tier (lg: its range over every lg width) */
  boxes: Boxes;
  /** the safety net for this piece in these boxes (empty classes where cover keeps its subject) */
  draw: Draw;
}

/** A tile that only fills a hole: rendered as a "start a project" card */
export interface Filler {
  filler: true;
  span: number;
  height: Height;
  cell: string;
  media: string;
  boxes: Boxes;
}

const LG_SPAN: Record<number, string> = {
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  8: "lg:col-span-8",
  9: "lg:col-span-9",
  12: "lg:col-span-12",
};

const LG_H: Record<Height, string> = {
  L: "lg:aspect-auto lg:h-[clamp(360px,34vw,540px)]",
  M: "lg:aspect-auto lg:h-[clamp(260px,24vw,380px)]",
  S: "lg:aspect-auto lg:h-[clamp(220px,18.5vw,290px)]",
};

/*
 * The lg box of a slot, measured from the layout rules rather than a browser: the grid fills container-x
 * (globals.css: max-width clamp(1360px, 100vw - 10rem, 1520px), padded by the gutter clamp(16px, 0.5rem +
 * 2.5vw, 40px) a side), 12 columns with a 24 px gap (lg:gap-x-6), and the row's height is LG_H's clamp.
 * Sampled every 8 px from 1024 to 2560 wide, with and without a 15 px classic scrollbar (vw counts it,
 * the container doesn't), so the range holds on every desktop.
 */
const GAP = 24;
const clamp = (lo: number, v: number, hi: number) => Math.min(hi, Math.max(lo, v));
const ROW_PX: Record<Height, (vw: number) => number> = {
  L: (vw) => clamp(360, 0.34 * vw, 540),
  M: (vw) => clamp(260, 0.24 * vw, 380),
  S: (vw) => clamp(220, 0.185 * vw, 290),
};
function lgAspect(span: number, height: Height, vw: number, scrollbar: number): number {
  const outer = Math.min(vw - scrollbar, clamp(1360, vw - 160, 1520));
  const inner = outer - 2 * clamp(16, 8 + 0.025 * vw, 40);
  const col = (inner - 11 * GAP) / 12;
  return (span * col + (span - 1) * GAP) / ROW_PX[height](vw);
}
const lgMemo = new Map<string, AspectRange>();
/** A slot's lg box aspect over every lg width: [narrowest, widest] */
export function lgRange(span: number, height: Height): AspectRange {
  const key = `${span}${height}`;
  const hit = lgMemo.get(key);
  if (hit) return hit;
  let lo = Infinity;
  let hi = 0;
  for (let vw = 1024; vw <= 2560; vw += 8)
    for (const sb of [0, 15]) {
      const a = lgAspect(span, height, vw, sb);
      lo = Math.min(lo, a);
      hi = Math.max(hi, a);
    }
  const range: AspectRange = [Math.round(lo * 1000) / 1000, Math.round(hi * 1000) / 1000];
  lgMemo.set(key, range);
  return range;
}

/** How far a box range runs past a fit (1 = inside it): what the safety net has to make up */
function misfit(fit: Fit | undefined, box: AspectRange): number {
  if (!fit) return 1;
  return Math.max(1, (fit[0] * 0.97) / box[0], box[1] / (fit[1] * 1.03));
}

/** A piece the grid places: a shape for pieces with no fit (concept mockups), the fit for the rest, and its source's width where known */
type Piece = { shape: TileShape; fit?: Fit; width?: number };

/**
 * A 7- or 8-column feature is up to about 1,000 CSS px wide at 1680, twice that on a Retina screen: it goes
 * to a source at least this wide while one in the look-ahead fits it (a 1,080 to 1,440 px case cover takes
 * a smaller slot), so no feature is drawn soft
 */
export const FEATURE_MIN_PX = 1800;
const softFeature = (p: Piece, span: number) => span >= 7 && p.width !== undefined && p.width < FEATURE_MIN_PX;

const fitsSlot = (p: Piece, span: number, height: Height) => !p.fit || covers(p.fit, lgRange(span, height));

/**
 * The best way to fill every slot of a row from the look-ahead with pieces that fit: the head of the
 * queue among them, then the earliest pieces (lowest sum of positions, then left to right). null when
 * the row can't be filled.
 */
function fillRow(tpl: Template, window: Piece[], needHead: boolean): number[] | null {
  const k = tpl.slots.length;
  if (window.length < k) return null;
  let best: number[] | null = null;
  let bestCost = Infinity;
  const pick: number[] = [];
  const used = new Set<number>();
  const walk = (s: number, cost: number) => {
    if (cost >= bestCost) return;
    if (s === k) {
      if (needHead && !used.has(0)) return;
      best = [...pick];
      bestCost = cost;
      return;
    }
    for (let i = 0; i < window.length; i++) {
      if (used.has(i) || !fitsSlot(window[i], tpl.slots[s], tpl.height)) continue;
      used.add(i);
      pick.push(i);
      walk(s + 1, cost + i + (softFeature(window[i], tpl.slots[s]) ? 100 : 0));
      pick.pop();
      used.delete(i);
    }
  };
  walk(0, 0);
  return best;
}

/**
 * The last pieces of a list (fewer than any row needs, or none of the rows can take them whole): the
 * first row whose slots take every one of them where it fits, the rest of the row left to the filler.
 */
function fillTail(tpl: Template, rest: Piece[]): number[] | null {
  if (rest.length > tpl.slots.length) return null;
  // slot index per piece, in the queue's order; the empty slots go to the filler
  const slotOf: number[] = [];
  const taken = new Set<number>();
  const walk = (i: number): boolean => {
    if (i === rest.length) return true;
    for (let s = 0; s < tpl.slots.length; s++) {
      if (taken.has(s) || !fitsSlot(rest[i], tpl.slots[s], tpl.height)) continue;
      taken.add(s);
      slotOf.push(s);
      if (walk(i + 1)) return true;
      slotOf.pop();
      taken.delete(s);
    }
    return false;
  };
  return walk(0) ? slotOf : null;
}

/** How many rows the head may wait for pieces it fits beside */
const MAX_WAIT = 2;

/**
 * A row for pieces no row takes whole: the head in its best slot, the most other slots filled with pieces
 * that fit them (the earliest first), the rest with the next pieces (drawn whole by the safety net), or
 * left to the filler when the list runs out. Window positions per slot (-1: empty).
 */
function forceRow(tpl: Template, window: Piece[]): { slots: number[]; misfits: number; headMisfit: number } {
  const head = window[0];
  const headSlot = tpl.slots
    .map((span, s) => ({ s, m: misfit(head.fit, lgRange(span, tpl.height)) }))
    .sort((a, b) => a.m - b.m || a.s - b.s)[0].s;
  const others = tpl.slots.map((_, s) => s).filter((s) => s !== headSlot);
  // most slots filled with fitting pieces, then the earliest
  let best: number[] = others.map(() => -1);
  let bestScore = [-1, Infinity];
  const pick: number[] = [];
  const used = new Set<number>([0]);
  const walk = (k: number, filled: number, cost: number) => {
    if (k === others.length) {
      if (filled > bestScore[0] || (filled === bestScore[0] && cost < bestScore[1])) (best = [...pick]), (bestScore = [filled, cost]);
      return;
    }
    const span = tpl.slots[others[k]];
    for (let i = 1; i < window.length; i++) {
      if (used.has(i) || !fitsSlot(window[i], span, tpl.height)) continue;
      used.add(i);
      pick.push(i);
      walk(k + 1, filled + 1, cost + i);
      pick.pop();
      used.delete(i);
    }
    pick.push(-1);
    walk(k + 1, filled, cost);
    pick.pop();
  };
  walk(0, 0, 0);
  const slots = tpl.slots.map(() => -1);
  slots[headSlot] = 0;
  others.forEach((s, k) => (slots[s] = best[k]));
  // the empty slots take the next pieces anyway (misfits), while there are pieces
  let misfits = misfit(head.fit, lgRange(tpl.slots[headSlot], tpl.height)) > 1 ? 1 : 0;
  for (const s of others) {
    if (slots[s] >= 0) continue;
    const i = window.findIndex((_, j) => j > 0 && !slots.includes(j));
    if (i < 0) continue;
    slots[s] = i;
    misfits++;
  }
  return { slots, misfits, headMisfit: misfit(head.fit, lgRange(tpl.slots[headSlot], tpl.height)) };
}

type Raw<T> = { item: T | null; shape: TileShape; span: number; height: Height; feature: boolean };

export function packArchive<T extends Piece>(items: T[], kind: "real" | "proposal" | "concept", withFiller = false): (Placed<T> | Filler)[] {
  const queue = [...items];
  const raw: Raw<T>[] = [];
  const rotation = kind === "real" ? REAL : kind === "proposal" ? PROPOSAL : CONCEPT;
  let t = 0;

  const place = (tpl: Template, slotItems: (T | null)[]) => {
    const row: Raw<T>[] = [];
    tpl.slots.forEach((span, s) => {
      const item = slotItems[s];
      if (item) row.push({ item, shape: item.shape, span, height: tpl.height, feature: span >= 7 });
    });
    // what the pieces leave of the 12 columns: the "start a project" filler, or the last tile stretches
    const open = 12 - row.reduce((n, r) => n + r.span, 0);
    if (open > 0) {
      if (withFiller) row.push({ item: null, shape: "wide", span: open, height: tpl.height, feature: false });
      else row[row.length - 1].span += open;
    }
    for (const r of row) if (r.item) queue.splice(queue.indexOf(r.item), 1);
    raw.push(...row);
  };

  // rows the head has waited while the pieces after it filled one (it fits a slot, but not beside these)
  let waited = 0;
  while (queue.length) {
    const window = queue.slice(0, LOOKAHEAD);
    const order = [...rotation.slice(t % rotation.length), ...rotation.slice(0, t % rotation.length), ...(kind === "real" ? EXTRA : [])];
    t++;

    // 1. a whole row of pieces that fit, the head among them; the first row that gives no feature slot a
    //    source too small for it, else the first row that fits
    let done = false;
    let soft: { tpl: Template; picks: number[] } | undefined;
    for (const tpl of order) {
      const picks = fillRow(tpl, window, true);
      if (!picks) continue;
      if (picks.some((i, k) => softFeature(window[i], tpl.slots[k]))) {
        soft ??= { tpl, picks };
        continue;
      }
      place(tpl, picks.map((i) => window[i]));
      done = true;
      break;
    }
    if (!done && soft) {
      place(soft.tpl, soft.picks.map((i) => window[i]));
      done = true;
    }
    if (done) {
      waited = 0;
      continue;
    }

    // 2. the head fits a slot of some row, just not beside these pieces: it waits a row (two at most) while
    //    the pieces after it fill one that fits, and leads the next
    const head = window[0];
    if (kind === "real" && waited < MAX_WAIT && queue.length > 3 && REAL_SLOTS.some((sl) => fitsSlot(head, sl.span, sl.height))) {
      const rest = window.slice(1);
      for (const tpl of order) {
        const picks = fillRow(tpl, rest, false);
        if (!picks) continue;
        place(tpl, picks.map((i) => rest[i]));
        done = true;
        break;
      }
      if (done) {
        waited++;
        continue;
      }
    }

    // 3. the last pieces: a row that takes them all where they fit, the filler closing it
    if (queue.length <= 3) {
      const tails = kind === "concept" ? [CONCEPT_TAIL[queue.length], ...order] : order;
      for (const tpl of tails) {
        const slotOf = fillTail(tpl, queue);
        if (!slotOf) continue;
        const slotItems: (T | null)[] = tpl.slots.map(() => null);
        slotOf.forEach((sl, i) => (slotItems[sl] = queue[i]));
        place(tpl, slotItems);
        done = true;
        break;
      }
      if (done) continue;
    }

    // 4. no row takes these pieces whole: the row that leaves the fewest to the safety net, the head in the
    //    slot that fits it best, the other slots taking pieces that fit where any does
    const forced = order
      .map((tpl, rank) => ({ ...forceRow(tpl, window), rank, tpl }))
      .sort((a, b) => a.misfits - b.misfits || a.headMisfit - b.headMisfit || a.rank - b.rank)[0];
    place(forced.tpl, forced.slots.map((i) => (i >= 0 ? window[i] : null)));
    waited = 0;
  }

  return responsive(raw, kind);
}

/* ———————— md and phones ———————— */

const MD_FULL = [16 / 9, 3 / 2, 4 / 3];
const MD_HALF = [4 / 3, 1, 4 / 5];
// a 16:9 film keeps its frame on a phone rather than lose its sides at 3:2 (shorter, never taller)
const SM_FULL = [3 / 2, 5 / 4, 1, 4 / 5, 16 / 9];
const SM_HALF = [1, 4 / 5, 3 / 4];

/** Literal classes per aspect (Tailwind finds them here) */
const SM_CLASS: Record<string, string> = {
  "2": "aspect-[2/1]",
  "1.778": "aspect-[16/9]",
  "1.5": "aspect-[3/2]",
  "1.25": "aspect-[5/4]",
  "1": "aspect-square",
  "0.8": "aspect-[4/5]",
  "0.75": "aspect-[3/4]",
};
const MD_CLASS: Record<string, string> = {
  "1.778": "md:aspect-[16/9]",
  "1.5": "md:aspect-[3/2]",
  "1.333": "md:aspect-[4/3]",
  "1": "md:aspect-square",
  "0.8": "md:aspect-[4/5]",
};
const key3 = (a: number) => String(Math.round(a * 1000) / 1000);

/**
 * The first aspect every piece survives; else the one most of them survive (a 9:16 film no shape keeps
 * whole doesn't take its partner down with it), then the one that leaves the least to the safety net
 */
function choose(options: number[], pieces: Piece[]): number {
  const fits = pieces.map((p) => p.fit).filter((f): f is Fit => Boolean(f));
  const hit = options.find((a) => fits.every((f) => covers(f, [a, a])));
  if (hit !== undefined) return hit;
  return options
    .map((a, i) => ({
      a,
      i,
      n: fits.filter((f) => covers(f, [a, a])).length,
      m: fits.reduce((sum, f) => sum + misfit(f, [a, a]), 0),
    }))
    .sort((x, y) => y.n - x.n || x.m - y.m || x.i - y.i)[0].a;
}

/**
 * md + phone flow. Features (and anything wide on phones) run full width; the rest pair up. A lone half
 * is promoted to full width so rows never leave a hole. A feature whose subject 16:9 would cut pairs up
 * instead (md), and every pair takes the widest shape both of its pieces survive.
 */
function responsive<T extends Piece>(raw: Raw<T>[], kind: "real" | "proposal" | "concept"): (Placed<T> | Filler)[] {
  const fitsAny = (r: Raw<T>, options: number[]) => !r.item?.fit || options.some((a) => covers(r.item!.fit!, [a, a]));
  // full width at md: a feature 16:9 keeps whole, or a piece no half shape keeps whole that 16:9 does
  const wideAtMd = (r: Raw<T>) => fitsAny(r, [16 / 9]) && (r.feature || !fitsAny(r, MD_HALF));
  // Concept mockups are drawn to survive 4:5, so the lab runs two-up on phones; client work runs features,
  // wide pieces and pieces no half shape keeps whole at full width
  const sm = raw.map((r) =>
    kind === "concept" ? (r.item ? "half" : "full") : r.feature || r.shape === "wide" || !fitsAny(r, SM_HALF) ? "full" : "half",
  );
  const md = raw.map((r) => (wideAtMd(r) ? "full" : "half"));
  pairUp(sm);
  pairUp(md);

  // one aspect per pair (or per full tile), chosen once for both halves
  const smAspect = new Map<number, number>();
  const mdAspect = new Map<number, number>();
  raw.forEach((r, i) => {
    if (!smAspect.has(i)) {
      if (sm[i] === "full")
        smAspect.set(i, !r.item ? 2 : kind === "concept" ? (r.shape === "wide" ? 3 / 2 : r.shape === "square" ? 5 / 4 : 1) : choose(SM_FULL, [r.item]));
      else {
        const j = halfPartner(sm, i);
        const pair = [r, ...(j >= 0 ? [raw[j]] : [])].map((x) => x.item).filter((x): x is T => Boolean(x));
        // concept mockups are drawn to survive 4:5
        const a = kind === "concept" ? 0.8 : choose(SM_HALF, pair);
        smAspect.set(i, a);
        if (j >= 0) smAspect.set(j, a);
      }
    }
    if (!mdAspect.has(i)) {
      if (md[i] === "full") mdAspect.set(i, !r.item ? 16 / 9 : choose(MD_FULL, [r.item]));
      else {
        const j = halfPartner(md, i);
        const pair = [r, ...(j >= 0 ? [raw[j]] : [])].map((x) => x.item).filter((x): x is T => Boolean(x));
        const a = kind === "concept" ? (pair.length === 2 && pair.every((p) => p.shape === "tall") ? 4 / 5 : 4 / 3) : choose(MD_HALF, pair);
        mdAspect.set(i, a);
        if (j >= 0) mdAspect.set(j, a);
      }
    }
  });

  return raw.map((r, i) => {
    const smCell = sm[i] === "full" ? "col-span-2" : "col-span-1";
    const mdCell = md[i] === "full" ? "md:col-span-12" : "md:col-span-6";
    const smA = smAspect.get(i)!;
    const mdA = mdAspect.get(i)!;
    const cell = `${smCell} ${mdCell} ${LG_SPAN[r.span] ?? "lg:col-span-4"}`;
    const media = `${SM_CLASS[key3(smA)]} ${MD_CLASS[key3(mdA)]} ${LG_H[r.height]}`;
    const boxes: Boxes = { base: [smA, smA], md: [mdA, mdA], lg: lgRange(LG_SPAN[r.span] ? r.span : 4, r.height) };
    if (!r.item) return { filler: true, span: r.span, height: r.height, cell, media, boxes } satisfies Filler;
    const draw = r.item.fit ? drawFor(r.item.fit, boxes) : NO_DRAW;
    return { item: r.item, span: r.span, height: r.height, feature: r.feature, cell, media, boxes, draw };
  });
}

/** A tile with nothing to fit draws as it always has */
const NO_DRAW: Draw = { className: "", liveClassName: "", whole: {} };

function pairUp(flow: string[]) {
  let run: number[] = [];
  const flush = () => {
    if (run.length % 2 === 1) flow[run[run.length - 1]] = "full";
    run = [];
  };
  flow.forEach((f, i) => {
    if (f === "half") run.push(i);
    else flush();
  });
  flush();
}

function halfPartner(flow: string[], i: number) {
  // count halves in the current run up to i to know if i is first or second
  let start = i;
  while (start > 0 && flow[start - 1] === "half") start--;
  const pos = i - start;
  return pos % 2 === 0 ? (flow[i + 1] === "half" ? i + 1 : -1) : i - 1;
}

export function isFiller<T>(p: Placed<T> | Filler): p is Filler {
  return "filler" in p;
}

/** The grid shape a piece's fit asks for (wide, square, tall), from the middle of its range */
export function shapeOfFit(fit: Fit, fallback: TileShape): TileShape {
  if (fit[0] <= 0) return fallback; // fits any box: its own shape decides
  const mid = Math.sqrt(fit[0] * Math.min(fit[1], 4));
  return mid < 0.85 ? "tall" : mid > 1.25 ? "wide" : "square";
}
