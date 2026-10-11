/**
 * Tailora (the pet care proposal's product): the UI kit and its pieces.
 *
 *   <TailoraScreens screens={proposal.screens} productName="Tailora" />        the twelve screens, interactive (client)
 *   <TailoraScreensPrint screens={proposal.screens} productName="Tailora" />   all twelve, two per A4 sheet (print only)
 *   <TailoraHero productName="Tailora" />                                      the laptop and the phone (the page's hero)
 *   <TailoraTour t={ms} />                                                     the tour at time t (1280 x 720, deterministic)
 *
 * The page imports each from its own file (src/app/proposals/pet-care-management-software/kit.tsx), never from
 * here, so the tour's CSS stays off the page. The tour's stage (TailoraTourStage, a client component) is imported
 * by its dev page directly: /dev/proposal-tour?kit=pets&record=1.
 */
export { TailoraLockup, TailoraMark } from "./logo";
export { DesktopFrame, LaptopFrame, PhoneFrame, TabletFrame, HeroComposition } from "./frames";
export { PRODUCT } from "./data";
export { TailoraScreens } from "./TailoraScreens";
export { TailoraScreensPrint } from "./TailoraScreensPrint";
export { TailoraHero } from "./Hero";
export { TailoraTour, TOUR_DURATION, TOUR_EVENTS, TOUR_SCENES, TOUR_SIZE, type TourEvent } from "./TailoraTour";
export { DEFAULT_SCREENS, SCREEN_DEFS, renderScreen, type ScreenId, type ScreenMeta } from "./registry";
