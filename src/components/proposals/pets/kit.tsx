/**
 * Tailora's product kit (docs/research/pets-2026-10-11/brand.md): the root, the app shell (the dark plum rail, the
 * top bar), the atoms every screen uses, the phone shell and the shared screen types. Server-safe (no hooks), so
 * the same pieces render in the interactive viewer, the print sheets, the hero and the tour. Styles:
 * kit.module.css, every length in design pixels (var(--tlu)).
 *
 * The desktop canvas is 1280 x 760 design pixels (the tablet uses the same canvas under its status bar): the rail
 * at x 12 to 96, the main column at x 112 to 1264; the top bar takes 92 from y 16, so a page body is about
 * { x: 112, y: 116, w: 1152, h: 632 }. The phone canvas is 390 x 844.
 *
 * Controls: a Btn, IconBtn, PillTabs or Switch renders a real <button> when it gets a handler (the viewer), and an
 * inert <span> without one (print, the tour), so no screen needs two versions. No tel:, mailto: or WhatsApp links.
 *
 * No headings: a screen's title and a card's title are plain <p>s (as in Odanta's and SafarDesk's kits), so a sample
 * screen adds nothing to the page's heading outline or to the PDF's bookmarks.
 */
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import {
  BadgeIndianRupee,
  Bell,
  Bot,
  CalendarDays,
  ChartColumn,
  Headset,
  House,
  LayoutDashboard,
  Mail,
  MessageCircle,
  MessagesSquare,
  PawPrint,
  Phone,
  Scissors,
  Search,
  Settings,
  ShoppingBag,
  Smartphone,
  Stethoscope,
  Warehouse,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { BUSINESS, TODAY, type Channel, type ServiceKey, type Tone } from "./data";
import { clamp01, easeOutCubic, span } from "./format";
import { TailoraMark } from "./logo";
import k from "./kit.module.css";

/* ———————————————— types ———————————————— */

/** A box on a screen's design canvas, in design pixels */
export type Box = { x: number; y: number; w: number; h: number };

/** What the tour tells a screen at one instant (absent in the viewer and in print) */
export type TourCue = {
  /** 0 to 1 progress of a screen's named moves, e.g. { drag: 0.7 } */
  k?: Readonly<Record<string, number>>;
  /** ids of the elements to ring */
  ring?: readonly string[];
  /** the cursor in design pixels */
  cursor?: { x: number; y: number; down?: boolean };
};

/** Every screen's props: pure and server-safe, so the viewer, print, the hero and the tour share them */
export type ScreenProps<S = undefined, A = never> = {
  uid: string;
  /** intro progress 0 to 1 (1 = settled: print, the hero, reduced motion) */
  p?: number;
  s?: S;
  on?: (a: A) => void;
  cue?: TourCue;
};

/* ———————————————— helpers ———————————————— */

export const cx = (...xs: (string | false | null | undefined)[]) => xs.filter(Boolean).join(" ");

/** A length in the screen's design pixels */
export const u = (n: number) => `calc(var(--tlu) * ${n})`;

/** The tour's highlight: an ink outline with an offset (never a glow); a cream one on the dark rail */
export function ringStyle(o?: number, onDark?: boolean): CSSProperties | undefined {
  if (!o) return undefined;
  const a = Math.round(clamp01(o) * 100) / 100;
  return { outline: `${u(3)} solid ${onDark ? `rgb(255 249 242 / ${a})` : `rgb(36 28 51 / ${a})`}`, outlineOffset: u(3) };
}
export const ringOf = (cue: TourCue | undefined, id: string) => (cue?.ring?.includes(id) ? 1 : 0);
export const ringFor = (cue: TourCue | undefined, id: string) => ringStyle(ringOf(cue, id));
export const cueK = (cue: TourCue | undefined, key: string, fallback = 1) => cue?.k?.[key] ?? fallback;

/** A card's first-view rise (up 6, in over about 220 ms): a pure function of the intro progress */
export function rise(p: number | undefined, at = 0, len = 0.2): CSSProperties | undefined {
  if (p === undefined || p >= 1) return undefined;
  const e = easeOutCubic(span(p, at, at + len));
  if (e >= 1) return undefined;
  return { opacity: Math.round(e * 1000) / 1000, transform: `translateY(${u(Number((6 * (1 - e)).toFixed(2)))})` };
}

const TONE: Record<Tone, string> = { due: k.tDue, overdue: k.tOverdue, done: k.tDone, boarding: k.tBoarding, neutral: k.tNeutral, brand: k.tBrand };
export const toneClass = (t: Tone) => TONE[t];

/** A service's colour class (sets --svc, --svc-bg, --svc-ink) */
const SVC: Record<ServiceKey, string> = { vet: k.svcVet, groom: k.svcGroom, board: k.svcBoard, daycare: k.svcDaycare, shop: k.svcShop };
export const svcClass = (s: ServiceKey) => SVC[s];

/** The kit's stylesheet, for screens that reuse a base class */
export const kitStyles = k;

/* ———————————————— root ———————————————— */

/**
 * The .tl wrapper every screen renders inside: the tokens, Poppins (the site's own) and the design-pixel unit. Put
 * it inside a size container (the frames' screens are one): "desk" maps 1280 design pixels to its width, "phone" 390.
 */
export function TailoraRoot({
  children,
  canvas = "desk",
  still,
  board,
  ownBadge = true,
  label,
  className,
  style,
}: {
  children: ReactNode;
  canvas?: "desk" | "phone";
  still?: boolean;
  board?: boolean;
  /** false in the tour: its stage carries "Sample data" on every frame, so the screen's own pill steps aside (two pills stacked read as a broken chip) */
  ownBadge?: boolean;
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={cx(k.tl, canvas === "phone" && k.phone, board && k.board, className)}
      data-still={still ? "" : undefined}
      data-own-badge={ownBadge ? undefined : "off"}
      role={label ? "region" : undefined}
      aria-label={label}
      style={style}
    >
      {children}
    </div>
  );
}

/** "Sample data": ink on the light app; cream on the tour's ink stage */
export function SampleBadge({ tone = "ink", style }: { tone?: "ink" | "cream"; style?: CSSProperties }) {
  return (
    <span className={cx(k.sample, tone === "cream" && k.sampleCream)} style={style}>
      <i className={k.sampleDot} aria-hidden />
      Sample data
    </span>
  );
}

/* ———————————————— the desktop shell ———————————————— */

export type NavKey = "today" | "calendar" | "pets" | "clinic" | "grooming" | "boarding" | "money" | "shop" | "automations" | "voice" | "ask" | "reports" | "settings";

export const NAV: readonly { key: NavKey; label: string; icon: LucideIcon; route: string }[] = [
  { key: "today", label: "Today", icon: LayoutDashboard, route: "/today" },
  { key: "calendar", label: "Calendar", icon: CalendarDays, route: "/calendar" },
  { key: "pets", label: "Pets", icon: PawPrint, route: "/pets" },
  { key: "clinic", label: "Clinic", icon: Stethoscope, route: "/clinic" },
  { key: "grooming", label: "Grooming", icon: Scissors, route: "/grooming" },
  { key: "boarding", label: "Boarding", icon: Warehouse, route: "/boarding" },
  { key: "money", label: "Money", icon: BadgeIndianRupee, route: "/money" },
  { key: "shop", label: "Shop", icon: ShoppingBag, route: "/shop" },
  { key: "automations", label: "Rules", icon: Workflow, route: "/automations" },
  { key: "voice", label: "Calls", icon: Headset, route: "/calls" },
  { key: "ask", label: "Ask", icon: MessagesSquare, route: "/ask" },
  { key: "reports", label: "Reports", icon: ChartColumn, route: "/reports" },
  { key: "settings", label: "Settings", icon: Settings, route: "/settings" },
];

export function Rail({ active, cue }: { active: NavKey; cue?: TourCue }) {
  return (
    <nav className={k.rail} aria-label="Tailora menu (sample)">
      <span className={k.railMark}>
        <TailoraMark decorative tone="dark" style={{ width: "100%", height: "100%" }} />
      </span>
      <ul className={k.railList}>
        {NAV.map(({ key, label, icon: I }) => (
          <li key={key}>
            <span className={cx(k.railItem, key === active && k.railOn)} aria-current={key === active ? "page" : undefined} style={ringStyle(ringOf(cue, `nav-${key}`), true)}>
              <I aria-hidden strokeWidth={1.75} />
              {label}
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function AppShell({ active, children, overlay, cue }: { active: NavKey; children: ReactNode; overlay?: ReactNode; cue?: TourCue }) {
  return (
    <div className={k.shell}>
      <Rail active={active} cue={cue} />
      <div className={k.main}>{children}</div>
      {overlay}
    </div>
  );
}

/** The top bar: a small greeting over the page title; search, the bell, the user and "Sample data" on the right */
export function TopBar({ kicker, title, actions, user = "AN" }: { kicker?: ReactNode; title: ReactNode; actions?: ReactNode; user?: string }) {
  return (
    <header className={k.top}>
      <div className={k.topText}>
        {kicker && <p className={k.kicker}>{kicker}</p>}
        {/* a plain element, never a heading: a sample screen's title is not a section of the page it sits on (nor a
            bookmark in its PDF); the screen's region carries its name */}
        <p className={k.title}>{title}</p>
      </div>
      <div className={k.topRight}>
        {actions}
        <span className={k.search} aria-hidden>
          <Search strokeWidth={1.9} />
          Search pets, parents, bills
        </span>
        <span className={k.roundBtn} aria-hidden>
          <Bell strokeWidth={1.9} />
          <i className={k.bellDot} />
        </span>
        <span className={k.me} aria-hidden>
          {user}
        </span>
        <SampleBadge />
      </div>
    </header>
  );
}

/** The page body under the top bar */
export function Page({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={cx(k.page, className)} style={style}>
      {children}
    </div>
  );
}

/* ———————————————— atoms ———————————————— */

export type CardTone = "white" | "tangerine" | "sky" | "lemon" | "blush" | "sage" | "ink" | "peach" | "skyTint" | "lemonTint" | "blushTint" | "sageTint";
const CARD: Record<CardTone, string> = {
  white: "",
  tangerine: k.cTangerine,
  sky: k.cSky,
  lemon: k.cLemon,
  blush: k.cBlush,
  sage: k.cSage,
  ink: k.cInk,
  peach: k.cPeach,
  skyTint: k.cSkyTint,
  lemonTint: k.cLemonTint,
  blushTint: k.cBlushTint,
  sageTint: k.cSageTint,
};

/** A bento card: an optional head (title, a line under it, an action), then the body */
export function Card({
  title,
  sub,
  action,
  tone = "white",
  children,
  className,
  style,
  id,
  pad = true,
}: {
  title?: ReactNode;
  sub?: ReactNode;
  action?: ReactNode;
  tone?: CardTone;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
  pad?: boolean;
}) {
  return (
    <section className={cx(k.card, CARD[tone], !pad && k.cardFlush, className)} style={style} data-box={id}>
      {(title || action) && (
        <div className={k.cardHead}>
          <div className={k.cardHeadText}>
            {title && <p className={k.cardTitle}>{title}</p>}
            {sub && <p className={k.cardSub}>{sub}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

/** A status chip: a dot and a word on a tint */
export function Chip({ tone = "neutral", children, style, solid }: { tone?: Tone; children: ReactNode; style?: CSSProperties; solid?: boolean }) {
  return (
    <span className={cx(k.chip, toneClass(tone), solid && k.chipSolid)} style={style}>
      <i className={k.chipDot} aria-hidden />
      {children}
    </span>
  );
}

/** A service's tag: its colour dot and its name in words */
export function ServiceTag({ service, children, style }: { service: ServiceKey; children?: ReactNode; style?: CSSProperties }) {
  const label = { vet: "Vet", groom: "Grooming", board: "Boarding", daycare: "Daycare", shop: "Shop" }[service];
  return (
    <span className={cx(k.svcTag, svcClass(service))} style={style}>
      <i aria-hidden />
      {children ?? label}
    </span>
  );
}

/** "AI": the receptionist's or the assistant's work */
export function AiTag({ children = "AI", style }: { children?: ReactNode; style?: CSSProperties }) {
  return (
    <span className={k.aiTag} style={style}>
      <Bot aria-hidden strokeWidth={2} />
      {children}
    </span>
  );
}

export function AddOnChip() {
  return <span className={k.addOn}>Add-on</span>;
}

export type BtnKind = "primary" | "dark" | "ghost" | "soft";
const BTN: Record<BtnKind, string> = { primary: k.bPrimary, dark: k.bDark, ghost: k.bGhost, soft: k.bSoft };

/** A pill button: a <button> with a handler, an inert <span> without one */
export function Btn({
  kind = "ghost",
  icon: I,
  children,
  onClick,
  small,
  label,
  style,
  id,
}: {
  kind?: BtnKind;
  icon?: LucideIcon;
  children?: ReactNode;
  onClick?: () => void;
  small?: boolean;
  label?: string;
  style?: CSSProperties;
  id?: string;
}) {
  const cls = cx(k.btn, BTN[kind], small && k.btnSmall);
  const inner = (
    <>
      {I && <I aria-hidden strokeWidth={2} />}
      {children}
    </>
  );
  if (onClick)
    return (
      <button type="button" className={cls} onClick={onClick} aria-label={label} style={style} data-box={id}>
        {inner}
      </button>
    );
  return (
    <span className={cls} style={style} data-box={id}>
      {inner}
    </span>
  );
}

export function IconBtn({ icon: I, label, onClick, style }: { icon: LucideIcon; label: string; onClick?: () => void; style?: CSSProperties }) {
  if (onClick)
    return (
      <button type="button" className={k.iconBtn} onClick={onClick} aria-label={label} title={label} style={style}>
        <I aria-hidden strokeWidth={1.9} />
      </button>
    );
  return (
    <span className={k.iconBtn} style={style} aria-hidden>
      <I strokeWidth={1.9} />
    </span>
  );
}

/** Pill tabs: a radio group of buttons with handlers (arrow keys move between them), inert spans without */
export function PillTabs<T extends string>({
  items,
  value,
  onChange,
  label,
  small,
  style,
}: {
  items: readonly { id: T; label: ReactNode; count?: number }[];
  value: T;
  onChange?: (id: T) => void;
  label: string;
  small?: boolean;
  style?: CSSProperties;
}) {
  const live = !!onChange;
  const key = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (!onChange) return;
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + items.length) % items.length;
    onChange(items[n].id);
    const btns = (e.currentTarget.parentElement?.querySelectorAll("button") ?? []) as NodeListOf<HTMLButtonElement>;
    btns[n]?.focus();
  };
  return (
    <div className={cx(k.pills, small && k.pillsSmall)} role={live ? "radiogroup" : undefined} aria-label={live ? label : undefined} style={style}>
      {items.map((it, i) => {
        const on = it.id === value;
        const body = (
          <>
            {it.label}
            {it.count !== undefined && <b className={k.pillCount}>{it.count}</b>}
          </>
        );
        return live ? (
          <button
            key={it.id}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            className={cx(k.pill, on && k.pillOn)}
            onClick={() => onChange?.(it.id)}
            onKeyDown={(e) => key(e, i)}
          >
            {body}
          </button>
        ) : (
          <span key={it.id} className={cx(k.pill, on && k.pillOn)}>
            {body}
          </span>
        );
      })}
    </div>
  );
}

export function Switch({ on, label, onToggle, style }: { on: boolean; label: string; onToggle?: () => void; style?: CSSProperties }) {
  if (onToggle)
    return (
      <button type="button" role="switch" aria-checked={on} aria-label={label} className={cx(k.switch, on && k.switchOn)} onClick={onToggle} style={style}>
        <i aria-hidden />
      </button>
    );
  return (
    <span className={cx(k.switch, on && k.switchOn)} style={style} aria-hidden>
      <i />
    </span>
  );
}

/** A parent's or staff member's initials, never a face */
export function Initials({ text, tint = "peach", size = 32, style }: { text: string; tint?: "peach" | "sky" | "lemon" | "blush" | "sage" | "plum"; size?: number; style?: CSSProperties }) {
  const cls = { peach: k.iPeach, sky: k.iSky, lemon: k.iLemon, blush: k.iBlush, sage: k.iSage, plum: k.iPlum }[tint];
  return (
    <span className={cx(k.initials, cls)} style={{ width: u(size), height: u(size), fontSize: u(size * 0.36), ...style }} aria-hidden>
      {text}
    </span>
  );
}

/** A big figure with its label and an optional line under it */
export function Stat({ label, value, sub, style, id }: { label: ReactNode; value: ReactNode; sub?: ReactNode; style?: CSSProperties; id?: string }) {
  return (
    <div className={k.stat} style={style} data-box={id}>
      <span className={k.statLabel}>{label}</span>
      <span className={k.statValue}>{value}</span>
      {sub && <span className={k.statSub}>{sub}</span>}
    </div>
  );
}

const CHANNEL: Record<Channel, LucideIcon> = { WhatsApp: MessageCircle, SMS: MessagesSquare, Email: Mail, "AI call": Phone, App: Smartphone, Staff: House };

/** A channel as an icon and its word (no WhatsApp logo) */
export function ChannelChip({ channel, style }: { channel: Channel; style?: CSSProperties }) {
  const I = CHANNEL[channel];
  return (
    <span className={cx(k.channel, channel === "AI call" && k.channelAi)} style={style}>
      <I aria-hidden strokeWidth={2} />
      {channel}
    </span>
  );
}

/** A small message that slides in (the viewer's confirmations, the tour's beats) */
export function Toast({ children, show = true, style }: { children: ReactNode; show?: boolean; style?: CSSProperties }) {
  return (
    <div className={cx(k.toast, show && k.toastOn)} role={show ? "status" : undefined} style={style}>
      {children}
    </div>
  );
}

/** The tour's cursor: a plain ink arrow (pressed: a little smaller) */
export function TourCursor({ x, y, down }: { x: number; y: number; down?: boolean }) {
  return (
    <svg className={k.cursor} viewBox="0 0 24 24" style={{ left: u(x), top: u(y), transform: down ? "scale(0.88)" : undefined }} aria-hidden>
      <path d="M4 2.5 19.5 13l-6.6 1.3 3.9 6.7-2.8 1.6-3.9-6.8L4.8 20Z" fill="#241C33" stroke="#FFF9F2" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

/* ———————————————— the phone shell ———————————————— */

/** The sample moment as a device's status bar shows it: "11:40" (data.ts TODAY.time without its am or pm) */
export const STATUS_TIME = TODAY.time.replace(/ ?[ap]m$/i, "");

/** The phone app's frame inside the canvas: the status bar (with room for the notch), the business's header, the content, the tab bar */
export function PhoneShell({ children, tabs, header }: { children: ReactNode; tabs?: ReactNode; header?: ReactNode }) {
  return (
    <div className={k.phoneShell}>
      <div className={k.status} aria-hidden>
        <span>{STATUS_TIME}</span>
        <span className={k.statusIcons}>
          <i />
          <i />
          <i />
        </span>
      </div>
      {header ?? (
        <div className={k.phoneHead}>
          <span className={k.phoneBiz}>{BUSINESS.label}</span>
          <SampleBadge />
        </div>
      )}
      <div className={k.phoneBody}>{children}</div>
      {tabs}
    </div>
  );
}
