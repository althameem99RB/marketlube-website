/**
 * Odanta (the dental clinic software proposal's product): the UI kit.
 *
 *   <DesktopFrame title="Clinic dashboard" route="/today">
 *     <OdantaRoot label="Sample screen: Odanta clinic dashboard (sample data)">
 *       <AppShell active="today">…</AppShell>
 *     </OdantaRoot>
 *   </DesktopFrame>
 *
 * The kit (kit.tsx: the root, the shell, the atoms, the phone shell and the
 * shared screen types), the charts (charts.tsx), the frames (frames.tsx),
 * the formats (format.ts) and the sample data (data.ts; every screen says
 * "Sample data"). The screen groups import the sibling files directly.
 *
 * The proposal page's pieces (lane J):
 *
 *   <DentalScreens screens={proposal.screens} productName="Odanta" />       the ten screens, interactive (client)
 *   <DentalScreensPrint screens={proposal.screens} productName="Odanta" />  all ten, two per A4 sheet, then the extra sheets (print only)
 *   <DentalTour t={ms} />                                                  the narrated tour at time t (1280 x 720, deterministic)
 *
 * `screens` is the proposal content's `screens` array ({ id, role, title,
 * caption, addOn?, proof? }); ids it doesn't know are skipped, and with no
 * array the built-in DEFAULT_SCREENS (plan §4.2) are used. The tour's stage
 * (DentalTourStage, a client component) is imported by its dev page
 * directly: /dev/dental-tour?record=1 (/dev/proposal-tour?kit=dental redirects there).
 */
export {
  AddOnChip,
  AiAvatar,
  AiTag,
  AlertBox,
  Accent,
  AppShell,
  Avatar,
  BranchSwitch,
  Btn,
  Card,
  ChannelChip,
  ChatBubble,
  Chip,
  CLINIC_TABS,
  ConfirmCard,
  DESK_CANVAS,
  DESK_LAYOUT,
  Drawer,
  FlowStep,
  IconBtn,
  Inr,
  Legend,
  Mark,
  MarkGlyph,
  MaskedPhone,
  NAV,
  OdantaRoot,
  PATIENT_TABS,
  PHONE_CANVAS,
  PageBody,
  PhoneShell,
  PillTabs,
  ProfileChip,
  Rail,
  RuleChain,
  SampleBadge,
  Skel,
  Stat,
  StatusChip,
  Switch,
  Tile,
  Toast,
  ToothGlyph,
  ToothLegend,
  TopBar,
  TourCursor,
  TranscriptLine,
  VisitBlock,
  WarnBox,
  WaveBars,
  avatarClass,
  cueK,
  cx,
  fontClass,
  kitStyles,
  outfit,
  px,
  ringFor,
  ringOf,
  ringStyle,
  rise,
  slotClass,
  toneClass,
  type Box,
  type BtnKind,
  type FlowKind,
  type NavKey,
  type PhoneTab,
  type PillTab,
  type ScreenProps,
  type TopBarAction,
  type TourCue,
} from "./kit";
export { Bars, Donut, Gauge, MiniMonth, Spark, StackBar, SteppedBars, WeekStrip, barPath, monotonePath, type Series } from "./charts";
export { DESK_FRAME, DesktopFrame, PHONE_FRAME, PhoneFrame } from "./frames";
export { PRODUCT } from "./data";
export { DentalScreens } from "./DentalScreens";
export { DentalScreensPrint } from "./DentalScreensPrint";
export { DentalTour, TOUR_DURATION, TOUR_EVENTS, TOUR_SCENES, TOUR_SIZE, type TourEvent } from "./DentalTour";
export { DEFAULT_SCREENS, SCREEN_DEFS, renderScreen, type ScreenId, type ScreenMeta } from "./registry";
