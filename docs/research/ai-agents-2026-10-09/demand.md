# AI agents demand: what Keyword Planner shows (push 27, T21)

**For:** the AI agents plan (push 27, task T21, with N37), and the founder's permission of 9 Oct: "you can talk about getting ai agents in marketlube as well". **Written:** 9 Oct 2026. The first run ran from 16:20 to 16:55 IST and stopped at the founder's pause; the resume ran from 18:10 to 18:35 IST and checked, corrected and finished it. **Research only:** nothing in the repo, its worktrees, the live sites or any account was changed. **Web requests:** 16 Google suggest calls (16:26 to 16:27 IST, 5 seconds apart, `demand-tools/suggest-r3.json`) and 3 more on resume, for Manglish wordings (18:23 to 18:24 IST, 6 seconds apart, `demand-tools/r2fix/suggest-manglish/`). Everything else is files already on disk.

**What the resume changed.** The first run's files are kept unchanged in `demand-tools/first-run-1655/`.
1. **Per-phrase intents now follow the IT plan's own reads.** The first run valued every bare build phrase at 0.4 (hire-head). The IT plan valued "ai development company", "ai developers", "ai development services", "ai automation agency" and similar phrases as hiring searches (1.0). It kept 0.4 only for bare service nouns ("ai development", "ai automation", "ai software development"), and it read "whatsapp ai chatbot" as a learning search (0.3). With the IT plan's reads, this map's UAE bare build rows sum to 5.44, against the IT plan's 5.42 (its AI-HEAD@UAE row), and its Kerala rows to 0.27, against 0.24 (AI-HEAD@KL). The two files now agree. 61 phrases changed; `demand-tools/build.log` lists each one.
2. **One double count is removed.** Planner returns identical figures for "artificial intelligence in crm" and "ai crm" in every location, so they are one pool (the IT plan pooled them too). The first run counted that pool twice: once as AI CRM software and once as "AI in CRM" learning (0.63). It now sits in P-AICRM and counts once, and L-AICRM drops to 0.
3. **The value total moves from 16.71 to 20.92.** The first run's conclusions stand. Every number below is the corrected one.
4. **Round 3 list: four phrases swapped.** Two were plural or word-order twins of measured phrases, which Planner would likely merge. One was the task's missing example ("conversational ai company in kerala"). One slot now goes to N3's own unmeasured keyword. Every phrase was re-checked against every run, including the logistics run and the 7 Oct Discover exports.
5. **Checked and confirmed:**
   - the first run's parse of every raw export against the canonical CSVs (`volumes-round2.csv`, `volumes-708.csv`, `discover-ideas.csv`: 2,074 cells, no mismatch);
   - the section 4 figures;
   - the xale.in quotes (saved copies, 16:16 IST);
   - the SERP stage readings cited here;
   - the IT plan's IDs, gates and wording (D61, D66, D67, D68, G27d, G27e, IT10, IT16, IT17, IT18, IT44 onward, §5.8, §5.13, and the §9.2 regex);
   - the posts this map routes demand to (C1, C3, C6, C7, C8 and N3, live since 7 Oct; CP1, scheduled for 15 Oct).

**Inputs:**
- `docs/research/keyword-planner/2026-10-09-it-round2/`: README, `volumes-round2.csv` and the 12 raw exports.
- `2026-10-09-it/`: README, `volumes-708.csv`, `discover-ideas.csv` and all 21 raw exports.
- `2026-10-07/`: the India and Kerala list exports. Its Discover exports, from education seeds, were scanned too and hold no AI agent phrase.
- The IT plan (`docs/research/it-services-2026-10-09/plan.md`, revision 2, with its round 2 line) and its demand stage (`demand.md` section 2, `demand-clusters.csv`), plus the scratchpad `it-plan/demand-tools/` (`build_demand.py`, `intent-708.csv`, `intent-discover.csv`). This file copies their value method and per-phrase intents.
- `docs/research/it-founder-answers-2026-10-08.md` (rounds 1 to 3 and the follow-up), and the founder's two screenshots in `source-media/xale-ai/` (viewed).
- `docs/SEO-BLOG-PLAN.md` (the post registry) and `docs/CONSENT-REGISTER.md`.
- This folder's sibling captures, used only to read intent: `serp.md` and `serp-raw/` (DuckDuckGo, Bing's index, India region, 9 Oct 16:22 to 16:26; Bing 16:26 to 16:33), and `raw-xale/` (xale.in pages saved 16:16 to 16:17).

**Outputs:**
- this file;
- `clusters.csv`: 64 rows, 58 AI agent clusters and 6 skip groups;
- `demand-tools/ai-phrases-valued.csv`: all 2,171 phrases the net caught, each with its cluster, intent and intent source, six-location ranges, bids, competition index and trend;
- `demand-tools/facts.json`.

**Scripts** (run with `python3 -I`): `parse_raw.py`, `classify.py`, `build_clusters.py` (v2; its sixth argument is the IT plan's `demand-tools` folder) and `summarize.py` rebuild everything. The resume's checks are in `demand-tools/r2fix/`: `crosscheck.py`, `xdup.py`, `compare_intents.py` and `r3check.py`.

---

## 1. In one minute

1. **Almost all AI search in our markets is consumers chatting with AI.**
   - The net caught 2,171 AI phrases. Of these, 350 are business searches for agents, chatbots, automation or AI builds.
   - The consumer and generic AI searches ("ai chat", "chat gpt ai", chat apps, free chatbots) add up to about 12.5 million a month in India and about 215,000 in Kerala, at midpoints.
   - Every business AI cluster together is about 191,000 a month in India and 16,800 in Kerala.
2. **The AI agent volume is in product searches, and their results are software products.**
   - "ai calling agent", "ai receptionist" and "ai voice agent" are each 1K to 10K a month in India. Their top bids are Rs 401, Rs 249 and Rs 302.
   - "whatsapp chatbot" and "whatsapp ai chatbot" are also 1K to 10K.
   - "ai receptionist" is up 900% year on year.
   - Page 1 for all of them is self-serve SaaS platforms and "best of" lists (SERP stage, DuckDuckGo, 9 Oct).
3. **The build wordings are small.**
   - "ai agent development" is 100 to 1K a month in India (Rs 222) and 10 to 100 in Kerala.
   - "ai voice agent development" and "ai voice agent company" are 10 to 100 (round 2).
   - Every Kerala-named AI wording measured so far has no data.
   - The wordings a Calicut builder would put in a page title ("ai agent development company in kerala", "ai chatbot development company in calicut") have never been measured. Round 3 measures them (section 10).
4. **Kerala-located demand is thin.**
   - Only 18 AI phrases reach 100 to 1K a month from Kerala, in 9 Planner pools:
     - two bare build heads, "ai development company" and "ai developers";
     - the "ai automation" pool;
     - "whatsapp chatbot";
     - four chatbot-platform phrases;
     - "malayalam ai chatbot".
   - Every voice, calling, receptionist, telecaller and agent phrase is 10 to 100 a month in Kerala.
   - Kerala bids are real all the same: "ai agents for business" Rs 572, "ai calling agent" Rs 242, and "ai telecaller" Rs 203 with a competition index of 86.
5. **"malayalam ai chatbot" is a consumer search that has faded.**
   - It is 100 to 1K a month in India and in Kerala. But its top bid is Rs 29 (the level of consumer AI-chat bids), its competition index is 15 in Kerala and 16 in India, and its latest month is down 99% on three months earlier, in India and in Kerala. In India it is also down 90% year on year.
   - Page 1 is free Malayalam chat apps (Malayalam.Ai, Engane.AI, YesChat, AskBharat).
   - "malayalam voice bot" has no data.
   - So the founder's Malayalam chatbot is strong proof, not a keyword. It belongs in the AI page's copy and FAQs.
   - Two business wordings, "malayalam ai voice agent" and "ai calling agent malayalam", appear in Google suggest and already have vendor pages (Edesy, Botify, Bolcho, SvaraCall). Round 3 measures them.
6. **Gulf clicks cost the most and are rare.**
   - The top bid for "ai calling agent" is Rs 2,279 in the UAE, Rs 1,815 in Qatar and Rs 2,466 in Saudi Arabia, against Rs 401 in India.
   - But every Gulf voice and agent phrase is 10 to 100 a month.
   - In the UAE, only the bare build heads (bids Rs 585 to 1,723) and "whatsapp chatbot" (Rs 1,128) reach 100 to 1K. The build heads belong to marketlube.ae, which is gated (D42 and D48). "whatsapp chatbot" is a product search that C3 already answers.
7. **Value, the way the IT plan computed it, totals 20.9 for all AI agent demand.** For scale: the IT plan's 235 buyer clusters total 567.4, and its Kerala web row (WEB-KL) alone is 10.3.
   - **Biggest row:** the UAE's bare build searches, 4.46. They wait for marketlube.ae.
   - **The posts:**
     - WhatsApp AI agents and chatbots, 2.84 (C3);
     - AI automation examples and business automation, 2.42 (IT10, CP1);
     - AI cost, 1.35 (N3);
     - AI agents for business, 1.19 (C6);
     - AI calling agent, 1.00, and AI voice agent, 0.87 (IT17);
     - AI receptionist, 0.43 (IT16).
   - **The split:** posts carry 12.6 of the 20.9 (60%), marketlube.ae (gated) 5.6, and the AI page's own Kerala rows 0.27.
8. **Two sensitivities change the picture. Both are decisions, not data.**
   - **Selling AI builds as a national service.** If India-wide bare searches counted, the build heads would be worth about 83. Most of that is "ai development company" and its kin (56), and the "ai automation" pool and agencies (21). But those results are national lists and directories, not local pages (section 7).
   - **Valuing product searchers as vendor choice** (intent factor 0.3 instead of 0.05). The product clusters would rise about five times, from 8.4 to about 41. That is the upside the founder's permission opens, and posts should test it before any page does.
9. **A new AI agents money page fails its gate today.**
   - No AI agent, voice or chatbot build wording is at 100 to 1K in Kerala. Only the bare "ai development company" and "ai developers" are, and the AI automation page already owns them.
   - The IT plan's voice page gate (§5.13: "a third voice build and a build phrase at 100 to 1K") is not met either. Xale's telecaller and its live Malayalam voice are one product, so they count once (assumption: the gate counts distinct subjects, as push 25's gate code does). Skymark's receptionist waits on G27d.
   - Round 3 tells us whether "ai agent development company" or "custom ai agent development" clears 100 to 1K.
10. **Wording follows demand.** "AI agents" and "AI automation" are rising: the "ai automation" pool and "ai workflow automation" are both up 900% year on year. "generative ai development company" (1K to 10K) is down a band year on year. So titles and headings should say AI agents, voice agents, chatbots and automation, not "generative AI".

---

## 2. Method (the IT plan's, extended to AI agents)

**Selection.** I started from the IT plan's AI regex (plan §9.2) and widened it to agents, chatbots, voice bots, receptionists, telecallers, assistants and "ai for business". The regex is RE2-safe, so it can also replace the Search Console AI group:

```
\bai (automation|agents?|development|developers?|chatbots?|crm|erp|receptionists?|voice|integration|calling)\b|\bai[- ]powered (crm|erp|business)|chatbot|voice agent|receptionist|telecaller|workflow automation|\bai[- ]?agents?\b|\bai (sales|support|customer (service|support)|phone) agents?\b|agentic|calling agents?|\bchat ?bots?\b|voice ?bots?|voice ai|conversational ai|telecall|\bai[- ]?(assistants?|callers?|calls?|phone|analytics|business analytics)\b|virtual receptionist|answering service|\bai (for|in) (small )?business|\bai (for|in) (crm|erp)|\berp with ai|whatsapp (ai|bot|agent|automation)|malayalam (ai|voice|chat)
```

- **Tested on 22 sample queries.**
  - It keeps "ai calling agent for real estate", "conversational ai company in kerala", "ai assistant for business owner", "ai sales agent", "voice ai india" and "malayalam ai voice agent".
  - It drops "ai video production company in kerala", "ai consultant in kerala", "marketing automation agency", "ai seo", "chatgpt" and "sales agent jobs".
- **On the data, it matches 1,067 phrases.** The IT plan's pattern matches 856.
- **A broader net confirmed nothing was missed.** It caught any "ai", chatbot, bot, agent, assistant, automation, GPT, LLM or RPA wording: 2,171 phrases. Written rules in `classify.py` then kept or excluded each one.

**Exclusions.** 1,821 phrases are excluded and get value 0. `clusters.csv` shows them as X rows, so the size of what we skip stays visible.

| Reason | Phrases |
|---|---|
| Consumer chat apps, assistants and their brands | 469 |
| Chatbot trivia with no business wording | 279 |
| Vendor and platform brands (navigational) | 275 |
| Research, news and general AI learning | 146 |
| General AI terms | 135 |
| Developer, open-source and do-it-yourself searches | 122 |
| Consumer and adult chat | 96 |
| Marketing, test and sales-force automation tools | 78 |
| "Free" tool searches | 68 |
| Consumer chat heads that Planner pools with consumer AI chat | 63 |
| Industrial, QA and generic automation | 41 |
| AI for web development, and website builders | 23 |
| Human agents' CRMs | 11 |
| Courses and jobs | 4 |
| AI video and media tools | 4 |
| Non-AI CRM and invoice tools | 3 |
| Moved out at clustering (an RPA institute, Selenium and YouTube automation, "conversational ai app") | 4 |

**What was kept: 350 phrases, 321 of them with data.** By source: 16 from round 2's list, 56 from round 1's 708, 3 from the 7 Oct list and 275 from round 1's Discover run.

**Data precedence.**
- For each phrase, the first source that has it wins: round 2's list, then round 1's list, then the 7 Oct list, then Discover.
- **The lists give six locations:** India, Kerala, UAE, Qatar, Saudi Arabia, and Oman + Bahrain + Kuwait.
- **Discover gives four:** Kerala, India, UAE and "gcc5", which lumps Qatar, Saudi Arabia, Oman, Bahrain and Kuwait. So a phrase found only by Discover has no Qatar, Saudi or OBK split. Its gcc5 figure is shown and never valued.
- **The figures are ranges, not counts** (the account has no ad spend). Midpoints: 10 to 100 = 50, 100 to 1K = 500, 1K to 10K = 5,000, 10K to 100K = 50,000. Every cell also carries its floor and ceiling.
- **Kerala is inside India.** Never add the two.

**Clusters (`clusters.csv`).**
- There are six intent buckets, as asked:
  - build or hire (B- and H- rows);
  - product or tool (P-);
  - cost (C-);
  - how-to or learn (L-);
  - language-specific (LANG-);
  - industry-specific (IND-).
- Inside each bucket, clusters follow what is searched for: agents, voice and calling, receptionists, telecallers, WhatsApp, chatbots, analytics, automation, AI development, and AI CRM and ERP.
- Bare build nouns ("ai development company") get one localised row per market (@KL, @UAE, @QA, @KSA, @OBK), exactly as the IT plan did.
- Place-named builds are H- rows, by market.

**Value, as the IT plan computed it (its demand.md section 2 and `build_demand.py`):**

> value_score = (sum over the value locations and over Planner pools of: pool midpoint x top-of-page bid (high, in INR, capped at Rs 5,000) x intent factor) / 100,000 (INR lakh) x proof fit.

- **Intent factors:**

  | Intent | Factor |
  |---|---|
  | hire | 1.0 |
  | hire-head (a bare service noun) | 0.4 |
  | price | 0.7 |
  | compare | 0.6 |
  | product price | 0.3 |
  | vendor | 0.3 |
  | learn | 0.3 |
  | product | 0.05 |
  | consumer, brand, job | 0 |

- **Per-phrase intents (changed on resume): as the IT plan set them.**
  - Where the IT plan valued a phrase, its intent stands. That covers its 708 list, and Discover pools it mapped to a cluster or pooled with a 708 phrase: 88 of the 350 kept phrases.
  - Bare build phrases the IT plan never valued follow its rule (30 phrases):
    - "hire" when they name a provider (company, agency, services, developers, firm, expert, consulting) or come from a curated list;
    - "hire-head" when they are a bare service noun found by Discover ("ai development", "ai automation", "custom ai chatbot").
  - The other 232 keep this map's own read.
  - Each phrase's source is in the `intent_source` column of `ai-phrases-valued.csv`.
  - For mixed clusters, `clusters.csv` shows the mix by pool (for example "hire 87% + hire-head 13%").
- **Value locations:**
  - Topic, product, price, learning, language and industry phrases count India plus the four Gulf locations.
  - Kerala-named and India-named phrases count the same.
  - Gulf-named phrases count the Gulf only.
  - Localised bare rows count their own market. Kerala counts at 20%, the Calicut-area share (an assumption from Census 2011 district populations, as in the IT plan). The India-wide figure of a bare phrase is in the row's note and is never counted.
- **Pools:**
  - In one location, phrases of one cluster with the same range, competition index and both bids count once.
  - A phrase with no bid counts on its own, as in the IT plan. So long tails with no bids run high.
  - Since the resume, this also works across clusters: a phrase whose figures match another cluster's pool in every location joins that cluster. The only case is "artificial intelligence in crm", which joins "ai crm".
- **Missing bids:**
  - A pool at 100 to 1K or more with no bid takes its location's median AI hire bid from the 708 list (India Rs 230, Kerala Rs 95, UAE Rs 1,352, Qatar Rs 1,225, Saudi Rs 809, OBK Rs 306). This applies only in the pool's home market, as the IT plan's `fallback_ok` rule does.
  - A 10 to 100 pool with no bid adds nothing.
- **Worked example: P-CALLING ("ai calling agent", product, proof 0.85).**

  | Location | Midpoint x bid x intent factor | Result |
  |---|---|---|
  | India | 5,000 x Rs 401.31 x 0.05 | 100,328 |
  | UAE | 50 x Rs 2,279.29 x 0.05 | 5,698 |
  | Qatar | 50 x Rs 1,815.19 x 0.05 | 4,538 |
  | Saudi Arabia | 50 x Rs 2,465.64 x 0.05 | 6,164 |
  | OBK | 50 x Rs 318.63 x 0.05 | 797 |
  | Sum | | 117,524 |

  117,524 is 1.18 lakh. Times proof 0.85, the value is **1.00**.
- **Worked example: B-AIDEV@KL (bare AI build heads searched in Kerala, proof 0.7).**

  | Pool (Kerala) | Midpoint x bid x intent factor | Result |
  |---|---|---|
  | "ai development company" | 500 x Rs 168 x 1.0 | 84,000 |
  | "ai developers" | 500 x Rs 101 x 1.0 | 50,500 |
  | "ai development service" | 50 x Rs 167 x 1.0 | 8,350 |
  | "ai software developers" | 50 x Rs 128 x 1.0 | 6,400 |
  | "ai app development" | 50 x Rs 212 x 0.4 | 4,240 |
  | "ai software development" | 50 x Rs 164 x 0.4 | 3,280 |
  | "ai development" | 50 x Rs 66 x 0.4 | 1,320 |
  | Sum | | 158,090 |

  158,090 x 0.2 (Kerala share) x 0.7 (proof) = 22,133, so the value is **0.22**. The first run had 0.10, from 0.4 on every pool.
- **Worked example: B-AIDEV@UAE (the largest row, proof 0.15).**

  | Pool (UAE) | Midpoint x bid x intent factor | Result |
  |---|---|---|
  | "ai development service(s)" | 500 x Rs 1,723 x 1.0 | 861,500 |
  | "ai development company" | 500 x Rs 1,708 x 1.0 | 854,000 |
  | "ai application development services" (no bid, so the UAE median, Rs 1,352) | 500 x Rs 1,352 x 1.0 | 676,180 |
  | "ai developers" | 500 x Rs 767 x 1.0 | 383,500 |
  | Five 10 to 100 pools with bids | | 195,570 |
  | Sum | | 2,970,750 |

  2,970,750 x 0.15 (proof) = 445,612, so the value is **4.46**.

**Proof fit** (0 to 1, my judgement). The IT plan had AI at Kerala 0.65, India 0.5, UAE 0.15, and Qatar, Saudi and OBK 0.1. Its own special rows had "ai voice agent" at 1.0, AI agents learning at 0.8 and WhatsApp bots at 0.8.

The fits here are raised for Kerala on the founder's 9 Oct facts, because xale.in already says most of it in public (xale.in/ai-crm, saved 9 Oct 16:16):
- Xale AI is "A live voice call in the web CRM. Malayalam by default, English on a click".
- It answers by chat about "leads, deals, follow-ups, pipeline, calls, top callers".
- It runs reports, and "drafts an automation into the builder from a plain-words description".
- "Models come from Anthropic, Google Gemini or OpenRouter, managed by Xale".
- Its telecaller is "an AI voice agent built into Xale CRM" (xale.in/ai-telecaller).

| Area | Fits used |
|---|---|
| Builds | voice 0.85 (Kerala); agents and automation 0.75; AI development and chatbots 0.7; WhatsApp 0.5 (no WhatsApp AI agent on file) |
| Builds by market | UAE 0.1 to 0.15; Qatar, Saudi Arabia and OBK 0.1 |
| Products | telecaller 0.9; calling and voice 0.85; WhatsApp 0.8 (the IT plan's C3 figure); receptionist 0.6 (Skymark's, founder-reported, G27d open); website and support chatbots 0.5; platforms 0.4; AI CRM 0.67 (the IT plan's figure); AI proposal generator 0.2 (G27e open) |
| Language | Malayalam 1.0 |
| Industries | education 0.9 (Xale is an education CRM; Skymark Education); e-commerce 0.3; HR 0.3; real estate 0.2; healthcare 0.15; banking and insurance 0.05 |

Calling and voice products are at 0.85, not the IT plan's 1.0, because those heads are national SaaS searches, and our proof is one product in one vertical, education (my judgement).

**Two sensitivity columns.** These are not the IT plan's method; they are there for decisions only. `value_sensitivity` gives:
- for each Kerala bare row, the value if India-wide searches counted (a national service);
- for each product cluster, the value if product searchers were valued as vendor choice (0.3 instead of 0.05).

---

## 3. The six intents, by location

Figures are midpoint sums of pooled ranges; the floor and ceiling of each sum are in `clusters.csv`.

| Intent | Phrases (with data) | India | Kerala | UAE | Qatar | Saudi | OBK | gcc5 (Discover) | Value | Largest phrases (India) |
|---|---|---|---|---|---|---|---|---|---|---|
| Build or hire | 97 (74) | 99,250 (19,850 to 198,500), all cities; not valued | 4,075 | 5,515 | 700 | 810 | 670 | 2,635 | 6.66 | the "ai automation" pool (10K to 100K); ai development company, ai developers, generative ai development company (1K to 10K each) |
| Product or tool | 137 (135) | 75,850 (15,170 to 151,700) | 8,045 | 6,425 | 510 | 1,050 | 555 | 5,795 | 8.40 | ai calling agent, ai receptionist, ai voice agent, whatsapp chatbot, ai workflow automation, ai chatbot platform (1K to 10K each) |
| Cost | 7 (7) | 1,700 | 305 | 260 | 5 | 50 | 5 | 210 | 1.35 | ai chatbot development cost, ai development cost, chat bot pricing (100 to 1K each) |
| How-to or learn | 57 (55) | 8,605 | 2,290 | 2,335 | 450 | 400 | 450 | 1,680 | 4.10 | ai agents for business, ai chatbot for business, ai business automation, ai automation examples (100 to 1K each) |
| Language-specific | 2 (1) | 500 | 500 | 50 | 50 | 50 | 50 | | 0.01 | malayalam ai chatbot (100 to 1K); malayalam voice bot (no data) |
| Industry-specific | 50 (49) | 5,150 | 1,585 | 1,775 | 50 | 100 | 5 | 1,495 | 0.40 | chatbots for education, ai chatbot for ecommerce, hr chat bot, financial chatbots (100 to 1K each) |
| Skipped: consumer AI chat and generic AI terms | 1,114 | 12,531,885 | 214,850 | 141,415 | | | | 148,070 | 0 | ai chat, ai chatbot (1M to 10M each) |
| Skipped: brands, developer tools, research, other automation, non-AI | 707 | 86,305 | 22,585 | 22,175 | | | | 22,935 | 0 | vendor names, frameworks, courses, marketing and test automation |

How to read it:
- **Build or hire.**
  - India's 99,250 is mostly national demand for bare heads, plus 2,650 for India-named and Dubai-named phrases searched from India.
  - Of it, "ai automation" accounts for 50,000: one Planner pool of five wordings, 10K to 100K in India, Rs 102, up 900% year on year. Those searchers are mostly learners and tool seekers.
  - Under the IT plan's rule, only the Kerala-located 20% and the Gulf count. That leaves a value of 6.66, mostly the UAE's bare searches: 4.46 for "ai development company" and its kin, and 0.82 for AI automation. Both wait for marketlube.ae. Kerala's share is worth 0.27.
- **Product or tool** is where the AI agent volume is. Its value is low because the IT plan prices a product search at 0.05 of a hiring search. WhatsApp's 2.84 includes "whatsapp ai chatbot" at the IT plan's learn factor.
- **Learn** gives the best value per phrase that posts can serve: posts we already have (C6, C7) or have planned (IT10, CP1).
- **Industry** is small everywhere, and the proof is only in education.

---

## 4. Location by location

- **India (national):** 128 kept AI phrases at 100 to 1K or more, in 102 pools.
  - **At 1K to 10K:** ai calling agent (Rs 401, competition index 66), ai receptionist (Rs 249, up 900% year on year), ai voice agent (Rs 302), whatsapp chatbot (Rs 173), whatsapp ai chatbot (Rs 139), ai workflow automation (Rs 420, up 900% year on year), ai automation agency (Rs 89), ai development company (Rs 248), ai development services (Rs 276), ai software development (Rs 280), generative ai development company (Rs 583, down 90% year on year), ai developers (Rs 126), ai chatbot platform, conversational ai platform, ai powered chatbot and chatbot customer service.
  - **At 100 to 1K:** ai telecaller (Rs 432, index 70), whatsapp ai agent (Rs 135; its latest month is down a band), ai agent development (Rs 222), ai agents for business (Rs 387), ai chatbot for business (Rs 256), ai chatbot development (Rs 213), ai business analytics (Rs 133), ai crm and ai powered crm (Rs 387), ai proposal generator (Rs 127), ai chatbot development cost, ai integration services (Rs 315), ai automation services (Rs 349) and ai business automation (Rs 494).
- **Kerala:** 18 phrases at 100 to 1K, in 9 pools.
  - They are: ai development company (Rs 168), ai developers (Rs 101), the "ai automation" pool (Rs 84), whatsapp chatbot (Rs 176), four chatbot-platform phrases with no Kerala bids (ai chatbot platform, ai powered chatbot, conversational ai platform, conversational chatbot), and malayalam ai chatbot (Rs 29).
  - Everything about agents, voice, calling, receptionists and telecallers is 10 to 100. The bids go up to Rs 572 ("ai agents for business"), Rs 416 ("chatbot crm"), Rs 383 ("ai workflow automation") and Rs 242 ("ai calling agent").
  - Kerala-named AI wordings have no data: "ai development company in kerala", "ai automation agency in kerala", "ai chatbot development in kerala", "ai automation company in kerala" and "ai consultant in kerala".
- **UAE:** 17 phrases at 100 to 1K, in 7 pools, all bare build heads or WhatsApp.
  - They are: ai development company (Rs 1,708), ai development services (Rs 1,723), ai developers (Rs 767), ai automation agency (Rs 645), the "ai automation" pool (Rs 585), ai application development services (no bid) and whatsapp chatbot (Rs 1,128).
  - Agent and voice products are 10 to 100, with the highest bids in the set: ai automation platform Rs 3,700, business process automation Rs 3,224, ai development company in uae Rs 2,708, ai calling agent Rs 2,279 and ai crm Rs 2,156.
- **Qatar:** nothing at 100 to 1K. The top bids at 10 to 100 are ai calling agent (Rs 1,815) and ai automation agency (Rs 1,225).
- **Saudi Arabia:** one phrase at 100 to 1K, whatsapp chatbot (Rs 705). The top bids at 10 to 100 are business process automation (Rs 2,579), ai calling agent (Rs 2,466), ai receptionist (Rs 1,728) and ai development company (Rs 1,572).
- **Oman, Bahrain and Kuwait:** nothing at 100 to 1K. The highest bid is ai voice agent (Rs 1,039).

**The measured phrases that matter most, in all six locations.** Each cell gives the range, the top-of-page bid (high) and the competition index.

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

The trend columns come from a no-spend account. So I read a change of 90% or more, up or down, as the latest month moving at least one band (an assumption the IT plan also made).

---

## 5. The clusters ranked by value

Every non-skip row is in `clusters.csv`. This table is generated from that file. Searches are midpoints in this order: India · Kerala · UAE · Qatar · Saudi · OBK. A "-" means not measured: Discover-only clusters have no Qatar, Saudi or OBK split. Localised rows show their one market.

| # | Cluster | Intent | Searches (midpoint) | Best bid | Proof | Value | Sensitivity | Owner (section 7) |
|---|---|---|---|---|---|---|---|---|
| 1 | B-AIDEV@UAE: bare AI build heads searched in the UAE | hire 91% + hire-head 9% | UAE 2,805 | Rs 1,723 (ai software development company, UAE) | 0.15 | 4.46 | | marketlube.ae (gated) |
| 2 | P-WA: WhatsApp AI agents and chatbots | product 65% + learn 35% | 12,750 · 1,050 · 1,050 · 150 · 600 · 150 | Rs 1,128 (whatsapp chatbot, UAE) | 0.80 | 2.84 | 7.76 vendor | post: C3 refresh; FAQ on the AI page (N37) |
| 3 | L-AUTO: AI business automation, examples, business process automation | learn | 3,450 · 700 · 700 · 50 · 50 · 50 | Rs 3,224 (business process automation, UAE) | 0.70 | 2.42 | | posts: IT10, CP1 |
| 4 | C-AI: chatbot, agent and AI development cost | price | 1,700 · 305 · 260 · 5 · 50 · 5 | Rs 203 (chat bot cost, India) | 0.60 | 1.35 | | post: N3 refresh |
| 5 | L-AGENTS: AI agents and chatbots for business | learn | 1,500 · 150 · 150 · 100 · 100 · 100 | Rs 713 (ai chatbot for business, UAE) | 0.80 | 1.19 | | post: C6 refresh |
| 6 | P-CHATPLATFORM: chatbot and conversational AI platforms | product | 23,900 · 3,245 · 1,445 · - · - · - | Rs 2,597 (enterprise chatbot platform, India) | 0.40 | 1.04 | 6.22 vendor | skip (vendors and lists) |
| 7 | P-CALLING: ai calling agent | product | 5,000 · 50 · 50 · 50 · 50 · 50 | Rs 2,466 (ai calling agent, Saudi) | 0.85 | 1.00 | 5.99 vendor | shared: post IT17; no page for the head on either site |
| 8 | P-VOICE: ai voice agent, voice bots | product | 7,600 · 765 · 855 · 50 · 50 · 50 | Rs 1,070 (ai voice agent, UAE) | 0.85 | 0.87 | 5.21 vendor | shared: post IT17; the AI page deliverable |
| 9 | B-AUTO@UAE: AI automation heads searched in the UAE | hire 56% + hire-head 44% | UAE 1,350 | Rs 2,022 (ai & automation, UAE) | 0.15 | 0.82 | | marketlube.ae (gated) |
| 10 | P-AUTO: AI workflow and process automation tools | product | 6,200 · 805 · 805 · - · - · - | Rs 3,700 (ai automation platform, UAE) | 0.60 | 0.78 | 4.69 vendor | posts: C6, CP1 |
| 11 | P-CHATSUPPORT: AI chatbots for customer service and support | product | 9,000 · 810 · 810 · - · - · - | Rs 1,761 (ai support chatbot, India) | 0.50 | 0.63 | 3.79 vendor | post, after round 3 |
| 12 | H-AI-IN: AI build companies named in India | hire | 1,500 · 150 · 150 · 100 · 150 · 150 | Rs 313 (ai development company in india, India) | 0.15 | 0.45 | | skip (national head) |
| 13 | P-RECEPTION: ai receptionist, ai phone answering service | product | 5,050 · 100 · 100 · 55 · 100 · 55 | Rs 1,728 (ai receptionist, Saudi) | 0.60 | 0.43 | 2.58 vendor | shared: post IT16 |
| 14 | P-CHATWEB: AI chatbots for websites, WordPress, Shopify | product | 3,750 · 870 · 960 · - · - · - | Rs 1,442 (ai chatbot for website, UAE) | 0.50 | 0.38 | 2.26 vendor | post, after round 3 |
| 15 | P-AICRM: AI CRM software (with "artificial intelligence in crm", the same pool) | product | 1,600 · 250 · 250 · 150 · 150 · 150 | Rs 2,156 (ai crm, UAE) | 0.67 | 0.32 | 1.94 vendor | xale.in |
| 16 | L-AIERP: AI in ERP, ERP chatbots | product 51% + learn 49% | 1,200 · 350 · 350 · 250 · 200 · 250 | Rs 680 (ai erp, Saudi) | 0.70 | 0.29 | | post: C7; ERP page section |
| 17 | IND-EDU: education chatbots | learn 62% + product 38% | 800 · 260 · 170 · - · - · - | Rs 170 (chatbots for education, India) | 0.90 | 0.23 | | /industries/education section; measure |
| 18 | B-AIDEV@KL: bare AI build heads searched in Kerala | hire 87% + hire-head 13% | Kerala 1,955 | Rs 212 (ai app development, Kerala) | 0.70 | 0.22 | 56.39 national | /services/ai-automation |
| 19 | H-AI-UAE: AI builds named in Dubai or the UAE | hire | 1,150 · 200 · 250 · 100 · 105 · 55 | Rs 2,708 (ai development company in uae, UAE) | 0.15 | 0.20 | | marketlube.ae (gated) |
| 20 | L-ANALYTICS: ai business analytics | learn | 600 · 60 · 105 · 50 · 50 · 50 | Rs 133 (ai business analytics, India) | 0.70 | 0.14 | | a section in C1 or CP1; measure |
| 21 | B-AIDEV@KSA: bare AI build heads searched in Saudi Arabia | hire | Saudi 200 | Rs 1,572 (ai development company, Saudi) | 0.10 | 0.12 | | skip (no Saudi presence) |
| 22 | IND-HR: HR chatbots | product 50% + learn 50% | 1,000 · 100 · 100 · - · - · - | Rs 186 (hr chat bot, India) | 0.30 | 0.12 | | skip |
| 23 | B-CHATBOT@UAE: bare chatbot build heads searched in the UAE | hire 87% + hire-head 13% | UAE 760 | Rs 1,310 (chatbot service, UAE) | 0.15 | 0.10 | | marketlube.ae (gated) |
| 24 | P-TELECALLER: ai telecaller | product | 500 · 50 · 50 · 5 · 50 · 50 | Rs 432 (ai telecaller, India) | 0.90 | 0.10 | 0.58 vendor | xale.in (its product page) |
| 25 | B-AUTO@KL: AI automation heads searched in Kerala | hire-head 67% + hire 33% | Kerala 900 | Rs 84 (ai automation, Kerala) | 0.75 | 0.04 | 20.98 national | /services/ai-automation |
| 26 | B-AGENT@KL: "ai agent development" searched in Kerala | hire | Kerala 50 | Rs 125 (ai agent development, Kerala) | 0.75 | 0.01 | 0.83 national | /services/ai-automation; measure (round 3) |
| 27 | LANG-ML: Malayalam AI chatbot or voice bot | product | 500 · 500 · 50 · 50 · 50 · 50 | Rs 29 (malayalam ai chatbot, India) | 1.00 | 0.01 | 0.04 vendor | shared: proof and wording on the AI page and xale.in; measure |

The other 31 rows are each at 0.06 or below:
- Qatar, Saudi and OBK localised rows: B-AGENT@UAE 0.06, B-AUTO@QA 0.06, B-AGENT@KSA 0.05, B-AUTO@KSA 0.05, B-AUTO@OBK 0.02.
- L-RPA 0.06.
- IND-ECOM 0.04, IND-RE 0.01, P-AIDOCS 0.01.
- At 0.00:
  - B-CHATBOT@KL: Kerala 670 a month, but no Kerala bids; 4.15 if counted nationally.
  - B-VOICE@KL: 100 a month; 0.44 national.
  - B-WA@KL and B-WA@UAE.
  - The Kerala-, Qatar- and Saudi-named build rows, which have no data.
  - IND-HEALTH, IND-BFSI and IND-OTHER.
  - L-AICRM: one 10 to 100 phrase left once its pool joined P-AICRM.
  - B-AICRMERP@KL: the founder's "AI-powered CRM and ERP" wordings, all with no data, as round 2 found.

**Totals by owner class (value 20.92):**

| Owner class | Value | Clusters |
|---|---|---|
| Posts we have or planned | 8.87 | P-WA 2.84, L-AUTO 2.42, C-AI 1.35, L-AGENTS 1.19, P-AUTO 0.78, L-AIERP 0.29 |
| marketlube.ae (gated) | 5.64 | |
| Posts shared with xale.in | 2.30 | calling, voice, receptionist |
| Skipped | 1.97 | |
| Posts after round 3 | 1.38 | |
| xale.in | 0.42 | |
| The AI page's Kerala rows | 0.27 | |
| Measure or hold | 0.07 | |

---

## 6. The founder's facts and screenshots, against the demand

**What the two screenshots show** (viewed; `source-media/xale-ai/`, git-ignored):
- **Xale AI's live voice screen, in Malayalam.** It answers "which employee made the most calls today?" from call data, with Assistant and Telecaller modes in one interface.
- **The CRM side panel.** It has a Malayalam button, a model picker (Gemini 2.5 Flash), Voice and Telecaller buttons, and suggested prompts for analytics ("Who's my best counsellor this month?"), chat-built automations and CRM help.

Both captures hold private data (a staff name; a client's stage count) and show the founder's browser and desktop. Any published crop must remove those parts and blur the name. Caption it as a real screen, with its date, and carry the English translation of the Malayalam.

**Which searches each fact answers:**

| Founder fact (label) | Measured searches it answers | What the data says |
|---|---|---|
| Xale's AI chatbot answers owners' questions on sales, call and CRM data, in Malayalam, by text or voice. xale.in says Malayalam voice and chat in public; "live for all Xale's clients, used daily" is reported by our team | ai business analytics (100 to 1K, a learning search for analysts); ai crm and ai powered crm (100 to 1K, products: xale.in's); malayalam ai chatbot (consumer) | No owner-side wording is measured yet ("ai crm assistant", "ai sales analytics", "ai call analytics", "ai assistant for business owner": round 3, set F). This is proof for the AI page and for C1 and CP1, not a page of its own |
| Telecaller mode: an AI voice agent built into Xale CRM (xale.in) | ai telecaller (100 to 1K, Rs 432); ai calling agent and ai voice agent (1K to 10K each) | These are product searches held by SaaS platforms. xale.in owns the education CRM version; marketlube.in uses it as proof in IT17 and on the AI page |
| An AI receptionist we have in place for Skymark Education (reported by our team; D66 wording; G27d open) | ai receptionist (1K to 10K, up 900% year on year); ai receptionist for clinics (10 to 100, 3-month +900%); ai receptionist for schools (no data) | The fastest-rising product search. IT16 answers it, with the D66 wording |
| Automations built from a chat request (xale.in: "drafts an automation into the builder from a plain-words description") | ai workflow automation (1K to 10K, up 900% year on year); ai business automation and ai automation examples (100 to 1K) | Learn and tool searches; IT10, CP1 and C6 carry them |
| "you can talk about getting ai agents in marketlube" | ai agent development (100 to 1K in India); ai agents for business (100 to 1K); whatsapp ai agent (100 to 1K) | The build wordings are small and national. The learn search (C6) is the best measured fit. Round 3 measures the "development company" wordings |

**What not to claim from the founder's words:**
- **The Rust backend and "without any delays".** Neither is on xale.in: I checked the saved copies of xale.in/ai-crm, /ai-telecaller, /xale-facts, /features, /crm-reports-analytics, the home page and llms.txt, and found no "Rust" and no speed claim for the AI. Nothing measures them either. Unless a measurement exists, the honest form is wording such as "built for fast answers on large call and CRM logs".
- **"All our clients use it."** It stays "reported by our team". Never turn it into a count, a percentage or a client name.
- **Which model a client gets.** The model picker shows Gemini 2.5 Flash, and xale.in says the models come from Anthropic, Google Gemini or OpenRouter. No page should say which model a client gets.

---

## 7. Who should own each cluster

| Owner | Clusters | Why (evidence) |
|---|---|---|
| **Service page now: `/services/ai-automation`** (keep its title, IT plan §5.8) | B-AIDEV@KL, B-AUTO@KL, B-CHATBOT@KL, B-WA@KL, B-VOICE@KL, B-AGENT@KL, H-AI-KL (0.27 in all) | **Demand:** the only build searches with Kerala-located demand are bare heads, "ai development company" (Kerala 100 to 1K) and the "ai automation" pool. Push 25 gives the page its "AI development company in Kerala" question heading (IT-8). **Wordings to carry**, once each, in the deliverables and FAQs: "AI agent development" (India 100 to 1K); "AI voice agents and receptionists" (its planned deliverable); "WhatsApp AI agent" (the N37 FAQ); "AI chatbot development" (India 100 to 1K); and the Malayalam voice and chat proof. **One home per proof:** the IT plan gives Xale AI's description to the CRM page and the voice agents to this page. The Malayalam assistant straddles both, so the plan stage picks one home. Suggested: this page, since the founder's permission is about AI agents, with one pointer sentence on the CRM page |
| **Section, not a page** | B-AICRMERP (the founder's "AI-powered CRM and ERP"); L-AIERP's assistant angle | No build wording has data (rounds 1 and 2). The IT plan already gives the ERP intro and the CRM page's AI deliverable one line each |
| **Posts we already have** (refresh; no new URL under the pace rule) | C-AI → N3 (with push 25's AI price rows); P-WA → C3; L-AGENTS and P-AUTO → C6 (and CP1 too, once it publishes on 15 Oct); L-AICRM → C1; L-AIERP → C7 | 6.45 of value with no new URL. **For C3:** the SERP stage found Meta's own "Business Agent on WhatsApp" on page 1 for "whatsapp ai agent", which C3 should name and date. **For C1:** its own keyword, "ai in crm", has never been measured, and Planner pools its sibling "artificial intelligence in crm" with "ai crm" (a product search, xale.in's). So C1's refresh is a proof update, not a ranking bet |
| **New posts (IT plan IDs)** | L-AUTO → IT10 (and CP1); P-CALLING and P-VOICE → IT17; P-RECEPTION → IT16 | 4.72 of value. **IT17** takes the cost angle too: for "ai calling agent price in india", DuckDuckGo's page 1 is vendors' price guides, and round 3 measures the phrase. **IT16** needs Skymark's register row and G27d. **Both** cite TRAI's commercial-call rules and the DPDP rules from primary sources read on the day (IT plan, proof 14) |
| **Posts only after round 3** | P-CHATSUPPORT, P-CHATWEB, L-ANALYTICS, IND-EDU | 1.38 of value. They are product-heavy, or unmeasured on the owner's side. Candidates from IT44 onward, the IT plan's reserved range |
| **xale.in** | P-AICRM ("ai crm", "ai powered crm", "ai crm software", and "artificial intelligence in crm" in the same pool); P-TELECALLER's product head; the education CRM side of P-CALLING | Product searches for a CRM with AI; xale.in has /ai-crm, /ai-telecaller and /best-ai-calling-crm. Non-AI neighbours stay there too: "telecalling crm" (India 100 to 1K, Rs 246) and "crm automation" (100 to 1K, Rs 543) |
| **Shared** (marketlube.in's build-or-buy angle, xale.in's product angle; one link from the AI page to xale.in) | P-CALLING, P-VOICE, P-RECEPTION, P-TELECALLER, LANG-ML | The founder's permission lets marketlube.in talk about getting these built. The heads stay with product platforms on both sites |
| **Measure (round 3, section 10)** | B-AGENT (the "agent development company" wordings), B-VOICE, H-AI-KL, LANG-ML's business wordings, LANG-OTHER (Hindi, Arabic), IND-HEALTH, IND-RE, IND-ECOM | No data, or only 10 to 100, for the wordings a page or post would carry |
| **Hold** | P-AIDOCS ("ai proposal generator", 100 to 1K) | ReelsBuddy's tool is never called AI until G27e |
| **Skip** | P-CHATPLATFORM, L-RPA, H-AI-IN, IND-BFSI, IND-HR, IND-OTHER, every Qatar, Saudi and OBK row, and the X groups | Platform shopping, enterprise RPA, national heads, no proof, or no presence |
| **marketlube.ae (gated: D42, D48)** | B-AIDEV@UAE, B-AUTO@UAE, B-CHATBOT@UAE, B-AGENT@UAE, B-VOICE@UAE, B-WA@UAE, H-AI-UAE | 5.64 of value, the largest single block: bids of Rs 585 to 1,723 at 100 to 1K. No UAE AI proof is on file |

**Sequencing hint from the value, under the pace rule (D61, D68):**
1. The refreshes of N3, C3, C6, C1 and C7 add no URLs and carry 6.45.
2. IT10 (2.42) and IT17 (1.87) are the two new URLs worth a weekly slot first.
3. IT16 (0.43) follows its G27d answer.

---

## 8. Decisions this map raises (for the plan stage to number)

1. **National AI build searches.**
   - Under the IT plan's rule (SEO-KEYWORDS section 3) they are skipped. That leaves the AI page's measured Kerala value at 0.27.
   - Counted nationally, they would be worth about 83: B-AIDEV 56.39, B-AUTO 20.98, B-CHATBOT 4.15, B-AGENT 0.83, B-VOICE 0.44, B-WA 0.09.
   - Their results are national lists and directories. On DuckDuckGo, "ai agent development company india" shows q3tech and esparkinfo lists, and "ai chatbot development company in india" shows GoodFirms and Clutch. So the route to them is directory profiles in the AI and chatbot categories (D4), not a page.
   - Suggested default: keep the rule, and add AI categories to the directory profiles.
2. **An AI agents money page.** It opens only if both are true:
   - round 3 puts a build wording ("ai agent development company", "custom ai agent development", "ai voice agent development company") at 100 to 1K in India, with Kerala-located searches and bids;
   - the proof gate counts three distinct subjects. Today there is Xale, counted once, and Skymark, pending G27d.

   Money pages also wait for 80% indexed (D67 covered push 25 only).
3. **Product heads** ("ai calling agent", "ai receptionist", "ai voice agent", "ai telecaller"): posts only, on both sites. Never a money page that targets the head. The vendor-choice sensitivity (about 41 across the product clusters) is the most they could be worth if those searchers would hire a builder. IT16's and IT17's Search Console rows test that.
4. **Malayalam:** proof and wording, not a page. For example, an FAQ: "Can an AI agent answer our customers in Malayalam?". This changes only if round 3 finds a business wording at 100 to 1K.
5. **Gulf:**
   - The UAE bare AI heads (4.46 and 0.82) are the largest block of AI value and wait for marketlube.ae. When its gate opens, an AI page there is a strong second page, after web. It needs UAE AI proof, which we don't have yet.
   - Qatar and Saudi Arabia have no AI presence or proof.
6. **Naming.** The IT plan reserves "a November round-3 Discover run" for IT44 onward. If this AI list runs as round 3, the November run becomes round 4. The plan stage should rename it in one place.

---

## 9. Could not verify, and assumptions

- **Ranges only.** Midpoint sums overstate long tails. No-bid phrases count one by one (the IT plan's pooling rule), which inflates product sums such as P-CHATPLATFORM. Every cell carries its floor.
- **Discover is English only and lumps five Gulf countries.** The historical metrics are all languages. Kerala is a state location; Calicut can't be separated.
- **The 20% Calicut-area share** of Kerala's bare searches is an assumption (Census 2011 districts), carried over from the IT plan.
- **Per-phrase intents follow the IT plan wherever it valued a phrase.** That keeps the two files comparable. Where this map would read a phrase differently, the IT plan's call stands. For example, the IT plan reads "whatsapp ai chatbot" as learn, though its page 1 is product platforms; with the first run's product read, P-WA would be 1.29 instead of 2.84.
- **Thirty bare build phrases the IT plan never saw** take its rule ("hire" with a provider word, "hire-head" for a bare service noun). That rule is my reading of its code, not a value it printed.
- **Proof fits are my judgement**, from xale.in's public pages (saved 9 Oct 16:16 to 16:17) and the founder's answers. Three facts are founder-reported and not on xale.in: Skymark's receptionist (G27d open), the daily use by all Xale clients, and the Rust backend.
- **Intent reads rest on Planner bids and competition, plus the SERP stage's captures.** Those are DuckDuckGo (Bing's index, India region, 9 Oct 16:22 to 16:26) and Bing (16:26 to 16:33). No Google results were read. Bing is about 2% of India's searches.
- **The trend columns come from a no-spend account.** I read a change of 90% or more, up or down, as a band move, and -99% as a spike that has faded (assumption: "malayalam ai chatbot" peaked earlier in the year).
- **The vendor-choice and national sensitivities are not the IT plan's method.** They only show what a decision would change.
- **"ai in crm" (C1's keyword) is unmeasured.** That Planner pools it with "ai crm" is my inference from the identical figures of "artificial intelligence in crm" (assumption).
- **Google suggest gives predictions, not volumes.** The round 3 list uses it only for wording.
- **Manglish:** Google suggest offered no AI completions for "malayalam samsarikkunna", "malayalathil samsarikkunna ai" or "malayalam parayunna ai" (9 Oct 18:23 IST), so the list keeps one Manglish probe. Planner may return no data, merge or transliterate the Manglish and Malayalam-script phrases.
- **parse.py reads a `single-<location>.csv` for every location.** If Cowork runs no single phrases in round 3, that line needs a guard or empty files.

---

## 10. Round 3: the Cowork Keyword Planner list (80 phrases, six locations)

**How the list was checked.** All 80 were checked against every earlier run:
- the 7 Oct lists and Discover exports;
- the 8 Oct 708 list and Discover;
- 9 Oct round 2;
- the 9 Oct logistics run;
- the cities prompt.

None is measured, and none is a plural or word-order twin of a measured phrase. Two near matches are left in on purpose. "ai agent development services" is kept apart from "ai agent development", as Planner keeps "ai development" and "ai development services" apart (different figures). "ai calling agent malayalam" and "malayalam ai calling agent" are both unmeasured, and a merge between them is worth knowing.

The prompt keeps round 2's format, so round 2's `parse.py` reads the results. Its set pattern `SET [A-K]` covers sets A to I.

**Three of the task's examples are already measured, so they are not in the list:**
- "ai agents for business": 100 to 1K in India, Rs 387, round 1 list.
- "ai chatbot for business": 100 to 1K in India, Rs 256, round 1 list.
- "ai voice bot": 100 to 1K in India, Rs 219, index 44; 10 to 100 in Kerala and the UAE (round 1 Discover, so there is no Qatar, Saudi or OBK split).

"conversational ai companies" is measured too: 100 to 1K in India, Rs 194, Discover. So the singular "conversational ai company" was dropped, and the Kerala wording replaces it.

**Changed on resume:**
- "conversational ai company" becomes "conversational ai company in kerala": the plural twin is measured, and this is the task's example.
- "ai agent for whatsapp" becomes "ai assistant for business owner". The first is a word-order twin of the measured "whatsapp ai agent". The second is a Google suggestion that is exactly Xale AI's owner-asks-the-data use (set F).
- "ai chatbot in malayalam" becomes "malayalam chatbot for business". The first is a word-order twin of "malayalam ai chatbot", a consumer search.
- "ai agent builder" (a do-it-yourself tool search with no decision riding on it) becomes "ai automation cost in india", N3's own unmeasured main keyword (set E).

**What each set decides:**

| Set | Decides |
|---|---|
| A | The AI agents page gate (decision 2) and the AI page's question heading |
| B | IT17's wording, and whether a voice build page ever passes |
| C | IT16's wording, and a sales or support agent post |
| D | C3's refresh (both of C3's target keywords are in it) and the N37 FAQ |
| E | IT17's and N3's cost sections (N3's two unmeasured keywords are in it) |
| F | Whether Xale AI's "ask your data" proof earns a post |
| G | Whether Malayalam (or Hindi or Arabic) is a target, or only proof |
| H | Industry posts, education first, where the proof is |
| I | The marketlube.ae AI page's wording, when its gate opens |

**The prompt, ready to paste:**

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
