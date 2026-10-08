# NAP master and citation plan (N9)

**Written:** 30 Sep 2026 (Phase B launch packs). **Status: HOLD.** Nothing in this file is pasted anywhere until **PENDING #21** (how the verified Business Profile writes the street) and **#19** (the registered legal name) are answered. A citation created with the wrong street has to be found and fixed again later, which is the work this file exists to avoid.

**Update 8 Oct 2026 (founder):** the office is "1414, Phase 1, Hilite Business Park, Calicut, 673014" and the main phone is +91 90616 63675 (D1, D2 in docs/TASKS.md). PENDING #21 is closed: the site's street is `1414, 4th Floor, Phase 1, HiLITE Business Park` (the Business Profile writes "1414, 4th floor, HiLITE Business Park", so both are named). The Business Profile keeps its address (an address edit risks re-verification); its main phone becomes +91 90616 63675 with 085903 45332 as an additional number, after the edit pause (from about 9 to 12 Oct). Directory profiles use `site.nap` exactly.
**Rules:** EXECUTION-PLAN §4.3 and Appendix B, PRACTICES §1.6 (one master NAP, identical everywhere) and §6.3 (citations and B2B directories are different lists; most directory links are nofollow and count as citations, not links), CUTOVER-RUNBOOK §12 (retire the Gmail). The sheet of every listing, found or planned, is `docs/launch/citations.csv`.

---

## 1. The master record (paste values)

| Field | Value | Source |
|---|---|---|
| Business name | `Marketlube` | `site.name`. Never "Market Lube", "Marketlube \| Digital Solutions" or "Marketlube Softwares" |
| Legal name | `Marketlube` until #19 names the registered entity | `site.legalName` |
| **NAP string** | `Marketlube, 1414, 4th Floor, Phase 1, HiLITE Business Park, Kozhikode, Kerala 673014, India` | `site.nap` |
| Address line 1 | `1414, 4th Floor, Phase 1, HiLITE Business Park` | `site.address.street` |
| Address line 2 | leave empty | |
| City | `Kozhikode` (write "Calicut" only in prose) | `site.address.locality` |
| State | `Kerala` | |
| PIN code | `673014` | |
| Country | `India` | |
| Map pin | `11.2478273, 75.8341349` | the Maps place `/g/11vzs1jlmz` |
| Phone | `+91 90616 63675` (forms that want digits only: `919061663675`) | `site.phone` |
| WhatsApp | `https://wa.me/919061663675` | `site.whatsapp` |
| Email | `hello@marketlube.in` | `site.email`; the old Gmail is retired everywhere |
| Website | `https://marketlube.in` plus the per-source tag in §3 | canonical host is the apex |
| Hours | Monday to Saturday, 09:30 to 18:30; Sunday closed | `site.hours` |
| Founded | `2022` | `site.founded` |
| Founders | Althameem Ali (Co-founder) · Fidal P (Co-founder) | `authors` in `site.ts` |
| Tagline (short fields) | `A growth partner for brands across India & the Gulf` (51 characters) | `site.tagline` |
| Description, 160 characters | `Marketlube is a digital marketing agency and growth partner in Calicut, Kerala: ads, social, SEO, branding, video, websites and CRMs since 2022.` (144) | written for this sheet |
| Description, 750 characters | the Business Profile description, `docs/launch/gbp-pack.md` §3 (723) | one text everywhere |
| Services | the 13 names in `gbp-pack.md` §5 (no app development while gated) | `services.ts` |
| Categories | Marketing agency first; then advertising, web design, video production, branding, whichever the directory offers | EXECUTION-PLAN §4.1 |
| Service area | Kozhikode, Malappuram, Kannur, Wayanad; clients across India and the Gulf | EXECUTION-PLAN §4.1; no Kochi, no Dubai office |
| Languages | English, Malayalam (default recorded 30 Sep; Arabic only once #22 names a native reviewer) | PRACTICES §4 |
| Logo | `public/logo.png` (600 × 600 PNG) | |
| Team size | the band that matches the payroll count on the day; never rounded up | PRACTICES §1.3 |
| Socials (`sameAs`) | Instagram `https://www.instagram.com/marketlube/` · LinkedIn `https://www.linkedin.com/company/marketlube/` · Facebook `https://www.facebook.com/people/Marketlube/61552007369195/` | `site.social` |

**The street, pending #21.** The magicpin listing (which appears to mirror Google) writes the address as `4th floor, HiLITE Business Park, 1414, HiLITE City, Bypass, Thondayad, Kozhikode, Pantheeramkavu, Kerala 673014` (read 30 Sep 2026). If the verified Business Profile writes it that way, three things change together, on one day: `site.nap` and `site.address` in `src/content/site.ts` (a code change, with the seo-lint run), this table, and every citation below. Until then, the site's string stays and nothing is pushed.

## 2. What "done" means for a citation

1. Name, address, phone, email and website match §1 **character for character** (copy from this file, never retype).
2. Category, description, logo and hours filled in; the old Gmail gone.
3. The row in `citations.csv` records the date, the profile URL, the link's `rel` (most are nofollow) and any cost.
4. It is checked again a week later: some directories rewrite fields after moderation.

**KPI:** 15 profiles and citations live by day 30, 25 by day 90, 30 by day 180, 35 by day 365 (SEO-V2 §7). The sheet's `status` column counts them.

## 3. Tagging the website link

Every profile links to the home page with a tag, so the lead register and GA4 show which profile sent the visit:

`https://marketlube.in/?utm_source=<source>&utm_medium=referral&utm_campaign=profile`

The Business Profile uses the runbook's `utm_medium=organic&utm_campaign=gbp`. Social bios use `utm_medium=social&utm_campaign=bio`. If a directory rejects a link with a query string, use `https://marketlube.in` plain and note it in the sheet. Each row's ready URL is in `citations.csv`.

## 4. Order of work (after #21 and #19)

| When | What | Rows in `citations.csv` |
|---|---|---|
| Staged session (GBP) | The Business Profile itself | C01 |
| Week 1 | The owned profiles that already exist, fixed in one sitting: Facebook, Instagram, LinkedIn, WhatsApp Business | C06 to C09 |
| Week 1 | Bing Places (import from the Business Profile), Apple Business Connect | C02, C03 |
| Weeks 1 to 2 | Fix the wrong listings: magicpin, Justdial, Clutch | C04, C05, C11 |
| Weeks 2 to 4 | New month-1 directories: TechBehemoths, GoodFirms | C10, C12 |
| Weeks 2 to 4 | Clean-ups with low weight: Tracxn, Indeed, Glassdoor, job posts | C18 to C23 |
| Months 2 to 3 | Sortlist, DesignRush, TopDevelopers, Crunchbase | C13 to C16 |
| 2 to 4 weeks after launch, once 8+ real project pages are indexed | Design galleries: Awwwards ($65), CSSDA ($50), SiteInspire, Lapa Ninja, Land-book, Behance | G01 to G06 |
| Month 6 | Evaluate Semrush Agency Partners (paid) | C17 |
| When 3 independent references exist | Wikidata item (EXECUTION-PLAN §4.4) | C24 |

Paid inclusion anywhere: if money changes hands, the link is `rel="sponsored"` or we don't pay, and the payment goes in the paid-placement ledger (`docs/launch/scorecard.md` §4).

## 5. The citation scan (30 Sep 2026)

A free scan with web search, since the paid scanners (BrightLocal, Whitespark) cost money and Moz Local doesn't cover India. Queries run: `marketlube`, `marketlube.in`, `market lube calicut`, `"marketlubein@gmail.com"`, `"9061663675"`, `Marketlube justdial Kozhikode`, `Marketlube clutch.co profile Kozhikode`, `Marketlube techbehemoths OR goodfirms OR sortlist`, `"Market Lube" OR "Marketlube" Kozhikode listing phone`. The US-index caveat in `docs/research/serp-baseline-2026-10.md` applies: Justdial and Clutch pages rarely surface in this index, so "not found" is not "doesn't exist".

| Found | What it shows | Problem | Fix (after #21) |
|---|---|---|---|
| **Facebook** page | Gmail as the contact email (live-site audit); a `/people/` address with no username | old email; no vanity URL | About → email `hello@marketlube.in`, website with tag, address; claim the username `marketlube` if free, then update `site.social.facebook` in code |
| **magicpin** | "Marketlube \| Digital Solutions", locality "Hilite Mall", category "Other", the long HiLITE City address, `+919061663675`, `www.marketlube.in`, 4.9 from 59 ratings | wrong name, locality and category; www host | claim it (magicpin for business); name `Marketlube`; locality HiLITE Business Park; category marketing or advertising; website with tag; email |
| **Justdial** | wrong name and locality, possibly tied to another number (EXECUTION-PLAN §0; not re-found in this index) | wrong name, locality, maybe number | claim with the founder's number; correct all fields; ask Justdial to remove the wrong duplicate |
| **Clutch** | profile with 0 reviews; address not in the master format (EXECUTION-PLAN §0) | address; email | master NAP, `hello@`, website with tag, founded 2022; reviews come from `docs/launch/reviews-kit.md` |
| **Tracxn** | a company profile named "Market Lube" | wrong name | claim the profile, correct name and website |
| **Indeed** | employer page "Market Lube" (in.indeed.com/cmp/Market-Lube) | wrong name | claim the employer page; rename |
| **Glassdoor** | job listing "Marketlube hiring UI/UX Designer" | unclaimed employer | claim the free employer profile; HQ Kozhikode, founded 2022 |
| **jobsbrij.com** | two posts ("MARKET LUBE" /33035, "MARKETLUBE" /33017) with the Gmail and `+91 62821 94930` | old email, a second number | ask the site to close expired posts; future posts use `hello@` |
| **creativehut.org/market-lube/** | a Creative Hut Academy page titled "Market Lube" (a videographer vacancy at "Highlight Business Park" with the Gmail, per the search snippet) | name, email | ask them to update or remove it; low priority |
| **ccglobalcareers.com** | "Marketlube: Job Portal" company page | check the fields | update or leave; low priority |
| **Pinterest** | "Marketlube Softwares" (marketlubes) and "zaman marketlube" | unknown owner | if ours, rename to `Marketlube` and add the website; if not, ignore |
| **marketlube.com** | parked, for sale at $9,995 | not a citation | no action (EXECUTION-PLAN D1) |
| **TechBehemoths, GoodFirms, Sortlist** | no Marketlube profile found | missing | create in the order above; TechBehemoths ranks first for two Calicut queries (baseline §2) |

**Before the push, run a manual pass as well** (10 minutes, founder's phone in Calicut): Google `"Marketlube"`, `"Market Lube" Calicut`, `"9061663675"`, `"6282194930"` and `"marketlubein"`, and add anything new to the sheet.
