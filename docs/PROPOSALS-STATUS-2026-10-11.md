# Open proposals: where everything stands (11 Oct 2026)

**What this file is:** one page on the three open proposals on marketlube.in (Odanta, Tailora and Lintora). It covers what is built, which branch holds it, what is still pending and the next steps in order.

It was written at the end of the cloud session that finished Lintora. For depth, read these:

| File | What it holds |
|---|---|
| `docs/HANDOFF-PROPOSALS.md` | How open proposals work, each proposal's state, the merge steps |
| `docs/research/construction-2026-10-11/BUILD-REPORT.md` | Lintora's build report |
| `docs/research/construction-2026-10-11/plan.md` | Lintora's plan and the founder's decisions |
| `docs/research/pets-2026-10-11/BUILD-REPORT.md` | Tailora's build report |
| `docs/research/dental-2026-10-11/build-manifest.md` | Odanta's manifest and release steps |

---

## 1. In one minute

- **Three open proposals are built.** Each is a ready design, scope and price for a kind of business, with interactive sample screens, a tour, print sheets and a PDF.
  - **Odanta:** dental clinics. Its live work is on the founder's Mac.
  - **Tailora:** pet care. Finished.
  - **Lintora:** construction ERP. Finished in this session, apart from an independent visual review and the film.
- **Nothing is merged into `main` and nothing is deployed.** The live site is unchanged.
- **Release order:** Odanta, then Tailora, then Lintora. Each branch is built on top of the one before it.
- **Lintora's branch passes every check,** including the production build ("seo-lint: all checks passed"), and Vercel's preview build of its tip is green.

---

## 2. The branches (GitHub: `althameem99RB/marketlube-website`)

| Branch | Tip | Built on | What it holds | Vercel preview |
|---|---|---|---|---|
| `main` | `7cb0bd5` | | The live site (push 24b, SpiderWorks part 2) | ✅ success |
| `odanta-base` | `58b86f9` | `7cb0bd5` | A snapshot of Odanta from the Mac, "not for production". The live Odanta work is still on the Mac (`feat/dental`, in `.claude/worktrees/dental`) | ❌ failed (known; it is only a snapshot) |
| `claude/wagly-pet-software` | `2010eb7` | `58b86f9` | **Tailora**, finished | ✅ success |
| `claude/construction-erp` | `78391cb` | `2010eb7` | **Lintora**, as the first session left it: part built | ❌ failed: `sales.module.css` was missing (fixed on the next branch) |
| `claude/elegant-cori-gc85vl` | `fa8bba4`, then the commit that adds this file | `78391cb` | **Lintora, finished.** `claude/construction-erp` plus 12 commits from this session | ✅ success |
| `preview` | `38255db` | | Older: "SEO content wave 1 for the founder's approval". Not part of this work | |

**Which Lintora branch to use:** `claude/elegant-cori-gc85vl`. It holds everything from `claude/construction-erp` plus the finish. Either:

- **Merge it directly.** Use it wherever the handoff says `claude/construction-erp`.
- **Or fast-forward the old name first**, so the handoff's commands work as written:

  ```sh
  git fetch origin
  git push origin origin/claude/elegant-cori-gc85vl:claude/construction-erp
  ```

  This is a plain fast-forward with no rewrite: `78391cb` is an ancestor.

**The chain:** `main` → `odanta-base` → `claude/wagly-pet-software` → `claude/construction-erp` → `claude/elegant-cori-gc85vl`.

---

## 3. The three proposals

### 3.1 Odanta: dental clinic software

- **Page:** `/proposals/dental-clinic-management-software`.
- **State:** built on the Mac. Its reviews, fixes and film are being done there; the cloud has only the snapshot (`58b86f9`).
- **Sample day:** Mon 26 Oct 2026, 11:40 am.
- **Details:** `docs/HANDOFF-PROPOSALS.md` §2 and `docs/research/dental-2026-10-11/build-manifest.md` (release steps in §10, item 9).

### 3.2 Tailora: pet care software (the Wagly brief)

- **Page:** `/proposals/pet-care-management-software`.
- **State:** finished. Every check passes. The PDF is 25 pages.
- **The name:** Tailora; the fallback is Faunly. Wagly was already taken.
- **Sample day:** Wed 28 Oct 2026, 11:40 am.
- **Still open:** the film (voice and music on the Mac), the founder's decisions W1 to W13, and the before-release list in `docs/HANDOFF-PROPOSALS.md` §3.9.
- **Details:** `docs/research/pets-2026-10-11/BUILD-REPORT.md`.

### 3.3 Lintora: construction ERP

- **Page:** `/proposals/construction-erp-software`.
- **Who it is for:** contractors, builders and developers, and interior fit-out firms, in India (Kerala first) and the six Gulf states.
- **The name:** Lintora, from "lintel". The fallback is Corbely. **No register search has been done yet.**
- **Prices:**
  - Core from USD 1,500: INR 1,40,000; AED, QAR or SAR 5,500; KWD 450; OMR or BHD 550.
  - Care: INR 3,000 a month (AED 500).
  - The rows print on the proposal page only, not on `/pricing`.
- **What is built:**
  - The research: 380 features and the plan.
  - Ten held posts, dated 2099-01-01.
  - The page.
  - 16 interactive sample screens, the viewer, 16 print sheets and the hero.
  - A 16-scene tour stage (75.36 s).
  - A 30-page PDF.
- **Sample day:** Thu 29 Oct 2026, 10:25 am (8:55 am in Dubai).
- **Details:** `docs/research/construction-2026-10-11/BUILD-REPORT.md`.

---

## 4. What was done, session by session

### 4.1 Earlier sessions (before 11 Oct 2026, evening)

- **Odanta:** built on the Mac; a snapshot was pushed as `odanta-base`.
- **Tailora:** built in a cloud session on `claude/wagly-pet-software`, 8 commits, and finished.
- **Lintora**, built by a cloud session on `claude/construction-erp`:
  - the research (in `docs/research/construction-2026-10-11/`), the name and the logo;
  - ten price rows, ten held posts, the page and the content;
  - the screen kit, `data.ts` and the 16 screens in 8 files;
  - the viewer, the print sheets and the hero;
  - the handoff.

  It paused when credits ran low, before any visual review, the tour, the PDF or a production build.

### 4.2 This session (11 Oct 2026): Lintora finished

Each step is in the git log of `claude/elegant-cori-gc85vl`.

1. **The sample day moved** to Thu 29 Oct 2026, 10:25 am. The old day repeated Tailora's, and Odanta's was two days earlier.
   - Every date, time and "N days" figure was recounted from the new day.
   - A script checked 395 weekday-and-date strings against the real calendar.
2. **`plan.md` §9 build fixes, items 1 to 7:**
   - The portal rate is ₹26 for AED 1, so paid becomes AED 192,000.
   - P-101 uses one base, ₹1,07,10,000.
   - AR-20 and AR-29 run at 8:30 pm.
   - "GCC pack" now reads "Gulf payroll pack".
   - The coverage counts are core 279, add-on 71, later 29, rule 1, total 380.
   - The Arabic price row's scope names statements and letters.
   - `screens.md` carries notes of the changes.
3. **Four held posts** had the old meaning of "the Gulf pack". They now use the one Gulf meaning from `plan.md` §3.
4. **A missing file was found and written.** `sales.module.css` had never been committed, so the Leads and Estimate screens had no styles and every build of `claude/construction-erp` failed. It is written now: 1,591 lines.
5. **A shared Add-on tag** (`AddOn` in `kit.tsx`) now appears on every add-on the screens show.
6. **Audit and polish of the 16 screens:**
   - A read-only audit compared every screen with `screens.md` §3 and found about 460 items: missing content, interactions not built, missing add-on tags, typed figures, clipping.
   - One builder per pair of screens fixed them and polished from screenshots at 390, 768 and 1440 wide.
   - The builders were stopped on a time limit to protect the budget.
7. **The tour:** 16 scenes, 157 beats = 75,360 ms. It runs at `/dev/proposal-tour?kit=construction` and supports `record=1` (`__tourReady`, `__tourSeek`, `__tourDuration`) and `wide=1`. Seeking to the same moment twice gives the same frame, and the page logged no errors.
8. **Cleanup:** the temporary `src/app/dev/cx-*` preview routes are deleted.
9. **Every check passes,** including the production build (section 5).
10. **The PDF:** `public/proposals/construction-erp-software.pdf`, 30 pages, 3.9 MB, printed from the production build. This container has no Chrome, so it was printed with Playwright's bundled Chromium. Reprint it on the Mac with Chrome after any content change.
11. **Docs:** `BUILD-REPORT.md` was written, the top of the handoff's §4 was updated, and this file was added.

**Not done in this session,** to stay inside the budget: a fresh-eyes review and a second fix round on the screens, the tour and the viewer.

---

## 5. Checks on `claude/elegant-cori-gc85vl` (11 Oct 2026)

| Check | Result |
|---|---|
| `npm ci` | ran at the start of the session (`package.json` and the lockfile did not change) |
| `node scripts/validate-posts.mjs` | pass (14 posts held at 2099-01-01: 10 construction, 4 pets) |
| `node scripts/check-dashes.mjs` | pass, 714 files |
| `npx tsc --noEmit -p .` | pass, no errors |
| `npm test` | 254 pass, 0 fail, 1 skipped (the skip was already there) |
| `VERCEL_ENV=production npm run build` | pass, ends "seo-lint: all checks passed" |
| Vercel preview of `fa8bba4` | success |

The seo-lint lines that matter here:
- **HTML size:** Lintora's page is 932 KB. The warning starts at 1,000 KB and the failure at 1,500 KB.
- **Proposal family:** Lintora overlaps Tailora 8.4%, Odanta 5.8% and SafarDesk 0.2% (the limit is 20%). Odanta and Tailora overlap 11.1%.
- **Price consistency:** 42 pages and posts checked against 45 prices, all consistent.

---

## 6. What is pending

### 6.1 Your decisions (founder)

| # | Decision | Default |
|---|---|---|
| 1 | **Lintora's tagline:** "Every site, every rupee, every day." (now on the page) or "Every site, every team, every bill." (the plan's default; it suits Gulf buyers) | The plan's default |
| 2 | **Lintora's name:** clear it before release with a web, app store and register search (IP India, WIPO, the UAE). The fallback is Corbely. The name lives in one constant, `src/components/proposals/construction/brand.ts` | No release until it is cleared |
| 3 | **AR-19, the morning plan,** sends at 7:30 am, inside the 9:00 pm to 8:00 am quiet hours | Move it to 8:00 am |
| 4 | **CO-03:** marked "Sent Thu 29 Oct" but listed in Today's approvals as waiting to be sent | Keep it as waiting; change the date wording |
| 5 | **AR-47:** its last run (Tue 27 Oct) depends on the Dubai weekend, which the sample never sets | Set a Sat and Sun weekend |
| 6 | **Lintora's prices and scope**, PD1 to PD16 and PL1 to PL7 in `plan.md` §11 | As written |
| 7 | **Tailora's decisions,** W1 to W13 in `docs/research/pets-2026-10-11/plan.md` | As written |
| 8 | **Vercel preview builds** for `claude/*` branches: keep, or turn off in Vercel (Ignored Build Step or `git.deploymentEnabled`) | Keep (your call) |

### 6.2 Lintora: work left before release

1. **A visual review of all 16 screens** at 390, 768 and 1440 wide.
   - Where: `/dev/proposal-tour?kit=construction&view=screens`, plus `view=print`, `view=hero`, and the page `/proposals/construction-erp-software`.
   - The builders' pass was cut short and no second pair of eyes has looked yet.
   - Fix anything clipped, overlapping or unfinished, and click through each screen's interactions (the list is in `screens.md` §3).
2. **A look at the tour** at `/dev/proposal-tour?kit=construction`, scene by scene.
3. **Apply your decisions from 6.1.** For example, the tagline is in `brand.tagline` in `src/content/proposals/construction-erp-software.ts` and in `brand.md` §0.
4. **The film (on the Mac):** record the tour with `record=1`, add the voice and music with SafarDesk's pipeline, then add `lintoraTour` to `src/content/films.ts`. That one entry turns on the page's tour section, its VideoObject and its video sitemap entry.
5. **Re-read the outside facts at their sources,** starting with `critic.md` §3: F1 (UAE e-invoicing), F7 (EPF ceiling), F8 (the cess). Page fetches were blocked in the cloud.
6. **Each held post's "before its day" check** (Wave 7 in `docs/SEO-BLOG-PLAN.md`). CN8, on site cameras, needs a lawyer.
7. **Native speakers** for the Malayalam, Hindi and the other scripts. They are marked "translation to be checked".
8. **Reprint the PDF with Chrome** after any change: `node scripts/proposal-pdf.mjs construction-erp-software` against `next start`.

### 6.3 Odanta (on the Mac)

- Finish its reviews, fixes and film on the live branch.
- Release it as `docs/research/dental-2026-10-11/build-manifest.md` §10, item 9 says:
  - the production build;
  - the deploy;
  - `scripts/agent-tools/cutover-check.sh`;
  - IndexNow for the page, `/pricing` and the posts.

### 6.4 Tailora

- Merge it after Odanta: `docs/HANDOFF-PROPOSALS.md` §5.4. Check whether the merge target holds the snapshot `58b86f9`. If it does, merge; if not, cherry-pick `58b86f9..origin/claude/wagly-pet-software`.
- Reprint its PDF from the final build, and work through §3.9.

---

## 7. Next steps, in order

1. **Odanta first,** on the Mac: finish it, run the six checks, release.
2. **Tailora second:** merge as in §6.4, run the six checks, reprint the PDF, release.
3. **Lintora third:**
   1. Do the review of §6.2 items 1 to 3, and push the fixes.
   2. Merge, following `docs/HANDOFF-PROPOSALS.md` §5.5:

      ```sh
      git fetch origin
      git merge-base --is-ancestor 2010eb7 HEAD && echo "has Tailora's commits" || echo "Tailora was cherry-picked"
      # has Tailora's commits:
      git merge --no-ff origin/claude/elegant-cori-gc85vl
      # Tailora was cherry-picked:
      git cherry-pick 2010eb7..origin/claude/elegant-cori-gc85vl
      ```

   3. On conflicts, keep the live Odanta and Tailora lines and add Lintora's parts beside them. The registry test expects four proposals.
   4. Run the six checks (below), reprint the PDF with Chrome, commit it and build again.
   5. Release only once the name is cleared (§6.1, item 2).
4. **After each release:** IndexNow for the new page, the `/proposals` hub and each post on its day. Keep held posts held until you set their real day.

**The six checks** (run from the repo root after each merge and before each deploy):

```sh
npm ci
node scripts/validate-posts.mjs
node scripts/check-dashes.mjs
npx tsc --noEmit -p .
npm test
VERCEL_ENV=production npm run build   # must end: seo-lint: all checks passed
```

---

## 8. Where Lintora lives

| What | Where |
|---|---|
| Page content | `src/content/proposals/construction-erp-software.ts` |
| Route (page, kit, share card, print sheets) | `src/app/proposals/construction-erp-software/` |
| Screens, data, viewer, print, hero, tour | `src/components/proposals/construction/` (`data.ts` is the one source of every number; `README-kit.md` is the screen contract) |
| Tour stage | `/dev/proposal-tour?kit=construction` (`view=screens`, `view=print`, `view=hero`) |
| Prices | `src/content/prices.ts` (the ten `construction-*` rows) |
| Posts (held) | `src/content/blog/construction-*.md`, `ra-bill-retention-contractors.md` |
| Logo files and PDF | `public/proposals/construction-erp-software/`, `public/proposals/construction-erp-software.pdf` |
| Tests | `scripts/construction-kit.test.mjs`, plus Lintora's blocks in `scripts/proposals.test.mjs` and `scripts/it-services.test.mjs` |
| Research and plan | `docs/research/construction-2026-10-11/` |

---

## 9. House rules (every proposal)

- **Language:** very easy English. No em dashes and no spaced en dashes. Marketlube is a "growth partner", never a "studio".
- **Titles:** no "best", "top" or "#1" in a title or heading. Titles at most 60 characters; meta descriptions 140 to 160.
- **Honesty:** no invented clients, figures, testimonials or certifications. Every outside fact is sourced and dated.
- **Samples:** "Sample data" on every screen, sheet and tour frame. Fictional people, shown with initials, phones masked. Add-ons labelled on the screens.
- **Prices:** only through `src/content/prices.ts` ids.
- **Never mention:** accounts.marketlube.in, The Healthy Sugar Company's Shopify rebuild, Panashi, any ZAJEL *.vercel.app address, "Reshma", "Odoo partner", "Zoho partner", or any web address for a product.
- **Shared files:** add beside the existing parts and change nothing of another proposal's.
- **Never:** push to `main`, deploy, or touch DNS or the `next.config` image settings without the founder.
