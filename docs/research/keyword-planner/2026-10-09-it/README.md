# Google Keyword Planner: IT services, 8 Oct 2026 (Cowork run)

**Source:** Claude Cowork in the founder's Chrome ran `docs/prompts/cowork-keyword-planner-it-2026-10-09.md` on 8 Oct 2026, 22:51 to 23:28 IST. Google Ads account "Marketlube | Digital Solutions" (ID 319-927-7100, signed in as 123althuy@gmail.com). Google search only, **1 Sep 2025 to 31 Aug 2026**. The account has no ad spend, so volumes are **ranges, not counts**; the CSVs carry midpoints: `0` = 0 to 10, `50` = 10 to 100, `500` = 100 to 1K, `5000` = 1K to 10K, `50000` = 10K to 100K (blank = no data). Historical metrics were locked to **all languages**; the Discover runs are English. Bids are INR. Cowork's full report is in the chat of 8 Oct 23:3x (summarised below).

## Files
- `keyword-list.csv` / `.txt`: the 708 phrases sent, with group and service.
- `volumes-708.csv`: **the main table**: every phrase with its range, competition, top-of-page bids and YoY change in six locations (india, kerala, uae, qatar, saudi, obk = Oman + Bahrain + Kuwait together). Keyword Planner merged 16 near-twins on paste; Cowork ran them separately (the `extra-*` files), so all 708 have figures.
- `discover-ideas.csv`: 13,207 keyword ideas from two seed sets (websites and software; ERP, CRM, AI and IT) in Kerala, India, the UAE and "gcc5" (Qatar, Saudi Arabia, Oman, Bahrain and Kuwait together), with a rough `buyer_guess` (regex only: many "buyer?" rows are product or informational searches such as "crm" or "ai chatbot"; classify before use).
- `raw/`: the 21 exports renamed by run (`vol-<loc>`, `extra-<loc>`, `disc1-<loc>`, `disc2-<loc>`, `arabic-...`), UTF-16 tab-separated with two title lines. Originals stay in `docs/proposals/` (the 22_51_57 file duplicates RUN 1 India).

## Headline numbers
| Location | 10K to 100K | 1K to 10K | 100 to 1K | 10 to 100 |
|---|---|---|---|---|
| India | 11 | 72 | 177 | 202 |
| Kerala | 0 | 13 | 86 | 356 |
| UAE | 0 | 23 | 73 | 349 |
| Qatar | 0 | 0 | 17 | 313 |
| Saudi Arabia | 0 | 3 | 26 | 336 |
| Oman + Bahrain + Kuwait | 0 | 1 | 18 | 337 |

- **Kerala, 1K to 10K:** web design company in kerala (and website design/designing), web design company in kochi, crm software, erp software, erp system, it company, it companies in kochi and in calicut, software company in kochi, software companies in kochi. The "it companies" and "software companies" searches are largely job seekers (bids ₹1 to ₹50).
- **UAE, 1K to 10K:** web design / web development / website design / website development (company, agency, developers) in Dubai, app and mobile app development company in Dubai and the UAE, software company in Dubai, it company in Dubai, crm software, erp software, erp system, **e-invoicing UAE**, software company near me. Bids ₹500 to ₹1,700 for web, ₹1,200 to ₹5,500 for apps: the most valuable clicks in the set.
- **Qatar:** nothing above 100 to 1K; web design company in doha/qatar, web development company in qatar, software and it company in qatar, crm, erp and odoo at 100 to 1K.
- **Saudi Arabia:** crm software, erp system and software company at 1K to 10K; mobile app development, web design and development in Riyadh, whatsapp chatbot at 100 to 1K.
- **India, 10K to 100K:** web development company, website development company, website developers, software company (and near me), it company (and near me), crm software, erp software, erp system, billing software.
- **No data in any location (242 phrases):** most "custom ... development", "bespoke", "crm/erp development company in <city>", "odoo implementation partner", "zoho crm partner", "ai crm/erp in <place>", "saas development company in <place>" phrasings. Buyers say "software company", "web design company", "crm software", "erp system", not "custom erp development".
- **Arabic (UAE + Qatar + Saudi together):** شركة برمجيات (software company) and الفاتورة الإلكترونية (e-invoice) 1K to 10K; website design, programming, ERP, CRM, accounting and invoicing software, app programming 100 to 1K each.
- **Google Trends (relative, per line):** UAE "odoo" 70 against "erp software" 8; Saudi "odoo" 69; Kerala "software company" 61, "web design" 52, "website development" 15.
