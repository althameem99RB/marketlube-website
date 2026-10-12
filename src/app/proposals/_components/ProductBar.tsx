"use client";

/**
 * The product bar of an open proposal (plan §5.3; site.md §2.4): Odanta's
 * own sticky sub-header under the site's header, the one place where the
 * product frames the page. Rendered only for a proposal with `brand` (an
 * open proposal); SafarDesk shows none.
 *
 * 52 px (--localnav-h), a solid bar in brand.colors.bar with a hairline
 * below, sticky at --chrome-top (it slides to the top when the header hides,
 * as ChapterRail and PillarIndex do, and WhatsAppPill sees it), z-30, and
 * zero in-flow height. It is the page's first block, so it sits straight
 * under the site's header from the first paint and stays there (founder,
 * 12 Oct 2026); it overlays the hero's top padding, which OpenHeader makes
 * 52 px taller for it. Left: the lockup (the colour mark at
 * 24 px with the white wordmark; a text wordmark while the kit has no
 * logo) and "A Marketlube proposal"; right, from lg: plain anchor links to
 * the sections the page renders (a link whose section isn't on the page,
 * the tour before its film exists, is left out by the server), white, the
 * current one in brand.colors.barCurrent (6.03:1 on charcoal). Phones and
 * tablets: the mark, then a sideways-scrolling row of 44 px chips whose
 * edges fade where there is more to see. One IntersectionObserver marks the
 * section being read (no scroll listener on the page);
 * plain anchors, so the links work before hydration. Hidden in print
 * (pp-screen-only). Colours come from the page's --pp-* custom properties
 * (set from the content's brand on the proposal's wrapper), never from the
 * site's theme.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ProductBarItem = { id: string; label: string };

export function ProductBar({
  productName,
  items,
  logo,
  markSrc,
  wordmark,
}: {
  productName: string;
  /** The bar's links, only those whose section the page renders, in the content's order */
  items: ProductBarItem[];
  /** The lockup for a charcoal ground (the kit's Logo, server-rendered), from lg */
  logo?: ReactNode;
  /** The colour mark (a public SVG), on phones and tablets */
  markSrc: string;
  /** The wordmark as text, while the kit has no logo */
  wordmark: string;
}) {
  const [active, setActive] = useState<string | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const ids = items.map((i) => i.id).join("|");

  // which section is in the reading band (a thin strip ~45% down the screen)
  useEffect(() => {
    const targets = ids
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!targets.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [ids]);

  // keep the lit chip inside the rail on phones (reads offsets only when it changes)
  useEffect(() => {
    const el = rail.current;
    const chip = active ? el?.querySelector<HTMLElement>(`[data-chip="${active}"]`) : null;
    if (!el || !chip || el.scrollWidth <= el.clientWidth) return;
    const left = chip.offsetLeft - 16;
    const right = chip.offsetLeft + chip.offsetWidth - el.clientWidth + 16;
    if (el.scrollLeft > left) el.scrollTo({ left, behavior: "smooth" });
    else if (el.scrollLeft < right) el.scrollTo({ left: right, behavior: "smooth" });
  }, [active]);

  // phones and tablets: the row's edges fade only where there is more to see, as the blog's topic row does
  // (ChipRail): data-scrolled (a chip is off the left edge) and data-end (nothing more on the right, or the row
  // fits). Set on mount, on resize and at most once a frame while the row scrolls
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      el.toggleAttribute("data-scrolled", max > 2 && el.scrollLeft > 2);
      el.toggleAttribute("data-end", el.scrollLeft >= max - 2);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const ro = new ResizeObserver(paint);
    ro.observe(el);
    el.addEventListener("scroll", onScroll, { passive: true });
    paint();
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ids]);

  return (
    <div
      data-product-bar=""
      // --chrome-top: nav height + safe area, or the safe area alone while the header hides
      className="pp-screen-only sticky top-[var(--chrome-top)] z-30 h-0 transition-[top] duration-[420ms] ease-[var(--ease-apple)]"
    >
      <nav
        aria-label={`${productName} proposal`}
        className="h-[var(--localnav-h)] border-b border-white/15 bg-[var(--pp-bar)] text-[var(--pp-on-bar)]"
      >
        <div className="container-wide flex h-full items-center gap-3 lg:gap-8">
          <div className="flex shrink-0 items-center gap-3">
            {/* phones and tablets: the colour mark alone (24 px) */}
            {/* eslint-disable-next-line @next/next/no-img-element -- a 24 px SVG mark, no optimisation to gain */}
            <img src={markSrc} width={24} height={24} alt={productName} className="block size-6 lg:hidden" />
            {/* from lg: the lockup, or its wordmark as text */}
            <span className="hidden items-center lg:flex">
              {logo ?? <span className="text-[1.125rem] font-semibold leading-none tracking-[-0.03em]">{wordmark}</span>}
            </span>
            <span className="hidden text-[0.8125rem] leading-none text-white/75 lg:inline">A Marketlube proposal</span>
          </div>
          <div
            ref={rail}
            className={cn(
              "no-scrollbar -mr-4 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto overflow-y-hidden overscroll-x-contain pr-4 lg:mr-0 lg:justify-end lg:gap-6 lg:overflow-visible lg:pr-0",
              // a chip cut by the edge fades out, so the row reads as one that scrolls (review round 1: "Questions" ended as "Qu")
              "max-lg:[mask-image:linear-gradient(90deg,#000_calc(100%-2.5rem),transparent)] max-lg:data-[end]:[mask-image:none]",
              "max-lg:data-[scrolled]:[mask-image:linear-gradient(90deg,transparent,#000_1.5rem,#000_calc(100%-2.5rem),transparent)] max-lg:data-[scrolled]:data-[end]:[mask-image:linear-gradient(90deg,transparent,#000_1.5rem)]",
            )}
          >
            {items.map((it) => {
              const on = active === it.id;
              return (
                <a
                  key={it.id}
                  href={`#${it.id}`}
                  data-chip={it.id}
                  aria-current={on ? "location" : undefined}
                  onClick={() => setActive(it.id)}
                  className={cn(
                    "flex h-11 shrink-0 items-center whitespace-nowrap rounded-pill px-3.5 text-[0.875rem] font-medium transition-colors duration-hover ease-hover lg:h-auto lg:rounded-none lg:px-0 lg:py-2 lg:hover:underline lg:hover:underline-offset-[6px]",
                    on ? "text-[var(--pp-bar-current)]" : "text-[var(--pp-on-bar)] hover:text-[var(--pp-bar-current)]",
                  )}
                >
                  {it.label}
                </a>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
