# M1 · Foundation — phase A (m1a), 2026-09-29

Phase A of mobile plan §9 step 1 is done. It covers tokens, SwipeRail, Disclosure, Segmented, the card variants and the shared header hook. **Desktop is unchanged:** every phone behaviour sits behind a breakpoint or `(pointer: coarse)`. Phase B (footer, WhatsApp button, header and sheet, PageHero, CTABand, marquee pause, SplitHeading, InViewVideo) is still open.

## Tokens and global rules (`src/app/globals.css`)

| What | Rule | Measured |
|---|---|---|
| `text-display-l` | `clamp(2.25rem, 1.04rem + 4.95vw, 5.5rem)` | 36 px at 390, 87.9 px at 1440 |
| Safe-area gutters | `--pad-l` / `--pad-r` = `max(var(--gutter), env(safe-area-inset-left/right))`; `container-x` and `container-wide` pad with them | 17.75 px at 390 (unchanged in portrait) |
| `--chrome-top` | `nav-h + safe-area-top`; it becomes `safe-area-top` while `header[data-hidden]:not([data-open])` (`:root:has()`) | 64 px → 0 px on scroll-down, back to 64 on scroll-up (/about, 390) |
| Tap highlight | `html { -webkit-tap-highlight-color: transparent }` | ✓ |
| `:active` | Under `(pointer: coarse)`, `a[href]`, `button`, `summary`, `label[for]`, `[role=button]` and `[role=tab]` drop to opacity 0.72 while pressed. The rule sits in `@layer base` with `:where()`, so a component's own `active:` or `opacity-` utility always wins. | — |
| Inputs | Under `(pointer: coarse)`, every text-like `input`, `select` and `textarea` gets `font-size: max(1rem, 1em)`. The rule is unlayered, so it beats `text-[0.9375rem]` utilities. | 16 px on touch; stays 15 px on desktop |
| `no-scrollbar` | New utility that hides the scrollbar (used by rails) | — |
| `--rail-gap` | 10 px gap between rail items | — |
| Fold-out CSS | `@keyframes disclose`; Disclosure `data-open-from` (`::details-content` under `@supports`); Segmented `data-seg-from` / `data-state` rules | — |

## API

### `SwipeRail` (`@/components/ui/SwipeRail`, a server shell plus the client leaf `SwipeRailControls`)

```tsx
<SwipeRail label="More work" item="wide" counter grid={{ from: "md", cols: 3 }} listClassName="md:gap-5">
  {projects.map((p) => <ProjectCard key={p.slug} project={p} variant="rail" />)}
</SwipeRail>
```

**Props**

- `label` (required): the list's accessible name. The arrows are named from it too.
- `children`: one item per child. Arrays are flattened; a Fragment counts as a single item.
- `item`: sets the item width.
  - `"wide"` (the default) shows one card plus a peek of the next: 64 px at 390.
  - `"half"` shows two cards plus a peek: 54 px at 390.
  - `"auto"` keeps each item's own width.
- `grid`: `{ from: "sm"|"md"|"lg", cols: 2|3|4, lgCols? }`. From that width up the rail becomes a plain CSS grid and the controls hide. Grid gaps go in `listClassName`.
- `progress` (default `true`): shows the progress bar.
- `counter` (default `false`): shows an `03 / 08` counter.
- `arrows` (default `true`): shows arrow buttons, for fine pointers only.
- `bleed` (default `true`): the rail runs to the screen edge through `--pad-l` / `--pad-r`.
- `as`: `"div"` (the default) or `"section"`.
- Also takes `id`, `className`, `listClassName`, `itemClassName` and `controlsClassName`.

**Behaviour**

- Scrolling is native, with no JavaScript scroll handling:
  - `ul` with `snap-x mandatory`;
  - `scroll-padding` set to the gutter;
  - `overscroll-behavior-x: contain`;
  - hidden scrollbar.
- While the list overflows it gets `tabIndex=0`, so arrow keys scroll it. The client removes that when nothing overflows, e.g. in desktop grid mode.
- The progress bar and counter are `aria-hidden`.
- The client leaf reads scroll position cheaply:
  - one rAF per scroll burst reads `scrollLeft` and writes a transform;
  - sizes come from a `ResizeObserver`.

### `Disclosure` (`@/components/ui/Disclosure`, a server component with zero JS)

```tsx
<Disclosure summary="Services" name="footer-groups" openFrom="md" headingAs="h2">
  <ul>…links…</ul>
</Disclosure>
<Disclosure variant="more" summary="Read the full Dubai brief" summaryOpen="Show less">…</Disclosure>
```

**Props**

- `summary` (required): the row label.
- `summaryOpen`: an optional label to show while open.
- `children`: the folded content.
- `name`: groups fold-outs so only one is open at a time (native `<details name>`).
- `defaultOpen`: renders the fold-out open.
- `openFrom`: `"sm" | "md" | "lg"`. The fold-out is closed on phones and always open from that width up.
  - It works through `::details-content { content-visibility: visible }`.
  - The summary becomes a plain heading: no chevron, not clickable.
  - Browsers without `::details-content` support keep a working fold-out.
- `headingAs`: `"h2" | "h3" | "h4"` wraps the label in a heading, so the page outline stays the same.
- `variant`: `"row"` (the default) or `"more"`.
  - `"row"`: a 56 px row with a hairline and a chevron at the right.
  - `"more"`: a 44 px blue "Read more" row with the chevron next to the label.
- Also takes `id`, `className`, `summaryClassName` and `contentClassName`.

**Behaviour**

- Closed content stays in the HTML, and find-in-page opens it.
- The chevron turns in 180 ms.
- The body fades in with a 6 px drop (opacity and transform only).

### `Segmented` (`@/components/ui/Segmented`, a client leaf)

```tsx
<Segmented label="Services by pillar"
  tabs={[{ id: "grow", label: "Grow", tone: "#c6f432" }, { id: "brand", label: "Brand", tone: "#ff6b2c" }, { id: "build", label: "Build", tone: "#4cc9ff" }]}
  from="lg" panelDisplay="contents" panelsClassName="lg:grid lg:grid-cols-4 lg:gap-3">
  <GrowTiles /><BrandTiles /><BuildTiles />
</Segmented>
```

**Props**

- `label` (required): the tablist's accessible name.
- `tabs`: an array of `{ id, label, tone? }`. `tone` adds a colour square.
- `children`: the panels, one per tab, in the same order.
- `from` (default `"lg"`): from this width up every panel shows and the tablist hides. `"none"` keeps the tabs at every width.
- `panelDisplay`: `"block"` or `"contents"`. With `"contents"` the panel wrappers disappear, so desktop grid children flow into `panelsClassName`.
- `defaultIndex`: the tab that starts active.
- Also takes `className`, `tablistClassName`, `panelsClassName` and `panelClassName`.

**Behaviour**

- The tabs are 44 px `role="tab"` buttons with a lime underline on the active one.
- `←` `→` `Home` `End` move between tabs and activate them.
- All panels are server-rendered and stay in the DOM:
  - on first paint, inactive panels are hidden by `data-state="inactive"` (CSS);
  - after that the client sets `hidden="until-found"` where the browser supports it, so find-in-page (`beforematch`) switches to the matching tab.
- React 19 can't render `until-found`, so the client sets it on the DOM.

### Card variants (`@/components/cards/*`)

- **`ServiceCard variant="row"`**:
  - **Below md:** a phone list row. It shows a 96 px square thumb (the picture, or a flat block in the `accent` colour when there's no picture), then the name at 17 px, the one-liner at 15 px, and what's included as one dot-separated line at 13 px. Everything is visible.
  - **From md up:** exactly the old index row.
  - Pass the picture with `sizes={SERVICE_ROW_SIZES}` (exported).
  - `variant="index"` is the old `layout="row"`. `layout` still works as an alias, so `/services` is unchanged until M3 switches.
  - Measured row heights are 189–228 px at 390. They're taller than the plan's ~146 px because the "includes" lists run to 5–6 items, and those stay visible.
  - Usage:

    ```tsx
    <ServiceCard variant="row" service={s} accent={TONES[look.tone]}
      visual={<PicFill pic={look.cover} look={look} sizes={SERVICE_ROW_SIZES} decorative />} />
    ```

- **`IndustryCard variant="mini"`**:
  - **Below sm:** the card sizes to its content (the parent must drop its phone aspect ratio, e.g. `max-sm:aspect-auto`).
    - The tile is square: either a colour block carrying the count and name, or the picture.
    - A caption sits underneath: name, short line, then the count as text.
  - **From sm up:** the default tile.
  - The default `sizes` is `46vw` on phones.
  - 172 px wide and 254–295 px tall at 390 in a 2-column grid.
  - Usage:

    ```tsx
    <ul className="grid grid-cols-2 gap-x-2.5 gap-y-5 sm:gap-2.5 lg:grid-cols-12 …">
      <li className="sm:aspect-[5/4] lg:aspect-auto …"><IndustryCard industry={i} variant="mini" /></li>
    </ul>
    ```

- **`ProjectCard variant="rail"`**:
  - The same card, with image `sizes` set for a rail card on phones (82vw).
  - **`ProjectGrid rail`** (or `rail="More work"`) makes phones a SwipeRail. From sm up it's the same 2- or 3-column grid with the same gaps as before.
  - Usage:

    ```tsx
    <ProjectGrid projects={related} rail="More work" />
    ```

- **`PostCard variant="row"`**: already existed. It shows copy on the left and a 120 px cover on the right; on phones the dek and date are hidden with `max-sm:hidden` but stay in the HTML. Unchanged.

### `useHeaderHidden` (`@/components/layout/useHeaderHidden`)

```ts
const hidden = useHeaderHidden();                        // React
const off = subscribeHeaderHidden((h) => el.toggleAttribute("data-up", h)); // DOM code
isHeaderHidden();                                         // last value
```

- One `MutationObserver`, shared by every consumer, watches the header's `data-hidden` and `data-open`. There's no scroll listener, rAF or layout read.
- The value is `true` only while the header is hidden and nothing is open.
- Uses `useSyncExternalStore` (server snapshot `false`).
- **CSS-only alternative:** `top: var(--chrome-top)`.
- M4 should replace `src/app/work/_components/useHeaderHidden.ts` with this hook: same return value, same attributes.

## Verification (dev, 390 and 1440)

I checked on a temporary `/dev/m1a` route, since deleted.

| Check | Result |
|---|---|
| Rails | `wide` item is 299 px with a 64 px peek; `half` is 149 px with a 54 px peek |
| Snap and overscroll | `x mandatory`; `overscroll-behavior-x: contain` |
| Rail controls | Counter reads `06 / 06` at the end; arrows are hidden on touch and 44 px on desktop |
| Rail grid mode at 1440 | Grid is 3 columns; `tabindex` removed; controls hidden |
| Disclosure rows | 56 px; the "more" row is 44 px |
| Disclosure `name` group | Only one open at a time |
| Disclosure `openFrom="md"` | Closed at 390, visible at 1440 |
| Segmented tabs | 44 px tabs at 390; inactive panels are `hidden="until-found"`; `→` moves focus and the panel |
| Segmented at 1440 | Tablist hidden, all panels shown |
| Horizontal overflow | 0 at 390 and 1440 |
| Console errors | None from the new components |
| Live pages | `/industries` cards: the image still fills each card at 390 and 1440 |
| | `/services` rows are unchanged: 505 px at 390, 245 px at 1440 |
| | H1 = 1 on `/`, `/industries`, `/services` and `/work/kursii` |
| tsc | Clean for every owned file. The two errors left are stale `.next/types/validator.ts` entries for routes that other builders deleted. |

Screenshots: scratchpad `fa/m1a/`: `m1a-390.png`, `m1a-1440.png`, `crop-a.png` (rails), `crop-b.png` (service rows and industry minis), `crop-c.png` (desktop).

## Patches for others

1. **Header.tsx** (M1 phase B): add `data-site-header` to the `<header>`. The hook prefers `header[data-site-header]` and falls back to the first `body header`.
2. **M4:** in `src/app/work/_components`, import `useHeaderHidden` from `@/components/layout/useHeaderHidden`, then delete the local copy.
3. **M3:**
   - `PillarSection` switches to `variant="row"` with `SERVICE_ROW_SIZES`.
   - `/industries` `li` uses `grid-cols-2` with `max-sm:aspect-auto` and `IndustryCard variant="mini"`.

---

# M1 · Chrome — phase B (m1b), 2026-09-29

## Progress log
- Baseline at 390×844 (/about, /services, /services/branding, /industries, Dubai): footer 2,325 px = **2.76 screens**; 46 footer links, 39 unique internal; email row 29 px; short footer links (Kochi, GCC, Qatar, Work, Blog, Terms) only 33–43 px wide. Hero CTA bottoms: /about 837 · /services 782 · branding 755 · Dubai 784 · /industries has no actions.
- Plan: Footer (Disclosure groups, one open at a time, links in HTML), WhatsAppPill rules, header/sheet polish, PageHero phone order via `max-md:contents` + `order`, CTABand phone row, SplitHeading fade < 768, InViewVideo Save-Data poster.

## Phase B — done (m1b)

**Files:** `src/components/layout/{Footer.tsx, FooterFoldFallback.tsx (new), Header.tsx, header.module.css, WhatsAppPill.tsx}`, `src/components/sections/{PageHero.tsx, CTABand.tsx}`, `src/components/motion/SplitHeading.tsx`, `src/components/ui/InViewVideo.tsx`. Desktop (md+) markup/spacing unchanged; checked at 1440.

**Footer (phones):** say hello (email is a 44 px row; WhatsApp + phone side by side, 44 px) → Services · Industries · Markets · Company as `Disclosure` rows (`name="footer-links"`, one open at a time, `openFrom="md"`; Services holds Grow/Brand/Build sub-lists with pillar squares) → head office + clocks → promise → wordmark at 56% width → legal row (44 px). One DOM: from md the same `<details>` render open as the old 6 columns (Services' summary hidden; its content is a 3-col grid spanning 3 columns). `FooterFoldFallback` opens them on md+ in browsers without `::details-content`. Company gains **AI videos** (`/ai-videos`, after Case studies). Footer internal links 39 → **40**; every link is in the server HTML.

**WhatsApp button:** hidden on `/contact`; hidden while a text field has focus; hidden while `[data-cta-band]` is ≥ 20% visible; on `/blog/*` follows `useHeaderHidden()`; offsets `bottom: safe-area + 12px`, `right: safe-area + 16px` (desktop keeps 16/24). 52 px. `data-wa-pill` marks it.

**Header / sheet:** `data-site-header`; bar pads `env(safe-area-inset-top)`; sheet is `h-dvh` + top safe-area; while open, header bar, `#main`, footer and the WhatsApp button are `inert`; Close / Esc return focus to "Open menu" (not when a link navigates); new **Markets** fold-out (Kerala · Kochi · Dubai · GCC · Riyadh · Qatar — `markets` prop, defaults to a slim list); current page = lime underline (rows and sub-links, `aria-current`); entrance ≤ 250 ms.

**PageHero (phones < 768):** crumbs (compact) → eyebrow → H1 (+kicker) → actions → strip (`children`, or `visual` which renders as a 3:1 ≤ 180 px strip) → summary → `aside`. Done with `max-md:contents` on the container/grid/copy wrappers + `order`; flattened items carry the gutter (`--pad-l/--pad-r`). Nothing cloned or removed.

**CTA band:** wall = one row of three square tiles (≈ 3:1) below 640; WhatsApp + email rows 44 px (already).

**SplitHeading:** below 768 a plain fade + 12 px rise (0.45 s, once); SplitText never loads on phones. Reduced motion unchanged (shown as is).

**InViewVideo:** starts at ≥ 50% visible (was 40%); Save-Data / `prefers-reduced-data` → no autoplay (poster only); optional `playButton` prop (standalone videos only) adds a 44 px play/pause when autoplay is off. The `data-perf="lite"` flag keeps the 1-video budget, not "no autoplay": WebKit clamps `hardwareConcurrency`, so every iPhone is "lite".

**Measured (dev, 390×844 unless noted)**

| Check | Result |
|---|---|
| Footer | 1,119 px = **1.33 screens** (/about, /work, /contact); 1.21 at 430×932; 1.43 at 360×780 (was 2.76) |
| Footer links | 47 hrefs, **40** unique internal (was 39), `/ai-videos` + `/case-studies` present; 4 `<details>` in server HTML |
| Footer targets < 44 px | 0 (was 7: email 29 px, Kochi/GCC/Qatar/Work/Blog/Terms 33–43 px wide) |
| Footer groups | one open at a time ✓; links 169×44 in the open fold |
| WhatsApp | /contact absent ✓ · field focus hides, blur restores ✓ · CTA band 60% visible → hidden, 8% → shown ✓ · article: header hidden → hidden, scroll up → back ✓ · 52×52 at right 16 / bottom 12 ✓ |
| Sheet | `inert` on header/main/footer ✓ · focus → "Close menu" on open, back to "Open menu" after Close and after Esc ✓ · Markets fold-out, 6 links × 44 px, Dubai marked current ✓ · 0 targets < 44 px |
| PageHero CTA bottom (≤ 560) | /about 534 · /services 505 · /services/branding 479 · Dubai 508 (360: 529 / 501 / 475 / 503; 430: /services 485, Dubai 514). /industries has no actions |
| Strip top (≤ 600) | /about 574 · branding 511 · Dubai 540 (/services and /industries pass no strip — M3) |
| Overflow | none at 360 / 390 / 430 |
| H1 | 1 on every route checked |
| tsc | clean for owned files (2 stale `.next/types/validator.ts` entries only) |

Screenshots: scratchpad `fa/m1b/`: `footer-390.png`, `footer-390-services.png`, `footer-1440.png`, `sheet-markets-390.png`, `cta-390.png`, `hero-branding-390x664.png`.
