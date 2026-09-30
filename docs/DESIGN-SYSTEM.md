# Design System — "Blue in Motion" / iOS-minimal

Direction: **Linear/Vercel restraint, not Awwwards maximalism.** Monochrome foundation, one blue doing all the work, spring physics everywhere a thing moves. Load fast, get out of the way — which *is* the iOS brief.

## 1. Color

Marketlube's electric blue stays the brand anchor. Neutrals are **blue-tinted** (hue ~228, 2–6% saturation) — never pure gray — so the blue feels continuous with the page (Stripe/Linear craft detail).

```css
:root {
  /* Brand blue scale */
  --blue-950: #020433;
  --blue-900: #0A1173;
  --blue-800: #0C16A6;
  --blue-700: #0A18D4;
  --blue-600: #0F2BFF;   /* PRIMARY — electric, AA on white for large text/UI */
  --blue-500: #3D55FF;   /* links, hover */
  --blue-400: #6E82FF;
  --blue-300: #9FADFF;
  --blue-200: #C7CFFF;
  --blue-100: #E4E8FF;
  --blue-50:  #F3F5FF;

  /* Blue-tinted neutrals (hue 228) */
  --ink-950: #0B0D17;    /* near-black text */
  --ink-700: #3E4154;    /* secondary text */
  --ink-500: #6E7186;    /* muted text */
  --ink-300: #B4B7C9;    /* borders strong */
  --ink-200: #D8DAE6;    /* borders */
  --ink-100: #EEEFF5;    /* subtle fills */
  --ink-50:  #F7F8FB;    /* section alt background */
  --paper:   #FFFFFF;

  /* Semantic */
  --success: #1DB954;  --warn: #FF9F0A;  --error: #FF3B30;  /* iOS system-ish */
}
```

Usage rules:
- **Light-first.** Dark (`--ink-950` bg) reserved for the results strip / stat bands — makes the count-up numbers in blue glow.
- **Blue ≤ 5–10% of any viewport.** Blue is the *reward*: hover states, focus rings, the growing underline, count-up numbers, scroll progress, active tab pill, CTA buttons. Resting state is neutral.
- Body text `--ink-950` on `--paper`; never blue body text.
- One gradient-text moment per page max (`background-clip: text`, blue→#5AC8FA cyan) — hero keyword only.

## 2. Typography

- **Geist Variable** (self-hosted via `next/font`, `display: swap`) — SF Pro-adjacent, reads "2026 minimal". **Geist Mono** for metrics, labels, and the numbered index.
- Weights **400 / 500 / 600 only**. Restraint = premium (Obys uses one weight for the whole site).
- Display headings: `letter-spacing: -0.02em`→`-0.04em` (SF Display tightening). `tabular-nums` on ALL animated numbers (no layout jitter during count-up).
- Scale (fluid via clamp): display 56–96px / h1 40–64px / h2 32–44px / h3 24–28px / body 16–18px / caption 13–14px, line-height 1.1 display → 1.6 body.

## 3. Shape, surface, depth

- Radius: 12px (inputs/chips) · 16px (cards) · 24px (sheets/hero cards) · full (pills). Progressive enhancement: `corner-shape: squircle` where supported.
- **Frosted surfaces — max 2 per view** (GPU cost): top nav & mobile bottom bar only. `backdrop-filter: blur(20px) saturate(180%); background: rgba(255,255,255,0.72)` + `@supports not (backdrop-filter: blur(1px))` solid fallback.
- Shadows: hairline border (`--ink-200`) + soft ambient shadow `0 1px 2px rgb(11 13 23 / 4%), 0 8px 24px rgb(11 13 23 / 6%)`. No heavy drop shadows.

## 4. Motion tokens (the iOS feel)

```ts
// src/lib/motion.ts — single source of truth
export const spring = {
  snappy:  { type: "spring", stiffness: 400, damping: 30 },           // taps, toggles, tab switches
  default: { type: "spring", stiffness: 260, damping: 24, mass: 1 },  // ≈ Apple's SwiftUI default — cards, reveals
  gentle:  { type: "spring", stiffness: 170, damping: 26 },           // nav, layout shifts (no bounce)
} as const;
export const ease = {
  out:   [0.22, 1, 0.36, 1],    // hero reveals, 0.5–0.7s
  sheet: [0.32, 0.72, 0, 1],    // iOS drawer curve, ~0.5s
};
```

Hard rules (from Apple WWDC "Fluid Interfaces" + 2026 research):
- **Springs, not durations, for anything interactive** — Motion springs are interruptible and inherit gesture velocity; that's the single biggest "feels like iOS" factor.
- Animate **transform + opacity only**. Never width/height/padding/top. Clear `will-change` after animations end.
- UI feedback < 300ms; content entrances 300–500ms; `whileTap={{ scale: 0.97 }}`, `whileHover={{ scale: 1.02 }}` — scale+opacity is the whole iOS grammar.
- Entrances: `initial={{ opacity: 0, y: 12, scale: 0.98 }}` → identity, `viewport={{ once: true, margin: "-15%" }}`. **Once only** — re-animating on scroll-up is gimmicky.
- `useReducedMotion()` gates every transform (fades may stay, movement stops). Non-negotiable, WCAG 2.3.3.
- Bundle: `LazyMotion` + `domAnimation` + `m.` components (~4.6–15KB, not 34KB). Motion components are **leaf client components** under server-rendered pages. Hero LCP element animates with **pure CSS** — Motion never blocks first paint.

### Approved pattern library (build these primitives once)

Phase 0 primitives: `FadeIn`, `Stagger`, `CountUp`, `MaskReveal`, `LogoMarquee`, `ScrollProgress`, `GlowField`, TabBar indicator. Phase 1 (built with the pages that use them): `StickyCaseGallery`, `CardMorph`, `HoverGlow`.

| Primitive | Spec |
|---|---|
| `FadeIn` | Standard entrance: `opacity 0→1, y 12→0, scale 0.98→1`, spring.default, `whileInView` once |
| `Stagger` | Wrapper orchestrating `FadeIn` children at 60–90ms intervals |
| `MaskReveal` | Per-line hero text: `overflow:hidden` wrapper, line slides `y:110%→0`, stagger 60–90ms, spring.default. Per-word OK; per-character is dated |
| `CountUp` | Metrics: 1.2s circOut, `whileInView` once, tabular-nums, blue color; reduced-motion renders final number |
| `LogoMarquee` | Single row, 40s CSS `translateX` loop (duplicated track), grayscale logos → color on hover, pause on hover, stops under reduced-motion |
| `StickyCaseGallery` | `position: sticky` media panel + scrolling text, scroll-linked via `useScroll`/`useTransform` (motion values, zero re-renders) |
| `ScrollProgress` | 2px top bar, blue, `scaleX` from `useScroll` |
| `TabBar` indicator | Shared `layoutId` pill, spring.snappy |
| `CardMorph` | View Transition: work card image → case-study hero image (the 2026 "premium" page transition) |
| `GlowField` | Hero gradient mesh: 3–4 blurred radial-gradient blue blobs (`filter: blur(80px)` on parent), drifting via transform keyframes 18–30s staggered. Never animate blur radius. Pause when offscreen |
| `HoverGlow` | Card hover: masked rotating conic-gradient blue border (`@property --angle`) |

**Banned (dated / hostile):** custom cursors, scroll-jacking (incl. the current site's auto-jump hero — remove), smooth-scroll libraries (iOS feel = native scroll), long preloaders (current site's 3s lock — remove), heavy parallax, per-letter scrambles, glassmorphism-on-everything, autoplay background video with sound.

## 5. Layout & responsive strategy

- 12-col grid, max-width 1200px content / 1440px full-bleed, 24px gutters mobile / 40px desktop. Generous whitespace does more "Apple" work than any font choice.
- **Desktop nav:** frosted top bar, ≤6 items — Phase 1: Work · Services · Results · About (+ Blog at Phase 4) + `Contact` as filled-blue pill CTA. Underline grows in blue on hover/active.
- **Mobile nav = native app:**
  - **Bottom tab bar**, 5 tabs — **Phase 1: Home · Work · Services · Results · Contact**; at Phase 4 Blog replaces Results in slot 4 (Results stays reachable via footer + home stat band). Frosted blur, hairline top border, `padding-bottom: env(safe-area-inset-bottom)`, 49pt row height (iOS standard), SF-Symbols-style stroke icons, active tab = blue icon + label with shared-layoutId pill sliding on spring.snappy. Hidden on scroll-down / returns on scroll-up (gentle spring), always visible at page top/bottom.
  - **Mobile top bar**: slim logo row + "menu" button opening an `ease.sheet` overflow sheet containing everything not in the tabs: About, Results/Blog (whichever isn't a tab), Locations, Privacy/Terms, socials, WhatsApp. Nothing is unreachable on mobile.
  - **iOS Large Title pattern** on section pages: big bold page title in content that collapses into the sticky header as you scroll (opacity/scale crossfade tied to `useScroll`).
  - Sheets (mobile filters, menu overflow): slide up with `ease.sheet` 0.5s, grabber handle, backdrop dim.
  - `viewport-fit=cover`, PWA manifest + icons → installable (Phase 3 nice-to-have).
- Touch targets ≥ 44×44pt. Hover-only affordances always have visible mobile equivalents.

## 6. Hero spec — rotating questions (SEO-safe)

Structure (server-rendered order):
```html
<section>                       <!-- GlowField behind: blue mesh, CSS-only -->
  <p aria-hidden="true">        <!-- ROTATING LAYER (client island) -->
    "Not sure how to grow your brand?"
  </p>
  <h1>Result-oriented marketing for brands across India & the Gulf.</h1>  <!-- STATIC, crawlable, the LCP element -->
  <p>Marketing, websites & lead systems from Calicut — measured in revenue, not likes.</p>
  <div> [See our results →]  [WhatsApp us] </div>
  <LogoMarquee/>
</section>
```
- Question cycle (4.5s interval, AnimatePresence `mode="wait"`): exit `{opacity:0, y:-14}` → enter `{opacity:0, y:14}` → identity, spring.default — transform+opacity only, per §4. *Optional enhancement, desktop only:* add `filter: blur(6px)` to exit/enter — a documented exception to §4 (single text element, compositor-friendly in modern browsers, skipped on mobile/low-end). Pauses on hover/focus and under reduced-motion (shows first question statically).
- Question pool (draft — punchy, pain-point, ≤7 words):
  1. "Not sure how to grow your brand?"
  2. "Leads slipping through the cracks?"
  3. "Ad spend up, sales flat?"
  4. "Website pretty, but not converting?"
  5. "Followers growing, revenue not?"
  6. "Agency promised. Never delivered?"
- The H1 is the *answer* and stays static: crawlers, AI engines, and screen readers get a real headline; the animation is decoration on top. First question is server-rendered (no CLS, no empty flash); rotation JS mounts after hydration.
- Mobile: same structure, type scales down, questions never wrap past 2 lines (fixed min-height reserves space — zero CLS).

## 7. Imagery & result mockups

- Client work: device-frame mockups (iPhone/MacBook) on `--ink-50` cards — consistent with the existing Cloudinary library style.
- **Result "screenshots": code-rendered, not AI-photo.** Build `ResultChart` components (SVG line/bar with blue gradient fill, Geist Mono axis labels) that render each case study's metrics as clean analytics-dashboard cards — crisper than AI-generated raster images, ~zero weight, theme-consistent, and trivially updated when real numbers replace mocks. AI-generated imagery reserved for brand-scene photos if needed (see CLIENTS-MOCK-DATA.md §4).
- All images: `next/image`, AVIF, explicit dimensions (CLS 0), descriptive alt text (current site has `alt="content-0"` — never again).
