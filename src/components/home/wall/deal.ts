/**
 * Dealing the home work wall: which card goes in which row, centre-out,
 * the newest work first (the server's first deal, wall.ts; every later
 * deal, engine.ts). Pure maths in row heights, like layout.ts, kept apart
 * from it so the page's first download (WallStage, which only places the
 * server's first deal) leaves it out: it comes with the engine.
 */
import { WALL_GAP } from "./layout";

type Row = { c: number; L: number[]; R: number[]; lw: number; rw: number; cw: number; n: number };

const rowW = (row: Row, gap: number) => row.cw + row.lw + row.rw + Math.max(0, row.n - 1) * gap;
const rowCards = (row: Row) => [...[...row.L].reverse(), ...(row.c >= 0 ? [row.c] : []), ...row.R];

/**
 * How central a row's next place is: the row above the plane's middle first
 * (the one row a phone and a laptop both show whole, clear of the copy: a
 * phone's copy covers the bottom half, a laptop's the bottom left), then the
 * middle row and the one above, then outward along each row.
 */
function placeScore(r: number, k: number, rowCount: number): number {
  const rc = (rowCount - 1) / 2 - 0.8;
  return Math.hypot((Math.ceil(k / 2) * 1.15) / 4.5, (r - rc) / 2.6);
}

/**
 * Deal cards into `rowCount` rows, centre-out. `order` = card indices, the
 * most important first; `group` = a key per card (a client's name, or one
 * key shared by all word tiles): two cards of one group are never placed
 * side by side when the other end of the row (or the next row) avoids it,
 * and two cards of one shape (`aspects` rounded) only when nothing else
 * fits. Returns the rows (card indices, left to right), or null when some
 * row came out narrower than the plane (the caller deals again).
 */
export function dealRows(
  order: readonly number[],
  aspects: readonly number[],
  group: readonly string[],
  rowCount: number,
  width: number,
  gap = WALL_GAP,
): number[][] | null {
  const rows: Row[] = Array.from({ length: rowCount }, () => ({ c: -1, L: [], R: [], lw: 0, rw: 0, cw: 0, n: 0 }));
  const end = (row: Row, side: "L" | "R") => {
    const s = side === "L" ? row.L : row.R;
    return s.length ? s[s.length - 1] : row.c;
  };
  const shape = (i: number) => (group[i] === "w" ? -1 : Math.round(aspects[i] * 2.5));
  // 2 = same group beside it, 1 = same shape beside it, 0 = clear
  const clash = (row: Row, side: "L" | "R", i: number) => {
    const e = end(row, side);
    if (e < 0) return 0;
    return group[e] === group[i] ? 2 : shape(e) >= 0 && shape(e) === shape(i) ? 1 : 0;
  };
  const put = (row: Row, i: number, side: "L" | "R" | "C") => {
    if (side === "C") {
      row.c = i;
      row.cw = aspects[i];
    } else if (side === "L") {
      row.L.push(i);
      row.lw += aspects[i];
    } else {
      row.R.push(i);
      row.rw += aspects[i];
    }
    row.n++;
  };

  for (const i of order) {
    const open = rows.map((row, r) => ({ row, r })).filter(({ row }) => rowW(row, gap) < width);
    // every row already spans the plane: the rest overhang, the shortest row first
    const pool = open.length ? open : rows.map((row, r) => ({ row, r }));
    pool.sort((a, b) =>
      open.length ? placeScore(a.r, a.row.n, rowCount) - placeScore(b.r, b.row.n, rowCount) || a.r - b.r : rowW(a.row, gap) - rowW(b.row, gap),
    );
    // the best place, unless its neighbour there is the same client (or shape): then the row's
    // other end, then the next rows; failing all, the least bad of them
    let chosen: { row: Row; side: "L" | "R" | "C" } | null = null;
    let best = 3;
    for (const { row } of pool.slice(0, 3)) {
      if (row.n === 0) {
        chosen = { row, side: "C" };
        break;
      }
      const first: "L" | "R" = row.lw <= row.rw ? "L" : "R";
      const second: "L" | "R" = first === "L" ? "R" : "L";
      for (const side of [first, second]) {
        const c = clash(row, side, i);
        if (c < best) {
          best = c;
          chosen = { row, side };
        }
      }
      if (best === 0) break;
    }
    if (!chosen) {
      const row = pool[0].row;
      chosen = { row, side: row.n === 0 ? "C" : row.lw <= row.rw ? "L" : "R" };
    }
    put(chosen.row, i, chosen.side);
  }

  // A row short of the plane takes an outermost card from a row with room to spare
  for (let guard = 0; guard < rowCount * 4; guard++) {
    const short = rows.find((row) => rowW(row, gap) < width);
    if (!short) break;
    let moved = false;
    const donors = [...rows].sort((a, b) => rowW(b, gap) - rowW(a, gap));
    for (const d of donors) {
      if (d === short) continue;
      const spare = rowW(d, gap) - width;
      for (const side of (d.lw >= d.rw ? ["L", "R"] : ["R", "L"]) as ("L" | "R")[]) {
        const s = side === "L" ? d.L : d.R;
        const i = s[s.length - 1];
        if (i === undefined || aspects[i] + gap > spare) continue;
        s.pop();
        if (side === "L") d.lw -= aspects[i];
        else d.rw -= aspects[i];
        d.n--;
        put(short, i, short.n === 0 ? "C" : short.lw <= short.rw ? "L" : "R");
        moved = true;
        break;
      }
      if (moved) break;
    }
    if (!moved) return null;
  }
  if (rows.some((row) => rowW(row, gap) < width)) return null;
  return rows.map(rowCards);
}

/** Seeded PRNG (mulberry32): the server's deals are the same on every render of a day */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleInPlace<T>(arr: T[], rng: () => number = Math.random): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * A deal's order: the `lead` cards first (new work, centre stage) with the
 * anchor ("hi") fourth among them, then the other media at random with the
 * word tiles spread evenly between them (error diffusion: never two in a
 * row). `keep` media follow the lead in their given order instead of at
 * random (the first paint: the whole wall newest first).
 */
export function dealOrder(
  lead: readonly number[],
  media: readonly number[],
  words: readonly number[],
  anchor: number,
  rng: () => number = Math.random,
  keep = false,
  /** where "hi" goes among the lead (1: beside the first card, top centre) */
  anchorAt = 1 + Math.floor(rng() * 4),
): number[] {
  const others = media.filter((i) => !lead.includes(i));
  const rest = keep ? others : shuffleInPlace(others, rng);
  const ws = shuffleInPlace(
    words.filter((i) => i !== anchor),
    rng,
  );
  // the anchor fourth and two words among the lead, so the first view keeps its colour blocks
  const head = [...lead];
  if (anchor >= 0) head.splice(Math.min(anchorAt, head.length), 0, anchor);
  for (const at of [6, 10]) if (head.length > at && ws.length) head.splice(at, 0, ws.shift()!);
  const ratio = ws.length / Math.max(1, rest.length + ws.length);
  const out: number[] = [];
  let placed = 0;
  let prevWord = false;
  let m = 0;
  for (let p = 0; m < rest.length || placed < ws.length; p++) {
    const behind = (p + 1) * ratio - placed + (rng() - 0.5) * 0.5;
    const takeWord: boolean = placed < ws.length && (m >= rest.length || (!prevWord && behind > 0.5));
    if (takeWord) out.push(ws[placed++]);
    else out.push(rest[m++]);
    prevWord = takeWord;
  }
  return [...head, ...out];
}

/**
 * The widest plane every deal of these cards still fills: rows are only
 * filled to the plane's width, so a wider plane needs more cards. Tried
 * against `tries` seeded deals; the client deals with the same width.
 */
export function fitWidth(
  aspects: readonly number[],
  group: readonly string[],
  isWord: readonly boolean[],
  anchor: number,
  rowCount: number,
  tries = 24,
  gap = WALL_GAP,
): number {
  const total = aspects.reduce((s, a) => s + a, 0) + aspects.length * gap;
  const media = aspects.map((_, i) => i).filter((i) => !isWord[i]);
  const words = aspects.map((_, i) => i).filter((i) => isWord[i]);
  for (let w = Math.floor((total / rowCount) * 20) / 20; w > 2; w -= 0.05) {
    const rng = seeded(7);
    let ok = true;
    for (let t = 0; t < tries && ok; t++) {
      const order = dealOrder(media.slice(0, 8), media, words, anchor, rng);
      ok = dealRows(order, aspects, group, rowCount, w, gap) !== null;
    }
    if (ok) return Math.round(w * 100) / 100;
  }
  return 2;
}
