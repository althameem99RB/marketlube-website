"use client";

/**
 * Arms a block for its CSS entrance (brand.module.css: .rise / .unveil /
 * .rule / .wipe) and flips it on once it scrolls into view. Pre-states are
 * written against [data-armed]:not([data-in]), so SSR, no-JS and
 * reduced-motion users always get the finished block, and blocks already on
 * screen at hydration are never armed (no hide-then-show flash). One rect
 * read at mount, no per-frame work.
 */
import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import s from "./brand.module.css";

export function Reveal({
  as: Tag = "div",
  children,
  className,
  style,
  id,
  attrs,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
  attrs?: Record<string, string | number | undefined>;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.setAttribute("data-armed", "");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.setAttribute("data-in", "");
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={cn(s.reveal, className)} style={style} id={id} {...attrs}>
      {children}
    </Tag>
  );
}
