"use client";

/**
 * Cookie consent — a small flat cream block, bottom-left (art direction v3:
 * solid colour, ink type, no glass, no glow). Rendered only on the live
 * site with a tag configured (see <Analytics>).
 *
 * Never part of the first paint: it mounts after hydration, so it can't
 * shift layout (it is fixed) or become the LCP. It never covers the first
 * screen either: on phones and tablets it would sit over the hero's "Start a
 * project" / "See our work" and the contact rows, so it asks only once the
 * visitor has scrolled 60% of a viewport (then at an idle moment). One rule
 * at every width; nothing loads before consent, so asking later costs no
 * data. Hidden once the visitor chooses; window.mlConsent.open() or any
 * [data-consent-open] element ("Cookie settings") brings it back at once,
 * moves focus into it, and hands focus back to that trigger after the
 * choice. The layout renders it right after the skip link, so it is the
 * second Tab stop and early in the reading order. 44 px targets; the
 * fade/rise is skipped under prefers-reduced-motion. On phones it stops
 * short of the round WhatsApp button (bottom-right) instead of covering it.
 */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { CONSENT_OPEN_EVENT, readConsent, writeConsent, type Consent } from "./consent";

/** Scroll depth, as a share of the viewport height, before the banner may ask */
const ASK_AFTER = 0.6;

export function ConsentBanner({ host, tools }: { host: string; tools: string[] }) {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLElement>(null);
  /** Set when "Cookie settings" (or mlConsent.open) asked: focus goes into the banner, then back */
  const asked = useRef<{ trigger: HTMLElement | null } | null>(null);
  /** A choice was made on this page view (storage may be blocked, so don't rely on readConsent alone) */
  const decided = useRef(false);

  useEffect(() => {
    // Tags only ever load on the canonical host, so only it asks
    if (window.location.hostname !== host) return;
    const reveal = () => {
      if (!decided.current && !readConsent()) setOpen(true);
    };
    let idle: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const ask = () => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(reveal, { timeout: 3000 });
      else timer = setTimeout(reveal, 1500);
    };
    const past = () => window.scrollY > window.innerHeight * ASK_AFTER;
    const onScroll = () => {
      if (!past()) return;
      window.removeEventListener("scroll", onScroll);
      ask();
    };
    if (!readConsent()) {
      if (past()) ask();
      else window.addEventListener("scroll", onScroll, { passive: true });
    }
    // Asked for explicitly: show at once, whatever the scroll position
    const onOpen = () => {
      const active = document.activeElement;
      asked.current = { trigger: active instanceof HTMLElement && active !== document.body ? active : null };
      setOpen(true);
    };
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    return () => {
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer) clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
    };
  }, [host]);

  // one frame after mounting, so the entrance transition has a start state
  useEffect(() => {
    if (!open) return setShown(false);
    // Opened from "Cookie settings": take keyboard and screen-reader focus to the question
    if (asked.current) ref.current?.focus({ preventScroll: true });
    const raf = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(raf);
  }, [open]);

  if (!open) return null;

  const choose = (value: Consent) => {
    decided.current = true;
    const hadFocus = Boolean(ref.current?.contains(document.activeElement));
    const trigger = asked.current?.trigger;
    asked.current = null;
    // Hand focus back before the banner unmounts, so it never drops to <body> mid-page
    if (hadFocus && trigger?.isConnected) trigger.focus({ preventScroll: true });
    writeConsent(value);
    setOpen(false);
  };
  const names = tools.length > 1 ? `${tools.slice(0, -1).join(", ")} and ${tools.at(-1)}` : tools[0];

  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-label="Cookie choice"
      // inline: the global :focus-visible rule would otherwise square the corners while focused
      style={{ borderRadius: 10 }}
      className={cn(
        "fixed z-50 bg-[#f1ece2] p-4 text-[#0b0d12] shadow-[0_18px_40px_-18px_rgb(0_0_0/0.75)] sm:p-5",
        "bottom-[calc(env(safe-area-inset-bottom,0px)+0.75rem)] left-[calc(env(safe-area-inset-left,0px)+1rem)] right-[calc(env(safe-area-inset-right,0px)+4.75rem)]",
        "md:bottom-[calc(env(safe-area-inset-bottom,0px)+1rem)] md:right-auto md:w-[22.5rem]",
        "transition-[opacity,translate] duration-200 ease-[var(--ease-out-quint)] motion-reduce:transition-none",
        shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
      )}
    >
      <p className="text-[0.875rem] leading-[1.45]">
        Can we count your visit? We use {names} to see which pages help, and they load only if you say yes.{" "}
        <Link
          href="/privacy-policy#cookies"
          className="font-medium underline decoration-[#0b0d12]/40 underline-offset-2 transition-colors duration-150 hover:decoration-[#0b0d12]"
        >
          How we use cookies
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => choose("granted")}
          className="min-h-11 flex-1 rounded-pill bg-[#0b0d12] px-4 text-[0.875rem] font-semibold text-[#f1ece2] transition-colors duration-150 hover:bg-[#280cf2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#280cf2]"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="min-h-11 flex-1 rounded-pill border border-[#0b0d12]/30 px-4 text-[0.875rem] font-semibold transition-colors duration-150 hover:border-[#0b0d12] hover:bg-[#0b0d12]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#280cf2]"
        >
          Decline
        </button>
      </div>
    </section>
  );
}
