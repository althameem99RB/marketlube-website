# Open proposals: where everything stands (11 Oct 2026)

**What this file is:** one page on the three open proposals on marketlube.in (Odanta, Tailora and Lintora). It covers what is built, which branch holds it, what is still pending and the next steps in order.

It was written at the end of the cloud session that finished Lintora, and brought up to date late on 11 Oct 2026 by Lintora's independent review, after the three proposals went live. The review's final check ended at about 1:00 am on 12 Oct 2026; sections 4.3 and 5.1 hold its results. Sections 1, 2, 5, 6 and 7 are the current state; sections 3 and 4 keep the build's own account. For depth, read these:

| File | What it holds |
|---|---|
| `docs/HANDOFF-PROPOSALS.md` | How open proposals work, each proposal's state, the merge steps |
| `docs/research/construction-2026-10-11/BUILD-REPORT.md` | Lintora's build report |
| `docs/research/construction-2026-10-11/plan.md` | Lintora's plan and the founder's decisions |
| `docs/research/pets-2026-10-11/BUILD-REPORT.md` | Tailora's build report |
| `docs/research/dental-2026-10-11/build-manifest.md` | Odanta's manifest and release steps |

---

## 1. In one minute

- **The three open proposals are live on marketlube.in** since 11 Oct 2026, 7:35 pm IST (deploy `885917d`): Odanta, Tailora and Lintora, on top of push 24b. Odanta's review fixes went live at 9:57 pm (`5459764`), and its narrated tour at 12:12 am on 12 Oct 2026 (`172f013`, the live tip now).
- **Lintora had its independent review on the evening of 11 Oct 2026.** Its fixes are on the Mac, on the local branch `review/lintora` (the worktree `.claude/worktrees/lintora`). They are **not pushed, not merged and not live yet**. The branch builds clean, alone and merged with `redesign/midnight` (checked at about 1:00 am on 12 Oct 2026, section 5.1). Section 7 says how to land them.
- **The live branch on the Mac is `redesign/midnight`.** All further work merges into it. Every deploy goes out through `scripts/agent-tools/deploy-git.sh`.
- **Never merge a cloud branch into `main`.** The four GitHub branches in section 2 were cut from a tree older than push 24b. A merge would quietly undo most of push 24b.
- **Still open:** your decisions (6.1), the three films, the held posts, and Tailora's own review.

---

## 2. The branches

### 2.1 On the Mac

| Branch | What it holds |
|---|---|
| `redesign/midnight` | The live tree, plus the runbook and the tracker. **Everything merges here.** |
| `review/lintora` | Lintora's review fixes, on top of `8c08092`. A trial merge into `redesign/midnight` (`c1f5a3d`) on 12 Oct 2026 was clean (no conflict) and changed only Lintora's files, the hub's list and one line group of `OpenSections.tsx` |
| `feat/dental`, `release/proposals-live` | Odanta's work and the release branch. Both are already inside `redesign/midnight` |

### 2.2 On GitHub (`althameem99RB/marketlube-website`)

| Branch | Tip | What it holds | Vercel |
|---|---|---|---|
| `main` | `172f013` | **The live site** (read from GitHub on 12 Oct 2026; `5459764` when the review began). Each deploy is one snapshot commit made by `deploy-git.sh` | Builds on every push |
| `odanta-base` | `58b86f9` | An old snapshot of Odanta | **Not built by Vercel** (0 ms, no log): it did not fail. The likely reason is the commit's author, the Mac's own git name, which is not linked to the Vercel account (Vercel does not print its reason). The same commit builds cleanly on the Mac |
| `claude/wagly-pet-software` | `2010eb7` | Tailora as the cloud built it. Already in the live tree | Built |
| `claude/construction-erp` | `78391cb` | Lintora, part built | Failed: `sales.module.css` was missing |
| `claude/elegant-cori-gc85vl` | `8c08092` | Lintora as the cloud finished it. Already in the live tree | Built |
| `preview` | `38255db` | Older, not part of this work | |
| `claude/xale-pitchdeck` | `fb9d511` | Seen on GitHub on 12 Oct 2026. Not part of this work, and not looked at by this review | Not checked |

### 2.3 Never merge these four into `main`

`odanta-base`, `claude/wagly-pet-software`, `claude/construction-erp` and `claude/elegant-cori-gc85vl` sit on a snapshot taken **before push 24b**. Their work is already live: the release merged it with push 24b on the Mac.

- A trial merge of `claude/elegant-cori-gc85vl` into today's `main` (in a scratch copy, 11 Oct 2026) showed only 3 conflicts, all in documents. But the merged tree changed 74 files and deleted 2. Of those, 68 went back to their content from before push 24b: the header, the footer, the FAQ fold, the services pages, `gates.ts`, `held-links.ts` and more.
- So a merge would look safe and would roll the live site back.
- **Your call:** delete these four branches on GitHub, or keep them as a record. A new cloud session should start from `main`.

### 2.4 Why Vercel showed failed builds on 11 Oct 2026

Twelve preview builds failed between 2:24 pm and 5:57 pm. All were half-finished checkpoints pushed without a build on the Mac first. All are fixed in the live tree. There were five causes:

1. **Held posts linked to routes that did not exist yet** (`7093b72`): `validate-posts` stopped the build.
2. **seo-lint failures** (`402412c`, `2965294`, `5b4e860`, `fb921ef`, `0ead582`): no keyword row for the new posts, competitor prices in a post, and the proposal list not matching the registry.
3. **A missing module**, `ConstructionScreensPrint` (`2770289`).
4. **A missing stylesheet**, `sales.module.css` (`78391cb`, `bbb81cb`, `c791212`, `ea78615`). The type check cannot see this: a missing `.module.css` passes `tsc`. Only `next build` catches it.
5. **A missing name**, `GRN0609_PHOTOS` (`dbf154e`).

No build ran out of memory. To keep this from happening again:

- Before any push to a branch Vercel builds, run the full `npm run build` in a clean copy of the commit (`git archive <commit>`), not only the type check.
- Deploy only with `scripts/agent-tools/deploy-git.sh`. It makes one commit in your name, which Vercel builds. A plain `git push` of the Mac's own commits may not be built at all (see `odanta-base`).
- After a deploy, check with `vercel ls` that a build ran and is Ready.
- Vercel builds on Node 24. The Mac runs Node 22.15.1, and the repo pins no version. Both pass today.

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
  - 16 interactive sample screens, the viewer, 8 print sheets of two screens each, and the hero.
  - A 16-scene tour stage (75.36 s).
  - A 27-page PDF (30 pages before the review's print fixes).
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

### 4.3 The independent review (11 Oct 2026, evening, on the Mac)

Reviewers checked the screens at 390, 768 and 1440 wide, the page, the PDF, the tour, the words and facts, the code and the branches. Fixers then worked on the local branch `review/lintora`. Each fix is in its git log.

- **The 16 screens:** nothing clipped or jumping; sheets and pop-ups in view on a phone; toasts that go by themselves; touch and keyboard on the boards; the Calendar and Gantt views of every board filled.
- **Links between screens:** a link from Today or Ask Lintora now opens the row it names (for example "Frame and slabs" opens Accounts on project cost).
- **The sample data:** one story for the cement delivery on the site report and on procurement; one set of times for the short delivery's photos; the Malayalam wage slip; the lead's follow-up on day 7 after the first quote.
- **Print and the PDF:** avatars and camera pictures now print right (the sheets pointed at hidden picture definitions); the cover card sits inside its panel; the price panel fits one page; the screens print larger; no grey bars between cards. The PDF was reprinted on the Mac with Chrome.
- **The page:** the sample screens no longer add headings to the page's outline; the empty "More" column is gone from the country table; the hub's list no longer prints each product's name twice.
- **The tour:** the two chips no longer hide a zoomed screen's words; the client's phone stays whole in the frame; the time-lapse shows as playing.
- **Facts:** Oman's e-invoicing dates were out of date and are corrected (1 April and 1 October 2027). Three facts in the held posts were corrected.
- **Tests:** the kit test now reads the screen files themselves, the tour's clock and the page's sample day.

**The final check** (it ended at about 1:00 am on 12 Oct 2026) looked at everything again with the fixes in: each of the 16 screens at the three widths, the page, the hero, 32 frames of the tour and every page of the PDF. The fixers' own measurements were run again and still hold. It found five small leftovers and fixed them:

- **The PDF's bookmarks:** six screen titles ("Labour", "Work done", "Backhoe loader" and three more) were still listed under "Sample screens". They were heading tags in the screens' own files. They are plain paragraphs now, and the test covers all eight screen files.
- **Client portal:** the timeline's line cut into each dot, so on a phone the dots looked like ovals.
- **Team boards:** a done card's photo count was larger than its card number. It reads "3 photos".
- **Automations:** "Hindi and English and Malayalam" now reads "Hindi, English and Malayalam".
- **Snags plan:** a pin touched the word "Kitchen".

The PDF was then printed once more (27 pages, 3.2 MB). The full account, with what is known and left as it is, is in `docs/research/construction-2026-10-11/BUILD-REPORT.md` §7.

---

## 5. Checks

### 5.1 On `review/lintora`, alone and merged with `redesign/midnight` (the review's final check, 12 Oct 2026, about 1:00 am)

Each run used a clean copy of the commit (`git archive`), on the Mac (Node 22.15.1). The merged tree is `redesign/midnight` at `c1f5a3d` with `review/lintora` at `0343060`: it is the tree that ships.

| Check | `review/lintora` alone | Merged with `redesign/midnight` |
|---|---|---|
| `npm ci --dry-run` | the lockfile and `package.json` agree | same files |
| `node scripts/validate-posts.mjs` | pass (14 posts held at 2099-01-01: 10 construction, 4 pets) | pass |
| `node scripts/check-dashes.mjs` | pass, 715 files | pass, 717 files |
| `npx tsc --noEmit -p .` | pass, no errors | pass, no errors |
| `npm test` | 261 pass, 0 fail, 1 skipped | 262 pass, 0 fail, 1 skipped (the skip was already there). The kit test went from 23 cases to 30 |
| `VERCEL_ENV=production npm run build` | pass, ends "seo-lint: all checks passed" | pass, ends "seo-lint: all checks passed" |
| `VERCEL_ENV=preview npm run build` | pass (on `f1a19ad`, the same tree but for the PDF file) | not run |

`npm ci` itself was not run: the copies used the worktree's own `node_modules`, and the dry run shows the lockfile is in step.

The seo-lint lines that matter here (the merged tree):
- **HTML size:** Lintora's page is 930 KB (932 before the review). The warning starts at 1,000 KB.
- **Proposal family:** Lintora overlaps Tailora 8.4% and Odanta 5.7% (the limit is 20%).
- **Price consistency:** 42 pages and posts checked against 45 prices, all consistent.

Also checked in Chrome on the Mac:
- **The page** at 390, 768 and 1440 wide: no sideways scroll, no console error, one H1, the planned 21 H2s. As served by the production build: title 54 characters, description 154, indexable, canonical on marketlube.in.
- **The screens:** all 16 at the three widths; every cross-screen link (13 of 13 open the row they name); every camera box of the tour equals its place on the page.
- **The tour:** 16 scenes at 1280 by 720, "Sample data" on every frame.
- **The PDF,** reprinted from the merged tree's production build: 27 pages, 3.2 MB, 28 links (23 to marketlube.in), 92 bookmarks, every page looked at as Apple's PDF renderer draws it.

### 5.2 On `claude/elegant-cori-gc85vl`, as the cloud session left it (11 Oct 2026)

These results describe the cloud tree, which lacks push 24b. They do not carry over to the live tree.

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
| 2 | **Lintora's name. You decided on 11 Oct 2026 to go live without the search, and without a noindex.** The page is live and indexable under this name. A quick search the same evening found no exact match on the web, in the app stores or in the EU register, but three near names: GLINTORA (USA, software, filed 2023), LINTERA (EU and UK, registered for construction services) and ALYNTORA (Poland, software). The address lintora.com belongs to someone else. IP India, WIPO and the Gulf registers have not been searched. The fallback is Corbely (no register hits). The name lives in one constant, `src/components/proposals/construction/brand.ts` | Your call stands. Do the register search before any paid launch |
| 3 | **AR-19, the morning plan,** sends at 7:30 am, inside the 9:00 pm to 8:00 am quiet hours. The page shows both: it promises quiet hours "on every rule", and its sample day opens with a WhatsApp message at 7:30 am. On the Automations screen the rule's card shows "7:30 am" with the check "Quiet hours" under it | Move it to 8:00 am. Or say that quiet hours cover clients, leads and suppliers, not staff |
| 4 | **CO-03:** marked "Sent Thu 29 Oct" but listed in Today's approvals as waiting to be sent. The page's hero shows both at once: Today lists CO-03 as waiting for the owner, and the client's phone beside it already asks the client to approve it | Keep it as waiting; change the date wording. All three places then follow |
| 5 | **AR-47:** its last run (Tue 27 Oct) depends on the Dubai weekend, which the sample never sets. With a Saturday and Sunday weekend, 3 working days before Sunday 1 November is Wednesday 28 October, not Tuesday 27. Only a Friday and Saturday weekend gives Tuesday | Set a Sat and Sun weekend and make the last run Wed 28 Oct |
| 6 | **Lintora's prices and scope**, PD1 to PD16 and PL1 to PL7 in `plan.md` §11 | As written |
| 7 | **Tailora's decisions,** W1 to W13 in `docs/research/pets-2026-10-11/plan.md` | As written |
| 8 | **Vercel preview builds** for `claude/*` branches: keep, or turn off in Vercel (Ignored Build Step or `git.deploymentEnabled`) | Keep (your call) |

### 6.2 Lintora: work left

1. **Land the review's fixes** (section 7). The page is live without them, and so is the PDF that visitors download: the live one is still the cloud print.
2. **Apply your decisions from 6.1.** For example, the tagline is in `brand.tagline` in `src/content/proposals/construction-erp-software.ts` and in `brand.md` §0. Decisions 3, 4 and 5 are in `data.ts`.
3. **The film (on the Mac):** record the tour with `record=1`, add the voice and music with SafarDesk's pipeline, then add `lintoraTour` to `src/content/films.ts`. That one entry turns on the page's tour section, its VideoObject and its video sitemap entry. The page's HTML is 930 KB; the lint warns above 1,000 KB, so check the "html: heaviest" line when the film section goes in.
4. **Facts still read only as summaries:** Oman's and Bahrain's wage rules, K-RERA's seven days, the TDS section, and Meta's WhatsApp rates (Meta's own pages disagree with each other today; the same rate lines are on Odanta's and Tailora's pages and in several posts). The content file's first comment lists what was read at the source on 11 Oct 2026.
5. **Each held post's "before its day" check** (Wave 7 in `docs/SEO-BLOG-PLAN.md`): read every source in full, replace "we could not open" and "search summary" with the source and the date read, and drop what cannot be confirmed. CN8, on site cameras, needs a lawyer.
6. **Native speakers** for the Malayalam, Hindi and the other scripts. They are marked "translation to be checked".
7. **Reprint the PDF with Chrome** after any change to the page: `node scripts/proposal-pdf.mjs construction-erp-software` against `next start` of a production build of the tree that ships, then look at pages 9 to 16 in Preview.
8. **Small things the review knows and left:** the list is in `docs/research/construction-2026-10-11/BUILD-REPORT.md` §7.4. None blocks a release.

### 6.3 Odanta

- Live, with its review's fixes (`5459764`, 11 Oct 2026, 9:57 pm).
- Its narrated tour went live at 12:12 am on 12 Oct 2026 (`172f013`), as the runbook row on `redesign/midnight` records. Lintora's review did not check Odanta's cutover count again (it showed 37 of 40 before the film).

### 6.4 Tailora

- Live since 7:35 pm with the other two. It was merged on the Mac with push 24b: **do not merge its cloud branch again** (section 2.3).
- Still open: its own independent review (a worktree for it, `.claude/worktrees/tailora` on the branch `review/tailora`, exists since 12 Oct 2026), its film, your decisions W1 to W13, and the before-release list in `docs/HANDOFF-PROPOSALS.md` §3.9.
- Its PDF was printed in the cloud. In Apple's Preview it shows grey bars between cards, as Lintora's did. Reprint it on the Mac with Chrome. Its country table also has an empty "More" column on the live page; Lintora's fix removes that column on Tailora's page too, so reprint after the merge.

---

## 7. Next steps, in order

1. **Land Lintora's review fixes.** On the Mac, in the main folder (branch `redesign/midnight`):

   ```sh
   git merge --no-ff review/lintora
   ```

   Then run the six checks below on the merged tree. Deploy with `CONFIRM_LIVE=1 scripts/agent-tools/deploy-git.sh main HEAD "<message>"`, and check with `vercel ls` that a build ran and is Ready.

   This exact merge was built in a clean copy on 12 Oct 2026 (`redesign/midnight` at `c1f5a3d` with `review/lintora` at `0343060`) and every check passed (section 5.1). If `redesign/midnight` has moved since, the checks run again on the new merge.
2. **Tailora's independent review**, on a branch cut from `redesign/midnight`. Reprint its PDF on the Mac: the cloud print shows grey bars between cards in Preview, as Lintora's did.
3. **Your decisions** (6.1), then the three films.
4. **After each release:** IndexNow for the changed pages. Keep held posts held until you set their real day.

**Never** `git merge` or `git push` a cloud branch into `main` (section 2.3).

**The six checks** (run from the repo root after each merge and before each deploy):

```sh
npm ci
node scripts/validate-posts.mjs
node scripts/check-dashes.mjs
npx tsc --noEmit -p .
npm test
VERCEL_ENV=production npm run build   # must end: seo-lint: all checks passed
```

Run the build in a clean copy of the commit (`git archive <commit> | tar -x -C <folder>`), so a file that exists only on the Mac cannot hide a missing one.

---

## 8. Where Lintora lives

| What | Where |
|---|---|
| Page content | `src/content/proposals/construction-erp-software.ts` |
| Route (page, kit, share card, print sheets) | `src/app/proposals/construction-erp-software/` |
| Screens, data, viewer, print, hero, tour | `src/components/proposals/construction/` (`data.ts` is the one source of every number; `README-kit.md` is the screen contract) |
| Tour stage | `/dev/construction-tour` on the live tree (`view=screens`, `view=print`, `view=hero`, `record=1`); `/dev/proposal-tour?kit=construction` redirects there. On `review/lintora` before the merge it is still `/dev/proposal-tour?kit=construction` |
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
- **Never mention:** accounts.marketlube.in, The Healthy Sugar Company's Shopify rebuild, Panashi, any ZAJEL *.vercel.app address, "Odoo partner", "Zoho partner", or any web address for a product.
- **Shared files:** add beside the existing parts and change nothing of another proposal's.
- **Never:** push to `main`, deploy, or touch DNS or the `next.config` image settings without the founder.
