# M3 · Services, industries & locations — mobile (2026-09-29)

- 08:20 start. Wiring check (integration-patches): ALREADY APPLIED by r2:wiring — verified in server HTML:
  - /services/ecommerce-development renders `<EcommerceShowcase id="stores" />` (+ ServiceWork linksOnly)
  - crm → /case-studies/xale · seo → clarix · video + ai-video → reelsbuddy + /ai-videos · web → clarix + #stores ·
    portal + it-support → zajel + reelsbuddy · /industries/education → xale + clarix
- Baseline @390 (footer 2.76 incl.): /services 17.6 · branding (timeout, re-run) · web 16.6 · crm 15.7 · /industries 10.1 ·
  education 17.1 · dubai 19.0 · gcc 19.2 · kerala 19.2. Hero CTA 639–668 px (PageHero order = M1-B).
- 08:55 services hub: list rows (includes flow as text), 3.5:1 bands, sticky PillarJump; engage rail. detail: 3-tile hero strip, overview Read more + target rows, included fold rows + 3-image strip, case+projects rail, reading rail, FAQ trims
- 09:05 industries: mini grid, hub fold rows; detail: hero strip, challenge rows, solutions/playbook/cases/work rails, 44px service links. markets: hero strip, decoded fold (≤750 chars open), note/why rows, service list rows, ZAJEL+proof rail, 44px index rows
- 09:40 final 390: /services 8.96 · branding 9.83 · web 10.15 · crm 10.06 · ecommerce 12.1 (showcase, mount-only) · /industries 6.4 · dubai 10.72 · gcc ~10.5 · kerala 10.67; 360/430 no overflow; parity ≥ old HTML (same parser); 26 detail pages 200 + 1 H1
- 09:55 e-commerce: showcase.module.css phone-only (<640) swipe row for the 3 store cards (cards unchanged) → 12.1 → 10.89 screens. Clock suffixes ≥ 12 px on phones.
- tsc: clean for owned files (2 stale .next validator entries: blog/cover-lab, dev/industry-art — not ours).
- Desktop 1440 checked (branding, Dubai, /services, /industries, education): layouts unchanged; folds open with no "Read more" rows; Included/Challenge rows keep 2 columns (grid on <details>).
- Patches for others: ServiceCard row "includes" flow (done via className here — move into the card), Breadcrumbs "Home" 39 px wide, IndustryCard mini 4:3 tile to bring /industries grid under 2.2.
