/**
 * Lintora's sixteen sample screens by id (docs/research/construction-2026-10-11/screens.md section 3, in the
 * viewer's order): the title and role the viewer shows, which frame each sits in (a laptop, a desktop browser, the
 * rugged site tablet or the phone), which rail item is lit, the address pill's or the tablet bar's title and route,
 * a one-line caption, each screen's state and reducer, and how to draw it (renderScreen, then framed). The page's
 * content file gives the titles and captions it prints; DEFAULT_SCREENS (from SCREEN_DEFS) is the fallback. The
 * viewer (ConstructionScreens), the print sheets (ConstructionScreensPrint), the hero and the tour all draw through
 * here. Server-safe: no hooks, no effects.
 */
import type { ComponentType, ReactNode } from "react";
import { Smartphone, type LucideIcon } from "lucide-react";
import { CASH_WEEKS, CLIENTS, ESTIMATE, PRODUCT, TODAY, type ScreenId } from "./data";
import { DesktopFrame, LaptopFrame, PhoneFrame, TabletFrame } from "./frames";
import { AppShell, ScreenRoot, TourCursor, navOf, type NavKey, type ScreenProps, type TourCue } from "./kit";
import {
  ASK_DEFAULT,
  AskPage,
  TODAY_DEFAULT,
  TodayPage,
  askReduce,
  todayReduce,
  type AskAction,
  type AskState,
  type TodayAction,
  type TodayState,
} from "./screens-owner";
import {
  ESTIMATE_DEFAULT,
  EstimatePage,
  LEADS_DEFAULT,
  LeadsPage,
  estimateReduce,
  leadsReduce,
  type EstimateAction,
  type EstimateState,
  type LeadsAction,
  type LeadsState,
} from "./screens-sales";
import {
  BOARDS_DEFAULT,
  BoardsPage,
  SCHEDULE_DEFAULT,
  SchedulePage,
  boardsReduce,
  scheduleReduce,
  type BoardsAction,
  type BoardsState,
  type ScheduleAction,
  type ScheduleState,
} from "./screens-projects";
import {
  QUALITY_DEFAULT,
  QualityPage,
  SITE_REPORT_DEFAULT,
  SiteReportPage,
  qualityReduce,
  siteReportReduce,
  type QualityAction,
  type QualityState,
  type SiteReportAction,
  type SiteReportState,
} from "./screens-site";
import {
  CAMERAS_DEFAULT,
  CLIENT_PORTAL_DEFAULT,
  CamerasPage,
  ClientPortalPage,
  camerasReduce,
  clientPortalReduce,
  type CamerasAction,
  type CamerasState,
  type ClientPortalAction,
  type ClientPortalState,
} from "./screens-client";
import {
  PROCUREMENT_DEFAULT,
  ProcurementPage,
  SUBCONTRACTORS_DEFAULT,
  SubcontractorsPage,
  procurementReduce,
  subcontractorsReduce,
  type ProcurementAction,
  type ProcurementState,
  type SubcontractorsAction,
  type SubcontractorsState,
} from "./screens-supply";
import {
  EQUIPMENT_DEFAULT,
  EquipmentPage,
  WORKFORCE_DEFAULT,
  WorkforcePage,
  equipmentReduce,
  workforceReduce,
  type EquipmentAction,
  type EquipmentState,
  type WorkforceAction,
  type WorkforceState,
} from "./screens-resources";
import {
  ACCOUNTS_DEFAULT,
  AUTOMATIONS_DEFAULT,
  AccountsPage,
  AutomationsPage,
  accountsReduce,
  automationsReduce,
  type AccountsAction,
  type AccountsState,
  type AutomationsAction,
  type AutomationsState,
} from "./screens-finance";

export type { ScreenId };

/** What the page's content file says about a screen (its `screens[]`) */
export type ScreenMeta = { id: string; role: string; title: string; caption: string; addOn?: true; proof?: string };

/** The device each screen sits in: the owner's laptop, a desktop browser, the rugged site tablet, the client's phone */
export type Frame = "laptop" | "browser" | "tablet" | "phone";

/** The viewer's area chips: the rail's own groups, with Today first and the client's phone last */
export type AreaKey = "today" | "sales" | "delivery" | "supply" | "finance" | "control" | "client";

export type ScreenDef = {
  /** the viewer's title */
  title: string;
  /** whose login it shows */
  role: string;
  frame: Frame;
  /** the lit rail item (none on the phone) */
  nav?: NavKey;
  area: AreaKey;
  /** the browser's address pill or the tablet's status bar: "{PRODUCT}, {bar}" */
  bar: string;
  /** the route beside the title in the address pill */
  route?: string;
  /** one short sentence from screens.md section 3 */
  caption: string;
  addOn?: true;
  /** the two short notes beside the phone in the viewer */
  notes?: readonly [string, string];
};

const route = (nav: NavKey) => navOf(nav).route;
const FAISAL = CLIENTS.faisal.name;

export const SCREEN_DEFS: Record<ScreenId, ScreenDef> = {
  today: {
    title: "Today",
    role: "Owner",
    frame: "laptop",
    nav: "today",
    area: "today",
    bar: "Today",
    route: route("today"),
    caption: `Projects, money, labour on site, alerts, approvals, follow-ups and cash for the next ${CASH_WEEKS.length} weeks, on one screen.`,
  },
  leads: {
    title: "Leads and sales",
    role: "Sales",
    frame: "browser",
    nav: "leads",
    area: "sales",
    bar: "Leads",
    route: route("leads"),
    caption: "The pipeline board, where leads come from, one lead's timeline and a quick estimate.",
  },
  estimate: {
    title: "Estimate and BOQ",
    role: "QS and estimator",
    frame: "laptop",
    nav: "estimates",
    area: "sales",
    bar: "Estimate",
    route: route("estimates"),
    caption: `A house estimate in ${ESTIMATE.packages.length} packages, with rate analysis, margin, two versions and the payment plan.`,
  },
  schedule: {
    title: "Project and schedule",
    role: "PM",
    frame: "laptop",
    nav: "projects",
    area: "delivery",
    bar: "Schedule",
    route: route("projects"),
    caption: "The villa's Gantt chart with its baseline, payment milestones, health lights, delay log and the next two weeks.",
  },
  boards: {
    title: "Team boards",
    role: "Team lead",
    frame: "browser",
    nav: "boards",
    area: "delivery",
    bar: "Team boards",
    route: route("boards"),
    caption: "The villa's boards for civil, MEP, finishing, procurement and design, and a hand-off from one team to the next.",
  },
  "site-report": {
    title: "Daily site report",
    role: "Site engineer",
    frame: "tablet",
    nav: "siteReports",
    area: "delivery",
    bar: "Daily site report",
    caption: "Today's report on the site tablet, filed offline, in English, Malayalam or Hindi.",
  },
  cameras: {
    title: "Site cameras",
    role: "Owner and PM",
    frame: "laptop",
    nav: "cameras",
    area: "delivery",
    bar: "Site cameras",
    route: route("cameras"),
    caption: "The camera wall, a live view, a time-lapse, the privacy panel and who watched when.",
  },
  procurement: {
    title: "Procurement and stock",
    role: "Purchase officer",
    frame: "laptop",
    nav: "procurement",
    area: "supply",
    bar: "Procurement",
    route: route("procurement"),
    caption: "A request, three supplier quotes side by side, the order, deliveries, stock and the cement check.",
  },
  subcontractors: {
    title: "Subcontractors",
    role: "QS",
    frame: "laptop",
    nav: "subcontractors",
    area: "supply",
    bar: "Subcontractors",
    route: route("subcontractors"),
    caption: "Work orders and one RA bill, with its measurements and every deduction.",
  },
  equipment: {
    title: "Equipment and fleet",
    role: "Fleet manager",
    frame: "laptop",
    nav: "equipment",
    area: "supply",
    bar: "Equipment",
    route: route("equipment"),
    caption: "Machines by site, with their hours, fuel, services, papers and hire bills.",
  },
  workforce: {
    title: "Workforce, attendance and payroll",
    role: "HR and supervisor",
    frame: "laptop",
    nav: "workforce",
    area: "supply",
    bar: "Workforce",
    route: route("workforce"),
    caption: "Attendance by gang, guest worker IDs, the wage sheet, a wage slip and the Dubai salary file.",
  },
  accounts: {
    title: "Accounts and billing",
    role: "Accounts and owner",
    frame: "laptop",
    nav: "accounts",
    area: "finance",
    bar: "Accounts",
    route: route("accounts"),
    caption: "Bills and receipts, money owed by age, project cost, cash flow and what the client sees.",
  },
  automations: {
    title: "Automations and WhatsApp",
    role: "Owner and PM",
    frame: "laptop",
    nav: "automations",
    area: "control",
    bar: "Automations",
    route: route("automations"),
    caption: "The rules, one rule in four parts, its run log and the WhatsApp previews.",
  },
  quality: {
    title: "Quality, safety and drawings",
    role: "QA/QC and safety",
    frame: "tablet",
    nav: "quality",
    area: "control",
    bar: "Quality and safety",
    caption: "A hold point checklist, the pour register, safety, drawings and RFIs, and snags on a plan.",
  },
  ask: {
    title: `Ask ${PRODUCT}`,
    role: "Owner",
    frame: "laptop",
    nav: "ask",
    area: "control",
    bar: `Ask ${PRODUCT}`,
    route: route("ask"),
    caption: "Questions in plain words, answered from your own records, with what it looked up. It acts only when you confirm.",
    addOn: true,
  },
  "client-portal": {
    title: "Client portal",
    role: "Client",
    frame: "phone",
    area: "client",
    bar: "Client portal",
    caption: `${FAISAL}'s portal: progress, the live view, money, where it went, and a change to approve.`,
    notes: [
      `${FAISAL} logs in with his phone number and a one-time code`,
      `Opens from a WhatsApp link in any browser, with his time in Dubai (${TODAY.dubaiTime}) beside the site's (${TODAY.time})`,
    ],
  },
};

/** The sixteen ids in the viewer's order */
export const SCREEN_ORDER = Object.keys(SCREEN_DEFS) as ScreenId[];

export const isScreenId = (id: string): id is ScreenId => Object.prototype.hasOwnProperty.call(SCREEN_DEFS, id);

/** The fallback list (the content file's `screens` are the real one) */
export const DEFAULT_SCREENS: ScreenMeta[] = SCREEN_ORDER.map((id) => {
  const d = SCREEN_DEFS[id];
  return { id, role: d.role, title: d.title, caption: d.caption, ...(d.addOn ? { addOn: true as const } : {}) };
});

/** The viewer's area chips, in order, with the rail's own icons */
export const AREAS: Record<AreaKey, { label: string; icon: LucideIcon }> = {
  today: { label: "Today", icon: navOf("today").icon },
  sales: { label: "Sales", icon: navOf("leads").icon },
  delivery: { label: "Delivery", icon: navOf("projects").icon },
  supply: { label: "Supply", icon: navOf("procurement").icon },
  finance: { label: "Finance", icon: navOf("accounts").icon },
  control: { label: "Control", icon: navOf("automations").icon },
  client: { label: "Client", icon: Smartphone },
};

/* ---------------- states and reducers ---------------- */

export type ScreenStates = {
  today: TodayState;
  leads: LeadsState;
  estimate: EstimateState;
  schedule: ScheduleState;
  boards: BoardsState;
  "site-report": SiteReportState;
  cameras: CamerasState;
  procurement: ProcurementState;
  subcontractors: SubcontractorsState;
  equipment: EquipmentState;
  workforce: WorkforceState;
  accounts: AccountsState;
  automations: AutomationsState;
  quality: QualityState;
  ask: AskState;
  "client-portal": ClientPortalState;
};
export type ScreenActions = {
  today: TodayAction;
  leads: LeadsAction;
  estimate: EstimateAction;
  schedule: ScheduleAction;
  boards: BoardsAction;
  "site-report": SiteReportAction;
  cameras: CamerasAction;
  procurement: ProcurementAction;
  subcontractors: SubcontractorsAction;
  equipment: EquipmentAction;
  workforce: WorkforceAction;
  accounts: AccountsAction;
  automations: AutomationsAction;
  quality: QualityAction;
  ask: AskAction;
  "client-portal": ClientPortalAction;
};

export const SCREEN_DEFAULTS: ScreenStates = {
  today: TODAY_DEFAULT,
  leads: LEADS_DEFAULT,
  estimate: ESTIMATE_DEFAULT,
  schedule: SCHEDULE_DEFAULT,
  boards: BOARDS_DEFAULT,
  "site-report": SITE_REPORT_DEFAULT,
  cameras: CAMERAS_DEFAULT,
  procurement: PROCUREMENT_DEFAULT,
  subcontractors: SUBCONTRACTORS_DEFAULT,
  equipment: EQUIPMENT_DEFAULT,
  workforce: WORKFORCE_DEFAULT,
  accounts: ACCOUNTS_DEFAULT,
  automations: AUTOMATIONS_DEFAULT,
  quality: QUALITY_DEFAULT,
  ask: ASK_DEFAULT,
  "client-portal": CLIENT_PORTAL_DEFAULT,
};

type Reducers = { [I in ScreenId]: (s: ScreenStates[I], a: ScreenActions[I]) => ScreenStates[I] };
const REDUCERS: Reducers = {
  today: todayReduce,
  leads: leadsReduce,
  estimate: estimateReduce,
  schedule: scheduleReduce,
  boards: boardsReduce,
  "site-report": siteReportReduce,
  cameras: camerasReduce,
  procurement: procurementReduce,
  subcontractors: subcontractorsReduce,
  equipment: equipmentReduce,
  workforce: workforceReduce,
  accounts: accountsReduce,
  automations: automationsReduce,
  quality: qualityReduce,
  ask: askReduce,
  "client-portal": clientPortalReduce,
};

export type ScreenDispatch = { [I in ScreenId]: { id: I; a: ScreenActions[I] } }[ScreenId];

export function reduceScreens(all: ScreenStates, { id, a }: ScreenDispatch): ScreenStates {
  const reduce = REDUCERS[id] as (s: ScreenStates[typeof id], x: typeof a) => ScreenStates[typeof id];
  const next = reduce(all[id], a);
  return next === all[id] ? all : { ...all, [id]: next };
}

/* ---------------- drawing ---------------- */

type Pages = { [I in ScreenId]: ComponentType<ScreenProps<ScreenStates[I], ScreenActions[I]>> };
const PAGES: Pages = {
  today: TodayPage,
  leads: LeadsPage,
  estimate: EstimatePage,
  schedule: SchedulePage,
  boards: BoardsPage,
  "site-report": SiteReportPage,
  cameras: CamerasPage,
  procurement: ProcurementPage,
  subcontractors: SubcontractorsPage,
  equipment: EquipmentPage,
  workforce: WorkforcePage,
  accounts: AccountsPage,
  automations: AutomationsPage,
  quality: QualityPage,
  ask: AskPage,
  "client-portal": ClientPortalPage,
};

export type RenderOpts<I extends ScreenId = ScreenId> = {
  uid: string;
  p?: number;
  s?: ScreenStates[I];
  on?: (a: ScreenActions[I]) => void;
  cue?: TourCue;
  /** the region's name; default "Sample screen: Lintora {title} (sample data)"; null for none */
  label?: string | null;
  still?: boolean;
  overlay?: ReactNode;
};

export const screenLabel = (title: string) => `Sample screen: ${PRODUCT} ${title} (sample data)`;

/**
 * One screen without its frame: the page in the desk shell (laptop, browser and tablet), lit on its rail item, or
 * the client's phone app on the phone canvas. The tour's cursor, when the cue has one, is drawn on top.
 */
export function renderScreen<I extends ScreenId>(id: I, opts: RenderOpts<I>): ReactNode {
  const { uid, p = 1, cue, still, overlay } = opts;
  const def = SCREEN_DEFS[id];
  const label = opts.label === null ? undefined : (opts.label ?? screenLabel(def.title));
  const Page = PAGES[id] as ComponentType<ScreenProps<ScreenStates[I], ScreenActions[I]>>;
  const page = <Page uid={uid} p={p} s={opts.s} on={opts.on} cue={cue} />;
  const cursor = cue?.cursor ? <TourCursor x={cue.cursor.x} y={cue.cursor.y} down={cue.cursor.down} /> : null;
  if (def.frame === "phone")
    return (
      <ScreenRoot canvas="phone" label={label} still={still}>
        {page}
        {overlay}
        {cursor}
      </ScreenRoot>
    );
  return (
    <ScreenRoot label={label} still={still}>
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
    </ScreenRoot>
  );
}

/** The site tablet's clock: the sample day's time, as a status bar shows it ("10:25") */
export const TABLET_TIME = TODAY.time.replace(/\s*[ap]m$/i, "");

/**
 * A drawn screen in its device: the laptop, the browser ("{PRODUCT}, {bar}" and the route), the rugged site tablet
 * or the phone. `paper`: for print, a flat frame with a hairline, and the laptop's screens in the flat browser frame
 * (a lighter frame on paper that leaves the screen larger).
 */
export function framed(id: ScreenId, screen: ReactNode, { paper }: { paper?: boolean } = {}): ReactNode {
  const def = SCREEN_DEFS[id];
  switch (def.frame) {
    case "phone":
      return <PhoneFrame flat={paper}>{screen}</PhoneFrame>;
    case "tablet":
      return (
        <TabletFrame title={def.bar} time={TABLET_TIME} rugged flat={paper}>
          {screen}
        </TabletFrame>
      );
    case "laptop":
      if (!paper) return <LaptopFrame>{screen}</LaptopFrame>;
      return (
        <DesktopFrame title={def.bar} route={def.route} flat>
          {screen}
        </DesktopFrame>
      );
    default:
      return (
        <DesktopFrame title={def.bar} route={def.route} flat={paper}>
          {screen}
        </DesktopFrame>
      );
  }
}
