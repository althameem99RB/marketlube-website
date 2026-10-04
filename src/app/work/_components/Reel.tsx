"use client";

/**
 * On-demand reels for the portfolio. Nothing plays by itself: a reel rests
 * on its poster until someone hovers (fine pointers), and one shared slot
 * means starting a reel pauses whichever one was playing — never more than
 * one moving picture from these tiles at a time. The <video> only mounts on
 * first request (zero video bytes before that), pauses when it scrolls away,
 * the tab hides or the film viewer opens, and reduced motion gets no hover
 * previews. The gallery's "Watch" pill (and a press anywhere on the tile)
 * opens the whole film, with its sound, in the film viewer (`film`); a reel
 * without one keeps the old "Play reel" toggle for its muted loop.
 */
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { FilmItem } from "@/components/film/film-link";
import { FilmWatch } from "@/components/film/FilmWatch";
import { FILM_VIEWER_EVENT, filmViewerOpen } from "@/components/film/viewer-state";
import { cn } from "@/lib/cn";

/* ———————————————— one shared playback slot ———————————————— */

let current: HTMLVideoElement | null = null;
let hideBound = false;

function claim(v: HTMLVideoElement) {
  if (current && current !== v) current.pause();
  current = v;
  if (!hideBound) {
    hideBound = true;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) current?.pause();
    });
    window.addEventListener(FILM_VIEWER_EVENT, () => {
      if (filmViewerOpen()) current?.pause();
    });
  }
}

function release(v: HTMLVideoElement) {
  if (current === v) current = null;
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Mounts a muted loop on first request and keeps it in the shared slot */
function useReel(active: boolean) {
  const ref = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false);
  const [playing, setPlaying] = useState(false);

  // arm on the first request (setState outside the effect body's sync path)
  if (active && !armed) setArmed(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (active && !filmViewerOpen()) {
      claim(v);
      v.play().catch(() => setPlaying(false));
    } else {
      v.pause();
    }
  }, [active, armed]);

  useEffect(() => {
    const v = ref.current;
    return () => {
      if (v) {
        v.pause();
        release(v);
      }
    };
  }, [armed]);

  const video = (src: string, poster: string, className?: string) =>
    armed ? (
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
        disablePictureInPicture
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={cn(
          "absolute inset-0 size-full object-cover transition-opacity duration-hover ease-hover",
          playing ? "opacity-100" : "opacity-0",
          className,
        )}
      />
    ) : null;

  return { video, playing };
}

/* ———————————————— grid tile preview (hover only) ———————————————— */

/** Plays a tile's reel while the pointer is over it (fine pointers, motion allowed) */
export function HoverReel({ src, poster, active }: { src: string; poster: string; active: boolean }) {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(!reduced()), []);
  const { video } = useReel(active && ok);
  return video(src, poster);
}

/* ———————————————— gallery player (hover preview + play button) ———————————————— */

export function ReelPlayer({
  src,
  poster,
  alt,
  sizes,
  fit = "cover",
  film,
  set = "work",
  className,
  children,
}: {
  src: string;
  /** loader-friendly poster (project-meta → posterSrc) */
  poster: string;
  alt: string;
  sizes: string;
  fit?: "cover" | "contain";
  /** the whole film with its sound, for the film viewer */
  film?: FilmItem;
  /** the viewer's set (the page's films) */
  set?: string;
  className?: string;
  /** optional overlay (caption) */
  children?: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [inView, setInView] = useState(true);
  const active = inView && (pinned || hover);
  const { video, playing } = useReel(active);

  // scrolled away → stop (and forget the pin)
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setInView(e.intersectionRatio > 0.2);
      if (e.intersectionRatio <= 0.2) setPinned(false);
    }, { threshold: [0, 0.2, 0.5] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={box}
      className={cn("absolute inset-0", className)}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse" && !reduced()) setHover(true);
      }}
      onPointerLeave={() => setHover(false)}
    >
      <Image
        src={poster}
        alt={alt}
        fill
        sizes={sizes}
        className={fit === "cover" ? "object-cover" : "object-contain"}
      />
      {video(src, poster, fit === "contain" ? "object-contain" : undefined)}
      {children}
      {film ? (
        <FilmWatch film={film} set={set} label={alt} />
      ) : (
        <Button
          type="button"
          variant="white"
          size="sm"
          aria-pressed={playing}
          aria-label={playing ? `Pause reel: ${alt}` : `Play reel: ${alt}`}
          onClick={() => {
            const next = !(playing || pinned);
            setPinned(next);
            if (!next) setHover(false);
          }}
          className="absolute bottom-3 left-3 h-11 px-4 text-[0.8125rem] md:bottom-4 md:left-4 md:px-3.5 md:pointer-fine:h-9"
        >
          <span className="flex items-center gap-1.5">
            {playing ? (
              <Pause aria-hidden className="size-3.5 fill-current" strokeWidth={0} />
            ) : (
              <Play aria-hidden className="size-3.5 fill-current" strokeWidth={0} />
            )}
            {playing ? "Pause" : "Play reel"}
          </span>
        </Button>
      )}
    </div>
  );
}
