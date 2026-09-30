"use client";

/**
 * Desktop right-rail table of contents with an IntersectionObserver
 * scroll-spy: the active section is the last heading that has crossed a
 * line ~28% down the viewport. While scrolling, the observer hands us each
 * heading's position as it crosses (no per-frame layout reads). A jump
 * that skips the band entirely (Home key, back-to-top) fires no crossing,
 * so one cheap re-check runs when scrolling settles. The active entry gets
 * the topic-colour rule (opacity/transform only) and full-strength text.
 * Anchor clicks scroll through Lenis (offset for the fixed header).
 * Below lg the rail is hidden (phones get <MobileToc>), so nothing runs.
 */
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/cn";

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

/** The reading line: headings above 28% of the viewport count as "passed" */
const LINE = 0.28;

export function ArticleToc({ items, className }: { items: TocItem[]; className?: string }) {
  const [active, setActive] = useState("");
  const passed = useRef(new Set<string>());
  const lenis = useLenis();

  // the rail only shows on desktop (lg): spy only while it is on screen
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!wide) return;
    const order = items.map((h) => h.id);
    const els = order.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const set = passed.current;
    set.clear();
    const publish = () => {
      let current = "";
      for (const id of order) if (set.has(id)) current = id;
      setActive(current);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // root = top 28% of the viewport: inside it or above it = passed.
          // Headings are in document order, so a crossing also settles the
          // ones before/after it (fast Lenis jumps can skip the band).
          const i = order.indexOf(e.target.id);
          const above = e.isIntersecting || e.boundingClientRect.top < (e.rootBounds?.top ?? 0);
          if (above) order.slice(0, i + 1).forEach((id) => set.add(id));
          else order.slice(i).forEach((id) => set.delete(id));
        }
        publish();
      },
      { rootMargin: `0px 0px -${(1 - LINE) * 100}% 0px` },
    );
    // settle after a scroll ends: one read per heading, never per frame
    let idle = 0;
    const settle = () => {
      const line = window.innerHeight * LINE;
      set.clear();
      for (const el of els) if (el.getBoundingClientRect().top <= line) set.add(el.id);
      publish();
    };
    const onScroll = () => {
      window.clearTimeout(idle);
      idle = window.setTimeout(settle, 140);
    };
    els.forEach((el) => io.observe(el));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
    };
  }, [items, wide]);

  function go(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: -96 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  }

  if (!items.length) return null;

  return (
    <nav aria-label="On this page" className={className}>
      <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-fg-3">On this page</p>
      <ol className="mt-4 border-l border-line">
        {items.map((h) => {
          const on = active === h.id;
          return (
            <li key={h.id} className="relative">
              <span
                aria-hidden
                className={cn(
                  "absolute -left-px inset-y-1.5 w-[2px] origin-top bg-[var(--acc)] transition-[opacity,transform] duration-200 ease-[var(--ease-out-quint)]",
                  on ? "scale-y-100 opacity-100" : "scale-y-50 opacity-0",
                )}
              />
              <a
                href={`#${h.id}`}
                onClick={(e) => go(e, h.id)}
                aria-current={on ? "location" : undefined}
                className={cn(
                  // touch screens that get the rail (tablets ≥ lg): 44 px rows
                  "block py-1.5 text-[0.8125rem] leading-snug transition-colors duration-200 pointer-coarse:py-[0.8125rem]",
                  h.level === 3 ? "pl-7" : "pl-4",
                  on ? "text-fg" : "text-fg-3 hover:text-fg-2",
                )}
              >
                {h.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
