/**
 * The render side of a living capture (docs/progress/site-scroll-api.md):
 * the first layer's HTML, the same on the server and in the browser. The
 * engine that moves it (./scroll-motion.ts) loads only when a frame nears
 * the viewport, so a page's first load never carries it.
 */
import { getImageProps } from "next/image";
import { chipInner, esc, imgTag } from "./motion-util";
import { REST } from "./motion-constants";

export type Shot = {
  id?: string;
  label: string;
  domain?: string;
  src: string;
  width: number;
  height: number;
  vw: number;
  vh: number;
  bg: string;
  pin: number;
  /** the site's own bottom bar, pinned over the page (image px) */
  bar?: { src: string; width: number; height: number; bottom: number };
  alt?: string;
};

export const HOLD_TOP = 1600;
export const HOLD_BOTTOM = 1200;

/** kind: the chip's " · craft" part (work-slider.module.css chipKind), hidden in a narrow tile */
export type StageClasses = { layer: string; track: string; shot: string; pin: string; bar: string; chip: string; kind?: string };

/**
 * The site's own bottom bar over the page, where the phone shows it: as wide
 * as the frame (the capture's own width, so the same scale as the page) and
 * its gap to the screen's edge as a share of one screen. Decorative: the
 * capture's alt describes the page.
 */
export function barStyle(shot: Shot): string {
  const b = shot.bar;
  if (!b) return "";
  const screen = (shot.vh * shot.width) / shot.vw; // one screen in image px
  return `bottom:${((100 * b.bottom) / screen).toFixed(3)}%;aspect-ratio:${b.width}/${b.height}`;
}

/** The bar's markup (server and client); `sizes` as the frame's, the bar being as wide */
export function barHtml(shot: Shot, cls: StageClasses, sizes: string): string {
  const b = shot.bar;
  if (!b) return "";
  const props = getImageProps({ src: b.src, alt: "", width: b.width, height: b.height, sizes, loading: "lazy" }).props as unknown as Record<string, unknown>;
  return `<span class="${cls.bar}" aria-hidden="true" style="${barStyle(shot)}">${imgTag(props, { className: "" })}</span>`;
}

export function shotProps(shot: Shot, sizes: string, alt: boolean) {
  return getImageProps({
    src: shot.src,
    alt: alt ? (shot.alt ?? "") : "",
    width: shot.width,
    height: shot.height,
    sizes,
    loading: "lazy",
    fetchPriority: "low",
  }).props as unknown as Record<string, unknown>;
}

/** The first layer's HTML (server and client render the same string) */
export function siteLayerHtml(
  shot: Shot,
  cls: StageClasses,
  { sizes, alt, chip, pin }: { sizes: string; alt: boolean; chip: boolean; pin: boolean },
): string {
  const props = shotProps(shot, sizes, alt);
  const pinned =
    pin && shot.pin > 0
      ? `<span class="${cls.pin}" aria-hidden="true" style="aspect-ratio:${shot.width}/${shot.pin}">${imgTag({ ...props, alt: "" }, { className: cls.shot })}</span>`
      : "";
  return (
    `<span class="${cls.layer}" data-site="${esc(shot.id ?? "")}" style="transform:${REST};background:${esc(shot.bg)}">` +
    `<span class="${cls.track}" style="transform:${REST}">${imgTag(props, { className: cls.shot })}</span>` +
    pinned +
    barHtml(shot, cls, sizes) +
    (chip ? `<span class="${cls.chip}" aria-hidden="true">${chipInner(shot.label, cls.kind)}</span>` : "") +
    `</span>`
  );
}
