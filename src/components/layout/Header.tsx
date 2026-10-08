"use client";

/**
 * Global header — logo, plain-type nav on quiet pills, one lime "Start a
 * project". Transparent over the top of the page; past 8px it sits on a
 * feathered plate: a frosted gradient that fades out 28px under the bar
 * instead of ending on a hairline. Hides on scroll down, returns on scroll
 * up. Scroll state comes from Lenis' own scroll event (no extra listeners,
 * no layout reads) and is written straight to data attributes, so
 * scrolling never re-renders React (states: header.module.css).
 *
 * Services + Industries open one floating glass panel (MegaMenu.tsx):
 * plain lists and the real-work preview on the right. From closed, 100 ms
 * of hover intent opens it (so sliding along the nav never flashes it);
 * once open, moving between the two triggers switches instantly, and
 * leaving closes it after a 120 ms grace. The panel mounts on first intent
 * and stays mounted; that first intent also preloads its pictures. Click /
 * Enter / Space / ↓ open it at once; Esc closes it and hands focus back to
 * the trigger. While it's open the page underneath is dimmed (no blur).
 *
 * Phones: a full-screen sheet — big links, expandable plain lists
 * (Services · Industries · Markets), a rail of real work and a sticky lime
 * CTA with WhatsApp beside it. While it's open the page behind is inert
 * (header bar, main, footer, WhatsApp button); closing it (Close, Esc)
 * hands focus back to the Menu button. The bar pads under the status bar
 * / Dynamic Island (safe-area-inset-top) in the installed web app.
 */
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { AnimatePresence, m } from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowRight, ChevronDown, Plus, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ease } from "@/components/motion/MotionProvider";
import { OfficeStatus } from "@/app/contact/_components/OfficeStatus";
import { mainNav, pillars, site, type PillarKey } from "@/content/site";
import { cn } from "@/lib/cn";
import { MegaMenu, preloadDefaults, preloadMenu } from "./MegaMenu";
import type { MenuKey, NavIndustry, NavMarket, NavPreviews, NavRecent, NavService } from "./navTypes";
import s from "./header.module.css";
import { whatsappHrefForPath } from "@/lib/whatsapp";

export type { NavIndustry, NavMarket, NavPreviews, NavRecent, NavService } from "./navTypes";

type SheetSub = "services" | "industries" | "markets";

/**
 * The GCC / India money pages (src/content/locations.ts slugs). Kept here
 * as a slim list so the client header doesn't pull the location copy into
 * its bundle; layout.tsx may pass `markets` instead.
 */
const MARKETS: NavMarket[] = [
  { href: "/digital-marketing-agency-kerala", label: "Kerala" },
  { href: "/digital-marketing-agency-kochi", label: "Kochi" },
  { href: "/digital-marketing-agency-dubai", label: "Dubai" },
  { href: "/digital-marketing-agency-gcc", label: "GCC" },
  { href: "/digital-marketing-agency-riyadh", label: "Riyadh" },
  { href: "/digital-marketing-agency-qatar", label: "Qatar" },
];

type NavItem = { href: string; label: string; menu?: MenuKey };

/**
 * Top-level nav: site.ts' mainNav plus "Case studies", slotted in before
 * About (skipped if mainNav already lists it) — Work · Services ·
 * Industries · Case studies · About · Blog.
 */
const NAV: NavItem[] = (() => {
  const items: NavItem[] = mainNav.map((n) => ({ ...n }));
  if (!items.some((n) => n.href === "/case-studies")) {
    const at = items.findIndex((n) => n.href === "/about");
    items.splice(at < 0 ? items.length : at, 0, { href: "/case-studies", label: "Case studies" });
  }
  return items;
})();

/* ———————————————— Phone sheet palette + work rail ———————————————— */

const LIME = "#c6f432";

/** Pillar identity colours — shared with the home services section */
const PILLAR_TONE: Record<PillarKey, string> = {
  grow: LIME,
  brand: "#ff6b2c",
  build: "#4cc9ff",
};

/* ———————————————— Desktop menu timing ———————————————— */

/** Hover on a closed trigger before its menu opens (cancelled if the pointer leaves) */
const INTENT_MS = 100;
/** Pointer off the bar + panel: how long before the menu closes */
const GRACE_MS = 90;
/** A click this soon after hover opened the menu keeps it open instead of toggling it shut */
const CLICK_KEEP_MS = 500;

type MenuState = {
  /** The open menu (null = closed) */
  menu: MenuKey | null;
  /** The panel on show — stays set while the shell fades out */
  shown: MenuKey;
  /** Opened from closed: panels swap without their crossfade */
  fresh: boolean;
};

const focusFirstRow = (key: MenuKey) =>
  document.querySelector<HTMLElement>(`#mega-${key} [data-row]`)?.focus({ preventScroll: true });

/* ———————————————— The menus' real work, fetched on first intent ———————————————— */

type NavData = { previews?: NavPreviews; recent: NavRecent[] };
let navData: Promise<NavData | null> | null = null;

/**
 * /nav-previews.json (src/app/nav-previews.json/route.ts), once per page load: kept out of every
 * page's HTML. Until it lands the panel shows its word blocks and the sheet has no work rail. A
 * failed fetch is forgotten, so the next intent tries again.
 */
function loadNavData(): Promise<NavData | null> {
  navData ??= fetch("/nav-previews.json")
    .then((r) => (r.ok ? (r.json() as Promise<NavData>) : null))
    .catch(() => null)
    .then((d) => {
      if (!d || !Array.isArray(d.recent)) {
        navData = null;
        return null;
      }
      return d;
    });
  return navData;
}

/* ———————————————— Header ———————————————— */

export function Header({
  services,
  industries,
  markets = MARKETS,
  previews,
  recent = [],
}: {
  services: NavService[];
  industries: NavIndustry[];
  markets?: NavMarket[];
  /** The mega menu's real-work previews; by default fetched on first intent (loadNavData) */
  previews?: NavPreviews;
  /** The phone sheet's "Recent work" rail; by default fetched on first intent */
  recent?: NavRecent[];
}) {
  const pathname = usePathname();
  const [loaded, setLoaded] = useState<NavData | null>(null);
  const previewsNow = loaded?.previews ?? previews;
  const recentNow = loaded?.recent ?? recent;
  /** Fetch the menus' work (once); `then` runs with it, e.g. to warm a menu's pictures */
  const want = useCallback((then?: (d: NavData) => void) => {
    void loadNavData().then((d) => {
      if (!d) return;
      setLoaded((cur) => cur ?? d);
      then?.(d);
    });
  }, []);
  const [nav, setNav] = useState<MenuState>({ menu: null, shown: "services", fresh: true });
  const [armed, setArmed] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [path, setPath] = useState(pathname);
  const barRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  /** The open menu, readable synchronously from handlers and timers */
  const menuNow = useRef<MenuKey | null>(null);
  const armedRef = useRef(false);
  const intentTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openedAt = useRef(0);
  const focusPanel = useRef(false);
  const restoreFocus = useRef(false);
  const scroll = useRef({ last: 0, hidden: false, scrolled: false, menuAt: -1 });

  // Close everything on navigation (state derived during render, no effect)
  if (path !== pathname) {
    setPath(pathname);
    if (nav.menu) setNav({ ...nav, menu: null });
    menuNow.current = null;
    setSheet(false);
  }

  /** The one way the open menu changes: timers cleared, mirror updated now */
  const setMenu = useCallback((menu: MenuKey | null) => {
    clearTimeout(intentTimer.current);
    clearTimeout(closeTimer.current);
    const prev = menuNow.current;
    if (menu === prev) return;
    menuNow.current = menu;
    if (menu) {
      openedAt.current = performance.now();
      setNav({ menu, shown: menu, fresh: prev === null });
    } else {
      setNav((n) => ({ ...n, menu: null }));
    }
  }, []);
  const closeNow = useCallback(() => setMenu(null), [setMenu]);
  /** Pointer back on the bar/panel: cancel a pending close */
  const hold = useCallback(() => clearTimeout(closeTimer.current), []);
  /** Pointer off a trigger or the panel: cancel a pending open, close after the grace */
  const release = useCallback(() => {
    clearTimeout(intentTimer.current);
    if (!menuNow.current) return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(null), GRACE_MS);
  }, [setMenu]);
  const onTabOut = useCallback(
    (dir: "next" | "prev") => {
      const key = menuNow.current;
      if (!key) return;
      const trigger = navRef.current?.querySelector<HTMLElement>(`[aria-controls="mega-${key}"]`);
      if (dir === "prev") {
        trigger?.focus();
        return;
      }
      setMenu(null);
      (trigger?.nextElementSibling as HTMLElement | null)?.focus();
    },
    [setMenu],
  );

  /** First intent on a trigger: mount the panel (once) and warm its pictures */
  const prime = (key: MenuKey) => {
    if (!armedRef.current) {
      armedRef.current = true;
      setArmed(true);
    }
    if (previewsNow) preloadMenu(key, services, industries, previewsNow);
    else want((d) => preloadMenu(key, services, industries, d.previews));
  };

  /** Scroll → data attributes. Called from Lenis' scroll event only. */
  const onScrollY = useCallback(
    (y: number) => {
      const el = barRef.current;
      if (!el) return;
      const st = scroll.current;
      const scrolled = y > 8;
      if (scrolled !== st.scrolled) {
        st.scrolled = scrolled;
        el.toggleAttribute("data-scrolled", scrolled);
      }
      const dy = y - st.last;
      if (y < 240 || Math.abs(dy) > 6) {
        const hidden = y >= 240 && dy > 0;
        st.last = y;
        if (hidden !== st.hidden) {
          st.hidden = hidden;
          el.toggleAttribute("data-hidden", hidden);
        }
      }
      // a panel opened by hover shouldn't ride along a long scroll
      if (st.menuAt >= 0 && Math.abs(y - st.menuAt) > 80) {
        st.menuAt = -1;
        setMenu(null);
      }
    },
    [setMenu],
  );

  const onLenis = useCallback((l: { scroll: number }) => onScrollY(l.scroll), [onScrollY]);
  const lenis = useLenis(onLenis);

  /**
   * The wordmark keeps href="/" (crawlers, new tabs, other pages: it goes home as before). Already on
   * "/", a plain click was a no-op navigation (Clarity, 7 Oct 2026: dead clicks on it), so it now
   * glides to the top through Lenis (a jump under reduced motion) and moves focus to the start of
   * the page (main, focusable only for that moment), as a fresh load of the page would.
   */
  const homeClick = useCallback(
    (e: ReactMouseEvent<HTMLAnchorElement>) => {
      closeNow();
      if (pathname !== "/" || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (lenis) lenis.scrollTo(0, { immediate: instant, force: true });
      else window.scrollTo({ top: 0, behavior: instant ? "auto" : "smooth" });
      const main = document.getElementById("main");
      if (main) {
        main.setAttribute("tabindex", "-1");
        main.addEventListener("blur", () => main.removeAttribute("tabindex"), { once: true });
        main.focus({ preventScroll: true });
      }
    },
    [closeNow, pathname, lenis],
  );

  // First paint (and back/forward restores) — one read on mount
  useEffect(() => {
    onScrollY(window.scrollY);
  }, [onScrollY]);

  // An open panel closes after a long scroll or a press anywhere outside. A press on the scrim
  // (touch: it takes the tap) waits for the scrim's own click: closing on pointerdown would drop
  // its pointer-events before the click, and the tap would still reach the link underneath.
  useEffect(() => {
    scroll.current.menuAt = nav.menu ? scroll.current.last : -1;
    if (!nav.menu) return;
    const onDown = (e: PointerEvent) => {
      if (e.target === scrimRef.current) return;
      if (!barRef.current?.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [nav.menu, setMenu]);

  // html[data-menu-open]: lets heavy page scenes (the home wall) pause under the panel
  useEffect(() => {
    const root = document.documentElement;
    if (nav.menu) root.setAttribute("data-menu-open", "");
    else root.removeAttribute("data-menu-open");
  }, [nav.menu]);

  // Once a menu has opened, warm the other menu's pictures at idle
  const opened = nav.menu !== null;
  useEffect(() => {
    if (!opened) return;
    const other: MenuKey = nav.shown === "services" ? "industries" : "services";
    const run = () => preloadMenu(other, services, industries, previewsNow);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(run, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(run, 400);
    return () => clearTimeout(id);
  }, [opened, nav.shown, services, industries, previewsNow]);

  // Keyboard-opened panels take focus so Tab walks the panel, not the nav
  useEffect(() => {
    if (!nav.menu || !focusPanel.current) return;
    focusPanel.current = false;
    focusFirstRow(nav.menu);
  }, [nav.menu]);

  // Lock the page under the mobile sheet
  useEffect(() => {
    if (sheet) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = sheet ? "hidden" : "";
  }, [sheet, lenis]);

  // Sheet open → everything behind it is inert (no Tab / screen-reader
  // escape into the page): the skip link and the live site's consent banner
  // too, both outside the page tree (layout.tsx). On close the page comes back
  // first, then focus returns to the Menu button (unless a link in the sheet
  // navigated away).
  useEffect(() => {
    if (!sheet) return;
    const behind = [
      document.querySelector<HTMLElement>("[data-skip-link]"),
      document.querySelector<HTMLElement>('section[aria-label="Cookie choice"]'),
      barRef.current,
      document.getElementById("main"),
      document.querySelector<HTMLElement>("[data-site-footer]"),
      document.querySelector<HTMLElement>("[data-wa-pill]"),
    ].filter((el): el is HTMLElement => Boolean(el));
    for (const el of behind) el.inert = true;
    return () => {
      for (const el of behind) el.inert = false;
      if (restoreFocus.current) {
        restoreFocus.current = false;
        menuBtnRef.current?.focus({ preventScroll: true });
      }
    };
  }, [sheet]);

  // Esc: close now; focus goes back to the trigger if it was in the menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const cur = menuNow.current;
      if (cur) {
        const inside = barRef.current?.contains(document.activeElement) ?? false;
        setMenu(null);
        if (inside) navRef.current?.querySelector<HTMLElement>(`[aria-controls="mega-${cur}"]`)?.focus();
      }
      setSheet((open) => {
        if (open) restoreFocus.current = true;
        return false;
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setMenu]);

  /** Services / Industries trigger: hover intent, instant switch, click/keys */
  const trigger = (key: MenuKey) => ({
    onPointerEnter: (e: ReactPointerEvent) => {
      prime(key);
      if (e.pointerType === "touch") return; // touch opens on click only
      clearTimeout(closeTimer.current);
      if (menuNow.current) return setMenu(key); // already open: switch now
      clearTimeout(intentTimer.current);
      intentTimer.current = setTimeout(() => setMenu(key), INTENT_MS);
    },
    onPointerLeave: (e: ReactPointerEvent) => {
      if (e.pointerType !== "touch") release();
    },
    onFocus: () => prime(key),
    // focus moving off the triggers and out of the panel closes it
    onBlur: (e: ReactFocusEvent) => {
      const to = e.relatedTarget as HTMLElement | null;
      if (to && menuNow.current && !to.closest("[data-mega-trigger], [data-mega]")) setMenu(null);
    },
    onClick: (e: ReactMouseEvent) => {
      prime(key);
      const keyboard = e.detail === 0;
      if (menuNow.current === key) {
        // hover just opened it: the follow-up click shouldn't shut it
        if (!keyboard && performance.now() - openedAt.current < CLICK_KEEP_MS) return;
        return setMenu(null);
      }
      if (keyboard) focusPanel.current = true;
      setMenu(key);
    },
    onKeyDown: (e: ReactKeyboardEvent) => {
      if (e.key !== "ArrowDown") return;
      e.preventDefault();
      prime(key);
      if (menuNow.current === key) return focusFirstRow(key);
      focusPanel.current = true;
      setMenu(key);
    },
  });

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header ref={barRef} data-site-header className={s.bar} data-open={nav.menu || sheet ? "" : undefined}>
        <div aria-hidden className={s.plate} />
        <div className="container-wide relative flex h-[var(--nav-h)] items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Marketlube home"
            onClick={homeClick}
            className="relative z-10 -mx-1 flex min-h-11 shrink-0 items-center rounded-lg px-1"
          >
            <Logo className={cn("text-[1.375rem] md:text-[1.5rem]", s.logo)} />
          </Link>

          {/* Desktop nav — plain type on quiet pills, a lime bar under the current section */}
          <nav
            ref={navRef}
            aria-label="Main"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex"
            onPointerEnter={(e) => {
              if (e.pointerType === "touch") return;
              if (previewsNow) preloadDefaults(services, industries, previewsNow);
              else want((d) => preloadDefaults(services, industries, d.previews));
            }}
          >
            {NAV.map((item) => {
              const active = isActive(item.href);
              const mark = active && <span aria-hidden className={s.mark} />;
              if (item.menu) {
                const key = item.menu;
                return (
                  <button
                    key={item.href}
                    type="button"
                    data-mega-trigger
                    aria-expanded={nav.menu === key}
                    aria-controls={`mega-${key}`}
                    data-current={active ? "" : undefined}
                    className={s.navItem}
                    {...trigger(key)}
                  >
                    {mark}
                    {item.label}
                    <ChevronDown aria-hidden className={s.chev} strokeWidth={2.25} />
                  </button>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeNow}
                  aria-current={active ? "page" : undefined}
                  className={s.navItem}
                >
                  {mark}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="relative z-10 flex items-center gap-2">
            {/* On /contact it jumps to the brief instead of reloading the page */}
            <Button
              href={pathname === "/contact" ? "#brief" : "/contact"}
              aria-current={pathname === "/contact" ? "page" : undefined}
              variant="lime"
              size="sm"
              onClick={closeNow}
              className="hidden sm:inline-flex max-lg:h-11 max-lg:px-5 pointer-coarse:h-11"
            >
              Start a project
            </Button>
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => {
                want();
                setSheet(true);
              }}
              onPointerDown={() => want()}
              onFocus={() => want()}
              aria-label="Open menu"
              aria-expanded={sheet}
              aria-haspopup="dialog"
              className="flex h-11 items-center gap-2.5 rounded-pill border border-line-2 bg-bg/60 px-4 text-[0.875rem] font-medium text-fg active:scale-[0.97] lg:hidden"
            >
              Menu
              <span aria-hidden className="flex w-3.5 flex-col gap-[4px]">
                <span className="block h-[1.5px] bg-current" />
                <span className="block h-[1.5px] bg-current" />
              </span>
            </button>
          </div>
        </div>

        {/* One glass panel for both menus — mounted on first intent, then kept */}
        {armed && (
          <MegaMenu
            open={nav.menu !== null}
            shown={nav.shown}
            fresh={nav.fresh}
            services={services}
            industries={industries}
            markets={markets}
            previews={previewsNow}
            pathname={pathname}
            onNavigate={closeNow}
            onHold={hold}
            onRelease={release}
            onTabOut={onTabOut}
          />
        )}
      </header>

      {/* Dims the page under an open desktop menu (no blur: GPU budget). On touch it takes the
          tap that closes the menu, so the tap never lands on the page (header.module.css). */}
      <div
        ref={scrimRef}
        aria-hidden
        className={s.scrim}
        data-open={nav.menu ? "" : undefined}
        onClick={closeNow}
      />

      <AnimatePresence>
        {sheet && (
          <MobileSheet
            key="sheet"
            onClose={(restore) => {
              restoreFocus.current = restore;
              setSheet(false);
            }}
            services={services}
            industries={industries}
            markets={markets}
            recent={recentNow}
            isActive={isActive}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* ———————————————— Mobile sheet ———————————————— */

function MobileSheet({
  onClose,
  services,
  industries,
  markets,
  recent,
  isActive,
}: {
  /** restore = hand focus back to the Menu button (not when a link navigates) */
  onClose: (restore: boolean) => void;
  services: NavService[];
  industries: NavIndustry[];
  markets: NavMarket[];
  recent: NavRecent[];
  isActive: (href: string) => boolean;
}) {
  // the WhatsApp button names the page the visitor opened the menu on
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<SheetSub | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const go = () => onClose(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(id);
  }, []);

  // Main nav + Markets (a fold-out with no page of its own, after Industries) + Contact
  const rows: { href?: string; label: string; sub?: SheetSub }[] = [];
  for (const n of NAV) {
    rows.push({ href: n.href, label: n.label, sub: n.menu });
    if (n.menu === "industries") rows.push({ label: "Markets", sub: "markets" });
  }
  if (!rows.some((r) => r.sub === "markets")) rows.push({ label: "Markets", sub: "markets" });
  rows.push({ href: "/contact", label: "Contact" });

  // Whole entrance ≤ 250 ms: 200 ms rise, ≤ 50 ms of stagger
  const rise = (i: number) => ({
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: Math.min(i, 5) * 0.01, duration: 0.2, ease: ease.out },
  });

  const toggle = (sub: SheetSub) => setExpanded((cur) => (cur === sub ? null : sub));
  // land-short (a phone in landscape): smaller rows in two columns, so all eight rows sit above
  // the action bar on a 375 px tall screen (it showed three and cut "Markets" in half)
  const bigRow =
    "flex min-h-16 flex-1 items-center gap-3 py-2 text-left text-[clamp(1.875rem,8.5vw,2.625rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-fg land-short:min-h-12 land-short:py-0 land-short:text-[1.375rem] land-short:tracking-[-0.03em]";
  const subLink = (on: boolean) =>
    cn(
      "flex min-h-11 items-center py-1 text-[0.9375rem] leading-snug transition-colors active:text-fg",
      on ? "text-fg underline decoration-[#c6f432] decoration-2 underline-offset-[6px]" : "text-fg-2",
    );
  const allLink = "mt-3 inline-flex min-h-11 items-center gap-1.5 text-[0.875rem] font-medium text-fg";
  const fold = {
    initial: { opacity: 0, y: -6 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.2, ease: ease.out },
  };
  /** The current page: a lime bar under the label, like the desktop nav */
  const label = (text: string, on: boolean) => (
    <span className="relative">
      {text}
      {on && <span aria-hidden className="absolute inset-x-0 -bottom-1 h-[3px] bg-[#c6f432]" />}
    </span>
  );
  const plus = (open: boolean) => (
    <span
      aria-hidden
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-200 ease-[var(--ease-out-quint)]",
        open ? "rotate-45 border-transparent bg-[#c6f432] text-[#0b0d12]" : "border-line-2 text-fg-2",
      )}
    >
      <Plus className="size-5" />
    </span>
  );

  return (
    <m.div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.18 } }}
      transition={{ duration: 0.2, ease: ease.out }}
      className="fixed inset-x-0 top-0 z-[60] flex h-dvh flex-col overflow-y-auto overscroll-contain bg-bg pt-[env(safe-area-inset-top,0px)] lg:hidden"
      data-lenis-prevent
    >
      <div className="container-wide flex h-[var(--nav-h)] shrink-0 items-center justify-between">
        <Link href="/" onClick={go} aria-label="Marketlube home" className="-mx-1 flex min-h-11 items-center px-1">
          <Logo className={cn("text-[1.375rem] md:text-[1.5rem]", s.logo)} />
        </Link>
        <button
          ref={closeRef}
          type="button"
          onClick={() => onClose(true)}
          aria-label="Close menu"
          className="flex h-11 items-center gap-2 rounded-pill border border-line-2 px-4 text-[0.875rem] font-medium text-fg active:scale-[0.97]"
        >
          Close
          <X aria-hidden className="size-4" />
        </button>
      </div>

      <nav aria-label="Mobile" className="container-wide mt-2 flex-1 land-short:mt-0">
        <ul className="border-t border-line land-short:grid land-short:grid-cols-2 land-short:items-start land-short:gap-x-10">
          {rows.map((r, i) => {
            const isOpen = Boolean(r.sub) && expanded === r.sub;
            const active =
              r.sub === "markets" ? markets.some((mk) => isActive(mk.href)) : r.href ? isActive(r.href) : false;
            return (
              <m.li key={r.href ?? r.label} {...rise(i)} className="border-b border-line">
                {r.href ? (
                  <div className="flex items-center justify-between gap-4">
                    <Link href={r.href} onClick={go} aria-current={active ? "page" : undefined} className={bigRow}>
                      {label(r.label, active)}
                    </Link>
                    {r.sub && (
                      <button
                        type="button"
                        onClick={() => toggle(r.sub!)}
                        aria-expanded={isOpen}
                        aria-controls={`sheet-${r.sub}`}
                        aria-label={`${isOpen ? "Hide" : "Show"} ${r.label.toLowerCase()}`}
                        className="-mr-0.5 grid shrink-0 place-items-center"
                      >
                        {plus(isOpen)}
                      </button>
                    )}
                  </div>
                ) : (
                  // A fold-out with no page of its own: the whole row toggles
                  <button
                    type="button"
                    onClick={() => toggle(r.sub!)}
                    aria-expanded={isOpen}
                    aria-controls={`sheet-${r.sub}`}
                    className={cn(bigRow, "w-full justify-between")}
                  >
                    {label(r.label, active)}
                    {plus(isOpen)}
                  </button>
                )}

                {isOpen && r.sub === "services" && (
                  <m.div id="sheet-services" {...fold} className="grid gap-5 pb-6 pt-1">
                    {(Object.keys(pillars) as PillarKey[]).map((p) => (
                      <div key={p}>
                        <p className="mb-1 flex items-center gap-2 text-[0.75rem] font-medium text-fg-3">
                          <span aria-hidden className="size-2" style={{ backgroundColor: PILLAR_TONE[p] }} />
                          {pillars[p].label}
                        </p>
                        <ul className="grid grid-cols-2 gap-x-4">
                          {services
                            .filter((sv) => sv.pillar === p)
                            .map((sv) => {
                              const on = isActive(`/services/${sv.slug}`);
                              return (
                                <li key={sv.slug}>
                                  <Link
                                    href={`/services/${sv.slug}`}
                                    onClick={go}
                                    aria-current={on ? "page" : undefined}
                                    className={subLink(on)}
                                  >
                                    {sv.name}
                                  </Link>
                                </li>
                              );
                            })}
                        </ul>
                      </div>
                    ))}
                    <Link href="/services" onClick={go} className={allLink}>
                      All services <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  </m.div>
                )}
                {isOpen && r.sub === "industries" && (
                  <m.div id="sheet-industries" {...fold} className="pb-6 pt-1">
                    <ul className="grid grid-cols-2 gap-x-4">
                      {industries.map((ind) => {
                        const on = isActive(`/industries/${ind.slug}`);
                        return (
                          <li key={ind.slug}>
                            <Link
                              href={`/industries/${ind.slug}`}
                              onClick={go}
                              aria-current={on ? "page" : undefined}
                              className={subLink(on)}
                            >
                              {ind.name}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                    <Link href="/industries" onClick={go} className={allLink}>
                      All industries <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  </m.div>
                )}
                {isOpen && r.sub === "markets" && (
                  <m.div id="sheet-markets" {...fold} className="pb-6 pt-1">
                    <p className="mb-1 text-[0.75rem] font-medium text-fg-3">
                      Served from our head office in Calicut, Kerala
                    </p>
                    <ul className="grid grid-cols-2 gap-x-4">
                      {markets.map((mk) => {
                        const on = isActive(mk.href);
                        return (
                          <li key={mk.href}>
                            <Link href={mk.href} onClick={go} aria-current={on ? "page" : undefined} className={subLink(on)}>
                              {mk.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </m.div>
                )}
              </m.li>
            );
          })}
        </ul>

        {/* Real work, newest first (a still swipe row: a menu never auto-moves) */}
        {recent.length > 0 && (
        <m.div {...rise(rows.length)} className="mt-9">
          <div className="mb-3 flex items-baseline justify-between">
            <p className="text-[0.8125rem] font-medium text-fg-2">Recent work</p>
            <Link href="/work" onClick={go} className="flex min-h-11 items-center gap-1 text-[0.8125rem] font-medium text-fg-3">
              All work <ArrowRight aria-hidden className="size-3.5" />
            </Link>
          </div>
          <ul className="-mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto overflow-y-hidden px-[var(--gutter)] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {recent.map((w) => {
              // One height, each card the piece's own shape (0.8 to 1.6): a landscape piece fills
              // its card instead of floating between navy bands in a 4:5 box, and a 1.5 to 1.7
              // piece loses at most a sliver at its sides (no words cut)
              const r = Math.min(Math.max(w.ratio ?? 0.8, 0.8), 1.6);
              return (
                <li key={w.src} className="shrink-0 snap-start">
                  <Link href={w.href} onClick={go} className="block" style={{ width: `${(11.25 * r).toFixed(3)}rem` }}>
                    <span className="relative block h-[11.25rem] overflow-hidden rounded-media bg-surface-1">
                      <Image
                        src={w.src}
                        alt={w.alt}
                        fill
                        sizes={`${Math.round(180 * r)}px`}
                        className="object-cover"
                        style={w.focus ? { objectPosition: w.focus } : undefined}
                      />
                    </span>
                    <span className="mt-2 block text-[0.875rem] font-medium leading-snug text-fg">{w.title}</span>
                    <span className="block text-[0.75rem] text-fg-3">{w.cat}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </m.div>
        )}

        <m.div {...rise(rows.length + 1)} className="mt-7 grid gap-1 pb-2">
          <OfficeStatus />
          <a href={`mailto:${site.email}`} className="flex min-h-11 items-center text-[0.9375rem] text-fg-2">
            {site.email}
          </a>
        </m.div>
      </nav>

      {/* Sticky action bar — the CTA never scrolls out of reach */}
      <div className="sticky bottom-0 z-10 mt-6 shrink-0 border-t border-line bg-bg">
        <div className="container-wide flex items-center gap-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3.5 land-short:pb-[max(0.5rem,env(safe-area-inset-bottom))] land-short:pt-2">
          <Link
            href={isActive("/contact") ? "#brief" : "/contact"}
            aria-current={isActive("/contact") ? "page" : undefined}
            onClick={go}
            className="flex h-13 flex-1 items-center justify-center gap-2 rounded-pill bg-[#c6f432] text-[1rem] font-semibold text-[#0b0d12] active:scale-[0.98] land-short:h-11"
          >
            Start a project <ArrowRight aria-hidden className="size-4" />
          </Link>
          <a
            href={whatsappHrefForPath(pathname)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="grid size-13 shrink-0 place-items-center rounded-full bg-[#3cd282] text-[#0b0d12] active:scale-95 land-short:size-11"
          >
            <SocialIcon name="whatsapp" className="size-5" />
          </a>
        </div>
      </div>
    </m.div>
  );
}
