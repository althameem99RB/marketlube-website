/**
 * Class names for site-scroll.css, the global stylesheet the root layout loads (src/app/layout.tsx).
 * Global CSS, not a CSS module (1 Oct 2026, r3-D-1). The living site captures run on almost
 * every route (the closing card's site tile);
 * as a module it tied every page's module CSS into one 94 KB render-blocking file, because
 * Turbopack merges the module CSS of routes that share a module (docs/SEO-BUILD-STATUS.md §5,
 * CSS note). src/app/layout.tsx loads it once, right after globals.css.
 * Class names carry the ss- prefix; site-scroll.classes.ts maps the module's old keys.
 * Same keys as the CSS module this replaces, so call sites keep `s.chip`. Every name carries
 * the "ss-" prefix; a class added to the CSS needs its key here too.
 */
const s: Readonly<Record<string, string>> = {
  bar: "ss-bar",
  barCtrl: "ss-barCtrl",
  below: "ss-below",
  bleed: "ss-bleed",
  browser: "ss-browser",
  dots: "ss-dots",
  fill: "ss-fill",
  frame: "ss-frame",
  layer: "ss-layer",
  layers: "ss-layers",
  parent: "ss-parent",
  phone: "ss-phone",
  pin: "ss-pin",
  screen: "ss-screen",
  shot: "ss-shot",
  siteBar: "ss-siteBar",
  track: "ss-track",
  url: "ss-url",
};
export default s;
