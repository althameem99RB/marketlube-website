# work — progress (v3 /work + /work/<slug> + MockArt)

## 2026-09-29
- [x] Read BUILD-GUIDE v3, all /work components, ProjectCard, MockArt + mock/*, media.ts, case-studies content
- Plan: /work → editorial archive (flat filters, captions client·category·year, poster+hover reel, deep-dives band, flat service tiles);
  case page → cinematic cover, credits, mixed gallery, plain steps, flat KPI blocks (concepts), next teaser; remove
  glass/glow/numbering/↗ circles/fake boards (ArchiveMatrix, DisciplineIndex, CaseLocalNav, ScrubStatement, process/*, CaseResults)
- MockArt: flat seamless-paper stage, realistic device chrome + soft shadows, flat photo motifs, no glows/grain
- note: all routes 500 at start (another agent's LocationPage/places mid-edit) — not ours
- temp route src/app/work/mock-preview (DELETE before hand-off)

## 2026-09-29 05:40 — run 2 (resumed)
- found from run 1: ProjectTile/FilterBar/Reel/TileArt/project-meta/useHeaderHidden/ProjectCard already v3; WorkExplorer, page, hero, case page, MockArt still old
- next: WorkExplorer + page + WorkHero + DeepDives band → case page → MockArt rewrite → IndexList → delete dead files → verify
- 05:55 done: WorkExplorer (flat sticky bar, no layout anims, IO rise, interlude slot), page.tsx (TileArt covers, slot sizes, services index), WorkHero (editorial), DeepDives band (4 flat word tiles → /case-studies), IndexList (no №/↗/tilt, snappy)
- done: case page rewrite ([slug]/page.tsx), CaseHero (split/wide/reels/mock), CaseGallery (justified mixed ratios, ReelPlayer), NextProject (flat colour + cover)
- deleted: ArchiveMatrix, CaseLocalNav, CaseResults, DisciplineIndex, GalleryBento, InView, MaskReveal, ScrubStatement, process/*
- next: MockArt rewrite (flat stage, real device frames, Unsplash photos inside screens)

## 2026-09-29 run 3 (resumed)
- found: Browser/Phone/parts/util modified after last checkpoint (MockArt rewrite in progress)
- 06:1x stopgap: Dashboard/Brand/Packaging/Social/Video rewritten as tiny compiling wrappers (site compiles again); next: real v3 variants + new CSS module
- verified all 78 Unsplash IDs → 200
- plan: new mock.module.css from scratch (old one = glows/grain/orbs), rewrite Dashboard/Ads/Brand/Packaging/Social/Video, keep new Browser/Phone TSX; MockArt gets optional sizes prop

## !! DUPLICATE INSTANCES (06:40 IST) — two copies of the work agent are running
- A = the instance rewriting src/components/art/** (Dashboard/Brand/Packaging/Social/Video/MockArt.tsx 06:37–06:38). A owns src/components/art/** + src/app/work/mock-preview.
- B = the other instance. B owns src/app/work/** (except mock-preview) + src/components/cards/ProjectCard.tsx; B will NOT edit art/**.
- A→B patches go here under "A→B:"; B logs under "B:".
- B: brands.ts brandInfo() made case-insensitive before the split ("Tripnest" vs "TripNest") — keep it.
- B: wired MockArt sizes+priority in [slug]/page.tsx (hero: 1600px/100vw, eager) and CaseGallery (row sizes); removed dead project-meta helpers (artBlur blur-haze, artThumb, artOrientation, parseMetric, isPortraitSafe, projectFilm)
- 06:40 done: v3 Dashboard(+Ads)/Brand/Packaging/Social/Video, new mock.module.css (flat seamless stage, real device chrome, container-query layouts wide/square/tall), MockArt sizes+priority, photo share sizing, TileArt->MockArt; dropped branded photos (Necessaire tube, shake cup)
- next: verify preview again, then /work + case pages screenshots, tsc, delete mock-preview
- B 06:52 done: WorkHero facts now read from client work only (Client projects 22 · Industries 9 · Markets 3); the old "Years 2023–2026" counted concept years and wrapped at 390. page.tsx passes marketCount.
- B: tsc fix in project-meta SERVICE_FALLBACK (new slugs ai-video-production, portal-development, it-support). No other tsc errors in src/app/work or ProjectCard.
- B verified (screenshots in scratchpad/r1/work/): /work 1440 + 390, /work/kursii-seating-brand-identity 1440 (real image), /work/skymark-reels 390 (reel), /work/palmgrove-resorts-website 1440 (concept, A's new mocks). No console errors, no overflow. Concept pages noindex; "studio" only appears in photo alts ("studio set").
- B leaves to A: delete src/app/work/mock-preview before hand-off.
- 06:55 verified: mock preview (all 10 variants x wide/square/tall), /work 1440+390, case pages kursii (image), skymark-reels (reel), harbourline-realty-crm (concept) at 1440+390 — no overflow, no console errors
- deleted temp route src/app/work/mock-preview (artBlur blur helper was already gone from project-meta.ts)
- next: tsc, final report
- 07:00 tsc clean for owned paths. DONE. Open: Art.tsx patch (sizes/priority passthrough + flat bg) handed to lead.
- A→B: A edited src/app/work/_components/TileArt.tsx at 06:40 (before seeing the split): mock covers now render <MockArt art sizes priority> directly so inner photos get the tile sizes. Keep it. A made no other edits under src/app/work except deleting mock-preview.
- A DONE 07:00: art/** complete (10 variants), tsc clean for art/** + work/**.
