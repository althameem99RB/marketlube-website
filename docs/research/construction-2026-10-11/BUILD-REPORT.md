# Lintora (the construction ERP brief): build report

> **Update, 11 Oct 2026 (late evening).** Lintora went live at 7:35 pm IST, and an independent review ran that evening on the founder's Mac. **Section 7 lists what the review found and fixed, and its final checks.** The branches and the steps to land the fixes are in `docs/PROPOSALS-STATUS-2026-10-11.md`. Lines below that the review corrected are marked "(corrected by the review)". Section 4's first three items are still the founder's open decisions.

Written on 11 Oct 2026 by the cloud session that finished the build, on branch `claude/elegant-cori-gc85vl`. That branch is `claude/construction-erp` (tip `78391cb`) plus this session's commits, so `claude/construction-erp` can fast-forward to it. Nothing was merged into `main` or deployed.

## In short

- **The page:** `/proposals/construction-erp-software`, the fourth open proposal, on Odanta's template like Tailora's.
- **Sixteen interactive sample screens**, a viewer, eight print sheets of two screens each (corrected by the review: this said sixteen sheets), a hero, a 16-scene tour stage (75.36 s), and a 30-page PDF (27 pages after the review's print fixes).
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

- **The file:** `public/proposals/construction-erp-software.pdf`: 30 pages, A4, 3.9 MB, 28 links, every same-site one pointing at marketlube.in (corrected by the review: this said 101, which is the number of links the script rewrote on the page, not the number in the PDF). It was printed from this branch's production build (`next start`).
- **A temporary script copy:** the script launches Playwright's `channel: "chrome"`, and this container has no Google Chrome. So a temporary copy of the script was pointed at the bundled Chromium and deleted afterwards. `scripts/proposal-pdf.mjs` is unchanged.
- **Reprint on the Mac** with Chrome (handoff §1.7) after any later change to the content.
- **After the review:** reprinted on the Mac with Chrome, twice. It is now 27 pages, 3.2 MB, with 28 links and 92 bookmarks (section 7.3).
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

- **No independent review of the screens after their polish (done since: section 7).** The budget ran low, so each builder's own pass was stopped on a time limit, and the fresh-eyes review and second fix round planned for every screen group were cancelled. Before release, open `/dev/proposal-tour?kit=construction&view=screens` and click through all 16 screens at 390, 768 and 1440 wide.
- **The film:** the voice, the music, the recording and the encodes, on the Mac with SafarDesk's pipeline (handoff §1.6). Then add `lintoraTour` in `src/content/films.ts`.
- **Re-read the outside facts at their sources** before release: `critic.md` §3, F1, F7, F8 and F12 first. Page fetches were blocked in the cloud.
- **Each held post's "before its day" check** (Wave 7 in `docs/SEO-BLOG-PLAN.md`); CN8 needs a lawyer.
- **Native speakers** for the Malayalam, Hindi and the other scripts on the screens. They are marked "translation to be checked".

## 7. The independent review (11 Oct 2026, on the founder's Mac)

Lintora was built by two cloud sessions and went live with no second look. On the evening of 11 Oct 2026 an independent review ran on the Mac, on the local branch `review/lintora`: the cloud tip `8c08092` plus the review's commits. Its final check ended at about 1:00 am on 12 Oct 2026. **Nothing was pushed, merged or deployed by the review.**

**How it ran:**

1. **Reviewers, read only.** The 16 screens in three groups at 390, 768 and 1440 wide, then the page, the PDF, the tour, the words and facts, the code, and the branches with Vercel's build logs.
2. **Fixers,** one for each group of files, each checking its own fixes at the three widths.
3. **A final check** of everything together, the builds and the PDF.

Every look used one muted Chrome. Sizes were measured on the screen's own 1280 by 760 canvas (390 by 844 for the phone).

### 7.1 What it found and fixed

**The 16 screens**

- **Today, Leads, Estimate, Schedule, Team boards and Ask Lintora:** 12 findings, all real.
  - Notes ("toasts") covered rows and buttons and never went away. They now sit where nothing is under them and go after 5 seconds. On Estimate the approval bar itself answers.
  - On a phone, a sheet or pop-up opened outside the part of the screen in view. It now slides into view and back.
  - On a touch screen, a swipe that began on a lead card did not pan the screen. A swipe now pans or scrolls, and a short press lifts the card.
  - The Today approval sheet takes the keyboard and closes on Escape. A board card moved with the arrow keys keeps the keyboard.
  - Three boards (Finishing, Procurement, Design) had no due days, so their Calendar and Gantt views were empty. They have due days now.
  - The boards' Gantt had day lines through its week labels, and long card names were cut in the List and Gantt views.
  - After the roof bar moves, the painting bill's pop-up now shows its new day.
  - 13 of the tour's camera boxes were off by up to 27 design pixels.
- **Site report, Quality, Procurement, Subcontractors, Equipment and Workforce:** 26 findings, all real.
  - Cut text: the RA-05 table's stepper and ticks, the PO card's last step, labour names in Malayalam, the wage slip on the phone (it now fits in all seven languages), the weather tile's time, the safety line, photo stamps.
  - Cards that moved when a check was ticked, and lists that ran past their card.
  - Three snag photos now show the wall they are about, and every machine's card is filled (the fleet's October hours).
  - Figures typed into the screens now come from `data.ts` (the visa window, the fuel limit, cube ages, company names).
  - Escape closes the payment advice and the wage sheet.
- **Accounts, Automations, Site cameras and the Client portal:** all six Accounts tabs fit their panel; a long rule group scrolls with a fade; the weekly update shows the villa's own photos; a touch drag on before and after no longer swipes the viewer; the portal fits every tab in rupees and dirhams, and scrolls under its title where Malayalam runs longer.
- **Links between screens:** a link from Today or Ask Lintora named a row, and the viewer dropped it ("Frame and slabs" opened Accounts on Bills). All 13 links now open the row they name.
- **The sample data, one story:** the cement delivery (GRN-0612) on the site report and on Procurement; one set of times for the short delivery's photos; a Malayalam wage slip; the first quote dated so today's follow-up is day 7.

**Print and the PDF**

- The page draws each screen up to three times, with the same SVG ids. On paper two copies are hidden, so the sheets pointed at hidden definitions: avatars printed as squares and camera pictures lost their sky. Each drawn copy now has its own ids.
- Soft shadows printed as grey bars and blocks in Apple's PDF viewer. In print every shadow is a hairline.
- The cover card ran 1.6 mm past its panel, and the price panel was cut across two pages. Both fit now.
- The screens on sheets 2 to 8 print 155 mm wide (126 before).
- The PDF went from 30 pages to 27, with one page under 60% full (five before).

**The page**

- The sample screens put their own titles into the page's heading outline ("Good morning, Anil" was the page's first H2). Screen titles are plain paragraphs now.
- The country table had an empty "More" column, because every Lintora guide is still held. The column shows only once a guide is public.
- The hub's list printed each product's name twice ("Lintora: Lintora: ...").
- Two held posts were linked from nowhere. The page's guide list names all ten.

**The tour**

- The "Sample data" and scene chips lay over a zoomed screen's own words. They sit on a clean band now.
- The client's phone was taller than the frame. It stays whole.
- The time-lapse shows as playing.

**Facts**

- Oman's e-invoicing dates were out of date. They are 1 April 2027 (yearly supplies above OMR 5 million) and 1 October 2027 (all others), from Tax Authority Decision 189/2026, read on 11 Oct 2026 in three reports of it.
- Three facts in the held posts were corrected: the 2026 monsoon's first day in Kerala, Assam's share in the 2013 guest worker study, and Saudi Arabia's SMS hours.

**Tests**

- The kit test read only `data.ts`, so a fault in a screen file passed it. It now reads the screen files too: 30 cases, 23 before.

**Branches and Vercel**

- The status file told the reader to merge the cloud branch into `main`. That would have rolled back most of push 24b. It now says the opposite, with the reason.
- The twelve failed Vercel builds of 11 Oct 2026 had five causes, all half-finished checkpoints, all fixed in the live tree. The list is in the status file, section 2.4.

### 7.2 The final check

**Looked at again, with the fixes in:**

- each of the 16 screens at rest at 390, 768 and 1440 wide, then the states the fixes touched;
- the page at the three widths, section by section;
- the hero, 32 frames of the tour, and the eight print sheets as the PDF draws them (pages 9 to 16).

**Measured again with the fixers' own scripts:**

- no clipped, cut or outside text in any state checked;
- every camera box of the 16 screens equals its place on the page;
- 13 of 13 links open their row;
- on a phone, every sheet and pop-up is whole in view;
- no console error.

**Five small leftovers found, and fixed** (commit `f1a19ad`):

1. **Six screen titles were still in the PDF's bookmarks.** The earlier fix covered the kit's titles. Six card titles in the screens' own files were still `<h3>` ("Labour", "Work done", "Photos", the steel request, "Backhoe loader", the steel checklist). The page never served them, but the print sheets drew them, so the PDF listed them under "Sample screens". They are paragraphs now. A sheet or pop-up that opens on a click keeps its heading. The kit test checks all eight screen files for this.
2. **Client portal:** the timeline's line was drawn over the lower edge of each dot, so on a phone the dots looked like ovals.
3. **Team boards:** a done card's photo count was larger than its card number. It reads "3 photos", like the card beside it.
4. **Automations:** "Template in Hindi and English and Malayalam" now reads "Hindi, English and Malayalam".
5. **Snags plan:** pin 7's tick touched the K of "Kitchen".

### 7.3 Checks on the final tree (12 Oct 2026, about 1:00 am)

Run on a clean copy of the commit each time (`git archive`), on the Mac (Node 22.15.1).

| Check | `review/lintora` alone (`0343060`) | Merged with `redesign/midnight` (`c1f5a3d`) |
|---|---|---|
| `npm ci --dry-run` | the lockfile and `package.json` agree | same files |
| `node scripts/validate-posts.mjs` | pass (14 posts held at 2099-01-01) | pass |
| `node scripts/check-dashes.mjs` | pass, 715 files | pass, 717 files |
| `npx tsc --noEmit -p .` | pass | pass |
| `npm test` | 261 pass, 0 fail, 1 skipped | 262 pass, 0 fail, 1 skipped |
| `VERCEL_ENV=production npm run build` | pass, ends "seo-lint: all checks passed" | pass, ends "seo-lint: all checks passed" |
| `VERCEL_ENV=preview npm run build` | pass (run on `f1a19ad`, the same tree but for the PDF file) | not run |

- **The merged tree is the one that ships.** `redesign/midnight` is the live branch, and it has moved since the review began: Odanta's narrated tour went live at 12:12 am on 12 Oct 2026 (`172f013`). The merge is still clean.
- **`npm ci` itself was not run.** The copies used the worktree's own `node_modules`; the dry run shows the lockfile is in step.
- **seo-lint, production:** 213 pages; Lintora's page is 930 KB of HTML (the warning starts at 1,000 KB); the proposal family overlap is 8.4% with Tailora and 5.7% with Odanta (the limit is 20%); 42 pages and posts agree with 45 prices.
- **The page as served:** title 54 characters, description 154, one H1, 21 H2, indexable, canonical on marketlube.in, a Service and a BreadcrumbList in its JSON-LD.

**The PDF, reprinted** (commit `0343060`):

- 27 A4 pages, 3.2 MB, printed with Chrome 154 by `scripts/proposal-pdf.mjs` from `next start` of the merged tree's production build.
- It is printed from the merged tree, not the review branch alone, because the live branch has shared print rules that the review branch does not.
- 28 links: 23 to marketlube.in, 3 to WhatsApp, the phone and the email.
- 92 bookmarks (98 before: the six screen titles are gone).
- All 27 pages were looked at as images drawn by Apple's PDF renderer. "Sample data" is on each of the 8 sheets, and nothing is cut at a page edge.

### 7.4 Known and left as it is

- **The founder's decisions** in section 4 (items 1 to 3) and section 5. The review did not change them.
- **At 768 wide** the laptop and tablet screens are a small picture (text about 5 px), as on Odanta's and Tailora's viewer. A phone pans the screen at a readable size.
- **"Opening ..." notes** on Today and Ask Lintora sit bottom centre for the 0.65 seconds before the viewer changes screen.
- **The boards' amber box** ("Conduits are not done yet") covers the foot of one card while it is open. It has a Close button.
- **With reduced motion** a note does not fade. It stays until the next action.
- **Sheets** set `aria-modal` but do not trap the Tab key. Escape, Close and the return of focus all work.
- **On a phone** the schedule's roof bar is too small to drag well with a finger. A tap makes the move.
- **The weekly update's three photos** are drawn as rooms on Ask Lintora and as the house from outside on the portal and the WhatsApp preview.
- **PDF page 22** (the timeline) is half empty, because the price panel is kept whole on page 23.
- **The film, the held posts' checks and the native speakers:** section 6, unchanged.
