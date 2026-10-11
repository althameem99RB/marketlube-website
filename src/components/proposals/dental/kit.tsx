/**
 * Odanta's product kit: the root, the app shell (the floating charcoal rail,
 * the top bar), the atoms every screen uses, the phone shell, and the shared
 * screen types. Server-safe (no hooks), so the same pieces render in the
 * interactive viewer, the print sheets and the tour. Styles: dental.module.css
 * (every length in design pixels, var(--odpx)).
 *
 * The desktop canvas is 1280 x 760 design pixels (DESK_LAYOUT): the rail at
 * x 12 to 96, the main column at x 116 to 1256; TopBar takes 122 from y 18,
 * so a page's body is the box { x: 116, y: 140, w: 1140, h: 608 }. The phone
 * canvas is 390 x 844 (PhoneShell).
 *
 * Controls: a Btn, IconBtn, PillTabs or Switch renders a real <button> when
 * it gets a handler (the viewer), and an inert <span> without one (print,
 * the tour), so no screen needs two versions. No tel:, mailto: or WhatsApp
 * links anywhere: a "call" or "WhatsApp" control is a button with a word.
 */
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { Outfit } from "next/font/google";
import {
  Armchair,
  ArrowLeft,
  Ban,
  Bell,
  CalendarDays,
  ChartColumn,
  Check,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CircleDashed,
  CircleDot,
  CircleX,
  Clock,
  Ellipsis,
  FileText,
  FlaskConical,
  Headset,
  Hourglass,
  House,
  Landmark,
  LayoutDashboard,
  ListChecks,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareText,
  MessagesSquare,
  Package,
  PhoneCall,
  Plus,
  ReceiptIndianRupee,
  Search,
  Settings,
  TriangleAlert,
  UserCheck,
  UserRound,
  Users,
  UsersRound,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  ASK,
  LABELS,
  TODAY,
  USERS,
  VISIT_STATUS,
  isUpper,
  onViewerLeft,
  toothType,
  universalOf,
  type AvatarTint,
  type Channel,
  type RoleKey,
  type Slot,
  type Surface,
  type Tone,
  type ToothMarks,
  type ToothState,
  type VisitStatus,
} from "./data";
import { clamp01, easeOutCubic, indian, span } from "./format";
import { OdantaMark } from "./logo";
import s from "./dental.module.css";

/* ———————————————— The product font: Outfit, loaded only by the dental kit ———————————————— */

/**
 * Outfit (Google Fonts, SIL OFL; plan §2.6), variable, Latin. preload: false
 * keeps it off every page that doesn't render the kit (SafarDesk's proposal
 * and the rest of marketlube.in carry none); it arrives with the kit's CSS.
 */
export const outfit = Outfit({ subsets: ["latin"], display: "swap", variable: "--font-outfit", preload: false });

/** The class that defines --font-outfit (OdantaRoot and the frames carry it) */
export const fontClass = outfit.variable;

/* ———————————————— Shared screen types (build manifest §5.3) ———————————————— */

/** A box on a screen's design canvas (1280 x 760 desktop, 390 x 844 phone), in design pixels */
export type Box = { x: number; y: number; w: number; h: number };

/** What the tour tells a screen at one instant (DentalTour computes it from t; absent in the viewer and in print) */
export type TourCue = {
  /** 0 to 1 progress of a screen's named moves (each screen documents its keys), e.g. { typed: 0.4, drag: 0.7 } */
  k?: Readonly<Record<string, number>>;
  /** Ids of the elements to ring (ringStyle: a charcoal outline with an offset, never a glow) */
  ring?: readonly string[];
  /** The cursor in design pixels, pressed or not */
  cursor?: { x: number; y: number; down?: boolean };
};

/** Every screen component's props: pure and server-safe (no hooks), so the viewer, print and the tour share it */
export type ScreenProps<S = undefined, A = never> = {
  uid: string; // unique per render: ids for aria and SVG
  p?: number; // intro progress 0 to 1 (1 = settled: print, the poster, reduced motion)
  s?: S; // the screen's state; absent = its default
  on?: (a: A) => void; // the viewer's dispatch; absent = inert (print, the tour)
  cue?: TourCue; // the tour's cue at this instant
};

/** The two design canvases */
export const DESK_CANVAS = { w: 1280, h: 760 } as const;
export const PHONE_CANVAS = { w: 390, h: 844 } as const;

/** Where the shell puts things on the desktop canvas (design pixels; screens build their boxes from these) */
export const DESK_LAYOUT = {
  rail: { x: 12, y: 12, w: 84, h: 736 },
  main: { x: 116, y: 18, w: 1140, h: 730 },
  top: { x: 116, y: 18, w: 1140, h: 106 },
  page: { x: 116, y: 140, w: 1140, h: 608 },
} as const;

/* ———————————————— Small helpers ———————————————— */

export const cx = (...xs: (string | false | null | undefined)[]) => xs.filter(Boolean).join(" ");

/** A length in the screen's design pixels */
export const px = (n: number) => `calc(var(--odpx) * ${n})`;

/**
 * The tour's highlight around an element: a charcoal outline with an offset
 * (never a glow); o from 0 to 1. On the charcoal rail the outline is white
 * (`onDark`), or it would vanish.
 */
export function ringStyle(o?: number, onDark?: boolean): CSSProperties | undefined {
  if (!o) return undefined;
  const a = Math.round(clamp01(o) * 100) / 100;
  return { outline: `calc(var(--odpx) * 2.5) solid ${onDark ? `rgb(255 255 255 / ${a})` : `rgb(42 42 42 / ${a})`}`, outlineOffset: "calc(var(--odpx) * 3)" };
}

/** 1 when the cue rings this id, else 0 */
export const ringOf = (cue: TourCue | undefined, id: string) => (cue?.ring?.includes(id) ? 1 : 0);

/** ringStyle for an id the cue may ring */
export const ringFor = (cue: TourCue | undefined, id: string) => ringStyle(ringOf(cue, id));

/** A named move's progress from the cue (fallback when the tour isn't driving it) */
export const cueK = (cue: TourCue | undefined, key: string, fallback = 1) => cue?.k?.[key] ?? fallback;

/**
 * A card's first-view rise (plan §2.7.2: up 8 px and in over about 240 ms):
 * a pure function of the intro progress, so print and the tour stay still.
 * `at` staggers cards along p; nothing at p = 1.
 */
export function rise(p: number | undefined, at = 0, len = 0.21): CSSProperties | undefined {
  if (p === undefined || p >= 1) return undefined;
  const e = easeOutCubic(span(p, at, at + len));
  if (e >= 1) return undefined;
  return { opacity: Math.round(e * 1000) / 1000, transform: `translateY(calc(var(--odpx) * ${(8 * (1 - e)).toFixed(2)}))` };
}

const TONE: Record<Tone, string> = { good: s.tGood, info: s.tInfo, warning: s.tWarning, critical: s.tCritical, neutral: s.tNeutral };
/** A status tone's class (sets --tone-bg, --tone-ink and --tone-mark) */
export const toneClass = (t: Tone) => TONE[t];

/** A treatment slot's class (sets --slot-bg, --slot-ink and --slot-mark) */
export const slotClass = (slot: Slot) => (slot === "other" ? s.sOther : s[`s${slot}`]);

const AVATAR: Record<AvatarTint, string> = { peri: s.aPeri, mint: s.aMint, sky: s.aSky, rose: s.aRose, amber: s.aAmber, violet: s.aViolet, peach: s.aPeach, slate: s.aSlate };
export const avatarClass = (t: AvatarTint) => AVATAR[t];

/** The kit's stylesheet, for screens that reuse a base class (.num, .prop, .muted, .srOnly) */
export const kitStyles = s;

/* ———————————————— Root and brand ———————————————— */

/**
 * The .odanta wrapper every screen renders inside: the tokens, Outfit and the
 * design-pixel unit. Put it inside a size container (the frames' screens are
 * one): canvas "desktop" maps 1280 design pixels to its width, "phone" 390.
 */
export function OdantaRoot({
  children,
  canvas = "desktop",
  theme = "light",
  still,
  board,
  className,
  style,
  label,
  id,
}: {
  children: ReactNode;
  canvas?: "desktop" | "phone";
  theme?: "light" | "dark";
  /** Print and the tour: no transitions at all */
  still?: boolean;
  /** A free-height board (the kit's dev page), not a fixed screen */
  board?: boolean;
  className?: string;
  style?: CSSProperties;
  /** An accessible name for the region ("Sample screen: Odanta clinic dashboard (sample data)") */
  label?: string;
  id?: string;
}) {
  return (
    <div
      className={cx(fontClass, s.odanta, canvas === "phone" && s.phone, board && s.board, className)}
      data-theme={theme === "dark" ? "dark" : undefined}
      data-still={still ? "" : undefined}
      role={label ? "region" : undefined}
      aria-label={label}
      style={style}
      id={id}
    >
      {children}
    </div>
  );
}

/**
 * Lane A's colour mark (logo.tsx), sized by its box: the box sets the size in
 * design pixels and CSS sets the SVG to fill it, so it scales with the canvas.
 */
export function MarkGlyph({ mono }: { mono?: "charcoal" | "white" }) {
  return <OdantaMark decorative mono={mono} style={{ width: "100%", height: "100%" }} />;
}

/** The mark at a design size (no tile, no circle: plan §2.4) */
export function Mark({ size = 32 }: { size?: number }) {
  return (
    <span style={{ display: "inline-grid", placeItems: "center", width: px(size), height: px(size) }} aria-hidden>
      <MarkGlyph />
    </span>
  );
}

/** "Sample data": charcoal on the light app; white on the tour's charcoal stage */
export function SampleBadge({ tone = "charcoal", style }: { tone?: "charcoal" | "white"; style?: CSSProperties }) {
  return (
    <span className={cx(s.sample, tone === "white" && s.sampleWhite)} style={style}>
      <i className={s.sampleDot} aria-hidden />
      {LABELS.sample}
    </span>
  );
}

/* ———————————————— Desktop shell ———————————————— */

export type NavKey = "today" | "calendar" | "patients" | "bills" | "accounts" | "stock" | "lab" | "automations" | "calls" | "ask" | "reports" | "settings";

/** The rail's twelve items with their routes (the address pill prints the route) */
export const NAV: readonly { key: NavKey; label: string; icon: LucideIcon; route: string }[] = [
  { key: "today", label: "Today", icon: LayoutDashboard, route: "/today" },
  { key: "calendar", label: "Calendar", icon: CalendarDays, route: "/calendar" },
  { key: "patients", label: "Patients", icon: UsersRound, route: "/patients" },
  { key: "bills", label: "Bills", icon: ReceiptIndianRupee, route: "/bills" },
  { key: "accounts", label: "Accounts", icon: Landmark, route: "/accounts" },
  { key: "stock", label: "Stock", icon: Package, route: "/stock" },
  { key: "lab", label: "Lab", icon: FlaskConical, route: "/lab" },
  { key: "automations", label: "Automations", icon: Workflow, route: "/automations" },
  { key: "calls", label: "Calls", icon: Headset, route: "/calls" },
  { key: "ask", label: "Ask", icon: MessagesSquare, route: "/ask" },
  { key: "reports", label: "Reports", icon: ChartColumn, route: "/reports" },
  { key: "settings", label: "Settings", icon: Settings, route: "/settings" },
];

/** The floating charcoal rail (ref-4): the colour mark at 32, twelve labelled items, the active one a periwinkle tile */
export function Rail({ active, cue }: { active: NavKey; cue?: TourCue }) {
  return (
    <nav className={s.rail} aria-label="Odanta menu (sample)">
      <span className={s.railMark}>
        <MarkGlyph />
      </span>
      <ul className={s.railList}>
        {NAV.map(({ key, label, icon: I }) => (
          <li key={key}>
            <span
              className={cx(s.railItem, key === active && s.railItemOn)}
              aria-current={key === active ? "page" : undefined}
              data-nav={key}
              style={ringStyle(ringOf(cue, `nav-${key}`), true)}
            >
              <I aria-hidden strokeWidth={1.75} />
              {label}
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * The desktop app: the rail and the main column. A page renders its TopBar
 * first, then its body (PageBody, 1140 x 608 design pixels). `overlay` draws
 * over the whole canvas in its own pixels (the tour's cursor, a drawer).
 */
export function AppShell({ active, children, overlay, cue }: { active: NavKey; children: ReactNode; overlay?: ReactNode; cue?: TourCue }) {
  return (
    <div className={s.shell}>
      <Rail active={active} cue={cue} />
      <div className={s.main}>{children}</div>
      {overlay}
    </div>
  );
}

/** The page body under the top bar (position: relative, flex: 1) */
export function PageBody({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={cx(s.page, className)} style={style}>
      {children}
    </div>
  );
}

/** A name in periwinkle-700, as in "Good morning, Dr. Nisha" (ref-3) */
export function Accent({ children }: { children: ReactNode }) {
  return <span className={s.accent}>{children}</span>;
}

export function ProfileChip({ user = "owner" }: { user?: RoleKey }) {
  const u = USERS[user];
  return (
    <span className={s.profile}>
      <Avatar initials={u.initials} tint={u.tint} size={32} />
      <span className={s.profileText}>
        <span className={s.profileName}>{u.name}</span>
        <span className={s.profileRole}>{u.role}</span>
      </span>
    </span>
  );
}

export function BranchSwitch({ name, onClick }: { name: string; onClick?: () => void }) {
  const inner = (
    <>
      <MapPin aria-hidden strokeWidth={1.75} />
      {name}
      <ChevronDown aria-hidden strokeWidth={1.75} />
    </>
  );
  return onClick ? (
    <button type="button" className={s.branch} onClick={onClick} aria-label={`Branch: ${name}`}>
      {inner}
    </button>
  ) : (
    <span className={s.branch}>{inner}</span>
  );
}

export type TopBarAction = { label: string; id?: string; onClick?: () => void; style?: CSSProperties };

/**
 * The top bar (ref-1, ref-4). Row 1: the search pill; "Sample data"; the
 * Ask Odanta pill (periwinkle, charcoal text); the bell with a dot; the
 * profile chip. Row 2: a small slate kicker or greeting over the big title,
 * or the title over a small line; the actions on the right, ending with the
 * main action as a charcoal pill with a plus. Use kicker + title or
 * title + sub (row 2 is 54 design pixels).
 */
export function TopBar({
  kicker,
  title,
  greet,
  sub,
  search = "Search patients, phone numbers, bills",
  ask = true,
  user = "owner",
  branch,
  action,
  extra,
  cue,
}: {
  kicker?: ReactNode;
  title: ReactNode;
  /** The title at the greeting size (22): the dashboard's "Good morning, Dr. Nisha" */
  greet?: boolean;
  sub?: ReactNode;
  search?: string;
  ask?: boolean;
  user?: RoleKey;
  branch?: string;
  action?: TopBarAction;
  extra?: ReactNode;
  cue?: TourCue;
}) {
  return (
    <header className={s.top}>
      <div className={s.topRow}>
        <span className={s.search} style={ringFor(cue, "search")}>
          <Search aria-hidden strokeWidth={1.75} />
          <span>{search}</span>
        </span>
        <span className={s.topSpacer} />
        <SampleBadge />
        {ask && (
          <span className={s.askPill} style={ringFor(cue, "askPill")}>
            <MessagesSquare aria-hidden strokeWidth={1.75} />
            Ask Odanta
          </span>
        )}
        <IconBtn icon={Bell} label="Notifications" size={40} dot />
        <ProfileChip user={user} />
      </div>
      <div className={s.topHeadRow}>
        <div className={s.topHead}>
          {kicker && <p className={s.kicker}>{kicker}</p>}
          <p className={cx(s.title, greet && s.titleGreet)}>{title}</p>
          {sub && <p className={s.sub}>{sub}</p>}
        </div>
        {(extra || branch || action) && (
          <div className={s.topActions}>
            {extra}
            {branch && <BranchSwitch name={branch} />}
            {action && (
              <Btn kind="main" onClick={action.onClick} id={action.id} style={{ ...action.style, ...ringFor(cue, action.id ?? "mainAction") }}>
                {action.label}
              </Btn>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

/* ———————————————— Atoms ———————————————— */

/** A status chip (plan §2.5.3): a pill with a dot and a word; colour never alone */
export function StatusChip({
  tone,
  children,
  dot = true,
  size = "m",
  icon: I,
  id,
  style,
}: {
  tone: Tone;
  children: ReactNode;
  dot?: boolean;
  size?: "s" | "m" | "l";
  icon?: LucideIcon;
  id?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={cx(s.chip, toneClass(tone), !dot && s.chipNoDot, size === "s" && s.chipS, size === "l" && s.chipL)} id={id} style={style}>
      {dot && <i className={s.chipDot} aria-hidden />}
      {I && <I aria-hidden strokeWidth={1.75} />}
      {children}
    </span>
  );
}

/** A plain meta or time chip (ref-2, ref-3): neutral, no dot */
export function Chip({ children, tone = "neutral", size = "m", icon, style }: { children: ReactNode; tone?: Tone; size?: "s" | "m" | "l"; icon?: LucideIcon; style?: CSSProperties }) {
  return (
    <StatusChip tone={tone} dot={false} size={size} icon={icon} style={style}>
      {children}
    </StatusChip>
  );
}

/** The periwinkle "AI" tag (visit blocks the receptionist booked; "Handled by Odanta Voice") */
export function AiTag({ children = "AI", size = "s", icon: I, style }: { children?: ReactNode; size?: "s" | "l"; icon?: LucideIcon; style?: CSSProperties }) {
  return (
    <span className={cx(s.aiTag, size === "l" && s.aiTagL)} style={style}>
      {I && <I aria-hidden strokeWidth={1.75} />}
      {children}
    </span>
  );
}

/** "Add-on" beside a screen's or a feature's title */
export function AddOnChip({ children = LABELS.addOn }: { children?: ReactNode }) {
  return <span className={s.addOn}>{children}</span>;
}

const CHANNEL: Record<Channel, { label: string; icon: LucideIcon }> = {
  whatsapp: { label: "WhatsApp", icon: MessageCircle },
  sms: { label: "SMS", icon: MessageSquareText },
  email: { label: "Email", icon: Mail },
  ai: { label: LABELS.aiCall, icon: PhoneCall },
  followUp: { label: "Follow-up", icon: UserCheck },
  staff: { label: "Team", icon: Users },
};

/** A rule's channel as a chip: a message icon and the word (no WhatsApp logo); the AI call in mint */
export function ChannelChip({ channel, label, style }: { channel: Channel; label?: string; style?: CSSProperties }) {
  const c = CHANNEL[channel];
  const I = c.icon;
  return (
    <span className={cx(s.channel, channel === "ai" && s.channelAi)} style={style}>
      <I aria-hidden strokeWidth={1.75} />
      {label ?? c.label}
    </span>
  );
}

export type BtnKind = "outline" | "primary" | "ghost" | "peri" | "mint" | "white" | "main";

/** A pill button: charcoal primary, outline, ghost, solid periwinkle or mint; "main" is the charcoal pill with a plus */
export function Btn({
  children,
  kind = "outline",
  size = "m",
  icon: I,
  iconRight: IR,
  onClick,
  id,
  style,
  label,
  pressed,
  block,
}: {
  children: ReactNode;
  kind?: BtnKind;
  size?: "s" | "m" | "l" | "phone";
  icon?: LucideIcon;
  iconRight?: LucideIcon;
  onClick?: () => void;
  id?: string;
  style?: CSSProperties;
  /** An accessible name when the visible words aren't enough */
  label?: string;
  pressed?: boolean;
  block?: boolean;
}) {
  const cls = cx(
    s.btn,
    (kind === "primary" || kind === "main") && s.btnPrimary,
    kind === "main" && s.btnMain,
    kind === "ghost" && s.btnGhost,
    kind === "peri" && s.btnPeri,
    kind === "mint" && s.btnMint,
    kind === "white" && s.btnWhite,
    size === "s" && s.btnS,
    size === "l" && s.btnL,
    size === "phone" && s.btnPhone,
    block && s.btnBlock,
  );
  const inner = (
    <>
      {kind === "main" ? (
        <span className={s.plusDisc} aria-hidden>
          <Plus strokeWidth={1.75} />
        </span>
      ) : (
        I && <I aria-hidden strokeWidth={1.75} />
      )}
      {children}
      {IR && <IR aria-hidden strokeWidth={1.75} />}
    </>
  );
  return onClick ? (
    <button type="button" className={cls} onClick={onClick} aria-label={label} aria-pressed={pressed} id={id} style={style}>
      {inner}
    </button>
  ) : (
    <span className={cls} id={id} style={style} aria-label={label}>
      {inner}
    </span>
  );
}

/** A round icon button (the bell with its dot, a chevron in a 32 px circle, message and call buttons) */
export function IconBtn({
  icon: I,
  label,
  size = 36,
  kind = "white",
  square,
  dot,
  onClick,
  id,
  style,
}: {
  icon: LucideIcon;
  label: string;
  size?: number;
  kind?: "white" | "charcoal" | "soft" | "peri";
  square?: boolean;
  dot?: boolean;
  onClick?: () => void;
  id?: string;
  style?: CSSProperties;
}) {
  const cls = cx(s.iconBtn, kind === "charcoal" && s.iconBtnCharcoal, kind === "soft" && s.iconBtnSoft, kind === "peri" && s.iconBtnPeri, square && s.iconBtnSquare);
  const st = { width: px(size), height: px(size), ...style };
  const inner = (
    <>
      <I aria-hidden strokeWidth={1.75} />
      {dot && <i className={s.iconDot} aria-hidden />}
    </>
  );
  return onClick ? (
    <button type="button" className={cls} style={st} onClick={onClick} aria-label={label} id={id}>
      {inner}
    </button>
  ) : (
    <span className={cls} style={st} role="img" aria-label={label} id={id}>
      {inner}
    </span>
  );
}

export type PillTab = { key: string; label: string; count?: number };

/**
 * Pill tabs (ref-1, ref-6) with counts. With `equal` (the default) every pill
 * has the same width and the active one slides; `equal={false}` sizes each
 * pill to its words. Ring ids for the tour: `tab-<key>`.
 */
export function PillTabs({
  items,
  active,
  onSelect,
  tone = "soft",
  size = "m",
  equal = true,
  onCard,
  label,
  cue,
  style,
}: {
  items: readonly PillTab[];
  active: string;
  onSelect?: (key: string) => void;
  tone?: "soft" | "solid";
  size?: "s" | "m";
  equal?: boolean;
  /** On a white card: a sunk track with a hairline */
  onCard?: boolean;
  label?: string;
  cue?: TourCue;
  style?: CSSProperties;
}) {
  const i = Math.max(0, items.findIndex((t) => t.key === active));
  // a tablist's keys (arrows, Home, End): select the next tab and move focus to it, with no hooks
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!onSelect) return;
    const n = items.length;
    const at = items.findIndex((t) => t.key === active);
    const next =
      e.key === "ArrowRight" ? (at + 1) % n : e.key === "ArrowLeft" ? (at - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    onSelect(items[next].key);
    const tabs = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabs?.[next]?.focus();
  };
  return (
    <div
      className={cx(s.tabs, !equal && s.tabsFit, tone === "solid" && s.tabsSolid, size === "s" && s.tabsS, onCard && s.tabsOnCard)}
      role={onSelect ? "tablist" : undefined}
      aria-label={label}
      style={{ ...({ "--tab-n": items.length, "--tab-i": i } as CSSProperties), ...style }}
    >
      {equal && <span className={s.tabSlider} aria-hidden />}
      {items.map((t) => {
        const on = t.key === active;
        const content = (
          <>
            {t.label}
            {t.count !== undefined && <span className={s.tabCount}>{t.count}</span>}
          </>
        );
        const cls = cx(s.tabItem, on && s.tabItemOn);
        return onSelect ? (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            className={cls}
            onClick={() => onSelect(t.key)}
            onKeyDown={onKey}
            style={ringFor(cue, `tab-${t.key}`)}
          >
            {content}
          </button>
        ) : (
          <span key={t.key} className={cls} style={ringFor(cue, `tab-${t.key}`)}>
            {content}
          </span>
        );
      })}
    </div>
  );
}

/** An on or off switch (charcoal when on) */
export function Switch({ on, label, onToggle, id, style }: { on: boolean; label: string; onToggle?: () => void; id?: string; style?: CSSProperties }) {
  const cls = cx(s.switch, on && s.switchOn);
  return onToggle ? (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className={cls} onClick={onToggle} id={id} style={style}>
      <span className={s.switchKnob} />
    </button>
  ) : (
    <span className={cls} role="img" aria-label={`${label}: ${on ? "on" : "off"}`} id={id} style={style}>
      <span className={s.switchKnob} />
    </span>
  );
}

/** Initials on a pastel disc (ref-3): never a face */
export function Avatar({ initials, tint = "slate", size = 32, style }: { initials: string; tint?: AvatarTint; size?: number; style?: CSSProperties }) {
  return (
    <span className={cx(s.avatar, avatarClass(tint))} style={{ width: px(size), height: px(size), fontSize: px(size * 0.38), ...style }} aria-hidden>
      {initials}
    </span>
  );
}

const STATUS_GLYPH: Record<VisitStatus, LucideIcon> = {
  done: Check,
  inChair: Armchair,
  waiting: Hourglass,
  confirmed: CircleCheck,
  notConfirmed: CircleDashed,
  missed: CircleX,
  cancelled: Ban,
};

/**
 * A calendar visit block: the treatment slot's fill and ink with a 3 px
 * deeper bar on the left; the name, the work and tooth in words; the status
 * glyph (its word on hover, or printed with `statusWord`); a periwinkle "AI"
 * tag when Odanta Voice booked it; a small red dot for a recorded alert; done
 * visits at 70%. `size` s is one line (a 30-minute block), m two, l three.
 * The calendar places it (style: top, height).
 */
export function VisitBlock({
  slot,
  name,
  work,
  status,
  ai,
  alert,
  size = "m",
  statusWord,
  onClick,
  id,
  style,
}: {
  slot: Slot;
  name: string;
  work: string;
  status: VisitStatus;
  ai?: boolean;
  alert?: boolean;
  size?: "s" | "m" | "l";
  statusWord?: boolean;
  onClick?: () => void;
  id?: string;
  style?: CSSProperties;
}) {
  const st = VISIT_STATUS[status];
  const G = STATUS_GLYPH[status];
  const word = statusWord ? st.word : <span className={s.srOnly}>{st.word}</span>;
  const cls = cx(s.visit, slotClass(slot), size === "s" && s.visitS, status === "done" && s.visitDone, status === "cancelled" && s.visitCancelled);
  const body =
    size === "s" ? (
      <>
        <span className={s.visitName}>{name}</span>
        <span className={s.visitWork}>{work}</span>
        {ai && <AiTag />}
        <span className={s.visitStatus}>
          <G aria-hidden strokeWidth={1.75} />
          {word}
        </span>
      </>
    ) : (
      <>
        <span className={s.visitRow}>
          <span className={s.visitName}>{name}</span>
          {ai && <AiTag />}
        </span>
        <span className={s.visitRow}>
          <span className={s.visitWork}>{work}</span>
          <span className={s.visitSpacer} />
          {size === "m" && (
            <span className={s.visitStatus}>
              <G aria-hidden strokeWidth={1.75} />
              {word}
            </span>
          )}
        </span>
        {size === "l" && (
          <span className={s.visitStatus}>
            <G aria-hidden strokeWidth={1.75} />
            {statusWord === false ? <span className={s.srOnly}>{st.word}</span> : st.word}
          </span>
        )}
      </>
    );
  const title = `${name}, ${work}: ${st.word}${ai ? ", booked by Odanta Voice" : ""}${alert ? ", has an alert" : ""}`;
  const extra = alert && <i className={s.visitAlert} aria-hidden />;
  return onClick ? (
    <button type="button" className={cls} onClick={onClick} id={id} style={style} title={title}>
      {body}
      {extra}
    </button>
  ) : (
    <div className={cls} id={id} style={style} title={title}>
      {body}
      {extra}
    </div>
  );
}

/** A recorded medical alert: red ink on red-100 (ref-2's alert box, for what the patient confirmed) */
export function AlertBox({ title, children, icon: I = TriangleAlert, id, style }: { title?: ReactNode; children?: ReactNode; icon?: LucideIcon; id?: string; style?: CSSProperties }) {
  return (
    <div className={cx(s.box, s.boxAlert)} role="note" id={id} style={style}>
      <I aria-hidden strokeWidth={1.75} />
      <div>
        {title && <p className={s.boxTitle}>{title}</p>}
        {children && <div className={s.boxText}>{children}</div>}
      </div>
    </div>
  );
}

/** A warning in amber (a balance due at a visit; an allergy on record beside a prescription) */
export function WarnBox({ title, children, icon: I = CircleAlert, id, style }: { title?: ReactNode; children?: ReactNode; icon?: LucideIcon; id?: string; style?: CSSProperties }) {
  return (
    <div className={cx(s.box, s.boxWarn)} role="note" id={id} style={style}>
      <I aria-hidden strokeWidth={1.75} />
      <div>
        {title && <p className={s.boxTitle}>{title}</p>}
        {children && <div className={s.boxText}>{children}</div>}
      </div>
    </div>
  );
}

/** A rule as a pill chain: When · If · Do · At (plan §2.8), with its last runs as status dots */
export function RuleChain({ when, cond, action, at, runs, style }: { when: ReactNode; cond?: ReactNode; action: ReactNode; at?: ReactNode; runs?: readonly Tone[]; style?: CSSProperties }) {
  const parts: [string, ReactNode][] = [["When", when]];
  if (cond) parts.push(["If", cond]);
  parts.push(["Do", action]);
  if (at) parts.push(["At", at]);
  return (
    <div className={s.chain} style={style}>
      {parts.map(([k, v], i) => (
        <span key={k} style={{ display: "contents" }}>
          {i > 0 && <ChevronRight aria-hidden className={s.chainArrow} strokeWidth={1.75} />}
          <span className={s.chainPill}>
            <span className={s.chainKey}>{k}</span>
            <span>{v}</span>
          </span>
        </span>
      ))}
      {runs && runs.length > 0 && (
        <span className={s.runs} role="img" aria-label={`Last ${runs.length} runs`}>
          {runs.map((t, i) => (
            <i key={i} className={cx(s.runDot, toneClass(t))} />
          ))}
        </span>
      )}
    </div>
  );
}

export type FlowKind = "trigger" | "check" | "whatsapp" | "sms" | "email" | "wait" | "ai" | "followUp" | "outcome";

const FLOW: Record<FlowKind, { icon: LucideIcon; node?: string }> = {
  trigger: { icon: Clock, node: s.flowNodePeri },
  check: { icon: ListChecks },
  whatsapp: { icon: MessageCircle, node: s.flowNodeMint },
  sms: { icon: MessageSquareText, node: s.flowNodeMint },
  email: { icon: Mail, node: s.flowNodeMint },
  wait: { icon: Hourglass },
  ai: { icon: PhoneCall, node: s.flowNodeAi },
  followUp: { icon: UserCheck },
  outcome: { icon: CircleDot },
};

/**
 * One node of an automation's flow, joined to the next by a plain line.
 * `state`: "lit" (the tour lights steps in order) or "dim" (not reached yet).
 * `children` sit under the words (the WhatsApp preview bubble).
 */
export function FlowStep({
  kind,
  label,
  text,
  note,
  last,
  state,
  children,
  id,
  style,
}: {
  kind: FlowKind;
  label: ReactNode;
  text: ReactNode;
  note?: ReactNode;
  last?: boolean;
  state?: "lit" | "dim";
  children?: ReactNode;
  id?: string;
  style?: CSSProperties;
}) {
  const f = FLOW[kind];
  const I = f.icon;
  return (
    <div className={cx(s.flowStep, state === "lit" && s.flowLit, state === "dim" && s.flowDim)} id={id} style={style}>
      {!last && <span className={s.flowLine} aria-hidden />}
      <span className={cx(s.flowNode, f.node)} aria-hidden>
        <I strokeWidth={1.75} />
      </span>
      <div className={s.flowBody}>
        <p className={s.flowLabel}>{label}</p>
        <p className={s.flowText}>{text}</p>
        {note && <p className={s.flowNote}>{note}</p>}
        {children && <div className={s.flowExtra}>{children}</div>}
      </div>
    </div>
  );
}

/** The assistant's avatar: the app-icon tile (a charcoal rounded square with the colour mark), never the mark in a circle */
export function AiAvatar({ size = 30 }: { size?: number }) {
  return (
    <span className={s.aiAvatar} style={{ width: px(size), height: px(size), borderRadius: px(size * 0.3) }} aria-hidden>
      <span style={{ display: "grid", width: "66%", height: "66%" }}>
        <MarkGlyph />
      </span>
    </span>
  );
}

/**
 * Ask Odanta's chat: the asker's question in a periwinkle-100 bubble; the
 * answer as a white card with the slate "What I looked up:" line.
 */
export function ChatBubble({ from, children, name, lookedUp, id, style }: { from: "user" | "ai"; children: ReactNode; name?: string; lookedUp?: ReactNode; id?: string; style?: CSSProperties }) {
  if (from === "user") {
    return (
      <div className={s.bubbleUser} id={id} style={style}>
        {children}
      </div>
    );
  }
  return (
    <div className={s.bubbleAi} id={id} style={style}>
      <AiAvatar />
      <div className={s.bubbleAiCard}>
        {name && <p className={s.bubbleName}>{name}</p>}
        {children}
        {lookedUp && (
          <p className={s.lookedUp}>
            <Search aria-hidden strokeWidth={1.75} />
            <span>
              <span className={s.lookedUpLabel}>{ASK.lookedUpLabel}</span> {lookedUp}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * Every AI action as a confirm card (plan §3.4.1): Confirm (charcoal),
 * Change (outline), Cancel; nothing runs before Confirm. `state` "done" shows
 * the done line in mint. Ring id for the tour's press: `confirmBtn`.
 */
export function ConfirmCard({
  children,
  state = "ask",
  done,
  title,
  onConfirm,
  onChange,
  onCancel,
  cue,
  id,
  style,
}: {
  children: ReactNode;
  state?: "ask" | "done";
  done?: ReactNode;
  title?: ReactNode;
  onConfirm?: () => void;
  onChange?: () => void;
  onCancel?: () => void;
  cue?: TourCue;
  id?: string;
  style?: CSSProperties;
}) {
  if (state === "done") {
    return (
      <div className={cx(s.confirm, s.confirmDone)} role="status" id={id} style={style}>
        <CircleCheck aria-hidden strokeWidth={1.75} />
        <p>{done}</p>
      </div>
    );
  }
  return (
    <div className={s.confirm} id={id} style={style}>
      {title && <p className={s.confirmTitle}>{title}</p>}
      <p>{children}</p>
      <div className={s.confirmActions}>
        <Btn kind="primary" size="s" onClick={onConfirm} style={ringFor(cue, "confirmBtn")}>
          Confirm
        </Btn>
        <Btn size="s" onClick={onChange}>
          Change
        </Btn>
        <Btn kind="ghost" size="s" onClick={onCancel}>
          Cancel
        </Btn>
      </div>
    </div>
  );
}

/**
 * One line of a call's transcript: "AI" (mint) or "Caller". `typed` (0 to 1)
 * shows the first part of a string while the full line keeps its space, so
 * typing never moves the layout. `tag` takes the "Sample call" chip.
 */
export function TranscriptLine({ who, children, time, tag, typed, id, style }: { who: "ai" | "caller"; children: ReactNode; time?: string; tag?: ReactNode; typed?: number; id?: string; style?: CSSProperties }) {
  const partial = typeof children === "string" && typed !== undefined && typed < 1;
  return (
    <div className={s.tline} id={id} style={style}>
      <span className={cx(s.tlineWho, who === "ai" ? s.tlineAi : s.tlineCaller)}>{who === "ai" ? "AI" : "Caller"}</span>
      <div className={s.tlineBody}>
        {partial ? (
          <p style={{ position: "relative" }}>
            <span style={{ visibility: "hidden" }} aria-hidden>
              {children}
            </span>
            <span style={{ position: "absolute", inset: 0 }}>{(children as string).slice(0, Math.round((children as string).length * clamp01(typed ?? 1)))}</span>
          </p>
        ) : (
          <p>{children}</p>
        )}
        {(time || tag) && (
          <p className={s.tlineMeta}>
            {time}
            {tag}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * Odanta Voice's speaking indicator: five rounded bars in the root-pill shape
 * (no glow, no gradient). Still unless the tour passes `phase` (0 to 1, any
 * number of turns); the heights then follow it deterministically.
 */
export function WaveBars({ phase, size = 24, color, style }: { phase?: number; size?: number; color?: string; style?: CSSProperties }) {
  const still = [0.42, 0.74, 1, 0.66, 0.46];
  const hs = still.map((b, i) => (phase === undefined ? b : 0.3 + 0.7 * Math.abs(Math.sin(phase * Math.PI * 2 + i * 1.15)) * (0.75 + 0.25 * b)));
  return (
    <span className={s.wave} style={{ height: px(size), gap: px(size * 0.12), color, ...style }} aria-hidden>
      {hs.map((h, i) => (
        <i key={i} className={s.waveBar} style={{ width: px(size * 0.2), height: px(Math.round(size * h * 100) / 100) }} />
      ))}
    </span>
  );
}

/** A masked sample phone number ("+91 98••• ••214"), read aloud as hidden */
export function MaskedPhone({ value }: { value: string }) {
  const tail = value.match(/(\d+)\s*$/)?.[1] ?? "";
  return (
    <span className={s.phoneNum} aria-label={`Phone number hidden in the sample, ending ${tail}`}>
      {value}
    </span>
  );
}

/**
 * A rupee amount, Indian grouping, tabular figures ("₹48,350"). For a big
 * standalone figure: `small` sets the ₹ small beside it, `prop` proportional
 * figures (plan §2.6).
 */
export function Inr({ value, decimals = 0, small, prop, className, style }: { value: number; decimals?: number; small?: boolean; prop?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <span className={cx(s.inr, small && s.inrSmall, prop ? s.prop : s.num, className)} style={style}>
      {value < 0 && "−"}
      <span className={s.inrCur}>₹</span>
      {indian(Math.abs(value), decimals)}
    </span>
  );
}

/**
 * A card: white by default; a solid periwinkle or mint block (charcoal text)
 * for a screen's one or two headline numbers; slate-100 for quiet blocks;
 * a dashed outline for "add" (ref-4). Radius 24 (hero blocks 28), padding 24.
 */
export function Card({
  title,
  sub,
  action,
  tone = "white",
  hero,
  pad = 24,
  children,
  className,
  style,
  id,
}: {
  title?: ReactNode;
  sub?: ReactNode;
  action?: ReactNode;
  tone?: "white" | "peri" | "mint" | "slate" | "dashed";
  hero?: boolean;
  pad?: number | false;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
}) {
  return (
    <div
      className={cx(s.card, tone === "peri" && s.cardPeri, tone === "mint" && s.cardMint, tone === "slate" && s.cardSlate, tone === "dashed" && s.cardDashed, hero && s.cardHero, className)}
      style={{ padding: pad === false ? undefined : px(pad), ...style }}
      id={id}
    >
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

/** A tile inside a card (radius 16): sunk slate-50 by default, white with a hairline, or a soft periwinkle or mint */
export function Tile({ children, tone = "sunk", className, style, id }: { children?: ReactNode; tone?: "sunk" | "white" | "peri" | "mint"; className?: string; style?: CSSProperties; id?: string }) {
  return (
    <div className={cx(s.tile, tone === "white" && s.tileWhite, tone === "peri" && s.tilePeri, tone === "mint" && s.tileMint, className)} style={style} id={id}>
      {children}
    </div>
  );
}

/** A KPI with an underline bar (ref-6): the label, the figure, a thin bar filled to `bar.value` (0 to 1) */
export function Stat({ label, value, sub, bar, style }: { label: ReactNode; value: ReactNode; sub?: ReactNode; bar?: { value: number; color: string }; style?: CSSProperties }) {
  return (
    <div className={s.stat} style={style}>
      <p className={s.statLabel}>{label}</p>
      <p className={s.statValue}>{value}</p>
      {sub && <p className={s.statLabel}>{sub}</p>}
      {bar && (
        <span className={s.statBar} aria-hidden>
          <i style={{ width: `${Math.round(clamp01(bar.value) * 1000) / 10}%`, background: bar.color }} />
        </span>
      )}
    </div>
  );
}

/** A toast (charcoal, the float shadow): "Moved to 6:30 pm. Send Aysha a WhatsApp?" Send · Not now */
export function Toast({
  children,
  icon: I = CircleCheck,
  actions,
  id,
  style,
}: {
  children: ReactNode;
  icon?: LucideIcon | null;
  actions?: readonly { label: string; onClick?: () => void; ghost?: boolean }[];
  id?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={s.toast} role="status" id={id} style={style}>
      {I && <I aria-hidden strokeWidth={1.75} />}
      <span>{children}</span>
      {actions && actions.length > 0 && (
        <span className={s.toastActions}>
          {actions.map((a) =>
            a.onClick ? (
              <button key={a.label} type="button" className={cx(s.toastBtn, a.ghost && s.toastBtnGhost)} onClick={a.onClick}>
                {a.label}
              </button>
            ) : (
              <span key={a.label} className={cx(s.toastBtn, a.ghost && s.toastBtnGhost)}>
                {a.label}
              </span>
            ),
          )}
        </span>
      )}
    </div>
  );
}

/**
 * A drawer from the canvas's right edge (the booking drawer, the call
 * settings): white, radius 24, the one float shadow. `p` slides it in
 * (0 = off the canvas, 1 = open), so the tour and print stay deterministic.
 */
export function Drawer({
  title,
  sub,
  children,
  footer,
  width = 420,
  onClose,
  p = 1,
  id,
  style,
}: {
  title: ReactNode;
  sub?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  width?: number;
  onClose?: () => void;
  p?: number;
  id?: string;
  style?: CSSProperties;
}) {
  const e = easeOutCubic(clamp01(p));
  return (
    <aside
      className={s.drawer}
      id={id}
      style={{ width: px(width), transform: e < 1 ? `translateX(calc(var(--odpx) * ${((1 - e) * (width + 24)).toFixed(1)}))` : undefined, ...style }}
      aria-label={typeof title === "string" ? title : undefined}
    >
      <div className={s.drawerHead}>
        <div>
          <p className={s.drawerTitle}>{title}</p>
          {sub && <p className={s.drawerSub}>{sub}</p>}
        </div>
        <IconBtn icon={X} label="Close" size={34} kind="soft" onClick={onClose} />
      </div>
      <div className={s.drawerBody}>{children}</div>
      {footer && <div className={s.drawerFoot}>{footer}</div>}
    </aside>
  );
}

/** A soft bar where a figure lands (the morning before opening: never a zero) */
export function Skel({ w = 64, h = 22 }: { w?: number; h?: number }) {
  return <span className={s.skel} style={{ width: px(w), height: px(h) }} aria-hidden />;
}

/** A chart legend (two or more series): a key, the label, the value in ink */
export function Legend({ items, column, style }: { items: readonly { label: ReactNode; color: string; value?: ReactNode }[]; column?: boolean; style?: CSSProperties }) {
  return (
    <ul className={cx(s.legend, column && s.legendCol)} style={style}>
      {items.map((it, i) => (
        <li key={i} className={s.legendItem}>
          <i className={s.legendKey} style={{ background: it.color }} aria-hidden />
          <span className={s.legendLabel}>{it.label}</span>
          {it.value !== undefined && <span className={s.legendValue}>{it.value}</span>}
        </li>
      ))}
    </ul>
  );
}

/** The tour's cursor: a plain charcoal arrow at (x, y) in the canvas's design pixels */
export function TourCursor({ x, y, down }: { x: number; y: number; down?: boolean }) {
  return (
    <svg className={cx(s.cursor, down && s.cursorDown)} style={{ left: px(x), top: px(y) }} viewBox="0 0 24 24" aria-hidden>
      <path d="M4 2.5 4 19.2 8.6 15.1 11.6 21.6 14.6 20.2 11.6 13.9 17.8 13.6Z" fill="#2A2A2A" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ———————————————— Teeth (our own glyphs: Lucide has no tooth) ———————————————— */

const MARK_FILL: Record<ToothState, string> = {
  earlier: "var(--od-mark-earlier)",
  planned: "none",
  progress: "var(--od-mark-progress)",
  done: "var(--od-mark-done)",
};
const MARK_LINE: Record<ToothState, string> = {
  earlier: "var(--od-line-earlier)",
  planned: "var(--od-line-planned)",
  progress: "var(--od-line-progress)",
  done: "var(--od-line-done)",
};

type Geo = { crown: string; x0: number; x1: number; roots: { x: number; w: number; h: number }[] };

/** Each tooth type drawn crown-up in a 40 x 46 box: a notched crown block over root pills (the logo's bento tooth) */
function geometry(type: ReturnType<typeof toothType>): Geo {
  const block = (x0: number, x1: number, r: number, notch: number, depth: number) => {
    const c = (x0 + x1) / 2;
    const n = notch / 2;
    const top = notch
      ? `H${c - n}C${c - n * 0.45},0 ${c - n * 0.55},${depth} ${c},${depth}C${c + n * 0.55},${depth} ${c + n * 0.45},0 ${c + n},0`
      : "";
    return `M${x0 + r},0${top}H${x1 - r}A${r},${r} 0 0 1 ${x1},${r}V${20 - r}A${r},${r} 0 0 1 ${x1 - r},20H${x0 + r}A${r},${r} 0 0 1 ${x0},${20 - r}V${r}A${r},${r} 0 0 1 ${x0 + r},0Z`;
  };
  if (type === "molar") return { crown: block(3, 37, 7, 12, 4), x0: 3, x1: 37, roots: [{ x: 6, w: 9, h: 24 }, { x: 25, w: 9, h: 24 }] };
  if (type === "premolar") return { crown: block(7, 33, 7, 9, 3), x0: 7, x1: 33, roots: [{ x: 15.5, w: 9, h: 24 }] };
  if (type === "canine")
    return {
      crown: "M9,9Q9,3.4 14,2.2L20,0L26,2.2Q31,3.4 31,9V15A5,5 0 0 1 26,20H14A5,5 0 0 1 9,15Z",
      x0: 9,
      x1: 31,
      roots: [{ x: 15.5, w: 9, h: 25 }],
    };
  return { crown: block(10, 30, 5, 0, 0), x0: 10, x1: 30, roots: [{ x: 16, w: 8, h: 23 }] };
}

const covers = (m: readonly Surface[] | "whole" | undefined, f: Surface) => (m === "whole" ? true : !!m?.includes(f));

/**
 * One tooth: a flat glyph (molar, premolar, canine, incisor; roots up for the
 * upper jaw) over its five-surface diagram, with plan §2.7.3's marks: earlier
 * work slate, planned an amber outline, in progress periwinkle, done mint,
 * missing dashed and greyed, a recorded finding as charcoal hatching (its
 * word in the title and the legend), a root canal line, a crown cap, a
 * bridge link (reaching 4 units past the glyph's edge), an implant screw.
 * Mesial faces the midline, so the two halves of the chart mirror. Drawn on
 * a 40-unit width: `size` is its width in design pixels; the height is
 * 94/40 of it (80/40 without the number).
 */
export function ToothGlyph({
  n,
  marks = {},
  size = 40,
  label = true,
  numbering = "fdi",
  selected,
  uid = "tooth",
  title,
  onClick,
  id,
  style,
}: {
  n: number;
  marks?: ToothMarks;
  size?: number;
  label?: boolean;
  numbering?: "fdi" | "universal";
  selected?: boolean;
  uid?: string;
  title?: string;
  onClick?: () => void;
  id?: string;
  style?: CSSProperties;
}) {
  const type = toothType(n);
  const upper = isUpper(n);
  const mesialRight = onViewerLeft(n);
  const g = geometry(type);
  const LH = label ? 14 : 0;
  const TH = 46;
  const GAP = 4;
  const SH = 30;
  const H = LH + TH + GAP + SH;
  const toothY = upper ? LH : SH + GAP;
  const surfY = upper ? LH + TH + GAP : 0;
  const missing = !!marks.missing;
  const dash = missing ? "3 2" : undefined;
  const hatchId = `${uid}-h${n}`;
  const clipId = `${uid}-c${n}`;
  const whole = (["done", "progress", "earlier"] as const).find((k) => marks[k] === "whole");
  const crownFill = missing ? "none" : whole ? MARK_FILL[whole] : "var(--od-tooth-fill)";
  const line = "var(--od-tooth-line)";

  // the five regions; for the upper jaw buccal is at the top, for the lower jaw lingual
  const y = surfY;
  const region: Record<"top" | "bottom" | "left" | "right" | "center", string> = {
    top: `5,${y} 35,${y} 26,${y + 9} 14,${y + 9}`,
    bottom: `14,${y + 21} 26,${y + 21} 35,${y + 30} 5,${y + 30}`,
    left: `5,${y} 14,${y + 9} 14,${y + 21} 5,${y + 30}`,
    right: `35,${y} 35,${y + 30} 26,${y + 21} 26,${y + 9}`,
    center: `14,${y + 9} 26,${y + 9} 26,${y + 21} 14,${y + 21}`,
  };
  const where: Record<Surface, keyof typeof region> = {
    O: "center",
    B: upper ? "top" : "bottom",
    L: upper ? "bottom" : "top",
    M: mesialRight ? "right" : "left",
    D: mesialRight ? "left" : "right",
  };
  const surfaces: Surface[] = ["B", "L", "M", "D", "O"];
  const fillOf = (f: Surface) => {
    if (missing) return "none";
    for (const k of ["done", "progress", "earlier"] as const) if (covers(marks[k], f)) return MARK_FILL[k];
    return "var(--od-tooth-fill)";
  };
  const capState = marks.crown;
  const rc = marks.rootCanal;
  const bridgeColor = capState ? MARK_LINE[capState] : "var(--od-line-earlier)";
  const words = [
    marks.finding?.word,
    rc && `root canal ${rc === "progress" ? "in progress" : rc}`,
    capState && `crown ${capState === "progress" ? "in progress" : capState}`,
    marks.implant && `implant ${marks.implant === "progress" ? "in progress" : marks.implant}`,
    marks.bridge && "bridge",
    missing && "missing",
  ].filter(Boolean);
  const name = title ?? `Tooth ${numbering === "universal" ? universalOf(n) : n}${words.length ? `: ${words.join(", ")}` : ""}`;

  const svg = (
    <svg
      className={s.tooth}
      viewBox={`-4 -2 48 ${H + 4}`}
      style={{ width: px(size * 1.2), height: px(((H + 4) / 40) * size), margin: `0 ${px(-size * 0.1)}`, ...(onClick ? undefined : style) }}
      role={onClick ? undefined : "img"}
      aria-label={onClick ? undefined : name}
      aria-hidden={onClick ? true : undefined}
      id={onClick ? undefined : id}
    >
      <title>{name}</title>
      <defs>
        <pattern id={hatchId} patternUnits="userSpaceOnUse" width="3.2" height="3.2" patternTransform="rotate(45)">
          <rect width="1.15" height="3.2" style={{ fill: "var(--od-hatch)" }} />
        </pattern>
        <clipPath id={clipId}>
          <rect x="5" y={y} width="30" height="30" rx="6" />
        </clipPath>
      </defs>
      {selected && <rect x="-2" y="-1" width="44" height={H + 2} rx="8" style={{ fill: "none", stroke: "var(--od-ink)", strokeWidth: 1.6 }} />}
      {label && (
        <text
          x="20"
          y={upper ? 10 : H - 2}
          textAnchor="middle"
          style={{ fontSize: 10.5, fontWeight: selected ? 700 : 500, fill: selected ? "var(--od-ink)" : "var(--od-ink-3)" }}
        >
          {numbering === "universal" ? universalOf(n) : n}
        </text>
      )}
      <g transform={upper ? `translate(0 ${toothY + TH}) scale(1 -1)` : `translate(0 ${toothY})`} opacity={missing ? 0.5 : 1}>
        {/* bridge link at crown height, behind the tooth */}
        {marks.bridge && (
          <g style={{ fill: bridgeColor }}>
            {(marks.bridge === "left" || marks.bridge === "both") && <rect x="-4" y="7.5" width="24" height="5" rx="2.5" />}
            {(marks.bridge === "right" || marks.bridge === "both") && <rect x="20" y="7.5" width="24" height="5" rx="2.5" />}
          </g>
        )}
        {/* roots, or an implant screw */}
        {marks.implant ? (
          <g>
            <path
              d="M15,22.5H25L23,45.5H17Z"
              style={{
                fill: marks.implant === "planned" ? "none" : MARK_FILL[marks.implant],
                stroke: marks.implant === "planned" ? MARK_LINE.planned : line,
                strokeWidth: marks.implant === "planned" ? 1.8 : 1,
                strokeLinejoin: "round",
              }}
            />
            {[27, 31.5, 36, 40.5].map((yy) => (
              <line key={yy} x1={15.6 + (yy - 22.5) * 0.087} x2={24.4 - (yy - 22.5) * 0.087} y1={yy} y2={yy + 1.6} style={{ stroke: line, strokeWidth: 0.9 }} />
            ))}
          </g>
        ) : (
          g.roots.map((r, i) => (
            <g key={i}>
              <rect x={r.x} y="22" width={r.w} height={r.h} rx={r.w / 2} style={{ fill: missing ? "none" : "var(--od-tooth-root)", stroke: line, strokeWidth: 1, strokeDasharray: dash }} />
              {rc && !missing && (
                <line
                  x1={r.x + r.w / 2}
                  x2={r.x + r.w / 2}
                  y1="24.5"
                  y2={22 + r.h - 3.5}
                  style={{ stroke: MARK_LINE[rc], strokeWidth: 2.4, strokeLinecap: "round", strokeDasharray: rc === "planned" ? "2.5 2.5" : undefined }}
                />
              )}
            </g>
          ))
        )}
        {/* the crown */}
        <path d={g.crown} style={{ fill: crownFill, stroke: marks.planned === "whole" ? MARK_LINE.planned : line, strokeWidth: marks.planned === "whole" ? 1.8 : 1, strokeDasharray: dash }} />
        {/* a crown cap over it: filled when placed or in progress, an amber outline when planned */}
        {capState && !missing && (
          <path
            d={`M${g.x0 - 2},11V5A7,7 0 0 1 ${g.x0 + 5},-2H${g.x1 - 5}A7,7 0 0 1 ${g.x1 + 2},5V11`}
            style={{
              fill: capState === "planned" ? "none" : MARK_FILL[capState],
              fillOpacity: capState === "planned" ? undefined : 0.85,
              stroke: MARK_LINE[capState],
              strokeWidth: 1.8,
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }}
          />
        )}
      </g>
      {/* the five surfaces */}
      <g clipPath={`url(#${clipId})`} opacity={missing ? 0.5 : 1}>
        {surfaces.map((f) => (
          <polygon key={f} points={region[where[f]]} style={{ fill: fillOf(f), stroke: line, strokeWidth: 0.9, strokeDasharray: dash }} />
        ))}
        {marks.finding &&
          marks.finding.surfaces.map((f) => <polygon key={`h${f}`} points={region[where[f]]} style={{ fill: `url(#${hatchId})`, stroke: "none" }} />)}
        {marks.planned &&
          marks.planned !== "whole" &&
          marks.planned.map((f) => (
            <polygon key={`p${f}`} points={region[where[f]]} style={{ fill: "none", stroke: MARK_LINE.planned, strokeWidth: 1.8, strokeLinejoin: "round" }} />
          ))}
      </g>
      <rect x="5" y={y} width="30" height="30" rx="6" style={{ fill: "none", stroke: line, strokeWidth: 1, strokeDasharray: dash }} opacity={missing ? 0.5 : 1} />
    </svg>
  );
  return onClick ? (
    <button type="button" onClick={onClick} aria-label={name} aria-pressed={selected} id={id} style={{ display: "inline-block", lineHeight: 0, ...style }}>
      {svg}
    </button>
  ) : (
    svg
  );
}

/** The chart's legend in words, each with its mark (plan §2.7.3) */
export function ToothLegend({ uid = "legend", style }: { uid?: string; style?: CSSProperties }) {
  const sw = (fill: string, stroke = "var(--od-tooth-line)", dash?: string, width = 1) => (
    <svg viewBox="0 0 14 14" aria-hidden>
      <rect x="1.5" y="1.5" width="11" height="11" rx="3" style={{ fill, stroke, strokeWidth: width, strokeDasharray: dash }} />
    </svg>
  );
  const hatch = `${uid}-lh`;
  return (
    <div className={s.toothLegend} style={style}>
      <span>
        {sw("var(--od-mark-earlier)")}
        Earlier work
      </span>
      <span>
        {sw("none", "var(--od-line-planned)", undefined, 1.8)}
        Planned
      </span>
      <span>
        {sw("var(--od-mark-progress)")}
        In progress
      </span>
      <span>
        {sw("var(--od-mark-done)")}
        Done
      </span>
      <span>
        {sw("none", "var(--od-tooth-line)", "2.5 1.8")}
        Missing
      </span>
      <span>
        <svg viewBox="0 0 14 14" aria-hidden>
          <defs>
            <pattern id={hatch} patternUnits="userSpaceOnUse" width="3" height="3" patternTransform="rotate(45)">
              <rect width="1.1" height="3" style={{ fill: "var(--od-hatch)" }} />
            </pattern>
          </defs>
          <rect x="1.5" y="1.5" width="11" height="11" rx="3" style={{ fill: `url(#${hatch})`, stroke: "var(--od-tooth-line)", strokeWidth: 1 }} />
        </svg>
        Finding the dentist recorded
      </span>
    </div>
  );
}

/* ———————————————— Phone shell ———————————————— */

export type PhoneTab = { key: string; label: string; icon: LucideIcon };

/** The patient app's tabs */
export const PATIENT_TABS: readonly PhoneTab[] = [
  { key: "home", label: "Home", icon: House },
  { key: "visits", label: "Visits", icon: CalendarDays },
  { key: "bills", label: "Bills", icon: ReceiptIndianRupee },
  { key: "records", label: "Records", icon: FileText },
  { key: "profile", label: "Profile", icon: UserRound },
];

/** The clinic's own phone app tabs */
export const CLINIC_TABS: readonly PhoneTab[] = [
  { key: "today", label: "Today", icon: LayoutDashboard },
  { key: "calendar", label: "Calendar", icon: CalendarDays },
  { key: "patients", label: "Patients", icon: UsersRound },
  { key: "ask", label: "Ask", icon: MessagesSquare },
  { key: "more", label: "More", icon: Ellipsis },
];

function StatusBar({ clock }: { clock: string }) {
  return (
    <div className={s.statusBar} aria-hidden>
      <span className={s.statusTime}>{clock}</span>
      <span className={s.statusIcons}>
        <svg viewBox="0 0 18 12">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12">
          <path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0Z" />
          <path d="M3.4 6.8a6.5 6.5 0 0 1 9.2 0l-1.5 1.5a4.4 4.4 0 0 0-6.2 0Z" />
          <path d="M1.1 4.5a9.8 9.8 0 0 1 13.8 0l-1.5 1.5a7.7 7.7 0 0 0-10.8 0Z" />
        </svg>
        <svg viewBox="0 0 27 13">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="2.5" y="2.5" width="16" height="8" rx="2" />
          <rect x="24.8" y="4.3" width="1.8" height="4.4" rx="0.9" fillOpacity="0.45" />
        </svg>
      </span>
    </div>
  );
}

/**
 * The phone app (ref-2): the status bar and the header on a flat
 * periwinkle-50 band (no gradient), a round back button and a centred title,
 * the body, the bottom tabs and the home bar. Render it inside
 * OdantaRoot canvas="phone" (390 design pixels wide).
 */
export function PhoneShell({
  children,
  title,
  back,
  right,
  header,
  band = true,
  tabs = PATIENT_TABS,
  tab,
  onTab,
  onBack,
  overlay,
  clock = TODAY.clock,
  cue,
}: {
  children: ReactNode;
  title?: ReactNode;
  back?: boolean;
  right?: ReactNode;
  /** Content under the title, still on the band (the clinic's name, a greeting) */
  header?: ReactNode;
  band?: boolean;
  tabs?: readonly PhoneTab[] | null;
  tab?: string;
  onTab?: (key: string) => void;
  onBack?: () => void;
  overlay?: ReactNode;
  clock?: string;
  cue?: TourCue;
}) {
  return (
    <div className={s.phoneApp}>
      <div className={band ? s.band : undefined}>
        <StatusBar clock={clock} />
        {(title || back || right) && (
          <div className={s.phoneHead}>
            {back ? <IconBtn icon={ArrowLeft} label="Back" size={40} onClick={onBack} /> : <span />}
            <p className={s.phoneTitle}>{title}</p>
            {right ?? <span />}
          </div>
        )}
        {header && <div className={s.phoneHeadExtra}>{header}</div>}
      </div>
      <div className={s.phoneBody}>{children}</div>
      {tabs && (
        <nav className={s.phoneTabs} aria-label="App menu (sample)">
          {tabs.map(({ key, label, icon: I }) => {
            const on = key === tab;
            const inner = (
              <>
                <span className={s.phoneTabIcon}>
                  <I aria-hidden strokeWidth={1.75} />
                </span>
                {label}
              </>
            );
            return onTab ? (
              <button key={key} type="button" className={cx(s.phoneTab, on && s.phoneTabOn)} aria-current={on ? "page" : undefined} onClick={() => onTab(key)} style={ringFor(cue, `ptab-${key}`)}>
                {inner}
              </button>
            ) : (
              <span key={key} className={cx(s.phoneTab, on && s.phoneTabOn)} aria-current={on ? "page" : undefined} style={ringFor(cue, `ptab-${key}`)}>
                {inner}
              </span>
            );
          })}
        </nav>
      )}
      <span className={s.homeBar} aria-hidden />
      {overlay}
    </div>
  );
}
