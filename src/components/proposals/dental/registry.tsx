/**
 * Odanta's ten sample screens by id (the proposal content's `screens[].id`):
 * which frame each sits in, whose login it shows, which rail item is lit,
 * the address pill's title and route, each screen's state and reducer, and
 * how to draw it (renderScreen). Titles and captions come from the proposal's
 * content file; DEFAULT_SCREENS (plan §4.2's rows) is only the fallback when
 * a page passes none. The viewer (DentalScreens), the print sheets
 * (DentalScreensPrint) and the tour (DentalTour) all draw through here.
 *
 * Every page is pure and server-safe (ScreenProps: no hooks), so this file is
 * too: the viewer holds the states (ScreenStates) and folds the actions with
 * reduceScreen; print and the tour pass none.
 */
import type { ReactNode } from "react";
import { Calculator, ConciergeBell, Smartphone, Stethoscope, UserCog, type LucideIcon } from "lucide-react";
import { PRODUCT, type RoleKey } from "./data";
import { AppShell, OdantaRoot, TourCursor, type NavKey, type TourCue } from "./kit";
import {
  BILLS_DEFAULT,
  BillsPage,
  CALENDAR_DEFAULT,
  CalendarPage,
  DASHBOARD_DEFAULT,
  DashboardPage,
  billsReduce,
  calendarReduce,
  dashboardReduce,
  type BillsAction,
  type BillsState,
  type CalendarAction,
  type CalendarState,
  type DashboardAction,
  type DashboardState,
} from "./office-a";
import {
  ASK_DEFAULT,
  AUTOMATIONS_DEFAULT,
  AskPage,
  AutomationsPage,
  CALLS_DEFAULT,
  CallsPage,
  askReduce,
  automationsReduce,
  callsReduce,
  type AskAction,
  type AskState,
  type AutomationsAction,
  type AutomationsState,
  type CallsAction,
  type CallsState,
} from "./office-c";
import {
  ACCOUNTS_DEFAULT,
  AccountsPage,
  PATIENT_DEFAULT,
  PatientPage,
  STOCK_DEFAULT,
  StockPage,
  accountsReduce,
  patientReduce,
  stockReduce,
  type AccountsAction,
  type AccountsState,
  type PatientAction,
  type PatientState,
  type StockAction,
  type StockState,
} from "./office-b";
import { PATIENT_APP_DEFAULT, PatientAppScreen, patientAppReduce, type PatientAppAction, type PatientAppState } from "./phone";

export type ScreenId =
  | "clinic-dashboard"
  | "ask-odanta"
  | "calendar"
  | "odanta-voice"
  | "automations"
  | "patient-chart"
  | "bills"
  | "accounts"
  | "stock"
  | "patient-app";

/** The shape of the proposal content's `screens` entries (types.ts: `addOn` puts the "Add-on" chip beside the title; `proof` prints under the caption) */
export type ScreenMeta = { id: string; role: string; title: string; caption: string; addOn?: true; proof?: string };

type Def = {
  frame: "desktop" | "phone";
  /** whose login the screen shows (the role chips; the pages set their own top bar's user) */
  role: RoleKey;
  /** the rail item lit (desktop screens) */
  nav?: NavKey;
  /** the address pill: "Odanta, {bar}" and the route in muted text */
  bar: string;
  route?: string;
  /** the phone's two notes, left and right of the frame in the viewer */
  notes?: readonly [string, string];
};

export const SCREEN_DEFS: Record<ScreenId, Def> = {
  "clinic-dashboard": { frame: "desktop", role: "owner", nav: "today", bar: "Clinic dashboard", route: "/today" },
  "ask-odanta": { frame: "desktop", role: "owner", nav: "ask", bar: "Ask Odanta", route: "/ask" },
  calendar: { frame: "desktop", role: "frontDesk", nav: "calendar", bar: "Calendar", route: "/calendar" },
  "odanta-voice": { frame: "desktop", role: "frontDesk", nav: "calls", bar: "AI receptionist", route: "/calls" },
  automations: { frame: "desktop", role: "frontDesk", nav: "automations", bar: "Automations", route: "/automations" },
  "patient-chart": { frame: "desktop", role: "dentist", nav: "patients", bar: "Patient and tooth chart", route: "/patients/KKD-2318" },
  bills: { frame: "desktop", role: "accounts", nav: "bills", bar: "Bills and money owed", route: "/bills" },
  accounts: { frame: "desktop", role: "accounts", nav: "accounts", bar: "Accounts", route: "/accounts" },
  stock: { frame: "desktop", role: "accounts", nav: "stock", bar: "Stock", route: "/stock" },
  "patient-app": {
    frame: "phone",
    role: "patient",
    bar: "Patient app",
    notes: ["A phone number and a one-time code", "Opens from a WhatsApp link or the browser, and installs like an app"],
  },
};

export const isScreenId = (id: string): id is ScreenId => Object.prototype.hasOwnProperty.call(SCREEN_DEFS, id);

/** Plan §4.2's ten rows (the fallback when a page passes no `screens`); 2 and 4 are add-ons */
export const DEFAULT_SCREENS: ScreenMeta[] = [
  {
    id: "clinic-dashboard",
    role: "Owner",
    title: "Clinic dashboard",
    caption: "Today at a glance: every chair, every visit, the day's collections, money still to collect, alerts, and one list of follow-ups to act on.",
  },
  {
    id: "ask-odanta",
    role: "Owner",
    title: "Ask Odanta",
    caption: "Ask in plain words and get answers from your own records, with what it looked up. It books, moves or reminds only after you confirm.",
    addOn: true,
  },
  { id: "calendar", role: "Front desk", title: "Calendar", caption: "The day by chair or by dentist, the week and the month, coloured by treatment. Drag a visit to move it." },
  {
    id: "odanta-voice",
    role: "Front desk",
    title: "AI receptionist",
    caption: "It answers and makes calls: books, confirms and moves visits, follows up on recalls and balances. It says it is an AI and hands over to your team.",
    addOn: true,
  },
  {
    id: "automations",
    role: "Front desk",
    title: "Automations",
    caption:
      "Every reminder and follow-up is a rule: when it runs, who it reaches by WhatsApp, SMS, email or an AI call, and a log of what happened. AI call steps need Odanta Voice.",
  },
  {
    id: "patient-chart",
    role: "Dentist",
    title: "Patient and tooth chart",
    caption: "Each patient's alerts, family, visits and bills beside the tooth chart: chart every tooth and surface, plan the treatment and send the estimate.",
  },
  { id: "bills", role: "Accounts and stock", title: "Bills and money owed", caption: "Bills with advances and part payments, what is still to collect and how old it is, and the advances you hold." },
  { id: "accounts", role: "Accounts and stock", title: "Accounts", caption: "Revenue billed and collected, expenses by category, monthly profit and each visiting dentist's share." },
  { id: "stock", role: "Accounts and stock", title: "Stock", caption: "Medicines and materials with batches and expiry dates, low-stock alerts and purchase orders." },
  {
    id: "patient-app",
    role: "Patient or family",
    title: "Patient app",
    caption: "Patients log in with their phone number to see visits, prescriptions, bills and documents, and to book a visit.",
  },
];

/** A role label from the content ("Owner", "Front desk", "Accounts and stock"…) to a login */
export function roleKeyOf(role: string, fallback: RoleKey): RoleKey {
  const r = role.toLowerCase();
  if (r.includes("patient") || r.includes("family")) return "patient";
  if (r.includes("front") || r.includes("desk") || r.includes("reception")) return "frontDesk";
  if (r.includes("dentist") || r.includes("doctor")) return "dentist";
  if (r.includes("account") || r.includes("stock")) return "accounts";
  if (r.includes("owner") || r.includes("admin")) return "owner";
  return fallback;
}

export const ROLE_ICON: Record<RoleKey, LucideIcon> = {
  owner: UserCog,
  frontDesk: ConciergeBell,
  dentist: Stethoscope,
  accounts: Calculator,
  patient: Smartphone,
};

/* ———————————————— Each screen's state and actions (the viewer holds them) ———————————————— */

export type ScreenStates = {
  "clinic-dashboard": DashboardState;
  "ask-odanta": AskState;
  calendar: CalendarState;
  "odanta-voice": CallsState;
  automations: AutomationsState;
  "patient-chart": PatientState;
  bills: BillsState;
  accounts: AccountsState;
  stock: StockState;
  "patient-app": PatientAppState;
};

export type ScreenActions = {
  "clinic-dashboard": DashboardAction;
  "ask-odanta": AskAction;
  calendar: CalendarAction;
  "odanta-voice": CallsAction;
  automations: AutomationsAction;
  "patient-chart": PatientAction;
  bills: BillsAction;
  accounts: AccountsAction;
  stock: StockAction;
  "patient-app": PatientAppAction;
};

/** Every screen's default state (plan §4.3 as each screen draws it) */
export const SCREEN_DEFAULTS: ScreenStates = {
  "clinic-dashboard": DASHBOARD_DEFAULT,
  "ask-odanta": ASK_DEFAULT,
  calendar: CALENDAR_DEFAULT,
  "odanta-voice": CALLS_DEFAULT,
  automations: AUTOMATIONS_DEFAULT,
  "patient-chart": PATIENT_DEFAULT,
  bills: BILLS_DEFAULT,
  accounts: ACCOUNTS_DEFAULT,
  stock: STOCK_DEFAULT,
  "patient-app": PATIENT_APP_DEFAULT,
};

type Reducers = { [I in ScreenId]: (s: ScreenStates[I], a: ScreenActions[I]) => ScreenStates[I] };

const REDUCERS: Reducers = {
  "clinic-dashboard": dashboardReduce,
  "ask-odanta": askReduce,
  calendar: calendarReduce,
  "odanta-voice": callsReduce,
  automations: automationsReduce,
  "patient-chart": patientReduce,
  bills: billsReduce,
  accounts: accountsReduce,
  stock: stockReduce,
  "patient-app": patientAppReduce,
};

/** One action on one screen, as the viewer dispatches it */
export type ScreenDispatch = { [I in ScreenId]: { id: I; a: ScreenActions[I] } }[ScreenId];

/** The viewer's reducer over all ten screens' states (each screen folds its own actions) */
export function reduceScreens(all: ScreenStates, { id, a }: ScreenDispatch): ScreenStates {
  const reduce = REDUCERS[id] as (s: ScreenStates[typeof id], x: typeof a) => ScreenStates[typeof id];
  const next = reduce(all[id], a);
  return next === all[id] ? all : { ...all, [id]: next };
}

/* ———————————————— Drawing a screen ———————————————— */

export type RenderOpts<I extends ScreenId = ScreenId> = {
  /** unique per render (ids for aria and SVG) */
  uid: string;
  /** intro progress, 0 to 1 (1: settled) */
  p?: number;
  /** the screen's state (absent: its default) */
  s?: ScreenStates[I];
  /** the viewer's dispatch (absent: inert, as in print and the tour) */
  on?: (a: ScreenActions[I]) => void;
  /** the tour's cue at this instant */
  cue?: TourCue;
  /** the content's role label (the pages set their own top bar's user; kept for the API's shape) */
  role?: string;
  /** the screen region's name; default "Sample screen: Odanta {bar title} (sample data)"; null for none (the tour names its whole stage) */
  label?: string | null;
  /** print and the tour: no CSS transitions at all */
  still?: boolean;
  /** drawn over the whole canvas in its design pixels (the tour's rings) */
  overlay?: ReactNode;
};

/** The screen region's accessible name (plan §4.7, pattern A1) */
export const screenLabel = (title: string) => `Sample screen: ${PRODUCT} ${title} (sample data)`;

/**
 * One screen, without its frame: the page inside OdantaRoot and AppShell with
 * its rail item lit (desktop), or the patient app inside OdantaRoot's phone
 * canvas. The tour's cursor (cue.cursor) is drawn in the canvas's overlay
 * (the phone screen draws its own).
 */
export function renderScreen<I extends ScreenId>(id: I, opts: RenderOpts<I>): ReactNode {
  const { uid, p = 1, cue, still, overlay } = opts;
  const def = SCREEN_DEFS[id];
  const label = opts.label === null ? undefined : (opts.label ?? screenLabel(def.bar));
  // each page takes its own state and action types; the maps above tie them to the id
  const s = opts.s as never;
  const on = opts.on as never;
  if (def.frame === "phone") {
    return (
      <OdantaRoot canvas="phone" label={label} still={still}>
        <PatientAppScreen uid={uid} p={p} s={s} on={on} cue={cue} />
        {overlay}
      </OdantaRoot>
    );
  }
  const props = { uid, p, s, on, cue };
  const page = (() => {
    switch (id) {
      case "clinic-dashboard":
        return <DashboardPage {...props} />;
      case "ask-odanta":
        return <AskPage {...props} />;
      case "calendar":
        return <CalendarPage {...props} />;
      case "odanta-voice":
        return <CallsPage {...props} />;
      case "automations":
        return <AutomationsPage {...props} />;
      case "patient-chart":
        return <PatientPage {...props} />;
      case "bills":
        return <BillsPage {...props} />;
      case "accounts":
        return <AccountsPage {...props} />;
      default:
        return <StockPage {...props} />;
    }
  })();
  const cursor = cue?.cursor ? <TourCursor x={cue.cursor.x} y={cue.cursor.y} down={cue.cursor.down} /> : null;
  return (
    <OdantaRoot label={label} still={still}>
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
    </OdantaRoot>
  );
}
