import json
B = "/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/ai-agents-plan"
d = json.load(open(B + "/serp-raw/digest.json"))

def kl_count(q):
    return sum(1 for p, u, t, ty, rg in d[q]["ddg"] if rg.startswith("Kerala"))

INTENT_ROWS = [
 # search, page-1 mix (DDG), verdict, owner
 ("ai calling agent", "6 product (global SaaS, Bolna the only Indian one), 4 lists", "product", "neither site for now; IT17 for the long tail"),
 ("ai calling agent india", "6 Indian products, 2 vendor lists, 1 guide, 1 agency (#10)", "product", "neither; IT17"),
 ("ai receptionist", "10 global SaaS products", "product", "neither; IT16 for the long tail"),
 ("ai receptionist india", "8 young Indian products, 1 guide, 1 directory", "product", "neither unless a monthly package exists"),
 ("ai receptionist for clinics", "10 clinic SaaS products", "product (vertical)", "neither (no clinic proof)"),
 ("ai telecaller", "10 Indian or unverified products", "product", "xale.in (its telecaller page), not marketlube.in"),
 ("ai voice agent india", "5 products, 4 lists, 1 agency (#9)", "product", "neither"),
 ("ai voice agent kerala", "7 national product pages (Malayalam or Kerala variants), 1 programmatic agency page, 2 guides", "mixed, leaning product", "marketlube.in (AI page section and a post)"),
 ("ai agent development company in kerala", "8 agency pages (5 from outside Kerala), 2 directories", "service", "marketlube.in /services/ai-automation"),
 ("ai agent development company india", "6 lists, 2 firm pages, 1 guide, 1 directory", "service answered by lists", "not now"),
 ("ai agent development company dubai", "4 agency pages (3 Indian firms), 3 lists, 2 directories, 1 media", "service", "gated (D42, UAE proof)"),
 ("whatsapp ai agent", "4 Meta pages, 2 lists, 2 guides, 2 products", "platform and product", "an FAQ on the AI page (N37); no target"),
 ("whatsapp ai chatbot development", "5 how-to guides, 2 GitHub, 1 service page, 2 products", "how-to and DIY", "C3 post already covers the business angle"),
 ("malayalam ai chatbot", "8 consumer chat apps, 1 directory, 1 product language page", "consumer", "a post at most, never a money page"),
 ("malayalam voice bot", "7 text-to-speech tools, 2 voice-agent pages, 1 guide", "consumer tools", "covered inside the Malayalam voice section"),
 ("ai chatbot development company in kerala", "7 agency pages (3 from outside Kerala), 3 directories", "service", "marketlube.in /services/ai-automation"),
 ("ai chatbot development company in calicut", "6 Calicut or Kozhikode firms, 1 programmatic page, 3 directories", "service (local)", "marketlube.in /services/ai-automation"),
 ("ai phone answering service india", "5 products, 1 outsourcing firm (#1), 2 directories, 1 guide, 1 list", "product", "neither"),
 ("ai business analytics", "10 informational pages (BI vendors, courses)", "informational", "neither; the Malayalam analytics angle needs other words"),
 ("ai voice agent", "6 products, 4 lists", "product", "neither"),
 ("whatsapp ai chatbot", "Meta AI first, lists, tools", "consumer and product", "neither"),
 ("ai calling agent price in india", "7 vendors' cost guides, 1 product, 1 list, 1 agency (#10)", "price research", "IT17 (build or subscribe)"),
 ("ai telecaller india", "8 Indian products, 1 agency (#9), 1 list", "product", "xale.in"),
 ("malayalam ai voice agent", "6 product language pages, 3 text-to-speech tools, 1 guide", "product", "marketlube.in (same section and post as 'ai voice agent kerala')"),
 ("ai chatbot development company in india", "7 lists, 2 directories, 1 agency (#9)", "service answered by lists", "not now"),
 ("ai calling agent for real estate india", "7 real-estate SaaS pages, 3 guides", "product (vertical)", "neither (no real-estate AI proof)"),
 ("ai voice agent in uae", "8 UAE location pages of SaaS vendors, 1 list, 1 agency", "product (Gulf)", "gated (D42); Arabic is the ask"),
]

head = f"""# Who ranks for AI agent searches, and why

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
""" + "\n".join(
    f"| {i+1} | {q} | {d[q]['kp'][0]} / {d[q]['kp'][1]} | {mix} | {kl_count(q)} | {intent} | {owner} |"
    for i, (q, mix, intent, owner) in enumerate(INTENT_ROWS)) + """

"KP not measured" means the exact phrase was not in round 1 or 2. The Kerala-based count includes bases I could not verify; see the CSV's region_basis.

## Findings per search

Each section gives the top 10 on DuckDuckGo (India region), with page type and base: KL = Kerala, KL? = Kerala not verified, IN = India, GCC = Gulf, global, ? = not checked. Then come the WebSearch differences, and up to 7 of the strongest service or product pages, read in full (fewer where page 1 has few of them). *Words: approximate visible words, menus included.
"""

per = {
 "ai calling agent": dict(n=1, intent="Product: voice-agent platforms and 'best AI calling agents' lists",
   ws="Definitions and guides (callin.io three times, Alta's glossary, ElevenLabs' blog, Ringg's list, Omnidim, LeadMailbox). The US index reads this search as 'what is it'.",
   read="Global platforms (Retell, Synthflow, ElevenLabs, Autocalls, CallFluent) and four lists hold page 1. Bolna is the only Indian product. Every product page sells self-service: prices in USD, a trial or live demo, security badges (GDPR, HIPAA, SOC 2) and FAQ markup (Retell has 18 question headings). No agency page ranks. A Marketlube service page would be off-intent here; IT17 ('AI calling agent' wording, per the round 2 verdict) can only aim at long tails such as cost and how to build one."),
 "ai calling agent india": dict(n=2, intent="Product: Indian voice-AI products", kp_extra="Google suggests it as the second completion of 'ai calling agent'",
   ws="Guides and listings (Ringg's buyer checklist, three Oriserve posts, MyOperator's guide, Product Hunt, Dodo Payments' index, SquadStack).",
   read="Ten Indian results: products (Bolna, Vaani, Vyora, Arrowhead, Ravyo), vendor-written lists (SquadStack, Caller Digital), Ringg's buyer checklist, Vyora's price guide and one agency page, Wavexcel (Gurugram) at #10. Wavexcel's page has no prices and no compliance lines, which shows a plain service page can reach the bottom of page 1 on Bing. Vyora's page repeats TRAI nine times and also covers DND. Only Arrowhead names Malayalam."),
 "ai receptionist": dict(n=3, intent="Product: global receptionist software",
   ws="Definitions (Flick, Loman, five Frontdesk blog posts, Bluehost).",
   read="Ten of ten are product pages from US or global phone and AI vendors (RingCentral, Frontdesk, Retell, Reception.ai, Hello22, CallHippo, Zoom, Synthflow, Bookipi, Nextiva). This is the 1K to 10K India head with +900% growth, but the answer is software you subscribe to. Not winnable; IT16 can explain what one does and costs for an Indian business."),
 "ai receptionist india": dict(n=4, intent="Product: young Indian receptionist products", kp_extra="Google suggests it for 'ai receptionist'",
   ws="Open.cx (in two languages), MyOperator's set-up guide, two Caller Digital posts and three Capterra listings.",
   read="Small Indian product sites hold page 1, several of them thin: Appzur's page has 176 words and Voxerra's is JavaScript only. Prices run from ₹999 to ₹21,999 a month and ₹1.99 to ₹7 a minute. FrontivaAI names Malayalam and lists Kochi among its cities. The field is young, but buyers expect a monthly plan; our build price (from ₹2 lakh) doesn't answer that. It's only worth chasing if the founder wants a packaged monthly AI receptionist (a founder decision, not assumed here)."),
 "ai receptionist for clinics": dict(n=5, intent="Product: clinic receptionist software",
   ws="Frontdesk (five pages), Somn's YC launch, Noem and DoctorConnect.",
   read="Ten of ten are clinic products. Frontel (₹4,999 and ₹12,999 a month, 11 Indian languages including Malayalam), HuskyVoice and Medigent mention DPDP; WhatsApp-first clinic bots (MeddiChat) also rank. We have no clinic AI proof, so skip it."),
 "ai telecaller": dict(n=6, intent="Product: Indian AI telecalling software",
   ws="Glossaries and guides (a G2 discussion, Regal, Lindy twice, Retell's glossary, Callin three times, Caller Digital's playbook).",
   ours="not in the top 10 on any engine; xale.in/ai-telecaller ('AI Telecaller for Study Abroad Consultancies') is the natural owner but doesn't show.",
   read="Indian products priced by the minute hold page 1: Voicense (₹2 a minute, a demo call to your number in about 30 seconds, by WebFetch), NextGen (₹2 to ₹3), Resonera (₹5,499 a month base plus ₹5 a minute). This is xale.in's product search, not marketlube.in's. Marketlube should point to xale.in in one sentence, not compete with it."),
 "ai voice agent india": dict(n=7, intent="Product, with lists",
   ws="MyOperator's guide, Bolna's company list, Bolna's YC launch, three Ringg posts, ElevenLabs' blog and two Oriserve posts.",
   read="Indian platforms (Bolna, Arrowhead, Sarvam, Vomyra) and four lists hold page 1. KriraAI's service page (#9) is the one agency: 2,623 words, TRAI, DPDP and DND lines, 17 question headings and LocalBusiness schema, but no prices. Depth plus compliance can get an agency onto this page, at the bottom."),
 "ai voice agent kerala": dict(n=8, intent="Mixed: national products' Malayalam and Kerala pages, a few build offers", kp_extra="no completions for 'ai voice agent kerala' or 'ai calling agent kerala' in Google's suggest",
   ws="Autocalls' Malayalam page and eight Edesy pages (state, city, industry), which shows how far Edesy's programmatic set reaches.",
   read="""No Kerala builder with verified proof is on page 1.

- **What holds it:** national vendors' language and state pages (Edesy twice, Botify, Rootle, ThinnestAI, OnDial's 'best ai voice agent kerala', Omixo's Kerala page from a Lucknow firm), Bolcho's resource page, Skillies (a Malayalam-first site whose base I couldn't verify) and one Kerala guide.
- **What they offer:** prices of ₹1.5 to ₹6 a minute; Malayalam script on Edesy, Botify, Rootle and Skillies; demo calls.
- **The weak spots:** none names a Kerala client. Skillies labels its workflows illustrative. Edesy plays sample calls from Google Drive, among them a Malayalam "Education Institute Admission" agent, without saying whose deployment it is. That is Xale's own field.
- **Our opening:** a page section with Xale AI's real Malayalam screens, a short recording, prices and the TRAI and DPDP line would be the only real proof here."""),
 "ai agent development company in kerala": dict(n=9, intent="Service: hire a builder", kp_extra="'ai agent development' is 100 to 1K in India (round 1); 'ai development company' is 100 to 1K in Kerala",
   ws="GoodFirms profiles (Progbiz, Design Pods), Decipher's Kochi page, Innovative AI's Kerala pages, Zartek's list, G2 and LinkedIn. The tool's summary says Progbiz's GoodFirms profile claims Malayalam and English voice agents live with Kerala healthcare and retail businesses; I did not read that page.",
   read="Agency pages, not lists. KriraAI holds #1 and #4 with Kerala pages from a firm whose footer lists Ahmedabad, Surat and Vadodara. Dharmsy has two programmatic pages, SoftUs (Surat) has one. Only Intertoons (Kochi), LoopGen (Kakkanad) and Digital Nisar (unverified) are Kerala-based. None prints a price or mentions TRAI or DPDP, and none shows Malayalam. Google's nearby read ('ai development company in kerala', 14:26) is different: DesignRush, Globify, F6S, Drema, Acube, Dotcod, TopDevelopers, Codoai and Fixnhour, mostly real Kerala firms and directories. Winnable on both engines for a real Calicut builder with product proof."),
 "ai agent development company india": dict(n=10, intent="Service, answered by lists", kp_extra="Google suggests 'ai agent development company in india'",
   ws="Lists and forum spam (a Project WET node, Debut Infotech, Ampcome, Good Men Project, AppSquadz, four app-elearn forum posts promoting Vegavid).",
   read="Lists (Q3Tech, eSparkInfo, Ouranos, TechTalksToday, LinkedIn, AgenticIndia) and F6S surround two long firm pages: Invoidea (Noida, 3,726 words) and Ampcome (Bengaluru, 4,996 words, 'India's Most Production-Proven AI Agent Development Company, 30+ Enterprise Deployments'). Getting into the lists is the only route; not a 3 to 6 month target."),
 "ai agent development company dubai": dict(n=11, intent="Service: Dubai builders, lists and Indian firms' Dubai pages", kp_extra="Google suggests 'ai agent development company in dubai'; 'ai development company in dubai' is 100 to 1K in India (round 1, bid Rs 998)",
   ws="Lists and profiles (Pooya Golchian, SoluLab, GoodFirms, StaticMania, Codementor, a nabble list, DBB, Versich, 75way).",
   read="Indian firms rank with Dubai pages: Appinventiv #1 (Noida; 6,721 words; AED 90,000 to 450,000; PDPL), Dharmsy (programmatic) and SparkoutTech. AIDeveloper.ae is the one UAE firm. The plan's geo gate (three UAE projects with verified places) and D42 (.ae) keep this off marketlube.in for now."),
 "whatsapp ai agent": dict(n=12, intent="Platform and product: Meta's own agent first",
   ws="Eloquent, YCloud (five language versions), ClickUp, AiSensy and Ampere.",
   read="Meta's own 'Business Agent on WhatsApp' pages hold #1, #5, #6 and #7; SaaS lists and guides (BotPenguin, AiSensy, YourGPT, respond.io) fill the rest. Many searchers want Meta's own agent or a tool. The N37 FAQ on the AI page is the right size; page 1 isn't realistic."),
 "whatsapp ai chatbot development": dict(n=13, intent="How-to and DIY, a few service pages", kp_extra="'whatsapp ai chatbot' is 1K to 10K in India (round 1); 'whatsapp chatbot development company' has no data",
   ws="Contra and three Fiverr gigs, how-to guides, and Zignuts' and Brihaspati Tech's service pages ($2,000 to $5,000 typical).",
   read="Mostly guides to building one yourself (Creole, Hyperleap, Fastbots, Robylon) plus two GitHub pages. Edesy's service page prices the work at ₹50,000 starter and ₹2,00,000 professional, the same as our planned 'from ₹50,000'. The live C3 post (`whatsapp-ai-chatbot-business`) covers the business angle; not a separate target."),
 "malayalam ai chatbot": dict(n=14, intent="Consumer: chat with an AI in Malayalam",
   ws="Academic papers (ICFOSS's COVID-19 bot on the ACL Anthology), Onmanorama on Zenturiotech's Maveli.ai (Thiruvananthapuram) and unrelated Malaysian news.",
   read="Consumer chat apps fill page 1: Malayalam.Ai ('Talk to ChatGPT in Malayalam'), YesChat's Malayalam GPT, Engane.AI (a Malayalam assistant on Sarvam AI's public APIs, ₹400 a month), AskBharat, RVR, Gemini and Femma. Edesy's chatbot language page (₹2,400 a month) is the only business page. Demand is real (100 to 1K in Kerala) but wants a free chat app. A post showing a Malayalam AI chatbot that answers on business data (Xale AI's screens) could rank among these thin pages, but it would bring readers, not buyers. A post only, if the weekly budget allows."),
 "malayalam voice bot": dict(n=15, intent="Consumer tools (text to speech), two voice-agent pages",
   ws="Edesy (seven pages), Aisha's text to speech and a robotics forum.",
   read="Text-to-speech generators (Voicelime, Fliki, Musely, Cartesia, Rumik, Voicemaker, Narakeet) hold page 1, plus Edesy's voice assistant page and Bolcho's resource page. The phrase has no data; cover it in the Malayalam voice section's wording, not as a target."),
 "ai chatbot development company in kerala": dict(n=16, intent="Service: hire a builder", kp_extra="'ai chatbot development in kerala' has no data (round 1); 'ai chatbot development' is 100 to 1K in India",
   ws="Onmanorama (Maveli.ai), Zartek (Kochi) at #2, a Kerala Startup Mission listing, Zartek's list, Decipher and four Innovative AI city pages.",
   read="Agency pages and three directories (TechBehemoths, Sortlist twice). The Kerala firms are Enovexa (unverified; budget brackets only), i-BnB (Calicut; a 'Corporate Legal and Advisory AI Knowledge Engine' case study), Intertoons (Kochi) and LoopGen (Kakkanad). SoftUs (Surat), GoD Digital's programmatic Kochi page and Innovative AI (Delhi NCR) fill the rest. In the WebSearch index, Zartek (Kochi; 'India's leading AI Chatbot development company') and Decipher (Haryana; 2,924 words, 11 DPDP mentions, Malayalam named 17 times, a discovery sprint from Rs 75,000 and builds from Rs 6 lakh) are the strongest pages. None shows a Malayalam screen. Winnable."),
 "ai chatbot development company in calicut": dict(n=17, intent="Service: a local builder",
   ws="Directories and lists (GoodFirms' WexorAI profile, TechBehemoths, Upwork, StackShare twice, ensun, Kodexo, Xceltec, Zartek's list).",
   ours="not in the top 10 on Bing or DuckDuckGo, though `/services/ai-automation` is titled 'AI Automation Company in Calicut, Kerala'.",
   read="""The most local page 1 of the 27: six Calicut or Kozhikode firms.

- **#1 Logiolegion:** a service page under /blogs/ (Cyberpark Kozhikode; 2,112 words; 'Malayalam NLP' and 'bilingual Malayalam-English voice bots'; AI projects ₹60,000 to ₹5 lakh+; no FAQ markup).
- **#2 Acube:** a Kozhikode page from a Kochi and Thiruvananthapuram firm, an 'Official ERPNext Partner', using an illustrative hospital example.
- **Also on page 1:** MAC25AI (517 words), PravySoft (blocked us), WexorAI, Dharmsy's programmatic page, Digital Nisar and three directories.
- **What's missing everywhere:** no TRAI, DPDP or consent lines and no real Malayalam screens.
- **Verdict:** the most winnable search of the 27 for marketlube.in. It needs one H2 or FAQ with the wording, the real screens, prices and the Business Profile."""),
 "ai phone answering service india": dict(n=18, intent="Product, with directories",
   ws="Medium, NE Now, Ringg, Callin, Caller Digital, SquadStack, Voice AI Space and two CallMissed pages.",
   read="LiveHelpIndia (an outsourcing firm; blocked us) at #1, Caller Digital's guide, Telenow (₹3.43 a minute; TRAI, DPDP, DND), Amreetal (compares itself with ₹30 to ₹45 a minute for human call centres; TRAI 7, DPDP 5, DLT 5) and Oye Hello (22 question headings), plus Clutch and SourceForge. The bare phrase is 10 to 100 a month with a ₹1,019 top bid. Product intent; skip."),
 "ai business analytics": dict(n=19, intent="Informational: enterprise BI and courses",
   ws="Guides from GPTBots, iPleaders, CN, Adam Fard, Domo, Bryant, Hivo and Basedash.",
   read="ThoughtSpot, Pluralsight, IBM, two IIBA pages, Databricks, LatentView and course sites: the searcher wants to learn, not buy. No page mentions asking a CRM in Malayalam or speaking to sales and call data. The founder's 'AI analyser for business' angle is real (Xale AI's analytics prompts), but this phrase won't carry it. Unmeasured words like 'ask your CRM data in Malayalam' would need round 3."),
 "ai voice agent": dict(n=20, intent="Product, with lists",
   ws="Definitions (Lorikeet, Telnyx, NICE twice, Salesforce, Callin, Loman, Tectonic, VideoSDK).",
   read="Vapi, Sarvam, Retell, Bolna, Voice.ai and xAI, plus lists (Lindy, Brilo, CloudTalk, SquadStack). Developer platforms and Indian voice AI firms; not winnable."),
 "whatsapp ai chatbot": dict(n=21, intent="Consumer and product: Meta AI first, tool lists",
   ws="Fuzen, Pickaxe twice, G2, TimelinesAI, TechRadar, Social Intents, GrowwStacks, a GitHub mirror and Chakra.",
   read="'Meta AI in WhatsApp' at #1 (consumer), then lists (Kommunicate, AiSensy, Chatimize), TechPP and tools (Getgabs, Jotform, ChatbotGen at $0 to $199 a month, SendPulse). The C3 post owns the business angle; no target."),
 "ai calling agent price in india": dict(n=22, intent="Price research: vendors' cost guides", kp_extra="Google suggests it as the fourth completion of 'ai calling agent'",
   ws="Retell's forum thread on India pricing, Tribune India, eCorpIT (an Indian voice agent development page: '₹2 to ₹12 a minute plus 7 fees nobody quotes'), Caller Digital, Capterra, Edesy's pricing post, Oriserve and two CallMissed posts.",
   read="Seven vendors' cost guides (Vyora twice, Scalify Labs, Ravan, 9278, MNB Research, Dhiyo AI Labs) plus Agentive's product page and Scalify Labs' service page (#10: Starter ₹15,000 a month, telephony from ₹3 a minute). All quote per-minute or monthly rates (₹0.40 to ₹12 a minute; platforms from ₹799 to ₹15,000 a month), and most cite TRAI. None prices a custom build against those plans with a builder's own list. IT17 with a 'build or subscribe' angle, our prices and dated vendor rates is a real gap, though a crowded page."),
 "ai telecaller india": dict(n=23, intent="Product: Indian AI telecalling software", kp_extra="Google suggests it for 'ai telecaller'",
   ws="Oriserve, two Caller Digital posts, Ringg, SquadStack, SourceForge, Superbot and a podcast.",
   read="Eight Indian products, DigiBrood's agency page (#9; from ₹0.50 a call) and FreJun's list. Caller Digital's page is the strongest: 4,089 words, from ₹8 per call, 13 languages including Malayalam, and TRAI 8, DPDP 11, DLT 7 and DND 8 mentions. xale.in's search, as in 'ai telecaller'."),
 "malayalam ai voice agent": dict(n=24, intent="Product: language pages and text to speech", kp_extra="a Google suggestion for 'ai voice agent malayalam'",
   ws="Retell's community thread on Malayalam support, Soniox, Autocalls, Smallest.ai's text to speech and five Edesy pages.",
   read="Rootle, Edesy (two pages), Bolcho, SvaraCall, CallIntel (Surat) and Soniox, plus three text-to-speech tools. Every page is a national or global vendor's language page. None is Kerala-based or names a Kerala client. It's the same opening as 'ai voice agent kerala', and the same page section and post should serve both."),
 "ai chatbot development company in india": dict(n=25, intent="Service, answered by lists and directories", kp_extra="Google suggests 'ai chatbot development company in india'; 'ai chatbot development in india' has no data (round 1)",
   ws="Zartek (Kochi) at #1, Frontdesk blog posts, ensun, DEV Community, EngineerBabu, two Analytics Insight pages and Zartek's list.",
   read="Analytics Insight, GoodFirms, Q3Tech, Clutch, Teleglobals, two LinkedIn lists, TechTalksToday and Nethues, with Devstree (Ahmedabad) the one firm page at #9. National lists decide this search. Being listed by them is a link-building task, not a page; not a 3 to 6 month target."),
 "ai calling agent for real estate india": dict(n=26, intent="Product: real-estate calling software", kp_extra="Google suggests it for 'ai calling agent for'",
   ws="Product Hunt (Zappio, five pages), Ampcome, Oriserve, Caller Digital and CallSphere.",
   read="HuskyVoice, Botsense (Indore), IndiaCalling, CallQuants, Botify (₹5 a minute) and AIOnCalls, plus three vendors' guides. Vertical software; we have no real-estate AI proof (the real-estate CRM post exists), so skip."),
 "ai voice agent in uae": dict(n=27, intent="Product: UAE pages of voice-AI vendors", kp_extra="'ai voice agent' is 10 to 100 in the UAE (round 1, bid Rs 1,070); Google suggests 'ai voice agent in uae'",
   ws="Khaleej Times (Neyox.ai's launch), two Brightcall posts, Ziwo, three Message Central pages, Groovy Web and Autocalls.",
   read="Location pages: VoiceInfra, Ziwo ('The Only AI Voice Agent Hosted and Engineered for the UAE'; $0.25 a minute), Edesy ($0.04 a minute), Telnyx, Kipps, Caller Digital (PDPL and TDRA), TryHala, NaviGo (Chennai; from AED 1,499 a month) and Cervana (DIFC and PDPL claims), plus LuMay's list. UAE buyers ask for Arabic, local hosting and PDPL, not Malayalam. Out of scope until D42 and a UAE proof exist."),
}

tail = """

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
| A Malayalam voice-agent post, or the section's H2 | Malayalam AI Voice Agent for Kerala Businesses | 46 (59 with suffix) | Malayalam AI voice agents for Kerala businesses: what they handle, what they cost and the TRAI rules, with real screens of Xale AI speaking Malayalam. See it. | MLEN1 |
| IT17 | AI Calling Agent Cost in India: Build or Subscribe? | 51 (no suffix) | AI calling agent cost in India in 2026: per-minute plans against a custom build from ₹2 lakh, from the team that built Xale AI's Malayalam voice. Compare first. | MLEN2 |
| IT16 | AI Receptionist in India: What It Does and Costs | 48 (no suffix) | What an AI receptionist does for an Indian business, what it costs per month or as a build, and the consent rules, from the team that built Xale AI. See how. | MLEN3 |
| A Malayalam chatbot post (IT44-class) | A Malayalam AI Chatbot for Your Business Data | 45 (58 with suffix) | A Malayalam AI chatbot that answers questions on your sales, call and CRM data by text or voice, as Xale AI does today. See the real screens and talk to us. | MLEN4 |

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
"""

metas = {
 "MLEN1": "Malayalam AI voice agents for Kerala businesses: what they handle, what they cost and the TRAI rules, with real screens of Xale AI speaking Malayalam. See it.",
 "MLEN2": "AI calling agent cost in India in 2026: per-minute plans against a custom build from ₹2 lakh, from the team that built Xale AI's Malayalam voice. Compare first.",
 "MLEN3": "What an AI receptionist does for an Indian business, what it costs per month or as a build, and the consent rules, from the team that built Xale AI. See how.",
 "MLEN4": "A Malayalam AI chatbot that answers questions on your sales, call and CRM data by text or voice, as Xale AI does today. See the real screens and talk to us.",
}
for k, m in metas.items():
    tail = tail.replace(f"| {k} |", f"| {len(m)} |")
    print(k, len(m))
json.dump({"head": head, "per": per, "tail": tail}, open(B + "/serp-tools/narrative.json", "w"), ensure_ascii=False, indent=1)
print("ok")
