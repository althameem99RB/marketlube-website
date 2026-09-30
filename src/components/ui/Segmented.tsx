"use client";

/**
 * Segmented (client leaf) — phone tabs where "one group at a time" is the
 * point (only adopter: the home services, Grow · Brand · Build). Mobile
 * plan §5.3. Every panel is server-rendered and stays in the DOM.
 *
 *   <Segmented
 *     label="Services by pillar"
 *     tabs={[
 *       { id: "grow", label: "Grow", tone: "#c6f432" },
 *       { id: "brand", label: "Brand", tone: "#ff6b2c" },
 *       { id: "build", label: "Build", tone: "#4cc9ff" },
 *     ]}
 *     from="lg"
 *     panelDisplay="contents"
 *     panelsClassName="lg:grid lg:grid-cols-4 lg:gap-3"
 *   >
 *     <GrowTiles />  <BrandTiles />  <BuildTiles />   ← one child per tab, in order
 *   </Segmented>
 *
 * Props
 *   label            accessible name of the tablist (required)
 *   tabs             { id, label, tone? }[] — tone = optional colour square
 *   children         the panels: one child per tab, same order
 *   from             "sm" | "md" | "lg" (default "lg") — from this width up
 *                    the tablist hides and every panel shows (desktop layout
 *                    unchanged); "none" keeps tabs at every width
 *   panelDisplay     how panels lay out once all show: "block" (default) or
 *                    "contents" (the panel wrappers vanish, so their children
 *                    flow straight into panelsClassName's grid)
 *   defaultIndex     initially active tab (default 0)
 *   className · tablistClassName · panelsClassName · panelClassName
 *
 * Behaviour: role="tablist" of 44 px segments, lime underline on the active
 * one (as the header's active link); ← → Home End move and activate
 * (roving tabIndex). Inactive panels: data-state="inactive" hides them from
 * the first paint (globals.css), then hidden="until-found" takes over where
 * supported, so find-in-page (and its beforematch event) opens the right
 * tab. Nothing is fetched or mounted on tap.
 */
import { Children, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type From = "sm" | "md" | "lg" | "none";

const PANEL_DESKTOP: Record<From, Record<"block" | "contents", string>> = {
  sm: { block: "", contents: "sm:contents" },
  md: { block: "", contents: "md:contents" },
  lg: { block: "", contents: "lg:contents" },
  none: { block: "", contents: "" },
};

export interface SegmentedTab {
  id: string;
  label: ReactNode;
  /** Optional colour square before the label */
  tone?: string;
}

export function Segmented({
  label,
  tabs,
  children,
  from = "lg",
  panelDisplay = "block",
  defaultIndex = 0,
  className,
  tablistClassName,
  panelsClassName,
  panelClassName,
}: {
  label: string;
  tabs: SegmentedTab[];
  children: ReactNode;
  from?: From;
  panelDisplay?: "block" | "contents";
  defaultIndex?: number;
  className?: string;
  tablistClassName?: string;
  panelsClassName?: string;
  panelClassName?: string;
}) {
  const uid = useId();
  const panels = Children.toArray(children);
  const [active, setActive] = useState(Math.min(Math.max(0, defaultIndex), tabs.length - 1));
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const tabId = (i: number) => `seg${uid}t${i}`;
  const panelId = (i: number) => `seg${uid}p${i}`;

  // Inactive panels → hidden="until-found" (find-in-page can still open them)
  useEffect(() => {
    const supported = "onbeforematch" in document.body;
    panelRefs.current.forEach((el, i) => {
      if (!el) return;
      if (i === active) el.removeAttribute("hidden");
      else if (supported) el.setAttribute("hidden", "until-found");
    });
  }, [active]);

  // A find-in-page match inside a folded panel switches to its tab
  useEffect(() => {
    const els = panelRefs.current;
    const offs = els.map((el, i) => {
      if (!el) return () => {};
      const on = () => setActive(i);
      el.addEventListener("beforematch", on);
      return () => el.removeEventListener("beforematch", on);
    });
    return () => offs.forEach((off) => off());
  }, [panels.length]);

  const select = (i: number, focus: boolean) => {
    const n = tabs.length;
    const next = ((i % n) + n) % n;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select(keys[e.key], true);
  };

  return (
    <div data-seg-from={from} className={className}>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKey}
        className={cn("flex border-b border-line", tablistClassName)}
      >
        {tabs.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={tabId(i)}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={panelId(i)}
              tabIndex={on ? 0 : -1}
              onClick={() => select(i, false)}
              className={cn(
                "relative flex min-h-11 flex-1 items-center justify-center gap-2 px-3 text-[0.9375rem] font-medium transition-colors duration-hover ease-hover",
                on ? "text-fg" : "text-fg-3 hover:text-fg-2",
              )}
            >
              {t.tone && <span aria-hidden className="size-2 shrink-0" style={{ backgroundColor: t.tone }} />}
              {t.label}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-3 -bottom-px h-[2px] origin-center bg-[#c6f432] transition-transform duration-hover-move ease-hover",
                  on ? "scale-x-100" : "scale-x-0",
                )}
              />
            </button>
          );
        })}
      </div>
      <div data-seg-panels="" className={panelsClassName}>
        {panels.map((panel, i) => (
          <div
            key={tabs[i]?.id ?? i}
            ref={(el) => {
              panelRefs.current[i] = el;
            }}
            id={panelId(i)}
            role="tabpanel"
            aria-labelledby={tabId(i)}
            data-seg-panel=""
            data-state={i === active ? "active" : "inactive"}
            className={cn(PANEL_DESKTOP[from][panelDisplay], panelClassName)}
          >
            {panel}
          </div>
        ))}
      </div>
    </div>
  );
}
