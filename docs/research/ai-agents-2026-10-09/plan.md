# AI agents on marketlube.in: the plan to rank (T21, push 27 with N37)

**Revision 2, 9 Oct 2026, about 20:50 to 21:35 IST: both critiques applied.** `critique-seo.md` (16 findings, "SEO 1" to "SEO 16") and `critique-proof.md` (27 findings, "proof 1" to "proof 27") were read in full, and every finding was checked against its evidence: push 25's code as merged (`2a3b8f5`, merged as `39544cb` and live since 9 Oct 21:03 IST as `81a664a`), the research files in this folder, the Keyword Planner exports (with their trend columns), the saved Google suggestions, xale.in's saved pages, the two screenshots (masked previews only) and the trackers. Each change is marked **"Critic: SEO n"** or **"Critic: proof n"**; my own are marked **"Reviser:"**. Revision 1 is kept unchanged as `plan-v1.md`. The new calculations are in `revise-tools/` (see Files). This revision made no web requests and changed nothing in the repo, its worktrees, the live sites or any account.

## Changes in revision 2

### What changed, most important first

1. **One approval rule that fits live agents** (Critic: proof 1). Push 25's AI page promises in five places that a person approves anything AI writes for a customer, and revision 1 added WhatsApp AI agents that answer customers live. The rule is now: anything AI drafts for a customer to be sent later waits for a person; an AI that chats or talks with customers live says it is an AI, answers only from records and answers you approve, logs every conversation and hands over to a person when asked. The capsule, the intro, the outcomes tile, FAQ 1, FAQ 6, deliverables 3 and 4 and the CRM page change together (§4.2.1, §4.4), and the copy sweep bans the old sentence on any page that sells a live agent (§7.1).
2. **The retitle is "AI Agent Development Company in Calicut, Kerala"** (47; renders "… | Marketlube" at 60), not the hybrid "AI Agent and Automation Company" (Critic: SEO 2). It keeps "development", the word in both searches the page tracks (K140, K171) and in measured Kerala demand ("ai development company", 100 to 1K in Kerala). "Automation" stays in the slug, the nav name, the capsule, FAQ 1 and the workflow deliverables. The meta leads with a price, the one thing 9 of 10 Kerala builder pages lack (D77, §4.2).
3. **Google has to have the page first** (Critic: SEO 1, proof 23). N46 now opens with a signed-in part: URL Inspection of `/services/ai-automation` (request indexing if it's off Google), its 28-day Performance row, which is D77's input, and Bing's URL Inspection. The row is re-read within three days of the build, indexing is requested again after push 27a deploys, and every confidence in §3.3 says "if indexed".
4. **The price row and `/pricing` are fixed before they break** (Critic: proof 2, 3, 10, 27). The row is "Assistant by chat and live voice": by chat and by live voice in your web app or CRM, in one language; phone calls stay the ₹2 lakh voice agent's scope. `/pricing`'s AI table is a fixed `ids` list, so the id is added there, and a new lint checks that every price name is printed on `/pricing`. Push 25's test that uses "from ₹2.5 lakh" as a seller's price moves to ₹7.5 lakh, and the "21" counts become 22. The AED rounding now cites the right precedent (§4.2.2).
5. **The real screens are masked on the original and render everywhere they're placed** (Critic: proof 4, 14, 15, 26; SEO 5). Solid masks in absolute pixels on the original, every crop cut from that master, and the crop script asserts it. A phone crop (1,400 × 760) was previewed for this revision. Posts and case studies get real-screen variants (a block `<span>` in posts, since Markdown puts images inside a `<p>`). The caption carries the Malayalam question as page text. IT44's sample screen is dropped, and the panel caption no longer mentions the model picker until G31b (§4.2.3).
6. **Compliance lines are dated and scoped** (Critic: proof 5, 6, 7). The TRAI line says the A2P declaration starts 60 days after Gazette publication, mid-November 2026 at the earliest (push 27a goes live before that), and DPDP's consent duties from 13 May 2027. IT16 no longer applies UAE telemarketing rules to incoming calls and adds the PDPL. The AI page gets a UAE line beside its AED prices. IT17 and IT16 say "not legal advice" and follow the competitor rules: a method box, alphabetical order, a quarterly re-check and a named accuracy and legal check.
7. **The ₹50,000 menu bot no longer answers "Do you build WhatsApp AI agents?"** (Critic: proof 8). FAQ 4 and C3 say it uses no AI; the WhatsApp AI agent is the ₹1.5 lakh assistant build.
8. **The CRM and ERP pointers** keep D66's label and their single link (Critic: proof 9, SEO 13). The CRM deliverable links the AI page instead of xale.in, so the Malayalam assistant has one home.
9. **Rule 7 says "never targets"** (Critic: SEO 7, proof 11, 12). xale.in's product searches are never a marketlube.in keyword, title, H1 or H2 subject, and a meta may name Xale AI once as proof. IT10's meta and headings are rewritten so rule-based automations aren't called AI (§6.2).
10. **Each sub-topic has one home post** (Critic: SEO 4, proof 20). §5.0's owner table covers ten AI posts and the page. IT17, IT16, IT44 and IT10 get new H2s, and the H2-family check finds no alike pair (`revise-tools/h2family_r2.out`; revision 1 had one). An `AI_POST_FAMILY` block runs push 25's h2-family and 8-word overlap checks over the AI posts in code; the live six overlap at most 1.4% today.
11. **Kerala buyers type bare heads; directories and the map pack decide page 1** (Critic: SEO 3). New tracker rows K181 to K183 for the bare heads, a next-up row N49 for AI listings in the directories that hold Kerala's page 1s, D3 (the Business Profile's "Software company" category) named as a dependency, and FAQ 3 reworded to "Do you develop AI chatbots and agents in Calicut and Kerala?".
12. **The intent test counts firm pages, not directories** (Critic: SEO 8). Two of the four URLs the agent search shares with the page's own search are directory lists, so D75 now rests on its proof, indexing and demand legs. N48's first trigger counts shared firm URLs only.
13. **IT16 is re-keyed and gets data others can cite** (Critic: SEO 9, proof 6, 7, 17). Its keyword is "ai receptionist india" (Google's suggestion), with the head watched. Its first-party element is a dated, alphabetical table of Indian AI receptionist plans. The meta no longer pairs "AI receptionist" with Xale AI, and the xale.in quote is xale.in's own words.
14. **IT44 is keyed to business buyers and loses its sample** (Critic: SEO 10, proof 15, 16). "malayalam ai chatbot" fell 99% in three months, so the post targets "malayalam ai chatbot for business" (round 3 measures it), answers the free-app question in its first H2, cites Rust only in the founder's words, prices its token example on a model offered to new builds, and keeps any model name away from Xale. It shows one real screen, and its meta says so.
15. **IT10's value is restated, and IT10 moves after IT16** (Critic: SEO 11). IT10's own phrase is worth 0.12, not the cluster's 2.42. It keeps its keyword, which is up 900% a year; "ai business automation" is down 90% in three months. IT16 (a rising search) takes 19 Nov, IT10 takes 1 Dec, and IT10 is forecast on the national tier (R3) in both cases.
16. **IT17's model compares like with like** (Critic: proof 13, 21, 25; SEO 7). Every plan carries a phone line. Against ₹4 to ₹6 plans a build pays above about 4,400 to 9,600 minutes a month, not 12,000. The quick answer says what the build cost covers and carries "before GST". The meta drops "in 2026" and "Xale AI's Malayalam voice" (`revise-tools/breakeven_r2.out`).
17. **The forecast** (Critic: SEO 10, 11, 12) re-run with IT44 at its latest band, IT10 on R3 and revision 2's dates: **about 0.03 to 0.09 enquiries and 92 to 278 clicks in 12 months** (conservative to base median). Revision 1 had 0.03 to 0.18 and 84 to 377 (§8; `revise-tools/forecast_r2.out`).
18. **D82, the question that decides the big heads** (Critic: SEO 6): will we sell a packaged AI receptionist or calling agent, with a monthly price and a demo number? Default: no.
19. **Measurement of the plan's real case** (Critic: SEO 14, 15). Four AI-answer prompts join N18's monthly check, and outreach links carry UTM tags. G31j's recommended answer is now "yes": xale.in's server HTML no longer links marketlube.in.
20. **Tax words and the price lint's lists** (Critic: proof 21): "before GST" (and "before VAT" beside dirhams) on every new body line that prints our price, each pinned in `POST_TAX_LINES`, plus a `PRICE_ALLOW` entry for each vendor "from" figure.
21. **Phone budgets are counted** (Critic: proof 22): a 99-character overview hook, a 38-character detail line and a 141-character `/pricing` proof line, a fallback H2 for `/pricing`'s AI section, and the Work section estimated at about 1.25 screens with a fallback crop.
22. **The Cowork prompts run as written** (Critic: proof 23; SEO 1, 3, 8, 16). They use the house method for a signed-out read (Incognito or a second profile, else "not personalised", recorded) and the house pacing. N46 adds the four bare and agency searches and records whether each result's title says "agent". N45 fixes its date range to September 2025 to August 2026 and adds four phrases. Both are saved as separate files: `cowork-kp-round3.md` and `cowork-google-ai-agents.md`.
23. **Slack in the schedule** (Critic: proof 24): IT17 is drafted during push 26's build, its date follows the Monday re-slot after push 27a deploys, and the founder's G31a, G31i and mask approval are asked before 2 Nov.
24. **Smaller fixes:**
    - AG-P0 in the IT16 and IT17 disclosures; "(a film on demo data)" after the film link; FAQ 5 without "still" and without the Vistaar figure, which moves to IT44 (Critic: proof 25, SEO 16).
    - The consent register's Xale AI row reworded before AG-P20 joins it, and a §9 note now (Critic: proof 18, 14).
    - Skymark's line stays on the AI page if the agents page opens before G27d (Critic: proof 19).
    - The AI-claims pattern widened and tested (Critic: proof 20; `revise-tools/claims_regex.out`).
    - The cost owners: N3 for "ai agent development cost", C3 for "whatsapp ai agent price" (Critic: SEO 16).
    - IT18's route if G27e says a model drafts ReelsBuddy's documents (Critic: SEO 16).
    - Anchors to the AI page vary, and links from indexed posts go to each new post on its day (Critic: SEO 13).

### Rejected, or taken only in part

1. **SEO 1, in part.** "No Search Console step inspects or requests `/services/ai-automation`" isn't quite right: the daily indexing queue (`docs/prompts/cowork-indexing-queue-2026-10.md`) lists it among push 25's release-day URLs for URL Inspection and Request indexing. But nobody reads the result for this plan, and nothing reads the 28-day row that D77 needs, so the fix stands as N46's signed-in part.
2. **SEO 2's metas, in part.** Both of its metas print "WhatsApp chatbots from ₹50,000" next to "AI agent development company" (or "AI agents"). The ₹50,000 row is a menu bot with no AI (proof 8), so revision 2's metas use the agents' own floor, ₹1.5 lakh (the b1 meta also gives the ₹25,000 workflow).
3. **SEO 7's IT10 meta.** Not used. It still calls Xale's logged automations, which are rules, "AI automation examples" (proof 12). Proof 11's meta has no call to action. Revision 2's meta (156) lists only AI items, ends on when a rule is enough, and adds "See them all."
4. **SEO 11, option (b), widening IT10 to "ai business automation".** Rejected. That phrase's three-month change is -90%, so by the plan's own trend reading its latest band is one lower (10 to 100). "ai automation examples" is up 900% year on year. "ai business automation" also sits next to C6's "ai automation for small business". Option (a), dating IT10 after IT16, is taken.
5. **Proof 4, in part.** Fix (3), a phone frame for IT44's sample, goes because the sample goes (proof 15). In posts, the real-screen figure can't be a `<figure>`: Markdown puts the image inside a `<p>`, which is why `PostImage` uses block spans. So the lint accepts `[data-real-screen="true"]` on a `<figure>` (pages, case studies) or on a block `<span role="figure">` (posts). In case studies a `realScreen: true` flag on `CaseImage` replaces a new `kind`, so the screenshot anchoring logic is untouched (Reviser).
6. **Proof 9, option (a)** (`Step.links`). Not taken. Option (b), one link to the AI page, needs no type change, and "as xale.in describes it" stays in the words.
7. **Proof 14's evidence, in part.** The answers file's "a client's figure" refers to the dashboard strip ("Pre Visa 530"), not to the call count. Its publishing rules say "the client's dashboard figure at the panel's left edge". Whose count 132 is remains unknown. The §9 note is added anyway, worded as "possibly a client's workspace". The masks, the masked master and the assertion are taken in full.
8. **Proof 21, in part.** No "before GST" in metas: push 25's price-bearing metas carry no tax words (the web pillar's "from ₹60,000"), and the tax words live on the body lines that `POST_TAX_LINES` pins. IT17's meta is SEO 7's (159), without "in 2026".
9. **Proof 22, in part.** The swap it proposes is already how push 25 renders phones: since `2e53308` the `ai-step-approval` sample sits in the "More proof" fold below `sm`. The Work section is estimated at about 1.25 screens with the voice screen: within the audit's 1.3, over the 1.0 that push 25's final pass reached. MOBILE-DESIGN-PLAN gets a note, and the fallback is a shorter phone crop.
10. **Proof 1's capsule clause, reworded.** The meaning is unchanged; the order is shorter, to keep the capsule near push 25's length.

Everything else in both critiques is applied as proposed, or with wording measured in `revise-tools/` and kept within the house rules. I also confirmed what each critic marked as sound: D66's wording outside the CRM pointer, the free IDs (re-checked at 21:09 IST, after push 25's tracker commit), Meta's §4.7 date, the TRAI and DPDP texts against the saved copies, the AED arithmetic, and the clean crops (viewed on masked previews).

---

**Plan, revision 1: 9 Oct 2026, about 18:45 to 20:20 IST; revision 2: about 20:50 to 21:35 IST. Research only:** nothing in `/Users/althameem/Marketlube website`, its worktrees, the live sites or any account was changed, and neither revision made web requests. Built from the five research files in this folder (`proof.md`, `serp.md` with `serp.csv`, `demand.md` with `clusters.csv`, `site.md`, `facts.md`), read in full. Also from the IT plan (`docs/research/it-services-2026-10-09/plan.md`, revision 2 with its round 2 line: §2b.4, §5 rule 1, §5.8, §5.13, §6.1, §9.2, §12, §14, §15, §17.4.6, §17.11), the round 2 README, `volumes-round2.csv` and the raw exports, round 1's files, and `docs/research/it-founder-answers-2026-10-08.md` (rounds 1 to 3, the follow-up and the screenshots). Also CONSENT-REGISTER, SEO-KEYWORDS, SEO-PRACTICES, CONTENT-AUTHORING and MOBILE-DESIGN-PLAN as push 25 leaves them, TASKS (9 Oct, 21:06), the logistics plan (revision 2), and push 25's `services.ts`, `prices.ts`, `offers.ts`, `pricing/page.tsx`, `mdx-components.tsx`, `Frame.tsx`, `ServiceWork.tsx`, `reading.ts`, `scripts/lib/it-lint.mjs`, `scripts/seo-lint.mjs` and `scripts/it-services.test.mjs`. Push 25 is merged into `redesign/midnight` and live, so its line numbers below are the live branch's.

**Calculations:**
- Revision 1 (`plan-tools/`, run with `python3 -I`): `measure.py`, `overlap.py`, `forecast_ai.py` and `breakeven.py`.
- Revision 2 (`revise-tools/`):
  - `strings-r2.txt` and `measure-r2.out`: every new title, meta and heading, measured by `plan-tools/measure.py`; all OK.
  - `forecast_r2.py` and its two outputs.
  - `breakeven_r2.py` and its output.
  - `claims_regex.mjs` with `copy-r2.txt`: every new copy string against the widened AI-claims pattern; all OK.
  - `h2family_r2.mjs`: push 25's H2-family test on the AI post family.
  - `ai_family_overlap.mjs`: push 25's 8-word overlap on the live AI posts.
  - `masks/`: masked previews of the crops.

**Labels**, as the site uses them: "as xale.in describes it" (xale.in's words, read 9 Oct 2026, saved in `proof-raw/xale/` and `raw-xale/`), "reported by our team" (the founder's words), "our screenshot" (a screen our team captured, dated), "Xale's own figures", "demo data", "Sample screen" (made-up data). Volumes are Keyword Planner ranges, never counts. Every results-page reading is **web search (Bing's index through DuckDuckGo and Bing, 9 Oct), not Google's order**, unless it says Google. "(assumption)" marks what I could not check. Proof IDs (AG-P, AG-X, AG-Q) are `proof.md`'s; facts sections (facts §n) are `facts.md`'s.

**IDs** (free in TASKS, FOUNDER-CHECKLIST, SEO-BLOG-PLAN and the rank tracker at 21:09 IST):
- decisions **D75 to D82**; founder-only items **G31a to G31j**; next-up rows **N45 to N49**;
- known issue **K29** (TASKS' list; the rank tracker's own K29 is a different row);
- rank-tracker rows **K171 to K185** and **P06**;
- post registry **IT44** (reserved for round 2 and 3 intents).

IT16, IT17 and IT10 keep their IT plan IDs. Existing items used: D3, D4, D58, D61, D66, D67, D68, D69, G5, G27d, G27e, G27k, N18, N30, N37.

---

## 1. In one minute

1. **The AI agent searches with volume are product searches.** Neither of our sites can win them in 12 months without a packaged product, and D82 asks whether we want one (Critic: SEO 6).
   - "ai calling agent", "ai receptionist" (up 900% year on year) and "ai voice agent" are 1K to 10K a month in India.
   - Page 1 is self-serve software with per-minute or monthly prices and a demo call.
   - Posts catch the long tails: **IT17** "AI Calling Agent Cost in India: Build or Subscribe?" and **IT16** "AI Receptionist in India: What It Does and Costs", keyed to "ai receptionist india" (Critic: SEO 9).
   - "ai telecaller" stays xale.in's.
2. **Kerala buyers mostly type bare heads, which Google localises** (Critic: SEO 3).
   - "ai development company" and "ai developers" are 100 to 1K each in Kerala. The Kerala-named and Calicut-named wordings are unmeasured, and Google suggests none of them.
   - Directories hold 2 to 4 of the 10 places on every Kerala AI page 1 we have, and Google shows a map pack on most IT searches. So listings (N49) and the Business Profile's category (D3) matter as much as the page.
   - The builders' own pages are weak: of 10 pages from 9 Kerala builders, none shows Malayalam script, only one prints prices, and none mentions TRAI, DPDP or consent.
3. **No new money page now. `/services/ai-automation` becomes the AI agents home (D75).**
   - Why: one proof subject of the three a new page needs, 34 of 118 URLs indexed, and no agent build wording at 100 to 1K in Kerala.
   - Whether it is a separate intent is open: on Bing the agent search shares 4 URLs with the page's own search, but 2 of them are directory lists (Critic: SEO 8). Google's page 1 decides (N46).
   - The page is rewritten at about the same length and shows the founder's real Malayalam voice screen, masked.
   - It is retitled **"AI Agent Development Company in Calicut, Kerala"** if its Search Console row allows (D77; Critic: SEO 2).
   - First, Google must have the page: N46 inspects it and reads its row (Critic: SEO 1).
   - A dedicated `/services/ai-agent-development` is specified and waits on five triggers (§4.3).
4. **Malayalam wins the click and the buyer. It helps rankings only where the search and our heading both say "Malayalam"** (Critic: SEO 5).
   - No page in the 100 we read shows a real Malayalam AI screen from a live deployment.
   - It doesn't move the product heads or the Gulf, where buyers ask for Arabic and local hosting.
   - "malayalam ai chatbot" is a consumer search that fell 99% in three months; it now runs at about 10 to 100 a month (Critic: SEO 10).
   - **IT44** "Malayalam AI Chatbot for Your Business Data" carries it as a post for business buyers, last in the queue.
5. **Posts, inside the pace rule** (two new URLs a week for the whole site while under 70% indexed):
   - IT17: Thu 12 Nov if push 27a is live by then; otherwise the Monday re-slot sets it (Critic: proof 24).
   - IT16: Thu 19 Nov.
   - IT10, AI automation examples: Tue 1 Dec (D80; Critic: SEO 11).
   - IT44: Tue 8 Dec.

   Each sub-topic has one home post (§5.0; Critic: SEO 4). WhatsApp AI agents get no new post: C3 is refreshed, and N37's WhatsApp FAQ goes on the AI page.
6. **One new price row (D78):** an assistant that answers from your own data by chat and by live voice in your web app, in one language (English or Malayalam), from ₹2.5 lakh (AED 13,000), 6 to 8 weeks. Phone calls stay the ₹2 lakh voice agent's scope (Critic: proof 10).
7. **One approval rule now fits live agents** (Critic: proof 1). A person approves what AI drafts for later sending. A live chat or call agent says it is an AI, answers only from what you approve and hands over to a person.
8. **What it's worth from search, honestly:** push 27's new rows add **about 0.03 to 0.09 enquiries and 92 to 278 clicks in 12 months** (conservative to base median, trend-adjusted; Critic: SEO 12). The IT plan's AI rows already forecast 0.8 enquiries and 449 clicks. The case for push 27 is proof and conversion on a page that outreach and AI answers can point to. Four monthly AI-answer prompts now measure that case (Critic: SEO 15).
9. **Founder, about 30 to 40 minutes:**
   - D75 to D82 (each default runs).
   - G31a to G31j. Four are needed before 2 Nov: G31a (whose workspace), G31i (the Malayalam), G31g (a short recording on a demo workspace) and approving the masked screens.
   - The open G27d (Skymark's receptionist) and G27k (a client AI build we may name).

---

## 2. Demand

### 2.1 What we chase, and who owns it

Values are the demand stage's: the IT plan's formula, searches × top-of-page bid × intent factor × proof fit, in INR lakh. It is an index for ordering work, never money. The total for all AI agent demand is **20.92**; for scale, the IT plan's Kerala web row alone is 10.3.

| Cluster (demand stage) | Measured (India · Kerala · UAE; top bid India) | Value | Owner in this plan | Why |
|---|---|---|---|---|
| P-WA: WhatsApp AI agents and chatbots | "whatsapp chatbot" and "whatsapp ai chatbot" 1K to 10K India; "whatsapp ai agent" 100 to 1K · 10 to 100 · 10 to 100 (Rs 135; UAE Rs 767; latest month down 90% on three) | 2.84 | C3 refresh (`whatsapp-ai-chatbot-business`, which already lists "whatsapp ai agent for business" as a secondary); the AI page's WhatsApp FAQ (N37) | Meta's own pages hold 4 of the top 10 for "whatsapp ai agent" (#1, #5, #6, #7); C3 already covers Meta's §4.7 and costs |
| L-AUTO: AI automation examples, business automation | "ai automation examples" 100 to 1K India (Rs 110, up 900% year on year); "ai business automation" 100 to 1K (Rs 494, down 90% on three months) | 2.42 for the cluster, of which **"ai automation examples" is 0.12** (Critic: SEO 11). The rest sits in "business process automation" (mostly its UAE bid), "ai business automation", "ai for business automation", "ai driven automation" and "ai powered automation" | IT10 (moved into push 27, D80); CP1 | IT10 tells the systems we built; it is moved for its shared proof and the AI page's link, not for the cluster's value |
| C-AI: AI cost | "ai chatbot development cost", "ai development cost", "chat bot pricing" 100 to 1K India | 1.35 | N3 refresh (only for the new price row); N3 also owns "ai agent development cost" (Critic: SEO 16) | N3 prints our AI prices since push 25 |
| L-AGENTS: AI agents for business | "ai agents for business" 100 to 1K (Rs 387; Kerala Rs 572); "ai chatbot for business" 100 to 1K | 1.19 | C6 (unchanged; links IT17 from its cost section, §5.7) | C6 owns it |
| P-CALLING: ai calling agent | 1K to 10K · 10 to 100 · 10 to 100 (Rs 401; UAE Rs 2,279) | 1.00 | **IT17** (long tail); D82 for the head | product head; the cost and rules long tail is a post's job |
| P-VOICE: ai voice agent, voice bots | "ai voice agent" 1K to 10K (Rs 302); "ai voice bot" 100 to 1K | 0.87 | the AI page's voice deliverable (builder wording); IT17 | the bare head stays xale.in's by rule 7 (D76) |
| P-RECEPTION: ai receptionist | 1K to 10K (up 900% year on year) · 10 to 100 · 10 to 100 (Rs 249); "ai phone answering service" 10 to 100 (Rs 1,019) | 0.43 | **IT16**, keyed to "ai receptionist india" (Google's suggestion; Critic: SEO 9); D82 for the head | 10 of 10 results are receptionist products |
| B-AIDEV@KL, B-AUTO@KL, B-AGENT@KL, B-CHATBOT@KL, B-VOICE@KL, B-WA@KL, H-AI-KL | bare "ai development company" 100 to 1K in Kerala (Rs 168), "ai developers" 100 to 1K (Rs 101), the "ai automation" pool 100 to 1K (Rs 84); "ai agent development" 10 to 100 in Kerala (Rs 125); every Kerala-named AI wording has no data, and Google suggests none | 0.27 together | `/services/ai-automation`; tracked as bare heads from Kozhikode (K181 to K183; Critic: SEO 3) | the only build searches with Kerala-located demand; Google localises the bare heads for a searcher in Kozhikode |
| LANG-ML: Malayalam | "malayalam ai chatbot" 100 to 1K in India **and** in Kerala on the year's average (Rs 29; competition 15), but **down 99% on three months in both** (down 90% year on year in India), so its **latest band is most likely 10 to 100** (the plan's own reading of Planner's trend columns; Critic: SEO 10); "malayalam voice bot" no data | 0.01 | **IT44**, keyed to "malayalam ai chatbot for business" (round 3 measures "malayalam chatbot for business"); the head watched (K179); proof and wording on the AI page | a consumer search that has faded; strong proof, weak keyword |
| P-AICRM, P-TELECALLER | "ai crm" 100 to 1K (Rs 387); "ai telecaller" 100 to 1K (Rs 432) | 0.42 | xale.in | product searches for Xale's own pages |
| B-AIDEV@UAE and the other UAE build rows | bare UAE build heads 100 to 1K (Rs 585 to 1,723) | 5.64 | marketlube.ae (gated: D42, D48) | the largest block; no UAE AI proof |

**Split of the 20.92:**

| Owner | Value | Share |
|---|---|---|
| Posts we have or plan | 12.6 | 60% |
| marketlube.ae (gated) | 5.64 | |
| Skipped | 1.97 | |
| xale.in | 0.42 | |
| The AI page's Kerala rows | 0.27 | |
| Measure or hold | 0.07 | |

### 2.2 What we don't chase, and why

- **The bare heads as money pages** ("ai calling agent", "ai receptionist", "ai voice agent", "whatsapp ai chatbot"). Buyers expect a subscription, and our offer is a build. Posts only, **unless D82 says we sell a packaged product** with a monthly price and a demo number (Critic: SEO 6).
- **India-wide builder lists** ("ai agent development company india", "ai chatbot development company in india"). Lists and directories hold page 1, so the route is directory profiles with AI categories (D4, N49), not a page. Counted nationally, the build heads would be worth about 83 (demand §8.1), but the IT plan's rule (SEO-KEYWORDS §3) skips national heads, and this plan keeps the rule.
- **Vertical products** ("ai receptionist for clinics", "ai calling agent for real estate india"): we have no clinic or real-estate AI proof.
- **Gulf** ("ai agent development company dubai", "ai voice agent in uae"). Buyers ask for Arabic, local hosting and PDPL, we have no Gulf AI build, and rule 4 sends Dubai service intents to marketlube.ae.
- **"ai business analytics"** (100 to 1K; learning searches answered by BI vendors and courses).
- **"ai proposal generator"** (held: ReelsBuddy's tool is never called AI until G27e). If G27e confirms that a model drafts ReelsBuddy's documents, the phrase (100 to 1K in India) goes to IT18 as a guide. It never goes into the AI page's title or H2s, and the ERP page stays the module's home (Critic: SEO 16).

### 2.3 What round 3 decides (N45: the 84-phrase list in `cowork-kp-round3.md`), with thresholds

Round 3 runs before push 27a's copy freezes. Each hypothesis has a pass mark and says what passing changes; until round 3 runs, the "fail" column is the default.

| # | Hypothesis | Phrases (round 3 set) | Pass mark | If it passes | If it fails (default) |
|---|---|---|---|---|---|
| H1 | Agent builders are searched as a service | "ai agent development company", "custom ai agent development", "ai agent development services", "ai voice agent development company" (A, B) | any at **100 to 1K in India** with a bid, and Kerala at 10 to 100 or more | leg 2 of the agents page's five triggers passes (§4.3) | the AI page stays the home; no page |
| H2 | The Kerala and Calicut builder wordings exist | "ai agent development company in kerala", "ai chatbot development company in kerala", "ai chatbot development company in calicut", "ai development company in calicut", "ai agency in kerala", "conversational ai company in kerala" (A, B) | **10 to 100 or more** in India (they are Kerala-named, so the India location measures them) | K172 moves from P3 to P2 (K171 and K173 start at P2); FAQ 3's wording is confirmed | the wordings stay as copy; K171 to K173 are noted "no data, tracked to show (no Google completion)", and K181 to K183 track the bare heads (Critic: SEO 3) |
| H3 | IT17's cost wording is searched | "ai calling agent price in india", "ai calling agent cost", "ai voice agent cost", "ai voice agent pricing" (E) | the highest at **10 to 100 or more** | that phrase becomes IT17's `keyword`; at 100 to 1K, IT17 stays first in the AI queue | IT17 keeps "ai calling agent cost in india" (Google suggests "ai calling agent price in india" and "ai calling agent cost") |
| H4 | IT16's long tail | "ai receptionist india", "ai receptionist cost", "ai receptionist for small business", "ai virtual receptionist" (C, E) | the highest at **10 to 100 or more** | if it is "ai receptionist india", IT16 keeps it as measured; if a cost wording wins, it becomes IT16's secondary keyword and its cost H2's wording | IT16 keeps "ai receptionist india" (Google's suggestion; Critic: SEO 9) |
| H5 | A Malayalam **business** wording has buyers | "malayalam ai chatbot for business" (new; Critic: SEO 10), "malayalam chatbot for business", "malayalam ai assistant", "malayalam ai voice agent", "malayalam voice ai", "ai calling agent malayalam", "malayalam ai calling agent", "ai telecaller malayalam", plus the Manglish and Malayalam-script probes (G) | any at **100 to 1K in Kerala with a top bid above Rs 100** | IT44 re-keys to it and the AI page gets the wording in a deliverable title, but never "ai telecaller malayalam", which rule 7 gives to xale.in (Critic: SEO 16) | IT44 keeps "malayalam ai chatbot for business" (its head watched, K179). If the Monday re-slot has a better post, IT44 moves to "unscheduled", since its proof already has homes on the AI page and the Xale case study (Critic: SEO 10) |
| H6 | Owners search for "ask your data" | "ai crm assistant", "ai sales analytics", "ai call analytics", "ai assistant for sales team", "ai assistant for business owner" (F) | any at **100 to 1K in India** | a candidate post (IT45 or later) on asking your sales data | a paragraph in IT44 |
| H7 | WhatsApp agent wording | "whatsapp ai agent for business", "whatsapp ai chatbot for business", "whatsapp chatbot development" (D) | the highest at **100 to 1K in India** | C3's H2 and the AI page's WhatsApp deliverable take it | C3 takes "whatsapp ai agent" (measured) |
| H8 | Education AI agents are a search | "ai calling agent for education", "ai calling agent for study abroad" (H) | **100 to 1K in India** | a candidate post with Xale's education proof | a section on `/industries/education` at most |
| H9 | Sales or support agents | "ai sales agent", "ai sales agent india", "ai customer service agent", "ai customer support agent" (C) | **100 to 1K in India** and a first-party element on file | a candidate post (IT45 or later) | nothing |
| H10 | UAE wording | "ai calling agent dubai", "ai voice agent in uae", "ai receptionist dubai" (I) | recorded only | marketlube.ae's AI page wording when D42 and D48 open it | nothing on .in |
| H11 | The cost owners' keywords | "ai automation cost in india", "ai agent development cost", "whatsapp ai agent price" (E) | any figure | N3 takes the first two, C3 the third (Critic: SEO 16) | N3 and C3 unchanged |
| H12 | India's AI-call rules are searched (new; Critic: SEO 16) | "trai a2p call", "a2p call meaning", "ai calls trai rules" (E) | any at **10 to 100 or more** | IT17's rules H2 uses that wording | IT17 keeps "What do India's new rules on AI calls change?" |

**Naming.** The IT plan reserved "a November round-3 Discover run" for IT44 onward. This list becomes round 3, so that run becomes **round 4**: one line in SEO-BLOG-PLAN's Wave 4 note and one in TASKS.

---

## 3. Competition, and where we win first

### 3.1 Who holds the results (serp.md; 27 searches, 754 results, 100 pages read; Bing's index, 9 Oct)

- **Product heads.**
  - "ai calling agent": global platforms (Retell, Synthflow, ElevenLabs, Autocalls, CallFluent) and lists; Bolna is the one Indian product.
  - "ai receptionist": 10 of 10 are global receptionist products.
  - "ai voice agent": Vapi, Sarvam, Retell, Bolna and lists.
  - "ai telecaller": Indian per-minute products (Voicense ₹2 a minute, NextGen ₹2 to ₹3, Resonera ₹5,499 a month plus ₹5 a minute).
  - Indian pages print ₹1.5 to ₹12 a minute (most ₹2 to ₹6) or ₹799 to ₹21,999 a month. They offer a demo call and carry compliance words and FAQ markup.
  - Agency pages appear only at #9 or #10 (Wavexcel, KriraAI, DigiBrood, Scalify Labs).
- **Kerala and Calicut builder searches.**
  - "ai agent development company in kerala": KriraAI (Gujarat) at #1 and #4, Dharmsy's programmatic pages, SoftUs (Surat), Intertoons and LoopGen (Kochi), Digital Nisar, F6S and TechBehemoths.
  - "ai chatbot development company in calicut": the most local page 1 of the 27, with six Calicut or Kozhikode firms (Logiolegion #1 with prices, Acube, MAC25AI, PravySoft, WexorAI, Digital Nisar) and three directories.
  - None of the 10 Kerala builder pages read shows Malayalam script or mentions TRAI, DPDP or consent; one prints prices.
- **Directories hold 2 to 4 of 10 on every Kerala AI page 1 we have** (Critic: SEO 3):
  - Google, 9 Oct, "ai development company in kerala": DesignRush #1, F6S #3, TopDevelopers #7, Fixnhour #9.
  - Bing: F6S and TechBehemoths #1 and #2 for both Kerala AI searches, plus GoodFirms, Sortlist twice, and Justdial's Calicut "Artificial Intelligence Chatbot Services".
  - A listing in their AI and chatbot categories is the quickest way onto those page 1s (N49).
- **Google's nearby reads** (Cowork, 9 Oct, Kozhikode, signed in, not personalised):
  - "ai development company in kerala" and "ai automation company in kerala" show Kerala firms and directories (DesignRush, Globify, F6S, Drema, Acube, Dotcod, TopDevelopers, Codoai, Fixnhour; Voleergo, Klikto, Progbiz, LinkedIn).
  - Both show an AI Overview, and the second a map pack. Google showed a map pack on 22 of the 26 IT searches it read.
  - marketlube.in is outside the top 9 for both.
  - Google's order for the agent wordings is unread (N46 reads it).
- **Malayalam searches.**
  - "ai voice agent kerala" and "malayalam ai voice agent": national vendors' language and state pages (Edesy 9 of the 270 results, Botify, Rootle, SvaraCall, CallIntel, Bolcho, OnDial, Omixo) and text-to-speech tools. None is Kerala-based or names a Kerala client.
  - Edesy plays a Malayalam education-admission sample call from Google Drive without saying whose deployment it is: Xale's own field.
  - "malayalam ai chatbot": consumer chat apps (Malayalam.Ai, Engane.AI, YesChat, AskBharat, Gemini). Google suggests "malayalam ai chatbot free" and "free ai chat malayalam".
- **xale.in and marketlube.in appear in none of the 754 results.** On Bing that is partly an indexing fact: Bing has indexed 2 marketlube.in URLs (K10; Critic: SEO 1).

### 3.2 Results-page overlap (`plan-tools/overlap.py`; top 10s; Bing's 8 Oct captures for the two IT-plan searches, DuckDuckGo's 9 Oct captures for the rest)

| Pair | Shared URLs of 10 | Of which firm pages | Shared domains | Reading |
|---|---|---|---|---|
| "ai agent development company in kerala" × "ai development company in kerala" | 4 | **2** (KriraAI's AI-development page, LoopGen's home page); the other 2 are F6S's and TechBehemoths' "AI companies in Kerala" lists (Critic: SEO 8) | f6s, kriraai, loopgentechnologies, techbehemoths | **unsettled.** The firm count is D58's two-page line, and the agent search's top slots go to pages titled for AI agents (KriraAI ranks its agent page #1, its AI-development page #4). Google decides (N46) |
| "ai agent development company in kerala" × "ai automation company in kerala" | 2 | 0 (both directories) | f6s, techbehemoths | separate on firm pages |
| "ai development company in kerala" × "ai automation company in kerala" | 3 | 0 | f6s, goodfirms, techbehemoths | on Google the pair shares **5 of 9 domains** (domain level, not URLs) |
| "ai agent development company in kerala" × "ai chatbot development company in kerala" | 1 | 1 | 4 (intertoons, loopgen, softus, techbehemoths) | same firms, different pages |
| "ai chatbot development company in calicut" × any Kerala search | 0 | 0 | up to 3 (dharmsy, digitalnisar, f6s with the agent search); acube and f6s with Google's two reads | the Calicut local field is its own |
| Any Kerala builder search × "ai calling agent", "ai receptionist", "ai voice agent", "ai telecaller", "whatsapp ai agent", "malayalam ai chatbot" | **0** | 0 | 0 | product and builder intents never meet |
| "ai voice agent kerala" × "malayalam ai voice agent" | 3 | 3 | bolchoai, edesy, rootle | one intent: one section and one post serve both |
| "ai calling agent" × "ai voice agent" | 2 | 2 | bolna, retellai | close product twins |

Bing and DuckDuckGo shared 9.8 of 10 URLs on average, so they are one signal (about 2% of India's searches). The test that matters is Google's (N46): **two pages only when Google's page 1s share 2 firm URLs or fewer**, with directories, lists, LinkedIn and media left out of the count (Critic: SEO 8). D58 itself is unchanged; the firm-only count applies to N48's leg 1 (Reviser).

### 3.3 Where we win first (3 to 6 months, Google page 1 from Kozhikode, mobile; my judgement from Bing and Google's two nearby reads, **every line on condition that Google has indexed the page**; Critic: SEO 1, SEO 16)

| Order | Search | Why | What it needs | Where | Confidence |
|---|---|---|---|---|---|
| 1 | ai agent development company in kerala | out-of-state programmatic pages on Bing with no prices, proof or rules; Kerala firms and directories on Google's nearby reads | indexing; the title "AI Agent Development Company" (D77); FAQ 3; the screen, prices and the rules line; 3 to 5 directory listings (N49); a link from xale.in/ai-crm (G31j) | AI page | **medium if indexed and retitled; low otherwise** (top 10 about 1 in 3 by six months, the SEO critic's estimate) |
| 2 | ai chatbot development company in calicut | six small local firms and directories; no Malayalam proof, no rules line, one price list | FAQ 3's wording ("develop AI chatbots ... in Calicut"); the real screen; prices; D3's category and the Business Profile's services; Justdial and Sortlist listings | AI page | **medium on Google if indexed** (top 10 about 1 in 3; the map pack only with D3); **on Bing, nothing until Bing indexes the page** (2 URLs on 9 Oct) |
| 3 | ai development company; ai agent development company; ai chatbot development company (bare, typed in Kozhikode) | measured demand ("ai development company" 100 to 1K in Kerala); Google localises them; directories and the map pack hold page 1 | indexing; the title; D3; N49 | AI page (K181 to K183) | low to medium; read first by N46's searches 6 to 8 |
| 4 | ai chatbot development company in kerala | 4 Kerala firms of 10, one unverified | the same as row 2 | AI page | medium if indexed |
| 5 | ai voice agent kerala; malayalam ai voice agent | vendors' language pages with no deployment proof; "Malayalam" and "voice agent" must be in our headings to rank (Critic: SEO 5) | deliverable 1's H3 "AI voice agents and receptionists, in Malayalam or English"; FAQ 5 "Can an AI voice agent speak Malayalam on a phone call?"; the screen; the `ai-voice` price; TRAI and DPDP | AI page; xale.in/ai-telecaller and /best-ai-calling-crm are the same team's second URLs | medium-low |
| 6 | ai calling agent price / cost in india | seven vendors' cost guides; none prices a custom build against plans with a builder's own list | IT17's like-for-like model; dated vendor rates; the TRAI A2P timing | IT17 | top 30 possible in 3 months; top 10 about 1 in 5 by six |
| 7 | ai receptionist india / cost | receptionist products; one guide on page 1 | IT16's dated price table | IT16 | top 20 possible by six months; top 10 about 1 in 10 |
| 8 | malayalam ai chatbot | thin consumer pages; real business screens stand out | IT44's first H2 answering the free-app question | IT44 | top 10 about 1 in 3 to 1 in 2 by six months, **for readers who want a free app**; buyers near zero |
| 9 | whatsapp ai agent | Meta's own pages lead; lists and guides | C3's refresh | C3 | low |
| (no) | ai calling agent; ai receptionist (the heads) | 6 to 10 product pages with prices and demo calls | a packaged product (D82) | none | no, in 3 or 6 months |

### 3.4 Malayalam: how far the edge carries (Critic: SEO 5)

**Where it helps rankings:** only on searches that say "Malayalam", and only where our title or heading says it too. That means IT44 and the AI page's deliverable 1 and FAQ 5, which now name "Malayalam" and "voice agent" together. The screen's Malayalam is in an image, so the caption carries the question as page text, marked `lang="ml"` (§4.2.3). None of the Kerala builder searches contains "Malayalam". A search typed in Malayalam script goes to Malayalam-language pages, which we don't build (CONTENT-AUTHORING §10 bars machine-translated pages).

**Where it helps the click and the decision (every Kerala search):**
- the meta's "in Malayalam too";
- the only real, dated Malayalam AI screen in all eight Malayalam and Kerala searches: the founder's voice screen, with Xale AI answering "which employee made the most calls today?" in Malayalam;
- everyday Malayalam with English words ("calls", "employee") on that screen, which product pages only claim as "Manglish" or code-mixing;
- an office in Calicut (HiLITE Business Park), against out-of-state firms' Kerala pages and Decipher's "We do not run a Kochi office";
- a build price beside the running cost, and the TRAI, DPDP and consent line that no Kerala builder prints.

The edge is measured where it acts: the AI page's click-through on queries matching `kerala|calicut|kozhikode`, 28 days before and after push 27a, recorded in K171's note.

**Where it stops.**
1. **The product heads.** A Malayalam screen doesn't turn "ai calling agent" or "ai receptionist" into a build search; those buyers compare per-minute plans.
2. **The Gulf.** UAE pages sell Arabic, local hosting and PDPL. Malayalam helps only Kerala businesses calling Gulf-based families (xale.in: the telecaller knows "the hours a parent working in the Gulf can actually talk"). That is a use case, not a search.
3. **"malayalam ai chatbot" is consumer demand that has faded** (Rs 29; down 99% on three months). It brings readers, not buyers.
4. **The proof is one product in one vertical** (education), and it is ours (Xale AI). Third parties describe none of it: six web searches and a Play search found nothing. The voice screen may also be ruled out by G31a (register §9). So G31g's short recording on a demo or internal workspace is asked now, so the proof survives either answer (Critic: SEO 5).
5. **Malayalam is also a delivery risk.**
   - In AI4Bharat's 2023 Vistaar benchmark, the same model averaged 32.3% word errors in Malayalam against 13.6% in Hindi.
   - Malayalam text takes 1.95 times the tokens of English on OpenAI's current tokenizer (our count on FLORES-200, facts §4.2).
   - The edge holds only if every flow is tested on the client's own recordings, names and numbers, and priced on Malayalam samples.

So Malayalam carries the Kerala click, the Malayalam long tail (unmeasured, likely 10 to 100 a month each; assumption) and conversion. It does not carry national heads or the Gulf.

---

## 4. The page decision

### 4.1 One page now: `/services/ai-automation` becomes the AI agents home (D75)

**The choice.** There are three options:
- (a) a new `/services/ai-agent-development` beside the AI page;
- (b) the AI page reworked as the agents home;
- (c) both, with the queries split between them.

**Push 27 does (b). (a) is specified now (§4.3)** and opens only on five triggers; the split of §4.3 then applies.

**Why, leg by leg.** SEO-PRACTICES §2.3 asks for all four of the first four legs: a distinct intent, dedicated pages ranking for it, 3 or more real proof points, and 700 or more words that don't repeat the parent.

| Test | (a) a new agents page today | Evidence |
|---|---|---|
| Distinct intent | **unsettled** (Critic: SEO 8) | On Bing, "ai agent development company in kerala" shares 4 of 10 URLs with "ai development company in kerala" (the AI page's own question H2, K140), but 2 of the 4 are directory lists. Counting firm pages, they share 2, which is D58's two-page line. The agent search's top slots go to pages titled for AI agents. Google's page 1 is unread (N46). The product heads share 0 URLs with any builder search, so they can't be this page's intent either |
| Dedicated pages rank | passes on Bing | agency pages titled for AI agents hold the Kerala and Calicut builder searches |
| 3 real proof points | **fails: 1 of 3** | Xale AI counts once: the assistant, the telecaller and chat-built automations are modes of one product, and push 25 counts Xale's modules once on the ERP page. Skymark's receptionist waits on G27d and may never sit on a `proofGate` page as "we have in place" (IT plan §8 item 6). ReelsBuddy's tool isn't AI until G27e. No client AI build and no WhatsApp AI agent are on file (G27k) |
| 700 words not repeating the parent | passable | site §3.3: a 1,346-word draft overlaps the AI page by 1.3%, with 7 facts of its own once the voice deliverable moves |
| Demand bar (IT plan §5.13) | **fails** | no agent build wording at 100 to 1K in Kerala; "ai voice agent development" and "ai voice agent company" are 10 to 100 (round 2) |
| Indexing (scorecard) | **fails** | new money pages wait for 80% indexed; we had 34 of 118 on 4 Oct, and D67's waiver covers push 25's three pages only |
| Code | two gaps | `serviceProof()` keys notes by `href`, so three Xale notes would count as 3 subjects. A page held only by `proofGate` is in neither `validate-posts`' `GATED` list nor `LinkedText`'s `isHeldHref`, so links to it would reach a noindex page unflagged (K29) |

D75 rests on the proof, demand and indexing legs, each of which fails on its own. (b) needs none of them: no new URL (so no weekly slot, no 80% line, no tile and no stat change), and no `proofGate`. The page is already the home of Xale AI, Xale's telecaller and Skymark's receptionist (push 25). Shipping (a) noindex now would still add an 18th service to the stats, a tenth Build tile and an entry in `/services`' ItemList (every service is listed until 24b-2), all for a page held out of search.

### 4.2 `/services/ai-automation`, reworked (push 27a)

**A rewrite at about constant length.** Today's agent-related blocks are replaced, not appended. Site §4.2: 1,743 visible words today; the simulated rewrite came to 1,735, and appending would give 2,212. Revision 2's approval, dating and UAE lines add about 60 words, and the FAQ section still loses a question (§4.2.1).

| Field | Spec |
|---|---|
| URL | `/services/ai-automation` (unchanged; no redirect) |
| Title | **D77:** "AI Agent Development Company in Calicut, Kerala" (47; renders "… \| Marketlube" at 60), **if** the page's own Search Console row shows no top-20 position and fewer than 20 impressions in 28 days (push 25's retitle condition). N46's signed-in part reads that row; Cowork re-reads it within three days of the build, and the build uses that reading. If the page isn't on Google at all, the condition passes and the retitle costs nothing (Critic: SEO 1, SEO 2). Otherwise the title stays "AI Automation Company in Calicut, Kerala" (40; renders 53 with the suffix). The SEO-KEYWORDS row's title changes in the same commit (the lint's `keyword-title` check) |
| H1 | (b2) "AI agent development company in Calicut, Kerala" (47); (b1) unchanged |
| Meta | (b2, 160) "AI agent development company in Calicut, Kerala: agents for calls, WhatsApp and your data, in Malayalam too, from ₹1.5 lakh, by the team behind Xale AI. Ask us." · (b1, 159) "AI automation company in Calicut, Kerala: workflows from ₹25,000 and AI agents from ₹1.5 lakh, in Malayalam or English, by the team behind Xale AI. Let's talk." Both through `rs()` in code. The price lint reads metas: ₹25,000 and ₹1.5 lakh are `ai-workflow` and `ai-assistant` (Critic: SEO 2; proof 8 for the floor) |
| Keyword | (b2) "AI agent development company Kerala", a logged primary-keyword change (PRACTICES §10). It is also the `Service` node's `alternateName`. K50's note records the change and its date. (b1) unchanged |
| Name, nav (optional, b2 only) | "AI Agents & Automation" (22), checked in the bento and nav at 390, 768, 1280 and 1440 px. The poster word "Automated." and the tile's "Workflows." may stay |
| `short` | "AI agents and workflows that take calls, answer chats and do the routine work." |
| Capsule (`summary`) | below; "automation" kept: "an AI agent development and automation company" |
| Question H2 (`includedTitle`) | **kept:** "Which jobs can an AI development company in Kerala take off your team?" (K140's phrase; push 25's eight shapes stay intact) |
| H2 outline (the service template's order) | 1. the overview statement (the intro's hook, below) · 2. the question H2, with six deliverables as H3s · 3. "Five steps. No surprises." · 4. "Work that proves it." · 5. "Read this before you brief us." · 6. "Questions, answered." (8 questions as H3s) · 7. the closing line. No second content H2 without a template change |
| Deliverables (H3s, agents first) | 1. "AI voice agents and receptionists, in Malayalam or English" (58; Critic: SEO 5) · 2. "Malayalam assistants on your own data" (merges "AI assistants on your own data" and "Reports that answer back") · 3. "WhatsApp AI agents, with a person taking over" (replaces "WhatsApp automations, with a person taking over") · 4. "Rules drafted from plain words, logged and retried" (merges "Logs, retries and approvals" with AG-P8) · 5. "Back-office workflows" (kept) · 6. "Leads between your tools" (kept). Seven become six |
| Outcomes (stat tiles) | "Every run / logged in plain English, as Xale's automations are" (kept) · "1 workflow / proved on real work before the next one starts" (kept) · "A person / approves what AI drafts for a customer, and takes over any live AI chat or call on request" (Critic: proof 1) |
| Work that proves it | the founder's **voice screen** first (real, "our screenshot"; `RealScreen`, §4.2.3), then the Xale, ReelsBuddy and DiYES cards as today, and the "Also from our team" note for Skymark (unchanged, D66). Push 25's labelled `ai-step-approval` sample stays (one sample per page); on phones it already sits in the "More proof" fold (push 25, `2e53308`). Captions leave no doubt which image is real and which is a sample |
| Facts only this page has | Xale AI's description as xale.in gives it (AG-P1, P2, P5, P6, P8, P14, P15, P16; read on the build day). The daily-use line (AG-P20, reported by our team). Skymark's receptionist (AG-P25). The real voice screen, dated 9 October 2026, with the Malayalam question as text. TRAI's amendment of 18 September 2026 (A2P calls, from mid-November 2026 at the earliest). DPDP's consent duties from 13 May 2027. The UAE's 2024 telemarketing rules. Meta's §4.7 (last modified 23 September 2026). Xale's 26 automation actions. Our six AI prices. **Unique-facts lint:** 10 today. Re-run `site-tools/facts.mjs` on the snapshot; at least 5 are required, and about 12 to 14 are expected |
| Prices (`priceIds`) | `ai-workflow`, `ai-step`, `ai-whatsapp`, `ai-assistant`, `ai-voice` and the new `ai-voice-assistant` (D78). Each is printed on the page in ₹ and AED (push 25's `e1aeeee` test), through `rs()`, `gulf()` and `gulfNum()` |
| FAQs (8; none marked up, since each states our prices or answers a question about hiring us) | 1. "What should you ask an AI automation agency before you hire one?" (kept, K51; answer changed by proof 1) · 2. "What do AI agents and automations cost with you?" (rewritten; the new row; a UAE line, proof 6) · 3. "Do you develop AI chatbots and agents in Calicut and Kerala?" (60; Critic: SEO 3) · 4. "Do you build WhatsApp AI agents?" (new; N37; proof 8) · 5. "Can an AI voice agent speak Malayalam on a phone call?" (54; Critic: SEO 5) · 6. "How does a person stay in control?" (kept; answer rewritten, proof 1) · 7. "Who owns the automations and the data?" (kept) · 8. "Do you offer AI consulting before a build?" (push 22's, kept). Removed: "How do we start?" and "What do you need from us?" (the process and the intro carry them). Nine become eight, which also takes the FAQ section from 1.22 toward 1.1 screens at 390 |
| Schema | Unchanged in kind: `Service` (`@id …#service`, `alternateName` = the keyword), an `OfferCatalog` of the six deliverables, `offers` from the six `priceIds` (INR for India, AED for the UAE), and `BreadcrumbList`. No `FAQPage` (no informational answers), no `Product`, rating or review. The real screen is an image with a caption, not markup |
| Reading list (`reading.ts`) | picks: IT17, IT16, IT10, C6 (each shows on its day); fallbacks: CP1, C8, N3, C3 and push 25's others (Reviser: IT10 replaces IT44, which FAQ 5 links) |
| Links out | xale.in/ai-telecaller (voice deliverable; FAQ 5's "its telecaller"); the Xale AI film `?film=xale-call-audit-ai` (assistant deliverable); xale.in/ai-crm (FAQ 5's "Xale AI": its one link on our site once the CRM page links us instead); C3 (WhatsApp FAQ and deliverable); C6 and IT16 (FAQ 3; IT16 plain text until its day); N3 (cost FAQ); IT44 (FAQ 5's "in published tests", plain text until its day); `/services/erp-development`; `/services/crm-development`; `/case-studies/xale`; `/people/althameem-ali#topic-ai` |
| Links in | CRM page "AI features" (now linked, §4.4); the ERP page's AI pointer; `/pricing`'s AI section; the Kerala page; `/business-consultation`; Althameem's page (`aiProof`); the home FAQ; the Xale case study; C6, CP1, C3, C8, `dpdp-compliance-checklist`, N3, C1, C7, `ai-lead-scoring`, `whatsapp-crm-guide`, B11; IT17, IT16, IT44 and IT10 (first money link within 150 words). **Anchors vary** ("we build AI agents and automations", "our AI agents page", "AI agent and automation work"): at most 3 of the roughly 25 inbound links say "AI agent development company", well under PRACTICES §3's 30% (Critic: SEO 13) |
| Phone | 9.94 of 10.5 screens at 390 after push 25. The voice screen's phone crop (194 px at 358 px wide) and a three-to-four-line caption add about 0.36 screens to the Work section: from 0.89 to **about 1.25** (computed, not measured). That is under the audit's 1.3 and over the 1.0 that push 25's final pass reached and that MOBILE-DESIGN-PLAN §3.3's row 5 (`ServiceWork`) targets. Row 5 gets a note naming the exception and why (the page's one real screen), as push 25 noted three FAQ sections over row 7's target. The FAQ section loses one question and the hook shortens. Page total about 10.2 screens. **Fallback** if the muted pass measures Work over 1.3: the phone crop starts at y 1,250 (1,400 × 630, 161 px) (Critic: proof 22) |
| Words | about 1,790 visible words (the rewrite's 1,735, plus revision 2's lines) |

#### 4.2.1 Copy drafts

Plain English. Every Xale fact is quoted as xale.in or the register words it. Re-read xale.in/ai-crm, /ai-telecaller and /crm-automation on the build day. Every string here passed `revise-tools/claims_regex.mjs` (`claims_regex.out`: all OK).

**Capsule (b2):** "Marketlube is an AI agent development and automation company in Calicut, Kerala, and a growth partner since 2022. We build AI voice agents, WhatsApp chatbots and assistants that answer from your own data in Malayalam or English: a person approves what AI drafts for your customers, and a live agent says it is an AI and hands over to a person when asked. The proof is software our own team built: Xale AI, inside Xale CRM, answers a team's questions about its calls and reports by chat or on a live voice call that speaks Malayalam by default, as xale.in describes it." Under (b1), the first sentence keeps "an AI automation company". (Critic: SEO 2, proof 1.)

**The intro** (its first sentence is rendered as the overview H2; Critic: proof 22 for the 99-character hook):
- Paragraph 1: "Calls ring after hours, WhatsApp questions repeat all day, and the day's numbers wait for a report. Meanwhile your team copies the same lead into three apps and chases the same overdue list every morning."
- Paragraph 2: "We build the AI agents and automations that take that work off your team: voice agents that take a first call, WhatsApp agents that answer from your own records, assistants you can simply ask, and logged workflows that move enquiries, updates and back-office queues along. It's workflow automation first, with AI where it pays: rules do what rules can, AI goes in where reading, writing or answering in plain language saves real time, a person approves anything AI drafts for a customer before it goes out, and an AI that chats or talks with customers live says up front that it is one, answers only from what you approve and hands over to a person when asked." (Critic: proof 1.)
- Paragraph 3: "The proof is software our own team built and runs. Xale CRM, made by Xale Private Limited and built by the team behind Marketlube, retries and logs every automated action in plain English. ReelsBuddy, a Marketlube company, runs on an ERP we built, and the admissions page we built for DiYES International sends every enquiry to the school's CRM with the campaign it came from." Xale AI's details leave the intro for deliverables 1 and 2.

**Deliverable 1, "AI voice agents and receptionists, in Malayalam or English"** (link "an AI voice agent built into Xale CRM" → xale.in/ai-telecaller): "An AI that answers incoming calls, or takes a first call a person starts, says up front that it is an AI, writes the note and the callback, and hands the caller to a person when asked. Xale's telecaller is an AI voice agent built into Xale CRM that runs the call in Malayalam or English, as xale.in describes it: someone on the team opens it on one student and hands the phone over, "a call with that person, not a list being dialled". We have an AI receptionist in place for Skymark Education (reported by our team). TRAI's amendment of 18 September 2026 makes calls an application places A2P calls, to be declared to the telecom provider in advance once that part takes effect (60 days after Gazette publication, mid-November 2026 at the earliest), and the DPDP Act's consent duties reach call recordings from 13 May 2027, so we agree each call flow's consent, recording notice and number series with you before it goes live."
- Sources: AG-P14 word for word, AG-P15, AG-P16, AG-P25 word for word; facts §1.3 and §1.5. Never "TRAI compliant".
- **Build-day rule:** re-read the Gazette date. If it's found, print it ("from <date>"). After the declaration takes effect, the 1 Dec read changes the clause to "since <date>". (Critic: proof 5.)

**Deliverable 2, "Malayalam assistants on your own data"** (link "watch Xale AI answer by voice" → the film, as today): "Ask your own records in plain words, by voice or chat, and get the number, the list or the chart, with the filters it used shown so any figure can be checked. Xale AI does this inside Xale CRM: on a live voice call it speaks Malayalam by default, with English a click away, and it answers lead and follow-up questions only from what the person asking may see, as xale.in describes it. Xale's customers use it every day, by text or by voice (reported by our team): watch Xale AI answer by voice (a film on demo data)."
- Sources: AG-P1, AG-P2, AG-P5 (its qualifier kept), AG-P6, AG-P20; AG-P30 for "(a film on demo data)" (Critic: proof 25).
- No count, no "all", no customer names.

**Deliverable 3, "WhatsApp AI agents, with a person taking over"** (link "our guide to what Meta allows" → C3): "Replies, updates and reminders on the official WhatsApp Business API, from a menu chatbot with approved answers, which uses no AI, to an AI agent that answers from your own records. The agent says it is an AI, answers only from the records and answers you approve, and hands the chat to a person in a shared inbox when asked or when it isn't sure. Meta's terms allow a business's own assistant and bar AI providers whose chatbot is the product itself (section 4.7, last modified 23 September 2026), as our guide to what Meta allows explains. When a counsellor marks an offer letter received, Xale messages the student on WhatsApp and email by itself: a rule, not AI."
- Sources: facts §3.1. AG-X10 is respected: no Xale WhatsApp AI claim. (Critic: proof 1, proof 8.)

**Deliverable 4, "Rules drafted from plain words, logged and retried":** "Describe a rule in plain English or Malayalam and Xale AI drafts it in the automation builder for a person to check and save, as xale.in describes it. Every automated action is logged in plain English and retried when it fails, as Xale's 26 automation actions are, and a person approves any rule or message AI drafts before it runs or is sent." (AG-P8; Critic: proof 1.)

Deliverables 5 and 6 keep push 25's copy word for word.

**FAQ 1, "What should you ask an AI automation agency before you hire one?"** (kept; the answer changes): "Ask to see a workflow running with its logs, not a demo; who approves what the AI drafts for your customers, and when a live AI agent hands over to a person; whose name the WhatsApp Business account, the CRM and the other tools are in; whether Malayalam is tested on your own messages and calls; and whether one workflow is piloted on real work before the rest are built. Our answers: every run is logged in plain English, a person approves anything AI drafts for a customer and a live AI agent hands over to a person when asked, what we build runs in accounts in your company's name, every Malayalam workflow is tested on your own messages and calls, and one workflow goes live first." (Critic: proof 1.)

**FAQ 2, "What do AI agents and automations cost with you?"** (link "Our cost guide" → N3; no markup): "Whether a step needs AI at all sets the price: rules are cheap, and each AI step, voice flow or data source adds testing on your own messages and calls. A logged workflow starts from ₹25,000, a workflow with an AI step and an approval screen from ₹50,000, a WhatsApp chatbot with menus and approved answers from ₹50,000, an assistant that answers from your own data, on WhatsApp or the web, from ₹1.5 lakh, an AI voice agent or receptionist, one call flow in English or Malayalam, from ₹2 lakh plus a 30-day pilot on real calls, and an assistant that answers by chat and by live voice in your web app, in English or Malayalam, from ₹2.5 lakh. In the UAE: AED 1,500, 2,500, 4,000, 8,000, 10,000 and 13,000; voice agents that make marketing calls there follow the UAE's 2024 telemarketing rules (9 am to 6 pm, a question before any marketing, a recording notice), and we set each call flow up that way. [TAX] Messages, call minutes and model usage are billed at cost, in your accounts. Our cost guide compares other sellers' published prices."
- Every figure goes through `rs()`, `gulf()` and `gulfNum()`; `[TAX]` is push 25's `TAX` constant.
- Critic: proof 6 (the UAE line, facts §2.1), proof 8 (the menu bot), proof 10 (live voice in your web app).

**FAQ 3, "Do you develop AI chatbots and agents in Calicut and Kerala?"** (links, in `FAQ.links`: "our guide to AI agents for business" → C6; "an AI receptionist for incoming calls" → IT16, plain text until its day, §5.7): "Yes. From our office in Calicut we develop AI chatbots and agents for businesses across Kerala: an assistant that answers from your own data, or a voice agent that takes a first call and hands over to a person, as Xale AI does; an AI receptionist for incoming calls; WhatsApp chatbots and AI agents on the official API; or rules drafted from plain words for a person to save. Most businesses get more from reliable rules first, and our guide to AI agents for business explains when an agent is worth it."
- Critic: SEO 3 (the question names Calicut and "develop AI chatbots").
- proof.md Appendix B's safer order is kept: "as Xale AI does" never touches the receptionist.

**FAQ 4, "Do you build WhatsApp AI agents?"** (N37; link "our guide to WhatsApp AI chatbots" → C3; no markup): "Yes, for answering your own customers. Meta's terms for the WhatsApp Business Platform allow a business's own assistant and bar AI providers whose chatbot is the product itself (section 4.7, last modified 23 September 2026). We build on the official API with a hand-over to a person: a menu chatbot with approved answers from ₹50,000 (AED 4,000), which uses no AI, or an AI agent that answers from your own records, such as stock, bookings or an application's status, from ₹1.5 lakh (AED 8,000). The agent says it is an AI and hands the chat to a person when asked. Meta's own Business Agent, which Meta prices at about 4 to 5 US cents a message, is worth comparing first, and our guide to WhatsApp AI chatbots sets the two side by side. [TAX]"
- Sources: facts §3.1; Meta's figure as Meta states it, re-read on the build day.
- Critic: proof 8, proof 21.

**FAQ 5, "Can an AI voice agent speak Malayalam on a phone call?"**
- Links: "Xale AI" → xale.in/ai-crm; "its telecaller" → xale.in/ai-telecaller; "in published tests" → IT44 (plain text until its day). `FAQ.links`, rendered by `MultiLinkedText`.
- Answer: "Yes, and it has to be tested on your own calls. Xale AI, which our team built, speaks Malayalam by default on a voice call, with English a click away, and its telecaller speaks the way a Kozhikode telecaller does, with the English words Kerala callers use, in a Malabar or a standard register, as xale.in describes Xale AI and its telecaller. Malayalam speech recognition has made more mistakes than Hindi in published tests, so we test every call flow on your own recordings, names and numbers before it goes live."
- Sources: AG-P2, AG-P17.
- Critic: SEO 5 (the question says "voice agent"); SEO 16 (the Vistaar figure moves to IT44, its home); proof 25 (no "still").

**FAQ 6, "How does a person stay in control?"** (kept; the answer is the one rule, written once): "Rules run on their own and every run is logged in plain English, so anyone can see what ran and why. Anything AI drafts for a customer to be sent later, an email, a message or a status change, waits for a person to approve it. An AI that chats or talks with customers live, on WhatsApp or on a call like Xale's telecaller, says up front that it is an AI, answers only from the records and answers you approve, logs every conversation and hands over to a person when asked, and an assistant answers only from data the person asking is allowed to see."
- This is AG-P28, revised (Critic: proof 1). `proof.md`'s AG-P28 row gets this wording in the docs commit.

FAQs 7 and 8 keep push 25's copy word for word.

#### 4.2.2 The new price row (D78)

| id | service | name | scope | ₹ | AED = QAR = SAR | unit | timeline | detail |
|---|---|---|---|---|---|---|---|---|
| `ai-voice-assistant` | ai-automation | Assistant by chat and live voice (32) | an assistant that answers from your own data by chat and by live voice in your web app or CRM, in one language (English or Malayalam); phone calls are the voice agent's scope | 2,50,000 | 13,000 | once | 6 to 8 weeks | Chat and in-app voice, in one language (38) |

(Critic: proof 10: the founder's proof is a live voice call inside the web CRM, and the costing has no telephony. The detail line fits push 25's "about 40" so it holds one line at 390 px.)

**Arithmetic, by the price list's own rules (IT plan §15.1):**
- The smallest scope we'd sell is 2.5 person-months, at ₹1 lakh a person-month: ₹2.5 lakh. That is the ₹1.5 lakh assistant plus about a person-month of speech-to-text, text-to-speech, interruption handling and Malayalam testing (assumption).
- Gulf software price = India × 1.3 = ₹3,25,000 ÷ ₹26.3477 a dirham (FBIL, 8 Oct 2026, the list's rate) = AED 12,335. The list rounds up to the next thousand above AED 5,000, so it prints **AED 13,000**. Precedents: the internal tool and the ERP module, ₹2 lakh, give 9,868 and print 10,000; the web app, ₹4 lakh, gives 19,736 and prints 20,000.
- The Gulf floor for a voice-capable assistant wasn't read, so × 1.3 binds (assumption). For scale, Codingclave's UAE WhatsApp chatbot guide (29 Sep 2026) puts a bot with AI answers at AED 8,000 to 18,000 (`pricing.md` §3.7). (Critic: proof 27: the ₹1.5 lakh assistant's AED 8,000 is the Gulf floor, not × 1.3.)
- Placed after `ai-voice` (ascending). Usage (call minutes, model and speech) is at cost, as `AT_COST` says.

**Touches, in one commit** (Critic: proof 2, 3):
1. `src/content/prices.ts`: the `PriceId` union, a `row()` after `ai-voice`, and the list comment ("22 'from' prices"; it says 21 today).
2. `src/lib/offers.ts`: `PRICE_SECTION["ai-voice-assistant"] = "ai-automation"`.
3. `src/app/pricing/page.tsx`: the AI section's `ids` becomes `["ai-workflow", "ai-step", "ai-whatsapp", "ai-assistant", "ai-voice", "ai-voice-assistant"]`. It is a fixed list, **not automatic by service**; without this edit the row would be offered in `/pricing`'s JSON-LD (`pricingJsonLd` offers every row) and missing from its table.
4. `scripts/it-services.test.mjs`:
   - lines 60 and 61 ("the plan's 21 prices", `P.prices.length, 21`) and lines 372 and 379 ("all 21 prices", `21 * 4`) become 22;
   - the row joins the `PLAN` table;
   - lines 461 and 462 use "from ₹2.5 lakh" as a seller's price that must fail. That becomes `| X | from ₹7.5 lakh |` and `["₹7.5 lakh"]`: 7,50,000 is no price, pack or add-on sum (page add-ons stop at ₹3,60,000, user add-ons at ₹44,000).
5. The lint (§7.1, new check 3): `/pricing` fails when any `prices.ts` row's `name` is missing from its main text.
6. The AI page's `priceIds` and FAQ 2.
7. `PRICE_ALLOW`: a comment wherever a quoted market figure equals ₹2,50,000 or AED 13,000 by chance, as push 25 did for AED 2,500 and ₹1.2 lakh.

`LEAD_PRICE` stays `ai-workflow`. The row is reviewed with the rest on 9 Jan 2027.

**If D78 is "no":** no row. The `ai-assistant` row gets the detail line "By chat; a voice channel is scoped in your quote", and FAQ 2 drops its last price clause and the AED 13,000.

#### 4.2.3 The real screens (founder's screenshots; `proof.md` §5; register rows first)

**Masking** (Critic: proof 14):
1. **Mask the original first, in absolute pixels:** the name at x 1,778 to 1,954 and the count at x 2,058 to 2,154, both y 1,488 to 1,564. These are the proof stage's boxes plus its crop offset of 6 and 350. Viewed on the original for this revision: the boxes cover the name and the count with margin.
2. **Use a solid fill, not a blur.** Fill each box with the median colour of the 12-px band just above it. The boxes are wider than the text, so the mask doesn't show its length.
3. **Cut every crop, desktop and phone, from that masked master.** `scripts/real-screens/crop-xale-ai.mjs` (sharp) reads the git-ignored originals and writes no unmasked file. It asserts that each output's masked area is one colour.
4. **The founder approves** the phone preview before the build (`revise-tools/masks/phone-crop-C-716.png` is this revision's preview, masked).

| File (new, outside `/samples/`) | Home | Crop (on the masked master) | Caption (visible) | Alt |
|---|---|---|---|---|
| `public/case-studies/xale/screens/xale-ai-voice-malayalam-2026-10-09.webp` | **this page**, first in "Work that proves it." (from `sm` up) | x 6, y 350, 3,348 × 1,575, saved 2,048 px wide (the largest variant), WebP under 200 KB | "Xale AI answering in Malayalam on a live voice call, in Xale CRM (our screenshot, 9 October 2026): "ഇന്ന് ഏറ്റവും കൂടുതൽ കോൾസ് ചെയ്ത എംപ്ലോയി ആരാണ്?" (Which employee made the most calls today?). The name and the call count in its answer are masked." The Malayalam is page text, marked `lang="ml"`, checked by G31i's native reader; the answer stays out because it holds the name and count (Critic: SEO 5) | "Screenshot of Xale AI's live voice screen in Malayalam: the question "which employee made the most calls today?" and the spoken answer, with the name and the call count masked." |
| `public/case-studies/xale/screens/xale-ai-voice-malayalam-2026-10-09-phone.webp` | the same figure below `sm` (a `<picture>` source through Next's `getImageProps`), and **IT44** at every width (posts render at 680 px, where the full crop's Malayalam would be about 10 px) | x 980, y 1,120, 1,400 × 760: the orb's edge, the "listening" line, the question, the masked answer and the call buttons. At 358 px wide it is 194 px tall, and the answer reads at about 13 CSS px (previewed). Fallback: y 1,250, 1,400 × 630 | the same | the same |
| `public/case-studies/xale/screens/xale-ai-panel-2026-10-09.webp` | **the Xale case study**: a new chapter "Xale AI" after "Where leads come from" (§4.4). Portrait, about 0.85 screens at 390, so not on this page | x 138, y 24, 786 × 1,576; nothing to mask (the "Pre Visa 530" strip is cropped off; checked on a preview) | "The Xale AI panel inside Xale CRM (our screenshot, 9 October 2026): a Malayalam button, Voice and Telecaller modes, and suggested questions for analytics, automations and learning the CRM." The model picker stays in the image but not in the caption until G31b (Critic: proof 26) | "Screenshot of the Xale AI panel in Xale CRM: a Malayalam button, Voice and Telecaller buttons, and suggested questions such as "How many leads today?" and "Create an automation: assign every new lead to counsellors equally"." |

**Rules:**
- **Never a sample:** never captioned or stored as one, never under `public/samples/`, never through `SampleScreen.tsx`.
- **Never whose:** no page says whose workspace it is (G31a), and the count stays masked unless G31a says the workspace is a demo or our own.
- **Translations:** checked by a native reader (G31i).
- **Files:** WebP with `next/image`; the git-ignored originals stay in `source-media/xale-ai/`.
- **Fonts:** no Malayalam web font is loaded for one line. System fonts render it on iOS, Android, macOS and Windows (assumption; the muted Chromium pass checks only Chromium).

**Register, before the deploy** (Critic: proof 14, 18):
- **CONSENT-REGISTER §2:** a new row, "Xale AI screenshots, 9 Oct 2026: the voice screen (desktop and phone crops) and the panel; staff name and call count masked on the original, client dashboard cropped; label 'our screenshot'; pages /services/ai-automation, /case-studies/xale, IT44".
- **§2's Xale AI row:** reword its Android clause to "the Android app: never 'in daily use by Xale's customers' (no source says so; the founder's 9 Oct answer covers Xale AI only)". Then add AG-P20 word for word, with its pages (the AI page, the Xale case study, IT44) and its never-list (no count, share, "all" or names).
- **§4:** a note on the masked staff name.
- **§9, now:** "Xale AI screenshots of 9 Oct 2026: possibly a client's workspace (the panel's left edge showed a client's dashboard; G31a open). No figure or name is shown, and nothing on the page says whose."

### 4.3 `/services/ai-agent-development`: specified now, opened only on its triggers (N48)

**It opens only when all five hold** (read on 1 Dec and monthly after):
1. **Intent** (Critic: SEO 8): Google's page 1 for "ai agent development company in kerala" shares **2 firm URLs or fewer** with each of "ai automation company in kerala" and "ai development company in kerala". Directories, lists, LinkedIn and media are left out of the count. The read is signed out, or signed in with personal results off, and the method is recorded (N46).
2. **Demand:** round 3 puts a build wording at **100 to 1K in India** with Kerala searches (H1).
3. **Proof:** **3 distinct subjects** under the fixed subject key: Xale AI, plus two of G27d (a separate receptionist build Skymark is happy to see named), G27e (a model drafts ReelsBuddy's documents) and G27k (a client AI build we may name).
4. **Indexing:** 80% of known URLs indexed, or a founder waiver like D67.
5. **Code:** the subject key in `serviceProof()`, and `GATED` plus `isHeldHref` covering a page held by its proof count (K29).

| Field | Spec (measured) |
|---|---|
| Title | "AI Agent Development Company in Calicut, Kerala" (47; renders 60). If D77 gave the AI page this title, the agents page takes it at the opening, and the AI page returns to "AI Automation Company in Calicut, Kerala" (with its b1 meta and H1) in the opening commit (Critic: SEO 2) |
| H1 | "AI agent development company in Calicut, Kerala" (47) |
| Meta (159) | "AI agent development company in Calicut, Kerala: voice agents, WhatsApp chatbots and Malayalam assistants on your data, by the team behind Xale AI. Talk to us." |
| Question H2 | "Which calls and chats can an AI agent take before a person does?" (64), a shape no sibling uses |
| Outline | 1. problem line · 2. question H2 (voice agents and receptionists; Malayalam assistants on your data; WhatsApp AI agents; agents that act once a person confirms, AG-P9) · 3. "Five steps", with the 30-day pilot · 4. Work that proves it (the voice screen moved from the AI page; the Xale card; the three subjects' notes) · 5. Read this (IT17, IT16, IT44, C3) · 6. FAQs · 7. closing |
| Facts only it has | the TRAI A2P line (18 September 2026); Meta's §4.7 (23 September 2026); the voice-assistant price; the real screen's date; Rust if G31c allows it; the two new subjects. About 1,200 to 1,400 words, under 20% overlap with every sibling |
| Prices | `ai-voice`, `ai-voice-assistant`, `ai-assistant` and `ai-whatsapp` change `service` to the new slug (site §3.4 option 2). The AI page keeps `ai-workflow` and `ai-step` and names the others in one sentence |
| Schema | `Service` with its `OfferCatalog` and `offers`; `FAQPage` only if two informational answers exist (for example the rules FAQ); `BreadcrumbList` |
| Gate | `proofGate: true` and, while held, `indexable: false`; `EXPECTED_PROOF` at its count; `IT_SERVICE_SLUGS` += the slug (or the overlap and unique-facts lints never read it) |
| At the opening | The AI page's voice deliverable, its WhatsApp and Malayalam FAQs and the voice screen move here, and the AI page keeps one pointer sentence for each. **Skymark's sentence and proof note stay on the AI page until G27d is answered; the moved deliverable names no client** (Critic: proof 19). Every inbound link listed in §4.2 that is about agents is re-pointed in the opening commit, never before |

**The split of queries if both pages exist:**

| Query family | Owner |
|---|---|
| ai agent development company (in kerala), custom ai agent development, ai agent development services, ai agents company | the agents page |
| ai chatbot development company (in kerala, in calicut), whatsapp ai agent (FAQ) | the agents page |
| ai voice agent development, malayalam ai voice agent, ai voice agent kerala, the receptionist deliverable's words | the agents page (IT16 keeps its long tail, "ai receptionist india"; IT17 keeps "ai calling agent cost in india") |
| ai automation company kerala (K50), ai automation agency (K51), ai workflow automation services, whatsapp automation services, ai development company in kerala (K140), ai consulting | `/services/ai-automation` |

### 4.4 What changes on the other pages (push 27a; line numbers from the live branch, `redesign/midnight` at push 25's merge)

| Page | Change | Why |
|---|---|---|
| `/services/crm-development`, "AI features" (`services.ts` 903) | Body, exact: "Assistants that answer questions from your own CRM data by voice or chat, with anything AI drafts for a customer approved by a person. Xale AI does this in Malayalam or English, as xale.in describes it, and our AI agents page shows it working, with the voice agents and the AI receptionist we have in place for Skymark Education (reported by our team)." Link: `{ text: "our AI agents page", href: "/services/ai-automation" }`, replacing the xale.in/ai-crm link (FAQ 5 on the AI page now links xale.in/ai-crm). Under (b1) the same sentence, with "our AI automation page" as the link text | One home per proof: the Malayalam assistant is described on the AI page. D66's label is kept. `Step` carries one link, so it is the AI page's (Critic: proof 9, SEO 13, proof 1) |
| `/services/erp-development`, "AI on your ERP data" (1195 to 1197) | (b2) "... Voice agents and AI receptionists that take a first call are part of our AI agent and automation work.", with link text "AI agent and automation work" in the same edit (the build fails if the body stops containing the link text); (b1) none | wording follows the title (Critic: proof 9) |
| `/services/custom-software-development` | **none** | push 26 edits this entry |
| `/case-studies/xale` | A new chapter after "Where leads come from":<br>• eyebrow "Xale AI"; title "Ask the CRM in Malayalam or English."<br>• body: "Xale AI, the assistant inside Xale CRM, answers by chat or on a live voice call, as xale.in describes it: on a voice call it speaks Malayalam by default, with English a click away, it runs reports, and it drafts automation rules from plain words for a person to save. It is on every Xale plan, switched on by a workspace's admin (xale.in, read <build day>). Xale's customers use Xale AI every day, by text or by voice (reported by our team)."<br>• image: the panel screen with `realScreen: true` (§7.2).<br>Optional: "more than 40 things Xale AI can look up, run or draft (Xale's own figure)" (AG-P13), only with a register row first.<br>Muted pass: the study stays within 11 screens at 390. If not, the panel's phone crop is its top 900 px (header, buttons and the analytics prompts) | the panel's home (AG-P1, P2, P7, P8, P20) |
| `/case-studies/skymark-education` | none (G27d) | D66 |
| `/pricing` (`page.tsx` 169 to 185) | • H2 "What are our AI agent and automation prices?" (44). If the muted pass measures the section over 1.3 screens at 390, today's "What are our AI automation prices?" (34) stays.<br>• `ids` += `ai-voice-assistant` (§4.2.2).<br>• caption "Starting prices for AI agents and automation, before tax".<br>• proof line (141, near today's 130): "Xale AI and its telecaller, as xale.in describes them, and the AI receptionist we have in place for Skymark Education (reported by our team).", link text "Xale AI and its telecaller" → `/services/ai-automation`.<br>• guide line: "What AI automation and AI calling agents cost elsewhere is in our cost guide and our calling agent guide.", links "our cost guide" → N3 and "our calling agent guide" → IT17 (plain until its day) | the price list's AI section; it measured 925 px (1.10 screens) at 390, and a sixth row adds an estimated 120 to 170 px (Critic: proof 2, proof 22) |
| Home FAQ (`company.ts` 58) | "… custom CRMs, software, and AI agents and automation." (optional) | |
| Nav, bento, footer, llms.txt | automatic from `name` and `short` (b2's nav name optional; layout checked) | |
| `/digital-marketing-agency-kerala`, `/business-consultation`, `/people/althameem-ali` | none (`aiProof` keeps the AI page link) | |
| Blog category "crm-and-automation" | none | |
| `/web-design-company-calicut` and `/services/web-development` (N37) | the three Calicut wordings, once each ("web designers in calicut", "website designing company in calicut", "website designers in kerala"; 100 to 1K each) | N37, not T21; listed for the clash table |
| `docs/prompts/cowork-indexing-queue-2026-10.md` (docs) | a "Push 27a" release-day line: `/services/ai-automation`, `/pricing`, `/case-studies/xale`, `/services/crm-development`, `/services/erp-development`, `/blog/whatsapp-ai-chatbot-business` | indexing is requested again after the retitle and rewrite (Critic: SEO 1) |

### 4.5 Measured strings (`revise-tools/measure-r2.out`, by `plan-tools/measure.py`; the site's rule: " | Marketlube" only while the whole title stays at 60 or fewer)

```
T AI page title, kept (b1): 40 chars; renders as 'AI Automation Company in Calicut, Kerala | Marketlube' (53)
T AI page title, retitled (b2, D77): 47 chars; renders as 'AI Agent Development Company in Calicut, Kerala | Marketlube' (60)
H AI page H1 (b2): 47
M AI page meta (b2): 160
M AI page meta (b1): 159
H question H2 (kept): 70
H overview hook (H2): 99
H deliverable 1: 58 · deliverable 2: 37 · deliverable 3: 45 · deliverable 4: 50
H FAQ 2: 48 · FAQ 3: 60 · FAQ 4: 32 · FAQ 5: 54
H /pricing AI H2: 44 (fallback, today's: 34) · /pricing AI proof line: 141
H nav name (b2, optional): 22 · price row name: 32 · price row detail: 38
T agents page title (a), only at its opening: 47 chars; renders 60 · meta (a): 159 · question H2 (a): 64
T IT17: 51 chars; renders as 'AI Calling Agent Cost in India: Build or Subscribe?' (51) · M IT17: 159
H IT17 H2s: 55, 36, 43, 45, 49, 47
T IT16: 48 chars; renders as 'AI Receptionist in India: What It Does and Costs' (48) · M IT16: 153
H IT16 H2s: 52, 35, 43, 52, 49 · IT16 FAQ (A2P): 44
T IT10: 44 chars; renders as 'AI Automation Examples From Systems We Built | Marketlube' (57) · M IT10: 156
H IT10 H2s: 54, 53, 41, 35
T IT44: 43 chars; renders as 'Malayalam AI Chatbot for Your Business Data | Marketlube' (56) · M IT44: 153
H IT44 H2s: 64, 59, 53, 49
T C3, unchanged: 51 chars · H C3 H2 renamed: 47
ALL OK (no em dash, spaced en dash, "best", "top", "#1" or "studio")
```

---

## 5. Posts

Every post follows CONTENT-AUTHORING:
- one intent;
- a `> **Quick answer:**` block;
- a disclosure line, with AG-P0 wherever Xale is named (Critic: proof 25);
- the first money link (`/services/ai-automation`) within 150 words;
- one first-party element;
- every outside figure linked and dated;
- FAQ markup only on informational answers (the FAQ section holds those only);
- 1,500 to 2,500 words; category "crm-and-automation"; byline Althameem Ali (he supplies the AI facts; posts publish under his standing decision of 4 Oct).

**Posts that read laws or price named vendors (IT17, IT16)** also carry (Critic: proof 7):
- the line "This is our reading of ... published texts, checked on <day>, not legal advice";
- a method box: each vendor's own pricing page, read on <day>, before GST, listed alphabetically, nobody paid to appear, re-checked each quarter;
- in the brief, the accuracy and legal checker. That is the release's proof reviewer, an agent pass that re-opens every vendor and legal fact on the day, unless the founder names a person;
- legal FAQ answers that open "In our reading" and end "Check with your telecom provider and a lawyer before launch."

**Posts that print our prices:**
- join `PRICE_POSTS`;
- put "before GST" (and "before VAT" beside dirhams) on every line that prints our price, each pinned in `POST_TAX_LINES`;
- give each vendor "from" figure a `PRICE_ALLOW` entry, or word it without "from" (Critic: proof 21).

Vendor names appear only with public, dated facts and an accuracy check before the day (PRACTICES §2.5).

### 5.0 One home per sub-topic (Critic: SEO 4)

Ten AI posts and the AI page would otherwise answer the same few questions: Malayalam accuracy, India's rules for AI calls, cost, pilots and the Xale AI walk-through. Each sub-topic gets one home H2. Everywhere else it gets one sentence and a link.

| Sub-topic | Home (an H2) | Elsewhere (one sentence and a link) |
|---|---|---|
| What an agent is; what to automate first; rules before agents | C6 | CP1; IT10 (its "what counts" H2 frames the examples and links C6); AI page FAQ 3 |
| Xale AI step by step | CP1 | IT44 (the screen and one paragraph); IT10 (one row per example); AI page deliverable 2 |
| Malayalam accuracy, code-mixing, token cost (Vistaar; our FLORES-200 count) | IT44 | C1's Malayalam H2 links IT44 on its day (`updated`, changelog); IT16; IT17 (cost only); AI page FAQ 5; C3's and CP1's Malayalam FAQs |
| Voice-agent cost per minute; build or subscribe | IT17 | IT16 (receptionist plans only); N3; C6 |
| Automation and chatbot build cost; "ai agent development cost" | N3 | C6; AI page FAQ 2; IT44 (one price line) |
| India's rules for AI calls (TRAI A2P, recordings under DPDP) | IT17 | IT16 keeps only the incoming-call point; C6's and C3's rules sections link IT17; AI page deliverable 1 (one dated sentence) |
| Piloting a call flow | IT17 | C6 keeps its general 30-day plan; IT16 one sentence |
| WhatsApp AI (Meta's §4.7, costs) | C3 | AI page FAQ 4 and deliverable 3; IT44 one sentence |
| Examples of AI automation | IT10 | C6; CP1 |
| AI receptionists (incoming calls, plans, hand-over) | IT16 | AI page deliverable 1 and FAQ 3; IT17 one sentence |

**The same check, in code:** `AI_POST_FAMILY` in `scripts/seo-lint.mjs`, beside push 25's `IT_POST_FAMILY`.
- **Members:** C1 `ai-in-crm`, C3 `whatsapp-ai-chatbot-business`, C6 `ai-agents-for-business`, C8 `llm-integration-guide`, N3 `ai-automation-cost-india`, CP1 `how-to-use-ai-in-business-operations`, IT10, IT16, IT17 and IT44, scheduled posts included.
- **Checks:** push 25's h2-family check (fail above 2 alike H2s) and the 8-word overlap check (20%).
- **Today:** revision 2's H2s share no alike H2 with any member (`revise-tools/h2family_r2.out`; revision 1 had one pair, C6's "A 30-day pilot plan" against IT17's pilot H2). The live six overlap at most 1.4% (`ai_family_overlap.out`).
- **Its limit:** the overlap check catches copied xale.in sentences, but the table above is what catches repeated sub-topics, in review.

### 5.1 The list

| ID | Slug | Title (measured) | Primary keyword (range) | Owns | Date (likely case, §5.8) | Gate |
|---|---|---|---|---|---|---|
| **IT17** | `ai-calling-agent-cost-india` | AI Calling Agent Cost in India: Build or Subscribe? (51) | "ai calling agent cost in india" (not measured; Google suggests "ai calling agent price in india" and "ai calling agent cost"; round 3 H3). The head "ai calling agent" (1K to 10K India, Rs 401) is watched for its long tail | the long tail of "ai calling agent" (D76) | **Thu 12 Nov 2026 if push 27a is live by Wed 11 Nov; otherwise the Monday re-slot sets it** (Critic: proof 24) | vendor pages, TRAI and the Gazette date re-read on the day |
| **IT16** | `ai-receptionist-india` | AI Receptionist in India: What It Does and Costs (48) | **"ai receptionist india"** (Google's suggestion; round 3 H4). The head "ai receptionist" (1K to 10K India, up 900% year on year) is watched (K178); "ai phone answering service" (10 to 100, Rs 1,019) is secondary | the long tail of "ai receptionist" (D76; Critic: SEO 9) | **Thu 19 Nov 2026** (Critic: SEO 11, option (a)) | D81 (no client named until G27d) |
| **IT10** (moved, D80) | `ai-automation-examples` | AI Automation Examples From Systems We Built (44; renders 57) | "ai automation examples" (100 to 1K India; Rs 110; up 900% year on year) | L-AUTO's examples searches | **Tue 1 Dec 2026** | D81 |
| **IT44** | `malayalam-ai-chatbot` | Malayalam AI Chatbot for Your Business Data (43; renders 56) | **"malayalam ai chatbot for business"** (not measured; round 3 H5). The head "malayalam ai chatbot" (100 to 1K on the year, latest band likely 10 to 100; Rs 29) is watched (K179) | LANG-ML; the Malayalam proof's long form (Critic: SEO 10) | **Tue 8 Dec 2026**, or "unscheduled" (H5) | G31c (Rust line), G31i (the Malayalam caption) |
| C3 refresh (no new URL) | `whatsapp-ai-chatbot-business` | unchanged: WhatsApp AI Chatbots for Business: What Meta Allows (51) | adds "whatsapp ai agent" (100 to 1K India; Rs 135; already its secondary "whatsapp ai agent for business") | P-WA | with push 27a | none |

**No WhatsApp AI agent post.** Meta's policy allows the use case (facts §3.1):
- §4.7 of the Meta Terms for WhatsApp Business Platform (last modified 23 Sep 2026) bars AI providers whose AI is the "primary (rather than incidental or ancillary) functionality", while "you may retain an AI Provider as your Solution Provider";
- Meta's own pricing page says service messages "can be powered by a person ... or by a 3rd-party AI solution".

But C3 (live since 7 Oct, about 3,000 words) already answers what a business's own WhatsApp AI assistant may do, Meta's own agent, the 1 October costs and the hand-off. A second post would split one intent across two URLs. C3 takes the wording; the AI page's FAQ (N37) takes the hiring question.

### 5.2 IT17 `ai-calling-agent-cost-india`

- **Meta (159; Critic: SEO 7):** "AI calling agent cost in India: per-minute plans against a custom build from ₹2 lakh, with the break-even worked out by the team behind Xale AI. Compare first." Revision 1's "in 2026" would date the snippet on 1 January, and its "the team that built Xale AI's Malayalam voice" read as if we built the speech technology.
- **Disclosure** (first paragraph; Critic: proof 25): "We build AI voice agents, so we compete with the platforms priced here, and the team behind Marketlube built Xale AI, whose telecaller this post uses as an example; Xale CRM is made by Xale Private Limited."
- **Legal line** (Critic: proof 7): "This is our reading of TRAI's and MeitY's published texts, checked on <day>, not legal advice."
- **Method box** (Critic: proof 7): "How we priced this: each platform's own pricing page, read on <day>, before GST, listed alphabetically; dollar prices at the RBI reference rate of <day>; telephony added where a page leaves it out (marked); nobody paid to appear; re-checked each quarter. Accuracy and legal check: <the release's proof reviewer>."
- **Quick answer (draft; Critic: proof 13, proof 21):** "Most AI calling platforms in India publish ₹2 to ₹6 a minute (their pages, read on <day>). A custom build costs from ₹2 lakh before GST, then about ₹1.85 to ₹2.46 a minute in model, speech and phone-line usage (our arithmetic, before hosting and support). Against ₹4 to ₹6 plans with a phone line, a build pays only above roughly 4,400 to 9,600 minutes a month; against ₹2 to ₹3 plans, only from about 12,000 minutes a month, and on some routes never. Build when you need what a platform doesn't give you: your Malayalam register, your CRM's data, your own telephony and your own records."
- **H2s (Critic: SEO 4):**
  1. "What does an AI calling agent cost per minute in India?" (55)
  2. "What does it cost to build your own?" (36)
  3. "Build or subscribe: when does each one pay?" (43)
  4. "What do India's new rules on AI calls change?" (45; round 3's H12 may reword it)
  5. "Does Malayalam change what a calling agent costs?" (49; accuracy itself is IT44's, linked)
  6. "How do you pilot a calling agent on real calls?" (47; C6 keeps its general 30-day plan)
  7. FAQ · next steps
- **First-party element: our build-or-subscribe model, like for like** (`revise-tools/breakeven_r2.py` and `.out`; Critic: proof 13).
  - **The build's fixed cost:** our care plan from ₹10,000 a month, plus the ₹2 lakh build repaid over 24 months (assumption) = ₹18,333 a month.
  - **The build's running cost** (facts §5.4 A): ₹5,548 to ₹7,383 a month at 3,000 minutes. That includes Plivo telephony (₹0.38 a minute), one number and the A2P charge, so it is about ₹1.85 to ₹2.46 a minute in model, speech and phone-line usage, before hosting and support.
  - **Every plan is compared with a phone line:**
    - Ringg AI's ₹6 a connected minute includes telephony.
    - Bolna's ₹5.52 is confirmed on the day; if it leaves the line out, Plivo's ₹0.38 is added.
    - A ₹4 plan (Edesy Ultra) gets Plivo's ₹0.38 (our assumption, marked). Edesy's own pay-as-you-go telephony, $0.07 a minute, would make it ₹10.76.
  - **Break-even, minutes a month (native-voice route to separate-parts route):**
    - Ringg AI: 4,417 to 5,180.
    - Bolna: 4,995 to 5,993 if its rate includes the line; 4,526 to 5,331 if not.
    - A ₹4 plan with a line: 7,244 to 9,554 (2,057 to 2,208 at Edesy's own telephony rate).
    - ₹3 plans: 11,977 to 34,014.
    - A ₹2 plan: about 1.2 lakh minutes on the native-voice route if its rate includes the line, about 34,500 if not; never on the separate-parts route.
  - **At 3,000 minutes** (1,000 three-minute calls), the platforms cost ₹13,140 to ₹18,499 a month with a phone line, and the build ₹23,881 to ₹25,716 with care and repayment. **Subscribing is cheaper at that size**, and the post says so.
  - **After repayment,** the break-even against ₹4 to ₹6 plans with a line falls to about 2,400 to 5,200 minutes.
  - **The cheapest per-minute products** (Voicense about ₹2 a minute; NextGen ₹2 to ₹3, whose page names Hindi and not Malayalam; serp.md, read 9 Oct) are given their computed volumes, never "never pays" without the route.
- **Facts and proof:**
  - AG-P14 and AG-P15 (required wherever "AI calling agent" sits near Xale), AG-P16, AG-P17, AG-P18 (its home: the 10:00 to 20:30 window, "do not call" honoured, practice mode), AG-P26, AG-P27, AG-P29.
  - facts §1.3 and §1.4:
    - the A2P definition and declaration, "from mid-November 2026 at the earliest" until the Gazette date is found;
    - the 140xx, 1600xx and 1601xx series;
    - the 7-day enquiry window, "in writing or through digital means", kept "in a verifiable form";
    - up to ₹0.05 a minute between telcos;
    - whether a person-started call that an AI then speaks on is an A2P call is unsettled.
  - facts §1.5 (DPDP from 13 May 2027; recording is processing; logs kept a year), §4.1 (who supports Malayalam) and §5.1 to §5.4 (dated prices; ₹96.6149 a dollar, re-converted on the day).
  - Plivo's India rules are quoted as Plivo's guidance, never as the law.
  - Never: "AI autodialler", "bulk AI calls", "replaces your telecallers", "TRAI compliant" (AG-X5, AG-X16, AG-X20).
- **FAQ (informational, marked up):**
  - "Is an AI calling agent legal in India?" Draft: "In our reading, yes, with conditions: once TRAI's A2P rule takes effect, a business declares its AI calls and their number series to its telecom provider; promotional calls use 140-series numbers and respect people's do-not-disturb choices; and from 13 May 2027 call recordings need the DPDP Act's notice and consent. Check with your telecom provider and a lawyer before launch." Re-read facts §1.3 on the day.
  - "How much does an AI calling agent cost per minute in India?"
  - "What is an A2P call?"
  - The Malayalam FAQ goes (Reviser: IT44 owns accuracy).
- **Our price line** (`POST_TAX_LINES`: `["ai-calling-agent-cost-india", "A custom build costs from ₹2 lakh", ["before GST"]]`): the quick answer's sentence. The body's build section repeats it only with "before GST".
- **Sources, re-read on the day:**
  - TRAI: the Third Amendment Regulations of 18 Sep 2026 (`Regulation_18092026.pdf`) and their Gazette date; Press Release No. 119 of 2026; PIB of 18 Sep 2026.
  - DPDP: the Act and the Rules (G.S.R. 846(E)).
  - Pricing pages, alphabetically: Bland, Bolna, Edesy, ElevenLabs, NextGen, Retell, Ringg AI, Vapi and Voicense.
  - Plivo's India pricing and calling guide; Google's Gemini pricing; Sarvam's pricing; xale.in/ai-telecaller and /ai-crm; the RBI reference rate.
- **Date and why:** likely Thu 12 Nov 2026, the first IT slot after push 27a. TRAI's A2P declaration starts in mid-November at the earliest, so the post lands as the rule begins; re-check the Gazette date first. The Monday re-slot moves it if push 27a slips (Critic: proof 24).

### 5.3 IT16 `ai-receptionist-india`

- **Keyword:** "ai receptionist india" (Critic: SEO 9).
- **Meta (153; Critic: SEO 9):** "AI receptionist in India: what it does on a call, what it costs a month or as a build from ₹2 lakh, and whether TRAI's AI call rules apply. See the sums." It no longer pairs "AI receptionist" with Xale AI, which xale.in doesn't describe as one (AG-X3); its proof point is our own build price, and its call to action "See the sums."
- **Disclosure** (Critic: proof 25): "We build AI receptionists and voice agents, so we have a stake in this comparison; Xale CRM, which this post mentions, is made by Xale Private Limited and built by the team behind Marketlube."
- **Legal line** (Critic: proof 7): "This is our reading of TRAI's, MeitY's and the UAE's published rules, checked on <day>, not legal advice." The method box follows IT17's form.
- **Quick answer (draft):** "An AI receptionist answers your incoming calls, says it is an AI, takes the caller's details, books or routes them, and hands over to a person when asked. Indian products publish ₹999 to ₹21,999 a month or about ₹2 to ₹7 a minute (their pages, read on <day>); a custom build starts from ₹2 lakh before GST, plus call minutes at cost. A rule that rings the caller's own salesperson or counsellor is often enough, and needs no AI at all."
- **H2s** (Critic: SEO 4; Reviser):
  1. "What does an AI receptionist do on an incoming call?" (52)
  2. "When is a call-routing rule enough?" (35)
  3. "What does an AI receptionist cost in India?" (43; the price table)
  4. "Which rules apply when an AI answers incoming calls?" (52): India's A2P reading and DPDP, then the UAE paragraph, with IT17 linked for the outbound rules. Rule 4 keeps Dubai intents off .in H2s, so the UAE gets a paragraph, not an H2 (Reviser).
  5. "What happens when the AI can't answer the caller?" (49)
  6. FAQ · next steps

  The Malayalam and testing H2s go: Malayalam accuracy is IT44's, and piloting is IT17's.
- **First-party element (Critic: SEO 9): a dated table of Indian AI receptionist products' published plans,** read on the day.
  - Columns: product (alphabetical), price a month, price a minute, Malayalam listed or not, demo offered. Each product is linked and dated.
  - Products: serp.md's set (Appzur, aireceptionist.co.in, Frontel, FrontivaAI, Medigent, Telenow, Vocora and others), each re-read or dropped.
  - Cells are worded without "from" (for example "₹4,999 a month", not "from ₹4,999"); any "from" figure that remains gets a `PRICE_ALLOW` entry with the seller and the read date (Critic: proof 21).
  - Beside it: our `ai-voice` price and the incoming-call running cost (facts §5.2 and §5.4: Plivo inbound ₹0.38 a minute plus the model, our arithmetic on the day). PRACTICES §2.5's accuracy check applies.
- **The no-AI option, in xale.in's own words (Critic: proof 17):** "while the phone rings, a known caller reaches their counsellor and a new caller becomes a lead your automations assign", as xale.in describes it (xale.in/call-routing-crm, read <day>). Then our sentence, outside the quotation marks: "That part is rules, not AI." (AG-P19, its home.)
- **Facts:**
  - **India:** an AI that answers incoming calls isn't placing A2P calls under clause 2(ea), which needs a call "initiated by an application". This is our reading, labelled; TRAI hasn't said so (facts §1.4). DPDP covers its recordings and transcripts from 13 May 2027 (notice, consent, logs kept a year).
  - **The UAE (Critic: proof 6), paragraph draft:** "Answering a caller who rang you isn't telemarketing. If the AI also calls back or promotes, the UAE's 2024 telemarketing rules apply: 9 am to 6 pm, numbers registered to your company, no calls to the Do Not Call Register, a question whether the person wants to continue before any marketing, and a recording notice at the start (Ministry of Economy and TDRA, 29 Aug 2024). Banks, insurers and finance companies have a stricter Central Bank rule for marketing calls, with a choice of a person or an AI agent and logs kept five years (as reported by Pinsent Masons and Gulf News; we haven't read the rule itself). Recordings and transcripts of UAE callers fall under the PDPL, which makes consent the main basis for processing; its implementing regulations were reported as not yet issued in March 2026 (Chambers). DIFC and ADGM have their own data laws."
- **Proof limits:**
  - Never "Xale's AI receptionist", never "answers every call", never "24/7" (AG-X3, AG-X16).
  - Until G27d, no client is named (D81): one sentence links the AI page. After G27d, D66's sentence (or the founder's new wording) goes in once, and the register's Skymark row gains IT16.
  - On Malayalam: vendors' published language support and our `ai-voice` scope only, never Skymark (AG-X4; Critic: proof 6); accuracy links IT44.
- **FAQ (informational, marked up):**
  - "Is an AI-answered incoming call an A2P call?" (44). Draft: "In our reading, no: an AI that answers a call someone placed to you isn't placing an A2P call, which TRAI defines as a call initiated by an application; recordings and transcripts still fall under the DPDP Act from 13 May 2027. Check with your telecom provider and a lawyer before launch."
  - "How much does an AI receptionist cost per month in India?"
  - "Can an AI receptionist transfer a call to a person?"
- **Our price lines** (`POST_TAX_LINES`):
  - `["ai-receptionist-india", "a custom build starts from ₹2 lakh", ["before GST"]]`
  - `["ai-receptionist-india", "Our own AI receptionist build", ["before GST"]]`, for the body line "Our own AI receptionist build, one call flow in English or Malayalam, starts from ₹2 lakh before GST, plus a 30-day pilot on real calls, with call minutes and model usage billed at cost."
- **Sources, re-read on the day:**
  - India: TRAI's 2026 amendment (clause 2(ea)); the DPDP Act and Rules.
  - UAE: the Ministry of Economy and TDRA announcement (29 Aug 2024) and Khaleej Times (9 Jun 2024); Pinsent Masons (17 Apr 2026) and Gulf News (8 Apr 2026) on the Central Bank rule; u.ae's data protection page and Chambers (10 Mar 2026) on the PDPL.
  - xale.in/call-routing-crm; the products' pages.

### 5.4 IT44 `malayalam-ai-chatbot`

- **Keyword:** "malayalam ai chatbot for business" (Critic: SEO 10).
- **Meta (153; Critic: proof 15):** "A Malayalam AI chatbot that answers questions on your sales, call and CRM data by text or voice, as Xale AI does today. See a real screen and talk to us."
- **Disclosure:** "Xale CRM and Xale AI are made by Xale Private Limited and built by the team behind Marketlube; we use Xale AI as the example because we can show it working, and we build assistants like it for other businesses."
- **Quick answer (draft):** "Yes: an AI chatbot can answer a business owner's questions about the day's sales, calls and CRM activity in Malayalam, by text or by voice. Xale AI does this inside Xale CRM, as xale.in describes it, and Xale's customers use it every day (reported by our team). The free Malayalam chat apps answer general questions; none of these connects to your CRM or call records out of the box. A build for your own data starts from ₹1.5 lakh before GST."
- **H2s (Critic: SEO 4, SEO 10):**
  1. "Is there a Malayalam AI chatbot for business, not just for chat?" (64). It answers the free-app question head-on, with the real screen and one paragraph on Xale AI, and links CP1 for the step-by-step.
  2. "What does one Malayalam question cost in tokens and rupees?" (59)
  3. "How do you test a Malayalam chatbot on your own data?" (53)
  4. "What does it take to build one for your business?" (49)
  5. FAQ · next steps
- **Proof homes here:**
  - AG-P4 (xale.in's example questions, as examples, with no figures).
  - AG-P17.
  - AG-P21 (owners check the day's numbers; reported by our team).
  - AG-P22, its one technical home: "Its backend analyses that data in Rust, built for fast answers on large call and CRM logs (reported by our team)", only as G31c allows. Never a time figure or "no delay".
  - The voice screen's phone crop, with its caption (AG-P23).
  - Named only: AG-P1, AG-P2, AG-P20. The panel stays on the Xale case study (one sentence and a link).
- **First-party elements:**
  - Our token count: on FLORES-200, 102,443 Malayalam tokens against 52,409 English on `o200k_base` (1.95 times), and 8.94 times on `cl100k_base`, matching Petrov et al.'s published 9.0 (facts §4.2).
  - Our cost per owner question: about ₹0.27 **on Gemini 3.5 Flash-Lite, for a new build** (6,000 input and 400 output tokens; assumption; facts §5.4 C). It names no model beside Xale; Google now limits Gemini 2.5 models to existing users (Critic: proof 16).
  - The real screen.
  - **No sample screen** (Critic: proof 15). For the "filters it used" point, quote xale.in (AG-P6) or link the panel on the Xale case study. The revision 1 sample comes back only if G31a rules the real screens out and G31g's recording isn't there. It would then render in the Mac frame that `PostImage` forces, or with an optional `frame` on `blog-figures.ts` entries.
- **Facts (Critic: proof 16, SEO 16):**
  - Vistaar's 32.3% against 13.6% word errors (2023 open models, labelled as such; arXiv 2305.15386). The figure's home is now here, not on the service page.
  - Manglish and code-mixing (Chakravarthi et al.; Sarvam's `codemix` mode).
  - Names and numbers (Sarvam's `transcribe` against `verbatim`).
  - Answers that show their filters (AG-P6) against the text-to-SQL gap (BIRD: 82.95% for the best system against 92.96% for experts).
  - Pre-aggregated daily counts (ClickHouse, DuckDB: vendor sources, general points, nothing about Xale's internals).
  - Rust only in the founder's words, labelled, with rust-lang.org cited only for "no runtime or garbage collector". **No CISA, no security claim about Xale.**
  - No model name in any Xale paragraph (AG-X6).
  - For a customer-facing WhatsApp version, one sentence on Meta's §4.7 linking C3 (an offer, AG-P26; never Xale's).
- **FAQ (informational, marked up):**
  - "Is there a free Malayalam AI chatbot?" Yes for chatting: consumer apps such as Malayalam.Ai, Engane.AI and Gemini, named with dated public facts, and "none of these connects to your CRM or call records out of the box (their pages, read on <day>)" (Critic: proof 16).
  - "Can an AI chatbot understand Manglish?"
  - "Which AI models support Malayalam?" (facts §4.1's table, dated).
- **Our price lines** (`POST_TAX_LINES`):
  - `["malayalam-ai-chatbot", "A build for your own data starts from ₹1.5 lakh", ["before GST"]]`
  - `["malayalam-ai-chatbot", "Our own starting prices for an assistant like this", ["before GST"]]`, for "Our own starting prices for an assistant like this: from ₹1.5 lakh before GST by chat, or from ₹2.5 lakh before GST by chat and live voice in your web app, in English or Malayalam, as our pricing page lists them." If D78 is "no", the second clause goes.
- **Sources:** xale.in/ai-crm and /crm-with-call-recording (re-read); AI4Bharat Vistaar (arXiv 2305.15386); Manohar et al. (arXiv 2301.06736); Chakravarthi et al. (arXiv 2006.00210); Sarvam's speech-to-text docs; OpenAI's tiktoken 0.14.0 and Meta's FLORES-200; Petrov et al. (NeurIPS 2023); BIRD; rust-lang.org; Google's Gemini pricing and models pages; Meta's terms.

### 5.5 C3 refresh (with push 27a; `updated` and a changelog line)

- The H2 "What can a business's own AI assistant on WhatsApp do?" becomes **"What can a business's own WhatsApp AI agent do?"** (47).
- **A correction:** since 1 Oct 2026 Meta also charges utility messages sent inside an open 24-hour window ("These messages have not been charged since July 1, 2025"; facts §3.2). Re-read Meta's non-template pricing page and the rate sources on the day.
- **Our two starting prices, in one sentence with a `/pricing` link** (Critic: proof 8, proof 21): "Our own starting prices: a WhatsApp chatbot with menus and approved answers, which uses no AI, on the official API from ₹50,000 before GST (AED 4,000 before VAT), and an AI agent that answers from your own records from ₹1.5 lakh before GST (AED 8,000 before VAT), as our pricing page lists them." C3 then joins `PRICE_POSTS`, with `POST_TAX_LINES` entry `["whatsapp-ai-chatbot-business", "a WhatsApp chatbot with menus and approved answers", ["before GST", "before VAT"]]`.
- **Links** (§5.0): its rules section links IT17 for India's AI-call rules, and its FAQ "Does a WhatsApp AI chatbot work in Malayalam?" links IT44 (both plain until their days).
- Its first money link stays the AI page.

### 5.6 IT10 (D80) and the candidates after round 3

**IT10 `ai-automation-examples`.** It is moved into push 27b because it shares this push's proof and the AI page links it. Its own measured value is small: "ai automation examples" is 0.12 of L-AUTO's 2.42, but up 900% year on year (Critic: SEO 11).

- **Meta (156; Critic: proof 11, proof 12; Reviser):** "AI automation examples from systems we built: rules Xale AI drafts from plain words, a Malayalam voice agent, and when a plain rule is enough. See them all." It names only AI items, and no "AI telecaller".
- **H2s** (Critic: SEO 4):
  1. "What counts as AI automation, and what is just a rule?" (54; links C6)
  2. "Which examples use AI, and who approves what they do?" (53; the table below)
  3. "Which automations run a CRM's daily work?" (41)
  4. "Which jobs should stay plain rules?" (35)
  5. FAQ · next steps

  Revision 1's "How does an AI draft a rule from plain words?" and "What does an AI voice agent do on a counselling call?" repeated CP1's steps 5 and 7, so they become table rows. "How do you pick your first automation?" repeated C6's "What should you automate first?", so it becomes one sentence linking C6 (Reviser, applying §5.0).
- **The examples table** (first-party element: the systems our team built, each with its label):

| System | What runs | Rule or AI | Who approves |
|---|---|---|---|
| Xale CRM's 26 automation actions | assignments, follow-ups, messages, each logged in plain English and retried | rule | a person sets the rule |
| Xale AI drafting a rule from plain words (AG-P8) | a draft in the automation builder | AI drafts | a person checks and saves it |
| Xale AI nudging a teammate (AG-P9) | a nudge | AI proposes | it's sent once a person confirms |
| Xale's telecaller (AG-P14 to AG-P16) | a first call with one student, "a call with that person, not a list being dialled" | AI voice | a person starts it; it says it is an AI and hands over to the counsellor |
| Xale AI answering report questions (AG-P3, AG-P6) | an answer with the filters it used | AI | read-only; any figure can be checked |
| The admissions page we built for DiYES International | each enquiry sent to the school's CRM, tagged with its campaign and grade | rule (a client lead flow) | none needed |
| ReelsBuddy's ERP | job IDs, deadlines, overdue flags, WhatsApp-ready summaries | rule | none needed |

- **Never:** ReelsBuddy's quotation tool as AI (G27e). No client is named for the receptionist until G27d (D81). N30 keeps IT7, IT11 and IT6.
- **No price:** IT10 prints no price, so it doesn't join `PRICE_POSTS`. Its next steps link the AI page and `/pricing` in words.
- **FAQ (informational, marked up):** "What is an example of AI automation in business?" · "Is a chatbot an AI automation?" · "Do AI automations need a person to approve them?"
- **Sources, re-read on the day:** xale.in/crm-automation, /ai-crm and /ai-telecaller; our DiYES and ReelsBuddy case studies; the register's Xale rows.

**Not named yet** (IT45 onward, only if round 3 measures them at 100 to 1K and a first-party element exists): an "ask your sales data" post (H6), an education AI agents post with Xale's proof (H8), and a sales or support agent post (H9).

### 5.7 Links from posts Google has already indexed (Critic: SEO 13)

On each post's day, the indexed posts link the new one. Each edit gets `updated` and a changelog line, ships with the post's release, and renders as plain text until the post is public (as push 25's A12 line did):
- **IT17** from N3's "What does an AI automation cost to run each month?", from C6's "What does it cost to run?", and from C6's and C3's rules sections ("What rules apply in India and the Gulf?").
- **IT16** from IT17, and from the AI page's FAQ 3: its "an AI receptionist for incoming calls" becomes a second link in `FAQ.links`, plain until IT16's day.
- **IT10** from C6's paragraph on Xale's automations and from CP1's "Where does AI help operations first?".
- **IT44** from C1's "Can AI handle Malayalam and mixed-language calls and chats?", CP1's FAQ "Does AI work in Malayalam?", C3's FAQ "Does a WhatsApp AI chatbot work in Malayalam?" and the AI page's FAQ 5.

### 5.8 The calendar inside the pace rule

The likely case: 2 new indexable URLs a week for the whole site, IT first (D61, D68).

| Week of | IT posts and pages (at most 2 IT posts) | Other streams |
|---|---|---|
| 19 Oct | IT1 (Tue 20), IT3 (Fri 23) | |
| 26 Oct | IT2 (Tue 27) | push 26 cut A builds; IT17 and IT16 drafted as light jobs (Critic: proof 24) |
| 2 Nov | push 26 cut A live, held, before FLOW; push 27a builds from about 2 Nov | FLOW, Dubai, 4 to 5 Nov |
| 9 Nov | push 27a live about 10 to 11 Nov (no new URL); **IT17 (Thu 12)** if 27a is live by Wed 11, else the next IT slot | the logistics page opens in the week's first slot (D69); B2 moves a week (logistics plan §9.2) |
| 16 Nov | IT4 (Tue 17; N37), **IT16 (Thu 19)** | |
| 23 Nov | IT5 (Tue 24; N37), one N30 post (IT7 or IT11) | |
| 30 Nov | **IT10 (Tue 1 Dec; D80)**, one N30 post | |
| 7 Dec | **IT44 (Tue 8 Dec)**, or unscheduled (H5) | LG1 if its gate and the budget allow |

The calendar moves with the data:
- Re-slot every Monday from Search Console's Pages report (`scripts/reslot-posts.mjs`): a higher budget moves IT10 and IT44 forward; a freeze moves everything.
- The logistics plan assumes the IT ramp could start on 6 Nov with IT4. Whichever runs first, the Monday re-slot decides, IT first.
- If round 3 puts IT44's or IT16's wording at 100 to 1K, they swap places with the lower-value post.

---

## 6. Xale and Marketlube: one team, two sites, no fight over the same search

### 6.1 Who sells what

- **xale.in** (Xale Private Limited) sells a CRM subscription for study abroad and education teams, with Xale AI on every plan: the assistant, the telecaller, rules from plain words and transcription.
- **marketlube.in** builds AI agents and automations for any business, priced as builds (starting prices from ₹25,000 to ₹2.5 lakh), with Xale AI as the proof of what the team can build. A packaged product with a monthly price would be a new decision (D82).

### 6.2 The split (rule 7, amended by D76; Critic: SEO 7, proof 11)

| Searches | Owner | Why |
|---|---|---|
| "ai crm", "ai powered crm", "ai crm software", "artificial intelligence in crm", "ai telecaller", "ai calling crm", "telecalling crm", "study abroad crm", "Xale AI" | xale.in | product and vendor searches; xale.in has /ai-crm, /ai-telecaller, /best-ai-calling-crm, /best-telecalling-crm |
| the bare "ai voice agent" | xale.in by rule 7 (neither site ranks today) | a product head; marketlube.in uses "voice agent" only as a build |
| "ai agent development company (in kerala)", "ai chatbot development company (in kerala, in calicut)", the bare "ai development company", "ai voice agent development", "malayalam ai voice agent", "ai voice agent kerala", "custom ai agent" | marketlube.in, `/services/ai-automation` (the agents page only after its triggers) | hire and build searches |
| the long tails of "ai calling agent" (IT17, "ai calling agent cost in india") and "ai receptionist" (IT16, "ai receptionist india"); "malayalam ai chatbot for business" (IT44); "whatsapp ai agent" and "whatsapp ai chatbot for business" (C3); "ai agents for business" (C6); "ai automation cost in india" and "ai agent development cost" (N3) | marketlube.in posts | guides; nobody's money page |
| the bare heads "ai calling agent" and "ai receptionist" | no marketlube.in money page unless D82 says we sell a packaged product | buyers compare subscriptions |

**The rule, as SEO-KEYWORDS §0 rule 7 should read after D76:**

"7. **One owner across our own domains, too** (push 25; amended in push 27, D76). CRM product, AI CRM and AI telecaller product searches ('ai crm', 'ai powered crm', 'ai crm software', 'artificial intelligence in crm', 'ai telecaller', 'ai calling crm', 'telecalling crm', 'study abroad crm', 'Xale AI') and the bare 'ai voice agent' belong to xale.in. marketlube.in never targets them: never as a page's or post's keyword, never in a title or H1, never as an H2's subject. A meta description may name Xale AI once as our proof ('by the team behind Xale AI'), and body copy may name Xale AI and its telecaller in xale.in's words, with a link. Our IT pages target the hiring intent ('crm development company', 'ai development company', 'ai agent development company'), never the product. marketlube.in owns AI agent build and hire searches on `/services/ai-automation`, and AI agent guide searches in its posts: the long tails of 'ai calling agent' (IT17) and 'ai receptionist' (IT16), 'malayalam ai chatbot for business' (IT44) and 'whatsapp ai agent' (C3). It has no money page for the bare heads 'ai calling agent' and 'ai receptionist' unless the founder decides to sell a packaged product (D82)."

The AI page's SEO-KEYWORDS row drops "ai receptionist" as a target (IT16 owns its long tail; the page keeps the words).

**What the rule changes in revision 1's strings** (Critic: SEO 7, proof 11, proof 12):
- The metas that name Xale AI as proof stay: the AI page's, the agents page's, IT17's and IT44's. IT16's no longer names it (Critic: SEO 9).
- IT10's meta loses "a Malayalam AI telecaller" and no longer calls Xale's logged automations, which are rules, AI.
- IT10's H2 "What does an AI voice agent do on a counselling call?" goes (§5.6).
- The wording "the team that built Xale AI's Malayalam voice" goes from IT17's meta.

When both sites show for one search (say xale.in for "ai telecaller" and IT17 for "ai calling agent cost in india"), that is two intents served, not a fight. A fight is two pages chasing one search with similar pages; the split above prevents it.

### 6.3 Cross-links

- **marketlube.in to xale.in:** the AI page's voice deliverable and FAQ 5 (xale.in/ai-telecaller and /ai-crm); IT17 and IT44 where they quote xale.in; the Xale case study, as today. Our own brand, so these are ordinary links. The CRM page now links our AI page instead of xale.in (§4.4).
- **xale.in to marketlube.in** (Critic: SEO 14). xale.in's server HTML no longer contains "marketlube": the SEO critic's curl of `/` and `/industries/study-abroad` at 20:31, and our saved copies of `/`, `/about` and the home page from the afternoon of 9 Oct. Search Console still listed those pages as referring pages on 9 Oct, so whatever Google saw is gone or is added by script.
  - **Recommended (G31j, the Xale team's call):**
    - the D23 footer credit "Built by the team behind Marketlube" in server HTML, linking `https://marketlube.in/`;
    - one server-rendered sentence on xale.in/ai-crm: "Need an AI agent built for a business outside education? The team behind Xale builds them at Marketlube.", linking `/services/ai-automation` with a descriptive anchor such as "AI agents built for other businesses", never an exact-match one.
  - Then check URL Inspection's referring pages again (N18). Default until the Xale team says yes: nothing changes on xale.in.

### 6.4 Disclosure wording

- **Pages and posts naming Xale AI, once each:** "Xale CRM, made by Xale Private Limited, is built by the team behind Marketlube." (AG-P0). IT17's and IT16's disclosures now carry it (Critic: proof 25).
- **Posts:** the disclosure lines of §5.2 to §5.4, then the "not legal advice" line where a post reads laws.
- **Labels:**
  - xale.in's facts: "as xale.in describes it" (posts add the read date);
  - the founder's facts: "(reported by our team)";
  - the screens: "(our screenshot, 9 October 2026)", with what was masked;
  - the film: "(a film on demo data)";
  - Xale's figures: "Xale's own figures", with their month.
- **Never:**
  - "Marketlube's AI", "a Marketlube product", "Marketlube clients get Xale AI" (AG-X18);
  - Xale's customers counted or named as AI users, or "all our clients" (AG-X2);
  - "Xale's AI receptionist" or "Xale AI answers incoming calls" (AG-X3);
  - "runs on Gemini 2.5 Flash", "powered by Gemini" or a partnership (AG-X6);
  - xale.in's own "best" lines (AG-X15);
  - "without any delays", "without delay" or any speed figure (AG-X1).

---

## 7. Build: lints, gates, files, clashes, effort and order

### 7.1 Lints and gates

**The reworked AI page (push 27a) must pass push 25's checks:**
- title of 60 or fewer as rendered; meta 140 to 160; one H1; no "best", "top" or "#1" in the title or H1; no em dashes or spaced en dashes; no "studio";
- the SEO-KEYWORDS row's title equal to the rendered one (`keyword-title`; the retitle changes both in one commit);
- sitemap and robots agreeing;
- the **8-word overlap** with every IT sibling (the IT service pages, `/pricing`, the Calicut page) at 20% or less;
- **5 or more unique facts**;
- **price consistency** (push 25's `e1aeeee`): every "from" ₹ or AED figure on pages and in metas equals a `prices.ts` value, and every `priceIds` row is printed on the page in ₹ and in AED;
- every IT page that prints prices carries "before GST" in a priced FAQ, and the cost FAQ carries `TAX_LINE`;
- the sample-screen labels on `ai-step-approval`; partner and own-brand wording;
- `FAQPage` only for informational answers; every JSON-LD block parsing;
- the mobile audit (10.5 screens at 390, 1.3 per section); the hero text as the LCP element.

**New checks in push 27.** Each goes in `scripts/lib/it-lint.mjs`, is wired in `seo-lint.mjs`, and has negatives in `scripts/agent-tools/it-lint-negatives.mjs` and a test in `it-services.test.mjs`.

1. **Real screens** (Critic: proof 4; Reviser for the post form):
   - Every element with `data-real-screen="true"` holds an `<img>` whose alt doesn't start "Sample screen", and a caption that contains "our screenshot" and a date. On service pages and case studies the element is a `<figure>` with a `<figcaption>`. In posts it is a block `<span role="figure">` with a `[data-caption]` span, because Markdown puts images inside a `<p>`, where a `<figure>` isn't allowed.
   - No file under `/case-studies/xale/screens/` (also matched as `/_img/<w>/case-studies/xale/screens/`, the variant path from `image-loader.ts`) appears outside such an element or as a share card.
   - Every such file is in an allow list, `REAL_SCREENS`, which names its register row.
   - `PostImage` throws at build when a real-screen path's markdown title lacks "our screenshot" and a date, as it already does for samples.
2. **AI claims** (Critic: proof 20; the pattern is tested in `revise-tools/claims_regex.mjs`: 28 negatives caught, 49 new copy strings passed):
   - **Pattern:** `without (?:any )?delays?|\bno delays?\b|instant answers?|real[- ]time ai|answers? in seconds|trai[- ](?:compliant|approved|certified)|dpdp[- ](?:compliant|certified)|(?:compliant|certified) (?:with|under) (?:the )?(?:trai|dpdp)|\bai auto-?diall?er|\bauto-?diall?er|bulk ai calls|xale(?:['’]s)? ai receptionist|xale ai is (?:a )?marketlube|marketlube(?:['’]s)? (?:own )?ai (?:product|assistant|chatbot)|runs on gemini|powered by (?:google|gemini)|all (?:of )?(?:our|xale['’]s|its) (?:clients|customers)|every xale (?:client|customer)` (case-insensitive).
   - **Where it runs:** our titles, H1s, H2s and metas; service pages and case studies in full; posts' titles, H2s and descriptions (posts may quote a vendor's claim or TRAI's "autodialling" in the body, with its source).
   - **AI page and AI posts only:** `24/7|answers every call` (the IT support page may say 24/7 truthfully).
   - It puts AG-X1, AG-X2, AG-X3, AG-X5, AG-X6, AG-X18 and AG-X20 into code. A scan of push 25's `services.ts`, `case-studies.ts`, `company.ts`, `city-pages.ts`, `/pricing` and every post's title, H2s and description found no false positive.
3. **`/pricing` prints every price** (Critic: proof 2): `/pricing` fails when any `prices.ts` row's `name` is missing from its main text (`IT.mainBlocks`).
4. **`AI_POST_FAMILY`** (Critic: SEO 4, proof 20): h2-family and the 8-word overlap over the ten AI posts (§5.0).
5. **The price lists** (Critic: proof 21):
   - `PRICE_POSTS` += `ai-calling-agent-cost-india`, `ai-receptionist-india`, `malayalam-ai-chatbot`, `whatsapp-ai-chatbot-business`. IT10 prints no price.
   - `POST_TAX_LINES` += the six lines in §5.2 to §5.5.
   - `PRICE_ALLOW` += every vendor "from" figure that IT16's table and IT17's lists keep, each with its seller and read date. A quoted figure equal to ₹2,50,000 or AED 13,000 by chance gets a comment saying so.
6. **The price tests** (Critic: proof 3): 22 prices; the new row's service, figures, unit and timeline in `PLAN`; the seller example at ₹7.5 lakh (§4.2.2).

**Only before the agents page (a) is built:**
- `ProofNote.subject`, with case studies keyed the same way, and a test that three Xale notes with three hrefs count once (site §3.2);
- a lint that a `proofGate` page holds no `kind: "client"` note labelled "reported by our team" without an href (IT plan §8 item 6);
- `GATED` and `isHeldHref` covering a service held by its proof count (K29);
- `EXPECTED_PROOF` and `IT_SERVICE_SLUGS` += the slug.

**The copy sweep (review of every new string):**
- **The one approval rule** (Critic: proof 1): no "anything AI writes ... approved" sentence on any page that sells a live AI agent; AG-P28's revised wording wherever approval is described.
- **Telecaller:** "AI calling agent" or "telecaller" next to Xale always carries "not a list being dialled".
- **Skymark:** only in D66's words, with its label, and only on the AI page, the CRM pointer and `/pricing` (IT16 and IT10 only after G27d, D81; never on a `proofGate` page).
- **ReelsBuddy:** "AI" never within a sentence of its quotation module.
- **Daily use:** no count, share, "all" or names beside Xale AI's daily use.
- **Captions:** "our screenshot" on real screens and "Sample screen" on samples; the Malayalam caption checked by G31i.
- **IT17 and IT16** (Critic: proof 7): "not legal advice", a method box, alphabetical vendors, a quarterly re-check and a named accuracy and legal checker; legal FAQs open "In our reading" and end "Check with your telecom provider and a lawyer before launch."
- **TRAI line:** dated (Critic: proof 5), and re-read with its Gazette date on the build day.
- **Before each post's date:** §5.0's owner table and `AI_POST_FAMILY` over IT16, IT17, N3, C6, IT44, CP1, C1, C3, C8 and IT10.

### 7.2 Files, with the clashes (push 25 merged and live; push 26 = logistics, revision 2; N37 inside push 27)

| File | Push 27 change | Push 25 | Push 26 | N37 | Handling |
|---|---|---|---|---|---|
| `src/content/services.ts` | ai-automation (§4.2); crm (903) and erp (1195 to 1197) pointers | owns every IT entry (merged) | `relatedIndustries` on web, software, UI/UX, app, IT support, AI video, branding; one FAQ each on app and software | web-development (Calicut wordings) | **web-development is touched by push 26 and N37 (different fields): merge by hand.** Software untouched by push 27 |
| `src/content/prices.ts`, `src/lib/offers.ts` (`PRICE_SECTION`), `scripts/it-services.test.mjs` (lines 60, 61, 372, 379, 461, 462 and `PLAN`; `POST_TAX_LINES`) | the `ai-voice-assistant` row (D78) and its tests | the files | none | none | clean after push 25 |
| `src/app/pricing/page.tsx` (169 to 185) | the AI section's `ids`, H2, caption, proof line and guide links | the file | none | none | clean |
| `src/content/types.ts` | `RealScreenArt` type (src, phoneSrc, sizes, alt, caption, register row); `Service.realScreens?` | `ServiceSlug`, `ProofNote`, `SampleArt` | `IndustrySlug`, `IndustrySection`, new fields | none | separate blocks |
| `src/components/art/RealScreen.tsx` (new), `src/app/services/_components/ServiceWork.tsx` | the component (a `<figure data-real-screen>` with a `<picture>`: the phone crop below `sm`, through `getImageProps`); the Work section renders it first | `ServiceWork` edited | none | none | clean |
| `src/components/blog/mdx-components.tsx` (`PostImage`, lines 181 to 218) | a real-screen branch for `/case-studies/xale/screens/` paths: the block span with `data-real-screen`, `role="figure"` and the caption check (Critic: proof 4) | the file | none (push 26 edits `CaseCredits.tsx`) | none | clean |
| `src/content/case-studies.ts` (`CaseImage`: an optional `realScreen?: true`), `src/components/case-studies/Frame.tsx` (lines 48 to 81) | Xale: the new "Xale AI" chapter with the panel; `Frame` renders a real screen as `<figure data-real-screen="true">` and requires its caption (Critic: proof 4) | services lists | ZAJEL's `industry` | none | separate entries |
| `src/content/blog-figures.ts` | registers the voice screen's phone crop for IT44 | | | | clean |
| `public/case-studies/xale/screens/*.webp` (3 new), `scripts/real-screens/crop-xale-ai.mjs` (new; sharp) | masks on the original, crops from the masked master, the one-colour assertion (§4.2.3) | none | none | none | new files |
| `scripts/lib/it-lint.mjs`, `scripts/seo-lint.mjs`, `scripts/agent-tools/it-lint-negatives.mjs` | real-screen, AI-claims and `/pricing`-names checks; `AI_POST_FAMILY`; `PRICE_POSTS`; `PRICE_ALLOW` | the files | `pricePagePath` += `/industries/logistics`; `H2_FAMILIES`, industry overlap | the H2-family re-run for B14 | separate blocks; whichever merges second rebases |
| `src/content/reading.ts` | the AI page's picks | ERP and app picks | `industries.logistics` | none | separate blocks |
| `scripts/routes.json` | IT17, IT16, IT10, IT44 slugs | appended | appends 4 routes | B14 unchanged slug | **both append at the end: a certain, trivial textual conflict** |
| `src/content/blog/whatsapp-ai-chatbot-business.md` (C3), and on the posts' days N3, C6, CP1, C1 (`updated`, changelog) | the refresh (§5.5); the links of §5.7 | none | none | none | clean |
| `src/content/blog/*` new: IT17, IT16, IT10, IT44 | the posts | none | LG1 later | IT4, IT5; B14 rekey, C24's H2 | separate files |
| `src/content/city-pages.ts` | none from T21 | Calicut cost FAQ | none | the Calicut wordings | N37's |
| `src/components/ui/LinkedText.tsx`, `scripts/validate-posts.mjs` | none under (b) | | `isHeldHref` += held industries; `GATED` | | none now; (a) later touches **the same function** as push 26 |
| `src/content/company.ts` (home FAQ), nav and bento files | optional (b2) | | | | by eye at four widths |
| Docs: CONSENT-REGISTER, SEO-KEYWORDS, SEO-BLOG-PLAN, `docs/launch/rank-tracker.csv`, TASKS, MOBILE-DESIGN-PLAN, `docs/prompts/cowork-indexing-queue-2026-10.md` | register rows (§4.2.3), with the Xale AI row reworded and §9's note; rule 7 and the AI row (§6.2); IT16, IT17, IT44, IT10 rows; round 4 rename; K171 to K185 and P06; D75 to D82, G31, N45 to N49, K29; N18's four prompts; the Work-section note; the push 27a release-day line; N28 and N29 notes (the AI page's 24a and 24b items are already done by push 25) | push 25's rows | push 26's rows; D69 to D73, G29, N41 to N44, K28, K154 to K170, P04, P05 | rows | separate blocks; IDs don't collide |
| `docs/research/ai-agents-2026-10-09/` (new) and `docs/prompts/cowork-keyword-planner-ai-round3-2026-10.md`, `docs/prompts/cowork-google-ai-agents-signed-out-2026-10.md` | this plan (both revisions), the five research files, both critiques, `plan-tools/`, `revise-tools/` (without the `masks/` previews), the two prompts (`cowork-kp-round3.md`, `cowork-google-ai-agents.md` here) | | | | docs-only commit first |

Never build in `.claude/worktrees/it-25`. Push 27 is cut from `redesign/midnight` (push 25 is merged; push 26 too, if it has merged), in its own worktree, and every "Old" string is re-derived from the merged files.

### 7.3 Effort (one build lead on the 8 GB Mac; the IT plan's measured model: about half a working day a post, 1 to 1.5 days of build and checks per release; heavy jobs at most two at once, through `scripts/agent-tools/heavy`)

| Work | Working days |
|---|---|
| Docs-only commit (plan, research, critiques, tools, prompts) | 0.25 |
| Real screens: the masking and crop script with its assertion, three WebP files, the founder's look at the phone preview | 0.25 to 0.5 |
| `RealScreen` with the phone crop; its type; the `PostImage` and case-study variants; the real-screen lint, negatives and tests | 0.75 to 1.25 |
| The AI-claims lint (widened), `AI_POST_FAMILY`, the `/pricing`-names check, and their negatives | 0.5 |
| Copy: the AI page at about constant length (the approval rule in all its places), `/pricing`'s AI section, the CRM and ERP pointers, the Xale case study's new chapter | 1.25 to 1.5 |
| The price row (D78): `prices.ts`, `PRICE_SECTION`, `/pricing`'s `ids`, the tests (22 prices, the ₹7.5 lakh example), the cost FAQ | 0.25 to 0.5 |
| C3's refresh | 0.25 |
| N37's page edits: Calicut wordings (0.25), B14's rekey and retitle with the H2-family re-run (0.5), C24's H2 (0.1) | 0.85 |
| Registers and docs | 0.5 |
| Snapshot build, lints, muted browser pass at 390 and 1440 (AI, CRM, ERP, `/pricing`, Xale case study, Calicut page, web pillar, C3), the 10.5-screen, Work-section and LCP checks, deploy, live curl, IndexNow, indexing requests | 0.75 to 1 |
| **Push 27a total** | **about 5.6 to 7.1** (revision 1: 5 to 6.5) |
| Push 27b: IT17 (1), IT16 with its price table (1), IT10 (0.5 to 0.75), IT44 (0.75; no sample), the links of §5.7 (0.25), N37's IT4 and IT5 (0.5 to 1 each), build and deploy (0.25 to 0.5) | about 4.75 to 6.25, spread from 26 Oct to 8 Dec (revision 1: 4.5 to 6.5) |
| The agents page (a), only at its triggers | about 6.75 to build, 0.75 to 1 at the opening (site §7) |
| Founder | about 30 to 40 minutes: D75 to D82, G31a to G31j (G31a, G31i, G31g and the mask approval before 2 Nov), G27d, G27k |
| Cowork | N45 about 45 minutes; N46 about 1.5 hours in two sittings (5 minutes signed in, then 20 searches at about one a minute, at most 15 in a sitting, stopping at the first CAPTCHA) |

### 7.4 Build order

1. **Now (push 25 has been live since 21:03):** the docs-only commit (this plan, research, critiques, tools, the two prompts) and the TASKS rows.
2. **10 to 14 Oct:**
   - Cowork runs N46 (`cowork-google-ai-agents.md`: Search Console and Bing first, then the signed-out read) and N45 (`cowork-kp-round3.md`), after G30's after-push-25 prompt. Both land before push 27a's copy freezes.
   - The founder answers what he can of G31: G31a, G31i, G31g and the mask approval first, all before 2 Nov (Critic: proof 24). Every default runs meanwhile.
3. **Push 26 first** (N37's order, D79). Its logistics page must be live, held, before FLOW in Dubai on 4 and 5 Nov. Cut A from 26 Oct or after 24b's first cut, about 5 days. IT17 and IT16 are drafted meanwhile as light jobs.
4. **Push 27a** (about 2 to 10 Nov, live about 10 to 11 Nov):
   - first, Search Console's 28-day row for the AI page re-read within three days of the build (D77);
   - then register rows → masks and crops → the new lints → the price row and its tests → the AI page → the other pages → C3 → N37's page edits → docs → snapshot build → muted pass → deploy;
   - finally, Request indexing for push 27a's URLs (the queue's new line) and IndexNow, and Bing URL Inspection for the AI page (Critic: SEO 1).
5. **Push 27b:** posts merged with 27a or just after it, each dated by §5.8, each with its §5.7 links.
6. **1 Dec:**
   - N48's triggers;
   - the AI page's rows (K50, K140, K171 to K175, K181 to K183), and its click-through on Kerala queries, 28 days before and after (SEO 5);
   - IT17's first impressions; D77's effect;
   - the TRAI clause, re-read with its Gazette date;
   - D67's review (IT plan), the same day.

---

## 8. Forecast: 12 months, conservative and base (`revise-tools/forecast_r2.py`; outputs in `forecast_r2.out` and, for variant B, `forecast_r2_B.out`)

### 8.1 Method (the IT plan's, forecast.md §2, unchanged)

- **Searches:** each Planner band becomes low (floor), mid (geometric midpoint: 10 to 100 → 31.6; 100 to 1K → 316; 1K to 10K → 3,162) and high (Planner's midpoint). One pool per phrase and location, with India plus the four Gulf locations for topic searches; Kerala is inside India.
- **Clicks** = searches × click-through at the position × the post factor for AI Overviews (0.484 low, 0.696 mid, 1.0 high).
  - Click-through is Advanced Web Ranking's (unbranded, all devices, July 2026): #1 19.38%, #3 6.02%, #5 2.68%, #10 0.81%.
  - Positions 11 to 20 use its desktop curve, held non-increasing; past 20, there are no clicks.
- **Enquiries** = clicks × buyer share (product 0.05, learn 0.3: the IT plan's intent factors) × the post enquiry rate (0.2%, 0.5%, 1.5%). **Clients** = enquiries × 1 in 10, 1 in 5, 3 in 10.
- **Ramp:** the IT plan's tier paths, by months since a post can first rank:
  - R1, niche (mid: not indexed, 30, 18, 12, 9, 8, 7, 6, 6, 5, 5, 5);
  - R3, national topics (not indexed, 45, 32, 25, 20, 17, 15, 14, 13, 12, 11, 10);
  - R5, vendor-held (not indexed twice, 60, 45, 35, 28, 24, 20, 18, 16, 15, 14).
- **Conservative case:** scenario mid inputs, the slower tier and one month after the base case's first month. The tiers: R5 for the product heads "ai calling agent" and "ai receptionist"; R3 for "malayalam ai chatbot", "whatsapp ai agent" and IT10's phrases.
- **Base case:** the faster tier and first ranking the month after publication, reported as the Monte Carlo median (4,000 draws, inputs drawn as the IT plan's `mc.py` does), which the IT plan says to use for planning. The tiers: R3 for the product heads; R1 for the niche Malayalam phrase; **R3 for IT10** (Critic: SEO 11: its head is a national learn search answered by SaaS vendors' listicles).
- **Revision 2's inputs** (Critic: SEO 10, 11, 12):
  - "malayalam ai chatbot" at its latest band in India, 10 to 100, from its -99% three-month change;
  - IT10 on R3 in both cases;
  - revision 2's dates: IT16 on 19 Nov (first month Dec base, Jan conservative) and IT10 on 1 Dec (Jan base, Feb conservative).

### 8.2 Results (12 months from Nov 2026)

| Row | Searches a month (mid) | Conservative: tier, first month, clicks, enquiries | Base: tier, first month, clicks, enquiries (scenario mid) | Base, Monte Carlo median clicks, enquiries |
|---|---|---|---|---|
| IT17 "ai calling agent" | 3,288 | R5, Jan 2027, 34.1, 0.0085 | R3, Dec 2026, 97.5, 0.0244 | 94, 0.025 |
| IT16 "ai receptionist" + "ai phone answering service" | 3,389 | R5, Jan 2027, 35.1, 0.0088 | R3, Dec 2026, 100.5, 0.0251 | 105, 0.026 |
| IT44 "malayalam ai chatbot" (latest band) | 158 | R3, Feb 2027, 3.2, 0.0008 | R1, Jan 2027, 12.1, 0.0030 | 16, 0.004 |
| C3 + "whatsapp ai agent" | 442 | R3, Jan 2027, 11.0, 0.0028 | R3, Dec 2026, 13.1, 0.0033 | 14, 0.004 |
| IT10 "ai automation examples" + "examples of ai automation" (D80) | 411 | R3, Feb 2027, 8.4, 0.0125 | R3, Jan 2027, 10.3, 0.0154 | 10, 0.016 |
| **Total** | | **91.8 clicks, 0.033 enquiries, 0.007 clients** (simulated: 118 clicks, 0.05 enquiries; 10th to 90th 0.01 to 0.20) | 233 clicks, 0.071 enquiries | **278 clicks (32 to 968), 0.09 enquiries (0.01 to 0.38), 0.02 clients** |
| Without IT10 | | | | 264 clicks, 0.07 enquiries |
| Revision 1, for comparison | | 83.7 clicks, 0.034 enquiries | 268 clicks, 0.116 enquiries | 377 clicks, 0.18 enquiries |

The headline: **about 0.03 to 0.09 enquiries and 92 to 278 clicks in 12 months** (conservative scenario mid to base median).
- IT16's earlier date raises the clicks. The trend corrections halve the base median's enquiries.
- The SEO critic's re-run with revision 1's dates gave 257 clicks and 0.09 (`critique-seo-tools/forecast_check_A.out`).

**Variant B, a sensitivity** (Critic: SEO 12): with the two product heads on R5 in the base case too (6 and 10 product pages with global brands on their page 1s), the base median is **177 clicks and 0.07 enquiries**.

**Bounds, not outcomes** (conservative tiers): every low input together gives 0 clicks; every high input together gives 1,414 clicks and 1.40 enquiries.

**Context.** The IT plan's own AI rows (the AI page's Kerala heads, C3, C6, N3, C7) already forecast **0.80 enquiries and 449 clicks** in the same year at scenario mid, and 47.8 enquiries at scenario high (the 44 AI rows of its `forecast.csv`, summed again for this revision; revision 1's "scenario high 32" didn't match the file). That is out of 12.0 for all IT pages and posts (scenario mid, with the critics' corrections; 23.4 simulated). Push 27's new rows add about 4% (conservative) to 9% (base, scenario mid) to AI's enquiries, and under 1% to IT's.

**One sensitivity that matters:** suppose people searching the product heads hired a builder as often as people choosing a vendor (intent factor 0.3 instead of 0.05; demand §8.3). Then the base median rises to **0.44 enquiries and 0.09 clients** (10th to 90th: 0.04 to 1.97 enquiries). IT16's and IT17's Search Console rows test that, which is the only cheap way to learn it. D82's packaged product is the other way.

### 8.3 The arithmetic, worked: IT17's India pool, conservative case (unchanged)

"ai calling agent", India, 1K to 10K → 3,162 searches a month (geometric midpoint). On R5's mid path from January 2027, the post isn't indexed in January or February. Then it holds positions 60, 45, 35, 28 and 24 (past 20, no clicks), then 20 in August, 18 in September and 16 in October.
- **Clicks:**
  - August: 3,162 × 0.27% × 0.696 = **5.9 clicks**;
  - September: 3,162 × 0.55% × 0.696 = **12.1**;
  - October: 3,162 × 0.67% × 0.696 = **14.7**.
  - India gives 32.7 clicks in the year; the four Gulf pools (31.6 searches each) add 1.4, for **34.1 clicks**.
- **Enquiries:** 34.1 × 0.05 (product buyer share) × 0.5% (post rate) = **0.0085**. Clients: 0.0085 × 1 in 5 = **0.0017**.

### 8.4 What the forecast leaves out, and how that case is measured

**What it leaves out:**
- Conversion of the people who reach the AI page another way: outreach, referrals, the founder's network, and the Xale team's prospects for builds outside education. They now meet prices, real Malayalam screens and the rules line.
- AI answers citing the page.
- The Kerala builder wordings and the bare heads typed in Kerala, which count zero until round 3 measures them (H2).
- The gated marketlube.ae AI page, the largest AI block (5.64 of 20.92).

Search alone won't pay for push 27 in year one. The page and posts are the place that sales conversations and AI answers can point to.

**How that case is measured** (Critic: SEO 15):
- **Monthly, in N18:** four prompts asked from Kozhikode in ChatGPT, Gemini, Perplexity and Google's AI Mode:
  - "Which companies in Calicut build AI chatbots?"
  - "Who builds AI voice agents that speak Malayalam for Kerala businesses?"
  - "AI agent development company in Kerala with prices"
  - "Is there a Malayalam AI assistant that answers questions about sales data?"

  Record whether marketlube.in, xale.in or our directory profiles are named or cited, and which page.
- **Outreach:** messages that send people to the AI page carry UTM tags, so GA4 shows that route too.

---

## 9. Decisions and founder questions (answer by ID, for example "D78: no"; each default runs until you answer)

### 9.1 Decisions

| ID | Question | Default | Why |
|---|---|---|---|
| **D75** | Push 27 makes `/services/ai-automation` the AI agents home (§4.2), and `/services/ai-agent-development` opens only on §4.3's five triggers (N48)? | **Yes** | One proof subject of the three a page needs; 34 of 118 indexed; no agent build wording at 100 to 1K in Kerala. Each of these fails on its own. Whether the agent search is a separate intent is open: on Bing, 2 of its 4 shared URLs are directories, and Google decides (Critic: SEO 8) |
| **D76** | SEO-KEYWORDS rule 7 amended as §6.2? xale.in keeps the product searches and the bare "ai voice agent", and marketlube.in never targets them (never a keyword, title, H1 or H2 subject; a meta may name Xale AI once as proof). marketlube.in owns AI agent build and hire searches (AI page) and the guides' long tails (IT17, IT16, IT44, C3) | **Yes** (your 9 Oct words: "you can talk about getting ai agents in marketlube as well") | one owner per search, across both domains; "never targets" is push 25's own test (Critic: SEO 7, proof 11) |
| **D77** | Retitle the AI page "AI Agent Development Company in Calicut, Kerala", with the H1, meta and keyword of §4.2? The condition: its Search Console row shows no top-20 position and fewer than 20 impressions in 28 days. N46 reads the row first, and Cowork re-reads it within three days of the build. If the page isn't on Google, the condition passes | **Yes, under that condition**; otherwise the title stays and the b1 meta (with prices) ships | "development" is in both searches the page tracks and in measured Kerala demand; the condition protects anything already ranking (Critic: SEO 1, SEO 2) |
| **D78** | A new price row: an assistant that answers from your own data by chat and by live voice in your web app or CRM, in one language (English or Malayalam), from ₹2.5 lakh (AED 13,000), 6 to 8 weeks? Phone calls stay the voice agent's ₹2 lakh scope | **Yes** (pricing delegated, 8 Oct) | your proof is exactly this product; the ₹1.5 lakh row doesn't include voice (§4.2.2; Critic: proof 10) |
| **D79** | Push order: push 26 (logistics) first, then push 27a? | **Yes** (N37's order) | the logistics page must be live, held, before FLOW (4 and 5 Nov); 27a adds no URL, so waiting costs no slot |
| **D80** | IT10 "AI Automation Examples From Systems We Built" moves from the IT plan's outline release (N30) into push 27b, dated Tue 1 Dec, after IT16? | **Yes** | It shares this push's proof, and the AI page links it. Its own measured value is small: 0.12 of L-AUTO's 2.42, though up 900% a year. IT16's search is worth more and rising, so it goes first (Critic: SEO 11) |
| **D81** | Until G27d is answered, IT16 and IT10 name no client: one sentence links the AI page, where D66's line lives. After G27d, D66's (or your new) wording goes in once, and the register's Skymark row gains the post. This replaces the IT plan's "G27d first" gate on both | **Yes** | the posts stop waiting on G27d without widening the claim |
| **D82** (new; Critic: SEO 6) | Do we sell a **packaged** AI receptionist or calling agent, with a monthly price, a demo number to call and set-up in days, under Marketlube or Xale? If yes, one product page (marketlube.in or xale.in by rule 7) could target "ai receptionist india" and "ai calling agent india" within 6 to 12 months, and IT16 and IT17 point to it. If no, posts only | **No** (today's plan) | the 1K to 10K heads can only be won with a product; ties to G31f (stack and telephony) and G31g (a recording as the demo until a number exists) |

### 9.2 Questions only you can answer (safe wording until then)

**Answer G31a, G31i, G31g and the mask approval before 2 Nov:** push 27a builds from then (Critic: proof 24).

| ID | Question | What it opens | Default until you answer |
|---|---|---|---|
| **G31a** | Whose workspace are the two screenshots from: a client's (Skymark's?), Xale's own, or a demo? | the call count shown or masked; whether the screens can stay (register §9) | the staff name and the call count masked on the original, the dashboard strip cropped, never said whose; a §9 note now ("possibly a client's workspace") |
| **G31b** | Can Xale's customers pick the model in that picker, or is it a staff setting? | the panel caption | the picker stays in the image; the caption and alt don't mention it (Critic: proof 26); copy never says which model runs Xale AI or our builds |
| **G31c** | May we name Rust, and for which part (Xale AI's analysis, the reports engine, the whole backend)? Is there a measured answer time (median seconds, over how many questions, which period), ideally published on xale.in first? | a speed line; Rust on the AI page | Rust only in IT44, in your words: "Its backend analyses that data in Rust, built for fast answers on large call and CRM logs (reported by our team)"; no time figure and no security claim anywhere |
| **G31d** | Does "all our clients use it every day" cover the voice assistant, the chat, the telecaller, or all three? Would Xale publish a usage figure as its own (for example, questions answered last month)? | a number we could quote as Xale's own figure | "Xale's customers use Xale AI every day, by text or by voice (reported by our team)"; no count, share, "all" or names |
| **G31e** | Can Xale AI answer incoming calls today, or only calls a person starts on one student? | an incoming-call line for Xale | person-started only, as xale.in says; incoming calls ring a person by rules (xale.in/call-routing-crm) |
| **G31f** | For agents we build for businesses not on Xale: Xale AI's stack, or one per client? Which telephony have we run a voice agent on (TeleCMI, Exotel, Plivo, a SIM)? | a "how we build it" section in IT17; D82 | the price row's scope only ("on your existing telephony"); IT17's build costs are our arithmetic from public prices, labelled |
| **G31g** | **Now** (Critic: SEO 5): a 20 to 30 second screen recording of Xale AI, by text and by voice, on **a demo or internal workspace**, on a question whose answer names nobody ("How many leads came in today?"). May we state the answer time we measure in it, as "in our recording"? | proof that survives whatever G31a says; a checkable speed line | the two screenshots only; no timing |
| **G31h** | A Gulf language for voice agents (Arabic, or English for Gulf callers)? | a Gulf voice scope | English and Malayalam only; the AED prices are for that scope |
| **G31i** | Please check the Malayalam question in the caption, which now appears as text on the page ("ഇന്ന് ഏറ്റവും കൂടുതൽ കോൾസ് ചെയ്ത എംപ്ലോയി ആരാണ്?" = "Which employee made the most calls today?"), and the answer's translation ("[name] made the most calls today: [number] calls") | the captions | the captions ship only inside the page preview you approve (IT44 no longer needs a Malayalam sample) |
| **G31j** | (the Xale team's call) May xale.in carry the D23 footer credit in server HTML, and one sentence on /ai-crm linking marketlube.in for custom AI agents? | a contextual link from xale.in/ai-crm; the footer credit Search Console no longer sees in server HTML | **recommended: yes** (Critic: SEO 14); until the Xale team says so, nothing changes on xale.in |
| **G27d** (open) | Skymark's AI receptionist: Xale AI (its telecaller or assistant), or a separate build that answers incoming calls? Calls, WhatsApp or both? Which languages? Live since when? Is Skymark happy to be named? | IT16's and IT10's proof; a second subject for the agents page if it is a separate build | D66's sentence on the AI page, the CRM pointer and `/pricing`; no client in IT16 or IT10 (D81); never on a `proofGate` page, and it stays on the AI page if the agents page opens first (Critic: proof 19) |
| **G27k** (open) | Any AI agent, chatbot or WhatsApp AI agent built for a client outside Xale that we may name? | a proof subject for the agents page | "we build" stays an offer |
| **G27e** (open) | Does a model draft ReelsBuddy's proposals and quotations? | a third subject; IT18 could take "ai proposal generator" | never called AI |

### 9.3 Next-up rows and the known issue (for TASKS)

- **N45:** Cowork, Keyword Planner round 3, using `cowork-kp-round3.md`:
  - 84 AI agent phrases in six locations, over September 2025 to August 2026 (as rounds 1 and 2);
  - results to `docs/research/keyword-planner/2026-10-<day>-ai-round3/`, parsed with round 2's `parse.py` (add a guard for a missing `single-*.csv`);
  - then H1 to H12 of §2.3 are applied.
- **N46:** Cowork, `cowork-google-ai-agents.md`:
  - **signed in:** URL Inspection and the 28-day Performance row for `/services/ai-automation` (D77's input), and Bing's URL Inspection;
  - **signed out:** Google's page 1 for 20 AI agent searches from Kozhikode;
  - then N48's leg 1 on firm URLs, and §3 re-based on Google.
- **N47:** push 27b's posts (IT17, IT16, IT10, IT44, with N37's IT4 and IT5), dated by §5.8, re-slotted every Monday, each with its §5.7 links.
- **N48:** `/services/ai-agent-development`, held. It opens only on §4.3's five triggers; read on 1 Dec and monthly.
- **N49 (new; Critic: SEO 3):** off-site AI listings, after D4 and G5. Each profile links `/services/ai-automation` and lists Xale AI as "built by the team behind Marketlube". No paid placement without `rel="sponsored"` (PRACTICES §7).
  - **Categories:** TechBehemoths "Artificial Intelligence" and "Chatbots" (Kerala); Sortlist "chatbot development" and "bot development" (Kerala); GoodFirms "Artificial Intelligence" (Kerala); F6S (Kerala, Calicut); DesignRush; TopDevelopers; and the Justdial Calicut category "Artificial Intelligence Chatbot Services".
  - **Business Profile:** once D3 adds "Software company", add the services "AI agent development", "AI chatbot development", "WhatsApp chatbot" and "AI voice agent" (assumption: they help relevance; Google doesn't document services as a ranking factor).
- **N18 (existing), one addition:** the four AI-answer prompts of §8.4, monthly from 2 Nov.
- **K29:** a service held only by `proofGate` is in neither `validate-posts`' `GATED` list nor `LinkedText`'s `isHeldHref`, so links to it would reach a noindex page unflagged. Fix before any held service page exists.

### 9.4 Rank-tracker rows (`docs/launch/rank-tracker.csv`, appended; 14 columns; Kozhikode, mobile)

```csv
K171,ai agent development company in kerala,kerala,P2,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Push 27: the title (D77) and FAQ 3. Not measured (round 3, H2); no Google completion: tracked to show. Bing 9 Oct: KriraAI #1 and #4; shares 4 of 10 URLs with K140's search, 2 of them directories. Also records the AI page's click-through on kerala|calicut|kozhikode queries, 28 days before and after push 27a"
K172,ai chatbot development company in kerala,kerala,P3,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Push 27: FAQ 3. Not measured; no Google completion: tracked to show. DuckDuckGo 9 Oct: 4 Kerala firms of 10 (Bing served a degraded page)"
K173,ai chatbot development company in calicut,calicut,P2,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Push 27: FAQ 3 (develop AI chatbots, Calicut office). Not measured; no Google completion: tracked to show. Depends on D3 for the map pack. Bing 9 Oct: six Calicut or Kozhikode firms, Logiolegion #1"
K174,ai voice agent kerala,kerala,P3,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Push 27: deliverable 1 and FAQ 5. Not measured. Bing 9 Oct: national vendors' Kerala and Malayalam pages, no Kerala builder. Second URLs to watch, same team: xale.in/ai-telecaller and xale.in/best-ai-calling-crm"
K175,malayalam ai voice agent,kerala,P3,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Push 27: FAQ 5. Not measured (a Google suggestion); shares 3 of 10 URLs with K174's search. Second URLs to watch, same team: xale.in/ai-telecaller and xale.in/best-ai-calling-crm"
K176,ai calling agent cost in india,cost,P3,/blog/ai-calling-agent-cost-india,"Kozhikode, Kerala, India",mobile,,,,,,,"IT17 (likely 12 Nov). Not measured (round 3, H3); 'ai calling agent price in india' on Bing 9 Oct: seven vendors' cost guides"
K177,ai calling agent,post,P3,/blog/ai-calling-agent-cost-india,"Kozhikode, Kerala, India",mobile,,,,,,,"Watch: 1K to 10K India (Rs 401); Bing 9 Oct: platforms and lists; IT17 owns its long tail (D76); a money page only if D82"
K178,ai receptionist,post,P3,/blog/ai-receptionist-india,"Kozhikode, Kerala, India",mobile,,,,,,,"Watch: 1K to 10K India, up 900% year on year (Rs 249); Bing 9 Oct: 10 of 10 products; IT16 (19 Nov) targets K184; a money page only if D82"
K179,malayalam ai chatbot,post,P3,/blog/malayalam-ai-chatbot,"Kozhikode, Kerala, India",mobile,,,,,,,"Watch: 100 to 1K India and Kerala on the year (Rs 29), down 99% on three months, latest band likely 10 to 100; consumer apps hold page 1; IT44 (8 Dec) targets K185"
K180,whatsapp ai agent,post,P3,/blog/whatsapp-ai-chatbot-business,"Kozhikode, Kerala, India",mobile,,,,,,,"C3's refresh (push 27a). 100 to 1K India (Rs 135); Bing 9 Oct: Meta's own pages at #1, #5, #6 and #7"
K181,ai development company,kerala,P2,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Bare head typed in Kerala: 100 to 1K Kerala (Rs 168), 1K to 10K India; Google localises it for Kozhikode (N46 search 6). The question H2's head; depends on D3 and N49"
K182,ai agent development company,kerala,P3,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Bare head (round 3 measures it; 'ai agent development' is 100 to 1K India, 10 to 100 Kerala); the D77 title; N46 search 7"
K183,ai chatbot development company,kerala,P3,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Bare head (round 3 measures it); FAQ 3; N46 search 8"
K184,ai receptionist india,post,P3,/blog/ai-receptionist-india,"Kozhikode, Kerala, India",mobile,,,,,,,"IT16's keyword (Google's suggestion); round 3, H4"
K185,malayalam ai chatbot for business,post,P3,/blog/malayalam-ai-chatbot,"Kozhikode, Kerala, India",mobile,,,,,,,"IT44's keyword; not measured (round 3, H5); tracked to show"
P06,ai telecaller,proof,P3,https://www.xale.in/ai-telecaller,"Kozhikode, Kerala, India",mobile,,,,,,,"Xale proof watch (xale.in's product search, rule 7): 100 to 1K India (Rs 432); Bing 9 Oct: Indian products, xale.in not in the top 10"
```

**Other tracker changes:**
- If D77 retitles, K50's note gains: "Push 27 (D77): title 'AI Agent Development Company in Calicut, Kerala' from <date>; 'automation' left the title and stays in the slug, nav, capsule and FAQ 1."
- **The Search Console AI group** takes the demand stage's widened RE2 pattern (demand §2). It also catches "ai business analytics", "voice bot", "ai answering service", "ai assistant", "conversational ai" and "malayalam (ai|voice|chat)". Under (a), the saved Page filter gains the new slug.

---

## 10. Cowork prompts (two files in this folder; save them in `docs/prompts/` with the docs commit; run them from the founder's Chrome; neither may click a phone, email or WhatsApp link)

### 10.1 N45: Keyword Planner round 3 → `cowork-kp-round3.md` (to be saved as `docs/prompts/cowork-keyword-planner-ai-round3-2026-10.md`)

It is in round 2's format, with 84 phrases in nine sets:

| Set | Covers | Phrases |
|---|---|---|
| A | agent builds | 16 |
| B | voice agents | 14 |
| C | receptionists, sales and support agents | 11 |
| D | WhatsApp | 3 |
| E | cost and rules | 11 |
| F | ask your data | 5 |
| G | language | 13 |
| H | industry | 8 |
| I | UAE | 3 |

**What changed since revision 1** (Critic: proof 23, SEO 16, SEO 10):
- The date range is fixed to **September 2025 to August 2026**, as rounds 1 and 2 used. If Keyword Planner won't allow that range, it uses the last 12 months and writes down the range.
- Set E adds "trai a2p call", "a2p call meaning" and "ai calls trai rules" (H12).
- Set G adds "malayalam ai chatbot for business" (H5).

**Not in it:** three of the task's examples are already measured: "ai agents for business" and "ai chatbot for business" (100 to 1K India) and "ai voice bot" (100 to 1K India).

What each set decides is in §2.3. Round 2's `parse.py` reads the results (its set pattern covers A to K); add a guard so a run without `single-*.csv` files doesn't fail. The IT plan's November Discover run becomes round 4.

### 10.2 N46: Search Console, then Google signed out, from Kozhikode → `cowork-google-ai-agents.md` (to be saved as `docs/prompts/cowork-google-ai-agents-signed-out-2026-10.md`)

It is in the format of the 9 Oct signed-out IT read, in two parts.

**Part A, signed in** (Critic: SEO 1, proof 23):
- Search Console URL Inspection of `/services/ai-automation`, with Request indexing if it isn't on Google;
- its 28-day Performance row, with the top 10 queries, which is D77's input;
- the baseline click-through for `kerala|calicut|kozhikode` queries;
- Bing's URL Inspection.

**Part B, signed out** (Critic: proof 23):
- **The window:** Incognito, or a second Chrome profile with no Google sign-in. If neither is possible, Google's "not personalised" view (as Cowork used on 9 Oct) or `&pws=0`, with the method written at the top.
- **Pacing:** about one search a minute, at most 15 in a sitting, then an hour's break; stop at the first CAPTCHA.
- **The searches:** 20, in this order:
  1. the three for N48's leg 1;
  2. the two Calicut and Kerala chatbot searches;
  3. **the three bare heads, to see whether Google localises them** (Critic: SEO 3);
  4. the product heads and the post wordings;
  5. "ai automation agency kerala" (Critic: SEO 3).
- **Per search:** the map pack, the AI Overview and its sources, the ads, positions 1 to 10 with the full URL, the page type, **whether the title says "agent"** (Critic: SEO 8), marketlube.in's and xale.in's positions, and the first four "People also ask" questions.

**How the answers are used:**
- **N48's leg 1, searches 1, 2 and 3:** count the shared **firm** URLs between page 1s. Leave out directories, lists, LinkedIn and media; the CSV's page type marks them. Two or fewer firm URLs shared with each of searches 2 and 3 passes leg 1; three or more keeps one page. Record how many of search 1's firm results are titled for AI agents, and the method (signed out or "not personalised").
- **Searches 4 to 20** re-base §3.3's order on Google. The bare heads (6 to 8) say whether K181 to K183 are winnable from Kozhikode, and the AI Overviews' sources say which pages AI answers already cite.
- **Part A** sets D77, and says whether §3.3's "if indexed" holds.

---

## 11. Risks

| # | Risk | What it would do | Mitigation |
|---|---|---|---|
| 1 | One URL serving two intents (automation and agents) | Google ranks the AI page for neither head | agents lead the deliverables and FAQs; the title only under D77's condition; "automation" kept in the slug, nav, capsule and FAQ 1; the agents page's triggers watched monthly (N48), on firm URLs |
| 2 | Google hasn't indexed the AI page; Bing has 2 of our URLs (Critic: SEO 1) | nothing in this plan ranks, and AI answers fed by Bing can't cite us | N46's signed-in part inspects and requests it; requests again after push 27a; Bing URL Inspection; every confidence says "if indexed" |
| 3 | The product heads stay out of reach | IT16 and IT17 bring readers, not buyers: about 0.05 enquiries between them in the base median | their Search Console rows test the vendor-choice sensitivity; D82 asks the one question that would change it |
| 4 | All the AI proof is one product of our own, in one vertical | buyers or reviewers read it as self-referential; a critic counts it as one subject (correctly) | labels and read dates on every Xale fact; real, dated screens; G27k and G27d asked; no client result claimed; directory profiles and AI answers measured (N49, N18) |
| 5 | The screenshots carry a client's data (possibly Skymark's workspace) | a privacy or consent problem; register §9 | solid masks on the original, every crop cut from the masked master and asserted (§4.2.3); never said whose; the count stays masked; register rows and the §9 note before the deploy; G31a; G31g's recording on a demo workspace as the fallback proof |
| 6 | The approval promise contradicts live agents (Critic: proof 1) | a false promise on the money page | one rule, written once (AG-P28 revised) and applied in all its places; the copy sweep |
| 7 | Wording drifts into claims we can't support ("no delay", "TRAI compliant", "Xale's AI receptionist", an autodialler, "all our clients") | false claims on a page or post | the widened AI-claims lint (§7.1), tested, plus the sweep |
| 8 | TRAI's A2P start date is unknown (the Gazette date isn't found) | a wrong date in IT17 or on the page | the page dates the rule ("60 days after Gazette publication, mid-November 2026 at the earliest") and the build day re-reads it; "not legal advice" in the posts; the 1 Dec read moves it to "since <date>" (Critic: proof 5) |
| 9 | xale.in changes its pages often (/ai-crm was updated 25 Sep, then 8 Oct) | a quote that no longer matches xale.in | re-read /ai-crm, /ai-telecaller, /crm-automation, /call-routing-crm and /pricing on the build day; keep the saved copies with the date |
| 10 | Malayalam accuracy and token cost in delivery | a client build that underperforms or costs more than quoted | the 30-day pilot; tests on the client's own recordings, names and numbers; costs priced on Malayalam samples |
| 11 | The weekly URL budget | low-value AI posts take slots from higher-value IT posts | IT44 last or unscheduled; re-slot every Monday; IT16 and IT44 move only if round 3 raises them |
| 12 | Ten AI posts answer the same questions (Critic: SEO 4) | near-duplicates split queries while Google indexes a third of our URLs | §5.0's owner table; new H2s; `AI_POST_FAMILY` in code |
| 13 | Competing with xale.in | a marketlube.in page and a xale.in page split one search | rule 7 amended (D76): never targets xale.in's searches; Xale AI only as proof |
| 14 | The phone budget | the AI page past 10.5 screens at 390, the Work section past 1.3, or `/pricing`'s AI section past 1.3 (it measured 1.10 with five rows) | the phone crop (194 px), a short hook, one FAQ fewer; `/pricing`'s short proof line and detail line, with the H2 fallback; the panel on the Xale case study, with its own fallback crop; all measured in the muted pass (Critic: proof 22) |
| 15 | A second rewrite of copy push 25 just reviewed | regressions in reviewed copy | about constant length, re-derived "Old" strings, the sweep re-run |
| 16 | The new price row is mis-scoped | a quote below cost for a Malayalam voice assistant, or a buyer reading it as a phone line | in-app voice, one language, phone calls named as the voice agent's scope; a "from" price on the list's own rule; reviewed on 9 Jan 2027 |
| 17 | `/pricing` offers a price it doesn't print | JSON-LD and the page disagree | the id added to the fixed `ids` list; the new names lint (Critic: proof 2) |
| 18 | Google's Gemini 2.5 native-audio preview shuts down on 17 Nov 2026 | if Xale's live voice uses it, the screen could change | our copy never names a model; the screenshot is dated; nothing to change on our side (whether Xale uses it is unknown) |
| 19 | Cowork reads stop at a CAPTCHA, or round 3 merges phrases | missing evidence for §2.3 and §4.3 | defaults run; the first 8 searches are the ones that decide; merged twins are noted, as in rounds 1 and 2 |
| 20 | The schedule has no slack around FLOW (Critic: proof 24) | IT17 misses 12 Nov; founder approvals land late | IT17 and IT16 drafted during push 26; G31a, G31i, G31g and the mask approval asked before 2 Nov; IT17 dated by the Monday re-slot |

---

## Could not verify, and assumptions

- **Google's order** for every AI agent search is unread; every results-page reading here is Bing's index (DuckDuckGo and Bing, 9 Oct), about 2% of India's searches. N46 reads Google. The 3-to-6-month confidences in §3.3 are judgement (mine, and the SEO critic's where marked).
- **Whether Google has indexed `/services/ai-automation`,** and its Search Console row (D77's condition), are unknown until N46. The risk is inferred from check-up 3's result for `/services/web-development` ("URL is unknown to Google", 9 Oct).
- **Volumes:** the Kerala and Calicut builder wordings, IT17's and IT16's cost wordings, "malayalam ai chatbot for business", the bare "ai agent development company" and "ai chatbot development company", and the TRAI wordings are unmeasured (round 3). The forecast counts them as zero.
- **Trend readings:** Planner's trend columns come in bands in a no-spend account (the monthly columns are empty). Reading -99% as two bands and -90% as one is the plan's own assumption, applied to IT44 and to "ai business automation".
- **Founder-only facts:**
  - daily use of Xale AI by Xale's customers, and the Rust backend (neither is on xale.in);
  - whose workspace the screenshots show (G31a);
  - whether customers see the model picker (G31b);
  - whether Xale AI can answer incoming calls (G31e);
  - what Skymark's receptionist is (G27d).
- **Translations** of the screenshot's Malayalam are the proof stage's, to be checked by a native reader (G31i).
- **Phone heights** are computed, not measured:
  - the phone crop (194 px at 358 px wide) and the Work section's 1.25 screens;
  - `/pricing`'s AI section with six rows (the proof critic's estimate, 1.24 to 1.30 screens);
  - the Xale case study with its new chapter.

  The muted pass measures them.
- **Malayalam fonts:** the caption's Malayalam uses system fonts (assumption: they render on iOS, Android, macOS and Windows; the muted pass is Chromium only).
- **Unique facts** after the rewrite are estimated from the site stage's simulation; the real count comes from the snapshot build.
- **Legal and vendor facts:**
  - TRAI's Gazette date for the Third Amendment (still not found at 20:40 IST by the proof critic's search);
  - the UAE's official texts, and the Central Bank rule (read only through Pinsent Masons and Gulf News);
  - Meta's own rate cards (facts §8);
  - whether Bolna's ₹5.52 and Edesy's ₹4 plans include a phone line (IT17 confirms on the day; the model shows both cases).
- **Vendor prices** are as read on 9 Oct 2026 and are re-read on each post's day; dollars are at ₹96.6149 (FBIL, 9 Oct), re-converted on the day.
- **The forecast's inputs** are the IT plan's (a US click-through curve, assumed enquiry and close rates), plus my choice of tiers and first months.
- **The break-even model** assumes:
  - the build repaid over 24 months;
  - our care plan at its ₹10,000 floor;
  - the build's per-minute cost spread from a 3,000-minute month;
  - Plivo's ₹0.38 added to plans whose pages leave out the phone line.
- **The new row's** 2.5 person-months is my estimate; no Gulf floor was read for a voice-capable assistant.
- **Directory categories** (N49) are named from the URLs in our captures; their free tiers, terms and whether F6S accepts agency profiles weren't checked. The effect of Business Profile services is an assumption.
- **xale.in's link:** our saved copies and the SEO critic's curl read server HTML only. A script-inserted link, or an older page Google crawled, would explain Search Console's referring pages.
- **Push timing** (push 26 from 26 Oct or after 24b's first cut; push 27a after it, live about 10 to 11 Nov; one heavy build at a time on the 8 GB Mac) is the trackers' plan, not a commitment. Whether the build Mac travels to FLOW is unknown.
- **D58's threshold** (2 shared URLs or fewer means two intents) is borrowed from the web split and applied here by analogy, counting firm pages only (Critic: SEO 8).

## Files

In `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/ai-agents-plan/`:
- **The plan:** `plan.md` (this file, revision 2) and `plan-v1.md` (revision 1, unchanged).
- **The prompts:** `cowork-kp-round3.md` (N45) and `cowork-google-ai-agents.md` (N46).
- **The critiques:** `critique-seo.md` (with `critique-seo-tools/` and `critique-seo-raw/`) and `critique-proof.md` (with `critique-proof-tools/`).
- **The research it rests on:** `proof.md`, `serp.md`, `serp.csv`, `demand.md`, `clusters.csv`, `site.md`, `facts.md`, with their tool folders.
- **`plan-tools/` (revision 1):**
  - `measure.py`, `strings.txt` and `measure.out`;
  - `overlap.py` and `overlap.out`;
  - `forecast_ai.py` and `forecast_ai.out`;
  - `breakeven.py` and `breakeven.out`.
- **`revise-tools/` (revision 2):**
  - `strings-r2.txt` and `measure-r2.out` (every new title, meta and heading; all OK);
  - `copy-r2.txt`, `claims_regex.mjs` and `claims_regex.out` (the widened AI-claims pattern against 28 negatives and all 49 new copy strings; all OK);
  - `forecast_r2.py`, `forecast_r2.out` and `forecast_r2_B.out` (the forecast with revision 2's inputs, and variant B);
  - `breakeven_r2.py` and `breakeven_r2.out` (IT17's model, like for like);
  - `h2family_r2.mjs` and `h2family_r2.out` (push 25's H2-family test on revision 2's AI post family: no alike pairs);
  - `ai_family_overlap.mjs` and `ai_family_overlap.out` (push 25's 8-word overlap over the live AI posts: worst 1.4%);
  - `masks/` (masked previews: the full frame with masks, the phone crop, the panel crop; the unmasked check image was deleted).
- **Working files:** `plan-parts/` (revision 1's pieces and the round 3 prompt's source) and `revise-parts/` (this revision's pieces).
