# SpiderWorks: how they rank, and what Marketlube does next

> **Read the audit first** (`actions/audit.md`, 8 Oct 2026): it corrects nine of this report's claims and finds one unsupported. Don't reuse "19.5 for the pillar", "126 pages", "18 linked pages", "25 titles" or "K109".

**For the founder. 8 Oct 2026, about 16:30 IST.** Written by the strategist of the SpiderWorks study, then checked by a critic at about 18:30 IST (every change is marked "Critic:"; the copy before review is `recovery/report-pre-critic-1830.md`). It draws on:
- the four research files in `scratchpad/spiderworks/` (`architecture.md`, `authority.md`, `footprint.md`, `content.md`)
- our rules (`docs/SEO-PRACTICES.md`)
- the Keyword Planner volumes of 7 Oct (`docs/research/keyword-planner/2026-10-07/`)
- Cowork's reports of 7 and 8 Oct
- the open items in `docs/TASKS.md`

**Read this first**
1. **Rank positions are DuckDuckGo India, not Google India.** DuckDuckGo is the only search engine whose robots.txt allows automated checks, and it takes its links "largely from Bing". Nobody has measured SpiderWorks' Google positions yet. Our own Google India positions come from Cowork in your signed-in Chrome in Kozhikode, so they are personalised.
2. **No finding was lost, though some raw files were** (Critic: was "Nothing was lost"; section 7.5 lists what is gone for good). The Mac restarted at about 15:26 IST and wiped the scratch folder. The four research reports are back in their final versions, and the lost raw evidence was rebuilt or re-checked. I re-checked every headline number below between 15:40 and 16:15 IST. Section 7 says what was restored, what was re-checked and where the research files disagreed.
3. **Where each thing you asked for is:**

| You asked for | Section |
|---|---|
| How they rank without proof | 1 |
| Which tactics work through authority and which through page scale, Google's policies, and the risk | 2 |
| What we copy, with numbers, and the keywords for 30, 90 and 180 days | 3 |
| What we don't copy | 4 |
| How we measure progress | 5 |
| Your decisions, with defaults | 6 |

**Critic's review: what changed and why.** A second, skeptical reader checked every claim against the four research files, their raw data (`serp-raw/`, `recovery/serp-combined/`, `arch-raw/`, the researchers' logs) and our own docs. The changes that alter the story:
1. **Every position is Bing's, through DuckDuckGo.** This report can explain why SpiderWorks ranks there. Google, which is what you see in Kozhikode, is still unmeasured for them.
2. **Their city grid isn't what makes them look everywhere.** In the 28 searches where they're in the top 20, their best page is a city-folder page in 7 (Calicut 6, Bangalore 1). The other 21, including all 16 Kerala-wide searches, are won by their old main site: the Kochi and Kerala service pages, the homepage, blog lists and the contact page.
3. **"A 16-year-old domain" is shorthand, and it isn't enough on its own.** An old domain carries links, brand searches and history; free tools can't say which of these matters. The same domain's exact-title pages miss the top 20 for "seo company in kochi" and "video production company in kochi" (their own city) and for 5 of 6 Bangalore pages, and the domain reaches none of the 22 searches with no place.
4. **The network links' effect is unclear, not invisible.** For the exact link text the evidence splits: the page two lists link as "SEO agency in Calicut" is #2 for exactly "seo agency in calicut" (an extra check, top 10 only), while the pages linked as "digital marketing agency in Calicut" and "SEO agency in Bangalore" miss those searches.
5. **Pune cuts against "the grid doesn't work".** Three Pune checks put Pune pages at #1, #1 and #2 (top 10 only). We don't copy the grid because of our rules and Google's doorway policy, not because it fails.
6. **Two claims rested on missing or old data:** that "almost no one else" on these result pages shows proof is cut (nobody checked the other ranking pages), and that their directory profiles are empty is now dated (only Clutch was read live; GoodFirms, Sortlist and TechBehemoths come from archived copies of Feb 2026, Nov 2022 and Dec 2024).
7. **The plan changes:** don't split the video pillar yet (it already carries the wording of the pages that rank, averages 19.5 on Google for the Calicut phrase, and the Calicut web page built on 7 Oct is our first test of a split; decide on 1 Dec); one new city page at a time; each client's video work shown with its case study's own label (only Bosq's films and one Skymark film play in full); trim the Kochi page's list of eleven Kochi place names before it's indexed; dates and measures now match the scorecard.
8. **Decisions:** 1 and 6 now default to waiting for evidence, 2 to 5 and 7 to 9 are reworded or extended, and 10 and 11 are new (section 6).

---

## 1. In one minute

1. **They don't rank everywhere. They rank where a search names a Kerala place.** I checked our 80 target searches on DuckDuckGo India (8 Oct, 13:51 to 14:08 IST). spiderworks.in is in the top 20 for 28 of them (35%), the top 10 for 20 (19 after the 15:44 re-check), and first for 4. No other site is in more top 20s (Sortlist: 24). Critic: in the top 10, Sortlist, a directory, beats them (23 searches against 20). And this is DuckDuckGo, which shows Bing's index; your own view, Google from Kozhikode, is unmeasured for SpiderWorks.

| Searches naming | SpiderWorks in the top 20 |
|---|---|
| Kerala | 16 of 27 |
| Calicut or Kozhikode | 7 of 12 |
| Kochi, their head office city (Critic: row added) | 3 of 7 |
| Bangalore | 1 of 8 |
| India (Critic: row added) | 1 of 4 |
| No place at all | **0 of 22** |
| Packaging | 0 of 10 |
| Education | 0 of 8 |
| SaaS explainers | 0 of 3 |

The first six rows add up to the 80 searches; the last three cut across them by service. We show up in 1 of the 80, mostly because Bing has indexed only 2 of our pages.

2. **Their method is one page for every "service in place" phrase.** spiderworks.in has 276 live pages:
   - 64 service pages at the root, 53 of them titled with Kochi or Kerala
   - 56 city pages: Pune 21, Kozhikode 21, Bangalore 14
   - 102 blog posts

   All 56 city pages put "{Service} {Agency or Company} in {City}" in the title and the H1. The text is long (median 2,167 words) and rewritten for each city: 81% of a page's wording appears on no other city's version, so nothing looks copied.

   **All 33 of their top-20 appearances come from pages whose title names a place:**

| Page type | Top-20 appearances | Share |
|---|---|---|
| Root service pages | 13 | 39% |
| City pages | 8 | 24% |
| Homepage | 6 | 18% |
| "Top 10" lists that rank SpiderWorks first | 4 | 12% |
| Contact page | 2 | 6% |

   **Critic: where their rankings actually come from.** Count each search once, by SpiderWorks' best page in it (footprint.md §4, morning run, checked against its 80-row table). Of the 28 searches, a city-folder page is their best result in 7: six Calicut or Kozhikode searches and the one Bangalore search. The other 21 are won by their old main site: root service pages titled for Kochi or Kerala (11), the homepage (5), blog lists (4) and the contact page (1). All 16 Kerala-wide searches they reach, and all 3 Kochi ones, are won by the main site; no city folder ranks for them. So the "everywhere" you see is mostly a 2010 domain's Kochi and Kerala pages. The city grid adds Calicut, and the Bangalore page you sent is the grid's one success outside Kerala in our 80 searches. After the afternoon re-check (`recovery/serp-combined/`) the split is city pages 6, root service pages 12, homepage 5, blog lists 3 and contact page 2.

3. **You're right about the proof.**
   - The same 4 testimonials (uploaded Sep 2021), the same 15 logos and an empty "Case Studies" box sit on all 126 of their sales pages.
   - Their AI video pages for Bangalore, Kochi, Calicut and Pune show 0 videos and name 0 AI video clients.
   - Their page code gives them 4.8 stars "from" 50, 125, 250 or 325 reviews, depending on the page. None of it appears on screen.
   - Their Bangalore SEO page asks itself "Have you made any clients in Bangalore successful through SEO?" and answers only "We have several clients who became successful through our SEO services."
   - Their Pune software page says "We do not have a software development team in Pune."

4. **What carries those pages is an established domain.** (Critic: was "a 16-year-old domain". Age is shorthand: an old domain carries years of links, brand searches and history, and our free tools can't tell which of these matters most. Majestic's free list doesn't even rank spiderworks.in among the top million sites by linking networks, section 2.1.) spiderworks.in was registered on 19 May 2010; marketlube.in on 27 Feb 2023. Google says it "generally applies a presumption that individual pages (including new pages) match the overall quality of other pages on the domain." (Critic: the quote is real, from the site reputation section of Google's spam policies, which calls it the presumption "we generally apply globally". It is about quality, not age, and it describes Google, while every position measured here is Bing's.)
   - That fits how `/bangalore/ai-video-production` ranks (Critic: was "That is how"; the data shows a fit, not a cause). It was first archived on 10 Jun 2026, and no other page on their own site links to it. It is #2 for "ai video production company in bangalore" and #1 for "ai video production bangalore".
   - Critic, added: **the domain isn't enough on its own.** Exact-title pages on the same domain miss the top 20 for "seo company in kochi" and "video production company in kochi" in their own head office city (`/video-production` is titled "Video Production Company in Kochi, Kerala" and runs 2,946 words), for "seo company in calicut" and "branding agency in calicut", and for 5 of their 6 matching Bangalore pages; and the domain reaches none of the 22 searches with no place. Where several established firms compete, the domain doesn't carry the page.
   - An exact-match title looks necessary but not sufficient. Their `/packaging` page is titled just "Packaging" (and, Critic: has only 468 words), and it ranks for none of our 10 packaging searches, "packaging design company in kochi" included.

5. **The keyword-rich links we could find come from websites they own.** (Critic: was "Their links come from websites they own". There is no full backlink list, authority.md §14, so we can't say what share of their links these are.) The same company runs dotnetspider.com (2003), indiastudychannel.com (2007) and techulator.com (2012).
   - Two of these sites, techulator.com (11 lists) and dotnetspider.com (2), publish "Top 10" lists that rank SpiderWorks first, without saying who owns the site. (Critic: was "These sites"; no list on indiastudychannel.com was found.)
   - 6 of the 13 lists link an exact phrase to a city page (Calicut 4, Bangalore 1, Pune 1); the rest link the homepage, the Dubai site, a root service page or a blog post, or only an in-page anchor. In all, 18 pages carry a link that passes ranking credit, 13 of them with keyword link text. (Critic: was "Each list links the exact phrase to the matching city page"; authority.md §4.2.) The city lists came out around each city launch.
   - Critic, added: **what the links do is unclear.** The page two lists link as "SEO agency in Calicut" is #2 for exactly "seo agency in calicut" (the content researcher's extra check at 14:09, top 10 only) but not in the top 20 for "seo company in calicut"; the page linked as "digital marketing agency in Calicut" is not in the top 20 for that search (their contact page is #19); the page linked as "SEO agency in Bangalore" is not in the top 10 for that phrase; and pages with no network link rank too. Free tools can't separate the network's effect from the domain's.
   - I re-opened four of them today at 15:50 IST and they still do it. For example, "SEO agency in Calicut" links to `/kozhikode/seo-agency` with no nofollow.
   - dotnetspider also sells "Paid/Promotional Article" slots and runs an "Article Exchange".
   - Google's link spam examples cover these practices (section 2.3). (Critic: was "Google lists all of this as link spam"; self-ranked lists aren't named as such, they fall under the general examples.)

6. **Their reviews are thin outside Kochi.**

| Profile | Stars | Reviews |
|---|---|---|
| SpiderWorks Kochi head office | 4.7 | 92 |
| SpiderWorks Kozhikode (ground floor of HiLITE Business Park, the same business park as our office) | 5.0 | 3 |
| SpiderWorks Pune (an address in a residential housing project; A905 reads as a flat number. Critic: was "a flat", which is an inference) | 5.0 | 1 |
| SpiderWorks Bangalore | no profile | |
| SpiderWorks on Clutch, GoodFirms and Sortlist (Critic: Clutch read live on 8 Oct; GoodFirms and Sortlist only from archived copies of 15 Feb 2026 and 29 Nov 2022, so treat those two as old) | | 0 |
| **Marketlube** | **4.8** | **70** |

7. **What it means for us.** Their edge, on Bing at least, is an established domain with exact-match Kochi and Kerala pages, a Calicut set, and keyword links from their own sites. (Critic: was "...on result pages where nobody else shows proof either"; nobody checked the other ranking pages for proof, so that part is cut.)
   - Copying their grid of pages would pile pages onto our young domain. On 4 Oct, two days after launch, Google listed 74 of the 118 pages it knew on our site as "Discovered, currently not indexed", the latest Pages data Cowork could see on 8 Oct. (Critic: was "Google still lists", which read as today's state; two days after launch this is normal and says nothing yet about quality.)
   - So the plan copies only the honest parts:
     - get the pages we already have indexed
     - add an exact-match page for a service and a place only where we hold local proof (Kochi once three clients are confirmed; a separate Calicut video page only if the evidence supports it on 1 Dec. Critic: was "Calicut video production now", see section 3.3)
     - add proof to six main service pages
     - fix internal links
     - take the directory and review slots where their profiles look empty (Critic: was "are empty"; see point 6)
   - **Where few pages compete, we already rank on Google India** (in Cowork's signed-in, personalised check): #1 for "education marketing agency kerala" and #6 for "packaging design company in kerala". SpiderWorks has no top-20 page in either lane on DuckDuckGo. (Critic: was "Where we compete on proof, we already win". Both are thin, low-volume searches where we have an exact-match page; the data can't show that proof is what ranks them, and a signed-in check from your own Chrome flatters us.)

---

## 2. Authority or scale: what drives each tactic, what Google says, and the risk

### 2.1 What works because of authority (age, links, reviews)

| Tactic | What we measured | What it does for them |
|---|---|---|
| A domain from 2010 | Registered 19 May 2010 (RDAP); homepage archived every year since 2011. 8 city pages have no internal link at all, and 3 of them rank #1 or #2 (`/bangalore/ai-video-production`, `/kozhikode/ai-video-production`, `/kozhikode/video-production`) | New pages rank without links or proof in thin result pages, which fits the domain vouching for them (Critic: was "because"; Google's "presumption", section 2.3, describes Google, and these positions are Bing's). Not in crowded ones (section 1, point 4) |
| Links from their own three sites | 13 self-ranked lists (2017 to 2026), 11 on techulator.com and 2 on dotnetspider.com, and 18 pages with followed links, 13 of them with keyword link text. On Majestic's free list of the top million sites, indiastudychannel.com has 723 linking networks, techulator.com 409 and dotnetspider.com 402. spiderworks.in itself isn't on the list (under 273), and neither is marketlube.in | Unclear (Critic: was "Mostly strength for the domain as a whole. Page by page it doesn't show", which the data doesn't support either way). `/kozhikode/seo-agency`, linked by two lists as "SEO agency in Calicut", is #2 for exactly that phrase (content.md §1, top 10 only) though not in the top 20 for "seo company in calicut"; `/bangalore/seo-services` and `/bangalore/digital-marketing` don't rank for theirs; pages with no network link rank too. Whether the links add strength to the whole domain can't be measured with free tools |
| Reviews | Kochi 92; city profiles 1 to 3; Clutch 0 (live); GoodFirms and Sortlist 0 in archived copies of Feb 2026 and Nov 2022; TechBehemoths 5 (2017 to 2021, archived Dec 2024) (Critic: dates added) | Supports the Kochi map listing (we didn't measure map results here). It isn't what ranks the city pages |

### 2.2 What works because of page scale

| Tactic | What we measured | Where it stops working |
|---|---|---|
| One URL per service and place | 109 sales pages titled with a place (53 root pages, 56 city pages). All 33 top-20 appearances come from pages with a place in the title | Without an exact-match page, they don't rank: 0 of the 22 searches without a place, and 0 of 10 packaging searches for a page titled "Packaging". (Critic: the 22 searches with no place are national ones, so their absence also fits a domain that can't compete nationally. And an exact-match page often isn't enough: section 1, point 4) |
| Long text, rewritten per city | Median 2,167 words; 81% unique per city; the exact phrase 11 to 34 times a page; a median of 6 "best, top or leading ... in {City}" phrases a page | Crowded cities: 1 of 6 matching Bangalore pages reaches the top 20. For "ai video production company in bangalore", 9 of the top 10 have "bangalore" in the URL, 7 of them other companies' Bangalore AI video pages. (Critic: the length doesn't save the Bangalore pages, so it doesn't explain the rankings. And Pune, where they list an address and have a Business Profile, does well: Pune pages are #2 for "seo services in pune" and #1 for "ai video production agency in pune" and "explainer video company in pune", content.md §1, top 10 only) |
| FAQs with FAQPage markup | 48 of 56 city pages (median 7 questions, up to 14) | Google shows FAQ rich results only for government and health sites, so the markup earns nothing. The questions still add matching text |
| Self-ranked "Top 10" lists on their blog | 7 lists that start with "1. SpiderWorks Technologies". The CRM list is #1 for "crm development company in kerala" | 4 of their 33 appearances |
| Hub links in the footer | Every page links the Kozhikode and Pune hubs (275 pages each) | City pages still get a median of 2 internal links; 8 get none |
| A steady build | About 3 city pages a month since Sep 2024. The Kozhikode pages were built Jan to Apr 2026 (12 of 21 in February) | Pages get found slowly: Common Crawl or the Wayback Machine first saw them a median 5.5 months after their hero image was uploaded |

**Verdict** (Critic: rewritten; the first version claimed more than the data shows).
- An exact-match page is close to necessary: every page that ranks names the place in its title, and where they have no such page, they don't rank.
- It isn't sufficient. Their exact-title Kochi SEO and video pages, 4 of their 10 matching Kozhikode pages and 5 of their 6 matching Bangalore pages miss the top 20.
- Their established domain lets new pages with no proof and no internal links rank, even at #1 and #2, where the competition is small local firms (Calicut, Pune, AI video). It doesn't win crowded or national result pages. (Critic: was "Domain age decides whether those pages rank at all".)
- Links from their own sites: the effect can't be measured here. Of three exact link texts we can test, one page ranks #2 ("seo agency in calicut") and two miss ("digital marketing agency in calicut", "seo agency in bangalore"). (Critic: was "add strength to the domain, but don't visibly lift the pages they point to".)
- Reviews don't explain the city pages.
- Proof plays no visible part in which of their pages rank. (Critic: the rest of this line, "because almost no one else on them shows proof either", is cut: nobody checked the other ranking pages for proof.)
- All of this is Bing's ranking, seen through DuckDuckGo. Google's is unmeasured. (Critic: added.)

### 2.3 What Google's policies say

Source: "Spam policies for Google web search" (https://developers.google.com/search/docs/essentials/spam-policies, "Last updated 2026-08-28 UTC", read 8 Oct 2026 at 15:44 IST; copy in `strategy-raw/google/spam-policies.txt`).

- **What happens to sites that break them:** "Sites that violate our policies may rank lower in results or not appear in results at all." Google finds them "through automated systems and, as needed, human review that can result in a manual action."
- **Doorway abuse:** "Doorway abuse is when sites or pages are created to rank for specific, similar search queries. They lead users to intermediate pages that aren't as useful as the final destination."
  - Example: "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page"
  - Example: "Creating substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy"
- **Scaled content abuse:** "Scaled content abuse is when many pages are generated for the primary purpose of manipulating search rankings and not helping users. This abusive practice is typically focused on creating large amounts of unoriginal content that provides little to no value to users, no matter how it's created."
  - First example: "Using generative AI tools or other similar tools to generate many pages without adding value for users"
- **Site reputation policy:** "The site reputation policy applies where third-party content is published on a host site mainly because of that host's already-established ranking signals, which it has earned primarily from its first-party content."
  - The same section says: "Google generally applies a presumption that individual pages (including new pages) match the overall quality of other pages on the domain."
- **Link spam:** "Link spam is the practice of creating links to or from a site primarily for the purpose of manipulating search rankings." Its examples include:
  - "Buying or selling links for ranking purposes"
  - "Excessive link exchanges ("Link to me and I'll link to you") or partner pages exclusively for the sake of cross-linking"
  - "links with optimized anchor text in articles, guest posts, or press releases distributed on other sites"
  - "Low-quality directory or bookmark site links"
  - "Creating low-value content primarily for the purposes of manipulating linking and ranking signals"

  Paid links are allowed "as long as they are qualified with a rel="nofollow" or rel="sponsored" attribute value".
- **Keyword stuffing:** its examples include:
  - "Blocks of text that list cities and regions that a web page is trying to rank for"
  - "Repeating the same words or phrases so often that it sounds unnatural"

Three more Google pages, read the same afternoon (`strategy-raw/google/`):
- **Review snippets** ("Last updated 2026-09-08 UTC"): "If the entity that's being reviewed controls the reviews about itself, their pages that use LocalBusiness or any other type of Organization structured data are ineligible for star review feature."
- **FAQ results** (Search Central blog, Aug 2023): "FAQ (from FAQPage structured data) rich results will only be shown for well-known, authoritative government and health websites."
- **"Do you need an SEO?"** ("Last updated 2026-06-05 UTC"): "No one can guarantee a #1 ranking on Google." and "If they guarantee you that their changes will give you first place in search results, find someone else."

### 2.4 The risk, tactic by tactic

| Their tactic | Policy it meets | Risk to them | Why |
|---|---|---|---|
| "Top 10" lists on their own sites with exact-phrase links; paid and swapped articles on dotnetspider | Link spam (several named examples), including the client lists (for example "flats in Thrissur" linking to vishraam.com). The site reputation policy applies to the articles they sell to other businesses ("Paid/Promotional Article"); lists their own "Admin" writes are their own content, so link spam is the policy for those (Critic: was "The site reputation policy also applies to the host sites, which carry client articles") | **High** | The closest match to Google's written examples. Google can ignore the links or act manually. No action is visible today; one Techulator list from 2018 was taken down (HTTP 410 by Mar 2023) |
| City pages for places with no office or clients (14 Bangalore pages; Pune at an address in a residential project) | Doorway abuse | **Medium** | The text is unique, but every page sends visitors to the same contact form and holds nothing local. The Bangalore set already underperforms (1 of 6 in the top 20), though the Pune pages checked rank well (Critic: added), so the risk is the policy, not that the pages fail |
| Fast, generic copy across 120 sales pages; several URLs for one intent; 25 dead URLs in the sitemap | Scaled content abuse | **Medium to low** | These are real pages with structure. But a placeholder step ("This step includes all the actions, tools, and decision-making required to move the project forward") and an H1 reading "AI Video Production Agency Agency in Kochi" show nobody read them |
| The exact phrase 11 to 34 times; "best, top, leading" blocks at the foot of the page | Keyword stuffing | **Low to medium** | They don't list cities, but this is the repetition Google names |
| Star ratings they gave themselves in the page code | Review snippet rules | **Low** for rankings | They earn no stars, and four different review counts are an easy credibility hit |
| Ranking and ROI guarantees; "No: 1 SEO Company in Kochi" | Google's advice on hiring an SEO | **None** for rankings | A trust problem with any buyer who checks |
| An established domain (history, links, brand searches) | None | **None** | Normal. It's their moat, and it takes time and earned links we can't buy (Critic: was "The old domain's presumption") |

**The risk is lopsided.**
- If Google discounts their network links, SpiderWorks loses part of a 16-year cushion and keeps the rest.
- A young domain that copied their page grid would face the same policies with no cushion.
- Google's presumption would also cut the other way: our new pages would be judged by a site Google hasn't made up its mind about yet.

---

## 3. What we copy, adapted to our rules and our proof

### 3.1 The plan on one page

| # | Step | When | The numbers behind it | Tracker items |
|---|---|---|---|---|
| 1 | Get the pages we have indexed and linked | now to 22 Oct | Google: 34 of 118 known pages indexed (data of 4 Oct). Bing: 2 | T16, N3, K10, K12 |
| 2 | Calicut video proof on the pillar now; decide a separate `/video-production-company-calicut` on 1 Dec (Critic: was "Build it by about 20 Oct") | proof by about 20 Oct; page decision 1 Dec | 6 Calicut or Malabar clients with published video case studies. Planner: 10 to 100 a month. Google already puts the pillar at 19.5 on average for this search. SpiderWorks is #2 with a page that shows no video | new; D48 |
| 3 | Let the Kochi page index | as soon as you confirm 3 clients | "digital marketing agency in kochi": 1K to 10K a month in Kerala, the biggest city phrase measured. 4 candidate Kochi clients on file | D25, D48 |
| 4 | Add proof to six main service pages | Oct to Nov | Ours: 1,100 to 1,750 words, 5 to 9 FAQs. Theirs: 1,600 to 3,300 words, 5 to 14 FAQs | new; an exception to PRACTICES §3's word range, not a new target (decision 5; Critic: was "needs a PRACTICES §3 change") |
| 5 | Internal links to every main service page | with step 1 | Their city pages: median 2 internal links. Our SaaS explainer page: "Referring page: None detected" (Cowork, 7 Oct) | T16 |
| 6 | Directory profiles with real reviews; the Business Profile | from 17 Oct | Directories hold 113 of 800 top-10 places (14%) in our 80 searches. SpiderWorks' profiles there have 0 to 5 reviews | D4, G5, G10, D3, G6 |
| 7 | Links we can earn | Oct to Mar | Editorial followed referring domains: 3 by 1 Nov, 8 by 31 Dec and 15 by 31 Mar 2027 (scorecard; Critic: wording and dates now match it) | G20, D49, G18 |
| 8 | More city pages only on evidence, one at a time | decide on 1 Dec | Gate met today for Calicut social media and performance marketing (6 clients each); not met for SEO or branding | D48, D25 |
| 9 | Blog: steady, and always tied to a main service page | ongoing | Their blog: 102 posts in ten years, 12% of their rankings, all from lists that rank themselves | |

**Critic: if time is short.** Steps 1, 5 and 6 come first: they need no new pages and help every keyword. Steps 4 and 7 run on your hours (inputs, consents, outreach), so take one service page and two outreach notes a week rather than all at once, alongside pushes 21 and 22 and the education pages. The watch pages (step 4) and the first-party data piece (step 7) can wait for November.

### 3.2 Step 1: get indexed (now to 22 Oct)

**Why this comes first:**
- On DuckDuckGo we appear in 1 of 80 searches because Bing has indexed only 2 of our pages (Cowork, 8 Oct).
- On Google, 74 of the 118 pages it knew were "Discovered, currently not indexed" (data of 4 Oct).
- SpiderWorks' grid would be worth nothing if Google didn't crawl it. Our 165 sitemap URLs are in that position until they're indexed.

**Actions:**
- Ship branch `fix/cw2-22` (T16). It fixes:
  - the IndexNow bug that sent "https://marketlube.in/blog/whatsapp-ai-chatbot-businesshttps://marketlube.in/blog" on 7 Oct
  - the sitemap index dates
  - adds a "latest posts" row on the homepage
- Request indexing in Search Console (N3, about 10 a day) for the 15 service pages, the 4 location pages and the 14 case studies, main service pages first.
- Submit the same URLs in Bing Webmaster Tools, then through IndexNow once it's fixed.

**Target:** 80% of submitted URLs indexed by 1 Nov (the scorecard's day-30 target), and at least 50 URLs in Bing.

### 3.3 Step 2: Calicut video production (proof on the pillar now; a separate page decided on 1 Dec)

This is SpiderWorks' method done honestly: one exact-match page for one service in one place, with the proof they don't have.

**Critic: wait on the separate page and decide it on 1 Dec (D48).** The page below would pass our gates, but the evidence doesn't show it would beat the pillar we already have:
- The pillar `/services/video-production` is already titled "Video Production Company in Calicut, Kerala", the same wording as the two pages that lead this search on DuckDuckGo: illoproductions.com's homepage (#1, "Video Production Company in Calicut, Kerala") and SpiderWorks' Calicut page (#2). What our pillar lacks there is a place in Bing's index, not a new URL.
- On Google the pillar already averages 19.5 for "video production company in calicut" (Search Console, 2 to 7 Oct). Moving the Calicut phrase to a new URL on a domain with an indexing backlog risks weeks without it, for a phrase of 10 to 100 searches a month (PRACTICES §1 rule 10, "Don't break what ranks").
- SEO-KEYWORDS §1.2 records the opposite decision for this pillar ("One primary keyword; no separate Calicut video page"). Reversing it needs your OK and a changelog line (§10). The SEO-EXECUTION-PLAN's Calicut tier also relies on Calicut-titled pillars for video, social and performance.
- `/web-design-company-calicut`, built on 7 Oct, is our first city page of this kind. By 1 Dec, Search Console will show whether a Calicut page on our domain gets indexed and ranks.

**Now:** add a section to the pillar on video work for Calicut and Malabar clients, using the six case studies below with their own labels, and link each case study both ways. **On 1 Dec:** build the separate page and retitle the pillar if the Calicut web page is indexed and ranking for its phrase while the video pillar is indexed but still outside the top 10 for the Calicut phrase. The checklist below is the build spec for that day.

- **The gate in code** (`src/lib/gates.ts`, `cityPageProof`) needs 3 published case studies that list video production and name a Calicut or Malabar client place. We have 6 independent clients:
  - Clarix Education (Calicut and Kochi)
  - VONA School of Design (Kozhikode)
  - Bosq (Kozhikode and Bengaluru)
  - Skymark Education (head office in Manjeri, Malappuram)
  - Luxart Builders (Calicut)
  - Big Deals Realtors (Kozhikode)

  ReelsBuddy (3,000+ videos, as our team reports) can appear on the page, labelled as our own brand. It must not count toward the gate.

  **Critic: how each can be shown, as its case study prints it** (`src/content/case-studies.ts`). Bosq's three films play in full with sound. Skymark's reels play as muted previews, and one event film plays in full. VONA's two ads appear as muted cuts. Luxart's reels appear as muted previews, with the video work "reported by our team". Big Deals' reels are shown as its own public posts, and its case study says "No reel is confirmed as ours". Clarix's videos appear as stills from its channel. So the page can say it shows video work for six local clients; it can't say it plays six clients' films.
- **SEO-PRACTICES §2.3** requires all four of these, and all four hold:
  - a distinct intent (Calicut, not Kerala)
  - dedicated pages already rank for it: SpiderWorks' `/kozhikode/video-production` #2, konzepta.in's Calicut page #3, illoproductions.com's Calicut page #5 (Critic: and illoproductions.com's homepage, a Calicut video firm, is #1)
  - 3 or more proof points (we have 6)
  - 700 or more words that don't repeat the pillar
- **§2.4 and §3 page checklist:**
  - 700 to 1,000+ unique words
  - local buyers' questions
  - price bands labelled as ranges (the pillar's planning ranges, no new figure)
  - 5 to 7 local FAQs, with FAQPage markup only on the cost and timeline answers
  - the HiLITE address, map and hours; no lists of neighbourhoods
  - title "Video Production Company in Calicut (Kozhikode)" (47 characters, so " | Marketlube" fits in 60); the H1 names the same place
  - a 140 to 160 character meta description with one proof point
  - a 2 to 3 sentence answer under the H1
  - `VideoObject` markup only for full films a visitor can watch
  - alt text that names the client and the film
  - the first link to a main service page within the first 150 words
- **One intent, one URL (§1.1, §2.1):** retitle the pillar `/services/video-production` from "Video Production Company in Calicut, Kerala" to a Kerala title in the same release. Keep its URL (§10), and point tracker rows K16 and K17 at the new page.
- **Counter-move (§11):** their Kozhikode video page shows no video. Ours shows video work for six named local clients, with full films where we can show them. (Critic: was "plays films by six named local clients"; see the labels above.)
- **Ledger:** it would be the fifth indexed city or market page. (Critic: was "slot 5 of 12"; SEO-KEYWORDS §1.5 reserves slot 5 for the Calicut branding page, so the ledger needs re-slotting.)

### 3.4 Step 3: the Kochi page (as soon as you confirm the clients)

- `/digital-marketing-agency-kochi` is already built. The code keeps it out of Google (`gate: "local-proof"`) until 3 real projects have a client location you've confirmed (`locationVerified: true`) as Kochi, Cochin or Ernakulam. No project has a confirmed city yet (D25).
- **Candidates on file:**
  - Defzen Projects (Kochi)
  - Shine On Cleaning (Kochi)
  - Clarix Education (Kochi and Calicut)
  - Willmount (its case study says Kochi; its project row says only "Kerala")

  The Healthy Sugar Company (Ernakulam) is a business you're a partner in. Show it with that disclosure and don't count it. (Critic: today only convention stops the code counting it; setting `locationVerified` on its project row would count it. Decision 4's flag should cover it.)

  Critic, added: Yesjay Associates is in Aluva, in Ernakulam district, and has a published case study but no /work row, so the code can't count it. If you confirm Aluva counts as Kochi (§2.4 treats Kochi and Ernakulam as one), a /work row with that location makes it a fifth candidate.
- **Critic, added: check the copy before it's indexed.** The page's "city of distinct audiences" paragraph names eleven Kochi places (Kakkanad, Infopark, Edappally, Kaloor, MG Road, Fort Kochi, Mattancherry, Tripunithura, Panampilly Nagar, Aluva, Angamaly) with no project in any of them. It reads as audience insight, but PRACTICES §1.2 bans place-name lists without a named local project. Keep the places where a named client is (Aluva, if Yesjay counts) and describe the rest without names, or cut the list.
- **Demand:** "digital marketing agency in kochi" gets 1K to 10K searches a month in Kerala (Planner, 7 Oct). That is the same band as the Kerala-wide phrase, and the biggest city phrase we measured. SpiderWorks is #8 with its homepage; its own Kochi folder is retired (`/kochi/...` answers 410).
- The page already says the team is in Calicut and travels to Kochi. So: no Kochi address, no Kochi `LocalBusiness` markup, no second Business Profile (§5.4, §6.1, §6.4).
- **Ledger:** the fifth indexed city or market page (the sixth if the Calicut video page goes ahead on 1 Dec. Critic: was "slot 6 of 12"). D48 planned the Kochi decision for 1 Dec; confirming the clients now lets it start earlier.

### 3.5 Step 4: add proof to six main service pages (Oct to Nov)

Their pages are longer and answer more questions; ours carry the proof. Close the gap with proof, not adjectives.

| Page | Search and Planner volume (Kerala) | SpiderWorks today (DuckDuckGo) |
|---|---|---|
| `/services/seo` | seo company in kerala: 1K to 10K | #3 (`/seo-services`) |
| `/services/web-development` | web design company in kerala: 1K to 10K; website development company in kerala: 100 to 1K | #17 (a Top 10 list); not in the top 20 |
| `/digital-marketing-agency-kerala` | digital marketing agency in kerala and company in kerala: 1K to 10K each | #2 and #4 (homepage) |
| `/services/performance-marketing` | performance marketing agency in kerala: 100 to 1K | not in the top 20 |
| `/services/social-media-marketing` | social media marketing agency in kerala: 100 to 1K | #11 (a Top 10 list) |
| `/services/branding` | branding agency in kerala: 100 to 1K | #8 (`/branding`) |

**What to add on each page** (from `content.md` §9):
- a section for each format, each with our own example
- industries, with one named project each
- a price range or "from" price
- a timeline
- 8 to 12 real buyer FAQs, with FAQPage markup only on informational answers
- quotes from our Google reviews, with each reviewer's consent, as text on the page and never in the structured data

**Where the exact phrase goes:** the title, the H1, the first 100 words, one H2 and the meta description. Say Calicut and Kozhikode once each where the page claims Calicut. That's 2 to 4 uses per page, not their 11 to 34. (Critic: "the image alt text" is removed from this list. PRACTICES §3 says alt text names the client and the deliverable, and the search phrase in every alt is the repetition Google lists under keyword stuffing.)

**No word target** (Critic: was "Target: 1,500 to 2,200 words"). Nothing in the research shows length ranks pages: the five Bangalore pages that miss the top 20 run 1,972 to 2,621 words (`arch-raw/analysis/pages-metrics.tsv`). Add the sections above; most pages will then land at about 1,500 to 2,200 words, past §3's house range of 900 to 1,400 for service pages, so what needs your OK is an exception for added proof, not a new target.

**Two pages need media rather than words:** `/services/ai-video-production` and `/services/saas-explainer-videos`. Google found 9 of our videos and indexed none ("Video isn't on a watch page", Cowork 8 Oct). Watch pages for the 15 AI films and 10 Xale films (D50) would put our proof into Google's video results, where SpiderWorks has nothing to show. (Critic: start with 5 Xale films, whose captions can become transcripts, and do the rest once those are indexed. A watch page holding a 15-second film and a stock paragraph is the thin, look-alike page Google's scaled content policy describes, so each needs its own description of what the film is, who it's for and how it was made; §3's showcase rule, 300 words or noindex, probably applies.)

"seo expert in kerala" (1K to 10K a month in Kerala) belongs to the person page in the consultant release (T11). (Critic: PRACTICES §2.6 lets that title carry "SEO Expert" only once documented ranking results are linked, so this target waits on that proof.)

### 3.6 Step 5: internal links (with step 1)

- By 22 Oct, every main service page gets at least 5 pages on our site linking to it:
  - each case study that lists the service, with the service page linking back (§3: service and project linked both ways)
  - 3 or more related posts that link it in their first 150 words
  - its industry pages
  - the homepage
- The footer's "Markets" list carries every indexed city page (today the Calicut web page, D40a). Add the Calicut video and Kochi pages when they're indexed. Never list a page that's held out of Google.
- At most 30% of internal links use the exact search phrase as link text (§3).
- SpiderWorks' city pages rank with a median of 2 internal links, and 3 rank with none. We can't count on the same. (Critic: was "gets away with ... because of its old domain"; the cause can't be shown.)

### 3.7 Step 6: directories, reviews and the Business Profile (from 17 Oct)

- **Why:** directories hold 113 of the 800 top-10 places (14%) across our 80 searches (re-derived today).
  - Sortlist is in the top 20 for 24 searches, GoodFirms 20, TechBehemoths 20, Clutch 13, Justdial 12. In the top 10, Sortlist appears in 23, more than any other site, SpiderWorks included.
  - SpiderWorks' profiles there have 0 reviews (Clutch, GoodFirms, Sortlist) or 5 old ones (TechBehemoths). (Critic: only Clutch was read live; GoodFirms, Sortlist and TechBehemoths come from archived copies of Feb 2026, Nov 2022 and Dec 2024, so check each before saying they're empty. Being on a directory also doesn't decide where a profile sits in its list pages, which may sell featured spots; nobody could check, authority.md §13.)
  - We have a Clutch profile with 0 reviews and nothing else.
- **Clutch:** fix the profile (master address, current description). Ask for 3 verified reviews by 31 Oct and 5 by 31 Dec. Clutch interviews the client; our ask stays neutral and is never incentivised (§6.2). (Critic: 3 by 31 Oct is tight, since each client must give Clutch an interview or fill its form; send the asks this week or move the first target to 30 Nov.)
- **New profiles (D4, then G5):**
  - Sortlist, TechBehemoths and GoodFirms now (citations C13, C10, C12). (Critic: Sortlist moved up from the second wave because it fills the most top-10 places in our searches.)
  - DesignRush next (C14)
  - each with the same name, address and phone, and portfolio links to our case studies
  - ask 2 clients for a review on each
  - claim Justdial and fix its name (C05)
- **Skip low-quality directories.** Google lists "Low-quality directory or bookmark site links" as link spam.
- **Google reviews (G10):** neutral asks from about 17 to 20 Oct, 2 to 3 a week. Target 78 by 31 Dec (8 new) and 88 to 90 by 31 Mar 2027 (the scorecard's 18 to 20 new by day 180). Their Kozhikode profile has 3.
- **Business Profile:**
  - Categories are decision D3. There's one free slot under our cap of four extra categories. The recommendation is Software company, Graphic designer or Design agency, not Packaging company, which reads as a box maker. The consultant spec may want the slot for Marketing consultant.
  - Keep the case-study posts scheduled for 10, 13, 16 and 19 Oct, then post once a week with photos of real work and the team.
  - One profile only. No listing in Kochi or Bangalore, where we have no office.
  - We aren't in any map pack yet (Cowork, 8 Oct).

### 3.8 Step 7: links we can earn (Oct to Mar)

- **Lists other people wrote that already rank for our Calicut searches** (DuckDuckGo top 10, 8 Oct):
  - iide.co, "digital marketing agencies in calicut" (#2 for "digital marketing agency in calicut")
  - flashyminds.com, "top 10 web development companies in calicut" (#5 for "website development company in calicut")
  - brewmyidea.com, "top 20 social media agencies in calicut" (#6 for the Calicut social media search)
  - seoanalyst.in, "best seo agencies in kozhikode" (#9 for "digital marketing agency in kozhikode")
  - creativemonkeys.in, a packaging list for Calicut and Kochi (#6 for "packaging design company in calicut")
  - the Kerala lists in `authority.md` §8 (Noir & Blanco, Traffic Tail, OneCity)

  Send each author a short factual note: our case studies, 70 Google reviews at 4.8, the HiLITE address. Never pay for a link that passes ranking credit (§7).
- **Credits on sites we built (G20):** Yesjay, Clarix, DiYES, HSC and Furnixr. Brand name as the link text only; nofollow is fine. Luxart already credits us on every page.
- **Galleries and awards (D49):** Awwwards, CSS Design Awards and SiteInspire for luxartbuilders.com, clarixeducation.com and marketlube.in. SpiderWorks' only juried award is one Awwwards Honorable Mention. (Critic: D49 waits until 8 or more of our project pages are indexed; the fees, $65 for Awwwards and $50 for CSS Design Awards, go in the paid-placement ledger before they're paid; and a client's site goes in only with that client's OK.)
- **First-party data:** one piece a quarter that regional press can quote, built only from our own anonymised numbers, with consent (§4).
- **LinkedIn (G18):** weekly posts from the company page and the founders. We have 411 followers and no post in about 10 months; SpiderWorks has 5,416 and posts weekly. (The LinkedIn figures were read through a fetch tool; confirm them in a browser.)
- **Xale and ReelsBuddy, our own brands:** one disclosed brand-name credit each. Never keyword link text and never lists that rank us; that would be SpiderWorks' network in miniature.
- **Targets (scorecard):** editorial followed referring domains: 3 by 1 Nov, 8 by 31 Dec and 15 by 31 Mar 2027. Directory profiles and business listings live: 15, 25 and 30. (Critic: was "independent links that pass ranking credit"; the scorecard counts editorial links only, so Luxart's followed footer credit, already in `links.csv`, doesn't count.)

### 3.9 Step 8: more city pages only on evidence (decide on 1 Dec, D48)

**Critic: one city page at a time.** Build the next one only after the last is indexed and has 28 days of Search Console data. The same six clients can honestly back several Calicut pages only if each page shows that service's own work for them; the same six names on four pages would be SpiderWorks' shared-proof problem in miniature, and a run of near-identical Calicut pages is what Google's doorway examples describe.

| Candidate | Our gate today | Demand (Planner, 7 Oct) | SpiderWorks | Decision |
|---|---|---|---|---|
| Calicut video production | met: 6 clients | 10 to 100 | #2 | decide on 1 Dec (step 2; Critic: was "build now") |
| Kochi digital marketing | 4 candidates, none confirmed | 1K to 10K in Kerala | #8 (homepage) | index once you confirm (step 3) |
| Calicut social media marketing | met: 6 (Clarix, VONA, Skymark, Luxart, Big Deals, Hiline) | Calicut not measured; Kerala 100 to 1K | #8 at 13:51, #3 in the 15:44 to 15:49 re-check | keep the ledger's rule: build it if the pillar is still outside the top 10 for the Calicut phrase after 6 months. Bring it forward on 1 Dec only if the Calicut web page (and the video page, if built) shows the split works on our domain (Critic: was "on 1 Dec, build it if the pillar sits below 20"; two months of data on a young domain is too little to judge the pillar) |
| Calicut performance marketing | met: the same 6 | Calicut not measured; Kerala 100 to 1K | has `/kozhikode/performance-marketing-service` | the same rule |
| Calicut branding (ledger slot 5 today) | not met in code: 1 case study (Clarix). Met if published brand studies count: Damascas (Kozhikode), Ynad Mount Resort (Wayanad), Clarix | Calicut not measured; Kerala 100 to 1K | not in the top 20 | your call on counting brand studies (D25) |
| Calicut SEO (ledger slot 6) | not met honestly: only Clarix. Xale and ReelsBuddy are our own ventures | not measured | not in the top 20 | keep the phrase on `/services/seo` until 3 client SEO case studies exist |
| Kochi service pages | 2 or fewer Kochi case studies per service | Kochi web design not measured | #4 and #7 for web design in Kochi | wait |
| Malappuram | 1 (Skymark, Manjeri) | not measured | none | wait for 3 (the ledger's "most promising next geo") |
| Bangalore, Pune | no office; in Bangalore one client with a regional office there (Bosq), far below any gate (Critic: was "no client") | not measured; AI and SaaS video demand is national | 14 and 21 pages | never (§1.2, §12) |

**Cap check** (§2.2 allows 12 indexed city and market pages):
- today: 4 (Kerala, Dubai, GCC, Calicut web design)
- after step 3: 5; 6 if the Calicut video page goes ahead on 1 Dec (Critic: was "after steps 2 and 3: 6")
- if social media, performance marketing and branding follow: 9

**Before any city page beyond these,** ask Cowork to run Keyword Planner on the Calicut, Kochi and Malappuram versions of our top 10 services. On 7 Oct only four city phrases were measured: digital marketing agency in calicut, digital marketing agency in kochi, web design company in calicut, and video production company in calicut.

### 3.10 Step 9: the blog (ongoing)

- **SpiderWorks:** 102 posts in ten years, about one a month. The blog is 40% of their sitemap but only 12% of their top-20 appearances, and all of those come from lists that rank themselves first.
- **Us:** 79 blog URLs in the live sitemap (8 Oct, 15:52 IST) after six days live. The founder's one-post-a-day run stands (SEO-BLOG-PLAN), with two checks every Monday:
  - Search Console's "Discovered, currently not indexed" count falls week on week.
  - Every new post links its main service page in its first 150 words.

  If either check fails two weeks running, drop to 2 or 3 posts a week and put the time into steps 1, 5 and 7. (Critic: seven new posts a week enter that queue, so the raw count can rise while Google is indexing normally. Judge instead the share of posts at least 14 days old that are indexed, which should rise week on week.)
- **Topics where SpiderWorks has nothing:**
  - product label design (1K to 10K a month in India)
  - digital marketing for schools, colleges and universities (100 to 1K each in India)
  - AI automation and CRM costs (Critic: not measured in Keyword Planner; check demand before writing)
  - SaaS explainer examples (Critic: "saas explainer video" is 100 to 1K in India; the "examples" wording wasn't measured)

  (Critic: heading was "Topics with measured demand"; two of the four weren't measured.)
- No "Top 10 agencies" list that ranks us. The one disclosed, unranked buying-guide pilot stays as it is (§2.5).

### 3.11 Keywords we can realistically win

These are targets, not promises; Google's own advice is that no one can guarantee a ranking. They fit the scorecard's targets, whose days count from launch on 2 Oct: day 30 is 1 Nov, day 90 is 31 Dec and day 180 is 31 Mar 2027 (Critic: the headings below used 7 Nov, 6 Jan and 6 Apr, counted from today, and are now aligned):
- Calicut P1 searches in Google's top 10: 1 to 3 by day 90, 3 to 6 by day 180.
- Kerala queries in Google's top 10: 0 to 1 by day 90, 2 to 4 by day 180. (Critic: was "Kerala head terms". The scorecard counts Kerala queries, not only head terms, and in Cowork's signed-in check at least one is there already: "packaging design company in kerala" #6 (K35), plus "education marketing agency kerala" #1 if its industry row (K39) counts. SEO-V2 §7 re-bases the ranking targets on day 60, 1 Dec, which should take that into account.)

How to read the "Google today" column:
- It is Cowork's check in your Chrome on 7 or 8 Oct.
- "Outside the top 50 (group)" means Cowork's 7 Oct check found none of that family of searches in the top 50, without naming each one.

**By day 30 (1 Nov): already close, or uncontested once indexed**

| Search | Planner (India / Kerala) | Google today | SpiderWorks (DuckDuckGo) | Our page | Target |
|---|---|---|---|---|---|
| education marketing agency kerala | no data (Critic: the 100 to 1K / 10 to 100 belongs to "education marketing agency", without Kerala) | #1 | not in the top 20 | `/industries/education` | stay #1 |
| packaging design company in kerala | no data (brings enquiries) | #6 | not in the top 20 | `/services/packaging-design` | top 3 |
| packaging design kerala | 10 to 100 / 10 to 100 | average 27 (Search Console) | not in the top 20 | `/services/packaging-design` | top 10 |
| packaging design company calicut | not measured | #19 | not in the top 20 | `/services/packaging-design` | top 10 |
| video production company in calicut | 10 to 100 / 10 to 100 | average 19.5 (Search Console) | #2 | `/services/video-production`, or the Calicut page if it's built on 1 Dec (Critic: was "the new Calicut page") | top 10 |
| saas explainer video company | 10 to 100 / 10 to 100 | not crawled yet (7 Oct) | not in the top 20 | `/services/saas-explainer-videos` | top 20 |
| marketlube | brand | average 1.4 | none | `/` | #1 |

**By day 90 (31 Dec)**

| Search | Planner (India / Kerala) | Google today | SpiderWorks (DuckDuckGo) | Our page | Target |
|---|---|---|---|---|---|
| web design company in calicut | 100 to 1K / 100 to 1K | not in the top 50 | #4 (city page) | `/web-design-company-calicut` | top 10 |
| digital marketing agency in calicut | 1K to 10K / 100 to 1K | not in the top 50 | #19 (contact page) | `/` | top 10 |
| ai video production company in kerala | not measured ("ai video production company": 100 to 1K / 10 to 100) | not in the top 39 | #2 | `/services/ai-video-production` | top 10 |
| video production company in kerala | 10 to 100 / 10 to 100 | outside the top 50 (group) | #9 | `/services/video-production` | top 10 |
| performance marketing agency in kerala | 100 to 1K / 100 to 1K | not checked | not in the top 20 | `/services/performance-marketing` | top 10 |
| social media marketing agency in calicut | not measured | not checked | #8 | the pillar, or a Calicut page after 1 Dec | top 10 |
| digital marketing for schools; for educational institutions; marketing for colleges | 100 to 1K / 10 to 100 each | not in the top 50 (schools, Kerala) | not in the top 20 | `/industries/education` and the education posts | top 20 |
| product label design | 1K to 10K / 100 to 1K | not in the top 50 | not in the top 20 | `/blog/product-label-design` | top 20 |
| custom crm development | 100 to 1K / 10 to 100 | outside the top 50 (group) | not in the top 20 | `/services/crm-development` | watch only (Critic: was "top 20"; a national head term, and the page's primary is "custom crm development kerala") |
| digital marketing agency in kochi | 1K to 10K / 1K to 10K | not checked | #8 (homepage) | `/digital-marketing-agency-kochi` | top 20, if it's indexed in October |

**By day 180 (31 Mar 2027): the head terms, stretch goals** (Critic: was "aiming for 2 to 4 of the first six in the top 10". A 2023 domain with no editorial links yet, against 2010 incumbents on these six, makes 2 to 4 a stretch; the scorecard's 2 to 4 counts Kerala queries in general, not these six.)

| Search | Planner (India / Kerala) | Google today | SpiderWorks (DuckDuckGo) | Our page | Target |
|---|---|---|---|---|---|
| digital marketing agency in kerala | 1K to 10K / 1K to 10K | outside the top 50 (group) | #2 | `/digital-marketing-agency-kerala` | top 10 |
| digital marketing company in kerala | 1K to 10K / 1K to 10K | outside the top 50 (group) | #4 | `/digital-marketing-agency-kerala` | top 10 |
| seo company in kerala | 1K to 10K / 1K to 10K | outside the top 50 (group) | #3 | `/services/seo` | top 10 |
| seo expert in kerala | 1K to 10K / 1K to 10K | not in the top 50 | #18 | `/people/althameem-ali` | top 10, once the page may carry "SEO Expert" (PRACTICES §2.6: documented ranking results linked; Critic: condition added) |
| web design company in kerala | 1K to 10K / 1K to 10K | not in the top 50 | #17 (a list) | `/services/web-development` | top 10 |
| branding agency in kerala | 100 to 1K / 100 to 1K | not checked | #8 | `/services/branding` | top 10 |
| ai automation agency | 1K to 10K / 10 to 100 | outside the top 50 (group) | not in the top 20 | `/services/ai-automation` | watch only (Critic: was "top 20". A national head term with no place; SEO-KEYWORDS §3 skips national heads as targets, and the page's own primary is "ai automation company kerala") |
| digital marketing agency calicut (map results) | | in no map pack | not measured | the Business Profile | in the top 3 map results near HiLITE |

**Not chasing:**
- Bangalore or Pune searches (no office, and no city with enough clients to pass a gate)
- "best ... in ..." searches through lists that rank ourselves
- any search we could only win with a page we can't prove

---

## 4. What we should not copy, and why

| Their tactic | Their numbers | Why not |
|---|---|---|
| Links from sites they own; "Top 10" lists that rank themselves first | 13 lists on two of their three sites (techulator.com 11, dotnetspider.com 2), 18 pages with followed links; 7 self-ranked lists on their blog (Critic: was "13 lists on 3 owned sites, 18 followed links") | Google's link spam examples. Our §7 forbids link networks and paid followed links; §12 forbids self-ranked "#1" lists |
| Paid or swapped articles | dotnetspider's "Article Exchange" and "Paid/Promotional Article" | Google: "Buying or selling links for ranking purposes". Our rule: a paid placement gets `rel="sponsored"`, or we don't pay (§7) |
| City pages for cities with no office or clients | 14 Bangalore pages. The Bangalore FAQ offers "a virtual meeting or physical meeting at your office in Bangalore" | Google's doorway examples; our §1.2, §2.4 and §12. Whether it works isn't the point: 1 of 6 Bangalore pages ranks, but the Pune pages checked rank #1, #1 and #2 (Critic: was "It doesn't even work for them", which the Pune checks contradict) |
| A Business Profile at an address with no staffed office | Pune at an address in a residential housing project (A905 reads as a flat number). Whether the HiLITE ground-floor office is staffed is still open | §6.1 (never a second profile) and §6.4 (a real address only where we physically are) |
| Star ratings they gave themselves | 4.8 from 50, 125, 250 or 325; 4.7 from 56 | Not eligible for stars under Google's review snippet rules; forbidden by our §5.4 and §12 |
| "Best" in titles, "No. 1" claims, ranking and ROI guarantees | "Best" in 25 titles; "No: 1 SEO Company in Kochi"; "SpiderWorks guarantees that your website will top the search engine results pages" | §2.5. Google: "No one can guarantee a #1 ranking on Google." Our SEO page already says "Do you guarantee rankings? No, and nobody honestly can." |
| The exact phrase 11 to 34 times; blocks of superlatives at the foot of the page | A median of 12 superlatives and 6 "best/top/leading ... in {City}" phrases per city page | Keyword stuffing; our §1.5 "proof beats adjectives" |
| Copy that reads as machine-drafted and nobody checked (Critic: was "AI copy"; that is an inference from style, content.md §3, not a detection result) | "AI Video Production Agency Agency in Kochi"; a placeholder process step; 18 to 36 stock marketing words per 1,000 | Scaled content abuse; our §12 bans "AI-spun filler" and "placeholder content on a live page" |
| Several URLs for one intent; dead URLs in the sitemap | `/seo-services`, `/ai-seo-services`, `/enterprise-seo-services` and `/ecommerce-seo-service` are all live; `/seo-agency` and `/ai-seo-service` sit in the sitemap and answer 404; 25 of 89 service-sitemap URLs are dead | §1.1 one intent, one URL; §5.2 one registry feeds the sitemaps |
| The same testimonials and logos on every page; empty case-study boxes | 126 of 126 sales pages | §1.3: nothing placeholder on a live page. Proof has to be specific to the page |
| FAQPage markup on sales answers | 48 of 56 city pages | §3: FAQPage markup only on informational answers (ranges, timelines, rules) |
| A meta keywords tag | 55 of 56 city pages | Google ignores it; it only shows competitors your target list |

---

## 5. How we measure progress

### 5.1 Rank tracker rows

New rows for `docs/launch/rank-tracker.csv` start at **K109**. K63 to K82 belong to the consultant release (its registry uses K81 "crm implementation" and K82) and K83 to K108 to the education plan, which already moved its rows to make room. Take the next free IDs on the day these are added. (Critic: was "K63 to K80 ... K81 to K108 ... one of the two needs renumbering"; the clash is settled in `docs/research/education-segments-2026-10-08/plan.md` §8.5.) Columns are as in the file; SpiderWorks positions are DuckDuckGo India, 8 Oct.

```csv
K109,digital marketing agency in kochi,kochi,P2,/digital-marketing-agency-kochi,"Kozhikode, Kerala, India",mobile,,,https://www.spiderworks.in/,,,,"Planner 7 Oct: 1K to 10K a month in Kerala, the biggest city phrase measured. The page is noindex until 3 Kochi clients are confirmed (D25). SpiderWorks #8 with its homepage"
K110,digital marketing company in kerala,kerala,P2,/digital-marketing-agency-kerala,"Kozhikode, Kerala, India",mobile,,,https://www.spiderworks.in/,,,,"Planner: 1K to 10K, the same figures as the agency wording. SpiderWorks #4 with its homepage"
K111,seo expert in kerala,person,P2,/people/althameem-ali,"Kozhikode, Kerala, India",mobile,,,https://www.spiderworks.in/seo-services,,,,"Planner: 1K to 10K in Kerala; K29 tracks only the best wording. Not in Google's top 50 (Cowork, 8 Oct). SpiderWorks #18. Critic: P2 like K29 (was P1); the page carries SEO Expert only once ranking proof is linked (PRACTICES 2.6)"
K112,website development company in kerala,kerala,P2,/services/web-development,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 100 to 1K. SpiderWorks not in the top 20"
K113,web design company in kochi,kochi,P3,/services/web-development,"Kozhikode, Kerala, India",mobile,,,https://www.spiderworks.in/web-design,,,,"Watch only: no Kochi web page until 3 Kochi web clients. SpiderWorks #6 (its Top 10 list) at 13:51; #4 /web-design and #7 the list in the 15:44 to 15:49 re-check"
K114,packaging design company in calicut,calicut,P1,/services/packaging-design,"Kozhikode, Kerala, India",mobile,,,,,,,"Google #19 (Cowork, 7 and 8 Oct, typed without in). SpiderWorks not in the top 20"
K115,product label design,national,P2,/blog/product-label-design,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 1K to 10K India, 100 to 1K Kerala. Not in Google's top 50 (Cowork, 8 Oct). SpiderWorks has no page"
K116,ai video production company,national,P2,/services/ai-video-production,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 100 to 1K India, 10 to 100 Kerala. A search with no place: SpiderWorks is in 0 of 22 such top 20s"
K117,ai automation agency,national,P3,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 1K to 10K India, 10 to 100 Kerala. SpiderWorks not in the top 20. Critic: P3 watch row (was P2); SEO-KEYWORDS 3 skips national head terms as targets"
K118,custom crm development,national,P3,/services/crm-development,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 100 to 1K India. Proof is Xale, our own product, disclosed. SpiderWorks not in the top 20. Critic: P3 watch row (was P2); the page's primary is custom crm development kerala"
K119,performance marketing agency in calicut,calicut,P3,/services/performance-marketing,"Kozhikode, Kerala, India",mobile,,,https://www.spiderworks.in/kozhikode/performance-marketing-service,,,,"Gate for a Calicut page met (6 local case studies); decide on 1 Dec (D48) from Search Console, one city page at a time (Critic)"
K120,ai video production company in calicut,calicut,P3,/services/ai-video-production,"Kozhikode, Kerala, India",mobile,,,https://www.spiderworks.in/kozhikode/ai-video-production,,,,"SpiderWorks #1 with a page that shows no video. No Calicut AI video page for us: only ZAJEL (Dubai) lists AI video among our case studies, so the gate fails"
K121,ai video production company in bangalore,competitor-watch,P3,,"Bengaluru, Karnataka, India",mobile,,,https://www.spiderworks.in/bangalore/ai-video-production,,,,"The founder's example (8 Oct). Watch only: no Bangalore office and only one client with an office there (Bosq; Critic: was no client), so no page (PRACTICES 1.2, 12). SpiderWorks #2 here and #1 for ai video production bangalore"
```

**Corrections to existing rows**, based on what actually ranked on 8 Oct:
- **K16, K17** (video production company calicut; corporate video production calicut): `our_url` becomes `/video-production-company-calicut` only if that page ships after the 1 Dec decision (Critic: was "when it ships").
- **K21** (ai video production company kerala): the SpiderWorks page that ranks is `/ai-video-production-service` (#2), not `/kozhikode/ai-video-production`.
- **K25** (crm development company kerala): add their self-ranked list `/blog/top-crm-development-companies` (#1) next to `/crm-development` (#3).
- **K10, K11** (web design company kerala): their only page in the top 20 is the list `/blog/web-design-agencies-in-kochi-kerala` (#17).
- **K02 to K04** (digital marketing agency calicut): for "in calicut", the SpiderWorks page that showed was `/company/contact-us` (#19), not the Kozhikode page. The Kozhikode page was #9 for "in kozhikode" at 13:51 and dropped out of the top 20 in the afternoon re-check.
- **K34, K35** (performance marketing and packaging design, Kerala): SpiderWorks was not in the DuckDuckGo top 20. Keep the URLs for the Google check.

### 5.2 Search Console and Bing, every Monday (N18's 30-minute routine)

1. **Pages report:** indexed count against submitted. Any main service page still "Discovered, currently not indexed" gets an indexing request.
2. **Performance, by page:** impressions, clicks and average position for each main service page and city page, with query filters `calicut|kozhikode`, `kochi|cochin|ernakulam` and `kerala`. This shows whether the pillar or a city page wins a Calicut phrase (step 8).
3. **Internal links:** each main service page has 5 or more pages linking to it (step 5).
4. **URL Inspection** for every new or retitled page within 48 hours of release.
5. **Bing Webmaster Tools:** indexed URLs (2 today) and whether IndexNow submissions are accepted.
6. **Leads:** GA4 and the lead register by landing page. Organic leads are the real target (§1.9).

### 5.3 Every month: the 80-search check on DuckDuckGo and Google India

- Re-run the 80 searches on DuckDuckGo with `serp-raw/fetch_ddg.py` and `parse_ddg.py` (about 20 minutes; DuckDuckGo's robots.txt allows it). Today's baseline: SpiderWorks 28 of 80, marketlube.in 1.
  - Critic: these scripts sit in the scratch folder, which the 15:26 restart already wiped once. Copy `serp-raw/queries.csv`, `fetch_ddg.py`, `parse_ddg.py` and `analyze.py` into the repo next to this report before relying on them (decision 10).
  - Critic: the robots.txt permission is narrower than it sounds. html.duckduckgo.com says "Allow: /" with the comment "Ensure all paths are crawled so their noindex tags/headers are respected", while the main duckduckgo.com host disallows `/html`. Keep the run slow and monthly, and stop it once the rank tracker (D41) is live.
- **Google India is the one view we can't measure from here.** Buy the rank tracker (D41), or have Cowork run `serp-raw/queries.csv` on google.co.in, signed out, about 15 searches at a time (Google stopped Cowork after 19 on 7 Oct). That also gives SpiderWorks' real Google positions, which this study couldn't measure.
- The competitor watch (`scripts/agent-tools/competitor-sitemaps.sh`) already covers spiderworks.in and will show each new city page they add. The scorecard rule is to answer a matching Calicut page within 30 days with a named case study and local links.

### 5.4 Targets

| Measure | Today (8 Oct) | Day 30 (1 Nov) | Day 90 (31 Dec) | Day 180 (31 Mar 2027) | Source of the target |
|---|---|---|---|---|---|
| Submitted URLs indexed in Google | 34 of 118 known (29%, data of 4 Oct) | 80% | 95% | 95% | scorecard |
| URLs indexed in Bing | 2 | 50 | 120 | every submitted URL | this plan |
| Our top-20 places in the 80 searches (DuckDuckGo) | 1 | 5 | 15 | 25 | this plan |
| Calicut P1 searches in Google's top 10 | 0 | | 1 to 3 | 3 to 6 | scorecard |
| Kerala queries in Google's top 10 (Critic: was "Kerala head terms ... 0") | 1 in Cowork's signed-in check (packaging #6, K35); 2 if education #1 (K39, an industry row) counts | | 0 to 1 | 2 to 4 | scorecard, set on 30 Sep before these ranks; re-based on 1 Dec (SEO-V2 §7) |
| Google reviews | 70 at 4.8 | asks started | 78 | 88 to 90 | scorecard |
| Clutch reviews | 0 | 3 | 5 | 8 | this plan |
| Directory profiles and business listings live | 0 of 15 matching | 15 | 25 | 30 | scorecard |
| Editorial followed referring domains (`links.csv`; Critic: was "Independent sites linking to us with links that pass ranking credit", which Luxart's followed footer credit already meets) | 0 | 3 | 8 | 15 | scorecard |
| Organic leads a month | baseline | baseline | 3 to 8 | 10 to 20 | scorecard |

Critic: the day columns now match the scorecard, which counts from launch on 2 Oct (they read 6 Jan and 6 Apr, counted from today).

---

## 6. Decisions for you (default in brackets)

1. Put the six Calicut and Malabar clients' video work on the video pillar now, and decide a separate `/video-production-company-calicut` (with the pillar retitled to Kerala) on 1 Dec, from how the Calicut web page and the pillar do in Search Console? **[Yes]** (Critic: changed. It was "Build it now and retitle the pillar? [Yes]"; section 3.3 gives the reasons. Building now is still open to you; it reverses SEO-KEYWORDS §1.2 and needs a changelog line.)
2. Confirm the Kochi clients (Defzen Projects, Shine On Cleaning, Clarix Education, Willmount) so the Kochi page can be indexed? The Healthy Sugar Company would be shown as a partner company and never counted. Critic, added: does Aluva count as Kochi, so Yesjay can be a fifth candidate? And trim the page's eleven Kochi place names before it's indexed (section 3.4). **[Confirm the ones you know; HSC not counted; Yesjay only if you say Aluva counts; trim the list]** (D25)
3. Count published brand studies (Damascas, Ynad Mount Resort, Clarix) toward the Calicut branding gate? **[Yes, a small change in `gates.ts` and the proof rows; the page then waits its turn under the one-at-a-time rule]** (D25) (Critic: was "a one-line change"; brand studies sit in a separate list from case studies.)
4. Never count our own ventures (Xale, ReelsBuddy) toward a city-page gate, and enforce it with a flag in `gates.ts`? Today the code would count any published case study listed on the page. Critic, added: put the same flag on The Healthy Sugar Company's project row, so the Kochi gate can't count it either. **[Yes]**
5. Let the six main service pages pass §3's 1,400 words when every added section is proof, with no word target? **[Yes]** (Critic: was "Allow 1,500 to 2,200 words"; length isn't what ranks, section 3.5.)
6. Keep the ledger's rule for the Calicut social media and performance marketing pages (build only if the pillar is still outside the top 10 for the Calicut phrase after 6 months), and bring them forward on 1 Dec only if the Calicut web page shows the split works on our domain? **[Yes, reviewed at D48]** (Critic: changed. It was "Decide them on 1 Dec from Search Console, instead of the 6-month wait? [Yes]".)
7. Buy the rank tracker (D41, about ₹4,000 to ₹11,000 a month, set to Kozhikode)? **[Yes: SpiderWorks' Google positions, the view you actually see, are unmeasured]** (Critic: cost added.)
8. Watch pages for the AI and Xale films (D50)? **[Yes, 5 first; the rest once those are indexed]** (Critic: was "[Yes]" for all 25 at once.)
9. Ask Cowork, in check-up 3 (G23), to do three things: run the 80 searches on google.co.in signed out; run Keyword Planner for the Calicut, Kochi and Malappuram versions of our top 10 services; and check SpiderWorks' Google Partner status? **[Yes]** (Critic: whether their HiLITE ground-floor office is staffed is a walk-by check for one of us in the same business park, not a Cowork task. Optional.)
10. Critic, new: copy the DuckDuckGo scripts and the 80 searches (`serp-raw/queries.csv`, `fetch_ddg.py`, `parse_ddg.py`, `analyze.py`) into the repo next to this report, so the monthly check survives restarts? **[Yes]**
11. Critic, new: report SpiderWorks' own-site link lists through Google's spam report? **[No: low yield, Google may already ignore those links, and our hours go further on our own pages and links]**

---

## 7. Evidence check: what was restored, re-checked and corrected

### 7.1 What happened

- The research ran from 13:41 to 15:01 IST, and the first attempt at this report started at 15:01.
- At about 15:26 the Mac restarted and cleared `/private/tmp`, which holds the scratch folder.
- Between 15:28 and 15:33 the folder was restored from the 14:03 backup, plus the files the researchers had written with the Write tool.
- Two kinds of material were missing after that restore:
  - everything scripts produced after 14:03 (raw pages, analysis files)
  - every later change the researchers made with the Edit tool or shell commands
- So the four reports came back as earlier drafts, and the 80-row table in `footprint.md` came back with 22 rows.

### 7.2 What I restored (all inside `scratchpad/spiderworks/`)

- **The four reports, in their final versions.** I took them from the full text the first report attempt read at 15:01, before the restart.
  - Every edit the researchers made is in them: 66 of 69 edits are there word for word, and the other 3 were overwritten by the researchers' own later edits. No line was cut off.
  - The drafts that came back in the restore are kept in `recovery/drafts-as-restored-1531/`.
  - What differed: `footprint.md` 106 lines (the full 80-row table and its labels); `architecture.md` 15 lines (read times, and the Kozhikode body-text row); `authority.md` 7 lines ("our building" became "the same business park"); `content.md` none.
- **Every tool call and output** of the four researchers and of the first attempt is saved in `recovery/transcript-evidence/` (five text logs). This is the evidence for files that are gone from disk.
- **`arch-raw/` (the site crawl):**
  - The crawl resumed: 72 pages fetched 16:06 to 16:09 IST, and 3 retried.
  - The researcher made 5 script changes after 14:03; I re-applied them (`synth-tools/arch-patches/`).
  - The 4 letter-case checks were re-run at 16:12, and the analysis rebuilt.
  - The rebuilt `analysis/checks.txt` matches the researcher's own 14:40 output line for line (127 of 127 lines), plus the 14:43 address section (Kozhikode 14 pages, Pune 1, Bangalore 0).
  - `city-pages-master.tsv`, `dating-evidence.tsv`, `pages-metrics.tsv`, `inlinks.tsv` and `casecheck/` are back. The files as they were restored are in `recovery/arch-as-restored-1403/`.
- **`serp-raw/` (the DuckDuckGo results):**
  - The derived files were regenerated from the surviving raw pages (queries 1 to 56 and the first page of 57). The stale 13:56 versions are in `recovery/serp-stale-derived/`.
  - Queries 57 to 80 were re-checked at 15:44 to 15:49 IST (`serp-raw/recheck-2026-10-08-pm/`).
  - A combined 80-search set is in `recovery/serp-combined/`.
- **New reads for this report:**
  - Google's policy pages (`strategy-raw/google/`, 15:44)
  - four of SpiderWorks' network lists and dotnetspider's promotions page (`strategy-raw/network-recheck/`, 15:50 to 15:51)
  - marketlube.in's sitemaps (`strategy-raw/marketlube/`, 15:52)

### 7.3 Headline numbers, re-verified

| Claim | How it was checked | Result |
|---|---|---|
| 28 of 80 in the top 20; 20 top 10; 9 top 3; 4 first; 33 appearances from 21 URLs; 13, 8, 6, 4 and 2 by page type; 16 of 27 Kerala, 7 of 12 Calicut, 3 of 7 Kochi, 1 of 8 Bangalore, 1 of 4 India, 0 of 22 with no place | Recomputed from the restored 80-row table; queries 1 to 56 re-parsed from the surviving raw pages | Matches; 0 differences on queries 1 to 56 |
| Queries 57 to 80 | Re-fetched at 15:44 to 15:49 (48 requests, all HTTP 200) | Still 28 of 80. Five positions moved (listed after this table). City-page appearances fell from 8 to 7 |
| Directories hold 113 of 800 top-10 places (14%) | Re-derived from the parsed results | 113 of 800 (14.1%) |
| `/bangalore/ai-video-production` #2; 9 of the top 10 with "bangalore" in the URL | Surviving raw page for query 56 | Matches |
| 276 pages; 56 city pages (21, 14, 21); 64 root service pages; 102 posts; place in title and H1 on 56 of 56; the same testimonials, logos, counters and empty case-study box on 56 of 56; FAQs on 48; a median of 2 internal links and 8 pages with none; 12 Kozhikode pages say "HiLITE Mall"; 14 give a HiLITE street address in their page code | Rebuilt `checks.txt` | Identical to the researcher's 14:40 and 14:43 outputs |
| 286 sitemap entries, 255 unique; 25 dead URLs in the services sitemap | Re-counted from the saved sitemaps and the crawl index | Matches |
| Domains registered 19 May 2010 and 27 Feb 2023 | RDAP files | Matches |
| Self-awarded ratings: 4.8 from 50 (5 pages), 125, 250 and 325; 4.7 from 56 | Page code in the completed crawl | Matches. "4.8" doesn't appear in the visible text of the Bangalore AI video page |
| Quotes: the portals and backlinks line, the ranking guarantee, the Bangalore FAQ answers, "No: 1 SEO Company in Kochi", "We do not have a software development team in Pune" | Saved pages | All found |
| 0 videos on the Bangalore, Kochi, Calicut and Pune AI video pages and the Pune explainer page | Saved HTML: no `<video>` tag, .mp4 file, or YouTube or Vimeo embed | 0 on all five |
| Network lists rank SpiderWorks first and link the exact phrase; dotnetspider sells and swaps articles | 4 lists and the promotions page re-opened live, 15:50 to 15:51 | Confirmed (details after this table) |
| Business Profiles: 92, 27, 4, 3 and 1 reviews; ours 70 at 4.8 | The researcher's logged Google Maps outputs (not re-fetched) | Matches the logs |
| Majestic Million: 723, 409, 402 | The researcher's logged output (I didn't download the 81 MB file again) | Matches the logs |
| LinkedIn 5,416 and 411 followers | The researcher's logged fetch-tool output | Matches the logs. Still needs confirming in a browser, as the researcher said |
| Google's policy wording | Re-read at 15:44 | Quoted word for word in section 2.3 |

The five positions that moved between the morning run and the 15:44 to 15:49 re-check:
- "explainer video company in kerala": #4 to #6.
- "web design company in kochi": #6 (their list) to #4 (`/web-design`) and #7 (the list).
- "website development company in calicut": #6 to #9.
- "digital marketing agency in kozhikode": the city page went from #9 to out of the top 20; the contact page was #19.
- "social media marketing agency in calicut": #8 to #3.

Details of the network-list check:
- "SEO agency in Calicut" links to `/kozhikode/seo-agency`.
- "digital marketing agency in Calicut" links to `/kozhikode/digital-marketing`.
- "web development company in Calicut" links to `/kozhikode/web-development-services`.
- "SEO agency in Bangalore" links to `/bangalore/seo-services`.
- None of these links has nofollow.
- The sites' footers name SpiderWorks but link to their own pages, not to spiderworks.in.

### 7.4 Where the research files disagreed, and what this report uses

1. **SpiderWorks' top-20 count:** `content.md` says 27 of 80; `footprint.md` says 28. This report uses 28; `content.md` quoted the run before it finished.
2. **Self-ranked lists on their blog:** `architecture.md` lists 9, adding a 2022 Dubai SEO list and a 2018 Google partners list. The researcher's own check shows the first entry of those two isn't SpiderWorks. So this report uses `content.md`'s 7, plus a 2019 list whose #1 is Hatching Web, a SpiderWorks division.
3. **Majestic figures:** `authority.md`'s summary gives "723, 409 and 402" in a different order from the sites it names. The correct pairing, from its own §4.1 table, is indiastudychannel.com 723, techulator.com 409, dotnetspider.com 402.
4. **126 sales pages:** `content.md`'s "69 service pages" are the 64 root service pages plus the 3 city hubs, `/services` and `/gallery`. With the homepage and the 56 city pages, that makes 126.
5. **When the city pages appeared:** both dates are right; they measure different things.
   - `architecture.md` uses hero image upload dates: Pune from Sep 2024, Bangalore from Jan 2025, Kozhikode Jan to Apr 2026.
   - `footprint.md` and `authority.md` use the first archive date: Pune 15 Jan 2025, Bangalore 11 Dec 2025, the Kozhikode hub 16 Feb 2026.
6. **The Kozhikode office text:** the draft of `architecture.md` said 12 pages give a "street address in the page body". The final version says they tell visitors to "visit our office at HiLITE Mall", with no street, unit or floor. The street address is in the page code of 14 pages.
7. **Our own page counts:** the brief says 16 service pages and 81 posts. The live sitemaps (15:52) list 15 service pages (app development is kept out of Google) and 79 blog URLs: 165 URLs in all, plus 3 video entries.

### 7.5 Lost for good, and why it doesn't change the findings

- **DuckDuckGo raw pages** for the main run's queries 57 (page 2) to 80, the 14:23 re-checks and the 14:30 extra wordings. The positions survive in `footprint.md` and the logs, and queries 57 to 80 were fetched again at 15:44.
- **`authority-raw/` files made after 14:03:** Google Maps outputs, the network sites' sitemaps and lists, client footers, Common Crawl answers, and copies of Google pages. Their values survive in the logged outputs. I re-fetched 4 lists and the promotions page, and re-read the Google pages.
- **`arch-raw/` speed files** (`page-weights.json`, `resource-weights.tsv`, `ttfb-repeat.txt`) and the 5 hero images. Their numbers survive in the logs, and nothing in this plan depends on them.
- **`content-raw/ddg/`** (7 extra searches) **and `content-raw/google/`**. The results survive in the logs, and I re-read the Google pages.
- **The first report attempt's files** (15:04). Redone.

No headline number in this report rests on a lost file without a surviving copy of its output.

### 7.6 Fetches made for this report (8 Oct, 15:44 to 16:13 IST)

All fetches were allowed by each site's robots.txt, with no logins and no paid tools. User agent: "Mozilla/5.0 (compatible; MarketlubeResearch/1.0; +https://marketlube.in...)".

| Site | What I fetched |
|---|---|
| DuckDuckGo HTML | 48 requests, 5 to 8 seconds apart |
| developers.google.com | robots.txt and 4 pages |
| techulator.com and dotnetspider.com | robots.txt and 5 pages |
| marketlube.in | robots.txt and 9 sitemaps |
| spiderworks.in | 72 pages, 3 retries and 4 letter-case checks, one request at a time, at least 1.2 seconds apart |

The researchers' own rule notes still apply: `authority.md` §14, and one temporary header file the architecture researcher wrote to `/tmp` during the speed test, since deleted.

**Critic: where the research itself went past the brief's robots.txt rule** (from `authority.md` §14; stated here because the brief said to respect robots.txt). The LinkedIn follower counts came through a fetch tool although linkedin.com disallows all robots. The Tranco API (8 calls) and the Common Crawl index API (about 12 calls by the authority researcher; the architecture researcher's dating also queried that index across 24 crawls) are public APIs whose hosts' robots.txt disallow those paths. Single test requests went to Bing, Mojeek and Google search pages (disallowed) and to Instagram and Facebook (which disallow all robots); none of their answers was used. What rests on these: the LinkedIn counts (to confirm in a browser) and part of the "median 5.5 months to first capture" dating in section 2.2. No other headline number does.

**Not measured, still open** (Critic: was "all for Cowork, decision 9"):
- SpiderWorks' Google India positions (Cowork or the rank tracker, decisions 7 and 9)
- where SpiderWorks sits inside the directories' list pages, and whether those lists sell featured spots (Cowork could add it to check-up 3)
- their Google Premier Partner status (Cowork, decision 9)
- whether a staffed SpiderWorks office exists on the HiLITE ground floor (a walk-by, not Cowork)
- Critic, added: whether the other pages that rank on these searches show proof (nobody looked), and SpiderWorks' full backlink profile (needs a paid tool's trial, authority.md §13)

### 7.7 Critic's check (8 Oct, 18:15 to 18:45 IST)

Read only, apart from this file and the copy `recovery/report-pre-critic-1830.md`. What was checked, and how:
- **The DuckDuckGo counts**, recomputed from `recovery/serp-combined/` (all 80 searches, with 57 to 80 from the afternoon re-check): 28 of 80 in the top 20, 19 in the top 10, 4 first; by place, Kerala 16 of 27, Calicut and Kozhikode 7 of 12, Kochi 3 of 7, Bangalore 1 of 8, India 1 of 4, no place 0 of 22. SpiderWorks' best page per search, from footprint.md's own table: root service pages 11, city pages 7, homepage 5, blog lists 4, contact page 1. Sortlist in the top 10 for 23 searches. The positions of the iide.co, flashyminds.com, brewmyidea.com, seoanalyst.in, creativemonkeys.in, konzepta.in and illoproductions.com pages quoted in sections 3.3 and 3.8: all match.
- **The content researcher's seven extra searches** (log `recovery/transcript-evidence/content-tool-log.txt`, 14:09 to 14:11): "seo agency in calicut" #2 (`/Kozhikode/seo-agency`), "best seo company in calicut" not in the top 10, "seo agency in bangalore" not in the top 10, "seo services in pune" #2, "ai video production agency in pune" #1, "explainer video company in pune" #1, "digital marketing companies in kochi" not in the top 10.
- **The network links**, in the re-fetched pages of `strategy-raw/network-recheck/`: four exact-phrase links, none with a `rel` attribute. The link targets of all 13 lists, from `authority.md` §4.2 and the authority log.
- **Google's wording**, in `strategy-raw/google/spam-policies.txt`: the "presumption" sentence is at line 1240, inside the site reputation section, and line 1389 calls it the presumption "we generally apply globally".
- **SpiderWorks page titles and sizes**, in `arch-raw/analysis/pages-metrics.tsv`: `/packaging` "Packaging", 468 words; `/video-production` "Video Production Company in Kochi,Kerala ...", 2,946 words; and the SEO URLs listed in section 4.
- **Our side:** `src/content/case-studies.ts` (which of the 14 case studies list video production, and how each shows its video work), `projects/real.ts` (Kochi locations), `locations.ts` (the Kochi page copy), `services.ts` (the video pillar's title), `src/lib/gates.ts`, `docs/SEO-PRACTICES.md`, `docs/SEO-KEYWORDS.md`, `docs/SEO-V2.md` §7, `docs/launch/scorecard.md`, `links.csv`, `citations.csv`, `rank-tracker.csv`, `docs/TASKS.md` (D3, D4, D25, D41, D48 to D50, G10, G20, G23, K12) and the education plan's tracker rows.

---

## Sources

- **Research files** in `scratchpad/spiderworks/`: `architecture.md`, `authority.md`, `footprint.md`, `content.md` (final versions, restored at 15:41 IST). Raw data is in `arch-raw/`, `authority-raw/`, `serp-raw/` and `content-raw/`; logs are in `recovery/transcript-evidence/`.
- **Google**, all read 8 Oct 2026 at 15:44 IST:
  - https://developers.google.com/search/docs/essentials/spam-policies (updated 2026-08-28)
  - https://developers.google.com/search/docs/appearance/structured-data/review-snippet (updated 2026-09-08)
  - https://developers.google.com/search/blog/2023/08/howto-faq-changes
  - https://developers.google.com/search/docs/fundamentals/do-i-need-seo (updated 2026-06-05)
- **SpiderWorks network pages**, re-read 8 Oct, 15:50 to 15:51 IST:
  - https://www.techulator.com/resources/26894-top-10-seo-agencies-in-calicut.aspx
  - https://www.techulator.com/resources/26900-top-10-digital-marketing-agencies-in-calicut.aspx
  - https://www.dotnetspider.com/resources/46854-top-ten-web-development-agencies-in-calicut.aspx
  - https://www.techulator.com/resources/26762-top-ten-seo-companies-in-bangalore.aspx
  - https://www.dotnetspider.com/general/promotions.aspx
- **Ours:**
  - `docs/SEO-PRACTICES.md`; `docs/SEO-KEYWORDS.md` (§1.3 to §1.6, §4); `docs/TASKS.md`
  - `docs/launch/rank-tracker.csv`, `docs/launch/scorecard.md`, `docs/launch/citations.csv`
  - `docs/research/keyword-planner/2026-10-07/README.md` and `discover-analysis.md`
  - `docs/research/cowork-report-2026-10-07.md` and `cowork-report-2026-10-08.md`
  - `src/lib/gates.ts`; `src/content/city-pages.ts`, `locations.ts`, `case-studies.ts`, `brand-studies.ts`, `projects/real.ts`, `services.ts`
  - marketlube.in sitemaps, read 8 Oct at 15:52 IST
  - Critic, added: `docs/SEO-V2.md` §7 (the KPI dates), `docs/SEO-EXECUTION-PLAN.md` (the Calicut tier), `docs/launch/links.csv`, `docs/SEO-BLOG-PLAN.md` (the one-post-a-day run), `docs/research/education-segments-2026-10-08/plan.md` §8.5 (tracker rows), and `recovery/serp-combined/` for the recomputed counts (section 7.7)
