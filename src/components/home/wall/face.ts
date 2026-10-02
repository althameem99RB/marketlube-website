/**
 * The wall's pictures: one set of <img> attributes, shared by the card that shows a piece
 * (WallTile) and the engine that decodes the next pieces ahead of a deal (engine.ts), so the file a
 * card asks for is the very file decoded for it.
 */
import { getImageProps } from "next/image";
import type { WallPiece } from "@/content/wall";
import { unpackSrc } from "@/components/work-slider/pack";
import { CLASS_ASPECT, CLASS_JITTER } from "./layout";

/**
 * Rendered width of an object-cover face, as a `sizes` list. Row height
 * (--rh) runs ~130px on phones, ~200px on small laptops, ~225px at
 * 1440×900 and caps at 290px; a landscape asset in a narrow tile renders
 * wider than its slot (it's height-bound), hence max(w, ratio).
 * Phones get 0.6 of the real width (row ≈ 84 instead of 140): a 3× phone
 * then takes about a 2×-density file, a difference nobody sees on a
 * dimmed, drifting wall, and the hero's images before the first scroll
 * stay well under the 900 KB budget (mobile plan §7). The site's own
 * pictures come in coarse steps (/_img 320, 480, 640…), so this also keeps
 * a wide card on a 1.75× phone on the 320 file instead of the 480 one.
 */
const PHONE_DENSITY = 0.6;
export function faceSizes(w: number, ratio: number): string {
  const k = Math.max(w, ratio);
  const px = (rh: number) => `${Math.ceil(k * rh)}px`;
  return `(max-width: 767px) ${px(140 * PHONE_DENSITY)}, (max-width: 1439px) ${px(200)}, (max-width: 1919px) ${px(240)}, ${px(290)}`;
}

/**
 * A shape's widest card: the `sizes` every card of that shape shares (a card's own width varies a
 * hair around its shape's), so a picture decoded ahead for a deal is the very file the card asks for.
 */
export const shapeWidth = (q: number) => CLASS_ASPECT[q] * (1 + CLASS_JITTER);

/**
 * next/image lists every width it knows, and the site's loader serves several of them from one file
 * (/_img/320 stands for 16 to 256): one entry per file, at the largest width it stands for. About a
 * kilobyte of the page's HTML (gzip) across the wall's cards; the browser still picks among the same
 * files.
 */
export function oneEach(srcSet?: string): string | undefined {
  if (!srcSet) return srcSet;
  const by = new Map<string, string>();
  for (const c of srcSet.split(", ")) {
    const k = c.lastIndexOf(" ");
    by.set(c.slice(0, k), c.slice(k + 1));
  }
  return Array.from(by, ([u, w]) => `${u} ${w}`).join(", ");
}

/** The picture of a piece on a card of shape width `w`: src, srcSet and sizes (plus loading for a card) */
export function faceImg(piece: Pick<WallPiece, "s" | "r">, w: number, loading: "eager" | "lazy" = "lazy") {
  const { props } = getImageProps({ src: unpackSrc(piece.s), alt: "", fill: true, sizes: faceSizes(w, piece.r), loading });
  return { src: props.src, srcSet: oneEach(props.srcSet), sizes: props.sizes, loading: props.loading, decoding: props.decoding };
}
