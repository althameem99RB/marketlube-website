# Follow-ups after push 4, 1 Oct 2026 (evening)

**Why:** the founder's decision at 20:04, "dont hold from launch for furnix, no projects need hold back", and the items `docs/progress/final-audit-30sep.md` §5.3 left open after push 4.
**Run:** follow-ups task `wd0rtrnme` (run `wf_89466b0c-915`): six owners with their own files (holds, captures, counts, menu, home, speed), a verifier that applied the cross-owner patches and checked the result, then this gate.
**Code gated:** branch `redesign/midnight` at HEAD `affa0c4` (22:58). Its site code (`src`, `public`, `scripts`, config) is identical to checkpoint `000cbe7` (22:18), which holds every owner's files and the ten cross-owner patches; only docs changed after it.
**Not deployed.** The review link still serves push 4 (16:49). This work goes live with the next push, after the founder's OK; the lead deploys.

---

## 1. Verdict

**Every gate passed.** Furnixr and the lounge-chair AI film show on the LIVE build wherever the REVIEW build shows them. The only pages the REVIEW build has and the LIVE build lacks are the 33 concept projects, which are review-only by design. The DiYES capture is back with every child's face blurred (checked by eye in the files and on the page).

| Gate | Result | Evidence |
|---|---|---|
| 1. Post validator, dash check, TypeScript; only intended changes | ✅ pass | `validate-posts` 24 of 24 posts; `check-dashes` 405 files clean; `tsc --noEmit` 0 errors in `src` (the only 2 are the known stale `.next/types/validator.ts` entries for two deleted dev pages). Also `work-slides.test` review 20 pass and 1 skipped, live 21 of 21; `lead.test` 12 of 12; the menu colour check passes. `git status`: only the verifier's two doc edits; every file changed since `e449888` belongs to an owner's report or an applied patch |
| 2. LIVE and REVIEW snapshot builds; no project held back | ✅ pass | Both `npm run build` exit 0 with "seo-lint: all checks passed": LIVE 123 pages, 113 sitemap URLs, projects 26 (data 26, `site.ts` 26, /work grid 26), client brands shown 30; REVIEW 156 pages, 113 sitemap URLs. Furnixr and the film appear on LIVE wherever REVIEW shows them (section 4) |
| 3. Every sitemap URL and review-only page on the REVIEW build at 360 and 1440 px; DiYES frames | ✅ pass | 157 routes (the 113 sitemap URLs, `/blog/page/2`, the 42 review-only pages and a 404 probe), 314 loads: every page 200 and the probe 404, 0 console errors, 0 horizontal overflow, max CLS 0.0066. The DiYES capture files (at full size) and both DiYES frames on the case study at 360 and 1440 px: every photo and film frame blurred, no recognisable face |
| 4. Docs | ✅ done | This report; `FOUNDER-CHECKLIST.md` H26; `SEO-V2.md`; the runbook log |

## 2. What each owner did

### 2.1 Holds lifted (no project held back)
- **Removed every live-only hold:** the `HELD_PROJECTS` filters in `src/content/projects.ts`, `src/lib/work-slides.ts` and `src/lib/gates.ts`; the `HELD` stores in `src/content/showcase/ecommerce.ts`; the live-only swap in `src/app/services/_components/looks.ts`; the `hold` field and live filter in `src/content/ai-videos.ts`.
- **What the live site gains:** `/work/furnixr-ecommerce` (indexable, in the sitemap and `llms.txt`), Furnixr's tiles, sliders, industry proof and its two store rows ("Visit store"), and the lounge-chair film on `/ai-videos` (15 films, "Show all 15 films") and on the home page's "Made with AI" teaser and AI video tile, uncredited because no brand is on screen.
- **Still review-only, by design:** concept projects and concept stores, sample quotes, placeholder openings, unconfirmed perks, the draft `/about` history and unconfirmed project years. None of these is real work.
- `scripts/agent-tools/cutover-check.sh` now checks the opposite of the old holds: Furnixr's page answers 200, is indexable, sits in the sitemaps and `llms.txt` names it, and the film is on `/ai-videos`.

### 2.2 Captures: DiYES blurred, Furnixr's capture, Retina 2x
- **DiYES** is re-captured with every photo and film frame blurred in the browser before the shot (57 pictures on desktop, 54 on the phone); the logos and the transport map stay sharp. A check before the shot stops the run and writes nothing if any picture is still sharp. The unblurred first capture stays withdrawn.
- **Furnixr's** capture runs on the live build; it still leaves out the store's reviews, ratings and "Only 1 left" badges.
- **Retina:** all 10 sites have a 1920 px desktop file beside the 1200 px one. Frames wider than 600 CSS px on 2x screens load it (the case-study heroes and the `/work` living site); 1x screens and smaller frames load exactly what they did before.
- **Privacy fixes found on the way:** the Yesjay capture dropped a client testimonial (giver's name and photo); the Clarix enquiry form's example phone number and email are emptied; xale.in was redesigned after 30 Sep, so it was re-captured.

### 2.3 One projects number
- **26 "Portfolio projects"** on every page of both builds: every real project in the `/work` grid (23 with their own page, plus Bosq, Clarix and Xale, whose tiles open their case studies). It is derived in `src/content/stats.ts`, and the SEO lint fails the build if any page, meta tag, JSON-LD block or `llms.txt` prints another number. Before: the live build said 22 on home and `/about` and 25 on `/work`.
- **"Brands partnered" 29 → 30**, because Furnixr counts again.

### 2.4 Mega-menu preview edges
- Wide pieces used to sit on navy bands. Now the band above takes the picture's top edge colour and the band below its bottom one, sampled once at build time (`scripts/agent-tools/nav-preview-colors.mjs`, 70 colours) and served with the menu data, so the browser computes nothing.

### 2.5 Home page shorter on phones
- On phones the showreel is the third tab of the video block ("Showreel · Reels · AI films", opening on Reels). Nothing was removed; tablets and desktops are unchanged (page height identical at 768 and 1440 px).

### 2.6 Speed: `/work` and the case studies
- **`CvDefer`:** on a phone's first load, blocks below the first screens wait to lay out and load images until they come near the screen, and are released one per frame from the first touch, click, wheel or scroll (a link click, key press, back/forward step or print releases all at once). Reloads, history restores, #fragment and in-site visits never defer.
- `/work` tiles draw their still covers themselves, so `/work` ships 262.6 KB gz of first-load JavaScript instead of 267.3.

### 2.7 The verifier
- Applied the ten cross-owner patches: `gates.ts` (indexing no longer reads the capture manifest), the home lounge-chair teaser, both `work-slides.test` patches, the 2x file in `work-slides.ts`, the variant skip for 2x files, the counts consumers (`HomeIntro`, `WorkRail`, `OwnNumbers`) and the `real.ts` comment, `perf.ts` (no deferral on #fragment, reload and back/forward loads), and the blog cover and Rise CSS patch.
- Rewrote four stale hold comments and brought PENDING, the final audit, SEO-V2, SEO-BUILD-STATUS, FOUNDER-CHECKLIST and MOBILE-DESIGN-PLAN up to date.
- Checked both builds, all 157 routes on Chromium 390, Chromium 1440 and WebKit 393 (471 loads, 0 harness errors, max CLS 0.0069), the menu, the living captures on Retina, the DiYES frames, and Lighthouse on the LIVE build.

## 3. Before and after

**Counts (LIVE build)**

| | 1 Oct gate (push 4) | Now |
|---|---|---|
| Projects number | 22 on home and `/about`, 25 on `/work` | 26 everywhere, "Portfolio projects" |
| Brands partnered | 29 | 30 |
| LIVE pages / sitemap URLs | 122 / 112 | 123 / 113 |

**Home length on phones** (screens at 390 px, measured by the home owner; the verifier re-measured 14.06 and 14.44)

| Build | Before | After |
|---|---|---|
| LIVE (marketlube.in) | 15.11 | 14.06 |
| REVIEW (also shows the sample quotes) | 15.48 | 14.44 |

Target 14.5. At 360 px: LIVE 16.58 → 15.47; at 430 px: 13.80 → 12.79.

**Lighthouse mobile, LIVE build, median of 3** (before: the speed owner's base build of `e449888`; after: the verifier's runs on the final tree, 22:56 to 23:01)

| Route | LCP before → after | Score | Phase A |
|---|---|---|---|
| `/services/branding` (budget 3598 ms) | 3547 → 3546 ms, passes | 90 | 3530 |
| `/work` | 3475 → 3317 ms | 91 → 92 | 3310 |
| `/case-studies/xale` | 3925 → 3772 ms | 88 → 89 | 3600 |
| `/case-studies/vona-school-of-design` | 4072 → 3845 ms | 86 → 88 | none |
| `/` | 4076 → 4005 ms | 85 | 4100 |

CLS 0 on every run.

**Render-blocking CSS, KB gz** (this gate's LIVE build): blog post 48.1 → 40.5; `/blog` and `/industries/education` 48.1 → 40.0; other routes at most +0.4 (`/work` 40.0, case and project pages 44.7, home and `/ai-videos` 48.0, `/contact` 41.0); service pillars unchanged at 52.8 in 5 files.

**First-load JavaScript, KB gz** (this gate's LIVE build, `SEO-BUILD-STATUS.md` §5 method): 246.5 (`/blog`) to 277.9 (home); `/work` 262.7, case studies 260.4, service pillar 259.6, blog post 248.7. Every route type is 30 to 45 KB under its §5 ceiling.

**Captures:** 1x files 5.28 MB (9 sites) → 5.83 MB (10 sites, DiYES back); 2x files 5.09 MB (298 to 775 KB each); 10.92 MB in all, under the capture tool's 14 MB budget. 1x screens and frames up to 600 CSS px load the same files as before, plus DiYES's, which is back.

**Mega menu:** colour difference between each band and the picture edge beside it (CIEDE2000; about 1 is just visible): median 47.3 → 0.4, 19 of 24 edges at 5 or under. Speed unchanged on `/contact` (hover highlight 0.3 ms, preview swap 16.4 ms, open 298.1 → 298.7 ms, close 216.1 → 214.0 ms); header JS +50 B gz.

## 4. Gate checks (1 Oct, 23:05 to 23:32)

**Gate 1:** `node scripts/validate-posts.mjs` exit 0 (24 posts); `node scripts/check-dashes.mjs` exit 0, "405 files, no em dash or spaced en dash in copy"; `tsc --noEmit` through the heavy slot: 0 errors in `src`, only `.next/types/validator.ts(80)` and `(125)` for `blog/cover-lab` and `dev/industry-art`, dev pages deleted on 29 Sep. Extra: `work-slides.test` (review 20 pass, 1 skipped; live 21 of 21), `lead.test` 12 of 12, `nav-preview-colors.mjs --check` (152 slides, 70 shown whole, all coloured). The tree: `git status` showed only the verifier's two doc edits; all 92 files changed since `e449888` map to an owner's report or an applied patch; `public/work/scroll` holds 31 files and the capture manifest names exactly those 31; no stray `.orig` or `.rej` files.

**Gate 2:** `SEO-BUILD-STATUS.md` §6 snapshots `fugate1-live` and `fugate1-review` of HEAD `affa0c4`, built one at a time through the heavy slot behind the memory guard.
- LIVE (`VERCEL_ENV=production`): exit 0, "seo-lint: 123 pages, 113 sitemap URLs, mode LIVE (marketlube.in) · geo pages indexed: 3/12 · projects: 26 (data 26, site.ts 26, /work grid 26); printed 10 times on 4 pages and files · client brands shown: 30 · all checks passed".
- REVIEW (`NOINDEX=1`): exit 0; the lint reports "156 pages, 113 sitemap URLs, mode REVIEW", "projects: 26 (data 26, site.ts 26, /work grid 26)", "client brands shown: 30" and "all checks passed" (placeholder checks run only in LIVE builds).
- **LIVE against REVIEW, file by file:**
  - The REVIEW build has 33 more pages, exactly the 33 concept project slugs; the LIVE build has no page REVIEW lacks.
  - The 8 sitemap files, `llms.txt`, `robots.txt`, the web manifest and the menu data (`/nav-previews.json`) are byte-identical.
  - On every shared page, every real `/work` link, case-study link, AI film, living capture and store picture that REVIEW shows is also on LIVE.
  - LIVE shows more real work on 17 `/work` pages: their "More work" rows hold real projects on LIVE where REVIEW puts concepts. That is why `/work/healthy-sugar-company-ecommerce` names Furnixr 27 times on LIVE and 6 on REVIEW (Proteinuts' store and Furnixr on LIVE; the concepts Pepperleaf and Coconut Grove on REVIEW).
  - The film is on `/` and `/ai-videos` in both builds with the same counts.
- **Standing rules on the LIVE output (127 HTML files):**
  - ZAJEL is `index, follow` with its canonical on marketlube.in, in the sitemap and `llms.txt`, and linked from 13 pages; its preview URL appears 0 times in `.next/server`, `.next/static` and `public`.
  - Furnixr's page is `index, follow` with its canonical on marketlube.in, in the sitemap, named in `llms.txt` ("Furnixr on Shopify"), mentioned on 118 pages, and the e-commerce page links its store.
  - 0 em dashes or spaced en dashes in visible text, 0 unit shorthands, 0 sample quotes, placeholder openings, unconfirmed perks or draft history rows, 0 links to concept projects.
  - Emails: only `hello@marketlube.in` (and the form's `you@company.com` example). Phone numbers: only Marketlube's own.
  - ReelsBuddy: 0 mentions on the VONA, Skymark and TasHeel studies.
  - "Studio": 40 contexts, all other senses (photo studios, studio sets, price tiers, Reelsbuddy Studios' own name, VONA's founders' firms, Looker Studio, fitness studios); none calls Marketlube a studio.
  - Counts: home, `/about`, `/work` and `llms.txt` read 26 portfolio projects and 30 brands partnered.
  - 12 noindex pages, all gated or utility: 4 industries, 3 markets, app development, the Welt proposal, two dev pages and the 404 shell.
- **LIVE served** (`next start` on :3340, as marketlube.in): no `X-Robots-Tag` on marketlube.in and "noindex, nofollow" on the `vercel.app` host; `www` 308 to the apex; `/`, Furnixr, ZAJEL and `/ai-videos` 200; a concept page and `/dev/wall` 404; the old Evergreen, portal and `/blog/page/1` URLs 308; `robots.txt` disallows only `/api/` and `/admin`. The cutover check's two new tests pass against it (Furnixr 200, indexable, in the sitemaps and `llms.txt`; the film on `/ai-videos`).

**Gate 3:** the REVIEW snapshot served by `next start` on :3341 (`X-Robots-Tag: noindex, nofollow`).
- **Route list:** derived from the REVIEW build itself: its 113 sitemap URLs plus every other prerendered page except error shells and dev pages (`/blog/page/2`, the 33 concepts, 4 gated industries, 3 gated markets, app development and the Welt proposal), plus a 404 probe: 157 routes. Furnixr's page is now a sitemap URL, so the review-only list is 42, not 43.
- **Crawl** (harness run `fugate1-review-crawl`, Chromium at 360 px (Galaxy S24) and 1440 px, two shards through the two heavy slots): 314 loads in 12 minutes, 0 harness errors. 312 answered 200 and the 404 probe answered 404 at both widths. 0 console or page errors, 0 horizontal overflow (at rest or mid-scroll), 0 failed requests, 0 fonts missing, max CLS 0.0066.
- **The only two flags, both known and not gate criteria:** the 20 px "Tell us a little more" label on `/contact` at 360, and on the gated Qatar page at 360 the "Blaze Electromechanical, Doha" caption, which runs 3 px into its tile's padding in an off-screen rail tile (the same finding as the 1 Oct gate).
- **DiYES, the files:** `diyes-desktop-2x.webp` (1920 × 9621) in nine full-size tiles, `diyes-mobile.webp` in five, and `diyes-desktop.webp` as an overview. The hero, the three avatars, the four "why parents choose us" portraits, the campus film, the five programme pupils, the three gallery photos and the closing banner are all blurred past recognition; only text, logos and the transport map are sharp.
- **DiYES, on the page:** `/case-studies/diyes` at 1440 px (1x) and 360 px (2x, touch). Both frames load the build's resized copies of the blurred files (`/_img/1080/` and `/_img/828/` for the desktop capture, `/_img/480/` for the phone one). Each frame was filmed as it scrolled: 13 shots per frame per width, 52 in all. No face is recognisable in any of them, and the page has 0 errors.
- **Also checked:** `public/_img` is build output only (no file of it is in git), and push 3's old deployment URL, which still holds the withdrawn unblurred capture, sends visitors to the Vercel login.
- **Other new captures, looked at for the 30 Sep privacy edits:** ReelsBuddy has no testimonials, "why us" band, "#1" pill or "1000+" line, and the reels' text labels are hidden. Yesjay has no testimonial, Skymark no visa posters, Clarix's form has no example phone or email, ZAJEL's shows no address bar, and Furnixr's shows no ratings, reviews or stock badges.

## 5. Left, with the reason

| Item | Why it stays |
|---|---|
| Case-study lab LCP is still above Phase A (Xale 3772 ms against 3600) | The speed owner traced what is left to the JavaScript every route loads first (about 212 KB gz shared) and the hero's phone image, which sits inside the first screens; the budget gate (`/services/branding`, 3546 against 3598 ms) passes |
| Service pages load 5 render-blocking CSS files (52.8 KB gz) | Not started; it is the next CSS lever in final-audit §5.3. Service pages use home and case-study sections, so they load those sections' CSS too (`SEO-BUILD-STATUS.md` §5) |
| `/work` hero intro line fades in from opacity 0 | Optional (speed owner): the transform-only `hero-lift` would stop a late repaint from becoming the LCP; it is a small visual change in the counts owner's `WorkHero.tsx` |
| The `/work` living-site frame is 966 px wide at 1440 and 1512, 1089 px at 1728, against the 940 it declares | At 1728 px the 1920 px file is stretched about 13% and still looks sharp; correcting the declared width would change which file 1x screens get |
| `/contact`: the "Tell us a little more" label is a 20 px tap target | The message box right under it is the real target (accepted 1 Oct) |
| Bosq case study: WebKit logs console errors | They come from the test browser's own video-control icons, not the site |
| 2 `tsc` errors in the dev server's generated `.next/types/validator.ts` (28 Sep) | They point at two dev pages deleted on 29 Sep. Deleting that one file clears both; it sits in the dev server's folder, which only the lead touches |
| The capture manifest keeps an empty `hold` switch (`visibleSiteCaptures`) | No site uses it ("None today"); removing it would make "no project is held back" structural. Optional, for the captures owner |
| For the founder, notes only | Furnixr's product stills show the store's own "Only 1 left" badge, and the lounge-chair film's export has the "SIMLY ICONIC" typo with no AI tools credited (PENDING #18); both are shown because he chose to show every project. The ReelsBuddy capture keeps the "Catalyst" mark burned into one sample reel's frame, as in push 4 (its text labels are hidden; Catalyst is not a client we credit). Xale's customer row in its new capture matches the founder's own list (B19, B23) |

## 6. Where the evidence lives

Scratchpad (`/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad`, wiped on a Mac restart):
- This gate: `followups/gate-1/` (progress log, `compare.json`, `held-check.json`, `rules-live.json`, `served-live.txt`, `js-budget-live.txt`, `css-live.txt`, `eye/`), harness run `audit/runs/fugate1-review-crawl`.
- The owners and the verifier: `followups/holds`, `captures`, `counts`, `menu`, `home`, `speed` and `verify` (each with its `progress.md`); harness runs `audit/runs/verify-review`, `verify-live-home` and the owners' runs.

In the repo: `docs/PENDING-FROM-FOUNDER.md` ("Decided 1 Oct 2026" and the lifted defaults), `docs/FOUNDER-CHECKLIST.md` H26, `docs/progress/final-audit-30sep.md` §5.3 and §6, `docs/SEO-V2.md`, `docs/OVERNIGHT-RUNBOOK.md` (log).
