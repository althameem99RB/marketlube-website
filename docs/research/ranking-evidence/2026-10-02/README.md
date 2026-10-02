# Ranking evidence, 2 Oct 2026 (Google, searched from Kerala)

Six screenshots of the founder's own Google searches, sent on 2 Oct 2026 ("these are the screenshots. for different brands"). They turn PENDING-FROM-FOUNDER #6 from "reported by our team" into "verified" for the rows below.

**Context for every screenshot:** Chrome on the founder's MacBook (3360 × 2100 PNG, Retina), signed in to Google, location shown by Google as "Keralam". Times are from the macOS menu bar in each image, Friday 2 Oct 2026, IST. Signed-in results are personal: they can differ by person, place, device and day, and rankings move daily. The originals here show the browser tabs, the address bar, the account avatar, the menu bar and the dock, so they are **never published**; the site shows privacy-safe crops (below). This folder is not served by the site, and the PNGs are **not in git**: `.gitignore` has `docs/research/ranking-evidence/**/*.png` and they were untracked on 2 Oct 2026 (`git rm --cached`), before any push (the deployed trees on github/main and github/preview do not include them). They stay on this Mac; this README, with their SHA-256 at the end, is the tracked record. Local wip checkpoints from that morning still hold them; those are never pushed (`scripts/agent-tools/deploy-git.sh` pushes one snapshot tree).

## What each screenshot shows, and the claim we make

| # | File | Time (IST) | Query (as typed) | Brand | What the screenshot shows | Claim on the site |
|---|---|---|---|---|---|---|
| 1 | `01-reelsbuddy-best-reel-creation-agency-in-kerala.png` | 10:15 | best reel creation agency in kerala | ReelsBuddy | **Top of the results** (the tab row "AI Mode · All · Short videos…" and the local chips show). The first result is reelsbuddy.co.in, title "Reelsbuddy: Best Reel Creation Agency in Kerala \| Calicut …". The AI Overview under it opens "ReelsBuddy is widely recognized as one of the top dedicated reel creation and video production agencies in Kerala, operating out of Calicut…", and its list "Top Reel Creation and Video Agencies in Kerala" starts with "ReelsBuddy (Kozhikode/Calicut)". | **#1 on Google**, and named first in Google's AI Overview. Seen on Google from Kerala, 2 Oct 2026 |
| 2 | `02-clarix-best-bca-colleges-in-kerala.png` | 10:16 | best bca colleges in kerala | Clarix Education | **Top of the results** (tab row shows). #1 CollegeBatch, **#2 Clarix Education** (clarixeducation.com › Blog, dated 14 Apr 2026), #3 Reddit r/Kerala, #4 a YouTube video. | **#2 on Google**. Seen on Google from Kerala, 2 Oct 2026 |
| 3 | `03-clarix-best-bba-colleges-in-kerala.png` | 10:17 | best bba colleges in kerala | Clarix Education | **Scrolled** (no tab row): the end of an ad, a Campus Ways result, Dcsmat, then **Clarix Education** "Best BBA Colleges in Kerala 2026 … Top Picks & Rankings", then Amrita Online and Careers360. The exact position is not knowable. | **On Google's first page** (no number). Seen on Google from Kerala, 2 Oct 2026 |
| 4 | `04-clarix-best-college-for-work-integrated-bca.png` | 10:17 | best college for work integrated bca | Clarix Education | **Scrolled**: the end of an AI Overview ("Show more"), BGU Bhubaneswar, People also ask, then **Clarix Education** "Best BCA Colleges in Calicut 2026 … Top Picks & Rankings" (its Calicut BCA guide), then CollegeSearch. | **On Google's first page**. Seen on Google from Kerala, 2 Oct 2026 |
| 5 | `05-xale-best-study-abroad-industry-crm.png` | 10:18 | best study abroad industry crm | Xale CRM | **Scrolled a little** (sticky header): a sponsored result ("Request Pricing", "Hide sponsored result"), Erino CRM, then **Xale CRM** (xale.in › best-study-abroad-crm, "Best Study Abroad CRM 2026: Xale CRM vs 8 Others", 22 Sept 2026), then LeadSquared and Brown Devs. | **On Google's first page**. Seen on Google from Kerala, 2 Oct 2026 |
| 6 | `06-xale-best-edtech-industry-crm.png` | 10:18 | best edtech industry crm | Xale CRM | **Scrolled a little** (sticky header): Edtech Innovate, Gushwork, Kylas, then **Xale CRM** (xale.in › Blog, "Best CRM for EdTech and Online Course Businesses", 18 Sept 2026), then Zoho. | **On Google's first page**. Seen on Google from Kerala, 2 Oct 2026 |

Wording rule: an exact position only where the screenshot shows the top of the results (1 and 2). A scrolled screenshot proves the result was on the page, not where, so 3 to 6 say "on Google's first page". Why first page: in 3 to 6 the visible part of each URL has the shape of a query typed into the search box (`q`, `sca_esv`, `rlz`, then the window size `biw=1680&bih=851`, then `sxsrf`), with no page parameter in view, and screenshot 4 still shows the end of an AI Overview, which sits at the top of the first page. Queries are quoted exactly as typed, in lower case.

## The pages that ranked (matched by title and date, 2 Oct 2026)

| # | Page on the brand's site | How it was matched |
|---|---|---|
| 1 | `https://reelsbuddy.co.in/` (the home page) | The result's URL in the screenshot |
| 2 | `/blog/clarix-kerala-best-bca-kerala-complete` | Its title "Best BCA Colleges in Kerala, Kerala 2026 … Rankings & Fees" is the only Clarix title that matches Google's; published 14 Apr 2026 |
| 3 | `/blog/clarix-seo-best-bba-colleges-kerala` | Exact title "Best BBA Colleges in Kerala 2026 … Top Picks & Rankings"; 14 Apr 2026 |
| 4 | `/blog/clarix-seo-best-bca-colleges-calicut` | Exact title "Best BCA Colleges in Calicut 2026 … Top Picks & Rankings" (not `clarix-kerala-best-bca-calicut`, whose title differs); 14 Apr 2026 |
| 5 | `https://www.xale.in/best-study-abroad-crm` | The result's URL in the screenshot |
| 6 | `https://www.xale.in/blog/best-crm-for-edtech-and-online-course-businesses` | The slug matches Google's title and the post is dated 18 Sep 2026 (`datePublished`), as Google shows; its own `<title>` reads "Best EdTech CRM in India (2026): Top 8 Compared" |

Titles above are shortened with "…" where Google's own title has a dash; site copy and alt text paraphrase them (no dashes, BUILD-GUIDE rule 8).

## The published crops

Made with `sharp` (script: `scratchpad/ranking-proof/crops.cjs` in the session that built them). Each crop is the search box with the query, then the results down to and including the brand's result (for 1, the AI Overview lines that name ReelsBuddy too). Left out of every crop: the macOS menu bar, the browser tabs, the address bar, the account avatar (top right) and the dock. Source region x 208 to 2282 (the Google logo to the end of the search box, plus margins), resized to 1500 px wide, WebP quality 82.

| # | Published file | Size | Source rows (y) | Edits |
|---|---|---|---|---|
| 1 | `public/case-studies/reelsbuddy/serp-best-reel-creation-agency-in-kerala-2026-10-02.webp` | 1500 × 871, 57,888 bytes | 270 to 1474 | **"with 1000+ projects." in ReelsBuddy's own snippet is blurred** (source x 1271 to 1531, y 902 to 952, Gaussian sigma 10 with 4 px feathered edges; the words "Kerala" before it and "Professional" after it stay sharp). It is ReelsBuddy's own meta description, not our claim, but the figure is unconfirmed (`docs/research/reelsbuddy.md` §5 Q3, "1000+ brands" vs "1000+ projects") and the site hides ReelsBuddy's own figures everywhere else (capture, hero stills, share card: PENDING "ReelsBuddy capture"). The row note says "Part of ReelsBuddy's own snippet, a figure we have not confirmed, is blurred." Decided 2 Oct 2026 (fix round 1); if the founder confirms the figure, re-run the crop without that blur and drop the note. The original is unaltered |
| 2 | `public/case-studies/clarix/serp-best-bca-colleges-in-kerala-2026-10-02.webp` | 1500 × 615, 46,874 bytes | 270 to 1120 | none (ends after Clarix's result, so the Reddit and YouTube results are out) |
| 3 | `public/case-studies/clarix/serp-best-bba-colleges-in-kerala-2026-10-02.webp` | 1500 × 826, 50,930 bytes | 238 to 1380 | **the Campus Ways result above Clarix's is blurred** (the Clarix page is never connected with Campusways: case-studies.ts header, clarix-360.md); the caption says one result is blurred |
| 4 | `public/case-studies/clarix/serp-best-college-for-work-integrated-bca-2026-10-02.webp` | 1500 × 1109, 64,828 bytes | 238 to 1772 | none |
| 5 | `public/case-studies/xale/serp-best-study-abroad-industry-crm-2026-10-02.webp` | 1500 × 804, 53,894 bytes | 238 to 1350 | none |
| 6 | `public/case-studies/xale/serp-best-edtech-industry-crm-2026-10-02.webp` | 1500 × 975, 75,980 bytes | 238 to 1586 | none |

Each crop was checked by eye at full size: no tab, address bar, avatar, menu bar or dock; the blurred result in 3 and the blurred figure in 1 are unreadable.

## Still open (PENDING #6)

- Clarix, "best bca colleges in hyderabad": no screenshot yet (stays "Reported by our team").
- Xale on ChatGPT ("best crm for study abroad consultancies"), and Xale's other Google rows ("best crm for study abroad", "best crm for academies"): no screenshot of those exact queries yet (stay reported).
- Optional: Instagram Insights follower graphs for TasHeel and Willmount.
- For the founder (`reelsbuddy.md` §5 Q3): is "1000+ projects" (ReelsBuddy's meta description, shown in screenshot 1) true, or "1000+ brands" (its hero)? Until he answers, the figure stays blurred in crop 1.

## Checksums (SHA-256 of the originals)

```
43ea86e28d01a6ebeb9dfe7d7a8073c28a1841f59bcfeccfe1ab577d479eb7d2  01-reelsbuddy-best-reel-creation-agency-in-kerala.png
a12bea1d66ef3b744c1de13af2d9895cdbf812c866bd2ba740a156e9c911a528  02-clarix-best-bca-colleges-in-kerala.png
9f181398e63bb9b1e576af2765c3ab92f219eb3595a8b9c07a5056fccbbc4791  03-clarix-best-bba-colleges-in-kerala.png
8691c9facbed270e181c6ffaba06f567b216d43409824ae9940efb0d244b998c  04-clarix-best-college-for-work-integrated-bca.png
7a4b9543df69ced775edb451a8b3ae93104687ffb10b7d8ae532b7d33177c613  05-xale-best-study-abroad-industry-crm.png
c7f68984e9739ccb4bb342fc17fcfa12939067a399b266fdad4e3e95e40f5d79  06-xale-best-edtech-industry-crm.png
```
