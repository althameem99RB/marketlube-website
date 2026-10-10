/**
 * The nine SafarDesk screens by id (the proposal content's `screens[].id`):
 * which frame each sits in, whose login it shows, and how to draw it.
 * Titles and captions come from the proposal's content file; DEFAULT_SCREENS
 * is only the fallback when a page passes none.
 */
import type { ReactNode } from "react";
import { Bus, Calculator, GraduationCap, Route, UserCog, type LucideIcon } from "lucide-react";
import { DRIVER_DEFAULT, type RoleKey, type StopState } from "./data";
import { AppShell, type NavKey } from "./kit";
import { DashboardPage, SearchPage, VehiclesPage } from "./office-a";
import { FeesPage, PayrollPage, ReportsPage } from "./office-b";
import { DriverDayScreen, StudentLoginScreen, StudentRecordScreen } from "./phone";

export type ScreenId =
  | "admin-dashboard"
  | "student-login"
  | "student-record"
  | "student-search"
  | "driver-day"
  | "vehicles"
  | "fees"
  | "payroll"
  | "reports";

/** The shape of the proposal content's `screens` entries */
export type ScreenMeta = { id: string; role: string; title: string; caption: string };

type Def = { frame: "desktop" | "phone"; role: RoleKey; nav?: NavKey; bar: string; notes?: [string, string] };

export const SCREEN_DEFS: Record<ScreenId, Def> = {
  "admin-dashboard": { frame: "desktop", role: "admin", nav: "dashboard", bar: "Dashboard" },
  "student-login": {
    frame: "phone",
    role: "student",
    bar: "Sign in",
    notes: ["A student ID and a password", "Opens from the browser, and installs on the home screen like an app"],
  },
  "student-record": {
    frame: "phone",
    role: "student",
    bar: "My transport",
    notes: ["Bus, route, pickup and drop times", "Attendance and fees, month by month"],
  },
  "student-search": { frame: "desktop", role: "transport", nav: "students", bar: "Students" },
  "driver-day": {
    frame: "phone",
    role: "driver",
    bar: "Trip",
    notes: ["Stops in order, students by ID", "Tap to mark picked up or absent, then log the odometer and fuel"],
  },
  vehicles: { frame: "desktop", role: "transport", nav: "vehicles", bar: "Vehicles" },
  fees: { frame: "desktop", role: "accounts", nav: "fees", bar: "Fees" },
  payroll: { frame: "desktop", role: "accounts", nav: "payroll", bar: "Payroll" },
  reports: { frame: "desktop", role: "admin", nav: "reports", bar: "Reports" },
};

export const isScreenId = (id: string): id is ScreenId => Object.prototype.hasOwnProperty.call(SCREEN_DEFS, id);

export const DEFAULT_SCREENS: ScreenMeta[] = [
  { id: "admin-dashboard", role: "Owner or admin", title: "Admin dashboard", caption: "Students, buses on route, attendance, fees and fuel on one screen." },
  { id: "reports", role: "Owner or admin", title: "Reports", caption: "Income, costs and profit for the month, profit by route, and fees not yet paid." },
  { id: "fees", role: "Accounts", title: "Fees", caption: "The monthly fee roll, who has months unpaid, and a reminder list to print." },
  { id: "payroll", role: "Accounts", title: "Payroll", caption: "Staff by role and ID: basic pay, allowances, deductions and net pay." },
  { id: "student-search", role: "Transport manager", title: "Student search", caption: "Find any student by ID, area or route." },
  { id: "vehicles", role: "Transport manager", title: "Vehicles", caption: "Every bus with its seats, service dates, fuel and costs." },
  { id: "driver-day", role: "Driver", title: "The driver's day", caption: "The route and stops in order. Tap to mark each student picked up or absent." },
  { id: "student-login", role: "Student or parent", title: "Student login", caption: "Students sign in with a student ID and a password." },
  { id: "student-record", role: "Student or parent", title: "Student record", caption: "Bus, route, pickup and drop times, attendance and fees by month." },
];

/** A role label from the content ("Owner or admin", "Accounts"...) to a login */
export function roleKeyOf(role: string, fallback: RoleKey): RoleKey {
  const r = role.toLowerCase();
  if (r.includes("driver")) return "driver";
  if (r.includes("student") || r.includes("parent")) return "student";
  if (r.includes("account")) return "accounts";
  if (r.includes("transport") || r.includes("manager") || r.includes("fleet")) return "transport";
  if (r.includes("owner") || r.includes("admin")) return "admin";
  return fallback;
}

export const ROLE_ICON: Record<RoleKey, LucideIcon> = {
  admin: UserCog,
  accounts: Calculator,
  transport: Route,
  driver: Bus,
  student: GraduationCap,
};

/** Which logins see which menu items (mirrors kit's sidebar) */
const NAV_ROLES: Record<NavKey, RoleKey[]> = {
  dashboard: ["admin", "accounts", "transport"],
  students: ["admin", "transport", "accounts"],
  trips: ["admin", "transport"],
  vehicles: ["admin", "transport"],
  fees: ["admin", "accounts"],
  payroll: ["admin", "accounts"],
  accounts: ["admin", "accounts"],
  reports: ["admin", "accounts"],
  staff: ["admin", "transport"],
};

export type RenderOpts = {
  uid: string;
  p?: number;
  /** The content's role label for this screen (sets the login in the top bar) */
  role?: string;
  driver?: StopState[][];
  onToggle?: (stop: number, idx: number) => void;
};

/** One screen, without its frame */
export function renderScreen(id: ScreenId, { uid, p = 1, role, driver = DRIVER_DEFAULT, onToggle }: RenderOpts): ReactNode {
  const def = SCREEN_DEFS[id];
  if (def.frame === "phone") {
    if (id === "student-login") return <StudentLoginScreen />;
    if (id === "student-record") return <StudentRecordScreen uid={uid} p={p} />;
    return <DriverDayScreen states={driver} onToggle={onToggle} />;
  }
  let who = role ? roleKeyOf(role, def.role) : def.role;
  if (def.nav && !NAV_ROLES[def.nav].includes(who)) who = def.role;
  const page = (() => {
    switch (id) {
      case "admin-dashboard":
        return <DashboardPage uid={uid} p={p} />;
      case "student-search":
        return <SearchPage uid={uid} p={p} />;
      case "vehicles":
        return <VehiclesPage uid={uid} p={p} />;
      case "fees":
        return <FeesPage uid={uid} p={p} />;
      case "payroll":
        return <PayrollPage uid={uid} p={p} />;
      default:
        return <ReportsPage uid={uid} p={p} />;
    }
  })();
  return (
    <AppShell role={who} active={def.nav ?? "dashboard"}>
      {page}
    </AppShell>
  );
}
