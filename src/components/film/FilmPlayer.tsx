"use client";

/**
 * One film in one frame, with its own sound: the home's brand film
 * (<BrandFilm>) and the Onam reel in "Meet the team" (<TeamDeck>). The
 * caller sizes the frame (its aspect ratio is CSS, so nothing shifts); this
 * draws the poster, the video and the controls, and drives them:
 * - nothing loads until the frame is one viewport from the screen; then the
 *   poster (next/image width variants, a <picture> when there is a phone
 *   cut) and the video's src (preload="none": still no video bytes until it
 *   plays);
 * - muted autoplay once the frame is mostly on screen (60%), looping;
 *   paused once it is mostly off (under 25%), in a hidden tab, or while the
 *   caller says it isn't the one on show (`active`: the deck's lower cards);
 * - "Sound on" is a toggle (aria-pressed, a constant label, so the pressed
 *   state carries the meaning): pressed, it unmutes and plays from where
 *   the film is (the press is the gesture browsers ask for), and the page
 *   keeps one audible film (film-audio.ts mutes any other). Whenever the
 *   player pauses itself it also turns its sound off, so sound only ever
 *   starts from a press, never on its own;
 * - Pause / Play: a film paused by hand stays paused until it leaves the
 *   screen; "CC" shows the captions (films with a WebVTT file) as a plain
 *   ink line. The <track> is only added on the first CC press, so nothing
 *   fetches the file before it and WebKit can't pick the track by itself
 *   and draw its own caption line over the controls; the player alone sets
 *   the track's mode, and a track the browser switches to "showing" goes
 *   straight back to what the CC toggle says;
 * - reduced motion, Data Saver, a still device or ?motion=off (motionOff(),
 *   work-slider/motion-store.ts) and prefers-reduced-data: no autoplay, the
 *   poster with a labelled Play button; the sound toggle still plays it.
 * - "Watch full screen" (`viewer`, the last chip): a link that opens the
 *   film in the site-wide film viewer (FilmViewer.tsx: the browser's own
 *   controls, Copy link, ?film=<id>); this player goes quiet and pauses
 *   while the viewer is open, then carries on as before (muted in view).
 * Which file: the phone cut below 768 px; from 768 px the full-size encode
 * when the frame needs more than 1440 device pixels across (its CSS width x
 * the pixel ratio, capped at 2x) and the device isn't flagged lite, else the
 * lighter one (`wideLite`, 1280 px). A breakpoint crossed later swaps the
 * file at the same moment of the film.
 * Controls: small icon chips tucked into the bottom-right corner, a thin ink
 * fill (45%) under white icons, no blur or glow, so they sit on the film
 * without covering it. Each chip is centred in an invisible 44 px hit area
 * (the button itself), and the focus ring is drawn on the chip. Pressed
 * (sound on, captions on) a chip turns solid ink with a lime icon and a
 * white edge, which reads on every frame colour of the film (lime, yellow,
 * orange, blue, black, cream); the sound toggle also swaps its speaker icon
 * (crossed out when muted, sound waves when on). With autoplay off (above) a
 * larger chip in the middle of the poster plays it too (pointer only: the
 * row's Play button is the one keyboards and screen readers use). While the
 * caller covers the film (`active` false) the row fades out with it.
 * `tapToggle` (the home's brand film): a press anywhere on the film plays or
 * pauses it, as the row's Pause / Play does (Clarity, 7 Oct 2026: phones
 * tapped the film itself and nothing happened). Pointer only, like the big
 * Play: the row's labelled button stays the one keyboards and screen
 * readers use. Off by default, so a deck's own taps (TeamDeck) are untouched.
 */
import { useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import { Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { Film } from "@/content/films";
import { motionOff } from "@/components/work-slider/motion-store";
import { isPerfLite } from "@/components/motion/perf";
import { claimSound, releaseSound, type SoundOwner } from "@/components/film/film-audio";
import { filmLink, type FilmItem } from "@/components/film/film-link";
import { FILM_VIEWER_EVENT, filmViewerOpen } from "@/components/film/viewer-state";
import { cn } from "@/lib/cn";

export type FilmData = Pick<Film, "id" | "title" | "wide" | "wideLite" | "narrow" | "captions">;

/** Starts at this share on screen; stops (and goes quiet) under LEAVE */
const START = 0.6;
const LEAVE = 0.25;
const MD = "(min-width: 768px)";
/** Device pixels across the frame up to which the lighter encode is enough */
const LITE_MAX = 1440;

/** The invisible 44 px hit area (a button or link); the site's ring moves to the chip */
const hit =
  "group/c relative grid size-11 shrink-0 place-items-center rounded-full focus-visible:outline-none! focus-visible:shadow-none!";
/** The visible chip inside it */
const chip =
  "grid size-8 place-items-center rounded-full transition-[background-color,color,scale] duration-hover ease-hover group-active/c:scale-[0.92] group-focus-visible/c:outline-2 group-focus-visible/c:outline-offset-2 group-focus-visible/c:outline-blue-300 sm:size-9 [&_svg]:size-4 [&_svg]:shrink-0 sm:[&_svg]:size-[1.125rem]";
/** Off: a thin ink fill (45%: white icons keep 3.5:1 on the film's cream end card, 3.8:1 on its lime frame), white icon */
const off = "bg-[#0b0d12]/45 text-white group-hover/c:bg-[#0b0d12]/60";
/** Pressed: solid ink, lime icon, white edge (a lime chip would vanish on the film's lime frame at 16 to 18 s) */
const on = "bg-[#0b0d12] text-[#c6f432] ring-1 ring-white/80 group-hover/c:bg-[#1a1f2b]";

function Poster({ film, sizes }: { film: FilmData; sizes: { wide: string; narrow?: string } }) {
  const cls = "pointer-events-none absolute inset-0 size-full select-none object-cover";
  const w = getImageProps({
    alt: "",
    src: film.wide.poster,
    width: film.wide.width,
    height: film.wide.height,
    sizes: sizes.wide,
  }).props;
  if (!film.narrow) {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- getImageProps output (alt="" is in it)
    return <img {...w} className={cls} draggable={false} />;
  }
  const n = getImageProps({
    alt: "",
    src: film.narrow.poster,
    width: film.narrow.width,
    height: film.narrow.height,
    sizes: sizes.narrow ?? "100vw",
  }).props;
  return (
    <picture>
      <source media={MD} srcSet={w.srcSet} sizes={w.sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- getImageProps output (alt="" is in it) */}
      <img {...n} className={cls} draggable={false} />
    </picture>
  );
}

export function FilmPlayer({
  film,
  name,
  sizes,
  active = true,
  viewer,
  className,
  controlsClassName,
  tapToggle = false,
}: {
  film: FilmData;
  /** How the controls name it: "the film" → "Turn sound on for the film" */
  name: string;
  /** The film as the film viewer shows it: adds "Watch full screen" */
  viewer?: FilmItem;
  /** Poster sizes (next/image), for the wide cut and the phone cut */
  sizes: { wide: string; narrow?: string };
  /** False while another card covers it (TeamDeck): paused, quiet, controls hidden */
  active?: boolean;
  /** The frame: give it its aspect ratio (and radius) here */
  className?: string;
  /** Where the controls sit (default: the bottom-right corner) */
  controlsClassName?: string;
  /** A press on the film itself plays / pauses it (pointer only; the row's button is the named control) */
  tapToggle?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const owner = useRef<SoundOwner | null>(null);
  /** Playback state the observers and handlers share (no re-render) */
  const st = useRef({ ratio: 0, inside: false, seen: false, user: false, held: false, active, auto: true });
  const [near, setNear] = useState(false);
  const [auto, setAuto] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [shown, setShown] = useState(false);
  const [sound, setSound] = useState(false);
  const [cc, setCc] = useState(false);
  /** Set by the first CC press: only then is there a <track> (see the header) */
  const [ccWanted, setCcWanted] = useState(false);
  const ccRef = useRef(cc);
  ccRef.current = cc;
  const [cue, setCue] = useState("");

  /* The file for this screen (see the header) */
  const pick = () => {
    if (film.narrow && !window.matchMedia(MD).matches) return film.narrow.src;
    if (!film.wideLite) return film.wide.src;
    const across = (root.current?.clientWidth ?? 0) * Math.min(window.devicePixelRatio || 1, 2);
    return across > LITE_MAX && !isPerfLite() ? film.wide.src : film.wideLite;
  };

  const ensureSrc = () => {
    const v = vid.current;
    if (!v) return;
    const src = pick();
    const had = v.getAttribute("src");
    if (had === src) return;
    const t = had ? v.currentTime : 0;
    const was = had !== null && !v.paused;
    v.setAttribute("src", src);
    if (t) v.addEventListener("loadedmetadata", () => (v.currentTime = t), { once: true });
    if (was) v.play()?.catch(() => {});
  };

  /** The player paused itself: its sound goes too (only a press turns it back on) */
  const quiet = () => {
    const v = vid.current;
    if (v && !v.muted) v.muted = true;
  };

  /** Play or pause to match the state */
  const sync = () => {
    const v = vid.current;
    if (!v) return;
    const s = st.current;
    const go = !document.hidden && !filmViewerOpen() && s.active && !s.held && (s.user ? s.ratio > 0 : s.auto && s.seen);
    if (go) {
      ensureSrc();
      if (v.paused) {
        v.play()?.catch(() => {
          /* refused (low-power mode and the like): the poster and the Play control stay */
        });
      }
    } else if (!v.paused) {
      v.pause();
    }
  };

  /** Off screen, hidden or covered: forget the presses, stop, go quiet */
  const leave = () => {
    const s = st.current;
    s.seen = false;
    s.user = false;
    s.held = false;
    quiet();
  };

  useEffect(() => {
    const el = root.current;
    const v = vid.current;
    if (!el || !v) return;
    const s = st.current;
    v.muted = true;
    v.defaultMuted = true;
    const me: SoundOwner = { video: v, mute: () => (v.muted = true) };
    owner.current = me;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lessData = window.matchMedia("(prefers-reduced-data: reduce)");
    const wide = window.matchMedia(MD);
    const readAuto = () => {
      s.auto = !motionOff() && !lessData.matches;
      setAuto(s.auto);
      sync();
    };
    readAuto();

    const nearIo = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        nearIo.disconnect();
        setNear(true);
        ensureSrc();
      },
      { rootMargin: "100% 0px" },
    );
    nearIo.observe(el);

    const io = new IntersectionObserver(
      ([e]) => {
        const vh = e.rootBounds?.height || window.innerHeight;
        // a frame taller than the screen counts by how much of the screen it fills
        const r = e.isIntersecting ? Math.max(e.intersectionRatio, e.intersectionRect.height / vh) : 0;
        s.ratio = r;
        if (r >= START) {
          s.inside = true;
          s.seen = true;
        } else if ((s.inside && r < LEAVE) || r === 0) {
          s.inside = false;
          leave();
        }
        sync();
      },
      { threshold: [0, 0.1, 0.25, 0.4, 0.6, 0.8, 1] },
    );
    io.observe(el);

    const onVis = () => {
      if (document.hidden) {
        s.user = false;
        quiet();
      }
      sync();
    };
    const onPlay = () => {
      setPlaying(true);
      setStarted(true);
    };
    const onPause = () => setPlaying(false);
    const onPlaying = () => setShown(true);
    const onVolume = () => {
      setSound(!v.muted);
      if (v.muted) releaseSound(me);
    };
    const onWide = () => {
      if (v.getAttribute("src")) ensureSrc();
    };
    // The CC toggle alone decides the captions: a track the browser picks or
    // switches by itself (WebKit's automatic choice, drawn natively over the
    // controls) goes back to "hidden" (our own line) or "disabled"
    const tracks = v.textTracks;
    const ownTracks = () => {
      const want = ccRef.current ? "hidden" : "disabled";
      for (const t of Array.from(tracks)) if (t.mode !== want) t.mode = want;
    };
    tracks.addEventListener("addtrack", ownTracks);
    tracks.addEventListener("change", ownTracks);
    // the film viewer opening: quiet and paused; closing: back to what it was doing
    const onViewer = () => {
      if (filmViewerOpen()) quiet();
      sync();
    };
    window.addEventListener(FILM_VIEWER_EVENT, onViewer);
    document.addEventListener("visibilitychange", onVis);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("playing", onPlaying);
    v.addEventListener("volumechange", onVolume);
    reduce.addEventListener("change", readAuto);
    lessData.addEventListener("change", readAuto);
    wide.addEventListener("change", onWide);

    return () => {
      nearIo.disconnect();
      io.disconnect();
      tracks.removeEventListener("addtrack", ownTracks);
      tracks.removeEventListener("change", ownTracks);
      window.removeEventListener(FILM_VIEWER_EVENT, onViewer);
      document.removeEventListener("visibilitychange", onVis);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("volumechange", onVolume);
      reduce.removeEventListener("change", readAuto);
      lessData.removeEventListener("change", readAuto);
      wide.removeEventListener("change", onWide);
      v.pause();
      releaseSound(me);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reads the film and the state through refs
  }, []);

  // The deck covers or uncovers this card
  useEffect(() => {
    const s = st.current;
    if (s.active === active) return;
    s.active = active;
    if (!active) leave();
    sync();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sync/leave read refs only
  }, [active]);

  // CC drives the track (once the first press has added it): "hidden" sends
  // the cues to our own line, "disabled" stops them
  useEffect(() => {
    const t = vid.current?.textTracks[0];
    if (!t) return;
    t.mode = cc ? "hidden" : "disabled";
    t.oncuechange = cc
      ? () => {
          const c = t.activeCues?.[0] as (TextTrackCue & { text?: string }) | undefined;
          setCue(c?.text ?? "");
        }
      : null;
  }, [cc, ccWanted]);

  const toggleSound = () => {
    const v = vid.current;
    const me = owner.current;
    if (!v || !me) return;
    if (v.muted) {
      ensureSrc();
      claimSound(me);
      v.muted = false;
      st.current.held = false;
      st.current.user = true;
      if (v.paused) {
        v.play()?.catch(() => {
          v.muted = true; // refused even with the press: back to silent
        });
      }
    } else {
      v.muted = true;
    }
  };

  const togglePlay = () => {
    const v = vid.current;
    if (!v) return;
    const s = st.current;
    if (v.paused) {
      s.held = false;
      s.user = true;
      sync();
    } else {
      s.held = true;
      s.user = false;
      v.pause();
    }
  };

  const toggleCc = () => {
    setCcWanted(true);
    setCue("");
    setCc((on) => !on);
  };

  const bigPlay = !auto && !started;

  return (
    <div
      ref={root}
      data-film={film.id}
      data-playing={playing ? "" : undefined}
      className={cn("relative isolate overflow-hidden bg-surface-1", className)}
    >
      {near && <Poster film={film} sizes={sizes} />}
      <video
        ref={vid}
        className={cn(
          "absolute inset-0 size-full object-cover transition-opacity duration-300 ease-[var(--ease-out-quint)] motion-reduce:transition-none",
          shown ? "opacity-100" : "opacity-0",
        )}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        aria-label={film.title}
      >
        {film.captions && ccWanted && <track kind="captions" srcLang="en" label="English" src={film.captions} />}
      </video>

      {cc && cue && (
        <p className="pointer-events-none absolute inset-x-3 bottom-14 z-[1] flex justify-center sm:bottom-16">
          <span className="max-w-[36ch] rounded-[4px] bg-[#0b0d12] px-3 py-1.5 text-center text-[0.9375rem] font-medium leading-snug text-white">
            {cue}
          </span>
        </p>
      )}

      {/* A press on the film plays / pauses it (pointer only: the row's Pause / Play is the named control) */}
      {tapToggle && active && (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={togglePlay}
          className="absolute inset-0 z-[1] cursor-pointer focus-visible:outline-none!"
        />
      )}

      {/* Autoplay off: a larger Play on the poster, for pointers (the row's Play is the named one) */}
      {bigPlay && (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={togglePlay}
          className={cn(hit, "absolute left-1/2 top-1/2 z-[1] size-16 -translate-x-1/2 -translate-y-1/2")}
        >
          <span className={cn(chip, off, "size-14 sm:size-14 [&_svg]:size-6 sm:[&_svg]:size-6")}>
            <Play aria-hidden fill="currentColor" strokeWidth={0} className="translate-x-0.5" />
          </span>
        </button>
      )}

      {/* Icon chips in the bottom-right corner; covered, they fade out with the film */}
      <div
        className={cn(
          "absolute bottom-1 right-1 z-[2] flex items-center transition-[opacity,visibility] duration-200 ease-[var(--ease-out-quint)] motion-reduce:transition-none sm:bottom-2 sm:right-2",
          !active && "invisible opacity-0",
          controlsClassName,
        )}
      >
        <button
          type="button"
          aria-pressed={sound}
          aria-label={`Turn sound on for ${name}`}
          onClick={toggleSound}
          className={hit}
        >
          <span className={cn(chip, sound ? on : off)}>
            {sound ? <Volume2 aria-hidden strokeWidth={2} /> : <VolumeX aria-hidden strokeWidth={2} />}
          </span>
        </button>
        <button type="button" aria-label={`${playing ? "Pause" : "Play"} ${name}`} onClick={togglePlay} className={hit}>
          <span className={cn(chip, off)}>
            {playing ? (
              <Pause aria-hidden fill="currentColor" strokeWidth={0} />
            ) : (
              <Play aria-hidden fill="currentColor" strokeWidth={0} className="translate-x-px" />
            )}
          </span>
        </button>
        {film.captions && (
          <button
            type="button"
            aria-pressed={cc}
            aria-label={`CC: captions for ${name}`}
            onClick={toggleCc}
            className={hit}
          >
            <span className={cn(chip, cc ? on : off, "text-[0.6875rem] font-semibold tracking-[0.02em] sm:text-[0.75rem]")}>
              CC
            </span>
          </button>
        )}
        {viewer && (
          <a
            {...filmLink(viewer, `film:${viewer.id}`)}
            aria-label={`Watch ${name} full screen, with sound`}
            className={hit}
          >
            <span className={cn(chip, off)}>
              <Maximize2 aria-hidden strokeWidth={2} />
            </span>
          </a>
        )}
      </div>
    </div>
  );
}
