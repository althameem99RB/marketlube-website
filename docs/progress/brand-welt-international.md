# brand-welt-international — progress

## 2026-09-29
- Source is only 5 pages (1920×1080 Illustrator artboards). The scratch renders were 1400 px wide, so I re-rendered with the PDFKit renderer at 2000 px (hi/) and 4000 px (xl/, for detail crops) into scratchpad/brand/welt-international/.
- Contact sheet: scratchpad/brand/welt-international/sheet-1.png. Viewed all 5 pages at full size. There are no pricing/terms/contact pages and no personal data, so nothing was redacted.
- Fonts: only Corbel Bold is embedded (captions). The wordmark/descriptor/headline are outlined. The book states no colour values; sampled Navy #07153A, Gold #E7B52C, White #F4F4F4, Slate #AEB4C2.
- Exported 8 WebPs to public/case-studies/branding/welt-international/: 01-cover, 02-logo-mark (crop re-matted on navy, square), 03-construction, 04-symbolism (strip), 05-campaign, 06-business-card, 07-signage, 08-signage-detail. Flat pages are lossless (exact colour); photo pages are q86. All ≤ 252 KB.
- Gotcha: `sharp(buf).toFile('x.webp')` RE-ENCODES at default q80. Write the encoded buffer with fs.writeFileSync instead.
- Research written: docs/research/brand-welt-international.md.
