# Clarix 360 (case study rebuild)

Label: clarix-360 · started 2026-09-30

Brief (founder, 30 Sep 2026): "for clarix as well, we gave 360 degree support, in terms of marketing, websites, sales, leads geenerations, videos, seo ranking, etc. make that detailed too."

## Log

- Started. site-scroll-ready marker absent at start (only dash-sweep-done). Plan: static screenshots unless the marker appears before build.

- 11:29: run 2 picked up. Reading current entry, clarix.json, brand study, media, VONA/Skymark patterns.
- 11:52: assets in public/case-studies/clarix/: 7 Short covers (clarix-short-*.webp, 540x960, 20-63 KB; designed first frames only, no stock/claims/children), clarix-enquiry-form.webp (1440x674, phone+emails+placeholders blurred). IG grid capture rejected (salary-package covers). Folder 956 KB. Writing the entry next.
- 11:58: entry rebuilt (16 chapters: client, job, timeline, marketing, brand, website research/design/build, CMS, lead generation, sales, videos gallery, SEO & schema, linking, speed, AI search), 6 feature groups, 8 stats, entity, Clarix Purple + sun mat, title/description/H1 updated. Wired: brand study link back, clients strip, homeProof line, SEO-KEYWORDS row. Running tsc + checks.
- 12:06: review pass 1 fixes: lead-gen capture re-shot 1440x900 (form + newsletter band; phone inset no longer pokes above the mat), stat source no longer overflows at 390, CTA title shortened (bound pair ran under the band images at 1440), phoneInFlow 0 + videos last + split first paragraphs: 390 length 13.87 -> 10.77 screens. tsc: no src errors (2 stale .next/types stubs). check-dashes clean, validate-posts ok, dev 200, 0 em dashes.
- 12:09: DONE. Final: 1440 = 20.30 screens, 390 = 10.76 screens (budget 11), no overflow, 0 console errors (scratchpad/clarix-360/shots/*-v3*). Lint rules checked on dev HTML: title verbatim with the new SEO-KEYWORDS row (59), description 155, one H1, no best/studio-for-us/@gmail, 3 ld+json blocks parse, 0 em dashes. Links in verified: /services/{seo,web-development,ui-ux-design,social-media-marketing,video-production,branding}, /industries/education, hub, brand study, person page, home; not /services/performance-marketing (no paid ads evidenced). llms.txt carries the 360 one-liner. Founder questions in docs/research/clarix-360.md section 6.
