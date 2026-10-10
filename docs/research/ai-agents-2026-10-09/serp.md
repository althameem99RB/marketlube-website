# Who ranks for AI agent searches, and why

**9 Oct 2026, 16:15 to 16:35 IST. Push 27 research (T21, AI agents on marketlube.in).** Research only: nothing in the repo, its worktrees, the live sites or any account was changed. Every list below is **web search, not Google's order**, unless it says Google.

**Engines.**
- **DuckDuckGo** html endpoint, India region (kl=in-en): 27 searches, 16:22 to 16:26, all HTTP 200, 5.5 to 7.5 seconds apart. A later request for results 11 to 20 got HTTP 403, so I stopped all DuckDuckGo requests there; positions beyond 10 are unknown.
- **Bing** (www.bing.com/search, cc=IN, setlang=en-IN). A first pass without cookies got Bing's degraded page (the same ten AI-chat sites, such as openai.com and chatgpt.com, for every search) from the third search on. I stopped it and ran a slower pass with a cookie jar, 12 to 16 seconds apart (16:26 to 16:33). That pass gave usable pages for 22 searches; 2 more came from the first pass, so 24 of 27 in all. Three searches got the degraded page again ("ai chatbot development company in kerala", "ai business analytics", "whatsapp ai chatbot"), so DuckDuckGo stands alone for those.
- **WebSearch tool** (a US index): 27 searches, 16:20 to 16:23.
- **Google:** its order was not available to me. The only Google data quoted is Cowork's read of 9 Oct (signed in, "not personalised", from Kozhikode) for two nearby searches, "ai development company in kerala" (14:26) and "ai automation company in kerala" (14:27), from `docs/research/it-services-2026-10-09/google-serp-2026-10-09/`.
- **Google's suggest endpoint** (client=firefox, gl=in): 20 seed phrases, 3 seconds apart, 16:15 to 16:22. The 8 extra searches come from it.

**Pages read.** I fetched 100 ranking pages once each with curl, 16:27 to 16:29, with at least 2.5 seconds between requests to one host. 96 returned HTTP 200, but 6 of those render with JavaScript and have no readable text. 2 were blocked (403), 1 was rate-limited (429) and 1 was a 404. For four JavaScript pages I used WebFetch once each: voxerra.in, voicense.in, vaaniai.io and malayalam.ai.
- **Words** = approximate visible words, menus and footers included.
- **Prices shown** = figures as read on the page. I checked their context and split out savings examples, but no plan was verified.
- **Compliance words** = mentions on the page (TRAI, DPDP, DLT, DND, GDPR, HIPAA, SOC 2, ISO 27001, PDPL, consent). I did not check any certification.
- **Schema** = JSON-LD types. **FAQ Qs** = question headings on the page.
- Dashes in quoted page titles are changed to hyphens here; the CSV keeps titles exactly as published.

**Volumes** are Keyword Planner ranges (round 1, 8 Oct; round 2, 9 Oct; Sep 2025 to Aug 2026), never counts. 15 of the 27 searches were never measured.

## The answer in brief

1. **xale.in and marketlube.in appear nowhere.** I captured 754 results (DuckDuckGo 270, Bing 240, WebSearch 244). None is on xale.in or marketlube.in. Google (Cowork, 9 Oct) had marketlube.in outside the top 9 for both nearby AI searches it read. Live today, `/services/ai-automation` is titled "AI Automation Company in Calicut, Kerala". It never says "voice agent" or "receptionist" and shows no prices yet (push 25 adds both).
2. **The volume sits in product searches we can't win in 3 to 6 months.** These are "ai calling agent", "ai receptionist" (up 900% a year), "ai voice agent" and "whatsapp ai chatbot" (1K to 10K a month each in India), and "ai telecaller" and "whatsapp ai agent" (100 to 1K). Their page 1 is self-serve software:
   - USD plans on the global heads; on the Indian searches, ₹1.5 to ₹12 a minute (most pages quote ₹2 to ₹6) or ₹799 to ₹21,999 a month;
   - a demo call (Voicense says within about 30 seconds);
   - compliance words and FAQ markup.

   Of the 270 DuckDuckGo results, 111 are product pages, 39 lists, 36 guides and 36 agency or service pages. In the product searches, service pages sit at the bottom: Wavexcel #10, KriraAI #9, DigiBrood #9, Scalify Labs #10. The one exception is LiveHelpIndia, an outsourcing firm, at #1 for "ai phone answering service india" (10 to 100 a month).
3. **Buyer intent sits in the Kerala and Calicut builder searches, and the field there is weak.** These are "ai agent development company in kerala", "ai chatbot development company in kerala" and "ai chatbot development company in calicut".
   - **Out-of-state firms with Kerala pages:** KriraAI (Gujarat), SoftUs (Surat), Innovative AI (Delhi NCR), Decipher (Haryana; its Kochi page says "We do not run a Kochi office") and Dharmsy's programmatic city pages.
   - **Kerala firms:** Intertoons and LoopGen (Kochi); i-BnB, Logiolegion, MAC25AI and WexorAI (Calicut); and Acube (Kochi and Thiruvananthapuram, with a Kozhikode page).
   - **Demand:** none of these searches is measured (assumption: small). They are the ones a Calicut builder with real proof can win.
4. **National vendors' language pages and consumer apps hold the Malayalam searches.**
   - **"ai voice agent kerala", "malayalam ai voice agent" and "malayalam voice bot":** Edesy (9 of the 270 results, all programmatic), Botify, Rootle, SvaraCall, CallIntel, Bolcho, OnDial and Omixo, plus text-to-speech tools.
   - **"malayalam ai chatbot":** consumer chat apps (Malayalam.Ai, Engane.AI, YesChat, AskBharat). It is the only Malayalam phrase with measured demand: 100 to 1K a month in Kerala and in India, with a ₹29 top bid, which reads as consumers.
5. **No page shows real Malayalam proof.** I read 100 pages and found no named Kerala client, and no page saying its Malayalam screens or recordings come from a live deployment.
   - Kerala pages that show workflows label them as examples: Skillies says "illustrative workflow, sample details" and Acube says "An example".
   - Edesy and Skillies play Malayalam sample calls. Edesy's is a Malayalam "Education Institute Admission" agent played from Google Drive; neither says whose deployment it is.
   - I read 10 pages from 9 Kerala builders. None shows Malayalam script, only Logiolegion prints prices, and none mentions TRAI, DPDP or consent.
   - Xale AI's two screens from the founder (live voice in Malayalam on call data; the panel with Voice, Telecaller and chat-built automations) would be the only real Malayalam AI screens in these results.
6. **Bing and DuckDuckGo behave as one index here.** They shared 9.8 of 10 URLs on average across the 24 searches both returned. Count them as one Bing signal, which is about 2% of India's searches. Google may differ a lot: its two nearby Kerala reads showed Kerala firms and directories, and none of Bing's out-of-state programmatic pages.

## Product versus service intent, all 27 searches

| # | Search | KP India / Kerala | Page 1 on DuckDuckGo (India) | Kerala-based in top 10 | Intent | Who should own it |
|---|---|---|---|---|---|---|
| 1 | ai calling agent | 1K-10K / 10-100 | 6 product (global SaaS, Bolna the only Indian one), 4 lists | 0 | product | neither site for now; IT17 for the long tail |
| 2 | ai calling agent india | not measured / not measured | 6 Indian products, 2 vendor lists, 1 guide, 1 agency (#10) | 0 | product | neither; IT17 |
| 3 | ai receptionist | 1K-10K / 10-100 | 10 global SaaS products | 0 | product | neither; IT16 for the long tail |
| 4 | ai receptionist india | not measured / not measured | 8 young Indian products, 1 guide, 1 directory | 0 | product | neither unless a monthly package exists |
| 5 | ai receptionist for clinics | 10-100 / 10-100 | 10 clinic SaaS products | 0 | product (vertical) | neither (no clinic proof) |
| 6 | ai telecaller | 100-1K / 10-100 | 10 Indian or unverified products | 0 | product | xale.in (its telecaller page), not marketlube.in |
| 7 | ai voice agent india | not measured / not measured | 5 products, 4 lists, 1 agency (#9) | 0 | product | neither |
| 8 | ai voice agent kerala | not measured / not measured | 7 national product pages (Malayalam or Kerala variants), 1 programmatic agency page, 2 guides | 2 | mixed, leaning product | marketlube.in (AI page section and a post) |
| 9 | ai agent development company in kerala | not measured / not measured | 8 agency pages (5 from outside Kerala), 2 directories | 3 | service | marketlube.in /services/ai-automation |
| 10 | ai agent development company india | not measured / not measured | 6 lists, 2 firm pages, 1 guide, 1 directory | 0 | service answered by lists | not now |
| 11 | ai agent development company dubai | not measured / not measured | 4 agency pages (3 Indian firms), 3 lists, 2 directories, 1 media | 0 | service | gated (D42, UAE proof) |
| 12 | whatsapp ai agent | 100-1K / 10-100 | 4 Meta pages, 2 lists, 2 guides, 2 products | 0 | platform and product | an FAQ on the AI page (N37); no target |
| 13 | whatsapp ai chatbot development | not measured / not measured | 5 how-to guides, 2 GitHub, 1 service page, 2 products | 0 | how-to and DIY | C3 post already covers the business angle |
| 14 | malayalam ai chatbot | 100-1K / 100-1K | 8 consumer chat apps, 1 directory, 1 product language page | 1 | consumer | a post at most, never a money page |
| 15 | malayalam voice bot | no data / no data | 7 text-to-speech tools, 2 voice-agent pages, 1 guide | 0 | consumer tools | covered inside the Malayalam voice section |
| 16 | ai chatbot development company in kerala | not measured / not measured | 7 agency pages (3 from outside Kerala), 3 directories | 4 | service | marketlube.in /services/ai-automation |
| 17 | ai chatbot development company in calicut | not measured / not measured | 6 Calicut or Kozhikode firms, 1 programmatic page, 3 directories | 6 | service (local) | marketlube.in /services/ai-automation |
| 18 | ai phone answering service india | 10-100* / 10-100* | 5 products, 1 outsourcing firm (#1), 2 directories, 1 guide, 1 list | 0 | product | neither |
| 19 | ai business analytics | 100-1K / 10-100 | 10 informational pages (BI vendors, courses) | 0 | informational | neither; the Malayalam analytics angle needs other words |
| 20 | ai voice agent | 1K-10K / 10-100 | 6 products, 4 lists | 0 | product | neither |
| 21 | whatsapp ai chatbot | 1K-10K / 10-100 | Meta AI first, lists, tools | 0 | consumer and product | neither |
| 22 | ai calling agent price in india | not measured / not measured | 7 vendors' cost guides, 1 product, 1 list, 1 agency (#10) | 0 | price research | IT17 (build or subscribe) |
| 23 | ai telecaller india | not measured / not measured | 8 Indian products, 1 agency (#9), 1 list | 0 | product | xale.in |
| 24 | malayalam ai voice agent | not measured / not measured | 6 product language pages, 3 text-to-speech tools, 1 guide | 0 | product | marketlube.in (same section and post as 'ai voice agent kerala') |
| 25 | ai chatbot development company in india | not measured / not measured | 7 lists, 2 directories, 1 agency (#9) | 0 | service answered by lists | not now |
| 26 | ai calling agent for real estate india | not measured / not measured | 7 real-estate SaaS pages, 3 guides | 0 | product (vertical) | neither (no real-estate AI proof) |
| 27 | ai voice agent in uae | not measured / not measured | 8 UAE location pages of SaaS vendors, 1 list, 1 agency | 0 | product (Gulf) | gated (D42); Arabic is the ask |

"KP not measured" means the exact phrase was not in round 1 or 2. The Kerala-based count includes bases I could not verify; see the CSV's region_basis.

## Findings per search

Each section gives the top 10 on DuckDuckGo (India region), with page type and base: KL = Kerala, KL? = Kerala not verified, IN = India, GCC = Gulf, global, ? = not checked. Then come the WebSearch differences, and up to 7 of the strongest service or product pages, read in full (fewer where page 1 has few of them). *Words: approximate visible words, menus included.


### 1. "ai calling agent"

- **Intent:** Product: voice-agent platforms and 'best AI calling agents' lists. Keyword Planner: India 1K-10K, Kerala 10-100, UAE 10-100 (round 2; top bid India Rs 401, UAE Rs 2,279). Bing (cc=IN): same top 10 as DDG for 9 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 thecxlead.com/tools/best-ai-call-agent/ [list, global]; 2 autocalls.ai [product, global]; 3 elevenlabs.io/agents/ai-call-agent [product, global]; 4 ringg.ai/blog/best-ai-calling-agents [list, IN]; 5 usefulai.com/tools/ai-phone-agents [list, global]; 6 bolna.ai [product, IN]; 7 11x.ai/guides/ai-calling-agents [list, global]; 8 callfluent.com [product, global]; 9 retellai.com [product, global]; 10 synthflow.ai [product, global].
- **WebSearch tool (US index):** Definitions and guides (callin.io three times, Alta's glossary, ElevenLabs' blog, Ringg's list, Omnidim, LeadMailbox). The US index reads this search as 'what is it'.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| autocalls.ai (2) | AI Phone Calls & WhatsApp - Voice Agent Platform / Autocalls · Make AI Phone Calls that Sound Human | 5,051 | plans up to $999 a month (USD) | Malayalam no; claims 100 languages | free demo, live demo | testimonial, trusted by | GDPR, HIPAA, ISO 27001, ISO 9001, consent | SoftwareApplication, Offer, AggregateRating, Review, VideoObject | 7 |
| elevenlabs.io/agents/ai-call-agent (3) | AI Call Agent Solutions - Automated Phone Calling · AI call agents for sales and support | 1,451 | none | Malayalam no; claims 90+ languages | none | none | GDPR, HIPAA, SOC 2, data residency | FAQPage, Service | 9 |
| bolna.ai (6) | Voice AI Agents for Indian Languages / Bolna AI · Voice AI Built for India | 896 | ₹2.5 (unit not read) | Malayalam no; names Hindi, Hinglish, Tamil, Telugu | book a demo | case studies | data residency | none | 1 |
| retellai.com (9) | AI Voice Agent Platform for Phone Calls / Retell AI · #1 AI Voice Agent Platform for Automating PHONE Calls | 2,653 | $0.07 a minute and up ('$280,000 per month' is a savings figure) | Malayalam no | free trial, live demo | case studies, case study | GDPR, HIPAA, ISO 27001, SOC 2, call recording, data residency, consent | FAQPage, Product, SoftwareApplication, AggregateOffer | 18 |
| synthflow.ai (10) | AI Voice Agent Platform to Automate Your Phone Calls / Synthflow · Enterprise-Ready Voice AI Agents for Automated Phone Calls | 2,595 | $230 (plan not verified) | Malayalam no | free trial, get a demo | case study | GDPR, HIPAA, SOC 2, PCI, call recording | FAQPage, SoftwareApplication | 13 |

**Reading:** Global platforms (Retell, Synthflow, ElevenLabs, Autocalls, CallFluent) and four lists hold page 1. Bolna is the only Indian product. Every product page sells self-service: prices in USD, a trial or live demo, security badges (GDPR, HIPAA, SOC 2) and FAQ markup (Retell has 18 question headings). No agency page ranks. A Marketlube service page would be off-intent here; IT17 ('AI calling agent' wording, per the round 2 verdict) can only aim at long tails such as cost and how to build one.

### 2. "ai calling agent india"

- **Intent:** Product: Indian voice-AI products. Keyword Planner: not measured (exact phrase not in round 1 or 2); Google suggests it as the second completion of 'ai calling agent'. Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 bolna.ai [product, IN]; 2 vaaniai.io [product, IN]; 3 vyora.ai [product, IN]; 4 squadstack.ai/voicebot/top-ai-agent-companies-in-india [list, IN]; 5 ringg.ai/blog/ai-calling-agents-in-india [guide, IN]; 6 arrowhead.ai [product, IN]; 7 vyora.ai/ai-calling-agent-price-india [guide, IN]; 8 caller.digital/blog/top-10-voice-ai-agents-india-2026 [list, IN]; 9 ravyo.ai [product, IN]; 10 wavexcel.in/service/ai-calling-agent-company-in-india [service, IN].
- **WebSearch tool (US index):** Guides and listings (Ringg's buyer checklist, three Oriserve posts, MyOperator's guide, Product Hunt, Dodo Payments' index, SquadStack).
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| bolna.ai (1) | Voice AI Agents for Indian Languages / Bolna AI · Voice AI Built for India | 896 | ₹2.5 (unit not read) | Malayalam no; names Hindi, Hinglish, Tamil, Telugu | book a demo | case studies | data residency | none | 1 |
| vyora.ai (3) | Vyora AI - AI Calling Agent for India / No Code · AI calling agent for India - Most businesses run on manual We're h | 1,389 | ₹799 and ₹3,449 a month (credits) | Malayalam no; claims 8 Indian Languages | none | customers say | TRAI, DND/NCPR | FAQPage, SoftwareApplication, Offer, VideoObject | 6 |
| arrowhead.ai (6) | AI Voice Agent in India for Sales & Support / Arrowhead AI · The Best Voice AI. Built to Outperform Humans. | 835 | none | Malayalam yes; claims 10+ languages | talk to the bot | case studies, trusted by | SOC 2, call recording | FAQPage, SoftwareApplication, Service, Review | 7 |
| ravyo.ai (9) | Ravyo - AI Calling Agent & Voice AI for India / AI Agent Studio · Your best employee is an AI agent . | 1,322 | none | Malayalam no; claims 130+ Languages | hear it, talk to the agent | none | none | FAQPage, Service | 4 |
| wavexcel.in/service/ai-calling-agent-company-in-india (10) | AI Calling Agent Company in India / Wavexcel · AI Calling Agent Company in India | 1,072 | none | Malayalam no; names Hindi, Tamil, Telugu | none | case studies, case study | none | FAQPage, Service | 6 |

**Reading:** Ten Indian results: products (Bolna, Vaani, Vyora, Arrowhead, Ravyo), vendor-written lists (SquadStack, Caller Digital), Ringg's buyer checklist, Vyora's price guide and one agency page, Wavexcel (Gurugram) at #10. Wavexcel's page has no prices and no compliance lines, which shows a plain service page can reach the bottom of page 1 on Bing. Vyora's page repeats TRAI nine times and also covers DND. Only Arrowhead names Malayalam.

### 3. "ai receptionist"

- **Intent:** Product: global receptionist software. Keyword Planner: India 1K-10K, Kerala 10-100, UAE 10-100 (round 2; India +900% YoY; bid Rs 249). Bing (cc=IN): same top 10 as DDG for 7 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 ringcentral.com/ai-receptionist.html [product, global]; 2 myaifrontdesk.com [product, global]; 3 retellai.com/use-cases/receptionists [product, global]; 4 reception.ai [product, ?]; 5 hello22.ai [product, ?]; 6 callhippo.com/ai-receptionist/ [product, ?]; 7 zoom.com/en/products/voip-phone/features/ai-receptionist/ [product, global]; 8 synthflow.ai/ai-receptionist [product, global]; 9 bookipi.com/ai-receptionist/ [product, global]; 10 nextiva.com/products/ai-receptionist [product, global].
- **WebSearch tool (US index):** Definitions (Flick, Loman, five Frontdesk blog posts, Bluehost).
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| ringcentral.com/ai-receptionist.html (1) | AI Receptionist: 24/7 Intelligent Virtual Answering Service · Say goodbye to missed calls with AI Receptionist | 3,973 | no plan price read | Malayalam no | live demo | case study | consent | FAQPage, VideoObject | 0 |
| myaifrontdesk.com (2) | Frontdesk AI: AI customer platform for calls, texts and chat · Personalized agents that implement themselves, talk, text, and cha | 3,286 | $30 and $79 a month | Malayalam no | book a demo, call our ai | trusted by | HIPAA | FAQPage, SoftwareApplication, Offer | 0 |
| retellai.com/use-cases/receptionists (3) | AI Receptionist for Small Business, Answers 24/7 / Retell AI · AI Receptionist: 24/7 Call Answering Service | 3,211 | $0.07 a minute and up | Malayalam no | free trial, try for free | case studies, case study | GDPR, HIPAA, ISO 27001, SOC 2, consent | FAQPage, Product, SoftwareApplication, VideoObject | 14 |

**Reading:** Ten of ten are product pages from US or global phone and AI vendors (RingCentral, Frontdesk, Retell, Reception.ai, Hello22, CallHippo, Zoom, Synthflow, Bookipi, Nextiva). This is the 1K to 10K India head with +900% growth, but the answer is software you subscribe to. Not winnable; IT16 can explain what one does and costs for an Indian business.

### 4. "ai receptionist india"

- **Intent:** Product: young Indian receptionist products. Keyword Planner: not measured (exact phrase not in round 1 or 2); Google suggests it for 'ai receptionist'. Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 voxerra.in [product, IN]; 2 aireceptionist.co.in [product, IN]; 3 vocora.in [product, IN]; 4 ravan.ai/blog/ai-receptionist-indian-business-2026 [guide, IN]; 5 aireceptionists.io/india [product, ?]; 6 frontivaai.in [product, IN]; 7 appzur.com/ai-receptionist-india.html [product, IN]; 8 callagentai.in [product, IN]; 9 slashdot.org/software/ai-receptionists/in-india/ [directory]; 10 talkbook.in [product, IN].
- **WebSearch tool (US index):** Open.cx (in two languages), MyOperator's set-up guide, two Caller Digital posts and three Capterra listings.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| aireceptionist.co.in (2) | AI Receptionist India - 24/7 voice, chat and WhatsApp · अब कोई कॉल नहीं छूटेगी। रात के दो बजे भी नहीं। | 1,475 | voice AI from ₹21,999; chatbot ₹6,399; WhatsApp ₹8,599 | Malayalam no | none | none | none | SoftwareApplication | 1 |
| vocora.in (3) | Vocora - AI receptionist India / 24/7 calls & WhatsApp AI · We turn missed calls into booked revenue. | 1,074 | ₹5,000 (plan not verified) | Malayalam no; names Hindi, Hinglish | book a demo, free demo | case study | none | FAQPage, SoftwareApplication, Service | 0 |
| frontivaai.in (6) | AI Receptionist India: 8 Languages, 24x7 / FrontivaAI · Turn phone calls into confirmed appointments. | 1,156 | ₹7,000 a month | Malayalam yes; names Malayalam, Hindi, Hinglish, Tamil | book a demo, call the ai | testimonial | none | FAQPage, SoftwareApplication, Offer, VideoObject | 12 |
| appzur.com/ai-receptionist-india.html (7) | AI Receptionist India 2026: Virtual Front Desk Assistant / Appzur · Your 24/7 AI Receptionist | 176 | ₹999; ₹1.99 a minute | Malayalam no; claims 20+ languages | none | none | call recording | Service, Offer | 0 |

**Reading:** Small Indian product sites hold page 1, several of them thin: Appzur's page has 176 words and Voxerra's is JavaScript only. Prices run from ₹999 to ₹21,999 a month and ₹1.99 to ₹7 a minute. FrontivaAI names Malayalam and lists Kochi among its cities. The field is young, but buyers expect a monthly plan; our build price (from ₹2 lakh) doesn't answer that. It's only worth chasing if the founder wants a packaged monthly AI receptionist (a founder decision, not assumed here).

### 5. "ai receptionist for clinics"

- **Intent:** Product: clinic receptionist software. Keyword Planner: India 10-100, Kerala 10-100, UAE 10-100 (round 2). Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 hiclinic.ai [product, ?]; 2 frontel.ai [product, IN]; 3 huskyvoice.ai/ai-receptionist-clinics-india [product, IN]; 4 medigent.in [product, IN]; 5 aihealthreceptionist.in [product, IN]; 6 medigent.in/ai-receptionist/ [product, IN]; 7 lyngo.ai [product, ?]; 8 voxerra.in [product, IN]; 9 aioncalls.com/ai-receptionist-healthcare [product, ?]; 10 meddichat.com [product, ?].
- **WebSearch tool (US index):** Frontdesk (five pages), Somn's YC launch, Noem and DoctorConnect.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| hiclinic.ai (1) | AI Medical Receptionist for Clinics / Phone & WhatsApp · AI Receptionist for Clinics | 1,139 | USD figures (plans and savings mixed) | Malayalam no | free trial, hear a | our clients | none | FAQPage, SoftwareApplication, Offer | 0 |
| frontel.ai (2) | Frontel - The AI receptionist for Indian clinics · An AI receptionist that actually picks up. | 1,140 | ₹4,999 and ₹12,999 a month | Malayalam yes; claims 11 Indian languages | call our ai, demo call | none | DPDP, call recording | none | 0 |
| huskyvoice.ai/ai-receptionist-clinics-india (3) | AI Receptionist for Clinics in India · Turn patient calls in India into booked appointments and routed wo | 1,545 | none | Malayalam no; names Hindi, Hinglish | book a demo, hear a | none | DPDP, call recording, data residency, consent | FAQPage, SoftwareApplication, Service | 6 |
| medigent.in/ai-receptionist/ (6) | AI Receptionist for Clinics in India / Medigent · Every call answered. Including the ones at 10:30 pm . | 1,305 | ₹3,999, ₹12,000, ₹18,000 (not split) | Malayalam no; names Hindi | hear it | none | DPDP, HIPAA, consent | FAQPage, SoftwareApplication, Offer, HowTo | 5 |

**Reading:** Ten of ten are clinic products. Frontel (₹4,999 and ₹12,999 a month, 11 Indian languages including Malayalam), HuskyVoice and Medigent mention DPDP; WhatsApp-first clinic bots (MeddiChat) also rank. We have no clinic AI proof, so skip it.

### 6. "ai telecaller"

- **Intent:** Product: Indian AI telecalling software. Keyword Planner: India 100-1K, Kerala 10-100, UAE 10-100 (round 2; bid Rs 432). Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 voicense.in [product, IN]; 2 artintele.ai [product, IN]; 3 resonera.ai/ai-telecaller [product, IN]; 4 telecallers.ai [product, ?]; 5 icalliq.com [product, ?]; 6 nextgeninventive.com [product, IN]; 7 voicegun.ai/solutions/ai-telecaller/ [product, ?]; 8 aicaller.io [product, ?]; 9 callagent.lazyrabbit.in [product, IN]; 10 telecaller.ai/how-it-works [product, ?].
- **WebSearch tool (US index):** Glossaries and guides (a G2 discussion, Regal, Lindy twice, Retell's glossary, Callin three times, Caller Digital's playbook).
- **xale.in / marketlube.in:** not in the top 10 on any engine; xale.in/ai-telecaller ('AI Telecaller for Study Abroad Consultancies') is the natural owner but doesn't show.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| artintele.ai (2) | AI Telecaller & Voice Agent for India / ArtIntele.ai · Automate Your Business with AI | 1,207 | none | Malayalam yes; claims 20+ Languages | none | none | none | FAQPage, Service, ProfessionalService, Offer | 1 |
| resonera.ai/ai-telecaller (3) | AI Telecaller - Replace Telecallers with AI Calling from ₹5/min / Resonera.ai · An AI Telecaller That Never Clocks Out Replace telecallers at 80%  | 810 | ₹5,499 a month base plus ₹5 a minute; free plan | Malayalam yes; claims 11 Indian languages | book a demo | none | none | FAQPage | 5 |
| nextgeninventive.com (6) | AI Telecaller for ₹3/Minute / AI Tele-Calling Software India / NextGen Inventi · Your AI Telecaller. ₹3/Minute. | 1,146 | ₹2 to ₹3 a minute | Malayalam no; names Hindi | none | our clients | call recording | none | 8 |

**Reading:** Indian products priced by the minute hold page 1: Voicense (₹2 a minute, a demo call to your number in about 30 seconds, by WebFetch), NextGen (₹2 to ₹3), Resonera (₹5,499 a month base plus ₹5 a minute). This is xale.in's product search, not marketlube.in's. Marketlube should point to xale.in in one sentence, not compete with it.

### 7. "ai voice agent india"

- **Intent:** Product, with lists. Keyword Planner: not measured (exact phrase not in round 1 or 2). Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 squadstack.ai/voicebot/top-ai-agent-companies-in-india [list, IN]; 2 vyora.ai/best-ai-voice-agent-india [list, IN]; 3 bolna.ai [product, IN]; 4 arrowhead.ai [product, IN]; 5 sarvam.ai/products/voice-agents [product, IN]; 6 acefone.com/blog/ai-voice-agent-platforms/ [list, IN]; 7 vomyra.com [product, IN]; 8 bolna.ai/ai-voice-agent-companies-india [list, IN]; 9 kriraai.com/services/ai-voice-agent-company [service, IN]; 10 voiceinfra.ai/countries/india [product, ?].
- **WebSearch tool (US index):** MyOperator's guide, Bolna's company list, Bolna's YC launch, three Ringg posts, ElevenLabs' blog and two Oriserve posts.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| bolna.ai (3) | Voice AI Agents for Indian Languages / Bolna AI · Voice AI Built for India | 896 | ₹2.5 (unit not read) | Malayalam no; names Hindi, Hinglish, Tamil, Telugu | book a demo | case studies | data residency | none | 1 |
| arrowhead.ai (4) | AI Voice Agent in India for Sales & Support / Arrowhead AI · The Best Voice AI. Built to Outperform Humans. | 835 | none | Malayalam yes; claims 10+ languages | talk to the bot | case studies, trusted by | SOC 2, call recording | FAQPage, SoftwareApplication, Service, Review | 7 |
| sarvam.ai/products/voice-agents (5) | Build Voice Agents in Minutes / Sarvam · Voice agents that sound human and deliver results | 936 | none | Malayalam yes; names Malayalam, Hindi, Tamil, Telugu | hear our | trusted by | ISO 27001, SOC 2 | FAQPage, SoftwareApplication | 5 |
| vomyra.com (7) | Vomyra - AI Voice Agents with Indian Phone Numbers / No-Code Platform · Your Complete AI Voice Team, Live in Minutes and Calling in Your V | 2,563 | ₹599 to ₹79,999 (plans) | Malayalam no; claims 70+ languages | book a demo, demo call | trusted by | TRAI, call recording | FAQPage, SoftwareApplication, Offer, AggregateOffer, VideoObject | 12 |
| kriraai.com/services/ai-voice-agent-company (9) | Top AI Voice Agent Company in India / KriraAI · AI Voice Agent Development Services | 2,623 | none | Malayalam no; names Hindi | hear a | case studies, case study | TRAI, DPDP, DND/NCPR, GDPR, HIPAA, SOC 2, PCI | FAQPage, Product, Service, LocalBusiness, ProfessionalService | 17 |

**Reading:** Indian platforms (Bolna, Arrowhead, Sarvam, Vomyra) and four lists hold page 1. KriraAI's service page (#9) is the one agency: 2,623 words, TRAI, DPDP and DND lines, 17 question headings and LocalBusiness schema, but no prices. Depth plus compliance can get an agency onto this page, at the bottom.

### 8. "ai voice agent kerala"

- **Intent:** Mixed: national products' Malayalam and Kerala pages, a few build offers. Keyword Planner: not measured (exact phrase not in round 1 or 2); no completions for 'ai voice agent kerala' or 'ai calling agent kerala' in Google's suggest. Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 edesy.in/ai-voice-assistant/languages/malayalam [product, IN]; 2 botify.in/ai-voice-agent/malayalam/ [product, IN]; 3 edesy.in/ai-voice-agent/states/kerala [product, IN]; 4 rootle.ai/voice-ai-in-malayalam/ [product, IN]; 5 thinnest.ai/solutions/malayalam-voice-ai [product, ?]; 6 skillies.ai [product, KL?]; 7 omixo.ai/services/ai-voice-assistant/kerala [service, IN]; 8 ondial.ai/best-ai-voice-agent-kerala [product, IN]; 9 bolchoai.in/resources/malayalam-voice-ai [guide, IN]; 10 rajeshrnair.com/blog/ai-technology/ai-tools/ai-voice-agents-kerala-2026.html [guide, KL?].
- **WebSearch tool (US index):** Autocalls' Malayalam page and eight Edesy pages (state, city, industry), which shows how far Edesy's programmatic set reaches.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| edesy.in/ai-voice-assistant/languages/malayalam (1) | Malayalam Voice Agent / മലയാളം AI Calling Agent / Kerala / Free Demo / $0.04/m · Malayalam AI Voice Assistant | 1,686 | ₹4 to ₹6 a minute; ₹1,499 a month | Malayalam yes (Malayalam script on page); claims 50+ languages | book a demo, demo call | trusted by | none | FAQPage, SoftwareApplication, Service, Offer | 0 |
| botify.in/ai-voice-agent/malayalam/ (2) | Malayalam AI Voice Agent - AI Calling in Malayalam · Malayalam AI Voice Agent for Kerala Businesses | 1,102 | ₹5 a minute all-inclusive; ₹500 and ₹6,999 a month | Malayalam yes (Malayalam script on page); names Malayalam, Hindi, Tamil, Telugu | get a demo, hear it | none | DLT, GDPR | FAQPage, Service, LocalBusiness, Offer, AggregateRating | 5 |
| edesy.in/ai-voice-agent/states/kerala (3) | AI Voice Agent Kerala 2026 / Malayalam & English / ₹4/min / edesy.in · AI Voice Agent for Kerala | 1,798 | ₹1.5 to ₹6 a minute; ₹1,499 a month | Malayalam yes; claims 3 Languages | book a demo, demo call | success stories | TRAI, data residency | FAQPage, Product, SoftwareApplication, Service, Offer | 5 |
| rootle.ai/voice-ai-in-malayalam/ (4) | Voice AI in Malayalam (മലയാളം) / Voice AI Platform in Malayalam · Voice AI in Malayalam Your Kerala Customers Finally Feel Heard | 1,764 | none | Malayalam yes (Malayalam script on page); claims 22+ Indian languages | book a demo, demo call | case studies, case study | TRAI, DPDP | Service | 0 |
| skillies.ai (6) | Skillies / Malayalam Voice AI & After-Sales Automation · നമ്മുടെ ഭാഷ. നമ്മുടെ ശബ്ദം. | 1,010 | setup from ₹50,000; about ₹6,999 a month (indicative) | Malayalam yes (Malayalam script on page); names Malayalam | hear it | our clients | none | Service | 0 |
| omixo.ai/services/ai-voice-assistant/kerala (7) | Custom AI Voice Assistant in Kerala - Omixo AI · 24×7 AI, Hindi + English · Custom AI Voice Assistant in Kerala | 705 | none | Malayalam yes; claims 11 languages | live demo | none | none | FAQPage, SoftwareApplication, Service, ProfessionalService, Offer | 0 |
| ondial.ai/best-ai-voice-agent-kerala (8) | Best AI Voice Agent in Kerala / OnDial · With OnDial AI Voice Agents | 1,082 | none | Malayalam yes; names Malayalam, Hindi | free demo, free trial | case studies | none | FAQPage, SoftwareApplication, LocalBusiness, AggregateOffer, AggregateRating | 10 |

**Reading:** No Kerala builder with verified proof is on page 1.

- **What holds it:** national vendors' language and state pages (Edesy twice, Botify, Rootle, ThinnestAI, OnDial's 'best ai voice agent kerala', Omixo's Kerala page from a Lucknow firm), Bolcho's resource page, Skillies (a Malayalam-first site whose base I couldn't verify) and one Kerala guide.
- **What they offer:** prices of ₹1.5 to ₹6 a minute; Malayalam script on Edesy, Botify, Rootle and Skillies; demo calls.
- **The weak spots:** none names a Kerala client. Skillies labels its workflows illustrative. Edesy plays sample calls from Google Drive, among them a Malayalam "Education Institute Admission" agent, without saying whose deployment it is. That is Xale's own field.
- **Our opening:** a page section with Xale AI's real Malayalam screens, a short recording, prices and the TRAI and DPDP line would be the only real proof here.

### 9. "ai agent development company in kerala"

- **Intent:** Service: hire a builder. Keyword Planner: not measured (exact phrase not in round 1 or 2); 'ai agent development' is 100 to 1K in India (round 1); 'ai development company' is 100 to 1K in Kerala. Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 kriraai.com/best-ai-agent-development-company-kerala [service, IN]; 2 dharmsy.com/kerala/ai-agents [service, IN]; 3 f6s.com/companies/artificial-intelligence/india/kerala/no [directory]; 4 kriraai.com/best-ai-development-company-kerala [service, IN]; 5 intertoons.com/agent-first-ai-development-services-kerala [service, KL]; 6 softusinfotech.com/best-ai-agent-development-company-kerala [service, IN]; 7 digitalnisar.in/ai-agent-expert-kerala/ [service, KL?]; 8 loopgentechnologies.in [service, KL]; 9 dharmsy.com/services/ai-agents/kochi [service, IN]; 10 techbehemoths.com/companies/artificial-intelligence/kerala [directory].
- **WebSearch tool (US index):** GoodFirms profiles (Progbiz, Design Pods), Decipher's Kochi page, Innovative AI's Kerala pages, Zartek's list, G2 and LinkedIn. The tool's summary says Progbiz's GoodFirms profile claims Malayalam and English voice agents live with Kerala healthcare and retail businesses; I did not read that page.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| kriraai.com/best-ai-agent-development-company-kerala (1) | Best AI Agent Development Company in Kerala / KriraAI · KriraAI AI Agent Development Company In Kerala | 1,272 | none | Malayalam no; names Hindi | none | case studies, trusted by | none | FAQPage, Product, Service, ProfessionalService, Offer | 7 |
| dharmsy.com/kerala/ai-agents (2) | AI Agents Company in Kerala / Dharmsy · AI Agents & Automation Kerala: Automate What Slows You Down | 2,746 | none | Malayalam no | hear it | case studies | none | FAQPage, Service, LocalBusiness, ProfessionalService, Offer | 1 |
| intertoons.com/agent-first-ai-development-services-kerala (5) | Agent First AI Development Services Kochi Kerala / Intelligent AI Agent Soluti · Agent AI Development In Kochi, Kerala | 775 | none | Malayalam no | none | none | none | LocalBusiness | 0 |
| softusinfotech.com/best-ai-agent-development-company-kerala (6) | AI Agent Development & Workflow Automation · SoftUs Infotech · AI Agent Development & Workflow Automation | 850 | none | Malayalam no | live demo | trusted by | consent | FAQPage, Service, Offer | 4 |
| loopgentechnologies.in (8) | LoopGen Technologies / AI Development Company in Kerala · (no H1) | 772 | none | Malayalam no | none | none | none | Service, LocalBusiness, Offer | 0 |

**Reading:** Agency pages, not lists. KriraAI holds #1 and #4 with Kerala pages from a firm whose footer lists Ahmedabad, Surat and Vadodara. Dharmsy has two programmatic pages, SoftUs (Surat) has one. Only Intertoons (Kochi), LoopGen (Kakkanad) and Digital Nisar (unverified) are Kerala-based. None prints a price or mentions TRAI or DPDP, and none shows Malayalam. Google's nearby read ('ai development company in kerala', 14:26) is different: DesignRush, Globify, F6S, Drema, Acube, Dotcod, TopDevelopers, Codoai and Fixnhour, mostly real Kerala firms and directories. Winnable on both engines for a real Calicut builder with product proof.

### 10. "ai agent development company india"

- **Intent:** Service, answered by lists. Keyword Planner: not measured (exact phrase not in round 1 or 2); Google suggests 'ai agent development company in india'. Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 q3tech.com/blogs/ai-agent-development-companies-india/ [list, IN]; 2 esparkinfo.com/generative-ai/ai-agent/top-companies/india [list, IN]; 3 ouranostech.com/blogs/top-ai-agent-development-companies-in-india [list, ?]; 4 invoidea.com/ai-agent-development-company [service, IN]; 5 techtalkstoday.com/top-companies/ai-agent-development-companies-in-india [list, ?]; 6 softlabsgroup.com/blogs/custom-ai-agent-development-companies-in-india/ [guide, IN]; 7 linkedin.com/pulse/top-10-ai-development-companies-india-list-from-expert-aditi-goenka-nndyc/ [list, ?]; 8 ampcome.com/post/ai-agent-development-company-india [guide, IN]; 9 agenticindia.in/blog/top-agentic-ai-companies-in-india/ [list, IN]; 10 f6s.com/companies/ai-agent/india/co [directory].
- **WebSearch tool (US index):** Lists and forum spam (a Project WET node, Debut Infotech, Ampcome, Good Men Project, AppSquadz, four app-elearn forum posts promoting Vegavid).
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| invoidea.com/ai-agent-development-company (4) | Hire AI Agent Development Company / Custom AI Agents · AI Agent Development Company in India | 3,726 | USD figures $10 to $100 (unit not read) | Malayalam no | none | success stories | none | Service, ProfessionalService, Offer, AggregateRating | 6 |
| ampcome.com/post/ai-agent-development-company-india (8) | AI Agent Development Company in India / 30+ Enterprise Deployments, 7 Industri · India's Most Production-Proven AI Agent Development Company - 30+  | 4,996 | none clear | Malayalam no; names Hindi | book a demo, talk to our ai | case studies | data residency | LocalBusiness, AggregateRating | 8 |

**Reading:** Lists (Q3Tech, eSparkInfo, Ouranos, TechTalksToday, LinkedIn, AgenticIndia) and F6S surround two long firm pages: Invoidea (Noida, 3,726 words) and Ampcome (Bengaluru, 4,996 words, 'India's Most Production-Proven AI Agent Development Company, 30+ Enterprise Deployments'). Getting into the lists is the only route; not a 3 to 6 month target.

### 11. "ai agent development company dubai"

- **Intent:** Service: Dubai builders, lists and Indian firms' Dubai pages. Keyword Planner: not measured (exact phrase not in round 1 or 2); Google suggests 'ai agent development company in dubai'; 'ai development company in dubai' is 100 to 1K in India (round 1, bid Rs 998). Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 appinventiv.com/ae/ai-agent-development-services-in-dubai/ [service, IN]; 2 aideveloper.ae [service, GCC]; 3 lumay.ai/blogs/best-ai-agent-development-companies-uae [list, ?]; 4 dharmsy.com/dubai/ai-agents [service, IN]; 5 topdevelopers.co/directory/ai-agent-development-companies-in-uae [directory]; 6 aijourn.com/10-best-ai-development-companies-in-dubai-uae-in-2026/ [media]; 7 sparkouttech.com/ai-agent-development-company-in-uae/ [service, IN]; 8 topsoftwarecompanies.co/united-arab-emirates/ai-agent-development/agencies/dubai [directory]; 9 linkedin.com/pulse/top-10-agentic-ai-development-companies-dubai-uae-2025-sumit-sharma-34g5c [list, ?]; 10 ontiktechnology.com/blog/ai-agent-development-company [list, ?].
- **WebSearch tool (US index):** Lists and profiles (Pooya Golchian, SoluLab, GoodFirms, StaticMania, Codementor, a nabble list, DBB, Versich, 75way).
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| appinventiv.com/ae/ai-agent-development-services-in-dubai/ (1) | AI Agent Development Services in Dubai · AI Agent Development Services in Dubai | 6,721 | AED 90,000 to 450,000 (enterprise) | Malayalam no; names Arabic | none | case study, our clients | data residency, UAE PDPL/TDRA | none | 7 |
| aideveloper.ae (2) | AI Development Company Dubai UAE / AI Agents & AI Automation Agency · Empowering UAE Businesses with | 1,091 | none | Malayalam no | none | trusted by | none | none | 1 |
| dharmsy.com/dubai/ai-agents (4) | AI Agents Development Company in Dubai / Dharmsy · AI Agents & Automation Dubai: Automate What Slows You Down | 2,740 | none | Malayalam no | none | case studies, our clients | none | FAQPage, Service, LocalBusiness, ProfessionalService, Offer | 2 |
| sparkouttech.com/ai-agent-development-company-in-uae/ (7) | Leading AI Agent Development Company in UAE · Leading Enterprise AI Agent Development Company in UAE | 3,586 | none clear | Malayalam no | none | our clients | none | none | 3 |

**Reading:** Indian firms rank with Dubai pages: Appinventiv #1 (Noida; 6,721 words; AED 90,000 to 450,000; PDPL), Dharmsy (programmatic) and SparkoutTech. AIDeveloper.ae is the one UAE firm. The plan's geo gate (three UAE projects with verified places) and D42 (.ae) keep this off marketlube.in for now.

### 12. "whatsapp ai agent"

- **Intent:** Platform and product: Meta's own agent first. Keyword Planner: India 100-1K, Kerala 10-100, UAE 10-100 (round 2; bid Rs 135, UAE Rs 767). Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 whatsappbusiness.com/products/business-app-ai-agent/ [Meta, global]; 2 botpenguin.com/blogs/whatsapp-ai-agents [list, IN]; 3 yourgpt.ai/blog/general/how-to-build-a-whatsapp-ai-agent [guide, ?]; 4 m.aisensy.com/blog/best-whatsapp-ai-agent-platforms/ [list, IN]; 5 business.facebook.com/business/m/ai/whatsapp/ [Meta, global]; 6 whatsappbusiness.com/ai-subscribe/ [Meta, global]; 7 whatsapp.com/meta-ai/ [Meta, global]; 8 respond.io/blog/whatsapp-ai-agent [guide, global]; 9 aisensy.com/features/whatsapp-ai-agents [product, IN]; 10 jotform.com/ai/chatbot/whatsapp/ [product, global].
- **WebSearch tool (US index):** Eloquent, YCloud (five language versions), ClickUp, AiSensy and Ampere.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| whatsappbusiness.com/products/business-app-ai-agent/ (1) | Meta Business Agent on WhatsApp / WhatsApp for Business · Grow your business with an AI agent that responds like you on What | 1,381 | none | Malayalam no | none | success stories | none | none | 0 |
| aisensy.com/features/whatsapp-ai-agents (9) | Build Smart WhatsApp AI Agents · Build Smart WhatsApp AI Agents with AiSensy | 2,391 | ₹1,350 (plan not verified) | Malayalam no; names Hindi | book a demo | case studies | none | none | 2 |

**Reading:** Meta's own 'Business Agent on WhatsApp' pages hold #1, #5, #6 and #7; SaaS lists and guides (BotPenguin, AiSensy, YourGPT, respond.io) fill the rest. Many searchers want Meta's own agent or a tool. The N37 FAQ on the AI page is the right size; page 1 isn't realistic.

### 13. "whatsapp ai chatbot development"

- **Intent:** How-to and DIY, a few service pages. Keyword Planner: not measured (exact phrase not in round 1 or 2); 'whatsapp ai chatbot' is 1K to 10K in India (round 1); 'whatsapp chatbot development company' has no data. Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 creolestudios.com/build-ai-whatsapp-chatbot-step-by-step/ [guide, IN]; 2 hyperleap.ai/blog/how-to-build-whatsapp-chatbot [guide, ?]; 3 edesy.in/services/ai-agent-development/whatsapp-chatbot [service, IN]; 4 blog.fastbots.ai/how-to-build-a-whatsapp-chatbot-the-complete-step-by-step-guide-for-2026/ [guide, ?]; 5 github.com/topics/whatsapp-chatbot [code, global]; 6 github.com/bibinprathap/whatsapp-chatbot [code, global]; 7 robylon.ai/blog/whatsapp-chatbot-business-complete-guide-2026 [guide, ?]; 8 jotform.com/ai/chatbot/whatsapp/ [product, global]; 9 blog.com.bot/whatsapp-ai-chatbot-guide/ [guide, ?]; 10 chatbotgen.com [product, ?].
- **WebSearch tool (US index):** Contra and three Fiverr gigs, how-to guides, and Zignuts' and Brihaspati Tech's service pages ($2,000 to $5,000 typical).
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| edesy.in/services/ai-agent-development/whatsapp-chatbot (3) | Custom WhatsApp AI Chatbot Development 2026 / edesy.in · Custom WhatsApp AI Chatbot Development | 1,464 | ₹50,000 starter; ₹2,00,000 professional; ₹2,000 an hour | Malayalam no; names Hindi, Hinglish | book a demo, try free | our clients | data residency | FAQPage, SoftwareApplication, Service, Offer | 9 |
| zignuts.com/llm-genai-services/ai-chatbot-development/whatsapp-ai-chatbot-development (WebSearch) | WhatsApp AI Chatbot Development Services for Business · WhatsApp AI Chatbot Development | 1,784 | none | Malayalam no | none | case studies, our clients | none | none | 0 |
| brihaspatitech.com/ai/whatsapp-ai-chatbot/ (WebSearch) | WhatsApp AI Chatbot for Business / Build AI Bots for WhatsApp · WhatsApp AI chatbots built around your business | 2,634 | $2,000 to $5,000 (typical build) | Malayalam no | none | case studies, our clients | none | FAQPage, Product, LocalBusiness, AggregateRating, Review | 11 |

**Reading:** Mostly guides to building one yourself (Creole, Hyperleap, Fastbots, Robylon) plus two GitHub pages. Edesy's service page prices the work at ₹50,000 starter and ₹2,00,000 professional, the same as our planned 'from ₹50,000'. The live C3 post (`whatsapp-ai-chatbot-business`) covers the business angle; not a separate target.

### 14. "malayalam ai chatbot"

- **Intent:** Consumer: chat with an AI in Malayalam. Keyword Planner: India 100-1K, Kerala 100-1K, UAE 10-100 (round 2; bid Rs 29). Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 malayalam.ai [consumer tool, ?]; 2 yeschat.ai/gpts-2OToXZKiTE-Malayalam-GPT [consumer tool, global]; 3 malayalam.ai/about [consumer tool, ?]; 4 engane.ai [consumer tool, KL?]; 5 askbharat.ai/in/malayalam-ai-chatbot [consumer tool, IN]; 6 theresanaiforthat.com/gpt/malayalam-gpt/ [directory]; 7 rvr.chat/malayalam-ai-chat [consumer tool, ?]; 8 gemini.google.com [consumer tool, ?]; 9 femma.ai/ai-chat/malayalam [consumer tool, ?]; 10 edesy.in/ai-chatbot/languages/malayalam [product, IN].
- **WebSearch tool (US index):** Academic papers (ICFOSS's COVID-19 bot on the ACL Anthology), Onmanorama on Zenturiotech's Maveli.ai (Thiruvananthapuram) and unrelated Malaysian news.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| engane.ai (4) | Engane.AI - Malayalam AI Chat & Voice Assistant / മലയാളം AI · An AI assistant that actually speaks Malayalam | 1,643 | ₹400 a month; ₹100 report (consumer) | Malayalam yes (Malayalam script on page); names Malayalam, Manglish | hear a, hear it | none | none | Offer | 0 |
| edesy.in/ai-chatbot/languages/malayalam (10) | Malayalam AI Chatbot / AI Chat Assistant for Malayalam Language / edesy.in · Malayalam AI Chatbot | 965 | ₹2,400 and ₹8,000 a month | Malayalam yes (Malayalam script on page); claims 100+ Languages | book a demo, free trial | none | none | FAQPage, SoftwareApplication, Service, Offer, AggregateRating | 8 |

**Reading:** Consumer chat apps fill page 1: Malayalam.Ai ('Talk to ChatGPT in Malayalam'), YesChat's Malayalam GPT, Engane.AI (a Malayalam assistant on Sarvam AI's public APIs, ₹400 a month), AskBharat, RVR, Gemini and Femma. Edesy's chatbot language page (₹2,400 a month) is the only business page. Demand is real (100 to 1K in Kerala) but wants a free chat app. A post showing a Malayalam AI chatbot that answers on business data (Xale AI's screens) could rank among these thin pages, but it would bring readers, not buyers. A post only, if the weekly budget allows.

### 15. "malayalam voice bot"

- **Intent:** Consumer tools (text to speech), two voice-agent pages. Keyword Planner: India no data, Kerala no data, UAE no data (round 2). Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 edesy.in/ai-voice-assistant/global/languages/malayalam [product, IN]; 2 edesy.in/ai-voice-assistant/voice-generator/malayalam [consumer tool, IN]; 3 voicelime.com/malayalam-voice-generator [consumer tool, ?]; 4 fliki.ai/voices/malayalam [consumer tool, global]; 5 musely.ai/tools/malayalam-text-to-speech [consumer tool, ?]; 6 cartesia.ai/languages/malayalam [product, global]; 7 rumik.ai/text-to-speech/malayalam [consumer tool, ?]; 8 voicemaker.in/text-to-speech/malayalam [consumer tool, IN]; 9 bolchoai.in/resources/malayalam-voice-ai [guide, IN]; 10 narakeet.com/languages/malayalam-text-to-voice/ [consumer tool, global].
- **WebSearch tool (US index):** Edesy (seven pages), Aisha's text to speech and a robotics forum.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| edesy.in/ai-voice-assistant/global/languages/malayalam (1) | AI Voice Assistant for Malayalam / മലയാളം Voice Bot - Edesy / edesy.in · Malayalam AI Voice Assistant | 1,703 | ₹4 to ₹6 a minute; ₹1,499 a month | Malayalam yes (Malayalam script on page); claims 8+ Indian languages | book a demo, demo call | trusted by | SOC 2 | FAQPage, SoftwareApplication, Service, Offer | 2 |
| bolchoai.in/resources/malayalam-voice-ai (9) | Malayalam Voice AI - Natural Malayalam Phone Agents / Bolcho · Malayalam Voice AI | 486 | ₹1.80 (a minute, assumed) | Malayalam yes (Malayalam script on page); names Malayalam, Hindi, Hinglish, Tamil | hear a, live demo | none | TRAI, DND/NCPR | FAQPage, Article | 0 |

**Reading:** Text-to-speech generators (Voicelime, Fliki, Musely, Cartesia, Rumik, Voicemaker, Narakeet) hold page 1, plus Edesy's voice assistant page and Bolcho's resource page. The phrase has no data; cover it in the Malayalam voice section's wording, not as a target.

### 16. "ai chatbot development company in kerala"

- **Intent:** Service: hire a builder. Keyword Planner: not measured (exact phrase not in round 1 or 2); 'ai chatbot development in kerala' has no data (round 1); 'ai chatbot development' is 100 to 1K in India. Bing (cc=IN): served a degraded generic page (AI chat sites), not used.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 techbehemoths.com/companies/chatbots/kerala [directory]; 2 enovexa.com/aichatbots.html [service, KL?]; 3 sortlist.com/s/chatbot-development/kerala-kl-in [directory]; 4 i-bnb.com/services/ai-chatbot-development [service, KL]; 5 softusinfotech.com/ai-chatbot-development-company-kerala [service, IN]; 6 intertoons.com/ai-chatbots [service, KL]; 7 goddigitalmarketing.com/services/software-development-services/kerala/kochi/ai-chatbot-development/ [service, IN]; 8 sortlist.com/s/bot-development/kerala-kl-in [directory]; 9 innovativeais.com/best-chatbot-development-company-kerala/ [service, IN]; 10 loopgentechnologies.in [service, KL].
- **WebSearch tool (US index):** Onmanorama (Maveli.ai), Zartek (Kochi) at #2, a Kerala Startup Mission listing, Zartek's list, Decipher and four Innovative AI city pages.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| enovexa.com/aichatbots.html (2) | AI Chatbot Development Company Kerala / Serving India & Worldwide / Enovexa · (no H1) | 676 | budget brackets in a form only | Malayalam no | none | none | PCI | none | 0 |
| i-bnb.com/services/ai-chatbot-development (4) | AI Chatbot & LLM Development Company in Kerala / i-BnB · AI Chatbot & LLM Development Company in Kerala | 819 | none | Malayalam no | none | case study | none | FAQPage, Service | 5 |
| softusinfotech.com/ai-chatbot-development-company-kerala (5) | AI Chatbot Development Company · SoftUs Infotech · AI Chatbot Development Company | 785 | none | Malayalam no | live demo | trusted by | none | FAQPage, Service, Offer | 4 |
| intertoons.com/ai-chatbots (6) | AI Chatbot Development Company Kochi Kerala / Custom RAG Solutions · AI Chatbots In Kochi, Kerala | 755 | none | Malayalam no | none | none | none | LocalBusiness | 0 |
| zartek.in/services/ai-chatbot/ (WebSearch) | AI Chatbot Development Company in India / Zartek India · AI Chatbot Development Company in India | 1,536 | none | Malayalam no | none | testimonial | none | FAQPage | 1 |
| decipherconsultancy.in/ai-development-company-kochi.html (WebSearch) | AI Development Company in Kochi / Decipher Consultancy · AI development company for Kochi banking, tourism, spice exports a | 2,924 | discovery Rs 75,000+; build Rs 6 lakh+; managed Rs 60,000+ a month | Malayalam yes; claims 8 Languages | none | case studies | TRAI, DPDP, DLT, GDPR, ISO 27001, ISO 9001, SOC 2, PCI, data residency, consent | FAQPage, Service, LocalBusiness, Offer | 9 |

**Reading:** Agency pages and three directories (TechBehemoths, Sortlist twice). The Kerala firms are Enovexa (unverified; budget brackets only), i-BnB (Calicut; a 'Corporate Legal and Advisory AI Knowledge Engine' case study), Intertoons (Kochi) and LoopGen (Kakkanad). SoftUs (Surat), GoD Digital's programmatic Kochi page and Innovative AI (Delhi NCR) fill the rest. In the WebSearch index, Zartek (Kochi; 'India's leading AI Chatbot development company') and Decipher (Haryana; 2,924 words, 11 DPDP mentions, Malayalam named 17 times, a discovery sprint from Rs 75,000 and builds from Rs 6 lakh) are the strongest pages. None shows a Malayalam screen. Winnable.

### 17. "ai chatbot development company in calicut"

- **Intent:** Service: a local builder. Keyword Planner: not measured (exact phrase not in round 1 or 2). Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 logiolegion.com/blogs/ai-development-company-calicut-kozhikode-kerala [service, KL]; 2 acubeinnovations.com/service-areas/software-company-in-kerala/ai-chatbot-development-in-kozhikode/ [service, KL]; 3 mac25ai.com [service, KL]; 4 pravysoft.org/ai-chatbot-development.php [service, KL?]; 5 dharmsy.com/services/ai-chatbots/kozhikode [service, IN]; 6 wexorai.com [service, KL]; 7 f6s.com/companies/artificial-intelligence/india/kerala/calicut/co [directory]; 8 digitalnisar.in/ai-expert-calicut/ [service, KL?]; 9 justdial.com/Kozhikode/Artificial-Intelligence-Chatbot-Services-in-Calicut-Beach/nct-16176432 [directory, IN]; 10 topappdevelopmentcompanies.com/in/directory/ai-developers/chatgpt/calicut [directory, ?].
- **WebSearch tool (US index):** Directories and lists (GoodFirms' WexorAI profile, TechBehemoths, Upwork, StackShare twice, ensun, Kodexo, Xceltec, Zartek's list).
- **xale.in / marketlube.in:** not in the top 10 on Bing or DuckDuckGo, though `/services/ai-automation` is titled 'AI Automation Company in Calicut, Kerala'.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| logiolegion.com/blogs/ai-development-company-calicut-kozhikode-kerala (1) | AI Development Company in Calicut / ML, Chatbots & Malayalam NLP · AI Development Company in Calicut - Machine Learning, AI Chatbots, | 2,112 | AI projects ₹60,000 to ₹5 lakh+; WhatsApp chatbot from ₹80,000 | Malayalam yes; names Malayalam, Arabic | none | none | none | none | 2 |
| acubeinnovations.com/service-areas/software-company-in-kerala/ai-chatbot-development-in-kozhikode/ (2) | AI Chatbot Development in Kozhikode (Calicut), Kerala / Acube · AI Chatbot Development in Kozhikode | 1,589 | none | Malayalam yes; names Malayalam | none | case studies, trusted by | none | FAQPage, Service, LocalBusiness | 1 |
| mac25ai.com (3) | MAC25AI - AI Consulting, Development & Training / Calicut, Kerala · Let AI handle the work. Use your intelligence for what truly matte | 517 | none | Malayalam no | listen to | none | none | none | 1 |
| dharmsy.com/services/ai-chatbots/kozhikode (5) | AI Chatbots Company in Kozhikode / Dharmsy · AI Chatbots Company in Kozhikode / Dharmsy | 3,153 | none | Malayalam no; names Hindi | none | case studies, our clients | none | FAQPage, Service, LocalBusiness, ProfessionalService, Offer | 1 |
| wexorai.com (6) | Enterprise AI & Automation Solutions / WexorAI, Calicut · AI-First Automation & Intelligent Systems for Enterprise Growth | 924 | none | Malayalam no | none | our clients, results we | none | Service, Offer | 0 |

**Reading:** The most local page 1 of the 27: six Calicut or Kozhikode firms.

- **#1 Logiolegion:** a service page under /blogs/ (Cyberpark Kozhikode; 2,112 words; 'Malayalam NLP' and 'bilingual Malayalam-English voice bots'; AI projects ₹60,000 to ₹5 lakh+; no FAQ markup).
- **#2 Acube:** a Kozhikode page from a Kochi and Thiruvananthapuram firm, an 'Official ERPNext Partner', using an illustrative hospital example.
- **Also on page 1:** MAC25AI (517 words), PravySoft (blocked us), WexorAI, Dharmsy's programmatic page, Digital Nisar and three directories.
- **What's missing everywhere:** no TRAI, DPDP or consent lines and no real Malayalam screens.
- **Verdict:** the most winnable search of the 27 for marketlube.in. It needs one H2 or FAQ with the wording, the real screens, prices and the Business Profile.

### 18. "ai phone answering service india"

- **Intent:** Product, with directories. Keyword Planner: India 10-100*, Kerala 10-100*, UAE 10-100* (*'ai phone answering service' (no 'india'), round 2; bid Rs 1,019). Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 livehelpindia.com/ai-phone-answering-service.html [service, IN]; 2 caller.digital/blog/ai-answering-service-india-2026 [guide, IN]; 3 telenow.ai [product, IN]; 4 amreetal.in [product, IN]; 5 clutch.co/in/call-centers/answering-services [directory]; 6 aiindia.ai/ai-receptionist-smart-customer-communication/ [guide, ?]; 7 sourceforge.net/software/answering-services/india/ [directory]; 8 oyehello.com [product, IN]; 9 cekura.ai/blogs/ai-answering-service [list, ?]; 10 hello22.ai [product, ?].
- **WebSearch tool (US index):** Medium, NE Now, Ringg, Callin, Caller Digital, SquadStack, Voice AI Space and two CallMissed pages.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| telenow.ai (3) | Telenow - Your AI call center: answers every call, 24/7 · Your call center, run by AI. | 2,342 | ₹3.43 a minute | Malayalam no; claims 30+ languages | book a demo, get a demo | none | TRAI, DPDP, DND/NCPR, GDPR, data residency, consent | FAQPage | 0 |
| amreetal.in (4) | Amreetal AI - 24/7 Human-Grade Voice AI Agents & WhatsApp Automation Platform · Your 24/7 AI Call Center That Sounds 100% Human. Resolve Every Cal | 2,830 | no AI price read (compares with ₹30 to ₹45 a minute for human BPOs) | Malayalam no; claims 10+ Indian Languages | book a demo, free trial | none | TRAI, DPDP, DLT, DND/NCPR, HIPAA, ISO 27001, SOC 2, data residency, consent | SoftwareApplication, Offer | 1 |
| oyehello.com (8) | Oye Hello · AI Voice Agents for India · The AI that answers your business phone in your customer's languag | 2,277 | none | Malayalam no; claims 8+ Indian languages | hear it, test call | none | none | FAQPage, SoftwareApplication, Offer | 22 |

**Reading:** LiveHelpIndia (an outsourcing firm; blocked us) at #1, Caller Digital's guide, Telenow (₹3.43 a minute; TRAI, DPDP, DND), Amreetal (compares itself with ₹30 to ₹45 a minute for human call centres; TRAI 7, DPDP 5, DLT 5) and Oye Hello (22 question headings), plus Clutch and SourceForge. The bare phrase is 10 to 100 a month with a ₹1,019 top bid. Product intent; skip.

### 19. "ai business analytics"

- **Intent:** Informational: enterprise BI and courses. Keyword Planner: India 100-1K, Kerala 10-100, UAE 10-100 (round 2; bid Rs 133). Bing (cc=IN): served a degraded generic page (AI chat sites), not used.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 thoughtspot.com/data-trends/business-analytics/ai-in-business-analytics [guide, global]; 2 pluralsight.com/resources/blog/ai-and-data/15-business-analytics-ai-tools [education, global]; 3 ibm.com/think/insights/ai-powered-business-intelligence-the-future-of-analytics [guide, global]; 4 iiba.org/business-analysis-blogs/ais-impact-on-business-analysis/ [education, global]; 5 iiba.org/iiba-the-corner/business-analysis-for-artificial-intelligence/ [education, global]; 6 businessanalyststoolkit.com/ai-for-business-analysis/ [guide, ?]; 7 databricks.com/blog/business-intelligence-analytics-complete-guide-ai-era [guide, global]; 8 latentview.com/blog/ai-in-business-analytics/ [guide, IN]; 9 uniathena.com/ai-in-business-analytics [education, ?]; 10 numberanalytics.com/blog/ai-in-business-analytics-ultimate-guide [guide, ?].
- **WebSearch tool (US index):** Guides from GPTBots, iPleaders, CN, Adam Fard, Domo, Bryant, Hivo and Basedash.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| thoughtspot.com/data-trends/business-analytics/ai-in-business-analytics (1) | How AI Is Transforming Business Analytics in 2026 · How AI Is Transforming Business Analytics: Benefits, Use Cases & T | 2,631 | none | Malayalam no | free trial, try it free | case studies | none | FAQPage, Article | 5 |

**Reading:** ThoughtSpot, Pluralsight, IBM, two IIBA pages, Databricks, LatentView and course sites: the searcher wants to learn, not buy. No page mentions asking a CRM in Malayalam or speaking to sales and call data. The founder's 'AI analyser for business' angle is real (Xale AI's analytics prompts), but this phrase won't carry it. Unmeasured words like 'ask your CRM data in Malayalam' would need round 3.

### 20. "ai voice agent"

- **Intent:** Product, with lists. Keyword Planner: India 1K-10K, Kerala 10-100, UAE 10-100 (round 1; bid Rs 302, UAE Rs 1,070). Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 vapi.ai [product, global]; 2 lindy.ai/blog/ai-voice-agents [list, global]; 3 brilo.ai/resources/best-ai-voice-agents [list, ?]; 4 sarvam.ai/products/voice-agents [product, IN]; 5 retellai.com [product, global]; 6 bolna.ai [product, IN]; 7 voice.ai/ai-voice-agents/ [product, ?]; 8 cloudtalk.io/blog/best-ai-voice-agents/ [list, global]; 9 squadstack.ai/voicebot/top-ai-agent-companies-in-india [list, IN]; 10 x.ai/voice [product, global].
- **WebSearch tool (US index):** Definitions (Lorikeet, Telnyx, NICE twice, Salesforce, Callin, Loman, Tectonic, VideoSDK).
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| vapi.ai (1) | Vapi - Build Advanced Voice AI Agents · Voice agents for builders | 502 | none | Malayalam no | none | case study | HIPAA, SOC 2 | none | 0 |
| sarvam.ai/products/voice-agents (4) | Build Voice Agents in Minutes / Sarvam · Voice agents that sound human and deliver results | 936 | none | Malayalam yes; names Malayalam, Hindi, Tamil, Telugu | hear our | trusted by | ISO 27001, SOC 2 | FAQPage, SoftwareApplication | 5 |
| retellai.com (5) | AI Voice Agent Platform for Phone Calls / Retell AI · #1 AI Voice Agent Platform for Automating PHONE Calls | 2,653 | $0.07 a minute and up ('$280,000 per month' is a savings figure) | Malayalam no | free trial, live demo | case studies, case study | GDPR, HIPAA, ISO 27001, SOC 2, call recording, data residency, consent | FAQPage, Product, SoftwareApplication, AggregateOffer | 18 |
| bolna.ai (6) | Voice AI Agents for Indian Languages / Bolna AI · Voice AI Built for India | 896 | ₹2.5 (unit not read) | Malayalam no; names Hindi, Hinglish, Tamil, Telugu | book a demo | case studies | data residency | none | 1 |

**Reading:** Vapi, Sarvam, Retell, Bolna, Voice.ai and xAI, plus lists (Lindy, Brilo, CloudTalk, SquadStack). Developer platforms and Indian voice AI firms; not winnable.

### 21. "whatsapp ai chatbot"

- **Intent:** Consumer and product: Meta AI first, tool lists. Keyword Planner: India 1K-10K, Kerala 10-100, UAE 10-100 (round 1; bid Rs 139). Bing (cc=IN): served a degraded generic page (AI chat sites), not used.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 whatsapp.com/meta-ai/ [Meta, global]; 2 kommunicate.io/blog/best-whatsapp-ai-chatbots/ [list, IN]; 3 techpp.com/2025/07/28/best-ai-chatbots-for-whatsapp/ [media, IN]; 4 m.aisensy.com/blog/best-whatsapp-chatbot-platform/ [list, IN]; 5 getgabs.com/ai-whatsapp-chatbot/ [product, ?]; 6 jotform.com/ai/chatbot/whatsapp/ [product, global]; 7 chatimize.com/best-whatsapp-chatbots/ [list, ?]; 8 chatbotgen.com [product, ?]; 9 sendpulse.com/features/chatbot/whatsapp [product, global]; 10 gurusup.com/blog/free-whatsapp-chatbot [guide, ?].
- **WebSearch tool (US index):** Fuzen, Pickaxe twice, G2, TimelinesAI, TechRadar, Social Intents, GrowwStacks, a GitHub mirror and Chakra.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| getgabs.com/ai-whatsapp-chatbot/ (5) | WhatsApp AI Chatbot - Create Free in 2 Minutes · WhatsApp AI Chatbot That Turns Conversations Into Customers | 2,183 | none | Malayalam no | book a demo, free demo | case studies, customers say | GDPR | FAQPage | 6 |
| chatbotgen.com (8) | ChatbotGen - WhatsApp AI agents, in 5 minutes · The AI chatbot your customers can actually reach. | 948 | $0 to $199 a month | Malayalam no; claims 100+ languages | try it free | success story, testimonial | none | SoftwareApplication, AggregateOffer | 0 |

**Reading:** 'Meta AI in WhatsApp' at #1 (consumer), then lists (Kommunicate, AiSensy, Chatimize), TechPP and tools (Getgabs, Jotform, ChatbotGen at $0 to $199 a month, SendPulse). The C3 post owns the business angle; no target.

### 22. "ai calling agent price in india"

- **Intent:** Price research: vendors' cost guides. Keyword Planner: not measured (exact phrase not in round 1 or 2); Google suggests it as the fourth completion of 'ai calling agent'. Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 vyora.ai/ai-calling-agent-price-india [guide, IN]; 2 scalifylabs.com/blog/ai-calling-pricing-india-2026 [guide, IN]; 3 ravan.ai/blog/voice-ai-agent-cost-india-2026 [guide, IN]; 4 9278.io/blog/ai-calling-agent-cost-india [guide, ?]; 5 agentive.co.in/ai-voice-agent [product, IN]; 6 caller.digital/blog/top-10-voice-ai-agents-india-2026 [list, IN]; 7 vyora.ai/blog/ai-voice-agent-cost-india [guide, IN]; 8 mnbresearch.com/ai-voice-agent-pricing-india [guide, ?]; 9 dhiyoailabs.in/blog/ai-calling-agent-price-comparison-india-5min [guide, IN]; 10 scalifylabs.com/services/ai-calling [service, IN].
- **WebSearch tool (US index):** Retell's forum thread on India pricing, Tribune India, eCorpIT (an Indian voice agent development page: '₹2 to ₹12 a minute plus 7 fees nobody quotes'), Caller Digital, Capterra, Edesy's pricing post, Oriserve and two CallMissed posts.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| vyora.ai/ai-calling-agent-price-india (1) | AI Calling Agent Price in India 2026 - Full Cost Breakdown · AI Calling Agent Price in India: What It Actually Costs in 2026 | 1,576 | ₹4 to ₹7 a minute; ₹799 and ₹3,449 a month | Malayalam no | hear it | none | TRAI, DND/NCPR | FAQPage, Article | 0 |
| scalifylabs.com/blog/ai-calling-pricing-india-2026 (2) | AI Calling Agent Pricing India 2026 - ₹0.40/min, Setup Cost & ROI Calculator / · AI Calling Agent Pricing in India 2026 - Per Minute Rates, Setup C | 1,907 | ₹0.40 a minute and up; plans from ₹15,000 a month | Malayalam no; names Hindi, Tamil, Telugu, Kannada | none | case studies | TRAI, DLT, call recording | LocalBusiness, ProfessionalService, AggregateRating, BlogPosting | 2 |
| ravan.ai/blog/voice-ai-agent-cost-india-2026 (3) | Voice AI Agent Cost in India 2026: Per-Minute & Monthly Pricing / Agni by Rava · How Much Does a Voice AI Agent Cost in India in 2026? | 1,976 | ₹2 to ₹12 a minute all-in; platform from ₹2,999 a month | Malayalam no; claims 30+ Indian languages | book a demo, call our ai | case studies | TRAI, DPDP, DND/NCPR, GDPR, HIPAA, SOC 2, call recording, consent | FAQPage, Article | 4 |
| agentive.co.in/ai-voice-agent (5) | AI Voice Agent for India / Agentive · Meet your next-generation AI call center . | 2,008 | ₹999 to ₹4,999 (plans) | Malayalam no; names Hindi, Hinglish, Tamil, Telugu | book a demo | testimonial, trusted by | none | FAQPage, Service | 10 |
| scalifylabs.com/services/ai-calling (10) | AI Calling Agent India / Price, Setup & Demos / Scalify Labs / Scalify Labs · We Build AI Employees That Work 24×7 For Your Business | 2,699 | Starter ₹15,000 a month; telephony from ₹3 a minute | Malayalam no; claims 10+ Indian languages | demo call, listen to | case studies, trusted by | TRAI, DND/NCPR, call recording | FAQPage, Service, LocalBusiness, ProfessionalService, Offer | 2 |

**Reading:** Seven vendors' cost guides (Vyora twice, Scalify Labs, Ravan, 9278, MNB Research, Dhiyo AI Labs) plus Agentive's product page and Scalify Labs' service page (#10: Starter ₹15,000 a month, telephony from ₹3 a minute). All quote per-minute or monthly rates (₹0.40 to ₹12 a minute; platforms from ₹799 to ₹15,000 a month), and most cite TRAI. None prices a custom build against those plans with a builder's own list. IT17 with a 'build or subscribe' angle, our prices and dated vendor rates is a real gap, though a crowded page.

### 23. "ai telecaller india"

- **Intent:** Product: Indian AI telecalling software. Keyword Planner: not measured (exact phrase not in round 1 or 2); Google suggests it for 'ai telecaller'. Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 artintele.ai [product, IN]; 2 voicense.in [product, IN]; 3 caller.digital/ai-caller-india [product, IN]; 4 vyora.ai [product, IN]; 5 resonera.ai/ai-telecaller [product, IN]; 6 nextgeninventive.com [product, IN]; 7 callagent.lazyrabbit.in [product, IN]; 8 vyora.ai/ai-calling-agent-price-india [guide, IN]; 9 digibrood.in/ai-calling-agent/ [service, IN]; 10 frejun.com/best-automated-calling-systems-india/ [list, IN].
- **WebSearch tool (US index):** Oriserve, two Caller Digital posts, Ringg, SquadStack, SourceForge, Superbot and a podcast.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| artintele.ai (1) | AI Telecaller & Voice Agent for India / ArtIntele.ai · Automate Your Business with AI | 1,207 | none | Malayalam yes; claims 20+ Languages | none | none | none | FAQPage, Service, ProfessionalService, Offer | 1 |
| caller.digital/ai-caller-india (3) | AI Telecaller India: Hindi Calling Software / Caller Digital · AI Caller India | 4,089 | from ₹8 per call | Malayalam yes; claims 13 Languages | book a demo, free demo | customer say | TRAI, DPDP, DLT, DND/NCPR, ISO 27001, data residency, consent | FAQPage, Service, Offer | 1 |
| vyora.ai (4) | Vyora AI - AI Calling Agent for India / No Code · AI calling agent for India - Most businesses run on manual We're h | 1,389 | ₹799 and ₹3,449 a month (credits) | Malayalam no; claims 8 Indian Languages | none | customers say | TRAI, DND/NCPR | FAQPage, SoftwareApplication, Offer, VideoObject | 6 |
| digibrood.in/ai-calling-agent/ (9) | AI Calling Agent India / 100 Calls/Hour from ₹0.50/Call / DigiBrood · Replace Telecallers With AI Voice Agent That Calls 100 Leads Per H | 3,230 | from ₹0.50 a call; ₹18K and ₹35K (plans) | Malayalam no; names Hindi, Hinglish, Tamil, Telugu | none | client stories, our clients | none | FAQPage, Product, AggregateOffer, AggregateRating, Article | 14 |

**Reading:** Eight Indian products, DigiBrood's agency page (#9; from ₹0.50 a call) and FreJun's list. Caller Digital's page is the strongest: 4,089 words, from ₹8 per call, 13 languages including Malayalam, and TRAI 8, DPDP 11, DLT 7 and DND 8 mentions. xale.in's search, as in 'ai telecaller'.

### 24. "malayalam ai voice agent"

- **Intent:** Product: language pages and text to speech. Keyword Planner: not measured (exact phrase not in round 1 or 2); a Google suggestion for 'ai voice agent malayalam'. Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 rootle.ai/voice-ai-in-malayalam/ [product, IN]; 2 edesy.in/ai-voice-assistant/languages/malayalam [product, IN]; 3 bolchoai.in/resources/malayalam-voice-ai [guide, IN]; 4 svaracall.com/languages/malayalam [product, IN]; 5 callintel.io/voice-languages/malayalam [product, IN]; 6 rumik.ai/text-to-speech/malayalam [consumer tool, ?]; 7 soniox.com/platform/malayalam [product, global]; 8 edesy.in/ai-voice-assistant/global/languages/malayalam [product, IN]; 9 fliki.ai/voices/malayalam [consumer tool, global]; 10 elevenlabs.io/text-to-speech/malayalam [consumer tool, global].
- **WebSearch tool (US index):** Retell's community thread on Malayalam support, Soniox, Autocalls, Smallest.ai's text to speech and five Edesy pages.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| rootle.ai/voice-ai-in-malayalam/ (1) | Voice AI in Malayalam (മലയാളം) / Voice AI Platform in Malayalam · Voice AI in Malayalam Your Kerala Customers Finally Feel Heard | 1,764 | none | Malayalam yes (Malayalam script on page); claims 22+ Indian languages | book a demo, demo call | case studies, case study | TRAI, DPDP | Service | 0 |
| edesy.in/ai-voice-assistant/languages/malayalam (2) | Malayalam Voice Agent / മലയാളം AI Calling Agent / Kerala / Free Demo / $0.04/m · Malayalam AI Voice Assistant | 1,686 | ₹4 to ₹6 a minute; ₹1,499 a month | Malayalam yes (Malayalam script on page); claims 50+ languages | book a demo, demo call | trusted by | none | FAQPage, SoftwareApplication, Service, Offer | 0 |
| bolchoai.in/resources/malayalam-voice-ai (3) | Malayalam Voice AI - Natural Malayalam Phone Agents / Bolcho · Malayalam Voice AI | 486 | ₹1.80 (a minute, assumed) | Malayalam yes (Malayalam script on page); names Malayalam, Hindi, Hinglish, Tamil | hear a, live demo | none | TRAI, DND/NCPR | FAQPage, Article | 0 |
| svaracall.com/languages/malayalam (4) | Malayalam Voice Agents - AI Calling in മലയാളം · SvaraCall · Malayalam voice agents that sound local | 665 | none | Malayalam yes (Malayalam script on page); names Malayalam, Manglish, Hindi, Hinglish | get a demo, hear it | none | TRAI, DPDP, DLT | FAQPage | 0 |
| callintel.io/voice-languages/malayalam (5) | Malayalam AI Voice Agent / CallIntel · Malayalam AI voice agent | 767 | none | Malayalam yes; claims 70+ languages | book a demo, hear a | none | none | FAQPage, SoftwareApplication, Offer | 3 |

**Reading:** Rootle, Edesy (two pages), Bolcho, SvaraCall, CallIntel (Surat) and Soniox, plus three text-to-speech tools. Every page is a national or global vendor's language page. None is Kerala-based or names a Kerala client. It's the same opening as 'ai voice agent kerala', and the same page section and post should serve both.

### 25. "ai chatbot development company in india"

- **Intent:** Service, answered by lists and directories. Keyword Planner: not measured (exact phrase not in round 1 or 2); Google suggests 'ai chatbot development company in india'; 'ai chatbot development in india' has no data (round 1). Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 analyticsinsight.net/chatbots/top-10-ai-chatbot-development-companies-in-india-2026 [list, IN]; 2 goodfirms.co/bot-development/india [directory]; 3 q3tech.com/blogs/chatbot-development-companies-india/ [list, IN]; 4 clutch.co/in/developers/artificial-intelligence/chatbots [directory]; 5 teleglobals.com/blog/ai-chatbot-development-companies-india [list, IN]; 6 linkedin.com/pulse/top-10-ai-chatbot-development-companies-india-2026-aman-singh-bisht-rbdfc [list, ?]; 7 linkedin.com/pulse/top-17-ai-chatbot-development-companies-india-rachel-grace-4smnc [list, ?]; 8 techtalkstoday.com/top-companies/chatbot-development-companies-in-india [list, ?]; 9 devstree.com/ai-chatbot-development-services/ [service, IN]; 10 nethues.com/blog/top-10-ai-chatbot-development-companies-in-india/ [list, IN].
- **WebSearch tool (US index):** Zartek (Kochi) at #1, Frontdesk blog posts, ensun, DEV Community, EngineerBabu, two Analytics Insight pages and Zartek's list.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| devstree.com/ai-chatbot-development-services/ (9) | (no title tag) · AI Chatbot Development Company in India | 2,433 | none | Malayalam no | none | our clients, trusted by | none | AggregateRating | 0 |
| zartek.in/services/ai-chatbot/ (WebSearch) | AI Chatbot Development Company in India / Zartek India · AI Chatbot Development Company in India | 1,536 | none | Malayalam no | none | testimonial | none | FAQPage | 1 |

**Reading:** Analytics Insight, GoodFirms, Q3Tech, Clutch, Teleglobals, two LinkedIn lists, TechTalksToday and Nethues, with Devstree (Ahmedabad) the one firm page at #9. National lists decide this search. Being listed by them is a link-building task, not a page; not a 3 to 6 month target.

### 26. "ai calling agent for real estate india"

- **Intent:** Product: real-estate calling software. Keyword Planner: not measured (exact phrase not in round 1 or 2); Google suggests it for 'ai calling agent for'. Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 huskyvoice.ai/ai-calling-agent-real-estate-india [product, IN]; 2 botsense.io/ai-calling-software-india/real-estate/ [product, IN]; 3 indiacalling.ai/product [product, IN]; 4 callquants.in/landing/ai-voice-agent-real-estate-india [product, IN]; 5 botify.in/ai-voice-agent/real-estate/ [product, IN]; 6 vocora.in/blog/ai-voice-agent-real-estate-india [guide, IN]; 7 aioncalls.com/ind/ai-voice-agent-real-estate-ind [product, ?]; 8 vomyra.com/blogs/ai-voice-agent-for-real-estate-in-india-a-complete-2026-guide [guide, IN]; 9 caller.digital/blog/ai-calling-agent-real-estate-india-2026 [guide, IN]; 10 indiacalling.ai [product, IN].
- **WebSearch tool (US index):** Product Hunt (Zappio, five pages), Ampcome, Oriserve, Caller Digital and CallSphere.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| huskyvoice.ai/ai-calling-agent-real-estate-india (1) | AI Calling Agent for Real Estate in India · Turn property enquiries in India into qualified property conversat | 1,570 | none | Malayalam no; names Hindi, Hinglish | book a demo, hear a | none | DPDP, call recording, data residency, consent | FAQPage, SoftwareApplication, Service | 8 |
| botsense.io/ai-calling-software-india/real-estate/ (2) | AI Calling Agent for Real Estate in India / Botsense · AI Calling for Real Estate in India | 1,026 | $300 (unit not read) | Malayalam no | free trial, sample call | none | none | FAQPage, Service, VideoObject | 0 |
| botify.in/ai-voice-agent/real-estate/ (5) | AI Voice Agent for Real Estate in India / Botify · AI Voice Agent for Real Estate Leads | 1,339 | ₹5 a minute; ₹500 and ₹6,999 a month | Malayalam yes; names Malayalam, Hindi, Tamil, Telugu | get a demo, sample call | none | DLT, GDPR | FAQPage, Service, LocalBusiness, Offer, AggregateRating | 5 |

**Reading:** HuskyVoice, Botsense (Indore), IndiaCalling, CallQuants, Botify (₹5 a minute) and AIOnCalls, plus three vendors' guides. Vertical software; we have no real-estate AI proof (the real-estate CRM post exists), so skip.

### 27. "ai voice agent in uae"

- **Intent:** Product: UAE pages of voice-AI vendors. Keyword Planner: India not measured, Kerala not measured, UAE 10-100* (*'ai voice agent' in the UAE, round 1; bid Rs 1,070). Bing (cc=IN): same top 10 as DDG for 10 of 10 URLs.
- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** 1 lumay.ai/blogs/best-ai-voice-agent-for-uae [list, ?]; 2 voiceinfra.ai/countries/united-arab-emirates [product, ?]; 3 ziwo.io/ae/product/ai-voice-agent/ [product, GCC]; 4 edesy.in/ai-voice-agent/locations/middle-east/uae [product, IN]; 5 telnyx.com/united-arab-emirates [product, global]; 6 kipps.ai/location/voice-agent-united-arab-emirates [product, ?]; 7 caller.digital/voice-ai-uae [product, IN]; 8 tryhala.ai/locations/uae [product, ?]; 9 navigotechsolutions.com/ai-voice-agent-uae [service, IN]; 10 cervanaai.com/ai-voice-agents-uae [product, GCC].
- **WebSearch tool (US index):** Khaleej Times (Neyox.ai's launch), two Brightcall posts, Ziwo, three Message Central pages, Groovy Web and Autocalls.
- **xale.in / marketlube.in:** not in the top 10 on any of the three engines.

| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |
|---|---|---|---|---|---|---|---|---|---|
| ziwo.io/ae/product/ai-voice-agent/ (3) | UAE Voice AI Agent: Local Hosting & Native Arabic Dialects · The Only AI Voice Agent Hosted and Engineered for the UAE | 516 | $0.25 a minute (ROI calculator) | Malayalam no; names Urdu | get a demo | success stories, testimonial | none | none | 0 |
| edesy.in/ai-voice-agent/locations/middle-east/uae (4) | AI Voice Agent for UAE 2026 / Dubai & Abu Dhabi / Arabic & English / From $0.0 · AI Voice Agent for UAE Businesses | 1,599 | $0.04 a minute; $49 and $149 a month | Malayalam yes; claims 24+ languages | book a demo, demo call | none | none | FAQPage, Product, SoftwareApplication, Service, Offer | 4 |
| caller.digital/voice-ai-uae (7) | AI Voice Agent Platform for UAE - Arabic & English Automated Calling / Caller  · AI Voice Agent Platform for UAE | 1,147 | none | Malayalam yes; claims 14+ Languages | book a demo, free demo | none | call recording, data residency, UAE PDPL/TDRA, consent | FAQPage, Service | 6 |
| navigotechsolutions.com/ai-voice-agent-uae (9) | AI Voice Agent UAE / Arabic & English AI Calling Agents / NaviGo · AI Voice Agent for UAE Businesses | 785 | from AED 1,499 a month | Malayalam no; names Arabic | free demo, hear a | case studies, testimonial | UAE PDPL/TDRA, consent | FAQPage, Service, Offer | 4 |
| cervanaai.com/ai-voice-agents-uae (10) | AI Voice Agents UAE - Arabic & English, DIFC & PDPL Compliant / Cervana AI · Voice AI for the UAE, in your language. | 305 | none | Malayalam no; names Arabic | book a demo | none | GDPR, data residency, UAE PDPL/TDRA | Product, SoftwareApplication, Service, Offer, AggregateOffer | 0 |

**Reading:** Location pages: VoiceInfra, Ziwo ('The Only AI Voice Agent Hosted and Engineered for the UAE'; $0.25 a minute), Edesy ($0.04 a minute), Telnyx, Kipps, Caller Digital (PDPL and TDRA), TryHala, NaviGo (Chennai; from AED 1,499 a month) and Cervana (DIFC and PDPL claims), plus LuMay's list. UAE buyers ask for Arabic, local hosting and PDPL, not Malayalam. Out of scope until D42 and a UAE proof exist.


## Gaps a Kerala builder with real Malayalam proof can fill

1. **Real Malayalam proof on the page.** No page in these results shows a dated, real screen or recording of a Malayalam AI agent at a named business (see the brief, point 5).
   - **What we have:** Xale AI's live voice screen (asked in Malayalam "which employee made the most calls today?", it answers with the name and the count) and its panel (Voice, Telecaller, a model picker, chat-built automations).
   - **How to publish them:** cropped, with names and client figures blurred, and captioned as real screens with the date. They would be unique in all eight Malayalam and Kerala searches.
   - **The stronger proof:** the 20 to 30 second recording already asked for.
2. **Malayalam on the business's own data.** Every Malayalam page here sells calls to customers or a consumer chat app. None offers an owner or manager asking about sales, calls and CRM activity in Malayalam, by voice or text, which is exactly what xale.in describes ("Malayalam by default, English on a click").
   - **The angle:** "AI on your business data, in Malayalam" belongs to the assistant row (`ai-assistant`, from ₹1.5 lakh) and the AI page.
   - **The words:** none is measured. "malayalam ai chatbot" is consumer; "ai business analytics" is enterprise and informational.
3. **A real Kerala office.** Many 'Kerala' results come from firms outside Kerala:
   - KriraAI (Gujarat), SoftUs (Surat), Innovative AI (Delhi NCR) and Omixo (Lucknow);
   - Decipher, which says outright that it has no Kochi office;
   - programmatic sets (Edesy, Dharmsy, OnDial, GoD Digital).

   A Calicut office (HiLITE Business Park), the Business Profile and the Kerala clients already on the site are proof that most of these pages can't copy.
4. **Prices for a build, beside the running cost.** The product pages quote per-minute or monthly rates; 9 of the 10 Kerala builder pages print no price.
   - **What we can print:** push 25's list (WhatsApp chatbot from ₹50,000, an assistant on your data from ₹1.5 lakh, a voice agent or receptionist from ₹2 lakh plus a 30-day pilot; calls, messages and model use billed at cost).
   - **The comparison to add:** a dated, sourced line on what per-minute plans cost (for example Botify ₹5 a minute, Resonera ₹5,499 a month plus ₹5 a minute).
   - **Why it matters:** together they answer the 'build or subscribe' question nobody on these pages answers.
5. **A rules line.** None of the Kerala builder pages mentions TRAI, DPDP or consent. National products do (Caller Digital, Telenow, Amreetal, Vyora, Rootle, Bolcho, Frontel, HuskyVoice, Medigent). The plan's one line covers it: TRAI's commercial-communication rules and DPDP consent, agreed before go-live. Add the agent saying up front that it is an AI, as xale.in says its telecaller does.
6. **Malayalam as people speak it.** Product pages claim 'Manglish' and code-mixing. Our screen shows it: the question uses everyday Malayalam with English words such as "calls" and "employee". This is an observation of the screen, safe to caption.
7. **FAQ depth with real answers.** Ranking product pages carry 5 to 22 question headings; Kerala builders carry 0 to 5. The AI page has 8. Two more answers would cover the Kerala and Calicut builder wording and the WhatsApp AI agent wording (N37), without FAQ markup per the plan.

## Searches we could win in 3 to 6 months, and why

Confidence is mine, from Bing and DuckDuckGo plus Google's two nearby reads; Google's own page 1 for these exact searches is unread (assumption). None of these phrases is measured except "malayalam ai chatbot".

| Rank | Search | Why we can win | What it needs | Where (one home per proof) | Confidence |
|---|---|---|---|---|---|
| 1 | ai chatbot development company in calicut | Page 1 is six small local firms and directories. None shows Malayalam proof, a rules line or (bar one) prices. We already have a Calicut page about AI. | The wording once, in an FAQ or H2 ("Do you build AI chatbots in Calicut, in Malayalam and English?"), the real screens, push 25's prices, and the Business Profile's categories (D3) | `/services/ai-automation` | high on Bing; medium on Google (the local pack is likely; assumption) |
| 2 | ai agent development company in kerala | Bing's page 1 is mostly out-of-state programmatic pages with no prices, proof or rules; Google's nearby read favours real Kerala firms. The AI page already owns 'ai development company' (IT-8). | "AI agents" in a deliverable heading (voice, WhatsApp, an assistant on your data), the screens, prices and the rules line | `/services/ai-automation` | medium-high |
| 3 | ai chatbot development company in kerala | Same field as rank 2; only 4 Kerala firms on page 1 (1 unverified) | The same page and wording | `/services/ai-automation` | medium-high |
| 4 | ai voice agent kerala | National vendors' Kerala and Malayalam pages; no Kerala builder, no real deployment proof | A 'Malayalam AI voice agents' section with the real screens, a recording, the `ai-voice` price, the TRAI and DPDP line, and the agent saying it's an AI | `/services/ai-automation` (the AI voice agent page's gate failed in round 2), plus one post | medium |
| 5 | malayalam ai voice agent | Same as rank 4; a real autocomplete phrase | The same section; the post's H2 uses this wording | the same section and post | medium |
| 6 | ai calling agent price in india | Seven vendors' cost posts, none comparing a custom build with per-minute plans | IT17 as 'AI Calling Agent Cost in India: Build or Subscribe?', with our prices, dated vendor rates and running costs | post IT17 (links to the AI page) | medium-low; crowded and fresh |
| 7 | malayalam ai chatbot | Measured (100 to 1K in Kerala) and thin consumer pages; real business screens would stand out | A post on a Malayalam AI chatbot for business data, clearly not a free chat app | a post (IT44-class), only inside the pace rule's weekly budget | low-medium; few buyers |

**Leave alone for now:**
- **Product heads** ("ai calling agent", "ai receptionist", "ai voice agent", "whatsapp ai chatbot", "whatsapp ai agent"): buyers expect a subscription. IT16 and IT17 catch long tails only.
- **xale.in's product searches** ("ai telecaller", "ai telecaller india").
- **Vertical software** ("ai receptionist for clinics", "ai calling agent for real estate india").
- **India-wide builder lists** ("ai agent development company india", "ai chatbot development company in india").
- **Gulf** ("ai agent development company dubai", "ai voice agent in uae"): the D42 and UAE proof gates.
- **Others:** "ai phone answering service india" (product), "ai business analytics" (enterprise, informational) and "malayalam voice bot" (text-to-speech tools).

**On the founder's question** (should "ai calling agent" and "ai receptionist" live on xale.in?): page 1 for both is self-serve software with per-minute or monthly prices. That fits neither site today. xale.in's telecaller is an education CRM feature that works with the counsellor's phone on speaker; Marketlube sells builds. So marketlube.in should talk about getting AI agents built, and win the Kerala, Calicut, Malayalam and build-cost searches. xale.in owns the telecaller searches. The heads need a packaged product we don't have.

## Facts these results force on the copy

- **xale.in's telecaller is not a dialler.** xale.in says: "It is a call with that person, not a list being dialled" and "Put the call on speaker or pass the handset across, and Xale AI speaks first". So "AI calling agent" copy must not say Xale's agent dials lists or runs on a phone line. The `ai-voice` price row ("on your existing telephony") is a build we offer, with no live telephony proof on file (assumption; ask the founder before copy says 'calls your leads').
- **What xale.in already says in public** (saved by this workflow, 9 Oct):
  - "Talk to Xale AI: a live voice call, in Malayalam first";
  - "Malayalam by default, English on a click";
  - "Models come from Anthropic, Google Gemini or OpenRouter, managed by Xale";
  - sample questions such as "Ratio of connected calls to calls made, per counsellor, this month";
  - the telecaller "says up front that it is an AI".
- **What stays founder-reported** ("reported by our team"): the chatbot is live for customers and used daily by all of them; text or voice, the user picks; the Rust backend. xale.in doesn't mention Rust. "Without any delays" has no measurement, so use "built for fast answers on large call and CRM logs".
- **Competitors' norms to meet:** a price on the page, a way to hear or try the agent, a compliance line, 5 or more real questions answered and the business's own city. Our differences: real Malayalam screens, a Kerala office, a build price beside running costs.

## Draft titles and meta descriptions (measured; the site's rule adds " | Marketlube" only while the title stays at 60 or fewer)

| Use | Title | Length | Meta description | Length |
|---|---|---|---|---|
| A Malayalam voice-agent post, or the section's H2 | Malayalam AI Voice Agent for Kerala Businesses | 46 (59 with suffix) | Malayalam AI voice agents for Kerala businesses: what they handle, what they cost and the TRAI rules, with real screens of Xale AI speaking Malayalam. See it. | 158 |
| IT17 | AI Calling Agent Cost in India: Build or Subscribe? | 51 (no suffix) | AI calling agent cost in India in 2026: per-minute plans against a custom build from ₹2 lakh, from the team that built Xale AI's Malayalam voice. Compare first. | 160 |
| IT16 | AI Receptionist in India: What It Does and Costs | 48 (no suffix) | What an AI receptionist does for an Indian business, what it costs per month or as a build, and the consent rules, from the team that built Xale AI. See how. | 157 |
| A Malayalam chatbot post (IT44-class) | A Malayalam AI Chatbot for Your Business Data | 45 (58 with suffix) | A Malayalam AI chatbot that answers questions on your sales, call and CRM data by text or voice, as Xale AI does today. See the real screens and talk to us. | 156 |

AI page FAQ (no markup): "Do you build AI chatbots in Calicut, in Malayalam and English?" Deliverable heading: "AI agents: voice, WhatsApp and an assistant on your data". Both are drafts. Proof wording follows D66 and the register: Xale is built by the team behind Marketlube, and it is quoted as xale.in describes it.

## Search Console note

The plan's AI regex (§9.2) misses 3 of these 27: "malayalam voice bot", "ai phone answering service india" and "ai business analytics". Adding `voice ?bots?|phone answering|ai business analytics|malayalam (ai|chat|voice)` catches them (tested on the 27). The Malayalam branch is narrowed so that it doesn't pull in Malayalam reels or video searches.

## What I could not verify, and assumptions

- Google's order for these 27 searches, its local packs and its AI Overviews. A Cowork read (signed out, Kozhikode) of ranks 1 to 7 above should come before any page work.
- The volume of 15 unmeasured searches, including all the Kerala and Calicut builder searches, "ai voice agent kerala" and "malayalam ai voice agent" (assumption: 10 to 100 a month or less). Round 3 should measure them.
- Positions 11 and beyond: DuckDuckGo blocked the page-2 request, and Bing gives 10 a page.
- Several vendors' bases (marked "not checked" in the CSV), Edesy's base included. JavaScript-only pages (Vaani, Voxerra, Voicense, Malayalam.Ai, AskBharat) were read only through WebFetch or not at all.
- Prices are as read on 9 Oct, not verified as current plans. Some figures are savings or human-cost comparisons, and are marked where I checked.
- Whether any competitor's Malayalam audio comes from a real deployment. Skillies serves its own audio file; Edesy's samples, including a Malayalam education admission agent, play from Google Drive. Neither says whose deployment it is.
- Progbiz's Malayalam voice agents (claimed on its GoodFirms profile, as the search tool summarised it; I did not read the page).
- That Marketlube can deliver a telephony voice agent: the price row exists, but no live telephony build is on file.

## Files

- `serp.csv`: 754 rows (search, engine, time, position, URL, domain, result title, page type, region and its basis, search intent, Keyword Planner India, Kerala and UAE, xale.in or marketlube.in flags). For the 100 pages read it adds title, H1, words, prices, languages, Malayalam, language claim, demo, proof signals, compliance words, schema types, question headings and notes.
- `serp-raw/`: `ddg/`, `bing/`, `bing-slow/`, `bing-slow2/` (raw HTML and parsed.json per engine), `websearch/results.json`, `suggest/` and `suggest2/`, `pages/` (100 HTML files and facts.json), `digest.json`, the logs.
- `serp-tools/`: the scripts (serp.py, serp2.py, bing_slow.py, suggest.py, pages.py, region.py, build.py, gen_sections.py, narrative.py, assemble.py) and the query lists.
