"use client";

/**
 * Card with a pointer-tracked blue spotlight (fill + border), fine pointers
 * only. Pass `as="a"`-like behaviour by nesting a Link inside with
 * `after:absolute after:inset-0` for full-card click targets.
 * Pointer moves are coalesced to one rect read + style write per frame.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function SpotlightCard({
  children,
  className,
  radius = "var(--radius-xl)",
}: {
  children: ReactNode;
  className?: string;
  radius?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pointer = useRef({ cx: 0, cy: 0 });
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function apply() {
    frame.current = 0;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${pointer.current.cx - r.left}px`);
    el.style.setProperty("--my", `${pointer.current.cy - r.top}px`);
  }
  function onMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    pointer.current = { cx: e.clientX, cy: e.clientY };
    if (!frame.current) frame.current = requestAnimationFrame(apply);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      style={{ borderRadius: radius }}
      className={cn(
        "card group/spot relative overflow-hidden transition-[border-color,background-color,transform] duration-hover-move ease-hover hover:-translate-y-0.5 hover:border-line-2",
        className,
      )}
    >
      {/* fill spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-hover ease-hover group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), rgb(98 133 255 / 0.14), transparent 60%)",
        }}
      />
      {/* border spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-hover ease-hover group-hover/spot:opacity-100"
        style={{
          borderRadius: "inherit",
          padding: 1,
          background:
            "radial-gradient(300px circle at var(--mx, 50%) var(--my, 0%), rgb(143 168 255 / 0.55), transparent 60%)",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
