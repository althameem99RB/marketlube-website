/**
 * Tailora's office screens (docs/research/pets-2026-10-11/screens.md §2): Today (1), Ask Tailora (2, add-on),
 * Money (3), Calendar (4), Tailora Voice (5, add-on) and Automations (6). Each exports its page, its default state,
 * its reducer and the boxes the tour zooms to (design pixels on the 1280 x 760 canvas; the page body starts at
 * x 112, y 96; the boxes are measured on the drawn screen, so re-measure them after a layout change). Pure and
 * server-safe: the viewer passes `s` and `on`, print and the tour pass neither.
 *
 * No hooks here (print renders these on the server), so what needs the browser lives in handlers and ref callbacks
 * that exist only when `on` does: the calendar's drag and arrow keys, its toast's clock, and the booking drawer's
 * focus (in on open, back to the booking on close, Escape closes it).
 *
 * Figures: data.ts is the one source. A count a screen shows is read from it or worked out from it here (grooms by
 * stage, the week's totals, a rule's guards, a call's rule). The lines this file once held itself (the walk-ins, the
 * quiet hours, the AI log's times, Rocky's bill lines, the month's notes) are data.ts's now, with their tests.
 */
import { Fragment, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import {
  ArrowRight,
  Bot,
  CalendarClock,
  CalendarPlus,
  Check,
  CheckCheck,
  CircleAlert,
  Clock,
  Headset,
  Link2,
  MessageCircle,
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
  X,
} from "lucide-react";
import {
  AGEING,
  APP,
  ASK_ANSWERS,
  ASK_CHIPS,
  ASK_LOG_AT,
  BILLS,
  BOARDING_TODAY,
  BOARD_MOVES,
  BOOKINGS,
  BRUNO_BOOKING,
  BUSINESS,
  CALLS,
  CALLS_TODAY,
  CALL_RULES,
  CAT_VACCINE,
  COLUMNS,
  DAYCARE_TODAY,
  DAY_END,
  DAY_START,
  DUE_THIS_WEEK,
  FOLLOW_COUNTS,
  FOLLOW_DONE,
  FOLLOW_LABEL,
  FOLLOW_TOTAL,
  FOLLOW_UPS,
  LINED_UP,
  LIVE_CALL,
  LOW_STOCK,
  LUNA_STAY,
  MAX_VISIT,
  MONEY_TODAY,
  MONTH_NOTES,
  OCTOBER,
  OPEN_BILLS,
  OREO_CARD,
  OREO_STAY,
  PACKAGES,
  ROCKY_BILL,
  RULES,
  RULE_GUARDS,
  SEPTEMBER,
  SERVICES,
  SHIFT,
  SIMBA_BILL,
  SIX_MONTHS,
  TODAY,
  VACCINE_RULE,
  VET_TODAY,
  WALK_INS,
  WEEK,
  parentOf,
  petOf,
  type AskChip,
  type BillLine,
  type Booking,
  type CallRow,
  type Channel,
  type ColumnId,
  type FollowKind,
  type GroomStage,
  type PetId,
  type Rule,
  type ServiceKey,
  type Tone,
} from "./data";
import { clock, countUp, inr, indian } from "./format";
import { Area, Bars, Gauge, HBars, MiniMonth } from "./charts";
import { PetAvatar } from "./pets";
import {
  AiTag,
  Btn,
  Card,
  ChannelChip,
  Chip,
  Initials,
  Page,
  PillTabs,
  ServiceTag,
  Switch,
  Toast,
  TopBar,
  cx,
  ringFor,
  rise,
  svcClass,
  u,
  type Box,
  type ScreenProps,
} from "./kit";
import { SampleQr } from "./qr";
import o from "./office.module.css";

/* ═══════════════════════════════ small things every screen here uses ═══════════════════════════════ */

const lakh = (n: number) => (n === 0 ? "₹0" : n >= 100000 ? `₹${(n / 100000).toFixed(n % 100000 === 0 ? 0 : 1)} L` : `₹${Math.round(n / 1000)}k`);
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const YEAR = TODAY.iso.slice(0, 4);
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;
/** The sample day moved by n days, as the screens write a date ("Tue 3 Nov"): UTC maths and fixed names, so the server and the browser print the same */
const dayFrom = (n: number) => {
  const d = new Date(`${TODAY.iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return `${DOW[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
};
/** A rule's week in figures: "23 sent · 14 booked" → [{ n: "23", word: "sent" }, { n: "14", word: "booked" }] */
const weekStats = (week?: string) => (week ?? "").split(" · ").filter(Boolean).map((x) => ({ n: x.split(" ")[0], word: x.split(" ").slice(1).join(" ") }));
/** A service's own colour (brand.md §4.3: the kit's --c1, --c2, --c3, --c4 and --c5) for a mark that takes a colour, not a class */
const SLOT: Record<ServiceKey, string> = { vet: "#D9621A", board: "#1F7CC4", daycare: "#9C7300", groom: "#C93F6C", shop: "#2B8550" };

/* ═══════════════════════════════ 1. Today ═══════════════════════════════ */

export type TodayTab = "all" | FollowKind;
export type TodayState = { tab: TodayTab; done: readonly string[]; acted: readonly string[] };
export type TodayAction = { type: "tab"; tab: TodayTab } | { type: "done"; id: string } | { type: "act"; id: string };
export const TODAY_DEFAULT: TodayState = { tab: "all", done: ["f5"], acted: [] };

export function todayReduce(s: TodayState, a: TodayAction): TodayState {
  if (a.type === "tab") return { ...s, tab: a.tab };
  if (a.type === "done") return { ...s, done: s.done.includes(a.id) ? s.done.filter((x) => x !== a.id) : [...s.done, a.id] };
  return s.acted.includes(a.id) ? s : { ...s, acted: [...s.acted, a.id] };
}

export const TODAY_BOXES: Record<string, Box> = {
  services: { x: 112, y: 96, w: 568, h: 200 },
  kennels: { x: 696, y: 96, w: 276, h: 200 },
  money: { x: 988, y: 96, w: 276, h: 200 },
  followUps: { x: 112, y: 312, w: 568, h: 436 },
  vaccines: { x: 696, y: 312, w: 276, h: 210 },
  staff: { x: 696, y: 538, w: 276, h: 210 },
  month: { x: 988, y: 312, w: 276, h: 210 },
  stock: { x: 988, y: 538, w: 276, h: 210 },
  leoRow: { x: 132, y: 422, w: 528, h: 42 },
};

/** What a follow-up's one tap leaves behind (the chip that takes the button's place) */
const ACTED: Record<string, string> = {
  f1: `AI calls ${LINED_UP[0].at}`,
  f2: `Booked ${BRUNO_BOOKING.when.split(",")[0]}`,
  f3: "Times sent",
  f4: "Link sent again",
  f5: "Opened",
  f6: "Called",
  f7: "Calling back",
};

/** The rule that feeds each kind of follow-up (returned calls come in through the missed-call rule) */
const FEEDS: Record<FollowKind, string> = { confirm: "AR-02", vaccine: "AR-06", groom: "AR-11", bill: "AR-25", call: "AR-32" };

/** One share of a service's day: its count, its word and its colour on the tile's bar */
type Part = { n: number; word: string; color: string };
const TO_COME = "#E6DCCF";

/** Vet visits: the five states of VET_TODAY folded to four that add to its total (in consult and waiting are both "here now") */
const VET_PARTS: readonly Part[] = [
  { n: VET_TODAY.done, word: "done", color: SLOT.vet },
  { n: VET_TODAY.inConsult + VET_TODAY.waiting, word: "here now", color: "#F2B705" },
  { n: VET_TODAY.toCome, word: "to come", color: TO_COME },
  { n: VET_TODAY.missed, word: "missed", color: "#E5484D" },
];
const GROOMS = BOOKINGS.filter((b) => b.service === "groom");
const groomsAt = (...stages: GroomStage[]) => GROOMS.filter((b) => b.stage !== undefined && stages.includes(b.stage)).length;
/** Grooms by the board's stages: ready or picked up, in the salon, still booked */
const GROOM_PARTS: readonly Part[] = [
  { n: groomsAt("Ready", "Picked up"), word: "done", color: SLOT.groom },
  { n: groomsAt("Checked in", "Bath", "Dry", "Style"), word: "here now", color: "#FF9EB5" },
  { n: groomsAt("Booked"), word: "to come", color: TO_COME },
];
const BOARD_DONE = BOARDING_TODAY.checkIns.done + BOARDING_TODAY.checkOuts.done;
const BOARD_PARTS: readonly Part[] = [
  { n: BOARD_DONE, word: "done", color: SLOT.board },
  { n: BOARDING_TODAY.checkIns.total + BOARDING_TODAY.checkOuts.total - BOARD_DONE, word: "to come", color: TO_COME },
];
const DAYCARE_FREE = DAYCARE_TODAY.of - DAYCARE_TODAY.in;
const DAYCARE_PARTS: readonly Part[] = [
  { n: DAYCARE_TODAY.in, word: "in", color: SLOT.daycare },
  { n: DAYCARE_FREE, word: "free", color: TO_COME },
];

/** A service's tile: its name, the day's figure, the shares in words (each share kept whole on its line) and to scale on the bar */
function ServiceTile({ service, label, parts, line, children }: { service: ServiceKey; label: string; parts: readonly Part[]; line?: string; children: ReactNode }) {
  return (
    <div className={o.svcTile}>
      <ServiceTag service={service}>{label}</ServiceTag>
      <b className={o.svcNum}>{children}</b>
      <span className={o.svcLine}>
        {line ??
          parts.map((x, i) => (
            <Fragment key={x.word}>
              <span>
                {x.n} {x.word}
                {i < parts.length - 1 ? " ·" : ""}
              </span>{" "}
            </Fragment>
          ))}
      </span>
      <span className={o.svcBar}>
        {parts.map((x) => (
          <i key={x.word} style={{ flex: x.n, background: x.color }} />
        ))}
      </span>
    </div>
  );
}

const MONEY_SPLIT = ["#2B8550", "#8FD6A8", "#241C33"];

export function TodayPage({ p = 1, s = TODAY_DEFAULT, on, cue }: ScreenProps<TodayState, TodayAction>) {
  const tabs = [{ id: "all" as TodayTab, label: "All", count: FOLLOW_TOTAL }, ...(Object.keys(FOLLOW_COUNTS) as FollowKind[]).map((key) => ({ id: key as TodayTab, label: FOLLOW_LABEL[key], count: FOLLOW_COUNTS[key] }))];
  const all = FOLLOW_UPS.filter((f) => s.tab === "all" || f.kind === s.tab);
  const rows = all.slice(0, 6);
  const more = (s.tab === "all" ? FOLLOW_TOTAL : FOLLOW_COUNTS[s.tab]) - rows.length;
  const aiRow = rows.some((f) => f.action === "Let AI call");
  // a kind's tab with room under its rows shows the rule that feeds it, with that rule's week (the calls tab: today's calls)
  const feedId = s.tab !== "all" && rows.length <= 3 ? FEEDS[s.tab] : undefined;
  const feed = RULES.find((r) => r.id === feedId);
  const feedStats = feed?.week
    ? weekStats(feed.week).map((x) => ({ ...x, word: `${x.word} this week` }))
    : s.tab === "call"
      ? [
          { n: String(CALLS_TODAY.total), word: `calls by ${TODAY.time}` },
          { n: String(CALLS_TODAY.incoming.handedOver), word: "handed to the team" },
        ]
      : [];
  const occ = BOARDING_TODAY.now.dogs + BOARDING_TODAY.now.cats;
  const cap = BOARDING_TODAY.capacity.dogs + BOARDING_TODAY.capacity.cats;
  // FOLLOW_DONE is the day's count as the screen opens; each tick in the viewer adds to it or takes from it
  const done = FOLLOW_DONE + s.done.length - TODAY_DEFAULT.done.length;
  return (
    <>
      <TopBar kicker={`${TODAY.greeting} · ${TODAY.long}`} title={`Today at ${BUSINESS.name}`} actions={<Btn kind="primary" icon={Plus}>New booking</Btn>} />
      <Page className={o.today}>
        <Card tone="tangerine" className={o.tServices} title="Today by service" sub={`${TODAY.short} · ${TODAY.time}`} style={{ ...rise(p, 0), ...ringFor(cue, "services") }}>
          <div className={o.svcGrid}>
            <ServiceTile service="vet" label="Vet visits" parts={VET_PARTS}>
              {countUp(VET_TODAY.total, p)}
            </ServiceTile>
            <ServiceTile service="groom" label="Grooms" parts={GROOM_PARTS}>
              {countUp(GROOMS.length, p)}
            </ServiceTile>
            <ServiceTile service="board" label="Boarding" parts={BOARD_PARTS}>
              {BOARDING_TODAY.checkIns.total}
              <small> in</small> · {BOARDING_TODAY.checkOuts.total}
              <small> out</small>
            </ServiceTile>
            <ServiceTile service="daycare" label="Daycare" parts={DAYCARE_PARTS} line={`${DAYCARE_FREE} ${DAYCARE_FREE === 1 ? "place" : "places"} free today`}>
              {countUp(DAYCARE_TODAY.in, p)}
              <small> of {DAYCARE_TODAY.of}</small>
            </ServiceTile>
          </div>
        </Card>

        <Card className={o.tKennels} title="Kennels now" sub={`${BOARDING_TODAY.now.dogs} dogs · ${BOARDING_TODAY.now.cats} cats`} style={{ ...rise(p, 0.05), ...ringFor(cue, "kennels") }}>
          <div className={o.gaugeWrap}>
            <Gauge value={occ} max={cap} size={196} thick={18} p={p} title={`Kennels: ${occ} of ${cap} full`}>
              <span className={o.gaugeNum}>{Math.round((100 * occ) / cap * Math.min(1, p * 1.25))}%</span>
              <span className={o.gaugeSub}>
                {occ} of {cap} full
              </span>
            </Gauge>
          </div>
        </Card>

        <Card className={o.tMoney} title="Money today" sub={`Billed ${inr(MONEY_TODAY.billed)}`} style={{ ...rise(p, 0.1), ...ringFor(cue, "money") }}>
          <span className={o.bigMoney}>₹{indian(countUp(MONEY_TODAY.collected, p))}</span>
          <span className={o.moneyLabel}>collected</span>
          <span className={o.splitBar}>
            {MONEY_TODAY.byMethod.map((m, i) => (
              <i key={m.method} style={{ flex: m.amount, background: MONEY_SPLIT[i] }} />
            ))}
          </span>
          <span className={o.splitLegend}>
            {MONEY_TODAY.byMethod.map((m, i) => (
              <span key={m.method}>
                <i style={{ background: MONEY_SPLIT[i] }} aria-hidden />
                {m.method} {inr(m.amount)}
              </span>
            ))}
          </span>
          <span className={o.toCollect}>
            Still to collect <b>{inr(OPEN_BILLS.total)}</b>
          </span>
        </Card>

        <Card
          className={o.tFollow}
          title="Today's follow-ups"
          sub={`${FOLLOW_TOTAL} to act on · ${done} done`}
          action={<Chip tone="brand">Fed by rules, calls and staff</Chip>}
          style={{ ...rise(p, 0.15), ...ringFor(cue, "followUps") }}
        >
          <PillTabs small label="Follow-ups by kind" items={tabs} value={s.tab} onChange={on ? (tab) => on({ type: "tab", tab }) : undefined} />
          <ul className={o.followList}>
            {rows.map((f) => {
              const isDone = s.done.includes(f.id);
              const acted = !isDone && s.acted.includes(f.id);
              const pet = f.pet ? petOf(f.pet) : undefined;
              return (
                <li key={f.id} className={cx(o.followRow, isDone && o.followDone)} style={f.id === "f1" ? ringFor(cue, "leoRow") : undefined}>
                  {pet ? <PetAvatar pet={pet} size={32} /> : <Initials text="?" tint="plum" size={32} />}
                  <span className={o.followText}>
                    <b>
                      {pet ? `${pet.name} · ` : ""}
                      {f.who}
                    </b>
                    <span>{f.what}</span>
                  </span>
                  <Chip tone={isDone ? "done" : acted ? "brand" : f.tone}>{isDone ? "Done" : acted ? ACTED[f.id] ?? f.acted ?? "Sent" : f.status}</Chip>
                  <span className={o.followActs}>
                    {/* once a row is acted on, its chip says what happened and the button steps aside */}
                    {!acted && (
                      <Btn small kind={f.action === "Let AI call" ? "primary" : "soft"} icon={f.action === "Let AI call" ? Bot : f.action === "Pay link" ? Link2 : f.action === "Book" ? CalendarPlus : PhoneCall} onClick={on && !isDone ? () => on({ type: "act", id: f.id }) : undefined}>
                        {f.action}
                      </Btn>
                    )}
                    <button
                      type="button"
                      className={cx(o.tick, isDone && o.tickOn)}
                      aria-pressed={isDone}
                      aria-label={`Mark ${pet?.name ?? f.who} done`}
                      onClick={on ? () => on({ type: "done", id: f.id }) : undefined}
                      tabIndex={on ? 0 : -1}
                      disabled={!on}
                    >
                      <Check aria-hidden strokeWidth={2.4} />
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>
          {(more > 0 || aiRow) && (
            <p className={o.followMore}>
              {more > 0 ? `And ${more} more in the full list` : ""}
              {more > 0 && aiRow ? " · " : ""}
              {aiRow ? "AI calls need Tailora Voice, an add-on" : ""}
            </p>
          )}
          {feed && (
            <div className={o.feed}>
              <span className={o.feedText}>
                <i>Fed by the rule</i>
                <b>{feed.name}</b>
                <span>{feed.when}</span>
                <span className={o.feedChans}>
                  {feed.channels.map((c) => (
                    <ChannelChip key={c} channel={c} />
                  ))}
                </span>
              </span>
              {feedStats.map((x) => (
                <span key={x.word} className={o.feedStat}>
                  <b>{x.n}</b>
                  {x.word}
                </span>
              ))}
            </div>
          )}
        </Card>

        <Card tone="lemon" className={o.tVaccines} title="Vaccines due this week" sub={`${TODAY.short} to ${dayFrom(6)}`} style={{ ...rise(p, 0.2), ...ringFor(cue, "vaccines") }}>
          <span className={o.bigNum}>{countUp(DUE_THIS_WEEK.vaccines, p)}</span>
          <span className={o.vaxLine}>
            Rabies {DUE_THIS_WEEK.rabies} · DHPPi {DUE_THIS_WEEK.dhppi} · {CAT_VACCINE} {DUE_THIS_WEEK.cat3}
          </span>
          <span className={o.vaxRow}>
            <span>
              <b>{DUE_THIS_WEEK.deworming}</b> dewormings due
            </span>
            <span>
              <b>{DUE_THIS_WEEK.overdue}</b> vaccines overdue
            </span>
          </span>
        </Card>

        <Card className={o.tStaff} title="On shift" sub={`${SHIFT.on.reduce((a, b) => a + b.n, 0)} of ${SHIFT.roster}`} style={{ ...rise(p, 0.25), ...ringFor(cue, "staff") }}>
          <ul className={o.staffList}>
            {SHIFT.on.map((g, i) => (
              <li key={g.group}>
                <span className={o.staffFaces}>
                  {g.faces.map((f) => (
                    <Initials key={f} text={f} tint={(["peach", "blush", "sky", "sage"] as const)[i]} size={26} />
                  ))}
                </span>
                <span>{g.group}</span>
                <b>{g.n}</b>
              </li>
            ))}
          </ul>
        </Card>

        <Card className={o.tMonth} title="October so far" sub={`Billed, 1 to ${OCTOBER.throughDay} Oct`} style={{ ...rise(p, 0.3), ...ringFor(cue, "month") }}>
          <span className={o.monthNum}>{inr(OCTOBER.billed)}</span>
          <Area values={SIX_MONTHS.map((m) => m.billed)} labels={SIX_MONTHS.map((m) => m.month)} w={236} h={86} color="#D9621A" p={p} title="Billed each month, May to October" />
        </Card>

        <Card className={o.tStock} title="Low stock" sub={`${LOW_STOCK.length} items under their reorder level`} style={{ ...rise(p, 0.35), ...ringFor(cue, "stock") }}>
          <ul className={o.stockList}>
            {LOW_STOCK.map((item) => (
              <li key={item.name}>
                <span>{item.name}</span>
                <Chip tone={item.qty * 2 <= item.reorder ? "overdue" : "due"}>
                  {item.qty} {item.qty === 1 ? item.unit.replace(/s$/, "") : item.unit}
                </Chip>
              </li>
            ))}
          </ul>
        </Card>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 2. Ask Tailora ═══════════════════════════════ */

export type AskState = { chip: AskChip; confirmed: boolean };
export type AskAction = { type: "chip"; chip: AskChip } | { type: "confirm" } | { type: "undo" };
export const ASK_DEFAULT: AskState = { chip: "bookBruno", confirmed: false };
export function askReduce(s: AskState, a: AskAction): AskState {
  if (a.type === "chip") return { chip: a.chip, confirmed: false };
  if (a.type === "confirm") return { ...s, confirmed: true };
  return { ...s, confirmed: false };
}
/** Measured on the drawn screen (the default state, the Confirm card open): the tour's camera and cursor read these */
export const ASK_BOXES: Record<string, Box> = {
  chat: { x: 112, y: 96, w: 740, h: 652 },
  question: { x: 484, y: 118, w: 348, h: 40 },
  answer: { x: 132, y: 170, w: 700, h: 353 },
  confirm: { x: 190, y: 237, w: 540, h: 272 },
  confirmBtn: { x: 556, y: 459, w: 160, h: 36 },
  chips: { x: 132, y: 610, w: 700, h: 66 },
  side: { x: 868, y: 96, w: 396, h: 652 },
};

/** The AI log's earlier lines (who asked or confirmed what), newest first */
const AI_LOG: readonly { at: string; who: string; text: string }[] = [
  { at: ASK_LOG_AT[0], who: "Front desk", text: `Asked: ${ASK_CHIPS.find((c) => c.id === "boarding")?.q ?? ""}` },
  { at: ASK_LOG_AT[1], who: MAX_VISIT.vet, text: `Asked for ${petOf(MAX_VISIT.pet).name}'s last visit notes` },
  { at: ASK_LOG_AT[2], who: "Owner", text: `Confirmed: pay links for the ${OPEN_BILLS.pastThirty.count} bills past 30 days` },
];

export function AskPage({ p = 1, s = ASK_DEFAULT, on, cue }: ScreenProps<AskState, AskAction>) {
  const q = ASK_CHIPS.find((c) => c.id === s.chip)!;
  const ans = ASK_ANSWERS[s.chip];
  const bruno = petOf(BRUNO_BOOKING.pet);
  const typed = cue?.k?.typed;
  const qText = typed === undefined ? q.q : q.q.slice(0, Math.round(q.q.length * typed));
  const showAnswer = cue?.k?.answer ?? 1;
  const confirmed = s.confirmed || (cue?.k?.confirmed ?? 0) >= 1;
  // the log is live: the question on the screen, and the Confirm once it is pressed, are its newest lines
  const log = [
    ...(s.chip === "bookBruno" && confirmed ? [{ at: TODAY.time, who: "Owner", text: `Confirmed: ${bruno.name}, ${lowerFirst(BRUNO_BOOKING.service)}, ${BRUNO_BOOKING.when}` }] : []),
    ...(showAnswer > 0 ? [{ at: TODAY.time, who: "Owner", text: `Asked: ${q.q}` }] : []),
    ...AI_LOG,
  ];
  return (
    <>
      <TopBar kicker="Answers from your own records · it acts only after you confirm" title={<>Ask Tailora <span className={o.addOnTitle}>Add-on</span></>} />
      <Page className={o.ask}>
        <Card className={o.askChat} pad={false} style={{ ...rise(p, 0), ...ringFor(cue, "chat") }}>
          <div className={o.chatScroll}>
            <div className={o.userMsg} style={ringFor(cue, "question")}>
              <span className={o.userBubble}>{qText || " "}</span>
              <Initials text="AN" tint="sage" size={30} />
            </div>
            {showAnswer > 0 && (
              <div className={o.aiMsg} style={{ opacity: Math.min(1, showAnswer * 1.4), ...ringFor(cue, "answer") }}>
                <span className={o.aiFace}>
                  <Sparkles aria-hidden strokeWidth={2} />
                </span>
                <div className={o.aiBody}>
                  <p className={o.aiLead}>{ans.lead}</p>
                  {ans.rows && (
                    <ul className={o.aiRows}>
                      {ans.rows.map((r) => (
                        <li key={r.text}>
                          {r.pet && <PetAvatar pet={petOf(r.pet)} size={26} />}
                          <span>{r.text}</span>
                          {r.chip && <Chip tone={r.tone === "overdue" ? "overdue" : r.chip === "Booked" ? "done" : "due"}>{r.chip}</Chip>}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className={o.looked}>
                    <Search aria-hidden strokeWidth={2} />
                    Looked up: {ans.lookedUp}
                  </p>
                  {ans.actions && (
                    <div className={o.aiActs}>
                      {ans.actions.map((x) => (
                        <Btn key={x} small kind="soft" icon={ArrowRight}>
                          {x}
                        </Btn>
                      ))}
                    </div>
                  )}
                  {s.chip === "bookBruno" && (
                    <div className={o.confirm} style={ringFor(cue, "confirm")}>
                      <div className={o.confirmHead}>
                        <PetAvatar pet={bruno} size={44} />
                        <div>
                          <b>Book {bruno.name}?</b>
                          <span>
                            {bruno.breed} · {parentOf(BRUNO_BOOKING.pet).name}
                          </span>
                        </div>
                        <Chip tone={confirmed ? "done" : "due"}>{confirmed ? "Booked" : "Waiting for you"}</Chip>
                      </div>
                      <dl className={o.confirmGrid}>
                        <dt>Service</dt>
                        <dd>{BRUNO_BOOKING.service}</dd>
                        <dt>When</dt>
                        <dd>{BRUNO_BOOKING.when}</dd>
                        <dt>Groomer</dt>
                        <dd>
                          {BRUNO_BOOKING.who} · {BRUNO_BOOKING.length}
                        </dd>
                        <dt>Price</dt>
                        <dd>{inr(BRUNO_BOOKING.price)}</dd>
                        <dt>Then</dt>
                        <dd>{BRUNO_BOOKING.message}</dd>
                      </dl>
                      <p className={o.alertLine}>
                        <CircleAlert aria-hidden strokeWidth={2} />
                        On file: {lowerFirst(BRUNO_BOOKING.alert)}. {BRUNO_BOOKING.who} will see it on the board.
                      </p>
                      <div className={o.confirmBtns}>
                        {confirmed ? (
                          <>
                            <Chip tone="done">Booked. WhatsApp sent to {parentOf(BRUNO_BOOKING.pet).name}</Chip>
                            <Btn small kind="ghost" onClick={on ? () => on({ type: "undo" }) : undefined}>
                              Undo
                            </Btn>
                          </>
                        ) : (
                          <>
                            <Btn small kind="ghost">Change</Btn>
                            <Btn kind="primary" icon={Check} onClick={on ? () => on({ type: "confirm" }) : undefined} style={ringFor(cue, "confirmBtn")}>
                              Confirm booking
                            </Btn>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          <div className={o.chatFoot} style={ringFor(cue, "chips")}>
            <div className={o.chipRow} role={on ? "group" : undefined} aria-label={on ? "Questions to try" : undefined}>
              {ASK_CHIPS.map((c) =>
                on ? (
                  <button key={c.id} type="button" className={cx(o.qChip, c.id === s.chip && o.qChipOn)} aria-pressed={c.id === s.chip} onClick={() => on({ type: "chip", chip: c.id })}>
                    {c.q}
                  </button>
                ) : (
                  <span key={c.id} className={cx(o.qChip, c.id === s.chip && o.qChipOn)}>
                    {c.q}
                  </span>
                ),
              )}
            </div>
            <div className={o.inputBar} aria-hidden>
              <span>Ask about pets, bookings, bills or stock, in English or Malayalam</span>
              <i>
                <Send strokeWidth={2} />
              </i>
            </div>
          </div>
        </Card>
        <div className={o.askSide} style={ringFor(cue, "side")}>
          <Card tone="tangerine" title="What it does" style={rise(p, 0.1)}>
            <ul className={o.ticks}>
              <li>Answers from your records, with what it looked up</li>
              <li>Books, moves or reminds only after you press Confirm</li>
              <li>Keeps to each login&apos;s role</li>
            </ul>
          </Card>
          <Card title="What it never does" style={rise(p, 0.15)}>
            <ul className={o.nevers}>
              <li>Gives a diagnosis or reads an X-ray</li>
              <li>Suggests a medicine or a dose</li>
              <li>Acts without a Confirm</li>
              <li>Makes up an answer</li>
            </ul>
          </Card>
          <Card className={o.logCard2} title="The AI log" sub="Every question and action, for the owner" style={rise(p, 0.2)}>
            <ul className={o.log}>
              {log.map((l) => (
                <li key={`${l.at}-${l.text}`} className={l.at === TODAY.time ? o.logNew : undefined}>
                  <span className={o.logAt}>{l.at}</span>
                  <span className={o.logText}>
                    <b>{l.who}</b>
                    <span>{l.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 3. Money ═══════════════════════════════ */

export type MoneyState = { bill: string; view: "both" | "billed" | "collected" };
export type MoneyAction = { type: "bill"; id: string } | { type: "view"; view: MoneyState["view"] };
export const MONEY_DEFAULT: MoneyState = { bill: SIMBA_BILL.id, view: "both" };
export function moneyReduce(s: MoneyState, a: MoneyAction): MoneyState {
  return a.type === "bill" ? { ...s, bill: a.id } : { ...s, view: a.view };
}
/** Measured on the drawn screen (Simba's bill open): the tour's camera reads the sheet, its payments and its QR */
export const MONEY_BOXES: Record<string, Box> = {
  list: { x: 112, y: 96, w: 372, h: 652 },
  sheet: { x: 500, y: 96, w: 372, h: 652 },
  deposit: { x: 516, y: 454, w: 340, h: 52 },
  qr: { x: 516, y: 517, w: 340, h: 140 },
  owed: { x: 888, y: 96, w: 376, h: 250 },
  months: { x: 888, y: 362, w: 376, h: 210 },
  profit: { x: 888, y: 588, w: 376, h: 160 },
};

type Sheet = {
  id: string;
  pet: PetId;
  date: string;
  lines: readonly BillLine[];
  total: number;
  payments: readonly { label: string; amount: number }[];
  balance: number;
  status: string;
  tone: Tone;
  /** what a short bill says under its balance: the stay it bills, or how the money is being collected */
  notes?: { title: string; rows: readonly { k: string; v: string }[] };
};

const OREO_ROW = BILLS.find((b) => b.pet === OREO_STAY.pet);
const ROCKY_ROW = BILLS.find((b) => b.age !== undefined);
const ROCKY_DAYS = parseInt(ROCKY_ROW?.age ?? "0", 10);
const ROCKY_CALL = ROCKY_ROW && CALLS.find((c) => c.what.startsWith(petOf(ROCKY_ROW.pet).name));
const ROCKY_FOLLOW = ROCKY_ROW && FOLLOW_UPS.find((f) => f.kind === "bill" && f.pet === ROCKY_ROW.pet);
const BALANCE_RULE = RULES.find((r) => r.name === "Balance due");

/** The three bills that open. Simba's is data.ts's own; Oreo's and Rocky's take every total from OREO_STAY and their BILLS rows */
const SHEETS: Record<string, Sheet> = {
  [SIMBA_BILL.id]: SIMBA_BILL,
  ...(OREO_ROW && {
    [OREO_ROW.id]: {
      id: OREO_ROW.id,
      pet: OREO_ROW.pet,
      // raised today, at pickup (its number sits between Monday's and this morning's bills)
      date: `${TODAY.short} ${YEAR}`,
      lines: [{ label: `Boarding ${OREO_STAY.unit}, ${OREO_STAY.nights} nights`, qty: OREO_STAY.nights, rate: OREO_STAY.rate, amount: OREO_STAY.sub, tax: "GST 18%", taxAmount: OREO_STAY.gst }],
      total: OREO_STAY.total,
      payments: [{ label: "Deposit, held from the booking", amount: OREO_STAY.deposit }],
      balance: OREO_STAY.due,
      status: OREO_ROW.status,
      tone: OREO_ROW.tone,
      notes: {
        title: "The stay",
        rows: [
          { k: "Dates", v: `${OREO_STAY.from} to ${OREO_STAY.to}` },
          { k: "Kennel", v: `${OREO_STAY.unit}, ${OREO_STAY.nights} nights at ${inr(OREO_STAY.rate)}` },
          { k: "Pickup", v: OREO_CARD.pickup },
          { k: "Belongings", v: OREO_CARD.belongings.join(", ") },
        ],
      },
    },
  }),
  ...(ROCKY_ROW && {
    [ROCKY_ROW.id]: {
      id: ROCKY_ROW.id,
      pet: ROCKY_ROW.pet,
      date: `${dayFrom(-ROCKY_DAYS)} ${YEAR}`,
      lines: ROCKY_BILL.lines,
      total: ROCKY_ROW.total,
      payments: [{ label: `Advance, ${dayFrom(-ROCKY_DAYS)}`, amount: ROCKY_ROW.paid }],
      balance: ROCKY_ROW.balance,
      status: `Open ${ROCKY_ROW.age}`,
      tone: ROCKY_ROW.tone,
      notes: {
        title: "Collecting it",
        rows: [
          ...(ROCKY_FOLLOW ? [{ k: "Pay link", v: `${ROCKY_FOLLOW.status}, on today's follow-ups` }] : []),
          ...(ROCKY_CALL ? [{ k: "AI call", v: `${ROCKY_CALL.at} with ${ROCKY_CALL.who}: ${lowerFirst(ROCKY_CALL.outcome)}` }] : []),
          ...(BALANCE_RULE ? [{ k: "Rule", v: `${BALANCE_RULE.name}, ${lowerFirst(BALANCE_RULE.when)}` }] : []),
        ],
      },
    },
  }),
};

const EXPENSE_MAX = Math.max(...SEPTEMBER.expenses.map((e) => e.amount));
/** The two money series: billed in ink, collected in green (told apart by tone as well as hue; both 3:1 or more on white) */
const SERIES = { billed: "#241C33", collected: "#2B8550" } as const;

export function MoneyPage({ p = 1, s = MONEY_DEFAULT, on, cue }: ScreenProps<MoneyState, MoneyAction>) {
  const sheet = SHEETS[s.bill] ?? SIMBA_BILL;
  const pet = petOf(sheet.pet);
  const parent = parentOf(sheet.pet);
  const series = [
    { label: "Billed", color: SERIES.billed, values: SIX_MONTHS.map((m) => m.billed) },
    { label: "Collected", color: SERIES.collected, values: SIX_MONTHS.map((m) => m.collected) },
  ].filter((x) => s.view === "both" || x.label.toLowerCase() === s.view);
  const last = SIX_MONTHS[SIX_MONTHS.length - 1].month;
  return (
    <>
      <TopBar kicker={`October so far: billed ${inr(OCTOBER.billed)}, collected ${inr(OCTOBER.collected)}`} title="Bills and money" actions={<Btn kind="primary" icon={Plus}>New bill</Btn>} />
      <Page className={o.money}>
        <Card className={o.mList} title="Bills" sub="Open bills first · every service on one bill" pad={false} style={{ ...rise(p, 0), ...ringFor(cue, "list") }}>
          <ul className={o.billList}>
            {BILLS.map((b) => {
              const bp = petOf(b.pet);
              const sel = b.id === s.bill;
              const inner = (
                <>
                  <PetAvatar pet={bp} size={34} />
                  <span className={o.billText}>
                    <b>
                      {bp.name} · {parentOf(b.pet).name}
                    </b>
                    <span>{b.what}</span>
                    <span className={o.billId}>{b.id}</span>
                  </span>
                  <span className={o.billFig}>
                    <b>{b.total ? inr(b.total) : "No charge"}</b>
                    <Chip tone={b.tone}>{b.balance ? `${inr(b.balance)} due` : b.status}</Chip>
                  </span>
                </>
              );
              return (
                <li key={b.id}>
                  {on && SHEETS[b.id] ? (
                    <button type="button" className={cx(o.billRow, sel && o.billSel)} aria-pressed={sel} onClick={() => on({ type: "bill", id: b.id })}>
                      {inner}
                    </button>
                  ) : (
                    <span className={cx(o.billRow, sel && o.billSel)}>{inner}</span>
                  )}
                </li>
              );
            })}
          </ul>
          <div className={o.packs}>
            <b>Packages and memberships</b>
            <ul>
              {PACKAGES.map((x) => (
                <li key={x.name}>
                  <span>
                    {x.name}
                    <i>{x.note}</i>
                  </span>
                  <em>{inr(x.price)}</em>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card className={o.mSheet} pad={false} style={{ ...rise(p, 0.08), ...ringFor(cue, "sheet") }}>
          <div className={o.sheetHead}>
            <div>
              <span className={o.sheetBiz}>{BUSINESS.label}</span>
              <b className={o.sheetId}>{sheet.id}</b>
              <span className={o.sheetDate}>{sheet.date}</span>
            </div>
            <Chip tone={sheet.balance ? sheet.tone : "done"}>{sheet.status}</Chip>
          </div>
          <div className={o.sheetWho}>
            <PetAvatar pet={pet} size={30} />
            <span>
              <b>{pet.name}</b> · {pet.breed} · {parent.name} <span className={o.mask}>{parent.phone}</span>
            </span>
          </div>
          <ul className={o.lines}>
            {sheet.lines.map((l) => (
              <li key={l.label}>
                <span>
                  {l.label}
                  {l.qty && l.rate ? (
                    <i>
                      {l.qty} × {inr(l.rate)}
                    </i>
                  ) : null}
                </span>
                <em className={l.tax === "Exempt" ? o.exempt : o.taxed}>{l.tax}</em>
                <b>{inr(l.amount + l.taxAmount)}</b>
              </li>
            ))}
          </ul>
          <div className={o.totals}>
            <span>Total</span>
            <b>{inr(sheet.total)}</b>
          </div>
          <ul className={o.payments} style={ringFor(cue, "deposit")}>
            {sheet.payments.map((x) => (
              <li key={x.label}>
                <span>{x.label}</span>
                <b>− {inr(x.amount)}</b>
              </li>
            ))}
          </ul>
          <div className={o.balance} style={ringFor(cue, "qr")}>
            <SampleQr size={96} seed={sheet.id} />
            <div>
              <span>Balance</span>
              <b>{inr(sheet.balance)}</b>
              <span className={o.qrNote}>UPI QR with the amount filled in (sample, not payable)</span>
              <Btn small kind="dark" icon={Send}>
                Send on WhatsApp
              </Btn>
            </div>
          </div>
          {sheet.notes && (
            <div className={o.sheetNotes}>
              <b>{sheet.notes.title}</b>
              <dl>
                {sheet.notes.rows.map((r) => (
                  <Fragment key={r.k}>
                    <dt>{r.k}</dt>
                    <dd>{r.v}</dd>
                  </Fragment>
                ))}
              </dl>
            </div>
          )}
          <p className={o.taxNote}>Vet treatment is GST-exempt. Other rates are set by the business&apos;s accountant (sample settings).</p>
        </Card>

        <Card className={o.mOwed} title="Still to collect" sub={`${OPEN_BILLS.count} open bills, by age`} style={{ ...rise(p, 0.14), ...ringFor(cue, "owed") }}>
          <span className={o.owedNum}>{inr(OPEN_BILLS.total)}</span>
          <HBars rows={AGEING.map((a, i) => ({ label: a.band, value: a.amount, color: ["#2B8550", "#F2B705", "#E07B39", "#E5484D"][i] }))} w={336} p={p} fmt={inr} title="Money still to collect by age" rowH={30} />
        </Card>

        <Card
          className={o.mMonths}
          title="Six months"
          sub={`to ${OCTOBER.throughDay} ${last}`}
          action={
            <PillTabs
              small
              label="Show billed, collected or both"
              value={s.view}
              onChange={on ? (view) => on({ type: "view", view }) : undefined}
              items={[
                { id: "both", label: "Both" },
                // each label carries its bars' colour, so the switch is the chart's key too
                { id: "billed", label: <><i className={o.swatch} style={{ background: SERIES.billed }} aria-hidden />Billed</> },
                { id: "collected", label: <><i className={o.swatch} style={{ background: SERIES.collected }} aria-hidden />Collected</> },
              ]}
            />
          }
          style={{ ...rise(p, 0.2), ...ringFor(cue, "months") }}
        >
          <Bars labels={SIX_MONTHS.map((m) => m.month)} series={series} w={336} h={124} p={p} fmt={lakh} title="Billed and collected each month, May to October" />
        </Card>

        <Card
          tone="sage"
          className={o.mProfit}
          title="September"
          sub={`${inr(SEPTEMBER.income)} in · ${inr(SEPTEMBER.expensesTotal)} out`}
          action={
            <span className={o.profitFig}>
              <b>{inr(SEPTEMBER.profit)}</b>
              <i>profit · {SEPTEMBER.margin}</i>
            </span>
          }
          style={{ ...rise(p, 0.26), ...ringFor(cue, "profit") }}
        >
          <ul className={o.expenses} aria-label="September's expenses">
            {SEPTEMBER.expenses.map((e) => (
              <li key={e.label}>
                <span>{e.label}</span>
                <b>{inr(e.amount)}</b>
                <i aria-hidden>
                  <i style={{ width: `${((100 * e.amount) / EXPENSE_MAX).toFixed(1)}%` }} />
                </i>
              </li>
            ))}
          </ul>
        </Card>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 4. Calendar ═══════════════════════════════ */

export type CalView = "day" | "week" | "month";
export type Placed = { col: ColumnId; start: number };
/** The toast after a move or a refused move: its words, the column it happened in, when it was said (ms) and whether the move took */
export type CalNote = { text: string; col: ColumnId; at: number; ok: boolean };
export type CalendarState = { view: CalView; moved: Readonly<Record<string, Placed>>; open?: string; drag?: { id: string; col: ColumnId; start: number }; note?: CalNote };
export type CalendarAction =
  | { type: "view"; view: CalView }
  | { type: "open"; id?: string }
  | { type: "drag"; id: string; col: ColumnId; start: number }
  | { type: "drop"; at?: number }
  | { type: "cancelDrag" }
  | { type: "clearNote" };
export const CALENDAR_DEFAULT: CalendarState = { view: "day", moved: {} };

/** Grid geometry (design pixels): the time gutter, the five columns, 55 an hour from 9 am */
export const CAL = { left: 112, gutter: 56, top: 184, hour: 55, colW: (1152 - 56) / 5 } as const;
const yOf = (min: number) => CAL.top + ((min - DAY_START) / 60) * CAL.hour;
/** How long the toast stays (ms) */
const NOTE_MS = 3600;
/** The toast as a small two-line card (the kit's is one long pill) */
const TOAST_BOX: CSSProperties = { width: "max-content", maxWidth: u(272), whiteSpace: "normal", borderRadius: u(20), lineHeight: 1.35, alignItems: "flex-start" };
/** A booking moves by this much (minutes) with the arrow keys, and snaps to it on a drag */
const STEP = 15;

export function placeOf(s: CalendarState, b: Booking): Placed {
  return s.moved[b.id] ?? { col: b.col, start: b.start };
}

/** Only a visit still to come can move: a finished, missed or running one stays where it happened */
export const canMove = (b: Booking) => b.status === "toCome" || b.status === "unconfirmed" || b.status === "ai" || b.status === "waiting";

/** Whether a booking at (col, start) clashes with another in that column */
export function clashOf(s: CalendarState, id: string, col: ColumnId, start: number): Booking | undefined {
  const me = BOOKINGS.find((b) => b.id === id)!;
  return BOOKINGS.find((b) => {
    if (b.id === id) return false;
    const pl = placeOf(s, b);
    return pl.col === col && start < pl.start + b.dur && pl.start < start + me.dur;
  });
}

export function calendarReduce(s: CalendarState, a: CalendarAction): CalendarState {
  switch (a.type) {
    case "view":
      // another view starts clean: no drawer, no toast
      return { ...s, view: a.view, open: undefined, drag: undefined, note: undefined };
    case "open":
      return { ...s, open: a.id, note: undefined };
    case "drag":
      return { ...s, drag: { id: a.id, col: a.col, start: a.start }, note: undefined };
    case "cancelDrag":
      return { ...s, drag: undefined };
    case "clearNote":
      return s.note ? { ...s, note: undefined } : s;
    case "drop": {
      if (!s.drag) return s;
      const { id, col, start } = s.drag;
      const b = BOOKINGS.find((x) => x.id === id)!;
      const from = placeOf(s, b);
      // put back where it was: nothing moved, nothing to say
      if (from.col === col && from.start === start) return { ...s, drag: undefined };
      const say = (text: string): CalendarState => ({ ...s, drag: undefined, note: { text, col, at: a.at ?? 0, ok: false } });
      if (!canMove(b)) return say(`${petOf(b.pet).name}'s visit is ${b.status === "missed" ? "marked missed" : b.status === "done" ? "done" : "under way"}: it stays where it is`);
      const svc = COLUMNS.find((c) => c.id === col)!.service;
      if (svc !== b.service) return say(`${petOf(b.pet).name}'s ${lowerFirst(b.what)} stays with ${lowerFirst(SERVICES[b.service].label)}`);
      if (start < TODAY.now) return say(`${clock(start)} has passed: it is ${TODAY.time} now`);
      const hit = clashOf(s, id, col, start);
      if (hit) return say(`That clashes with ${petOf(hit.pet).name} at ${clock(placeOf(s, hit).start)}`);
      if (start + b.dur > DAY_END) return say(`That runs past the last slot, which ends at ${clock(DAY_END)}`);
      return { ...s, drag: undefined, moved: { ...s.moved, [id]: { col, start } }, note: { text: `${petOf(b.pet).name} moved to ${clock(start)}. ${parentOf(b.pet).name} gets a WhatsApp.`, col, at: a.at ?? 0, ok: true } };
    }
  }
}

export const CALENDAR_BOXES: Record<string, Box> = {
  grid: { x: 112, y: 140, w: 1152, h: 608 },
  bella: { x: CAL.left + CAL.gutter, y: yOf(16 * 60 + 30), w: CAL.colW, h: 42 },
  daisy: { x: CAL.left + CAL.gutter + 4 * CAL.colW, y: yOf(14 * 60 + 30), w: CAL.colW, h: 84 },
  toolbar: { x: 112, y: 96, w: 1152, h: 40 },
  drawer: { x: 924, y: 140, w: 340, h: 420 },
};

/** Where a booking block sits on the canvas, for the tour's drag */
export function calendarBlockBox(id: string, s: CalendarState = CALENDAR_DEFAULT): Box {
  const b = BOOKINGS.find((x) => x.id === id)!;
  const pl = placeOf(s, b);
  const ci = COLUMNS.findIndex((c) => c.id === pl.col);
  return { x: CAL.left + CAL.gutter + ci * CAL.colW + 4, y: yOf(pl.start) + 1, w: CAL.colW - 8, h: (b.dur / 60) * CAL.hour - 3 };
}

const STATUS_LABEL: Record<Booking["status"], string> = { done: "Done", inRoom: "In progress", waiting: "Waiting", toCome: "Booked", missed: "Missed", unconfirmed: "Unconfirmed", ai: "Booked by AI" };
/** The word on a block's corner (a plain booking needs none; a booking by AI wears the AI tag) */
const FLAG: Partial<Record<Booking["status"], string>> = { done: "Done", inRoom: "In progress", waiting: "Waiting", missed: "Missed", unconfirmed: "Unconfirmed" };
/** What the drawer's main button offers, by where the visit stands */
const NEXT_STEP: Record<Booking["status"], string> = { done: "View bill", inRoom: "Open visit", waiting: "Call in", toCome: "Check in", unconfirmed: "Check in", ai: "Check in", missed: "Book again" };
/** A block's time without am or pm, for the half-hour blocks (the hour lines beside them carry it) */
const shortClock = (min: number) => clock(min).replace(/ [ap]m$/, "");

/** The week's seven days read from WEEK: which is today, the days' full dates and the totals the bars are scaled to */
const WEEK_KEYS = ["vet", "groom", "board", "daycare"] as const;
const WEEK_TODAY = WEEK.findIndex((d) => TODAY.short.startsWith(d.day));
const weekSum = (d: (typeof WEEK)[number]) => WEEK_KEYS.reduce((a, k) => a + d[k], 0);
const WEEK_MAX = Math.max(...WEEK.map(weekSum));
const WEEK_ALL = WEEK.reduce((a, d) => a + weekSum(d), 0);
/** "October 2026", from TODAY.long */
const MONTH_NAME = TODAY.long.split(" ").slice(2).join(" ");

/** "Sat 31 Oct, 11:00 am" → ["Sat 31 Oct", "11:00 am"] */
const dayAndTime = (when: string): [string, string] => {
  const [day, ...rest] = when.split(", ");
  return [day, rest.join(", ")];
};
const rabiesDue = (pet: PetId) => ASK_ANSWERS.rabies.rows?.find((r) => r.pet === pet);
type Soon = { day: string; service?: ServiceKey; text: string; note?: string };
/** The month view's "Coming up": dated lines the other screens already hold (a vaccine falling due, a stay ending, a visit booked), in date order */
const COMING_UP: readonly Soon[] = (() => {
  const out: Soon[] = [];
  const due = (pet: PetId) => {
    const r = rabiesDue(pet);
    const day = r?.text.split("due ")[1];
    if (r && day) out.push({ day, service: "vet", text: `${petOf(pet).name}: rabies booster due`, note: r.chip });
  };
  const sat = WEEK.find((d) => d.day.startsWith("Sat"));
  const [lunaDay, lunaTime] = dayAndTime(LUNA_STAY.to);
  const physio = MAX_VISIT.estimate.find((e) => e.state.startsWith("From "));
  const [pepperDay, pepperTime] = dayAndTime(APP.visits[1].when);
  const [reviewDay, reviewRest] = dayAndTime(MAX_VISIT.review);
  const bruno = FOLLOW_UPS.find((f) => f.kind === "vaccine" && f.pet === BRUNO_BOOKING.pet);
  const cap = BOARDING_TODAY.capacity.dogs + BOARDING_TODAY.capacity.cats;
  due("ginger");
  due("max");
  due("toffee");
  if (sat) out.push({ day: dayFrom(WEEK.indexOf(sat) - WEEK_TODAY), service: "groom", text: `Grooming nearly full: ${sat.groom} booked` });
  out.push({ day: dayFrom(MONTH_NOTES.holiday.daysAhead), text: `${MONTH_NOTES.holiday.name}: open ${BUSINESS.hours.split("Sun ")[1] ?? ""}` });
  out.push({ day: lunaDay, service: "board", text: `${petOf(LUNA_STAY.pet).name} goes home from ${LUNA_STAY.unit}`, note: lunaTime });
  if (bruno) out.push({ day: bruno.what.split("due ")[1] ?? "", service: "vet", text: `${petOf(BRUNO_BOOKING.pet).name}: rabies booster due`, note: bruno.status });
  if (physio) out.push({ day: physio.state.replace("From ", ""), service: "vet", text: `${petOf(MAX_VISIT.pet).name}: ${lowerFirst(physio.label)} start` });
  out.push({ day: pepperDay, service: "groom", text: APP.visits[1].what, note: pepperTime });
  out.push({ day: dayFrom(MONTH_NOTES.boardingNearlyFull.daysAhead), service: "board", text: `Boarding nearly full: ${MONTH_NOTES.boardingNearlyFull.booked} of ${cap}` });
  out.push({ day: reviewDay, service: "vet", text: `${petOf(MAX_VISIT.pet).name}: review ${reviewRest.replace(/^[\d:]+ [ap]m /, "")}`, note: reviewRest.match(/^[\d:]+ [ap]m/)?.[0] });
  return out.filter((x) => x.day);
})();

const calmMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** When the drawer opens: the focus goes to its Close button, and a panned viewer (a phone) slides the drawer into view */
function drawerOpened(el: HTMLButtonElement | null) {
  if (!el) return;
  el.focus({ preventScroll: true });
  const box = el.closest<HTMLElement>("[role='dialog']");
  let pan = box?.parentElement ?? null;
  while (pan && pan !== document.body) {
    const flow = getComputedStyle(pan).overflowX;
    if ((flow === "auto" || flow === "scroll") && pan.scrollWidth > pan.clientWidth + 1) break;
    pan = pan.parentElement;
  }
  if (!box || !pan || pan === document.body) return;
  const a = pan.getBoundingClientRect();
  const r = box.getBoundingClientRect();
  const dx = r.right > a.right - 8 ? r.right - a.right + 12 : r.left < a.left + 8 ? r.left - a.left - 12 : 0;
  if (dx) pan.scrollBy({ left: dx, behavior: calmMotion() ? "auto" : "smooth" });
}

export function CalendarPage({ p = 1, s = CALENDAR_DEFAULT, on, cue }: ScreenProps<CalendarState, CalendarAction>) {
  const hours = Array.from({ length: (DAY_END - DAY_START) / 60 + 1 }, (_, i) => DAY_START + i * 60);
  const open = s.open ? BOOKINGS.find((b) => b.id === s.open) : undefined;
  const dragK = cue?.k?.drag;
  const colIndex = (id: ColumnId) => COLUMNS.findIndex((c) => c.id === id);

  const startDrag = (e: ReactPointerEvent<HTMLElement>, b: Booking) => {
    if (!on || (e.pointerType === "mouse" && e.button !== 0)) return;
    const grid = (e.currentTarget.closest(`.${o.calGrid}`) as HTMLElement | null)?.getBoundingClientRect();
    if (!grid) return;
    const scale = grid.width / 1152;
    const x0 = e.clientX;
    const y0 = e.clientY;
    const pl = placeOf(s, b);
    let moved = false;
    const move = (ev: PointerEvent) => {
      const dx = (ev.clientX - x0) / scale;
      const dy = (ev.clientY - y0) / scale;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = true;
      const ci = Math.max(0, Math.min(COLUMNS.length - 1, colIndex(pl.col) + Math.round(dx / CAL.colW)));
      const start = Math.max(DAY_START, Math.min(DAY_END - STEP, pl.start + Math.round((dy / CAL.hour) * (60 / STEP)) * STEP));
      on({ type: "drag", id: b.id, col: COLUMNS[ci].id, start });
    };
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
    };
    const up = () => {
      stop();
      if (moved) on({ type: "drop", at: Date.now() });
      else on({ type: "open", id: b.id });
    };
    const cancel = () => {
      stop();
      on({ type: "cancelDrag" });
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
  };

  /** The keys on a booking: Enter or Space opens it; the arrows move one still to come, a quarter hour or a column at a time */
  const blockKeys = (e: ReactKeyboardEvent<HTMLElement>, b: Booking) => {
    if (!on) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      on({ type: "open", id: b.id });
      return;
    }
    const dc = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const dm = e.key === "ArrowDown" ? STEP : e.key === "ArrowUp" ? -STEP : 0;
    if ((!dc && !dm) || !canMove(b)) return;
    e.preventDefault();
    const pl = placeOf(s, b);
    const ci = Math.max(0, Math.min(COLUMNS.length - 1, colIndex(pl.col) + dc));
    const start = Math.max(DAY_START, Math.min(DAY_END - STEP, pl.start + dm));
    on({ type: "drag", id: b.id, col: COLUMNS[ci].id, start });
    on({ type: "drop", at: Date.now() });
  };

  /** Close the drawer and hand the focus back to the booking it was opened from (a panned viewer slides back to it) */
  const closeDrawer = (from: Element, id: string) => {
    const visit = from.closest(`.${o.cal}`)?.querySelector<HTMLElement>(`[data-visit="${id}"]`);
    visit?.focus({ preventScroll: true });
    visit?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: calmMotion() ? "auto" : "smooth" });
    on?.({ type: "open" });
  };

  /** The toast's clock, with no hook: set while a note shows, and reset to what is left of its life on each draw (and on coming back to the screen) */
  const noteClock = (el: HTMLElement | null) => {
    if (!el || !on || !s.note) return;
    const t = window.setTimeout(() => on({ type: "clearNote" }), Math.max(0, NOTE_MS - (Date.now() - s.note.at)));
    return () => window.clearTimeout(t);
  };

  const weekFrom = dayFrom(-WEEK_TODAY);
  const weekTo = dayFrom(WEEK.length - 1 - WEEK_TODAY);
  // the drawer opens on the side away from the booking: over the vet columns for a groom, over the grooming tables for a vet visit
  const drawerLeft = !!open && COLUMNS[colIndex(placeOf(s, open).col)].service === "groom";

  return (
    <>
      <TopBar kicker={`Front desk · ${TODAY.short}`} title="Calendar" actions={<Btn kind="primary" icon={Plus}>Book</Btn>} user="FD" />
      <Page className={o.cal}>
        <div className={o.calBar} style={ringFor(cue, "toolbar")} ref={on ? noteClock : undefined}>
          <PillTabs
            small
            label="Calendar view"
            value={s.view}
            onChange={on ? (view) => on({ type: "view", view }) : undefined}
            items={[
              { id: "day", label: "Day" },
              { id: "week", label: "Week" },
              { id: "month", label: "Month" },
            ]}
          />
          <span className={o.calDate}>
            <CalendarClock aria-hidden strokeWidth={2} />
            {s.view === "day" ? TODAY.long.replace(/ \d{4}$/, "") : s.view === "week" ? `${weekFrom} to ${weekTo}` : MONTH_NAME}
          </span>
          <span className={o.moves}>
            {BOARD_MOVES.map((m) => (
              <Chip key={m.pet} tone={m.kind === "in" ? "brand" : "boarding"}>
                {petOf(m.pet).name} {m.kind === "in" ? "in" : "out"} {m.at}
              </Chip>
            ))}
          </span>
          <span className={o.walkins}>
            <Users aria-hidden strokeWidth={2} />
            {WALK_INS.today} walk-ins today, {WALK_INS.waiting || "none"} waiting
          </span>
        </div>

        {s.view === "day" && (
          <div className={o.calGrid} style={rise(p, 0)}>
            <div className={o.calHeads}>
              <span />
              {COLUMNS.map((c) => (
                <span key={c.id} className={cx(o.calHead, svcClass(c.service))}>
                  <b>{c.label}</b>
                  <i>{c.sub}</i>
                </span>
              ))}
            </div>
            <div className={o.calBody}>
              {hours.map((h) => (
                <span key={h} className={o.hourLine} style={{ top: u(((h - DAY_START) / 60) * CAL.hour) }}>
                  <i>{clock(h).replace(":00", "")}</i>
                </span>
              ))}
              <span className={o.nowLine} style={{ top: u(((TODAY.now - DAY_START) / 60) * CAL.hour) }}>
                <i>{TODAY.time}</i>
              </span>
              {BOOKINGS.map((b) => {
                let pl = placeOf(s, b);
                if (s.drag?.id === b.id) pl = { col: s.drag.col, start: s.drag.start };
                // the tour's drag: Daisy's groom from 2:30 to 3:30 pm along cue.k.drag
                if (dragK !== undefined && b.id === "b23") pl = { col: "merin", start: Math.round((b.start + 60 * dragK) / 5) * 5 };
                const ci = colIndex(pl.col);
                const pet = petOf(b.pet);
                const dragging = s.drag?.id === b.id || (dragK !== undefined && dragK > 0 && dragK < 1 && b.id === "b23");
                const appear = b.id === "b07" ? cue?.k?.bella ?? 1 : 1;
                const style: CSSProperties = {
                  left: u(CAL.gutter + ci * CAL.colW + 4),
                  top: u(((pl.start - DAY_START) / 60) * CAL.hour + 1),
                  width: u(CAL.colW - 8),
                  height: u((b.dur / 60) * CAL.hour - 3),
                  // Bella's block lands in the tour; at rest a block's look is its class's alone
                  ...(appear < 1 ? { opacity: appear, transform: `translateY(${u(8 * (1 - appear))})` } : undefined),
                  ...(b.id === "b07" ? ringFor(cue, "bella") : b.id === "b23" ? ringFor(cue, "daisy") : undefined),
                };
                const movable = canMove(b);
                const cls = cx(o.block, svcClass(b.service), o[`st_${b.status}`], on && movable && o.movable, dragging && o.dragging, s.open === b.id && o.blockOpen);
                const flag = b.status === "ai" ? <AiTag /> : FLAG[b.status] ? <i className={o.blockFlag}>{FLAG[b.status]}</i> : null;
                // under 45 minutes there is one line; from 45 the name and the status sit over the time and the service
                const body =
                  b.dur < 45 ? (
                    <span className={o.blockTop}>
                      <span className={o.blockLine}>
                        <b>{pet.name}</b> · {shortClock(pl.start)} · {b.what}
                      </span>
                      {flag}
                    </span>
                  ) : (
                    <>
                      <span className={o.blockTop}>
                        <b>{pet.name}</b>
                        {flag}
                      </span>
                      <span className={o.blockWhat}>
                        {clock(pl.start)} · {b.what}
                      </span>
                    </>
                  );
                return on ? (
                  <button
                    key={b.id}
                    type="button"
                    data-visit={b.id}
                    className={cls}
                    style={style}
                    onPointerDown={movable ? (e) => startDrag(e, b) : undefined}
                    onClick={movable ? undefined : () => on({ type: "open", id: b.id })}
                    onKeyDown={(e) => blockKeys(e, b)}
                    aria-label={`${pet.name}, ${b.what}, ${clock(pl.start)}, ${STATUS_LABEL[b.status]}. Press Enter to open.${movable ? " Drag, or use the arrow keys, to move it." : ""}`}
                  >
                    {body}
                  </button>
                ) : (
                  <span key={b.id} className={cls} style={style}>
                    {body}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {s.view === "week" && (
          <Card
            className={o.week}
            title="This week"
            sub={`${WEEK_ALL} bookings, by day and service`}
            action={
              <span className={o.weekKey}>
                {WEEK_KEYS.map((k) => (
                  <ServiceTag key={k} service={k} />
                ))}
              </span>
            }
          >
            <div className={o.weekGrid}>
              {WEEK.map((d, i) => (
                <div key={d.day} className={cx(o.weekDay, i === WEEK_TODAY && o.weekToday)}>
                  <span className={o.weekHead}>
                    <b>{d.day}</b>
                    {i === WEEK_TODAY && <i>Today</i>}
                  </span>
                  <span className={o.weekStack} role="img" aria-label={`${d.day}: ${weekSum(d)} bookings`}>
                    <b>{weekSum(d)}</b>
                    {[...WEEK_KEYS].reverse().map((k) =>
                      d[k] > 0 ? <i key={k} className={svcClass(k)} style={{ height: `calc((100% - ${u(34)}) * ${(d[k] / WEEK_MAX).toFixed(4)})` }} /> : null,
                    )}
                  </span>
                  <ul className={o.weekRows}>
                    {WEEK_KEYS.map((k) => (
                      <li key={k} className={cx(svcClass(k), d[k] === 0 && o.weekNone)}>
                        <i aria-hidden />
                        {SERVICES[k].short}
                        <b>{d[k] || "None"}</b>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        )}

        {s.view === "month" && (
          <div className={o.monthView}>
            <Card title={MONTH_NAME} sub="Busy days dotted by their busiest service">
              <MiniMonth
                year={Number(YEAR)}
                month={Number(TODAY.iso.slice(5, 7)) - 1}
                today={Number(TODAY.iso.slice(8, 10))}
                w={520}
                title={`${MONTH_NAME} with today marked`}
                dots={Object.fromEntries(Object.entries(MONTH_NOTES.busy).map(([day, svc]) => [day, SLOT[svc]]))}
              />
              <div className={o.monthKey}>
                <span>
                  <i className={o.todayDot} aria-hidden />
                  Today
                </span>
                {[...new Set(Object.values(MONTH_NOTES.busy))].map((svc) => (
                  <ServiceTag key={svc} service={svc}>
                    {SERVICES[svc].label} busiest
                  </ServiceTag>
                ))}
                <span className={o.monthWeek}>
                  This week: {WEEK_ALL} bookings, {weekFrom} to {weekTo}
                </span>
              </div>
            </Card>
            <Card title="Coming up" sub="Full days, due dates and visits already booked">
              <ul className={o.upList}>
                {COMING_UP.map((x) => (
                  <li key={`${x.day}-${x.text}`} className={x.service ? svcClass(x.service) : undefined}>
                    <b>{x.day}</b>
                    <span>{x.text}</span>
                    {x.note && <i>{x.note}</i>}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        )}

        {open && s.view === "day" && (
          <div
            key={open.id}
            className={cx(o.drawer, drawerLeft && o.drawerLeft)}
            role="dialog"
            aria-label={`${petOf(open.pet).name}'s booking`}
            onKeyDown={
              on
                ? (e) => {
                    if (e.key !== "Escape") return;
                    e.stopPropagation();
                    closeDrawer(e.currentTarget, open.id);
                  }
                : undefined
            }
          >
            <div className={o.drawerHead}>
              <PetAvatar pet={petOf(open.pet)} size={48} />
              <div>
                <b>{petOf(open.pet).name}</b>
                <span>
                  {petOf(open.pet).breed} · {petOf(open.pet).age}
                </span>
              </div>
              {on && (
                <button type="button" className={o.drawerClose} ref={drawerOpened} onClick={(e) => closeDrawer(e.currentTarget, open.id)} aria-label={`Close ${petOf(open.pet).name}'s booking`}>
                  <X aria-hidden strokeWidth={2.2} />
                </button>
              )}
            </div>
            <dl className={o.drawerGrid}>
              <dt>Service</dt>
              <dd>
                <ServiceTag service={open.service} /> {open.what}
              </dd>
              <dt>When</dt>
              <dd>
                {clock(placeOf(s, open).start)}, {open.dur} minutes
                {s.moved[open.id] && s.moved[open.id].start !== open.start ? <i>moved from {clock(open.start)}</i> : null}
              </dd>
              <dt>With</dt>
              <dd>
                {COLUMNS[colIndex(placeOf(s, open).col)].label} · {COLUMNS[colIndex(placeOf(s, open).col)].sub}
              </dd>
              <dt>Parent</dt>
              <dd>
                {parentOf(open.pet).name} <span className={o.mask}>{parentOf(open.pet).phone}</span>
              </dd>
              <dt>Status</dt>
              <dd>
                <Chip tone={open.status === "missed" ? "overdue" : open.status === "unconfirmed" || open.status === "waiting" ? "due" : open.status === "done" ? "done" : "brand"}>{STATUS_LABEL[open.status]}</Chip>
              </dd>
              {open.stage && (
                <>
                  <dt>On the board</dt>
                  <dd>{open.stage}</dd>
                </>
              )}
              {open.status === "ai" && (
                <>
                  <dt>Booked by</dt>
                  <dd>Tailora Voice, on the {CALLS[0].at} call</dd>
                </>
              )}
              {/* the same parent's other bookings today, from the same calendar */}
              {BOOKINGS.filter((b) => b.id !== open.id && petOf(b.pet).parent === petOf(open.pet).parent).map((b) => (
                <Fragment key={b.id}>
                  <dt>Also today</dt>
                  <dd>
                    {petOf(b.pet).name} · {clock(placeOf(s, b).start)} · {b.what}, {COLUMNS[colIndex(placeOf(s, b).col)].label}
                  </dd>
                </Fragment>
              ))}
            </dl>
            <p className={o.drawerHint}>{canMove(open) ? "Drag the booking, or use the arrow keys on it, to move it. The parent gets a WhatsApp." : "This visit stays where it happened."}</p>
            <div className={o.drawerBtns}>
              <Btn small kind="primary" icon={Check}>
                {NEXT_STEP[open.status]}
              </Btn>
              <Btn small kind="soft" icon={MessageCircle}>
                WhatsApp
              </Btn>
              <Btn small kind="soft" icon={Bot}>
                AI call
              </Btn>
            </div>
            <p className={o.drawerNote}>AI calls need Tailora Voice, an add-on.</p>
          </div>
        )}
        {/* the toast sits under the column the move ended in (two short lines), so a panned phone shows it where the finger was */}
        <Toast show={!!s.note} style={{ left: u(Math.max(148, Math.min(1004, CAL.gutter + (s.note ? colIndex(s.note.col) : 2) * CAL.colW + CAL.colW / 2))), ...TOAST_BOX }}>
          {s.note && !s.note.ok ? <CircleAlert aria-hidden /> : <CheckCheck aria-hidden />}
          <span>{s.note?.text ?? ""}</span>
        </Toast>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 5. Tailora Voice ═══════════════════════════════ */

export type VoiceTab = "all" | "In" | "Out";
export type VoiceState = { tab: VoiceTab; open: number; takenOver: boolean };
export type VoiceAction = { type: "tab"; tab: VoiceTab } | { type: "open"; i: number } | { type: "takeOver" };
export const VOICE_DEFAULT: VoiceState = { tab: "all", open: 0, takenOver: false };
export function voiceReduce(s: VoiceState, a: VoiceAction): VoiceState {
  if (a.type === "tab") return { ...s, tab: a.tab };
  if (a.type === "open") return { ...s, open: a.i };
  return { ...s, takenOver: true };
}
/** Measured on the drawn screen (the featured call open): the tour's camera reads the three transcript lines */
export const VOICE_BOXES: Record<string, Box> = {
  call: { x: 112, y: 96, w: 700, h: 652 },
  opening: { x: 132, y: 166, w: 581, h: 46 },
  booked: { x: 132, y: 403, w: 581, h: 46 },
  handover: { x: 274, y: 545, w: 376, h: 30 },
  stats: { x: 828, y: 96, w: 436, h: 128 },
  list: { x: 828, y: 240, w: 436, h: 318 },
  rules: { x: 828, y: 574, w: 436, h: 174 },
};

/** The list shows this many calls in each tab (each tab's own count sits beside its title) */
const VOICE_ROWS = 4;
/** The featured call's booking (the one the AI made) and what its summary says, from the calendar and the pet's record */
const AI_BOOKING = BOOKINGS.find((b) => b.status === "ai");
const AI_PET = AI_BOOKING && petOf(AI_BOOKING.pet);
const LIVE_SUMMARY =
  AI_BOOKING && AI_PET
    ? `New pet: ${AI_PET.breed}, ${AI_PET.age.replace(/ y$/, " years")}. ${AI_BOOKING.what} booked today ${clock(AI_BOOKING.start)} with ${COLUMNS.find((c) => c.id === AI_BOOKING.col)?.label ?? "the vet"}. Was sick once on a walk this morning: handed to the front desk at once. WhatsApp with the booking sent.`
    : "";
const callRule = (re: RegExp) => CALL_RULES.find((r) => re.test(r));

/** How a finished call was handled, in the words of the rules it ran under and of the screens that hold its result */
function callHandling(c: CallRow): string[] {
  const out: (string | undefined)[] = [];
  if (c.dir === "Out") {
    const rule = RULES.find((r) => r.name === (/bill/i.test(c.what) ? "Balance due" : /surgery/i.test(c.what) ? "After-surgery check-in" : /rabies|vaccine/i.test(c.what) ? "Vaccine due" : ""));
    if (rule) out.push(`Started by the rule ${rule.name} (${rule.id}): ${lowerFirst(rule.when)}`);
    const logged = VACCINE_RULE.log.find((l) => l.startsWith(c.at));
    if (logged) out.push(`In that rule's log: ${logged.slice(logged.indexOf(" · ") + 3)}`);
    out.push(/no answer/i.test(c.outcome) ? callRule(/unanswered/i) : callRule(/outgoing/i));
  } else {
    out.push(callRule(/AI assistant/i));
    const b = BOOKINGS.find((x) => c.what.includes(petOf(x.pet).name));
    if (b) out.push(`On the calendar: ${petOf(b.pet).name}, ${lowerFirst(b.what)}, ${clock(b.start)} with ${COLUMNS.find((col) => col.id === b.col)?.label ?? ""}`);
    if (/handed/i.test(c.outcome)) out.push(callRule(/straight to a person/i));
  }
  return out.filter((x): x is string => !!x);
}

export function VoicePage({ p = 1, s = VOICE_DEFAULT, on, cue }: ScreenProps<VoiceState, VoiceAction>) {
  const lines = cue?.k?.lines !== undefined ? Math.round(LIVE_CALL.length * cue.k.lines) : LIVE_CALL.length;
  const rows = CALLS.map((c, i) => ({ c, i })).filter(({ c }) => s.tab === "all" || c.dir === s.tab);
  const shown = rows.slice(0, VOICE_ROWS);
  const total = s.tab === "all" ? CALLS_TODAY.total : s.tab === "In" ? CALLS_TODAY.incoming.total : CALLS_TODAY.outgoing.total;
  const sel = CALLS[s.open] ?? CALLS[0];
  const live = sel === CALLS[0];
  const DirIcon = sel.dir === "In" ? PhoneIncoming : PhoneOutgoing;
  const caller = AI_BOOKING ? parentOf(AI_BOOKING.pet).initials : "";
  return (
    <>
      <TopBar kicker="Answers and makes calls · says it is an AI · hands over to your team" title={<>Tailora Voice <span className={o.addOnTitle}>Add-on</span></>} user="FD" />
      <Page className={o.voice}>
        <Card tone="skyTint" className={o.callCard} pad={false} style={{ ...rise(p, 0), ...ringFor(cue, "call") }}>
          <div className={o.callHead}>
            <span className={o.callIcon}>
              <DirIcon aria-hidden strokeWidth={2} />
            </span>
            <div>
              <b>
                {sel.who} · {sel.what}
              </b>
              <span>
                {sel.at} · {sel.dir === "In" ? "Incoming" : "Outgoing"} · {sel.lang}
              </span>
            </div>
            <Chip tone="neutral">Sample call</Chip>
          </div>
          {live ? (
            <>
              <ol className={o.transcript}>
                {LIVE_CALL.slice(0, lines).map((l, i) =>
                  l.who === "system" ? (
                    <li key={i} className={o.sysLine} style={ringFor(cue, "handover")}>
                      <Headset aria-hidden strokeWidth={2} />
                      {s.takenOver ? `The front desk took over at ${TODAY.time}` : l.text}
                    </li>
                  ) : (
                    <li key={i} className={cx(o.tLine, l.who === "ai" ? o.tAi : o.tCaller)} style={i === 0 ? ringFor(cue, "opening") : i === 6 ? ringFor(cue, "booked") : undefined}>
                      <span className={o.tWho}>{l.who === "ai" ? "AI" : caller}</span>
                      <span className={o.tText}>{l.text}</span>
                    </li>
                  ),
                )}
              </ol>
              <div className={o.aiSummary}>
                <b>Summary on {AI_PET?.name}&apos;s new record</b>
                <span>{LIVE_SUMMARY}</span>
              </div>
            </>
          ) : (
            <div className={o.callRecord}>
              <dl className={o.callFacts}>
                <div>
                  <dt>When</dt>
                  <dd>{sel.at}</dd>
                </div>
                <div>
                  <dt>Call</dt>
                  <dd>{sel.dir === "In" ? "Incoming" : "Outgoing"}</dd>
                </div>
                <div>
                  <dt>Language</dt>
                  <dd>{sel.lang}</dd>
                </div>
              </dl>
              <div className={o.aiSummary}>
                <b>Summary on the record</b>
                <dl className={o.sumGrid}>
                  <dt>About</dt>
                  <dd>{sel.what}</dd>
                  <dt>Outcome</dt>
                  <dd>{sel.outcome}</dd>
                </dl>
                {sel.said?.map((x) => (
                  <span key={x}>{x}</span>
                ))}
                <span>The recording and this summary are on the pet&apos;s record. A person can listen or call back at any time.</span>
              </div>
              <div className={o.callHow}>
                <b>How it was handled</b>
                <ul>
                  {callHandling(sel).map((x) => (
                    <li key={x}>
                      <ShieldCheck aria-hidden strokeWidth={2} />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={o.callEmpty}>
                {/* a call with its own summary lines above leaves room for one line and the way back */}
                <p>
                  {sel.said
                    ? "One call in this sample is shown word for word, from the AI's opening line to the hand-over."
                    : `This sample holds one call in full. The ${CALLS[0].at} call shows how the AI opens, books a visit and hands over to the team.`}
                </p>
                <Btn small kind="dark" icon={PhoneIncoming} onClick={on ? () => on({ type: "open", i: 0 }) : undefined}>
                  Open the {CALLS[0].at} call
                </Btn>
              </div>
            </div>
          )}
          <div className={o.callFoot}>
            <span className={o.outcomes}>
              <Chip tone={sel.tone}>{sel.outcome}</Chip>
            </span>
            {live && (
              <Btn small kind="dark" icon={UserRound} onClick={on && !s.takenOver ? () => on({ type: "takeOver" }) : undefined}>
                {s.takenOver ? "You have the call" : "Take over"}
              </Btn>
            )}
          </div>
        </Card>

        <Card tone="sky" className={o.voiceStats} title="Calls today" sub={`By ${TODAY.time}`} style={{ ...rise(p, 0.08), ...ringFor(cue, "stats") }}>
          <div className={o.callNums}>
            <span>
              <b>{countUp(CALLS_TODAY.total, p)}</b> calls
            </span>
            <span>
              <PhoneIncoming aria-hidden strokeWidth={2} /> {CALLS_TODAY.incoming.total} in
            </span>
            <span>
              <PhoneOutgoing aria-hidden strokeWidth={2} /> {CALLS_TODAY.outgoing.total} out
            </span>
            <span>{CALLS_TODAY.incoming.booked + CALLS_TODAY.incoming.moved} booked or moved</span>
            <span>{CALLS_TODAY.incoming.handedOver} handed over</span>
            <span>
              English {CALLS_TODAY.english} · Malayalam {CALLS_TODAY.malayalam}
            </span>
          </div>
        </Card>

        <Card
          className={o.callList}
          pad={false}
          title="Today's calls"
          sub={`The latest ${shown.length} of ${total}`}
          action={
            <PillTabs
              small
              label="Calls"
              value={s.tab}
              onChange={on ? (tab) => on({ type: "tab", tab }) : undefined}
              items={[
                { id: "all", label: "All" },
                { id: "In", label: "In" },
                { id: "Out", label: "Out" },
              ]}
            />
          }
          style={{ ...rise(p, 0.14), ...ringFor(cue, "list") }}
        >
          <ul className={o.calls}>
            {shown.map(({ c, i }) => {
              const inner = (
                <>
                  <span className={o.callAt}>{c.at}</span>
                  {c.dir === "In" ? <PhoneIncoming aria-hidden strokeWidth={2} /> : <PhoneOutgoing aria-hidden strokeWidth={2} />}
                  <span className={o.callText}>
                    <b>{c.who}</b>
                    <span>{c.what}</span>
                  </span>
                  <Chip tone={c.tone}>{c.outcome}</Chip>
                </>
              );
              return (
                <li key={c.at}>
                  {on ? (
                    <button type="button" className={cx(o.callRow, s.open === i && o.callSel)} aria-pressed={s.open === i} onClick={() => on({ type: "open", i })}>
                      {inner}
                    </button>
                  ) : (
                    <span className={cx(o.callRow, s.open === i && o.callSel)}>{inner}</span>
                  )}
                </li>
              );
            })}
          </ul>
          <div className={o.linedUp}>
            <b>Lined up</b>
            <ul>
              {LINED_UP.map((l) => (
                <li key={l.at}>
                  <Clock aria-hidden strokeWidth={2} />
                  <span>
                    {l.at} · {l.who}: {l.what}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card tone="ink" className={o.rulesCard} title="Call rules" style={{ ...rise(p, 0.2), ...ringFor(cue, "rules") }}>
          <ul className={o.ruleList}>
            {CALL_RULES.map((r) => (
              <li key={r}>
                <ShieldCheck aria-hidden strokeWidth={2} />
                {/* a time keeps its am or pm on its own line ("9:00 am", never "9:00" then "am") */}
                {r.replace(/ ([ap]m)\b/g, "\u00a0$1")}
              </li>
            ))}
          </ul>
        </Card>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 6. Automations ═══════════════════════════════ */

export type RuleFilter = "all" | "on" | "off";
export type AutomationsState = { on: Readonly<Record<string, boolean>>; open: string; filter: RuleFilter };
export type AutomationsAction = { type: "toggle"; id: string } | { type: "open"; id: string } | { type: "filter"; filter: RuleFilter };
/** The rule the screen opens on, and the tour reads: its parts and its log are VACCINE_RULE */
const VACCINE_ID = "AR-06";
export const AUTOMATIONS_DEFAULT: AutomationsState = { on: Object.fromEntries(RULES.map((r) => [r.id, r.on])), open: VACCINE_ID, filter: "all" };
export function automationsReduce(s: AutomationsState, a: AutomationsAction): AutomationsState {
  if (a.type === "toggle") return { ...s, on: { ...s.on, [a.id]: !s.on[a.id] } };
  if (a.type === "open") return { ...s, open: a.id };
  return { ...s, filter: a.filter };
}
/** Measured on the drawn screen (every rule, the vaccine rule open) */
export const AUTOMATIONS_BOXES: Record<string, Box> = {
  list: { x: 112, y: 96, w: 640, h: 652 },
  vaccineRow: { x: 122, y: 162, w: 620, h: 46 },
  chain: { x: 768, y: 96, w: 496, h: 360 },
  log: { x: 768, y: 472, w: 496, h: 276 },
};

/** The list holds this many rows: the first rules in the core, then the ones that need an add-on under their own line */
const RULE_ROWS = 11;
const ADD_ON_RULES = RULES.filter((r) => r.addOn).length;
/** How each channel reads on a rule's Send step */
const SEND_AS: Record<Channel, string> = {
  WhatsApp: "WhatsApp, in the parent's language",
  SMS: "SMS",
  Email: "Email",
  "AI call": "An AI call (Tailora Voice, an add-on)",
  App: "A notice in the pet parent app",
  Staff: "A follow-up for the team",
};

/** The one rule that writes to the owner, not to a parent */
const OWNER_RULE_ID = "AR-34";
/**
 * The weekly guard as every rule keeps it (the page: "Consent, quiet hours and a weekly limit on every rule"). Each
 * rule sets its own figure: the vaccine rule's is 2 a week (data.ts), which a daily report card or a receipt could
 * not keep, so no other rule borrows that figure.
 */
const WEEKLY_GUARD = "Inside its weekly limit for each parent";

/** A rule's When, If, Send and At. The vaccine rule's are written out in data.ts; the others follow from their channels and the guards every rule keeps */
function ruleSteps(r: Rule): readonly (readonly [string, readonly string[]])[] {
  if (r.id === VACCINE_ID)
    return [
      ["When", [VACCINE_RULE.when]],
      ["If", VACCINE_RULE.ifs],
      ["Send", VACCINE_RULE.send],
      ["At", VACCINE_RULE.at],
    ];
  // the owner's evening summary goes to the owner's own phone (features.md AR-34, and the page's "A day with Tailora"):
  // no parent's consent or language, no pet and no weekly limit is in it
  if (r.id === OWNER_RULE_ID)
    return [
      ["When", [`Every day at ${r.when}`]],
      ["If", ["Nothing to check: it goes out every day"]],
      ["Send", ["WhatsApp to the owner: today's takings, unpaid bills, tomorrow's bookings and kennels, and what is still open"]],
      ["At", [`${r.when}, before quiet hours (${RULE_GUARDS.quietHours})`, "To the owner's phone, never to a parent"]],
    ];
  // a rule that only tells the team is no message to a parent: the consent, quiet-hour and weekly guards are not its own
  const teamOnly = r.channels.every((c) => c === "Staff");
  return [
    ["When", [r.when]],
    ["If", teamOnly ? ["No one on the team has dealt with it yet"] : ["The parent agreed to the channel", "The pet is not marked as passed away", "No reply, booking or payment has come in since"]],
    ["Send", r.channels.map((c) => SEND_AS[c])],
    ["At", teamOnly ? ["At once, at any hour: it goes to the team, never to a parent"] : [`Outside quiet hours (${RULE_GUARDS.quietHours})`, WEEKLY_GUARD, ...(r.channels.includes("AI call") ? [VACCINE_RULE.at[2]] : [])]],
  ];
}

const followLine = (kind: FollowKind, re?: RegExp) => {
  const f = FOLLOW_UPS.find((x) => x.kind === kind && (!re || re.test(x.what)));
  return f && `On today's follow-ups · ${f.pet ? `${petOf(f.pet).name}, ` : ""}${f.who} · ${f.what} · ${f.status}`;
};
const callLine = (re: RegExp) => {
  const c = CALLS.find((x) => x.dir === "Out" && re.test(x.what));
  if (!c) return undefined;
  const [pet, topic] = c.what.split(": ");
  return `${c.at} · ${pet} (${c.who}): ${topic ?? ""}. AI call: ${lowerFirst(c.outcome)}.`;
};
const linedLine = (re: RegExp) => {
  const l = LINED_UP.find((x) => re.test(x.what));
  return l && `Lined up for ${l.at} · ${l.who}: ${l.what}`;
};

/** What a rule did today, as the other screens hold it (a call in the call list, a row in the follow-ups, a kennel's arrival) */
function ruleToday(r: Rule): string[] {
  const lines: (string | undefined)[] = (() => {
    switch (r.id) {
      case "AR-11":
        return [followLine("groom")];
      case "AR-19":
        return [callLine(/surgery/i), followLine("call", /surgery/i)];
      case "AR-25":
        return [callLine(/bill/i), followLine("bill")];
      case "AR-02":
        return [followLine("confirm"), linedLine(/confirm/i)];
      case "AR-09":
        return [`${DUE_THIS_WEEK.deworming} dewormings fall due this week, ${TODAY.short} to ${dayFrom(6)}`];
      case "AR-14":
        return BOARD_MOVES.filter((m) => m.kind === "in").map((m) => `Reminded ${dayFrom(-parseInt(r.when, 10))} · ${petOf(m.pet).name} (${parentOf(m.pet).name}) arrives today ${m.at}, ${m.unit}`);
      case "AR-17":
        return [linedLine(/pickup/i)];
      case "AR-16":
        return [`${OREO_CARD.reportAt} · ${BOARDING_TODAY.reportCards.sent} of ${BOARDING_TODAY.reportCards.of} report cards sent`];
      case "AR-34":
        return [`Runs today at ${r.when}`];
      default:
        return [];
    }
  })();
  return lines.filter((x): x is string => !!x);
}

export function AutomationsPage({ p = 1, s = AUTOMATIONS_DEFAULT, on, cue }: ScreenProps<AutomationsState, AutomationsAction>) {
  const onCount = RULES.filter((r) => s.on[r.id]).length;
  const match = RULES.filter((r) => s.filter === "all" || (s.filter === "on" ? s.on[r.id] : !s.on[r.id]));
  const extra = match.filter((r) => r.addOn);
  const core = match.filter((r) => !r.addOn).slice(0, RULE_ROWS - extra.length);
  const more = match.length - core.length - extra.length;
  const open = RULES.find((r) => r.id === s.open) ?? RULES[0];
  const vaccine = open.id === VACCINE_ID;
  const logN = cue?.k?.log !== undefined ? Math.round(VACCINE_RULE.log.length * cue.k.log) : VACCINE_RULE.log.length;
  const stats = weekStats(open.week);
  const today = vaccine ? VACCINE_RULE.log.slice(0, logN) : ruleToday(open);

  const row = (r: Rule) => {
    const inner = (
      <>
        <span className={o.ruleName}>
          <b>{r.name}</b>
          <span>{r.when}</span>
        </span>
        <span className={o.ruleChans}>
          {r.channels.map((c) => (
            <ChannelChip key={c} channel={c} />
          ))}
        </span>
        <span className={o.ruleWeek}>{r.addOn ? <Chip tone="due">{r.addOn}</Chip> : r.week ?? ""}</span>
      </>
    );
    return (
      <li key={r.id} className={cx(o.ruleRow, s.open === r.id && o.ruleSel)} style={r.id === VACCINE_ID ? ringFor(cue, "vaccineRow") : undefined}>
        {on ? (
          <button type="button" className={o.ruleOpen} onClick={() => on({ type: "open", id: r.id })} aria-pressed={s.open === r.id}>
            {inner}
          </button>
        ) : (
          <span className={o.ruleOpen}>{inner}</span>
        )}
        <Switch on={!!s.on[r.id]} label={`${r.name}: ${s.on[r.id] ? "on" : "off"}`} onToggle={on ? () => on({ type: "toggle", id: r.id }) : undefined} />
      </li>
    );
  };

  return (
    <>
      <TopBar kicker="Every reminder is a rule you can read" title="Automations" actions={<Btn kind="primary" icon={Plus}>New rule</Btn>} user="FD" />
      <Page className={o.auto}>
        <Card
          className={o.ruleCard}
          pad={false}
          title={`${RULES.length} rules · ${onCount} on`}
          sub={`${RULES.length - ADD_ON_RULES} in the core · ${ADD_ON_RULES} need an add-on · AI calls need Tailora Voice`}
          action={
            <PillTabs
              small
              label="Show rules"
              value={s.filter}
              onChange={on ? (filter) => on({ type: "filter", filter }) : undefined}
              items={[
                { id: "all", label: "All" },
                { id: "on", label: "On" },
                { id: "off", label: "Off" },
              ]}
            />
          }
          style={{ ...rise(p, 0), ...ringFor(cue, "list") }}
        >
          <ul className={o.rules}>
            {core.map(row)}
            {extra.length > 0 && (
              <li className={o.ruleGroup} aria-hidden>
                Need an add-on
              </li>
            )}
            {extra.map(row)}
          </ul>
          <p className={o.moreRules}>
            {more > 0 ? `And ${more} more ${more === 1 ? "rule" : "rules"} · ` : ""}Quiet hours {RULE_GUARDS.quietHours} · a weekly limit for each parent
          </p>
        </Card>

        <Card
          tone="lemonTint"
          className={o.chain}
          title={open.name}
          sub={`${open.id} · ${s.on[open.id] ? "On" : "Off"}${open.addOn ? ` · ${open.addOn}` : ""}`}
          action={<Switch on={!!s.on[open.id]} label={`${open.name} on or off`} onToggle={on ? () => on({ type: "toggle", id: open.id }) : undefined} />}
          style={{ ...rise(p, 0.08), ...ringFor(cue, "chain") }}
        >
          <div className={o.steps}>
            {ruleSteps(open).map(([k, items]) => (
              <div key={k} className={o.step}>
                <span className={o.stepK}>{k}</span>
                <ul>
                  {items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>

        <Card className={o.logCard} title="Run log" sub={vaccine ? "What ran today, in plain words" : "This week and today, in plain words"} style={{ ...rise(p, 0.14), ...ringFor(cue, "log") }}>
          {!vaccine && stats.length > 0 && (
            <div className={o.runStats}>
              {stats.map((x) => (
                <span key={x.word}>
                  <b>{x.n}</b>
                  {x.word} this week
                </span>
              ))}
            </div>
          )}
          {today.length > 0 && (
            <ul className={o.runLog}>
              {today.map((l) => (
                <li key={l}>
                  <i aria-hidden />
                  {l}
                </li>
              ))}
            </ul>
          )}
          {!vaccine && stats.length + today.length === 0 && (
            <div className={o.runNone}>
              <p>{s.on[open.id] ? "On. Each run shows here as it happens, in plain words." : "Off: nothing has run. Switch it on and its runs show here."}</p>
              {!s.on[open.id] && (
                <Btn small kind="dark" onClick={on ? () => on({ type: "toggle", id: open.id }) : undefined}>
                  Switch it on
                </Btn>
              )}
            </div>
          )}
        </Card>
      </Page>
    </>
  );
}
