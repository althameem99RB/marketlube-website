/**
 * Odanta's charts: plain SVG (and two small HTML grids), drawn to scale, no
 * chart library (plan §2.5.4, brand.md §6.5, the dataviz skill's mark specs).
 *
 * - Every chart is sized in design pixels (its viewBox equals its drawn size
 *   in the screen's own pixels, see `px`) and takes `p`, a draw progress from
 *   0 to 1: the viewer animates it once on view, the tour sets it from the
 *   time, and print and reduced motion get 1 (the finished chart).
 * - Flat fills only (no gradients); thin bars with 4 px rounded data ends,
 *   square on the baseline; 2 px lines; a 2 px surface gap between touching
 *   marks; markers with a 2 px surface ring; one y-axis; a legend for two or
 *   more series; gridlines, axis and labels in the chart chrome tokens
 *   (#E9EFF7, #C3D2E7, #59697E; dark #3A3A3A, #4A4A4A, #9BACC4); text in ink
 *   colours, never in a series colour. Each mark carries a <title> (the
 *   browser's hover tip) and each chart an accessible name.
 * - Colours come in as CSS values (var(--od-…)), so a chart follows the light
 *   or dark theme of its OdantaRoot.
 */
import type { CSSProperties, ReactNode } from "react";
import { TREATMENTS, slotColor, type Slot } from "./data";
import { WEEKDAYS_MON, clamp01, daysIn, dowName, easeInOutCubic, easeOutCubic, monthName, parseDay, span } from "./format";
import { cx, px } from "./kit";
import s from "./dental.module.css";

const r2 = (n: number) => Math.round(n * 100) / 100;

const LABEL: CSSProperties = { fontSize: 11, fill: "var(--od-chart-label)" };
const INK: CSSProperties = { fontSize: 11, fill: "var(--od-ink)", fontWeight: 600 };

/** A bar with a rounded data end (radius r, at the top) and a square baseline */
export function barPath(x: number, y: number, w: number, h: number, r = 4): string {
  if (h <= 0 || w <= 0) return "";
  const rr = Math.min(r, w / 2, h);
  return `M${r2(x)},${r2(y + h)}V${r2(y + rr)}A${r2(rr)},${r2(rr)} 0 0 1 ${r2(x + rr)},${r2(y)}H${r2(x + w - rr)}A${r2(rr)},${r2(rr)} 0 0 1 ${r2(x + w)},${r2(y + rr)}V${r2(y + h)}Z`;
}

/** A horizontal segment rounded only on the ends you ask for (left, right) */
function segPath(x: number, y: number, w: number, h: number, rl: number, rr: number): string {
  if (w <= 0) return "";
  const a = Math.min(rl, h / 2, w / 2);
  const b = Math.min(rr, h / 2, w / 2);
  return [
    `M${r2(x + a)},${r2(y)}`,
    `H${r2(x + w - b)}`,
    b ? `A${r2(b)},${r2(b)} 0 0 1 ${r2(x + w)},${r2(y + b)}` : "",
    `V${r2(y + h - b)}`,
    b ? `A${r2(b)},${r2(b)} 0 0 1 ${r2(x + w - b)},${r2(y + h)}` : "",
    `H${r2(x + a)}`,
    a ? `A${r2(a)},${r2(a)} 0 0 1 ${r2(x)},${r2(y + h - a)}` : "",
    `V${r2(y + a)}`,
    a ? `A${r2(a)},${r2(a)} 0 0 1 ${r2(x + a)},${r2(y)}` : "",
    "Z",
  ].join("");
}

/** A smooth line through points that never overshoots them (monotone cubic, as d3's curveMonotoneX) */
export function monotonePath(pts: [number, number][]): string {
  const n = pts.length;
  if (n === 0) return "";
  if (n === 1) return `M${r2(pts[0][0])},${r2(pts[0][1])}`;
  const dx: number[] = [];
  const m: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    dx[i] = pts[i + 1][0] - pts[i][0];
    m[i] = (pts[i + 1][1] - pts[i][1]) / dx[i];
  }
  const t: number[] = new Array(n);
  t[0] = m[0];
  t[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (m[i - 1] * m[i] <= 0) t[i] = 0;
    else {
      const w1 = 2 * dx[i] + dx[i - 1];
      const w2 = dx[i] + 2 * dx[i - 1];
      t[i] = (w1 + w2) / (w1 / m[i - 1] + w2 / m[i]);
    }
  }
  let d = `M${r2(pts[0][0])},${r2(pts[0][1])}`;
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3;
    d += `C${r2(pts[i][0] + h)},${r2(pts[i][1] + h * t[i])} ${r2(pts[i + 1][0] - h)},${r2(pts[i + 1][1] - h * t[i + 1])} ${r2(pts[i + 1][0])},${r2(pts[i + 1][1])}`;
  }
  return d;
}

/* ———————————————— Bars: billed against collected (ref-4's highlighted bar) ———————————————— */

export type Series = { label: string; color: string };

/**
 * Grouped thin bars, one group per label, one bar per series (billed in
 * slate-300 against collected in periwinkle-500), on one y-axis with ticks.
 * `highlight` marks one group (ref-4): a dot with a surface ring on its last
 * bar and a charcoal tag above it. A legend sits above the plot.
 */
export function Bars({
  data,
  series,
  w,
  h,
  max,
  ticks,
  tickLabel = (v) => String(v),
  valueLabel = (v) => String(v),
  highlight,
  tag,
  barW = 12,
  gap = 2,
  p = 1,
  label,
  legend = true,
}: {
  data: readonly { label: string; values: readonly number[] }[];
  series: readonly Series[];
  w: number;
  h: number;
  max: number;
  ticks?: readonly number[];
  tickLabel?: (v: number) => string;
  valueLabel?: (v: number) => string;
  highlight?: number;
  tag?: string;
  barW?: number;
  gap?: number;
  p?: number;
  label: string;
  legend?: boolean;
}) {
  const padL = ticks ? 50 : 4;
  const padR = 6;
  const padT = (legend && series.length > 1 ? 22 : 4) + (tag ? 32 : 10);
  const padB = 22;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const base = padT + ih;
  const k = series.length;
  const slot = iw / data.length;
  const gw = k * barW + (k - 1) * gap;
  const y = (v: number) => base - (ih * v) / max;
  const hi = highlight !== undefined ? data[highlight] : undefined;
  const hiLocal = highlight !== undefined ? easeOutCubic(clamp01((p - highlight * 0.06) / 0.64)) : 0;
  return (
    <svg className={s.chartSvg} viewBox={`0 0 ${w} ${h}`} style={{ width: px(w), height: px(h) }} role="img" aria-label={label}>
      {legend && k > 1 && (
        <g>
          {series.reduce<{ x: number; el: ReactNode[] }>(
            (acc, se, i) => {
              acc.el.push(
                <g key={i} transform={`translate(${r2(acc.x)} 4)`}>
                  <rect width="8" height="8" y="1" rx="2.5" style={{ fill: se.color }} />
                  <text x="13" y="8.6" style={{ fontSize: 11, fill: "var(--od-ink-2)" }}>
                    {se.label}
                  </text>
                </g>,
              );
              acc.x += 13 + se.label.length * 6.1 + 16;
              return acc;
            },
            { x: padL, el: [] },
          ).el}
        </g>
      )}
      {(ticks ?? [0]).map((v) => (
        <g key={v}>
          <line x1={padL} x2={w - padR} y1={r2(y(v))} y2={r2(y(v))} style={{ stroke: v === 0 ? "var(--od-chart-axis)" : "var(--od-chart-grid)", strokeWidth: 1 }} />
          {ticks && (
            <text x={padL - 8} y={r2(y(v)) + 3.6} textAnchor="end" style={LABEL}>
              {tickLabel(v)}
            </text>
          )}
        </g>
      ))}
      {data.map((d, i) => {
        const x0 = padL + slot * i + (slot - gw) / 2;
        const local = easeOutCubic(clamp01((p - i * 0.06) / 0.64));
        const on = i === highlight;
        return (
          <g key={d.label}>
            {d.values.map((v, j) => {
              const bh = Math.max(0, (ih * v) / max) * local;
              return (
                <path key={j} d={barPath(x0 + j * (barW + gap), base - bh, barW, bh, 4)} style={{ fill: series[j].color }}>
                  <title>{`${series[j].label}, ${d.label}: ${valueLabel(v)}`}</title>
                </path>
              );
            })}
            <text x={r2(x0 + gw / 2)} y={h - 6} textAnchor="middle" style={on ? INK : LABEL}>
              {d.label}
            </text>
          </g>
        );
      })}
      {hi && hiLocal > 0 && (() => {
        const j = k - 1;
        const x0 = padL + slot * highlight! + (slot - gw) / 2;
        const bx = x0 + j * (barW + gap) + barW / 2;
        const top = base - Math.max(0, (ih * hi.values[j]) / max) * hiLocal;
        const peak = base - (ih * Math.max(...hi.values)) / max;
        const o = easeOutCubic(span(hiLocal, 0.6, 1));
        const tw = tag ? tag.length * 6.1 + 20 : 0;
        const tx = Math.max(padL, Math.min(w - padR - tw, x0 + gw / 2 - tw / 2));
        return (
          <g opacity={r2(o)}>
            <circle cx={r2(bx)} cy={r2(top)} r="4.5" style={{ fill: series[j].color, stroke: "var(--od-card)", strokeWidth: 2 }} />
            {tag && (
              <g transform={`translate(${r2(tx)} ${r2(peak - 32 + (1 - o) * 4)})`}>
                <rect width={r2(tw)} height="22" rx="11" style={{ fill: "var(--od-btn)" }} />
                <text x={r2(tw / 2)} y="15" textAnchor="middle" style={{ fontSize: 11, fontWeight: 600, fill: "var(--od-on-btn)" }}>
                  {tag}
                </text>
              </g>
            )}
          </g>
        );
      })()}
    </svg>
  );
}

/* ———————————————— Donut ———————————————— */

/** A donut of parts (call outcomes, expenses), drawn clockwise from the top with a 2 px gap; `children` sit in the middle */
export function Donut({
  segments,
  size,
  thickness,
  p = 1,
  label,
  children,
  gap = 2,
}: {
  segments: readonly { value: number; color: string; label?: string }[];
  size: number;
  thickness: number;
  p?: number;
  label: string;
  children?: ReactNode;
  gap?: number;
}) {
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((a, x) => a + x.value, 0) || 1;
  const sweep = c * easeInOutCubic(p);
  let start = 0;
  return (
    <div style={{ position: "relative", width: px(size), height: px(size), flex: "none" }}>
      <svg className={s.chartSvg} viewBox={`0 0 ${size} ${size}`} style={{ width: "100%", height: "100%", transform: "rotate(-90deg)" }} role="img" aria-label={label}>
        <circle cx={size / 2} cy={size / 2} r={r} style={{ fill: "none", stroke: "var(--od-line)", strokeWidth: thickness }} />
        {segments.map((x, i) => {
          const len = (x.value / total) * c;
          const shown = Math.max(0, Math.min(len - gap, sweep - start));
          const el = (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              strokeDasharray={`${r2(shown)} ${r2(c)}`}
              strokeDashoffset={r2(-start)}
              style={{ fill: "none", stroke: x.color, strokeWidth: thickness }}
            >
              {x.label && <title>{`${x.label}: ${x.value}`}</title>}
            </circle>
          );
          start += len;
          return el;
        })}
      </svg>
      {children && <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center" }}>{children}</div>}
    </div>
  );
}

/* ———————————————— Sparkline (SafarDesk's, flat) ———————————————— */

/** A small line with a flat 10% wash under it and an end dot with a surface ring */
export function Spark({ values, w, h, color = "var(--od-peri-500)", p = 1, label }: { values: readonly number[]; w: number; h: number; color?: string; p?: number; label?: string }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pad = 4;
  const x = (i: number) => pad + ((w - pad * 2) * i) / (values.length - 1);
  const y = (v: number) => pad + (h - pad * 2) * (1 - (v - min) / (max - min || 1));
  const pts = values.map((v, i) => [x(i), y(v)] as [number, number]);
  const line = monotonePath(pts);
  const area = `${line}L${r2(x(values.length - 1))},${h}L${r2(x(0))},${h}Z`;
  const draw = easeInOutCubic(p);
  const reveal = r2(w * draw + 2);
  const [lx, ly] = pts[pts.length - 1];
  return (
    <svg className={s.chartSvg} viewBox={`0 0 ${w} ${h}`} style={{ width: px(w), height: px(h) }} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <svg x="0" y="-8" width={reveal} height={h + 16} viewBox={`0 -8 ${reveal} ${h + 16}`} overflow="hidden">
        <path d={area} style={{ fill: color, fillOpacity: 0.1 }} />
        <path d={line} style={{ fill: "none", stroke: color, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }} />
      </svg>
      <circle cx={r2(lx)} cy={r2(ly)} r="3.5" opacity={r2(span(p, 0.85, 1))} style={{ fill: color, stroke: "var(--od-card)", strokeWidth: 2 }} />
    </svg>
  );
}

/* ———————————————— Gauge (ref-6's arc) ———————————————— */

/**
 * An arc gauge (chair use, recalls booked, plans accepted): a track arc and
 * the value arc with an end dot, `sweep` degrees around the top (180 is a
 * half circle). `children` (the figure) sit centred at the bottom.
 */
export function Gauge({
  value,
  size,
  thickness = 10,
  sweep = 200,
  color = "var(--od-peri-500)",
  p = 1,
  label,
  children,
}: {
  value: number;
  size: number;
  thickness?: number;
  sweep?: number;
  color?: string;
  p?: number;
  label: string;
  children?: ReactNode;
}) {
  const pad = thickness * 0.6 + 3;
  const r = size / 2 - pad;
  const cx = size / 2;
  const cy = pad + r;
  const below = sweep > 180 ? r * Math.sin(((sweep - 180) / 2) * (Math.PI / 180)) : 0;
  const H = cy + below + pad;
  const rad = (d: number) => (d * Math.PI) / 180;
  const pt = (d: number): [number, number] => [cx + r * Math.cos(rad(d)), cy - r * Math.sin(rad(d))];
  const a0 = 90 + sweep / 2;
  const a1 = 90 - sweep / 2;
  const v = clamp01(value) * easeOutCubic(p);
  const av = a0 - sweep * v;
  const arc = (from: number, to: number) => {
    const [x0, y0] = pt(from);
    const [x1, y1] = pt(to);
    return `M${r2(x0)},${r2(y0)}A${r2(r)},${r2(r)} 0 ${from - to > 180 ? 1 : 0} 1 ${r2(x1)},${r2(y1)}`;
  };
  const [dx, dy] = pt(av);
  return (
    <div style={{ position: "relative", width: px(size), height: px(H), flex: "none" }}>
      <svg className={s.chartSvg} viewBox={`0 0 ${size} ${r2(H)}`} style={{ width: "100%", height: "100%" }} role="img" aria-label={label}>
        <path d={arc(a0, a1)} style={{ fill: "none", stroke: "var(--od-line)", strokeWidth: thickness, strokeLinecap: "round" }} />
        {v > 0.001 && <path d={arc(a0, av)} style={{ fill: "none", stroke: color, strokeWidth: thickness, strokeLinecap: "round" }} />}
        {v > 0.001 && <circle cx={r2(dx)} cy={r2(dy)} r={r2(thickness * 0.62)} style={{ fill: color, stroke: "var(--od-card)", strokeWidth: 2.5 }} />}
      </svg>
      {children && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: px(below > 0 ? below * 0.35 : 0), display: "grid", placeItems: "center", textAlign: "center" }}>{children}</div>
      )}
    </div>
  );
}

/* ———————————————— Stacked bar (visits by status, the payment split, money owed by age) ———————————————— */

/** One thin horizontal bar in parts, 2 px surface gaps between them, 4 px rounded outer ends; it fills left to right with p */
export function StackBar({
  segments,
  w,
  h = 10,
  p = 1,
  label,
  gap = 2,
  radius = 4,
}: {
  segments: readonly { value: number; color: string; label?: string }[];
  w: number;
  h?: number;
  p?: number;
  label: string;
  gap?: number;
  radius?: number;
}) {
  const parts = segments.filter((x) => x.value > 0);
  const total = parts.reduce((a, x) => a + x.value, 0) || 1;
  const avail = w - gap * (parts.length - 1);
  const drawn = w * easeOutCubic(p);
  let x = 0;
  return (
    <svg className={s.chartSvg} viewBox={`0 0 ${w} ${h}`} style={{ width: px(w), height: px(h) }} role="img" aria-label={label}>
      <rect width={w} height={h} rx={Math.min(radius, h / 2)} style={{ fill: "var(--od-line)" }} opacity={p < 1 ? 1 : 0} />
      {parts.map((seg, i) => {
        const sw = (avail * seg.value) / total;
        const vis = Math.max(0, Math.min(sw, drawn - x));
        const d = segPath(x, 0, vis, h, i === 0 ? radius : 0, i === parts.length - 1 && vis >= sw - 0.01 ? radius : 0);
        const el = d ? (
          <path key={i} d={d} style={{ fill: seg.color }}>
            {seg.label && <title>{`${seg.label}: ${seg.value}`}</title>}
          </path>
        ) : null;
        x += sw + gap;
        return el;
      })}
    </svg>
  );
}

/* ———————————————— Stepped bars (ref-6: new patients by source) ———————————————— */

/** Columns side by side with a 2 px gap, each its value above and its label below, one series in one colour */
export function SteppedBars({
  data,
  w,
  h,
  max,
  color = "var(--od-peri-500)",
  colors,
  p = 1,
  label,
  valueLabel = (v) => String(v),
  gap = 2,
}: {
  data: readonly { label: string; value: number }[];
  w: number;
  h: number;
  max?: number;
  color?: string;
  colors?: readonly string[];
  p?: number;
  label: string;
  valueLabel?: (v: number) => string;
  gap?: number;
}) {
  const padT = 22;
  const padB = 20;
  const ih = h - padT - padB;
  const base = padT + ih;
  const top = max ?? Math.max(...data.map((d) => d.value));
  const cw = (w - gap * (data.length - 1)) / data.length;
  return (
    <svg className={s.chartSvg} viewBox={`0 0 ${w} ${h}`} style={{ width: px(w), height: px(h) }} role="img" aria-label={label}>
      <line x1="0" x2={w} y1={base + 0.5} y2={base + 0.5} style={{ stroke: "var(--od-chart-axis)", strokeWidth: 1 }} />
      {data.map((d, i) => {
        const local = easeOutCubic(clamp01((p - i * 0.06) / 0.64));
        const bh = Math.max(0, (ih * d.value) / top) * local;
        const x = i * (cw + gap);
        return (
          <g key={d.label}>
            <path d={barPath(x, base - bh, cw, bh, 4)} style={{ fill: colors?.[i] ?? color }}>
              <title>{`${d.label}: ${valueLabel(d.value)}`}</title>
            </path>
            <text x={r2(x + cw / 2)} y={r2(base - bh - 7)} textAnchor="middle" opacity={r2(span(local, 0.5, 1))} style={{ fontSize: 12, fontWeight: 600, fill: "var(--od-ink)" }}>
              {valueLabel(d.value)}
            </text>
            <text x={r2(x + cw / 2)} y={h - 5} textAnchor="middle" style={LABEL}>
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ———————————————— Week strip (ref-4: today ringed) ———————————————— */

/** A row of days: weekday and date, today ringed, the selected day filled periwinkle, closed days faded, up to 3 dots */
export function WeekStrip({
  days,
  today,
  selected,
  w,
  onSelect,
  label = "Week",
  style,
}: {
  days: readonly { iso: string; dots?: number; closed?: boolean }[];
  today?: string;
  selected?: string;
  w?: number;
  onSelect?: (iso: string) => void;
  label?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={s.week} style={{ width: w ? px(w) : undefined, ...style }} role={onSelect ? "listbox" : "list"} aria-label={label}>
      {days.map((d) => {
        const { d: date, dow } = parseDay(d.iso);
        const cls = cx(s.weekDay, d.iso === today && s.weekToday, d.iso === selected && s.weekSel, d.closed && s.weekClosed);
        const inner = (
          <>
            <span className={s.weekDow}>{dowName(dow)}</span>
            <span className={s.weekDate}>{date}</span>
            <span className={s.weekDots} aria-hidden>
              {Array.from({ length: Math.min(3, d.dots ?? 0) }, (_, i) => (
                <i key={i} />
              ))}
            </span>
          </>
        );
        return onSelect && !d.closed ? (
          <button key={d.iso} type="button" role="option" aria-selected={d.iso === selected} className={cls} onClick={() => onSelect(d.iso)}>
            {inner}
          </button>
        ) : (
          <span key={d.iso} role="listitem" className={cls} aria-current={d.iso === today ? "date" : undefined}>
            {inner}
          </span>
        );
      })}
    </div>
  );
}

/* ———————————————— Mini month (ref-3, ref-6: dots by load or by treatment, closed days grey, a legend) ———————————————— */

/**
 * A month grid. `mode` "load": one periwinkle dot per open day, sized by its
 * load (0 to 1); "treatment": up to three dots in the day's treatment
 * colours. Today is filled charcoal, closed days are grey. `legend` true
 * prints the keys the month uses; or pass your own.
 */
export function MiniMonth({
  year,
  month,
  today,
  days = {},
  closed = [],
  mode = "load",
  weekStart = "mon",
  w,
  legend = true,
  title,
  label,
  style,
}: {
  year: number;
  month: number;
  today?: number;
  days?: Readonly<Record<number, { load?: number; slots?: readonly Slot[] }>>;
  closed?: readonly number[];
  mode?: "load" | "treatment";
  weekStart?: "mon" | "sun";
  w?: number;
  legend?: boolean | readonly { label: string; color: string }[];
  title?: ReactNode;
  label?: string;
  style?: CSSProperties;
}) {
  const n = daysIn(year, month);
  const first = parseDay(`${year}-${String(month).padStart(2, "0")}-01`).dow;
  const lead = weekStart === "mon" ? (first + 6) % 7 : first;
  const heads = weekStart === "mon" ? WEEKDAYS_MON.map((d) => d.slice(0, 2)) : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const used = new Set<Slot>();
  for (const k of Object.keys(days)) for (const sl of days[Number(k)]?.slots ?? []) used.add(sl);
  const keys: readonly { label: string; color: string; size?: number }[] =
    legend === true
      ? mode === "treatment"
        ? TREATMENTS.filter((t) => used.has(t.slot)).map((t) => ({ label: t.short, color: t.color }))
        : [
            { label: "Fewer visits", color: "var(--od-peri-500)", size: 4 },
            { label: "More visits", color: "var(--od-peri-500)", size: 7 },
          ]
      : legend || [];
  return (
    <div className={s.month} style={{ width: w ? px(w) : undefined, ...style }} role="group" aria-label={label ?? `${monthName(month)} ${year}`}>
      {title !== null && <div className={s.monthHead}>{title ?? `${monthName(month)} ${year}`}</div>}
      <div className={s.monthGrid}>
        {heads.map((d) => (
          <span key={d} className={s.monthDow} aria-hidden>
            {d}
          </span>
        ))}
        {Array.from({ length: lead }, (_, i) => (
          <span key={`b${i}`} aria-hidden />
        ))}
        {Array.from({ length: n }, (_, i) => {
          const day = i + 1;
          const info = days[day];
          const isClosed = closed.includes(day);
          const load = clamp01(info?.load ?? 0);
          return (
            <span
              key={day}
              className={cx(s.monthDay, day === today && s.monthToday, isClosed && s.monthClosed)}
              title={isClosed ? `${day}: closed` : undefined}
              aria-label={isClosed ? `${day}, closed` : undefined}
            >
              <span className={s.monthNum}>{day}</span>
              <span className={s.monthDots} aria-hidden>
                {!isClosed && mode === "load" && info?.load !== undefined && (
                  <i style={{ width: px(r2(3 + 4 * load)), height: px(r2(3 + 4 * load)), background: "var(--od-peri-500)" }} />
                )}
                {!isClosed && mode === "treatment" && (info?.slots ?? []).slice(0, 3).map((sl, j) => <i key={j} style={{ width: px(4), height: px(4), background: slotColor(sl) }} />)}
              </span>
            </span>
          );
        })}
      </div>
      {(keys.length > 0 || closed.length > 0) && legend !== false && (
        <div className={s.monthLegend}>
          {keys.map((k) => (
            <span key={k.label}>
              <i style={{ background: k.color, ...(k.size ? { width: px(k.size), height: px(k.size) } : null) }} aria-hidden />
              {k.label}
            </span>
          ))}
          {closed.length > 0 && (
            <span>
              <i className={s.closedKey} aria-hidden />
              Closed
            </span>
          )}
        </div>
      )}
    </div>
  );
}
