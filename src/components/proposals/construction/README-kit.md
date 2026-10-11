# Construction ERP kit: how to build a screen

The shared foundation for the construction ERP proposal's sample screens (11 Oct 2026). It holds the design tokens, the UI primitives, the device frames, the charts, the art (people, project thumbnails, equipment, site cameras), the formats and a sample QR. Screens, `data.ts`, the registry, the viewer, print, the hero and the tour come later; this file is what a screen builder needs without reading the code.

Visual check: `/dev/construction-kit` on the dev server (404 in production) draws every piece below with sample numbers.

## Files

| File | What it holds |
| --- | --- |
| `brand.ts` | `PRODUCT` (the name, `"Lintora"`) and `MARK` (the lintel mark's shapes, from `logo-art.ts`). Set the name and mark here only. |
| `kit.tsx` + `kit.module.css` | Types (`Box`, `TourCue`, `ScreenProps`, `Tone`), canvas constants, helpers, the root, the shell, every atom. |
| `charts.tsx` | Plain SVG charts, including the Gantt, S-curve, cost charts and cash flow. |
| `art.tsx` + `art.module.css` | `Avatar`, `AvatarStack`, `ProjectThumb`, `EquipmentGlyph`, `CameraFeed`. |
| `frames.tsx` + `frames.module.css` | `DesktopFrame`, `LaptopFrame`, `TabletFrame` (with `rugged` for the site tablet), `PhoneFrame`, `HeroComposition`. |
| `format.ts` | Rupees (Indian grouping, lakh and crore), Gulf currencies, areas, percentages, dates, clocks, easing, seeded random. |
| `qr.tsx` | `SampleQr`, a decorative code that encodes nothing. |

Import from each file directly (as Tailora's page does), for example `import { Card, Chip } from "@/components/proposals/construction/kit";`.

## The canvas and the unit

- Every length inside a screen is in **design pixels**: write `u(16)` (it returns `calc(var(--cku) * 16)`), or `calc(var(--cku) * 16)` in CSS. Never use `px`, `rem` or `vw` inside a screen.
- **Desk canvas: 1280 x 760.** The tablet uses the same canvas under its status bar.
- **Phone canvas: 390 x 844.**
- `ScreenRoot` (the `.ck` wrapper) sets `--cku` to 1/1280 of its container's width (`canvas="phone"`: 1/390). It must sit inside a size container: every frame's screen is one. In a gallery or a print board, wrap it yourself in an element with `container-type: inline-size` and pass `board` so its height follows the content.
- Nothing inside `ScreenRoot` may become a size container.
- Shell geometry (exported from `kit.tsx`):
  - `DESK = { w: 1280, h: 760 }`, `PHONE = { w: 390, h: 844 }`
  - Rail: x 12 to 208 (196 wide, night). Main column: x 224 to 1264.
  - Top bar: 64 tall from y 12.
  - `BODY = { x: 224, y: 84, w: 1040, h: 664 }` is the page body under the top bar.
  - With `compact` (icon rail, 64 wide): `BODY_COMPACT = { x: 92, y: 84, w: 1172, h: 664 }`.
- Phone: `PhoneShell` gives a 50 status bar, a 48 header, the body, then `PhoneTabs` (78) and the home indicator.

## The screen contract

Each screen file exports, for a screen called Site report:

```tsx
export type SiteReportState = { tab: "log" | "photos"; open?: string };
export type SiteReportAction = { type: "tab"; tab: SiteReportState["tab"] } | { type: "open"; id: string };
export const SITE_REPORT_DEFAULT: SiteReportState = { tab: "log" };
export function siteReportReduce(s: SiteReportState, a: SiteReportAction): SiteReportState { /* pure */ }
/** Camera targets for the tour, in design pixels on the 1280 x 760 canvas (or 390 x 844) */
export const SITE_REPORT_BOXES: Record<string, Box> = { log: { x: 224, y: 84, w: 620, h: 664 } };
export function SiteReportPage({ p = 1, s = SITE_REPORT_DEFAULT, on, cue }: ScreenProps<SiteReportState, SiteReportAction>) { ... }
```

- `ScreenProps<S, A> = { uid: string; p?: number; s?: S; on?: (a: A) => void; cue?: TourCue }`.
  - `uid`: unique per mounted copy (use it to prefix any SVG ids you create). The page draws a screen up to three times (the hero, the viewer, a print sheet), and on paper the first two are hidden: an id shared between copies makes a print sheet point at a hidden definition, and the browser then drops the clip or the fill (the review of 11 Oct 2026 found avatars printed as squares and camera pictures with a black sky). The kit's own art needs no `uid`: `Avatar`, `CameraFeed`, `StackedHBars` and `CostBreakdown` take their ids from React's `useId` (`useSvgId` in `art.tsx`).
  - `p`: intro progress 0 to 1. At 1 everything is settled (print, the hero, reduced motion). Use `rise(p, at)` on cards, `countUp(value, p)` on figures, and pass `p` to charts.
  - `s`: state; default to your `DEFAULT`.
  - `on`: dispatch. **Absent in print, the hero and the tour**: then every control must be inert. The kit does this for you: `Btn`, `IconBtn`, `Tabs`, `Segmented`, `Switch`, `Check`, `Table` rows, `KanbanCard` and `PhoneTabs` render real buttons only when they get a handler. Pass handlers as `on ? () => on({...}) : undefined`.
  - `cue`: the tour's instant. `ringFor(cue, "id")` gives the ring style for an element; `cueK(cue, "drag", 1)` reads a named move's progress (fallback when absent); `cue.cursor` is drawn by the registry, not by you.
- The page component renders what goes inside `AppShell` (a `TopBar` and a `Page`); the registry (later) wraps it in `ScreenRoot` and `AppShell active="..."`. A phone screen renders a whole `PhoneShell`.
- Pure and server-safe: no state, no effects, no `Date.now()`, no random without a seed (`rng(seed)` in `format.ts`). The one hook allowed is `useId`, for SVG ids (`useSvgId`). No network, no `tel:`, `mailto:` or WhatsApp links.
- No heading tags inside a screen. `TopBar`'s title, `Card`'s title and `KanbanColumn`'s title are plain paragraphs with the same look: a screen is a picture inside the proposal page, and a real `<h2>` or `<h3>` in it becomes part of the page's own heading outline ("Good morning, Anil" was the page's first H2). The same holds for a screen's own card titles: a paragraph with the title's class (add `text-wrap: balance` if it may take two lines, as a heading has it). Six `<h3>` in the resting screens went into the PDF's outline as bookmarks under "Sample screens" ("Labour", "Work done", "Backhoe loader"). The one place a heading tag may stay is the title of a sheet or pop-up that opens on a click (its wrapper has `role="dialog"`): it is never in the page's HTML or on a print sheet. `scripts/construction-kit.test.mjs` checks all of this.
- Boxes: name the parts the tour will zoom to. Mark the element with `id` (most primitives take `id` and write it to `data-box`) so the boxes can be checked against the DOM.
- Every screen shows "Sample data": `TopBar` and the default `PhoneShell` header already include `SampleBadge`.

## Design rules

- Font: Poppins (the site's own, 400, 500, 600, 700), inherited. Page title 22/600, card title 14/600, body 13, secondary 11.5, labels 10.5 minimum. Figures are tabular.
- Ground `paper` (#F6F5F2), cards white with a hairline and a soft layered shadow. Radii: card 20, tile 14, control 10, chip 7. No glows, glass, neon or loud gradients.
- **Blueprint** (#2457D6) is the action colour, white text on it. **Amber** (#FFB81C) is the one accent: ink text only, never white on amber. **Night** (#0E1726) is the rail and dark tiles: white text, `#AEB8C8` secondary.
- Status tones (chips, deltas, timeline dots, kanban flags): `amber` (pending, due), `blue` (in progress, info), `green` (done, approved, on time), `red` (late, over budget, failed), `slate` (draft, neutral), `orange` (on hold, partial). Ink and tint pairs are AA; `TONES` gives the raw colours for SVG.
- Chart colours, in order: `CHART = [#2457D6, #8C6200, #1A7A43, #C9372C, #6B4FBB, #0E7C86]`; each is 4.5 or more on white and paper, so white text on them passes.
- The blueprint grid (`Card grid`) is for schedules and plans only.
- Motion is subtle and all of it stops under `prefers-reduced-motion` and in `ScreenRoot still`.
- On paper the three shadow tokens (`--shadow`, `--shadow-lift`, `--float`) are hairlines only (`kit.module.css`, `@media print`): a blurred shadow printed as a grey bar in Apple's PDF viewer. Use the tokens, never a blurred `box-shadow` of your own, or flatten yours in print too.
- Copy: no em dashes and no spaced en dashes in any string (`node scripts/check-dashes.mjs src/components/proposals/construction`). Indian money as `inr()` (1,24,500) or `inrShort()` (34.5 L, 1.2 Cr). Areas as `area()` ("2,400 sq ft").

## kit.tsx

Types and helpers

- `Box = { x, y, w, h }`; `TourCue = { k?, ring?, cursor? }`; `ScreenProps<S, A>`; `Tone = "amber" | "blue" | "green" | "red" | "slate" | "orange"`.
- `cx(...classes)`, `u(n)` (design px), `ringStyle(o, onDark?)`, `ringOf(cue, id)`, `ringFor(cue, id)`, `cueK(cue, key, fallback)`, `rise(p, at = 0, len = 0.2)`.
- `toneClass(tone)` (sets `--tone-bg`, `--tone-ink`, `--tone-dot`, `--tone-solid`), `TONES`, `CHART`, `kitStyles` (the CSS module, e.g. `kitStyles.divider`, `kitStyles.grid`, `kitStyles.muted`, `kitStyles.srOnly`).
- `NAV` (key, label, icon, route, group), `navOf(key)`, `NavKey`: today, leads, estimates, projects, boards, siteReports, cameras, procurement, subcontractors, equipment, workforce, accounts, automations, quality, ask, reports, settings.

Root and shell

- `ScreenRoot({ children, canvas?: "desk" | "phone", still?, board?, label?, className?, style? })`: the `.ck` root.
- `ProductMark({ size = 30 })`, `ProductLockup({ size = 28, tone?: "light" | "dark" })`: the placeholder mark and name from `brand.ts`.
- `SampleBadge({ light? })`: ink pill with an amber diamond; `light` for dark grounds.
- `AppShell({ active, children, overlay?, cue?, compact?, badges? })`: rail plus main column. `badges` puts counts by modules, e.g. `{ leads: 4 }`.
- `Rail({ active, cue?, compact?, badges? })`: the night rail in groups (Sales, Delivery, Supply, Finance, Control), the lit item amber with ink; `compact` is icons only. Ring ids: `nav-{key}`.
- `TopBar({ kicker?, title, actions?, user = "Arjun Menon", search?: string | null, newLabel?: string | null, onNew?, id? })`: greeting line, title; on the right your `actions`, search, the blueprint New button, the bell, the user's avatar, Sample data.
- `Page({ children, className?, style? })`: the body under the top bar (fill it with a CSS grid).

Cards and figures

- `Card({ title?, sub?, action?, tone?, grid?, pad = true, id?, className?, style?, children })`. Tones: `white`, `paper`, `night`, `blue`, `amber`, `amberTint`, `blueTint`, `greenTint`, `redTint`, `slateTint`, `orangeTint`. `pad={false}` for flush tables.
- `StatTile({ label, value, unit?, sub?, delta?, icon?, tone?, spark?, id? })`: a card with a label and icon, a 28 figure, then a delta, a line or a sparkline.
- `Stat({ label, value, unit?, sub?, id? })`: the same figure, bare.
- `Delta({ value, dir: "up" | "down", good? })`: green when good (default: up is good), red when not.

Chips and small things

- `Chip({ tone = "slate", children, dot = true, icon?, small?, line? })`: rounded rectangle chip; `line` is white with a hairline.
- `AddOn({ label = "Add-on", id? })`: the amber add-on tag (ink on amber, a sparkle). Every add-on a screen shows carries one.
- `Count({ n, on? })`: a small count badge.
- `Dash({ label = "None" })`: an empty cell, drawn as a short rule (no character).
- `Legend({ items: { label, color, kind?: "swatch" | "line" | "dash" | "diamond", value? }[] })`.

Controls (a handler makes them live; without one they are inert)

- `Btn({ kind?: "primary" | "amber" | "dark" | "ghost" | "soft" | "danger", icon?, iconRight?, children, onClick?, small?, label?, id? })`.
- `IconBtn({ icon, label, onClick?, kind?: "soft" | "ghost" | "dark" })`.
- `Tabs({ items: { id, label, count?, icon? }[], value, onChange?, label, id? })`: underline tabs, arrow keys.
- `Segmented({ items, value, onChange?, label, small?, id? })`: pill group, arrow keys.
- `Switch({ on, label, onToggle? })`, `Check({ on, label, onToggle? })`.
- `Field({ label?, value?, placeholder?, icon?, suffix?, focus?, id? })`: an input, drawn.
- `Progress({ value: 0..1, tone?, color?, h = 6, mark?, label?, right?, showValue?, id? })`: `mark` is the plan as an ink tick.

Data

- `Table<R>({ cols: Column<R>[], rows, rowKey, active?, onRow?, dense?, label, id? })` with `Column<R> = { key, label, w?: number | string, align?: "left" | "right" | "center", cell: (row, i) => ReactNode }`. Rows 44 tall (36 dense), cells ellipsis, the `active` row tinted with a blueprint edge.
- `Cell({ main, sub? })`: a two-line cell.
- `KanbanColumn({ title, count?, tone?, total?, drop?, id?, children })`: `drop` marks the drop target.
- `KanbanCard({ code?, title, sub?, chip?, thumb?, progress?, people?, value?, meta?, flag?: Tone, lift?, onClick?, id? })`: `lift` is the card being dragged.
- `Meta({ icon?, children })`: a small icon and words for a card's foot.
- `TimelineRow({ time?, title, sub?, tone?, icon?, right?, last?, id?, children? })`: vertical timeline; `last` ends the line.
- `WhatsAppThread({ name, sub = "WhatsApp preview", day?, id?, children })` and `WhatsAppBubble({ dir?: "in" | "out", from?, time?, status?: "sent" | "delivered" | "read", attach?: { name, meta?, kind? }, buttons?: string[], children })`. No logo, no links.

Overlays and the phone

- `Toast({ children, show = true, inline? })`, `TourCursor({ x, y, down? })`.
- `PhoneShell({ children, tabs?, header?, time = "10:42" })`, `PhoneTabs({ items: { id, label, icon }[], value, onChange?, label? })`.

## charts.tsx

All take `title` (the SVG's accessible name) and `p` (0 to 1, default 1); `w` and `h` are design px and set the viewBox, so text matches the screen.

- `Gantt({ rows: GanttRow[], days, today?, w, rowH = 32, labelW = 190, startDate?, tickEvery = 7, ring?, links = true, showPct = true, sundays = false })`. `GanttRow = { id, label, sub?, start, end, progress?, critical?, milestone?, summary?, after?: string[], color? }` (day indexes from the chart's start, end exclusive). Height is 40 plus `rowH` a row plus 4. Done part solid, rest a tint, critical red, milestones amber diamonds, finish-to-start links, the today line with an amber tag.
- `SCurve({ labels, planned, actual, w, h, callout = true, every = 1 })`: cumulative 0 to 100; `actual` may stop at today.
- `CashFlow({ labels, inflow, outflow, w, h, fmt, today?, net = true })`: in above the zero line, out below, net in ink; after `today` dashed on a Forecast band.
- `BudgetBars({ rows: { label, budget, actual, committed? }[], w, rowH = 42, labelW = 128, valW = 112, fmt })`: height is `rows * rowH`.
- `StackedHBars({ rows: { label, sub?, values }[], keys: { label, color }[], w, rowH = 36, labelW = 128, valW = 72, fmt })`.
- `CostBreakdown({ parts: { label, value, color? }[], w, h = 220, fmt, mode?: "tiles" | "bar" })`: a squarified treemap, or one bar and a two-column key (its height is computed).
- `Bars({ labels, series: { label, color, values }[], w, h, fmt, highlight? })`, `HBars({ rows: { label, value, color? }[], w, fmt, rowH = 32, labelW = 104, valW = 76 })`.
- `Area({ values, w, h, color?, labels? })`, `Spark({ values, w = 96, h = 30, color?, fill?, dot? })`.
- `Donut({ parts: { value, color, label }[], size = 150, thick = 18, children })`, `Gauge({ value, max, size = 190, thick = 16, color?, target?, children })`.
- `MiniMonth({ year, month (0-based), today?, dots?: Record<day, color>, w = 230 })`.
- Helpers: `monotonePath`, `ticks`, `fit(text, px, size)`, `squarify`.

## art.tsx

- `Avatar({ name, size = 32, tone?, figure?, hat?, ring?, dot?, title? })`: initials on a tint with a geometric accent (tone from the name), or `figure` (a masked head and shoulders), `hat` an amber hard hat. `initialsOf`, `toneOf`, `AVATAR_TONES`.
- `AvatarStack({ names, size = 26, max = 4 })`.
- `ProjectThumb({ kind: "villa" | "commercial" | "interior" | "tower", w = 160, h = 100, radius = 12, title? })`: covers any box.
- `EquipmentGlyph({ kind: "excavator" | "crane" | "mixer" | "truck" | "generator", size = 40, tile?, title? })`; `equipmentShapes(kind)` gives the raw 64-grid shapes.
- `CameraFeed({ name, project?, time?, seed = 0, progress = 0.55, angle?, live = true, sample = true, small?, offline?, w?, label?, id? })`.
  - Numeric seeds cycle the angle: 0 elevation, 1 corner, 2 overhead (a slab from the crane), 3 yard (the gate); each lap of four moves the camera closer, so seeds 0 to 8 make a varied 3 x 3 grid. `angle` forces one (and keeps it wide).
  - `progress` 0 to 1 builds the site: digging, the frame rising floor by floor, brick infill, plaster and glass, then done (scaffolding and crane gone). Step it with the same seed for a time-lapse.
  - `live`: true shows LIVE with a red dot; a string shows that label (e.g. "Day 42"); false none. `offline` dims the frame under "No signal". The scan lines and grain are static.
  - Fills its box at 16:9 unless `w` is given. `small` shrinks the overlays for dense grids.

## frames.tsx

- `DesktopFrame({ title, route?, flat?, children })`: browser bar with "{PRODUCT}, {title}" and the route; screen 1280 x 760.
- `LaptopFrame({ children })`.
- `TabletFrame({ title, time = "10:42", rugged?, flat?, children })`: 40-unit status bar over the 1280 x 760 canvas; `rugged` adds the site tablet's corner bumpers.
- `PhoneFrame({ flat?, children })`: notch, 390 x 844.
- `HeroComposition({ laptop, phone, label })`.
- `DESK_FRAME`, `TABLET_FRAME`, `PHONE_FRAME`: outer sizes in frame units.

## format.ts

`indian`, `western`, `inr`, `lakhCr`, `inrShort`, `inrAxis`, `money(n, "INR" | "AED" | "QAR" | "SAR" | "KWD" | "OMR" | "BHD")` (dinars and rials to three decimals), `area(n, "sqft" | "sqm", decimals)`, `areaBoth`, `perSqft`, `toSqm`, `toSqft`, `pct(part, whole)`, `percent(fraction, digits)`, `signedPct`, `parseDay`, `dayMonth`, `dayShort`, `dateLong`, `monthYear`, `weekday`, `addDays`, `daysBetween`, `clock` (11:40 am), `clock24` (14:05), `mins`, `days`, `clamp01`, `span`, `easeOutCubic`, `easeInOutCubic`, `camEase`, `countUp`, `hashSeed`, `rng`.

## A screen skeleton

```tsx
import { ClipboardList } from "lucide-react";
import { Card, Chip, Page, StatTile, TopBar, rise, ringFor, u, type Box, type ScreenProps } from "./kit";
import { Gantt } from "./charts";
import { countUp, inrShort } from "./format";

export function ProjectPage({ p = 1, s = PROJECT_DEFAULT, on, cue }: ScreenProps<ProjectState, ProjectAction>) {
  return (
    <>
      <TopBar kicker="Lakeview Residency · Sun 11 Oct" title="Schedule" />
      <Page>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gridTemplateRows: `${u(118)} minmax(0, 1fr)`, gap: u(16), height: "100%" }}>
          <StatTile label="Done" value={`${countUp(34, p)}%`} icon={ClipboardList} style={rise(p, 0)} id="done" />
          {/* ... */}
          <Card grid title="Gantt" style={{ gridColumn: "span 4", ...rise(p, 0.1), ...ringFor(cue, "gantt") }} id="gantt">
            <Gantt rows={ROWS} days={112} today={69} w={1004} p={p} startDate="2026-08-03" title="Schedule (sample)" />
          </Card>
        </div>
      </Page>
    </>
  );
}
```
