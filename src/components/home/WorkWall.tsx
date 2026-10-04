/**
 * Home hero — the "work wall". A full-viewport contact sheet of real
 * Marketlube work mixed with solid-colour word tiles ("hi", "websites",
 * "branding"…), dimmed like a lightbox at night. The wall drifts, leans
 * toward the pointer, lights whatever you hover and deals itself again
 * every few seconds, bringing in more of the work, newest first
 * (WallStage and its engine; the pieces come from src/content/wall.ts, which draws on
 * every piece of real work on the site). The page's single H1 sits
 * bottom-left over a heavy scrim, server-rendered and visible at first
 * paint (CSS word-rise, no hydration wait). On phones its kicker (the SEO
 * line) runs the full width on two lines with no rule before it, and the
 * kicker and the line under the H1 are set a size smaller (founder, 3 Oct
 * 2026); md+ is unchanged.
 *
 * Server Component: the deck is built here and the cards are SSR'd in
 * their first-paint positions; the client layer only transforms them (and
 * deals new pieces onto cards while they are off screen).
 */
import type { CSSProperties } from "react";
import { wallDeck } from "@/content/wall";
import { site } from "@/content/site";
import { HeroTitle } from "@/components/motion/HeroTitle";
import { Button } from "@/components/ui/Button";
import { WallStage } from "./wall/WallStage";
import styles from "./wall/wall.module.css";

/**
 * Phones (wall.module.css): the wall's pictures start loading a quarter second after the first
 * frame (the copy's: the page's largest paint there), and each card waits for its picture before
 * it fades in, so a picture is always first painted while its card is still transparent and never
 * takes the largest paint over from the copy, however late it arrives (a picture that only loads
 * when the wall first deals itself, say). A card whose picture fails comes in empty. Runs as the
 * HTML is parsed, before the page's scripts; the listener stays for the page's life (a card that
 * takes a new piece before its first one arrived waits for that one). WallStage sets the same
 * flags on a client-side visit.
 */
const WALL_BOOT = `(function(){var d=document;window.__wallPlane=d.querySelector("[data-wall-plane]");function go(i){var f=i.closest&&i.closest("[data-face][data-wait]");f&&f.removeAttribute("data-wait")}function on(e){var t=e.target;t&&t.tagName==="IMG"&&go(t)}d.addEventListener("load",on,true);d.addEventListener("error",on,true);var l=d.querySelectorAll("[data-face][data-wait] img");for(var k=0;k<l.length;k++)l[k].complete&&go(l[k]);requestAnimationFrame(function(){setTimeout(function(){d.documentElement.setAttribute("data-wall-painted","")},250)})})()`;

export function WorkWall() {
  const deck = wallDeck();
  const { width, height } = deck;

  // Row height drives the whole wall: ~126px phone → 225px laptop → 290px
  // cap, but never so small that the wall stops overflowing the viewport.
  const rh = `max(clamp(112px, min(25svh, 13vw + 68px), 290px), calc(100vw / ${Math.max(1, width - 1).toFixed(2)}), calc(100svh / ${Math.max(1, height - 0.5).toFixed(2)}))`;

  return (
    <section
      // landscape phones (≤ 500 px tall): no 35rem floor, so the copy and both buttons sit on the first screen
      className={`${styles.hero} relative isolate h-svh min-h-[35rem] bg-void [@media(orientation:landscape)_and_(max-height:500px)]:min-h-0`}
      style={
        {
          "--rh": rh,
          "--space-wall-b": "clamp(1.75rem, 1rem + 2.4vw, 3.5rem)",
        } as CSSProperties
      }
    >
      <WallStage deck={deck} />
      {/* Phones: the wall's pictures wait for the first frame and the cards for their pictures (WALL_BOOT) */}
      <script dangerouslySetInnerHTML={{ __html: WALL_BOOT }} />

      {/* Lightbox-at-night: nav scrim, vignette, heavy bottom-left scrim, one blue floor glow, grain */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-void/85 via-void/35 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(135%_105%_at_55%_38%,transparent_48%,rgb(2_3_9/0.78)_100%)]" />
        <div className="absolute inset-0 hidden bg-[radial-gradient(100%_92%_at_0%_100%,rgb(2_3_9/0.96)_0%,rgb(2_3_9/0.9)_40%,rgb(2_3_9/0.58)_64%,transparent_84%)] md:block" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#04060e_0%,rgb(4_6_14/0.95)_38%,rgb(4_6_14/0.65)_58%,transparent_76%)] md:hidden" />
        <div className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-bg via-bg/50 to-transparent" />
        <div className="absolute bottom-0 right-0 hidden h-[34%] w-[38%] bg-[radial-gradient(90%_90%_at_100%_100%,rgb(2_3_9/0.9)_0%,rgb(2_3_9/0.55)_45%,transparent_80%)] xl:block" />
        <div className="absolute -bottom-[38%] -left-[18%] h-[85%] w-[70%] bg-[radial-gradient(closest-side,rgb(31_72_255/0.3),rgb(10_24_115/0.16)_55%,transparent)]" />
        <div className="absolute inset-0 bg-[url(/noise.png)] bg-[length:192px_192px] opacity-[0.03]" />
      </div>
      {/* scroll hand-off (opacity driven by the wall's engine) */}
      <div data-wall-fade aria-hidden className="pointer-events-none absolute inset-0 z-[2] bg-bg opacity-0 will-change-[opacity]" />

      {/* Copy — bottom-left, compact; the wall stays the star */}
      <div data-wall-copy className="pointer-events-none absolute inset-x-0 bottom-0 z-10 pb-[var(--space-wall-b)]">
        <div className="container-wide">
          <div className="pointer-events-auto relative isolate w-fit max-w-full">
            {/* Local shade that travels with the copy: the shuffle can deal any word tile under the
                kicker and the H1 ("We make brands" + a tile's "ing"), so the copy carries its own dark
                ground instead of trusting the tile order. Phones: a band from just above the kicker
                down; md+: a soft ellipse around the block. */}
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-x-[100vw] -top-16 bottom-0 -z-10 bg-[linear-gradient(180deg,transparent,rgb(4_6_14/0.8)_4rem)] md:hidden"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-x-[12%] -inset-y-[28%] -z-10 hidden bg-[radial-gradient(closest-side,rgb(2_3_9/0.86)_50%,rgb(2_3_9/0.55)_76%,transparent)] md:block"
            />
            <h1 className="text-fg">
              {/* Phones: no rule before the kicker and no measure, so the SEO line sits on two lines from
                  360 px (it took three beside the rule); md+ as before */}
              <span
                className="hero-fade mb-4 flex items-start gap-3 text-[0.75rem] font-medium leading-snug tracking-[0.005em] text-fg-2 max-md:text-balance md:mb-5 md:max-w-[34ch] md:text-[0.9375rem] lg:max-w-none [@media(orientation:landscape)_and_(max-height:500px)]:max-w-none"
                style={{ "--d": "0.1s" } as CSSProperties}
              >
                <span aria-hidden className="mt-[0.7em] hidden h-px w-8 shrink-0 bg-blue-400 md:block" />
                Digital marketing agency in Calicut (Kozhikode) for brands across India &amp; the Gulf
              </span>{" "}
              {/* the real space above (two blocks, so it never shows) keeps the H1's text "…the Gulf We make…", not "GulfWe" */}
              <HeroTitle
                as="span"
                lines={["We make brands", "*impossible* to ignore."]}
                // capped by height too (10.5svh): only short screens (landscape phones) ever hit the cap
                className="block text-[min(clamp(2.25rem,1.05rem+3.6vw,5rem),10.5svh)] font-semibold leading-[0.95] tracking-[-0.05em]"
                startIndex={2}
              />
            </h1>
            {/* landscape phones (≤ 500 px tall): the paragraph and the buttons side by side, as from lg */}
            <div className="mt-6 flex flex-col gap-6 md:mt-8 lg:flex-row lg:items-center lg:gap-10 [@media(orientation:landscape)_and_(max-height:500px)]:mt-5 [@media(orientation:landscape)_and_(max-height:500px)]:flex-row [@media(orientation:landscape)_and_(max-height:500px)]:items-center">
              {/* phones: a size smaller and tighter, the H1 and the buttons untouched */}
              <p
                className="hero-fade max-w-[44ch] text-[0.875rem] leading-normal text-fg-2 md:max-w-[40ch] md:text-[1.0625rem] md:leading-relaxed"
                style={{ "--d": "0.5s" } as CSSProperties}
              >
                Websites, video, branding, custom software and performance marketing, built by one team in
                Kozhikode since {site.founded}.
              </p>
              <div className="hero-fade flex flex-wrap gap-3" style={{ "--d": "0.62s" } as CSSProperties}>
                <Button href="/contact" size="lg" arrow className="h-12 px-6">
                  Start a project
                </Button>
                <Button href="/work" variant="glass" size="lg" className="h-12 px-6">
                  See our work
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        aria-hidden
        className="hero-fade pointer-events-none absolute bottom-3.5 left-1/2 z-20 hidden -translate-x-1/2 xl:block"
        style={{ "--d": "1.2s" } as CSSProperties}
      >
        <span className={styles.cue} />
      </div>
    </section>
  );
}
