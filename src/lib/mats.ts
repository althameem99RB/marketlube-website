/**
 * A picture's mat: its four edge colours, sampled once by
 * scripts/agent-tools/mat-colors.mjs into mat-colors.json (crop fix, work
 * plan 2.5 rule 3). A tile that draws its picture whole paints its bands in
 * them (src/lib/fit.ts matStyle, the mat-x / mat-y utilities). Server only by
 * convention: pages hand the four colours to client tiles as plain props, so
 * the JSON never ships to the browser.
 */
import data from "@/lib/mat-colors.json";
import type { Mat } from "@/lib/fit";

const MATS = data.mats as Record<string, string>;

/** The mat for a picture by the raw src its tile hands next/image; undefined when it was never sampled */
export function matOf(src: string | undefined): Mat | undefined {
  const v = src ? MATS[src] : undefined;
  if (!v) return undefined;
  const [l, r, t, b] = v.split(" ").map((c) => (c && c !== "-" ? c : undefined));
  const mat: Mat = {};
  if (l) mat.l = l;
  if (r) mat.r = r;
  if (t) mat.t = t;
  if (b) mat.b = b;
  return Object.keys(mat).length ? mat : undefined;
}
