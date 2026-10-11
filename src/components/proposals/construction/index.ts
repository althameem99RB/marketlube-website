/**
 * Lintora (the construction ERP proposal's product): the UI kit and its pieces.
 *
 *   <ConstructionScreens screens={proposal.screens} productName="Lintora" />        the sixteen screens, interactive (client)
 *   <ConstructionScreensPrint screens={proposal.screens} productName="Lintora" />   all sixteen, two per A4 sheet (print only)
 *   <ConstructionHero productName="Lintora" />                                      the laptop and the phone (the page's hero)
 *
 * The page imports each from its own file (src/app/proposals/construction-erp-software/kit.tsx), never from here,
 * so nothing it does not draw reaches its bundle. The dev previews: /dev/proposal-tour?kit=construction&view=screens,
 * &view=print and &view=hero. The tour comes later.
 */
export { LintoraLockup, LintoraMark } from "./logo";
export { DesktopFrame, LaptopFrame, PhoneFrame, TabletFrame, HeroComposition } from "./frames";
export { PRODUCT } from "./data";
export { ConstructionScreens } from "./ConstructionScreens";
export { ConstructionScreensPrint } from "./ConstructionScreensPrint";
export { ConstructionHero } from "./Hero";
export { AREAS, DEFAULT_SCREENS, SCREEN_DEFS, SCREEN_ORDER, framed, renderScreen, type Frame, type ScreenId, type ScreenMeta } from "./registry";
