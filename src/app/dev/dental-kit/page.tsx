/**
 * Dev page for Odanta's UI kit (src/components/proposals/dental): every atom,
 * chart and frame, drawn in containers 390, 768, 1280 and 1440 px wide, light
 * and once dark, each board with "Sample data". 404 in production (the /dev
 * layout, and this page on Vercel production).
 *
 *   /dev/dental-kit           all widths
 *   /dev/dental-kit?w=1440    one width (390, 768, 1280 or 1440) and the dark boards
 */
import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarDays, ChevronRight, MessageCircle, Phone, PhoneCall } from "lucide-react";
import {
  Accent,
  AddOnChip,
  AiTag,
  AlertBox,
  AppShell,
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
  OdantaRoot,
  PageBody,
  PhoneShell,
  PillTabs,
  RuleChain,
  SampleBadge,
  Skel,
  Stat,
  StatusChip,
  Switch,
  Tile,
  Toast,
  ToothGlyph,
  ToothLegend,
  TopBar,
  TourCursor,
  TranscriptLine,
  VisitBlock,
  WarnBox,
  WaveBars,
  px,
} from "@/components/proposals/dental/kit";
import { Bars, Donut, Gauge, MiniMonth, Spark, StackBar, SteppedBars, WeekStrip } from "@/components/proposals/dental/charts";
import { DesktopFrame, PhoneFrame } from "@/components/proposals/dental/frames";
import {
  AGEING,
  ASK,
  ATHIRA,
  ATHIRA_CHART,
  ATHIRA_RX,
  BOOKING,
  CALENDAR_MOVE,
  CALLS,
  CLOSED_DAYS,
  DASH_ASK,
  FOLLOW_UPS,
  LABELS,
  LIVE_CALL,
  LOWER_ADULT,
  MONEY,
  OCTOBER_VISITS,
  PATIENT_APP,
  RECALLS,
  RULE_FLOW,
  SEPT_REPORT,
  SIX_MONTHS,
  TODAY,
  TOOTH_36,
  TREATMENTS,
  UPPER_ADULT,
  VISITS,
  VISITS_TODAY,
  WEEK,
  WEEKDAY_SLOTS,
  isClosed,
  tintOf,
  type AvatarTint,
  type Slot,
} from "@/components/proposals/dental/data";
import { dayMonth, inr, lakh, parseDay } from "@/components/proposals/dental/format";

export const metadata: Metadata = {
  title: "Odanta UI kit",
  robots: { index: false, follow: false },
};

const WIDTHS = [390, 768, 1280, 1440] as const;

/* ———————————————— layout helpers (design pixels) ———————————————— */

const col = (gap = 12, extra?: CSSProperties): CSSProperties => ({ display: "flex", flexDirection: "column", gap: px(gap), minWidth: 0, ...extra });
const row = (gap = 8, extra?: CSSProperties): CSSProperties => ({ display: "flex", alignItems: "center", flexWrap: "wrap", gap: px(gap), minWidth: 0, ...extra });
const small: CSSProperties = { fontSize: px(11.5), color: "var(--od-ink-3)" };
const big = (size = 34): CSSProperties => ({ fontSize: px(size), fontWeight: 500, lineHeight: 1, letterSpacing: "-0.02em", fontVariantNumeric: "proportional-nums" });

function BoardHead({ title, sub }: { title: string; sub: string }) {
  return (
    <div style={row(12, { justifyContent: "space-between", flexWrap: "nowrap", height: px(40) })}>
      <div style={col(2)}>
        <p style={{ fontSize: px(17), fontWeight: 600 }}>{title}</p>
        <p style={small}>{sub}</p>
      </div>
      <SampleBadge />
    </div>
  );
}

/* ———————————————— Board A: the shell and the basic atoms ———————————————— */

function BoardShell() {
  const visitBar = [
    { value: VISITS_TODAY.done, color: "var(--od-good)", label: "Done" },
    { value: VISITS_TODAY.inChair, color: "var(--od-peri-500)", label: "In chair" },
    { value: VISITS_TODAY.waiting, color: "var(--od-periwinkle)", label: "Waiting" },
    { value: VISITS_TODAY.toCome, color: "var(--od-slate-300)", label: "To come" },
    { value: VISITS_TODAY.missedOrCancelled, color: "var(--od-crit)", label: "Missed or cancelled" },
  ];
  const tints: AvatarTint[] = ["peri", "mint", "sky", "rose", "amber", "violet", "peach", "slate"];
  return (
    <AppShell active="today">
      <TopBar
        greet
        title={
          <>
            Good morning, <Accent>Dr. Nisha</Accent>
          </>
        }
        sub={`${TODAY.long} · Kakkanad`}
        branch="Kakkanad"
        action={{ label: "New appointment" }}
      />
      <PageBody>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gridTemplateRows: `${px(156)} minmax(0, 1fr) minmax(0, 1fr)`, gap: px(20), height: "100%" }}>
          <Card tone="dashed" pad={18}>
            <div style={col(8)}>
              <div style={row(10, { flexWrap: "nowrap" })}>
                <IconBtn icon={CalendarDays} label="Visits" size={34} kind="soft" />
                <span style={big(32)}>{VISITS_TODAY.total}</span>
                <span style={small}>visits today</span>
              </div>
              <StackBar segments={visitBar} w={232} h={8} label="Visits by status" />
              <p style={small}>
                {VISITS_TODAY.newPatients} new · {VISITS_TODAY.returning} returning
              </p>
              <Btn kind="main" size="s">
                New appointment
              </Btn>
            </div>
          </Card>
          <Card tone="mint" pad={18}>
            <div style={col(6)}>
              <div style={row(10, { justifyContent: "space-between", flexWrap: "nowrap" })}>
                <IconBtn icon={PhoneCall} label="Odanta Voice" size={34} />
                <WaveBars size={22} />
              </div>
              <div style={row(8, { flexWrap: "nowrap", alignItems: "baseline" })}>
                <span style={big(32)}>{CALLS.total}</span>
                <span style={{ fontSize: px(12.5) }}>calls today</span>
              </div>
              <p style={{ fontSize: px(12.5) }}>{CALLS.card.booked}</p>
              <p style={{ fontSize: px(12.5), paddingTop: px(6), borderTop: `${px(1)} solid rgb(42 42 42 / 0.2)` }}>{CALLS.card.handed}</p>
            </div>
          </Card>
          <Card tone="peri" pad={18}>
            <div style={col(10, { height: "100%" })}>
              <p style={{ fontSize: px(11.5), fontWeight: 600 }}>{DASH_ASK.kicker}</p>
              <p style={{ fontSize: px(19), fontWeight: 500, lineHeight: 1.2 }}>{DASH_ASK.question}</p>
              <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end" }}>
                <IconBtn icon={ArrowUpRight} label="Ask" size={34} kind="charcoal" />
              </div>
            </div>
          </Card>
          <Card pad={18}>
            <div style={col(8)}>
              <p style={small}>Collected today</p>
              <Inr value={MONEY.collectedToday} small prop style={big(30)} />
              <StackBar
                segments={MONEY.byMethod.map((m, i) => ({ value: m.value, color: ["var(--od-seq-2)", "var(--od-seq-4)", "var(--od-seq-1)"][i], label: m.label }))}
                w={232}
                h={8}
                label="Collected today by method"
              />
              <p style={small}>Billed today {inr(MONEY.billedToday)}</p>
            </div>
          </Card>

          <Card title="Status chips" sub="A pill, a dot and a word">
            <div style={row(6)}>
              <StatusChip tone="good">Paid</StatusChip>
              <StatusChip tone="info">AI calling</StatusChip>
              <StatusChip tone="warning">{LABELS.needsPerson}</StatusChip>
              <StatusChip tone="critical">Missed</StatusChip>
              <StatusChip tone="neutral">Cancelled</StatusChip>
              <Chip>9:30 am</Chip>
              <AiTag />
              <AiTag size="l">Handled by Odanta Voice</AiTag>
              <AddOnChip />
            </div>
          </Card>
          <Card title="Channels and buttons">
            <div style={col(10)}>
              <div style={row(6)}>
                <ChannelChip channel="whatsapp" />
                <ChannelChip channel="sms" />
                <ChannelChip channel="email" />
                <ChannelChip channel="ai" />
                <ChannelChip channel="followUp" />
              </div>
              <div style={row(6)}>
                <Btn kind="primary" size="s">
                  Confirm
                </Btn>
                <Btn size="s">Change</Btn>
                <Btn kind="ghost" size="s">
                  Cancel
                </Btn>
                <Btn kind="peri" size="s">
                  Ask
                </Btn>
                <Btn kind="mint" size="s">
                  Pay
                </Btn>
              </div>
            </div>
          </Card>
          <Card title="People and numbers">
            <div style={col(10)}>
              <div style={row(5)}>
                {tints.map((t, i) => (
                  <Avatar key={t} tint={t} size={28} initials={["AV", "TV", "SA", "ST", "JK", "AP", "LA", "NK"][i]} />
                ))}
              </div>
              <div style={row(10, { justifyContent: "space-between" })}>
                <MaskedPhone value={ATHIRA.phone} />
                <Inr value={99700} />
              </div>
              <Stat label="Chair 1 use, September" value={`${SEPT_REPORT.chairUse[0]}%`} bar={{ value: SEPT_REPORT.chairUse[0] / 100, color: "var(--od-peri-500)" }} style={{ gap: px(2) }} />
            </div>
          </Card>
          <Card title="Alert and warning boxes">
            <div style={col(8)}>
              <AlertBox title={ATHIRA.allergy.label}>{ATHIRA.allergy.detail}</AlertBox>
              <WarnBox title={BOOKING.due} />
            </div>
          </Card>

          <Card title="Tabs, switches, icon buttons" style={{ gridColumn: "span 2" }}>
            <div style={col(12)}>
              <PillTabs items={FOLLOW_UPS.tabs} active="confirm" onCard cue={{ ring: ["tab-recalls"] }} />
              <div style={row(12)}>
                <PillTabs
                  items={[
                    { key: "chair", label: "By chair" },
                    { key: "dentist", label: "By dentist" },
                    { key: "week", label: "Week" },
                    { key: "month", label: "Month" },
                  ]}
                  active="chair"
                  tone="solid"
                  equal={false}
                />
                <Switch on label="Please confirm" />
                <Switch on={false} label="Birthday wishes" />
                <IconBtn icon={ChevronRight} label="Open" size={32} />
                <IconBtn icon={MessageCircle} label="Message" size={36} />
                <IconBtn icon={Phone} label="Call" size={36} kind="peri" />
              </div>
            </div>
          </Card>
          <Card title="Tiles" pad={18}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: px(8) }}>
              {ATHIRA.tiles.map((t, i) => (
                <Tile key={i} tone={(["sunk", "white", "peri", "mint"] as const)[i]} style={{ padding: px(10) }}>
                  <span style={small}>{t.top}</span>
                  <span style={{ fontSize: px(13), fontWeight: 600 }}>{t.label}</span>
                </Tile>
              ))}
            </div>
          </Card>
          <Card tone="slate" title="Quiet block" pad={18}>
            <div style={col(10)}>
              <Toast icon={null} actions={[{ label: "Send" }]}>Moved to 6:30 pm</Toast>
              <div style={row(8)}>
                <Skel w={90} h={22} />
                <Skel w={50} h={22} />
              </div>
            </div>
          </Card>
        </div>
      </PageBody>
    </AppShell>
  );
}

/* ———————————————— Board B: visit blocks, teeth, the week and the month ———————————————— */

function BoardCalendar({ uid }: { uid: string }) {
  const slotDemo: { slot: Slot; v: (typeof VISITS)[number] }[] = TREATMENTS.map((t) => ({
    slot: t.slot,
    v: VISITS.find((x) => x.slot === t.slot) ?? VISITS[0],
  }));
  const haris = VISITS.find((v) => v.bookedBy === "Odanta Voice")!;
  const athira = VISITS.find((v) => v.alert && v.status === "inChair")!;
  const octDays: Record<number, { load?: number; slots?: readonly Slot[] }> = {};
  for (const [d, n] of Object.entries(OCTOBER_VISITS)) {
    const dow = parseDay(`2026-10-${String(d).padStart(2, "0")}`).dow;
    octDays[Number(d)] = { load: n / 36, slots: WEEKDAY_SLOTS[dow] };
  }
  const closed = Array.from({ length: 31 }, (_, i) => i + 1).filter((d) => isClosed(`2026-10-${String(d).padStart(2, "0")}`));
  return (
    <div style={col(20, { padding: px(24), height: "100%" })}>
      <BoardHead title="Visit blocks, teeth and calendars" sub={`Kakkanad · ${TODAY.calendar} · closed: Sundays, ${Object.keys(CLOSED_DAYS).map((k) => dayMonth(k)).join(" and ")}`} />
      <div style={{ display: "grid", gridTemplateColumns: `${px(400)} minmax(0, 1fr) ${px(300)}`, gap: px(20), flex: 1, minHeight: 0 }}>
        <Card title="Visit blocks" sub="The treatment's colour, its words, the status glyph">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: px(8) }}>
            {slotDemo.map(({ slot, v }) => (
              <VisitBlock key={String(slot)} slot={slot} name={v.patient} work={v.work} status={v.status} style={{ height: px(46) }} />
            ))}
          </div>
          <div style={col(8, { marginTop: px(14) })}>
            <VisitBlock slot={haris.slot} name={haris.patient} work={haris.work} status={haris.status} ai size="s" style={{ height: px(28) }} />
            <VisitBlock slot={athira.slot} name={athira.patient} work={athira.work} status={athira.status} alert size="l" style={{ height: px(62) }} />
            <VisitBlock slot={4} name="Nivedya (8)" work="Check-up" status="cancelled" size="s" style={{ height: px(28) }} />
          </div>
          <p style={{ ...small, marginTop: px(12) }}>
            {CALENDAR_MOVE.clash} · {CALENDAR_MOVE.toast}
          </p>
        </Card>
        <Card title="Tooth chart (FDI)" sub={`${ATHIRA.name} · ${ATHIRA.file}`}>
          <div style={col(6)}>
            <div style={{ display: "flex", gap: px(2) }}>
              {UPPER_ADULT.map((n) => (
                <ToothGlyph key={n} n={n} size={24} marks={ATHIRA_CHART[n]} uid={`${uid}-u`} />
              ))}
            </div>
            <div style={{ display: "flex", gap: px(2) }}>
              {LOWER_ADULT.map((n) => (
                <ToothGlyph key={n} n={n} size={24} marks={ATHIRA_CHART[n]} selected={n === 36} uid={`${uid}-l`} />
              ))}
            </div>
            <ToothLegend uid={`${uid}-legend`} style={{ marginTop: px(8) }} />
            <div style={row(16, { marginTop: px(12), alignItems: "flex-start", flexWrap: "nowrap" })}>
              <ToothGlyph n={36} size={56} marks={ATHIRA_CHART[36]} uid={`${uid}-big`} />
              <div style={col(6)}>
                <p style={{ fontSize: px(14), fontWeight: 600 }}>{TOOTH_36.title}</p>
                {TOOTH_36.findings.map((f) => (
                  <p key={f} style={{ fontSize: px(12) }}>
                    {f}
                  </p>
                ))}
                <p style={small}>{TOOTH_36.note}</p>
              </div>
            </div>
            <div style={row(4, { marginTop: px(6) })}>
              {[16, 15, 14].map((n) => (
                <ToothGlyph key={n} n={n} size={30} marks={n === 15 ? { missing: true, bridge: "both" } : { crown: "progress", bridge: n === 16 ? "right" : "left" }} uid={`${uid}-br`} />
              ))}
              <ToothGlyph n={46} size={30} marks={{ implant: "progress" }} uid={`${uid}-im`} />
              <ToothGlyph n={55} size={30} marks={{ planned: ["O"] }} uid={`${uid}-milk`} />
              <ToothGlyph n={13} size={30} marks={{ done: ["M", "D"] }} uid={`${uid}-ca`} />
              <ToothGlyph n={21} size={30} marks={{ earlier: "whole" }} uid={`${uid}-in`} numbering="universal" />
            </div>
          </div>
        </Card>
        <Card title="Week and month">
          <div style={col(16)}>
            <WeekStrip days={WEEK.map((d) => ({ iso: d.iso, dots: Math.round(d.visits / 10) }))} today={TODAY.iso} selected={TODAY.tomorrowIso} />
            <MiniMonth year={2026} month={10} today={26} days={octDays} closed={closed} mode="load" />
            <MiniMonth year={2026} month={10} today={26} days={octDays} closed={closed} mode="treatment" title="By treatment" />
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ———————————————— Board C: automations and the AI parts ———————————————— */

function BoardAi() {
  const recall = ASK.recalls;
  return (
    <div style={col(20, { padding: px(24), height: "100%" })}>
      <BoardHead title="Automations, Ask Odanta, Odanta Voice" sub="The flow, the chat, the confirm card, the transcript" />
      <div style={{ display: "grid", gridTemplateColumns: `${px(370)} ${px(400)} minmax(0, 1fr)`, gap: px(20), flex: 1, minHeight: 0 }}>
        <Card title={`${RULE_FLOW.title} (${RULE_FLOW.rule})`} sub={RULE_FLOW.week}>
          <div>
            {RULE_FLOW.steps.map((st, i) => (
              <FlowStep
                key={st.label}
                kind={st.kind}
                label={st.label}
                text={st.text}
                note={"note" in st ? st.note : undefined}
                last={i === RULE_FLOW.steps.length - 1}
                state={i < 3 ? "lit" : i === 3 ? undefined : "dim"}
              >
                {st.kind === "whatsapp" && (
                  <div style={{ padding: px(10), borderRadius: px(14), background: "var(--od-mint-50)", fontSize: px(11.5), lineHeight: 1.4, color: "var(--od-ink)" }}>{RULE_FLOW.preview}</div>
                )}
              </FlowStep>
            ))}
          </div>
          <div style={row(6, { marginTop: px(12) })}>
            {RULE_FLOW.outcomes.map((o) => (
              <StatusChip key={o.label} tone={o.tone} size="s">
                {o.label}
              </StatusChip>
            ))}
          </div>
        </Card>
        <Card title="Ask Odanta" sub={ASK.disclaimer}>
          <div style={col(10)}>
            <ChatBubble from="user">{recall.q}</ChatBubble>
            <ChatBubble from="ai" lookedUp={recall.lookedUp}>
              <p>{recall.a}</p>
              <p style={small}>
                {RECALLS.rows
                  .slice(0, 3)
                  .map((r) => `${r.name} (${r.due})`)
                  .join(" · ")}{" "}
                · {RECALLS.more} more
              </p>
            </ChatBubble>
            <ConfirmCard>{recall.confirm}</ConfirmCard>
            <ConfirmCard state="done" done={recall.done}>
              {recall.confirm}
            </ConfirmCard>
          </div>
        </Card>
        <div style={col(20, { minHeight: 0 })}>
          <Card tone="mint" pad={18}>
            <div style={row(12, { justifyContent: "space-between", flexWrap: "nowrap" })}>
              <div style={col(2)}>
                <p style={{ fontSize: px(15), fontWeight: 600 }}>Odanta Voice</p>
                <p style={{ fontSize: px(12) }}>{CALLS.status}</p>
              </div>
              <WaveBars size={28} phase={0.3} />
            </div>
          </Card>
          <Card title={`${LIVE_CALL.caller} · ${LIVE_CALL.duration} · ${LIVE_CALL.language}`} action={<Chip size="s">{LABELS.sampleCall}</Chip>}>
            <div style={col(10)}>
              {LIVE_CALL.lines.slice(0, 4).map((l, i) => (
                <TranscriptLine key={i} who={l.who}>
                  {l.text}
                </TranscriptLine>
              ))}
            </div>
          </Card>
          <Card title="A rule as a chain" pad={18}>
            <RuleChain when="9:00 am the day before" cond="Not confirmed" action="WhatsApp, then an AI call" at="9 am to 6 pm" runs={["good", "good", "neutral", "good", "warning"]} />
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ———————————————— Board D: the charts ———————————————— */

function BoardCharts() {
  const ageColors = ["var(--od-seq-1)", "var(--od-seq-2)", "var(--od-seq-3)", "var(--od-seq-5)"];
  const outcomeColors = ["var(--od-good)", "var(--od-mint)", "var(--od-peri-500)", "var(--od-warn)", "var(--od-slate-400)", "var(--od-slate-200)"];
  return (
    <div style={col(20, { padding: px(24), height: "100%" })}>
      <BoardHead title="Charts" sub="Flat fills, thin bars with rounded ends, one axis, a legend for two or more series" />
      <div style={{ display: "grid", gridTemplateColumns: `${px(640)} minmax(0, 1fr)`, gridTemplateRows: `${px(296)} minmax(0, 1fr)`, gap: px(20), flex: 1, minHeight: 0 }}>
        <Card title="Billed and collected, last 6 months" sub="October to the 26th">
          <Bars
            data={SIX_MONTHS.map((m) => ({ label: m.month, values: [m.billed, m.collected] }))}
            series={[
              { label: "Billed", color: "var(--od-billed)" },
              { label: "Collected", color: "var(--od-collected)" },
            ]}
            w={592}
            h={214}
            max={1500000}
            ticks={[0, 500000, 1000000, 1500000]}
            tickLabel={(v) => (v ? `₹${lakh(v)}` : "0")}
            valueLabel={(v) => inr(v)}
            highlight={5}
            tag={`${inr(SIX_MONTHS[5].collected)} collected`}
            label="Billed and collected by month, May to October"
          />
        </Card>
        <Card title="Today's calls" sub={`${CALLS.in} in · ${CALLS.out} out`}>
          <div style={row(20, { flexWrap: "nowrap", alignItems: "center" })}>
            <Donut segments={CALLS.outcomes.map((o, i) => ({ value: o.value, color: outcomeColors[i], label: o.label }))} size={150} thickness={20} label="Call outcomes today">
              <div>
                <p style={big(30)}>{CALLS.total}</p>
                <p style={small}>calls</p>
              </div>
            </Donut>
            <Legend column items={CALLS.outcomes.map((o, i) => ({ label: o.label, color: outcomeColors[i], value: o.value }))} style={{ flex: 1 }} />
          </div>
          <div style={row(10, { marginTop: px(12) })}>
            <Spark values={[14, 19, 17, 22, 18, 21, 23]} w={160} h={36} label="Calls a day, last 7 days" />
            <span style={small}>Calls a day, last 7 days</span>
          </div>
        </Card>
        <Card title="Chair use, September" sub="Chair 1 to Chair 4, and new patients by source">
          <div style={row(18, { flexWrap: "nowrap", justifyContent: "space-between" })}>
            {SEPT_REPORT.chairUse.map((u, i) => (
              <div key={i} style={col(4, { alignItems: "center" })}>
                <Gauge value={u / 100} size={112} thickness={10} label={`Chair ${i + 1} use ${u}%`}>
                  <span style={{ ...big(22) }}>{u}%</span>
                </Gauge>
                <span style={small}>Chair {i + 1}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: px(14) }}>
            <SteppedBars data={SEPT_REPORT.sources} w={592} h={110} label="New patients by source, September" />
          </div>
        </Card>
        <Card title="Still to collect, by age" sub={`${inr(MONEY.allOpen)} on ${MONEY.openBills} open bills`}>
          <div style={col(12)}>
            <StackBar segments={AGEING.map((a, i) => ({ value: a.value, color: ageColors[i], label: a.label }))} w={420} h={10} label="Still to collect by age" />
            <Legend items={AGEING.map((a, i) => ({ label: a.short, color: ageColors[i], value: inr(a.value) }))} column />
            <StackBar
              segments={MONEY.byMethod.map((m, i) => ({ value: m.value, color: ["var(--od-seq-2)", "var(--od-seq-4)", "var(--od-seq-1)"][i], label: m.label }))}
              w={420}
              h={10}
              p={0.6}
              label="Collected today by method, drawing"
            />
            <p style={small}>The last bar is drawn at p = 0.6 (counters and charts draw once on view)</p>
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ———————————————— Board E: the drawer and the toast in the shell ———————————————— */

function BoardDrawer() {
  return (
    <AppShell
      active="calendar"
      cue={{ ring: ["nav-calendar"] }}
      overlay={
        <>
        <TourCursor x={520} y={420} down />
        <Drawer title="New appointment" sub={`${TODAY.calendar} · Chair 3 · Dr. Joel`} footer={<Btn kind="primary">Book</Btn>}>
          <div style={row(10, { flexWrap: "nowrap" })}>
            <Avatar initials={ATHIRA.initials} tint={tintOf(ATHIRA.name)} size={36} />
            <div style={col(1)}>
              <p style={{ fontSize: px(13.5), fontWeight: 600 }}>{ATHIRA.name}</p>
              <p style={small}>
                {ATHIRA.file} · next step from the plan: {BOOKING.nextStep}
              </p>
            </div>
          </div>
          <WarnBox title={BOOKING.due} />
          <AlertBox title={ATHIRA.allergy.label}>{ATHIRA.allergy.detail}</AlertBox>
          <div style={col(8)}>
            <p style={{ fontSize: px(12), fontWeight: 600 }}>Free times</p>
            <div style={row(6)}>
              {["3:30", "4:00", "5:00"].map((t) => (
                <Chip key={t} size="l">
                  {t} pm
                </Chip>
              ))}
            </div>
          </div>
          <div style={row(10, { justifyContent: "space-between", flexWrap: "nowrap" })}>
            <div style={col(1)}>
              <p style={{ fontSize: px(13), fontWeight: 500 }}>Send confirmation on WhatsApp</p>
              <p style={small}>{BOOKING.optedIn}</p>
            </div>
            <Switch on label="Send confirmation on WhatsApp" />
          </div>
        </Drawer>
        </>
      }
    >
      <TopBar kicker="Front desk" title="Calendar" user="frontDesk" action={{ label: "New appointment" }} />
      <PageBody>
        <div style={{ position: "absolute", left: px(24), bottom: px(24) }}>
          <Toast actions={[{ label: "Send" }, { label: "Not now", ghost: true }]}>{CALENDAR_MOVE.toast}</Toast>
        </div>
        <p style={{ position: "absolute", left: px(24), top: px(24), maxWidth: px(520), ...small }}>
          The rail's Calendar item and the Recalls tab (board 1) carry the tour's ring: a charcoal outline with an offset. The arrow is the tour's cursor.
        </p>
      </PageBody>
    </AppShell>
  );
}

/* ———————————————— Phones ———————————————— */

function PhoneHome() {
  const app = PATIENT_APP;
  return (
    <PhoneShell
      tab="home"
      header={
        <div style={row(8, { justifyContent: "space-between", flexWrap: "nowrap", alignItems: "flex-end" })}>
          <div style={col(2)}>
            <p style={{ fontSize: px(12), color: "var(--od-ink-2)" }}>{app.clinic}</p>
            <p style={{ fontSize: px(22), fontWeight: 600 }}>{app.greeting}</p>
          </div>
          <SampleBadge />
        </div>
      }
    >
      <div style={col(12, { padding: `${px(14)} ${px(16)}` })}>
        <Card tone="peri" pad={18} style={{ borderRadius: px(24) }}>
          <p style={{ fontSize: px(12), fontWeight: 600 }}>{app.next.label}</p>
          <p style={{ ...big(40), marginTop: px(6) }}>{app.next.date}</p>
          <p style={{ fontSize: px(13), marginTop: px(6) }}>{app.nextLine}</p>
          <div style={row(8, { marginTop: px(12) })}>
            <Btn kind="primary" size="s">
              Confirm
            </Btn>
            <Btn kind="white" size="s">
              Change
            </Btn>
          </div>
        </Card>
        <Card title={app.treatment.title} pad={16}>
          <div style={col(8)}>
            {app.treatment.steps.map((st) => (
              <div key={st.label} style={row(8, { flexWrap: "nowrap" })}>
                <StatusChip tone={st.state === "done" ? "good" : "info"} size="s">
                  {st.state === "done" ? "Done" : "Next"}
                </StatusChip>
                <span style={{ fontSize: px(13) }}>
                  {app.treatment.tooth} · {st.label}
                </span>
              </div>
            ))}
          </div>
        </Card>
        <Card pad={16}>
          <div style={row(8, { justifyContent: "space-between", flexWrap: "nowrap" })}>
            <span style={{ fontSize: px(13), fontWeight: 600 }}>{app.balance.line}</span>
            <Btn kind="mint" size="s">
              Pay
            </Btn>
          </div>
        </Card>
        <p style={small}>{app.lab}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: px(10) }}>
          {app.tiles.slice(0, 4).map((label, i) => (
            <Tile key={label} tone={i === 3 ? "peri" : "white"} style={{ padding: `${px(14)} ${px(14)}`, borderRadius: px(18) }}>
              <p style={{ fontSize: px(13), fontWeight: 600 }}>{label}</p>
            </Tile>
          ))}
        </div>
      </div>
    </PhoneShell>
  );
}

function PhoneRx() {
  const rx = ATHIRA_RX;
  return (
    <PhoneShell
      back
      title="Prescription"
      tab="records"
      header={
        <div style={row(8, { justifyContent: "space-between", flexWrap: "nowrap" })}>
          <span style={small}>{ATHIRA.name}</span>
          <SampleBadge />
        </div>
      }
    >
      <div style={col(12, { padding: `${px(14)} ${px(16)}` })}>
        <Card pad={16}>
          <p style={small}>
            {rx.number} · {rx.date} · {rx.by}
          </p>
          {rx.items.map((it) => (
            <div key={it.name} style={col(2, { marginTop: px(10) })}>
              <p style={{ fontSize: px(17), fontWeight: 600 }}>
                {it.name} {it.strength} {it.form}
              </p>
              <p style={{ fontSize: px(13), color: "var(--od-peri-700)", fontWeight: 500 }}>
                {it.dose} · {it.days}
              </p>
            </div>
          ))}
        </Card>
        <WarnBox title={rx.allergy} />
        <p style={{ fontSize: px(13) }}>{rx.advice}</p>
        <div style={row(8, { flexWrap: "nowrap" })}>
          {rx.actions.map((a, i) => (
            <Btn key={a} kind={i === 2 ? "primary" : "outline"} size="phone" block>
              {a}
            </Btn>
          ))}
        </div>
      </div>
    </PhoneShell>
  );
}

/* ———————————————— The page ———————————————— */

function Desk({ title, route, children, theme, label }: { title: string; route: string; children: ReactNode; theme?: "dark"; label: string }) {
  return (
    <DesktopFrame title={title} route={route}>
      <OdantaRoot theme={theme === "dark" ? "dark" : "light"} label={`Sample screen: Odanta ${label} (sample data)`}>
        {children}
      </OdantaRoot>
    </DesktopFrame>
  );
}

function PhoneBoard({ children, label }: { children: ReactNode; label: string }) {
  return (
    <PhoneFrame>
      <OdantaRoot canvas="phone" label={`Sample screen: Odanta ${label} (sample data)`}>
        {children}
      </OdantaRoot>
    </PhoneFrame>
  );
}

function Width({ w }: { w: number }) {
  const phoneW = Math.min(w, 390);
  return (
    <section style={{ marginTop: 56 }}>
      <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 16 }}>Container {w} px</h2>
      <div style={{ overflowX: "auto", paddingBottom: 8 }}>
        <div style={{ width: w, display: "flex", flexDirection: "column", gap: 32 }}>
          <Desk title="Clinic dashboard" route="/today" label="kit: shell and atoms">
            <BoardShell />
          </Desk>
          <Desk title="Calendar" route="/calendar" label="kit: visit blocks, teeth and calendars">
            <BoardCalendar uid={`b${w}`} />
          </Desk>
          <Desk title="Automations" route="/automations" label="kit: automations and the AI parts">
            <BoardAi />
          </Desk>
          <Desk title="Reports" route="/reports" label="kit: charts">
            <BoardCharts />
          </Desk>
          <Desk title="Calendar" route="/calendar" label="kit: drawer and toast">
            <BoardDrawer />
          </Desk>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 32 }}>
            <div style={{ width: phoneW }}>
              <PhoneBoard label="kit: patient app home">
                <PhoneHome />
              </PhoneBoard>
            </div>
            <div style={{ width: phoneW }}>
              <PhoneBoard label="kit: prescription">
                <PhoneRx />
              </PhoneBoard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function DentalKitPage({ searchParams }: { searchParams: Promise<{ w?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { w } = await searchParams;
  const only = WIDTHS.find((x) => String(x) === w);
  const widths = only ? [only] : WIDTHS;
  return (
    <div style={{ background: "#0b0d12", color: "#ffffff", minHeight: "100vh", padding: "calc(var(--nav-h, 64px) + 40px) 16px 96px" }}>
      <div style={{ maxWidth: 1480, margin: "0 auto" }}>
        <h1 style={{ fontSize: 32, fontWeight: 600 }}>Odanta UI kit</h1>
        <p style={{ marginTop: 8, color: "#c3d2e7", maxWidth: 720 }}>
          Every atom, chart and frame of the dental kit on {LABELS.sample.toLowerCase()}, in containers {WIDTHS.join(", ")} px wide; the last two boards in dark mode. Dev only.
        </p>
        {widths.map((x) => (
          <Width key={x} w={x} />
        ))}
        <section style={{ marginTop: 56 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 16 }}>Dark mode, 1280 px</h2>
          <div style={{ overflowX: "auto" }}>
            <div style={{ width: 1280, display: "flex", flexDirection: "column", gap: 32 }}>
              <Desk title="Clinic dashboard" route="/today" theme="dark" label="kit: shell and atoms, dark">
                <BoardShell />
              </Desk>
              <Desk title="Reports" route="/reports" theme="dark" label="kit: charts, dark">
                <BoardCharts />
              </Desk>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
