/**
 * Lintora's site screens (docs/research/construction-2026-10-11/screens.md §3.6 and §3.14), both on the rugged site
 * tablet: the daily site report (screen 6, Jithin P. at the villa, P-101) and quality, safety and drawings (screen 14,
 * Gopika N. at Kochi, P-102; the snags are P-103's). Each exports its page, its state, its actions, its default, its
 * reducer and the boxes the tour zooms to (design pixels on the 1280 x 760 canvas; the page body is the kit's BODY,
 * x 224 to 1264, y 84 to 748). Every figure comes from data.ts.
 *
 * Site rules (screens.md §1.3 and §1.7, rules 1, 2, 5, 7 and 8): 56 px buttons and steppers, 64 px rows where a thumb
 * acts, steppers instead of typing, the offline banner and the language switch on the first screen, one main action
 * at the bottom centre, no text weight under 500, chips that filter lists, status as a word and a shape as well as a
 * colour, and time, GPS and initials on every photo. A "Bright light" switch (§1.3) drops the tints and thickens the
 * borders; the kit has no such mode yet, so each page carries it locally.
 *
 * Pure and server-safe: no hooks, no clock, no randomness. The viewer passes `s` and `on`; print, the hero and the
 * tour pass neither, and every control is then inert. The tour drives the sync bar with `cue.k.sync` (0 to 1); in
 * the viewer a CSS animation runs the same sync once, and print and reduced motion show its end.
 *
 * Nothing moves when a state changes: each screen's foot has fixed columns, the hold card and the open snag's card
 * keep one height, and what just happened (the toast) takes a side line's place in the foot, where it covers
 * nothing. Tab lists and radio groups take the arrow keys with one tab stop each (`arrows`). The snag list scrolls
 * inside its own card and brings the chosen row into view (`showRow`, the viewer only).
 */
import { Fragment, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import {
  Ban,
  Camera,
  Check,
  ChevronDown,
  CircleCheck,
  Clock3,
  Cloud,
  CloudRain,
  CloudUpload,
  FileQuestion,
  Flame,
  Hand,
  HardHat,
  Layers,
  Lock,
  MapPin,
  Minus,
  Package,
  Plus,
  Save,
  Send,
  ShieldCheck,
  Sun,
  TriangleAlert,
  Truck,
  UserRound,
  Users,
  Wifi,
  WifiOff,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  ATTENDANCE,
  DRAWINGS,
  HOURS,
  INSPECTION,
  NEAR_MISS_PHOTOS,
  POUR_REGISTER,
  PROJECTS,
  REPORT_LABELS,
  REPORT_WORDS,
  RFIS,
  RFI_DRAFT,
  RULES,
  SAFETY,
  SITE_NETWORK,
  SITE_PHOTOS,
  SITE_REPORT,
  SLIP_LANGS,
  SNAGS,
  SNAG_PHOTOS,
  SNAG_WALK,
  STAFF,
  TODAY,
  sum,
  type Check as CheckRow,
  type SitePhotoKind,
  type Snag,
} from "./data";
import { Avatar } from "./art";
import { clamp01, clock, countUp, easeOutCubic, span } from "./format";
import { Card, Chip, Page, Progress, Toast, TopBar, cx, kitStyles, ringFor, rise, toneClass, u, type Box, type ScreenProps, type Tone } from "./kit";
import st from "./site.module.css";

/* ———————————————— shared ———————————————— */

/** Fills {n}, {at}, {who} ... in a template from data.ts */
const fill = (t: string, v: Record<string, string | number>) => t.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? String(v[k]) : m));
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const low = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);
/** "10:05 am" or "3 pm" → minutes after midnight */
const minsOf = (t: string) => {
  const m = t.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)/);
  if (!m) return 0;
  return ((Number(m[1]) % 12) + (m[3] === "pm" ? 12 : 0)) * 60 + Number(m[2] ?? 0);
};

/** A clock time kept in one piece ("10:05 am" never breaks before its "am") */
const nb = (t: string) => t.replace(/(\d) ([ap]m)\b/g, "$1\u00a0$2");
/** A label whose short last word stays with the word before it ("bedroom 2", never a lone "2" on the next line) */
const tidy = (t: string) => t.replace(/ (\S{1,2})$/, "\u00a0$1");

/**
 * Arrow keys move along a group of buttons and pick, as the kit's Tabs and Segmented do (its helper is private to
 * kit.tsx): Left and Right, Up and Down in a radio group, Home and End in a tab list. Use with a roving tabIndex.
 */
function arrows<T>(ids: readonly T[], i: number, pick: (id: T) => void, tabs = false) {
  return (e: KeyboardEvent<HTMLButtonElement>) => {
    let n = -1;
    if (e.key === "ArrowRight" || (!tabs && e.key === "ArrowDown")) n = (i + 1) % ids.length;
    else if (e.key === "ArrowLeft" || (!tabs && e.key === "ArrowUp")) n = (i - 1 + ids.length) % ids.length;
    else if (tabs && e.key === "Home") n = 0;
    else if (tabs && e.key === "End") n = ids.length - 1;
    if (n < 0) return;
    e.preventDefault();
    pick(ids[n]);
    e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(":scope > button")[n]?.focus();
  };
}

/** A control that is a real button only when the viewer gives it a handler (inert in print, the hero and the tour) */
function Tap({
  onClick,
  className,
  children,
  label,
  pressed,
  style,
  box,
  lang,
}: {
  onClick?: () => void;
  className?: string;
  children: ReactNode;
  label?: string;
  pressed?: boolean;
  style?: CSSProperties;
  box?: string;
  lang?: string;
}) {
  if (onClick)
    return (
      <button type="button" className={className} onClick={onClick} aria-label={label} aria-pressed={pressed} title={label} style={style} data-box={box} lang={lang}>
        {children}
      </button>
    );
  return (
    <span className={className} style={style} data-box={box} lang={lang}>
      {children}
    </span>
  );
}

/** A − and + stepper with the value between (56 design px targets, for gloves) */
function Stepper({ value, unit, name, onDec, onInc, atMin, atMax, lang, slim }: { value: number; unit?: string; name: string; onDec?: () => void; onInc?: () => void; atMin?: boolean; atMax?: boolean; lang?: string; slim?: boolean }) {
  return (
    <span className={cx(st.stepper, slim && st.stepperSlim)}>
      <Tap className={cx(st.stepBtn, atMin && st.stepOff)} onClick={atMin ? undefined : onDec} label={`Less ${name}`}>
        <Minus aria-hidden strokeWidth={2.4} />
      </Tap>
      <span className={st.stepVal} aria-live={onDec ? "polite" : undefined}>
        <b>{value}</b>
        {unit && <small lang={lang}>{unit}</small>}
      </span>
      <Tap className={cx(st.stepBtn, atMax && st.stepOff)} onClick={atMax ? undefined : onInc} label={`More ${name}`}>
        <Plus aria-hidden strokeWidth={2.4} />
      </Tap>
    </span>
  );
}

/** The site tablet's "Bright light" switch (screens.md §1.3): drops the tints and thickens the borders */
function BrightSwitch({ bright, onToggle, label }: { bright: boolean; onToggle?: () => void; label: string }) {
  return (
    <Tap className={cx(st.brightBtn, bright && st.brightOn)} onClick={onToggle} label={label} pressed={onToggle ? bright : undefined} box="bright">
      <Sun aria-hidden strokeWidth={2.1} />
    </Tap>
  );
}

/**
 * Text that steps through its values while a sync runs, in CSS only: each value shows in its own time window and the
 * last one stays. Without `run` (print, the hero, reduced motion, after the run) only the last one shows.
 */
function Steps({ items, run, className }: { items: readonly ReactNode[]; run: boolean; className?: string }) {
  const n = items.length - 1;
  return (
    <span className={cx(st.steps, run && n > 0 && st.stepsRun, className)} style={{ "--n": Math.max(1, n) } as CSSProperties}>
      {items.map((it, i) =>
        i < n ? (
          <span key={i} className={st.step} style={{ "--i": i } as CSSProperties} aria-hidden>
            {it}
          </span>
        ) : (
          <span key={i} className={st.stepLast}>
            {it}
          </span>
        ),
      )}
    </span>
  );
}

/* ———————————————— photo art (drawn, never a real photo) ———————————————— */

type PhotoKind = SitePhotoKind | "rebarIssue" | "rebarFixed" | "edge" | "edgeFixed" | "cabinet" | "ceiling" | "tile" | "switch" | "paint" | "curtain" | "skirting" | "door";

const BRICKS = (() => {
  const d: string[] = [];
  for (let y = 0; y < 66; y += 8) {
    d.push(`M0 ${y}H120`);
    for (let x = (y / 8) % 2 ? 0 : 9; x < 120; x += 18) d.push(`M${x} ${y}v8`);
  }
  return d.join("");
})();

/** The red dashed ring a snag or check photo draws round the defect (left out once it is fixed) */
const Ring = ({ cx: x, cy: y, r, fixed }: { cx: number; cy: number; r: number; fixed?: boolean }) =>
  fixed ? null : <circle cx={x} cy={y} r={r} fill="none" stroke="#C9372C" strokeWidth="2.4" strokeDasharray="5 3" />;

/** A site photo, drawn: flat shapes only, so it reads as a sample (screens.md §1.7 rule 12) */
function PhotoArt({ kind, alt, fixed }: { kind: PhotoKind; alt?: number; fixed?: boolean }) {
  const v = alt ?? 0;
  const body = (() => {
    switch (kind) {
      case "plaster":
        return (
          <>
            <rect width="120" height="90" fill="#C9B9A4" />
            <path d={BRICKS} stroke="#B09C84" strokeWidth="1" fill="none" />
            <path d={`M0 0H${66 + v * 8}L${54 + v * 8} 66H0Z`} fill="#E9E4DA" />
            <rect x={44 + v * 8} y="8" width="4" height="58" rx="1" fill="#8D99AE" transform={`rotate(-8 ${46 + v * 8} 37)`} />
            <rect y="66" width="120" height="24" fill="#9A9184" />
            <rect x="88" y="54" width="16" height="15" rx="2" fill="#5B6270" />
          </>
        );
      case "conduit":
        return (
          <>
            <rect width="120" height="90" fill="#E2DDD3" />
            <path d={`M${36 + v * 10} 0V50H110`} stroke="#A49C8F" strokeWidth="8" fill="none" />
            <path d={`M${36 + v * 10} 0V50H110`} stroke="#E07A1F" strokeWidth="3" fill="none" />
            <rect x={29 + v * 10} y="43" width="14" height="14" rx="1.5" fill="#7E776C" />
            <rect y="72" width="120" height="18" fill="#9A9184" />
          </>
        );
      case "frame":
        return (
          <>
            <rect width="120" height="90" fill="#DAD3C7" />
            <rect x="38" y="12" width="44" height="64" fill="#4A443D" />
            <rect x="38" y="12" width="44" height="64" fill="none" stroke="#8C6200" strokeWidth="6" />
            <rect y="76" width="120" height="14" fill="#9A9184" />
            <path d="M88 76l10-30" stroke="#8D99AE" strokeWidth="3" />
          </>
        );
      case "cement":
        return (
          <>
            <rect width="120" height="90" fill="#D7D1C6" />
            <rect y="66" width="120" height="24" fill="#8E877C" />
            <rect x="14" y="62" width="92" height="6" fill="#8C6200" opacity="0.7" />
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3].slice(0, 4 - row).map((c) => <rect key={`${row}${c}`} x={16 + row * 11 + c * 22} y={50 - row * 12} width="21" height="11" rx="3" fill="#EFEADF" stroke="#B5AC9C" strokeWidth="1" />),
            )}
          </>
        );
      case "curing":
        return (
          <>
            <rect width="120" height="90" fill="#C9D6E4" />
            <rect y="50" width="120" height="40" fill="#BDB5A8" />
            <path d="M0 38H104V50H0Z" fill="#A7A196" />
            <path d="M0 34H106V39H0Z" fill="#6F7D88" />
            <path d="M8 36h20M40 36h24M74 36h18" stroke="#C9D6E4" strokeWidth="1.2" />
            <rect x="20" y="56" width="22" height="26" fill="#8E877C" />
            <rect x="66" y="56" width="22" height="26" fill="#8E877C" />
          </>
        );
      case "mixer":
        return (
          <>
            <rect width="120" height="90" fill="#D9D2C5" />
            <rect y="64" width="120" height="26" fill="#A39A8C" />
            <path d="M40 30 78 22 86 50 46 58Z" fill="#C98A00" />
            <path d="M44 34 76 27M46 44 80 37" stroke="#8C6200" strokeWidth="1.5" />
            <path d="M48 58 42 72M80 50 88 72" stroke="#4B5260" strokeWidth="3" />
            <circle cx="88" cy="72" r="6" fill="#4B5260" />
          </>
        );
      case "rebarIssue":
      case "rebarFixed": {
        const bars: string[] = [];
        for (let x = 6; x < 120; x += 10) bars.push(`M${x} 0V90`);
        for (let y = 6; y < 90; y += 10) bars.push(`M0 ${y}H120`);
        return (
          <>
            <rect width="120" height="90" fill="#C9A06A" />
            <path d={bars.join("")} stroke="#5E4B3A" strokeWidth="1.8" />
            {kind === "rebarFixed" ? (
              [16, 46, 76, 106].flatMap((x) => [26, 56].map((y) => <rect key={`${x}${y}`} x={x - 4} y={y - 4} width="8" height="8" fill="#9AA0A6" stroke="#6B7280" strokeWidth="0.8" />))
            ) : (
              <circle cx={50 + v * 14} cy="45" r="17" fill="none" stroke="#C9372C" strokeWidth="2.6" strokeDasharray="5 3" />
            )}
          </>
        );
      }
      case "edge":
      case "edgeFixed":
        return (
          <>
            <rect width="120" height="90" fill="#C9D6E4" />
            <rect y="40" width="96" height="8" fill="#A7A196" />
            <rect y="48" width="96" height="42" fill="#BDB5A8" />
            <rect x="10" y="48" width="10" height="42" fill="#8E877C" />
            <rect x="58" y="48" width="10" height="42" fill="#8E877C" />
            {kind === "edgeFixed" ? (
              <>
                <rect y="33" width="96" height="7" fill="#FFB81C" />
                <path d="M96 12V60M0 12H96" stroke="#4B5260" strokeWidth="1.2" />
                <path d="M2 14 14 26M14 14 26 26M26 14 38 26M38 14 50 26M50 14 62 26M62 14 74 26M74 14 86 26M86 14 96 24" stroke="#4B5260" strokeWidth="0.8" opacity="0.7" />
              </>
            ) : (
              <>
                <circle cx="94" cy="40" r="14" fill="none" stroke="#C9372C" strokeWidth="2.6" strokeDasharray="5 3" />
                <path d="M100 58l14 18-6 3" stroke="#8C6200" strokeWidth="3" fill="none" />
              </>
            )}
          </>
        );
      case "cabinet":
        return (
          <>
            <rect width="120" height="90" fill="#EEE9E0" />
            <rect x="12" y="8" width="46" height="74" rx="2" fill="#B98E5B" />
            <rect x="62" y="8" width="46" height="74" rx="2" fill="#B98E5B" transform={`rotate(${fixed ? 0 : 2.5} 85 45)`} />
            <rect x="50" y="34" width="3" height="20" rx="1.5" fill="#4B5260" />
            <rect x="67" y="34" width="3" height="20" rx="1.5" fill="#4B5260" />
            <Ring cx={62} cy={45} r={18} fixed={fixed} />
          </>
        );
      case "door":
        return (
          <>
            <rect width="120" height="90" fill="#EEE9E0" />
            <rect y="74" width="120" height="16" fill="#C7BFB2" />
            <rect x="34" y="6" width="40" height="68" fill="#B98E5B" stroke="#8C6200" strokeWidth="2" />
            <circle cx="68" cy="42" r="2.4" fill="#4B5260" />
            {fixed && <rect x="86" y="68" width="10" height="7" rx="2" fill="#5B6270" />}
            <Ring cx={90} cy={70} r={14} fixed={fixed} />
          </>
        );
      case "ceiling":
        return (
          <>
            <rect width="120" height="90" fill="#F2EFE9" />
            <rect x="62" y="10" width="48" height="16" rx="3" fill="#FFFFFF" stroke="#B9BEC8" />
            {!fixed && <path d="M18 40l10 6 6-4 10 8 8-3 12 9" stroke="#5B6270" strokeWidth="1.6" fill="none" />}
            <Ring cx={42} cy={47} r={20} fixed={fixed} />
          </>
        );
      case "tile": {
        const g: string[] = [];
        for (let x = 0; x < 120; x += 20) g.push(`M${x} 0V90`);
        for (let y = 0; y < 90; y += 20) g.push(`M0 ${y}H120`);
        return (
          <>
            <rect width="120" height="90" fill="#DCE3E8" />
            <path d={g.join("")} stroke="#B3BEC6" strokeWidth="1.2" />
            <rect y="66" width="120" height="24" fill="#C7D0D6" />
            <path d="M0 66H120" stroke="#5B6270" strokeWidth="2" strokeDasharray={fixed ? undefined : "10 4"} />
            <Ring cx={64} cy={66} r={16} fixed={fixed} />
          </>
        );
      }
      case "switch":
        return (
          <>
            <rect width="120" height="90" fill="#EFEAE1" />
            <g transform={fixed ? undefined : "rotate(5 60 45)"}>
              <rect x="34" y="26" width="52" height="38" rx="3" fill="#FFFFFF" stroke="#B9BEC8" strokeWidth="1.2" />
              <rect x="44" y="36" width="10" height="18" rx="1.5" fill="#D9DDE3" />
              <rect x="66" y="36" width="10" height="18" rx="1.5" fill="#D9DDE3" />
            </g>
            <path d="M28 70H92" stroke="#8D99AE" strokeWidth="1.2" strokeDasharray="3 3" />
          </>
        );
      case "curtain":
        // a window with its curtain rod: one bracket has let go and the rod hangs, or both hold and the rod is level
        return (
          <>
            <rect width="120" height="90" fill="#E8E2D6" />
            <rect x="34" y="24" width="52" height="54" fill="#CFE0EE" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M60 24V78M34 50H86" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect y="82" width="120" height="8" fill="#C7BFB2" />
            <rect x="19" y="10" width="6" height="9" rx="1.5" fill="#5B6270" />
            <rect x="95" y="10" width="6" height="9" rx="1.5" fill="#5B6270" />
            <g transform={fixed ? undefined : "rotate(5 22 15)"}>
              <path d="M18 17C22 40 21 60 18 82H42C39 60 40 40 43 17Z" fill="#C7B299" />
              <path d="M77 17C80 40 81 60 78 82H102C105 60 104 40 102 17Z" fill="#C7B299" />
              <path d="M26 20C28 42 27 62 26 80M34 20C35 42 34 62 34 80M86 20C87 42 88 62 86 80M94 20C95 42 96 62 94 80" stroke="#A8927A" strokeWidth="1.2" fill="none" />
              <rect x="12" y="13" width="96" height="4" rx="2" fill="#3A4150" />
              <circle cx="12" cy="15" r="3.4" fill="#3A4150" />
              <circle cx="108" cy="15" r="3.4" fill="#3A4150" />
            </g>
            <Ring cx={99} cy={17} r={15} fixed={fixed} />
          </>
        );
      case "skirting":
        // the foot of a wall: the skirting board on a timber floor, with a dark gap under it or sealed tight
        return (
          <>
            <rect width="120" height="90" fill="#E8E2D6" />
            <rect y="48" width="120" height="42" fill="#C9A77C" />
            <path d="M0 59H120M0 70H120M0 81H120M34 48V59M82 59V70M18 70V81M64 70V81M100 48V59M46 81V90" stroke="#AE8C61" strokeWidth="1.1" />
            <rect y="28" width="120" height="20" fill="#F8F5EF" />
            <path d="M0 28H120" stroke="#CFC8BB" strokeWidth="1.4" />
            <path d="M0 33H120" stroke="#E6E0D5" strokeWidth="1" />
            {fixed ? <path d="M0 48H120" stroke="#DDD5C7" strokeWidth="1.2" /> : <path d="M30 47.5H92L88 52H36Z" fill="#3D352C" />}
            <Ring cx={61} cy={48} r={19} fixed={fixed} />
          </>
        );
      case "paint":
      default:
        // a plain wall over its skirting: a scuffed patch to touch up, or the fresh patch and the roller that did it
        return (
          <>
            <rect width="120" height="90" fill="#E4DDCF" />
            <rect y="70" width="120" height="8" fill="#F8F5EF" />
            <path d="M0 70H120" stroke="#CFC8BB" strokeWidth="1.2" />
            <rect y="78" width="120" height="12" fill="#B9A88F" />
            {fixed ? (
              <>
                <rect x="28" y="16" width="48" height="38" rx="5" fill="#F1ECE2" />
                <path d="M34 22H70M34 28H70M34 34H70M34 40H70M34 46H70" stroke="#F7F3EB" strokeWidth="2.4" strokeLinecap="round" />
                <rect x="84" y="20" width="20" height="9" rx="3" fill="#FFFFFF" stroke="#8D99AE" strokeWidth="1.2" />
                <path d="M104 24.5h5v10H94v8" stroke="#5B6270" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
                <rect x="91.5" y="42" width="5" height="16" rx="2" fill="#2457D6" />
              </>
            ) : (
              <>
                <path d="M38 26c8-6 20-5 26 1s7 14 1 19-19 6-26 1-9-15-1-21Z" fill="#CFC5B2" />
                <path d="M42 30l16 12M48 27l14 13M40 38l12 9" stroke="#B3A791" strokeWidth="1.4" strokeLinecap="round" />
              </>
            )}
            <Ring cx={52} cy={36} r={21} fixed={fixed} />
          </>
        );
    }
  })();
  return (
    <svg viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice" className={st.photoSvg} aria-hidden focusable={false}>
      {body}
    </svg>
  );
}

/** A photo with its stamp: the time, a GPS pin and the initials of who took it (rule 8) */
function Photo({
  kind,
  alt,
  fixed,
  at,
  by,
  label,
  state,
  flip,
  className,
  style,
}: {
  kind: PhotoKind;
  alt?: number;
  fixed?: boolean;
  at: string;
  by: string;
  label: string;
  state?: "waiting" | "sent";
  /** while a sync runs: this photo turns from waiting to sent at step `flip` */
  flip?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const badge = (s: "waiting" | "sent", cls?: string) => (
    <span className={cx(st.photoState, s === "waiting" ? st.photoWait : st.photoSent, cls)} style={flip ? ({ "--f": flip } as CSSProperties) : undefined} aria-hidden>
      {s === "waiting" ? <Clock3 strokeWidth={2.4} /> : <Check strokeWidth={3} />}
    </span>
  );
  return (
    <figure className={cx(st.photo, className)} role="img" aria-label={`Sample photo, a drawing: ${label}, ${at}, GPS, ${by}${state ? `, ${state}` : ""}`} style={style}>
      <PhotoArt kind={kind} alt={alt} fixed={fixed} />
      {flip ? (
        <>
          {badge("waiting", st.flipOut)}
          {badge("sent", st.flipIn)}
        </>
      ) : (
        state && badge(state)
      )}
      <span className={st.stamp} aria-hidden>
        <span>{at}</span>
        <MapPin strokeWidth={2.2} />
        <b>{by}</b>
      </span>
    </figure>
  );
}

/* ═══════════════════════════════ 6. Daily site report ═══════════════════════════════ */

export type ReportLang = "en" | "ml" | "hi";
export type SiteReportState = {
  /** the language chips: the labels only (Malayalam and Hindi wait for a native speaker's check) */
  lang: ReportLang;
  /** the network toggle: offline keeps everything on the tablet; online sends it */
  online: boolean;
  /** photos waiting on the tablet */
  waiting: number;
  /** how many photos the last sync sent */
  sending: number;
  /** syncs run in this visit (each one plays the sync bar once) */
  run: number;
  /** `added` when the last sync ran (which tiles it sent) */
  syncAt: number;
  /** people by gang (from attendance, changed with the steppers) */
  labour: readonly number[];
  /** each work item's quantity done */
  work: readonly number[];
  /** photos added in this visit */
  added: number;
  /** the "Bright light" switch */
  bright: boolean;
  toast: string | null;
};
export type SiteReportAction =
  | { type: "lang"; lang: ReportLang }
  | { type: "online"; on: boolean }
  | { type: "labour"; i: number; d: 1 | -1 }
  | { type: "work"; i: number; d: 1 | -1 }
  | { type: "photo" }
  | { type: "bright" };

const P101 = PROJECTS["P-101"];
const P101_ATT = ATTENDANCE.find((a) => a.project === SITE_REPORT.project) ?? ATTENDANCE[0];
const JITHIN = STAFF.jithin;
/** How far one tap moves a quantity (curing days are counted by the calendar, so they take no stepper) */
const STEP: Record<string, number> = { "m²": 2, m: 2, frames: 1 };
const LANGS: readonly ReportLang[] = ["en", "ml", "hi"];
/** The network toggle's two sides, in the order drawn */
const NET: readonly boolean[] = [false, true];
const LANG_LABEL = (id: ReportLang) => SLIP_LANGS.find((l) => l.id === id)?.label ?? id;
/** English counts one photo as one ("1 photo waiting. It will send..."); the other languages' labels wait for their native check */
const one = (lang: ReportLang, n: number, t: string) => (lang === "en" && n === 1 ? t.replace(/\bphotos\b/, "photo").replace("They will", "It will") : t);
/** "Offline: 7 photos waiting..." with the live count (each language's label carries one number) */
const offlineText = (lang: ReportLang, n: number) => one(lang, n, REPORT_LABELS[lang].offline.replace(/\d+/, String(n)));
/** The sync's photos, newest first (the grid's order) */
const NEWEST = [...SITE_PHOTOS].reverse();
const ADDED_KINDS: readonly SitePhotoKind[] = ["plaster", "frame", "conduit"];
/** The grid shows six tiles: the newest five and "+N more" */
const TILES = 6;

export const SITE_REPORT_DEFAULT: SiteReportState = {
  lang: "en",
  online: false,
  waiting: SITE_REPORT.photos.waiting,
  sending: 0,
  run: 0,
  syncAt: 0,
  labour: SITE_REPORT.labour.rows.map((r) => r.n),
  work: SITE_REPORT.work.map((w) => w.done),
  added: 0,
  bright: false,
  toast: null,
};

export function siteReportReduce(s: SiteReportState, a: SiteReportAction): SiteReportState {
  switch (a.type) {
    case "lang":
      return a.lang === s.lang ? s : { ...s, lang: a.lang, toast: null };
    case "online":
      if (a.on === s.online) return s;
      if (!a.on) return { ...s, online: false, toast: null };
      return s.waiting > 0
        ? { ...s, online: true, sending: s.waiting, waiting: 0, run: s.run + 1, syncAt: s.added, toast: null }
        : { ...s, online: true, sending: 0, toast: null };
    case "labour": {
      const max = P101_ATT.gangs[a.i]?.roster ?? 99;
      const n = Math.max(0, Math.min(max, (s.labour[a.i] ?? 0) + a.d));
      return n === s.labour[a.i] ? s : { ...s, labour: s.labour.map((x, i) => (i === a.i ? n : x)), toast: null };
    }
    case "work": {
      const w = SITE_REPORT.work[a.i];
      const step = w ? STEP[w.unit] : undefined;
      if (!w || !step) return s;
      const n = Math.max(0, Math.min(w.of ?? 999, (s.work[a.i] ?? 0) + a.d * step));
      return n === s.work[a.i] ? s : { ...s, work: s.work.map((x, i) => (i === a.i ? n : x)), toast: null };
    }
    case "photo":
      return {
        ...s,
        added: s.added + 1,
        waiting: s.online ? s.waiting : s.waiting + 1,
        toast: `${s.online ? "Photo sent" : "Photo saved"}: ${TODAY.time}, GPS, ${JITHIN.initials}`,
      };
    case "bright":
      return { ...s, bright: !s.bright, toast: null };
  }
}

/**
 * Camera targets on the 1280 x 760 canvas. Each is its element's data-box rectangle, measured on the screens stage
 * (/dev/proposal-tour?kit=construction&view=screens) on 11 Oct 2026, after the review's layout fixes; `sync` shows once the tablet is online.
 * Measure again after any layout change: the tour aims its camera with these.
 */
export const SITE_REPORT_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  lang: { x: 764, y: 16, w: 234, h: 56 },
  banner: { x: 224, y: 84, w: 1040, h: 64 },
  sync: { x: 762, y: 101, w: 260, h: 31 },
  toggle: { x: 1036, y: 88, w: 224, h: 56 },
  weather: { x: 224, y: 160, w: 312, h: 108 },
  labour: { x: 224, y: 280, w: 312, h: 400 },
  work: { x: 548, y: 160, w: 404, h: 368 },
  "w-0": { x: 566, y: 223, w: 368, h: 72 },
  tiles: { x: 548, y: 540, w: 404, h: 140 },
  photos: { x: 964, y: 392, w: 300, h: 288 },
  addPhoto: { x: 982, y: 608, w: 264, h: 56 },
  send: { x: 572, y: 692, w: 344, h: 56 },
};

/* ———————————————— site report: pieces ———————————————— */

/** Where the sync stands: from the reducer in the viewer, from `cue.k.sync` in the tour */
type Sync = { online: boolean; touring: boolean; k: number; n: number; sentNow: number; waiting: number; run: boolean; done: boolean };

function syncOf(s: SiteReportState, k: number | undefined): Sync {
  if (k !== undefined) {
    const n = SITE_REPORT.photos.waiting;
    const kk = clamp01(k);
    const sentNow = Math.round(n * kk);
    return { online: kk > 0, touring: true, k: kk, n, sentNow, waiting: n - sentNow, run: false, done: kk >= 1 };
  }
  return { online: s.online, touring: false, k: 1, n: s.online ? s.sending : 0, sentNow: s.online ? s.sending : 0, waiting: s.waiting, run: s.online && s.sending > 0, done: true };
}

function SyncBanner({ s, sync, total, on, cue }: { s: SiteReportState; sync: Sync; total: number; on?: (a: SiteReportAction) => void; cue?: ScreenProps["cue"] }) {
  const W = REPORT_WORDS[s.lang];
  // keyed, so the same two buttons stay in the page (and keep the keyboard's focus) when the banner's other parts change
  const toggle = (
    <span key="toggle" className={st.netSwitch} data-box="toggle" role={on ? "radiogroup" : undefined} aria-label={on ? "Network" : undefined} style={ringFor(cue, "toggle")}>
      {[
        { id: false, label: W.offline, icon: WifiOff },
        { id: true, label: W.online, icon: Wifi },
      ].map((o, i) => {
        const I = o.icon;
        const chosen = sync.online === o.id;
        return on ? (
          <button
            key={String(o.id)}
            type="button"
            role="radio"
            aria-checked={chosen}
            tabIndex={chosen ? 0 : -1}
            className={cx(st.netItem, chosen && st.netOn)}
            onClick={() => on({ type: "online", on: o.id })}
            onKeyDown={arrows(NET, i, (id) => on({ type: "online", on: id }))}
            lang={s.lang}
          >
            <I aria-hidden strokeWidth={2.1} />
            {o.label}
          </button>
        ) : (
          <span key={String(o.id)} className={cx(st.netItem, chosen && st.netOn)} lang={s.lang}>
            <I aria-hidden strokeWidth={2.1} />
            {o.label}
          </span>
        );
      })}
    </span>
  );
  if (!sync.online) {
    const first = s.run === 0;
    return (
      <div className={cx(st.banner, st.bannerOff)} data-box="banner" role="status" style={ringFor(cue, "banner")}>
        <Fragment key="off">
          <span className={cx(st.bannerIcon, toneClass("amber"))} aria-hidden>
            <WifiOff strokeWidth={2.1} />
          </span>
          <span className={st.bannerText} lang={s.lang}>
            <b>{sync.waiting > 0 ? offlineText(s.lang, sync.waiting) : W.offlineNone}</b>
            <span>{first ? fill(W.noNetwork, { at: SITE_NETWORK.lostAt }) : W.waitHere}</span>
          </span>
        </Fragment>
        {toggle}
      </div>
    );
  }
  // online: the bar fills as each photo lands, then "All sent". The viewer plays it once in CSS (the banner's parts are
  // keyed by the run, so each sync starts them afresh; the banner itself takes its run class anew each time it comes
  // back from offline); print and reduced motion show the end; the tour sets it with k.
  const before = total - sync.n;
  const counts = Array.from({ length: sync.n + 1 }, (_, i) => fill(W.ofPhotos, { n: before + i, of: total }));
  const title = [one(s.lang, sync.n, fill(W.sending, { n: sync.n })), fill(W.allSent, { at: SITE_REPORT.syncedAt })];
  const blue = sync.touring && !sync.done;
  return (
    <div className={cx(st.banner, st.bannerOn, sync.run && st.bannerRun, blue && st.bannerBlue)} data-box="banner" role="status" style={ringFor(cue, "banner")}>
      <Fragment key={`run${s.run}`}>
        <span className={cx(st.bannerIcon, toneClass(blue ? "blue" : "green"))} aria-hidden>
          {sync.run ? (
            <>
              <span className={cx(st.iconSwap, st.flipOut, toneClass("blue"))} style={{ "--f": 1, "--n": 1 } as CSSProperties}>
                <CloudUpload strokeWidth={2.1} />
              </span>
              <span className={cx(st.iconSwap, st.flipIn)} style={{ "--f": 1, "--n": 1 } as CSSProperties}>
                <CircleCheck strokeWidth={2.1} />
              </span>
            </>
          ) : blue ? (
            <CloudUpload strokeWidth={2.1} />
          ) : (
            <CircleCheck strokeWidth={2.1} />
          )}
        </span>
        <span className={st.bannerText} lang={s.lang}>
          {sync.touring ? <b>{sync.done ? title[1] : title[0]}</b> : <Steps className={st.bannerTitle} items={sync.n > 0 ? title : [title[1]]} run={sync.run} />}
          <span>{W.backOnline}</span>
        </span>
        <span className={st.syncBox} data-box="sync" style={ringFor(cue, "sync")}>
          <span className={st.syncTrack} role="img" aria-label={fill(REPORT_WORDS.en.ofPhotos, { n: before + sync.sentNow, of: total })}>
            <i className={cx(st.syncFill, sync.run && st.syncRun, blue && st.syncBlue)} style={{ width: `${((sync.touring ? sync.k : 1) * 100).toFixed(1)}%` }} />
          </span>
          <span className={st.syncCount} lang={s.lang}>
            {sync.touring ? fill(W.ofPhotos, { n: before + sync.sentNow, of: total }) : <Steps items={counts} run={sync.run} />}
          </span>
        </span>
      </Fragment>
      {toggle}
    </div>
  );
}

/** A fact tile: an icon and a label, then the figure or value and a line or two under it */
function Fact({ id, icon: I, tone, label, lang, right, children, p, at, cue, className }: { id: string; icon: LucideIcon; tone: Tone; label: string; lang: ReportLang; right?: ReactNode; children: ReactNode; p: number; at: number; cue?: ScreenProps["cue"]; className?: string }) {
  return (
    <section className={cx(kitStyles.card, st.fact, className)} data-box={id} style={{ ...rise(p, at), ...ringFor(cue, id) }}>
      <span className={st.factHead}>
        <span className={cx(st.factIcon, toneClass(tone))} aria-hidden>
          <I strokeWidth={2} />
        </span>
        <span className={st.factLabel} lang={lang}>
          {label}
        </span>
        {right && (
          <span className={st.factRight} lang={lang}>
            {right}
          </span>
        )}
      </span>
      {children}
    </section>
  );
}

/** The weather tile: the sky as typed at 8:00 am, and the site's working day with the rain the note expects */
function WeatherTile({ s, p, cue }: { s: SiteReportState; p: number; cue?: ScreenProps["cue"] }) {
  const L = REPORT_LABELS[s.lang];
  const W = REPORT_WORDS[s.lang];
  const w = SITE_REPORT.weather;
  const [from, to] = (HOURS.sites.match(/\d{1,2}:\d{2} [ap]m/g) ?? ["8:00 am", "5:30 pm"]).map(minsOf);
  const rain = minsOf(w.note.match(/after (.+)$/)?.[1] ?? "");
  const at = (m: number) => `${((clamp01((m - from) / (to - from)) * 100) as number).toFixed(1)}%`;
  return (
    <Fact id="weather" icon={Cloud} tone="blue" label={L.weather} lang={s.lang} right={fill(W.typed, { at: w.at })} p={p} at={0.02} cue={cue} className={st.weather}>
      <span className={st.wxRow}>
        <b className={st.factValue}>
          {w.sky}, {w.tempC}°C
        </b>
        {rain > 0 && (
          <span className={st.wxNote}>
            <CloudRain aria-hidden strokeWidth={2} />
            {w.note}
          </span>
        )}
      </span>
      {/* the site's day: its hours at the bar's two ends, and the time now under its own marker (alone on that line,
          so it never runs into the start or the end, whatever the time) */}
      <span className={st.wxDay} role="img" aria-label={`Site hours ${clock(from)} to ${clock(to)}, now ${TODAY.time}${rain ? `, ${low(w.note)}` : ""}`}>
        <span aria-hidden>{clock(from)}</span>
        <span className={st.wxBar} aria-hidden>
          <i className={st.wxPast} style={{ width: at(TODAY.now) }} />
          {rain > 0 && <i className={st.wxRain} style={{ left: at(rain), right: 0 }} />}
          <i className={st.wxNow} style={{ left: at(TODAY.now) }} />
          <b className={st.wxNowLabel} style={{ left: at(TODAY.now) }}>
            {TODAY.time}
          </b>
        </span>
        <span aria-hidden>{clock(to)}</span>
      </span>
    </Fact>
  );
}

function LabourCard({ s, on, p, cue }: { s: SiteReportState; on?: (a: SiteReportAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const L = REPORT_LABELS[s.lang];
  const W = REPORT_WORDS[s.lang];
  const total = sum(s.labour);
  const changed = total !== SITE_REPORT.labour.total;
  return (
    <section className={cx(kitStyles.card, st.labour)} data-box="labour" style={{ ...rise(p, 0.1), ...ringFor(cue, "labour") }}>
      <div className={st.labHead}>
        <p className={st.cardTitle} lang={s.lang}>
          {L.labour}
        </p>
        <span className={st.bigNum}>
          {countUp(total, p)}
          <small lang={s.lang}>{W.onSite}</small>
        </span>
        <span className={cx(st.cardSub, changed && st.cardSubWarn)} lang={s.lang}>
          {changed ? fill(W.changed, { n: SITE_REPORT.labour.total }) : fill(W.fromAttendance, { at: P101_ATT.at })}
        </span>
      </div>
      <ul className={st.labRows}>
        {SITE_REPORT.labour.rows.map((r, i) => {
          const g = P101_ATT.gangs[i];
          const n = s.labour[i] ?? r.n;
          return (
            <li key={r.label} className={st.labRow} data-box={`l-${i}`}>
              <span className={st.rowText} lang={s.lang}>
                <b>{W.gangs[r.label] ?? r.label}</b>
                <span>{g?.lead ? fill(W.gangOf, { who: g.lead }) : W.ownWorkers}</span>
              </span>
              <Stepper
                slim
                value={n}
                name={r.label.toLowerCase()}
                atMin={n <= 0}
                atMax={g ? n >= g.roster : false}
                onDec={on ? () => on({ type: "labour", i, d: -1 }) : undefined}
                onInc={on ? () => on({ type: "labour", i, d: 1 }) : undefined}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function WorkCard({ s, on, p, cue }: { s: SiteReportState; on?: (a: SiteReportAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const L = REPORT_LABELS[s.lang];
  const W = REPORT_WORDS[s.lang];
  const grow = easeOutCubic(span(p, 0.15, 0.9));
  return (
    <section className={cx(kitStyles.card, st.work)} data-box="work" style={{ ...rise(p, 0.13), ...ringFor(cue, "work") }}>
      <div className={st.cardHead}>
        <span>
          <p className={st.cardTitle} lang={s.lang}>
            {L.work}
          </p>
          <span className={st.cardSub} lang={s.lang}>
            {fill(W.workSub, { n: SITE_REPORT.work.length })}
          </span>
        </span>
      </div>
      <ul className={st.workRows}>
        {SITE_REPORT.work.map((w, i) => {
          const n = s.work[i] ?? w.done;
          const step = STEP[w.unit];
          const frac = w.of ? n / w.of : undefined;
          const isDays = w.unit === "days";
          const unit = W.units[w.unit] ?? w.unit;
          return (
            <li key={w.label} className={st.workRow} data-box={`w-${i}`} style={ringFor(cue, `w-${i}`)}>
              <span className={st.workText}>
                <b>{tidy(w.label)}</b>
                <span className={st.workMeta} lang={s.lang}>
                  {isDays ? (
                    fill(W.dayOf, { n, of: w.of ?? n })
                  ) : w.of ? (
                    <>
                      {n} / {w.of} {unit} · <b>{fill(W.pctDone, { n: Math.round((frac ?? 0) * 100) })}</b>
                    </>
                  ) : (
                    fill(W.today, { n: `${n} ${unit}` })
                  )}
                </span>
                {isDays && w.of ? (
                  <span className={st.days} aria-hidden>
                    {Array.from({ length: w.of }, (_, d) => (
                      <i key={d} className={cx(d < n && st.dayOn, d === n - 1 && st.dayNow)} />
                    ))}
                  </span>
                ) : frac !== undefined ? (
                  <Progress value={frac * grow} h={8} tone={frac >= 1 ? "green" : "blue"} style={{ width: "100%" }} />
                ) : null}
              </span>
              {step ? (
                <Stepper
                  value={n}
                  unit={unit}
                  lang={s.lang}
                  name={w.label}
                  atMin={n <= 0}
                  atMax={w.of !== undefined && n >= w.of}
                  onDec={on ? () => on({ type: "work", i, d: -1 }) : undefined}
                  onInc={on ? () => on({ type: "work", i, d: 1 }) : undefined}
                />
              ) : (
                <span className={st.fixed}>
                  <b>{w.of ? w.of - n : 0}</b>
                  <small lang={s.lang}>{W.daysLeft}</small>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function PhotosCard({ s, on, p, cue, sync, total }: { s: SiteReportState; on?: (a: SiteReportAction) => void; p: number; cue?: ScreenProps["cue"]; sync: Sync; total: number }) {
  const L = REPORT_LABELS[s.lang];
  const W = REPORT_WORDS[s.lang];
  const added = Array.from({ length: s.added }, (_, i) => ({ id: `NEW-${i + 1}`, at: TODAY.time, what: "New photo", kind: ADDED_KINDS[i % ADDED_KINDS.length], alt: i % 2 })).reverse();
  const all = [...added, ...NEWEST.map((x, i) => ({ ...x, alt: i % 2 }))];
  const more = total > TILES ? total - (TILES - 1) : 0;
  const shown = all.slice(0, more ? TILES - 1 : TILES);
  /** where the last sync's photos sit in the newest-first list (photos added online since then sit before them) */
  const runFrom = s.added - s.syncAt;
  const lines = Array.from({ length: sync.n + 1 }, (_, k) =>
    k < sync.n ? `${fill(W.waiting, { n: sync.n - k })} · ${fill(W.sent, { n: total - sync.n + k })}` : fill(W.allPhotosSent, { n: total }),
  );
  return (
    <section className={cx(kitStyles.card, st.photos)} data-box="photos" style={{ ...rise(p, 0.22), ...ringFor(cue, "photos") }}>
      <div className={st.cardHead}>
        <span>
          <p className={st.cardTitle} lang={s.lang}>
            {L.photos}
          </p>
          <span className={st.cardSub} lang={s.lang}>
            {fill(W.photosSub, { who: JITHIN.initials })}
          </span>
        </span>
        <span className={st.bigNum}>{countUp(total, p)}</span>
      </div>
      <div className={st.grid} key={`g${s.run}`}>
        {shown.map((ph, i) => {
          let state: "waiting" | "sent" = i < sync.waiting ? "waiting" : "sent";
          let flip: number | undefined;
          if (sync.touring && sync.online) {
            // the oldest waiting photo goes first: newest-first index i lands at step n - i
            state = i < sync.n && sync.n - i > sync.sentNow ? "waiting" : "sent";
          } else if (sync.run && i >= runFrom && i < runFrom + sync.n) flip = sync.n - (i - runFrom);
          return <Photo key={ph.id} kind={ph.kind} alt={ph.alt} at={ph.at} by={JITHIN.initials} label={ph.what} state={state} flip={flip} style={flip ? ({ "--n": sync.n } as CSSProperties) : undefined} />;
        })}
        {more > 0 && (
          <span className={st.more}>
            <b>+{more}</b>
            <span lang={s.lang}>{W.more}</span>
          </span>
        )}
      </div>
      <p className={st.photoLine} lang={s.lang}>
        <span className={cx(st.dot, sync.waiting ? st.dotAmber : st.dotGreen)} aria-hidden />
        {sync.waiting ? (
          <span>
            <b>{fill(W.waiting, { n: sync.waiting })}</b> · {fill(W.sent, { n: total - sync.waiting })}
          </span>
        ) : sync.run ? (
          <Steps items={lines.map((t, k) => (k === sync.n ? <b key={k}>{t}</b> : t))} run />
        ) : (
          <b>{fill(W.allPhotosSent, { n: total })}</b>
        )}
      </p>
      <Tap className={st.addPhoto} onClick={on ? () => on({ type: "photo" }) : undefined} box="addPhoto" style={ringFor(cue, "addPhoto")} lang={s.lang}>
        <Camera aria-hidden strokeWidth={2} />
        <span>{L.addPhoto}</span>
      </Tap>
    </section>
  );
}

/* ———————————————— site report: the page ———————————————— */

export function SiteReportPage({ p = 1, s = SITE_REPORT_DEFAULT, on, cue }: ScreenProps<SiteReportState, SiteReportAction>) {
  const L = REPORT_LABELS[s.lang];
  const W = REPORT_WORDS[s.lang];
  const sync = syncOf(s, cue?.k?.sync);
  const total = SITE_REPORT.photos.total + s.added;
  const toCheck = SLIP_LANGS.find((l) => l.id === s.lang)?.toCheck;
  const visitor = SITE_REPORT.visitors[0];
  const [vName, vRole] = visitor.who.replace(")", "").split(" (");
  const mIn = SITE_REPORT.materialsIn[0];
  const mUsed = SITE_REPORT.materialsUsed[0];
  const mach = SITE_REPORT.machines[0];
  const [grn, grnAt] = mIn.ref.split(", ");
  const hoursUnit = W.hours.replace("{n}", "").trim();
  const actions = (
    <span className={st.topActions}>
      {/* Malayalam and Hindi labels (REPORT_LABELS, REPORT_WORDS in data.ts): a native speaker must check them before launch */}
      <span className={cx(st.checkNote, !toCheck && st.checkNoteOff)} aria-hidden={!toCheck}>
        <Chip tone="amber">Translation to be checked</Chip>
      </span>
      <span className={st.langs} data-box="lang" role={on ? "radiogroup" : undefined} aria-label={on ? "Language" : undefined} style={ringFor(cue, "lang")}>
        {LANGS.map((id, i) =>
          on ? (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={s.lang === id}
              tabIndex={s.lang === id ? 0 : -1}
              className={cx(st.lang, s.lang === id && st.langOn)}
              onClick={() => on({ type: "lang", lang: id })}
              onKeyDown={arrows(LANGS, i, (lang) => on({ type: "lang", lang }))}
              lang={id}
            >
              {LANG_LABEL(id)}
            </button>
          ) : (
            <span key={id} className={cx(st.lang, s.lang === id && st.langOn)} lang={id}>
              {LANG_LABEL(id)}
            </span>
          ),
        )}
      </span>
      <BrightSwitch bright={s.bright} onToggle={on ? () => on({ type: "bright" }) : undefined} label={W.bright} />
    </span>
  );
  return (
    <>
      <TopBar kicker={`${P101.id} · ${P101.name} · ${SITE_REPORT.date} · ${SITE_REPORT.status.toLowerCase()}`} title="Daily site report" user={JITHIN.name} search={null} newLabel={null} actions={actions} />
      <Page>
        <div className={cx(st.report, s.bright && st.bright)} data-box="page">
          <SyncBanner s={s} sync={sync} total={total} on={on} cue={cue} />

          {/* the report's sections in the order of a daily log: weather, labour, work done, materials, machines,
              hindrances, visitors, photos (column by column) */}
          <div className={st.main}>
            <div className={st.col}>
              <WeatherTile s={s} p={p} cue={cue} />
              <LabourCard s={s} on={on} p={p} cue={cue} />
            </div>
            <div className={st.col}>
              <WorkCard s={s} on={on} p={p} cue={cue} />
              <div className={st.pair} data-box="tiles" style={ringFor(cue, "tiles")}>
                <Fact id="materials" icon={Package} tone="amber" label={L.materials} lang={s.lang} p={p} at={0.16} cue={cue}>
                  <span className={st.figure}>
                    {countUp(mIn.qty, p)}
                    <small>{mIn.unit}</small>
                  </span>
                  <span className={st.factSub} lang={s.lang}>
                    <b>{fill(W.inToday, { n: mIn.item })}</b> · {grn}, {nb(grnAt)}
                  </span>
                  <span className={st.factSub} lang={s.lang}>
                    {fill(W.usedToday, { n: `${mUsed.qty} ${mUsed.unit}` })}
                  </span>
                </Fact>
                <Fact id="machines" icon={Truck} tone="slate" label={L.machines} lang={s.lang} p={p} at={0.18} cue={cue}>
                  <span className={st.figure}>
                    {mach.hours}
                    <small lang={s.lang}>{hoursUnit}</small>
                  </span>
                  <span className={st.factSub}>
                    <b>{mach.name}</b>
                  </span>
                  <span className={st.factSub} lang={s.lang}>
                    {W.fromLog}
                  </span>
                </Fact>
              </div>
            </div>
            <div className={st.col}>
              <Fact id="hindrances" icon={Ban} tone="green" label={L.hindrances} lang={s.lang} p={p} at={0.2} cue={cue}>
                <span className={st.factValue}>
                  <i className={cx(st.dot, st.dotGreen)} aria-hidden />
                  {SITE_REPORT.hindrances.today}
                </span>
                <span className={st.factSub} lang={s.lang}>
                  {fill(W.yesterday, { what: low(SITE_REPORT.hindrances.yesterday) })}
                </span>
              </Fact>
              <Fact id="visitors" icon={UserRound} tone="slate" label={L.visitors} lang={s.lang} p={p} at={0.21} cue={cue}>
                <span className={st.factValue}>
                  <Avatar name={vName} size={22} />
                  {vName}
                </span>
                <span className={st.factSub}>
                  {cap(vRole)} · {visitor.at}
                </span>
              </Fact>
              <PhotosCard s={s} on={on} p={p} cue={cue} sync={sync} total={total} />
            </div>
          </div>

          <div className={st.foot}>
            {/* what just happened sits in the saved line's place: it covers nothing and stays until the next tap */}
            {s.toast ? (
              <span className={st.footToast} key={s.added}>
                <Toast inline>
                  <CircleCheck aria-hidden strokeWidth={2} />
                  {s.toast}
                </Toast>
              </span>
            ) : (
              <span className={st.footSide} lang={s.lang}>
                {sync.online && sync.done ? <CircleCheck aria-hidden strokeWidth={2} /> : <Save aria-hidden strokeWidth={2} />}
                {sync.online && sync.done ? fill(W.sentAt, { at: SITE_REPORT.syncedAt }) : fill(W.saved, { at: TODAY.time })}
              </span>
            )}
            <span className={st.send} data-box="send" aria-disabled="true" style={ringFor(cue, "send")} lang={s.lang}>
              <Lock aria-hidden strokeWidth={2.2} />
              <span className={st.sendText}>
                <span>{L.send}</span>
                <small>{fill(W.after, { at: SITE_REPORT.sendAfter })}</small>
              </span>
            </span>
            <span className={cx(st.footSide, st.footRight)} lang={s.lang}>
              <Avatar name={P101.pm} size={26} />
              {fill(W.approves, { who: P101.pm })}
            </span>
          </div>
        </div>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 14. Quality, safety and drawings ═══════════════════════════════ */

export type QualityTab = "quality" | "safety" | "drawings" | "snags";
export type SnagFilter = "open" | "closed" | "all";
export type QualityState = {
  tab: QualityTab;
  /** open checks ticked in this visit, each with a photo */
  ticked: readonly string[];
  /** open checks turned into RFI drafts, in the order drafted (RFI-015, RFI-016) */
  rfis: readonly string[];
  /** the revision chip on STR-204 */
  rev: "B" | "C";
  /** the snag pin tapped on P-103's plan */
  pin: string | null;
  /** the snag list's chips */
  snags: SnagFilter;
  /** IN-0331 sent to the PM, the screen's one main action (once both open checks pass) */
  sent: boolean;
  /** the "Bright light" switch */
  bright: boolean;
  toast: string | null;
};
export type QualityAction =
  | { type: "tab"; tab: QualityTab }
  | { type: "tick"; id: string }
  | { type: "rfi"; id: string }
  | { type: "rev"; rev: "B" | "C" }
  | { type: "pin"; id: string }
  | { type: "snags"; filter: SnagFilter }
  | { type: "send" }
  | { type: "bright" };

const P102 = PROJECTS["P-102"];
const P103 = PROJECTS["P-103"];
const GOPIKA = STAFF.gopika;
const OPEN_CHECKS = INSPECTION.checks.filter((c) => c.state === "open");
/** The next RFI numbers after the last one raised (RFI-014 → RFI-015, RFI-016) */
const LAST_RFI = Math.max(...RFIS.map((r) => Number(r.id.slice(4))));
const rfiId = (i: number) => `RFI-${String(LAST_RFI + 1 + i).padStart(3, "0")}`;
const OPEN_SNAGS = SNAGS.filter((x) => x.open);
const CLOSED_SNAGS = SNAGS.filter((x) => !x.open);
/** When the inspection was called (AR-24's run today): the open checks' photos carry this time */
const CALLED_AT = RULES.find((r) => r.id === "AR-24")?.lastRun ?? TODAY.time;
/** A check's place in words: a grid ("grid C/4") or a named part ("the east cantilever") */
const isGrid = (g: string) => /^[A-Z]\/\d+$/.test(g);
const placeOf = (g: string) => (isGrid(g) ? `grid ${g}` : `the ${low(g)}`);
const tagOf = (g: string) => (isGrid(g) ? `Grid ${g}` : g);

export const QUALITY_DEFAULT: QualityState = {
  tab: "quality",
  ticked: [],
  rfis: [],
  rev: DRAWINGS.current.rev as "C",
  pin: OPEN_SNAGS[0]?.id ?? null,
  snags: "open",
  sent: false,
  bright: false,
  toast: null,
};

export function qualityReduce(s: QualityState, a: QualityAction): QualityState {
  switch (a.type) {
    case "tab":
      return a.tab === s.tab ? s : { ...s, tab: a.tab, toast: null };
    case "tick": {
      const c = OPEN_CHECKS.find((x) => x.id === a.id);
      if (!c || s.sent) return s;
      if (s.ticked.includes(a.id)) return { ...s, ticked: s.ticked.filter((x) => x !== a.id), toast: null };
      const ticked = [...s.ticked, a.id];
      const dropped = s.rfis.includes(a.id);
      const cleared = ticked.length === OPEN_CHECKS.length;
      // the dock shows it in a narrow place: the check's place stands for its name, and the hold card says the rest
      const place = tagOf(c.grid ?? c.label);
      return {
        ...s,
        ticked,
        rfis: dropped ? s.rfis.filter((x) => x !== a.id) : s.rfis,
        toast: cleared ? INSPECTION.cleared.split(" · ")[0] : `${place}: passed, ${dropped ? "RFI draft dropped" : "photo added"}`,
      };
    }
    case "rfi":
      if (s.rfis.includes(a.id) || s.ticked.includes(a.id) || !OPEN_CHECKS.some((c) => c.id === a.id)) return s;
      return { ...s, rfis: [...s.rfis, a.id], toast: `${rfiId(s.rfis.length)} drafted for ${P102.pm} to send` };
    case "rev":
      return a.rev === s.rev ? s : { ...s, rev: a.rev, toast: null };
    case "pin":
      return a.id === s.pin ? s : { ...s, pin: a.id, toast: null };
    case "snags":
      return a.filter === s.snags ? s : { ...s, snags: a.filter, toast: null };
    case "send":
      if (s.sent || s.ticked.length < OPEN_CHECKS.length) return s;
      return { ...s, sent: true, toast: `${INSPECTION.id} sent to ${P102.pm} with ${s.ticked.length} new photos` };
    case "bright":
      return { ...s, bright: !s.bright, toast: null };
  }
}

/** Camera targets on the 1280 x 760 canvas, each tab's own: every data-box rectangle, measured on the screens stage on 11 Oct 2026 */
export const QUALITY_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  tabs: { x: 224, y: 84, w: 1040, h: 64 },
  /** Quality */
  checklist: { x: 224, y: 160, w: 628, h: 520 },
  "c-c06": { x: 242, y: 272, w: 592, h: 81 },
  "c-c07": { x: 242, y: 361, w: 592, h: 81 },
  "tick-c06": { x: 762, y: 285, w: 64, h: 56 },
  hold: { x: 864, y: 160, w: 400, h: 220 },
  register: { x: 864, y: 392, w: 400, h: 288 },
  safetyToday: { x: 224, y: 692, w: 310, h: 56 },
  send: { x: 572, y: 692, w: 344, h: 56 },
  /** Safety */
  toolbox: { x: 224, y: 160, w: 514, h: 256 },
  permit: { x: 750, y: 160, w: 514, h: 256 },
  nearMiss: { x: 224, y: 428, w: 1040, h: 320 },
  /** Drawings and RFIs */
  drawing: { x: 224, y: 160, w: 628, h: 588 },
  revs: { x: 660, y: 176, w: 174, h: 56 },
  rfiPin: { x: 436, y: 430, w: 104, h: 52 },
  drawings: { x: 864, y: 160, w: 400, h: 151 },
  rfis: { x: 864, y: 323, w: 400, h: 425 },
  /** Snags */
  plan: { x: 224, y: 160, w: 628, h: 588 },
  snag: { x: 864, y: 160, w: 400, h: 146 },
  openSnags: { x: 864, y: 318, w: 400, h: 430 },
};

/* ———————————————— quality: pieces ———————————————— */

const TAB_ICON: Record<QualityTab, LucideIcon> = { quality: ShieldCheck, safety: HardHat, drawings: Layers, snags: MapPin };
const TAB_IDS = Object.keys(TAB_ICON) as QualityTab[];

function BigTabs({ s, on, open, cue }: { s: QualityState; on?: (a: QualityAction) => void; open: number; cue?: ScreenProps["cue"] }) {
  const items: { id: QualityTab; label: string; n?: number; tone?: Tone; ok?: boolean }[] = [
    { id: "quality", label: "Quality", n: open || undefined, tone: "red", ok: open === 0 },
    { id: "safety", label: "Safety" },
    { id: "drawings", label: "Drawings and RFIs", n: RFIS.filter((r) => r.status === "Open").length + s.rfis.length, tone: "amber" },
    { id: "snags", label: "Snags", n: OPEN_SNAGS.length, tone: "red" },
  ];
  return (
    <div className={st.bigTabs} role={on ? "tablist" : undefined} aria-label={on ? "Sections" : undefined} data-box="tabs" style={ringFor(cue, "tabs")}>
      {items.map((t, i) => {
        const I = TAB_ICON[t.id];
        const chosen = s.tab === t.id;
        const body = (
          <>
            <I aria-hidden strokeWidth={2} />
            {t.label}
            {t.n ? (
              <b className={cx(st.tabCount, toneClass(t.tone ?? "slate"))} aria-label={`${t.n} open`}>
                {t.n}
              </b>
            ) : t.ok ? (
              <b className={cx(st.tabCount, toneClass("green"))} aria-label="All passed">
                <Check aria-hidden strokeWidth={3} />
              </b>
            ) : null}
          </>
        );
        return on ? (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={chosen}
            tabIndex={chosen ? 0 : -1}
            className={cx(st.bigTab, chosen && st.bigTabOn)}
            onClick={() => on({ type: "tab", tab: t.id })}
            onKeyDown={arrows(TAB_IDS, i, (tab) => on({ type: "tab", tab }), true)}
          >
            {body}
          </button>
        ) : (
          <span key={t.id} className={cx(st.bigTab, chosen && st.bigTabOn)}>
            {body}
          </span>
        );
      })}
    </div>
  );
}

const STRIP_KEY: { state: "pass" | "open" | "na"; cls: string; label: string }[] = [
  { state: "pass", cls: st.sPass, label: "passed" },
  { state: "open", cls: st.sOpen, label: "open" },
  { state: "na", cls: st.sNa, label: "not needed" },
];

function CheckStrip({ checks, ticked }: { checks: readonly CheckRow[]; ticked: readonly string[] }) {
  return (
    <span className={st.strip} aria-hidden>
      {checks.map((c) => {
        const state = c.state === "open" && ticked.includes(c.id) ? "pass" : c.state;
        return <i key={c.id} className={STRIP_KEY.find((k) => k.state === state)?.cls} />;
      })}
    </span>
  );
}

function Checklist({ s, on, p, cue }: { s: QualityState; on?: (a: QualityAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const counts = { pass: INSPECTION.counts.pass + s.ticked.length, open: INSPECTION.counts.open - s.ticked.length, na: INSPECTION.counts.na };
  const passed = INSPECTION.checks.filter((c) => c.state === "pass");
  const na = INSPECTION.checks.filter((c) => c.state === "na");
  const half = Math.ceil(passed.length / 2);
  return (
    <section className={cx(kitStyles.card, st.checklist)} data-box="checklist" style={{ ...rise(p, 0.04), ...ringFor(cue, "checklist") }}>
      <div className={st.cardHead}>
        <span>
          <p className={st.cardTitle}>
            {INSPECTION.id} · {INSPECTION.what}
          </p>
          <span className={st.cardSub}>
            {INSPECTION.where} · against {INSPECTION.drawing} · {INSPECTION.by}
          </span>
        </span>
        <Chip tone={counts.open ? "red" : "green"}>{counts.open ? `${counts.open} open` : "All passed"}</Chip>
      </div>
      <div className={st.stripRow} role="img" aria-label={`${INSPECTION.counts.total} checks: ${counts.pass} passed, ${counts.open} open, ${counts.na} not needed`}>
        <CheckStrip checks={INSPECTION.checks} ticked={s.ticked} />
        <span className={st.stripKey} aria-hidden>
          {STRIP_KEY.map((k) => (
            <span key={k.state}>
              <i className={k.cls} />
              <b className={k.state === "open" && counts.open ? st.bad : undefined}>{counts[k.state]}</b> {k.label}
            </span>
          ))}
        </span>
      </div>
      <p className={st.group}>To fix before the pour</p>
      <ul className={st.openList}>
        {OPEN_CHECKS.map((c, i) => {
          const ok = s.ticked.includes(c.id);
          const draft = s.rfis.indexOf(c.id);
          const drafted = draft >= 0;
          return (
            <li key={c.id} className={cx(st.openRow, ok && st.openRowOk)} data-box={`c-${c.id}`} style={ringFor(cue, `c-${c.id}`)}>
              <Photo kind={ok ? "rebarFixed" : "rebarIssue"} alt={i} at={ok ? TODAY.time : CALLED_AT} by={ok ? GOPIKA.initials : STAFF.fasil.initials} label={ok ? `${c.label}, fixed` : c.note ?? c.label} className={st.openPhoto} />
              <span className={st.openText}>
                <b>{c.label}</b>
                <span className={ok ? st.okText : st.bad}>{ok ? `Passed ${TODAY.time} · photo added` : c.note}</span>
                <span className={st.tags}>
                  {c.grid && (
                    <Chip tone="slate" line dot={false} icon={MapPin}>
                      {tagOf(c.grid)}
                    </Chip>
                  )}
                  {drafted && (
                    <Chip tone="amber" icon={FileQuestion}>
                      {rfiId(draft)} draft
                    </Chip>
                  )}
                </span>
              </span>
              {!ok && (
                <Tap className={cx(st.rfiBtn, drafted && st.rfiDone)} onClick={on && !drafted ? () => on({ type: "rfi", id: c.id }) : undefined} label={drafted ? undefined : `Turn into RFI: ${c.label}`}>
                  <FileQuestion aria-hidden strokeWidth={2} />
                  {drafted ? "RFI drafted" : "Turn into RFI"}
                </Tap>
              )}
              <Tap
                className={cx(st.tick, ok && st.tickOn)}
                onClick={on && !s.sent ? () => on({ type: "tick", id: c.id }) : undefined}
                label={ok ? `Untick ${c.label}` : `Tick ${c.label} with a photo`}
                pressed={on ? ok : undefined}
                box={`tick-${c.id}`}
                style={ringFor(cue, `tick-${c.id}`)}
              >
                {ok ? <Check aria-hidden strokeWidth={3} /> : <Camera aria-hidden strokeWidth={2} />}
                <small>{ok ? "Done" : "Tick"}</small>
              </Tap>
            </li>
          );
        })}
      </ul>
      <p className={st.group}>
        Passed earlier: {INSPECTION.counts.pass} · not needed: {INSPECTION.counts.na}
      </p>
      <div className={st.passCols}>
        {[passed.slice(0, half), [...passed.slice(half), ...na]].map((col, j) => (
          <ul key={j} className={st.passList}>
            {col.map((c) => (
              <li key={c.id} className={cx(st.passRow, c.state === "na" && st.naRow)}>
                {c.state === "na" ? <Minus aria-hidden strokeWidth={2.6} /> : <Check aria-hidden strokeWidth={3} />}
                <span>{c.label}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

function HoldCard({ s, p, cue }: { s: QualityState; p: number; cue?: ScreenProps["cue"] }) {
  const open = OPEN_CHECKS.filter((c) => !s.ticked.includes(c.id));
  const cleared = open.length === 0;
  const pour = INSPECTION.pour;
  const [clearedTitle, ...clearedRest] = INSPECTION.cleared.split(" · ");
  return (
    <section className={cx(kitStyles.card, st.hold, cleared ? st.holdOk : st.holdWait)} data-box="hold" role="status" style={{ ...rise(p, 0.08), ...ringFor(cue, "hold") }}>
      <div className={st.holdHead}>
        <span className={cx(st.holdIcon, toneClass(cleared ? "green" : "red"))} aria-hidden>
          {cleared ? <CircleCheck strokeWidth={2.1} /> : <Hand strokeWidth={2.1} />}
        </span>
        {cleared ? (
          <span className={st.holdText}>
            <b>{clearedTitle}</b>
            <span>{cap(clearedRest.join(" · "))}</span>
          </span>
        ) : (
          <span className={st.holdText}>
            <b>{INSPECTION.hold}</b>
            <span>
              {open.length} open {open.length === 1 ? "check" : "checks"} must pass first: {open.map((c) => placeOf(c.grid ?? c.label)).join(" and ")}
            </span>
          </span>
        )}
      </div>
      <dl className={st.pourFacts}>
        <div>
          <dt>Pour</dt>
          <dd>{pour.when}</dd>
        </div>
        <div>
          <dt>Concrete</dt>
          <dd>
            {pour.mix}, {pour.m3} m³
          </dd>
        </div>
        <div>
          <dt>Trucks</dt>
          <dd>
            {pour.trucks} × {pour.perTruck} m³
          </dd>
        </div>
        <div>
          <dt>Pump</dt>
          <dd>{pour.pump}</dd>
        </div>
      </dl>
    </section>
  );
}

/** The digits in one of data.ts's own names: the age in days of a cube test ("cubes28", "d28") */
const daysIn = (key: string) => Number(key.replace(/\D/g, ""));
/** The last pour's cube tests on the register, youngest first */
const CUBE_TESTS = [
  { days: daysIn("cubes7" satisfies keyof typeof POUR_REGISTER), ...POUR_REGISTER.cubes7 },
  { days: daysIn("cubes28" satisfies keyof typeof POUR_REGISTER), ...POUR_REGISTER.cubes28 },
];
/** This pour's cubes by the age they are tested at: "6 for 7 days, 6 for 28" */
const CUBES_TO_CAST = (["d7", "d28"] as const).map((k, i) => `${INSPECTION.cubes[k]} for ${daysIn(k)}${i ? "" : " days"}`).join(", ");

function RegisterCard({ p, cue }: { p: number; cue?: ScreenProps["cue"] }) {
  const r = POUR_REGISTER;
  const c = INSPECTION.cubes;
  return (
    <Card title="Pour register" sub={`${P102.id} · every pour and its cube tests`} id="register" className={st.register} style={{ ...rise(p, 0.11), ...ringFor(cue, "register") }}>
      <ul className={st.regList}>
        <li>
          <span className={st.regText}>
            <b>Last pour</b>
            {r.last.date} · {r.last.where}
          </span>
          <b className={st.regFig}>
            {r.last.m3} m³ <small>{r.last.mix}</small>
          </b>
        </li>
        {CUBE_TESTS.map((t) => (
          <li key={t.days}>
            <span className={st.regText}>
              <b>{t.days}-day cubes</b>
              {"avg" in t ? `Tested ${t.date}, average` : `Last pour's, tested ${t.date}`}
            </span>
            {"avg" in t ? (
              <b className={st.regFig}>
                {t.avg} <small>{t.unit}</small>
              </b>
            ) : (
              <Chip tone="amber">{t.note}</Chip>
            )}
          </li>
        ))}
        <li>
          <span className={st.regText}>
            <b>This pour&apos;s cubes</b>
            To cast {INSPECTION.pour.when.split(",")[0]}: {CUBES_TO_CAST}
          </span>
          <b className={st.regFig}>{c.total}</b>
        </li>
      </ul>
    </Card>
  );
}

const PTW_FROM = minsOf(SAFETY.permit.from);
const PTW_TO = minsOf(SAFETY.permit.to);
const PTW_LEFT = PTW_TO - TODAY.now;
const leftText = (m: number) => `${Math.floor(m / 60)} h ${m % 60} min`;

/** The quality tab's foot: safety today (opens the Safety tab), the one main action, and who gets it */
function QualityDock({ s, on, cue }: { s: QualityState; on?: (a: QualityAction) => void; cue?: ScreenProps["cue"] }) {
  const t = SAFETY.toolbox;
  const ready = s.ticked.length === OPEN_CHECKS.length;
  const left = OPEN_CHECKS.length - s.ticked.length;
  return (
    <div className={st.dock}>
      <Tap className={st.safetyLink} onClick={on ? () => on({ type: "tab", tab: "safety" }) : undefined} label={on ? "Open Safety" : undefined} box="safetyToday" style={ringFor(cue, "safetyToday")}>
        <span className={cx(st.safetyIcon, toneClass("green"))} aria-hidden>
          <HardHat strokeWidth={2} />
        </span>
        <span className={st.safetyText}>
          <span>
            <b>Safety today</b> · Talk {t.attended} of {t.of}
          </span>
          <span>
            {SAFETY.permit.id} until {nb(SAFETY.permit.to)} · {SAFETY.nearMiss.id} {low(SAFETY.nearMiss.status)}
          </span>
        </span>
      </Tap>
      {s.sent ? (
        <span className={cx(st.send, st.sendDone)} data-box="send" style={ringFor(cue, "send")}>
          <CircleCheck aria-hidden strokeWidth={2.2} />
          <span>
            Sent to {P102.pm} {TODAY.time}
          </span>
        </span>
      ) : ready ? (
        <Tap className={cx(st.send, st.sendOn)} onClick={on ? () => on({ type: "send" }) : undefined} box="send" style={ringFor(cue, "send")}>
          <Send aria-hidden strokeWidth={2.2} />
          <span>
            Send {INSPECTION.id} to {P102.pm}
          </span>
        </Tap>
      ) : (
        <span className={st.send} data-box="send" aria-disabled="true" style={ringFor(cue, "send")}>
          <Lock aria-hidden strokeWidth={2.2} />
          <span className={st.sendText}>
            <span>
              Send {INSPECTION.id} to {P102.pm}
            </span>
            <small>
              after {left} open {left === 1 ? "check passes" : "checks pass"}
            </small>
          </span>
        </span>
      )}
      {/* what just happened sits in the last place: it covers nothing and stays until the next tap */}
      {s.toast ? (
        <span className={cx(st.footToast, st.footRight)} key={`${s.ticked.length}${s.rfis.length}${s.sent}`}>
          <Toast inline>
            <CircleCheck aria-hidden strokeWidth={2} />
            {s.toast}
          </Toast>
        </span>
      ) : (
        <span className={cx(st.footSide, st.footRight)}>
          <Avatar name={P102.pm} size={26} />
          {P102.pm} gets the checklist and its photos
        </span>
      )}
    </div>
  );
}

/* ———————————————— quality: the safety tab ———————————————— */

function SafetyTab({ p, cue }: { p: number; cue?: ScreenProps["cue"] }) {
  const t = SAFETY.toolbox;
  const nm = SAFETY.nearMiss;
  const pt = SAFETY.permit;
  const now = clamp01((TODAY.now - PTW_FROM) / (PTW_TO - PTW_FROM));
  const [nmDay, nmTime] = nm.when.split(", ");
  const fixDay = nm.fix.match(/(Mon|Tue|Wed|Thu|Fri|Sat|Sun) \d+ \w+$/)?.[0] ?? "";
  const people = countUp(t.attended, p);
  return (
    <div className={st.safety}>
      <Card title="Toolbox talk" sub={`Today ${t.at} · ${t.topic}`} id="toolbox" action={<Chip tone="green">Done</Chip>} style={{ ...rise(p, 0.04), ...ringFor(cue, "toolbox") }}>
        <div className={st.bigPair}>
          <span className={st.bigFig}>
            {people}
            <small> of {t.of}</small>
          </span>
          <span className={st.bigLabel}>on the talk sheet, {P102.id}</span>
        </div>
        <span className={st.people} role="img" aria-label={`${t.attended} of ${t.of} on the talk sheet, ${t.late} came late`}>
          {Array.from({ length: t.of }, (_, i) => (
            <i key={i} className={i < people ? st.manOn : i < t.attended ? undefined : st.manLate} />
          ))}
        </span>
        <span className={st.peopleKey}>
          <span>
            <i className={st.manOn} /> On the talk {t.attended}
          </span>
          <span>
            <i className={st.manLate} /> Came late, told after {t.late}
          </span>
        </span>
        <ul className={st.miniList}>
          <li>
            <HardHat aria-hidden strokeWidth={2} />
            <span>
              Helmets issued{" "}
              <b>
                {SAFETY.helmets.issued} of {SAFETY.helmets.of}
              </b>
            </span>
            <Chip tone="green">All</Chip>
          </li>
        </ul>
      </Card>
      <Card title={`Permit to work ${pt.id}`} sub={`${pt.kind} · ${pt.what}`} id="permit" action={<Chip tone="blue">Valid until {pt.to}</Chip>} style={{ ...rise(p, 0.07), ...ringFor(cue, "permit") }}>
        <div className={st.bigPair}>
          <span className={st.bigFig}>{leftText(PTW_LEFT)}</span>
          <span className={st.bigLabel}>left on this permit</span>
        </div>
        <div className={st.window}>
          <span className={st.windowBar}>
            <i style={{ width: `${(now * 100).toFixed(1)}%` }} />
            <em style={{ left: `${(now * 100).toFixed(1)}%` }}>Now {TODAY.time}</em>
          </span>
          <span className={st.windowEnds}>
            <span>{pt.from}</span>
            <span>{pt.to}</span>
          </span>
        </div>
        <ul className={st.miniList}>
          <li>
            <Flame aria-hidden strokeWidth={2} />
            <span>{pt.fireWatch}</span>
            <Chip tone="green">Done</Chip>
          </li>
          <li>
            <Clock3 aria-hidden strokeWidth={2} />
            <span>The permit closes itself at {pt.to}</span>
          </li>
        </ul>
      </Card>
      <Card title={`Near miss ${nm.id}`} sub={`${nm.when} · reported by the safety officer`} id="nearMiss" className={st.nearMiss} action={<Chip tone="green">{nm.status}</Chip>} style={{ ...rise(p, 0.1), ...ringFor(cue, "nearMiss") }}>
        <div className={st.nmBody}>
          <div className={st.nmText}>
            <p className={st.nmWhat}>{nm.what}</p>
            <ol className={st.nmSteps}>
              <li>
                <i className={toneClass("red")}>1</i>
                <span>
                  <b>Reported</b>
                  {nm.when}
                </span>
              </li>
              <li>
                <i className={toneClass("blue")}>2</i>
                <span>
                  <b>Fixed</b>
                  {nm.fix}
                </span>
              </li>
              <li>
                <i className={toneClass("green")}>3</i>
                <span>
                  <b>Closed</b>
                  Checked on site with photos
                </span>
              </li>
            </ol>
          </div>
          <div className={st.nmPhotos}>
            <figure>
              <Photo kind="edge" at={nmTime} by={NEAR_MISS_PHOTOS.by} label="Before: the open slab edge" />
              <figcaption>
                <b>Before</b> {nmDay}
              </figcaption>
            </figure>
            <figure>
              <Photo kind="edgeFixed" at={NEAR_MISS_PHOTOS.after} by={NEAR_MISS_PHOTOS.by} label="After: toe boards and edge netting" />
              <figcaption>
                <b>After</b> {fixDay}
              </figcaption>
            </figure>
          </div>
        </div>
      </Card>
    </div>
  );
}

/* ———————————————— quality: drawings and RFIs ———————————————— */

/** STR-204 drawn at 1:1 in its box (592 x 420 design px) */
const DW = 592;
const DH = 420;
const GX = (i: number) => 62 + i * 74;
const GY = (j: number) => 62 + j * 54;
const COLS = ["A", "B", "C", "D", "E", "F"];
/** RFI-014's pin at grid C/4 with its tag, in the drawing's px */
const RFI_PIN = { x: GX(2) - 16, y: GY(3) - 36, w: 104, h: 52 };

/** A revision cloud around a box: a ring of small arcs */
function cloud(x: number, y: number, w: number, h: number, r = 9): string {
  const pts: [number, number][] = [];
  const nx = Math.max(2, Math.round(w / (r * 2)));
  const ny = Math.max(2, Math.round(h / (r * 2)));
  for (let i = 0; i < nx; i++) pts.push([x + (w * i) / nx, y]);
  for (let i = 0; i < ny; i++) pts.push([x + w, y + (h * i) / ny]);
  for (let i = 0; i < nx; i++) pts.push([x + w - (w * i) / nx, y + h]);
  for (let i = 0; i < ny; i++) pts.push([x, y + h - (h * i) / ny]);
  return (
    `M${pts[0][0]} ${pts[0][1]}` +
    pts
      .map((_, i) => {
        const [ex, ey] = pts[(i + 1) % pts.length];
        return `A${r} ${r} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
      })
      .join("") +
    "Z"
  );
}

/** STR-204, the 4th floor deck's reinforcement, drawn: grids A to F and 1 to 6, the east cantilever, RFI-014's pin */
function DeckDrawing({ rev }: { rev: "B" | "C" }) {
  const d = DRAWINGS.current;
  const old = rev !== d.rev;
  const x0 = GX(0);
  const x1 = GX(5);
  const y0 = GY(0);
  const y1 = GY(5);
  const cx1 = x1 + 70;
  const cy0 = GY(1);
  const cy1 = GY(4);
  const bars: string[] = [];
  for (let x = x0 + 12; x < x1; x += 20) bars.push(`M${x} ${y0}V${y1}`);
  for (let y = y0 + 12; y < y1; y += 20) bars.push(`M${x0} ${y}H${x1}`);
  const extra: string[] = [];
  for (let y = cy0 + 8; y < cy1; y += 9) extra.push(`M${x1 - 40} ${y}H${cx1 - 6}`);
  const outline = `M${x0} ${y0}H${x1}V${cy0}H${cx1}V${cy1}H${x1}V${y1}H${x0}Z`;
  const pin = { x: GX(2), y: GY(3) };
  const rfi = RFIS.find((r) => r.status === "Open") ?? RFIS[0];
  const ty = DH - 34;
  return (
    <svg viewBox={`0 0 ${DW} ${DH}`} className={st.drawSvg} role="img" aria-label={`${d.id} Rev ${rev}, a drawing of the 4th floor deck reinforcement (sample)`}>
      <g opacity={old ? 0.5 : 1}>
        {COLS.map((c, i) => (
          <g key={c}>
            <line x1={GX(i)} x2={GX(i)} y1={30} y2={y1 + 10} stroke="#8D99AE" strokeWidth="0.9" strokeDasharray="8 3 2 3" />
            <circle cx={GX(i)} cy={20} r={11} fill="#FFFFFF" stroke="#4B5260" strokeWidth="1.2" />
            <text x={GX(i)} y={24.5} fontSize="12" fontWeight="600" textAnchor="middle" fill="#15181E">
              {c}
            </text>
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5].map((j) => (
          <g key={j}>
            <line x1={34} x2={cx1 + 10} y1={GY(j)} y2={GY(j)} stroke="#8D99AE" strokeWidth="0.9" strokeDasharray="8 3 2 3" />
            <circle cx={22} cy={GY(j)} r={11} fill="#FFFFFF" stroke="#4B5260" strokeWidth="1.2" />
            <text x={22} y={GY(j) + 4.5} fontSize="12" fontWeight="600" textAnchor="middle" fill="#15181E">
              {j + 1}
            </text>
          </g>
        ))}
        <path d={outline} fill="rgb(36 87 214 / 0.05)" stroke="#15181E" strokeWidth="2" />
        <path d={bars.join("")} stroke="#2457D6" strokeWidth="0.9" opacity="0.5" />
        {[0, 1, 2, 3, 4, 5].flatMap((i) => [0, 1, 2, 3, 4, 5].map((j) => <rect key={`k${i}${j}`} x={GX(i) - 4} y={GY(j) - 4} width="8" height="8" fill="#15181E" />))}
        {!old && (
          <>
            <path d={extra.join("")} stroke="#2457D6" strokeWidth="2.2" />
            <path d={cloud(x1 - 46, cy0 - 4, cx1 - x1 + 50, cy1 - cy0 + 8)} fill="none" stroke="#C9372C" strokeWidth="1.6" />
            <path d={`M${cx1 - 8} ${cy0 - 34}l10 16h-20Z`} fill="#FFFFFF" stroke="#C9372C" strokeWidth="1.4" />
            <text x={cx1 - 8} y={cy0 - 21} fontSize="11" fontWeight="700" textAnchor="middle" fill="#C9372C">
              {d.rev}
            </text>
          </>
        )}
        <text x={cx1 + 14} y={(cy0 + cy1) / 2 - 3} fontSize="12" fontWeight="500" fill="#4B5260">
          <tspan x={cx1 + 14}>East</tspan>
          <tspan x={cx1 + 14} dy="15">
            cantilever
          </tspan>
        </text>
        {/* the title block */}
        <g>
          <rect x={DW - 236} y={ty} width={224} height={26} rx={4} fill="#FFFFFF" stroke="#4B5260" strokeWidth="1" />
          <line x1={DW - 160} x2={DW - 160} y1={ty} y2={ty + 26} stroke="#4B5260" strokeWidth="1" />
          <text x={DW - 198} y={ty + 17.5} fontSize="12" fontWeight="700" textAnchor="middle" fill="#15181E">
            {d.id}
          </text>
          <text x={DW - 86} y={ty + 17.5} fontSize="11.5" fontWeight="600" textAnchor="middle" fill={old ? "#A32A20" : "#15181E"}>
            Rev {rev} · {old ? "Superseded" : d.status}
          </text>
        </g>
      </g>
      {old && (
        <g transform={`rotate(-12 ${DW / 2} ${DH / 2})`}>
          <rect x={DW / 2 - 130} y={DH / 2 - 30} width="260" height="52" rx="8" fill="rgb(255 255 255 / 0.88)" stroke="#C9372C" strokeWidth="2.4" />
          <text x={DW / 2} y={DH / 2 + 4} fontSize="22" fontWeight="700" textAnchor="middle" fill="#C9372C" letterSpacing="2">
            SUPERSEDED
          </text>
        </g>
      )}
      {!old && (
        <g>
          <circle cx={pin.x} cy={pin.y} r="16" fill="rgb(255 184 28 / 0.28)" />
          <path d={`M${pin.x} ${pin.y}c-8-9-11-13-11-18a11 11 0 0 1 22 0c0 5-3 9-11 18Z`} fill="#FFB81C" stroke="#15181E" strokeWidth="1.3" />
          <circle cx={pin.x} cy={pin.y - 18} r="3.6" fill="#15181E" />
          <rect x={pin.x + 14} y={pin.y - 36} width="74" height="24" rx="6" fill="#15181E" />
          <text x={pin.x + 51} y={pin.y - 19.5} fontSize="12" fontWeight="600" textAnchor="middle" fill="#FFFFFF">
            {rfi.id}
          </text>
        </g>
      )}
    </svg>
  );
}

/** STR-204's revision chips: the old one, then the current one */
const REVS = [DRAWINGS.current.superseded, DRAWINGS.current.rev] as readonly ("B" | "C")[];

function DrawingsTab({ s, on, p, cue }: { s: QualityState; on?: (a: QualityAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const d = DRAWINGS.current;
  const old = s.rev !== d.rev;
  const maxKind = Math.max(...DRAWINGS.byKind.map((k) => k.n));
  const drafts = s.rfis.map((id, i) => ({ id: rfiId(i), check: OPEN_CHECKS.find((c) => c.id === id) }));
  return (
    <div className={st.split}>
      <section className={cx(kitStyles.card, kitStyles.grid, st.drawing)} data-box="drawing" style={{ ...rise(p, 0.04), ...ringFor(cue, "drawing") }}>
        <div className={st.cardHead}>
          <span>
            <p className={st.cardTitle}>
              {d.id} · {d.title}
            </p>
            <span className={st.cardSub}>{old ? `Rev ${d.superseded} · superseded by Rev ${d.rev} on ${d.date}` : `Rev ${d.rev} · ${low(d.status)} · ${d.date}`}</span>
          </span>
          <span className={st.revs} data-box="revs" role={on ? "radiogroup" : undefined} aria-label={on ? "Revision" : undefined} style={ringFor(cue, "revs")}>
            {REVS.map((r, i) => {
              const chosen = s.rev === r;
              const cls = cx(st.rev, chosen && st.revOn);
              const body = (
                <>
                  <span className={r !== d.rev ? st.revStruck : undefined}>Rev {r}</span>
                  <small>{r === d.rev ? "Current" : "Old"}</small>
                </>
              );
              return on ? (
                <button key={r} type="button" role="radio" aria-checked={chosen} tabIndex={chosen ? 0 : -1} className={cls} onClick={() => on({ type: "rev", rev: r })} onKeyDown={arrows(REVS, i, (rev) => on({ type: "rev", rev }))}>
                  {body}
                </button>
              ) : (
                <span key={r} className={cls}>
                  {body}
                </span>
              );
            })}
          </span>
        </div>
        <div className={st.drawBox}>
          <DeckDrawing rev={s.rev} />
          {/* the RFI pin's box, laid over the drawing (an SVG group takes no outline for the tour's ring) */}
          {!old && <span className={st.pinBox} data-box="rfiPin" style={{ left: u(RFI_PIN.x), top: u(RFI_PIN.y), width: u(RFI_PIN.w), height: u(RFI_PIN.h), ...ringFor(cue, "rfiPin") }} aria-hidden />}
        </div>
        <p className={cx(st.revNote, old ? toneClass("red") : toneClass("blue"))}>
          {old ? <TriangleAlert aria-hidden strokeWidth={2} /> : <Layers aria-hidden strokeWidth={2} />}
          {old ? (
            <span>
              <b>Rev {d.superseded} is old.</b> {d.note}. Rev {d.rev} adds: {low(d.change)}.
            </span>
          ) : (
            <span>
              <b>What changed from Rev {d.superseded}:</b> {low(d.change)} (in the red cloud). {d.note}.
            </span>
          )}
        </p>
      </section>
      <div className={st.col}>
        <Card title="Drawings" sub={`${P102.id} · released to site`} id="drawings" action={<span className={st.bigNumSm}>{DRAWINGS.total}</span>} style={{ ...rise(p, 0.07), ...ringFor(cue, "drawings") }}>
          <ul className={st.kinds}>
            {DRAWINGS.byKind.map((k, i) => (
              <li key={k.kind}>
                <span>{k.kind}</span>
                <span className={st.kindBar}>
                  <i style={{ width: `${((k.n / maxKind) * 100 * easeOutCubic(span(p, 0.1 + i * 0.05, 0.8))).toFixed(1)}%` }} />
                </span>
                <b>{k.n}</b>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="RFIs" sub="Questions to the consultant" id="rfis" className={st.rfis} style={{ ...rise(p, 0.1), ...ringFor(cue, "rfis") }}>
          <ul className={cx(st.rfiList, drafts.length > 0 && st.rfiListTight)}>
            {drafts.length > 0 && (
              <li className={cx(st.rfiRow, st.rfiDraft)} data-box="rfiDrafts">
                <span className={st.rfiTop}>
                  <b>{drafts.length === 1 ? "1 draft" : `${drafts.length} drafts`}</b>
                  <span className={st.rfiFrom}>
                    from {INSPECTION.id} · {P102.pm} sends {drafts.length === 1 ? "it" : "them"}
                  </span>
                  <Chip tone="slate">Draft</Chip>
                </span>
                <span className={st.rfiQ}>{RFI_DRAFT.ask}</span>
                <span className={st.draftLines}>
                  {drafts.map((x) => (
                    <span key={x.id}>
                      <b>{x.id}</b>
                      {x.check?.note}
                    </span>
                  ))}
                </span>
              </li>
            )}
            {RFIS.map((r) => (
              <li key={r.id} className={st.rfiRow}>
                <span className={st.rfiTop}>
                  <b>{r.id}</b>
                  {r.status === "Open" && (
                    <span className={st.rfiPinned}>
                      <MapPin aria-hidden strokeWidth={2.2} />
                      On {d.id}
                    </span>
                  )}
                  <Chip tone={r.tone}>{r.status}</Chip>
                </span>
                <span className={st.rfiQ}>{r.question}</span>
                <span className={st.rfiMeta}>
                  Raised {r.date}
                  {r.status === "Open" && (
                    <>
                      {" "}
                      · answer due <b>{r.due}</b>
                      <span>{r.impact}</span>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}

/* ———————————————— quality: snags on P-103's plan ———————————————— */

/** P-103's rooms as fractions of the plan (the snag pins in data.ts sit inside them); `la` puts the room's name bottom left */
const ROOMS: readonly { name: string; x: number; y: number; w: number; h: number; la?: true }[] = [
  { name: "Utility", x: 0, y: 0, w: 0.14, h: 0.48 },
  { name: "Kitchen", x: 0.14, y: 0, w: 0.22, h: 0.48 },
  { name: "Dining", x: 0, y: 0.48, w: 0.36, h: 0.3 },
  { name: "Bedroom 4", x: 0, y: 0.78, w: 0.36, h: 0.22 },
  { name: "Entry", x: 0.36, y: 0, w: 0.22, h: 0.3 },
  { name: "Living", x: 0.36, y: 0.3, w: 0.22, h: 0.7 },
  { name: "Bedroom 1", x: 0.58, y: 0, w: 0.28, h: 0.3, la: true },
  { name: "Bath 1", x: 0.86, y: 0, w: 0.14, h: 0.3 },
  { name: "Passage", x: 0.58, y: 0.3, w: 0.14, h: 0.44 },
  { name: "Bedroom 2", x: 0.72, y: 0.3, w: 0.28, h: 0.26 },
  { name: "Bath 2", x: 0.72, y: 0.56, w: 0.28, h: 0.18 },
  { name: "Bedroom 3", x: 0.58, y: 0.74, w: 0.42, h: 0.26 },
];
/** The plan's box in design px (it fills the plan card under its head) */
const PW = 592;
const PH = 470;

const snagKind = (x: Snag): PhotoKind => {
  const t = x.text.toLowerCase();
  if (/ceiling|crack/.test(t)) return "ceiling";
  if (/switch/.test(t)) return "switch";
  if (/door/.test(t)) return "door";
  if (/silicone|grout|tap|mirror/.test(t)) return "tile";
  if (/curtain/.test(t)) return "curtain";
  if (/skirting/.test(t)) return "skirting";
  if (/paint/.test(t)) return "paint";
  return "cabinet";
};

const SNAG_CHIPS: { id: SnagFilter; label: string; n: number }[] = [
  { id: "open", label: "Open", n: OPEN_SNAGS.length },
  { id: "closed", label: "Closed", n: CLOSED_SNAGS.length },
  { id: "all", label: "All", n: SNAGS.length },
];

const SNAG_FILTERS = SNAG_CHIPS.map((c) => c.id);
/** The snag list shows this many rows at once (64 design px each); a longer list scrolls and says so */
const SNAG_ROWS = 5;
/** Keeps the chosen snag's row in view inside its own list: the list scrolls, never the page (the viewer only) */
const showRow = (el: HTMLElement | null) => {
  const list = el?.parentElement;
  if (!el || !list) return;
  const hint = list.querySelector<HTMLElement>("[data-more]")?.offsetHeight ?? 0;
  const top = el.offsetTop;
  const bottom = top + el.offsetHeight;
  if (top < list.scrollTop) list.scrollTop = top;
  else if (bottom > list.scrollTop + list.clientHeight - hint) list.scrollTop = bottom - list.clientHeight + (bottom < list.scrollHeight ? hint : 0);
};

function SnagMark({ x, n }: { x: Snag; n: number }) {
  return x.open ? (
    <i className={st.markOpen} aria-hidden>
      {n}
    </i>
  ) : (
    <i className={st.markClosed} aria-hidden>
      {n}
      <Check strokeWidth={3.4} />
    </i>
  );
}

function SnagsTab({ s, on, p, cue }: { s: QualityState; on?: (a: QualityAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const sel = SNAGS.find((x) => x.id === s.pin);
  const list = s.snags === "open" ? OPEN_SNAGS : s.snags === "closed" ? CLOSED_SNAGS : SNAGS;
  const more = list.length > SNAG_ROWS;
  const shot = sel ? SNAG_PHOTOS[sel.id] : undefined;
  return (
    <div className={st.split}>
      <section className={cx(kitStyles.card, st.planCard)} data-box="plan" style={{ ...rise(p, 0.04), ...ringFor(cue, "plan") }}>
        <div className={st.cardHead}>
          <span>
            <p className={st.cardTitle}>Floor plan · {SNAGS.length} snags</p>
            <span className={st.cardSub}>
              Snag walk {SNAG_WALK.date} by {SNAG_WALK.by} · handover {P103.endLabel}
            </span>
          </span>
          <span className={st.pinKey}>
            <span>
              <i className={st.markOpen} aria-hidden /> Open {OPEN_SNAGS.length}
            </span>
            <span>
              <i className={st.markClosed} aria-hidden>
                <Check strokeWidth={3.4} />
              </i>{" "}
              Closed {CLOSED_SNAGS.length}
            </span>
          </span>
        </div>
        <div className={st.plan}>
          <svg viewBox={`0 0 ${PW} ${PH}`} className={st.planSvg} role="img" aria-label={`${P103.id} floor plan with ${SNAGS.length} snag pins (sample)`}>
            <rect width={PW} height={PH} fill="#FFFFFF" />
            {ROOMS.map((r) => (
              <g key={r.name}>
                <rect x={r.x * PW} y={r.y * PH} width={r.w * PW} height={r.h * PH} fill={r.name === "Passage" ? "#F6F5F2" : "#FFFFFF"} stroke="#4B5260" strokeWidth="2" />
                {r.name !== "Passage" && (
                  <text x={r.la ? r.x * PW + 9 : (r.x + r.w) * PW - 9} y={(r.y + r.h) * PH - 10} fontSize="12" fontWeight="500" fill="#4B5260" textAnchor={r.la ? "start" : "end"}>
                    {r.name}
                  </text>
                )}
              </g>
            ))}
            <rect width={PW} height={PH} fill="none" stroke="#15181E" strokeWidth="5" />
            <path d={`M${0.42 * PW} 0h${0.1 * PW}`} stroke="#FFFFFF" strokeWidth="6" />
          </svg>
          {SNAGS.map((x, i) => {
            const chosen = x.id === s.pin;
            return (
              <Tap
                key={x.id}
                className={cx(st.pin, chosen && st.pinOn)}
                onClick={on ? () => on({ type: "pin", id: x.id }) : undefined}
                label={`${x.id}, ${x.text}, ${x.open ? "open" : "closed"}`}
                pressed={on ? chosen : undefined}
                style={{ left: `${(x.x * 100).toFixed(1)}%`, top: `${(x.y * 100).toFixed(1)}%` }}
                box={`pin-${x.id}`}
              >
                <SnagMark x={x} n={i + 1} />
              </Tap>
            );
          })}
        </div>
        <p className={st.planHint}>Tap a pin or a row to see its photo, who fixes it and by when.</p>
      </section>
      <div className={st.col}>
        <section className={cx(kitStyles.card, st.snag)} data-box="snag" style={{ ...rise(p, 0.07), ...ringFor(cue, "snag") }}>
          {sel ? (
            <>
              <Photo kind={snagKind(sel)} alt={sel.open ? 0 : 1} fixed={!sel.open} at={(sel.open ? shot?.walk : shot?.fixed) ?? SNAG_WALK.date} by={SNAG_WALK.initials} label={sel.text} className={st.snagPhoto} />
              <div className={st.snagText}>
                <span className={st.snagTop}>
                  <b>
                    {sel.id} · {sel.room}
                  </b>
                  <Chip tone={sel.open ? "red" : "green"}>{sel.open ? "Open" : "Closed"}</Chip>
                </span>
                <span className={st.snagWhat}>{sel.text}</span>
                <span className={st.snagWho}>
                  <Avatar name={sel.owner} size={24} />
                  <span>{sel.open ? <><b>{sel.owner}</b> fixes it</> : <>Fixed by <b>{sel.owner}</b></>}</span>
                </span>
                <span className={st.snagDue}>
                  <Clock3 aria-hidden strokeWidth={2} />
                  {sel.open ? (
                    <span>
                      Due <b>{sel.due}</b> · found {SNAG_WALK.date}
                    </span>
                  ) : (
                    <span>{sel.due}</span>
                  )}
                </span>
              </div>
            </>
          ) : (
            <p className={st.empty}>Tap a pin on the plan to see its photo, who fixes it and by when.</p>
          )}
        </section>
        <section className={cx(kitStyles.card, st.openSnags)} data-box="openSnags" style={{ ...rise(p, 0.1), ...ringFor(cue, "openSnags") }}>
          <div className={st.cardHead}>
            <p className={st.cardTitle}>Snags</p>
            <span className={st.chips} role={on ? "radiogroup" : undefined} aria-label={on ? "Show snags" : undefined}>
              {SNAG_CHIPS.map((c, i) =>
                on ? (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={s.snags === c.id}
                    tabIndex={s.snags === c.id ? 0 : -1}
                    className={cx(st.fchip, s.snags === c.id && st.fchipOn)}
                    onClick={() => on({ type: "snags", filter: c.id })}
                    onKeyDown={arrows(SNAG_FILTERS, i, (filter) => on({ type: "snags", filter }))}
                  >
                    {c.label} <b>{c.n}</b>
                  </button>
                ) : (
                  <span key={c.id} className={cx(st.fchip, s.snags === c.id && st.fchipOn)}>
                    {c.label} <b>{c.n}</b>
                  </span>
                ),
              )}
            </span>
          </div>
          {/* keyed by the chip, so each list starts at its top; a list longer than the card scrolls under "More below" */}
          <ul className={st.snagList} key={s.snags}>
            {more && <li className={st.snagHead} aria-hidden />}
            {list.map((x, i) => {
              const chosen = x.id === s.pin;
              return (
                <li key={x.id} className={more && (i === 0 || i === list.length - 1) ? st.snagEnd : undefined} ref={on && chosen ? showRow : undefined}>
                  <Tap className={cx(st.snagRow, chosen && st.snagRowOn)} onClick={on ? () => on({ type: "pin", id: x.id }) : undefined} label={on ? `${x.id}: ${x.text}` : undefined} pressed={on ? chosen : undefined}>
                    <SnagMark x={x} n={SNAGS.indexOf(x) + 1} />
                    <span className={st.snagRowText}>
                      <b>{x.text}</b>
                      <span>
                        {x.room} · {x.owner} · {x.open ? `due ${x.due}` : low(x.due)}
                      </span>
                    </span>
                  </Tap>
                </li>
              );
            })}
            {more && (
              <li className={st.snagMore} data-more aria-hidden>
                <span>
                  <ChevronDown strokeWidth={2.4} />
                  More below
                </span>
              </li>
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}

/* ———————————————— quality: the page ———————————————— */

export function QualityPage({ p = 1, s = QUALITY_DEFAULT, on, cue }: ScreenProps<QualityState, QualityAction>) {
  const open = INSPECTION.counts.open - s.ticked.length;
  const snags = s.tab === "snags";
  const kicker = snags ? `${P103.id} · ${P103.name} · ${TODAY.short}` : `${P102.id} · ${P102.name} · ${TODAY.short}`;
  return (
    <>
      <TopBar
        kicker={kicker}
        title="Quality and safety"
        user={GOPIKA.name}
        search={null}
        newLabel={null}
        actions={
          <span className={st.topActions}>
            <span className={st.who}>
              <Wrench aria-hidden strokeWidth={2} />
              {snags ? GOPIKA.role.split(",")[0] : GOPIKA.role}
            </span>
            <BrightSwitch bright={s.bright} onToggle={on ? () => on({ type: "bright" }) : undefined} label={REPORT_WORDS.en.bright} />
          </span>
        }
      />
      <Page>
        <div className={cx(st.quality, s.tab === "quality" && st.qualityDock, s.bright && st.bright)} data-box="page">
          <BigTabs s={s} on={on} open={open} cue={cue} />
          {s.tab === "quality" && (
            <>
              <div className={st.split}>
                <Checklist s={s} on={on} p={p} cue={cue} />
                <div className={st.col}>
                  <HoldCard s={s} p={p} cue={cue} />
                  <RegisterCard p={p} cue={cue} />
                </div>
              </div>
              <QualityDock s={s} on={on} cue={cue} />
            </>
          )}
          {s.tab === "safety" && <SafetyTab p={p} cue={cue} />}
          {s.tab === "drawings" && <DrawingsTab s={s} on={on} p={p} cue={cue} />}
          {snags && <SnagsTab s={s} on={on} p={p} cue={cue} />}
        </div>
      </Page>
    </>
  );
}
