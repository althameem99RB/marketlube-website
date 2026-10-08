"use client";

/**
 * Head-office status + desk clocks — "Open now · 3:42 pm in Calicut".
 * Computed in the browser (Asia/Kolkata, Asia/Dubai) after mount so SSR
 * never bakes in a stale clock; invisible placeholders hold the line (no
 * layout shift). One timer per component that fires on the minute and
 * skips while the tab is hidden. Hours mirror site.hours: Mon–Sat
 * 09:30–18:30 IST. Plain text and a flat status dot — no pings, no cards.
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

const OPEN_MIN = 9 * 60 + 30;
const CLOSE_MIN = 18 * 60 + 30;
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function readStatus(now: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const day = DAYS.indexOf(parts.weekday);
  const mins = Number(parts.hour) * 60 + Number(parts.minute);
  const workday = day >= 1 && day <= 6;
  const open = workday && mins >= OPEN_MIN && mins < CLOSE_MIN;

  let next = "";
  if (!open) {
    if (workday && mins < OPEN_MIN) next = "opens 9:30 am";
    else if (day >= 1 && day <= 5) next = "opens 9:30 am tomorrow";
    else next = "opens Monday 9:30 am";
  }
  return { open, time: readTime(now, "Asia/Kolkata"), next };
}

function readTime(now: Date, tz: string) {
  return new Intl.DateTimeFormat("en-IN", { timeZone: tz, hour: "numeric", minute: "2-digit", hour12: true })
    .format(now)
    .toLowerCase();
}

/** Current time, refreshed on each minute boundary while the tab is visible */
function useMinuteClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    let timer = 0;
    const tick = () => {
      if (!document.hidden) setNow(new Date());
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    };
    const onVisible = () => {
      if (!document.hidden) setNow(new Date());
    };
    tick();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  return now;
}

export function OfficeStatus({ className }: { className?: string }) {
  const now = useMinuteClock();
  const status = now ? readStatus(now) : null;
  return (
    <span className={cn("inline-flex items-baseline gap-2 text-[0.8125rem] leading-snug", className)}>
      {status ? (
        <>
          <span
            aria-hidden
            className={cn("size-2 shrink-0 translate-y-[-0.05em] rounded-full", status.open ? "bg-[#3cd282]" : "bg-fg-4")}
          />
          {/* one run of text, so it wraps like a sentence on narrow screens */}
          <span>
            <span className={status.open ? "text-fg" : "text-fg-2"}>
              {status.open ? "Open now" : `Closed · ${status.next}`}
            </span>{" "}
            <span className="tnum text-fg-3">· {status.time} in Calicut</span>
          </span>
        </>
      ) : (
        <span aria-hidden className="invisible">
          Open now · 0:00 pm in Calicut
        </span>
      )}
    </span>
  );
}

/**
 * Calicut + Dubai desk times, side by side, as plain type under a
 * hairline. The Calicut column carries open/closed in green / coral text.
 * Each desk is a plain internal link (Clarity, 7 Oct 2026: phones tapped
 * the clocks and nothing happened): Calicut, the head office with no market
 * page of its own (the home page is Calicut's), goes to /contact; Dubai to
 * its market page. No aria-label: it would replace the link's text, and
 * screen readers would lose the live time and the open / closed status
 * (WCAG 2.5.3: the name must hold the visible text). The name is the text
 * on screen plus a visually hidden note of where the link goes: "Calicut
 * 6:52 pm Closed · opens 9:30 am tomorrow (head office: visit or contact
 * us)". Brackets, not a comma: Chrome sets the hidden span off with a space
 * (it is a block), which would read "tomorrow , head office".
 * The type is unchanged; hover lifts the city name to white and keyboard
 * focus draws the site's ring.
 */
export function OfficeClocks({ className }: { className?: string }) {
  const now = useMinuteClock();
  const status = now ? readStatus(now) : null;
  const desks = [
    { city: "Calicut", zone: "IST · UTC+5:30", tz: "Asia/Kolkata", href: "/contact", more: "head office: visit or contact us" },
    {
      city: "Dubai",
      zone: "GST · UTC+4",
      tz: "Asia/Dubai",
      href: "/digital-marketing-agency-dubai",
      more: "digital marketing for UAE brands",
    },
  ];

  return (
    <div className={cn("grid grid-cols-2 gap-6 border-t border-line pt-4", className)}>
      {desks.map((d, i) => (
        <Link key={d.city} href={d.href} className="group/desk block min-w-0 rounded-[4px]">
          <p className="text-[0.8125rem] text-fg-3 transition-colors duration-hover group-hover/desk:text-fg">{d.city}</p>
          <p className="tnum mt-1 text-[1.5rem] font-semibold leading-tight tracking-[-0.03em] text-fg">
            {now ? readTime(now, d.tz) : <span className="invisible">0:00 pm</span>}
          </p>
          <p className="mt-1 text-[0.75rem] leading-snug text-fg-3">
            {i === 0 && status ? (
              <span className={status.open ? "text-[#7ee2a8]" : "text-[#ff9b8a]"}>
                {status.open ? "Office open" : `Closed · ${status.next}`}
              </span>
            ) : (
              d.zone
            )}
          </p>
          <span className="sr-only"> ({d.more})</span>
        </Link>
      ))}
    </div>
  );
}
