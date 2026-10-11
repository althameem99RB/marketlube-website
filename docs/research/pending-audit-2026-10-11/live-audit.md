# Live audit: marketlube.in against what we claim

Checked 11 Oct 2026, 01:31 to 01:53 IST, with curl only (0.25 s or more between requests to marketlube.in, 2.2 s for other hosts; no mailto, tel, sms or WhatsApp links requested; no browser). Repo state compared: `redesign/midnight` 959ec13, which is the live content of 10 Oct 18:07 (5167388, deployed as e06db19) plus three tracker-only commits (`git diff --stat 5167388..HEAD`: docs/TASKS.md, docs/CUTOVER-RUNBOOK.md, one prompt). Raw evidence (headers, bodies, TSVs, scripts) is in `scratchpad/pending-audit/live/` and `scratchpad/pending-audit/live-scripts/`.

## 1. Problems

### Off our site (waiting on others or on the founder)

**P1. zajel.com still tells search engines it lives at localhost** (O1, D14, G29g; checked 01:45 IST)
- https://zajel.com/ answers 200 but its canonical is `http://localhost:3000`, and og:url, og:image and the JSON-LD `url` are on localhost too.
- https://zajel.com/robots.txt says `Host: http://localhost:3000` and `Sitemap: http://localhost:3000/sitemap.xml`.
- https://zajel.com/sitemap.xml lists 26 URLs, every one on `http://localhost:3000`.
- Still open from the same list: https://www.zajel.com/ serves a duplicate (200, no redirect); http://zajel.com/ timed out after 20 s; https://zajel.ae/ fails TLS ("unrecognized name"); /Home/Index gives 404; the home page has 2 H1s; the "ChatGPT-Image" file name is still used; there's no "Customs Submission" link; and there's no Marketlube credit.
- Fix: ZAJEL's deployer works through `docs/prompts/zajel-site-fixes-2026-10-07.md` items 1 to 9. The first one is setting the site URL variable to https://zajel.com and rebuilding. The founder first has to answer D14 (who deploys). Posts W7 and W10, the ZAJEL re-shoot (N23) and push 26's logistics proof are blocked until then.

**P2. The DiYES admissions page still has every item on its fix list** (G19; https://admission.diyesinternational.edu.in/, checked 01:46 IST)
- No canonical, and the Search Console tag is the placeholder `REPLACE_WITH_SEARCH_CONSOLE_CODE`.
- /robots.txt and /sitemap.xml both give 404.
- The og:image `/og-share-image.jpg` gives 404, so link previews have no image. `/story-video-poster.jpg` also gives 404.
- There's no JSON-LD and no privacy link, and the meta description still says "Toddler through Grade 5".
- The server sends only 6 KB of HTML, so the page is still rendered in the browser.
- Fix: the founder either says go and gives us repo access, or sends `docs/research/diyes-landing.md` §7 to whoever deploys the page.

**P3. accounts.marketlube.in is still open to search engines** (O2; checked 01:46 IST)
- https://accounts.marketlube.in/ answers 200 to anyone ("Easy Accounts", nginx). It sends no X-Robots-Tag and has no robots meta.
- /robots.txt gives 404.
- Fix: the app's owner adds a login redirect, an `X-Robots-Tag: noindex` header and a robots.txt Disallow. The founder then files a removal in Search Console.

**P4. lalsons.marketlube.in is still indexable under our domain** (D9)
- https://lalsons.marketlube.in/ answers 200 (Vercel, title "Lalsons") with no robots meta and no canonical.
- Fix: the founder decides D9. We recommend noindex, or moving the page off our domain.

**P5. yesjay.in's credit still points at Instagram** (G20)
- https://www.yesjay.in/ answers 200, and its "Powered By" link goes to https://www.instagram.com/marketlube/ instead of marketlube.in.
- Fix: a friendly ask to Yesjay (G20). Related: the founder asked on 10 Oct 08:21 UTC (session 5458f02f) "have we published yesjay website?". https://marketlube.in/case-studies/yesjay is live (200, indexable, in the case-studies sitemap), and K24 (its moving preview is off) is still open.

### On marketlube.in

**P6. Pages held out of Google are still linked from site-wide lists** (D53k, default yes, to ship in push 24b-2, which is building now and not live)
- The footer links Kochi, Qatar and Riyadh on all 189 pages checked (179 of them indexable).
- In `<main>`, 15 indexable pages link the held market pages: `/`, `/about`, `/blog/category/playbooks` ("Marketing in Kochi →" in the topic intro), `/case-studies/branding/tagus-global` ("Saudi Arabia" to Riyadh), the "other markets" rail on `/digital-marketing-agency-kerala`, `-dubai` and `-gcc`, and the markets list on 8 indexable industry pages.
- The four held industries (healthcare, jewellery, beauty and wellness, fashion and textiles) are linked from `/` and `/industries` (the grids), `/ai-videos` (the "Fashion & Textiles" chip on the Once, she stitched film), `/work/tejori-social` and `/work/tailor-on-wheels-social` ("More in …" and the side chip), and the "Industries" list in 11 posts. The posts are click-to-whatsapp-ads-guide, clinic-marketing-kerala, cost-per-lead-benchmarks-india-uae, digital-marketing-cost-kerala, how-to-choose-digital-marketing-agency, jewellery-wedding-season-marketing, local-seo-calicut-google-map-pack, meta-ads-vs-google-ads-kerala, packaging-design-kerala-gulf, product-label-design and short-form-video-formats-gulf.
- No rule in the live code is broken: LinkedText holds back only posts that aren't public yet and buyer pages below their gate, and the lint checks only /work's "Real work" grid. This is D53k's rule, which isn't live yet.
- Fix: push 24b. Its plan's curl check (plan §24b-2) names only `/`, the Kerala page, `/industries/real-estate`, `/about` and the Tagus study. Add `/blog/category/playbooks`, `/ai-videos`, `/work/tejori-social`, `/work/tailor-on-wheels-social` and one post (for example `/blog/clinic-marketing-kerala`) to its verify list.
- The same check still lists `/services/app-development` as held, but that page has been indexable since push 25 (in sitemap-services, `index, follow`). Its links must stay.

**P7. HSC is still shown without the partner disclosure on 5 indexable pages** (24b-6, building)
- The pages are `/industries/fmcg-food-brands`, `/services/ecommerce-development` ("More e-commerce development work"), `/work`, `/work/defzen-projects-social` ("Next project") and `/work/furnixr-ecommerce` ("More work").
- None of them prints the partner line in `<main>`. On the FMCG page, the only "partner" is "trade partners".
- Fix: 24b-6's widened lint ("any HSC mention in `<main>` of an indexable page") should catch all five. Check them in 24b's verify.

**P8. /services/ui-ux-design prints prices without the tax line**
- https://marketlube.in/services/ui-ux-design says "₹1.5–6 lakh" and "between AED 7,000 and AED 30,000" with no "before GST or VAT" line.
- The IT plan (§14, rule 2) says "Tax line everywhere a price shows". The other 8 IT pages and /pricing carry it.
- Fix: in a later push, add the plan's `TAX_LINE` sentence to that cost FAQ in `src/content/services.ts`.

**P9. K25 is still live: "See all 6 brand studies" counts the Welt proposal**
- The line shows on https://marketlube.in/case-studies and https://marketlube.in/services/branding. There are 5 published brand studies, and Welt is a noindex proposal.
- Fix: N27 (count launched brands only).

**P10. D38 is still on its default: AED amounts with no VAT note on 23 pages**
- 39 indexable pages print an AED amount. 16 of them say VAT (the IT pages and /pricing, since push 25). The other 23 don't: `/`, the Dubai and GCC pages, performance, social, SEO, branding, packaging, SaaS videos, UI/UX, four industry pages and nine posts. Some posts' AED figures are third-party benchmarks, not our prices.
- This isn't a fault: D38's "Now: no note" is the default. It's listed so the founder can decide. We recommend "excl. UAE VAT where applicable" beside our own AED prices.

### Tracker notes found while checking (docs/TASKS.md)

- **N17 is stale.** It says B3 is "planned Thu 29 Oct", but B3 (`freelancer-vs-agency-kerala`, "Consultant, Freelancer, Agency or In-House in Kerala?") is dated 2026-10-14 in `src/content/blog`. The same date is in SEO-BLOG-PLAN line 52 and drafts/README line 15. Fix: close or re-date N17.
- **N11 won't happen on its date.** It says B1 is "planned Thu 15 Oct", but B1 exists only as `docs/drafts/nextjs-vs-wordpress-kerala-business.md`, not in `src/content/blog`, so nothing publishes it on 15 Oct (CP1 has that day). Fix: schedule it within D61's pace rule, or re-date N11.
- **N4 has passed its deadline.** It was due "before the first consultant post" (10 Oct), but `vercel.json` still runs the tick at `0 4 * * *` (09:30 IST). Posts still go public at 09:00 by the rule in `src/lib/publish.ts`, and lists catch up through the hourly revalidation or the 09:30 tick. Fix: change the schedule to `30 3 * * *`, or drop N4.
- **"At a glance" is slightly off.** It says nine IT pages got question headings. Live, 8 of 9 have one: IT support's waits until 2 Nov by design (comment in `src/content/services.ts` line 1646). Fix: reword the line.
- **D53k's text is out of date.** It still lists "app development" among the held pages, but the page opened in push 25.
- **"Next" may be done, but it's unclear.** It still says "tomorrow after 09:30 we send E7 to E11 and the Meta ads budget post for indexing". All six posts are live (200, in the blog sitemap). Whether the 10 Oct tick sent them to IndexNow is unclear. The Vercel cron log for `/api/publish-tick` on 10 Oct 04:00 UTC, or Bing's IndexNow report, would settle it.

## 2. Posts calendar, 11 Oct to 31 Dec

Read from the front matter of `src/content/blog/*.md` (88 files: 78 dated before 11 Oct, all live and in the blog sitemap; 10 dated later). None has `publishAt`, so each one goes public at 09:00 IST on its date. The daily tick (04:00 UTC, 09:30 IST) then refreshes the lists and sends the new URL to IndexNow. The "Now" column is the live check at 01:37 IST on 11 Oct.

| Goes public (09:00 IST) | Post (URL /blog/…) | ID | Topic | Now |
|---|---|---|---|---|
| Sun 11 Oct | how-to-scale-a-service-business: "How to Scale a Service Business in India" | CP3 | playbooks | 404 |
| Mon 12 Oct | meta-ads-audit-checklist: "Meta Ads Audit Checklist for Indian Advertisers" | CP7 | performance-marketing | 404 |
| Tue 13 Oct | how-to-sell-fmcg-products-online: "How to Sell FMCG Products Online in India" | CP2 | websites-and-ecommerce | 404 |
| Wed 14 Oct | freelancer-vs-agency-kerala: "Consultant, Freelancer, Agency or In-House in Kerala?" | B3 (CP5 folded in) | playbooks | 404 |
| Thu 15 Oct | how-to-use-ai-in-business-operations: "How to Use AI in Business Operations" | CP1 | crm-and-automation | 404 |
| Fri 16 Oct | crm-implementation: "CRM Implementation: Steps, Timeline and Cost" | CP8 | crm-and-automation | 404 |
| Sat 17 Oct | how-to-scale-a-small-business: "How to Scale a Small Business in India" | CP4 | playbooks | 404 |
| Tue 20 Oct | app-development-cost-india: "App Development Cost in India (2026): A Price Guide" | IT1 | software-erp-and-apps | 404 |
| Fri 23 Oct | odoo-pricing-india: "Odoo Pricing and Implementation Cost in India (2026)" | IT3 | software-erp-and-apps | 404 |
| Tue 27 Oct | erp-implementation: "ERP Implementation in India: Steps, Timeline and Costs" | IT2 | software-erp-and-apps | 404 |

- **20 Oct:** IT1 opens the "Software, ERP and Apps" topic (`TOPIC_OPENINGS` in `src/lib/blog.ts`). /blog/category/software-erp-and-apps, which is noindex today and shows 0 posts, becomes indexable and joins the blog sitemap and the topic tabs. The 8 live software posts move into the topic at the same moment. Check after 09:30 that day: `index, follow` and 9 posts.
- **After 27 Oct, no post is on disk for any date up to 31 Dec.** These are planned but not written into `src/content/blog`, so they publish only once someone builds them:
  - B1 (N11, said 15 Oct)
  - IT4 onward (IT plan: push 26 and later)
  - LG1 (logistics plan, on the weekly URL budget)
  - B2 (Thu 12 Nov, N20) and B4 (about 10 Dec, N20)
  - push 27b's IT17 (about 12 Nov), IT16 (about 19 Nov), IT10 (1 Dec, D80) and IT44 (about 8 Dec), all N47
  - "a new post for the 16 Nov slot" (N20)
  - B6 to B9 (waiting on D37)
- Planned edits to live posts: A21's Diwali section by 25 Oct (N12), A13's Gulf season section (N13) and A14's Ramadan 2027 refresh by 1 Dec (N24).
- Push 24b (building) sets `updated` to 11 Oct on the posts it edits. It isn't known to move any publish date (unclear until its diff is read).

## 3. What checks out

**Sitemaps.** https://marketlube.in/sitemap.xml lists 9 child sitemaps, and every one answers 200.
- The children hold 179 page URLs: pages 16, services 17, industries 9 (with the study-abroad buyer page), locations 4, work 24, case studies 23, blog 85 (78 posts and 7 topics) and proposals 1.
- Every one of the 179 answers 200, with robots `index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1`, no X-Robots-Tag, a canonical equal to its own URL and og:url equal to the canonical.
- Every one has exactly one H1, JSON-LD that parses, and a unique title and description. None has an em dash in its main text.
- No lastmod is in the future. No noindex, 404 or future URL is listed.

**Noindex where it should be.** Each of these answers 200 with `noindex, follow` and a self-canonical, and none is in any sitemap or in llms.txt:
- the four held industries: /industries/healthcare, /industries/jewellery, /industries/beauty-wellness, /industries/fashion-textiles
- /digital-marketing-agency-kochi, /digital-marketing-agency-qatar, /digital-marketing-agency-riyadh
- /proposals
- /blog/category/software-erp-and-apps (until 20 Oct)
- /case-studies/branding/welt-international

**404 where it should be.** All 10 future posts, /dev/wall, /dev/mockart, /dev/cta-asks, /dev/proposal-tour, /blog/page/8 and an unknown URL all answer 404 with `noindex`.

**Internal links.** We parsed all 189 fetched pages, more than the 60-page sample asked for.
- That's 22,166 anchors and 340 unique internal targets. Every target answers 200, including 143 media files (HEAD), /blog/page/2 to 7 (indexable, self-canonical), /llms.txt and /sitemap.xml.
- No link goes to a 404 or to a future post.
- Links to noindex pages are only those in P6, plus three that are allowed: Welt from 6 pages (a labelled proposal; the /work "Real work" lint passes), the SafarDesk breadcrumb to /proposals (by design), and the empty software topic, which only its own page links.

**Hosts.**
- http://www → https://www → https://marketlube.in/ (308s), and https://www.marketlube.in/about → 308 to /about.
- http://marketlube.in/ → 308 to https.
- HEAD /api/contact answers 204, and the old build file /assets/index-DL22DC1d.js gives 404.
- https://marketlube-redesign.vercel.app/ sends `X-Robots-Tag: noindex, nofollow`.

**robots.txt** (200) has `Allow: /` and disallows only /api/ and /admin. The AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and the others) are allowed, the sitemap line is present, and /dev isn't disallowed (as SEO-PRACTICES requires).

**llms.txt** (200, 19,461 bytes).
- It lists 92 of our own URLs, none of them noindex or 404.
- It has the 1414 HiLITE address and +91 90616 63675, "41 projects · 33 brands · 17 services", the IT prices section, and SafarDesk under Proposals.
- It has no em dashes.

**Video sitemap** (200, well-formed).
- 4 pages carry 29 films: /ai-videos 15, /services/saas-explainer-videos 10, /case-studies/bosq 3 and the SafarDesk page 1.
- Every film has its required tags, and all 58 thumbnail and video URLs answer 200.
- No publication date is in the future.

**Push 25 (81a664a, 9 Oct 21:03).**
- /pricing:
  - title "Website Packages and Software Prices in Kerala | Marketlube", indexable
  - prices in ₹, AED, QAR and SAR, "before GST"
  - 84 Offer nodes (21 each in INR, AED, QAR and SAR)
- Page titles:
  - ERP page: "Custom ERP Development Company in Calicut, Kerala"
  - App page: "Mobile App Development Company in Calicut, Kerala" (indexable)
  - Web page: "Web Design Company in Kerala | Marketlube"
  - IT support's title is kept
- All nine IT pages print rupee prices, link /pricing and carry Offer markup. Eight of the nine have the question H2 (IT support's waits until 2 Nov by design).
- Post fixes:
  - the CRM Zoho FAQ answer is live
  - C23's air cargo line is corrected
  - A6 has the 8.48 and 7.40 figures
- Scheduling: E11 is live, IT1 to IT3 give 404, and the new topic is noindex.
- No localhost or vercel.app on the key pages. The one hit sitewide is a deliberate example in /blog/website-redesign-seo-checklist.

**Push 24a (2b0fe99, 10 Oct 16:25).**
- The six live posts each say "up to 7 days" for the free entry point window, carry dateModified 2026-10-10, and mention 72 hours only in their changelog line ("not 72 hours"). They are click-to-whatsapp-ads-guide, whatsapp-crm-guide, digital-marketing-cost-kerala, indian-brands-launch-uae, real-estate-lead-generation-dubai and education-admission-marketing-kerala. The seventh file with the wording is IT1, scheduled for 20 Oct.
- /blog/whatsapp-ai-chatbot-business has no 72-hour claim.
- The Kochi page's place lists are gone, and the page is still `noindex, follow`.
- The home meta (155 characters) names Clarix Education, Bosq and ZAJEL, and the home page links /web-design-company-calicut.
- The Kerala page has "Work for Kerala brands.", and the SEO page shows the dated Clarix rows.

**SafarDesk proposal (83f0544, 10 Oct 16:57) and narrated tour (e06db19, 18:07).**
- The page passes 32 of 33 marker checks:
  - title "School Transport Management System, Kuwait: Proposal"; it's indexable, with a self-canonical
  - H1 "Student and Driver Management Platform"
  - text: SafarDesk, ₹2,50,000 and ₹1,25,000, "4 to 7 days", "4 weeks", "Start this project", "Contact us", KWD and "Sample screen"
  - wording the founder asked for: customisable, other software, a PDF download
  - no Branch Accounts, localhost or em dash
  - markup: Service, Offer (INR 250000) and BreadcrumbList
  - one VideoObject: "SafarDesk tour: school transport management system", PT58S, uploadDate `2026-10-10T00:00:00+05:30`, contentUrl the 1080p file
  - the 1080p and 720p files and the captions track are on the page
- The 33rd check looked for the literal text "Watch full screen". The player carries the same markers as the home film instead (aria-label "Watch the SafarDesk tour full screen, with sound"), as the runbook's 42-of-43 note says.
- Files:
  - 1080p MP4: 200, 24,399,413 bytes
  - 720p MP4: 200
  - poster: 200
  - captions (VTT): 200
  - the old silent tour.mp4 and tour.jpg: 404
- The PDF answers 200 as application/pdf (1,200,468 bytes, 19 pages, made 10 Oct 18:04 IST). Its page 2 reads "Watch the 58-second tour at marketlube.in/proposals/school-…", and it has no em dashes.
- /proposals is noindex, and sitemap-proposals lists only the page.

**Other claims checked.**
- The footer's "Web design in Calicut" link is on all 189 pages (D40a).
- The Calicut web page names Luxart, Hiline, Skymark and Clarix (D17).
- There's no reviews line on / or /contact (D53q default).
- /about shows "The Marketlube team at Onam 2026" (push 19).
- /work links all six brand studies.
- The person pages carry their push 22 titles.
- "Market Lube" appears only as a quoted example in /blog/generative-engine-optimization-guide.

## 4. Not checkable with curl (unclear)

- Google and Bing indexing counts (O7, K10), the Search Console video report (D50) and how Google shows our name in results. Settle with Cowork in Search Console and Bing Webmaster Tools.
- Whether `/api/publish-tick` still answers 401 without its secret. Not requested, because a call could run the tick. Settle with the Vercel project's CRON_SECRET setting.
- Which commit is live. Vercel doesn't expose it, so the release markers above stand in.
- marketlube.ae's registration (D42). Needs a whois lookup, not curl.
