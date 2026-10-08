"use client";

/**
 * Opens the folded row an address points to, inside one section (the rule:
 * src/lib/open-on-hash.ts). The first load is the inline script's job
 * (openOnHashScript, rendered right after the section); this leaf covers the
 * rest of the visit and renders nothing:
 *  - a client-side visit (a post's link to /industries/education#schools):
 *    on mount, in a layout effect, so the row is open before the router
 *    scrolls to it (the URL is already updated by then);
 *  - in-page: hashchange and popstate, and a click on a same-page link to a
 *    fragment (next/link changes the hash without a hashchange), handled in
 *    the capture phase on document, ahead of Lenis's anchor scroll and the
 *    router's, so both measure the opened row. The row opens at the click,
 *    inside the tap's 500 ms, so the rows it moves count no layout shift.
 *    Opening a row above the screen (the hub's FAQ links to two rows) makes
 *    the page taller there, and Chrome's scroll anchoring moves the scroll
 *    position to keep the screen still, before Lenis has seen a scroll
 *    event: Lenis would measure the row against its own stale position
 *    (rect.top plus animatedScroll) and stop the row's height above it. So
 *    Lenis re-reads the position and the page's height (resize) first.
 */
import { useEffect, useLayoutEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { openHashTarget } from "@/lib/open-on-hash";

export function OpenOnHash({ scope }: { scope: string }) {
  // Lenis is created after the first paint (SmoothScroll): read it at click time, never re-subscribe for it
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  useLayoutEffect(() => {
    const open = () => openHashTarget(scope, window.location.hash);
    open();
    const onClick = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!a) return;
      try {
        const url = new URL(a.getAttribute("href") ?? "", window.location.href);
        if (url.origin === window.location.origin && url.pathname === window.location.pathname && url.hash && openHashTarget(scope, url.hash))
          lenisRef.current?.resize();
      } catch {
        // not a URL: nothing to open
      }
    };
    window.addEventListener("hashchange", open);
    window.addEventListener("popstate", open);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("hashchange", open);
      window.removeEventListener("popstate", open);
      document.removeEventListener("click", onClick, true);
    };
  }, [scope]);
  return null;
}
