/**
 * The construction ERP's name and mark, in ONE place. The product is not named yet (11 Oct 2026): set PRODUCT here
 * and every frame's address pill, the rail, the phone header and the screen labels follow. The mark is a
 * placeholder (a blueprint tile with three amber floors rising); swap MARK's paths for the real one when it exists.
 * Plain TypeScript (no JSX): ProductMark in kit.tsx draws it.
 */

/** The product's name as every screen prints it */
export const PRODUCT = "Lintora";

/** The placeholder mark, drawn on a 32 x 32 grid: a tile and the shapes on it */
export const MARK = {
  /** the tile's fill (blueprint) and its corner radius on the 32 grid */
  tile: "#2457D6",
  radius: 9,
  /** three floors rising to the right (amber, ink-safe: never text) */
  shapes: [
    { d: "M7 22.5h18v3H7z", fill: "#FFB81C" },
    { d: "M10 16.5h15v3H10z", fill: "#FFB81C" },
    { d: "M13 10.5h12v3H13z", fill: "#FFB81C" },
    { d: "M7 6.5h2.2v19H7z", fill: "#FFFFFF" },
  ],
} as const;
