"use client";

/**
 * Live bits for the market pages: a local clock and the Calicut head
 * office's open / closed status. The server renders a neutral placeholder
 * (static pages can't know the time); real values land on mount and tick
 * every 20 seconds — a plain interval, no animation, no loops.
 */
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const OFFICE_TZ = "Asia/Kolkata";
const OPEN = 9 * 60 + 30; // 9:30 IST
const CLOSE = 18 * 60 + 30; // 18:30 IST

function useNow(step = 20_000) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), step);
    return () => window.clearInterval(t);
  }, [step]);
  return now;
}

function parts(now: Date, tz: string) {
  const p = new Intl.DateTimeFormat("en-GB", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hour12: false,
  }).formatToParts(now);
  const get = (t: string) => p.find((x) => x.type === t)?.value ?? "";
  const h = +get("hour") % 24;
  const m = +get("minute");
  return { h, m, minutes: h * 60 + m, weekday: get("weekday") };
}

function officeOpen(now: Date) {
  const { minutes, weekday } = parts(now, OFFICE_TZ);
  return weekday !== "Sun" && minutes >= OPEN && minutes < CLOSE;
}

/**
 * When the office opens next, in IST (Mon–Sat 9:30 am to 6:30 pm, as on
 * /contact): later today, tomorrow, or on Monday after Saturday's close
 * and all of Sunday.
 */
function nextOpening(now: Date) {
  const { minutes, weekday } = parts(now, OFFICE_TZ);
  if (weekday === "Sun" || (weekday === "Sat" && minutes >= CLOSE)) return "opens Monday 9:30 am IST";
  if (minutes < OPEN) return "opens 9:30 am IST";
  return "opens 9:30 am IST tomorrow";
}

/** "2:32" + a smaller "pm" in the given IANA zone ("––:––" before mount) */
export function Clock({
  tz,
  className,
  ampm = false,
  suffixClassName,
}: {
  tz: string;
  className?: string;
  /** 12-hour clock with am/pm */
  ampm?: boolean;
  suffixClassName?: string;
}) {
  const now = useNow();
  let time = "––:––";
  let suffix = "";
  if (now) {
    const { h, m } = parts(now, tz);
    const mm = String(m).padStart(2, "0");
    time = ampm ? `${h % 12 || 12}:${mm}` : `${String(h).padStart(2, "0")}:${mm}`;
    suffix = ampm ? (h < 12 ? "am" : "pm") : "";
  }
  return (
    <span className={cn("tnum", className)} suppressHydrationWarning>
      {time}
      {suffix && <span className={suffixClassName}> {suffix}</span>}
    </span>
  );
}

/** "Office open now" / "Office closed · opens 9:30 am IST" (… tomorrow, or Monday on weekends) (static dot) */
export function OpenStatus({ className, dotClassName }: { className?: string; dotClassName?: string }) {
  const now = useNow();
  const open = now ? officeOpen(now) : null;
  return (
    <span className={cn("inline-flex items-center gap-2", className)} suppressHydrationWarning>
      <span
        aria-hidden
        className={cn(
          "size-2 shrink-0 rounded-full",
          open === null ? "bg-current opacity-40" : open ? "bg-[#3cd282]" : "bg-[#ff5b4a]",
          dotClassName,
        )}
      />
      <span>{open === null ? "Office hours" : open ? "Office open now" : `Office closed · ${nextOpening(now as Date)}`}</span>
    </span>
  );
}
