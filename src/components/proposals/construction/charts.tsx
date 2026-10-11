/**
 * The construction kit's charts, in plain SVG and to scale: grouped bars, horizontal bars, an area, sparklines, a
 * donut, a gauge, a month, and the construction set: a Gantt (a today line, milestones as diamonds, the critical
 * path in red, progress fills, finish-to-start links), an S-curve (planned against actual, cumulative), stacked
 * horizontal bars (cost by type), a cost breakdown (packages as proportional tiles, or one stacked bar with a key),
 * budget against actual bars, and a cash flow chart (money in against money out, the forecast dashed).
 *
 * Each SVG's viewBox is its size in design pixels, so its text matches the screen's type (labels 10.5 to 12).
 * Every chart draws from the intro progress `p` (0 to 1): lines draw along their length, bars grow from the axis,
 * the donut and the gauge sweep; at p = 1 (print, the tour's rest, reduced motion) they are still. Deterministic
 * and server-safe. Colours: the kit's CHART (kit.tsx), each 4.5 or more on white, so white text on them passes.
 * The two charts that clip their bars (StackedHBars, CostBreakdown's bar) take the clip's id from React's useId, one
 * per drawn copy (art.tsx's useSvgId says why: the same chart is on the page in the viewer and on a print sheet).
 */
import type { CSSProperties, ReactNode } from "react";
import { useSvgId } from "./art";
import { addDays, dayMonth, easeOutCubic, parseDay, span } from "./format";
import { CHART, u } from "./kit";

const LABEL = "#5B6270";
const GRID = "#ECE9E3";
const AXIS = "#D5D1C8";
const INK = "#15181E";
const TRACK = "#EEF0F3";
const BLUE = "#2457D6";
const RED = "#C9372C";
const GREEN = "#1A7A43";

const box = (w: number, h: number, style?: CSSProperties): CSSProperties => ({ width: u(w), height: u(h), display: "block", overflow: "visible", ...style });
const r1 = (n: number) => Math.round(n * 10) / 10;

/** Cut a label to fit a width at a font size (Poppins averages about 0.56 em a character) */
export function fit(s: string, px: number, size = 12): string {
  const max = Math.floor(px / (size * 0.56));
  return s.length <= max ? s : `${s.slice(0, Math.max(1, max - 1)).trimEnd()}…`;
}

/** A smooth curve through points (monotone cubic, so it never overshoots a value) */
export function monotonePath(pts: readonly { x: number; y: number }[]): string {
  const n = pts.length;
  if (n < 2) return "";
  const dx: number[] = [];
  const dy: number[] = [];
  const m: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    dx[i] = pts[i + 1].x - pts[i].x;
    dy[i] = pts[i + 1].y - pts[i].y;
    m[i] = dy[i] / dx[i];
  }
  const t: number[] = [m[0]];
  for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
  t[n - 1] = m[n - 2];
  let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const c1x = pts[i].x + dx[i] / 3;
    const c1y = pts[i].y + (t[i] * dx[i]) / 3;
    const c2x = pts[i + 1].x - dx[i] / 3;
    const c2y = pts[i + 1].y - (t[i + 1] * dx[i]) / 3;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${pts[i + 1].x.toFixed(1)} ${pts[i + 1].y.toFixed(1)}`;
  }
  return d;
}

/** A bar with rounded top corners from the baseline */
function barPath(x: number, y: number, w: number, h: number, r: number): string {
  if (h <= 0) return "";
  const rr = Math.min(r, w / 2, h);
  return `M${x} ${y + h}V${y + rr}Q${x} ${y} ${x + rr} ${y}H${x + w - rr}Q${x + w} ${y} ${x + w} ${y + rr}V${y + h}Z`;
}

/** Nice axis ticks (0 and up to `steps` steps) */
export function ticks(max: number, steps = 4): number[] {
  if (max <= 0) return [0, 1];
  const raw = max / steps;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((f) => f * mag).find((s) => s >= raw) ?? raw;
  const out: number[] = [];
  for (let v = 0; v <= max + 1e-9; v += step) out.push(Math.round(v * 1e6) / 1e6);
  if (out[out.length - 1] < max) out.push(out[out.length - 1] + step);
  return out;
}

/* ———————————————— grouped bars ———————————————— */

export type BarSeries = { label: string; color: string; values: readonly number[] };

/** Grouped bars over shared category labels, value ticks on the left; the highlighted category at full colour */
export function Bars({
  labels,
  series,
  w,
  h,
  p = 1,
  fmt,
  highlight,
  title,
}: {
  labels: readonly string[];
  series: readonly BarSeries[];
  w: number;
  h: number;
  p?: number;
  fmt: (n: number) => string;
  highlight?: number;
  title: string;
}) {
  const padL = 48;
  const padB = 22;
  const padT = 8;
  const max = Math.max(...series.flatMap((s) => s.values));
  const tk = ticks(max, 4);
  const top = tk[tk.length - 1];
  const ih = h - padB - padT;
  const iw = w - padL;
  const gw = iw / labels.length;
  const bw = Math.min(16, (gw * 0.62) / series.length);
  const grow = easeOutCubic(span(p, 0.1, 0.8));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      {tk.map((v) => {
        const y = padT + ih - (v / top) * ih;
        return (
          <g key={v}>
            <line x1={padL} x2={w} y1={y} y2={y} stroke={v === 0 ? AXIS : GRID} strokeWidth="1" />
            <text x={padL - 8} y={y + 3.5} textAnchor="end" fontSize="10.5" fill={LABEL}>
              {fmt(v)}
            </text>
          </g>
        );
      })}
      {labels.map((l, i) => {
        const gx = padL + gw * i + gw / 2 - (bw * series.length + 3 * (series.length - 1)) / 2;
        const dim = highlight !== undefined && highlight !== i;
        return (
          <g key={l}>
            {series.map((s, j) => {
              const bh = (s.values[i] / top) * ih * grow;
              return <path key={s.label} d={barPath(r1(gx + j * (bw + 3)), r1(padT + ih - bh), r1(bw), r1(bh), 4)} fill={s.color} opacity={dim ? 0.5 : 1} />;
            })}
            <text x={padL + gw * i + gw / 2} y={h - 6} textAnchor="middle" fontSize="11" fill={highlight === i ? INK : LABEL} fontWeight={highlight === i ? 600 : 400}>
              {l}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Horizontal bars with their figures (a ranking: stock against reorder, dues by age) */
export function HBars({
  rows,
  w,
  p = 1,
  fmt,
  title,
  rowH = 32,
  labelW = 104,
  valW = 76,
}: {
  rows: readonly { label: string; value: number; color?: string }[];
  w: number;
  p?: number;
  fmt: (n: number) => string;
  title: string;
  rowH?: number;
  labelW?: number;
  valW?: number;
}) {
  const max = Math.max(...rows.map((r) => r.value));
  const bw = w - labelW - valW;
  const h = rows.length * rowH;
  const grow = easeOutCubic(span(p, 0.1, 0.8));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      {rows.map((r, i) => {
        const y = i * rowH + rowH / 2;
        const len = Math.max(3, (r.value / max) * bw * grow);
        return (
          <g key={r.label}>
            <text x={0} y={y + 4} fontSize="11.5" fill={INK}>
              {fit(r.label, labelW - 8, 11.5)}
            </text>
            <rect x={labelW} y={y - 6} width={bw} height={12} rx={3} fill={TRACK} />
            <rect x={labelW} y={y - 6} width={r1(len)} height={12} rx={3} fill={r.color ?? BLUE} />
            <text x={w} y={y + 4} textAnchor="end" fontSize="11.5" fontWeight="600" fill={INK}>
              {fmt(r.value)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ———————————————— area and sparkline ———————————————— */

/** An area under a smooth line, with the last point marked */
export function Area({ values, w, h, color = BLUE, p = 1, title, labels }: { values: readonly number[]; w: number; h: number; color?: string; p?: number; title: string; labels?: readonly string[] }) {
  const padB = labels ? 18 : 2;
  const max = Math.max(...values) * 1.12;
  const min = Math.min(...values) * 0.88;
  const ih = h - padB - 4;
  const pts = values.map((v, i) => ({ x: (i / (values.length - 1)) * (w - 8) + 4, y: 4 + ih - ((v - min) / (max - min || 1)) * ih }));
  const line = monotonePath(pts);
  const draw = easeOutCubic(span(p, 0.05, 0.85));
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      <path d={`${line} L${last.x} ${4 + ih} L${pts[0].x} ${4 + ih}Z`} fill={color} opacity={0.1 * draw} />
      <path d={line} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
      {draw > 0.97 && <circle cx={last.x} cy={last.y} r="4" fill="#FFFFFF" stroke={color} strokeWidth="2.2" />}
      {labels?.map((l, i) => (
        <text key={l} x={(i / (labels.length - 1)) * (w - 8) + 4} y={h - 3} textAnchor={i === 0 ? "start" : i === labels.length - 1 ? "end" : "middle"} fontSize="10.5" fill={LABEL}>
          {l}
        </text>
      ))}
    </svg>
  );
}

/** A sparkline; `fill` shades under it, `dot` marks the last point */
export function Spark({ values, w = 96, h = 30, color = BLUE, p = 1, title, fill, dot }: { values: readonly number[]; w?: number; h?: number; color?: string; p?: number; title: string; fill?: boolean; dot?: boolean }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const pad = dot ? 4 : 2;
  const pts = values.map((v, i) => ({ x: (i / (values.length - 1)) * (w - pad * 2) + pad, y: pad + (h - pad * 2) - ((v - min) / (max - min || 1)) * (h - pad * 2) }));
  const draw = easeOutCubic(span(p, 0.1, 0.9));
  const line = monotonePath(pts);
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      {fill && <path d={`${line} L${last.x} ${h} L${pts[0].x} ${h}Z`} fill={color} opacity={0.1 * draw} />}
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
      {dot && draw > 0.97 && <circle cx={last.x} cy={last.y} r="3" fill="#FFFFFF" stroke={color} strokeWidth="2" />}
    </svg>
  );
}

/* ———————————————— donut and gauge ———————————————— */

function arc(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const x0 = cx + r * Math.cos(a0);
  const y0 = cy + r * Math.sin(a0);
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

/** A donut of parts with hairline gaps, its centre free for a figure */
export function Donut({
  parts,
  size = 150,
  thick = 18,
  p = 1,
  title,
  children,
}: {
  parts: readonly { value: number; color: string; label: string }[];
  size?: number;
  thick?: number;
  p?: number;
  title: string;
  children?: ReactNode;
}) {
  const total = parts.reduce((a, b) => a + b.value, 0);
  const r = size / 2 - thick / 2;
  const c = size / 2;
  const sweep = easeOutCubic(span(p, 0.05, 0.85)) * Math.PI * 2;
  const gap = 0.025;
  let a = -Math.PI / 2;
  return (
    <div style={{ position: "relative", width: u(size), height: u(size), flex: "none" }}>
      <svg viewBox={`0 0 ${size} ${size}`} style={box(size, size)} role="img" aria-label={title}>
        <circle cx={c} cy={c} r={r} fill="none" stroke={TRACK} strokeWidth={thick} />
        {parts.map((pt) => {
          const len = (pt.value / total) * Math.PI * 2;
          const a0 = a;
          a += len;
          const end = Math.min(a0 + len - gap, -Math.PI / 2 + sweep);
          if (end <= a0) return null;
          return <path key={pt.label} d={arc(c, c, r, a0, end)} fill="none" stroke={pt.color} strokeWidth={thick} />;
        })}
      </svg>
      {children && <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center" }}>{children}</div>}
    </div>
  );
}

/** A half ring from empty to full, the share filled, an optional target tick, the figure under the arc */
export function Gauge({
  value,
  max,
  size = 190,
  thick = 16,
  p = 1,
  title,
  color = BLUE,
  target,
  children,
}: {
  value: number;
  max: number;
  size?: number;
  thick?: number;
  p?: number;
  title: string;
  color?: string;
  target?: number;
  children?: ReactNode;
}) {
  const r = size / 2 - thick / 2;
  const c = size / 2;
  const h = size / 2 + thick / 2;
  const share = Math.min(1, value / max) * easeOutCubic(span(p, 0.05, 0.85));
  const a1 = Math.PI + Math.PI * share;
  const ta = target !== undefined ? Math.PI + Math.PI * Math.min(1, target / max) : 0;
  return (
    <div style={{ position: "relative", width: u(size), height: u(h + 6), flex: "none" }}>
      <svg viewBox={`0 0 ${size} ${h + 6}`} style={box(size, h + 6)} role="img" aria-label={title}>
        <path d={arc(c, c, r, Math.PI, Math.PI * 2 - 0.0001)} fill="none" stroke={TRACK} strokeWidth={thick} />
        {share > 0.005 && <path d={arc(c, c, r, Math.PI, a1)} fill="none" stroke={color} strokeWidth={thick} />}
        {Array.from({ length: 11 }, (_, i) => {
          const a = Math.PI + (Math.PI * i) / 10;
          const ra = r - thick / 2 - 6;
          const rb = ra - (i % 5 === 0 ? 7 : 4);
          return <line key={i} x1={c + ra * Math.cos(a)} y1={c + ra * Math.sin(a)} x2={c + rb * Math.cos(a)} y2={c + rb * Math.sin(a)} stroke={AXIS} strokeWidth="1.5" strokeLinecap="round" />;
        })}
        {target !== undefined && (
          <line x1={c + (r - thick / 2 - 3) * Math.cos(ta)} y1={c + (r - thick / 2 - 3) * Math.sin(ta)} x2={c + (r + thick / 2 + 3) * Math.cos(ta)} y2={c + (r + thick / 2 + 3) * Math.sin(ta)} stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        )}
      </svg>
      {children && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "grid", justifyItems: "center", textAlign: "center" }}>{children}</div>}
    </div>
  );
}

/* ———————————————— a month ———————————————— */

/** A month grid (Monday first) with today filled in blueprint and a coloured dot under the marked days */
export function MiniMonth({
  year,
  month,
  today,
  dots,
  w = 230,
  title,
}: {
  year: number;
  /** 0-based */
  month: number;
  today?: number;
  dots?: Readonly<Record<number, string>>;
  w?: number;
  title: string;
}) {
  const first = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const lead = (first + 6) % 7;
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cell = w / 7;
  const rows = Math.ceil((lead + days) / 7);
  const ch = cell * 0.82;
  const h = ch * (rows + 1);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
        <text key={i} x={cell * i + cell / 2} y={ch * 0.62} textAnchor="middle" fontSize="10.5" fill={LABEL} fontWeight="500">
          {d}
        </text>
      ))}
      {Array.from({ length: days }, (_, i) => {
        const n = i + 1;
        const k = lead + i;
        const x = cell * (k % 7) + cell / 2;
        const y = ch * (Math.floor(k / 7) + 1) + ch * 0.5;
        const isToday = n === today;
        return (
          <g key={n}>
            {isToday && <rect x={x - ch * 0.42} y={y - 3 - ch * 0.42} width={ch * 0.84} height={ch * 0.84} rx={ch * 0.24} fill={BLUE} />}
            <text x={x} y={y + 1} textAnchor="middle" fontSize="11" fill={isToday ? "#FFFFFF" : INK} fontWeight={isToday ? 600 : 400}>
              {n}
            </text>
            {dots?.[n] && !isToday && <circle cx={x} cy={y + 7} r="2.2" fill={dots[n]} />}
          </g>
        );
      })}
    </svg>
  );
}

/* ———————————————— the Gantt ———————————————— */

export type GanttRow = {
  id: string;
  label: string;
  /** a muted second line under the label (a trade, a duration) */
  sub?: string;
  /** day index from the chart's start, inclusive */
  start: number;
  /** day index, exclusive (a milestone ignores it) */
  end: number;
  /** 0 to 1 done */
  progress?: number;
  /** on the critical path: red */
  critical?: boolean;
  /** a diamond at `start` */
  milestone?: boolean;
  /** a summary bar (a phase): a thin ink bar with end ticks, its label bold */
  summary?: boolean;
  /** finish-to-start links from these rows' ends */
  after?: readonly string[];
  /** a bar colour other than blueprint */
  color?: string;
};

const TINT: Record<string, string> = { [BLUE]: "#C9D7F6", [RED]: "#F4CCC8", [GREEN]: "#C5E3D1" };
const tintOf = (c: string) => TINT[c] ?? `${c}40`;

/**
 * A schedule: labels on the left, a date header (every `tickEvery` days from `startDate`; `sundays` shades them), one bar
 * per row (the done part solid, the rest a tint), milestones as amber diamonds, the critical path in red, links
 * from a row's finish to its successor's start, and the today line with an amber "Today" tag. Height: 40 for the
 * header plus rowH a row. `ring` tints one row (the tour, a selection).
 */
export function Gantt({
  rows,
  days,
  today,
  w,
  rowH = 32,
  labelW = 190,
  startDate,
  tickEvery = 7,
  p = 1,
  title,
  ring,
  links = true,
  showPct = true,
  sundays = false,
}: {
  rows: readonly GanttRow[];
  days: number;
  today?: number;
  w: number;
  rowH?: number;
  labelW?: number;
  startDate?: string;
  tickEvery?: number;
  p?: number;
  title: string;
  ring?: string;
  links?: boolean;
  showPct?: boolean;
  /** shade Sundays (needs startDate) */
  sundays?: boolean;
}) {
  const headH = 40;
  const padR = 34;
  const h = headH + rows.length * rowH + 4;
  const x0 = labelW;
  const dayW = (w - padR - x0) / days;
  const X = (d: number) => x0 + d * dayW;
  const rowY = (i: number) => headH + i * rowH + rowH / 2;
  const at = new Map(rows.map((r, i) => [r.id, i]));
  const hasNext = new Set(rows.flatMap((r) => r.after ?? []));
  const grow = easeOutCubic(span(p, 0.1, 0.8));
  const late = span(p, 0.6, 0.95);
  const indent = rows.some((r) => r.summary) ? 12 : 0;
  const tickDays: number[] = [];
  for (let d = 0; d <= days; d += tickEvery) tickDays.push(d);
  const offDays: number[] = [];
  if (sundays && startDate && dayW >= 3) {
    const wd = parseDay(startDate).getUTCDay();
    for (let d = (7 - wd) % 7; d < days; d += 7) offDays.push(d);
  }
  const barH = Math.min(14, rowH * 0.46);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      {/* the date header and the grid */}
      {offDays.map((d) => (
        <rect key={`su${d}`} x={r1(X(d))} y={headH} width={r1(dayW)} height={h - headH} fill="#F6F5F2" />
      ))}
      {tickDays.map((d) => (
        <g key={`t${d}`}>
          <line x1={r1(X(d))} x2={r1(X(d))} y1={headH - 8} y2={h} stroke={GRID} strokeWidth="1" />
          {d < days && (
            <text x={r1(X(d) + 5)} y={headH - 12} fontSize="10.5" fill={LABEL}>
              {startDate ? dayMonth(addDays(startDate, d)) : `Week ${Math.floor(d / 7) + 1}`}
            </text>
          )}
        </g>
      ))}
      <line x1={0} x2={w} y1={headH} y2={headH} stroke={AXIS} strokeWidth="1" />
      {rows.map((r, i) => (
        <g key={`row${r.id}`}>
          {ring === r.id && <rect x={0} y={headH + i * rowH + 1} width={w} height={rowH - 2} rx={6} fill="#E6EEFC" />}
          {i > 0 && <line x1={0} x2={w} y1={headH + i * rowH} y2={headH + i * rowH} stroke={GRID} strokeWidth="1" opacity="0.7" />}
          <text x={r.summary ? 0 : indent} y={rowY(i) + (r.sub ? -2 : 4)} fontSize="12" fontWeight={r.summary ? 600 : 500} fill={INK}>
            {fit(r.label, labelW - 14 - (r.summary ? 0 : indent), 12)}
          </text>
          {r.sub && (
            <text x={r.summary ? 0 : indent} y={rowY(i) + 11} fontSize="10.5" fill={LABEL}>
              {fit(r.sub, labelW - 14 - indent, 10.5)}
            </text>
          )}
        </g>
      ))}
      {today !== undefined && <line x1={r1(X(today))} x2={r1(X(today))} y1={headH - 4} y2={h} stroke={INK} strokeWidth="1.3" strokeDasharray="3 3" opacity={span(p, 0.3, 0.7)} />}
      {/* links */}
      {links &&
        rows.flatMap((r, i) =>
          (r.after ?? []).map((id) => {
            const j = at.get(id);
            if (j === undefined) return null;
            const pr = rows[j];
            const xa = X(pr.milestone ? pr.start : pr.end);
            const ya = rowY(j);
            const xb = X(r.start) - (r.milestone ? 6 : 0);
            const yb = rowY(i);
            const crit = !!(pr.critical && r.critical);
            const col = crit ? RED : "#8D99AE";
            const xm = Math.max(xa + 5, Math.min(xb - 5, xa + 8));
            const dir = yb > ya ? 1 : -1;
            const d = xb - 5 >= xa + 5 ? `M${r1(xa)} ${ya}H${r1(xm)}V${yb}H${r1(xb - 1)}` : `M${r1(xa)} ${ya}h5v${r1((dir * rowH) / 2)}H${r1(xb - 9)}V${yb}H${r1(xb - 1)}`;
            return (
              <g key={`l${id}${r.id}`} opacity={late}>
                <path d={d} fill="none" stroke={col} strokeWidth="1.1" />
                <path d={`M${r1(xb)} ${yb}l-4.5 -3v6Z`} fill={col} />
              </g>
            );
          }),
        )}
      {/* bars and diamonds */}
      {rows.map((r, i) => {
        const y = rowY(i);
        if (r.milestone) {
          const x = X(r.start);
          const s = 6.5;
          return (
            <g key={`b${r.id}`} opacity={late}>
              <path d={`M${r1(x)} ${y - s}L${r1(x + s)} ${y}L${r1(x)} ${y + s}L${r1(x - s)} ${y}Z`} fill="#FFB81C" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
            </g>
          );
        }
        const xs = X(r.start);
        const full = Math.max(2, (X(r.end) - xs) * grow);
        if (r.summary) {
          return (
            <g key={`b${r.id}`}>
              <rect x={r1(xs)} y={y - 3} width={r1(full)} height={6} rx={1.5} fill={INK} />
              <path d={`M${r1(xs)} ${y + 3}v5l4-5Z M${r1(xs + full)} ${y + 3}v5l-4-5Z`} fill={INK} />
            </g>
          );
        }
        const col = r.critical ? RED : (r.color ?? BLUE);
        const done = Math.min(full, (X(r.end) - xs) * (r.progress ?? 0) * grow);
        const pct = Math.round((r.progress ?? 0) * 100);
        // the share sits inside the bar: white on the done part when it fits, else ink on the tint after it, else after the bar when nothing links out
        const inDone = done >= 36;
        const inTint = !inDone && full - done >= 34;
        const after = !inDone && !inTint && !hasNext.has(r.id) && xs + full + 32 <= w;
        const tx = inDone ? xs + done - 6 : inTint ? xs + done + 6 : xs + full + 6;
        return (
          <g key={`b${r.id}`}>
            <rect x={r1(xs)} y={r1(y - barH / 2)} width={r1(full)} height={barH} rx={4} fill={tintOf(col)} />
            {done > 0.5 && <rect x={r1(xs)} y={r1(y - barH / 2)} width={r1(done)} height={barH} rx={4} fill={col} />}
            {showPct && r.progress !== undefined && (inDone || inTint || after) && (
              <text x={r1(tx)} y={y + 3.7} textAnchor={inDone ? "end" : "start"} fontSize="10.5" fontWeight="600" fill={inDone ? "#FFFFFF" : INK} opacity={late}>
                {pct}%
              </text>
            )}
          </g>
        );
      })}
      {/* today: its tag (the line is drawn under the bars) */}
      {today !== undefined && (
        <g opacity={span(p, 0.3, 0.7)}>
          <rect x={r1(X(today) - 22)} y={2} width={44} height={17} rx={5} fill="#FFB81C" />
          <text x={r1(X(today))} y={14.2} textAnchor="middle" fontSize="10.5" fontWeight="600" fill={INK}>
            Today
          </text>
        </g>
      )}
    </svg>
  );
}

/* ———————————————— the S-curve ———————————————— */

/**
 * Planned against actual progress, cumulative 0 to 100: the plan a dashed slate line, the actual a blueprint line
 * with a light area, the gap between them up to today in red when behind (green when ahead), and a callout at the
 * last actual point. `actual` may be shorter than `planned` (it stops at today).
 */
export function SCurve({
  labels,
  planned,
  actual,
  w,
  h,
  p = 1,
  title,
  callout = true,
  every = 1,
}: {
  labels: readonly string[];
  planned: readonly number[];
  actual: readonly number[];
  w: number;
  h: number;
  p?: number;
  title: string;
  callout?: boolean;
  /** label every nth point on the x axis */
  every?: number;
}) {
  const padL = 38;
  const padB = 22;
  const padT = 12;
  const padR = 10;
  const ih = h - padB - padT;
  const iw = w - padL - padR;
  const n = planned.length;
  const X = (i: number) => padL + (i / (n - 1)) * iw;
  const Y = (v: number) => padT + ih - (v / 100) * ih;
  const pp = planned.map((v, i) => ({ x: X(i), y: Y(v) }));
  const ap = actual.map((v, i) => ({ x: X(i), y: Y(v) }));
  const draw = easeOutCubic(span(p, 0.05, 0.85));
  const last = ap[ap.length - 1];
  const li = actual.length - 1;
  const behind = actual[li] < planned[li];
  const planLine = monotonePath(pp);
  const actLine = monotonePath(ap);
  // the gap between the curves up to today
  const gap = `${monotonePath(pp.slice(0, actual.length))} L${last.x} ${last.y} ${monotonePath([...ap].reverse()).replace(/^M/, "L")}Z`;
  const cw = 104;
  const cxBox = last.x + 12 + cw > w ? last.x - 12 - cw : last.x + 12;
  const cyBox = Math.max(padT, Math.min(last.y - 40, padT + ih - 44));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      {[0, 25, 50, 75, 100].map((v) => (
        <g key={v}>
          <line x1={padL} x2={w - padR} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? AXIS : GRID} />
          <text x={padL - 8} y={Y(v) + 3.5} textAnchor="end" fontSize="10.5" fill={LABEL}>
            {v}%
          </text>
        </g>
      ))}
      {labels.map((l, i) =>
        i % every === 0 || i === labels.length - 1 ? (
          <text key={`${l}${i}`} x={X(i)} y={h - 5} textAnchor={i === 0 ? "start" : i === labels.length - 1 ? "end" : "middle"} fontSize="10.5" fill={LABEL}>
            {l}
          </text>
        ) : null,
      )}
      <path d={gap} fill={behind ? RED : GREEN} opacity={0.12 * draw} />
      <path d={`${actLine} L${last.x} ${Y(0)} L${ap[0].x} ${Y(0)}Z`} fill={BLUE} opacity={0.07 * draw} />
      <path d={planLine} fill="none" stroke={LABEL} strokeWidth="1.8" strokeDasharray="5 4" opacity={draw} />
      <path d={actLine} fill="none" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
      <line x1={last.x} x2={last.x} y1={padT} y2={Y(0)} stroke={INK} strokeWidth="1" strokeDasharray="2 3" opacity={0.5 * draw} />
      {draw > 0.97 && (
        <>
          <circle cx={pp[li].x} cy={pp[li].y} r="3.4" fill="#FFFFFF" stroke={LABEL} strokeWidth="1.8" />
          <circle cx={last.x} cy={last.y} r="4.4" fill="#FFFFFF" stroke={BLUE} strokeWidth="2.6" />
        </>
      )}
      {callout && draw > 0.97 && (
        <g>
          <rect x={cxBox} y={cyBox} width={cw} height={40} rx={8} fill="#FFFFFF" stroke="#DAD6CE" />
          <text x={cxBox + 10} y={cyBox + 16} fontSize="11" fill={INK} fontWeight="600">
            Actual {Math.round(actual[li])}%
          </text>
          <text x={cxBox + 10} y={cyBox + 31} fontSize="10.5" fill={LABEL}>
            Plan {Math.round(planned[li])}%
            <tspan fill={behind ? "#A32A20" : "#17683B"} fontWeight="600">
              {"  "}
              {behind ? "−" : "+"}
              {Math.abs(Math.round(actual[li] - planned[li]))} pts
            </tspan>
          </text>
        </g>
      )}
    </svg>
  );
}

/* ———————————————— stacked horizontal bars ———————————————— */

/**
 * Stacked horizontal bars (cost by type per project or per package): a label (and a line) on the left, the
 * segments in `keys` order with hairline gaps, the total on the right. All rows share one scale.
 */
export function StackedHBars({
  rows,
  keys,
  w,
  rowH = 36,
  labelW = 128,
  valW = 72,
  fmt,
  p = 1,
  title,
}: {
  rows: readonly { label: string; sub?: string; values: readonly number[] }[];
  keys: readonly { label: string; color: string }[];
  w: number;
  rowH?: number;
  labelW?: number;
  valW?: number;
  fmt: (n: number) => string;
  p?: number;
  title: string;
}) {
  const totals = rows.map((r) => r.values.reduce((a, b) => a + b, 0));
  const max = Math.max(...totals);
  const bw = w - labelW - valW;
  const h = rows.length * rowH;
  const grow = easeOutCubic(span(p, 0.1, 0.8));
  const id = useSvgId("sb");
  const bh = 14;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      <defs>
        {rows.map((r, i) => (
          <clipPath key={i} id={`${id}${i}`}>
            <rect x={labelW} y={i * rowH + rowH / 2 - bh / 2} width={r1(Math.max(4, (totals[i] / max) * bw * grow))} height={bh} rx={4} />
          </clipPath>
        ))}
      </defs>
      {rows.map((r, i) => {
        const y = i * rowH + rowH / 2;
        let x = labelW;
        const scale = (bw / max) * grow;
        return (
          <g key={r.label}>
            <text x={0} y={y + (r.sub ? -1 : 4)} fontSize="11.5" fill={INK} fontWeight="500">
              {fit(r.label, labelW - 10, 11.5)}
            </text>
            {r.sub && (
              <text x={0} y={y + 12} fontSize="10.5" fill={LABEL}>
                {fit(r.sub, labelW - 10, 10.5)}
              </text>
            )}
            <rect x={labelW} y={y - bh / 2} width={bw} height={bh} rx={4} fill={TRACK} opacity="0.6" />
            <g clipPath={`url(#${id}${i})`}>
              {r.values.map((v, j) => {
                const sw = v * scale;
                const el = <rect key={j} x={r1(x)} y={y - bh / 2} width={r1(Math.max(0, sw - (j < r.values.length - 1 ? 1.5 : 0)))} height={bh} fill={keys[j]?.color ?? CHART[j % 6]} />;
                x += sw;
                return el;
              })}
            </g>
            <text x={w} y={y + 4} textAnchor="end" fontSize="11.5" fontWeight="600" fill={INK}>
              {fmt(totals[i])}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ———————————————— cost breakdown ———————————————— */

type Rect = { x: number; y: number; w: number; h: number };

/** Squarified treemap: rectangles in the box with areas proportional to the values, as square as it can */
export function squarify(values: readonly number[], b: Rect): Rect[] {
  const total = values.reduce((a, v) => a + v, 0) || 1;
  const area = b.w * b.h;
  const items = values.map((v, i) => ({ i, a: (v / total) * area })).sort((p, q) => q.a - p.a);
  const out: Rect[] = values.map(() => ({ x: b.x, y: b.y, w: 0, h: 0 }));
  let rest: Rect = { ...b };
  let row: { i: number; a: number }[] = [];
  const worst = (rw: { a: number }[], side: number) => {
    const s = rw.reduce((x, y) => x + y.a, 0);
    const mx = Math.max(...rw.map((r) => r.a));
    const mn = Math.min(...rw.map((r) => r.a));
    return Math.max((side * side * mx) / (s * s), (s * s) / (side * side * mn));
  };
  const lay = (rw: { i: number; a: number }[], r: Rect): Rect => {
    const s = rw.reduce((x, y) => x + y.a, 0);
    if (r.w >= r.h) {
      const cw = s / r.h;
      let yy = r.y;
      for (const it of rw) {
        const hh = it.a / cw;
        out[it.i] = { x: r.x, y: yy, w: cw, h: hh };
        yy += hh;
      }
      return { x: r.x + cw, y: r.y, w: r.w - cw, h: r.h };
    }
    const rh = s / r.w;
    let xx = r.x;
    for (const it of rw) {
      const ww = it.a / rh;
      out[it.i] = { x: xx, y: r.y, w: ww, h: rh };
      xx += ww;
    }
    return { x: r.x, y: r.y + rh, w: r.w, h: r.h - rh };
  };
  for (const it of items) {
    const side = Math.min(rest.w, rest.h);
    if (!row.length || worst([...row, it], side) <= worst(row, side)) row.push(it);
    else {
      rest = lay(row, rest);
      row = [it];
    }
  }
  if (row.length) lay(row, rest);
  return out;
}

export type CostPart = { label: string; value: number; color?: string };

/**
 * Where the money goes: `tiles` lays the packages out as proportional tiles (the name, the figure and the share in
 * white on each tile big enough to hold them); `bar` draws one stacked bar with a two-column key under it.
 */
export function CostBreakdown({ parts, w, h = 220, fmt, p = 1, title, mode = "tiles" }: { parts: readonly CostPart[]; w: number; h?: number; fmt: (n: number) => string; p?: number; title: string; mode?: "tiles" | "bar" }) {
  const clipId = useSvgId("cb");
  const total = parts.reduce((a, b) => a + b.value, 0);
  const col = (i: number) => parts[i].color ?? CHART[i % CHART.length];
  const share = (v: number) => `${Math.round((100 * v) / total)}%`;
  const fade = easeOutCubic(span(p, 0.05, 0.7));
  if (mode === "bar") {
    const keyRows = Math.ceil(parts.length / 2);
    const hh = 18 + 16 + keyRows * 24;
    const colW = (w - 16) / 2;
    let x = 0;
    return (
      <svg viewBox={`0 0 ${w} ${hh}`} style={box(w, hh)} role="img" aria-label={title}>
        <clipPath id={clipId}>
          <rect x={0} y={0} width={r1(w * fade)} height={18} rx={5} />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          {parts.map((pt, i) => {
            const sw = (pt.value / total) * w;
            const el = <rect key={pt.label} x={r1(x)} y={0} width={r1(Math.max(0, sw - (i < parts.length - 1 ? 2 : 0)))} height={18} fill={col(i)} />;
            x += sw;
            return el;
          })}
        </g>
        {parts.map((pt, i) => {
          const cx = (i % 2) * (colW + 16);
          const cy = 34 + Math.floor(i / 2) * 24 + 8;
          return (
            <g key={`k${pt.label}`}>
              <rect x={cx} y={cy - 9} width={10} height={10} rx={3} fill={col(i)} />
              <text x={cx + 16} y={cy} fontSize="11.5" fill={INK}>
                {fit(pt.label, colW - 120, 11.5)}
              </text>
              <text x={cx + colW - 40} y={cy} textAnchor="end" fontSize="11.5" fontWeight="600" fill={INK}>
                {fmt(pt.value)}
              </text>
              <text x={cx + colW} y={cy} textAnchor="end" fontSize="10.5" fill={LABEL}>
                {share(pt.value)}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }
  const g = 3;
  const tiles = squarify(
    parts.map((x) => x.value),
    { x: -g / 2, y: -g / 2, w: w + g, h: h + g },
  );
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      {tiles.map((t, i) => {
        const x = t.x + g / 2;
        const y = t.y + g / 2;
        const tw = Math.max(0, t.w - g);
        const th = Math.max(0, t.h - g);
        const big = tw >= 84 && th >= 54;
        const mid = !big && tw >= 40 && th >= 24;
        return (
          <g key={parts[i].label} opacity={fade}>
            <rect x={r1(x)} y={r1(y)} width={r1(tw)} height={r1(th)} rx={8} fill={col(i)} />
            {big && (
              <>
                <text x={r1(x + 10)} y={r1(y + 20)} fontSize="12" fontWeight="600" fill="#FFFFFF">
                  {fit(parts[i].label, tw - 20, 12)}
                </text>
                <text x={r1(x + 10)} y={r1(y + 36)} fontSize="11.5" fill="#FFFFFF">
                  {fmt(parts[i].value)}
                </text>
                <text x={r1(x + tw - 10)} y={r1(y + th - 10)} textAnchor="end" fontSize="16" fontWeight="600" fill="#FFFFFF">
                  {share(parts[i].value)}
                </text>
              </>
            )}
            {mid && (
              <text x={r1(x + 8)} y={r1(y + 17)} fontSize="11" fontWeight="600" fill="#FFFFFF">
                {share(parts[i].value)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ———————————————— budget against actual ———————————————— */

/**
 * Budget against actual by package: the budget is the track (an ink tick at its end), committed spend a light
 * blueprint, actual spend solid blueprint, any overrun past the budget red. On the right: the actual figure and
 * the variance (red over, green under).
 */
export function BudgetBars({
  rows,
  w,
  rowH = 42,
  labelW = 128,
  valW = 112,
  fmt,
  p = 1,
  title,
}: {
  rows: readonly { label: string; budget: number; actual: number; committed?: number }[];
  w: number;
  rowH?: number;
  labelW?: number;
  valW?: number;
  fmt: (n: number) => string;
  p?: number;
  title: string;
}) {
  const max = Math.max(...rows.flatMap((r) => [r.budget, r.actual, r.committed ?? 0])) * 1.04;
  const bw = w - labelW - valW;
  const h = rows.length * rowH;
  const grow = easeOutCubic(span(p, 0.1, 0.8));
  const X = (v: number) => labelW + (v / max) * bw;
  const bh = 12;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      {rows.map((r, i) => {
        const y = i * rowH + rowH / 2;
        const over = r.actual > r.budget;
        const diff = Math.abs(r.actual - r.budget);
        const a = r.actual * grow;
        return (
          <g key={r.label}>
            {i > 0 && <line x1={0} x2={w} y1={i * rowH} y2={i * rowH} stroke={GRID} />}
            <text x={0} y={y + 4} fontSize="11.5" fontWeight="500" fill={INK}>
              {fit(r.label, labelW - 10, 11.5)}
            </text>
            <rect x={labelW} y={y - bh / 2} width={r1(X(r.budget) - labelW)} height={bh} rx={3} fill={TRACK} />
            {r.committed !== undefined && <rect x={labelW} y={y - bh / 2} width={r1(X(r.committed * grow) - labelW)} height={bh} rx={3} fill="#BFD0F2" />}
            <rect x={labelW} y={y - bh / 2} width={r1(X(Math.min(a, r.budget)) - labelW)} height={bh} rx={3} fill={BLUE} />
            {over && a > r.budget && <rect x={r1(X(r.budget) - 3)} y={y - bh / 2} width={r1(X(a) - X(r.budget) + 3)} height={bh} rx={3} fill={RED} />}
            <line x1={r1(X(r.budget))} x2={r1(X(r.budget))} y1={y - bh / 2 - 4} y2={y + bh / 2 + 4} stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
            <text x={w} y={y - 2} textAnchor="end" fontSize="11.5" fontWeight="600" fill={INK}>
              {fmt(r.actual)}
            </text>
            <text x={w} y={y + 12} textAnchor="end" fontSize="10.5" fontWeight="500" fill={over ? "#A32A20" : "#17683B"}>
              {fmt(diff)} {over ? "over" : "under"}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ———————————————— cash flow ———————————————— */

/**
 * Money in against money out by period, mirrored about a zero line: in is a green area above it, out a red area
 * below, and the net (in minus out) an ink line across both, so a short month reads at a glance. Points after
 * `today` are the forecast: dashed, on a paper band labelled "Forecast". The axis is symmetric; `fmt` prints sizes.
 */
export function CashFlow({
  labels,
  inflow,
  outflow,
  w,
  h,
  fmt,
  p = 1,
  title,
  today,
  net = true,
}: {
  labels: readonly string[];
  inflow: readonly number[];
  outflow: readonly number[];
  w: number;
  h: number;
  fmt: (n: number) => string;
  p?: number;
  title: string;
  /** the index of the last actual period; later ones are forecast */
  today?: number;
  /** draw the net line (default on) */
  net?: boolean;
}) {
  const padL = 52;
  const padB = 22;
  const padT = 16;
  const padR = 8;
  const ih = h - padB - padT;
  const iw = w - padL - padR;
  const n = labels.length;
  const tk = ticks(Math.max(...inflow, ...outflow) * 1.04, 2);
  const top = tk[tk.length - 1];
  const X = (i: number) => padL + (i / (n - 1)) * iw;
  const Y = (v: number) => padT + ih / 2 - (v / top) * (ih / 2);
  const draw = easeOutCubic(span(p, 0.05, 0.85));
  const t = Math.min(n - 1, today ?? n - 1);
  const axis = [...tk.slice(1).map((v) => -v).reverse(), ...tk];
  const series = [
    { key: "in", vals: inflow, color: GREEN, sign: 1, fill: 0.14, width: 2.2 },
    { key: "out", vals: outflow, color: RED, sign: -1, fill: 0.12, width: 2.2 },
    ...(net ? [{ key: "net", vals: inflow.map((v, i) => v - outflow[i]), color: INK, sign: 1, fill: 0, width: 1.8 }] : []),
  ];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      {t < n - 1 && (
        <g>
          <rect x={X(t)} y={padT - 12} width={X(n - 1) - X(t) + padR} height={ih + 12} rx={6} fill="#F6F5F2" />
          <text x={X(t) + 8} y={padT - 1} fontSize="10.5" fontWeight="600" fill={LABEL}>
            Forecast
          </text>
        </g>
      )}
      {axis.map((v) => (
        <g key={v}>
          <line x1={padL} x2={w - padR} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? AXIS : GRID} strokeWidth={v === 0 ? 1.4 : 1} />
          <text x={padL - 8} y={Y(v) + 3.5} textAnchor="end" fontSize="10.5" fill={LABEL}>
            {v === 0 ? "0" : `${v > 0 ? "+" : "\u2212"}${fmt(Math.abs(v))}`}
          </text>
        </g>
      ))}
      {labels.map((l, i) => (
        <text key={`${l}${i}`} x={X(i)} y={h - 5} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} fontSize="10.5" fill={i === t ? INK : LABEL} fontWeight={i === t ? 600 : 400}>
          {l}
        </text>
      ))}
      {series.map((s) => {
        const pts = s.vals.map((v, i) => ({ x: X(i), y: Y(s.sign * v) }));
        const solid = monotonePath(pts.slice(0, t + 1));
        const fc = t < n - 1 ? monotonePath(pts.slice(t)) : "";
        const all = monotonePath(pts);
        return (
          <g key={s.key}>
            {s.fill > 0 && <path d={`${all} L${X(n - 1)} ${Y(0)} L${X(0)} ${Y(0)}Z`} fill={s.color} opacity={s.fill * draw} />}
            <path d={solid} fill="none" stroke={s.color} strokeWidth={s.width} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
            {fc && <path d={fc} fill="none" stroke={s.color} strokeWidth={s.width - 0.3} strokeDasharray="4 4" opacity={span(p, 0.7, 1)} />}
            {draw > 0.97 && <circle cx={pts[t].x} cy={pts[t].y} r={s.key === "net" ? 3.4 : 3.8} fill="#FFFFFF" stroke={s.color} strokeWidth="2" />}
          </g>
        );
      })}
    </svg>
  );
}
