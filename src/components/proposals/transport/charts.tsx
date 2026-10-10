/**
 * SafarDesk charts: plain SVG, drawn to scale, no chart library.
 *
 * Every chart is sized in design pixels (its viewBox equals its drawn size in
 * the screen's own pixels, see `px`), and takes `p`, a draw progress from 0
 * to 1: the interactive screens animate it once on view, the tour sets it
 * from the time, and print and no-JS readers get 1 (the finished chart).
 * `uid` keeps gradient and clip ids unique when a screen is on the page twice.
 *
 * Soft fills (the area chart, the sparklines) draw twice: the gradient on
 * screen, a flat tint on paper (sd.module.css .fillSoft and .fillFlat).
 * Apple's PDF engine (Preview, and Files, Mail and Safari on iPhone and
 * iPad) drew the printed alpha gradients as boxy bands with a white seam
 * through the area chart (review round 1, 10 Oct 2026); a flat fill at a
 * fixed opacity prints the same in every reader.
 */
import { clamp01, easeInOutCubic, easeOutCubic, span } from "./format";
import sd from "./sd.module.css";

/** A length in the screen's design pixels (1 px of the 1280 or 390 wide design) */
export const px = (n: number) => `calc(var(--sdpx) * ${n})`;

const r2 = (n: number) => Math.round(n * 100) / 100;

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

/* ———————————————— Area chart ———————————————— */

export function AreaChart({
  uid,
  data,
  w,
  h,
  max,
  ticks,
  tickLabel,
  tag,
  color = "#3448E8",
  p = 1,
  label,
}: {
  uid: string;
  data: { label: string; value: number }[];
  w: number;
  h: number;
  max: number;
  ticks: number[];
  tickLabel: (v: number) => string;
  /** The highlighted last point's label */
  tag: string;
  color?: string;
  p?: number;
  label: string;
}) {
  const padL = 40;
  const padR = 16;
  const padT = 40;
  const padB = 30;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const n = data.length;
  const x = (i: number) => padL + (iw * i) / (n - 1);
  const y = (v: number) => padT + ih - (ih * v) / max;
  const pts = data.map((d, i) => [x(i), y(d.value)] as [number, number]);
  const line = monotonePath(pts);
  const base = padT + ih;
  const area = `${line}L${r2(x(n - 1))},${r2(base)}L${r2(x(0))},${r2(base)}Z`;
  const draw = easeInOutCubic(span(p, 0, 0.8));
  const reveal = padL - 4 + (iw + 12) * draw;
  const end = easeOutCubic(span(p, 0.72, 1));
  const [lx, ly] = pts[n - 1];
  const tagW = tag.length * 6.4 + 22;
  const tagX = Math.min(lx - tagW / 2, w - tagW - 2);
  const tagY = ly - 40;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: px(w), height: px(h) }} role="img" aria-label={label}>
      <defs>
        <linearGradient id={`${uid}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.2" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${uid}-clip`}>
          <rect x="0" y="0" width={r2(Math.max(0, reveal))} height={h} />
        </clipPath>
      </defs>
      {ticks.map((v) => (
        <g key={v}>
          <line x1={padL} x2={w - padR} y1={r2(y(v))} y2={r2(y(v))} stroke="#EEF0F4" strokeWidth="1" strokeDasharray={v === 0 ? undefined : "3 5"} />
          <text x={padL - 10} y={r2(y(v)) + 4} textAnchor="end" fontSize="11" fill="#667085">
            {tickLabel(v)}
          </text>
        </g>
      ))}
      {data.map((d, i) => (
        <text
          key={d.label}
          x={r2(x(i))}
          y={h - 8}
          textAnchor="middle"
          fontSize="11"
          fill={i === n - 1 ? "#101828" : "#667085"}
          fontWeight={i === n - 1 ? 600 : 400}
        >
          {d.label}
        </text>
      ))}
      <g clipPath={`url(#${uid}-clip)`}>
        <path d={area} fill={`url(#${uid}-fill)`} className={sd.fillSoft} />
        <path d={area} fill={color} fillOpacity="0.12" className={sd.fillFlat} />
        <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g opacity={end}>
        <line x1={r2(lx)} x2={r2(lx)} y1={r2(ly)} y2={base} stroke={color} strokeOpacity="0.35" strokeWidth="1.25" strokeDasharray="3 4" />
        <circle cx={r2(lx)} cy={r2(ly)} r={11 * end} fill={color} fillOpacity="0.12" />
        <circle cx={r2(lx)} cy={r2(ly)} r="5" fill="#fff" stroke={color} strokeWidth="2.5" />
        <g transform={`translate(${r2(tagX)} ${r2(tagY + (1 - end) * 6)})`}>
          <rect width={r2(tagW)} height="26" rx="8" fill="#101828" />
          <text x={r2(tagW / 2)} y="17.5" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#fff">
            {tag}
          </text>
        </g>
      </g>
    </svg>
  );
}

/* ———————————————— Donut ———————————————— */

export function Donut({
  segments,
  size,
  thickness,
  p = 1,
  label,
  children,
}: {
  segments: { value: number; color: string }[];
  size: number;
  thickness: number;
  p?: number;
  label: string;
  children?: React.ReactNode;
}) {
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((a, s) => a + s.value, 0);
  const gap = 3;
  const sweep = c * easeInOutCubic(p);
  let start = 0;
  return (
    <div style={{ position: "relative", width: px(size), height: px(size) }}>
      <svg viewBox={`0 0 ${size} ${size}`} style={{ width: "100%", height: "100%", transform: "rotate(-90deg)" }} role="img" aria-label={label}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F2F4F7" strokeWidth={thickness} />
        {segments.map((s, i) => {
          const len = (s.value / total) * c;
          const shown = Math.max(0, Math.min(len - gap, sweep - start));
          const el = (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth={thickness}
              strokeDasharray={`${r2(shown)} ${r2(c)}`}
              strokeDashoffset={r2(-start)}
            />
          );
          start += len;
          return el;
        })}
      </svg>
      {children && (
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center" }}>{children}</div>
      )}
    </div>
  );
}

/* ———————————————— Rounded bars ———————————————— */

export function Bars({
  data,
  w,
  h,
  max,
  p = 1,
  color = "#9DBCFA",
  hiColor = "#3448E8",
  highlight = [],
  valueLabel,
  barW = 22,
  label,
  hover,
}: {
  data: { label: string; value: number }[];
  w: number;
  h: number;
  max: number;
  p?: number;
  color?: string;
  hiColor?: string;
  highlight?: number[];
  valueLabel: (v: number) => string;
  barW?: number;
  label: string;
  /** A bar to call out with a tooltip (the tour's hover) */
  hover?: { index: number; text: string; o: number };
}) {
  const padT = 26;
  const padB = 28;
  const ih = h - padT - padB;
  const slot = w / data.length;
  const base = padT + ih;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: px(w), height: px(h) }} role="img" aria-label={label}>
      <line x1="0" x2={w} y1={base + 0.5} y2={base + 0.5} stroke="#EEF0F4" />
      {data.map((d, i) => {
        const cx = slot * i + slot / 2;
        // each bar starts a little after the one before it
        const local = easeOutCubic(clamp01((p - i * 0.045) / 0.68));
        const bh = Math.max(0, (ih * d.value) / max) * local;
        const hi = highlight.includes(i);
        const rx = Math.min(barW / 2, bh / 2);
        return (
          <g key={d.label}>
            <rect x={r2(cx - barW / 2)} y={padT} width={barW} height={ih} rx={barW / 2} fill="#F3F5F9" />
            {bh > 0.5 && <rect x={r2(cx - barW / 2)} y={r2(base - bh)} width={barW} height={r2(bh)} rx={r2(rx)} fill={hi ? hiColor : color} />}
            <text
              x={r2(cx)}
              y={r2(base - bh - 8)}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight={hi ? 600 : 500}
              fill={hi ? "#101828" : "#475467"}
              opacity={easeOutCubic(span(local, 0.6, 1))}
            >
              {valueLabel(d.value)}
            </text>
            <text x={r2(cx)} y={h - 8} textAnchor="middle" fontSize="10.5" fill={hi ? "#101828" : "#667085"} fontWeight={hi ? 600 : 400}>
              {d.label}
            </text>
          </g>
        );
      })}
      {hover && hover.o > 0 && (() => {
        const d = data[hover.index];
        const cx = slot * hover.index + slot / 2;
        const bh = (ih * d.value) / max;
        const tw = hover.text.length * 6.2 + 20;
        const tx = Math.max(2, Math.min(w - tw - 2, cx - tw / 2));
        return (
          <g opacity={hover.o} transform={`translate(0 ${r2((1 - hover.o) * 4)})`}>
            <rect x={r2(tx)} y={r2(base - bh - 44)} width={r2(tw)} height="24" rx="8" fill="#101828" />
            <text x={r2(tx + tw / 2)} y={r2(base - bh - 28)} textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff">
              {hover.text}
            </text>
          </g>
        );
      })()}
    </svg>
  );
}

/* ———————————————— Sparkline ———————————————— */

export function Spark({ uid, values, w, h, color, p = 1 }: { uid: string; values: number[]; w: number; h: number; color: string; p?: number }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pad = 4;
  const x = (i: number) => pad + ((w - pad * 2) * i) / (values.length - 1);
  const y = (v: number) => pad + (h - pad * 2) * (1 - (v - min) / (max - min || 1));
  const pts = values.map((v, i) => [x(i), y(v)] as [number, number]);
  const line = monotonePath(pts);
  const area = `${line}L${r2(x(values.length - 1))},${h}L${r2(x(0))},${h}Z`;
  const draw = easeInOutCubic(p);
  const [lx, ly] = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: px(w), height: px(h) }} aria-hidden>
      <defs>
        <linearGradient id={`${uid}-sp`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${uid}-spc`}>
          <rect x="0" y="0" width={r2(w * draw + 2)} height={h} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-spc)`}>
        <path d={area} fill={`url(#${uid}-sp)`} className={sd.fillSoft} />
        <path d={area} fill={color} fillOpacity="0.13" className={sd.fillFlat} />
        <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <circle cx={r2(lx)} cy={r2(ly)} r="3" fill="#fff" stroke={color} strokeWidth="2" opacity={span(p, 0.85, 1)} />
    </svg>
  );
}
