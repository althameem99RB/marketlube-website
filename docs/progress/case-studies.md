# case-studies — progress

## 2026-09-29
- [x] Read BUILD-GUIDE v3, research (xale.json, clarix.json, reelsbuddy.md, zajel.md), seo lib, CTABand, Breadcrumbs.
- [x] /case-studies no longer redirects (next.config redirect already removed by perf-infra) → 404 until hub exists.
- [x] Unsplash picks for Zajel verified 200 (creek 1579524655638, wharf 1772990897658, khor fakkan 1776958183865, SZR 1770982400725, van 1647702504702, server 1785682117346).
- [ ] src/content/case-studies.ts
- [ ] src/components/case-studies/* (hero, chapters, tools, proof, credits, concept)
- [ ] src/app/case-studies/page.tsx + [slug]/page.tsx
- [ ] src/components/home/ProofStory.tsx (+ module css)
- [ ] screenshots + tsc

## 2026-09-29 (resume, run 2)
- [x] content file complete (src/content/case-studies.ts, 4 entries + homeProof)
- [x] components present: Frame, InView, CaseHero, CaseChapters, CustomsConcept, case.module.css
- [ ] next: CaseTools (ReelsBuddy), CaseProof (rankings+stats), CaseCredits (features/services/industry), Presence (ZAJEL), pages, ProofStory

## 2026-09-29 (resume, run 3)
- [x] Re-read content + components (Frame, InView, CaseHero, CaseChapters, CustomsConcept, case.module.css)
- [ ] next: CaseTools, CaseProof, CaseCredits, Presence, hub + [slug] pages, ProofStory
- [x] CaseTools, CaseProof, CaseCredits, CasePresence, CaseList written; hub + [slug] pages; ProofStory (+ module css)
- [ ] next: curl checks, screenshots (≤8), tsc, report (sitemap + home patches)
- [x] Verified 1440 + 390 (montages in scratchpad r1/case-studies: v1–v6); fixes: curly quotes, reported-row note, Xale crop, tagline keyword, home height
- [x] Temporary preview route removed (src/app/case-studies/preview-proof)
- [ ] next: tsc once, final report (patches: sitemap-pages, page.tsx insert, llms.txt)
- [x] tsc clean for case-studies + ProofStory paths; all 5 routes 200, preview route 404; ZAJEL noindex confirmed
- DONE. Patches for sitemap-pages route, src/app/page.tsx (ProofStory after WorkRail) and llms.txt are in the final report.
