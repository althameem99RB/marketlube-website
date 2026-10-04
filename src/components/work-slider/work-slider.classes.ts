/**
 * Class names for work-slider.css, the global stylesheet the root layout loads (src/app/layout.tsx).
 * Global CSS, not a CSS module (1 Oct 2026, r3-D-1). The sliders and the closing card run on
 * almost every route;
 * as a module it tied every page's module CSS into one 94 KB render-blocking file, because
 * Turbopack merges the module CSS of routes that share a module (docs/SEO-BUILD-STATUS.md §5,
 * CSS note). src/app/layout.tsx loads it once, right after globals.css.
 * Class names carry the ws- prefix; work-slider.classes.ts maps the module's old keys, so call
 * sites still read s.chip.
 * Same keys as the CSS module this replaces, so call sites keep `s.chip`. Every name carries
 * the "ws-" prefix; a class added to the CSS needs its key here too.
 */
const s: Readonly<Record<string, string>> = {
  auto: "ws-auto",
  cap: "ws-cap",
  chip: "ws-chip",
  chipKind: "ws-chipKind",
  chipTop: "ws-chipTop",
  chips: "ws-chips",
  column: "ws-column",
  contain: "ws-contain",
  copy: "ws-copy",
  ctrl: "ws-ctrl",
  ctrlCream: "ws-ctrlCream",
  drift: "ws-drift",
  head: "ws-head",
  img: "ws-img",
  item: "ws-item",
  layer: "ws-layer",
  layers: "ws-layers",
  link: "ws-link",
  media: "ws-media",
  relay: "ws-relay",
  row: "ws-row",
  staticCtrl: "ws-staticCtrl",
  still: "ws-still",
  track: "ws-track",
  upLg: "ws-upLg",
  upMd: "ws-upMd",
  upSm: "ws-upSm",
  viewport: "ws-viewport",
  word: "ws-word",
  wordItem: "ws-wordItem",
  wordText: "ws-wordText",
  zoomable: "ws-zoomable",
};
export default s;
