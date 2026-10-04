"use client";

/**
 * Pinned horizontal rail (home "Selected work"). Desktop + motion: the
 * section pins and vertical scroll drives the track sideways (one
 * transform on the list — nothing else is written per frame except the
 * progress hairline). Pin length is capped at 250vh.
 * < lg or reduced motion: native overflow-x with scroll-snap; the same
 * hairline and prev/next buttons follow the scroll position (card offsets
 * are measured on resize, never inside the scroll handler).
 * Every card stays a focusable link; focusing one in pinned mode scrolls
 * the page so it is in view.
 */
import { useCallback, useRef, useState, type FocusEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLenis } from "lenis/react";
import { gsap, useGSAPAfterPaint, ScrollTrigger, MOTION_OK } from "@/lib/gsap";

export function RailScroller({
  count,
  header,
  children,
  label = "Selected work",
  control,
}: {
  /** number of .rail-card items (including any end tile) */
  count: number;
  header: ReactNode;
  /** <li className="rail-card"> items */
  children: ReactNode;
  label?: string;
  /** a Pause for what moves inside the cards (the stores' living pages), beside the arrows */
  control?: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const trackBox = useRef<HTMLDivElement>(null);
  const spacer = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const lenis = useLenis();

  const setIndex = useCallback((i: number) => {
    if (i !== activeRef.current) {
      activeRef.current = i;
      setActive(i);
    }
  }, []);

  useGSAPAfterPaint(
    () => {
      const vp = viewport.current;
      const ul = track.current;
      if (!vp || !ul) return;
      const cards = () => Array.from(ul.querySelectorAll<HTMLElement>(".rail-card"));
      const paintBar = (p: number) => {
        if (bar.current) bar.current.style.transform = `scaleX(${Math.max(0.04, p)})`;
      };

      /* Native mode: offsets cached on resize; the scroll handler only reads scrollLeft */
      let offsets: number[] = [];
      let max = 0;
      const measure = () => {
        const pad = parseFloat(getComputedStyle(ul).paddingLeft) || 0;
        offsets = cards().map((c) => c.offsetLeft - pad);
        max = vp.scrollWidth - vp.clientWidth;
      };
      const onNative = () => {
        if (st.current) return; // pinned mode drives the bar + index itself
        const x = vp.scrollLeft;
        const p = max > 0 ? x / max : 0;
        paintBar(p);
        let best = 0;
        let bestD = Infinity;
        offsets.forEach((o, i) => {
          const d = Math.abs(o - x);
          if (d < bestD) [best, bestD] = [i, d];
        });
        setIndex(p > 0.995 ? count - 1 : best);
      };
      const ro = new ResizeObserver(() => {
        measure();
        onNative();
      });
      ro.observe(vp);
      ro.observe(ul);
      vp.addEventListener("scroll", onNative, { passive: true });

      /* Pinned mode */
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const box = trackBox.current;
        const sp = spacer.current;
        const distance = () => Math.max(0, ul.scrollWidth - window.innerWidth);
        if (!box || !sp || distance() < 40) return;
        gsap.set(vp, { overflow: "visible" });

        // The "pin" is CSS: the section is sticky and this spacer (inside the
        // same box) gives it the horizontal run's length of vertical scroll.
        // Re-sized before every refresh measures anything.
        const pinLen = () => Math.min(distance(), window.innerHeight * 2.5);
        const size = () => {
          sp.style.height = `${Math.round(pinLen())}px`;
        };
        size();
        ScrollTrigger.addEventListener("refreshInit", size);

        const tween = gsap.to(ul, {
          x: () => -distance(),
          ease: "none",
          onUpdate() {
            const p = this.progress();
            paintBar(p);
            setIndex(Math.round(p * (count - 1)));
          },
          scrollTrigger: {
            trigger: box,
            start: "top top",
            end: () => `+=${pinLen()}`,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        st.current = tween.scrollTrigger ?? null;

        return () => {
          st.current = null;
          ScrollTrigger.removeEventListener("refreshInit", size);
          sp.style.height = "";
        };
      });

      return () => {
        ro.disconnect();
        vp.removeEventListener("scroll", onNative);
      };
    },
    { scope: root, dependencies: [count] },
  );

  const go = useCallback(
    (i: number) => {
      const target = Math.max(0, Math.min(count - 1, i));
      const trigger = st.current;
      if (trigger) {
        const y = trigger.start + (target / Math.max(1, count - 1)) * (trigger.end - trigger.start);
        if (lenis) lenis.scrollTo(y, { duration: 0.9 });
        else window.scrollTo({ top: y, behavior: "smooth" });
        return;
      }
      const vp = viewport.current;
      const card = track.current?.querySelectorAll<HTMLElement>(".rail-card")[target];
      if (!vp || !card || !track.current) return;
      const pad = parseFloat(getComputedStyle(track.current).paddingLeft) || 0;
      vp.scrollTo({ left: card.offsetLeft - pad, behavior: "smooth" });
    },
    [count, lenis],
  );

  // Keyboard: a focused card in pinned mode pulls the rail to it
  function onFocus(e: FocusEvent<HTMLUListElement>) {
    if (!st.current) return;
    const card = (e.target as HTMLElement).closest(".rail-card");
    const list = Array.from(track.current?.querySelectorAll(".rail-card") ?? []);
    const i = card ? list.indexOf(card) : -1;
    if (i >= 0) {
      const y = st.current.start + (i / Math.max(1, count - 1)) * (st.current.end - st.current.start);
      if (lenis) lenis.scrollTo(y, { immediate: true });
      else window.scrollTo({ top: y });
    }
  }

  const btn =
    "grid size-11 place-items-center text-fg-2 transition-[color,opacity] duration-150 hover:text-fg disabled:opacity-30 disabled:hover:text-fg-2";

  return (
    // Pinned mode holds the section with CSS sticky (plus the spacer below),
    // not a ScrollTrigger pin: see ShowreelScene. Nothing above it may clip
    // or scroll (overflow hidden/auto), or it stops sticking.
    <div ref={trackBox}>
      <section
        ref={root}
        aria-label={label}
        className="relative overflow-hidden bg-bg section-y lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-[clamp(2rem,5vh,4rem)] motion-safe:lg:sticky motion-safe:lg:top-0"
      >
        <div className="container-x">{header}</div>

        <div
          ref={viewport}
          // sideways only (overflow-y-hidden): a vertical swipe on the rail is the page's (ui/SwipeRail)
          className="mt-[clamp(1.5rem,3.5vh,2.5rem)] snap-x snap-mandatory scroll-pl-[max(var(--gutter),calc((100vw-var(--container))/2+var(--gutter)))] overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul
            ref={track}
            onFocus={onFocus}
            // first card aligned with the container's left edge
            className="flex w-max items-start gap-3 px-[max(var(--gutter),calc((100vw-var(--container))/2+var(--gutter)))] md:gap-4"
          >
            {children}
          </ul>
        </div>

        <div className="container-x mt-[clamp(1rem,2.5vh,1.75rem)] flex items-center gap-4">
          <span className="relative block h-px flex-1 overflow-hidden bg-line-2">
            {/* transform set inline (Tailwind's scale-* uses the separate `scale` property) */}
            <span ref={bar} style={{ transform: "scaleX(0.04)" }} className="absolute inset-0 origin-left bg-fg" />
          </span>
          {control}
          <div className="-mr-2.5 hidden pointer-fine:flex">
            <button type="button" className={btn} onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous project">
              <ArrowLeft className="size-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              className={btn}
              onClick={() => go(active + 1)}
              disabled={active >= count - 1}
              aria-label="Next project"
            >
              <ArrowRight className="size-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </section>
      <div ref={spacer} aria-hidden />
    </div>
  );
}
