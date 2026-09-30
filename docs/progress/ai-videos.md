# AI videos — progress (key: ai-videos)

## 2026-09-29
- Read BUILD-GUIDE (v3 + hover rule 7), ServicesBento/editorial.module.css, case-studies index + CaseList, InViewVideo budget, CTABand, Breadcrumbs, seo.ts.
- Plan: src/content/ai-videos.ts (typed entries, 12 placeholder "sample slots", categories carry colour + big word); components in src/components/ai-videos/ (tile, grid, filter leaf, player driver, how-we-make strip, CSS module); /ai-videos page (noindex computed from data); home teaser src/components/home/AiVideosTeaser.tsx.
- Layout: phones = playlist rows (thumb 40% left, caption right; 16:9 full width); md+ = justified rows (flex-grow = aspect ratio, equal row height, aspect-true tiles).
- Built: content (12 sample slots, 2 per category), tile/gallery/filter/player/how-we-make components, /ai-videos page, home teaser. Temporary check route src/app/ai-videos/teaser-check (DELETE before handoff).
- Verified (1440 + 390): no overflow; filter 12 → 2 → 12 with live count; 44px filter targets; justified rows equal height; film playback on hover (desktop) and centre (touch), one at a time, tap to pause, pauses when away. Teaser 0.55 vp desktop / 0.80 vp phone.
- Fixes after first pass: md+ tiles collapsed (align-items:start leaked from phone grid) → stretch; teaser intro 22rem + 2.5rem H2 at xl; phone rail tiles 16rem; descender words lifted (data-desc); last-row spacer threshold so a nearly full last row justifies.
- SEO: /services/ai-video-production already targets "AI video production company Kerala" — /ai-videos <title> set to "AI videos: ad films, walkthroughs and reels" (H1 keeps the briefed keyword); page links to the service page.
- Final pass: all three desktop rows 336px tall (last row justified); "ugc" descenders 4–8px clear of the tile edge; no console errors. Temporary teaser-check route deleted. tsc clean for these files (the only errors are stale .next validator entries for other agents' removed routes).
- Needs the orchestrator: add <AiVideosTeaser /> to src/app/page.tsx, a footer link, and /ai-videos in the pages sitemap once `aiVideosLive` is true (patches in the final report).
