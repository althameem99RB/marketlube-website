/**
 * Tailora's twelve sample screens by id (the proposal content's `screens[].id`): which frame each sits in (a
 * desktop browser, the front-desk or salon tablet, or the phone), whose login it shows, which rail item is lit, the
 * address pill's title and route, each screen's state and reducer, and how to draw it (renderScreen). Titles and
 * captions come from the content file; DEFAULT_SCREENS is only the fallback. The viewer (TailoraScreens), the print
 * sheets (TailoraScreensPrint), the hero and the tour all draw through here. Server-safe.
 */
import type { ReactNode } from "react";
import { ConciergeBell, Scissors, Smartphone, Stethoscope, UserCog, Warehouse, type LucideIcon } from "lucide-react";
import { PRODUCT, type RoleKey } from "./data";
import { AppShell, TailoraRoot, TourCursor, type NavKey, type TourCue } from "./kit";
import {
  ASK_DEFAULT,
  AUTOMATIONS_DEFAULT,
  AskPage,
  AutomationsPage,
  CALENDAR_DEFAULT,
  CalendarPage,
  MONEY_DEFAULT,
  MoneyPage,
  TODAY_DEFAULT,
  TodayPage,
  VOICE_DEFAULT,
  VoicePage,
  askReduce,
  automationsReduce,
  calendarReduce,
  moneyReduce,
  todayReduce,
  voiceReduce,
  type AskAction,
  type AskState,
  type AutomationsAction,
  type AutomationsState,
  type CalendarAction,
  type CalendarState,
  type MoneyAction,
  type MoneyState,
  type TodayAction,
  type TodayState,
  type VoiceAction,
  type VoiceState,
} from "./screens-office";
import {
  BOARDING_DEFAULT,
  BoardingPage,
  CONSULT_DEFAULT,
  ConsultPage,
  GROOMING_DEFAULT,
  GroomingPage,
  PET_PROFILE_DEFAULT,
  PetProfilePage,
  SHOP_DEFAULT,
  ShopPage,
  boardingReduce,
  consultReduce,
  groomingReduce,
  petProfileReduce,
  shopReduce,
  type BoardingAction,
  type BoardingState,
  type ConsultAction,
  type ConsultState,
  type GroomingAction,
  type GroomingState,
  type PetProfileAction,
  type PetProfileState,
  type ShopAction,
  type ShopState,
} from "./screens-care";
import { PARENT_APP_DEFAULT, ParentAppScreen, parentAppReduce, type ParentAppAction, type ParentAppState } from "./screens-phone";

export type ScreenId =
  | "today"
  | "ask-tailora"
  | "money"
  | "calendar"
  | "tailora-voice"
  | "automations"
  | "shop"
  | "pet-profile"
  | "consultation"
  | "grooming"
  | "boarding"
  | "parent-app";

export type ScreenMeta = { id: string; role: string; title: string; caption: string; addOn?: true; proof?: string };
export type Frame = "desktop" | "tablet" | "phone";

type Def = { frame: Frame; role: RoleKey; nav?: NavKey; bar: string; route?: string; notes?: readonly [string, string] };

export const SCREEN_DEFS: Record<ScreenId, Def> = {
  today: { frame: "desktop", role: "owner", nav: "today", bar: "Today", route: "/today" },
  "ask-tailora": { frame: "desktop", role: "owner", nav: "ask", bar: "Ask Tailora", route: "/ask" },
  money: { frame: "desktop", role: "owner", nav: "money", bar: "Bills and money", route: "/money" },
  calendar: { frame: "desktop", role: "frontDesk", nav: "calendar", bar: "Calendar", route: "/calendar" },
  "tailora-voice": { frame: "desktop", role: "frontDesk", nav: "voice", bar: "AI receptionist", route: "/calls" },
  automations: { frame: "desktop", role: "frontDesk", nav: "automations", bar: "Automations", route: "/automations" },
  shop: { frame: "tablet", role: "frontDesk", nav: "shop", bar: "Shop and stock" },
  "pet-profile": { frame: "desktop", role: "vet", nav: "pets", bar: "Pet record", route: "/pets/bruno" },
  consultation: { frame: "desktop", role: "vet", nav: "clinic", bar: "Visit notes", route: "/clinic/visits/today" },
  grooming: { frame: "tablet", role: "groomer", nav: "grooming", bar: "Grooming board" },
  boarding: { frame: "desktop", role: "boarding", nav: "boarding", bar: "Kennels and stays", route: "/boarding" },
  "parent-app": {
    frame: "phone",
    role: "parent",
    bar: "Pet parent app",
    notes: ["A phone number and a one-time code", "Opens from a WhatsApp link or the browser, and installs like an app"],
  },
};

export const isScreenId = (id: string): id is ScreenId => Object.prototype.hasOwnProperty.call(SCREEN_DEFS, id);

/** The fallback list (the content file's `screens` are the real one) */
export const DEFAULT_SCREENS: ScreenMeta[] = (Object.keys(SCREEN_DEFS) as ScreenId[]).map((id) => ({
  id,
  role: { owner: "Owner", frontDesk: "Front desk", vet: "Vet", groomer: "Groomer", boarding: "Boarding staff", parent: "Pet parent" }[SCREEN_DEFS[id].role],
  title: SCREEN_DEFS[id].bar,
  caption: "",
  ...(id === "ask-tailora" || id === "tailora-voice" ? { addOn: true as const } : {}),
}));

export function roleKeyOf(role: string, fallback: RoleKey): RoleKey {
  const r = role.toLowerCase();
  if (r.includes("parent")) return "parent";
  if (r.includes("front") || r.includes("desk")) return "frontDesk";
  if (r.includes("groom")) return "groomer";
  if (r.includes("board")) return "boarding";
  if (r.includes("vet")) return "vet";
  if (r.includes("owner")) return "owner";
  return fallback;
}

export const ROLE_ICON: Record<RoleKey, LucideIcon> = {
  owner: UserCog,
  frontDesk: ConciergeBell,
  vet: Stethoscope,
  groomer: Scissors,
  boarding: Warehouse,
  parent: Smartphone,
};

/* ———————————————— states and reducers ———————————————— */

export type ScreenStates = {
  today: TodayState;
  "ask-tailora": AskState;
  money: MoneyState;
  calendar: CalendarState;
  "tailora-voice": VoiceState;
  automations: AutomationsState;
  shop: ShopState;
  "pet-profile": PetProfileState;
  consultation: ConsultState;
  grooming: GroomingState;
  boarding: BoardingState;
  "parent-app": ParentAppState;
};
export type ScreenActions = {
  today: TodayAction;
  "ask-tailora": AskAction;
  money: MoneyAction;
  calendar: CalendarAction;
  "tailora-voice": VoiceAction;
  automations: AutomationsAction;
  shop: ShopAction;
  "pet-profile": PetProfileAction;
  consultation: ConsultAction;
  grooming: GroomingAction;
  boarding: BoardingAction;
  "parent-app": ParentAppAction;
};

export const SCREEN_DEFAULTS: ScreenStates = {
  today: TODAY_DEFAULT,
  "ask-tailora": ASK_DEFAULT,
  money: MONEY_DEFAULT,
  calendar: CALENDAR_DEFAULT,
  "tailora-voice": VOICE_DEFAULT,
  automations: AUTOMATIONS_DEFAULT,
  shop: SHOP_DEFAULT,
  "pet-profile": PET_PROFILE_DEFAULT,
  consultation: CONSULT_DEFAULT,
  grooming: GROOMING_DEFAULT,
  boarding: BOARDING_DEFAULT,
  "parent-app": PARENT_APP_DEFAULT,
};

type Reducers = { [I in ScreenId]: (s: ScreenStates[I], a: ScreenActions[I]) => ScreenStates[I] };
const REDUCERS: Reducers = {
  today: todayReduce,
  "ask-tailora": askReduce,
  money: moneyReduce,
  calendar: calendarReduce,
  "tailora-voice": voiceReduce,
  automations: automationsReduce,
  shop: shopReduce,
  "pet-profile": petProfileReduce,
  consultation: consultReduce,
  grooming: groomingReduce,
  boarding: boardingReduce,
  "parent-app": parentAppReduce,
};

export type ScreenDispatch = { [I in ScreenId]: { id: I; a: ScreenActions[I] } }[ScreenId];

export function reduceScreens(all: ScreenStates, { id, a }: ScreenDispatch): ScreenStates {
  const reduce = REDUCERS[id] as (s: ScreenStates[typeof id], x: typeof a) => ScreenStates[typeof id];
  const next = reduce(all[id], a);
  return next === all[id] ? all : { ...all, [id]: next };
}

/* ———————————————— drawing ———————————————— */

export type RenderOpts<I extends ScreenId = ScreenId> = {
  uid: string;
  p?: number;
  s?: ScreenStates[I];
  on?: (a: ScreenActions[I]) => void;
  cue?: TourCue;
  /** the region's name; default "Sample screen: Tailora {bar} (sample data)"; null for none */
  label?: string | null;
  still?: boolean;
  /** false: the screen's own "Sample data" pill is not drawn (the tour's stage carries the badge on every frame) */
  ownBadge?: boolean;
  overlay?: ReactNode;
};

export const screenLabel = (title: string) => `Sample screen: ${PRODUCT} ${title} (sample data)`;

/** One screen without its frame: the page in the shell (desktop and tablet), or the parent app on the phone canvas */
export function renderScreen<I extends ScreenId>(id: I, opts: RenderOpts<I>): ReactNode {
  const { uid, p = 1, cue, still, ownBadge, overlay } = opts;
  const def = SCREEN_DEFS[id];
  const label = opts.label === null ? undefined : (opts.label ?? screenLabel(def.bar));
  const s = opts.s as never;
  const on = opts.on as never;
  const props = { uid, p, s, on, cue };
  const cursor = cue?.cursor ? <TourCursor x={cue.cursor.x} y={cue.cursor.y} down={cue.cursor.down} /> : null;
  if (def.frame === "phone")
    return (
      <TailoraRoot canvas="phone" label={label} still={still} ownBadge={ownBadge}>
        <ParentAppScreen {...props} />
        {overlay}
        {cursor}
      </TailoraRoot>
    );
  const page = (() => {
    switch (id) {
      case "today":
        return <TodayPage {...props} />;
      case "ask-tailora":
        return <AskPage {...props} />;
      case "money":
        return <MoneyPage {...props} />;
      case "calendar":
        return <CalendarPage {...props} />;
      case "tailora-voice":
        return <VoicePage {...props} />;
      case "automations":
        return <AutomationsPage {...props} />;
      case "shop":
        return <ShopPage {...props} />;
      case "pet-profile":
        return <PetProfilePage {...props} />;
      case "consultation":
        return <ConsultPage {...props} />;
      case "grooming":
        return <GroomingPage {...props} />;
      default:
        return <BoardingPage {...props} />;
    }
  })();
  return (
    <TailoraRoot label={label} still={still} ownBadge={ownBadge}>
      <AppShell
        active={def.nav ?? "today"}
        cue={cue}
        overlay={
          overlay || cursor ? (
            <>
              {overlay}
              {cursor}
            </>
          ) : undefined
        }
      >
        {page}
      </AppShell>
    </TailoraRoot>
  );
}
