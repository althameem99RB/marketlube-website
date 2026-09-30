# final-sweep — "sort out other stuff" (read-only sweep)

Started 2026-09-29. Read-only: findings only, no source edits.

## Log
- Started; dev server :3111 up (200).
- (1) Crawl: 104 sitemap URLs (7 segments) all 200 on dev; 229 distinct internal hrefs, 125 not in sitemap, all 200 (one transient dev-server ECONNRESET on /work?industry=real-estate, rechecked 200). No redirect chains among internal links. Non-sitemap linked pages (Welt, Zajel, Kochi/Qatar/Riyadh, 4 wave-2 industries, 27 concept /work pages) all carry `noindex, follow` — correct.
- (4) SEO: every sitemap URL has exactly one H1, one canonical = self, JSON-LD parses, no noindex in sitemap.
  - 46 of 104 sitemap URLs have NO og:image/twitter:image (services x14, industries x8+hub, locations x3, about/contact/careers/work/services/industries/blog/privacy/terms, blog categories x7, /case-studies hub). Cause: buildMetadata() in src/lib/seo.ts sets `openGraph` without `images`, which replaces the root app/opengraph-image.tsx inheritance (only "/" and pages that add their own image get one).
  - Title >60: /case-studies/tasheel-moral-academy (71 incl. suffix).
  - Desc out of 140–160: diyes 139, ynad-mount-resort 166, tbj 162.
- (5) Dev routes: src/app/dev/wall has NO production guard → https://marketlube-redesign.vercel.app/dev/wall returns 200 (checked). /dev/mockart guards on VERCEL_ENV==="production" (404 live). No *preview*/*lab*/*test* routes; no debugger/debug hooks. console.* only in api/contact (error + one log in the no-key branch; removeConsole strips log in prod).
- (7) /api/contact on dev: malformed JSON 400, {} 400, bad service slug 400, honeypot → fake 200, 6th valid POST from one IP → 429, GET 405. BUT with no RESEND_API_KEY a valid lead returns {ok:true} and is only console.log'd (stripped in prod by removeConsole) → silent lead loss in production. Sender is onboarding@resend.dev (Resend test sender).
- (8) robots.txt OK (disallow /api/ /dev/ /admin, sitemap abs URL). llms.txt: no Welt/Zajel/Kochi/Qatar/Riyadh; lists only indexable pages. Sitemaps: no noindex pages, Welt + Zajel excluded.
- (9) "studio": no Marketlube self-description. Code-only identifiers: src/app/about/_components/Studio.tsx (file name + `export const Studio = Office`), `studioHours` alias in LocationPage.tsx. ReelsBuddy Studios is the sister company's real name.
- (10) /case-studies/clarix has no link to /case-studies/branding/clarix-education (reverse link exists via BrandStudy.related). Add `related` to CaseStudy + render in CaseCredits like BrandCredits.
- (6) SSR HTML of all 104 pages: 1213 <img>, 0 missing alt, 0 filename-ish alts; 538 alt="" all decorative/inside aria-labelled links (spot-checked marquee logos).
- CONFIRMED in production build (scratchpad/final-perf, 14:42): the no-key branch of /api/contact compiles to nothing — `if(key){…send…} return {ok:true}` — so without RESEND_API_KEY a lead is dropped with zero trace and the visitor sees success.
- Production build prerenders /dev/wall (server/app/dev/wall.html) and ships /dev/mockart.
- Organization JSON-LD on all 104 pages: logo https://marketlube.in/logo.png → 404 (no public/logo.png). Every other URL referenced from JSON-LD (161) resolves 200.
- /favicon.ico 404 (only icon.svg + apple-icon.png); manifest has no 192/512 PNG.
- Redirects: /portfolio /works /blogs /digital-marketing-agency-calicut /services/lead-management-software /blog/page/1 → 308 single hop. Unknown slugs under every dynamic route → 404.
- External links (157 unique): no confirmed breakage; Meta/Facebook/HuffPost/Tamimi return 400/406/307 to non-browser clients (bot-blocks). 14 Google Drive links all public (no sign-in wall).
- validate-posts.mjs: all posts pass.
- Concept /work projects are labelled "Concept" on /work cards, industry pages and in the project hero — honest.
- 16:28 resumed (previous session died ~16:00, battery). Console (104 URLs, 1440) + axe (12 routes) outputs from 15:15–15:24 exist in scratchpad/sweep; summarising + re-running the few that hit dev-server restarts (ERR_CONNECTION_REFUSED = supervised restart, not app errors).
