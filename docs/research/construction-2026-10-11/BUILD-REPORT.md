# Lintora (the construction ERP brief): build report

Written on 11 Oct 2026 by the cloud session that finished the build, on branch `claude/elegant-cori-gc85vl`. That branch is `claude/construction-erp` (tip `78391cb`) plus this session's commits, so `claude/construction-erp` can fast-forward to it. Nothing was merged into `main` or deployed.

## In short

- **The page:** `/proposals/construction-erp-software`, the fourth open proposal, on Odanta's template like Tailora's.
- **Sixteen interactive sample screens**, a viewer, sixteen print sheets, a hero, a 16-scene tour stage (75.36 s), and a 30-page PDF.
- **The production build passes:** `VERCEL_ENV=production npm run build` ends "seo-lint: all checks passed".
- **What this session did:** the plan's build fixes (`plan.md` §9, items 1 to 7), a new sample day, the missing stylesheet for the sales screens, a polish pass on every screen, the tour, the PDF and this report.
- **Not done:** an independent review of the screens after their polish, and the film's voice and music (on the Mac). See section 6.

## 1. What was built in this session

### Data and content (`plan.md` §9)

1. **A new sample day.** It was Wednesday 28 October 2026, 11:40 am, which is Tailora's day and time; Odanta's is Monday 26 October, 11:40 am. **Lintora's is now Thursday 29 October 2026, 10:25 am in Kozhikode (8:55 am in Dubai).**
   - The story holds: the P-102 deck pour and the pump booking move to Friday 30 Oct, 7:00 am (tomorrow).
   - Everything that "happened today" is before 10:25 am. For example, the newest lead now arrives at 10:02 am and the Gate camera goes offline at 9:52.
   - Every day count was recounted from the new day: bill ages 9, 7, 10, 42, 75 and 128 days; insurance 5 days; the Gantt's today index 269; the time-lapse 270 days; the cash weeks; the fuel log; the photo times.
   - P-106's advance (due Wed 2 Dec) moved into cash week 5. The lowest week is still week 3.
   - A script checked all 395 "Ddd D Mon" strings against the real 2026 and 2027 calendar.
   - `screens.md` §2.1 carries a dated note of the change.
2. **The portal's dirham rate** is ₹26.00 for AED 1, so paid becomes AED 192,000. It is still labelled "For reference only, set by Sample Builders".
3. **P-101's base:** one base, ₹1,07,10,000, everywhere. The client's package view carries the approved changes as their own row, and the company's cost table leaves that row out. The kit test proves it.
4. **Rules:**
   - AR-29 (the owner's evening summary) and AR-20 (the PM's alert) run at 8:30 pm.
   - The add-on tag "GCC pack" is now "Gulf payroll pack" everywhere, and Arabic templates come with "Arabic (add-on)".
5. **Coverage block** in the content file:
   - Counts: core 279, add-on 71, later 29, rule 1, total 380.
   - The Gulf basics moved to the core.
   - The review's rows were added.
   - The site app and workforce rows were reworded as `plan.md` §9 item 4 asks.
6. **`prices.ts`:** `construction-arabic` names statements and letters, not receipts. This is a text change only; no figure changed.
7. **Four held posts** still described VAT invoices and dinars as add-ons, the old meaning of "the Gulf pack". They now use the one Gulf meaning from `plan.md` §3:
   - `ra-bill-retention-contractors`;
   - `construction-payroll-wps-gcc` (Kuwait's salary file is quoted, PD10);
   - `construction-software-saudi-arabia`;
   - `construction-software-uae`.
8. **The tagline** was not changed. It is the founder's call (N2).

### Screens (`src/components/proposals/construction/`)

- **`sales.module.css` was missing.** The Leads and Estimate screens import it, but it was never committed, so every build of `claude/construction-erp` failed. That is why Vercel's preview builds of `78391cb` failed. It is now written: 1,591 lines.
- **A shared `AddOn` tag** in `kit.tsx` (documented in `README-kit.md`). Screens use it wherever they show an add-on:
  - Ask Lintora and the AI rows;
  - the Dubai company: the company switch, P-104, Dubai subcontractors and machines;
  - the Gulf payroll pack: the WPS file and the midday break;
  - live view on further sites;
  - online payments: the portal's Pay button and AR-13's pay link;
  - wage slips in Bengali, Assamese, Odia or Tamil;
  - developer sales;
  - Arabic.
- **One builder for each pair of screens** worked through a read-only audit of all 16 screens against `screens.md` §3. The audit found about 460 items: content not drawn, interactions not built, add-on tags missing, figures typed instead of taken from `data.ts`, and clipping. Each builder polished its screens from screenshots at 390, 768 and 1440 wide. The builders were stopped on a time limit (section 6).
- **The temporary preview routes `src/app/dev/cx-*` are deleted.** Some comments in the screen files still name them as where boxes were measured; they are only comments.

### The tour

| File | What it holds |
|---|---|
| `ConstructionTour.tsx` | The frame drawn at any moment of the tour |
| `ConstructionTourStage.tsx` | The preview with a scrubber, and the record mode |
| `tour-timeline.ts` | Every time in the tour |
| `tour.module.css` | The tour's styles |

- **The storyboard:** from `screens.md` §4. 16 scenes on a 125 BPM grid, scene lengths 8 · 11 · 11 · 9 · 11 · 10 · 11 · 10 · 9 · 8 · 10 · 10 · 10 · 11 · 10 · 8 beats, 157 beats = **75,360 ms**.
- **Where it runs:** `/dev/proposal-tour?kit=construction`.
  - `&record=1` gives `window.__tourReady`, `await window.__tourSeek(ms)` and `window.__tourDuration`.
  - `&wide=1` resets the camera for the poster.
  - `view=screens`, `view=print` and `view=hero` stay as before.
- **Checked:**
  - The duration is 75,360.
  - Seeking to 31,000 ms twice, from different starting points, gives the same pixels.
  - No page errors.
  - Eight frames read: the title card, Today, the schedule, the site report, the cameras, the subcontractors, the client portal and the end card.
- **Captions:** the content's `tour.transcript`.
- **No film yet:** no entry was added to `src/content/films.ts`, so the page's tour section stays off until the film exists.

### The PDF

- **The file:** `public/proposals/construction-erp-software.pdf`: 30 pages, A4, 3.9 MB, 101 links pointing at marketlube.in. It was printed from this branch's production build (`next start`).
- **A temporary script copy:** the script launches Playwright's `channel: "chrome"`, and this container has no Google Chrome. So a temporary copy of the script was pointed at the bundled Chromium and deleted afterwards. `scripts/proposal-pdf.mjs` is unchanged.
- **Reprint on the Mac** with Chrome (handoff §1.7) after any later change to the content.
- **Checked:** a contact sheet of all 30 pages and one screen-sheet page at full size. "Sample data" shows on each sheet, and nothing is cut at a page edge.

## 2. Checks (this branch, 11 Oct 2026)

| Check | Result |
|---|---|
| `node scripts/validate-posts.mjs` | pass (14 posts held at 2099-01-01: 10 construction, 4 pets) |
| `node scripts/check-dashes.mjs` | pass, 714 files |
| `npx tsc --noEmit -p .` | pass, no errors |
| `npm test` | 254 pass, 0 fail, 1 skipped (the skip was already there) |
| `VERCEL_ENV=production npm run build` | pass, "seo-lint: all checks passed" |

The seo-lint lines that matter here:
- **HTML size:** `/proposals/construction-erp-software` is the heaviest page at 932 KB. The warning starts at 1,000 KB and the failure at 1,500 KB.
- **Proposal family:** Lintora overlaps Tailora 8.4%, Odanta 5.8% and SafarDesk 0.2% (the limit is 20%). Lintora carries 241 unique facts.
- **Construction cluster:** 14 members. The fewest unique facts are in `/blog/construction-software-uae` (26) and `/blog/construction-payroll-wps-gcc` (32).
- **Price consistency:** 42 pages and posts checked against 45 prices.

`npm ci` was run at the start of this session. It was not run again at the end, since `package.json` and the lockfile did not change.

## 3. Shared files touched

These were all added beside the existing entries. Nothing of Odanta's or Tailora's changed.

- **The last session's list:** handoff §4.4.
- **This session:**
  - `src/content/prices.ts`: `construction-arabic`'s scope text only.
  - `src/app/dev/proposal-tour/page.tsx`: the construction branch now plays the tour.
  - `scripts/proposals.test.mjs`: the construction block's counts.
  - Four held construction posts.

## 4. Issues found and left for the lead

1. **AR-19, the morning plan,** sends at 7:30 am. That is inside the 9:00 pm to 8:00 am quiet hours that `features.md` §6.1 sets for every starter rule except AR-25. Choose 8:00 am, or make it an exception.
2. **CO-03 is dated "Sent Thu 29 Oct"** (today), while Today's approvals still list CO-03 as waiting for Anil K. to send it. One of the two wordings should change.
3. **AR-47 last ran Tue 27 Oct.** Whether that is right depends on the Dubai company's weekend, which the sample never sets.
4. **The site app row** in the coverage table no longer names the staff app in the stores (MB-09), because it follows `plan.md`'s exact wording. The client portal row still names "the app in the stores".
5. **`screens.md`** beyond §2.1, §3.13 and §3.16 still describes the old day. `data.ts` is the source the screens use.

## 5. Founder decisions (`plan.md` §11), unchanged

- **N1 and PL4, the name:** Lintora, but no release before the web, app store and register searches (IP India, WIPO, the UAE). The fallback is Corbely. The name lives in one constant: `brand.ts` `PRODUCT`.
- **N2, the tagline:** the page prints "Every site, every rupee, every day." The default in `plan.md` is "Every site, every team, every bill." because "rupee" does not suit Gulf buyers. If the default holds, change `brand.tagline` in the content file and `brand.md` §0.
- **PD1 to PD16, the prices:** as in `plan.md` §6. Core from INR 1,40,000, AED, QAR or SAR 5,500, KWD 450, OMR or BHD 550; care INR 3,000 a month.
- **PL1, what the client sees of the money:** set by the contract type. The sample villa is lump sum.
- **PL2, worker languages:** English, Malayalam and Hindi in the core.
- **PL3, the release order:** after Odanta and Tailora.

## 6. Skipped or not done

- **No independent review of the screens after their polish.** The budget ran low, so each builder's own pass was stopped on a time limit, and the fresh-eyes review and second fix round planned for every screen group were cancelled. Before release, open `/dev/proposal-tour?kit=construction&view=screens` and click through all 16 screens at 390, 768 and 1440 wide.
- **The film:** the voice, the music, the recording and the encodes, on the Mac with SafarDesk's pipeline (handoff §1.6). Then add `lintoraTour` in `src/content/films.ts`.
- **Re-read the outside facts at their sources** before release: `critic.md` §3, F1, F7, F8 and F12 first. Page fetches were blocked in the cloud.
- **Each held post's "before its day" check** (Wave 7 in `docs/SEO-BLOG-PLAN.md`); CN8 needs a lawyer.
- **Native speakers** for the Malayalam, Hindi and the other scripts on the screens. They are marked "translation to be checked".
