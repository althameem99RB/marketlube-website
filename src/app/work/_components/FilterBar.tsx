"use client";

/**
 * Work index filter controls: discipline tabs (the active one becomes a
 * flat block of its colour), an Industry listbox and the Grid / Index
 * switch. Stateless — the explorer owns state (URL) and passes values +
 * callbacks. Every response is instant-ish (150 ms colour), no sliding
 * pills, no glass.
 */
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface CountedOption {
  slug: string;
  label: string;
  count: number;
  /** discipline colour (type tabs) */
  color?: string;
  /** type colour on `color` */
  ink?: string;
}

/* ———————————————— Discipline tabs ———————————————— */

export function ChipRail({
  options,
  value,
  onChange,
}: {
  options: CountedOption[];
  value: string;
  onChange: (slug: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const start = el.scrollLeft > 4;
    const end = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setEdges((e) => (e.start === start && e.end === end ? e : { start, end }));
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  // Keep the active tab inside the rail (deep links like ?type=video)
  useEffect(() => {
    const el = ref.current;
    const tab = el?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!el || !tab) return;
    const left = tab.offsetLeft - 40;
    const right = tab.offsetLeft + tab.offsetWidth - el.clientWidth + 40;
    if (el.scrollLeft > left) el.scrollTo({ left, behavior: "smooth" });
    else if (el.scrollLeft < right) el.scrollTo({ left: right, behavior: "smooth" });
  }, [value]);

  const nudge = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
  const fade = `linear-gradient(90deg, ${edges.start ? "transparent" : "#000"}, #000 40px, #000 calc(100% - 40px), ${edges.end ? "transparent" : "#000"})`;

  return (
    <div className="relative min-w-0 flex-1">
      <div
        ref={ref}
        onScroll={measure}
        role="group"
        aria-label="Filter by discipline"
        className="flex gap-0.5 overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ maskImage: fade, WebkitMaskImage: fade }}
      >
        {options.map((o) => {
          const active = value === o.slug;
          return (
            <button
              key={o.slug || "all"}
              type="button"
              aria-pressed={active}
              disabled={!active && o.count === 0}
              onClick={() => onChange(o.slug)}
              className={cn(
                "flex h-11 shrink-0 items-center gap-1 whitespace-nowrap rounded-[4px] px-3 text-[0.875rem] font-medium transition-colors duration-hover ease-hover md:px-2.5 md:pointer-fine:h-10",
                active ? "" : "text-fg-2 hover:bg-white/[0.07] hover:text-fg disabled:opacity-30",
              )}
              style={active ? { background: o.color ?? "#f5f7ff", color: o.ink ?? "#0b0d12" } : undefined}
            >
              {o.label}
              <span className={cn("tnum text-[0.75rem]", active ? "opacity-60" : "text-fg-3")}>{o.count}</span>
            </button>
          );
        })}
      </div>
      {(["start", "end"] as const).map((side) =>
        edges[side] ? (
          <button
            key={side}
            type="button"
            tabIndex={-1}
            aria-label={side === "start" ? "Scroll filters left" : "Scroll filters right"}
            onClick={() => nudge(side === "start" ? -1 : 1)}
            className={cn(
              "absolute top-1/2 hidden size-8 -translate-y-1/2 place-items-center rounded-[4px] bg-bg text-fg-2 transition-colors duration-hover hover:text-fg pointer-fine:grid",
              side === "start" ? "left-0" : "right-0",
            )}
          >
            {side === "start" ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
          </button>
        ) : null,
      )}
    </div>
  );
}

/* ———————————————— Industry listbox ———————————————— */

export function IndustryMenu({
  options,
  value,
  total,
  onChange,
}: {
  options: CountedOption[];
  value: string;
  /** count for "All industries" (respects the active discipline) */
  total: number;
  onChange: (slug: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();
  const current = options.find((o) => o.slug === value);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    const raf = requestAnimationFrame(() => {
      const el =
        list.current?.querySelector<HTMLElement>('[aria-selected="true"]') ??
        list.current?.querySelector<HTMLElement>('[role="option"]');
      el?.focus({ preventScroll: true });
    });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      cancelAnimationFrame(raf);
    };
  }, [open]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      btn.current?.focus();
      return;
    }
    if (e.key === "Tab") {
      setOpen(false);
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const opts = Array.from(
      list.current?.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ?? [],
    );
    const i = opts.indexOf(document.activeElement as HTMLElement);
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? opts.length - 1
          : e.key === "ArrowDown"
            ? Math.min(opts.length - 1, i + 1)
            : Math.max(0, i - 1);
    opts[next]?.focus();
  }

  function choose(slug: string) {
    onChange(slug);
    setOpen(false);
    btn.current?.focus({ preventScroll: true });
  }

  const all: CountedOption[] = [{ slug: "", label: "All industries", count: total }, ...options];

  return (
    <div ref={wrap} className="relative shrink-0" onKeyDown={open ? onKeyDown : undefined}>
      <button
        ref={btn}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex h-11 items-center gap-2 rounded-[4px] px-3.5 text-[0.875rem] font-medium transition-colors duration-hover ease-hover md:pointer-fine:h-10",
          current || open ? "bg-white text-[#0b0d12]" : "text-fg-2 hover:bg-white/[0.07] hover:text-fg",
        )}
      >
        <span className="whitespace-nowrap">{current ? current.label : "All industries"}</span>
        <ChevronDown aria-hidden className={cn("size-3.5", open && "rotate-180")} />
      </button>

      {open && (
        <div
          ref={list}
          id={id}
          role="listbox"
          aria-label="Filter by industry"
          data-lenis-prevent
          className="absolute left-0 top-[calc(100%+8px)] z-10 max-h-[min(60vh,460px)] w-[min(19rem,calc(100vw-2rem))] overflow-y-auto rounded-[6px] border border-line-2 bg-[#0e1119] p-1 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.8)] sm:left-auto sm:right-0"
        >
          {all.map((o) => {
            const selected = o.slug === value;
            const disabled = !selected && o.count === 0;
            return (
              <button
                key={o.slug || "all"}
                type="button"
                role="option"
                aria-selected={selected}
                aria-disabled={disabled || undefined}
                tabIndex={-1}
                onClick={() => !disabled && choose(o.slug)}
                className={cn(
                  "flex min-h-11 w-full items-center justify-between gap-3 rounded-[4px] px-3 text-left text-[0.9375rem] transition-colors duration-hover [outline-offset:-2px]",
                  selected ? "bg-white/10 text-fg" : "text-fg-2 hover:bg-white/[0.06] hover:text-fg",
                  disabled && "pointer-events-none opacity-35",
                )}
              >
                <span>{o.label}</span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="tnum text-[0.75rem] text-fg-3">{o.count}</span>
                  <Check aria-hidden className={cn("size-4 text-[#c6f432]", selected ? "opacity-100" : "opacity-0")} />
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ———————————————— Grid / Index switch ———————————————— */

export type WorkView = "grid" | "index";

export function ViewToggle({ value, onChange }: { value: WorkView; onChange: (v: WorkView) => void }) {
  return (
    <div role="group" aria-label="Layout" className="flex shrink-0 items-center">
      {(["grid", "index"] as const).map((v) => {
        const active = value === v;
        return (
          <button
            key={v}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(v)}
            className={cn(
              "flex h-11 items-center rounded-[4px] px-3 text-[0.875rem] font-medium transition-colors duration-hover ease-hover md:pointer-fine:h-10",
              active ? "text-fg underline decoration-[#c6f432] decoration-2 underline-offset-[6px]" : "text-fg-3 hover:text-fg",
            )}
          >
            {v === "grid" ? "Grid" : "Index"}
          </button>
        );
      })}
    </div>
  );
}
