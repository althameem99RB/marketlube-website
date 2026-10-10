/**
 * SafarDesk (the school transport proposal's product): sample screens and tour.
 *
 *   <TransportScreens screens={proposal.screens} />       interactive, client
 *   <TransportScreensPrint screens={proposal.screens} />  all nine, two per A4 page (print only)
 *   <TransportTour t={ms} />                               the 58 s narrated tour at time t (1280 x 720)
 *
 * `screens` is the proposal content's `screens` array ({ id, role, title,
 * caption }); ids it doesn't know are skipped, and with no array the
 * built-in DEFAULT_SCREENS are used. All data is made up (data.ts).
 */
export { TransportScreens } from "./TransportScreens";
export { TransportScreensPrint } from "./TransportScreensPrint";
export { TransportTour, TOUR_DURATION, TOUR_SIZE } from "./TransportTour";
export { DEFAULT_SCREENS, type ScreenId, type ScreenMeta } from "./registry";
