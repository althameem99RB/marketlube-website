# wire-brand-ai — progress

*2026-09-29 · mounts + sitemap/llms/footer wiring for the brand identity studies and /ai-videos.*

## Log
- 12:49 checked ownership: `services/[slug]/page.tsx` (last edit 08:21) and `case-studies/page.tsx` (10:31) clean in git and idle; mobile QA gate closed 12:47.
- 12:52 `/services/[slug]`: `<BrandStudiesStrip />` as section 5b, right after the proof section (ServiceWork), on `branding` and on `packaging-design` (Ynad + Tagus list packaging-design). Default title "Brand identities we've built".
- 12:53 `/case-studies`: `<BrandStudiesStrip title="Identities and brand books we designed." />` after the client-work list, before the CTA. The strip's eyebrow already says "Brand identity case studies", so the H2 avoids repeating it.
- 12:55 `llms.txt`: new `## Brand identity studies` section (hub + the 5 indexable studies; Welt stays out while noindex). AI videos line rewritten to match the real films (Onam/Diwali/Eid, product, brand films; labelled as AI). It was already gated by `aiVideosLive` (true).
- Sitemaps: nothing to change. `sitemap-case-studies` already had the hub + 5 indexable studies (fix pass); `sitemap-pages` already lists `/ai-videos` because `aiVideosLive` is true.
- Footer: "Case studies" and "AI videos" both already present; not edited.
- Clarix → brand study back-link: NOT done. `CaseStudy` has no links/related field, and the renderer is `case-studies/[slug]/**` + `components/case-studies/**` (other owner). The brand study → `/case-studies/clarix` direction exists.

## Checks
- curl :3111: `/services/branding`, `/services/packaging-design`, `/case-studies`, `/case-studies/branding`, the 6 studies, `/case-studies/clarix`, `/ai-videos` → 200, 1 H1 each; Welt `noindex, follow`, the rest `index, follow`. Strip present once on branding, packaging-design and /case-studies (7 links: 6 studies + hub); absent on other services.
- tsc: only the 2 stale `.next/types` errors (cover-lab, dev/industry-art).
- Playwright 1440 + 390: no horizontal overflow; strip 665 px (0.74 vh) on branding, 724 px (0.80 vh) on /case-studies at 1440; 601 px at 390 (swipe rail + progress + arrows). No hidden links after scroll-in. Shots: `scratchpad/wire/shots/`.
