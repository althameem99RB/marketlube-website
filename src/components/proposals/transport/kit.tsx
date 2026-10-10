/**
 * SafarDesk's product kit: the app shell (sidebar, top bar), cards, pills,
 * KPI tiles and the phone app's chrome. Server-safe (no hooks), so the same
 * pieces render in the interactive viewer, the print pages and the tour.
 * Styles: sd.module.css (sizes in the design's own pixels, var(--sdpx)).
 */
import type { CSSProperties, ReactNode } from "react";
import {
  Banknote,
  Bell,
  Bus,
  CalendarDays,
  ChartColumn,
  CloudCheck,
  GraduationCap,
  House,
  Landmark,
  LayoutDashboard,
  Route,
  Search,
  Settings,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { FEES_OCT, TODAY, USERS, type RoleKey, type Tint } from "./data";
import s from "./sd.module.css";

export const cx = (...xs: (string | false | null | undefined)[]) => xs.filter(Boolean).join(" ");

export const tintClass = (t: Tint) => s[`t_${t}`];

/** The deeper tone of a tint, for data (bars, stacks, legend keys) */
export const dataClass = (t: Tint) => s[`d_${t}`];

/* ———————————————— Brand ———————————————— */

/** SafarDesk's mark: a rounded tile with a route glyph (a made-up product, no real brand) */
export function Mark({ size = 32 }: { size?: number }) {
  return (
    <span className={s.mark} style={{ width: `calc(var(--sdpx) * ${size})`, height: `calc(var(--sdpx) * ${size})` }} aria-hidden>
      <svg viewBox="0 0 32 32" width="100%" height="100%">
        <rect width="32" height="32" rx="10" fill="#3448E8" />
        <path d="M10 22.5c0-3 2.4-4.5 6-4.5s6-1.5 6-4.5-2.4-4.5-6-4.5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="10" cy="22.5" r="2.6" fill="#fff" />
        <circle cx="16" cy="9" r="2.6" fill="#9DB4FF" />
      </svg>
    </span>
  );
}

export function Wordmark() {
  return (
    <span className={s.brand}>
      <Mark />
      <span className={s.brandName}>SafarDesk</span>
    </span>
  );
}

/* ———————————————— Atoms ———————————————— */

export function Pill({ tint, children, icon: I, solid }: { tint: Tint; children: ReactNode; icon?: LucideIcon; solid?: boolean }) {
  return (
    <span className={cx(s.pill, tintClass(tint), solid && s.pillSolid)}>
      {I && <I aria-hidden className={s.pillIcon} strokeWidth={2.2} />}
      {children}
    </span>
  );
}

/** Fee and attendance states, always the same colours */
export function FeePill({ state }: { state: "paid" | "due" | "later" }) {
  if (state === "paid") return <Pill tint="mint">Paid</Pill>;
  if (state === "due") return <Pill tint="peach">Due</Pill>;
  return <Pill tint="grey">Not yet</Pill>;
}

export function IconTile({ icon: I, tint, size = 36 }: { icon: LucideIcon; tint: Tint | "white"; size?: number }) {
  return (
    <span
      className={cx(s.iconTile, tint === "white" ? s.iconTileWhite : tintClass(tint))}
      style={{ width: `calc(var(--sdpx) * ${size})`, height: `calc(var(--sdpx) * ${size})` }}
      aria-hidden
    >
      <I className={s.iconTileGlyph} strokeWidth={1.9} />
    </span>
  );
}

export function Card({
  title,
  sub,
  action,
  children,
  className,
  pad = true,
}: {
  title?: ReactNode;
  sub?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
  className?: string;
  pad?: boolean;
}) {
  return (
    <div className={cx(s.card, pad && s.cardPad, className)}>
      {(title || action) && (
        <div className={s.cardHead}>
          <div>
            {title && <p className={s.cardTitle}>{title}</p>}
            {sub && <p className={s.cardSub}>{sub}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function Btn({ children, primary, icon: I, ring }: { children: ReactNode; primary?: boolean; icon?: LucideIcon; ring?: number }) {
  return (
    <span className={cx(s.btn, primary && s.btnPrimary)} style={ringStyle(ring)}>
      {I && <I aria-hidden className={s.btnIcon} strokeWidth={2} />}
      {children}
    </span>
  );
}

/** The tour's empty figure: a soft bar where a number lands (a screen still loading) */
export function Skel({ w = 64, h = 22 }: { w?: number; h?: number }) {
  return <span className={s.skel} style={{ width: `calc(var(--sdpx) * ${w})`, height: `calc(var(--sdpx) * ${h})` }} aria-hidden />;
}

/** The tour's highlight ring around an element: opacity 0 to 1 */
export function ringStyle(o?: number): CSSProperties | undefined {
  if (!o) return undefined;
  return { boxShadow: `0 0 0 calc(var(--sdpx) * 3) rgb(52 72 232 / ${0.9 * o}), 0 0 0 calc(var(--sdpx) * 8) rgb(52 72 232 / ${0.14 * o})` };
}

export function PageHead({ title, sub, actions }: { title: string; sub: ReactNode; actions?: ReactNode }) {
  return (
    <div className={s.pageHead}>
      <div>
        <p className={s.pageTitle}>{title}</p>
        <p className={s.pageSub}>{sub}</p>
      </div>
      {actions && <div className={s.pageActions}>{actions}</div>}
    </div>
  );
}

/** A KWD amount: the currency small, the figure large */
export function Money({ value, className, size }: { value: string; className?: string; size?: "l" | "m" | "s" }) {
  return (
    <span className={cx(s.money, size === "m" && s.moneyM, size === "s" && s.moneyS, className)}>
      <span className={s.moneyCur}>KWD</span>
      <span className={s.moneyVal}>{value}</span>
    </span>
  );
}

/* ———————————————— Desktop shell ———————————————— */

export type NavKey = "dashboard" | "students" | "trips" | "vehicles" | "fees" | "payroll" | "accounts" | "reports" | "staff";

const NAV: { key: NavKey; label: string; icon: LucideIcon; roles: RoleKey[]; badge?: { text: string; tint: Tint } }[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["admin", "accounts", "transport"] },
  { key: "students", label: "Students", icon: GraduationCap, roles: ["admin", "transport", "accounts"] },
  { key: "trips", label: "Trips and attendance", icon: Route, roles: ["admin", "transport"] },
  { key: "vehicles", label: "Vehicles", icon: Bus, roles: ["admin", "transport"], badge: { text: "2", tint: "butter" } },
  // the students who still owe October's fee (the fees screen's "Due this month" note)
  { key: "fees", label: "Fees", icon: Wallet, roles: ["admin", "accounts"], badge: { text: String(FEES_OCT.studentsDue), tint: "peach" } },
  { key: "payroll", label: "Payroll", icon: Banknote, roles: ["admin", "accounts"] },
  { key: "accounts", label: "Accounts", icon: Landmark, roles: ["admin", "accounts"] },
  { key: "reports", label: "Reports", icon: ChartColumn, roles: ["admin", "accounts"] },
  { key: "staff", label: "Staff", icon: Users, roles: ["admin", "transport"] },
];

export function Sidebar({
  role,
  active,
  ring,
  badges,
}: {
  role: RoleKey;
  active: NavKey;
  ring?: { key: NavKey; o: number };
  /** A badge's text for this moment (the tour: Fees drops by one once a payment is recorded) */
  badges?: Partial<Record<NavKey, string>>;
}) {
  const items = NAV.filter((n) => n.roles.includes(role));
  return (
    <nav className={s.side} aria-label="SafarDesk menu (sample)">
      <Wordmark />
      <p className={s.sideLabel}>Menu</p>
      <ul className={s.sideList}>
        {items.map(({ key, label, icon: I, badge }) => (
          <li key={key}>
            <span
              className={cx(s.sideItem, key === active && s.sideItemOn)}
              aria-current={key === active ? "page" : undefined}
              style={ring && ring.key === key ? ringStyle(ring.o) : undefined}
              data-nav={key}
            >
              <I aria-hidden className={s.sideIcon} strokeWidth={key === active ? 2.1 : 1.8} />
              <span className={s.sideText}>{label}</span>
              {badge && <span className={cx(s.sideBadge, tintClass(badge.tint))}>{badges?.[key] ?? badge.text}</span>}
            </span>
          </li>
        ))}
      </ul>
      <div className={s.sideFoot}>
        <div className={cx(s.backup, tintClass("mint"))}>
          <span className={s.backupIcon} aria-hidden>
            <CloudCheck strokeWidth={2} />
          </span>
          <span>
            <span className={s.backupTitle}>Backed up today</span>
            <span className={s.backupNote}>2:00 am, to the cloud</span>
          </span>
        </div>
        {role === "admin" && (
          <span className={s.sideItem}>
            <Settings aria-hidden className={s.sideIcon} strokeWidth={1.8} />
            <span className={s.sideText}>Settings</span>
          </span>
        )}
      </div>
    </nav>
  );
}

export function ProfileChip({ role }: { role: RoleKey }) {
  const u = USERS[role];
  return (
    <span className={s.profile}>
      <span className={cx(s.avatar, tintClass(u.tint))} aria-hidden>
        {u.initials}
      </span>
      <span className={s.profileText}>
        <span className={s.profileId}>{u.id}</span>
        <span className={s.profileRole}>{u.role}</span>
      </span>
    </span>
  );
}

export function TopBar({ role }: { role: RoleKey }) {
  return (
    <div className={s.top}>
      <span className={s.topSearch}>
        <Search aria-hidden className={s.topSearchIcon} strokeWidth={2} />
        <span>Search students, buses, routes</span>
        <span className={s.kbd}>/</span>
      </span>
      <span className={s.topRight}>
        <span className={s.topDate}>
          <CalendarDays aria-hidden className={s.topDateIcon} strokeWidth={1.9} />
          {TODAY.short}
        </span>
        <span className={s.bell} role="img" aria-label="Notifications">
          <Bell aria-hidden strokeWidth={1.9} />
          <i className={s.bellDot} />
        </span>
        <ProfileChip role={role} />
      </span>
    </div>
  );
}

/** The desktop app: sidebar, top bar and a content area that holds one page (or two, crossfading in the tour) */
export function AppShell({
  role,
  active,
  children,
  navRing,
  badges,
  overlay,
}: {
  role: RoleKey;
  active: NavKey;
  children: ReactNode;
  navRing?: { key: NavKey; o: number };
  /** The menu badges' text for this moment (Sidebar) */
  badges?: Partial<Record<NavKey, string>>;
  /** Drawn over the whole app in its own pixels (the tour's cursor) */
  overlay?: ReactNode;
}) {
  return (
    <div className={cx(s.app, s.desk)}>
      <Sidebar role={role} active={active} ring={navRing} badges={badges} />
      <div className={s.main}>
        <TopBar role={role} />
        <div className={s.content}>{children}</div>
      </div>
      {overlay}
    </div>
  );
}

/* ———————————————— Phone app chrome ———————————————— */

function StatusBar() {
  return (
    <div className={s.status} aria-hidden>
      <span className={s.statusTime}>{TODAY.clock}</span>
      <span className={s.statusIcons}>
        <svg viewBox="0 0 18 12" className={s.statusSignal}>
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" className={s.statusWifi}>
          <path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0Z" />
          <path d="M3.4 6.8a6.5 6.5 0 0 1 9.2 0l-1.5 1.5a4.4 4.4 0 0 0-6.2 0Z" />
          <path d="M1.1 4.5a9.8 9.8 0 0 1 13.8 0l-1.5 1.5a7.7 7.7 0 0 0-10.8 0Z" />
        </svg>
        <svg viewBox="0 0 27 13" className={s.statusBattery}>
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="2.5" y="2.5" width="16" height="8" rx="2" />
          <rect x="24.8" y="4.3" width="1.8" height="4.4" rx="0.9" fillOpacity="0.45" />
        </svg>
      </span>
    </div>
  );
}

export type PhoneTab = "home" | "trips" | "fees" | "profile";

/** The phone app (a web app installed from the browser): status bar, content, tab bar */
export function PhoneApp({
  children,
  tab,
  tabs = true,
  tone = "ground",
  overlay,
}: {
  children: ReactNode;
  tab?: PhoneTab;
  tabs?: boolean;
  tone?: "ground" | "white";
  overlay?: ReactNode;
}) {
  const items: { key: PhoneTab; label: string; icon: LucideIcon }[] = [
    { key: "home", label: "Home", icon: House },
    { key: "trips", label: "Trips", icon: Bus },
    { key: "fees", label: "Fees", icon: Wallet },
    { key: "profile", label: "Profile", icon: UserRound },
  ];
  return (
    <div className={cx(s.app, s.phone, tone === "white" && s.phoneWhite)}>
      <StatusBar />
      <div className={s.phoneBody}>{children}</div>
      {tabs && (
        <div className={s.tabs} aria-hidden>
          {items.map(({ key, label, icon: I }) => (
            <span key={key} className={cx(s.tab, key === tab && s.tabOn)}>
              <I className={s.tabIcon} strokeWidth={key === tab ? 2.2 : 1.8} />
              {label}
            </span>
          ))}
        </div>
      )}
      <span className={s.homeBar} aria-hidden />
      {overlay}
    </div>
  );
}
