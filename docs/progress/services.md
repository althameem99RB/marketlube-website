# /services hub + service pages — v3 (natural, not AI)

## 2026-09-29 — plan
- Replace v2 fake-UI visuals (minis, widgets, ServiceStage, live CSS, glass cards, numbering, circular arrows, chips)
  with: hero work wall (real creatives + one flat colour word tile), editorial overview (cream targets block),
  "What's included" hairline list + real-work gallery, full-bleed tone process band, work (case study + real projects),
  FAQ + plain "pairs well with" rows.
- Hub: pillar openers (colour word tile) + editorial service rows (ServiceCard row), engage = 3 solid colour blocks.
- Any slug in services.ts must render: looks/meta lookups get pillar fallbacks (Partial records).

## Files touched
(updated as I go)

## 2026-09-29 — build pass 1 done
- Rewrote: services/page.tsx, [slug]/page.tsx, _components/{looks.ts, service-meta.ts, PillarSection, PillarIndex,
  EngageStrip, ServiceOverview, ServiceWork, ServiceFaq}, components/cards/ServiceCard.tsx.
- New: _components/{pic.tsx (PicFill/WordTile/Caption), HeroWall.tsx, Included.tsx, ProcessBand.tsx}.
- Deleted v2: minis(.tsx/.module.css), widgets, ServiceStage, live.module.css, CardVisual, Live, HeroMedia,
  DeliverablesGrid, DeliverablesBento, ProcessStack, ProcessTrack, process/overview/engage.module.css, ServiceProof, MaskRise.
- Next: curl-check pages render, screenshots 1440/390, tsc.
- Dev server currently 500s site-wide on other agents' mid-edit files (LocationPage CATEGORY_TONE, about/Studio RouteMap) — waiting to verify.
- Verified 1440 + 390 (/services, branding, seo, web-development, crm-development): 200, no console errors, no x-overflow,
  no broken images, word tiles fit. Screens in scratchpad/r1/services/. Hub rows compacted (8975 → 8018px at 1440).
- Next: tsc once, final report.

## 2026-09-29 — done
- All 11 service pages + hub: 200, no console errors, no x-overflow at 1440/390, word tiles fit, no broken images.
- tsc: no errors in src/app/services/** or ServiceCard.tsx (remaining errors belong to other agents' files).
- Open for lead: home ServicesBento SPAN / ServiceVisual SERVICE_LOOK, work/project-meta SERVICE_FALLBACK and
  places/markets serviceArt are Record<ServiceSlug,…> — new service slugs need entries or Partial+fallback there.
