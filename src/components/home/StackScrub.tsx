"use client";

/**
 * Sticky stacking cards — as each card slides over the one before, the
 * one underneath scrubs back to scale .94 and dims (overlay opacity, no
 * filters). Desktop + motion only; the stacking itself is CSS sticky.
 * Cards: <li className="stack-card"> with .stack-inner and .stack-dim.
 */
import { useRef, type ReactNode } from "react";
import { gsap, useGSAPAfterPaint, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

export function StackScrub({
  children,
  className,
  /** sticky top of the first card, px (must match the cards' CSS) */
  top = 104,
  step = 16,
}: {
  children: ReactNode;
  className?: string;
  top?: number;
  step?: number;
}) {
  const ref = useRef<HTMLOListElement>(null);

  useGSAPAfterPaint(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const cards = gsap.utils.toArray<HTMLElement>(".stack-card", ref.current);
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          const st = {
            trigger: next,
            start: "top bottom",
            end: `top ${top + (i + 1) * step}px`,
            scrub: 0.4,
          };
          gsap.to(card.querySelector(".stack-inner"), { scale: 0.94, ease: "none", scrollTrigger: st });
          gsap.to(card.querySelector(".stack-dim"), { opacity: 0.55, ease: "none", scrollTrigger: st });
        });
      });
    },
    { scope: ref },
  );

  return (
    <ol ref={ref} className={cn(className)}>
      {children}
    </ol>
  );
}
