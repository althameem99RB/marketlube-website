"use client";

/**
 * Muted, looping, inline video that plays only while it's really on screen,
 * never under reduced motion, never in a hidden tab.
 *
 * Site-wide playback budget: at most MAX_PLAYING (2) of these play at once —
 * 1 on phones (≤ 767 px wide: one screenful, one moving picture) and on
 * data-perf="lite" devices. One shared IntersectionObserver ranks every
 * mounted video by how visible it is; a video qualifies at ≥ 50% visible (or
 * when it fills ≥ 50% of the viewport height), keeps its slot down to 20%
 * (hysteresis, so edge-of-screen tiles don't flap), and the most visible win
 * (a playing one counts as a bit more visible, so two videos scrolling past
 * each other don't trade slots; ties → the one that came into view last,
 * e.g. an opened menu). Everything
 * else sits on its poster, paused. preload="none" + Cloudinary poster = zero
 * video bytes until a video is actually granted a slot.
 *
 * Save-Data (navigator.connection.saveData, or prefers-reduced-data): no
 * autoplay at all — every video stays on its poster (mobile plan §4.7).
 * `playButton` (for standalone videos, never inside a link or an
 * aria-hidden block) adds a 44 px play/pause button whenever autoplay is off
 * (Save-Data or reduced motion); a video the visitor starts keeps playing
 * until it scrolls fully off screen. (The data-perf="lite" flag — ≤ 4 cores
 * or ≤ 4 GB, i.e. most phones incl. every iPhone — keeps the 1-video budget
 * rather than stopping autoplay.)
 *
 * Other <video> owners can join the same budget with useVideoSlot(ref).
 * Nothing in the budget plays while the film viewer is open (viewer-state).
 */
import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { media, cldPoster, cldVideo, hasFilm, isGoneItem, type MediaKey } from "@/content/media";
import { blockColour } from "@/lib/gone-media";
import { isPerfLite } from "@/components/motion/perf";
import { FILM_VIEWER_EVENT, filmViewerOpen } from "@/components/film/viewer-state";

const MAX_PLAYING = 2;
const START = 0.5;
const KEEP = 0.2;
/**
 * A playing video ranks this much more visible than it is (capped at fully
 * visible). Without it, two reels scrolling past each other swapped slots
 * mid-scroll (home hero: pause/play at y 292, 341, 692…), and every swap is
 * a decoder start, a new layer and a re-render in the middle of the scroll.
 * A newcomer still wins a tie on "came into view last" (an opened menu).
 */
const INCUMBENT = 0.3;
const rank = (s: Slot) => (s.on ? Math.min(1, s.score + INCUMBENT) : s.score);
const PHONE = "(max-width: 767px)";

/** manual: started by the visitor (play button) — outside the budget until it leaves the screen */
type Slot = { el: HTMLVideoElement; score: number; seen: number; on: boolean; manual: boolean };

const slots = new Map<HTMLVideoElement, Slot>();
let io: IntersectionObserver | null = null;
let reduce: MediaQueryList | null = null;
let phone: MediaQueryList | null = null;
let lessData: MediaQueryList | null = null;

/** Save-Data on, or the (experimental) prefers-reduced-data query */
function saveData(): boolean {
  if (typeof navigator === "undefined") return false;
  const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(c?.saveData) || Boolean(lessData?.matches);
}
let queued = false;
let seq = 0;

function arbitrate() {
  queued = false;
  const allowed = !document.hidden && !reduce?.matches && !saveData() && !filmViewerOpen();
  for (const s of slots.values()) {
    // a visitor-started video stops once it's fully off screen, the tab hides or a film opens over it
    if (s.manual && (s.score === 0 || document.hidden || filmViewerOpen())) {
      s.manual = false;
      s.el.pause();
    }
  }
  const winners = new Set<Slot>(
    allowed
      ? [...slots.values()]
          .filter((s) => !s.manual && s.score >= (s.on ? KEEP : START))
          .sort((a, b) => rank(b) - rank(a) || b.seen - a.seen)
          .slice(0, isPerfLite() || phone?.matches ? 1 : MAX_PLAYING)
      : [],
  );
  for (const s of slots.values()) {
    if (s.manual) continue;
    if (winners.has(s)) {
      if (!s.on) {
        s.on = true;
        s.el.play().catch(() => {
          s.on = false; // detached / blocked: free the slot
        });
      }
    } else if (s.on || !s.el.paused) {
      s.on = false;
      s.el.pause();
    }
  }
}

function schedule() {
  if (queued) return;
  queued = true;
  // batch every IO entry of this frame into one decision
  requestAnimationFrame(arbitrate);
}

function observer(): IntersectionObserver {
  if (io) return io;
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const s = slots.get(e.target as HTMLVideoElement);
        if (!s) continue;
        const vh = e.rootBounds?.height || window.innerHeight;
        const score = e.isIntersecting ? Math.max(e.intersectionRatio, e.intersectionRect.height / vh) : 0;
        if (score >= START && s.score < START) s.seen = ++seq;
        s.score = score;
      }
      schedule();
    },
    { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] },
  );
  reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  reduce.addEventListener("change", schedule);
  phone = window.matchMedia(PHONE);
  phone.addEventListener("change", schedule);
  lessData = window.matchMedia("(prefers-reduced-data: reduce)");
  // sync, not rAF: hidden tabs don't run rAF, and this must pause right away
  document.addEventListener("visibilitychange", arbitrate);
  window.addEventListener(FILM_VIEWER_EVENT, arbitrate);
  return io;
}

/** Put any muted inline <video> under the shared playback budget */
export function useVideoSlot(ref: RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = observer();
    slots.set(el, { el, score: 0, seen: 0, on: false, manual: false });
    obs.observe(el);
    return () => {
      obs.unobserve(el);
      slots.delete(el);
      el.pause();
      schedule(); // hand the slot to the next candidate
    };
  }, [ref]);
}

/** Autoplay is off (Save-Data / reduced data / reduced motion) — client only */
function subscribeNoAuto(cb: () => void) {
  const qs = [window.matchMedia("(prefers-reduced-motion: reduce)"), window.matchMedia("(prefers-reduced-data: reduce)")];
  qs.forEach((q) => q.addEventListener("change", cb));
  return () => qs.forEach((q) => q.removeEventListener("change", cb));
}
function noAutoNow() {
  return (
    saveData() ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.matchMedia("(prefers-reduced-data: reduce)").matches
  );
}
const noAutoServer = () => false;

export function InViewVideo({
  id,
  className,
  width = 540,
  playButton = false,
}: {
  id: MediaKey;
  className?: string;
  width?: number;
  /** 44 px play/pause button while autoplay is off — standalone videos only */
  playButton?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const item = media[id];
  useVideoSlot(ref);
  const noAuto = useSyncExternalStore(
    playButton ? subscribeNoAuto : subscribeNever,
    playButton ? noAutoNow : noAutoServer,
    noAutoServer,
  );
  const [playing, setPlaying] = useState(false);

  // its file went with Cloudinary (src/lib/gone-media.ts): the film's flat colour block, no player
  if (isGoneItem(item)) return <span aria-hidden className={`block ${className ?? ""}`} style={{ background: blockColour(item.path) }} />;
  // a lost film's still (media.ts filmStill): the picture, about as wide as the film would draw, no player
  if (!hasFilm(item)) return <Image src={item.path} alt={item.alt} fill sizes={`${width}px`} className={className ?? "object-cover"} />;

  const video = (
    <video
      ref={ref}
      className={className}
      src={cldVideo(item, width)}
      poster={cldPoster(item, width)}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      aria-label={item.alt}
      onPlay={playButton ? () => setPlaying(true) : undefined}
      onPause={playButton ? () => setPlaying(false) : undefined}
    />
  );
  if (!playButton || !noAuto) return video;

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    const s = slots.get(el);
    if (el.paused) {
      if (s) s.manual = true;
      el.play().catch(() => {
        if (s) s.manual = false;
      });
    } else {
      if (s) s.manual = false;
      el.pause();
    }
  };

  return (
    <>
      {video}
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} video: ${item.alt}`}
        className="absolute bottom-2 left-2 z-[1] grid size-11 place-items-center rounded-full bg-[#0b0d12]/75 text-white transition-[background-color,scale] duration-150 hover:bg-[#0b0d12] active:scale-95"
      >
        {playing ? (
          <Pause aria-hidden className="size-4" fill="currentColor" strokeWidth={0} />
        ) : (
          <Play aria-hidden className="size-4 translate-x-px" fill="currentColor" strokeWidth={0} />
        )}
      </button>
    </>
  );
}

const subscribeNever = () => () => {};
