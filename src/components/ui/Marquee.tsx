"use client";

/**
 * Infinite CSS marquee. The duplicate track is aria-hidden with inert
 * links. Pauses on hover/focus-within + visible pause button (WCAG 2.2.2).
 * Also pauses while offscreen (.marquee-offscreen), so it doesn't keep the
 * compositor producing frames for a strip nobody can see.
 * Reduced motion: a static wrapped row.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";

export function Marquee({
  children,
  reverse = false,
  duration = 40,
  className,
  itemClassName,
  showControl = true,
  label = "Scrolling list",
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  className?: string;
  itemClassName?: string;
  showControl?: boolean;
  label?: string;
}) {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      el.classList.toggle("marquee-offscreen", !entry.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("group/mq relative", paused && "marquee-paused", className)}
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
      aria-label={label}
      role="region"
    >
      <div className="fade-x flex overflow-hidden motion-reduce:overflow-x-auto">
        <div
          className={cn(
            "flex w-max shrink-0 motion-reduce:animate-none group-hover/mq:[animation-play-state:paused] group-focus-within/mq:[animation-play-state:paused]",
            reverse ? "animate-marquee-reverse" : "animate-marquee",
          )}
        >
          <div className={cn("flex shrink-0 items-center", itemClassName)}>{children}</div>
          <div aria-hidden inert className={cn("flex shrink-0 items-center motion-reduce:hidden", itemClassName)}>
            {children}
          </div>
        </div>
      </div>
      {showControl && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="absolute right-0 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-line-2 bg-bg/80 text-fg-3 opacity-0 transition-opacity hover:text-fg focus-visible:opacity-100 group-hover/mq:opacity-100 pointer-coarse:opacity-100 motion-reduce:hidden"
          aria-label={paused ? "Play scrolling" : "Pause scrolling"}
        >
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
        </button>
      )}
    </div>
  );
}
