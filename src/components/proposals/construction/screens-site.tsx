/**
 * Lintora's site screens (docs/research/construction-2026-10-11/screens.md §3.6 and §3.14), both on the rugged site
 * tablet: the daily site report (screen 6, Jithin P. at the villa, P-101) and quality, safety and drawings (screen 14,
 * Gopika N. at Kochi, P-102; the snags are P-103's). Each exports its page, its state, its actions, its default, its
 * reducer and the boxes the tour zooms to (design pixels on the 1280 x 760 canvas; the page body is the kit's BODY,
 * x 224 to 1264, y 84 to 748). Every figure comes from data.ts.
 *
 * Site rules (screens.md §1.7, rule 7): big targets (56 buttons, 48 steppers, rows of 56 or more where a thumb acts),
 * steppers instead of typing, the offline banner and the language switch on the first screen, one main action at the
 * bottom centre.
 *
 * Pure and server-safe: no hooks, no clock, no randomness. The viewer passes `s` and `on`; print, the hero and the
 * tour pass neither, and every control is then inert. The tour drives the sync bar with `cue.k.sync` (0 to 1).
 */
import type { CSSProperties, ReactNode } from "react";
import {
  Ban,
  Camera,
  Check,
  CircleCheck,
  Clock3,
  Cloud,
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
  ShieldCheck,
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
  INSPECTION,
  POUR_REGISTER,
  PROJECTS,
  REPORT_LABELS,
  RFIS,
  RULES,
  SAFETY,
  SITE_NETWORK,
  SITE_PHOTOS,
  SITE_REPORT,
  SLIP_LANGS,
  SNAGS,
  SNAG_WALK,
  STAFF,
  TODAY,
  sum,
  type Check as CheckRow,
  type SitePhotoKind,
  type Snag,
} from "./data";
import { Avatar } from "./art";
import { clamp01, countUp, easeOutCubic, span } from "./format";
import { Card, Chip, Page, Progress, Toast, TopBar, cx, kitStyles, ringFor, rise, toneClass, u, type Box, type ScreenProps, type Tone } from "./kit";
import st from "./site.module.css";

/* ———————————————— shared ———————————————— */

/** A control that is a real button only when the viewer gives it a handler (inert in print, the hero and the tour) */
function Tap({
  onClick,
  className,
  children,
  label,
  pressed,
  style,
  box,
}: {
  onClick?: () => void;
  className?: string;
  children: ReactNode;
  label?: string;
  pressed?: boolean;
  style?: CSSProperties;
  box?: string;
}) {
  if (onClick)
    return (
      <button type="button" className={className} onClick={onClick} aria-label={label} aria-pressed={pressed} title={label} style={style} data-box={box}>
        {children}
      </button>
    );
  return (
    <span className={className} style={style} data-box={box}>
      {children}
    </span>
  );
}

/** A − and + stepper with the value between (48 design px targets, for gloves) */
function Stepper({ value, unit, name, onDec, onInc, atMin, atMax }: { value: number; unit?: string; name: string; onDec?: () => void; onInc?: () => void; atMin?: boolean; atMax?: boolean }) {
  return (
    <span className={st.stepper}>
      <Tap className={cx(st.stepBtn, atMin && st.stepOff)} onClick={atMin ? undefined : onDec} label={`Less ${name}`}>
        <Minus aria-hidden strokeWidth={2.4} />
      </Tap>
      <span className={st.stepVal} aria-live={onDec ? "polite" : undefined}>
        <b>{value}</b>
        {unit && <small>{unit}</small>}
      </span>
      <Tap className={cx(st.stepBtn, atMax && st.stepOff)} onClick={atMax ? undefined : onInc} label={`More ${name}`}>
        <Plus aria-hidden strokeWidth={2.4} />
      </Tap>
    </span>
  );
}

/* ———————————————— photo art (drawn, never a real photo) ———————————————— */

type PhotoKind = SitePhotoKind | "rebarIssue" | "rebarFixed" | "edge" | "edgeFixed" | "cabinet" | "ceiling" | "tile" | "switch" | "wall";

const BRICKS = (() => {
  const d: string[] = [];
  for (let y = 0; y < 66; y += 8) {
    d.push(`M0 ${y}H120`);
    for (let x = (y / 8) % 2 ? 0 : 9; x < 120; x += 18) d.push(`M${x} ${y}v8`);
  }
  return d.join("");
})();

/** A site photo, drawn: flat shapes only, so it reads as a sample (screens.md §1.7 rule 12) */
function PhotoArt({ kind, alt }: { kind: PhotoKind; alt?: number }) {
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
            <rect x="62" y="8" width="46" height="74" rx="2" fill="#B98E5B" transform={`rotate(${v ? 0 : 2.5} 85 45)`} />
            <rect x="50" y="34" width="3" height="20" rx="1.5" fill="#4B5260" />
            <rect x="67" y="34" width="3" height="20" rx="1.5" fill="#4B5260" />
            <circle cx="62" cy="45" r="18" fill="none" stroke="#C9372C" strokeWidth="2.4" strokeDasharray="5 3" />
          </>
        );
      case "ceiling":
        return (
          <>
            <rect width="120" height="90" fill="#F2EFE9" />
            <rect x="62" y="10" width="48" height="16" rx="3" fill="#FFFFFF" stroke="#B9BEC8" />
            <path d="M18 40l10 6 6-4 10 8 8-3 12 9" stroke="#5B6270" strokeWidth="1.6" fill="none" />
            <circle cx="42" cy="47" r="20" fill="none" stroke="#C9372C" strokeWidth="2.4" strokeDasharray="5 3" />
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
            <path d="M0 66H120" stroke="#5B6270" strokeWidth="2" strokeDasharray="10 4" />
            <circle cx="64" cy="66" r="16" fill="none" stroke="#C9372C" strokeWidth="2.4" strokeDasharray="5 3" />
          </>
        );
      }
      case "switch":
        return (
          <>
            <rect width="120" height="90" fill="#EFEAE1" />
            <g transform="rotate(5 60 45)">
              <rect x="34" y="26" width="52" height="38" rx="3" fill="#FFFFFF" stroke="#B9BEC8" strokeWidth="1.2" />
              <rect x="44" y="36" width="10" height="18" rx="1.5" fill="#D9DDE3" />
              <rect x="66" y="36" width="10" height="18" rx="1.5" fill="#D9DDE3" />
            </g>
            <path d="M28 70H92" stroke="#8D99AE" strokeWidth="1.2" strokeDasharray="3 3" />
          </>
        );
      default:
        return (
          <>
            <rect width="120" height="90" fill="#E8E2D6" />
            <rect x="30" y="20" width="40" height="30" rx="4" fill="#D6CEC0" />
            <rect y="74" width="120" height="16" fill="#8E877C" />
            <circle cx="50" cy="36" r="20" fill="none" stroke="#C9372C" strokeWidth="2.4" strokeDasharray="5 3" />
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

/** A stamp's time as a camera prints it: "10:05 am" → "10:05", "3:40 pm" → "15:40" (dates stay as they are) */
function stampTime(t: string): string {
  const m = t.match(/^(\d{1,2}):(\d{2}) (am|pm)$/);
  if (!m) return t;
  const h = (Number(m[1]) % 12) + (m[3] === "pm" ? 12 : 0);
  return `${String(h).padStart(2, "0")}:${m[2]}`;
}

/** A photo with its stamp: the time, a GPS pin and the initials of who took it */
function Photo({ kind, alt, at, by, label, state, className, style }: { kind: PhotoKind; alt?: number; at: string; by: string; label: string; state?: "waiting" | "sent"; className?: string; style?: CSSProperties }) {
  return (
    <figure className={cx(st.photo, className)} role="img" aria-label={`Sample photo, a drawing: ${label}, ${at}, GPS, ${by}${state ? `, ${state}` : ""}`} style={style}>
      <PhotoArt kind={kind} alt={alt} />
      {state && (
        <span className={cx(st.photoState, state === "waiting" ? st.photoWait : st.photoSent)} aria-hidden>
          {state === "waiting" ? <Clock3 strokeWidth={2.4} /> : <Check strokeWidth={3} />}
        </span>
      )}
      <span className={st.stamp} aria-hidden>
        <span>{stampTime(at)}</span>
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
  /** how many photos the last sync sent (the sync bar's count) */
  sending: number;
  /** people by gang (from attendance, changed with the steppers) */
  labour: readonly number[];
  /** each work item's quantity done */
  work: readonly number[];
  /** photos added in this visit */
  added: number;
  toast: string | null;
};
export type SiteReportAction =
  | { type: "lang"; lang: ReportLang }
  | { type: "online"; on: boolean }
  | { type: "labour"; i: number; d: 1 | -1 }
  | { type: "work"; i: number; d: 1 | -1 }
  | { type: "photo" };

const P101 = PROJECTS["P-101"];
const P101_ATT = ATTENDANCE.find((a) => a.project === SITE_REPORT.project) ?? ATTENDANCE[0];
const JITHIN = STAFF.jithin;
/** How far one tap moves a quantity (curing days are counted by the calendar, so they take no stepper) */
const STEP: Record<string, number> = { "m²": 2, m: 2, frames: 1 };
const LANGS: readonly ReportLang[] = ["en", "ml", "hi"];
const LANG_LABEL = (id: ReportLang) => SLIP_LANGS.find((l) => l.id === id)?.label ?? id;
/** "Offline: 7 photos waiting..." with the live count (each language's label carries one number) */
const offlineText = (lang: ReportLang, n: number) => REPORT_LABELS[lang].offline.replace(/\d+/, String(n));

export const SITE_REPORT_DEFAULT: SiteReportState = {
  lang: "en",
  online: false,
  waiting: SITE_REPORT.photos.waiting,
  sending: 0,
  labour: SITE_REPORT.labour.rows.map((r) => r.n),
  work: SITE_REPORT.work.map((w) => w.done),
  added: 0,
  toast: null,
};

export function siteReportReduce(s: SiteReportState, a: SiteReportAction): SiteReportState {
  switch (a.type) {
    case "lang":
      return a.lang === s.lang ? s : { ...s, lang: a.lang, toast: null };
    case "online":
      if (a.on === s.online) return s;
      return a.on ? { ...s, online: true, sending: s.waiting, waiting: 0, toast: null } : { ...s, online: false, sending: 0, toast: null };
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
        toast: s.online ? `Photo sent with ${TODAY.time}, GPS and ${JITHIN.initials}` : `Photo saved on this tablet with ${TODAY.time}, GPS and ${JITHIN.initials}`,
      };
  }
}

/** Camera targets on the 1280 x 760 canvas (checked against the DOM on /dev/cx-site) */
export const SITE_REPORT_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  lang: { x: 845, y: 26, w: 245, h: 44 },
  banner: { x: 224, y: 84, w: 1040, h: 56 },
  sync: { x: 645, y: 105, w: 330, h: 18 },
  toggle: { x: 1004, y: 90, w: 254, h: 44 },
  tiles: { x: 224, y: 152, w: 1040, h: 104 },
  weather: { x: 224, y: 152, w: 199, h: 104 },
  labour: { x: 224, y: 268, w: 300, h: 412 },
  work: { x: 536, y: 268, w: 432, h: 412 },
  "w-0": { x: 554, y: 330, w: 396, h: 76 },
  photos: { x: 980, y: 268, w: 284, h: 412 },
  addPhoto: { x: 998, y: 606, w: 248, h: 56 },
  send: { x: 584, y: 692, w: 320, h: 56 },
};

/* ———————————————— site report: pieces ———————————————— */

function SyncBanner({ s, k, on, cue }: { s: SiteReportState; k?: number; on?: (a: SiteReportAction) => void; cue?: ScreenProps["cue"] }) {
  const touring = k !== undefined;
  const online = touring ? k > 0 : s.online;
  const sending = touring ? SITE_REPORT.photos.waiting : s.sending;
  const waiting = touring ? (online ? 0 : SITE_REPORT.photos.waiting) : s.waiting;
  const done = touring ? k >= 1 : true;
  const toggle = (
    <span className={st.netSwitch} data-box="toggle" role={on ? "radiogroup" : undefined} aria-label={on ? "Network" : undefined} style={ringFor(cue, "toggle")}>
      {[
        { id: false, label: "Offline", icon: WifiOff },
        { id: true, label: "Online", icon: Wifi },
      ].map((o) => {
        const I = o.icon;
        const chosen = online === o.id;
        return on ? (
          <button key={o.label} type="button" role="radio" aria-checked={chosen} className={cx(st.netItem, chosen && st.netOn)} onClick={() => on({ type: "online", on: o.id })}>
            <I aria-hidden strokeWidth={2.1} />
            {o.label}
          </button>
        ) : (
          <span key={o.label} className={cx(st.netItem, chosen && st.netOn)}>
            <I aria-hidden strokeWidth={2.1} />
            {o.label}
          </span>
        );
      })}
    </span>
  );
  if (!online)
    return (
      <div className={cx(st.banner, st.bannerOff)} data-box="banner" role="status" style={ringFor(cue, "banner")}>
        <span className={cx(st.bannerIcon, toneClass("amber"))} aria-hidden>
          <WifiOff strokeWidth={2.1} />
        </span>
        <span className={st.bannerText}>
          <b lang={s.lang}>{offlineText(s.lang, waiting)}</b>
          <span>
            No network since {SITE_NETWORK.lostAt}. {SITE_NETWORK.savedOn}, nothing to type again.
          </span>
        </span>
        {toggle}
      </div>
    );
  // online: the bar fills, then "All sent". In the viewer a CSS animation runs it once; in print and under reduced
  // motion the end state shows; the tour sets the fill with k.
  const fill = touring ? clamp01(k) : 1;
  const live = !touring && sending > 0;
  const sentNow = touring ? Math.round(sending * clamp01(k)) : sending;
  return (
    <div key={`on${s.sending}`} className={cx(st.banner, st.bannerOn, live && st.bannerRun, touring && !done && st.bannerBlue)} data-box="banner" role="status" style={ringFor(cue, "banner")}>
      {live ? (
        <span className={st.bannerIcon} aria-hidden>
          <span className={cx(st.iconSwap, st.swapA, st.swapARun, toneClass("blue"))} style={{ color: "var(--tone-ink)" }}>
            <CloudUpload strokeWidth={2.1} />
          </span>
          <span className={cx(st.iconSwap, st.swapB, st.swapBRun, toneClass("green"))} style={{ color: "var(--tone-ink)" }}>
            <CircleCheck strokeWidth={2.1} />
          </span>
        </span>
      ) : (
        <span className={cx(st.bannerIcon, toneClass(done ? "green" : "blue"))} aria-hidden>
          {done ? <CircleCheck strokeWidth={2.1} /> : <CloudUpload strokeWidth={2.1} />}
        </span>
      )}
      <span className={st.bannerText}>
        <span className={st.swap}>
          {sending > 0 && (
            <b className={cx(st.swapA, live && st.swapARun)} style={touring ? { opacity: done ? 0 : 1 } : undefined} aria-hidden={done}>
              Sending {sending} photos and the report
            </b>
          )}
          <b className={cx(st.swapB, live && st.swapBRun)} style={touring ? { opacity: done ? 1 : 0 } : undefined}>
            All sent {SITE_REPORT.syncedAt}
          </b>
        </span>
        <span>Back online. The office sees this report as you fill it.</span>
      </span>
      <span className={st.syncBox} data-box="sync" style={ringFor(cue, "sync")}>
        <span className={st.syncTrack} role="img" aria-label={`${sentNow} of ${sending} photos sent`}>
          <i className={cx(st.syncFill, live && st.syncRun, touring && !done && st.syncBlue)} style={{ width: `${(fill * 100).toFixed(1)}%` }} />
        </span>
        <span className={st.syncCount}>
          {sentNow} of {sending} photos
        </span>
      </span>
      {toggle}
    </div>
  );
}

function Fact({ id, icon: I, tone, label, lang, value, sub, p, at, cue }: { id: string; icon: LucideIcon; tone: Tone; label: string; lang: ReportLang; value: ReactNode; sub: ReactNode; p: number; at: number; cue?: ScreenProps["cue"] }) {
  return (
    <section className={cx(kitStyles.card, st.fact)} data-box={id} style={{ ...rise(p, at), ...ringFor(cue, id) }}>
      <span className={st.factHead}>
        <span className={cx(st.factIcon, toneClass(tone))} aria-hidden>
          <I strokeWidth={2} />
        </span>
        <span className={st.factLabel} lang={lang}>
          {label}
        </span>
      </span>
      <b className={st.factValue}>{value}</b>
      <span className={st.factSub}>{sub}</span>
    </section>
  );
}

function LabourCard({ s, on, p, cue }: { s: SiteReportState; on?: (a: SiteReportAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const L = REPORT_LABELS[s.lang];
  const total = sum(s.labour);
  const changed = total !== SITE_REPORT.labour.total;
  return (
    <section className={cx(kitStyles.card, st.labour)} data-box="labour" style={{ ...rise(p, 0.12), ...ringFor(cue, "labour") }}>
      <div className={st.cardHead}>
        <span>
          <h3 className={st.cardTitle} lang={s.lang}>
            {L.labour}
          </h3>
          {changed ? (
            <span className={cx(st.cardSub, st.cardSubWarn)}>Changed from {SITE_REPORT.labour.total} at attendance; the PM sees both</span>
          ) : (
            <span className={st.cardSub}>
              From attendance, {P101_ATT.at}, {P101_ATT.takenBy}
            </span>
          )}
        </span>
        <span className={st.bigNum}>
          {countUp(total, p)}
          <small>on site</small>
        </span>
      </div>
      <ul className={st.rows}>
        {SITE_REPORT.labour.rows.map((r, i) => {
          const g = P101_ATT.gangs[i];
          const n = s.labour[i] ?? r.n;
          return (
            <li key={r.label} className={st.labRow} data-box={`l-${i}`}>
              <span className={st.rowText}>
                <b>{r.label}</b>
                <span>{g?.lead ? `${g.lead}'s gang` : "Own workers"}</span>
              </span>
              <Stepper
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
  const grow = easeOutCubic(span(p, 0.15, 0.9));
  return (
    <section className={cx(kitStyles.card, st.work)} data-box="work" style={{ ...rise(p, 0.15), ...ringFor(cue, "work") }}>
      <div className={st.cardHead}>
        <span>
          <h3 className={st.cardTitle} lang={s.lang}>
            {L.work}
          </h3>
          <span className={st.cardSub}>{SITE_REPORT.work.length} items today · tap − or + to change</span>
        </span>
      </div>
      <ul className={st.rows}>
        {SITE_REPORT.work.map((w, i) => {
          const n = s.work[i] ?? w.done;
          const step = STEP[w.unit];
          const frac = w.of ? n / w.of : undefined;
          const isDays = w.unit === "days";
          return (
            <li key={w.label} className={st.workRow} data-box={`w-${i}`} style={ringFor(cue, `w-${i}`)}>
              <span className={st.workText}>
                <b>{w.label}</b>
                <span className={st.workMeta}>
                  {isDays ? (
                    <>
                      Day {n} of {w.of}
                    </>
                  ) : w.of ? (
                    <>
                      {n} of {w.of} {w.unit} · <b>{Math.round((frac ?? 0) * 100)}% done</b>
                    </>
                  ) : (
                    <>
                      {n} {w.unit} today
                    </>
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
                ) : (
                  <span className={st.noBar}>No total for this item</span>
                )}
              </span>
              {step ? (
                <Stepper
                  value={n}
                  unit={w.unit}
                  name={w.label}
                  atMin={n <= 0}
                  atMax={w.of !== undefined && n >= w.of}
                  onDec={on ? () => on({ type: "work", i, d: -1 }) : undefined}
                  onInc={on ? () => on({ type: "work", i, d: 1 }) : undefined}
                />
              ) : (
                <span className={st.fixed}>
                  <Chip tone="blue" small>
                    {w.of ? w.of - n : 0} days left
                  </Chip>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const ADDED_KINDS: readonly SitePhotoKind[] = ["plaster", "frame", "conduit"];

function PhotosCard({ s, on, p, cue, waiting }: { s: SiteReportState; on?: (a: SiteReportAction) => void; p: number; cue?: ScreenProps["cue"]; waiting: number }) {
  const L = REPORT_LABELS[s.lang];
  const added = Array.from({ length: s.added }, (_, i) => ({ id: `NEW-${i + 1}`, at: TODAY.time, what: "New photo", kind: ADDED_KINDS[i % ADDED_KINDS.length], alt: i % 2 }));
  const all = [...added.reverse(), ...[...SITE_PHOTOS].reverse().map((x, i) => ({ ...x, alt: i % 2 }))];
  const total = SITE_REPORT.photos.total + s.added;
  const shown = all.slice(0, 8);
  const more = total - shown.length;
  return (
    <section className={cx(kitStyles.card, st.photos)} data-box="photos" style={{ ...rise(p, 0.18), ...ringFor(cue, "photos") }}>
      <div className={st.cardHead}>
        <span>
          <h3 className={st.cardTitle} lang={s.lang}>
            {L.photos}
          </h3>
          <span className={st.cardSub}>Time, GPS and {JITHIN.initials} on each</span>
        </span>
        <span className={st.bigNum}>{countUp(total, p)}</span>
      </div>
      <div className={st.grid}>
        {shown.map((ph, i) => (
          <Photo key={ph.id} kind={ph.kind} alt={ph.alt} at={ph.at} by={JITHIN.initials} label={ph.what} state={i < waiting ? "waiting" : "sent"} />
        ))}
        {more > 0 && (
          <span className={st.more}>
            <b>+{more}</b>
            <span>more</span>
          </span>
        )}
      </div>
      <p className={st.photoLine}>
        <span className={cx(st.dot, waiting ? st.dotAmber : st.dotGreen)} aria-hidden />
        {waiting ? (
          <>
            <b>{waiting} waiting</b> · {total - waiting} sent
          </>
        ) : (
          <>
            <b>All {total} sent</b>
          </>
        )}
      </p>
      <Tap className={st.addPhoto} onClick={on ? () => on({ type: "photo" }) : undefined} box="addPhoto" style={ringFor(cue, "addPhoto")}>
        <Camera aria-hidden strokeWidth={2} />
        <span lang={s.lang}>{L.addPhoto}</span>
      </Tap>
    </section>
  );
}

/* ———————————————— site report: the page ———————————————— */

export function SiteReportPage({ p = 1, s = SITE_REPORT_DEFAULT, on, cue }: ScreenProps<SiteReportState, SiteReportAction>) {
  const L = REPORT_LABELS[s.lang];
  const k = cue?.k?.sync;
  const waiting = k !== undefined ? (k > 0 ? Math.round(SITE_REPORT.photos.waiting * (1 - clamp01(k))) : SITE_REPORT.photos.waiting) : s.waiting;
  const toCheck = SLIP_LANGS.find((l) => l.id === s.lang)?.toCheck;
  const visitor = SITE_REPORT.visitors[0];
  const [vName, vRole] = visitor.who.replace(")", "").split(" (");
  const mIn = SITE_REPORT.materialsIn[0];
  const mUsed = SITE_REPORT.materialsUsed[0];
  const mach = SITE_REPORT.machines[0];
  const langs = (
    <span className={st.langWrap}>
      {/* Malayalam and Hindi labels (REPORT_LABELS in data.ts): a native speaker must check them before launch */}
      {toCheck && (
        <Chip tone="amber" small>
          Translation to be checked
        </Chip>
      )}
      <span className={st.langs} data-box="lang" role={on ? "radiogroup" : undefined} aria-label={on ? "Language" : undefined} style={ringFor(cue, "lang")}>
        {LANGS.map((id) =>
          on ? (
            <button key={id} type="button" role="radio" aria-checked={s.lang === id} className={cx(st.lang, s.lang === id && st.langOn)} onClick={() => on({ type: "lang", lang: id })} lang={id}>
              {LANG_LABEL(id)}
            </button>
          ) : (
            <span key={id} className={cx(st.lang, s.lang === id && st.langOn)} lang={id}>
              {LANG_LABEL(id)}
            </span>
          ),
        )}
      </span>
    </span>
  );
  return (
    <>
      <TopBar kicker={`${P101.id} · ${P101.name} · ${SITE_REPORT.date} · ${SITE_REPORT.status.toLowerCase()}`} title="Daily site report" user={JITHIN.name} search={null} newLabel={null} actions={langs} />
      <Page className={st.report}>
        <SyncBanner s={s} k={k} on={on} cue={cue} />

        <div className={st.tiles} data-box="tiles" style={ringFor(cue, "tiles")}>
          <Fact
            id="weather"
            icon={Cloud}
            tone="blue"
            label={L.weather}
            lang={s.lang}
            value={`${SITE_REPORT.weather.sky}, ${SITE_REPORT.weather.tempC}°C`}
            sub={`Typed ${SITE_REPORT.weather.at} · ${SITE_REPORT.weather.note}`}
            p={p}
            at={0.02}
            cue={cue}
          />
          <Fact id="materials" icon={Package} tone="amber" label={L.materials} lang={s.lang} value={`In: ${mIn.item.toLowerCase()} ${mIn.qty} ${mIn.unit}`} sub={`${mIn.ref} · Used: ${mUsed.qty} ${mUsed.unit}`} p={p} at={0.04} cue={cue} />
          <Fact id="machines" icon={Truck} tone="slate" label={L.machines} lang={s.lang} value={`${mach.hours} hours`} sub={`${mach.name}, from the machine log`} p={p} at={0.06} cue={cue} />
          <Fact id="hindrances" icon={Ban} tone="green" label={L.hindrances} lang={s.lang} value={SITE_REPORT.hindrances.today} sub={`Yesterday: ${SITE_REPORT.hindrances.yesterday.charAt(0).toLowerCase()}${SITE_REPORT.hindrances.yesterday.slice(1)}`} p={p} at={0.08} cue={cue} />
          <Fact id="visitors" icon={UserRound} tone="slate" label={L.visitors} lang={s.lang} value={vName} sub={`${vRole.charAt(0).toUpperCase()}${vRole.slice(1)} · ${visitor.at}`} p={p} at={0.1} cue={cue} />
        </div>

        <div className={st.main}>
          <LabourCard s={s} on={on} p={p} cue={cue} />
          <WorkCard s={s} on={on} p={p} cue={cue} />
          <PhotosCard s={s} on={on} p={p} cue={cue} waiting={waiting} />
        </div>

        <div className={st.foot}>
          <span className={st.footSide}>
            <Save aria-hidden strokeWidth={2} />
            {SITE_NETWORK.savedOn}, {TODAY.time}
          </span>
          <span className={st.send} data-box="send" aria-disabled="true" style={ringFor(cue, "send")}>
            <Lock aria-hidden strokeWidth={2.2} />
            <span lang={s.lang}>{L.send}</span>
            <small>after {SITE_REPORT.sendAfter}</small>
          </span>
          <span className={cx(st.footSide, st.footRight)}>
            <Avatar name={P101.pm} size={26} />
            {P101.pm} approves it, then the client sees it
          </span>
        </div>

        <Toast show={!!s.toast}>
          <CircleCheck aria-hidden strokeWidth={2} />
          {s.toast}
        </Toast>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 14. Quality, safety and drawings ═══════════════════════════════ */

export type QualityTab = "quality" | "safety" | "drawings" | "snags";
export type QualityState = {
  tab: QualityTab;
  /** open checks ticked in this visit, each with a photo */
  ticked: readonly string[];
  /** the open check turned into an RFI draft */
  rfi: string | null;
  /** the revision chip on STR-204 */
  rev: "B" | "C";
  /** the snag pin tapped on P-103's plan */
  pin: string | null;
  toast: string | null;
};
export type QualityAction =
  | { type: "tab"; tab: QualityTab }
  | { type: "tick"; id: string }
  | { type: "rfi"; id: string }
  | { type: "rev"; rev: "B" | "C" }
  | { type: "pin"; id: string };

const P102 = PROJECTS["P-102"];
const P103 = PROJECTS["P-103"];
const GOPIKA = STAFF.gopika;
const OPEN_CHECKS = INSPECTION.checks.filter((c) => c.state === "open");
/** The next RFI number after the last one raised (RFI-014 → RFI-015) */
const NEXT_RFI = `RFI-${String(Math.max(...RFIS.map((r) => Number(r.id.slice(4)))) + 1).padStart(3, "0")}`;
const OPEN_SNAGS = SNAGS.filter((x) => x.open);
/** When the inspection was called (AR-24's run today): the open checks' photos carry this time */
const CALLED_AT = RULES.find((r) => r.id === "AR-24")?.lastRun ?? TODAY.time;

export const QUALITY_DEFAULT: QualityState = { tab: "quality", ticked: [], rfi: null, rev: DRAWINGS.current.rev as "C", pin: OPEN_SNAGS[0]?.id ?? null, toast: null };

export function qualityReduce(s: QualityState, a: QualityAction): QualityState {
  switch (a.type) {
    case "tab":
      return a.tab === s.tab ? s : { ...s, tab: a.tab, toast: null };
    case "tick": {
      const c = OPEN_CHECKS.find((x) => x.id === a.id);
      if (!c) return s;
      if (s.ticked.includes(a.id)) return { ...s, ticked: s.ticked.filter((x) => x !== a.id), toast: null };
      const ticked = [...s.ticked, a.id];
      const cleared = ticked.length === OPEN_CHECKS.length;
      return { ...s, ticked, toast: cleared ? INSPECTION.cleared : `${c.label}: passed, photo added ${TODAY.time}` };
    }
    case "rfi":
      return s.rfi === a.id ? s : { ...s, rfi: a.id, toast: `${NEXT_RFI} drafted. ${P102.pm} sends it to the consultant` };
    case "rev":
      return a.rev === s.rev ? s : { ...s, rev: a.rev, toast: null };
    case "pin":
      return a.id === s.pin ? s : { ...s, pin: a.id, toast: null };
  }
}

/** Camera targets on the 1280 x 760 canvas (each tab's own; checked against the DOM on /dev/cx-site) */
export const QUALITY_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  tabs: { x: 224, y: 84, w: 640, h: 48 },
  /** Quality */
  checklist: { x: 224, y: 144, w: 628, h: 604 },
  "c-c06": { x: 242, y: 274, w: 592, h: 88 },
  "c-c07": { x: 242, y: 368, w: 592, h: 88 },
  "tick-c06": { x: 770, y: 290, w: 56, h: 56 },
  hold: { x: 864, y: 144, w: 400, h: 214 },
  register: { x: 864, y: 370, w: 400, h: 196 },
  safetyToday: { x: 864, y: 578, w: 400, h: 170 },
  /** Safety */
  toolbox: { x: 224, y: 144, w: 514, h: 258 },
  permit: { x: 750, y: 144, w: 514, h: 258 },
  nearMiss: { x: 224, y: 414, w: 1040, h: 334 },
  /** Drawings and RFIs */
  drawing: { x: 224, y: 144, w: 628, h: 604 },
  revs: { x: 650, y: 162, w: 184, h: 40 },
  rfiPin: { x: 432, y: 352, w: 104, h: 30 },
  drawings: { x: 864, y: 144, w: 400, h: 176 },
  rfis: { x: 864, y: 332, w: 400, h: 416 },
  /** Snags */
  plan: { x: 224, y: 144, w: 628, h: 604 },
  snag: { x: 864, y: 144, w: 400, h: 220 },
  openSnags: { x: 864, y: 376, w: 400, h: 372 },
};

/* ———————————————— quality: pieces ———————————————— */

const TAB_ICON: Record<QualityTab, LucideIcon> = { quality: ShieldCheck, safety: HardHat, drawings: Layers, snags: MapPin };

function BigTabs({ s, on, open, cue }: { s: QualityState; on?: (a: QualityAction) => void; open: number; cue?: ScreenProps["cue"] }) {
  const items: { id: QualityTab; label: string; n?: number; tone?: Tone }[] = [
    { id: "quality", label: "Quality", n: open || undefined, tone: "red" },
    { id: "safety", label: "Safety" },
    { id: "drawings", label: "Drawings and RFIs", n: RFIS.filter((r) => r.status === "Open").length + (s.rfi ? 1 : 0), tone: "amber" },
    { id: "snags", label: "Snags", n: OPEN_SNAGS.length, tone: "red" },
  ];
  return (
    <div className={st.bigTabs} role={on ? "tablist" : undefined} aria-label={on ? "Sections" : undefined} data-box="tabs" style={ringFor(cue, "tabs")}>
      {items.map((t) => {
        const I = TAB_ICON[t.id];
        const chosen = s.tab === t.id;
        const body = (
          <>
            <I aria-hidden strokeWidth={2} />
            {t.label}
            {t.n ? <b className={cx(st.tabCount, toneClass(t.tone ?? "slate"))}>{t.n}</b> : null}
          </>
        );
        return on ? (
          <button key={t.id} type="button" role="tab" aria-selected={chosen} className={cx(st.bigTab, chosen && st.bigTabOn)} onClick={() => on({ type: "tab", tab: t.id })}>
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

function CheckStrip({ checks, ticked }: { checks: readonly CheckRow[]; ticked: readonly string[] }) {
  return (
    <span className={st.strip} role="img" aria-label="Each check: passed, open or not needed">
      {checks.map((c) => {
        const state = c.state === "open" && ticked.includes(c.id) ? "pass" : c.state;
        return <i key={c.id} className={state === "pass" ? st.sPass : state === "open" ? st.sOpen : st.sNa} />;
      })}
    </span>
  );
}

function Checklist({ s, on, p, cue }: { s: QualityState; on?: (a: QualityAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const pass = INSPECTION.counts.pass + s.ticked.length;
  const open = INSPECTION.counts.open - s.ticked.length;
  const rest = INSPECTION.checks.filter((c) => c.state !== "open");
  return (
    <section className={cx(kitStyles.card, st.checklist)} data-box="checklist" style={{ ...rise(p, 0.04), ...ringFor(cue, "checklist") }}>
      <div className={st.cardHead}>
        <span>
          <h3 className={st.cardTitle}>
            {INSPECTION.id} · {INSPECTION.what}
          </h3>
          <span className={st.cardSub}>
            {INSPECTION.where} · against {INSPECTION.drawing} · {INSPECTION.by}
          </span>
        </span>
        <Chip tone={open ? "red" : "green"}>{open ? `${open} open` : "All passed"}</Chip>
      </div>
      <div className={st.stripRow}>
        <CheckStrip checks={INSPECTION.checks} ticked={s.ticked} />
        <span className={st.stripKey}>
          <b>{pass}</b> passed · <b className={open ? st.bad : undefined}>{open}</b> open · <b>{INSPECTION.counts.na}</b> not needed
        </span>
      </div>
      <p className={st.group}>To fix before the pour</p>
      <ul className={st.openList}>
        {OPEN_CHECKS.map((c, i) => {
          const ok = s.ticked.includes(c.id);
          const drafted = s.rfi === c.id;
          return (
            <li key={c.id} className={cx(st.openRow, ok && st.openRowOk)} data-box={`c-${c.id}`} style={ringFor(cue, `c-${c.id}`)}>
              <Photo kind={ok ? "rebarFixed" : "rebarIssue"} alt={i} at={ok ? TODAY.time : CALLED_AT} by={STAFF.fasil.initials} label={ok ? `${c.label}, fixed` : c.note ?? c.label} className={st.openPhoto} />
              <span className={st.openText}>
                <b>{c.label}</b>
                <span className={ok ? st.okText : st.bad}>{ok ? `Passed ${TODAY.time} · photo added` : c.note}</span>
                <span className={st.tags}>
                  <Chip tone="slate" line dot={false} small icon={MapPin}>
                    {c.grid === "C/4" ? `Grid ${c.grid}` : c.grid}
                  </Chip>
                  {drafted && (
                    <Chip tone="amber" small icon={FileQuestion}>
                      {NEXT_RFI} draft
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
              <Tap className={cx(st.tick, ok && st.tickOn)} onClick={on ? () => on({ type: "tick", id: c.id }) : undefined} label={ok ? `Untick ${c.label}` : `Tick ${c.label} with a photo`} pressed={on ? ok : undefined} box={`tick-${c.id}`} style={ringFor(cue, `tick-${c.id}`)}>
                {ok ? <Check aria-hidden strokeWidth={3} /> : <Camera aria-hidden strokeWidth={2} />}
                <small>{ok ? "Done" : "Tick"}</small>
              </Tap>
            </li>
          );
        })}
      </ul>
      <p className={st.group}>
        Passed {INSPECTION.counts.pass} · not needed {INSPECTION.counts.na}
      </p>
      <ul className={st.passList}>
        {rest.map((c) => (
          <li key={c.id} className={cx(st.passRow, c.state === "na" && st.naRow)}>
            {c.state === "na" ? <Minus aria-hidden strokeWidth={2.6} /> : <Check aria-hidden strokeWidth={3} />}
            <span>{c.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function HoldCard({ s, p, cue }: { s: QualityState; p: number; cue?: ScreenProps["cue"] }) {
  const open = OPEN_CHECKS.filter((c) => !s.ticked.includes(c.id));
  const cleared = open.length === 0;
  const pour = INSPECTION.pour;
  return (
    <section className={cx(kitStyles.card, st.hold, cleared ? st.holdOk : st.holdWait)} data-box="hold" role="status" style={{ ...rise(p, 0.08), ...ringFor(cue, "hold") }}>
      <div className={st.holdHead}>
        <span className={cx(st.holdIcon, toneClass(cleared ? "green" : "red"))} aria-hidden>
          {cleared ? <CircleCheck strokeWidth={2.1} /> : <Hand strokeWidth={2.1} />}
        </span>
        {cleared ? (
          <span className={st.holdText}>
            <b>{INSPECTION.cleared.split(" · ")[0]}</b>
            <span>{INSPECTION.cleared.split(" · ").slice(1).join(" · ")}</span>
          </span>
        ) : (
          <span className={st.holdText}>
            <b>{INSPECTION.hold}</b>
            <span>
              {open.length} open {open.length === 1 ? "check" : "checks"} must pass first: {open.map((c) => c.grid).join(" and ")}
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

function RegisterCard({ p, cue }: { p: number; cue?: ScreenProps["cue"] }) {
  const r = POUR_REGISTER;
  return (
    <Card
      title="Pour register"
      id="register"
      className={st.register}
      action={
        <Chip tone="slate" line dot={false}>
          This pour: {INSPECTION.cubes.total} cubes ({INSPECTION.cubes.d7} + {INSPECTION.cubes.d28})
        </Chip>
      }
      style={{ ...rise(p, 0.11), ...ringFor(cue, "register") }}
    >
      <ul className={st.regList}>
        <li>
          <span>
            <b>Last pour</b>
            {r.last.date} · {r.last.where}
          </span>
          <b className={st.regFig}>
            {r.last.m3} m³ <small>{r.last.mix}</small>
          </b>
        </li>
        <li>
          <span>
            <b>7-day cubes</b>
            Tested {r.cubes7.date}, average
          </span>
          <b className={st.regFig}>
            {r.cubes7.avg} <small>{r.cubes7.unit}</small>
          </b>
        </li>
        <li>
          <span>
            <b>28-day cubes</b>
            Last pour&apos;s, due {r.cubes28.date}
          </span>
          <Chip tone="amber">{r.cubes28.note}</Chip>
        </li>
      </ul>
    </Card>
  );
}

/** Minutes after midnight from "9:00 am" or "1:00 pm" */
const minsOf = (t: string) => {
  const [hm, ap] = t.split(" ");
  const [h, m] = hm.split(":").map(Number);
  return ((h % 12) + (ap === "pm" ? 12 : 0)) * 60 + m;
};
const PTW_FROM = minsOf(SAFETY.permit.from);
const PTW_TO = minsOf(SAFETY.permit.to);
const PTW_LEFT = PTW_TO - TODAY.now;
const leftText = (m: number) => `${Math.floor(m / 60)} h ${m % 60} min`;

function SafetyToday({ on, p, cue }: { on?: (a: QualityAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const t = SAFETY.toolbox;
  return (
    <Card
      title="Safety today"
      id="safetyToday"
      className={st.safetyToday}
      action={
        <Tap className={st.linkBtn} onClick={on ? () => on({ type: "tab", tab: "safety" }) : undefined}>
          Open Safety
        </Tap>
      }
      style={{ ...rise(p, 0.14), ...ringFor(cue, "safetyToday") }}
    >
      <ul className={st.miniList}>
        <li>
          <Users aria-hidden strokeWidth={2} />
          <span>
            Toolbox talk {t.at}: <b>{t.attended} of {t.of}</b>
          </span>
          <Chip tone="green" small>
            Done
          </Chip>
        </li>
        <li>
          <Flame aria-hidden strokeWidth={2} />
          <span>
            {SAFETY.permit.id}, {SAFETY.permit.kind.toLowerCase()}
          </span>
          <Chip tone="blue" small>
            Until {SAFETY.permit.to}
          </Chip>
        </li>
        <li>
          <TriangleAlert aria-hidden strokeWidth={2} />
          <span>Near miss {SAFETY.nearMiss.id}</span>
          <Chip tone="green" small>
            {SAFETY.nearMiss.status}
          </Chip>
        </li>
      </ul>
    </Card>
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
  return (
    <div className={st.safety}>
      <Card title="Toolbox talk" sub={`Today ${t.at} · ${P102.id} · ${t.topic}`} id="toolbox" action={<Chip tone="green">Done</Chip>} style={{ ...rise(p, 0.04), ...ringFor(cue, "toolbox") }}>
        <div className={st.bigPair}>
          <span className={st.bigFig}>
            {countUp(t.attended, p)}
            <small> of {t.of}</small>
          </span>
          <span className={st.bigLabel}>workers on the talk sheet</span>
        </div>
        <Progress value={(t.attended / t.of) * easeOutCubic(span(p, 0.1, 0.9))} h={10} tone="green" style={{ marginTop: u(12) }} />
        <ul className={st.miniList} style={{ marginTop: u(14) }}>
          <li>
            <Clock3 aria-hidden strokeWidth={2} />
            <span>
              <b>{t.late}</b> came late and were told after
            </span>
          </li>
          <li>
            <HardHat aria-hidden strokeWidth={2} />
            <span>
              Helmets issued{" "}
              <b>
                {SAFETY.helmets.issued} of {SAFETY.helmets.of}
              </b>
            </span>
            <Chip tone="green" small>
              All
            </Chip>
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
        <ul className={st.miniList} style={{ marginTop: u(10) }}>
          <li>
            <ShieldCheck aria-hidden strokeWidth={2} />
            <span>{pt.fireWatch}; the permit closes itself at {pt.to}</span>
          </li>
        </ul>
      </Card>
      <Card
        title={`Near miss ${nm.id}`}
        sub={`${nm.when} · 3rd floor, east edge`}
        id="nearMiss"
        className={st.nearMiss}
        action={<Chip tone="green">{nm.status}</Chip>}
        style={{ ...rise(p, 0.1), ...ringFor(cue, "nearMiss") }}
      >
        <div className={st.nmBody}>
          <div className={st.nmText}>
            <p className={st.nmWhat}>{nm.what}</p>
            <ol className={st.nmSteps}>
              <li>
                <i className={toneClass("red")}>1</i>
                <span>
                  <b>Reported</b>
                  {nm.when}, by the safety officer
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
              <Photo kind="edge" at={nmTime} by="SO" label="Before: the open slab edge" />
              <figcaption>
                <b>Before</b> {nmDay}
              </figcaption>
            </figure>
            <figure>
              <Photo kind="edgeFixed" at={fixDay} by="SO" label="After: toe boards and edge netting" />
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

const GX = (i: number) => 70 + i * 84;
const GY = (j: number) => 46 + j * 58;
const COLS = ["A", "B", "C", "D", "E", "F"];

/** A revision cloud around a box: a ring of small arcs */
function cloud(x: number, y: number, w: number, h: number, r = 9): string {
  const pts: [number, number][] = [];
  const nx = Math.max(2, Math.round(w / (r * 2)));
  const ny = Math.max(2, Math.round(h / (r * 2)));
  for (let i = 0; i < nx; i++) pts.push([x + (w * i) / nx, y]);
  for (let i = 0; i < ny; i++) pts.push([x + w, y + (h * i) / ny]);
  for (let i = 0; i < nx; i++) pts.push([x + w - (w * i) / nx, y + h]);
  for (let i = 0; i < ny; i++) pts.push([x, y + h - (h * i) / ny]);
  return `M${pts[0][0]} ${pts[0][1]}` + pts.map((_, i) => { const [ex, ey] = pts[(i + 1) % pts.length]; return `A${r} ${r} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`; }).join("") + "Z";
}

/** STR-204, the 4th floor deck's reinforcement, drawn: grids A to F and 1 to 6, the east cantilever, RFI-014's pin */
function DeckDrawing({ rev, rfiOpen }: { rev: "B" | "C"; rfiOpen: boolean }) {
  const old = rev !== DRAWINGS.current.rev;
  const x0 = GX(0);
  const x1 = GX(5);
  const y0 = GY(0);
  const y1 = GY(5);
  const cx0 = x1;
  const cx1 = x1 + 70;
  const cy0 = GY(1);
  const cy1 = GY(4);
  const bars: string[] = [];
  for (let x = x0 + 12; x < x1; x += 21) bars.push(`M${x} ${y0}V${y1}`);
  for (let y = y0 + 12; y < y1; y += 21) bars.push(`M${x0} ${y}H${x1}`);
  const extra: string[] = [];
  for (let y = cy0 + 8; y < cy1; y += 9) extra.push(`M${x1 - 40} ${y}H${cx1 - 6}`);
  const outline = `M${x0} ${y0}H${x1}V${cy0}H${cx1}V${cy1}H${x1}V${y1}H${x0}Z`;
  const pin = { x: GX(2), y: GY(3) };
  return (
    <svg viewBox="0 0 600 360" className={st.drawSvg} role="img" aria-label={`${DRAWINGS.current.id} Rev ${rev}, a drawing of the 4th floor deck reinforcement (sample)`}>
      <g opacity={old ? 0.55 : 1}>
        {COLS.map((c, i) => (
          <g key={c}>
            <line x1={GX(i)} x2={GX(i)} y1={18} y2={y1 + 8} stroke="#8D99AE" strokeWidth="0.9" strokeDasharray="8 3 2 3" />
            <circle cx={GX(i)} cy={14} r={10} fill="#FFFFFF" stroke="#4B5260" strokeWidth="1.2" />
            <text x={GX(i)} y={18} fontSize="11" fontWeight="600" textAnchor="middle" fill="#15181E">
              {c}
            </text>
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5].map((j) => (
          <g key={j}>
            <line x1={30} x2={cx1 + 8} y1={GY(j)} y2={GY(j)} stroke="#8D99AE" strokeWidth="0.9" strokeDasharray="8 3 2 3" />
            <circle cx={26} cy={GY(j)} r={10} fill="#FFFFFF" stroke="#4B5260" strokeWidth="1.2" />
            <text x={26} y={GY(j) + 4} fontSize="11" fontWeight="600" textAnchor="middle" fill="#15181E">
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
            <path d={cloud(x1 - 48, cy0 - 2, cx1 - x1 + 56, cy1 - cy0 + 4)} fill="none" stroke="#C9372C" strokeWidth="1.6" />
            <path d={`M${cx1 + 4} ${cy0 - 26}l9 15h-18Z`} fill="#FFFFFF" stroke="#C9372C" strokeWidth="1.4" />
            <text x={cx1 + 4} y={cy0 - 14} fontSize="9.5" fontWeight="700" textAnchor="middle" fill="#C9372C">
              C
            </text>
          </>
        )}
        <text x={(x1 + cx1) / 2} y={cy1 + 18} fontSize="11" textAnchor="middle" fill="#4B5260">
          East cantilever
        </text>
      </g>
      {old && (
        <g transform="rotate(-14 300 190)">
          <rect x="170" y="160" width="260" height="52" rx="8" fill="rgb(255 255 255 / 0.85)" stroke="#C9372C" strokeWidth="2.4" />
          <text x="300" y="194" fontSize="22" fontWeight="700" textAnchor="middle" fill="#C9372C" letterSpacing="2">
            SUPERSEDED
          </text>
        </g>
      )}
      {!old && (
        <g>
          <circle cx={pin.x} cy={pin.y} r="15" fill="rgb(255 184 28 / 0.25)" />
          <path d={`M${pin.x} ${pin.y}c-8-9-11-13-11-18a11 11 0 0 1 22 0c0 5-3 9-11 18Z`} fill={rfiOpen ? "#FFB81C" : "#1A7A43"} stroke="#15181E" strokeWidth="1.3" />
          <circle cx={pin.x} cy={pin.y - 18} r="3.6" fill="#15181E" />
          <rect x={pin.x + 14} y={pin.y - 34} width="72" height="22" rx="6" fill="#15181E" />
          <text x={pin.x + 50} y={pin.y - 19} fontSize="11.5" fontWeight="600" textAnchor="middle" fill="#FFFFFF">
            {RFIS[0].id}
          </text>
        </g>
      )}
    </svg>
  );
}

function DrawingsTab({ s, on, p, cue }: { s: QualityState; on?: (a: QualityAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const d = DRAWINGS.current;
  const old = s.rev !== d.rev;
  const drafted = s.rfi ? OPEN_CHECKS.find((c) => c.id === s.rfi) : undefined;
  const maxKind = Math.max(...DRAWINGS.byKind.map((k) => k.n));
  return (
    <div className={st.split}>
      <section className={cx(kitStyles.card, kitStyles.grid, st.drawing)} data-box="drawing" style={{ ...rise(p, 0.04), ...ringFor(cue, "drawing") }}>
        <div className={st.cardHead}>
          <span>
            <h3 className={st.cardTitle}>
              {d.id} · {d.title}
            </h3>
            <span className={st.cardSub}>{old ? `Rev ${d.superseded} · superseded by Rev ${d.rev}` : `Rev ${d.rev} · ${d.status.toLowerCase()} · ${d.date}`}</span>
          </span>
          <span className={st.revs} data-box="revs" role={on ? "radiogroup" : undefined} aria-label={on ? "Revision" : undefined} style={ringFor(cue, "revs")}>
            {([d.superseded, d.rev] as ("B" | "C")[]).map((r) => {
              const chosen = s.rev === r;
              const cls = cx(st.rev, chosen && st.revOn, r !== d.rev && st.revOld);
              const body = (
                <>
                  Rev {r}
                  <small>{r === d.rev ? "Current" : "Old"}</small>
                </>
              );
              return on ? (
                <button key={r} type="button" role="radio" aria-checked={chosen} className={cls} onClick={() => on({ type: "rev", rev: r })}>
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
          <DeckDrawing rev={s.rev} rfiOpen />
        </div>
        <p className={cx(st.revNote, old ? toneClass("red") : toneClass("blue"))}>
          {old ? <TriangleAlert aria-hidden strokeWidth={2} /> : <Layers aria-hidden strokeWidth={2} />}
          {old ? (
            <span>
              <b>Rev {d.superseded} is old.</b> {d.note}. Rev {d.rev} adds: {d.change.toLowerCase()}.
            </span>
          ) : (
            <span>
              <b>What changed from Rev {d.superseded}:</b> {d.change.toLowerCase()} (in the cloud). {d.note}.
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
          <ul className={st.rfiList}>
            {drafted && (
              <li className={st.rfiRow}>
                <span className={st.rfiTop}>
                  <b>{NEXT_RFI}</b>
                  <Chip tone="slate">Draft</Chip>
                </span>
                <span className={st.rfiQ}>{drafted.note}. Can we fix it on site before the pour?</span>
                <span className={st.rfiMeta}>From {INSPECTION.id} · {P102.pm} sends it</span>
              </li>
            )}
            {RFIS.map((r) => (
              <li key={r.id} className={st.rfiRow}>
                <span className={st.rfiTop}>
                  <b>{r.id}</b>
                  <Chip tone={r.tone}>{r.status}</Chip>
                </span>
                <span className={st.rfiQ}>{r.question}</span>
                <span className={st.rfiMeta}>
                  Raised {r.date}
                  {r.status === "Open" && (
                    <>
                      {" "}
                      · answer due <b>{r.due}</b> · {r.impact.toLowerCase().replace("cost or time impact", "cost or time")}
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
  { name: "Passage", x: 0.58, y: 0.3, w: 0.14, h: 0.42 },
  { name: "Bedroom 2", x: 0.72, y: 0.3, w: 0.28, h: 0.26 },
  { name: "Bath 2", x: 0.72, y: 0.56, w: 0.28, h: 0.16 },
  { name: "Bedroom 3", x: 0.58, y: 0.72, w: 0.42, h: 0.28 },
];
const PW = 600;
const PH = 380;

const snagKind = (x: Snag): PhotoKind => {
  const t = x.text.toLowerCase();
  if (/ceiling|crack/.test(t)) return "ceiling";
  if (/switch/.test(t)) return "switch";
  if (/silicone|grout|tap|mirror/.test(t)) return "tile";
  if (/paint|skirting|curtain/.test(t)) return "wall";
  return "cabinet";
};

function SnagsTab({ s, on, p, cue }: { s: QualityState; on?: (a: QualityAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const sel = SNAGS.find((x) => x.id === s.pin);
  const closed = SNAGS.length - OPEN_SNAGS.length;
  return (
    <div className={st.split}>
      <section className={cx(kitStyles.card, st.planCard)} data-box="plan" style={{ ...rise(p, 0.04), ...ringFor(cue, "plan") }}>
        <div className={st.cardHead}>
          <span>
            <h3 className={st.cardTitle}>
              {P103.id} · {P103.name}
            </h3>
            <span className={st.cardSub}>
              Snags before handover {P103.endLabel} · {SNAGS.length} in all
            </span>
          </span>
          <span className={st.pinKey}>
            <span>
              <i className={st.keyRed} aria-hidden /> {OPEN_SNAGS.length} open
            </span>
            <span>
              <i className={st.keyGreen} aria-hidden /> {closed} closed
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
                  <text x={r.la ? r.x * PW + 8 : (r.x + r.w) * PW - 8} y={(r.y + r.h) * PH - 9} fontSize="11.5" fontWeight="500" fill="#5B6270" textAnchor={r.la ? "start" : "end"}>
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
            const n = i + 1;
            return (
              <Tap
                key={x.id}
                className={cx(st.pin, x.open ? st.pinOpen : st.pinClosed, chosen && st.pinOn)}
                onClick={on ? () => on({ type: "pin", id: x.id }) : undefined}
                label={`${x.id}, ${x.text}, ${x.open ? "open" : "closed"}`}
                pressed={on ? chosen : undefined}
                style={{ left: `${(x.x * 100).toFixed(1)}%`, top: `${(x.y * 100).toFixed(1)}%` }}
                box={`pin-${x.id}`}
              >
                <i aria-hidden>{n}</i>
              </Tap>
            );
          })}
        </div>
        <p className={st.planHint}>Tap a pin to see its photo, who fixes it and by when.</p>
      </section>
      <div className={st.col}>
        <section className={cx(kitStyles.card, st.snag)} data-box="snag" style={{ ...rise(p, 0.07), ...ringFor(cue, "snag") }}>
          {sel ? (
            <>
              <Photo kind={snagKind(sel)} alt={sel.open ? 0 : 1} at={SNAG_WALK.date} by={SNAG_WALK.initials} label={sel.text} className={st.snagPhoto} />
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
                  <span>
                    <b>{sel.owner}</b> fixes it
                  </span>
                </span>
                <span className={st.snagDue}>
                  <Clock3 aria-hidden strokeWidth={2} />
                  {sel.open ? (
                    <>
                      Due <b>{sel.due}</b>
                    </>
                  ) : (
                    sel.due
                  )}
                </span>
              </div>
            </>
          ) : (
            <p className={st.empty}>Tap a pin on the plan to see its photo, who fixes it and by when.</p>
          )}
        </section>
        <Card title="Open snags" sub={`${OPEN_SNAGS.length} of ${SNAGS.length} · ${closed} closed`} id="openSnags" className={st.openSnags} style={{ ...rise(p, 0.1), ...ringFor(cue, "openSnags") }}>
          <ul className={st.snagList}>
            {OPEN_SNAGS.map((x) => {
              const n = SNAGS.indexOf(x) + 1;
              const chosen = x.id === s.pin;
              return (
                <li key={x.id}>
                  <Tap className={cx(st.snagRow, chosen && st.snagRowOn)} onClick={on ? () => on({ type: "pin", id: x.id }) : undefined} label={on ? `${x.id}: ${x.text}` : undefined} pressed={on ? chosen : undefined}>
                    <i className={st.snagNum} aria-hidden>
                      {n}
                    </i>
                    <span className={st.snagRowText}>
                      <b>{x.text}</b>
                      <span>
                        {x.room} · {x.owner} · due {x.due}
                      </span>
                    </span>
                  </Tap>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </div>
  );
}

/* ———————————————— quality: the page ———————————————— */

export function QualityPage({ p = 1, s = QUALITY_DEFAULT, on, cue }: ScreenProps<QualityState, QualityAction>) {
  const open = INSPECTION.counts.open - s.ticked.length;
  const kicker = s.tab === "snags" ? `${P103.id} · ${P103.name} · ${TODAY.short}` : `${P102.id} · ${P102.name} · ${TODAY.short}`;
  return (
    <>
      <TopBar
        kicker={kicker}
        title="Quality and safety"
        user={GOPIKA.name}
        search={null}
        newLabel={null}
        actions={
          <span className={st.who}>
            <Wrench aria-hidden strokeWidth={2} />
            {GOPIKA.role}
          </span>
        }
      />
      <Page className={st.quality}>
        <BigTabs s={s} on={on} open={open} cue={cue} />
        {s.tab === "quality" && (
          <div className={st.split}>
            <Checklist s={s} on={on} p={p} cue={cue} />
            <div className={st.col}>
              <HoldCard s={s} p={p} cue={cue} />
              <RegisterCard p={p} cue={cue} />
              <SafetyToday on={on} p={p} cue={cue} />
            </div>
          </div>
        )}
        {s.tab === "safety" && <SafetyTab p={p} cue={cue} />}
        {s.tab === "drawings" && <DrawingsTab s={s} on={on} p={p} cue={cue} />}
        {s.tab === "snags" && <SnagsTab s={s} on={on} p={p} cue={cue} />}
        <Toast show={!!s.toast}>
          <CircleCheck aria-hidden strokeWidth={2} />
          {s.toast}
        </Toast>
      </Page>
    </>
  );
}
