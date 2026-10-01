/**
 * Relay: a mosaic where one cell at a time slides to its next piece of work
 * (docs/progress/work-slider-spec.md 3.3). Constants, the layer markup, the
 * transition (two Web Animations on the compositor) and the preload.
 * Client only (it builds image props with next/image's getImageProps).
 */
import { getImageProps } from "next/image";
import { chipInner, decodeImage, imgTag } from "./motion-util";
import { unpackSrc } from "./pack";
import s from "./work-slider.classes";

export { RELAY_EASE, RELAY_INTERVAL, RELAY_MS, RELAY_PRELOAD, RELAY_START, REST } from "./motion-constants";
import { RELAY_EASE, RELAY_MS, REST } from "./motion-constants";

export type RelayAxis = "x" | "y";

export type LayerSlide = { src: string; label: string; alt?: string; focus?: string };

const focusStyle = (focus?: string) => (focus ? `object-position:${focus}` : undefined);

/**
 * The server-rendered first layer (same srcset as next/image) and, when
 * asked, its chip. Chips sit outside the layers (they fade, the pictures
 * slide), so a change never re-lays out text.
 */
export function layerHtml(
  slide: LayerSlide,
  {
    sizes,
    chip,
    alt,
    eager = false,
    defer = false,
  }: { sizes: string; chip: boolean; alt: boolean; eager?: boolean; defer?: boolean },
): string {
  const { props } = getImageProps({
    src: unpackSrc(slide.src),
    alt: alt ? (slide.alt ?? "") : "",
    fill: true,
    sizes,
    loading: eager ? "eager" : "lazy",
  });
  const img = imgTag(props as unknown as Record<string, unknown>, { className: s.img, style: focusStyle(slide.focus) });
  return (
    `<span class="${s.layer}" style="transform:${REST};z-index:1">` +
    (defer && !eager ? deferredImg(img) : img) +
    `</span>` +
    (chip ? `<span class="${s.chips}" aria-hidden="true">${chipHtml(slide.label, true)}</span>` : "")
  );
}

/**
 * A first frame whose picture waits for its island (RelayFrame `defer`): src, srcset and sizes
 * move to data-* and RelayIsland puts them back when the section is about a screen away, so a
 * strip far below the fold never loads with the page (perf P4: phones fetched it before the hero
 * text painted, inside Chrome's lazy-load distance). The real <img> stays in <noscript>; `.img`
 * keeps the alt text invisible (color: transparent) until then.
 */
function deferredImg(img: string): string {
  return img.replace(/ (src|srcset|sizes)="/g, ' data-$1="') + `<noscript>${img}</noscript>`;
}

export function chipHtml(label: string, on = false): string {
  return `<span class="${s.chip}" data-chip=""${on ? "" : ' style="opacity:0"'}>${chipInner(label, s.chipKind)}</span>`;
}

/** Fetch and decode a slide off the DOM, with the srcset next/image would use */
export function prepareSlide(slide: LayerSlide, sizes: string) {
  const { props } = getImageProps({ src: unpackSrc(slide.src), alt: "", fill: true, sizes });
  const out = decodeImage(props, s.img, focusStyle(slide.focus));
  return { ...out, props };
}

export const parked = (axis: RelayAxis) => (axis === "y" ? "translate(0px, 100%)" : "translate(100%, 0px)");

/**
 * The cell's second layer and every chip, built once when the relay boots
 * (one batch, off the critical path), so a change afterwards only swaps an
 * image source on a parked layer and runs two transforms: no element is
 * inserted or removed, no text changes, no layout.
 */
export function bootLayers(box: HTMLElement, labels: string[] | null, axis: RelayAxis) {
  const a = box.firstElementChild as HTMLElement;
  const b = document.createElement("span");
  b.className = s.layer;
  b.style.transform = parked(axis);
  b.style.zIndex = "0";
  const img = document.createElement("img");
  img.className = s.img;
  img.alt = "";
  img.decoding = "async";
  img.draggable = false;
  b.append(img);
  a.after(b);
  let chips: HTMLElement[] = [];
  if (labels) {
    const holder = box.querySelector<HTMLElement>(`.${s.chips}`);
    if (holder) {
      holder.insertAdjacentHTML("beforeend", labels.slice(1).map((l) => chipHtml(l)).join(""));
      chips = Array.from(holder.children) as HTMLElement[];
    }
  }
  return { layers: [a, b] as [HTMLElement, HTMLElement], chips };
}

/** Point a parked layer's image at a decoded picture (same srcset and sizes: the decoded bitmap is reused) */
export function setLayerImage(layer: HTMLElement, props: Record<string, unknown>, focus?: string) {
  const img = layer.querySelector("img") as HTMLImageElement;
  if (props.sizes) img.sizes = String(props.sizes);
  if (props.srcSet) img.srcset = String(props.srcSet);
  img.src = String(props.src);
  img.style.objectPosition = focus ?? "";
}

/**
 * Slide `next` (parked) in over `prev`: incoming 100% to 0, outgoing 0 to
 * -28% (a slight parallax under it), 900 ms, transforms only; then `prev`
 * parks out of sight, ready to be the next one in.
 */
export function slideIn(prev: HTMLElement, next: HTMLElement, axis: RelayAxis, ms = RELAY_MS): Promise<void> {
  const from = parked(axis);
  const out = axis === "y" ? "translate(0px, -28%)" : "translate(-28%, 0px)";
  next.style.zIndex = "1";
  prev.style.zIndex = "0";
  const a = next.animate([{ transform: from }, { transform: REST }], { duration: ms, easing: RELAY_EASE });
  // the animation holds `from` until it runs; at rest the layer sits at REST
  next.style.transform = REST;
  const b = prev.animate([{ transform: REST }, { transform: out }], { duration: ms, easing: RELAY_EASE, fill: "forwards" });
  const settle = () => {
    prev.style.transform = from;
    b.cancel();
  };
  return a.finished.then(settle, settle);
}

/** Swap the chips with the pictures (opacity only): out, then in */
export function showChip(chips: HTMLElement[], k: number) {
  chips.forEach((c, i) => {
    const on = i === k;
    const o = on ? "1" : "0";
    if (c.style.opacity === o || (on && c.style.opacity === "")) return;
    // the old label fades out first and the new one in after it: two labels never overlap
    c.style.transitionDuration = "150ms";
    c.style.transitionDelay = on ? "150ms" : "0ms";
    c.style.opacity = o;
  });
}
