# Final audit, 30 Sep to 1 Oct 2026: devices, content, speed and Phase B

**Run:** final audit `wf_dda5cdec-bae` (H22, H23, H25), from push 3 (30 Sep 21:15) to this gate (1 Oct 17:17).
**Code audited:** branch `redesign/midnight` at checkpoint `785dde7` (1 Oct 12:46, tree clean). Nothing in `src`, `public` or `scripts` changed after it.
**Founder's ask (30 Sep):** "once everything is done and dusted, think of our phase B, if there is any pending stuff we can do now, and audit everything we done again, in mobile and web, and across all resolutions and newer devices too." Plus H25: "audit contents across pages too, make sure you didnt mess up or got it mixed as well."

---

## 1. Verdict

**Every gate passed.** The code that went live in push 4 at 16:49 (GitHub `main` `a81cff4`, the same site code as `785dde7`) builds clean in both modes with the SEO lint passing; every sitemap URL and review-only page loads at 360 and 1440 px with a 200, no console errors and no horizontal overflow; and the live build keeps every standing rule. What is left is minor and listed with its reason in section 5.3; nothing blocks the cutover, which waits only on the founder items (section 8).

| Gate | Result | Evidence |
|---|---|---|
| 1. Post validator, dash check, TypeScript | ✅ pass | `validate-posts` 24/24 posts; `check-dashes` 401 files clean; `tsc --noEmit` 0 errors in `src` (the only 2 are stale `.next/types/validator.ts` entries for two dev pages that no longer exist) |
| 2. LIVE and REVIEW snapshot builds | ✅ pass | Both `npm run build` exit 0 with "seo-lint: all checks passed": LIVE 122 pages, 112 sitemap URLs, 29 client brands; REVIEW 156 pages, 159 of its 160 HTML files noindex (the other is the error shell) |
| 3. Every sitemap URL plus the review-only pages on the dev server, 360 and 1440 | ✅ pass | 314 pairs (157 routes at 360 and 1440): 298 clean on the dev server, 16 confirmed on the REVIEW production build after dev restarts; all 200 (404 probe 404), 0 console errors, 0 horizontal overflow |
| Live-site rules (extra) | ✅ pass | Scan of the LIVE build's 126 HTML files, section 10 |

## 2. Is all of this on the Vercel link?

**Yes, since 16:49.** On the founder's "go dude" the lead deployed **push 4** (GitHub `main` `a81cff4`, Vercel Ready 16:49). Its site code (`src`, `public`, `scripts`, config) is identical to `785dde7`, the tree this gate built and checked. Checked from outside at 17:03: https://marketlube-redesign.vercel.app is the fresh deploy, still noindex, and its home page carries the newest copy ("A Calicut realtor selling to NRIs"; the old "Builders selling to NRIs" is gone). Before 16:49 the link served Push 4a (the 08:06 snapshot), 113 files behind.

---

## 3. Device matrix (H23)

24 emulated devices in two engines: **Chromium** (the installed Google Chrome 154) and **WebKit** (Playwright's WebKit, the Safari 26 engine). Harness: `scripts/agent-tools/device-audit.mjs` (`--list-devices`).

| Kind | Device | Viewport (CSS px) | DPR | Engine |
|---|---|---|---|---|
| Phone | iPhone SE (2nd/3rd gen) | 375 × 667 | 2 | WebKit |
| Phone | iPhone 15 / 16 / 16 Pro | 393 × 852 | 3 | WebKit |
| Phone | iPhone 15/16 Plus, 15 Pro Max | 430 × 932 | 3 | WebKit |
| Phone | iPhone 16 Pro Max | 440 × 956 | 3 | WebKit |
| Phone | iPhone 15/16, landscape | 852 × 393 | 3 | WebKit |
| Phone | Google Pixel 8 | 412 × 915 | 2.625 | Chromium |
| Phone | Samsung Galaxy S24 | 360 × 780 | 3 | Chromium |
| Phone | Galaxy Z Fold, cover screen | 344 × 882 | 2.625 | Chromium |
| Phone | Chromium phone (the site's reference width) | 390 × 844 | 3 | Chromium |
| Tablet | Galaxy Z Fold, unfolded | 673 × 841 | 2.625 | Chromium |
| Tablet | iPad mini (6th/7th gen) | 744 × 1133 | 2 | WebKit |
| Tablet | iPad Air 11 / iPad 10th gen | 820 × 1180 | 2 | WebKit |
| Tablet | iPad Air 11, landscape | 1180 × 820 | 2 | WebKit |
| Tablet | iPad Pro 11 | 834 × 1194 | 2 | WebKit |
| Tablet | iPad Pro 13 | 1032 × 1376 | 2 | WebKit |
| Laptop | MacBook Air 13 | 1280 × 800 | 2 | WebKit |
| Laptop | Windows laptop | 1366 × 768 | 1 | Chromium |
| Laptop | MacBook Air 13 | 1440 × 900 | 2 | WebKit |
| Laptop | MacBook Pro 14 | 1512 × 982 | 2 | WebKit |
| Laptop | MacBook Pro 16 | 1728 × 1117 | 2 | WebKit |
| Desktop | Chrome desktop | 1440 × 900 | 1 | Chromium |
| Desktop | Full HD | 1920 × 1080 | 1 | Chromium |
| Desktop | QHD | 2560 × 1440 | 1 | Chromium |
| Desktop | Ultrawide | 3440 × 1440 | 1 | Chromium |

Fixers added 320, 640, 768 and 1024 px widths where a problem sat on a breakpoint, and reduced-motion runs (`+rm`). Limits, by design: emulation, not real handsets (no Safari toolbars, notch insets or real touch physics); WebKit has no layout-shift API, so CLS comes from Chromium.

**What every page load checks:** horizontal overflow (also mid-scroll), elements cut by the screen edge, clipped or overlapping text (checked again in view), tap targets under 44 px on touch screens and inputs under 16 px, broken or distorted images, videos that cannot play, console errors and failed requests, layout shift, LCP, in-page anchors hidden under the header, and the web fonts actually loaded.

## 4. Pages × devices covered

**Routes:** 157 in 24 templates: 114 public (the 112 sitemap URLs, `/blog/page/2` and a 404 probe) and 43 review-only (33 concept projects, Furnixr's held project page, 4 gated industries, 3 gated markets, app development and the Welt proposal). Public: home, services hub, 13 service pillars, industries hub, 8 industries, 3 markets, `/work`, 22 projects, case-studies hub, 14 case studies, brand hub, 5 brand studies, `/ai-videos`, blog hub and page 2, 7 categories, 24 posts, 2 person pages, about, careers, contact, editorial policy, 2 legal pages and the 404 page.

| Pass | When | Built from | Page loads | Unique route × device pairs | Coverage |
|---|---|---|---|---|---|
| Device audits A, B, C, D and the speed audit (wave 1) | 30 Sep 21:20 to 1 Oct 04:12 | dev server | 1,637 | 1,313 | 128 routes; every family's template representatives on all 24 devices, its other routes on a smaller core set |
| Fix-round checks (rounds 1 to 4) | 1 Oct 03:20 to 13:44 | dev server and LIVE snapshots | 791 | 474 | every page a fixer touched, on the devices of its problem |
| Re-verify | 1 Oct 07:53 to 10:26 | dev server and a REVIEW snapshot | 1,754 | 1,647 | all 157 routes: the 114 public ones on Chromium 360, 390, 768, 1280, 1440, 1920 and WebKit 393, 430, 820, 1512; the 43 review-only ones on Chromium 390, 768, 1440 and WebKit 393, 820; the full 24-device matrix on 17 template representatives |
| Re-check after round 3 | 1 Oct 11:42 to 12:24 | LIVE and REVIEW snapshots | 532 | 485 | all 157 routes on Chromium 390 and 1440 and WebKit 393; `/ai-videos` on 17 devices (live) and 14 (review); 15 service routes |
| Re-check after round 4 | 1 Oct 13:51 to 16:20 | LIVE and REVIEW snapshots of `785dde7` | 507 | 456 | all 157 routes on WebKit 393 and Chromium 390, and 136 on Chromium 1440 before its lanes were stopped (about 16:20); leftover pages on the LIVE build. Every page that loaded answered 200; the only flags were 4 load timeouts and Bosq's known WebKit video-control console notes |
| This gate | 1 Oct 16:21 to 17:17 | dev server (16 pairs confirmed on the REVIEW snapshot after dev restarts) | 462 | 314 | all 157 routes on Chromium 360 and 1440 |

**In total:** 5,683 page loads in the audit, the fixes, the re-verify, the two re-checks and this gate, covering 2,387 unique route and device pairs: all 157 routes, on the 24 devices plus the extra widths and reduced-motion runs.

---

## 5. Problems: found, fixed, left

### 5.1 Found (wave 1, 30 Sep 21:20 to 1 Oct 04:12)

| Audit | Problems | Blocker | Major | Minor |
|---|---|---|---|---|
| Content, page by page (every route's text, headings, captions, alt text, JSON-LD, `llms.txt`) | 41 | 2 | 6 | 33 |
| Content, client by client (29 named clients plus Xale and ReelsBuddy) | 33 | 1 | 8 | 24 |
| Devices A: home, services, industries, markets | 29 | 0 | 6 | 23 |
| Devices B: work, case studies, brand studies, `/ai-videos` | 24 | 0 | 7 | 17 |
| Devices C: blog, people, legal, about, careers, contact, 404 | 21 | 0 | 4 | 17 |
| Devices D: header, menu, footer, sliders, closing card, motion | 19 | 0 | 6 | 13 |
| Speed (Lighthouse, bundles, CSS, prefetch) | 19 | 0 | 10 | 9 |
| **Total** | **186** | **3** | **47** | **136** |

The two content audits overlap (the same problem seen from a page and from a client), so a problem fixed once closes both rows.

### 5.2 Fixed

| Round | Problems | Outcome |
|---|---|---|
| Round 1 (1 Oct 02:51 to 04:58), six fixers by file owner | 124 (content 74, devices A 29, devices C 21) | All handled: fixed in place, or a default applied and recorded in `PENDING-FROM-FOUNDER.md`, or re-measured and found not to be a problem (for example the DiYES FAQ count, 34, which was right). Cross-area patches applied by the lead or the re-verify |
| Round 2 (1 Oct 04:59 to 08:12) | 62 (devices B 24, devices D 19, speed 19) | All handled except one deferral (the 94 KB merged CSS file, done in round 3) and two partial items now recorded follow-ups (mega-menu preview edge colours; sharp 2x website captures) |
| Re-verify (07:53 to 10:26) | 29 found or carried over | 23 fixed in place (touch targets, a layout shift on `/about`, the Dubai FAQ's visit promise, Qatar's Arabic line, Furnixr held on the live build, the reply promise on industry and market pages, prefetch on intent, and more); 6 left for round 3 |
| Round 3 (10:29 to 12:24) | 6 | 5 fixed: the lounge-chair film held on the live build with full gallery rows at every width; the CSS split (render-blocking CSS per route 51.9 KB gz → 39.6 to 48.1); the build-status doc; service pages under 10.5 phone screens; the audit tool's hang. 1 left: the speed budget |
| Round 4 (12:24 to 13:48) | 1 | Fixed: GSAP and ScrollTrigger load after the first paint, 41 KB gz less JavaScript up front on every route; `/services/branding` LCP 3565 ms against its 3598 ms budget (section 6) |

Every fix was re-checked on the devices where its problem showed (section 4), then by the re-verify and the two re-checks on all 157 routes.

### 5.3 Left, with the reason

| Item | Why it stays |
|---|---|
| `/contact`: the "Tell us a little more" label is a 20 px tap target | The large message box right under it is the real target; accepted by the re-verify |
| Bosq case study: WebKit logs console errors | They come from the test browser's own video-control icons, not the site |
| `/about` at 1920 px and wider: layout shift 0.002 to 0.004 | Far under the 0.1 threshold |
| ~~Home is 15.09 phone screens at 390 px (target 14.5)~~ Done 1 Oct evening: 14.06 at 390 px (live build; review copy 14.44) | The showreel became the first of three phone tabs (Showreel · Reels · AI films, opening on the reels); nothing removed, 768 px and up unchanged |
| Lab LCP on the case-study template is still above Phase A (1 Oct evening: Xale 3772 ms against 3600; VONA 3845 ms). `/work` is back at Phase A (3317 against 3310) | The budget gate is on `/services/branding` (3546 ms against 3598, passes). The speed follow-up lets blocks below the first screens wait on a phone's first load (`CvDefer`), about 150 to 220 ms off both templates, and the blog cover and Rise CSS patch is applied (render-blocking CSS: blog posts 48.1 → 40.5 KB gz, `/industries/education` 48.1 → 40.0, other routes +0.4 at most). What is left is the shared JavaScript every route loads first (about 212 KB gz) and the hero's phone image. Next lever: service pages from 5 to 3 render-blocking CSS files |
| ~~On the live build `/work` says "Real projects 25" while home and `/about` say "Published projects 22"~~ Fixed 1 Oct evening | One number site-wide in both builds: 26 "Portfolio projects" (every real project in the `/work` grid, Furnixr included), derived in `src/content/stats.ts` and checked by the SEO lint on every page |
| ~~DiYES living capture~~ Back 1 Oct evening | Re-captured with every photo and film frame blurred in the browser before the shot (the tool writes nothing if a picture stays sharp). Checked by eye at full size and on the case study at 390 and 1440 px: no child's face is recognisable. The unblurred first capture stays withdrawn |
| ~~Sharp 2x website captures for Retina laptops~~ Done 1 Oct evening | All 10 living captures have a 1920 px desktop file. On 2x screens, frames wider than 600 CSS px load it (the case-study heroes and the `/work` living site, checked in WebKit at 1512 and 1728 px); smaller frames and 1x screens load what they did before |
| ~~Mega-menu preview edge colours~~ Done 1 Oct evening | Each wide piece's bands take its own top and bottom edge colours, sampled at build time (`scripts/agent-tools/nav-preview-colors.mjs`); menu speed unchanged. Checked at 1440 and 1920 px: 25 rows, all 12 wide pieces coloured, median ΔE 0.4 |
| Optional cross-area patches (Willmount related link, Skymark web-development link, unused video key visual art) | Improvements, not errors |
| ~~Furnixr's image entries still ship inside 14 JavaScript files of the live build~~ Moot since 1 Oct 20:04 | The founder lifted every project hold ("dont hold from launch for furnix, no projects need hold back"): Furnixr shows on the live build exactly as on the review copy |
| ~~`scripts/agent-tools/cutover-check.sh` does not check the two 1 Oct holds~~ Moot since 1 Oct 20:04 | The holds are lifted, so the script checks the opposite: `/work/furnixr-ecommerce` answers 200, is indexable, sits in the sitemaps and `llms.txt` names Furnixr, and the lounge-chair film is on `/ai-videos` |
| Dev server: after one of Next's own memory-threshold restarts, every `/work/<slug>` answered 404 (16:20, this gate) | Dev-server state, not the site: the production REVIEW build of the same code serves all of them (all 56 `/work/*` pages answered 200 on WebKit 393 and Chromium 390 and 1440 in the round-4 re-check), and the dev server served them again minutes later. The supervisor's health check watched `/robots.txt` and `/about` only, so it missed this. Done 1 Oct: `scripts/agent-tools/devserver.sh` also watches the dynamic `/work/hiline-website` |

**The two hold checks this gate proposed for `cutover-check.sh` were dropped on 1 Oct evening**: the founder lifted the holds at 20:04, and the script now checks that Furnixr's page and the lounge-chair film are live (both pass on the LIVE snapshot).

**1 Oct evening follow-ups:** what each owner did, the before and after numbers, and their gate (passed 23:32, not deployed yet) are in `docs/progress/followups-1oct.md` (FOUNDER-CHECKLIST H26).

---

## 6. Speed: Lighthouse before and after

Lighthouse mobile (simulated slow 4G, Moto G class CPU), median of 3 runs on LIVE-mode production builds. CLS was 0 on every run.

| Route | Phase A final (29 Sep, `final-perf-after.md`) | Speed audit (1 Oct 02:40, push-3 code) | After round 4 (1 Oct 14:04, LIVE build of `785dde7`) |
|---|---|---|---|
| `/services/branding` (budget 3598 ms) | 3530 ms, score 90 | 3788 ms, 88 | **3565 ms, 90 (pass)** |
| `/` | 4100 ms, 85 | 4468 ms, 83 | 4073 ms, 85 (round 4, 13:43; runs 3475 to 4529 ms, scores 82 to 89). At 14:04 the home page measured 5891 ms (76) because six Cloudinary wall tiles took 4.6 to 4.8 s each over the phone hotspot (Cloudinary answered in 0.3 to 0.4 s again by 16:26). Not re-run in this gate: the Mac went on battery (19%) while the crawl ran, so the round-4 number stands |
| `/blog/whatsapp-crm-guide` | none | 5289 ms, 80 | **3551 ms, 90** (covers served from our own origin) |
| `/work` | 3310 ms, 92 | 3785 ms, 88 | 3470 ms, 91 |
| `/case-studies/xale` | 3600 ms, 90 | 3878 ms, 88 | 3922 ms, 88 |
| `/industries/education` | 3090 ms, 94 | 3927 ms, 87 | not re-measured |
| `/case-studies/vona-school-of-design` | none | 4069 ms, 86 | not re-measured |
| `/contact` | none | 3536 ms, 91 | not re-measured |

**1 Oct evening (follow-ups verified, LIVE build with every follow-up and the blog cover patch, median of 3, CLS 0):** `/services/branding` 3546 ms, 90 (budget 3598, pass); `/` 4005 ms, 85; `/work` 3317 ms, 92; `/case-studies/xale` 3772 ms, 89; `/case-studies/vona-school-of-design` 3845 ms, 88.

**What moved the numbers:**
- **JavaScript up front:** GSAP and ScrollTrigger now load after the first paint, so every route ships about 41 KB gz less before it can paint (home 318.9 → 277.5 KB gz; all route types 246.3 to 277.5 KB gz, 41 to 47 KB under the H22 ceilings in `SEO-BUILD-STATUS.md` §5).
- **CSS:** one 94 KB merged CSS file used to block every route. It is split: render-blocking CSS per route 51.9 KB gz → 39.6 (`/work`, markets, people, careers), 44.3 (case and brand studies, projects) and 48.1 (home, blog, industries, `/ai-videos`); service pages 52.8 and legal pages and `/contact` +2.3 (a new small global file).
- **Prefetch:** links prefetch on hover, touch or focus instead of on sight. One scroll of the home page went from 35 routes and 687 KB to 4 routes and 102 KB on a phone, and from 61 routes and 1,173 KB to 7 routes and 152 KB on a desktop.
- **Blog covers** come from our own origin (Unsplash and Cloudinary covers were the post template's LCP).
- **The services gallery** renders once instead of twice; its first picture loads when the section is a screen away.

---

## 7. Content audit (H25)

### 7.1 Pre-check (30 Sep, before push 3)
Every case study and client mention was checked against the founder's answers and the research notes: 7 errors fixed in 3 files. Its 9 open items are now all closed:

| Open item (30 Sep) | Now |
|---|---|
| VONA's card image was VONA's own website | Our three Meta ad frames on VONA's red, on the hub, the home page and the share card (the hero keeps the captioned capture labelled as VONA's own site) |
| Evergreen titled "Brand Identity" | "Video Production" at `/work/evergreen-video-ads-print`; the old URL 308s (H22) |
| Willmount labelled "Live" | "Delivered", credited "On Instagram"; nothing says the work goes on or ended |
| "23 brands" was below the clients named | Recounted from the site's own data and checked by the SEO lint on every build: 29 (Furnixr on hold) |
| `/work` counters 23 vs 26 | Labelled for what each counts (section 5.3) |
| The home CRM tile led with ZAJEL's customs portal | It shows Xale CRM, ReelsBuddy's CRM and the Branch Accounts CRM |
| `/work/willmount-social` had no "Full story" link; the home wall's Evergreen social tile opened the print page | Both fixed |
| Low-priority notes (Xale's note on VONA, ZAJEL's "day-to-day" IT support) | Fixed: "as reported by our team"; plain "IT support", no hours promised |
| FAQ price ranges | Kept as written and made consistent with the fee model; the founder confirms them (PENDING #11) |

### 7.2 Full audit (30 Sep 21:20 to 22:10): 74 findings

**The 3 blockers, all fixed:**
1. **DiYES living capture showed pupils' faces unblurred.** Withdrawn at 22:20 (manifest row, the two capture files, the three live keys); the blurred stills are back; the capture tool refuses DiYES so a re-run cannot bring it back. Re-verify: all 11 DiYES images viewed, every child's face blurred.
2. **VONA's card showed VONA's own website** (not our work) on four surfaces. Now our Meta ad frames; the "3 Months Guaranteed" frame is out of the share card.
3. **Furnixr's store (hard-coded reviews, 4.7/5 on every product, "Only 1 left" on every card) appeared on live surfaces.** Held on the live build everywhere (project page, tiles, sliders, industry proof, sitemap, `llms.txt`); the review copy keeps it, noindexed. The counts follow from the data: 22 published projects, 29 brands partnered.

**The 14 majors, all fixed** (two of them are blockers 2 and 3 seen from the other audit):
- ReelsBuddy's capture, hero stills and share card no longer show its testimonials (private names), its "why us" figures, the "Kerala's #1" pill, "1000+ brands" or client names on its sample reels.
- VONA's card and share card: our ad frames, without the "3 Months Guaranteed" frame.
- Evergreen's title and categories (video, print, performance; no branding claimed).
- Willmount's "Live" status and credit.
- The home CRM tile and the menu's CRM preview, flagged by both audits (no customs portal shown as a CRM).
- A Willmount reel showing a baby's face, captioned "a father and daughter" under Brand Reels: off every page until it is blurred and the reel is confirmed as ours.
- Furnixr on the home page and the store showcase (blocker 3).
- The packaging description credited Proteinuts with bilingual Gulf packs: now "tubs, labels, snack bags and takeaway packs, as for Proteinuts and Tea Today".
- ReelsBuddy listed as proof for AI video and IT support: those pages now lead with ZAJEL.
- Arabic copy claims (PENDING #22): removed from the home FAQ, `/about`, `/careers` and 11 service, industry and market pages; real bilingual design work (Tea Today) stays.
- The performance-marketing strip held a stock photo and a Proteinuts image: now Luxart's and VONA's real ads.
- App development used websites and a brand mockup as "apps": now the ZAJEL app we designed.

Following the lead's direction that cards show our own work, Hiline's and Big Deals' cards and share images were also changed: Hiline's first website on a laptop and a phone, and the Big Deals feed we made, with its bio claim, address and phone numbers blurred.

The 57 minors (wording, tense, labels, alt text, captions, credits) were fixed in round 1 and confirmed by the re-verify's 86 targeted checks and its scan of 167 fetched pages.

### 7.3 Defaults applied (founder decisions, nothing invented)
The founder said "Dont ask me silly questions" and "keep everything as pendings itself", so where a claim had no source it was softened to what is true or removed, and each default is one line in `docs/PENDING-FROM-FOUNDER.md` under "Defaults applied in the 30 Sep content audit". **40 defaults**, in groups:
- **Clients:** VONA leads (managed in Xale), Willmount (Delivered), Skymark's conclave film ("in our portfolio"), Luxart (past tense), ZAJEL (plain IT support, no branding proof), Hiline and Big Deals cards, Yesjay's closing chapter, Tea Today's country (GCC), Damascas and TBJ (branding only), Skymark's website ("responsive web design"), identity mockups called mockups, Proteinuts ("Online store"), the Willmount reel with a baby.
- **Claims and copy:** Gulf and Arabic claims, Arabic on service, industry and market pages, the Qatar Arabic line, travel to the Gulf, the reply promise, prices and the fee model (PENDING #11), the terms on client material, the blog playbooks intro, industry capsules, market pages, proof leads, the home numbers intro, the home industries line, the short-form video post cover.
- **Live-site holds:** Furnixr (home and store showcase, then the whole live build), the lounge-chair film (home, then the whole live build), sample quotes labelled as samples on the review copy (none on marketlube.in), the DiYES capture, the ReelsBuddy capture.
- **Design and speed:** sharper pictures for two industries, App Development kept in the catalogue (noindex), the closing card's 30-second rest, Retina captures, home length on phones.

---

## 8. Phase B (H22)

**Done (site changes ship with push 4; docs and packs are in the repo):**
- Gap analysis: 24 items doable without the founder (`docs/progress/phaseb-gap.md`), every founder item mapped to its PENDING number.
- Launch packs in `docs/launch/`: lead register Apps Script (#30), GA4 / Clarity / Search Console / Bing guide (#2, #32, #33), Business Profile copy pack, NAP master and citations sheet, review kit, rank tracker (57 queries), scorecard and ledgers, launch posts, IndexNow steps; consent register; UAE adviser questions; the old site's baseline saved before DNS moves.
- Drafts waiting for the author (none published): Wave 1 posts B1 to B5, the October refreshes (A21, A13), and links from 8 posts to the case studies that prove them (`docs/proposals/blog-proof-links.md`).
- Site: JPEG share cards for LinkedIn and WhatsApp (branding hub, 6 brand studies, `/ai-videos`, case studies); VONA's share card and Article image from our ads; the brand count recounted from the site's data and linted (now 29); Evergreen retitled with a 308; the footer links the editorial policy; the `/work` H1 names Marketlube; the IndexNow key file; keyword rows for every proof page; `cutover-check.sh` expects ZAJEL published; `routes.json` lists ZAJEL.
- Checked in this gate's LIVE build: "seo-lint: all checks passed" (section 10).

**Waiting on the founder** (numbers as in `PENDING-FROM-FOUNDER.md`; `SEO-V2.md` §4 has the full table):
- **Blocks the cutover:** the Resend key, lead inbox and sender (#1), the lead register URL (#30), the GA4 and Clarity IDs with 14-month retention (#2, #33), one real test lead, Search Console and Bing access (#32), the `_vercel` TXT record only after push 4 (#3), the uptime monitor (#29), the access inventory and on-call person (#27, #28), and the `www` TTL lowered 24 hours before.
- **Unlocks more pages and proof:** client cities and project years (#5, #23), dated ranking screenshots (#6), the Business Profile (#4), the Maps street format and legal name (#21, #19), written client approvals for the case-study numbers, the byline split (#26), author photos and LinkedIn (#7, #20), consented testimonials (#8), evidence for ₹12Cr+ and 96% (#9), real openings and benefits (#10, #36), price bands (#11), work for the four gated industries (#12), public film IDs (#24), the old client subdomains (#34), a native Arabic reviewer (#22), the lounge-chair film's typo and AI tools credit (#18, notes only: the film is live). Furnixr no longer waits on its store (the founder lifted every project hold on 1 Oct, 20:04).

---

## 9. Tonight's API stalls and how the run recovered

| When (IST) | What happened | How it recovered |
|---|---|---|
| 30 Sep 21:56 to 22:11 | Disk down to 283 MiB (a 24 GB dev cache), then truncated dev-server files: every route 500, then 404 | Cache capped; the supervisor clears generated dev state before every restart |
| 1 Oct 00:03 to 00:13 | One of Next's own memory restarts broke the dev server (every route 500) | Supervisor health check added: three bad answers in a row trigger a fresh restart |
| 01:25 to 02:52 | Device audits B and D were killed about seven times each: model responses stalled 5 to 17 minutes and the runtime killed the silent agents | Their harness data was on disk and two orphaned drivers kept working; re-planned at 02:52 so B and D resumed from disk while the speed audit and round 1 ran |
| 06:20 to 07:53 | The round-2 case-study fixer was killed five times | Its progress log showed all 14 problems fixed and verified; the work was not lost |
| 08:09 to 08:14 | Founder: "make sure you dont fail it anymore" | Every remaining agent runs with up to 3 extra attempts that resume from its progress log; harness runs have fixed names and resume; long jobs run in the background with short polls |
| 11:24 to 11:32 | Every dev route except `/` answered 404 after a Next memory restart | Health check also watches `/about`; fresh restart |
| 13:51 to 14:36 | Re-check r4 did its work (builds, the speed gate, probes, two smoke lanes), was killed at 14:19, and its three retries failed with "Can't reach the API server (ENOTFOUND)": the Mac's internet (a phone hotspot) dropped | Its lanes kept running on disk and finished all 157 routes on WebKit; its log held the speed-gate result |
| 14:36 to 15:49 | Five gate attempts never acted: four got no model reply for 15 to 18 minutes each, one hit ENOTFOUND | This attempt (from 15:49) found no progress log, rebuilt the record from the workflow journal and the scratchpad, and kept every step in `gate-1/progress.md` |
| 16:16 to 17:17 | The dev server ran out of heap twice (16:16, 16:52) and restarted itself for memory every few minutes; after one restart every `/work/<slug>` answered 404 for minutes, later some case studies and industries briefly; at 16:51 the Mac went on battery | This gate crawled the other routes first, then `/work` once the dev server served it again, and re-ran every job that hit a restart; it dropped its optional Lighthouse re-run to save battery (section 10) |

**What kept the work safe:** edits land on disk at once and a checkpoint commits them every 20 minutes; every agent keeps a progress log and a findings file; harness runs resume by name and skip finished jobs; background jobs survive their agent; a memory guard and two heavy slots keep the 8 GB Mac from crashing (it crashed once, at 17:20 on 30 Sep, before the guard).

---

## 10. Gate checks run for this report (1 Oct, from 15:49)

**Gate 1 (16:15 to 16:17):** `node scripts/validate-posts.mjs` exit 0, all 24 posts valid; `node scripts/check-dashes.mjs` exit 0, "401 files, no em dash or spaced en dash in copy"; `tsc --noEmit` (heavy slot) 0 errors in `src`. Its only 2 errors are in the generated `.next/types/validator.ts`, pointing at `src/app/blog/cover-lab` and `src/app/dev/industry-art`, dev pages that no longer exist.

**Gate 2 (16:19 to 16:38):** `SEO-BUILD-STATUS.md` §6 snapshots of the clean tree in `scratchpad/gate1-live` and `gate1-review`, one at a time through the heavy slot behind the memory guard.
- LIVE (`VERCEL_ENV=production`): `npm run build` exit 0 (image variants, post validator, dash check, `next build` with 200 static pages, SEO lint): "seo-lint: 122 pages, 112 sitemap URLs, mode LIVE (marketlube.in) · geo pages indexed: 3/12 · client brands shown: 29 · all checks passed".
- REVIEW (`NOINDEX=1`): exit 0, "seo-lint: 156 pages, 112 sitemap URLs, mode REVIEW · client brands shown: 29 · all checks passed"; 159 of its 160 HTML files carry a noindex robots tag (the other is the error shell). It compiled in 3.8 minutes against 14 seconds for the LIVE build, because the machine was at load 35 to 49 at the time.
- Both builds list the same 112 sitemap URLs, and every one is in the crawl list below.

**Gate 3 (16:21 to 17:17):** the dev server on `:3111` (review mode), harness run `gate-1-dev`, Chromium at 360 px (Galaxy S24) and 1440 px, all 157 routes: the 112 sitemap URLs, `/blog/page/2`, the 404 probe and the 43 review-only pages. **Result: pass.** All 314 route and device pairs are clean: 298 on the dev server itself. 16 pairs kept hitting dev-server restarts (10 answered a passing 404 while the dev route table was broken, 3 timed out or lost the page to a reload, 3 had a response cut off mid-transfer), so they were confirmed on the REVIEW production build of the same code instead (`next start` on `:3292`, run `gate-1-snap`, 50 page loads, all clean): `/case-studies/` tasheel-moral-academy, vona-school-of-design, willmount, xale, yesjay and skymark-education; `/industries/` jewellery, real-estate, restaurants-cafes and retail-ecommerce; `/services/ai-video-production` (all at 360); `/services`, `/work/aurum-lane-jewellers-film`, `/work/fitfuel-nutrition-ecommerce`, `/blog/whatsapp-crm-guide` and `/blog/zoho-crm-vs-custom-crm` (at 1440). Every page answered 200 (312 pairs; the 404 probe answered 404 at both widths), with 0 console errors and 0 horizontal overflow. That took 412 page loads on the dev server and 50 on the snapshot. Not gate criteria, for information: a tap target under 44 px on /contact @galaxy-s24 (the known `/contact` label); a text clip on /digital-marketing-agency-qatar @galaxy-s24 (checked by eye: the Blaze caption on the gated Qatar page runs 3 px into its tile's padding and stays fully legible); other flags: net 3 (failed requests during dev restarts).

The dev server was unstable during the crawl. It ran out of heap at 16:16 and 16:52 and restarted itself for memory every few minutes. After one of those restarts every `/work/<slug>` page answered 404 for several minutes, and later some case studies and industries did too. The production REVIEW build of the same code serves all of them, so this is dev-server state, not the site. The crawl handled it in three steps:
1. It ran the other routes first.
2. It ran `/work` once the dev server served those pages again.
3. It re-ran every job that hit a restart (a wrong status, a timeout or a cut-off response) with a 120-second limit, and only while the dynamic routes answered 200.

**The LIVE build served** (`next start` on `:3293`, as marketlube.in):
- marketlube.in sends no `X-Robots-Tag`, and the `vercel.app` host gets "noindex, nofollow".
- `www` 308s to `https://marketlube.in/…`; `/dev/wall` is 404.
- ZAJEL is 200 and indexable; Furnixr's page is 404; the old Evergreen URL 308s to the new one.
- `robots.txt` disallows only `/api/` and `/admin` and names the sitemap.

**Live-site rules on the LIVE build** (126 prerendered HTML files of `gate1-live`, plus its sitemaps and `llms.txt`):
- ZAJEL: `index, follow`, in `sitemap-case-studies.xml` and `llms.txt`, linked from 13 pages; its preview URL appears 0 times.
- Furnixr: no page, no mention, not in the sitemaps or `llms.txt`. DiYES capture files: 0 references.
- ReelsBuddy: 0 mentions on the VONA, Skymark and TasHeel studies (production credited to Marketlube).
- The lounge-chair film ("SIMLY"): 0. Sample quotes: 0. Concept projects: 0. Em dashes in the rendered text: 0.
- Emails: only `hello@marketlube.in` (and the contact form's `you@company.com` placeholder).
- VONA's hub and home cards: our ad frames (12 references), 0 captures of VONA's site.
- "Studio": 36 mentions, all about others (bridal and fitness studios, studio sets, VONA's founders' firms, ReelsBuddy's own name, Looker Studio); none calls Marketlube a studio.
- Counts from the site's data: 22 published projects, 29 brands partnered, 14 services, since 2022 (home, `/about`, `llms.txt`).
- 12 noindex pages, all gated or utility (4 industries, 3 markets, app development, the Welt proposal, two dev pages, the 404 shell).
- Copy: 0 unit shorthands ("wks", "hrs", "mins" and the like) outside "N min read"; no case study or project page credits production to ReelsBuddy (its only mention outside its own study is Willmount's "Next story" link).
- Privacy: the only phone number is Marketlube's own (+91 90616 63675, in the business details and the WhatsApp links).
- Shipped JavaScript of both builds: 0 traces of the ZAJEL preview URL, the lounge-chair film, the DiYES capture, the concept projects or the sample quotes. Furnixr's picture list is the one exception (section 5.3).
- The REVIEW build keeps what only the review copy should show: the concepts, the labelled sample quotes, Furnixr's page (noindex) and its `llms.txt` line.

## 11. Where the evidence lives

Scratchpad (`/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad`, wiped on a Mac restart):
- This gate: `gate-1/` (progress log, lanes, build logs, `rules-live.json`, `rules-review.json`, `audit-problems.json`), harness runs `audit/runs/gate-1-*`.
- Audits and fixes: `audit/runs/*` (every harness run), `fix/r1-*.md` to `fix/r4-*.md`, `reverify/`, `recheck-r3/`, `recheck-r4/`, `perf/lh/` and `recheck-r4/lh/` (Lighthouse JSON).
- The workflow journal (every audit's problem list and every fixer's report): `~/.claude/projects/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/subagents/workflows/wf_dda5cdec-bae/journal.jsonl`.

In the repo: `docs/PENDING-FROM-FOUNDER.md` (the 40 defaults), `docs/FOUNDER-CHECKLIST.md` (H22, H23, H25), `docs/SEO-V2.md`, `docs/SEO-BUILD-STATUS.md` §5 (JavaScript and CSS), `docs/OVERNIGHT-RUNBOOK.md` (log).
