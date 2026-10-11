# Decisions ledger: every open decision and founder-only item (11 Oct 2026, about 01:50 IST)

Read-only audit, written for the founder's "check and audit all the pendings, thoroughly we discussed over our chats" (11 Oct 01:28 IST). Nothing in the repo, the live site or any account was changed.

**Sources.** `docs/TASKS.md` at 959ec13 (11 Oct 01:17 IST); the proposal plan `docs/research/proposals-2026-10-10/plan.md`; the IT plan §12, the logistics plan §6 and the AI agents plan §9; the answer files `docs/research/it-founder-answers-2026-10-08.md`, `consultant-founder-answers-2026-10-07.md`, `drillshore-founder-answers-2026-10-07.md`, `zealous-founder-answers-2026-10-07.md`; the Cowork report `docs/research/cowork-report-2026-10-09-round2-checkup3.txt`; `docs/CUTOVER-RUNBOOK.md`; the work log `memory/marketlube-resume-point.md`; git log; and `pending-audit/founder-messages.md` (245 messages, 28 Sep to 10 Oct, every one read). **All times are IST** (the messages file is UTC; IST = UTC + 5:30).

**Live checks** (curl only, 11 Oct 01:35 to 01:45 IST): 14 marketlube.in pages and one sitemap at 2 requests a second (saved in `pending-audit/ledger-live/`); Google public DNS for marketlube.ae and seven marketlube.in subdomains, one query every 2 s; zajel.com once. No mailto, tel or WhatsApp link was requested (WhatsApp numbers were read from saved HTML).

**"Open"** means none of the 245 messages answers it. Related words he did say are quoted with their time.

**Urgency key.** *Build this week*: a build planned for 11 to 17 Oct waits on it. *Later work*: a later page, post, push or dated review waits on it. *Nice to have*: nothing waits and the default is safe. Flags: **dated** (its date falls this week), **live risk** (something public today may be wrong or exposed).

**Counts.** TASKS §2 lists 78 decision IDs (D3 to D82, less D22, which is settled, and D74, merged into D50) with 89 lettered parts; §3 lists 27 founder rows with 51 lettered parts; the proposal plan adds P1 to P6. The tracker's own "46 decisions ... 23 things only you can do" predates the IT, logistics and AI blocks. Result: a build this week waits on D79, and, if the AI page goes first, on G31a, G31i, G31g, the mask approval and his Cowork runs G30 and N46 (section 1a); 9 entries are answered or done but not recorded (section 2); D54 to D68 already ran on their defaults.

---

## 1. Blocking: decide this week

### 1a. A build this week waits on these

Push 24b has been building since 11 Oct 01:25 (N29, worktree sw-24b) and needs nothing from him: D53a, D53d, D53k, D53l and D53m are in it on their defaults, so a change to any of them must reach us before 24b deploys (first cut due in 2 to 3 working days, about 13 to 14 Oct). The open question is what builds next.

| ID | Status (evidence) | Default until he answers | What waits on it | Urgency |
|---|---|---|---|---|
| **D79** Push order: logistics (push 26) or the AI page (push 27a) first? | Open; nothing in chat | Plan: logistics first, the AI page about 2 to 10 Nov. The tracker now recommends the AI page first, about 13 to 14 Oct (it adds no URL; its inputs land 10 to 14 Oct) | Which build starts when 24b's first cut lands. Either order keeps the logistics page live and held before FLOW (Dubai, 4 to 5 Nov) if push 26 starts by 26 Oct | **Build this week** |
| **G31a** Whose workspace are the two Xale AI screenshots from: a client's, Xale's own, or a demo? | Open. He sent them 9 Oct 16:17 without saying (commit 52e34dc); the panel's edge showed a client's dashboard figure | Staff name and call count masked; never said whose; register §9 note "possibly a client's workspace" | Push 27a: whether the real screens stay and whether the count can show | **Build this week** if D79 flips; otherwise before 2 Nov |
| **G31i** Check the Malayalam caption: "ഇന്ന് ഏറ്റവും കൂടുതൽ കോൾസ് ചെയ്ത എംപ്ലോയി ആരാണ്?" = "Which employee made the most calls today?" | Open | Captions ship only inside a page preview he approves | Push 27a's captions (AI page, Xale case study) | same as G31a |
| **G31g** A 20 to 30 second screen recording of Xale AI, by text and by voice, on a demo or internal workspace | Open | The two screenshots only; no timing | Proof that survives any G31a answer; a checkable speed line | same as G31a |
| **Mask approval** (inside G31's row; no ID of its own) | Open. The preview to show him: scratchpad `ai-agents-plan/revise-tools/masks/phone-crop-C-716.png` (a copy in `scratch-backup-live`; kept out of git, and the repo's `masks/` folder is empty) | No real screen ships | Push 27a | same as G31a |
| **G30** Run the after-push-25 Cowork prompt (`docs/prompts/cowork-after-push-25-2026-10-09.md`; sending it approves the GA4 channel merge) | Open: "run now" since 9 Oct 21:03; no Cowork report pasted after 9 Oct 15:52 | GA4 keeps two AI channels (K11); Bing still has 2 URLs; /pricing, the ERP and app pages and /work not requested (/work still shows "Market Lube" on Google); the profile's "Google updates (1)" unread | The GA4 merge, Bing's one-time submission, indexing of push 25's money pages. It is first in the Cowork queue: the AI plan (§7.4) runs N46 and N45 after it | **This week** (overdue) |
| **N46** (an N row, but only his Chrome can run it): Search Console row for /services/ai-automation, then Google signed out | Open: not run | None: D77's retitle condition has no input | D77 (the AI page's title), read again within 3 days of the build | **Build this week** if D79 flips |
| **G29k** The Cowork logistics prompt (N41): its India half before push 26's copy freezes | Open: not run | The build doesn't wait: the title stands on Bing's evidence and R2 to R4 apply on the next deploy | Push 26's title and H2s | Build this week only if D79 stays "logistics first" (soft) |
| **G29c** Send ask 12 to ZAJEL (we draft it) before push 26 deploys | Open: never sent (O1: "sending not recorded"). G27b is the same ask | The page deploys on his approval; outreach, Dribbble, Behance and the Clutch item wait | Push 26's deploy (soft); logistics outreach; ZAJEL's footer credit and Clutch review | same as G29k (soft) |

### 1b. No build waits, but dated this week or a live risk

| ID | Status (evidence) | Default | What waits on it | Urgency |
|---|---|---|---|---|
| **D42** Register marketlube.ae (about AED 125 a year, noindex holding page)? | Open; nothing in chat. Public DNS, 11 Oct 01:37: marketlube.ae is NXDOMAIN at the .ae servers (no delegation, so most likely still unregistered; a registrar search settles it). G28 repeats it | Not registered | The UAE track: .ae v0 from the 1 Dec decision (D48), up to 13 .ae pages, the bulk of the measured IT value (IT plan) | Later work, **dated**: the IT plan said "this week" on 9 Oct, and anyone can take the name meanwhile (an @marketlube.ae Instagram account of unknown owner ranks #1 for "marketlube dubai", G27f) |
| **D3** Profile categories: add "Software company" now? | Open; nothing in chat | No change | The map pack: Google shows one on 22 of 26 IT searches (9 Oct) and we are in none; N49's profile services | Later work, **dated**: G6's edit pause ends about 12 Oct; check-up 4 (12 to 14 Oct) reads the map first |
| **G24: check-up 4** (`docs/prompts/cowork-checkup-4-2026-10-12.md`) | Open: not run | Not run | D3's map read; the indexing queue | **Dated** 12 to 14 Oct |
| **N45** (his Chrome): Keyword Planner round 3, 84 AI agent phrases | Open: not run | Not run | The AI plan's H1 to H12 (IT44's keyword, H2 wording) | **Dated** 10 to 14 Oct |
| **G10** Reviews: the client list with WhatsApp contacts, then 2 to 3 neutral asks a week | Open | No asks | 8 new Google reviews by 31 Dec; D53o | **Dated**: asks start about 17 Oct |
| **G27c** Is our accounting software (accounts.marketlube.in) the Branch Accounts dashboard on /work and the CRM page, and may that screenshot stay? | Open. Related, 8 Oct 23:54, on our accounting software: "cant publish our design or contents, since they are confidential". Live 11 Oct 01:35: /work/accounts-crm-dashboard is indexable ("Branch Accounts CRM", client "Multi-branch finance business (name withheld)", deliverable "Branch-wise P&L report") and its card is on /services/crm-development; the accounting software's modules include "Branch Wise PnL" (answers doc, round 2). Same system or not: **unclear**; one line from him settles it | The screenshot stays; nothing new links to it | SafarDesk's fifth proof card (held out at 16:57); the accounting software page (IT plan, months 4 to 6); the ERP page's proof | Later work; **live risk** if it is the same system (a design he called confidential is public and labelled as a client's) |
| **D7** The Festival film's 12-second loop shows a small girl at 3.6 to 4.1 s | Open; nothing in chat (G15b's blurred film not sent either) | Plays from 0 s; recommended: start after 4.1 s | Nothing | Nice to have; **live risk** (home showreel, video page, /work, a market page) |
| **D9** Old client subdomains | Open. Public DNS, 11 Oct 01:42: lalsons, dsleep, hawksee, millstore and mill-store still CNAME to cname.vercel-dns.com; skymark is an A record (13.202.189.176) | Untouched | Nothing | Nice to have; **live risk** (lalsons indexable under our name; dangling records can be taken over) |
| **D45** The old site's Vercel project: archive or delete? | Open (a "later" row) | Untouched; recommended: archive | Nothing | **Dated**: after 16 Oct |

---

## 2. Answered (or done) but not recorded in the tracker

Each entry gives the evidence and the exact change to `docs/TASKS.md` (line numbers at 959ec13).

### 2.1 The proposal plan's P1 to P6: answered by his go

- **His words:** "go." at **10 Oct 13:55** (08:25 UTC), five minutes after the brief that moved the proposal onto marketlube.in ("make the link on marketlube.in/proposals/projectname ... Student and driver management plaftorm, or transporation management system", 13:50). Commit b97f873 (13:56:52): "founder's go with P1 to P6 defaults"; work log, 10 Oct 14:00: "founder GO on the proposal ... SafarDesk, defaults P1-P6". He then added the UI, tour and voice requirements (14:00, 15:19, 15:22); none changed a P default.
- **Not in TASKS.md:** no P rows and no Settled line; §7's 16:57 row only links the plan.

| ID | Question | Default | Status | Live, 11 Oct 01:35 |
|---|---|---|---|---|
| P1 | Product name | SafarDesk (backup RouteRoll) | Answered, "go." 10 Oct 13:55 | "The product SafarDesk"; RouteRoll not used |
| P2 | URL | /proposals/school-transport-management-system-kuwait | Answered, same | 200, canonical to that URL, index; hub /proposals is noindex, follow |
| P3 | Price on the public page | Yes, as set | Answered, same | "Total price INR 2,50,000"; "50% advance INR 1,25,000"; "50% on completion and testing approval INR 1,25,000" |
| P4 | Kuwaiti dinars beside rupees | Rupees only, with an invoicing line | Answered, same | "We can invoice in KWD at the day's rate." (KWD appears only inside the sample screens) |
| P5 | Who owns the code | Data always theirs; code on request after the final payment | Answered, same | "The source code is handed over on request after the final payment." |
| P6 | Optional extras | All five, quoted separately | Answered, same | KNET payments, SMS or WhatsApp alerts, live bus location, an Arabic interface, App Store and Play Store apps, each "Quoted separately" |

None of them blocks anything now. **Exact change**, inserted in §2 "Settled (we won't ask again)" after line 293:

> - **Answered 10 Oct, 13:55 ("go."): the proposal plan's six defaults.** The SafarDesk proposal shipped on all of them: the name SafarDesk; the URL /proposals/school-transport-management-system-kuwait; the price on the public page (INR 2,50,000, half in advance, half on completion and testing approval); rupees only, with "We can invoice in KWD at the day's rate"; the source code handed over on request after the final payment; all five extras listed, each quoted separately. Live since 16:57 ([plan §5](research/proposals-2026-10-10/plan.md); its P1 to P6 are the plan's own numbers, not tracker IDs).

Do not file them as bare "P1" to "P6": tracker P IDs already mean the logistics plan's Planner tests (N41: "R1 to R7 and P1 to P9") and the rank tracker's proof rows (P01 to P06; P04 and P05 reserved at line 10).

### 2.2 D24, the posting rhythm: his own rule since 4 Oct

- **His words:** 4 Oct 16:46: "post all blogs in one go, cus we are not a new site"; then **4 Oct 16:53**: "change my decision, need not post everything in one, but prepare them, we can publish one by one daily." A batch when he wants one: **8 Oct 14:14**, "Post it all together." (the education posts; applied in push 23, E7 to E10 together on 10 Oct).
- **Tracker:** D24 (line 136) still asks, with a default that is his own 4 Oct rule.
- **Exact change:** delete the D24 row; add to Settled:

> - **Answered 4 Oct, 16:53 (D24):** "need not post everything in one, but prepare them, we can publish one by one daily": one post a day at 09:00 IST, a batch only when you say so (8 Oct, 14:14, "Post it all together", for E7 to E10). New URLs also stay inside D61's weekly budget.

### 2.3 G3: done on 8 Oct

- **Evidence:** he pasted check-up 2's report at **8 Oct 13:43** ("CONTEXT: marketlube.in check after Release 20 ..., done in Chrome" from 12:20 to 13:31); §7 already has the row "8 Oct 13:31 · Cowork check-up 2". G3 (line 304) still asks him to run it.
- **Exact change:** delete the G3 row; on line 446 change "8 Oct 13:31 · Cowork check-up 2:" to "8 Oct 13:31 · Cowork check-up 2 (G3 closed):". Anything check-ups 2 and 3 did not cover stays with N3 (see section 4).

### 2.4 G6: its D1 and D2 part is done

- **Evidence:** check-up 3, which he pasted at **9 Oct 15:52**: "Changed at 15:40 IST. Phone now: 090616 63675 PRIMARY, and 085903 45332 as the additional number", "still Verified" (report lines 251 to 252, 320; TASKS §7, 9 Oct 15:50). G6 (line 314) still says "apply D1, D2, D3 and D5".
- **Exact change** in G6: replace "apply D1, D2, D3 and D5;" with "D1 and D2 are done (Cowork, 9 Oct 15:40: main phone 090616 63675, 085903 45332 additional, still Verified); apply D3 and D5;".

### 2.5 D53j: ran on its default in push 25

- **Evidence:** runbook, 9 Oct 21:03: "web retitled 'Web Design Company in Kerala'"; live title 11 Oct 01:35: "Web Design Company in Kerala | Marketlube". Not a founder answer: the default ran. D53j (line 64) still reads as pending "in push 24a".
- **Exact change:** replace line 64 with:

> - **D53j** (SW12) Applied in push 25 (9 Oct, 21:03): the web page's title is "Web Design Company in Kerala | Marketlube" (its biggest search: 1K to 10K a month in Kerala), reversing the 7 Oct title. Say "revert" to undo; its Search Console row is read again on 1 Dec.

### 2.6 D26r: answered and recorded, but still in the open list, at the wrong time

- **Evidence:** his message is **8 Oct 12:55** (07:25 UTC): "everything in all period was done by us. Staff hiring too, we did, you can publish that as well. Also, we scaled the winner, probably in different ad acounts". D26r (line 165) says "about 13:15" and sits among the open D26 parts.
- **Exact change:** delete line 165; add to Settled: "- **Answered 8 Oct, 12:55 (D26r):** "everything in all period was done by us", so the Zealous Learning case study shows the account's totals for 13 Jun 2024 to 4 Oct 2026 beside the September 2026 hook test, and its staff-hiring campaign (T15)."

### 2.7 G31d: half answered on 9 Oct (his other 9 Oct answers are already recorded)

- **His words:** 9 Oct 16:10: "yes we have made ai chatbot in xale ... the xale will analyse this data with rust language in backend ... within the ai chatbot in malayalam language. you can talk about getting ai agents in marjketlube as well"; **9 Oct 16:16**: "yes its available for customers today. All our clients use it on day to day basis. by text, by voice. Both. we can pick."
- **Already recorded:** T21 (line 19: "live for Xale's customers and used by all of them daily, by text or voice"); the answers doc, round 3 and the follow-up; commits 61f2213 (16:14), 5a19aa0 (16:17), 52e34dc (16:19); G31d's default wording; D76 quotes the 16:10 line. "we can pick" is recorded as the user picking text or voice. It is not an answer to G31b (the model picker): the screenshots came a minute later.
- **What lags:** G31d (line 306) still asks whether it covers "voice, chat, the telecaller or all three".
- **Exact change** in G31: replace "(d) does "all our clients use it every day" cover voice, chat, the telecaller or all three, and would Xale publish a usage figure?" with "(d) voice and chat are answered (9 Oct, 16:16: "by text, by voice. Both."): does it cover the telecaller too, and would Xale publish a usage figure?".

### 2.8 D36 and D37: pricing delegated on 8 Oct; whether it covers every price is unclear

- **His words:** 8 Oct 23:54, "2. You can decide pricing on your your own.", in reply to a question about website, web app, mobile app, ERP and CRM prices that itself named D37. It is recorded in G26 ("prices are ours to set") and in D78's default ("pricing delegated, 8 Oct"), and /pricing (push 25) now prints website and software "from" prices under it. D36 and D37 (lines 204 and 205) still wait on him.
- **Status:** websites answered (delegated, and set); video, logo, social and SEO bands **unclear**. One line from him settles it: "D36, D37: you decide".
- **Exact change now (facts only):** in D37's default cell, add "Websites: "from" prices live on /pricing since push 25, set under your 8 Oct delegation ("You can decide pricing on your own", 23:54)." **If he confirms:** move D37 to Settled (B6 to B9 can then carry "projects typically land in band X" lines) and cut D36 to the reply promise alone.

### 2.9 Founder-only items in the work log that the tracker lacks

The work log's 10 Oct 18:07 entry ends: "founder to request GSC indexing for the proposal page + press 'Validate fix' on the Videos email". His **10 Oct 15:23** message: "got this error message in mail too. Do you need cowork help to figure it out, or can you do it on your own". The release rows sent IndexNow only (2 URLs each), which reaches Bing and others, not Google. His brief (13:43) said the proposal is for him to share: "So i can share it with him." Whether he has sent it: **unclear** (no message says so). D83 and G32 onward are unused anywhere in `docs/` at 959ec13; re-check after push 24b's tracker commit.

**Exact change:** add after G31 (line 306):

> | G32 | Search Console for the SafarDesk proposal: request indexing for /proposals/school-transport-management-system-kuwait, and read the error email of 10 Oct (your 15:23 message: "got this error message in mail too"); press "Validate fix" only if it names an issue the 10 Oct releases fixed | Google hasn't been asked (IndexNow reaches Bing and others); what the email reported isn't on file | Search Console in your Chrome, or Cowork |
> | G33 | Send the SafarDesk proposal (page and PDF) to the Kuwait company, if not sent yet; the page says its price is valid until 9 November 2026 | A live enquiry; ready since 10 Oct 18:07 | You, by WhatsApp or email |

Optional, a small decision with a default, for §2: "| D83 | Re-voice the SafarDesk tour's last line once Gemini's free quota resets (about 05:30 IST, 11 Oct)? | Keep the live take | Nothing | §7, 10 Oct 18:07 |".

### 2.10 Checked: nothing in chat on G27c, D14, D42, D3 or D79

- **G27c:** no answer. Related words only (8 Oct 23:54, "cant publish our design or contents, since they are confidential"); see 1b.
- **D14:** no answer. 7 Oct 14:56, "zajel.com is live now, using our codes from the vercel link that i gave you", came before the question and doesn't say who deploys. Live 11 Oct 01:42: zajel.com's canonical and og:url still read "http://localhost:3000".
- **D42, D3, D79:** nothing at all in the 245 messages.

---

## 3. The rest

### 3a. Later work waits on these (open)

| ID | Status (evidence) | Default | What waits on it | Urgency |
|---|---|---|---|---|
| D4 (Top 3) | Open | Nothing created or edited; recommended yes now (D1 and D2 were settled on 8 Oct) | Citations, Clutch reviews, G5, N43, N49; K12's day-30 citation target | Later work, by 1 Nov |
| G5 | Open (after D4) | Cowork can't create accounts | The five directory profiles | Later work |
| D25 + D51j (+ D53b) (Top 3) | Open | Unconfirmed years, cities and stacks hidden; Drillshore printed as Kochi, not counted. The Kochi page's place lists are already out (push 24a) | The Kochi page (1K to 10K searches a month in Kerala), the Calicut branding page, local proof | Later work |
| G27j | Open | None | A third Kochi web client for the Kochi page | Later work |
| D41 + D53g (Top 3) | Open | Cowork's manual checks | Position history; the day-60 review (1 Dec); Google stops Cowork after 20 to 40 searches | Later work; every week without it loses history |
| D14 + G29g | Open; see 2.10 | We fix the code and send ZAJEL's IT the settings | O1, posts W7 and W10, the re-shoot (N23), ZAJEL's own figures (G29d), P04 and P05; the case study says "We handle ZAJEL's SEO" | Later work (tracker "Next") |
| D6 + D53r | Open | "Marketlube" everywhere; the domain record says "PRIMARKETLUBE LLP" | The citation sheet, legalName in the markup, directory and invoice names | Later work (with D4) |
| D50 + D53h | Open | Films stay inside their pages; watch pages from November, 5 Xale films first | Video results: 0 of 28 films indexed (check-up 3) | Later work, November |
| D37 | See 2.8 | No new non-IT prices | Posts B6 to B9, A2's redesign section, profile "from" prices | Later work |
| D29 | Open. Related, 4 Oct 21:32: "prices for 3 video packages starts at just 10K inr, equivalent round figure aed as well." (the price, not the terms) | One pack of three; terms "agreed in your brief, in writing" | Printing any terms; a tax flag in the markup | Later work |
| D21 | Open | No Arabic copy, no native-review claims | Any Arabic copy (Gulf pages; the Arabic interface SafarDesk sells as an extra) | Later work |
| D23 + G31j | Open | Nothing on xale.in or reelsbuddy.co.in | Links from our own brands; a link from xale.in/ai-crm | Later work |
| D28 | Open. Recorded: designs and reels ours (7 Oct 17:07, 17:18) | Designs and reels credited, nothing else | A Tejori case study | Later work |
| D34 | Open. Related, 7 Oct 17:08 (video session): "alright you make one then. vona wont have any objections. make the video" (VONA only); 18:31: "how long do you think it will take? we are talking about 30+ videos." (a question, not a go) | Only VONA's video (T13, stopped 7 Oct 20:44) | The case-study video series; Google AI key billing | Later work |
| D35 | Open | Nothing uploaded | Video markup on the video page; the channel in our profiles | Later work |
| D82 | Open | No packaged product | A product page for "ai receptionist" or "ai calling agent" (1K to 10K a month in India) | Later work |
| D15e + D15f (= G29e) | Open. Related, 30 Sep 09:24: "zajel mobile app UI design ... ai videos, creatives, designs etc were also done by us" (which creatives may be shown isn't said) | Not claimed; folded into the branding chapter | Real logistics brand proof; LG2's gate | Later work |
| G4a to G4g | Open. 7 Oct 19:04: "as bonus, i'll drop more clients work, campaign results and proofs as well" (Drillshore and Zealous arrived 7 Oct) | Pages run on the proof on file | (a) T10 follow-ups; (b) AC-3, AC-4; (c) more ad exports; (d) a client AI build (= G27k); (e) the gated industries; (f) posts B10 and B12; (g) other stores | Later work |
| G6 (rest) | Open; see 2.4 | Profile unchanged | D3 and D5 on the profile, "Label design" and consultation services, special hours before Diwali (8 Nov), a case-study post every two weeks after 19 Oct | Later work, **dated** (pause ends about 12 Oct) |
| G8 | Open | No register | Leads by source; K12 | Later work |
| G11 | Open. Related, 7 Oct 17:08 (video session): "vona wont have any objections" (spoken, for the video only) | Every name stands on his approval | VONA's written OK lifts the performance page; ZAJEL's with G29c; O6 | Later work |
| G13 | Open | The old Gmail and +91 62821 94930 remain off site | NAP consistency, the Justdial and magicpin claims, K12 | Later work |
| G15a to G15g | Open | Each stays as now | (a) D32; (b) D7 and the Klaan Fitness credit; (c) Tejori's fixes; (d) Proteinuts (N21); (e) sharper Tea Today and 1-NN pictures; (f) D26j; (g) sharper Drillshore posters | Later work |
| G20 | Open. Related, 10 Oct 13:51 (another session): "have we published yesjay website?" (no reply on file; what he meant is unclear) | No asks | Footer-credit links from sites we built, Yesjay first | Later work |
| G22 | Open (later) | Not started | Trademark; the UAE tax and media-law questions (D38); galleries; journalist requests from November; talks | Later work, months 1 to 6 |
| G24 (rest) | Open. A pointer list (FO1 to FO13) to other rows, plus: the signed-out Google run of 80 searches before 25 Oct (D53i), Keyword Planner for cities, the daily indexing queue; optional: is SpiderWorks' HiLITE office staffed? | Prompts saved | The SpiderWorks plan's off-site half | Later work, before 25 Oct |
| G27a | Partly: 8 Oct 23:46, "Gulf clients, there are several, blaze was one, tea today another, and several other too, cant recall all the clients"; 23:54, Panashi may be named, its work never described (both recorded) | Blaze, Tea Today, ZAJEL and Panashi only | Gulf proof; the UAE track | Later work |
| G27b | = G29c (section 1a) | | | |
| G27d | Partly: 8 Oct 23:54, "ai receptionist we have for skymark education" (recorded; D66's wording) | D66's sentence; no client in IT16 or IT10 (D81) | IT16 (about 19 Nov), IT10 (1 Dec); a second subject for the agents page | Later work |
| G27e | Partly: 8 Oct 23:54 lists "proposals and quotations and auto invoice maker, we have done for reelsbuddy" among AI features; whether a model drafts them is **unclear** | Never called AI | A third AI proof subject; IT18 | Later work |
| G27f | Open | Unknown owner | Brand safety on the UAE track (with D42) | Later work |
| G27g | Open. Related, 8 Oct 23:54: "we have mobile app, but they are not public" (said of the ReelsBuddy apps; Xale's Android app: unclear) | No store link | The app page's proof | Later work |
| G27i | Open | None named | The app page's proof | Later work |
| G27k (= G4d) | Open | "We build" stays an offer | A proof subject for the agents page (N48) | Later work |
| G29a | Open | ZAJEL only | D72's day-90 third subject | Later work (day 90) |
| G29d | Open | ZAJEL's own public counts only | The first logistics results on the site | Later work |
| G31f | Open | The price row's scope only | IT17's "how we build it" section (about 12 Nov); D82 | Later work |
| D46 | Later row | No sticky bar | Decided on 4 weeks of GA4 data | **Dated** about 30 Oct |
| D47 | Later row | Not now | Separate profiles for the two founders | **Dated** about 8 Nov (30 days after push 22) |
| D48 | Later row | Decided on tracker data and proof | The Calicut SEO and software pages, Kochi, .ae go or no-go; the UAE gate at day 180 | **Dated** 1 Dec, then 31 Mar 2027 |
| D49 | Later row | Not yet | Paid galleries and awards | Once 8+ project pages are indexed; Semrush at month 6 |

### 3b. Nice to have (open; the default is safe)

| ID | Status (evidence) | Default | What waits on it |
|---|---|---|---|
| D5a | Open | "CRM Development" unchanged (recommended: "CRM & ERP Development" after the pause) | Nothing |
| D5b | Open | Attributes as shown (recommended: keep only what someone checked at HiLITE) | Nothing; mild accuracy risk |
| D5c | Open | Opening month blank | Nothing |
| D5d | Open | "CORE THE BRANDED CLOTHING" left alone | Nothing |
| D8 | Open. Related, 30 Sep 19:12: "hello@marketlube.in is our mail ... i dont know about search console, will sort all those" (not an answer) | Both verification records stay (recommended: delete the unused one) | Nothing |
| D10 | Open, **unclear**. Related: 7 Oct 15:54, "Redirect those enquriies to Althameems whatsapp"; 8 Oct 12:22, "Main Phone number: 9061663675". Live: every consultation link goes to +91 90616 63675 | The business number (shipped) | Nothing. Settles with: is 90616 63675 his own WhatsApp? |
| D11 | Open. Related, 7 Oct 16:07: "Ad spent was around 3K per day ... marketlube handled production, site development, creatives, packaging design, everything literally for that brand intiially" (platform, month and year not given) | "About ₹3,000 a day on ads", undated, "reported by our team", with the partner disclosure | Nothing |
| D12 | Open. Related, 7 Oct 15:54: "working in the industry for more than 10 years" (house rule: years only from a public source such as his LinkedIn) | No number of years (live page shows none) | Nothing |
| D13a | Open | Fee not printed (live: "Fee Shared on WhatsApp; free for clients") | Nothing |
| D13b | Partly: his 7 Oct 15:54 brief ("for IT or tech related consultantations they can reach to althameem"; Fidal for marketing) matches the split; the "not sure yet, we suggest" rule is ours | As written (live) | Nothing |
| D13c | Open, **unclear**. His 7 Oct 15:54 words: "althameem (cofounder marketlube, founder xale, ...)"; the live page says "co-founder of Xale"; xale.in's author pages call both founders "Founder, Sales Head & Director" (O3b) | "co-founder of Xale" (live) | Nothing; a public accuracy point. Settles with one word |
| D15a to D15d, D15g | Open | (a) "live (checked 7 Oct 2026)"; (b) no launch date; (c) the web page's description keeps zajel.com, moot once O1 lands; (d) the green app on Google Play; (g) plain "IT support" | Nothing |
| D16 | Open | Arabic lines stay; the ZAJEL pages say English only | Nothing |
| D17 | Open | The Calicut web page indexable with all four clients | Nothing (a wrong one comes off) |
| D18a to D18h | Open | Each line stays as written; (c) both packaging timelines stay (the page and A23 disagree); (d) no AMC fee; (f) either; (h) "we can fly in" | Nothing; D18c is a standing inconsistency |
| D19 | Open | No tools list | A tools line on the AI page |
| D20a to D20e | Open. D20d's source, 4 Oct 20:55: "xale was huge help for onboarding clients too" | (a) 2022 and 2026 only; (b) no roles, three perks; (c) the old stats hidden; (d) the line stays out of E5; (e) not added | Nothing |
| D26a to D26q | Open. Related: D26a, 30 Sep 08:47, "for managing leads, they used our CRM, xale" (who followed up isn't said); D26j, 29 Sep 09:21, "Same thing we did for willmount too, grew organic followers (+50K followers)" and 30 Sep 19:12, "Willmount, no we stopped doing their marketing, need not mention this, they are my friend" (whether the reels are ours isn't said) | Each runs on the default shown in TASKS lines 148 to 164 | Nothing; (p) blocks a Malappuram page |
| D27 | Open. Related, 7 Oct 18:27: "Reelsbuddy did over 3000 videos so far. Website is not updated, thats the reality." | (a) blurred with a note; (b) totals visible | Nothing |
| D30 | Open | No AI voice label (recommended: label it) | Nothing; an honesty point |
| D31 | Open | Stays; used nowhere new | Using the Ynad film anywhere new |
| D32 | Open (G15a not sent) | Stays, uncredited; no AI film count | Any count of AI films |
| D33a to D33h | Open | Each as in TASKS lines 191 to 198 | Nothing |
| D36 | See 2.8 | Prices and the reply promise stay as published | Nothing |
| D38 | Open. Live 11 Oct 01:44: /pricing says "AED prices are excl. UAE VAT where applicable." (push 25), but the home, SaaS, packaging and Dubai pages still print AED prices with no VAT note | No note on those four pages (recommended: add it, and send G22's adviser questions) | Nothing |
| D39 | Open | 9:16 frames allowed in the wide Education tiles | Nothing |
| D40a to D40c | Open | (a) kept; (b) 30 s; (c) unchanged | Nothing |
| D43 | Open. His 4 Oct 16:30 words fit the default: "on website, enquiries should be redirected to 9061663675 on whatsapp. from marketlube" | WhatsApp hand-off only, no email | Email mode only |
| D44a to D44f | Open; (f) "Cowork noted you said keep" | Each as in TASKS lines 229 to 234 | Nothing |
| D51a to D51i, D51k, D51l | Open. Related, 7 Oct 19:58: "drillshores own placement drive" (answers the hiring campaigns, not DS-1's five job-title campaigns) and "2024 to 26 was ours" (the report period starts 20 Nov 2024; DS-5 asks for an earlier start) | Each as in TASKS lines 166 to 177 | Nothing |
| D52 | Open | Keep the headline figure on every chip | Nothing |
| D53n | Open | No report to Google | Nothing |
| D53p | Open | "Calicut" kept (live: "... Fidal P, Calicut" and "... Althameem Ali, Calicut") | Nothing |
| D53q | Open | No reviews line (recommended: yes, dated, no markup) | Nothing |
| G7 | Open (no record a monitor exists) | None | Outage alerts; **live risk** |
| G9 | Open | One Gmail owns the profile; no access list | **Live risk** (one lost login locks him out) |
| G12 | Open | Home quote block hidden | Testimonials; D53q |
| G14 | Open | Checked only in emulation | Nothing |
| G16 | Open | "Reported" rows stay reported | Nothing |
| G17 (and O5) | Open | Initials on person pages | Nothing |
| G18 | Open | Not tracked | Distribution |
| G19 | Open | DiYES page untouched | A client's page (404s, no canonical) |
| G21 | Open, optional | Unchanged | Nothing |
| G27h, G27l, G27m, G27n | Open. G27n related, 8 Oct 23:46: "other than crm, erp and hr within the xale" (modules exist; whether Xale sells them isn't said) | Today's safe wording | Proof lines on the IT pages |
| G27o | Open | Both promises printed as live since push 25 | Nothing; **live** promises he hasn't confirmed |
| G29b, G29f, G29h, G29i, G29j, G29l | Open | Each as in the logistics plan §6.2 (G29l: the ₹10,000 UAE Ads test not run) | Proof lines and outreach for push 26 |
| G31b, G31c, G31d (rest), G31e, G31h | Open. G31c related, 9 Oct 16:10: "the xale will analyse this data with rust language in backend" (volunteered; permission to print it is the question) | The AI plan's safe wording (§9.2) | Captions, a speed line, a usage figure, an incoming-call line, a Gulf voice scope |

### 3c. Ran, or run, on their defaults (answer only to change one)

| IDs | Status | Default | Notes |
|---|---|---|---|
| D53a, D53d, D53k, D53l, D53m | In push 24b now (N29) | Yes; Drillshore leads the performance page (D53m) | Last cheap chance to change: before 24b deploys, about 13 to 14 Oct |
| D53c, D53e, D53f, D53i, D53o | Defaults stand | Yes | D53f reviewed 1 Dec; D53i needs his signed-out Google run before 25 Oct; D53o goes with G10 (17 Oct) |
| D54 to D68 | **Applied** in push 25 (live 9 Oct 21:03), under his go of 8 Oct 23:54: "so make a proper plan, with good calculations, then execute it, and get it published." | As in TASKS lines 242 to 256 | Dated reviews: D55's exit test 90 days after indexing; D56 on 9 Jan 2027; D57 re-check 2 Nov; D58 on its condition; D62 after 10 Gulf proposals; D67 on 1 Dec |
| D69 to D73 | Defaults stand, under his 9 Oct 13:00 brief: "plan this thoroughly, execute this as well." | Yes | Built in push 26; D69 opens the page in the week of 9 Nov; D72's test at day 90 |
| D75, D76, D77, D78, D80, D81 | Defaults stand | Yes (D77 under its condition) | D76 rests on his 9 Oct 16:10 words; D78 on the 8 Oct pricing delegation; D77 needs N46 (section 1a) |

---

## 4. Tracker hygiene found on the way (no founder input needed)

- **At a glance:** "46 decisions ... 23 things only you can do" is stale (78 decision IDs and 27 founder rows today); its "Next" line still describes 10 Oct's steps.
- **G26 repeats G27** (a = G27a, b = G27g, c = G27c; its 23:58 answers are recorded in the answers doc): fold it into G27. **G28** only points at G27c and D42 plus a "done 9 Oct" list: fold it the same way.
- **G27b and G29c are one ask** (ZAJEL ask 12): keep G29c, mark G27b "see G29c".
- **G24** is mostly pointers; its own items are check-up 4 (12 to 14 Oct), the signed-out Google run (before 25 Oct), Keyword Planner for cities, the daily indexing queue and the SpiderWorks office question.
- **N3** still says "Write Cowork check-up 2", but check-ups 2 and 3 ran (8 and 9 Oct): re-read N3 against both reports and keep only what neither did.
- **T21's ETA** names "N46 and G31a, G31i and the mask approval"; G31's row also needs G31g. Align them.
- **D53b** is now only D25 and D51j: the Kochi place lists left in push 24a (10 Oct 16:25).
- **D38's "Now"** should say /pricing already carries the VAT note (push 25); the home, SaaS, packaging and Dubai pages don't.
- **Live defaults worth printing in their rows:** D10 (every consultation link goes to +91 90616 63675), D13a ("Fee Shared on WhatsApp; free for clients"), D13c ("co-founder of Xale").
- **Next free IDs** at 959ec13: D83 and G32 (unused anywhere in `docs/`). Push 24b's tracker commit may add rows, so re-check before filing.
