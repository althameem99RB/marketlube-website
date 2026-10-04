/**
 * Process — "Five steps. No black boxes." A scroll story: sticky header +
 * a plain step index on the left; on the right each step is a chapter —
 * a flat colour block with the step's timing set big, next to real
 * Marketlube work of that kind (our dated search and ad checks for
 * discover, brand-book thinking pages for strategise, then create /
 * launch / scale), then the copy.
 * ProcessTracker reveals each chapter once and marks the current one
 * (IntersectionObserver only).
 * Below lg (mobile plan §6, home row 8): the same five chapters become a
 * SwipeRail — one step card plus a peek of the next, a progress bar and an
 * "01 / 05" counter. Each card keeps its colour block with the timing, the
 * pictures and their caption, the title, the full copy and what you get.
 * From lg the rail turns back into the one-column scroll story.
 */
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { RelayGroup } from "@/components/work-slider/RelayGroup";
import { MotionControl } from "@/components/work-slider/MotionGroup";
import { checkSlides, deal, library, orderSlides, planSlides, sameClient, siteProps, sites, slides, toClient } from "@/lib/work-slides";
import { ProcessTracker } from "./ProcessTracker";
import { StepVisual, STEP_LOOKS, type ProcessFeeds } from "./visuals";
import { steps } from "./steps";
import s from "./process.module.css";

/**
 * The moving steps' work, by rule (docs/progress/work-slider-spec.md 4.3):
 * newest first with a fresh head, the rest rotating daily. Decorative in
 * the frame (the static caption says what it is), so no alt text rides in
 * the props.
 */
function processFeeds(): ProcessFeeds {
  const pic = { alt: false, href: false, ratio: false } as const;
  // two per client (not three): three cells side by side show many clients, not one
  const create = slides(
    { crafts: ["identity", "packaging", "print", "social", "video", "film3d"] },
    { salt: "create", head: 3, max: 18, perClient: 2 },
  );
  const [wide, a, b] = deal(create, ["wide", "square", "square"]);
  // research and planning (3 Oct 2026): our dated checks, and the thinking pages of our brand books
  const discover = orderSlides(checkSlides(), { salt: "discover", head: 1, max: 8, perClient: 3 });
  const strategise = orderSlides(planSlides(), { salt: "strategise", head: 1, max: 8, perClient: 2 });
  // a Google result Discover shows never shows again in Scale (the library holds the same screenshots)
  const checked = new Set(discover.map((x) => x.src));
  const shown = new Set(library().filter((x) => checked.has(x.src)).map((x) => x.id));
  const scale = slides(
    { crafts: ["crm", "software", "seo", "ads"], exclude: shown },
    { salt: "scale", head: 1, max: 10, perClient: 3 },
  );
  // "Launch": sites we built and launched (never a design-only site or one not yet launched), to match the caption
  const launched = (c: { work: string }) => /\bbuilt\b|our own/i.test(c.work) && !/not yet launched/i.test(c.work);
  const launch = sites({ kind: "website", salt: "launch", max: 12 }).filter(launched).slice(0, 8);
  const designOnly = sites({ salt: "launch:all", max: 99 }).filter((c) => !launched(c));
  const stills = slides({ services: ["web-development"] }, { salt: "launch", head: 1, max: 12, perClient: 3 })
    .filter((x) => !designOnly.some((c) => sameClient(c.brand, x.client)))
    .slice(0, 8);
  const phone = launch[0] ? siteProps(launch[0], "mobile") : undefined;
  return {
    discover: discover.map((x) => toClient(x, pic)),
    strategise: strategise.map((x) => toClient(x, pic)),
    create: [wide.map((x) => toClient(x, pic)), a.map((x) => toClient(x, pic)), b.map((x) => toClient(x, pic))],
    scale: scale.map((x) => toClient(x, pic)),
    launch: {
      desktop: launch.map((c) => siteProps(c, "desktop")),
      mobile: launch.map((c) => siteProps(c, "mobile")),
      stills: stills.map((x) => toClient(x, pic)),
      phone: phone ? { src: phone.src, label: phone.label, focus: "50% 0%" } : undefined,
    },
  };
}

export function ProcessStory() {
  const feeds = processFeeds();
  return (
    <section className={`${s.section} bg-bg`} aria-labelledby="process-title">
      <ProcessTracker className="container-x section-y grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 xl:gap-24">
        {/* One relay for the story (no element of its own): one picture changes at a time, only in
            chapters on screen, and one Pause holds it all (beside the button: sticky from lg) */}
        <RelayGroup interval={3800}>
        {/* Left: sticky header + index */}
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)] lg:self-start">
          <p className="text-[0.8125rem] font-medium text-fg-3">How we work</p>
          <SplitHeading
            as="h2"
            className="mt-4 max-w-[14ch] text-[clamp(2.5rem,1.5rem+2.5vw,3.75rem)] font-semibold leading-[1] tracking-[-0.045em] text-fg max-sm:text-[2.25rem]"
          >
            {/* one sentence a line, so "No" never dangles at the end of the first (14ch holds "No black boxes."
                below lg; in the narrow lg column it wraps inside the second sentence) */}
            <span id="process-title">
              Five steps. <br />
              No black boxes.
            </span>
          </SplitHeading>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-[40ch] text-lead text-fg-2">
              Whether it&apos;s a logo or a lead engine, every engagement runs the same way, so you always know
              what happens next, who owns it and what it costs.
            </p>
          </Reveal>

          <ol className={`${s.rail} mt-12 hidden lg:block`} aria-label="Process steps">
            {steps.map((st, i) => (
              <li key={st.id} data-rail-item data-state={i === 0 ? "on" : "next"} className={s.railItem}>
                <span
                  aria-hidden
                  className={s.swatch}
                  style={{ "--c": STEP_LOOKS[st.id].colour } as CSSProperties}
                />
                <span className={s.railName}>{st.title}</span>
                <span className={s.railTime}>{st.time}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10 hidden items-center gap-6 lg:flex">
            <Button href="/contact" arrow>
              Start with a discovery call
            </Button>
            <MotionControl label="the work in these steps" />
          </div>
        </div>

        {/* Right: chapters — a swipe rail below lg, the scroll story from lg */}
        <div className="min-w-0">
          <SwipeRail
            label="The five steps"
            counter
            grid={{ from: "lg", cols: 2 }}
            listClassName="lg:grid-cols-1 lg:gap-0"
            itemClassName="flex"
          >
            {steps.map((st) => (
              <article
                key={st.id}
                data-chapter
                className={`${s.chapter} w-full lg:py-[clamp(1.75rem,5vh,3.25rem)]`}
                aria-labelledby={`step-${st.id}`}
                style={{ "--c": STEP_LOOKS[st.id].colour } as CSSProperties}
              >
                <StepVisual step={st} feeds={feeds} />
                <div className={`${s.copy} mt-5 grid gap-2.5 lg:mt-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-10`}>
                  {/* h2 size from xl only: at 1024 to 1279 "Strategise" overran its 0.75fr column into the body copy */}
                  <h3 id={`step-${st.id}`} className="text-h3 text-fg xl:text-h2">
                    {st.title}
                  </h3>
                  <div>
                    <p className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-fg-2 lg:text-[1.0625rem]">
                      {st.body}
                    </p>
                    <ul
                      aria-label="What you get"
                      className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.875rem] text-fg-2 lg:mt-4 lg:gap-y-2"
                    >
                      {st.outputs.map((o) => (
                        <li key={o} className={s.out}>
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </SwipeRail>
          {/* wraps on the narrowest phones (Fold cover, 344 px): Pause drops under the button instead of off-screen */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 lg:hidden">
            <Button href="/contact" arrow>
              Start with a discovery call
            </Button>
            <MotionControl label="the work in these steps" />
          </div>
        </div>
        </RelayGroup>
      </ProcessTracker>
    </section>
  );
}
