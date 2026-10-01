# Kerala business website index: method and sampling frame (N24, prep)

**Written:** 30 Sep 2026 (Phase B launch packs, H22). **Status:** method only; no site has been measured. **Due:** live by month 4 (SEO-BLOG-PLAN §D), so data collection starts in month 2 and writing in month 3. **Why:** it is the first link-earning asset in the plan (EXECUTION-PLAN §6 channel 2): a dated, repeatable study of how Kerala businesses' websites perform, pitched to Dhanam, the Mathrubhumi and Manorama business desks, KSUM and TiE Kerala. It also feeds B1 and the web pillar with numbers nobody else has.

---

## 1. The question

How do the websites of Kerala businesses do on the basics that decide whether a customer, Google or an AI assistant can use them: speed on a phone, security, whether the text is in the first HTML, and whether the business is described in a way machines can read?

## 2. The sample: about 150 home pages, drawn from public lists

Each segment is drawn from a public list, so anyone can repeat the draw. Within a list, sites are picked at random with a fixed seed (recorded below), skipping entries without a working website.

| Segment | Sites | Source list (public) |
|---|---|---|
| Builders and developers | 25 | promoters registered with Kerala RERA (rera.kerala.gov.in) |
| Hospitals and clinics | 25 | NABH-accredited hospitals and clinics in Kerala (the NABH portal) |
| Colleges and schools | 25 | institutions in Kerala from the NIRF rankings and AICTE's approved list |
| Hotels, resorts and homestays | 20 | Kerala Tourism's approved and classified accommodation lists |
| Retail, jewellery and food brands | 20 | Kerala-headquartered brands from public trade lists (for jewellers, a hallmarking registration search in Kerala districts) |
| IT companies and startups | 20 | the company directories of Technopark, Infopark and Govt. Cyberpark, and Kerala Startup Mission's startup list |
| Listed companies | 15 | NSE and BSE listed companies with a registered office in Kerala |
| **Total** | **150** | |

**Excluded:** our own clients and our own sites (a conflict of interest), digital agencies (competitors), government sites, and any site that doesn't load on two attempts on different days. Excluded counts are published with the results.

**Random seed:** ______ (record it before the draw). **Draw date:** ______. **Lists downloaded on:** ______ (keep a dated copy of each list in `docs/research/baseline/website-index/`).

## 3. What we measure on each home page

Every measurement is taken on the same day for the whole sample, from the same place, and repeated once if it fails.

| Measure | How | Why a reader cares |
|---|---|---|
| HTTPS with a valid certificate; HTTP redirects to HTTPS | `curl` | security warnings lose visitors |
| Lab performance on a phone: score, LCP, TBT, CLS, page weight | PageSpeed Insights API (Google's servers), mobile | speed on the phones most customers use |
| Field Core Web Vitals, where Google has them | the Chrome UX Report API, origin level | real visitors, not a lab |
| Words of text in the first HTML | `curl`, scripts and styles stripped | what search engines and AI crawlers read first |
| Title and meta description present, unique from the brand name alone | `curl` | the search result a customer sees |
| Structured data describing the business (Organization or LocalBusiness) | the JSON-LD in the page | how machines learn the business's name, address and phone |
| `robots.txt` and an XML sitemap that answer as text and XML | `curl` | crawl basics |
| An `llms.txt` file | `curl` | a new signal for AI assistants (report it, don't grade on it) |
| A mobile viewport tag | `curl` | the minimum for phone layout |
| A WhatsApp or phone link on the home page | `curl` | how Kerala customers actually get in touch |
| The platform (WordPress, Next.js, Shopify, Wix and so on) | HTML and header signatures, recorded as "detected" | lets B1's comparison use Kerala data |

**Access:** the keyless PageSpeed Insights API refused requests on 30 Sep 2026 (HTTP 429, quota 0), so the study needs a free Google Cloud API key with the PageSpeed Insights and CrUX APIs enabled. **Default if no key arrives:** run Lighthouse locally through the heavy slot at night (mobile, three runs, median), and say so in the method; the CrUX column then stays empty. The key is not secret-sensitive, but keep it out of the repo (an environment variable).

## 4. What we publish

- **One page under `/research`** (a route the build session adds when the study is written, with its SEO-KEYWORDS row): the headline findings, a chart per measure, the method in full, the lists and the seed, and the date.
- **Results by segment, not a league table of named businesses.** **Default recorded 30 Sep 2026:** the downloadable table uses anonymous site IDs, and any business can ask for its own row. These businesses are potential clients, not competitors, and a study that names and scores them earns links from journalists but costs goodwill with the people we want to work with. The founder can reverse this.
- **A dated refresh every year,** with the same method, so the changes become the story.
- **Every number traces to the raw data** kept in `docs/research/baseline/website-index/<date>/`.

## 5. Pitch list (from SEO-BLOG-PLAN §D)

Dhanam · the Mathrubhumi business desk · the Manorama business desk · Kerala Startup Mission · TiE Kerala · college marketing and commerce departments. One founder LinkedIn post and one Business Profile post on the day it goes live (PRACTICES §4).

## 6. Checklist

- [ ] API key, or the local Lighthouse default recorded
- [ ] Lists downloaded and dated; seed recorded; draw made
- [ ] Measurements run on one day; failures re-run once; raw data saved
- [ ] Findings drafted with the author (Althameem Ali by default, PENDING #26 mapping); every number checked against the raw data
- [ ] `/research` route, SEO-KEYWORDS row, sitemap and `llms.txt` entry (build session)
- [ ] Pitch sent; responses logged in `docs/launch/links.csv`
