# Cowork check-up 2, 8 Oct 2026 (12:20 to 13:31 IST), after release 20

Source: Claude Cowork in the founder's signed-in Chrome, prompt docs/prompts/cowork-checkup-2-2026-10-08.md. Most Google data still predates release 20 (live 12:01).

## Where things stand
- **Rankings (google.co.in, signed in, Kozhikode, personalised):** **#1 "education marketing agency kerala"** (/industries/education; also named first in the AI Overview); #6 "packaging design company in kerala"; #19 "packaging design company calicut". Not in the top 50: product label design, web design company in calicut, web design company in kerala, digital marketing for schools kerala, digital marketing consultant in kerala, seo expert in kerala, digital marketing agency in calicut. "ai video production company kerala" not in the top 39 (CAPTCHA); "saas explainer video india" not checked. Not in any map pack.
- **Search Console:** Pages (data of 4 Oct): 34 indexed, 84 not (74 Discovered, 7 Crawled not indexed, 2 redirects, 1 duplicate with Google's own canonical). Performance 30 Sep to 5 Oct: 20 clicks, 307 impressions, 6.5% CTR, position 11. Sitemap last read 7 Oct (7 children, 154 URLs; sitemap-videos.xml not picked up yet). Homepage last crawled 8 Oct 05:34 (before the release); Google's canonical https://marketlube.in/ matches ours. Indexing requested: /web-design-company-calicut (was unknown), /services/packaging-design, /industries/education (quota ran out after 3). Still unknown to Google: /blog/packaging-design-cost-india, /blog/product-label-design, /blog/fssai-packaging-regulations, /blog/coaching-centre-marketing-strategy, /blog/website-maintenance-cost-india, /work/tejori-social; /services/web-development Discovered, not indexed. Videos: 9 found, 0 indexed, "Video isn't on a watch page".
- **Bing:** 2 URLs indexed; sitemap resubmitted (113 URLs; children last crawled 2 Oct); IndexNow received the 48 URLs at 12:06 (47 pending crawl); Site Scan "Release 20 - 8 Oct" running. The 3 Oct scan flagged "Alt attribute for images is missing" on 135 of 141 pages.
- **GA4, 1 to 7 Oct:** 50 sessions (Direct 26, Organic 20), AI assistants 0, whatsapp_click 5, call_click 1; 4 sessions with landing page "(not set)" and 1 blank.
- **Clarity, 6 to 8 Oct:** 26 sessions, dead clicks 11.54%, rage clicks 0%, LCP 22 s (average), performance score 68. No home sessions since 12:01 yet.

## Claude Code's checks (8 Oct, 13:40 IST)
- **Alt text:** live /, /services/packaging-design, /blog/packaging-design-cost-india, /work and /contact have no <img> without an alt attribute; decorative images carry alt="" (correct). Re-read the new Bing scan before changing anything.
- **Speed:** lab LCP on a 390 px phone with 4x CPU throttling: 0.8 s on 4G (9 Mbps, 170 ms) for the home, education and packaging pages; 1.7 to 2.9 s on 1.6 Mbps. The LCP element is hero text (home, packaging) or the Skymark laptop image (education, slow network). Clarity's 22 s is a 26-session average skewed by outliers; judge by Search Console Core Web Vitals once traffic allows.
- **The duplicate URL:** the homepage variant (bare origin vs slash), resolved by release 20's trailing-slash change; confirm in GSC.
- **Dubai desk clock:** a link to /digital-marketing-agency-dubai since release 20 (12:01), so the 6 to 8 Oct dead taps predate the fix.

## Code tasks (branch fix/cw2-22)
1. IndexNow submit script: the 7 Oct 14:58 run sent a joined URL ("https://marketlube.in/blog/whatsapp-ai-chatbot-businesshttps://marketlube.in/blog"): fix the joining, validate every URL, and keep the first lastmod found (K15).
2. Sitemap index: lastmod for the videos and locations children.
3. Home page: a "latest posts" row so the homepage links the newest posts (faster discovery).
4. GA4: make sure page_view fires at the start of every session, including when consent is given mid-page ("(not set)" landing pages).
5. Video watch pages: a decision for the founder (watch pages for the AI films and the Xale films, or keep the videos inside their pages).
