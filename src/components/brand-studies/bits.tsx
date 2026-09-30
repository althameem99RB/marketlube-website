/**
 * Small shared pieces for brand studies (server).
 * - Marker: a flat colour square + a label (the section marker; no numbering)
 * - Prose: paragraphs where phones show the first and fold the rest behind
 *   "Read more" (Disclosure, open from md up, still in the HTML)
 * - Rows: the justified mixed-ratio image list (brand.module.css .rows)
 */
import type { CSSProperties, ReactNode } from "react";
import { Disclosure } from "@/components/ui/Disclosure";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";
import s from "./brand.module.css";

export function Marker({ color, children, className }: { color: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-2.5 text-[0.875rem] font-medium text-fg-3", className)}>
      <span aria-hidden className="size-2.5 shrink-0 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.2)]" style={{ background: color }} />
      {children}
    </p>
  );
}

const P = "text-pretty text-[1rem] leading-relaxed text-fg-2 md:text-[1.0625rem]";

export function Prose({ paras, className, more = "Read more" }: { paras: string[]; className?: string; more?: string }) {
  const [first, ...rest] = paras;
  return (
    <div className={cn("max-w-[60ch]", className)}>
      {first ? <p className={P}>{first}</p> : null}
      {rest.length ? (
        <Disclosure
          variant="more"
          openFrom="md"
          summary={more}
          summaryOpen="Show less"
          className="mt-1 md:mt-0"
          summaryClassName={s.phoneOnly}
          contentClassName="md:pt-0"
        >
          {rest.map((p) => (
            <p key={p.slice(0, 32)} className={cn(P, "mt-4")}>
              {p}
            </p>
          ))}
        </Disclosure>
      ) : null}
    </div>
  );
}

/** Split n items into rows following `pattern` (cycled); a lone last item joins or borrows from the row above */
function chunk(n: number, pattern: number[], merge = true) {
  const rows: number[] = [];
  let left = n;
  for (let k = 0; left > 0; k++) {
    const size = Math.min(left, pattern[k % pattern.length]);
    rows.push(size);
    left -= size;
  }
  if (merge && rows.length > 1 && rows[rows.length - 1] === 1) {
    const prev = rows.length - 2;
    if (rows[prev] >= 3) {
      rows[prev] -= 1;
      rows[prev + 1] += 1;
    } else {
      rows[prev] += 1;
      rows.pop();
    }
  }
  return rows;
}

/** Per-item width within its row: rows fill the width at one height (widths ∝ aspect ratio) */
function widths(ars: number[], pattern: number[], lone = Infinity, merge = true) {
  const out: string[] = [];
  // very wide pages (strips, panoramas) take a row of their own
  const groups: number[][] = [];
  let run: number[] = [];
  ars.forEach((ar, i) => {
    if (ar > lone) {
      if (run.length) groups.push(run);
      groups.push([i]);
      run = [];
    } else run.push(i);
  });
  if (run.length) groups.push(run);
  for (const g of groups) {
    let at = 0;
    for (const size of g.length === 1 ? [1] : chunk(g.length, pattern, merge)) {
      const row = g.slice(at, at + size);
      at += size;
      const sum = row.reduce((a, i) => a + ars[i], 0);
      for (const i of row) {
        out[i] = `calc((100% - ${row.length - 1} * var(--g)) * ${(ars[i] / sum).toFixed(5)} - 0.3px)`;
      }
    }
  }
  return out;
}

/**
 * Mixed-ratio rows from one flat list: every row fills the width at one
 * height (each cell's width ∝ its aspect ratio, rows set by `pattern`,
 * e.g. [3, 2] = three, then two, …). Phones: "wrap" = the same idea in
 * pairs (very wide pages alone), "rail" = a snap rail, one page + a peek.
 */
export function Rows({
  items,
  pattern = [3, 2],
  phone = "wrap",
  className,
  id,
  label,
}: {
  items: { key: string; ar: number; node: ReactNode }[];
  pattern?: number[];
  phone?: "wrap" | "rail";
  className?: string;
  id?: string;
  label?: string;
}) {
  const ars = items.map((it) => it.ar);
  const w = widths(ars, pattern, 2.4);
  // phones: pairs; an odd last page gets the full width
  const wsm = widths(ars, [2], 2.2, false);
  const Cell = phone === "rail" ? "li" : "div";

  return (
    <Reveal
      as={phone === "rail" ? "ul" : "div"}
      id={id}
      className={cn(s.rows, "gap-y-6 md:gap-y-8", className)}
      attrs={{
        "data-phone": phone,
        ...(phone === "rail" ? { "data-rail-track": "", "aria-label": label, tabIndex: 0 } : {}),
      }}
    >
      {items.map((it, i) => (
        <Cell key={it.key} className={s.cell} style={{ "--w": w[i], "--wsm": wsm[i], "--ar": it.ar } as CSSProperties}>
          {it.node}
        </Cell>
      ))}
    </Reveal>
  );
}
