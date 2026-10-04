/**
 * Contact-sheet layout for the home work wall. Pure math, shared by the
 * server (first-paint positions) and the client (every shuffle), so tiles
 * never pop on hydration.
 *
 * Everything is measured in ROW HEIGHTS: a card with aspect 1.6 is 1.6
 * row heights wide. CSS multiplies by `--rh`, so one number rescales the
 * whole wall per breakpoint.
 *
 * Every card keeps ONE width for its whole life (its aspect), so a shuffle
 * only ever moves cards: a translate, which runs on the compositor, never a
 * width animation (layout and repaint on every frame of every flight).
 * Rows are not justified; each row is filled until it is at least as wide
 * as the plane and is centred on it, so its ends overhang the plane's edges
 * by a little, where the drift and the pointer pan never reach.
 *
 * Which card goes in which row (centre-out, the newest work first) is
 * deal.ts: the server's first deal and the engine's later ones need it,
 * the page's first download (WallStage) only places the first deal.
 */

export interface WallBox {
  /** left edge, in row heights */
  x: number;
  /** top edge, in row heights */
  y: number;
  /** width, in row heights (height is always 1) */
  w: number;
}

/** Gap between tiles, in row heights (≈2px at a 240px row): printed cards butted together */
export const WALL_GAP = 0.008;

/**
 * Media card shapes: tall (reels, phones, 3:4 films), square, 4:3-ish, wide
 * (screens, brand pages, 16:9). A piece only ever swaps into a card of its
 * own shape (object-cover crops the difference).
 */
export const CLASS_ASPECT = [0.6, 1, 1.3, 1.6] as const;
export const classOf = (r: number) => (r < 0.85 ? 0 : r < 1.18 ? 1 : r < 1.47 ? 2 : 3);
/** A card's width varies a little around its shape's (organic rhythm); sizes lists use the widest */
export const CLASS_JITTER = 0.035;

/** Height of `rowCount` rows plus the gaps between them */
export function wallHeight(rowCount: number, gap = WALL_GAP): number {
  return Math.max(1, rowCount) * (1 + gap) - gap;
}

/** Lay rows of card indices out at their own widths, each row centred on a plane `width` wide */
export function placeRows(aspects: readonly number[], rows: readonly number[][], width: number, gap = WALL_GAP): WallBox[] {
  const boxes: WallBox[] = aspects.map((a) => ({ x: 0, y: 0, w: a }));
  rows.forEach((row, r) => {
    const total = row.reduce((s, i) => s + aspects[i], 0) + Math.max(0, row.length - 1) * gap;
    let x = (width - total) / 2;
    for (const i of row) {
      boxes[i] = { x, y: r * (1 + gap), w: aspects[i] };
      x += aspects[i] + gap;
    }
  });
  return boxes;
}

/** Centre of a box relative to the plane's centre, in row heights */
export function offCentre(b: WallBox, width: number, height: number): { cx: number; cy: number } {
  return { cx: b.x + b.w / 2 - width / 2, cy: b.y + 0.5 - height / 2 };
}

/**
 * The first view's core: the three rows above the copy on a phone (rows 1
 * to 3; a phone's copy covers the bottom half) and the middle of a laptop's
 * first look, ±1.9 row heights across (a phone shows ±1.5).
 */
export function inCore(b: WallBox, width: number, height: number): boolean {
  const { cx, cy } = offCentre(b, width, height);
  return Math.abs(cx) < 1.9 && cy > -2.6 && cy < 0.6;
}

/**
 * On a phone, the rows under the copy and the top row under the nav wait for
 * the first scroll, tap or key, or the wall's first deal (wall.module.css
 * [data-defer], WallStage data-ready): they are on screen but barely seen,
 * so a visitor who reads the copy and moves on never downloads them.
 */
export function isDeferred(b: WallBox, width: number, height: number): boolean {
  const { cy } = offCentre(b, width, height);
  return !inCore(b, width, height) && (cy >= 0.6 || cy <= -2.6);
}

/** First-paint entrance delay (ms): the wall deals itself out from the centre */
export function entranceDelay(b: WallBox, width: number, height: number): number {
  const { cx, cy } = offCentre(b, width, height);
  return Math.round(80 + Math.hypot(cx, cy * 1.25) * 95);
}
