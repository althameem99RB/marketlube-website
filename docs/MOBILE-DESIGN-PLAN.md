# Marketlube: mobile design plan

*v1 · 2026-09-29 · author: mobile-plan (r2). This sits on top of `docs/BUILD-GUIDE.md` (art direction v3, "natural, not AI", and rule 7, "hover = snappy"). Desktop stays as it is unless a row below says otherwise. Honesty rules still apply: no invented metrics, concepts stay labelled as concepts, and stock photos are never captioned as client work.*

---

## 0. TL;DR

- **The mobile build is sound, but the pages are too long.** At 360, 390 and 430 px the audit found no horizontal overflow, no clipped copy and no pinned scenes. No more than one video ever plays at once. The header hides on scroll-down and comes back on scroll-up, and the menu sheet is good. The problem is length. On an iPhone, home runs to **22 screens** and service, location and case-study pages run to 15–19. The footer alone takes **2.7 screens** on every page, and across the 13 routes **47 sections** run longer than 1.3 screens (not counting the article body).
- **Shorten by folding content away, never by deleting it.** The tools are swipe rails with a visible edge of the next card and a progress bar, Grow/Brand/Build tabs, list rows, 2-column mini grids and native `<details>` fold-outs. Every word and link stays in the server HTML, because Google indexes the mobile version of the page.
- **Five real defects to fix first:**
  1. Contact inputs are 15 px, so iOS zooms in when you tap a field.
  2. The WhatsApp button sits on top of the contact form.
  3. Links on case pages, the footer, the Dubai page, the about page and the article table of contents are only 20–29 px tall.
  4. On inner pages the buttons land below the real iPhone fold. Safari with its toolbars shows about **664 px**, not 844.
  5. The hero-wall captions are **8.5 px**.
- **No sticky bottom CTA bar.** Keep the one-tap WhatsApp button and make it smarter about when it shows (§5.7).
- **Build it with 5 agents working in parallel plus 1 QA gate**, each owning separate files (§9). Targets:
  - Home ≤ 14.5 screens.
  - Inner pages ≤ 7–11.5 screens.
  - Footer ≤ 1.4 screens.
  - No section over 1.3 screens, except the few listed in §3.3.

---

## 1. What was measured

Playwright ran Chrome against the dev server on 2026-09-29:

- **Main pass:** 390×844 at 3x (isMobile, hasTouch, Android Chrome UA) on 13 routes.
- **Quick passes:** 360×780 on 13 routes and 430×932 on 6 routes.
- **"First screen":** judged at **390×664**, the part of an iPhone Safari page you can see with the toolbars showing.
- **Scroll smoothness:** one touch-scroll pass of `/` with the CPU throttled 4×, plus a CPU profile of the worst region.
- **Visual review:** 213 screen-height slices, reviewed as contact sheets.

The dev server runs unminified React, so JS weight and LCP timings are **not** representative. Layout, sizes, counts and media bytes are.

"Screen" below means 844 px at 390 wide, one iPhone screen. "Fold" means 664 px.

### 1.1 Baseline by route (390×844)

| Route | Screens | Target | Sections over 1.3 screens (screens) | Tap targets under 44 px | Other flags |
|---|---|---|---|---|---|
| `/` | **22.2** | ≤ 14.5 | Process 4.08 · Services 3.56 (measured with 11 services; now 14) · Intro 1.65 · Insights 1.42 · Industries 1.37 · Stats 1.33 · FAQ 1.32 | footer email 29 px | wall captions 8.5 px; before the first scroll: 1,433 KB images + 723 KB video; 7 of 18 videos have no poster |
| `/services` | 15.7 | ≤ 9 | Build 3.64 · Grow 2.54 · Brand 2.48 · Engage 1.97 · Hero 1.38 | — | CTA at 666 px, below the fold; first screen is all text |
| `/services/branding` | 15.6 | ≤ 10.5 | Overview 2.13 · Work 2.02 · Included 1.95 · Reading 1.63 · Hero 1.58 · FAQ 1.45 | — | CTA ends at 691 px, past the fold |
| `/work` | 16.2 | ≤ 11.5 | Project grid 10.83 (22 client + 33 concepts) | service rows 38 px (×10) | 11 px counters |
| `/work/kursii-…` | 12.6 | ≤ 10.5 | Gallery 2.70 · More work 1.45 · Overview 1.42 | credit tags 21 px, "Play reel" 36 px | image in first screen ✓ |
| `/case-studies/xale` | 15.4 | ≤ 11 | Story 4.98 · Proof 2.53 · Inside 2.21 · Hero 1.88 | proof links 20 px, chips 24–26 px | 9-line paragraph before any image |
| `/case-studies/reelsbuddy` | 14.8 | ≤ 11 | Software 3.46 · Story 2.65 · Also inside 1.83 · Hero 1.81 | chips 24–26 px | desktop screenshots unreadable at 355 px |
| `/industries` | 10.1 | ≤ 7 | Grid 4.37 (12 full-width cards) · Engine 1.31 | — | first card starts at 690 px |
| `/blog` | 10.2 | ≤ 7.5 | Latest 5.03 | — | — |
| `/blog/digital-marketing-cost-kerala` | 26.4 | body unchanged | long-form (allowed) · Keep reading 1.59 | TOC rows 32–39 px, heading anchors 15×21, category 32 px | tables scroll with a hint ✓ |
| `/about` | 17.4 | ≤ 11 | Crafts 3.78 · Story 2.29 · Hero 1.79 · Calicut 1.53 · History 1.51 · Steps 1.48 · Principles 1.31 | marquee pause 32 px, "Start with a call" 26 px | CTA at 721 px |
| `/contact` | 9.2 | ≤ 3.5 (was 7.5; redesign 30 Sep) | Hero + form 4.44 | — | **inputs 15 px (iOS zoom)**; WhatsApp button covers the form chips |
| `/digital-marketing-agency-dubai` | 19.1 | ≤ 11.5 | What we run 3.50 · Work 3.21 · Decoded 3.04 · Why 1.74 · Hero 1.69 | "All services" / "All work" 26 px | CTA at 668 px; 11 px caption |
| Footer (every page) | **2.71–2.76** | ≤ 1.4 | — | email 29 px | 6 link lists stacked |

At 360×780 the same pages run 6–22% more screens (the viewport is shorter and text wraps more). At 430×932 they range from 2% more to 11% fewer. The offenders are the same at every width.

### 1.2 What already works (keep it)

- **Layout at every width:** no horizontal overflow at 360, 390 or 430, and no text still hidden after scrolling through. Clipped text appears only in the decorative about-page marquee.
- **Pinned scenes are desktop-only.** `ShowreelScene` and `RailScroller` pin only at 1024 px and up; every route has 0 pin-spacers at 390.
- **Native touch scrolling.** Lenis has `syncTouch` off.
- **Video budget:**
  - at most 1 video playing, and 0 playing offscreen;
  - `preload="none"` + `playsinline` on every video.
- **Header:** it hides after 240 px of scroll-down and comes back on scroll-up. `data-hidden` already drives the sticky bars through `useHeaderHidden`.
- **Menu sheet:**
  - full screen, and the page underneath is locked;
  - every link and button is 44 px or more, with 64 px link rows;
  - "Start a project" + WhatsApp sit in a bottom bar that respects the safe area.
- **WhatsApp button:** appears after 0.6 screen and hides over the footer.
- **Hover:** Tailwind v4 `hover:` only applies on devices that can hover, so nothing stays stuck after a tap. The only hover-revealed elements are decorative arrows, and they're hidden on phones.
- **Home hero:** fits a 390×664 Safari viewport with the H1 and both CTAs inside it (`h-svh` ✓).
- **Articles:**
  - 17 px body at a comfortable line length;
  - "On this page" folds away;
  - tables scroll sideways with a "Swipe sideways" hint;
  - a 2 px reading-progress bar.
- **Layout shift:** CLS is 0 on load and ≤ 0.028 after a full scroll.
- **Image sizes:** `next/image` loads the right width for 3x screens. Chrome's `naturalWidth` is density-corrected, so ignore any "blurry" flags from naïve checks.

### 1.3 Problems, ranked

1. **Length.** Stacked one-column lists turn into 3–5-screen sections: home Process and Services, `/services` pillars, the location template, about Crafts and the case-study stories. The footer is 2.7 screens.
2. **The first screen on inner pages is a wall of text.** The breadcrumb, eyebrow, huge H1, a 6–9-line summary and then the buttons push both the CTA and the first real image under the 664 px fold.
3. **Small tap targets** on detail pages: tags and link chips at 20–26 px, the footer email, and TOC rows (list in §3.4).
4. **Floating layers get in the way.** The WhatsApp button covers the contact form, duplicates the CTA band's WhatsApp link and sits on the ends of article lines.
5. **iOS details:**
   - **Inputs:** 15 px inputs make iOS zoom in when a field is tapped.
   - **Top safe area:** `viewport-fit: cover` + `display: standalone` means the fixed header sits under the status bar when the site is installed to the home screen.
   - **Landscape:** the gutters don't respect the notch.
6. **Weight and stutter on home** (CPU 4× touch scroll):
   - Overall the scroll is smooth: p50 17 ms and p95 33 ms per frame, with 4% of frames over 33 ms.
   - Hitches: the hero (a 85 ms long task), the intro (up to 153 ms), stats (12% of frames over 33 ms) and the CTA/footer area (long tasks up to 386 ms in one run).
   - The profile shows scroll JavaScript at about 1%; native rendering work ("program": style, layout, paint, decode) takes about 20%.
   - Before the first scroll, home also loads 1.43 MB of images and 0.72 MB of video.

---

## 2. North star and principles

**North star:** on a phone, Marketlube should feel like flipping through a great portfolio with the founder on WhatsApp. Every screen shows one idea backed by real work. You move by scrolling and swiping, never by fighting the page, and the next step is always one thumb-tap away.

1. **One screen, one idea.** No section runs past 1.3 screens. Shorten with rails, tabs, list rows and fold-outs; never delete.
2. **Proof before prose.** Every first screen (390×664) shows a real piece of work or a real number, plus the primary action.
3. **Thumb first.** Primary actions sit in the lower two-thirds of the screen or in the floating WhatsApp button. Targets are 44 px, and WhatsApp is always one tap.
4. **Native, not clever.** Native scroll and snapping. No pins, scrub or scroll-jacking below 1024 px. Instant press feedback, nothing that depends on hover.
5. **Chrome steps back while you read.** Floating layers never cover a field you're typing in or the text you're reading. They return when you reach for them (scroll up).
6. **One moving thing per screen.** At most one playing video and one marquee in view; entrances play once and are short.
7. **Same site, smaller screen.** The same content, headings and links as desktop, because Google indexes the mobile version.

---

## 3. Mobile system

### 3.1 Breakpoints and test matrix

- Tailwind defaults (no custom breakpoints in `globals.css`): phones `< 640` · `sm` 640 · `md` 768 · `lg` 1024 (desktop behaviours: pins, scrub, rail arrows, hover effects) · `xl` 1280.
- **Design at 390; verify at 360 and 430.** Judge the first screen at **390×664**, the Safari viewport with its toolbars showing. Check landscape at 844×390 for safe areas.
- Pointer behaviour follows the input device, not the width: `(hover:hover) and (pointer:fine)` (Tailwind `pointer-fine:`) for hover/cursor effects; everything else must work by touch.

### 3.2 Type scale at 390 (from the `globals.css` tokens)

| Token | Clamp now | 360 | 390 | 430 | Phone use | Change |
|---|---|---|---|---|---|---|
| `text-poster` | `clamp(4.5rem, 2rem + 11.11vw, 12rem)` | 72 | 75 | 80 | one-word H1 only ("Services.", "Work", "Blog."), ≤ 11 characters; fits at 360 ✓ | keep |
| `text-display-xl` | `clamp(3.25rem, 1.75rem + 6.667vw, 8rem)` | 52 | 54 | 57 | H1 on detail pages, ≤ 3 lines at 390 | keep |
| `text-display-l` | `clamp(2.5rem, 1.5rem + 4.444vw, 5.5rem)` | 40 | 41 | 43 | section statements | **→ `clamp(2.25rem, 1.04rem + 4.95vw, 5.5rem)`**: 36 at 360/390, 38 at 430, 67 at 1024, 88 at 1440 (desktop unchanged); ≤ 4 lines at 390, otherwise use `text-h2` |
| `text-h2` | `clamp(2rem, 1.5rem + 2.222vw, 3.5rem)` | 32 | 33 | 34 | section H2s, CTA titles | keep |
| `text-h3` | `clamp(1.375rem, 1.25rem + 0.741vw, 2rem)` | 23 | 23 | 23 | card titles in one column | keep |
| `text-h4` | `clamp(1.0625rem, 1.03rem + 0.19vw, 1.25rem)` | 17 | 17 | 17 | list rows, mini-grid titles | keep |
| `text-lead` | `clamp(1.0625rem, 1rem + 0.37vw, 1.3125rem)` | 17 | 17.4 | 17.6 | hero summary, first paragraph | keep |
| body | `1rem` | 16 | 16 | 16 | any paragraph of 2+ lines | minimum 16 |
| small | `0.8125–0.9375rem` | 13–15 | | | card copy 15, meta 13–14 | minimum 13 for sentences |
| `eyebrow` | `0.75rem` | 12 | 12 | 12 | labels | 11 is the absolute minimum, for uppercase labels only (**fix the 8.5 px wall captions**) |
| inputs | — | 16 | 16 | 16 | `input`, `select`, `textarea` | **must be at least 16 px, or iOS zooms on focus** |

Today's distribution at 390: body text is 16 px (35–40% of characters) or 15 px (14–34%), and leads are 17–17.5. Section H2s render at **33, 36 and 41 px**, so one page carries three heading sizes. After the `display-l` change there are two, 33 and 36.

### 3.3 Spacing and section budgets

| Token | 360 | 390 | 430 | Rule |
|---|---|---|---|---|
| `--gutter` | 17 | 17.75 | 18.75 | wrap in `max(var(--gutter), env(safe-area-inset-left/right))` |
| `section-y` | 56 | 57.5 | 59.6 | keep |
| `section-y-tight` | 40 | 41 | 42 | between related blocks (hero → first section, list → its CTA) |
| `--space-head` | 32 | 32 | 32.6 | heading → content |
| rail gap | 10 | 10 | 10 | SwipeRail |
| mini grid | 10 / 20 | | | column / row gap |

**Budgets (390×844):**

- **Inner-page hero:** the CTA pair ends at or above **560 px**, and the first image or colour tile starts at or above **600 px**. Both then fit the 664 fold.
- **Default section:** ≤ **1.3 screens** (1,100 px).
- **Up to 2.0 screens** is allowed for the core index/proof content only: the `/work` grid, the `/blog` list, the `/industries` grid, a case-study gallery, and the contact form block.
- **Exempt:** the article body. It still has to follow the TOC and table rules.
- **Footer:** ≤ 1.4 screens.
- **Page totals:** home ≤ 14.5 · `/services` ≤ 9 · service detail ≤ 10.5 (push 25's final pass, 9 Oct 2026: round 3 measured the software page at 11.58 at 390, ERP 11.29, app and AI 11.05 and CRM 10.85, the growth in "Work that proves it."; with each IT page's proof notes, a sample under its proof and its closing links folded on phones behind one "More proof" row, and every service page's "Pairs well with" behind its own row, the nine IT pages measure 9.41 to 10.34 and branding, the control, 10.08, with every Work section within 1.0 and every FAQ section within 1.3; the software page needs both folds, at 10.60 with the first alone; tablets and desktops measure as before. Push 24b, 11 Oct 2026: 24b-1's question heading took the SaaS explainer page from 10.83 to 10.91; with its price block's two paragraphs folded on phones behind one "What the pack covers" row it measured 10.65, still over from before 24b; with its questions after the sixth folded behind one "More questions" row as well (verify round 2) it measures 10.46, full and reduced motion, and its FAQ section 0.98 (1.17 before); the other five question-heading pages run 9.60 to 10.41; tablets and desktops measure as before) · location ≤ 11.5 · `/industries` ≤ 7 · `/work` ≤ 11.5 · project ≤ 10.5 · case study ≤ 11 (push 24b, 11 Oct 2026: 24b-11's "Read next" row and 24b-4's Calicut credit took VONA from 11.00 to 11.11 and Skymark from 10.93 to 11.11 at 390; with the credits list folded on phones behind one "Credits" row, as the delivered groups above it, the 16 studies measure 8.06 to 13.36, VONA 10.49 and Skymark 10.30, and the four still over are shorter than before 24b: Clarix 11.07, ReelsBuddy 11.19, Zealous Learning 11.41 and Xale 13.36; tablets and desktops measure as before) · about ≤ 11 · `/blog` ≤ 7.5 · contact ≤ 3.5 · `/pricing` ≤ 11.5 (push 25, the inner-page ceiling: 14.13 screens as first built; 11.42 at 390 after round 1 on 9 Oct 2026, with its price tables as one short block per row below `sm`, but stores and apps at 1.43 and CRM and ERP at 1.41; 10.79 after round 2 the same day, every section within the 1.3 default (the largest 1.27), so the price tables need no place in the 2.0 list above. At 360 × 780 it runs 12.24, as other pages run longer there).
- **Documented exception, `/case-studies/xale`** (the Xale platform release, 12 Oct 2026). The page is the one home of the platform story: every other page links `/case-studies/xale#built-on-xale`, so it is the one case study allowed over the 11-screen budget. At 390×844 the live page measures 13.46 screens (13.36 at push 24b, above). The release as first built measured 15.24: the platform chapter and the four short chapters after it added 1,505 px, 1,422 of them in the story section. Three phone-only fixes followed the same day (below `sm`; nothing changes from `sm` up, and everything stays in the HTML): the platform chapter's word tile is left out on phones (245 px in the probe); each short chapter's list of links folds with its copy, behind that card's "Read more" (197 px in the probe; the tallest card of the rail sets its height, and the cards now end closer together, though not level: their first paragraphs run from two lines to eight); and a link label that wraps keeps its arrow after its last word. By arithmetic that is 15.24 less 442 px, about 14.7 screens: **an expectation, to be re-measured on the release build**. Not done: one fold row over the four short chapters (513 px in the probe, 14.34 with the tile off). It would put four of the chapter rail's jump targets, and a swipe rail whose cards each have their own "Read more", behind a second fold. An address that names a chapter of this study opens that chapter's "Read more" (`src/lib/open-on-hash.ts`, mounted by `CaseChapters` for a study with a fixed chapter address), so the link lands on the copy it promises and a plain visit is no taller. **Measured on the release build, 13 Oct 2026: 14.86 screens** (live before the release: 13.48). The short chapters after the platform chapter are six since 13 Oct (two were added for hosting and security, `ch-hosting-security` and `ch-safeguards`); on phones they are still one swipe rail, so the two extra cards add no height. From 1024 px the six sit three-up in two rows; the first row is uneven (the two new cards are about twice as long as "Why Xale"), which is cosmetic and open.

### 3.4 Tap targets and thumb reach

- **Sizes:**
  - every standalone control is **≥ 44×44 px**;
  - list rows are ≥ 48 px and accordion rows ≥ 56 px;
  - an icon can be drawn at 32 px inside a 44 px hit area.
- **Chips and tags that are links** are ≥ 44 px tall. Otherwise render them as a plain list whose rows are 44 px.
- **Links inside a sentence** are exempt (WCAG 2.5.8 inline exception) but keep an underline with `underline-offset-4`.
- **Spacing:** at least 8 px between neighbouring targets.
- **Thumb reach:**
  - Primary actions go in the lower two-thirds of the fold, or in the WhatsApp button.
  - The phone header stays **logo + Menu** only. Top-right is a stretch for the thumb, but that's acceptable: the header returns on any scroll-up, and the sheet puts its actions at the bottom.

**Offenders to fix (from the audit):**

| Where | Now | Owner file | Group |
|---|---|---|---|
| Footer "hello@marketlube.in" | 275×29 | `components/layout/Footer.tsx` | M1 |
| Marquee "Pause scrolling" (about) | 32×32 | `components/ui/Marquee.tsx` | M1 |
| Project credit tags (Retail & E-commerce, Kerala, Branding…) | 21 px tall | `app/work/_components/CaseHero.tsx` (`MetaLinks`) | M4 |
| "Play reel" | 99×36 | `app/work/_components/Reel.tsx` | M4 |
| Case-study proof links (xale.in/…) | 20 px | `components/case-studies/CaseProof.tsx` | M4 |
| Case-study service/market chips | 24–26 px | `components/case-studies/CaseCredits.tsx` | M4 |
| `/work` "The services behind the work" rows | 38 px | `app/work/page.tsx` | M4 |
| Location "All services" / "All work" | 26 px | `components/sections/LocationPage.tsx` | M3 |
| About "Start with a call" | 26 px | `app/about/_components/HowWeWork.tsx` | M5 |
| Article TOC rows · category link · heading anchors | 32–39 · 32 · 15×21 px | `components/blog/{ArticleToc,MobileToc,ArticleHeader,mdx-components}.tsx` | M5 |

### 3.5 Safe areas and viewport units

`layout.tsx` sets `viewportFit: "cover"` and `manifest.ts` sets `display: "standalone"`. So in an installed web app the status bar or Dynamic Island overlaps `top: 0`, and in landscape the notch overlaps the 18 px gutters.

- **Header:** `padding-top: env(safe-area-inset-top)`, bar height `calc(var(--nav-h) + env(safe-area-inset-top))`, and expose it as `--chrome-top` for sticky bars.
- **Containers:** in `container-x` and `container-wide`, use `padding-inline: max(var(--gutter), env(safe-area-inset-left)) max(var(--gutter), env(safe-area-inset-right))`.
- **WhatsApp button:** `bottom: calc(env(safe-area-inset-bottom) + 12px)` and `right: calc(env(safe-area-inset-right) + 16px)`. Today's `max(1rem, inset)` parks it on the home indicator when Safari's toolbar collapses.
- **Menu sheet bottom bar:** already `max(0.875rem, env(safe-area-inset-bottom))` ✓.
- **Units:**
  - In-flow heights use **`svh`** (WorkWall `h-svh` ✓); never `vh` (none in use ✓).
  - Only fixed overlays (the sheet, a lightbox) use **`dvh`**; `dvh` on in-flow content causes reflow while the toolbars animate.
  - Keep `ScrollTrigger.config({ ignoreMobileResize: true })` ✓.

### 3.6 Fixed-element rules

| Layer | z | Behaviour on phones |
|---|---|---|
| Header | 50 | hides after 240 px of scroll-down, returns on scroll-up (✓). `header[data-hidden]` is the **single chrome signal** everything else follows |
| Sticky in-flow bars (work filters, case-study chapter rail, article progress) | 30–55 | stick at `top: var(--chrome-top)` while the header shows, and at `0` when it hides (shared `useHeaderHidden`) |
| WhatsApp button | 40 | rules in §5.7 |
| Menu sheet | 60 | full screen, page locked (✓); page behind gets `inert` |

- At most **two** floating layers on screen at once (header + WhatsApp button, or sticky bar + WhatsApp button).
- Nothing floating may cover a focused field. While an `input`, `textarea` or `select` has focus (keyboard up), hide the WhatsApp button and sticky bars.
- Floating layers animate only transform and opacity, over 150–250 ms.

---

## 4. Touch interaction and motion rules

1. **Press feedback on everything tappable.** `:active` gives scale 0.97 or a background/opacity change within 120 ms. Set `-webkit-tap-highlight-color: transparent` globally (today it's only on 4 modules).
2. **No information behind hover** (✓ today). Pointer-only effects stay behind `pointer-fine:` / `(hover:hover) and (pointer:fine)`.
3. **Native scroll only below 1024 px.** No pins, scrub, scroll-jacking or parallax. Keep the Lenis wheel-only setup (✓).
4. **Horizontal gestures only inside rails.** Rails use `overscroll-behavior-x: contain` (✓). Never nest a vertical scroller inside a rail, and never scroll the page sideways.
5. **Entrances:**
   - They play once, last ≤ 0.5 s, travel ≤ 16 px and stagger ≤ 0.05 s across ≤ 6 children.
   - Below 768, `SplitHeading` masked-line reveals become a plain fade/rise. It's cheaper and never touches LCP text.
6. **One moving thing per screen:**
   - ≤ 1 playing video (✓) and ≤ 1 marquee in view;
   - counters count once, only while in view;
   - no looping ornaments.
7. **Video:**
   - muted + `playsinline` + **poster** + `preload="none"`;
   - plays at ≥ 50% visible and pauses offscreen (✓);
   - under `saveData` or `html[data-perf=lite]`: poster plus a 44 px play button, no autoplay;
   - **every `<video>` gets a poster.** Home has 7 of 18 without one: use a Cloudinary first-frame JPG.
8. **Jumps land below the chrome.** Put `scroll-margin-top: calc(var(--nav-h) + 16px)` on headings and anchor targets (TOC, "Jump to the proof", pillar jumps).
9. **Never disable pinch-zoom** (✓).
10. **Reduced motion shows final states** (✓ global).
11. **Hover timing** (rule 7) still applies to desktop. Phones get `:active` instead.

---

## 5. Global components: add or upgrade

### 5.1 `SwipeRail` (new): `src/components/ui/SwipeRail.tsx`

A server shell plus a tiny client leaf for progress and arrows. It scrolls with zero JavaScript.

- **Markup:**
  - `<section aria-label>` → `<ul>` → one `<li>` per child;
  - the `ul` gets: `flex`, `overflow-x:auto`, `scroll-snap-type:x mandatory`, `scroll-padding-inline:var(--gutter)`, `overscroll-behavior-x:contain`, a hidden scrollbar, and full bleed via `-mx-[var(--gutter)] px-[var(--gutter)]`;
  - each `li` gets `scroll-snap-align:start` and `shrink-0`.
- **Item widths on phones:**
  - `wide` = `calc(100% - 3.5rem)`: one card plus 56 px of the next;
  - `half` = `calc(50% - 1.5rem)`: two cards plus a peek, for reels and minis;
  - `auto`: for chips and logos.
  - **The visible edge of the next item (the peek) is always ≥ 48 px.** Today the home "Selected work" rail shows only 40 px.
- **Progress:** a 2 px track with a thumb sized to visible/total, updated on passive, rAF-throttled `scroll`. Optionally add a `03 / 08` counter in `tnum`. Mark it `aria-hidden`; the list is the accessible structure.
- **Arrows:** 44 px buttons only for `pointer-fine`. On touch, the peek and the progress bar are the cue to swipe.
- **Desktop:** `grid={{ from: "md" | "lg", cols: 2 | 3 | 4 }}` switches to a CSS grid, so desktop layouts don't change.
- **Accessibility:**
  - every item is reachable by Tab;
  - the scroller has `tabIndex={0}` + `aria-label` so it can be scrolled with arrow keys;
  - no autoplay.
- **Adopters:** home Process (new), Reels, Selected work below lg, Industries; services EngageStrip; ServiceWork; case-study module cards; about Crafts and Timeline; location "Work for…"; project "More work".
- **Migration:** the hand-rolled rails (`ReelsStrip`, `WorkRail` below lg, `IndustriesProof`, `RailScroller` below lg, `DriftRow`, the header sheet rail) move over when their owner touches them.

### 5.2 `Disclosure` (new): `src/components/ui/Disclosure.tsx`

Server-rendered, zero JavaScript.

- **Markup and behaviour:**
  - native `<details>/<summary>`, with optional `name` so only one in a group is open at a time;
  - the summary row is ≥ 56 px, with a chevron that turns in 180 ms;
  - the open/close transition uses `::details-content` + `interpolate-size` where supported, and is instant elsewhere.
- **`openFrom="md"`:** closed on phones and rendered open on desktop via `details::details-content{content-visibility:visible}`, with the summary styled as a plain heading. Browsers without support fall back to a working fold-out.
- **SEO:** closed content is still in the HTML, so it's indexed and the FAQ JSON-LD still matches.
- **Adopters:**
  - footer link groups;
  - long feature lists ("What's inside Xale", service "What's included" bodies);
  - the second half of long overview/story copy (a "Read more" row, with the first paragraph visible);
  - location "decoded" copy;
  - the home Process step bullets.

### 5.3 `Segmented` tabs (new, used sparingly): `src/components/ui/Segmented.tsx`

A client leaf, only for places where one group at a time is the point.

- **Markup:** `role="tablist"` with 44 px segments (lime underline, like the header's active link) and arrow-key navigation.
- **Panels:**
  - every panel is server-rendered;
  - inactive ones get `hidden="until-found"`, falling back to `hidden`, so find-in-page and indexing still work.
- **Desktop:** from `lg` up, all panels show and the tablist hides, so desktop is unchanged.
- **Only adopter: the home ServicesBento** (Grow · Brand · Build). Everywhere else, rails and fold-outs keep content visible.

### 5.4 List row and mini grid (patterns, not components)

- **List row** (catalogues): a 96 px square thumbnail of real work or a flat colour block, then the name (`text-h4`), one line of copy (15 px) and tags as one dot-separated line (13 px), **all visible**. About 146 px per item, and the whole row is the link.
- **Mini grid** (indexes): `grid grid-cols-2 gap-x-2.5 gap-y-5`, a square or 4:5 tile with radius ≤ 8 px, then the title (15–17 px) and ≤ 3 lines of 13–14 px copy. The whole tile is the link.
- These live as phone variants of the shared cards: `ServiceCard variant="row"`, `IndustryCard variant="mini"`, `PostCard variant="row"`, `ProjectCard variant="rail"` (owned by M1).

### 5.5 `PageHero` on phones (upgrade)

- **Phone order:** crumbs (compact) → eyebrow → **H1 (+kicker)** → **actions** → **visual strip** → summary. Nothing is removed; desktop is unchanged.
- **Visual strip:** one row of 2–3 tiles (a flat colour word tile + real work), 3:1 overall, **≤ 180 px** tall. It's the v3 word-tile wall in miniature, fed by the existing `visual` prop.
- **Acceptance:** at 390×844 the CTA bottom is ≤ 560 px and the strip top ≤ 600 px on `/services`, `/services/*`, `/industries`, `/about` and `/digital-marketing-agency-*`.

### 5.6 Mobile menu sheet: keep it and polish

It's already right: full screen, page locked, every target ≥ 44 px, actions at the bottom. Polish:

- **Accessibility:**
  - `inert` on `main` + `footer` while it's open, plus `aria-modal`;
  - focus goes back to the Menu button on close;
  - `h-dvh` + `padding-top: env(safe-area-inset-top)`.
- **Add a "Markets" fold-out** (Kerala · Kochi · Dubai · GCC · Riyadh · Qatar). The location pages are the GCC money pages, and today the sheet doesn't list them.
- **Show the current page** (lime underline, like desktop), and keep the entrance ≤ 250 ms.

### 5.7 WhatsApp button (upgrade): `src/components/layout/WhatsAppPill.tsx`

Keep it as it is: 52 px round, flat WhatsApp green, bottom-right, one tap to `wa.me`, appears after 0.6 screen, hides over the footer. Add:

1. **Hidden on `/contact`.** The hero already lists WhatsApp, and today the button sits on the form's service chips.
2. **Hidden while any field has focus** (keyboard up).
3. **Hidden while the CTA band is ≥ 20% visible.** The band has its own WhatsApp link, so there's no need for two buttons side by side.
4. **On `/blog/*`, it follows the header:** it hides on scroll-down and returns on scroll-up, so it never sits on the text being read.
5. **Safe-area offsets** (§3.5).
6. *(P2)* Prefill the message with the page: `wa.me/919061663675?text=Hi Marketlube — I'm on the Branding page…`. This attributes leads without any tracking script.

### 5.8 Sticky bottom CTA: decision, **don't add one**

- **WhatsApp is already one tap away in the thumb zone.** It's the channel Kerala and Gulf buyers actually use.
- **A bar is expensive on a phone.** It costs 64–80 px of a 664 px Safari viewport (~11%) on every screen, sits on top of Safari's own bottom toolbar, and would be a third floating layer.
- **It fights the v3 look.** The work wall, rails and colour blocks need the full height, and a permanent bar reads as template, not editorial.
- **Every page already has actions.** After §5.5 each first screen has one, and every page ends in the CTA band.
- **When to revisit:** after 4 weeks of GA4 data. If fewer than 1% of mobile sessions on service or location pages tap any CTA, A/B test a page-scoped "Book a call" dock on those two templates only.

### 5.9 Footer on phones (upgrade): `src/components/layout/Footer.tsx`

Goal: 2.71 → ≤ 1.4 screens.

- **Order:**
  1. The say-hello block: email as a 44 px row, WhatsApp + Call as two 44 px buttons side by side.
  2. Link groups as `Disclosure` rows: Services (14) · Industries (12) · Markets (6) · Company (6), one open at a time.
  3. Office + both clocks on one row.
  4. The wordmark at ~40% of today's height.
  5. The legal row (44 px links).
- **Every link stays in the HTML** (39 unique internal footer links today; the count must not drop).

### 5.10 CTA band on phones (upgrade): `src/components/sections/CTABand.tsx`

- Keep the cream block and the ink button. Email and WhatsApp rows become ≥ 44 px.
- The 3-tile work wall becomes one 3:1 row. The reel shows its poster first and plays only at ≥ 50% visible; it stays on the poster under lite or saveData.

---

## 6. Page by page, section by section

P0 = ship first: defects and the biggest length wins on money pages. P1 = this week. P2 = polish. Screens are at 390×844.

### Home `/`: 22.2 → ≤ 14.5 screens (M2)

| # | Section (files) | Now | Target on phones | P |
|---|---|---|---|---|
| 1 | Hero `WorkWall` (`home/WorkWall.tsx`, `home/wall/*`) | 1.0; H1 + CTAs inside the 664 fold ✓; tile captions 8.5 px; 1.43 MB images + 0.72 MB video before the first scroll | Captions ≥ 11 px, or hide them below 640 (they're decorative; keep `alt`). Check that tile `sizes` match the real tile width (≈ 30vw on phones) to hit ≤ 900 KB. The hero reel starts after first idle, poster first (≤ 400 KB of video before the scroll) | P1 |
| 2 | Intro (`HomeIntro.tsx`, `ClientMarquee.tsx`) | 1.65; 153 ms long task at 4× CPU | ≤ 1.3: logo marquee (44 px pause), manifesto H2, answer paragraph **visible**, facts (HQ/Since/Markets/Delivered) as a 2×2 mini grid, `section-y-tight` inside | P1 |
| 3 | Services (`ServicesBento.tsx`, `home/services/*`) | 3.56 with 11 services; now 14 | ≤ 1.6: `Segmented` Grow · Brand · Build; each panel is the pillar colour word + today's 2-column square tiles; "All 14 services →". Desktop unchanged | **P0** |
| 4 | Showreel (`ShowreelScene.tsx`) | 1.05 | first tab of the video block on phones (`VideoPair.tsx`: Showreel · Reels · AI films, opens on Reels; 1 Oct follow-up), 0 screens until opened; 4:5 reel and poster kept | done |
| 5 | Reels (`ReelsStrip.tsx`) | 0.87, peek 185 ✓ | keep; add SwipeRail progress | P2 |
| 6 | Selected work (`WorkRail.tsx` below lg) | 0.85, peek 40 px, arrows visible on touch | peek ≥ 56 (`calc(100% - 3.5rem)`), progress bar, arrows `pointer-fine` only | P2 |
| 7 | Stats (`StatsPresence.tsx`) | 1.33; 12% of frames > 33 ms | ≤ 1.0: 2×2 stat tiles + one photo; clocks and counters run once, only in view | P1 |
| 8 | Process (`home/process/*`) | **4.08**, the longest on the page | ≤ 1.2: `SwipeRail` of 5 step cards (4:3 photo, "Week n" colour tag, title, 2-line summary, bullets in a `Disclosure`) + `1 / 5` counter. Desktop story unchanged | **P0** |
| 9 | Industries + quote (`IndustriesProof.tsx`) | 1.37 | ≤ 1.1: keep the rail; quote ≤ 5 lines + role; arrows `pointer-fine` only | P2 |
| 10 | Insights (`LatestInsights.tsx`) | 1.42 | ≤ 1.0: featured card + 2 list rows (72 px thumbs) | P1 |
| 11 | FAQ (`HomeFaq.tsx`) | 1.32 | ≤ 1.0: the WhatsApp card becomes one 56 px row; keep the accordion | P2 |
| 12 | CTA band + footer | 0.93 + 2.71 | §5.9–5.10 (M1) | **P0** (footer) |

### `/services`: 15.7 → ≤ 9 (M3; hero component by M1)

| # | Section | Now | Target | P |
|---|---|---|---|---|
| 1 | `PageHero` | 1.38; CTA at 666 px, first screen all text | §5.5 order + visual strip (grow/brand/build word tiles + one real image) | P1 |
| 2 | `PillarIndex` | 3 anchor rows | one 3-segment jump row (44 px), sticky at `--chrome-top` while inside the pillars | P2 |
| 3–5 | `PillarSection` ×3 | 2.54 + 2.48 + 3.64 = **8.66** | ≤ 4.5 total: the pillar word as a **3:1 colour band** (not a square), then services as **list rows** (thumb + name + line + tags, all visible) | **P0** |
| 6 | `EngageStrip` (Project / Retainer / Sprint) | 1.97 | ≤ 1.0: `SwipeRail` `wide`; "Usually for" links ≥ 44 px | P1 |

### `/services/[slug]` (template; measured on branding): 15.6 → ≤ 10.5 (M3)

| # | Section | Now | Target | P |
|---|---|---|---|---|
| 1 | `PageHero` + `HeroWall` | 1.58; CTA ends at 691 px | §5.5; the 2×2 mosaic becomes a 3-tile strip ≤ 180 px | P1 |
| 2 | `ServiceOverview` | 2.13 | ≤ 1.3: statement + first paragraph, the rest in "Read more"; the "What we hold ourselves to" card as 3 inline stats; tools as one line | P1 |
| 3 | `Included` | 1.95 | ≤ 1.2: the 6 items as `Disclosure` rows (title visible) + one 3-image strip | P1 |
| 4 | `ProcessBand` | 1.16 | keep | – |
| 5 | `ServiceWork` | 2.02 | ≤ 1.0: `SwipeRail` of project cards; case-study and industry links as 44 px rows (push 25 final pass: proof notes, a sample under the proof and the closing links in one "More proof" fold on phones) | P1 |
| 6 | Reading list (`services/[slug]/page.tsx`) | 1.63 | ≤ 0.9: `PostCard variant="row"` ×3 | P1 |
| 7 | `ServiceFaq` + "Pairs well with" | 1.45 | ≤ 1.2: pairs-well as a mini grid (push 25 final pass: a phone-only fold instead, Disclosure openFrom="sm"; the IT pages' FAQ sections 0.91 to 1.28 at 390, and three are over this row's 1.2 target, within the 1.3 default: web 1.28, AI 1.22 and software 1.21; push 24b: the SaaS explainer page's questions after the sixth fold behind one "More questions" row on phones, FAQ `phoneFoldAfter`, its section 1.17 to 0.98) | P2 |

### `/industries`: 10.1 → ≤ 7 (M3)

| # | Section | Now | Target | P |
|---|---|---|---|---|
| 1 | `PageHero` | 0.69; first card at 690 px | §5.5 | P1 |
| 2 | Industry grid (`industries/page.tsx` + `IndustryCard`) | 4.37 (12 full-width cards) | ≤ 2.2: `IndustryCard variant="mini"` in 2 columns (colour block or real image, name, one line, project count as text) | P1 |
| 3 | `HubApproach` | 1.31 | ≤ 1.2: principles as 2×2 or fold-out rows | P2 |

### Location template, `/digital-marketing-agency-dubai` (and Kerala, Kochi, GCC, Riyadh, Qatar): 19.1 → ≤ 11.5 (M3)

| # | Section (`LocationPage.tsx`, `places/*`) | Now | Target | P |
|---|---|---|---|---|
| 1 | Hero + photo mosaic | 1.69; CTA at 668 px | §5.5; the mosaic becomes a 3-tile strip (photo · live clock tile · languages tile) | P1 |
| 2 | "Dubai, decoded." | 3.04 | ≤ 1.6: first 2 paragraphs visible, the rest in "Read the full Dubai brief" (`Disclosure`); the Ramadan/DSF card stays visible | **P0** |
| 3 | "Why Dubai brands pick us." | 1.74 | ≤ 1.2: reasons as fold-out rows, titles visible | P1 |
| 4 | "What we run in Dubai." (`OwnNumbers` + services) | 3.50 | ≤ 1.6: stats 2×2 (keep), services as list rows; "All services" becomes a 44 px row | **P0** |
| 5 | "Work for Dubai brands." | 3.21 | ≤ 1.1: `SwipeRail` of project cards, the ZAJEL "in progress" card first (still labelled in progress); "All work" 44 px | **P0** |
| 6 | FAQ · "Same team. Other shores." | 1.05 · 1.11 | keep | – |

### `/work`: 16.2 → ≤ 11.5 (M4)

| # | Section | Now | Target | P |
|---|---|---|---|---|
| 1 | `WorkHero` | 0.7 ✓ | keep | – |
| 2 | `FilterBar` (sticky chips, 44 px ✓) | sticks at 64 px | stick at `--chrome-top` (0 when the header hides); verify | P2 |
| 3 | `WorkExplorer` grid | 10.83 | ≤ 7: all 22 client projects shown; **Concept lab (33) folded behind one 56 px "Show 33 concepts" row** on phones (links stay in the HTML; the pages are noindex and labelled "Concept"); "Deep dives" as a `SwipeRail` | P1 |
| 4 | "The services behind the work" (`work/page.tsx`) | rows 38 px | rows ≥ 48 px | **P0** (targets) |

### `/work/[slug]` (template; measured on Kursii): 12.6 → ≤ 10.5 (M4)

| # | Section | Now | Target | P |
|---|---|---|---|---|
| 1 | `CaseHero` + `MetaLinks` | 0.79 ✓ (image in the first screen); credit tags 21 px | tags become 44 px chips | **P0** (targets) |
| 2 | Overview (brief + credits) | 1.42 | ≤ 1.2: credits as a 2-column table | P2 |
| 3 | `CaseGallery` | 2.70 | ≤ 2.0 (allowed, it's the proof): small frames 2-up, hero frames full width; "Play reel" ≥ 44 px | P1 |
| 4 | More work (`ProjectGrid`) | 1.45 | ≤ 0.9: `SwipeRail` of `ProjectCard variant="rail"` | P1 |

### `/case-studies/[slug]` (template; measured on Xale and ReelsBuddy): 15.4 / 14.8 → ≤ 11 (M4)

| # | Section (`components/case-studies/*`) | Now | Target | P |
|---|---|---|---|---|
| 1 | `CaseHero` | 1.88 / 1.81; a 9-line paragraph before any image; links at 647–745 px | phone order: H1 → 2-line dek → product image → links → full intro paragraph (moved, not cut) | P1 |
| 2 | `CaseChapters` (story) | **4.98** / 2.65 | ≤ 3.5 with a **sticky chapter chip rail** (Story · Search · AI answers · Proof · Inside) at `--chrome-top`; long bullet lists in `Disclosure` | P1 |
| 3 | `CaseTools` (ReelsBuddy "software behind 5,408 leads") | 3.46 | ≤ 1.3: `SwipeRail` of the colour module cards. Desktop screenshots are crop-to-detail on phones + tap-to-zoom (a `dvh` lightbox) | P1 |
| 4 | `CaseProof` ("Found for the exact searches…") | 2.53 | ≤ 1.5: ranking rows as mini tiles (rank · query · source/date); links ≥ 44 px | P1 (targets **P0**) |
| 5 | `CasePresence` / `CaseCredits` ("What's inside", services, markets) | 2.21 / 1.83 | ≤ 1.2: feature groups as `Disclosure` (Pipeline · Leads & conversations · Control & reporting…); chips ≥ 44 px (push 24b: the credits list folds behind one "Credits" row, open from md) | P1 (targets **P0**) |

### `/about`: 17.4 → ≤ 11 (M5)

| # | Section (`about/_components/*`) | Now | Target | P |
|---|---|---|---|---|
| 1 | `PageHero` + `WorkStrip` marquee | 1.79; CTA at 721 px; pause 32 px | §5.5; pause button 44 px (M1 `Marquee`) | P1 |
| 2 | `Story` | 2.29 | ≤ 1.3: rule card + first paragraph; the rest in "Read more" | P1 |
| 3 | `Values` | 1.31 | ≤ 1.2: fold-out rows | P2 |
| 4 | `Timeline` | 1.51 | ≤ 1.1: `SwipeRail` of years (2022 → 2026) | P2 |
| 5 | `Crew` ("Five crafts. One team.") | **3.78** | ≤ 1.2: `SwipeRail` (4:5 image + craft + one line) | P1 |
| 6 | `HowWeWork` | 1.48 | ≤ 1.1: steps as fold-out rows; "Start with a call" ≥ 44 px | P1 |
| 7 | `Studio` ("Built in Calicut.") | 1.53 | ≤ 1.2: 16:9 photo, then clock + markets in 2 columns; buttons ≥ 44 px | P2 |

### `/contact`: 9.2 → ≤ 3.5 (M5, then the "Pick, then talk" redesign, 30 Sep 2026)

The redesign (docs/progress/contact-redesign-spec.md) cut the page to about 3.3 screens at 390, footer included, so the budget moved from 7.5 to 3.5.

| # | Section | Now | Target | P |
|---|---|---|---|---|
| 1 | Hero + direct-line pills + brief (need blocks and the cream tile) | about 1.5 screens | Inputs **16 px**. WhatsApp/Call/Email pills in the first screen. WhatsApp button hidden (M1). The first row of need blocks ends above 664 px. Blocks ≥ 112 px, fields 48 px, Send 52 px. Enter in Name and WhatsApp moves on, Enter in Email ("send") sends | **P0** |
| 2 | `NextSteps` (compact strip) | about 0.4 | keep | – |

### `/blog`: 10.2 → ≤ 7.5 (M5)

| # | Section | Now | Target | P |
|---|---|---|---|---|
| 1 | Hero · featured · category chips | 0.64 · 0.88 · ✓ | keep | – |
| 2 | `PostGrid` "Latest" | 5.03 | ≤ 3.5: first post as a card, the rest as `PostCard variant="row"` | P1 |

### `/blog/[slug]` (article): body unchanged (M5)

| # | Section | Now | Target | P |
|---|---|---|---|---|
| 1 | `ArticleHeader` | ✓; category link 32 px | ≥ 44 px | P1 |
| 2 | `MobileToc` | ✓ folded; rows 32–39 px | rows ≥ 44 px; jumps respect `scroll-margin-top` | P1 |
| 3 | Body (`mdx-components.tsx`) | ✓ 17 px; tables scroll with a hint; heading anchors 15×21 | tables: sticky first column + right-edge fade; heading anchor icons hidden on `pointer-coarse` | P1 |
| 4 | Keep reading | 1.59 | ≤ 1.0: list rows | P2 |
| – | WhatsApp button | sits on line ends | follows the header on articles (M1) | P1 |

---

## 7. Mobile performance budgets

| Metric (phones) | Budget | Baseline (dev, 390 at 3x) |
|---|---|---|
| LCP p75 (field) · INP p75 | ≤ 2.5 s · ≤ 200 ms | measure on production |
| Lighthouse mobile on the Vercel preview | LCP ≤ 3.0 s, TBT ≤ 200 ms, CLS ≤ 0.05 | — |
| CLS after a full scroll | ≤ 0.05 | 0 – 0.028 ✓ |
| Long tasks while scrolling (CPU 4×) | none > 100 ms in any section | home intro 153 ms; up to 386 ms near the CTA/footer |
| Frames > 33 ms while scrolling (CPU 4×) | ≤ 5% per section | stats 12% · intro 9% · footer 9% · hero 8% |
| Images before the first scroll | home ≤ 900 KB · inner ≤ 400 KB | home 1,433 KB · inner 62–494 KB |
| Video before the first scroll | home ≤ 400 KB · elsewhere 0 | home 723 KB |
| Video over a full scroll | home ≤ 3.5 MB · inner ≤ 1.5 MB | home 4.9 MB · Dubai 1.36 MB · about 1.15 MB |
| Playing videos · offscreen | ≤ 1 · 0 | 1 · 0 ✓ |
| Videos without a poster | 0 | home 7 of 18 |
| Fonts | 4 Poppins weights, ≤ 80 KB | 32–77 KB ✓ |
| Initial JS (production, gzip) | home ≤ 220 KB · inner ≤ 160 KB | measure on the preview (dev ships ~1.1 MB unminified) |

**Where the stutter comes from:** native rendering work (style, layout, paint, image decode), not scroll JavaScript (the profile shows JS at about 1%). The fixes, in order:

1. Right-size `sizes` so fewer, smaller images decode at once.
2. No `backdrop-filter` or blur on phones (glass becomes solid).
3. Pause marquees offscreen.
4. Poster-first video.
5. Add `content-visibility: auto` + `contain-intrinsic-size` on the footer and other heavy below-fold blocks. It's safe because nothing pins on phones.

---

## 8. SEO parity guardrails (fold, never delete)

1. **One DOM for all breakpoints.** No `hidden md:block` copies of whole sections; lay out the same nodes differently instead.
2. **Everything desktop has, phones have.** Every word, heading and link is in the phone HTML. Content is folded away with `<details>` (closed content stays in the HTML) or `hidden="until-found"`, and rails keep every item in the list.
3. **Nothing behind JavaScript.** Nothing is fetched on tap. "Show all" and "Read more" reveal nodes that were server-rendered.
4. **Headings:** exactly one H1 (✓ on all 13 routes today). Heading order and H2 wording don't change.
5. **The internal link graph stays:** services ↔ projects ↔ industries ↔ posts ↔ locations. Counts must not drop.
6. **JSON-LD** (FAQPage, BreadcrumbList, Service/ProfessionalService) stays as it is and keeps matching visible text, including folded text.
7. **Images:** same `alt`; `sizes` tuned to real phone widths; lazy-load below the fold; the LCP image is never lazy.
8. **No copy edits in this plan.** Shortening any text is the founder's call.

**Baseline** (server HTML, `main` + footer, 2026-09-29). After every group: words ≥ baseline −1%, links in `main` ≥ baseline, footer links = 39, H1 = 1, H2 ≥ baseline.

| Route | words | links (main) | H2 | `<details>` |
|---|---|---|---|---|
| `/` | 2,144 | 59 | 11 | 6 |
| `/services` | 806 | 16 | 5 | 0 |
| `/services/branding` | 975 | 19 | 7 | 6 |
| `/work` | 459 | 30 | 1 | 0 |
| `/case-studies/xale` | 1,071 | 11 | 7 | 0 |
| `/case-studies/reelsbuddy` | 922 | 14 | 7 | 0 |
| `/industries` | 495 | 14 | 3 | 0 |
| `/blog` | 561 | 24 | 3 | 0 |
| `/blog/digital-marketing-cost-kerala` | 2,954 | 14 | 12 | 1 |
| `/about` | 1,206 | 15 | 6 | 0 |
| `/contact` | 440 | 10 | 3 | 0 |
| `/digital-marketing-agency-dubai` | 1,445 | 26 | 7 | 5 |

---

## 9. Implementation split

Six agents with **disjoint file ownership**. Nobody touches `src/components/art/mock/*` (r1:work rewrite) or `src/content/*` (copy and data belong to the founder; send patches instead). Each group writes progress to `docs/progress/mobile-<group>.md` and reports patches for any file it doesn't own.

| Agent | Owns (exclusive) | Depends on |
|---|---|---|
| **M1 · Foundation & chrome** | `src/app/globals.css`, `src/app/layout.tsx`, `src/components/ui/**` (+ new `SwipeRail`, `Disclosure`, `Segmented`), `src/components/motion/**`, `src/components/layout/**` (+ a shared `useHeaderHidden.ts`), `src/components/cards/**`, `src/components/sections/{PageHero,CTABand}.tsx` | — |
| **M2 · Home** | `src/app/page.tsx`, `src/components/home/**` | M1 phase A |
| **M3 · Services, industries & locations** | `src/app/services/**`, `src/app/industries/**`, `src/app/digital-marketing-agency-*/**`, `src/components/sections/LocationPage.tsx`, `src/components/sections/places/**` | M1 phase A |
| **M4 · Work & case studies** | `src/app/work/**`, `src/app/case-studies/**`, `src/components/case-studies/**` | M1 phase A |
| **M5 · About, contact & blog** | `src/app/about/**`, `src/app/contact/**`, `src/app/blog/**`, `src/components/blog/**` | M1 phase A |
| **M6 · Mobile QA gate** | `scripts/mobile-audit.mjs` (new, a port of the r2 audit), `docs/progress/mobile-qa.md`; no `src` | each group's hand-off |

**Order:**

1. **M1 phase A (~1 h):**
   - tokens: `display-l`, safe-area gutters, tap highlight, `:active`, and a global rule that keeps inputs at 16 px on `(pointer:coarse)`;
   - `SwipeRail`, `Disclosure`, `Segmented`, with the props documented in each file header;
   - card variants: `row`, `mini`, `rail`;
   - `layout/useHeaderHidden.ts`;
   - then post the API in `docs/progress/mobile-m1.md`.
2. **M2–M5 in parallel.** They can start on pure layout work before phase A lands. M4 switches `work/_components/useHeaderHidden` to the shared hook and deletes its copy.
3. **M1 phase B, in parallel with step 2:** footer, WhatsApp button, header/sheet polish, `PageHero` phone order, CTA band, the marquee pause button, `SplitHeading` → fade below 768, and `InViewVideo` poster/lite behaviour.
4. **M6** checks each hand-off, then does a final sweep at 360/390/430 plus the founder's phone check (below).

**Acceptance checks** (M6 runs them; the owning group fixes what fails):

- **M1:**
  - `text-display-l` = 36 px at 390 and 88 px at 1440.
  - Inputs are ≥ 16 px on touch.
  - Footer ≤ 1.4 screens on every page, with 39 footer links still in the HTML.
  - WhatsApp button: absent on `/contact`, absent while a field has focus, absent while the CTA band is ≥ 20% visible, follows the header on `/blog/*`, with safe-area offsets.
  - Sheet: `inert` background, focus returns on close, Markets fold-out present.
  - `PageHero`: CTA bottom ≤ 560 px on the 5 routes in §5.5.
  - Footer email and marquee pause ≥ 44 px.
  - Reduced motion shows final states.
  - `tsc` is clean for owned files.
- **M2:**
  - Home ≤ 14.5 screens; no section > 1.3 except Services ≤ 1.6.
  - Before the first scroll: images ≤ 900 KB and video ≤ 400 KB.
  - 0 videos without a poster, and 0 text under 11 px.
  - CPU 4×: no long task > 100 ms in the hero, intro or stats.
  - Parity: 14 service links, the industry links and every FAQ question are still in the HTML; words ≥ 2,122.
- **M3:**
  - Page lengths: `/services` ≤ 9; `/services/branding` ≤ 10.5 (spot-check 3 more services); `/industries` ≤ 7; Dubai ≤ 11.5 (spot-check GCC and Kerala).
  - 0 targets under 44 px in owned files.
  - Parity meets the §8 baseline.
- **M4:**
  - Page lengths: `/work` ≤ 11.5; Kursii ≤ 10.5; Xale and ReelsBuddy ≤ 11.
  - 0 targets under 44 px (credits, chips, proof links, Play reel, service rows).
  - The filter bar and chapter rail sit at 0 when the header hides.
  - Parity holds.
- **M5:**
  - Page lengths: `/about` ≤ 11; `/contact` ≤ 3.5; `/blog` ≤ 7.5.
  - Contact: 16 px inputs, and the WhatsApp button never overlaps the form.
  - Article: TOC rows ≥ 44 px, heading anchors hidden on touch, tables with a sticky first column.
  - Parity holds.
- **M6:**
  - No horizontal overflow at 360/390/430.
  - No section over budget (§3.3).
  - No new console errors.
  - Lighthouse mobile budgets met on the preview (§7).
  - A short report with before/after numbers against §1.1.

**Founder phone check (5 minutes, on an iPhone):**

1. Scroll home to the bottom.
2. Open the menu and expand Services.
3. Tap the WhatsApp button.
4. On `/contact`, tap the name field: the page must not zoom.
5. Rotate a case study to landscape: nothing under the notch.
6. "Add to Home Screen", then open it: the logo is not under the status bar.

---

## 10. Evidence and re-running the audit

- **Scripts** (session scratchpad, `pw/`):
  - `mobile-audit.js` gives per-route JSON: sections, tap targets, text size/clipping/offscreen, rails, sticky/fixed, forms, images, video, network KB, LCP/CLS.
  - `mobile-probe.js` checks the WhatsApp button, the menu sheet and the 390×664 hero.
  - `mobile-jank.js` runs the CPU 4× touch scroll with per-section frames and long tasks.
  - `mobile-prof.js` takes the CPU profile.
  - M6 ports `mobile-audit.js` to `scripts/mobile-audit.mjs`.
- **Evidence** (scratchpad `r2/mobile/`): 213 viewport slices, 13 contact sheets, the menu and 664-px hero shots, `audit-{360,390,430}.jsonl`, `jank_.json`, `seo-baseline.json`.

---

## 11. Founder questions (with recommendations)

1. **Sticky "Start a project" bar at the bottom of phones?** Recommendation: **no.** Keep the one-tap WhatsApp button and make it smarter: off on contact, off while typing, off over the CTA band and footer, and it steps aside while you read an article. Revisit with 4 weeks of GA4 data.
2. **Home on phones: Grow/Brand/Build tabs for services and a swipe rail for the five process steps, desktop unchanged?** Together these take home from 22 to about 14 screens. Recommendation: **yes.**
3. **Inner-page heroes on phones: buttons right under the headline, then a thin strip of real work, then the summary (nothing removed)?** Recommendation: **yes.** Today the buttons sit just below what Safari shows.
4. **Footer on phones: link groups become tap-to-open rows (the links stay for Google) and the big wordmark shrinks?** 2.7 → about 1.3 screens. Recommendation: **yes.**
5. **/work on phones: show all 22 client projects and fold the 33 concept projects under one "Concept lab" row?** Recommendation: **yes.** They're clearly labelled concepts and already noindex.
