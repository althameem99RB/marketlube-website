/**
 * Tailora's charts, in plain SVG and to scale (brand.md §4.3): rounded bars, an area, a donut, the kennel gauge,
 * sparklines, the weight chart and a month calendar. Each SVG's viewBox is its size in design pixels, so its text
 * matches the screen's type. Every chart draws from the intro progress `p` (0 to 1): lines draw along their length,
 * bars grow from the axis, the donut and the gauge sweep; at p = 1 (print, the tour's rest, reduced motion) they are
 * still. Server-safe.
 */
import type { CSSProperties, ReactNode } from "react";
import { easeOutCubic, span } from "./format";
import { u } from "./kit";

const LABEL = "#6B6378";
const GRID = "#EFE8DF";
const AXIS = "#DDD3C7";
const INK = "#241C33";

const box = (w: number, h: number, style?: CSSProperties): CSSProperties => ({ width: u(w), height: u(h), display: "block", overflow: "visible", ...style });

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

/** Nice axis ticks (0 and up to 4 steps) */
function ticks(max: number, steps = 4): number[] {
  const raw = max / steps;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((f) => f * mag).find((s) => s >= raw) ?? raw;
  const out: number[] = [];
  for (let v = 0; v <= max + 1e-9; v += step) out.push(v);
  if (out[out.length - 1] < max) out.push(out[out.length - 1] + step);
  return out;
}

/* ———————————————— grouped rounded bars ———————————————— */

export type BarSeries = { label: string; color: string; values: readonly number[] };

/**
 * Grouped bars over shared category labels: two series side by side (billed and collected), the highlighted
 * category's bars at full colour and the rest a little lighter, with value ticks on the left.
 */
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
  const padL = 46;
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
        const gx = padL + gw * i + gw / 2 - (bw * series.length + 4 * (series.length - 1)) / 2;
        const dim = highlight !== undefined && highlight !== i;
        return (
          <g key={l}>
            {series.map((s, j) => {
              const bh = (s.values[i] / top) * ih * grow;
              return <path key={s.label} d={barPath(gx + j * (bw + 4), padT + ih - bh, bw, bh, 5)} fill={s.color} opacity={dim ? 0.55 : 1} />;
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

/** Horizontal bars with their figures (money owed by age, stock against reorder) */
export function HBars({
  rows,
  w,
  p = 1,
  fmt,
  title,
  rowH = 34,
}: {
  rows: readonly { label: string; value: number; color: string }[];
  w: number;
  p?: number;
  fmt: (n: number) => string;
  title: string;
  rowH?: number;
}) {
  const max = Math.max(...rows.map((r) => r.value));
  const labelW = 92;
  const valW = 74;
  const bw = w - labelW - valW;
  const h = rows.length * rowH;
  const grow = easeOutCubic(span(p, 0.1, 0.8));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      {rows.map((r, i) => {
        const y = i * rowH;
        const len = Math.max(4, (r.value / max) * bw * grow);
        return (
          <g key={r.label}>
            <text x={0} y={y + rowH / 2 + 4} fontSize="11.5" fill={INK}>
              {r.label}
            </text>
            <rect x={labelW} y={y + rowH / 2 - 7} width={bw} height={14} rx={7} fill="#F6F0E8" />
            <rect x={labelW} y={y + rowH / 2 - 7} width={len} height={14} rx={7} fill={r.color} />
            <text x={w} y={y + rowH / 2 + 4} textAnchor="end" fontSize="11.5" fontWeight="600" fill={INK}>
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
export function Area({ values, w, h, color, p = 1, title, labels }: { values: readonly number[]; w: number; h: number; color: string; p?: number; title: string; labels?: readonly string[] }) {
  const padB = labels ? 18 : 2;
  const max = Math.max(...values) * 1.12;
  const min = Math.min(...values) * 0.88;
  const ih = h - padB - 4;
  const pts = values.map((v, i) => ({ x: (i / (values.length - 1)) * (w - 8) + 4, y: 4 + ih - ((v - min) / (max - min)) * ih }));
  const line = monotonePath(pts);
  const draw = easeOutCubic(span(p, 0.05, 0.85));
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      <path d={`${line} L${last.x} ${4 + ih} L${pts[0].x} ${4 + ih}Z`} fill={color} opacity={0.14 * draw} />
      <path d={line} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
      {draw > 0.97 && <circle cx={last.x} cy={last.y} r="4" fill="#FFFFFF" stroke={color} strokeWidth="2.4" />}
      {labels?.map((l, i) => (
        <text key={l} x={(i / (labels.length - 1)) * (w - 8) + 4} y={h - 3} textAnchor={i === 0 ? "start" : i === labels.length - 1 ? "end" : "middle"} fontSize="10.5" fill={LABEL}>
          {l}
        </text>
      ))}
    </svg>
  );
}

export function Spark({ values, w = 96, h = 30, color, p = 1, title }: { values: readonly number[]; w?: number; h?: number; color: string; p?: number; title: string }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const pts = values.map((v, i) => ({ x: (i / (values.length - 1)) * (w - 4) + 2, y: 2 + (h - 4) - ((v - min) / (max - min || 1)) * (h - 4) }));
  const draw = easeOutCubic(span(p, 0.1, 0.9));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      <path d={monotonePath(pts)} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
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

/** A donut of parts (small gaps between them), its centre free for a figure */
export function Donut({ parts, size = 150, thick = 20, p = 1, title, children }: { parts: readonly { value: number; color: string; label: string }[]; size?: number; thick?: number; p?: number; title: string; children?: ReactNode }) {
  const total = parts.reduce((a, b) => a + b.value, 0);
  const r = size / 2 - thick / 2;
  const c = size / 2;
  const sweep = easeOutCubic(span(p, 0.05, 0.85)) * Math.PI * 2;
  const gap = 0.045;
  let a = -Math.PI / 2;
  return (
    <div style={{ position: "relative", width: u(size), height: u(size), flex: "none" }}>
      <svg viewBox={`0 0 ${size} ${size}`} style={box(size, size)} role="img" aria-label={title}>
        <circle cx={c} cy={c} r={r} fill="none" stroke="#F6F0E8" strokeWidth={thick} />
        {parts.map((pt) => {
          const len = (pt.value / total) * Math.PI * 2;
          const a0 = a;
          a += len;
          const end = Math.min(a0 + len - gap, -Math.PI / 2 + sweep);
          if (end <= a0) return null;
          return <path key={pt.label} d={arc(c, c, r, a0, end)} fill="none" stroke={pt.color} strokeWidth={thick} strokeLinecap="round" />;
        })}
      </svg>
      {children && <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center" }}>{children}</div>}
    </div>
  );
}

/** A coordinate as the server and the browser both print it (their Math.cos and Math.sin differ in the last digit) */
const r2 = (n: number) => Number(n.toFixed(2));

/**
 * The kennel gauge: a half ring from empty to full, the share filled, the figure in the middle. The empty track is
 * a tone that shows on white and on the sky tint alike (sky at 45%), so the part not filled reads as "still free";
 * nine ticks mark every tenth inside the ring (none on the baseline, where they sat beside the caption like dashes).
 */
export function Gauge({ value, max, size = 190, thick = 18, p = 1, title, color = "#1F7CC4", track = "#C4E4FF", children }: { value: number; max: number; size?: number; thick?: number; p?: number; title: string; color?: string; track?: string; children?: ReactNode }) {
  const r = size / 2 - thick / 2;
  const c = size / 2;
  const h = size / 2 + thick / 2;
  const share = (value / max) * easeOutCubic(span(p, 0.05, 0.85));
  const a0 = Math.PI;
  const a1 = Math.PI + Math.PI * share;
  return (
    <div style={{ position: "relative", width: u(size), height: u(h + 6), flex: "none" }}>
      <svg viewBox={`0 0 ${size} ${h + 6}`} style={box(size, h + 6)} role="img" aria-label={title}>
        <path d={arc(c, c, r, Math.PI, Math.PI * 2 - 0.0001)} fill="none" stroke={track} strokeWidth={thick} strokeLinecap="round" />
        {share > 0.005 && <path d={arc(c, c, r, a0, a1)} fill="none" stroke={color} strokeWidth={thick} strokeLinecap="round" />}
        {Array.from({ length: 9 }, (_, n) => {
          const i = n + 1;
          const a = Math.PI + (Math.PI * i) / 10;
          const outer = r - thick / 2 - 6;
          const inner = outer - (i === 5 ? 7 : 4);
          return <line key={i} x1={r2(c + outer * Math.cos(a))} y1={r2(c + outer * Math.sin(a))} x2={r2(c + inner * Math.cos(a))} y2={r2(c + inner * Math.sin(a))} stroke={AXIS} strokeWidth="1.5" strokeLinecap="round" />;
        })}
      </svg>
      {children && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "grid", justifyItems: "center", textAlign: "center" }}>{children}</div>}
    </div>
  );
}

/* ———————————————— the weight chart ———————————————— */

export function WeightChart({ points, w, h, p = 1, title, unit = "kg" }: { points: readonly { at: string; kg: number }[]; w: number; h: number; p?: number; title: string; unit?: string }) {
  const padL = 34;
  const padB = 20;
  const padT = 22;
  const vals = points.map((x) => x.kg);
  const lo = Math.floor(Math.min(...vals) - 1);
  const hi = Math.ceil(Math.max(...vals) + 1);
  const ih = h - padB - padT;
  const iw = w - padL - 12;
  const pts = points.map((x, i) => ({ x: padL + 6 + (i / (points.length - 1)) * iw, y: padT + ih - ((x.kg - lo) / (hi - lo)) * ih }));
  const draw = easeOutCubic(span(p, 0.05, 0.85));
  const yt = [lo, Math.round((lo + hi) / 2), hi];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={box(w, h)} role="img" aria-label={title}>
      {yt.map((v) => {
        const y = padT + ih - ((v - lo) / (hi - lo)) * ih;
        return (
          <g key={v}>
            <line x1={padL} x2={w} y1={y} y2={y} stroke={GRID} />
            <text x={padL - 6} y={y + 3.5} textAnchor="end" fontSize="10.5" fill={LABEL}>
              {v}
            </text>
          </g>
        );
      })}
      <text x={padL - 6} y={9} textAnchor="end" fontSize="10" fill={LABEL}>
        {unit}
      </text>
      <path d={monotonePath(pts)} fill="none" stroke="#D9621A" strokeWidth="2.4" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
      {pts.map((pt, i) =>
        draw >= (i + 1) / pts.length - 0.02 ? <circle key={points[i].at} cx={pt.x} cy={pt.y} r={i === pts.length - 1 ? 4.5 : 3} fill="#FFFFFF" stroke="#D9621A" strokeWidth="2" /> : null,
      )}
      {/* the last label ends at the grid's right edge (centred on its point, it ran 20 units past the chart and touched the card's edge) */}
      {points.map((x, i) =>
        i % 2 === 1 || i === points.length - 1 ? (
          <text key={x.at} x={i === points.length - 1 ? w : pts[i].x} y={h - 4} textAnchor={i === points.length - 1 ? "end" : "middle"} fontSize="10" fill={LABEL}>
            {x.at}
          </text>
        ) : null,
      )}
    </svg>
  );
}

/* ———————————————— a month ———————————————— */

/** A month grid (Monday first) with today ringed and a coloured dot under the busy days */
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
  const h = cell * 0.82 * (rows + 1);
  const ch = cell * 0.82;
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
            {isToday && <circle cx={x} cy={y - 3} r={ch * 0.42} fill="#FF8A3D" />}
            <text x={x} y={y + 1} textAnchor="middle" fontSize="11" fill={INK} fontWeight={isToday ? 700 : 400}>
              {n}
            </text>
            {dots?.[n] && !isToday && <circle cx={x} cy={y + 7} r="2.2" fill={dots[n]} />}
          </g>
        );
      })}
    </svg>
  );
}
