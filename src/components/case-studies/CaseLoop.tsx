"use client";

/**
 * A muted loop over a poster: the new ZAJEL website scrolling, in the case
 * hero, the hero's side frame and the hub card (CaseImage `loop`).
 *
 * The poster is the next/image underneath (server-rendered, the LCP); this
 * adds only a <video>, and only after the page's load event plus an idle
 * moment, so it never competes with the poster. It then joins the site-wide
 * playback budget (InViewVideo's useVideoSlot): it plays only while it is
 * really on screen, one video at a time on phones, and never under reduced
 * motion, Save-Data or in a hidden tab. preload="none", so no video bytes
 * load until it is granted a slot, and it stays invisible until it is
 * really playing, then fades in over the poster (same frame, same size).
 * Decorative: aria-hidden, the poster carries the alt text.
 */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useVideoSlot } from "@/components/ui/InViewVideo";

type Idle = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

export function CaseLoop({ src, className, style }: { src: string; className?: string; style?: CSSProperties }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const w = window as Idle;
    let idle = 0;
    let timer = 0;
    const arm = () => {
      if (w.requestIdleCallback) idle = w.requestIdleCallback(() => setReady(true), { timeout: 1500 });
      else timer = window.setTimeout(() => setReady(true), 300);
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => {
      window.removeEventListener("load", arm);
      if (idle && w.cancelIdleCallback) w.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
  }, []);

  return ready ? <LoopVideo src={src} className={className} style={style} /> : null;
}

function LoopVideo({ src, className, style }: { src: string; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useVideoSlot(ref);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      className={className}
      style={{
        ...style,
        opacity: playing ? 1 : 0,
        // the fade, plus the hub card's hover zoom (case.module.css .zoom)
        transition: "opacity 300ms linear, transform 220ms var(--ease-out-quint)",
      }}
    />
  );
}
