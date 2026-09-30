"use client";

/**
 * Local time for one city (Calicut IST, Dubai GST…). Painted after mount
 * only — the server renders a fixed-width blank, so there is no hydration
 * mismatch and no layout shift. Ticks every 20 s, does nothing while the
 * tab is hidden and catches up the moment it is visible again.
 */
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const formats = new Map<string, Intl.DateTimeFormat>();
function formatFor(tz: string) {
  let f = formats.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false });
    formats.set(tz, f);
  }
  return f;
}

export function LocalTime({ tz, className }: { tz: string; className?: string }) {
  const ref = useRef<HTMLTimeElement>(null);
  const [time, setTime] = useState("");

  // Starts only when the clock comes near the viewport: the first
  // time-zone formatter loads ICU zone data (~65 ms of a 4×-throttled
  // phone's hydration task), and both clocks sit far below the fold.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let id = 0;
    const tick = () => {
      if (!document.hidden) setTime(formatFor(tz).format(new Date()));
    };
    const start = () => {
      if (id) return;
      tick();
      id = window.setInterval(tick, 20_000);
      document.addEventListener("visibilitychange", tick);
    };
    const io =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              if (entries.some((e) => e.isIntersecting)) {
                io?.disconnect();
                start();
              }
            },
            { rootMargin: "400px 0px" },
          )
        : null;
    if (io) io.observe(el);
    else start();
    return () => {
      io?.disconnect();
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [tz]);

  return (
    <time ref={ref} className={cn("tnum inline-block min-w-[5ch]", className)}>
      {time}
    </time>
  );
}
