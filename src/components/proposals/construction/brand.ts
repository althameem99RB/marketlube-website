/**
 * The construction ERP's name and mark, in ONE place: set PRODUCT here and every frame's address pill, the rail, the
 * phone header and the screen labels follow. The mark is Lintora's lintel (docs/research/construction-2026-10-11/
 * brand.md §2): a night tile, an amber beam resting on two white posts. Its geometry lives in logo-art.ts (the same
 * art as the logo files and LintoraMark in logo.tsx); MARK below is that art on the kit's 32 grid.
 * Plain TypeScript (no JSX): ProductMark in kit.tsx draws it.
 */
import { LINTORA_COLORS, TILE_RADIUS, markShapes } from "./logo-art";

/** The product's name as every screen prints it */
export const PRODUCT = "Lintora";

/** The mark, drawn on a 32 x 32 grid: a tile and the shapes on it */
export const MARK = {
  /** the tile's fill (night) and its corner radius on the 32 grid */
  tile: LINTORA_COLORS.night,
  radius: TILE_RADIUS / 2,
  /**
   * The tile's hairline (so it reads on the night rail), then the amber beam and the two white posts. The hairline
   * is the dark-ground version of the mark (brand.md §2.2): ProductMark sits on the rail; in the phone's light
   * header it shows only as a faint rim.
   */
  shapes: markShapes(0.5, true),
} as const;
