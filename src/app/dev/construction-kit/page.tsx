/**
 * Dev gallery for the construction ERP's kit (src/components/proposals/construction): the tokens, every atom,
 * every chart with sample numbers, every frame with a dummy screen, the art (avatars, project thumbnails,
 * equipment, site cameras in a 3 x 3 grid and a five-step time-lapse). Boards are drawn on the 1280 design canvas
 * and scale to the page's width. 404 in production (the /dev layout, and this page on Vercel production).
 *
 *   /dev/construction-kit
 */
import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Camera,
  CircleAlert,
  ClipboardCheck,
  Download,
  FileText,
  Filter,
  GanttChart,
  HardHat,
  IndianRupee,
  LayoutGrid,
  List,
  MapPin,
  MoreHorizontal,
  Package,
  Send,
  SquareKanban,
  Truck,
  Users,
  CheckCircle2,
  House,
  ClipboardList,
  UserRound,
} from "lucide-react";
import {
  AppShell,
  Btn,
  Card,
  Cell,
  Check,
  Chip,
  Count,
  Dash,
  Delta,
  Field,
  IconBtn,
  KanbanCard,
  KanbanColumn,
  Legend,
  Meta,
  Page,
  PhoneShell,
  PhoneTabs,
  Progress,
  ProductLockup,
  SampleBadge,
  ScreenRoot,
  Segmented,
  Stat,
  StatTile,
  Switch,
  Table,
  Tabs,
  TimelineRow,
  Toast,
  TopBar,
  WhatsAppBubble,
  WhatsAppThread,
  CHART,
  kitStyles,
  u,
  type Column,
  type Tone,
} from "@/components/proposals/construction/kit";
import { BudgetBars, Bars, CashFlow, CostBreakdown, Donut, Gantt, Gauge, HBars, MiniMonth, SCurve, Spark, StackedHBars, Area, type GanttRow } from "@/components/proposals/construction/charts";
import { DesktopFrame, HeroComposition, PhoneFrame, TabletFrame } from "@/components/proposals/construction/frames";
import { Avatar, AvatarStack, CameraFeed, EquipmentGlyph, ProjectThumb, EQUIPMENT_KINDS, PROJECT_KINDS } from "@/components/proposals/construction/art";
import { SampleQr } from "@/components/proposals/construction/qr";
import { area, areaBoth, inr, inrAxis, inrShort, money, percent, perSqft, signedPct } from "@/components/proposals/construction/format";
import { PRODUCT } from "@/components/proposals/construction/brand";

export const metadata: Metadata = {
  title: "Construction kit",
  robots: { index: false, follow: false },
};

/* ———————————————— sample numbers (made up) ———————————————— */

const PEOPLE = ["Arjun Menon", "Sreeja Nair", "Faisal Rahman", "Deepa Thomas", "Vinod Kumar", "Anjali Pillai", "Rahul Varma", "Meera Iyer", "Joseph Mathew", "Lakshmi Das", "Imran Sheikh", "Priya Menon"];

const GANTT: GanttRow[] = [
  { id: "p1", label: "Substructure", sub: "3 Aug to 5 Sep", start: 0, end: 34, summary: true },
  { id: "a1", label: "Excavation", sub: "Earthwork", start: 0, end: 10, progress: 1, critical: true },
  { id: "a2", label: "Footings and plinth", sub: "RCC", start: 10, end: 30, progress: 1, critical: true, after: ["a1"] },
  { id: "m1", label: "Plinth check", start: 31, end: 31, milestone: true, after: ["a2"] },
  { id: "p2", label: "Superstructure", sub: "6 Sep to 22 Nov", start: 34, end: 112, summary: true },
  { id: "a3", label: "Columns, G to 3", sub: "RCC frame", start: 34, end: 62, progress: 0.82, critical: true, after: ["m1"] },
  { id: "a4", label: "Slabs, 1 to 3", sub: "Shuttering, pour", start: 44, end: 78, progress: 0.46, critical: true, after: ["a3"] },
  { id: "a5", label: "Blockwork, G and 1", sub: "Masonry", start: 58, end: 86, progress: 0.2, after: ["a3"] },
  { id: "a6", label: "MEP first fix", sub: "Plumbing, conduits", start: 70, end: 100, progress: 0, color: CHART[5], after: ["a5"] },
  { id: "m2", label: "Roof slab cast", start: 104, end: 104, milestone: true, after: ["a4"] },
];

const S_LABELS = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
const S_PLAN = [0, 4, 11, 22, 36, 51, 66, 80, 92, 100];
const S_ACT = [0, 3, 9, 18, 30];

const CASH_LABELS = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const CASH_IN = [42e5, 58e5, 51e5, 76e5, 64e5, 88e5, 72e5, 95e5];
const CASH_OUT = [38e5, 49e5, 62e5, 58e5, 71e5, 66e5, 80e5, 74e5];

const BUDGET = [
  { label: "Civil and structure", budget: 1.42e7, actual: 1.21e7, committed: 1.33e7 },
  { label: "Steel", budget: 6.8e6, actual: 7.4e6 },
  { label: "Electrical", budget: 3.2e6, actual: 1.1e6, committed: 2.4e6 },
  { label: "Plumbing", budget: 2.1e6, actual: 0.8e6, committed: 1.2e6 },
  { label: "Finishes", budget: 5.6e6, actual: 0.4e6, committed: 1.6e6 },
];

const COST_KEYS = [
  { label: "Material", color: CHART[0] },
  { label: "Labour", color: CHART[1] },
  { label: "Subcontract", color: CHART[2] },
  { label: "Equipment", color: CHART[4] },
];
const COST_ROWS = [
  { label: "Lakeview Residency", sub: "G + 12, Kakkanad", values: [2.1e7, 0.9e7, 1.2e7, 0.3e7] },
  { label: "Sample Tech Park B", sub: "Commercial, Edappally", values: [1.6e7, 0.7e7, 0.9e7, 0.25e7] },
  { label: "Palm Grove Villa", sub: "4,800 sq ft, Vyttila", values: [0.42e7, 0.21e7, 0.12e7, 0.04e7] },
  { label: "Harbour Cafe fit-out", sub: "Interior, Marine Drive", values: [0.18e7, 0.09e7, 0.16e7, 0.01e7] },
];

const PACKAGES = [
  { label: "Civil and structure", value: 1.42e7 },
  { label: "Steel", value: 6.8e6 },
  { label: "Finishes", value: 5.6e6 },
  { label: "Electrical", value: 3.2e6 },
  { label: "Plumbing", value: 2.1e6 },
  { label: "Facade glazing", value: 1.6e6 },
];

type Po = { id: string; vendor: string; item: string; project: string; amount: number; status: [Tone, string]; due?: string };
const POS: Po[] = [
  { id: "PO-2041", vendor: "Sample Steels", item: "TMT bars, Fe 550D, 18 t", project: "Lakeview Residency", amount: 1206000, status: ["green", "Delivered"], due: "9 Oct" },
  { id: "PO-2042", vendor: "Sample Cements", item: "OPC 53, 600 bags", project: "Sample Tech Park B", amount: 252000, status: ["blue", "In transit"], due: "12 Oct" },
  { id: "PO-2043", vendor: "Sample Readymix", item: "M25 concrete, 42 cu m", project: "Lakeview Residency", amount: 231000, status: ["amber", "Awaiting approval"] },
  { id: "PO-2044", vendor: "Sample Electricals", item: "FR wires, 90 coils", project: "Palm Grove Villa", amount: 148500, status: ["orange", "Part delivered"], due: "14 Oct" },
  { id: "PO-2045", vendor: "Sample Blocks", item: "AAC blocks, 6 in, 3,200", project: "Lakeview Residency", amount: 172800, status: ["red", "Late by 3 days"], due: "8 Oct" },
];

const PO_COLS: Column<Po>[] = [
  { key: "id", label: "PO", w: 92, cell: (r) => <b style={{ fontWeight: 600 }}>{r.id}</b> },
  { key: "vendor", label: "Vendor and item", cell: (r) => <Cell main={r.vendor} sub={r.item} /> },
  { key: "project", label: "Project", w: 178, cell: (r) => r.project },
  { key: "amount", label: "Amount", w: 112, align: "right", cell: (r) => <b style={{ fontWeight: 600 }}>{inr(r.amount)}</b> },
  { key: "status", label: "Status", w: 160, cell: (r) => <Chip tone={r.status[0]}>{r.status[1]}</Chip> },
  { key: "due", label: "Delivery", w: 84, align: "right", cell: (r) => r.due ?? <Dash /> },
];

/* ———————————————— layout helpers (design pixels) ———————————————— */

const col = (gap = 12, extra?: CSSProperties): CSSProperties => ({ display: "flex", flexDirection: "column", gap: u(gap), minWidth: 0, ...extra });
const row = (gap = 8, extra?: CSSProperties): CSSProperties => ({ display: "flex", alignItems: "center", flexWrap: "wrap", gap: u(gap), minWidth: 0, ...extra });
const grid = (cols: string, gap = 16, extra?: CSSProperties): CSSProperties => ({ display: "grid", gridTemplateColumns: cols, gap: u(gap), minWidth: 0, ...extra });
const small: CSSProperties = { fontSize: u(11.5), color: "var(--ink-2)" };
const caption: CSSProperties = { fontSize: u(10.5), fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-3)" };

/** A board: a light canvas 1280 design pixels wide that scales to its box */
function Board({ title, sub, children, label }: { title: string; sub: string; children: ReactNode; label: string }) {
  return (
    <div style={{ containerType: "inline-size", borderRadius: 18, overflow: "hidden" }}>
      <ScreenRoot board label={label}>
        <div style={col(24, { padding: u(32) })}>
          <div style={row(12, { justifyContent: "space-between", flexWrap: "nowrap" })}>
            <div style={col(3)}>
              <h2 style={{ fontSize: u(22), fontWeight: 600, letterSpacing: "-0.02em" }}>{title}</h2>
              <p style={small}>{sub}</p>
            </div>
            <SampleBadge />
          </div>
          {children}
        </div>
      </ScreenRoot>
    </div>
  );
}

function Group({ title, children, style }: { title: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={col(10, style)}>
      <p style={caption}>{title}</p>
      {children}
    </div>
  );
}

/* ———————————————— the dummy screens ———————————————— */

function TodayScreen() {
  return (
    <AppShell active="today" badges={{ leads: 4, procurement: 3, quality: 18 }}>
      <TopBar kicker="Sunday 11 Oct · Good morning, Arjun" title="Today across 4 sites" />
      <Page>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gridTemplateRows: `${u(118)} minmax(0, 1fr) minmax(0, 1fr)`, gap: u(16), height: "100%" }}>
          <StatTile label="Billed this month" value={inrShort(1.24e7)} icon={IndianRupee} delta={{ value: "12%", dir: "up" }} sub="vs Sep" />
          <StatTile label="On site today" value="214" unit="of 240" icon={HardHat} spark={<Spark values={[188, 196, 205, 199, 210, 214]} w={70} h={24} title="Attendance, six days" dot />} />
          <StatTile tone="night" label="Behind plan" value="2" unit="projects" icon={CircleAlert} sub="Lakeview by 6 days" />
          <StatTile tone="amber" label="Waiting on you" value="7" unit="approvals" icon={ClipboardCheck} sub="3 POs, 2 bills, 2 changes" />
          <Card title="Lakeview Residency" sub="Superstructure · 34% done, plan 40%" style={{ gridColumn: "span 3" }} action={<Segmented small label="Range" value="w" items={[{ id: "w", label: "12 weeks" }, { id: "a", label: "All" }]} />}>
            <Gantt rows={GANTT.slice(5, 10).map((r) => ({ ...r, sub: undefined }))} days={112} today={69} w={720} rowH={26} labelW={150} startDate="2026-08-03" tickEvery={14} title="Lakeview Residency schedule, sample" />
          </Card>
          <Card title="North tower" sub="Camera 2 · live" pad>
            <CameraFeed name="CAM 02" seed={0} progress={0.52} small project="Lakeview" time="10:42" />
            <div style={row(6, { marginTop: u(10), justifyContent: "space-between" })}>
              <span style={small}>4 cameras · 1 offline</span>
              <Chip tone="green" small>
                Live
              </Chip>
            </div>
          </Card>
          <Card title="Progress, planned against actual" sub="All projects, cumulative" style={{ gridColumn: "span 2" }} action={<Legend items={[{ label: "Actual", color: CHART[0], kind: "line" }, { label: "Plan", color: "#5B6270", kind: "dash" }]} />}>
            <SCurve labels={S_LABELS} planned={S_PLAN} actual={S_ACT} w={468} h={186} title="S-curve, sample" />
          </Card>
          <Card title="Waiting on you" sub="7 approvals" style={{ gridColumn: "span 2" }} pad={false} action={<Btn small kind="ghost" iconRight={ArrowRight}>All</Btn>}>
            <div style={{ padding: `0 ${u(8)}` }}>
              <Table
                dense
                label="Approvals, sample"
                rowKey={(r) => r[0]}
                active="PO-2043"
                rows={[
                  ["PO-2043", "M25 concrete, 42 cu m", 231000, "amber", "PO"],
                  ["RA-07", "Sample Builders, RA bill 7", 1840000, "blue", "Bill"],
                  ["VO-12", "Extra balcony grills", 86000, "orange", "Change"],
                  ["PO-2046", "Plywood, 18 mm, 120 sheets", 104400, "amber", "PO"],
                ] as const}
                cols={[
                  { key: "a", label: "Item", cell: (r) => <Cell main={r[1]} sub={r[0]} /> },
                  { key: "t", label: "Type", w: 100, cell: (r) => <Chip small tone={r[3]}>{r[4]}</Chip> },
                  { key: "v", label: "Amount", w: 104, align: "right", cell: (r) => <b style={{ fontWeight: 600 }}>{inr(r[2])}</b> },
                  { key: "x", label: "", w: 88, align: "right", cell: () => <Btn small kind="primary">Approve</Btn> },
                ]}
              />
            </div>
          </Card>
        </div>
      </Page>
    </AppShell>
  );
}

function BoardsScreen() {
  return (
    <AppShell active="boards">
      <TopBar kicker="Lakeview Residency · Tower A" title="Work board" actions={<Segmented label="View" value="board" items={[{ id: "list", label: "List", icon: List }, { id: "board", label: "Board", icon: SquareKanban }, { id: "gantt", label: "Gantt", icon: GanttChart }]} />} search={null} />
      <Page>
        <div style={grid("repeat(4, minmax(0, 1fr))", 14, { height: "100%", alignItems: "start" })}>
          <KanbanColumn title="To do" count={6} tone="slate" total="12 days">
            <KanbanCard code="TK-311" title="Shuttering, 4th floor slab" sub="Grid A1 to C4" chip={<Chip small tone="slate">Planned</Chip>} people={<AvatarStack names={PEOPLE.slice(4, 7)} size={22} />} meta={<Meta icon={CalendarDays}>14 Oct</Meta>} />
            <KanbanCard code="TK-318" title="Conduits in 3rd floor slab" chip={<Chip small tone="blue">MEP</Chip>} people={<AvatarStack names={PEOPLE.slice(8, 9)} size={22} />} meta={<Meta icon={CalendarDays}>15 Oct</Meta>} />
          </KanbanColumn>
          <KanbanColumn title="In progress" count={4} tone="blue" total="62%">
            <KanbanCard code="TK-305" title="Columns, 3rd floor" sub="12 of 16 cast" progress={0.75} flag="blue" people={<AvatarStack names={PEOPLE.slice(2, 6)} size={22} max={3} />} meta={<Meta icon={CalendarDays}>12 Oct</Meta>} />
            <KanbanCard code="TK-309" title="Blockwork, 1st floor" progress={0.4} lift people={<AvatarStack names={PEOPLE.slice(6, 8)} size={22} />} meta={<Meta icon={CalendarDays}>18 Oct</Meta>} />
          </KanbanColumn>
          <KanbanColumn title="Inspection" count={2} tone="amber" drop>
            <KanbanCard code="TK-301" title="3rd floor slab, rebar check" sub="Before the pour on Tue" chip={<Chip small tone="amber">Due today</Chip>} flag="amber" people={<AvatarStack names={PEOPLE.slice(3, 4)} size={22} />} meta={<Meta icon={Camera}>6 photos</Meta>} />
          </KanbanColumn>
          <KanbanColumn title="Done" count={21} tone="green">
            <KanbanCard code="TK-296" title="2nd floor slab cast" chip={<Chip small tone="green">Passed</Chip>} thumb={<CameraFeed name="CAM 02" seed={2} progress={0.85} live={false} sample={false} small />} meta={<Meta icon={CheckCircle2}>8 Oct</Meta>} />
          </KanbanColumn>
        </div>
      </Page>
    </AppShell>
  );
}

function SiteTabletScreen() {
  return (
    <AppShell active="siteReports" compact>
      <TopBar kicker="Lakeview Residency · Sun 11 Oct" title="Daily site report" search={null} newLabel="Submit" />
      <Page>
        <div style={grid("minmax(0, 1.25fr) minmax(0, 1fr)", 16, { height: "100%" })}>
          <Card title="Today on site" sub="Weather clear, 31°C · Work 8:00 am to 6:00 pm">
            <TimelineRow time="8:05 am" tone="green" icon={Users} title="Attendance marked" sub="58 workers, 6 subcontractor crews" right={<Chip small tone="green">58 of 62</Chip>} />
            <TimelineRow time="9:30 am" tone="blue" icon={Truck} title="Concrete arrived, 42 cu m" sub="7 trucks of M25, slump checked" />
            <TimelineRow time="11:10 am" tone="amber" icon={ClipboardCheck} title="Rebar inspection, 3rd floor" sub="2 snags raised, fixed by 1:00 pm" right={<Chip small tone="amber">2 snags</Chip>} />
            <TimelineRow time="2:40 pm" tone="red" icon={CircleAlert} title="Hoist stopped for 40 min" sub="Power trip; the generator took over" />
            <TimelineRow time="5:45 pm" tone="slate" icon={Camera} title="Slab pour finished" sub="12 photos and a time-lapse saved" last />
            <hr className={kitStyles.divider} style={{ margin: `${u(4)} 0 ${u(8)}` }} />
            <Table
              dense
              label="Crews on site, sample"
              rowKey={(r) => r[0]}
              rows={[
                ["Sample Formwork Co", "Shuttering", 18, "green"],
                ["Sample Rebar Works", "Steel fixing", 14, "green"],
                ["Own crew", "Concrete", 22, "amber"],
              ] as const}
              cols={[
                { key: "c", label: "Crew", cell: (r) => <Cell main={r[0]} /> },
                { key: "t", label: "Trade", w: 120, cell: (r) => r[1] },
                { key: "n", label: "People", w: 70, align: "right", cell: (r) => <b style={{ fontWeight: 600 }}>{r[2]}</b> },
                { key: "s", label: "In by 8", w: 90, align: "right", cell: (r) => <Chip small tone={r[3]}>{r[3] === "green" ? "On time" : "4 late"}</Chip> },
              ]}
            />
          </Card>
          <div style={col(16, { minHeight: 0 })}>
            <Card title="Cameras" sub="2 of 4 shown" pad>
              <div style={grid("1fr 1fr", 10)}>
                <CameraFeed name="CAM 01" seed={1} progress={0.6} small />
                <CameraFeed name="CAM 03" seed={2} progress={0.62} small />
              </div>
            </Card>
            <Card title="Materials used" sub="Against today's plan">
              <div style={col(12)}>
                <Progress label="Cement, bags" right="182 of 200" value={0.91} />
                <Progress label="Steel, t" right="6.2 of 5.5" value={1} tone="red" />
                <Progress label="Sand, cu m" right="14 of 22" value={0.64} tone="green" />
              </div>
            </Card>
          </div>
        </div>
      </Page>
    </AppShell>
  );
}

function PhoneApp() {
  return (
    <PhoneShell
      tabs={
        <PhoneTabs
          value="today"
          items={[
            { id: "today", label: "Today", icon: House },
            { id: "report", label: "Report", icon: ClipboardList },
            { id: "camera", label: "Cameras", icon: Camera },
            { id: "me", label: "Me", icon: UserRound },
          ]}
        />
      }
    >
      <div style={col(12, { padding: `${u(4)} ${u(16)} ${u(16)}` })}>
        <div style={col(2)}>
          <p style={small}>Sun 11 Oct · Lakeview Residency</p>
          <p style={{ fontSize: u(22), fontWeight: 600, letterSpacing: "-0.02em" }}>Good morning, Faisal</p>
        </div>
        <Card tone="night" title="3rd floor slab" sub="Pour today, 9:30 am">
          <Progress value={0.46} tone="amber" h={6} />
          <div style={row(6, { marginTop: u(10), justifyContent: "space-between" })}>
            <span style={{ fontSize: u(11.5), color: "#AEB8C8" }}>46% of 42 cu m</span>
            <Chip small tone="amber">
              In progress
            </Chip>
          </div>
        </Card>
        <CameraFeed name="CAM 02 · North" seed={4} progress={0.5} project="Lakeview" time="10:42" small />
        <div style={grid("1fr 1fr", 10)}>
          <StatTile label="On site" value="58" unit="of 62" />
          <StatTile label="Snags open" value="4" tone="redTint" />
        </div>
        <Card title="Next" pad>
          <TimelineRow tone="blue" icon={Truck} title="Steel delivery" sub="18 t, gate 2, 12:30 pm" />
          <TimelineRow tone="amber" icon={ClipboardCheck} title="Cube test samples" sub="6 cubes from today's pour" last />
        </Card>
      </div>
    </PhoneShell>
  );
}

/* ———————————————— boards ———————————————— */

const SWATCHES: { name: string; hex: string; use: string; text?: string; ratio?: string; dark?: boolean }[] = [
  { name: "ink", hex: "#15181E", use: "Text, icons", dark: true },
  { name: "ink-2", hex: "#4B5260", use: "Secondary text", dark: true },
  { name: "ink-3", hex: "#5B6270", use: "Labels, axes", dark: true },
  { name: "paper", hex: "#F6F5F2", use: "App ground" },
  { name: "card", hex: "#FFFFFF", use: "Cards" },
  { name: "line", hex: "#E7E4DE", use: "Hairlines" },
  { name: "line-2", hex: "#DAD6CE", use: "Control edges" },
];
const BRAND: { name: string; hex: string; on: string; onLabel: string; ratio: string }[] = [
  { name: "blueprint", hex: "#2457D6", on: "#FFFFFF", onLabel: "White text", ratio: "6.16" },
  { name: "amber", hex: "#FFB81C", on: "#15181E", onLabel: "Ink text only", ratio: "10.26" },
  { name: "night", hex: "#0E1726", on: "#FFFFFF", onLabel: "White · rail #AEB8C8 8.97", ratio: "17.96" },
];
const TINTS = [
  { name: "amber-t", hex: "#FFF3D6" },
  { name: "blue-t", hex: "#E6EEFC" },
  { name: "green-t", hex: "#E3F4EA" },
  { name: "red-t", hex: "#FDE8E6" },
  { name: "slate-t", hex: "#EEF0F3" },
  { name: "orange-t", hex: "#FFEADB" },
];
const CHIP_PAIRS: [Tone, string, string][] = [
  ["amber", "Pending approval", "6.72"],
  ["blue", "In progress", "6.30"],
  ["green", "Approved", "5.97"],
  ["red", "Overdue", "6.14"],
  ["slate", "Draft", "6.88"],
  ["orange", "On hold", "5.38"],
];

function Swatch({ name, hex, use, border }: { name: string; hex: string; use: string; border?: boolean }) {
  return (
    <div style={col(8)}>
      <span style={{ height: u(56), borderRadius: u(12), background: hex, boxShadow: border ? `inset 0 0 0 ${u(1)} var(--line-2)` : undefined }} />
      <div style={col(1)}>
        <span style={{ fontSize: u(12), fontWeight: 600 }}>{name}</span>
        <span style={{ fontSize: u(11), color: "var(--ink-3)" }}>
          {hex} · {use}
        </span>
      </div>
    </div>
  );
}

function TokensBoard() {
  return (
    <Board title="Tokens" sub="Colour, type, radii, depth. Every text pair here is measured and passes WCAG AA" label="Construction kit: tokens">
      <div style={grid("repeat(7, minmax(0, 1fr))", 14)}>
        {SWATCHES.map((s) => (
          <Swatch key={s.name} {...s} border={s.hex === "#FFFFFF" || s.hex === "#F6F5F2"} />
        ))}
      </div>
      <div style={grid("repeat(3, minmax(0, 1fr))", 14)}>
        {BRAND.map((b) => (
          <div key={b.name} style={{ ...col(18), padding: u(18), borderRadius: u(20), background: b.hex, color: b.on }}>
            <div style={row(8, { justifyContent: "space-between" })}>
              <span style={{ fontSize: u(15), fontWeight: 600 }}>{b.name}</span>
              <span style={{ fontSize: u(12), fontWeight: 600 }}>{b.hex}</span>
            </div>
            <div style={row(8, { justifyContent: "space-between" })}>
              <span style={{ fontSize: u(12) }}>{b.onLabel}</span>
              <span style={{ fontSize: u(26), fontWeight: 600, letterSpacing: "-0.03em" }}>{b.ratio}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={grid("1.2fr 1fr", 24)}>
        <Group title="Tints">
          <div style={grid("repeat(6, minmax(0, 1fr))", 10)}>
            {TINTS.map((t) => (
              <Swatch key={t.name} name={t.name} hex={t.hex} use="ground" />
            ))}
          </div>
        </Group>
        <Group title="Chart colours (4.5 or more on white and paper)">
          <div style={grid("repeat(6, minmax(0, 1fr))", 10)}>
            {CHART.map((c, i) => (
              <Swatch key={c} name={`c${i + 1}`} hex={c} use={["blue", "ochre", "green", "red", "violet", "teal"][i]} />
            ))}
          </div>
        </Group>
      </div>
      <div style={grid("1.2fr 1fr", 24)}>
        <Group title="Status chips (ink on tint)">
          <div style={grid("repeat(3, minmax(0, 1fr))", 10)}>
            {CHIP_PAIRS.map(([t, l, r]) => (
              <div key={t} style={row(8, { justifyContent: "space-between", padding: `${u(10)} ${u(12)}`, borderRadius: u(12), background: "var(--card)", boxShadow: `inset 0 0 0 ${u(1)} var(--line)` })}>
                <Chip tone={t}>{l}</Chip>
                <span style={{ fontSize: u(11), color: "var(--ink-3)" }}>{r}</span>
              </div>
            ))}
          </div>
        </Group>
        <Group title="Type: Poppins">
          <div style={col(6)}>
            <span style={{ fontSize: u(28), fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.1 }}>₹1.24 Cr · 34.5 L</span>
            <span style={{ fontSize: u(22), fontWeight: 600, letterSpacing: "-0.02em" }}>Page title 22 / 600</span>
            <span style={{ fontSize: u(14), fontWeight: 600 }}>Card title 14 / 600</span>
            <span style={{ fontSize: u(13) }}>Body 13 / 400 · tabular figures 1,24,500</span>
            <span style={small}>Secondary 11.5 · labels 10.5 and up, never smaller</span>
          </div>
        </Group>
      </div>
      <Group title="Radii, depth and the blueprint grid">
        <div style={grid("repeat(5, minmax(0, 1fr))", 14)}>
          {[
            ["Card 20", 20, "var(--shadow)"],
            ["Tile 14", 14, "var(--shadow)"],
            ["Control 10", 10, `inset 0 0 0 ${u(1)} var(--line-2)`],
            ["Lifted", 14, "var(--shadow-lift)"],
          ].map(([l, r, s]) => (
            <div key={l as string} style={{ height: u(84), borderRadius: u(r as number), background: "var(--card)", boxShadow: s as string, display: "grid", placeItems: "center", fontSize: u(12), fontWeight: 600 }}>
              {l}
            </div>
          ))}
          <Card grid tone="white" pad style={{ height: u(84), justifyContent: "center", alignItems: "center", fontSize: u(12), fontWeight: 600 }}>
            Grid, 24 units
          </Card>
        </div>
      </Group>
    </Board>
  );
}

function AtomsBoard() {
  return (
    <Board title="Atoms" sub="Chips, buttons, tabs, segmented controls, toggles, fields, progress, tiles" label="Construction kit: atoms">
      <div style={grid("1fr 1fr", 20)}>
        <Card title="Chips" sub="Six tones; small, outlined and with an icon">
          <div style={col(12)}>
            <div style={row(8)}>
              {CHIP_PAIRS.map(([t, l]) => (
                <Chip key={t} tone={t}>
                  {l}
                </Chip>
              ))}
            </div>
            <div style={row(8)}>
              <Chip small tone="blue">
                RCC
              </Chip>
              <Chip small tone="green">
                Passed
              </Chip>
              <Chip small tone="red">
                2 snags
              </Chip>
              <Chip line dot={false} icon={MapPin}>
                Kakkanad
              </Chip>
              <Chip line tone="slate">
                G + 12
              </Chip>
              <Chip tone="amber" icon={HardHat}>
                Site visit
              </Chip>
              <Count n={12} />
              <Count n={3} on />
            </div>
          </div>
        </Card>
        <Card title="Buttons" sub="Primary is blueprint with white; amber always takes ink">
          <div style={col(12)}>
            <div style={row(8)}>
              <Btn kind="primary" icon={FileText}>
                Create estimate
              </Btn>
              <Btn kind="amber" icon={IndianRupee}>
                Raise RA bill
              </Btn>
              <Btn kind="dark" icon={Send}>
                Send to client
              </Btn>
              <Btn kind="ghost" icon={Download}>
                Export
              </Btn>
            </div>
            <div style={row(8)}>
              <Btn small kind="primary">
                Approve
              </Btn>
              <Btn small kind="soft" icon={Filter}>
                Filter
              </Btn>
              <Btn small kind="danger">
                Reject
              </Btn>
              <Btn small kind="ghost" iconRight={ArrowRight}>
                Open
              </Btn>
              <IconBtn icon={MoreHorizontal} label="More" />
              <IconBtn icon={Download} label="Download" kind="ghost" />
              <IconBtn icon={Camera} label="Cameras" kind="dark" />
            </div>
          </div>
        </Card>
        <Card title="Tabs and segmented controls">
          <div style={col(16)}>
            <Tabs label="Project" value="schedule" items={[{ id: "overview", label: "Overview" }, { id: "schedule", label: "Schedule", count: 42 }, { id: "budget", label: "Budget" }, { id: "docs", label: "Documents", count: 8 }, { id: "photos", label: "Photos" }]} />
            <div style={row(12)}>
              <Segmented label="Range" value="week" items={[{ id: "day", label: "Day" }, { id: "week", label: "Week" }, { id: "month", label: "Month" }]} />
              <Segmented small label="View" value="board" items={[{ id: "list", label: "List", icon: List }, { id: "board", label: "Board", icon: LayoutGrid }, { id: "gantt", label: "Gantt", icon: GanttChart, count: 3 }]} />
            </div>
          </div>
        </Card>
        <Card title="Toggles, checks and fields">
          <div style={col(14)}>
            <div style={row(18)}>
              <span style={row(8)}>
                <Switch on label="Daily report on WhatsApp" /> <span style={small}>Daily report on WhatsApp</span>
              </span>
              <span style={row(8)}>
                <Switch on={false} label="Auto-approve under ₹25,000" /> <span style={small}>Auto-approve</span>
              </span>
              <span style={row(8)}>
                <Check on label="Rebar spacing" /> <span style={small}>Rebar spacing</span>
              </span>
              <span style={row(8)}>
                <Check on={false} label="Cover blocks" /> <span style={small}>Cover blocks</span>
              </span>
            </div>
            <div style={grid("repeat(3, minmax(0, 1fr))", 12)}>
              <Field label="Project" value="Lakeview Residency" icon={Building2} />
              <Field label="Rate" value="2,850" suffix="per sq ft" focus />
              <Field label="Vendor" placeholder="Search vendors" icon={Package} />
            </div>
          </div>
        </Card>
      </div>
      <div style={grid("repeat(4, minmax(0, 1fr))", 16)}>
        <StatTile label="Contract value" value={inrShort(4.86e7)} icon={IndianRupee} delta={{ value: "4.2%", dir: "up" }} sub="variations" />
        <StatTile tone="night" label="Cash in hand" value={inrShort(38.4e5)} icon={IndianRupee} delta={{ value: "9%", dir: "down" }} sub="since Mon" />
        <StatTile tone="amber" label="Snags open" value="18" icon={ClipboardCheck} sub="6 due this week" />
        <StatTile tone="blueTint" label="Built area" value="1,24,500" unit="sq ft" icon={Building2} sub={areaBoth(124500).split(" (")[1].replace(")", "")} />
      </div>
      <div style={grid("1fr 1fr 1fr", 20)}>
        <Card title="Progress" sub="The ink tick is the plan">
          <div style={col(14)}>
            <Progress label="Structure" right="62%" value={0.62} mark={0.7} />
            <Progress label="Blockwork" right="38%" value={0.38} tone="amber" mark={0.3} />
            <Progress label="Steel used" right="108%" value={1} tone="red" />
            <Progress value={0.84} tone="green" showValue />
          </div>
        </Card>
        <Card title="People and figures">
          <div style={col(14)}>
            <div style={row(12)}>
              <AvatarStack names={PEOPLE} max={5} size={30} />
              <Delta value="3.1%" dir="down" good />
              <Delta value="6 days" dir="up" good={false} />
            </div>
            <div style={grid("1fr 1fr", 12)}>
              <Stat label="Rate" value={perSqft(2850).replace(" per sq ft", "")} unit="per sq ft" />
              <Stat label="Area" value={area(4800)} />
            </div>
            <span style={small}>
              {money(12.5, "KWD")} · {money(4250, "AED")} · {signedPct(-3.14)} · {percent(0.625, 1)}
            </span>
          </div>
        </Card>
        <Card title="Keys, badges, toast">
          <div style={col(14)}>
            <Legend items={[{ label: "Actual", color: CHART[0], kind: "line" }, { label: "Plan", color: "#5B6270", kind: "dash" }, { label: "Milestone", color: "#FFB81C", kind: "diamond" }, { label: "Steel", color: CHART[1], value: "₹74 L" }]} />
            <div style={row(8)}>
              <SampleBadge />
              <span style={{ padding: u(6), borderRadius: u(10), background: "var(--night)" }}>
                <SampleBadge light />
              </span>
              <span style={row(6)}>
                <span style={small}>Empty cell</span>
                <Dash />
              </span>
            </div>
            <Toast inline>
              <CheckCircle2 aria-hidden /> PO-2043 approved and sent
            </Toast>
          </div>
        </Card>
      </div>
    </Board>
  );
}

function DataBoard() {
  return (
    <Board title="Tables, boards, timelines, WhatsApp" sub="The data-heavy parts: dense where the data is, quiet everywhere else" label="Construction kit: data">
      <Card title="Purchase orders" sub="5 this week · 1 late" pad={false} action={<Btn small kind="ghost" icon={Download}>Export</Btn>}>
        <div style={{ padding: `0 ${u(10)} ${u(8)}` }}>
          <Table label="Purchase orders, sample" cols={PO_COLS} rows={POS} rowKey={(r) => r.id} active="PO-2043" />
        </div>
      </Card>
      <div style={grid("repeat(4, minmax(0, 1fr))", 14, { alignItems: "start" })}>
        <KanbanColumn title="Site visit" count={3} tone="slate" total={inrShort(2.1e7)}>
          <KanbanCard code="LD-118" title="Villa, 3,200 sq ft" sub="Thrissur road · referral" chip={<Chip small tone="slate">New</Chip>} people={<Avatar name="Rahul Varma" size={22} />} value={inrShort(96e5)} />
          <KanbanCard code="LD-121" title="Clinic interiors" sub="Kadavanthra" chip={<Chip small tone="orange">Call back</Chip>} flag="orange" people={<Avatar name="Meera Iyer" size={22} />} value={inrShort(24e5)} />
        </KanbanColumn>
        <KanbanColumn title="Estimate sent" count={2} tone="blue" total={inrShort(3.4e7)}>
          <KanbanCard code="LD-109" title="G + 4 apartments" sub="Estimate v2 · opened 3 times" thumb={<ProjectThumb kind="tower" w={250} h={96} radius={9} />} people={<Avatar name="Sreeja Nair" size={22} />} value={inrShort(2.9e7)} />
        </KanbanColumn>
        <KanbanColumn title="Negotiation" count={1} tone="amber" total={inrShort(1.1e7)}>
          <KanbanCard code="LD-097" title="Office fit-out, 2 floors" sub="Revised rate asked" chip={<Chip small tone="amber">Due Tue</Chip>} flag="amber" progress={0.7} people={<AvatarStack names={["Deepa Thomas", "Arjun Menon"]} size={22} />} value={inrShort(1.1e7)} />
        </KanbanColumn>
        <KanbanColumn title="Won" count={1} tone="green" drop>
          <KanbanCard code="LD-102" title="Harbour Cafe fit-out" chip={<Chip small tone="green">Signed</Chip>} lift people={<Avatar name="Arjun Menon" size={22} />} value={inrShort(43e5)} />
        </KanbanColumn>
      </div>
      <div style={grid("minmax(0, 0.9fr) minmax(0, 1fr) minmax(0, 1fr)", 20, { alignItems: "start" })}>
        <Card title="Site log" sub="Lakeview · today">
          <TimelineRow time="8:05 am" tone="green" icon={Users} title="58 on site" sub="6 crews, 4 trades" right={<Chip small tone="green">58 of 62</Chip>} />
          <TimelineRow time="9:30 am" tone="blue" icon={Truck} title="Concrete arrived" sub="42 cu m of M25, 7 trucks" />
          <TimelineRow time="11:10 am" tone="amber" icon={ClipboardCheck} title="Rebar inspection" sub="2 snags raised, fixed by 1:00 pm" />
          <TimelineRow time="2:40 pm" tone="red" icon={CircleAlert} title="Hoist stopped" sub="40 min, a power trip" />
          <TimelineRow time="5:45 pm" tone="slate" icon={Camera} title="Pour finished" sub="12 photos saved" last />
        </Card>
        <WhatsAppThread name="Lakeview Residency updates" sub="To the client · WhatsApp preview" day="Today">
          <WhatsAppBubble dir="out" time="6:02 pm" status="read" attach={{ name: "Site report, 11 Oct.pdf", meta: "4 pages · 1.2 MB" }}>
            Good evening Mr. Thomas. The 3rd floor slab was cast today; 46% of the structure is done.
          </WhatsAppBubble>
          <WhatsAppBubble dir="in" time="6:10 pm" from="Joseph Thomas">
            Thanks. Can I visit on Saturday?
          </WhatsAppBubble>
          <WhatsAppBubble dir="out" time="6:11 pm" status="delivered" buttons={["Sat 10 am", "Sat 3 pm"]}>
            Of course. Pick a time:
          </WhatsAppBubble>
        </WhatsAppThread>
        <WhatsAppThread name="Sample Readymix" sub="To a supplier · WhatsApp preview" day="Today">
          <WhatsAppBubble dir="out" time="9:12 am" status="read" attach={{ name: "PO-2043.pdf", meta: "1 page · 84 KB" }} buttons={["Accept PO", "Call me"]}>
            PO-2043: M25 concrete, 42 cu m, for Lakeview Residency on Tue 13 Oct, 7:00 am. Total {inr(231000)}.
          </WhatsAppBubble>
          <WhatsAppBubble dir="in" time="9:20 am" from="Sample Readymix">
            Accepted. 7 trucks from 6:30 am.
          </WhatsAppBubble>
        </WhatsAppThread>
      </div>
    </Board>
  );
}

function ChartsBoard() {
  return (
    <Board title="Charts" sub="Plain SVG, deterministic, labels 10.5 design px and up" label="Construction kit: charts">
      <Card
        grid
        title="Lakeview Residency, schedule"
        sub="Gantt: the done part solid, the critical path red, milestones as diamonds, finish-to-start links"
        action={<Legend items={[{ label: "Done", color: CHART[0] }, { label: "Critical", color: CHART[3] }, { label: "Milestone", color: "#FFB81C", kind: "diamond" }, { label: "Today", color: "#15181E", kind: "dash" }]} />}
      >
        <Gantt rows={GANTT} days={112} today={69} w={1180} startDate="2026-08-03" title="Lakeview Residency schedule, sample" ring="a4" />
      </Card>
      <div style={grid("1fr 1fr", 20)}>
        <Card title="S-curve" sub="Cumulative progress, planned against actual" action={<Legend items={[{ label: "Actual", color: CHART[0], kind: "line" }, { label: "Plan", color: "#5B6270", kind: "dash" }]} />}>
          <SCurve labels={S_LABELS} planned={S_PLAN} actual={S_ACT} w={570} h={230} title="S-curve, sample" />
        </Card>
        <Card title="Cash flow" sub="In above the line, out below, the net in ink" action={<Legend items={[{ label: "In", color: CHART[2] }, { label: "Out", color: CHART[3] }, { label: "Net", color: "#15181E", kind: "line" }]} />}>
          <CashFlow labels={CASH_LABELS} inflow={CASH_IN} outflow={CASH_OUT} today={5} w={570} h={230} fmt={inrAxis} title="Cash flow, sample" />
        </Card>
        <Card title="Budget against actual" sub="By package · the ink tick is the budget" action={<Legend items={[{ label: "Actual", color: CHART[0] }, { label: "Committed", color: "#BFD0F2" }, { label: "Over", color: CHART[3] }]} />}>
          <BudgetBars rows={BUDGET} w={570} labelW={150} fmt={(n) => inrShort(n)} title="Budget against actual, sample" />
        </Card>
        <Card title="Cost by type" sub="Per project, to date" action={<Legend items={COST_KEYS} />}>
          <StackedHBars rows={COST_ROWS} keys={COST_KEYS} w={570} rowH={44} labelW={150} fmt={(n) => inrShort(n)} title="Cost by type, sample" />
        </Card>
        <Card title="Cost breakdown, tiles" sub={`Packages · ${inrShort(PACKAGES.reduce((a, b) => a + b.value, 0))}`}>
          <CostBreakdown parts={PACKAGES} w={570} h={292} fmt={(n) => inrShort(n)} title="Cost breakdown, sample" />
        </Card>
        <div style={col(20)}>
          <Card title="Cost breakdown, bar" sub="The same packages as one bar and a key">
            <CostBreakdown mode="bar" parts={PACKAGES} w={570} fmt={(n) => inrShort(n)} title="Cost breakdown bar, sample" />
          </Card>
          <Card title="Dues by age" sub="Client bills not yet paid">
            <HBars rows={[{ label: "0 to 30 days", value: 42e5 }, { label: "31 to 60 days", value: 18e5, color: CHART[1] }, { label: "61 to 90 days", value: 9e5, color: CHART[3] }]} w={570} labelW={110} valW={64} rowH={28} fmt={(n) => inrShort(n)} title="Dues by age, sample" />
          </Card>
        </div>
      </div>
      <div style={grid("1.3fr 1fr 1fr", 20)}>
        <Card title="Billed and collected" sub="Last six months">
          <Bars labels={["May", "Jun", "Jul", "Aug", "Sep", "Oct"]} highlight={5} w={380} h={180} fmt={inrAxis} title="Billed and collected, sample" series={[{ label: "Billed", color: CHART[0], values: [62e5, 74e5, 58e5, 91e5, 84e5, 124e5] }, { label: "Collected", color: CHART[2], values: [55e5, 69e5, 61e5, 72e5, 80e5, 96e5] }]} />
        </Card>
        <Card title="Spend by trade" sub="This month">
          <div style={row(16, { flexWrap: "nowrap" })}>
            <Donut parts={PACKAGES.slice(0, 4).map((x, i) => ({ value: x.value, color: CHART[i], label: x.label }))} size={150} title="Spend by trade, sample">
              <div style={col(0, { alignItems: "center" })}>
                <span style={{ fontSize: u(20), fontWeight: 600, letterSpacing: "-0.02em" }}>₹2.98 Cr</span>
                <span style={small}>4 trades</span>
              </div>
            </Donut>
            <Legend style={{ flexDirection: "column", alignItems: "flex-start" }} items={PACKAGES.slice(0, 4).map((x, i) => ({ label: x.label, color: CHART[i] }))} />
          </div>
        </Card>
        <Card title="Labour productivity" sub="Against the target (the ink tick)">
          <div style={col(4, { alignItems: "center" })}>
            <Gauge value={82} max={100} target={90} size={200} title="Productivity 82%, sample">
              <span style={{ fontSize: u(26), fontWeight: 600, letterSpacing: "-0.03em" }}>82%</span>
            </Gauge>
            <span style={small}>Target 90%</span>
          </div>
        </Card>
      </div>
      <div style={grid("1fr 1fr 1fr 1fr", 20)}>
        <Card title="Sparklines">
          <div style={col(12)}>
            {[
              ["Attendance", [188, 196, 205, 199, 210, 214], CHART[0]],
              ["Concrete, cu m", [12, 18, 9, 24, 30, 42], CHART[5]],
              ["Snags open", [26, 24, 21, 22, 19, 18], CHART[3]],
            ].map(([l, v, c]) => (
              <div key={l as string} style={row(8, { justifyContent: "space-between", flexWrap: "nowrap" })}>
                <span style={small}>{l as string}</span>
                <Spark values={v as number[]} color={c as string} w={110} h={28} fill dot title={`${l}, sample`} />
              </div>
            ))}
          </div>
        </Card>
        <Card title="Area" sub="Stock of cement, bags">
          <Area values={[420, 380, 510, 460, 300, 260, 340, 290]} labels={["Mon", "Wed", "Fri", "Sun"]} w={250} h={120} title="Cement stock, sample" />
        </Card>
        <Card title="Steel stock" sub="Tonnes against reorder">
          <HBars rows={[{ label: "8 mm", value: 4.2, color: CHART[5] }, { label: "12 mm", value: 9.6, color: CHART[5] }, { label: "16 mm", value: 2.1, color: CHART[3] }, { label: "20 mm", value: 6.4, color: CHART[5] }]} w={250} labelW={56} valW={50} rowH={28} fmt={(n) => `${n} t`} title="Steel stock, sample" />
        </Card>
        <Card title="October" sub="Pours and inspections">
          <MiniMonth year={2026} month={9} today={11} dots={{ 2: CHART[0], 6: CHART[3], 9: CHART[0], 14: CHART[2], 20: CHART[0], 23: CHART[1] }} w={250} title="October 2026, sample" />
        </Card>
      </div>
    </Board>
  );
}

function ArtBoard() {
  return (
    <Board title="Art" sub="Geometric SVG: people as initials (never photos), projects by type, equipment" label="Construction kit: art">
      <div style={grid("1fr 1fr", 20)}>
        <Card title="People">
          <div style={col(14)}>
            <div style={row(10)}>
              {PEOPLE.map((n) => (
                <Avatar key={n} name={n} size={40} />
              ))}
            </div>
            <div style={row(12)}>
              <Avatar name="Faisal Rahman" size={48} figure hat />
              <Avatar name="Vinod Kumar" size={48} figure hat tone="blue" />
              <Avatar name="Deepa Thomas" size={48} figure tone="violet" />
              <Avatar name="Arjun Menon" size={48} ring />
              <Avatar name="Sreeja Nair" size={48} dot="#1A7A43" />
              <Avatar name="Imran Sheikh" size={48} dot="#8D99AE" />
              <AvatarStack names={PEOPLE} size={32} max={4} />
            </div>
          </div>
        </Card>
        <Card title="Equipment">
          <div style={col(14)}>
            <div style={row(18)}>
              {EQUIPMENT_KINDS.map((k) => (
                <EquipmentGlyph key={k} kind={k} size={64} title />
              ))}
            </div>
            <div style={row(12)}>
              {EQUIPMENT_KINDS.map((k) => (
                <EquipmentGlyph key={k} kind={k} size={44} tile />
              ))}
              <SampleQr size={56} />
            </div>
          </div>
        </Card>
      </div>
      <div style={grid("repeat(4, minmax(0, 1fr))", 16)}>
        {PROJECT_KINDS.map((k, i) => (
          <Card key={k} pad={false} style={{ overflow: "hidden" }}>
            <ProjectThumb kind={k} w={290} h={170} radius={0} title={`${k} project, illustration`} />
            <div style={col(4, { padding: `${u(12)} ${u(14)} ${u(14)}` })}>
              <span style={{ fontSize: u(13), fontWeight: 600 }}>{["Palm Grove Villa", "Sample Tech Park B", "Harbour Cafe fit-out", "Lakeview Residency"][i]}</span>
              <div style={row(6, { justifyContent: "space-between" })}>
                <span style={small}>{["Villa · 4,800 sq ft", "Commercial · G + 6", "Interior · 2,100 sq ft", "Residential · G + 12"][i]}</span>
                <Chip small tone={(["green", "blue", "amber", "blue"] as const)[i]}>
                  {["Finishing", "Structure", "Design", "Structure"][i]}
                </Chip>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Board>
  );
}

const CAMS = ["CAM 01 · Front", "CAM 02 · Corner", "CAM 03 · Crane", "CAM 04 · Gate", "CAM 05 · North", "CAM 06 · East", "CAM 07 · Slab", "CAM 08 · Yard", "CAM 09 · Tower"];
const SITES = ["Lakeview", "Tech Park B", "Lakeview", "Palm Grove", "Lakeview", "Tech Park B", "Lakeview", "Tech Park B", "Lakeview"];

function CamerasBoard() {
  return (
    <Board title="Site cameras" sub="CameraFeed: four angles chosen by the seed, built up by progress; the overlay is static" label="Construction kit: cameras">
      <div style={grid("repeat(3, minmax(0, 1fr))", 14)}>
        {CAMS.map((c, i) => (
          <CameraFeed key={c} name={c} seed={i} progress={[0.55, 0.42, 0.7, 0.3, 0.8, 0.62, 0.48, 0.9, 0.66][i]} project={SITES[i]} time={`11 Oct, 10:${String(30 + i).padStart(2, "0")}`} live={i === 3 ? "Offline" : true} offline={i === 3} />
        ))}
      </div>
      <Group title="Time-lapse: one seed, progress 0, 0.25, 0.5, 0.75, 1">
        <div style={grid("repeat(5, minmax(0, 1fr))", 10)}>
          {[0, 0.25, 0.5, 0.75, 1].map((pr, i) => (
            <CameraFeed key={pr} name="CAM 01" seed={0} progress={pr} live={["Day 1", "Day 60", "Day 120", "Day 180", "Day 240"][i]} small sample={i === 0} />
          ))}
        </div>
        <div style={grid("repeat(5, minmax(0, 1fr))", 10)}>
          {[0, 0.25, 0.5, 0.75, 1].map((pr, i) => (
            <CameraFeed key={pr} name="CAM 07" seed={1} progress={pr} live={["Day 1", "Day 60", "Day 120", "Day 180", "Day 240"][i]} small sample={false} />
          ))}
        </div>
        <div style={grid("repeat(5, minmax(0, 1fr))", 10)}>
          {[0.1, 0.3, 0.6, 0.8, 1].map((pr, i) => (
            <CameraFeed key={pr} name="CAM 03" seed={2} progress={pr} live={["Day 30", "Day 70", "Day 140", "Day 200", "Day 240"][i]} small sample={false} />
          ))}
        </div>
      </Group>
    </Board>
  );
}

/* ———————————————— the page ———————————————— */

const H2: CSSProperties = { fontSize: 20, fontWeight: 600, margin: "56px 0 16px", color: "#FFFFFF" };

export default function ConstructionKitPage() {
  if (process.env.VERCEL_ENV === "production") notFound();
  return (
    <div style={{ background: "#0B111C", color: "#FFFFFF", minHeight: "100vh", padding: "calc(var(--nav-h, 64px) + 40px) 16px 96px", overflowX: "hidden" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <h1 style={{ fontSize: 32, fontWeight: 600 }}>Construction kit</h1>
        <p style={{ marginTop: 8, color: "#C3CCDA", maxWidth: 760 }}>
          The foundation for the construction ERP&apos;s sample screens ({PRODUCT} is a placeholder name, set in brand.ts). Every board is a 1280 design-pixel canvas scaled to its box. Dev only; all data is made up.
        </p>

        <h2 style={H2}>Laptop and phone: the shell with a dummy Today</h2>
        <HeroComposition label="Laptop with a sample dashboard and a phone with a sample site app" laptop={<ScreenRoot label="Sample screen: Today (sample data)">{<TodayScreen />}</ScreenRoot>} phone={<ScreenRoot canvas="phone" label="Sample screen: site app (sample data)">{<PhoneApp />}</ScreenRoot>} />

        <h2 style={H2}>Tokens</h2>
        <TokensBoard />

        <h2 style={H2}>Atoms</h2>
        <AtomsBoard />

        <h2 style={H2}>Data</h2>
        <DataBoard />

        <h2 style={H2}>Charts</h2>
        <ChartsBoard />

        <h2 style={H2}>Art</h2>
        <ArtBoard />

        <h2 style={H2}>Cameras</h2>
        <CamerasBoard />

        <h2 style={H2}>Frames: browser, site tablet, phone</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <DesktopFrame title="Work board" route="/boards/lakeview">
            <ScreenRoot label="Sample screen: work board (sample data)">
              <BoardsScreen />
            </ScreenRoot>
          </DesktopFrame>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 640px", minWidth: 0 }}>
              <TabletFrame title="Daily site report" rugged>
                <ScreenRoot label="Sample screen: daily site report (sample data)">
                  <SiteTabletScreen />
                </ScreenRoot>
              </TabletFrame>
            </div>
            <div style={{ flex: "0 1 300px", minWidth: 0, margin: "0 auto" }}>
              <PhoneFrame>
                <ScreenRoot canvas="phone" label="Sample screen: site app (sample data)">
                  <PhoneApp />
                </ScreenRoot>
              </PhoneFrame>
            </div>
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "center", color: "#C3CCDA", fontSize: 14 }}>
            <span style={{ containerType: "inline-size", width: "min(390px, 60%)", display: "block" }}>
              <ScreenRoot board canvas="phone" style={{ background: "transparent" }}>
                <ProductLockup size={30} tone="dark" />
              </ScreenRoot>
            </span>
            The placeholder lockup on night
          </div>
        </div>
      </div>
    </div>
  );
}
