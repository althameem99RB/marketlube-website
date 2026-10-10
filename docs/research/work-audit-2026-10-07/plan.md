# /work audit and fix plan

7 Oct 2026, about 20:30 IST. For the founder (Part 1) and the builder (Part 2).

Built from three audits in this folder: `inventory.md` (the content, every surface's rule in code), `surfaces.md` (91 rendered pages, /work in 26 states, the mega menu) and `crops.md` (9,809 picture measurements at 7 widths, production and tonight's build). The after-numbers below come from a simulation of this plan on the release branch's own content (`plan-tmp/entries.mjs`, `plan-tmp/arts.mjs`, `plan-tmp/loc.mjs`, read-only, live mode).

Snapshot: production is push 19 (26 projects). Tonight's release, `release/push-20` at `c2c3f58`, already has Tejori, `fix/push-20` and `fix/cowork-21` merged (27 projects). `fix/accuracy-21` (the HSC and ReelsBuddy corrections) is not merged yet; see section 2.10.

**Critic (8 Oct, about 12:15 IST): the snapshot has moved.** Release 20 is live since 8 Oct, 12:01 IST: `github/main` 86c1069 has the same tree as `release/push-20` 86ee5e9, which merged `fix/accuracy-21` (f09caac) and the HSC flat block (9832d82); `redesign/midnight` merged it at bddb486 (its `src` and `scripts` are identical to 86ee5e9). So "production" below now means 27 projects with Tejori, and the social filter cuts Shine On and Willmount live today. The local `main` branch is stale (5cc7162, Phase 1): never branch from it. `rel20-a` no longer exists; the deployed build is `scratchpad/rel20-c` (8 Oct 11:51, lint "projects: 27, client brands shown: 31"). The entries simulation re-run on 86ee5e9 (`critic/entries.mjs`) gives the same result: 39 counted cards (19 projects, 14 case studies, 5 brand books, 1 films card) and the same chip counts as section 7. Since accuracy-21, 11 of the crop audit's flagged rows (the HSC store screens) are gone (NameBlock on its cards, its keys in `EXCLUDE`), and Tejori's pieces were never measured (the audited build predates its merge). This plan also did not cover the Tejori profile-grid phone mockup the founder asked for (T9), nor the Drillshore (T14, push 21) and Zealous (T15) case studies that follow it: see the new section 2.5a.

---

# Part 1. What we found

## 1. Branding shows 5 because /work only reads one list

`/work` is built from the project list in `src/content/projects/real.ts` and nothing else. Its filters (the chips) read each project's own `categories`. The other four kinds of work we publish are separate lists that `/work` never reads:

- **6 brand books** (`brand-studies.ts`): Damascas, Ynad Mount Resort, Tagus Global, Clarix Education, TBJ, and the Welt International proposal. No tile, no link, no count anywhere on /work.
- **14 case studies** (`case-studies.ts`): only 3 have a tile (Bosq, Clarix and Xale, through a project that points at them). All 14 sit in the "Deep dives" band under the grid, which ignores the chosen filter, adds nothing to any count and is missing from the Index view. 7 of them (DiYES, VONA, Luxart, Yesjay, TasHeel, ReelsBuddy, ZAJEL) have no project entry at all.
- **15 AI films** (11 of them for Selvi Furniture, a client with no page anywhere else) and **Xale's 10 product films**: not on /work. The /work page body does not even link to /ai-videos.

So the 5 in Branding are the only projects tagged "branding": Kursii, Tea Today, Tea Today Packaging, Moto Craze and Proteinuts. Clarix is on /work once, labelled "SEO", so it is missing from Branding, Websites, Social, Performance and Video, although its case study covers all of them.

## 2. "See all work" sends people to a filter that shows less than the page they came from

| Page | Work shown on the page | Its /work filter shows today |
|---|---|---|
| Performance marketing | 9 | **1** |
| Video production | 13, plus AI videos | **4** |
| Branding | 12 | **5** |
| CRM development | 4 | **1** |
| Web development | 12 | 6 |
| Social media marketing | 17 | 10 (11 tonight) |
| UI/UX design | 10 | 5 |
| SEO | 4 | links unfiltered /work (its SEO filter has 2) |
| Education (industry) | 8 | **4** |
| Real estate, hotels, restaurants, construction | 4, 4, 3, 5 | 2, 2, 2, 4 |

The menus show the same split. The Branding preview in the mega menu is all brand books, the /work Branding filter none of them. Web design in the menu is 7 case studies, on /work 6 projects with only Skymark in both. Performance in the menu is VONA only, on /work Evergreen only.

## 3. Pictures are cropped because they are placed by their frame, not by what is in them

The founder's screenshot is reproduced exactly on production at 1680 px. Kuruva Island Resort's and Shine On's Instagram phones are square pictures (the phone fills about 85% of the height) drawn into tiles almost twice as wide as tall, so the phone is scaled to the tile's width and its top and bottom go (16 to 19% of the phone at each end, from 1024 px up, and from 768 px for Shine On). Blaze and Defzen fit only because they landed in narrow tiles.

Tonight's release does not fix it, it moves it: with Tejori in, Shine On and Willmount are the ones cut. (Critic: release 20 is live, so this is what production shows today. Tejori's own cover, a 4:5 post in the 7-column feature, also loses its logo and pump there.)

Four things in the code cause it, and the same pattern runs through the whole site:

1. The /work layout puts any picture into any slot when none of the next five suits it (`archive-layout.ts:125`, `if (pick === -1) pick = 0`), and the slot keeps its size.
2. A picture's shape is judged only by its frame ratio plus a hand-kept list (`project-meta.ts:201`). Nothing records that a phone can't survive a wide box.
3. From 768 to 1023 px, rows become 16:9 and 4:3 boxes whatever they hold (`archive-layout.ts:189`).
4. Every still is drawn crop-to-fill, centred (`TileArt.tsx:47`).

Across /work, the home page, both case-study hubs and the 16 service pages, **241 placements of 80 pictures hide something that matters**: phones and laptops (25), chair film posters (10), site and app screenshots losing their headline or logo (90), phone captures losing the site's header (7), Google results losing the result text (12), ads and film posters losing text or logos (47), brand book wordmarks and titles (34), three-frame pictures cut to one frame (12), post grids (4). The worst a visitor sees first: the social phones on `/work?type=social`, the Bosq and Evergreen chair films on Video, Packaging and Performance (only a band through the chair shows), the Branch Accounts CRM laptop, the Xale SEO page losing the first letters of its headline, the home "Selected work" phones, the SEO page's Google results cut mid-word, `/case-studies` covers at phone width and `/case-studies/branding` at 768 px.

## 4. The portfolio links one way, and some pages are dead ends

- No case study, brand book, `/case-studies` or `/case-studies/branding` page links back to /work. The branding hub never shows the 5 identity and packaging projects, and those 5 project pages never link a brand book. Willmount's case study doesn't link its own /work page.
- Home's "Selected work" rail ends "26 portfolio projects · all work", but 4 of its 8 cards are brand books that /work doesn't have. The /about slider links 13 places, 8 of them missing from /work.
- `/services`, `/industries`, `/contact`, `/blog` and 27 of 72 blog posts link to no work. Several posts name a client without linking it (the packaging post names Proteinuts and Tea Today; the CRM posts name Xale).
- `llms.txt` stops at 12 project pages, so every social project, Brand Reels, the stores and Tejori are missing for AI crawlers.
- The home client strip misses 15 clients whose work is published (DiYES, VONA, Luxart, Yesjay, TasHeel, ZAJEL, Bosq, The Healthy Sugar Company, Furnixr, Damascas, Ynad, Tagus, TBJ, Tejori, Selvi Furniture).

## 5. Smaller mismatches

- **Chips and services disagree on 8 projects**, so the same work shows on /work but not on its service page or the other way round: Tea Today and Moto Craze identities carry Packaging & Print without the packaging service; Proteinuts packaging has the video service (its product film) but no Video chip; Brand Reels has the Social chip without the social service; the three stores carry Websites without web development (covered by the stores showcase link, which is fine).
- **Mega menu:** a 60-day "fresh" rule lets the new brand books take all 8 Branding slides, so Kursii, Tea Today, Moto Craze and Proteinuts never show. Social does the same to 7 older clients.
- **Industry pages:** education shows Skymark three times (its case study and two project pages) while hiding the Clarix brand book. Seven pieces have no industry in our taxonomy (Bosq, Yesjay, ReelsBuddy, ZAJEL, Tagus, TBJ, the lounge chair film), so they never reach an industry page.
- **Kerala location page:** reads projects only, so 10 Kerala clients told in case studies don't appear, and neither do the 3 Kerala brand books that link to it.
- **Packaging page** shows all 6 brand books though only Ynad and Tagus have packaging. "See all 6 brand studies" counts the Welt proposal.
- **AI film credits** ("For ZAJEL", "For Ynad Mount Resort", "For Tailor on Wheels") are plain text.

## 6. Kept on purpose (not bugs)

- Hiline's and Big Deals' reels and stills never feed a slider: they are the clients' own posts, none confirmed as ours. That is why those two case studies have no menu or wall picture.
- ReelsBuddy stays out of the feeds that ride on every page (founder, 30 Sep). /work is not one of them.
- Welt is a proposal: noindex, labelled, out of the sitemaps and sliders.
- The app development page stays noindex until two shipped apps, so the Apps chip stays hidden.
- The seven pieces with no industry page: we don't open an industry page without its proof gate. (Logistics now has two proofs, ZAJEL and Tagus: a possible page for a later wave.)
- Tejori's reels are credited in the text but no files exist yet, so no Video chip.

## 7. Counts, before and after

**/work filters** (one card per published page; ✱ = case studies and brand books now inside):

| Filter | Production now | Tonight (Tejori) | After the fix |
|---|---|---|---|
| All | 26 | 27 | **39**, plus 1 proposal shown apart |
| Websites | 6 | 6 | **13** ✱ |
| E-commerce | 3 | 3 | 3 |
| CRM & Software | 1 | 1 | **5** ✱ |
| Apps | hidden | hidden | hidden (page gated) |
| UI/UX | 5 | 5 | **8** ✱ |
| Branding | 5 | 5 | **10** ✱ (+ Welt under "Proposals") |
| Packaging & Print | 6 | 6 | 6 ✱ (Ynad and Tagus join; the Tea Today and Moto Craze identities leave, see 2.1 D4) |
| Social | 10 | 11 | **16** ✱ |
| Performance | 1 | 1 | **9** ✱ |
| Video | 4 | 4 | **15** ✱ (case studies, the AI films page) |
| SEO | 2 | 2 | **4** ✱ |

After the fix the Branding filter shows: Kursii, Tea Today, Tea Today Packaging, Moto Craze, Proteinuts, Damascas, Ynad Mount Resort, Tagus Global, Clarix Education (its brand book), TBJ, and Welt International in a "Proposals" row under them.

**/work industry menu:** Education 4 to 7, Restaurants 2 to 3, Hotels 2 to 3, Construction 4 to 5, the rest unchanged (Real estate stays 2, now as the two full case studies).

**/work hero:** Portfolio projects 26 (27 tonight) to **39** · Industries 9 (10 tonight) to 10 · Markets 4 to **5** (Saudi Arabia, through Tagus).

**The site-wide projects number** printed on home, /about, /work and llms.txt goes from 26 (27 tonight) to **39**. "Brands partnered" stays 31.

Critic: production already prints 27 (release 20). The number keeps moving after this plan, by design: the Drillshore case study (T14, planned for the same push 21) makes it **40** and adds a brand (**32**), Zealous (T15) **41** and **33**. Each case-study commit must change both literal mirrors in `site.ts` (`countableStats[0]` and "Brands partnered" in both stat sets) or the lint stops the build; whichever of this branch and the Drillshore branch merges second re-checks the figure. The jump from 27 to 39 is a re-count of work already on the site (pages instead of project entries), not new work: it is written down as a decision (2.3) and listed for the founder (2.11).

**Every "See all work" link** lands on a filter that holds everything the page showed: the same page, the case study a project page is part of, or (on the branding page) Clarix's brand book for its case study.

---

# Part 2. The plan (decided)

## 2.1 One list of portfolio entries

Everything below reads one new list, so a new project, case study, brand book or film appears on every surface with no surface change.

**New file `src/lib/portfolio.ts`** (server only by convention, like `work-slides.ts`; no "use client" module may import it):

```ts
type EntryKind = "project" | "case" | "brand" | "films";
interface PortfolioEntry {
  id: string;                  // "p:<slug>" · "c:<slug>" · "b:<slug>" · "f:ai"
  kind: EntryKind;
  href: string;                // the canonical page, never a new URL
  title: string;               // card title (a brand book by its short name: "TBJ")
  client?: string;             // as work-slides' clientOf / sameClient name it
  chips: ProjectCategory[];    // derived (D4)
  primary: ProjectCategory;    // the caption's discipline
  label: string;               // "Case study" · "Brand guidelines" · a project's category label · "AI films"
  industry?: IndustrySlug;     // confirmed only (projectIndustry rule)
  markets: Market[];
  services: ServiceSlug[];     // own + folded projects'
  added: string;               // ISO: project `added`, case `published`, brand `added`, newest live film
  year?: number;               // only where projectYear() shows one
  real: boolean;               // false = concept (review copy only)
  counted: boolean;            // false for concepts and the proposal
  proposal?: boolean;
  folds: string[];             // project slugs shown through this card
  art: ArtRef;                 // the "All" picture
  artFor: Partial<Record<ProjectCategory, ArtRef>>; // the picture per chip, where it differs (D11)
  live?: LiveStill;            // a site we built, alive over the still (live-stills.ts gates)
  liveFor?: Partial<Record<ProjectCategory, LiveStill>>; // Critic: the living layer of the picture each chip shows (liveStill(src) / liveMedia(key)), never the cover's layer over another picture
  word?: { big: string; small: string; color: string; ink: string }; // Critic: case studies only (CaseStudy.word, color, ink): the tile a chip shows when the case has no picture of that discipline (D11)
  tall?: ArtRef;               // Critic: a portrait picture of the same work for fixed portrait boxes (2.5, rule 7)
}
export function portfolioEntries(): PortfolioEntry[]; // memoised per build
export function countedEntries(): PortfolioEntry[];   // the "Real work" grid, in grid order
export function orderEntries(list): PortfolioEntry[];  // D8
export const SERVICE_CHIP: Partial<Record<ServiceSlug, ProjectCategory>>;
```

Sources, in this order: real projects that are not folded; every linkable case study (`linkableCaseStudies`, so ZAJEL keeps its one switch); every brand study (Welt as `proposal`, `counted: false`); one card for the AI films page; concept projects on the review copy only.

Critic: keep the data and the pictures in two modules. `src/lib/portfolio.ts` builds entries, chips, industries, markets and the counted list from projects, case studies, brand studies and `ai-videos.ts` only: that is what `stats.ts` and the lint import, so the projects number never pulls the slide library (`work-slides.ts`, 1,549 lines, its JSON and its gates) into home, /about, llms.txt or the lint's data recount. `src/lib/portfolio-art.ts` adds `art`, `artFor`, `liveFor`, `tall` and the fits from the library, for /work and the cards only. New case studies (Drillshore, Zealous) then join every surface through `linkableCaseStudies` with no code change, as D1 intends.

**Decisions:**

| # | Decision | Why |
|---|---|---|
| D1 | One card per canonical page. Cards link the page itself; no new URLs, no `?film=`-style duplicates. /work stays the canonical; `?type=` and `?industry=` stay UI only. | No duplicate pages, nothing new to index. |
| D2 | **Fold:** a project that is a chapter of a case study (`caseStudy` or `story`) shows through that case study's card, which links the case study (the deeper page). Folded: Bosq's films, Clarix SEO and Xale SEO (no page of their own, already opening their case study today), and the five chapter pages Skymark website, Skymark reels, Hiline website, Big Deals social and Willmount social. Those five pages stay live, indexed, in the sitemap, and linked from the case study, the service pages and the "Next project" ring. One flag, `FOLD_STORY` in `portfolio.ts`, turns those five back into separate cards if the founder prefers. | One card per piece of work: otherwise Websites shows Skymark twice side by side, and Social shows Big Deals and Willmount twice. |
| D3 | A case study whose branding is told by its own brand book (Clarix, through `related`) leaves the Branding chip to the book. The case card keeps every other chip. | Clarix shows once in Branding, as the deeper page for branding. |
| D4 | Chips come from each entry's own `services` through one map, `SERVICE_CHIP`: web development to Websites; e-commerce to E-commerce; CRM and custom software to CRM & Software; app development to Apps; UI/UX to UI/UX; branding to Branding; packaging to Packaging & Print; social to Social; performance to Performance; video, AI video and SaaS videos to Video; SEO to SEO; AI automation and IT support to none. A folded project adds its own categories. Projects keep their hand-set `categories`, held to their services by a test, with these data fixes in `real.ts`: Tea Today identity and Moto Craze identity drop Packaging & Print (their signage, ID cards and apparel are identity applications, which is how `work-slides.ts` already classes them, and Tea Today's packaging is its own project); Proteinuts packaging gains Video (it has the product film and the video service); Brand Reels gains the social media service (it already carries the Social chip). A store carrying Websites stays an allowed exception. | Chips, service pages and menus then agree, and stay in agreement. |
| D5 | The Apps chip stays hidden while the app development page is gated (`indexable: false`); it appears on its own the day the gate lifts. | Matches BRIEF A11. |
| D6 | Welt shows on /work in its own **"Proposals"** row under the grid (like the Concept lab on the review copy): labelled "Brand proposal", never counted, never in the JSON-LD, page still noindex. | The founder asked for it; a proposal isn't delivered work, so it doesn't inflate the number. |
| D7 | The AI films get **one** card, "AI films", linking /ai-videos (15 films for Selvi Furniture, ZAJEL, Ynad Mount Resort and Tailor on Wheels, named in its line). Video chip, service AI video production, counted, no industry. Single films keep their own places (industry pages, the AI video page, the menus). Xale's 10 product films ride the Xale case card (its services include SaaS videos), with no card of their own. **Critic:** "15 films for" four clients is not true: "Lounge chair in the round" has no client and /ai-videos labels it "Marketlube concept". The card says "15 films: 14 for Selvi Furniture, ZAJEL, Ynad Mount Resort and Tailor on Wheels, and one concept of ours", both numbers counted from `ai-videos.ts` (`isLiveAiVideo`, `client`), never typed. Its picture is a Selvi Furniture film's poster (its 11 films have no other card), never the lounge-chair film (a concept, with the "SIMLY ICONIC" typo baked in). | /work reaches the films; one canonical page, one card. |
| D8 | Order: newest first by the day the work went on the site, spread so no two neighbours share a primary chip and one client never sits twice in a row; stable (no daily rotation on /work: its static HTML is cached). | The same "new work first" rule as every slider, with no hand curation to maintain. |
| D9 | "Portfolio projects" = the counted cards in /work's "Real work" grid. 39 today. One number site-wide, recounted by the lint from the data and the build. **Critic:** every new case study or brand book changes it (Drillshore 40, Zealous 41): its own commit updates the `site.ts` mirrors (projects and brands) and the count note in `docs/SEO-BUILD-STATUS.md`. | Keeps the printed number true to what /work shows. |
| D10 | The "Deep dives" band goes: its 14 stories are cards in the grid now. In its place, a quiet line under the grid links the three hubs: All case studies, Brand studies, AI films. | The band ignored filters and counts, and repeated the grid. |
| D11 | **Card art follows the chip:** in a chip, the card shows the entry's own picture of that discipline (from the work library: its slides, its folded projects' slides, or a film credited to its client); otherwise its cover. "All" shows the cover. Examples: Skymark shows its laptop in Websites and its reel in Video; Xale shows its SEO page in SEO; Ynad shows its amenities pack in Packaging; ZAJEL shows its AI film in Video. About half of the case cards' 49 chip slots get a matching picture from today's library (26); the rest show the cover. **Critic:** the cover fallback breaks the rule this decision states: under Video, DiYES and Clarix would show website screenshots; under Social, Hiline (whose posts are not confirmed as ours), Luxart and Clarix would show sites and a BCA guide, each captioned "Case study · {chip}" as if the picture were that work. A case card with no picture of the active chip draws its **word tile** instead (its `word.big`, `word.small`, colour and ink: the Deep dives tile the founder already has, moved into a small `CaseWordTile` before `DeepDives.tsx` is deleted; aria-hidden like `NameBlock`, since the card's heading names it). Projects and brand books keep their cover (their cover is that work). "All" always shows covers. Each chip's picture brings its own living layer (`liveFor`, resolved with `liveStill()`/`liveMedia()`) and its own `sizes`, from the server packing that chip's list: no site scroll ever plays over a reel poster or a word tile. Before a slot falls back to the word tile, look at the files on disk no page shows yet (inventory 5h: Luxart's reels cut from its site, Clarix's guide captures, Xale extras, Yesjay's inner pages), each confirmed before use, since some are held on purpose. | No reels picture under "Websites". |
| D12 | An entry whose pictures are someone else's build (`clientSitePictures`, added by `fix/accuracy-21` for The Healthy Sugar Company's WooCommerce store) draws a flat word tile in its accent colour (its name and its line), never that screenshot. **Critic:** already live in release 20 (9832d82): `Project.clientSitePictures` and `src/components/art/NameBlock.tsx`, drawn by `TileArt` for every HSC card ("First store, on Shopify"). The entry reuses `NameBlock`; nothing new to build. | The /work grid is "our work"; accuracy-21 already keeps those pictures out of every slider. |

Caption per kind (ProjectTile's second line): projects as today ("Social Media · 2026"); case studies "Case study · {chip}" where {chip} is the active filter's label, or the primary chip's in "All"; brand books their kind ("Brand guidelines", "Brand book", "Brand identity"); the proposal "Brand proposal"; the films card "AI films · 15 films". The square keeps the discipline colour (`CATEGORY_COLOR`). (Critic: "15" is counted from `ai-videos.ts`, and the card's own line says 14 are for clients and one is our concept, D7.)

## 2.2 /work

Files and what changes:

- **`src/app/work/page.tsx`**: read `orderEntries(portfolioEntries())` instead of `orderProjects(projects)` (l.31, 62 to 95). Each `ExplorerItem` carries `chips`, `industry`, `counted`, `proposal`, `kind`, `art` and an `artFor` map of server-rendered `<EntryArt>` nodes (only where the chip's picture differs from the cover). Hero facts (l.100 to 102) from counted entries: industries 10, markets 5 (brand books map `market.href` to its location page's markets). "The services behind the work" (l.105 to 113) counts counted entries per service (by `services`, not chips), every indexable service page with at least one, so AI video, SaaS videos, custom software, AI automation and IT support join the list; a gated page never shows. JSON-LD (l.118 to 128): `collectionPageJsonLd` items = counted entries in grid order; names: projects their title, case studies "{name} case study", brand books "{name} {kind, lower case}", the films card "AI films". Remove `interlude={<DeepDives />}` (l.144) and add the hubs line (D10).
- **`src/app/work/_components/WorkExplorer.tsx`**: the discipline facet reads `chips`, the industry facet stays as it is (l.120 to 133); tab and industry counts and the result line count `counted` items only (l.221 to 235), so "10 projects in Branding" sits over 10 cards and Welt sits in the Proposals row; sections: "Real work" (counted), "Proposals" (D6, a third `ArchiveSection` kind with the note "Brand directions we pitched. Not launched brands."), "Concept lab" (review only, unchanged). Grid note: "Projects, case studies and brand books from real Marketlube work, our own Xale and ReelsBuddy among them. Identities are shown on mockups." `ArchiveCell` picks `artFor[type] ?? art`, passes the active chip to the caption, and the packer gets each item's fit for that chip.
- **`src/app/work/_components/ProjectTile.tsx`**: `ProjectTileData` gains `label`, `kind`, the active chip label and the media box's draw classes and mat colours (section 2.5).
- **`src/app/work/_components/TileArt.tsx`**: becomes `EntryArt`: a media key (as today), a local image (case cover `CaseImage`, brand `thumbOf()`), a film poster, or a word tile. Stills keep `object-cover`; the parent box switches them to whole-on-a-mat where needed (2.5).
- **`src/app/work/_components/IndexList.tsx`**: rows for counted cards, then proposals (tagged), then concepts on review. The Discipline column shows the caption label. The 300 by 225 hover preview gets the same draw rule for a fixed 4:3 box.
- **`src/app/work/_components/WorkHero.tsx`**: facts as above.
- **`src/app/work/_components/project-meta.ts`**: add `SERVICE_CHIP`; `tileShape()` and `PORTRAIT_SAFE` give way to fit ranges (2.5); `toTileData()` stays for project cards elsewhere.
- **`src/app/work/_components/DeepDives.tsx`**: delete (no other user).
- **`src/content/projects/real.ts`**: the four data fixes in D4.
- **Critic, `sizes`:** today each tile's `sizes` comes from its slot in the unfiltered layout (`page.tsx` l.65 to 81). With pictures per chip, the server packs each chip's list too and gives every `artFor` node the `sizes` of its own slot. `sizes` also follows the **drawn** width, not the box: under cover a picture wider than its box overflows it (a 2:1 phone master in a 3:4 box is drawn 2.7 times the box width, so a box-width `sizes` fetches a file too small and the phone is soft); under contain it is drawn narrower. `fit.ts` exports `drawnWidth(ratio, box)` and the pages use it.
- **Critic, brand covers:** `thumbOf()` gives the hub's 960 px thumbs, which a 7- or 8-column feature at 1680 (about 880 to 1,005 CSS px, twice that on Retina) would upscale about 2 times. Brand cards use each book's own `01-cover.webp` (1,800 to 2,000 px wide, already given build variants), with its measured `keep`; the packer gives 7- and 8-column features to sources at least 1,800 px wide (case covers of 1,080 to 1,440 px take smaller slots).
- **Critic, order of sections:** Real work, then Proposals, then the hubs line, then the Concept lab (review copy). The result line names the proposals row when it shows ("10 projects in Branding, and 1 proposal"), so the live region matches the screen; the lint's result-line pattern still reads the leading "N projects".
- **Critic, page weight:** `artFor` nodes ride in the RSC payload (and in the HTML's inline flight data) whether or not their chip is ever opened: about 1.3 KB each, so about 26 of them add about 35 KB to both. Today /work is 335,856 bytes of HTML (45 KB gzipped) and 142,609 bytes of RSC (rel20-c). If the RSC budget (200 KB) is missed, `artFor` becomes slim descriptors (src, alt, ratio, position, sizes, fit) drawn by one small client image component, instead of server nodes. A case cover's `loop` MP4 (ZAJEL's, up to 2.5 MB) never mounts on /work: its living tile is the LiveSlot capture.

## 2.3 The count, and every place that prints it

The definition stays "every real piece in the /work Real work grid", now with case studies, brand books and the AI films page in that grid. Record it as a new decision in `docs/SEO-BUILD-STATUS.md` (the X-3 row and the D-8 note) and `docs/SEO-V2.md` §1 (PRACTICES §1.3: a changed count is a claim, so it is written down with its reason).

| Where | Prints now (production / tonight) | After | Code |
|---|---|---|---|
| Home intro facts | "Portfolio · 26 projects" / 27 | "Portfolio · 39 projects" | `HomeIntro.tsx` l.88 (projectsStat) |
| Home numbers band | "Portfolio projects 26" / 27 | 39 | `StatsPresence.tsx` (ownStats[0]) |
| Home "Selected work" end tile | "26 portfolio projects · all work" / 27 | "39 portfolio projects" | `WorkRail.tsx` l.89 |
| /about meta, Open Graph and Twitter descriptions, AboutPage JSON-LD | "see 26 portfolio projects" / 27 | 39 | `about/page.tsx` l.45 |
| /about numbers wall | "Portfolio projects 26" / 27 | 39 | `Story.tsx` → `OwnNumbers` |
| /work hero | "Portfolio projects 26" / 27 | 39 | `WorkHero.tsx` |
| /work grid label | "Real work, 26 projects" / 27 | "Real work, 39 projects" | `WorkExplorer.tsx` |
| /work result line | "26 projects" / 27 | "39 projects" | `WorkExplorer.tsx` |
| /work CollectionPage JSON-LD | 26 items / 27 | 39 items | `work/page.tsx` |
| llms.txt "In numbers" | "Portfolio projects: 26" / 27 | 39 | `llms.txt/route.ts` (ownStats) |
| Literal mirror | 26 / 27 | 39 | `site.ts` `countableStats[0]` |

(Critic: since 8 Oct production prints 27, so read the "tonight" column as production. Each printed place is found by the lint's patterns, which already match the phrasing above; the films card's "15 films" and the result line's "and 1 proposal" match none of them, so they cannot trip the projects check.)

Related figures that must stay true:
- "See all 6 brand studies" (/case-studies, /services/branding, /services/packaging-design) becomes "See every brand study" (the hub shows 5 books and 1 proposal; no number to drift).
- The Deep dives line ("Xale, Clarix … written up properly") goes with the band.
- "Brands partnered 31" and "Services 16" are unchanged.
- After deploy, if the Business Profile or LinkedIn copy quotes "26 projects", it becomes 39 (founder-side, outside the repo).

**`src/content/stats.ts`**: `portfolioProjects` becomes `countedEntries()`; `ownStats[0].value` its length. Comments say what is counted.

**`scripts/seo-lint.mjs`** (projects block, about l.800 to 905):
- The data recount imports `src/lib/portfolio.ts` through the same resolve hook `work-slides.test.mjs` registers (move that hook into `scripts/lib/ts-hooks.mjs` and import it in both), and counts `countedEntries()` instead of `realProjects.filter(real)`.
- Keep every existing check: the site.ts mirror, the "Real work, N projects" label, the CollectionPage count, the LIVE result line, every printed count, and home, /about, /work and llms.txt each printing it.
- Add: the CollectionPage item URLs equal the counted entries' hrefs in grid order; every counted entry's href is a link in /work's static HTML (the Suspense fallback still carries every card); /work's body links `/case-studies`, `/case-studies/branding` and `/ai-videos`; no noindex page is linked from the Real work grid (Welt only in the Proposals row).
- Same commit as the count change, or the build fails.
- **Critic:** two more lint touch points. (1) "Brands partnered" also reads the /ai-videos credits with `metaStrong[^"]*">For ([^<]{2,60})<\/span>`: linking a credit (new row in 2.4) puts an `<a>` inside that span and the pattern silently stops reading it. Today the figure would hold (ZAJEL, Ynad and Tailor on Wheels are also counted from their own pages; Selvi Furniture stays text), but the recount would no longer see what the page shows. Loosen the pattern in the same commit to read the credit's text inside a link. (2) The CollectionPage check moves from `realProjects.filter(real)` to the counted entries, and the new "every counted href is a link in /work's static HTML" check must skip the Proposals row and read the Suspense fallback (the "All" state), which is the only state in the HTML.

## 2.4 The other surfaces, and the rule each one uses

| Surface | Change | Rule (what, cap, order, freshness) | Files |
|---|---|---|---|
| Service pages: proof section | Keep today's composition (it is complete by its own rule). "See all work" links the service's chip whenever that chip has cards, not only when tagged projects exist; add chips for custom software (CRM & Software), AI video and SaaS videos (Video). AI automation and IT support keep plain /work; AI video keeps its "See our AI videos". | Every item a proof section links must be on /work under that chip: the same page, or the card it folds into (test). | `service-meta.ts` l.20 to 37 (`CATEGORY`, `workHref`), `ServiceWork.tsx` l.321 |
| Service pages: brand books strip | Filter by the page's service: packaging shows Ynad and Tagus only; label without a number. | Brand studies listing the service, hub order, proposal last. | `BrandStudiesStrip.tsx`, `services/[slug]/page.tsx` l.239 to 243 |
| Service picture feeds (hero walls, "What's included") and the mega menu | Mega menu: **every client's first piece before any client's second** (fresh clients first, then older ones), so Branding shows the 5 books and 3 of Kursii, Tea Today, Moto Craze and Proteinuts (rotating daily); Social shows the fresh 5 and 3 older clients. Add Xale's 10 product film posters to the library (services: SaaS videos and video; the call-audit and WhatsApp films also AI automation), so the SaaS and AI automation rows get pictures instead of word tiles. A project that lists performance marketing lends its video pieces to the performance feed (Evergreen's ad film). | Feeds stay newest first with the 60-day fresh head; NAV_MAX 8; ReelsBuddy off the sitewide feeds; Hiline and Big Deals still without slider pictures (honesty rule). IT support keeps its word tile (no picture of that work exists). | `work-slides.ts` (`navPick` l.1369, `library()` l.530), `scripts/work-slides.test.mjs` |
| Home wall and the closing card ("footer wall") | No rule change: both already read the whole work library (all four kinds), so every client with a picture of ours is in their pool (the wall: 180 pieces from 34 names). They gain Xale's films with the library change above, and the crop fix (2.5). | Wall: the whole pool, dealt to cards by shape, first paint fixed per build. Closing card: 16 pieces per page, newest first with the fresh head, minus ReelsBuddy and the page's own client, decorative (no links). Still out by rule: Hiline and Big Deals (no picture confirmed ours), Welt, the lounge chair film on the wall (its baked-in typo, `wall.ts`; the founder's call). | `content/wall.ts`, `CTABand.tsx` (unchanged) |
| Industry pages | Read `portfolioEntries()` by industry. Folded projects show through their case study (education shows Skymark once). Drop the rule that hid a brand book whose client has a case study (Clarix's book now shows on education). | Case studies (hub order), brand books, up to 2 AI films (one per brand, as today), projects (newest first); one card per page; cap 8; "See all work" to `/work?industry=…`, which then holds every card shown. | `industries/[slug]/page.tsx` l.95 to 118, `IndustryCases.tsx` |
| Location pages | Read entries by market instead of projects only. Products (Xale, ReelsBuddy) stay off: these rails prove client work in a place. ZAJEL keeps its own block on UAE pages and is not repeated. | The page's own city first where an entry names it (a project's `location`, a case study's `entity.address.locality`), then the page's markets, then borrowed Gulf markets; one card per client; taken in turn from case studies (hub order), projects (newest first) and brand books (hub order); cap 6. Kerala then shows Clarix, The Healthy Sugar Company, Damascas, VONA, Kursii and Ynad (today: Bosq, HSC, Clarix, Xale, Kursii, Branch CRM); Kochi Clarix, Defzen, Shine On, DiYES, HSC and Damascas; Dubai ZAJEL's block, then Tea Today, Tailor on Wheels, Blaze and Tagus. The proof gates (`locationVerified`) are unchanged. | `LocationPage.tsx` l.211 to 247, l.350 to 353 |
| Branding hub | Add "More identity and packaging work": the branding projects (Kursii, Tea Today, Tea Today Packaging, Moto Craze, Proteinuts) as cards, then a link to `/work?type=branding`. Its CollectionPage keeps the books only. | Entries with the Branding chip that are not brand books, newest first, no cap. | `case-studies/branding/page.tsx` |
| Case-study pages | In the credits, "Pages of this story": every project folded into it (Willmount's case study then links `/work/willmount-social`), its brand book, and "All work" to `/work`. | From the data (`story`, `caseStudy`, `related`), so a new chapter page links itself. | `case-studies/[slug]/page.tsx`, `CaseCredits.tsx` |
| Brand book pages | "More branding work": 3 other Branding entries (projects first), then `/work?type=branding`. | Same chip, different client, newest first. | `BrandCredits.tsx` |
| Project pages | "More work" reads related entries (any kind) instead of projects only, so branding projects link brand books and vice versa. | Same industry first, then shared chips, then newest; 3; never itself or a card it folds into. | `work/[slug]/page.tsx` l.127, `projects.ts relatedProjects` |
| Home | "Selected work" keeps its rule (projects with a page plus brand books, one per client, case studies have their own section); its end tile prints the new number. Client strip: add the 15 missing clients, each linked to its deepest page with its kind, and a drawn wordmark in the strip's style. | A test fails when a client with a counted entry is missing from the strip (Xale's own customers stay as they are). | `company.ts` `clients`, `home/extra/clients.ts`, `ClientMarquee.tsx` wordmarks |
| llms.txt | List every indexable /work page (drop `slice(0, 12)`); the AI videos line names the four film clients. | Indexable URLs only (unchanged). | `llms.txt/route.ts` l.75 |
| Blog posts (second wave) | A "Work behind this" row above "Keep reading": 3 entries matching the post's `services`, its `industries` first, and any client the post names first of all. Fixes the 27 posts with no work link without editing them. | Distinct clients, newest first, 3. | `blog/_components/ArticleView.tsx` |
| /services, /industries hubs, footer, people (second wave) | Each service and industry row gets a "{N} pieces of work" link to its /work filter (counts from entries). Footer adds "Brand studies". Fidal's page links the five brand books. | Counts from the same entries, so they can't drift. | `services/page.tsx`, `industries/page.tsx`, `Footer.tsx`, `people/_lib/profile.ts` |
| Critic: /ai-videos film credits (missing from this table; Part 1 §5 found them) | "For ZAJEL", "For Ynad Mount Resort" and "For Tailor on Wheels" link the client's deepest page (the ZAJEL case study through `isCaseStudyLinkable`, Ynad's brand book, the Tailor on Wheels project); "For Selvi Furniture" stays text (no page); the concept stays "Marketlube concept". | From the data (the client name matched to its counted entry); change the lint's brands pattern in the same commit (2.3). | `components/ai-videos/AiVideoTile.tsx`, `scripts/seo-lint.mjs` |
| Critic: Home client strip, link names | The strip's link names end "case study" for every client without a `label` (`ClientMarquee.tsx` l.221, `home/extra/clients.ts`), so ten marks announce a case study and open a project page: Kursii, Proteinuts, Moto Craze, Tea Today, Blaze, Defzen, Kuruva, Shine On, Tailor on Wheels, and Evergreen (whose own label says "case study") (surfaces §9). Each name uses its entry's own kind ("project", "case study", "brand book", "AI films"); the 15 new marks follow the same rule, ZAJEL's through `isCaseStudyLinkable`. | From the entry the mark links. | `home/extra/clients.ts`, `ClientMarquee.tsx` |
| Critic: Fidal's page | The consultant release (T11, push 22) rewrites Fidal's page in the same file. The brand-book links land there, after T11, framed as "branding work at Marketlube" (TASKS D12 default: no work named as his own). | | `people/_lib/profile.ts` |
| Critic: blog "Work behind this" ranking | "Newest first" over 72 posts would point most posts at the same three newest entries (Tejori, then each new case study), and move every post's links whenever work is added. Rank by match instead: a client the post names, then its industry, then shared services; among equals a stable pick per post (a hash of its slug), so links spread across the portfolio and stay put. | Match first, then a per-post stable pick. | `blog/_components/ArticleView.tsx` |
| Critic: pages left as they are | /web-design-company-calicut (curated rows with confirmed places, `cityPageProof()`), the /about slider (reads the whole library, so it gains Xale's films with 2.4's library change), /contact and the /blog index (a form page and an index: no work links, on purpose). Their cards get the crop safety net through the shared components. | No rule change. | none |

## 2.5 The crop fix

**The rule.** A picture is placed and drawn by what it shows, not by its frame. Every picture carries the part that must stay whole (its subject); no layout may give it a box that cuts that subject at any width; and where a box can't change, the picture is drawn whole, centred, on a mat of its own edge colours.

**1. Data: the subject box.**
- New `src/content/media-fit.ts` (a separate file, so it can't conflict with media.ts edits on other branches): `KEEP: Partial<Record<MediaKey, [x0, y0, x1, y1]>>`, seeded from `media-safe.json` in this folder (measured for all 109 media keys) for every picture in crops.md section 4, checked by eye against the `review/` contact sheets.
- Defaults by kind for everything else: a device on a quiet canvas keeps the device (the six social phones and Evergreen's profile: `[0.29, 0.07, 0.71, 0.92]`); posts, ads, film posters, Google results, post grids and three-frame pictures keep the whole picture with at most 6% trimmed per edge; a desktop site screenshot keeps its logo and headline corner (left 62%, top 55%) anchored left top; a phone capture of a site keeps its full width and top 55% anchored top; scenes and product photos keep their middle 80% (the classes crops.md section 5 judged harmless stay as they are).
- `CaseImage` gains an optional `keep`; the 14 case covers, the 6 brand book covers (their wordmark and title, not the whole page: a whole-page rule would leave them only the 7-column slot) and the films card's poster get measured boxes (the audit's `src/subjects.mjs` finds them from the edges; check each by eye).

**2. The math: `src/lib/fit.ts`** (new, pure, client safe). `fitRange(ratio, keep, anchor)` gives the box aspects the picture survives under cover: for a centred crop `[ratio × keepWidth, ratio ÷ keepHeight]` (the social phones: 0.42 to 1.18), measured from the anchor when there is one. `drawClasses(fit, boxes)` takes a box's aspect range per breakpoint (phones, md, lg) and returns literal Tailwind classes: cover where the whole range sits inside the fit; elsewhere `[&_img]:object-contain [&_video]:object-contain`, a centred position (`!` over the inline anchor) and the mat class. All class strings are literals in the file so Tailwind finds them.

**3. The mats.** Generalise `scripts/agent-tools/nav-preview-colors.mjs` to sample all four edges of every picture that can be drawn whole (library slides, project covers, case covers, brand covers) into `src/lib/mat-colors.json`. CSS: `.mat-x` paints left and right halves (`linear-gradient(90deg, var(--mat-l) 50%, var(--mat-r) 50%)`), `.mat-y` top and bottom: the mega menu's `.whole` (`mega.module.css` l.374 to 384) turned for wide boxes. The social phones get their own purple (`#5e49c9` left, `#463797` right), so a contained phone reads as more of its canvas. A picture with no sample keeps the tile's ink.

**4. /work layout: stop forcing misfits** (`archive-layout.ts`, starting from the audit's `sim/archive-layout-fix.ts`).
- Items carry their fit for the active chip. A slot takes a piece only if the slot's aspect range at lg (the measured table `SLOT_RANGE`: 3M 0.85 to 0.92, 4M 1.17 to 1.25, 6M 1.79 to 1.91, 4L 0.84 to 0.88, 5L 1.06 to 1.12, 7L 1.50 to 1.59, 8L 1.73 to 1.82 …) sits inside it.
- Delete `pick = 0` and the any-shape tails. When the scheduled row can't be filled from the look-ahead, use the next row that can. Add rows: 3+3+3+3 M (phones and posts), 4+4+4 L, 6+6 L (about 1.30: site screenshots and measured book covers), and a 3-column L slot (0.61 to 0.65) that takes the 9:16 chair films whole. With 14 case studies and 6 books in the grid, more than half the pieces are landscape: the row mix has to offer more wide slots than today's rotation.
- md (768 to 1023): a full-width 16:9 tile only for a piece whose fit includes 16:9; halves at the narrower piece's limit (1:1 when a phone is in the pair). Phones (< 768): the same choice among 3:2, 5:4, 1:1, 4:5 and 3:4.
- The packer returns, per tile, the draw classes from step 2 for the rare box that still falls outside (the safety net), and the mat colours.

**5. The safety net everywhere else** (same helper, each component knows its boxes):
- `ProjectTile.tsx` default 4:3 and 16:10 boxes (service work sections, industry and location cards, Next project); `WorkRail.tsx` (home "Selected work", 4:3); `IndexList.tsx` preview.
- `CaseList.tsx` (/case-studies, cells 0.76 to 1.16) and `BrandTile.tsx` (/case-studies/branding; at md the two-up tile also gives the cover the wider half).
- `HeroWall.tsx`, `Included.tsx`, `deal()` and `suits()` in `work-slides.ts`, `ProcessStory.tsx`, `ServicesBento.tsx`, `IndustriesProof.tsx`: choose pieces that fit the cell at every box it has (the lg shape and the 5:6 and 3:4 boxes below lg) instead of "taking any free piece"; the relay frames (`RelayFrame` already supports `fit="contain"`) draw the rest whole. `ClientSlide` carries the fit as two small numbers.
- The closing card's column (`work-slider/static.tsx` l.200): clamp each slide to its own fit instead of 0.8 to 1.5.
- The home wall (`home/wall/layout.ts`, `WallTile.tsx`): phone captures of sites focus `50% 0%`.

**6. Quick wins (data only):** `xaleSeoPage` and `clarixSeoGuide` get `position: "left top"` (`media.ts` l.278 to 279); the Yesjay and Luxart case covers `"center"` to `"left top"` (`case-studies.ts`); phone captures of pages (ratio below 0.6) get focus `"50% 0%"` in `library()`. (Critic: after release 20 those media lines are l.281 and 282, and TileArt's `object-cover` is l.39 and 53. The Clarix **case cover** is the same BCA guide file with no `position`, so it is centred on /case-studies too: it gets `"left top"` as well.)

**Critic: where the rule as written still fails, and the fixes (rules 7 to 12).**

7. **Landscape screenshots and three-frame pictures in fixed portrait boxes.** Drawn whole, a 1.6:1 site fills under half of a 3:4 box (a band on a mat) and a 2.4:1 Google result a third of a 5:6 phone cell (113 by 46 px: unreadable). So: (a) rotating cells (hero walls, galleries, bento, process story, the home wall, the closing column) skip a piece whose whole drawing would fill less than half the box, instead of drawing a band; a wall left with no piece that fits below lg (the SEO wall: every piece a 1.5 to 2.4:1 Google result) takes landscape cells below lg (`HeroWall.tsx` `BOX` per look, for example two columns of 4:3) so the results stay legible; (b) fixed single-picture boxes (CaseList cover cells at 0.76:1 and the service work rails at 0.73:1 on phones, ProjectCard and WorkRail at 4:3, Next project) first take the entry's alternative for that shape: a case's own phone capture of its site for portrait boxes (Xale, Clarix, DiYES, Luxart, Yesjay, ZAJEL and Skymark have one, top-anchored), one whole frame of a three-frame cover (Bosq's lime chair still, one Skymark reel frame, one VONA ad); only then whole on its mat. Data: `CaseStudy.coverTall?: CaseImage` and the entry's `tall`.
8. **Living layers and loops.** A LiveSlot fills the box over its still; over a still drawn whole it would lay a full-bleed scrolling page across the mat, and the "still comes to life" match breaks (the same for the swap mockups, Skymark's laptop). `drawClasses()` also returns the breakpoints where the still is drawn whole, and the LiveSlot is `hidden` there (a hidden slot never intersects, so the island never wakes it). Case `loop` MP4s stay off /work (2.2).
9. **Videos.** HoverReel's own `object-cover` class (`Reel.tsx` l.94) loses to the box's `[&_video]:object-contain` (higher specificity), so a reel previews whole whenever its poster is drawn whole; check it at 768. Reel posters get measured `keep` boxes that include burned-in captions and the logo. With the default ("whole, at most 6% trimmed") a 9:16 poster fits only 0.50 to 0.64, so the new 3-column large slot must measure 0.64 or less at every lg width, or the chair films' measured boxes must allow its 0.61 to 0.65.
10. **Relay cells.** `RelayFrame`'s `fit` is per frame, and a relayed piece is only `{ src, label, alt?, focus? }` (`relay.ts` `LayerSlide`). Drawing one piece whole while the next fills its cell needs `LayerSlide` to carry the piece's fit and mat colours, and `relay.ts` to apply contain and the mat per piece at each turn, from the cell's known box per breakpoint (no layout reads). Without it the 956 relayed pieces keep cover.
11. **Logos and type are subject.** `subjects.mjs` finds a device on a quiet canvas exactly, but not a logo, wordmark, burned-in caption or headline on a busy picture. The defaults by kind never cut one of those; every measured box is checked by eye for them.
12. **Pre-matted masters.** A picture made for any box (the new phone mockups, 2.5a: a 2:1 flat ground with the phone in its middle fifth) fits about 0.41 to 2.38, so the packer accepts it anywhere and the safety net never touches it; its mat colour is its ground, for the rare box beyond 2.38.

**Which tiles change:**

| Surface | Tiles that stop losing their subject |
|---|---|
| /work | Kuruva, Shine On, Willmount, Big Deals, Blaze, Defzen and Evergreen phones (Social, and after Tejori Shine On and Willmount); Tejori's posts (Critic: its card becomes its phone mockup, 2.5a); Bosq and Evergreen chair films (Video, Packaging & Print, Performance); Branch Accounts CRM laptop (CRM & Software, UI/UX, All); Xale SEO page headline (SEO, All); Brand Reels' Malayalam title; the Evergreen Social and Tailor on Wheels post grids at 768 |
| Home | "Selected work" phones (Kuruva, Willmount); services bento (Bosq's chair, VONA's opening ad, Willmount's grid, the Xale film posters); proof story's Proteinuts phone; the wall's store phone captures; industries proof site screenshots at 768 to 1024 |
| Service pages | Social media cards and gallery phones; SEO hero wall and gallery Google results; branding hero wall (TBJ wordmark); every hero wall below 1024 (Furnixr, ZAJEL, Xale, Clarix headlines); performance gallery VONA ads; SaaS gallery posters; custom software and UI/UX ReelsBuddy and ZAJEL screens |
| Hubs | /case-studies at 390 (site headlines; the Bosq, Skymark and VONA three-frame pictures); /case-studies/branding at 768 (Ynad, TBJ, Tagus, Clarix, Welt covers) |
| Every page | The closing card's 9:16 reels and ads and its phone captures |

Target: the audit's 241 flagged placements down to 0, re-measured with its own runner (2.8). (Critic: 11 of them, the HSC store screens, already left with accuracy-21. The re-audit also measures what the audit never saw: Tejori's nine posts and its new mockup, and Drillshore's and Zealous's mockups and reel posters once they land. `findings.json` and `media-safe.json` are copied into the branch with the runner, since the scratchpad is session storage and `rel20-a` is already gone.)

## 2.5a Phone mockups: Tejori now, Drillshore and Zealous next (Critic: new section)

The founder asked for Tejori's profile grid as a phone mockup (T9), and the two education case studies coming next each want their Instagram in one (T14 Drillshore, push 21; T15 Zealous, after it). One way to make them, so none is ever cut and none needs the packer's help:

**The master.** A 2:1 picture (2,400 by 1,200 px or larger) on one flat ground, the phone centred at 84% of the height (about a fifth of the width). Under cover, any box from about 0.41:1 to 2.38:1 only trims ground, never the phone, and the phone is always 84% of the tile's height; beyond 2.38 the mat is the ground itself (rule 12). The ground is the brand's own colour, as the site's other flat blocks already are (`NameBlock`, the case colours), never a gradient or a glow (art direction v3), and it must keep at least 3:1 against the phone's black frame so the phone reads (WCAG 1.4.11). A flat WebP master is small (the Drillshore draft is 64 KB at 2,400 px), so sizing it by its drawn width (2.2) costs little.

**One renderer, in the repo.** Move the Drillshore draft (`scratchpad/drillshore/mockup/phone.html` and `render.cjs`: a CSS-drawn frame with a 9:41 status bar, the island and a home bar, one soft contact shadow, no device render) to `scripts/agent-tools/phone-mockup/`, taking the screenshot, the ground, light or dark, and the output name. It runs through `bin/heavy` in silent Chrome (`--mute-audio`), one at a time, and writes the WebP master, a 1,200 by 630 JPEG share crop, and the phone's box as fractions of the master (about `[0.40, 0.08, 0.60, 0.92]` for the draft's geometry) for `media-fit.ts` or `CaseImage.keep`. It only ever takes a **redacted copy** of the screenshot: no child's face, no phone number, no lead's name, no claim the site can't caption (blurred, never retouched), and the picture's alt text says what is blurred. Big Deals' mockup (its bio's "No 1 RERA" claim and the phone numbers blurred) is the precedent.

**Tejori (in this branch, step 1b).**
- Source: `source-media/tejori-instagram/tejori-profile-grid-clean.png`, 588 by 1,407 px, dark mode, no status bar: the header (tejori.in, 9 posts, 622 followers, bio, Follow and Message, the "Feedbacks" highlight) and a three-by-three grid of six of our posts and three reels. It is taller than a phone screen (0.42 against 0.46), so it fills the screen by width from the top: with the draft's frame the screen shows the header and the first two grid rows (four posts, the pinned one among them, and two reels), and the third row falls below the screen, as on a real phone; never squashed. At 588 px wide it stays sharp: the screen is drawn at most about 450 px wide in a 2,400 px master.
- The pinned post is Tejori's own stat post ("92% of users experienced visible flake reduction in 2 weeks*"). The house rule (`work-slides.ts` `EXCLUDE`, the Tejori review) shows that claim only on Tejori's page, captioned as Tejori's, never where nothing can say so, and a cover goes everywhere uncaptioned. **Default: blur that post's figure and line in the redacted copy** (its layout stays visible); the unblurred post stays in the gallery with its caption. If the founder says no blur, the mockup goes only into the page's gallery, captioned, and the cover stays `tejoriGoodbye` (2.11).
- Ground: Tejori's accent `#284445` is under 2:1 against the frame's dark edge (`#1c1d20`), and the dark-mode screen merges into it. Use a lighter teal from its posts or the site's cream `#f1ece2`, whichever passes 3:1.
- Data: a new local key (`tejoriProfile`, `/work/social/tejori-instagram-profile.webp`, ratio 2) with its measured `keep`, and alt text such as "Tejori's Instagram profile, tejori.in, on a phone on 7 Oct 2026: its header, then posts and reels on its grid, the figures on its pinned post blurred" (written once the render shows exactly which tiles are in view). It becomes `tejori-social`'s cover; `tejoriGoodbye` joins the gallery (nine posts, three rows of three). The page keeps today's reviewed share card (`/work/og/tejori-social.jpg`, three posts, no stat post) by carrying the same `share` and `shareAlt` on the new key, since a WebP og:image doesn't show on LinkedIn or WhatsApp. The mockup joins the library as a social piece (with the blur), so the social menu row, the social hero wall and the walls can show it.
- Result: on `/work?type=social` the Tejori card fits whatever slot it gets, before or after the fit-aware packer; Tejori's reels are seen on its grid, and still no Video chip (no reel files, section 6).

**Drillshore and Zealous (their own branches, same renderer).**
- Drillshore: the Reels tab capture (`scratchpad/drillshore/instagram/ig-reels-clean-nonag-light-a3.png`), never the main grid (it shows placed candidates' names and faces, and a phone number and email); its orange `#f05a1e` (about 5:1 against the frame); the bio's "5000+ jobs placed" blurred by default (it disagrees with its website's 1500+, and no source backs either); a `CaseImage` with `kind: "screenshot"`, the renderer's `keep`, and a dated caption ("Drill Shore Academy's own Instagram reels, 7 Oct 2026").
- Zealous: the redacted copies already made (`scratchpad/zealous/instagram/ig-clean-light-a1-mockup.png`: the two children's tiles and the phone number blurred); its own colour at 3:1 or better; nothing from its website (stock photos, contradictory claims).
- Their reels: 9:16 previews with posters (as Big Deals' `bdReel`), each poster with a measured `keep` that holds its burned-in captions and logo (rule 9); Zealous's children blurred or the clip left out.
- On /work they arrive with no code change (D1): a case card each, chips from their `services` (Performance, Video, Social), industry education (so `/work?industry=education` reads 9 and the education page's cap of 8 fills with case studies, and the Clarix book drops off it by the cap, not by a rule), the mockup as the card's "All" picture and in Social, a reel poster in Video. Their commits change the count (40, then 41) and "Brands partnered" (32, then 33) in `site.ts`, as D9 says, and add their consent rows first (T14).

**The seven older purple squares** (Kuruva, Shine On, Willmount, Big Deals, Blaze, Defzen, Evergreen's profile) keep their files and get the measured `keep` and the purple mats (rule 3); re-exporting them onto 2:1 masters is a later choice (2.11).

## 2.6 Order of work

Start from the merged release (2.10). One commit each, each one building and passing the tests on its own:

0. **Critic: bring the audit's tools in first.** Copy what the build needs out of the session scratchpad, which can vanish (`rel20-a` already has): `media-safe.json`, `findings.json`, `sim/archive-layout-fix.ts`, `src/subjects.mjs` and the crop runner (2.8 #5). No pictures or contact sheets in the repo.
1. **Crop safety net on /work** (the founder's point 1, shippable alone as a hotfix): `fit.ts`, `media-fit.ts`, mat colours, draw classes from the packer on `ProjectTile`, the quick wins. Re-measure `/work` in all states at 7 widths.
1b. **Critic: the phone mockup renderer and Tejori's profile-grid mockup** (2.5a): the renderer in `scripts/agent-tools/phone-mockup/`, the redacted copy, the new key with its `keep`, the cover swap and the nine-post gallery. It lands with step 1 (it is part of the founder's T9 ask), and the Drillshore branch (T14, the same push 21) uses the same renderer, so merge it before or with Drillshore.
2. **Fit-aware packer** and the md and phone re-flow, with `archive-layout.test.mjs`.
3. **`portfolio.ts`** and `portfolio.test.mjs`, no UI change yet.
4. **/work reads the entries** (grid, chips, industries, Index view, proposals, hub links, hero facts, services list, JSON-LD), Deep dives removed, the D4 data fixes, the count in `stats.ts` and `site.ts`, and the lint, all in this one commit.
5. **Service pages**: "See all" mapping, the brand strip filter and label, the reachability test.
6. **Cross-links**: branding hub section, case-study "Pages of this story", brand book "More branding work", project "More work".
7. **Industry and location pages** read the entries.
8. **Menus and feeds**: `navPick`, Xale's films in the library, Evergreen's ad film, test updates.
9. **llms.txt** and the client strip (with its completeness test).
10. **Safety net on the other surfaces** (2.5 step 5).
11. Second wave: the blog "Work behind this" row, hub count links, footer link, Fidal's page.
12. Production build in live mode through `bin/heavy`, `npm test`, the lint, the crop re-audit, the visual checks, page weights; docs (SEO-BUILD-STATUS decision, SEO-V2 §1, FOUNDER-CHECKLIST row).

If time is short, 1 to 4 are the release (they answer both of the founder's points); 5 to 10 follow in the next push. (Critic: 1b belongs with 1. If push 21 also carries Drillshore, it goes in after step 4 here, so its case card, chips and count, 40, land through the entries and the lint checks the final figure once.)

## 2.7 Risks

- **The number changes everywhere at once** (27 to 39, /about's meta description included). The lint holds every place together; the decision is written down (2.3).
- **Five chapter pages leave the /work grid** (Skymark website and reels, Hiline website, Big Deals social, Willmount social). They stay live, indexed and linked (case study body and credits, service pages, Next project ring, sitemap). `FOLD_STORY` brings them back as cards if the founder wants.
- **Layout shift:** none expected. Drawing whole changes no box size; the packer is deterministic, so the server's default layout and the client's match; filters only swap lists after hydration, as today.
- **Page weight.** /work is 336 KB of HTML (45 KB gzipped) and 145 KB of RSC today, with 28 tiles. Budget after: HTML ≤ 430 KB (≤ 60 KB gzipped), RSC ≤ 200 KB. Only the first two tiles load eagerly; the rest stay lazy. `artFor` nodes are added only where a chip's picture differs. New living tiles (DiYES, Luxart, Yesjay, ZAJEL covers) play one at a time through the existing island; if the budget is exceeded, case cards keep their still. Home: the client strip adds about 15 text wordmarks, nothing else grows.
- **Image cost: zero new Vercel image transformations.** The site's loader is custom (`next.config.ts` images, `src/lib/image-loader.ts`): local files are build-time variants under `/_img`, media is Cloudinary. The new cards reuse files that already exist (case covers and brand covers already have variants; the films card uses an existing Cloudinary poster). Never change `next.config` image settings, never mark a card `unoptimized`, no new widths.
- **SEO:** the canonical stays /work; the ItemList grows to 39 mixed URLs, all indexable; Welt is linked only from the Proposals row, as from the hubs today. (Critic: /work then lists everything `/case-studies` and `/case-studies/branding` list. That is fine as long as each keeps its own job: /work's title and description stay "Portfolio", the hubs keep "case studies" and "brand identity case studies" and gain their link back to /work, and the service pages stay the indexable category pages; the `?type=` links the plan adds all canonicalise to /work and stay out of the sitemaps.)
- **Menus change on every page** (`/nav-previews.json`); the menu tests change with them.
- **Merge conflicts with `fix/accuracy-21`** if started before it lands (2.10). (Critic: gone: it is merged and live. The live risk is now the Drillshore branch, which touches `case-studies.ts`, `work-slides.ts` and the `site.ts` mirrors in the same push, and later Zealous and the consultant release, 2.10.)
- **Critic, layout shift on deep links.** The static HTML is always the "All" grid; a visitor who lands on `/work?type=branding` (every "See all work" link now points at a filter, and the brand books, the branding hub and the hub count links add more) sees it swap to the filtered grid after hydration, as today but more often and with a longer "All" list. Measure CLS on `/work?type=branding` and `/work?industry=education` at 390 and 1680 (2.9); if the swap shows in the first screen, the results line and grid may reserve their first row's height until the client state is known.
- **Critic, the safety net can look worse than the crop.** A whole 2.4:1 Google result in a 5:6 phone cell is unreadable; rules 7a and 7b (2.5) skip, swap or re-shape instead of drawing bands.
- **Critic, living tiles over contained stills, and per-chip pictures with the cover's living layer**: both would play the wrong page over the wrong picture; `liveFor` and the hidden LiveSlot (D11, rule 8) prevent it, and a test holds it (2.8).
- **Critic, soft pictures**: brand thumbs (960 px) and 1,080 px squares in 7- and 8-column features, and wide masters under a box-width `sizes`, upscale about 2 times on Retina; fixed by the brand covers, the feature preference and `drawnWidth()` (2.2).
- **Critic, Cloudinary**: the custom loader means no Vercel image transformations, but a Cloudinary width first requested by a new tile or `sizes` is a new derived image (counted against Cloudinary's quota). The srcset widths stay the existing ones, so the number of new derivatives stays small.
- **Critic, the count jumps 27 to 39 overnight on home, /about and llms.txt**, with no new work behind it. It is a defensible re-count (pages a visitor can open, each real work), written down as a decision (2.3); the founder sees it in 2.11.

## 2.8 Tests to add

1. **`scripts/portfolio.test.mjs`** (node:test, the `work-slides.test.mjs` loader; live and review modes):
   - one card per href; every linkable case study, every brand study, every real project (as a card or folded into its case study's card) and the AI films page appear, nothing else;
   - counted = the Real work grid = `site.ts countableStats[0].value`; the proposal and concepts never counted; the number equal on live and review builds;
   - chips: derived as D4 (`SERVICE_CHIP`, folded projects, a related brand book takes Branding); Apps hidden while gated; every project's categories agree with its services except the store exception;
   - reachability: everything a service page's proof section links is on /work under its chip (same href, or the card it folds into, or the same client's brand book for Branding); every industry and location card is in `/work?industry=…` or `/work`;
   - art: every card has a picture or a word tile for each of its chips; none from `EXCLUDE` or `clientSitePictures`; every picture has a fit range, and every one that can be drawn whole has a mat colour (as the existing nav-preview colours test does);
   - the client strip names every client with a counted entry.
2. **`scripts/archive-layout.test.mjs`**: for every /work state (12 chip states, each industry, the Index view) and each box (lg at 1024, 1280, 1440, 1680 and 1920; md; phones): every tile's box sits inside its fit or is drawn whole; with the packer, no tile is drawn whole at lg in `?type=social` and `?type=video`, and no misfit comes from a forced pick.
3. **`scripts/work-slides.test.mjs`**: `navPick` shows every client before any repeats (replaces "fresh clients before any repeats"); the SaaS and AI automation feeds hold Xale's films; pool sizes updated.
4. **The lint** additions in 2.3.
5. **The crop re-audit**: copy the audit's runner (`src/run.mjs`, `src/inpage.js`, `src/analyze.mjs`, `src/findings.mjs`, `src/relays.js`) into `scripts/agent-tools/crop-audit/` and run it against the local live-mode build at 390, 768, 1024, 1280, 1440, 1680 and 1920; pass when no placement in crops.md classes 4.1 to 4.9 remains (compare with `findings.json`).

Add the two new test files to `npm test`.

Critic, more checks in `portfolio.test.mjs`:
- every `liveFor` layer belongs to the picture that chip shows (same `src` as its still in `live-stills.ts`), and no word tile or reel poster carries one;
- a case card shows a picture of the chip or its word tile, never another discipline's picture; projects and brand books show their cover;
- the films card's two numbers equal `ai-videos.ts` (live films; films with a `client`), and its picture is never the lounge-chair film;
- every phone mockup key (Tejori now, Drillshore and Zealous later) has a `keep`, a ratio of 2, a `share` JPEG, and its alt text says what is blurred;
- every picture a card draws gives `sizes` at least its drawn width (`drawnWidth()`) at each breakpoint;
- the client strip's link names use their entry's kind (no "case study" on a project link).
In `archive-layout.test.mjs`: no 7- or 8-column feature gets a source under 1,800 px wide while one that wide is in the look-ahead. In the relay tests: a piece outside its cell's fit is drawn whole, per piece.

## 2.9 What to check by eye at 390, 1024 and 1680

Silent Chrome only (`--mute-audio`, the volume-0 init script), one browser at a time through `bin/heavy`, closed after; never click a mailto, tel, sms, WhatsApp or wa.me link. Add 768 for the starred rows: most of the old crops lived there.

- `/work` All: the first two rows mix kinds; captions read right; the hubs line under the grid; hero "39 · 10 · 5"; result line "39 projects".
- `/work?type=social` ✱: every phone whole (Kuruva, Shine On, Willmount, Big Deals, Blaze, Defzen, Evergreen) and Tejori's posts keep their logo; at 1680 no mats at all (the packer's portrait rows). (Critic: Tejori's card is now its phone mockup, 2.5a; its posts are checked whole in its own gallery.)
- `/work?type=branding` ✱: 10 cards, each wordmark whole; Welt alone under "Proposals", labelled; result line "10 projects in Branding".
- `/work?type=video`: Bosq and Evergreen chairs whole, top to base; the AI films card; Skymark shows its reel, ZAJEL its film.
- `/work?type=websites`, `?type=performance`, `?type=crm-software`, `?type=seo`: Skymark shows its laptop in Websites; the Branch Accounts CRM laptop whole; the Xale SEO page headline starts at its first letter.
- `/work?industry=education`, `?view=index` (rows, the hover preview at 1680).
- Home: "Selected work" phones whole and "39 portfolio projects"; the client strip; the services bento (Bosq chair, VONA ad, Willmount grid) ✱; the proof story's Proteinuts phone at 1680.
- `/services/social-media-marketing` (cards and gallery), `/services/seo` hero wall ✱, `/services/branding` (TBJ wordmark at lg), `/services/packaging-design` (strip: Ynad and Tagus only), each "See all work" link.
- `/case-studies` (390 above all), `/case-studies/branding` ✱ (identity projects section), one case study's "Pages of this story", one brand book's "More branding work".
- `/industries/education`, `/digital-marketing-agency-kerala`, `/digital-marketing-agency-dubai`.
- The mega menu Branding and Social rows (hover), and the closing card on `/work` (no reel cut).
- Critic: **Tejori's mockup** ✱ wherever it lands: `/work?type=social` and `/work` (its slot, the phone whole, the blurred pinned post), the home "Selected work" rail, `/services/social-media-marketing` (cards, gallery, hero wall), `/work/tejori-social` (hero, the nine-post gallery, the share card in a link preview), the mega menu Social row, and the closing card; the phone outline readable against its ground.
- Critic: **word tiles and per-chip pictures**: `/work?type=performance` and `?type=video` (case cards without a matching picture show their word tile, no website screenshot), and a living tile that changes picture between "All" and "Websites" (Skymark, Xale) scrolling only over its own still.
- Critic: **the films card**: caption and line ("15 films: 14 for … and one concept of ours"), and its poster a Selvi film.
- Critic: **deep-link layout shift**: `/work?type=branding` and `/work?industry=education`, loaded cold at 390 and 1680, with the CLS figure noted.
- Critic: **portrait boxes**: `/case-studies` at 390 (phone captures and single frames instead of bands), `/services/seo` hero wall at 390 and 768 (landscape cells, results legible).
- Critic: once Drillshore lands (T14): its card on `/work?type=social`, `?type=video` and `?industry=education`, the mockup in its case study at 390 and 1680, and the printed count reading 40 everywhere.

## 2.10 Overlaps with other branches

`content/tejori`, `fix/push-20` and `fix/cowork-21` are **already merged** into `release/push-20` (2f1a614, f8f46b1, dfe1707). `fix/accuracy-21` (64d6275, the HSC and ReelsBuddy corrections) is **not**, and it touches many of the same files. **Start the builder's branch (`fix/work-portfolio`) from `release/push-20` after accuracy-21 is merged into it**, or from `main` once push 20 has shipped and main has it.

**Critic: done, and do not use `main`.** accuracy-21 is merged (f09caac) and release 20 is live (8 Oct, 12:01 IST). Branch `fix/work-portfolio` from `redesign/midnight` at bddb486 (release 20 merged; its `src` and `scripts` are identical to `release/push-20` 86ee5e9, which is what `github/main` 86c1069 deployed). The local `main` is a months-old Phase 1 branch (5cc7162). Every "accuracy-21 (pending)" note in the table below now reads "merged": D12 is `NameBlock`, already live; HSC's keys are in `EXCLUDE`; HSC's captures are gone from `site-captures.ts` and `live-stills.ts`; ReelsBuddy's "3,000+" is in `case-studies.ts`.

| File this plan changes | Also changed by | Note |
|---|---|---|
| `src/content/projects/real.ts` | tejori (merged), accuracy-21 (pending: HSC block) | D4 edits other projects; D12 needs accuracy-21's `clientSitePictures` |
| `src/content/types.ts` | accuracy-21 (pending: `clientSitePictures`) | `CaseImage.keep` lives in `case-studies.ts`, not here |
| `src/content/media.ts` | tejori (merged), accuracy-21 (pending: HSC alts) | only the two `position` quick wins; all keep boxes go in the new `media-fit.ts` |
| `src/content/case-studies.ts` | wave 3 (merged), accuracy-21 (pending: ReelsBuddy "3,000+" replaces "500+") | the two cover positions; the ReelsBuddy word tile text must come from data, never retyped |
| `src/lib/work-slides.ts`, `scripts/work-slides.test.mjs` | tejori (merged), accuracy-21 (pending: HSC keys in `EXCLUDE`) | `navPick`, `library()` additions |
| `src/lib/site-captures.ts`, `src/lib/live-stills.ts` | accuracy-21 (pending: HSC captures removed) | living tiles read `liveStill()` only, never a capture by hand |
| `src/components/home/WorkRail.tsx` | accuracy-21 (pending: comments) | draw classes on its 4:3 box |
| `src/app/work/[slug]/page.tsx` | tejori (merged), accuracy-21 (pending) | "More work" only |
| `src/app/services/_components/looks.ts` | accuracy-21 (pending) | touch only if a hero wall needs a `position` |
| `src/app/people/_lib/profile.ts` | accuracy-21 (pending) | second wave only |
| `src/components/case-studies/CaseList.tsx`, the closing card (`CTABand.tsx`, `cta-runtime.ts`, `work-slider/*`) | push-20 (merged) | the crop work edits `CaseList`'s cover cell and `work-slider/static.tsx`, which push-20 did not touch |
| `scripts/seo-lint.mjs`, `src/app/llms.txt/route.ts`, `src/lib/seo.ts`, `src/app/case-studies/[slug]/page.tsx`, `src/app/services/[slug]/page.tsx`, `Header.tsx`, `navTypes.ts` | cowork-21 (merged) | build on its video-sitemap checks; the projects block is separate |
| `src/app/services/_components/service-meta.ts`, `LocationPage.tsx`, `src/content/site.ts` | wave 3 and tejori (merged) | fine on the merged release |
| Critic: `src/content/case-studies.ts`, `src/lib/work-slides.ts` (`CASE_SLIDES_INTERIM`), `src/content/site.ts` (both stat mirrors), `docs/CONSENT-REGISTER.md`, `public/case-studies/drillshore/` | the Drillshore case study (T14, planned for the same push 21) | its card, chips and count arrive through the entries; whichever branch merges second re-runs the lint (40 projects, 32 brands); it uses this branch's mockup renderer (step 1b) |
| Critic: the same files plus `public/case-studies/zealous/` | the Zealous case study (T15, after T14) | the same; 41 and 33 |
| Critic: `src/app/people/_lib/profile.ts`, the home page, new consultant pages | the consultant release (T11, push 22) | Fidal's brand-book links (second wave) go in after T11 rewrites his page |
| Critic: `src/app/industries/*`, `IndustryCases.tsx` | the education segment pages (T10, planned, nothing built until the founder says go) | new education pages should read the same entries by industry, so Drillshore and Zealous reach them with no change |

## 2.11 Founder checks (defaults already applied)

Nothing blocks the build. Two choices are his to flip later, each a one-line change:

1. The five chapter pages (Skymark website and reels, Hiline website, Big Deals social, Willmount social) show through their case study on /work, as Bosq, Clarix SEO and Xale SEO already do. Say if you'd rather see them as their own cards again (`FOLD_STORY`; the count would then be 44).
2. Welt shows on /work as a labelled proposal, uncounted. Say if you'd rather keep it off /work.

Critic: more choices, each with the default that ships if he says nothing.

3. **The projects number goes from 27 to 39** on home, /about, /work and llms.txt (then 40 with Drillshore, 41 with Zealous): every card in the Real work grid, each a page of real work (19 projects, 14 case studies, 5 brand books, the AI films page). Default: yes. The other way: "Portfolio projects" keeps counting project entries only (27) and the hero prints case studies and brand books as their own figures.
4. **Tejori's mockup and its "92%" post.** Default: the figures on its pinned stat post are blurred in the mockup, which becomes Tejori's cover everywhere; the post itself stays unblurred in the page's gallery with its caption. The other way: no blur, the mockup only in the page's gallery, and the cover stays the "Say goodbye to the struggle." post.
5. **Tejori's mockup ground.** Default: a lighter teal from its posts, or the site's cream, whichever reads at 3:1 against the black phone (Tejori's own dark teal doesn't).
6. **The seven older purple social squares** (Kuruva, Shine On, Willmount, Big Deals, Blaze, Defzen, Evergreen's profile). Default: kept, drawn whole on purple mats where a box is too wide. The other way: re-made on 2:1 grounds like the new mockups, so the Social filter has one look.
7. **A case study with no picture of the chosen filter** (DiYES under Video, Hiline under Social). Default: its colour word tile, as the Deep dives band drew it. The other way: its cover, even when the cover shows other work.
8. **The SEO page's hero wall on phones.** Default: landscape tiles below 1024 px, so the Google results stay readable. The other way: today's portrait tiles, with the results drawn small and whole.
9. **Clarix on the education page twice** (its case study and its brand book) until Drillshore and Zealous fill the page's eight places. Default: yes (the plan drops the rule that hid the book). The other way: keep the rule.

Drillshore's own mockup questions (its bio's "5000+ jobs placed": blurred by default under the same rule as 4) are settled in the Drillshore plan (T14), not here.
