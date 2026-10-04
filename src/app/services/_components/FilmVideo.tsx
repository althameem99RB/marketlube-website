"use client";

/**
 * The muted preview of one real AI film, laid over its poster (which the
 * server renders underneath with next/image, so the tile is complete
 * without JS). Mounts only from md up: on phones the tile is a ~120 px
 * thumbnail and a 2 MB film isn't worth it. The <video> joins the shared
 * InViewVideo budget, so it plays only while it's really on screen, never
 * under reduced motion / Save-Data, and never beside more than one other
 * video. No poster attribute: until the first frame paints the element is
 * transparent and the poster image shows through. At any width a press on
 * the tile opens the whole film, with its sound, in the film viewer (the
 * tile's link, HeroWall); this preview waits while the viewer is open.
 */
import { useRef, useSyncExternalStore, type CSSProperties } from "react";
import { useVideoSlot } from "@/components/ui/InViewVideo";

const WIDE = "(min-width: 768px)";

function subscribe(cb: () => void) {
  const q = window.matchMedia(WIDE);
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
}
const wideNow = () => window.matchMedia(WIDE).matches;
const wideServer = () => false;

function SlotVideo({ src, className, style }: { src: string; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLVideoElement>(null);
  useVideoSlot(ref);
  return (
    <video
      ref={ref}
      className={className}
      style={style}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden
      tabIndex={-1}
    />
  );
}

export function FilmVideo(props: { src: string; className?: string; style?: CSSProperties }) {
  const wide = useSyncExternalStore(subscribe, wideNow, wideServer);
  return wide ? <SlotVideo {...props} /> : null;
}
