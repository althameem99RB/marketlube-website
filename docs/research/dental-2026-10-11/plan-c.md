# Dental clinic software plan, part C: the tour, the build, the decisions, the risks

**Written:** 11 Oct 2026, 03:10 to 03:45 IST, by the plan C writer of the dental plan (the founder's brief and his addition, both 11 Oct 2026). **Planning only:** nothing in the repo, its worktrees, the live site or any account was changed, and no Gemini request was made.

**Read in full:** `features.md`, `seo.md`, `rules.md`, `brand.md`, `screens.md` and `site.md` in this folder; the six references `source-media/dental-refs/ref-1.png` to `ref-6.png` (opened with the Read tool); the SafarDesk tour pipeline in `~/marketlube-video/safardesk-tour/` (`README.md`, `check.md`, `vo/README.md`, `vo/script.md`, `vo/tts.py`, `music/README.md`, `check/tts-models.json`) and the shared music analysis (`shared/music/README.md`, `analysis/1280.json`, the Gemini ear files). In the repo, read only: `src/content/films.ts`, the `package.json` scripts, `scripts/agent-tools/`, SafarDesk's content file (its timeline, payment and care lines), `docs/CONSENT-REGISTER.md` (the Skymark and Xale rows), `docs/TASKS.md` (T22, D81, D82), and the two workflow scripts `.claude/wf-resume/dental-build.js` and `safardesk-tour-sync.js`. **Web:** one page, Google's Gemini API rate-limit page (§8.7). **Scripts and their outputs:** `plan-c-work/` (`tour_layout.py`, `cut_list.py`, `measure_titles.py`, `tour-layout.json`, `cut-list.json`).

**Names used below:** the product is **Odanta** (brand.md's pick, decision C1), on `/proposals/dental-clinic-management-software` (site.md, decision C2). Its AI parts are **Odanta Voice** (the AI receptionist), **Ask Odanta** (the AI assistant), **Automations** (its own route) and **Today's follow-ups** (the dashboard widget), as brand.md §4 names them.

## Part C on one screen

| Topic | Answer |
|---|---|
| The tour | **About 68 s** (67.87 s on the draft grid): 14 scenes, 16 lines, **149 words**, Gemini's Puck voice in the hype read SafarDesk used, Mixkit "Razor Edge" at its own 122 BPM, frames at 60 fps in 1920 by 1080 plus a 720p copy, WebVTT captions, "Sample data" on every product frame. **Odanta Voice gets 9.4 s and Ask Odanta 7.4 s**, each starting on a downbeat with a lift in the music and a solid colour wipe (mint, periwinkle). Every zoom is keyed to a word (§8.4). |
| The voice quota | Google's rate-limit page says daily quotas **reset at midnight Pacific time, which is 12:30 IST** (13:30 IST from 1 Nov), not the 05:30 IST that SafarDesk's notes, the build script and TASKS T22 assume. The batch fits the free tier's 10 requests a day per model: 1 full read, 5 chunk takes, 4 in reserve. If the quota has not reset at the voice step: another Gemini TTS model in the same voice, only if it passes a timbre match; otherwise wait for 12:30 IST. Kokoro only times the visuals (§8.7). |
| The build | 9 steps and 19 agents, as SafarDesk was built: facts and assets, route and template, the UI kit, page content and audio prep in parallel; then screens and the tour, two heavy lanes at a time; posts in two light lanes; voice and video; integration; the PDF; two reviewers; one fix round; release after push 24b (§9). About 35 new and 30 changed files, up to 4 posts included. |
| Honest ETA | Page release-ready **about 13:00 IST**; live with the narrated film **about 13:45 IST** if the voice is recorded at the voice step, **about 16:45 IST** if it waits for the 12:30 reset; add 1 to 2 hours for likely slips. TASKS T22's "late morning" is not realistic (§9.8). |
| Decisions | 22, each with a default that runs unless the founder says otherwise (§11). |
| Risks | Honesty rules with the test patterns, what the AI may do on calls in each country, 9 consistency fixes the build must make, and 28 risks (§12). |

---

## 8. The tour video

### 8.1 What it is

A 16:9 narrated product tour on the page, made like SafarDesk's (10 Oct 2026): the sample screens drawn by a deterministic component (`DentalTour.tsx`, a pure function of time `t`), recorded frame by frame, with an energetic AI voice-over, a licensed high-energy music bed, synthesised sound effects and snappy keyframe zooms keyed to the words. One day at Sample Dental Clinic, told from the first call to the next visit (the tagline), with the AI parts the founder added as the two big moments. It plays in the site's FilmPlayer, muted on view with sound one press away, captions and "Watch full screen".

### 8.2 Story and stage look

- **Story:** the title card; the owner's dashboard; the follow-ups; **a call Odanta Voice answers**; the booking landing in the calendar; the patient; the chart and plan; the bill with an advance and a part payment; the accounts; the stock; the automations; **the owner asking Ask Odanta**; the patient's app; the end card.
- **Stage:** a solid charcoal `#2A2A2A` ground (no gradient, no glow, no glass); the light Odanta app inside SafarDesk's frames (the desktop frame 1000 wide; the phone frame for scene 13); the product font Outfit inside the frames (brand.md §7); the address pill reads "Odanta, {screen}".
- **Labels:** one per scene, a solid mint `#A1E79F` block with charcoal Outfit 600 words, bottom left, sliding in on the scene's first beat (0.25 s). Charcoal on mint is 9.87:1.
- **"Sample data":** a white pill with charcoal words, top right, on every product frame. A "Sample call" tag sits beside the receptionist's transcript.
- **Safe zones:** bottom middle and bottom right stay clear for the player's captions and controls (SafarDesk's rule).
- **Transitions:** 0.25 to 0.35 s slides or scales, cut on a beat. Into the two AI moments, a solid block wipes across on the downbeat (mint into Odanta Voice, periwinkle into Ask Odanta, 0.35 s). Nothing stays on screen for less than the time it takes to read.
- **Rings:** SafarDesk's `ringStyle` (a charcoal outline with an offset), never a glow. White text never sits on periwinkle or mint (2.38:1 and 1.45:1 fail).
- **Title card:** brand.md §8.5: the colour mark (periwinkle crown, mint roots) with the **white wordmark on charcoal**, 96 px mark; the crown drops, then the roots rise (about 300 ms each), then the wordmark fades in (brand.md §5). The tagline "From the first call to the next visit." types in periwinkle text (6.03:1 on charcoal), with "Dental clinic software, built for your clinic" in slate-200 under it.
- **End card:** on the final hit, the Odanta lockup on charcoal for about 1.6 s, then Marketlube's navy end card (as SafarDesk's) with "Built for your clinic, by Marketlube" and "marketlube.in" in Poppins. No price on the end card: the film serves every country, and the page prints each currency.

### 8.3 The script (16 lines, 149 words)

Counted by `plan-c-work/tour_layout.py`. Plain English, no digits, no em dashes, no medical words, no "best", "top" or "#1". Speech estimate: 51 s at SafarDesk's measured pace (135 words in 46.3 s, so 2.92 words a second).

| Line | Scene | Words | Voice-over (also the caption) | What it maps to (features.md) | Truth note |
|---|---|---|---|---|---|
| 1-1 | 1 Title | 13 | Meet Odanta! Your dental clinic, from the first call to the next visit. | brand.md's tagline | describes the scope; promises no result |
| 2-1 | 2 Dashboard | 9 | Every chair, every visit, today's collections, at a glance. | DB-01, DB-02 | sample counts on screen |
| 3-1 | 3 Follow-ups | 8 | One follow-up list: confirmations, recalls and unpaid bills. | DB-03, FU-01 to FU-03 | the founder's widget |
| 4-1 | 4 Odanta Voice | 8 | Odanta Voice answers calls and makes them too. | AI-02 | outgoing calls shown only as calls to the clinic's own patients about their own visits and bills, inside set hours, never volumes (features.md §6.7: automation-started calls are an offer without proof) |
| 4-2 | 4 Odanta Voice | 14 | It says it's an AI, books the visit, and hands over to your team. | AI-02, AI-07 | AG-P28's rule, shown on screen by the disclosure line |
| 5-1 | 5 Calendar | 8 | It lands in your calendar. Drag to move. | FD-01, FD-05 | "It" is the booking from the call |
| 6-1 | 6 Patients | 7 | Alerts, family and history for every patient. | PT-06, PT-07, PT-11 | alerts show what was recorded, never a judgement |
| 7-1 | 7 Chart and plan | 9 | Chart the teeth, plan the treatment, send the estimate. | CH-01, TP-01, TP-04 | the dentist charts; nothing detects or suggests |
| 8-1 | 8 Bills | 9 | Take an advance, then part payments. Balance? Always clear. | BL-03 to BL-05 | the founder's money view |
| 9-1 | 9 Accounts | 8 | Expenses, money owed and profit, in one view. | AC-02, AC-03, AC-06 | |
| 10-1 | 10 Stock | 7 | Medicine stock and expiry dates, in view. | IN-01, IN-02, IN-05 | |
| 11-1 | 11 Automations | 13 | Automations send reminders and next-visit follow-ups by WhatsApp, SMS, email or AI call. | AU-01 to AU-04, CM-01 to CM-03, AR-06, AR-07 | the founder's route |
| 12-1 | 12 Ask Odanta | 17 | Ask Odanta: who missed a recall? It answers from your records, and acts only when you confirm. | AI-01, SE-11 | answers come from the clinic's records; actions after a confirmation |
| 13-1 | 13 Patient app | 9 | Patients get their own app: visits, prescriptions and bills. | PP-01 to PP-05, PP-13 | an app that installs from the browser (the page says so) |
| 14-1 | 14 End | 6 | Built for your clinic, by Marketlube. | | the build is ours to make; no client claimed |
| 14-2 | 14 End | 4 | Start your project today. | | |

**Direction text for every request** (adapted from SafarDesk's `DIRECTION` in `vo/tts.py`): "Voice direction (do not read this part aloud): an American, very excited, high-energy promo announcer for a fast, modern software product, with a big smile in the voice; fast and punchy, every single word crisp and clear; bright, lifted endings, no vocal fry, no trailing breath, no added words. Say 'Odanta' as oh-DAN-tuh, stress on DAN, with a clear D. Say 'Marketlube' as one word, MAR-ket-loob, ending on a clearly voiced B. Say 'AI' and 'SMS' as letters. 'Balance? Always clear.': a quick rising question, then a confident answer. Read each line as its own line, with a short half-second pause between lines."

### 8.4 Scene by scene, with the keyframe zooms

The grid is "Razor Edge" at its own tempo, 121.998 BPM (beat 0.4918 s, bar 1.9672 s). Scene lengths are whole beats; the drop lands on the dashboard reveal (bar 4), and Odanta Voice (bar 8), Automations (bar 24), Ask Odanta (bar 27) and the end card (bar 33) start on downbeats. Times are **draft estimates** from `cut_list.py` at 2.92 words a second; the sync step re-keys every move to the recorded voice's measured word onsets (`onset_ms`, which SafarDesk's check step found more accurate than the speech-to-text word times, which ran up to 0.24 s late). "Ring only" means the subject gets a ring while the camera holds.

| # | Time (s), beats, start | Screen | Zooms, keyed to the word (about) | On-screen moves | Label · effects |
|---|---|---|---|---|---|
| 1 | 0.00 to 5.90 · 12 · bar 1 | Title card | none | The mark builds on the beat: crown drops (0.49 s), roots rise (0.98 s), the white wordmark lands on "Odanta" (about 0.6 s); the tagline types in periwinkle on "from the first call to the next visit" (about 2.3 to 4.5 s) | none · tap_soft_low on the crown, tap_soft_mid on the roots; the music's build, then the drop at 5.90 |
| 2 | 5.90 to 9.84 · 8 · bar 4 (drop) | Clinic dashboard | "chair" 6.5: Chairs now ×1.8 · "visit" 7.2: the dashed visits card ×2.0 · "collections" 7.9: Collected today ×2.1 (pans at one scale, not zoom out and in) | The frame rises into place on the drop (0.3 s); 34 counts up and the status bar fills; ₹48,350 counts up with its UPI, cash and card split | "Clinic dashboard" · zoom_in_1, count ticks |
| 3 | 9.84 to 13.77 · 8 · bar 6 | Today's follow-ups widget | "follow-up" 10.5: the widget ×1.7, held · ring only: Confirm 12 (11.1), Recalls 18 (11.5), Payments 7 (12.2) | On the All tab, a cursor taps "Let AI call now" on Bindu Ramesh's row (today's 5:00 pm root canal, not confirmed) at about 12.9; the chip turns to "AI calling…" (the bridge into scene 4) | "Today's follow-ups" · tap_soft_mid ×3 on the tabs, toggle_on on the tap |
| 4 | 13.77 to 23.12 · 19 · bar 8 (lift) | **Odanta Voice** (AI receptionist) | "answers" 14.7: the live call card ×1.6 · "makes" 15.8: the Lined up list ×1.6 · "says" 17.6: the AI's opening line ×2.0 · "books" 19.0: What it's doing ×1.9 · "hands" 20.3: Take over the call ×2.1, then a pull back to ×1.4 on today's calls with Aysha Hiba's handed-over row ringed (about 21.4) | Mint wipe on the downbeat; the mint identity block with the five rounded waveform bars moving (brand.md §9); the transcript types in line by line; "Booked 4:30 pm, Chair 3, Dr. Joel" lands; details in §8.5 | "Odanta Voice · AI receptionist" + "Sample call" · phone_ring_soft (new) on the cut, soft ticks as the transcript types (12 dB under the voice), success_ping_1 on "Booked", tap_soft_high on Take over |
| 5 | 23.12 to 26.56 · 7 · bar 12, beat 4 | Calendar, by chair | "lands" 23.7: Chair 3's column ×1.5 · "Drag" 25.1: Aysha's 3:00 pm consult ×1.8, following it to 6:30 pm | Haris's block drops into 4:30 pm with its periwinkle "AI" tag; the cursor lifts Aysha's block (a ghost stays), valid slots tint, a rose outline flashes as it passes the busy 6:00, it drops at 6:30 pm in Chair 1; toast "Moved to 6:30 pm. Send Aysha a WhatsApp?" | "Calendar" · tap_soft_low, drag_lift and drag_drop (new), success_ping_2 |
| 6 | 26.56 to 30.00 · 7 · bar 14, beat 3 | Patients: list and Athira's profile | "Alerts" 26.8: the bento profile ×1.6 (identity, alerts and family cards in frame) · ring only: "family" 27.2 · "history" 27.9: the visits timeline ×1.8 | The rose "Allergy: penicillin" chip rings; "Tony Varghese, husband · Ivana Tony, daughter, 7" lands; the timeline lists 26 Oct, 19 Oct, 12 Oct (X-ray placeholder) and 10 Apr | "Patients" · zoom_in_2, tap_soft_mid |
| 7 | 30.00 to 33.93 · 8 · bar 16, beat 2 | Chart and treatment plan | "teeth" 31.0: the lower arch ×1.9 · "treatment" 32.0: the plan steps ×1.8 · "estimate" 33.0: ₹18,500 and Send estimate ×2.0 | The cursor taps 36; its panel opens ("Root canal finished 19 Oct · Crown prepared 26 Oct"); Step 1 Done, Step 2 In progress; toast "Estimate sent on WhatsApp" | "Chart and plan" · tap_soft_high, count ticks, send_pop (new) |
| 8 | 33.93 to 37.87 · 8 · bar 18, beat 2 | Bills: invoice INV-2026-1043 | "advance" 34.9: the advance line, ₹5,000 by UPI ×2.0 · "part" 35.6: Record a payment ×1.9 · "Balance" 36.3: the balance ×2.2 | ₹6,000 by card is recorded; the paid bar grows to 59%; the balance counts down ₹13,500 to ₹7,500, "due at the crown fit, 3 Nov" | "Bills" · success_ping_2, count ticks |
| 9 | 37.87 to 41.31 · 7 · bar 20, beat 2 | Bills and accounts | "Expenses" 38.1: September's expenses donut ×1.8 · "owed" 38.8: money owed by age, ₹4,58,800 ×1.8 · "profit" 39.5: profit ₹2,23,900 (16.4%) ×1.9 | The donut and the age bar draw; profit counts up | "Accounts" · zoom_in_1, count ticks |
| 10 | 41.31 to 45.25 · 8 · bar 22 | Stock | "Medicine" 41.6: the stock table ×1.4 · "expiry" 42.6: Use these first ×1.9 | Composite A2 shows "Low"; lignocaine batch LA2409 turns amber, "25 days left" (20 Nov); draft order PO-2026-118 peeks in | "Stock" · tap_soft_mid |
| 11 | 45.25 to 51.15 · 12 · bar 24 | Automations (`/automations`) | "reminders" 46.2: the rules list ×1.5 · "next-visit" 46.9: the "Next step not booked" card ×1.6 · "WhatsApp" 47.9: the channel chips ×1.6 · "AI" 49.3: the Confirm visits flow's AI call step ×2.0 | Switches sit on; the chips ring in turn (WhatsApp, SMS, Email, AI call); the flow's steps light in order; the AI call step reads "AI call · 9 am to 6 pm · says it is an AI and that the call is recorded"; three run-log lines land (about 50.0 to 51.0) | "Automations" · tap_soft ×3, toggle_on; a drum fill into the downbeat |
| 12 | 51.15 to 58.53 · 15 · bar 27 (lift) | **Ask Odanta** (AI assistant) | "Ask" 51.4: the input ×1.8 · "answers" 53.8: the "What I looked up" line ×2.0 · "confirm" 56.9: Confirm ×2.2 | Periwinkle wipe on the downbeat; the question types in; a "Looking up: visits, recalls" chip; the answer and its table land; the confirm card slides up; the cursor taps Confirm on the word; "Done. 6 calls lined up for 10:00 am." Details in §8.5 | "Ask Odanta · AI assistant" · ticks as the question types, tap_soft_high, success_ping_1 |
| 13 | 58.53 to 62.95 · 9 · bar 30, beat 4 | Patient app (phone scene) | "own" 59.8: the next visit block ×1.4 · "prescriptions" 60.9: the prescription card ×1.6 · "bills" 61.5: the bill ×1.5 | Big words on the left in step with the voice: "Their visits." "Their prescriptions." "Their bills."; the phone: Home (3 Nov, Confirm), Records (RX-2026-0877 with PDF, Share, Save), Bills (₹7,500 due 3 Nov, Pay) | "Patient app" · tap_soft ×3 |
| 14 | 62.95 to 67.87 · 10 · bar 33 (final hit) | End card | none | The Odanta lockup on charcoal with the tagline (about 1.6 s), then Marketlube's navy card: "Built for your clinic, by Marketlube" and "marketlube.in"; held to the end | none · endcard_hit; nothing on "Marketlube" |

**Film:** 67.87 s, 138 beats. In `films.ts` it is 68 seconds.

### 8.5 The two AI moments, in detail

**Odanta Voice (scene 4, 9.35 s).** The receptionist screen of screens.md §5.12, with brand.md's call opening.
- On the cut: the mint identity block reads "Odanta Voice · On · answers 8:00 am to 8:00 pm · hands over to the front desk"; the live call card shows "New caller · +91 98••• ••731 · English" with the five-bar waveform moving (the root-pill shape, brand.md §9).
- On "makes them too": the Lined up list, which shows service calls to the clinic's own patients only, inside the window: "1:00 pm Bindu Ramesh, confirm today's visit · 3:00 pm Navas K, balance · 5:00 pm tomorrow's 9 unconfirmed visits".
- On "says it's an AI": the AI's first line types in, with brand.md §9's opening (the clinic's name, never "Odanta"): "Hello, this is the AI assistant for Sample Dental Clinic. This call is recorded." with "AI assistant" and "recorded" ringed. The caller's and the AI's next lines follow as text (screens.md §5.12: a cleaning this evening, "4:30 or 5:00 pm", "Haris", the WhatsApp opt-in asked on the call).
- On "books the visit": the "What it's doing" panel ticks: Understood "Book a cleaning, this evening" · Checked "2 free times with Dr. Joel" · Booked "4:30 pm, Chair 3, Dr. Joel" · Consent "WhatsApp opt-in on this call (recorded)" · Queued "WhatsApp: visit_booked".
- On "hands over to your team": the charcoal "Take over the call" button, then today's calls with Aysha Hiba's row ringed: "Wisdom tooth pain for two days · Handed to the front desk (pain)". This is the honesty point: pain, bleeding, an injury, a complaint or uncertainty go to a person.
- No second voice: the call is a transcript labelled "Sample call" (decision C20), so nobody takes it for a recording of a real patient.

**Ask Odanta (scene 12, 7.38 s).** The assistant screen of screens.md §5.13.
- The input types "Who missed their cleaning recall this month?" (screens.md's canned question; the voice says the short form).
- The answer card: "18 patients were due for a cleaning between 1 and 26 October and haven't booked. 6 of them got a WhatsApp reminder and didn't reply." The table shows Arun Pillai and five more, then "12 more".
- On "answers from your records": the slate line "What I looked up: patients with a cleaning recall due 1 to 26 Oct 2026 · no visit booked · Kakkanad" (Xale's "shows what it looked up" pattern, AG-P6).
- On "acts only when you confirm": the confirm card reads "Call 6 patients tomorrow, Tue 27 Oct, between 10 am and 12 pm, about their cleaning recall. All 6 agreed to reminder calls. The receptionist says it is an AI and offers the next free times." The cursor taps the charcoal Confirm on the word; the card turns to "Done. 6 calls lined up for 10:00 am."
- The guardrail line stays in view under the input: "Answers come from your clinic's records. Odanta does not give medical advice."

**Automations and the follow-up widget** (the founder's other two additions) get scenes 11 and 3, with the founder's words in the voice-over ("next-visit follow-ups", "WhatsApp, SMS, email or AI call", "one follow-up list").

### 8.6 Zoom and motion rules

- Each move is a fast ease-out over about 0.38 s (SafarDesk's `camAt` feel; `cubic-bezier(0.16, 1, 0.3, 1)` as the reference), starting about 0.06 s before the word's `onset_ms`, then a hold with a slow 2% drift.
- At least 0.6 s between two camera moves. Where two keys fall closer, the second becomes a ring on the same shot.
- Scale at most ×2.2, so text stays sharp and in frame. The screens are DOM and SVG, so text re-renders crisp at any scale.
- Counters count up once; charts draw once; the cursor is a plain charcoal arrow; tap pops follow SafarDesk's effect cues.
- The camera returns to wide only with a cut on a beat, or a 0.3 s ease when the next shot is wide.
- Every visible string comes from `data.ts` and the kit, so the film can never show a figure the viewer does not.

### 8.7 Voice: Gemini Puck in one batch, inside the free quota

**Folder:** `~/marketlube-video/odanta-tour/` (a sibling of `safardesk-tour/`, which is never edited): `vo/`, `music/`, `sfx/`, `check/`, `README.md`. The scripts are copies of SafarDesk's: `vo/tts.py`, `check.py`, `brand_check.py`, `build.py`; `check/measure.py`, `beat_check.py`, `test_mix.py`, `ears.py`, `onsets.py`. Each copy gets the new lines and direction, plus a small `chunk` command in `tts.py`.

**Model and voice:** `gemini-3.8-flash-tts`, voice Puck (Marketlube's brand voice: the brand films and SafarDesk's tour), through `scripts/vo_gemini.py`'s endpoint and `.env` key reader. The key is never printed, and requests are spaced 21 s apart.

**When the quota resets (checked today):** Google's "Rate limits" page (ai.google.dev, last updated 9 Oct 2026 UTC, read 11 Oct 03:12 IST) says: "Requests per day (RPD) quotas reset at midnight Pacific time." US daylight time runs until 1 Nov 2026, so midnight Pacific is **12:30 IST until 31 Oct and 13:30 IST from 1 Nov**. SafarDesk used up the quota on 10 Oct at about 15:30 IST (03:00 on 10 Oct Pacific), inside the Pacific day that ends at **12:30 IST on 11 Oct**. The "about 05:30 IST" in SafarDesk's `vo/README.md` and `check.md`, in `.claude/wf-resume/dental-build.js` and in TASKS T22 is midnight UTC, which Google's page does not say. The same page says "Limits vary depending on the specific model being used", which fits SafarDesk's note of about 10 requests a day per model.

**The batch (10 requests on one model, all in one sitting, about 4 minutes):**

| Request | What | Why |
|---|---|---|
| R1 | The full read: all 16 lines in one request, with half-second pauses | Every line exists after one call, in one energy; it is the fallback set (`build.py cut`, as SafarDesk's 10-1 came from its full read). It is also the probe: a per-day 429 stops `tts.py` cleanly (exit code 3), with nothing wasted |
| R2 | Chunk: 1-1, 2-1, 3-1 | The opening, with the first "Odanta" |
| R3 | Chunk: 4-1, 4-2 | Odanta Voice |
| R4 | Chunk: 5-1, 6-1, 7-1, 8-1, 9-1, 10-1 | The six short product lines |
| R5 | Chunk: 11-1, 12-1 | Automations and Ask Odanta |
| R6 | Chunk: 13-1, 14-1, 14-2 | The app and the end line with "Marketlube" |
| R7 to R10 | Reserve | Re-takes of any line that fails a check: brand lines first (1-1, 4-1, 12-1, 14-1) |

Chunk takes are cut at their pauses by `build.py cut`. If a chunk reads a line twice (SafarDesk's 6-1 did), the first read is used.

**Checks (local only; nothing is played aloud):**
- Both ears, Parakeet TDT-CTC 110M and Whisper large-v3-turbo 4-bit, run with `HF_HUB_OFFLINE=1`: every word on every line, clean, in the test mix, through a small-speaker filter (300 Hz to 7 kHz) and under the music.
- `brand_check.py`: "Odanta" against "Atlanta", "Adanta", "Odonta", "O'Dante" and "Oh Danta" must win by at least +1.5 in all four conditions (SafarDesk's "SafarDesk" passed at +1.7 clean and +2.0 in the mix). "Marketlube" against "Market Loop" and "Market Lube" must win by at least +3 (SafarDesk reached +6.3 to +7.4 after its fix).
- If "Marketlube" fails, splice "Marketlube." from the same voice and model's 3 Oct CTA take (`shared/vo/gemini/cta__Puck.wav`) after a 0.16 s beat, as `check/make_10_2_take.py` did. A failing "Odanta" gets a re-take from the reserve, then a splice from the best passing take.
- `build.py` picks the best checked take per line, trims, normalises each line to SafarDesk's -17.3 LUFS and writes `lines/`, `timings.json` and the timeline. `check/onsets.py --apply` then adds `onset_ms`, which the zooms are keyed to. Run it again after any rebuild.
- `measure.py`: loudness, peaks, clicks, pauses inside lines (at most about 0.4 s), the pitch range per line (energy), and the truth scan (no digits, dashes, banned words or medical words).

**If the quota has not reset when the voice step runs** (likely before 12:30 IST), decision C17:
1. **Second model, same voice (default):** run R1 on the next TTS model the key lists (`check/tts-models.json`: `gemini-3.1-flash-tts-preview`, then `gemini-2.5-pro-preview-tts`, then `gemini-3.8-flash-lite-tts`), each with its own daily quota. Keep the first model whose full read passes both ears, the brand margins and a **timbre match** against SafarDesk's Puck read: median pitch within ±10% of 190 Hz, median spectral centroid within ±15% of 1,417 Hz, and a pitch range of at least 12 semitones across the read (SafarDesk's was 14.4). Then use R2 to R10 on that model. The founder listens once when he wakes (he approved Puck); if it does not sound like Puck to him, re-record on `gemini-3.8-flash-tts` after 12:30 IST.
2. **Wait** for 12:30 IST if no second model passes. The page work continues meanwhile.
3. **Kokoro (`tts.py kokoro`, Kokoro-82M, `am_puck`, speed 1.15)** is the scratch voice that times the screens and the tour before the real read (`vo/timings-scratch.json`, made by the audio-prep lane). It is never in the published film: it is a different voice from the brand's Puck, and lines from two engines are never mixed in one film.
4. No agent turns on paid Gemini usage (billing is the founder's).

### 8.8 Music: a licensed high-energy bed of its own

- **Pick: "Razor Edge" by Michael Ramir C.** (Mixkit 1280, EDM, 1:44, no vocals). It is already in `shared/music/candidates/` with its analysis: 121.998 BPM on the kick grid, used at its own tempo with no stretch. Download page `https://mixkit.co/free-stock-music/download/1280/`, MP3 `https://assets.mixkit.co/music/1280/1280.mp3`. No Marketlube video uses it yet (the brand films use 190, VONA 1001, SafarDesk 1062), so Odanta gets its own sound, as the build script asks ("118 to 128 BPM, preferably not Friday Routine").
- **The ear's verdict was split:** the Gemini ear (gemini-3.5-flash, 10 Oct) ranked it first in round 2 ("Sleek, punchy tech-house beat with driving synth bass that fits modern SaaS software perfectly", 9.0) and third in round 1 ("overly complex mid-frequency leads overwhelm spoken voice", 6.8). So it stays only if the test mix passes both ears with the voice-band dip. **Fallback:** "Friday Routine" (1062) rebuilt at 68 s with `music/scripts/build_bed.py`. It is proven under Puck, but the two tours would then sound alike.
- **Structure, built to the cut list** (with SafarDesk's builder and spec method):
  - bars 1 to 3: a build under the title card, the track's intro bassline and hats with a riser;
  - **the drop on bar 4 (5.90 s)**, on the dashboard reveal;
  - drive through bar 32;
  - **lifts** (the riser's last eighth into a phrase downbeat, SafarDesk's move) into **bar 8 (13.77 s, Odanta Voice)** and **bar 27 (51.15 s, Ask Odanta)**, and a drum fill into bar 24 (45.25 s, Automations);
  - under bars 8 to 12 and 27 to 30, the track's leadless texture where the structure allows (its 00:42 section: "lead synth drops out, steady bass and drum rhythm"), so the two AI lines sit in clear space;
  - **the final hit on bar 33 (62.95 s)**, rung out by about 64.5 s, so "Built for your clinic, by Marketlube" is heard nearly dry.
- **Files:** `music/bed-68s.wav` (48 kHz, 24-bit stereo, -3.1 dBTP, about -17 LUFS), `beats.json` (every beat and bar with frames at 30 and 60 fps, the drop, the lifts, the fill, the hit, the cuts), QA by `qa_bed.py`, and `LICENCE.md` (source URLs, file hash, the terms, the edits).
- **Licence:** Mixkit Stock Music Free License. Allowed: web and social video and online marketing. Not allowed: TV or radio, or registering the music with any rights service such as YouTube Content ID. Attribution is not required.

### 8.9 Effects and the mix

- **Effects:** SafarDesk's 14 are copied with their `manifest.json` gains (tap_soft_low, tap_soft_mid, tap_soft_high, toggle_on, toggle_off, success_ping_1, success_ping_2, count_tick_1, count_tick_2, zoom_in_1, zoom_in_2, zoom_out_1, zoom_out_2, endcard_hit). Four new files are made in code from the Marketlube SFX palette (`shared/sfx`; no samples, no app's sounds): `phone_ring_soft` (two soft two-tone pulses, about 0.7 s, unlike any phone maker's ringtone), `send_pop`, `drag_lift` and `drag_drop`.
- **Mix (SafarDesk's, which passed both ears):**
  - the voice at -16 LUFS;
  - the bed at -16.5 LUFS before ducking, ducked 9 dB (look-ahead 50 ms, attack 30 ms, release 400 ms), plus a further 5 dB dip from 250 Hz to 4 kHz while the voice speaks (attack 15 ms, release 200 ms);
  - effects about 6 dB under the voice, with nothing on "Odanta" or "Marketlube" and no ticks on the ends of words;
  - the master at -16 LUFS, with true peak at -1 dBTP or lower (SafarDesk's was -1.7 dBTP with no limiting).

### 8.10 Recording, encodes and the embed

- **Stage:** `DentalTour.tsx` and `tour-timeline.ts` (from `vo/timings.json` `onset_ms` and `music/beats.json`) on the dev stage `/dev/proposal-tour?kit=dental`. It returns 404 in production, as now, and exposes `window.__tourSeek(ms)`, `__tourDuration`, `__tourReady` and `__tourEvents`.
- **Record:**
  - one muted Chrome (`--mute-audio` and a volume-0 init script) at 1280 by 720, device scale 1.5 (1920 by 1080 frames);
  - 60 fps (30 fps if 60 would take longer than 15 minutes): about 4,072 frames;
  - frames saved as JPEG at about 92% quality (about 1.5 GB) or piped straight into ffmpeg; **never PNG**, which would need 6 GB or more, with 11 GB free on the Mac at 03:15 IST;
  - the run goes through `bin/heavy`, and the frames are deleted after the encode;
  - the tour's event times (taps, ticks, typing, zooms) are exported for the effects.
- **Encodes** (SafarDesk's settings):
  - 1080p: H.264 High, yuv420p, CRF about 21, `+faststart`, AAC 160 kbps (about 28 MB, scaled from SafarDesk's 24.4 MB for 58 s);
  - 720p: CRF about 23, AAC 128 kbps (about 14 MB);
  - poster: a JPEG at about 82%, the dashboard at rest with every figure counted in (render `t` = 9.8 s with the camera reset);
  - captions: WebVTT from the 16 lines at their onsets.
- **Files:** `public/proposals/dental-clinic-management-software-tour-16x9.mp4`, `-tour-16x9-720.mp4`, `-tour-16x9.jpg` and `-tour.en.vtt`.
- **Embed:**
  - `films.ts` gets `odantaTour`: id `odanta-tour`, title "Odanta product tour", 68 seconds, `wide` 1920 by 1080 with the poster, `wideLite` and `captions`, and no narrow cut, as SafarDesk;
  - FilmPlayer through the kit, labelled "Sample data" and "AI voice-over", with the caption "Sample screens with made-up data. The voice-over is AI-made.";
  - the VideoObject in `src/lib/video-objects.ts`, which feeds `/sitemap-videos.xml`: name "Odanta tour: dental clinic management software" (46 characters), the measured description (157 characters, appendix), `thumbnailUrl` the poster, `contentUrl` the 1080p file, `duration` PT1M8S, and `uploadDate` a full ISO date with +05:30.

### 8.11 Checks before the film ships

- Both encodes: ffprobe streams; durations equal within 40 ms; the 1080p file under 32 MB.
- Audio: ebur128 at -16 LUFS ±0.5 and true peak at -1 dBTP or lower; both ears hear all 149 words on the final audio track; the brand margins (§8.7) hold in the final mix.
- Captions: within 0.1 s of the onsets, and spelled as the script (including "Odanta").
- A contact sheet, read with the Read tool: one frame per scene at its hold, plus three frames from each AI moment. Every string is checked for typos and banned words, "Sample data" is checked on every product frame, the transcript's disclosure line is checked, and no white text may sit on periwinkle or mint.
- The poster shows every figure counted in.
- On the page, in one muted browser at 390 and 1440: the poster, muted autoplay on view, the sound button, CC and "Watch full screen". Nothing is played aloud, and no WhatsApp, phone or email link is clicked.

### 8.12 If the real read runs long or short

- **Longer than 70 s:** trim in this order:
  - give the two AI holds back (about 1 s);
  - shorten the end card to 9 beats;
  - merge Stock into Accounts with the shorter line "Expenses, profit and medicine stock, in one view." (2 to 3 s; screens.md §9.2 offers the same merge).
- **Shorter than 60 s:** add beats of air to the AI scenes and the calendar drag.
- Either way, every scene start stays on a beat, and the three AI scenes and the end card stay on downbeats.

---

## 9. The build plan for parallel agents

### 9.1 How SafarDesk was built, and how this differs

- **SafarDesk (10 Oct 2026):** the go was at 14:00, and the page went live at 16:57, about 3 hours. The build ran facts, proof and brand, route and template, and screens and tour in parallel; then content; then integration with the PDF; then two verifiers, a fix and a final check. Audio prep started at 15:20 and the sync at 16:35, and the narrated tour went live at 18:07, about 4 hours from the go.
- **SafarDesk's scale:** 9 screens and 7 modules, one page, a 19-page PDF (1.2 MB) and a 58 s film (24.4 MB, and 12.1 MB at 720p).
- **This build is about twice that:**
  - 10 viewer screens out of 17 specified, with harder interactions (the calendar drag, the chat chips, rule switches, the live call);
  - a 14-scene film;
  - five contract additions;
  - price lint changes for seven currencies;
  - a new proposal-family lint;
  - up to four posts.
- **The workflow already exists:** `.claude/wf-resume/dental-build.js`, with args `{sp, main, wt, video, plan, base}`. It runs in the worktree `.claude/worktrees/dental` (branch `feat/dental` at 80e8d1e), with a shared `next dev` on :3640 and the reviewers' server on :3581. Its steps match the lanes below. Two lines need correcting before its voice step runs: the 05:30 IST reset (§8.7), and three verify lanes against the two reviewers named here. Three lanes also work if the "SEO and doorways" lane stays light.

### 9.2 Ground rules for every agent

- Work only in `.claude/worktrees/dental`. Never touch the main checkout, other worktrees (push 24b builds in `sw-24b`), or `src/components/proposals/transport/` (SafarDesk, live).
- Heavy jobs (tsc, next build, Playwright or Chrome, ffmpeg runs over a minute) go through `bin/heavy`, which has two slots, with the memory guard: wait while `memory_pressure` shows free memory under 20% or the 1-minute load is over 12. Never more than two heavy jobs at once on the 8 GB Mac.
- At most one browser per agent, always muted (`--mute-audio` and a volume-0 init script). Never WebKit for media. Never click tel:, mailto: or WhatsApp links ("Start this project" is a wa.me link).
- Edit only your own files. Commit with `git commit -m "<message>" -- <paths>`, never `git add -A`; messages end with the co-author line.
- Keep a progress log per agent in the scratchpad, read first on any re-run.
- Keep `caffeinate` running, with the Mac on power and the lid open. Check the disk before builds and before recording. Delete LIVE snapshots and frames after their gates.

### 9.3 Lanes

| Step | Lane | Agents (heavy?) | Makes | Owns (no one else edits) | Done when |
|---|---|---|---|---|---|
| 0 Scope | Manifest | 1 (light) | the build manifest: every decision at its default (§11), the file owners, the copy facts with their sources (rules.md), this release's post list, the sample-data constants, `PRODUCT = "Odanta"` | `docs/research/dental-2026-10-11/build-manifest.md` | every lane can start without asking |
| 1 Foundation | A Facts and assets | 1 (light) | the mark and lockups from `brand-logo/` as SVG, the share-card art, the brand tokens (brand.md §6.7), the consent register row (Xale lines only; no Skymark on this page, C19), the Malayalam strings list for the founder's check | `public/proposals/dental-clinic-management-software/*.svg`, `src/components/proposals/dental/logo.tsx`, one row in `docs/CONSENT-REGISTER.md` | committed; the register row matches §12.1 |
| | B Route and template | 1 (light; tsc through heavy) | the contract additions (`kind`, `brand`, `prices`, `ai`, `markets`), kind-aware sections, `ProductBar`, `AiSection`, `MarketsSection`, the "From" price block, seven currencies, Offers with `minPrice`, the price lint and the proposal-family lint, the `/pricing` rows, llms.txt, the hub and share card, kits loaded with `next/dynamic` | `src/content/proposals/types.ts`, `index.ts`; `src/content/prices.ts`; `src/lib/price.ts`, `offers.ts`; `src/app/proposals/**` (not the content file); `src/app/llms.txt/route.ts`; `src/app/pricing/page.tsx`; `scripts/lib/it-lint.mjs`; `scripts/seo-lint.mjs`; `scripts/proposals.test.mjs`; `scripts/it-services.test.mjs` | SafarDesk renders byte for byte; the new tests pass |
| | C UI kit | 1 (heavy: dev server and one browser) | the kit's base: the tokens CSS, the atoms (StatusChip, VisitBlock, Avatar, ToothGlyph, AlertBox, FlowStep, ChatBubble, ConfirmCard, TranscriptLine, MaskedPhone, Inr), formats (Indian grouping by hand; three-decimal dinars), charts (Bars, Donut and Spark copied; Gauge, StackBar, SteppedBars, WeekStrip and MiniMonth new), frames, the app shell (the charcoal rail, the top bar), `data.ts` from screens.md §4 with the consistency fixes of §12.3, and its sums test | `src/components/proposals/dental/{index.ts, data.ts, format.ts, dental.module.css, kit.tsx, charts.tsx, frames.tsx}`, `scripts/dental-kit.test.mjs` | the atoms render at 390 to 1440; the sums test passes; the palette validator passes in light and dark |
| | D Page content | 1 (light) | the content file: sections, the "No clinic runs Odanta yet" line, the AI blocks (does and never), the country table, price ids (never typed prices), the questions, the timeline, the payment terms | `src/content/proposals/dental-clinic-management-software.ts` | the honesty patterns and the dash check pass |
| | E Audio prep | 1 (light; no Gemini) | `~/marketlube-video/odanta-tour/`: the script and direction, `tts.py` with `chunk`, the bed with `beats.json` and `LICENCE.md`, the 18 effect files, the Kokoro scratch voice and `vo/timings-scratch.json` | that folder | the bed passes `qa_bed.py`; the scratch timings exist |
| 2 Product UI and tour | F Screens, group A | 1 (heavy) | the dashboard with the follow-up widget, the calendar with the booking drawer and the drag, the patients list and profile | `office-a.tsx` | each screen at 1280 and inside the viewer at 390, 768 and 1440, with "Sample data" |
| | G Screens, group C (the AI) | 1 (heavy, beside F) | Ask Odanta, Odanta Voice, Automations | `office-c.tsx` | every canned answer equals the rows it cites; the disclosure strings are present |
| | H Screens, group B | 1 (heavy, after F or G) | the chart and plan, the bills and accounts with the invoice sheet, the stock | `office-b.tsx` | as F |
| | I Phone | 1 (heavy, after F or G) | the patient app | `phone.tsx` | as F |
| | J Viewer, print, tour | 1 (heavy) | `registry.tsx`; `DentalScreens.tsx` (roles, tabs, screens.md §8.3's interactions); `DentalScreensPrint.tsx`; `DentalTour.tsx` and `tour-timeline.ts` on the scratch timings; the dev stage's `?kit=dental`; a polish pass | those files, the CSS modules for the viewer, print and tour, and `src/app/dev/proposal-tour/page.tsx` | keyboard paths work; the tour plays end to end on the scratch timings |
| 3 Content | K and L Posts | 2 (light, beside step 2) | up to 4 posts from plan B's first wave, every figure re-checked at its source; one sentence in `clinic-marketing-kerala.md`; the software pillar's proposals line | `src/content/blog/<slug>.md` (their own); one line in `src/content/services.ts` | blog validation, the overlap and unique-facts checks, the price lint |
| 4 Voice and video | M Voice and film | 1 (heavy for recording and encodes) | the batch (§8.7), the checks, lines and timings; the timeline re-keyed; record, mix, encode, embed | `~/marketlube-video/odanta-tour/{vo, check}`; `tour-timeline.ts` (after J); `public/proposals/*-tour*`; `src/content/films.ts`; `src/lib/video-objects.ts` | every check in §8.11 passes |
| 5 Integration | N | 1 (heavy for builds) | the wiring, the links in, `scripts/routes.json`, the cutover markers, the test list in `package.json`, the docs rows; every lint and test; a LIVE snapshot build | those files; `docs/SEO-KEYWORDS.md`, `docs/SEO-BLOG-PLAN.md` and `docs/TASKS.md` rows | the build ends "seo-lint: all checks passed" |
| 6 PDF | O | 1 (heavy) | a LIVE build from the final commit, `next start` on :3581, `node scripts/proposal-pdf.mjs` for the slug, then a rebuild | `public/proposals/dental-clinic-management-software.pdf` | at most 24 A4 pages; SafarDesk's reprint is still 19 |
| 7 Review | R1 and R2 | 2 (R2 heavy) | §9.6 | their reports | must-fix lists with file and line |
| 8 Fix | P | 1 | one round, then a final check | the files the findings name | everything green |
| 9 Release | the main session | | §9.7 | | the live audit passes |

### 9.4 Files

**New:**
- `src/content/proposals/dental-clinic-management-software.ts`
- `src/components/proposals/dental/`: `index.ts`, `data.ts`, `format.ts`, `dental.module.css`, `kit.tsx`, `logo.tsx`, `charts.tsx`, `frames.tsx`, `office-a.tsx`, `office-b.tsx`, `office-c.tsx`, `phone.tsx`, `registry.tsx`, `DentalScreens.tsx`, `DentalScreensPrint.tsx`, `DentalTour.tsx`, `tour-timeline.ts`, `viewer.module.css`, `print.module.css`, `tour.module.css` (20 files; copied from SafarDesk's pattern, `transport/` untouched; no shared extraction tonight)
- `src/app/proposals/_components/ProductBar.tsx`
- `scripts/dental-kit.test.mjs`
- `public/proposals/dental-clinic-management-software/logo.svg`, `mark.svg`, `lockup-on-dark.svg`
- `public/proposals/dental-clinic-management-software.pdf`, `-tour-16x9.mp4`, `-tour-16x9-720.mp4`, `-tour-16x9.jpg`, `-tour.en.vtt`
- `src/content/blog/<slug>.md` for each post in this release (up to 4)
- `docs/research/dental-2026-10-11/` (the plan files and the build manifest)
- `~/marketlube-video/odanta-tour/`, outside the repo

**Changed:**
- `src/content/proposals/types.ts`, `index.ts`
- `src/content/prices.ts`, `src/lib/price.ts`, `src/lib/offers.ts`
- `src/app/proposals/_lib/proposal-seo.ts`
- `src/app/proposals/_components/ProposalSections.tsx`, `kits.tsx`, `proposal.css`
- `src/app/proposals/[slug]/page.tsx`, `[slug]/opengraph-image.tsx`, `src/app/proposals/page.tsx`
- `src/app/llms.txt/route.ts`, `src/app/pricing/page.tsx`
- `src/content/films.ts`, `src/lib/video-objects.ts`
- `src/app/dev/proposal-tour/page.tsx`
- `scripts/lib/it-lint.mjs`, `scripts/seo-lint.mjs`, `scripts/proposals.test.mjs`, `scripts/it-services.test.mjs`
- `scripts/routes.json`, `scripts/agent-tools/cutover-check.sh`, `package.json` (the test list)
- `src/content/services.ts` (one line), `src/content/blog/clinic-marketing-kerala.md` (one sentence, with its dated change line)
- `docs/CONSENT-REGISTER.md`, `docs/SEO-KEYWORDS.md`, `docs/SEO-BLOG-PLAN.md`, `docs/TASKS.md`, and later `docs/OVERNIGHT-RUNBOOK.md` (the release row)

### 9.5 Lints and tests

1. **`npm test`** (`node --experimental-strip-types --test ...`), with `scripts/dental-kit.test.mjs` added to the list in `package.json`.
   - **`proposals.test.mjs`:**
     - two proposals in the registry, and the hub still noindex;
     - the dental title, meta (140 to 160), H1, kicker and slug;
     - open-proposal wording never says "You asked for", "in your words", "in total" or "valid until";
     - every printed price equals prices.ts in all seven currencies, and every Gulf figure sits within -5% and +1% of the AED figure's dollar value;
     - Offers carry `minPrice`, never `price`;
     - the tour files exist, and the VideoObject is named "Odanta tour: ..." with a dated `uploadDate`;
     - "Sample data" appears in the screens and the tour;
     - the receptionist copy says it is an AI;
     - the honesty patterns of §12.1 never match.
   - **`it-services.test.mjs`:** "from KWD 400" passes, "from KWD 450" fails, and "from INR 1,00,000" is read; SafarDesk's path stays exempt, and the dental path is checked.
   - **`dental-kit.test.mjs`:** the sums hold:
     - 34 visits; 43 follow-ups (12 + 18 + 7 + 6); 23 calls (14 + 9), with the outcomes summing;
     - billed ₹12,48,600 = paid ₹9,32,100 + still to collect ₹3,16,500;
     - money owed ₹4,58,800 = ₹3,16,500 + ₹1,42,300 = the four age buckets;
     - profit ₹2,23,900 = ₹13,62,400 - ₹11,38,500; the shares sum to ₹2,08,600;
     - the seven balances sum to ₹99,700; Athira's bill adds up; PO-2026-118 is ₹16,900;
     - the low-stock flags match the reorder levels;
     - every canned AI answer equals the rows it cites.

     And these strings hold: no `[Product]` placeholder; no `tel:`, `mailto:` or `wa.me` href in the kit; the call window and retry limits in the data equal decision C22.
2. **`npm run build` on a LIVE snapshot:**
   - `validate-posts`;
   - `check-dashes` (no em dashes, no spaced en dashes);
   - `next build`;
   - `seo-lint`:
     - titles at most 60 characters; metas; one H1;
     - JSON-LD: Service with seven Offers using `minPrice`; a VideoObject with a dated `uploadDate`; never Product, SoftwareApplication, AggregateRating, Review or FAQPage on the proposal;
     - the proposal family: at most 20% shared 8-word sequences, and at least 5 unique facts;
     - the open proposal read as a price page.
3. **`npx tsc --noEmit`** through heavy.
4. **The palette validator** (the dataviz skill's `validate_palette.js`) on the seven chart slots, in light and dark.
5. **The audio checks** in `odanta-tour/check/` (§8.7, §8.11).
6. **Visual and access checks:**
   - screenshots at 390, 768 and 1440 of the page, the 10 viewer screens and the print sheets;
   - keyboard paths (both tablists; the calendar's "M" move); reduced motion;
   - brand.md §6.3's contrast pairs;
   - JavaScript per route for `/proposals/[slug]`, before and after, on both proposals.
7. **SafarDesk regression:** its page HTML differs only in how the kit loads; its PDF, reprinted to a scratch path, is still 19 pages; its tests are unchanged and pass.
8. **After the deploy:** `scripts/agent-tools/cutover-check.sh` (200, canonical, VideoObject, PDF 200, film files 200) and `indexnow-submit.mjs`.

### 9.6 Two reviewers and one fix round

Both reviewers share the production server on :3581 and return must-fix items and nits with the file and line for each.

- **R1, words, facts, prices, rules and SEO (light):**
  - reads the page, the PDF's text and the posts against the six stage files and their sources;
  - every figure traced to `data.ts` or a dated source; prices equal prices.ts in seven currencies;
  - §12.1's honesty rules and §12.2's call rules;
  - proof lines exactly as allowed (Xale in xale.in's words; no Skymark on this page);
  - doorway checks: unique facts, overlap, no place pages;
  - titles, metas, H1s and JSON-LD;
  - plain English: no em dashes, no "best", "top", "#1" or "studio";
  - Malayalam strings flagged unless checked.
- **R2, design, screens, film, PDF, access and speed (heavy, one muted browser):**
  - the page at 390, 768 and 1440; the 10 screens and their interactions;
  - the references' look: bento cards, pill tabs, the charcoal rail, solid blocks; no glass, glows, gradients, photos of people or ref-2's "AI Diagnosis";
  - no white text on periwinkle or mint;
  - the PDF (at most 24 pages, every sheet labelled);
  - the film (§8.11);
  - keyboard and reduced motion; the JavaScript weight; the SafarDesk regression.
- **Fix (one agent):**
  - fixes every must-fix and the safe nits, and re-checks each the way the reviewer did;
  - then the final check: a LIVE build, every lint and test, and re-made artefacts where their inputs changed (the PDF if page text changed, the film if a frame or line changed);
  - if a must-fix remains after this round, the release waits for the founder: no second unattended round on prices, rules or the voice.
- **The film's own review:** if the film is made after the page review (the 12:30 path), R2 reviews it alone, for about 30 minutes, before the final build.

### 9.7 Release (the main session, after the workflow)

1. Wait until push 24b is live (its target was 9 to 11 am on 11 Oct).
2. Merge `redesign/midnight` into `feat/dental`: the 24a lesson is that a branch cut before a deploy must merge it, or it reverts it live.
3. Make a LIVE build and deploy with `scripts/agent-tools/deploy-git.sh`.
4. Run the live audit (the cutover markers; the film plays muted; CC; the PDF answers 200; the JSON-LD).
5. Send IndexNow for the page, `/pricing` and the posts, and put the page first in that day's indexing plan (the Cowork prompt).
6. Update TASKS T22, the runbook row and the memory.
7. Stop :3581 and :3640, and delete the frames and snapshots.

### 9.8 Honest ETA

Assumes the build starts at about **03:45 IST** (S), runs unattended with the Mac awake, and keeps to two heavy jobs at a time.

| Step | Duration | Clock (IST, 11 Oct) |
|---|---|---|
| 0 Scope | 20 min | 03:45 to 04:05 |
| 1 Foundation (lanes A to E in parallel) | 1.5 to 2 h | 04:05 to 05:45 |
| 2 Screens, wave 1 (F and G) | 1 to 1.25 h | 05:45 to 07:00 |
| 2 Screens, wave 2 (H and I) | 1 to 1.25 h | 07:00 to 08:15 |
| 2 Viewer, print, tour component, polish (J) | 1 to 1.25 h | 08:15 to 09:30 |
| 3 Posts (K and L, light, alongside) | 3.5 to 4.5 h | 04:05 to 08:30 |
| 5 Integration | 45 min | 09:30 to 10:15 |
| 6 PDF and reviewers' server | 45 min | 10:15 to 11:00 |
| 7 Two reviewers (page) | 1 h | 11:00 to 12:00 |
| 8 Fix and final check (page) | 1 h | 12:00 to 13:00: **page release-ready** |
| 4 Film, path A (a second model passes at the voice step, about 06:00) | voice 40 min, then sync, record, mix and encode 2 h after J | 09:30 to 11:30; reviewed 11:30 to 12:00; in the 13:00 final build |
| 4 Film, path B (wait for the 12:30 reset) | voice 40 min; sync, record, mix and encode 1.75 h; film review 30 min; final build 30 min | 12:30 to 16:00 |
| 9 Release (after push 24b) | 45 min | **live about 13:45 (path A) or about 16:45 (path B)** |

- **Likely slips: add 1 to 2 hours.** An agent killed and re-run, a second fix item, push 24b's release moving, or the Mac sleeping. The tour's sync step alone took about 1.5 hours for SafarDesk.
- **So: most likely live between 14:00 and 17:00 IST on Sunday 11 Oct**, in one release with the narrated film (C16's default). TASKS T22's "target live late morning" assumed a 05:30 voice and should be updated.
- **The two-step option (C16):** the page goes live at about 13:45 with a music-only cut of the tour (the scratch-timed frames, the bed and the effects, labelled "Sample data"), and the narrated film replaces it at the same file names that afternoon. SafarDesk did exactly this on 10 Oct.
- **Posts:** at most four in this build. The rest follow as small releases of about 1 to 1.5 hours each, published when ready (the founder's 11 Oct rule).

---

## 11. Founder decisions, with defaults

Each default runs unless the founder says otherwise. The build reads these through the build manifest.

| # | Decision | Default | Other options, and what changes |
|---|---|---|---|
| C1 | **The name** | **Odanta** (oh-DAN-tuh): Greek *odont-* and Sanskrit and Malayalam *danta*, both "tooth"; the cleanest record of 20 names checked (brand.md). Before the voice batch, the founder says it once and confirms that no Malayalam or Tamil ear hears "oda-" as "broken". Never print odanta.com, .in or .app (registered by others); odanta.dental is free if a domain is ever needed. A trademark search in India (classes 9, 42, 44) and the Gulf before any paid launch or registration | **Amelo** (an enamel root; an Australian dental filing in classes 9, 42, 44) or **Thanaya** (Arabic for the front teeth; reads as a girl's name in Kerala). A rename changes one constant, the logo files and the content file; after the voice batch it also costs re-takes of the 3 lines that say it (quota) |
| C2 | **The URL** | `/proposals/dental-clinic-management-software`, an open proposal: no product name and no place in the slug, so a rename never needs a redirect | `/proposals/custom-dental-clinic-software` if Keyword Planner (seo.md §8) shows the hire phrase is bigger. Fixed before launch: a live slug changes only with a 301. Never `/products/<name>` (reads as shipped software beside Xale and ReelsBuddy) or a root URL |
| C3 | Title and meta | Title "Odanta: Dental Clinic Management Software" (41 characters; 54 with " \| Marketlube"). Meta: "Odanta is dental clinic software we build for your clinic: calendar, patient portal, billing, stock, WhatsApp reminders and an AI receptionist, from ₹1,00,000." (159). Both measured (appendix) | Plan B's words win if they differ; lock them after the Google read (seo.md §9). The site stage's "Custom Dental Clinic Software: Proposal and Price" (49) is the hire-phrase option |
| C4 | The honesty line near the top | "No clinic runs Odanta yet. This is the system we would build for yours: the design, the scope and the price are ready." | None: required by the house rules |
| C5 | **The core price** | **₹1,00,000 · AED 5,000 · QAR 5,000 · SAR 5,000 · KWD 400 · OMR 500 · BHD 500**, before GST or VAT. Fixed figures, never a live conversion; one Gulf value (India × 1.3, pricing.md rule 2) in each country's currency; dinars and rials rounded down, so every Gulf figure sits within -5% and +1% of the AED figure's dollar value; the KWD rate set from the Central Bank of Kuwait on the build day; reviewed 9 Jan 2027 | Higher Gulf figures (the list's ladder allows it). Any change goes into prices.ts only, never typed on a page |
| C6 | What ₹1,00,000 buys | One clinic, one branch, on the ready design: the calendar, patients, the chart, plans and estimates, prescriptions, billing with advances and part payments, money owed, expenses and profit, stock with batches and expiry, WhatsApp, SMS and email reminders, the Automations route with the starter rules, the follow-up widget, the patient portal (installs from the browser), roles, backups, and one import from Excel or the old software. **Delivery within 6 weeks**, a first working draft in about 7 to 10 days, and the first 3 months of hosting included (as SafarDesk) | 4 weeks, as SafarDesk promised for 7 modules, only once the base is built and reused (site.md risk 9). Outside the core: the AI add-ons, country packs, Arabic, store apps, more branches |
| C7 | Care | From ₹2,000 a month with hosting for one clinic, from month 4 (AED, QAR, SAR 500; KWD 40; OMR, BHD 50); message fees, call minutes and AI model use billed at cost in the clinic's name | Hosting billed at cost (the list's `AT_COST` line). A dedicated server is quoted |
| C8 | AI add-ons | The list's rows: the assistant from ₹1,50,000 (AED 8,000; KWD 650; OMR, BHD 800); the receptionist from ₹2,00,000 for its first call flow (AED 10,000; KWD 800; OMR, BHD 1,000), each further flow quoted, then a 30-day pilot | Dental-specific AI floors on the ready design (new rows and scope lines); or the AI inside the core price |
| C9 | Payment terms | 50% advance, 50% on completion and testing approval (SafarDesk's) | Milestones (for example 40, 40, 20) |
| C10 | `/pricing` | Both rows (`dental-core`, `dental-care`) in the CRM and ERP section, linked to the proposal | Not listed: then `/pricing`'s JSON-LD must leave them out |
| C11 | **Which places get pages** | **No product page for any place, ever** (doorways). Country guides as **posts**, each with at least 5 facts no sibling has (rules.md §11), at most 20% shared text, "not legal or tax advice", a checked-on date and the local price: **Kerala** (Kochi and Calicut in its title and sections), **Dubai and the UAE**, **Qatar**, **Kuwait** (the founder's places), and one **rules-by-country post** for Saudi Arabia, Oman and Bahrain. No Kochi-only or Calicut-only post: no rule differs from the rest of Kerala | The site stage's stricter set: one GCC guide with a section per country, split into a UAE or Saudi post only when Search Console shows 20 or more impressions in 28 days. Fold Qatar and Kuwait into the rules post if Keyword Planner shows no data for every Qatar or Kuwait phrase (seo.md DS4) |
| C12 | An "AI receptionist for dental clinics" post | **No**: a section on the page and in IT16 (D82; the AI page's own phrase; xale.in's territory) | seo.md's T7 post, checked against IT16 for overlap |
| C13 | **Arabic** | **Not now:** no Arabic page on marketlube.in, no Arabic interface or Arabic voice in the core, and no Arabic in the tour. Arabic and English documents (Dubai's consent forms, Saudi tax invoices, Kuwaiti invoices) are a scoped extra written with a native Arabic writer. The Arabic voice is offered only after a tested build (none is on file, AG-X9). Malayalam patient messages and prescription instructions are in the core for Kerala clinics, after the team checks them | An Arabic page after Keyword Planner measures the three Arabic phrases (seo.md DS6), with a native writer; never a machine translation |
| C14 | **Launch order: markets** | **India (Kerala) first**, every feature. **UAE:** the core and messages hosted in the UAE; the AI assistant and receptionist only once a UAE-hosted voice and model route is confirmed; Dubai's NABIDH and Abu Dhabi's Malaffi and ADHICS quoted as separate packs. **Saudi Arabia, Qatar, Kuwait, Oman, Bahrain:** the core and rule-based WhatsApp, SMS and email; **AI calls off** until the clinic's adviser and telecom provider confirm (§12.2) | A Gulf market opened earlier only with its own confirmed hosting and call rules |
| C15 | **Launch order: content** | The page (with its tour and PDF) first, with up to 4 posts that pass, from plan B's first wave; then the rest as each passes; the page first in that day's indexing plan | Everything together in one later release (the founder's "post it all together" of 8 Oct) |
| C16 | Release timing | **One release** when the narrated film is ready (§9.8) | **Two steps:** the page with a music-only tour first, the narrated film swapped in at the same file names the same day (SafarDesk, 10 Oct) |
| C17 | The voice, if Gemini's quota has not reset | A second Gemini TTS model with the same voice, Puck, only if it passes the ears, the brand margins and the timbre match (§8.7); otherwise wait for 12:30 IST. Kokoro only for timing | Always wait for `gemini-3.8-flash-tts` (the brand films' model) after 12:30 IST |
| C18 | The product font | **Outfit** (Google Fonts, open licence; single-storey a like Luxora; tabular figures measured), loaded only with the dental kit | Luxora Grotesk with paid licences (MyFonts: US$89 the family; a web licence per domain, so one for marketlube.in and one for each clinic's domain), or Figtree (screens.md's stand-in) |
| C19 | Skymark's AI receptionist on this page | **Not on this page:** its register row allows the AI page, one pointer sentence on the CRM page and `/pricing`, and G27d is open (as D81 decided for IT16 and IT10). One sentence links the AI page; Xale is quoted in xale.in's words | Add this page to Skymark's register row, using its approved sentence word for word |
| C20 | A heard sample of the receptionist in the tour | **No:** a transcript labelled "Sample call" | A 3-second sample in a second voice, labelled "Sample call" |
| C21 | The currency in the screens | Rupees (the Kochi set) only | Gulf data sets (AED for Dubai, QAR, KWD with three decimals), about half a day each |
| C22 | **The call window the page promises** | **9 am to 6 pm local time; an unanswered patient called at most once a day and twice a week; never again after a "no"; no promotional or offer calls by AI** (the UAE's rule as our floor everywhere, site.md §5). Answering incoming calls follows the clinic's hours | Two tries a day and three a week for Indian service calls (features.md's draft); the screens and data must then match the chosen numbers |

---

## 12. Risks and honesty rules

### 12.1 Honesty rules (every surface: the page, the screens, the tour, the PDF, the posts, the share card)

**Always:**
1. **No dental client yet.** Odanta is a system we build for a clinic from a ready design, scope and price. The page says "No clinic runs Odanta yet" near the top (C4). Proof is ours only: Xale (built by the team behind Marketlube) in xale.in's own words (AG-P1, P6, P8, P14 with P15 wherever "AI calling agent" appears, P16, P20, P28); ReelsBuddy's ERP; our IT pages.
2. **"Sample data"** on every sample screen, frame, print sheet and tour frame. The clinic is "Sample Dental Clinic". Patients are fictional (each full name searched with "Kochi" before publishing), shown with initials only, phone numbers masked. Labs and suppliers are named by what they do; medicines by generic name. No real brand appears.
3. **AI that speaks says it is an AI**, says the call is recorded, offers a person at any time, and hands over when asked, when unsure, or on pain, bleeding, swelling, an injury, a complaint or a billing dispute. The disclosure lines are locked on in the receptionist's settings. Calls open with the clinic's name, never "Odanta".
4. **The assistant shows what it looked up**, follows the asker's permissions, and acts only after a confirmation. It answers from the clinic's records and gives no medical advice.
5. **Rules by country** with a source and a checked-on date, "not legal or tax advice", and our readings marked as ours.
6. **Prices only from prices.ts**, printed as "From", with the tax line, the fixed-figure Gulf note and "Prices reviewed on 9 January 2027".

**Never (each a test pattern in `proposals.test.mjs` and the kit scan; case-insensitive):**
- **Users and proof:** `used by`, `trusted by`, `clinics (use|love|trust)`, `customers love`, testimonials, ratings, client logos, counts of users, clinics or calls, and any case-study language for Odanta.
- **Medical or diagnostic claims:** `diagnos`, `detects? (caries|decay|cavit)`, `AI dentist`, `smart diagnosis`, `cures?`, X-ray reading, and any suggestion of a treatment, a medicine or a dose. The allergy check describes a match with the record; it never advises. Ref-2's "AI Diagnosis", "Red Flag Detected" and confidence bars are never copied. Diagnostic AI is regulated as a medical device: Saudi Arabia's SFDA authorised "Dental IQ" on 10 Sep 2026 (seo.md).
- **Certifications:** `(NABIDH|DHA|ZATCA|ABDM|NPHIES|ADHICS)[ -]?(approved|certified|compliant)`, `HIPAA`, `TRAI compliant`, `DPDP certified`. The safe line is "built to connect to NABIDH, Malaffi, eClaimLink, Shafafiya or NPHIES; each connection is approved for your clinic by the authority" (rules.md §12).
- **Overclaims about calls:** `answers every call`, `replaces? your receptionist`, `bulk`, `autodial`, `never lose a patient`, any percentage cut in no-shows, "Xale's AI receptionist", "AI agents for clinics" as past work, and Arabic, Hindi or Tamil voice as built. Outgoing automated calls have no proof (Xale's telecaller is a call a person starts): describe them only as "calls to the clinic's own patients about their own visits, bills and follow-ups, inside the hours you set", never with volumes.
- **Hosting:** "your data never leaves India"; "hosted in Mumbai" for a UAE clinic; "trained on your data".
- **Words:** `best`, `top` or `#1` in a title or H1; `studio`; em dashes; spaced en dashes; `guarantee`; exclamation marks or emoji in the product UI (the film's voice-over may use one); the domains odanta.com, odanta.in and odanta.app.

### 12.2 AI calls and reminders: what the product does at launch, by country

Our safe defaults everywhere:
- consent per channel (WhatsApp, SMS, email, calls, AI calls), recorded with its date, wording and source;
- the call window and limits of C22;
- one opt-out word that stops every channel's marketing;
- no clinical detail in an SMS or a voicemail;
- every call logged with the consent it relied on;
- recordings and transcripts kept in the patient's country where the law asks.

Sources and tags are in rules.md §8, site.md §5 and features.md §7. Not legal advice.

| Country | AI answers incoming calls | AI makes reminder and follow-up calls | Offers and win-back by AI | What it rests on |
|---|---|---|---|---|
| **India** | Yes (not an A2P call by TRAI's definition: our reading) | Yes, after the clinic **declares A2P calling and its number ranges to its telecom provider** (TRAI Third Amendment, 18 Sep 2026; from 60 days after Gazette publication, mid-November 2026 at the earliest; undeclared calls count as spam). Reminders for a booked visit fit "Service Call" (our reading); recalls only to patients who agreed to reminder calls; enquiry follow-ups within 7 days of a kept enquiry | **No.** Promotional calls need the 140 series, consent and DND checks (health is a DND category); by WhatsApp marketing templates to opted-in patients instead | DPDP notice and consent duties from **13 May 2027**; recordings and transcripts are personal data; logs kept at least a year; SMS through DLT; WhatsApp utility templates |
| **UAE** | Only once the voice, model and storage run **inside the UAE** (Federal Law No. 2 of 2019, Art. 13; fines AED 500,000 to 700,000) | Same condition; service calls inside 9 am to 6 pm; recording announced | **No by AI.** Marketing calls: 9 am to 6 pm, ask before marketing, no Do Not Call Register numbers, at most once a day and twice a week (Cabinet Resolutions 56 and 57 of 2024); written consent for non-health use (Art. 16); a health advertising permit may apply | Abu Dhabi's ADHICS: hosting, backups and support inside the UAE, unless DoH grants an exemption |
| **Saudi Arabia** | Off until checked | Off until CST's spam rules and the PDPL are checked with the clinic's adviser | No | PDPL: prior consent for marketing (Art. 25, search only); draft rules to store data in the Kingdom |
| **Qatar** | Off until the clinic holds the National Cyber Security Agency permit for health data (PDPPL Art. 16, secondary) | Off until then | No (prior consent for electronic marketing, Art. 22) | Host in Doha |
| **Kuwait** | Off until the clinic's adviser confirms (no call rule found) | Off until confirmed | No; commercial messages only 7 am to 10 pm through licensed providers | Written consent before disclosing patient information (Law No. 70 of 2020); no general data law |
| **Oman** | Off until the clinic holds the health-data permit (PDPL, enforceable from 5 Feb 2026) | Off until then | No | Transfers need consent and maybe approval |
| **Bahrain** | Off until a hosting route is set (AWS Bahrain is lost) | Off until then | No; objections honoured within 10 working days (Arts. 19, 20) | Care may be processed without consent (Art. 5(5)); transfers need a listed country, approval or consent |
| **WhatsApp, everywhere** | A clinic's own assistant is allowed; general-purpose AI assistants as the product are banned (Meta's terms §4.7, last modified 23 Sep 2026) | Utility templates for reminders and payment notes (₹0.115 to Indian numbers plus GST; AED 0.0576 to UAE numbers plus VAT; secondary) | Marketing templates, opt-in only | Meta decides each template's category on review; recalls may be classed as marketing |

### 12.3 Consistency fixes the build must make (found across the stage files)

1. **The call window:**
   - screens.md's Confirm visits flow says "AI call (9 am to 7 pm)", features.md drafts 10:00 to 19:00, and site.md promises 9 am to 6 pm.
   - Use C22's 9 am to 6 pm in `data.ts`, the flow, the receptionist's settings and the copy.
   - The incoming answering hours (8:00 am to 8:00 pm) stay: answering is not calling out.
2. **Retry limits in the sample:**
   - screens.md's Kiran Das was tried twice at 11:05 and has a "third try" at 4:00 pm, which breaks C22's once a day.
   - Make it one try at 11:05 with "next try tomorrow, 10:00 am" in the widget row, the call log and Lined up (the counts do not change).
   - screens.md §5.11's "at most 2 call tries a day and 2 a week" becomes "once a day and twice a week".
3. **The look:**
   - use brand.md over screens.md (brand.md §8.5): Outfit, the slate-50 ground, slate-700 and slate-650 greys, and the seven validated chart slots;
   - extraction is pink rose (`#972A5F` text), so red means overdue and missed only;
   - the phone app's top is a flat periwinkle-50 band, not a gradient;
   - cards carry no shadow.
4. **The receptionist's opening:** use brand.md §9's master wording, with the clinic's name, in the screens, the tour and the page (the transcript in screens.md §5.12 differs).
5. **Routes in the mock's address pill:** `/assistant` and `/receptionist`, as features.md §9 and brand.md §9 set them; the rail labels stay "Ask" and "Calls".
6. **File numbers:** screens.md's branch prefix (`KKD-2318`), not features.md's `DC-24017`.
7. **The title card:** brand.md's lockup on charcoal, not screens.md's periwinkle block (a periwinkle crown would vanish on periwinkle).
8. **The quota time:** correct "05:30 IST" to "12:30 IST (midnight Pacific)" in `dental-build.js`'s voice step and audio-prep note, and in TASKS T22.
9. **The places:** site.md (no country guide posts now) and seo.md (separate guides) differ; C11 settles it, and plan B's content map follows C11.

### 12.4 Risk register

| # | Risk | Likelihood · impact | Mitigation |
|---|---|---|---|
| 1 | The page reads as a shipped product with users | Medium · high | C4's line; "Sample data" everywhere; no counts, ratings or testimonials; §12.1's tests |
| 2 | A medical or diagnostic claim slips into copy or a screen | Low · high (regulatory) | The patterns; the AI parts only find, count, draft, schedule and remind; ref-2's screens excluded |
| 3 | AI calls break a country's rules | Medium · high | §12.2's launch scope; consent records; the disclosure locked on; India first; Gulf AI calls off until confirmed |
| 4 | UAE health data leaves the UAE (Art. 13) | Medium · high | UAE hosting for UAE clinics (Azure UAE North, backups at a second UAE provider); AI only with a UAE route; never "hosted in Mumbai" for them |
| 5 | Abu Dhabi needs support from inside the UAE (ADHICS) | High for Abu Dhabi deals · high | Quoted as a separate scope with a UAE-based person or a DoH exemption |
| 6 | A Dubai clinic's licence needs NABIDH, and we have no NABIDH proof | High for Dubai deals · high | A Dubai pack, quoted and timed after DHA's onboarding steps are known; never "NABIDH approved" |
| 7 | Gulf hosting: AWS's UAE and Bahrain regions damaged; no Vercel or Supabase region there | Certain · medium | A different stack per country (rules.md §9); our site stays on Vercel |
| 8 | ₹1,00,000 sits below the cost of a first build | High · high | Build the kit as real, reusable UI and the core once; C6's defined starter scope; "within 6 weeks"; the "ready design" sentence only while true |
| 9 | Care at ₹2,000 a month cannot cover a dedicated server | Medium · medium | Shared infrastructure per country; dedicated servers quoted |
| 10 | Doorway drift (a "quick page for Kuwait") | Medium · high | C11; the unique-facts and overlap lints; any place URL needs a client there |
| 11 | Cannibalisation with the AI page, IT16, IT17 and xale.in | Medium · medium | No "ai receptionist" or "ai telecaller" in a dental title or H1; C12 |
| 12 | Prices disagree across the page, `/pricing`, the Offers and llms.txt | Medium · high | Prices only from prices.ts; the narrowed lint exemption; the widened currency lint |
| 13 | SafarDesk breaks by accident | Low · high | Optional contract fields; `next/dynamic` kits; `transport/` untouched; the regression checks |
| 14 | The Gemini quota is not reset at the voice step (Google says 12:30 IST) | High · medium | §8.7's probe; the second-model route with checks; waiting; C16's two-step option |
| 15 | "Odanta" heard as "Atlanta" or "Adanta", or "Marketlube" as "Market Loop" | Medium · medium | `brand_check.py` thresholds in four conditions; re-takes from the reserve; the CTA splice |
| 16 | The name: the "oda-" sound, the Odanta LLC publisher, taken domains, no Gulf trademark search | Medium · medium | The founder says it before the voice batch; clearance before any paid launch; never print the taken domains |
| 17 | "Razor Edge" fights the voice (round 1 ear) | Medium · medium | The voice-band dip; leadless sections under the AI lines; both ears in the test mix; Friday Routine as the fallback |
| 18 | The real read makes the film longer than 70 s | Medium · low | §8.12's trims |
| 19 | The Mac: 8 GB memory, 11 GB free disk, sleep, internet drops | High · medium | `bin/heavy` with two slots; one browser per agent; JPEG or piped frames, deleted after use; caffeinate with the lid open; progress logs and checkpoint commits; resume from the run id |
| 20 | Conflicts with work in flight (push 24b, push 27a's AI page, push 26) | Medium · high | A separate worktree; merge `redesign/midnight` before the deploy; deploy after 24b; the AI page's link ships with or after 27a |
| 21 | A sample patient's name belongs to a public figure or a Kochi dentist | Low · medium | The name search before publishing (screens.md §4.2) |
| 22 | Malayalam or Arabic strings are wrong | Medium · medium | Malayalam checked by the team or the founder before printing; no Arabic in this release (C13) |
| 23 | Meta classes recall templates as marketing | Medium · low | "Meta decides" in the copy; never promise utility pricing for recalls |
| 24 | TRAI's Gazette date is still unknown | Certain · low | "mid-November 2026 at the earliest"; the A2P declaration on the India go-live checklist |
| 25 | The KWD peg is an assumption (0.307) | Low · low | Set from the Central Bank of Kuwait on the build day; the -5% to +1% test |
| 26 | Emergency numbers per country | Low · medium | Checked at build (112 in India and Kuwait; 999 and 998 in the UAE; 999 in Qatar; 911 or 997 in Saudi Arabia, all from memory in screens.md) |
| 27 | Copying the references, or the font licence | Low · medium | Visual language only (no "Medica", "Uxeto", portraits or their typos); Outfit unless a Luxora licence is bought |
| 28 | Indexing slots (34 of 118 URLs indexed on 4 Oct) and repo weight (about 42 MB of video) | Certain · low | The page first in that day's plan, posts as they are ready; tight encodes; the 720p copy for phones |

### 12.5 What plan C could not verify

- That the free tier's daily quota is separate for each TTS model on this project. Google's page says limits vary by model, and SafarDesk's notes say about 10 a day per model, but no request was made today to test it.
- Whether Puck on another TTS model sounds like Puck on `gemini-3.8-flash-tts`. §8.7's timbre match and the founder's ear decide.
- Whether the quota really refreshes at 12:30 IST in practice. Google's page says midnight Pacific; SafarDesk's notes assumed 05:30 IST; neither was tested after 10 Oct.
- How "Razor Edge" sits under this voice (the two ear rounds disagreed) and which of its sections the bed builder can use. Settled by the test mix.
- The real speech pace of these 16 lines. The layout uses SafarDesk's measured 2.92 words a second.
- How long the frame recorder takes for about 4,072 frames on this Mac.
- When push 24b goes live, which gates the release.
- Whether US daylight time ends on 1 Nov 2026 (the first Sunday in November; general knowledge, not re-checked).

### 12.6 Sources for part C (read 11 Oct 2026, IST)

- Google AI for Developers, "Rate limits", https://ai.google.dev/gemini-api/docs/rate-limits ("Requests per day (RPD) quotas reset at midnight Pacific time"; "Last updated 2026-10-09 UTC"), read 03:12 (saved in `plan-c-work/dl/rate-limits.html`).
- The SafarDesk tour pipeline, `~/marketlube-video/safardesk-tour/`: `README.md`, `check.md` (10 Oct, about 17:25), `vo/README.md`, `vo/script.md`, `vo/tts.py`, `music/README.md`, `check/tts-models.json`. Read 03:10 to 03:15.
- The shared music analysis, `~/marketlube-video/shared/music/`: `README.md` (rows for 1280, 762, 1011), `analysis/1280.json`, and `safardesk-tour/music/analysis/ear-describe-1280.json`, `ear-tracks-r1.json`, `ear-tracks-r2.json` (Gemini ear, 10 Oct).
- The repo, read only: `src/content/films.ts` (the `safardeskTour` entry); `package.json` (the build and test scripts); `scripts/agent-tools/`; `src/content/proposals/school-transport-management-system-kuwait.ts` (4 weeks; INR 2,50,000 with 3 months of server charges; 50% and 50%; care from month 4); `docs/CONSENT-REGISTER.md` (the Skymark row: allowed pages and G27d); `docs/TASKS.md` (T22, D81, D82); `.claude/wf-resume/dental-build.js` and `safardesk-tour-sync.js` (the steps, ports, the 05:30 assumption, the recording and encode settings).
- The Marketlube memory notes on the resume point (11 Oct, 01:25 to 02:20), machine limits, silent test browsers and publishing.
- The six stage files of this plan and the six reference images.

---

## Appendix: measured titles, metas and the script

**Titles and metas,** from `plan-c-work/measure_titles.py` (characters as Python counts them; ₹ counts as one). Titles may be at most 60 characters; a page title keeps " | Marketlube" only while the whole stays at most 60, otherwise it goes absolute. Proposal metas must be 140 to 160 characters.

| Item | Text | Characters | With " \| Marketlube" | Check |
|---|---|---|---|---|
| Page title (C3, default) | Odanta: Dental Clinic Management Software | 41 | 54 | ok; the suffix fits |
| Page title (alternative, site stage) | Custom Dental Clinic Software: Proposal and Price | 49 | 62 | ok; absolute |
| Page meta (C3, default) | Odanta is dental clinic software we build for your clinic: calendar, patient portal, billing, stock, WhatsApp reminders and an AI receptionist, from ₹1,00,000. | 159 | | ok (140 to 160) |
| Page meta (alternative, site stage) | Custom dental clinic software from ₹1,00,000, by the team behind Xale CRM: calendar, patient portal, billing, reminders and an AI receptionist. See it. | 151 | | ok |
| Film title (`films.ts`) | Odanta product tour | 19 | | ok |
| VideoObject name | Odanta tour: dental clinic management software | 46 | | ok (under 70) |
| VideoObject description | A 68-second narrated tour of Odanta on sample data: dashboard, follow-ups, AI receptionist, calendar, patients, billing, stock, automations and AI assistant. | 157 | | ok (at most 160) |
| Guide: Kerala (C11; seo.md G1) | Dental Clinic Software in Kerala: Kochi to Calicut | 50 | 63 | ok; absolute |
| Guide: Dubai and the UAE (C11; G2) | Dental Software in Dubai and the UAE: What It Must Do | 53 | 66 | ok; absolute |
| Guide: Qatar (C11; G4) | Dental Clinic Software in Qatar: Insurance, Data, Costs | 55 | 68 | ok; absolute |
| Guide: Kuwait (C11; G5) | Dental Clinic Software in Kuwait: KNET, Arabic, Data | 52 | 65 | ok; absolute |
| Rules post (C11; G6) | Dental Software Rules by Country: India and the GCC | 51 | 64 | ok; absolute |
| Post: custom or monthly (T1) | Custom Dental Software or a Monthly Plan? How to Decide | 55 | 68 | ok; absolute |
| Post: cost (T3) | Dental Software Cost in India (2026): Plans and Custom | 54 | 67 | ok; absolute |
| Post: WhatsApp reminders (T4) | WhatsApp Appointment Reminders for Dental Clinics | 49 | 62 | ok; absolute |

**The voice-over,** from `plan-c-work/tour_layout.py`: 16 lines, 149 words, about 51 s of speech. On the draft cut list (`cut_list.py`): 14 scenes, 138 beats at 121.998 BPM, 67.87 s, inside 55 to 70 s. The scenes with the least spare time are 3, 5, 9 and 11 (0.05 to 0.09 s on the line model); the cut list gives scenes 3, 10, 11 and 13 extra beats for the downbeat alignment.
