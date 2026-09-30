"use client";

/**
 * "Watch the full film": the whole film, with sound, on this page (Bosq's
 * chair films). The server HTML is a plain link to the MP4, so without JS
 * (or with a modifier key) it opens in a new tab. With JS a click opens a
 * native modal <dialog> holding a <video controls>:
 * - nothing loads before the click: the video gets its src only on open,
 *   then plays with sound (the click is the user gesture);
 * - Esc, the close button or a click on the backdrop closes it; closing
 *   pauses the film and drops its src, and focus returns to the link;
 * - the page behind doesn't scroll while it is open (html overflow, and
 *   Lenis ignores the dialog);
 * - while it is open, the muted previews behind it pause (REEL_SYNC →
 *   ReelPlayer).
 * Flat and plain: a dark backdrop, the film, its title and a cream close
 * chip. No glass, no glow. Hovers settle in 150 ms.
 */
import { useRef, type MouseEvent } from "react";
import { Play, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { REEL_SYNC } from "./ReelPlayer";
import s from "./reels.module.css";

export function FullFilm({
  src,
  title,
  length,
  poster,
  width,
  height,
  className,
}: {
  src: string;
  title: string;
  /** "0:22" */
  length: string;
  poster: string;
  width: number;
  height: number;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  const sync = () => dialog.current?.dispatchEvent(new CustomEvent(REEL_SYNC, { bubbles: true }));

  const open = (e: MouseEvent<HTMLAnchorElement>) => {
    const d = dialog.current;
    const v = video.current;
    // no <dialog> support, or a new tab wanted: follow the link
    if (!d || !v || typeof d.showModal !== "function") return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    // poster and src only now: a <video poster> is fetched at page load even inside a closed dialog
    v.poster = poster;
    if (v.getAttribute("src") !== src) v.src = src;
    d.showModal();
    // the page behind stays put while the film is open (as the header's menu sheet does)
    document.documentElement.style.overflow = "hidden";
    sync();
    v.play()?.catch(() => {
      /* autoplay refused: the controls are there */
    });
  };

  const onClose = () => {
    document.documentElement.style.overflow = "";
    const v = video.current;
    if (v) {
      v.pause();
      v.removeAttribute("src");
      v.load();
    }
    sync();
  };

  return (
    <>
      <a
        href={src}
        target="_blank"
        rel="noopener"
        onClick={open}
        className={cn(s.full, className)}
        aria-label={`Watch the full film, ${title}, ${length}, with sound`}
      >
        <span aria-hidden className={s.fullChip}>
          <Play fill="currentColor" strokeWidth={0} />
        </span>
        <span className={s.fullText}>Watch the full film, with sound</span>
      </a>
      <dialog
        ref={dialog}
        data-lenis-prevent=""
        className={s.dialog}
        aria-label={`${title}, full film`}
        onClose={onClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className={s.dialogInner}>
          <div className={s.dialogBar}>
            <p className={s.dialogTitle}>
              {title}
              <span className={s.dialogMeta}> · {length}</span>
            </p>
            <button type="button" className={s.close} onClick={() => dialog.current?.close()} aria-label="Close the film">
              <X aria-hidden />
            </button>
          </div>
          <video
            ref={video}
            className={s.dialogVideo}
            controls
            playsInline
            preload="none"
            width={width}
            height={height}
          />
        </div>
      </dialog>
    </>
  );
}
