"use client";

/**
 * Floating WhatsApp button — the main lead channel in Kerala and the GCC.
 * Flat WhatsApp green with ink type: a round button on phones (so it never
 * covers reading text), a pill with a label on desktop. Appears once you
 * are past the first 0.6 screen. It steps aside (mobile plan §5.7):
 *   - over the footer,
 *   - while the closing CTA band ([data-cta-band]) is ≥ 20% on screen — the
 *     band carries its own WhatsApp link,
 *   - while a form field has focus (the keyboard is up),
 *   - on /contact (the page lists WhatsApp; the button sat on the form),
 *   - on articles (/blog/…) it follows the header: gone while you scroll
 *     down to read, back on scroll-up (shared useHeaderHidden signal),
 *   - below lg, while the header is back AND a sticky in-flow bar (the /work
 *     tabs, a case study's chapter rail, the /services pillar row) is pinned
 *     under it: two floating layers at most (mobile plan §3.6). Measured once
 *     per header flip, never per scroll frame,
 *   - while a keyboard stop sits under it (WCAG 2.4.11; html's
 *     scroll-padding-bottom keeps most stops clear in the first place).
 * Offsets clear the home indicator / notch (safe-area insets): inset + a gap,
 * never max(gap, inset), which parks it on the home indicator (plan §3.5).
 *
 * Driven by the Lenis scroll event, two IntersectionObservers and focus
 * events: no scroll listener of its own, no layout reads while scrolling
 * (the viewport height is cached on resize). Only transform and opacity
 * animate (≤ 250 ms); there are no looping ornaments to pause.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { useLenis } from "lenis/react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ease } from "@/components/motion/MotionProvider";
import { site } from "@/content/site";
import { subscribeHeaderHidden, useHeaderHidden } from "./useHeaderHidden";
import { whatsappHrefForPath } from "@/lib/whatsapp";

/** Text-entry controls — the ones that raise the on-screen keyboard */
const FIELD =
  'input:not([type="checkbox"],[type="radio"],[type="range"],[type="color"],[type="file"],[type="submit"],[type="button"],[type="reset"],[type="image"],[type="hidden"]),textarea,select,[contenteditable=""],[contenteditable="true"]';
const isField = (t: EventTarget | null) => t instanceof Element && t.matches(FIELD);

/** Sticky in-flow bars that pin under the header (PillarIndex, ChapterRail, the /work tabs):
 *  sticky at the chrome top, not the page scenes or the desktop contents rails */
const STICKY =
  'main [class~="sticky"]:is([class*="top-[var(--chrome-top)]"], [class*="top-[calc(var(--nav-h)+env("]), main [data-chrome-top]';

/** Is a sticky bar pinned at its sticky top right now? (one read per header flip) */
function barPinned(): boolean {
  for (const el of document.querySelectorAll<HTMLElement>(STICKY)) {
    if (!el.getClientRects().length) continue; // display: none at this width
    const top = parseFloat(getComputedStyle(el).top);
    if (!Number.isFinite(top)) continue;
    const y = el.getBoundingClientRect().top;
    if (y >= -1 && y <= top + 1) return true;
  }
  return false;
}

/** :focus-visible, false where a browser can't tell (a mouse click never counts) */
const focusVisible = (el: Element) => {
  try {
    return el.matches(":focus-visible");
  } catch {
    return false;
  }
};

const overlaps = (a: DOMRect, b: DOMRect) =>
  a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

export function WhatsAppPill() {
  const pathname = usePathname();
  const [past, setPast] = useState(false);
  const [overFooter, setOverFooter] = useState(false);
  // Tagged with the route it was measured on, so a band from the previous
  // page can never keep the button away (no reset effect needed)
  const [cta, setCta] = useState<{ path: string; on: boolean }>({ path: "", on: false });
  // Also route-tagged: a field removed while focused fires no focusout
  const [typing, setTyping] = useState<{ path: string; on: boolean }>({ path: "", on: false });
  const headerHidden = useHeaderHidden();
  // header back with a sticky bar pinned under it (below lg): route-tagged like the others
  const [pinned, setPinned] = useState<{ path: string; on: boolean }>({ path: "", on: false });
  // a keyboard stop under the button (route-tagged)
  const [under, setUnder] = useState<{ path: string; on: boolean }>({ path: "", on: false });
  const pillRect = useRef<DOMRect | null>(null);
  const vh = useRef(800);
  const pastRef = useRef(false);

  const check = useCallback((y: number) => {
    const next = y > vh.current * 0.6;
    if (next !== pastRef.current) {
      pastRef.current = next;
      setPast(next);
    }
  }, []);

  useLenis(useCallback((l: { scroll: number }) => check(l.scroll), [check]));

  useEffect(() => {
    vh.current = window.innerHeight;
    check(window.scrollY);
    const onResize = () => {
      vh.current = window.innerHeight;
    };
    window.addEventListener("resize", onResize, { passive: true });

    const footer = document.querySelector<HTMLElement>("[data-site-footer]");
    const io = new IntersectionObserver(([e]) => setOverFooter(e.isIntersecting));
    if (footer) io.observe(footer);

    // Keyboard up → out of the way. focusout into another field keeps it hidden.
    let raf = 0;
    const onIn = (e: FocusEvent) => {
      const t = e.target;
      setTyping({ path: location.pathname, on: isField(t) });
      // A keyboard stop (not a click) under the button: step aside. Measured a frame later,
      // after the browser has scrolled the stop into view; the button's last rect is kept
      // for while it is away.
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const pill = document.querySelector<HTMLElement>("[data-wa-pill]");
        if (pill) pillRect.current = pill.getBoundingClientRect();
        const r = pillRect.current;
        const on =
          !!r &&
          t instanceof Element &&
          t.isConnected &&
          !t.closest("[data-wa-pill]") &&
          focusVisible(t) &&
          overlaps(t.getBoundingClientRect(), r);
        const path = location.pathname;
        setUnder((p) => (p.on === on && p.path === path ? p : { path, on }));
      });
    };
    const onOut = (e: FocusEvent) => {
      if (isField(e.target) && !isField(e.relatedTarget)) setTyping({ path: location.pathname, on: false });
      // focus left for nothing (a click on plain page, another window): the button may come back
      if (!e.relatedTarget) setUnder((p) => (p.on ? { path: location.pathname, on: false } : p));
    };
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      io.disconnect();
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, [check]);

  // The page's closing CTA band (one per page; re-found on every route)
  useEffect(() => {
    let io: IntersectionObserver | null = null;
    const attach = () => {
      const band = document.querySelector<HTMLElement>("[data-cta-band]");
      if (!band) return false;
      io = new IntersectionObserver(
        ([e]) => setCta({ path: pathname, on: e.isIntersecting && e.intersectionRatio >= 0.19 }),
        { threshold: [0, 0.2] },
      );
      io.observe(band);
      return true;
    };
    // a streamed page may commit its band a moment after the route changes
    const t = attach() ? undefined : setTimeout(attach, 900);
    return () => {
      clearTimeout(t);
      io?.disconnect();
    };
  }, [pathname]);

  // Header back → is a sticky bar pinned under it? Phones and tablets only (the bars are
  // phone rows there; a desktop has the room). Header away → the bar and the button, two layers.
  useEffect(
    () =>
      subscribeHeaderHidden((hidden) => {
        const path = location.pathname;
        const on = !hidden && window.matchMedia("(max-width: 1023.98px)").matches && barPinned();
        setPinned((p) => (p.on === on && p.path === path ? p : { path, on }));
      }),
    [],
  );

  const onContact = pathname === "/contact" || pathname.startsWith("/contact/");
  // a single post only — not /blog/page/N or /blog/category/* list pages
  const article = /^\/blog\/(?!page\/|category\/)[^/]+$/.test(pathname);
  const show =
    past &&
    !overFooter &&
    !(typing.path === pathname && typing.on) &&
    !onContact &&
    !(cta.path === pathname && cta.on) &&
    !(article && headerHidden) &&
    !(pinned.path === pathname && pinned.on) &&
    !(under.path === pathname && under.on);

  return (
    <AnimatePresence>
      {show && (
        <m.a
          href={whatsappHrefForPath(pathname)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          data-wa-pill
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16, transition: { duration: 0.18, ease: ease.out } }}
          transition={{ duration: 0.25, ease: ease.out }}
          className="fixed bottom-[calc(env(safe-area-inset-bottom,0px)+0.75rem)] right-[calc(env(safe-area-inset-right,0px)+1rem)] z-40 flex size-[3.25rem] items-center justify-center gap-2 rounded-pill bg-[#3cd282] text-[0.9375rem] font-semibold text-[#0b0d12] shadow-[0_12px_30px_-12px_rgb(0_0_0/0.7)] transition-[translate,scale,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#5ee29b] active:scale-[0.96] md:bottom-[calc(env(safe-area-inset-bottom,0px)+1rem)] md:right-[calc(env(safe-area-inset-right,0px)+1.5rem)] md:h-12 md:w-auto md:px-5"
        >
          <SocialIcon name="whatsapp" className="size-5 md:size-[18px]" />
          <span className="hidden md:inline">WhatsApp us</span>
        </m.a>
      )}
    </AnimatePresence>
  );
}
