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

export function packArchive<T extends { shape: TileShape }>(
  items: T[],
  kind: "real" | "concept",
  withFiller = false,
): (Placed<T> | Filler)[] {
  const templates = kind === "real" ? REAL : CONCEPT;
  const queue = [...items];
  const raw: Raw<T>[] = [];
  let t = 0;

  while (queue.length) {
    let tpl = templates[t % templates.length];
    if (queue.length < tpl.slots.length) tpl = TAIL[Math.min(queue.length, 3)];
    t++;
    const row: Raw<T>[] = [];
    for (const slot of tpl.slots) {
      if (!queue.length) break;
      // best fit inside the look-ahead window, preferring the slot's first choice
      let pick = -1;
      for (const want of slot.accepts) {
        pick = queue.slice(0, LOOKAHEAD).findIndex((q) => q.shape === want);
        if (pick !== -1) break;
      }
      if (pick === -1) pick = 0;
      const item = queue.splice(pick, 1)[0];
      row.push({ item, shape: item.shape, span: slot.span, height: tpl.height, feature: slot.span >= 7 });
    }
    // A lone half-row either stretches or leaves room for the filler card
    const used = row.reduce((n, r) => n + r.span, 0);
    if (used < 12) {
      if (withFiller) {
        row.push({ item: null, shape: "wide", span: 12 - used, height: tpl.height, feature: false });
      } else {
        row[row.length - 1].span += 12 - used;
      }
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
