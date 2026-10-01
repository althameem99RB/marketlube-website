"use client";

/**
 * next/link that prefetches on intent instead of on sight (perf audit P8,
 * 1 Oct). A plain <Link> prefetches its whole static route as soon as it
 * scrolls into view (Next 16 segment prefetch, 3 to 6 ?_rsc requests per
 * route): one scroll of the home page fetched 35 routes (687 KB) on a phone
 * and 61 (1173 KB) at 1440, parsed on the main thread mid-scroll, for pages
 * most visitors never open. This one waits for a pointer over the link, a
 * touch on it or keyboard focus, then warms that one route with
 * router.prefetch; a click without the head start still navigates
 * client-side. Pass prefetch (true / "auto" / null) to get Next's own
 * viewport prefetch back. Save-Data visitors get no early fetch at all.
 *
 * Drop-in: `import Link from "@/components/home/IntentLink"`. Section and
 * card links only; the header and mega menu keep next/link (the menu already
 * prefetches a row after a 150 ms dwell).
 */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, type ComponentProps } from "react";

type Props = ComponentProps<typeof Link>;

export default function IntentLink({ prefetch = false, onPointerEnter, onTouchStart, onFocus, ...props }: Props) {
  const router = useRouter();
  const warmed = useRef<string | null>(null);
  const warm = () => {
    const href = props.href;
    if (prefetch !== false || typeof href !== "string" || warmed.current === href) return;
    warmed.current = href;
    // same-site pages only (not //host, not files such as /sitemap.xml)
    if (!href.startsWith("/") || href.startsWith("//") || /\.\w+$/.test(href.split(/[?#]/)[0])) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!saveData) router.prefetch(href);
  };
  return (
    <Link
      {...props}
      prefetch={prefetch}
      onPointerEnter={(e) => {
        warm();
        onPointerEnter?.(e);
      }}
      onTouchStart={(e) => {
        warm();
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        warm();
        onFocus?.(e);
      }}
    />
  );
}
