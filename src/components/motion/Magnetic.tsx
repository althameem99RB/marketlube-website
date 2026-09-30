"use client";

/**
 * Magnetic pull toward the pointer (≤ `strength` px), fine pointers only.
 * Wraps any inline element; the child keeps its own semantics.
 * Pointer moves are coalesced to one rect read + spring target per frame.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { m, useMotionValue, useSpring } from "motion/react";
import { spring } from "@/components/motion/MotionProvider";

export function Magnetic({
  children,
  strength = 8,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(useMotionValue(0), spring.magnetic);
  const y = useSpring(useMotionValue(0), spring.magnetic);
  const pointer = useRef<{ cx: number; cy: number } | null>(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function apply() {
    frame.current = 0;
    const p = pointer.current;
    const el = ref.current;
    if (!p || !el) return;
    const r = el.getBoundingClientRect();
    x.set(((p.cx - (r.left + r.width / 2)) / (r.width / 2)) * strength);
    y.set(((p.cy - (r.top + r.height / 2)) / (r.height / 2)) * strength);
  }
  function onMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    pointer.current = { cx: e.clientX, cy: e.clientY };
    if (!frame.current) frame.current = requestAnimationFrame(apply);
  }
  function reset() {
    pointer.current = null;
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    x.set(0);
    y.set(0);
  }

  return (
    <m.span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x, y }}
      className={className ?? "inline-flex"}
    >
      {children}
    </m.span>
  );
}
