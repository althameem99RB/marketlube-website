/**
 * Shared timing and the resting transform for every mover (relays, site
 * scrolls). A plain module with no dependencies, so a page that only needs
 * a constant never pulls a motion engine into its first load.
 */

/** The change: 900 ms, ease in-out, the old layer drifting a little under the new one */
export const RELAY_MS = 900;
export const RELAY_EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
/** Between changes in a section (the process story uses 3.8 s) */
export const RELAY_INTERVAL = 3400;
/** First change after the group is in view and revealed */
export const RELAY_START = 2400;
/** The next slide is fetched and decoded this long before its turn */
export const RELAY_PRELOAD = 1200;
/**
 * Every layer carries a transform at rest (toggling one on or off costs a
 * layout). A 2D one: a 3D transform would also promote every resting layer
 * to its own compositor layer (layerize cost while the page scrolls); an
 * element that animates is promoted for the animation anyway.
 */
export const REST = "translate(0px, 0px)";
