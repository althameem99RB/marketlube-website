# Work slider engine: picked by measurement

30 Sep 2026, branch `redesign/midnight`. Read-only on `src`. Prototypes, raw numbers and scripts are in the scratchpad: `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/slider-proto/` (called `slider-proto/` below).

Founder (30 Sep): "in several common section, we are showing our old works, so can we make that, automatically slider type image something? ... the slider should be fluid, vrey smooth, auto scroll, elegant, best library, no slowing down." His screenshots (`docs/research/slider-shots/founder-8.png`, `founder-9.png`) show the process "Create" frame (one fixed Kursii, Moto Craze and Tea Today collage) and the home services bento (one fixed picture per tile).

## Verdict

**Build on the site's own engine (`src/components/home/marquee/engine.ts`), generalised, in calm mode (no scroll boost, no lean), with touch swipe added.** No new dependency. It runs on GSAP (already the site's animation library) and the browser's Web Animations, which is as "best library" as it gets for this job.

Why, from the numbers in section 2:

1. **It never needs the main thread to move.** At rest the drift is a Web Animations transform the compositor runs by itself (1 layer-tree commit in 2 s, against 121 for tuned Embla). With ten 120 ms main-thread long tasks in 5 s (hydration, an image decode or a third-party script look like this), the engine's rows kept presenting every frame (worst still moment 18 to 33 ms, one missed frame at most). Embla's rows froze for 108 to 135 ms at every long task, about 1.1 to 1.2 s of standing still in 5 s, tuned or not. That is "slowing down" the visitor can see.
2. **It sleeps, and it runs no JS per frame.** Offscreen it costs what the page costs without it (15.3 ms/s vs 13.1 desktop, 16.8 vs 18.2 phone). It adds no animation-frame callbacks at all; Embla adds 180 a second for three rows, offscreen too unless we stop it (40 ms/s desktop, 113 ms/s on a 4× slower phone). A pure CSS marquee keeps the style engine busy offscreen (60 style recalcs a second, 69 ms/s on the phone) unless JS pauses it.
3. **It is the only one whose stops are elegant.** Hover and the pause button ease the row to a stop in about 0.3 s and back up in about 0.2 s: the biggest speed change in one frame averaged 9 to 15 px/s (23 in the worst run), against a 40 px/s drift. Embla and CSS stop dead in one frame (40 to 48 px/s change).
4. **It doesn't stop by accident.** Scrolling the page under a resting cursor stopped Embla and CSS rows 4 to 5 times in 2.5 s (they react to `mouseenter` / `:hover`); the engine 0 (it waits for a real mouse move). On phones Embla also stops whenever a page-scroll swipe starts on it (2 to 3 times in 10 s here); the engine 0.
5. **It does everything else the others do.** Touch swipe follows the finger and glides back into the drift (Embla also swipes; CSS can't). Keyboard focus eases the focused slide to the middle of the frame (Embla cuts to it, CSS stops wherever it is). Pause control, reduced motion and aria-hidden copies are already solved in `VelocityMarquee.tsx`.
6. **It is small.** 1.8 KB gzip, 2.2 KB with swipe. It replaces today's `engine.ts` (1.6 KB) on the home page, so +0.6 KB there. Embla + auto-scroll is 8.4 KB.

What the others do better, honestly:

- **Tuned Embla** (offscreen stop plus `will-change`) costs about the same as the engine at rest and while scrolling (all within the run-to-run spread), and its swipe settles more naturally out of the box. But its motion is main-thread motion: it freezes on every long task, Chrome reports every one of its desktop frames as "partially presented" (the row's update lands a frame after the compositor frame it was meant for), it adds 8 to 9 ms/s of layerize while scrolling, and it stops dead on hover.
- **CSS with an offscreen pause** (what `src/components/ui/Marquee.tsx` does today) has the same compositor motion as the engine, so the same long-task resilience and similar costs. It loses on behaviour: dead stops, stops when the page scrolls under the cursor, no swipe, no focus handling, and the offscreen pause needs JS anyway. It is the fallback if the engine work slips, and the new component can later replace `ui/Marquee` on the about page too.
- **The scroll boost and lean** (today's client strip) are not free on image rows: 19 to 22 ms/s of paint and 6 to 7 ms/s of layerize while scrolling, and 10 frames over 16.7 ms per 10 s on desktop. Keep them for the logo strip only; work sliders run calm.

---

## 1. What was tested

| Id | Candidate | What it is |
|---|---|---|
| a | **Site engine, generalised, calm** | `engine.ts` generalised (`slider-proto/src/drift.js`): Web Animations transform drift at rest (compositor only), `gsap.ticker` only while a hold eases in or out or a finger drags, sleeps offscreen and in hidden tabs. Calm mode: no scroll boost, no lean, so no scroll listener at all. Touch swipe from round 2 on. |
| a2 | Site engine with scroll boost + lean | The client strip's behaviour today (scroll speed pushes the row, skewX lean). Measured to price the boost. |
| b | **Embla Carousel 8.6 + embla-carousel-auto-scroll 8.6** | `loop`, `dragFree`, `stopOnMouseEnter`, `stopOnFocusIn`, `stopOnInteraction: false`, speed 40/60 px per 60 Hz step. Out of the box. |
| b2 | Embla, tuned | b plus an IntersectionObserver that stops it offscreen and `will-change: transform` on the container: the best Embla we would actually ship. |
| c | **Pure CSS keyframe marquee** | Two copies, `translate3d(-50%)` keyframes, duration computed in CSS from the copy width, `:hover` / `:focus-within` / button pause through `animation-play-state`. No JS except the button. |
| c2 | CSS + offscreen pause | c plus an IntersectionObserver that pauses it offscreen, as `ui/Marquee.tsx` does today. |
| base | No slider | The same page with the rows static: the page's own cost (Lenis on `gsap.ticker`, wired as in `SmoothScroll.tsx`). |

**Test page** (`slider-proto/gen.mjs` writes `site/*.html`, served on 127.0.0.1:3197): 12 real Marketlube images (Kursii, Tea Today, Moto Craze, Proteinuts from the site's Cloudinary, 640 px WebP, ratios 0.91 to 1.43), three slider instances stacked (the middle one runs the other way), images 200 px tall (150 px on phones) with a small caption, 40 px/s (30 px/s on phones), 14 px radius, 20 px gaps, lazy images with width and height set. Real Lenis 1.3.26 on GSAP 3.15's ticker with the site's options (lerp 0.16). A fixed pill (where the WhatsApp button sits) is the mouse's resting place, so no row is hovered during the performance phases.

**Measured** in Chrome (Playwright, `channel: 'chrome'`, headless, one CDP trace per phase, `slider-proto/measure.cjs`) at 1440×900, and at 390×844 DPR 3 with the main thread throttled 4× for the phone:

- **rest**: 5 s, all three rows in view and moving.
- **scroll**: 10 s. Desktop: wheel bursts through Lenis (80 px every 40 ms, direction flips every 1.25 s, so rows leave and come back). Phone: 700 px touch swipes with `Input.synthesizeScrollGesture` (native scroll, as on the site).
- **offscreen**: 4 s at the top of the page, rows over a screen away.
- **long tasks** (`slider-proto/jank.cjs`): rows at rest while the page runs a 120 ms busy loop every 500 ms, ten times.
- **pause/resume**: the row's transform sampled every frame while the mouse enters and leaves, while the pause button is pressed twice, and after a Tab onto a slide.
- **cursor**: 2.5 s of wheel scrolling with the mouse resting mid-screen.
- **swipe** (phone): a 180 px horizontal touch swipe on row 1, position read 0.7 s after release.

Rounds were interleaved (every candidate once, then again). Other agents' Chrome jobs shared the 8 GB Mac, and macOS moves Chrome between performance and efficiency cores under that load: a fourth round that recorded thread CPU time as well as wall time found them within about 10% of each other, yet the same candidate still ranged up to 2 to 3 times between rounds (the engine at rest on desktop 23 to 46 ms/s, tuned Embla at rest on the phone 42 to 116 ms/s). So **read the ms/s rows as rough**. What doesn't move with load: frame states, the long-task test, whether a row sleeps, behaviour, and 3× to 10× gaps. Frames come from Chrome's own `PipelineReporter` (fully presented, partially presented, dropped); a gap is the time between two presented frames, and anything over 20 ms is a missed vsync at 60 Hz. JS bytes are esbuild minify + gzip -9 with gsap and lenis external (every page already ships them).

## 2. Numbers

Means over the rounds shown in the last row; every round is in `slider-proto/tables-rounds.md` and `slider-proto/results/*.json`.

### 2.1 Desktop, 1440×900

| Desktop | base | a engine | a2 +boost | b Embla | b2 Embla tuned | c CSS | c2 CSS+IO |
|---|---|---|---|---|---|---|---|
| Rest: main thread ms/s | 10.9 | 32.9 | 33.3 | 38.9 | 38.3 | 24.8 | 32.6 |
| Rest: compositor thread ms/s | 1.6 | 11.6 | 11.3 | 36.9 | 17.1 | 8.8 | 11.7 |
| Rest: GPU process ms/s | 3.8 | 27.8 | 26.4 | **135.9** | 25.2 | 22.3 | 27.4 |
| Scroll: main thread ms/s | 34.5 | 50.9 | 59.2 | 56.2 | 50.6 | 35.4 | 44.4 |
| Scroll: layerize ms/s | 0.1 | 0.9 | 5.9 | **13.1** | 8.2 | 0.2 | 0.2 |
| Scroll: paint ms/s | 0 | 0.1 | **19.0** | 0.2 | 0.2 | 0.4 | 0.2 |
| Scroll: GPU process ms/s | 20.4 | 31.0 | 25.4 | **96.5** | 25.5 | 20.4 | 28.0 |
| Scroll: frames fully presented (10 s) | 597 | 600 | 601 | 603 | 602 | 600 | 602 |
| Scroll: frames partially presented | 0 | 0 | 0 | **603** | **600** | 0 | 0 |
| Scroll: frames dropped | 2.3 | 0 | 0 | 0 | 0.7 | 0 | 0 |
| Scroll: frames over 16.7 ms | 5 | 0.3 | 10.5 | 3.5 | 3.3 | 6 | 1 |
| Scroll: gaps over 20 ms | 3.7 | 0.3 | 3 | 0.5 | 2 | 1.5 | 0 |
| Offscreen: main thread ms/s | 13.1 | 15.3 | 13.4 | **40.3** | 15.5 | 20.2 | 10.5 |
| Offscreen: compositor ms/s | 2.2 | 2.4 | 2.2 | **16.5** | 2.4 | 3.6 | 1.6 |
| Rounds | 3 | 3 | 2 | 2 | 3 | 2 | 3 |

### 2.2 Phone, 390×844, main thread 4× slower

| Phone 4× CPU | base | a engine | a2 +boost | b Embla | b2 Embla tuned | c CSS | c2 CSS+IO |
|---|---|---|---|---|---|---|---|
| Rest: main thread ms/s | 21.8 | 63.0 | 53.6 | **125.4** | 63.9 | 75.7 | 59.1 |
| Rest: compositor thread ms/s | 1.2 | 6.3 | 5.7 | **26.2** | 7.1 | 7.5 | 6.1 |
| Rest: GPU process ms/s | 4.0 | 17.1 | 15.0 | **76.7** | 12.0 | 20.4 | 15.9 |
| Scroll: main thread ms/s | 38.0 | 62.6 | 73.3 | **128.2** | 59.3 | 92.7 | 57.2 |
| Scroll: layerize ms/s | 0.2 | 1.1 | 6.7 | **33.7** | 8.7 | 0.5 | 0.2 |
| Scroll: paint ms/s | 0 | 0 | **22.5** | 0.5 | 0.2 | 1.1 | 0 |
| Scroll: frames dropped (10 s) | 0 | 0.3 | 0 | **11.5** | 0.7 | 2.5 | 0 |
| Scroll: gaps over 20 ms | 7.3 | 7.0 | 5.5 | 11.5 | 6.0 | 11.5 | 6.7 |
| Offscreen: main thread ms/s | 18.2 | 16.8 | 10.4 | **112.7** | 14.9 | **69.1** | 21.1 |
| Offscreen: compositor ms/s | 1.2 | 1.2 | 1.0 | **10.8** | 1.0 | 3.7 | 1.3 |
| Rounds | 3 | 3 | 2 | 2 | 3 | 2 | 3 |

On the phone, both Embla variants also paused while a scroll swipe started on them (section 2.4), so they did a little less work in that phase than their numbers suggest.

### 2.3 Main-thread long tasks: does the row keep moving?

Ten 120 ms long tasks in 5 s, rows at rest. Round 1 / round 2. A frame at 60 Hz is 16.7 ms, so 32 ms means one missed frame.

| | a engine | b Embla | b2 Embla tuned | c CSS | c2 CSS+IO |
|---|---|---|---|---|---|
| Desktop: longest still moment (ms) | 17.9 / 32.4 | **113 / 112** | **117 / 108** | 17.9 / 32.7 | 17.8 / 17.8 |
| Desktop: total time standing still (ms) | 0 / 328 | **1,122 / 1,091** | **1,166 / 1,135** | 0 / 352 | 0 / 0 |
| Phone: longest still moment (ms) | 32.1 / 32.5 | **111 / 135** | **132 / 133** | 32.7 / 32.3 | 32.2 / 32.6 |
| Phone: total time standing still (ms) | 358 / 337 | **1,103 / 1,217** | **1,170 / 1,188** | 319 / 356 | 335 / 313 |

Why (a 2 s trace at rest, `slider-proto/probe2.cjs`): the engine's frames are compositor frames with 1 layer-tree commit in 2 s; tuned Embla needs 121 commits in 2 s, one per frame, and each frame is reported twice, partially then fully presented.

### 2.4 Behaviour

| Desktop | a engine | a2 +boost | b Embla | b2 Embla tuned | c CSS | c2 CSS+IO |
|---|---|---|---|---|---|---|
| Hover: how it stops and restarts | eases, 0.35 s / 0.18 s | eases, 0.34 s / 0.17 s | dead stop, instant restart | same as b | same as b | same as b |
| Hover: biggest speed change in one frame (px/s; drift is 40) | 14.7 | 10.7 | 39.8 | 41.1 | 42.8 | 42.4 |
| Pause button: biggest speed change in one frame (px/s) | 8.5 | 9.7 | 39.8 | 40.5 | 40.9 | 48.5 |
| Biggest jump in one frame (px) | 0.7 | 0.7 | 0.7 | 0.7 | 0.7 | 0.7 |
| Page scrolled under a resting cursor for 2.5 s: row stopped | **0** | **0** | 4 | as b (its count also includes offscreen stops) | 4.5 | 4 |
| Tab onto a slide | stops, eases the slide to mid-frame | same as a | stops, cuts the slide to the start edge | same as b | stops where it is | same as c |

| Phone 4× CPU | a engine | a2 +boost | b Embla | b2 Embla tuned | c CSS | c2 CSS+IO |
|---|---|---|---|---|---|---|
| 180 px swipe: row travel until 0.7 s after release (px) | 303 (finger, then a glide back into the drift) | 300 | 183 (finger, then stops and restarts after settling) | 181 | 39 (drift only, no swipe) | 38 |
| Page scrolled during the swipe (px) | 0 | 0 | 0 | 0 | 0 | 0 |
| Page-scroll swipes that stopped a row (10 s) | **0** | **0** | 2.5 | as b (its count also includes offscreen stops) | 0 | 0 |

The engine's glide is a little long (0.45 s ease from the fling speed); shorten it to about 0.3 s in the build.

### 2.5 Weight

| JS added (gzip) | a engine | b Embla | c CSS |
|---|---|---|---|
| Motion code | 1.8 KB, 2.2 KB with swipe (replaces `engine.ts`, 1.6 KB, on the home page) | 8.4 KB (core 7.6 + auto-scroll 1.1, bundled) | 0 (keyframes); about 0.25 KB for the pause button and offscreen pause |

### 2.6 Counted work (machine-independent)

A fourth round also counted pipeline work, which the Mac's core juggling can't touch. Per second, three rows:

| Counted per second | base | a engine | b Embla | b2 Embla tuned | c CSS | c2 CSS+IO |
|---|---|---|---|---|---|---|
| Rest: JS animation-frame callbacks | 60 | 60 | 241 | 241 | 60 | 60 |
| Offscreen: JS animation-frame callbacks | 60 | 60 | 241 | 60 | 60 | 60 |
| Rest: style recalcs | 0 | 60 | 60 | 60 | 60 | 60 |
| Offscreen: style recalcs | 0 | 0 | 60 | 0 | 60 | 0 |

The 60 callbacks on every page are Lenis on `gsap.ticker`, which runs a main-thread frame every vsync anyway. Because of that ticker, every moving candidate (the engine included) also costs one small style recalc per visible frame, with its prepaint and commit: that is most of what the rest rows add over the base page (desktop: about 15 of the engine's 22 extra ms/s). It stops when the rows sleep.

### 2.7 What the numbers say

- Untuned Embla is out: 3 to 5 times the main-thread, compositor and GPU cost of everything else, never sleeps, drops frames on the phone. `will-change` and an offscreen stop fix the GPU and offscreen numbers (b2), but not the main-thread motion (2.3) or the dead stops (2.4).
- The engine, tuned Embla and CSS with an offscreen pause are within the run-to-run spread of each other at rest and while scrolling. The choice between them is made by 2.3 and 2.4, where the engine wins every row.
- CSS without the offscreen pause keeps a style recalc running 60 times a second for rows nobody can see (fourth round: c 60/s offscreen, c2 and a 0/s). Any CSS use needs the JS pause.
- The scroll boost costs paint and layerize on image rows: calm mode for work sliders.

---

## 3. What generalising `engine.ts` takes

Read against today's `engine.ts` (334 lines) and `VelocityMarquee.tsx`. Everything in the right column is in `slider-proto/src/drift.js` and measured above.

| Today (client strip only) | Generalised |
|---|---|
| Speeds hard-coded (88 / 61 px/s at the 768 px breakpoint) | `speed`: a number or `() => number` read again on resize, so the pace never changes when slides are added |
| Left only (`x` in (−W, 0], keyframes 0 → −W) | `direction` −1 / +1: same `x` range, keyframes −W → 0 for +1, one mapping between animation progress and `x` both ways |
| Horizontal only (`translate3d(x,0,0)`, `inlineSize`, `offsetLeft`) | `axis: "x" \| "y"` (translateY, `blockSize`, `offsetTop`) for a column drifting up inside a fixed-height frame |
| Scroll listener always on; boost and lean always on | `boost` flag, default off: no scroll listener at all, the compositor keeps the row moving while the page scrolls. `lean` element optional |
| No touch | `drag`: touch and pen only, `touch-action: pan-y` so vertical page scroll stays native, the finger writes the transform, a fling glides back into the drift, a click straight after a drag is swallowed |
| `focusItem` needs `[data-i]` on the focusable element | Same contract: the link carries `data-i` and the `:focus-visible` check runs on the event target (the prototype's first round had `data-i` on the `<li>` and focus did nothing: keep it on the link) |
| Copy width read once, then ResizeObserver | Unchanged; it already handles variable widths. Images must have their width before they load (width and height on every `<img>`, or a fixed height with `aspect-ratio`), otherwise the observer re-measures as each image lands and restarts the drift each time |
| One instance per page | Nothing shared: each instance has its own IntersectionObserver, ResizeObserver and `visibilitychange` listener, and joins `gsap.ticker` only while it eases. Three rows measured fine |
| `VelocityMarquee` + `marquee.module.css` are logo-specific | A new shell (`WorkSlider`) with the same structure (server-built list, aria-hidden copies, pause button, first-real-pointermove hover rule) and image slide styles |

Once the generalised module exists, `createEngine` in `engine.ts` becomes a thin wrapper that calls it with `{ boost: true, lean, speed: 88 / 61 }`, so `ClientMarquee` behaves exactly as today.

---

## 4. Component API (for the build)

New files, outside the other runs' folders:

- `src/components/motion/drift.ts`: the generalised engine (TypeScript port of `slider-proto/src/drift.js`).
- `src/components/work-slider/WorkSlider.tsx`: Server Component. Renders the accessible list and the aria-hidden copy from `items` and hands both to the shell.
- `src/components/work-slider/WorkSliderShell.tsx` (`"use client"`): boots the engine after paint and owns the pause button, hover, focus, swipe and copies. Same structure as `VelocityMarquee.tsx`.
- `src/components/work-slider/work-slider.module.css`: slide, caption and reduced-motion styles.
- `src/lib/work-slides.ts`: selectors that turn the content files into slides by rule (real work only, `projects.ts` IS_LIVE filtering, `linkable.ts` for links). Not part of the engine choice; listed so the slide type lives in one place.

```ts
/** One slide. Selectors only ever return real Marketlube work; stock photos never enter this type. */
export type WorkSlide = {
  key: string;      // stable id (media key or file path)
  src: string;      // cldSrc(media[k]) or a /public path; rendered with next/image (site loader)
  ratio: number;    // width / height of the original (media.ts `ratio`, brand pages width/height)
  alt: string;      // from the data
  client: string;   // named as the data names it
  craft?: string;   // "Brand identity", "Packaging", "Website" ...
  href?: string;    // only when the target is linkable on this build (IS_LIVE, linkable.ts)
  focus?: string;   // object-position, used by fit="cover"
};

<WorkSlider
  items={slides}                       // in order; fewer than 4: a still row, no engine (the engine repeats copies to fill wide frames)
  label="Brand identities we designed" // region name, and the pause button's hidden suffix
  caption={<>Our work: <strong>brand identities</strong></>} // optional quiet line above the row, left of the pause button
  variant="row"                        // "row" | "column" (vertical, inside a fixed-height frame, e.g. the CTA band's tall tile)
  direction="forward"                  // row: forward = leftward; column: forward = upward; "reverse" for a second row
  speed={{ wide: 40, narrow: 30 }}     // px/s, fixed so adding slides never changes the pace; a number = both. Measured at 40 / 30; the audit's calmer 32 / 24 costs the same, pick by eye
  height={{ wide: 200, narrow: 150 }}  // row: slide height in px (width = height × ratio); column: the frame sets the width
  fit="natural"                        // "natural" (true ratio, no crop) | "cover" (every cell `aspect`, object-fit cover + focus)
  aspect="4/5"                         // with fit="cover" only
  captions="below"                     // "below" (client · craft, 11 to 12 px, fg-3) | "none" (alt still names the client)
  control="inline"                     // "inline" pause/play (default) | "external": the section header renders <WorkSliderPause for={id} />. Never absent (WCAG 2.2.2)
  drag                                 // touch swipe; default true for rows, false for columns
  className=""
/>
```

Behaviour contract (each row was measured in section 2):

| Concern | Rule |
|---|---|
| At rest | One Web Animations transform animation per row, `will-change: transform` only while visible. No per-frame JS. |
| Page scroll | Nothing: no scroll listener (`boost` stays off for work sliders; the client strip keeps it). |
| Hover | Mouse only, from the first real `pointermove` (a row scrolled under a resting cursor keeps moving). Eases to a stop in about 0.3 s, picks back up in about 0.2 s. |
| Keyboard | Focus on a slide link eases the row so the slide sits mid-frame and holds while focus is inside; leaving resumes. |
| Pause button | 44 px target, visually quiet ("Pause" / "Play" in fg-3, `aria-pressed`, hidden suffix from `label`), holds until pressed again, survives hover. |
| Touch | A horizontal swipe moves the row (`touch-action: pan-y`: vertical swipes scroll the page natively), a fling glides back into the drift (about 0.3 s), a tap still opens the link, a tap straight after a drag doesn't. |
| Offscreen, hidden tab | Paused (IntersectionObserver with an 80 px margin, `visibilitychange`), `will-change` dropped. |
| Reduced motion | No engine. One copy, `overflow-x: auto` + `scroll-snap-type: x proximity`: a still row you swipe or scroll. Pause button hidden (nothing moves). Column variant: a still frame showing the first slides. |
| Low-end devices | `html[data-perf=lite]` (4 cores or fewer, 4 GB or less, Save-Data) behaves like reduced motion, as the audit (`docs/progress/work-slider-audit.md` §5) sets out. |
| Loading | Every `<img>` has width and height from `ratio` (no layout shift, no ResizeObserver restarts). `loading="lazy"`, never `priority`, so no slider is ever the LCP. `sizes` is the slide's fixed CSS width per breakpoint (for example `(min-width: 768px) 286px, 214px` for a 1.43 slide at 200 / 150 px), so a phone or a 2× screen downloads a 384 to 750 px wide file (the srcset pick from the site's image sizes), never a viewport-wide one. Copies are `aria-hidden` + `inert` with `alt=""`. The engine boots in `afterPaint`, so hydration never pays for it; before boot the server-rendered row sits still at x = 0. |
| Copies | The shell adds copies until `ceil(frame / copy width) + 1` (the engine's `onCopies`), minimum 2. |
| Budget | At most one moving row or column in view on phones (MOBILE-DESIGN-PLAN, "one moving thing per screen"). |

Mosaics (process frames, bento tiles, the included gallery) use the audit's **relay** instead of a drift: one cell at a time changes to its next piece of work with a Web Animations transform, driven by a `setTimeout` chain, no animation-frame loop (`work-slider-audit.md` §5). That is the same cost model as the drift (compositor transforms, nothing per frame between changes), so it needs no engine and sits beside `WorkSlider` in `src/components/work-slider/`. The one place a slider could become the LCP is the about strip at 390 px (audit C4); per the brief, move it below the hero on phones rather than giving it `priority`.

---

## 5. Re-running

All in `slider-proto/` (server: `node serve.cjs`, port 3197; Playwright from `scratchpad/pw`, heavy slot wrapper `scratchpad/bin/heavy`):

- `node gen.mjs`: rebuild the pages, bundles and `bytes.json`.
- `PW=<scratchpad>/pw heavy node measure.cjs <base|a|a2|b|b2|c|c2> <desktop|mobile> <round>`: one run (about 40 s), writes `results/<kind>-<mode>-<round>.json`. `PERF_ONLY=1` skips the behaviour phases.
- `heavy node jank.cjs <desktop|mobile> <round> a b b2 c c2`: the long-task test.
- `node mdtable.cjs [--mean]`, `node cputable.cjs`: the tables above (saved as `tables-rounds.md`, `tables-mean.md`, `tables-round4.md`).
