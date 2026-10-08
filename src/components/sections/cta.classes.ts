/**
 * Class names for cta.css, the global stylesheet the root layout loads (src/app/layout.tsx).
 * Global CSS, not a CSS module (1 Oct 2026, r3-D-1). The closing card is on almost every route;
 * as a module it tied every page's module CSS into one 94 KB render-blocking file, because
 * Turbopack merges the module CSS of routes that share a module (docs/SEO-BUILD-STATUS.md §5,
 * CSS note). src/app/layout.tsx loads it once, right after globals.css.
 * Class names carry the cta- prefix; cta.classes.ts maps the module's old keys.
 * Same keys as the CSS module this replaces, so call sites keep `s.chip`. Every name carries
 * the "cta-" prefix; a class added to the CSS needs its key here too.
 */
const s: Readonly<Record<string, string>> = {
  ask: "cta-ask",
  askArrow: "cta-askArrow",
  askCh: "cta-askCh",
  askLayer: "cta-askLayer",
  askLine: "cta-askLine",
  askPhrase: "cta-askPhrase",
  askStage: "cta-askStage",
  askTag: "cta-askTag",
  card: "cta-card",
  in: "cta-in",
  lead: "cta-lead",
};
export default s;
