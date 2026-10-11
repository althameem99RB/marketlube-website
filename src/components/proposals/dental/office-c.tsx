/**
 * Odanta's AI screens, group office-c (build manifest §6.G; plan §2.8,
 * §3.4.1 to §3.4.3, §4.3 screens 2, 4 and 5, §4.4, §8.4 scenes 4, 11, 12):
 *
 *   AskPage          /ask          Ask Odanta, the AI assistant (Owner, add-on)
 *   CallsPage        /calls        Odanta Voice, the AI receptionist (Front desk, add-on)
 *   AutomationsPage  /automations  Automations, every reminder as a rule (Front desk)
 *
 * Each page is a pure function of ScreenProps (no hooks), drawn on the
 * 1280 x 760 desktop canvas. It renders the main column only (TopBar, then
 * PageBody, then any drawer): lane J's registry wraps it in OdantaRoot and
 * AppShell with the active rail item ("ask", "calls", "automations").
 *
 * - The viewer holds the state: `s` (absent = the …_DEFAULT) and `on`, the
 *   dispatch for …Reduce. Without `on` every control is inert (print, the tour).
 * - The tour drives the moves through `cue.k` (each page documents its keys
 *   below). A key absent from `cue.k` counts as not started, unless a later
 *   key has started, which settles it; with no `cue.k` at all, the page shows
 *   `s` as the viewer does.
 * - …_BOXES are the tour's zoom targets in design pixels (measured in Chrome
 *   at 1280 on the default state).
 *
 * Honesty (plan §12.1, §12.2): "Sample data" is in the top bar; the call is
 * a transcript tagged "Sample call"; the AI says it is an AI and that the
 * call is recorded; outgoing AI calls run 9:00 am to 6:00 pm, an unanswered
 * patient at most once a day and twice a week (C22); every action waits for
 * a Confirm; Ask Odanta answers from the clinic's records and gives no
 * medical advice; no tel:, mailto: or WhatsApp links (buttons with words).
 */
import type { CSSProperties, ReactNode } from "react";
import {
  ArrowDown,
  ArrowDownLeft,
  ArrowUp,
  ArrowUpRight,
  CalendarClock,
  CalendarSync,
  Captions,
  Check,
  CircleAlert,
  Clock,
  Download,
  FileText,
  Headphones,
  Headset,
  History,
  IndianRupee,
  Lock,
  Mail,
  MessageCircle,
  MessageSquareText,
  MessagesSquare,
  Mic,
  PackageSearch,
  PenLine,
  PhoneCall,
  PhoneOff,
  Pill,
  Play,
  ReceiptIndianRupee,
  Save,
  Search,
  Share2,
  Siren,
  Table2,
  TriangleAlert,
  UserCheck,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  AiAvatar,
  Avatar,
  Btn,
  Card,
  ChannelChip,
  ChatBubble,
  Chip,
  ConfirmCard,
  Drawer,
  FlowStep,
  IconBtn,
  Inr,
  Legend,
  MaskedPhone,
  PageBody,
  PillTabs,
  RuleChain,
  SampleBadge,
  Skel,
  StatusChip,
  Switch,
  Tile,
  TopBar,
  TranscriptLine,
  VisitBlock,
  WarnBox,
  WaveBars,
  cx,
  kitStyles,
  px,
  ringOf,
  ringStyle,
  rise,
  type Box,
  type FlowKind,
  type ScreenProps,
  type TourCue,
} from "./kit";
import { Donut, StackBar } from "./charts";
import {
  ASK,
  ATHIRA,
  ATHIRA_RX,
  BILLS_HEAD,
  BILLS_OPEN,
  CALLS,
  CALL_LOG,
  CALL_RULES,
  CLOSED_DAYS,
  EXPIRING,
  FOLLOW_UPS_BY_TAB,
  LABELS,
  LINED_UP,
  LIVE_CALL,
  MONEY,
  QUIET_HOURS,
  RECALLS,
  RULES,
  RULE_CARDS,
  RULE_FLOW,
  RULE_WEEK,
  RUN_FAILURES,
  RUN_LOG,
  SCHEDULES,
  TEMPLATES,
  TODAY,
  TOMORROW,
  VISITS,
  VOICE_SETTINGS,
  WHATSAPP_UTILITY_FEE,
  initialsOf,
  tintOf,
  type CallRow,
  type Channel,
  type Rule,
  type Tone,
} from "./data";
import { clamp01, dayShort, easeOutCubic, inr, span, t12 } from "./format";
import s from "./office-c.module.css";

/* ———————————————— Shared helpers ———————————————— */

/**
 * A page's tour moves, read from `cue.k` in order: a key that is absent
 * counts as 0 (not started) unless a later key has started (then it is
 * settled, 1). Null when the tour isn't driving the page.
 */
function tourMoves<K extends string>(cue: TourCue | undefined, keys: readonly K[]): Record<K, number> | null {
  const k = cue?.k;
  if (!k) return null;
  const out = {} as Record<K, number>;
  let later = false;
  for (let i = keys.length - 1; i >= 0; i--) {
    const raw = k[keys[i]];
    const v = raw === undefined ? (later ? 1 : 0) : clamp01(raw);
    if (v > 0) later = true;
    out[keys[i]] = v;
  }
  return out;
}

/** Rings an element when the cue names it, or when the page's own move asks (o from 0 to 1) */
const ring = (cue: TourCue | undefined, id: string, o = 0, onDark?: boolean): CSSProperties | undefined =>
  ringStyle(Math.max(ringOf(cue, id), clamp01(o)), onDark);

/**
 * The ring on words inside a line of text: the same charcoal line as ringStyle, drawn by the mark's own
 * ::after (office-c.module.css) close around the words, so it never crosses the letters beside them and
 * never moves the text (an outline with ringStyle's offset reached into the next word)
 */
const markRing = (o: number): CSSProperties | undefined => (o > 0 ? ({ "--mark-ring": Math.round(clamp01(o) * 100) / 100 } as CSSProperties) : undefined);

/** A flow step's ring (the kit's .flowStep::after, around the node and the words, rounded; the step's own box runs on into the gap below) */
const flowRing = (o: number): CSSProperties | undefined => (o > 0 ? ({ "--flow-ring": Math.round(clamp01(o) * 100) / 100 } as CSSProperties) : undefined);

/** A time keeps its "am" or "pm" on its own line ("1:00 pm", never "1:00 / pm"): a no-break space between them */
const keepTimes = (text: string) => text.replace(/(\d) (am|pm)\b/g, "$1\u00a0$2");

/** A landing element: the kit's 8 px rise and fade over its own 0..1 progress */
const land = (o: number, at = 0, len = 1): CSSProperties | undefined => (o >= 1 ? undefined : rise(o, at, len));

/** Text that types in: the full string keeps its space, the typed part sits over it (no layout shift) */
function Typed({ text, frac, marks }: { text: string; frac: number; marks?: readonly { word: string; style?: CSSProperties }[] }) {
  const n = Math.round(text.length * clamp01(frac));
  const paint = (upTo: number) => {
    const shown = text.slice(0, upTo);
    if (!marks || marks.length === 0) return shown;
    const out: ReactNode[] = [];
    let i = 0;
    let key = 0;
    while (i < shown.length) {
      let hit: { at: number; m: { word: string; style?: CSSProperties } } | null = null;
      for (const m of marks) {
        const at = text.indexOf(m.word, i);
        if (at >= 0 && at < shown.length && (!hit || at < hit.at)) hit = { at, m };
      }
      if (!hit) {
        out.push(shown.slice(i));
        break;
      }
      if (hit.at > i) out.push(shown.slice(i, hit.at));
      const end = Math.min(shown.length, hit.at + hit.m.word.length);
      out.push(
        <span key={key++} className={s.mark} style={end === hit.at + hit.m.word.length ? hit.m.style : undefined}>
          {shown.slice(hit.at, end)}
        </span>,
      );
      i = end;
    }
    return out;
  };
  if (n >= text.length) return <>{paint(text.length)}</>;
  return (
    <span className={s.typed}>
      <span className={s.typedGhost} aria-hidden>
        {text}
      </span>
      <span className={s.typedShown}>{paint(n)}</span>
    </span>
  );
}

/** "Sample call": the tag beside every transcript (decision C20) */
function SampleCallTag() {
  return (
    <Chip size="s" icon={Captions}>
      {LABELS.sampleCall}
    </Chip>
  );
}

/** A small label over a figure, inside a sunk tile */
function Kpi({ value, label, tone, style }: { value: ReactNode; label: ReactNode; tone?: "peri" | "mint" | "warn"; style?: CSSProperties }) {
  return (
    <div className={cx(s.kpi, tone === "peri" && s.kpiPeri, tone === "mint" && s.kpiMint, tone === "warn" && s.kpiWarn)} style={style}>
      <p className={s.kpiValue}>{value}</p>
      <p className={s.kpiLabel}>{label}</p>
    </div>
  );
}

/* ================================================================================================
 * Screen 2. Ask Odanta (/ask) · Owner · Add-on
 *
 * Left (600): the conversation on the ground: the first-time card (periwinkle)
 * with the six chips, the question, the answer as a white card with its
 * slate "Looked up" line, the confirm card; the input with the mic, English
 * · മലയാളം and Send; the standing line under it. Right (520): the working
 * area: the table or chart behind the answer and "What I looked up".
 *
 * Tour (scene 12), cue.k keys, in order:
 *   typed     0..1  the question types into the input (1 = sent: its bubble shows)
 *   thinking  0..1  the "Looking up: visits, recalls" chip under the question
 *   answer    0..1  the answer card and the table land
 *   confirm   0..1  the follow-up and the confirm card slide up
 *   tap       0..1  Confirm pressed (ringed from 0); from 0.5 the Done line shows
 * Ring ids: input, lookedUp, answer, confirmBtn (the kit's), chip-<topic>.
 * ============================================================================================== */

export type AskTopic = "payments" | "recalls" | "lijo" | "athira" | "collected" | "batches";
export type AskStep = "answer" | "confirm" | "done";
export type AskTime = "5:30 pm" | "6:00 pm";

export type AskState = {
  /** The canned question playing; null shows the first-time card alone ("New question") */
  topic: AskTopic | null;
  /** answer: the reply alone; confirm: its confirm card; done: after Confirm */
  step: AskStep;
  /** The recall answer's two offers: call the 6 (the plan's conversation) or remind all 18 */
  offer: "call" | "remind";
  /** Lijo Philip's new time */
  pick: AskTime;
  /** Change or Cancel was pressed: the card stays (nothing runs before Confirm) */
  held: boolean;
  lang: "en" | "ml";
  mic: boolean;
};

export type AskAction =
  | { type: "chip"; topic: AskTopic }
  | { type: "offer"; offer: "call" | "remind" }
  | { type: "pick"; time: AskTime }
  | { type: "confirm" }
  | { type: "change" }
  | { type: "cancel" }
  | { type: "new" }
  | { type: "lang"; lang: "en" | "ml" }
  | { type: "mic" };

/** The default conversation (plan §4.3 screen 2): the recall question, its answer, the follow-up and the confirm card */
export const ASK_DEFAULT: AskState = { topic: "recalls", step: "confirm", offer: "call", pick: "5:30 pm", held: false, lang: "en", mic: false };

/** Where a chip's conversation starts: payments asks for a confirm at once; the recall and Lijo answers offer a choice first */
const ASK_FIRST: Record<AskTopic, AskStep> = { payments: "confirm", recalls: "answer", lijo: "answer", athira: "answer", collected: "answer", batches: "answer" };
/** Topics whose answer leads to an action */
const ASK_ACTS: Record<AskTopic, boolean> = { payments: true, recalls: true, lijo: true, athira: false, collected: false, batches: false };

export function askReduce(st: AskState, a: AskAction): AskState {
  switch (a.type) {
    case "chip":
      return { ...st, topic: a.topic, step: ASK_FIRST[a.topic], offer: "call", pick: "5:30 pm", held: false };
    case "offer":
      return st.topic === "recalls" && st.step !== "done" ? { ...st, offer: a.offer, step: "confirm", held: false } : st;
    case "pick":
      return st.topic === "lijo" && st.step !== "done" ? { ...st, pick: a.time, step: "confirm", held: false } : st;
    case "confirm":
      return st.step === "confirm" ? { ...st, step: "done", held: false } : st;
    case "change":
    case "cancel":
      return st.step === "confirm" ? { ...st, held: true } : st;
    case "new":
      return { ...st, topic: null, step: "answer", held: false };
    case "lang":
      return { ...st, lang: a.lang };
    case "mic":
      return { ...st, mic: !st.mic };
    default:
      return st;
  }
}

const ASK_CHIP_ICON: Record<AskTopic, LucideIcon> = {
  payments: ReceiptIndianRupee,
  recalls: CalendarClock,
  lijo: CalendarSync,
  athira: Pill,
  collected: IndianRupee,
  batches: PackageSearch,
};

/** The answer card's slate line (plan §2.8: "Looked up: bills, 1 to 26 Oct, unpaid"); the filters print in the working area */
const ASK_SOURCE: Record<AskTopic, string> = {
  recalls: "visits, recalls",
  payments: "bills, all dates",
  lijo: "Dr. Nisha's calendar, Tue 27 Oct",
  athira: "prescriptions, alerts",
  collected: "payments, today",
  batches: "stock batches, expiry dates",
};

/** The recall answer's other offer, "Remind all 18 on WhatsApp" (rule AR-08's first step, on request) */
const ASK_REMIND = {
  reply: "Remind all 18 on WhatsApp.",
  confirm:
    "Send the 18 patients a WhatsApp with free times for a cleaning, only to patients who agreed to reminders. Patients without WhatsApp get an SMS.",
  done: "Done. The reminders are on their way. You'll see them in the run log under Automations.",
} as const;

const HELD = "Nothing is sent, booked or charged until you press Confirm.";

const lijoVisit = VISITS.find((v) => v.patient === "Lijo Philip");
const lijoConfirm = (pick: AskTime) =>
  `Move ${lijoVisit?.patient ?? "Lijo Philip"}'s check-up from today ${t12(lijoVisit?.start ?? "18:00")} to ${TODAY.tomorrow}, ${pick}. He gets a WhatsApp.`;

/** What the page shows at this instant, from the state or the tour */
type AskView = {
  topic: AskTopic | null;
  step: AskStep;
  offer: "call" | "remind";
  pick: AskTime;
  held: boolean;
  lang: "en" | "ml";
  mic: boolean;
  /** the composer's typed share of the question (null: the placeholder) */
  typing: number | null;
  sent: boolean;
  thinking: number;
  answer: number;
  confirm: number;
  tap: number;
  /** the tour drives the page */
  tour: boolean;
};

function askView(st: AskState, cue: TourCue | undefined): AskView {
  const m = tourMoves(cue, ["typed", "thinking", "answer", "confirm", "tap"] as const);
  if (!m) {
    const acts = st.topic ? ASK_ACTS[st.topic] : false;
    return {
      ...st,
      typing: null,
      sent: st.topic !== null,
      thinking: 0,
      answer: st.topic ? 1 : 0,
      confirm: acts && st.step !== "answer" ? 1 : 0,
      tap: 0,
      tour: false,
    };
  }
  const sent = m.typed >= 1;
  return {
    tour: true,
    topic: "recalls",
    step: m.confirm > 0 ? (m.tap >= 0.5 ? "done" : "confirm") : "answer",
    offer: "call",
    pick: "5:30 pm",
    held: false,
    lang: "en",
    mic: false,
    typing: sent ? null : m.typed,
    sent,
    thinking: m.thinking,
    answer: m.answer,
    confirm: m.confirm,
    tap: m.tap,
  };
}

/**
 * The tour's empty thread: until the question is sent, the first-time card sits on the input (as a chat
 * does), so the close shot of the question typing shows the chips, not an empty column; on Send the
 * thread slides up into its usual place (top first) as the question and the "Looking up" chip arrive.
 * The thread's free space under the card alone, in design pixels (measured at 1280: the thread runs 521
 * from y 140, the card is 155 tall).
 */
const ASK_LIFT = 366;

export function AskPage({ uid, p = 1, s: st = ASK_DEFAULT, on, cue }: ScreenProps<AskState, AskAction>) {
  const v = askView(st, cue);
  const lift = !v.tour ? 0 : !v.sent ? ASK_LIFT : ASK_LIFT * (1 - easeOutCubic(v.thinking));
  return (
    <>
      <TopBar
        title="Ask Odanta"
        sub="Answers from your clinic's records. It acts only after you confirm."
        ask={false}
        user="owner"
        extra={
          <Btn kind="outline" icon={History}>
            Question log
          </Btn>
        }
        action={{ label: "New question", onClick: on ? () => on({ type: "new" }) : undefined, id: "newQuestion" }}
        cue={cue}
      />
      <PageBody className={s.ask}>
        <section className={s.askLeft} aria-label="Conversation (sample)">
          <div className={s.thread}>
            <div className={s.threadInner} style={lift > 0.05 ? { transform: `translateY(calc(var(--odpx) * ${lift.toFixed(2)}))` } : undefined}>
              <AskIntro v={v} on={on} cue={cue} p={p} />
              <AskThread v={v} on={on} cue={cue} />
            </div>
          </div>
          <AskComposer v={v} on={on} cue={cue} />
        </section>
        <section className={s.askRight} aria-label="Working area (sample)" style={rise(p, 0.12)}>
          <AskWork v={v} on={on} cue={cue} p={p} />
        </section>
      </PageBody>
    </>
  );
}

/** The first-time card: a solid periwinkle block with the six chips (white pills; the playing one charcoal) */
function AskIntro({ v, on, cue, p }: { v: AskView; on?: (a: AskAction) => void; cue?: TourCue; p: number }) {
  return (
    <div className={s.intro} style={rise(p, 0)}>
      <div className={s.introHead}>
        <AiAvatar size={26} />
        <p className={s.introTitle}>{ASK.intro}</p>
      </div>
      <div className={s.chips}>
        {ASK.chips.map((c) => {
          const id = c.id as AskTopic;
          const I = ASK_CHIP_ICON[id];
          const onNow = v.sent && v.topic === id;
          const inner = (
            <>
              <I aria-hidden strokeWidth={1.75} />
              {c.q}
            </>
          );
          return on ? (
            <button key={id} type="button" className={cx(s.chip, onNow && s.chipOn)} aria-pressed={onNow} onClick={() => on({ type: "chip", topic: id })} style={ring(cue, `chip-${id}`)}>
              {inner}
            </button>
          ) : (
            <span key={id} className={cx(s.chip, onNow && s.chipOn)} style={ring(cue, `chip-${id}`)}>
              {inner}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** One assistant message: the app-icon avatar, then the content (a card, the confirm card, a chip) */
function AiRow({ children, style, id }: { children: ReactNode; style?: CSSProperties; id?: string }) {
  return (
    <div className={s.aiRow} style={style} id={id}>
      <AiAvatar />
      <div className={s.aiRowBody}>{children}</div>
    </div>
  );
}

function AskThread({ v, on, cue }: { v: AskView; on?: (a: AskAction) => void; cue?: TourCue }) {
  if (!v.topic || !v.sent) return null;
  const t = v.topic;
  const q = ASK[t].q;
  const items: ReactNode[] = [
    <ChatBubble key="q" from="user">
      {q}
    </ChatBubble>,
  ];
  if (v.answer <= 0) {
    if (v.thinking > 0)
      items.push(
        <AiRow key="thinking" style={land(v.thinking, 0, 0.6)}>
          <span className={s.thinking}>
            <Search aria-hidden strokeWidth={1.75} />
            {ASK.thinking}
          </span>
        </AiRow>,
      );
    return <>{items}</>;
  }
  items.push(
    <div key="a" style={{ ...land(v.answer, 0, 0.7), ...ring(cue, "answer") }} className={s.answerWrap}>
      <ChatBubble from="ai">
        <p>{ASK[t].a}</p>
        {t === "lijo" && (
          <span className={s.options}>
            {TOMORROW.freeNisha.map((time) => {
              const picked = v.step !== "answer" && v.pick === time;
              return (
                <Btn
                  key={time}
                  size="s"
                  kind={picked ? "peri" : "outline"}
                  icon={Clock}
                  pressed={on ? picked : undefined}
                  onClick={on && v.step !== "done" ? () => on({ type: "pick", time: time as AskTime }) : undefined}
                >
                  {time}
                </Btn>
              );
            })}
          </span>
        )}
        <p className={s.source}>
          <Search aria-hidden strokeWidth={1.75} />
          <span>Looked up: {ASK_SOURCE[t]}</span>
        </p>
      </ChatBubble>
    </div>,
  );
  if (!ASK_ACTS[t] || v.confirm <= 0) return <>{items}</>;

  const reply = t === "recalls" ? (v.offer === "remind" ? ASK_REMIND.reply : ASK.recalls.followUp) : t === "lijo" ? v.pick : null;
  if (reply)
    items.push(
      <div key="reply" className={s.replyWrap} style={land(v.confirm, 0, 0.55)}>
        <ChatBubble from="user">{reply}</ChatBubble>
      </div>,
    );
  const ask =
    t === "recalls" ? (v.offer === "remind" ? ASK_REMIND.confirm : ASK.recalls.confirm) : t === "payments" ? ASK.payments.confirm : lijoConfirm(v.pick);
  const done = t === "recalls" ? (v.offer === "remind" ? ASK_REMIND.done : ASK.recalls.done) : t === "payments" ? ASK.payments.done : ASK.lijo.done;
  const pressed = v.tap > 0 && v.step === "confirm";
  items.push(
    <AiRow key="confirm" style={{ ...land(v.confirm, 0.2, 0.8) }}>
      <ConfirmCard
        state={v.step === "done" ? "done" : "ask"}
        done={done}
        onConfirm={on ? () => on({ type: "confirm" }) : undefined}
        onChange={on ? () => on({ type: "change" }) : undefined}
        onCancel={on ? () => on({ type: "cancel" }) : undefined}
        cue={pressed ? { ...cue, ring: [...(cue?.ring ?? []), "confirmBtn"] } : cue}
        style={ring(cue, "confirm")}
      >
        {ask}
      </ConfirmCard>
      {v.held && v.step === "confirm" && (
        <p className={s.held} role="status">
          <Lock aria-hidden strokeWidth={1.75} />
          {HELD}
        </p>
      )}
    </AiRow>,
  );
  return <>{items}</>;
}

/** The input bar: the question (typing in the tour), the mic, English · മലയാളം, Send; the standing line under it */
function AskComposer({ v, on, cue }: { v: AskView; on?: (a: AskAction) => void; cue?: TourCue }) {
  const typing = v.typing !== null && v.typing > 0;
  return (
    <div className={s.composer}>
      <div className={s.inputBar} style={ring(cue, "input")}>
        {typing ? <TypingLine text={ASK.recalls.q} frac={v.typing ?? 0} /> : <span className={cx(s.inputText, s.inputPlaceholder)}>{ASK.placeholder}</span>}
        <span className={s.inputTools}>
          {on ? (
            <button type="button" className={cx(s.mic, v.mic && s.micOn)} aria-pressed={v.mic} aria-label="Ask by voice" onClick={() => on({ type: "mic" })}>
              <Mic aria-hidden strokeWidth={1.75} />
            </button>
          ) : (
            <span className={cx(s.mic, v.mic && s.micOn)} role="img" aria-label="Ask by voice">
              <Mic aria-hidden strokeWidth={1.75} />
            </span>
          )}
          <span className={s.lang} role={on ? "group" : undefined} aria-label="Language">
            {(["en", "ml"] as const).map((l, i) => {
              const label = ASK.languages[i];
              const cls = cx(s.langItem, v.lang === l && s.langOn, l === "ml" && kitStyles.ml);
              return on ? (
                <button key={l} type="button" className={cls} aria-pressed={v.lang === l} onClick={() => on({ type: "lang", lang: l })} lang={l === "ml" ? "ml" : "en"}>
                  {label}
                </button>
              ) : (
                <span key={l} className={cls} lang={l === "ml" ? "ml" : "en"}>
                  {label}
                </span>
              );
            })}
          </span>
          {on ? (
            <button type="button" className={cx(s.send, typing && s.sendReady)} aria-label="Send" disabled>
              <ArrowUp aria-hidden strokeWidth={2} />
            </button>
          ) : (
            <span className={cx(s.send, typing && s.sendReady)} role="img" aria-label="Send">
              <ArrowUp aria-hidden strokeWidth={2} />
            </span>
          )}
        </span>
      </div>
      <p className={s.disclaimer}>{ASK.disclaimer}</p>
    </div>
  );
}

/** The question typing into the input (the caret is a still bar: nothing loops) */
function TypingLine({ text, frac }: { text: string; frac: number }) {
  const n = Math.round(text.length * clamp01(frac));
  return (
    <span className={s.inputText}>
      {text.slice(0, n)}
      <i className={s.caret} aria-hidden />
    </span>
  );
}

/* ———————————————— Ask Odanta: the working area ———————————————— */

function WorkHead({ icon: I, title, sub, right }: { icon: LucideIcon; title: string; sub: string; right?: ReactNode }) {
  return (
    <div className={s.workHead}>
      <span className={s.workIcon} aria-hidden>
        <I strokeWidth={1.75} />
      </span>
      <div className={s.workHeadText}>
        <p className={s.workTitle}>{title}</p>
        <p className={s.workSub}>{sub}</p>
      </div>
      {right}
    </div>
  );
}

/** "What I looked up:" and the filters it used (Xale's pattern, plan §3.4.1) */
function LookedUp({ text, cue, o = 1 }: { text: string; cue?: TourCue; o?: number }) {
  return (
    <p className={s.lookedUp} style={{ ...land(o, 0, 0.6), ...ring(cue, "lookedUp") }}>
      <Search aria-hidden strokeWidth={1.75} />
      <span>
        <b>{ASK.lookedUpLabel}</b> {text}
      </span>
    </p>
  );
}

function AskWork({ v, on, cue, p }: { v: AskView; on?: (a: AskAction) => void; cue?: TourCue; p: number }) {
  if (!v.topic || !v.sent || v.answer <= 0) {
    if (v.sent && v.thinking > 0) return <WorkThinking o={v.thinking} />;
    return <WorkEmpty />;
  }
  const o = v.answer;
  switch (v.topic) {
    case "recalls":
      return <WorkRecalls v={v} o={o} on={on} cue={cue} />;
    case "payments":
      return <WorkPayments v={v} o={o} cue={cue} p={p} />;
    case "lijo":
      return <WorkLijo v={v} o={o} on={on} cue={cue} />;
    case "athira":
      return <WorkAthira o={o} cue={cue} />;
    case "collected":
      return <WorkCollected o={o} cue={cue} p={p} />;
    case "batches":
      return <WorkBatches o={o} cue={cue} p={p} />;
  }
}

function WorkEmpty() {
  return (
    <div className={s.workEmpty}>
      <span className={s.workEmptyIcon} aria-hidden>
        <Table2 strokeWidth={1.75} />
      </span>
      <p className={s.workEmptyTitle}>The working area</p>
      <p className={s.workEmptyText}>The table or chart behind each answer shows here, with what I looked up.</p>
    </div>
  );
}

function WorkThinking({ o }: { o: number }) {
  return (
    <div className={s.workThinking} style={land(o, 0, 0.5)}>
      <span className={s.thinking}>
        <Search aria-hidden strokeWidth={1.75} />
        {ASK.thinking}
      </span>
      <div className={s.skelRows}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={s.skelRow}>
            <Skel w={26} h={26} />
            <Skel w={140 - (i % 3) * 18} h={12} />
            <Skel w={56} h={12} />
            <Skel w={110} h={12} />
          </span>
        ))}
      </div>
    </div>
  );
}

function WorkRecalls({ v, o, on, cue }: { v: AskView; o: number; on?: (a: AskAction) => void; cue?: TourCue }) {
  const rows = RECALLS.rows;
  const agreed = rows.filter((r) => r.agreedToCalls).length;
  const chosen = v.step !== "answer" ? v.offer : null;
  return (
    <>
      <WorkHead icon={CalendarClock} title="Cleaning recalls, not booked" sub="Kakkanad · due 1 to 26 Oct 2026" right={<Chip size="m">{RECALLS.due} patients</Chip>} />
      <LookedUp text={ASK.recalls.lookedUp} cue={cue} o={o} />
      <div className={s.kpis3} style={land(o, 0.1, 0.6)}>
        <Kpi value={RECALLS.due} label="due, no visit booked" tone="peri" />
        <Kpi value={rows.length} label="no reply to two WhatsApps" />
        <Kpi value={agreed} label="agreed to reminder calls" />
      </div>
      <div className={s.table} role="table" aria-label="Patients with a cleaning recall due, not booked (sample)">
        <div className={cx(s.tr, s.th, s.trRecall)} role="row">
          <span role="columnheader">Patient</span>
          <span role="columnheader">Due</span>
          <span role="columnheader">Last cleaning</span>
          <span role="columnheader">WhatsApp reminders</span>
          <span role="columnheader">Calls</span>
        </div>
        {rows.map((r, i) => (
          <div key={r.name} className={cx(s.tr, s.trRecall)} role="row" style={land(o, 0.15 + i * 0.07, 0.45)}>
            <span className={s.who} role="cell">
              <Avatar initials={initialsOf(r.name)} tint={tintOf(r.name)} size={24} />
              {r.name}
            </span>
            <span role="cell" className={s.numCell}>
              {r.due}
            </span>
            <span role="cell" className={s.numCell}>
              {r.lastCleaning}
            </span>
            <span role="cell" className={s.dim}>
              {r.whatsapp}
            </span>
            <span role="cell">
              <StatusChip tone="good" size="s">
                Agreed
              </StatusChip>
            </span>
          </div>
        ))}
        <div className={cx(s.tr, s.trMore)} role="row" style={land(o, 0.6, 0.4)}>
          <span role="cell">{RECALLS.more} more</span>
        </div>
      </div>
      <div className={s.workActions} style={land(o, 0.7, 0.3)}>
        {ASK.recalls.buttons.map((b, i) => {
          const offer = i === 0 ? "remind" : "call";
          const isOn = chosen === offer;
          return (
            <Btn
              key={b}
              kind={i === 1 ? "primary" : isOn ? "peri" : "outline"}
              size="s"
              icon={i === 0 ? MessageCircle : PhoneCall}
              pressed={on ? isOn : undefined}
              onClick={on && v.step !== "done" ? () => on({ type: "offer", offer }) : undefined}
            >
              {b}
            </Btn>
          );
        })}
      </div>
      <p className={s.workNote} style={land(o, 0.75, 0.25)}>
        <PhoneCall aria-hidden strokeWidth={1.75} />
        Odanta Voice calls only patients who agreed to reminder calls, 9:00 am to 6:00 pm, and says it is an AI.
      </p>
    </>
  );
}

function WorkPayments({ v, o, cue, p }: { v: AskView; o: number; cue?: TourCue; p: number }) {
  const total = BILLS_OPEN.reduce((a, b) => a + b.balance, 0);
  const largest = BILLS_OPEN.reduce((a, b) => (b.balance > a.balance ? b : a));
  const others = BILLS_OPEN.filter((b) => !b.atNextVisit);
  const sent = v.step === "done";
  return (
    <>
      <WorkHead icon={ReceiptIndianRupee} title="Open bills" sub="Kakkanad · all dates" right={<Chip size="m">{MONEY.openBills} open</Chip>} />
      <LookedUp text={ASK.payments.lookedUp} cue={cue} o={o} />
      <div className={s.kpis3} style={land(o, 0.1, 0.6)}>
        <Kpi value={<Inr value={MONEY.allOpen} prop />} label={`${MONEY.openBills} bills open`} tone="peri" />
        <Kpi value={<Inr value={total} prop />} label={`${BILLS_OPEN.length} need a follow-up`} />
        <Kpi value={<Inr value={largest.balance} prop />} label={`Largest: ${largest.patient}`} />
      </div>
      <div className={s.table} role="table" aria-label="Bills with a balance that need a follow-up (sample)">
        <div className={cx(s.tr, s.th, s.trPay)} role="row">
          <span role="columnheader">Patient and bill</span>
          <span role="columnheader">Paid</span>
          <span role="columnheader" className={s.right}>
            Balance
          </span>
          <span role="columnheader">Next step</span>
        </div>
        {BILLS_OPEN.map((b, i) => {
          const share = b.paid / b.total;
          return (
            <div key={b.bill} className={cx(s.tr, s.trPay, b === largest && s.trHi)} role="row" style={land(o, 0.15 + i * 0.06, 0.45)}>
              <span className={s.who} role="cell">
                <Avatar initials={initialsOf(b.patient)} tint={tintOf(b.patient)} size={24} />
                <span className={s.whoText}>
                  <span>{b.patient}</span>
                  <span className={s.whoSub}>{b.bill}</span>
                </span>
              </span>
              <span role="cell" className={s.paidCell}>
                <span className={s.paidBar} aria-hidden>
                  <i style={{ width: `${Math.round(share * 1000 * easeOutCubic(p)) / 10}%` }} />
                </span>
                <span className={s.dimSmall}>
                  {Math.round(share * 100)}% of {inr(b.total)}
                </span>
              </span>
              <span role="cell" className={cx(s.right, s.money)}>
                <Inr value={b.balance} />
              </span>
              <span role="cell" className={s.nextCell}>
                {b.atNextVisit ? (
                  <StatusChip tone="info" size="s">
                    Next visit
                  </StatusChip>
                ) : sent ? (
                  <StatusChip tone="good" size="s">
                    Reminder sent
                  </StatusChip>
                ) : null}
                <span className={s.dimSmall}>{b.next}</span>
              </span>
            </div>
          );
        })}
      </div>
      <p className={s.workNote} style={land(o, 0.7, 0.3)}>
        <MessageCircle aria-hidden strokeWidth={1.75} />
        {BILLS_HEAD.preview.replace(/^7 /, `${others.length} `)}
      </p>
    </>
  );
}

function WorkLijo({ v, o, on, cue }: { v: AskView; o: number; on?: (a: AskAction) => void; cue?: TourCue }) {
  const visit = lijoVisit;
  const moved = v.step === "done";
  return (
    <>
      <WorkHead icon={CalendarSync} title="Move a visit" sub={`Dr. Nisha · ${TODAY.tomorrow}, after 5:00 pm`} right={<Chip size="m">{TOMORROW.freeNisha.length} free times</Chip>} />
      <LookedUp text={ASK.lijo.lookedUp} cue={cue} o={o} />
      <div className={s.moveFrom} style={land(o, 0.1, 0.5)}>
        <p className={s.blockLabel}>The visit · today</p>
        <div className={s.moveVisit}>
          <VisitBlock
            slot={4}
            name={visit?.patient ?? "Lijo Philip"}
            work={visit?.work ?? "Check-up"}
            status={moved ? "cancelled" : "notConfirmed"}
            size="l"
            statusWord
          />
          <p className={s.moveMeta}>
            {t12(visit?.start ?? "18:00")} to {t12(visit?.end ?? "18:30")} · Chair 1 · Dr. Nisha
            {moved && <span className={s.moveMetaNote}> · moved to {TODAY.tomorrow}, {v.pick}</span>}
          </p>
        </div>
      </div>
      <span className={s.moveArrow} aria-hidden style={land(o, 0.25, 0.4)}>
        <ArrowDown strokeWidth={1.75} />
      </span>
      <div className={s.moveTo} style={land(o, 0.3, 0.5)}>
        <p className={s.blockLabel}>Dr. Nisha is free · {dayShort(TOMORROW.iso)}</p>
        <div className={s.slots}>
          {TOMORROW.freeNisha.map((time) => {
            const picked = v.step !== "answer" && v.pick === time;
            const inner = (
              <>
                <span className={s.slotTime}>{time}</span>
                <span className={s.slotMeta}>30 minutes · Chair 1</span>
                {picked && (
                  <span className={s.slotChip}>
                    {moved ? (
                      <StatusChip tone="good" size="s">
                        Moved
                      </StatusChip>
                    ) : (
                      <StatusChip tone="info" size="s">
                        Chosen
                      </StatusChip>
                    )}
                  </span>
                )}
              </>
            );
            return on && v.step !== "done" ? (
              <button key={time} type="button" className={cx(s.slot, picked && s.slotOn)} aria-pressed={picked} onClick={() => on({ type: "pick", time: time as AskTime })}>
                {inner}
              </button>
            ) : (
              <span key={time} className={cx(s.slot, picked && s.slotOn)}>
                {inner}
              </span>
            );
          })}
        </div>
      </div>
      <p className={s.workNote} style={land(o, 0.6, 0.4)}>
        <MessageCircle aria-hidden strokeWidth={1.75} />
        After you confirm, Lijo Philip gets a WhatsApp with the new time.
      </p>
    </>
  );
}

function WorkAthira({ o, cue }: { o: number; cue?: TourCue }) {
  const rx = ATHIRA_RX;
  return (
    <>
      <WorkHead
        icon={Pill}
        title="Last prescription"
        sub={`${ATHIRA.name} · ${ATHIRA.file}`}
        right={
          <StatusChip tone="critical" size="m" icon={TriangleAlert} dot={false}>
            {ATHIRA.allergy.label}
          </StatusChip>
        }
      />
      <LookedUp text={ASK.athira.lookedUp} cue={cue} o={o} />
      <div className={s.rx} style={land(o, 0.12, 0.6)}>
        <div className={s.rxHead}>
          <Avatar initials={ATHIRA.initials} tint="rose" size={36} />
          <div className={s.whoText}>
            <span className={s.rxName}>{ATHIRA.name}</span>
            <span className={s.whoSub}>{ATHIRA.line}</span>
          </div>
          <span className={s.rxLang}>
            <span className={cx(s.langItem, s.langOn)}>{rx.language}</span>
            <span className={cx(s.langItem, kitStyles.ml)} lang="ml">
              {rx.languageSwitch}
            </span>
          </span>
        </div>
        <p className={s.rxMeta}>
          <FileText aria-hidden strokeWidth={1.75} className={s.inlineIcon} />
          {rx.number} · {rx.date} · {rx.by}
        </p>
        <ul className={s.rxItems}>
          {rx.items.map((it) => (
            <li key={it.name} className={s.rxItem}>
              <span className={s.rxPill} aria-hidden>
                <Pill strokeWidth={1.75} />
              </span>
              <span className={s.whoText}>
                <span className={s.rxDrug}>
                  {it.name} {it.strength} {it.form}
                </span>
                <span className={s.rxDose}>
                  {it.dose} · {it.days}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <p className={s.rxAdvice}>{rx.advice}</p>
        <WarnBox title={rx.allergy} />
        <div className={s.rxActions}>
          <Btn size="s" icon={Download}>
            {rx.actions[0]}
          </Btn>
          <Btn size="s" icon={Share2}>
            {rx.actions[1]}
          </Btn>
          <Btn size="s" kind="primary" icon={Save}>
            {rx.actions[2]}
          </Btn>
        </div>
      </div>
    </>
  );
}

function WorkCollected({ o, cue, p }: { o: number; cue?: TourCue; p: number }) {
  const max = Math.max(...MONEY.byMethod.map((m) => m.value));
  const colors = ["var(--od-peri-500)", "var(--od-peri-400)", "var(--od-peri-300)"];
  return (
    <>
      <WorkHead icon={IndianRupee} title="Collected today" sub={`${TODAY.short} · Kakkanad · by ${TODAY.nowLabel}`} right={<Chip size="m">{MONEY.byMethod.length} methods</Chip>} />
      <LookedUp text={ASK.collected.lookedUp} cue={cue} o={o} />
      <div className={s.bigFigure} style={land(o, 0.1, 0.6)}>
        <Inr value={MONEY.collectedToday} small prop className={s.bigInr} />
        <span className={s.bigNote}>so far today</span>
      </div>
      <div className={s.hbars} role="img" aria-label={`Collected today by method: ${MONEY.byMethod.map((m) => `${m.label} ${inr(m.value)}`).join(", ")}`}>
        {MONEY.byMethod.map((m, i) => {
          const local = easeOutCubic(span(Math.min(p, o), i * 0.1, 0.7 + i * 0.1));
          return (
            <div key={m.key} className={s.hbar} style={land(o, 0.15 + i * 0.1, 0.5)}>
              <span className={s.hbarLabel}>{m.label}</span>
              <span className={s.hbarTrack}>
                <i style={{ width: `${Math.round((m.value / max) * 1000 * local) / 10}%`, background: colors[i] }} />
              </span>
              <span className={s.hbarValue}>
                <Inr value={m.value} />
              </span>
            </div>
          );
        })}
        <span className={s.hbarAxis} aria-hidden>
          <span>₹0</span>
          <span>{inr(max)}</span>
        </span>
      </div>
      <div className={s.splitBlock} style={land(o, 0.5, 0.5)}>
        <p className={s.blockLabel}>Share of today's {inr(MONEY.collectedToday)}</p>
        <StackBar segments={MONEY.byMethod.map((m, i) => ({ value: m.value, color: colors[i], label: m.label }))} w={480} h={12} p={Math.min(p, o)} label="Today's collections split by method" />
        <Legend items={MONEY.byMethod.map((m, i) => ({ label: m.label, color: colors[i], value: inr(m.value) }))} style={{ marginTop: px(10) }} />
      </div>
      <div className={s.kpis2} style={land(o, 0.6, 0.4)}>
        <Kpi value={<Inr value={MONEY.billedToday} prop />} label="Billed today" />
        <Kpi value={<Inr value={MONEY.expensesToday} prop />} label="Expenses entered today" />
      </div>
    </>
  );
}

function WorkBatches({ o, cue, p }: { o: number; cue?: TourCue; p: number }) {
  return (
    <>
      <WorkHead icon={PackageSearch} title="Batches by expiry" sub={`Kakkanad · from ${TODAY.short}`} right={<Chip size="m">0 this month</Chip>} />
      <LookedUp text={ASK.batches.lookedUp} cue={cue} o={o} />
      <div className={s.kpis2} style={land(o, 0.1, 0.6)}>
        <Kpi value="0" label="expire in October" tone="peri" />
        <Kpi value={EXPIRING.length} label="expire within 30 days" tone="warn" />
      </div>
      <p className={s.blockLabel} style={land(o, 0.2, 0.4)}>
        Use these first
      </p>
      <div className={s.batches}>
        {EXPIRING.map((b, i) => (
          <div key={b.batch} className={s.batch} style={land(o, 0.25 + i * 0.1, 0.45)}>
            <span className={s.batchIcon} aria-hidden>
              <PackageSearch strokeWidth={1.75} />
            </span>
            <span className={s.whoText}>
              <span className={s.batchName}>{b.item}</span>
              <span className={s.whoSub}>
                Batch {b.batch} · {b.qty}
              </span>
            </span>
            <span className={s.batchDays}>
              <span className={s.batchTrack} aria-hidden>
                <i style={{ width: `${Math.round((b.daysLeft / 30) * 1000 * easeOutCubic(Math.min(p, o))) / 10}%` }} />
              </span>
              <span className={s.dimSmall}>Expires {b.expires}</span>
            </span>
            <StatusChip tone="warning" size="s">
              {b.daysLeft} days
            </StatusChip>
          </div>
        ))}
      </div>
      <p className={s.workNote} style={land(o, 0.7, 0.3)}>
        <Clock aria-hidden strokeWidth={1.75} />
        Bars show the days left out of 30.
      </p>
    </>
  );
}

/** Ask Odanta's zoom targets (design pixels, the default conversation at 1280) */
export const ASK_BOXES: Record<"input" | "lookedUp" | "answer" | "confirm", Box> = {
  input: { x: 116, y: 672, w: 600, h: 52 },
  lookedUp: { x: 756, y: 212, w: 480, h: 52 },
  answer: { x: 116, y: 353, w: 600, h: 95 },
  confirm: { x: 156, y: 507, w: 560, h: 126 },
};

/* ================================================================================================
 * Screen 4. Odanta Voice, the AI receptionist (/calls) · Front desk · Add-on
 *
 * Top: "AI receptionist" with the Odanta Voice mark, the mint pill "On ·
 * answers 8:00 am to 8:00 pm · hands over to the front desk", the tabs.
 * Left (260): today in a mint block (23 calls, 14 in, 9 out), the outcomes
 * donut and the languages. Right (860): the live call (the transcript, its
 * "Sample call" tag, "What it's doing", Take over the call, Listen, End).
 * Under them: today's calls (8 of 23) and the calls lined up.
 *
 * Tour (scene 4), cue.k keys:
 *   wave      any number  the bars' phase (turns); absent = still bars
 *   typed     0..1  the transcript types in, line by line (by characters)
 *   lock      0..1  the opening's "AI assistant," and "recorded." ring (the
 *                   value is the ring's opacity: the tour fades it in once the
 *                   camera is on the opening, and out before "books")
 *   doing     0..1  "What it's doing" ticks its five steps
 *   booked    0..1  "Booked: 4:30 pm, Chair 3, Dr. Joel" lands (its step lights)
 *   takeOver  0..1  the button is pressed (ringed from 0); from 0.5 "You're on the call"
 *   list      0..1  the pull back to today's calls: Aysha Hiba's row ringed
 * The two phrases also ring by cue.ring: opening-ai, opening-recorded. Ring
 * ids: live, linedUp, opening, doing, takeOver, calls, row-aysha (and
 * row-<who> for every row).
 * ============================================================================================== */

export type CallsTab = "live" | "calls" | "linedUp" | "settings";

export type CallsState = {
  tab: CallsTab;
  /** A call row's summary drawer: the row's time ("10:12"); null: closed */
  open: string | null;
  /** "Take over the call" pressed: the live card reads "You're on the call" */
  takenOver: boolean;
  listening: boolean;
};

export type CallsAction =
  | { type: "tab"; tab: CallsTab }
  | { type: "open"; call: string }
  | { type: "close" }
  | { type: "takeOver" }
  | { type: "listen" }
  | { type: "end" };

export const CALLS_DEFAULT: CallsState = { tab: "live", open: null, takenOver: false, listening: false };

export function callsReduce(st: CallsState, a: CallsAction): CallsState {
  switch (a.type) {
    case "tab":
      return { ...st, tab: a.tab, open: null };
    case "open":
      return { ...st, open: a.call };
    case "close":
      return { ...st, open: null, tab: st.tab === "settings" ? "live" : st.tab };
    case "takeOver":
      return { ...st, takenOver: true };
    case "listen":
      return { ...st, listening: !st.listening };
    case "end":
      // the demo's reset: the AI keeps the call, nobody listens in
      return { ...st, takenOver: false, listening: false };
    default:
      return st;
  }
}

const CALLS_TABS = [
  { key: "live", label: "Live" },
  { key: "calls", label: "Today's calls" },
  { key: "linedUp", label: "Lined up" },
  { key: "settings", label: "Settings" },
] as const;

/** A row's ring id: row-aysha, row-kiran … (the live call is row-live, the returned missed call row-missed) */
const rowId = (c: CallRow) => (c.live ? "row-live" : c.who.startsWith("+") ? "row-missed" : `row-${c.who.split(" ")[0].toLowerCase()}`);

/** What a call's summary says (the person who takes a hand-over sees it; plan §3.4.2) */
const CALL_SUMMARY: Readonly<Record<string, { summary: string; next?: string; tone?: Tone; nextLabel?: string }>> = {
  "11:38": { summary: "Haris · a cleaning this evening · booked 4:30 pm with Dr. Joel", next: "WhatsApp: booking confirmation, queued", tone: "info", nextLabel: "On the call" },
  "11:05": { summary: "Kiran Davis · missed his 10:30 filling · no answer", next: FOLLOW_UPS_BY_TAB.calls.find((r) => r.id === "k-kiran")?.detail, tone: "neutral", nextLabel: "No answer (1)" },
  "10:41": { summary: "Jose Antony · timings and parking · answered from the clinic's own answers", tone: "good", nextLabel: "Answered" },
  "10:12": { summary: LIVE_CALL.handOverSummary, next: "Call back: a follow-up for the front desk, marked urgent", tone: "warning", nextLabel: LABELS.needsPerson },
  "10:00": { summary: "Lakshmi Amma · check-in after Saturday's extraction · fine, no bleeding", next: FOLLOW_UPS_BY_TAB.calls.find((r) => r.id === "k-lakshmi")?.detail, tone: "good", nextLabel: "Done" },
  "09:48": { summary: "Sneha Thomas · her aligner review · moved from Tue 3 Nov to Fri 6 Nov", tone: "good", nextLabel: "Moved" },
  "09:31": { summary: "Shihab Ali · insurance question · handed to the front desk", next: "Call back: a follow-up for the front desk", tone: "warning", nextLabel: LABELS.needsPerson },
  "09:20": { summary: "A missed call, returned · booked a check-up for Wed 28 Oct, 10:00 am", next: FOLLOW_UPS_BY_TAB.calls.find((r) => r.id === "k-missed")?.detail, tone: "good", nextLabel: "Booked" },
};

/** The donut's colours: the two good outcomes in mint greens, questions periwinkle, hand-overs amber, the rest slate */
const OUTCOME_COLOR: Record<string, string> = {
  booked: "var(--od-mint-600)",
  confirmed: "var(--od-mint-400)",
  questions: "var(--od-peri-500)",
  handed: "var(--od-warn)",
  noAnswer: "var(--od-slate-500)",
  other: "var(--od-slate-300)",
};

/** The Odanta Voice mark: five root-pill bars on a mint tile (plan §2.8; still on screens, moving in the tour) */
function VoiceMark({ size = 34, phase }: { size?: number; phase?: number }) {
  return (
    <span className={s.voiceMark} style={{ width: px(size), height: px(size), borderRadius: px(size * 0.3) }} aria-hidden>
      <WaveBars size={size * 0.52} phase={phase} />
    </span>
  );
}

type CallsView = {
  tab: CallsTab;
  open: string | null;
  takenOver: boolean;
  listening: boolean;
  wave?: number;
  typed: number;
  doing: number;
  booked: number;
  pressing: number;
  list: number;
  tour: boolean;
};

function callsView(st: CallsState, cue: TourCue | undefined): CallsView {
  const m = tourMoves(cue, ["typed", "doing", "booked", "takeOver", "list"] as const);
  const wave = cue?.k?.wave;
  if (!m) return { ...st, wave, typed: 1, doing: 1, booked: 1, pressing: 0, list: 0, tour: false };
  return {
    tab: "live",
    open: null,
    takenOver: m.takeOver >= 0.5,
    listening: false,
    wave,
    typed: m.typed,
    doing: m.doing,
    booked: m.booked,
    pressing: m.takeOver > 0 && m.takeOver < 1 ? 1 - span(m.takeOver, 0.5, 1) : 0,
    list: m.list,
    tour: true,
  };
}

export function CallsPage({ uid, p = 1, s: st = CALLS_DEFAULT, on, cue }: ScreenProps<CallsState, CallsAction>) {
  const v = callsView(st, cue);
  const openRow = v.open ? CALL_LOG.find((c) => c.time === v.open) : undefined;
  return (
    <>
      <TopBar
        title={
          <span className={s.voiceTitle}>
            <VoiceMark size={30} phase={v.wave} />
            AI receptionist
          </span>
        }
        sub={
          <span className={s.voicePill}>
            <i className={s.voicePillDot} aria-hidden />
            {CALLS.status}
          </span>
        }
        user="frontDesk"
        extra={
          <PillTabs
            items={CALLS_TABS}
            active={v.tab}
            onSelect={on ? (k) => on({ type: "tab", tab: k as CallsTab }) : undefined}
            label="Receptionist views"
            cue={cue}
            style={{ width: px(430) }}
          />
        }
        cue={cue}
      />
      <PageBody className={cx(s.calls, v.tab !== "live" && v.tab !== "settings" && s.callsAlt)}>
        <CallsToday v={v} p={p} />
        {v.tab === "calls" ? (
          <CallsAll v={v} on={on} cue={cue} p={p} />
        ) : v.tab === "linedUp" ? (
          <CallsLinedUpFull p={p} />
        ) : (
          <>
            <LiveCall v={v} on={on} cue={cue} p={p} />
            <CallsList v={v} on={on} cue={cue} p={p} />
            <LinedUp cue={cue} p={p} />
          </>
        )}
        {v.tab !== "live" && v.tab !== "settings" && <HandOvers p={p} />}
      </PageBody>
      {v.tab === "settings" && <VoiceSettings on={on} />}
      {openRow && <CallSummary row={openRow} on={on} />}
    </>
  );
}

/** The left column: today in a mint block, the outcomes donut and the languages */
function CallsToday({ v, p }: { v: CallsView; p: number }) {
  const t = CALLS;
  return (
    <>
      <Card tone="mint" pad={18} className={s.todayMint} style={rise(p, 0)}>
        <div className={s.todayTop}>
          <span className={s.todayKicker}>Odanta Voice · today</span>
          <span className={s.onCall}>
            <i aria-hidden />
            {t.card.live}
          </span>
        </div>
        <p className={s.todayBig}>
          <span className={s.todayNum}>{t.total}</span>
          <span className={s.todayUnit}>calls</span>
        </p>
        <p className={s.todayInOut}>
          <ArrowDownLeft aria-hidden strokeWidth={2} />
          {t.in} in
          <ArrowUpRight aria-hidden strokeWidth={2} />
          {t.out} out
        </p>
        <StackBar
          segments={[
            { value: t.in, color: "var(--od-charcoal)", label: "In" },
            { value: t.out, color: "#FFFFFF", label: "Out" },
          ]}
          w={224}
          h={8}
          p={p}
          label={`${t.in} calls in, ${t.out} out`}
        />
      </Card>
      <Card className={s.outcomes} pad={16} style={rise(p, 0.06)}>
        <div className={s.miniHead}>
          <p className={s.miniTitle}>Outcomes</p>
          <span className={s.miniSub}>{t.total} calls today</span>
        </div>
        <div className={s.donutRow}>
          <Donut
            segments={t.outcomes.map((o) => ({ value: o.value, color: OUTCOME_COLOR[o.key], label: o.label }))}
            size={92}
            thickness={13}
            p={p}
            label={`Call outcomes today: ${t.outcomes.map((o) => `${o.label} ${o.value}`).join(", ")}`}
          >
            <span className={s.donutMid}>
              <b>{t.total}</b>
              calls
            </span>
          </Donut>
          <Legend column items={t.outcomes.map((o) => ({ label: o.label, color: OUTCOME_COLOR[o.key], value: o.value }))} style={{ flex: 1, gap: px(4) }} />
        </div>
        <div className={s.langs}>
          <p className={s.langsLine}>
            Languages today: English {t.languages.english}, Malayalam {t.languages.malayalam}
          </p>
          <StackBar
            segments={[
              { value: t.languages.english, color: "var(--od-peri-500)", label: "English" },
              { value: t.languages.malayalam, color: "var(--od-mint-500)", label: "Malayalam" },
            ]}
            w={224}
            h={8}
            p={p}
            label={`Languages today: English ${t.languages.english}, Malayalam ${t.languages.malayalam}`}
          />
        </div>
      </Card>
    </>
  );
}

/** Characters before each transcript line (the tour types them in at one pace) */
const LINE_START: readonly number[] = LIVE_CALL.lines.reduce<number[]>((acc, l, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + LIVE_CALL.lines[i - 1].text.length);
  return acc;
}, []);
const LINE_TOTAL = LIVE_CALL.lines.reduce((a, l) => a + l.text.length, 0);

function LiveCall({ v, on, cue, p }: { v: CallsView; on?: (a: CallsAction) => void; cue?: TourCue; p: number }) {
  const chars = v.typed * LINE_TOTAL;
  // the opening's two locked phrases ring on the tour's `lock` (0 to 1, with its fades), or when the cue names them
  const lock = clamp01(cue?.k?.lock ?? 0);
  const ringAi = Math.max(lock, ringOf(cue, "opening-ai"));
  const ringRec = Math.max(lock, ringOf(cue, "opening-recorded"));
  const steps = LIVE_CALL.doing;
  const doneCount = Math.min(steps.length, Math.floor(v.doing * steps.length + 1e-6));
  const taken = v.takenOver;
  return (
    <div className={s.live} style={{ ...rise(p, 0.04), ...ring(cue, "live") }} aria-label="Live call (sample)" role="region">
      <div className={s.liveHead}>
        <VoiceMark size={42} phase={v.wave} />
        <div className={s.liveWho}>
          <p className={s.liveCaller}>
            {LIVE_CALL.caller} · <MaskedPhone value={LIVE_CALL.phone} /> · {LIVE_CALL.duration} · {LIVE_CALL.language}
          </p>
          <p className={s.liveMeta}>
            {taken ? (
              <StatusChip tone="good" size="s">
                {LIVE_CALL.takenOver}
              </StatusChip>
            ) : (
              <StatusChip tone="info" size="s">
                AI on the call
              </StatusChip>
            )}
            <span>In · started {LIVE_CALL.started}</span>
            {v.listening && (
              <StatusChip tone="neutral" size="s" icon={Headphones} dot={false}>
                Listening
              </StatusChip>
            )}
          </p>
        </div>
        <div className={s.liveBtns}>
          <Btn
            kind="primary"
            icon={Headset}
            pressed={on ? taken : undefined}
            onClick={on ? () => on({ type: "takeOver" }) : undefined}
            style={{
              width: px(158),
              ...ring(cue, "takeOver", v.pressing),
              ...(v.pressing > 0 ? { transform: `translateY(calc(var(--odpx) * ${(v.pressing * 1.5).toFixed(2)}))` } : undefined),
            }}
          >
            {taken ? LIVE_CALL.takenOver : LIVE_CALL.buttons[0]}
          </Btn>
          <Btn icon={Headphones} pressed={on ? v.listening : undefined} onClick={on ? () => on({ type: "listen" }) : undefined}>
            {LIVE_CALL.buttons[1]}
          </Btn>
          <Btn icon={PhoneOff} onClick={on ? () => on({ type: "end" }) : undefined}>
            {LIVE_CALL.buttons[2]}
          </Btn>
        </div>
      </div>
      <div className={s.liveBody}>
        <div className={s.transcript}>
          <p className={s.transcriptHead}>
            <span>Transcript</span>
            <SampleCallTag />
            <span className={s.transcriptLang}>{LIVE_CALL.language}</span>
          </p>
          <div className={s.lines} style={ring(cue, "opening", 0)}>
            {LIVE_CALL.lines.map((l, i) => {
              const start = LINE_START[i];
              const frac = clamp01((chars - start) / l.text.length);
              if (v.tour && frac <= 0)
                return (
                  <TranscriptLine key={i} who={l.who} style={{ visibility: "hidden" }}>
                    {l.text}
                  </TranscriptLine>
                );
              if (i === 0) {
                return (
                  <TranscriptLine key={i} who="ai" style={ring(cue, "opening")}>
                    <Typed
                      text={l.text}
                      frac={frac}
                      marks={[
                        // the ring takes the comma and the full stop with the words, so it never cuts across them
                        { word: "AI assistant,", style: markRing(ringAi) },
                        { word: "recorded.", style: markRing(ringRec) },
                      ]}
                    />
                  </TranscriptLine>
                );
              }
              return (
                <TranscriptLine key={i} who={l.who} typed={frac < 1 ? frac : undefined}>
                  {l.text}
                </TranscriptLine>
              );
            })}
          </div>
        </div>
        <div className={s.doing} style={ring(cue, "doing")}>
          <p className={s.doingTitle}>{"What it's doing"}</p>
          <ol className={s.doingSteps}>
            {steps.map((d, i) => {
              const done = i < doneCount;
              const isBooked = d.step === "Booked";
              const landing = isBooked && v.booked > 0 && v.booked < 1 ? v.booked : isBooked && v.booked >= 1 ? 1 : 0;
              return (
                <li key={d.step} className={cx(s.doingStep, done && s.doingDone, isBooked && done && s.doingBooked)} style={isBooked && landing > 0 && landing < 1 ? ringStyle(1 - easeOutCubic(landing) * 0.6) : undefined}>
                  <span className={s.doingNode} aria-hidden>
                    {done ? <Check strokeWidth={2.25} /> : <i />}
                  </span>
                  <span className={s.doingText}>
                    <span className={s.doingLabel}>{d.step}</span>{" "}
                    <span className={s.doingWhat} style={isBooked && landing > 0 && landing < 1 ? land(landing, 0, 0.6) : undefined}>
                      {d.text}
                    </span>
                  </span>
                  {!done && <span className={kitStyles.srOnly}>, not yet</span>}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

function CallRowLine({ c, on, cue, list, tall }: { c: CallRow; on?: (a: CallsAction) => void; cue?: TourCue; list: number; tall?: boolean }) {
  const id = rowId(c);
  const isAysha = id === "row-aysha";
  const Way = c.way === "In" ? ArrowDownLeft : ArrowUpRight;
  const main = (
    <>
      <span className={s.callTime}>{c.time}</span>
      <span className={cx(s.callWay, c.way === "Out" && s.callWayOut)} aria-label={c.way === "In" ? "Incoming" : "Outgoing"} role="img">
        <Way aria-hidden strokeWidth={2} />
      </span>
      <span className={s.callWho}>
        {c.who.startsWith("+") ? <MaskedPhone value={c.who} /> : c.who}
        <span className={s.callWhy}> · {c.why}</span>
      </span>
    </>
  );
  return (
    <div className={cx(s.callRow, tall && s.callRowTall)} style={ring(cue, id, isAysha ? list : 0)}>
      <div className={s.callLine1}>
        {on ? (
          <button type="button" className={s.callMain} onClick={() => on({ type: "open", call: c.time })} aria-label={`${c.time}, ${c.way}, ${c.who}: ${c.why}. ${c.outcome}. Open the summary`}>
            {main}
          </button>
        ) : (
          <span className={s.callMain}>{main}</span>
        )}
      </div>
      <div className={s.callLine2}>
        <StatusChip tone={c.tone} size="s">
          {c.outcome}
        </StatusChip>
        {c.way === "Out" && <span className={s.aiCallTag}>{LABELS.aiCall}</span>}
        <span className={s.callSpacer} />
        <span className={s.callLen}>{c.length}</span>
        <IconBtn icon={Play} label={`Play the recording of the ${c.time} call (sample, no sound)`} size={20} kind="soft" />
        {on ? (
          <button type="button" className={s.summaryBtn} onClick={() => on({ type: "open", call: c.time })}>
            Summary
          </button>
        ) : (
          <span className={s.summaryBtn}>Summary</span>
        )}
      </div>
    </div>
  );
}

/** Today's calls, 8 of 23, in two columns (newest first, down then across) */
function CallsList({ v, on, cue, p }: { v: CallsView; on?: (a: CallsAction) => void; cue?: TourCue; p: number }) {
  return (
    <Card className={s.callsCard} pad={false} style={{ ...rise(p, 0.1), ...ring(cue, "calls") }}>
      <div className={s.miniHead}>
        <p className={s.miniTitle}>
          {"Today's calls"}
          <span>
            {CALL_LOG.length} of {CALLS.total}
          </span>
        </p>
        <Btn kind="ghost" size="s" onClick={on ? () => on({ type: "tab", tab: "calls" }) : undefined} iconRight={ArrowUpRight}>
          See all {CALLS.total}
        </Btn>
      </div>
      <div className={s.callsGrid}>
        {CALL_LOG.map((c) => (
          <CallRowLine key={c.time} c={c} on={on} cue={cue} list={v.list} />
        ))}
      </div>
    </Card>
  );
}

/** The calls the rules have lined up, each with the rule that queued it */
function LinedUp({ cue, p }: { cue?: TourCue; p: number }) {
  return (
    <Card className={s.linedCard} pad={false} style={{ ...rise(p, 0.14), ...ring(cue, "linedUp") }}>
      <div className={s.miniHead}>
        <p className={s.miniTitle}>
          Lined up<span>queued by your rules</span>
        </p>
        <span className={s.windowTag}>
          <Clock aria-hidden strokeWidth={1.75} />
          Calls 9:00 am to 6:00 pm
        </span>
      </div>
      <ul className={s.linedList}>
        {LINED_UP.map((l) => (
          <li key={`${l.day}-${l.time}`} className={s.lined}>
            <span className={s.linedWhen}>
              <b>{l.time}</b>
              <span>{l.day}</span>
            </span>
            <span className={s.linedText}>
              <span className={s.linedLine1}>
                <span className={s.linedWho}>{l.who}</span>
                <span className={s.ruleTag}>
                  <Workflow aria-hidden strokeWidth={1.75} />
                  {l.rule}
                </span>
              </span>
              <span className={s.linedWhy}>{l.why}</span>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/** The "Today's calls" tab: every row with its outcome, length, recording and summary */
function CallsAll({ v, on, cue, p }: { v: CallsView; on?: (a: CallsAction) => void; cue?: TourCue; p: number }) {
  return (
    <Card className={s.callsAll} pad={20} title="Today's calls" sub={`${CALL_LOG.length} of ${CALLS.total} · newest first`} style={rise(p, 0.04)} action={<Chip size="m">{CALLS.in} in · {CALLS.out} out</Chip>}>
      <div className={s.callsAllList}>
        {CALL_LOG.map((c) => (
          <CallRowLine key={c.time} c={c} on={on} cue={cue} list={v.list} tall />
        ))}
      </div>
    </Card>
  );
}

/** The "Lined up" tab: today's and tomorrow's queued calls, and the rules every call keeps */
function CallsLinedUpFull({ p }: { p: number }) {
  const days = ["Today", "Tomorrow"] as const;
  return (
    <Card className={s.callsAll} pad={20} title="Lined up" sub="Calls your rules queued · each says which rule" style={rise(p, 0.04)}>
      <div className={s.linedFull}>
        {days.map((d) => (
          <div key={d} className={s.linedDay}>
            <p className={s.blockLabel}>{d === "Today" ? `Today, ${TODAY.short}` : `Tomorrow, ${TODAY.tomorrow}`}</p>
            {LINED_UP.filter((l) => l.day === d).map((l) => (
              <div key={l.time} className={s.linedBig}>
                <span className={s.linedBigTime}>{l.time}</span>
                <span className={s.whoText}>
                  <span className={s.linedWho}>{l.who}</span>
                  <span className={s.linedWhy}>{l.why}</span>
                </span>
                <span className={s.ruleTag}>
                  <Workflow aria-hidden strokeWidth={1.75} />
                  {l.rule}
                </span>
                <span className={s.aiCallTag}>{LABELS.aiCall}</span>
              </div>
            ))}
          </div>
        ))}
        <div className={s.callRules}>
          <p className={s.blockLabel}>Every outgoing call</p>
          <ul>
            <li>
              <Clock aria-hidden strokeWidth={1.75} />
              {VOICE_SETTINGS.callWindow}
            </li>
            <li>
              <History aria-hidden strokeWidth={1.75} />
              {VOICE_SETTINGS.tries}
            </li>
            <li>
              <UserCheck aria-hidden strokeWidth={1.75} />
              Only the clinic's own patients, about their own visits, bills and follow-ups
            </li>
            <li>
              <CircleAlert aria-hidden strokeWidth={1.75} />
              Never again after a &quot;no&quot;; no offer calls by AI
            </li>
          </ul>
        </div>
      </div>
    </Card>
  );
}

/** The hand-overs waiting for a person (the other tabs' lower left) */
function HandOvers({ p }: { p: number }) {
  const rows = FOLLOW_UPS_BY_TAB.calls.filter((r) => r.chip.label === LABELS.needsPerson);
  return (
    <Card className={s.handCard} pad={18} title={LABELS.needsPerson} sub="Handed over by Odanta Voice" style={rise(p, 0.12)}>
      <ul className={s.handList}>
        {rows.map((r) => (
          <li key={r.id} className={s.hand}>
            <Avatar initials={r.who.startsWith("+") ? "#" : initialsOf(r.who)} tint={r.who.startsWith("+") ? "slate" : tintOf(r.who)} size={28} />
            <span className={s.whoText}>
              <span className={s.linedWho}>{r.who.startsWith("+") ? <MaskedPhone value={r.who} /> : r.who}</span>
              <span className={s.linedWhy}>{r.reason}</span>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/** A call row's summary (the drawer from the right) */
function CallSummary({ row, on }: { row: CallRow; on?: (a: CallsAction) => void }) {
  const sum = CALL_SUMMARY[row.time];
  return (
    <Drawer
      title={row.who.startsWith("+") ? "Returned missed call" : row.who}
      sub={
        // the drawer covers the top bar's badge, so it carries its own (as the bills and booking drawers do)
        <span className={s.drawerSub}>
          {`${row.time} · ${row.way === "In" ? "Incoming" : "Outgoing AI call"} · ${row.length}`}
          <SampleBadge />
        </span>
      }
      onClose={on ? () => on({ type: "close" }) : undefined}
      width={400}
      footer={
        <Btn kind="primary" onClick={on ? () => on({ type: "close" }) : undefined}>
          Close
        </Btn>
      }
    >
      <div className={s.sumBlock}>
        <p className={s.blockLabel}>Summary</p>
        <p className={s.sumText}>{sum?.summary ?? `${row.who} · ${row.why}`}</p>
        <span className={s.sumChips}>
          <StatusChip tone={row.tone} size="m">
            {row.outcome}
          </StatusChip>
          {sum?.nextLabel && sum.nextLabel !== row.outcome && (
            <StatusChip tone={sum.tone ?? "neutral"} size="m">
              {sum.nextLabel}
            </StatusChip>
          )}
        </span>
      </div>
      {sum?.next && (
        <div className={s.sumBlock}>
          <p className={s.blockLabel}>What happens next</p>
          <p className={s.sumNext}>{sum.next}</p>
        </div>
      )}
      <div className={s.sumBlock}>
        <p className={s.blockLabel}>Recording</p>
        <div className={s.recording}>
          <IconBtn icon={Play} label="Play the recording (sample, no sound)" size={34} kind="charcoal" />
          <WaveBars size={22} />
          <span className={s.recLen}>{row.length}</span>
          <SampleCallTag />
        </div>
        <p className={s.sumNote}>{VOICE_SETTINGS.recording}</p>
      </div>
      <div className={s.sumBlock}>
        <p className={s.blockLabel}>The call opened with</p>
        <p className={s.sumQuote}>{row.way === "In" ? LIVE_CALL.lines[0].text : "Hello, this is the AI assistant calling for Sample Dental Clinic. This call is recorded. Is now a good time?"}</p>
      </div>
    </Drawer>
  );
}

/** The receptionist's settings (a drawer): the AI and recording lines locked on */
function VoiceSettings({ on }: { on?: (a: CallsAction) => void }) {
  const open = LIVE_CALL.lines[0].text;
  const [a, rest] = open.split(VOICE_SETTINGS.locked[0]);
  const [b, c] = rest.split(VOICE_SETTINGS.locked[1]);
  return (
    <Drawer
      title="Receptionist settings"
      sub={
        <span className={s.drawerSub}>
          Kakkanad · Odanta Voice
          <SampleBadge />
        </span>
      }
      onClose={on ? () => on({ type: "close" }) : undefined}
      width={430}
      footer={
        <Btn kind="primary" onClick={on ? () => on({ type: "close" }) : undefined}>
          Done
        </Btn>
      }
    >
      <div className={s.setBlock}>
        <p className={s.blockLabel}>Greeting</p>
        <p className={s.greet}>
          {a}
          <span className={s.locked}>
            <Lock aria-hidden strokeWidth={2} />
            {VOICE_SETTINGS.locked[0]}
          </span>
          {b}
          <span className={s.locked}>
            <Lock aria-hidden strokeWidth={2} />
            {VOICE_SETTINGS.locked[1]}
          </span>
          {c}
        </p>
        <p className={s.setNote}>{VOICE_SETTINGS.lockedNote}</p>
      </div>
      <div className={s.setGrid}>
        <div className={s.setBlock}>
          <p className={s.blockLabel}>Languages</p>
          <span className={s.setChips}>
            {VOICE_SETTINGS.languages.map((l) => (
              <StatusChip key={l} tone="good" size="s" icon={Check} dot={false}>
                {l}
              </StatusChip>
            ))}
          </span>
        </div>
        <div className={s.setBlock}>
          <p className={s.blockLabel}>Voice</p>
          <p className={s.setValue}>{VOICE_SETTINGS.voice}</p>
        </div>
      </div>
      <div className={s.setBlock}>
        <p className={s.blockLabel}>Hours and the call window</p>
        <ul className={s.setList}>
          <li>
            <Clock aria-hidden strokeWidth={1.75} />
            {VOICE_SETTINGS.answers}
          </li>
          <li>
            <PhoneCall aria-hidden strokeWidth={1.75} />
            {VOICE_SETTINGS.callWindow} (India, local time)
          </li>
          <li>
            <History aria-hidden strokeWidth={1.75} />
            {VOICE_SETTINGS.tries}
          </li>
        </ul>
      </div>
      <div className={s.setBlock}>
        <p className={s.blockLabel}>Hand over to the front desk</p>
        <p className={s.setValue}>
          <MaskedPhone value={VOICE_SETTINGS.handOver.number} />
        </p>
        <p className={s.setNote}>{VOICE_SETTINGS.handOver.when}</p>
      </div>
      <div className={s.setRow}>
        <div className={s.setBlock}>
          <p className={s.blockLabel}>Recording</p>
          <p className={s.setValue}>{VOICE_SETTINGS.recording}</p>
        </div>
        <Switch on label="Recording" />
      </div>
      <div className={s.setRow}>
        <div className={s.setBlock}>
          <p className={s.blockLabel}>Emergency line</p>
          <p className={s.setValue}>
            <Siren aria-hidden strokeWidth={1.75} className={s.inlineIcon} />
            {VOICE_SETTINGS.emergency}
          </p>
        </div>
      </div>
      <div className={s.setBlock}>
        <p className={s.blockLabel}>It may answer</p>
        <span className={s.setChips}>
          {VOICE_SETTINGS.mayAnswer.map((m) => (
            <Chip key={m} size="s">
              {m}
            </Chip>
          ))}
        </span>
      </div>
    </Drawer>
  );
}

/** The receptionist's zoom targets (design pixels, the Live tab at 1280) */
export const CALLS_BOXES: Record<"live" | "linedUp" | "opening" | "doing" | "takeOver" | "calls" | "row-aysha", Box> = {
  live: { x: 396, y: 140, w: 860, h: 354 },
  linedUp: { x: 896, y: 508, w: 360, h: 240 },
  opening: { x: 414, y: 240, w: 526, h: 54 },
  doing: { x: 956, y: 212, w: 282, h: 274 },
  takeOver: { x: 894, y: 160, w: 158, h: 36 },
  calls: { x: 116, y: 508, w: 760, h: 240 },
  "row-aysha": { x: 134, y: 693, w: 350, h: 47 },
};

/* ================================================================================================
 * Screen 5. Automations (/automations) · Front desk
 *
 * Top: "Automations", "Every reminder and follow-up runs as a rule", the
 * tabs, "+ New rule". Left (360): the twelve rule cards with switches,
 * channel icons and this week's numbers, the channel chips over them and
 * "+ 15 more rules". Middle (370): the selected rule as a flow, steps
 * joined by plain lines, and its outcomes. Right (370): "Describe a rule in
 * your words" (periwinkle), the rule's run log, the failures to look at.
 *
 * Tour (scene 11), cue.k keys:
 *   chips  0..1  the channel chips ring in turn: WhatsApp, SMS, Email, AI call
 *   flow   0..1  the flow's steps light in order (the AI call step: "AI call ·
 *                9 am to 6 pm · says it is an AI and that the call is recorded")
 *   log    0..1  the rule's newest run-log line slides in on top of today's
 *                earlier two (they are there from the start)
 * Ring ids: rules, rule-ar02 … rule-ar20, channels, chip-whatsapp, chip-sms,
 * chip-email, chip-ai, aiStep, runLog.
 * ============================================================================================== */

export type AutomationsTab = "rules" | "log" | "templates" | "schedules";

export type AutomationsState = {
  tab: AutomationsTab;
  /** The selected rule's id ("AR-02") */
  rule: string;
  /** Each card's switch */
  on: Readonly<Record<string, boolean>>;
  /** "Describe a rule": Ask Odanta's draft is showing, and its switch */
  drafted: boolean;
  draftOn: boolean;
};

export type AutomationsAction =
  | { type: "tab"; tab: AutomationsTab }
  | { type: "select"; rule: string }
  | { type: "toggle"; rule: string }
  | { type: "draft" }
  | { type: "draftSwitch" };

const ruleById = (id: string): Rule => RULES.find((r) => r.id === id) ?? RULES[0];

export const AUTOMATIONS_DEFAULT: AutomationsState = {
  tab: "rules",
  rule: RULE_FLOW.rule,
  on: Object.fromEntries(RULE_CARDS.map((id) => [id, ruleById(id).on])),
  drafted: false,
  draftOn: false,
};

export function automationsReduce(st: AutomationsState, a: AutomationsAction): AutomationsState {
  switch (a.type) {
    case "tab":
      return { ...st, tab: a.tab };
    case "select":
      return RULE_CARDS.includes(a.rule) ? { ...st, rule: a.rule, tab: "rules" } : st;
    case "toggle":
      return RULE_CARDS.includes(a.rule) ? { ...st, on: { ...st.on, [a.rule]: !st.on[a.rule] } } : st;
    case "draft":
      return { ...st, drafted: !st.drafted, draftOn: false };
    case "draftSwitch":
      return st.drafted ? { ...st, draftOn: !st.draftOn } : st;
    default:
      return st;
  }
}

const AUTO_TABS = [
  { key: "rules", label: "Rules" },
  { key: "log", label: "Run log" },
  { key: "templates", label: "Message templates" },
  { key: "schedules", label: "Schedules" },
] as const;

/** The channel chips over the list (the tour rings them in turn) */
const CHANNEL_CHIPS: readonly Channel[] = ["whatsapp", "sms", "email", "ai"];

const CHANNEL_ICON: Record<Channel, LucideIcon> = {
  whatsapp: MessageCircle,
  sms: MessageSquareText,
  email: Mail,
  ai: PhoneCall,
  followUp: UserCheck,
  staff: Users,
};
const CHANNEL_WORD: Record<Channel, string> = { whatsapp: "WhatsApp", sms: "SMS", email: "Email", ai: LABELS.aiCall, followUp: "Follow-up", staff: "Team" };

type FlowDef = {
  steps: readonly { kind: FlowKind; label: string; text: string; note?: string }[];
  stops?: string;
};

const AI_NOTE = "Says it is an AI and that the call is recorded";

/** Each card's flow, from the starter rules (plan §3.4.3); Please confirm is data.ts's RULE_FLOW */
const FLOWS: Readonly<Record<string, FlowDef>> = {
  "AR-02": { steps: RULE_FLOW.steps as FlowDef["steps"] },
  "AR-03": {
    steps: [
      { kind: "trigger", label: "Trigger", text: "2 hours before a visit" },
      { kind: "sms", label: "SMS", text: "Your visit today, with directions" },
    ],
  },
  "AR-04": {
    steps: [
      { kind: "trigger", label: "Trigger", text: "30 minutes after the start, not arrived" },
      { kind: "ai", label: "AI call", text: "9 am to 6 pm", note: AI_NOTE },
      { kind: "whatsapp", label: "WhatsApp", text: "If no answer: free times to rebook" },
      { kind: "ai", label: "AI call", text: "The next day, a second call", note: "At most once a day and twice a week" },
      { kind: "followUp", label: "Follow-up", text: "Day 3: for the front desk" },
    ],
    stops: "Rebooked",
  },
  "AR-06": {
    steps: [
      { kind: "trigger", label: "Trigger", text: "1 day after a visit, when the plan has sittings left and none is booked" },
      { kind: "whatsapp", label: "WhatsApp", text: "Free times for the next sitting" },
      { kind: "ai", label: "AI call", text: "Day 3, 9 am to 6 pm (or SMS)", note: AI_NOTE },
      { kind: "followUp", label: "Follow-up", text: "Day 7: for the front desk" },
    ],
    stops: "Booked",
  },
  "AR-07": {
    steps: [
      { kind: "trigger", label: "Trigger", text: "The dentist sets the next visit (\"review in 7 days\", \"in 3 months\")" },
      { kind: "check", label: "Check", text: "Not booked at the desk" },
      { kind: "whatsapp", label: "WhatsApp", text: "7 days before the date: free times" },
      { kind: "followUp", label: "If not booked by the date", text: "The next-sitting steps (AR-06)" },
    ],
    stops: "Booked",
  },
  "AR-08": {
    steps: [
      { kind: "trigger", label: "Trigger", text: "On the due date (six months by default)" },
      { kind: "whatsapp", label: "WhatsApp", text: "Free times (SMS without WhatsApp)" },
      { kind: "whatsapp", label: "WhatsApp", text: "Day 7: a second message" },
      { kind: "followUp", label: "Follow-up", text: "Day 21: for the front desk" },
      { kind: "ai", label: "AI call (optional, off)", text: "Day 14, only patients who agreed to reminder calls", note: AI_NOTE },
    ],
    stops: "Booked",
  },
  "AR-11": {
    steps: [
      { kind: "trigger", label: "Trigger", text: "10:00 am, the next working day after an extraction, implant or surgery" },
      { kind: "whatsapp", label: "WhatsApp", text: "\"Reply 1 if you are fine, 2 if you need us\"" },
      { kind: "ai", label: "AI call", text: "For patients who prefer calls", note: AI_NOTE },
      { kind: "followUp", label: "Follow-up, urgent", text: "A \"2\", any pain, swelling or bleeding, or no reply by 2:00 pm: the dentist and the desk" },
    ],
    stops: "Reply \"1\"",
  },
  "AR-13": {
    steps: [
      { kind: "trigger", label: "Trigger", text: "7 days after a bill with a balance" },
      { kind: "whatsapp", label: "WhatsApp", text: "The amount and how to pay (UPI QR, or a payment link)" },
      { kind: "ai", label: "AI call", text: "Day 15, 9 am to 6 pm (or SMS)", note: AI_NOTE },
      { kind: "followUp", label: "Follow-up", text: "Day 30: the owner's list, for accounts" },
    ],
    stops: "Paid",
  },
  "AR-16": {
    steps: [
      { kind: "trigger", label: "Trigger", text: "The lab marks the work back" },
      { kind: "whatsapp", label: "WhatsApp", text: "Times for the fit" },
      { kind: "ai", label: "AI call", text: "2 days later, if no fit is booked (or SMS)", note: AI_NOTE },
    ],
    stops: "Fit booked",
  },
  "AR-23": {
    steps: [
      { kind: "trigger", label: "Trigger", text: "An item falls below its reorder level" },
      { kind: "check", label: "Draft order", text: "Adds it to the draft purchase order" },
      { kind: "followUp", label: "Tell", text: "The manager who orders stock" },
    ],
    stops: "Ordered",
  },
  "AR-19": {
    steps: [
      { kind: "trigger", label: "Trigger", text: "2 hours after the visit closes" },
      { kind: "whatsapp", label: "WhatsApp", text: "How did the visit go? With the clinic's review link" },
    ],
  },
  "AR-20": {
    steps: [
      { kind: "trigger", label: "Trigger", text: "On the birthday, 10:00 am" },
      { kind: "check", label: "Check", text: "Agreed to \"offers and news\"" },
      { kind: "whatsapp", label: "WhatsApp", text: "A birthday greeting (marketing template)" },
    ],
  },
};

/** The run log's entries for a rule (plan §4.3 screen 5's names) */
const RULE_LOG_NAME: Readonly<Record<string, string>> = { "AR-02": "Please confirm", "AR-04": "Missed visit", "AR-08": "Cleaning recall", "AR-11": "Next-day check-in", "AR-23": "Low stock" };

/** How each run-log line reads as a status and a channel (the Run log tab) */
const LOG_STATUS: Readonly<Record<string, { label: string; channel: Channel }>> = {
  "11:39 Booking confirmation": { label: "Delivered", channel: "whatsapp" },
  "11:05 Missed visit": { label: "No answer", channel: "ai" },
  "10:00 Next-day check-in": { label: "Marked fine", channel: "ai" },
  "10:00 Please confirm": { label: "4 confirmed", channel: "ai" },
  "09:20 Missed call": { label: "Booked", channel: "ai" },
  "09:00 Please confirm": { label: "Waiting", channel: "whatsapp" },
  "08:30 Cleaning recall": { label: "1 booked", channel: "sms" },
  "08:00 Low stock": { label: "Draft order", channel: "staff" },
};

/** Ask Odanta's draft of the example rule (plan §3.4.3: drafted for the owner to check and switch on) */
const DRAFT = {
  when: "The lab marks a crown back",
  cond: "Agreed to WhatsApp",
  action: "WhatsApp with times for the fit; 2 days later an AI call",
  at: "9:00 am to 6:00 pm",
  label: "Ask Odanta drafted it",
  note: "Check it, then switch it on. Nothing runs before that.",
} as const;

export function AutomationsPage({ uid, p = 1, s: st = AUTOMATIONS_DEFAULT, on, cue }: ScreenProps<AutomationsState, AutomationsAction>) {
  const m = tourMoves(cue, ["chips", "flow", "log"] as const);
  const tab = m ? "rules" : st.tab;
  const rule = m ? RULE_FLOW.rule : st.rule;
  return (
    <>
      <TopBar
        title="Automations"
        sub="Every reminder and follow-up runs as a rule"
        user="frontDesk"
        extra={
          <PillTabs
            items={AUTO_TABS}
            active={tab}
            onSelect={on ? (k) => on({ type: "tab", tab: k as AutomationsTab }) : undefined}
            label="Automation views"
            cue={cue}
            equal={false}
          />
        }
        action={{ label: "New rule", id: "newRule" }}
        cue={cue}
      />
      <PageBody className={s.auto}>
        {tab === "rules" ? (
          <>
            <RulesList st={st} rule={rule} on={on} cue={cue} chips={m?.chips} p={p} />
            <RuleFlow st={st} rule={rule} on={on} cue={cue} flow={m?.flow} p={p} />
            <div className={s.autoRight}>
              <Describe st={st} on={on} p={p} />
              {!st.drafted && <RuleLog rule={rule} cue={cue} log={m?.log} p={p} on={on} />}
              <NeedsLook p={p} />
            </div>
          </>
        ) : tab === "log" ? (
          <RunLogTab p={p} />
        ) : tab === "templates" ? (
          <TemplatesTab p={p} />
        ) : (
          <SchedulesTab p={p} uid={uid} />
        )}
      </PageBody>
    </>
  );
}

function ChanIcon({ c }: { c: Channel }) {
  const I = CHANNEL_ICON[c];
  return (
    <span className={cx(s.chanIcon, c === "ai" && s.chanIconAi)} role="img" aria-label={CHANNEL_WORD[c]} title={CHANNEL_WORD[c]}>
      <I aria-hidden strokeWidth={1.75} />
    </span>
  );
}

function RulesList({ st, rule, on, cue, chips, p }: { st: AutomationsState; rule: string; on?: (a: AutomationsAction) => void; cue?: TourCue; chips?: number; p: number }) {
  const lit = chips === undefined ? -1 : chips >= 1 ? 3 : Math.floor(chips * 4);
  return (
    <Card className={s.rulesCard} pad={false} style={{ ...rise(p, 0), ...ring(cue, "rules") }}>
      <div className={s.rulesHead}>
        <div className={s.rulesTitleRow}>
          <p className={s.rulesTitle}>Rules</p>
          <span className={s.rulesCount}>
            {RULE_CARDS.length} of {RULES.length} · this week
          </span>
        </div>
        <div className={s.chanRow} style={ring(cue, "channels")} aria-label="Channels">
          {CHANNEL_CHIPS.map((c, i) => (
            <ChannelChip key={c} channel={c} style={ring(cue, `chip-${c}`, chips !== undefined && chips > 0 && chips < 1 && i === lit ? 1 : 0)} />
          ))}
        </div>
      </div>
      <ul className={s.ruleList}>
        {RULE_CARDS.map((id) => {
          const r = ruleById(id);
          const card = r.card;
          if (!card) return null;
          const isOn = st.on[id] ?? r.on;
          const sel = id === rule;
          const ringId = `rule-${id.toLowerCase().replace("-", "")}`;
          const w = RULE_WEEK.confirm;
          const nameBits = (
            <>
              <span className={s.ruleName}>
                {card.label}
                <span className={s.ruleId}>{id}</span>
              </span>
              <span className={s.ruleWeek}>{isOn ? card.week : "Off"}</span>
              {id === RULE_FLOW.rule && isOn && (
                <StackBar
                  segments={[
                    { value: w.confirmed, color: "var(--od-mint-600)", label: "Confirmed" },
                    { value: w.moved, color: "var(--od-peri-500)", label: "Moved" },
                    { value: w.cancelled, color: "var(--od-slate-500)", label: "Cancelled" },
                    { value: w.waiting, color: "var(--od-warn)", label: "Waiting" },
                  ]}
                  w={200}
                  h={5}
                  p={p}
                  label={card.week}
                />
              )}
            </>
          );
          return (
            <li key={id} className={cx(s.rule, sel && s.ruleOn, !isOn && s.ruleOff)} style={ring(cue, ringId)}>
              <Switch on={isOn} label={`${card.label} (${id})`} onToggle={on ? () => on({ type: "toggle", rule: id }) : undefined} />
              {on ? (
                <button
                  type="button"
                  className={s.ruleMain}
                  onClick={() => on({ type: "select", rule: id })}
                  aria-current={sel ? "true" : undefined}
                  aria-label={`${card.label}, ${id}: show its flow and log`}
                  title={`${card.when}: ${card.does}`}
                >
                  {nameBits}
                </button>
              ) : (
                <span className={s.ruleMain} title={`${card.when}: ${card.does}`}>
                  {nameBits}
                </span>
              )}
              <span className={s.ruleChans}>
                {r.channels.map((c) => (
                  <ChanIcon key={c} c={c} />
                ))}
              </span>
            </li>
          );
        })}
      </ul>
      <p className={s.rulesMore}>{RULE_FLOW.more}</p>
    </Card>
  );
}

function RuleFlow({ st, rule, on, cue, flow, p }: { st: AutomationsState; rule: string; on?: (a: AutomationsAction) => void; cue?: TourCue; flow?: number; p: number }) {
  const r = ruleById(rule);
  const card = r.card;
  const def = FLOWS[rule] ?? FLOWS["AR-02"];
  const isOn = st.on[rule] ?? r.on;
  const isConfirm = rule === RULE_FLOW.rule;
  const n = def.steps.length + (isConfirm ? 1 : 0);
  const litCount = flow === undefined ? -1 : Math.min(n, Math.floor(flow * n + 1e-6));
  const state = (i: number): "lit" | "dim" | undefined => (flow === undefined ? undefined : i < litCount ? "lit" : "dim");
  return (
    <Card className={s.flowCard} pad={false} style={rise(p, 0.06)}>
      <div className={s.flowHead}>
        <div className={s.whoText}>
          <p className={s.flowTitle}>
            {card?.label ?? r.name}
            <span className={s.ruleId}>{r.id}</span>
          </p>
          <p className={s.flowSub}>{card?.when ?? r.when}</p>
        </div>
        <Chip size="s">{r.category.split(",")[0]}</Chip>
        <Switch on={isOn} label={`${card?.label ?? r.name} (${r.id})`} onToggle={on ? () => on({ type: "toggle", rule }) : undefined} />
      </div>
      {!isConfirm && (
        <p className={s.weekPlain}>
          <b>This week:</b> {isOn ? card?.week : "Off"}
        </p>
      )}
      <div className={s.flow}>
        {def.steps.map((stp, i) => {
          const last = i === def.steps.length - 1 && !isConfirm;
          const isAi = stp.kind === "ai";
          return (
            <FlowStep
              key={i}
              kind={stp.kind}
              label={stp.label}
              text={stp.text}
              note={stp.note}
              last={last}
              state={state(i)}
              style={isAi && isConfirm ? flowRing(ringOf(cue, "aiStep")) : undefined}
            >
              {stp.kind === "whatsapp" && isConfirm && (
                <div className={s.preview} aria-label={`Preview of ${RULE_FLOW.template}`}>
                  <p>{RULE_FLOW.preview}</p>
                </div>
              )}
            </FlowStep>
          );
        })}
        {isConfirm && (
          <FlowStep
            kind="outcome"
            label="Outcomes"
            last
            state={state(def.steps.length)}
            text={
              <span className={s.outcomesGrid}>
                {RULE_FLOW.outcomes.map((o) => (
                  <span key={o.label} className={s.outcome}>
                    <StatusChip tone={o.tone} size="s">
                      {o.label}
                    </StatusChip>
                    <span className={s.outcomeText}>{o.text}</span>
                  </span>
                ))}
              </span>
            }
          />
        )}
      </div>
      <p className={s.flowFoot}>
        {isConfirm ? (
          <>
            <MessageCircle aria-hidden strokeWidth={1.75} />
            {RULE_FLOW.week}
          </>
        ) : (
          <>
            <Workflow aria-hidden strokeWidth={1.75} />
            {def.stops ? `Stops when: ${def.stops}` : "Runs once for each visit"} · {r.category}
          </>
        )}
      </p>
    </Card>
  );
}

function Describe({ st, on, p }: { st: AutomationsState; on?: (a: AutomationsAction) => void; p: number }) {
  const d = RULE_FLOW.describe;
  return (
    <Card tone="peri" pad={18} className={cx(s.describe, st.drafted && s.describeOpen)} style={rise(p, 0.1)}>
      <p className={s.describeTitle}>
        <PenLine aria-hidden strokeWidth={1.75} />
        {d.title}
      </p>
      <p className={s.describeInput}>&ldquo;{d.example}&rdquo;</p>
      {st.drafted ? (
        <>
          <p className={s.draftLabel}>
            <MessagesSquare aria-hidden strokeWidth={1.75} />
            {DRAFT.label}
          </p>
          <RuleChain when={DRAFT.when} cond={DRAFT.cond} action={DRAFT.action} at={DRAFT.at} />
          <div className={s.describeFoot}>
            <span className={s.describeNote}>{DRAFT.note}</span>
            <Switch on={st.draftOn} label="Switch on the drafted rule" onToggle={on ? () => on({ type: "draftSwitch" }) : undefined} />
          </div>
          <div className={s.draftActions}>
            <Btn kind="white" size="s" onClick={on ? () => on({ type: "draft" }) : undefined}>
              Not now
            </Btn>
          </div>
        </>
      ) : (
        <div className={s.describeFoot}>
          <span className={s.describeNote}>{d.note}</span>
          <Btn kind="primary" size="s" icon={MessagesSquare} onClick={on ? () => on({ type: "draft" }) : undefined}>
            Draft it
          </Btn>
        </div>
      )}
    </Card>
  );
}

function RuleLog({ rule, cue, log, p, on }: { rule: string; cue?: TourCue; log?: number; p: number; on?: (a: AutomationsAction) => void }) {
  const r = ruleById(rule);
  const name = RULE_LOG_NAME[rule];
  const rows = name ? RUN_LOG.filter((l) => l.rule === name) : [];
  const fails = rule === "AR-08" ? RUN_FAILURES.slice(0, 1) : [];
  return (
    <Card
      className={s.logCard}
      pad={18}
      title="This rule's run log"
      sub={`${r.card?.label ?? r.name} · today, newest first`}
      style={{ ...rise(p, 0.14), ...ring(cue, "runLog") }}
      action={
        <Btn kind="ghost" size="s" iconRight={ArrowUpRight} onClick={on ? () => on({ type: "tab", tab: "log" }) : undefined}>
          Full log
        </Btn>
      }
    >
      {rows.length === 0 && fails.length === 0 ? (
        <p className={s.logEmpty}>No runs yet today. This week: {r.card?.week ?? ""}.</p>
      ) : (
        <ul className={s.logList}>
          {fails.map((f) => (
            <li key={f.text} className={s.logRow}>
              <span className={s.logTime}>
                <TriangleAlert aria-hidden strokeWidth={1.75} className={s.warnIcon} />
              </span>
              <span className={s.logText}>{keepTimes(f.text)}</span>
            </li>
          ))}
          {rows.map((l, i) => {
            // the tour: today's earlier runs are already there; the newest slides in on top and pushes them down (the card is never empty)
            const e = log === undefined || i > 0 ? 1 : easeOutCubic(clamp01(log));
            const style: CSSProperties | undefined =
              e >= 1
                ? undefined
                : {
                    maxHeight: `calc(var(--odpx) * ${(e * 52).toFixed(2)})`,
                    marginBottom: `calc(var(--odpx) * ${(-10 * (1 - e)).toFixed(2)})`,
                    overflow: "hidden",
                    opacity: Math.round(e * 1000) / 1000,
                  };
            return (
              <li key={i} className={s.logRow} style={style}>
                <span className={s.logTime}>{l.time}</span>
                <span className={s.logText}>{keepTimes(l.text)}</span>
                <i className={cx(s.logDot, toneDot(l.tone))} aria-hidden />
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}

const toneDot = (t: Tone) => (t === "good" ? s.dotGood : t === "info" ? s.dotInfo : t === "warning" ? s.dotWarn : t === "critical" ? s.dotCrit : s.dotNeutral);

function NeedsLook({ p }: { p: number }) {
  return (
    <Card className={s.needsCard} pad={18} title="Needs a look" style={rise(p, 0.18)} action={<StatusChip tone="warning" size="s">{RUN_FAILURES.length} today</StatusChip>}>
      <ul className={s.logList}>
        {RUN_FAILURES.map((f) => (
          <li key={f.text} className={s.logRow}>
            <span className={s.logTime}>
              <TriangleAlert aria-hidden strokeWidth={1.75} className={s.warnIcon} />
            </span>
            <span className={s.logText}>{keepTimes(f.text)}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function RunLogTab({ p }: { p: number }) {
  return (
    <Card className={s.tabCard} pad={22} title="Run log" sub="Today, newest first · each run logs the consent it relied on" style={rise(p, 0)} action={<Chip size="m">{RUN_LOG.length} runs · {RUN_FAILURES.length} to look at</Chip>}>
      <div className={s.table} role="table" aria-label="Today's automation runs (sample)">
        <div className={cx(s.tr, s.th, s.trLog)} role="row">
          <span role="columnheader">Time</span>
          <span role="columnheader">Rule</span>
          <span role="columnheader">What happened</span>
          <span role="columnheader">Channel</span>
          <span role="columnheader">Status</span>
        </div>
        {RUN_FAILURES.map((f) => (
          <div key={f.text} className={cx(s.tr, s.trLog, s.trWarn)} role="row">
            <span role="cell">
              <TriangleAlert aria-hidden strokeWidth={1.75} className={s.warnIcon} />
            </span>
            <span role="cell" className={s.dim}>
              {f.text.includes("recall_due") ? "Cleaning recall" : "Odanta Voice"}
            </span>
            <span role="cell">{keepTimes(f.text)}</span>
            <span role="cell">
              <ChannelChip channel={f.text.includes("recall_due") ? "sms" : "ai"} />
            </span>
            <span role="cell">
              <StatusChip tone="warning" size="s">
                Needs a look
              </StatusChip>
            </span>
          </div>
        ))}
        {RUN_LOG.map((l, i) => {
          const st = LOG_STATUS[`${l.time} ${l.rule}`];
          const label = l.rule === "Please confirm" && l.text.startsWith("Sent 24") ? "15 of 24 confirmed" : st?.label ?? "Done";
          return (
            <div key={i} className={cx(s.tr, s.trLog)} role="row">
              <span role="cell" className={s.numCell}>
                {l.time}
              </span>
              <span role="cell" className={s.dim}>
                {l.rule}
              </span>
              <span role="cell">{keepTimes(l.text)}</span>
              <span role="cell">
                <ChannelChip channel={st?.channel ?? "whatsapp"} />
              </span>
              <span role="cell">
                <StatusChip tone={l.tone} size="s">
                  {label}
                </StatusChip>
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function TemplatesTab({ p }: { p: number }) {
  return (
    <Card
      className={s.tabCard}
      pad={22}
      title="Message templates"
      sub="Meta decides each WhatsApp template's category when it reviews it"
      style={rise(p, 0)}
      action={<Chip size="m">{TEMPLATES.length} templates</Chip>}
    >
      <div className={s.table} role="table" aria-label="Message templates (sample)">
        <div className={cx(s.tr, s.th, s.trTpl)} role="row">
          <span role="columnheader">Name</span>
          <span role="columnheader">Channel</span>
          <span role="columnheader">Category</span>
          <span role="columnheader">Status</span>
          <span role="columnheader">Languages</span>
          <span role="columnheader">Preview</span>
        </div>
        {TEMPLATES.map((t) => (
          <div key={t.name} className={cx(s.tr, s.trTpl)} role="row">
            <span role="cell" className={s.tplName}>
              {t.name}
            </span>
            <span role="cell">
              <ChannelChip channel={t.channel === "WhatsApp" ? "whatsapp" : t.channel === "SMS" ? "sms" : "email"} />
            </span>
            <span role="cell" className={s.dim}>
              {t.category}
            </span>
            <span role="cell">
              <StatusChip tone={t.tone} size="s">
                {t.status}
              </StatusChip>
            </span>
            <span role="cell" className={s.dim}>
              {t.languages}
            </span>
            <span role="cell" className={s.tplPreview}>
              {t.preview}
            </span>
          </div>
        ))}
      </div>
      <div className={s.tplNotes}>
        <Tile tone="sunk">
          <p className={s.blockLabel}>SMS in India</p>
          <p className={s.tplNote}>The DLT template ID and the six-letter header, both registered by the clinic, sit with each SMS template.</p>
        </Tile>
        <Tile tone="sunk">
          <p className={s.blockLabel}>Malayalam</p>
          <p className={s.tplNote}>Templates marked Malayalam are checked by a native speaker before use. Reminders carry the time and the clinic, never the treatment.</p>
        </Tile>
        <Tile tone="sunk">
          <p className={s.blockLabel}>Cost</p>
          <p className={s.tplNote}>
            WhatsApp utility messages to Indian numbers: {inr(WHATSAPP_UTILITY_FEE, 3)} each, plus GST, billed at cost.
          </p>
        </Tile>
      </div>
    </Card>
  );
}

/** The day's windows on one 24-hour line (to scale): quiet hours, answering, AI calls */
function DayWindows({ uid }: { uid: string }) {
  const W = 1040;
  const H = 128;
  const x = (h: number) => 40 + ((W - 60) * h) / 24;
  const lanes = [
    { y: 18, from: 8, to: 21, label: `Patient messages ${QUIET_HOURS[1]} to ${QUIET_HOURS[0]}`, fill: "var(--od-peri-200)", ink: "var(--od-peri-800)" },
    { y: 50, from: 8, to: 20, label: `Odanta Voice answers ${CALL_RULES.answersFrom} to ${CALL_RULES.answersTo}`, fill: "var(--od-mint)", ink: "var(--od-charcoal)" },
    { y: 82, from: 9, to: 18, label: `AI calls ${CALL_RULES.window[0]} to ${CALL_RULES.window[1]}`, fill: "var(--od-charcoal)", ink: "#FFFFFF" },
  ];
  const hatch = `${uid}-quiet`;
  return (
    <svg className={s.daySvg} viewBox={`0 0 ${W} ${H}`} style={{ width: px(W), height: px(H) }} role="img" aria-label={`Quiet hours ${QUIET_HOURS[0]} to ${QUIET_HOURS[1]}. ${lanes.map((l) => l.label).join(". ")}`}>
      <defs>
        <pattern id={hatch} patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
          <rect width="2" height="6" style={{ fill: "var(--od-slate-200)" }} />
        </pattern>
      </defs>
      <rect x={x(0)} y="12" width={x(8) - x(0)} height="96" rx="6" style={{ fill: `url(#${hatch})` }} />
      <rect x={x(21)} y="12" width={x(24) - x(21)} height="96" rx="6" style={{ fill: `url(#${hatch})` }} />
      {[0, 3, 6, 9, 12, 15, 18, 21, 24].map((h) => (
        <g key={h}>
          <line x1={x(h)} x2={x(h)} y1="10" y2="110" style={{ stroke: "var(--od-chart-grid)", strokeWidth: 1 }} />
          <text x={x(h)} y="124" textAnchor="middle" style={{ fontSize: 11, fill: "var(--od-chart-label)" }}>
            {h === 0 || h === 24 ? "12 am" : h === 12 ? "12 pm" : h < 12 ? `${h} am` : `${h - 12} pm`}
          </text>
        </g>
      ))}
      {lanes.map((l) => (
        <g key={l.label}>
          <rect x={x(l.from)} y={l.y} width={x(l.to) - x(l.from)} height="24" rx="12" style={{ fill: l.fill }} />
          <text x={x(l.from) + 12} y={l.y + 16} style={{ fontSize: 12, fontWeight: 600, fill: l.ink }}>
            {l.label}
          </text>
        </g>
      ))}
      <text x={x(0) + 8} y="104" style={{ fontSize: 11, fontWeight: 500, fill: "var(--od-ink-2)" }}>
        Quiet hours
      </text>
      <text x={x(21) + 8} y="104" style={{ fontSize: 11, fontWeight: 500, fill: "var(--od-ink-2)" }}>
        Quiet hours
      </text>
    </svg>
  );
}

function SchedulesTab({ p, uid }: { p: number; uid: string }) {
  const closed = Object.entries(CLOSED_DAYS).map(([iso, name]) => `${dayShort(iso)}, ${name}`);
  return (
    <div className={s.schedules}>
      <Card className={s.dayCard} pad={22} title="The day, in local time" sub="Kakkanad and Edappally, India" style={rise(p, 0)}>
        <DayWindows uid={uid} />
      </Card>
      <div className={s.schedGrid}>
        {[
          { icon: Clock, title: "Quiet hours", text: SCHEDULES.quietHours },
          { icon: PhoneCall, title: "Call window", text: `${SCHEDULES.callWindow}, local time, in every country` },
          { icon: History, title: "Tries", text: SCHEDULES.tries },
          { icon: CalendarClock, title: "Holidays", text: `${SCHEDULES.holidays}: Sundays · ${closed.join(" · ")}` },
          { icon: CircleAlert, title: "Stop words", text: SCHEDULES.stop },
          {
            icon: UserCheck,
            title: "Consent",
            text: `${SCHEDULES.consent}. Offers and birthday wishes need the separate "offers and news" consent. Each run logs the consent it relied on.`,
          },
        ].map((c, i) => (
          <Card key={c.title} pad={18} className={s.schedCard} style={rise(p, 0.06 + i * 0.03)}>
            <p className={s.schedTitle}>
              <c.icon aria-hidden strokeWidth={1.75} />
              {c.title}
            </p>
            <p className={s.schedText}>{c.text}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

/** Automations' zoom targets (design pixels, the Rules tab at 1280) */
export const AUTOMATIONS_BOXES: Record<"rules" | "rule-ar07" | "channels" | "aiStep" | "runLog", Box> = {
  rules: { x: 116, y: 140, w: 360, h: 608 },
  "rule-ar07": { x: 126, y: 399, w: 340, h: 39 },
  channels: { x: 134, y: 183, w: 324, h: 22 },
  aiStep: { x: 514, y: 489, w: 334, h: 72 },
  runLog: { x: 886, y: 330, w: 370, h: 240 },
};
