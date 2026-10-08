# Content wave 2: the topic map (C-wave)

**Written 4 Oct 2026** by the wave 2 strategist session, on branch `posts/wave2`. **For:** the wave 2 writers (start here), the lead who schedules them and the founder who approves each post. **Status:** planned; nothing here is live. **Registry rows:** `docs/SEO-BLOG-PLAN.md` §C (C1 to C28). **Routes:** all 28 slugs are in `scripts/routes.json`, so drafts validate; §9.1 explains why that is not enough on a publish day.

**The brief.** The founder, 4 Oct 2026: "write several blogs with solid research and stuff, that will make us rank, got it? 2026 guides, etc, ai integrations on crm , erp etc. ... write at least 25+ revelant blogs ... make sure, you are not competing each other with blogs, they all combined help us rank more". Earlier the same day: rank us for "best digital marketing agency in kerala" and "best custom software, erp, crm software builders in kerala". On publishing, relayed by the lead the same evening: "need not post everything in one, but prepare them, we can publish one by one daily."

**In one minute**
- **28 new posts in 6 clusters.** Each owns one search intent that no money page, live post, wave 1 post or planned B post owns. 11 build the software, CRM and ERP pillars (6 of them on AI), 13 build the marketing pages (the Kerala page, performance, SEO, social, video, branding, packaging and five industries), and 4 bridge Kerala and the Gulf.
- **Every post** links its money page in the first 150 words, links 3 or 4 sibling posts, and carries one first-party element we can honestly show: our own products (Xale, ReelsBuddy), our own site, or a case study's facts with the labels they already carry.
- **Publishing: one post a day for 32 days**, with wave 1 slotted in (B13, B11 and B14 on days 1 to 3; B5 with the A12 refresh on day 5). The Day N table in §8.2 lists, for every post, the sibling links to hold back until the sibling is live and the links to add to older pages that day.
- **Rejected, merged or deferred: 24 topics** (§7), including three from the old wave 2 list that would now compete with B11, B8 or xale.in, our own product's site.
- **Biggest risk:** a link to a post that is not live yet. The validator cannot see it (§9.1); the Day N table is the control until the validator checks post files.

## Contents

1. How this was researched
2. Rules every wave 2 post follows
3. Who owns what: lines wave 2 must not cross
4. The cluster map
5. The 28 briefs
6. Refresh, not new
7. Considered and rejected
8. Write order and the daily publish schedule
9. Publishing notes

---

## 1. How this was researched

- **The repository, 4 Oct 2026:** `SEO-KEYWORDS.md` (owners and the §3 skip list), `SEO-BLOG-PLAN.md` (A1 to A24, B1 to B14, the old §C list and the §G pool), `SEO-PRACTICES.md`, `CONTENT-AUTHORING.md`, `SEO-V2.md` §5, the front matter and H2s of all 28 posts in `src/content/blog` (24 live plus B5, B11, B13 and B14 from wave 1), the drafts in `docs/drafts/`, `services.ts`, both industry files, `locations.ts`, `case-studies.ts`, `projects/real.ts`, `ai-videos.ts`, `reading.ts`, `docs/launch/measurement-setup.md` and `CONSENT-REGISTER.md`.
- **Demand:** Google autocomplete with the India locale (`gl=in`, `hl=en`), 4 Oct 2026, for about 140 seed phrases. Autocomplete shows that people type a phrase; it does not show how many. Each brief quotes the suggestions behind its queries.
- **SERPs:** four research sessions ran web searches on 4 Oct 2026. The backend is not Google India and not located in Kozhikode or Dubai, so the "who ranks today" lines show the kind of page that ranks, not a position (the SEO-KEYWORDS evidence caveat applies).
- **Cross-domain check:** the xale.in sitemap (161 URLs) and its AI pages, read 4 Oct 2026. Xale is our own product and already owns several education CRM intents (§3), so no wave 2 post competes with it.
- **Sources:** each brief lists the public primary sources to research, with the date on the page and whether the session could open it. Writers re-open every source on the day they write and quote it as it reads then, with that date.

## 2. Rules every wave 2 post follows

These come from the docs above; nothing here is new.

- **Title** ≤ 60 characters, keyword near the front, no "best", "top" or "#1". The title is the H1, so the body starts at `##`. Titles of 47 characters or fewer render with " | Marketlube".
- **Opening:** a `> **Quick answer:**` block, then a disclosure line whenever we sell the thing discussed, then the first money-page link within 150 words. At most 30% exact-match internal anchors.
- **Body:** 1,500 to 2,500 words; H2s phrased as buyer questions; the FAQ section holds informational answers only (it gets FAQPage markup).
- **First-party element:** one per post that needs no client consent. Where a brief uses client facts, they are facts already published on the case study, with the same label ("reported by our team", "public count", "checked"), and a `CONSENT-REGISTER.md` row is added before the post goes live (the register's own rule).
- **Fixed wordings:** Xale is "1,000+ users and 5 lakh+ leads (Xale's own figures, October 2026)"; ReelsBuddy has made "3,000+ videos so far (reported by our team)" (founder, 7 Oct 2026); never "500+ videos a month" or any monthly figure beyond the ERP's dated counts (389 sold 1 to 28 Sep 2026). The repo's line on Xale's AI is "Xale AI answers questions from your own data, in Malayalam or English". Anything more about Xale's AI comes from xale.in, is quoted as Xale's own description with the page and the date read, and is used only after the founder confirms it.
- **Client care:** Willmount is told in neutral past tense, with nothing about the work ending or continuing (founder, PENDING #15). Sobha and Prestige are named only as developers of projects Big Deals sells. Clarix is never linked with Campusways. ZAJEL's new website preview address is never printed. Children's faces stay blurred.
- **Dates:** `date` is the day the post goes live; `updated` changes only with a changelog line. Year-in-title posts (C10, C12, C13, C21, C23) are re-checked by 15 January 2027 or lose the year.
- **Bylines:** `althameem-ali` or `fidal-p`, the person who supplies the data and approves the post. Each brief suggests one; the founder approved the split on 7 Oct 2026 (PENDING #26 closed). The template adds the provenance line.
- **Copy:** Indian English; no em dashes and no spaced en dashes (`node scripts/check-dashes.mjs`); Marketlube is a growth partner, never a studio.
- **Links:** only routes in `scripts/routes.json`, and only posts that are live on the publish day (§8.2, §9.1).
- **Law and tax:** the DPDP, FSSAI and UAE e-invoicing posts quote the official text, link it, and say plainly when to ask a lawyer or tax adviser.

## 3. Who owns what: lines wave 2 must not cross

| Owner | Intents it owns that wave 2 must not target |
|---|---|
| Money pages (`SEO-KEYWORDS.md` §1) | Every "[service] agency/company [place]" query and its "best" singular form: e.g. "custom software development company kerala", "crm development company kerala", "digital marketing agency kerala", "video production company kerala", "real estate video production calicut" (video pillar), "study abroad consultancy marketing" (education page H2) |
| Live posts A1 to A24 | Their target queries (`SEO-BLOG-PLAN.md` §A), and their H2s at summary depth: A4 WhatsApp API pricing and routing, A7 the first five minutes of a chat, A8 platform choice and its short NRI section, A11 GEO strategy, its "How do you measure GEO?" table and its llms.txt FAQ, A22 the short Instagram section |
| Wave 1 (B5, B11, B13, B14) | "best digital marketing agencies in kerala" (list), "custom software development cost india" including "custom crm cost", "how to build a scalable crm", "custom erp vs odoo" including its two-bullet e-invoicing H2 |
| Planned B posts | B1 Next.js vs WordPress, B2 relaunch log, B3 freelancer vs agency, B4 web design companies list, B6 video cost, B7 SEO cost, B8 social media cost, B9 logo cost, B10 Google Ads cost, B12 Gulf NRI property marketing |
| xale.in, our own product (161 URLs, read 4 Oct 2026) | "ai crm" for education (`/ai-crm`), "ai telecaller" (`/ai-telecaller`), "crm automation" (`/crm-automation`), "study abroad crm" and its guides, "lead scoring for admissions", "speed to lead for education businesses", "respond to meta leads in 60 seconds", "dpdp act for education consultancies", "whatsapp business app vs api vs coexistence", "sim call recording vs cloud telephony", "erp vs crm for educational institutes", "excel vs crm for education consultancy", "meta lead ads for study abroad", "lead management software" |

Wave 2 posts stay cross-industry where xale.in is education-specific, and link to the xale.in page as the education example. A link from marketlube.in to xale.in also helps the product (SEO-V2 §5.2 #6).

## 4. The cluster map

| Cluster | Hub (money page) | Lead posts already written | New spokes | Existing spokes |
|---|---|---|---|---|
| 1. AI in CRM and sales | `/services/crm-development` | B13 `scalable-crm-lessons-xale` | C1 `ai-in-crm`, C2 `ai-lead-scoring`, C3 `whatsapp-ai-chatbot-business`, C4 `offline-conversion-tracking`, C5 `dpdp-compliance-checklist` | A4, A5, A6, A7, A9 |
| 2. AI, custom software and ERP | `/services/custom-software-development` | B11 `custom-software-development-cost-india`, B14 `custom-erp-vs-odoo-zoho` | C6 `ai-agents-for-business`, C7 `ai-in-erp`, C8 `llm-integration-guide`, C9 `low-code-vs-custom-software`, C10 `pwa-vs-native-app`, C11 `how-to-choose-software-development-company` | B13, A6 |
| 3. Kerala growth marketing and AI search | `/digital-marketing-agency-kerala`, with `/services/performance-marketing` and `/services/seo` | A12 (refreshed in wave 1), A1, B5; A11 for search | C12 `digital-marketing-small-business-kerala`, C13 `meta-ads-updates`, C14 `landing-page-checklist`, C15 `track-ai-traffic-ga4`, C16 `llms-txt-guide` | A7, A8, A9, A10, A11 |
| 4. Industry playbooks | `/industries/education`, `/industries/real-estate`, `/industries/hotels-tourism`, `/industries/fmcg-food-brands`, `/industries/retail-ecommerce` | A18, A5, A22, A19, A23 | C17 `seo-for-educational-institutions`, C18 `real-estate-video-marketing`, C19 `hotel-social-media-marketing`, C20 `how-to-start-a-food-brand`, C21 `fssai-labelling-requirements` | A15, A20, A3 |
| 5. India and the Gulf | `/digital-marketing-agency-gcc`, `/digital-marketing-agency-dubai` (and the software pillar for C23, C24) | A13 | C22 `how-to-target-nris-facebook-ads`, C23 `uae-e-invoicing`, C24 `outsource-software-development-india-uae`, C25 `arabic-english-website-design` | A8, A14, A15, A16, A23 |
| 6. Video, AI video and brand | `/services/video-production`, `/services/ai-video-production`, `/services/branding` | A16, A3 | C26 `ai-video-ads-vs-shoot`, C27 `corporate-video-ideas-kerala-businesses`, C28 `brand-guidelines-examples` | A24, A20 |

**How the posts strengthen each other.** Spokes link up to their hub money page and across to each other; the cross-cluster links follow what a reader needs next: C4 (offline conversions) links C2 (what score to send) and C13 (Meta's changes); C22 (Gulf NRIs) links C18 (the property videos NRIs watch); C20 (food brand) links C21 (the label) and C28 (the guidelines); C24 (outsourcing) links C11 (choosing a vendor) and C23 (e-invoicing). Older posts get links to the new ones on each publish day (§8.2), and each hub page's hand-picked related reading takes the new posts (§9.3).

**How this maps to the founder's two goals.**
- "best digital marketing agency in kerala" belongs to `/digital-marketing-agency-kerala` (singular) and to B5 (the list). Wave 2 adds C12 (the Kerala small-business plan) and C22 (Gulf NRIs) linking to the Kerala page, and clusters 3, 4 and 6 build topical depth behind the marketing pillars and the home page.
- "best custom software, erp, crm software builders in kerala" belongs to `/services/custom-software-development` and `/services/crm-development`. Wave 1 (B11, B13, B14) plus clusters 1 and 2 give those two pages 14 supporting posts, with C23 and C24 for Gulf buyers. A list of software companies is blocked by the buying-guide pilot (§7).

---

## 5. The 28 briefs

Each brief: title (characters), primary query and intent, secondary queries, the money page to link within 150 words, sibling links (posts already live or published earlier are marked "live"; others are held back until their day, §8.2), first-party proof, the sources to research, who ranks today, an H2 outline, why it does not compete with anything we have, and the suggested byline, category and front matter. "Demand" quotes India autocomplete on 4 Oct 2026.

### Cluster 1: AI in CRM and sales

Hub: `/services/crm-development`. Lead post: B13 `scalable-crm-lessons-xale` (the data model AI depends on). Existing spokes: A4 WhatsApp CRM, A5 real estate CRM, A6 Zoho vs custom, A7 click-to-WhatsApp ads, A9 cost per lead.

#### C1 · `ai-in-crm` · Day 4

- **Title (49):** AI in CRM: Use Cases That Pay Off for Sales Teams
- **Primary query:** "ai in crm" · **Intent:** informational, use cases
- **Secondary:** "ai in crm use cases" · "ai in crm examples" · "agentic ai in crm" · "ai crm for small business" · "ai crm in india"
- **Demand:** autocomplete for "ai in crm" offers examples, systems, software, tools, use cases, "ai crm in india" and "agentic ai in crm"; "ai crm for" offers real estate, small business, sales and startups.
- **Money page:** `/services/crm-development` (first link within 150 words)
- **Sibling links:** B13 (live: AI needs the data model first) · C3 (Day 7: AI on WhatsApp) · C2 (Day 10: scoring in depth) · C8 (Day 18: how to build it)
- **First-party proof:** Xale AI answers questions from a team's own CRM data in Malayalam or English; Xale runs 26 automation actions, retried and logged in plain English, and a report builder where every number opens its leads (`case-studies.ts`, Xale). With the founder's OK, Xale's own description on xale.in/ai-crm (read 4 Oct 2026): a live voice conversation with Xale AI in Malayalam first, automations drafted from plain words, call transcription including Malayalam–English calls, and objection analysis from notes, each answer limited to the data the user may see. Original element: a table of AI features by payoff, the data each needs and the risk.
- **Sources to research:**
  - Salesforce, "Agentforce Pricing" (no date on the page; opened): https://www.salesforce.com/agentforce/pricing/ · Flex Credits at $500 per 100,000, a standard action 20 credits ($0.10); a $2-per-conversation option; add-ons $125 per user a month; Agentforce editions from $550 per user a month. The page still mentions an option "launching later in 2025", so re-read it on the day.
  - HubSpot, "HubSpot's Customer Agent and Prospecting Agent: Now you pay when the task is complete" (effective 14 Apr 2026; opened): https://www.hubspot.com/company-news/hubspots-customer-agent-and-prospecting-agent-now-you-pay-when-the-task-is-complete · $0.50 (50 credits) per resolved conversation, down from $1 per conversation; $1 (100 credits) per recommended lead; Pro and Enterprise only.
  - HubSpot, "HubSpot Credits" (no date; opened): https://www.hubspot.com/products/artificial-intelligence/credits · $0.01 a credit, or $10 per 1,000. It doesn't show how many credits each edition includes; don't quote third-party figures.
  - Zoho, "Zoho Launches Zia LLM and Deepens AI Portfolio with Prebuilt Agents, Custom Agent Builder, MCP and Marketplace" (17 Jul 2025; opened): https://www.zoho.com/news/zoho-launches-zia-llm-and-deepens-ai-portfolio-with-prebuilt-agents-custom-agent-builder-mcp-and-marketplace.html · Zia LLM in 1.3B, 2.6B and 7B sizes, built in-house and hosted in US, India and Europe data centres; 25+ prebuilt agents; Agent Studio with 700+ actions; an MCP server; no prices.
  - Freshworks, "Freshdesk pricing" (no date; opened): https://www.freshworks.com/freshdesk/pricing/ · 500 Freddy AI Agent sessions included, then $49 per 100; Copilot $29 per agent a month.
  - Salesforce Research, "State of Sales, 7th edition" (survey Aug to Sep 2025; opened): https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/reports/sales/salesforce-state-of-sales-report-2026.pdf · 4,050 respondents in 22 countries, 250 in India; 54% of sales teams use AI agents; 51% say security concerns delayed AI; 46% of teams with agents say poor data hurts sales.
  - McKinsey, "The state of AI in 2026: On the road to ROI" (25 Aug 2026; snippet only, figures and link under C6) · cite this edition; the 2025 edition (5 Nov 2025: 88% use AI in at least one function, 62% experimenting with agents, 23% scaling them) is only the year-on-year baseline.
  - Gartner, "Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by End of 2027" (25 Jun 2025; blocked, snippet only): https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027 · causes: cost, unclear value, weak risk controls; only about 130 of the thousands of "agentic" vendors are real.
  - **Flags:** HubSpot's outcome pricing is new (April 2026). Not covered by the session: HubSpot's State of AI and the NASSCOM-EY AI index (its PDF was too large to open); add one India study if the writer finds a dated one.
- **Who ranks today:** global vendor pages and vendor blogs: HubSpot's blog and AI CRM page, Salesforce's AI CRM page, Creatio's glossary, an app-development agency's blog; for "ai crm for small business", US vendor blogs and affiliate review sites. No India or GCC page, nothing in rupees and no CRM's own production numbers, which is our opening (Xale's figures and a rupee comparison of credit models with a custom build).
- **H2 outline:**
  1. What does AI actually do inside a CRM in 2026?
  2. Which AI features pay off first for Indian and Gulf sales teams? (table)
  3. What do Zoho, HubSpot, Salesforce and Freshworks charge for AI? (dated)
  4. Can AI handle Malayalam and mixed-language calls and chats? (Xale AI)
  5. Where does AI in a CRM go wrong? (bad data, wrong summaries, over-automation, privacy)
  6. What is agentic AI in a CRM, and is it ready?
  7. What does your CRM need before AI is worth switching on? (checklist; link B13)
  8. Buy AI features or build them into a custom CRM? (link C8)
  9. Frequently asked questions
- **Why it does not compete:** nearest on marketlube.in is B13, which mentions Xale AI in one paragraph on reports; nearest anywhere is xale.in/ai-crm ("AI CRM for education and study abroad", a product page). This post is the cross-industry, vendor-neutral guide to AI features and links to xale.in as the education example; it never targets "ai crm for education" or "ai telecaller".
- **Byline · category · refresh:** althameem-ali · crm-and-automation · guide (quarterly: AI prices move fast). No client facts.
- **Front matter:** `services: ["crm-development", "custom-software-development"]` · `industries: ["education", "real-estate"]` (indexable pages only; never `app-development` or a noindex industry)

#### C2 · `ai-lead-scoring` · Day 10

- **Title (50):** AI Lead Scoring: How It Works and When It Pays Off
- **Primary query:** "ai lead scoring" · **Intent:** informational, how-to
- **Secondary:** "predictive lead scoring" · "lead scoring model" · "lead scoring in zoho crm" · "ai lead scoring tools" · "lead scoring real estate"
- **Demand:** "ai lead scoring" suggests hubspot, salesforce, tools, model and agent; "lead scoring" suggests zoho crm, hubspot, salesforce, model and framework; "predictive lead scoring" suggests dynamics 365, hubspot and odoo.
- **Money page:** `/services/crm-development`; `/services/performance-marketing` in the section on sending scores to ad platforms
- **Sibling links:** C1 (live: the wider AI picture) · B13 (live: source tags and the data model) · A9 `cost-per-lead-benchmarks-india-uae` (live: cost per qualified lead) · C4 (Day 13: sending scores and sales back to Meta and Google)
- **First-party proof:** Xale saves the campaign and form of every Meta lead and syncs ad spend daily (`case-studies.ts`): the inputs a score needs. Xale's own post on scoring for admissions (xale.in/blog/what-is-lead-scoring-for-admissions, read 4 Oct 2026: when volume justifies a score, why intakes mislead it) is linked for education readers. Founder position: start rules-based, go predictive only above the vendors' minimum volumes. Original element: a scoring worksheet (signals and points) for a Kerala property or admissions team.
- **Sources to research:**
  - Microsoft Learn, "Configure predictive lead scoring" (7 Aug 2025; opened): https://learn.microsoft.com/en-us/dynamics365/sales/configure-predictive-lead-scoring · at least 40 qualified and 40 disqualified leads created and closed in the training window (3 months to 2 years); optional retraining every 15 days; 1,500 scored records a month with Sales Enterprise.
  - HubSpot Knowledge Base, "Determine likelihood to close with predictive lead scoring" (updated 11 Jan 2026; opened): https://knowledge.hubspot.com/properties/determine-likelihood-to-close-with-predictive-lead-scoring · Marketing Hub or Sales Hub Enterprise only; predicts the chance of closing within 90 days; no minimum data stated.
  - Odoo, "Lead scoring" (documentation v18.0; opened): https://www.odoo.com/documentation/18.0/applications/sales/crm/track_leads/lead_scoring.html · naive Bayes on won and lost history; stage and team always used; optional country, phone and email quality, source, language and tags; history from a "Consider leads created as of" date.
  - Zoho, "Zia for Zoho CRM" (no date; opened): https://www.zoho.com/crm/zia/ · Zia lead scoring, win or loss and revenue predictions, best time to contact; no minimums or editions stated, so check the edition comparison before quoting.
  - Meta for Developers, "Conversion Leads Integration" (no date; opened): https://developers.facebook.com/docs/marketing-api/conversions-api/conversion-leads-integration · 200+ leads a month, uploaded at least daily; the target stage reached within 28 days of the lead, with a stage conversion rate between 1% and 40%; store Meta's 15 to 17 digit lead ID.
  - Salesforce Help, Einstein Lead Scoring requirements (the page needs scripts; not opened) · the often-quoted "1,000 leads and 120 conversions" is unverified: open it in a browser or leave it out.
  - **Flags:** the accuracy figures in ranking pages ("15 to 25% vs 40 to 60%") are vendor claims; don't use them.
- **Who ranks today:** vendor blogs and glossaries aimed at US B2B (Relevance AI, Creatio, Warmly, monday.com, Clay, Default); for "predictive lead scoring", vendor blogs plus Microsoft Learn and Wikipedia. Nobody answers "do we have enough data?" at Indian lead volumes; a table of vendor minimums (Dynamics 40 and 40, Meta 200 a month, HubSpot Enterprise only) is the opening.
- **H2 outline:**
  1. What is lead scoring, and what does AI add?
  2. Rules-based or predictive: which fits your lead volume? (vendor minimums table)
  3. Which signals predict a sale for Kerala and Gulf leads? (source, reply speed, form answers, WhatsApp replies, location, budget band)
  4. How do you build a first scoring model in a spreadsheet? (the worksheet)
  5. How do you check the score is right? (test against closed deals; drift)
  6. How do scores reach Meta and Google bidding? (link C4)
  7. What can go wrong? (bias, stale models, ignoring low scores, purpose limits under DPDP)
  8. Frequently asked questions
- **Why it does not compete:** nearest are C1 (one short paragraph on scoring, linking here) and xale.in's admissions scoring post (education-specific, cross-domain). This is the cross-industry how-to with vendor data requirements and a worksheet.
- **Byline · category · refresh:** althameem-ali · crm-and-automation · guide. No client facts.
- **Front matter:** `services: ["crm-development", "performance-marketing"]` · `industries: ["real-estate", "education"]` (indexable pages only; never `app-development` or a noindex industry)

#### C3 · `whatsapp-ai-chatbot-business` · Day 7

- **Title (51):** WhatsApp AI Chatbots for Business: What Meta Allows
- **Primary query:** "whatsapp ai chatbot for business" · **Intent:** informational, policy and how-to
- **Secondary:** "whatsapp ai agent for business" · "whatsapp chatbot for real estate" · "whatsapp chatbot for education" · "whatsapp ai chatbot price" · "whatsapp ai agent meta"
- **Demand:** "whatsapp ai chatbot" suggests for business, price and auto reply; "whatsapp ai agent" suggests for business, price, meta and builder; "whatsapp chatbot for" suggests real estate, education, healthcare, restaurants and ecommerce.
- **Money page:** `/services/crm-development`
- **Sibling links:** A4 `whatsapp-crm-guide` (live: API, shared inbox, pricing basics) · C1 (live) · C5 (Day 16: consent in chats) · C8 (Day 18: building a custom assistant)
- **First-party proof:** our own site: since 4 Oct 2026 every WhatsApp link opens a chat whose first message says it came from marketlube.in and names the page, service or article (`src/lib/whatsapp.ts`), so the team knows the context before anyone replies. Xale runs a WhatsApp Cloud API inbox scoped by role and never marks up WhatsApp messages (`case-studies.ts`). Original element: a decision table (menu bot, AI assistant or a person) by enquiry type.
- **Sources to research:**
  - Meta, "Meta Terms for WhatsApp Business Platform", section 4.7 "AI Providers" (last modified 23 Sep 2026; opened; the old business solution terms URL redirects here): https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform · AI Providers are "strictly prohibited" where AI is "the primary (rather than incidental or ancillary) functionality", outside the countries Meta lists; Business Platform data may not train AI models, but may fine-tune a model "for your exclusive use".
  - Meta for Developers, "AI Providers" pricing (updated 12 May 2026; opened): https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers · from 16 Feb 2026, where Meta is legally required to allow AI providers, they pay per non-template message (Brazil since 11 Mar 2026; the EEA and Italy listed until 12 May 2026). India is not on the list.
  - Meta for Developers, "Pricing on the WhatsApp Business Platform" (rate cards effective 1 Jul 2026; opened): https://developers.facebook.com/docs/whatsapp/pricing · per-message pricing since 1 Jul 2025; service messages free; utility templates free inside the 24-hour window; a 72-hour free entry point after a click-to-WhatsApp ad.
  - Meta for Developers, "Pricing updates" (no date; opened): https://developers.facebook.com/docs/whatsapp/pricing/updates-to-pricing · rupee billing for India from 1 Jan 2026, mandatory by 31 Dec 2026; India's marketing rate rose on 1 Jan 2026 and its international authentication rate on 1 Apr 2026. Quote rupee rates from Meta's own INR rate card, never a reseller's page.
  - WhatsApp, "WhatsApp Business Messaging Policy" (updated 23 Sep 2026; opened): https://whatsappbusiness.com/policy/ · opt-in required; automated experiences must offer "prompt, clear, and direct escalation paths"; opt-outs made on or off WhatsApp honoured.
  - Meta Newsroom, "Introducing Business AI on WhatsApp for Small Businesses in India" (14 May 2026; opened): https://about.fb.com/news/2026/05/introducing-business-ai-on-whatsapp-for-small-businesses-in-india/ · in the WhatsApp Business app, "available in all native Indian languages"; learns from the catalogue and documents; the owner can take over the chat. Meta Business Agent followed on 7 Jul 2026 (news reports only).
  - AGCM, press release A576 (24 Dec 2025; opened): https://en.agcm.it/en/media/press-releases/2025/12/A576 · Italy ordered Meta to suspend the terms (introduced 15 Oct 2025, in full effect 15 Jan 2026). With it, European Commission IP/26/310 (9 Feb 2026; opened): https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_310/IP_26_310_EN.pdf · a statement of objections in case AT.41034.
  - **Flags:** in India the clause applies in full, and a business's own support, booking or lead assistant counts as "incidental or ancillary", so it is allowed: that is the post's core answer (Xale AI fits it as long as each client's data stays that client's). Meta's 12 May page and the EU's 9 June 2026 interim measures (secondary reports) don't line up: re-check before quoting either. NCLAT (4 Nov 2025) upheld CCI's ₹213.14 crore penalty on WhatsApp's privacy policy but dropped the five-year data-sharing ban; it isn't about the AI clause.
- **Who ranks today:** global chatbot vendors (Quickchat, Chat Data, Tidio, Crisp, YourGPT) and a GitHub repository; for "whatsapp chatbot for real estate", vendor pages including Gallabox (India). Few state the 2026 AI Providers clause correctly, none treats Meta's own Business AI as the alternative, and none is from Kerala.
- **H2 outline:**
  1. What changed for AI chatbots on WhatsApp in 2026? (the AI Providers clause, and what it still allows)
  2. What can a business's own AI assistant on WhatsApp do? (FAQs, qualifying, bookings, order status)
  3. Meta's free Business AI, a platform bot or a custom assistant: which fits? (link C8 once live)
  4. Menu bot, AI assistant or a person: which fits which enquiry? (table)
  5. What does it cost? (per-message pricing, the service window, model costs; the pricing detail stays in A4)
  6. How should the hand-off to a person work? (escalation, the 24-hour window, the CRM)
  7. What rules apply in India and the Gulf? (opt-in, DPDP consent, UAE and Saudi data laws)
  8. A launch checklist
  9. Frequently asked questions
- **Why it does not compete:** nearest is A4, which covers the shared inbox, routing and API pricing and names chatbots in one table row, and A7, which covers instant replies to ads. This post owns the AI assistant decision and Meta's 2026 rules for AI on the Business Platform; it links to A4 for pricing; A7 links to it. xale.in's WhatsApp pages are education CRM product pages.
- **Byline · category · refresh:** althameem-ali · crm-and-automation · guide (quarterly: Meta policy moves). No client facts.
- **Front matter:** `services: ["crm-development", "performance-marketing"]` · `industries: ["real-estate", "education"]` (indexable pages only; never `app-development` or a noindex industry)

#### C4 · `offline-conversion-tracking` · Day 13

- **Title (55):** Offline Conversion Tracking: Feed CRM Sales Back to Ads
- **Primary query:** "offline conversion tracking" · **Intent:** how-to, technical
- **Secondary:** "offline conversion tracking google ads" · "offline conversions meta" · "conversion leads meta" · "conversion leads optimization facebook" · "enhanced conversions for leads google ads"
- **Demand:** "offline conversion" suggests tracking google ads, import, meta and meta ads; "conversion leads" suggests meta, meta ads and optimization facebook; "enhanced conversions for leads" suggests google ads, google tag manager and api.
- **Money page:** `/services/performance-marketing`; `/services/crm-development` where the CRM side is explained
- **Sibling links:** C2 (live: which score to send) · C13 (live: Meta's own changes) · C14 (live: capturing click IDs on the page) · B13 (live: where the CRM data comes from)
- **First-party proof:** Xale saves campaign and form tags on every Meta lead and syncs ad spend daily, so cost per lead stays current (`case-studies.ts`); the CRM pillar describes sending won deals back to Meta and Google (`services.ts`); our own GA4 key events `generate_lead`, `whatsapp_click`, `call_click` and `email_click` (`docs/launch/measurement-setup.md`). Original element: a mapping table from CRM stage to Meta event, Google conversion action and value.
- **Sources to research:**
  - Google Ads Help, "About offline conversion imports" (no date; opened): https://support.google.com/google-ads/answer/2998031 · "Starting June 15, 2026, offline conversions import and enhanced conversions for leads uploads will be migrated to the Data Manager API and blocked in the Google Ads API"; new adopters should start with enhanced conversions for leads.
  - Google Ads Help, "Configure the Google tag for enhanced conversions for leads" (no date; opened): https://support.google.com/google-ads/answer/11021502 · "an upgraded version of offline conversion import" using SHA-256 hashed email or phone; needs auto-tagging; since April 2026 enhanced conversions for web and for leads share one setting; Data Manager file imports re-read the last 90 days on each run.
  - Google Ads API, "Manage offline conversions" and "Upload click conversions" (no date; opened): https://developers.google.com/google-ads/api/docs/conversions/upload-offline · https://developers.google.com/google-ads/api/docs/conversions/upload-clicks · from 15 Jun 2026 UploadClickConversions fails for developer tokens with no earlier uploads (use the Data Manager API); GBRAID for web to iOS app, WBRAID for iOS app to web.
  - Meta for Developers, "Conversions API for offline events" (no date; opened): https://developers.facebook.com/docs/marketing-api/conversions-api/offline-events · `action_source` "physical_store"; events uploaded within 62 days; the Offline Conversions API is now "Meta's legacy API".
  - Meta for Developers, "Conversion Leads Integration" (opened; shared with C2) · 200+ leads a month, daily uploads, a 28-day stage window, a 1% to 40% stage rate, the stored lead ID.
  - Meta for Developers, "Lead Ads" guide (no date; opened): https://developers.facebook.com/docs/marketing-api/guides/lead-ads/ · webhooks for real-time CRM sync, or bulk reads.
  - **Flags:** Google's two pages word the June 2026 change differently (the Help Center says uploads are "blocked"; the API docs say only tokens with no earlier uploads fail): quote the exact wording of each or re-check. No page opened stated "within 90 days of the click"; no shutdown date for Meta's legacy offline API was found, so don't print one.
- **Who ranks today:** tracking vendors (AnyTrack, Datahash, Stape, Tracklution, AdBeacon) and one US agency; for the Google variant, Stape, WordStream (2023), Ruler Analytics (2025) and Google's developer docs. Most predate Google's 15 Jun 2026 move to the Data Manager API, and none fits leads that close on calls and WhatsApp.
- **H2 outline:**
  1. What is offline conversion tracking, and why do lead businesses need it?
  2. What changed in 2026? (Google's Data Manager API from 15 June, one enhanced conversions setting, Meta's legacy offline API)
  3. What do Google Ads and Meta each need? (click IDs, hashed email or phone, the lead ID, upload windows)
  4. Which CRM stages should become conversions, and with what value? (table)
  5. How do you keep the click ID on forms, calls and WhatsApp chats?
  6. How do you send the data: file imports, scheduled uploads or an API?
  7. How much volume does bidding need? (Meta's 200 leads a month; link C2)
  8. What breaks offline tracking? (missing IDs, late uploads, duplicates, consent)
  9. Frequently asked questions
- **Why it does not compete:** nearest are A9 ("Why do benchmarks mislead, and what should you track instead?") and A8 ("How do you know which platform is actually working?"), which say what to measure. This is the step-by-step set-up of the CRM-to-ads loop; no page owns "offline conversion tracking".
- **Byline · category · refresh:** althameem-ali · performance-marketing · guide. No client facts.
- **Front matter:** `services: ["performance-marketing", "crm-development"]` · `industries: ["real-estate", "education"]` (indexable pages only; never `app-development` or a noindex industry)

#### C5 · `dpdp-compliance-checklist` · Day 16

- **Title (48):** DPDP Compliance Checklist for Leads and CRM Data
- **Primary query:** "dpdp compliance checklist" · **Intent:** regulatory checklist
- **Secondary:** "dpdp rules 2025" · "dpdp compliance date" · "dpdp act for real estate" · "dpdp act for schools" · "dpdp act for ai"
- **Demand:** "dpdp compliance" suggests india, checklist, date, tools and software; "dpdp rules" suggests 2025, 2026, pdf and notified; "dpdp act for" suggests companies, real estate, schools, hospitals and ai.
- **Money page:** `/services/crm-development`; `/services/custom-software-development` in the security section
- **Sibling links:** B13 (live: role-based access and audit logs) · A4 (live: WhatsApp marketing rules) · C3 (live: consent inside chats) · C4 (live: hashed data sent to ad platforms)
- **First-party proof:** marketlube.in itself: GA4 and Clarity load only after a visitor accepts (SEO-V2 §2, `measurement-setup.md`); the contact form hands the brief to WhatsApp and stores nothing on our server (`site.contact.mode`); our consent register records permission for every client name and number we publish (`CONSENT-REGISTER.md`). Original element: a checklist by lead touchpoint (ad form, website form, WhatsApp, call recording, CRM export, ad audience upload).
- **Sources to research:**
  - MeitY, the Digital Personal Data Protection Rules, 2025, Gazette notification G.S.R. 846(E) (dated 13 Nov 2025; MeitY's PDF blocked the session, so the text was read from a mirror on dpdpa.com; open MeitY's copy before quoting): https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf · Rule 1: Rules 1, 2 and 17 to 21 apply on publication, Rule 4 (consent managers) after one year, Rules 3, 5 to 16, 22 and 23 after eighteen months; Rule 3: what a notice must itemise; Rule 6: logs kept a year; Rule 7: tell affected people "without delay" and send the Board a detailed report "within seventy-two hours"; Rule 8: keep data and logs for at least a year (erasure after three years of inactivity applies only to large e-commerce, social media and gaming platforms); Rule 14(3): a grievance period of up to 90 days; consent managers are Indian companies with a net worth of at least ₹2 crore.
  - PIB backgrounder, "DPDP Rules, 2025 Notified" (17 Nov 2025; opened; the PRID 2190014 and 2190655 web pages blocked the session): https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf · notified 14 Nov 2025 after 6,915 consultation inputs; eighteen months to comply; penalties up to ₹250 crore (security safeguards), ₹200 crore (breach notice, children's data) and ₹50 crore (others); requests answered within 90 days; a four-member Board, appeals to TDSAT.
  - The Digital Personal Data Protection Act, 2023 (Act 22 of 2023; assent 11 Aug 2023; not opened this session; use MeitY's or India Code's copy) · consent and notice (sections 5 and 6), legitimate uses (section 7), a fiduciary's duties including its processors (section 8), the penalty schedule.
  - DSCI, "FAQs on Data Protection Board" (9 Feb 2026; opened): https://www.dsci.in/files/content/documents/2026/faq-on-data-protection-board.pdf · inquiries to finish within six months; two-year terms; appeals within 60 days; penalties from ₹10,000 to ₹250 crore.
  - LiveLaw, "India's Data Protection Board: Established In Law, Absent In Fact" (1 Aug 2026; opened): https://www.livelaw.in/articles/india-data-protection-board-established-law-543751 · the Board was established on 13 Nov 2025, but no Chairperson or Members had been appointed; selection circulars went out on 6 May and 6 Jun 2026.
  - TRAI, Telecom Commercial Communications Customer Preference (Second Amendment) Regulations, 2025 (12 Feb 2025; opened): https://trai.gov.in/sites/default/files/2025-02/Regulation_12022025.pdf · SMS headers end in -P, -S, -T or -G; promotional calls only from the 140 series, service and transactional calls from DoT's 1600 series; complaints within 7 days; complaints from 5+ recipients within 10 days trigger action against the sender. A draft third amendment (13 Mar 2026) closed for comments on 12 Apr 2026; outcome not found.
  - Gulf: Chambers, "Data Protection & Privacy 2026: UAE" (10 Mar 2026; opened): https://practiceguides.chambers.com/practice-guides/data-protection-privacy-2026/uae/trends-and-developments · the UAE PDPL's (Federal Decree-Law No. 45 of 2021) implementing regulations had not been issued. SDAIA, "Guide to the Saudi Personal Data Protection Law" (Dec 2023; opened) · in force 14 Sep 2023, enforceable from 14 Sep 2024; SDAIA had issued 48 violation decisions, with fines up to SAR 5 million (Latham & Watkins, 15 May 2026).
  - **Flags:** the gazette is dated 13 Nov 2025 and PIB says notified 14 Nov 2025; law firms put the milestones at 13 Nov 2026 (Rule 4) and 13 May 2027 (the main duties), so write "eighteen months, to May 2027" as B11 and B13 do. In January 2026 MeitY proposed cutting the period to twelve months, mainly for big tech and significant data fiduciaries; no source up to August 2026 shows it notified: re-check on the day. Some vendor sites claim Board members were appointed on 6 Jun 2026; LiveLaw (1 Aug 2026) contradicts them. Don't cite the UAE "Cabinet Decision No. 33 of 2024" some vendors mention (unverified). No MeitY FAQ was found.
- **Who ranks today:** India-specific compliance vendors and consultancies (miniOrange, dpdpa.com, Levo, Cybersigma, DPO India, Privacy Global); for "dpdp rules 2025", Wikipedia, security vendors and India Briefing, with PIB's backgrounder at 7 and 8. Generic 50-point lists; none is written for a sales team's CRM, WhatsApp and calls, and none adds TRAI's calling rules or the Gulf laws.
- **H2 outline:**
  1. What do the DPDP Act and Rules require, and by when? (timeline table)
  2. Which lead data is personal data? (forms, chats, recordings, ad audiences)
  3. What must a consent notice say, and in which language?
  4. How should a CRM handle access, correction and erasure requests?
  5. What about call recordings, WhatsApp chats and audience uploads to Meta and Google?
  6. What do TRAI's rules mean for calls and SMS to leads? (the 140 and 1600 series, header suffixes)
  7. What counts as reasonable security, what is a breach, and what are the penalties? (the 72-hour report)
  8. What changes when you sell to the UAE or Saudi Arabia?
  9. The checklist (table)
  10. Frequently asked questions
- **Why it does not compete:** B11 and B13 give DPDP one paragraph each; xale.in/blog/dpdp-act-for-education-consultancies is sector-specific and cross-domain. This is the cross-industry checklist for lead and CRM data. Not legal advice: it quotes the Act and Rules and says when to ask a lawyer.
- **Byline · category · refresh:** althameem-ali · crm-and-automation · guide (quarterly until the May 2027 deadline). No client facts.
- **Front matter:** `services: ["crm-development", "custom-software-development"]` · `industries: ["education", "real-estate"]` (indexable pages only; never `app-development` or a noindex industry)

### Cluster 2: AI, custom software and ERP

Hub: `/services/custom-software-development`. Lead posts: B11 (cost) and B14 (custom ERP vs Odoo or Zoho). Existing spokes: B13, A6.

#### C6 · `ai-agents-for-business` · Day 22

- **Title (46, renders with the suffix at 59):** AI Agents for Business: What to Automate First
- **Primary query:** "ai agents for business" · **Intent:** informational, decision guide
- **Secondary:** "ai agents for small business" · "ai automation for small business" · "ai agents for business automation" · "ai workflow automation for small business"
- **Demand:** "ai agents for business" suggests automation, operations and applications; "ai agents for small business" suggests owners and voice agents; "ai automation for small business" suggests services, tools and workflow automation; "ai automation kerala" suggests agency and company.
- **Money page:** `/services/custom-software-development`
- **Sibling links:** C1 (live: AI in sales) · C3 (live: AI on WhatsApp) · C7 (live: AI in operations) · C8 (live: how to build it)
- **First-party proof:** Xale's 26 automation actions, retried and logged in plain English (`case-studies.ts`), and, with the founder's OK, Xale AI drafting rules from plain words (xale.in/crm-automation, read 4 Oct 2026). ReelsBuddy's ERP as the rules-first example: a needs-attention queue and WhatsApp-ready summaries (`case-studies.ts`). Small automations on our own site: the page-aware WhatsApp first message and IndexNow on every release (SEO-V2). Original element: a what-to-automate-first matrix (how often, how clear the rule, what a mistake costs) and a 30-day pilot plan.
- **Sources to research:**
  - McKinsey, "The state of AI in 2026: On the road to ROI" (25 Aug 2026; not opened, the PDF timed out; figures from search snippets, verify in the PDF): https://www.mckinsey.com/~/media/mckinsey/business%20functions/quantumblack/our%20insights/the%20state%20of%20ai/the-state-of-ai-in-2026-on-the-road-to-roi.pdf · 1,719 respondents in 97 countries (4 May to 8 Jun 2026); 40% of firms with revenue over $1 billion are scaling agents (27% a year earlier), smaller firms flat at 22%; 32% passed on at least one software product because they can build it with agentic coding. Cite this edition, not 2025's.
  - Gartner, "Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by End of 2027" (25 Jun 2025; blocked, snippet only): https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027 · causes: cost, unclear value, weak risk controls; a poll of 3,400+ organisations. With it, "Gartner Predicts 40% of Enterprise Apps Will Feature Task-Specific AI Agents by 2026, Up from Less Than 5% in 2025" (26 Aug 2025; blocked): https://www.gartner.com/en/newsroom/press-releases/2025-08-26-gartner-predicts-40-percent-of-enterprise-apps-will-feature-task-specific-ai-agents-by-2026-up-from-less-than-5-percent-in-2025
  - Microsoft, "India's workforce goes AI-First as Frontier Firms lead the transformation: Microsoft Work Trend Index 2025" (20 Aug 2025; opened): https://news.microsoft.com/source/asia/2025/08/20/indias-workforce-goes-ai-first-as-frontier-firms-lead-the-transformation-microsoft-work-trend-index-2025/ · 93% of Indian leaders plan to use agents to extend capacity within 12 to 18 months; 59% already use agents to automate workstreams; no sample size on the page.
  - World Economic Forum with IndiaAI (MeitY), the Principal Scientific Adviser and BCG X, "Transforming Small Businesses: An AI Playbook for India's SMEs" (Aug 2025; opened): https://reports.weforum.org/docs/WEF_Transforming_Small_Businesses_2025.pdf · 60 million+ MSMEs, about 30% of GDP; AI pilots cut MSME costs by 20 to 30%; MSME EBITDA margins of 6 to 6.5%.
  - MeitY and IndiaAI, "India AI Governance Guidelines" (5 Nov 2025; opened): https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc2025115685601.pdf · "a separate law to regulate AI is not needed given the current assessment of risks"; industry should publish transparency reports and offer grievance redressal; for MSMEs, tax rebates on certified solutions, AI-linked loans through SIDBI and Mudra, subsidised GPUs. PIB's backgrounder (15 Feb 2026; opened): https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026215790801.pdf · 38,000+ GPUs onboarded.
  - Model Context Protocol, "Specification" (version 2026-07-28; opened): https://modelcontextprotocol.io/specification/latest · JSON-RPC 2.0; servers expose tools, resources and prompts. With "MCP joins the Agentic AI Foundation" (9 Dec 2025; opened): https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/ · donated to a Linux Foundation fund co-founded by Anthropic, Block and OpenAI; 97 million monthly SDK downloads and 10,000 active servers.
  - Agent tooling: OpenAI, "Deprecations" (entries to 1 Oct 2026; opened): https://developers.openai.com/api/docs/deprecations · Agent Builder deprecated on 3 Jun 2026 and shutting on 30 Nov 2026 (use the Agents SDK); the Assistants API shut on 26 Aug 2026 (use the Responses API). Anthropic, "Building agents with the Claude Agent SDK" (29 Sep 2025; opened): https://claude.com/blog/building-agents-with-the-claude-agent-sdk · the Claude Code SDK renamed; Python and TypeScript, with hooks, subagents, MCP and permissions.
  - NASSCOM, "The State of Responsible AI in India 2025" (survey Oct to Nov 2025; not opened, snippet only): https://nasscom.in/ai/responsible-ai/pdf/rai_survey_report_2026_compressed.pdf · 574 executives; 30% have mature responsible-AI practices (large firms 46%, SMEs 20%, startups 16%).
  - **Flags:** don't recommend OpenAI's Agent Builder (shutting down). MCP's current spec is 2026-07-28. The secondary query "ai automation for small business" was not searched (the session's search budget ran out).
- **Who ranks today:** global vendor explainers and listicles (HubSpot's blog, AWS, Aisera, Microsoft, eesel, siit); for "ai agents for small business", listicles of US tools (Kanerika, Vendasta, eesel, Activepieces, Warmly, Lindy). No Indian page and no agent shown actually running, which Xale AI and rupee running costs can answer.
- **H2 outline:**
  1. What is an AI agent, and how is it different from automation and a chatbot? (table)
  2. Which business tasks are ready for agents in 2026? (sales, support, operations, finance, HR)
  3. What should you automate first? (the matrix: rules before agents)
  4. Why do so many agent projects stall? (what the studies say)
  5. What does an agent need to work safely? (tools and APIs, permissions, logs, human approval, MCP)
  6. What does it cost to run? (link C8)
  7. What rules apply in India and the Gulf? (MeitY's guidelines, DPDP)
  8. A 30-day pilot plan
  9. Frequently asked questions
- **Why it does not compete:** C1 and C7 are function-specific and C8 is the build guide; this is the cross-functional decision guide that links down to each. No live post covers agents. "ai automation agency kerala" is a service query: §6 recommends a section on the software pillar for it, not a post.
- **Byline · category · refresh:** althameem-ali · crm-and-automation · guide. No client facts.
- **Front matter:** `services: ["custom-software-development", "crm-development"]` · `industries: []` (indexable pages only; never `app-development` or a noindex industry)

#### C7 · `ai-in-erp` · Day 15

- **Title (43, renders with the suffix at 56):** AI in ERP: Practical Uses for Growing Firms
- **Primary query:** "ai in erp" · **Intent:** informational
- **Secondary:** "ai in erp use cases" · "ai in erp examples" · "erp with ai integration" · "ai integration in tally prime" · "ai in erpnext"
- **Demand:** "ai in erp" suggests systems, implementation, erpnext, software, examples and use cases; "ai integration in" suggests tally prime; "erp with ai" suggests integration and agents.
- **Money page:** `/services/custom-software-development`
- **Sibling links:** B14 (live: choosing the ERP) · C23 (live: e-invoicing data) · C8 (Day 18: building AI features) · C6 (Day 22: agents across the business)
- **First-party proof:** ReelsBuddy's ERP (`case-studies.ts`): leads and sales CRM with quotations, a production board with one card per sold video (423 on the live board), accounts, HR and hiring (706 applications) and like-for-like reports, read 28 Sep 2026. The post maps where AI could help in each module (drafting quotations, flagging cards likely to miss a deadline, reading receipts) as a founder position, without claiming AI runs in that ERP today. Original element: a module-by-module table (what AI does, data needed, payback, risk).
- **Sources to research:**
  - Odoo, "Odoo 20 Release Notes" (Sept 2026; opened): https://www.odoo.com/odoo-20-release-notes · "Ask an AI agent to update records"; agents summoned by automated and scheduled actions; "Connect to your database via MCP"; "All AI features now need credits, which can be bought via IAP".
  - Odoo, "Odoo 19 Release Notes" (Sept 2025; opened): https://www.odoo.com/odoo-19-release-notes · AI agents that "learn from your documents and perform actions"; AI to fill fields; plain-language search.
  - Tally Solutions, "Docs by Ira: Tally's AI-Powered Invoice Processor That Keeps You in Control" (26 Jun 2026, updated 13 Jul 2026; opened): https://tallysolutions.com/tally/docs-by-ira-ai-invoice-processing/ · PDF, JPEG or ZIP invoices to draft vouchers; claims "up to 80% reduction in manual data entry effort"; "nothing gets posted automatically"; early access by serial number, no price. With TallyPrime 7.1 release notes (20 May 2026; opened): https://help.tallysolutions.com/release-notes-tallyprime-7-1/
  - Zoho, "AI Features in Zoho Books" (no date; opened): https://www.zoho.com/in/books/help/ai-features/ai-features.html · Ask Zia; a CoCreate agent that creates sales transactions from prompts; forecasts and anomaly detection; bank-statement categorisation; image-to-text fields.
  - Frappe Cloud Marketplace, "Frappe Assistant Core" (no date; opened): https://cloud.frappe.io/marketplace/apps/frappe_assistant_core · connects any LLM to ERPNext over MCP; published by Promantia under AGPL-3.0 and listed as paid. No AI built into ERPNext itself was found.
  - Microsoft, "Dynamics 365 Business Central pricing" (no date; opened): https://www.microsoft.com/en-us/dynamics-365/products/business-central/pricing · Essentials $80, Premium $110, Team Members $8 per user a month, yearly; "Microsoft Copilot included". With "Sales Order Agent overview" (21 Jul 2026; opened): https://learn.microsoft.com/en-us/dynamics365/business-central/sales-order-agent · agents billed in Copilot Credits and paused when credits run out; a person approves every outgoing email.
  - SAP Business One 10.0 FP 2608 (Aug 2026; partner blogs only): Ask AI in the Web Client, AI-written report queries, an MCP server. Quote SAP's own "What's New" on help.sap.com, not the partner blogs.
  - Gartner, "Gartner Survey Shows Finance AI Adoption Remains Steady in 2025" (18 Nov 2025; blocked, snippet only): https://www.gartner.com/en/newsroom/press-releases/2025-11-18-gartner-survey-shows-finance-ai-adoption-remains-steady-in-2025 · 59% of finance leaders use AI in finance (58% in 2024, 37% in 2023); 183 CFOs and senior finance leaders, May to June 2025.
  - **Flags:** Odoo 20 (Sept 2026) is now the current version and its AI features cost credits. Tally's first AI feature is 2026 and early access only; ignore reseller claims ("11 languages", "95% accuracy"). Not searched: "ai integration in tally prime", "ai in erpnext" (budget ran out).
- **Who ranks today:** NetSuite, Panorama Consulting, Priority Software and US patent PDFs; for "ai in erp use cases", AIMultiple, Panorama, Invoiced, Priority, NetSuite and a US accounting firm. Nothing covers Tally, Zoho, Odoo or ERPNext for Indian firms; a dated table of what each ships today, with ReelsBuddy's ERP as the custom route, is the opening.
- **H2 outline:**
  1. What does AI actually do inside an ERP in 2026? (assistants, agents, AI fields; link C6)
  2. What do Odoo, Zoho Books, Tally, ERPNext, Business Central and SAP Business One offer today? (dated table: Odoo 20's credits, Tally's early-access invoice reader)
  3. Which ERP tasks pay back first? (invoice and receipt capture, forecasting, collections, anomaly flags, plain-language reports)
  4. Module by module: where AI fits in a growing firm's ERP (ReelsBuddy's modules)
  5. How clean must your ERP data be?
  6. Should AI touch GST and e-invoicing? (keep tax logic in certified tools; link C23)
  7. Buy the AI features or build them? (link B14, C8)
  8. Frequently asked questions
- **Why it does not compete:** B14 chooses between custom and packaged ERPs and has no AI section; C6 covers agents across functions. Nobody owns "ai in erp".
- **Byline · category · refresh:** althameem-ali · crm-and-automation · guide. No client facts.
- **Front matter:** `services: ["custom-software-development"]` · `industries: ["retail-ecommerce", "fmcg-food-brands"]` (indexable pages only; never `app-development` or a noindex industry)

#### C8 · `llm-integration-guide` · Day 18

- **Title (51):** LLM Integration: How to Add AI to Business Software
- **Primary query:** "llm integration" · **Intent:** how-to for buyers and their developers
- **Secondary:** "llm integration patterns" · "ai integration in business" · "rag for business data" · "ai api cost comparison"
- **Demand:** "llm integration" suggests meaning, patterns, examples and framework; "ai integration in" suggests business, hr, finance and website; "rag for business" suggests business data and small business; "ai api cost" suggests comparison and calculator.
- **Money page:** `/services/custom-software-development`
- **Sibling links:** C1 (live) · C7 (live) · C5 (live: data leaving India) · B11 (live: running costs)
- **First-party proof:** Xale AI answering from a team's own CRM data in Malayalam or English (`case-studies.ts`) is the worked example of the pattern; describe what it does, never invent its internals (none are documented). With the founder's OK, xale.in/ai-crm's note on whose data each answer covers (permission-scoped answers). Original element: a cost model (tokens per task × monthly volume × list price, dated) and a diagram of three patterns: a prompt, retrieval over your data, and tools.
- **Sources to research:**
  - OpenAI, "Pricing" (no date; opened 4 Oct 2026): https://developers.openai.com/api/docs/pricing · per million tokens, input / output: gpt-6.1-sol $2 / $10, gpt-6-luna $0.10 / $0.50, gpt-6-astra $10 / $50, gpt-5.4-mini $0.75 / $4.50; Batch 50% off; regional (data residency) processing 10% extra for models released from 5 Mar 2026.
  - Anthropic, "Pricing" (no date; opened 4 Oct 2026): https://claude.com/pricing · per million tokens, input / output: Fable 5.1 $10 / $50, Opus 5.5 $4 / $20, Sonnet 5.5 $2 / $10, Haiku 4.5 $1 / $5; Batch 50% off; US-only inference 1.1 times.
  - Google, "Gemini Developer API pricing" (last updated 1 Oct 2026; opened): https://ai.google.dev/gemini-api/docs/pricing · Gemini 3.8 Flash $0.75 / $3.75 until 31 Dec 2026, then $1.50 / $7.50; Gemini 3.5 Flash-Lite $0.30 / $2.50; free-tier content "used to improve our products", paid-tier content not.
  - Sarvam AI, "Pricing" and "Models" (no date; opened): https://docs.sarvam.ai/api-reference-docs/pricing · https://docs.sarvam.ai/api/getting-started/models · Sarvam 105B at ₹29.28 input and ₹73.2 output per million tokens; speech-to-text ₹30 an hour; Bulbul v3 text-to-speech ₹30 per 10,000 characters; Malayalam (ml-IN) supported across them.
  - Processing in India: AWS, "Amazon Bedrock expands Claude model availability to in-country inferencing in India" (29 Sep 2026; opened): https://aws.amazon.com/blogs/machine-learning/amazon-bedrock-expands-claude-model-availability-to-india-cross-region-inference/ · requests route only between Mumbai and Hyderabad (ap-south-1, ap-south-2). Microsoft Learn, "Region availability for Foundry Models sold by Azure" (3 Sep 2026; opened): https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability · only gpt-4.1-mini, gpt-4o (2024-11-20), embeddings and whisper are processed inside South India; newer models only as "Data Zone" (any Asia Pacific country). Google: which Gemini models run in India was not confirmed (the page returned navigation only; Vertex AI was renamed Gemini Enterprise Agent Platform on 22 Apr 2026, per snippets).
  - OWASP, "OWASP Top 10 for LLM Applications 2025" (12 Mar 2025; opened): https://genai.owasp.org/llm-top-10/ · LLM01 prompt injection, LLM02 sensitive information disclosure, LLM06 excessive agency, LLM07 system prompt leakage, LLM10 unbounded consumption; a separate agentic top 10 came out on 9 Dec 2025.
  - NIST, "AI Risk Management Framework: Generative Artificial Intelligence Profile" (NIST AI 600-1; 26 Jul 2024, page updated 8 Apr 2026; opened): https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence · risks include confabulation, data privacy and information security (re-count the list in the PDF before quoting a number).
  - DPDP: Act section 16 (read from a mirror; quote the official text) lets the Centre restrict transfers to notified countries, a blocklist; Rules 2025 (G.S.R. 846(E), 13 Nov 2025) Rule 15 allows transfers abroad subject to requirements the Centre sets, and Rule 13(4) lets it keep specified data of significant data fiduciaries in India.
  - **Flags:** every model named is a 2026 generation, so re-read the prices on the writing day. In-country processing costs about 10% more at OpenAI and Anthropic. Gemini Flash prices double on 1 Jan 2027. Claude processing inside India on Bedrock is new (29 Sep 2026). The Assistants API shut on 26 Aug 2026, so build guidance names the Responses API. Not searched: "ai integration in business".
- **Who ranks today:** vendor blogs and user posts (Quiq, Medium, dev.to, HackMD, HatchWorks, Revelo); for "llm integration patterns", Latitude, dev.to, AWS's blog, two 2026 arXiv papers and Medium. Generic, with nothing on India data residency, DPDP, rupee costs or Malayalam.
- **H2 outline:**
  1. What does LLM integration mean for a business system?
  2. Which pattern fits: a prompt, retrieval over your own data, or tools and agents?
  3. Which model: OpenAI, Claude, Gemini or Sarvam? (dated prices; Malayalam support)
  4. Where is the data processed, and what does Indian law expect? (in-India options; DPDP transfers; MeitY's guidelines; link C5)
  5. What does it cost to run? (worked examples)
  6. How do you keep answers accurate and inside each user's permissions?
  7. What are the security risks? (OWASP Top 10 for LLM applications)
  8. A build checklist
  9. Frequently asked questions
- **Why it does not compete:** C6 decides what to automate and C1 covers CRM uses; this is the build guide. B11 lists AI services under running costs in one line.
- **Byline · category · refresh:** althameem-ali · crm-and-automation · guide (prices quarterly). No client facts.
- **Front matter:** `services: ["custom-software-development", "crm-development"]` · `industries: []` (indexable pages only; never `app-development` or a noindex industry)

#### C9 · `low-code-vs-custom-software` · Day 9

- **Title (52):** Low-Code vs Custom Software: Which Should You Build?
- **Primary query:** "low code vs custom development" · **Intent:** comparison
- **Secondary:** "low-code vs custom app development" · "no code vs custom development" · "low code vs no code vs pro code" · "low code vs traditional development" · "zoho creator vs powerapps"
- **Demand:** "low code vs custom" suggests custom development, custom app development and custom code; "low code vs" suggests no code, pro code and traditional development; "zoho creator vs" suggests powerapps.
- **Money page:** `/services/custom-software-development`
- **Sibling links:** B11 (live: custom cost) · B14 (live: packaged ERP vs custom) · A6 (live: Zoho vs custom CRM) · C11 (live: choosing a builder)
- **First-party proof:** ReelsBuddy's ERP (five modules in one installable, phone-first web app) and the branch accounts dashboard (`/work/accounts-crm-dashboard`) as custom builds; founder position on when low-code is the right call. Original element: a rupee price table for Zoho Creator, Power Apps and AppSheet (dated) and a three-year comparison against B11's lean-team ranges.
- **Sources to research:**
  - Microsoft, "Power Apps pricing" (India; no date; opened): https://www.microsoft.com/en-in/power-platform/products/power-apps/pricing · Premium ₹1,665 per user a month, yearly, plus GST; ₹1,000 with a 2,000-seat minimum; Developer Plan free; extra Dataverse storage ₹3,330 per GB a month.
  - Zoho, "Zoho Creator pricing" (no date; opened from a US fetch, prices didn't load): https://www.zoho.com/creator/pricing.html · Free and Standard (one app), Professional and Enterprise (unlimited apps) and Flex; "Yearly - Save more than 30%". Open it from India for rupee prices.
  - Google, "AppSheet pricing" (no date; opened): https://about.appsheet.com/pricing/ · Starter $5, Core $10, Enterprise Plus $20 per user a month; Core "Included in most paid Google Workspace plans"; free for up to 10 test users. Check which Workspace India plans include it (https://workspace.google.com/intl/en_in/pricing.html; Starter ₹270 per user a month).
  - Bubble, "Pricing" and "FAQ" (no date; opened): https://bubble.io/pricing · https://bubble.io/faq · Starter $59, Growth $209, Team $549 a month, yearly; no code export, only "a raw export of your application logic as a JSON file"; data exports as CSV or through the API.
  - Glide, "Pricing" (no date; opened): https://www.glideapps.com/pricing · Basic $25, Plus $50, Pro $125 a month; usage billed in credits.
  - Forrester, "The Low-Code Market Could Approach $50 Billion By 2028" (29 Jan 2024; opened): https://www.forrester.com/blogs/the-low-code-market-could-approach-50-billion-by-2028/ · $13.2 billion in 2023; about $30 billion by 2028 (21% a year), $50 billion if AI speeds it up; "87% of enterprise developers use low-code" for some work.
  - McKinsey, "The state of AI in 2026" (25 Aug 2026; snippet only, see C6) · 32% passed on at least one software product because they can build it with agentic coding: the build-or-buy context.
  - **Flags:** the much-quoted Gartner line "70% of new apps will use low-code by 2025" is from 2021 and its date has passed: don't use it. The Forrester forecast is 2.5 years old; say so. Not searched: "zoho creator vs powerapps".
- **Who ranks today:** Medium, dev.to and agency blogs (Fullstack, CIS, Dynamologic, SculptSoft); for "low code vs no code vs pro code", Hyland, Kissflow, FPT Software, IoT Now (2023), Decipher Zone and a staffing blog. Indian agencies rank with thin posts and no rupee per-seat maths, which a five-year rupee table and ReelsBuddy's ERP can beat.
- **H2 outline:**
  1. What are low-code, no-code and custom ("pro-code") development?
  2. What do Power Apps, Zoho Creator and AppSheet cost in India, and Bubble or Glide? (dated)
  3. How do three-year costs compare? (table)
  4. When is low-code the right call?
  5. When does custom software win? (scale, user experience, integrations, ownership)
  6. What about lock-in and getting your data out?
  7. Can you start on low-code and move to custom later?
  8. Frequently asked questions
- **Why it does not compete:** B14 and A6 each have a "middle path" H2 about packaged products with custom edges; neither covers low-code platforms. No page owns the comparison.
- **Byline · category · refresh:** althameem-ali · crm-and-automation · comparison (prices every 6 months). No client facts.
- **Front matter:** `services: ["custom-software-development"]` · `industries: []` (indexable pages only; never `app-development` or a noindex industry)

#### C10 · `pwa-vs-native-app` · Day 20

- **Title (49):** PWA vs Native App in 2026: What Should You Build?
- **Primary query:** "pwa vs native app" · **Intent:** comparison
- **Secondary:** "pwa vs native app 2026" · "pwa vs native app pros and cons" · "progressive web app vs mobile app" · "pwa vs native android app"
- **Demand:** "pwa vs native" suggests native app, hybrid, pros and cons, performance, 2025 and 2026; "progressive web app vs" suggests native, mobile app and react native.
- **Money page:** `/services/custom-software-development`, with `/services/ui-ux-design`. Never `/services/app-development`, which is noindex until its gate.
- **Sibling links:** B11 (live: platforms as a cost driver) · C9 (live) · C11 (live) · B13 (live: why Xale's mobile app matters)
- **First-party proof:** our own two answers: ReelsBuddy's ERP runs as an installable, phone-first web app, while Xale has a native Android counsellor app because it syncs each counsellor's own call log and recordings to the right lead (`case-studies.ts`), something a web app cannot read. Original element: a feature-by-feature decision table with India's Android share and the store fees.
- **Sources to research:**
  - MDN, "Making PWAs installable" (last modified 7 Sep 2026; opened): https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable · Chromium browsers need a name, 192 and 512 px icons, `start_url` and `display`, over HTTPS; a service worker is "not a requirement"; on iOS 16.4+ apps install from the Share menu in Safari, Chrome, Edge, Firefox and Orion.
  - WebKit, "Web Push for Web Apps on iOS and iPadOS" (16 Feb 2023; opened): https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/ · from iOS 16.4, push works only for web apps added to the Home Screen; the Badging API too.
  - Google Play Console Help, "Use of SMS or Call Log permission groups" (no date; opened): https://support.google.com/googleplay/android-developer/answer/10208820 · READ_CALL_LOG only for the default phone app or listed exceptions, one of which is "business & enterprise customer relationship management (CRM)" (READ_CALL_LOG and PROCESS_OUTGOING_CALLS only), declared in Play Console. This is why Xale's call sync needs a native Android app.
  - StatCounter, "Mobile Operating System Market Share India" (Sept 2026; opened): https://gs.statcounter.com/os-market-share/mobile/india · Android 93.89%, iOS 6.05%.
  - Android Developers, "Overview of Trusted Web Activities" (updated 26 Feb 2026; opened): https://developer.android.com/develop/ui/views/layout/webapps/trusted-web-activities · a PWA listed on Google Play, verified with Digital Asset Links; the site must meet installability criteria.
  - Store fees: Apple Developer, "Fee waivers" (no date; opened): https://developer.apple.com/help/account/membership/fee-waivers · "99 USD" a year; Google Play Console Help (no date; opened): https://support.google.com/googleplay/android-developer/answer/6112435 · "US$25 one-time registration fee"; personal accounts created after 13 Nov 2023 must pass testing requirements before publishing.
  - **Flags:** Apple's 2024 reversal on EU Home Screen web apps under the DMA was not re-checked (Apple's current DMA page no longer carries it): leave it out or verify it. Not searched: "progressive web app vs mobile app".
- **Who ranks today:** Medium and vendor blogs (Softr, MobiLoud, Adjust, NewStore, MagicBell); for "pwa vs native app 2026", Bubble, agencies and appbrew (Bengaluru). None mentions India's Android share or Google Play's call-log rule, and none shows both routes in production as ReelsBuddy and Xale do.
- **H2 outline:**
  1. What is a PWA, and what can it do in 2026?
  2. What can only a native app do? (call logs under Google Play's CRM exception, background work, Bluetooth)
  3. Two of our builds, two answers: ReelsBuddy's ERP and Xale's Android app
  4. How do cost, time and upkeep compare?
  5. What about iPhones? (web push on home-screen apps, the App Store)
  6. What does Android-first India mean for the choice?
  7. Can you start with a PWA and add a store app later?
  8. Frequently asked questions
- **Why it does not compete:** the app-development page answers this in one FAQ but is noindex; B11 has one row on platforms. Nobody indexable owns the comparison.
- **Byline · category · refresh:** althameem-ali · websites-and-ecommerce · year in title (by 15 Jan 2027). No client facts.
- **Front matter:** `services: ["custom-software-development", "ui-ux-design"]` · `industries: []` (indexable pages only; never `app-development` or a noindex industry)

#### C11 · `how-to-choose-software-development-company` · Day 6

- **Title (54):** How to Choose a Software Development Company in Kerala
- **Primary query:** "how to choose a software development company" (Kerala) · **Intent:** how-to-choose, commercial investigation
- **Secondary:** "how to choose a software development company in india" · "how to choose a custom software development company" · "software development contract template" · "questions to ask a software developer"
- **Demand:** "how to choose a software development company" suggests "in india", "a custom software development company" and "the right software development company"; "software development contract" suggests template and agreement. The singular commercial query ("custom software development company kerala") belongs to the pillar; this post only links to it.
- **Money page:** `/services/custom-software-development`; `/services/crm-development` in the section on CRMs
- **Sibling links:** B11 (live: comparable quotes) · B13 (live: what software in production looks like) · C9 (Day 9: the low-code alternative) · C10 (Day 20: the platform choice)
- **First-party proof:** our stated terms: source code, cloud accounts and data in the client's name, and two-week sprints that end in a version you can log in to (`services.ts`). Software we run in production: Xale (1,000+ users and 5 lakh+ leads, Xale's own figures, October 2026), ReelsBuddy's ERP (5,408 leads and 706 applications, read 28 Sep 2026) and the ZAJEL customs portal, live (case studies). Original element: 15 questions to ask a software company, and a contract-clause table (IP assignment, data processing, source code and accounts, exit).
- **Sources to research:**
  - The Copyright Act, 1957, sections 17 to 19 (India Code blocked the session; check the official text): https://www.indiacode.nic.in/handle/123456789/1367 · to verify: the author is the first owner, and the employer only for work under a "contract of service", so an outside firm's code stays with it unless assigned; an assignment must be in writing and signed; with no period stated it defaults to five years, with no territory stated to India.
  - The DPDP Act, 2023, section 8 (read from a mirror; quote the official text) · the data fiduciary stays responsible "irrespective of any agreement to the contrary", including for its processors; a processor may be engaged "only under a valid contract". DPDP Rules 2025 (G.S.R. 846(E), 13 Nov 2025) Rule 6: the processor contract must provide reasonable security safeguards, and logs are kept for a year.
  - Clutch, "Software Development Company Pricing Guide 2026" (updated 21 Sep 2026; opened): https://clutch.co/developers/pricing · India's average $25 to $49 an hour; typical reviewed projects $10,000 to $49,000. Clutch India directory (4 Oct 2026; opened): https://clutch.co/in/developers · 8,428 companies.
  - ISO/IEC 27001:2022 (iso.org blocked the session) · certificates to the 2013 version lapsed at the 31 Oct 2025 transition deadline (IAF MD 26, not opened); the IAF stopped operating on 1 Jan 2026 and its documents moved to Global ACI (https://iaf.nu/en/iaf-documents/, opened).
  - Standish Group (opened): https://www.standishgroup.com/ · the latest listed report is "CHAOS Report: Beyond Infinity" (2020), paywalled; the common "31% succeed" line is six years old: don't present it as current.
  - **Flags:** no official source on source-code escrow in India was found; treat escrow as a contract clause. GoodFirms' 2026 survey (quoted in B11 from its press release) blocked the session. Not searched: "software development contract checklist india".
- **Who ranks today:** Capterra and agencies in Poland, the US, Ukraine and the UK; for "questions to ask a software development company", vendor and agency blogs, a LinkedIn post and Toptal. No Indian or GCC page, and none covers Indian law on who owns commissioned code or DPDP processor contracts.
- **H2 outline:**
  1. What should "best software company in Kerala" mean? (proof, not adjectives)
  2. What should you decide before talking to vendors? (link B11's brief)
  3. 15 questions to ask a software development company
  4. How do you check what a vendor tells you? (live products, references, code ownership, ISO/IEC 27001:2022 where it matters, Clutch reviews)
  5. What are the red flags?
  6. What must the contract say? (IP assignment under the Copyright Act, data processing under DPDP, accounts, exit)
  7. Fixed price or time and materials?
  8. Frequently asked questions
- **Why it does not compete:** A12 is the same intent for marketing agencies; B11's last H2 is about getting comparable quotes. This post evaluates software vendors (proof in production, IP, ownership, contracts). It names no other company, so it is not a buying guide (§7).
- **Byline · category · refresh:** althameem-ali · playbooks · guide. No client facts (Xale and ReelsBuddy are ours; ZAJEL as already published).
- **Front matter:** `services: ["custom-software-development", "crm-development"]` · `industries: []` (indexable pages only; never `app-development` or a noindex industry)

### Cluster 3: Kerala growth marketing and AI search

Hub: `/digital-marketing-agency-kerala`, with `/services/performance-marketing` and `/services/seo`. Lead posts: A12 (refreshed in wave 1), A1 (cost), B5 (the Kerala list); A11 leads the search posts. Existing spokes: A7, A8, A9, A10, A11.

#### C12 · `digital-marketing-small-business-kerala` · Day 14

- **Title (55):** Digital Marketing for Small Businesses in Kerala (2026)
- **Primary query:** "digital marketing for small business" (Kerala) · **Intent:** informational, a plan
- **Secondary:** "digital marketing for small businesses in india" · "digital marketing strategy for small business" · "online marketing in kerala" · "digital marketing for small business owners"
- **Demand:** "digital marketing for small business" suggests owners, pdf and "in india"; "digital marketing strategy for" suggests small business and startups; "digital marketing in kerala" suggests online marketing in kerala (the rest is courses, jobs and agencies, which we skip or which money pages own).
- **Money page:** `/digital-marketing-agency-kerala`
- **Sibling links:** A1 `digital-marketing-cost-kerala` (live: budgets) · A10 `local-seo-calicut-google-map-pack` (live: the Business Profile first) · A12 (live: when to hire help) · C14 (live: turning clicks into chats)
- **First-party proof:** the Kerala page's working rules (Malayalam, English and Manglish; rupee budgets and WhatsApp endings; the Onam-to-Karkidakam calendar; `locations.ts`); our own lead set-up (the page-aware WhatsApp hand-off and GA4 key events); the sectors our case studies cover (education, real estate, construction, hotels, FMCG). Original element: a 90-day plan by business type (shop, clinic, institute, builder, café, D2C brand) with what to do yourself and what to hire.
- **Sources to research:**
  - TRAI, "The Indian Telecom Services Performance Indicators, January to March 2026" (released 22 Jun 2026; opened as a PDF): https://trai.gov.in/sites/default/files/2026-06/QPIR_22062026.pdf · Kerala service area: 44.62 million phone subscribers, teledensity 122.96% (India 93.26%); 35.62 million internet subscribers, 98.18 per 100 people (India 76.59); India: 1,092.79 million internet subscribers using 26.70 GB per wireless data user a month.
  - Kerala State Planning Board, "Economic Review 2025, Volume 1" (January 2026; opened): https://www.niyamasabha.org/codes/15kla/Session_16/economic%20review/ER%20%202025%20Volume1%20Eng.pdf · tech startups grew from 4,681 to 6,227 in 2024-25; the Year of Enterprises 3.0 campaign started 1,17,442 MSMEs worth ₹7,798.55 crore with 2,48,810 jobs (to 20 Nov 2025); Kozhikode added 9,403 MSME units in 2024-25.
  - Ministry of MSME, "State Wise Udyam Registration" (live dashboard, no as-on date; read 4 Oct 2026): https://dashboard.msme.gov.in/Udyam_Statewise.aspx · Kerala: 12,58,503 Udyam-registered MSMEs plus 10,68,037 informal units on Udyam Assist, 23,26,540 in all; India 9,77,16,760. Quote with the date read.
  - Google India, "Supercharging Search for India: New Languages in AI Mode & Search Live debuts" (8 Oct 2025; opened): https://blog.google/intl/en-in/products/supercharging-search-for-india-new-languages-in-ai-mode-search-live-debuts/ · AI Mode works in Malayalam and six other Indian languages.
  - IAMAI and Kantar, "Internet in India 2025" (released 29 Jan 2026; news coverage only, not opened) · 958 million active internet users, up 8%; 57% rural; 44% have used AI features. Find the report itself before quoting.
  - GIFT with IIMAD, "Kerala Migration Survey 2023" (the copy dated 17 Jul 2024; opened): https://www.gift.res.in/wp-content/uploads/2024/07/GIFT-IIMAD-Report-to-CM.pdf · 2.2 million emigrants; 80.5% in the GCC (89.2% in 2018); remittances ₹2,16,893 crore. Cite this copy: IIMAD's own PDF is stamped "Draft Report not to be quoted".
  - Google, "Guidelines for representing your business on Google" (undated; opened): https://support.google.com/business/answer/3038177 · no taglines or service keywords in the business name; virtual offices are ineligible.
  - **Flags:** TRAI's table shows Kerala's internet subscribers falling from 38.01 to 35.62 million quarter on quarter: quote the level, not a growth rate. Don't repeat A1's cost tables; link them.
- **Who ranks today:** US software vendors and a US business association (Leadpages, Salesforce, Xero, the US Chamber, Webnode) with no India data; for "online marketing in kerala", a Kerala directory and thin Kerala agency pages (srv infotech, GL Infotech, Netstager, Blusteak, Codecl). A data-led Kerala plan beats both.
- **H2 outline:**
  1. Where should a small Kerala business start in 2026? (Business Profile, WhatsApp, one channel; Kerala's connectivity and MSME numbers)
  2. Which channels fit which Kerala businesses? (table)
  3. How much should you spend in the first 90 days? (link A1; no new price bands)
  4. What should you post, and in which language?
  5. How do you turn clicks into WhatsApp chats and calls? (link C14)
  6. What do AI answers and Google's AI Mode in Malayalam change?
  7. What should you check every week?
  8. When is it time to hire help? (link A12)
  9. Frequently asked questions
- **Why it does not compete:** A1 owns cost and A12 owns choosing an agency; the Kerala page owns "digital marketing agency kerala". This is the do-it-yourself plan, and it repeats no cost table (it links A1).
- **Byline · category · refresh:** althameem-ali · playbooks · year in title (by 15 Jan 2027). No client facts.
- **Front matter:** `services: ["social-media-marketing", "performance-marketing", "seo"]` · `industries: []` (indexable pages only; never `app-development` or a noindex industry)

#### C13 · `meta-ads-updates` · Day 8

- **Title (51):** Meta Ads in 2026: What Changed and What Still Works
- **Primary query:** "meta ads 2026 updates" · **Intent:** informational, a dated guide
- **Secondary:** "meta ads 2026 guide" · "boost post vs ads manager" · "meta andromeda" · "advantage+ leads campaigns" · "how to run meta ads for small business"
- **Demand:** "meta ads 2026" suggests updates, guide, playbook and tutorial; "boost post vs" suggests ads manager, meta ads, campaign and "ad on instagram"; "advantage+ campaigns" suggests leads, sales and shopping campaigns.
- **Money page:** `/services/performance-marketing`
- **Sibling links:** A8 `meta-ads-vs-google-ads-kerala` (live: platform choice) · A7 (live: click-to-WhatsApp) · C14 (Day 11: the page after the click) · C4 (Day 13: lead quality signals)
- **First-party proof:** ReelsBuddy, our own brand: 3,000+ videos so far (reported by our team) and 389 sold 1 to 28 Sep 2026 (its ERP's count), the creative volume Meta's current system rewards; the Skymark Education case study's "60+ video creatives a month" and "over ₹15 lakh of Meta ad spend" with their label ("reported by our team"); VONA School of Design's 45-day Meta sprint as its case study labels it. Original element: a dated what-changed-and-what-to-do table.
- **Sources to research:**
  - Engineering at Meta, "Meta Andromeda: Supercharging Advantage+ automation with the next-gen personalized ads retrieval engine" (2 Dec 2024; opened): https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/ · narrows tens of millions of candidate ads to a few thousand; +6% recall and +8% ads quality on selected segments.
  - Meta for Developers, "Removal of detailed targeting exclusions" (21 Jan 2025; opened): https://developers.facebook.com/blog/post/2025/01/21/removal-of-detailed-targeting-exclusions/ · median cost per conversion 22.6% lower without exclusions; applies to all API versions from 21 Apr 2025.
  - Meta, "Simplifying Ad Measurement for a Social-First World" (3 Mar 2026; opened): https://www.facebook.com/business/news/click-attribution · click-through now counts link clicks only, with likes, saves and shares moved to "engage-through"; the video engaged-view threshold drops from 10 to 5 seconds. With PPC Land (18 Oct 2025; secondary): the 7-day and 28-day view windows left the Ads Insights API on 12 Jan 2026.
  - Meta Newsroom, "Helping You Find More Channels and Businesses on WhatsApp" (16 Jun 2025; opened): https://about.fb.com/news/2025/06/helping-you-find-more-channels-businesses-on-whatsapp/ · ads in Status in the Updates tab, used by 1.5 billion people a day; personal chats are not used for targeting.
  - TechCrunch, "Threads rolls out ads to all users worldwide" (21 Jan 2026; opened): https://techcrunch.com/2026/01/21/threads-rolls-out-ads-to-all-users-worldwide · Threads ads for all users from 26 Jan 2026; 400 million+ monthly users.
  - Meta, Q2 2026 earnings call transcript (29 Jul 2026; opened as a PDF): https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/META-Q2-2026-Earnings-Call-Transcript.pdf · Advantage+ above a $75 billion run-rate; 9 million+ small businesses use at least one AI creative tool; WhatsApp Status ads "on track toward our global rollout"; an Indian example, Underneat, +13% incremental purchases with Advantage+. With Meta Newsroom, "2026: AI Drives Performance" (28 Jan 2026; opened): https://about.fb.com/news/2026/01/2026-ai-drives-performance/ · AI video generation tools at a $10 billion run-rate in Q4 2025.
  - Meta Business Help Center, "The difference between boosted posts and Meta ads" (opened, only the title rendered): https://www.facebook.com/business/help/317083072148603 · open in a browser for the boost H2.
  - **Flags:** the 2026 attribution changes lower reported conversions, so warn readers before they compare with 2025 numbers. Meta's own post on the Cannes 2025 generative AI tools was not found.
- **Who ranks today:** vendor changelogs (AdManage, SocialBee, AdsUploader, Vizup, Hawky) and one US agency; for "meta andromeda", vendor explainers plus Meta's engineering post. Nothing on India or the GCC; a dated changelog linked to Meta's own pages, with WhatsApp angles, is the opening.
- **H2 outline:**
  1. What changed in Meta ads between 2025 and 2026? (dated table)
  2. Why does creative volume matter more now?
  3. Advantage+ or manual campaigns: what should a Kerala advertiser run?
  4. Boost post or Ads Manager: when is a boost enough? (the old §C slug `boost-post-vs-ads-manager`, folded in)
  5. What happened to targeting exclusions and attribution? (exclusions gone in 2025; link-click attribution from March 2026: compare with 2025 numbers carefully)
  6. Where do WhatsApp Status and Threads ads fit?
  7. How should lead advertisers adapt? (lead quality; link C4)
  8. Frequently asked questions
- **Why it does not compete:** A8 decides between Meta and Google, A7 covers click-to-WhatsApp, A9 covers cost per lead; this post covers what changed inside Meta and what to do now. B10 (Google Ads cost) is untouched.
- **Byline · category · refresh:** althameem-ali · performance-marketing · year in title (by 15 Jan 2027). **Consent:** Skymark and VONA facts as labelled on their case studies; add a register row for this post.
- **Front matter:** `services: ["performance-marketing", "social-media-marketing"]` · `industries: ["retail-ecommerce", "education"]` (indexable pages only; never `app-development` or a noindex industry)

#### C14 · `landing-page-checklist` · Day 11

- **Title (49):** Landing Page Checklist: Turn Ad Clicks Into Leads
- **Primary query:** "landing page optimization checklist" · **Intent:** checklist, how-to
- **Secondary:** "landing page for lead generation" · "landing page for real estate" · "landing page conversion checklist" · "landing page audit checklist"
- **Demand:** "landing page checklist" suggests optimization, seo, audit and conversion checklists; "landing page for" suggests lead generation, real estate and business.
- **Money page:** `/services/performance-marketing` (landing page CRO); `/services/web-development` in the speed section
- **Sibling links:** C13 (live) · A7 (live: when to skip the page and open WhatsApp) · A2 `website-development-cost-kerala` (live) · C4 (Day 13: storing click IDs)
- **First-party proof:** the DiYES International case study: the 2026–27 admissions landing page we built, with three headlines matched to the ad source (checked; children's faces blurred); our own site: the WhatsApp hand-off that names the page, a contact form that never fakes "sent" (SEO-V2 §2), and the 2.5-second LCP target on money pages (`services.ts`). Original element: a 25-point checklist with Kerala specifics (K-RERA number, Malayalam, Gulf-hours replies).
- **Sources to research:**
  - Google Ads Help, "About Quality Score for Search campaigns" (undated; opened): https://support.google.com/google-ads/answer/6167118 · three components scored 1 to 10 against other advertisers over 90 days; "Quality Score is not an input in the ad auction".
  - Google Ads policy, "Destination requirements" (undated; opened): https://support.google.com/adspolicy/answer/6368661 · pages must work and be crawlable; the display URL's domain must match the final URL's.
  - web.dev, "Web Vitals" (updated 31 Oct 2024; opened): https://web.dev/articles/vitals · LCP 2.5 s, INP 200 ms, CLS 0.1, at the 75th percentile.
  - Unbounce, "Conversion Benchmark Report" (2024 edition; opened): https://unbounce.com/conversion-benchmark-report/ · 41,000+ landing pages; median conversion rate 6.6%; 83% of visits on mobile, desktop converting 8% better.
  - Deloitte for Google, "Milliseconds Make Millions" (13 Mar 2020; opened as a PDF): https://www.thinkwithgoogle.com/_qs/documents/9757/Milliseconds_Make_Millions_report_hQYAbZJ.pdf · 0.1 s faster on mobile lifted retail conversions 8.4% and travel 10.1%. Say it is a 2020 study.
  - PIB, CCPA "Guidelines for Prevention and Regulation of Dark Patterns, 2023" (guidelines 30 Nov 2023, posted 8 Dec 2023; opened): https://pib.gov.in/PressReleasePage.aspx?PRID=1983994 · 13 dark patterns, including false urgency, drip pricing and basket sneaking. Enforcement since: nine platforms penalised in 2026, Zepto ₹7 lakh (Channel IAM, 6 Aug 2026, secondary; confirm on the CCPA's site).
  - WhatsApp Help, "How to use click to chat" (opened, truncated): https://faq.whatsapp.com/5913398998672934 · `wa.me/<number>` in full international format, without a plus sign, zeros or dashes; `?text=` pre-fills the message.
  - HTTP Archive, "Web Almanac 2025: Performance" (15 Jan 2026, updated 5 May 2026; opened): https://almanac.httparchive.org/en/2025/performance · 48% of mobile sites pass Core Web Vitals; the median mobile page weighs 2.6 MB.
  - **Flags:** no newer Unbounce report was verified; the "2026" figures on blogs are unverified.
- **Who ranks today:** vendor and agency checklists (Contentsquare, Dynamic Yield, KlientBoost, Tenet); for "landing page for lead generation", tool vendors (Leadfeeder, Leadpages, GetResponse, Adobe Express). None covers India's dark-pattern rules, WhatsApp as the call to action or Kerala's sector rules.
- **H2 outline:**
  1. What makes a landing page convert for lead ads?
  2. Does the page say what the ad said? (message match; DiYES)
  3. How fast is fast enough on an Indian phone? (Core Web Vitals)
  4. Form, WhatsApp or a call button?
  5. What proof belongs above the fold?
  6. What must property, education and clinic pages show? (K-RERA, coaching-ad rules, medical rules)
  7. Which dark patterns must you avoid? (the CCPA's 2023 guidelines, now enforced with penalties)
  8. The checklist
  9. Frequently asked questions
- **Why it does not compete:** the performance pillar lists "Landing page CRO" as a deliverable (commercial), A2 prices websites and B1 compares platforms; no post covers landing pages.
- **Byline · category · refresh:** althameem-ali · performance-marketing · guide. **Consent:** DiYES facts as on its case study; add a register row.
- **Front matter:** `services: ["performance-marketing", "web-development"]` · `industries: ["education", "real-estate"]` (indexable pages only; never `app-development` or a noindex industry)

#### C15 · `track-ai-traffic-ga4` · Day 25

- **Title (42, renders with the suffix at 55):** How to Track ChatGPT and AI Traffic in GA4
- **Primary query:** "track ai traffic in ga4" · **Intent:** how-to
- **Secondary:** "chatgpt traffic in ga4" · "ai assistant traffic in ga4" · "how to see ai referral traffic in ga4" · "how to track ai overview traffic in ga4"
- **Demand:** "ai traffic in ga4" suggests track, ai assistant traffic, referral traffic and "ai overview traffic"; "chatgpt traffic in" suggests ga4 and "google analytics".
- **Money page:** `/services/seo`
- **Sibling links:** A11 `generative-engine-optimization-guide` (live: the strategy) · C16 (live) · C4 (live: key events and lead value)
- **First-party proof:** our own GA4 custom channel group "AI assistants", live since 2 Oct 2026 (GA4 added a default AI Assistant channel in May 2026; the post compares the two), with its exact regex (chatgpt.com, chat.openai.com, perplexity.ai, gemini.google.com, bard.google.com, copilot.microsoft.com, claude.ai, meta.ai, chat.deepseek.com; `docs/launch/measurement-setup.md`); our key events; Search Console's generative AI report and Bing's AI Performance report in our weekly check (SEO-V2 §5.1). Original element: the regex, the steps and a monthly report template.
- **Sources to research:**
  - Google Analytics Help, "[GA4] Default channel group" (undated; opened): https://support.google.com/analytics/answer/9756891 · a default "AI Assistant" channel (medium `ai-assistant`) for sources such as ChatGPT, Gemini, DeepSeek, Copilot and Grok; Organic Search includes Google's AI Overviews and AI Mode.
  - Google Analytics Help, "What's new in Google Analytics" (13 May 2026; opened): https://support.google.com/analytics/answer/9164320 · announces the AI Assistant channel for assistants "like ChatGPT, Gemini, and Claude".
  - Google Analytics Help, "Custom channel groups" (undated; opened): https://support.google.com/analytics/answer/13051316 · rules apply first match wins and work on past data; put an AI rule above Referral.
  - OpenAI, "Publishers and Developers FAQ" (blocked, snippet only): https://help.openai.com/en/articles/12627856-publishers-and-developers-faq · ChatGPT adds `utm_source=chatgpt.com` to referral links.
  - Google Search Central, "Introducing Search Generative AI performance reports in Search Console" (3 Jun 2026; opened as text): https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports · impressions for AI Overviews, AI Mode and Discover; for all sites from 31 Aug 2026; the help page (https://support.google.com/webmasters/answer/16984139) shows impressions only. With Google, "AI features and your website" (updated 10 Dec 2025; opened): https://developers.google.com/search/docs/appearance/ai-features · traffic from AI features counts in the Performance report under "Web".
  - Bing Webmaster Blog, "Introducing AI Performance in Bing Webmaster Tools Public Preview" (10 Feb 2026; opened): https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview · citations, cited pages and grounding queries across Copilot and Bing.
  - Studies: Ahrefs (26 Mar 2025; opened): https://ahrefs.com/blog/ai-traffic-research/ · AI was 0.1% of traffic across 35,000 sites, ChatGPT about half of it. Pew Research Center (22 Jul 2025; opened): https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/ · a result was clicked in 8% of visits with an AI summary, 15% without.
  - **Flags:** GA4's default AI Assistant channel (May 2026) postdates our own custom group (`measurement-setup.md`, 2 Oct 2026): the post explains both, and why we keep the custom one (it names claude.ai, perplexity.ai and meta.ai, which Google's page doesn't list in full); third-party guides say the default channel is not retroactive. SEO-V2 §5.1 dates Search Console's AI data from 18 May 2026, which neither page opened confirms: re-check. AI Overviews and AI Mode clicks stay inside Organic Search, so GA4 can't separate them.
- **Who ranks today:** tool vendors and agencies (Swydo, Orbit Media, Analytics Mania); for "chatgpt traffic in ga4", agencies and vendors. Many predate GA4's default AI Assistant channel (May 2026); a current walk-through with a live channel group and the Search Console and Bing reports is the opening.
- **H2 outline:**
  1. Which AI tools send visitors, and how do they show up in GA4?
  2. GA4's default AI Assistant channel (May 2026), and why we still keep a custom group (steps and our regex)
  3. Can you see visits from Google's AI Overviews and AI Mode? (Search Console's generative AI report)
  4. What does Bing show for Copilot?
  5. How do you tie AI visits to leads? (key events)
  6. What will you never see, and how do you fill the gap? (no referrer, apps, a "how did you hear about us" field)
  7. A monthly AI visibility report
  8. Frequently asked questions
- **Why it does not compete:** A11's "How do you measure GEO?" H2 is a table of what to measure; this is the step-by-step set-up, and A11's H2 links here.
- **Byline · category · refresh:** althameem-ali · seo-and-ai-search · guide. No client facts.
- **Front matter:** `services: ["seo"]` · `industries: []` (indexable pages only; never `app-development` or a noindex industry)

#### C16 · `llms-txt-guide` · Day 23

- **Title (52):** llms.txt: What It Is and Whether Your Site Needs One
- **Primary query:** "llms.txt" · **Intent:** informational, how-to
- **Secondary:** "llms.txt file" · "llms.txt generator" · "llms.txt in seo" · "llms.txt and llms-full.txt" · "llms.txt validator"
- **Demand:** "llms.txt" suggests generator, checker, file, "what is it", validator, "in seo" and "llms.txt and llms-full.txt".
- **Money page:** `/services/seo`
- **Sibling links:** A11 (live) · C17 (live: pages worth quoting) · C15 (Day 25)
- **First-party proof:** marketlube.in builds its llms.txt from the site's own data on every release and keeps gated URLs out of it (SEO-V2 §5.6; `src/app/llms.txt/route.ts`); xale.in publishes llms.txt and llms-full.txt and allows 19 AI crawlers by name in robots.txt (Xale case study). Original element: a dated public check of llms.txt on a sample of Indian and Gulf software and services sites (not Kerala businesses, whose sample belongs to the website index study, SEO-BLOG-PLAN §D), and a template.
- **Sources to research:**
  - llmstxt.org, "The /llms.txt file" (Jeremy Howard, 3 Sep 2024; opened): https://llmstxt.org/ · a Markdown file at the site root: an H1, a blockquote summary, then sections of links; meant for use at inference time; llms-full.txt is not part of the proposal.
  - Google Search Central, "Optimizing your website for generative AI features on Google Search" (15 May 2026, updated 10 Jul 2026; opened as text): https://developers.google.com/search/docs/fundamentals/ai-optimization-guide · "You don't need to create new machine readable files, AI text files, markup, or Markdown"; an llms.txt file "will neither harm nor help".
  - Search Engine Journal, on John Mueller (15 Jun 2026; secondary): https://www.searchenginejournal.com/googles-mueller-says-llms-txt-cant-help-llms-differentiate-sites/579304/ · LLMs "can't trust" llms.txt to tell sites apart.
  - OtterlyAI, "The llms.txt experiment" (5 Feb 2026; opened): https://otterly.ai/blog/the-llms-txt-experiment/ · over 90 days, 84 of 62,100+ AI bot visits (about 0.1%) requested llms.txt.
  - Crawler docs (all opened): OpenAI, https://developers.openai.com/api/docs/bots · OAI-SearchBot, GPTBot, OAI-AdsBot and ChatGPT-User, with robots.txt changes taking about 24 hours; Anthropic (updated 7 Apr 2026), https://support.claude.com/en/articles/8896518 · ClaudeBot, Claude-User and Claude-SearchBot honour robots.txt and Crawl-delay; Perplexity, https://docs.perplexity.ai/guides/bots · PerplexityBot respects robots.txt, Perplexity-User "generally ignores" it; Google (updated 14 Jul 2026), https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers · Google-Extended controls Gemini training and grounding, not Search ranking.
  - **Flags:** Google's explicit statement is new (May 2026). SE Ranking's 300,000-domain study (no link to AI citations) and Profound's claim that OpenAI and Microsoft crawlers fetch llms-full.txt were seen second-hand only. Optional extra first-party element: request counts for marketlube.in/llms.txt, only if the hosting logs can show them.
- **Who ranks today:** a mix of publishers and vendors (NHIMG, Zeo, Profound, GitBook, Otterly, a lint tool); for "llms.txt in seo", Writesonic, Search Engine Journal, Search Engine Land, Yoast, Neil Patel. Few cite Google's May 2026 guide; two live files of our own and a dated check are the opening.
- **H2 outline:**
  1. What is llms.txt?
  2. Who reads it in 2026, and does Google? (Google's May 2026 guide: "neither harm nor help"; what crawler logs show)
  3. llms.txt, robots.txt and sitemaps: what does each do?
  4. What goes in a good llms.txt? (our two files)
  5. When does llms-full.txt help?
  6. How do you generate it and keep it current?
  7. What it will not do for rankings or AI citations
  8. Frequently asked questions
- **Why it does not compete:** A11 answers "Do I need an llms.txt file?" in two lines and calls it housekeeping. This is the full explainer with live examples; A11's FAQ keeps its short answer and links here.
- **Byline · category · refresh:** althameem-ali · seo-and-ai-search · guide. No client facts.
- **Front matter:** `services: ["seo", "web-development"]` · `industries: []` (indexable pages only; never `app-development` or a noindex industry)

### Cluster 4: Industry playbooks

Hubs: the five industry pages. Existing spokes: A18 admissions, A5 real estate CRM, A15 Dubai property leads, A22 resort bookings, A20 restaurant Instagram, A19 Shopify vs WooCommerce, A23 Gulf packaging, A3 branding cost.

#### C17 · `seo-for-educational-institutions` · Day 17

- **Title (53):** SEO for Educational Institutions: Lessons From Clarix
- **Primary query:** "seo for educational institutions" · **Intent:** how-to
- **Secondary:** "seo for school website" · "seo keywords for colleges" · "local seo for schools"
- **Demand:** "seo for colleges" suggests "seo keywords for colleges" and "seo for educational institutions"; "seo for schools" suggests school website, local seo for schools and agencies for schools (agency queries are not targeted).
- **Money page:** `/services/seo`; `/industries/education` in the first section
- **Sibling links:** A18 `education-admission-marketing-kerala` (live: ads, CRM and the calendar) · A10 (live) · A11 (live) · C16 (Day 23)
- **First-party proof:** the Clarix case study: #2 on Google for "best bca colleges in kerala", seen from Kerala on 2 Oct 2026 (screenshot), and on page 1 for two more searches; ten checked rankings in the top ten on a US web index (28 Sep 2026). Quote them with the case study's labels. Xale's 26 city and country pages and 59 guides as a pattern for useful pages at scale (ours). Original element: an education keyword map (course × place × question) and a page-type table.
- **Sources to research:**
  - Google Search Central, "Documentation updates" (entries to 1 Oct 2026; opened): https://developers.google.com/search/updates · phase-out notices for Course info and six other features (12 Jun 2025); Course info docs removed (9 Sep 2025); FAQ rich result docs removed (15 Jun 2026; FAQ results stopped showing on 7 May 2026).
  - Google Search Central, "Course list structured data" (updated 8 Sep 2026; opened): https://developers.google.com/search/docs/appearance/structured-data/course · still supported; at least three courses, each with a name, a description of up to 60 characters and a provider. With "Organization structured data" (8 Sep 2026; opened): https://developers.google.com/search/docs/appearance/structured-data/organization · use the most specific subtype; no education-specific rich result.
  - Google Search Central, "Creating helpful, reliable, people-first content" (updated 1 Oct 2026; opened): https://developers.google.com/search/docs/fundamentals/creating-helpful-content · the who, how and why questions; AI use should be "self-evident to visitors through disclosures"; trust is the most important part of E-E-A-T.
  - Ministry of Education, "All India Survey on Higher Education 2023-24" (released 8 Jul 2026; opened): https://www.dohe-education.gov.in/static/uploads/2026/07/8616f33dfee644ab6b87a2bd0658b18d.pdf · Kerala: 1,564 colleges and 25 universities, 50 colleges per lakh people aged 18 to 23 (India 32); India 48,246 colleges. The 2022-23 edition put Kerala at 1,504 colleges.
  - ASCI, guidelines for advertising by educational institutions (9 Mar 2023; listed on the ASCI code page, opened): https://www.ascionline.in/the-asci-code-guidelines/ · no rank, marks or job claims without substantiation; "past record is no guarantee of future prospects" in the same font size as the claim; topper testimonials only from students who completed the programme there.
  - CEE Kerala, "KEAM 2026 exam date published" (8 Apr 2026; opened): https://cee.kerala.gov.in/keam2026/noti_view/26/Upload1 · engineering CBT 17 to 22 Apr 2026, pharmacy 18 to 20 Apr. The Plus Two results came on 26 May 2026 (news snippet; the official portal is results.hse.kerala.gov.in).
  - **Flags:** Course info rich results are retired (2025) and FAQ results are gone (May 2026), so the post gives no FAQ-snippet advice. AISHE 2023-24 is new. The KEAM and results dates are 2026's; A18's January refresh carries 2027's.
- **Who ranks today:** a US SEO agency guide, LeadSquared (an Indian CRM vendor), Neil Patel, Infidigit (an Indian agency's service page) and US agencies; for "seo for school website", UK school web platforms and agencies. Nothing Kerala-specific; Clarix's labelled rankings, the KEAM and Plus Two calendar and AISHE's density figures are the opening.
- **H2 outline:**
  1. What do students and parents search before choosing a college or school?
  2. Which pages should an education website have? (course, place, fees and eligibility, admissions calendar)
  3. How did Clarix's pages rank for college searches? (labelled rankings)
  4. Which structured data still helps education sites in 2026? (Course list yes; Course info retired in 2025; FAQ results gone since May 2026)
  5. How do campuses win local search? (Business Profile and reviews; link A10)
  6. What changes with Malayalam searches and AI answers? (link A11)
  7. What should you avoid? (thin "best colleges" lists, review gating, result claims under ASCI's education guidelines and the coaching-ad guidelines)
  8. Frequently asked questions
- **Why it does not compete:** the Clarix case study owns "clarix education" and "college website seo case study" and stays the proof page (linked, not repeated); A18 owns admission lead generation (ads and CRM). This replaces the old §C slug `college-website-seo-playbook` with a keyword-first slug.
- **Byline · category · refresh:** althameem-ali · seo-and-ai-search · guide. **Consent:** Clarix facts as labelled on its case study; add a register row.
- **Front matter:** `services: ["seo", "web-development"]` · `industries: ["education"]` (indexable pages only; never `app-development` or a noindex industry)

#### C18 · `real-estate-video-marketing` · Day 19

- **Title (51):** Real Estate Video Marketing: Reels and Walkthroughs
- **Primary query:** "real estate video marketing" · **Intent:** how-to, ideas
- **Secondary:** "real estate video marketing ideas" · "real estate reels ideas" · "real estate marketing video examples" · "property video shoot"
- **Demand:** "real estate video marketing" suggests ideas, examples and templates; "real estate reels" suggests ideas, instagram and editing; "property video" suggests shoot and editing.
- **Money page:** `/industries/real-estate`; `/services/video-production` in the production section
- **Sibling links:** A5 `real-estate-crm-kerala` (live: after the enquiry) · C13 (live: running the ads) · C22 (Day 21: Gulf NRI targeting) · C26 (Day 30: AI walkthroughs or a shoot)
- **First-party proof:** Hiline Developers case study: public Instagram counts read 30 Sep 2026 (140 reels and 6,265,077 plays; Hiline's own 120 reels, 3,739,012; the top tour 1,300,520; 28,555 followers) and 2 million+ organic views (reported). Big Deals Realtors: property videos shot on location at Sobha and Prestige projects it sells (reported; the developers are never called clients). Luxart Builders: walkthrough reels (reported). Original element: a shot list for a launch and a 12-week video calendar.
- **Sources to research:**
  - The Real Estate (Regulation and Development) Act, 2016, section 11(2) (Indian Kanoon, snippet; open the official text) · advertisements must prominently carry the Authority's website address and the registration number.
  - K-RERA notification K-RERA/T3/2127/2023 (19 Aug 2023, in force 1 Sep 2023; read through a TeamLease RegTech summary because rera.kerala.gov.in returned 503: open K-RERA's own copy) · the project QR code, downloaded from the promoter dashboard, must be legible and scannable and sit beside the registration number and website. Our own Kerala page already says so (`locations.ts`). With MahaRERA's 2023 QR order as the precedent (copy at https://www.bdamumbai.com/DataFiles/cmsrecentcircular/hxsq27429.pdf; opened) · QR codes on every promotion from 1 Aug 2023, social media ads included.
  - PIB, "Backgrounder: The Drone Rules, 2021" (Jan 2022; opened): https://static.pib.gov.in/writereaddata/specificdocs/documents/2022/jan/doc202212810701.pdf · nano up to 250 g, micro 250 g to 2 kg; green zone up to 400 ft (200 ft between 8 and 12 km from an airport); red zones need central permission; penalties up to ₹1 lakh. With the Drone (Amendment) Rules, 2022 (11 Feb 2022; MediaNama, not opened) · a Remote Pilot Certificate from a DGCA-authorised school through Digital Sky; only non-commercial flights of drones up to 2 kg are exempt, so a paid property shoot needs one. A draft Civil Drone (Promotion and Regulation) Bill was published on 5 Sep 2025; check its status.
  - ASCI, "Guidelines for Responsible Labelling of Synthetically Generated Content in Advertising" (17 Sep 2026, effective three months after publication; opened, see C26) · a label is mandatory for products that don't exist yet, naming unbuilt housing as the example: it covers AI walkthroughs and renders of unbuilt projects.
  - ASCI, Annual Complaints Report 2025-26 (news snippet; open the report) · 11,581 cases, real estate the second most violative sector with 643.
  - NAR, "2025 Home Buyers and Sellers Generational Trends" (1 Apr 2025; opened): https://cms.nar.realtor/sites/default/files/2025-03/2025-home-buyers-and-sellers-generational-trends-report-04-01-2025.pdf · 37% of buyers used online video sites; virtual tours rated very useful by 41%, videos by 29%, photos by 83%. US data: say so.
  - **Flags:** no Indian primary study on buyers and video was found. The drone rules may change if the 2025 Bill passes.
- **Who ranks today:** video software and US brokerages and studios (Vidyard, Rex, SERHANT, SproutVideo, a CGI studio); for "real estate reels ideas", Canadian and US agent-marketing sites and Pinterest. No Indian page; nobody covers RERA details in video, the K-RERA QR code, drone rules or labelling AI renders.
- **H2 outline:**
  1. Which property videos actually sell homes in Kerala?
  2. Walkthroughs, site progress, neighbourhood and founder videos: which does what? (table)
  3. What did Hiline's tours show? (public counts, labelled)
  4. Phone, cinema camera or drone: how do you shoot on site? (drone zones and the Remote Pilot Certificate a paid shoot needs)
  5. What must property videos and ads carry? (the K-RERA number, website and QR code; renders and AI walkthroughs labelled, as ASCI's September 2026 guideline requires for unbuilt homes)
  6. How do you turn views into site visits? (click-to-WhatsApp, CRM; link A5)
  7. How do Gulf NRI buyers watch? (Gulf evenings; link C22, held until Day 21)
  8. Frequently asked questions
- **Why it does not compete:** `/industries/real-estate` owns the agency query; the video pillar owns "real estate video production calicut"; Hiline and Big Deals case studies are the proof pages. This is the marketing how-to; B12 (Gulf NRI property marketing, planned) keeps the NRI strategy.
- **Byline · category · refresh:** althameem-ali · social-and-video · guide. **Consent:** Hiline, Big Deals and Luxart facts as labelled; add a register row.
- **Front matter:** `services: ["video-production", "social-media-marketing", "performance-marketing"]` · `industries: ["real-estate", "construction-interiors"]` (indexable pages only; never `app-development` or a noindex industry)

#### C19 · `hotel-social-media-marketing` · Day 28

- **Title (54):** Hotel Social Media Marketing: A Kerala Resort Playbook
- **Primary query:** "hotel social media marketing strategy" · **Intent:** how-to
- **Secondary:** "resort social media marketing" · "hotel social media marketing plan" · "homestay marketing strategy" · "instagram marketing for resorts"
- **Demand:** "hotel instagram marketing" suggests hotel social media marketing, strategy and plan; "homestay marketing" suggests strategy.
- **Money page:** `/industries/hotels-tourism`; `/services/social-media-marketing` in the content section
- **Sibling links:** A22 `resort-direct-bookings-kerala` (live: booking engine and OTAs) · A20 `instagram-marketing-restaurants-kerala` (live: food content and creators) · C13 (live) · C26 (Day 30)
- **First-party proof:** the Willmount case study: 119,416 followers (public count, 29 Sep 2026), +50K organic and more bookings (reported), in neutral past tense only; Kuruva Island Resort & Spa (`/work`: content calendar, seasonal campaigns); Ynad Mount Resort's identity (brand study) and its AI film on `/ai-videos`. Original element: a monthly content mix and a Kerala season calendar (winter peak, monsoon and Karkidakam, Gulf summer, Onam, Christmas).
- **Sources to research:**
  - Kerala Tourism, "Kerala Tourist Visits Statistics 2025: Highlights" (file dated 7 May 2026; opened): https://www.keralatourism.org/tourismstatistics/tourists_statistics_202520260507114657.pdf · foreign visits 8,21,999 (up 11.33%, still 30.91% below 2019); domestic 2,50,58,366 (up 12.64%); Gulf markets Oman 65,132 (third), Saudi Arabia 31,593 (ninth), UAE 26,255 (tenth); Kozhikode 20,104 foreign and 14,69,253 domestic visits. A22 already quotes this release: use the Gulf and district figures, not A22's.
  - Think with Google, India travel trends 2026 (Nov 2025; opened): https://business.google.com/in/think/consumer-insights/travel-trends-marketing-india/ · 68% use YouTube for travel inspiration, 2 in 5 use Shorts; 85% prefer booking online; 41% rely heavily on influencers (Kantar, 1,000 respondents).
  - ASCI, "Guidelines for Influencer Advertising in Digital Media" (Addendum II dated 17 Aug 2023; opened): https://www.ascionline.in/wp-content/uploads/2023/08/GUIDELINES-FOR-INFLUENCER-ADVERTISING-IN-DIGITAL-MEDIA.pdf · labels such as Ad, Sponsored, Collaboration, Partnership, Free gift; in videos up to 15 seconds the label stays at least 3 seconds, up to 2 minutes a third of the length, longer the whole brand section; live streams announce it at the start and end.
  - Kerala Tourism, "Guidelines and Reclassification of Homestays" (undated; opened): https://www.keralatourism.org/cls/homestays/guidelines.php · the owner lives on the premises; up to 6 rooms; ₹3,750 fee; valid 3 years; the certificate on display.
  - Expedia Group, "2025 Traveler Value Index" (20 May 2025; snippet only): over 60% cite social media as inspiration; 73% say an influencer affected a booking; 11,000 respondents. Open the report before quoting.
  - Booking.com, "Travel Predictions 2026" (not opened) · 75% of Indian travellers prefer to plan trips themselves (1,007 Indians surveyed); verify.
  - **Flags:** Google Hotel free booking links belong to A22 (its H2): link there rather than re-explaining them. ASCI's page dates the influencer guideline 6 Mar 2025 while the PDF's Addendum II is 17 Aug 2023: check whether a 2025 revision exists. Blogs that quote "ASCI fines of ₹10 to 50 lakh" confuse ASCI with the CCPA.
- **Who ranks today:** travel and hotel software (Engine, SiteMinder, Lighthouse, RMS) and US agencies; for "resort social media marketing", US agencies, Sprout Social and Cvent. No India or Kerala page, and none uses Kerala's Gulf arrival figures.
- **H2 outline:**
  1. What should a Kerala resort post to win bookings?
  2. Which platforms matter for domestic, Gulf and European guests?
  3. How did Willmount's feed sell the place? (labelled)
  4. A monthly content mix (table)
  5. Creators and influencers: the rules and the brief (ASCI's labels and how long they stay on screen; the UAE permit)
  6. How do DMs become direct bookings? (WhatsApp and the booking engine; free booking links stay in A22, linked)
  7. A season-by-season calendar
  8. Frequently asked questions
- **Why it does not compete:** A22 owns direct bookings and gives Instagram one short section; `/industries/hotels-tourism` owns the agency query. This is the social playbook in depth.
- **Byline · category · refresh:** althameem-ali · social-and-video · guide. **Consent:** Willmount, Kuruva and Ynad as published; add a register row.
- **Front matter:** `services: ["social-media-marketing", "video-production"]` · `industries: ["hotels-tourism"]` (indexable pages only; never `app-development` or a noindex industry)

#### C20 · `how-to-start-a-food-brand` · Day 26

- **Title (52):** How to Start a Food Brand in India: Launch Checklist
- **Primary query:** "how to start a food brand in india" · **Intent:** how-to
- **Secondary:** "how to launch a food brand" · "how to start a d2c brand in india" · "fssai license for home food business"
- **Demand:** "how to start a food brand" suggests "in india", business and "how to launch a food brand"; "how to launch a d2c brand" suggests "how to start a d2c brand in india"; "fssai license for" suggests home food business, cloud kitchen and home bakery.
- **Money page:** `/industries/fmcg-food-brands`; then `/services/packaging-design`, `/services/ecommerce-development` and `/industries/retail-ecommerce`
- **Sibling links:** C21 (live: the label) · A19 `shopify-vs-woocommerce-india` (live: the store) · A23 `packaging-design-kerala-gulf` (live: the Gulf later) · C28 (Day 29: the brand guidelines)
- **First-party proof:** Proteinuts (`/work`): logotype, tub label system, flavour colour coding, product renders, truck livery, billboard, product film and its online store; The Healthy Sugar Company (`/work`): we built its first online store, on Shopify (founder, 7 Oct 2026), and gave inputs on its WooCommerce store; never that store or its features (one-click checkout, comparison table, WhatsApp chat) as our build; Tea Today's takeaway packaging (`/work`). Deliverables only, no sales figures. Original element: a launch checklist in order (registrations, brand, pack, store, marketplaces, first ads) with the public fees.
- **Sources to research:**
  - FSSAI, Order on revised turnover thresholds, F. No. RCD-01002/1/2021 (13 Mar 2026; opened): https://www.fssai.gov.in/upload/advisories/2026/03/69b4054bb6cd6Order%20dated%2013thMarch2026_Revised%20Turnover%20threshold.pdf · from 1 Apr 2026: registration up to ₹1.5 crore turnover, a state licence from ₹1.5 to ₹50 crore, a central licence above ₹50 crore (amendment regulations gazetted 10 Mar 2026). With FSSAI's press release (13 Mar 2026; opened): https://fssai.gov.in/upload/uploadfiles/files/Press%20Release_FSSAI%20Reforms_130326.pdf · registrations and licences now valid permanently, with instant registration and no pre-inspection.
  - FSSAI FoSCoS, "Kind of business eligibility" (file modified 10 Sep 2026; opened): https://foscos.fssai.gov.in/assets/docs/KindofBusinessEligibilityLatest.pdf · fees ₹100, ₹2,000 to ₹5,000 and ₹7,500 a year; e-commerce operators need a central licence. It still shows the old ₹12 lakh threshold, so quote the March 2026 order for the bands.
  - Udyam Registration portal (opened): https://udyamregistration.gov.in/ · free, Aadhaar-based self-declaration; from 1 Apr 2025, micro means up to ₹2.5 crore investment and ₹10 crore turnover.
  - CBIC Notification 34/2023-Central Tax (31 Jul 2023, in force 1 Oct 2023; opened): https://gstcouncil.gov.in/sites/default/files/2024-05/gst-ct-34-2023.pdf · suppliers below the threshold can sell goods through an e-commerce operator without GST registration if they sell within one state, with a PAN and an enrolment number. The goods threshold in Kerala is ₹40 lakh (Notification 10/2019, not opened; verify).
  - Shopify, "Pricing" (India; opened): https://www.shopify.com/in/pricing · Basic ₹1,499 a month on yearly billing, Grow ₹5,599, Advanced ₹22,680; third-party payment fees 1%, 0.6% and 0.2% on Grow, Advanced and Plus. With Razorpay, "Pricing" (updated May 2026; opened): https://razorpay.com/pricing/ · 2% on domestic payments, up to 3% international, 18% GST on fees. A19 owns the platform comparison: link it.
  - Redseer, "India Online Retail 2026" (17 Sep 2026; opened): https://redseer.com/reports/india-online-retail-2026-the-fastest-year-in-five-and-the-new-engines-behind-it/ · first-half 2026 sales about US$38 billion (up 25%); quick commerce about US$9 billion in the half with about 60 million monthly users.
  - **Flags:** the April 2026 FSSAI bands contradict most ranking pages (they still say ₹12 lakh): our opening. Fees under the new bands were not found. Legal Metrology (Packaged Commodities) Rules 2011 and the E-Commerce Rules 2020 were not opened (the site was down): verify the declarations and seller duties.
- **Who ranks today:** Indian compliance firms, Quora threads, a food skills council and blogs; for "how to start a d2c brand in india", Indian blogs. Most still quote the old ₹12 lakh FSSAI threshold; current rules plus a real launch kit (Proteinuts) stand out.
- **H2 outline:**
  1. Which registrations does a new food brand need? (FSSAI's new turnover bands from 1 April 2026, GST, Udyam, Legal Metrology)
  2. How do you position a food brand on a crowded shelf?
  3. What must the pack carry, legally and visually? (link C21)
  4. Your own store, marketplaces or quick commerce? (link A19)
  5. What does a launch kit look like? (Proteinuts' deliverables)
  6. Which first marketing moves work? (sampling, reels, creators, Meta ads)
  7. What changes when you sell to the Gulf? (link A23)
  8. Frequently asked questions
- **Why it does not compete:** A19 chooses the store platform, A23 covers Gulf labelling, A3 prices branding, and the FMCG page owns "fmcg branding agency kerala"; this is the end-to-end launch checklist.
- **Byline · category · refresh:** fidal-p suggested (brand and packaging work) · playbooks · guide. **Consent:** Proteinuts and Tea Today deliverables as on `/work`; Healthy Sugar only as above; add a register row.
- **Front matter:** `services: ["packaging-design", "branding", "ecommerce-development"]` · `industries: ["fmcg-food-brands", "retail-ecommerce"]` (indexable pages only; never `app-development` or a noindex industry)

#### C21 · `fssai-labelling-requirements` · Day 24

- **Title (54):** FSSAI Labelling Rules 2026: A Checklist for Food Packs
- **Primary query:** "fssai labelling regulations" · **Intent:** regulatory checklist
- **Secondary:** "fssai labelling and display regulations 2026" · "fssai labelling requirements" · "front of pack labelling india" · "fssai label format"
- **Demand:** "fssai labelling" suggests regulations, "labelling and display regulations 2020", 2025 and 2026, and requirements; "front of pack labelling" suggests fssai, india and supreme court.
- **Money page:** `/services/packaging-design`; `/industries/fmcg-food-brands` in the first section
- **Sibling links:** A23 (live: Gulf rules) · A3 (live) · C20 (Day 26) · C28 (Day 29)
- **First-party proof:** Proteinuts' tub label system with flavour colour coding and Tea Today's packs (`/work`) as design examples, with no compliance claim made about them; founder position: lay out the legal panel first, then design the front. Original element: a mandatory-items checklist, a type-size table and a label layout diagram.
- **Sources to research:**
  - FSSAI, Food Safety and Standards (Labelling and Display) Regulations, 2020, compendium (23 Sep 2021; opened): https://www.fssai.gov.in/upload/uploadfiles/files/Compendium_Labelling_Display_23_09_2021.pdf · nutrition per 100 g or 100 ml or per single pack, with per-serve %RDA (2,000 kcal, 50 g added sugar, 2,000 mg sodium); the FSSAI logo and licence number of the brand owner and of the manufacturer if different; allergens as "Contains…"; date of manufacture or packing and expiry or use-by mandatory, best before optional; the veg or non-veg symbol on the front near the brand name.
  - FSSAI's own news and advisories feed (not opened; confirm each on fssai.gov.in): "100%" claims barred on labels and ads (about 30 May 2025); reconstituted juices can't say "100% fruit juice" (June 2024); e-commerce deliveries need at least 45 days of shelf life left (November 2024); the "health drink" advisory (April 2024) and the ORS naming order (October 2025) from memory, so verify.
  - News On AIR, "FSSAI mandates bold labelling of sugar, salt, fat on packaged foods" (11 Dec 2024; opened): https://www.newsonair.gov.in/fssai-mandates-bold-labelling-of-sugar-salt-fat-on-packaged-foods · approved in 2024; the final gazette notification was not confirmed.
  - Front of pack: The Tribune (15 Jul 2025; opened) · the Supreme Court directed FSSAI on front-of-pack labels; Business Standard and Reuters (28 Aug 2026; opened): https://www.business-standard.com/india-news/fssai-proposes-front-of-pack-labels-for-packaged-food-after-public-outcry-126082801007_1.html · in a Supreme Court filing FSSAI proposed red hexagon warnings ("HIGH FAT", "HIGH SUGAR", "HIGH SALT") for products high in two or more; still a proposal.
  - The Legal Metrology (Packaged Commodities) Rules, 2011 (not opened; the site was down) · Rule 6 declarations, the 2022 unit-sale-price amendment; verify on the Department of Consumer Affairs' site.
  - **Flags:** front-of-pack labelling is moving: check its status on the publish day. The claim that packs under 100 sq cm are exempt from the FSSAI logo is unverified. fssai.gov.in renders with JavaScript, so open its pages in a browser.
- **Who ranks today:** Indian compliance consultancies and labs (Esko, Food Research Lab, Auriga, Morulaa, IndiaFilings) and a lender's blog; for "front of pack labelling india", The Lancet, research papers, CSE and news. Nobody has a dated list of changes from 2020 to 2026 or an annotated real label.
- **H2 outline:**
  1. Which rules govern food labels in India? (FSS Labelling and Display Regulations 2020 and Legal Metrology)
  2. What must every pack show? (checklist)
  3. How big must the text be?
  4. What changed in 2025 and 2026? (dated list)
  5. Where does front-of-pack labelling stand? (the Supreme Court case and FSSAI's August 2026 proposal)
  6. Which claims get brands into trouble?
  7. How do you design a label that is legal and still sells?
  8. Frequently asked questions
- **Why it does not compete:** A23 covers Gulf (GSO) labelling for Kerala brands exporting; the FMCG page answers FSSAI in one FAQ. This is the India checklist in depth. Not legal advice.
- **Byline · category · refresh:** fidal-p suggested · branding-and-design · year in title (by 15 Jan 2027). **Consent:** design examples only; add a register row if Proteinuts or Tea Today images are used.
- **Front matter:** `services: ["packaging-design"]` · `industries: ["fmcg-food-brands"]` (indexable pages only; never `app-development` or a noindex industry)

### Cluster 5: India and the Gulf

Hubs: `/digital-marketing-agency-gcc` and `/digital-marketing-agency-dubai` (the software pillar for C23 and C24). Existing spokes: A13 Indian brands in the UAE, A14 Ramadan, A15 Dubai property leads, A16 Gulf short-form video, A23 Gulf packaging, A8 (its NRI section).

#### C22 · `how-to-target-nris-facebook-ads` · Day 21

- **Title (55):** How to Target Gulf NRIs With Facebook and Instagram Ads
- **Primary query:** "how to target nri on facebook ads" · **Intent:** how-to
- **Secondary:** "nri marketing plan" · "how to target nri customers" · "nri marketing strategy"
- **Demand:** "how to target nri" suggests "on facebook ads" and "customers for real estate" (the property version belongs to B12); "nri marketing" suggests plan. Phrasings such as "facebook ads targeting uae" or "target gulf malayalis" show nothing, so the post leads with the one phrase people type.
- **Money page:** `/digital-marketing-agency-kerala`; `/services/performance-marketing` and `/digital-marketing-agency-gcc` later in the post
- **Sibling links:** A8 (live: its short NRI section) · A7 (live: where the click goes) · C13 (live: Meta's current options) · C18 (live: the property videos NRIs watch)
- **First-party proof:** the NRI playbooks already on our pages (Gulf-evening timing, Malayalam creative, parents in the Gulf paying fees, NRI home buyers; `locations.ts` and the industry pages) as our stated approach; Big Deals' Dubai property show promotion (`/work/big-deals-social`, reported). Original element: a targeting table by GCC country (weekend days, time difference, language, audience) and a creative checklist.
- **Sources to research:**
  - GIFT with IIMAD, "Kerala Migration Survey 2023" (released 14 Jun 2024; cite the GIFT copy, see C12): https://www.gift.res.in/wp-content/uploads/2024/07/GIFT-IIMAD-Report-to-CM.pdf · 2.2 million emigrants; 80.5% in the GCC (UAE 38.6%, Saudi Arabia 16.9%, Qatar 9.1%, Oman 6.4%, Kuwait 5.8%, Bahrain 3.7%); remittances ₹2,16,893 crore; about 2.5 lakh students abroad.
  - Ministry of External Affairs, "Population of Overseas Indians" (data January 2026; opened): https://www.mea.gov.in/population-of-overseas-indians.htm · NRIs in the UAE 43.26 lakh, Saudi Arabia 27.48 lakh, Kuwait 10.36 lakh, Qatar 8.30 lakh, Oman 6.77 lakh, Bahrain 3.15 lakh: about 56% of 1.776 crore NRIs worldwide.
  - Meta for Developers, "Basic Targeting" (no date; opened): https://developers.facebook.com/docs/marketing-api/audiences/reference/basic-targeting/ · location types: "The array ['home', 'recent'] is the only option available", so separate "living in", "recently in" and "travelling in" choices are gone.
  - RBI, Remittances Survey, sixth round (RBI Bulletin, March 2025; not opened) · Kerala's share of inward remittances and the top source countries (about 19.7% for Kerala, from memory): verify.
  - Gulf working weeks (not opened; check each government portal): the UAE moved to a Saturday-Sunday weekend for federal government from 1 Jan 2022; Saudi Arabia, Qatar, Kuwait, Oman and Bahrain keep Friday-Saturday. Time differences as A8 gives them (UAE and Oman 1.5 hours behind India; the others 2.5).
  - **Flags:** whether Meta's "Expats" or "Lived in" behaviours still exist was not verified. IIMAD's copy of the Kerala Migration Survey is watermarked "Draft Report not to be quoted".
- **Who ranks today:** Sell.Do (an Indian CRM), YouTube, Quora threads, a 2017 blog and an Indian agency; for "nri marketing plan", directories and slide decks. Weak and dated: Meta's current options with MEA and migration survey numbers win easily.
- **H2 outline:**
  1. Who are the Gulf NRIs, and where do they live? (migration and remittance data)
  2. Which Meta targeting options still work in 2026? (home and recent location only; language; interests)
  3. When should ads run? (weekend days, time differences, Ramadan)
  4. What creative works for NRI families? (Malayalam, home, trust, video tours)
  5. Where should the click go? (WhatsApp answered in Gulf hours; link A7)
  6. Sector notes: property, education fees, jewellery, healthcare (one paragraph each; property stays short because B12 will own it)
  7. How do you measure an NRI campaign?
  8. Frequently asked questions
- **Why it does not compete:** A8 has three paragraphs on Gulf NRIs inside a platform comparison; B12 (planned) owns NRI property marketing. This is the cross-sector Meta targeting how-to.
- **Byline · category · refresh:** althameem-ali · performance-marketing · guide. **Consent:** Big Deals as on `/work`; add a register row.
- **Front matter:** `services: ["performance-marketing", "social-media-marketing"]` · `industries: ["real-estate", "education"]` (indexable pages only; never `app-development` or a noindex industry)

#### C23 · `uae-e-invoicing` · Day 12

- **Title (57):** UAE E-Invoicing 2026–27: Timeline and What Software Needs
- **Primary query:** "uae e invoicing timeline" · **Intent:** regulatory, how-to
- **Secondary:** "uae e invoicing requirements" · "e invoicing uae 2026" · "uae e invoicing asp list" · "uae e invoicing 5 corner model" · "uae e invoicing mandatory fields"
- **Demand:** "uae e invoicing" suggests mandate, timeline, requirements, guidelines, asp list, 5 corner model and mandatory fields; "e invoicing uae" suggests 2026, deadline, fta and start date.
- **Money page:** `/services/custom-software-development`
- **Sibling links:** B14 (live: its e-invoicing H2) · A13 `indian-brands-launch-uae` (live) · C7 (Day 15) · C24 (Day 27)
- **First-party proof:** B14's analysis (ours); the ZAJEL case study (we designed the Dubai Customs portal ZAJEL's clients use and supported its development) as UAE government-facing work, said exactly that way and never as e-invoicing work; founder position: integrate with an Accredited Service Provider rather than rebuild tax logic. Original element: a readiness checklist for custom software and spreadsheet-run firms (data fields, identifiers, ASP connection, archiving).
- **Sources to research:**
  - UAE Ministry of Finance, "eInvoicing" (opened): https://mof.gov.ae/en/about-us/initiatives/einvoicing/ · lists Ministerial Decisions 243 and 244 of 2025, Ministerial Resolutions 56 and 66 of 2026 and Cabinet Decision 106 of 2025; the Peppol five-corner model with the FTA as the fifth corner; the PINT AE format.
  - Ministerial Decision No. 244 of 2025 (September 2025; opened): https://mof.gov.ae/wp-content/uploads/2025/09/Ministerial-Decision-No.-244-of-2025-on-the-Implementation-of-the-Electronic-Invoicing-System.pdf · pilot from 1 Jul 2026, voluntary adoption from the same date; businesses under AED 50 million appoint a provider by 31 Mar 2027 and go live on 1 Jul 2027; government entities by 31 Mar 2027 and 1 Oct 2027; B2C excluded for now.
  - Ministerial Resolution No. 66 of 2026 (file dated 14 May 2026; opened): https://mof.gov.ae/wp-content/uploads/2026/05/Ministerial-Resolution-No.-66-of-2026-Amending-Certain-Provisions-of-Ministerial-Resolution-No.-244-of-2025-Regarding-the-Implementation-of-the-Electronic-Invoicing-System-En-20260514.pdf · businesses with revenue of AED 50 million or more "appoint an Accredited Service Provider by 30 October 2026" (originally 31 Jul 2026) and go live on 1 Jan 2027. With the Ministry's programme deck (30 Jun 2026; opened): https://mof.gov.ae/wp-content/uploads/2026/06/UAE-eInvoicing-Programme-30June2026.pdf · a "targeted extension" from 31 Jul to 30 Oct 2026.
  - Cabinet Decision No. 106 of 2025 on violations and penalties (December 2025; opened): https://mof.gov.ae/wp-content/uploads/2025/12/Cabinet-Decision-Violations-and-Penalties-eInvoicing-final-version-en-8.12.25.pdf · AED 5,000 a month for not implementing or not appointing a provider on time; AED 100 per missing e-invoice or credit note, up to AED 5,000 a month; AED 1,000 a day for late notifications.
  - UAE Ministry of Finance, accredited service providers list (updated 2 Oct 2026; opened): https://mof.gov.ae/en/about-us/initiatives/einvoicing/einvoicing-accredited-service-providers-asps/ · 60 accredited and 6 pre-approved providers.
  - ZATCA, "Roll-out phases" (1 Sep 2026; opened): https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/Roll-out-phases.aspx · Saudi phase 2 runs in waves, each announced at least six months ahead (the thresholds are in an image: read them in a browser).
  - **Flags:** B14's line (appoint by 30 Oct 2026, live 1 Jan 2027, pilot from 1 Jul 2026) is correct since Resolution 66 of 2026; older pages that say 31 July are out of date. The post's main readers (under AED 50 million) have until 31 Mar 2027 to appoint a provider.
- **Who ranks today:** UAE vendors, accredited providers and advisory firms (Tally, ClearTax, Hawksford, Sovos, Cygnet, Basware); for "uae e invoicing requirements", the same mix. A plain-language checklist for small firms from a team that builds the software around invoicing is the opening.
- **H2 outline:**
  1. What is UAE e-invoicing, and who must join?
  2. What is the timeline, and what does missing it cost? (dated table by revenue band; the October 2026 extension; Cabinet Decision 106 of 2025)
  3. How does the five-corner Peppol model work?
  4. What must your ERP, CRM or custom software change?
  5. How do you choose an Accredited Service Provider?
  6. How does it compare with Saudi Arabia and Indian GST e-invoicing? (context)
  7. A readiness checklist
  8. Frequently asked questions
- **Why it does not compete:** B14 gives UAE e-invoicing two bullets inside an ERP comparison; this is the UAE guide and B14's H2 links here. Not tax advice: quote the Ministry of Finance and FTA.
- **Byline · category · refresh:** althameem-ali · crm-and-automation · year in title (by 15 Jan 2027). No client facts beyond ZAJEL as published.
- **Front matter:** `services: ["custom-software-development"]` · `industries: ["retail-ecommerce"]` (indexable pages only; never `app-development` or a noindex industry)

#### C24 · `outsource-software-development-india-uae` · Day 27

- **Title (47, renders with the suffix at 60):** Outsourcing Software Work to India From the UAE
- **Primary query:** "outsource software development to india" (UAE buyers) · **Intent:** how-to, commercial investigation
- **Secondary:** "outsource digital marketing to india" · "offshore web development india for uae" · "uae vat reverse charge mechanism" · "outsourcing software development company in india"
- **Demand:** "outsource software development to india" suggests "outsourcing software development company in india"; SEO-KEYWORDS' harvest has "outsource web development to india for uae business" and "outsource digital marketing to india" (P2, planned for a post).
- **Money page:** `/services/custom-software-development`; `/digital-marketing-agency-dubai` in the paragraph on marketing
- **Sibling links:** C11 (live: choosing a vendor) · B11 (live: costs) · C23 (live: e-invoicing) · C25 (Day 31: Arabic and English sites)
- **First-party proof:** the ZAJEL case study (a Dubai courier: the customs portal and app we designed with development support, the new website we built, IT support, reported by our team; the preview address is never printed); "UAE hours support for Gulf teams from our Calicut office" (`services.ts`, IT support); Tailor on Wheels (UAE) and Blaze Electromechanical (Doha) social work and Tea Today's Gulf identity (`/work`). Original element: a working-model table (overlap hours, communication, contracts, payments, VAT, data).
- **Sources to research:**
  - UAE Ministry of Finance, "Corporate Tax in the UAE" (2 Oct 2026; opened): https://mof.gov.ae/en/public-finance/tax/corporate-tax-in-the-uae/ · 0% up to AED 375,000 and 9% above, for financial years from 1 Jun 2023; withholding tax on payments to non-residents "at the rate of 0%".
  - UAE Ministry of Finance, "Value Added Tax (VAT)" (2 Oct 2026; opened): https://mof.gov.ae/en/public-finance/tax/value-added-tax-vat/ · 5% since 2018; mandatory registration at AED 375,000. Reverse charge on imported services sits in Article 48 of Federal Decree-Law No. 8 of 2017 (not opened; quote the FTA's guide).
  - UAE Government portal, "Data protection laws" (4 Dec 2025; opened): https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws · the PDPL (Federal Decree-Law No. 45 of 2021) in force from 2 Jan 2022, with cross-border transfer rules; its implementing regulations had not been issued as of March 2026 (Chambers, see C5).
  - India's side (not opened; verify each on the official site): export of services zero-rated under section 16 of the IGST Act, with a Letter of Undertaking in Form GST RFD-11; place of supply under section 13; RBI's period for realising export proceeds (nine months, possibly extended in 2025); whether SOFTEX forms still apply.
  - India-UAE treaties (not opened): the Comprehensive Economic Partnership Agreement in force from 1 May 2022; the Bilateral Investment Treaty signed on 13 Feb 2024 and in force from 31 Aug 2024. Quote the Ministry of Commerce and the Ministry of Finance.
  - Time: UAE UTC+4, India UTC+5:30, neither with daylight saving, so India is 1 hour 30 minutes ahead; the UAE's Saturday-Sunday weekend (see C22).
  - **Flags:** the RBI realisation period and any UAE VAT amendments from 1 Jan 2026 are the likeliest recent changes and are unverified. NASSCOM's export figures were from memory: use the latest strategic review.
- **Who ranks today:** US staffing firms and Indian development firms (1840 and Co, Net Solutions, Binmile, FDM, EngineerBabu, TatvaSoft); for "outsource digital marketing to india", agencies. All pitch US and UK buyers; the UAE buyer's view (VAT, 0% withholding tax, the 1.5-hour gap, data law) is unclaimed.
- **H2 outline:**
  1. Why do UAE companies outsource software and web work to India?
  2. What does it cost compared with the UAE? (link B11)
  3. How do time zones and working weeks line up? (India 1.5 hours ahead; the UAE's Saturday-Sunday weekend)
  4. What goes in the contract? (IP assignment, data transfers under UAE law, exit)
  5. How do VAT, GST and payments work? (UAE reverse charge and 0% withholding tax; India's zero-rated exports and LUT; realising payment)
  6. How do you run the project week to week?
  7. What are the red flags? (link C11)
  8. Frequently asked questions
- **Why it does not compete:** `/digital-marketing-agency-dubai` owns the India-bridge marketing intent ("marketing agency for dubai business from india"), so marketing gets one paragraph and a link; A13 covers Indian brands entering the UAE. This replaces the old §C slug `outsourcing-web-and-marketing-to-india-from-uae`.
- **Byline · category · refresh:** althameem-ali · playbooks · guide. **Consent:** ZAJEL, Tailor on Wheels, Blaze, Tea Today as published; add a register row.
- **Front matter:** `services: ["custom-software-development", "web-development"]` · `industries: []` (indexable pages only; never `app-development` or a noindex industry)

#### C25 · `arabic-english-website-design` · Day 31

- **Title (47, renders with the suffix at 60):** Arabic-English Website Design: An RTL Checklist
- **Primary query:** "arabic website design" · **Intent:** how-to, checklist
- **Secondary:** "bilingual website design" · "multilingual website design" · "rtl website design" · "arabic website examples"
- **Demand:** "arabic website" suggests design, examples and templates; "bilingual website" suggests design and examples; "multilingual website" suggests design and development; "rtl website" suggests design and templates.
- **Money page:** `/services/web-development`; `/services/ui-ux-design` and `/digital-marketing-agency-gcc` later
- **Sibling links:** C14 (live) · C24 (live) · A23 (live: bilingual packs follow the same type rules) · A13 (live)
- **First-party proof:** Tea Today's bilingual identity: English and Arabic wordmarks and café signage (`/work`). Original element: a dated public check of a sample of UAE business websites (the `lang` and `dir` attributes, separate Arabic URLs, hreflang), plus the RTL checklist. Do not name client sites as bad examples. No Arabic copy appears in the post until the native reviewer exists (PENDING #22); use English descriptions and screenshots.
- **Sources to research:**
  - W3C Internationalization, "Structural markup and right-to-left text in HTML" (undated; opened): https://www.w3.org/International/questions/qa-html-dir · `dir="rtl"` on the `html` element; "Do not use CSS to apply base direction"; `dir="auto"`, `bdi` and `dirname` for user content. With "Inline markup and bidirectional text in HTML" (undated; opened): https://www.w3.org/International/articles/inline-bidi-markup/
  - MDN, "CSS logical properties and values" (18 Nov 2025; opened): https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values · `margin-inline-start` and its kin follow the writing direction instead of left and right.
  - Google Search Central, "Managing multi-regional and multilingual sites" (10 Dec 2025; opened): https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites · "We don't use any code-level language information such as lang attributes"; separate URLs per language with hreflang; don't redirect people automatically by language.
  - Unicode, "UAX #9: Unicode Bidirectional Algorithm" (Unicode 18.0.0, 1 Sep 2026; opened): https://www.unicode.org/reports/tr9/ · directional isolates are preferred to embeddings.
  - Google Fonts (metadata read 4 Oct 2026): 57 of 1,950 families support Arabic, among them Noto Kufi Arabic, Cairo, Tajawal, Almarai and IBM Plex Sans Arabic; all eleven checked are SIL OFL 1.1.
  - W3Techs, "Usage statistics of content languages for websites" (4 Oct 2026; opened): https://w3techs.com/technologies/overview/content_language · English 49.5% of sites, Arabic 0.6%. With DataReportal, "Digital 2026: United Arab Emirates" (5 Nov 2025; opened): https://datareportal.com/reports/digital-2026-united-arab-emirates · 11.3 million internet users (99%); and "Digital 2026: Saudi Arabia" (8 Nov 2025; opened): https://datareportal.com/reports/digital-2026-saudi-arabia · 34.4 million (99%).
  - **Flags:** Google ignoring the `lang` attribute is confirmed. The UAE's rules on Arabic for businesses (the Constitution's Article 7; the 2012 Arabic Language Charter for federal bodies) were not verified: check them before saying anything about obligations. DataReportal's "2026" reports are dated November 2025.
- **Who ranks today:** design galleries (Dribbble, Behance, Pinterest, Creative Bloq) and translation firms; for "bilingual website design", small agencies and a translation-plugin blog. A builder showing the code-level checklist and a dated check of UAE sites is the opening.
- **H2 outline:**
  1. Does a Gulf business need an Arabic website?
  2. A language toggle or separate Arabic pages? (Google ignores the `lang` attribute: separate URLs and hreflang)
  3. What does right-to-left change in the layout?
  4. How do you set Arabic type for the web?
  5. Forms, numbers, dates and phone fields
  6. How did a sample of UAE sites handle it? (the check)
  7. Who writes and reviews the Arabic?
  8. The checklist
  9. Frequently asked questions
- **Why it does not compete:** the web and UI/UX pillars answer RTL in pitch FAQs only. This covers design and the mechanics of bilingual pages, not Arabic keyword research (the skip list holds Arabic SEO until a native specialist exists). It replaces the §G slug `arabic-english-bilingual-website-design-guide`.
- **Byline · category · refresh:** althameem-ali · websites-and-ecommerce · guide. **Consent:** Tea Today as on `/work`; add a register row.
- **Front matter:** `services: ["web-development", "ui-ux-design"]` · `industries: []` (indexable pages only; never `app-development` or a noindex industry)

### Cluster 6: Video, AI video and brand

Hubs: `/services/video-production`, `/services/ai-video-production` and `/services/branding`. Existing spokes: A16 Gulf short-form video, A20, A3, A24.

#### C26 · `ai-video-ads-vs-shoot` · Day 30

- **Title (53):** AI-Generated Video Ads or a Real Shoot? How to Choose
- **Primary query:** "ai generated video ads" · **Intent:** comparison, decision
- **Secondary:** "ai video vs real" · "ai generated product video ads" · "ai generated video ads examples" · "ai video ad price"
- **Demand:** "ai generated video ads" suggests examples, product video ads and commercials; "ai video vs" suggests real and reels video.
- **Money page:** `/services/ai-video-production`; `/services/video-production` and `/ai-videos` later
- **Sibling links:** A16 `short-form-video-formats-gulf` (live) · C18 (live) · C19 (live) · C27 (Day 32)
- **First-party proof:** `/ai-videos`: 15 AI films that play in full on the page, each labelled AI-made, including films for ZAJEL and Ynad Mount Resort (`ai-videos.ts`); Bosq's three 3D product films (case study: renders, not shoots); ReelsBuddy's public menu, a full video (presenter, script, shoot and edit) from ₹1,999 and a shoot only from ₹999 (ours; the founder's framing, 4 Oct 2026). Original element: a decision table (product truth, people, places, number of versions, budget, time) and our labelling rule.
- **Sources to research:**
  - MeitY, the IT Rules as amended (G.S.R. 120(E), 10 Feb 2026; opened as a PDF): https://www.meity.gov.in/static/uploads/2026/02/550681ab908f8afb135b0ad42816a1c9.pdf · synthetic content must carry a prominent visible label (or a spoken disclosure before audio) and permanent metadata where feasible; large platforms collect a declaration at upload; takedowns within 3 hours. In force from 20 Feb 2026 (MediaNama).
  - ASCI, "Guidelines for Responsible Labelling of Synthetically Generated Content in Advertising" (17 Sep 2026, effective three months after publication; opened as a PDF): https://www.ascionline.in/wp-content/uploads/2026/09/Guidelines-for-Responsible-Labelling-of-Synthetically-Generated-Content-in-Advertising.pdf · a label is mandatory for AI influencers, cloned likenesses and products that don't exist yet (for example, unbuilt housing); fake testimonials are banned even when labelled.
  - YouTube Help, "Disclosing use of altered or synthetic content" (undated; opened): https://support.google.com/youtube/answer/14328491 · disclose realistic synthetic content; beauty filters and clearly unreal scenes are exempt. With Meta Newsroom on AI labels (5 Apr 2024, updated 12 Sep 2024; opened): https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/ · "AI info" labels.
  - Google, "Gemini Developer API pricing" (updated 1 Oct 2026; opened): https://ai.google.dev/gemini-api/docs/pricing · Veo 3.1 $0.40 a second at 1080p and $0.60 at 4K; Veo 3.1 Fast $0.10 to $0.30; Veo 3.1 Lite $0.05 to $0.08.
  - OpenAI, "Sora 2" model page (opened): https://developers.openai.com/api/docs/models/sora-2 · "The Sora 2 models and Videos API were shut down on September 24, 2026."
  - US Copyright Office, "Copyright and Artificial Intelligence, Part 2: Copyrightability" (29 Jan 2025; opened): https://www.copyright.gov/newsnet/2025/1060.html · prompts alone don't make output protectable; human selection, arrangement and edits can be.
  - MediaNama on ANI v OpenAI (15 Sep 2026; secondary): https://www.medianama.com/2026/09/223-delhi-hc-openai-ani-case/ · the Delhi High Court refused ANI an interim injunction on 24 Jul 2026; the appeal is next heard on 5 Dec 2026.
  - **Flags:** four 2026 changes (India's labelling rule in February, Sora's API shutdown in September, the ANI ruling in July, ASCI's guideline in force from late December 2026, three months after its 29 September publication). The "AI disclosure on all Meta ads" claim appears only on agency blogs: don't use it.
- **Who ranks today:** AI video tool pages (VEED, InVideo, Zeely, Nextify, Admove) and one agency; for "ai video vs real", deepfake quizzes and news (Android Authority, NPR). Nothing covers India's rules or what each route really costs.
- **H2 outline:**
  1. What can AI video do well in 2026, and what can it not?
  2. When should you film for real? (products, people, premises)
  3. When do AI or 3D beat a shoot? (Bosq's renders, explainers)
  4. What do they cost? (Veo's per-second prices, dated; Sora's API closed in September 2026; ReelsBuddy's menu; time)
  5. Which labels and disclosures are required? (India's IT Rules since February 2026, ASCI's guideline from late December 2026, YouTube, Meta)
  6. Who owns an AI-made video?
  7. Can you mix real footage and generated scenes?
  8. Frequently asked questions
- **Why it does not compete:** the AI video pillar answers "When is AI video a better choice than a shoot?" in one FAQ, and `/ai-videos` is the showcase. This is the full decision guide SEO-V2 §5.4 #2 asked for ("AI video or a shoot?").
- **Byline · category · refresh:** althameem-ali · social-and-video · guide. **Consent:** ZAJEL, Ynad and Bosq as published; add a register row.
- **Front matter:** `services: ["ai-video-production", "video-production"]` · `industries: ["hotels-tourism", "retail-ecommerce"]` (indexable pages only; never `app-development` or a noindex industry)

#### C27 · `corporate-video-ideas-kerala-businesses` · Day 32

- **Title (43, renders with the suffix at 56):** Corporate Video Ideas for Kerala Businesses
- **Primary query:** "corporate video ideas" · **Intent:** ideas, informational
- **Secondary:** "company video ideas" · "corporate video concepts" · "creative corporate video ideas" · "business video ideas"
- **Demand:** "corporate video ideas" suggests business video ideas, company video ideas, corporate video concepts and creative corporate video ideas.
- **Money page:** `/services/video-production` (which owns "corporate video production calicut / kerala" as an H2)
- **Sibling links:** C26 (live) · C18 (live) · A16 (live)
- **First-party proof:** Evergreen (`/work`: videos including a 3D chair film), Bosq's 3D product films (case study), Skymark Reels (`/work`: presenter-led reels, destination explainers, an event film), Luxart's walkthrough reels (reported), ReelsBuddy's 50+ presenters (ours). Original element: 15 ideas, each with format, length, where it runs and a one-line brief.
- **Sources to research:**
  - Microsoft, FY25 Q4 earnings call (30 Jul 2025; opened): https://www.microsoft.com/en-us/investor/events/fy-2025/earnings-fy-2025-q4 · LinkedIn "video uploads increased over 20% this year". With the FY26 Q2 call (28 Jan 2026; opened): https://www.microsoft.com/en-us/investor/events/fy-2026/earnings-fy-2026-q2 · "30% growth in paid video ads" on LinkedIn.
  - Google India, "Helping Indian creators build thriving businesses on YouTube Shopping" (24 Sep 2026; opened): https://blog.google/intl/en-in/products/platforms/helping-indian-creators-build-thriving-businesses-on-youtube-shopping/ · 450 million+ logged-in Indian users searched for shopping content; shopping watch time up 55%.
  - Google India, "From bedroom studios to media enterprises" (29 Sep 2026; opened): https://blog.google/intl/en-in/products/platforms/from-bedroom-studios-to-media-enterprises-how-indian-creators-are-powering-the-orange-economy/ · Oxford Economics: YouTube's creator ecosystem added ₹18,000 crore to India's GDP in 2025.
  - IAMAI and Kantar, "Internet in India 2025" (29 Jan 2026; news coverage only) · 588 million Indians (61% of users) watched short video in 2025; find the report before quoting.
  - Wyzowl, "Video Marketing Statistics" (blocked; not opened): https://wyzowl.com/video-marketing-statistics/ · the writer pulls the current edition directly.
  - **Flags:** the LinkedIn figures come from Microsoft's earnings calls, not LinkedIn. No primary study on video in B2B buying was verified (Gartner blocked the session).
- **Who ranks today:** editing tools and stock libraries (Clipchamp, Storyblocks, PlayPlay) and agencies in Australia and the US; no India angle anywhere. Ideas mapped to Kerala sectors, with our own footage, is the opening.
- **H2 outline:**
  1. What is a corporate video for in 2026? (sales, hiring, trust)
  2. 15 corporate video ideas for Kerala businesses
  3. Which format for which platform? (LinkedIn, YouTube, Instagram, WhatsApp)
  4. How long should a corporate video be?
  5. How do you shoot founder, facility and customer stories well?
  6. When do presenter-led videos work? (the ReelsBuddy model)
  7. How do you brief a production team?
  8. Frequently asked questions
- **Why it does not compete:** the video pillar owns the commercial query, A16 covers Gulf short-form ad formats and B6 (planned) owns cost; this is ideas. The slug is kept from the old §C list.
- **Byline · category · refresh:** althameem-ali · social-and-video · evergreen. **Consent:** Evergreen, Bosq, Skymark and Luxart as published; add a register row.
- **Front matter:** `services: ["video-production"]` · `industries: ["construction-interiors", "education"]` (indexable pages only; never `app-development` or a noindex industry)

#### C28 · `brand-guidelines-examples` · Day 29

- **Title (53):** Brand Guidelines: What to Include, With Real Examples
- **Primary query:** "brand guidelines examples" · **Intent:** informational, template
- **Secondary:** "brand guidelines template" · "brand book examples" · "brand guidelines examples pdf" · "what to include in brand guidelines"
- **Demand:** "brand guidelines" suggests template, generator, examples pdf and examples; "brand guidelines template" suggests free download, figma and pdf; "brand book" suggests examples, template and pdf.
- **Money page:** `/services/branding`; `/case-studies/branding` in the examples section
- **Sibling links:** A3 (live) · A24 `rebrand-vs-refresh` (live) · C21 (live) · C20 (live)
- **First-party proof:** our brand studies: Tagus Global's master brand guidelines (a Saudi group), Clarix Education's brand book (its typeface is Raleway, per the founder), TBJ's brand book, Damascas and Ynad Mount Resort; Kursii's monogram and guidelines (`/work`). Never the Welt proposal (noindex, not a launched brand). Original element: a section-by-section template showing which example does each part well.
- **Sources to research:**
  - IP India, "Forms & Official Fees" for trade marks (undated; opened): https://ipindia.gov.in/pages/trade-marks/learn/forms-and-official-fees · application (TM-A) per class: ₹4,500 e-filed (₹5,000 on paper) for individuals, startups and small enterprises; ₹9,000 (₹10,000) for others.
  - W3C, "Web Content Accessibility Guidelines (WCAG) 2.2" (12 Dec 2024; opened): https://www.w3.org/TR/WCAG22/ · text contrast 4.5:1 (3:1 for large text); logos exempt; interface components 3:1.
  - SIL, "SIL Open Font License" (OFL 1.1, 26 Feb 2007; opened): https://openfontlicense.org/ · OFL fonts may be used in logos, print and the web, and bundled; modified versions may need a new name.
  - TDRA, "UAE Design System" (version 3.0, updated 26 May 2026; opened): https://designsystem.gov.ae/ · federal government websites must use it: a public example of guidelines in use.
  - MeitY and Digital India, the "Digital Brand Identity Manual" for Government of India websites (launched 18 Feb 2025; launch page opened, the manual itself is a JavaScript app): https://www.digitalindia.gov.in/photo_gallery/launch-of-dbim-and-1st-cio-conference/
  - **Flags:** no public brand manual was found for Kerala Tourism or Expo City Dubai. Use our own brand studies as the main examples.
- **Who ranks today:** brand-tool vendors (Looka, Frontify, Bynder, Vistaprint, HubSpot) and a LinkedIn post, all with Western examples; for "what to include in brand guidelines", vendors and a UK agency. Indian and Gulf examples, Indian trade mark costs and our own brand books are the opening.
- **H2 outline:**
  1. What are brand guidelines, and who uses them?
  2. What should brand guidelines include? (template)
  3. Five examples from our own work (what each document does well)
  4. How detailed should a small business's guidelines be?
  5. Digital rules: colour contrast, fonts and font licences
  6. Packaging, signage and social templates
  7. How do you protect the logo? (trade mark filing and IP India's fees)
  8. Frequently asked questions
- **Why it does not compete:** A3 lists guidelines as a deliverable with a price band; `/case-studies/branding` is the hub of studies (proof). This is the how-to and template.
- **Byline · category · refresh:** fidal-p suggested · branding-and-design · evergreen. **Consent:** brand studies as published; add a register row.
- **Front matter:** `services: ["branding", "packaging-design"]` · `industries: ["restaurants-cafes", "fmcg-food-brands"]` (indexable pages only; never `app-development` or a noindex industry)

---

## 6. Refresh, not new

Topics where an existing page should grow instead of a new post appearing. None of these changes `updated` unless something real changes (a link alone does not).

| Existing page | The refresh | Instead of |
|---|---|---|
| A4 `whatsapp-crm-guide` | Keep its pricing H2 current (Meta's 2026 rate cards, rupee billing); link C3 from "What should a WhatsApp CRM do on day one?" (Day 7) and C5 from its rules H2 (Day 16) | A "WhatsApp Business API pricing 2026" post, which would split A4's intent |
| A7 `click-to-whatsapp-ads-guide` | The planned "Cost" H2 when an approved CPL exists; link C3 (Day 7), C14 (Day 11) and C4 (Day 13) | A speed-to-lead post (xale.in already has two for education) |
| A11 `generative-engine-optimization-guide` | The planned refresh (Xale's verified results, Google's AI guide, the "rolling out" line; SEO-V2 §5.2 #11); its measure H2 links C15 (Day 25) and its llms.txt FAQ links C16 (Day 23), both kept short | Growing A11 into a measurement manual or an llms.txt explainer |
| A2 `website-development-cost-kerala` | A "What does a redesign cost?" H2 once price bands arrive (D11); link C14 (Day 11) | `website-redesign-cost-kerala` |
| A8 `meta-ads-vs-google-ads-kerala` | Link C13 (Day 8) and C4 (Day 13); its NRI section links C22 (Day 21). Google's 2026 changes go into B10 when it is written | A "Google Ads 2026 updates" post |
| A18 `education-admission-marketing-kerala` | The planned early-January refresh carries the 2027 intake dates and destination changes for study abroad; link C17 (Day 17) | A study abroad marketing post |
| A5 `real-estate-crm-kerala` | K-RERA advertising rules stay here and on the real estate page. Its RERA H2 should add the project QR code K-RERA has required beside the registration number in every advert since 1 Sep 2023 (C18's sources; the Kerala page already says it); link C18 (Day 19) | A RERA advertising post |
| A13 `indian-brands-launch-uae` | The planned Advertiser Permit section; link C23 (Day 12) and C24 (Day 27) | A permit explainer on `.in` (it belongs to `.ae` v2) |
| A22 `resort-direct-bookings-kerala` | The planned Wayanad section; its Instagram H2 links C19 (Day 28) | Growing that H2 into a social playbook |
| B14 `custom-erp-vs-odoo-zoho` | Its e-invoicing H2 links C23 (Day 12), its middle-path H2 links C9 (Day 9), a line links C7 (Day 15); re-check its UAE date line against C23's sources (§5, C23 flags); Odoo 20 shipped in September 2026 (C7's sources), so check that its Odoo links and plan names still hold | A second ERP comparison |
| B11 `custom-software-development-cost-india` | Briefing H2 links C11 (Day 6); build-or-buy links C9 (Day 9); the usage-fees bullet links C8 (Day 18); the platforms row links C10 (Day 20) | An "AI development cost" post |
| `/industries/real-estate` (money page, the lead's call) | Its FAQ "Do our property ads need RERA details?" names the registration number but not the QR code; one clause fixes it | Nothing new |
| `/services/ai-video-production` (money page, the lead's call) | Its disclosure FAQ names YouTube and Meta; India's IT Rules have required labels on synthetic content since February 2026, and ASCI's labelling guideline applies from late December 2026 (C26's sources) | Nothing new |
| `docs/launch/measurement-setup.md` (internal) | GA4 added a default "AI Assistant" channel in May 2026; note it beside our custom group when C15 is written | Nothing new |
| `/services/custom-software-development` (money page, the lead's call) | An "AI features and integrations" deliverable or H2 naming Xale AI, so the pillar can answer "ai automation company in kerala" and "ai integration" searches (seen in autocomplete on 4 Oct 2026) | An AI-automation post aimed at a service query, which posts must not target |
| `/digital-marketing-agency-kerala` and `/digital-marketing-agency-dubai` (money pages) | SEO-V2 §5.2 #12 already asks the Kerala page to link 2 posts and the Dubai page to link A13, A14 and A15: add B5 and C12 to the first, C24 to the second, on their days | Nothing new; it is the existing plan |

## 7. Considered and rejected

24 topics, with the reason. Old registry slugs are marked; §C and §G of `SEO-BLOG-PLAN.md` now say the same.

| Topic | Decision | Why |
|---|---|---|
| `custom-crm-development-cost-india` (old §C) | Dropped | B11 already answers "How much does a custom CRM cost in India?" in its FAQ and prices a CRM row; a second cost post would split the intent |
| `study-abroad-crm-guide` (old §C) | Dropped | xale.in (our own product: `/study-abroad-crm`, `/best-study-abroad-crm`, a features checklist, a pipeline template) and `/case-studies/xale` own it |
| `what-a-month-of-instagram-costs-kerala` (old §C) | Dropped | A cost intent that B8 (social media marketing cost) owns |
| `boost-post-vs-ads-manager` (old §C) | Merged into C13 | Same Meta-practice question; on its own it would be thin |
| `ad-film-production-process` (old §C) | Moved to §G | No India autocomplete for the phrase on 4 Oct 2026 ("ad film making" suggests courses, jobs and companies); the video pillar already lists its process |
| `website-redesign-cost-kerala` (old §C) | Moved to §G | Needs price bands (D11) and sits next to A2, which can take a redesign H2 |
| `packaging-design-cost-india` (old §C) | Moved to §G | Needs price bands |
| `website-development-cost-dubai` (old §C) | Moved to §G | For `marketlube.ae` once it is live |
| `speed-to-lead` (§G) | Dropped | xale.in has "speed to lead for education businesses" and "respond to meta leads in 60 seconds"; A4 and A7 cover response time for everyone else |
| AI voice agents and AI telecalling | Not a post | xale.in/ai-telecaller owns it; C1 gives voice one section and links there |
| Study abroad marketing in 2026 | Not a post | The education page owns "study abroad consultancy marketing" (an H2), the Skymark case study supports it, xale.in has 20+ consultancy guides, and A18's January refresh carries the 2027 changes |
| Customer portal guide | Not a post | Autocomplete for "customer portal" is login navigation (LIC, Bajaj, DTDC); the software pillar answers "What is a customer portal?" in its FAQ |
| Influencer marketing in Kerala | Not a post | Kerala autocomplete is commercial ("influencer marketing agency kerala"), which belongs to the social pillar; no first-party proof |
| Malayalam SEO | Not now | Weak demand ("seo malayalam" is tutorials), and a Malayalam guide needs a Malayalam author (§G) |
| Google Ads 2026 updates | Not now | B10 and A8 cover Google; revisit with B10 |
| Software development companies in Kerala (a list) | Blocked | The buying-guide pilot (§F) allows no third list before B4 and B5's 90-day data; C11 serves the same buyer without naming companies |
| Quick commerce listing guide | Not a post | No first-party proof, and the platforms' seller terms are not public |
| ERP implementation plan | Not now | B14's migration H2 covers it; revisit if B14 earns impressions for "erp implementation steps" |
| UAE Advertiser Permit explainer | Not on `.in` | A13's planned section and the Dubai page cover it; the explainer belongs to `.ae` v2 (SEO-KEYWORDS §2) |
| Saudi social media marketing (§G) | Not now | The Riyadh page is noindex for lack of Saudi proof |
| n8n vs Zapier vs Make | Not a post | A global developer comparison with no first-party proof |
| AI usage policy template for employees | Not a post | Real demand, but it supports no money page |
| YouTube marketing for Kerala businesses | Not now | No YouTube work we can name as ours (the Clarix case study names no video as ours) |
| Schema markup for local businesses | Not now | A10 and the SEO pillar cover the basics; C17 covers education structured data |

---

## 8. Write order and the daily publish schedule

### 8.1 Write order (dependencies)

A writer reads the briefs of the posts it links to, and those posts if they are written, so nothing is said twice. The founder asked for the posts to be prepared ahead, so ideally all 28 are drafted and approved before Day 1; if not, these waves keep every post ahead of its day.

| Wave | Posts | Why this order |
|---|---|---|
| W1, start now | C1, C11, C13, C9, C23, C17, C18, C16, C21 | They need no other new post written first, apart from three in-wave pairs the order already covers (C9 after C11, C18 after C13, C16 after C17); C1, C11, C13 and C9 publish in the first nine days and C23 is time-bound |
| W2, after W1 | C3 (needs C1), C2 (C1), C14 (C13), C7 (C23; reads the C8 and C6 briefs), C10 (C9, C11), C22 (C13, C18), C15 (C16), C20 (C21), C19 (C13) | Each builds on a W1 post it links |
| W3, after W2 | C4 (C2, C13, C14), C12 (C14), C8 (C1, C7; reads the C5 brief), C24 (C11, C23), C26 (C18, C19), C28 (C20, C21) | Posts that pull several siblings together |
| W4, last | C5 (C3, C4), C6 (C1, C3, C7, C8), C25 (C14, C24), C27 (C26, C18) | The cluster summaries and the posts that close a cluster |

Approval keeps pace with D10: the founder approves in writing, and the lead keeps four approved posts ahead of the schedule. Writers work in small batches (three or four at a time), not 28 at once.

### 8.2 The schedule: one post a day

Day 1 is the first publish day; the founder picks it. One new post a day. Wave 1 goes first because it is written and goes straight at the two founder goals: B13, B11 and B14 build the CRM and software pillars on days 1 to 3, and B5 goes live on day 5 together with the A12 refresh, whose new paragraph links B5.

**Release 15 (4 Oct 2026):** E1 `education-marketing-case-studies` (the education wave, SEO-BLOG-PLAN §C) publishes first, on 5 Oct, so the live schedule is this table one day later: this table's Day N is the release's day N + 1 (B13 on 6 Oct, C27 on 6 Nov), and E2 to E4 follow on 7 to 9 Nov. The dates live in each post's front matter and in SEO-BLOG-PLAN.md; `scripts/reslot-posts.mjs` rewrites both.

Columns: **Hold back** = sibling links written into the post that must stay out (or stay plain text) until that sibling is live; **Restore today** = older posts whose held link to today's post goes in today; **Add today** = links from live pages to today's post (older posts, and the hand-picked lists in `src/content/reading.ts`, which fail the build if they name a post that does not exist yet).

| Day | Post | Strengthens | Hold back until | Restore today in | Add today |
|---|---|---|---|---|---|
| 1 | B13 `scalable-crm-lessons-xale` | CRM pillar | B11 (Day 2), B14 (Day 3) | none | reading.ts: B13 into the CRM and software lists; A6 → B13; A4 → B13 |
| 2 | B11 `custom-software-development-cost-india` | Software pillar | B14 (Day 3) | B13 | reading.ts: B11 into the software list; A6 → B11; A5 → B11 |
| 3 | B14 `custom-erp-vs-odoo-zoho` | Software pillar | none | B13, B11 | reading.ts: B14 into the software list |
| 4 | C1 `ai-in-crm` | CRM pillar | C3 (Day 7), C2 (Day 10), C8 (Day 18) | none | B13 → C1 (reports H2); A6 → C1 (its AI features rows); reading.ts: CRM list |
| 5 | B5 `digital-marketing-agencies-kerala`, with the A12 refresh | Kerala page, home | none | none | A12 refresh (its new paragraph → B5); A1 → B5; Kerala page → B5 (SEO-V2 §5.2 #12). Only after the competitor accuracy and legal check; otherwise swap with the next day |
| 6 | C11 `how-to-choose-software-development-company` | Software pillar | C9 (Day 9), C10 (Day 20) | none | B11 → C11 (briefing H2); reading.ts: software list |
| 7 | C3 `whatsapp-ai-chatbot-business` | CRM pillar | C5 (Day 16), C8 (Day 18) | C1 | A4 → C3; A7 → C3; reading.ts: CRM list |
| 8 | C13 `meta-ads-updates` | Performance pillar | C14 (Day 11), C4 (Day 13) | none | A8 → C13; reading.ts: performance list |
| 9 | C9 `low-code-vs-custom-software` | Software pillar | none | C11 | B14 → C9 (middle-path H2); B11 → C9 (build-or-buy H2) |
| 10 | C2 `ai-lead-scoring` | CRM pillar | C4 (Day 13) | C1 | A9 → C2; A5 → C2 |
| 11 | C14 `landing-page-checklist` | Performance and web pillars | C4 (Day 13) | C13 | A2 → C14; A7 → C14; reading.ts: web list |
| 12 | C23 `uae-e-invoicing` | Software pillar, Gulf | C7 (Day 15), C24 (Day 27) | none | B14 → C23 (e-invoicing H2); A13 → C23 |
| 13 | C4 `offline-conversion-tracking` | Performance and CRM pillars | none | C13, C2, C14 | A9 → C4; A8 → C4; A7 → C4; reading.ts: performance list |
| 14 | C12 `digital-marketing-small-business-kerala` | Kerala page | none | none | A1 → C12; A12 → C12; A10 → C12; Kerala page → C12 |
| 15 | C7 `ai-in-erp` | Software pillar | C8 (Day 18), C6 (Day 22) | C23 | B14 → C7 |
| 16 | C5 `dpdp-compliance-checklist` | CRM pillar | none | C3 | B13 → C5 (access H2); A4 → C5 (rules H2) |
| 17 | C17 `seo-for-educational-institutions` | SEO pillar, education page | C16 (Day 23) | none | A18 → C17; A10 → C17; reading.ts: SEO and education lists |
| 18 | C8 `llm-integration-guide` | Software pillar | none | C1, C3, C7 | B11 → C8 (usage fees) |
| 19 | C18 `real-estate-video-marketing` | Real estate page, video pillar | C22 (Day 21), C26 (Day 30) | none | A5 → C18; A15 → C18; reading.ts: real estate, construction and video lists |
| 20 | C10 `pwa-vs-native-app` | Software and UI/UX pillars | none | C11 | B11 → C10 (platforms row); reading.ts: UI/UX list |
| 21 | C22 `how-to-target-nris-facebook-ads` | Kerala page, GCC page | none | C18 | A8 → C22 (NRI H2); A21 → C22 (Gulf NRI section); reading.ts: real estate list |
| 22 | C6 `ai-agents-for-business` | Software pillar | none | C7 | B13 → C6 (automations H2); reading.ts: software list |
| 23 | C16 `llms-txt-guide` | SEO pillar | C15 (Day 25) | C17 | A11 → C16 (llms.txt FAQ) |
| 24 | C21 `fssai-labelling-requirements` | Packaging pillar, FMCG page | C20 (Day 26), C28 (Day 29) | none | A23 → C21; A3 → C21; reading.ts: packaging and FMCG lists |
| 25 | C15 `track-ai-traffic-ga4` | SEO pillar | none | C16 | A11 → C15 (measure H2); A10 → C15 (tracking H2) |
| 26 | C20 `how-to-start-a-food-brand` | FMCG and retail pages, e-commerce | C28 (Day 29) | C21 | A19 → C20; A23 → C20; reading.ts: FMCG, retail (with C13 and C14), e-commerce and packaging lists |
| 27 | C24 `outsource-software-development-india-uae` | Software pillar, Dubai page | C25 (Day 31) | C23 | A13 → C24; Dubai page → C24 (with the A13, A14 and A15 links SEO-V2 §5.2 #12 asks for) |
| 28 | C19 `hotel-social-media-marketing` | Hotels page, social pillar | C26 (Day 30) | none | A22 → C19 (Instagram H2); A20 → C19; reading.ts: hotels and social lists |
| 29 | C28 `brand-guidelines-examples` | Branding pillar | none | C21, C20 | A3 → C28; A24 → C28; reading.ts: branding and FMCG lists |
| 30 | C26 `ai-video-ads-vs-shoot` | AI video pillar | C27 (Day 32) | C18, C19 | A16 → C26; reading.ts: AI video list (replaces its stopgap picks); `/ai-videos` intro → C26 (page copy, the lead's call) |
| 31 | C25 `arabic-english-website-design` | Web and UI/UX pillars, GCC page | none | C24 | A23 → C25; A13 → C25; reading.ts: web and UI/UX lists |
| 32 | C27 `corporate-video-ideas-kerala-businesses` | Video pillar | none | C26 | A16 → C27; reading.ts: video and AI video lists |

Of the 83 sibling links between scheduled posts, 55 point to posts already live on the day they publish; 28 are held back and restored on the listed day. On days 2 and 3 the held links are wave 1's own cross-links (B13, B11 and B14 link each other).

**If the order changes** (a post is not approved in time, or B5's check is not done by Day 5): move the next post up, and recompute the two link columns from the briefs' sibling lists. The rule never changes: a post goes live only with links to posts that are already live.

**Two posts carry dates.** C23: the largest UAE firms (revenue of AED 50 million or more) must appoint a provider by 30 Oct 2026, and Day 12 falls on or before that date only if Day 1 is 19 Oct or earlier. C5: DPDP Rule 4 (consent managers) applies from 13 Nov 2026, and Day 16 falls on or before it only if Day 1 is 29 Oct or earlier. If Day 1 is later, either move them up or open each post with the next deadline (31 Mar 2027 for UAE firms under AED 50 million; May 2027 for the DPDP duties).

**Also in the queue, not in the table:** B1 and B3 (drafts awaiting approval; B1 needs the 9 Oct PageSpeed numbers) can take any day once approved, which adds a day each; B2 publishes with month 1 of the relaunch log and B4 waits for days 61 to 90 (SEO-V2 §5.2, §5.3). The A21 Diwali patch (approve by 25 Oct or drop) and the A13 Gulf-season patch are updates to live posts and ride along on any day.

**Why one a day works here.** Each post gets its own preview check and approval, its own indexing request and IndexNow ping, its own founder LinkedIn post (PRACTICES §4: distribution is part of publishing), and its inbound links on the day it goes live. Search Console then shows each post's first impressions separately, so a post that does not take can be fixed before the next one in its cluster. And it keeps SEO-V2 §6's rule manageable: in this table every new post gets at least three links from other pages within a week of going live (its own day's additions plus sibling posts published in the following seven days).

---

## 9. Publishing notes

### 9.1 Held links and the validator

`scripts/routes.json` now lists all 28 planned slugs, so a draft that links a sibling validates. The same list means `node scripts/validate-posts.mjs` cannot catch a live post linking a post that is not live yet; that link would 404 on marketlube.in. Until the validator changes, the Day N table is the control: on each publish day, check every `/blog/` link in the post against what is live. **Suggested guard (the lead's call, not done here):** in `validate-posts.mjs`, accept a `/blog/<slug>` link only if `src/content/blog/<slug>.md` exists. Posts reach `main` one a day, so on `main` that check fails any link to an unpublished post, while the `posts/wave2` branch (where every draft exists) still validates.

### 9.2 Every publish day

1. Set `date` to the day; hold back the links in the "Hold back" column; restore the links in "Restore today"; add the links in "Add today", including `reading.ts` lines for this post only. Wave 1 needs this too: commit `11c130a` added the B11, B13 and B14 cross-links and their `reading.ts` lines together, so split them across days 1 to 3 as the table shows.
2. Add the post's `CONSENT-REGISTER.md` row if its brief says so.
3. Run the validator, `node scripts/check-dashes.mjs`, then the build and the lint as usual.
4. After the release: IndexNow for the new URL and the pages that gained links, a Search Console indexing request, and the founder's LinkedIn post.

### 9.3 Hand-picked related reading after Day 32

Proposed end state of `src/content/reading.ts` (each line changes on or after the day of every post it names; the most useful post first):

| Page | Posts |
|---|---|
| `crm-development` | `scalable-crm-lessons-xale`, `ai-in-crm`, `whatsapp-ai-chatbot-business`, `zoho-crm-vs-custom-crm` |
| `custom-software-development` | `custom-software-development-cost-india`, `how-to-choose-software-development-company`, `custom-erp-vs-odoo-zoho`, `ai-agents-for-business` |
| `performance-marketing` | `meta-ads-vs-google-ads-kerala`, `meta-ads-updates`, `offline-conversion-tracking` |
| `seo` | `local-seo-calicut-google-map-pack`, `generative-engine-optimization-guide`, `seo-for-educational-institutions` |
| `web-development` | `website-development-cost-kerala`, `landing-page-checklist`, `arabic-english-website-design` |
| `ui-ux-design` | `pwa-vs-native-app`, `arabic-english-website-design`, `website-development-cost-kerala` |
| `ecommerce-development` | `shopify-vs-woocommerce-india`, `how-to-start-a-food-brand`, `website-development-cost-kerala` |
| `social-media-marketing` | `hotel-social-media-marketing`, `instagram-marketing-restaurants-kerala`, `short-form-video-formats-gulf` |
| `video-production` | `corporate-video-ideas-kerala-businesses`, `real-estate-video-marketing`, `short-form-video-formats-gulf` |
| `ai-video-production` | `ai-video-ads-vs-shoot`, `short-form-video-formats-gulf`, `corporate-video-ideas-kerala-businesses` |
| `branding` | `branding-cost-india`, `brand-guidelines-examples`, `rebrand-vs-refresh` |
| `packaging-design` | `fssai-labelling-requirements`, `packaging-design-kerala-gulf`, `how-to-start-a-food-brand` |
| industry `real-estate` | `real-estate-video-marketing`, `real-estate-crm-kerala`, `how-to-target-nris-facebook-ads`, `real-estate-lead-generation-dubai` |
| industry `education` | `education-admission-marketing-kerala`, `seo-for-educational-institutions`, `whatsapp-crm-guide`, `click-to-whatsapp-ads-guide` |
| industry `hotels-tourism` | `resort-direct-bookings-kerala`, `hotel-social-media-marketing`, `local-seo-calicut-google-map-pack` |
| industry `retail-ecommerce` | `how-to-start-a-food-brand`, `shopify-vs-woocommerce-india`, `landing-page-checklist`, `meta-ads-updates` |
| industry `fmcg-food-brands` | `how-to-start-a-food-brand`, `fssai-labelling-requirements`, `packaging-design-kerala-gulf`, `brand-guidelines-examples` |
| industry `construction-interiors` | `real-estate-video-marketing`, `real-estate-crm-kerala`, `click-to-whatsapp-ads-guide` |
| home | unchanged, or `digital-marketing-small-business-kerala` in place of `whatsapp-crm-guide` (the lead's call) |

IT support still has no post; the other industry lists stay as they are.

### 9.4 What this plan does not decide

Price bands (B6 to B9 still wait for D11), whether Xale's AI features on xale.in may be quoted (founder), the validator guard (§9.1), money-page copy changes (§6), and Day 1's date.
