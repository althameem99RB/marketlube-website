"use client";

/**
 * Scroll-triggered entrance for any block: rise 24px + fade, once.
 * Content is in the HTML from the start (SEO); only opacity/transform
 * animate. `stagger` animates direct children instead of the wrapper.
 * Reduced motion: [data-reveal] is never hidden (see globals.css).
 * The trigger is set up after first paint, in idle time (useGSAPAfterPaint),
 * not inside React's hydration commit.
 */
import { useRef, type ReactNode, type ElementType } from "react";
import { gsap, useGSAPAfterPaint, MOTION_OK } from "@/lib/gsap";

export function Reveal({
  children,
  as: Tag = "div",
  className,
  delay = 0,
  y = 24,
  stagger,
  start = "top 88%",
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  y?: number;
  /** seconds between direct children; omit to animate the wrapper */
  stagger?: number;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAPAfterPaint(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const targets = stagger ? Array.from(el.children) : [el];
        gsap.set(el, { opacity: 1 });
        gsap.from(targets, {
          opacity: 0,
          y,
          duration: 0.7, // v3: quick, restrained reveals (0.4–0.7s)
          ease: "expo.out",
          delay,
          stagger: stagger ?? 0,
          clearProps: "transform",
          scrollTrigger: { trigger: el, start, once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-reveal className={className}>
      {children}
    </Tag>
  );
}
