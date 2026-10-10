# AI agents demand: what Keyword Planner shows (push 27, T21)

**For:** the AI agents plan (push 27, task T21, with N37), the founder's 9 Oct permission: "you can talk about getting ai agents in marketlube as well". **Written:** 9 Oct 2026, 16:20 to 17:00 IST. **Research only:** nothing in the repo, its worktrees, the live sites or any account was changed. Web requests: 16 Google suggest calls (16:26 to 16:27 IST, 5 seconds apart, `demand-tools/suggest-r3.json`). Everything else is files already on disk.

**Inputs:** `docs/research/keyword-planner/2026-10-09-it-round2/` (README, `volumes-round2.csv`, the 12 raw exports); `2026-10-09-it/` (README, `volumes-708.csv`, `discover-ideas.csv` and all 21 raw exports); `2026-10-07/` (the India and Kerala list exports); the IT plan (`docs/research/it-services-2026-10-09/plan.md`, revision 2 with its round 2 line) and its demand stage (`demand.md` section 2, `demand-tools/build_demand.py`), whose value method this file copies; `docs/research/it-founder-answers-2026-10-08.md` (rounds 1 to 3 and the follow-up); the founder's two screenshots in `source-media/xale-ai/` (viewed); this folder's sibling captures, used only to read intent: `serp-raw/ddg/` (DuckDuckGo, Bing's index, 9 Oct 16:22 to 16:26), `serp-raw/suggest*/` (Google suggest, 16:15 to 16:22) and `raw-xale/` (xale.in pages saved 16:16 to 16:17).

**Outputs:** this file; `clusters.csv` (64 rows: 58 AI agent clusters and 6 skip groups); `demand-tools/ai-phrases-valued.csv` (all 2,171 phrases the net caught, each with its cluster, intent, six-location ranges, bids, competition index and trend); `demand-tools/facts.json`. Scripts that rebuild everything: `parse_raw.py`, `classify.py`, `build_clusters.py`, `summarize.py` (run with `python3 -I`).

---

## 1. In one minute

1. **Almost all AI search in our markets is consumers chatting with AI.** The net caught 2,171 AI phrases; 350 are business searches for agents, chatbots, automation or AI builds. The consumer and generic AI searches (chat apps, free chatbots, "ai chat", "chat gpt ai") sum to about 12.5 million a month in India at midpoints and about 215,000 in Kerala. Every business AI cluster together is about 192,000 in India and 16,850 in Kerala.
2. **The AI agent volume is in product searches, and their results are software products.** "ai calling agent", "ai receptionist" and "ai voice agent" are each 1K to 10K a month in India (top bids Rs 401, Rs 249 and Rs 302), with "whatsapp chatbot" and "whatsapp ai chatbot" also at 1K to 10K. "ai receptionist" is up 900% year on year. Page 1 for all of them is self-serve SaaS platforms and "best of" lists (SERP stage, DuckDuckGo, 9 Oct).
3. **The build wordings are small.** "ai agent development" is 100 to 1K in India (Rs 222) and 10 to 100 in Kerala. "ai voice agent development" and "ai voice agent company" are 10 to 100 (round 2). Every Kerala-named AI wording measured so far has no data. The wordings a Calicut builder would title a page with ("ai agent development company in kerala", "ai chatbot development company in calicut") have never been measured: round 3 does that (section 10).
4. **Kerala-located demand is thin.** 18 AI phrases reach 100 to 1K from Kerala, in 9 Planner pools: three bare build heads ("ai development company", "ai developers", the "ai automation" pool), "whatsapp chatbot", four chatbot-platform phrases and "malayalam ai chatbot". Every voice, calling, receptionist, telecaller and agent phrase is 10 to 100 in Kerala, though Kerala bids are real: "ai agents for business" Rs 572, "ai calling agent" Rs 242, "ai telecaller" Rs 203 with a competition index of 86.
5. **"malayalam ai chatbot" is a consumer search that has faded.** It is 100 to 1K in India and in Kerala, but its top bid is Rs 29 (the consumer AI-chat bid level), its competition index is 15, and the latest month is down 99% on three months earlier (India and Kerala; YoY -90% in India). Page 1 is free Malayalam chat apps (Malayalam.Ai, Engane.AI, YesChat, AskBharat). "malayalam voice bot" has no data. So the founder's Malayalam chatbot is strong proof, not a keyword: it belongs in the AI page's copy and FAQs. The business wordings ("malayalam ai voice agent", "ai calling agent malayalam") exist in Google suggest and already have vendor pages (Edesy, Botify, Bolcho, SvaraCall); round 3 measures them.
6. **Gulf clicks cost the most and are rare.** UAE, Qatar and Saudi bids for "ai calling agent" are Rs 2,279, Rs 1,815 and Rs 2,466 against Rs 401 in India, but every Gulf voice and agent phrase is 10 to 100. Only bare build heads and "whatsapp chatbot" reach 100 to 1K in the UAE (Rs 585 to 1,723), and those belong to marketlube.ae (gated, D42 and D48).
7. **Value, the IT plan's way, totals 16.7 for all AI agent demand** (the IT plan's 235 buyer clusters total 567.4; WEB-KL alone is 10.3). The biggest rows are posts: AI automation examples and business automation 2.42 (IT10, CP1), AI cost 1.35 (N3), WhatsApp AI agents 1.29 (C3), AI agents for business 1.19 (C6), AI calling agent 1.00 and AI voice agent 0.87 (IT17), AI receptionist 0.43 (IT16). About 70% of all AI agent value (11.7 of 16.7) sits with posts; most of the rest is gated on marketlube.ae or skipped. The AI page's own Kerala rows add up to 0.13.
8. **Two sensitivities change the picture, and both are decisions, not data.** If AI builds were sold as a national service and India-wide bare searches counted, the build heads would be worth about 47 (mostly "ai development company" and the "ai automation" pool), but those results are national lists and directories, not local pages (section 7). If product searchers were valued as vendor choice (factor 0.3 instead of 0.05), the product clusters would rise about six times, to about 41 in all; that is the upside the founder's permission opens, and it should be tested with posts before any page.
9. **A new AI agents money page fails its gate today.** No build wording is at 100 to 1K in Kerala, and the IT plan's voice page gate (section 5.13: a build phrase at 100 to 1K and a third voice build) is not met: Xale's telecaller and its live Malayalam voice are one product (counted once; assumption: the gate counts distinct subjects, as push 25's gate code does), and Skymark's receptionist waits on G27d. Round 3 tells us whether "ai agent development company" or "custom ai agent development" clears 100 to 1K.
10. **Wording follows demand.** "AI agents" and "AI automation" are rising ("ai automation" pool and "ai workflow automation" YoY +900%); "generative ai development company" (1K to 10K) is down a band year on year. Titles and headings should say AI agents, voice agents, chatbots and automation, not "generative AI".

---

## 2. Method (the IT plan's, extended to AI agents)

**Selection.** The IT plan's AI regex (plan section 9.2), widened to agents, chatbots, voice bots, receptionists, telecallers, assistants and "ai for business". RE2-safe, so it can also replace the Search Console AI group:

```
\bai (automation|agents?|development|developers?|chatbots?|crm|erp|receptionists?|voice|integration|calling)\b|\bai[- ]powered (crm|erp|business)|chatbot|voice agent|receptionist|telecaller|workflow automation|\bai[- ]?agents?\b|\bai (sales|support|customer (service|support)|phone) agents?\b|agentic|calling agents?|\bchat ?bots?\b|voice ?bots?|voice ai|conversational ai|telecall|\bai[- ]?(assistants?|callers?|calls?|phone|analytics|business analytics)\b|virtual receptionist|answering service|\bai (for|in) (small )?business|\bai (for|in) (crm|erp)|\berp with ai|whatsapp (ai|bot|agent|automation)|malayalam (ai|voice|chat)
```

Tested on 22 sample queries: it keeps "ai calling agent for real estate", "conversational ai company in kerala", "ai assistant for business owner", "ai sales agent", "voice ai india" and "malayalam ai voice agent"; it drops "ai video production company in kerala", "ai consultant in kerala", "marketing automation agency", "ai seo", "chatgpt" and "sales agent jobs". On the data it matches 1,067 phrases (the IT plan's pattern 856). A broader net (any "ai", chatbot, bot, agent, assistant, automation, GPT, LLM or RPA wording) caught 2,171, so nothing AI-related was missed, and every phrase was then kept or excluded by written rules in `classify.py`.

**Exclusions (1,821 phrases, value 0, shown in `clusters.csv` as X rows so the size of what we skip is visible):** consumer chat apps, assistants and their brands (469); chatbot trivia with no business wording (279); vendor and platform brands, which are navigational (275); research, news and general AI learning (146); general AI terms (135); developer, open-source and do-it-yourself searches (122); consumer and adult chat (96); marketing, test and sales-force automation tools (78); "free" tool searches (68); consumer chat heads that Planner pools with consumer AI chat (63); industrial, QA and generic automation (41); AI for web development and website builders (23); human agents' CRMs (11); courses and jobs (4); AI video and media tools (4); non-AI CRM and invoice tools (3); and 4 moved at clustering (an RPA institute, Selenium and YouTube automation, "conversational ai app").

**What was kept: 350 phrases (321 with data):** 16 from round 2's list, 56 from round 1's 708, 3 from the 7 Oct list and 275 from round 1's Discover run.

**Data precedence.** For each phrase: round 2's list, then round 1's list, then the 7 Oct list, then Discover. Lists give six locations (India, Kerala, UAE, Qatar, Saudi Arabia, Oman + Bahrain + Kuwait). Discover gives Kerala, India, UAE and "gcc5" (Qatar, Saudi Arabia, Oman, Bahrain and Kuwait lumped), so a Discover-only phrase has no Qatar, Saudi or OBK split; its gcc5 figure is shown and never valued. Ranges, not counts (no ad spend): midpoints 10 to 100 = 50, 100 to 1K = 500, 1K to 10K = 5,000, 10K to 100K = 50,000; every cell carries its floor and ceiling. Kerala is inside India: never add them.

**Clusters (`clusters.csv`).** Six intent buckets, as asked: build or hire (B- and H- rows), product or tool (P-), cost (C-), how-to or learn (L-), language-specific (LANG-), industry-specific (IND-). Inside them, by what is searched for (agents, voice and calling, receptionists, telecallers, WhatsApp, chatbots, analytics, automation, AI development, AI CRM and ERP). Bare build nouns ("ai development company") are localised rows, one per market (@KL, @UAE, @QA, @KSA, @OBK), exactly as the IT plan did; place-named builds are H- rows by market.

**Value, exactly as the IT plan computed it (its demand.md section 2):**

> value_score = sum over the value locations and over Planner pools of (pool midpoint x top-of-page bid, high, in INR, capped at Rs 5,000) x intent factor, divided by 100,000 (INR lakh), x proof fit.

- **Intent factors:** hire 1.0; hire-head (a bare service noun) 0.4; price 0.7; product price 0.3; compare 0.6; vendor 0.3; learn 0.3; product 0.05; consumer, brand, job 0.
- **Value locations:** topics, products, prices, learning, language and industry phrases count India plus the four Gulf locations; Kerala- or India-named phrases the same; Gulf-named phrases the Gulf only; localised bare rows their own market, with Kerala at 20% (the Calicut-area share; an assumption from Census 2011 district populations). The India-wide figure of a bare phrase is in the row's note and never counted.
- **Pools:** in one location, phrases of one cluster with the same range, competition index and both bids count once (no bid: each phrase counts, as in the IT plan, so no-bid long tails run high).
- **Missing bids:** a pool at 100 to 1K or more with no bid takes the location's median AI hire bid from the 708 list (India Rs 230, Kerala Rs 95, UAE Rs 1,352, Qatar Rs 1,225, Saudi Rs 809, OBK Rs 306), in its home market only; a 10 to 100 pool with no bid adds nothing.
- **Worked example, P-CALLING ("ai calling agent", product, proof 0.85):** India 5,000 x Rs 401.31 x 0.05 = 100,328; UAE 50 x 2,279.29 x 0.05 = 5,698; Qatar 50 x 1,815.19 x 0.05 = 4,538; Saudi 50 x 2,465.64 x 0.05 = 6,164; OBK 50 x 318.63 x 0.05 = 797. Sum 117,524, which is 1.18 lakh; x 0.85 = **1.00**.
- **Worked example, B-AIDEV@KL (bare AI build heads searched in Kerala, hire-head, proof 0.7):** pools "ai development company" 500 x Rs 168, "ai developers" 500 x Rs 101, and five 10 to 100 pools with bids (Rs 66 to 212): 171,350 x 0.4 x 0.2 (Kerala share) x 0.7 = 9,596, which is **0.10**.

**Proof fit (0 to 1, my judgement; the IT plan had AI at Kerala 0.65, India 0.5, UAE 0.15, Qatar, Saudi and OBK 0.1).** Raised for Kerala on the founder's 9 Oct facts, because xale.in already says most of it in public: Xale AI is "a live voice call in the web CRM. Malayalam by default, English on a click", it answers by chat about "leads, deals, follow-ups, pipeline, calls, top callers", draws reports, drafts automations from plain words, and "Models come from Anthropic, Google Gemini or OpenRouter, managed by Xale" (xale.in/ai-crm, saved 9 Oct 16:16); its telecaller is "an AI voice agent built into Xale CRM" (xale.in/ai-telecaller). Fits used: voice build 0.85 (Kerala), agent and automation builds 0.75, AI development and chatbot builds 0.7, WhatsApp builds 0.5 (no WhatsApp AI agent on file), UAE 0.1 to 0.15, Qatar, Saudi, OBK 0.1. Products: telecaller 0.9, calling and voice 0.85, WhatsApp 0.8 (the IT plan's C3 figure), receptionist 0.6 (Skymark's, founder-reported, G27d open), website and support chatbots 0.5, platforms 0.4, AI CRM 0.67 (IT plan), AI proposal generator 0.2 (G27e open). Malayalam 1.0. Education 0.9 (Xale is an education CRM; Skymark Education), healthcare 0.15, real estate 0.2, e-commerce 0.3, HR 0.3, banking and insurance 0.05.

**Two sensitivity columns (not the IT plan's method; for decisions only):** `value_sensitivity` gives, for each Kerala bare row, the value if India-wide searches counted (a national service), and for each product cluster, the value if product searchers were valued as vendor choice (0.3 instead of 0.05).

---

## 3. The six intents, by location (midpoint sums of pooled ranges; floor to ceiling in brackets)

| Intent | Phrases (with data) | India | Kerala | UAE | Qatar | Saudi | OBK | gcc5 (Discover) | Value | Largest phrases (India) |
|---|---|---|---|---|---|---|---|---|---|---|
| Build or hire | 97 (74) | 99,250 (19,850 to 198,500), all cities; not valued | 4,075 | 5,515 | 700 | 810 | 670 | 2,635 | 3.29 | the "ai automation" pool (10K to 100K), ai development company, ai developers, generative ai development company (1K to 10K each) |
| Product or tool | 136 (134) | 75,850 (15,170 to 151,700) | 8,045 | 6,425 | 510 | 1,050 | 555 | 5,745 | 6.85 | ai calling agent, ai receptionist, ai voice agent, whatsapp chatbot, ai workflow automation, ai chatbot platform (1K to 10K each) |
| Cost | 7 (7) | 1,700 | 305 | 260 | 5 | 50 | 5 | 210 | 1.35 | ai chatbot development cost, ai development cost, chat bot pricing (100 to 1K each) |
| How-to or learn | 58 (56) | 9,105 | 2,340 | 2,385 | 450 | 400 | 450 | 1,730 | 4.81 | ai agents for business, ai chatbot for business, ai business automation, artificial intelligence in crm (100 to 1K each) |
| Language-specific | 2 (1) | 500 | 500 | 50 | 50 | 50 | 50 | | 0.01 | malayalam ai chatbot (100 to 1K); malayalam voice bot (no data) |
| Industry-specific | 50 (49) | 5,150 | 1,585 | 1,775 | 50 | 100 | 5 | 1,495 | 0.40 | chatbots for education, ai chatbot for ecommerce, hr chat bot, financial chatbots (100 to 1K each) |
| Skipped: consumer AI chat and generic AI terms | 1,114 | 12,531,885 | 214,850 | 141,415 | | | | 148,070 | 0 | ai chat, ai chatbot (1M to 10M each) |

How to read it:
- **Build or hire:** India's 99,250 is mostly national demand for bare heads (plus 2,650 for India- and Dubai-named phrases searched from India); under the IT plan's rule only the Kerala-located 20% and the Gulf count, which is why its value is small. Of it, "ai automation" (one Planner pool of five wordings, 10K to 100K in India, Rs 102, up 900% YoY) is 50,000 and mostly learners and tool seekers.
- **Product or tool** is where the AI agent volume is, and the value is low because the IT plan prices a product search at 0.05 of a hiring search.
- **Learn** is the best value per phrase we can serve with posts we already have (C6, C1, C7) or have planned (IT10, CP1).
- **Industry:** small everywhere, and the proof is only in education.

---

## 4. Location by location

- **India (national):** 128 kept AI phrases at 100 to 1K or more, in 103 pools. At 1K to 10K: ai calling agent (Rs 401, competition index 66), ai receptionist (Rs 249, YoY +900%), ai voice agent (Rs 302), whatsapp chatbot (Rs 173) and whatsapp ai chatbot (Rs 139), ai workflow automation (Rs 420, YoY +900%), ai automation agency (Rs 89), ai development company (Rs 248), ai development services (Rs 276), ai software development (Rs 280), generative ai development company (Rs 583, YoY -90%), ai developers (Rs 126), ai chatbot platform, conversational ai platform, ai powered chatbot, chatbot customer service. At 100 to 1K: ai telecaller (Rs 432, index 70), whatsapp ai agent (Rs 135, latest month down a band), ai agent development (Rs 222), ai agents for business (Rs 387), ai chatbot for business (Rs 256), ai chatbot development (Rs 213), ai business analytics (Rs 133), ai crm and ai powered crm (Rs 387), ai proposal generator (Rs 127), ai chatbot development cost, ai integration services (Rs 315), ai automation services (Rs 349), ai business automation (Rs 494).
- **Kerala:** 18 phrases at 100 to 1K, in 9 pools: ai development company (Rs 168), ai developers (Rs 101), the "ai automation" pool (Rs 84), whatsapp chatbot (Rs 176), ai chatbot platform, ai powered chatbot, conversational ai platform, conversational chatbot (no Kerala bids), malayalam ai chatbot (Rs 29). Everything about agents, voice, calling, receptionists and telecallers is 10 to 100, with bids up to Rs 572 ("ai agents for business"), Rs 416 ("chatbot crm"), Rs 383 ("ai workflow automation") and Rs 242 ("ai calling agent"). Kerala-named AI wordings ("ai development company in kerala", "ai automation agency in kerala", "ai chatbot development in kerala", "ai automation company in kerala", "ai consultant in kerala") have no data.
- **UAE:** 17 phrases at 100 to 1K, in 7 pools, all bare build heads or WhatsApp: ai development company (Rs 1,708), ai development services (Rs 1,723), ai developers (Rs 767), ai automation agency (Rs 645), the "ai automation" pool (Rs 585), ai application development services (no bid), whatsapp chatbot (Rs 1,128). Agent and voice products are 10 to 100 with the highest bids in the set: ai automation platform Rs 3,700, business process automation Rs 3,224, ai development company in uae Rs 2,708, ai calling agent Rs 2,279, ai crm Rs 2,156.
- **Qatar:** nothing at 100 to 1K. Bids at 10 to 100: ai calling agent Rs 1,815, ai automation agency Rs 1,225.
- **Saudi Arabia:** one phrase at 100 to 1K, whatsapp chatbot (Rs 705). Bids at 10 to 100: business process automation Rs 2,579, ai calling agent Rs 2,466, ai receptionist Rs 1,728, ai development company Rs 1,572.
- **Oman, Bahrain and Kuwait:** nothing at 100 to 1K. Highest bid: ai voice agent Rs 1,039.

**The measured phrases that matter most, in all six locations** (range, top-of-page bid high, competition index):

| Phrase | India | Kerala | UAE | Qatar | Saudi | OBK | India trend |
|---|---|---|---|---|---|---|---|
| ai calling agent | 1K-10K, Rs 401, 66 | 10-100, Rs 242, 72 | 10-100, Rs 2,279, 69 | 10-100, Rs 1,815, 68 | 10-100, Rs 2,466, 76 | 10-100, Rs 319, 57 | flat |
| ai receptionist | 1K-10K, Rs 249, 44 | 10-100, Rs 140, 40 | 10-100, Rs 709, 62 | 10-100, 26 | 10-100, Rs 1,728, 50 | 10-100, Rs 264, 66 | YoY +900% |
| ai voice agent | 1K-10K, Rs 302, 40 | 10-100, Rs 184, 48 | 10-100, Rs 1,070, 68 | 10-100, 71 | 10-100, Rs 912, 49 | 10-100, Rs 1,039, 59 | flat |
| ai telecaller | 100-1K, Rs 432, 70 | 10-100, Rs 203, 86 | 10-100 | 0-10 | 10-100, 86 | 10-100 | flat |
| whatsapp ai agent | 100-1K, Rs 135, 52 | 10-100, Rs 109, 45 | 10-100, Rs 767, 65 | 10-100, Rs 381, 63 | 10-100, Rs 588, 71 | 10-100, Rs 448, 52 | 3-month -90% |
| whatsapp chatbot | 1K-10K, Rs 173, 33 | 100-1K, Rs 176, 37 | 100-1K, Rs 1,128, 35 | 10-100, Rs 429, 50 | 100-1K, Rs 705, 41 | 10-100, Rs 315, 43 | flat |
| ai agents for business | 100-1K, Rs 387, 28 | 10-100, Rs 572, 50 | 10-100, 50 | 10-100, 86 | 10-100, 86 | 10-100, Rs 387, 43 | flat |
| ai agent development | 100-1K, Rs 222, 33 | 10-100, Rs 125, 31 | 10-100, Rs 756, 64 | 10-100 | 10-100, Rs 903, 75 | 10-100, 86 | flat |
| ai voice agent development | 10-100, Rs 679, 9 | 10-100 | 10-100 | no data | 0-10 | 10-100 | 3-month -90% |
| ai voice agent company | 10-100, Rs 351, 61 | 10-100 | 10-100 | no data | 10-100 | 10-100 | flat |
| ai business analytics | 100-1K, Rs 133, 55 | 10-100, Rs 63, 45 | 10-100, 86 | 10-100, 86 | 10-100, 57 | 10-100, 86 | flat |
| malayalam ai chatbot | 100-1K, Rs 29, 16 | 100-1K, Rs 29, 15 | 10-100, 12 | 10-100 | 10-100, 0 | 10-100, 0 | 3-month -99%, YoY -90% |
| ai development company | 1K-10K, Rs 248, 10 | 100-1K, Rs 168, 12 | 100-1K, Rs 1,708, 25 | 10-100, 14 | 10-100, Rs 1,572, 45 | 10-100, 71 | flat |
| ai automation agency | 1K-10K, Rs 89, 34 | 10-100, Rs 66, 20 | 100-1K, Rs 645, 47 | 10-100, Rs 1,225, 69 | 10-100, Rs 638, 70 | 10-100, Rs 306, 67 | flat (UAE YoY +900%) |
| ai chatbot development | 100-1K, Rs 213, 16 | 10-100, 39 | 10-100, 17 | 10-100 | 10-100, 36 | 10-100 | flat |
| ai chatbot for business | 100-1K, Rs 256, 17 | 10-100, 29 | 10-100, Rs 713, 86 | 10-100 | 10-100 | 10-100, 0 | flat |
| ai phone answering service | 10-100, Rs 1,019, 28 | 10-100 | 10-100, 86 | 0-10 | 10-100 | 0-10 | flat |
| ai receptionist for clinics | 10-100, Rs 108, 10 | 10-100 | 10-100, 0 | 10-100, 71 | 10-100, 0 | 0-10 | 3-month +900% |
| ai crm | 100-1K, Rs 387, 40 | 10-100, Rs 312, 34 | 10-100, Rs 2,156, 74 | 10-100 | 10-100, Rs 1,234, 70 | 10-100, Rs 252, 80 | flat |
| ai proposal generator | 100-1K, Rs 127, 42 | 10-100, Rs 87, 32 | 10-100, Rs 570, 73 | 10-100, 36 | 10-100, Rs 487, 86 | 10-100, Rs 310, 81 | flat |
| generative ai development company | 1K-10K, Rs 583, 3 | 10-100, 7 | 10-100, 0 | 10-100 | 10-100, 43 | 10-100, 0 | YoY -90% |
| ai chatbot development cost | 100-1K, no bid, 0 | 10-100, 0 | 10-100 | 0-10 | 10-100 | 0-10 | YoY +900% |

(Trend columns come from a no-spend account, so a change of plus or minus 90% or more means the latest month moved at least one band; an assumption the IT plan also made.)

---

## 5. The clusters ranked by value (every non-skip row is in `clusters.csv`)

| # | Cluster | Intent | Searches (midpoint): India · Kerala · UAE · Qatar · Saudi · OBK | Best bid | Proof | Value | Sensitivity | Owner (section 7) |
|---|---|---|---|---|---|---|---|---|
| 1 | L-AUTO: AI business automation, examples, business process automation | learn | 3,450 · 700 · 700 · 50 · 50 · 50 | Rs 3,224 (business process automation, UAE) | 0.70 | 2.42 | | posts: IT10, CP1 |
| 2 | B-AIDEV@UAE: bare AI build heads searched in the UAE | hire-head | UAE 2,805 | Rs 1,723 (UAE) | 0.15 | 1.84 | | marketlube.ae (gated) |
| 3 | C-AI: chatbot, agent and AI development cost | price | 1,700 · 305 · 260 · 5 · 50 · 5 | Rs 203 (chat bot cost) | 0.60 | 1.35 | | post: N3 |
| 4 | P-WA: WhatsApp AI agents and chatbots | product | 12,750 · 1,050 · 1,050 · 150 · 600 · 150 | Rs 1,128 (whatsapp chatbot, UAE) | 0.80 | 1.29 | 7.76 | post: C3; FAQ on the AI page (N37) |
| 5 | L-AGENTS: AI agents and chatbots for business | learn | 1,500 · 150 · 150 · 100 · 100 · 100 | Rs 713 (UAE) | 0.80 | 1.19 | | post: C6 |
| 6 | P-CHATPLATFORM: chatbot and conversational AI platforms | product | 23,900 · 3,245 · 1,445 | Rs 2,597 (enterprise chatbot platform) | 0.40 | 1.04 | 6.22 | skip (vendors and lists) |
| 7 | P-CALLING: ai calling agent | product | 5,000 · 50 · 50 · 50 · 50 · 50 | Rs 2,466 (Saudi) | 0.85 | 1.00 | 5.99 | post IT17 (long tail); no page on either site for the head |
| 8 | P-VOICE: ai voice agent, voice bots | product | 7,600 · 765 · 855 · 50 · 50 · 50 | Rs 1,070 (UAE) | 0.85 | 0.87 | 5.21 | post IT17; the AI page deliverable |
| 9 | P-AUTO: AI workflow and process automation tools | product | 6,200 · 805 · 805 | Rs 3,700 (ai automation platform, UAE) | 0.60 | 0.78 | 4.69 | posts C6, CP1 |
| 10 | L-AICRM: AI in CRM | learn | 550 · 55 · 55 | Rs 2,156 (UAE) | 0.70 | 0.63 | | post: C1 |
| 11 | P-CHATSUPPORT: AI chatbots for customer service and support | product | 9,000 · 810 · 810 | Rs 1,761 (ai support chatbot) | 0.50 | 0.63 | 3.79 | post, after round 3 |
| 12 | B-AUTO@UAE | hire-head | UAE 1,350 | Rs 2,022 (UAE) | 0.15 | 0.49 | | marketlube.ae (gated) |
| 13 | H-AI-IN: AI build companies named in India | hire | 1,500 · 150 · 150 · 100 · 150 · 150 | Rs 313 | 0.15 | 0.45 | | skip (national head) |
| 14 | P-RECEPTION: ai receptionist, ai phone answering service | product | 5,050 · 100 · 100 · 55 · 100 · 55 | Rs 1,728 (Saudi) | 0.60 | 0.43 | 2.58 | post IT16 |
| 15 | P-CHATWEB: AI chatbots for websites, WordPress, Shopify | product | 3,750 · 870 · 960 | Rs 1,442 (UAE) | 0.50 | 0.38 | 2.26 | post, after round 3 |
| 16 | L-AIERP: AI in ERP, ERP chatbots | learn | 1,200 · 350 · 350 · 250 · 200 · 250 | Rs 680 (Saudi) | 0.70 | 0.37 | | post C7; ERP page section |
| 17 | P-AICRM: AI CRM software | product | 1,600 · 250 · 250 · 150 · 150 · 150 | Rs 2,156 (UAE) | 0.67 | 0.32 | 1.94 | xale.in |
| 18 | IND-EDU: education chatbots | learn | 800 · 260 · 170 | Rs 170 | 0.90 | 0.23 | | /industries/education section; measure |
| 19 | H-AI-UAE: AI builds named in Dubai or the UAE | hire | Gulf: 250 · 100 · 105 · 55 | Rs 2,708 (UAE) | 0.15 | 0.20 | | marketlube.ae (gated) |
| 20 | L-ANALYTICS: ai business analytics | learn | 600 · 60 · 105 · 50 · 50 · 50 | Rs 133 | 0.70 | 0.14 | | a section in C1 or CP1; measure |
| 21 | IND-HR: HR chatbots | product | 1,000 · 100 · 100 | Rs 186 | 0.30 | 0.12 | | skip |
| 22 | B-AIDEV@KL: bare AI build heads searched in Kerala | hire-head | Kerala 1,955 | Rs 212 | 0.70 | 0.10 | 26.43 national | /services/ai-automation |
| 23 | P-TELECALLER: ai telecaller | product | 500 · 50 · 50 · 5 · 50 · 50 | Rs 432 | 0.90 | 0.10 | 0.58 | xale.in (its product page) |
| 24 | B-AUTO@KL: AI automation heads searched in Kerala | hire-head | Kerala 900 | Rs 84 | 0.75 | 0.03 | 18.14 national | /services/ai-automation |

The other 34 rows are at 0.06 or below: the Qatar, Saudi and OBK localised rows; B-CHATBOT@KL (Kerala 670, no Kerala bids; 1.84 national), B-AGENT@KL (Kerala 50; 0.33 national), B-VOICE@KL (100; 0.18 national) and B-WA@KL; Kerala-named, Qatar-named and Saudi-named build rows with no data; IND-ECOM, IND-RE, IND-HEALTH, IND-BFSI, IND-OTHER; LANG-ML (0.01); P-AIDOCS (0.01); B-AICRMERP@KL (the founder's "AI-powered CRM and ERP" wordings, all no data, as round 2 found).

**Totals by owner class (value 16.71):** posts 8.03, posts shared with xale.in 2.30 (calling, voice, receptionist), posts after round 3 1.38, xale.in 0.42, the AI page's Kerala rows 0.13, marketlube.ae (gated) 2.59, skipped 1.79, measure or hold 0.07.

---

## 6. The founder's facts and screenshots, against the demand

**What the two screenshots show** (viewed; `source-media/xale-ai/`, git-ignored): Xale AI's live voice screen in Malayalam answering "which employee made the most calls today?" from call data, with Assistant and Telecaller modes in one interface; and the CRM side panel with a Malayalam button, a model picker (Gemini 2.5 Flash), Voice and Telecaller buttons, and suggested prompts for analytics ("Who's my best counsellor this month?"), chat-built automations and CRM help. Both capture private data (a staff name; a client's stage count) and the founder's browser and desktop: any published crop removes them, blurs the name, is captioned as a real screen with its date, and carries the English translation of the Malayalam.

**Which searches each fact answers:**

| Founder fact (label) | Measured searches it answers | What the data says |
|---|---|---|
| Xale's AI chatbot answers owners' questions on sales, call and CRM data, in Malayalam, by text or voice (xale.in says Malayalam voice and chat in public; "live for all Xale's clients, used daily" is reported by our team) | ai business analytics (100 to 1K, a learning search for analysts); ai crm, ai powered crm (100 to 1K, products: xale.in's); malayalam ai chatbot (consumer) | No measured owner-side wording yet ("ask your CRM", "ai sales analytics", "ai call analytics", "ai crm assistant": round 3, set F). Proof for the AI page and for C1 and CP1, not a page of its own |
| Telecaller mode, an AI voice agent built into Xale CRM (xale.in) | ai telecaller (100 to 1K, Rs 432), ai calling agent and ai voice agent (1K to 10K each) | Product searches held by SaaS platforms; xale.in owns the education CRM version; marketlube.in uses it as proof in IT17 and on the AI page |
| An AI receptionist we have in place for Skymark Education (reported by our team; D66 wording; G27d open) | ai receptionist (1K to 10K, YoY +900%), ai receptionist for clinics (10 to 100, 3-month +900%), ai receptionist for schools (no data) | The fastest-rising product search; IT16 answers it, with the D66 wording |
| Automations built from a chat request (xale.in: "drafts an automation into the builder from a plain-words description") | ai workflow automation (1K to 10K, YoY +900%), ai business automation, ai automation examples (100 to 1K) | Learn and tool searches: IT10, CP1 and C6 carry them |
| "you can talk about getting ai agents in marketlube" | ai agent development (100 to 1K India), ai agents for business (100 to 1K), whatsapp ai agent (100 to 1K) | Build wordings small and national; the learn search (C6) is the best measured fit; round 3 measures the "development company" wordings |

**What not to claim from the founder's words:** the Rust backend and "without any delays" are not on xale.in (checked in the saved copies of xale.in/ai-crm, /ai-telecaller, /xale-facts and llms.txt) and nothing measures them; wording such as "built for fast answers on large call and CRM logs" is the honest form unless a measurement exists. "All our clients use it" stays "reported by our team" and never becomes a count, a percentage or a client name. The model picker shows Gemini 2.5 Flash, and xale.in says models come from Anthropic, Google Gemini or OpenRouter; no page should say which model a client gets.

---

## 7. Who should own each cluster

| Owner | Clusters | Why (evidence) |
|---|---|---|
| **Service page now: `/services/ai-automation`** (keep its title; IT plan section 5.8) | B-AIDEV@KL, B-AUTO@KL, B-CHATBOT@KL, B-WA@KL, B-VOICE@KL, B-AGENT@KL, H-AI-KL | The only build searches with Kerala-located demand are bare heads: "ai development company" (Kerala 100 to 1K) and the "ai automation" pool. Push 25 gives the page its "AI development company in Kerala" question heading (IT-8). Carry the measured agent wordings once each in its deliverables and FAQs: "AI agent development" (India 100 to 1K), "AI voice agents and receptionists" (its planned deliverable), "WhatsApp AI agent" (the N37 FAQ), "AI chatbot development" (India 100 to 1K), and the Malayalam voice and chat proof. One home per proof: the IT plan gives Xale AI's description to the CRM page and the voice agents to this page; the Malayalam assistant straddles both, so the plan stage picks one home (suggested: this page, since the founder's permission is about AI agents, with one pointer sentence on the CRM page) |
| **Section, not a page** | B-AICRMERP (the founder's "AI-powered CRM and ERP"), L-AIERP's assistant angle | No data for any build wording (rounds 1 and 2); the IT plan already gives the ERP intro and the CRM page's AI deliverable one line each |
| **Posts we already have (refresh; no new URL under the pace rule)** | C-AI → N3 (with push 25's AI price rows), P-WA → C3, L-AGENTS and P-AUTO → C6 (CP1 too, once live), L-AICRM → C1, L-AIERP → C7 | 5.61 of value with no new URL. The SERP stage found Meta's own "Business Agent on WhatsApp" on page 1 for "whatsapp ai agent", which C3 should name and date |
| **New posts (IT plan IDs)** | L-AUTO → IT10 (and CP1); P-CALLING and P-VOICE → IT17; P-RECEPTION → IT16 | 4.72 of value. IT17 takes the cost angle too ("ai calling agent price in india": the DuckDuckGo page 1 is vendors' price guides; round 3 measures it). IT16 needs Skymark's register row and G27d. Both cite TRAI's commercial-call rules and the DPDP rules from primary sources read on the day (IT plan, proof 14) |
| **Posts only after round 3** | P-CHATSUPPORT, P-CHATWEB, L-ANALYTICS, IND-EDU | 1.38 of value; product-heavy or unmeasured on the owner's side; candidates from IT44 onward (the IT plan's reserved range) |
| **xale.in** | P-AICRM (ai crm, ai powered crm, ai crm software), P-TELECALLER's product head, the education CRM side of P-CALLING | Product searches for a CRM with AI; xale.in has /ai-crm, /ai-telecaller and /best-ai-calling-crm. Non-AI neighbours stay there too: "telecalling crm" (India 100 to 1K, Rs 246) and "crm automation" (100 to 1K, Rs 543) |
| **Shared** (marketlube.in's build-or-buy angle, xale.in's product angle; one link from the AI page to xale.in) | P-CALLING, P-VOICE, P-RECEPTION, P-TELECALLER, LANG-ML | The founder's permission lets marketlube.in talk about getting these built; the heads stay with product platforms on both sites |
| **Measure (round 3, section 10)** | B-AGENT (agent development company wordings), B-VOICE, H-AI-KL, LANG-ML's business wordings, LANG-OTHER (Hindi, Arabic), IND-HEALTH, IND-RE, IND-ECOM | No data, or only 10 to 100, for the wordings a page or post would carry |
| **Hold** | P-AIDOCS (ai proposal generator, 100 to 1K) | ReelsBuddy's tool is never called AI until G27e |
| **Skip** | P-CHATPLATFORM, L-RPA, H-AI-IN, IND-BFSI, IND-HR, IND-OTHER, every Qatar, Saudi and OBK row, and the X groups | Platform shopping, enterprise RPA, national heads, no proof, or no presence |
| **marketlube.ae (gated: D42, D48)** | B-AIDEV@UAE, B-AUTO@UAE, B-CHATBOT@UAE, B-AGENT@UAE, B-VOICE@UAE, B-WA@UAE, H-AI-UAE | 2.59 of value; no UAE AI proof on file |

**Sequencing hint from the value, under the pace rule (D61, D68):** refreshes of N3, C3, C6, C1 and C7 add no URLs and carry 5.61; IT10 (2.42) and IT17 (1.87) are the two new URLs worth a weekly slot first; IT16 (0.43) follows its G27d answer.

---

## 8. Decisions this map raises (for the plan stage to number)

1. **National AI build searches:** under the IT plan's rule (SEO-KEYWORDS section 3) they are skipped, which leaves the AI page's measured Kerala value at 0.13. Counted nationally they would be worth about 47 (B-AIDEV 26.43, B-AUTO 18.14, B-CHATBOT 1.84, B-AGENT 0.33, B-VOICE 0.18). Their results are national lists and directories (q3tech, esparkinfo, Clutch, GoodFirms on DuckDuckGo for "ai agent development company india" and "ai chatbot development company in india"), so the route to them is directory profiles in AI and chatbot categories (D4), not a page. Default suggested: keep the rule; add AI categories to the directory profiles.
2. **An AI agents money page:** opens only if round 3 puts a build wording ("ai agent development company", "custom ai agent development", "ai voice agent development company") at 100 to 1K in India with Kerala-located searches and bids, and the proof gate counts three distinct subjects (today Xale once and Skymark pending G27d). Money pages wait for 80% indexed (D67 covered push 25 only).
3. **Product heads** ("ai calling agent", "ai receptionist", "ai voice agent", "ai telecaller"): posts only, on both sites; never a money page targeting the head. The vendor-choice sensitivity (about 41 across product clusters) is the most they could be worth if those searchers would hire a builder; IT16 and IT17's Search Console rows test that.
4. **Malayalam:** proof and wording (an FAQ such as "Can an AI agent answer our customers in Malayalam?"), not a page, unless round 3 finds a business wording at 100 to 1K.
5. **Gulf:** the UAE bare AI heads (1.84 and 0.49) wait for marketlube.ae; Qatar and Saudi have no AI presence or proof.

---

## 9. Could not verify, and assumptions

- **Ranges only.** Midpoint sums overstate long tails; no-bid phrases are counted each (the IT plan's pooling rule), which inflates product sums such as P-CHATPLATFORM. Floors are in every cell.
- **Discover is English and lumps five Gulf countries;** historical metrics are all languages. Kerala is a state location; Calicut can't be separated.
- **The 20% Calicut-area share** of Kerala's bare searches is an assumption (Census 2011 districts), carried from the IT plan.
- **Proof fits are my judgement** from xale.in's public pages (saved 9 Oct 16:16 to 16:17) and the founder's answers. Skymark's receptionist is founder-reported (G27d open); the daily use by all Xale clients and the Rust backend are founder-reported and not on xale.in.
- **Intent reads** rest on Planner bids and competition plus the SERP stage's DuckDuckGo captures (Bing's index, India region, 9 Oct 16:22 to 16:26); no Google results were read. Bing is about 2% of India's searches.
- **Trend columns** come from a no-spend account; I read plus or minus 90% as a band move and minus 99% as a spike that has faded (assumption: "malayalam ai chatbot" peaked earlier in the year).
- **The vendor-choice and national sensitivities are not the IT plan's method;** they only show what a decision would change.
- **Google suggest** gives predictions, not volumes; the round 3 list uses it only for wording.
- **Manglish and Malayalam-script phrases** in round 3 are exploratory: Planner may return no data, merge them or transliterate them.

---

## 10. Round 3: the Cowork Keyword Planner list (80 phrases, six locations)

All 80 were checked against every earlier run (7 Oct, 8 Oct list and Discover, 9 Oct round 2): none is measured and none is a near-twin of a measured phrase. Ready to paste as the Cowork prompt; it keeps round 2's format, so round 2's `parse.py` reads the results (sets A to I).

```
You are working in Althameem's signed-in Chrome for Marketlube (https://marketlube.in), a growth partner in Calicut (Kozhikode), Kerala. This is round 3 of the IT keyword research (round 1 ran on 8 Oct with 708 phrases, round 2 on 9 Oct with 105). Job: Google Keyword Planner volumes for 80 AI agent phrases in six locations, with exactly the round 1 and round 2 settings, and report back. Read-only research.

ACCOUNT: the same one as rounds 1 and 2: Google account 123althuy@gmail.com, Google Ads account "Marketlube | Digital Solutions" (ID 319-927-7100).

RULES (follow strictly)
- Read-only. Do NOT create, edit, pause or enable any campaign, ad, budget, conversion, audience or setting. Don't save a plan.
- Do NOT enter or change billing or payment details, accept new terms, or start any paid plan. If Keyword Planner asks you to create a campaign, switch modes or add billing: STOP and tell me.
- If a page asks for a password or a 2-step code, stop and ask Althameem.
- Never click phone, email or WhatsApp links.

STEPS
1. Keyword Planner > "Get search volume and forecasts". Paste ALL the phrases below in one go (leave out the "SET" header lines), click "Get started". If Keyword Planner merges near-twins, note which and run them on their own afterwards, as in round 1. Two phrases are in Malayalam (one in Latin letters, one in Malayalam script): keep them; if Keyword Planner rejects or changes either, note it.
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
ai agent builder
conversational ai company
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
ai agent for whatsapp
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
SET F (Ask your data: the analytics assistant)
ai crm assistant
ai sales analytics
ai call analytics
ai assistant for sales team
SET G (Language: Malayalam, Manglish, Hindi, Arabic)
malayalam ai voice agent
malayalam ai calling agent
ai calling agent malayalam
malayalam voice ai
malayalam ai assistant
ai chatbot in malayalam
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

**What each set decides:** A, the AI agents page gate (decision 2) and the AI page's question heading; B, IT17's wording and whether a voice build page ever passes; C, IT16's wording and a sales or support agent post; D, C3's refresh and the N37 FAQ; E, IT17's and N3's cost sections; F, whether Xale AI's "ask your data" proof earns a post; G, whether Malayalam (or Hindi or Arabic) is a target or only proof; H, industry posts (education first, where the proof is); I, the marketlube.ae AI page's wording when its gate opens.
