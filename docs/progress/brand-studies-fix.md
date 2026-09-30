# brand-studies-fix: progress

Owner: brand-studies-fix. Files: src/content/brand-studies.ts, src/content/ai-videos.ts, src/app/case-studies/branding/page.tsx, src/app/ai-videos/page.tsx, src/components/brand-studies/**, src/components/ai-videos/{AiVideoPlayer.tsx,ai-videos.module.css}, plus the brief-named src/app/sitemap-case-studies.xml/route.ts.

- 2026-09-29 fixes 1–17 applied:
  1. sitemap-case-studies.xml now lists /case-studies/branding + the 5 indexable studies (Welt noindex, left out). Verified via curl.
     STILL OPEN (not my files): mount `<BrandStudiesStrip title="Brand identity case studies" />` in src/app/case-studies/page.tsx and `<BrandStudiesStrip title="Brand identities we've built" />` on /services/branding (or at least a text link to /case-studies/branding). Nothing outside the study pages links to the hub yet.
  2. Hero crumb: `[&_[aria-current]]:text-current` → measured 6.06 (Damascas), 6.64 (Clarix), 6.05 (TBJ), 8.2–11.6 others.
  3. "The idea" label opacity-90 → Tagus 4.81, TBJ 5.66, all others ≥ 6.
  4. Swatch specs opacity-80 → Tagus At-Turaif Gold 5.57.
  5. Rail cells width = min(ar × 11.5rem, 100% − 3.5rem) → Damascas rail 411 → 248 px at 390, every frame ≤ 184 px (portrait page 143 px wide).
  6. Hub: one Reveal per tile (1440: row 1 on screen, rows 2–3 armed; 390: tiles 2–6 armed). /ai-videos: AiVideoPlayer now arms per row (tiles sharing a top); any tile of a row in view plays the row; 0 tiles left hidden after a scroll-through at 1440 + 390.
  7. .wipe 0.7s/0.1s, .heroClip 0.7s, .heroImg 0.9s (computed styles confirmed); Damascas logo fully in at 0.9 s.
  8. Credits drop the Location cell when the book states no place (TBJ: Sector spans 2).
  9. Non-live families at label size (1.25rem / h4, medium); Lora keeps its live specimen. Welt (no type page): list full width, 3 across at lg.
  10. BrandSystem: all-strip device pages (Welt) run full width under the list (list lg:col-span-8).
  11. thumbPosition on BrandStudy ("20% 50%" for Tagus) → objectPosition on BrandTile, BrandStudiesStrip, BrandCredits next card. Hub tile now shows "Tagus Global".
  12. og:image + twitter:image: hub = Damascas cover; /ai-videos = every-city-has-its-rhythm poster (1280×720).
  13. VideoObject: embedUrl (Drive /preview) + ISO duration (PT32S…); contentUrl only when a film has no full link (all 15 have one).
  14. Ynad brief: "a resort in the hills…" (no "new").
  15. once-she-stitched: "An Eid story…" (al-Adha only if the founder confirms).
  16. time-changes-comfort-remains: "from vintage cane…".
  17. every-city-has-its-rhythm client: "Zajel".
- tsc: clean for all touched files (only the known stale .next/types validator errors for cover-lab / industry-art).
- Shots: scratchpad/bsfix/*.png (hub 1440/390, tagus tile, Damascas rail 390, TBJ credits, Welt type + system, logo at 0.9 s).
