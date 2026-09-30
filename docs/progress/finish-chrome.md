# finish:chrome — progress
Predecessor (cut off) already moved Header, header.module.css, Footer, WhatsAppPill, CTABand, PageHero, FAQ,
Breadcrumbs, /contact (+ _components), not-found, og/fonts.ts, opengraph-image to v3. Verified state 03:40.

## Next (this run)
- Header: add "Case studies" (/case-studies) to desktop nav + mobile sheet (deduped against mainNav)
- Footer: Case studies in Company column
- Snappy hovers: all 300/500 ms hover transitions -> 150-250 ms (header, footer, CTA, FAQ, contact, 404)
- header.module.css: logo-dot override broken by new ::before structure in globals -> fix; blur 10 -> 8px
- PageHero + /contact: kicker spacing = descender + real gap (poster was ~3px visual gap)
- ContactForm: no animated box-shadow on focus
- Rename StudioStatus.tsx -> OfficeStatus.tsx (+ re-export shim for about/_components/Studio.tsx)
- Verify 1440 + 390 incl. open mobile menu; OG image

## Done (03:50)
- Header.tsx: NAV = mainNav + Case studies before About (deduped); desktop + mobile sheet use it; hover timings 150-250 ms; mega panel 0.22 s
- header.module.css: blur 8px; logo-dot override rewritten for the ::before layer (static bright dot, no glow)
- OfficeStatus.tsx (new) + StudioStatus.tsx shim; Header/Footer/contact import OfficeStatus
- Footer: Case studies in Company; hovers 150/200 ms
- CTABand / FAQ / not-found / contact page / ContactForm: hover timings; form focus no longer animates box-shadow
- PageHero SIZE gaps = calc(descender em + rem), kicker mt-4 removed; same fix on /contact, /terms, /privacy-policy H1s
- Verified (04:25): mega panel 1440 (nav: Work · Services · Industries · Case studies · About · Blog), /contact 390 kicker gap OK.
  Dev server very slow / restarting (load avg 40-70) — remaining shots: sheet 390, /services poster 1440, footer 1440, OG.

## Run 3 (04:40–)
- Re-verified all must-haves in source: PageHero {" "} + calc(descender+rem) gaps; OG = one-line logo, bundled TTFs, fontFamily "Poppins";
  no "studio" in visible text of /, /contact, 404 (only photo-set alt text + media key); promise line in CTA + footer; header blur 8px,
  Lenis-event hide-on-scroll (data attrs, no re-render), mega panel mounts only while open; all hovers 150–250 ms.
- Viewed predecessor shots (04:18/04:35): sheet 390 OK (Work · Services · Industries · Case studies · About · Blog · Contact), /services poster 1440 OK, og.png OK.
- Footer: sitemap links 44px rows < md (tap targets), 32px from md.
- /case-studies route does NOT exist yet (case-studies agent building it) → nav/footer link 404s until it lands. Flag to lead.
- Next: bottom (CTA+footer) 1440 + 390 shots, 404 390, tsc, report.
- 04:58 shots: bottom-_about-1440 showed the CTA band BLANK (entrance armed after the page was already scrolled past → never revealed).
  Fixed CTABand: arm only on the IO's first entry when the band is still below the fold; otherwise leave it visible. Re-shot 1440+390: armed+on, h2 opacity 1.
- Footer: link rows min-h-11 + py-1 + gap-1 on phones (two-line Grow links no longer run together), min-h-8/py-0.5 from md.
- 404 390 OK; header states OK (hidden on scroll down, back + scrolled + blur 8px on scroll up); no overflow at 1440/390.
- tsc: no errors in owned files (ran once, before the CTABand/Footer edits — both trivially typed; pages compiled + ran in Playwright after).
- DONE. Open: /case-studies route (other agent), about/_components/Studio.tsx → OfficeStatus import (patch in report), then delete StudioStatus.tsx shim.
