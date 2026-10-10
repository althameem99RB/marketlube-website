# Google Keyword Planner: IT round 2, 9 Oct 2026 (Cowork run)

**Source:** Cowork ran `docs/prompts/cowork-keyword-planner-it-round2-2026-10-09.md` on 9 Oct 2026, 15:05 to 15:30 IST (Google account 123althuy@gmail.com, Ads account "Marketlube | Digital Solutions", 319-927-7100; Google only; Sep 2025 to Aug 2026; historical metrics, "All languages", locked on that screen). Ranges, not counts (CSV values: 0 = 0 to 10, 50 = 10 to 100, 500 = 100 to 1K, 5000 = 1K to 10K, 50000 = 10K to 100K; blank = no data). Cowork's full report: `docs/research/cowork-report-2026-10-09-round2-checkup3.txt` (part A).

**Files:** `volumes-round2.csv` (105 phrases with their prompt set A to K; range, competition and top-of-page bids in INR per location: india, kerala, uae, qatar, saudi, obk = Oman + Bahrain + Kuwait); `raw/vol-*.csv` (the six 104-phrase runs: 15_15_33 India, 15_16_35 Kerala, 15_17_50 UAE, 15_18_46 Qatar, 15_19_38 Saudi Arabia, 15_20_54 Oman + Bahrain + Kuwait) and `raw/single-*.csv` ("odoo alternatives" on its own, 15_24_05 to 15_29_22, same order). Parsed with `parse.py` (this folder: `python3 parse.py raw ../../../prompts/cowork-keyword-planner-it-round2-2026-10-09.md volumes-round2.csv`); every one of the 105 phrases is in the files.

**Merges and renames:** Keyword Planner merged "odoo alternatives" into "odoo alternative" (so the two rows carry the same figures), and dropped the hyphen from four e-invoicing phrases (mapped back to the prompt's spelling in the CSV).

## Headline: two product searches at 1K to 10K, and the build phrases stay small

| Location | 10K to 100K | 1K to 10K | 100 to 1K | 10 to 100 | 0 to 10 | no data |
|---|---|---|---|---|---|---|
| India | 1 | 5 | 18 | 47 | 0 | 34 |
| Kerala | 0 | 1 | 7 | 59 | 4 | 34 |
| UAE | 0 | 1 | 6 | 61 | 3 | 34 |
| Qatar | 0 | 0 | 1 | 43 | 17 | 44 |
| Saudi Arabia | 0 | 1 | 2 | 52 | 14 | 36 |
| Oman + Bahrain + Kuwait | 0 | 0 | 2 | 46 | 18 | 39 |

**Every phrase at 100 or more anywhere** (India · Kerala · UAE · Qatar · Saudi · OBK; top-of-page bid high, India and UAE, in INR):

| Phrase | Set | India | Kerala | UAE | Qatar | Saudi | OBK | Bid India | Bid UAE |
|---|---|---|---|---|---|---|---|---|---|
| invoice generator | B | 10K to 100K | 1K to 10K | 1K to 10K | 100 to 1K | 1K to 10K | 100 to 1K | 53 | 714 |
| ai calling agent | B | 1K to 10K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 401 | 2,279 |
| ai receptionist | B | 1K to 10K (YoY +900%) | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 249 | 709 |
| quotation maker | B | 1K to 10K | 100 to 1K | 100 to 1K | 10 to 100 | 100 to 1K | 10 to 100 | 22 | 269 |
| zoho one pricing | A | 1K to 10K | 100 to 1K | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 109 | 487 |
| zoho books pricing | A | 1K to 10K | 100 to 1K | 100 to 1K | 10 to 100 | 100 to 1K | 100 to 1K | 58 | 412 |
| odoo alternative(s) | A | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 122 | 2,035 |
| odoo vs zoho | A | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | | |
| zoho alternative | A | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 218 | 1,225 |
| ai telecaller | B | 100 to 1K | 10 to 100 | 10 to 100 | 0 to 10 | 10 to 100 | 10 to 100 | 432 | |
| ai business analytics | B | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 133 | |
| ai proposal generator | B | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 127 | 570 |
| proposal software | B | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 183 | |
| quotation software | B | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 121 | 925 |
| whatsapp ai agent | B | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 135 | 767 |
| malayalam ai chatbot | B | 100 to 1K | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 29 | |
| web designers in calicut | G | 100 to 1K | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 101 | 488 |
| website designing company in calicut | G | 100 to 1K | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 94 | |
| website designers in kerala | G | 100 to 1K | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 134 | 259 |
| it amc dubai | E | 100 to 1K | 10 to 100 | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 448 | 1,315 |
| it support services dubai | E | 10 to 100 | 10 to 100 | 100 to 1K | 10 to 100 | 10 to 100 | 0 to 10 | | 1,501 |
| uae e-invoicing accredited service provider | I | 10 to 100 | 10 to 100 | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 520 | 1,051 |
| hire developers in india | F | 100 to 1K | 10 to 100 | 10 to 100 | 0 to 10 | 10 to 100 | 0 to 10 | 370 | |
| website cost calculator | H | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 86 | |
| it audit checklist | J | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 160 | |

**No data anywhere (34):** odoo vs custom erp, custom erp vs odoo, odoo implementation cost uae, odoo price uae, erp cost in uae, erp price dubai, custom erp cost, ai crm development, custom ai crm, ai erp development, ai receptionist for schools, malayalam voice bot, sales management software development, flutter app development company in kerala, mobile app development cost in uae, software solutions company in dubai, managed it services abu dhabi, arabic website design dubai, software development company in india for uae, indian software company in dubai, offshore development center in kerala, kerala software company in dubai, website making company in kerala, it support in calicut, it amc kerala, computer amc calicut, website development charges in kerala, next js development company in kerala, shopify development company in kerala, uae e-invoicing integration, e-invoicing integration erp uae, wps payroll software uae, audit trail accounting software india, tally to erp migration. Everything else is 10 to 100 at best (see the CSV).

## Verdicts against the IT plan (revision 2, `docs/research/it-services-2026-10-09/plan.md`)

The plan waited on round 2 for these rows. Push numbers follow the tracker: push 25 is the IT release, push 26 is logistics, so the IT plan's "push 26" items move to push 27.

**Confirmed or moved up**
1. **IT4 `zoho-pricing-india` (confirmed):** "zoho one pricing" and "zoho books pricing" are 1K to 10K in India and 100 to 1K in Kerala and the UAE (Zoho Books also in Saudi Arabia and Oman + Bahrain + Kuwait). Add a short UAE section (Zoho Books in AED, read on the day) to the planned India post. Push 27.
2. **B14 `custom-erp-vs-odoo-zoho` (rekey):** its keyword "custom erp vs odoo" has no data anywhere, and "odoo vs custom erp" none either. The measured wordings are "odoo alternative" (100 to 1K India; top UAE bid ₹2,035), "zoho alternative" (100 to 1K India) and "odoo vs zoho" (100 to 1K India). Change B14's keyword to "odoo alternative" and retitle it around that wording on the same URL, for example "Odoo Alternatives: Custom ERP, Zoho or Tally for Growing Firms". Push 27 (B14 is young, published 7 Oct, so a retitle costs little). Never imply an Odoo or Zoho partnership.
3. **IT16 (AI receptionist) and IT17 (AI voice agents), posts moved up:** "ai receptionist" is 1K to 10K in India and up 900% year on year; "ai calling agent" 1K to 10K (bid ₹401); "ai telecaller" 100 to 1K (bid ₹432). Proof: Xale's AI telecaller in xale.in's own words; the AI receptionist we have in place for Skymark Education (reported by our team). IT17 uses the "AI calling agent" wording. Months 2 to 3 instead of later.
4. **IT18 (quotations and invoices from your CRM):** keyword "quotation software" (100 to 1K India, bid ₹121); "proposal software" and "ai proposal generator" are 100 to 1K too. No "AI" in it unless G27e says a model drafts ReelsBuddy's quotations.
5. **IT5 `uae-e-invoicing-integration` (re-angled):** the integration wordings have no data; "uae e-invoicing accredited service provider" is 100 to 1K in the UAE (bid ₹1,051 there). IT5 becomes a buyer's guide to Accredited Service Providers and how a business's own software connects to one. We are not an ASP: the post must never suggest we are.
6. **IT29 IT audit checklist (confirmed):** 100 to 1K India (bid ₹160).

**Gates that fail (no page)**
- **AI voice agent page:** the plan opens it on "a build phrase at 100 to 1K"; "ai voice agent development" and "ai voice agent company" are 10 to 100. The AI automation page stays its home.
- **Accounting software development page:** every build phrase is 10 to 100 ("custom accounting software", "accounting software development company", "custom billing software", "multi branch accounting software").
- **Module pages** (sales, projects, HR, documents, commission, budget): 10 to 100 or no data.
- **Next.js page (D60):** "next js development company in kerala" has no data.
- **AI CRM and AI ERP pages:** no data ("ai crm development", "custom ai crm", "ai erp development"); they stay sections on the CRM and ERP pages.
- **Calicut IT support wording:** "it support in calicut", "it amc kerala" and "computer amc calicut" have no data, which backs keeping the IT support page's title.
- **UAE long tails for `.ae` (D42):** the Dubai web and software wordings are 10 to 100. "it amc dubai" and "it support services dubai" reach 100 to 1K in the UAE, but they ask for on-site support, which needs a UAE presence: a `.ae` question, not a marketlube.in page.
- **IT26 audit-trail post:** no data; back to reserved. IT22 (WPS payroll) keeps its round 1 wording; "wps payroll software uae" has no data.

**Small changes to make in the next IT push (27)**
- **Calicut web wordings:** "web designers in calicut", "website designing company in calicut" and "website designers in kerala" are each 100 to 1K in India and Kerala (bids ₹94 to ₹134). Use each once, naturally, on `/web-design-company-calicut` (an FAQ question or the summary) and the web pillar. "website making company in kerala" has no data.
- **AI automation page:** a WhatsApp AI agent FAQ ("whatsapp ai agent", 100 to 1K India, bid ₹135).
- **C24 refresh:** "hire developers in india" (100 to 1K India, bid ₹370) as an H2 wording.

**Ideas measured, not planned yet**
- **"malayalam ai chatbot":** 100 to 1K in India and in Kerala. The founder confirmed on 9 Oct that Xale's AI chatbot answers in Malayalam (round 3), so it is in the AI agents plan (push 27).
- **"website cost calculator":** 100 to 1K India. A calculator on `/pricing` built from `prices.ts` could answer it; a later build, after push 27.
- **"invoice generator" (10K to 100K India) and "quotation maker" (1K to 10K):** free-tool searches with low bids (₹53 and ₹22). Not ours unless we ship a free tool, and the results are held by large SaaS brands.

**AI agent searches, now marketlube.in's too (founder, 9 Oct, about 16:10: "you can talk about getting ai agents in marketlube as well"):** "ai calling agent" and "ai receptionist" (1K to 10K each in India), "ai telecaller" (100 to 1K), "whatsapp ai agent" and "ai business analytics" (100 to 1K) were read as product searches for xale.in; the founder lets marketlube.in chase them as well. He also confirmed the Malayalam proof: Xale's AI chatbot answers owners' questions on sales, call and CRM data in Malayalam ("malayalam ai chatbot", 100 to 1K in Kerala). Both are being planned as push 27 (`docs/research/it-founder-answers-2026-10-08.md`, round 3; workflow ai-agents-plan, 9 Oct 16:12).
