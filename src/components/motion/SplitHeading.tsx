"use client";

/**
 * Masked line-rise headline (SplitText, GSAP 3.13+). Below-the-fold only —
 * hero H1s use the CSS-only <HeroTitle> so LCP never waits for JS.
 * Keeps an aria-label; fragments are aria-hidden (SplitText aria: "auto").
 *
 * SplitText is fetched on first use (see loadSplitText in @/lib/gsap): the
 * heading stays hidden ([data-split] in globals.css) until its lines are
 * split and parked under their masks, so there is no flash; if the chunk
 * ever fails to load, the heading is simply shown.
 *
 * Below 768 px (mobile plan §4.5) there is no split: the heading does a
 * plain fade + 12 px rise (0.45 s, once) — cheaper, and SplitText is never
 * fetched on phones. Reduced motion: shown as is.
 * Set up after first paint, in idle time (useGSAPAfterPaint).
 */
import { useRef, type ReactNode } from "react";
import { gsap, loadSplitText, useGSAPAfterPaint, MOTION_OK } from "@/lib/gsap";

const WIDE = "(min-width: 768px)";
const NARROW = "(max-width: 767.98px)";
import { cn } from "@/lib/cn";

type Tag = "h1" | "h2" | "h3" | "p" | "div";

export function SplitHeading({
  as: Tag = "h2",
  children,
  className,
  delay = 0,
  onScroll = true,
  lintSkip = false,
}: {
  as?: Tag;
  children: ReactNode;
  className?: string;
  delay?: number;
  onScroll?: boolean;
  /** A template heading (data-lint-h2="skip"): the SEO lint's h2-family check leaves it out (push 23) */
  lintSkip?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAPAfterPaint(
    () => {
      const el = ref.current;
      if (!el) return;
      const show = () => gsap.set(el, { autoAlpha: 1 });
      const mm = gsap.matchMedia();
      // Phones: a plain fade/rise, no SplitText
      mm.add(`${MOTION_OK} and ${NARROW}`, () => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            ease: "power3.out",
            delay,
            scrollTrigger: onScroll ? { trigger: el, start: "top 90%", once: true } : undefined,
          },
        );
      });
      mm.add(`${MOTION_OK} and ${WIDE}`, (_ctx, contextSafe) => {
        let live = true;
        const run = contextSafe!((ST: Awaited<ReturnType<typeof loadSplitText>>) => {
          if (!live || !el.isConnected) return;
          // Created inside the matchMedia context → reverted with it
          ST.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 0.8,
                ease: "expo.out",
                stagger: 0.06,
                delay,
                scrollTrigger: onScroll
                  ? { trigger: el, start: "top 88%", once: true }
                  : undefined,
              }),
          });
          show();
        });
        // contextSafe() is typed as a bare Function, so call it through a lambda
        loadSplitText().then((ST) => void run(ST), show);
        return () => {
          live = false;
        };
      });
      // Reduced motion: never split, just make sure it's visible
      mm.add("(prefers-reduced-motion: reduce)", show);
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-split data-lint-h2={lintSkip ? "skip" : undefined} className={cn(className)}>
      {children}
    </Tag>
  );
}
