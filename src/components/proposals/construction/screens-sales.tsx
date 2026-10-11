/**
 * Lintora's sales screens (docs/research/construction-2026-10-11/screens.md §3.2 and §3.3): Leads and sales (screen
 * 2, Haris C.'s desktop browser) and Estimate and BOQ (screen 3, Sreeja V.'s laptop). Each exports its page, its
 * state, its actions, its default, its reducer and the boxes the tour zooms to (design pixels on the 1280 x 760
 * canvas; the page body is the kit's BODY, x 224 to 1264, y 84 to 748). Every figure comes from data.ts; the few
 * worked out here (a column's total, a profit step's price) are sums and products of data.ts figures.
 *
 * Pure and server-safe: no hooks, no clock, no randomness. The viewer passes `s` and `on`; print, the hero and the
 * tour pass neither, and every control is then inert. The leads board's drag reads the pointer only inside its
 * handlers (the viewer); the tour lifts Sameer T.'s card with `cue.k.lift` (0 to 1) instead.
 *
 * This file also holds the small viewer helpers the owner's and the delivery screens share (the kit is not theirs to
 * change): `sheetRef` and `escapeTo` (a sheet takes the keyboard, Escape closes it, and on a phone it comes into
 * view), `revealRef`, `inViewRef` and `edgePan` (the same care for pop-ups, toasts and dragged cards on a phone,
 * where the viewer shows half of a desk screen and pans it). They touch the page only inside refs and handlers.
 */
import type { KeyboardEvent, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Calculator,
  Check as CheckIcon,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  CircleX,
  ClipboardList,
  Eye,
  EyeOff,
  FileText,
  Footprints,
  Globe,
  GripVertical,
  Info,
  Lock,
  MapPin,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  Phone,
  Plus,
  Search,
  Send,
  TriangleAlert,
  Trophy,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  COMPANY,
  ESTIMATE,
  ESTIMATE_PLAN,
  ESTIMATE_V1,
  FRAME_ITEMS,
  LEADS_MONTH,
  LEAD_CARDS,
  LEAD_SOURCES,
  PIPELINE,
  QUICK_RATES,
  RATE_M25,
  RULES,
  SAMEER,
  SAMEER_BUDGET,
  STAFF,
  STARTING_SOON,
  TODAY,
  sum,
  type FinishId,
  type LeadCard,
  type LeadSource,
  type ScreenId,
  type StageId,
} from "./data";
import { Avatar } from "./art";
import { area, countUp, days, easeOutCubic, indian, inr, span } from "./format";
import { Btn, CHART, Card, Chip, IconBtn, Page, Segmented, TONES, TopBar, WhatsAppBubble, WhatsAppThread, cueK, cx, kitStyles, ringFor, rise, toneClass, u, type Box, type ScreenProps, type Tone } from "./kit";
import sl from "./sales.module.css";

/* ———————————————— shared ———————————————— */

/** A request to the viewer to open another screen (the lead's estimate opens screen 3) */
export type SalesGo = { screen: ScreenId; ref?: string };

const HARIS = STAFF.haris;
const SREEJA = STAFF.sreeja;
const ANIL = STAFF.anil;
/** The project a won Sameer T. becomes ("P-107"), read from the Confirm sheet's own words */
const NEW_PROJECT = SAMEER.wonSheet.ask.match(/P-\d+/)?.[0] ?? "";

/** The box around `el` that scrolls sideways: on a phone, the viewer's panned desk screen (none on wider panels) */
function panOf(el: HTMLElement): HTMLElement | null {
  for (let n = el.parentElement; n; n = n.parentElement) {
    if (n.scrollWidth <= n.clientWidth + 1) continue;
    const flow = getComputedStyle(n).overflowX;
    if (flow === "auto" || flow === "scroll") return n;
  }
  return null;
}

/**
 * On a phone the viewer shows about half of a desk screen and pans it sideways, so a sheet or a pop-up can open out
 * of view. This slides the panned screen until `el` shows whole (its start, when it is wider than the panel), and
 * returns the way back. A ref's job in the viewer only: print, the hero and the tour never call it.
 */
export function reveal(el: HTMLElement): () => void {
  const pan = panOf(el);
  if (!pan) return () => {};
  const view = pan.getBoundingClientRect();
  const box = el.getBoundingClientRect();
  const pad = 10;
  const d = box.width + pad * 2 >= view.width || box.left < view.left + pad ? box.left - view.left - pad : box.right > view.right - pad ? box.right - view.right + pad : 0;
  if (Math.abs(d) < 2) return () => {};
  const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const from = pan.scrollLeft;
  pan.scrollTo({ left: from + d, behavior });
  return () => pan.scrollTo({ left: from, behavior });
}

/**
 * A card dragged by a finger on a phone: near the panel's left or right edge the viewer's panned screen slides that
 * way, so the card can reach a column that was out of view. `at(x)` takes the finger's place on each move, `shift()`
 * is how far the screen has slid since the drag began (CSS px: the card's own offset adds it) and `onSlide` runs
 * after each slide. Nothing happens on wider panels, where the screen does not pan.
 */
export function edgePan(el: HTMLElement, onSlide: () => void) {
  const pan = panOf(el);
  const from = pan?.scrollLeft ?? 0;
  const EDGE = 40;
  const STEP = 8;
  let x = 0;
  let raf = 0;
  let live = false;
  const step = () => {
    raf = 0;
    if (!pan || !live) return;
    const view = pan.getBoundingClientRect();
    const d = x > view.right - EDGE ? STEP : x < view.left + EDGE ? -STEP : 0;
    if (!d) return;
    const was = pan.scrollLeft;
    pan.scrollLeft = was + d;
    if (pan.scrollLeft === was) return;
    onSlide();
    raf = window.requestAnimationFrame(step);
  };
  return {
    shift: () => (pan ? pan.scrollLeft - from : 0),
    at(px: number) {
      x = px;
      live = true;
      if (pan && !raf) raf = window.requestAnimationFrame(step);
    },
    stop() {
      live = false;
      window.cancelAnimationFrame(raf);
      raf = 0;
    },
  };
}

/**
 * A toast's ref on a phone: a toast has its own place on the 1280 screen, which may be outside the half the viewer
 * shows. Then it moves sideways into view for its few seconds (the screen itself stays where the reader left it).
 */
export const inViewRef = (el: HTMLElement | null) => {
  const pan = el ? panOf(el) : null;
  if (!el || !pan) return;
  const view = pan.getBoundingClientRect();
  const box = el.getBoundingClientRect();
  const pad = 10;
  const d = box.left < view.left + pad ? view.left + pad - box.left : box.right > view.right - pad ? view.right - pad - box.right : 0;
  if (Math.abs(d) >= 1) el.style.marginLeft = `${d}px`;
};

/** A pop-up's ref: bring it into view on a phone, and take the screen back when it closes */
export const revealRef = (el: HTMLElement | null) => (el ? reveal(el) : undefined);

/**
 * A sheet's ref (the viewer only): the sheet takes the keyboard when it opens and comes into view on a phone; when
 * it closes, the keyboard goes back to what opened it and the screen slides back. Escape closes it (escapeTo).
 */
export const sheetRef = (el: HTMLElement | null) => {
  if (!el) return undefined;
  const opener = document.activeElement instanceof HTMLElement && !el.contains(document.activeElement) ? document.activeElement : null;
  if (!el.contains(document.activeElement)) el.focus({ preventScroll: true });
  const back = reveal(el);
  return () => {
    back();
    if (opener?.isConnected && (document.activeElement === document.body || el.contains(document.activeElement))) opener.focus({ preventScroll: true });
  };
};
export const escapeTo = (fn?: () => void) => (fn ? (e: KeyboardEvent) => e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), fn()) : undefined);

/** Enter or Space presses an element that acts as a button */
const press = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

/* ═══════════════════════════════ 2. Leads and sales ═══════════════════════════════ */

/** Where a card can be dropped: an open stage, or Won (Sameer T. becomes a project) */
export type LeadsDrop = StageId | "won";
export type LeadsState = {
  /** a source chip, or null for all sources */
  source: LeadSource | null;
  /** the quick estimate's finish */
  finish: FinishId;
  /** cards moved to another open stage in this visit */
  moved: Readonly<Record<string, StageId>>;
  /** the card being dragged and the drop target under the pointer */
  drag: { id: string; to: LeadsDrop | null } | null;
  /** the "Create project" Confirm sheet */
  sheet: boolean;
  /** Sameer T. won: the project is made */
  won: boolean;
  /** the lead's panel: the timeline, or the AR-04 WhatsApp follow-up */
  panel: "timeline" | "whatsapp";
  sent: boolean;
  /** what the last move did (a short line that goes by itself); `n` counts the notes, so each one is drawn anew */
  note: LeadsNote | null;
  go: SalesGo | null;
};
export type LeadsNote = { n: number; text: string; tone: "ok" | "wait" };
export type LeadsAction =
  | { type: "source"; source: LeadSource | null }
  | { type: "finish"; finish: FinishId }
  | { type: "drag"; id: string; to: LeadsDrop | null }
  | { type: "drop" }
  | { type: "cancel" }
  | { type: "move"; id: string; dir: 1 | -1 }
  | { type: "sheet"; open: boolean }
  | { type: "confirm" }
  | { type: "panel"; panel: LeadsState["panel"] }
  | { type: "send" }
  | { type: "go"; screen: ScreenId; ref?: string }
  /** the viewer followed `go`: drop the request so the screen reads fresh on return */
  | { type: "settle" }
  /** note `n` has had its time on screen */
  | { type: "dismiss"; n: number };

export const LEADS_DEFAULT: LeadsState = { source: null, finish: SAMEER.quick.finish, moved: {}, drag: null, sheet: false, won: false, panel: "timeline", sent: false, note: null, go: null };

const STAGE_ORDER: readonly LeadsDrop[] = [...PIPELINE.map((x) => x.id), "won"];
const STAGE_LABEL: Record<LeadsDrop, string> = { ...(Object.fromEntries(PIPELINE.map((x) => [x.id, x.label])) as Record<StageId, string>), won: "Won" };
const cardOf = (id: string) => LEAD_CARDS.find((c) => c.id === id) ?? LEAD_CARDS[0];
const stageOf = (s: LeadsState, c: LeadCard): LeadsDrop => (c.id === SAMEER.card && s.won ? "won" : (s.moved[c.id] ?? c.stage));

/** A new note: every other action clears the one before it, so a note never outlives the move it tells of */
const noteOf = (s: LeadsState, text: string, tone: LeadsNote["tone"] = "ok"): LeadsNote => ({ n: (s.note?.n ?? 0) + 1, text, tone });

export function leadsReduce(s: LeadsState, a: LeadsAction): LeadsState {
  switch (a.type) {
    case "source":
      return { ...s, source: a.source === s.source ? null : a.source, note: null };
    case "finish":
      return a.finish === s.finish && !s.note ? s : { ...s, finish: a.finish, note: null };
    case "drag":
      return s.drag?.id === a.id && s.drag.to === a.to ? s : { ...s, drag: { id: a.id, to: a.to }, note: null };
    case "cancel":
      return { ...s, drag: null, note: null };
    case "move": {
      const i = STAGE_ORDER.indexOf(stageOf(s, cardOf(a.id)));
      const n = Math.max(0, Math.min(STAGE_ORDER.length - 1, i + a.dir));
      return leadsReduce({ ...s, drag: { id: a.id, to: STAGE_ORDER[n] } }, { type: "drop" });
    }
    case "drop": {
      if (!s.drag) return s;
      const { id, to } = s.drag;
      const c = cardOf(id);
      const from = stageOf(s, c);
      if (!to || to === from || from === "won") return { ...s, drag: null, note: null };
      if (to === "won") return id === SAMEER.card ? { ...s, drag: null, sheet: true, note: null } : { ...s, drag: null, note: noteOf(s, `${c.name} needs an approved estimate first`, "wait") };
      const moved = { ...s.moved };
      if (to === c.stage) delete moved[id];
      else moved[id] = to;
      return { ...s, drag: null, moved, note: noteOf(s, `${c.name} moved to ${STAGE_LABEL[to]}`) };
    }
    case "sheet":
      return { ...s, sheet: a.open, drag: null, note: null };
    case "confirm":
      return s.won ? { ...s, sheet: false, note: null } : { ...s, sheet: false, won: true, note: noteOf(s, SAMEER.wonSheet.done) };
    case "panel":
      return { ...s, panel: a.panel, note: null };
    case "send":
      // no note: the panel itself turns to "Sent" beside the message
      return s.sent && !s.note ? s : { ...s, sent: true, note: null };
    case "go":
      // no note: the viewer opens the estimate at once, and a note here would still show on the way back
      return { ...s, go: { screen: a.screen, ref: a.ref }, note: null };
    case "settle":
      return s.go || s.note ? { ...s, go: null, note: null } : s;
    case "dismiss":
      return s.note?.n === a.n ? { ...s, note: null } : s;
  }
}

/** Camera targets on the 1280 x 760 canvas (checked against the DOM on /dev/cx-sales) */
export const LEADS_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  sources: { x: 224, y: 84, w: 805, h: 28 },
  board: { x: 224, y: 122, w: 1040, h: 240 },
  "col-new": { x: 224, y: 122, w: 167, h: 240 },
  "col-negotiation": { x: 1097, y: 122, w: 167, h: 240 },
  sameer: { x: 1104, y: 180, w: 153, h: 73 },
  strip: { x: 224, y: 372, w: 1040, h: 36 },
  won: { x: 748, y: 372, w: 516, h: 36 },
  lead: { x: 224, y: 418, w: 592, h: 330 },
  quick: { x: 610, y: 492, w: 188, h: 240 },
  timeline: { x: 828, y: 418, w: 436, h: 330 },
  whatsapp: { x: 1145, y: 716, w: 101, h: 28 },
  /** with `sheet` set */
  sheet: { x: 844, y: 84, w: 420, h: 664 },
  createBtn: { x: 1112, y: 696, w: 130, h: 36 },
}

/* ———————————————— Leads: pieces ———————————————— */

const SOURCE_ICON: Record<LeadSource, LucideIcon> = { meta: Megaphone, whatsapp: MessageCircle, website: Globe, referral: Users, google: Search, walkin: Footprints };
const SOURCE_NAME = Object.fromEntries(LEAD_SOURCES.map((x) => [x.id, x.label])) as Record<LeadSource, string>;
const OWNER = { HC: STAFF.haris, AM: STAFF.ann } as const;
const STAGE_TONE: Record<StageId, Tone> = { new: "slate", contacted: "blue", visit: "blue", requirement: "blue", estimate: "amber", negotiation: "green" };
/** The lost reasons as the board's footer says them */
const LOST_SHORT: Record<string, string> = { Price: "price", "Chose another builder": "another builder", "Plot or loan issue": "plot or loan" };
/** Cards a column shows before "+ more" */
const SHOWN = 2;
/** How far the tour's lift carries Sameer T.'s card: from the top of Negotiation down onto the Won strip, design px */
const LIFT_DROP = 168;
/** The timeline's icons, in SAMEER.timeline's order: the ad, the welcome, the call, the visit, the sheet, v1, the ask, v2, today */
const STEP_ICON: readonly LucideIcon[] = [Megaphone, MessageCircle, Phone, MapPin, ClipboardList, Calculator, MessagesSquare, Calculator, Phone];
const STEP_TONE: readonly Tone[] = ["slate", "green", "blue", "blue", "blue", "slate", "amber", "green", "amber"];
const AR04 = RULES.find((r) => r.id === "AR-04");

/** The drop target under the pointer (a column or the Won strip), from the elements' data-drop */
function dropAt(x: number, y: number): LeadsDrop | null {
  for (const n of document.elementsFromPoint(x, y)) {
    const d = n instanceof HTMLElement ? n.dataset.drop : undefined;
    if (d) return d as LeadsDrop;
  }
  return null;
}

/** How long a finger rests on a card before the card lifts (ms), and how far it may stray in that time (CSS px) */
const PRESS_MS = 320;
const PRESS_SLOP = 8;

/**
 * Drag a card with the pointer: it follows the pointer, the target lights, and the reducer moves it on release. A
 * mouse lifts the card as soon as it moves. A finger lifts it after a short press, so a swipe that starts on a card
 * still pans the screen and scrolls the page (the same pattern as the team boards).
 */
function startDrag(e: ReactPointerEvent<HTMLElement>, id: string, on: (a: LeadsAction) => void) {
  if (e.button !== 0) return;
  const el = e.currentTarget;
  const x0 = e.clientX;
  const y0 = e.clientY;
  const r = el.getBoundingClientRect();
  const scale = el.offsetWidth ? r.width / el.offsetWidth : 1;
  const touch = e.pointerType === "touch";
  let lifted = false;
  let timer = 0;
  let last: LeadsDrop | null | undefined;
  let at = { x: x0, y: y0 };
  const follow = (x: number, y: number) => {
    at = { x, y };
    el.style.transform = `translate(${(x - x0 + slide.shift()) / scale}px, ${(y - y0) / scale}px) rotate(-1.5deg)`;
    const to = dropAt(x, y);
    if (to !== last) {
      last = to;
      on({ type: "drag", id, to });
    }
  };
  // on a phone the panned screen slides when the card nears the panel's edge, so it can reach the next columns
  const slide = edgePan(el, () => follow(at.x, at.y));
  const lift = (x: number, y: number) => {
    lifted = true;
    el.style.pointerEvents = "none";
    el.style.zIndex = "30";
    follow(x, y);
  };
  // once the card is in the hand, the finger moves the card and not the page
  const hold = (ev: TouchEvent) => {
    if (lifted && ev.cancelable) ev.preventDefault();
  };
  const move = (ev: PointerEvent) => {
    const far = Math.hypot(ev.clientX - x0, ev.clientY - y0);
    if (lifted) {
      follow(ev.clientX, ev.clientY);
      slide.at(ev.clientX);
    } else if (touch) {
      // a swipe, not a press: leave it to the screen
      if (far > PRESS_SLOP) end(false);
    } else if (far >= 6) lift(ev.clientX, ev.clientY);
  };
  const end = (drop: boolean) => {
    window.clearTimeout(timer);
    slide.stop();
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", cancel);
    window.removeEventListener("touchmove", hold);
    el.style.transform = "";
    el.style.zIndex = "";
    el.style.pointerEvents = "";
    if (lifted) on(drop ? { type: "drop" } : { type: "cancel" });
  };
  const up = () => end(true);
  const cancel = () => end(false);
  if (touch) {
    timer = window.setTimeout(() => lift(x0, y0), PRESS_MS);
    window.addEventListener("touchmove", hold, { passive: false });
  }
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", cancel);
}

function LeadCardView({ c, s, on, cue }: { c: LeadCard; s: LeadsState; on?: (a: LeadsAction) => void; cue?: ScreenProps["cue"] }) {
  const I = SOURCE_ICON[c.source];
  const owner = OWNER[c.owner];
  const sameer = c.id === SAMEER.card;
  const lift = sameer ? cueK(cue, "lift", 0) : 0;
  const dragging = s.drag?.id === c.id;
  const inner = (
    <>
      <span className={sl.lcTop}>
        <b className={sl.lcName}>{c.name}</b>
        <span className={sl.lcOwner} title={owner.name}>
          {c.owner}
        </span>
        <span className={sl.lcSrc} title={SOURCE_NAME[c.source]}>
          <I aria-hidden strokeWidth={2} />
        </span>
      </span>
      <span className={sl.lcPlace}>{c.place}</span>
      <span className={sl.lcFoot}>
        <span className={sl.lcArea}>{area(c.sqft)}</span>
        <span className={cx(sl.lcDays, c.time && sl.lcNow)}>{c.time ?? days(c.days)}</span>
      </span>
    </>
  );
  const cls = cx(kitStyles.kcard, sl.lc, c.time && sl.lcFresh, sameer && sl.lcSameer, (dragging || lift > 0) && kitStyles.kcardLift);
  // the tour's lift carries Sameer T.'s card down from Negotiation onto the Won strip
  const style = {
    ...(lift > 0 ? { transform: `translate(${u(-40 * easeOutCubic(lift))}, ${u(LIFT_DROP * easeOutCubic(lift))}) rotate(${(-1.5 * Math.min(1, lift * 4)).toFixed(2)}deg)`, zIndex: 20 } : null),
    ...(sameer ? ringFor(cue, "sameer") : null),
  };
  const label = `${c.name}, ${c.place}, ${area(c.sqft)}, from ${SOURCE_NAME[c.source]}, owner ${owner.name}, ${STAGE_LABEL[stageOf(s, c)]}. Drag it, or use the arrow keys, to move it.`;
  return on ? (
    <button
      type="button"
      className={cls}
      style={style}
      data-box={sameer ? "sameer" : undefined}
      data-lead={c.id}
      onPointerDown={(e) => startDrag(e, c.id, on)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          // the card moves to another column and is drawn again there: keep the keyboard on it
          const board = e.currentTarget.closest("[data-board]");
          on({ type: "move", id: c.id, dir: e.key === "ArrowRight" ? 1 : -1 });
          window.requestAnimationFrame(() => board?.querySelector<HTMLElement>(`[data-lead="${c.id}"]`)?.focus());
        }
      }}
      aria-label={label}
    >
      {inner}
    </button>
  ) : (
    <article className={cls} style={style} data-box={sameer ? "sameer" : undefined}>
      {inner}
    </article>
  );
}

function Column({ id, s, on, cue, p, i }: { id: StageId; s: LeadsState; on?: (a: LeadsAction) => void; cue?: ScreenProps["cue"]; p: number; i: number }) {
  const label = STAGE_LABEL[id];
  const all = LEAD_CARDS.filter((c) => stageOf(s, c) === id);
  const cards = all.filter((c) => !s.source || c.source === s.source);
  // a card moved here this visit shows first, so it stays in sight
  const shown = [...cards.filter((c) => s.moved[c.id] === id), ...cards.filter((c) => s.moved[c.id] !== id)].slice(0, SHOWN);
  const value = sum(cards.map((c) => c.value));
  const more = cards.length - shown.length;
  const hot = s.drag?.to === id && stageOf(s, cardOf(s.drag.id)) !== id;
  return (
    <section className={cx(sl.col, hot && sl.colHot)} data-drop={on ? id : undefined} data-box={`col-${id}`} aria-label={`${label}: ${cards.length} ${cards.length === 1 ? "lead" : "leads"}, ${inr(value)}`} style={{ ...rise(p, 0.03 * i), ...ringFor(cue, `col-${id}`) }}>
      <header className={sl.colHead}>
        <span className={sl.colTitle}>
          <i className={sl.colDot} style={{ background: TONES[STAGE_TONE[id]].dot }} aria-hidden />
          <span className={sl.colName}>{label}</span>
        </span>
        <span className={sl.colMeta}>
          {inr(value)}
          <b className={sl.colN}>{cards.length}</b>
        </span>
      </header>
      {shown.map((c) => (
        <LeadCardView key={c.id} c={c} s={s} on={on} cue={cue} />
      ))}
      {more > 0 && <span className={sl.more}>{`+ ${more} more`}</span>}
      {cards.length === 0 && <span className={sl.empty}>{s.source ? `No ${SOURCE_NAME[s.source]} leads here. Pick All sources to see the rest.` : "No leads here. Drag a card in to move it."}</span>}
    </section>
  );
}

function SourceChips({ s, on, cue }: { s: LeadsState; on?: (a: LeadsAction) => void; cue?: ScreenProps["cue"] }) {
  const items: { id: LeadSource | null; label: string; n: number; icon?: LucideIcon }[] = [{ id: null, label: "All sources", n: LEADS_MONTH.total }, ...LEAD_SOURCES.map((x) => ({ id: x.id, label: x.label, n: x.n, icon: SOURCE_ICON[x.id] }))];
  return (
    <div className={sl.chips} role={on ? "group" : undefined} aria-label={on ? "Filter the board by source" : undefined} data-box="sources" style={ringFor(cue, "sources")}>
      <span className={sl.chipsLabel}>October</span>
      {items.map((x) => {
        const chosen = s.source === x.id;
        const I = x.icon;
        const body = (
          <>
            {I && <I aria-hidden strokeWidth={2} />}
            {x.label} <b>{x.n}</b>
          </>
        );
        return on ? (
          <button key={x.label} type="button" className={cx(sl.chip, chosen && sl.chipOn)} aria-pressed={chosen} onClick={() => on({ type: "source", source: x.id })}>
            {body}
          </button>
        ) : (
          <span key={x.label} className={cx(sl.chip, chosen && sl.chipOn)}>
            {body}
          </span>
        );
      })}
    </div>
  );
}

/** The board's foot: lost this month on the left; Won on the right, where a lead is dropped to become a project */
function WonStrip({ s, on, cue, p }: { s: LeadsState; on?: (a: LeadsAction) => void; cue?: ScreenProps["cue"]; p: number }) {
  const lift = cueK(cue, "lift", 0);
  const dragging = !!s.drag || lift > 0;
  const hot = s.drag?.to === "won" || lift > 0.6;
  const won = [...(s.won ? [{ id: NEW_PROJECT, place: `${SAMEER.name}, ${SAMEER.place}` }] : []), ...STARTING_SOON.map((x) => ({ id: x.id, place: x.name.split(", ").pop() ?? x.name }))];
  return (
    <div className={sl.strip} data-box="strip" style={{ ...rise(p, 0.2), ...ringFor(cue, "strip") }}>
      <div className={sl.lost}>
        <span className={cx(sl.stripIcon, sl.stripRed)} aria-hidden>
          <CircleX strokeWidth={2} />
        </span>
        <b>Lost in October</b>
        <span className={sl.stripN}>{LEADS_MONTH.lost}</span>
        <span className={sl.stripText}>{LEADS_MONTH.lostReasons.map((r) => `${LOST_SHORT[r.label] ?? r.label} ${r.n}`).join(" · ")}</span>
      </div>
      <div className={cx(sl.won, dragging && sl.wonReady, hot && sl.wonHot)} data-drop={on ? "won" : undefined} data-box="won" style={ringFor(cue, "won")}>
        <span className={cx(sl.stripIcon, sl.stripGreen)} aria-hidden>
          <Trophy strokeWidth={2} />
        </span>
        <b>Won in October</b>
        <span className={sl.stripN}>{LEADS_MONTH.won + (s.won ? 1 : 0)}</span>
        {dragging ? (
          <span className={sl.stripDrop}>Drop here to start a project</span>
        ) : (
          <span className={sl.stripText}>
            {won.map((w, i) => (
              <span key={w.id} className={cx(sl.wonItem, i === 0 && s.won && sl.wonNew)}>
                <b>{w.id}</b> {w.place}
              </span>
            ))}
          </span>
        )}
      </div>
    </div>
  );
}

/** The plot pin: a drawn map of the plot (no real map) */
function PlotMap({ uid }: { uid: string }) {
  const id = `${uid}-plot`;
  return (
    <svg viewBox="0 0 120 84" className={sl.map} role="img" aria-label={`${SAMEER.plot}, ${SAMEER.place} (drawn, not a real map)`}>
      <defs>
        <clipPath id={id}>
          <rect width="120" height="84" rx="10" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width="120" height="84" fill="#F1EFEA" />
        <path d="M-4 66 C 30 58, 56 76, 124 52 L124 66 C 60 88, 30 70, -4 80Z" fill="#DCE6F6" />
        <path d="M18 -4 L 30 90" stroke="#FFFFFF" strokeWidth="7" />
        <path d="M-4 24 L 124 12" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M70 -4 L 78 60" stroke="#FFFFFF" strokeWidth="4" />
        <rect x="38" y="24" width="24" height="16" rx="2" fill="#E7E4DE" />
        <rect x="86" y="22" width="22" height="20" rx="2" fill="#E7E4DE" />
        <rect x="36" y="44" width="20" height="12" rx="2" fill="#E7E4DE" />
        <path d="M80 32 L102 30 L104 50 L82 52Z" fill="rgb(36 87 214 / 0.14)" stroke="#2457D6" strokeWidth="1.4" strokeDasharray="3 2" />
        <path d="M92 41 c0 -9 -12 -9 -12 0 c0 6 6 10 6 13 c0 -3 6 -7 6 -13Z" transform="translate(0 -14)" fill="#2457D6" />
        <circle cx="86" cy="27.5" r="2.3" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

function LeadPanel({ uid, s, on, p, cue }: { uid: string; s: LeadsState; on?: (a: LeadsAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const rate = QUICK_RATES.find((r) => r.id === s.finish) ?? QUICK_RATES[1];
  const value = SAMEER.sqft * rate.rate;
  const fit: { tone: Tone; text: string } = value > SAMEER_BUDGET.max ? { tone: "red", text: "Over his budget" } : value < SAMEER_BUDGET.min ? { tone: "slate", text: "Under his budget" } : { tone: "green", text: "Inside his budget" };
  const stage = stageOf(s, cardOf(SAMEER.card));
  const finish = QUICK_RATES.find((r) => r.id === SAMEER.quick.finish);
  const facts: [string, string][] = [
    ["Wants", SAMEER.what],
    ["Area", area(SAMEER.sqft)],
    ["Plot", `${SAMEER.plot}, ${SAMEER.place}`],
    ["Budget", SAMEER.budget],
    ["Finish", finish?.label ?? ""],
    ["Source", SAMEER.source],
    ["Owner", SAMEER.owner],
  ];
  const consent: [string, boolean][] = [
    ["WhatsApp", SAMEER.consent.whatsapp],
    ["Calls", SAMEER.consent.calls],
    ["Marketing", SAMEER.consent.marketing],
  ];
  return (
    <Card className={sl.lead} id="lead" style={{ ...rise(p, 0.24), ...ringFor(cue, "lead") }}>
      <div className={sl.leadHead}>
        <Avatar name={SAMEER.name} size={38} />
        <div className={sl.leadName}>
          <p>
            <b>{SAMEER.name}</b>
            {stage === "won" ? <Chip tone="green">{`Won · ${NEW_PROJECT}`}</Chip> : <Chip tone={STAGE_TONE[stage]}>{STAGE_LABEL[stage]}</Chip>}
          </p>
          <span>
            {SAMEER.card} · {SAMEER.phone} · since {SAMEER.timeline[0].when.split(",")[0]}
          </span>
        </div>
        <div className={sl.leadActs}>
          <Btn kind="ghost" small icon={FileText} onClick={on ? () => on({ type: "go", screen: "estimate", ref: ESTIMATE.id }) : undefined}>
            {`${ESTIMATE.id} v${ESTIMATE.version}`}
          </Btn>
          {stage !== "won" && (
            <Btn kind="soft" small icon={Trophy} onClick={on ? () => on({ type: "sheet", open: true }) : undefined}>
              Mark won
            </Btn>
          )}
        </div>
      </div>
      <div className={sl.leadBody}>
        <div className={sl.req}>
          <p className={sl.secLabel}>
            <ClipboardList aria-hidden strokeWidth={2} />
            Requirement sheet
          </p>
          <dl className={sl.facts}>
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={sl.plot}>
          <p className={sl.secLabel}>
            <MapPin aria-hidden strokeWidth={2} />
            Plot pin
          </p>
          <PlotMap uid={uid} />
          <p className={sl.consentTitle}>Agreed to</p>
          <ul className={sl.consent}>
            {consent.map(([k, ok]) => (
              <li key={k} className={ok ? sl.yes : sl.no}>
                {ok ? <CheckIcon aria-hidden strokeWidth={2.6} /> : <X aria-hidden strokeWidth={2.6} />}
                {k}
                <span className={kitStyles.srOnly}>{ok ? ": yes" : ": no"}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={sl.quick} data-box="quick" style={ringFor(cue, "quick")}>
          <p className={sl.secLabel}>
            <Calculator aria-hidden strokeWidth={2} />
            Quick estimate
          </p>
          <div className={sl.finishes} role={on ? "radiogroup" : undefined} aria-label={on ? "Finish" : undefined}>
            {QUICK_RATES.map((r) => {
              const chosen = r.id === s.finish;
              const body = (
                <>
                  <i className={sl.radio} aria-hidden />
                  <span>{r.label}</span>
                  <b>{inr(r.rate)}</b>
                </>
              );
              return on ? (
                <button key={r.id} type="button" role="radio" aria-checked={chosen} className={cx(sl.finish, chosen && sl.finishOn)} onClick={() => on({ type: "finish", finish: r.id })}>
                  {body}
                </button>
              ) : (
                <span key={r.id} className={cx(sl.finish, chosen && sl.finishOn)}>
                  {body}
                </span>
              );
            })}
          </div>
          <p className={sl.quickSum}>
            {area(SAMEER.sqft)} × {inr(rate.rate)}
          </p>
          <p className={sl.quickFig}>{inr(countUp(value, p))}</p>
          <Chip tone={fit.tone}>{fit.text}</Chip>
        </div>
      </div>
    </Card>
  );
}

function TimelinePanel({ s, on, p, cue }: { s: LeadsState; on?: (a: LeadsAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const steps = SAMEER.timeline;
  if (s.panel === "whatsapp")
    return (
      <Card
        className={sl.tl}
        id="timeline"
        title="WhatsApp follow-up"
        // today's message is the owner's own follow-up (day 2 after v2), written from the rule's template: not one of the rule's own runs
        sub={AR04 ? `${HARIS.name}'s own follow-up, from the ${AR04.id} template` : undefined}
        action={
          <Btn kind="ghost" small icon={ChevronLeft} onClick={on ? () => on({ type: "panel", panel: "timeline" }) : undefined}>
            Timeline
          </Btn>
        }
        style={{ ...rise(p, 0.27), ...ringFor(cue, "timeline") }}
      >
        <WhatsAppThread name={SAMEER.name} sub={`${SAMEER.phone} · WhatsApp preview`} style={{ flex: 1, minHeight: 0 }}>
          <WhatsAppBubble dir="out" from={`${HARIS.name}, ${COMPANY.name}`} time={TODAY.time} status={s.sent ? "delivered" : undefined}>
            {SAMEER.followUpText}
          </WhatsAppBubble>
        </WhatsAppThread>
        <div className={sl.waFoot}>
          <span>
            <Info aria-hidden strokeWidth={2} />
            {s.sent ? `Sent at ${TODAY.time} from the company number` : "Goes from the company number, not a personal phone"}
          </span>
          {s.sent ? (
            <Chip tone="green" icon={CircleCheck}>
              Sent
            </Chip>
          ) : (
            <Btn kind="primary" small icon={Send} onClick={on ? () => on({ type: "send" }) : undefined}>
              Send now
            </Btn>
          )}
        </div>
      </Card>
    );
  return (
    <Card className={sl.tl} id="timeline" title="Timeline" sub={`${steps.length} steps since ${steps[0].when.split(",")[0]}`} action={<Chip tone="slate" line dot={false}>{`Owner ${HARIS.name}`}</Chip>} style={{ ...rise(p, 0.27), ...ringFor(cue, "timeline") }}>
      <ol className={sl.steps}>
        {steps.map((t, i) => {
          const I = STEP_ICON[i] ?? Info;
          const last = i === steps.length - 1;
          return (
            <li key={i} className={cx(sl.step, last && sl.stepLast)}>
              <span className={cx(sl.stepDot, toneClass(STEP_TONE[i] ?? "slate"))} aria-hidden>
                <I strokeWidth={2} />
              </span>
              <span className={sl.stepText}>
                {t.what}
                <span className={sl.stepWhen}> · {t.when}</span>
              </span>
              {last && (
                <span className={sl.stepActs}>
                  {s.sent && (
                    <Chip tone="green" small>
                      WhatsApp sent
                    </Chip>
                  )}
                  <Btn kind="primary" small icon={MessageCircle} onClick={on ? () => on({ type: "panel", panel: "whatsapp" }) : undefined} id="whatsapp" style={ringFor(cue, "whatsapp")}>
                    WhatsApp
                  </Btn>
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </Card>
  );
}

function WonSheet({ s, on, cue }: { s: LeadsState; on?: (a: LeadsAction) => void; cue?: ScreenProps["cue"] }) {
  const close = on ? () => on({ type: "sheet", open: false }) : undefined;
  const advance = ESTIMATE_PLAN[0];
  return (
    <>
      <div className={sl.scrim} onClick={close} aria-hidden />
      <aside
        className={sl.sheet}
        data-box="sheet"
        role={on ? "dialog" : undefined}
        aria-modal={on ? true : undefined}
        aria-label={on ? SAMEER.wonSheet.ask : undefined}
        tabIndex={on ? -1 : undefined}
        ref={on ? sheetRef : undefined}
        onKeyDown={escapeTo(close)}
        style={ringFor(cue, "sheet")}
      >
        <div className={sl.sheetHead}>
          <div style={{ minWidth: 0 }}>
            <p className={sl.sheetKicker}>
              <Chip tone="green" icon={Trophy}>
                Won
              </Chip>
              {SAMEER.card} · {SAMEER.name}, {SAMEER.place}
            </p>
            <h3 className={sl.sheetTitle}>{SAMEER.wonSheet.ask}</h3>
          </div>
          <IconBtn icon={X} label="Close" kind="ghost" onClick={close} />
        </div>
        <div className={sl.sheetBody}>
          <div className={sl.bigPair}>
            <div className={sl.big}>
              <span>Contract, from v{ESTIMATE.version}</span>
              <b>{inr(ESTIMATE.price)}</b>
            </div>
            <div className={sl.big}>
              <span>
                {advance.name}, {advance.pct}%
              </span>
              <b>{inr(advance.amount)}</b>
            </div>
          </div>
          <dl className={sl.dl}>
            <div>
              <dt>Client</dt>
              <dd>
                {SAMEER.name}, {SAMEER.place}
              </dd>
            </div>
            <div>
              <dt>House</dt>
              <dd>
                {SAMEER.what}, {area(SAMEER.sqft)}
              </dd>
            </div>
            <div>
              <dt>Budget</dt>
              <dd>
                {inr(ESTIMATE.direct)} in {ESTIMATE.packages.length} packages
              </dd>
            </div>
            <div>
              <dt>Payment plan</dt>
              <dd>{ESTIMATE_PLAN.length} stages</dd>
            </div>
            <div>
              <dt>Estimate</dt>
              <dd>
                {ESTIMATE.id} v{ESTIMATE.version}, {ESTIMATE.date}
              </dd>
            </div>
          </dl>
          <div>
            <p className={sl.stepsTitle}>What gets copied</p>
            <ol className={sl.numbered}>
              <li>
                <i>1</i>
                <span>
                  <b>The {ESTIMATE.packages.length} packages become the budget</b>
                  Direct cost by package, to check every bill against
                </span>
              </li>
              <li>
                <i>2</i>
                <span>
                  <b>The payment plan, {ESTIMATE_PLAN.length} stages</b>
                  The advance is billed first
                </span>
              </li>
              <li>
                <i>3</i>
                <span>
                  <b>The lead&apos;s file</b>
                  The requirement sheet, the plot photos and every message
                </span>
              </li>
            </ol>
          </div>
        </div>
        <div className={sl.sheetFoot}>
          {s.won ? (
            <Btn kind="ghost" onClick={close}>
              Close
            </Btn>
          ) : (
            <>
              <Btn kind="ghost" onClick={close}>
                Not now
              </Btn>
              <Btn kind="primary" icon={BadgeCheck} onClick={on ? () => on({ type: "confirm" }) : undefined} id="createBtn" style={ringFor(cue, "createBtn")}>
                {`Create ${NEW_PROJECT}`}
              </Btn>
            </>
          )}
        </div>
      </aside>
    </>
  );
}

/**
 * What the last move did, in the kit's toast: it sits at the foot of the lead's card, where it covers nothing, and in
 * the viewer it goes by itself after a few seconds (the CSS animation's end drops it from the state too, so it is
 * not there on the way back from another screen). With reduced motion it stays until the next action.
 */
function LeadsNoteView({ note, on }: { note: LeadsNote; on?: (a: LeadsAction) => void }) {
  const I = note.tone === "wait" ? Info : CircleCheck;
  return (
    <div className={cx(kitStyles.toast, kitStyles.toastOn, sl.note, on && sl.noteLive)} role="status" data-box="note" ref={on ? inViewRef : undefined} onAnimationEnd={on ? (e) => e.target === e.currentTarget && on({ type: "dismiss", n: note.n }) : undefined}>
      <I aria-hidden strokeWidth={2} />
      {note.text}
    </div>
  );
}

/* ———————————————— Leads: the page ———————————————— */

export function LeadsPage({ uid, p = 1, s = LEADS_DEFAULT, on, cue }: ScreenProps<LeadsState, LeadsAction>) {
  const open = LEAD_CARDS.filter((c) => stageOf(s, c) !== "won");
  const kicker = `${TODAY.short} · ${open.length} open leads worth ${inr(sum(open.map((c) => c.value)))}`;
  return (
    <>
      <TopBar
        kicker={kicker}
        title="Leads"
        user={HARIS.name}
        newLabel={null}
        actions={
          <Btn kind="ghost" icon={Plus}>
            New lead
          </Btn>
        }
      />
      <Page className={sl.leads}>
        <div className={sl.toolbar}>
          <SourceChips s={s} on={on} cue={cue} />
          {/* a mouse drags a card at once; a finger holds it first (startDrag), and the hint says which */}
          <span className={sl.hint}>
            <GripVertical aria-hidden strokeWidth={2} />
            <span className={sl.hintMouse}>Drag a card to move it</span>
            <span className={sl.hintTouch}>Hold a card, then drag it</span>
          </span>
        </div>
        <div className={sl.board} data-box="board" data-board="" style={ringFor(cue, "board")}>
          {PIPELINE.map((st, i) => (
            <Column key={st.id} id={st.id} s={s} on={on} cue={cue} p={p} i={i} />
          ))}
        </div>
        <WonStrip s={s} on={on} cue={cue} p={p} />
        <div className={sl.lower}>
          <LeadPanel uid={uid} s={s} on={on} p={p} cue={cue} />
          <TimelinePanel s={s} on={on} p={p} cue={cue} />
        </div>
        {s.sheet && <WonSheet s={s} on={on} cue={cue} />}
        {s.note && !s.sheet && !s.drag && <LeadsNoteView key={s.note.n} note={s.note} on={on} />}
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 3. Estimate and BOQ ═══════════════════════════════ */

export type EstimateView = "internal" | "client";
export type EstimateState = {
  /** internal (rates, overhead, profit) or what the client sees (package totals only) */
  view: EstimateView;
  /** the profit to try, in steps (PROFIT_STEPS); v2 is saved at ESTIMATE.profitPct */
  profit: number;
  version: 1 | 2;
  /** frame and slabs opened to its items */
  open: boolean;
  /** the rate analysis drawer (RCC M25) */
  rate: boolean;
  /** the tried profit saved as v3, waiting for the MD */
  saved: boolean;
  sent: boolean;
};
export type EstimateAction =
  | { type: "view"; view: EstimateView }
  | { type: "profit"; pct: number }
  | { type: "version"; version: 1 | 2 }
  | { type: "open" }
  | { type: "rate"; open: boolean }
  | { type: "save" }
  | { type: "send" };

/** The profit slider's steps, % */
export const PROFIT_STEPS: readonly number[] = [6, 7, 8, 9, 10, 11, 12];

export const ESTIMATE_DEFAULT: EstimateState = { view: "internal", profit: ESTIMATE.profitPct, version: 2, open: true, rate: false, saved: false, sent: false };

/** Send and Save as v3 say what they did in the approval bar itself (no toast: this page has no free place for one) */
export function estimateReduce(s: EstimateState, a: EstimateAction): EstimateState {
  switch (a.type) {
    case "view":
      return a.view === s.view ? s : { ...s, view: a.view, rate: a.view === "client" ? false : s.rate };
    case "profit": {
      if (s.version !== 2 || s.saved) return s;
      const pct = PROFIT_STEPS.includes(a.pct) ? a.pct : s.profit;
      return pct === s.profit ? s : { ...s, profit: pct };
    }
    case "version":
      return a.version === s.version ? s : { ...s, version: a.version, rate: false };
    case "open":
      return { ...s, open: !s.open };
    case "rate":
      return { ...s, rate: a.open && s.view === "internal" };
    case "save":
      return s.saved || s.profit === ESTIMATE.profitPct ? s : { ...s, saved: true };
    case "send":
      return s.sent ? s : { ...s, sent: true };
  }
}

/** Camera targets on the 1280 x 760 canvas (checked against the DOM on /dev/cx-sales) */
export const ESTIMATE_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  view: { x: 578, y: 27, w: 240, h: 34 },
  packages: { x: 224, y: 84, w: 520, h: 664 },
  frame: { x: 234, y: 228, w: 500, h: 26 },
  items: { x: 260, y: 255, w: 474, h: 122 },
  rateLink: { x: 595, y: 283, w: 58, h: 20 },
  margin: { x: 756, y: 84, w: 508, h: 226 },
  marginFig: { x: 1078, y: 132, w: 170, h: 71 },
  slider: { x: 772, y: 252, w: 476, h: 44 },
  versions: { x: 756, y: 320, w: 508, h: 150 },
  plan: { x: 756, y: 480, w: 508, h: 207 },
  approval: { x: 756, y: 697, w: 508, h: 51 },
  sendBtn: { x: 1109, y: 709, w: 143, h: 28 },
  /** with `rate` set */
  rate: { x: 756, y: 84, w: 508, h: 664 },
}

/* ———————————————— Estimate: the sums ———————————————— */

/** An estimate's build-up from its direct cost: overhead, then profit on direct plus overhead (the company's method) */
function buildUp(direct: number, profitPct: number) {
  const overhead = Math.round((direct * ESTIMATE.overheadPct) / 100);
  const profit = Math.round(((direct + overhead) * profitPct) / 100);
  const price = direct + overhead + profit;
  return { direct, overhead, profit, price, margin: Math.round(((overhead + profit) / price) * 1000) / 10, perSqft: Math.round(price / ESTIMATE.sqft) };
}

type PkgRow = { id: string; label: string; direct: number; price: number; tag?: { text: string; tone: Tone }; ghost?: boolean };

/** The table's rows for a version: v2 as saved; v1 with the marble and the home theatre still in */
function rowsFor(version: 1 | 2): { rows: PkgRow[]; ghost?: PkgRow } {
  const [theatre, marble] = ESTIMATE_V1.removed;
  if (version === 2)
    return {
      rows: ESTIMATE.packages.map((x) => (x.id === "flooring" ? { ...x, tag: { text: `${minus(marble.price)} vs v1`, tone: "blue" as Tone } } : { ...x })),
      ghost: { id: "theatre", label: theatre.label, direct: theatre.direct, price: theatre.price, ghost: true, tag: { text: "Not in v2", tone: "slate" } },
    };
  return {
    rows: [
      ...ESTIMATE.packages.map((x) => (x.id === "flooring" ? { ...x, direct: x.direct + marble.direct, price: x.price + marble.price, tag: { text: "Marble, changed in v2", tone: "amber" as Tone } } : { ...x })),
      { id: "theatre", label: theatre.label, direct: theatre.direct, price: theatre.price, tag: { text: "Not in v2", tone: "amber" } },
    ],
  };
}

const perSqftOf = (n: number) => inr(Math.round(n / ESTIMATE.sqft));
const qtyText = (qty: number, unit: string) => (unit === "lump sum" ? "Lump sum" : `${indian(qty, Number.isInteger(qty) ? 0 : 1)} ${unit}`);
/** A rupee amount taken off, with a true minus sign (U+2212) */
const minus = (n: number) => `\u2212${inr(n)}`;

/* ———————————————— Estimate: pieces ———————————————— */

function Packages({ s, on, p, cue }: { s: EstimateState; on?: (a: EstimateAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const internal = s.view === "internal";
  const { rows, ghost } = rowsFor(s.version);
  const total = sum(rows.map((r) => r.price));
  const totalDirect = sum(rows.map((r) => r.direct));
  const max = Math.max(...rows.map((r) => r.price));
  const toggle = on ? () => on({ type: "open" }) : undefined;
  // a profit being tried (not saved yet) changes the margin card's price; the table stays as v2 was saved
  const tried = s.version === 2 && s.profit !== ESTIMATE.profitPct ? buildUp(ESTIMATE.direct, s.profit) : null;
  const sub = !internal
    ? `What ${ESTIMATE.client} sees: no rates, overhead or profit`
    : tried
      ? `Prices as saved at ${ESTIMATE.profitPct}% profit · at ${s.profit}% the total would be ${inr(tried.price)}`
      : `${ESTIMATE.packages.length} packages · price is direct cost plus overhead ${ESTIMATE.overheadPct}% and profit ${ESTIMATE.profitPct}%`;
  return (
    <Card
      className={sl.pk}
      id="packages"
      pad={false}
      title={internal ? "BOQ packages" : "Package totals"}
      sub={sub}
      action={internal ? <Chip tone="slate" icon={Lock}>Internal</Chip> : <Chip tone="blue" icon={Eye}>Client view</Chip>}
      style={{ ...rise(p, 0), ...ringFor(cue, "packages") }}
    >
      <div className={cx(sl.pkTable, internal ? sl.pkInternal : sl.pkClient, internal && !s.open && sl.pkLoose, s.version === 1 && sl.pkV1)} role="table" aria-label={`${ESTIMATE.id} v${s.version}, packages`}>
        <div className={cx(sl.pkRow, sl.pkHeadRow)} role="row">
          <span role="columnheader">Package</span>
          {internal && (
            <span role="columnheader" className={sl.r}>
              Direct cost
            </span>
          )}
          <span role="columnheader" className={sl.r}>
            Price
          </span>
          <span role="columnheader" className={sl.r}>
            ₹ a sq ft
          </span>
          {!internal && <span role="columnheader">Share</span>}
        </div>
        {rows.map((r, i) => {
          const isFrame = r.id === "frame";
          const openable = internal && isFrame;
          const head = (
            <>
              <span className={sl.pkName}>
                <span className={sl.pkNo}>{i + 1}</span>
                {openable && <ChevronDown aria-hidden strokeWidth={2.2} className={cx(sl.chev, !s.open && sl.chevShut)} />}
                <span className={sl.pkLabel}>{r.label}</span>
                {r.tag && (
                  <Chip tone={r.tag.tone} small dot={false}>
                    {r.tag.text}
                  </Chip>
                )}
              </span>
              {internal && <span className={sl.r}>{inr(r.direct)}</span>}
              <b className={sl.r}>{inr(countUp(r.price, span(p, 0.02 * i, 0.6 + 0.02 * i)))}</b>
              <span className={cx(sl.r, sl.muted)}>{perSqftOf(r.price)}</span>
              {!internal && (
                <span className={sl.share}>
                  <i style={{ width: `${((r.price / max) * 100 * easeOutCubic(span(p, 0.1, 0.8))).toFixed(1)}%` }} />
                </span>
              )}
            </>
          );
          return (
            <div key={r.id} role="rowgroup">
              {openable && on ? (
                <div role="row" tabIndex={0} aria-expanded={s.open} className={cx(sl.pkRow, sl.pkLive, s.open && sl.pkOpen)} onClick={toggle} onKeyDown={toggle ? press(toggle) : undefined} data-box="frame" style={ringFor(cue, "frame")}>
                  {head}
                </div>
              ) : (
                <div role="row" className={cx(sl.pkRow, isFrame && internal && s.open && sl.pkOpen, r.tag && sl.pkTagged)} data-box={isFrame ? "frame" : undefined} style={isFrame ? ringFor(cue, "frame") : undefined}>
                  {head}
                </div>
              )}
              {openable && s.open && <FrameItems s={s} on={on} cue={cue} />}
            </div>
          );
        })}
        {ghost && (
          <div role="row" className={cx(sl.pkRow, sl.pkGhost)}>
            <span className={sl.pkName}>
              <span className={sl.pkNo}>
                <X aria-hidden strokeWidth={2.4} />
              </span>
              <s className={sl.pkLabel}>{ghost.label}</s>
              {ghost.tag && (
                <Chip tone={ghost.tag.tone} small dot={false}>
                  {ghost.tag.text}
                </Chip>
              )}
            </span>
            {internal && (
              <span className={sl.r}>
                <s>{inr(ghost.direct)}</s>
              </span>
            )}
            <span className={sl.r}>
              <s>{inr(ghost.price)}</s>
            </span>
            <span className={sl.r} />
            {!internal && <span />}
          </div>
        )}
        <div role="row" className={cx(sl.pkRow, sl.pkTotal)}>
          <span>
            Total, v{s.version}
            {tried ? " as saved" : ""} · {area(ESTIMATE.sqft)}
          </span>
          {internal && <span className={sl.r}>{inr(totalDirect)}</span>}
          <b className={sl.r}>{inr(countUp(total, p))}</b>
          <b className={sl.r}>{perSqftOf(total)}</b>
          {!internal && <span />}
        </div>
      </div>
    </Card>
  );
}

function FrameItems({ s, on, cue }: { s: EstimateState; on?: (a: EstimateAction) => void; cue?: ScreenProps["cue"] }) {
  return (
    <div className={sl.items} data-box="items" style={ringFor(cue, "items")} role="row">
      <div className={sl.itemsGrid} role="table" aria-label="Frame and slabs, its items at price">
        <span className={sl.itemsHead}>Item</span>
        <span className={cx(sl.itemsHead, sl.r)}>Qty</span>
        <span className={cx(sl.itemsHead, sl.r)}>Rate</span>
        <span className={cx(sl.itemsHead, sl.r)}>Amount</span>
        {FRAME_ITEMS.map((it) => {
          const rcc = it.rate === RATE_M25.rate;
          const open = on ? () => on({ type: "rate", open: true }) : undefined;
          return (
            <div key={it.item} className={sl.itemRow}>
              <span className={sl.itemName}>{it.item}</span>
              <span className={sl.r}>{qtyText(it.qty, it.unit)}</span>
              <span className={sl.r}>
                {rcc ? (
                  open ? (
                    <button type="button" className={cx(sl.rateLink, s.rate && sl.rateLinkOn)} onClick={open} aria-label={`${inr(it.rate)} a ${it.unit}: open the rate analysis`} data-box="rateLink" style={ringFor(cue, "rateLink")}>
                      {inr(it.rate)}
                      <ChevronRight aria-hidden strokeWidth={2.4} />
                    </button>
                  ) : (
                    <span className={sl.rateLink} data-box="rateLink" style={ringFor(cue, "rateLink")}>
                      {inr(it.rate)}
                      <ChevronRight aria-hidden strokeWidth={2.4} />
                    </span>
                  )
                ) : (
                  inr(it.rate)
                )}
              </span>
              <b className={sl.r}>{inr(it.amount)}</b>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MarginCard({ s, on, p, cue }: { s: EstimateState; on?: (a: EstimateAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const v1 = s.version === 1;
  const b = buildUp(v1 ? ESTIMATE_V1.direct : ESTIMATE.direct, v1 ? ESTIMATE.profitPct : s.profit);
  const low = b.margin < ESTIMATE.floor;
  const shown = (countUp(Math.round(b.margin * 10), p) / 10).toFixed(1);
  const parts = [
    { label: "Direct cost", v: b.direct, color: TONES.blue.solid },
    { label: `Overhead ${ESTIMATE.overheadPct}%`, v: b.overhead, color: CHART[1] },
    { label: `Profit ${v1 ? ESTIMATE.profitPct : s.profit}%`, v: b.profit, color: TONES.green.solid },
  ];
  const grow = easeOutCubic(span(p, 0.1, 0.8));
  const live = !!on && !v1 && !s.saved;
  return (
    <Card
      className={sl.margin}
      id="margin"
      title={v1 ? "Margin in v1, as it was sent" : "Margin"}
      action={
        <Chip tone="slate" icon={Lock}>
          Internal only, never shown to the client
        </Chip>
      }
      style={{ ...rise(p, 0.08), ...ringFor(cue, "margin") }}
    >
      <div className={sl.mTop}>
        <div className={sl.mPrice}>
          <span>Price to the client</span>
          <b>{inr(countUp(b.price, p))}</b>
          <em>{inr(b.perSqft)} a sq ft</em>
        </div>
        <div className={cx(sl.mBox, low ? sl.mLow : sl.mOk)} data-box="marginFig" style={ringFor(cue, "marginFig")} role="status">
          <span className={sl.mBoxLabel}>
            {low ? <TriangleAlert aria-hidden strokeWidth={2.2} /> : <CircleCheck aria-hidden strokeWidth={2.2} />}
            Margin
          </span>
          <b>{shown}%</b>
          <span className={sl.mBoxNote}>{low ? ESTIMATE.at7.warning : `Floor ${ESTIMATE.floor}%`}</span>
        </div>
      </div>
      <div className={sl.mBar} role="img" aria-label={parts.map((x) => `${x.label} ${inr(x.v)}`).join(", ")}>
        {parts.map((x) => (
          <i key={x.label} style={{ flex: x.v * grow + 1, background: x.color }} />
        ))}
      </div>
      <div className={sl.mKey}>
        {parts.map((x) => (
          <span key={x.label}>
            <i style={{ background: x.color }} aria-hidden />
            {x.label}
            <b>{inr(x.v)}</b>
          </span>
        ))}
      </div>
      <div className={sl.slider} data-box="slider" style={ringFor(cue, "slider")}>
        <span className={sl.sliderLabel}>Try a profit</span>
        <div className={sl.steps2} role={live ? "radiogroup" : undefined} aria-label={live ? "Profit %" : undefined}>
          <span className={sl.track} aria-hidden>
            <i style={{ width: `${(PROFIT_STEPS.indexOf(v1 ? ESTIMATE.profitPct : s.profit) / (PROFIT_STEPS.length - 1)) * 100}%` }} />
          </span>
          {PROFIT_STEPS.map((pct) => {
            const on2 = pct === (v1 ? ESTIMATE.profitPct : s.profit);
            const below = buildUp(ESTIMATE.direct, pct).margin < ESTIMATE.floor;
            const cls = cx(sl.stop, on2 && sl.stopOn, below && sl.stopLow, pct === ESTIMATE.profitPct && sl.stopSaved);
            return live ? (
              <button key={pct} type="button" role="radio" aria-checked={on2} aria-label={`${pct}% profit`} className={cls} onClick={() => on({ type: "profit", pct })}>
                <i aria-hidden />
                <span>{pct}%</span>
              </button>
            ) : (
              <span key={pct} className={cls}>
                <i aria-hidden />
                <span>{pct}%</span>
              </span>
            );
          })}
        </div>
      </div>
    </Card>
  );
}

function ClientCard({ s, p, cue }: { s: EstimateState; p: number; cue?: ScreenProps["cue"] }) {
  const v1 = s.version === 1;
  const price = v1 ? ESTIMATE_V1.price : ESTIMATE.price;
  return (
    <Card className={sl.margin} id="margin" title={`What ${ESTIMATE.client} sees`} sub="The PDF he gets on WhatsApp, once the MD approves" action={<Chip tone="blue" icon={Eye}>Client view</Chip>} style={{ ...rise(p, 0.08), ...ringFor(cue, "margin") }}>
      <div className={sl.mTop}>
        <div className={sl.mPrice}>
          <span>Your price, {area(ESTIMATE.sqft)}</span>
          <b>{inr(countUp(price, p))}</b>
          <em>{inr(v1 ? ESTIMATE_V1.perSqft : ESTIMATE.perSqft)} a sq ft</em>
        </div>
      </div>
      <ul className={sl.hidden}>
        <li>
          <EyeOff aria-hidden strokeWidth={2} />
          Rates and quantities<b>Hidden</b>
        </li>
        <li>
          <EyeOff aria-hidden strokeWidth={2} />
          Overhead and profit<b>Hidden</b>
        </li>
        <li className={sl.shownLi}>
          <Eye aria-hidden strokeWidth={2} />
          {ESTIMATE.packages.length} package totals and the payment plan<b>Shown</b>
        </li>
      </ul>
    </Card>
  );
}

function Versions({ s, on, p, cue }: { s: EstimateState; on?: (a: EstimateAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  return (
    <Card
      className={sl.ver}
      id="versions"
      title="Versions"
      action={
        <Segmented
          small
          label="Version"
          value={s.version === 1 ? "v1" : "v2"}
          items={[
            { id: "v1", label: `v1 · ${ESTIMATE_V1.date}` },
            { id: "v2", label: `v2 · ${ESTIMATE.date}` },
          ]}
          onChange={on ? (id) => on({ type: "version", version: id === "v1" ? 1 : 2 }) : undefined}
        />
      }
      style={{ ...rise(p, 0.12), ...ringFor(cue, "versions") }}
    >
      <div className={sl.verLine}>
        <span className={cx(sl.verFig, s.version === 1 && sl.verOn)}>
          v1 <b>{inr(ESTIMATE_V1.price)}</b>
        </span>
        <ArrowRight aria-hidden strokeWidth={2} className={sl.verArrow} />
        <span className={cx(sl.verFig, s.version === 2 && sl.verOn)}>
          v2 <b>{inr(ESTIMATE.price)}</b>
        </span>
        <span className={sl.verDiff}>{minus(ESTIMATE_V1.difference)}</span>
      </div>
      <ul className={sl.changes}>
        {ESTIMATE_V1.removed.map((r) => (
          <li key={r.label} className={cx(s.version === 1 && sl.changeHot)}>
            <span>{r.label}</span>
            <b>{minus(r.price)}</b>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function PaymentPlan({ s, p, cue }: { s: EstimateState; p: number; cue?: ScreenProps["cue"] }) {
  const v1 = s.version === 1;
  const grow = easeOutCubic(span(p, 0.15, 0.85));
  return (
    <Card className={sl.plan} id="plan" title="Payment plan" sub={v1 ? `On v2's price, ${inr(ESTIMATE.price)}` : `${ESTIMATE_PLAN.length} stages, copied to the project when it is won`} style={{ ...rise(p, 0.16), ...ringFor(cue, "plan") }}>
      <div className={sl.planBar} aria-hidden>
        {ESTIMATE_PLAN.map((x, i) => (
          <i key={x.name} style={{ flex: x.pct, opacity: i === 0 ? 1 : 0.32 + 0.06 * (i % 2), transform: `scaleX(${grow})` }} />
        ))}
      </div>
      <ol className={sl.planList}>
        {ESTIMATE_PLAN.map((x, i) => (
          <li key={x.name} className={cx(i === 0 && sl.planFirst)}>
            <span>{x.name}</span>
            <em>{x.pct}%</em>
            <b>{inr(x.amount)}</b>
          </li>
        ))}
      </ol>
    </Card>
  );
}

function Approval({ s, on, p, cue }: { s: EstimateState; on?: (a: EstimateAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const changed = s.version === 2 && s.profit !== ESTIMATE.profitPct;
  const low = changed && buildUp(ESTIMATE.direct, s.profit).margin < ESTIMATE.floor;
  const lakh = `₹${ESTIMATE.approvalAbove / 100000} lakh`;
  let line1: ReactNode = (
    <>
      Prepared by <b>{SREEJA.name}</b>, approved by <b>{ANIL.name}</b>
    </>
  );
  let line2 = `The MD approves every estimate over ${lakh}`;
  // what the last press did, said here in the bar: a tint that fades, and the words
  let done: "sent" | "saved" | undefined;
  let action: ReactNode = s.sent ? (
    <Chip tone="green" icon={CircleCheck}>
      {`Sent ${TODAY.time}`}
    </Chip>
  ) : (
    <Btn kind="primary" small icon={Send} onClick={on ? () => on({ type: "send" }) : undefined} id="sendBtn" style={ringFor(cue, "sendBtn")}>
      {`Send to ${ESTIMATE.client}`}
    </Btn>
  );
  if (s.version === 1) {
    line1 = (
      <>
        v1 is locked: <b>v2 replaced it on {ESTIMATE.date}</b>
      </>
    );
    line2 = "Old versions stay for the record";
    action = <Chip tone="slate" icon={Lock}>Locked</Chip>;
  } else if (s.saved) {
    done = "saved";
    line1 = (
      <>
        v3 saved at {s.profit}% profit: <b>waiting for {ANIL.name}</b>
      </>
    );
    line2 = `${ESTIMATE.client} gets it only after the MD approves`;
    action = <Chip tone="amber">Waiting</Chip>;
  } else if (changed) {
    line1 = (
      <>
        Profit tried at {s.profit}%: <b>save it as v3</b>
      </>
    );
    line2 = low ? `${ESTIMATE.at7.warning}: ${ANIL.name} must approve` : `${ANIL.name} approves it again before it is sent`;
    action = (
      <Btn kind="primary" small icon={FileText} onClick={on ? () => on({ type: "save" }) : undefined} id="sendBtn" style={ringFor(cue, "sendBtn")}>
        Save as v3
      </Btn>
    );
  } else if (s.sent) {
    done = "sent";
    line1 = (
      <>
        <b>
          v{ESTIMATE.version} sent to {ESTIMATE.client}
        </b>{" "}
        as a PDF
      </>
    );
    line2 = `Prepared by ${SREEJA.name}, approved by ${ANIL.name}`;
  }
  return (
    <Card className={cx(sl.appr, done === "sent" && sl.apprSent, done === "saved" && sl.apprSaved)} id="approval" style={{ ...rise(p, 0.2), ...ringFor(cue, "approval") }}>
      <span className={sl.apprPeople} aria-hidden>
        <Avatar name={SREEJA.name} size={26} />
        <Avatar name={ANIL.name} size={26} />
      </span>
      <span className={sl.apprText} role={on ? "status" : undefined}>
        <span>{line1}</span>
        <em>{line2}</em>
      </span>
      {action}
    </Card>
  );
}

function RateSheet({ on, cue }: { on?: (a: EstimateAction) => void; cue?: ScreenProps["cue"] }) {
  const close = on ? () => on({ type: "rate", open: false }) : undefined;
  const lines = RATE_M25.lines;
  const groups = [
    { label: "Materials", v: sum(lines.filter((l) => l.qty !== undefined || l.label.startsWith("Admixture")).map((l) => l.amount)), color: TONES.blue.solid },
    { label: "Labour", v: sum(lines.filter((l) => l.label === "Labour").map((l) => l.amount)), color: CHART[1] },
    { label: "Machines", v: sum(lines.filter((l) => l.label.startsWith("Mixer")).map((l) => l.amount)), color: CHART[5] },
  ];
  return (
    <>
      <div className={sl.scrim} onClick={close} aria-hidden />
      <aside
        className={cx(sl.sheet, sl.rateSheet)}
        data-box="rate"
        role={on ? "dialog" : undefined}
        aria-modal={on ? true : undefined}
        aria-label={on ? `Rate analysis: ${RATE_M25.item}` : undefined}
        tabIndex={on ? -1 : undefined}
        ref={on ? sheetRef : undefined}
        onKeyDown={escapeTo(close)}
        style={ringFor(cue, "rate")}
      >
        <div className={sl.sheetHead}>
          <div style={{ minWidth: 0 }}>
            <p className={sl.sheetKicker}>
              <Chip tone="slate" icon={Calculator}>
                Rate analysis
              </Chip>
              Used in frame and slabs
            </p>
            <h3 className={sl.sheetTitle}>{RATE_M25.item}</h3>
            <p className={sl.sheetSub}>{RATE_M25.note}</p>
          </div>
          <IconBtn icon={X} label="Close" kind="ghost" onClick={close} />
        </div>
        <div className={sl.sheetBody}>
          <div className={sl.raTable} role="table" aria-label="Rate analysis lines">
            <span className={sl.itemsHead}>For one m³</span>
            <span className={cx(sl.itemsHead, sl.r)}>Qty</span>
            <span className={cx(sl.itemsHead, sl.r)}>Rate</span>
            <span className={cx(sl.itemsHead, sl.r)}>Amount</span>
            {lines.map((l) => (
              <div key={l.label} className={sl.raRow}>
                <span>{l.label}</span>
                <span className={sl.r}>{l.qty !== undefined ? `${l.qty} ${l.unit}` : ""}</span>
                <span className={sl.r}>{l.rate !== undefined ? inr(l.rate) : ""}</span>
                <b className={sl.r}>{inr(l.amount)}</b>
              </div>
            ))}
          </div>
          <div className={sl.raSplit}>
            <div className={sl.mBar} role="img" aria-label={groups.map((g) => `${g.label} ${inr(g.v)}`).join(", ")}>
              {groups.map((g) => (
                <i key={g.label} style={{ flex: g.v, background: g.color }} />
              ))}
            </div>
            <div className={sl.mKey}>
              {groups.map((g) => (
                <span key={g.label}>
                  <i style={{ background: g.color }} aria-hidden />
                  {g.label}
                  <b>{inr(g.v)}</b>
                </span>
              ))}
            </div>
          </div>
          <dl className={sl.dl}>
            <div>
              <dt>Direct cost</dt>
              <dd>{inr(RATE_M25.direct)}</dd>
            </div>
            <div>
              <dt>Overhead {ESTIMATE.overheadPct}%</dt>
              <dd>{inr(RATE_M25.overhead)}</dd>
            </div>
            <div>
              <dt>Profit {ESTIMATE.profitPct}%</dt>
              <dd>{inr(RATE_M25.profit)}</dd>
            </div>
          </dl>
          <div className={sl.raRate}>
            <span>
              Rate for one m³
              <em>
                {RATE_M25.qty} m³ in v{ESTIMATE.version} = {inr(RATE_M25.amount)}
              </em>
            </span>
            <b>{inr(RATE_M25.rate)}</b>
          </div>
        </div>
        <div className={sl.sheetFoot}>
          <span className={sl.footNote}>
            <Info aria-hidden strokeWidth={2} />
            Rates come from the company&apos;s rate book
          </span>
          <Btn kind="ghost" onClick={close}>
            Close
          </Btn>
        </div>
      </aside>
    </>
  );
}

/* ———————————————— Estimate: the page ———————————————— */

export function EstimatePage({ p = 1, s = ESTIMATE_DEFAULT, on, cue }: ScreenProps<EstimateState, EstimateAction>) {
  const view = (
    <Segmented
      label="View"
      id="view"
      value={s.view}
      items={[
        { id: "internal" as const, label: "Internal view", icon: Lock },
        { id: "client" as const, label: "Client view", icon: Eye },
      ]}
      onChange={on ? (v) => on({ type: "view", view: v }) : undefined}
      style={ringFor(cue, "view")}
    />
  );
  return (
    <>
      <TopBar kicker={`${ESTIMATE.client}, ${ESTIMATE.place} · ${SAMEER.what}, ${area(ESTIMATE.sqft)}`} title={`${ESTIMATE.id}, version ${s.version}`} user={SREEJA.name} actions={view} newLabel={null} />
      <Page className={sl.est}>
        <Packages s={s} on={on} p={p} cue={cue} />
        <div className={sl.side}>
          {s.view === "internal" ? <MarginCard s={s} on={on} p={p} cue={cue} /> : <ClientCard s={s} p={p} cue={cue} />}
          <Versions s={s} on={on} p={p} cue={cue} />
          <PaymentPlan s={s} p={p} cue={cue} />
          <Approval s={s} on={on} p={p} cue={cue} />
        </div>
        {s.rate && s.view === "internal" && <RateSheet on={on} cue={cue} />}
      </Page>
    </>
  );
}
