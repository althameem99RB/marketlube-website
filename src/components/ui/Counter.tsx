"use client";

/**
 * Odometer-style stat. The final value is in the DOM text from SSR (SEO +
 * screen readers); digits roll from 0 when scrolled into view.
 * NumberFlow gives each digit its own column, which fixes Poppins'
 * proportional numerals jittering during a count-up.
 *
 * NumberFlow renders inside a shadow root, so a parent's gradient text
 * (background-clip) can't reach its digits. We roll in solid colour, then
 * swap back to plain text once the roll finishes — Poppins has no
 * kerning, so the swap is pixel-identical and the gradient returns.
 */
import { useEffect, useRef, useState } from "react";
import NumberFlow from "@number-flow/react";
import { cn } from "@/lib/cn";

export function Counter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const target = useRef(value);
  target.current = value;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShown(0);
    setDone(false);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(value);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  const text = `${prefix}${value.toFixed(decimals)}${suffix}`;
  const counting = shown !== null && !done;

  return (
    <span ref={ref} className={cn("inline-flex items-baseline", className)} aria-label={text}>
      {!counting ? (
        <span aria-hidden>{text}</span>
      ) : (
        <span aria-hidden className="inline-flex items-baseline" style={{ WebkitTextFillColor: "currentColor" }}>
          {prefix}
          <NumberFlow
            value={shown}
            format={{ minimumFractionDigits: decimals, maximumFractionDigits: decimals }}
            transformTiming={{ duration: 1400, easing: "cubic-bezier(0.19, 1, 0.22, 1)" }}
            spinTiming={{ duration: 1400, easing: "cubic-bezier(0.19, 1, 0.22, 1)" }}
            onAnimationsFinish={() => {
              if (shown === target.current) setDone(true);
            }}
          />
          {suffix}
        </span>
      )}
    </span>
  );
}
