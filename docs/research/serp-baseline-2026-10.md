# SERP and site baseline before the cutover (N7a, N7c)

**Captured:** 30 Sep 2026, 16:19 to 16:40 IST, by the Phase B launch-packs session (H22). **Re-run:** in launch week from a Kozhikode location with the rank tracker (`docs/launch/rank-tracker.csv`), then monthly.
**Why it exists:** B1 (Next.js vs WordPress) and B2 (our relaunch log) need "before" numbers, and the old site's numbers are gone once DNS moves. SEO-KEYWORDS also asks for a dated brand and P1 check before launch.

**Read the rankings with care.** They come from the session's web search tool, which searches a **US web index** with no location and no personalisation. It is not Google from Kozhikode: no map pack, no AI Overview and no local results are visible, and positions can differ from what a buyer in Calicut sees. Treat each list as "who is visible for this query", not as a Google rank. The Kozhikode-located check is the rank tracker's job in launch week (SEO-KEYWORDS gate).

AI-assistant answers are **not** captured here (no tool in this session can query ChatGPT, Gemini, Perplexity, Copilot or Google AI Mode). The ten prompts and the monthly recording sheet are in `docs/research/ai-prompts.md`; month 0 should be recorded by hand before the cutover.

---

## 1. Brand SERPs (US web index, 30 Sep 2026)

| Query | Results, in the order returned | marketlube.in |
|---|---|---|
| `marketlube` | 1 Facebook page (facebook.com/people/Marketlube/61552007369195) · 2 LinkedIn, Althameem Ali ("Founder Marketlube") · 3 Pinterest "Marketlube Softwares" · 4 Pinterest "zaman marketlube" · 5 Glassdoor job listing (UI/UX Designer, Calicut) · 6 ccglobalcareers.com job portal · 7 marketlube.com, parked, "for sale, $9,995" · 8 Wikipedia noise · 9 creativehut.org "Market Lube" · 10 Wikipedia noise | **absent** |
| `marketlube.in` | 1 Facebook page · 2 LinkedIn, Althameem · 3 LinkedIn, Fidal P ("Marketlube") · 4 magicpin "Marketlube \| Digital Solutions" (Hilite Mall) · 5 Pinterest "Marketlube Softwares" · 6 jobsbrij.com ("MARKETLUBE") · 7 Glassdoor · 8 ccglobalcareers.com · 9 jobsbrij.com ("MARKET LUBE") · 10 creativehut.org | **absent** |
| `market lube calicut` | 1 Indeed "Market Lube Jobs" · 2 creativehut.org "Market Lube" · 3 jobsbrij.com "Market Lube" · then lubricant dealers and Wikipedia noise | absent |
| `Marketlube Calicut digital marketing HiLITE Business Park` | 1 LinkedIn, Althameem · 2 Facebook page · 3 Indeed search page · 4 Regus HiLITE · 5 HiLITE Facebook · 6 magicpin listing · 7 Wikipedia HiLITE · then HiLITE property pages | absent |

**What the snippets say about us** (these are the facts AI answers and knowledge panels are built from today):
- Name variants in use: "Marketlube", "Market Lube" (Indeed, jobsbrij, creativehut), "Marketlube | Digital Solutions" (magicpin), "Marketlube Softwares" (Pinterest).
- Email in snippets: **marketlubein@gmail.com** (Facebook, creativehut, jobsbrij), with hello@marketlube.in on some job posts.
- Phones in snippets: **+91 90616 63675** (magicpin, Facebook) and **+91 62821 94930** (a jobsbrij job post). The second number is not on the site.
- Address in the magicpin listing: "4th floor, HiLITE Business Park, 1414, HiLITE City, Bypass, Thondayad, Kozhikode, Pantheeramkavu, Kerala 673014". The format looks like a Google Maps address, so it may be how the Business Profile writes the street (PENDING #21). **Not adopted:** `site.nap` stays as it is until the founder reads the street from the Business Profile dashboard.
- Rating: magicpin shows **4.9 from 59 ratings** for "Marketlube | Digital Solutions". The page doesn't say where the ratings come from (magicpin often mirrors Google's). Check the Business Profile's own review count when it is claimed (#4); if it already holds reviews, re-base the reviews KPI (SEO-V2 §7) as "new reviews".
- Description in the magicpin listing (probably from the Business Profile): "Marketlube is Kerala's finest digital partner, offering expert website design and development along with result-driven digital marketing solutions." It will be replaced by the pack in `docs/launch/gbp-pack.md`.

**Compared with EXECUTION-PLAN §0 (29 Sep, another tool):** that pass saw marketlube.in at about #8, titled "Market Lube". This index shows it nowhere in the top 10 for the brand. Either way, the brand SERP is owned by profiles and job boards, which is what the KPI "brand query #1 in 30 days" has to overturn.

---

## 2. P1 service SERPs (US web index, 30 Sep 2026)

Marketlube appears in **none** of them. Competitors from our watchlist (SEO-PRACTICES §11) are in bold.

| Query | Owner page (SEO-KEYWORDS) | Results, in order |
|---|---|---|
| digital marketing agency calicut | `/` | TechBehemoths list · **Quadcubes** home · Quora thread · **Mentegoz** `/digital-marketing-company-kozhikode-kerala` · **Do Studio** home · **LoudIMC** · Domaindotin · Jiobix |
| digital marketing agency kozhikode | `/` | TechBehemoths list · Traffictail list · **SpiderWorks** `/kozhikode/digital-marketing` · **Mentegoz** · ioNob · Jiobix · **LoudIMC** · Maxlead · Orexis |
| digital marketing agency kerala | `/digital-marketing-agency-kerala` | LinkedIn "Kerala Digital Marketing Agency" · **Dinero** · SRV Infotech · **Quadcubes** · Blusteak · **SpiderWorks** · Ormeon · Storycat list · Coralbees list |
| web design company calicut | `/web-design-company-calicut` (not built; interim `/services/web-development`) | **Mentegoz** home · BackB · Obrasoft · Thinq Proto · Zeptt · Calicut Web Designers · Sabeer M · Otwo Designs · Al Katef |
| web design company kerala | `/services/web-development` | Instagram (cochinwebdesign) · DesignRush Kochi list · **Mentegoz** `/web-design-company-kerala` · Progbiz · Orange Dice · Bitwissend · a "top 10" list · a "top 5" list · Planet Logics |
| branding agency calicut | `/branding-agency-calicut` (not built; interim `/services/branding`) | Brewmyidea "Top 20" list · Water Creative · **LoudIMC** · Bytset · Coralbees · The Branding Company · The Poetic Ads · 3C Brand Hub · Noviindus |
| branding agency kerala | `/services/branding` | **SpiderWorks** `/branding` · **Quadcubes** `/branding-agency-in-kerala/` · Progbiz · Maitri · Beegains · Seeroo · Storycat · Dexito · Teekeycee |
| video production company calicut | `/services/video-production` | **SpiderWorks** `/kozhikode/video-production` · Cineloom (3 URLs) · Illo Productions · Volant · VistGrow · Konzepta · Creative Monkeys |
| video production company kerala | `/services/video-production` | Wikipedia category · TechBehemoths list · **SpiderWorks** `/video-production/` · **Quadcubes** `/best-video-production-company-in-kerala/` · Wikipedia noise · Mantra · Progbiz |
| social media marketing agency calicut | `/services/social-media-marketing` | Codenex · **SpiderWorks** `/kozhikode/digital-marketing` · Artslant post · **Do Studio** home · RDW Media · D-Lokam · Wydex · Bloombiz · Konzepta |
| crm development company kerala | `/services/crm-development` | Sage Software · TechBehemoths list · **SpiderWorks** blog "Top 10 CRM development companies" · **SpiderWorks** `/crm-development/` · Notebyte · Tekhive |
| education marketing agency kerala | `/industries/education` | LinkedIn "Kerala Digital Marketing Agency" · Graffiti9 · Inbeat list · Noir and Blanco list · Ormeon · Blusteak · Progbiz list |
| best seo expert in kerala | `/people/althameem-ali` | Graffiti9 (Anish Vijayan) · **Quadcubes** SEO page · Kiran Johnson · Francis Joy · a "Top 10" list · D-Lokam "Top 3" · Anitha · Kiran (second site) · Rahoof · Digital Communicator |

**Patterns worth acting on**
- **Lists own the "best" and city heads:** TechBehemoths ranks first for two of the three Calicut digital-marketing queries and appears for video and CRM too. A complete TechBehemoths profile (month-1 list in `docs/launch/nap.md`) is the quickest way onto those pages.
- **Calicut web design is open:** small home pages and freelancers, as EXECUTION-PLAN Appendix A graded it (Low). It is the strongest case for building `/web-design-company-calicut` as soon as #5 (client cities) lands.
- **The person query is a field of individual consultants' own sites**, several titled "No.1" or "Best". Our person page won't join that race with self-ranking (PRACTICES §2.5); proof pages and the relaunch log are the route.
- **Industry intent (education) has only a few specialists** (Graffiti9, Ormeon): VONA, Skymark, Clarix and DiYES give `/industries/education` more proof than any of them shows.

### 2.1 Second check, 30 Sep 2026, about 21:40 IST (the pilot guides' candidate lists)

Same tool and caveats. Run for the B4 and B5 drafts (`docs/drafts/`), whose candidate lists are the union of both checks that day.

| Query | Results, in order |
|---|---|
| digital marketing agency calicut | TechBehemoths list · Quora thread · **Quadcubes** home · **Mentegoz** `/digital-marketing-company-kozhikode-kerala` · **Do Studio** home · **LoudIMC** home · Domaindotin home · Jiobix home · a Wikipedia page (noise) |
| digital marketing agency kozhikode | Traffictail list · **Mentegoz** · **Quadcubes** · Jiobix · Orexis · **LoudIMC** · NJ Graphica list · Sortlist list · **Influocial** home |
| web design company kerala | **Mentegoz** `/web-design-company-kerala` · Progbiz web design page · a "Top 10" list (seoexpertkiran.in) · Kerala Web Design Company · a "Top 5" list (aneizweb.in) · Planet Logics · Crantia `/best-web-design-company-in-kerala/` · Techsoft Web Solutions · a StackShare page |
| best web design agency in kerala | TechBehemoths list · aneizweb "Top 5" · phitany "Top 5" · **WebCastle** blog "Top 10" · **WebCastle** home · Sortlist (web design) · Crantia's own list page · Sortlist (web development) · Techsoft Web Solutions |

Marketlube is absent from all four, as in the first check. Lists and directories hold two to four of the ten places on every query.

---

## 3. Client-brand SERPs (US web index, 30 Sep 2026)

These are the queries SEO-V2 §4D asked to add to the tracker. Our case study is the page that should appear; today none is public (push 3 publishes them on the review link, which is noindex until the cutover).

| Query | What ranks | Opening for our case study |
|---|---|---|
| vona school of design | US and European namesakes only (Kenneth Vona Construction, VONA writers' foundation, Syracuse, Basel, PolyU) | **Wide open.** vonasod.com isn't in the top 10 of this index. A link back from vonasod.com would help both sites |
| skymark education | Crunchbase · LinkedIn company · LinkedIn (a partner) · X · LinkedIn · SkyMark Corporation · YouTube · Facebook · Zauba (Skymark Education LLP) · Expertia | Good. skymark.in isn't in the top 10 |
| luxart builders | Instafinancials (Luxart Builders Private Limited) · Canadian and US namesakes · Neusource | Open. luxartbuilders.com isn't in the top 10 |
| hiline developers calicut | Facebook (Hiline Construction) · HiLITE pages ×4 · hilinedevelopers.com (not ours) · Instagram · LinkedIn | Good for "hiline developers case study"; the brand head belongs to Hiline's own site |
| big deals realtors calicut | Crunchbase · Facebook · Quickerala · 99acres ×2 · RealEstateIndia ×2 · ExportersIndia ×2 · ContactOut | Good: directories only |
| bosq | Wikipedia · BOSQ LinkedIn · a DJ, a US restaurant and their pages | Hard for the bare word; target "bosq case study" and "bosq 3d product films" |
| bosq ergonomic chairs | LinkedIn post · BOSQ UAE LinkedIn · BOSQ LinkedIn · Facebook · bosq.in ×5 | Bosq's own; not a target |
| yesjay associates / yesjay | Instagram · LinkedIn ×2 · Indeed · Facebook · Internshala · YouTube · yesjay.in (#9 for "yesjay associates") | Moderate: socials and yesjay.in hold it |
| clarix education | Clarix Technologies (US, 7 of 10) · clarixeducation.com (#7) | Good for "clarix education case study / kerala" |
| xale crm study abroad | xale.in holds the top five | Our Xale study supports, doesn't compete |

---

## 4. The old site (www.marketlube.in), measured before the cutover

Checked 30 Sep 2026, 16:20 IST, from the office Mac (requests reached Vercel's Mumbai edge, `x-vercel-id: bom1`). Content findings are in `docs/research/live-site-audit.md`; these are the numbers B1 and B2 need.

| Measure | Old site | How |
|---|---|---|
| HTML sent to crawlers | **898 bytes**, `<div id="root"></div>` and nothing else: no visible text, no H1, no meta description, no canonical, no structured data | `curl https://www.marketlube.in/` |
| Title | "Market Lube" | same |
| Time to first byte | 0.71 s (one sample) | `curl -w %{time_starttransfer}` |
| JavaScript | one bundle, **381,445 bytes** (125,122 bytes compressed) | `curl` on `/assets/index-DL22DC1d.js` |
| CSS | 26,110 bytes (5,657 compressed), plus Google Fonts: Poppins in 18 styles and Noto Sans | same |
| `/robots.txt` and `/sitemap.xml` | both answer 200 with the same HTML shell (`text/html`): no robots rules and no sitemap | `curl` |
| Text after JavaScript runs | about **294 words**, including template text from another agency's case study ("Mannson Freight… engaged Phunk") and a "Branding & Designing" card carrying the performance-marketing paragraph | rendered remotely by Jina Reader (`r.jina.ai`), which runs a headless browser |
| Images on the home page | 46 image tags (44 distinct Cloudinary files, plus the logo); the audit found 3–9 MB originals | rendered page; live-site audit |
| Links | every "See full case study" goes to Instagram; navigation is `#home`, `#service`, `#portfolio` anchors | rendered page |
| Lighthouse (mobile, desktop) | mobile performance **61**, desktop **86** (medians); page weight **about 48 MB**, see §4.1 | local Lighthouse 13.5 |

**Lighthouse / PageSpeed:** the keyless PageSpeed Insights API refused both runs at 16:19 and again at 21:23 (HTTP 429, daily quota 0 for anonymous callers). A local Lighthouse 13.5 run (below) ran at 21:33 to 21:35 through the heavy slot, while the device audit was also running, so the timing metrics are indicative only; the byte and request counts don't depend on machine load. **Before the cutover, one person still runs PageSpeed by hand** (2 minutes): open https://pagespeed.web.dev/, test `https://www.marketlube.in/`, and save the mobile and desktop reports as PDF into `docs/research/baseline/`. PageSpeed's lab data runs on Google's servers, so it is the number to quote in B1; the local numbers stand in until then.

### 4.1 Lighthouse results (local, 30 Sep 2026, 21:33 to 21:35 IST)

Lighthouse 13.5.0 (node CLI, headless Chrome), all four categories. Mobile: the default simulated throttling (Moto G Power, slow 4G), 3 runs. Desktop: `--preset=desktop`, 2 runs. Summary of every run: `docs/research/baseline/old-site-lighthouse-2026-09-30.json` (the full reports stay in the scratchpad).

| Mode | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | Speed Index | Page weight | Requests |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Mobile (median of 3) | **61** (54, 61, 63) | 87 | 100 | 83 | 2.6 s | 3.4 s | 735 ms | 0 | 13.6 s | **47.96 MB** | 97 |
| Desktop (runs 1 and 2) | **83, 89** | 82 | 100 | 83 | 0.6 to 0.7 s | 0.7 to 0.8 s | 72 to 212 ms | 0 | 5.6 to 6.7 s | 47.9 MB | 96 |

- **Where the weight comes from:** 76 image requests carry 46.8 MB, almost all from Cloudinary originals (the 3 to 9 MB files the live-site audit found). JavaScript is 728 KB over 3 requests, fonts 142 KB, the HTML document 1 KB.
- **Failing audits (mobile):** SEO `meta-description` and `robots-txt` (the robots file is the HTML shell); accessibility `color-contrast`, `heading-order` and `link-name`.
- **Why SEO still scores 83:** Lighthouse checks the page after JavaScript runs, so it sees the rendered title and links. A crawler that reads only the first HTML gets the 898-byte shell above.
- Mobile TBT varied from 497 to 5,694 ms between runs (machine load); the median is the number to use. The PageSpeed report, when someone runs it, replaces these timings.

---

## 5. What else must be captured before DNS moves

- [ ] **Search Console export** for the `www` property: Pages → Indexed, and Performance (queries and pages, last 16 months) as CSV into `docs/research/baseline/`. Needs #32. B2's month-0 entry uses it.
- [x] **Local Lighthouse** of the old site (§4.1, 30 Sep 2026, 21:35).
- [ ] **PageSpeed report** of the old site (above): Google's servers, the number B1 quotes.
- [ ] **AI answers month 0** (`docs/research/ai-prompts.md`), on the phone, before the new site is indexed.
- [ ] **Business Profile insights** (views, calls, direction requests, last 6 months), once #4 gives access.

Sources: search results above as returned by the session's web search on 30 Sep 2026; magicpin listing https://magicpin.in/Kozhikode/Hilite-Mall/Other/Marketlube-|-Digital-Solutions/store/2526304/ (read 30 Sep 2026); old-site measurements with `curl` and https://r.jina.ai/ (30 Sep 2026).
