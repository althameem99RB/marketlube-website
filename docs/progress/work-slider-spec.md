# Work sliders, living captures and the asking tile: build spec

30 Sep 2026, branch `redesign/midnight`, run `wf_ffac36cf-5b7`. Design lead's final, buildable spec for checklist rows **H14** (work sliders + home shuffles), **H15** (mega menu previews), **H16** (closing card: sliders + asking tile) and **H19** (living website captures). It builds on two read-only studies: `docs/progress/work-slider-audit.md` (where, what feeds each spot) and `docs/progress/work-slider-engine.md` (which engine, measured). The SiteScroll component contract is its own file: `docs/progress/site-scroll-api.md`.

The founder, 30 Sep 2026 (verbatim):
- "in several common section, we are showing our old works, so can we make that, automatically slider type image something? like newer branding works have been added or yet to be added right, show them or something, but the slider should be fluid, vrey smooth, auto scroll, elegant, best library, no slowing down." Screenshots `docs/research/slider-shots/founder-8.png` (home "How we work · Five steps. No black boxes.", Create: Kursii, Moto Craze, Tea Today) and `founder-9.png` (home services bento: grow, Performance, Social "Client: Tailor on Wheels", seo; brand, Kursii, Proteinuts, a Bosq chair, ai video).
- "when the work sliders are being, make sure homepage is also considered for shuffles, so newer/and lot more contents can be added there."
- "on the top navbar right side images, should also have those sliders setup i guess." (`founder-10.png`: the Industries menu, "Proteinuts · E-commerce store · View the case".)
- "this card at the bottom of different pages, routes, etc should also be given the slider treatment, and instead of just hi, make it a well animated just text animated, hi, need videos?, seo, websites? etc etc all services, asking type of an animated text kinda card as well, give your maximum thoughts when doing this." (`founder-1048.png`.)
- "make these creatives move animated, like website scrolling animation or something instead of just stagnant, across all pages if possible. would be way better." (`founder-1057.png`: Xale's frozen screenshots.)

Prototype for the asking tile (dev only, 404 in production): `http://localhost:3111/dev/cta-asks?c=rise` (chosen, final timing), `?c=rise&exit=rise` and `?c=roll`, source `src/app/dev/cta-asks/` (type-checks clean). Recordings and contact sheets: `docs/research/slider-shots/asks/` (the chosen one: `asks-b2-final.webm`).

---

## 0. Decisions at a glance

| Question | Decision |
|---|---|
| Library | **No new dependency.** The site's own engine (`src/components/home/marquee/engine.ts`) generalised into `src/components/work-slider/drift.ts`, calm mode (no scroll boost, no lean). Measured better than Embla and CSS (engine study). |
| Motion patterns | Three, all compositor-driven: **drift** (a continuous strip or column), **relay** (a mosaic where one cell at a time slides to its next work), **site scroll** (a website's full page scrolling in a frame). Plus one typographic piece: the **asking tile**. |
| Data | One server-side selector, `src/lib/work-slides.ts`, turns the content files into slides by rule. Real work only, newest first, never concepts, ZAJEL gated, stock never captioned as ours. New real projects, brand studies, AI films, case studies (opt-in `slides`) and site captures appear everywhere with no slider change. |
| Home "shuffles" | **Server-side, deterministic daily rotation** (a seed from the date in India) with a **fresh head** (newest work always takes the first visible slots) and a rotating tail, rendered at build and regenerated once a day (`revalidate = 86400` on the root layout). No client-side reordering: no hydration mismatch, no flash, no layout shift, LCP untouched. Relays and drifts let many more pieces live in the same space, so the page never gets longer. |
| Founder's example 1 | Process frames: **Create** = relay across its 3 cells; **Launch** = a living website (site scroll) in the big cell with that site's phone view beside it; **Scale** = relay of dashboards, platforms, ads and search results. Discover and Strategise keep their captioned placeholder photos. |
| Founder's example 2 | Services bento: every tile with two or more real works becomes a relay cell in one section-wide relay (one tile changes at a time); **Web** and **E-commerce** tiles show living sites (one scrolling at a time); the out-of-date "ai video" word block becomes a relay of the 15 real AI film posters; seo, ui/ux and it support word blocks stay as calm colour anchors; app development keeps its placeholder (gated service). |
| Closing card | The Bosq video and the fixed Tea Today tile become a **drifting column of recent work** and a **living phone-sized website**; the "hi" tile becomes the **asking tile**: "hi." then one question per service, letters rising through line masks (concept B2, chosen from 3 considered, 2 prototyped and recorded). One quiet Pause control for the card. |
| Asking tile link | Links to `/contact`. A pointer click on a question pre-selects its need block (`/contact?need=` grow, brand or build), keyboard and screen readers get plain `/contact`; the accessible name never changes: "Need videos, SEO, a website or a brand? Start a project." |
| Mega menu | The preview is a **slider** (rebuilt 2 Oct 2026, see 6.3): opening a menu lights no row and the preview slides through recent work ("Recent work" chip); a row shows its item's first piece at once, the next piece pushes in after 0.8 s, then every 2 s, one thin bar per piece. Up to eight pieces per item from `navPreviews()`, every client before any repeats, never the same client twice in a row (also across the loop). The menu data is one static file, `/nav-previews.json`, fetched once on the first menu intent; pieces load one at a time. Highlight stays on the event's own frame, it sleeps when closed. |
| Living captures | `SiteScroll` (+ `SiteScrollSequence`, `SiteScrollMirror`, `SiteScrollGroup`) replaces frozen screenshots of sites we built on this run's pages; the case-study run retrofits its pages from `site-scroll-api.md` §6. |
| Calm | Never more than one change at a time per section, one scrolling site per section, and on phones one continuous mover in view. Every mover sleeps offscreen and in hidden tabs, pauses on hover and focus, has a visible Pause, and is still under reduced motion and on low-end devices. |

---

## 1. Ground rules (every piece below obeys these)

1. **Real work only.** Slides come from `src/content/projects/*` (`real: true` only, on review too, so review shows exactly what goes live), `brand-studies.ts` (never the proposal or a noindex study), `ai-videos.ts` (live, not concept, not a sample slot), `case-studies.ts` (only images a study opts in, see 2.9) and `src/lib/site-captures.ts`. No Unsplash, no mock art, no concept, no excluded key. ZAJEL: its case-study images never (they are stock), its site capture only where `ZAJEL_LINKABLE`, its AI film yes (credit approved, B18) linking to `/ai-videos` only.
2. **Captions name the client as the data does** and the craft ("Damascas · brand guidelines", "Selvi Furniture · AI film", "Bosq · 3D product film"). Brand-study application pages always say "mockup". A slide with no named client shows the craft only ("Reel"). A placeholder photo never gets a caption.
3. **Performance** (section 10 has the numbers): motion at rest runs on the compositor (Web Animations `transform`/`opacity`); nothing runs per frame on the main thread while the page scrolls (no scroll listeners); everything sleeps offscreen and in hidden tabs; images are lazy, sized exactly, through the site loader; every box has its size before the image loads (no layout shift); a slider is never the LCP and hero media stays static (one documented exception path: case-study heroes with pixel-identical posters, `site-scroll-api.md` §6).
4. **Accessibility** (WCAG 2.2.2): pause on hover (from the first real pointer move) and keyboard focus, a visible 44 px Pause/Play control per moving group, reduced motion shows a still, repeated copies are `aria-hidden` + `inert`, the first copy carries real alt text unless the tile's link already names it.
5. **Design** (BUILD-GUIDE Art direction v3): flat colour blocks, real work, editorial captions; no glows, glass (the navbar's approved glass excepted), neon, gradients, blur, typewriters. Hovers settle in 150 to 250 ms. Radius 6 to 10 px on media, as each section already uses. Mobile is first-class (MOBILE-DESIGN-PLAN rule 6: one moving thing per screen).
6. **Copy**: no em dashes or spaced en dashes anywhere (`node scripts/check-dashes.mjs`), units written out. Marketlube is a growth partner, never a "studio".

---

## 2. Data: `src/lib/work-slides.ts` (server only)

Plain TypeScript, no React. It imports `@/content/projects` (so `IS_LIVE` applies), so it is server-only by the site's lint (`scripts/seo-lint.mjs` "client-env" fails any `"use client"` module that imports it). Do **not** add `import "server-only"`: the Node test in 2.10 imports it directly. Client components receive plain props built from it.

A reference implementation of every rule in this section runs today: `scratchpad/spec/sel/selector.mjs` (run from the repo root with `node --experimental-strip-types --no-warnings --import <scratchpad>/spec/sel/register.mjs <scratchpad>/spec/sel/selector.mjs 2026-09-30`). Its output for 30 Sep 2026 is in 2.11. Port it to TypeScript; keep the behaviour.

### 2.1 Types

```ts
export type Craft =
  | "identity" | "packaging" | "print" | "social" | "video" | "film3d" | "aifilm"
  | "website" | "store" | "crm" | "software" | "seo" | "ads" | "ui" | "app";

/** One piece of real work, ready for any slider. Built on the server only. */
export type WorkSlide = {
  id: string;              // stable: "p:<mediaKey>", "b:<study>", "b:<study>:<n>", "f:<filmId>", "c:<study>:<n>"
  src: string;             // raw src for next/image: Cloudinary image URL, Cloudinary video first-frame URL, or a /public path
  ratio: number;           // width / height of the original
  alt: string;             // from the data
  client?: string;         // as the data names it; absent when unnamed
  craft: Craft;
  label: string;           // chip / caption: "<client> · <craft label>", or the craft alone
  href?: string;           // only a target that is linkable on this build
  services: ServiceSlug[];
  industry?: IndustrySlug; // projectIndustry() for projects (unconfirmed industries drop out)
  market: "india" | "gulf" | "any";
  added: string;           // ISO date used for newest-first (2.5)
  source: "case" | "brand" | "film" | "project";
  order: number;           // tiebreak inside a source (later in the content = newer)
  focus?: string;          // CSS object-position
  mediaKey?: MediaKey;     // project media, so a reel strip can still play the film
};

/** What a client component receives (no services, industry, dates) */
export type ClientSlide = Pick<WorkSlide, "id" | "src" | "ratio" | "alt" | "label" | "href" | "focus">;

export type Feed = {
  crafts?: Craft[];            // any of
  services?: ServiceSlug[];    // any of
  industries?: IndustrySlug[]; // any of
  market?: "india" | "gulf";   // this market's work first, then the rest when fewer than `min`
  min?: number;                // default 3
  exclude?: Set<string>;       // ids already used in this section
};
export type OrderOpts = {
  salt: string;       // placement id (+ page key): different placements rotate differently
  head: number;       // how many slots are visible at once in this placement
  max: number;        // list length
  perClient: number;  // cap per client in the list
};
```

Exports: `library(): WorkSlide[]` (memoised per build; never memoise anything that uses the date), `slides(feed, opts): WorkSlide[]`, `deal(list, cells): WorkSlide[][]` (relay cells, 2.6), `sites(opts): SiteCapture[]` and `captureFor({ caseStudy?, project? }): SiteCapture | undefined` (2.8), `cards(opts): WorkCard[]` (the home rail, 4.5), `navPreviews()` and `recentWork()` (section 6), `toClient(s): ClientSlide`, `today(): string` (the rotation day), and the pure helpers `fnv`, `rotate`, `interleave` (exported for the test).

### 2.2 Sources

1. **Projects**: `projects.filter(p => p.real)`, every `MediaArt` in `[cover, ...gallery]`, minus `EXCLUDE = performanceDash, brandingKV, videoKV, woodux` (no client to caption), `accoundingsDashAlt, proteinMobileAlt` (byte duplicates), `hscHomeLong, furnixrHomeLong` (tall captures: site scroll territory). Image: `src = cldSrc(item)`. Video: the first frame through the loader, `src = https://res.cloudinary.com/dihhxzfq3/video/upload/so_1/<path with .jpg>` (the same form `src/app/services/_components/pic.tsx` `stillSrc` already ships; the loader adds `f_auto,q_auto,w_<n>,c_limit`), `mediaKey` kept. Client: the case study's `name` when `p.caseStudy` is set (Xale CRM, Clarix Education, Bosq, Hiline), none when `p.client` says "various" or "mixed", else the project-meta `displayName` rule (`client`, or `title` when the client has a parenthesis or is over 28 characters: "Branch Accounts CRM"). Link: the case study when `p.caseStudy` and `isCaseStudyLinkable`, else `/work/<slug>`. When one media key appears in two projects, keep the project whose own category matches the picture's craft (Moto Craze's logo belongs to the identity project, not the website project).
2. **Brand studies**: `brandStudies.filter(b => !b.proposal && !b.noindex)`. The thumb (`thumbOf(b)`, 960 px wide, `position` as focus), label "<name> · <kind lower case>" ("Damascas · brand guidelines"), alt `coverOf(b).caption`; plus every visible page with `role === "application"`, alt = its caption, label "<name> · brand mockup" / "packaging mockup" / "social mockup". Name without a parenthesis ("TBJ", not "TBJ (The Baby Jean)"). Link `brandStudyPath(slug)`.
3. **AI films**: `aiVideos.filter(isLiveAiVideo)` minus `concept` and `placeholder`, the `poster` WebP; ratio from `AI_VIDEO_RATIO`; alt "<title>, an AI film for <client>"; label "<client> · AI film" or "AI product film" (the lounge chair has no client); link `/ai-videos`; market `any`.
4. **Case studies**: only `isCaseStudyLinkable(slug)`, and only images the study opts in (2.9). Label "<study name> · <craft label>", link `/case-studies/<slug>`.
5. **Site captures**: not slides (they are tall); `sites()` returns them for site-scroll placements (2.8).

**How new work arrives, with no slider change:** a new `real: true` project in `projects/real.ts` joins `all`, every service feed its crafts map to, its industry's menu preview, the rail pool and (if it has an `added` date in the last 60 days) the fresh head everywhere. A new brand study joins branding (and packaging or social, by page) and leads them while fresh. A new AI film joins the AI feeds by its `date`. A case study joins once it lists `slides` (2.9). A new site capture joins the living-site sequences once `scripts/capture-sites.mjs` writes it to the manifest. A concept, a proposal, a noindex study, a sample film or an unlinkable case study never joins.

### 2.3 Crafts (how a picture gets its kind, automatically)

| Rule, first match wins | Craft |
|---|---|
| Case-study slide: the craft its entry states | as stated |
| Media key in `CRAFT_OVERRIDE`: `proteinLogo, proteinTruck, proteinBillboard, motoLogo, motoSignage, motoIdCards, motoHoodies, motoCap, motoPolo` → identity; `evergreenCover, evergreenBrochure, evergreenSpread, evergreenSpreads, evergreenStationery` → print | as mapped |
| Brand-study application page: the page's `craft` field once the brand-studies patch lands (2.9); until then its caption decides (the two patterns below) | packaging, social or identity |
| Video media: alt says "3D" | film3d, else video |
| Else by the project's primary category: websites → website, ecommerce → store, crm-software → crm, apps → app, ui-ux → ui, branding → identity, packaging-print → packaging, social → social, performance → ads, video → video, seo → seo | as mapped |

Interim caption patterns for brand-study pages (case-insensitive, whole words; checked in this order): packaging when the caption contains packaging, pack, packs, carton, cartons, tub, tubs, label, labels, amenities, pouch, pouches, bottle, bottles, bag, bags, jar, jars or boxes (so "Box-truck livery" and "boxed LIVE tag" stay identity); social when it contains social, instagram, story, stories or post; else identity.

Craft labels (captions): identity "brand identity", packaging "packaging", print "print", social "social media", video "reel", film3d "3D product film", aifilm "AI film", website "website", store "online store", crm "CRM", software "platform", seo "SEO page", ads "Meta ad", ui "UI", app "app".

Craft → services (a slide appears in a service's feed through these):

| Craft | Services |
|---|---|
| identity | branding |
| packaging | packaging-design, branding |
| print | branding, packaging-design |
| social | social-media-marketing |
| video | video-production, social-media-marketing |
| film3d | video-production |
| aifilm | ai-video-production |
| website | web-development, ui-ux-design |
| store | ecommerce-development, web-development |
| crm | crm-development, ui-ux-design, custom-software-development |
| software | custom-software-development, ui-ux-design, crm-development |
| seo | seo |
| ads | performance-marketing |
| ui | ui-ux-design |
| app | app-development |

A **derived** craft (projects, brand pages) is narrowed to the source's own `services` (fallback: the first service in the row). An **explicit** craft (case-study slides, overrides) maps in full. So Evergreen's brochures (print) feed Branding and Packaging but never Performance or IT support, though the project carries those tags.

Families (for variety in 2.5): brand = identity, packaging, print · film = video, film3d, aifilm · web = website, store, ui, app · systems = crm, software · growth = seo, ads, social.

### 2.4 Captions, alt and links

- Chip / caption text is `label`. Chips truncate with an ellipsis, never wrap.
- `alt` is the data's own text. Inside a tile that is already a link naming the service (bento, location grid, menu preview) or a decorative strip (the closing card), images render `alt=""`.
- `href` exists only when the target is linkable on this build; placements that are links themselves ignore it.

### 2.5 Ordering: newest first, a fair fresh head, daily rotation

1. **Recency key** `added` (ISO): AI film `date`; case-study slide `published`; brand study `added` once the patch lands, until then `BRAND_STUDIES_ADDED = "2026-09-29"` (the day the six studies went up; one constant with a comment); project `added` once the patch lands, else `updated`, else `"<year>-07-01"` (the year is only a sort key, never displayed unverified). Ties: case > brand > film > project, then content order (later = newer).
2. **Sort** newest first, **dedupe** by `src`, **cap per client** (`perClient`).
3. **Fresh tier**: slides added in the last `FRESH_DAYS = 60` days (relative to `today()`); if fewer than `MIN_FRESH = 4`, the 4 newest. Only slides with a named client may lead.
4. **Head**: the fresh tier, rotated by `seed = fnv(today() + ":" + salt)`, interleaved, first `head` items. This is the fairness rule: the first visible slots of every placement always show new work, and which new work rotates daily.
5. **Tail**: the rest of the fresh tier, then the older library rotated by `seed >>> 7`, interleaved.
6. **Interleave**: never the same client twice in a row; prefer a different craft family too.
7. `today()` = the date in `Asia/Kolkata` (`Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" })`), read at render time.

Everything is computed on the server; client components get the final order as props. Same input and same day give the same output, on the server and in the HTML (no hydration mismatch).

### 2.6 Named feeds

| Feed (placement) | Rule | perClient | max | head |
|---|---|---|---|---|
| `all` (closing card column, /about strip) | every slide | 2 | 16 (card), 24 (about) | 3, 6 |
| `create` (process Create) | crafts identity, packaging, print, social, video, film3d | 3 | 18 | 3 |
| `scale` (process Scale) | crafts crm, software, seo, ads | 3 | 10 | 1 |
| `service:<slug>` (bento tile, Included gallery, location grid) | `services` includes slug | 3 | 8 per bento tile, 12 per gallery | 1 per cell |
| `service:<slug>` + market (location pages) | as above, `market` first, the rest to fill | 3 | 6 | 1 |
| `industry:<slug>` (menu) | `industry` = slug | 2 | 5 | 1 |
| `recent` (phone menu) | every slide | 1 | 6 | 6 |
| `sites:<kind>` (site scroll) | 2.8 | n/a | 8 | 1 |

`deal(list, cells)`: for a mosaic, hands the ordered list to the cells in turn (cell 0 gets items 0, C, 2C...), but a cell with an aspect preference (`wide` for cells wider than 1.6:1, `square` for cells between 0.8 and 1.6, `tall` below 0.8) takes the next item whose ratio suits it (wide: ratio ≥ 1.3; tall: ratio ≤ 0.9), falling back to any. Within a section, `exclude` stops the same slide showing in two tiles (bento Branding and Packaging share brand mockups; Web and E-commerce share stores); a tile left with fewer than 2 slides may reuse.

### 2.7 Images and sizes

- Always `next/image` through the site loader (`src/lib/image-loader.ts`): Cloudinary gets `f_auto,q_auto,w_<n>`, local files get the build-time width variants (320, 640, 960, 1280, 2048). Never an `unoptimized` slide.
- Every slider box has a fixed size from CSS, so `sizes` is an exact px value per breakpoint (section 3.5 lists the boxes) and a 2x screen downloads at most twice the CSS width.
- Relay cells fetch later slides imperatively with the same `srcSet` next/image would produce: the client calls `getImageProps({ src, alt: "", fill: true, sizes })` from `next/image` (it runs in the browser with the site loader) and applies `srcset`/`sizes`/`src` to an off-DOM `<img>`, then `await img.decode()` before showing it.
- Stills only inside sliders: film and reel slides are first frames or posters, never `<video>` (the closing card's Bosq video goes).

### 2.8 Site captures (`sites()`)

`sites({ kind?: "website" | "store", device, salt, max, services? })` reads `siteCaptures` from `src/lib/site-captures.ts` (generated by `scripts/capture-sites.mjs`), drops `gate: "zajel"` entries unless `ZAJEL_LINKABLE`, sets `kind = "store"` when the capture's `project` is an e-commerce project (healthy-sugar, furnixr) else `website`, orders newest first by the linked case study's `published` or project's `added`, rotates the head daily like 2.5, and returns plain `SiteCapture` props. `captureFor({ caseStudy })` / `captureFor({ project })` returns the one capture linked to a case study or project (same gate), for case-study pages, `/work/<slug>`, the proof rows and the store frames; capture slugs differ from study and project slugs, so nothing else should look captures up by hand. Captions: "<brand> · website" / "online store"; Skymark's reads "Skymark Education · website design" (the manifest's `work` says design only).

### 2.9 Patches for files other runs own (exact; apply when that run is free)

**`src/content/case-studies.ts` (case-study run).** Case-study pictures are not always our work (VONA's cover is vonasod.com, Bosq's page shows bosq.in, ZAJEL's are stock, TasHeel's are the academy's own account). Only an explicit list may feed sliders:

```ts
// next to CaseImage
export type SlideCraft = "identity" | "packaging" | "social" | "video" | "film3d" | "website" | "store" | "crm" | "software" | "seo" | "ads" | "ui";

// in interface CaseStudy
/**
 * Stills of work WE made, safe to show and caption as ours in the site's work sliders
 * (src/lib/work-slides.ts). Never a client's own site, a stock photo or an account capture.
 * Each image is one already on this page (same src, alt and size).
 */
slides?: { image: CaseImage; craft: SlideCraft }[];
```

First values (each image exists in `public/case-studies/` and on its page today): Xale: home hero desktop (website), feature grid (ui), best study abroad CRM page and Hyderabad location page (seo). Clarix: BCA Trivandrum guide (seo), home desktop and college profile (website), Kerala BCA guide on a phone (seo). DiYES: hero desktop and programmes (website). ReelsBuddy: projects board, reports and hiring (software), leads (crm). VONA: the Meta ad posters `vona-meta-ad-*.webp` (ads). Bosq: `bosq-three-chairs.webp` and the `still-*.webp` frames (film3d). Skymark: `reel-frames.webp` (video), `site-home-mobile.webp` (website). Willmount: `willmount-our-grid-2025-01.webp` (social). Luxart, Yesjay, Hiline and Big Deals: the case-study builders set `slides` as each study lands (Hiline's first site mockups and reels, Big Deals' reels and location frames, Luxart's site pages and reels, Yesjay's site pages). Until the field exists, `work-slides.ts` carries exactly the list above as `CASE_SLIDES_INTERIM` (looked up by file name inside the study, so alt and size stay the data's) and ignores it for any study that defines `slides`.

**`src/content/brand-studies.ts` (optional, better).** `added?: string` (ISO) on `BrandStudy` for exact newest-first; `craft?: "identity" | "packaging" | "social"` on `BrandPage` to replace the caption regex.

**`src/content/types.ts` / `projects/real.ts` (optional, better).** `added?: string` (ISO, the day the project went on the site) on `Project`: projects then sort by it instead of the estimated year. Suggested first values: `healthy-sugar-company-ecommerce` and `furnixr-ecommerce` "2026-09-28", `clarix-education-seo` and `xale-crm-seo` "2026-09-28", `bosq-3d-chair-films` "2026-09-30".

**`src/content/ai-videos.ts` (optional).** `lounge-chair-in-the-round` has neither `client` nor `concept`: it shows as "AI product film" until the founder says whose it is.

**`src/app/contact/_components/ContactForm.tsx` (contact run finished; minimal edit allowed).** Pre-select the need from the asking tile:

```ts
// in the useForm destructure: add setValue
const { register, handleSubmit, reset, getValues, setValue, clearErrors, control, formState: { errors } } = useForm<...>(...);

// after it
// Arriving from the closing card's asking tile (/contact?need=grow|brand|build): pre-pick that need once
useEffect(() => {
  const need = new URLSearchParams(window.location.search).get("need");
  if (need && (NEED_VALUES as readonly string[]).includes(need) && getValues("services").length === 0) {
    setValue("services", [need]);
  }
}, [getValues, setValue]);
```
Keep `node --experimental-strip-types --test scripts/lead.test.mjs` passing (it does not touch this).

### 2.10 Test

`scripts/work-slides.test.mjs` (`node --experimental-strip-types --test scripts/work-slides.test.mjs`, with a resolve hook mapping `@/` to `src/` as `scripts/lead.test.mjs` does for extensions). Asserts: no slide from a `real: false` project, no `images.unsplash.com` src, no `EXCLUDE` key, no ZAJEL case image, the ZAJEL capture only when linkable, every slide has `alt`, `perClient` holds, no client twice in a row when avoidable, the head is fresh and named, same day + salt = same order, a different day changes the tail, every `service:<slug>` feed only holds that service, and adding a fake real project (in a test fixture) makes it appear in `all` and its services' feeds with no other change.

### 2.11 Expected output on 30 Sep 2026 (reference prototype)

Library: 150 slides (81 project, 33 brand, 15 AI film, 21 case). Pool per service: performance 4, social 20, seo 3, branding 66, packaging 15, video 20, AI video 15, web 11, e-commerce 12, UI/UX 17, CRM 5, custom software 4, app 0, IT support 0.

- `all` (closing card, first 8): Clarix Education · website, Willmount · social media, DiYES International · website, TBJ · brand mockup, ZAJEL · AI film, VONA School of Design · Meta ad, Selvi Furniture · AI film, VONA School of Design · Meta ad.
- `create` (first 6): Clarix Education · brand mockup, Skymark Education · reel, Clarix Education · brand mockup, Damascas · brand mockup, Bosq · 3D product film, Ynad Mount Resort · brand guidelines.
- `scale`: Xale CRM · SEO page, ReelsBuddy · platform, VONA · Meta ad, ReelsBuddy · CRM, VONA · Meta ad, ReelsBuddy · platform, VONA · Meta ad, Branch Accounts CRM · CRM, Xale CRM · SEO page, Clarix Education · SEO page.
- Menu, Industries: real estate Big Deals / Hiline; education DiYES, Clarix, VONA; restaurants Damascas, Tea Today; hotels Ynad, Willmount, Kuruva; retail Selvi (AI), Furnixr, Kursii; construction Evergreen, Blaze, Defzen; automotive Moto Craze; fashion Tailor on Wheels; FMCG Healthy Sugar, Proteinuts; healthcare, jewellery, beauty: word blocks (no real work).
- `recent` (phone menu): Xale CRM · website, Willmount · social media, Clarix Education · website, ReelsBuddy · platform, DiYES International · website, Damascas · brand guidelines.

---

## 3. Motion system: `src/components/work-slider/`

| File | Kind | What |
|---|---|---|
| `drift.ts` | plain TS | The generalised engine: a TypeScript port of `scratchpad/slider-proto/src/drift.js` (measured in the engine study). Options `root, track, lean?, axis: "x" \| "y", direction: -1 \| 1, speed: number \| () => number, boost = false, paused, drag, onCopies`. Changes from the prototype: the fling glide eases back in about 0.3 s (tau 0.1, not 0.45), `hold("budget")` exists for the phone budget, `destroy()` also clears `will-change`. |
| `../home/marquee/engine.ts` | wrapper | `createEngine()` becomes a thin call to `createDrift({ boost: true, lean, speed: () => wide ? 88 : 61, axis: "x", direction: -1 })`, so the client strip behaves exactly as today. |
| `WorkDrift.tsx` | client | Row or column drift of slides (3.2). |
| `relay.ts` | plain TS | Relay constants, the transition (Web Animations) and the preload helper. |
| `RelayGroup.tsx`, `RelayCell.tsx` | client | Section conductor and one mosaic cell (3.3). |
| `SiteScroll.tsx`, `SiteScrollSequence.tsx`, `SiteScrollGroup.tsx`, `scroll-motion.ts`, `site-scroll.module.css` | client / TS | Living captures (`site-scroll-api.md`). |
| `MotionGroup.tsx` | client | A pause context for a card or section with mixed movers, plus `MotionControl` (the button). Relay and site-scroll groups extend it. |
| `motion-budget.ts` | plain TS | Phones: at most one continuous mover (drift or site scroll) runs in view; the one with the largest visible area wins, the rest `hold("budget")`. IntersectionObserver ratios only, no scroll listener. |
| `Chip.tsx` | server-safe | The caption chip. |
| `work-slider.module.css` | styles | Slides, chips, drift, relay, reduced motion. |

### 3.1 Shared behaviour contract

| Concern | Rule |
|---|---|
| Boot | After first paint in idle time (`afterPaint` from `@/lib/gsap`), and only once the group is within 80 px of the viewport. The server HTML is the still first frame, correct and complete without JS. |
| At rest | Drift: one Web Animations transform per track. Relay: nothing between changes (a `setTimeout` chain, no animation-frame loop). Site scroll: one Web Animations transform. |
| Transforms always present | Every element that ever animates (drift tracks, relay layers, site-scroll tracks, the asking tile's layers and letters) carries a transform at rest (`translate3d(0,0,0)` or its parked value), and nothing toggles `visibility` or `display` to show or hide a layer. Switching "has a transform" on or off costs a layout in Chrome (measured on the asking-tile prototype: 1.8 to 2.9 layouts a second before, 0 after). |
| Page scroll | Nothing. No scroll listener anywhere in this system. |
| Hover | Mouse only, from the first real `pointermove` (a group scrolled under a resting cursor keeps moving). A drift eases to a stop in about 0.3 s and picks back up in about 0.2 s; a relay starts no new change (a change in flight finishes). A site scroll is the exception (founder, 2 Oct 2026): the hovered website keeps scrolling, or starts if it was waiting its turn (7.1). |
| Keyboard | Focus inside the group holds it; a drift eases the focused item to mid-frame (engine `focusItem`, `data-i` on the link). |
| Pause control | `MotionControl`: a text button "Pause" / "Play" with a 10 px filled glyph, 13 px, `fg-3` on dark or `#0b0d12` at 60% on cream, `aria-pressed`, a hidden suffix naming the group ("Pause the moving work in this section"), 44 x 44 px target with negative margins so it adds no height. Hover colour to `fg` / ink in 150 ms. Hidden under reduced motion and on still devices (`html[data-motion-still]`). |
| Touch | Rows: horizontal swipe follows the finger (`drag`, `touch-action: pan-y`), a fling glides back into the drift in about 0.3 s, a tap straight after a drag is swallowed. Columns and relays: no drag. |
| Offscreen, hidden tab | Paused (IntersectionObserver per group, `visibilitychange`), `will-change` removed, timers cleared. |
| Reduced motion | No drift, relay, site scroll or rotating text. Rows become a still, scrollable snap row; columns and relays show their first slide; site scrolls show the page top; the asking tile shows "hi.". |
| Still devices | Data Saver on, or `navigator.deviceMemory` 2 GB or less (`motion-store.ts` `stillDevice()`, which sets `html[data-motion-still]`), and the verifiers' `?motion=off`: exactly as reduced motion. The site-wide lite flag (`html[data-perf=lite]`: 4 cores or 4 GB) no longer stops the movers (changed 2 Oct 2026): WebKit reports 4 cores on every iPhone, so lite would have stilled every slider on most phones. Lite still drops glass, grain, the WebGL glow and extra videos. |
| Phones | `motion-budget.ts`: at most one continuous mover in view. Relays change one cell at a time as on desktop; inside a horizontal swipe rail (the process cards) a relay slides vertically so it never competes with the swipe. |
| Copies | Drift copies are `aria-hidden` + `inert`, `alt=""`, added until `ceil(frame / copy) + 1` (min 2). |
| Payload | Client props are `ClientSlide`s only. |

### 3.2 `WorkDrift`

```tsx
<WorkDrift
  slides={clientSlides}           // in order; fewer than 4 = a still row, no engine
  variant="row"                   // "row" | "column"
  direction="forward"             // row: leftward; column: upward. "reverse" flips it
  speed={{ wide: 32, narrow: 24 }} // px/s, fixed, so adding work never speeds it up
  height={{ lg: 340, sm: 280, base: 176 }} // row: slide height px per breakpoint; column: the frame gives the width
  ratioClamp={[0.62, 1.45]}       // row widths = height x clamped ratio; column heights = width / clamp(ratio, 0.8, 1.5)
  gap={{ sm: 12, base: 8 }}
  captions="below"                // "below" (13 px "Client · craft") | "chip" | "none"
  links                           // slides are links to their work (first copy only; copies inert)
  drag                            // rows only
  label="Selected Marketlube work"
  control="inline"                // "inline" (caption line above the row) | "external" (a MotionGroup's control)
  from="lg"                       // below this width: a still snap row (no engine)
  decorative={false}              // true: the whole drift is aria-hidden (closing card)
/>
```
Server-rendered first copy (links carry `data-i`), images with `width`/`height` from `ratio` (so the ResizeObserver never restarts the drift), `loading="lazy"`, exact `sizes`.

### 3.3 Relay: `RelayGroup` + `RelayCell`

```tsx
<RelayGroup id="services" label="the work in these services" interval={3400} control="external">
  ...
  <RelayCell slides={clientSlides} sizes="(min-width: 1280px) 416px, (min-width: 768px) 61vw, 46vw"
             fit="cover" direction="left" chip decorative />
  ...
  <MotionControl />
</RelayGroup>
```

- The cell renders its first slide on the server (`next/image`, `fill`, the given `sizes`, alt from the slide unless `decorative`). Later slides are data until needed.
- **Conductor**: one `setTimeout` chain per group. First change 2.4 s after the group is at least 35% in view and its entrance reveal has finished; then every `interval` (3.4 s default; 3.8 s in the process frames). Each tick picks the next cell in DOM order (round robin) that is at least 35% in view, has 2 or more slides and whose next slide has decoded; if none, it waits for the next tick.
- **Preload**: 1.2 s before a cell's turn, its next slide is built off-DOM (`getImageProps` + `decode()`). Nothing else is fetched ahead.
- **Change**: a new layer with the decoded `<img>` (and its chip) is inserted above; two Web Animations run for 900 ms, `cubic-bezier(0.65, 0, 0.35, 1)`: incoming `translate3d(100%,0,0)` to 0, outgoing 0 to `translate3d(-28%,0,0)` (a slight parallax under the new one). `direction="up"` uses the same on the Y axis. Then the old layer is removed. At most 2 layers per cell, ever.
- The cell keeps its size (the layout already fixes it); the hover zoom (`.zoom`, 1.03, 220 ms) wraps the layers, so it applies to whichever slide shows.
- Accessibility: once the relay starts, image layers are `aria-hidden`; the cell's link text (bento) or the static caption (process, gallery) is what assistive tech reads.

### 3.4 Site scroll

See `docs/progress/site-scroll-api.md` (component, frames, motion, contract, budget). Summary in section 7.

### 3.5 Visual tokens per placement

| Placement | 1440 | 768 | 390 | Gap | Radius | Caption | Speed / interval | Direction |
|---|---|---|---|---|---|---|---|---|
| Closing card column | 276 to 300 wide x 494 to 708 tall tile; slides full width, 184 to 345 tall | 3/4 tile about 226 x 301 | square about 167 x 167 | 8 px | 8 px slides, 12 px card | chip | 22 / 18 / 16 px/s | up |
| Closing card site tile | 276 to 300 x 242 to 349 | 3/4 tile about 226 x 301 | hidden | n/a | 8 px | chip | auto, about 48 px/s, 4 screens | page scrolls down |
| Asking tile | 276 to 300 x 242 to 349 | 3/4 tile about 226 x 301 | square about 167 x 167 | n/a | 8 px | none | hold 1.9 s ("hi." 2.4 s), change 0.49 s at most | letters rise |
| /about strip | 340 tall, widths 211 to 493 | 280 tall | 176 tall, still snap row | 12 / 12 / 8 px | 8 px | below, 13 px | 32 px/s from lg only | left |
| Bento tiles | 200 / 308 / 416 / 524 x 304 | 6 cols x 232 (lg 256) | 171 x 171 | grid | 10 px | chip | relay 3.4 s; Web and E-commerce: site scroll, 4 screens | from right |
| Process Create | 511 x 237, 253 x 190 x 2 | rail card | about 197 x 90, 96 x 72 x 2 | 6 px | 6 px | chip + static figcaption | relay 3.8 s | from right; up on phones |
| Process Launch | 509 x 433 desktop site + 255 x 241 the same page on a phone, in sync | rail card | about 197 x 166, still | 6 px | 6 px | chip + figcaption | site scroll auto (about 69 px/s), 4 screens | page scrolls down |
| Process Scale | 509 x 433 | rail card | about 197 x 166 | 6 px | 6 px | chip + figcaption | relay 3.8 s | up (varies from Create) |
| Included gallery | 496 x 310 + 242 x 182 x 2 | as lg below 1024: strip | 113 x 135 x 3 | 12 px | 10 px (8 on phones) | caption under the big cell, chips on small | relay 3.4 s; web and e-commerce big cell: site scroll | from right |
| Location grid | 419 x 314 | 2 cols, 4:3 | 80 x 80 rows, still | grid | 8 px | chip | relay 3.4 s from md | from right |
| Menu preview | 272 x 340 | n/a | n/a | n/a | 12 px frame | the preview caption | 0.8 s, then every 2 s (the bar's own CSS animation) | push from right |

Chip: 11 px / 500, white on `#0b0d12` at 70%, radius 4, padding 4 x 8, 8 px (10 on lg) from the bottom-left, `max-width: calc(100% - 20px)`, ellipsis, `aria-hidden`. Captions under frames: 13 px, `fg-3`, client in `fg-2`.

`sizes`: the bento (`sizesFor(slug)`), process (`SIZES` in `visuals.tsx`), "What's included" and location grid keep their current strings (the boxes do not change). New ones: closing card column `(min-width: 1024px) 300px, (min-width: 640px) 31vw, 45vw`; closing card site tile `(min-width: 1024px) 300px, 31vw`; /about strip, per slide, `(min-width: 1024px) <round(340 x r)>px, (min-width: 640px) <round(280 x r)>px, <round(176 x r)>px` with r the clamped ratio; site-scroll frames the width of the box they replace. The menu keeps its fixed 640 px URL (a plain `<img>`, as today).

Neighbours never all move the same way: on home the bento relays move sideways, the reels strip drifts with scroll, the process frames alternate sideways (Create), a scrolling page (Launch) and upward (Scale), and the closing card rises (column up, page scrolling, letters rising: one direction per card, on purpose, so it reads calm).

---

## 4. HOME PAGE

### 4.1 Rotation mechanism (founder: "shuffles, so newer/and lot more contents can be added there")

**Chosen: a seeded daily order on the server, with a fresh head, regenerated once a day.**
- Every home section that shows work (hero excepted) takes its pieces from `src/lib/work-slides.ts` (2.5): newest first, the first visible slots always filled from the fresh tier, the rest rotating daily. The seed is the date in India plus a placement salt, so each section rotates differently and each day differs.
- The order is fixed at render time and shipped in the HTML and the props, so server and client agree (no hydration mismatch), nothing reorders after paint (no flash), every slot keeps its box (no layout shift), and the hero, which is the LCP at 1440, is untouched.
- Freshness without deploys: `export const revalidate = 86400` in `src/app/layout.tsx` (every route is statically generated, then regenerated at most once a day in the background, so the rotation moves daily and the fresh tier ages out on its own). A deploy re-renders everything at once, so new work appears the moment it ships. Cost on Vercel Hobby: at most one background regeneration per route per day (about 115 routes, so at most about 3,500 ISR writes a month, and only for routes that get visited); check the project's Usage page after the first week. If the founder prefers no ISR, delete that one line: rotation then moves on each deploy.
- **More content, same length**: relays hold 6 to 12 pieces per cell, the closing card column 16, the /about strip 24, the rail 8 (chosen from all). Adding a project or a case study grows the pools, never the page.

Rejected, and why:
- **Shuffling in the browser after load**: the server HTML and the first client render would disagree (a hydration mismatch, or a visible swap after paint), screen readers would meet a different order than sighted users, and the LCP window could see images change.
- **Reordering only offscreen slides**: DOM work while the visitor scrolls (the one thing "no slowing down" forbids), unpredictable order, and more code for less effect than a daily rotation.
- **Long newest-first strips alone**: new work always shows first, but the first slots never change between additions; kept as the base (every list is newest first), with the daily rotated tail on top.

### 4.2 Every home section that shows work

| # | Section (component) | Today | New | Feed | Rotation |
|---|---|---|---|---|---|
| 1 | Hero work wall (`WorkWall`, `content/wall.ts`) | 45 tiles, drifting, LCP at 1440 | **Unchanged** | curated (case-study run's file) | none |
| 2 | Manifesto pictures (`HomeIntro` `MediaPill` x 3) | Tea Today logo, Hiline laptop, accounts CRM | Same pills (still), pictures picked daily from the feed | brand: `crafts identity`; web: `website, store`; crm: `crm, software` (focus from the slide) | daily head (salt `pill:<word>`) |
| 3 | Services bento (`ServicesBento`, `ServiceVisual`) | 9 fixed works, 1 photo, 4 word blocks | Relay per tile, Web and E-commerce living sites, AI video posters (4.4) | `service:<slug>` per tile | fresh head per tile + daily tail |
| 4 | Showreel (`ShowreelScene`) | film | Unchanged | | |
| 5a | Reels strip (`ReelsStrip`) | 8 hand-listed reels + 2 word tiles | Same strip and player; the reels come from the feed (video and film3d, portrait only, `mediaKey` kept so the player still plays them), word tiles stay at positions 3 and 7, 10 reels max. Captions: named client "Skymark · reel"; the five unnamed Brand Reels keep their current short captions via a small override map in `ReelsStrip.tsx` ("Fashion · streetwear edit") | crafts video, film3d, ratio below 1 | daily |
| 5b | AI films teaser (`AiVideosTeaser`) | first 4 to 6 in curated order | Same component; list = `slides({ crafts: ["aifilm"] })` newest first, at most 2 per client in the first row, fresh head rotated daily; the justified-row logic stays | aifilm | daily |
| 6 | Selected work rail (`WorkRail`) | 8 `featured` projects, mostly 2023 to 24 work | 8 cards from `cards()`: real projects with a `/work` page plus brand studies (case studies stay in section 7), newest first, head 3 fresh, daily tail; `featured` becomes a +1 boost in the tail, not a filter | cards | daily |
| 7 | From the house of (`ProofStory`) | Xale, ReelsBuddy, Clarix, ZAJEL (live: TasHeel) + 3 stores | House pair unchanged; **Xale's screen becomes a living capture**; client row 1 stays Clarix (the checked #1); **client row 2 rotates daily** among live client case studies newest first (`fromCaseStudy()` rows; ZAJEL only where linkable), and shows a living capture when its study has one; **stores scroll by themselves** (browser frame + site scroll) instead of on hover. One `SiteScrollGroup mode="relay"` for the section | case studies, stores | daily (row 2) |
| 8 | Numbers (`StatsPresence`) | place photos | Unchanged (places, not work) | | |
| 9 | How we work (`ProcessStory`) | 6 fixed pictures | Create relay, Launch living sites, Scale relay (4.3) | create / sites / scale | fresh head + daily |
| 10 | Industries (`IndustriesProof`) | industry tiles | Unchanged (brief) | | |
| 11 | Insights (`LatestInsights`) | post covers | Unchanged (a cover belongs to its post) | | |
| 13 | Closing card (`CTABand`) | Bosq film, Tea Today, "hi" | Section 5 | all + sites | daily (salted by the card's title) |

Motion budget on the home page, desktop: at most one change at a time per section, one scrolling site per section, drifts only where listed; everything sleeps offscreen, so in practice one or two things move in any viewport.

### 4.3 "How we work · Five steps" (founder example 1: `founder-8.png`)

Files: `src/components/home/process/visuals.tsx` (becomes data-driven; `STEP_LOOKS` keeps colours and layouts), `ProcessStory.tsx` (passes the feeds; stays a server component), `process.module.css` (layer styles). `ProcessStack.tsx` is dead code: delete it.

- **Discover, Strategise** (founder, 3 Oct 2026: real screens from our work instead of the two stock photos): each one `RelayCell`. Discover relays our dated checks (`checkSlides()`: every verified Google ranking screenshot in the case studies, chip "<client> · Google result", and each Meta Ad Library capture, "<client> · Meta Ad Library"), in from the right (up inside the phone rail). Strategise relays the thinking pages of our brand books (`planSlides()`: a logo's concept or construction, a brand's architecture, labelled as such; never a mockup, a photo, the proposal or a noindex book), up. Figcaptions: "Our work: dated Google search checks and Meta Ad Library lookups" and "Our work: concept, construction and architecture pages from our brand books". Neither list is part of `library()`; Scale leaves out the Google results Discover shows (its caption now ends "ads and SEO pages").
- **Create** (weeks 3 to 6): the colour block stays; its three picture cells become `RelayCell`s fed by `deal(slides(create feed), [wide, square, square])`, so the wide top cell takes landscape pieces (brand-study pages at 1.56 suit it) and the two small cells the rest. Each cell leads with fresh work (on 30 Sep: a Clarix brand mockup, a Skymark reel frame, a Damascas mockup). Chips name each client. The figcaption becomes static: "Our work: identities, packaging, social and films, newest first".
- **Launch** (go-live): the big cell becomes a `SiteScrollSequence` (desktop captures of websites, `frame="bare"`, newest first by their case study's `published`: on 30 Sep Yesjay, Luxart and Skymark lead, then ReelsBuddy, DiYES, Clarix and Xale, the head rotating daily), 4 screens a site, then the next site slides in. The small top-right cell is a `SiteScrollMirror` of that sequence: **the same page on a phone** (the mobile capture), in a `SiteScrollGroup mode="sync"`, so desktop and phone scroll the same page together, hold together and change site together (the founder's Xale pairing, alive). They count as one mover. Chip on the big cell "Xale · website". Figcaption: "Our work: websites we launched, on a desktop and a phone". Below lg (the swipe-rail card) the big cell is a relay of website stills (`service:web-development`), sliding up, and the small cell a still.
- **Scale** (ongoing): the single cell is a `RelayCell` (direction up) fed by the scale feed (Xale and Clarix search pages, ReelsBuddy reports and board, the accounts CRM, VONA's Meta ads). Figcaption: "Our work: dashboards, platforms, ads and SEO pages".
- One `RelayGroup` for the whole story (interval 3.8 s) and one `MotionControl` at the right end of the current chapter's figcaption line (lg) or under the rail (phones). The relay respects `ProcessTracker`: nothing changes until a chapter has revealed (`data-on`), and only chapters in view change.
- The reveal (`.img` scale 1.06 to 1) applies to the first slide only; later slides move their layer, never `.img`, so the two never fight.

### 4.4 Services bento (founder example 2: `founder-9.png`)

Files: `ServicesBento.tsx`, `ServiceVisual.tsx`, `home/services/editorial.module.css`, `home/services/ServicesPlayer.tsx` (hosts the `RelayGroup`).

| Tile | New content | Notes |
|---|---|---|
| grow / brand / build pillar blocks | unchanged | the band headings |
| Performance Marketing | relay: VONA Meta ads (and any future `ads` slides) | the `performanceDash` key visual goes (no client) |
| Social Media Marketing | relay: 8 social accounts, Willmount grid, Damascas social templates, Skymark reel frames | |
| SEO & AI Search | **word block stays** ("seo") | calm anchor; SEO proof lives on its page |
| Branding | relay: the 5 brand studies (thumb + mockups) then Kursii, Tea Today, Moto Craze, Evergreen | brand studies lead (fresh) |
| Packaging Design | relay: Ynad amenities, Tagus cartons, Tea Today, Proteinuts, Evergreen print | `exclude` keeps Branding's pieces out |
| Video Production | relay of stills: Bosq frames, Skymark reels, reels, Evergreen film | the playing Bosq video goes (no video in the bento; it was the section's only one) |
| AI Video Production | **relay of the 15 AI film posters** (replaces the "ai video" word block and its stale comment) | phones: the 2:1 banner, posters cropped centre |
| Web Design & Development | **living sites**: `SiteScrollSequence` (desktop captures, bare, 4 screens a site) from md; below md a relay of website stills | |
| E-commerce Development | **living stores**: Healthy Sugar, Furnixr (desktop captures) from md; below md a relay of store stills | same `SiteScrollGroup mode="relay"` as Web: one scrolls at a time |
| UI/UX Design | **word block stays** ("ui/ux") | anchor |
| CRM Development | relay: accounts CRM, ReelsBuddy leads and board | |
| Portals & Custom Software | relay: ReelsBuddy reports, board, hiring | |
| App Development | placeholder photo stays, uncaptioned | gated until 2 shipped apps; mobile websites never stand in for apps |
| IT Support | **word block stays** ("it support") | no real work to show |

- The credit line under a relaying tile ("Client: Tailor on Wheels") goes; the chip on the picture names the client of whatever shows. Static tiles keep their line.
- One `RelayGroup` for the section (interval 3.4 s): one tile changes at a time, only tiles in view; the tabs on phones show one band, so only that band's tiles change.
- `MotionControl` sits in the header row (`.headTop`), left of "All services".
- Section-level `exclude`, so the same picture never shows in two tiles at once.
- Reduced motion / lite: every tile shows its first (freshest) piece, still.

### 4.5 Rail, teaser, reels, proof, pills: data rules

- `cards({ salt: "rail", max: 8, head: 3 })` returns `{ id, href, title, line, meta, image: ClientSlide }`: projects (`title`, `tagline`, "<category label> · <location or market>", cover) and brand studies (`name`, `oneLiner`, "<kind> · <location>", thumb). `RailCard` takes this shape instead of a `Project`; the lime "all work" end tile stays.
- `ProofStory` client row 2: `caseStudies.filter(live client, linkable, not noindex, not Clarix)` ordered by `published`, fresh head rotated daily (salt `proof:client`); rendered through the existing `fromCaseStudy()`; if `captureFor({ caseStudy })` returns a capture, the row's picture is a `SiteScroll` (desktop, bare) in the section's group.
- Store tiles: `StoreStage` gains `live` (default on): the browser frame's tall capture comes from `captureFor({ project })` (the store's project page slug) when present (else today's long shot) and scrolls on its own (`SiteScroll frame="browser"` with the store's domain); the phone frame stays still. The same change applies on `/services/ecommerce-development#stores`, in one group.

### 4.6 Home spots that stay static (one line each)

Hero wall (the LCP; hero media stays static), showreel (a film), numbers (places), industries (brief), insights (post covers), FAQ, the Discover and Strategise photos (not our work), SEO / UI/UX / IT support word blocks and the app placeholder (anchors, or no real work).

---

## 5. CLOSING CTA CARD (`src/components/sections/CTABand.tsx`)

Above the footer on about 18 route types (home, services hub and pillars, industries, work, case studies, branding studies, blog, about, AI videos, people, location pages). Founder screenshot `founder-1048.png`.

### 5.1 Structure and files

- `CTABand.tsx` becomes a **server component** with the same props (`title`, `lead`, `eyebrow`), so none of the 18 call sites change. It builds `slides({}, { salt: "cta:" + title, head: 3, max: 16, perClient: 2 })`, `sites({ device: "mobile", salt: "cta:" + title, max: 6 })` and `ctaAsks(services)`, and renders the copy as server HTML.
- `CtaMotion.tsx` (client): the entrance reveal that `CTABand` does today (`data-armed` / `data-on`, 0.6 s, `--i` stagger), plus the card's `MotionGroup`. Movers start 700 ms after `data-on`.
- `AskTile.tsx` (client) and `cta-asks.ts` (data) sit next to `CTABand.tsx`.
- Keeps `data-cta` and `data-cta-band` (the floating WhatsApp button steps aside), the cream `#f1ece2` card, ink type, the promise line.

### 5.2 Layout per width

| Width | Tiles | Order |
|---|---|---|
| lg and up | 2 x 2 grid as today: **work column** (row span 2) · **site tile** (top right) · **asking tile** (bottom right) | column, site, ask |
| 640 to 1023 | 3 tiles in a row, 3:4 | column, site, ask |
| below 640 | 2 squares (the 108 px row was too small for words: the asking tile needs about 167 px) | **ask first**, then column; the site tile is not rendered |

### 5.3 The work sliders in the card

- **Work column** (`WorkDrift variant="column" decorative`): up, 22 px/s (lg), 18 (sm to md), 16 (phones); slides fill the column width, heights from the clamped ratio (0.8 to 1.5), 8 px gaps in the card's cream, radius 8, chips ("Damascas · brand guidelines"). No links (the card already has three), `aria-hidden`. With the plain salt `cta` it opened on 30 Sep on Clarix, Willmount, DiYES, TBJ (2.11); each page's title salts the rotation, so /about and /services open on different fresh work.
- **Site tile** (`SiteScrollSequence device="mobile" frame="bare"`): a phone-width capture of a site we built scrolling slowly (about 48 px/s, 4 screens), then the next site slides in; chip "Xale · website". Hidden below 640 (never loaded there).
- Both replace today's Bosq video (the card no longer decodes a video on every page view) and the fixed Tea Today tile.

### 5.4 The asking tile: concepts

Three concepts considered in depth, two prototyped on the dev server and recorded (8.5 s each, 1440 x 1100, Chrome), one chosen:

| | Concept | Verdict |
|---|---|---|
| A | **Masked vertical roll (odometer)**: every phrase a full tile-sized cell in one column; the column steps up one cell per change (one transform). Prototyped: `docs/research/slider-shots/asks/asks-a-roll.webm`, sheet `sheet-a-roll.png`. | Cheapest (one animation), but each bottom-anchored phrase travels a whole tile height (about 260 px) in 460 ms and the tile is **empty indigo mid-change** (sheet frames 6.00 to 6.04 s): a slot-machine flick, not calm. Size changes between phrases feel mechanical. Rejected. |
| B | **Per-letter rise through line masks** (the site's own SplitHeading language: letters rise from under each line's clip, small stagger). Prototyped in two exits. **B1** letters of the old phrase rise out while the new rise in: `asks-b1-rise-letters-out.webm`, `sheet-b1-rise-letters-out.png`. **B2** the old phrase lifts 5% and fades out in 150 ms, then the new letters rise in: `asks-b2-rise-fade-exit-chosen.webm`, `sheet-b2-chosen.png`, phone row `sheet-b2-phone-row.png`; then re-recorded with the final timing and parking of 5.6: `asks-b2-final.webm`, `sheet-b2-final.png` ("hi." fades from 5.34 s, "need / videos?" is readable by 5.46 s and at rest by 5.55 s). | B1: the big outgoing "hi." crosses the incoming letters for about 150 ms (cluttered frames 3.50 to 3.66 s). **B2: chosen.** Clean: the old phrase is gone before the new letters arrive; readable after about 250 ms, at rest within 490 ms (5.6); letters travel only their own line height; it matches how every section heading on the site arrives. |
| C | **Split-flap board**: each character flips on two hinged halves. Considered, not prototyped. | Needs monospace cells (breaks Poppins' proportional rhythm), two 3D-rotated layers per character, and reads as an airport board: an ornament and a novelty, not editorial. Rejected. |
| | Also ruled out | Typewriter with a caret (cliche), blur or glow crossfades (AI look, banned), scrambling glyphs (reads "hacker"), chat bubbles with typing dots (typewriter-adjacent), a sideways slide (fights the column's vertical drift and the phone swipe grammar). |

Tuning found in prototyping (already in B2): park and start the letters at `translate3d(0, 1.5em, 0)`. At 112% the padded line mask (`.split-line-mask` reaches 0.24em under the line box) let the tops of tall letters peek (B1 sheet, 3.38 s); at 1.25em the top of the "/" in "ui/ux" (Poppins draws it taller than the ascenders) still showed as a 2 px dash under whichever phrase was on screen. At 1.5em a pixel diff of the tile with every other phrase parked against the tile alone is 0 for all 15 phrases.

### 5.5 Phrases and mapping (`src/components/sections/cta-asks.ts`)

Lower case to match the tile; "\n" is the line break; one question per service, from `services.ts`, so a new service gets its own question automatically.

| Order | Text on the tile | Service | Need (for `/contact?need=`) |
|---|---|---|---|
| 0 | hi. | (greeting) | none |
| 1 | need / videos? | video-production | brand |
| 2 | seo? | seo | grow |
| 3 | a new / website? | web-development | build |
| 4 | a brand? | branding | brand |
| 5 | ads that / pay back? | performance-marketing | grow |
| 6 | an online / store? | ecommerce-development | build |
| 7 | packaging? | packaging-design | brand |
| 8 | social / media? | social-media-marketing | grow |
| 9 | a crm? | crm-development | build |
| 10 | ai / videos? | ai-video-production | brand |
| 11 | an app? | app-development | build |
| 12 | ui/ux / design? | ui-ux-design | build |
| 13 | custom / software? | custom-software-development | build |
| 14 | a helpdesk? | it-support (lower-case "it support?" would read as the pronoun) | build |

```ts
export type Ask = { key: string; lines: string[]; need?: "grow" | "brand" | "build"; size: string };
export const ASK_BY_SERVICE: Partial<Record<ServiceSlug, string>>; // the table above
export const ASK_ORDER: ServiceSlug[];  // the order above (pillars alternate); unlisted services follow in services.ts order
export function ctaAsks(list: Service[]): Ask[]; // "hi." then one per service (every service, gated ones too: the tile asks, it doesn't link to the page)
```
- **Fallback** for a service with no entry: its `name` lower-cased, anything from " & " on dropped, a trailing "services" dropped, "?" added, split onto two lines at the space nearest the middle when the line is wider than 5.0 em ("Influencer Marketing" → "influencer / marketing?").
- **Sizing without layout**: each phrase gets a CSS `font-size` computed on the server from Poppins 600 advance widths (measured in Chrome on 30 Sep 2026; the table lives in `cta-asks.ts`, unknown characters count 0.62 em; tracking -0.05em): `min(<78 / (lines x 0.92)>cqh, min(<84 / widest line em>, 70)cqw)`. "hi." resolves to `min(84.78cqh, 70cqw)`, "need / videos?" to `min(42.39cqh, 23.71cqw)`. The tile is `container-type: size`; every phrase is absolutely positioned (left 7cqw, right 5cqw, bottom 5cqw, line-height 0.92, weight 600, white, tracking -0.05em). The tile never changes size and nothing around it moves.
- Look: the tile keeps `#280cf2` with white type; a small white 75% arrow (lucide ArrowRight, `max(14px, 7cqw)`) at top right nudges 2 px on hover (200 ms). No other chrome.

### 5.6 Timing

| Step | Value |
|---|---|
| Hold | 1.9 s per question; "hi." 2.4 s (a greeting pauses) |
| Exit | old phrase: opacity 1 to 0 and `translateY(-5%)`, 150 ms, `cubic-bezier(0.5, 0, 0.75, 0)` (one animation on the phrase layer) |
| Entrance | starts 90 ms after the exit starts; each letter `translate3d(0, 1.5em, 0)` to 0 inside its line mask, 320 ms, `cubic-bezier(0.19, 1, 0.22, 1)`; stagger `min(18 ms, 80 ms / (letters - 1))` |
| Whole change | 490 ms at most from the first frame of the exit to the last letter at rest (the brief: 350 to 500 ms); the new phrase reads after about 250 ms. The recordings ran a slightly slower profile (460 ms nominal, letters 380 ms, settled by about 600 ms); the tighter numbers keep the same look |
| Cycle | 15 phrases, about 36 s |

Only transform and opacity animate, on at most one phrase layer and about 16 letter spans at a time. Measured on the prototype (dev server, 8 s windows, three tiles animating at once, against the same page with the tiles held still): about 3 extra style recalcs per second per tile, about 3 ms/s of main thread per tile, and **0 layouts**. The first version cost 1.8 to 2.9 layouts a second: it toggled `visibility` on the phrase layers, and its layers and "hi." letters had no transform at rest, so starting and cancelling an animation switched "has a transform" on and off, which Chrome lays out. The fix (now in `src/app/dev/cta-asks/AskProto.tsx`, and required in the build): every phrase layer stays visible and carries `transform: translate3d(0,0,0)` at rest, every letter always carries a transform (`translate3d(0,0,0)` shown, `translate3d(0,1.5em,0)` parked under its mask), letters are parked by writing that inline transform before their animations are cancelled, and the letter spans are built once, in one batch, before the first change. The page's always-running header dot (`.dot-lume`) already forces one style recalc per frame, so the tile adds no per-frame work of its own.

### 5.7 Behaviour and accessibility

- The server HTML has only "hi." (and the link). The other phrases are data (`asks` props), built into letter spans on the client the first time the tile is in view, so every page's HTML does not carry a list of service words.
- Runs only while at least 35% in view and the tab is visible; holds on mouse hover (first real move), on focus, and when the card's Pause is pressed; the hold keeps the current phrase and restarts its hold time on resume.
- Reduced motion and lite: "hi.", still.
- The rotating words are `aria-hidden`. The link's accessible name is static: `aria-label="Need videos, SEO, a website or a brand? Start a project."`
- One `MotionControl` for the whole card, at the right end of the promise line ("Every rupee you spend with us has to earn its keep." ... "Pause"), ink at 60% on cream, 44 px target; it pauses the column, the site tile and the asking tile together. On phones the promise line sits right above the tiles, so the control is next to what it controls.

### 5.8 Link behaviour

- `<Link href="/contact" prefetch={false}>`. The href in the HTML never changes.
- A primary **pointer** click (`event.detail > 0`, button 0, no modifier keys) on a question: `preventDefault()` and `router.push("/contact?need=" + need)`. "hi." goes to plain `/contact`. Keyboard activation and assistive tech (`detail === 0`) go to plain `/contact`: they did not see a word, so nothing is pre-picked for them. Middle click, cmd-click and copy link get plain `/contact`.
- `/contact` pre-selects the need block from `?need=` (patch in 2.9). Hover pauses the rotation, so what the pointer clicks is what it saw.

---

## 6. NAVBAR MEGA MENU (`MegaMenu.tsx`, `mega.module.css`, `navTypes.ts`, `Header.tsx`, `layout.tsx`)

### 6.1 What changes

Today each item has one hard-coded picture in `MegaMenu.tsx` (`SERVICE_FEATURE`, `INDUSTRY_FEATURE`), several of them 2023 to 24 work and some out of date (the "ai video" word, `proteinMobileAlt`, a Proteinuts storefront standing in for apps). New: each item's preview comes from the selector (newest real work for that service or industry, up to 5 pieces) and gently moves through them while the visitor rests on that item. Everything that makes the menu feel instant stays.

### 6.2 Data per menu item

- `navPreviews()` (server, in `work-slides.ts`), called in `src/app/layout.tsx` and passed to `<Header previews>` then `<MegaMenu previews>`:
```ts
// navTypes.ts
export interface NavSlide { src: string; title: string; cat: string; href: string } // src = the exact 640 px URL
export interface NavWord { word: string; bg: string; fg?: string; title: string; cat: string; href: string }
export interface NavPreviews {
  slides: NavSlide[];                              // one shared table, no duplicates
  services: Record<string, number[] | NavWord>;    // up to 5 slide indexes, or a word block
  industries: Record<string, number[] | NavWord>;
}
```
- Services: `service:<slug>` feed, perClient 2, max 5. Industries: `industry:<slug>` feed, perClient 2, max 5. Items with no real work keep today's word blocks and links: IT support ("it support", `/services/it-support`), healthcare ("health"), jewellery ("gold"), beauty and wellness ("beauty"), each to its playbook. App development is not in the nav (gated).
- `src` is the exact URL the registry decodes and the `<img>` shows: `imageLoader({ src, width: 640 })` from `src/lib/image-loader.ts` (Cloudinary `w_640`, local files `/_img/640/...` in production).
- `title` = the client (or study) name; `cat` = the craft in sentence case, brand studies their `kind` ("Brand guidelines"); `href` = the slide's link, else the service or playbook page; the action line keeps `actionFor(href)` ("View the case", "Open the playbook", "Watch the showcase", "See the service").
- Payload: about 50 unique slides, at most 8 KB raw (about 2 KB gzip) in the root layout's props, sent once per hard load (layouts persist across client navigations).
- The phone sheet's "Recent work" rail (`SHEET_WORK` in `Header.tsx`): `recentWork()` (6 pieces, one per client, newest first, daily head), passed the same way. No motion (it is a menu): a still swipe row as today, 144 px wide 4:5 cards.

### 6.3 The preview relay

- **Row change** (pointer over a row, or focus): exactly as today. The highlight is written in the event (no React), the preview swaps to the new item's **first** slide once decoded (usually already, from the preload), 120 ms fade, caption in the same commit, never an empty frame, at most 2 layers. Any running relay step for the previous item is cancelled.
- **Steps** (rebuilt 2 Oct 2026; `MegaMenu.tsx` header comment is the source of truth): the next piece pushes in from the right 0.8 s after a row lights, then every 2 s (transform and opacity only, 600 ms travel), caption, category and link change in the same commit. One thin bar per piece shows where it is; the clock is the bar's own CSS animation (`mega.module.css` `barFill`, its `animationend` steps the slider), so it runs only on the panel on show, with the menu open and the tab visible. The next piece loads 150 ms after a row change and at once after a step (one image at a time, low priority, never awaited by a row change). Opening a menu lights no row: the preview slides through recent work under a "Recent work" chip. Word-block items never slide.
- **Holds**: pointer over the preview itself (so what you click is what you saw), keyboard focus inside the preview, reduced motion, Data Saver, `deviceMemory` 2 GB or less, `?motion=off`. The pointer moving on the lists keeps it sliding (menu aim, `AIM_MS` 150, keeps crossed rows from taking the preview over). Holding shows previous/next arrows (28 px chips inside 44 px targets); a step by hand is announced. The site-wide lite flag does not hold it.
- **Sleep**: `Header` publishes the open state through a tiny module-level signal (`menuSignal.set(open, shown)`); each `Preview` subscribes on mount. Closed, or the other panel shown: timers cleared, nothing loads, nothing animates. Reopen shows the active item's current slide and restarts the dwell. No React re-render of the panels on open or close (they stay memoised).
- Data: the menus' pieces are not in the page HTML; the header fetches `/nav-previews.json` (`src/app/nav-previews.json/route.ts`, built by `navPreviews()`) once, on the first menu intent, then warms the first picture of each item and the idle slider's second piece. Later pieces load only while that item is on show.
- Layers, clip and `contain: layout paint` stay; the caption box has fixed line heights, single-line ellipsis for title and category and its own `contain: layout paint`, so a long caption can never change the panel's height (the panel stays 928 x 442) and a caption swap re-lays out only that box. No handler reads layout; a relay step writes only the new layer, its animation and the caption text.

### 6.4 Snappiness: guarantees and measurement

The build is accepted only if a before/after run on the same prod snapshot keeps every number in `docs/progress/navbar.md` (verify table, 29 Sep): highlight on screen median 7 ms, max 16 ms, lit on the next frame in every case; preview swap median about 12 ms, 0 unloaded swaps, at most 2 layers; worst frame gap 17 ms in 40 ms sweeps; 0 RSC prefetches on open (only the 150 ms dwell and pointerdown prefetches); reopen 0 requests; leave to fully gone at most 250 ms (about 241 ms today, with the 90 ms grace and the 100 ms fade); Services to Industries switch at once; a fast pass along the nav opens nothing; GPU main during a sweep within +20% of the current build.

Protocol (the 29 Sep scripts are gone from the scratchpads; rebuild them from navbar.md's description): Playwright + CDP, 1440 x 900, dpr 2, headless Chrome, home page and /contact, prod build (`npm run build` in a scratchpad snapshot, `next start`). Phases: open Services, sweep the 14 rows at 40 ms per row cold, then reversed warm, a 250 ms slow sweep, close, reopen and sweep, flip Services and Industries, a pass along the nav; each at 1x and at CPU 4x. Record pointerover to the first rAF that sees `data-active`, preview ready time (MutationObserver on the frame), Long Animation Frames with script attribution, frame gaps from rAF timestamps, resource requests (images and RSC) per phase, and close timing sampled every frame.

New checks for the relay:
- Dwell 10 s on one row: steps at about 0.8, 2.8, 4.8, 6.8 and 8.8 s (measured 2 Oct: first step 803 to 831 ms, then every 2.03 s); at most one image request per step, only for that row's pieces; frame gaps at most 17 ms during steps.
- Sweep again right after a relay step started: the highlight and swap numbers above still hold (the step is cancelled, not awaited).
- Closed: 0 pending timers from the menu (count with a wrapped `setTimeout`), 0 running animations under `[data-mega]`, 0 image requests.
- Reduced motion, Data Saver, `deviceMemory` 2 GB or less and `?motion=off`: no auto step in 10 s; the arrows and the bars still work by hand.

---

## 7. SITE SCROLL (living website captures)

### 7.1 Component

`SiteScroll`, `SiteScrollSequence` (+ `SiteScrollMirror`), `SiteScrollGroup` in `src/components/work-slider/`, API and contract in **`docs/progress/site-scroll-api.md`**. In short:
- **Data**: `src/lib/site-captures.ts`, generated by the capture run's `scripts/capture-sites.mjs` (desktop 1200 px wide from a 1440 x 900 browser, phone 780 px from 390 x 844 at 2x, about 7,000 px tall at most, cut at a clean section end, 450 / 300 KB budgets). Sites: xale, clarix, reelsbuddy, diyes, healthy-sugar, furnixr, luxart, yesjay, skymark (design only), zajel (gated, never its address). Never VONA's, Big Deals', Hiline's current or Bosq's site.
- **Frames**: `browser` (the showcase's plain window bar with the domain), `phone` (a plain black bezel), `bare` (the tile is the frame).
- **Motion**: one Web Animations transform: hold the page's first screen 1.6 s, scroll at a calm reader's pace (`auto` = 0.16 x frame height per second, 32 to 80 px/s; soft start and landing, linear in between), hold 1.2 s at the end, fade back to the top, repeat. At most `maxScreens` (4 in tiles, 6 elsewhere).
- **Coordination**: `SiteScrollGroup mode="relay"` lets one site scroll at a time in a section; `mode="sync"` scrolls a desktop and a phone frame of the same page together.
- **Rules**: starts only 35% in view and after its image has decoded and the page has loaded; pauses offscreen, in hidden tabs and on focus; on hover it keeps scrolling (founder, 2 Oct 2026: a hovered site "is not scrolling on its own"; `scroll-motion.ts` hot frames: the hovered frame takes its group's turn and plays on, a waiting frame starts, and on leave a pass carries on or the frame eases back to its top); a visible Pause; reduced motion and still devices (Data Saver, 2 GB or less, `?motion=off`) show the top of the page, still; lazy, exact `sizes`, width and height from the manifest, never `priority`, never the LCP; at most two captures held per frame.

### 7.2 Where it replaces frozen website screenshots on this run's pages

| Page | Spot | Replaces | Frame |
|---|---|---|---|
| Home | Process · Launch big cell + small cell | Skymark and Hiline device mockups | sequence (desktop, bare) + its mirror (phone, bare), `sync` |
| Home | Bento · Web, E-commerce tiles (md up) | Hiline laptop, Proteinuts tablet | sequence, desktop, bare, one group |
| Home | Proof · Xale house screen; rotating client row when it has a capture; the 3 store frames | the Xale hero still; store captures that scrolled only on hover | bare (Xale), browser (stores); one group |
| Every page with the closing card | Site tile (640 up) | the fixed Tea Today tile | sequence, mobile, bare |
| `/services/web-development`, `/services/ecommerce-development` | "What's included" big cell | Skymark laptop, Furnixr capture | sequence, desktop, bare |
| `/services/ecommerce-development#stores` | store browser frames | hover-only scroll | browser, one group |
| `/work/<slug>` for projects with a capture (Healthy Sugar, Furnixr, the Skymark website design) | the tall `*HomeLong` still in the gallery; else a new first gallery row | frozen tall capture | browser + phone, `sync` |

Not converted: the mega menu (stills only; it must stay light), the hero wall, `/services/*` hero walls, location heroes (hero media stays static), software screens, ad frames, reels and brand pages (not websites).

### 7.3 Retrofit guide for case-study pages

For the case-study run, after this run lands: `docs/progress/site-scroll-api.md` §6. Heroes (the founder's Xale example: desktop + "The same page on a phone") become a `sync` pair of `bare` frames **only when the capture run adds pixel-identical posters** (the poster stays the preloaded LCP, the tall image swaps in after load, the scroll starts after a 2 s hold); until then the hero still stays and the first chapter that shows the site gets the living capture. Chapter frames of sites we built become `browser` frames, one scrolling at a time per page. VONA, Big Deals, Hiline's current site and Bosq's site stay stills captioned as the client's own.

---

## 8. Other placements

### 8.1 /about hero strip (`src/app/about/_components/WorkStrip.tsx`)
- `WorkDrift variant="row"` replaces the CSS `Marquee` (its fixed 90 s duration sped up as tiles were added). Feed `all`, 24 pieces, head 6, with the five colour word tiles ("strategy.", "film.", "code.", "design.", "growth.") kept after every fourth piece. Links to each piece's work, captions below ("Kursii · brand identity").
- **From lg only it drifts** (32 px/s, left, touch swipe). Below lg it is a still, swipeable snap row: at 390 its first image is the page's LCP, and a slider is never the LCP, so on phones and tablets it is hero media and stays static; its first two images load eagerly (`loading="eager"`, `fetchPriority="high"` on the first), which also fixes today's lazy LCP (2.56 s in dev). The founder may later move the strip under the hero on phones; this spec does not need it.
- Stills only (the two playing chair films go). Control: "Pause" in a caption line above the row, right-aligned, from lg.

### 8.2 "What's included" gallery on the service pages (`Included.tsx`, `looks.ts`, `pic.tsx`)
- The three cells relay the service's real work (`service:<slug>`, 12, `deal` with the big cell wide): branding shows the brand studies first, not only 2023 to 24 identities; AI video its films; packaging its packs. `web-development` and `ecommerce-development` make the big cell a living-site sequence (lg up).
- Services with fewer than 3 real pieces keep `looks.ts`' curated picture in the cells the feed cannot fill (placeholder photos stay uncaptioned). IT support keeps its photos (no real work). App development keeps its curated gallery, still (gated; no mobile website stands in for an app).
- `looks.ts` `gallery` stays as the fallback and the reduced-motion first frame; `wall` (the hero) is untouched.
- Caption under the big cell: static, "Our work for <service name lower case>, newest first"; chips on the pictures name each client. Control at the end of that caption line. Phones: the three-tile strip relays too (horizontal; the strip is a grid, not a swipe rail).

### 8.3 Location pages "What we run in <city>" (`LocationPage.tsx` `ServiceItem`, `places/markets.ts`)
- From md up each service picture relays that service's work, this market's first (`market` from the page), filling from the rest when there are fewer than 3. One group per grid, control in the section header. Phones keep the still first piece in the 80 px list rows. Word blocks stay for services with no real work. Fix `serviceArt["ui-ux-design"]`: `accoundingsDashAlt` is a byte duplicate real.ts says not to use; the selector never returns it. Only the image component changes in `LocationPage.tsx`; no location copy is touched.

---

## 9. What stays static (and why)

| Spot | Why |
|---|---|
| Home hero wall; service, industry and hub hero walls and strips; location hero tile; careers wall; industry covers | Hero media stays static (the home wall is the LCP at 1440). |
| Reels strip motion, AI teaser motion, Selected work rail motion, brand studies strip | Already moving or already automatic (only their lists become rule-fed, section 4). |
| Home "From the house of" house pair, service proof (`ServiceWork`), industry cases and work, case studies, /work archive | Page-specific proof (owned by the case-study run where noted); site scroll only where section 7.2 says. |
| Industry tiles | The brief. |
| Blog covers | A cover belongs to its post. |
| Place photos, Discover and Strategise photos, IT support photos, app placeholder | Not our work: never captioned or rotated as ours. |
| Manifesto pills (motion), /services list thumbnails, menu word blocks, 404 wall | Too small or index-like to carry motion (the pills rotate daily, still). |
| /about crafts (`Crew`) | One representative picture per craft; optional later. |

---

## 10. Performance budget (the verifiers hold the build to these)

Measured on a production build (`npm run build` in a scratchpad snapshot per `docs/SEO-BUILD-STATUS.md` §6, `next start`), Chrome via Playwright (`channel: "chrome"`), through `scratchpad/bin/heavy`. Desktop 1440 x 900; phone 390 x 844 dpr 3 with CPU 4x. Compare every number against the same snapshot with the new movers disabled (`?motion=off` test switch or reduced-motion emulation for the movers only: the header's always-running `.dot-lume` loop is part of the baseline, it already forces one style recalc per frame on every page). Three runs, medians; the machine is shared, so ms/s figures carry about 2x noise, while counts (frames, layouts, requests, callbacks) are exact.

| # | Budget | Target |
|---|---|---|
| 1 | Page scroll with sliders in view (10 s wheel, Lenis) | JS animation-frame callbacks = baseline (Lenis' 60/s, nothing added); 0 added frames over 16.7 ms; 0 frame gaps over 50 ms; layerize at most +1.5 ms/s; paint at most +1 ms/s; 0 layouts caused by sliders |
| 2 | At rest, one moving group in view | main thread at most +20 ms/s desktop, +45 ms/s phone; compositor at most +12 ms/s; 0 layouts between relay changes |
| 3 | Offscreen / hidden tab | at most +3 ms/s over baseline; 0 running animations and 0 pending slider timers in hidden tabs |
| 4 | Relay change and asking-tile change | at most 4 ms main thread per change desktop (12 ms phone 4x), 0 layouts per change (after the asking tile's one-time letter build), image decoded before it shows (0 blank layers) |
| 5 | Long tasks | none over 50 ms attributable to slider code, at hydration or later; Lighthouse TBT on /, /about, /services/branding within +10 ms of baseline (mobile) |
| 6 | LCP | same element as baseline at 390, 768 and 1440 on /, /about, /services/branding, /services/web-development, /digital-marketing-agency-dubai, /case-studies/xale; LCP time within +50 ms (median of 3 Lighthouse mobile runs); no slider or capture is ever the LCP element |
| 7 | CLS | 0.000 from any slider, site scroll, relay, asking tile or chip (no layout-shift source inside them), before and after images load; page CLS unchanged |
| 8 | JavaScript | first-load JS per route at most +5 KB gzip net on routes with only the closing card (the removed video code offsets part of it), at most +9 KB on home; no new npm dependency |
| 9 | HTML payload | slider props at most 24 KB raw on home, 6 KB on closing-card-only routes; root layout nav previews at most 8 KB raw |
| 10 | Images | no slider image requested before its group is within about one viewport (lazy); requested width at most 2x the rendered CSS width; 0 video requests from sliders (the closing card's Bosq film is gone); captures: at most 2 tall images held per frame (the next one only in the last 30% of a pass); none on lite devices when a poster exists |
| 11 | Mega menu | every number in 6.4 |
| 12 | Phones | at most one continuous mover (drift or site scroll) running in view at any scroll position (sample every 400 px down /, /about, /services/web-development) |
| 13 | Reduced motion and still devices (Data Saver, `deviceMemory` 2 GB or less, `?motion=off`) | 0 running Web Animations inside slider roots after 10 s; the asking tile shows "hi."; site scrolls show the page top; no Pause controls rendered. Lite devices (4 cores or 4 GB, every iPhone in WebKit) keep their sliders moving (changed 2 Oct 2026) |
| 14 | Accessibility | axe: 0 new violations on /, /about, /services/branding, /contact?need=brand; every control a 44 px target (the menu arrows: 28 px chips inside 44 px buttons); Tab never enters a drift copy; the asking tile's accessible name is constant across 30 s |
| 15 | Copy | `node scripts/check-dashes.mjs` passes; seo-lint passes (no em dash in built HTML) |

---

## 11. Build plan

Files this run creates or edits (re-read each file right before editing; the case-study run edits `src/content/**`, case-study pages and components, `service-meta.ts`, `ServiceWork.tsx`, industries; the contact run owns `src/app/contact/**` except the one patch in 2.9):

1. **Data**: `src/lib/work-slides.ts` (+ `scripts/work-slides.test.mjs`). Port `scratchpad/spec/sel/selector.mjs`. Done when the test passes and 2.11 reproduces.
2. **Engine**: `src/components/work-slider/drift.ts`; `home/marquee/engine.ts` becomes the wrapper (client strip unchanged: re-run the engine study's client-strip check: same speeds, boost and lean).
3. **Components**: `WorkDrift`, `RelayGroup`/`RelayCell` + `relay.ts`, `MotionGroup`/`MotionControl`, `Chip`, `motion-budget.ts`, `work-slider.module.css`; `SiteScroll`, `SiteScrollSequence` + `SiteScrollMirror`, `SiteScrollGroup`, `scroll-motion.ts`, `site-scroll.module.css` (per `site-scroll-api.md`).
4. **P0, the founder's asks**: process frames (4.3), services bento (4.4), closing card with the asking tile (section 5; `CTABand.tsx`, `CtaMotion.tsx`, `AskTile.tsx`, `cta-asks.ts`; the `/contact` patch), mega menu (section 6; `MegaMenu.tsx`, `mega.module.css`, `navTypes.ts`, `Header.tsx`, `layout.tsx` also gets `revalidate = 86400`), home rotation (4.1, 4.2, 4.5: `HomeIntro`, `WorkRail`, `AiVideosTeaser`, `ReelsStrip`, `ProofStory`), site scroll on home (7.2).
5. **P1**: /about strip (8.1), "What's included" (8.2), location grid (8.3), phone menu "Recent work" (6.2), e-commerce showcase frames (4.5), `/work/<slug>` living sites (7.2).
6. **Clean-up**: delete `src/components/home/ProcessStack.tsx`; `ServiceVisual.tsx` loses the stale "No real AI films" comment and becomes the static fallback; `markets.ts` stops using `accoundingsDashAlt`; `/dev/cta-asks` is rewired to the real `AskTile` (or deleted) once it ships.
7. **Verify** (separate agents): performance (section 10), design (screenshots 390 / 768 / 1440 of every placement at rest and mid-change, the founder's four screenshots side by side with the new state), data (2.10 + a live-mode build: `VERCEL_ENV=production` without `NOINDEX` shows no concept, no ZAJEL case image or capture, no stock caption), accessibility (keyboard, screen reader names, reduced motion, 44 px controls).

## 12. Founder items (safe defaults applied; nothing blocks the build)

- ISR once a day for the rotation (4.1): default on; one line to remove if not wanted.
- The asking tile includes "an app?" although the app page is gated: the tile asks and links to /contact, it does not promote the gated page.
- "a helpdesk?" stands for IT support (lower-case "it support?" misreads).
- The /about strip stays still below lg (a slider is never the LCP); moving it under the hero on phones stays his call.
- The lounge-chair AI film shows as "AI product film" until he names its client.
- Capture posters for case-study heroes: requested from the capture run (site-scroll-api.md §2); without them the heroes keep today's stills.
