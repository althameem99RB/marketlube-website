# Work sliders: audit (H14)

Audit for the founder's request of 30 Sep 2026: "in several common section, we are showing our old works, so can we make that, automatically slider type image something? ... fluid, very smooth, auto scroll, elegant, best library, no slowing down ... show our works, not just one or two". Screenshots: `docs/research/slider-shots/founder-8.png` (home "Five steps. No black boxes.", Create step: Kursii, Moto Craze, Tea Today) and `founder-9.png` (home services bento: Tailor on Wheels, Kursii, Proteinuts).

Read-only audit. Nothing in `src/` was changed.

## 1. Method

- Crawled the dev server (:3111, review mode, so concepts and ZAJEL are visible) with Playwright/Chrome at **1440×900** and **390×844**: `/`, `/services`, all 14 `/services/<slug>`, `/industries`, `/industries/real-estate`, `/industries/education`, `/about`, `/work`, `/work/kursii-seating-brand-identity`, `/case-studies`, `/case-studies/branding`, `/case-studies/xale`, `/blog`, one post, `/digital-marketing-agency-dubai`, `/digital-marketing-agency-kerala`, `/careers`, `/ai-videos`, `/people/althameem-ali` (64 page loads). `/work` at 1440 never reached DOMContentLoaded within 90 s in dev Chrome (twice; 1.18 MB of HTML, 390 loaded in 20 s); it is an archive page (KEEP), so nothing below depends on it.
- For every `<img>`/`<video>`: section, rendered size, aspect, `loading`, `sizes`, aria-hidden, and the page's LCP element before any scroll.
- Data: `scratchpad/slider-audit/data/*.json`, readable digest `scratchpad/slider-audit/summary.txt`, library dump `scratchpad/slider-audit/inventory.json`, 113 section screenshots in `scratchpad/slider-audit/shots/` (e.g. `home-1440-03-Fourteen-disciplines…`, `home-1440-x-…step-create…`, `home-1440-13-Let-s-grow-.jpg`, `about-390-01-…`, `services_branding-1440-02-What-s-included.jpg`). Scripts: `scratchpad/pw/slider-crawl.js`, `slider-perf.js`.
- Scratchpad = `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad`.

## 2. Candidates: CONVERT or KEEP

Sizes are rendered CSS px (1440 / 390). "Shared" = the same component on more than one route.

### CONVERT (priority order)

| # | Where | Component | Shows now | Shared | Size, aspect | LCP? | Why convert |
|---|---|---|---|---|---|---|---|
| C1 | Every page, closing CTA ("Let's grow.", "Not sure where to start?"…) | `src/components/sections/CTABand.tsx` (18 route templates: most of the 114 URLs in scripts/routes.json; not /contact, /careers or the legal pages) | 2 works fixed: Bosq 3D film (a **playing video** on every page) + Tea Today cup, plus the indigo "hi" tile | Yes, the most common reference point on the site | 1440: tall tile 276×494 to 276×708 (height follows the copy) + 276×242 to 349; 390: three 108×108 squares | No (bottom of page) | Same two old works on every URL. A drift of stills would also remove a video decode from every page view. |
| C2 | Home, "Five steps. No black boxes." Create / Launch / Scale (founder-8) | `src/components/home/process/visuals.tsx` (`STEP_LOOKS`), in `ProcessStory.tsx` | Create: Kursii, Moto Craze, Tea Today. Launch: Skymark, Hiline. Scale: accounts dashboard. Caption "Our work: Kursii, Moto Craze and Tea Today identities" | Home only, but it is the "how we work" reference | 16:9 frame about 770×433. Create: 511×237 + 253×190 ×2; Launch 509×433 + 255×241; Scale 509×433. 390 (rail card): 197×90, 96×72 ×2 | No (top ≈ 14,500 px / 7,700 px) | Founder's example. Six fixed pictures, all 2023–24. |
| C3 | Home services bento, "Fourteen disciplines. One team." (founder-9) | `src/components/home/ServicesBento.tsx` + `ServiceVisual.tsx` (`SERVICE_LOOK`) | 9 fixed works (dashboard KV, Tailor on Wheels, Kursii, Proteinuts ×2, Bosq video, Hiline, accounts CRM, ReelsBuddy board) + 1 Unsplash (app dev) + 4 word blocks (seo, ai video, ui/ux, it support) | Home only; the services reference point | 1440: 200/308/416/524 × 304 (19rem), aspect 0.66 to 1.72; 390: 171×171 (1:1, one pillar tab at a time) | No (top 2,795 / 2,398 px) | Founder's example. One old work per service. The "ai video" block's reason ("No real AI films on file yet", ServiceVisual.tsx) is out of date: 15 real films exist. |
| C4 | `/about` hero film strip | `src/app/about/_components/WorkStrip.tsx` (CSS `Marquee`, 90 s fixed duration) | 10 hand-picked works + 5 colour word tiles | About only; the company's "our work" reel | 1440: 340 px tall (211 to 486 wide, aspect clamped 0.62 to 1.45); 390: 176 px tall | **Yes at 390**: LCP = `kursiiHero` tile, lazy, 252×176, inside the moving strip | Already a slider but hard-coded and old. Needs the library feed and a constant px/s pace (a fixed 90 s duration speeds up as tiles are added). LCP needs care (section 5). |
| C5 | `/services/<slug>` "What's included" gallery | `src/app/services/_components/Included.tsx` + `looks.ts` (`gallery`) | 3 fixed pictures per service (branding: Kursii, Moto Craze, Tea Today) | 14 service pages, one template | 1440: 496×310 (16:10) + 242×182 ×2 (4:3), sticky beside the list; 390: three 113×135 | No (top ≈ 2,650 / 2,450 px; LCP is the summary paragraph on every service page) | /services/branding shows only 2023–24 identities above the new brand studies strip. A per-service feed makes new work appear on its service page automatically. |
| C6 | Location pages "What we run in <city>" | `src/components/sections/LocationPage.tsx` `ServiceItem` + `places/markets.ts` `serviceArt` | One fixed work per service (Kerala 6 pictures + word blocks, Dubai 3) | 6 location pages | 1440: 419×314 (4:3); 390: 80×80 list rows | No | Same "one old work per service" pattern as C3. Lower priority; phones stay static (80 px rows). |
| D1 | Phone menu sheet "Recent work" | `src/components/layout/Header.tsx` `SHEET_WORK` | 5 hard-coded (Kursii, Tea Today, Proteinuts, Hiline, Moto Craze) | Every page (phones) | 144 px wide, 4:5, swipe row | No | **Data only, no auto motion** (a menu should not move). Labelled "Recent work" but shows the oldest work. Feed newest first from the same rules. |

### KEEP (one-line reasons)

| Where | Component | Shows | Reason |
|---|---|---|---|
| Home hero work wall | `WorkWall.tsx`, `wall/*`, `content/wall.ts` | 45 tiles (≈30 works) | Hero and LCP at 1440 (`teaHero`); already a drifting wall; wall.ts belongs to the case-study run. |
| Home manifesto pills | `HomeIntro.tsx` | 3 tiny inline pictures (106×54) | Typographic ornament, too small to carry a slider. |
| Home showreel | `ShowreelScene.tsx` | 1 film, 1440×900 | A film, pinned scene. |
| Home reels strip | `ReelsStrip.tsx` | 8 reels + 2 words, 216×384 (9:16) | Already a moving rail with one playing video; video, not stills. |
| Home AI teaser | `AiVideosTeaser.tsx` | 4 (xl) to 6 (phones) films | Already fed automatically from `ai-videos.ts`. |
| Home selected work | `WorkRail.tsx` | 8 featured projects, 573×430 | Already a pinned rail fed by `featured`. (Content note: every featured project is 2023–24 work.) |
| Home proof | `ProofStory.tsx` | case studies + stores | Page-specific proof with figures. |
| Home numbers | `StatsPresence.tsx` | 2 Unsplash place photos | Places, not work. |
| Home industries | `IndustriesProof.tsx` | 8 industry tiles | Industry tiles (brief says keep). |
| Home insights, blog, posts, "Read this before you brief us" | `LatestInsights.tsx`, blog covers | post covers | A cover belongs to its post. |
| Process: Discover, Strategise | `process/visuals.tsx` | 2 Unsplash, captioned "Illustrative photo" | No real work exists for research and planning; never fake it. |
| /services and /industries phone hero strips | `HeroStrip.tsx` | 2–3 tiles, 113×135 | Hero media stays static. |
| /services pillar rows | `PillarSection.tsx` | 14 thumbs 296×197 / 96×96 | Index rows; 14 moving thumbs would be noise. |
| /services/<slug> hero wall | `HeroWall.tsx` | 3 works + word, 524/308/200×320 | Hero media stays static (not the LCP today, keep it that way). |
| /services/<slug> proof | `ServiceWork.tsx` | case study + tagged projects | Page proof; owned by the case-study run. |
| Brand studies strip | `BrandStudiesStrip.tsx` | 6 thumbs, 205×128 | Already fed from `brandStudies`; all six fit one row. Revisit if the list passes six. |
| /about crafts | `Crew.tsx` | 4 works + 1 Unsplash, 849×432 | One representative picture per craft; page-specific. Optional later. |
| /about story and office, /careers, location photos and sibling tiles, `StatsPresence` | various | Unsplash places | Not work. |
| Location hero work tile | `LocationPage.tsx` `WorkTile` | 1 work, 311×556 | Hero (the 390 LCP there is the place photo). |
| Location proof rail | `LocationPage.tsx` `ProofRail` | projects by market | Page-specific, already rule-fed. |
| Industry pages (cover, cases, work) | `src/app/industries/**` | per industry | Hero or page proof; owned by the case-study run. |
| /work, /work/<slug>, /case-studies, /ai-videos | archive and detail | many | Page-specific. |
| Mega menu previews, 404 wall | `MegaMenu.tsx`, `not-found.tsx` | 1 per row, 2×2 | Hover feedback; a rarely seen page. |

Dead code: `src/components/home/ProcessStack.tsx` is not imported anywhere; the live process is `process/ProcessStory.tsx`.

## 3. The work library

Live-safe sources: `realProjects` (`real: true`), `brandStudies` minus the proposal, live AI films, and case studies only by opt-in (see section 6). 83 distinct media keys are used by the 26 real projects (15 of them video). Concepts: 33 projects (`concepts-a` 15, `concepts-b` 18), all `real: false` with mock art and no media; filter on `p.real` so they are out on review too.

| Category | Items (live-safe) | Media | Aspect | Notes |
|---|---|---|---|---|
| Branding / identity | **5 brand studies** (Damascas, Ynad Mount Resort, Tagus Global, Clarix Education, TBJ): 68 pages, 5 covers + 28 application mockups, thumbs 960w in `/case-studies/branding/thumbs/`. **4 projects**: Kursii 7, Tea Today 6, Moto Craze 6, Evergreen print 5 | images | brand pages 1.54 to 1.6; projects 1, 1.279, 1.429 | Welt International is a proposal (noindex): exclude. Application pages must be captioned as mockups (brand-studies.ts rule). 10 more Kursii/Tea keys sit in media.ts outside any gallery, so rules can't see them. |
| Packaging / print | Proteinuts packaging 6, Tea Today packaging 5; brand pages with packaging (Ynad amenities, door hangers, linen; Tagus cartons) | images | 1, 1.279, 1.6 | |
| Websites | Skymark 2, Hiline 2, Moto Craze 1 (device mockups); Clarix 8 and DiYES 11 captures (case studies, opt-in); Hiline, Luxart, Yesjay, Skymark, Big Deals studies queued (assets already in `public/case-studies/`) | images | mockups 1; captures 1.6 desktop, 0.46 phone | |
| E-commerce | The Healthy Sugar Company 6, Furnixr 6, Proteinuts store 2 | local webp | 1.6, 0.462, 0.53 long, 1 | THSC and Furnixr are founder-reported builds, un-featured. |
| CRM / software | Branch Accounts CRM 1; ReelsBuddy platform 4 screens (reports, projects board, hiring, leads); Xale site captures | images | 1; captures ≈1.6 | Xale is built by Xale Private Limited ("the team behind Marketlube", never "owned"). |
| SEO results | Clarix guide, Xale page (projects with `caseStudy`) | local webp | 1.6 | |
| Social creatives | 8 projects, 10 images (Big Deals, Evergreen ×2, Blaze ×2, Tailor on Wheels, Defzen, Kuruva, Willmount, Shine); Willmount "our grid" (opt-in); Damascas social templates page | images | 1 | Instagram profile/grid mockups. |
| Video / reels | Skymark reels 6, Brand Reels 5, Proteinuts film 1 = 12 video keys | video → first-frame still (`cldPoster`) | 9:16 ×9, 16:9 ×3 | "Brand Reels" has no named client: caption the craft only. |
| Ads | VONA: 6 Meta ad cuts + 1 ad frame (opt-in); Evergreen film (we ran its ads) | mp4 + webp posters | 9:16 | `performanceDash` has no project or client: exclude from rule-fed slides. |
| AI video | 15 films, all with poster webp; clients Selvi Furniture 11, ZAJEL 1 (credit approved, B18), Ynad 1, Tailor on Wheels 1, none 1 (`lounge-chair-in-the-round`) | posters | 9:16 ×9, 16:9 ×3, 3:4 ×3 | Real `date` per film (2 Jun 2025 to 22 Sep 2026). |
| 3D product films | Bosq 3 (plus 9 frames and a 1.69 composite in the case study), Evergreen 1 | video → still | 9:16 | "3D render", never "AI", "shoot" or "on set". Bosq grey film opens dark: use red or lime for stills. |
| Excluded | `performanceDash`, `brandingKV`, `videoKV`, `woodux` (no project, no client to caption); `accoundingsDashAlt`, `proteinMobileAlt` (byte duplicates); every Unsplash photo; ZAJEL case-study images (all Unsplash); concepts; the Welt proposal | | | |

**Newest first:**
- AI films: `date` (real export dates). Case studies: `published` / `modified` (ISO). Both clean.
- Brand studies: **no date field**; array order is curated (Kerala, Gulf, education, music, proposal last), not recency. They are the newest branding work, so rank them as a block ahead of the 2023–24 projects. A small content patch adding `added?: string` (ISO) would make it exact.
- Projects: no date. `year` is an estimate (`// year: verify`; `yearVerified` on 3), `updated` is unset on all, and registry order is append order (2026 stores and SEO sit last). Sort by `year` desc, then registry index desc. Use the year only as a sort key; never display an unverified year (`projectYear()` rule).

## 4. What feeds each slider

Build the slides once, on the server, by rules (section 6). Captions use the site's "Client · what" form, and "what" names the craft.

| Slider | Feed (rules) | Pool now | Motion |
|---|---|---|---|
| C1 CTA band (every page) | All categories, stills only, newest first, one client never twice in a row, at most 2 per client, cap about 24. Optional `feed` prop so a page can bias it (service, industry or market); the default is "all". | ≈ 60+ | **Drift.** lg: the tall tile becomes one vertical column drifting upward (or a horizontal strip across both columns; designer's call); keep the "hi" tile static. Below lg: the 3-square row becomes one horizontal strip of squares. No video. |
| C2 Process Create | Brand studies, identities, packaging, social creatives, video stills (the Create outputs: brand & creative, website or CRM build, shoots & edits) | ≈ 50 | Keep the colour block and the 3-cell mosaic; **relay**: one cell at a time slides to its next work (see section 5). |
| C2 Process Launch | Websites and stores (device mockups + opt-in live-site captures) | ≈ 20 | Relay in its 2 cells. |
| C2 Process Scale | Dashboards and CRM screens, SEO result pages (Clarix #1 guide, Xale), social growth (Willmount grid, opt-in) | ≈ 8 | Relay in its 1 cell. |
| C3 Bento tiles | Per service: `projects.filter(real).filter(p => p.services.includes(slug))` + `brandStudies` by `services` + opt-in case-study slides by `services` + AI films for `ai-video-production`. Branding: brand studies first, then Kursii / Tea Today / Moto Craze / Evergreen. Packaging: Proteinuts, Tea Today, Ynad, Tagus. Social: 8 accounts + Willmount + Damascas templates. Video: reel and Bosq/Evergreen stills. AI video: 15 posters (replaces the word block). Web: Hiline, Skymark, Moto Craze + opt-in sites. E-commerce: THSC, Furnixr, Proteinuts. CRM and custom software: accounts CRM + ReelsBuddy screens. Performance: VONA ad frames (opt-in) + Evergreen film still. | 3 to 25 per tile | **Relay** across the section: one visible tile changes at a time. Word blocks for seo, ui/ux and it support stay (they carry the colour rhythm). App development stays a placeholder or word block: the service is gated ("Needs 2 shipped apps with store links"), so mobile *websites* must not stand in for apps. |
| C4 About strip | All categories, newest first, client-interleaved, with the five colour word tiles kept in the run | ≈ 60+ | **Drift** (calm engine), constant px/s. |
| C5 Included gallery | Same per-service feed as C3 | 3 to 25 | Relay in the big cell and the two small cells. IT support keeps its illustrative photos (no real work). |
| C6 Location services grid | C3's per-service feed filtered by market (`india` / `gulf`, as `serviceArt` does now) | small | Relay from md up; phones keep a static first slide in the 80 px rows. |
| D1 Phone menu "Recent work" | Newest 6 across categories, one per client | 6 | None (swipe row as now). |

## 5. Motion, performance and accessibility

**Library choice.** The in-house engine (`src/components/home/marquee/engine.ts`) is the best fit and adds 0 KB. At rest it hands the drift to a Web Animations `transform` animation (compositor), sleeps offscreen (IntersectionObserver) and in hidden tabs, sizes copies with a ResizeObserver, eases to a stop on hover and keyboard focus, and has a pause hold. Embla AutoScroll and Splide AutoScroll write the transform from a requestAnimationFrame loop (main thread every frame). Swiper's continuous mode chains CSS transitions slide to slide, jumps at each loop and is a much larger bundle. Nothing measured better, so no new dependency.

**Measured (dev build, 1440, 5 s windows; indicative, compare rows with each other):**

| State | Script ms | Style ms | Layout count |
|---|---|---|---|
| FAQ region, no marquee, idle | 17.6 | 16.0 | 0 |
| Client strip in view, idle (WAAPI drift) | 21.1 | 88.9 | 2 |
| About CSS marquee in view, idle | 12.8 | 22.0 | 1 |
| FAQ region, 20 wheel steps | 22.2 | 18.5 | 12 |
| Client strip in view, 20 wheel steps (scroll boost on) | **41.3** | 31.4 | 8 |

At rest, scripting matches the baseline (no per-frame JS). While scrolling, the client strip's **scroll boost** adds about 19 ms of script per burst: the gsap.ticker path. The brief says nothing may run per frame on the main thread while the page scrolls, so work sliders must run the engine with the boost **off**.

**Generalise the engine** (it lives in `src/components/home/marquee/`, editable):
- Options `speed: { wide, narrow }` (px/s), `boost: boolean` (default `true` keeps the client strip unchanged), `lean: boolean`. With `boost: false` there is no scroll listener at all. With `lean: false` there are no skew writes and the lean wrapper can go.
- Calm pace for work: about 32 px/s wide, 24 px/s narrow (tune by eye). The pace is fixed in px/s, so adding work never speeds the row up (the about strip's fixed 90 s duration does).
- Hover, focus and pause keep the existing roughly 200 ms eased stop (main thread for about 12 frames, only on that interaction).
- Put the shell in a new `src/components/work-slider/` (`WorkDrift.tsx`, `WorkRelay.tsx`). `VelocityMarquee.tsx` shows the pattern: first copy server-rendered with real alt text, duplicate copies mounted after hydration with `aria-hidden` + `inert`, pointer-move hover gating, focus-to-item, and a quiet pause control in the caption line.

**Relay (mosaics: C2, C3, C5, C6).** Each cell holds its slide list. One section-level `setTimeout` chain (no rAF) advances **one visible cell at a time**, every 3 to 4 s, in reading order. The slide change is a WAAPI `transform` (incoming `translateX(100%)` to 0, outgoing to about `-30%` under it, 800–900 ms, ease-in-out); on phones inside a swipe rail (the process cards), use `translateY` or opacity so the motion never competes with the horizontal swipe. Only the current and next image of a cell are in the DOM or decoding. The chain pauses on hover, `focus-within`, the pause control, offscreen and in a hidden tab.

**Budgets.**
- Stills only inside sliders: film and reel first frames via `cldPoster` or the AI posters, never `<video>`. This also removes the Bosq video that now plays in the CTA band on every page.
- `next/image` through the global loader. Tiles have a fixed height with width = height × ratio, so `sizes` is an exact px value per tile (e.g. `(min-width: 1024px) 420px, 240px`). `loading="lazy"`, `decoding="async"`. Aspect is reserved from `ratio`, so there is no layout shift; duplicates only grow the track inside `overflow: hidden`.
- **At most one moving slider in view on phones** (mobile plan §2 rule 6: "≤ 1 marquee in view"). `html[data-perf=lite]` and `prefers-reduced-motion`: no drift and no relay. Drifts become a static, swipeable snap row; relays show their first slide.
- LCP: every converted spot except C4 sits at least one screen below the fold at both widths, and the service pages' LCP is the summary text. **C4 is the exception**: at 390 the about strip's first image is the LCP (lazy, 2.56 s in dev). Either give its first two tiles `priority` (eager, `fetchpriority="high"`) and start the drift only after `load` (the LCP paints in place), or move the strip below the hero on phones. The hero-static rule says the second option is the clean one; the founder sees the strip first on phones today, so it is his call.

**Accessibility (WCAG 2.2.2).**
- Pause on hover and on keyboard focus (engine holds), plus a visible pause/play `<button aria-pressed>` in the caption line. It is 44 px on phones (mobile plan M1), like the current `Marquee.tsx` control (`size-11`).
- Reduced motion shows no auto motion (see budgets).
- Duplicates are `aria-hidden` + `inert`, and the first copy carries real alt (the media alt, or "<client> <what>").
- Relay cells inside an existing link (the bento tiles) stay decorative (`alt=""`; the tile's link text names the service), as today.

## 6. Build notes and patches for other owners

**Selection module (new, server-only): `src/lib/work-slides.ts`.** Import `projects` from `@/content/projects` (IS_LIVE), `linkableCaseStudies` from `@/components/case-studies/linkable`, `brandStudies`, `aiVideos` / `isLiveAiVideo`, `media`. Export plain data: `{ id, src, alt, ratio, client?, what, href?, cats[], services[], market?, rank }`. Rules:
1. `projects.filter(p => p.real)`: cover + gallery `MediaArt`. Video keys become `cldPoster` stills. Client = `p.title`, and no client when `client` contains "(" (as `project-meta` displayName does). `href` = `projectHref(p)`.
2. `brandStudies.filter(b => !b.proposal && !b.noindex)`: the thumb plus `role === "application"` pages, captioned "<name> · <item> mockup". `href` = `brandStudyPath`.
3. `aiVideos.filter(isLiveAiVideo).filter(v => !v.concept)`: poster; "<client> · AI film", or "AI product film" without a client. `href` `/ai-videos`.
4. Case studies: **opt-in only** (patch below).
5. Drop Unsplash, duplicate srcs and the excluded keys; interleave clients; cap per client; newest first (section 3).

Never import it from a `"use client"` module (`scripts/seo-lint.mjs` "client-env" fails the build). So `CTABand.tsx` (now `"use client"`) should become a server component that builds the slides and renders a client `CTABandClient`. All 18 call sites are server components, so the import path and props stay the same. `Header.tsx` (client) gets its "Recent work" list as a prop from the server layout.

**Patch needed in `src/content/case-studies.ts` (case-study run owns it).** Case-study covers are not always our work. VONA's `cover` is vonasod.com ("We did not build or run vonasod.com"), Bosq's page shows bosq.in ("aren't our work"), ZAJEL's images are all Unsplash, and TasHeel's are the academy's own account captures. So add an explicit field and let only it feed sliders:

```ts
// interface CaseStudy
/** Stills that show work WE made, safe to show and caption as ours in work sliders (never a client's own site, stock or account capture) */
slides?: CaseImage[];
```

Suggested first values: Clarix (home, BCA guide, college profile), DiYES (hero desktop, programmes), Xale (home, feature grid), ReelsBuddy (projects board, reports, leads), VONA (`vona-meta-ad-gcc-placements.webp` + the ad-cut posters), Bosq (`bosq-three-chairs.webp` + frames), Willmount (`willmount-our-grid-2025-01.webp`). The queued Hiline, Luxart, Yesjay, Skymark and Big Deals studies should set `slides` as they land; they then appear in every matching slider with no slider change.

**Optional content patches.**
- `src/content/brand-studies.ts`: `added?: string` (ISO) on `BrandStudy` for exact newest-first.
- `src/content/ai-videos.ts`: set `client` or `concept: true` on `lounge-chair-in-the-round` (it has neither).
- `src/content/projects/real.ts`: add the 10 unused real Kursii / Tea Today keys to their galleries if the founder wants them in rotation.

**Side findings (ours to fix when building).**
- `ServiceVisual.tsx`: the "ai video" word block and its comment ("No real AI films on file yet") are out of date. 15 films are live, and `/services/ai-video-production` already shows them.
- `places/markets.ts` `serviceArt["ui-ux-design"]` uses `accoundingsDashAlt`, a byte-identical duplicate that real.ts says is deliberately not used. AI video and custom software are word blocks there although real films and screens exist.
- `Header.tsx` `SHEET_WORK` labels the five oldest works "Recent work".
- `ProcessStack.tsx` is unused.
