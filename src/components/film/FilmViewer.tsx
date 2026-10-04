"use client";

/**
 * The site-wide film viewer, opened by FilmViewerHost from any film link
 * (film-link.ts). Its own chunk: it loads on the first press of a film.
 * A native modal <dialog> on a flat dark ground: the film framed at its own
 * ratio and never cropped (a 9:16 reel takes a phone's height, a 16:9 film
 * its width), its title, who it was for, the AI-made label on AI films, and
 * Previous / Next through the films of its set. A phone on its side (short
 * landscape) moves the bars into a column beside the film, so the film gets
 * the screen's whole height.
 * - Sound: the film plays with its sound at once (the click that opened it
 *   unlocked the <video>, FilmViewerHost); a browser that still refuses (a
 *   shared link opened cold) gets a big "Play with sound", which takes the
 *   focus. A cut that has no sound says so (and its buttons never promise
 *   sound). One audible film on the page (film-audio.ts), and nothing
 *   behind the viewer plays while it is open (viewer-state.ts).
 * - A film whose file fails shows "This film didn't load" and a link to
 *   the file, also when it failed before this chunk arrived (the host sets
 *   the file inside the click): it is tried once more, now listened to.
 * - The browser's own controls: scrub, volume, full screen, picture in
 *   picture and AirPlay or Cast where the browser offers them, captions
 *   where the film has a WebVTT file; no download item. Below 768 px a film
 *   with a cut framed for phones (`phone`) plays that cut.
 * - Moving: the buttons, ← and → (with no modifier: Alt or Cmd with ← is
 *   the browser's Back; and not while the film has focus: then its own
 *   controls take the arrows, to seek), a sideways swipe on touch; a swipe
 *   that starts on the film's control bar is left to the controls. A swipe
 *   down, Esc, the close chip, a click on the dark ground around the film
 *   and the phone's or browser's Back close it; the host puts the focus
 *   back on the link it opened from.
 * - Focus starts on the close chip; its ring shows when the viewer was
 *   opened from the keyboard or a shared link, and after a pointer open
 *   only once a key is pressed (Safari treats the scripted focus as
 *   keyboard focus). Focus never drops out of the dialog: "Play with sound"
 *   hands it to the film, Copy link's fallback hands it back.
 * - Copy link: the page with ?film=<id>, "Link copied" for two seconds (also
 *   announced), with a fallback for browsers without the clipboard API.
 * - The page behind stays put: viewer-state.ts sets data-film-viewer on
 *   <html> (globals.css: overflow hidden, its scrollbar gutter kept, so
 *   nothing behind shifts and no other script can unlock it), and Lenis
 *   ignores the dialog (data-lenis-prevent). Not lenis.stop(): its class on
 *   <html> restyles the whole page (SmoothScroll.tsx), a long task on the
 *   home page as the viewer opened. Safe-area aware.
 * - Motion: a 200 ms fade in and a short settle between films (Web
 *   Animations, no stylesheet); reduced motion opens and swaps at once. A
 *   finger dragging the film is followed either way.
 * Flat and plain (v3): a dark ground, the film, plain type, a cream close
 * chip and outlined buttons. No glass, no blur, no glow, no gradient.
 */
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Link2, Play, VolumeX, X } from "lucide-react";
import { claimSound, releaseSound, type SoundOwner } from "./film-audio";
import { filmCut, filmShareUrl } from "./film-link";
import type { Opened, ShowHow } from "./FilmViewerHost";
import { setFilmViewerOpen } from "./viewer-state";
import { cn } from "@/lib/cn";

const pad = (n: number) => String(n).padStart(2, "0");
const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";
/** The film's own control bar: a drag that starts this close to its bottom edge is the controls' */
const BAR = 64;

const outline =
  "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-pill border border-white/28 text-[0.875rem] font-medium text-fg transition-[background-color,color,border-color,scale] duration-hover ease-hover hover:border-white hover:bg-white hover:text-[#0b0d12] active:scale-[0.97] [&_svg]:size-4 [&_svg]:shrink-0";

export function FilmViewer({
  open,
  video,
  onMove,
  onClose,
}: {
  open: Opened;
  /** the one <video>, made and unlocked by the host inside the click */
  video: HTMLVideoElement;
  onMove: (at: number, how: ShowHow) => void;
  onClose: () => void;
}) {
  const { items, at, opener, gesture, keyboard } = open;
  const film = items[at];
  const count = items.length;
  const dlg = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const playBtn = useRef<HTMLButtonElement>(null);
  const done = useRef(false);
  const still = useRef(false);
  const first = useRef(true);
  const copyTimer = useRef(0);
  const drag = useRef<{ x: number; y: number; id: number; axis: "x" | "y" | null } | null>(null);
  const [file, setFile] = useState(() => filmCut(film));
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState<"" | "ok" | "fail">("");
  const [said, setSaid] = useState("");
  /** opened by a pointer: the close chip's focus ring waits for a key press */
  const [quiet, setQuiet] = useState(gesture && !keyboard);

  /* Open: the dialog, the video in its frame, the page held still, one sound on the page */
  useLayoutEffect(() => {
    const d = dlg.current;
    const f = frame.current;
    if (!d || !f) return;
    done.current = false;
    still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // phones: the film runs edge to edge (a 9:16 reel takes the screen's height); from md a framed print
    video.className = "absolute inset-0 size-full bg-black object-contain md:rounded-[8px]";
    f.prepend(video);
    if (!d.open) d.showModal();
    // focus starts on the close chip (React's autoFocus can't: the dialog was still closed when it ran)
    closeBtn.current?.focus({ preventScroll: true });
    opener?.removeAttribute("aria-busy");
    setFilmViewerOpen(true, video);
    const owner: SoundOwner = { video, mute: () => (video.muted = true) };
    claimSound(owner);
    if (!still.current) d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: EASE });

    const onError = () => setFailed(true);
    const onPlaying = () => {
      setBlocked(false);
      setFailed(false);
    };
    video.addEventListener("error", onError);
    video.addEventListener("playing", onPlaying);
    return () => {
      done.current = true;
      video.removeEventListener("error", onError);
      video.removeEventListener("playing", onPlaying);
      releaseSound(owner);
      video.pause();
      video.removeAttribute("src");
      video.querySelectorAll("track").forEach((t) => t.remove());
      video.load();
      video.remove();
      if (d.open) d.close();
      setFilmViewerOpen(false);
      window.clearTimeout(copyTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per opening (the host remounts it)
  }, []);

  /* The film on show: file, poster, captions, then play with sound */
  useEffect(() => {
    const f = items[at];
    const c = filmCut(f);
    setFile(c);
    setFailed(false);
    video.querySelectorAll("track").forEach((t) => t.remove());
    if (f.captions) {
      const t = document.createElement("track");
      t.kind = "captions";
      t.srclang = "en";
      t.label = "English";
      t.src = f.captions;
      video.append(t);
    }
    if (c.poster) video.poster = c.poster;
    else video.removeAttribute("poster");
    if (video.getAttribute("src") !== c.src) video.src = c.src;
    // it failed before this viewer was listening (the host set the file inside the click): once more,
    // now with the error listener attached
    else if (video.error) video.load();
    video.setAttribute("aria-label", f.title);
    video.muted = false;
    video.play()?.then(
      () => setBlocked(false),
      (e: unknown) => {
        const name = (e as { name?: string } | null)?.name;
        // refused without a gesture (a shared link): the big Play button
        if (name === "NotAllowedError") setBlocked(true);
        // the file itself failed (it may have failed before the error listener existed)
        else if (name === "NotSupportedError" || video.error) setFailed(true);
      },
    );
    if (first.current) {
      first.current = false;
    } else {
      setSaid(`Film ${at + 1} of ${count}: ${f.title}`);
      if (!still.current) frame.current?.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 180, easing: EASE });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the film follows `at` only
  }, [at]);

  // the browser refused the sound: the big Play is the thing to press, so it takes the focus
  useEffect(() => {
    if (blocked) playBtn.current?.focus({ preventScroll: true });
  }, [blocked]);

  const go = (step: number, how: ShowHow) => {
    if (count > 1) onMove((at + step + count) % count, how);
  };

  const close = () => {
    if (!done.current) onClose();
  };

  const playNow = () => {
    video.muted = false;
    video.play()?.catch(() => {
      /* still refused: the film's own Play control is there */
    });
    // the button goes once the film plays: the focus moves to the film first, never to the page
    video.focus({ preventScroll: true });
    if (document.activeElement !== video) closeBtn.current?.focus({ preventScroll: true });
  };

  const copy = async () => {
    const url = filmShareUrl(film.id);
    let ok = false;
    try {
      await navigator.clipboard.writeText(url);
      ok = true;
    } catch {
      // no clipboard API (or it is blocked): a hidden field inside the dialog and the old copy command,
      // then the focus back on the button
      const back = document.activeElement as HTMLElement | null;
      const t = document.createElement("textarea");
      t.value = url;
      t.setAttribute("readonly", "");
      t.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      dlg.current?.append(t);
      t.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      t.remove();
      back?.focus({ preventScroll: true });
    }
    setCopied(ok ? "ok" : "fail");
    setSaid(ok ? "Link copied" : "Copy failed");
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(""), 2000);
  };

  /** Follow a finger: the frame moves (and fades on a pull down), transform and opacity only */
  const shift = (x: number, y: number, fade: number) => {
    const el = frame.current;
    if (!el) return;
    el.style.transform = x || y ? `translate3d(${x}px, ${y}px, 0)` : "";
    el.style.opacity = fade < 1 ? String(fade) : "";
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") return;
    const r = video.getBoundingClientRect();
    const onBar = e.clientX >= r.left && e.clientX <= r.right && e.clientY <= r.bottom && e.clientY >= r.bottom - BAR;
    if (onBar) return;
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId, axis: null };
  };
  const onDrag = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.axis && Math.hypot(dx, dy) > 10) d.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    if (d.axis === "x" && count > 1) shift(dx * 0.6, 0, 1);
    else if (d.axis === "y" && dy > 0) shift(0, dy, Math.max(0.4, 1 - dy / 480));
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    shift(0, 0, 1);
    if (d.axis === "y" && dy > 90) close();
    else if (d.axis === "x" && Math.abs(dx) > 56) go(dx < 0 ? 1 : -1, "swipe");
  };

  const ratio = file.width / file.height;
  const sound = film.sound !== false;

  return (
    <dialog
      ref={dlg}
      aria-label={`${film.title}, film`}
      data-lenis-prevent=""
      // Esc (and Android's Back): the host closes it, so the history steps back too
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      // a close the browser forced (not ours: our own close() on unmount is followed by a fresh open in
      // development's double effects, so the dialog is open again by the time this event arrives)
      onClose={() => {
        if (!dlg.current?.open) close();
      }}
      onKeyDown={(e) => {
        // a key: from here focus rings show as they should
        setQuiet(false);
        // Alt or Cmd with an arrow is the browser's Back (and Shift or Ctrl are someone else's shortcut)
        if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        // the film itself has focus: its own controls take the arrows (seek)
        if (count < 2 || e.target === video) return;
        e.preventDefault();
        go(e.key === "ArrowRight" ? 1 : -1, "key");
      }}
      className={cn(
        "m-0 h-dvh max-h-none w-full max-w-none overflow-hidden overscroll-contain bg-[#05070c] p-0 text-fg backdrop:bg-[#05070c] open:flex open:flex-col",
        // a phone on its side: the film takes the whole height on the left, the bars stack in a column on the right
        "land-short:open:grid land-short:grid-cols-[minmax(0,1fr)_16rem] land-short:grid-rows-[auto_minmax(0,1fr)_auto]",
      )}
    >
      {/* top: the count, Copy link, close */}
      <div className="flex shrink-0 items-center justify-between gap-3 pl-[var(--pad-l)] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))] md:pr-[var(--pad-r)] md:pt-4 land-short:col-start-2 land-short:row-start-1 land-short:pl-3 land-short:pr-[max(0.75rem,env(safe-area-inset-right))] land-short:pt-3">
        <p className="tnum min-w-0 text-[0.8125rem] text-fg-3">{count > 1 ? `${pad(at + 1)} / ${pad(count)}` : null}</p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={copy}
            className={cn(outline, "px-4", copied === "ok" && "border-[#c6f432] bg-[#c6f432] text-[#0b0d12] hover:border-[#c6f432] hover:bg-[#c6f432]")}
          >
            {copied === "ok" ? <Check aria-hidden strokeWidth={2.25} /> : <Link2 aria-hidden strokeWidth={2} />}
            {copied === "ok" ? (
              <span>Link copied</span>
            ) : copied === "fail" ? (
              <span>Copy failed, try again</span>
            ) : (
              <span>
                Copy link<span className="sr-only"> to this film</span>
              </span>
            )}
          </button>
          <button
            ref={closeBtn}
            type="button"
            onClick={close}
            aria-label="Close the film"
            className={cn(
              "grid size-11 shrink-0 place-items-center rounded-[6px] bg-[#f1ece2] text-[#0b0d12] transition-[background-color,scale] duration-hover ease-hover hover:bg-[#c6f432] active:scale-[0.97]",
              // ! beats the site's unlayered :focus-visible ring (globals.css)
              quiet && "focus-visible:outline-none! focus-visible:shadow-none!",
            )}
          >
            <X aria-hidden className="size-[1.125rem]" strokeWidth={2.25} />
          </button>
        </div>
      </div>

      {/* the film at its own ratio, as large as the screen allows; the dark ground around it closes */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onPointerDown={onDown}
        onPointerMove={onDrag}
        onPointerUp={onUp}
        onPointerCancel={() => {
          drag.current = null;
          shift(0, 0, 1);
        }}
        className="grid min-h-0 flex-1 touch-none select-none place-items-center py-2 [container-type:size] md:px-[var(--pad-l)] md:py-4 land-short:col-start-1 land-short:row-span-3 land-short:row-start-1 land-short:px-[max(0.5rem,env(safe-area-inset-left))] land-short:py-2"
      >
        <div
          ref={frame}
          className="relative"
          style={{ width: `min(100cqw, calc(100cqh * ${ratio}))`, aspectRatio: `${file.width} / ${file.height}` }}
        >
          {/* the <video> is put here (the host's element, unlocked inside the click) */}
          {blocked && !failed && (
            <button
              ref={playBtn}
              type="button"
              onClick={playNow}
              aria-label={`${sound ? "Play with sound" : "Play"}: ${film.title}`}
              className="absolute inset-0 z-[1] grid place-items-center md:rounded-[8px]"
            >
              <span className="inline-flex h-14 items-center gap-2.5 rounded-pill bg-[#f1ece2] px-6 text-[1rem] font-semibold text-[#0b0d12] transition-[background-color,scale] duration-hover ease-hover hover:bg-[#c6f432] active:scale-[0.97]">
                <Play aria-hidden className="size-4 translate-x-px" fill="currentColor" strokeWidth={0} />
                {sound ? "Play with sound" : "Play"}
              </span>
            </button>
          )}
          {failed && (
            <div className="absolute inset-0 z-[1] grid place-items-center bg-surface-1 p-6 text-center md:rounded-[8px]">
              <p className="text-[0.9375rem] leading-relaxed text-fg-2">
                This film didn&apos;t load.{" "}
                <a href={file.src} target="_blank" rel="noopener" className="text-fg underline underline-offset-4">
                  Open the file
                </a>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* what it is, and the way through the set */}
      <div className="flex shrink-0 items-end justify-between gap-4 pb-[max(1rem,env(safe-area-inset-bottom))] pl-[var(--pad-l)] pr-[var(--pad-r)] md:pb-6 land-short:col-start-2 land-short:row-start-3 land-short:flex-col land-short:items-start land-short:gap-3 land-short:pb-[max(0.75rem,env(safe-area-inset-bottom))] land-short:pl-3 land-short:pr-[max(0.75rem,env(safe-area-inset-right))]">
        <div className="min-w-0">
          <h2 className="text-pretty text-[1rem] font-semibold leading-snug text-fg md:text-[1.125rem]">{film.title}</h2>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.8125rem] leading-snug text-fg-3">
            {film.ai && (
              <span className="mr-1 rounded-[4px] bg-[#f1ece2] px-1.5 py-0.5 text-[0.75rem] font-semibold text-[#0b0d12]">
                {film.ai}
              </span>
            )}
            {/* each part whole ("15-second cut" never breaks at its hyphen); a wrap falls between parts */}
            {film.line?.split(" · ").map((part, k, all) => (
              <span key={k} className="whitespace-nowrap">
                {part}
                {k < all.length - 1 ? " ·" : ""}
              </span>
            ))}
            {!sound && (
              <span className="ml-1 inline-flex items-center gap-1 whitespace-nowrap">
                <VolumeX aria-hidden className="size-3.5" strokeWidth={2} />
                No sound
              </span>
            )}
          </p>
        </div>
        {count > 1 && (
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => go(-1, "previous")} aria-label="Previous film" className={cn(outline, "w-11")}>
              <ArrowLeft aria-hidden strokeWidth={2} />
            </button>
            <button type="button" onClick={() => go(1, "next")} aria-label="Next film" className={cn(outline, "w-11")}>
              <ArrowRight aria-hidden strokeWidth={2} />
            </button>
          </div>
        )}
      </div>
      <p aria-live="polite" className="sr-only">
        {said}
      </p>
    </dialog>
  );
}
