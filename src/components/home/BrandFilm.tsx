/**
 * Home — the brand film, between the intro and the services: "Get it
 * sorted", our own 32-second film, in a full-width frame (16:9 from md,
 * the 4:5 cut on phones). It plays muted once the frame is mostly on
 * screen and the sound is one press away (FilmPlayer: one audible film per
 * page, sound only ever from a press). The line under the heading says how
 * it was made, because the site labels AI-made media as AI-made: motion
 * designed in code, voice-over by AI.
 * No section padding of its own: the intro's bottom gap sits above it and
 * the services' top gap below, so the rhythm stays one section gap each
 * side. Text is server-rendered; the player loads nothing (poster, video)
 * until the frame is a viewport away, so the hero's first paint and LCP
 * never share the line with it. "Watch full screen" opens it in the film
 * viewer (the full-size cut, the 4:5 one on phones, captions, Copy link).
 * A press on the film itself plays or pauses it (`tapToggle`; Clarity showed
 * dead taps on it on phones, 7 Oct 2026); the corner's Pause / Play button
 * is the labelled control (WCAG 2.2.2).
 */
import { SplitHeading } from "@/components/motion/SplitHeading";
import { FilmPlayer } from "@/components/film/FilmPlayer";
import { siteFilm } from "@/components/film/film-items";
import { brandFilm } from "@/content/films";

/** The brand film as the viewer names it (how it was made: the AI voice-over is labelled) */
const VIEWER = siteFilm(brandFilm, {
  title: "Get it sorted",
  line: "Marketlube brand film · motion designed in code",
  ai: "AI voice-over",
});

export function BrandFilm() {
  return (
    <section aria-label="Our brand film" className="container-wide">
      <p className="text-[0.875rem] font-medium text-fg-3">Brand film · Get it sorted</p>
      <div className="mb-5 mt-2 flex flex-col gap-2 md:mb-8 md:mt-3 md:flex-row md:items-end md:justify-between md:gap-10">
        {/* nowrap: browsers broke "30-" / "second" and "voice-" / "over" at the hyphen; shrink-0 keeps
            the heading its own width beside the line at md (768 squeezed it to three lines) */}
        <SplitHeading className="max-w-[16ch] text-h2 text-fg md:shrink-0">
          The <span className="whitespace-nowrap">30-second</span> version.
        </SplitHeading>
        <p className="text-[0.9375rem] leading-relaxed text-fg-2 md:max-w-[48ch] md:pb-1.5 md:text-right">
          Made in-house: motion designed in code, <span className="whitespace-nowrap">voice-over</span> by AI.
        </p>
      </div>

      <FilmPlayer
        film={brandFilm}
        name="the film"
        viewer={VIEWER}
        sizes={{ wide: "(min-width: 1680px) 1520px, calc(100vw - 80px)", narrow: "calc(100vw - 32px)" }}
        className="aspect-[4/5] rounded-[12px] md:aspect-video"
        tapToggle
      />
    </section>
  );
}
