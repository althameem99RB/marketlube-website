# Home services bento — progress

## 2026-09-29 — rebuilt under art direction v3 (natural, not AI)
- Replaced the v2 widget visuals (fake dashboards, glass cards, glows, numbering, circular arrows, chips) with an editorial bento: flat colour blocks + real work + captions.
- Pillar headings are colour word blocks like the hero wall's tiles (lime "grow", tangerine "brand", cyan "build"), captioned with the pillar blurb.
- Tile media: Performance = performanceDash, Social = socialTailor (Client: Tailor on Wheels), SEO = navy/cyan "seo" block, Branding = kursiiHero, Packaging = proteinJar, Video = kursiiReelRed (the section's only video), Web = hilineLaptop, E-commerce = proteinTablet, UI/UX = cream "ui/ux" block, CRM = accoundingsDash, App = Unsplash placeholder (photo-1522125670776, hands holding a phone; no client credit; swap for a real app shot).
- Captions: title (arrow glued to the last word), one-line description, and "Client: …" only on real client work. Nothing is clamped.
- Layout: 12 columns at xl, 6 columns at md/lg, 2 columns on phones. The coral "Not sure where to start?" block is the last tile and links to /contact.
- Copy: "one growth partner in Calicut … every rupee you spend has to earn its keep" (never "studio").
- Motion/perf: transform/opacity only. One-time reveals run 0.6–0.7 s and hovers 150–250 ms (1.03 zoom, arrow, colour-shift layers). No loops, no backdrop-filter, no per-frame JS. The single video plays only in view and pauses on a hidden tab. Reduced motion or no JS shows everything immediately.
- Files: src/components/home/ServicesBento.tsx, src/components/home/ServiceVisual.tsx, src/components/home/services/{ServicesPlayer.tsx, editorial.module.css}. Deleted: services/{PerfVisual, visuals-grow, visuals-brand, visuals-build}.tsx and the grow, brand, build, visual and bento module CSS files.
- Verified: 1440 / 768 / 390 real-scroll captures show no clipped text, no tap targets under 44 px and no horizontal overflow. The video plays in view and pauses and resumes with tab visibility. Reduced motion leaves the section unarmed with every tile visible. tsc is clean for these files.
