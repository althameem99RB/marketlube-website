# Premium animation stack for Marketlube (Next 16 App Router, React 19.2, Tailwind v4), researched 2026-09-28

## 0. TL;DR

- **Core stack:**
  - **GSAP 3.15** with ScrollTrigger, SplitText, CustomEase and `@gsap/react`: scroll choreography, pinned scenes and headline reveals.
  - **Lenis 1.3.26:** smooth scroll, driven from GSAP's ticker.
  - **Motion 13:** component-state animation (hover, AnimatePresence, layout, drag).
  - **Paper Shaders `MeshGradient`:** the animated black-blue WebGL background. It costs about 8 KB gzip, where three.js + R3F costs about 242 KB.
  - **Poppins** through `next/font/google`.
  - **Embla** for carousels, **NumberFlow** for stat counters.
  - **MDX blogs** through `next-mdx-remote-client`. Portfolio, industries and services stay as typed TS data, as the repo does now.
- **How this was checked:**
  - Every version and peer below comes from `npm view` today.
  - All snippets in section 8 pass `tsc --strict` and build with `next build` on next@16.2.10 (Turbopack, the default).
  - I checked them at runtime in headless Chrome, in both normal and `--force-prefers-reduced-motion` modes:
    - Lenis is active: the `lenis` class is on `<html>`.
    - SplitText splits into masked lines and adds an `aria-label`.
    - The ScrollTrigger `pin-spacer` is created.
    - The shader canvas mounts.
    - With reduced motion there is no split and no pin, and the headline stays visible.
  - The test project is in `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/sizes/src/`. The repo was not modified.

### Final install command
```bash
npm install gsap@^3.15.0 @gsap/react@^2.1.2 lenis@^1.3.26 motion@^13.4.4 \
  @paper-design/shaders-react@0.0.81 embla-carousel-react@^8.6.0 embla-carousel-autoplay@^8.6.0 \
  lucide-react@^1.48.0 clsx@^2.1.1 tailwind-merge@^3.7.0 @number-flow/react@^0.6.2 \
  next-mdx-remote-client@^2.1.12 remark-gfm@^4.0.1 rehype-slug@^6.0.0 reading-time@^1.5.0 server-only
npm install -D @tailwindcss/typography@^0.5.20 schema-dts@^2.0.0
# optional, recommended minor bump (perf/memory; peers OK): npm install next@16.3.6
# optional cleanup once Poppins is wired: npm uninstall geist
```
- `motion` moves from ^12.42.2 to ^13.4.4. The only v13 breaking change is the removal of the optional `@emotion/is-prop-valid`, which only affects styled-components or Emotion users. This repo uses neither.
- `@paper-design/shaders-react` is pre-1.0. `^0.0.81` resolves to `>=0.0.81 <0.0.82`, so it is effectively pinned. Keep it that way.

### Do NOT install
| Package | Why |
|---|---|
| `@studio-freight/lenis`, `@studio-freight/react-lenis` | Deprecated and renamed to `lenis`. The react one only allows React 17/18 as a peer. |
| `framer-motion` | Use `motion/react`. |
| `next-mdx-remote` 6.0.0 | The GitHub repo is **archived** (last push 2026-03-26). |
| `split-type` | SplitText is free now. |
| GSAP ScrollSmoother | Conflicts with Lenis; use one or the other. Lenis keeps native scroll, so `position: sticky` and Motion `useScroll` still work. |
| `locomotive-scroll` | Redundant with Lenis. |
| `three`, `@react-three/fiber`, `@react-three/drei`, `@shadergradient/react` | About 242 KB gzip minimum. `@shadergradient/react`'s docs have you install three and R3F alongside it. Only add these for a real 3D hero. |
| `ogl` | Not needed with Paper shaders. |

---

## 1. Versions and React 19 peer compatibility (from `npm view <pkg> version peerDependencies`)

| Package | Latest | Peer deps | OK with React 19.2.7 / Next 16? | Use |
|---|---|---|---|---|
| gsap | 3.15.0 (2026-04-13) | none | yes | core |
| @gsap/react | 2.1.2 | gsap ^3.12.5, react >=17 | yes | core |
| lenis (+ `lenis/react`, `lenis/snap`) | 1.3.26 | react >=17 (optional; vue and nuxt also listed) | yes | core |
| motion | 13.4.4 (v13.0 released 2026-08-05) | react ^18 \|\| ^19 | yes | core |
| @paper-design/shaders-react | 0.0.81 (2026-09-17) | react ^18 \|\| ^19 | yes | background |
| ogl | 1.0.11 (last published 2025-01) | none | yes | skip |
| three | 0.186.1 | none | yes | skip |
| @react-three/fiber | 9.8.1 | **react >=19 <19.4**, three >=0.156 | yes; blocks React 19.4 | skip |
| @react-three/drei | 10.7.9 | react ^19, fiber ^9 | yes | skip |
| embla-carousel-react / -autoplay | 8.6.0 (`next` tag is 9.0.0-rc03) | react ^16.8 through ^19 | yes | carousels |
| lucide-react | 1.48.0 (v1 since 2026-03-23) | react ^16.5.1 through ^19 | yes | icons |
| clsx / tailwind-merge | 2.1.1 / 3.7.0 | none | yes (twMerge v3 targets Tailwind v4) | utils |
| @number-flow/react | 0.6.2 | react ^18 \|\| ^19 | yes | counters |
| next-mdx-remote-client | 2.1.12 | react >=19.1.0 | yes | blog |
| @next/mdx | 16.3.6 | @mdx-js/loader, @mdx-js/react | yes | alternative |
| @content-collections/core / next / mdx | 0.15.3 / 0.2.11 / 0.2.2 | next ^12 through ^16; react >=18 | yes | alternative |
| velite | 0.4.0 | none | yes | alternative |
| next-mdx-remote | 6.0.0 | react >=16 | archived repo | avoid |
| remark-gfm / rehype-slug / reading-time | 4.0.1 / 6.0.0 / 1.5.0 | none | yes | blog |
| @tailwindcss/typography | 0.5.20 | tailwindcss >=4 allowed | yes | blog prose |
| schema-dts | 2.0.0 | none | types only | SEO JSON-LD |
| next | 16.3.6 (project is on 16.2.10) | react ^18.2 \|\| ^19 | yes | optional bump |
| react / react-dom | 19.3.0 (project is on 19.2.7) | none | - | stay on 19.2.7 |

## 2. Bundle cost (measured with esbuild, minified + gzip, React external, only the named imports)

| Import | min | gzip |
|---|---|---|
| gsap core only | 69.0 KB | 26.9 KB |
| gsap + ScrollTrigger + SplitText + useGSAP | 120.7 KB | **47.3 KB** |
| + MorphSVGPlugin (only where used) | +20.2 KB | +9.2 KB |
| ScrollSmoother (not recommended) | 12.5 KB | 5.3 KB |
| lenis/react (includes lenis) | 19.8 KB | **6.0 KB** |
| motion/react: `motion`, AnimatePresence, useScroll, useTransform | 135.8 KB | 45.4 KB |
| motion/react: `LazyMotion` + `domAnimation` + `motion/react-m` | 81.9 KB | **29.2 KB** |
| Paper `MeshGradient` | 24.9 KB | **8.0 KB** |
| Paper `GrainGradient` | 53.6 KB | 28.1 KB |
| ogl (Renderer, Program, Mesh, Triangle) | 43.2 KB | 12.4 KB |
| three + R3F (Canvas, useFrame, one ShaderMaterial mesh) | 907.6 KB | **242.4 KB** |
| embla-carousel-react + autoplay | 21.2 KB | 8.6 KB |
| @number-flow/react | 17.9 KB | 6.0 KB |
| lucide-react (3 icons) | 4.5 KB | 1.9 KB |
| tailwind-merge + clsx | 27.0 KB | 8.4 KB |

The site-wide animation baseline is about **90–110 KB gzip**: GSAP bundle, Lenis, Motion through LazyMotion, and twMerge. The shader (8 KB), Embla, NumberFlow and MorphSVG load only on the routes or components that use them.

## 3. Library findings

**GSAP 3.15.0: confirmed free, including every plugin.**
- The npm `license` field reads `"Standard 'no charge' license: https://gsap.com/standard-license."`
- The public npm tarball contains `SplitText.js`, `ScrollSmoother.js`, `MorphSVGPlugin.js`, `DrawSVGPlugin.js`, `ScrambleTextPlugin.js`, `InertiaPlugin.js`, `CustomEase.js`, `Flip.js`, `Observer.js` and `ScrollTrigger.js`. There is no private registry and no auth token. Webflow acquired GSAP in October 2024 and made it all free in April 2025 (3.13).
- The only prohibited use is building a visual animation builder that competes with Webflow, which doesn't apply here. The licence FAQ also allows AI-generated GSAP code.
- 3.15 added `easeReverse`.
- **SplitText** (rewritten in 3.13) supports:
  - `mask: "lines" | "words" | "chars"`: built-in overflow clip, so no manual wrappers.
  - `autoSplit` + `onSplit(self)`: return the tween from `onSplit`. It re-splits on font load or resize and keeps the animation's progress.
  - `aria: "auto"`: `aria-label` on the parent and `aria-hidden` on the fragments.
  - Also `propIndex`, `smartWrap`, `deepSlice`, `ignore`, `prepareText`.
- **`useGSAP()`**:
  - Uses an isomorphic layout effect.
  - Auto-reverts every tween, ScrollTrigger, SplitText and `matchMedia` created inside it, so it is safe under Strict Mode double-invoke.
  - Takes `{ scope, dependencies, revertOnUpdate }`.
  - Wrap event handlers in `contextSafe`.

**Lenis 1.3.26** (package `lenis`)
- `lenis/react` exports `ReactLenis` (props: `root`, `options`, `className`) and `useLenis(cb?, deps?, priority?)`, plus the `LenisRef` type. The CSS is `lenis/dist/lenis.css`.
- New or important options:
  - `autoRaf`: set it to false when GSAP's ticker drives Lenis.
  - `anchors`: smooth `#hash` links.
  - `stopInertiaOnNavigate`: kills leftover glide when a link is clicked.
  - **`respectReducedMotion`: defaults to true.** It forces `lerp` to 1 and makes programmatic scrolls instant.
  - `allowNestedScroll`, `prevent`, and the `data-lenis-prevent` attribute.
- From reading `lenis/react`'s source: the instance lives in state, so it is `undefined` on the first render. Wire GSAP inside a child that uses `useLenis()` with `[lenis]` as the dependency, not through the ref in the parent's first effect.

**Motion 13.4.4**
- v12 to v13 is safe for this repo (see the note under the install command).
- `motion/react-client` lets you use `motion.div` inside Server Components. `MotionConfig` already carries `"use client"`, so it can go straight into `layout.tsx`.
- Use `LazyMotion` + `m` to save about 16 KB gzip.
- The new `AnimateView` (`motion/react-animate-view`) **requires React 19.3+**, so skip it on 19.2.7.
- Division of labour:
  - **GSAP:** scroll-linked choreography and text.
  - **Motion:** state-driven UI such as menus, modals, tabs, `layoutId` shared transitions, hover and tap, drag.

**WebGL gradient options.** Pick **@paper-design/shaders-react `MeshGradient`**:
- It is WebGL2, has zero other dependencies, and its dist already starts with `"use client"`.
- Props: `colors[]` (up to about 10), `distortion`, `swirl`, `grainMixer`, `grainOverlay`, `speed`, `frame`, plus sizing props (`fit`, `scale`, `rotation`, `offsetX/Y`) and `minPixelRatio` (default 2) and `maxPixelCount` (default about 8.3 MP).
- From reading the source: it auto-pauses offscreen (IntersectionObserver) and on hidden tabs (`visibilitychange`).
- Presets include `inkPreset` (black and white) and `purplePreset`. Other shaders: `GrainGradient`, `Warp`, `Swirl`, `GodRays`, `LiquidMetal`, `PulsingBorder` (a nice CTA border), `DotGrid`, `Waves` and more.
- ogl is small but means hand-writing GLSL and has seen no release since January 2025. three/R3F/drei work with React 19.2 but cost about 30 times as much. Only use them for a real 3D product moment, loaded with `next/dynamic` and `ssr:false`, and mounted only when in view.

**Poppins via `next/font/google`**
- Local `font-data.json` shows weights 100–900 and italic, with subsets `latin`, `latin-ext` and `devanagari`. **It is not a variable font, so `weight` is required**, and each weight is its own woff2 file.
- Use 300, 400, 500, 600 and 700. Big headings: 600 or 700 with `tracking-[-0.04em]` and `leading-[0.95]`.
- There is **no Arabic subset**. If GCC Arabic pages come later, pair it with an Arabic face through `next/font`.

**Embla 8.6.0.** Stay on 8.x; 9 is still an RC. Use it for the portfolio and testimonial rails. Plain CSS `scroll-snap` is enough for simple rails and ships no JS. Embla's horizontal drag coexists with Lenis, which smooths vertical wheel input by default.

**lucide-react 1.x.**
- **Brand icons are removed.** I verified that `Instagram`, `Linkedin`, `Facebook`, `Youtube`, `Github` and `Twitter` are all absent. Use inline SVGs, or `@icons-pack/react-simple-icons@13.15.1` (React 19 OK).
- The `Icon` component is `"use client"` in v1. It still works when imported from a Server Component, but it ships as a client reference.

**MDX for blogs**

| Option | Verdict |
|---|---|
| **next-mdx-remote-client 2.1.12** (`/rsc` `MDXRemote`, `/utils` `getFrontmatter`) | **Recommended.** It compiles inside an RSC at build time with `generateStaticParams`, not through the Turbopack loader, so remark and rehype plugins can be passed as functions. Frontmatter is validated with the zod 4 already in the repo. I built this end to end: an SSG route with `<h2 id>` slugs and a GFM table. |
| @next/mdx 16.3.6 | First-party, but **Turbopack requires plugins as strings** (`['remark-gfm']`) and there is no frontmatter; you need `export const metadata`. Listing posts needs a manual index or 16.3's `import.meta.glob`. Fine for a few pages. |
| content-collections 0.15.x | Good typed alternative: Standard Schema so zod 4 works, and an actively maintained repo (last push 2026-09-21). It adds a generator step and a tsconfig alias. |
| velite 0.4.0 | Similar; active. |
| next-mdx-remote | Archived; avoid. |
| Plain TS data | Keep for portfolio, case studies, industries and services, which are structured and easy for agents to generate at volume. |

## 4. What must be client-only or dynamically imported

| Code | Placement |
|---|---|
| GSAP, Lenis, Motion hooks | Client components only. Pages and section content stay as Server Components, passed as `children` into client animation wrappers. |
| `MeshGradient` | `next/dynamic(() => import(...).then(m => m.MeshGradient), { ssr:false })`. This is only allowed inside a client component. Put a CSS radial-gradient fallback behind it with the same palette. |
| R3F (if ever) | `next/dynamic` with `ssr:false`, and mount only when in view. |
| MorphSVG, DrawSVG, Embla, NumberFlow | Import only inside the leaf component that uses them; Next splits them per route automatically. |
| `reading-time`, `next-mdx-remote-client`, `remark-*`, `rehype-*` | Server-only, so zero client bytes. |

## 5. Next 16 gotchas

1. **Turbopack is the default for `dev` and `build`.** Custom `webpack()` config is ignored or fails without `--webpack`. For `@next/mdx`, plugins must be strings; the recommended next-mdx-remote-client avoids the loader entirely.
2. **`registerPlugin`:**
   - Do it once, at module scope, in `src/lib/gsap.ts`. I checked in Node that `registerPlugin`, `CustomEase.create`, `ScrollTrigger.config` and `gsap.matchMedia` are all SSR-safe.
   - **Do not** put `"use client"` in that lib file. That would turn its exports into client references for any server importer.
   - Import it only from `"use client"` components.
3. **Lenis + ScrollTrigger wiring:**
   - `autoRaf:false`
   - `gsap.ticker.add(t => lenis.raf(t*1000))`
   - `lenis.on('scroll', ScrollTrigger.update)`
   - `gsap.ticker.lagSmoothing(0)`
4. **Refresh measurements.** Call `ScrollTrigger.refresh()` after client navigation (on `usePathname` change) and after `document.fonts.ready`. Poppins arriving changes line breaks. `ScrollTrigger.config({ ignoreMobileResize:true })` stops the iOS URL bar from triggering refreshes.
5. **Pinning breaks under any ancestor with `transform`, `filter` or `will-change: transform`,** because the pin uses `position: fixed`. Watch page-transition wrappers such as `template.tsx` Motion wrappers and `next-view-transitions`. Use `pinReparent` only as a last resort.
6. **Scroll conflicts:**
   - Never set `html { scroll-behavior: smooth }` with Lenis.
   - Never combine Lenis with ScrollSmoother or `ScrollTrigger.normalizeScroll()`.
   - Put `data-lenis-prevent` on scrollable modals and menus, and call `lenis.stop()` and `lenis.start()` when the mobile menu opens and closes.
7. **LCP.** Hiding the hero `<h1>` until hydration delays LCP. Use the CSS-only `HeroTitle` (a Server Component) for the LCP headline, and the GSAP `SplitHeadline` below the fold.
8. **SplitText + `bg-clip-text` gradient headings.** Each fragment gets its own background box, so the gradient repeats per word. Apply the gradient class to `linesClass` or `wordsClass`, or use solid colour on split headings.
9. **Scrubbed timelines.** Use `ease:"none"` on the timeline (the scroll is the easing) plus `scrub: 1` for smoothing, and `invalidateOnRefresh:true` for responsive from/to values.
10. **next/image in 16:**
    - `images.qualities` defaults to `[75]`; other `quality` props are coerced to 75.
    - `minimumCacheTTL` is now 4 hours.
    - `imageSizes` no longer includes 16.
    - Local-IP upstreams are blocked.
    - For placeholder images, download them into `/public`, or add `remotePatterns` (for example `images.unsplash.com`).
11. **Version pins.** React 19.2.7 works with R3F (peer <19.4). Motion's `AnimateView` needs React 19.3.
12. **Next 16.3.** Released 2026-08-03. It cuts dev memory by up to 90% and adds build caching and `import.meta.glob`. `next dev` now writes a version-matched `AGENTS.md` for coding agents.

## 6. Reduced motion (one policy, every layer)

| Layer | Setting |
|---|---|
| GSAP | Every scroll or text animation goes inside `gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", ...)`. If no branch matches, nothing is hidden. |
| Motion | `<MotionConfig reducedMotion="user">` |
| Lenis | `respectReducedMotion` defaults to true. |
| Shader | `speed={reduce ? 0 : 0.18}`, which gives a static frame. |
| CSS | Pre-hydration hidden states live only inside `@media (prefers-reduced-motion: no-preference)`, and there is a global `reduce` override. |
| No JS | `<noscript>` un-hides `[data-split]`. |

## 7. Claude skills worth adding (the user asked about them; these need a user or CLI action)

- The official GSAP skills: `npx -y skills add greensock/gsap-skills --agent claude-code`, or `/plugin marketplace add greensock/gsap-skills`. They cover core, timeline, ScrollTrigger, plugins, React and performance.
- Anthropic's official design skill: `/plugin install frontend-design@claude-plugins-official`.

---

## 8. Code (verified: `tsc --strict`, `next build` on 16.2.10 with Turbopack, headless Chrome)

### 8.1 `src/lib/gsap.ts`
```ts
// Import ONLY from "use client" components. Registration is SSR-safe (verified in Node).
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP);

// Apple's go-to UI curve, reusable as ease: "apple"
CustomEase.create("apple", "0.28,0.11,0.32,1");
gsap.defaults({ ease: "apple", duration: 0.9 });

// Don't recalc every trigger when the iOS/Android URL bar shows/hides
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText, useGSAP };
```
`src/lib/cn.ts`:
```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
```

### 8.2 Lenis + GSAP ScrollTrigger provider: `src/components/motion/smooth-scroll.tsx`
```tsx
"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import "lenis/dist/lenis.css";

/** One RAF for everything: GSAP's ticker drives Lenis, Lenis feeds ScrollTrigger. */
function LenisGsapBridge() {
  const lenis = useLenis(); // undefined on first render, then the instance
  const pathname = usePathname();

  useEffect(() => {
    if (!lenis) return;
    const offScroll = lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000); // gsap time is seconds
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      offScroll();
      gsap.ticker.remove(tick);
    };
  }, [lenis]);

  // After a client navigation the new page's layout is in: re-measure
  // Lenis limits and every ScrollTrigger start/end.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      lenis?.resize();
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [pathname, lenis]);

  // Web fonts (Poppins) change line lengths -> re-measure once they land
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: false, // GSAP ticker calls lenis.raf()
        lerp: 0.1, // 0.08–0.12 feels "Apple"; lower = floatier
        anchors: true, // smooth #hash links
        stopInertiaOnNavigate: true, // kill leftover glide when a <Link> is clicked
        // respectReducedMotion defaults to true in lenis >= 1.3.x
      }}
    >
      <LenisGsapBridge />
      {children}
    </ReactLenis>
  );
}
```

### 8.3 `src/app/globals.css` (Tailwind v4)
```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";

@theme inline {
  --font-sans: var(--font-poppins), ui-sans-serif, system-ui, sans-serif;
}
@theme {
  --color-ink: #02040a;      /* page black */
  --color-abyss: #040b1e;    /* blue-black */
  --color-navy: #0a2a7a;
  --color-electric: #1f5bff; /* accent */
  --color-sky: #4d8dff;
  --ease-apple: cubic-bezier(0.28, 0.11, 0.32, 1);
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
}

html { scroll-behavior: auto; } /* never "smooth" with Lenis */

@media (prefers-reduced-motion: no-preference) {
  [data-split] { visibility: hidden; } /* GSAP un-hides after splitting */
  .hero-word { animation: rise 1.1s var(--ease-out-expo) both; animation-delay: calc(var(--i) * 70ms + 120ms); }
}
@keyframes rise { from { transform: translateY(110%); } }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}
```

### 8.4 `src/app/layout.tsx` (Poppins, reduced motion, smooth scroll)
```tsx
import type { ReactNode } from "react";
import { Poppins } from "next/font/google";
import { MotionConfig } from "motion/react";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import "./globals.css";

// Poppins is NOT a variable font -> weights are required; each weight = 1 woff2 file.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <head>
        <noscript>
          <style>{`[data-split]{visibility:visible!important}`}</style>
        </noscript>
      </head>
      <body className="bg-[#02040a] font-sans text-white antialiased">
        <MotionConfig reducedMotion="user">
          <SmoothScroll>{children}</SmoothScroll>
        </MotionConfig>
      </body>
    </html>
  );
}
```

### 8.5 SplitText headline reveal with useGSAP: `src/components/motion/split-headline.tsx`
```tsx
"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type Props = {
  as?: "h1" | "h2" | "h3" | "p";
  children: ReactNode;
  className?: string;
  /** true = reveal when scrolled into view; false = reveal on mount */
  onScroll?: boolean;
  delay?: number;
};

export function SplitHeadline({ as: Tag = "h2", children, className, onScroll = true, delay = 0 }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        SplitText.create(el, {
          type: "lines,words",
          mask: "lines", // each line gets an overflow:clip wrapper -> Apple-style "rise from baseline"
          linesClass: "split-line",
          autoSplit: true, // re-split on font load / resize; animation MUST be returned from onSplit
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              opacity: 0,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.09,
              delay,
              scrollTrigger: onScroll ? { trigger: el, start: "top 85%", once: true } : undefined,
            }),
        });
      });

      // Pre-hydration CSS hides [data-split]; un-hide now that the from() state is applied.
      gsap.set(el, { autoAlpha: 1 });
    },
    { scope: ref, dependencies: [] },
  );

  return (
    <Tag ref={ref} data-split className={cn("text-balance", className)}>
      {children}
    </Tag>
  );
}
```
Use this LCP-safe version for the **hero** `<h1>`: a Server Component with no JS and no wait for hydration.
```tsx
import type { CSSProperties } from "react";

export function HeroTitle({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <h1 aria-label={text} className={className}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-clip pb-[0.08em] align-bottom">
          <span className="hero-word inline-block" style={{ "--i": i } as CSSProperties}>{w}</span>
          {i < words.length - 1 ? "\u00a0" : null}
        </span>
      ))}
    </h1>
  );
}
```

### 8.6 Pinned apple.com-style scroll scene: `src/components/sections/pinned-scene.tsx`
```tsx
"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

const captions = [
  { k: "01", t: "Strategy that compounds." },
  { k: "02", t: "Creative that stops the scroll." },
  { k: "03", t: "Performance you can audit." },
];

/** Full-bleed media shrinks into a framed "device", copy crossfades, all scrubbed to scroll. */
export function PinnedScene() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { desktop } = ctx.conditions as { desktop: boolean; mobile: boolean };

          const tl = gsap.timeline({
            defaults: { ease: "none" }, // scrubbed timelines should be linear; scroll IS the easing
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: desktop ? "+=300%" : "+=180%", // scroll distance the scene stays pinned
              scrub: 1, // 1s catch-up = buttery; true = 1:1
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(".scene-media", { scale: 1.25, borderRadius: 0 }, { scale: desktop ? 0.62 : 0.8, borderRadius: 36, duration: 1 })
            .to(".scene-title", { yPercent: -40, autoAlpha: 0, duration: 0.5 }, 0)
            .fromTo(".scene-glow", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 0.3);

          gsap.utils.toArray<HTMLElement>(".scene-caption").forEach((el, i) => {
            const at = 1 + i * 0.6;
            tl.fromTo(el, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.3 }, at);
            if (i < captions.length - 1) tl.to(el, { autoAlpha: 0, y: -40, duration: 0.3 }, at + 0.45);
          });
        },
      );
      // reduced motion: no branch matches -> nothing is hidden, captions stack as a static list
    },
    { scope: root },
  );

  return (
    // NOTE: no transform/filter on ancestors of a pinned element (breaks position:fixed pinning)
    <section ref={root} className="relative h-svh overflow-hidden bg-[#02040a]">
      <div className="scene-glow pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_60%,#1e5bff55,transparent)] opacity-0" />
      <h2 className="scene-title absolute inset-x-0 top-[14vh] z-10 text-center text-[clamp(2.75rem,8vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
        Built to perform.
      </h2>
      <div className="absolute inset-0 grid place-items-center">
        <div className="scene-media relative aspect-[16/10] w-[min(92vw,1280px)] overflow-hidden will-change-transform">
          <Image src="/work/hero-dashboard.jpg" alt="CRM dashboard built by Marketlube" fill sizes="92vw" className="object-cover" priority />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-[10vh] z-10 grid place-items-center">
        {captions.map((c) => (
          <p key={c.k} className="scene-caption text-center text-2xl font-medium motion-safe:col-start-1 motion-safe:row-start-1 md:text-4xl">
            <span className="mr-3 text-[#4d8dff]">{c.k}</span>
            {c.t}
          </p>
        ))}
      </div>
    </section>
  );
}
```
A lighter alternative for simple scenes is a `position: sticky` container with Motion `useScroll({ target, offset:["start start","end end"] })` and `useTransform`. It adds no pin-spacer and works with Lenis because Lenis keeps native scroll.

### 8.7 Animated black-blue WebGL background: `src/components/bg/gradient-bg.tsx`
```tsx
"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

// WebGL2 canvas, client-only, split out of the main chunk (~8 KB gzip incl. shader).
const MeshGradient = dynamic(() => import("@paper-design/shaders-react").then((m) => m.MeshGradient), { ssr: false });

export function GradientBg({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div
      aria-hidden
      className={cn(
        // CSS fallback = first paint, no-WebGL, and reduced-motion look (same palette)
        "pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_70%_10%,#0b2a7a_0%,#050b1f_45%,#000_75%)]",
        className,
      )}
    >
      <MeshGradient
        className="absolute inset-0"
        colors={["#000000", "#040b1e", "#0a2a7a", "#1f5bff", "#000000"]}
        distortion={0.85}
        swirl={0.3}
        grainMixer={0}
        grainOverlay={0.06}   // subtle film grain = premium, hides banding in dark gradients
        speed={reduce ? 0 : 0.18}
        minPixelRatio={1}     // soft gradient doesn't need retina resolution
        maxPixelCount={1920 * 1080} // cap GPU work on 4K/5K displays
      />
    </div>
  );
}
```

### 8.8 Blog loader (next-mdx-remote-client, zod-validated SEO frontmatter): `src/lib/blog.ts` and `src/app/blog/[slug]/page.tsx`
```ts
import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import { z } from "zod";
import readingTime from "reading-time";
import { getFrontmatter } from "next-mdx-remote-client/utils";

const DIR = path.join(process.cwd(), "src/content/blog");
export const PostMeta = z.object({
  title: z.string().max(70), description: z.string().max(160), date: z.string(),
  category: z.string(), industry: z.array(z.string()).default([]), cover: z.string(),
});
export type Post = z.infer<typeof PostMeta> & { slug: string; readingMinutes: number; source: string };

export const getPost = cache(async (slug: string): Promise<Post> => {
  const source = await fs.readFile(path.join(DIR, `${slug}.mdx`), "utf8");
  const { frontmatter, strippedSource } = getFrontmatter<Record<string, unknown>>(source);
  const meta = PostMeta.parse(frontmatter); // fail the build on bad SEO fields
  return { ...meta, slug, source: strippedSource, readingMinutes: Math.max(1, Math.round(readingTime(strippedSource).minutes)) };
});
export const getAllPosts = cache(async () => {
  const files = (await fs.readdir(DIR)).filter((f) => f.endsWith(".mdx"));
  const posts = await Promise.all(files.map((f) => getPost(f.replace(/\.mdx$/, ""))));
  return posts.sort((a, b) => +new Date(b.date) - +new Date(a.date));
});
```
```tsx
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote-client/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { getAllPosts, getPost } from "@/lib/blog";

export const dynamicParams = false;
export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPost(slug);
  return { title: p.title, description: p.description, alternates: { canonical: `/blog/${slug}` } };
}
export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  return (
    <article className="prose prose-invert mx-auto max-w-[68ch]">
      <h1>{post.title}</h1>
      <p>{post.readingMinutes} min read</p>
      <MDXRemote source={post.source} options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }} components={{}} />
    </article>
  );
}
```

## Sources
- [GSAP 3.15 release](https://gsap.com/blog/3-15/) · [GSAP 3.13 (all plugins free)](https://gsap.com/blog/3-13/) · [GSAP standard license](https://gsap.com/standard-license) · [GSAP React / useGSAP](https://gsap.com/resources/React/) · [SplitText docs](https://gsap.com/docs/v3/Plugins/SplitText/) · [ScrollTrigger docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [Codrops: free GSAP plugin demos](https://tympanus.net/codrops/2025/05/14/from-splittext-to-morphsvg-5-creative-demos-using-free-gsap-plugins/)
- [Lenis repo](https://github.com/darkroomengineering/lenis) · [lenis/react README](https://github.com/darkroomengineering/lenis/blob/main/packages/react/README.md)
- [Motion upgrade guide](https://motion.dev/docs/upgrade-guide) · [Motion React upgrade guide](https://motion.dev/docs/react-upgrade-guide)
- [Paper Shaders repo](https://github.com/paper-design/shaders) · [Paper Shaders MeshGradient](https://shaders.paper.design/mesh-gradient)
- [Next.js 16.3 blog](https://nextjs.org/blog/next-16-3) · [Next.js 16 upgrade guide](https://nextjs.org/docs/app/guides/upgrading/version-16) · [@next/mdx string plugins for Turbopack (PR #72802)](https://github.com/vercel/next.js/pull/72802)
- [next-mdx-remote (archived)](https://github.com/hashicorp/next-mdx-remote) · [MDX options comparison 2026](https://www.pkgpulse.com/guides/contentlayer-vs-velite-vs-next-mdx-remote-mdx-content-2026)
- [greensock/gsap-skills](https://github.com/greensock/gsap-skills) · [Anthropic frontend-design plugin](https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/README.md)