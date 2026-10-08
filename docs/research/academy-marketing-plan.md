# Academy marketing: owning "best academy marketing agency in kerala" without competing with ourselves

**Written 7 Oct 2026** on branch `content/academy` (worktree `.claude/worktrees/academy`, from `redesign/midnight` 63f7a5a, which is the live site: 63 posts, all published). **For:** the founder, the lead who merges and deploys, and whoever writes the next education post. **Status:** decided and built on this branch (§6 to §8); not pushed, not deployed. **Raw evidence:** `docs/research/academy-marketing-evidence.json` (163 autocomplete seeds, every list as Google returned it).

**The founder, 7 Oct 2026 (verbatim):** "best academy marketing agency in kerala, lets try to rank on this keyword too? Because best academy crm, is xale already ranked first in google. So explain, that, we are using a combined experience and expertise from creating, creatives, including videos, seo, website, landing pages, meta ads, google ads, seo etc for education institutions, or academies, or schools, and helping those brands manage leads with our ai powered crm, xale. Making sure, our client attains the bestest of services in all aspects, make sure we are not duplicating any similar blog posts, and taking a fresh approach, also not competing within the website, since i think that would penalise our current seo, so carefully, evaluate current and existing blog posts, and the new 10 posts that you are building right now ... You can also, see that google suggests our crm as first page option for academies. So include that in the blog post too, maybe with the screenshot as well."

## In one minute

- **The money page owns the query, not a post.** "best academy marketing agency in kerala" is the singular "best [x] agency" form, which our rules give to the money page (SEO-KEYWORDS §0 rule 1, PRACTICES §1.1 and §2.1, CONTENT-AUTHORING §1). That page is `/industries/education`. It now says "academy" where Google reads first: the title becomes **"Education & Academy Marketing Agency in Kerala"**, the H1 names schools, colleges and academies, and the capsule, meta description, a new challenge, two hiring FAQs and the services list tell the founder's story: one team for creatives and video, websites and landing pages, Meta and Google ads and SEO, with every enquiry worked in Xale (§6).
- **Demand for the exact phrase is thin, and "academy" is ambiguous.** Google autocomplete (India locale, 7 Oct 2026) suggests nothing for "best academy marketing agency in kerala" or "academy marketing agency in kerala / calicut / kochi". "academy marketing kerala" turns into "digital marketing academy kerala": people looking for marketing courses. The phrases around it that do have demand ("education marketing agency in india", "school marketing agency", "best education marketing consultant in kerala", "coaching institute marketing company") all belong to the same money page, so one change serves them all (§3).
- **No third buying guide.** A list of education marketing agencies would be the third buying guide; the pilot allows two until B4 and B5 have 90 days of data, and B5 went live today (SEO-BLOG-PLAN §F, CONTENT-AUTHORING §1). The results for the query are training academies and general agency lists, not lists of education agencies, so a list wouldn't even match what Google shows (§4).
- **One new post on the one unowned education intent: E6 `coaching-centre-marketing-strategy`.** October's keyword research named coaching centres as rich in autocomplete and owned by nobody (`education-keywords-2026-10.md` §7). Today's autocomplete confirms it: "coaching centre marketing strategy", "coaching institute marketing strategy", "how to promote coaching centre", "coaching classes marketing ideas", "how to get students for coaching classes". What ranks for it is generic: a coaching-software blog and life-coaching pages (§4). E6 is a how-to, never says "agency" in its title, tells the founder's one-plan story as the method (disclosed), and links the money page in its first lines (§7).
- **Xale's screenshot is used for exactly what it proves.** In the founder's own Google search on 7 Oct 2026 (15:34 IST), Xale's `/best-academy-crm` page was on the first page for "best academy crm", the first result after the sponsored one. It is now a verified row on the Xale case study (with the crop), a figure in E6 and a sentence in the money page's FAQ. No position number (the screenshot is scrolled) and no place (Google's location line isn't in it) (§8).

---

## 1. How this was researched

| Source | What it is | What it is not |
|---|---|---|
| The repository on 7 Oct 2026 | The education industry entry (`src/content/industries/part-1.ts`), all 63 posts' front matter and the H2s of every education post, `case-studies.ts`, `reading.ts`, `SEO-KEYWORDS.md`, `SEO-BLOG-PLAN.md`, `SEO-PRACTICES.md`, `CONTENT-AUTHORING.md`, `CONSENT-REGISTER.md`, `content-wave-2-plan.md` §3 and §7, `education-keywords-2026-10.md` | n/a |
| Wave 3's plan | `.claude/worktrees/posts-wave3/docs/research/content-wave-3-plan.md` (commit 88915e1), read only: its ten posts and its money-page changes | Its drafts (none were written when this was read) |
| Google autocomplete | `suggestqueries.google.com`, `gl=in`, `hl=en`, 163 seeds, 7 Oct 2026 about 15:40 to 16:00 IST (raw lists in the evidence file) | A count of searches. On 4 Oct the same endpoint answered with Coimbatore localities, so seeds that need a place carry their own Kerala town |
| Results pages | The session's web search tool, 7 Oct 2026, eleven queries (plus source look-ups). It is a US-based index | Google India from Kozhikode: no map pack, no AI Overview, no positions. Read as "what kind of page ranks", never as a rank |
| Primary sources for E6 | Meta's newsroom post of 10 Jan 2023 on teen ad targeting (opened); Careers360's report of 18 Jan 2024 on the Ministry of Education's coaching-centre guidelines (opened; the ministry's own PDF answered 404 and 403 to this machine); xale.in/best-academy-crm (opened 7 Oct 2026) | n/a |
| Xale's Google result | The founder's own screenshot, 7 Oct 2026 15:34 IST (`docs/research/ranking-evidence/2026-10-07/README.md`) | A position or a place |

Google Trends wasn't pulled for this: every phrase here showed too little volume for Trends in October's run (`education-keywords-2026-10.md` §2.1, "digital marketing for coaching centres; coaching institute marketing" at 0 to 0.4).

## 2. Who owns what: the map this change must not break

| Query (intent) | Owner | How the new work treats it |
|---|---|---|
| education marketing agency kerala · **best academy marketing agency in kerala** · academy marketing agency kerala · best education marketing consultant in kerala · school marketing agency kerala · coaching institute marketing company (hire, singular "best") | `/industries/education` (SEO-KEYWORDS §1.4) | **The money page takes them all** (§6). No post carries "agency" in its title, H1 or keyword |
| best digital marketing agencies in kerala (list) | B5 `digital-marketing-agencies-kerala` (live today) | Untouched; no education list (§5) |
| how to choose a digital marketing agency in kerala (and its FAQ on industry specialists) | A12 `how-to-choose-digital-marketing-agency` | Untouched; no education "how to choose" post (§5) |
| admission lead generation · how to increase admission in coaching classes · digital marketing for increased admissions | A18 `education-admission-marketing-kerala` | E6 links it for the 90-day system, the CRM stages and the claims table, and repeats none of them |
| education marketing case studies · marketlube clients | E1 `education-marketing-case-studies` | E6 uses each client in one line with a link, never retells a case |
| seo for educational institutions · seo for school website | C17 `seo-for-educational-institutions` | E6 links it for the page grid and structured data |
| education consultancy marketing strategy | E2 | Not touched; E6 is about batches, not intakes abroad |
| edtech marketing strategy india · how to sell online courses | E3 | E6 sends online-only course sellers there |
| education marketing calendar | E4 | E6 links it for the dated calendar |
| how to convert enquiry into admission · student not picking up calls | E5 | E6 links it for the WhatsApp-first routine |
| landing page checklist | C14 | E6 links it for the full checklist |
| dpdp compliance checklist (children's data, targeted ads to children) | C5 | E6 states the one rule that changes coaching ads and links C5 |
| **best academy crm** · academy crm · crm for coaching institutes · ai crm for education | **xale.in** (`/best-academy-crm`, `/industries/academy`, `/ai-crm`; content-wave-2-plan §3) | Never targeted here. The money page and E6 point to xale.in and quote its result; neither has "crm" in a title, H1 or keyword |
| digital marketing academy kerala / calicut / kochi (courses) | Nobody: jobs and courses are on the skip list (SEO-KEYWORDS §3) | Not targeted |
| **coaching centre marketing strategy** · coaching institute marketing strategy · how to promote coaching centre · coaching classes marketing ideas · how to get students for coaching classes · tuition centre marketing strategy | **New: E6 `coaching-centre-marketing-strategy`** | §7 |
| Wave 3's W1 to W10 (packaging and websites) | Wave 3 | No overlap: W10 shows DiYES's and Clarix's sites as corporate website examples; E6 names DiYES's page only for its ad-matched headline, in one line (§9) |

## 3. Demand: what Google autocomplete shows (India locale, 7 Oct 2026)

### 3.1 The founder's phrase and its neighbours

| Seed (as typed) | Suggestions, in Google's order |
|---|---|
| best academy marketing agency in kerala | none |
| academy marketing agency in kerala · in calicut · in kochi · kerala | none |
| best academy marketing agency | best school marketing agency · which is the best digital marketing agency · top 10 digital marketing agencies in the world |
| academy marketing agency | academy marketing agency · school marketing agency · school marketing agency in india · academy ad agency · school marketing agency in bangalore · academy marketing company · and four "digital marketing academy & agency" businesses |
| academy marketing kerala | digital marketing academy kerala · best digital marketing academy kerala |
| academy marketing calicut | marketing school calicut · digital marketing academy calicut · best digital marketing academy calicut |
| academy marketing kochi | digital marketing academy kochi · best digital marketing academy kochi |
| marketing agency for academies | marketing agency for schools · for colleges · for schools in india (and two north Indian cities) |

**Reading.** Google has no suggestion for the founder's phrase, and it reads "academy marketing" plus a Kerala town as a search for marketing *courses*. Nothing here says nobody types it; it says too few do for Google to suggest it, and that the page which wins it must make the other meaning (marketing *for* academies) unmistakable. The money page does that with "Education & Academy Marketing Agency" in the title and "schools, colleges and academies" in the H1. Tracked as a founder phrase, "no autocomplete demand, tracked to show" (§10).

### 3.2 Education agency phrasings (all hire intent: the money page)

| Seed | Suggestions (selection) |
|---|---|
| education marketing agency | in india · in mumbai · uk · in delhi · in dubai · ed marketing agency · school marketing agency · education advertising agency |
| education marketing agency in kerala · best education marketing agency in kerala · school marketing agency in kerala | **best education marketing consultant in kerala** (the only Kerala suggestion for all three) |
| best education marketing agency | in india · best school marketing agency · best education marketing company in india · best education digital marketing agency (in india) · best higher education marketing agencies |
| school marketing agency in india | education marketing agency in india · best education marketing agency in india · higher education marketing agency in india · best digital marketing agency for school in india |
| coaching centre marketing agency · coaching institute marketing agency | coaching institute marketing company |
| education digital marketing agency in kerala · admission marketing agency in kerala · college marketing agency in kerala · education marketing kerala / kochi | none |

**Reading.** Hire-intent education searches exist at India level and name schools more than academies; in Kerala the one suggestion is "best education marketing consultant in kerala", and on our search tool that phrase returns study abroad consultants (§4), so it is a mixed query. All of it is money-page intent.

### 3.3 Coaching centres and academies: how-to (E6's intent)

| Seed | Suggestions (selection) |
|---|---|
| coaching centre marketing | coaching centre marketing strategy · tuition centre marketing · coaching classes marketing ideas · coaching institute marketing strategy · coaching institute marketing company · tuition centre marketing strategy · coaching center advertising · marketing for coaching classes |
| how to promote coaching centre | how to promote tuition centre · coaching classes · coaching institute · how to advertise tuition centre · how to market tuition centre · how to advertise coaching classes · how to promote my tuition centre · how to increase students in coaching centre |
| marketing strategy for coaching institute | marketing strategies for training institute · marketing strategy for coaching classes · digital marketing strategy for coaching institutes |
| how to get students for coaching | how to get students for coaching classes · how to find students for coaching · how to get students for online coaching · how to get students for training institute |
| digital marketing for coaching institutes | digital marketing for coaching classes · digital marketing strategy for coaching institutes · social media marketing for coaching classes |
| coaching institute advertisement ideas · coaching centre ads | ideas for coaching classes advertisement · advertisement for coaching classes · coaching institute ads · tuition centre ads |
| seo for coaching institute · website for coaching institute | seo for coaching institutes (in india) · seo services / company for coaching institutes · website for coaching classes · create a website for my coaching institute |
| crm for coaching institute | crm for coaching institutes · crm for training institutes · crm software for coaching institutes (**xale.in's intent: not targeted**) |

**Reading.** A real how-to cluster, national, with "strategy" and "ideas" as its head words. "how to increase students in coaching centre" sits next to A18's "how to increase admission in coaching classes", so E6 doesn't use "increase" in its title, description or keyword.

### 3.4 What Kerala students type when they look for an academy (E6's first-party table)

| Seed | Suggestions (selection) |
|---|---|
| coaching centre in calicut | tuition centre in calicut · psc · dha · ielts · nda · upsc · ssc · ias · entrance coaching centre in calicut |
| best coaching centre in kerala | ... for neet · for jee · for ssc · for upsc · for psc · best tuition centre in kerala · best coaching institute in kerala · best ielts coaching centre in kerala · best entrance coaching centre in kerala |
| neet coaching centre in calicut | in kozhikode · best neet coaching centre in calicut / kozhikode · neet pg coaching centre calicut · neet entrance coaching centre calicut · two centres' names with "contact number" |
| oet coaching centre in kochi | best oet coaching centre in kochi · which is the best oet coaching centre in kerala · oet coaching centres in kerala |
| german language academy in kochi | german language institute / course / training / school in kochi · best german language academy / institute in kochi · best german language institute in kochi reviews |
| psc coaching centre | near me · trivandrum · thrissur · ernakulam · calicut · kollam · palakkad · kottayam · kannur |
| academy in calicut · academy in kochi | aviation · makeup · logistics · cricket · trading · football · ias · shooting academy (Calicut); aviation · logistics · makeup · german · trading · cricket · chess · football · swimming academy (Kochi) |

**Reading.** Students search an exam and a town together, add "best", "reviews" and "fees" when they are close, and type a centre's name with "contact number" when they want to call. "Academy" in Kerala covers far more than exam coaching. E6 prints a short version of this table (brand names left out) and builds its search and batch-page advice on it.

## 4. Who ranks (web search tool, US-based index, 7 Oct 2026; not Google India)

| Query | Kind of page that comes back | The opening |
|---|---|---|
| best academy marketing agency in kerala | Two digital marketing *training* academies (one Calicut, one Kochi, via TechBehemoths and Trustpilot) and two agency-written "top digital marketing agencies in Kerala" lists | No page about marketing *for* academies at all |
| education marketing agency kerala (September's research, `keyword-universe.csv` row "education marketing agency kerala") | Graffiti9's `/education-marketing-agency/` (Kottayam) led; on 7 Oct 2026 its title still reads "No#1 Education Marketing Agency in Kerala, India. Get More Admissions Quick." (our `curl`) | The incumbent for the money query: a self-ranked "No#1" and no named, dated proof. We answer with case studies, not a bigger claim (PRACTICES §11 counter-move rule) |
| education marketing agency kerala · digital marketing agency for educational institutions kerala (7 Oct) | Job ads, programmatic directory lists ("best SEO companies for universities in Kerala 2026", "best social media advertising companies for schools in Kerala 2026"), DesignRush and GoodFirms profiles of out-of-state education agencies, general Kerala agencies | A focused, server-rendered Kerala page with named education proof |
| school marketing agency kerala admissions | A national ad agency's "Kerala education advertising" page, LEAD School's admissions marketing pages, an IndiaMART category, job ads | Same |
| best education marketing consultant in kerala | Study abroad consultants (education consultants, not marketers) | Mixed intent: tracked, not chased |
| coaching institute marketing company kerala | Digital marketing training institutes, franchise listings | The marketer's meaning is barely served |
| coaching centre marketing strategy · coaching institute marketing strategy india | A coaching-software vendor's blog (offline and digital tips), life-coaching business pages, a "how to start a coaching centre" guide, a national agency's coaching page | Generic channel lists with no costs, no rules (CCPA 2024, the Ministry of Education's 2024 guidelines, Meta's teen targeting, the DPDP Act's ban on targeted ads to children), no Kerala search behaviour and no view of how the channels hand over to each other |

## 5. Options, and the decision

| Option | Verdict | Why |
|---|---|---|
| **(a) Strengthen `/industries/education` for academies** | **Do it** (§6) | The singular "best ... agency" query is money-page intent by rule; the page is indexable, P1 and backed by six education case studies; adding "Academy" to the title puts the founder's words where Google weighs them most, and every word of "education marketing agency in kerala" stays in the title and verbatim in the H1. The page has no ranking history to lose (live since 2 Oct 2026) |
| (b1) A buying guide: "Education marketing agencies in Kerala" | **No** (revisit in January with B5's 90-day data) | Third buying guide against the pilot of two (SEO-BLOG-PLAN §F; the software list was blocked for the same reason, content-wave-2-plan §7); B5 is one day old; the results for the query aren't education-agency lists; and a list we write and appear on is exactly the internal competition the founder wants to avoid for a query the money page should win |
| (b2) "How to choose an education marketing agency" | **No** | Same buyer as A12, whose FAQ already answers "Should I choose an agency that specialises in my industry?"; and a how-to-choose post with "education marketing agency" in its title is the page most likely to outrank our own money page for a "best ... agency" search: the cannibalisation the founder named |
| (b3) A post about Xale ranking for "best academy crm" | **No** | xale.in and `/case-studies/xale` own Xale's story and its CRM intents; a marketlube.in post on it competes with both and serves no buyer of marketing |
| **(b4) A how-to post on the unowned coaching centre and academy intent, told through the one-plan method** | **Do it: E6** (§7) | Real demand (§3.3), weak results (§4), owned by no page or post (§2), and the natural home for the founder's story as a method: every channel run as one plan, the enquiries in one CRM. Its title says "Coaching Centre Marketing Strategy", not "agency" or "academy marketing agency", so it supports the money page instead of competing with it, and it links there in its first lines |

**Founder's "explain the combined expertise" message, placed:** the money page tells it as the offer (capsule, challenge, FAQs); E6 tells it as the method (the one-plan table and the CRM section), with a disclosure that we sell it; Xale's result appears on both, worded the same way.

## 6. `/industries/education`: before and after

Primary keyword unchanged: "education marketing agency kerala" (SEO-KEYWORDS §1.4, rank tracker K39). URL unchanged. `updated: "2026-10-07"` set with a comment naming the change (sitemap `lastmod`).

| Field | Before | After |
|---|---|---|
| `title` | Education Marketing Agency in Kerala (36; renders with " \| Marketlube") | **Education & Academy Marketing Agency in Kerala** (46; renders "… \| Marketlube", 59) |
| `h1` (the kicker under "Education.") | Education marketing agency in Kerala for admissions and intakes | **Education marketing agency in Kerala for schools, colleges and academies** (72) |
| `metaDescription` | Education marketing for Kerala schools, design schools and study-abroad consultancies: admission ads, a counselling CRM and reels that fill every batch. (152) | Education and academy marketing agency in Kerala: videos, ads, websites and SEO from one team, with enquiries in Xale, the CRM our team built. Plan your intake. (160) |
| `short` (cards, llms.txt) | Admission leads and full batches for schools, academies and study-abroad firms. | Admissions for schools, academies, coaching centres and study-abroad firms. |
| `summary` (answer capsule) | An education marketing agency in Calicut … counselling CRM … video that parents trust | Names schools, colleges, academies, coaching centres and study-abroad consultancies; one team makes the creatives and videos, builds the website and landing pages, runs Meta and Google ads and SEO, and puts every enquiry in Xale, the AI-powered CRM built by the team behind Marketlube, or in the client's own CRM; timed to results and intakes, judged by admissions |
| `challenges` | four | + **"Five vendors, nobody owns the enquiry"** (its body links E6: "one plan for every channel") |
| `solutions` | Counselling CRM: lead scoring, assignment … | Counselling CRM: names Xale (or the CRM the client already runs); "lead scoring" dropped because Xale's published features don't include it. Admission-ready websites: adds a landing page per course or batch, matched to its ad |
| `faqs` | five | + two hiring FAQs, unmarked (no FAQPage): "Do you market academies and coaching centres too?" (links E6) and "What does one team handle, and where do the enquiries go?" (Xale's figures and its Google result, linking `/case-studies/xale`, where the screenshot is) |
| `services` | performance, CRM, social, SEO, web | + video production (the founder's "creatives, including videos") |
| Reading list (`reading.ts`) | A18, E1, C17, WhatsApp CRM guide | A18, **E6**, E1, C17 (the WhatsApp CRM guide becomes a fallback) |

Unchanged on purpose: the slug, the tagline ("Education."), the benchmarks, the three compliance FAQs with FAQPage markup, the case-study order (Xale, Clarix, DiYES, VONA, Skymark, TasHeel come from `case-studies.ts`).

**Google Ads, honestly.** No education case study publishes Google Ads results. What's on file: DiYES's Google Search ads for school tours and admissions point to the admissions page we built (Google's Ads Transparency Center, as the DiYES case study reads, 29 Sep 2026). So the page and E6 say we run Google ads as part of the plan, quote that DiYES fact once (E6), and publish no Google Ads numbers.

## 7. E6 `coaching-centre-marketing-strategy`: the brief as written

- **Title (59):** Coaching Centre Marketing Strategy: One Plan, Every Channel. No "agency", "academy marketing agency", "best", "top" or "#1".
- **Description (157):** A coaching centre marketing strategy for Kerala academies: what students search, faculty videos, Meta and Google ads, batch pages and a CRM, run as one plan.
- **Keyword:** coaching centre marketing strategy. **Secondary:** coaching institute marketing strategy · marketing strategy for coaching institute · digital marketing strategy for coaching institutes · how to promote coaching centre · coaching classes marketing ideas · how to get students for coaching classes · tuition centre marketing strategy. **Not targeted:** "how to increase admission in coaching classes" (A18), "coaching institute marketing company" (money page), "crm for coaching institutes" (xale.in).
- **Date** 2026-10-07 (public as soon as it is deployed). **Author** althameem-ali. **Category** playbooks. **Front matter** `services`: performance-marketing, video-production, social-media-marketing, web-development, seo, crm-development; `industries`: education.
- **Money page first:** `/industries/education` inside the disclosure, at word 82 (validator); the closing links it again with "schools, colleges and academies in Kerala". No anchor anywhere says "agency".
- **First-party elements (no consent needed):** (1) our autocomplete read of what Kerala students type about coaching centres and academies (§3.4, brand names left out); (2) the one-plan table: each channel's job, the number it answers to, and where it leaks when nobody owns the hand-off (our working method); (3) Xale's academy result on Google, with the founder's screenshot, and Xale's academy template as xale.in describes it.
- **Client facts (as their case studies label them):** VONA (our offer advice alongside the ads, as its case study says, never "before" them; "GCC" within the first seven seconds; presenter-led video ads; 50+ admissions from ₹1.5 lakh of Meta ad spend in 45 days, reported; leads managed in Xale, reported), TasHeel (Malayalam reels, with its strategy and social media management from our team, reported, in the past tense; 39,064 Instagram followers on 29 Sep 2026, a public count, from about 300, reported), DiYES (headline and grade matched to the campaign; enquiries tagged into the school's CRM; its Google Search ads point to the page we built, as the Ads Transparency Center showed on 29 Sep 2026, no performance claimed), Clarix (1,466 lead-form enquiries at ₹262 each on the ads that brought them in, Meta's count; its team works its leads in Xale, as reported by Xale). Each in a line or two with a link; no case retold, no new figure. Consent register rows added (§7 and §8).
- **Sources (opened 7 Oct 2026):** Meta's newsroom, "Continuing to Create Age-Appropriate Ad Experiences for Teens" (10 Jan 2023: advertisers can use only age and location to reach teens); Careers360, 18 Jan 2024, on the Ministry of Education's guidelines for coaching centres (no enrolment below 16; a website with tutors' qualifications, courses, duration, hostel facilities and fees; regulation left to the states); xale.in/best-academy-crm (its academy template and Xale AI, as published).
- **Fact-check, 7 Oct 2026 (every source re-opened that evening):** Careers360 (PTI, 18 January 2024: no enrolment below 16 and enrolment after the secondary school examination; no misleading promises or guaranteed ranks or marks; a website with tutors' qualifications, courses, duration, hostel facilities and fees; "best regulated by the State / UT governments"); PIB, 13 Nov 2024, on the CCPA's coaching guidelines (false claims about selections, ranks and success rates banned; a successful student's name, photo or testimonial only with written consent taken after the success; name, rank and course details beside the photo, paid or free stated; disclaimers in the same font size); Meta's newsroom (10 Jan 2023, updated 18 Jan 2023: "advertisers will only be able to use age and location to reach teens"); G.S.R. 843(E), the Gazette of 13 Nov 2025 (sections 7 to 10, so section 9 on children, in force eighteen months from publication: 13 May 2027), with DPDPIndia's briefing of October 2026 ("No amendment has been notified, and the Gazette dates stand", as at 3 Oct 2026); Google's Maps contribution policy ("Reviews or ratings that have been paid for, directly or in kind"; no incentives "such as payment, discounts"); xale.in/best-academy-crm (the Academy template: three-stage pipeline, programme variants by level, format and timing with their own fee, a follow-up per role for the telecaller, the counsellor and the trainer who takes the demo, a Payments tab for EMI plans and Razorpay links once a deal stage is added, Xale AI in Malayalam or English); and the autocomplete table, re-run the same evening with the same lists. Corrected in E6 after the check: VONA's offer advice no longer "began" the work (the case study says "alongside the ads"); the CCPA line now says the consent is taken after the result and the rank and course go beside the photo; "the parent is the audience you can reach" became advice (Meta still lets advertisers reach teens by age and location until the DPDP Act's section 9 applies); TasHeel's scope and starting count carry our team's label in the past tense; VONA's Xale use is "as our team reports", Clarix's "as reported by Xale"; branded Search ads keep a rival's ad from sitting above yours (they can't stop a rival bidding); E4 "maps the 2027 season" (not every 2027 date is out); the Xale case study's reported rows carry no date, so E6 no longer says "every ranking with its date".
- **H2s:** What do students and parents type when they look for a coaching centre? · Why does marketing bought in pieces leak enquiries? · What should your batch offer and your proof say? · Which videos fill a batch? · How should Meta and Google ads split the work? · What should a batch page show? · How do search and Business Profiles keep enquiries coming? · Where should every enquiry go? (Xale, the screenshot) · How do you know the plan is working? · Frequently asked questions (three informational answers: the website question under the 2024 guidelines, the under-16 rule, what a demo class funnel is) · closing.
- **Length:** 1,800 to 2,600 words (the validator counts it).
- **Links in:** `/industries/education` (the fifth challenge, the academies FAQ, the reading list), E1's closing paragraph and A18's introduction (one sentence each; links only, so neither post's `updated` changes).
- **Refresh:** guide, quarterly (re-check the autocomplete table, Xale's result and the rule links).

**Images in posts (new, small):** a post can now show a screenshot with `![alt](/path.webp "caption")`. The size comes from `src/content/blog-figures.ts` (the build fails on an image that isn't registered there, so nothing shifts as it loads), it renders through `next/image` with the site's loader and opens full size on click, and `scripts/validate-posts.mjs` checks the file exists and is registered. E6 is the first post to use it.

## 8. Xale's Google result: what it proves and where it appears

**What the screenshot shows** (`docs/research/ranking-evidence/2026-10-07/README.md`): the founder's own Google search for "best academy crm", Chrome on his laptop, signed in, 7 Oct 2026 15:34 IST, scrolled a little: one sponsored block (no advertiser name in view), "Hide sponsored result", then Xale CRM's `https://www.xale.in/best-academy-crm`, "Best Academy CRM 2026: Xale CRM for Institutes", then Groweon and telecrm.in.

**The one wording used everywhere:** on Google's first page for "best academy crm", the first result after the sponsored one, in our founder's own search on 7 Oct 2026 (15:34 IST). Never "#1", "first on Google" or a place; signed-in results differ by person, place and day.

| Where | What |
|---|---|
| `/case-studies/xale` | A verified ranking row ("best academy crm", "On Google's first page", page `/best-academy-crm`) with the crop, labelled "Seen on Google · 7 Oct 2026"; the "Seen on Google" intro no longer says every screenshot is from Kerala (this one doesn't show a place); the proof note says three Google rows, two from Kerala on 2 Oct and one with no location shown on 7 Oct. The reported row "best crm for academies" stays reported (a different query) |
| E6 | One paragraph and the screenshot as a figure, with the caption naming the search, the time and the crop |
| `/industries/education` | One sentence in the FAQ "What does one team handle, and where do the enquiries go?", linking the Xale case study |
| `/people/althameem-ali` | Picks the row up by itself (verified rows are listed as evidence) |

## 9. Wave 3 check (the ten posts being built today)

Wave 3 (packaging W1 to W6, websites W7 to W10) owns packaging cost, label design, FSSAI packaging rules, the packaging process, food and e-commerce packaging, logistics website design, a redesign SEO checklist, website maintenance cost and corporate website examples. None touches education marketing, coaching centres or academies. W10 shows clarixeducation.com, skymark.in and DiYES's admissions page as website examples; E6 mentions DiYES's page once, for its campaign-matched headline, and links C14 for page advice, so the two never answer the same question. Merge note: wave 3 will also add rows to `SEO-BLOG-PLAN.md`, `SEO-KEYWORDS.md`, `scripts/routes.json`, `CONSENT-REGISTER.md` and `FOUNDER-CHECKLIST.md`; this branch adds its rows in separate places (the E-wave table, the §1.4 education row, the end of routes.json, §7 of the register, a new checklist block), so a merge should only need the usual line-level resolution.

## 10. Measurement, and when to change course

Rank tracker rows added (`docs/launch/rank-tracker.csv`, Kozhikode, mobile): **K59** best academy marketing agency in kerala (founder's phrase, no autocomplete demand, tracked to show) · **K60** academy marketing agency in kerala · **K61** best education marketing consultant in kerala · **K62** coaching centre marketing strategy (E6) · **P03** best academy crm (Xale proof, track xale.in).

| Watch | Trigger | Action |
|---|---|---|
| Which of our URLs Google shows for K59 and K60 (Search Console, queries containing "academy") | E6 shows for an "agency" query above `/industries/education` for four weeks | Tighten E6's links (one descriptive link to the money page in the intro, none with "agency" in the anchor) and check the money page's internal links; never retitle the money page back |
| K39 "education marketing agency kerala" | Drops more than five places within four weeks of the deploy | Look at Search Console before touching anything; the title still holds every word, and the H1 holds the exact phrase |
| E6 impressions for the coaching cluster | Near zero after 90 days | Refresh with a named coaching client if one exists by then (FOUNDER-CHECKLIST AC-3) |
| B4 and B5 at 90 days (early January 2027) | Both top-10 for their list queries | Reconsider an education agencies list then, with the same buying-guide rules |

## 11. Open questions for the founder (each has a default; nothing waits on them)

| # | Question | Default shipped |
|---|---|---|
| AC-1 | The Xale screenshot shows the page scrolled a little. A screenshot of the same search showing the top of the results would let us say a position | "On Google's first page … the first result after the sponsored one", no number |
| AC-2 | Do clients who aren't on Xale get set up on Xale, connected to their own CRM, or both? | The money page says enquiries go into Xale, or into the CRM the client already runs, which we connect the ads and forms to |
| AC-3 | Any coaching centre, language academy or skill academy client we may name (with its consent row)? | None named; E6 says we haven't published a coaching centre case study yet |
| AC-4 | Any Google Ads results for an education client we may publish? | None; we say we run Google ads as part of the plan and quote only DiYES's public Search ads |
