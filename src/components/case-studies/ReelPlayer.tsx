"use client";

/**
 * Driver for a set of muted previews (CaseReels: VONA's Meta ads, Bosq's
 * chair films, Skymark's reels and its landscape conclave film).
 * Server-rendered tiles ([data-reel]) each hold a poster (next/image), a
 * <video preload="none"> and a full-tile toggle button; this only plays and
 * pauses them.
 * - In view: tiles that are at least 60% on screen play, the most visible
 *   first (ties in page order): one at a time on phones (the mobile video
 *   budget, shared by every player on the page), two from 768 px so the
 *   lead pair runs side by side. Anything
 *   that leaves the screen, or a hidden tab, pauses.
 * - Mouse: hovering a tile plays it. Touch, keyboard and click: the toggle
 *   plays or pauses by hand; a tile paused by hand stays paused until it
 *   leaves the screen.
 * - prefers-reduced-motion or Save-Data: nothing plays on its own and no
 *   video bytes load until someone presses play (preload="none").
 * - The poster stays until the video is really "playing" (CSS fades it in).
 * - A full film open in its dialog (FullFilm, Bosq) pauses every preview.
 */
import { useEffect, useRef, type ReactNode } from "react";

/** Phones play one at a time (MOBILE-DESIGN-PLAN video budget); wider screens show the lead pair together */
const MAX_PHONE = 1;
const MAX_WIDE = 2;
const IN_VIEW = 0.6;
const THRESHOLDS = [0, 0.25, 0.5, 0.6, 0.75, 0.9, 1];

type Conn = { saveData?: boolean };

/** Fired (bubbling) by a child that changes what may play, e.g. FullFilm opening or closing its dialog */
export const REEL_SYNC = "reelplayer:sync";

/**
 * Phones: one preview at a time across every ReelPlayer on the page, not
 * just inside one (Skymark has two: the reels chapter and the conclave
 * film). `phoneSlot` is the tile that holds it; a player that takes or frees
 * it asks the others to re-sync. A tap takes it from whoever holds it.
 */
let phoneSlot: HTMLElement | null = null;
const players = new Set<() => void>();

export function ReelPlayer({
  className,
  maxWide = MAX_WIDE,
  children,
}: {
  className?: string;
  /** How many may play at once from 768 px (default 2; Bosq's three films run together) */
  maxWide?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const tiles = Array.from(root.querySelectorAll<HTMLElement>("[data-reel]"));
    const video = new Map<HTMLElement, HTMLVideoElement>();
    for (const t of tiles) {
      const v = t.querySelector("video");
      if (v) video.set(t, v);
    }
    if (!video.size) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    const phone = window.matchMedia("(max-width: 47.99rem)");
    const cap = () => (phone.matches ? MAX_PHONE : maxWide);
    const conn = (navigator as Navigator & { connection?: Conn }).connection;
    const auto = () => !reduce.matches && !conn?.saveData;

    const ratio = new Map<HTMLElement, number>();
    const chosen = new Set<HTMLElement>(); // started by hand
    const held = new Set<HTMLElement>(); // paused by hand, until it leaves the screen
    let hovered: HTMLElement | null = null;
    let raf = 0;

    // coarse buckets, so 0.98 vs 1 doesn't reorder two fully visible tiles
    const rank = (t: HTMLElement) => {
      const r = ratio.get(t) ?? 0;
      return r >= 0.95 ? 1 : Math.round(r * 10) / 10;
    };
    const play = (t: HTMLElement) => {
      const v = video.get(t);
      if (!v || !v.paused) return;
      v.muted = true;
      v.play()?.catch(() => {
        /* blocked (low-power mode etc.): the poster stays */
      });
    };
    const stop = (t: HTMLElement) => {
      const v = video.get(t);
      if (v && !v.paused) v.pause();
    };

    const sync = () => {
      raf = 0;
      const want = new Set<HTMLElement>();
      // a full film open in its dialog (FullFilm) pauses every preview behind it
      if (!document.hidden && !root.querySelector("dialog[open]")) {
        for (const t of chosen) want.add(t);
        if (hovered && !held.has(hovered)) want.add(hovered);
        if (auto()) {
          const seen = tiles
            .filter((t) => video.has(t) && (ratio.get(t) ?? 0) >= IN_VIEW && !held.has(t))
            .sort((a, b) => rank(b) - rank(a)); // stable: ties keep page order
          for (const t of seen) {
            if (want.size >= cap()) break;
            want.add(t);
          }
        }
      }
      if (phone.matches) {
        // another player's tile holds the page's one phone slot: this player waits
        if (phoneSlot && !root.contains(phoneSlot)) {
          want.clear();
          chosen.clear();
        }
        const mine = want.values().next().value ?? null;
        if (mine !== phoneSlot && (mine || (phoneSlot && root.contains(phoneSlot)))) {
          phoneSlot = mine;
          others();
        }
      } else if (phoneSlot && root.contains(phoneSlot)) {
        phoneSlot = null; // wider than a phone: no shared slot
      }
      for (const t of video.keys()) {
        if (want.has(t)) play(t);
        else stop(t);
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };
    const others = () => {
      for (const s of players) if (s !== schedule) s();
    };
    players.add(schedule);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const t = e.target as HTMLElement;
          ratio.set(t, e.isIntersecting ? e.intersectionRatio : 0);
          if (!e.isIntersecting) {
            chosen.delete(t);
            held.delete(t);
            if (hovered === t) hovered = null;
          }
        }
        schedule();
      },
      { threshold: THRESHOLDS },
    );

    const ac = new AbortController();
    const { signal } = ac;
    for (const [t, v] of video) {
      io.observe(t);
      const btn = t.querySelector("button");
      v.addEventListener(
        "playing",
        () => {
          t.setAttribute("data-playing", "");
          btn?.setAttribute("aria-pressed", "true");
        },
        { signal },
      );
      v.addEventListener(
        "pause",
        () => {
          t.removeAttribute("data-playing");
          btn?.setAttribute("aria-pressed", "false");
        },
        { signal },
      );
      t.addEventListener(
        "pointerenter",
        (e) => {
          if (e.pointerType !== "mouse" || !mouse.matches || !auto()) return;
          hovered = t;
          schedule();
        },
        { signal },
      );
      t.addEventListener(
        "pointerleave",
        (e) => {
          if (e.pointerType !== "mouse" || hovered !== t) return;
          hovered = null;
          schedule();
        },
        { signal },
      );
      btn?.addEventListener(
        "click",
        () => {
          if (v.paused) {
            held.delete(t);
            if (phone.matches) {
              chosen.clear(); // phones: the tapped one replaces any other, in this player and the rest
              if (phoneSlot !== t) {
                phoneSlot = t;
                others();
              }
            }
            chosen.add(t);
          } else {
            chosen.delete(t);
            held.add(t);
            if (hovered === t) hovered = null;
          }
          schedule();
        },
        { signal },
      );
    }
    document.addEventListener("visibilitychange", schedule, { signal });
    root.addEventListener(REEL_SYNC, schedule, { signal });
    reduce.addEventListener("change", schedule, { signal });
    phone.addEventListener("change", schedule, { signal });

    return () => {
      ac.abort();
      io.disconnect();
      cancelAnimationFrame(raf);
      for (const t of video.keys()) stop(t);
      players.delete(schedule);
      if (phoneSlot && root.contains(phoneSlot)) {
        phoneSlot = null;
        others();
      }
    };
  }, [maxWide]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
