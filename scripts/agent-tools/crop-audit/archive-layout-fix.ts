/*
 * REFERENCE ONLY (crop audit of 7 Oct 2026, kept with the audit's tools): the fit-aware /work packer the
 * audit sketched before the fix. The site's packer is src/app/work/_components/archive-layout.ts; nothing
 * imports this file.
 */
/**
 * Archive grid packer for /work (pure + client-safe — no content imports).
 *
 * Desktop (lg): items are poured into row templates on a 12-column grid.
 * Every tile in a row shares one media height, so a row reads as one
 * designed strip; slot widths are chosen to suit what goes in them (tall
 * reels and phone mockups get narrow slots, websites get the wide ones).
 * A short look-ahead lets the right shape jump a couple of places forward
 * without scrambling the curated order.
 *
 * Tablet (md) and phone: the same DOM re-flows — row features go full
 * width, tall/square neighbours pair up two-by-two so the phone layout
 * alternates big and small instead of one endless column. Phone media
 * ratios are a touch shorter than tablet ones (mobile plan: /work ≤ 11.5
 * screens with every client project shown).
 */

export type TileShape = "wide" | "square" | "tall";
type Height = "L" | "M" | "S";

interface Slot {
  span: number;
  /** shapes that fit this slot without an ugly crop, best first */
  accepts: TileShape[];
}

interface Template {
  height: Height;
  slots: Slot[];
}

const ANY: TileShape[] = ["wide", "square", "tall"];

/** Client work: generous, varied rhythm */
const REAL: Template[] = [
  { height: "L", slots: [{ span: 7, accepts: ["wide"] }, { span: 5, accepts: ["square", "tall"] }] },
  { height: "M", slots: [{ span: 4, accepts: ["square", "wide"] }, { span: 4, accepts: ["square", "wide"] }, { span: 4, accepts: ["square", "wide"] }] },
  { height: "M", slots: [{ span: 3, accepts: ["tall"] }, { span: 3, accepts: ["tall", "square"] }, { span: 6, accepts: ["wide", "square"] }] },
  { height: "L", slots: [{ span: 4, accepts: ["tall", "square"] }, { span: 8, accepts: ["wide"] }] },
  { height: "M", slots: [{ span: 4, accepts: ["square", "wide"] }, { span: 4, accepts: ["square", "wide"] }, { span: 4, accepts: ["square", "wide"] }] },
  { height: "M", slots: [{ span: 6, accepts: ["wide", "square"] }, { span: 3, accepts: ["tall"] }, { span: 3, accepts: ["tall", "square"] }] },
];

/** Concept lab: denser, quieter */
const CONCEPT: Template[] = [
  { height: "S", slots: [{ span: 3, accepts: ANY }, { span: 3, accepts: ANY }, { span: 3, accepts: ANY }, { span: 3, accepts: ANY }] },
  { height: "M", slots: [{ span: 6, accepts: ["wide"] }, { span: 6, accepts: ["wide"] }] },
  { height: "S", slots: [{ span: 3, accepts: ANY }, { span: 3, accepts: ANY }, { span: 3, accepts: ANY }, { span: 3, accepts: ANY }] },
  { height: "M", slots: [{ span: 4, accepts: ["square", "wide"] }, { span: 4, accepts: ANY }, { span: 4, accepts: ["square", "wide"] }] },
];

/** Items per full concept cycle — the "Load more" batch */
export const CONCEPT_BATCH = CONCEPT.reduce((n, t) => n + t.slots.length, 0);

const TAIL: Record<number, Template> = {
  1: { height: "M", slots: [{ span: 6, accepts: ANY }] },
  2: { height: "M", slots: [{ span: 6, accepts: ANY }, { span: 6, accepts: ANY }] },
  3: { height: "M", slots: [{ span: 4, accepts: ANY }, { span: 4, accepts: ANY }, { span: 4, accepts: ANY }] },
};

const LOOKAHEAD = 5;

/*
 * PROPOSED (crop audit, 7 Oct 2026): a piece fits a slot when the slot's box aspect, across lg
 * widths (1024 to 1920), stays inside the piece's safe range [lo, hi] (the box aspects at which
 * object-cover keeps its whole subject: R * subjectWidth .. R / subjectHeight). Slot ranges are
 * measured on the build (12 columns, gap 24 px, container 957 to 1440 px; row heights L/M/S).
 */
const SLOT_RANGE: Record<string, [number, number]> = {
  "3M": [0.85, 0.92], "4M": [1.165, 1.25], "6M": [1.79, 1.91], "4L": [0.84, 0.88], "5L": [1.06, 1.12],
  "7L": [1.5, 1.59], "8L": [1.73, 1.82], "3S": [1.0, 1.25], "6S": [2.0, 2.6], "12M": [3.6, 4.2], "12L": [2.6, 2.9],
};
const TOL = 0.04;
function fits(it: { lo?: number; hi?: number; shape: TileShape }, span: number, height: Height, accepts: TileShape[]): boolean {
  const r = SLOT_RANGE[`${span}${height}`];
  if (it.lo === undefined || it.hi === undefined || !r) return accepts.includes(it.shape);
  return r[0] >= it.lo * (1 - TOL) && r[1] <= it.hi * (1 + TOL);
}

/** Extra rows for filtered views whose pieces are mostly portrait or square (social, video) */
const EXTRA: Template[] = [
  { height: "M", slots: [{ span: 3, accepts: ["tall"] }, { span: 3, accepts: ["tall"] }, { span: 3, accepts: ["tall"] }, { span: 3, accepts: ["tall"] }] },
  { height: "L", slots: [{ span: 4, accepts: ["tall", "square"] }, { span: 4, accepts: ["tall", "square"] }, { span: 4, accepts: ["tall", "square"] }] },
  { height: "M", slots: [{ span: 4, accepts: ["square", "wide"] }, { span: 4, accepts: ["square", "wide"] }, { span: 4, accepts: ["square", "wide"] }] },
];

/** Fill a template from the look-ahead with pieces that fit; -1 where none does */
function tryFill<T extends { shape: TileShape; lo?: number; hi?: number }>(tpl: Template, queue: T[]): number[] {
  const window = queue.slice(0, LOOKAHEAD + 3);
  const used = new Set<number>();
  return tpl.slots.map((slot) => {
    const i = window.findIndex((q, k) => !used.has(k) && fits(q, slot.span, tpl.height, slot.accepts));
    if (i >= 0) used.add(i);
    return i;
  });
}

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
}

/** A tile that only fills a hole: rendered as a "start a project" card */
export interface Filler {
  filler: true;
  span: number;
  height: Height;
  cell: string;
  media: string;
}

const LG_SPAN: Record<number, string> = {
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  8: "lg:col-span-8",
  12: "lg:col-span-12",
};

const LG_H: Record<Height, string> = {
  L: "lg:aspect-auto lg:h-[clamp(360px,34vw,540px)]",
  M: "lg:aspect-auto lg:h-[clamp(260px,24vw,380px)]",
  S: "lg:aspect-auto lg:h-[clamp(220px,18.5vw,290px)]",
};

type Raw<T> = { item: T | null; shape: TileShape; span: number; height: Height; feature: boolean };

export function packArchive<T extends { shape: TileShape; lo?: number; hi?: number }>(
  items: T[],
  kind: "real" | "concept",
  withFiller = false,
): (Placed<T> | Filler)[] {
  const templates = kind === "real" ? REAL : CONCEPT;
  const queue = [...items];
  const raw: Raw<T>[] = [];
  let t = 0;

  while (queue.length) {
    // the scheduled row first; if its slots can't all take a piece that fits, the first other row
    // (the rotation, then the portrait and square rows) that can; a short queue tries every row that
    // its pieces could fill, the filler card closing the rest
    const order = [...templates.slice(t % templates.length), ...templates.slice(0, t % templates.length), ...EXTRA];
    let tpl = order[0];
    let picks = tryFill(tpl, queue);
    if (picks.includes(-1)) {
      let best: { tpl: Template; picks: number[] } | null = null;
      for (const cand of order) {
        const p = tryFill(cand, queue);
        const ok = p.filter((x) => x >= 0).length;
        if (!p.includes(-1)) { best = { tpl: cand, picks: p }; break; }
        // a partial row (the tail): its fitted slots, the filler takes the rest
        if (!best || ok > best.picks.filter((x) => x >= 0).length) best = { tpl: cand, picks: p };
      }
      tpl = best!.tpl;
      picks = best!.picks;
    }
    t++;
    const row: Raw<T>[] = [];
    const window = queue.slice(0, LOOKAHEAD + 3);
    const chosen: T[] = [];
    tpl.slots.forEach((slot, k) => {
      if (picks[k] < 0) return;
      const item = window[picks[k]];
      chosen.push(item);
      row.push({ item, shape: item.shape, span: slot.span, height: tpl.height, feature: slot.span >= 7 });
    });
    // nothing fits anywhere (a piece no slot suits): it takes the scheduled slot, and the tile's
    // contain safety net shows it whole
    if (!row.length) {
      const item = queue[0];
      chosen.push(item);
      row.push({ item, shape: item.shape, span: tpl.slots[0].span, height: tpl.height, feature: tpl.slots[0].span >= 7 });
    }
    for (const c of chosen) queue.splice(queue.indexOf(c), 1);
    const used = row.reduce((n, r) => n + r.span, 0);
    if (used < 12) {
      if (withFiller) row.push({ item: null, shape: "wide", span: 12 - used, height: tpl.height, feature: false });
      else row[row.length - 1].span += 12 - used;
    }
    raw.push(...row);
  }

  return responsive(raw, kind);
}

/**
 * md + phone flow. Features (and anything wide on phones) run full width;
 * the rest pair up. A lone half is promoted to full width so rows never
 * leave a hole.
 */
function responsive<T>(raw: Raw<T>[], kind: "real" | "concept"): (Placed<T> | Filler)[] {
  // Concept mockups are drawn to survive 4:5, so the lab runs two-up on phones
  const sm = raw.map((r) =>
    kind === "concept" ? (r.item ? "half" : "full") : r.feature || r.shape === "wide" ? "full" : "half",
  );
  const md = raw.map((r) => (r.feature ? "full" : "half"));
  pairUp(sm);
  pairUp(md);

  return raw.map((r, i) => {
    const pairTall = (flow: string[]) => {
      if (flow[i] !== "half") return false;
      // my partner is the neighbour that shares my half-row
      const partner = halfPartner(flow, i);
      return r.shape === "tall" && partner !== -1 && raw[partner].shape === "tall";
    };
    // Phones (< 768) keep the page short without hiding anything: full-width
    // pieces run 3:2 (landscape) or 5:4 (square), and a client pair with no
    // tall piece in it sits square instead of 4:5. Concept mockups keep 4:5.
    const pairSquare = () => {
      if (kind !== "real" || sm[i] !== "half") return false;
      const partner = halfPartner(sm, i);
      return partner !== -1 && r.shape !== "tall" && raw[partner].shape !== "tall";
    };
    const smCell = sm[i] === "full" ? "col-span-2" : "col-span-1";
    const mdCell = md[i] === "full" ? "md:col-span-12" : "md:col-span-6";
    const smMedia =
      sm[i] === "full"
        ? !r.item
          ? "aspect-[2/1]" // the "start a project" filler: a short colour band on phones
          : r.shape === "wide"
            ? "aspect-[3/2]"
            : r.shape === "square"
              ? "aspect-[5/4]"
              : "aspect-square"
        : pairTall(sm)
          ? "aspect-[3/4]"
          : pairSquare()
            ? "aspect-square"
            : "aspect-[4/5]";
    const mdMedia = md[i] === "full" ? "md:aspect-[16/9]" : pairTall(md) ? "md:aspect-[4/5]" : "md:aspect-[4/3]";
    const cell = `${smCell} ${mdCell} ${LG_SPAN[r.span] ?? "lg:col-span-4"}`;
    const media = `${smMedia} ${mdMedia} ${LG_H[r.height]}`;
    if (!r.item) return { filler: true, span: r.span, height: r.height, cell, media } satisfies Filler;
    return { item: r.item, span: r.span, height: r.height, feature: r.feature, cell, media };
  });
}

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
