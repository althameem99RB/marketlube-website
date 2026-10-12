You are working in Althameem's signed-in Chrome for Marketlube (https://marketlube.in), a growth partner in Calicut (Kozhikode), Kerala. Job: in Google Search Console, measure whether marketlube.in competes with xale.in in Google Search, and report the numbers. Xale CRM (https://www.xale.in) is made by Xale Private Limited and built by the team behind Marketlube; the two sites should not rank for the same searches.

WHEN TO RUN: twice, with the same steps both times.
- RUN 1, now: the baseline, before the "Xale as the platform" release goes live on marketlube.in.
- RUN 2, 28 days after that release goes live (Althameem or Claude Code gives the date).
Write at the top of your report which run this is: BASELINE or DAY 28.

ACCOUNT AND PROPERTIES: Google Search Console on althameem99@gmail.com. Two properties, picked from the property list at the top left:
- marketlube.in (the Domain property, sc-domain:marketlube.in)
- xale.in (a Domain property, sc-domain:xale.in, or a URL-prefix property such as https://www.xale.in/)
If xale.in is not in the property list of althameem99@gmail.com: do the marketlube.in steps, then STOP and ask Althameem which Google account holds xale.in. Do not switch or sign in to another account by yourself, and do not add or verify a property.

RULES (follow strictly)
- Read only. Change no setting in either property: no users, no ownership, no sitemaps, no removals, no associations, no email preferences.
- No "Request indexing". Do not open URL Inspection at all.
- Filters, date ranges, the Compare view and "Rows per page" are fine: they change nothing for the property. Export > Download CSV is fine too.
- Never click phone, email or WhatsApp links, on any page.
- If a page asks for a password or a 2-step code, stop and ask Althameem.
- Report what Search Console shows. Do not round, estimate or fill a gap. Where there is no data, write "no data".

THE FOUR VIEWS (Performance > Search results, search type Web, all four boxes switched on: Total clicks, Total impressions, Average CTR, Average position)
- VIEW A: Date "Last 28 days", Country = India
- VIEW B: Date "Last 28 days", no Country filter (all countries)
- VIEW C: Date "Last 7 days", Country = India
- VIEW D: Date "Last 7 days", no Country filter (all countries)
For each date range, write down the first and the last date Search Console shows (its data runs a few days behind today).

THE QUERY FILTER (used on both sites): add a filter > Query > "Custom (regex)" > "Matches regex", and type:
xale|crm|study abroad|academy|telecaller
This also catches "whatsapp crm" and "ai crm", because both contain "crm". In your tables, mark each row that contains "whatsapp crm" with W and each row that contains "ai crm" with AI. Set "Rows per page" to 500 so the whole list shows.

STEPS

PART 1: marketlube.in

1. Queries. Apply the query filter. In each of the four views, list every query in the Queries tab with its clicks, impressions, CTR and average position. If a view has no rows, write "no data".

2. The page that ranks. In VIEW A and in VIEW B only: for each query from step 1, change the Query filter to "Exact query" with that query, open the Pages tab, and write down the page with the most impressions and its position. If a second page also has impressions, list it too. Then go to the next query. If a view has more than 60 queries, do this for the 60 with the most impressions, and say that you stopped at 60. Put the regex filter back when you finish.

3. Seven pages. Remove the Query filter. For each page below, add a filter > Page > "Exact URL", and in each of the four views report the page's total clicks, impressions, CTR and average position, then its queries (up to 25, most impressions first) with the same four numbers. Remove the page filter before the next page.
   https://marketlube.in/case-studies/xale
   https://marketlube.in/blog/whatsapp-crm-guide
   https://marketlube.in/blog/ai-in-crm
   https://marketlube.in/blog/crm-implementation
   https://marketlube.in/blog/scalable-crm-lessons-xale
   https://marketlube.in/blog/zoho-crm-vs-custom-crm
   https://marketlube.in/services/crm-development

PART 2: xale.in (switch the property at the top left)

4. Queries. Apply the same query filter. In each of the four views, list every query with its clicks, impressions, CTR and average position. If a view has more than 200 rows, list the 200 with the most impressions and give the total number of rows.

5. The page that ranks. In VIEW A and in VIEW B only, the same way as step 2: the page with the most impressions for each query, and its position. If a view has more than 60 queries, do the 60 with the most impressions, plus every query that also appeared on marketlube.in in step 1 (you need those for Part 3).

6. Brand queries, 28 days against the 28 days before. Remove the regex filter. Set Date > Compare > "Compare last 28 days to previous period". No Country filter. Then, one at a time, add a filter > Query > "Exact query" for each of these four, and report clicks, impressions, CTR and average position for both periods, and the page that ranks:
   xale
   xale crm
   xale crm pricing
   xale crm review
   Then do the same four once more with Country = India. Write "no data" where a query has none.

PART 3: where both sites appear

7. From steps 1, 2, 4 and 5, make one table for VIEW A and one for VIEW B: every query that has at least one impression on both sites. For each row give the query, marketlube.in's page and position, xale.in's page and position, and which site is higher (the smaller position number is higher). If no query appears on both sites, write "no shared queries" for that view.

REPORT BACK (plain text, tables as text with one row a line)
1. At the top: BASELINE or DAY 28, today's date, the Google account used, the exact name of each property as Search Console shows it, and the first and last date of the 28-day range, the 7-day range and the previous 28-day period.
2. Part 1, step by step: the query tables for views A, B, C and D; the ranking pages for views A and B; the seven pages, each with its four views.
3. Part 2, step by step: the query tables for views A, B, C and D; the ranking pages for views A and B; the brand queries for both periods, all countries and India.
4. Part 3: the two shared-query tables, with which site is higher in each row, and one line under each: how many shared queries, on how many marketlube.in is higher, on how many xale.in is higher.
5. What you could not do and why (a property that was missing, a table that was too long, a step that asked for a sign-in), and the file name of any CSV you downloaded.
6. End with a section titled "PROMPT FOR CLAUDE CODE" that holds the whole report, so it can be saved as docs/research/xale-platform-2026-10-12/overlap-baseline.md (run 1) or overlap-day-28.md (run 2).
