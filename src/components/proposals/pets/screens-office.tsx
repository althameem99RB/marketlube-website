/**
 * Tailora's office screens (docs/research/pets-2026-10-11/screens.md §2): Today (1), Ask Tailora (2, add-on),
 * Money (3), Calendar (4), Tailora Voice (5, add-on) and Automations (6). Each exports its page, its default state,
 * its reducer and the boxes the tour zooms to (design pixels on the 1280 x 760 canvas; the page body starts at
 * x 112, y 96). Pure and server-safe: the viewer passes `s` and `on`, print and the tour pass neither.
 */
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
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
} from "lucide-react";
import {
  AGEING,
  ASK_ANSWERS,
  ASK_CHIPS,
  BOARDING_TODAY,
  BOARD_MOVES,
  BOOKINGS,
  BRUNO_BOOKING,
  CALLS,
  CALLS_TODAY,
  CALL_RULES,
  COLUMNS,
  COMMISSIONS,
  DAYCARE_TODAY,
  DAY_END,
  DAY_START,
  DUE_THIS_WEEK,
  FOLLOW_COUNTS,
  FOLLOW_LABEL,
  FOLLOW_TOTAL,
  FOLLOW_UPS,
  LINED_UP,
  LIVE_CALL,
  LOW_STOCK,
  MONEY_TODAY,
  OCTOBER,
  OCTOBER_BY_SERVICE,
  OPEN_BILLS,
  OREO_STAY,
  RULES,
  SEPTEMBER,
  SERVICES,
  SHIFT,
  SIMBA_BILL,
  SIX_MONTHS,
  TODAY,
  VACCINE_RULE,
  VET_TODAY,
  WEEK,
  BILLS,
  parentOf,
  petOf,
  type AskChip,
  type Booking,
  type BillLine,
  type ColumnId,
  type FollowKind,
  type PetId,
  type ServiceKey,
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

const SLOT_COLOR: Record<ServiceKey, string> = { vet: "#D9621A", board: "#1F7CC4", daycare: "#9C7300", groom: "#C93F6C", shop: "#2B8550" };
const lakh = (n: number) => (n === 0 ? "₹0" : n >= 100000 ? `₹${(n / 100000).toFixed(n % 100000 === 0 ? 0 : 1)} L` : `₹${Math.round(n / 1000)}k`);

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
  leoRow: { x: 128, y: 418, w: 536, h: 52 },
};

/** What a follow-up's one tap leaves behind */
const ACTED: Record<string, string> = {
  f1: "AI call at 1:00 pm",
  f2: "Booked Sat 31 Oct",
  f3: "Times sent",
  f4: "Link sent again",
  f6: "Called",
  f7: "Calling back",
};

export function TodayPage({ p = 1, s = TODAY_DEFAULT, on, cue }: ScreenProps<TodayState, TodayAction>) {
  const tabs = [{ id: "all" as TodayTab, label: "All", count: FOLLOW_TOTAL }, ...(Object.keys(FOLLOW_COUNTS) as FollowKind[]).map((key) => ({ id: key as TodayTab, label: FOLLOW_LABEL[key], count: FOLLOW_COUNTS[key] }))];
  const all = FOLLOW_UPS.filter((f) => s.tab === "all" || f.kind === s.tab);
  const rows = all.slice(0, 6);
  const more = (s.tab === "all" ? FOLLOW_TOTAL : FOLLOW_COUNTS[s.tab]) - rows.length;
  const occ = BOARDING_TODAY.now.dogs + BOARDING_TODAY.now.cats;
  const cap = BOARDING_TODAY.capacity.dogs + BOARDING_TODAY.capacity.cats;
  const done = s.done.length + 2;
  return (
    <>
      <TopBar kicker={`${TODAY.greeting} · ${TODAY.long}`} title="Today at Sample Pet Care" actions={<Btn kind="primary" icon={Plus} onClick={on ? () => undefined : undefined}>New booking</Btn>} />
      <Page className={o.today}>
        <Card tone="tangerine" className={o.tServices} title="Today by service" sub={`${TODAY.short} · ${TODAY.time}`} style={{ ...rise(p, 0), ...ringFor(cue, "services") }}>
          <div className={o.svcGrid}>
            <div className={o.svcTile}>
              <ServiceTag service="vet">Vet visits</ServiceTag>
              <b className={o.svcNum}>{countUp(VET_TODAY.total, p)}</b>
              <span className={o.svcLine}>{VET_TODAY.done} done · 1 with the vet · {VET_TODAY.toCome} to come</span>
              <span className={o.svcBar}>
                <i style={{ flex: VET_TODAY.done, background: "#D9621A" }} />
                <i style={{ flex: VET_TODAY.inConsult + VET_TODAY.waiting, background: "#F2B705" }} />
                <i style={{ flex: VET_TODAY.toCome, background: "#E6DCCF" }} />
                <i style={{ flex: VET_TODAY.missed, background: "#E5484D" }} />
              </span>
            </div>
            <div className={o.svcTile}>
              <ServiceTag service="groom">Grooms</ServiceTag>
              <b className={o.svcNum}>{countUp(9, p)}</b>
              <span className={o.svcLine}>3 done · 4 on the tables · 2 to come</span>
              <span className={o.svcBar}>
                <i style={{ flex: 3, background: "#C93F6C" }} />
                <i style={{ flex: 4, background: "#FF9EB5" }} />
                <i style={{ flex: 2, background: "#E6DCCF" }} />
              </span>
            </div>
            <div className={o.svcTile}>
              <ServiceTag service="board">Boarding</ServiceTag>
              <b className={o.svcNum}>
                {BOARDING_TODAY.checkIns.total}
                <small> in</small> · {BOARDING_TODAY.checkOuts.total}
                <small> out</small>
              </b>
              <span className={o.svcLine}>
                {BOARDING_TODAY.checkIns.done} arrived, {BOARDING_TODAY.checkOuts.done} gone home; 4 to come
              </span>
              <span className={o.svcBar}>
                <i style={{ flex: 3, background: "#1F7CC4" }} />
                <i style={{ flex: 4, background: "#E6DCCF" }} />
              </span>
            </div>
            <div className={o.svcTile}>
              <ServiceTag service="daycare">Daycare</ServiceTag>
              <b className={o.svcNum}>
                {countUp(DAYCARE_TODAY.in, p)}
                <small> of {DAYCARE_TODAY.of}</small>
              </b>
              <span className={o.svcLine}>1 place free today</span>
              <span className={o.svcBar}>
                <i style={{ flex: DAYCARE_TODAY.in, background: "#9C7300" }} />
                <i style={{ flex: DAYCARE_TODAY.of - DAYCARE_TODAY.in, background: "#E6DCCF" }} />
              </span>
            </div>
          </div>
        </Card>

        <Card tone="skyTint" className={o.tKennels} title="Kennels now" sub="Dogs and cats" style={{ ...rise(p, 0.05), ...ringFor(cue, "kennels") }}>
          <div className={o.gaugeWrap}>
            <Gauge value={occ} max={cap} size={196} thick={18} p={p} title={`Kennels: ${occ} of ${cap} full`}>
              <span className={o.gaugeNum}>{Math.round((100 * occ) / cap * Math.min(1, p * 1.25))}%</span>
              <span className={o.gaugeSub}>
                {occ} of {cap} · {BOARDING_TODAY.now.dogs} dogs, {BOARDING_TODAY.now.cats} cats
              </span>
            </Gauge>
          </div>
        </Card>

        <Card className={o.tMoney} title="Money today" sub={`Billed ${inr(MONEY_TODAY.billed)}`} style={{ ...rise(p, 0.1), ...ringFor(cue, "money") }}>
          <span className={o.bigMoney}>₹{indian(countUp(MONEY_TODAY.collected, p))}</span>
          <span className={o.moneyLabel}>collected</span>
          <span className={o.splitBar}>
            {MONEY_TODAY.byMethod.map((m, i) => (
              <i key={m.method} style={{ flex: m.amount, background: ["#2B8550", "#8FD6A8", "#E2F6EA"][i] }} />
            ))}
          </span>
          <span className={o.splitLegend}>
            {MONEY_TODAY.byMethod.map((m) => (
              <span key={m.method}>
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
              const acted = s.acted.includes(f.id);
              const pet = f.pet ? petOf(f.pet) : undefined;
              return (
                <li key={f.id} className={cx(o.followRow, isDone && o.followDone)} style={f.id === "f1" ? ringFor(cue, "leoRow") : undefined}>
                  {pet ? <PetAvatar pet={pet} size={34} /> : <Initials text="?" tint="plum" size={34} />}
                  <span className={o.followText}>
                    <b>
                      {pet ? `${pet.name} · ` : ""}
                      {f.who}
                    </b>
                    <span>{f.what}</span>
                  </span>
                  <Chip tone={isDone ? "done" : acted ? "brand" : f.tone}>{isDone ? "Done" : acted ? ACTED[f.id] ?? "Sent" : f.status}</Chip>
                  <span className={o.followActs}>
                    <Btn small kind={f.action === "Let AI call" ? "primary" : "soft"} icon={f.action === "Let AI call" ? Bot : f.action === "Pay link" ? Link2 : f.action === "Book" ? CalendarPlus : PhoneCall} onClick={on && !isDone ? () => on({ type: "act", id: f.id }) : undefined}>
                      {f.action}
                    </Btn>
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
          {more > 0 && <p className={o.followMore}>And {more} more in the full list</p>}
        </Card>

        <Card tone="lemon" className={o.tVaccines} title="Vaccines due this week" sub="Wed 28 Oct to Tue 3 Nov" style={{ ...rise(p, 0.2), ...ringFor(cue, "vaccines") }}>
          <span className={o.bigNum}>{countUp(DUE_THIS_WEEK.vaccines, p)}</span>
          <span className={o.vaxLine}>
            Rabies {DUE_THIS_WEEK.rabies} · DHPPi {DUE_THIS_WEEK.dhppi} · Tricat {DUE_THIS_WEEK.tricat}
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
export const ASK_BOXES: Record<string, Box> = {
  chat: { x: 112, y: 96, w: 740, h: 652 },
  question: { x: 380, y: 124, w: 450, h: 60 },
  answer: { x: 132, y: 196, w: 690, h: 120 },
  confirm: { x: 132, y: 324, w: 560, h: 262 },
  confirmBtn: { x: 500, y: 538, w: 170, h: 40 },
  chips: { x: 132, y: 616, w: 700, h: 40 },
  side: { x: 868, y: 96, w: 396, h: 652 },
};

export function AskPage({ p = 1, s = ASK_DEFAULT, on, cue }: ScreenProps<AskState, AskAction>) {
  const q = ASK_CHIPS.find((c) => c.id === s.chip)!;
  const ans = ASK_ANSWERS[s.chip];
  const bruno = petOf(BRUNO_BOOKING.pet);
  const typed = cue?.k?.typed;
  const qText = typed === undefined ? q.q : q.q.slice(0, Math.round(q.q.length * typed));
  const showAnswer = cue?.k?.answer ?? 1;
  const confirmed = s.confirmed || (cue?.k?.confirmed ?? 0) >= 1;
  return (
    <>
      <TopBar kicker="Answers from your own records · it acts only after you confirm" title={<>Ask Tailora <span className={o.addOnTitle}>Add-on</span></>} />
      <Page className={o.ask}>
        <Card className={o.askChat} pad={false} style={{ ...rise(p, 0), ...ringFor(cue, "chat") }}>
          <div className={o.chatScroll}>
            <div className={o.userMsg} style={ringFor(cue, "question")}>
              <span>{qText || " "}</span>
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
                        On file: {BRUNO_BOOKING.alert.toLowerCase()}. Merin will see it on the board.
                      </p>
                      <div className={o.confirmBtns}>
                        {confirmed ? (
                          <>
                            <Chip tone="done">Booked. WhatsApp sent to Arjun M.</Chip>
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
              <li>Keeps to each login's role</li>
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
          <Card title="The AI log" sub="Every question and action, for the owner" style={rise(p, 0.2)}>
            <ul className={o.log}>
              <li>
                <b>11:21</b> Front desk asked who is in boarding tonight
              </li>
              <li>
                <b>10:58</b> Dr. Anjali asked for Max's last visit notes
              </li>
              <li>
                <b>9:40</b> Owner confirmed: payment links to 6 parents
              </li>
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
export const MONEY_BOXES: Record<string, Box> = {
  list: { x: 112, y: 96, w: 372, h: 652 },
  sheet: { x: 500, y: 96, w: 372, h: 652 },
  deposit: { x: 516, y: 520, w: 340, h: 70 },
  qr: { x: 516, y: 600, w: 340, h: 132 },
  owed: { x: 888, y: 96, w: 376, h: 250 },
  months: { x: 888, y: 362, w: 376, h: 210 },
  profit: { x: 888, y: 588, w: 376, h: 160 },
};

type Sheet = { id: string; pet: PetId; date: string; lines: readonly BillLine[]; total: number; payments: readonly { label: string; amount: number }[]; balance: number; status: string };
const SHEETS: Record<string, Sheet> = {
  [SIMBA_BILL.id]: SIMBA_BILL,
  "INV-2026-0951": {
    id: "INV-2026-0951",
    pet: "oreo",
    date: "Mon 19 Oct 2026",
    lines: [{ label: `Boarding ${OREO_STAY.unit}, ${OREO_STAY.nights} nights`, qty: OREO_STAY.nights, rate: OREO_STAY.rate, amount: OREO_STAY.sub, tax: "GST 18%", taxAmount: OREO_STAY.gst }],
    total: OREO_STAY.total,
    payments: [{ label: "Deposit at booking, 12 Oct (UPI)", amount: OREO_STAY.deposit }],
    balance: OREO_STAY.due,
    status: "Due at pickup",
  },
  "INV-2026-0861": {
    id: "INV-2026-0861",
    pet: "rocky",
    date: "Thu 24 Sep 2026",
    lines: [
      { label: "Consultation", amount: 500, tax: "Exempt", taxAmount: 0 },
      { label: "Surgery and stitches", amount: 11500, tax: "Exempt", taxAmount: 0 },
      { label: "Anaesthesia and monitoring", amount: 2200, tax: "Exempt", taxAmount: 0 },
      { label: "Medicines to take home", amount: 600, tax: "Exempt", taxAmount: 0 },
    ],
    total: 14800,
    payments: [{ label: "Advance, 24 Sep (card)", amount: 8000 }],
    balance: 6800,
    status: "34 days",
  },
};

export function MoneyPage({ p = 1, s = MONEY_DEFAULT, on, cue }: ScreenProps<MoneyState, MoneyAction>) {
  const sheet = SHEETS[s.bill] ?? SIMBA_BILL;
  const pet = petOf(sheet.pet);
  const parent = parentOf(sheet.pet);
  const series = [
    { label: "Billed", color: "#DDD3C7", values: SIX_MONTHS.map((m) => m.billed) },
    { label: "Collected", color: "#2B8550", values: SIX_MONTHS.map((m) => m.collected) },
  ].filter((x) => s.view === "both" || x.label.toLowerCase() === s.view);
  return (
    <>
      <TopBar kicker={`October so far: billed ${inr(OCTOBER.billed)}, collected ${inr(OCTOBER.collected)}`} title="Bills and money" actions={<Btn kind="primary" icon={Plus}>New bill</Btn>} />
      <Page className={o.money}>
        <Card className={o.mList} title="Bills" sub="Newest first · every service on one bill" pad={false} style={{ ...rise(p, 0), ...ringFor(cue, "list") }}>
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
                    <b>{b.total ? inr(b.total) : "Package"}</b>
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
            <span>Packages and memberships</span>
            <b>Coco 3 of 6 grooms · Milo 7 of 10 daycare days</b>
          </div>
        </Card>

        <Card className={o.mSheet} pad={false} style={{ ...rise(p, 0.08), ...ringFor(cue, "sheet") }}>
          <div className={o.sheetHead}>
            <div>
              <span className={o.sheetBiz}>Sample Pet Care, Kozhikode</span>
              <b className={o.sheetId}>{sheet.id}</b>
              <span className={o.sheetDate}>{sheet.date}</span>
            </div>
            <Chip tone={sheet.balance ? (sheet.status === "34 days" ? "overdue" : "due") : "done"}>{sheet.status}</Chip>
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
                  {l.qty && l.rate ? <i> · {l.qty} × {inr(l.rate)}</i> : null}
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
          <p className={o.taxNote}>Vet treatment is GST-exempt. Other rates are set by the business's accountant (sample settings).</p>
        </Card>

        <Card className={o.mOwed} title="Still to collect" sub={`${OPEN_BILLS.count} open bills, by age`} style={{ ...rise(p, 0.14), ...ringFor(cue, "owed") }}>
          <span className={o.owedNum}>{inr(OPEN_BILLS.total)}</span>
          <HBars rows={AGEING.map((a, i) => ({ label: a.band, value: a.amount, color: ["#2B8550", "#F2B705", "#E07B39", "#E5484D"][i] }))} w={336} p={p} fmt={inr} title="Money still to collect by age" rowH={30} />
        </Card>

        <Card
          className={o.mMonths}
          title="Billed and collected"
          sub="Six months"
          action={
            <PillTabs
              small
              label="Show"
              value={s.view}
              onChange={on ? (view) => on({ type: "view", view }) : undefined}
              items={[
                { id: "both", label: "Both" },
                { id: "billed", label: "Billed" },
                { id: "collected", label: "Collected" },
              ]}
            />
          }
          style={{ ...rise(p, 0.2), ...ringFor(cue, "months") }}
        >
          <Bars labels={SIX_MONTHS.map((m) => m.month)} series={series} w={336} h={128} p={p} fmt={lakh} highlight={5} title="Billed and collected each month, May to October" />
        </Card>

        <Card tone="sage" className={o.mProfit} title="September" sub="Profit after every expense" style={{ ...rise(p, 0.26), ...ringFor(cue, "profit") }}>
          <div className={o.profitRow}>
            <span>
              <b>{inr(SEPTEMBER.profit)}</b> profit · {SEPTEMBER.margin}
            </span>
            <span>
              {inr(SEPTEMBER.income)} in · {inr(SEPTEMBER.expensesTotal)} out
            </span>
            <span>
              Groomer commissions {inr(SEPTEMBER.expenses.find((e) => e.label === "Groomer commissions")!.amount)} ({COMMISSIONS.september.map((c) => c.who).join(" and ")})
            </span>
          </div>
        </Card>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 4. Calendar ═══════════════════════════════ */

export type CalView = "day" | "week" | "month";
export type Placed = { col: ColumnId; start: number };
export type CalendarState = { view: CalView; moved: Readonly<Record<string, Placed>>; open?: string; drag?: { id: string; col: ColumnId; start: number }; note?: string };
export type CalendarAction =
  | { type: "view"; view: CalView }
  | { type: "open"; id?: string }
  | { type: "drag"; id: string; col: ColumnId; start: number }
  | { type: "drop" }
  | { type: "cancelDrag" };
export const CALENDAR_DEFAULT: CalendarState = { view: "day", moved: {} };

/** Grid geometry (design pixels): the time gutter, the five columns, 56 a hour from 9 am */
export const CAL = { left: 112, gutter: 56, top: 184, hour: 55, colW: (1152 - 56) / 5 } as const;
const yOf = (min: number) => CAL.top + ((min - DAY_START) / 60) * CAL.hour;

export function placeOf(s: CalendarState, b: Booking): Placed {
  return s.moved[b.id] ?? { col: b.col, start: b.start };
}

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
      return { ...s, view: a.view };
    case "open":
      return { ...s, open: a.id, note: undefined };
    case "drag":
      return { ...s, drag: { id: a.id, col: a.col, start: a.start }, note: undefined };
    case "cancelDrag":
      return { ...s, drag: undefined };
    case "drop": {
      if (!s.drag) return s;
      const { id, col, start } = s.drag;
      const b = BOOKINGS.find((x) => x.id === id)!;
      const svc = COLUMNS.find((c) => c.id === col)!.service;
      if (svc !== b.service) return { ...s, drag: undefined, note: `${petOf(b.pet).name}'s ${b.what.toLowerCase()} stays with ${SERVICES[b.service].label.toLowerCase()}` };
      const hit = clashOf(s, id, col, start);
      if (hit) return { ...s, drag: undefined, note: `That clashes with ${petOf(hit.pet).name} at ${clock(placeOf(s, hit).start)}` };
      if (start + b.dur > DAY_END) return { ...s, drag: undefined, note: "That runs past closing time" };
      return { ...s, drag: undefined, moved: { ...s.moved, [id]: { col, start } }, note: `${petOf(b.pet).name} moved to ${clock(start)}. ${parentOf(b.pet).name} gets a WhatsApp.` };
    }
  }
}

export const CALENDAR_BOXES: Record<string, Box> = {
  grid: { x: 112, y: 140, w: 1152, h: 608 },
  bella: { x: CAL.left + CAL.gutter, y: yOf(16 * 60 + 30), w: CAL.colW, h: 42 },
  daisy: { x: CAL.left + CAL.gutter + 4 * CAL.colW, y: yOf(14 * 60 + 30), w: CAL.colW, h: 84 },
  toolbar: { x: 112, y: 96, w: 1152, h: 40 },
  drawer: { x: 924, y: 140, w: 340, h: 608 },
};

/** Where a booking block sits on the canvas, for the tour's drag */
export function calendarBlockBox(id: string, s: CalendarState = CALENDAR_DEFAULT): Box {
  const b = BOOKINGS.find((x) => x.id === id)!;
  const pl = placeOf(s, b);
  const ci = COLUMNS.findIndex((c) => c.id === pl.col);
  return { x: CAL.left + CAL.gutter + ci * CAL.colW + 4, y: yOf(pl.start) + 1, w: CAL.colW - 8, h: (b.dur / 60) * CAL.hour - 3 };
}

const STATUS_LABEL: Record<Booking["status"], string> = { done: "Done", inRoom: "In progress", waiting: "Waiting", toCome: "Booked", missed: "Missed", unconfirmed: "Not confirmed", ai: "Booked by AI" };

export function CalendarPage({ p = 1, s = CALENDAR_DEFAULT, on, cue }: ScreenProps<CalendarState, CalendarAction>) {
  const hours = Array.from({ length: (DAY_END - DAY_START) / 60 + 1 }, (_, i) => DAY_START + i * 60);
  const open = s.open ? BOOKINGS.find((b) => b.id === s.open) : undefined;
  const dragK = cue?.k?.drag;

  const startDrag = (e: ReactPointerEvent<HTMLElement>, b: Booking) => {
    if (!on) return;
    const grid = (e.currentTarget.closest(`.${o.calGrid}`) as HTMLElement | null)?.getBoundingClientRect();
    if (!grid) return;
    const scale = grid.width / (1152 - CAL.gutter + CAL.gutter);
    const x0 = e.clientX;
    const y0 = e.clientY;
    const pl = placeOf(s, b);
    let moved = false;
    const move = (ev: PointerEvent) => {
      const dx = (ev.clientX - x0) / scale;
      const dy = (ev.clientY - y0) / scale;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = true;
      const ci = Math.max(0, Math.min(COLUMNS.length - 1, COLUMNS.findIndex((c) => c.id === pl.col) + Math.round(dx / CAL.colW)));
      const start = Math.max(DAY_START, Math.min(DAY_END - 15, pl.start + Math.round((dy / CAL.hour) * 4) * 15));
      on({ type: "drag", id: b.id, col: COLUMNS[ci].id, start });
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      if (moved) on({ type: "drop" });
      else on({ type: "open", id: b.id });
    };
    const cancel = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      on({ type: "cancelDrag" });
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
  };

  return (
    <>
      <TopBar kicker="Front desk · Wed 28 Oct" title="Calendar" actions={<Btn kind="primary" icon={Plus}>Book</Btn>} user="FD" />
      <Page className={o.cal}>
        <div className={o.calBar} style={ringFor(cue, "toolbar")}>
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
            Wednesday 28 October
          </span>
          <span className={o.moves}>
            {BOARD_MOVES.map((m) => (
              <Chip key={m.pet} tone={m.kind === "in" ? "brand" : "boarding"}>
                {petOf(m.pet).name} {m.kind === "in" ? "in" : "out"} {m.at}
              </Chip>
            ))}
          </span>
          <span className={o.walkins}>
            <Users aria-hidden strokeWidth={2} />3 walk-ins today, none waiting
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
                const ci = COLUMNS.findIndex((c) => c.id === pl.col);
                const pet = petOf(b.pet);
                const dragging = s.drag?.id === b.id || (dragK !== undefined && dragK > 0 && dragK < 1 && b.id === "b23");
                const appear = b.id === "b07" ? cue?.k?.bella ?? 1 : 1;
                const style: CSSProperties = {
                  left: u(CAL.gutter + ci * CAL.colW + 4),
                  top: u(((pl.start - DAY_START) / 60) * CAL.hour + 1),
                  width: u(CAL.colW - 8),
                  height: u((b.dur / 60) * CAL.hour - 3),
                  opacity: appear,
                  transform: appear < 1 ? `translateY(${u(8 * (1 - appear))})` : undefined,
                  ...(b.id === "b07" ? ringFor(cue, "bella") : b.id === "b23" ? ringFor(cue, "daisy") : undefined),
                };
                const cls = cx(o.block, svcClass(b.service), o[`st_${b.status}`], dragging && o.dragging, s.open === b.id && o.blockOpen);
                const short = b.dur < 45;
                const body = short ? (
                  <span className={o.blockTop}>
                    <span className={o.blockLine}>
                      <b>{pet.name}</b> · {clock(pl.start)} · {b.what}
                    </span>
                    {b.status === "ai" ? <AiTag /> : b.status === "unconfirmed" ? <i className={o.blockFlag}>Not confirmed</i> : b.status === "missed" ? <i className={o.blockFlag}>Missed</i> : null}
                  </span>
                ) : (
                  <>
                    <span className={o.blockTop}>
                      <b>{pet.name}</b>
                      {b.status === "ai" && <AiTag />}
                    </span>
                    <span className={o.blockWhat}>
                      {clock(pl.start)} · {b.what}
                    </span>
                    <span className={o.blockStatus}>{STATUS_LABEL[b.status]}</span>
                  </>
                );
                return on ? (
                  <button
                    key={b.id}
                    type="button"
                    data-visit=""
                    className={cls}
                    style={style}
                    onPointerDown={(e) => startDrag(e, b)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        on({ type: "open", id: b.id });
                      }
                    }}
                    aria-label={`${pet.name}, ${b.what}, ${clock(pl.start)}, ${STATUS_LABEL[b.status]}. Press Enter to open; drag to move.`}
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
          <Card className={o.week} title="This week" sub="Bookings per day, by service">
            <div className={o.weekGrid}>
              {WEEK.map((d) => (
                <div key={d.day} className={cx(o.weekDay, d.day === "Wed 28" && o.weekToday)}>
                  <b>{d.day}</b>
                  {(["vet", "groom", "board", "daycare"] as const).map((k) => (
                    <span key={k} className={cx(o.weekBar, svcClass(k))}>
                      <i style={{ width: u(Math.max(4, d[k] * 7)) }} />
                      {d[k]} {SERVICES[k].short.toLowerCase()}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </Card>
        )}

        {s.view === "month" && (
          <div className={o.monthView}>
            <Card title="October 2026" sub="Busy days dotted by their busiest service">
              <MiniMonth year={2026} month={9} today={28} w={520} title="October 2026 with today marked" dots={{ 2: "#D9621A", 3: "#C93F6C", 10: "#C93F6C", 17: "#C93F6C", 20: "#1F7CC4", 21: "#1F7CC4", 24: "#C93F6C", 31: "#C93F6C" }} />
            </Card>
            <Card title="Coming up" sub="Holidays and full days">
              <ul className={o.upList}>
                <li>
                  <b>Sat 31 Oct</b> Grooming full: 14 booked
                </li>
                <li>
                  <b>Sun 1 Nov</b> Kerala Piravi: open 10 am to 1 pm
                </li>
                <li>
                  <b>Sat 7 Nov</b> Boarding nearly full (18 of 20)
                </li>
              </ul>
            </Card>
          </div>
        )}

        {open && s.view === "day" && (
          <div className={o.drawer} role="dialog" aria-label={`${petOf(open.pet).name}'s booking`}>
            <div className={o.drawerHead}>
              <PetAvatar pet={petOf(open.pet)} size={48} />
              <div>
                <b>{petOf(open.pet).name}</b>
                <span>
                  {petOf(open.pet).breed} · {petOf(open.pet).age}
                </span>
              </div>
              {on && (
                <button type="button" className={o.drawerClose} onClick={() => on({ type: "open" })} aria-label="Close">
                  ×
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
              </dd>
              <dt>With</dt>
              <dd>{COLUMNS.find((c) => c.id === placeOf(s, open).col)!.label}</dd>
              <dt>Parent</dt>
              <dd>
                {parentOf(open.pet).name} · {parentOf(open.pet).phone}
              </dd>
              <dt>Status</dt>
              <dd>
                <Chip tone={open.status === "missed" ? "overdue" : open.status === "unconfirmed" ? "due" : open.status === "done" ? "done" : "brand"}>{STATUS_LABEL[open.status]}</Chip>
              </dd>
            </dl>
            <div className={o.drawerBtns}>
              <Btn small kind="primary" icon={Check}>
                Check in
              </Btn>
              <Btn small kind="soft" icon={MessageCircle}>
                WhatsApp
              </Btn>
              <Btn small kind="soft" icon={Bot}>
                Let AI call
              </Btn>
            </div>
          </div>
        )}
        <Toast show={!!s.note}>
          <CheckCheck aria-hidden />
          {s.note ?? ""}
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
export const VOICE_BOXES: Record<string, Box> = {
  call: { x: 112, y: 96, w: 700, h: 652 },
  opening: { x: 132, y: 200, w: 560, h: 76 },
  booked: { x: 132, y: 452, w: 600, h: 76 },
  handover: { x: 132, y: 620, w: 660, h: 60 },
  stats: { x: 828, y: 96, w: 436, h: 128 },
  list: { x: 828, y: 240, w: 436, h: 318 },
  rules: { x: 828, y: 574, w: 436, h: 174 },
};

export function VoicePage({ p = 1, s = VOICE_DEFAULT, on, cue }: ScreenProps<VoiceState, VoiceAction>) {
  const lines = cue?.k?.lines !== undefined ? Math.round(LIVE_CALL.length * cue.k.lines) : LIVE_CALL.length;
  const rows = CALLS.map((c, i) => ({ c, i })).filter(({ c }) => s.tab === "all" || c.dir === s.tab);
  const sel = CALLS[s.open] ?? CALLS[0];
  return (
    <>
      <TopBar kicker="Answers and makes calls · says it is an AI · hands over to your team" title={<>Tailora Voice <span className={o.addOnTitle}>Add-on</span></>} user="FD" />
      <Page className={o.voice}>
        <Card tone="skyTint" className={o.callCard} pad={false} style={{ ...rise(p, 0), ...ringFor(cue, "call") }}>
          <div className={o.callHead}>
            <span className={o.callIcon}>
              <PhoneIncoming aria-hidden strokeWidth={2} />
            </span>
            <div>
              <b>{s.open === 0 ? "Neha J. · new caller · Bella" : `${sel.who} · ${sel.what}`}</b>
              <span>
                {sel.at} · {sel.dir === "In" ? "Incoming" : "Outgoing"} · {sel.lang}
              </span>
            </div>
            <Chip tone="neutral">Sample call</Chip>
          </div>
          {s.open === 0 ? (
            <ol className={o.transcript}>
              {LIVE_CALL.slice(0, lines).map((l, i) =>
                l.who === "system" ? (
                  <li key={i} className={o.sysLine} style={ringFor(cue, "handover")}>
                    <Headset aria-hidden strokeWidth={2} />
                    {s.takenOver ? "Front desk took over at 11:40 am" : l.text}
                  </li>
                ) : (
                  <li key={i} className={cx(o.tLine, l.who === "ai" ? o.tAi : o.tCaller)} style={i === 0 ? ringFor(cue, "opening") : i === 6 ? ringFor(cue, "booked") : undefined}>
                    <span className={o.tWho}>{l.who === "ai" ? "AI" : "NJ"}</span>
                    <span className={o.tText}>{l.text}</span>
                  </li>
                ),
              )}
            </ol>
          ) : null}
          {s.open === 0 ? (
            <div className={o.aiSummary}>
              <b>Summary on Bella&apos;s new record</b>
              <span>New pet: Labrador, 3 years. First visit and vaccines booked today 4:30 pm with Dr. Anjali. Was sick once on a walk this morning: handed to the front desk at once. WhatsApp with the booking sent.</span>
            </div>
          ) : (
            <div className={o.callSummary}>
              <p>
                <b>Summary.</b> {sel.what}. {sel.outcome}.
              </p>
              <p>The recording and this summary are on the pet's record. A person can listen or call back at any time.</p>
            </div>
          )}
          <div className={o.callFoot}>
            <span className={o.outcomes}>
              <Chip tone="done">Booked 4:30 pm</Chip>
              <Chip tone="brand">Handed to the desk</Chip>
            </span>
            <Btn small kind="dark" icon={UserRound} onClick={on && !s.takenOver ? () => on({ type: "takeOver" }) : undefined}>
              {s.takenOver ? "You have the call" : "Take over"}
            </Btn>
          </div>
        </Card>

        <Card tone="sky" className={o.voiceStats} title="Calls today" sub="By 11:40 am" style={{ ...rise(p, 0.08), ...ringFor(cue, "stats") }}>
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
            {rows.slice(0, 5).map(({ c, i }) => {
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
            {LINED_UP.map((l) => (
              <span key={l.at}>
                <Clock aria-hidden strokeWidth={2} />
                {l.at} · {l.who}: {l.what}
              </span>
            ))}
          </div>
        </Card>

        <Card tone="ink" className={o.rulesCard} title="Call rules" style={{ ...rise(p, 0.2), ...ringFor(cue, "rules") }}>
          <ul className={o.ruleList}>
            {CALL_RULES.map((r) => (
              <li key={r}>
                <ShieldCheck aria-hidden strokeWidth={2} />
                {r}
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
export const AUTOMATIONS_DEFAULT: AutomationsState = { on: Object.fromEntries(RULES.map((r) => [r.id, r.on])), open: "AR-06", filter: "all" };
export function automationsReduce(s: AutomationsState, a: AutomationsAction): AutomationsState {
  if (a.type === "toggle") return { ...s, on: { ...s.on, [a.id]: !s.on[a.id] } };
  if (a.type === "open") return { ...s, open: a.id };
  return { ...s, filter: a.filter };
}
export const AUTOMATIONS_BOXES: Record<string, Box> = {
  list: { x: 112, y: 96, w: 640, h: 652 },
  vaccineRow: { x: 128, y: 196, w: 608, h: 50 },
  chain: { x: 768, y: 96, w: 496, h: 360 },
  log: { x: 768, y: 472, w: 496, h: 276 },
};

export function AutomationsPage({ p = 1, s = AUTOMATIONS_DEFAULT, on, cue }: ScreenProps<AutomationsState, AutomationsAction>) {
  const onCount = RULES.filter((r) => s.on[r.id]).length;
  const list = RULES.filter((r) => s.filter === "all" || (s.filter === "on" ? s.on[r.id] : !s.on[r.id])).slice(0, 10);
  const open = RULES.find((r) => r.id === s.open) ?? RULES[0];
  const vaccine = open.id === "AR-06";
  const logN = cue?.k?.log !== undefined ? Math.round(VACCINE_RULE.log.length * cue.k.log) : VACCINE_RULE.log.length;
  return (
    <>
      <TopBar kicker="Every reminder is a rule you can read" title="Automations" actions={<Btn kind="primary" icon={Plus}>New rule</Btn>} user="FD" />
      <Page className={o.auto}>
        <Card
          className={o.ruleCard}
          pad={false}
          title={`${RULES.length} rules · ${onCount} on`}
          sub="32 come with the core; 2 need an add-on"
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
            {list.map((r) => {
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
                <li key={r.id} className={cx(o.ruleRow, s.open === r.id && o.ruleSel)} style={r.id === "AR-06" ? ringFor(cue, "vaccineRow") : undefined}>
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
            })}
          </ul>
          <p className={o.moreRules}>And {RULES.length - list.length} more rules · quiet hours 9:00 pm to 8:00 am · at most 2 messages a week</p>
        </Card>

        <Card tone="lemonTint" className={o.chain} title={open.name} sub={`${open.id} · ${s.on[open.id] ? "On" : "Off"}`} action={<Switch on={!!s.on[open.id]} label={`${open.name} on or off`} onToggle={on ? () => on({ type: "toggle", id: open.id }) : undefined} />} style={{ ...rise(p, 0.08), ...ringFor(cue, "chain") }}>
          <div className={o.steps}>
            {(
              [
                ["When", vaccine ? [VACCINE_RULE.when] : [open.when]],
                ["If", vaccine ? VACCINE_RULE.ifs : ["The parent agreed to the channel", "The pet is not marked as passed away"]],
                ["Send", vaccine ? VACCINE_RULE.send : open.channels.map((c) => `${c}${c === "AI call" ? " (Tailora Voice)" : ""}`)],
                ["At", vaccine ? VACCINE_RULE.at : ["Inside quiet hours and the weekly limit"]],
              ] as const
            ).map(([k, items]) => (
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

        <Card className={o.logCard} title="Run log" sub="What ran today, in plain words" style={{ ...rise(p, 0.14), ...ringFor(cue, "log") }}>
          <ul className={o.runLog}>
            {(vaccine ? VACCINE_RULE.log : [`Ran this week: ${open.week ?? "no runs yet"}`]).slice(0, logN).map((l) => (
              <li key={l}>
                <i aria-hidden />
                {l}
              </li>
            ))}
          </ul>
        </Card>
      </Page>
    </>
  );
}
