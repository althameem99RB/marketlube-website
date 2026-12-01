"use client";

/**
 * What a project shows beside its details, in both views of a portfolio:
 *   - pages: a brand book's pages or an app's screens, one at a time, turning by themselves, with a strip of the rest;
 *   - films: muted previews in one row, each at its own ratio; a press opens the whole film, with its sound, in the
 *     site's film viewer (FilmViewerHost);
 *   - site: the site scrolling in a browser and on a phone (the website portfolio's frames);
 *   - grid: pictures in a grid (posts, screens).
 * `live` is the deck's word: true on the slide in front of you, false on the others (which hold a still and load
 * nothing more). Left out (the landing page), a block runs while it is on screen and the slides are not over it.
 * Reduced motion and Save-Data: nothing turns or plays by itself.
 */
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { Play } from "lucide-react";
import { ScreensPair } from "@/app/website-portfolio/_components/parts";
import { useView } from "@/app/website-portfolio/_components/view";
import { filmLink, watchName } from "@/components/film/film-link";
import { filmViewerOpen, onFilmViewer } from "@/components/film/viewer-state";
import { cn } from "@/lib/cn";
import type { PkFilm, PkMedia } from "./types";

function useActive(ref: RefObject<HTMLElement | null>, live: boolean | undefined) {
  const [seen, setSeen] = useState(false);
  const view = useView();
  useEffect(() => {
    if (live !== undefined) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [live, ref]);
  return live ?? (seen && !view.slides);
}

const calm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

/* ———————— pages ———————— */

const TURN_MS = 3400;

function PagesShow({
  media,
  live,
  name,
  sizes,
}: {
  media: Extract<PkMedia, { kind: "pages" }>;
  live?: boolean;
  name: string;
  sizes: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useActive(ref, live);
  const { pages, frame, fit } = media;
  const n = pages.length;
  const [at, setAt] = useState(0);
  const [hold, setHold] = useState(false);
  const still = live === false;

  useEffect(() => {
    if (!active || hold || n < 2 || calm()) return;
    const t = setInterval(() => setAt((a) => (a + 1) % n), TURN_MS);
    return () => clearInterval(t);
  }, [active, hold, n]);

  // a slide you come back to starts from its first page
  useEffect(() => {
    if (still) setAt(0);
  }, [still]);

  // the page on show, the one before it (fading out) and the one after (loading ahead)
  const wanted = still ? new Set([0]) : new Set([at, (at + 1) % n, (at + n - 1) % n]);
  const first = pages[0];

  return (
    <div
      ref={ref}
      className="pk-pages"
      data-frame={frame}
      style={{ "--pr": first.width / first.height } as CSSProperties}
      onPointerEnter={() => setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div className="pk-pages-frame">
        {frame === "browser" && (
          <div className="pk-bar" aria-hidden>
            <i />
            <i />
            <i />
          </div>
        )}
        <div className="pk-pages-stage" style={{ aspectRatio: `${first.width} / ${first.height}` }} data-fit={fit}>
          {pages.map((p, i) =>
            wanted.has(i) ? (
              <Image
                key={p.src}
                src={p.src}
                alt={i === at ? p.alt : ""}
                width={p.width}
                height={p.height}
                sizes={sizes}
                className="pk-page"
                data-on={i === at ? "" : undefined}
                priority={false}
                loading={i === 0 ? "lazy" : "eager"}
              />
            ) : null,
          )}
        </div>
      </div>
      {n > 1 && (
        <ol className="pk-strip" aria-label={`${name}: pages`}>
          {pages.map((p, i) => (
            <li key={p.src}>
              <button
                type="button"
                className="pk-thumb"
                aria-label={`Page ${i + 1} of ${n}`}
                aria-current={i === at ? "true" : undefined}
                onClick={() => setAt(i)}
                style={{ aspectRatio: `${first.width} / ${first.height}` }}
              >
                {!still && <Image src={p.src} alt="" width={p.width} height={p.height} sizes="(min-width: 1024px) 120px, 22vw" loading="lazy" />}
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/* ———————— films ———————— */

function FilmTile({ f, set, active, sizes }: { f: PkFilm; set: string; active: boolean; sizes: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const sync = () => {
      if (active && !document.hidden && !filmViewerOpen() && !calm()) {
        v.muted = true;
        v.play()?.catch(() => {});
      } else v.pause();
    };
    sync();
    const off = onFilmViewer(sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      off();
      document.removeEventListener("visibilitychange", sync);
      v.pause();
    };
  }, [active]);

  return (
    <figure className="pk-film" data-wide={f.ratio > 1 ? "" : undefined} style={{ "--r": f.ratio } as CSSProperties}>
      <a {...filmLink(f.item, set)} className="pk-film-link" aria-label={watchName(f.item)}>
        <Image
          src={f.poster}
          alt=""
          width={f.ratio >= 1 ? 1280 : 720}
          height={Math.round((f.ratio >= 1 ? 1280 : 720) / f.ratio)}
          sizes={sizes}
          className="pk-film-poster"
        />
        {f.preview && (
          <video
            ref={video}
            className="pk-film-video"
            data-playing={playing ? "" : undefined}
            src={active || playing ? f.preview : undefined}
            muted
            loop
            playsInline
            preload="none"
            disablePictureInPicture
            aria-hidden
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
          />
        )}
        <span className="pk-film-play" aria-hidden>
          <Play fill="currentColor" strokeWidth={0} />
        </span>
        {f.length && (
          <span className="pk-film-len" aria-hidden>
            {f.length}
          </span>
        )}
      </a>
      <figcaption className="pk-film-cap">
        {f.sub && <span className="pk-film-sub">{f.sub}</span>}
        <span className="pk-film-title">{f.title}</span>
      </figcaption>
    </figure>
  );
}

function FilmsRow({ media, live, set }: { media: Extract<PkMedia, { kind: "films" }>; live?: boolean; set: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useActive(ref, live);
  const { films } = media;
  // one row while it reads well, two when the films are many or wide (five reels, three 16:9 tours)
  const sum = films.reduce((a, f) => a + f.ratio, 0);
  // (and two wide films sit one above the other: side by side they would be small)
  const pair = films.length === 2 && films.every((f) => f.ratio > 1.2);
  const split = pair || (sum > 3.3 && films.length > 2);
  const cut = split ? Math.ceil(films.length / 2) : films.length;
  const rows = split ? [films.slice(0, cut), films.slice(cut)] : [films];
  const widest = Math.max(...rows.map((r) => r.reduce((a, f) => a + f.ratio, 0)));
  return (
    <div ref={ref} className="pk-films" data-rows={rows.length} style={{ "--sum": widest } as CSSProperties}>
      {rows.map((row, i) => {
        const s = row.reduce((a, f) => a + f.ratio, 0);
        return (
          <div key={i} className="pk-films-row" style={{ "--row": s } as CSSProperties}>
            {row.map((f) => (
              <FilmTile
                key={f.id}
                f={f}
                set={set}
                active={active}
                sizes={f.ratio > 1 ? "(min-width: 1024px) 40vw, 92vw" : "(min-width: 1024px) 16vw, 44vw"}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}

/* ———————— grid ———————— */

function PicGrid({ media, sizes }: { media: Extract<PkMedia, { kind: "grid" }>; sizes: string }) {
  const [a, b] = media.ratio.split("/").map((x) => Number(x.trim()));
  const vars = { "--ratio": media.ratio, "--rn": a / (b || 1), "--cols": media.cols, "--rows": Math.ceil(media.images.length / media.cols) };
  return (
    <ul className="pk-grid" data-cols={media.cols} style={vars as CSSProperties}>
      {media.images.map((p) => (
        <li key={p.src}>
          <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes={sizes} loading="lazy" />
        </li>
      ))}
    </ul>
  );
}

/* ———————— the block ———————— */

export function MediaBlock({
  media,
  name,
  caption,
  live,
  set,
  view,
  className,
  style,
  enter,
}: {
  media: PkMedia;
  name: string;
  caption?: string;
  /** the deck's: is this the slide in front? (left out on the landing page) */
  live?: boolean;
  /** the film viewer's set: this project's films, a swipe apart */
  set: string;
  view: "page" | "slides";
  className?: string;
  style?: CSSProperties;
  /** the landing page's entrance (LandingMotion, data-pf-in) */
  enter?: string;
}) {
  const wide = view === "slides" ? "(max-aspect-ratio: 4/5) 86vw, 50vw" : "(min-width: 1360px) 760px, (min-width: 1024px) 54vw, 90vw";
  return (
    <div className={cn("pf-block pf-screens pf-t-surf pk-media", className)} data-kind={media.kind} data-pf-in={enter} style={style}>
      {caption && <p className="pf-caption">{caption}</p>}
      {media.kind === "pages" && <PagesShow media={media} live={live} name={name} sizes={wide} />}
      {media.kind === "films" && <FilmsRow media={media} live={live} set={set} />}
      {media.kind === "grid" && (
        <PicGrid media={media} sizes={view === "slides" ? "(max-aspect-ratio: 4/5) 44vw, 17vw" : "(min-width: 1024px) 240px, 44vw"} />
      )}
      {media.kind === "site" && (
        <ScreensPair
          frames={media.frames}
          name={name}
          domain={media.domain}
          live={live ?? true}
          sizes={
            view === "slides"
              ? { d: "(max-aspect-ratio: 4/5) 86vw, 46vw", m: "(max-aspect-ratio: 4/5) 26vw, 12vw" }
              : { d: "(min-width: 1360px) 700px, (min-width: 1024px) 50vw, 86vw", m: "(min-width: 1024px) 190px, 26vw" }
          }
        />
      )}
    </div>
  );
}
