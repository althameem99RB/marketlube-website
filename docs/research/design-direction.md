# Marketlube design direction spec: "Blue Hour"

The site should look like an Apple product page, made from near-black and electric blue, with Poppins headlines set at poster size, and it should be as dense as a studio portfolio.

Research date: 2026-09-28. Apple, Linear, Vercel and Raycast values below were read from their live production CSS. Poppins metrics were read from the font file itself (Google Fonts v4.004).

---

## 0. North star and principles

**One line:** Black glass, blue light. The type is huge and the pages are compact. Motion shows the work and is never there for show.

1. **Type is the hero.** Every page opens with one oversized Poppins statement. Imagery supports the type and does not compete with it.
2. **Light, not paint.** Blue shows up as light: glows, rim light, mesh gradients and gradient text. It is not used as a flat fill on large areas. Allow one strong glow per viewport at most.
3. **Compact but unhurried.** Section padding is tighter than Apple's, but each section says one thing. There is no filler.
4. **Motion has a job.** Each animation reveals something, gives a sense of place or answers the user. Entrances play once. Scroll-linked motion is kept for 3–4 signature scenes per page.
5. **The work is the proof.** The portfolio is large (60–120+ items), filterable and fast. Every project gets the same stage treatment so the collection feels curated.
6. **Performance in Kerala and the GCC counts as design.** Mid-range Android on 4G is the baseline device. Premium means fast.

---

## 1. Research findings (what to borrow and the real values)

### 1.1 Apple (apple.com/macbook-pro production CSS; iPhone, Vision Pro and AirPods Pro pages reviewed)

| Technique | Apple's value | Our adaptation |
|---|---|---|
| Headline type | SF Pro Display **600**. Sizes 80/64/56/48/40px, line-height 1.05–1.10, tracking -0.015em to 0 | Poppins 600. Much larger (up to 12rem) and much tighter tracking, because Poppins is wide and has no optical sizes |
| Body | 17px / 1.47 / -0.022em, weight 400 | 16–18px / 1.65 / 0em. Poppins's x-height is 0.554em, so it needs more leading |
| Section padding | `--global-section-padding`: 112 / 120 / 144 / 180px | Compact version: 56px → 112px, fluid |
| Card/tile radius | 28px (product-viewer, modal), 56px large, pill 980px; tile padding 28px | 24 / 32 / 44px plus pills |
| Local sub-nav | 52px tall (48 on small). Background `rgba(22,22,23,.8)`, `backdrop-filter: blur(20px) saturate(180%)` | The same recipe tinted navy, used on case studies, services and industries |
| Easing | `cubic-bezier(.4,0,.6,1)` (44 uses in localnav), `cubic-bezier(.28,.11,.32,1)` | Kept as `--ease-apple-inout` and `--ease-apple` |
| Entrance motion | `scale(.95)→1`, translateY 10–20px, opacity 0.2–0.4s ease-out | Blocks rise 16–24px and scale .97→1 |
| Gradient text | `background-clip:text` plus `-webkit-text-fill-color:transparent`. Multi-stop tinted 90deg gradients on stats and chip names (e.g. `#e4f6f0 → #9dcfca 31% → #6b95ac 68% → #45657d`) | Silver-to-blue gradients on one phrase per section and on stat numerals |
| Dark palette | `#000`, `#161617`, `#1d1d1f` surfaces; `#f5f5f7` text; `#86868b` / `#6e6e73` secondary; `#2997ff` link on dark; `#0071e3` button | Blue-tinted blacks, see §2 |
| Page grammar | Sticky local nav, then hero, then a "Get the highlights" horizontal gallery, then "Take a closer look" viewer, then alternating chapters (eyebrow, big headline, 1–2 sentences, media), then stat callouts, then closing tiles | This becomes the case-study and service template |
| Scroll scenes | Sticky media with scroll-scrubbed video or frame sequences, clip/wipe transitions, start/end frame pairs | One pinned "statement plus expanding media" scene per key page |

### 1.2 Linear (linear.app production tokens)
- Surface ladder: `#010102` (marketing bg), `#08090a`, `#0f1011`, `#141516`, `#191a1b`. Elevation comes from lighter surfaces, not shadows.
- Text ladder: `#f7f8f8`, `#d0d6e0`, `#8a8f98`, `#62666d`.
- Border: `#ffffff14`, which is exactly 1px white at 8%. We adopt it.
- Display tracking is -0.022em at 3–4.5rem with line-height 1.0–1.1. Radii are 4/6/8/12/16/24/32.
- A full Penner easing library is exposed as CSS vars (`--ease-out-quint: cubic-bezier(.23,1,.32,1)`, `--ease-out-expo: cubic-bezier(.19,1,.22,1)`).
- **Borrow:** the surface ladder idea, the 8% hairline, the scroll-highlighted manifesto text, and product screenshots stacked with depth.

### 1.3 Vercel (vercel.com production CSS)
- Display type: 64px at -3.84px, i.e. **-0.06em**; 72px at -4.32px; line-height 1.0; semibold; fluid `clamp()` sizes.
- **Borrow:** very tight display tracking, line-height 1.0, grid-line and hairline structure, and pure black for "void" moments.

### 1.4 Raycast (raycast.com production CSS)
- **Top-edge highlight on nearly every surface:** `box-shadow: inset 0 1px #ffffff1a` (21 uses). This is the most important detail for making dark glass feel machined rather than flat.
- Floating element shadow: `0 4px 40px 8px #0006, 0 0 0 .5px #000c, inset 0 .5px #ffffff4d`.
- **Gradient borders** via `mask-composite: exclude/xor` (21 uses).
- Top radial light on cards: `radial-gradient(49% 65% at 49% 0, #ffffff08, transparent)`.
- **Borrow:** the inset top highlight, gradient borders, the soft top light, and glass-blue hero visuals.

### 1.5 Stripe and 2025–26 Awwwards dark agency sites
- Stripe set the precedent for **one** animated WebGL mesh gradient as brand atmosphere.
- Recurring patterns in 2025–26 Site of the Day winners: oversized type, one WebGL hero, Lenis smooth scroll, clip-path and mask reveals, a project index with a floating hover preview, and a mega footer with a giant wordmark.
- **Borrow:** the single-shader hero, the index list with hover preview, and the giant footer wordmark.

### 1.6 Current marketlube.in (live CSS)
- Brand blues: `#0000ff`, `#0048e3`, `#155ae5`. Heritage navy: `#030637`. Font: Degular.
- **Decision:** keep the electric-blue lineage and heritage navy, and move the typeface to Poppins.

---

## 2. Color system

### 2.1 Surfaces (blue-tinted blacks; pure #000 only for "void" moments)

| Token | Hex | Use |
|---|---|---|
| `--color-void` | `#020309` | Footer base, behind video, page-transition curtain |
| `--color-bg` | `#04060E` | Page base (about 70% of the site) |
| `--color-bg-2` | `#070B18` | Alternating section band |
| `--color-surface-1` | `#0B1024` | Cards, tiles, inputs |
| `--color-surface-2` | `#111833` | Hovered or raised cards |
| `--color-surface-3` | `#18214A` | Popovers, active states, selected chips |

### 2.2 Blue ramp ("Lube Blue")

| Token | Hex | Use |
|---|---|---|
| `blue-50` | `#EEF2FF` | Top of gradient text |
| `blue-100` | `#DCE4FF` | Gradient text mid-stop |
| `blue-200` | `#B9C8FF` | Eyebrow text on blue-tinted chips |
| `blue-300` | `#8FA8FF` | **Accent text, links, focus ring** (8.88:1 on bg) |
| `blue-400` | `#6285FF` | Hover link, icons, chart line (6.09:1) |
| `blue-500` | `#3A63FF` | Primary button top stop, hover fill |
| `blue-600` | `#1F48FF` | **PRIMARY fill**: buttons, active indicators, glow core. White on it = 6.12:1 |
| `blue-700` | `#1433D6` | Primary pressed, gradient bottom stop |
| `blue-800` | `#0E24A3` | Mesh mid-tones |
| `blue-900` | `#0A1873` | Blue-hour section floor |
| `blue-950` | `#030637` | Heritage navy, gradient shadows |
| `cyan-300` | `#8BDDFF` | Spark highlight (small doses) |
| `cyan-400` | `#4CC9FF` | Gradient tip, data highlights, "live" dots |

Rules:
- Never set `#1F48FF` as small text on dark. It is 3.31:1, so use it only for fills, glows and display type of 48px or larger.
- No purple or pink UI colors. A violet tint (`#5B4BFF` at 20% opacity or less) is allowed only inside mesh gradients, for depth.
- Budget: 70% near-black, 20% navy or blue-tinted surfaces and gradients, 8% text, 2% electric blue or cyan.

### 2.3 Text greys (contrast measured with the WCAG formula)

| Token | Hex | on `#04060E` | on `#0B1024` | on `#111833` | on `#0A1873` | Use |
|---|---|---|---|---|---|---|
| `--color-fg` | `#F5F7FF` | 18.92 | 17.62 | 16.33 | 14.11 | Headlines, primary text |
| `--color-fg-2` | `#B4BCD6` | 10.70 | 9.97 | 9.24 | 7.98 | Body copy, leads |
| `--color-fg-3` | `#8189A6` | 5.84 | 5.44 | 5.04 | **4.36 (fails AA)** | Meta, captions. On blue-900, use fg-2 instead |
| `--color-fg-4` | `#5A6180` | 3.33 | 3.10 | 2.87 | 2.48 | Decorative only: disabled text, large numerals in the background, dividers |
| Article body | `#C9D0E6` | ~12.9 | – | – | – | Long-form reading, to avoid halation from pure white on black |

Pure `#FFFFFF` is reserved for tiny highlights such as button labels. Large white areas on near-black cause halation.

### 2.4 Lines and borders
```
--color-line:      rgb(255 255 255 / .08)   /* default 1px hairline (Linear's #ffffff14) */
--color-line-2:    rgb(255 255 255 / .12)   /* hover */
--color-line-3:    rgb(255 255 255 / .18)   /* strong / focus-within */
--color-line-blue: rgb(98 133 255 / .32)    /* blue-tinted chips, active tiles */
--highlight-top:   inset 0 1px 0 rgb(255 255 255 / .08)   /* Raycast top-edge light, on every raised surface */
```

### 2.5 Gradients (hex stops)
```
/* Headline gradient text: Apple-style silver fading into blue */
--grad-text-silver: linear-gradient(180deg, #FFFFFF 0%, #DCE4FF 55%, #8FA8FF 100%);
/* Keyword accent: one phrase per section, max */
--grad-text-blue:   linear-gradient(90deg, #8BDDFF 0%, #6285FF 45%, #1F48FF 100%);
/* Stat numerals */
--grad-text-stat:   linear-gradient(180deg, #F5F7FF 10%, #8FA8FF 100%);

/* Primary button fill */
--grad-brand:  linear-gradient(180deg, #3A63FF 0%, #1F48FF 55%, #1433D6 100%);

/* Blue-hour section (CTA band, hero floor) */
--grad-bluehour: radial-gradient(120% 80% at 50% 110%, #1F48FF 0%, #0E24A3 22%, #0A1873 38%, #030637 58%, #04060E 80%);

/* Static mesh (hero fallback / section atmosphere) */
--grad-mesh:
  radial-gradient(55% 45% at 18% 12%, rgb(31 72 255 / .38), transparent 70%),
  radial-gradient(35% 35% at 85% 18%, rgb(76 201 255 / .16), transparent 70%),
  radial-gradient(45% 40% at 70% 85%, rgb(91 75 255 / .14), transparent 70%),
  radial-gradient(80% 60% at 50% 115%, rgb(10 24 115 / .95), transparent 70%),
  #04060E;

/* Section seam: fade between bg and bg-2 instead of hard edges */
--grad-seam: linear-gradient(180deg, #04060E 0%, #070B18 100%);
```

### 2.6 Glows
```
--glow-core:   0 0 0 1px rgb(98 133 255 / .45), 0 8px 32px -6px rgb(31 72 255 / .65);   /* primary button hover */
--glow-soft:   0 40px 120px -30px rgb(31 72 255 / .45);                               /* media frames, featured tile */
--glow-cyan:   0 0 48px rgb(76 201 255 / .22);                                       /* "live" dots, active data */
--shadow-float: 0 4px 40px 8px rgb(0 0 0 / .4), 0 0 0 .5px rgb(0 0 0 / .8), inset 0 .5px 0 rgb(255 255 255 / .3);  /* glass chips (Raycast recipe) */
--shadow-deep: 0 24px 64px -24px rgb(0 0 0 / .7);                                    /* modal, big media */
```

---

## 3. Typography: Poppins

### 3.1 Poppins facts, read from the font file, that drive the spec
- **The weights are static** (100–900 plus italics). They are not variable, so each weight is a separate file. At about 8KB per weight for the latin subset, **load only 300, 400, 500, 600 and 700**, via `next/font/google` with `subsets: ["latin"]`, `display: "swap"` and `adjustFontFallback`. Do not load 800 or 900: black-weight Poppins looks cartoonish.
- **Vertical metrics:** ascent 1.05em, descent 0.35em, lineGap 0.10. Cap height 0.701em. x-height 0.554em (very large). Ascender of `l`/`h` is 0.74em. Descender of `g`/`y`/`p` is -0.27em.
  - Cap letters sit low in the line box, which makes buttons and pills look bottom-heavy. Use `text-box: trim-both cap alphabetic` (Chrome 133+, Safari 18.2+, Firefox rolling out) with a padding fallback.
  - At line-height 0.9, descenders overflow the line box by about 0.17em. That clips them inside `overflow:hidden` line masks and inside `background-clip:text` gradient text. **Rule:** mask wrappers and gradient-text blocks get `padding-block: .06em .2em; margin-block: -.06em -.2em;`.
  - On two stacked lines at line-height 0.9, a `g` above an `l` collides by about 0.11em. Poster-size (0.9) is for one line only. Multi-line display text uses line-height 0.96 or more.
- **No kerning.** The Google-served Poppins v4.004 has an empty GPOS table and no `kern` table (verified). At large sizes with negative tracking, pairs like "Ty", "Te", "Wo", "LT", "r.", "y," and "P." gap visibly.
  - **Rule:** every display headline is checked by eye. Provide a `<K n={-4}>` helper that applies `margin-inline-start: -0.04em` to the second letter of a bad pair.
  - Side benefit: character splitting for animation cannot break kerning.
- **Proportional digits and no `tnum`:** "1" is 0.362em wide and "0" is 0.646em. A count-up that re-renders text will jitter in width. **Rule:** stats use per-digit fixed-width columns in odometer style (§7.8).
- **Stylistic sets:** the default `a` is single-storey and geometric, which is the recognisable Poppins look. **Keep it for display and UI.** `ss02` gives a double-storey `a`; A/B test it for long-form article body only, and use one setting per context. `ss04` gives alternate 2/3/6/9. `ss03` gives an alternate ampersand, which is worth trying in display headlines ("Brand & Growth").

### 3.2 Type scale (fluid 360px → 1440px; clamp values computed)

| Token | Size (clamp) | px @360 → @1440 | Weight | Line-height | Tracking | Use |
|---|---|---|---|---|---|---|
| `poster` | `clamp(4.5rem, 2rem + 11.11vw, 12rem)` | 72 → 192 | 600 | 0.90 | **-0.055em** | 1–3 word "big letter" moments: hero word, CTA "Let's grow.", footer wordmark (the footer uses 18vw) |
| `display-xl` | `clamp(3.5rem, 2rem + 6.667vw, 8rem)` | 56 → 128 | 600 | 0.96 | -0.045em | Page H1s |
| `display-l` | `clamp(2.5rem, 1.5rem + 4.444vw, 5.5rem)` | 40 → 88 | 600 | 1.00 | -0.04em | Chapter headlines, big stats |
| `h2` | `clamp(2rem, 1.5rem + 2.222vw, 3.5rem)` | 32 → 56 | 600 | 1.06 | -0.03em | Standard section headings |
| `h3` | `clamp(1.5rem, 1.333rem + .741vw, 2rem)` | 24 → 32 | 600 | 1.15 | -0.02em | Tile and card titles |
| `h4` | `clamp(1.125rem, 1.08rem + .19vw, 1.25rem)` | 18 → 20 | 500 | 1.3 | -0.01em | Small card titles, list heads |
| `lead` | `clamp(1.125rem, 1.042rem + .37vw, 1.375rem)` | 18 → 22 | 400 (300 at 22px on hero) | 1.5 | -0.01em | Intro sentence under headlines, colour fg-2 |
| `body-lg` | `1.0625rem → 1.125rem` | 17 → 18 | 400 | 1.75 | 0 | Blog article body (#C9D0E6) |
| `body` | `1rem` | 16 | 400 | 1.65 | 0 | Default |
| `small` | `.875rem` | 14 | 400 | 1.5 | .005em | Meta, captions |
| `eyebrow` | `.75rem` | 12 | 500, UPPERCASE | 1.2 | **+.16em** | Section labels, chip text |
| `button` | `.9375rem` | 15 | 500 | 1 | -0.005em | Buttons, nav |

Weight-contrast trick: pair a 600 line with a 300 line at the same size, for example "We grow brands" in 600 with "across India & the GCC." in 300 fg-2. Use at most twice on the site.

Headline rules:
- Headlines always use `text-wrap: balance` with `max-width: 14ch` (poster/xl) or `18ch` (l/h2).
- Paragraphs use `text-wrap: pretty` and a 62–68ch measure.
- Headlines are left-aligned by default. Center-align only heroes and CTA bands.
- Gradient text goes on **one phrase per section at most**, and never on text under 32px.

---

## 4. Layout and spacing ("compact premium")

### 4.1 Base scale (4px)
`0, 1=4, 2=8, 3=12, 4=16, 5=20, 6=24, 8=32, 10=40, 12=48, 16=64, 20=80, 24=96, 32=128`

### 4.2 Rhythm tokens
```
--space-section:       clamp(3.5rem, 2.333rem + 5.185vw, 7rem);   /* 56 → 112px: default section padding-block */
--space-section-tight: clamp(2.5rem, 1.75rem + 3.33vw, 4.5rem);   /* 40 → 72px: related sections, e.g. marquee under hero */
--space-head:          clamp(2rem, 1.5rem + 2vw, 3.5rem);         /* headline block → content */
--gutter:              clamp(1rem, .5rem + 2.5vw, 2.5rem);        /* 16 → 40px side padding */
--container:           1360px;   /* content */
--container-wide:      1600px;   /* media / rails */
--container-text:      68ch;     /* articles */
--nav-h: 64px; --localnav-h: 52px;
```
- Grid: 12 columns. Gap 16px (mobile), 20px (tablet), 24px (desktop).
- **Inset full-bleed media** (Apple 2024–26 pattern): hero and showreel media span the viewport minus `--gutter`, with `--radius-2xl` corners. It is never edge-to-edge unless it expands during a scroll scene.

### 4.3 Compactness rules
- Page budgets: Home up to 10 sections. Service, industry and case-study pages up to 7. Blog index up to 4. About up to 6.
- No section is taller than 1.2 viewports unless it is a pinned scene. There are no more than 3 pinned scenes on any page, and none on mobile.
- Header block formula: eyebrow, then headline (max 2 lines), then lead (max 32 words), then content. Nothing else.
- Alternate `bg` and `bg-2` with `--grad-seam` fades, not hard borders. Use one "blue hour" moment (mesh or glow) about every 3 sections.
- `scroll-margin-top: calc(var(--nav-h) + var(--localnav-h) + 16px)` on all anchor targets.

---

## 5. Radii, surfaces, glass, grain, mesh

### 5.1 Radii
| Token | Value | Use |
|---|---|---|
| `--radius-xs` | 6px | Tags inside cards, kbd |
| `--radius-sm` | 10px | Small thumbnails, tooltips |
| `--radius-md` | 14px | Inputs, small buttons, nav dropdown items |
| `--radius-lg` | 24px | Cards, blog cards, form panels |
| `--radius-xl` | 32px | Bento tiles, portfolio media (Apple uses 28) |
| `--radius-2xl` | 44px | Hero and showreel inset media, CTA band |
| `--radius-pill` | 999px | Buttons, chips, nav pills |

- Nested radius rule: inner radius = outer radius minus padding.
- Progressive enhancement: `@supports (corner-shape: squircle) { .squircle { corner-shape: squircle; border-radius: calc(var(--r) * 1.6); } }`. This is Chromium 139+ only in 2026. Safari and Firefox keep normal radii.

### 5.2 Card recipe (default raised surface)
```css
.card {
  background:
    radial-gradient(60% 70% at 50% 0%, rgb(255 255 255 / .035), transparent 70%),  /* top light */
    var(--color-surface-1);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-xl);
  box-shadow: var(--highlight-top);
}
.card:hover { border-color: var(--color-line-2); background-color: var(--color-surface-2); }
```

### 5.3 Gradient border (featured tiles, primary media frames)
```css
.g-border { position: relative; border-radius: var(--radius-xl); }
.g-border::before {
  content: ""; position: absolute; inset: 0; padding: 1px; border-radius: inherit; pointer-events: none;
  background: linear-gradient(180deg, rgb(255 255 255 / .22), rgb(255 255 255 / .04) 40%, rgb(98 133 255 / .35));
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;               /* -webkit-mask-composite: xor */
}
```

### 5.4 Glass (only over imagery or mesh; never over flat background)
```
nav/localnav: background rgb(4 6 14 / .72); backdrop-filter: blur(20px) saturate(180%);  /* Apple recipe, navy-tinted */
glass chip:   background rgb(17 24 51 / .55); backdrop-filter: blur(16px) saturate(160%);
              border 1px solid rgb(255 255 255 / .10); box-shadow: var(--shadow-float);
```
On low-end devices, set `data-perf="lite"` (from `navigator.hardwareConcurrency <= 4` or `deviceMemory <= 4`). In that mode, glass is replaced with solid `rgb(11 16 36 / .92)`, because backdrop blur is costly on mid-range Android.

### 5.5 Grain (anti-banding and tactile)
- Dark blue gradients band badly on 8-bit panels.
- Ship a **pre-rendered 256×256 monochrome noise PNG (about 12–15KB)** and layer it into the `background-image` of gradient sections at 4–6% opacity. Do not use a full-screen fixed overlay with `mix-blend-mode`, which forces a repaint on every scroll frame.
- For the hero shader, add grain inside the shader.

### 5.6 Mesh gradient
- **Hero only:** an animated WebGL mesh via `@paper-design/shaders-react` (`MeshGradient` or `GrainGradient`, v0.0.81, pinned exactly because it is still 0.x). Colors: `#04060E, #0A1873, #1F48FF, #4CC9FF, #030637`. Speed 0.15–0.25. DPR capped at 1.5.
- Lazy-load it after LCP. Pause it when offscreen (IntersectionObserver) and when the tab is hidden.
- `--grad-mesh` CSS acts as the SSR poster and the reduced-motion fallback.
- Everywhere else, use static CSS radial meshes.

---

## 6. Motion system

### 6.1 Stack (versions checked on npm 2026-09-28)
| Library | Version | Owns |
|---|---|---|
| `gsap` + `@gsap/react` | 3.15.0 / 2.1.2 | Scroll choreography: ScrollTrigger (pin, scrub), **SplitText** (rewritten in 3.13 with built-in masks and aria), Flip. All plugins free for commercial use since April 2025 |
| `lenis` | 1.3.26 | Smooth wheel scroll. `lerp: 0.1`, `syncTouch: false` (native touch), driven by `gsap.ticker`, with `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker.lagSmoothing(0)` |
| `motion` | 12.x in repo (13.4.4 latest; upgrade only after reading the changelog) | React UI state: hover, press, magnetic springs, `layout` and `AnimatePresence` (filters, menus, tabs, accordions) |
| CSS | – | Hover transitions, marquee keyframes, reading progress (`animation-timeline: scroll()` behind `@supports`; Chrome 115+ and Safari 26+, Firefox partial) |
| View Transitions | `next-view-transitions` 0.3.5 (already installed) or Next 16 `experimental.viewTransition` | Page transitions and shared-element morphs |
| `@paper-design/shaders-react` | 0.0.81 | Hero mesh only |
| `embla-carousel-react` | 8.6.0 | Mobile carousels (testimonials, rails) |

**Never animate the same element with both GSAP and Motion.**

### 6.2 Easing tokens
```ts
export const ease = {
  out:      [0.23, 1, 0.32, 1],    // out-quint: default entrances (GSAP "power4.out")
  expo:     [0.19, 1, 0.22, 1],    // masks, image reveals, hero ("expo.out")
  apple:    [0.28, 0.11, 0.32, 1], // Apple localnav curve: nav show/hide, tabs
  appleIO:  [0.4, 0, 0.6, 1],      // Apple standard in-out: crossfades, scrubbed scenes
  sheet:    [0.32, 0.72, 0, 1],    // iOS sheet: mobile menu, modals
  wipe:     [0.77, 0, 0.175, 1],   // page transition curtain, filter swaps
};
export const dur = { micro: .16, fast: .24, base: .5, slow: .8, hero: 1.1, page: .45 };
export const spring = {
  press:    { type: "spring", visualDuration: .2,  bounce: 0 },
  ui:       { type: "spring", visualDuration: .35, bounce: .1 },
  card:     { type: "spring", visualDuration: .5,  bounce: .15 },
  magnetic: { type: "spring", stiffness: 300, damping: 20, mass: .5 },
};
```

### 6.3 Durations, distances and staggers
- Micro (hover colour, press): 120–180ms. Small (menus, tabs, chips): 240–320ms. Entrances: 500–800ms. Hero and mask reveals: 900–1200ms. Page transitions: 350–500ms.
- Distances: blocks move y 16–24px and scale .97→1. Lines and words use a mask with yPercent 110→0. Images scale 1.12→1 inside a clip. Parallax is at most 8–12% of element height.
- Staggers: words 50–60ms, chars 20–30ms (poster words only), cards 80–100ms. **A whole stagger sequence never exceeds 800ms.**

### 6.4 Triggered versus scroll-linked
- **Triggered, once only** (default): headline reveals, block entrances, counters, image masks. Start at `top 85%`. Never replay when scrolling back up.
- **Scroll-linked (scrubbed)**, for signature scenes only: hero exit, the scroll-scaled statement, the pinned portfolio rail, stacking cards, the manifesto word highlight, and gentle media parallax. Use `scrub: 0.6–1`.
  - Pinned distance is at most 250vh per scene, with `anticipatePin: 1` and `invalidateOnRefresh: true`.
- **Fonts and layout:** run SplitText with `autoSplit: true` or after `document.fonts.ready`. Call `ScrollTrigger.refresh()` once fonts load, because the Poppins swap changes line breaks and heights.
- Animate only `transform`, `opacity` and `clip-path`. `filter: blur()` is allowed only on the page-transition curtain and the hero exit, and not in `lite` mode.
- Set `will-change` only while an animation runs.

### 6.5 LCP-safe hero motion (critical)
- The hero H1 is the LCP element. It must not wait for hydration at `opacity:0`.
- **Split the H1 into word spans on the server**, with a tiny splitter in the React server component. Animate them with **CSS keyframes that start at first paint** (`@keyframes rise` from `translateY(110%)`, 900ms expo, word delays through `--i`).
- GSAP/SplitText takes over only for below-the-fold headlines.

---

## 7. Signature components (build list)

Each entry gives where the component is used, its behaviour, and what happens under reduced motion and on mobile.

1. **Blue-Hour Hero** (Home; lighter variant on key landing pages)
   - Background: WebGL mesh orb (§5.6), with a slow 0.15-speed drift and a soft blue floor glow.
   - Type: a `poster` or `display-xl` headline plus a `lead` sentence, e.g. "Brands that move." with "Performance marketing, branding, web and CRM for India and the GCC." Two CTAs: primary "Start a project", glass "See our work".
   - 3 floating **glass stat chips** ("120+ projects", "8 industries", "4.9★ Google") with pointer parallax of at most 12px (fine pointers only).
   - On scroll (scrubbed over 0 to 60% of hero height), content goes scale 1→.92, opacity 1→0, y 0→-40px, while the mesh keeps drifting.
   - Reduced motion: static mesh poster, text visible, no parallax.

2. **Mask line reveal headlines** (every H2 and display heading)
   - SplitText `type: "lines,words"` with `mask: "lines"`. Lines go yPercent 110→0 over 1.0s expo, stagger .06.
   - Descender padding comes from §3.1. SplitText aria handling stays on.
   - Reduced motion: 200ms opacity fade.

3. **Scroll-highlighted manifesto** (Home intro, About)
   - One paragraph at `display-l`/`h2` size. Each word's colour is scrubbed from fg-4 (#5A6180) to fg (#F5F7FF) as it passes 70% of the viewport.
   - Example: "We're a Calicut-born growth studio building brands, websites and revenue systems for ambitious companies from Kerala to the Gulf."
   - Reduced motion: fully lit.

4. **Scroll-scaled statement with expanding media** (Home showreel; one per service page)
   - Pinned for 200vh. A statement ("Made to perform.") starts at scale 2.2 in `--grad-text-silver` and settles to 1.
   - Under it, a showreel frame expands: `clip-path: inset(18% 22% round 44px)` → `inset(0 round 0)`, video scale 1.15→1.
   - Mobile: no pin. The frame reveals once through its mask.
   - Reduced motion: final state.

5. **Pinned horizontal portfolio rail** ("Selected work", 8–10 projects)
   - Pin the section and translate the track by `-(scrollWidth - innerWidth)`. Cards are 16:10 media with radius 32. The active card is at scale 1, the others at .94 and 70% brightness.
   - A progress hairline and a counter ("03 / 10") use a tabular odometer. Next/prev buttons appear on the left and right.
   - Mobile: native `overflow-x` with scroll-snap, no pin.
   - Keyboard: every card is a focusable link. Focusing a card scrolls it into view and ScrollTrigger follows.

6. **Bento services grid with cursor spotlight** (Home, Services index)
   - 7 tiles on 12 columns (e.g. 7/5, 4/4/4, 5/7):
     - Performance Marketing: live ROAS ticker plus a sparkline drawing in.
     - Social Media: a stacked phone feed auto-cycling every 3s, pausable.
     - Branding: swatches and logo lockup morphing.
     - Web Development: a browser frame with a scrolling site.
     - CRM & Lead Management: pipeline cards sliding between columns.
     - Video Production: a muted loop.
     - Design: a grid of work.
   - Pointer-tracked `--mx/--my` drive a fill spotlight (`radial-gradient(420px at var(--mx) var(--my), rgb(98 133 255 / .14), transparent 60%)`) and a border spotlight via the §5.3 mask. Hover adds y -2px and line-2.
   - Touch: no spotlight, and micro-UIs play when in view.

7. **Client logo marquee** (under the hero; industry pages)
   - Two rows running in opposite directions at 40s/45s linear, as CSS keyframes on a duplicated list with `aria-hidden` on the duplicate.
   - Edge fade: `mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)`. Logos are monochrome white at 55% opacity, 100% on hover.
   - **Visible pause/play button** (WCAG 2.2.2), plus pause on hover and on `:focus-within`.
   - Reduced motion: a static wrapped grid.

8. **Odometer stats** (Home, case-study results, industry pages)
   - Each digit is a vertical 0–9 column inside a fixed `0.64em` slot, which solves Poppins's proportional digits. Columns roll to the target over 1.4s expo with 80ms per stat.
   - Numerals use `display-l` with `--grad-text-stat`, plus a suffix (+, %, x, Cr, K) and an fg-3 label.
   - The final value is in the DOM text for SEO and screen readers (`aria-label`).
   - Reduced motion: final numbers.

9. **Sticky stacking cards** (process "How we work" on services; results on case studies)
   - Cards are `position: sticky; top: calc(var(--nav-h) + 24px + var(--i) * 14px)`.
   - As the next card arrives, previous cards scrub to scale .94 and brightness .55. Each card is surface-1 with a big step number ("01") in fg-4 `display-l`.
   - Mobile: a simple stack with the same visuals.

10. **Image and video mask reveals** (all media blocks)
    - Wrapper goes `clip-path: inset(10% 10% 10% 10% round 44px)` → `inset(0 round 32px)`. The inner media goes scale 1.14→1. 1.1s expo, triggered at 80%.
    - `next/image` uses a navy `blurDataURL`, so there is never a white flash.

11. **Magnetic pill CTAs**
    - Primary: `--grad-brand`, white 500 15px, `inset 0 1px 0 rgb(255 255 255/.25)`. Hover adds `--glow-core` and slides the arrow icon 4px.
    - Secondary: glass (rgb 255/.06, line-2).
    - Magnetic pull is at most 8px on the button and 4px extra on the label, with the `spring.magnetic` spring, on `(pointer: fine)` only. Press goes to scale .97.
    - Sizes: 36 / 44 / 52px high.

12. **Glass global nav plus Apple local sub-nav**
    - Global nav, 64px: transparent over the hero, turning glass after 8px of scroll. It hides on scroll down (translateY -100%, 320ms `apple`) and shows on scroll up.
    - Mega-menu for Services and Industries: a glass panel with a 2-column list and a featured project tile.
    - Local nav (52px) on case studies, services and industries sticks under the global nav. Page title on the left, then anchors (Overview · Approach · Results · Gallery), then a "Start a project" pill.
    - The active anchor indicator slides using Motion `layoutId`.

13. **Portfolio grid with filters** (Work index; 60–120+ items)
    - Sticky glass filter bar with chips: All · Websites · CRM & Software · Branding · Social Media · Performance · Video & Motion · UI/UX Design · Print & Packaging. A secondary Industry filter sits behind a "Filter" button.
    - Motion `layout` plus `AnimatePresence` reflow at 450ms `spring.card`.
    - Cards: 4:3 media on a "stage" (§9), title h4, meta line fg-3 (Client · Industry · Year). Hover: image scale 1.04 and a video preview for video projects (`preload="none"`, play on hover or in view).
    - A **"View" cursor bubble** (88px glass circle with a label that follows the pointer inside the media only, on a spring) appears on fine pointers only. It is not a global custom cursor.
    - Pagination: "Load more" in batches of 24, with URL state (`?type=crm&industry=healthcare`) for SEO and shareability.

14. **Project index list view** (a toggle on the Work index: Grid / Index)
    - A dense table: № · Project · Category · Industry · Year · arrow. Rows use h4 type with 8% hairlines.
    - On hover, a floating 320×240 preview image follows the cursor (spring, rotate ±3deg by velocity) and the row's text shifts x 8px.
    - This lets a 100+ project portfolio feel curated rather than endless.
    - Touch: no preview, a plain list.

15. **Page transitions with shared-element morph**
    - View Transitions with a 350–450ms `wipe`: the outgoing page fades to opacity 0 and scale .985, and the incoming page rises 16px and fades in.
    - The portfolio card image gets `view-transition-name: case-{slug}` and morphs into the case-study hero media.
    - Fallback: instant navigation. Reduced motion: crossfade only.

**Supporting components (build after the 15 above):**
- **Blue-hour CTA band:** `--grad-bluehour`, a `poster` headline "Let's grow.", a magnetic CTA, and WhatsApp plus email pills.
- **Mega footer:** a giant "marketlube" wordmark at 18vw, gradient-faded to the void at the bottom, with a sitemap grid above.
- **Reading progress bar:** 2px `--grad-text-blue`, scroll-driven CSS with a JS fallback.
- **FAQ accordion:** Motion height animation plus a plus-to-minus morph, with JSON-LD.
- **Testimonial crossfade:** a quote in `h2` weight 500 with an avatar, company and market flag (IN/UAE/KSA).

---

## 8. Page templates (compact)

- **Home:**
  1. Hero (1)
  2. Logo marquee (7)
  3. Manifesto (3)
  4. Services bento (6)
  5. Statement plus showreel (4)
  6. Selected work rail (5)
  7. Odometer stats plus India/GCC presence strip
  8. Industries chips row with a testimonial
  9. Latest insights (3 blog cards)
  10. CTA band and mega footer
- **Work index:** compact hero (`display-xl` "Work that works." plus a live count "124 projects"), then sticky filters (13), then Grid/Index toggle (14), then CTA.
- **Case study:**
  - Hero: client eyebrow, `display-xl` title, meta row (Services · Industry · Market · Year), masked cover (10).
  - Local nav (12).
  - Challenge and Approach, in two columns.
  - Results odometer (8).
  - Bento gallery: websites in browser frames, CRM in glass UI frames, brand mockups.
  - Testimonial.
  - Full-bleed "Next project" teaser with hover preview.
- **Service detail:** hero, then what's included (mini bento), process stacking cards (9), related work rail, pricing or engagement models (optional), FAQ, CTA.
- **Industry page** (Real estate, Healthcare, Education, Hospitality & F&B, Retail & E-commerce, Automotive, Jewellery & Fashion, Construction, and so on):
  - Hero with industry imagery under a blue duotone.
  - 3 industry pain points.
  - Services mapped to the industry.
  - Filtered case studies.
  - Industry stats.
  - Industry FAQ (SEO).
  - CTA.
- **Blog index:** a featured post as a large 2-column tile, then category chips, then a 3-column card grid (16:9 media, category eyebrow, h3, read time), then pagination.
- **Blog article:** 68ch column, `body-lg` in #C9D0E6, a sticky right-rail TOC on desktop, a reading-progress bar, pull quotes in `h2` 500 with a blue left rule, an inline CTA card after about 40% of the article, an author box, and 3 related posts.
- **About:** manifesto, team grid (duotone portraits with hover colour), timeline, office (HiLite Business Park, Calicut) plus GCC presence, CTA.
- **Contact:** a split layout. The left side has a `display-l` "Tell us what you're building." with direct lines (WhatsApp, phone, email). The right side has a glass form panel: name, company, market, services as a multi-select chip group, budget chips, message.

---

## 9. Imagery and placeholder art direction
- **Stage treatment for every portfolio thumbnail**, so that 100+ mixed projects look like one collection:
  - Background is a deep navy gradient (`#030637` → `#04060E`) with a soft blue rim light at the top-left and grain.
  - Websites sit in minimal dark browser chrome or MacBook/iPhone mockups at a 3/4 angle.
  - CRM and software work appears as UI screenshots in glass frames with gradient borders, with a slight `rotateX(8deg)` perspective that flattens on scroll.
  - Branding appears as dark tactile mockups: cards, packaging, signage, merchandise.
  - Social work appears as a phone grid or a 3×3 feed.
  - Video appears as a letterboxed still with a play glyph.
- **Aspect ratios:** portfolio card 4:3; rail and hero media 16:10 or 16:9; showreel 21:9 desktop and 4:5 mobile; blog 16:9; OG 1200×630.
- **Placeholders:**
  - Use stock or AI imagery passed through a **"blue-hour duotone"**: grayscale, then multiply `#030637` shadows and screen `#6285FF` highlights. Bake it in at build time or apply it with CSS `mix-blend-mode` layers.
  - Project-less slots get generated gradient-mesh cards with the client wordmark in `h3`.
  - Never show a white placeholder or a light-grey skeleton; skeletons are surface-1 with a slow 8% shimmer.
- **Iconography:** Phosphor (Light/Regular) or Lucide at 1.5px stroke, 20/24px, in fg-2, with active state blue-300. No emoji and no Lottie icon packs.

---

## 10. What to avoid (keeping it premium, not gimmicky)
- Neon cyberpunk glow everywhere. Glow is a spotlight: at most one strong glow per viewport.
- Purple, pink or rainbow SaaS gradients. The ramp stays black → navy → blue → cyan.
- A global custom cursor, cursor trails, or hiding the system cursor. Only the scoped "View" bubble is allowed.
- Scroll-jacking: altered wheel direction, hijacked touch momentum, more than 3 pins per page, pins on mobile, or pins longer than 250vh.
- Loaders with percentage counters, intro gates or splash animations. LCP matters more than theatre.
- Animating everything, letter-by-letter body text, entrances that replay on scroll-up, or 3D tilt cards (vanilla-tilt style).
- Parallax on text, and parallax on media above 12%.
- Glassmorphism on flat backgrounds, stacked blurs, or blur on large scrolling areas.
- Pure `#000` and pure `#FFF` in large areas. Use `#04060E` and `#F5F7FF`.
- Poppins 800/900, italic Poppins display, all-caps display headlines, or more than 2 weights in one component.
- Gradient text under 32px, or more than one gradient phrase per section.
- `#1F48FF` as text on dark, or blue text on blue sections.
- Stock photos of handshakes or people pointing at laptops. Autoplay sound. Carousels that auto-advance faster than 5s with no pause.
- A default green WhatsApp bubble. WhatsApp is essential for Kerala and GCC leads, so make it a small glass pill ("Chat on WhatsApp") that matches the system, bottom-right, and hide it over the footer.

---

## 11. Accessibility and performance

**Reduced motion (`prefers-reduced-motion: reduce`):**
- Lenis is off, and pins become static stacks.
- Scrubbed scenes render their final state, and SplitText is not applied (200ms opacity fades only).
- The shader becomes a static poster, marquees become static rows, counters show final values, and view transitions become crossfades only.

**WCAG 2.2.2 (Pause, Stop, Hide):** marquees, background video and auto-cycling bento micro-UIs get visible pause controls. Hover-pause alone is not enough for keyboard and touch users.

**Contrast:**
- Body text is at least 4.5:1 (fg-2 and fg-3 pass on all dark surfaces; fg-3 fails on blue-900, where fg-2 is used instead).
- Large text is at least 3:1. UI borders that convey state are at least 3:1 (focus ring blue-300 is 8.88:1).

**Focus:** `outline: 2px solid #8FA8FF; outline-offset: 3px; box-shadow: 0 0 0 6px rgb(31 72 255 / .35)`. Never remove it. It must be visible on glass too.

**Targets and semantics:**
- Targets are at least 44px (WCAG 2.5.8 minimum is 24px).
- Heading levels stay semantic, with display styling independent of level.
- Pinned rails keep every card in the DOM and in tab order.
- Split text keeps its accessible name (SplitText aria).

**Mobile:**
- Test at 360px width with no horizontal scroll.
- Pointer-only effects (magnetic, spotlight, cursor bubble, hover preview) are gated by `(hover: hover) and (pointer: fine)`.

**Budgets (mid-range Android, 4G):**
- LCP under 2.0s, CLS under 0.05, INP under 200ms. Lighthouse mobile performance of 90 or more on Home, Work and an article.
- JS: GSAP core, ScrollTrigger and SplitText come to about 45–50KB gzipped. The shader is lazy-loaded after LCP. No three.js unless one page truly needs 3D.
- Media: AVIF/WebP through `next/image` with correct `sizes`. Loops are H.264 plus HEVC/AV1, 2MB or less, with a poster, `preload="none"`, and play only when in view.
- Fonts: 5 Poppins weights, latin subset, swap, with metric-adjusted fallback. Refresh ScrollTrigger on `document.fonts.ready`.

---

## 12. Tailwind v4 token block (paste-ready starting point)
```css
@import "tailwindcss";

@theme {
  --font-sans: var(--font-poppins), ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;

  --color-void: #020309;  --color-bg: #04060E;  --color-bg-2: #070B18;
  --color-surface-1: #0B1024;  --color-surface-2: #111833;  --color-surface-3: #18214A;

  --color-blue-50: #EEF2FF;  --color-blue-100: #DCE4FF;  --color-blue-200: #B9C8FF;
  --color-blue-300: #8FA8FF; --color-blue-400: #6285FF;  --color-blue-500: #3A63FF;
  --color-blue-600: #1F48FF; --color-blue-700: #1433D6;  --color-blue-800: #0E24A3;
  --color-blue-900: #0A1873; --color-blue-950: #030637;
  --color-cyan-300: #8BDDFF; --color-cyan-400: #4CC9FF;

  --color-fg: #F5F7FF;  --color-fg-2: #B4BCD6;  --color-fg-3: #8189A6;  --color-fg-4: #5A6180;
  --color-line: rgb(255 255 255 / .08);  --color-line-2: rgb(255 255 255 / .12);
  --color-line-3: rgb(255 255 255 / .18); --color-line-blue: rgb(98 133 255 / .32);

  --text-poster: clamp(4.5rem, 2rem + 11.11vw, 12rem);
  --text-poster--line-height: .9;   --text-poster--letter-spacing: -.055em; --text-poster--font-weight: 600;
  --text-display-xl: clamp(3.5rem, 2rem + 6.667vw, 8rem);
  --text-display-xl--line-height: .96; --text-display-xl--letter-spacing: -.045em; --text-display-xl--font-weight: 600;
  --text-display-l: clamp(2.5rem, 1.5rem + 4.444vw, 5.5rem);
  --text-display-l--line-height: 1;  --text-display-l--letter-spacing: -.04em; --text-display-l--font-weight: 600;
  --text-h2: clamp(2rem, 1.5rem + 2.222vw, 3.5rem);
  --text-h2--line-height: 1.06; --text-h2--letter-spacing: -.03em; --text-h2--font-weight: 600;
  --text-h3: clamp(1.5rem, 1.333rem + .741vw, 2rem);
  --text-h3--line-height: 1.15; --text-h3--letter-spacing: -.02em; --text-h3--font-weight: 600;
  --text-lead: clamp(1.125rem, 1.042rem + .37vw, 1.375rem);
  --text-lead--line-height: 1.5; --text-lead--letter-spacing: -.01em;
  --text-eyebrow: .75rem; --text-eyebrow--line-height: 1.2; --text-eyebrow--letter-spacing: .16em; --text-eyebrow--font-weight: 500;

  --radius-xs: 6px; --radius-sm: 10px; --radius-md: 14px; --radius-lg: 24px;
  --radius-xl: 32px; --radius-2xl: 44px; --radius-pill: 999px;

  --shadow-highlight: inset 0 1px 0 rgb(255 255 255 / .08);
  --shadow-float: 0 4px 40px 8px rgb(0 0 0 / .4), 0 0 0 .5px rgb(0 0 0 / .8), inset 0 .5px 0 rgb(255 255 255 / .3);
  --shadow-glow: 0 0 0 1px rgb(98 133 255 / .45), 0 8px 32px -6px rgb(31 72 255 / .65);
  --shadow-glow-soft: 0 40px 120px -30px rgb(31 72 255 / .45);
  --shadow-deep: 0 24px 64px -24px rgb(0 0 0 / .7);

  --ease-out-quint: cubic-bezier(.23, 1, .32, 1);
  --ease-out-expo: cubic-bezier(.19, 1, .22, 1);
  --ease-apple: cubic-bezier(.28, .11, .32, 1);
  --ease-apple-inout: cubic-bezier(.4, 0, .6, 1);
  --ease-sheet: cubic-bezier(.32, .72, 0, 1);
  --ease-wipe: cubic-bezier(.77, 0, .175, 1);
}

:root {
  color-scheme: dark;
  --space-section: clamp(3.5rem, 2.333rem + 5.185vw, 7rem);
  --space-section-tight: clamp(2.5rem, 1.75rem + 3.33vw, 4.5rem);
  --space-head: clamp(2rem, 1.5rem + 2vw, 3.5rem);
  --gutter: clamp(1rem, .5rem + 2.5vw, 2.5rem);
  --nav-h: 64px; --localnav-h: 52px;
}
body { background: var(--color-bg); color: var(--color-fg); font-family: var(--font-sans); -webkit-font-smoothing: antialiased; }
.text-gradient { background: linear-gradient(180deg,#FFFFFF 0%,#DCE4FF 55%,#8FA8FF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; padding-block: .06em .2em; margin-block: -.06em -.2em; }
.line-mask { overflow: clip; padding-block: .06em .2em; margin-block: -.06em -.2em; }
```

**Carry-over from the current repo:** Next 16, Tailwind v4, Motion and `next-view-transitions` stay. Geist is replaced by Poppins. The existing `FadeIn`, `MaskReveal`, `Magnetic` and `GlowField` components are re-tokened to the values above. `CountUp` must be rebuilt as the odometer (§7.8) because Poppins has proportional digits.

---

## 13. Definition of done (for the localhost verification pass)
- [ ] Every page renders correctly at 360, 768, 1280, 1440 and 1920px, with no horizontal scroll at 360px.
- [ ] Every display headline has been checked by eye for Poppins kerning gaps and descender clipping (masks and gradient text).
- [ ] Reduced-motion pass: all content is visible, there are no pins, and marquees and videos are paused or static.
- [ ] Keyboard pass: focus is visible on glass, the pinned rail is tab-navigable, and the mega-menu is operable.
- [ ] Safari 18/26 and Firefox fallbacks work (no `corner-shape`, and scroll-driven CSS is behind a feature check).
- [ ] Lighthouse mobile performance is 90 or more on Home, Work and a blog article; CLS is under 0.05; the hero H1 paints before hydration.
- [ ] Contrast spot-check matches the §2.3 table. No `#1F48FF` small text.

---

### Sources
- Apple production CSS and pages: [MacBook Pro](https://www.apple.com/macbook-pro/), [iPhone 17 Pro](https://www.apple.com/iphone-17-pro/), [Apple Vision Pro](https://www.apple.com/apple-vision-pro/), [AirPods Pro](https://www.apple.com/airpods-pro/)
- [Linear](https://linear.app/), [Vercel](https://vercel.com/), [Raycast](https://www.raycast.com/) (production CSS tokens)
- [Awwwards Sites of the Day](https://www.awwwards.com/websites/sites_of_the_day/), [Stripe Sessions 2026](https://stripe.com/sessions/2026)
- [GSAP 3.13 release (SplitText rewrite)](https://gsap.com/blog/3-13/), [Webflow makes GSAP 100% free](https://webflow.com/updates/gsap-becomes-free)
- [CSS scroll-driven animations (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations), [animation-timeline support (caniuse)](https://caniuse.com/mdn-css_properties_animation-timeline_scroll)
- [text-box-trim (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box-trim), [corner-shape (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-shape), [Squircles in CSS 2026](https://squircle.js.org/blog/squircles-in-css)
- [Apple-style scroll animation with view-timeline (Builder.io)](https://www.builder.io/blog/view-timeline), [CSS-Tricks: Apple product page scroll animations](https://css-tricks.com/lets-make-one-of-those-fancy-scrolling-animations-used-on-apple-product-pages/)
- [Dark mode design patterns 2026](https://atifsaleem.com/blog/dark-mode-design-patterns-2026)
- Current live site: https://www.marketlube.in (production CSS)
- Poppins font file (Google Fonts v4.004) and npm registry versions, checked 2026-09-28