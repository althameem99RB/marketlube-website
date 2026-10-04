# Navbar makeover — progress log

## 2026-09-29 ~21:00 · spec agent (read-only on src)
- Brief: founder on the Services mega menu — "very laggy, not snappy", wants a slight redesign, KEEP the right-hand
  preview image, less AI feel, better gradient blur + glassmorphism (approved exception to v3 "no glass", navbar only).
- Read Header.tsx (1067 lines), header.module.css, BUILD-GUIDE v3 + rule 7, MOBILE-DESIGN-PLAN §5.6.
- Shooting current state on :3111 (1440 + 390) and probing hover latency → scratchpad/navspec/.

## 2026-09-29 ~21:00 · Profiler agent (read-only on src): why the mega menu feels laggy

- Snapshot: scratchpad `navbar-snap` (rsync of the working tree at ~21:00, Header.tsx md5 18c20e20…), `next build` OK, `next start -p 3250`.
- Profiler: scratchpad `pw/navprof.js` (Playwright + CDP, 1440×900, dpr 2): open Services/Industries, sweep items every 40 ms (cold, warm/reverse), 250 ms slow sweep, close, reopen + sweep, flip Services↔Industries, pass across the whole nav. Records pointerover→rAF, React commit time (MutationObserver), preview image ready time, LoAF with script attribution, Event Timing ≥16 ms, resource requests, Performance.getMetrics deltas.

## 2026-09-29 ~21:15 · spec agent (resumed)
- Current-state shots reviewed (scratchpad `navspec/dev/`), refs reviewed (`navspec/refs/` Apple, Linear, Raycast, Stripe, Vercel; computed glass values in `navspec/refs.log`).
- Building a static HTML mock of the proposed panel over real page captures (`navspec/mock/`) to validate the glass recipe before writing the spec.

## 2026-09-29 ~21:20 · Profiler agent — BEFORE numbers + ranked causes

Prod snapshot `:3250` (working tree ~21:00), 1440×900 **dpr 2**, headless Chrome, pointer moved every 40 ms (fast) or 250 ms (slow).
"Highlight commit" = pointerover → React commit that lights the row (MutationObserver). "On screen" = first frame after that commit.
A CSS `:hover` would land on the event's own frame (≈ 8–13 ms here). Raw data: scratchpad `navbar-prof/*.json`, table `navbar-prof/before-table.md`.

| scenario | highlight commit med / p90 (ms) | highlight on screen med / max (ms) | preview not loaded on hover → ready (ms) | open → mounted / leave → gone (ms) | worst frame gap (ms) | script per hover (ms) | RSC prefetch requests |
|---|---|---|---|---|---|---|---|
| prod home 1×, Services fast sweep (3 runs) | 16 / 21 | 22 / **878** | 2 per sweep → 124–141 | 14 / 336 | **850** (GPU stall) | 2.5–4.0 | 64 on open + 37 in sweep |
| prod home 1×, Industries fast sweep | 13 / 18 | 23 / 31 | 2 per sweep → 129–250 | 14 / 336 | 17 | 2.1–2.6 | 52 + 20 |
| prod /contact 1×, Services fast sweep | 13 / 17 | 26 / 31 | **8** per sweep → 84–100 | 15 / 340 | 17 | 2.0–3.0 | 64 + 36 |
| prod home **CPU 4×**, Services fast | **48–51 / 56–101** | 63–69 / **159** | → **675** | 66 / **444** | 83 | **11.8–13** | 36 + 15 |
| prod home CPU 4×, Industries fast | 49–54 / 62–63 | 64–74 / 92 | → 222 | 54 / 390 | 50 | 10.7–11.6 | 48 + 5 |
| **dev :3111** home (what the founder sees; machine was loaded → 30 fps) | 27–31 / 37–41 | 47–53 / 64 | → 190–354 | 30 / 360–369 | 33 | 6–8.6 | 0 (dev) |

Glass budget test (CSS injected at test time on the prod snapshot, home page, ms of busy time per second):

| variant | GPU main, hold / sweep | viz compositor, sweep | renderer main, sweep |
|---|---|---|---|
| current solid panel | 293 / 319 | 141 | 274 |
| panel `blur(20px) saturate(160%)` | 288 / 355 (+11%) | 162 | 305 |
| panel `blur(40px) saturate(180%)` | 283 / 373 (+17%) | 173 | 284 |
| panel 20px + full-viewport gradient-masked blur scrim | 277 / **516 (+62%)** | **247** | 371 |
| (menu closed, home page alone) | 276 | 122 | 163 |

### Causes, ranked

1. **The preview picture is fetched only when you hover, and it shows before it has loaded.** Each item's `<Image>` mounts the first time it is pointed at (`seen` state, `loading="lazy"`, no preload). The new layer goes straight to opacity 1 while the old one fades out over 200 ms, so you see an empty grey card for 84–354 ms (675 ms at CPU 4×) and then the picture pops in. `seen` resets on every open. The Video Production item mounts an `InViewVideo`: it joins the site video budget and can pause a hero reel, starts an mp4 download that is aborted when you move on, and swaps to a poster of a different size (w_360 vs w_480), so the same frame is fetched twice.
2. **The highlight is React state, so it lands a frame late, and 150 ms fades smear it.** `onMouseEnter → setActive` re-renders the whole panel (15 rows + figure + footer copy) at continuous priority. The commit lands after the frame that handled the event: +1 frame at 1×, +3–4 frames at CPU 4×, +2–3 in dev. `transition-colors 150ms` on the text and `transition-opacity 150ms` on the marker mean that in a fast sweep 3–4 rows are mid-fade at once.
3. **Intermittent GPU stalls of 385–1435 ms.** LoAF shows blockingDuration 0 and no scripts, and rAF and input freeze. The trace shows the GPU main thread in `SkiaOutputSurfaceImplOnGpu::FinishPaintRenderPass` for 1356 ms, waiting on a Dawn worker task (1366 ms), i.e. a Skia Graphite pipeline compile. It hit the first 2 of 5 prod runs, right after the first new preview image was composited into the stack. That stack grows to 14 absolutely stacked layers (measured L14/img10), each with an opacity transition plus an inner transform transition and hover scale, all inside a rounded `overflow-hidden` clip.
4. **An RSC prefetch storm.** Next 16 viewport-prefetches every `<Link>` in the panel, 4 requests per URL: 64 on Services open and 52 on Industries open. The figure `<Link>` changes href on every hover, which adds a new /work/* prefetch each time. That is 176 requests / 581 KB per session, competing with the preview images.
5. **Open and close have no intent and no persistence.** The panel opens on the first mouseenter, so sliding along the nav flashes Services → Industries → Services open. Leaving takes 321–357 ms to disappear (444 ms at 4×). Switching Services ↔ Industries hard-swaps the content with no transition (height jumps). Every open remounts everything.
6. **The home page adds background load.** With the menu closed, home keeps the main thread busy 146–183 ms/s and the GPU 276–326 ms/s (66 render surfaces/frame from the work wall). Menu hovers compete with that. /contact is quieter and had no stalls.
7. **Dev mode doubles the cost.** The founder most likely judged the menu on `:3111`. Verify the redesign on a prod snapshot.

Evidence shot (prod /contact, 150 ms RTT): `navbar-prof/blank-260ms.png` shows the caption already reading "Proteinuts · Mobile storefront" over an empty card; `blank-900ms.png` shows the picture has arrived. Trace window summary: `navbar-prof/d2-b.trace-win.txt`.

### Fixes (exact, in priority order)

1. **Preview = preloaded registry + 2 slots.** Keep one module-level `Map<id, {url, img: HTMLImageElement, ready: Promise}>` that survives close/reopen. On **pointerenter / focus of the nav button**, before the open delay, preload that panel's previews: `im = new Image(); im.src = url; ready = im.decode()`. Use the exact loader URL (`w_640` at dpr 2, or `w_560 q_auto:eco`; ≈ 25–40 KB each, ≈ 390 KB for Services). The default item gets `fetchPriority="high"`, the rest low. Render only **two** `<img>` slots (front/back). On hover: `token++`, then await `ready` and apply the result only if the token still matches. Then set back.src, flip opacity (≤ 150 ms, opacity only), and update the caption **in the same commit as the picture**. Never show an unloaded layer: until the new image has decoded, the old picture stays. Word blocks are pure CSS (no load). Video Production: a still poster in the menu (one URL/size), with no `InViewVideo` and no video budget. At most, play after ≥ 600 ms of dwell.
2. **Highlight in CSS, not React.** Use `a:hover, a:focus-visible, a[data-active]` with `transition: none` on the way in and ≤ 100 ms (or none) on the way out. For a moving highlight, use one absolutely positioned bar/pill per list, moved by `transform` from a delegated `pointerover` on the `<ul>` that writes a CSS var / `style.transform` directly (no setState, no layout reads: row offsets cached once on open via `offsetTop`, or rows given a fixed height so the position is `index × h`). Only the preview id goes through React: a stable callback, lists wrapped in `memo`, so a hover re-renders only `<Preview>`. Alternatively the preview is imperative (`previewRef.current.show(id)`).
3. **Fewer composited layers in the preview.** Max 2 layers. Put the radius/clip on a static wrapper with `contain: layout paint`. Drop the inner `transition-transform` / `group-hover:scale-[1.03]` wrapper per layer (if a zoom is wanted, scale the one wrapper). No per-layer transitions while sweeping.
4. **Links: `prefetch={false}`** on every mega-menu `<Link>`, including the preview link. In Next 16 that also disables hover prefetch (next/dist/client/app-dir/link.js:334), so call `router.prefetch(href)` after ≥ 150 ms of dwell on an item, or on `pointerdown`.
5. **Open/close.** Open from closed after 100 ms of intent (cancel if the pointer leaves). Once a panel is open, switching Services ↔ Industries is instant. Close delay 120 ms + 120–150 ms opacity fade (no y-slide, or ≤ 4 px). Keep both panels mounted after the first open (hidden with `visibility:hidden; opacity:0; pointer-events:none; inert`) and crossfade between them, so there's no remount and no `seen` reset. Height comes from a static per-panel box (no layout animation). Esc / outside click / keyboard stay as they are.
6. **Glass, within budget.** Put `backdrop-filter: blur(20–24px) saturate(160–180%)` on one static panel layer and never animate the blur. Fade the panel with opacity on its wrapper. The gradient/"blur edge" is a gradient on the panel's own fill or a short band (≤ 64 px) under its edge. **No full-viewport blurred scrim** (+62% GPU, +75% compositor in a sweep). Keep the header plate's own blur only when no panel is open (current behaviour), with one glass surface at a time. Keep `html[data-perf=lite]` → no blur.
7. **Optional, page-side:** while a panel is open, set `html[data-menu-open]` and let the home wall/hero pause its ticker, marquee and reels (they sit under the panel). Home costs 150–180 ms/s main + 280–330 ms/s GPU with the menu closed.
8. **Acceptance (re-run `pw/navprof.js` + `pw/navglass.js` on a prod snapshot):** highlight on the event's own frame (≤ 16 ms; no React commit needed), and a preview swap ≤ 150 ms with 0 "not loaded" swaps after open, even at CPU 4×. No frame gap > 50 ms during 40 ms sweeps. ≤ 2 preview layers. 0 viewport RSC prefetches on open. Close ≤ 250 ms. GPU main in a sweep ≤ +20% over the solid panel.

## Navbar makeover — design spec (spec agent, 2026-09-29 ~21:40)

Scope: the desktop header bar + the Services / Industries mega menus (lg+). The phone bar and the menu sheet keep
MOBILE-DESIGN-PLAN §5.6 exactly (full-screen solid sheet, inert page, focus back to Menu, Markets fold-out, lime
current-page underline, entrance ≤ 250 ms, sticky lime CTA + WhatsApp). The founder's glass request is an approved,
navbar-only exception to v3 "no glass".

Visual reference: static mock over real page captures — scratchpad `navspec/mock/mock.html`
(`?menu=services|industries&bg=top|1500|2700|4200&active=<item>&a=<glass alpha>&scrim=c&scrolled=1`), renders
`navspec/mock/m-*.png` — the picked look is `m-svc-top-scrimD.png` + `m-ind-2700-scrimD.png` (glass panel +
dim-only gradient scrim, within the profiler's GPU budget), `m-services-crm-1500.png` (glass over text),
`m-bar-scrolled-{1500,2700}.png` (bar gradient blur). `m-*-scrimC.png` = the blurred-scrim look (optional, gated, §3).
This spec already folds in the profiler's measured fixes above (preview slots, prefetch, one glass surface, no
full-viewport blur); where the two differ, the profiler's budget wins.
Current state for comparison: `navspec/dev/d-*.png` (desktop) and `navspec/dev/m-*.png` (390 bar + sheet).

### 0. What reads as "AI" today, and goes
Today's panel is a full-width black slab (`bg-[#070a13]`, no radius) with three identical columns, each headed by a
coloured square + label + grey blurb ("Grow / Demand you can measure"), then a ruled list with a hairline under every
row and a coloured square that marks the pointed row, plus a footer strip that repeats the hovered service's one-liner.
That's the templated mega-menu formula (v3 AI tell #6), and the slab reads as a second page, not a menu.
- Remove: the pillar colour squares (desktop; the sheet may drop them too, P2), the grey pillar blurbs, the hairline
  under every row, the pointed-row coloured square, the "Branding — …" echo line, the edge-to-edge slab, and the
  "solid plate joins the solid panel" treatment of the bar.
- Don't add: icon tiles, per-item descriptions, glows, gradient text, "New" pills, count badges, ↗ circles,
  a sliding hover blob, a floating capsule navbar (the 2024 template look), stacked progressive-blur layers.
- Keep: the right-hand preview (real work image or the flat colour word tile, title, category, a link to the
  case), the plain-type nav, the lime pill CTA, the lime current-page bar, hide-on-scroll, Esc/outside-click close,
  the 80 px scroll-away close, all of the mobile sheet.

### 1. Header bar (desktop, lg+)
- Height stays `--nav-h` 64 px (+ safe-area). Logo left, nav centred on the viewport (as now), CTA right.
- Nav items: `h-9` (36 px) pills, `px-3.5`, 14 px / 500 (was 15 px), `text-fg-2`; gap 2 px.
  - hover: `text-fg` + fill `rgb(255 255 255 / .07)`, radius pill; 120 ms colour/background, no transform.
  - open (aria-expanded): `text-fg` + fill `rgb(255 255 255 / .09)`; chevron 12 px, 60% → 90% opacity,
    rotates 180° in 180 ms `--ease-out-quint`.
  - current page: keep the site's lime bar — 2 px `#c6f432`, `left/right: 14px`, `bottom: 4px` of the 36 px pill.
    (The phone sheet's lime underline says "like desktop"; keep that parity.)
- CTA: exactly `<Button variant="lime" size="sm">Start a project</Button>` (36 px, 14 px semibold, hover → white,
  150 ms, `active:scale-[0.97]`). Same height as the nav pills, so the bar has one baseline. No arrow.
- Bar surface — the "gradient blur" (one layer, no stack):
  - top of page: transparent, as now.
  - `[data-scrolled]` / `[data-open]`: `.plate` fades in (opacity 300 ms, as now) and runs 28 px past the bar with
    a feathered edge instead of today's hairline:
    ```css
    .plate {
      inset: 0 0 -28px 0;
      background: linear-gradient(180deg, rgb(4 6 14 / .80) 0%, rgb(4 6 14 / .66) 64px, rgb(4 6 14 / 0) 100%);
      -webkit-mask-image: linear-gradient(180deg, #000 0, #000 58px, transparent 100%);
              mask-image: linear-gradient(180deg, #000 0, #000 58px, transparent 100%);
      box-shadow: none;              /* the hairline goes */
    }
    @media (hover: hover) and (pointer: fine) {
      .bar[data-scrolled]:not([data-open]) .plate {
        -webkit-backdrop-filter: blur(16px) saturate(170%);
                backdrop-filter: blur(16px) saturate(170%);
      }
    }
    /* menu open: one glass surface at a time (profiler fix 6) — the bar goes near-opaque, no blur,
       same feathered edge; the panel is the glass */
    .bar[data-open] .plate {
      background: linear-gradient(180deg, rgb(4 6 14 / .94) 0%, rgb(4 6 14 / .94) 64px, rgb(4 6 14 / 0) 100%);
      -webkit-backdrop-filter: none; backdrop-filter: none;
    }
    ```
    Touch devices keep no backdrop blur (plan §7 #2): same gradient + mask at `rgb(4 6 14 / .96)` → 0.
    `html[data-perf=lite]`: no blur, `rgb(4 6 14 / .96)` → 0.
  - Never animate the blur radius; the plate's own opacity is the only thing that transitions.
  - Mock: `m-bar-scrolled-2700.png` — a lime tile running under the bar feathers out instead of meeting a hairline.

### 2. Mega panel — structure
- One glass shell for both menus, a floating panel (not a slab): `position:absolute; top: calc(100% + 8px);
  inset-inline: 0; margin-inline: auto; width: min(58rem, 100% - 2 * var(--gutter))` (928 px; centred under the
  centred nav at every lg+ width). Radius 20 px, padding 8 px. An invisible 8 px hit bridge (`::before`, `top:-8px`)
  covers the gap so the pointer can travel from the trigger into the panel without a close.
- Same height for both menus (the preview sets it, ≈ 440 px), so flipping Services ↔ Industries never resizes.
- Grid: `grid-template-columns: minmax(0,1fr) 17rem` → link area | preview. Link area padding `14px 12px 0`.
- Services link area — two columns, not three (balances 3 + 4 against 7, and stops the "three equal columns" look):
  - col 1: **Grow** (Performance Marketing, Social Media Marketing, SEO & AI Search), 18 px gap, **Brand**
    (Branding, Packaging Design, Video Production, AI Video Production)
  - col 2: **Build** (Web Development … IT Support & Managed Services, 7 rows)
  - footer row (link area only, bottom): hairline top `rgb(255 255 255 / .06)`, 48 px: left "All services →"
    (13 px / 500, `text-fg`), right a quiet human line in 13 px `text-fg-3`: "Not sure which? **Tell us the goal**"
    → /contact (the link part in `text-fg-2`).
- Industries link area: the 12 industries in 2 columns × 6 rows (no column label — the trigger already says
  "Industries"), then **Markets** (label) with Kerala · Kochi · Dubai · GCC · Riyadh · Qatar as plain inline links
  (14 px `text-fg-2`, 28 px line, 18 px gaps; the `markets` prop already exists — the GCC money pages get a desktop
  path from every page), then the footer row "All industries →" + "Real work where we have it, a playbook for every
  industry."
- Type:
  - column label ("Grow", "Brand", "Build", "Markets"): 12 px / 500, `text-fg-3`, sentence case, tracking .01em,
    `padding: 0 12px 6px` so it sits on the item text's left edge. No square, no blurb, no uppercase eyebrow.
  - item: 15 px / 400, line 20 px, row 40 px, `padding: 0 12px`, radius 10 px, `text-fg-2`. No dividers.
  - active item (pointer, focus, or the preview's current id): `text-fg` + fill `rgb(255 255 255 / .075)`.
    Instant on and off (no transition on the row at all; the global 180 ms default must not apply).
  - keyboard focus on a row: the active fill + `outline: 2px solid var(--color-blue-300); outline-offset: -2px;
    border-radius: 10px; box-shadow: none` (no 6 px glow ring inside the panel).
- Concentric corners: panel 20 px − 8 px padding = 12 px on the preview frame (`--radius-panel`), 10 px on rows.

### 3. Glass recipe (panel)
```css
.mega {
  border-radius: 20px;
  background:
    linear-gradient(180deg, rgb(255 255 255 / .055) 0%, rgb(255 255 255 / .015) 38%, rgb(255 255 255 / 0) 100%),
    rgb(11 14 26 / .66);                         /* mock: .66 keeps colour showing through; .74 if a page proves too busy */
  -webkit-backdrop-filter: blur(24px) saturate(170%);
          backdrop-filter: blur(24px) saturate(170%);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / .10),       /* top inner highlight (the "lip") */
    inset 0 0 0 1px rgb(255 255 255 / .07),     /* hairline edge, drawn inside so it never blurs */
    0 1px 2px rgb(0 0 0 / .30),                 /* contact shadow */
    0 24px 64px -16px rgb(0 0 0 / .60);         /* soft depth */
}
.mega::after {                                   /* faint grain, the existing 7 KB /noise.png */
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background: url(/noise.png) 0 0 / 192px 192px; opacity: .035; mix-blend-mode: overlay;
}
@supports not (backdrop-filter: blur(1px)) { .mega { background: rgb(11 14 26 / .96); } }
html[data-perf="lite"] .mega { backdrop-filter: none; background: rgb(11 14 26 / .97); }
html[data-perf="lite"] .mega::after { display: none; }
```
The gradient behind the panel: a page scrim, one static layer, sibling of `<header>` (not inside it). It dims
only, with no blur (mock D):
```css
.scrim {
  position: fixed; inset: 0; z-index: 40; pointer-events: none;
  opacity: 0; visibility: hidden;
  transition: opacity 120ms ease-out, visibility 0s linear 120ms;
  background: linear-gradient(180deg, rgb(4 6 14 / .58) 0%, rgb(4 6 14 / .40) 40%, rgb(4 6 14 / 0) 88%);
}
.scrim[data-open] { opacity: 1; visibility: visible; transition: opacity 180ms var(--ease-out-quint); }
```
The page is dimmed most under the bar and panel and is clear by 88% of the viewport height. Only the panel blurs.
- **Why there's no blurred scrim:** the profiler measured a full-viewport gradient-masked blur scrim at **+62% GPU main
  and +75% compositor** in a sweep on home. That blows the ≤ +20% budget, because the work wall animates underneath
  it. The blurred look (mock C: `rgb(4 6 14/.5)` + `blur(8px)`, mask `#000 0–45% → transparent 90%`) is an
  **optional** upgrade, allowed only if home pauses its wall/marquee/reels while `html[data-menu-open]` is set
  (profiler fix 7) and a re-run of `pw/navglass.js` stays ≤ +20%. Don't give it a floor: a 35% mask floor blurs the
  bright tiles at the bottom into halos, which reads as glow (v3 tell #4).
- `pointer-events:none`: the wheel still scrolls the page (and the 80 px rule closes the menu). The existing document
  `pointerdown` handler handles outside-click close.

Cost rules:
- `backdrop-filter` values are constants. Only `opacity` (and a ≤ 4 px `translateY`) animate. At any moment only one
  element has a backdrop blur: the bar plate while scrolled, the panel while open.
- Blur radius: 16 px on the bar, 24 px on the panel (the profiler measured +11–17% GPU for 20–40 px on the panel,
  inside budget). Never stack progressive-blur layers: each one re-samples the page every frame.
- Fading the glass: any `opacity < 1` on the glass element, or on an ancestor, lets the sharp page show through. In
  the mock (`m-root-self.png` / `m-root-anc.png`, both at .6) the two look the same. So the fade reads as the frost
  coming in. That's fine at 120–180 ms, and it's the cheap way to "animate" blur. Fade on the glass element or on its
  wrapper, but never animate the `blur()` value.
- Closed = `visibility:hidden` (not painted, so no backdrop cost) + `inert`.
- **Optional blurred scrim (only if it passes the gate above):**
  `.scrim { background: rgb(4 6 14/.5); mask-image: linear-gradient(180deg,#000 0%,#000 45%,transparent 90%) }`,
  plus `backdrop-filter: blur(8px)` under `(hover:hover) and (pointer:fine)` only, none under lite.

### 4. Right preview (keep, refine)
- Column 17rem (272 px). Frame: 4:5, radius 12 px, `box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06)` (a hairline
  that stops the image edge bleeding into the glass), `background: var(--color-surface-1)`.
- Content per item unchanged (SERVICE_FEATURE / INDUSTRY_FEATURE): real work image, the lime/cyan/sun/coral word
  tile where there's no work, and the reel poster for Video Production.
- Caption under the frame, `padding: 12px 4px 4px`: title 15 px / 500 `text-fg`; category 13 px `text-fg-3`;
  then a 10 px gap and the action line, 13 px / 500 `text-fg` + → (ArrowRight 14 px, nudges 2 px on hover, 220 ms):
  - `/work/*`, `/case-studies/*` → "View the case"
  - `/industries/*` (playbook fallback) → "Open the playbook"
  - `/services/*` → "See the service"; `/ai-videos` → "Watch the showcase"
  Internal links take →, not ↗ (↗ = off-site in the Button convention).
- The whole preview is one link (`prefetch={false}`). On hover, the arrow nudges 2 px and the title goes to white.
  The image doesn't zoom: the per-layer transform wrapper is one of the stacked layers the profiler tied to the GPU
  stall (cause 3).
- **Two slots, not a stack of 14** (profiler fixes 1 and 3). The frame holds exactly two layers, front and back.
  Each layer can show an `<img>` or a word tile (a CSS block, nothing to load). The radius and clip sit on the static
  frame wrapper, with `contain: layout paint`. The layers have no transitions of their own except the front
  layer's opacity.
- Swap: `token++`, then `await registry.get(id).ready` (the decoded image). If the token still matches, fill the
  back slot, then swap the roles: the new front fades 0 → 1 in **120 ms** (opacity only) over the old one, which
  stays at 1 underneath. The caption changes **in the same commit as the picture**, never before it. Until the new
  picture has decoded, the old one stays on screen, so there is never an empty frame. A word tile swaps at once.
- **Registry and preload:** a module-level `Map<id, {src, img, ready}>` that survives close/reopen. On the first
  `pointerenter`/`focus` of a trigger, before the intent delay, preload that menu's pictures:
  `im = new Image(); im.src = <exact loader URL>; ready = im.decode()`. The URL is Cloudinary
  `f_auto,q_auto,w_640,c_limit` for the 272 px slot at 2×. Measured ≈ 39 KB per picture (9 fetched, 354 KB in all),
  so Services ≈ 0.4 MB and Industries ≈ 0.25 MB more, because several pictures are shared. The default item gets
  `fetchPriority = "high"` and the rest `"low"`. After the first open, preload the other menu at idle.
- Reel: Video Production shows one still poster in the menu (`cldPoster(item, 640)`, one URL and one size). There's
  no `InViewVideo` in the menu and nothing that touches the site video budget. At most, play a muted loop after
  ≥ 600 ms of dwell, in the front slot.

### 5. Snappy: interaction model and budgets
The causes are ranked and measured in the profiler section above. In short: the preview is fetched on hover and shown
before it has loaded; the highlight is React state (a frame late, 3–4 frames at CPU 4×) plus 150 ms fades; a stack
of 14 layers triggered GPU stalls of 385–1435 ms; an RSC prefetch storm of 64 requests on open; no hover intent and
no persistence. New model:
- **Shell:** mount it on the first hover intent, focus or click of either trigger, then keep it mounted for the life
  of the page. Open and close are one `data-open` attribute, plus `inert` while closed. Both menus live inside, and
  `data-menu` picks which list is visible (the content crossfades in 120 ms, opacity only). Both lists render with
  fixed row heights, so the shell never resizes. Wrap the panels in `memo` with stable props and `useCallback`
  handlers, so a `menu` change re-renders only the header row.
- **Highlight: no React.** CSS `.row:hover, .row:focus-visible, .row[data-active]` with `transition: none` both ways.
  `data-active` marks the row whose picture is showing, so the highlight stays put while the pointer moves over to
  the preview. It's written directly in the row's `onPointerEnter`/`onFocus`: remove it from the old row, set it on
  the new one, and return early if the id hasn't changed. No rAF deferral (that adds a frame), no layout reads, and no
  `:has()` that depends on `data-active`. Only the preview id may go through React, in a memoised `<Preview>`; an
  imperative `previewRef.current.show(id)` also works.
- **Links:** `prefetch={false}` on every `<Link>` in the panel, the preview link included. Next 16 then skips hover
  prefetch too, so call `router.prefetch(href)` after ≥ 150 ms of dwell on a row, or on `pointerdown`.
- **Intent and timings:**
  | Event | Behaviour |
  |---|---|
  | pointer rests on a closed trigger | preload that menu's pictures at once; open after 100 ms (cancelled if the pointer leaves first) |
  | click / Enter / Space / ArrowDown on a trigger | open now; from the keyboard, focus the first row |
  | pointer moves Services ↔ Industries while open | switch at once (no delay); the shell stays and the content crossfades in 120 ms |
  | panel opens | shell: opacity 0 → 1 and `translateY(-4px)` → 0 in 180 ms `--ease-out-quint`; scrim: opacity in 180 ms; no scale |
  | row / preview switch | row at once; picture 120 ms after it has decoded; caption in the same commit as the picture |
  | pointer leaves bar + panel | close after a 120 ms grace (re-entry cancels it) |
  | close | opacity 1 → 0 in 120 ms ease-out (no slide), then `visibility:hidden` |
  | Esc | close now (same 120 ms fade) and return focus to the trigger |
  | route change / 80 px scroll | close (as now) |
  | reduced motion | everything at 0 ms, no transforms |
- Motion (`m.div`/AnimatePresence) comes out of the desktop panel, which now runs on CSS transitions driven by data
  attributes. The mobile sheet keeps Motion as it is.
- Optional, page-side (owned by home): while `html[data-menu-open]` is set, pause the work-wall ticker, marquee and
  reels that sit under the panel (profiler fix 7).

### 6. Accessibility
- Disclosure pattern (not ARIA `menu`): trigger `<button aria-expanded aria-controls="mega-services|mega-industries">`;
  the controlled region exists in the DOM once the shell mounts (render the shell `hidden` on first paint if
  `aria-controls` must always resolve).
- Keys: Enter/Space/ArrowDown open; in the panel ArrowDown/ArrowUp walk the rows in reading order (col 1 then col 2),
  ArrowLeft/ArrowRight jump between columns at the same row index (clamped), Home/End first/last row; Tab moves
  naturally (rows → preview link → footer links); focus leaving trigger + panel closes it; Esc closes and returns
  focus to the trigger. Focusing a row = pointing at it (highlight + preview).
- Closed shell is `inert` + `visibility:hidden` (out of the tab order and the accessibility tree).
- Contrast: rows `text-fg-2` #b4bcd6 on the glass over the brightest hero tiles (lime/orange) must stay ≥ 4.5:1 —
  the mock checks this at .66; if a real page fails, raise the fill alpha, not the blur.
- Preview word tiles are decorative (`aria-hidden`); the caption carries the text.

### 7. Acceptance
Re-run `pw/navprof.js` and `pw/navglass.js` on a **prod snapshot**, not :3111 (dev doubles the cost).
- Layout: at 1440, 1280 and 1024 the panel is centred under the nav, both menus are the same size, there's no resize
  on a flip and no horizontal overflow. Screenshots should match `m-svc-top-scrimD.png` / `m-ind-2700-scrimD.png`.
- Snappy: sweep the 14 service rows and the 12 industry rows at 40 ms per row, cold and warm, at 1× and CPU 4×.
  - The highlight lands on the event's own frame (≤ 16 ms, no React commit needed).
  - A preview swap takes ≤ 150 ms, with 0 "not loaded" swaps after the open.
  - No frame gap > 50 ms.
  - ≤ 2 preview layers.
- Open, close, reopen: 0 viewport RSC prefetches on open, no React mount and no image requests on reopen, close
  ≤ 250 ms.
- GPU main during a sweep ≤ +20% over today's solid panel.
- Keyboard: every row is reachable with Tab and the arrow keys, Esc returns focus, and the focus ring shows on rows.
- Reduced motion: no transforms, and state changes happen at once.
- 390: the header bar and the sheet look exactly as today, except the feathered edge on the plate (touch devices get
  no blur).

## 2026-09-29 ~21:55 · spec agent: spec done
- The spec above folds in the profiler's measured budget: a dim-only scrim by default, one glass surface at a time,
  2 preview slots, a preload registry, `prefetch={false}`, and a 120 ms close grace.
- Mock check: an opacity fade on the glass element (`m-root-self.png`) and on its ancestor (`m-root-anc.png`) look
  the same. In both, the sharp page shows through while the fade runs. So there's no backdrop-root trap to guard
  against; just keep the fade short.
- src is untouched. Mock + renders: scratchpad `navspec/mock/` (`mock.html`, `m-*.png`); scripts: `pw/navspec-bg.js`,
  `pw/navspec-mock.js`.

## 2026-09-29 ~21:40 · build agent: started
- Wait gate: fixc:chrome-ui has its result in the journal; src/components/layout last changed 20:46, so no wait needed.
- Plan: desktop menu moves out of Header.tsx into `MegaMenu.tsx` + `mega.module.css`. It is one glass shell, mounted on
  first intent and kept mounted. The highlight is data-active written in the event, with no React. The preview is a
  memoised component with 2 slots and a module-level decode registry. Links use `prefetch={false}` plus dwell/pointerdown
  `router.prefetch`. The bar gets the feathered gradient plate. The mobile sheet stays in Header.tsx, unchanged.

## 2026-09-29 ~22:15 · build agent: navbar rebuilt (src changed)
Files:
- `src/components/layout/MegaMenu.tsx` (new): glass shell, memoised Services/Industries panels, delegated
  highlight (`data-active` written in the pointer/focus event, no React), 2-slot `<Preview>`, preload registry
  (`Map` of `new Image()` + `decode()`, survives close), `preloadMenu()` + `preloadDefaults()`, arrow-key nav,
  Tab-out handling.
- `src/components/layout/mega.module.css` (new): the spec §3 glass recipe, rows 40 px / radius 10 with no transition,
  a 12 px preview frame with a static clip, a 120 ms fade-in on the incoming layer only, the lite + `@supports`
  fallbacks, and reduced motion.
- `src/components/layout/navTypes.ts` (new): the `NavService` / `NavIndustry` / `NavMarket` / `MenuKey` types.
  Header re-exports the first three, so `layout.tsx` is unchanged.
- `Header.tsx`: bar + wiring only; the mobile sheet (MobileSheet) is byte-for-byte as before. Nav items are 36 px pills
  (14 px / 500); the CTA is `<Button variant="lime" size="sm">` (44 px below lg next to the Menu button).
  - Menu state: `{menu, shown, fresh}` plus a `menuNow` ref for the handlers.
  - Intent: 100 ms on mouse, and it only opens from closed; the switch is instant once open.
  - Grace: 120 ms. A click within 500 ms of a hover-open keeps the menu open.
  - Touch opens on click only.
  - The shell mounts on first trigger pointerenter/focus.
  - Pointer entering the nav warms the two default pictures; the other menu is preloaded at idle after the first open.
  - `html[data-menu-open]` is set while a menu is open, so home can pause its wall (not wired on home; owned by home).
  - The dim-only scrim is a sibling of `<header>`.
- `header.module.css`:
  - The plate is feathered: `inset:0 0 -28px`, gradient .80 → .66 → 0, masked from 58 px, no hairline.
  - Blur is `16px saturate(170%)` only when scrolled, with no menu open, on a fine pointer.
  - Menu open: .94 with no blur. Touch: .96. Lite: .97.
  - The hide transform is now `-100% - 32px`, so the feather tucks away too.
  - New pill nav item / chevron / mark / scrim styles.

Checks (dev :3111, 1440, dpr 1):
- Highlight is on the next frame after the hover in 40/40 cases; median 7.6 ms, max 14–15 ms.
- 0 unloaded swaps; swap median 13 ms after the hover; at most 2 layers.
- Worst frame gap in the 40 ms sweeps: 16.8 ms.
- Open intent 100 ms; Services ↔ Industries switch 13 ms.
- Reopen: same node, 0 new requests. A fast pass along the nav opens nothing.
- Keyboard:
  - Enter focuses the first row. ↓ / → / End move as specified, and the preview follows focus.
  - Esc closes and returns focus to the trigger.
  - Tab out of the last link lands on the next nav item, with the menu closed.
- Layout: the panel is 928×442 and centred for both menus at 1440/1280/1024, with no clipped rows and no overflow.
- Reduced motion: transition 0 s, no transform, no layer animation.
- 390: plate .96 with no blur, the sheet keeps inert + focus return, 0 targets under 44 px, the shell is never mounted,
  and there is no overflow.
- tsc: no errors in these files (only 2 stale `.next/types` entries for deleted dev pages).

Prod snapshot (`navbar-snap` re-synced, `npm run build` OK, `:3250`), navglass `after-glass`, sweep phase:
- GPU main 296 ms/s, against 319 for the old solid panel (-7%; budget +20%).
- Viz 139, against 141.
- gapMax 17 ms, 0 frames over 34 ms.

## 2026-09-29 ~22:10 · build agent: prod acceptance (navbar-snap rebuilt, `npm run build` incl. TypeScript OK, :3250 stopped after)
The close fade was trimmed from 120 to 100 ms (shell + scrim), so grace + fade stays under 250 ms including frame latency.
Measured with `pw/navnew.js` (new DOM; navprof's highlight probe keyed on the removed markup), 1440×900 dpr 2, home page:

| metric | before (prod 1×) | after prod 1× | after prod CPU 4× | target |
|---|---|---|---|---|
| hover → highlight on screen | med 22 / max 878 ms (React commit +1 frame, 150 ms fade) | active on the next frame 63/63, med 6–7 / max 15 ms | 63/63, med 4.5–6.5 / max 15 ms | ≤ 16 ms |
| preview swap after hover | blank card, 84–354 ms to picture | med 10 / p90 18 / max 20 ms (Services), 0 unloaded | med 19–20 / max 67 ms, 0 unloaded | ≤ 150, 0 unloaded |
| preview layers | up to 14 | 2 | 2 | ≤ 2 |
| worst frame gap in 40 ms sweeps | 850 ms (GPU stall) | 16.8 ms | 16.8 ms | ≤ 50 |
| RSC prefetches on open | 64 (Services) / 52 (Industries) | 0 | 0 | 0 |
| reopen | full remount, pictures refetched | same node, 0 requests | same | no remount/requests |
| leave → gone | 321–357 ms (444 at 4×) | 233 ms (close attr at 122) | 298 ms, measured before the 100 ms fade trim; not re-run | ≤ 250 |
| Services ↔ Industries | hard swap + height jump | 10 ms, same 928×442 box | 45 ms | instant |
| fast pass along the nav | flashes S → I → S | 0 opens (100 ms intent) | 0 | none |
| GPU main during sweep (navglass) | 319 ms/s (solid panel) | 296 ms/s (-7%) | — | ≤ +20% |

Later RSC requests are only the intended 150 ms dwell / pointerdown prefetches of the pointed row.

## 2026-09-29 22:01 · verify agent: started (read-only on src)
- Fresh prod snapshot `navbar-snap2` (rsync of the working tree now), `npm run build`, `next start -p 3251`, killed after.
- Re-running the BEFORE protocol (navprof phases: open, fast-cold 40 ms, fast-warm reverse, slow 250 ms, close,
  reopen-fast, close2, flip, nav pass; 1440×900 dpr 2; home 1× ×3, /contact 1×, home CPU 4×) with a probe keyed on
  the new DOM (`pw/navprof2.js` + `pw/navan2.js`), then shots 1440/390, keyboard, reduced motion, console.

## 2026-09-29 22:25 · verify agent: BEFORE / AFTER on a fresh prod snapshot (verdict FAIL: 2 small fixes)
Snapshot `navbar-snap2` (rsync 22:01; MegaMenu.tsx md5 592a5630…, Header.tsx 0b5152d1…, mega.module.css 59e2fe59…,
header.module.css 04987eab…). `npm run build` OK incl. TypeScript. The first attempt failed on a transient
`next/font/google` fetch (Lora, brand-studies); the retry was clean, so it's not the navbar. `next start -p 3251` was stopped after.
Protocol = navprof.js phases unchanged (1440×900 dpr 2, 40 ms fast cold + warm reverse, 250 ms slow, close, reopen-fast,
close2, flip, nav pass), with the probe re-keyed to the new DOM: `pw/navprof2.js` → `pw/navan2.js` / `pw/navagg.js`. Raw data is in `navbar-prof/v2-*.json`.
"On screen" = the frame whose rAF already sees `data-active`, measured from the event timestamp. The BEFORE formula
(first frame timestamp after the write) reads 24 / 32 on a synchronous write, because it skips the very frame that paints it.

| scenario (fast sweeps) | highlight on screen med / max | row lit in next frame | preview | pointer on trigger → panel | leave → fully gone | worst frame gap | script / hover | RSC on open + per sweep run |
|---|---|---|---|---|---|---|---|---|
| prod home 1× Services (3 runs) | 22 / 878 → **7 / 16** | 123/123 | blank card 124–141 → **0 unloaded**, swap 12 / 21 | 14 (no intent) → 108–115 (100 ms intent) | 336 → 244–276 (med 261) | 850 → **17** | 2.5–4.0 → 1.4–2.6 | 64 + 37 → **0** + 9 (final-row dwell) |
| prod home 1× Industries | 23 / 31 → 7 / 16 | 105/105 | 129–250 → 0, 12 / 21 | 14 → 108–114 | 336 → 235–261 (med 244) | 17 → 17 | 2.1–2.6 → 1.5–2.3 | 52 + 20 → 0 + 9 |
| prod /contact 1× Services | 26 / 31 → 8 / 16 | 41/41 | 8 blank 84–100 → 0, 12 / 21 | 15 → 106 | 340 → 244–259 | 17 → 17 | 2.0–3.0 → 1.2–1.9 | 64 + 36 → 0 + 9 |
| prod home CPU 4× Services (2 runs) | 63–69 / 159 → **7 / 16** | 82/82 | 675 → 0, 19 / 30 | 66 → 118–138 | 444 → 258–282 (med 277) | 83 → 17 (open phase 50) | 11.8–13 → 4.8–8.9 | 36 + 15 → 0 + 9 |
| prod home CPU 4× Industries | 64–74 / 92 → 8 / 16 | 70/70 | 222 → 0, 19 / 31 | 54 → 113–129 | 390 → 259–278 | 50 → 17 | 10.7–11.6 → 5.0–8.4 | 48 + 5 → 0 + 9 |
| dev :3111 (1 run) | 47–53 / 64 → 7 / 15 | 76/76 | 190–354 → 0, 13 / 21 | 30 → 111–116 | 360–369 → 247–261 | 33 → 17 | 6–8.6 → 2.8–3.8 | 0 → 0 |

- Other checks:
  - At most 2 preview layers everywhere. 0 swaps waited > 150 ms.
  - Blank preview: 2 of 7 cold first opens (Services) polled an empty frame for 15–30 ms. It never happened on reopen or switch.
  - Fast pass along the nav: 0 opens. Flip test: opens once, where the pointer rests.
  - Reopen: same node, 0 requests (navnew cross-check). Services ↔ Industries switch: 25 ms by coarse CDP polling.
- GPU (`navglass` as built, sweep): CrGpuMain 288 ms/s vs 319 for the old solid panel (-10%). Renderer main 154 vs 274.
  60 fps, max frame gap 17 ms.
- Close, sampled every frame (`pw/navclose.js`, 5 runs at 1× and 5 at 4×): the fade starts ~175 ms after leave, drops below 50% at ~210 ms and below
  10% at ~243 ms, and reaches 0 at **257–262 ms**. The builder's 233 ms started its clock at handler time, which skips the ~10–13 ms rAF-aligned dispatch.
- Event Timing (pointerover → next presented frame): 24–56 ms, the same distribution as BEFORE. Handler time ≤ 2.5 ms, so
  the rest is the headless presentation pipeline.
- Layout: 928×442, centred at 1440 / 1280 / 1024, same box for both menus, nothing clipped, no overflow.
- Keyboard:
  - Tab reaches Services. Enter, Space and ↓ open the menu and focus the first row. ↓↑←→ Home End work.
  - The preview follows focus. The row focus ring is a 2 px blue outline with no glow.
  - Esc closes and returns focus to the trigger (aria-expanded false). Tabbing past the preview lands on Industries with the menu closed.
- Reduced motion: opacity 1 on the first frame, transform none, all transitions ≈ 0.
- 390:
  - The sheet opens with focus on Close. main and the header are inert. The shell is never mounted.
  - No overflow and no targets under 44 px. Esc returns focus to Menu. The plate has no blur.
  - The MobileSheet code is identical to the pre-rebuild version.
- Console: 0 errors on home, /contact, /work, keyboard, reduced motion and 390. There are 2 Chrome warnings ("CSS preloaded but not used"), which come from the
  dwell prefetch and are benign.
- Look (`navverify/d-*.png`, `d2x-*.png`): a premium frosted panel with page colour bleeding through, clean type, no tiles, glows or clutter,
  and the right-hand preview kept. The scrolled bar feathers out under the frost. It reads as refined, not AI-made.

Problems (fix, then re-run `navclose.js` + `navcontrast.js`):
1. **Close misses ≤ 250 ms**: fully gone at 257–262 ms (1× and 4×). Fix: `src/components/layout/Header.tsx:115`
   `const GRACE_MS = 120;` → `const GRACE_MS = 90;` (≈ 230 ms; keep the 100 ms fade).
2. **Caption contrast fails over light page areas** (the glass lets the /contact beige form card through). Measured with `pw/navcontrast.js`:
   - `.capCat` "E-commerce store": 2.8:1. `.note` worst 2.8:1. `.label` 3.9–4.5:1 (TBJ, Welt).
   - Raising the fill to .78 still gives 3.7:1.
   - Fix: in `src/components/layout/mega.module.css`, set `color: var(--color-fg-3)` → `color: var(--color-fg-2)` in `.label` (l.144), `.note` (l.236) and `.capCat` (l.331).
   - With that change every case measures ≥ 5.1:1 and the glass stays at .66.
3. Optional:
   - `.all`, `.market` and `.noteLink` still take the global 6 px blue focus glow. Add
     `.all:focus-visible, .market:focus-visible, .noteLink:focus-visible { box-shadow: none; }`.
   - Note, no fix needed: a cold first open can show the caption over an empty frame for 15–30 ms while the default picture decodes.

## 2026-10-02 22:30 · lead: current behaviour (menu slider rebuild, run wf_da6d0166-0f0)

This supersedes the keyboard and preview notes above where they differ. Source of truth: the header comment in
`src/components/layout/MegaMenu.tsx`; the slider spec is `docs/progress/work-slider-spec.md` §6.3.

- **Keyboard:** Enter, Space or ↓ on a trigger opens the menu and focuses the first row. The rows are **one tab
  stop** (roving `tabIndex`): ↓↑←→ Home End walk them, and focusing a row is pointing at it (highlight + preview).
  Tab leaves the rows for the lit row's preview link (its bar pauses) and then its Previous/Next arrows; ←/→ on the
  preview step it, and a step by hand is announced ("2 of 8: TBJ, Brand mockup"). Shift+Tab from the rows returns to
  the trigger with the menu still open. Esc closes and returns focus to the trigger.
- **Preview:** a slider. Opening lights no row and slides through recent work ("Recent work" chip); a row shows its
  first piece at once, the next pushes in after 0.8 s, then every 2 s, one bar per piece. Holds on the pointer over
  the preview, keyboard focus in it, reduced motion, Data Saver, 2 GB of memory or less and `?motion=off`; arrows
  are 28 px chips inside 44 x 44 px buttons.
- **Requests:** the menus' pieces are one static file, `/nav-previews.json`, fetched once on the first menu intent
  (not in the page HTML). Reopening fires 0 requests.
- **Re-check, 2 Oct 2026 (reverify-1 on prod snapshots, /about 1440 dpr 2; axe from the menu fixer's 21:24 run):** hover to first paint Chromium median
  16.0/16.2 ms vs the old menu's 16.2/16.3; WebKit 6/6 vs 6/6; lit on the next frame 68/68; open 115 ms; close 208
  to 228 ms; first step 803 to 831 ms, then every 2.03 s; 0 layout shifts over full sweeps; axe 0 violations in
  Chromium and WebKit with the preview held.
