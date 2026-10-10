# AI agents on marketlube.in: the plan to rank (T21, push 27 with N37)

**Plan, 9 Oct 2026, about 18:45 to 20:20 IST. Research only:** nothing in `/Users/althameem/Marketlube website`, its worktrees, the live sites or any account was changed, and this stage made no web requests. It is built from the five research files in this folder (`proof.md`, `serp.md` with `serp.csv`, `demand.md` with `clusters.csv`, `site.md`, `facts.md`), read in full, and from the IT plan (`docs/research/it-services-2026-10-09/plan.md`, revision 2 with its round 2 line: §2b.4, §5 rule 1, §5.8, §5.13, §6.1, §9.2, §12, §14, §15, §17.4.6, §17.11), the round 2 README and `volumes-round2.csv`, round 1's files, `docs/research/it-founder-answers-2026-10-08.md` (rounds 1 to 3, the follow-up and the screenshots), CONSENT-REGISTER, SEO-KEYWORDS, SEO-PRACTICES and CONTENT-AUTHORING as push 25 leaves them (worktree `it-25` at `5b5cbc5`, read only), TASKS (9 Oct, 18:15), the logistics plan (revision 2) and push 25's `services.ts`, `prices.ts` and `scripts/lib/it-lint.mjs`.

**New calculations** (all in `plan-tools/`, run with `python3 -I`): `measure.py` and `strings.txt` (every title and meta below, the site's own rule; output in `measure.out` and §4.5), `overlap.py` (results-page overlap between the AI searches; `overlap.out`), `forecast_ai.py` (the IT plan's forecast method on push 27's new rows; `forecast_ai.out`) and `breakeven.py` (IT17's build-or-subscribe arithmetic; `breakeven.out`).

**Labels**, as the site uses them: "as xale.in describes it" (xale.in's words, read 9 Oct 2026, saved in `proof-raw/xale/` and `raw-xale/`), "reported by our team" (the founder's words), "our screenshot" (a screen our team captured, dated), "Xale's own figures", "demo data", "Sample screen" (made-up data). Volumes are Keyword Planner ranges, never counts. Every results-page reading is **web search (Bing's index through DuckDuckGo and Bing, 9 Oct), not Google's order**, unless it says Google. "(assumption)" marks what I could not check. Proof IDs (AG-P, AG-X, AG-Q) are `proof.md`'s; facts sections (facts §n) are `facts.md`'s.

**IDs** (free in TASKS, FOUNDER-CHECKLIST and the rank tracker at 18:30): decisions **D75 to D81**; founder-only items **G31a to G31j**; next-up rows **N45 to N48**; known issue **K29** (TASKS' list; the rank tracker's own K29 is a different row); rank-tracker rows **K171 to K180** and **P06**; post registry **IT44** (the first of the reserved range, for a phrase round 2 measured at 100 to 1K). IT16, IT17 and IT10 keep their IT plan IDs. Existing items used: D58, D61, D66, D67, D68, D69, G27d, G27e, G27k, N30, N37.

---

## 1. In one minute

1. **The AI agent searches with volume are product searches, and neither of our sites can win them in 12 months.** "ai calling agent", "ai receptionist" (up 900% year on year) and "ai voice agent" are 1K to 10K a month in India; page 1 is self-serve software with per-minute or monthly prices, a demo call and FAQ markup. Posts catch their long tails: **IT17** "AI Calling Agent Cost in India: Build or Subscribe?" and **IT16** "AI Receptionist in India: What It Does and Costs". "ai telecaller" stays xale.in's.
2. **The buyers who want a builder search "Kerala" and "Calicut", and that field is weak.** Out-of-state firms' Kerala pages and small local firms; of 10 pages from 9 Kerala builders, none shows Malayalam script, only one prints prices, none mentions TRAI, DPDP or consent. None of these wordings is measured yet (round 3 measures them).
3. **No new money page now: `/services/ai-automation` becomes the AI agents home (D75).** On Bing, "ai agent development company in kerala" shares 4 of its 10 URLs with "ai development company in kerala", which this page already owns; by D58's own test (two pages only if page 1 shares 2 URLs or fewer) that is one intent. A new page would also fail its proof gate (1 distinct subject of 3), the 80% indexing line (34 of 118 indexed) and the demand bar (no agent build wording at 100 to 1K in Kerala). It is rewritten at constant length, retitled "AI Agent and Automation Company in Calicut, Kerala" if its Search Console row allows (D77), and shows the founder's real Malayalam voice screen. A dedicated `/services/ai-agent-development` is specified and waits on five triggers (§4.3).
4. **Malayalam is the edge on the Kerala and Malayalam searches, and stops there.** No page in 100 read shows a real Malayalam AI screen from a live deployment; ours would be the only one. It doesn't move the product heads, the Gulf (buyers ask for Arabic and local hosting) or the fading consumer search "malayalam ai chatbot" (Rs 29 bid, down 99% on three months). **IT44** "Malayalam AI Chatbot for Your Business Data" carries it as a post, last in the queue.
5. **Posts, inside the pace rule (2 new URLs a week for the whole site while under 70% indexed):** IT17 (Thu 12 Nov), IT10 AI automation examples moved into this push (D80; Thu 19 Nov), IT16 (Tue 1 Dec; names no client until G27d, D81), IT44 (Tue 8 Dec). WhatsApp AI agents get no new post: C3 already owns the business angle and Meta's rules, so it is refreshed, and N37's WhatsApp FAQ goes on the AI page.
6. **One new price row (D78):** an assistant that answers from your own data by chat and by voice, in English or Malayalam, from ₹2.5 lakh (AED 13,000), 6 to 8 weeks, because the founder's proof is exactly that product and the ₹1.5 lakh row doesn't include voice.
7. **What it's worth from search, honestly:** with the IT plan's own method, push 27's new rows add **about 0.03 to 0.2 enquiries and 84 to 377 clicks in 12 months** (conservative scenario to base median), on top of the IT plan's AI rows (0.8 enquiries, 449 clicks, scenario mid). The case for push 27 is proof and conversion on a page that outreach and AI answers can point to, and the readiness to open a dedicated page or a marketlube.ae AI page when demand and proof arrive (§8).
8. **Founder, about 30 minutes:** D75 to D81 (defaults run), G31a to G31j (whose workspace the screenshots show; Rust; the incoming-call question; a short recording), and the open G27d (Skymark's receptionist) and G27k (a client AI build we may name).

---

## 2. Demand

### 2.1 What we chase, and who owns it

Values are the demand stage's (the IT plan's formula: searches × top-of-page bid × intent factor × proof fit, in INR lakh; an index for ordering work, never money). Total for all AI agent demand: **20.92**; for scale, the IT plan's Kerala web row alone is 10.3.

| Cluster (demand stage) | Measured (India · Kerala · UAE; top bid India) | Value | Owner in this plan | Why |
|---|---|---|---|---|
| P-WA: WhatsApp AI agents and chatbots | "whatsapp chatbot" and "whatsapp ai chatbot" 1K to 10K India; "whatsapp ai agent" 100 to 1K · 10 to 100 · 10 to 100 (Rs 135; UAE Rs 767; latest month down 90% on three) | 2.84 | C3 refresh (`whatsapp-ai-chatbot-business`); the AI page's WhatsApp FAQ (N37) | Meta's own pages hold 4 of the top 10 for "whatsapp ai agent" (#1, #5, #6, #7); C3 already covers Meta's §4.7 and costs |
| L-AUTO: AI automation examples, business automation | "ai automation examples" 100 to 1K India (Rs 110, up 900% year on year); "ai business automation" 100 to 1K (Rs 494) | 2.42 | IT10 (moved into push 27, D80); CP1 | the largest learn value; IT10 tells the systems we built |
| C-AI: AI cost | "ai chatbot development cost", "ai development cost", "chat bot pricing" 100 to 1K India | 1.35 | N3 refresh (only for the new price row) | N3 prints our AI prices from push 25 (10 Oct) |
| L-AGENTS: AI agents for business | "ai agents for business" 100 to 1K (Rs 387; Kerala Rs 572); "ai chatbot for business" 100 to 1K | 1.19 | C6 (unchanged; optional link to IT17) | C6 owns it |
| P-CALLING: ai calling agent | 1K to 10K · 10 to 100 · 10 to 100 (Rs 401; UAE Rs 2,279) | 1.00 | **IT17** | product head; the cost and rules long tail is a post's job |
| P-VOICE: ai voice agent, voice bots | "ai voice agent" 1K to 10K (Rs 302); "ai voice bot" 100 to 1K | 0.87 | the AI page's voice deliverable (builder wording); IT17 | the bare head stays xale.in's by rule 7 (D76 keeps that) |
| P-RECEPTION: ai receptionist | 1K to 10K (up 900% year on year) · 10 to 100 · 10 to 100 (Rs 249); "ai phone answering service" 10 to 100 (Rs 1,019) | 0.43 | **IT16** | 10 of 10 results are receptionist products |
| B-AIDEV@KL, B-AUTO@KL, B-AGENT@KL, B-CHATBOT@KL, B-VOICE@KL, B-WA@KL, H-AI-KL | bare "ai development company" 100 to 1K in Kerala (Rs 168), "ai developers" 100 to 1K (Rs 101), the "ai automation" pool 100 to 1K (Rs 84); "ai agent development" 10 to 100 in Kerala (Rs 125); every Kerala-named AI wording has no data | 0.27 together | `/services/ai-automation` | the only build searches with Kerala-located demand; the page owns them today |
| LANG-ML: Malayalam | "malayalam ai chatbot" 100 to 1K in India **and** in Kerala (Rs 29; competition 15; latest month down 99% on three; down 90% year on year); "malayalam voice bot" no data | 0.01 | **IT44**; proof and wording on the AI page | a consumer search that has faded; strong proof, weak keyword |
| P-AICRM, P-TELECALLER | "ai crm" 100 to 1K (Rs 387); "ai telecaller" 100 to 1K (Rs 432) | 0.42 | xale.in | product searches for Xale's own pages |
| B-AIDEV@UAE and the other UAE build rows | bare UAE build heads 100 to 1K (Rs 585 to 1,723) | 5.64 | marketlube.ae (gated: D42, D48) | the largest block; no UAE AI proof |

**Split of the 20.92:** posts we have or plan 12.6 (60%), marketlube.ae 5.64 (gated), skipped 1.97, xale.in 0.42, the AI page's Kerala rows 0.27, measure or hold 0.07.

### 2.2 What we don't chase, and why

- **The bare heads as money pages** ("ai calling agent", "ai receptionist", "ai voice agent", "whatsapp ai chatbot"): buyers expect a subscription; our offer is a build. Posts only.
- **India-wide builder lists** ("ai agent development company india", "ai chatbot development company in india"): lists and directories hold page 1; the route is directory profiles with AI categories (D4), not a page. Counted nationally the build heads would be worth about 83 (demand §8.1); the IT plan's rule (SEO-KEYWORDS §3) skips national heads, and this plan keeps the rule.
- **Vertical products** ("ai receptionist for clinics", "ai calling agent for real estate india"): no clinic or real-estate AI proof.
- **Gulf** ("ai agent development company dubai", "ai voice agent in uae"): buyers ask for Arabic, local hosting and PDPL; no Gulf AI build; rule 4 sends Dubai service intents to marketlube.ae.
- **"ai business analytics"** (100 to 1K, learning: BI vendors and courses) and **"ai proposal generator"** (held: ReelsBuddy's tool is never called AI until G27e).

### 2.3 What round 3 decides (N45; the 80-phrase list of §10.1), with thresholds

Round 3 runs before push 27a's copy freezes. Each hypothesis has a pass mark and what passing changes; until it runs, the "fail" column is the default.

| # | Hypothesis | Phrases (round 3 set) | Pass mark | If it passes | If it fails (default) |
|---|---|---|---|---|---|
| H1 | Agent builders are searched as a service | "ai agent development company", "custom ai agent development", "ai agent development services", "ai voice agent development company" (A, B) | any at **100 to 1K in India** with a bid, and Kerala at 10 to 100 or more | leg 2 of the agents page's five triggers passes (§4.3) | the AI page stays the home; no page |
| H2 | The Kerala and Calicut builder wordings exist | "ai agent development company in kerala", "ai chatbot development company in kerala", "ai chatbot development company in calicut", "ai development company in calicut", "ai agency in kerala", "conversational ai company in kerala" (A, B) | **10 to 100 or more** in India (they are Kerala-named, so the India location measures them) | K172 moves from P3 to P2 (K171 and K173 start at P2 as the most winnable); the AI page's FAQ wording is confirmed | the wordings stay as copy; K171 to K173 are noted "no data, tracked to show" |
| H3 | IT17's cost wording is searched | "ai calling agent price in india", "ai calling agent cost", "ai voice agent cost", "ai voice agent pricing" (E) | the highest at **10 to 100 or more** | that phrase becomes IT17's `keyword`; at 100 to 1K, IT17 stays first in the AI queue | IT17 keeps "ai calling agent cost in india" (Google suggest's wording) |
| H4 | IT16's long tail | "ai receptionist india", "ai receptionist cost", "ai receptionist for small business", "ai virtual receptionist" (C, E) | the highest at **10 to 100 or more** | it becomes IT16's secondary keyword and its first H2's wording | IT16 keeps "ai receptionist" with "ai phone answering service" |
| H5 | A Malayalam **business** wording has buyers | "malayalam chatbot for business", "malayalam ai assistant", "malayalam ai voice agent", "malayalam voice ai", "ai calling agent malayalam", "malayalam ai calling agent", "ai telecaller malayalam", plus the Manglish and Malayalam-script probes (G) | any at **100 to 1K in Kerala with a top bid above Rs 100** | IT44 re-keys to it; the AI page gets that wording in a deliverable title | IT44 stays on "malayalam ai chatbot"; Malayalam stays proof |
| H6 | Owners search for "ask your data" | "ai crm assistant", "ai sales analytics", "ai call analytics", "ai assistant for sales team", "ai assistant for business owner" (F) | any at **100 to 1K in India** | a candidate post (IT45 or later) on asking your sales data | a section in IT44 |
| H7 | WhatsApp agent wording | "whatsapp ai agent for business", "whatsapp ai chatbot for business", "whatsapp chatbot development" (D) | the highest at **100 to 1K in India** | C3's H2 and the AI page's WhatsApp deliverable take it | C3 takes "whatsapp ai agent" (measured) |
| H8 | Education AI agents are a search | "ai calling agent for education", "ai calling agent for study abroad" (H) | **100 to 1K in India** | a candidate post with Xale's education proof | a section on `/industries/education` at most |
| H9 | Sales or support agents | "ai sales agent", "ai sales agent india", "ai customer service agent", "ai customer support agent" (C) | **100 to 1K in India** and a first-party element on file | a candidate post (IT45 or later) | nothing |
| H10 | UAE wording | "ai calling agent dubai", "ai voice agent in uae", "ai receptionist dubai" (I) | recorded only | marketlube.ae's AI page wording when D42 and D48 open it | nothing on .in |
| H11 | N3's own keyword | "ai automation cost in india" (E) | any figure | N3's measured row | N3 unchanged |

**Naming:** the IT plan reserved "a November round-3 Discover run" for IT44 onward; this list becomes round 3, so that run becomes **round 4** (one line in SEO-BLOG-PLAN's Wave 4 note and TASKS).

---

## 3. Competition, and where we win first

### 3.1 Who holds the results (serp.md; 27 searches, 754 results, 100 pages read; Bing's index, 9 Oct)

- **Product heads.** "ai calling agent": global platforms (Retell, Synthflow, ElevenLabs, Autocalls, CallFluent) and lists; Bolna the one Indian product. "ai receptionist": 10 of 10 global receptionist products. "ai voice agent": Vapi, Sarvam, Retell, Bolna and lists. "ai telecaller": Indian per-minute products (Voicense ₹2 a minute, NextGen ₹2 to ₹3, Resonera ₹5,499 a month plus ₹5 a minute). Indian pages print ₹1.5 to ₹12 a minute (most ₹2 to ₹6) or ₹799 to ₹21,999 a month, offer a demo call, and carry compliance words and FAQ markup. Agency pages appear only at #9 or #10 (Wavexcel, KriraAI, DigiBrood, Scalify Labs).
- **Kerala and Calicut builder searches.** "ai agent development company in kerala": KriraAI (Gujarat) at #1 and #4, Dharmsy's programmatic pages, SoftUs (Surat), Intertoons and LoopGen (Kochi), Digital Nisar, F6S and TechBehemoths. "ai chatbot development company in calicut": the most local page 1 of the 27, six Calicut or Kozhikode firms (Logiolegion #1 with prices, Acube, MAC25AI, PravySoft, WexorAI, Digital Nisar) and three directories. None of the 10 Kerala builder pages read shows Malayalam script or mentions TRAI, DPDP or consent; one prints prices.
- **Google's nearby reads** (Cowork, 9 Oct, Kozhikode, signed in, not personalised): "ai development company in kerala" and "ai automation company in kerala" show Kerala firms and directories (DesignRush, Globify, F6S, Drema, Acube, Dotcod, TopDevelopers, Codoai, Fixnhour; Voleergo, Klikto, Progbiz, LinkedIn), with an AI Overview on both and a map pack on the second. marketlube.in is outside the top 9 for both. Google's order for the agent wordings is unread (N46 reads it).
- **Malayalam searches.** "ai voice agent kerala" and "malayalam ai voice agent": national vendors' language and state pages (Edesy 9 of the 270 results, Botify, Rootle, SvaraCall, CallIntel, Bolcho, OnDial, Omixo) and text-to-speech tools; none Kerala-based, none naming a Kerala client. Edesy plays a Malayalam education-admission sample call from Google Drive without saying whose deployment it is: Xale's own field. "malayalam ai chatbot": consumer chat apps (Malayalam.Ai, Engane.AI, YesChat, AskBharat, Gemini).
- **xale.in and marketlube.in appear in none of the 754 results.**

### 3.2 Results-page overlap (`plan-tools/overlap.py`; top 10s; Bing's 8 Oct captures for the two IT-plan searches, DuckDuckGo's 9 Oct captures for the rest)

| Pair | Shared URLs of 10 | Shared domains | Reading |
|---|---|---|---|
| "ai agent development company in kerala" × "ai development company in kerala" | **4** | f6s, kriraai, loopgentechnologies, techbehemoths | one intent family; the AI page owns the second (question H2, K140) |
| "ai agent development company in kerala" × "ai automation company in kerala" | 2 | f6s, techbehemoths | borderline |
| "ai development company in kerala" × "ai automation company in kerala" | 3 | f6s, goodfirms, techbehemoths | one family; on Google the pair shares **5 of 9 domains** |
| "ai agent development company in kerala" × "ai chatbot development company in kerala" | 1 | 4 (intertoons, loopgen, softus, techbehemoths) | same firms, different pages |
| "ai chatbot development company in calicut" × any Kerala search | 0 | up to 3 (dharmsy, digitalnisar, f6s with the agent search); acube and f6s with Google's two reads | the Calicut local field is its own |
| Any Kerala builder search × "ai calling agent", "ai receptionist", "ai voice agent", "ai telecaller", "whatsapp ai agent", "malayalam ai chatbot" | **0** | 0 | product and builder intents never meet |
| "ai voice agent kerala" × "malayalam ai voice agent" | 3 | bolchoai, edesy, rootle | one intent: one section and one post serve both |
| "ai calling agent" × "ai voice agent" | 2 | bolna, retellai | close product twins |

Bing and DuckDuckGo shared 9.8 of 10 URLs on average, so they are one signal (about 2% of India's searches). The test that matters is Google's (N46), with D58's threshold: **two pages only when Google's page 1s share 2 URLs or fewer.**

### 3.3 Where we win first (3 to 6 months; my confidence, from Bing plus Google's two nearby reads)

| Order | Search | Why | What it needs | Where | Confidence |
|---|---|---|---|---|---|
| 1 | ai chatbot development company in calicut | six small local firms and directories; no Malayalam proof, no rules line, one price list | the wording once (FAQ), the real screen, prices, the Business Profile | AI page | high on Bing; medium on Google (a local pack is likely, assumption) |
| 2 | ai agent development company in kerala | out-of-state programmatic pages with no prices, proof or rules on Bing; Kerala firms on Google's nearby reads | "AI agent" in the title (D77) and FAQ, the screen, prices, the rules line | AI page | medium-high |
| 3 | ai chatbot development company in kerala | 4 Kerala firms of 10, one unverified | the same | AI page | medium-high |
| 4 | ai voice agent kerala; malayalam ai voice agent | vendors' language pages with no deployment proof | the voice deliverable and Malayalam FAQ with the real screen, the `ai-voice` price, TRAI and DPDP | AI page, then IT17 and IT44 | medium |
| 5 | ai calling agent price in india | seven vendors' cost guides; none prices a custom build against plans with a builder's own list | IT17's build-or-subscribe model | IT17 | medium-low (crowded, fresh) |
| 6 | malayalam ai chatbot | measured, thin consumer pages; real business screens stand out | IT44 | IT44 | low-medium (few buyers) |
| 7 | whatsapp ai agent | Meta's own pages lead; lists and guides | C3's refresh | C3 | low |

### 3.4 Malayalam: how far the edge carries

**Where it carries.** Every Kerala and Malayalam search above, and the buyer's decision after the click:
- the only real, dated Malayalam AI screens in all eight Malayalam and Kerala searches (the founder's voice screen: Xale AI answering "which employee made the most calls today?" in Malayalam, with Assistant and Telecaller modes in one interface);
- everyday Malayalam with English words ("calls", "employee") on that screen, which product pages only claim as "Manglish" or code-mixing;
- an office in Calicut (HiLITE Business Park), against out-of-state firms' Kerala pages and Decipher's "We do not run a Kochi office";
- a build price beside the running cost, and the TRAI, DPDP and consent line that no Kerala builder prints.

**Where it stops.**
1. **The product heads.** A Malayalam screen doesn't turn "ai calling agent" or "ai receptionist" into a build search; those buyers compare per-minute plans.
2. **The Gulf.** UAE pages sell Arabic, local hosting and PDPL; Malayalam helps only Kerala businesses calling Gulf-based families (xale.in: the telecaller knows "the hours a parent working in the Gulf can actually talk"), which is a use case, not a search.
3. **"malayalam ai chatbot" is consumer demand that has faded** (Rs 29; down 99% on three months). It brings readers, not buyers.
4. **The proof is one product in one vertical**, education, and it is ours (Xale AI). Third parties describe none of it (six web searches and a Play search found nothing).
5. **Malayalam is also a delivery risk:** in AI4Bharat's 2023 Vistaar benchmark the same model averaged 32.3% word errors in Malayalam against 13.6% in Hindi; Malayalam text takes 1.95 times the tokens of English on OpenAI's current tokenizer (our count on FLORES-200, facts §4.2). The edge holds only if every flow is tested on the client's own recordings, names and numbers, and priced on Malayalam samples.

So Malayalam carries the Kerala builder searches, the Malayalam long tail (unmeasured, likely 10 to 100 a month each, assumption) and conversion; it does not carry national heads or the Gulf.

---

## 4. The page decision

### 4.1 One page now: `/services/ai-automation` becomes the AI agents home (D75)

**The choice.** (a) a new `/services/ai-agent-development` beside the AI page; (b) the AI page reworked as the agents home; (c) both, with a split of queries. **Push 27 does (b). (a) is specified now (§4.3) and opens only on five triggers, at which point the split of §4.3 applies.**

**Why, leg by leg** (SEO-PRACTICES §2.3 asks for all four: a distinct intent, dedicated pages ranking for it, 3 or more real proof points, 700 or more words that don't repeat the parent):

| Test | (a) a new agents page today | Evidence |
|---|---|---|
| Distinct intent | **fails** | "ai agent development company in kerala" shares 4 of 10 URLs with "ai development company in kerala" (Bing), the AI page's own question H2 (K140); D58's threshold for two pages is 2 or fewer. On Google, "ai development" and "ai automation company in kerala" share 5 of 9 domains. The product heads share 0 URLs with any builder search, so they can't be this page's intent either |
| Dedicated pages rank | passes on Bing | agency pages hold the Kerala and Calicut builder searches; Google unread for the agent wording (N46) |
| 3 real proof points | **fails: 1 of 3** | Xale AI counts once (assistant, telecaller and chat-built automations are modes of one product; push 25 counts Xale's modules once on the ERP page). Skymark's receptionist waits on G27d and may never sit on a `proofGate` page as "we have in place" (IT plan §8 item 6); ReelsBuddy's tool isn't AI until G27e; no client AI build and no WhatsApp AI agent are on file (G27k) |
| 700 words not repeating the parent | passable | site §3.3: a 1,346-word draft overlaps the AI page by 1.3%, with 7 facts of its own once the voice deliverable moves |
| Demand bar (IT plan §5.13) | **fails** | no agent build wording at 100 to 1K in Kerala; "ai voice agent development" and "ai voice agent company" are 10 to 100 (round 2) |
| Indexing (scorecard) | **fails** | new money pages wait for 80% indexed; 34 of 118 on 4 Oct; D67's waiver covers push 25's three pages only |
| Code | two gaps | `serviceProof()` keys notes by `href`, so three Xale notes would count as 3 subjects; a page held only by `proofGate` is in neither `validate-posts`' `GATED` list nor `LinkedText`'s `isHeldHref`, so links to it would reach a noindex page unflagged (K29) |

(b) needs none of these: no new URL (no weekly slot, no 80% line, no tile, no stat change), no `proofGate`, and the page is already the home of Xale AI, Xale's telecaller and Skymark's receptionist (push 25). Shipping (a) noindex now would add an 18th service to the stats, a tenth Build tile and an entry in `/services`' ItemList (every service is listed until 24b-2), all for a page held out of search.

### 4.2 `/services/ai-automation`, reworked (push 27a)

**A rewrite at constant length:** today's agent-related blocks are replaced, not appended (site §4.2: 1,743 visible words today; the simulated rewrite 1,735; appending would give 2,212).

| Field | Spec |
|---|---|
| URL | `/services/ai-automation` (unchanged; no redirect) |
| Title | **D77:** "AI Agent and Automation Company in Calicut, Kerala" (50; renders on its own) **if** on the build day the page's own Search Console row shows no top-20 position and fewer than 20 impressions in 28 days (push 25's retitle condition); otherwise unchanged, "AI Automation Company in Calicut, Kerala" (40; renders 53 with the suffix). The SEO-KEYWORDS row's title changes in the same commit (the lint's `keyword-title` check) |
| H1 | (b2) "AI agent and automation company in Calicut, Kerala" (50); (b1) unchanged |
| Meta | (b2, 155) "AI agent and automation company in Calicut, Kerala: voice agents, WhatsApp chatbots and Malayalam assistants, from the team that built Xale AI. Let's talk." · (b1, 158) "AI automation company in Calicut, Kerala: voice agents, WhatsApp chatbots and Malayalam assistants on your data, from the team that built Xale AI. Let's talk." |
| Keyword | (b2) "AI agent and automation company Kerala", a logged primary-keyword change (PRACTICES §10); K50's note records the change and its date. (b1) unchanged |
| Name, nav (optional, b2 only) | "AI Agents & Automation" (22), checked in the bento and nav at 390, 768, 1280 and 1440 px; the poster word "Automated." and the tile's "Workflows." may stay |
| `short` | "AI agents and workflows that take calls, answer chats and do the routine work." |
| Capsule (`summary`) | below |
| Question H2 (`includedTitle`) | **kept:** "Which jobs can an AI development company in Kerala take off your team?" (K140's phrase; push 25's eight shapes stay intact) |
| H2 outline (the service template's order) | the overview statement (the intro's hook, below) · the question H2 with six deliverables as H3s · "Five steps. No surprises." · "Work that proves it." · "Read this before you brief us." · "Questions, answered." (8 questions as H3s) · the closing line. No second content H2 without a template change |
| Deliverables (H3s, agents first) | 1 "AI voice agents and receptionists" (rewritten) · 2 "Malayalam assistants on your own data" (merges "AI assistants on your own data" and "Reports that answer back") · 3 "WhatsApp AI agents, with a person taking over" (replaces "WhatsApp automations, with a person taking over") · 4 "Rules drafted from plain words, logged and retried" (merges "Logs, retries and approvals" with AG-P8) · 5 "Back-office workflows" (kept) · 6 "Leads between your tools" (kept). Seven become six |
| Work that proves it | the founder's **voice screen** (real, our screenshot; `RealScreen`, §4.2.3) first; the Xale, ReelsBuddy and DiYES cards as today; the "Also from our team" note for Skymark (unchanged, D66); push 25's labelled `ai-step-approval` sample stays (one sample per page). Captions leave no doubt which image is real and which is a sample |
| Facts only this page has | Xale AI's description as xale.in gives it (AG-P1, P2, P3, P6, P7, P14, P15, P16; read on the build day), the daily-use line (AG-P20, reported by our team), Skymark's receptionist (AG-P25), the real voice screen dated 9 October 2026, TRAI's amendment of 18 September 2026 (A2P calls), Meta's §4.7 (last modified 23 September 2026), Xale's 26 automation actions, our six AI prices. **Unique-facts lint:** 10 today; re-run `site-tools/facts.mjs` on the snapshot; at least 5 required, about 12 to 14 expected (site §4.2) |
| Prices (`priceIds`) | `ai-workflow`, `ai-step`, `ai-whatsapp`, `ai-assistant`, `ai-voice`, and the new `ai-voice-assistant` (D78): each printed in ₹ and AED on the page (push 25's `e1aeeee` test), through `rs()`, `gulf()` and `gulfNum()` |
| FAQs (8; none marked up: each states our prices or answers about hiring us) | 1 "What should you ask an AI automation agency before you hire one?" (kept; K51) · 2 "What do AI agents and automations cost with you?" (rewritten) · 3 "Do you build AI agents and chatbots in Kerala?" (rewritten; fixes push 25's wording risk) · 4 "Do you build WhatsApp AI agents?" (new; N37) · 5 "Can an AI agent speak Malayalam on a phone call?" (replaces the Malayalam FAQ) · 6 "How does a person stay in control?" (kept; AG-P28) · 7 "Who owns the automations and the data?" (kept) · 8 "Do you offer AI consulting before a build?" (push 22's, kept). Removed: "How do we start?" and "What do you need from us?" (the process and intro carry them). 9 become 8, which also brings the FAQ section from 1.22 toward 1.1 screens at 390 |
| Schema | unchanged in kind: `Service` (`@id …#service`, `alternateName` = the keyword), an `OfferCatalog` of the six deliverables, `offers` from the six `priceIds` (INR for India, AED for the UAE), `BreadcrumbList`. No `FAQPage` (no informational answers), no `Product`, rating or review. The real screen is an image with a caption, not markup |
| Reading list (`reading.ts`) | picks IT17, IT16, IT44, C6 (each shows on its day); fallbacks CP1, C8, N3 (today's other picks) |
| Links out | xale.in/ai-telecaller (voice deliverable), the Xale AI film `?film=xale-call-audit-ai` (assistant deliverable), xale.in/ai-crm (Malayalam FAQ), C3 (WhatsApp FAQ and deliverable), C6 (Kerala FAQ), N3 (cost FAQ), `/services/erp-development`, `/services/crm-development`, `/case-studies/xale`, `/people/althameem-ali#topic-ai`, and IT17, IT16, IT44 (plain text until their days) |
| Links in | CRM page "AI features" (now linked), ERP page's AI pointer, `/pricing`'s AI section, the Kerala page, `/business-consultation`, Althameem's page (`aiProof`), the home FAQ, the Xale case study, C6, CP1, C3, C8, `dpdp-compliance-checklist`, N3, C1, C7, `ai-lead-scoring`, `whatsapp-crm-guide`, B11; IT17, IT16, IT44 and IT10 (first money link within 150 words) |
| Phone | 9.94 of 10.5 screens at 390 after push 25; the voice screen adds about 0.20 screens plus a three-line caption (about 0.07), inside the Work section (0.89 to about 1.16, under the audit's 1.3; over MOBILE-DESIGN-PLAN's 1.0 target); the FAQ loses one question. About 10.1 screens (computed, not measured: the muted pass measures it) |
| Words | about 1,735 visible words (constant length) |

#### 4.2.1 Copy drafts (plain English; every Xale fact quoted as xale.in or the register words it; re-read xale.in/ai-crm and /ai-telecaller on the build day)

**Capsule (b2):** "Marketlube is an AI agent and automation company in Calicut, Kerala, and a growth partner since 2022. We build AI voice agents, WhatsApp chatbots and assistants that answer from your own data in Malayalam or English, with the logged workflows around them and a person approving anything AI writes for your customers. The proof is software our own team built: Xale AI, inside Xale CRM, answers a team's questions about its calls and reports by chat or on a live voice call that speaks Malayalam by default, as xale.in describes it." (Under (b1) the first sentence keeps "an AI automation company".)

**The overview statement (the intro's first sentence, rendered as the H2):** "The phone rings after hours, the same WhatsApp questions arrive all day, and the day's numbers wait for someone to build a report." The intro's other two paragraphs keep push 25's "rules first, AI where it pays, a person approves" paragraph and a shorter proof paragraph (Xale CRM, made by Xale Private Limited and built by the team behind Marketlube; its logged automations; ReelsBuddy's ERP; DiYES's tagged enquiries). Xale AI's details leave the intro for deliverables 1 and 2.

**Deliverable 1, "AI voice agents and receptionists"** (link "an AI voice agent built into Xale CRM" → xale.in/ai-telecaller): "An AI that answers incoming calls, or takes a first call a person starts, says up front that it is an AI, writes the note and the callback, and hands the caller to a person when asked. Xale's telecaller is an AI voice agent built into Xale CRM that runs the call in Malayalam or English, as xale.in describes it: someone on the team opens it on one student and hands the phone over, "a call with that person, not a list being dialled". We have an AI receptionist in place for Skymark Education (reported by our team). Under TRAI's amendment of 18 September 2026, calls an application places are A2P calls that a business must declare to its telecom provider in advance, and call recordings fall under the DPDP Act, so we agree each call flow's consent, recording notice and number series with you before it goes live." (AG-P14 word for word, AG-P15, AG-P16, AG-P25 word for word, AG-P29 with facts §1.3; never "TRAI compliant".)

**Deliverable 2, "Malayalam assistants on your own data"** (link "watch Xale AI answer by voice" → the film, as today): "Ask your own records in plain words, by voice or chat, and get the number, the list or the chart, with the filters it used shown so any figure can be checked. Xale AI does this inside Xale CRM: on a live voice call it speaks Malayalam by default, with English a click away, and it answers lead and follow-up questions only from what the person asking may see, as xale.in describes it. Xale's customers use it every day, by text or by voice (reported by our team): watch Xale AI answer by voice." (AG-P1, P2, P5's qualifier kept, P6, P20; no count, no "all", no customer names.)

**Deliverable 3, "WhatsApp AI agents, with a person taking over"** (link "what Meta allows" → C3): "Replies, updates and reminders on the official WhatsApp Business API, from a menu bot to an assistant that answers from your own records, with a person stepping in from a shared inbox whenever a chat needs one. Meta's terms allow a business's own assistant and bar AI providers whose chatbot is the product itself (section 4.7, last modified 23 September 2026), as our guide to what Meta allows explains. When a counsellor marks an offer letter received, Xale messages the student on WhatsApp and email by itself: a rule, not AI." (facts §3.1; AG-X10 respected: no Xale WhatsApp AI claim.)

**Deliverable 4, "Rules drafted from plain words, logged and retried":** "Describe a rule in plain English or Malayalam and Xale AI drafts it in the automation builder for a person to check and save, as xale.in describes it. Every automated action is logged in plain English and retried when it fails, as Xale's 26 automation actions are, and a person approves anything AI drafts before it runs or reaches a customer." (AG-P8.)

**FAQ 2, "What do AI agents and automations cost with you?"** (link "Our cost guide" → N3; no markup): "Whether a step needs AI at all sets the price: rules are cheap, and each AI step, voice flow or data source adds testing on your own messages and calls. A logged workflow starts from ₹25,000, a workflow with an AI step and an approval screen from ₹50,000, a WhatsApp chatbot from ₹50,000, an assistant that answers from your own data from ₹1.5 lakh, an AI voice agent or receptionist, one call flow in English or Malayalam, from ₹2 lakh plus a 30-day pilot on real calls, and an assistant that answers by chat and on a voice call, in English or Malayalam, from ₹2.5 lakh. In the UAE: AED 1,500, 2,500, 4,000, 8,000, 10,000 and 13,000. [TAX] Messages, call minutes and model usage are billed at cost, in your accounts. Our cost guide compares other sellers' published prices." (Every figure through `rs()` and `gulfNum()`.)

**FAQ 3, "Do you build AI agents and chatbots in Kerala?"** (link "our guide to AI agents for business" → C6): "Yes, from our office in Calicut: an assistant that answers from your own data, or a voice agent that takes a first call and hands over to a person, as Xale AI does; an AI receptionist for incoming calls; WhatsApp chatbots on the official API; or rules drafted from plain words for a person to save. Most businesses get more from reliable rules first, and our guide to AI agents for business explains when an agent is worth it." (proof.md Appendix B's safer order: "as Xale AI does" no longer touches the receptionist.)

**FAQ 4, "Do you build WhatsApp AI agents?"** (N37; link "our guide to WhatsApp AI chatbots" → C3; no markup): "Yes, for answering your own customers. Meta's terms for the WhatsApp Business Platform allow a business's own assistant and bar AI providers whose chatbot is the product itself (section 4.7, last modified 23 September 2026). We build on the official API with a hand-over to a person: a WhatsApp chatbot from ₹50,000 (AED 4,000), or one that answers from your own records, such as stock, bookings or an application's status, as the assistant build, from ₹1.5 lakh (AED 8,000). Meta's own Business Agent, which Meta prices at about 4 to 5 US cents a message, is worth comparing first, and our guide to WhatsApp AI chatbots sets the two side by side." (facts §3.1; Meta's figure as Meta states it.)

**FAQ 5, "Can an AI agent speak Malayalam on a phone call?"** (link "as xale.in describes it" → xale.in/ai-crm): "Yes, and it has to be tested on your own calls. Xale AI, which our team built, speaks Malayalam by default on a voice call, with English a click away, and its telecaller speaks the way a Kozhikode telecaller does, with the English words Kerala callers use, in a Malabar or a standard register, as xale.in describes it. Malayalam speech recognition still makes more mistakes than Hindi: in AI4Bharat's 2023 benchmark the same model averaged 32% word errors in Malayalam against 14% in Hindi. So we test every call flow on your own recordings, names and numbers before it goes live." (AG-P2, AG-P17, facts §7's honesty line.)

#### 4.2.2 The new price row (D78)

| id | service | name | scope | ₹ | AED = QAR = SAR | unit | timeline | detail |
|---|---|---|---|---|---|---|---|---|
| `ai-voice-assistant` | ai-automation | Assistant by chat and voice | an assistant that answers from your own data by chat and by voice, in English or Malayalam | 2,50,000 | 13,000 | once | 6 to 8 weeks | By chat and on a voice call, in English or Malayalam |

**Arithmetic, the price list's own rules (IT plan §15.1):** the smallest scope we'd sell, 2.5 person-months, at ₹1 lakh a person-month = ₹2.5 lakh (the ₹1.5 lakh assistant plus about a person-month of speech-to-text, text-to-speech, interruption handling and Malayalam testing; assumption). Gulf software = India × 1.3 = ₹3,25,000 ÷ ₹26.3477 a dirham (FBIL, 8 Oct 2026, the list's rate) = AED 12,335, rounded up to the next thousand as the list does above AED 5,000 (₹1.5 lakh gives 7,401 and prints 8,000; ₹4 lakh gives 19,736 and prints 20,000) = **AED 13,000**. Placed after `ai-voice` (ascending). Usage (call minutes, model and speech usage) at cost, as `AT_COST` says. Touches: the `PriceId` union, a `row()`, `PRICE_SECTION`, the tests' "21 prices" (now 22) and their `PLAN` table, `/pricing`'s AI table (automatic by service), the AI page's `priceIds` and cost FAQ. `LEAD_PRICE` stays `ai-workflow`. Reviewed with the rest on 9 Jan 2027. **If D78 is "no":** no row; the `ai-assistant` detail line says "By chat; a voice channel is scoped in your quote", and FAQ 2 drops the sentence.

#### 4.2.3 The real screens (founder's screenshots; `proof.md` §5; register rows first)

| File (new, outside `/samples/`) | Home | Crop and blur (original pixels; checked on previews in `proof-media/`) | Caption (visible) | Alt |
|---|---|---|---|---|
| `public/case-studies/xale/screens/xale-ai-voice-malayalam-2026-10-09.webp` | **this page**, first in "Work that proves it."; IT44 reuses it with the same caption | crop x 6, y 350, 3,348 × 1,575; blur the name at x 1,772 to 1,948 and the count at x 2,052 to 2,148, both y 1,138 to 1,214 (inside the crop); a phone crop centred on the question and the answer, about 1,400 px wide, with the same blur boxes, checked on a 390 px preview before the build (assumption: the full crop's Malayalam is unreadable at 358 px) | "Xale AI on a live voice call in Malayalam, in Xale CRM (our screenshot, 9 October 2026). Asked "Which employee made the most calls today?", it answers with the name and the day's call count, which we blurred." | "Screenshot of Xale AI's live voice screen in Malayalam, with Assistant and Telecaller buttons: the question "which employee made the most calls today?" and the spoken answer, its name and call count blurred." |
| `public/case-studies/xale/screens/xale-ai-panel-2026-10-09.webp` | **the Xale case study**, at its Xale AI point (portrait; about 0.85 screens at 390, so not on this page) | crop x 138, y 24, 786 × 1,576; nothing to blur (the "Pre Visa 530" strip is cropped off) | "The Xale AI panel inside Xale CRM (our screenshot, 9 October 2026): a Malayalam button, Voice and Telecaller modes, a model picker, and suggested questions for analytics, automations and learning the CRM." | "Screenshot of the Xale AI panel in Xale CRM: a Malayalam button, a model picker, Voice and Telecaller buttons, and suggested questions such as "How many leads today?" and "Create an automation: assign every new lead to counsellors equally"." |

Rules: never captioned or stored as a sample (never under `public/samples/`, never through `SampleScreen.tsx`); never said whose workspace it is (G31a); the count stays blurred unless G31a says the workspace is a demo or our own; the Malayalam translations checked by a native reader (G31i); WebP under 200 KB with `next/image`; the git-ignored originals stay in `source-media/xale-ai/`. A new CONSENT-REGISTER §2 row ("Xale AI screenshots, 9 Oct 2026: crops, staff name and count blurred, client dashboard cropped; label 'our screenshot'"), a §4 note (the blurred staff name) and, if G31a says Skymark, a §9 note.

### 4.3 `/services/ai-agent-development`: specified now, opened only on its triggers (N48)

**Opens only when all five hold** (read on 1 Dec and monthly after):
1. **Intent:** Google's signed-out page 1 for "ai agent development company in kerala" shares **2 URLs or fewer** with both "ai automation company in kerala" and "ai development company in kerala" (N46; D58's threshold).
2. **Demand:** round 3 puts a build wording at **100 to 1K in India** with Kerala searches (H1).
3. **Proof:** **3 distinct subjects** under the fixed subject key: Xale AI, plus two of G27d (a separate receptionist build Skymark is happy to see named), G27e (a model drafts ReelsBuddy's documents) and G27k (a client AI build we may name).
4. **Indexing:** 80% of known URLs indexed, or a founder waiver like D67.
5. **Code:** the subject key in `serviceProof()`, and `GATED` plus `isHeldHref` covering a page held by its proof count (K29).

| Field | Spec (measured) |
|---|---|
| Title | "AI Agent Development Company in Calicut, Kerala" (47; renders "… \| Marketlube", 60) |
| H1 | "AI agent development company in Calicut, Kerala" (47) |
| Meta (159) | "AI agent development company in Calicut, Kerala: voice agents, WhatsApp chatbots and Malayalam assistants on your data, by the team behind Xale AI. Talk to us." |
| Question H2 | "Which calls and chats can an AI agent take before a person does?" (64), a shape no sibling uses |
| Outline | problem line · question H2 (voice agents and receptionists; Malayalam assistants on your data; WhatsApp AI agents; agents that act once a person confirms, AG-P9) · "Five steps" with the 30-day pilot · Work that proves it (the voice screen moved from the AI page; the Xale card; the three subjects' notes) · a labelled sample on a phone frame (the IT44 sample) · Read this (IT17, IT16, IT44, C3) · FAQs · closing |
| Facts only it has | the TRAI A2P line (18 September 2026), Meta's §4.7 (23 September 2026), the voice-assistant price, the real screen's date, Rust if G31c allows it, the two new subjects. About 1,200 to 1,400 words, under 20% overlap with every sibling |
| Prices | `ai-voice`, `ai-voice-assistant`, `ai-assistant`, `ai-whatsapp` change `service` to the new slug (site §3.4 option 2); the AI page keeps `ai-workflow` and `ai-step` and names the others in one sentence |
| Schema | `Service` with its `OfferCatalog` and `offers`; `FAQPage` only if two informational answers exist (for example the rules FAQ); `BreadcrumbList` |
| Gate | `proofGate: true` and, while held, `indexable: false`; `EXPECTED_PROOF` at its count; `IT_SERVICE_SLUGS` += the slug (or the overlap and unique-facts lints never read it) |
| At the opening | the AI page's voice deliverable, WhatsApp and Malayalam FAQs and the voice screen move here; the AI page keeps one pointer sentence each; every inbound link listed in §4.2 that is about agents is re-pointed in the opening commit, never before |

**The split of queries if both pages exist:**

| Query family | Owner |
|---|---|
| ai agent development company (in kerala), custom ai agent development, ai agent development services, ai agents company | the agents page |
| ai chatbot development company (in kerala, in calicut), whatsapp ai agent (FAQ) | the agents page |
| ai voice agent development, malayalam ai voice agent, ai voice agent kerala, the receptionist deliverable's words | the agents page (IT16 keeps "ai receptionist"; IT17 keeps "ai calling agent") |
| ai automation company kerala (K50), ai automation agency (K51), ai workflow automation services, whatsapp automation services, ai development company in kerala (K140), ai consulting | `/services/ai-automation` |

### 4.4 What changes on the other pages (push 27a; line numbers from push 25's worktree at `5b5cbc5`, re-derived after it merges)

| Page | Change | Why |
|---|---|---|
| `/services/crm-development`, "AI features" (`services.ts` 903) | (b2) "AI agents (voice agents, WhatsApp chatbots and assistants on your data) and the AI receptionist we have in place for Skymark Education are covered on our AI agents and automation page", now linked; (b1) only the link | one home per proof; the sentence had no link |
| `/services/erp-development`, "AI on your ERP data" (1195) | (b2) "… part of our AI agent and automation work"; else none | wording follows the title |
| `/services/custom-software-development` | **none** | push 26 edits this entry |
| `/case-studies/xale` | the panel screen at its Xale AI point (§4.2.3); one line "Xale's customers use Xale AI every day, by text or by voice (reported by our team)" (AG-P20); "on every Xale plan, as xale.in describes it (read <build day>)" (AG-P7). Optional: "more than 40 things Xale AI can look up, run or draft (Xale's own figure)" (AG-P13), only with a register row first | the panel's home; the case study already lists `ai-automation` |
| `/case-studies/skymark-education` | none (G27d) | D66 |
| `/pricing` (`page.tsx` 169 to 184) | the AI section's H2 "What are our AI agent and automation prices?" (44); the new row; proof line: "Xale AI, which answers in Malayalam or English by chat or on a live voice call, and its telecaller, as xale.in describes them, and the AI receptionist we have in place for Skymark Education (reported by our team)."; one sentence links N3, and IT17 from its day | the price list's AI section |
| Home FAQ (`company.ts` 58) | "… custom CRMs, software, and AI agents and automation." (optional) | |
| Nav, bento, footer, llms.txt | automatic from `name` and `short` (b2's nav name optional; layout checked) | |
| `/digital-marketing-agency-kerala`, `/business-consultation`, `/people/althameem-ali` | none (`aiProof` keeps the AI page link) | |
| Blog category "crm-and-automation" | none | |
| `/web-design-company-calicut` and `/services/web-development` (N37) | the three Calicut wordings once each ("web designers in calicut", "website designing company in calicut", "website designers in kerala"; 100 to 1K each) | N37, not T21; listed for the clash table |

### 4.5 Measured strings (`plan-tools/measure.py`, the site's rule: " | Marketlube" only while the whole title stays at 60 or fewer)

```
T AI page title, kept (b1): 40 chars; renders as 'AI Automation Company in Calicut, Kerala | Marketlube' (53)
T AI page title, retitled (b2, D77): 50 chars; renders as 'AI Agent and Automation Company in Calicut, Kerala' (50)
H AI page H1 (b2): 50
M AI page meta (b2): 155
M AI page meta (b1, title kept): 158
H question H2 (kept from push 25): 70
H /pricing AI H2: 44
T agents page title (a): 47 chars; renders as 'AI Agent Development Company in Calicut, Kerala | Marketlube' (60)
H agents page H1 (a): 47
M agents page meta (a): 159
H agents page question H2 (a): 64
T IT17: 51 chars; renders as 'AI Calling Agent Cost in India: Build or Subscribe?' (51)
M IT17: 160
T IT16: 48 chars; renders as 'AI Receptionist in India: What It Does and Costs' (48)
M IT16: 157
T IT44: 43 chars; renders as 'Malayalam AI Chatbot for Your Business Data | Marketlube' (56)
M IT44: 156
T IT10: 44 chars; renders as 'AI Automation Examples From Systems We Built | Marketlube' (57)
M IT10: 158
T C3, unchanged: 51 chars; renders as 'WhatsApp AI Chatbots for Business: What Meta Allows' (51)
ALL OK (no em dash, spaced en dash, "best", "top", "#1" or "studio")
```

---

## 5. Posts

Every post follows CONTENT-AUTHORING: one intent; a `> **Quick answer:**` block; a disclosure line; the first money link (`/services/ai-automation`) within 150 words; one first-party element; every outside figure linked and dated; FAQ markup only on informational answers (the FAQ section holds those only); 1,500 to 2,500 words; category "crm-and-automation"; byline Althameem Ali (he supplies the AI facts and approves). Every post that prints our prices joins `PRICE_POSTS` in `scripts/lib/it-lint.mjs`. Vendor names appear only with public, dated facts and an accuracy check before the day (PRACTICES §2.5, as IT1 did).

### 5.1 The list

| ID | Slug | Title (measured) | Primary keyword (range) | Owns | Date (likely case, §5.7) | Gate |
|---|---|---|---|---|---|---|
| **IT17** | `ai-calling-agent-cost-india` | AI Calling Agent Cost in India: Build or Subscribe? (51) | "ai calling agent cost in india" (not measured; Google suggests "ai calling agent price in india"; round 3 H3); the head "ai calling agent" 1K to 10K India (Rs 401) for its long tail | "ai calling agent" (D76) | **Thu 12 Nov 2026** | vendor pages and TRAI re-read on the day |
| **IT10** (moved, D80) | `ai-automation-examples` | AI Automation Examples From Systems We Built (44; renders 57) | "ai automation examples" 100 to 1K India (Rs 110; up 900% year on year) | L-AUTO's learn searches | **Thu 19 Nov 2026** | D81 (no client named until G27d) |
| **IT16** | `ai-receptionist-india` | AI Receptionist in India: What It Does and Costs (48) | "ai receptionist" 1K to 10K India (up 900% year on year; Rs 249) for its long tail; "ai phone answering service" 10 to 100 (Rs 1,019) | "ai receptionist" (D76) | **Tue 1 Dec 2026** | D81 replaces the IT plan's "G27d first" |
| **IT44** | `malayalam-ai-chatbot` | Malayalam AI Chatbot for Your Business Data (43; renders 56) | "malayalam ai chatbot" 100 to 1K in India and in Kerala (Rs 29) | LANG-ML; the Malayalam proof's long form | **Tue 8 Dec 2026** | G31c (Rust line), G31i (translations), its sample screen |
| C3 refresh (no new URL) | `whatsapp-ai-chatbot-business` | unchanged: WhatsApp AI Chatbots for Business: What Meta Allows (51) | adds "whatsapp ai agent" (100 to 1K India; Rs 135) | P-WA | with push 27a | none |

**No WhatsApp AI agent post.** Meta's policy allows the use case: §4.7 of the Meta Terms for WhatsApp Business Platform (last modified 23 Sep 2026) bars AI providers whose AI is the "primary (rather than incidental or ancillary) functionality", while "you may retain an AI Provider as your Solution Provider", and Meta's own pricing page says service messages "can be powered by a person ... or by a 3rd-party AI solution" (facts §3.1). But C3 (live since 7 Oct, about 3,000 words) already answers what a business's own WhatsApp AI assistant may do, Meta's own agent, the 1 October costs and the hand-off. A second post would split one intent across two URLs. C3 takes the wording; the AI page's FAQ (N37) takes the hiring question.

### 5.2 IT17 `ai-calling-agent-cost-india`

- **Meta (160):** "AI calling agent cost in India in 2026: per-minute plans against a custom build from ₹2 lakh, from the team that built Xale AI's Malayalam voice. Compare first."
- **Disclosure:** "We build AI voice agents, so we compete with the platforms priced here, and the team behind Marketlube built Xale AI, whose telecaller this post uses as an example."
- **Quick answer (draft):** "Most AI calling platforms in India publish ₹2 to ₹6 a minute (their pages, read on <day>). A custom build costs from ₹2 lakh and then about ₹1.8 to ₹2.5 a minute to run, so against ₹4 to ₹6 plans it pays only above roughly 4,400 to 12,000 minutes a month, and against ₹2 to ₹3 plans it doesn't pay on cost at all. Build when you need what a platform doesn't give you: your Malayalam register, your CRM's data, your own telephony and your own records."
- **H2s:** "What does an AI calling agent cost per minute in India?" (55) · "What does it cost to build your own?" (36) · "Build or subscribe: when does each one pay?" (43) · "What do India's new rules on AI calls change?" (45) · "Can an AI calling agent speak Malayalam well enough?" (52) · "What should a 30-day pilot measure?" (35) · FAQ · what to do next.
- **First-party element: our build-or-subscribe model** (`plan-tools/breakeven.out`; assumptions marked): a build's fixed cost is our care plan from ₹10,000 a month plus the ₹2 lakh build repaid over 24 months (assumption) = ₹18,333 a month; running costs from facts §5.4 A, ₹5,548 to ₹7,383 a month at 3,000 minutes with a Plivo number (about ₹1.85 to ₹2.46 a minute). Break-even against Ringg AI at ₹6 a connected minute with telephony: 4,417 to 5,180 minutes a month; against Bolna at ₹5.52: 4,995 to 5,993; against a ₹4 plan: 8,524 to 11,912. At 3,000 minutes (1,000 three-minute calls) the platforms cost ₹12,000 to ₹18,499 a month and the build ₹23,881 to ₹25,716 with care and repayment: **subscribing is cheaper at that size**, and the post says so. After repayment the break-even falls to 2,409 to 6,498 minutes. The cheapest per-minute products (Voicense about ₹2 a minute; NextGen ₹2 to ₹3, whose page names Hindi and not Malayalam; serp.md, read 9 Oct) sit at or below a build's running cost, so against them a build never pays on cost: the post says that too.
- **Facts and proof:** AG-P14, AG-P15 (required wherever "AI calling agent" sits near Xale), AG-P16, AG-P17, AG-P18 (its home: the 10:00 to 20:30 window, "do not call" honoured, practice mode), AG-P26, AG-P27, AG-P29; facts §1.3 and §1.4 (A2P definition and declaration; 140xx, 1600xx, 1601xx; the 7-day enquiry window "in writing or through digital means" kept "in a verifiable form"; up to ₹0.05 a minute between telcos; "from mid-November 2026 at the earliest" until the Gazette date is found; whether a person-dialled call an AI then speaks on is A2P is unsettled), §1.5 (DPDP from 13 May 2027; recording is processing; logs a year), §4.1 and §4.2 (who supports Malayalam; Vistaar), §5.1 to §5.4 (dated prices; ₹96.6149 a dollar, re-converted on the day). Plivo's India rules are quoted as Plivo's guidance, never as the law. Never: "AI autodialler", "bulk AI calls", "replaces your telecallers", "TRAI compliant" (AG-X5, AG-X16, AG-X20).
- **FAQ (informational, marked up):** "Is an AI calling agent legal in India?" · "How much does an AI calling agent cost per minute in India?" · "What is an A2P call?" · "Can an AI calling agent speak Malayalam?"
- **Sources, re-read on the day:** TRAI, Third Amendment Regulations of 18 Sep 2026 (Regulation_18092026.pdf), Press Release No. 119 of 2026 and PIB of 18 Sep 2026; the DPDP Act and Rules (G.S.R. 846(E)); the pricing pages of Edesy, Bolna, Ringg AI, Retell, Vapi, ElevenLabs and Bland; Plivo's India pricing and calling guide; Google's Gemini pricing; Sarvam's pricing; AI4Bharat's Vistaar; xale.in/ai-telecaller and /ai-crm; the RBI reference rate.
- **Date and why:** Thu 12 Nov 2026, the first IT slot after push 27a; TRAI's A2P declaration starts in mid-November at the earliest, so the post lands as the rule begins (re-check the Gazette date first).

### 5.3 IT16 `ai-receptionist-india`

- **Meta (157):** "What an AI receptionist does for an Indian business, what it costs per month or as a build, and the consent rules, from the team that built Xale AI. See how."
- **Disclosure:** "We build AI receptionists and voice agents, so we have a stake in this comparison."
- **H2s:** "What does an AI receptionist do on an incoming call?" (52) · "When is a call-routing rule enough?" (35) · "What does an AI receptionist cost in India?" (43) · "Which rules apply when an AI answers your calls?" (48) · "Can an AI receptionist answer in Malayalam?" (43) · "How do you test one before it takes real calls?" (47) · FAQ · next steps.
- **First-party element:** the no-AI option in xale.in's words, "Xale routes an incoming call to the caller's own counsellor while the phone rings and turns a new number into a lead ... That part is rules, not AI" (AG-P19, its home); our `ai-voice` build price and the incoming-call running cost (facts §5.2 and §5.4: Plivo inbound ₹0.38 a minute plus the model, our arithmetic on the day).
- **Facts:** an AI that answers incoming calls is not placing A2P calls under clause 2(ea), which needs a call "initiated by an application" (our reading, labelled; TRAI hasn't said so; facts §1.4); DPDP covers its recordings and transcripts (notice, consent, logs kept a year); in the UAE, recording announced at the start, and the Central Bank's 2026 rule for banks, insurers and finance companies (a choice of a person, a robocall or an AI agent; logs five years; read through Pinsent Masons and Gulf News, labelled secondary). Product prices from serp.md (Frontel ₹4,999 and ₹12,999 a month; FrontivaAI ₹7,000 a month; aireceptionist.co.in voice from ₹21,999; Appzur ₹999 and ₹1.99 a minute), each re-read on the day or dropped.
- **Proof limits:** never "Xale's AI receptionist", never "answers every call", never "24/7" (AG-X3, AG-X16). Until G27d, no client is named (D81): one sentence links the AI page, where the D66 line lives. After G27d, D66's sentence (or the founder's new wording) once, and the register's Skymark row gains IT16.
- **FAQ (informational):** "Is an AI receptionist legal in India?" · "How much does an AI receptionist cost per month in India?" · "Can an AI receptionist transfer a call to a person?"
- **Sources:** TRAI's 2026 amendment (clause 2(ea)); the DPDP Act and Rules; the UAE Ministry of Economy and TDRA announcement (29 Aug 2024); Pinsent Masons (17 Apr 2026) and Gulf News (8 Apr 2026) on the Central Bank rule; xale.in/call-routing-crm; the product pages above.

### 5.4 IT44 `malayalam-ai-chatbot`

- **Meta (156):** "A Malayalam AI chatbot that answers questions on your sales, call and CRM data by text or voice, as Xale AI does today. See the real screens and talk to us."
- **Disclosure:** "Xale CRM and Xale AI are made by Xale Private Limited and built by the team behind Marketlube; we use Xale AI as the example because we can show it working, and we build assistants like it for other businesses."
- **H2s:** "What can a Malayalam AI chatbot answer from your business data?" (63) · "Text or voice: which suits an owner's questions?" (48) · "How does it get the numbers right?" (34) · "Why is Malayalam harder for AI, and what does that cost?" (56) · "Can your customers use it too, on WhatsApp?" (43) · "What does it take to build one for your business?" (49) · FAQ · next steps.
- **Proof homes here:** AG-P4 (xale.in's example questions, as examples, no figures), AG-P17 (the Kozhikode and Malabar register), AG-P21 (owners check the day's numbers, reported by our team), AG-P22 (its one technical home: "Its backend analyses that data in Rust, built for fast answers on large call and CRM logs (reported by our team)", only as G31c allows; never a time figure or "no delay"), the voice screen reused with its caption (AG-P23). Named only: AG-P1, AG-P2, AG-P20. The panel stays on the Xale case study (one sentence and a link).
- **First-party elements:** our token count (FLORES-200: 102,443 Malayalam tokens against 52,409 English on `o200k_base`, 1.95 times; 8.94 times on `cl100k_base`, matching Petrov et al.'s published 9.0; facts §4.2); our cost per owner question, about ₹0.27 on Gemini 2.5 Flash or 3.5 Flash-Lite (6,000 input and 400 output tokens, assumption; facts §5.4 C); the real screen; and a **labelled sample** (below).
- **Facts:** Vistaar's 32.3% against 13.6% word errors (2023 open models, labelled as such); Manglish and code-mixing (Chakravarthi et al.; Sarvam's `codemix` mode); names and numbers (Sarvam's `transcribe` against `verbatim`); answers that show their filters (AG-P6) against the text-to-SQL gap (BIRD: 82.95% for the best system against 92.96% for experts); pre-aggregated daily counts (ClickHouse, DuckDB: vendor sources, general points, nothing about Xale's internals); Rust's memory safety (rust-lang.org; CISA and partners, Dec 2023); Meta's §4.7 for a customer-facing WhatsApp version (an offer, AG-P26; never Xale's).
- **Sample screen (new; cut with the post; one heavy render job with `--mute-audio`):** `public/samples/malayalam-assistant-chat.webp` on the site's phone frame (Tejori's), through `blog-figures.ts`. A made-up academy ("Sample Academy"); an owner asks by voice, in Malayalam, "who made the most enrolments today?"; the assistant answers with a role ("Counsellor 2"), a round made-up count and the filter it used ("today, all branches"). A generic chat layout in the site's palette: no orb, no Assistant and Telecaller toggles, nothing from Xale's screens. The Malayalam strings written or checked by a native reader (G31i). Caption: "Sample screen with made-up data, designed for this page. Not a client's system, and not one of our own products." Alt: "Sample screen: on a phone, a business owner asks in Malayalam who made the most enrolments today, and an assistant answers with a role, a made-up count and the filter it used." (D65's rules; push 25's sample-screen lint applies.)
- **FAQ (informational):** "Is there a free Malayalam AI chatbot?" (yes for chatting: consumer apps such as Malayalam.Ai, Engane.AI and Gemini, named with dated public facts; none reads your business data) · "Can an AI chatbot understand Manglish?" · "Which AI models support Malayalam?" (facts §4.1's table, dated).
- **Overlap guard:** CP1 (`how-to-use-ai-in-business-operations`, 15 Oct) already walks through Xale AI; IT44 must not repeat its steps. Run push 23's H2-family check over CP1, C1, C8 and IT44 before the date.
- **Sources:** xale.in/ai-crm and /crm-with-call-recording (re-read); AI4Bharat Vistaar (arXiv 2305.15386); Manohar et al. (arXiv 2301.06736); Chakravarthi et al. (arXiv 2006.00210); Sarvam's STT docs; OpenAI's tiktoken 0.14.0 and Meta's FLORES-200; Petrov et al. (NeurIPS 2023); BIRD; rust-lang.org; CISA (Dec 2023); Google's Gemini pricing and models pages; Meta's terms.

### 5.5 C3 refresh (with push 27a; `updated` and a changelog line)

- The H2 "What can a business's own AI assistant on WhatsApp do?" becomes **"What can a business's own WhatsApp AI agent do?"** (47).
- A correction: since 1 Oct 2026 Meta also charges utility messages sent inside an open 24-hour window ("These messages have not been charged since July 1, 2025"; facts §3.2); re-read Meta's non-template pricing page and rate sources on the day.
- Our two starting prices in one sentence with a `/pricing` link: a WhatsApp chatbot on the official API from ₹50,000 (AED 4,000); one that answers from your own records from ₹1.5 lakh (AED 8,000). C3 then joins `PRICE_POSTS`.
- Its first money link stays the AI page.

### 5.6 IT10 (D80) and the candidates after round 3

**IT10 `ai-automation-examples`** (meta, 158: "AI automation examples from systems we built: Xale's logged automations, rules drafted from plain words and a Malayalam AI telecaller, and what each one does."): the IT plan's post, moved into push 27b because it shares this push's proof and the AI page links it, and L-AUTO (2.42) is the biggest AI post value. Examples: Xale's 26 logged automation actions; rules drafted from plain words (AG-P8); a nudge sent once a person confirms (AG-P9); the telecaller (AG-P14 to AG-P16, with "not a list being dialled"); DiYES's campaign-tagged enquiries (a client lead flow, not AI); ReelsBuddy's ERP workflows (not AI). Never ReelsBuddy's quotation tool as AI (G27e); no client named for the receptionist until G27d (D81). N30 keeps IT7, IT11 and IT6. H2s: "What counts as AI automation, and what is just a rule?" (54) · "Which automations run a CRM's daily work?" (41) · "How does an AI draft a rule from plain words?" (45) · "What does an AI voice agent do on a counselling call?" (53) · "Which jobs should stay plain rules?" (35) · "How do you pick your first automation?" (38) · FAQ · next steps. Sources, re-read on the day: xale.in/crm-automation, /ai-crm and /ai-telecaller; our DiYES and ReelsBuddy case studies; the register's Xale rows. First-party element: the systems our team built, each with its label.

**Not named yet (IT45 onward only if round 3 measures them at 100 to 1K and a first-party element exists):** an "ask your sales data" post (H6), an education AI agents post with Xale's proof (H8), a sales or support agent post (H9).

### 5.7 The calendar inside the pace rule (likely case: 2 new indexable URLs a week for the whole site, IT first, D61 and D68)

Push 25's files date IT1, IT3 and IT2 on **20, 23 and 27 Oct** (worktree at `5b5cbc5`); the IT plan's text had 26 Oct, 2 Nov and 2 to 6 Nov. Either way the AI posts start on 12 Nov, after push 27a.

| Week of | IT posts and pages (at most 2 IT posts) | Other streams |
|---|---|---|
| 19 Oct | IT1 (Tue 20), IT3 (Fri 23) | |
| 26 Oct | IT2 (Tue 27) | |
| 2 Nov | (push 26 builds; push 27a builds after it) | FLOW, Dubai, 4 to 5 Nov: the logistics page is live but held |
| 9 Nov | **IT17 (Thu 12)** | the logistics page opens (D69) |
| 16 Nov | IT4 (Tue 17; N37), **IT10 (Thu 19; D80)** | |
| 23 Nov | IT5 (Tue 24; N37), one N30 post (IT7 or IT11) | |
| 30 Nov | **IT16 (Tue 1 Dec)**, one N30 post | |
| 7 Dec | **IT44 (Tue 8 Dec)** | LG1 if its gate and the budget allow |

Re-slot every Monday from Search Console's Pages report (`scripts/reslot-posts.mjs`): a higher budget moves IT16 and IT44 forward; a freeze moves everything. If round 3 puts IT44's or IT16's wording at 100 to 1K, they swap places with the lower-value post.

---

## 6. Xale and Marketlube: one team, two sites, no fight over the same search

### 6.1 Who sells what

- **xale.in** (Xale Private Limited) sells a CRM subscription for study abroad and education teams with Xale AI on every plan: the assistant, the telecaller, rules from plain words, transcription.
- **marketlube.in** builds AI agents and automations for any business, priced as builds (starting prices from ₹25,000 to ₹2.5 lakh), with Xale AI as the proof of what the team can build.

### 6.2 The split (rule 7, amended by D76)

| Searches | Owner | Why |
|---|---|---|
| "ai crm", "ai powered crm", "ai crm software", "artificial intelligence in crm", "ai telecaller", "ai calling crm", "telecalling crm", "study abroad crm", "Xale AI" | xale.in | product and vendor searches; xale.in has /ai-crm, /ai-telecaller, /best-ai-calling-crm, /best-telecalling-crm |
| the bare "ai voice agent" | xale.in by rule 7 (neither site ranks today) | a product head; marketlube.in uses "voice agent" only as a build |
| "ai agent development company (in kerala)", "ai chatbot development company (in kerala, in calicut)", "ai voice agent development", "malayalam ai voice agent", "ai voice agent kerala", "custom ai agent" | marketlube.in, `/services/ai-automation` (the agents page only after its triggers) | hire and build searches |
| "ai calling agent" (IT17), "ai receptionist" (IT16), "malayalam ai chatbot" (IT44), "whatsapp ai agent" and "whatsapp ai chatbot for business" (C3), "ai agents for business" (C6), "ai automation cost in india" (N3) | marketlube.in posts | guides; nobody's money page |

**The rule, as SEO-KEYWORDS §0 rule 7 should read after D76:** "One owner across our own domains, too. CRM product, AI CRM and AI telecaller product searches ('ai crm', 'ai telecaller', 'ai calling crm', 'telecalling crm', 'Xale AI', the bare 'ai voice agent') belong to xale.in; marketlube.in never puts them in a title, H1, H2 or meta description. marketlube.in owns AI agent build and hire searches on `/services/ai-automation` and AI agent guide searches in its posts (IT16 'ai receptionist', IT17 'ai calling agent', IT44 'malayalam ai chatbot', C3 'whatsapp ai agent')." The AI page's SEO-KEYWORDS row drops "ai receptionist" as a target (IT16 owns it; the page keeps the words).

When both sites show for one search (say xale.in for "ai telecaller" and IT17 for "ai calling agent cost in india"), that is two intents served, not a fight. A fight is two pages chasing one search with similar pages; the split above prevents it.

### 6.3 Cross-links

- **marketlube.in to xale.in:** the AI page's voice deliverable (xale.in/ai-telecaller) and Malayalam FAQ (xale.in/ai-crm); IT17 and IT44 where they quote xale.in; the Xale case study as today. Our own brand, so ordinary links.
- **xale.in to marketlube.in:** the footer credit "Built by the team behind Marketlube", in server HTML, linking `https://marketlube.in/` (the IT plan's D23 recommendation, still to do). Optional (G31j, the Xale team's call): one sentence on xale.in/ai-crm or /about, "Need an AI agent built for a business outside education? The team behind Xale builds them at Marketlube", linking `/services/ai-automation`. Default: the footer only.

### 6.4 Disclosure wording

- **Pages naming Xale AI, once each:** "Xale CRM, made by Xale Private Limited, is built by the team behind Marketlube." (AG-P0)
- **Posts:** the disclosure lines of §5.2 to §5.4.
- **Labels:** xale.in's facts "as xale.in describes it" (posts add the read date); the founder's facts "(reported by our team)"; the screens "(our screenshot, 9 October 2026)" with what was blurred; Xale's figures "Xale's own figures" with their month.
- **Never:** "Marketlube's AI", "a Marketlube product", "Marketlube clients get Xale AI" (AG-X18); Xale's customers counted or named as AI users (AG-X2); "Xale's AI receptionist" or "Xale AI answers incoming calls" (AG-X3); "runs on Gemini 2.5 Flash" or a partnership (AG-X6); xale.in's own "best" lines (AG-X15); "without any delays" or any speed figure (AG-X1).

---

## 7. Build: lints, gates, files, clashes, effort and order

### 7.1 Lints and gates

**The reworked AI page (push 27a) must pass push 25's checks:** title of 60 or fewer as rendered; meta 140 to 160; one H1; no "best", "top" or "#1" in the title or H1; no em dashes or spaced en dashes; no "studio"; the SEO-KEYWORDS row's title equal to the rendered one (`keyword-title`; the retitle changes both in one commit); sitemap and robots agreeing; the **8-word overlap** with every IT sibling (the IT service pages, `/pricing`, the Calicut page) at 20% or less; **5 or more unique facts**; **price consistency** (every "from" ₹ or AED figure equals a `prices.ts` value, and every `priceIds` row is printed on the page in ₹ and in AED, push 25's `e1aeeee`); the sample-screen labels on `ai-step-approval`; partner and own-brand wording; `FAQPage` only for informational answers; every JSON-LD block parsing; the mobile audit (10.5 screens at 390, 1.3 per section); the hero text as the LCP element.

**New checks in push 27** (in `scripts/lib/it-lint.mjs`, wired in `seo-lint.mjs`, each with negatives in `scripts/agent-tools/it-lint-negatives.mjs` and a test in `it-services.test.mjs`):
1. **Real screens:** every `<figure data-real-screen="true">` holds an `<img>` whose alt does not start "Sample screen" and a `<figcaption>` containing "our screenshot" and a date; no file under `/case-studies/xale/screens/` appears outside such a figure or as a share card; every such file is in an allow list (`REAL_SCREENS`) that names its register row.
2. **AI claims** (the partner check's pattern, on our titles, H1s, H2s, metas, service pages and case studies; on posts, their titles, H2s and descriptions, since posts may quote a vendor's own claim in body text with its source): fail on `without any delays?|no delays?|instant answers?|real[- ]time ai|answers? in seconds|trai[- ](compliant|approved|certified)|dpdp[- ](compliant|certified)|ai autodialler|bulk ai calls|xale(?:'s)? ai receptionist|xale ai is (?:a )?marketlube|marketlube(?:'s)? (?:own )?ai (?:product|assistant|chatbot)|runs on gemini`. This puts AG-X1, AG-X3, AG-X5, AG-X6, AG-X18 and AG-X20 into code ("a rule that is not enforced by a checklist or by code is not a rule", PRACTICES).
3. **`PRICE_POSTS`** += `ai-calling-agent-cost-india`, `ai-receptionist-india`, `malayalam-ai-chatbot`, `ai-automation-examples` (if it prints a price) and `whatsapp-ai-chatbot-business`.
4. **The price tests:** 22 prices, the new row's service, figures, unit and timeline.

**Only before the agents page (a) is built:** `ProofNote.subject` with case studies keyed the same way, and a test that three Xale notes with three hrefs count once (site §3.2); a lint that a `proofGate` page holds no `kind: "client"` note labelled "reported by our team" without an href (IT plan §8 item 6); `GATED` and `isHeldHref` covering a service held by its proof count (K29); `EXPECTED_PROOF` and `IT_SERVICE_SLUGS` += the slug.

**The copy sweep (review, every new string):** "AI calling agent" or "telecaller" next to Xale always carries "not a list being dialled"; Skymark appears only in D66's words, only on the AI page, the CRM pointer and `/pricing` (IT16 and IT10 only after G27d, D81); "AI" never within a sentence of ReelsBuddy's quotation module; no count, share or names beside Xale AI's daily use; captions say "our screenshot" on real screens and "Sample screen" on samples; push 23's H2-family check over IT16, IT17, N3, C6, IT44, CP1, C1 and C8 before each post's date.

### 7.2 Files, with the clashes (push 25 merged and live; push 26 = logistics, revision 2; N37 inside push 27)

| File | Push 27 change | Push 25 | Push 26 | N37 | Handling |
|---|---|---|---|---|---|
| `src/content/services.ts` | ai-automation (§4.2); crm (903) and erp (1195) pointers | owns every IT entry (merged) | `relatedIndustries` on web, software, UI/UX, app, IT support, AI video, branding; one FAQ each on app and software | web-development (Calicut wordings) | **web-development is touched by push 26 and N37 (different fields): merge by hand.** Software untouched by push 27 |
| `src/content/prices.ts`, `src/lib/offers.ts` (`PRICE_SECTION`), `scripts/it-services.test.mjs` | the `ai-voice-assistant` row (D78) | the files | none | none | clean after push 25 |
| `src/app/pricing/page.tsx` | the AI section's H2, proof line and links | the file | none | none | clean |
| `src/content/types.ts` | `RealScreenArt` type; `Service.realScreens?` | `ServiceSlug`, `ProofNote`, `SampleArt` | `IndustrySlug`, `IndustrySection`, new fields | none | separate blocks |
| `src/components/art/RealScreen.tsx` (new), `src/app/services/_components/ServiceWork.tsx` | the component; the Work section renders it first | `ServiceWork` edited | none | none | clean |
| `src/content/case-studies.ts` (and the case study's figure slot) | Xale: the panel screen and two labelled lines | services lists | ZAJEL's `industry` | none | separate entries |
| `public/case-studies/xale/screens/*.webp` (new), `scripts/real-screens/crop-xale-ai.mjs` (new; sharp) | the crops and blurs | none | none | none | new files |
| `scripts/lib/it-lint.mjs`, `scripts/seo-lint.mjs`, `scripts/agent-tools/it-lint-negatives.mjs` | real-screen and AI-claims checks; `PRICE_POSTS` | the files | `pricePagePath` += `/industries/logistics`; `H2_FAMILIES`, industry overlap | the H2-family re-run for B14 | separate blocks; whichever merges second rebases |
| `src/content/reading.ts` | the AI page's picks | ERP and app picks | `industries.logistics` | none | separate blocks |
| `scripts/routes.json` | IT17, IT16, IT44, IT10 slugs | appended | appends 4 routes | B14 unchanged slug | **both append at the end: a certain, trivial textual conflict** |
| `src/content/blog/whatsapp-ai-chatbot-business.md` (C3) | the refresh (§5.5) | none | none | none | clean |
| `src/content/blog/*` new: IT17, IT16, IT44, IT10; `src/content/blog-figures.ts` | the posts; the IT44 sample and the reused voice screen | none | LG1 later | IT4, IT5; B14 rekey, C24's H2 | separate files |
| `public/samples/malayalam-assistant-chat.webp`, `scripts/sample-screens/malayalam-assistant-chat.html` | IT44's sample (push 27b) | the sample folder | none | none | new files |
| `src/content/city-pages.ts` | none from T21 | Calicut cost FAQ | none | the Calicut wordings | N37's |
| `src/components/ui/LinkedText.tsx`, `scripts/validate-posts.mjs` | none under (b) | | `isHeldHref` += held industries; `GATED` | | none now; (a) later touches **the same function** as push 26 |
| `src/content/company.ts` (home FAQ), nav and bento files | optional (b2) | | | | by eye at four widths |
| Docs: CONSENT-REGISTER, SEO-KEYWORDS, SEO-BLOG-PLAN, `docs/launch/rank-tracker.csv`, TASKS | register rows (§4.2.3; Xale AI daily use and Rust "reported by our team"), rule 7 and the AI row (§6.2), IT16, IT17, IT44, IT10 rows, round 4 rename, K171 to K180 and P06, D75 to D81, G31, N45 to N48, K29; N28 and N29 notes (the AI page's 24a and 24b items are already done by push 25) | push 25's rows | push 26's rows; D69 to D73, G29, N41 to N44, K28, K154 to K170, P04, P05 | rows | separate blocks; IDs don't collide |
| `docs/research/ai-agents-2026-10-09/` (new) and `docs/prompts/` (two prompts) | this plan, the five research files, `plan-tools/`, the prompts | | | | docs-only commit first |

Never build in `.claude/worktrees/it-25`. Push 27 is cut from `redesign/midnight` after push 25 merges (and after push 26 if it has merged), in its own worktree, and re-derives every "Old" string from the merged files.

### 7.3 Effort (one build lead on the 8 GB Mac; the IT plan's measured model: about half a working day a post, 1 to 1.5 days of build and checks per release; heavy jobs at most two at once, through `scripts/agent-tools/heavy`)

| Work | Working days |
|---|---|
| Docs-only commit (plan, research, prompts) | 0.25 |
| Real screens: crop and blur script, two WebP files and a phone crop, the founder's look at the blur | 0.25 to 0.5 |
| `RealScreen`, its type, the real-screen lint, negatives and tests | 0.5 to 0.75 |
| The AI-claims lint and its negatives | 0.25 |
| Copy: the AI page at constant length, `/pricing`'s AI section, the CRM and ERP pointers, the Xale case study's panel and lines | 1.25 to 1.5 |
| The price row (D78): `prices.ts`, `PRICE_SECTION`, tests, the cost FAQ | 0.25 to 0.5 |
| C3's refresh | 0.25 |
| N37's page edits: Calicut wordings (0.25), B14's rekey and retitle with the H2-family re-run (0.5), C24's H2 (0.1) | 0.85 |
| Registers and docs | 0.5 |
| Snapshot build, lints, muted browser pass at 390 and 1440 (AI, CRM, ERP, `/pricing`, Xale case study, Calicut page, web pillar, C3), the 10.5-screen and LCP checks, deploy, live curl, IndexNow | 0.75 to 1 |
| **Push 27a total** | **about 5 to 6.5** |
| Push 27b: IT17 (1), IT10 (0.5 to 1), IT16 (0.75), IT44 (0.75) and its sample screen (0.5, one heavy render), N37's IT4 and IT5 (0.5 to 1 each), build and deploy (0.25 to 0.5) | about 4.5 to 6.5, spread from 2 Nov to 8 Dec |
| The agents page (a), only at its triggers | about 6.75 to build, 0.75 to 1 at the opening (site §7) |
| Founder | about 30 to 45 minutes: D75 to D81, G31a to G31j, G27d, G27k |
| Cowork | N45 about 45 minutes; N46 about 45 minutes (stops at the first CAPTCHA) |

### 7.4 Build order

1. **After push 25's release:** the docs-only commit (this plan, research, prompts) and the TASKS rows.
2. **10 to 14 Oct:** Cowork runs N45 (round 3) and N46 (the Google read), after G30's after-push-25 prompt; both land before push 27a's copy freezes. The founder answers what he can of G31 (G31a and G31i matter first, for the screens); every default runs meanwhile.
3. **Push 26 first** (N37's order, D79): its logistics page must be live, held, before FLOW in Dubai on 4 and 5 Nov; cut A from 26 Oct or after 24b's first cut, about 5 days.
4. **Push 27a** (about 2 to 9 Nov, live about 9 to 10 Nov): register rows → real screens → the two new lints → the price row → the AI page → the other pages → C3 → N37's page edits → docs → snapshot build → muted pass → deploy.
5. **Push 27b:** posts drafted from about 2 Nov (light jobs), merged with 27a or just after it, each dated by §5.7; IT44's sample rendered alone.
6. **1 Dec:** read N48's triggers, the AI page's rows (K50, K140, K171 to K175), IT17's first impressions, D77's effect; D67's review (IT plan) the same day.

---

## 8. Forecast: 12 months, conservative and base (`plan-tools/forecast_ai.py`; output in `forecast_ai.out`)

### 8.1 Method (the IT plan's, forecast.md §2, unchanged)

- **Searches:** each Planner band becomes low (floor), mid (geometric midpoint: 10 to 100 → 31.6; 100 to 1K → 316; 1K to 10K → 3,162) and high (Planner's midpoint). One pool per phrase and location; India plus the four Gulf locations for topic searches; Kerala is inside India.
- **Clicks** = searches × click-through at the position (Advanced Web Ranking, unbranded, all devices, July 2026: #1 19.38%, #3 6.02%, #5 2.68%, #10 0.81%; positions 11 to 20 from its desktop curve, held non-increasing; past 20 = 0) × the post factor for AI Overviews (0.484 low, 0.696 mid, 1.0 high).
- **Enquiries** = clicks × buyer share (product 0.05, learn 0.3: the IT plan's intent factors) × the post enquiry rate (0.2%, 0.5%, 1.5%). **Clients** = enquiries × 1 in 10, 1 in 5, 3 in 10.
- **Ramp:** the IT plan's tier paths, by months since a post can first rank: R1 niche (mid: not indexed, 30, 18, 12, 9, 8, 7, 6, 6, 5, 5, 5), R3 national topics (not indexed, 45, 32, 25, 20, 17, 15, 14, 13, 12, 11, 10), R5 vendor-held (not indexed twice, 60, 45, 35, 28, 24, 20, 18, 16, 15, 14).
- **Conservative case:** scenario mid inputs, the slower tier (R5 for the product heads "ai calling agent" and "ai receptionist"; R3 for "malayalam ai chatbot", "whatsapp ai agent" and IT10's phrases), one month after the base case's first month.
- **Base case:** the faster tier (R3 for the product heads, as the IT plan treated C3's WhatsApp heads; R1 for the niche Malayalam phrase and IT10's), first ranking the month after publication; reported as the Monte Carlo median (4,000 draws, inputs drawn as the IT plan's `mc.py` does), which the IT plan says to use for planning.

### 8.2 Results (12 months from Nov 2026)

| Row | Searches a month (mid) | Conservative: tier, first month, clicks, enquiries | Base: tier, first month, clicks, enquiries (scenario mid) | Base, Monte Carlo median clicks, enquiries |
|---|---|---|---|---|
| IT17 "ai calling agent" | 3,288 | R5, Jan 2027, 34.1, 0.0085 | R3, Dec 2026, 97.5, 0.0244 | 94, 0.025 |
| IT16 "ai receptionist" + "ai phone answering service" | 3,389 | R5, Feb 2027, 19.4, 0.0048 | R3, Jan 2027, 84.6, 0.0211 | 84, 0.021 |
| IT44 "malayalam ai chatbot" | 442 | R3, Feb 2027, 9.0, 0.0022 | R1, Jan 2027, 33.9, 0.0085 | 42, 0.011 |
| C3 + "whatsapp ai agent" | 442 | R3, Jan 2027, 11.0, 0.0028 | R3, Dec 2026, 13.1, 0.0033 | 14, 0.004 |
| IT10 "ai automation examples" + "examples of ai automation" (D80) | 411 | R3, Jan 2027, 10.3, 0.0154 | R1, Dec 2026, 39.2, 0.0587 | 46, 0.076 |
| **Total** | | **83.7 clicks, 0.034 enquiries, 0.007 clients** (simulated: 122 clicks, 0.05 enquiries; 10th to 90th 0.01 to 0.21) | 268 clicks, 0.116 enquiries | **377 clicks (95 to 1,024), 0.18 enquiries (0.05 to 0.67), 0.03 clients** |
| Without IT10 | | | | 292 clicks, 0.08 enquiries |

**Bounds, not outcomes** (conservative tiers): every low input together gives 0 clicks; every high input together gives 1,357 clicks and 1.45 enquiries.

**Context.** The IT plan's own AI rows (the AI page's Kerala heads, C3, C6, N3, C7; scenario mid) already forecast **0.80 enquiries and 449 clicks** in the same year (scenario high 32), out of 12.0 for all IT pages and posts (scenario mid, with the critics' corrections; 23.4 simulated). Push 27's new rows add about 4% (conservative) to 15% (base, scenario mid) to AI's enquiries and under 1% to IT's.

**One sensitivity that matters:** if people searching the product heads hired a builder as often as people choosing a vendor (intent factor 0.3 instead of 0.05; demand §8.3), the base median rises to **0.61 enquiries and 0.12 clients** (10th to 90th: 0.12 to 2.18 enquiries). IT16's and IT17's Search Console rows test that, which is the only cheap way to learn it.

### 8.3 The arithmetic, worked: IT17's India pool, conservative case

"ai calling agent", India, 1K to 10K → 3,162 searches a month (geometric midpoint). R5's mid path from January 2027: not indexed in January and February, then positions 60, 45, 35, 28 and 24 (past 20: no clicks), then 20 in August, 18 in September and 16 in October.
- August: 3,162 × 0.27% × 0.696 = **5.9 clicks**; September: 3,162 × 0.55% × 0.696 = **12.1**; October: 3,162 × 0.67% × 0.696 = **14.7**. India: 32.7 clicks in the year; the four Gulf pools (31.6 searches each) add 1.4: **34.1 clicks**.
- Enquiries: 34.1 × 0.05 (product buyer share) × 0.5% (post rate) = **0.0085**; clients: 0.0085 × 1 in 5 = **0.0017**.

### 8.4 What the forecast leaves out

Conversion of the people who reach the AI page another way (outreach, referrals, the founder's network, the Xale team's prospects for builds outside education), now with prices, real Malayalam screens and the rules line; AI answers citing the page; the Kerala builder wordings, which count zero until round 3 measures them (H2); and the gated marketlube.ae AI page, the largest AI block (5.64 of 20.92). Search alone won't pay for push 27 in year one; the page and posts are the place that sales conversations and AI answers can point to.

---

## 9. Decisions and founder questions (answer by ID, for example "D78: no"; each default runs until you answer)

### 9.1 Decisions

| ID | Question | Default | Why |
|---|---|---|---|
| **D75** | Push 27 makes `/services/ai-automation` the AI agents home (§4.2), and `/services/ai-agent-development` opens only on §4.3's five triggers (N48)? | **Yes** | 4 of 10 shared URLs with the page's own search; 1 proof subject of 3; 34 of 118 indexed; no agent build wording at 100 to 1K in Kerala |
| **D76** | SEO-KEYWORDS rule 7 amended as §6.2: marketlube.in owns AI agent build and hire searches (AI page) and guide searches (IT16 "ai receptionist", IT17 "ai calling agent", IT44, C3); xale.in keeps the product searches and the bare "ai voice agent" | **Yes** (your 9 Oct words: "you can talk about getting ai agents in marketlube as well") | one owner per search, across both domains |
| **D77** | Retitle the AI page "AI Agent and Automation Company in Calicut, Kerala" with the H1, meta and keyword of §4.2, if its Search Console row on the build day shows no top-20 position and fewer than 20 impressions in 28 days? | **Yes, under that condition**; otherwise the title stays and only the meta changes | the title is the strongest signal for the agent wordings; the condition protects anything already ranking |
| **D78** | A new price row: an assistant on your own data by chat and by voice, in English or Malayalam, from ₹2.5 lakh (AED 13,000), 6 to 8 weeks? | **Yes** (pricing delegated, 8 Oct) | your proof is exactly this product; ₹1.5 lakh's scope doesn't include voice (§4.2.2) |
| **D79** | Push order: push 26 (logistics) first, then push 27a? | **Yes** (N37's order) | the logistics page must be live, held, before FLOW (4 and 5 Nov); 27a adds no URL, so waiting costs no slot |
| **D80** | IT10 "AI Automation Examples From Systems We Built" moves from the IT plan's outline release (N30) into push 27b, dated Thu 19 Nov? | **Yes** | the biggest AI post value (2.42); it shares this push's proof |
| **D81** | Until G27d is answered, IT16 and IT10 name no client: one sentence links the AI page, where D66's line lives; after G27d, D66's (or your new) wording once, and the register's Skymark row gains the post. This replaces the IT plan's "G27d first" gate on both | **Yes** | the posts stop waiting on G27d without widening the claim |

### 9.2 Questions only you can answer (safe wording until then)

| ID | Question | What it opens | Default until you answer |
|---|---|---|---|
| **G31a** | Whose workspace are the two screenshots from: a client's (Skymark's?), Xale's own, or a demo? | the call count shown or blurred; a register §9 note | the staff name and the call count blurred, the dashboard strip cropped, never said whose |
| **G31b** | Can Xale's customers pick the model in that picker, or is it a staff setting? | the panel caption | the picker shows in the crop; the caption says "a model picker" and names no model; copy never says which model runs Xale AI or our builds |
| **G31c** | May we name Rust, and for which part (Xale AI's analysis, the reports engine, the whole backend)? Is there a measured answer time (median seconds, over how many questions, which period), ideally published on xale.in first? | a speed line; Rust on the AI page | Rust only in IT44: "Its backend analyses that data in Rust, built for fast answers on large call and CRM logs (reported by our team)"; no time figure anywhere |
| **G31d** | Does "all our clients use it every day" cover the voice assistant, the chat, the telecaller, or all three? Would Xale publish a usage figure as its own (for example questions answered last month)? | a number we could quote as Xale's own figure | "Xale's customers use Xale AI every day, by text or by voice (reported by our team)"; no count, share or names |
| **G31e** | Can Xale AI answer incoming calls today, or only calls a person starts on one student? | an incoming-call line for Xale | person-started only, as xale.in says; incoming calls ring a person by rules (xale.in/call-routing-crm) |
| **G31f** | For agents we build for businesses not on Xale: Xale AI's stack or per client? Which telephony have we run a voice agent on (TeleCMI, Exotel, Plivo, a SIM)? | a "how we build it" section in IT17 | the price row's scope only ("on your existing telephony"); IT17's build costs are our arithmetic from public prices, labelled |
| **G31g** | A 20 to 30 second screen recording of Xale AI, by text and by voice, on a question whose answer names nobody ("How many leads came in today?"); may we state the answer time we measure in it, as "in our recording"? | stronger proof; a checkable speed line | the two screenshots only; no timing |
| **G31h** | A Gulf language for voice agents (Arabic, or English for Gulf callers)? | a Gulf voice scope | English and Malayalam only; AED prices are for that scope |
| **G31i** | Please check the English of the two Malayalam lines ("Which employee made the most calls today?"; "[name] made the most calls today: [number] calls") and say who writes the Malayalam for IT44's sample | the captions; IT44's sample | the captions ship only inside the page preview you approve; IT44's sample waits for a native writer |
| **G31j** | (the Xale team's call) May xale.in carry one sentence linking marketlube.in for custom AI agents, besides the footer credit? | a contextual link from xale.in/ai-crm or /about | the footer credit only |
| **G27d** (open) | Skymark's AI receptionist: Xale AI (its telecaller or assistant) or a separate build that answers incoming calls? Calls, WhatsApp or both? Which languages? Live since when? Is Skymark happy to be named? | IT16's and IT10's proof; a second subject for the agents page if it is a separate build | D66's sentence on the AI page, the CRM pointer and `/pricing`; no client in IT16 or IT10 (D81); never on a `proofGate` page |
| **G27k** (open) | Any AI agent, chatbot or WhatsApp AI agent built for a client outside Xale that we may name? | a proof subject for the agents page | "we build" stays an offer |
| **G27e** (open) | Does a model draft ReelsBuddy's proposals and quotations? | a third subject | never called AI |

### 9.3 Next-up rows and the known issue (for TASKS)

- **N45:** Cowork, Keyword Planner round 3: 80 AI agent phrases in six locations (§10.1); results to `docs/research/keyword-planner/2026-10-<day>-ai-round3/`, parsed with round 2's `parse.py` (add a guard for a missing `single-*.csv`); then H1 to H11 of §2.3 applied.
- **N46:** Cowork, the signed-out Google read of 16 AI agent searches from Kozhikode (§10.2); D58's threshold for N48; §3 re-based on Google.
- **N47:** push 27b posts (IT17, IT10, IT16, IT44, with N37's IT4 and IT5), dated by §5.7 and re-slotted every Monday.
- **N48:** `/services/ai-agent-development`, held: opens only on §4.3's five triggers; read on 1 Dec and monthly.
- **K29:** a service held only by `proofGate` is in neither `validate-posts`' `GATED` list nor `LinkedText`'s `isHeldHref`, so links to it would reach a noindex page unflagged; fix before any held service page exists.

### 9.4 Rank-tracker rows (`docs/launch/rank-tracker.csv`, appended; 14 columns; Kozhikode, mobile)

```csv
K171,ai agent development company in kerala,kerala,P2,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Push 27: the title (D77) and FAQ 3. Not measured (round 3, H2). Bing 9 Oct: KriraAI #1 and #4, no Malayalam or prices on page 1; shares 4 of 10 URLs with K140's search"
K172,ai chatbot development company in kerala,kerala,P3,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Push 27: FAQ 3. Not measured. DuckDuckGo 9 Oct: 4 Kerala firms of 10 (Bing served a degraded page)"
K173,ai chatbot development company in calicut,calicut,P2,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Push 27: FAQ 3 (our Calicut office). Not measured. Bing 9 Oct: six Calicut or Kozhikode firms, Logiolegion #1; the most winnable of the 27 AI searches (serp.md)"
K174,ai voice agent kerala,kerala,P3,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Push 27: the voice deliverable and FAQ 5. Not measured. Bing 9 Oct: national vendors' Kerala and Malayalam pages, no Kerala builder"
K175,malayalam ai voice agent,kerala,P3,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Push 27: FAQ 5. Not measured (a Google suggestion); shares 3 of 10 URLs with K174's search"
K176,ai calling agent cost in india,cost,P3,/blog/ai-calling-agent-cost-india,"Kozhikode, Kerala, India",mobile,,,,,,,"IT17 (12 Nov). Not measured (round 3, H3); 'ai calling agent price in india' on Bing 9 Oct: seven vendors' cost guides"
K177,ai calling agent,post,P3,/blog/ai-calling-agent-cost-india,"Kozhikode, Kerala, India",mobile,,,,,,,"Watch: 1K to 10K India (Rs 401); Bing 9 Oct: platforms and lists; IT17 owns it as a guide (D76)"
K178,ai receptionist,post,P3,/blog/ai-receptionist-india,"Kozhikode, Kerala, India",mobile,,,,,,,"Watch: 1K to 10K India, up 900% year on year (Rs 249); Bing 9 Oct: 10 of 10 products; IT16 (1 Dec)"
K179,malayalam ai chatbot,post,P3,/blog/malayalam-ai-chatbot,"Kozhikode, Kerala, India",mobile,,,,,,,"IT44 (8 Dec). 100 to 1K India and Kerala (Rs 29), latest month down 99% on three; consumer apps hold page 1"
K180,whatsapp ai agent,post,P3,/blog/whatsapp-ai-chatbot-business,"Kozhikode, Kerala, India",mobile,,,,,,,"C3's refresh (push 27a). 100 to 1K India (Rs 135); Bing 9 Oct: Meta's own pages at #1, #5, #6 and #7"
P06,ai telecaller,proof,P3,https://www.xale.in/ai-telecaller,"Kozhikode, Kerala, India",mobile,,,,,,,"Xale proof watch (xale.in's product search, rule 7): 100 to 1K India (Rs 432); Bing 9 Oct: Indian products, xale.in not in the top 10"
```

K50's note gains, if D77 retitles: "Push 27 (D77): title 'AI Agent and Automation Company in Calicut, Kerala' from <date>; the exact phrase left the title." **The Search Console AI group** takes the demand stage's widened RE2 pattern (demand §2), which also catches "ai business analytics", "voice bot", "ai answering service", "ai assistant", "conversational ai" and "malayalam (ai|voice|chat)"; under (a) the saved Page filter gains the new slug.

---

## 10. Cowork prompts (save both in `docs/prompts/` with the docs commit; run them from the founder's Chrome; neither may click phone, email or WhatsApp links)

### 10.1 N45: Keyword Planner round 3 (the demand stage's list, checked against every earlier run; unchanged here)

Run it before push 27a's copy freezes. 80 phrases in nine sets (A agent builds, B voice agents, C receptionists and sales or support agents, D WhatsApp, E cost, F ask your data, G language, H industry, I UAE); what each set decides is §2.3. Three of the task's examples are already measured and are not in it ("ai agents for business" and "ai chatbot for business", 100 to 1K India; "ai voice bot", 100 to 1K India). The IT plan's November Discover run becomes round 4. Round 2's `parse.py` reads the results; add a guard so a run without `single-*.csv` files doesn't fail.


```
You are working in Althameem's signed-in Chrome for Marketlube (https://marketlube.in), a growth partner in Calicut (Kozhikode), Kerala. This is round 3 of the IT keyword research, for AI agents (round 1 ran on 8 Oct with 708 phrases, round 2 on 9 Oct with 105). Job: Google Keyword Planner volumes for 80 AI agent phrases in six locations, with exactly the round 1 and round 2 settings, and report back. Read-only research.

ACCOUNT: the same one as rounds 1 and 2: Google account 123althuy@gmail.com, Google Ads account "Marketlube | Digital Solutions" (ID 319-927-7100).

RULES (follow strictly)
- Read-only. Do NOT create, edit, pause or enable any campaign, ad, budget, conversion, audience or setting. Don't save a plan.
- Do NOT enter or change billing or payment details, accept new terms, or start any paid plan. If Keyword Planner asks you to create a campaign, switch modes or add billing: STOP and tell me.
- If a page asks for a password or a 2-step code, stop and ask Althameem.
- Never click phone, email or WhatsApp links.

STEPS
1. Keyword Planner > "Get search volume and forecasts". Paste ALL the phrases below in one go (leave out the "SET" header lines), click "Get started". If Keyword Planner merges near-twins, note which and run them on their own afterwards, as in rounds 1 and 2; if it merges nothing, say so. Two phrases are in Malayalam (one in Latin letters, one in Malayalam script): keep them; if Keyword Planner rejects or changes either, note it.
2. Historical metrics, Google only (not search partners), the last 12 months available, all languages (as rounds 1 and 2). Download the .csv once per location, each run with only the location named: RUN 1 India · RUN 2 Kerala, India (the state) · RUN 3 United Arab Emirates · RUN 4 Qatar · RUN 5 Saudi Arabia · RUN 6 Oman, Bahrain and Kuwait together. Write down each file name and its run.

THE PHRASES (80)
SET A (AI agent builds: hire wording)
ai agent development company
ai agent development company in india
ai agent development company in kerala
ai agent development company in dubai
ai agent development services
custom ai agent
custom ai agent development
custom ai agents for business
ai agent developers
ai agent company in india
ai agency in kerala
ai development company in calicut
ai chatbot development company
ai chatbot development company in kerala
ai chatbot development company in calicut
chatbot development company
SET B (Voice agents: build and vendor wording)
ai voice agent development company
voice ai company
voice ai india
conversational ai company in kerala
conversational ai companies in india
voice bot development company
ai calling agent company
ai calling agent india
ai voice agent india
ai calling software
ai voice agent platform
ai voice bot for customer service
ai voice agent kerala
ai calling agent in kerala
SET C (Receptionists, telecallers, sales and support agents)
ai receptionist india
ai receptionist for small business
ai virtual receptionist
ai telecaller india
ai telecaller software
ai sales agent
ai sales agent india
ai customer service agent
ai customer support agent
ai voice assistant for business
ai assistant for business calls
SET D (WhatsApp agents)
whatsapp ai agent for business
whatsapp ai chatbot for business
whatsapp chatbot development
SET E (Cost and price)
ai calling agent price in india
ai calling agent cost
ai voice agent cost
ai voice agent pricing
ai receptionist cost
ai agent development cost
whatsapp ai agent price
ai automation cost in india
SET F (Ask your data: the analytics assistant)
ai crm assistant
ai sales analytics
ai call analytics
ai assistant for sales team
ai assistant for business owner
SET G (Language: Malayalam, Manglish, Hindi, Arabic)
malayalam ai voice agent
malayalam ai calling agent
ai calling agent malayalam
malayalam voice ai
malayalam ai assistant
malayalam chatbot for business
ai telecaller malayalam
malayalam samsarikkunna ai
മലയാളം എഐ ചാറ്റ്ബോട്ട്
hindi ai voice agent
arabic ai voice agent
ai voice agent indian languages
SET H (Industry)
ai receptionist for hospitals
ai calling agent for real estate
ai telecaller for real estate
ai calling agent for education
ai calling agent for study abroad
ai calling agent for lead generation
ai calling agent for ecommerce
ai chatbot for real estate
SET I (UAE wording)
ai calling agent dubai
ai voice agent in uae
ai receptionist dubai

REPORT BACK
1. The account used, and that the numbers are ranges (or exact).
2. Every file name with its run.
3. Any merged, renamed or rejected phrases (the two Malayalam ones especially), and any blocker.
4. End with a section titled "PROMPT FOR CLAUDE CODE" listing the files and their runs (Claude Code reads the files from Downloads).
```

### 10.2 N46: the signed-out Google read of the AI agent searches, from Kozhikode (new)

```
You are working in Althameem's Chrome for Marketlube (https://marketlube.in), a growth partner in Calicut (Kozhikode), Kerala. Job: read Google's own first page, signed out, from Kozhikode, for 16 AI agent searches, and report back. Read-only research. It decides whether an AI agents page would be a separate search from our AI automation page.

RULES (follow strictly)
- Open a new Guest window (or an Incognito window) so Google shows results that are not personalised. Do not sign in to anything.
- Go to https://www.google.com/?hl=en&gl=in . If Google's footer shows a location other than Kozhikode or Calicut, Kerala, write it down; don't change any device or account setting.
- One search at a time, 20 to 40 seconds apart. If a CAPTCHA or an "unusual traffic" page appears: STOP at once and report which searches are done. Don't try to get around it.
- Never click an ad, a phone number, an email address, a WhatsApp or wa.me link, a map pack's Call or Directions button, or any form. Only read the page; open nothing except to read an AI Overview's list of sources.

SEARCHES (in this order; the first 8 matter most)
1 ai agent development company in kerala
2 ai automation company in kerala
3 ai development company in kerala
4 ai chatbot development company in kerala
5 ai chatbot development company in calicut
6 ai calling agent
7 ai receptionist
8 malayalam ai chatbot
9 ai voice agent kerala
10 malayalam ai voice agent
11 ai calling agent price in india
12 ai receptionist india
13 whatsapp ai agent
14 ai voice agent development company
15 ai agent development company india
16 ai telecaller

FOR EACH SEARCH, write down
- the time (IST);
- whether a map pack shows, and whether Marketlube is in it;
- whether an AI Overview shows, and the websites (domains) it lists as sources;
- how many ads show above the results;
- positions 1 to 10 of the ordinary results: the domain, the full URL, and the page type (directory; list or "top N" article; firm home page; firm service or city page; product or software page; guide or blog post; Meta or WhatsApp page; consumer chat app; other);
- the position of marketlube.in and of xale.in, or "not in top 10";
- the first four "People also ask" questions, if the box shows.

REPORT BACK
1. A CSV named ai-agents-google-2026-10.csv with the columns: search, date, time_ist, map_pack, marketlube_in_pack, ai_overview, ai_overview_sources, ads_top, position, domain, url, page_type, marketlube_position, xale_position.
2. A short text report: the location Google showed, any CAPTCHA, any result in Malayalam, the People also ask questions, and anything unusual.
3. Save both to Downloads and end with a section titled "PROMPT FOR CLAUDE CODE" naming the files.
```

**How the answers are used:** for searches 1, 2 and 3, count the URLs shared between page 1s. Two or fewer shared with both 2 and 3 passes leg 1 of the agents page's triggers (§4.3; D58's threshold); three or more keeps one page. Searches 4 to 16 re-base §3.3's order on Google, and the AI Overviews' sources say which pages AI answers already cite.

---

## 11. Risks

| # | Risk | What it would do | Mitigation |
|---|---|---|---|
| 1 | One URL serving two intents (automation and agents) | Google ranks the AI page for neither head | agents lead the deliverables and FAQs; the title only under D77's condition; the agents page's triggers watched monthly (N48) |
| 2 | The product heads stay out of reach | IT16 and IT17 bring readers, not buyers: about 0.05 enquiries between them in the base median | their Search Console rows test the vendor-choice sensitivity; nothing else is built on the heads |
| 3 | All the AI proof is one product of our own, in one vertical | buyers or reviewers read it as self-referential; a critic counts it as one subject (correctly) | labels and read dates on every Xale fact; real, dated screens; G27k and G27d asked; no client result claimed |
| 4 | The screenshots carry a client's data (very likely Skymark's workspace) | a privacy or consent problem; register §9 | crop and blur as checked (proof §5); never say whose; the count stays blurred; register rows before the deploy; G31a |
| 5 | Wording drifts into claims we can't support ("no delay", "TRAI compliant", "Xale's AI receptionist", an autodialler) | false claims on a page or post | the new AI-claims lint (§7.1) plus the sweep |
| 6 | TRAI's A2P start date is unknown (Gazette date not found) | a wrong date in IT17 or on the page | "from mid-November 2026 at the earliest", re-read on the day; not legal advice; the page names the amendment, not a start date |
| 7 | xale.in changes its pages often (/ai-crm was updated 25 Sep, then 8 Oct) | a quote that no longer matches xale.in | re-read /ai-crm, /ai-telecaller and /pricing on the build day; keep the saved copies with the date |
| 8 | Malayalam accuracy and token cost in delivery | a client build that underperforms or costs more than quoted | the 30-day pilot; tests on the client's own recordings, names and numbers; costs priced on Malayalam samples |
| 9 | The weekly URL budget | low-value AI posts take slots from higher-value IT posts | IT44 last; re-slot every Monday; IT16 and IT44 move only if round 3 raises them |
| 10 | Cannibalising our own pages | IT17 against N3 (cost), IT44 against CP1 (Xale AI's story), C3 against the AI page's WhatsApp FAQ | distinct H2s, one home per proof (§4.2, §5), the H2-family check before each date |
| 11 | Competing with xale.in | a marketlube.in page and a xale.in page split one search | rule 7 amended (D76); no "AI telecaller" or "AI CRM" in marketlube.in's titles, H1s, H2s or metas |
| 12 | The phone budget | the AI page past 10.5 screens at 390, or the Work section past 1.3 | the panel goes to the Xale case study; the FAQ drops a question; measured in the muted pass |
| 13 | A second rewrite of copy push 25 just reviewed | regressions in reviewed copy | constant length, re-derived "Old" strings, the sweep re-run |
| 14 | The new price row is mis-scoped | a quote below cost for a Malayalam voice assistant | a "from" price on the list's own rule; reviewed on 9 Jan 2027 with the rest |
| 15 | Google's Gemini 2.5 native-audio preview shuts down on 17 Nov 2026 | if Xale's live voice uses it, the screen could change | our copy never names a model; the screenshot is dated; nothing to change on our side (whether Xale uses it is unknown) |
| 16 | Cowork reads stop at a CAPTCHA, or round 3 merges phrases | missing evidence for §2.3 and §4.3 | defaults run; the first 8 searches are the ones that decide; merged twins are noted, as in rounds 1 and 2 |

---

## Could not verify, and assumptions

- **Google's order** for every AI agent search is unread; every results-page reading here is Bing's index (DuckDuckGo and Bing, 9 Oct), about 2% of India's searches. N46 reads Google.
- **Volumes** for the Kerala and Calicut builder wordings, IT17's and IT16's cost wordings and the Malayalam business wordings are unmeasured (round 3). The forecast counts them as zero.
- **The AI page's Search Console row** (D77's condition) and whether Google has indexed the page are unknown.
- **Founder-only facts:** daily use of Xale AI by Xale's customers and the Rust backend (neither is on xale.in); whose workspace the screenshots show (G31a); whether customers see the model picker; whether Xale AI can answer incoming calls (G31e); what Skymark's receptionist is (G27d).
- **Translations** of the screenshot's Malayalam are the proof stage's, to be checked by a native reader (G31i).
- **Phone heights** of the screens are computed from their crop ratios at an assumed 358 px content width; the phone crop's coordinates are not yet made (assumption: the full crop's Malayalam is unreadable at that width).
- **Unique facts** after the rewrite are estimated from the site stage's simulation; the real count comes from the snapshot build.
- **TRAI's Gazette date** for the Third Amendment, the UAE's official texts, and Meta's own rate cards were not read (facts §8); the UAE Central Bank's rule was read only through Pinsent Masons and Gulf News.
- **Vendor prices** are as read on 9 Oct 2026 and are re-read on each post's day; dollars at ₹96.6149 (FBIL, 9 Oct), re-converted on the day.
- **The forecast's inputs** are the IT plan's (a US click-through curve, assumed enquiry and close rates) plus my choice of tiers (R5 or R3 for the product heads, R3 or R1 for the niche phrases) and first months.
- **The break-even model** assumes the build repaid over 24 months, our care plan at its ₹10,000 floor, and the platforms' published per-minute rates with telephony as each states it.
- **The new row's** 2.5 person-months is my estimate.
- **Push timing** (push 26 from 26 Oct or after 24b's first cut; push 27a after it; one heavy build at a time on the 8 GB Mac) is the trackers' plan, not a commitment.
- **Push 25's copy** is read at `5b5cbc5` with its reviewers still running; every "Old" string is re-derived after it merges.
- **D58's threshold** (2 shared URLs or fewer means two intents) is borrowed from the web split and applied here by analogy.

## Files

In `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/ai-agents-plan/`:
- `plan.md` (this file);
- the research it rests on: `proof.md`, `serp.md`, `serp.csv`, `demand.md`, `clusters.csv`, `site.md`, `facts.md`, with their tool folders;
- `plan-tools/`: `measure.py`, `strings.txt` and `measure.out` (every title, meta and heading); `overlap.py` and `overlap.out` (results-page overlap); `forecast_ai.py` and `forecast_ai.out` (the 12-month forecast); `breakeven.py` and `breakeven.out` (IT17's model);
- `plan-parts/` (the pieces this file was assembled from, and the round 3 prompt's source).
