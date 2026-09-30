/**
 * Justified contact-sheet layout for the home work wall. Pure math, shared
 * by the server (first-paint positions) and the client (shuffle), so tiles
 * never pop on hydration.
 *
 * Everything is measured in ROW HEIGHTS: a tile with aspect 1.4 is 1.4
 * row-heights wide before its row is justified. CSS multiplies by `--rh`,
 * so one number rescales the whole wall per breakpoint.
 */

export interface WallBox {
  /** left edge, in row heights */
  x: number;
  /** top edge, in row heights */
  y: number;
  /** justified width, in row heights (height is always 1) */
  w: number;
}

export interface WallLayout {
  boxes: WallBox[];
  width: number;
  height: number;
}

/** Gap between tiles, in row heights (≈2px at a 240px row) — printed cards butted together */
export const WALL_GAP = 0.008;

/** Wall width that lets `rowCount` balanced rows justify with ~no stretch */
export function wallWidth(aspects: number[], rowCount: number, gap = WALL_GAP): number {
  if (!aspects.length || rowCount < 1) return 1;
  const sum = aspects.reduce((s, a) => s + a, 0);
  return sum / rowCount + Math.max(0, aspects.length / rowCount - 1) * gap;
}

/** Height of `rowCount` rows plus the gaps between them */
export function wallHeight(rowCount: number, gap = WALL_GAP): number {
  return Math.max(1, rowCount) * (1 + gap) - gap;
}

/**
 * Justify explicit rows (arrays of tile indices) to `width`. Every row
 * keeps height 1; widths stretch or shrink by the row's own factor —
 * media is object-cover and word type is container-sized, so small
 * aspect changes are invisible.
 */
export function layoutRows(
  aspects: number[],
  rows: number[][],
  width: number,
  gap = WALL_GAP,
): WallLayout {
  const boxes: WallBox[] = aspects.map(() => ({ x: 0, y: 0, w: 1 }));
  let r = 0;
  for (const row of rows) {
    if (!row.length) continue;
    const sum = row.reduce((s, i) => s + aspects[i], 0) || 1;
    const k = (width - (row.length - 1) * gap) / sum;
    let x = 0;
    for (const i of row) {
      const w = aspects[i] * k;
      boxes[i] = { x, y: r * (1 + gap), w };
      x += w + gap;
    }
    r++;
  }
  return { boxes, width, height: wallHeight(r, gap) };
}

/**
 * Split an ordering into `rowCount` rows of near-equal total aspect: each
 * tile lands in the row where its centre falls along the running sum.
 */
export function partition(order: number[], aspects: number[], rowCount: number): number[][] {
  const count = Math.max(1, Math.min(rowCount, order.length));
  const rows: number[][] = Array.from({ length: count }, () => []);
  const total = order.reduce((s, i) => s + aspects[i], 0);
  const target = total / count || 1;
  let run = 0;
  for (const i of order) {
    const r = Math.min(count - 1, Math.floor((run + aspects[i] / 2) / target));
    rows[r].push(i);
    run += aspects[i];
  }
  return rows.filter((row) => row.length);
}

function shuffleInPlace<T>(arr: T[], rng: () => number): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * A new deal for the shuffle button. Pure random clumps big word tiles
 * together, so words are spread through the sequence by error diffusion
 * (never two in a row), and the `anchor` tile ("hi") lands between two
 * media tiles inside the band the first view shows.
 */
export function deal(isWord: boolean[], anchor = -1, rng: () => number = Math.random): number[] {
  const n = isWord.length;
  const words: number[] = [];
  const media: number[] = [];
  isWord.forEach((w, i) => {
    if (i !== anchor) (w ? words : media).push(i);
  });
  shuffleInPlace(words, rng);
  shuffleInPlace(media, rng);

  const total = words.length + media.length;
  const ratio = total ? words.length / total : 0;
  const out: number[] = [];
  let placed = 0;
  let prevWord = false;
  for (let p = 0; p < total; p++) {
    const behind = (p + 1) * ratio - placed + (rng() - 0.5) * 0.6;
    const takeWord: boolean = words.length > 0 && (media.length === 0 || (!prevWord && behind > 0.5));
    out.push(takeWord ? words.pop()! : media.pop()!);
    if (takeWord) placed++;
    prevWord = takeWord;
  }

  if (anchor >= 0 && anchor < n) {
    const lo = Math.floor(out.length * 0.3);
    const hi = Math.max(lo + 1, Math.floor(out.length * 0.5));
    const calm: number[] = [];
    for (let p = lo; p <= Math.min(hi, out.length); p++) {
      if (!isWord[out[p - 1]] && !isWord[out[p]]) calm.push(p);
    }
    const at = calm.length ? calm[Math.floor(rng() * calm.length)] : Math.min(lo, out.length);
    out.splice(at, 0, anchor);
  }
  return out;
}
