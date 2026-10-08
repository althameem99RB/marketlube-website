# Marketlube: everything pending (updated 8 Oct 2026, 15:45 IST)

One list of everything still open for marketlube.in. IDs never change and are never reused, so answer by ID, for example "D1: P1" or "D7: go". Every decision has a default that runs until you answer ("Now:" marks it where it differs from what we recommend), so the site never waits on you.

## At a glance

- **Live now:** push 20 (commit 86c1069, 8 Oct 2026, 12:01 IST): 9 new posts (W1 to W6, W8, W9 and E6), the packaging and web development pages retitled, the new Calicut web design page, the education page retitled for academies, the ZAJEL corrections, Tejori's Instagram work, the footer and Clarix card fix, the Cowork code fixes (homepage URL with its slash, a video sitemap, taps that now work), and the HSC and ReelsBuddy corrections. Live audit: 25 of 25 deploy checks, 28 of 28 muted browser loads clean, IndexNow 48 URLs accepted. It slipped from 7 Oct night because the Mac slept on battery from about 03:30 and every background job stalled.
- **8 Oct 15:25: the Mac rebooted.** Nothing in git was lost; the temporary research files were restored from backups and the agents' logs; all seven running jobs resumed where they stopped (T9, T10 drafts, T11/T12, T14, T15, T16, T17). Safeguards now on: keep-awake, the 20-minute git checkpoint and a 20-minute backup of the research files.
- **Next releases:** push 21: the /work fixes with Tejori's profile grid (T9), the Drillshore case study (T14) and the Zealous case study (T15), 8 to 9 Oct (plans resumed 12:00 after the night's stall); push 22: the consultant pages (T11), then their 8 posts one a day. Being planned: the education pages (T10, nothing built until you say go). Next for you: Cowork check-up 2 (G3), prompt in docs/prompts/cowork-checkup-2-2026-10-08.md.
- **Open:** 47 decisions for you (3 to answer first), 21 things only you can do, 7 waiting on others. Our side: 7 in progress, 26 next up, 19 known issues.

## 1. In progress (us)

| ID | What | Status | ETA |
|---|---|---|---|
| T16 | Cowork check-up 2 code fixes: IndexNow URL joining and validation (and K15), sitemap index dates, a latest-posts row on the home page, GA4 page_view on consent · [Cowork 8 Oct](research/cowork-report-2026-10-08.md) | Building (branch fix/cw2-22) | push 21 |
| T17 | Spiderworks competitor study: how spiderworks.in ranks everywhere without proof, and what we copy or avoid · chat 8 Oct 13:20 | Research running | report today |
| T9 | /work: phone screenshots cut off on wide cards (Kuruva, Shine On); brand studies and case studies missing from the filters (Branding shows 5); Tejori's profile grid as a phone mockup · chat 7 Oct 18:37 (your /work screenshots) | Audit running since 18:39 (still at 20:11), then a plan, a review and the build | push 21: about 22:30 tonight, or tomorrow morning (to confirm) |
| T10 | Education niches plan: one new page now (/industries/education/study-abroad-consultancies), six buyer sections on the education page, five how-to posts, further buyer pages only when Google shows owners searching and we have proof · [plan](research/education-segments-2026-10-08/plan.md) | **Approved 14:10** (EQ-1 go; EQ-2 Skymark: first ran on a CRM we built for it, which evolved into Xale; EQ-12 study abroad and education consultants; EQ-13 the five posts publish together). Drafts and fact-checks running; the build starts after push 21 merges | push 23, about 1 to 1.5 working days after go (after pushes 21 and 22) |
| T11 | Consultant release: Fidal's page ("Digital Marketing Consultant in Kerala: Fidal P, Calicut"), your page ("AI Consultant & SEO Expert in Kerala: Althameem Ali", with "make your business systematic"), new /business-consultation, one consultation form (WhatsApp hand-off), both LinkedIn profiles in the markup, a home-page line linking both founders' pages, consent rows for the new pages (HSC's with your partner disclosure) · [answers](research/consultant-founder-answers-2026-10-07.md), [TASKS-2026-10-07 #7](TASKS-2026-10-07.md) | Spec written (19:40); the build starts once T1 is live (push 22, after push 21) | tomorrow (the spec pencils in Fri 9 Oct) |
| T12 | Consultant posts: CP6, CP3, CP7, CP2 ("how to sell fmcg products online"), B3 with CP5 folded in, CP1, CP8, CP4; Fidal's byline where he fits · [TASKS-2026-10-07 #7](TASKS-2026-10-07.md), consultant spec §8 (scratchpad, see N1) | Drafting and fact-checking now (5 of 8 drafted at 20:12) | one a day at 09:00 IST from the day after T11 |
| T13 | VONA case-study video: an energetic remix (new music, voices including the Xale films' voice), then your listen; a 16:9 cut after · chat 7 Oct 18:38 (video session) | The video session (a separate Claude window, 8197e4e3) stopped at 7 Oct 20:44, before the night's sleep and the 8 Oct reboot; its project files in ~/marketlube-video/vona-case are intact. Reopen that session to continue the remix | when you reopen it |
| T14 | Drillshore Academy case study (a course provider: oil and gas, logistics and more): our campaigns, reels, scripts, shoots, creatives and strategy; its Meta results with spend (20 Nov 2024 to 4 Oct 2026); its hiring campaigns shown as its own placement drives; its Instagram in a phone mockup; not its website · [Drillshore answers](research/drillshore-founder-answers-2026-10-07.md), [research record](research/drillshore.md) | Built 8 Oct on branch `content/drillshore` (worktree drillshore-21): /case-studies/drillshore-academy with Meta's counts (5,761 course enquiries at ₹47, 9,602 placement-drive applications at ₹5.67, the spend in one sentence you can drop), five muted reel cuts (reel 07 stands in for 04, whose cut showed a stock-style photo), its Instagram in a phone mockup (the bio's placement figure, one cover's guarantee line and the students' faces blurred), a share card, its /work card, the video and performance service pages and the education FAQ; consent rows §1 (ask 13), §4 and §10. Your open questions are D51a to D51l, each on its default | push 21, merged first (then T15, then T9) |
| T15 | Zealous Learning case study (tuition for classes 5 to 12, online and offline, Kerala and GCC families): our marketing, videos, creatives and ads; its Meta results with spend (report 13 Jun 2024 to 4 Oct 2026); keywords from a crawl of zealouslearning.com; children's faces blurred or left out · [Zealous answers](research/zealous-founder-answers-2026-10-07.md) | Built 8 Oct on branch `content/zealous` (local commits, not pushed): `/case-studies/zealous-learning` with your second-round answers (the whole account ours, the hiring drive shown apart, the scale-up as our team reports), 5 muted cuts, the Instagram mockup, and the education FAQ, E6 and E1 naming it; checks and a LIVE snapshot build pass. Six questions with defaults: FOUNDER-CHECKLIST ZL-1 to ZL-6 | push 21, after T14 |

## 2. Your decisions

Each row shows the default that runs until you answer ("Now:" where it differs from our recommendation). Answer by ID; parts take a letter ("D5a: yes").

**Top 3 to answer first**
1. **D14** Who deploys zajel.com (a client's live site still tells Google it lives at localhost; O1, posts W7 and W10 wait on it).
2. **D4** Directory profiles: go, then sign in (G5). The Cowork prompt is ready: docs/prompts/cowork-directories-2026-10-08.md.
3. **D7** The Festival film loop that shows a small girl on the home page (privacy).

Next: **D3** (profile categories), before profile edits reopen about 9 to 12 Oct.

### Business Profile and local

| ID | Question | Our recommendation or default | Blocks | Source |
|---|---|---|---|---|
| D3 | Profile categories: which to add? Today: Marketing agency (main), Branding agency, Web Designer, Video production service | Now: no change. Recommended: add Software company, Graphic designer and Design agency; not Packaging company (it reads as a box maker). Three more would pass our own cap of 4 extras (one slot is free; Google allows 9); the consultant spec would spend that slot on Marketing consultant | Nothing (no change until you pick) | [gbp-pack §2](launch/gbp-pack.md), [Cowork decision 4](research/cowork-report-2026-10-07.md), [TASKS-2026-10-07 waiting list](TASKS-2026-10-07.md) |
| D4 | Directory profiles: update Clutch (0 reviews, an old "team of techies" description) and create TechBehemoths, GoodFirms, DesignRush and Sortlist? | Now: nothing created or edited. Recommended: yes, after D1 and D2. You sign in or sign up (G5), Cowork fills them in; TechBehemoths first (its lists rank first for Calicut agency searches) | Citations, Clutch reviews | [Cowork decision 6](research/cowork-report-2026-10-07.md), [citations.csv C10 to C14](launch/citations.csv), [SEO-V2 §5.2 #5](SEO-V2.md) |
| D5 | Small profile questions, D5a to D5d below | As listed below | Nothing | [Cowork decision 5](research/cowork-report-2026-10-07.md), [gbp-pack §4](launch/gbp-pack.md), [PENDING 3 Oct item 4](PENDING-FROM-FOUNDER.md) |
| D6 | Registered legal name: is the company an LLP, and what is the exact name? | legalName stays "Marketlube" | The citation sheet (on hold), legalName in the markup | [PENDING #19](PENDING-FROM-FOUNDER.md) |

- **D5a** Rename the profile service "CRM Development" to "CRM & ERP Development"? Now: unchanged. Recommended: yes, after the pause (ERP is named nowhere on the profile).
- **D5b** Are the profile's attributes true (wheelchair-accessible seating and toilet, gender-neutral toilets, LGBTQ+ friendly, parking)? Now: as shown. Recommended: keep only what someone has checked at HiLITE.
- **D5c** Which month in 2022 did Marketlube open (the profile's opening date)? Default: blank.
- **D5d** "CORE THE BRANDED CLOTHING" (Kothamangalam, unverified) sits in the same profile account: keep, hand over or remove? Default: left alone.

### SEO structure

| ID | Question | Our recommendation or default | Blocks | Source |
|---|---|---|---|---|
| D50 | Google found 9 videos and indexed none: "Video isn't on a watch page" (each film sits inside a bigger page). Give the 15 AI films and the 10 Xale films their own watch pages (the film as the main content, with its description and markup), or keep them inside their pages? | Now: inside their pages (the video sitemap stays). Recommended: watch pages for the films, which can show in Google's video results for AI video and explainer searches; we plan them with the education pages | Video results in Google | [Cowork 8 Oct](research/cowork-report-2026-10-08.md) |

### Privacy and security

| ID | Question | Our recommendation or default | Blocks | Source |
|---|---|---|---|---|
| D7 | The Festival film's 12-second loop (home showreel, video page, /work, a market page) shows a small girl at 3.6 to 4.1 s, from behind, then in profile. Start the loop later, or blur her? | Now: the loop plays from 0 s. Recommended: start it after 4.1 s (we check the new cut frame by frame), the same privacy rule as the DiYES children | Nothing | [research/ai-videos.md, viewer check of 3 Oct](research/ai-videos.md) |
| D8 | Unused Google verification record in GoDaddy: google-site-verification=GdtCtaVTHCgwhr8qCBNBHurC_... (owner hello@marketlube.in). Delete it? | Now: both records stay. Recommended: delete it, unless hello@marketlube.in still needs its own Search Console. Keep the KwoCOBNcKD... record (yours) | Nothing | [Cowork decision 1](research/cowork-report-2026-10-07.md), [PENDING #32](PENDING-FROM-FOUNDER.md), [TASKS-2026-10-07 waiting list](TASKS-2026-10-07.md) |
| D9 | Old client subdomains: lalsons.marketlube.in serves a client's page, indexable under our name; dsleep, hawksee, millstore, mill-store and skymark point at nothing | Now: untouched. Recommended: noindex lalsons or move it off our domain; delete the five dead records (someone else can take over a dead record) | Nothing | [PENDING #34](PENDING-FROM-FOUNDER.md), [runbook §10](CUTOVER-RUNBOOK.md) |

### Consultant pages (tomorrow's release)

| ID | Question | Our recommendation or default | Blocks | Source |
|---|---|---|---|---|
| D10 | Which WhatsApp number takes consultation requests? | The business number +91 90616 63675 (a personal number would sit in public links on three pages) | Nothing (default ships) | [answers, "still open"](research/consultant-founder-answers-2026-10-07.md) |
| D11 | HSC's month (1,000+ units in 30 days at about ₹3,000 a day): which ad platform, did our team run the ads, which month and year? | "About ₹3,000 a day on ads", no platform, no date, "reported by our team", with your partner disclosure | Nothing | [answers, "still open"](research/consultant-founder-answers-2026-10-07.md) |
| D12 | Fidal's start year in marketing (or his LinkedIn made public) and the campaigns he led himself, so his page can say so | No number of years and no campaign named as his; his proof reads as Marketlube's work | Nothing | [answers, round 2 item 2](research/consultant-founder-answers-2026-10-07.md) |
| D13 | Consultations: (a) print the fee? (b) who takes what: Fidal marketing, social, ads and brand; you CRM, ERP, AI, tech, projects and scaling; mixed topics both; "not sure yet", we suggest; (c) your Xale title on your page? | (a) Not printed: "paid session, free for Marketlube clients, fee shared on WhatsApp"; (b) as written; (c) "co-founder of Xale" | Nothing | [answers, "still open"](research/consultant-founder-answers-2026-10-07.md) |

### ZAJEL

| ID | Question | Our recommendation or default | Blocks | Source |
|---|---|---|---|---|
| D14 | Who deploys zajel.com, and may we push the code fixes ourselves? | We fix the code and send ZAJEL's IT the site-address setting, the redirect list and the server redirects | O1, posts W7 and W10, the case-study re-shoot (N23) | [CHECKLIST W3P-3](FOUNDER-CHECKLIST.md), [fix list](prompts/zajel-site-fixes-2026-10-07.md) |
| D15 | ZAJEL details, D15a to D15g below | As listed below | Nothing | [CHECKLIST W3P-4 to W3P-6](FOUNDER-CHECKLIST.md), [PENDING #13](PENDING-FROM-FOUNDER.md) |

- **D15a** The customs portal link is gone from zajel.com's footer: put back, or dropped on purpose? Default: our pages say "live (checked 7 Oct 2026)", never "linked from zajel.com".
- **D15b** zajel.com's launch date, for "live since ..."? Default: no date.
- **D15c** The web development page's description names zajel.com while zajel.com still points search engines at localhost. Keep? Default: ships tonight; moot once O1 lands.
- **D15d** Which app version carries our design? Default: the page shows the green one on Google Play.
- **D15e** Is the new green identity ours? Default: not claimed.
- **D15f** Which creatives may we show? Default: folded into the branding chapter.
- **D15g** IT support's scope in one line. Default: plain "IT support".

### Content facts

| ID | Question | Our recommendation or default | Blocks | Source |
|---|---|---|---|---|
| D16 | Arabic: is an Arabic zajel.com planned? And should the pages that still offer Arabic builds (e-commerce, retail, the custom software and CRM FAQs, the Riyadh page, post A2) also say "English today"? | They keep their Arabic lines; the ZAJEL pages say English only | Nothing | [CHECKLIST W3P-2](FOUNDER-CHECKLIST.md), [TASKS-2026-10-07 waiting list](TASKS-2026-10-07.md) |
| D17 | The Calicut web page's four local clients: Luxart (Calicut), Hiline (Kozhikode), Skymark (Manjeri, Malappuram), Clarix (Calicut and Kochi). Right? | Indexable with all four (ships tonight). A wrong one comes off; below three the page turns noindex by itself | Nothing | [CHECKLIST W3P-1](FOUNDER-CHECKLIST.md), [PENDING #5](PENDING-FROM-FOUNDER.md) |
| D18 | Lines already published or shipping tonight: OK as written? D18a to D18h below | Each stays as written | Nothing | [CHECKLIST W3P-7 to W3P-12, AC-2, R16-7](FOUNDER-CHECKLIST.md), [PENDING defaults](PENDING-FROM-FOUNDER.md) |
| D19 | Which platforms (n8n, Make, Zapier, custom code) and AI models do we build automations on? | No tools list on the AI automation page | A tools line | [CHECKLIST R16-5](FOUNDER-CHECKLIST.md), [TASKS-2026-10-07 waiting list](TASKS-2026-10-07.md) |
| D20 | Company facts, D20a to D20e below | As listed below | Nothing | [PENDING #9, #10, #35, #36](PENDING-FROM-FOUNDER.md), [CHECKLIST R15-29](FOUNDER-CHECKLIST.md), [SEO-V2 §5.3 #9](SEO-V2.md) |
| D21 | Who reviews Arabic copy (a native speaker)? | No Arabic copy and no native-review claims | Any Arabic copy | [PENDING #22](PENDING-FROM-FOUNDER.md), [CHECKLIST R15-24](FOUNDER-CHECKLIST.md) |

- **D18a** The packaging FAQ answers "No" to "Is your label design FSSAI approved?" (FSSAI doesn't pre-approve label designs). (W3P-7)
- **D18b** "We don't do industrial or mould design." (W3P-8)
- **D18c** Bilingual Gulf packs: the packaging page says 3 to 5 weeks and from AED 2,500 a SKU (about ₹65,000); post A23 says 6 to 10 weeks and from ₹40,000. Which figures? Default: both stay. (W3P-9)
- **D18d** Website maintenance (AMC) scope; any fee to publish? Default: no fee anywhere. (W3P-11)
- **D18e** The Calicut page's promises: kick-off at our office or yours, shoots in Calicut, meet the builders before signing. (W3P-12)
- **D18f** Education clients not on Xale: set up on Xale, connect their own CRM, or either? Default: either. (AC-2)
- **D18g** The AI automation page's promises: builds in the client's own accounts, every run logged, a person approves what AI writes to customers, an AI that talks to customers says it is one. (R16-7)
- **D18h** Do Gulf retainers include visits? Default: "we can fly in when a project needs it". (PENDING defaults)
- **D20a** History years for /about: the HiLITE move-in, the first GCC client, the start of the CRM and software work. Default: only 2022 and 2026 shown. (#35)
- **D20b** Careers: any open roles? Do we offer a learning budget and one-to-ones? Default: no roles listed, three work perks. (#10, #36)
- **D20c** Evidence for the old "₹12Cr+" and "96%" stats? Default: hidden; countable stats only. (#9)
- **D20d** What did "xale was huge help for onboarding clients too" mean? Default: the line stays out of post E5. (R15-29)
- **D20e** "Visiting us" facts for /contact: parking, walk-in or appointment, languages, overlap with Gulf hours, GST invoices. Default: not added. (SEO-V2 §5.3 #9)

### Pages and posts

| ID | Question | Our recommendation or default | Blocks | Source |
|---|---|---|---|---|
| D22 | Do ZAJEL's app and Xale's Android app count as our two shipped apps? | /services/app-development stays noindex, out of the menus and sitemaps | The app development page | [CHECKLIST PB-A11](FOUNDER-CHECKLIST.md), [PENDING defaults, App Development](PENDING-FROM-FOUNDER.md) |
| D23 | Should xale.in and reelsbuddy.co.in name Marketlube (footer, About, markup), with our markup naming them back? | Nothing added yet. If yes, the wording our pages already use: "built by the team behind Marketlube" | Links from our own brands | [SEO-V2 §5.2 #6](SEO-V2.md) |
| D24 | Posting rhythm from here (B1, B3, the consultant posts, W7, W10) | One a day at 09:00 IST, unless you say publish together | Nothing | [CONTENT-AUTHORING §9](CONTENT-AUTHORING.md) |

### Clients and consent

| ID | Question | Our recommendation or default | Blocks | Source |
|---|---|---|---|---|
| D25 | Project years, client cities, stacks and industries in our project list: only 3 of 27 years confirmed (2 once T8 lands), no client city confirmed, 5 stacks and 4 industries unconfirmed | Unconfirmed years and stacks stay hidden; no project counts as local proof. The Calicut branding page waits for 3 confirmed Calicut branding clients (or a rule change that counts the brand studies) | The Calicut branding page, the Kochi page, local proof | [PENDING #23, #5](PENDING-FROM-FOUNDER.md) |
| D26 | Case-study details, D26a to D26r below | Each runs on the default shown | Nothing | [PENDING, 30 Sep content-audit defaults](PENDING-FROM-FOUNDER.md), [SEO-KEYWORDS §1.1](SEO-KEYWORDS.md), [CONSENT-REGISTER §9](CONSENT-REGISTER.md), [Zealous answers](research/zealous-founder-answers-2026-10-07.md) |
| D27 | ReelsBuddy: (a) is "1000+ projects" in its own Google snippet true (its hero says "1000+ brands")? (b) blur the totals (leads, revenue, videos) in its screenshots too? | (a) Blurred, with a note; (b) totals stay visible (names and phone numbers are blurred) | Nothing | [PENDING #6](PENDING-FROM-FOUNDER.md), [CHECKLIST waiting list](FOUNDER-CHECKLIST.md) |
| D28 | Tejori: what else did we do (strategy, captions, ads, results), when, its city, whose photos are inside the posts, and is Tejori happy to be named? | Designs and reels credited, nothing else claimed; market India, no year | A Tejori case study | [CHECKLIST waiting list, Tejori](FOUNDER-CHECKLIST.md), [CONSENT-REGISTER §3](CONSENT-REGISTER.md) |
| D51 | Drillshore Academy details, D51a to D51l below (the plan's DS-1 to DS-12) | Each runs on the default shown; the page ships with them (T14) | Nothing | [research/drillshore.md §8](research/drillshore.md), [CONSENT-REGISTER §10](CONSENT-REGISTER.md) |

- **D26a** VONA: who followed up its leads in Xale? Default: "managed in Xale".
- **D26b** VONA's Instagram handle (for its profile links)? Default: none, so no profile link.
- **D26c** Skymark: did we make the 2024 conclave promo and film? Default: "in our portfolio since January 2025".
- **D26d** Skymark: did we build skymark.in, or only design it? Default: designed.
- **D26e** Luxart: is the video, Instagram and ads work still going? Default: told in the past tense.
- **D26f** Hiline and Big Deals: which reels and films are ours? Default: only our own work on their cards.
- **D26g** Hiline: which months did we run its Instagram? Default: no total for a period.
- **D26h** Big Deals: any UAE work? Default: the Dubai page doesn't link it.
- **D26i** The 2025 video key visual (Hiline and Willmount reels on its phones): ours to credit? Default: VONA's ads as the cover instead.
- **D26j** Are Willmount's reels ours? The reel with a baby comes back only blurred. Default: off every page.
- **D26k** Tea Today: which city and country? Default: "GCC", never "UAE".
- **D26l** Damascas and TBJ: did we run their social feeds? Default: branding only.
- **D26m** Which identity and print pieces were actually produced? Default: called mockups.
- **D26n** Is Proteinuts' store on Shopify? Default: "Online store".
- **D26o** Yesjay: did we design the site as well as build it? Default: "built", never "designed".
- **D26p** Any three clients in Malappuram district (for a Malappuram page)? Default: no page.
- **D26q** Skymark's own CRM figures from Xale: pursue (needs Skymark's OK) or drop? Default: dropped.
- **D26r** Answered 8 Oct, about 13:15: "everything in all period was done by us", so the Zealous Learning case study shows the account's totals for 13 Jun 2024 to 4 Oct 2026 beside the September 2026 hook test (T15).
- **D51a** (DS-1) Five Drillshore campaigns of 23 May and 3 Jun 2026 are named only by job title (Electrical Technician twice, Office admin, Civil Engineer, Automation engineer). Placement drives or course ads? Default: placement drives (the same titles run as hiring ads, ₹3 to ₹17 a form). If courses, the page would say 6,389 course enquiries at ₹43 and 8,974 applications at ₹5.61 (one edit).
- **D51b** (DS-2) Its name on our page: "Drillshore Academy" (its site, Meta page and Instagram handle) or "Drill Shore Academy" (its logo and Google)? Default: Drillshore Academy, with the other spellings in the markup.
- **D51c** (DS-3) In the phone mockup of its Instagram, blur the bio's "5000+ jobs placed" (its site says 1,500+) and the reel cover that says "We Guarantee Placement Assistance"? Default: both blurred (the students on that cover too).
- **D51d** (DS-4) Are all the reels on @drillshore_academy ours (the podcast episodes too), or only the 10 you sent? Default: only the 10; the Instagram capture stays out of the work sliders.
- **D51e** (DS-5) When did we start? You said "past one year" and "2024 to 26". Default: no start date, only dated facts (reels from Dec 2025, campaigns from Mar 2026).
- **D51f** (DS-6) "Logistics": a course they sell, or only the drivers' placement drives? Default: no logistics course on the page.
- **D51g** (DS-7) Full reels with sound on the page? Then: where did the rig cutaways come from (stock, AI or Drillshore's own)? Default: muted cuts only. Reel 04's planned cut showed a stock-style photo, so reel 07 took its place.
- **D51h** (DS-8) Were all the students in the classroom shots 18 or over? Default: yes (no child seen in any frame).
- **D51i** (DS-9) One line each: what did "sales coordination" and "auditing" cover? Default: named as our scope, no detail.
- **D51j** (DS-10) Mark Kochi verified (one of three the gated Kochi page needs)? Default: printed, not counted.
- **D51k** (DS-11) The phone mockup's ground: Drillshore orange or charcoal? Default: orange.
- **D51l** (DS-12) Who led Drillshore, you or Fidal (for his consultant page)? Default: no person named.

### Video

| ID | Question | Our recommendation or default | Blocks | Source |
|---|---|---|---|---|
| D29 | SaaS explainer pack: one pack of three from ₹10,000 (AED 400), or three packages? And its terms: length, formats, voice-over language, rounds of changes, delivery days, payment, where clients may run the videos (and music licences), files handed over, GST and VAT | One pack of three; terms "agreed in your brief, in writing, before we start"; no tax line | Printing any terms; a tax flag in the markup | [CHECKLIST R16-1, R16-2](FOUNDER-CHECKLIST.md), [TASKS-2026-10-07 waiting list](TASKS-2026-10-07.md) |
| D30 | The Xale films' voice is an AI voice (found 7 Oct: the films came from a Claude chat on 4 Oct, most likely the Kokoro voice). Say "AI voice-over" on the SaaS page, and name the tools? | Today no label and no tools line. Recommended: label it, the way our AI films are labelled | Nothing | [CHECKLIST R16-3, R16-4](FOUNDER-CHECKLIST.md), chat 7 Oct 19:10 (video session) |
| D31 | Ynad Mount Resort's AI film: is the resort shown the real property, or generated? (ASCI doesn't allow a made-up place shown as real) | Stays where it is, used nowhere new. If generated: out of the AI video description and the Kerala page's proof | Using it anywhere new | [CHECKLIST R16-18](FOUNDER-CHECKLIST.md) |
| D32 | The lounge-chair film: re-export without the "SIMLY ICONIC" typo, or take it down? Is it AI or a 3D render? | Stays, uncredited; no count of AI films anywhere | Any count of AI films | [CHECKLIST R16-14](FOUNDER-CHECKLIST.md), [PENDING #18](PENDING-FROM-FOUNDER.md) |
| D33 | AI video facts, D33a to D33h below | As listed below | Nothing | [CHECKLIST R16-8 to R16-16](FOUNDER-CHECKLIST.md) |
| D34 | Case-study videos (about 30 for our 14 case studies, about 3 days of work): go once you approve VONA's style? And turn on billing for the Google AI key (its free voice quota is a handful of takes a day)? | Now: only VONA's video is being made. Recommended: approve VONA first (T13), then 3 pilots, then batches; numbers only if already published or client-approved | The video series | chat 7 Oct 18:32 (video session) |
| D35 | YouTube channel (1 video, no description): which full films may go public there? | Nothing uploaded | Video markup on the video page; the channel in our profiles | [SEO-V2 §5.2 #17](SEO-V2.md), [PENDING #24](PENDING-FROM-FOUNDER.md) |

- **D33a** Which AI tools made each of the 15 AI films (for a credit line)? Default: tool categories only. (R16-8)
- **D33b** "24 hours to your AI video": a first cut 24 hours after script approval, or the finished film? Default: the stat stays. (R16-9)
- **D33c** Which AI video jobs have we delivered (AI explainer, shoot plus AI, Malayalam voice-over, all three formats, monthly AI reels)? Default: unchanged; the Malayalam FAQ stays off. (R16-10)
- **D33d** Selvi Furniture: where is it based, and may we say we made it 11 films? Default: no count, no place, no furniture post. (R16-11)
- **D33e** May we call "Aadi offer airlift" and "Every long stand" CGI-style ads, and do we sell CGI ads? Default: no CGI claim. (R16-12)
- **D33f** TasHeel: did we make its AI story reels too, or only the presenter reels? Default: presenter reels only. (R16-13)
- **D33g** Did Xale post its films anywhere before marketlube.in? Default: dated 5 Oct 2026. (R16-15)
- **D33h** The Xale films in the site-wide sliders (home wall, menus)? Default: kept out. (R16-16)

### Prices

| ID | Question | Our recommendation or default | Blocks | Source |
|---|---|---|---|---|
| D36 | Approve what the site prints: the home FAQ's starting points (retainers from about ₹20,000 to ₹25,000 or AED 3,500; identities and websites from ₹60,000; GCC websites from AED 8,000), the service pages' cost ranges, and the reply promise (a reply in one working day, the plan within 48 hours of the call)? | They stay as published | Nothing | [CHECKLIST R16-20](FOUNDER-CHECKLIST.md), [PENDING defaults, prices and reply promise](PENDING-FROM-FOUNDER.md) |
| D37 | Price bands for video, logo, social, SEO and websites | No new prices; the cost posts B6 to B9 wait (the plan's default from 16 Oct is a "projects typically land in band X" line, no rate card) | Posts B6 to B9, A2's redesign section, "from" prices on the profile | [PENDING #11](PENDING-FROM-FOUNDER.md), [EXECUTION-PLAN decision 11](SEO-EXECUTION-PLAN.md) |
| D38 | AED prices are live (home, SaaS, packaging and Dubai pages) without "excl. UAE VAT where applicable", which the UAE plan asks for until a tax adviser answers. Add it? | Now: no note (checked live 20:10). Recommended: add it beside every AED price (a one-line change) and send the adviser questions (G22) | Nothing | [research/uae-questions.md](research/uae-questions.md), [EXECUTION-PLAN §2.5](SEO-EXECUTION-PLAN.md) |

### Design

| ID | Question | Our recommendation or default | Blocks | Source |
|---|---|---|---|---|
| D39 | The Education tiles (home page, /industries) crop TasHeel's 9:16 frame so his face sits behind the title. Keep 9:16 frames out of those wide tiles? | Now: 9:16 frames allowed. Recommended: do it (VONA's 9:16 ads leave those tiles too) | Nothing | [PENDING, overnight decision 1](PENDING-FROM-FOUNDER.md) |
| D40 | Small design defaults, D40a to D40c below | As listed below | Nothing | [CHECKLIST W3P-13](FOUNDER-CHECKLIST.md), [PENDING defaults](PENDING-FROM-FOUNDER.md), [OVERNIGHT-RUNBOOK, 5 Oct](OVERNIGHT-RUNBOOK.md) |

- **D40a** The footer's Markets list now carries "Web design in Calicut" on every page. Keep? Default: kept. (W3P-13)
- **D40b** The closing card's work column keeps drifting until 30 seconds with no input. Stop sooner? Default: 30 s.
- **D40c** On tablets and desktops the client strip has 15 to 30 px more space under it than over it. Even it out as on phones? Default: unchanged. (push 17 note)

### Ops, billing and tools

| ID | Question | Our recommendation or default | Blocks | Source |
|---|---|---|---|---|
| D41 | Rank tracker: buy one (about ₹4,000 to ₹11,000 a month, set to Kozhikode) or keep Cowork's manual checks? Plus one month of a backlink tool (about ₹10,000) for a competitor link-gap list? | Now: Cowork's manual checks. Recommended: buy the tracker now (the plan set it for launch week; Google stopped Cowork after 19 of 28 searches); the backlink month in month 1 | Ranking data, the day-60 review | [SEO-V2 §5.1 #10, §5.2 #16](SEO-V2.md), [EXECUTION-PLAN decision 9](SEO-EXECUTION-PLAN.md) |
| D42 | Register marketlube.ae (about AED 125 a year, a holding page, noindex)? | Now: not registered (still free on 7 Oct). Recommended: register now, as the SEO plan says; never redirect it to .in | The UAE track | [SEO-V2 §5.2 #18](SEO-V2.md), [EXECUTION-PLAN decision 1](SEO-EXECUTION-PLAN.md) |
| D43 | Contact form email: sign up for Resend so briefs also arrive by email? | No: the WhatsApp hand-off stays (your 2 Oct choice) | Email mode only | [PENDING #1](PENDING-FROM-FOUNDER.md), [CHECKLIST go-live row G4](FOUNDER-CHECKLIST.md) |
| D44 | Small settings, D44a to D44f below | As listed below | Nothing | [Cowork decisions 7 and 8](research/cowork-report-2026-10-07.md), [EXECUTION-PLAN §10](SEO-EXECUTION-PLAN.md), [wave 3 plan §10](research/content-wave-3-plan.md), [measurement-setup §1 step 11](launch/measurement-setup.md) |

- **D44a** GA4: make "Marketlube channels" the main channel group? Default: no; we read the custom group where needed.
- **D44b** Vercel: keep "Run all builds immediately" (billed per build minute; $0.14 so far this cycle)? Default: keep.
- **D44c** A free IndiaMART listing for packaging? Default: no (it's a manufacturers' marketplace).
- **D44d** Name the people for directory work, YouTube and Behance, and a backup writer? Default: Cowork (you run it) and Claude Code.
- **D44e** Give the build session's reviewer email viewer access to GA4? Default: no; Cowork reads the reports in your browser.
- **D44f** The Business Profile's links are tagged utm_medium=organic, so GA4 counts profile clicks as Google search (only the campaign tag tells them apart). Switch to utm_medium=gbp? Default: keep them as they are (Cowork noted you said keep).

### Later (no answer needed yet; we ask again on the date)

| ID | Question | Our recommendation or default | Blocks | Source |
|---|---|---|---|---|
| D45 | The old site's Vercel project: archive or delete after 16 Oct (14 days after the switch)? | Now: untouched. Recommended: archive, not delete, if nothing broke | Nothing | [runbook §11.3](CUTOVER-RUNBOOK.md) |
| D46 | A sticky "Book a call" bar on phones: decide with 4 weeks of GA4 data (about 30 Oct) | No bar; the WhatsApp button stays | Nothing | [MOBILE-DESIGN-PLAN §5.8](MOBILE-DESIGN-PLAN.md) |
| D47 | Separate Business Profiles for you and Fidal: decide about 30 days after the consultant pages | Not now | Nothing | consultant critique §2.5 (scratchpad, see N1) |
| D48 | Day 60 (Tue 1 Dec): the Calicut SEO and software pages, the Kochi page, and go or no-go on a .ae site; then the UAE business gate at day 180 (31 Mar 2027) | Decided on tracker data and proof | Nothing | [SEO-V2 §5.3 #2, §5.5](SEO-V2.md), [EXECUTION-PLAN §9, decision 8](SEO-EXECUTION-PLAN.md) |
| D49 | Paid galleries and awards: Awwwards ($65) and CSS Design Awards ($50) once 8+ project pages are indexed; Semrush Agency Partners at month 6; Pepper and Foxglove 2027 entries | Not yet; any payment logged first, links marked sponsored | Nothing | [citations.csv G01, G02, C17](launch/citations.csv), [PENDING, decided 29 Sep](PENDING-FROM-FOUNDER.md) |

### Settled (we won't ask again)

- **Answered 8 Oct, 12:20:** the office is 1414, Phase 1, HiLITE Business Park, Calicut 673014 (the site now prints "1414, 4th Floor, Phase 1, HiLITE Business Park, Kozhikode, Kerala 673014", live in push 20b), and the main phone is +91 90616 63675 (D1, D2). The Business Profile keeps its address (an edit risks re-verification); its main phone switches to +91 90616 63675, with 085903 45332 kept as an extra number, after the edit pause (G6).
- **Answered today, 18:27:** HSC's first store was ours, on Shopify, with our inputs for today's WooCommerce store, and its new store is never mentioned (T8). Fidal's byline stands on his 3 live posts, the 5 wave 3 packaging posts and the consultant posts he fits (you approved it for him). ReelsBuddy has made 3,000+ videos so far (T8). Fidal's page is "Digital Marketing Consultant in Kerala"; yours is "AI Consultant & SEO Expert in Kerala" with a "make your business systematic" line; the paid hour includes a written action plan within 24 hours (T11).
- **Answered today, 19:58 and 20:08:** Drillshore Academy may be named and its Meta data published, spend included; 20 Nov 2024 to 4 Oct 2026 was ours; its hiring campaigns are its own placement drives (T14). Zealous Learning may be named and its data published, spend included (T15).
- **Earlier:** posts need no approval (fact-check, schedule, ship; since 4 Oct); every scheduled post is published (7 Oct); Vercel Pro with a $5 budget that only notifies; the Business Profile keeps its name (Marketlube | Digital Solutions); the GitHub collaborator is added; Clarix's figures are approved, spend included; the Xale films are product demos with dummy data; Tejori's designs and reels are our work; consultations are paid, 1 hour, online or offline, free for clients; HSC agrees to publishing and your small partnership is disclosed; both LinkedIn URLs are given.

## 3. Things only you can do

| ID | What | Why | Where/how |
|---|---|---|---|
| G2 | Before 16 Oct: edit the scheduled ReelsBuddy post on the Business Profile; it says "500+ videos a month" | You corrected the figure to 3,000+ videos so far today | Business Profile, Posts (or Cowork). The Clarix (10 Oct), ZAJEL (13 Oct) and VONA (19 Oct) posts are fine · [Cowork, Business Profile](research/cowork-report-2026-10-07.md) |
| G3 | Run Cowork check-up 2 once release 20 is live (we write the prompt: N3) | Indexing requests for the new pages, plus checks only your signed-in browser can do | Cowork in your Chrome · [last check-up prompt](prompts/cowork-checkup-2026-10-07.md) |
| G23 | Run Cowork check-up 3 on 9 Oct (prompt ready) and remove GA4's duplicate "AI Assistant" channel | The 7 new pages Google hasn't seen yet need indexing requests; Bing's new site scan; the Business Profile phone switch after the edit pause | Cowork in your Chrome · [prompt](prompts/cowork-checkup-3-2026-10-09.md) |
| G4 | Send the proof we can publish, G4a to G4g below | New pages and posts rank on real, nameable proof | WhatsApp or the source-media folder; say which clients may be named · [CHECKLIST AC-3, AC-4, R16-6](FOUNDER-CHECKLIST.md), [PENDING #12](PENDING-FROM-FOUNDER.md), chat 7 Oct 19:04 |
| G5 | Sign in or sign up on Clutch, TechBehemoths, GoodFirms, DesignRush and Sortlist (after D1, D2 and D4) | Cowork can't create accounts | Your browser, then Cowork fills each profile in · [Cowork, directories](research/cowork-report-2026-10-07.md) |
| G6 | Business Profile after the edit pause (from about 9 to 12 Oct): apply D1, D2, D3 and D5; check the two new services passed review; add "Label design" and, after T11, "Business consultation (paid, one hour)"; special hours a week before any closure (Diwali is 8 Nov); after 19 Oct one case-study post every two weeks with our own image and tagged links | Edits during the pause can send the profile back to review | Cowork in your Chrome · [gbp-pack](launch/gbp-pack.md), [PENDING 3 Oct items](PENDING-FROM-FOUNDER.md) |
| G7 | Uptime monitor on your phone (to confirm: no record that it exists) | Pro removed the pause risk, but an outage still needs an alert | UptimeRobot or Better Stack (free): marketlube.in with the keyword "Marketlube" every 5 min, HEAD /api/contact expecting 204, www every 15 min · [runbook §8.3](CUTOVER-RUNBOOK.md), PENDING #29 |
| G8 | Start the lead register, then send one real test brief from your phone | The only count of leads by source: GA4 saw 4 WhatsApp taps and 1 call in week 1, none logged; it also shows where the packaging enquiries come from | A Google Sheet with the columns in [launch/lead-register.md](launch/lead-register.md); whoever answers WhatsApp adds a row (about a minute); log the test brief as a test · PENDING #30 |
| G9 | Access list and two-factor on every account; a second owner on the Business Profile; Vercel backup access; the old site's Vercel project name, and keep its source | One lost login could lock you out of the site or the profile | Fill [runbook §2](CUTOVER-RUNBOOK.md) (we can pre-fill what we know). The profile sits on 123althuy@gmail.com alone; keep Vercel's recovery codes where Fidal can reach them; someone reads Vercel's budget emails; Cloudinary usage alerts at 50% and 80% (to confirm) · PENDING #27 |
| G10 | Reviews: send us the client list with WhatsApp contacts (kept out of the repo); neutral asks from about 17 to 20 Oct, 2 to 3 a week; reply to older reviews that have no reply (to confirm) | 8 new Google reviews by 31 Dec (you have 70 at 4.8) | Link https://g.page/r/CXwvZC6DYA8qEBM/review and [launch/reviews-kit.md](launch/reviews-kit.md); a Malayalam speaker checks the Malayalam ask first · [SEO-V2 §5.2 #3](SEO-V2.md) |
| G11 | Written client approvals: VONA first, then Clarix (also ask how many of the 1,466 enquiries became admissions), Skymark and the rest; ZAJEL once its site is fixed (also ask for a footer credit and a Clutch review); Tea Today, Tailor on Wheels and Blaze for the UAE track; optional: the TBJ artist's own consent | Every name and number on the site stands on your approval today; written OKs firm it up, and VONA's lifts the performance page | The message in [CONSENT-REGISTER §5](CONSENT-REGISTER.md), from the business WhatsApp or email; replies go in the Drive folder "Client approvals" |
| G12 | Testimonials: ask 3 to 5 happy clients for a quote with name, role, company and permission | The home quote block stays hidden until then | Many of your 70 Google reviewers fit · PENDING #8 |
| G13 | Off-site profiles: the old Gmail out, one name, address and phone everywhere (after D1 and D2) | AI answers quote the old Gmail and +91 62821 94930 | Facebook, Instagram, the LinkedIn page, WhatsApp Business; claim Justdial and magicpin; close the 2 old jobsbrij posts; Creative Hut, Tracxn, Indeed, Glassdoor, Pinterest "Marketlube Softwares"; Bing Places (import) and Apple Business; consultant categories on Justdial, Sulekha and QuicKerala; a 10-minute search from your phone in Calicut for stray listings; later (Nov to Dec): TopDevelopers, Crunchbase, ccglobalcareers · [runbook §12](CUTOVER-RUNBOOK.md), [citations.csv](launch/citations.csv) |
| G14 | iPhone checks, 5 minutes: client strip captions (push 17), empty space after the footer (M4), vertical swipes on the rails (M3), "Sound on" on the home film, a case study turned sideways, Add to Home Screen | These fixes were checked only in emulation | Your iPhone, in Safari · [CHECKLIST M3, M4](FOUNDER-CHECKLIST.md), [MOBILE-DESIGN-PLAN §9](MOBILE-DESIGN-PLAN.md) |
| G15 | Files we need, G15a to G15f below | Each unlocks a page, a film or a sharper picture | The source-media folder or Drive · [PENDING #18](PENDING-FROM-FOUNDER.md), [research/ai-videos.md](research/ai-videos.md), [CHECKLIST W3P-10](FOUNDER-CHECKLIST.md) |
| G16 | Screenshots: "best academy crm" with the top of the results in view (gives a position); Clarix for "best bca colleges in hyderabad"; Xale on ChatGPT and on Google ("best crm for study abroad", "best crm for academies"); optional TasHeel and Willmount Instagram Insights | Turns "reported" rows into verified ones | From Kerala, top of the results in view · [PENDING #6](PENDING-FROM-FOUNDER.md), [CHECKLIST AC-1](FOUNDER-CHECKLIST.md) |
| G17 | A square photo of you (Fidal's is O5), ideally with a 60-second "what I advise on" clip | Person pages, bylines, the profile and LinkedIn show initials until then | Send to us; ReelsBuddy could shoot both founders · [PENDING #7](PENDING-FROM-FOUNDER.md) |
| G18 | LinkedIn and sharing: the launch posts (to confirm whether done) and one post per case study; a few new articles a week. After T11: your headline, About and Featured to match your page; a WhatsApp quick reply for tax, GST and registration requests; Cowork requests indexing for the three pages and sets up the GA4 consult event | Distribution is part of publishing | LinkedIn, the business WhatsApp, Cowork · [launch/announcements.md §1 to §5](launch/announcements.md), consultant spec §10 (scratchpad, see N1) |
| G19 | DiYES admissions page (our build): say go and give repo access, or pass the fix list to whoever deploys it | Its share image, video poster, robots and sitemap give 404; no canonical; a placeholder Search Console tag | [research/diyes-landing.md §7](research/diyes-landing.md) |
| G20 | Footer-credit asks on sites we built, after handover: Yesjay (point its "Powered By" at marketlube.in, not Instagram), Clarix, DiYES, HSC, Furnixr | Links from our own work | A friendly ask; the client chooses · [reviews-kit §5](launch/reviews-kit.md), [SEO-V2 §5.2 #14](SEO-V2.md) |
| G21 | Optional: clear Chrome's 11 GB cache from Chrome's settings; switch the apex A record to Vercel's newer address 216.198.79.1 on a quiet day | Disk space; the old address still works | Chrome settings; GoDaddy DNS · [runbook, header note](CUTOVER-RUNBOOK.md) |
| G22 | Later: a trademark filing for "Marketlube" (classes 35 and 42); send the UAE tax and media-law questions; Behance projects (Proteinuts and Tea Today packaging); free galleries (SiteInspire, Lapa Ninja, Land-book) once 8+ project pages are indexed; from November, an evidence pack to owners of ranking "best agency" lists and 2 to 4 journalist requests a week; talks (KTX Global 2027, call in January; KSUM, Malabar Chamber); a "design partner" line with printers you really work with | Authority and protection, months 1 to 6 | [research/uae-questions.md](research/uae-questions.md), [SEO-V2 §5.2 #15, §5.3 #5 and #6, §5.4](SEO-V2.md), [citations.csv G03 to G05](launch/citations.csv), [wave 3 plan §10](research/content-wave-3-plan.md) |

- **G4a** Education work and results per buyer type (coaching centres, academies, study abroad, schools and colleges, diploma and job-oriented courses, upskilling), for T10's pages. Drillshore and Zealous arrived on 7 Oct (T14, T15).
- **G4b** A coaching centre or academy client we may name (AC-3), and any Google Ads results for an education client (AC-4).
- **G4c** Other clients' ad account exports, like Clarix's.
- **G4d** A client automation or AI build we may name, other than Xale and ReelsBuddy (R16-6).
- **G4e** Work for the gated industries: healthcare, jewellery, beauty and wellness (Tejori is the first), fashion (PENDING #12).
- **G4f** For post B10 (Google Ads cost), anonymised account ranges; for post B12 (Gulf NRI property), builder detail.
- **G4g** Other online stores we built (URLs), beyond HSC, Furnixr and Proteinuts.
- **G15a** The lounge-chair film re-exported without "SIMLY ICONIC" (D32).
- **G15b** The full Festival film with every child blurred, and your word that it's our work for Klaan Fitness.
- **G15c** Tejori: a corrected export of post 02 (it reads "healthat") and the reel files.
- **G15d** Proteinuts: photos of the printed tubs, where it sells, the year, and whether its store is live.
- **G15e** Larger originals of the Tea Today (808 px) and "1-NN" (660 px) exports; Skymark creatives (optional).
- **G15f** The Willmount reel with a baby, blurred (only if Willmount's reels are ours, D26j).
- **G15g** Drillshore (optional): the 1080 × 1920 masters of reels 04 and 05 in our Drive, and an export of reel 08 without the "Dont" typo (sharper posters, a longer 08 cut).

## 4. Waiting on others

| ID | What | Who | Since |
|---|---|---|---|
| O1 | The zajel.com fixes: search engines are told the site lives at localhost; www serves a duplicate; plain http doesn't answer; old URLs give 404; zajel.ae's certificate fails; the footer's portal link is gone; two H1s; three images named "ChatGPT-Image". Re-checked 20:08: still localhost, www still answers. After the fixes ZAJEL submits its sitemap in its own Search Console and Bing. Posts W7 and W10 and the case-study re-shoot wait on it · [fix list](prompts/zajel-site-fixes-2026-10-07.md), [CHECKLIST W3P-3](FOUNDER-CHECKLIST.md), [TASKS-2026-10-07 #9](TASKS-2026-10-07.md) | ZAJEL's IT, through you (who deploys: D14) | 7 Oct 15:36 (list written; sending not recorded) |
| O2 | accounts.marketlube.in (the Easy Accounts app, not this site) answers anyone, has no noindex and no robots.txt; Google crawled /capital and /balance-sheet (empty shells, no figures). Its owner adds a login redirect on the server, an X-Robots-Tag noindex header and a robots.txt Disallow; then you file a removal in Search Console. Re-checked 20:08: unchanged · [Cowork code task 6](research/cowork-report-2026-10-07.md), [TASKS-2026-10-07 #11](TASKS-2026-10-07.md) | The app's owner, then you | 7 Oct 17:28 |
| O3 | Xale team: (a) xale.in's follow-up cadence page books calls on days 14, 21 and 30, past TRAI's seven-day limit for enquiry-based calls (posts E5 and A18 link it); (b) xale.in's author pages give you and Fidal the same title ("Founder, Sales Head & Director") and don't link to your pages here · [SEO-BLOG-PLAN E5](SEO-BLOG-PLAN.md), consultant critique §8 (scratchpad, see N1) | Xale team, through you | 5 Oct (cadence), 7 Oct (author pages) |
| O4 | ReelsBuddy team: update reelsbuddy.co.in's own figures (you said the site isn't up to date); a footer line naming both founders, linking their pages · [answers, round 2 item 3](research/consultant-founder-answers-2026-10-07.md) | ReelsBuddy's site team | 7 Oct 18:27 |
| O5 | Fidal: a square photo (a short clip too if ReelsBuddy shoots it); his LinkedIn headline, About and Featured to match his new page; posting as "Fidal P, Marketlube" (the name alone autocompletes to a sports federation) · [PENDING #7](PENDING-FROM-FOUNDER.md), [answers](research/consultant-founder-answers-2026-10-07.md) | Fidal | 7 Oct |
| O6 | Clients: replies to the written-approval asks and Clarix's admissions count, once G11 goes out · [CONSENT-REGISTER §1](CONSENT-REGISTER.md) | Clients | Not sent yet |
| O7 | Google: indexing the new site (34 of 118 known pages indexed on 4 Oct data; 74 "discovered, not indexed", normal at day 5) and showing "Marketlube" with the new logo instead of "Market Lube" (to confirm: not checked since 2 Oct) · [Cowork, Search Console](research/cowork-report-2026-10-07.md), [CHECKLIST H36](FOUNDER-CHECKLIST.md) | Google (recrawl) | 2 Oct |

## 5. Next up (us, planned, in order)

| ID | What | Why | Depends on |
|---|---|---|---|
| N1 | Copy the consultant plan, critique and spec, the education research and Cowork's full 7 Oct report from the temporary scratchpad into docs/research · scratchpad consultant/, consult/, edu-segments/, tracker-today/ | macOS cleans that folder (it already deleted our tools once, push 18) | Nothing (now) |
| N2 | Post C15: our GA4 group moved to the corrected regex on 7 Oct (lines 16 and 56 still say "moving"), with a changelog line; measurement-setup.md step 8 too · [CHECKLIST R15-25](FOUNDER-CHECKLIST.md) | The live post is out of date | Nothing; rides T1 if there's time, else the next release |
| N3 | Write Cowork check-up 2: request indexing for the new and retitled pages, then the older priority pages still "discovered, not indexed" (about 10 a day); resubmit the sitemap index (adds the video sitemap) and Bing's; delete Bing's stale www entry and run a Site Scan; check "Excluded by noindex" holds only the gated pages; export the old www property's Performance (16 months) and Pages as CSV; the 9 rank checks Google blocked; Google India reads from Calicut for CP2 and B3's hiring searches; the top 3 map results' categories (for D3); the ten AI prompts, month 0; AI labels on four clients' own Instagram posts (R16-19); Meta's "Lived in India" option (R15-23); the Rich Results Test (never recorded); Maps duplicates and a free citation scan; Ahrefs Webmaster Tools · [Cowork, could not do](research/cowork-report-2026-10-07.md), [SEO-V2 §5.1](SEO-V2.md) | Only your signed-in browser can do these (G3) | T1 live |
| N4 | Run the daily publish job at 09:00 IST ("30 3 * * *"); on Pro it fires on the minute · [CONTENT-AUTHORING §9](CONTENT-AUTHORING.md) | The consultant posts are scheduled for 09:00 | Before the first consultant post |
| N5 | Day-7 checks (Fri 9 Oct): PageSpeed on 4 pages from Google's servers (desktop, or the median of mobile runs) and the Search Console pages report, logged in the runbook; any old URL in the www export (N3) gets a redirect · [runbook §7, §9](CUTOVER-RUNBOOK.md) | The day-7 record; the numbers go into post B1 | Nothing |
| N6 | Launch packs up to date: gbp-pack (70 reviews at 4.8, live categories, 19 services, the posts, a change log; the profile keeps its name), reviews-kit (the review link, the baseline), citations.csv and nap.md (7 Oct findings; Sortlist to weeks 2 to 4; Apple Business), lead-register and scorecard (WhatsApp mode, Pro, the AI reports, the 7 Oct check-up), stale launch copy (Luxart "we run", ZAJEL "launches soon"), rank-tracker notes K06 to K09, the ZAJEL fix list (three ChatGPT-named images; sitemap dates) · [launch/gbp-pack.md](launch/gbp-pack.md) | You and Cowork work from these | Nothing |
| N7 | Docs sweep: Vercel Hobby to Pro (PRACTICES, EXECUTION-PLAN decision 12, SEO-V2, BUILD-STATUS, runbook §8); posts need no approval (EXECUTION-PLAN decision 10, PRACTICES §4, CONTENT-AUTHORING §9, drafts README); the profile keeps its name (SEO-V2 §4A item 1, PRACTICES §6.1, EXECUTION-PLAN §4.1); the consent register's go-live dates; the checklist's stale status marks; the runbook's unticked §4.1 boxes and blank §13 rows; SEO-V2's "As of 2 Oct"; OVERNIGHT-RUNBOOK (stops at push 17); the wave 2 plan's status; SEO-BLOG-PLAN and SEO-KEYWORDS notes; our memory notes (the resume point; Clarity and Bing sit on althameem99@gmail.com) · [CHECKLIST](FOUNDER-CHECKLIST.md), [SEO-V2](SEO-V2.md) | Stale docs mislead the next session and Cowork | T1 merged (the checklist changes tonight) |
| N8 | Blog proof links: redo the 30 Sep patch (8 older posts link the case studies that prove them; it no longer applies) and ship · [proposals/blog-proof-links.md](proposals/blog-proof-links.md) | 6 of the 8 posts still link no case study | Nothing |
| N9 | Wave 3 follow-ups: A23 links W1, W4 and the Tea Today packaging page; C21 gets a "Does FSSAI approve labels?" FAQ and a label layout; the FMCG and retail pages link W3, W5 and W6 in their copy (their deliverables need a small renderer change to carry links) · [wave 3 plan §9](research/content-wave-3-plan.md) | Finishes what the plan listed | T1 live |
| N10 | Post E5 follow-ups: re-check Meta's free window (A4, A7 and A18 say 72 hours); C5 cites TRAI's 18 Sep 2026 amendment; E5's link text; the seven-day rule's start date in E5's FAQ · [SEO-BLOG-PLAN E5](SEO-BLOG-PLAN.md) | Posts must match the current rules | Nothing |
| N11 | Post B1 "Next.js vs WordPress for Kerala Businesses" with the 9 Oct PageSpeed numbers (planned Thu 15 Oct) · [drafts/README.md](drafts/README.md) | The draft is complete | N5 |
| N12 | Post A21 (jewellery): the Dhanteras and Diwali section; fact-check and ship by 25 Oct, else drop it · [drafts/a21-diwali.md](drafts/a21-diwali.md) | Dhanteras is 6 Nov, Diwali 8 Nov | Nothing |
| N13 | Post A13 (UAE launch): the Gulf season section (White Friday, UAE National Day, DSF), dates re-checked · [drafts/a13-gulf-season.md](drafts/a13-gulf-season.md) | Useful only until mid-November | Nothing |
| N14 | Post upgrades: A11 (Xale's verified results, Google's AI guide, the "rolling out" line); A7 cost section with Clarix's ₹117 per conversation; A22 Wayanad section and the Kuruva link; A4 Xale detail; A19 store section (HSC, with the disclosure); A24 a real before and after; A15 AED cost-per-lead ranges from dated sources. A16, A17 and A20 wait on your material (UAE reels, clinic work, Calicut restaurants) · [SEO-BLOG-PLAN §A](SEO-BLOG-PLAN.md) | Planned upgrades; no approval needed now | Nothing (A16, A17, A20: G4, G11) |
| N15 | Page depth and links: in-text links to the new and little-linked service pages (SaaS videos, AI automation, custom software, CRM, web, AI video, packaging; moved from T7); the Dubai page links A14 (Ramadan); the Kerala page links 4 to 6 case studies (3 now); video page sections for corporate video (Calicut) and ad films (Kerala); a Calicut section on the social page; posts that link noindex pages point at live ones · [Cowork code task 2](research/cowork-report-2026-10-07.md), [SEO-V2 §5.2 #12, §5.3 #8](SEO-V2.md) | Stronger main pages and internal links | Nothing |
| N16 | Crawl polish: place names in the markup, repeated words in /work titles, 21 empty alt texts on the /ai-videos posters, home headings that name the service and place, an intro on /case-studies/branding, real sitemap dates; a blog feed (/blog/feed.xml); the Maps link in the markup (check the cid on Maps first) · [SEO-V2 §5.3 #12, §5.2 #13](SEO-V2.md) | Small search wins | Nothing |
| N17 | Post B3 "Freelancer vs Agency vs In-House in Kerala" with CP5 folded in; its sources re-opened (planned Thu 29 Oct) · [drafts/README.md](drafts/README.md) | The draft is complete | T12's order |
| N18 | SEO routine: a 30-minute check every Monday from 12 Oct (Search Console and its AI report, Bing's AI report, reviews, uptime, Vercel use); the first monthly scorecard on Mon 2 Nov with the consent-register honesty check; at day 30 (1 Nov) a "what we did and why" paragraph on pages stuck as "crawled, not indexed"; a links sheet; a competitor watch; the first full audit by 31 Dec · [launch/scorecard.md](launch/scorecard.md) | Keeps the plan honest and on time | G3 (Cowork) |
| N19 | Speed: service pages from 4 stylesheets to 3; the case-study lab LCP; scroll libraries only where used; a lighter home page (K2); Lighthouse in CI with a JavaScript budget (month 2) · [SEO-BUILD-STATUS §5](SEO-BUILD-STATUS.md) | Field speed is good (LCP 1.1 s, CLS 0), but INP is 190 ms against a 200 ms line | Nothing |
| N20 | Posts B2 (relaunch log with month 1, Thu 12 Nov) and B4 (web design companies list, about 10 Dec, with a named fact checker); cost posts B6 to B9; a new post for the 16 Nov slot · [SEO-BLOG-PLAN §D to §G](SEO-BLOG-PLAN.md) | The content plan | B2 needs N3's exports; B6 to B9 need D37 |
| N21 | Two new case studies: Proteinuts (packaging and store), then Moto Craze (or a clinic, jeweller, salon or fashion client, which would open a gated industry) · [SEO-V2 §5.3 #1](SEO-V2.md) | Packaging proof; gated industries | G15d, D26 |
| N22 | Our own study: the Kerala business website index (about 150 sites picked in November, measured in December); later a Calicut Business Profile audit (month 6) and a price survey (month 8) · [research/kerala-website-index.md](research/kerala-website-index.md) | A data story the press can cite | Nothing |
| N23 | After zajel.com is fixed: re-shoot ZAJEL's screens (its site now says 195 countries, our alt text says 200+), re-capture the live site, a zajel.com cell in the web page's hero, its new social profiles in our markup; then posts W7 and W10 (consent rows first; W10 shows only sites that pass our check that day) and C24's "now live" line · [CHECKLIST W3P-3](FOUNDER-CHECKLIST.md), [wave 3 plan §6.3, §8](research/content-wave-3-plan.md) | zajel.com becomes our lead web proof | O1 |
| N24 | Dated refreshes: A14 Ramadan 2027 by 1 Dec; about 4 Dec, whether to write explainer-video cost posts (if the SaaS page isn't ranking for price searches); A18 intake dates in early January; the 21 posts with a year in the title by 15 Jan; B5's competitor facts every quarter; W1's seller prices by 7 Jan; the dated checks in posts W3, W6, W9, E6 and the AI automation cost post; C21 when the Supreme Court rules on front-of-pack labels; remove the old www Search Console property on 31 Dec; A21 Akshaya Tritiya (Feb to Mar); a new Onam post (June 2027); every cost post every 6 months · [SEO-BLOG-PLAN §E](SEO-BLOG-PLAN.md) | Dated facts go stale | Nothing |
| N25 | Save the site list behind C25's UAE check (32 sites), or reword the post to the re-run (18 readable, 6 passing) · [CHECKLIST R15-24](FOUNDER-CHECKLIST.md) | The printed count can't be re-checked | Nothing |
| N26 | A Wikidata entry, only once 3 independent sources have written about us · [citations.csv C24](launch/citations.csv) | Groundwork for a Google knowledge panel | Press coverage |

## 6. Known issues and follow-ups (small, deferred)

| ID | What | Where | Plan |
|---|---|---|---|
| K1 | A few phone sections run longer than 1.3 screens: ReelsBuddy's ERP section 1.48, ZAJEL's "A Kerala team, on UAE time." 1.88, case-study heroes 1.66 to 1.85 (to confirm: measured 29 Sep) | Case studies at 390 px · [progress/mobile-fix-m4.md](progress/mobile-fix-m4.md) | Re-measure in the next mobile pass |
| K2 | The home page sends 884 KB of HTML live (the lint warns at 1,000 KB); 864 KB in release 20 after T7's first trim | Home · [Cowork code task 4](research/cowork-report-2026-10-07.md) | The measured options (N19): icons rendered on the server (about 18 KB less), static markup out of client wrappers (the big one, a refactor), the logo strip's copy built in the browser (about 5 KB), capture layers as data |
| K3 | On full-screen 2560x1440 monitors about 1 in 10 home-wall shuffles brings only 1 new piece (rows capped at 290 px) | Home hero · [PENDING, overnight item 2](PENDING-FROM-FOUNDER.md) | Raise the cap for very tall screens |
| K4 | "Sound on" on the home film was tapped again and again in one iPhone Safari visit (Clarity, 3 Oct) (to confirm it works) | Home brand film · [Cowork, Clarity](research/cowork-report-2026-10-07.md) | A WebKit check by us; G14 on your iPhone |
| K5 | One phone visit reloaded within its first second (3 Oct) (to confirm: one visit only) | Home · [Cowork, Clarity](research/cowork-report-2026-10-07.md) | Watch Clarity |
| K6 | The mobile audit script wrongly flags the /ai-videos gallery (1.83 screens; its allowance was never added) | scripts/mobile-audit.mjs · [MOBILE-DESIGN-PLAN §10](MOBILE-DESIGN-PLAN.md) | Add the allowance |
| K7 | The heavy-job lock checks every 3 s, so chained jobs can starve a waiting one (one waited 45 minutes) | scripts/agent-tools/heavy · [OVERNIGHT-RUNBOOK, 2 Oct](OVERNIGHT-RUNBOOK.md) | Check every 0.5 s |
| K8 | Builds on this Mac lean on hand repairs: the Next SWC binary was restored by hand; scratchpad tools in /private/tmp vanish on cleanup | This Mac · [runbook, push 18 row](CUTOVER-RUNBOOK.md) | A clean reinstall when convenient; keep backups |
| K9 | The Mac may sleep during long background runs (after 10 idle minutes on power; nothing runs caffeinate; right now another process keeps it awake) | This Mac · pmset, re-checked 7 Oct 20:12 | Run caffeinate during overnight jobs |
| K10 | Bing has indexed only 2 of our pages; 0 Copilot citations | Bing · [Cowork, Bing](research/cowork-report-2026-10-07.md) | Resubmit after release 20 (N3), then watch |
| K11 | GA4 has a second "AI Assistant" channel (#20) beside the fixed #15 | GA4 · [Cowork, GA4](research/cowork-report-2026-10-07.md) | Harmless; leave it |
| K12 | Day-30 targets (1 Nov) are at risk: 29% of pages indexed (target 80%), 0 of 15 matching citations, 0 of 3 editorial links, review asks not started | Scorecard · [launch/scorecard.md](launch/scorecard.md) | D1, D2, G5, G10, G13 and N3 move them |
| K13 | Never push redesign/midnight (or a branch made from it) to GitHub: its checkpoint history holds unblurred DiYES captures of children | git · [CHECKLIST, "Before pushing"](FOUNDER-CHECKLIST.md) | Deploy only with deploy-git.sh (one clean snapshot per release) |
| K14 | DMARC is p=none and no DKIM key answers at Google's default selector | marketlube.in email · [runbook §12](CUTOVER-RUNBOOK.md) | Check DKIM in the Workspace admin before tightening (optional) |
| K15 | The IndexNow script reads every sitemap, and a page also listed in the new video sitemap (no dates) loses its date, so a "--since" run skips /ai-videos, the SaaS videos page and case studies with films | [indexnow-submit.mjs](../scripts/agent-tools/indexnow-submit.mjs) (line 109) · release 20 check, 7 Oct | Keep the first date found; until then T1 sends those pages by name |
| K16 | Post E1 still calls Xale "our own education CRM"; other pages say "built by the team behind Marketlube" | [blog E1](../src/content/blog/education-marketing-case-studies.md) (line 14) | Match the wording in the next release |
| K17 | Clarix's capture on the home wall scrolls only while hovered (T5 follow-up) | [Home wall](../src/components/home/WorkWall.tsx) · our note after T5, 7 Oct | Look at it with the /work fixes (T9) |
| K18 | Small tap leftovers from T7: on "/" the wordmark inside the phone menu only closes the menu (it doesn't glide to the top); the Calicut desk clock can't jump to the office details because /contact has no anchor there | [Header.tsx](../src/components/layout/Header.tsx) (phone menu), /contact · T7's review, 7 Oct | Two small fixes in a later release |
| K19 | Post W5 repeats two of W3's 2025 rule rows (the packaging amendment and the PFAS draft) | Posts food-packaging-design and fssai-packaging-regulations · [SEO-BLOG-PLAN wave 3](SEO-BLOG-PLAN.md) | Link W5 to W3 instead (after T1) |

## 7. Done recently (newest first)

- 8 Oct 13:31 · Cowork check-up 2: **#1 on Google for "education marketing agency kerala"** (/industries/education, also first in the AI Overview); packaging #6 (Kerala) and #19 (Calicut); 3 pages sent for indexing; Bing sitemap resubmitted · [report](research/cowork-report-2026-10-08.md).
- 8 Oct 12:30 · Push 20b live: the address "1414, 4th Floor, Phase 1, HiLITE Business Park" and main phone +91 90616 63675 everywhere on the site (D1, D2).
- 8 Oct 12:01 · **Push 20 live** (86c1069): T1 to T8 closed (wave 3 posts and E6, packaging, web, Calicut and education pages, ZAJEL corrections, Tejori, footer and Clarix fix, Cowork code fixes, HSC and ReelsBuddy corrections); 25 of 25 deploy checks, 28 of 28 live browser loads clean, IndexNow 48 URLs.
- 7 Oct 20:13 · Your Cowork Keyword Planner run (G1): India and Kerala search ranges for 173 phrases, saved in [research/keyword-planner/2026-10-07](research/keyword-planner/2026-10-07/README.md).
- 7 Oct 19:18 · The Keyword Planner prompt for Cowork is ready (G1).
- 7 Oct 19:10 · Found how the Xale films were made: in a Claude chat on 4 Oct, the voice most likely Kokoro (D30).
- 7 Oct 18:27 · Your six answers on the consultant work and the HSC and ReelsBuddy facts (see "Settled"), recorded in [research/consultant-founder-answers-2026-10-07.md](research/consultant-founder-answers-2026-10-07.md).
- 7 Oct 17:10 · Cowork check-up: sitemaps resubmitted (117 pages found; blog 70), 12 pages sent for indexing, the GA4 "AI assistants" channel fixed, two profile services added (AI Automation, SaaS Explainer Videos), an update post and the Xale post published, four case-study posts scheduled; GA4's stream address, the office filter (Active) and Clarity's masking checked.
- 7 Oct 16:07 · Consultation terms set (paid, 1 hour, online or at the office, free for clients); both LinkedIn URLs given; HSC agrees to publishing, with your partnership disclosed.
- 7 Oct 15:36 · The zajel.com fix list written for ZAJEL's deployer (O1).
- 7 Oct 15:16 · Push 19: /about shows the real Onam 2026 team photo.
- 7 Oct 15:01 · GitHub collaborator added.
- 7 Oct 14:54 · Push 18: every scheduled post published (63 live), 41 pages sent to IndexNow.
- 7 Oct 14:47 · Vercel team on Pro, with a $5 budget that only notifies.
- 7 Oct · The Business Profile keeps its name (renaming needs re-verification).
- 6 Oct 09:00 · Post E5 (convert enquiries into admissions) went live on schedule.
- 5 Oct 09:00 · Post E1 (education marketing case studies) went live on schedule.
- 5 Oct, about 03:10 · Push 17: the "on Xale CRM" captions show whole in Safari; even spacing on phones.
- 5 Oct 01:36 · Push 16: /services/ai-automation and /services/saas-explainer-videos; the AI video, software and CRM pages upgraded; 39 review fixes.
- 4 Oct 23:21 · Push 15: posts scheduled one a day; Clarix's Meta figures live (your "Publish all, incl. spend").
- 4 Oct, about 21:38 · Standing decision: posts need no approval (fact-check, schedule, ship).
- 4 Oct 17:48 · Push 14: scheduled publishing.
- 4 Oct 16:40 · Push 13: WhatsApp links say "from marketlube.in".
- 4 Oct 14:51 · Push 12: SEO follow-ups (preview settings, 15 film videos in the markup, JPEG share cards, related posts, no layout shift on /about).
- 4 Oct 13:49 · Push 11: the mobile design batch (M1, M5 to M8).
- 4 Oct 13:31 · Push 10: the film viewer, smaller film controls (M2), scroll fixes (M3).
- 3 Oct 13:30 · Push 9: the brand film on the home page; Meet the team (Onam) on /about and /careers.
- 3 Oct 10:45 · Push 8: the "24 hours to your AI video" stat.
- 3 Oct 01:23 · Push 7: the home wall's first shuffle, the TasHeel crop, a 44 px label on /contact.
- 2 Oct 23:05 · Push 6: the Xale hero, ranking proof on the case studies, the "SEO Expert in Kerala" title on your page.
- 2 Oct 17:44 · The contact form hands each brief to WhatsApp.
- 2 Oct 11:32 · marketlube.in switched to the new site (24 of 24 checks); GA4 and Clarity (after consent) from 11:36; Search Console, Bing and the Business Profile verified; GA4 keeps data 14 months.
- 2 Oct 10:09 · Push 5: Furnixr and the lounge-chair film shown, 26 projects counted, Retina captures, the DiYES capture back with every face blurred.
- 1 Oct 20:04 · No project held back (Furnixr and the lounge-chair film shown).
- 1 Oct 16:49 · Push 4: the content-audit fixes; the DiYES capture withdrawn for the children's privacy.

## 8. Where the details are

This file is the only list of open items. The files below were folded into it on 7 Oct; they stay as detail and history, and nothing needs ticking in them.

- [PENDING-FROM-FOUNDER.md](PENDING-FROM-FOUNDER.md): founder questions #1 to #37, the 3 Oct agenda and the 30 Sep defaults (29 Sep to 4 Oct). Open ones are now D and G rows here.
- [FOUNDER-CHECKLIST.md](FOUNDER-CHECKLIST.md): every request since 28 Sep (sections A to H, M, Phase B, R15, R16). The W3P and AC rows arrive in this checkout when release 20 merges tonight; until then they sit in .claude/worktrees/release-20/docs/. Its status marks are partly stale (N7).
- [TASKS-2026-10-07.md](TASKS-2026-10-07.md): today's checklist, now a pointer here; its last full version (18:02 IST) is in git, commit 9f8f1dc. Its rows are T1 to T13 and the D, G and O rows here.
- [CUTOVER-RUNBOOK.md](CUTOVER-RUNBOOK.md): the deploy log (§13, pushes 6 to 19), the access list (§2), subdomains (§10), off-site profiles (§12). [OVERNIGHT-RUNBOOK.md](OVERNIGHT-RUNBOOK.md): the build log up to push 17.
- [SEO-V2.md](SEO-V2.md): the post-launch SEO plan (§5, week by week; status as of 2 to 4 Oct), with [SEO-EXECUTION-PLAN.md](SEO-EXECUTION-PLAN.md), [SEO-PRACTICES.md](SEO-PRACTICES.md), [SEO-BUILD-STATUS.md](SEO-BUILD-STATUS.md), [SEO-BLOG-PLAN.md](SEO-BLOG-PLAN.md), [SEO-KEYWORDS.md](SEO-KEYWORDS.md), [CONTENT-AUTHORING.md](CONTENT-AUTHORING.md), [CONSENT-REGISTER.md](CONSENT-REGISTER.md) and [MOBILE-DESIGN-PLAN.md](MOBILE-DESIGN-PLAN.md).
- [launch/](launch/gbp-pack.md): the Business Profile pack, NAP, citations, reviews kit, measurement setup, scorecard, lead register, rank tracker and announcements.
- [research/cowork-report-2026-10-07.md](research/cowork-report-2026-10-07.md): the 7 Oct Cowork check-up. The full report is in the session scratchpad (tracker-today/cowork-paste.txt) until N1 copies it; "Cowork decision" numbers in this file refer to its §11.
- [research/consultant-founder-answers-2026-10-07.md](research/consultant-founder-answers-2026-10-07.md): both rounds of your consultant answers. The consultant plan, critique and spec are in the session scratchpad (consultant/plan.md, consultant/critique.md, consult/spec.md) until N1 copies them.
- [research/drillshore-founder-answers-2026-10-07.md](research/drillshore-founder-answers-2026-10-07.md) and [research/zealous-founder-answers-2026-10-07.md](research/zealous-founder-answers-2026-10-07.md): your answers for the two new education case studies (T14, T15). [research/keyword-planner/2026-10-07](research/keyword-planner/2026-10-07/README.md): your Keyword Planner volumes (T10).
- [research/content-wave-3-plan.md](research/content-wave-3-plan.md) and [research/academy-marketing-plan.md](research/academy-marketing-plan.md) (arrive with release 20), [research/content-wave-2-plan.md](research/content-wave-2-plan.md), [drafts/README.md](drafts/README.md).
- [prompts/](prompts/zajel-site-fixes-2026-10-07.md): the zajel.com fix list, the 7 Oct Cowork check-up prompt and the Keyword Planner prompt.

Keeping it current: when an item closes it moves to section 7 with its date (and push number); a new item takes the next free ID in its section; IDs are never reused.
