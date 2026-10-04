/**
 * The lazy island for a group of living stills (./LiveStill.tsx), kept at
 * this path for its importers. The component itself lives in
 * ./RelayIsland.tsx (a module every page with a relay wall already loads), so
 * a page that renders no island adds no chunk to its first load; what it does
 * loads only where it renders (./live-still-island.ts).
 */
export { LiveStillIsland } from "./RelayIsland";
