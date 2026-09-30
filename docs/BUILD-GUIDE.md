# Marketlube redesign — build guide (read this first)

Direction: **"Blue Hour" — black glass, blue light.** Apple-like, premium, compact pages, poster-size Poppins headings, near-black → navy → electric-blue gradients, motion with a job. Full spec: `docs/research/design-direction.md` (tokens, type scale, 15 signature components, what to avoid). SEO architecture: `docs/research/seo-architecture.md`. Animation stack + verified snippets: `docs/research/animation-stack.md`.

## Stack
Next 16.2 App Router (Turbopack) · React 19.2 · Tailwind v4 (tokens in `src/app/globals.css`) · GSAP 3.15 (+ScrollTrigger, SplitText) via `@/lib/gsap` · Lenis (already wired in layout) · Motion 12 (`m.` components from `motion/react` — LazyMotion domMax is in the layout; use `m.div`, NOT `motion.div`) · lucide-react via `@/components/ui/Icon` registry · Paper Shaders (`@/components/art/ShaderGlow`) · NumberFlow (`@/components/ui/Counter`).

## Tokens (Tailwind classes that exist)
- Surfaces: `bg-void` `bg-bg` `bg-bg-2` `bg-surface-1/2/3` · text: `text-fg` (headings) `text-fg-2` (body) `text-fg-3` (meta) `text-fg-4` (decorative only)
- Blues: `blue-50…950` (300 = accent text/links, 600 = primary FILL only, never small text) · `cyan-300/400` · `brand` (#280CF2 logo blue)
- Lines: `border-line` (8%) `border-line-2` `border-line-3` `border-line-blue`
- Type: `text-poster` `text-display-xl` `text-display-l` `text-h2` `text-h3` `text-h4` `text-lead` · utility `eyebrow` (uppercase blue label)
- Radius: `rounded-xs/sm/md/lg/xl/2xl/pill` (cards = xl 32px, big media = 2xl 44px)
- Shadows: `shadow-highlight` `shadow-float` `shadow-glow` `shadow-glow-soft` `shadow-deep`
- Utilities: `container-x` (1360 max + gutter) `container-wide` (1600) `section-y` `section-y-tight` `card` `g-border` `glass` `glass-chip` `bg-mesh` `bg-bluehour` `grain` `seam` `fade-x` `text-gradient` `text-gradient-blue` `text-gradient-stat` `line-mask` `tnum`
- Easing: `ease-[var(--ease-out-expo)]` `ease-[var(--ease-out-quint)]` `ease-[var(--ease-apple)]`

## Building blocks (use these — don't re-invent)
| Import | What |
|---|---|
| `@/components/sections/PageHero` | Inner-page hero: crumbs, eyebrow, big `title` lines (CSS word-rise, LCP-safe), `kicker` keyword line inside the H1, summary, actions, aside, children |
| `@/components/ui/SectionHeader` | eyebrow → masked-line headline → lead (+ optional right action). `size="h2"|"l"|"xl"` |
| `@/components/motion/SplitHeading` | GSAP SplitText masked-line reveal for any below-fold headline |
| `@/components/motion/HeroTitle` | CSS word-rise title (server). `lines={["Big line", "*accent* word"]}` |
| `@/components/motion/Reveal` | Scroll entrance (fade+rise once). `stagger={0.08}` animates children |
| `@/components/motion/Magnetic` | Magnetic pull wrapper for CTAs |
| `@/components/ui/Button` | `variant="primary|glass|ghost|light"` `size="sm|md|lg"` `arrow` `href` |
| `@/components/ui/SpotlightCard` | Card with cursor-tracked blue spotlight |
| `@/components/ui/Marquee` | CSS marquee with pause control |
| `@/components/ui/Counter` | Odometer number (SSR final value) |
| `@/components/ui/Media` / `InViewVideo` | Real Cloudinary work by `MediaKey` (`src/content/media.ts`) |
| `@/components/art/Art` | Renders any `Art` (media or mock) filling a relative sized parent |
| `@/components/art/ShaderGlow` | Animated WebGL blue mesh (decorative, absolute inset-0) |
| `@/components/ui/FAQ` | `<details>` accordion + FAQPage JSON-LD |
| `@/components/ui/Breadcrumbs` | Visible crumbs + BreadcrumbList JSON-LD |
| `@/components/sections/CTABand` | Closing blue-hour CTA (one per page, last section) |
| `@/components/ui/Icon` | `<Icon name="TrendingUp" />` — ONLY names in `ICONS` |
| `@/components/cards/*` | ProjectCard/ProjectGrid, PostCard, ServiceCard, IndustryCard (shared) |
| `@/lib/seo` | `buildMetadata`, JSON-LD builders; `@/components/seo/JsonLd` renders them |

## Page rules
1. Every page: `export const metadata` / `generateMetadata` via `buildMetadata` (title ≤ 47 chars before the " | Marketlube" suffix, 140–160 char description, self canonical). Exactly one server-rendered H1 containing the keyword. Placeholder portfolio entries (`real: false`) → `noindex`.
2. Compact rhythm: sections use `section-y` (56→112px). Page budgets: home ≤ 11 sections, detail pages ≤ 8. No section taller than ~1.2 viewports unless it's a pinned scene; ≤ 2 pinned scenes per page; no pins on mobile.
3. Big headings: `text-display-xl`/`text-poster` for heroes, `text-display-l`/`text-h2` for sections. Headlines `max-w-[14ch–18ch]`. Gradient text on ONE phrase per section max, never under 32px.
4. Motion: triggered-once entrances by default; scrubbed/pinned only for signature scenes. Animate transform/opacity/clip-path only. Everything inside `gsap.matchMedia(MOTION_OK)` or Motion (reducedMotion="user" is global). Never hide LCP text behind JS.
5. Glow budget: one strong glow per viewport. No purple/pink. No custom global cursor. No 3D tilt cards. No autoplay sound.
6. Pointer-only effects gated to `(hover:hover) and (pointer:fine)` / `pointerType === "mouse"`.
7. Mobile first-class: test at 390px — no horizontal overflow, targets ≥ 44px.
8. Links between pages: services ↔ projects ↔ industries ↔ posts ↔ locations (see seo-architecture.md §6). Use real `<Link href>`.
9. Server Components by default; `"use client"` only on leaf interactive components. Don't import content arrays into client components — pass slim props.
10. Images: `next/image` only (global Cloudinary loader). Real work via `<Media id>`/`<Art>`; never hotlink stock photos.

## Honesty rules (non-negotiable)
- Real projects (`real: true`, `src/content/projects/real.ts`) = real Marketlube work with real media. **No invented metrics, testimonials or results** for them.
- Placeholder concept projects (`real: false`) may carry illustrative metrics; their pages are `noindex` and excluded from sitemaps.
- Testimonials are placeholders attributed to roles only (never a real person or real client name).
- Marketlube's own stats (59+ projects, 23 clients, ₹12Cr+, 96%) come from `site.stats` — don't invent new company-level numbers (team size, awards, ratings).
- Blog numbers: cite a public source (link) or present as clearly-labelled planning ranges. No fake case data.

## Working in parallel (for build agents)
- A dev server is ALREADY running at http://localhost:3111 (Turbopack HMR). **Never start/stop dev servers or run `next build`.** Edit files; the server recompiles.
- Screenshot to self-verify: `node /private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/pw/shot.js <path> <out.png> [width] [full|top]` (prints console errors + overflow warnings). View the PNG with the Read tool. Check desktop 1440 and mobile 390.
- Typecheck: `npx tsc --noEmit 2>&1 | grep <your files>` — other agents' files may be mid-edit; only fix errors in files you own.
- Only edit files you own (listed in your brief). If you need a change in a shared file, describe it in your final report instead.

## Art direction v2 — founder feedback (2026-09-28, overrides the spec where they conflict)
The founder reviewed the first build and rejected anything that reads as a generic dark card ("the design is not great… make it way better… just so good"). Specific rejections: stacking process cards with big faded numbers; plain icon + label industry chips; the services bento's abstract grey UI placeholders with truncated text. What he wants:
1. **Colour, not just blue.** Base stays black → navy → electric blue, but every section may use a vivid SIGNAL palette for accents, data and identity — lime `#c6f432`, green `#3cd282`, coral/red `#ff5b4a`, tangerine `#ff6b2c`, sun `#ffd23f`, cyan `#4cc9ff`, cream `#f1ece2` (and brand indigo `#280cf2`). Use them as flashes: KPIs ticking green, alerts in coral, per-service accent colours, tags, hover glows, chart lines, solid-colour tiles (like the hero's word tiles). Keep it deliberate (a few colours per section), never rainbow soup. The "no purple/pink, 2% blue" rule from the spec is relaxed.
2. **Real work everywhere.** Mix real Marketlube creatives (images + reels from `src/content/media.ts` via `<Media>` / `<InViewVideo>`) into cards and visuals — a service card for branding shows Kursii/Moto Craze, packaging shows Proteinuts/Tea Today, social shows the Instagram grids, video plays a reel, web shows Skymark/Hiline, CRM shows the accounts dashboard. Combine real media + live UI overlays + colour.
3. **Richer, faster animation.** Every visual should do something: looping micro-animations while in view (counters ticking, bars growing, cursors moving, notifications popping, chart lines drawing), snappy hover interactions (0.25–0.6s, spring/expo), GSAP/Motion. Fast and crisp, never sluggish; pause offscreen; reduced-motion = final state.
4. **Zero clipped or truncated text.** No `line-clamp`/`truncate` on titles or descriptions that cuts real copy; cards size to content; descenders never clipped; check every card at 390 / 768 / 1024 / 1440.
5. **Designed, not templated.** Varied layouts and bento rhythms, strong alignment grid, generous but compact spacing, illustrations/vectors where a picture helps (custom SVG line-art in the brand gradient + signal colours).
6. **Logo** is now one line: white "marketlube" + an animated gradient full stop (`<Logo>` / `.logo-dot`). Never the old two-pill lockup.

## Art direction v3: "natural, not AI" (founder, 2026-09-28 night, OVERRIDES v2 where they conflict)
The founder on the industries section's glowing line-art bento: **"this is so like ai. Way too much ai feel, make it look natural, minimal and better in terms of design. make sure to give solid colors, in between, real project images, or use some image placeholders too. Or some good designed mockups if you can find online."** On the client logo capsules: **"make it minimal and better."** What he *does* love: the hero work wall (flat solid-colour word tiles mixed with real work).

**AI tells — remove them everywhere:**
1. Glowing neon line-art, isometric "hologram" illustrations, luminous blue scenes on plinths.
2. Every block wrapped in a dark glass card (1px border + inner highlight + big radius + glow); cards inside cards.
3. Decorative numbering ("01", "02") on everything; a circular ↗ button on every card; pill chips and "N projects" badges everywhere.
4. Blue-on-navy monotone, gradient text, radial glows behind everything, dot grids, glass chips.
5. Fake mini dashboards / abstract UI widgets used as illustrations.
6. The same "eyebrow → H2 → lead | button on the right" formula on every section.

**Do this instead:**
1. **Solid colour blocks** as real design elements — flat, confident fills from the signal palette (lime #c6f432, green #3cd282, coral #ff5b4a, tangerine #ff6b2c, sun #ffd23f, cyan #4cc9ff, cream #f1ece2, white, brand indigo #280cf2) with dark or white type on them — mixed in between images, exactly like the hero's word tiles.
2. **Real imagery first**: real Marketlube work (`src/content/media.ts`: Kursii, Tea Today, Proteinuts, Moto Craze, Skymark, Hiline, Evergreen, CRM dashboard, social grids, reels). Where we have none, use **natural photography placeholders** from Unsplash (people, places, products, Kerala/Gulf context), loaded via `next/image` with `https://images.unsplash.com/photo-…` URLs (the global loader resizes them and serves AVIF/WebP). Pick photos that look like real life, not glossy stock clichés; verify each URL returns 200; add a `// Unsplash: <photographer> — placeholder, replace with real photo` comment. Stock photos are illustrative only: never caption them as client work or results.
3. **Editorial, minimal layout**: big type, generous whitespace, left-aligned text, hairline dividers, image-led grids with varied sizes and small captions. Fewer containers, borders and radii — let photos and colour blocks carry the layout. Radius small or none on images (≤ 12px), no glass.
4. **Motion with restraint**: clean reveals (clip/scale/fade, 0.4–0.7s), subtle hover zoom (1.03) and colour shifts, velocity-aware marquees. No constant looping ornaments, no glows, no sparkles.
5. **One accent per block**; type in white/cream on dark or ink (#0b0d12) on colour; contrast AA.
6. Brand voice: Marketlube is a **growth partner, never a "studio"**; the promise is that every rupee a client spends has to earn its keep (principle, not a guaranteed-return claim).
7. **Hover = snappy.** Every hover/focus response starts instantly and settles in 150–250 ms (colour/opacity 150 ms, transforms 200–250 ms with `var(--ease-out-quint)` or a stiff spring). No 0.4–0.9 s hover transitions, no delayed hovers. Entrance reveals may be longer (0.4–0.7 s); hovers may not.
8. **No em dashes in copy** (founder, 30 Sep 2026: "so many em dashes here and there, can you audit them and remove them? cus they give ai vibes"). No em dash (—) and no spaced en dash (" – ") anywhere a visitor, screen reader, crawler or share card sees it: page text, headings, captions, labels, chips, buttons, alt text, aria-labels, titles, meta descriptions, JSON-LD, OG image text, `llms.txt`, the manifest, the contact API's emails and errors, WhatsApp prefills and form messages. **Rewrite each sentence by hand, never with find-and-replace:** split it into two sentences, use a comma, a colon when what follows explains or lists, a connecting word (and, so, but, because, while, which, with), parentheses for a genuine aside, or restructure it. Paired dashes around an aside usually become parentheses, a colon or two sentences. Labels and credits use the site's " · " or ": " ("Our work: Evergreen", "Sales Director · Residential developer, Kochi"); a lone "—" as an empty value becomes a real word or goes. Don't trade one tic for another: no colon or semicolon on every line, no spaced hyphen " - ", no ellipses. Keep facts, numbers and tone, and re-count meta descriptions (140–160) after an edit. Unspaced en dashes in ranges are fine ("140–160", "₹20,000–₹50,000", "Mon–Sat"), and code comments are out of scope. **Units are written out** in copy: "4–6 weeks", not "4–6 wks"; the same for months, hours, years, seconds and minutes ("a reply in 15 minutes", "60-second hero film"). The blog's "N min read" stays. Check a longer stat value still fits its tile at 390 px and on desktop. **Enforced in the build:** `node scripts/check-dashes.mjs` (`npm run check:dashes`; it runs in `npm run build` right after `validate-posts.mjs`) fails on any em dash or spaced en dash in `src/` strings, template text, JSX text, markdown prose and CSS `content:` (comments, `console.*` and `src/app/dev/` excluded), and `scripts/seo-lint.mjs` fails on one in any built page's HTML (meta tags and JSON-LD included), `llms.txt` or the manifest.
