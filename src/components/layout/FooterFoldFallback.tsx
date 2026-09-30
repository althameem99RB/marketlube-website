"use client";

/**
 * The footer's sitemap groups are <details> rows on phones and plain open
 * columns from md up. Browsers with ::details-content show the columns with
 * CSS alone (Disclosure openFrom="md"); in the few without it this opens
 * the groups from md up (dropping `name`, which would allow only one open)
 * and folds them again below md. Renders nothing.
 */
import { useEffect } from "react";

const GROUP = "footer-links";

export function FooterFoldFallback() {
  useEffect(() => {
    if (typeof CSS !== "undefined" && CSS.supports?.("selector(::details-content)")) return;
    const groups = [...document.querySelectorAll<HTMLDetailsElement>("[data-site-footer] details")];
    if (!groups.length) return;
    const mq = window.matchMedia("(min-width: 48rem)");
    const apply = () => {
      for (const d of groups) {
        if (mq.matches) {
          d.removeAttribute("name");
          d.open = true;
        } else {
          d.open = false;
          d.setAttribute("name", GROUP);
        }
      }
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return null;
}
