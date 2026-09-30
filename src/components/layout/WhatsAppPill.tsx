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
 *     down to read, back on scroll-up (shared useHeaderHidden signal).
 * Offsets clear the home indicator / notch (safe-area insets).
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
import { useHeaderHidden } from "./useHeaderHidden";

/** Text-entry controls — the ones that raise the on-screen keyboard */
const FIELD =
  'input:not([type="checkbox"],[type="radio"],[type="range"],[type="color"],[type="file"],[type="submit"],[type="button"],[type="reset"],[type="image"],[type="hidden"]),textarea,select,[contenteditable=""],[contenteditable="true"]';
const isField = (t: EventTarget | null) => t instanceof Element && t.matches(FIELD);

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
    const onIn = (e: FocusEvent) => setTyping({ path: location.pathname, on: isField(e.target) });
    const onOut = (e: FocusEvent) => {
      if (isField(e.target) && !isField(e.relatedTarget)) setTyping({ path: location.pathname, on: false });
    };
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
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

  const onContact = pathname === "/contact" || pathname.startsWith("/contact/");
  // a single post only — not /blog/page/N or /blog/category/* list pages
  const article = /^\/blog\/(?!page\/|category\/)[^/]+$/.test(pathname);
  const show =
    past &&
    !overFooter &&
    !(typing.path === pathname && typing.on) &&
    !onContact && !(cta.path === pathname && cta.on) && !(article && headerHidden);

  return (
    <AnimatePresence>
      {show && (
        <m.a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          data-wa-pill
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16, transition: { duration: 0.18, ease: ease.out } }}
          transition={{ duration: 0.25, ease: ease.out }}
          className="fixed bottom-[calc(env(safe-area-inset-bottom,0px)+0.75rem)] right-[calc(env(safe-area-inset-right,0px)+1rem)] z-40 flex size-[3.25rem] items-center justify-center gap-2 rounded-pill bg-[#3cd282] text-[0.9375rem] font-semibold text-[#0b0d12] shadow-[0_12px_30px_-12px_rgb(0_0_0/0.7)] transition-[translate,scale,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#5ee29b] active:scale-[0.96] md:bottom-[max(1rem,env(safe-area-inset-bottom,0px))] md:right-[calc(env(safe-area-inset-right,0px)+1.5rem)] md:h-12 md:w-auto md:px-5"
        >
          <SocialIcon name="whatsapp" className="size-5 md:size-[18px]" />
          <span className="hidden md:inline">WhatsApp us</span>
        </m.a>
      )}
    </AnimatePresence>
  );
}
