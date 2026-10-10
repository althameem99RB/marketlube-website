You are working in Althameem's Chrome for Marketlube (https://marketlube.in), a growth partner in Calicut (Kozhikode), Kerala. Job: two read-only checks for our AI agents work, so Claude Code can lock the title of /services/ai-automation and decide whether AI agents need a page of their own. Part A, signed in, about 10 minutes: Search Console and Bing on that page. Part B, signed out: record what Google India shows for 20 AI agent searches. Report exact observations with the date and time.

ACCOUNTS: Search Console and Bing Webmaster Tools on althameem99@gmail.com (Search Console: the domain property marketlube.in). Part B uses no account.

RULES (follow strictly)
- Read-only, with one exception: Part A step 2's single Request indexing, and only if the page isn't on Google. Don't change any setting, submit a sitemap or remove a URL.
- If a page asks for a password or a 2-step code, stop and ask Althameem.
- Never click a phone number, an email address, a WhatsApp or wa.me link, an ad, a map pack's Call or Directions button, or any form. Open a result only when you need to see what kind of page it is.

PART A, SIGNED IN (Search Console, then Bing)
1. Search Console > URL Inspection: https://marketlube.in/services/ai-automation . Write down: whether it says "URL is on Google", and the exact status line; the last crawl (date and time); crawled as; the referring sitemaps; the referring pages; the user-declared and Google-selected canonical.
2. If it is NOT on Google, and Search Console doesn't show that indexing was requested in the last 7 days: press Request indexing once, and write down the time and the message. If it is on Google, don't request.
3. Search Console > Performance > Search results, last 28 days. Add + New > Page > Exact URL: https://marketlube.in/services/ai-automation . Write down total clicks, total impressions, average CTR and average position. Then open the Queries tab and write down the top 10 queries with their clicks, impressions, CTR and position.
4. In the same report, with the same page filter, add + New > Query > Custom (regex): kerala|calicut|kozhikode . Write down clicks, impressions, CTR and average position. Then remove both filters.
5. Bing Webmaster Tools > URL Inspection: https://marketlube.in/services/ai-automation . Write down whether Bing has indexed it and any reason it gives. Don't submit anything.

PART B, SIGNED OUT (Google India)
HOW
- Use a Chrome window where no Google account is signed in: an Incognito window if you're allowed to run there, or a second Chrome profile with no Google sign-in. Go to https://www.google.co.in/ and don't sign in.
- If neither is possible, stay signed in and use Google's "not personalised" view (as on 9 Oct), or add &pws=0 to each search's address. Say at the top of your report which method you used.
- Write down the location Google shows at the foot of the results page (it should be Kozhikode or Calicut, Kerala). Don't change any device or account setting.
- Type each search exactly as written. About one search a minute, at most 15 in a sitting, then a break of at least an hour. If Google shows a CAPTCHA or "unusual traffic", stop, note where you stopped, and continue later or the next day. Searches 1 to 8 matter most.
- For every search, read page 1 and record:
  a. the date and time (IST);
  b. whether a map pack shows (and whether Marketlube is in it), whether an AI Overview shows and which websites (domains) it lists as sources (open its source list only to read it), and how many ads show at the top;
  c. for each of the 10 organic results (ignore ads): position, domain, the full URL, the page type (directory or listing site; list or "top N" article; firm home page; firm service or city page; product or software page; guide or blog post; Meta or WhatsApp page; consumer chat app; LinkedIn or media; other), and whether the result's title contains the word "agent" (yes or no);
  d. marketlube.in's position and URL, and xale.in's, or "not in top 10";
  e. the first four "People also ask" questions, if the box shows.

THE SEARCHES
1. ai agent development company in kerala
2. ai automation company in kerala
3. ai development company in kerala
4. ai chatbot development company in calicut
5. ai chatbot development company in kerala
6. ai development company
7. ai agent development company
8. ai chatbot development company
9. ai calling agent
10. ai receptionist
11. malayalam ai chatbot
12. ai voice agent kerala
13. malayalam ai voice agent
14. ai calling agent price in india
15. ai receptionist india
16. whatsapp ai agent
17. ai voice agent development company
18. ai agent development company india
19. ai telecaller
20. ai automation agency kerala

REPORT BACK
1. Part A: each step's readings, with Search Console's and Bing's status lines word for word, and whether you requested indexing (with the time and the message).
2. Part B: the method you used (signed out, "not personalised" or &pws=0) and the location Google showed.
3. One table per search with the 10 results (position | domain | URL | page type | title says "agent"), plus the map pack, AI Overview, sources and ad count line, marketlube.in's and xale.in's positions, and the "People also ask" questions.
4. Anything that blocked you, any result in Malayalam, and anything unusual.
5. Save the Part B results to Downloads as a CSV named ai-agents-google-2026-10.csv, and end with a section titled "PROMPT FOR CLAUDE CODE" that names the file and gives Part A's readings, then all the results as CSV text: search, date, time_ist, method, map_pack, marketlube_in_pack, ai_overview, ai_overview_sources, ads_top, position, domain, url, page_type, title_says_agent, marketlube_position, xale_position.
