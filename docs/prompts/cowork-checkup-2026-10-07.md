You are working in Althameem's signed-in Chrome for Marketlube, a growth partner in Calicut (Kozhikode), Kerala. The website is https://marketlube.in (live since 2 Oct 2026, built and maintained by Claude Code). Today all 63 blog posts are published. New pages: /services/ai-automation and /services/saas-explainer-videos. Vercel is now on the Pro plan.

Your job: check everything below, fix what is safe to fix, and report back. Work through the sections in order. Write down exact numbers and dates as you go.

ACCOUNTS (switch Google accounts with the account menu at the top right; never create a new account)
- Google Business Profile: 123althuy@gmail.com
- Google Search Console: althameem99@gmail.com (sole verified owner)
- Google Analytics 4: althameem99@gmail.com (property "Marketlube (marketlube.in)", G-JERLB36VT0)
- Microsoft Clarity: project "marketlube.in" (ID yra65ahd0u). Most likely althameem99@gmail.com; if not, try the other signed-in accounts and tell me which one owns it.
- Bing Webmaster Tools: the site was imported from Search Console, so most likely the althameem99@gmail.com sign-in. Tell me which account it is.
- Vercel: team "RB" (Pro plan).

RULES (follow strictly)
- Do NOT change the Google Business Profile name. It stays "Marketlube | Digital Solutions".
- Before saving any Business Profile change, check whether Google warns that it needs re-verification. If it does, do not save. Report it instead.
- No payments, purchases, paid plans or upgrades anywhere.
- Do not delete anything unless this prompt says so and Althameem confirms in chat first.
- Do not message clients, post reviews or reply to reviews.
- Search Console "Request indexing" has a daily limit (about 10 per property). Stop when Google says the quota is reached.
- If a page asks for a password or 2-step code, stop and ask Althameem.

1. GOOGLE SEARCH CONSOLE (domain property marketlube.in, plus the URL-prefix property https://www.marketlube.in/)
a. Sitemaps: resubmit https://marketlube.in/sitemap.xml. Report the status and "discovered URLs" for each child sitemap. There should be 7: pages, services, industries, locations, work, case-studies, blog. The blog sitemap should list 70 URLs and about 154 in total.
b. Pages report: indexed vs not-indexed counts, every "why not indexed" reason with its count, and 2 example URLs per reason.
c. URL Inspection, then "Request indexing", in this order, until the quota runs out:
   1 https://marketlube.in/
   2 https://marketlube.in/services/packaging-design
   3 https://marketlube.in/services/web-development
   4 https://marketlube.in/services/ai-automation
   5 https://marketlube.in/services/saas-explainer-videos
   6 https://marketlube.in/services/ai-video-production
   7 https://marketlube.in/services/custom-software-development
   8 https://marketlube.in/services/crm-development
   9 https://marketlube.in/digital-marketing-agency-kerala
   10 https://marketlube.in/blog/digital-marketing-agencies-kerala
   11 https://marketlube.in/blog/fssai-labelling-requirements
   12 https://marketlube.in/case-studies/clarix
   For each, report: indexed or not, last crawl date, Google-selected canonical, any errors.
d. Performance, last 7 days and since 2 Oct 2026: the top 50 queries (clicks, impressions, CTR, position) and the top 25 pages. Then filter queries containing each of these words and list every match: packaging, package, label, pouch, box, product design, fssai, website, web design, web development, ai, video, crm, erp, software, marketing, calicut, kozhikode, kerala. Export CSVs if you can and give the key rows in your reply.
e. Enhancements and experience: breadcrumbs, videos (the video indexing report, especially /services/saas-explainer-videos and /ai-videos), FAQ, Core Web Vitals, HTTPS. Report every error or warning.
f. Settings: list all ownership verifications. One unused google-site-verification token exists. Tell me which TXT value it is. Do not delete anything in DNS: Althameem decides. Keep the one that starts KwoCOBNcKD.

2. BING WEBMASTER TOOLS
Report sitemap status, indexed pages, crawl errors, IndexNow submissions received (we sent 41 URLs today at 09:28 UTC) and any AI or Copilot performance data. Resubmit the sitemap if it isn't "Success".

3. GOOGLE BUSINESS PROFILE (name stays as it is)
a. Report the current values of: name, primary and secondary categories, phone numbers, address, website link, hours, description, services list, products, photo count, review count and rating, and the "ask for reviews" link (give me the link).
b. Safe updates (only if no re-verification warning appears):
   - Website and booking links: keep the existing links with UTM tags. Only confirm they point to https://marketlube.in/ and report them exactly.
   - The profile already has 13 services. Make sure these exist (add only the missing ones), each with a short description: Packaging design; Website development; AI automation; SaaS explainer videos (three videos from ₹10,000); AI video production; CRM and ERP development; Performance marketing; SEO; Social media marketing; Branding; Video production.
   - Add one Update post: "New on marketlube.in: AI automation and SaaS explainer videos (three for ₹10,000)", linking https://marketlube.in/services/saas-explainer-videos
c. Categories: report the current ones, and whether Google offers a category for packaging design (for example "Packaging company" or "Graphic designer") and for software ("Software company"). Don't change categories: just report.
d. Mismatches to report, not to change: the profile's phone 085903 45332 vs the website's +91 90616 63675, and the profile's address ("1414, 4th floor, HiLITE Business Park, HiLITE City, Bypass, Thondayad") vs the website's ("P1, 4th Floor, HiLITE Business Park, Kozhikode, Kerala 673014"). For each, tell me whether Google says a change would need re-verification.

4. GOOGLE ANALYTICS 4 (property for marketlube.in)
a. Admin > Data display > Channel groups > "Marketlube channels" > channel "AI assistants": change the condition "Source matches regex" to exactly:
^(.*\.)?(chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|bard\.google\.com|copilot\.microsoft\.com|claude\.ai|meta\.ai|chat\.deepseek\.com|grok\.com)$
Add an OR condition: "Medium exactly matches ai-assistant". Save, then confirm what it shows.
b. Data streams: if the web stream URL is https://www.marketlube.in, change it to https://marketlube.in
c. Data filters: report whether the "Internal traffic" filter is Testing or Active. Do not change it: just report.
d. Report the last 7 days: sessions by channel, top 15 landing pages, key events (whatsapp_click and any others) with counts, and any AI assistant traffic.

5. MICROSOFT CLARITY (project "marketlube.in")
Last 7 days: sessions, pages per session, scroll depth, the top 15 pages, and every rage click, dead click, quick back or JavaScript error insight with the page it happens on (mobile and desktop separately). Look at 5 mobile recordings on the home page and on /services/packaging-design, and describe anything that looks broken or confusing. Confirm masking is still "Balanced".

6. RANK CHECK (Google India, signed-out or incognito window, ideally with location Kozhikode or Kerala)
For each search, report: Marketlube's position (1 to 50, or "not in top 50"), which of our URLs ranks, whether an AI Overview shows and whether it mentions Marketlube, and the top 3 results.
- digital marketing agency in calicut / in kozhikode / in kerala
- best digital marketing agency in kerala
- performance marketing agency in calicut
- seo company in calicut
- website development company in kerala / in calicut
- web design company calicut
- custom software development company kerala
- crm development company kerala
- erp software development company kerala
- ai automation company in kerala
- ai video production company in kerala
- saas explainer video company
- explainer video company kerala
- packaging design company in kerala / packaging design agency kerala / packaging design company calicut
- product packaging design india
- label design company kochi
- fssai label design
- branding agency calicut
- education marketing agency kerala
- video production company calicut
- marketlube / xale crm / reelsbuddy
If ChatGPT or Perplexity is signed in, also ask them "best digital marketing agency in Kerala", "packaging design agency in Kerala" and "AI video production company in Kerala", and note whether Marketlube is named.

7. DIRECTORIES AND REVIEW SITES (free profiles only)
For TechBehemoths, Clutch, GoodFirms, DesignRush and Sortlist: report whether a Marketlube profile exists and how complete it is. Create or complete free profiles with: name "Marketlube", website https://marketlube.in, phone +91 90616 63675, address "P1, 4th Floor, HiLITE Business Park, Kozhikode, Kerala 673014", founded 2022. Services: digital marketing, SEO, packaging design, branding, website development, custom software and CRM, AI automation, AI video production, video production. On TechBehemoths, tick "AI Video Generation", "Packaging Design" and "Web Development" if they exist. Give me each profile URL. Stop at any paid step.

8. VERCEL (team "RB", Pro plan)
Report this billing cycle's Usage numbers: CDN requests, data transfer, function invocations and CPU, build minutes, and on-demand spend. Report what the $5 spend-management setting does: notify only, or pause projects. Don't change it: just report. Also report whether Flat Rate CDN is on, which build machine marketlube-redesign uses, and that the cron job /api/publish-tick is listed.

WHEN YOU FINISH, reply with two parts:
PART 1, for Althameem: a short plain-English summary of what you checked, what you changed, and what needs his decision.
PART 2, a prompt for Claude Code, in one fenced code block that starts with "PROMPT FOR CLAUDE CODE (from Cowork, <date and time IST>)". In it, put everything Claude Code needs to act without asking you:
- every number above, section by section
- every not-indexed URL and its reason
- the full rank-check table
- the Search Console query rows for packaging, website and AI words
- the Business Profile's current values (including the exact UTM links and categories), and what you changed
- which account owns Clarity and Bing
- profile URLs created
- anything you couldn't do and why
- the exact decisions needed from Althameem
Keep the facts exact (copy numbers and URLs as shown). No guesses: write "not checked" where you didn't check.
