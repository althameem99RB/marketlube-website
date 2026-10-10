# AI agents and chatbots: the proof sheet (push 27, T21)

**Built 9 Oct 2026, 16:19 to about 16:50 IST. Research only.** Nothing in the repo, its worktrees, the live sites or any account was changed. Web requests: 24 reads of xale.in (16:21 to 16:23 IST, 3 to 4 seconds apart), 6 of marketlube.in (16:26), one Google Play search (16:27), one DuckDuckGo request (HTTP 202 on the first request, so I stopped), one Bing request (it returned unrelated pages to an automated request; not used), six web searches (about 16:26 to 16:32). Saved pages and text extracts are in `proof-raw/` (this folder); crop and blur previews of the founder's screenshots are in `proof-media/` (private, not for publishing).

**Labels** (the site's own, plus one for screenshots): "as xale.in describes it" (xale.in's words, read on a date), "reported by our team" (the founder's words), "our screenshot" (a screen our team captured, dated), "Xale's own figures" (a figure xale.in publishes), "demo data" (the ten Xale films). Prices are push 25's `prices.ts` "from" prices, before GST. IDs in this file (AG-P, AG-X, AG-F, AG-Q) are local; the plan maps them to tracker IDs (TASKS says T21 takes the next free IDs after the IT and logistics plans).

---

## Read this first

1. **Most of the founder's new Malayalam chatbot facts are already public on xale.in, in more detail than his message.** Xale AI answers by chat or on a live voice call, Malayalam by default, from the team's own leads, deals, follow-ups, calls and people; it runs reports, says what each person did today and ranks callers (xale.in/ai-crm, "Updated 8 October 2026", read 9 Oct 16:22 IST). It is on every Xale plan (xale.in/pricing) and "ships in Xale CRM today" (xale.in/about). So the site quotes xale.in for the feature and uses the founder only for what xale.in doesn't say.
2. **Founder-only, label "reported by our team":** Xale's customers use it every day (his "All our clients use it on day to day basis"); the backend that analyses the data is written in Rust. **Never printed in any form:** "without any delays" (no measurement exists, and xale.in says nothing about answer speed); any count or share of customers using it; customer names beside it.
3. **The two screenshots are genuine Xale screens and match xale.in point by point** (assistant and telecaller modes in one interface, Malayalam live voice, chat, a model picker, automations from a chat request). They can be published once cropped and blurred, captioned as our screenshots, never as samples. They come from a live workspace, very likely a client's ("Pre Visa" is a study abroad stage, and register §9 records that our claude.ai Xale connector signs in as Skymark's admin), so the staff name and the call count are blurred whoever's data it is. Crop and blur coordinates are checked on previews (§5).
4. **The AI receptionist is still one founder-reported line** (Skymark, D66). xale.in describes no AI receptionist: incoming calls are routed to people (/call-routing-crm), and the telecaller is started by a person on one student ("It is a call with that person, not a list being dialled"). Pages chasing "ai receptionist" (1K to 10K) stand on that single unverified sentence until G27d is answered.
5. **No AI agent built for a client outside Xale is on file, and no WhatsApp AI agent at all.** "We build AI agents" is an offer with push 25's prices, not a track record. The track record is Xale AI, built by the team behind Marketlube.
6. **Nobody else describes Xale AI.** Six web searches and a Google Play search found no third-party words. Xale's Android app is "an APK with in-app updates" (xale.in/xale-facts), and Google Play lists no Xale app for "xale crm" (12 results, none Xale's). Searches for "Xale CRM" surface XSale, an unrelated CRM by XCore Technology JSC, on G2: never cite those reviews.

---

## 1. Sources read

| Source | Read (9 Oct 2026, IST) | Saved copy (this folder) |
|---|---|---|
| xale.in: /sitemap.xml (184 URLs), /llms.txt, /llms-full.txt | 16:21:22, 16:21:38, 16:21:41 | `proof-raw/xale/` |
| xale.in: / (home), /ai-crm, /ai-telecaller, /best-ai-calling-crm, /best-telecalling-crm, /crm-reports-analytics, /crm-with-call-recording, /call-routing-crm, /crm-automation, /features, /platform, /xale-facts, /pricing, /crm-integrations, /customers/skymark-education, /about, /contact, /compare, /customers, /locations/kerala, /internal-team-chat-crm | 16:22:16 to 16:23:30, in that order (exact times in `proof-raw/xale/reads.log`) | `proof-raw/xale/*.html` and `*.txt`; sha256 (first 16): ai-crm `cb0f1c4b8a373b97`, ai-telecaller `d2275cc816d4dfa3`, pricing `34f19b851a297747`, llms-full `91178dce6dfbf479` |
| marketlube.in live: /services/ai-automation, /services/crm-development, /case-studies/xale, /llms.txt, /blog/ai-agents-for-business, /blog/ai-in-crm | 16:26:12 to 16:26:30 | `proof-raw/ml/` |
| Repo, branch `redesign/midnight` at `6b6bc4b` (live through push 23): `src/content/services.ts` (crm-development, ai-automation), `case-studies.ts` (Xale, Skymark), `showcase/saas-videos.ts`, the 11 posts that mention Xale AI, a telecaller or a receptionist | 16:24 to 16:40 | read in place |
| Push 25 worktree `.claude/worktrees/it-25` at `fa2ebda` plus its uncommitted edits (read only): `services.ts`, `prices.ts`, `src/app/pricing/page.tsx`, `docs/CONSENT-REGISTER.md`, `scripts/lib/it-lint.mjs` | 16:24 to 16:40 (AI lines re-checked after `fa2ebda` landed at 16:22: unchanged) | read in place |
| `docs/CONSENT-REGISTER.md` §1 Skymark, §2 Xale, Xale AI, Xale films, ReelsBuddy, §9; IT plan D66, G27d, G27e, §5 rule 1, §5.8, §6.1, §12.4, §17.4.6; critique-proof findings 3, 10, 14; round 2 README; founder answers file (rounds 1 to 3) | 16:20 to 16:35 | read in place |
| The founder's screenshots, `source-media/xale-ai/` (viewed with Read; sha256 first 16: panel `5200c93a6bdcf7df`, 934 x 1612; voice `c6a26a0f2cde2fbf`, 3360 x 2100) | 16:19 | previews in `proof-media/` |
| Third party: WebSearch ("Xale" CRM AI Malayalam voice; "Xale CRM" review OR "Xale AI" telecaller; "Xale Private Limited" OR "xale.in" CRM study abroad; Xale CRM app Android Kozhikode Google Play; xale.in study abroad CRM Kozhikode "Xale"; "Xale AI" Malayalam); Google Play search "xale crm" (en_IN, IN) | 16:26 to 16:32; Play 16:27:08 | `proof-raw/third/` |

---

## 2. Claims we may make

Each claim is written as a page may print it. **Home** is the one page that tells it in full (IT plan §5, rule 1, "One home per proof"); everywhere else it is **named** in one plain sentence linked to the home. If push 27 opens a separate AI agents page, that page becomes the home of every row whose home is the AI page, and the AI page keeps one pointer sentence. Quote numbers (A1, B3...) point to Appendix A. "AI page" = `/services/ai-automation`.

### 2.1 Who built it

| ID | Claim, exact wording | Source | Label | Home | Named only on | Conditions |
|---|---|---|---|---|---|---|
| AG-P0 | "Xale CRM, made by Xale Private Limited, is built by the team behind Marketlube." / "Xale AI, which our team built" (the live AI page's FAQ wording) | register §2 (Xale row); live AI page | ours | `/case-studies/xale` | every page that names Xale AI, once | xale.in credits "Xale Private Limited" and Arjun CV as "Founder, CTO & Director"; never "Marketlube's product" or "Marketlube's AI" |

### 2.2 Xale AI, the assistant (public on xale.in)

| ID | Claim, exact wording | Source (read 9 Oct) | Label | Home | Named only on | Conditions |
|---|---|---|---|---|---|---|
| AG-P1 | "Xale AI, the assistant inside Xale CRM, answers by chat or on a live voice call, as xale.in describes it." | /ai-crm 16:22 (A1) | as xale.in describes it | AI page, deliverable "AI assistants on your own data" (live) | CRM page "AI features" (live); Xale case study point (live); posts C1, C8, CP1, CP3 | link xale.in/ai-crm; "assistant" for the chat and voice answers, "AI voice agent" only for the telecaller |
| AG-P2 | "On a voice call it speaks Malayalam by default, with English a click away, and you can interrupt it mid-sentence." | /ai-crm (A4); home (D1) | as xale.in describes it | AI page FAQ "Can the automations and the AI work in Malayalam?" (live) | Xale case study; the Malayalam chatbot post | never "a Malayalam interface" (AG-X8) |
| AG-P3 | "It answers from the team's own leads, deals, follow-ups, calls and staff, runs a report and draws the chart, and tells a manager what each person did today." | /ai-crm (A2) | as xale.in describes it | AI page deliverable "Reports that answer back" (live) | CRM page; IT10; any "ai business analytics" copy | none |
| AG-P4 | xale.in's own example questions, quoted as examples: "Who was the top caller this month?", "Ratio of connected calls to calls made, per counsellor, this month." and "Show enrolments by source and month this year, as a bar chart." | /ai-crm (A7); /crm-with-call-recording (I1) | xale.in's examples | the Malayalam chatbot post (new) | IT17, IT10 | examples, never results; no figures attached |
| AG-P5 | "Answers about leads, deals and follow-ups cover only what the person asking may see; call counts and the top-caller ranking cover the whole workspace." | /ai-crm (A5) | as xale.in describes it | C8 `llm-integration-guide` (live, full sentence) | AI page keeps its live "lead and follow-up questions only from what the person asking may see" | keep the qualifier: call rankings are workspace-wide, so never "every answer is limited to what you may see" |
| AG-P6 | "Each answer shows what it looked up and the filters it used, so a number can be checked." | /ai-crm (A6) | as xale.in describes it | AI page deliverable (live) | C8 | none |
| AG-P7 | "Xale AI is on every Xale plan, switched on for a workspace by its admin, as xale.in describes it (read 9 Oct 2026)." | /pricing 16:23 (E1); /ai-crm (A1); /about (F1) | as xale.in describes it | AI page, ownership FAQ (live: "its automations and Xale AI come with Xale's own subscription") | Xale case study | this is the public form of "live for Xale's customers today"; date it |
| AG-P8 | "Describe a rule in plain English or Malayalam and Xale AI drafts it in the automation builder for a person to check and save." | /ai-crm (A8) | as xale.in describes it | AI page FAQ (live) | screenshot 2 shows it; IT10 | none |
| AG-P9 | "Ask it to nudge a teammate and it sends the nudge once you confirm." | /ai-crm (A9) | as xale.in describes it | IT17 or a refresh of C6 `ai-agents-for-business` | AI page FAQ "How does a person stay in control?" | an action taken after a person confirms: the agent pattern our offer sells |
| AG-P10 | "Its models come from Anthropic, Google Gemini or OpenRouter, managed by Xale." | /ai-crm (A3); /xale-facts (G2) | as xale.in describes it | C8 (live) | IT17; the Malayalam post's "how it's built" section | never a partnership or certification (AG-X6); never "runs on Gemini 2.5 Flash" |
| AG-P11 | "Recorded calls are transcribed on demand, tuned for calls that mix Malayalam and English." | /ai-crm (A10) | as xale.in describes it | C1 `ai-in-crm` (live) | CRM page; IT17 | "on demand", never "every call automatically" (AG-X7) |
| AG-P12 | "Xale also works as an MCP server, so a person can use the CRM from Claude, ChatGPT or other AI apps with exactly the access they have in Xale." | /ai-crm (A11) | as xale.in describes it | CP1 `how-to-use-ai-in-business-operations` (dated 15 Oct) | C6 refresh; IT17 | none |
| AG-P13 | "Xale AI can look up, run or draft more than 40 things (Xale's own figure)." | /platform 16:22 (H1) | Xale's own figures | AI page or Xale case study, once | none | a new figure: add it to the register's Xale AI row first |

### 2.3 Xale's telecaller, the AI voice agent (public on xale.in)

| ID | Claim, exact wording | Source | Label | Home | Named only on | Conditions |
|---|---|---|---|---|---|---|
| AG-P14 | "Xale's telecaller is an AI voice agent built into Xale CRM that runs the call in Malayalam or English, as xale.in describes it." | /ai-telecaller 16:22 (B1) | as xale.in describes it | AI page deliverable "AI voice agents and receptionists" (push 25) | CRM page pointer (push 25); `/pricing` AI proof line (push 25); IT17; IT10 | push 25's sentence, word for word; link xale.in/ai-telecaller |
| AG-P15 | "Someone on the team opens it on one student and hands the phone over. In xale.in's words, "It is a call with that person, not a list being dialled."" | /ai-telecaller (B2) | as xale.in describes it | AI page FAQ "Do you build AI agents and chatbots?" | CP1 (already quotes it); IT17 | required wherever "AI calling agent" is used, so nobody reads it as an autodialler (AG-X5) |
| AG-P16 | "It says up front that it is an AI, and when the student asks for a person it books their own counsellor's follow-up and leaves the note." | /ai-telecaller (B3, B4) | as xale.in describes it | AI page (live FAQ and push 25 deliverable) | IT16, IT17 | none |
| AG-P17 | "It speaks Malayalam the way a Kozhikode telecaller does, with the English words Kerala callers use, in a Malabar or a standard register." | /ai-telecaller (B5, B6); /best-ai-calling-crm (C1) | as xale.in describes it | the Malayalam chatbot post | AI page; IT17 | quote /best-ai-calling-crm's "a Malayalam AI voice agent built in Kozhikode" only without its "best" claims |
| AG-P18 | "Its calls keep to a 10:00 to 20:30 window, a student's "do not call" is honoured on the next call, and a practice mode rehearses a call without saving anything." | /ai-crm (A13) | as xale.in describes it | IT17, beside the TRAI and DPDP section | none | never "TRAI compliant" (AG-X20) |
| AG-P19 | "Xale routes an incoming call to the caller's own counsellor while the phone rings and turns a new number into a lead, as xale.in describes it. That part is rules, not AI." | /call-routing-crm 16:22 (K1) | as xale.in describes it | IT16 (the AI receptionist post: the no-AI option) | none | the honest contrast to an AI receptionist |

### 2.4 New founder facts (9 Oct 2026), label "reported by our team"

| ID | Claim, exact wording | Source | Label | Home | Named only on | Conditions |
|---|---|---|---|---|---|---|
| AG-P20 | "Xale's customers use Xale AI every day, by text or by voice (reported by our team)." | founder, chat, 9 Oct about 16:20 IST: "yes its available for customers today. All our clients use it on day to day basis. by text, by voice. Both. we can pick." | reported by our team | AI page: one sentence after AG-P1 | Xale case study, one line; the Malayalam chatbot post | no count, share, "all", customer names or the "Used by" list beside it (AG-X2); covers Xale AI only, never Xale's Android app (push 25's rule stands) |
| AG-P21 | "Owners and admins use it to check the day's sales and operations numbers, such as who made the most calls or enrolments today, without building a report (reported by our team)." | founder, round 3 (9 Oct, about 16:10 IST per the answers file); capability in /ai-crm (A2, A7, A15) | reported by our team (the use); as xale.in describes it (the capability) | the Malayalam chatbot post | AI page, as AG-P3 | his "employee of the month" becomes "who did the most this month"; never "best" |
| AG-P22 | "Its backend analyses that data in Rust, built for fast answers on large call and CRM logs (reported by our team)." | founder, round 3: "the xale will analyse this data with rust language in backend, for faster and efficient processing of data" | reported by our team | one technical home: IT17 or the Malayalam post | nowhere else | no time figure, no "instant", "real-time" or "no delay" (AG-X1); "large" rests on AG-P31; ask AG-Q5 before "Rust" goes on a service page |

### 2.5 The founder's screenshots (our screenshots, 9 Oct 2026; details in §5)

| ID | Claim | Source | Label | Home | Named only on | Conditions |
|---|---|---|---|---|---|---|
| AG-P23 | The voice screen, cropped, name and count blurred, captioned: "Xale AI on a live voice call in Malayalam, in Xale CRM (our screenshot, 9 October 2026). Asked "Which employee made the most calls today?", it answers with the name and the day's call count, which we blurred." | `xale-ai-voice-malayalam-2026-10-09.png` | our screenshot | AI page, beside "AI assistants on your own data" | the Malayalam chatbot post may reuse it with the same caption | §5's crop and blur; never under `public/samples/`, never through `SampleScreen.tsx`, never the word "sample" |
| AG-P24 | The AI panel, cropped, captioned: "The Xale AI panel inside Xale CRM (our screenshot, 9 October 2026): a Malayalam button, Voice and Telecaller modes, a model picker, and suggested questions for analytics, automations and learning the CRM." | `xale-ai-panel-2026-10-09.png` | our screenshot | Xale case study, at its Xale AI point (or the AI page; one place) | none | crop off the client dashboard strip ("Pre Visa 530") |

### 2.6 The AI receptionist (D66, unchanged)

| ID | Claim, exact wording | Source | Label | Home | Named only on | Conditions |
|---|---|---|---|---|---|---|
| AG-P25 | "We have an AI receptionist in place for Skymark Education (reported by our team)." | founder, 8 Oct 2026, 23:58: "ai receptionist we have for skymark education"; push 25 register row | reported by our team | AI page (push 25 proof note and deliverable) | CRM page pointer and `/pricing` proof line (push 25); IT16, one sentence | never the Skymark case study, the ERP page or a gate; never "built for Skymark"; nothing on how it works (calls or WhatsApp, languages, since when) until G27d (AG-X4) |

### 2.7 Marketlube's offer: AI agents built for a business

| ID | Claim, exact wording | Source | Label | Home | Named only on | Conditions |
|---|---|---|---|---|---|---|
| AG-P26 | "We build AI agents for businesses: assistants that answer from your own data, WhatsApp chatbots on the official API that hand over to a person, and AI voice agents or AI receptionists, one call flow in English or Malayalam, on your existing telephony." | founder, 9 Oct: "you can talk about getting ai agents in marketlube as well"; push 25 `prices.ts` scopes | an offer (no proof label) | AI page (or a new AI agents page) | `/pricing`; IT16, IT17, the Malayalam post (first money link) | never followed by "as we did for" a client, except AG-P25's exact line |
| AG-P27 | Prices in the copy form `src/lib/price.ts` gives them: an assistant on your own data from ₹1.5 lakh (AED 8,000), 4 to 6 weeks; a WhatsApp chatbot on the official API with hand-over from ₹50,000 (AED 4,000), 2 to 3 weeks; an AI voice agent or AI receptionist, one call flow in English or Malayalam, from ₹2 lakh (AED 10,000), 4 to 6 weeks, then a 30-day pilot; a workflow with an AI step from ₹50,000 (AED 2,500), 2 to 4 weeks; a logged workflow from ₹25,000 (AED 1,500), 1 to 2 weeks. Before GST; "Messages, call minutes and model usage are billed at cost, in your accounts." | push 25 `prices.ts` rows `ai-assistant`, `ai-whatsapp`, `ai-voice`, `ai-step`, `ai-workflow`; AI page cost FAQ | "from" prices | `/pricing` (the list) and the AI page's cost FAQ | posts, linking `/pricing` | print through `rs()` and `gulf()` only (push 25's price lint); the same figure in AED, QAR and SAR |
| AG-P28 | "An AI that speaks to customers says up front that it is an AI and hands over to a person when asked, and anything AI writes for a customer waits for a person to approve it." | live AI page FAQ "How does a person stay in control?" | our rule | AI page | IT16, IT17 | none |
| AG-P29 | "AI calls to customers in India fall under TRAI's rules on commercial calls and the DPDP Act's consent rules, so each call flow's consent and recording settings are agreed with you before it goes live." | push 25 AI deliverable (critique, proof 14) | our rule | AI page | IT16 and IT17 cite the primary sources, read on the day | the rules themselves are another stage's research (`dl/trai-*` in this folder) |

### 2.8 Context we may reuse

| ID | Claim | Source | Label | Home | Named only on | Conditions |
|---|---|---|---|---|---|---|
| AG-P30 | "Two of the ten films we made for Xale show Xale AI answering report questions by voice, on demo data." | live Xale case study; `showcase/saas-videos.ts` (`xale-call-audit-ai`, 32.6 s; `xale-numbers-you-can-open`, 15.0 s) | demo data | `/services/saas-explainer-videos` | AI page hero stills (live); Xale case study | the films' figures are demo data and are never repeated as results |
| AG-P31 | "60,000+ counsellor calls synced to leads in a single month (Xale's own figures, September 2026)" | /platform (H2): "Platform figures, September 2026. Anonymised totals across Xale workspaces; demo and test workspaces excluded." | Xale's own figures | Xale case study | AG-P22's "large call logs" | add to the register first; never as calls made or answered by AI (AG-X21) |
| AG-P32 | "1,000+ users and 5 lakh+ leads (Xale's own figures, October 2026)" | register §2, Xale row | Xale's own figures | Xale case study | posts (C1 already) | about Xale as a whole, never as Xale AI users (AG-X2) |

---

## 3. Claims we may not make, and why

| ID | Don't write (or anything like it) | Why | Write instead |
|---|---|---|---|
| AG-X1 | "answers without any delay", "instant answers", "real-time AI", "answers in seconds", "N times faster thanks to Rust" | No measurement anywhere. xale.in says nothing about answer speed; its "near real-time" line is about report figures that "refresh within a few minutes" (/crm-reports-analytics) | AG-P22, labelled; or a measured time from a recording (AG-Q11) |
| AG-X2 | "All Xale clients use it daily", "1,000+ users talk to Xale AI", any percentage, or "JAIN, Sterling, Skymark ... use Xale AI" | Usage isn't public; register §2: Xale AI is quoted "never as a client result"; "1,000+ users" is about Xale, not its AI; xale.in's "Runs on Xale" strip on /ai-crm names customers of the CRM, not AI users | AG-P20 |
| AG-X3 | "Xale's AI receptionist", "Xale answers incoming calls with AI", "a 24/7 AI receptionist" | xale.in describes none: incoming calls ring a person (/call-routing-crm), the telecaller is started by a person on one student, and its calls keep to 10:00 to 20:30 | AG-P14 to AG-P19; the receptionist only as AG-P25 |
| AG-X4 | "We built Skymark an AI receptionist", "Skymark's AI receptionist answers in Malayalam on calls and WhatsApp", any detail, or Skymark on the AI page's case-study cards | G27d is open; D66 and critique-proof finding 3; xale.in's Skymark page (read 16:23) says nothing about AI | AG-P25, word for word |
| AG-X5 | "Our AI calling agent dials your leads automatically", "bulk AI calls", "thousands of AI calls a day", "AI autodialler" | xale.in: "It is a call with that person, not a list being dialled"; no volume data; TRAI's rules on commercial calls (and the seven-day rule for enquiry-based calls, tracker O3 and N10) | AG-P15 |
| AG-X6 | "Xale AI runs on Gemini 2.5 Flash", "powered by Google", "Google, Anthropic or OpenAI partner" | xale.in names three providers (A3); "Gemini 2.5 Flash" is public only for call transcription (G4); the screenshot shows one selection in a picker; no partnership is on file | AG-P10 |
| AG-X7 | "trained on your data", "fine-tuned on your CRM", "your data never leaves India", "on-premise AI", "transcribes every call automatically" | xale.in describes answers drawn from the workspace's data under access rules, models managed by Xale from outside providers, and transcription "on demand"; no training, residency or on-premise claim exists | AG-P1, AG-P5, AG-P11 |
| AG-X8 | "a Malayalam CRM", "a Malayalam interface" | /xale-facts: "English interface, with support and onboarding in English and Malayalam" (G1); the Malayalam labels on the voice screen are that screen's, not the CRM's | AG-P2 |
| AG-X9 | "every Malayalam dialect", "Hindi, Tamil or Arabic voice agents" | xale.in: Kozhikode and Malabar or standard Malayalam, plus English; D64: no Arabic build exists; `ai-voice` scopes one flow in English or Malayalam | AG-P17; the price row's language line |
| AG-X10 | "Xale's Malayalam chatbot answers your customers on WhatsApp or your website" | Xale AI works inside the CRM for the team; its telecaller speaks to a student on a call a person starts; no WhatsApp or website chatbot is on file, Xale's or ours | AG-P1, AG-P14; AG-P26 as an offer |
| AG-X11 | "We've built WhatsApp AI agents", "AI agents for clinics, schools or real estate firms", "AI agents for our Gulf clients" | No such build is on file (G27k open; AG-Q10); "ai receptionist for clinics" and "for schools" have no proof at all | AG-P26 and AG-P27 as offers |
| AG-X12 | "AI proposal maker", "AI invoices", or AI anywhere near ReelsBuddy's quotation and invoice module | G27e is open | the ERP page's module wording (push 25) |
| AG-X13 | "AI business analyser" as a ReelsBuddy, accounting software or client build | the founder's 8 Oct list is use cases to sell, not builds on file | AG-P3 for Xale; AG-P26 as an offer |
| AG-X14 | The screenshots uncropped (tabs, the "'Claude' started debugging this browser" banner, the macOS dock with its badges), the staff name, the call count, "Pre Visa 530"; calling them samples; storing them under `public/samples/` or rendering them through `SampleScreen.tsx`; saying whose workspace they show; a screen recording whose audio speaks a name | personal data (register §4), probably a client's data (register §9), and the sample-screen rules (D65; the push 25 lint demands "Sample screen:" alts for anything under `samples/`) | §5 |
| AG-X15 | "best", "top", "#1", "leading" Malayalam AI chatbot or AI calling agent, in our copy, titles or H1s; repeating xale.in's own "best AI calling CRM" | house rules; xale.in's superlatives are its own claims | plain descriptions |
| AG-X16 | "cuts calling costs by X%", "doubles conversions", "replaces your telecallers", "answers every call" | no data; xale.in frames the telecaller as handing students to their counsellors | AG-P16 |
| AG-X17 | "Xale AI answers any question" or anything implying a general chatbot like ChatGPT | the founder's "or any questions they have" is about the business's data; xale.in scopes answers to the workspace's records and setup | AG-P1, AG-P3 |
| AG-X18 | "Marketlube clients get Xale AI" or "Xale AI is a Marketlube service" | Xale is Xale Private Limited's product with its own subscription (live AI page FAQ) | AG-P0, AG-P7 |
| AG-X19 | "AI agent development company in Dubai" or Gulf AI proof | no Gulf AI build and no UAE office | AED prices as an offer only |
| AG-X20 | "TRAI compliant", "TRAI approved", "DPDP certified" | no certification exists; the rules apply to each call flow | AG-P29 |
| AG-X21 | "60,000+ calls a month handled by Xale AI" | that figure is "counsellor calls synced to leads" | AG-P31, as written |
| AG-X22 | "Xale's Android app is used every day by its customers" | push 25's rule: no source says so; the founder's 9 Oct answer covers the AI only | xale.in's description of the app |
| AG-X23 | G2 or Capterra reviews of "XSale" as Xale's | a different product (XCore Technology JSC) | none: no third-party reviews of Xale exist |
| AG-X24 | "Xale AI answered correctly that X made 132 calls" or any claim about the accuracy of the screenshot's answer | we can't check the workspace's data | the caption describes what is on screen only |

---

## 4. The founder's new Malayalam chatbot facts: public on xale.in, or his alone

His words (round 3, 9 Oct, about 16:10 IST per `docs/research/it-founder-answers-2026-10-08.md`; the workflow brief says about 16:35) and the follow-up (about 16:20 IST).

### 4.1 Public on xale.in (quote xale.in, label "as xale.in describes it")

| ID | His fact | xale.in says (Appendix A) |
|---|---|---|
| AG-F1 | An AI chatbot in Xale for checking internal reports of sales and operations teams | "Xale AI is the assistant inside the web CRM ... Ask it by chat ... or start a live voice call" (A1); "runs reports with the Custom Report Builder's own measures and draws the chart" (A2); "Ask the way you would ask your operations lead." (A15) |
| AG-F2 | Including call analytics; "most amount of connected calls" | "Ratio of connected calls to calls made, per counsellor, this month." and "Who was the top caller this month?" (A7); "call counts, the top-caller ranking ... cover the whole workspace" (A5); I1 |
| AG-F3 | "activities in crm" | "tells you what each person did today and who is working now" (A2); "Which leads were reassigned this week, and to whom?" (/ai-crm) |
| AG-F4 | An admin or business owner asks | "switched on per workspace in Settings > AI Assistant" (A1); use cases for "Managers and branch heads" and "Admins and new joiners" (/ai-crm) |
| AG-F5 | Replies in Malayalam | voice: "Malayalam by default, English on a click" (A4); rules drafted from Malayalam (A8). Chat replies in Malayalam: xale.in says "in Malayalam or English" without separating chat from voice; the panel screenshot's Malayalam button and his "by text" back it |
| AG-F6 | Available for customers today | "Every plan includes all of that" (E1); "Everything below ships in Xale CRM today." (F1); "a plain summary of what the product does today" (F2) |
| AG-F7 | By text and by voice; the user picks | "Ask it by chat ... or start a live voice call" (A1); "have typed answers read aloud" (A4) |
| AG-F8 | Xale has AI voice calling agents (8 Oct) | the telecaller (B1), "a Malayalam AI voice agent built in Kozhikode" (C1) |
| AG-F9 | (screenshots) assistant and telecaller in one interface; a model picker; automations from chat | "Switch Xale AI from assistant to telecaller and pick the student." (A12); "Models come from Anthropic, Google Gemini or OpenRouter" (A3); A8 |

### 4.2 Founder-reported only (label "reported by our team", or not printed)

| ID | His fact | Status | Wording |
|---|---|---|---|
| AG-F10 | "All our clients use it on day to day basis" | founder only | AG-P20 (no "all", no count) |
| AG-F11 | "the xale will analyse this data with rust language in backend, for faster and efficient processing of data" | founder only; not on xale.in (no "Rust" on any page read, or in llms-full.txt) | AG-P22 |
| AG-F12 | "to given prompt reply without any delays" | not printable: no measurement | AG-P22's "built for fast answers" |
| AG-F13 | Examples "who did most enrolments today" and "employee of the month" | founder's examples; xale.in has "enrolments by source and month" and "Rahul's scorecard for this month", not these exact ones | AG-P21 |
| AG-F14 | "or any questions they have" | not printable as "any question" | AG-X17 |
| AG-F15 | "ai receptionist we have for skymark education" (8 Oct) | founder only; nothing on xale.in, including its Skymark page | AG-P25 |
| AG-F16 | "you can talk about getting ai agents in marketlube as well" | a permission, not a claim | AG-P26 |
| AG-F17 | The model picker shows "Gemini 2.5 Flash" | seen in our screenshot only; xale.in names Gemini 2.5 Flash for transcription, not for Xale AI | caption may show it; copy never claims it (AG-X6) |

---

## 5. The two screenshots

Both were viewed in full (Read tool, 9 Oct 16:19 IST). The Malayalam is translated here by me; the founder or another native reader should check it before it goes in a caption.

### 5.1 `xale-ai-voice-malayalam-2026-10-09.png` (3360 x 2100, captured Fri 9 Oct 4:17 PM per the menu bar)

- **What it shows:** app.xale.in in Chrome; the Xale AI live voice screen. Header "Xale AI" with "ലൈവ് വോയ്സ് · മലയാളം · 0:15" (Live voice · Malayalam · 0:15). Top right: "അസിസ്റ്റന്റ്" (Assistant, highlighted) and "ടെലികോളർ" (Telecaller), a list button with "3", "മലയാളം" (Malayalam), close. A voice orb; "കേൾക്കുന്നു... പറഞ്ഞോളൂ" (Listening... go ahead). The question, in grey: "ഇന്ന് ഏറ്റവും കൂടുതൽ കോൾസ് ചെയ്ത എംപ്ലോയി ആരാണ്?" (Which employee made the most calls today?). The answer: "ഇന്ന് ഏറ്റവും കൂടുതൽ കോൾസ് ചെയ്തത് [name] ആണ്, [number] കോൾസ്." ([name] made the most calls today: [number] calls). Mic, keyboard and end-call buttons. The Malayalam mixes in English words ("കോൾസ്" calls, "എംപ്ലോയി" employee), as xale.in says its Malayalam does (B5).
- **What it proves:** the live voice call in Malayalam (A4), the assistant and telecaller modes in one interface (A12), a calls question answered from the team's own data (A2, A7). It does not prove daily use, speed, Rust, or that the answer was right (AG-X24).
- **What must go:** the macOS menu bar, the 13 browser tabs (Claude, Search Console, Analytics, Business Profile, PageSpeed, Keyword Planner, Meta Business and others), the address bar, the "'Claude' started debugging this browser" banner, the dock (with a Reminders badge); the staff name "[staff name]" (register §4: personal data); the count "132" (a figure from a live workspace, probably a client's: register §9 if Skymark's).
- **Checked crop and blur (original pixels):** crop `x=6, y=350, w=3348, h=1575`; then blur the name at `x=1772 to 1948, y=1138 to 1214` and the count at `x=2052 to 2148, y=1138 to 1214` (coordinates inside the crop; in the original add 6 and 350). Preview: `proof-media/preview-voice-cropped-blurred-1600w.png` (ffmpeg `crop`, then `boxblur=lr=16:lp=8` on each region; nothing legible remains). The crop is 2.13 : 1; a phone layout may want a centre crop of the orb, question and answer, with the header's "Live voice · Malayalam" and the mode buttons carried by the caption instead.
- **Caption draft:** "Xale AI on a live voice call in Malayalam, in Xale CRM (our screenshot, 9 October 2026). Asked "Which employee made the most calls today?", it answers with the name and the day's call count, which we blurred."
- **Alt draft:** "Screenshot of Xale AI's live voice screen in Malayalam, with Assistant and Telecaller buttons: the question "which employee made the most calls today?" and the spoken answer, its name and call count blurred."

### 5.2 `xale-ai-panel-2026-10-09.png` (934 x 1612)

- **What it shows:** the Xale AI side panel: "Xale AI", a "മലയാളം" button, "Clear"; a model picker showing "Gemini 2.5 Flash"; "Voice" (active), "Telecaller", mute. "Ask Xale AI: Ask about your data, build an automation, or learn how the CRM works. Tap to try one:"; ANALYTICS ("How many leads today?", "Compare this week vs last", "Who's my best counsellor this month?"), BUILD AUTOMATIONS ("Create an automation: assign every new lead to counsellors equally", "Build a rule: add a follow-up for tomorrow when a lead is assigned"), LEARN THE CRM ("What does 'overdue' mean?", "What's the difference between a lead and a deal?", "Which stage should I move an interested lead to?", "Explain my pipeline stages"); "Ask anything about your CRM..." with Send; "Enter to send · Shift+Enter for newline · mic = live voice call · ⌘K to toggle". At the left edge, a client dashboard: a search box, "Pre Visa 530", "Leads that rea...", coloured bars.
- **What it proves:** chat and voice in one panel (A1, A4), a Malayalam switch, the telecaller one click away (A12), automations drafted from a chat request (A8), CRM help (A2: "explains the workspace's own stages"), a model picker (A3). It does not prove which model customers use (AG-X6).
- **What must go:** the dashboard strip (x 0 to 137) with "Pre Visa 530"; the thin browser edge at the top. Nothing else is personal.
- **Checked crop (original pixels):** `x=138, y=24, w=786, h=1576`. Preview: `proof-media/preview-panel-cropped.png`. Nothing to blur.
- **Caption draft:** "The Xale AI panel inside Xale CRM (our screenshot, 9 October 2026): a Malayalam button, Voice and Telecaller modes, a model picker, and suggested questions for analytics, automations and learning the CRM."
- **Alt draft:** "Screenshot of the Xale AI panel in Xale CRM: a Malayalam button, a model picker set to Gemini 2.5 Flash, Voice and Telecaller buttons, and suggested questions such as "How many leads today?" and "Create an automation: assign every new lead to counsellors equally"."

### 5.3 Rules for both

- Captioned as our screenshots of Xale CRM, dated, with what was blurred; never "sample", never presented as a named client's system; the English translation in the caption or alt.
- Files outside `public/samples/` (for example beside the Xale case study's images in `public/case-studies/xale/`), so push 25's sample lint never applies to them and never passes them as samples.
- A new register row before they ship: §2 (ours), "Xale AI screenshots, 9 Oct 2026: crops, staff name and count blurred, client dashboard cropped; label 'our screenshot'", with a §4 note for the blurred staff name, and a §9 note if the founder says the workspace is Skymark's.
- The originals stay git-ignored in `source-media/xale-ai/`; only the processed crops are committed.

---

## 6. What each AI search can stand on (round 2 volumes, India unless stated)

| Search | Proof we can use | Strength | Gap |
|---|---|---|---|
| ai calling agent (1K to 10K; UAE 10 to 100, top bid ₹2,279) | AG-P14 to AG-P18, the Telecaller button in both screenshots, AG-P27's `ai-voice` | medium: our team's real product, in Malayalam; person-started calls; education teams; no client build | xale.in is the product page; no Gulf proof |
| ai receptionist (1K to 10K, up 900% year on year) | AG-P25 only; AG-P19 as the no-AI contrast; AG-P26 as an offer | thin | G27d (AG-Q7); xale.in has nothing |
| ai telecaller (100 to 1K) | as "ai calling agent" | medium, but a product search xale.in should win | none |
| whatsapp ai agent (100 to 1K) | an offer (`ai-whatsapp`) and Meta's rules (post `whatsapp-ai-chatbot-business`) | none | no build on file (AG-Q10) |
| ai business analytics (100 to 1K) | AG-P3 to AG-P6, AG-P13, AG-P20, AG-P21, both screenshots | medium | education-specific; no client result |
| malayalam ai chatbot (100 to 1K in India and in Kerala) | AG-P2, AG-P17, AG-P20 to AG-P23, AG-P30 | medium to strong: a real Malayalam product in daily use (reported), a real Malayalam screen | no third-party mention; chat in Malayalam rests on the founder and the screenshot |
| ai voice agent development or company (10 to 100) | AG-P14, AG-P26, AG-P27 | medium | none |
| ai phone answering service (10 to 100, bid ₹1,019) | AG-P25 only | thin | G27d |
| ai receptionist for clinics (10 to 100), for schools (no data) | none | none | no clinic or school AI build |

Overlap to watch: CP1 `how-to-use-ai-in-business-operations` (dated 15 Oct) already tells the Xale AI story step by step in Malayalam terms; a Malayalam chatbot post must not repeat its steps.

---

## 7. Questions only the founder can answer

| ID | Question | Why it matters | Default until he answers |
|---|---|---|---|
| AG-Q1 | Is the Malayalam chatbot live for Xale's customers today? | the brief's first example | **Answered** (16:20: "yes its available for customers today"); public too (E1, F1) |
| AG-Q2 | Text, voice or both? | the brief's second example | **Answered** (16:20: "Both. we can pick."); public (A1, A4) |
| AG-Q3 | Whose workspace are the two screenshots from: a client's (Skymark's?), Xale's own or a demo? | register §9 (nothing from Skymark's workspace without Skymark's OK, even anonymised) and §4 (staff names) | blur the name and the count, crop the dashboard, publish, never say whose; the count is un-blurred only for a demo or internal workspace |
| AG-Q4 | Can Xale's customers pick the model in that picker, or is it a staff setting? Which services run the live voice (speech to text, text to speech)? | AG-X6; a "how it's built" section in IT17 | the caption shows the picker without comment; providers only as xale.in names them |
| AG-Q5 | May we name Rust on our pages, and for which part (Xale AI's analysis, the reports engine, the whole backend)? Is there a measured answer time (median seconds from question to answer, over how many questions, which period), ideally published on xale.in first? | AG-P22 and AG-X1; ties to G27h (stacks we can confirm) | AG-P22 in one technical home; no time figure |
| AG-Q6 | Does "all our clients use it every day" cover the voice assistant, the chat, the telecaller, or all three? Would Xale publish a usage figure as its own (for example, questions answered last month) so we can quote it instead of "reported"? | AG-P20's scope; AG-X2 | AG-P20 for Xale AI as a whole, no number |
| AG-Q7 | (G27d, sharpened) Skymark runs on Xale: is its AI receptionist Xale AI (its telecaller or assistant) or a separate build that answers incoming calls? Calls, WhatsApp or both? Which languages? Live since when? Is Skymark happy to be named? | IT16 and every "ai receptionist" page stand on it | D66 (AG-P25) |
| AG-Q8 | Can Xale AI answer incoming calls today, or only calls a person starts on one student? | AG-X3 | person-started only, as xale.in says |
| AG-Q9 | For AI agents we build for businesses not on Xale: do we build on Xale AI's stack or per client, and which telephony have we run a voice agent on (TeleCMI, Bonvoice, Exotel, a SIM)? | AG-P26's "on your existing telephony"; IT17 "what it takes to build one" | the price row's scope only; no stack or provider named |
| AG-Q10 | (G27k) Any AI agent, chatbot or WhatsApp AI agent built for a client outside Xale that we may name? | AG-X11; the WhatsApp AI agent FAQ (N37) | none claimed |
| AG-Q11 | The optional screen recording (asked earlier): 20 to 30 seconds, by text and by voice, on a question whose answer names nobody ("How many leads came in today?"), or with the spoken name muted. May we state the answer time we measure in it, as "in our recording"? | stronger proof; a checkable timing instead of "no delays" | screenshots only; no timing claim |
| AG-Q12 | How many Xale customers use it? | the brief's example | we never print a count; asked only to learn whether Xale will publish one |
| AG-Q13 | A Gulf language for voice agents (Arabic, or English for Gulf callers)? | AED prices print beside an English or Malayalam scope | English and Malayalam only |
| AG-Q14 | May we show a labelled sample of its answers? | the brief's example | **Superseded**: he sent real screens as proof (16:17); a labelled sample only if AG-Q3's answer rules the real ones out |

---

## 8. What I could not verify, and assumptions

- **Not verifiable from outside:** the Rust backend (no public source; I did not probe app.xale.in), daily use by Xale's customers, any answer speed, whose workspace the screenshots show, whether customers see the model picker, anything about Skymark's receptionist.
- **Third-party coverage:** none found, but the check is thin: DuckDuckGo answered HTTP 202 at the first request (I stopped, as the rules say), Bing returned unrelated pages to curl, and WebSearch is a US index. Indian news, LinkedIn and YouTube were not searched.
- **xale.in changes often:** /ai-crm was "updated 25 September 2026" when C1 read it on 4 Oct and is "Updated 8 October 2026" now. Re-read /ai-crm, /ai-telecaller and /pricing on push 27's build day and keep the saved copies.
- **Timing in the brief:** the brief puts round 3 at about 16:35 IST and the follow-up at about 16:20; the answers file says about 16:10 and 16:20. I use the file's times.
- **Assumptions:** the question in the voice screenshot was asked in Assistant mode (its button is highlighted); the founder's "ai chatbot in xale" is Xale AI (the name on both screens); the panel's left strip is a client's dashboard (a study abroad "Pre Visa" stage); my translations of the Malayalam are right (to be checked by a native reader).

---

## Appendix A. Exact sentences from xale.in (read 9 Oct 2026, IST)

**https://www.xale.in/ai-crm** (16:22:20; the page says "Updated 8 October 2026 · By Arjun CV, Founder, CTO & Director")
- A1: "Xale AI is the assistant inside the web CRM, switched on per workspace in Settings > AI Assistant. Ask it by chat (Ask AI in the header, or ⌘K / Ctrl+K on any screen) or start a live voice call and talk to it."
- A2: "It answers from the workspace's own leads, deals, follow-ups, pipeline, calls, recordings and team, runs reports with the Custom Report Builder's own measures and draws the chart, tells you what each person did today and who is working now, mines notes and rejection reasons for the objections that lose students, explains the workspace's own stages, fields, roles, tracks and automations, and drafts an automation into the builder from a plain-words description for you to preview and save."
- A3: "Models come from Anthropic, Google Gemini or OpenRouter, managed by Xale."
- A4: "A live voice call in the web CRM. Malayalam by default, English on a click. Interrupt it mid-sentence, read the live transcript, ask it to play a call recording, and have typed answers read aloud."
- A5: "Lead, deal and follow-up answers follow the asking user's visibility; call counts, the top-caller ranking, the user list and workspace setup cover the whole workspace."
- A6: "Each answer shows what it looked up, with the filters it used, so a number can be checked."
- A7 (examples it lists): "Show enrolments by source and month this year, as a bar chart." · "Ratio of connected calls to calls made, per counsellor, this month." · "What did Priya do today?" · "Give me Rahul’s scorecard for this month." · "Who was the top caller this month?"
- A8: "Describe the rule you want in plain English or Malayalam and Xale AI drafts it in the automation builder on your screen, trigger, conditions, actions and dials, checked against your own stages, roles, users and branches; you preview it and press Save."
- A9: "Ask it to nudge a teammate and it sends the nudge once you confirm."
- A10: "Transcription is tuned for calls that mix Malayalam and English, and works on recorded calls from the Xale Android app or TeleCMI cloud telephony." · "Xale sends the audio to Google Gemini with a Malayalam–English prompt (Malayalam comes back in Malayalam script), with OpenAI Whisper as the fallback."
- A11: "AI Connections turns your workspace into an MCP server for Claude, ChatGPT, Gemini CLI, Cursor, VS Code or Codex, with exactly the access that person has in Xale."
- A12: "Switch Xale AI from assistant to telecaller and pick the student."
- A13: "A colleague can type a whisper mid-call that only the AI hears, "do not call" is recorded and honoured on the next call, calls keep to a 10:00 to 20:30 window, and a practice call rehearses the whole thing against the same brief without writing anything."
- A15: "Ask the way you would ask your operations lead."

**https://www.xale.in/ai-telecaller** (16:22:23; "Updated October 2026 · By Arjun CV, Founder, CTO & Director")
- B1: "The Xale AI telecaller is an AI voice agent built into Xale CRM for study abroad and education teams. Open it on a student and hand the phone over, and it runs the call in Malayalam or English, one question at a time, writes the note and the agreed callback itself, and hands the student to their own counsellor when they ask for a person."
- B2: "The telecaller opens on one student from their record, or from a picker. It is a call with that person, not a list being dialled."
- B3: "Disclosure is on by default, so the student is told up front who they are speaking to."
- B4: "When the student asks to speak to a person, Xale AI hands them to their own counsellor: it books that counsellor's follow-up, within the hour when no time was named, and leaves the note with everything the student said, so the counsellor rings back already knowing the conversation."
- B5: "Not a formal script read aloud. It speaks the way a Kozhikode telecaller speaks, and mixes in the English words Kerala callers really use: free, time, confirm, tomorrow evening."
- B6: "Choose the Kozhikode and Malabar register, standard Malayalam, or let it follow the student's branch. The form of address changes with it."
- B7: "The telecaller is a mode of Xale AI, the same assistant your team already asks for reports and answers."
- B8: "Calls keep to daytime and evening hours, and it knows the Kerala calendar: festival days, Ramadan timings, and the hours a parent working in the Gulf can actually talk."

**https://www.xale.in/best-ai-calling-crm** (16:22:27)
- C1: "The Xale AI telecaller is a Malayalam AI voice agent built in Kozhikode for the way calls are actually made in Kerala: a parent in Malappuram will not open up to formal English, and a bookish Malayalam script sounds like a letter being read out." (The same page calls Xale "the best AI calling CRM": never repeated by us.)

**https://www.xale.in/** (16:22:16)
- D1: "A follow-up for every role on every lead, deal and track. Talk to Xale AI in Malayalam or English. Build any report yourself."
- D2: "Yes. Xale AI is switched on per workspace in Settings."

**https://www.xale.in/pricing** (16:23:01)
- E1: "... and you can talk to Xale AI, or let it take the call, in Malayalam or English. Every plan includes all of that, along with the student portal, the Custom Report Builder, call recording, WhatsApp, Meta Lead Ads, one deal per university application and team chat; plans differ by limits such as seats, leads, branches, active automations and file storage."

**https://www.xale.in/about** (16:23:12) and **https://www.xale.in/llms-full.txt** (16:21:41)
- F1: "Everything below ships in Xale CRM today."
- F2: "This file is a plain summary of what the product does today."

**https://www.xale.in/xale-facts** (16:22:57) and **https://www.xale.in/llms.txt** (16:21:38)
- G1: "English interface, with support and onboarding in English and Malayalam."
- G2: "AI providers: Google Gemini, with OpenAI Whisper as the fallback, for on-demand call transcription, and Anthropic, Google Gemini or OpenRouter models for Xale AI. Xale platform staff manage these providers for all workspaces, so there are no keys to set up."
- G3: "Web app in the browser, plus the Xale Android app (an APK with in-app updates), which syncs and records counsellor calls; TeleCMI cloud telephony records calls on any phone, iPhone included."
- G4 (llms.txt): "Xale sends the audio to Google Gemini 2.5 Flash with a prompt tuned for calls that mix Malayalam and English, or to OpenAI Whisper as a fallback, and saves the transcript on the call."

**https://www.xale.in/platform** (16:22:53)
- H1: "more than 40 things Xale AI can look up, run or draft"
- H2: "counsellor calls synced to leads in a single month" "60,000+" · "Platform figures, September 2026. Anonymised totals across Xale workspaces; demo and test workspaces excluded."

**https://www.xale.in/crm-with-call-recording** (16:22:38)
- I1: "Interrupt it to ask who was the top caller this month, or for the ratio of connected calls to calls made per counsellor, and it answers from your own calls and runs the report with the Custom Report Builder’s own measures, with a live transcript of the conversation on screen."

**https://www.xale.in/crm-reports-analytics** (16:22:34)
- J1: "or ask Xale AI, by chat or a live voice call in Malayalam or English, and it runs the same measures and draws the chart."

**https://www.xale.in/call-routing-crm** (16:22:42)
- K1: "Your cloud telephony provider asks Xale CRM who should answer while the call is still ringing. A student who already has a counsellor reaches that counsellor." (No AI answers an incoming call anywhere on xale.in.)

**https://www.xale.in/customers/skymark-education** (16:23:08)
- L1 (meta): "Xale moved Skymark Education's branches, students and full history off their old CRM behind a live bridge, then put Meta, WhatsApp and calls in one workspace." (No AI, telecaller or receptionist on the page.)

Not found on any page read: "Rust", a figure for answer speed, a usage figure for Xale AI, an AI receptionist, a WhatsApp AI chatbot.

---

## Appendix B. What marketlube.in says now, and what push 25 adds

**Live (push 23; read 16:26 IST and in `redesign/midnight`):**
- AI page: summary "whose Xale AI answers questions about a team's reports by voice, in Malayalam or English"; intro "its telecaller mode takes a first call once a counsellor hands over the phone, says up front that it is an AI and hands the student to their own counsellor, as xale.in describes them (September 2026)"; deliverables "AI assistants on your own data" (link to the film) and "Reports that answer back" (link to xale.in/ai-crm); FAQs "Can the automations and the AI work in Malayalam?" ("Xale AI, which our team built, speaks Malayalam by default on a voice call..."), "How does a person stay in control?", "Do you build AI agents and chatbots?"; hero stills from the two Xale AI films ("Who made the most calls this week?", demo data).
- CRM page: "AI features" ("Assistants that answer questions from your own CRM data by voice or chat, as Xale AI does in Malayalam or English...").
- Xale case study: "Xale AI answers questions from your own data, in Malayalam or English"; "two films on Xale AI answering report questions by voice".
- Skymark case study: nothing about AI (correct under G27d).
- Posts naming Xale AI or its telecaller: C1 `ai-in-crm`, C6 `ai-agents-for-business`, C8 `llm-integration-guide`, N3 `ai-automation-cost-india`, B11, B13, E6, V1, CP3 (11 Oct), CP1 (15 Oct). None names Rust, daily use or the receptionist.

**Push 25 (worktree, read only; ships 10 Oct per its RELEASE_DAY):** AI page meta "AI automation company in Calicut, Kerala: workflows, WhatsApp bots, AI voice agents and receptionists, from the team that built Xale CRM. Let's talk." (149 characters); the question H2; the deliverable "AI voice agents and receptionists" (AG-P14, AG-P25, AG-P29); the cost FAQ (AG-P27); the Skymark proof note "We have an AI receptionist in place for Skymark Education, a study abroad consultancy with six offices across Kerala." (label "reported by our team", no link, no gate); the `ai-step-approval` sample screen (cut 2); the CRM page's pointer sentence; `/pricing`'s AI section proof line "Xale's telecaller, as xale.in describes it, and the AI receptionist we have in place for Skymark Education (reported by our team)."; the register's Skymark row and §11 (sample screens).

**One wording risk in push 25 for push 27 to fix:** the AI page FAQ "Do you build AI agents and chatbots?" now reads "an assistant that answers from your own data, a voice agent or AI receptionist that takes a first call and hands over to a person, or rules drafted from plain words for a person to save, as Xale AI does". "As Xale AI does" can be read as Xale AI being an AI receptionist, which xale.in doesn't say (AG-X3). A safer order: "an assistant that answers from your own data or a voice agent that takes a first call and hands over to a person, as Xale AI does; an AI receptionist for incoming calls; or rules drafted from plain words for a person to save."
