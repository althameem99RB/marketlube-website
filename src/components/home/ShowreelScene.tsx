"use client";

/**
 * Statement + showreel — the home page's first pinned scene (desktop only,
 * 200vh total). "Made to perform." starts oversized and settles to scale 1
 * while the reel opens from a small inset window to the full frame; then
 * the caption, a lime pill (ui/Button) and three plain text film tabs (a thin
 * progress line under the playing one) rise in. Scrubbed, so the scroll IS
 * the easing. < lg: no pin — the frame opens once through a clip-path mask.
 * Reduced motion: the final composition, static posters. No glow, no HUD,
 * no gradient type. SSR markup = final state (no JS, no hidden content).
 * `tabbed`: the scene is the first panel of the home's phone tabs
 * (<VideoPair>, "Showreel · Reels · AI films"). Below md it sits on the
 * block's background, starts close to the tab bar and skips the clip-path
 * entrance (opening the tab is the change; a folded panel has no layout to
 * time an entrance against). md and up are unchanged.
 * "Watch with sound" (beside the film tabs) and a press on the frame open
 * the film on show, whole and with its sound, in the film viewer, the films
 * one set (`films`, from the server: VideoPair). A film the viewer may not
 * show (null: the festival film, whose later footage shows children) has
 * neither: the pill keeps its place, unseen, so the tabs never move.
 */
import { useCallback, useRef, useState } from "react";
import { Play } from "lucide-react";
import { gsap, useGSAPAfterPaint, MOTION_OK } from "@/lib/gsap";
import { media, cldPoster, cldVideo, type MediaKey } from "@/content/media";
import { ReelStack, type Clip } from "@/components/home/extra/ReelStack";
import { SHOWREEL } from "@/components/home/showreel-films";
import { filmListLink, type FilmItem } from "@/components/film/film-link";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const FILMS = SHOWREEL;

/** Sharper cut than the default eco loop: q:good, capped (never upscaled) */
const sharp = (id: MediaKey, w: number) =>
  cldVideo(media[id], w, 12).replace("q_auto:eco", "q_auto:good").replace(`w_${w}`, `c_limit,w_${w}`);

const CLIPS: Clip[] = FILMS.map((f) => ({
  src: sharp(f.id, 960),
  srcLg: sharp(f.id, 1600),
  poster: cldPoster(media[f.id], 1280),
  alt: media[f.id].alt,
}));

export function ShowreelScene({
  title = "Made to perform.",
  tabbed = false,
  films,
}: {
  title?: string;
  tabbed?: boolean;
  /** The three films for the film viewer, in tab order */
  films?: (FilmItem | null)[];
}) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  activeRef.current = active;

  // Written straight to the progress lines (no re-render per frame)
  const onTime = useCallback((t: number, d: number) => {
    const p = Math.min(1, t / d);
    bars.current.forEach((b, i) => {
      if (b) b.style.transform = `scaleX(${i === activeRef.current ? p : 0})`;
    });
  }, []);
  const next = useCallback(() => setActive((a) => (a + 1) % FILMS.length), []);
  // the film on show opens in the film viewer (data-film-at says which); a piece that is not a film opens nothing
  const link = films ? filmListLink(films, "showreel", active) : undefined;
  const watchable = Boolean(link?.href);

  useGSAPAfterPaint(
    () => {
      const el = root.current;
      const box = track.current;
      if (!el || !box) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const titleEl = q(".sr-title")[0] as HTMLElement;
        // As big as fits: ≤ 1.6x, never wider than 94% of the viewport
        const startScale = () => Math.min(1.6, (window.innerWidth * 0.94) / titleEl.offsetWidth);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          // The "pin" is CSS: the section is sticky inside a track one
          // viewport taller (see the markup), so this only scrubs.
          scrollTrigger: {
            trigger: box,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        tl.fromTo(
          ".sr-frame",
          { clipPath: "inset(23% 30% 23% 30% round 12px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut", duration: 1 },
          0,
        )
          .fromTo(".sr-video", { scale: 1.18 }, { scale: 1, duration: 1 }, 0)
          .fromTo(".sr-title", { scale: startScale }, { scale: 1, ease: "power2.inOut", duration: 0.9 }, 0)
          .fromTo(".sr-shade", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.4)
          .fromTo(".sr-meta", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.25 }, 0.75);
      });

      // in the phone tabs (below md) the panel opens on a tap: no entrance there
      mm.add(`${tabbed ? "(min-width: 768px) and " : ""}(max-width: 1023px) and ${MOTION_OK}`, () => {
        const st = { trigger: q(".sr-frame")[0], start: "top 82%", once: true };
        gsap.fromTo(
          ".sr-frame",
          { clipPath: "inset(8% 8% 8% 8% round 8px)" },
          { clipPath: "inset(0% 0% 0% 0% round 8px)", duration: 0.7, ease: "expo.out", scrollTrigger: st },
        );
        gsap.fromTo(".sr-video", { scale: 1.1 }, { scale: 1, duration: 0.7, ease: "expo.out", scrollTrigger: st });
      });
    },
    { scope: root },
  );

  return (
    // Desktop + motion: the scene holds for one viewport of scroll as a
    // sticky frame inside a taller track. Not a ScrollTrigger pin: its
    // position:fixed toggles logged a layout shift of ~1.0 at each pin
    // start/end (CLS ≈ 4 for a scroll through the home page), and a
    // transform pin lags a frame behind native (touch, keyboard) scrolling.
    // Sticky is held by the compositor: no shift, no lag. Nothing above it
    // may clip or scroll (overflow hidden/auto) or it stops sticking.
    <div ref={track} className="motion-safe:lg:h-[calc(max(100svh,640px)_+_100vh)]">
      <section
        ref={root}
        aria-label="Showreel"
        className={cn(
          "relative overflow-hidden section-y lg:h-svh lg:min-h-[640px] lg:py-0 motion-safe:lg:sticky motion-safe:lg:top-0",
          // tabbed: below md the tab block's background shows and the heading starts near the tab bar (as the reels)
          tabbed ? "max-md:pt-7 md:bg-void" : "bg-void",
        )}
      >
        <div className="container-x lg:contents">
          {/* Statement */}
          <div className="pointer-events-none mb-8 lg:absolute lg:inset-0 lg:z-20 lg:mb-0 lg:grid lg:place-items-center">
            <h2 className="sr-title w-fit text-display-l text-fg will-change-transform lg:-mt-[6vh] lg:text-center">
              {title}
            </h2>
          </div>

          {/* Reel */}
          <div className="relative lg:absolute lg:inset-0">
            <div
              className={cn(
                "sr-frame relative aspect-[4/5] overflow-hidden rounded-[8px] sm:aspect-video lg:absolute lg:inset-0 lg:aspect-auto lg:rounded-none",
                // tabbed phones: the block is bg-2, so the empty frame takes the reels' frame tone
                tabbed ? "bg-surface-1 md:bg-bg-2" : "bg-bg-2",
              )}
            >
              <ReelStack
                clips={CLIPS}
                active={active}
                onEnded={next}
                onTime={onTime}
                className="sr-video absolute inset-0 will-change-transform"
              />
              {/* legibility only: a little shade under the nav, more under the caption */}
              <div
                aria-hidden
                className="sr-shade absolute inset-0 bg-[linear-gradient(180deg,rgb(2_3_9/0.45)_0%,transparent_22%,transparent_52%,rgb(2_3_9/0.88)_100%)]"
              />
              {/* a press on the frame opens the film on show (the labelled link sits by the tabs) */}
              {link && watchable && (
                <a {...link} aria-label={undefined} tabIndex={-1} aria-hidden className="absolute inset-0 z-[1]" />
              )}
            </div>
          </div>

          {/* Caption + link + film tabs */}
          <div className="sr-meta mt-6 flex flex-col gap-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-20 lg:mx-auto lg:mt-0 lg:max-w-[var(--container)] lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:px-[var(--gutter)] lg:pb-24">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
              <p className="max-w-[46ch] text-[0.9375rem] leading-relaxed text-fg-2 lg:text-fg">
                We script, shoot, cut and grade brand films, product reels and event coverage in-house in Calicut,
                then build them into campaigns that are measured on what they sell.
              </p>
              {/* the home page's pill size (same as the hero CTAs in WorkWall) */}
              <Button href="/services/video-production" variant="lime" size="lg" arrow className="h-12 w-fit shrink-0 px-6">
                Video production
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:gap-x-8">
              {link && (
                <a
                  {...link}
                  aria-label={watchable ? `Watch with sound: ${FILMS[active].tag}` : undefined}
                  className={cn(
                    "inline-flex h-11 shrink-0 items-center gap-2 rounded-pill bg-white px-4 text-[0.875rem] font-medium text-[#0b0d12] transition-[background-color,scale] duration-hover ease-hover hover:bg-[#f1ece2] active:scale-[0.97]",
                    !watchable && "invisible",
                  )}
                >
                  <Play aria-hidden className="size-3.5 translate-x-px" fill="currentColor" strokeWidth={0} />
                  Watch with sound
                </a>
              )}
              <div role="group" aria-label="Choose a film" className="flex gap-6 sm:gap-8">
                {FILMS.map((f, i) => {
                  const on = i === active;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={on}
                      aria-label={f.tag}
                      onClick={() => setActive(i)}
                      className={cn(
                        "relative flex min-h-11 min-w-16 items-center pb-2 text-[0.9375rem] font-medium transition-colors duration-150",
                        on ? "text-fg" : "text-fg-3 hover:text-fg",
                      )}
                    >
                      {f.label}
                      <span aria-hidden className="absolute inset-x-0 bottom-1 h-[2px] overflow-hidden bg-white/15">
                        {/* transform set inline (Tailwind's scale-* uses the separate `scale` property) */}
                        <span
                          ref={(el) => {
                            bars.current[i] = el;
                          }}
                          className="block h-full origin-left bg-[#c6f432]"
                          style={{ transform: "scaleX(0)" }}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
