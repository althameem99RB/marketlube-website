"use client";

/**
 * A reel on the work wall. Sits over its lazy poster <img> (WallTile) and
 * joins the site-wide playback budget (useVideoSlot: ≤2 videos play at
 * once on desktop, 1 on phones, the most visible win, all paused in hidden
 * tabs / off screen). The source is picked on mount at ≈ rendered width ×
 * DPR (preload="none", so still zero video bytes until the budget grants
 * this reel a slot); it fades in on its first frame and stays up when
 * paused (a still).
 *
 * Phones (< 768 px, mobile plan §7: ≤ 400 KB of video before the first
 * scroll): poster first. The reel only mounts on the visitor's first
 * scroll / tap / key, or 5 s after the page has loaded — so the first
 * screen spends its bytes on the H1 and the pictures, not on a loop. It
 * mounts once scrolling has paused (IDLE_MS), not inside the gesture that
 * woke it: all five reels mounting in the first hero → logos swipe was a
 * ~50 ms task on a mid-range phone, right as the page started to move.
 * The <video> takes the poster <img>'s own URL as its poster (no extra
 * download), so no reel ever shows a blank frame.
 *
 * `live`: the wall's engine decides which of its films may play at all (the
 * few nearest the middle, within a per-visit download allowance, never
 * while the wall is paused). A reel that is not live is its first frame
 * only: no <video>, no slot in the budget, no bytes.
 */
import { useEffect, useRef, useState } from "react";
import { useVideoSlot } from "@/components/ui/InViewVideo";
import styles from "./wall.module.css";

type Props = {
  /** candidate widths → loop URL, ascending (one entry for a file that plays as it is) */
  sources: { w: number; url: string }[];
  /** the video's own aspect (object-cover: landscape reels are height-bound) */
  ratio: number;
  label: string;
  /** may play now (the wall's engine); false unmounts the video and frees its slot */
  live: boolean;
};

const PHONE = "(max-width: 767px)";
const PHONE_DELAY = 5000;
/** no scroll / touch for this long → mount */
const IDLE_MS = 300;
const WAKE = ["scroll", "touchstart", "pointerdown", "keydown"] as const;

export function WallReel(props: Props) {
  const [go, setGo] = useState(false);

  useEffect(() => {
    if (!window.matchMedia(PHONE).matches) {
      setGo(true);
      return;
    }
    let timer = 0;
    let idle = 0;
    const start = () => {
      stop();
      setGo(true);
    };
    // woken (or the 5 s fallback): mount once the page has been still for
    // IDLE_MS — every further scroll / touch pushes it back
    const soon = () => {
      window.clearTimeout(idle);
      idle = window.setTimeout(start, IDLE_MS);
    };
    const arm = () => {
      timer = window.setTimeout(soon, PHONE_DELAY);
    };
    const stop = () => {
      WAKE.forEach((e) => window.removeEventListener(e, soon));
      window.removeEventListener("load", arm);
      window.clearTimeout(timer);
      window.clearTimeout(idle);
    };
    WAKE.forEach((e) => window.addEventListener(e, soon, { passive: true }));
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return stop;
  }, []);

  return go && props.live ? <Reel {...props} /> : null;
}

function Reel({ sources, ratio, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  useVideoSlot(ref);

  useEffect(() => {
    const v = ref.current;
    if (!v || v.getAttribute("src")) return;
    // layout size (offset*, not the lens/entrance-scaled rect), ×DPR ≤ 2
    const need = Math.max(v.offsetWidth, v.offsetHeight * ratio) * Math.min(2, window.devicePixelRatio || 1);
    const pick = sources.find((s) => s.w >= need) ?? sources[sources.length - 1];
    if (pick) v.src = pick.url;

    // Poster = the tile's own poster <img> (already fetched or about to be)
    const img = v.parentElement?.querySelector<HTMLImageElement>("img");
    if (!img) return;
    const usePoster = () => {
      if (img.currentSrc) v.poster = img.currentSrc;
    };
    if (img.complete) usePoster();
    else img.addEventListener("load", usePoster, { once: true });
    return () => img.removeEventListener("load", usePoster);
  }, [sources, ratio]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      aria-label={label}
      data-on={on ? "" : undefined}
      onPlaying={() => setOn(true)}
      className={styles.reel}
    />
  );
}
