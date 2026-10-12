# Xale as the platform: plan for marketlube.in (12 Oct 2026)

> **Superseded on 12 Oct 2026, 13:05:** our subscription is from ₹1,000 a user a month, so every "per workspace, never per user" line in this file is void; and the unconfirmed "two weeks / four to six weeks" figures were not printed.
>
> **Also superseded that day:** Xale's usage figures are quoted only as `https://www.xale.in/xale-facts` states them on the day (12 Oct 2026: "10,000+ new leads captured every month" and "150+ user seats in our largest single workspace", Platform figures, September 2026), so every "1,000+ users and 5 lakh+ leads" line in this file is void too. The products are "a ready product on the Xale platform (reported by our team)", each with no customer yet, and no page promises a system's source code. What was built is in `evidence.md`.
>
> **Superseded on 13 Oct 2026:** the origin line in this file ("Skymark Education was the first team on what became the Xale platform ... that build became Xale ...") was replaced by the founder's wording of that day, and our per-user subscription price was withdrawn (a subscription is one of Xale's own plans, with no figure printed). The lines to use are in `docs/CONTENT-AUTHORING.md` §5a; his words are in `evidence.md`, section 10.

**Status:** PLAN ONLY. Nothing on the site changed. The founder decides, then one release builds it.
**Written:** 12 Oct 2026, 10:15 to 12:10 IST, from a full read of the repository at redesign/midnight (ab2a87c), the live site, xale.in (sitemap, robots, /platform, /pricing, /ai-crm, /ai-telecaller, the industry pages) and the founder's answers of 12 Oct. Revised after an independent fact-check (its findings are folded in; the raw report is in `fact-check.md`).
**Goal (the founder, 12 Oct):** "We shouldn't be hurting the SEO of Xale. We use Xale as the bottom line for everything we do."
**Related:** `docs/SEO-KEYWORDS.md` §0 rules 5 and 7, `docs/SEO-PRACTICES.md` §2.3 and the page gate (line 44), `docs/CONSENT-REGISTER.md` (Xale row, proposal rows), `docs/research/it-services-2026-10-09/plan.md` §17.8, `docs/research/ai-agents-2026-10-09/plan.md`, `docs/TASKS.md` T18, T21.

---

## 0. Verdict in four lines

1. **Technical SEO: marketlube.in does not hurt xale.in.** Every link followed, descriptive anchors, no nofollow, no hotlinking, no copied sections, consistent structured data, no title or H1 on Xale's product queries. xale.in holds its brand results (Bing #1, DuckDuckGo #2 to #4; marketlube.in about #4 on Google for "xale crm" at site level, under xale.in).
2. **Positioning: marketlube.in works against Xale.** Seven findings (§1). The site argues "custom beats off-the-shelf", sends Xale-interested buyers into custom builds, and tells Xale's origin as a custom job that grew up.
3. **The fix is one narrative, applied everywhere:** every CRM, ERP, AI build and product we deliver is made on the Xale platform. Custom means built around your process; on Xale it also means fast, because the backend, the automation engine, roles, reports and AI already exist and are tested.
4. **The narrative strengthens Xale's SEO** rather than merely stopping harm: one consistent entity description across both domains and in AI answers, links aimed at Xale's platform story, and brand clicks that land on xale.in. One condition: until xale.in itself publishes "build on Xale", the claim is founder-reported on our side and is labelled so (§2.3).

---

## 1. Findings (the analytics)

### 1.1 Where marketlube.in works against Xale today

| # | What is live | Where (file: line) | How it hits Xale | Severity |
|---|---|---|---|---|
| F1 | CTA "Build something like Xale. Need a CRM that fits how your team really sells? We design and build CRMs, portals and apps". Sitewide WhatsApp says "Hi Marketlube". | `src/content/case-studies.ts:1021` to 1024 (`/case-studies/xale`) | A buyer who searched for Xale is offered a custom build instead of Xale. | High |
| F2 | "We build CRMs around how your team actually sells"; "You own the source code and all your data, hosted in your own cloud"; tools Laravel, Next.js, PostgreSQL; "6 to 12 weeks"; FAQ "Custom CRM or Zoho / HubSpot" with a from-scratch break-even. Xale appears as proof that we can code. | `src/content/services.ts:942` to 1068 (`/services/crm-development`) | Xale is a SaaS product. Our thesis "custom pays when your process is distinctive or you have many users" argues against Xale for exactly Xale's best buyers. | High |
| F3 | Posts built on the same thesis, routing readers to `/services/crm-development` and `/contact`: Zoho CRM vs custom CRM (25 "custom CRM" mentions; "Built from scratch ... you own every screen and every table", line 47), CRM implementation, WhatsApp CRM (lines 20 and 113), real estate CRM (table row line 99, "Choose custom when" line 106), scalable CRM (tag `custom-crm`, line 182), custom software cost (Zoho break-even, line 126), AI in CRM (lines 121 and 123). Category blurb: "when a custom CRM beats off-the-shelf". | `src/content/blog/*.md`; `src/app/blog/_components/category-meta.ts:68` | Only two of the eight link a Xale page as the answer. The rest sell a build. | High |
| F4 | "Skymark first ran on a CRM our team built for it, which then evolved into Xale" (the Kuwait proposal says "grew into") | 11 places: `case-studies.ts:843` (Xale) and 3567, 3748, 3868 (Skymark); `industries/study-abroad-consultancies.ts`; posts `scalable-crm-lessons-xale`, `crm-implementation`, `education-marketing-case-studies`, `education-admission-marketing-kerala`, `education-consultancy-marketing-strategy`; `proposals/school-transport-management-system-kuwait.ts:358` | Reads as "Xale is a custom job; we can do one for you". | Medium |
| F5 | Custom CRM deliverables in ten industries, Xale named only in education | 11 deliverables: `industries/part-1.ts` 44, 47, 99, 175, 405; `part-2.ts` 45, 102, 153, 206, 305; `study-abroad-consultancies.ts` 142 | xale.in already sells manpower, travel and video-production CRMs and "CRM for small business". We pitch from-scratch CRMs to the same buyers from the same family. | Medium |
| F6 | AI page quotes Xale AI as proof, then prices an assistant on your data from ₹1.5 lakh and a voice agent from ₹2 lakh "on your existing telephony"; the ownership FAQ mentions Xale's subscription only as an aside | `services.ts:1420` to 1567; `prices.ts:278` to 295 | The page never says the AI we build lives on Xale. A buyer could get Xale AI on a subscription and never learns it. | Medium |
| F7 | Custom ERP vs Odoo or Zoho (post, 21 mentions), Odoo pricing, ERP implementation, the ERP page's "we build the ERP around how your business already runs"; pricing page: "How a custom ERP or CRM compares with Odoo and Zoho" | `services.ts:1226` to 1411; `pricing/page.tsx:180`; 3 posts | Decision 3 puts ERP and HR on Xale too, so the same thesis problem applies. | Medium |

Counts (from the source, 12 Oct):

| Measure | Count |
|---|---|
| Live posts whose argument is custom vs packaged CRM or ERP, or that say "from scratch" or "off-the-shelf" in that sense | 18 (§4.6 lists them) |
| Held posts with the same thesis (construction, pets) | 5 |
| Places carrying the origin line | 11 |
| Industry deliverables routed to custom CRM development | 11 |
| Proposal pages whose copy says "custom" or "ready design" without the platform | 4 pages, their PDFs, about 9 posts |
| Links from marketlube.in to xale.in in the content and app source, all followed (plus two Person sameAs) | 48 |
| Of those, links to xale.in/platform | 0 |

### 1.2 Claims from the other session that I could not confirm

- "The scalable-CRM post ranks for 'xale crm review'": that query is in neither Search Console read we hold (7 and 9 Oct), and the post never uses the word "review". The only measured brand overlap is "xale crm" at about position 4 for marketlube.in (site level, 7 Oct), under xale.in.
- "Posts went live without anyone reading them": they passed two verifier agents each; no human read them before publishing. Fair as stated.
- The shared conversation renders client-side and could not be fetched; the screenshots were used.

### 1.3 What is clean (and stays)

No nofollow or sponsored on Xale links; no UTM tags; no hotlinked Xale images (the home-page Xale tile is our own webp capture); the case study's SoftwareApplication schema points at xale.in with no offers or ratings; both founders' Person schema uses xale.in author pages as sameAs; 81 shared passages of eight or more words are short feature quotes, each attributed to xale.in; rule 7 of SEO-KEYWORDS (CRM product, AI CRM and telecaller searches belong to xale.in) is obeyed in every title and H1. xale.in itself: canonical set, index/follow, AI crawlers allowed, 184 URLs in its sitemap (12 Oct).

### 1.4 What xale.in already says that the narrative can lean on

- `/platform`: "The Xale platform: built to run your whole counselling operation", with sections on reliability, roles ("Who sees what inside your workspace"), "Automations built to be relied on", how it is built, high-volume lead operations, "Your workspace is kept to itself", backups and exports, audit, security, onboarding.
- Industries beyond education: `/industries/manpower`, `/industries/travel`, `/industries/video-production`; `/crm-for-small-business`; `/crm-software-india` ("Best CRM Software in India 2026: Xale vs 5 Others").
- `/pricing`: "per workspace, every feature included", "No per-user licence, no per-feature add-ons"; Basic, Pro and Custom plans (read 12 Oct 2026). The figures stay on xale.in (§5.3).
- `/ai-crm` and `/ai-telecaller`: Xale AI by chat or live voice call, Malayalam by default; the telecaller as a call a person starts on one student.
- Not on xale.in today: "build on Xale", "implementation partners", "products made on the platform", Rust, "different logic per workspace". Those are founder-reported until Xale publishes them (§2.3, §8).

So "a platform for any lead-driven business, sold today to education on xale.in" contradicts nothing xale.in publishes.

---

## 2. The narrative and the rules

### 2.1 The narrative (the founder's words, tightened; no em dashes)

**The full copy deck, surface by surface, is `narrative.md` in this folder (12 Oct, after the founder's "xale is the foundation for everything"). It supersedes the paragraphs below where they differ.**

> Everything we build runs on Xale, the platform our team built: a backend proven on 1,000+ users and 5 lakh+ leads (Xale's own figures, October 2026), workspaces kept to themselves, automations that retry and log every run, roles by stage and branch, reports, and Xale AI (as xale.in describes them). We configure and extend it for your business instead of starting from a blank repository, as our team reports. The gain is time: the logic, the testing and the hard parts are already done, so you get a working system in weeks.

Two shorter forms for pages that get one sentence:

- **Services and industries:** "Built on the Xale platform (reported by our team), so it goes live in weeks, not months."
- **Products (Odanta, Tailora, Lintora, SafarDesk):** "A ready product on the Xale platform, set up for your clinic / practice / company; no clinic runs it yet." The second clause stays until a first customer exists (the live register, `pricing/page.tsx:165`, `proposals/types.ts:19`).

The AI version (decision 6):

> AI is the top layer. A voice agent, a receptionist or a WhatsApp bot needs somewhere to put what it learns: every call and chat saved as a lead with its context, routed to a person, and reported on. We build the AI on the Xale platform, so that base layer already exists: leads, follow-ups, call records, roles, automations and reports. The AI only has to do the talking.

### 2.2 Rules (go into SEO-KEYWORDS §0 as rule 8, SEO-PRACTICES §2.3 and CONTENT-AUTHORING)

1. **No comparison puts Xale on the losing side.** "Custom vs packaged" becomes "a system on Xale vs Zoho, HubSpot or Odoo" or "configured platform vs from-scratch code". From-scratch is what we argue against. We do not offer from-scratch builds.
2. **Xale-themed pages send education buyers to xale.in first** (demo, pricing or the matching solution page). The Marketlube CTA is only "have us set you up on Xale" or "Xale configured for your industry".
3. **Xale is a platform; xale.in stays vertical-first in public.** marketlube.in says "sold today to study abroad consultancies, academies and colleges on xale.in; the platform underneath runs any lead-driven business". Industries named beside Xale are only those xale.in names itself (education, academies, study abroad, manpower, travel, video production, small business) plus our own products.
4. **The origin line:** "Skymark first ran on the CRM our team built for it. That build became the Xale platform, and Skymark runs on Xale today." Same facts as EQ-2 (8 Oct), no "custom job" reading. Never "two years on Xale". The consent register rows that record the EQ-2 wording (`CONSENT-REGISTER.md:130, 163, 209`) change with it.
5. **The IT keywords stay.** Titles, H1s, question H2s, slugs, dates and the rank-tracker owners of the CRM, ERP, software, app and AI pages do not change. Only the delivery model changes. Watch rows K25, K119, K132, K133, K140, K146 and the software rows for four weeks after release. N37's planned retitle of B14 ("odoo alternative", push 27) is the one exception and happens on its own schedule.
6. **Rule 7 survives, and grows one clause:** marketlube.in never targets "crm software", "ai crm", "study abroad crm", "ai telecaller" or any Xale product query, never prints Xale's plan prices, and never sells against Xale.
7. **No source-code promise.** "Everything in it is customisable: fields, pipelines, roles, modules, automations and reports. Your data and your configuration are yours, exportable any time, in a workspace in your company's name." The platform is Xale Private Limited's. This replaces `services.ts:1046` (CRM) and `services.ts:1177` (software) alike.
8. **The attribution register stays:** "Xale CRM, made by Xale Private Limited and built by the team behind Marketlube"; Xale's features in xale.in's words (AG-P1, AG-P14 always with AG-P15); founder-only facts carry "reported by our team" (§2.3).
9. **One home for the story** (§4.1); every other page carries one sentence and a link, never the whole paragraph.

### 2.3 What is founder-reported, and the label that goes with it

xale.in publishes the platform's reliability, isolation, automations, roles, reports and AI. It does not publish that other systems are built on it, that Marketlube builds on it, that the products below run on it, or any backend language. Until it does, every such sentence on marketlube.in carries "reported by our team" (or "as our team reports"), the same register the site uses for Skymark's receptionist and ReelsBuddy's ERP. The label comes off page by page as xale.in publishes the matching line (§8). The Rust detail (the founder, 9 Oct, 16:15) stays unpublished: it appears nowhere in the repository or on xale.in, and the default is to name only "the Xale platform".

---

## 3. The founder's decisions, recorded (12 Oct 2026)

| # | Decision | Answer | What it changes |
|---|---|---|---|
| 1 | Price model | Subscription and one fee, both offerable | Every build row shows two ways to pay (§5) |
| 2 | Ownership | Entirely customisable, made on the Xale platform, fast implementation | Rule 7; the CRM and software ownership FAQs |
| 3 | ERP and HR | On Xale too | ERP page, ERP posts, pricing rows |
| 4 | Odanta, Tailora, Lintora, SafarDesk | Real products made on the Xale backend, ready for anyone | Four proposal pages, their PDFs, their posts; wording keeps "no clinic runs it yet" (§2.1) |
| 5 | Where the platform story lives | "Do the best recommended thing" | A chapter on the Xale case study plus one block on /pricing; no new URL in this release (§4.1); a request to the Xale session (§8) |
| 6 | AI | AI is the top layer; Xale is the base layer that stores calls and chats as leads with context and reports | AI page, AI price rows, the AI posts |

---

## 4. Page-by-page plan

Priority: P1 ships first and is what the founder reads before deploy; P2 and P3 ship in the same release; P4 after its own confirmation.

### 4.1 P1: the home of the story (no new page)

A standalone `/built-on-xale` page was the first idea. It fails the site's own gate: a new indexable page needs a distinct intent, pages that rank for it, three recorded proof points and 700 words (`SEO-PRACTICES.md:44`; `SEO-KEYWORDS.md` §0 rule 5), and new pages wait for 80% of the live set to be indexed (`SEO-PRACTICES.md:90`). "Built on Xale" has no measured demand, and its proof cards would be the four proposals, which the repository defines as ready designs with no customer yet. So:

- **The home is a chapter on the Xale case study**, `/case-studies/xale#built-on-xale`, titled "The platform underneath, and what we build on it". It carries the narrative paragraph, "What the platform already has" (xale.in/platform and /features in their words, linked), "What we add for you", "Why it is fast" (timelines per §5.2), "Two ways to pay" (one line, linking the /pricing block), the four products as "ready products on the platform, none with a customer yet (reported by our team)", and "Who makes Xale" (Xale Private Limited; our co-founders are two of its three founders). The page already ranks for "xale crm", is indexed, has Xale's figures and Skymark as proof, and links xale.in. `ChapterRail` and `CaseChapters` take a new chapter without code changes (confirm `kind-label.ts` has nothing to add).
- **The CRM page intro** carries the paragraph's first two sentences (§4.2); every other page carries one sentence and a link to the anchor.
- **Links out from the chapter:** xale.in/platform, /pricing, /ai-crm, /features; the CRM, ERP and AI pages; the four proposals.
- **Schema:** none new; the case study's SoftwareApplication node stays as it is.
- **Later, if wanted:** the standalone page, once Search Console shows the phrase or the founder records an exception like D67. Its registrations are listed in `fact-check.md` item 15 (indexable.ts, the llms.txt core list, a SEO-KEYWORDS row, routes.json, ROUTES.md, the rank tracker).

### 4.2 P1: `/services/crm-development` (title and H1 unchanged)

| Field | Now | Change |
|---|---|---|
| metaDescription | "...built around how your team sells, from the team behind Xale CRM. Let's talk." | "...built around how your team sells, on the Xale platform, so it goes live in weeks. Let's talk." |
| summary | "builds custom CRMs and lead management software ... from the team behind Xale CRM" | "...custom CRMs and lead management software in Calicut, Kerala, built on Xale, the platform our team made (reported by our team). Every lead ... followed up until it closes." |
| intro, paragraph 2 | "We build CRMs around how your team actually sells" | Keep, then add: "We build them on the Xale platform: the pipeline, roles, automations, call and WhatsApp capture and reports are already built and tested, so your CRM goes live in weeks and we spend the time on your process, not on plumbing." One link to the case-study anchor. |
| deliverables | unchanged | "AI features" body adds "on your Xale workspace". |
| process | Map, Prototype, Build, Migrate & train, Improve | Map, Configure on Xale, Extend (your modules and integrations), Migrate & train, Improve |
| outcomes | unchanged | Add "weeks, not months, to go live" once the founder confirms the timeline. |
| tools | Laravel, Next.js, PostgreSQL, WhatsApp Business API, Meta Lead Ads, Google Ads API, AWS | "Xale platform" first; Laravel, Next.js and PostgreSQL leave unless the founder wants the platform's stack shown (G27h). |
| FAQ "Custom CRM or Zoho / HubSpot" (1014) | from-scratch break-even | "A CRM on Xale or Zoho / HubSpot: which should we choose?" Standard process and small team: Zoho or HubSpot is fine. Distinctive process, many users or heavy WhatsApp and portal work: a CRM on Xale, with no per-user licence (Xale charges per workspace, see xale.in/pricing), your own modules, live in weeks. Sums per §5.3. |
| FAQ "What does a custom CRM cost with us?" (1023) | one fee | Two ways to pay (§5). |
| FAQ "Can you add AI to our CRM, or to Zoho or HubSpot?" (1038) | "a custom layer pays when..." | "Yes. On Xale, Xale AI is already there, in Malayalam or English. For Zoho or HubSpot we add an AI layer that writes back into their records." |
| FAQ "How long does it take, and who owns it?" (1044 to 1047) | 6 to 12 weeks; "You own the source code" | Timeline per §5.2; rule 7 wording. |
| FAQ "Do you build CRM software for Dubai companies?" (1032) | fine | Regional hosting and Arabic UI stay as today unless xale.in confirms them (§11). |

### 4.3 P1: the Xale case study (`src/content/case-studies.ts`)

- **cta (1021 to 1024):** eyebrow "Run your team on Xale"; title "Want this for your team?"; lead "Study abroad consultancies, academies and colleges can start on xale.in today. Any other business can have Xale configured for its process by Marketlube." Primary button to xale.in (pricing or demo); secondary link to the chapter anchor.
- **Code this needs** (`src/components/sections/CTABand.tsx:68` to 100 and `case-studies/[slug]/page.tsx:192` to 197): `cta.href` on the case-study type (`case-studies.ts:583`) for the primary button, a `secondaryHref` and label, and a flag that drops the Marketlube promise line and the asking tile on a band that sends buyers to xale.in. `Button` already renders external hrefs (`ui/Button.tsx:92`). The WhatsApp and email lines stay secondary.
- **New chapter:** §4.1.
- **Chapter "What's inside Xale" (850):** one sentence pointing to the new chapter.
- **Chapter "Skymark Education first ran on the CRM that became Xale" (843):** title "Skymark Education was the first team on what became the Xale platform." Body per rule 4.
- **readNext** stays (the scalable CRM post, which becomes a platform story, §4.6).

### 4.4 P1: `/pricing`

- Lead of the CRM and ERP table (`pricing/page.tsx:159`): "A CRM starts with your lead sources; an ERP with the module that costs you most. Both are built on the Xale platform (reported by our team), one fee or a subscription (see how to pay)."
- The comparison line (180) stays and points at the recomputed posts (§5.3).
- Proof line (173): "Xale CRM, built by the team behind Marketlube, the ERP ReelsBuddy runs on, and Odanta, our dental clinic software, on the same platform." Tailora and Lintora join only when their rows are listed on /pricing (`prices.ts:44` to 58).
- A new short block "Two ways to pay" (§5.2), referenced from every build table. `PriceTable.tsx` keeps its six columns; the subscription reads as a line under each table, not a seventh column (the layout is tuned at 390 px).

### 4.5 P1: the blog category blurb (`category-meta.ts:68` to 70)

"CRM and automation guides for sales teams in India and the Gulf: WhatsApp CRM, lead routing, follow-up rules and how to choose a CRM." Fallback: "...with WhatsApp CRMs, lead routing, follow-up rules and systems built on Xale."

### 4.6 P2: posts (keywords, titles, slugs and dates unchanged; `updated` = release day; a changelog line each)

The pattern for every comparison: a three-route table, **packaged subscription** (Zoho, HubSpot, Odoo, Sell.Do, as today) / **a system on Xale** (our route: configured and extended, one fee or subscription, no per-user licence, live in weeks) / **from scratch** (described fairly as what other builders sell; we don't). The verdict names when each fits; "custom" in our mouth always means "on Xale".

| Post | Change |
|---|---|
| `zoho-crm-vs-custom-crm` (keyword "zoho crm vs custom crm") | Quick answer (14): "Pick Zoho if ...; pick a custom CRM on a platform such as Xale when ...; a from-scratch build only when no platform fits, which is rare." Route 1 (47) "Built from scratch ... you own every screen and every table" becomes the third column. Three-year sums per §5.3. Line 53's "what a from-scratch build has to get right" becomes "what the platform already gets right". |
| `crm-implementation` (CP8) | Line 16 "We build custom CRMs, and our co-founders are two of Xale's three founders" becomes "We set teams up on Xale and build what Xale doesn't cover, and our co-founders are two of Xale's three founders". Route table gains the Xale route. Links to xale.in's migration guide stay. Origin line per rule 4. |
| `whatsapp-crm-guide` | Lines 20 and 113: "when a CRM built on Xale beats an off-the-shelf inbox"; education readers go to xale.in/whatsapp-crm-for-education (in xale.in's sitemap, 12 Oct), the rest to the chapter anchor. |
| `real-estate-crm-kerala` | Row 99 "Custom-built CRM" becomes "A CRM on Xale, configured for real estate by Marketlube" (our offer, not a xale.in product claim); line 106 "Choose custom when" becomes "Choose Xale configured for you when". |
| `scalable-crm-lessons-xale` (B13) | The platform's engineering story: tag `custom-crm` out, `xale-platform` in; line 182 "whether your data model needs a build" becomes "whether a platform like Xale already does this for you"; the close sends education teams to xale.in, others to the chapter; origin line per rule 4. |
| `custom-software-development-cost-india` (A6) | The Zoho break-even paragraph (126) per §5.3; the CRM example priced "on Xale". |
| `ai-in-crm` | Lines 121 and 123 "Buy when ... Build when" become "Zoho, HubSpot or Salesforce AI when the pipeline is standard; Xale AI on your own Xale workspace when you need Malayalam, your own data model or no per-user licence". |
| `custom-erp-vs-odoo-zoho` (B14) | Three-route table for ERP; Odoo sums kept (dated); our column becomes "an ERP on Xale" (decision 3). N37's retitle to "odoo alternative" stays on push 27's schedule; whichever lands first, the other rebases. |
| `odoo-pricing-india` (IT3), `erp-implementation` (IT2), `ai-in-erp` | One paragraph each: our route is modules on Xale. |
| `how-to-use-ai-in-business-operations` (CP1), `ai-agents-for-business`, `ai-automation-cost-india` (N3), `llm-integration-guide` | One paragraph each with the AI version of the narrative; the Xale quotes stay attributed; the three longest quoted passages paraphrased. |
| `low-code-vs-custom-software`, `how-to-choose-software-development-company`, `offline-conversion-tracking`, `click-to-whatsapp-ads-guide`, `convert-enquiries-into-admissions` ("off-the-shelf"), `uae-e-invoicing`, `how-to-scale-a-small-business` | The one or two sentences each where "custom" or "off-the-shelf" means a from-scratch build: reword to "on Xale" or neutral. |
| `custom-vs-monthly-dental-software` (DN7), `dental-software-cost-india` (DN8), `dental-clinic-software-kerala` (DN1), `dental-software-dubai-uae` (DN2) | "Custom" in Odanta's sense = made on the Xale platform, one fee or subscription. DN7's title keeps its keyword; its verdict becomes "both, on one platform". |
| Held posts: `construction-crm-contractors`, `construction-erp-vs-site-app`, `construction-software-kerala`, `construction-erp-cost-india`, `construction-software-cost-gcc`, and `pet-grooming-software-cost-india` | Same edits on their branches before they publish; no date change. |
| `education-marketing-case-studies` (E1), `education-admission-marketing-kerala`, `education-consultancy-marketing-strategy` | Origin line per rule 4 only. |
| Not touched | `how-to-scale-a-service-business.md:33` ("quoted from scratch", about pricing), `shopify-vs-woocommerce-india`, `custom-erp-vs-odoo-zoho.md:145` ("don't rebuild tax compliance from scratch", which stays true): the grep gate in §9.3 allows these lines by name. |

### 4.7 P3: industries, AI page, ERP page, software page, people, company, llms.txt

- **11 industry deliverables** (`part-1.ts` 44, 47, 99, 175, 405; `part-2.ts` 45, 102, 153, 206, 305; `study-abroad-consultancies.ts` 142): one clause "built on the Xale platform" in each body, no new links (the CRM page carries the link). `part-1.ts:175` already names Xale: keep.
- **`/services/ai-automation`:** intro paragraph 3 (1443) gains the AI version of the narrative; deliverable "AI voice agents and receptionists" (1478) says "on the Xale platform, every call saved as a lead with its context and reported (reported by our team)"; FAQ "Who owns the automations and the data?" (1508) rewritten per rule 7 and decision 6 (the Xale aside becomes the main answer); the cost FAQ gets two ways to pay. Title, H1 and D77's retitle plan untouched. These edits fold into push 27a if that ships first.
- **`/services/erp-development`:** intro paragraph 2 (1246) keeps "a module at a time", adds "on the Xale platform, whose CRM, ERP and HR modules our team built (reported by our team)"; the proof line (1396 to 1397) stays in its register (G27n stays open for xale.in's own wording). FAQ "Custom ERP or Odoo: which costs less?" (1323) per §5.3; "Are you an Odoo or Zoho partner?" (1330) adds "we build on Xale".
- **`/services/custom-software-development`:** one intro sentence: web apps, portals and internal tools that need a backend get it from the Xale platform; FAQ at 1177 loses "You own the source code" per rule 7. The ZAJEL and Clarix proof stays as is (not on Xale; say nothing about them). **`/services/app-development`:** one sentence, the same.
- **`/people/althameem-ali` FAQ** (`src/app/people/_lib/profile.ts:427` to 429): "...we set you up on Xale and build what Xale doesn't cover. We don't sell or implement Zoho, Odoo or Tally ourselves."
- **`company.ts:166` to 170 (2024 milestone):** "Custom CRMs and dashboards become part of what we build, work that became the Xale platform, so the leads our campaigns win stop leaking after the click." (Never "built on Xale" under a 2024 date.)
- **llms.txt** regenerates from `indexableUrls()`; nothing to register because no URL is added. Its hand-written Xale line, if any, gets the platform sentence.

### 4.8 P3: the four products (decision 4)

Each proposal page (`src/content/proposals/*.ts`), its PDF and its tour page:

- "Who builds it" line (dental 190, pets 205, construction 213, Kuwait 92): "Odanta is a ready product on the Xale platform, by the team that built Xale CRM and the ERP ReelsBuddy runs on (reported by our team). The platform's workspaces, roles, automations, reports and AI are already built and tested, which is why Odanta goes live within 6 weeks. No clinic runs it yet." (Tailora, Lintora, SafarDesk the same, with their own go-live lines and registers.)
- The `proof` arrays (dental 391, pets 411, construction 466): "Built by the team behind Xale CRM." stays (the register line); "On the Xale platform (reported by our team)." is added beside it. `XALE_AI` and `XALE_TELECALLER` unchanged (AG-P1, AG-P14 with AG-P15; `CONSENT-REGISTER.md:69` to 70).
- The `gap` lines (dental 393, pets 413) stay factual; add "both run on the same platform (reported by our team)". The call-scope limits do not change.
- Tour films: no re-recording. The fact-check read every VO script and caption: Odanta "Built for your clinic, by Marketlube", Tailora "Built for your pet business, by Marketlube", SafarDesk "Everything can be customised" and "Built by Marketlube"; none says "from scratch". They stay true.
- PDFs reprinted (`scripts/proposal-pdf.mjs`) after the copy lands.
- `/proposals` hub: one line "All four are made on the Xale platform (reported by our team)", linking the chapter anchor.
- `proposals/types.ts:19` and 44 ("a ready design offered to any buyer"): the comment and any rendered phrase become "a ready product on the Xale platform, offered to any buyer; none has a customer yet" once the founder confirms §11.3.

### 4.9 P4: after confirmation

- The ReelsBuddy ERP chapter (`case-studies.ts:5315` to 5322) says "on the Xale platform" only if the founder confirms it (§11).
- marketlube.ae: nothing until it exists.

---

## 5. Pricing model (decision 1)

### 5.1 What exists

`src/content/prices.ts` rows are positional, `row(id, service, name, scope, inr, gulf, unit, timeline, options)` (173 to 183), with `unit: "once" | "month"` (134). Builds are `"once"`: `crm-focused` ₹2,00,000 / AED 10,000, "6 to 12 weeks"; `crm-whatsapp` ₹5,00,000 / AED 25,000; `erp-first` ₹4,00,000; `erp-suite` ₹12,00,000; `ai-whatsapp` ₹50,000; `ai-assistant` ₹1,50,000; `ai-voice` ₹2,00,000; `dental-core` ₹1,00,000. Care rows are `"month"` (`dental-care` ₹2,000). `fromIn`, `marketsLine` and the proposals' `gulfParts` read `inr`, `gulf` and `unit` only (`src/lib/price.ts:168, 189`; dental 58, pets 66, construction 67), so an optional `sub` in `RowOptions` breaks nothing. `offers.ts:131` derives one `UnitPriceSpecification` from `unit`, so a subscription needs a second Offer per row.

### 5.2 Proposed structure (numbers for the founder to set)

Each build keeps its one-fee price and gains a subscription line, rendered under its table:

| Row | One fee (today) | Subscription (proposed shape) |
|---|---|---|
| Focused lead CRM | ₹2,00,000 | Setup from ₹[A] plus Xale's workspace plan (per workspace, no per-user licence; the plan price is on xale.in/pricing); 18% GST extra |
| CRM with WhatsApp inbox | ₹5,00,000 | Setup from ₹[B] plus the plan, WhatsApp API costs at cost |
| ERP first module / suite | ₹4,00,000 / ₹12,00,000 | Setup from ₹[C] / ₹[D] plus the plan |
| AI rows | as today | Setup as today plus the plan (the AI runs on the workspace) |
| Odanta, Tailora, Lintora, SafarDesk | core prices as today, care rows monthly as today | The founder says whether a subscription replaces the core fee or spreads it; the care rows already exist and are not duplicated |

Implementation: `RowOptions` gains `sub?: { setupInr, setupAed, dinar?, plan: "xale-workspace" }`; the tables print "or on subscription: setup ₹X plus Xale's workspace plan"; `offers.ts` emits a second Offer. If the founder prefers, the line reads "or on subscription, quoted on your users and modules" with no figure. Timelines: proposed "first working version in about 2 weeks; live in 4 to 6 weeks" for a focused CRM and "6 to 10 weeks" with a WhatsApp inbox and custom modules, replacing "6 to 12" and "10 to 16"; the founder confirms or keeps today's.

### 5.3 The Zoho and Odoo sums, and Xale's prices

- Xale's plan prices do not appear on marketlube.in: `scripts/lib/it-lint.mjs` fails any "from ₹..." figure that is not in `prices.ts`, and rule 6 keeps Xale's product pricing on xale.in. Pages say "per workspace, no per-user licence" and link xale.in/pricing.
- Every three-year comparison on the site assumed a from-scratch build (the CRM FAQ, A6, B14, IT3, the ERP FAQ). The honest new comparison is **Zoho per user vs Xale per workspace plus our setup**: Zoho CRM Professional ₹1,400 a user a month billed yearly (read 9 Oct 2026) is ₹4.2 lakh a year at 25 users; a Xale workspace costs the same whatever the team size. The posts state that shape with our setup fee once it is set; the old from-scratch sums are removed in the same release, not left wrong.

---

## 6. CTAs and link flow (rules 2 and 9)

| Page type | Primary CTA | Secondary |
|---|---|---|
| Xale case study, Xale-themed posts read by education buyers | xale.in (pricing, demo or the matching solution page) | the chapter anchor |
| CRM, ERP, AI, software pages | Marketlube contact (as today) | the chapter anchor in the intro |
| Product pages | "Start this project" (as today) | the chapter anchor |
| Industry pages | as today | one clause, no new link |

The sitewide WhatsApp message stays "Hi Marketlube" (it is Marketlube's number). On the Xale case study the band offers the xale.in link first; the WhatsApp pill is secondary (§4.3 code).

---

## 7. SEO effects to expect, and the watch list

**Links:** the founder's "add maximum links to xale" (12 Oct) is planned in `links.md` in this folder: a footer credit on all 198 pages plus intent-matched body links on about 110 pages, about 680 followed links to about 40 xale.in pages, descriptive anchors, `noopener` only, a sitemap lint.

**Expected gains for xale.in:** one description of Xale as a platform with workspaces, automations, roles, reports and AI across both domains and in LLM answers; the 48 followed links gain targets on xale.in/platform and /pricing from the chapter; brand-query clicks from marketlube.in that land on xale.in instead of a Marketlube form.

**Risks and mitigations:**

| Risk | Mitigation |
|---|---|
| "custom crm development kerala" and the other IT rows soften because the CRM page reads like a reseller page | Titles, H1s, question H2s, outcomes and the process keep their shape; "custom" stays the first word of the summary; watch rows K25, K119, K132, K133, K140, K146 and the software rows weekly for four weeks; retitle nothing |
| xale.in's niche blurs because marketlube.in says Xale does dental, pets, construction, transport | Rule 3 wording ("the platform underneath"; "sold today to education on xale.in"); the products are ours, named as made on the platform, never as "Xale for dentists" |
| A claim about Xale that xale.in does not make | Rule 8 and §2.3: "reported by our team" until xale.in publishes it; no Rust, no regional hosting, no Arabic UI claims |
| Wrong sums left live | §5.3: restate or remove in the same release |
| "Real products" overclaims against the live "no clinic runs it yet" | §2.1 wording keeps the clause until a first customer |
| The proposals' PDFs still say "ready design" | PDFs reprinted; films verified true as they are |

**Measurement after release:** the Search Console rows above (marketlube.in); a Cowork read of xale.in's Search Console (brand clicks and impressions for "xale", "xale crm", 28 days before vs after); the ChatGPT and Perplexity answers to "What is Xale CRM?" and "Who builds on Xale?" recorded on release day and at day 28.

---

## 8. Recommendation for xale.in (the other session's work, not this repository)

- Publish a "Build on Xale" section on xale.in/platform (or a short page) in Xale's own voice: workspaces for any lead-driven business, implementation partners configure and extend it, products built on it, with one followed link to marketlube.in's chapter as the first partner. The day it is live, our "reported by our team" labels on the platform sentences come off (§2.3), and the reciprocal link is natural.
- Keep xale.in vertical-first everywhere else; do not add dental, pets, construction or transport pages to xale.in because of this plan.
- The rule "Marketlube never appears user-visibly inside the Xale app" is untouched; this is about the marketing site.

---

## 9. Release plan

1. **Branch** `content/xale-platform` from redesign/midnight after `seo/release-1` (w8nxaila0) merges, because both touch the proposal pages. Worktree `.claude/worktrees/xale-platform`.
2. **Build order:** §4.1 chapter and §4.2 to 4.5 (P1) → §4.6 posts (P2) → §4.7 and 4.8 (P3) → docs (§10). `prices.ts` gains `sub` only after the founder sets the numbers or chooses "quoted on request".
3. **Checks:** `seo-lint`, `keyword-title`, `it-lint`, `tsc`, tests, a LIVE build snapshot, the muted smoke; a grep gate that fails on "from scratch", "off-the-shelf", "own the source code", "custom CRM beats" and "ready design" in `src/content` and `src/app`, with the named allow-list from §4.6 and the three-route tables; a second grep that every page naming Xale as a build base links the chapter anchor once and carries the register label.
4. **Two reviewers:** (a) content vs the rules in §2.2 and the consent register (Xale in xale.in's words; "reported by our team" where due; EQ-2 facts intact); (b) SEO: no title, H1, question H2, slug, date or rank-tracker owner changed; the sums restated or removed; no Xale price printed; schema unchanged.
5. **Preview** on the private Vercel preview; the founder reads the CRM page, the pricing block, the new chapter, the Xale case study CTA and one product page.
6. **Deploy** with `scripts/agent-tools/deploy-git.sh` on his go; check `vercel ls` and `vercel inspect`; `cutover-check.sh`; `indexnow-submit.mjs` for every touched URL; PDFs reprinted before deploy.
7. **Day 7 and day 28:** §7 measurement; retitle nothing.

Effort: about 30 content files, one new chapter, a CTA component change, 4 PDFs, the price model, docs. One day of agent build plus verification once the numbers are in.

---

## 10. Documents and tracker

- `docs/SEO-KEYWORDS.md`: §0 rule 8 (this plan's §2.2); rule 7's text gains "we build on Xale, we never sell against it, and we never print Xale's prices".
- `docs/SEO-PRACTICES.md` §2.3 and `docs/CONTENT-AUTHORING.md`: the narrative, the three-route table pattern, the CTA rule, the "reported by our team" label for platform claims.
- `docs/CONSENT-REGISTER.md`: the Xale row lists every page that now carries the platform line; rows 130, 163 and 209 take the rule-4 origin wording; the proposal rows (69, 70) note the added platform line.
- `docs/TASKS.md`: new row T23 "Xale as the platform" (this plan); founder items for §5.2 and §11; N37 and push 27a notes that the AI page and B14 edits fold in; G27n and G27h stay open.
- `docs/launch/rank-tracker.csv`: no owner changes; no new row until a standalone page exists.
- `docs/research/xale-platform-2026-10-12/`: this plan, `fact-check.md`, and `evidence.md` when the build starts.

---

## 11. Open with the founder (short)

1. Setup fees A to D and the Gulf equivalents, or "quoted on request" (§5.2); for the products, whether a subscription replaces or spreads the core fee.
2. Timelines on Xale: confirm "about 2 weeks to a first working version, 4 to 6 weeks live" for a focused CRM, or keep today's.
3. The products: are Odanta, Tailora, Lintora and SafarDesk working software on Xale today (then "ready product"), or designs plus the platform (then "ready design" stays)? The live pages say "ready design" and "no clinic runs it yet".
4. Does the ReelsBuddy ERP run on the Xale platform? Default: say nothing new about it.
5. Tools line on the CRM page: only "Xale platform" (default), or the platform's stack as well?
6. Regional hosting and Arabic UI for Gulf buyers: only what xale.in confirms. Default: unchanged wording.
7. Ask the Xale session for the "Build on Xale" section (§8) so our labels can come off.
