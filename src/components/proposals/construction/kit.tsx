/**
 * The construction ERP's product kit: the root, the app shell (the night rail, the top bar), the atoms every screen
 * uses, the phone shell and the shared screen types. Server-safe (no hooks), so the same pieces render in the
 * interactive viewer, the print sheets, the hero and the tour. Styles: kit.module.css, every length in design
 * pixels (var(--cku)). README-kit.md lists every primitive's props and the screen contract.
 *
 * The desk canvas is 1280 x 760 design pixels (the tablet uses the same canvas under its status bar): the rail at
 * x 12 to 208, the main column at x 224 to 1264; the top bar takes 64 from y 12, so a page body is BODY
 * { x: 224, y: 84, w: 1040, h: 664 } (with the compact rail, BODY_COMPACT from x 92, 1172 wide). The phone canvas
 * is 390 x 844.
 *
 * Controls: a Btn, IconBtn, Tabs, Segmented, Switch or Check renders a real <button> when it gets a handler (the
 * viewer), and an inert <span> without one (print, the hero, the tour), so no screen needs two versions. No tel:,
 * mailto: or WhatsApp links anywhere.
 */
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Building2,
  Calculator,
  Cctv,
  ChartColumn,
  Check as CheckIcon,
  CheckCheck,
  ClipboardList,
  Forklift,
  Handshake,
  HardHat,
  LayoutDashboard,
  MessageCircle,
  PackageSearch,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  SquareKanban,
  UserPlus,
  Wallet,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Avatar } from "./art";
import { MARK, PRODUCT } from "./brand";
import { clamp01, easeOutCubic, span } from "./format";
import k from "./kit.module.css";

/* ———————————————— types and canvas ———————————————— */

/** A box on a screen's design canvas, in design pixels */
export type Box = { x: number; y: number; w: number; h: number };

/** The canvases and the page body under the shell's top bar (design pixels) */
export const DESK = { w: 1280, h: 760 } as const;
export const PHONE = { w: 390, h: 844 } as const;
export const BODY: Box = { x: 224, y: 84, w: 1040, h: 664 };
export const BODY_COMPACT: Box = { x: 92, y: 84, w: 1172, h: 664 };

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

/** The six status tones (chips, deltas, timeline dots, kanban flags) */
export type Tone = "amber" | "blue" | "green" | "red" | "slate" | "orange";

/* ———————————————— helpers ———————————————— */

export const cx = (...xs: (string | false | null | undefined)[]) => xs.filter(Boolean).join(" ");

/** A length in the screen's design pixels */
export const u = (n: number) => `calc(var(--cku) * ${n})`;

/** The tour's highlight: a blueprint outline with an offset (never a glow); a white one on the night rail */
export function ringStyle(o?: number, onDark?: boolean): CSSProperties | undefined {
  if (!o) return undefined;
  const a = Math.round(clamp01(o) * 100) / 100;
  return { outline: `${u(3)} solid ${onDark ? `rgb(255 255 255 / ${a})` : `rgb(36 87 214 / ${a})`}`, outlineOffset: u(3) };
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

const TONE: Record<Tone, string> = { amber: k.tAmber, blue: k.tBlue, green: k.tGreen, red: k.tRed, slate: k.tSlate, orange: k.tOrange };
/** A tone's class: sets --tone-bg, --tone-ink, --tone-dot and --tone-solid for anything inside */
export const toneClass = (t: Tone) => TONE[t];

/** The tones' raw colours, for SVG and inline styles */
export const TONES: Record<Tone, { bg: string; ink: string; dot: string; solid: string }> = {
  amber: { bg: "#FFF3D6", ink: "#7A4B00", dot: "#C98A00", solid: "#FFB81C" },
  blue: { bg: "#E6EEFC", ink: "#1B4FB8", dot: "#2457D6", solid: "#2457D6" },
  green: { bg: "#E3F4EA", ink: "#17683B", dot: "#1A7A43", solid: "#1A7A43" },
  red: { bg: "#FDE8E6", ink: "#A32A20", dot: "#C9372C", solid: "#C9372C" },
  slate: { bg: "#EEF0F3", ink: "#4B5260", dot: "#8D99AE", solid: "#5B6270" },
  orange: { bg: "#FFEADB", ink: "#9A4A00", dot: "#E07A1F", solid: "#C25E0C" },
};

/** The six chart colours, in order (each 4.5 or more on white and on paper) */
export const CHART = ["#2457D6", "#8C6200", "#1A7A43", "#C9372C", "#6B4FBB", "#0E7C86"] as const;

/** The kit's stylesheet, for screens that reuse a base class */
export const kitStyles = k;

/* ———————————————— root, brand, sample ———————————————— */

/**
 * The .ck wrapper every screen renders inside: the tokens, Poppins (the site's own) and the design-pixel unit. Put
 * it inside a size container (the frames' screens are one): "desk" maps 1280 design pixels to its width, "phone"
 * 390. `board`: height follows the content (galleries, print boards). `still`: no transitions.
 */
export function ScreenRoot({
  children,
  canvas = "desk",
  still,
  board,
  label,
  className,
  style,
}: {
  children: ReactNode;
  canvas?: "desk" | "phone";
  still?: boolean;
  board?: boolean;
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={cx(k.ck, canvas === "phone" && k.phone, board && k.board, className)}
      data-still={still ? "" : undefined}
      role={label ? "region" : undefined}
      aria-label={label}
      style={style}
    >
      {children}
    </div>
  );
}

/** The product's placeholder mark (brand.ts), a tile at a design size */
export function ProductMark({ size = 30, style }: { size?: number; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 32 32" style={{ width: u(size), height: u(size), display: "block", flex: "none", ...style }} aria-hidden focusable={false}>
      <rect width="32" height="32" rx={MARK.radius} fill={MARK.tile} />
      {MARK.shapes.map((s) => (
        <path key={s.d} d={s.d} fill={s.fill} />
      ))}
    </svg>
  );
}

/** The mark and the name; tone "dark" for night grounds (white name), "light" for paper (ink name) */
export function ProductLockup({ size = 28, tone = "light", style }: { size?: number; tone?: "light" | "dark"; style?: CSSProperties }) {
  return (
    <span className={k.lockup} style={{ fontSize: u(size * 0.56), color: tone === "dark" ? "#FFFFFF" : "var(--ink)", ...style }}>
      <ProductMark size={size} />
      {PRODUCT}
    </span>
  );
}

/** "Sample data": ink on the light app; `light` for a dark ground */
export function SampleBadge({ light, style }: { light?: boolean; style?: CSSProperties }) {
  return (
    <span className={cx(k.sample, light && k.sampleLight)} style={style}>
      <i className={k.sampleDot} aria-hidden />
      Sample data
    </span>
  );
}

/* ———————————————— the desk shell ———————————————— */

export type NavKey =
  | "today"
  | "leads"
  | "estimates"
  | "projects"
  | "boards"
  | "siteReports"
  | "cameras"
  | "procurement"
  | "subcontractors"
  | "equipment"
  | "workforce"
  | "accounts"
  | "automations"
  | "quality"
  | "ask"
  | "reports"
  | "settings";

export type NavItem = { key: NavKey; label: string; icon: LucideIcon; route: string; group?: string };

/** The modules, in the rail's order; `group` starts a labelled section */
export const NAV: readonly NavItem[] = [
  { key: "today", label: "Today", icon: LayoutDashboard, route: "/today" },
  { key: "leads", label: "Leads", icon: UserPlus, route: "/leads", group: "Sales" },
  { key: "estimates", label: "Estimates", icon: Calculator, route: "/estimates" },
  { key: "projects", label: "Projects", icon: Building2, route: "/projects", group: "Delivery" },
  { key: "boards", label: "Boards", icon: SquareKanban, route: "/boards" },
  { key: "siteReports", label: "Site reports", icon: ClipboardList, route: "/site-reports" },
  { key: "cameras", label: "Cameras", icon: Cctv, route: "/cameras" },
  { key: "procurement", label: "Procurement", icon: PackageSearch, route: "/procurement", group: "Supply" },
  { key: "subcontractors", label: "Subcontractors", icon: Handshake, route: "/subcontractors" },
  { key: "equipment", label: "Equipment", icon: Forklift, route: "/equipment" },
  { key: "workforce", label: "Workforce", icon: HardHat, route: "/workforce" },
  { key: "accounts", label: "Accounts", icon: Wallet, route: "/accounts", group: "Finance" },
  { key: "automations", label: "Automations", icon: Workflow, route: "/automations", group: "Control" },
  { key: "quality", label: "Quality", icon: ShieldCheck, route: "/quality" },
  { key: "ask", label: "Ask", icon: Sparkles, route: "/ask" },
  { key: "reports", label: "Reports", icon: ChartColumn, route: "/reports" },
  { key: "settings", label: "Settings", icon: Settings, route: "/settings" },
];

export const navOf = (key: NavKey) => NAV.find((n) => n.key === key) ?? NAV[0];

/**
 * The night rail: the mark and the product's name, the modules in labelled groups, Settings at the foot. The lit
 * item is amber with ink text. `compact`: icons only (64 wide). `badges`: a count by a module (e.g. { leads: 4 }).
 */
export function Rail({ active, cue, compact, badges }: { active: NavKey; cue?: TourCue; compact?: boolean; badges?: Partial<Record<NavKey, ReactNode>> }) {
  const item = ({ key, label, icon: I }: NavItem) => (
    <span className={cx(k.railItem, key === active && k.railOn)} aria-current={key === active ? "page" : undefined} title={compact ? label : undefined} style={ringStyle(ringOf(cue, `nav-${key}`), true)}>
      <I aria-hidden strokeWidth={1.8} />
      {compact ? <span className={k.srOnly}>{label}</span> : label}
      {!compact && badges?.[key] !== undefined && <b className={k.railBadge}>{badges[key]}</b>}
    </span>
  );
  const main = NAV.filter((n) => n.key !== "settings");
  return (
    <nav className={cx(k.rail, compact && k.railCompact)} aria-label={`${PRODUCT} menu (sample)`}>
      <span className={k.railBrand}>
        <ProductMark size={30} />
        {!compact && PRODUCT}
      </span>
      <ul className={k.railList}>
        {main.map((n) => (
          <li key={n.key}>
            {n.group && (compact ? <i className={k.railSep} aria-hidden /> : <p className={k.railGroup}>{n.group}</p>)}
            {item(n)}
          </li>
        ))}
      </ul>
      <div className={k.railFoot}>{item(navOf("settings"))}</div>
    </nav>
  );
}

/** The desk app: the rail on the left, the main column (TopBar, then Page) on the right, an optional overlay */
export function AppShell({
  active,
  children,
  overlay,
  cue,
  compact,
  badges,
}: {
  active: NavKey;
  children: ReactNode;
  overlay?: ReactNode;
  cue?: TourCue;
  compact?: boolean;
  badges?: Partial<Record<NavKey, ReactNode>>;
}) {
  return (
    <div className={cx(k.shell, compact && k.shellCompact)}>
      <Rail active={active} cue={cue} compact={compact} badges={badges} />
      <div className={k.main}>{children}</div>
      {overlay}
    </div>
  );
}

/**
 * The top bar: a small line (the greeting, the date) over the page title; on the right the page's own actions,
 * search, a "New" button, the bell, the user and "Sample data". `newLabel` null hides the New button.
 */
export function TopBar({
  kicker,
  title,
  actions,
  user = "Arjun Menon",
  search = "Search projects, bills, people",
  newLabel = "New",
  onNew,
  id,
}: {
  kicker?: ReactNode;
  title: ReactNode;
  actions?: ReactNode;
  user?: string;
  search?: string | null;
  newLabel?: string | null;
  onNew?: () => void;
  id?: string;
}) {
  return (
    <header className={k.top} data-box={id}>
      <div className={k.topText}>
        {kicker && <p className={k.kicker}>{kicker}</p>}
        {/* not a heading tag: a sample screen is a picture inside the page, and its title as an <h2> became the page's
            first H2 ("Good morning, Anil", before "At a glance") and its card titles H3s (review, PAGE-3 and W10).
            The screen is a labelled region already (the registry's aria-label) */}
        <p className={k.title}>{title}</p>
      </div>
      <div className={k.topRight}>
        {actions}
        {search && (
          <span className={k.search} aria-hidden>
            <Search strokeWidth={1.9} />
            {search}
            <kbd className={k.kbd}>/</kbd>
          </span>
        )}
        {newLabel && (
          <Btn kind="primary" icon={Plus} onClick={onNew}>
            {newLabel}
          </Btn>
        )}
        <span className={k.roundBtn} aria-hidden>
          <Bell strokeWidth={1.9} />
          <i className={k.bellDot} />
        </span>
        <Avatar name={user} size={36} />
        <SampleBadge />
      </div>
    </header>
  );
}

/** The page body under the top bar (BODY on the canvas) */
export function Page({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={cx(k.page, className)} style={style}>
      {children}
    </div>
  );
}

/* ———————————————— cards and figures ———————————————— */

export type CardTone = "white" | "paper" | "night" | "blue" | "amber" | "amberTint" | "blueTint" | "greenTint" | "redTint" | "slateTint" | "orangeTint";
const CARD: Record<CardTone, string> = {
  white: "",
  paper: k.cPaper,
  night: k.cNight,
  blue: k.cBlue,
  amber: k.cAmber,
  amberTint: k.cAmberT,
  blueTint: k.cBlueT,
  greenTint: k.cGreenT,
  redTint: k.cRedT,
  slateTint: k.cSlateT,
  orangeTint: k.cOrangeT,
};

/** A bento card: an optional head (title, a line under it, an action on the right), then the body. `grid`: the faint blueprint grid behind */
export function Card({
  title,
  sub,
  action,
  tone = "white",
  grid,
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
  grid?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
  pad?: boolean;
}) {
  return (
    <section className={cx(k.card, CARD[tone], grid && k.grid, !pad && k.cardFlush, className)} style={style} data-box={id}>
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

/** A big figure with its label and an optional line under it (bare, for inside a card) */
export function Stat({ label, value, unit, sub, style, id }: { label: ReactNode; value: ReactNode; unit?: ReactNode; sub?: ReactNode; style?: CSSProperties; id?: string }) {
  return (
    <div className={k.stat} style={style} data-box={id}>
      <span className={k.statLabel}>{label}</span>
      <span className={k.statValue}>
        {value}
        {unit && <span className={k.statUnit}>{unit}</span>}
      </span>
      {sub && <span className={k.statSub}>{sub}</span>}
    </div>
  );
}

/** A change against a baseline: green when it is good news, red when not (`good` defaults to "up is good") */
export function Delta({ value, dir, good, style }: { value: ReactNode; dir: "up" | "down"; good?: boolean; style?: CSSProperties }) {
  const ok = good ?? dir === "up";
  const I = dir === "up" ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={cx(k.delta, toneClass(ok ? "green" : "red"))} style={style}>
      <I aria-hidden strokeWidth={2.2} />
      {value}
    </span>
  );
}

/** A stat tile: a card with the label and an icon, the figure (and its unit), then a delta, a line or a sparkline */
export function StatTile({
  label,
  value,
  unit,
  sub,
  delta,
  icon: I,
  tone = "white",
  spark,
  className,
  style,
  id,
}: {
  label: ReactNode;
  value: ReactNode;
  unit?: ReactNode;
  sub?: ReactNode;
  delta?: { value: ReactNode; dir: "up" | "down"; good?: boolean };
  icon?: LucideIcon;
  tone?: CardTone;
  spark?: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
}) {
  return (
    <section className={cx(k.card, k.tile, CARD[tone], className)} style={style} data-box={id}>
      <div className={k.tileTop}>
        <span className={k.statLabel}>{label}</span>
        {I && (
          <span className={k.tileIcon}>
            <I aria-hidden strokeWidth={1.9} />
          </span>
        )}
      </div>
      <span className={k.statValue}>
        {value}
        {unit && <span className={k.statUnit}>{unit}</span>}
      </span>
      {(delta || sub || spark) && (
        <div className={k.tileFoot}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: u(6), minWidth: 0 }}>
            {delta && <Delta {...delta} />}
            {sub && <span className={k.statSub}>{sub}</span>}
          </span>
          {spark}
        </div>
      )}
    </section>
  );
}

/* ———————————————— chips and badges ———————————————— */

/** A status chip: a dot and a word on a tint (six tones). `line`: white with a hairline (a neutral tag) */
export function Chip({
  tone = "slate",
  children,
  dot = true,
  icon: I,
  small,
  line,
  style,
}: {
  tone?: Tone;
  children: ReactNode;
  dot?: boolean;
  icon?: LucideIcon;
  small?: boolean;
  line?: boolean;
  style?: CSSProperties;
}) {
  return (
    <span className={cx(k.chip, toneClass(tone), small && k.chipSmall, line && k.chipLine)} style={style}>
      {I ? <I aria-hidden strokeWidth={2.2} /> : dot && <i className={k.chipDot} aria-hidden />}
      {children}
    </span>
  );
}

/** The amber "Add-on" tag (ink on amber) every add-on carries where a screen shows it; `label` for a fuller name */
export function AddOn({ label = "Add-on", id }: { label?: string; id?: string }) {
  return (
    <span className={k.addOn} data-box={id}>
      <Sparkles aria-hidden strokeWidth={2} />
      {label}
    </span>
  );
}

/** A small count (beside a tab, a column title); `on` is ink */
export function Count({ n, on, style }: { n: ReactNode; on?: boolean; style?: CSSProperties }) {
  return (
    <b className={cx(k.count, on && k.countOn)} style={style}>
      {n}
    </b>
  );
}

/** An empty cell: a short grey rule, read as "None" */
export function Dash({ label = "None" }: { label?: string }) {
  return <span className={k.dash} role="img" aria-label={label} />;
}

/* ———————————————— buttons and controls ———————————————— */

export type BtnKind = "primary" | "amber" | "dark" | "ghost" | "soft" | "danger";
const BTN: Record<BtnKind, string> = { primary: k.bPrimary, amber: k.bAmber, dark: k.bDark, ghost: k.bGhost, soft: k.bSoft, danger: k.bDanger };

/** A button: a <button> with a handler, an inert <span> without one. primary = blueprint (white text), amber = ink text */
export function Btn({
  kind = "ghost",
  icon: I,
  iconRight: IR,
  children,
  onClick,
  small,
  label,
  style,
  id,
}: {
  kind?: BtnKind;
  icon?: LucideIcon;
  iconRight?: LucideIcon;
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
      {IR && <IR aria-hidden strokeWidth={2} />}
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

/** A square icon button (soft slate, ghost with a hairline, or night) */
export function IconBtn({ icon: I, label, onClick, kind = "soft", style }: { icon: LucideIcon; label: string; onClick?: () => void; kind?: "soft" | "ghost" | "dark"; style?: CSSProperties }) {
  const cls = cx(k.iconBtn, kind === "ghost" && k.iconGhost, kind === "dark" && k.iconDark);
  if (onClick)
    return (
      <button type="button" className={cls} onClick={onClick} aria-label={label} title={label} style={style}>
        <I aria-hidden strokeWidth={1.9} />
      </button>
    );
  return (
    <span className={cls} style={style} aria-hidden>
      <I strokeWidth={1.9} />
    </span>
  );
}

type Item<T extends string> = { id: T; label: ReactNode; count?: ReactNode; icon?: LucideIcon };

/** Arrow keys move along a group of buttons and pick */
function arrowKeys<T extends string>(items: readonly Item<T>[], onChange: ((id: T) => void) | undefined, e: KeyboardEvent<HTMLButtonElement>, i: number) {
  if (!onChange) return;
  const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
  if (!d) return;
  e.preventDefault();
  const n = (i + d + items.length) % items.length;
  onChange(items[n].id);
  const btns = (e.currentTarget.parentElement?.querySelectorAll("button") ?? []) as NodeListOf<HTMLButtonElement>;
  btns[n]?.focus();
}

/** Underline tabs (a page's sections): a tablist of buttons with a handler, inert spans without */
export function Tabs<T extends string>({ items, value, onChange, label, style, id }: { items: readonly Item<T>[]; value: T; onChange?: (id: T) => void; label: string; style?: CSSProperties; id?: string }) {
  const live = !!onChange;
  return (
    <div className={k.tabs} role={live ? "tablist" : undefined} aria-label={live ? label : undefined} style={style} data-box={id}>
      {items.map((it, i) => {
        const on = it.id === value;
        const I = it.icon;
        const body = (
          <>
            {I && <I aria-hidden strokeWidth={1.9} />}
            {it.label}
            {it.count !== undefined && <Count n={it.count} />}
          </>
        );
        return live ? (
          <button key={it.id} type="button" role="tab" aria-selected={on} tabIndex={on ? 0 : -1} className={cx(k.tab, on && k.tabOn)} onClick={() => onChange?.(it.id)} onKeyDown={(e) => arrowKeys(items, onChange, e, i)}>
            {body}
          </button>
        ) : (
          <span key={it.id} className={cx(k.tab, on && k.tabOn)}>
            {body}
          </span>
        );
      })}
    </div>
  );
}

/** A segmented control (a view or a filter): a radio group of buttons with a handler, inert spans without */
export function Segmented<T extends string>({
  items,
  value,
  onChange,
  label,
  small,
  style,
  id,
}: {
  items: readonly Item<T>[];
  value: T;
  onChange?: (id: T) => void;
  label: string;
  small?: boolean;
  style?: CSSProperties;
  id?: string;
}) {
  const live = !!onChange;
  return (
    <div className={cx(k.seg, small && k.segSmall)} role={live ? "radiogroup" : undefined} aria-label={live ? label : undefined} style={style} data-box={id}>
      {items.map((it, i) => {
        const on = it.id === value;
        const I = it.icon;
        const body = (
          <>
            {I && <I aria-hidden strokeWidth={1.9} />}
            {it.label}
            {it.count !== undefined && <Count n={it.count} />}
          </>
        );
        return live ? (
          <button key={it.id} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} className={cx(k.segItem, on && k.segOn)} onClick={() => onChange?.(it.id)} onKeyDown={(e) => arrowKeys(items, onChange, e, i)}>
            {body}
          </button>
        ) : (
          <span key={it.id} className={cx(k.segItem, on && k.segOn)}>
            {body}
          </span>
        );
      })}
    </div>
  );
}

/** A toggle (blueprint when on) */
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

/** A checkbox (checklists, snag lists) */
export function Check({ on, label, onToggle, style }: { on: boolean; label: string; onToggle?: () => void; style?: CSSProperties }) {
  const inner = on ? <CheckIcon aria-hidden strokeWidth={3} /> : null;
  if (onToggle)
    return (
      <button type="button" role="checkbox" aria-checked={on} aria-label={label} className={cx(k.check, on && k.checkOn)} onClick={onToggle} style={style}>
        {inner}
      </button>
    );
  return (
    <span className={cx(k.check, on && k.checkOn)} style={style} aria-hidden>
      {inner}
    </span>
  );
}

/** An input, drawn (the screens never take typing): a label over a box with an icon, the value or a placeholder, a suffix */
export function Field({
  label,
  value,
  placeholder,
  icon: I,
  suffix,
  focus,
  style,
  id,
}: {
  label?: ReactNode;
  value?: ReactNode;
  placeholder?: string;
  icon?: LucideIcon;
  suffix?: ReactNode;
  focus?: boolean;
  style?: CSSProperties;
  id?: string;
}) {
  return (
    <div className={k.field} style={style} data-box={id}>
      {label && <span className={k.fieldLabel}>{label}</span>}
      <span className={cx(k.fieldBox, focus && k.fieldFocus)}>
        {I && <I aria-hidden strokeWidth={1.9} />}
        {value ?? <span className={k.fieldPlaceholder}>{placeholder}</span>}
        {suffix && <span className={k.fieldSuffix}>{suffix}</span>}
      </span>
    </div>
  );
}

/* ———————————————— progress ———————————————— */

/**
 * A progress bar (0 to 1). `tone` or `color` sets the fill; `mark` draws the planned point as an ink tick;
 * `label` and `right` put a line above; `showValue` puts the percent at the end.
 */
export function Progress({
  value,
  tone = "blue",
  color,
  h = 6,
  mark,
  label,
  right,
  showValue,
  style,
  id,
}: {
  value: number;
  tone?: Tone;
  color?: string;
  h?: number;
  mark?: number;
  label?: ReactNode;
  right?: ReactNode;
  showValue?: boolean;
  style?: CSSProperties;
  id?: string;
}) {
  const v = clamp01(value);
  const bar = (
    <span className={k.prog} style={{ height: u(h), overflow: mark !== undefined ? "visible" : undefined }} role="img" aria-label={`${Math.round(v * 100)}%`}>
      <i className={k.progFill} style={{ width: `${(v * 100).toFixed(1)}%`, ["--bar" as string]: color ?? TONES[tone].solid }} />
      {mark !== undefined && <i className={k.progMark} style={{ left: `calc(${(clamp01(mark) * 100).toFixed(1)}% - ${u(1)})` }} />}
    </span>
  );
  return (
    <div style={style} data-box={id}>
      {(label || right) && (
        <div className={k.progLabel}>
          <span>{label}</span>
          {right && <b>{right}</b>}
        </div>
      )}
      {showValue ? (
        <div className={k.progRow}>
          {bar}
          <span className={k.progValue}>{Math.round(v * 100)}%</span>
        </div>
      ) : (
        bar
      )}
    </div>
  );
}

/* ———————————————— tables ———————————————— */

export type Column<R> = {
  key: string;
  label: ReactNode;
  /** a number is design px; a string is any CSS width ("22%"); absent shares what is left */
  w?: number | string;
  align?: "left" | "right" | "center";
  cell: (row: R, i: number) => ReactNode;
};

/**
 * A table: a paper header row, hairline rows 44 tall (36 `dense`), cells that never wrap (they ellipsis). `active`
 * is the highlighted row's key (a blueprint edge and tint); `onRow` makes rows pickable (the viewer only).
 */
export function Table<R>({
  cols,
  rows,
  rowKey,
  active,
  onRow,
  dense,
  label,
  style,
  className,
  id,
}: {
  cols: readonly Column<R>[];
  rows: readonly R[];
  rowKey: (row: R, i: number) => string;
  active?: string;
  onRow?: (key: string) => void;
  dense?: boolean;
  label: string;
  style?: CSSProperties;
  className?: string;
  id?: string;
}) {
  const al = (c: Column<R>) => (c.align === "right" ? k.right : c.align === "center" ? k.center : undefined);
  return (
    <table className={cx(k.table, dense && k.tableDense, className)} style={style} aria-label={label} data-box={id}>
      <colgroup>
        {cols.map((c) => (
          <col key={c.key} style={{ width: typeof c.w === "number" ? u(c.w) : c.w }} />
        ))}
      </colgroup>
      <thead>
        <tr>
          {cols.map((c) => (
            <th key={c.key} scope="col" className={al(c)}>
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => {
          const key = rowKey(r, i);
          return (
            <tr
              key={key}
              className={cx(key === active && k.rowOn, onRow && k.rowLive)}
              onClick={onRow ? () => onRow(key) : undefined}
              onKeyDown={onRow ? (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onRow(key)) : undefined}
              tabIndex={onRow ? 0 : undefined}
              aria-current={key === active ? "true" : undefined}
            >
              {cols.map((c) => (
                <td key={c.key} className={al(c)}>
                  {c.cell(r, i)}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** A two-line cell: the main text over a muted line */
export function Cell({ main, sub }: { main: ReactNode; sub?: ReactNode }) {
  return (
    <>
      <span className={k.cellMain}>{main}</span>
      {sub && <span className={k.cellSub}>{sub}</span>}
    </>
  );
}

/* ———————————————— kanban ———————————————— */

/** A board's column: a tone dot, the title, a count, a total on the right, then its cards. `drop`: the drop target */
export function KanbanColumn({
  title,
  count,
  tone = "slate",
  total,
  children,
  drop,
  className,
  style,
  id,
}: {
  title: ReactNode;
  count?: ReactNode;
  tone?: Tone;
  total?: ReactNode;
  children?: ReactNode;
  drop?: boolean;
  className?: string;
  style?: CSSProperties;
  id?: string;
}) {
  return (
    <section className={cx(k.kcol, toneClass(tone), drop && k.kcolDrop, className)} style={style} data-box={id}>
      <div className={k.kcolHead}>
        <i className={k.kcolDot} aria-hidden />
        <p className={k.kcolTitle}>{title}</p>
        {count !== undefined && <Count n={count} />}
        {total && <span className={k.kcolTotal}>{total}</span>}
      </div>
      <div className={k.kcolBody}>{children}</div>
    </section>
  );
}

/**
 * A board's card: a code and a chip on top, the title and a line, an optional thumbnail and progress, then a foot
 * with people and a value or a date. `flag` paints the left edge in a tone; `lift` is the card being dragged.
 */
export function KanbanCard({
  code,
  title,
  sub,
  chip,
  thumb,
  progress,
  people,
  value,
  meta,
  flag,
  lift,
  onClick,
  style,
  id,
}: {
  code?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  chip?: ReactNode;
  thumb?: ReactNode;
  progress?: number;
  people?: ReactNode;
  value?: ReactNode;
  meta?: ReactNode;
  flag?: Tone;
  lift?: boolean;
  onClick?: () => void;
  style?: CSSProperties;
  id?: string;
}) {
  const cls = cx(k.kcard, flag && k.kcardFlag, flag && toneClass(flag), lift && k.kcardLift);
  const body = (
    <>
      {(code || chip) && (
        <div className={k.kcardTop}>
          {code ? <span className={k.kcardCode}>{code}</span> : <span />}
          {chip}
        </div>
      )}
      {thumb && <div className={k.kcardThumb}>{thumb}</div>}
      <p className={k.kcardTitle}>{title}</p>
      {sub && <p className={k.kcardSub}>{sub}</p>}
      {progress !== undefined && <Progress value={progress} h={5} showValue />}
      {(people || value || meta) && (
        <div className={k.kcardFoot}>
          {people ?? <span className={k.kcardMeta}>{meta}</span>}
          {value ? <span className={k.kcardValue}>{value}</span> : people && meta ? <span className={k.kcardMeta}>{meta}</span> : null}
        </div>
      )}
    </>
  );
  return (
    <article
      className={cls}
      style={{ ...(onClick ? { cursor: "pointer" } : null), ...style }}
      data-box={id}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onClick()) : undefined}
    >
      {body}
    </article>
  );
}

/** A meta item for a card's foot: a small icon and a few words */
export function Meta({ icon: I, children, style }: { icon?: LucideIcon; children: ReactNode; style?: CSSProperties }) {
  return (
    <span className={k.kcardMeta} style={style}>
      {I && <I aria-hidden strokeWidth={1.9} />}
      {children}
    </span>
  );
}

/* ———————————————— timeline ———————————————— */

/** One row of a vertical timeline: the time, a tone tile (an icon or a dot) on a line, the title, a line, a right-side bit */
export function TimelineRow({
  time,
  title,
  sub,
  tone = "slate",
  icon: I,
  right,
  last,
  children,
  style,
  id,
}: {
  time?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  tone?: Tone;
  icon?: LucideIcon;
  right?: ReactNode;
  last?: boolean;
  children?: ReactNode;
  style?: CSSProperties;
  id?: string;
}) {
  return (
    <div className={cx(k.trow, time === undefined && k.trowNoTime, last && k.trowLast, toneClass(tone))} style={style} data-box={id}>
      {time !== undefined && <span className={k.trowTime}>{time}</span>}
      <span className={k.trowRail}>
        <span className={k.trowDot}>{I ? <I aria-hidden strokeWidth={2} /> : <i />}</span>
      </span>
      <div className={k.trowBody}>
        <div className={k.trowHead}>
          <p className={k.trowTitle}>{title}</p>
          {right && <span style={{ marginLeft: "auto", flex: "none" }}>{right}</span>}
        </div>
        {sub && <p className={k.trowSub}>{sub}</p>}
        {children}
      </div>
    </div>
  );
}

/* ———————————————— the WhatsApp preview ———————————————— */

/**
 * A WhatsApp conversation, drawn (no WhatsApp logo, no link): a header with the sender's name and a line, the chat
 * ground, then WhatsAppBubble children. `day` puts a date pill on top.
 */
export function WhatsAppThread({ name, sub = "WhatsApp preview", day, children, style, id }: { name: ReactNode; sub?: ReactNode; day?: ReactNode; children: ReactNode; style?: CSSProperties; id?: string }) {
  return (
    <section className={k.wa} style={style} data-box={id}>
      <div className={k.waHead}>
        <span className={k.waAvatar} aria-hidden>
          <MessageCircle strokeWidth={2} />
        </span>
        <div style={{ minWidth: 0 }}>
          <p className={k.waName}>{name}</p>
          <p className={k.waSub}>{sub}</p>
        </div>
      </div>
      <div className={k.waBody}>
        {day && <span className={k.waDay}>{day}</span>}
        {children}
      </div>
    </section>
  );
}

/**
 * One message: "out" (sent by the business, green, on the right) or "in" (white, left). `status` draws the ticks
 * (read: blue). `attach` shows a document card above the text; `buttons` a row of quick replies under it.
 */
export function WhatsAppBubble({
  dir = "out",
  from,
  time,
  status,
  attach,
  buttons,
  children,
  style,
  id,
}: {
  dir?: "in" | "out";
  from?: ReactNode;
  time?: ReactNode;
  status?: "sent" | "delivered" | "read";
  attach?: { name: ReactNode; meta?: ReactNode; kind?: string };
  buttons?: readonly string[];
  children?: ReactNode;
  style?: CSSProperties;
  id?: string;
}) {
  return (
    <div className={cx(k.bubble, dir === "out" ? k.bubbleOut : k.bubbleIn)} style={style} data-box={id}>
      {from && <span className={k.bubbleFrom}>{from}</span>}
      {attach && (
        <div className={k.attach}>
          <span className={k.attachIcon}>{attach.kind ?? "PDF"}</span>
          <div style={{ minWidth: 0 }}>
            <p className={k.attachName}>{attach.name}</p>
            {attach.meta && <p className={k.attachMeta}>{attach.meta}</p>}
          </div>
        </div>
      )}
      {children}
      {(time || status) && (
        <span className={k.bubbleMeta}>
          {time}
          {status && dir === "out" && (status === "sent" ? <CheckIcon aria-label="Sent" strokeWidth={2.2} /> : <CheckCheck className={status === "read" ? k.ticksRead : undefined} aria-label={status === "read" ? "Read" : "Delivered"} strokeWidth={2.2} />)}
        </span>
      )}
      {buttons && buttons.length > 0 && (
        <div className={k.bubbleBtns}>
          {buttons.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ———————————————— legend ———————————————— */

export type LegendItem = { label: ReactNode; color: string; kind?: "swatch" | "line" | "dash" | "diamond"; value?: ReactNode };

/** A chart's key: a swatch, a line, a dashed line or a diamond, the label, an optional figure */
export function Legend({ items, style }: { items: readonly LegendItem[]; style?: CSSProperties }) {
  return (
    <div className={k.legend} style={style}>
      {items.map((it, i) => {
        const kind = it.kind ?? "swatch";
        const key =
          kind === "line" ? (
            <i className={k.keyLine} style={{ background: it.color }} />
          ) : kind === "dash" ? (
            <i className={k.keyDash} style={{ background: `linear-gradient(90deg, ${it.color} 60%, transparent 60%)` }} />
          ) : kind === "diamond" ? (
            <i className={k.keyDiamond} style={{ background: it.color }} />
          ) : (
            <i className={k.keySwatch} style={{ background: it.color }} />
          );
        return (
          <span key={i} className={k.legendItem}>
            {key}
            {it.label}
            {it.value !== undefined && <b>{it.value}</b>}
          </span>
        );
      })}
    </div>
  );
}

/* ———————————————— toast, cursor ———————————————— */

/** A small message that slides in (the viewer's confirmations, the tour's beats); `inline` places it in the flow */
export function Toast({ children, show = true, inline, style }: { children: ReactNode; show?: boolean; inline?: boolean; style?: CSSProperties }) {
  return (
    <div className={cx(k.toast, show && k.toastOn, inline && k.toastStatic)} role={show ? "status" : undefined} style={style}>
      {children}
    </div>
  );
}

/** The tour's cursor: a plain ink arrow with a paper edge (pressed: a little smaller) */
export function TourCursor({ x, y, down }: { x: number; y: number; down?: boolean }) {
  return (
    <svg className={k.cursor} viewBox="0 0 24 24" style={{ left: u(x), top: u(y), transform: down ? "scale(0.88)" : undefined }} aria-hidden>
      <path d="M4 2.5 19.5 13l-6.6 1.3 3.9 6.7-2.8 1.6-3.9-6.8L4.8 20Z" fill="#15181E" stroke="#F6F5F2" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

/* ———————————————— the phone shell ———————————————— */

/**
 * The phone app inside the 390 x 844 canvas: the status bar (room for the notch), a header (default: the mark, the
 * product's name, "Sample data"), the content, the tab bar, the home indicator.
 */
export function PhoneShell({ children, tabs, header, time = "10:42" }: { children: ReactNode; tabs?: ReactNode; header?: ReactNode; time?: string }) {
  return (
    <div className={k.phoneShell}>
      <div className={k.status} aria-hidden>
        <span>{time}</span>
        <span className={k.statusIcons}>
          <i />
          <i />
          <i />
        </span>
      </div>
      {header ?? (
        <div className={k.phoneHead}>
          <ProductLockup size={26} />
          <SampleBadge />
        </div>
      )}
      <div className={k.phoneBody}>{children}</div>
      {tabs}
      <i className={k.homeBar} aria-hidden />
    </div>
  );
}

/** The phone's bottom tabs: buttons with a handler, inert spans without */
export function PhoneTabs<T extends string>({ items, value, onChange, label = "App sections" }: { items: readonly { id: T; label: string; icon: LucideIcon }[]; value: T; onChange?: (id: T) => void; label?: string }) {
  return (
    <nav className={k.phoneTabs} aria-label={onChange ? label : undefined}>
      {items.map(({ id, label: l, icon: I }) => {
        const on = id === value;
        const body = (
          <>
            <I aria-hidden strokeWidth={1.9} />
            {l}
          </>
        );
        return onChange ? (
          <button key={id} type="button" className={cx(k.phoneTab, on && k.phoneTabOn)} aria-current={on ? "page" : undefined} onClick={() => onChange(id)}>
            {body}
          </button>
        ) : (
          <span key={id} className={cx(k.phoneTab, on && k.phoneTabOn)}>
            {body}
          </span>
        );
      })}
    </nav>
  );
}
