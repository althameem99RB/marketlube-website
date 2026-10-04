/**
 * Class names for cover.css, the global stylesheet the root layout loads (src/app/layout.tsx).
 * Global CSS, not a CSS module (1 Oct 2026, r3-D-1). Blog covers show on about 54 routes;
 * as a module it tied the blog's module CSS to the home page's and other routes' (Turbopack merges
 * the module CSS of routes that share a module; docs/SEO-BUILD-STATUS.md §5, CSS note).
 * src/app/layout.tsx loads it once, right after globals.css.
 * Class names carry the bc- prefix; cover.classes.ts maps the module's old keys.
 * Same keys as the CSS module this replaces, so call sites keep `s.chip`. Every name carries
 * the "bc-" prefix; a class added to the CSS needs its key here too.
 */
const s: Readonly<Record<string, string>> = {
  big: "bc-big",
  label: "bc-label",
  photo: "bc-photo",
  root: "bc-root",
  tile: "bc-tile",
  word: "bc-word",
};
export default s;
