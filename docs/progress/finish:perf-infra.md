# finish:perf-infra — progress

## Inherited (predecessor, verified present in repo)
- SmoothScroll: Lenis lerp 0.16 on gsap.ticker (one RAF), syncTouch off, reduced motion = smoothWheel off, route-change refresh, fonts.ready refresh
- gsap.ts: SplitText/CustomEase lazy (loadSplitText/loadCustomEase); ignoreMobileResize
- MotionProvider: LazyMotion features async (motion-features.ts, domMax — layout anims in use)
- perf.ts + inline head script: html[data-perf=lite] (≤4 cores / ≤4 GB / Save-Data)
- OffscreenPause: pauses CSS loops in far-offscreen blocks
- InViewVideo: shared IO budget (max 2, ≥40% start / 20% keep, preload none, hidden-tab pause) + useVideoSlot
- ShaderGlow: 0.5 px/CSS px, static under reduced motion / lite, Paper pauses offscreen
- globals.css: cheaper .glass, grain off under lite, logo-dot compositor-only, marquee offscreen pause, Lenis CSS, no smooth scroll-behavior
- next.config: removeConsole (prod), poweredByHeader off, deviceSizes ≤2048, NOINDEX-gated X-Robots-Tag, motion/react → framer-motion alias
- layout: Poppins 400/500/600/700 (300 dropped), adjustFontFallback
- Button: no box-shadow transition; Magnetic/SpotlightCard pointer moves coalesced per frame

## This session
- DONE hover tokens (globals.css): --hover-dur 150ms / --hover-move-dur 220ms / --hover-default-dur 180ms / --hover-ease (quint out);
  Tailwind: bare `transition*` now default 180ms ease-out; utilities duration-hover, duration-hover-move, ease-hover (verified in dev CSS)
- DONE Button + SpotlightCard use the hover tokens (arrow nudge / card lift were 300ms)
- DONE InViewVideo: cap 1 on phones (≤767px) + lite, 2 on desktop
- DONE framer-motion ^12.42.2 declared (package.json + lock root, hand-edited; npm ls: deduped 12.42.2) — backs the motion/react alias
- NEXT production snapshot build in scratchpad/perfinfra → JS kB per route + home scroll profile on :3224, then tsc once
- DONE prod snapshot build (scratchpad/perfinfra, EXIT 0, 173 pages incl. blog OG images) + measured on :3224:
  first-load JS gz: / 317.2→271.0, /services 293.3→259.4, /work 311.5→277.9, /blog 293.4→252.0, /contact 366.1→336.9 (baseline 09-28 22:28 → now)
  home scroll 1440: 58.5→57 fps, p95 16.7, main-thread task 433.6→160.3 ms/s, style 56.7→21.4, layouts 1758→305
  home scroll 390 (cpu×4): 20.7→52.6 fps, p95 100→16.8, >33ms frames 37.6%→1.8%, LoAF 36 (6.9s)→24 (3.0s)
  (page content also changed since baseline — other agents' work)
- FOUND (not mine, report): /contact ships all of zod (every locale) = 77 KB gz chunk → zod/mini patch tested for parity (16 cases, 0 diffs)
- FOUND (not mine, report): hero wall ≈297 composited layers (tile translate3d 55, face anims 55, lens 55, rim 30, dim 28); ReelStack progress bar written every frame → ~600 ms/s Layerize at idle on 4×-throttled phone
- DONE zod/mini experiment (snapshot only): /contact first-load JS 336.9 → 284.8 KB gz (contact chunk 77 → 25 KB gz); API still rejects bad input; patch at scratchpad/r1/finish:perf-infra/lead-zod-mini.patch (lead.ts typechecks alone)
- DONE tsc once: 0 errors in owned files; 63 errors elsewhere (LocationPage.tsx 32, places/local-visuals.tsx 30, places/OwnNumbers.tsx 1: places agent mid-edit)
- NOTE dev server showing Build Error at ~05:25: about/_components/Studio.tsx imports RouteMap from sections/LocationPage (export removed). Not my files.
- Servers on :3224 killed. All edits are in checkpoint cd124b8.
- STATUS: finished
