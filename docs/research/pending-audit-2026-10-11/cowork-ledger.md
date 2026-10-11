# Cowork ledger, 11 Oct 2026 (about 01:50 IST)

**Covers:** all 25 files in `docs/prompts` (22 Cowork prompts and 3 fix lists for other teams) and the 6 Cowork prompts given in chat between 2 and 7 Oct. **Snapshot:** branch redesign/midnight at 11e7659 (11 Oct 01:48 IST); live checks with curl, 01:35 to 01:50 IST (section 6).

**Words used here:** "ran" means a Cowork report exists in docs/research or in a founder message; "processed" means a commit or tracker line applied it.

**Moving target:** between 01:31 and 01:48 tonight the prompts changed five times (d1bea1f, 3767352, b75c568, 088eaf9, 11e7659). The whole post queue was also moved to publish today at 09:00 (87bcae7, deployed at 01:48 as 3fb13f2). At 01:42 your screenshot showed Cowork attached to your Chrome. Check `git log` before acting on this file.

## 1. Run now, in this order

1. **After-push-25** (`cowork-after-push-25-2026-10-09.md`, the 088eaf9 version from 01:41). **Why:** it is overdue since push 25 went live (9 Oct, 21:03). It carries:
   - the GA4 channel merge you approve by sending it (K11);
   - a one-time Bing submission of 60 never-indexed pages (Bing had indexed 2 URLs on 9 Oct);
   - a read of the Business Profile's "Google updates (1)", waiting since 9 Oct;
   - "Validate fix" on the not-indexed reasons and on the video date issues.

   **Status:** not run as far as the record shows, and probably running now:
   - No report is in docs/research, and tracker G30 still says "run now" (10 Oct, 18:10).
   - You pasted it in chat at 01:40.
   - Your 01:42 screenshot shows "'Claude' started debugging this browser", a URL Inspection tab and Google's "We're validating your Video indexing issue fixes" email.

   **Refresh:** the file needs none. The copy you pasted at 01:40 is b75c568, which doesn't have steps 1c and 1d. If Cowork is running that copy, copy the file again or press those Validate fix buttons yourself.

2. **Daily indexing plan** (`cowork-indexing-plan-2026-10.md`, new at 01:35 as 3767352, updated at 01:48 as 11e7659): Day 1 today, then once a day to about 25 Oct. **Why:** it is now the only prompt that requests Google indexing. The Pages report in your 01:40 screenshot still shows the 4 Oct data: 74 pages discovered but not indexed, 7 crawled but not indexed, 2 redirects and 1 duplicate.

   **Status:** not run yet, unless it is the URL Inspection tab in the 01:42 screenshot.

   **Checked live:**
   - All 179 URLs in its ranked list answer 200, are "index, follow" and point their canonical at themselves.
   - They are exactly the 179 page URLs in the 9 live sitemaps.
   - Its 10 posts are the ones that now go public together at 09:00 today (87bcae7). Until then they answer 404, so they aren't in the sitemaps yet.

   **Refresh:** none in the file. One catch for today: the three IT posts are requested only on a run after 09:30 today, and from 12 Oct the plan lists only the consultant posts. If today's Day 1 ran before 09:30, as the 01:42 screenshot suggests, do a short second run after 09:30 for those three posts.

3. **Logistics Google read and Keyword Planner** (`cowork-logistics-google-planner-2026-10.md`, N41, G29k). **Why:** push 26 (logistics) builds next, after push 24b (tracker N29; chat 01:25). Push 24b is building now and due live between 9 and 11 am. The India half (7 Google searches from Kozhikode) has to run before push 26 fixes its title and H2s.
   - **Status:** not run. There is no `keyword-planner/2026-10-logistics-round2/` folder and no report.
   - **Refresh:** none.

4. **AI agents: Search Console, then Google signed out** (`cowork-google-ai-agents-signed-out-2026-10.md`, N46). **Why:** Part A reads `/services/ai-automation`'s 28-day Search Console row, which decides D77's retitle. Part B's 20 searches set the plan for the AI page (push 27a). The tracker window is 10 to 14 Oct.
   - **Status:** not run. The page's live title is still "AI Automation Company in Calicut, Kerala | Marketlube", so D77 hasn't been applied.
   - **Refresh:** skip Part A step 2 (its one indexing request). The indexing plan requests that page on Day 1 and never repeats a request within 14 days.
   - **Pacing:** Google stops Cowork after 20 to 40 searches a day (tracker D41). Run N41's 7 searches and N46's first 8 in one sitting, then N46's other 12 at least an hour later, or the next day.

5. **Keyword Planner round 3, AI agents** (`cowork-keyword-planner-ai-round3-2026-10.md`, N45). **Why:** it measures 84 phrases in six locations and has to land before push 27a's copy is fixed (AI agents plan §2.3). The tracker window is 10 to 14 Oct. Keyword Planner doesn't use up the Google search allowance, so run it in the same sitting as N41's Planner part.
   - **Status:** not run.
   - **Refresh:** none.

6. **Keyword Planner, city versions of our services** (`cowork-keyword-planner-cities-2026-10.md`, D53i). **Why:** it feeds the 1 Dec decisions on city pages (D48). It costs least in the same Planner sitting as item 5.
   - **Status:** not run.
   - **Refresh:**
     - Drop the 9 phrases the same account already measured on 8 Oct; their figures are in `keyword-planner/2026-10-09-it/volumes-708.csv`. They are: web design company in kozhikode, web design company in kochi, website development company in calicut, ecommerce website development company in calicut, crm development company in calicut, crm development company in kochi, software development company in calicut, software development company in kochi, mobile app development company in kochi. That leaves 21.
     - Change the settings to "All languages, September 2025 to August 2026". The Historical metrics screen locks the language (8 and 9 Oct reports), and that is the range rounds 1 to 3 use.

7. **Directories, version 2** (`cowork-directories-v2-2026-10-08.md`, D4, G5). **Why:** the day-30 scorecard counts citations, and we have 0 of 15 (K12). Directories hold 4 to 6 of Bing's top 10 results for our Kerala searches (SpiderWorks plan FO1). It can run as soon as you say "D4: go" and sign in, since Cowork can't create accounts.
   - **Status:** not run. The tracker's D4 reads "Now: nothing created or edited", and none of your messages answer D4.
   - **Checked live:** its 7 case study links answer 200, logo.png is 600 × 600, and the address and phone match `/contact`.
   - **Optional refresh:**
     - Add N49's AI categories: TechBehemoths "Chatbots", Sortlist chatbot development and Justdial "Artificial Intelligence Chatbot Services".
     - Add Bing Places and Apple Business once after-push-25 step 4b shows 090616 63675 on Maps. Version 2 holds them back until then.

8. **Signed-out Google run of 80 searches** (`cowork-google-80-signed-out-2026-10.md`, CW3, D53i). **Why:** it is the unpersonalised baseline the 1 Dec review decides on, due before 25 Oct. It takes about 6 sittings of 15 over 2 to 3 days, so start once items 3 and 4 are done, from 13 Oct.
   - **Status:** not run.
   - **Refresh:** add N46's fallback. Cowork couldn't sign out or open a private window in the 9 Oct education and IT reads. So the run should use Google's "not personalised" view, or `&pws=0`, and record which. Today the prompt falls back to a plain signed-in search, which gives personalised positions.

## 2. Waiting on a date or a release

| When | Prompt | Status, and what to change first |
|---|---|---|
| Mon 12 to Wed 14 Oct | Check-up 4 (`cowork-checkup-4-2026-10-12.md`, CW2) | Not run (not due yet). Fix two things before running it. (a) Step 1c's list of pages expected to be noindex: drop `/services/app-development`, which has been "index, follow" since push 25 (checked 01:40), and add `/proposals`, which is noindex until it lists 3 proposals (checked). The other 8 are still noindex (checked). (b) Step 3d: 19 of its 20 Bing URLs, every one except `/`, are already in after-push-25's step 2d. Step 3d's own rule forbids resubmitting pages that haven't changed, so make it report-only, except for pages push 24b changes after the after-push-25 submission. Run on Monday, it can also be the first Monday routine (N18 starts 12 Oct; there is no prompt for that routine). |
| Push 24b goes live (expected 11 Oct, 9 to 11 am) | Nothing new | 24b adds no URLs. The indexing plan already has its service pages on Days 1 and 2. |
| Within 3 days of push 27a | N46 Part A again | The AI agents plan has Cowork re-read the AI page's Search Console row and request indexing after the deploy. Reuse Part A. |
| November | Keyword Planner round 4 (Discover): no file yet | The IT plan's November Discover run, renamed round 4 by the AI agents plan (§2.3, "Naming"). |
| Week of 9 Nov, when `/industries/logistics` opens to Google | Indexing request: no file yet | The page 404s today because push 26 isn't built. The indexing plan ends about 25 Oct, so the page needs its own request on the day. |
| Sun 1 Nov (day 30) | PageSpeed (`cowork-pagespeed-day7-2026-10-09.md`) | Run it again with "day-30" and the date changed. The 9 Oct record had no field data and set a day-30 recheck. |
| Mon 2 Nov, first monthly scorecard | No file: Bing re-check of the URLs we submitted (SpiderWorks plan, measurement table) and the ten AI-answer prompts (`docs/research/ai-prompts.md`) | The AI prompts are a phone job, and month 0 was never recorded: `ai-prompts-log.csv` holds only its header. |
| About Wed 25 Nov | 80-search run 2 | The same file again, unless D41's rank tracker is running by then (SpiderWorks plan L19). |
| When the other teams act | `zajel-site-fixes-2026-10-07.md` (O1, D14), `xale-site-fixes-2026-10.md` (O3, D23, G31j), `reelsbuddy-site-fixes-2026-10.md` (O4, D23) | Fix lists for other teams, not Cowork prompts. No record shows any of the three being sent. Live at about 01:45: zajel.com still gives its canonical as http://localhost:3000 and lists localhost addresses in its sitemap, and www.zajel.com answers 200 as a duplicate. www.xale.in's HTML mentions Marketlube 0 times. reelsbuddy.co.in's HTML mentions Marketlube 0 times, and its robots.txt returns the app's HTML page. ReelsBuddy item 8 waits for check-up 4, step 8. |

## 3. Done or superseded

| Prompt | Ran | Report | Processed by |
|---|---|---|---|
| Check-up 1 (`cowork-checkup-2026-10-07.md`) | 7 Oct; report dated 17:10, pasted in chat 17:20 | `docs/research/cowork-report-2026-10-07.md` | Push 20 (86c1069: the home page URL with its slash, the video sitemap, the dead taps); tracker "7 Oct 17:10". Loose end: the full report is still only in the scratchpad (`tracker-today/cowork-paste.txt`, 45 KB), N1. |
| Check-up 2 (`cowork-checkup-2-2026-10-08.md`) | 8 Oct, 12:20 to 13:31; pasted 13:43 | `docs/research/cowork-report-2026-10-08.md` | Push 21 (8b92840: the "Latest posts" row, IndexNow URL checks, sitemap dates, GA4 page views on consent); D50; tracker "8 Oct 13:31" |
| Check-up 3 (`cowork-checkup-3-2026-10-09.md`) | 9 Oct, 15:05 to 15:50; pasted 15:52 | `docs/research/cowork-report-2026-10-09-round2-checkup3.txt` | f02468b (N37, K27, G30). Its leftovers moved into after-push-25: the GA4 merge and "Google updates (1)". |
| Keyword Planner, education and other targets (`cowork-keyword-planner-2026-10-07.md`) | 7 Oct, 19:38 to 20:06; files 20:22 | `keyword-planner/2026-10-07/` (README, discover-analysis) | The education plan, then push 23 (c95f927); tracker "7 Oct 20:13". Its optional Bing step didn't run; the 9 Oct education run's Bing step covered it and found no data. |
| Keyword Planner, IT round 1 (`cowork-keyword-planner-it-2026-10-09.md`) | 8 Oct, 22:51 to 23:28; pasted 23:35 | `keyword-planner/2026-10-09-it/` (with `cowork-report.md`) | af12087, 5f58ea2; the IT plan; push 25 (81a664a) |
| Keyword Planner, IT round 2 (`cowork-keyword-planner-it-round2-2026-10-09.md`) | 9 Oct, 15:05 to 15:30; pasted 15:52 | `keyword-planner/2026-10-09-it-round2/` | f02468b (verdicts). The page changes wait for push 27 (N37). |
| Keyword Planner, logistics (`cowork-keyword-planner-logistics-2026-10-09.md`) | 9 Oct, 13:18 to 13:37; files left in `docs/drafts/Keyword planner/`, no chat paste | `keyword-planner/2026-10-09-logistics/` | b01e5cf; the logistics plan (T20). The pages use it when push 26 builds. |
| Education volumes and Google reads (`cowork-education-volumes-2026-10-09.md`) | 9 Oct, 13:20 to 14:47; shared 15:07 | `education-segments-2026-10-08/cowork-2026-10-09/` (report.txt, DECISIONS.md) | 86b419f and 332872b: E11 shipped 10 Oct (live, 200). Step 1c was skipped by design, since Planner gave ranges. |
| Google read of 26 IT searches (`cowork-google-it-signed-out-2026-10-09.md`) | 9 Oct, 13:07 to 14:34, signed in with "not personalised" | `it-services-2026-10-09/google-serp-2026-10-09/` | 86b419f and fa2ebda: push 25's titles stand, and D3 now recommends "Software company". |
| PageSpeed, day 7 (`cowork-pagespeed-day7-2026-10-09.md`) | 9 Oct, 13:02 to 13:29; pasted 13:39 | `pagespeed/2026-10-09-day7.md` and `.csv` | e76668c; runbook T+7 row. The numbers wait for post B1 (N11, still a draft). The day-30 rerun is in section 2. |
| Directories, version 1 (`cowork-directories-2026-10-08.md`) | Never | None | Superseded by version 2, which says so in its header (a88eb89). |
| Daily indexing queue (`cowork-indexing-queue-2026-10.md`) | Never run as a daily job: no daily report in docs or chat, and at 01:33 you asked whether to set one up | None | Superseded at 01:35 on 11 Oct by the indexing plan; its first line says so (3767352). |
| Chat, 2 Oct 10:16: setup prompt for Search Console, GA4, Clarity, Bing and the Business Profile (FOUNDER-CHECKLIST H28) | 2 Oct | Summarised in PENDING-FROM-FOUNDER, "Tomorrow, 3 Oct 2026" (H40) | Done |
| Chat, 2 Oct 10:33: Vercel DNS and GoDaddy steps | 2 Oct | Same summary | Done: the switch to the new site at 11:32 (TASKS, done list) |
| Chat, 2 Oct 11:56: indexing prompt | 2 Oct | PENDING "Done on 2 Oct": 20 URLs requested in Search Console, 20 submitted in Bing, 113 sent through IndexNow | Done; replaced since by the check-ups and the indexing plan |
| Chat, 2 Oct: "Prompt A" (Resend, the lead sheet, the uptime monitor; part of H28) | Parts 2 and 4 not run (PENDING item 7). Resend was dropped (D43). | None | Superseded. The lead register (G8) and the uptime monitor (G7) are still open, and no prompt covers them. |
| Chat, 3 Oct 13:26: SEO check-up and setup (H46) | Unclear | No report in chat or docs | Superseded by check-up 1. Part 2 looks done: by 7 Oct the GA4 stream URL read https://marketlube.in and the internal-traffic filter was Active, and both were different on 2 Oct. Part 4 (the www property exports), Part 6 (the lead register) and Part 7 (uptime) are still open as N3, G8 and G7. Its Bing www step moved to check-up 4, step 3a. **Settled by** your Cowork history for 3 Oct, or by whether a "Marketlube lead register" sheet or an UptimeRobot account exists. |
| Chat, 7 Oct 16:38 (video session): VONA motion-video prompt | Not run | None | Superseded: at 17:08 you said "you make one then", and Claude Code made the video (ready 17:24, `~/marketlube-video/out/marketlube-case-vona-9x16.mp4`). The remix is T13. |

## 4. Cowork jobs in the tracker with no prompt yet

- **G6, the Business Profile after the edit pause:** add the services "Label design" and "Business consultation (paid, one hour)", then D3 and D5a once you answer them. Check-up 4 only reads the profile.
- **GA4 for the consultation form:** mark `consult_request` as a key event and create its 9 custom dimensions (measurement-setup.md, steps 5 and 6). The form has been live since push 22 (9 Oct), and nothing records that this was done. It could ride the GA4 step of the after-push-25 run.
- **N3's leftovers:**
  - the old www property's 16-month Performance and Pages exports, which post B2 (12 Nov) and N5's old-URL redirects need;
  - a check for Maps duplicates and a free citation scan (check-up 3 noticed a different business listing under althameem@marketlube.in and left it alone);
  - Meta's "Lived in India" option (R15-23);
  - AI labels on four clients' own posts (R16-19);
  - the CP2 and B3 hiring-search reads.
- **N18, the Monday routine:** it starts Mon 12 Oct, and check-up 4 can be the first one.
- **G7 and G8, the uptime monitor and the lead register:** these were last in the 3 Oct chat prompt.

## 5. Tracker rows this ledger affects

- **G3** can close: check-up 2 ran on 8 Oct (`docs/research/cowork-report-2026-10-08.md`).
- **G30's text is out of date:** the prompt no longer requests Google indexing (b75c568) and now presses Validate fix (088eaf9). Keep G30 open until its report arrives.
- **G24 and N3** link the superseded queue. Point them at `cowork-indexing-plan-2026-10.md`.
- **N3:** narrow it to the leftovers in section 4. Check-ups 2 to 4 cover the rest.
- **N5:** its Search Console part now waits on check-up 4. The Pages report was still on 4 Oct data in check-up 3 (9 Oct) and in your 01:40 screenshot.
- **N1** is still open: the full 7 Oct report is only in the scratchpad.
- **New rows, or direct edits to the prompts:** the refreshes in sections 1 and 2:
  - the cities list and its settings;
  - the 80-search fallback;
  - check-up 4's step 1c and step 3d;
  - N46's step 2.
- **Post dates moved:** IT1 to IT3 now publish 11 Oct (87bcae7), not 20, 23 and 27 Oct. Any tracker line or Cowork note that still gives the old dates is out of date.

## 6. Live checks behind this file

Run on 11 Oct between 01:35 and 01:50 IST with curl: at least 0.25 seconds apart on marketlube.in and 2 seconds apart on other sites.

- **The indexing plan's 179 URLs:** all answer 200, are "index, follow" and point their canonical at themselves. They are the same 179 page URLs as the 9 children of `/sitemap.xml`.
- **Noindex:**
  - `/digital-marketing-agency-kochi`, `-qatar` and `-riyadh`;
  - `/industries/healthcare`, `/industries/jewellery`, `/industries/beauty-wellness` and `/industries/fashion-textiles`;
  - `/case-studies/branding/welt-international`;
  - `/proposals`.
- **Indexable:** `/services/app-development` and `/proposals/school-transport-management-system-kuwait`.
- **Not built yet:** `/industries/logistics` answers 404.
- **Posts:** E7 to E11 and CP6 (published 10 Oct) answer 200. `/blog/how-to-scale-a-service-business` answers 404. It goes public at 09:00 today, along with the 9 posts moved to today by 87bcae7.
- **Titles:** `/services/ai-automation` reads "AI Automation Company in Calicut, Kerala | Marketlube".
- **Video dates:** `uploadDate` carries a time zone on `/ai-videos`, `/services/saas-explainer-videos` and the proposal page.
- **Directories prompt:** the 7 case study links answer 200, logo.png is 600 × 600, and `/contact` prints "1414, 4th Floor, Phase 1, HiLITE Business Park" and +91 90616 63675.
- **Other teams' sites:** zajel.com, www.xale.in and reelsbuddy.co.in are as described in section 2.
