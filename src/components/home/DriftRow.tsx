"use client";

/**
 * Horizontal row that drifts sideways as its section travels through the
 * viewport (scrubbed, no pin) — desktop + motion only. Everywhere else it
 * is a native scroll-snap rail you swipe.
 */
import { useRef, type ReactNode } from "react";
import { gsap, useGSAPAfterPaint, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

export function DriftRow({
  children,
  className,
  listClassName,
  label,
}: {
  children: ReactNode;
  className?: string;
  listClassName?: string;
  label?: string;
}) {
  const vp = useRef<HTMLDivElement>(null);
  const ul = useRef<HTMLUListElement>(null);

  useGSAPAfterPaint(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const list = ul.current;
        const view = vp.current;
        if (!list || !view) return;
        const distance = () => Math.max(0, list.scrollWidth - view.clientWidth);
        if (distance() < 24) return;
        gsap.set(view, { overflow: "visible" });
        gsap.fromTo(
          list,
          { x: 0 },
          {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: view,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    },
    { scope: vp },
  );

  return (
    <div
      ref={vp}
      aria-label={label}
      role={label ? "region" : undefined}
      className={cn(
        // sideways only (overflow-y-hidden): a vertical swipe on the rail is the page's (ui/SwipeRail)
        "snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      <ul ref={ul} className={cn("flex w-max", listClassName)}>
        {children}
      </ul>
    </div>
  );
}
