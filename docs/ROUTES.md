# Route Map — every URL, its job, and its SEO contract

Conventions (from SEO research):
- **Hybrid depth**: flat money pages, one shallow level for collections. Max 2–3 URL segments, ≤60 chars.
- **Slugs**: lowercase, hyphens, keyword-bearing, no dates, no stop words. Never change a slug without a 301.
- **Every route** ships: unique `<title>` ≤60ch, unique meta description 140–160ch ending in a soft CTA, exactly **one H1**, self-referencing canonical, OG image (dynamic via `next/og` for dynamic routes), server-rendered JSON-LD.
- Title formula: `[Primary keyword / outcome] | Marketlube` — keyword-first, brand-last (NoGood/WAC pattern). Homepage is the exception (brand-first).

## Core pages

| Route | H1 (draft) | Title (draft) | Schema | Notes |
|---|---|---|---|---|
| `/` | Result-oriented marketing for brands across India & the Gulf | Marketlube — Result-Oriented Marketing Agency, Calicut | Organization + WebSite | Rotating-question hero ABOVE the static H1 (see DESIGN-SYSTEM §6). Sections: hero → client logo marquee → stat counters (59 projects · 23 clients · ₹12Cr+ · 96%) → services grid (6 cards) → featured work (3 case cards, metric-led) → process (4 steps) → testimonial strip → blog teasers (Phase 4) → CTA band |
| `/about` | The no-nonsense marketing team in Calicut | About Marketlube — No-Nonsense Marketing Agency in Calicut | AboutPage + Organization | Story ("HiLite Business Park → India & Gulf"), founder-led scarcity copy (Obys pattern), team faces + LinkedIn, stats strip, awards/press when available. Owns the Kerala story as a scale narrative (WAC pattern) |
| `/contact` | Let's talk about your growth | Contact Marketlube — Marketing Agency in Calicut, Kerala | ContactPage + LocalBusiness | Form (name, **email required**, **phone/WhatsApp optional**, brand, budget band, service interest, message) → Resend; WhatsApp deep link; email; phone; map embed (HiLite Business Park — verify pin!); "what happens next" 3 steps; response-time promise. Multi-channel stack = NEXA pattern |
| `/results` | Numbers we're proud of | Marketing Results & Client Outcomes \| Marketlube | WebPage + AggregateRating (if genuine reviews) | Aggregate proof page: headline stats with count-up, testimonial wall (see CLIENTS-MOCK-DATA mock-data policy; real quotes = name + title + company + photo, verified copy, unlike TCL), industries covered, links into every case study. The "prove it" page |
| `/privacy-policy`, `/terms` | Privacy Policy / Terms of Service | Privacy Policy \| Marketlube etc. | WebPage | Indexable, in `sitemap-pages.xml`, linked from footer. Cover DPDP (India) + PDPL (UAE) basics and the analytics/consent disclosure |

## Services (6 pages + hub)

Bidirectional linking contract: each service page embeds 2–4 relevant case-study cards; each case study body-links back to its service pages with keyword anchors. Each service page: pain-point intro (answer capsule) → what's included → process → proof (case cards + stat tiles) → FAQ (5–8 Q&As, Q&A format kept for AI citation; no FAQ rich-result expectation) → CTA.

| Route | Primary keyword target |
|---|---|
| `/services` | marketing services / digital marketing agency services — hub linking all 6 + featured work per service. Schema: CollectionPage + ItemList |
| `/services/performance-marketing` | performance marketing agency |
| `/services/social-media-marketing` | social media marketing agency |
| `/services/branding` | branding agency |
| `/services/video-production` | video production company calicut |
| `/services/web-development` | website development company (tailored brand websites) |
| `/services/lead-management-software` | lead management software / CRM for SMBs — positioned product-style with named offering (NEXA "productized" pattern; consider branding it e.g. "LeadLube") |

Schema per service page: `Service` (provider → Organization `@id`, `areaServed`: **IN, AE, SA, QA, OM, BH, KW** — the one canonical country set, same as Organization) + `BreadcrumbList` + FAQ content.

## Work / client pages (the proof engine)

| Route | Purpose |
|---|---|
| `/work` | Filterable index (filters: service, industry — client-side with canonical to `/work`, no parameter soup). Every card = client + industry chip + **one big metric** (NoGood: never show work without a number). Numbered-row layout option (Obys) with a metric column. Schema: CollectionPage + ItemList |
| `/work/[client]` | One page per client. Template + mock data: [CLIENTS-MOCK-DATA.md](CLIENTS-MOCK-DATA.md). H1 = quantified outcome ("How Nexbuild booked 1,400 qualified leads in 6 months"), not the client name. Schema: `Article` (+ `about` → client Organization, `mentions` → Service entities) + BreadcrumbList |

Launch set: 8 mock clients. Later: split multi-service clients into per-channel studies (`/work/[client]-seo`) to multiply proof surface (WAC/NoGood pattern).

## Location pages (dual-market local SEO)

Not a site split, no hreflang at launch — substantive service-area pages (research §3): unique 500+ word copy, market-specific client logos/case links, local testimonials, market context, FAQ, map where a real office exists.

| Route | Market | Notes |
|---|---|---|
| `/digital-marketing-agency-calicut` | Kerala home market | Ties to Calicut GBP (the local-pack asset). LocalBusiness/ProfessionalService schema with real NAP + geo, `parentOrganization` → Org |
| `/digital-marketing-agency-dubai` | Gulf beachhead | No fake Dubai NAP (no GBP without a real address) — `areaServed` schema + Gulf case studies + AED context + UAE phone if available |

Backlog: `-sharjah`, `-abu-dhabi`, `-saudi-arabia` variants once Dubai page proves out (Haris&Co runs this matrix; we out-execute with SSR + schema).

## Blog (Phase 4, structure reserved from day 1)

| Route | Notes |
|---|---|
| `/blog` | Hub. Title: "Marketing Insights for India & Gulf Brands \| Marketlube". Schema: CollectionPage + ItemList |
| `/blog/[slug]` | **Flat slugs** — recategorizing never breaks URLs. `Article` schema, author `Person` with job title, dates visible, ToC anchors, related posts, body-links to service pillar |
| `/blog/category/[category]` | 4 categories mapped 1:1 to service lines: `performance-marketing`, `social-media`, `branding-creative`, `web-and-seo`. Unique intro copy per category (rankable hubs, not thin archives) |
| `/blog/page/[n]` | Real `<a>` pagination, self-referencing canonicals (never canonical to page 1), unique title suffix "— Page 2" |

## System routes

| Route | Notes |
|---|---|
| `/admin` | Payload CMS (Phase 4). `noindex`, blocked in robots.txt |
| `/sitemap.xml` | Segmented index → `sitemap-pages.xml`, `-services.xml`, `-work.xml`, `-blog.xml`, `-locations.xml` (WAC pattern; ~34% faster discovery). Real `lastmod` only on true changes |
| `/robots.txt` | Allow all + GPTBot/PerplexityBot/ClaudeBot (AI referrals are a real 2026 channel). Sitemap directive. Disallow /admin |
| `/llms.txt` | Cheap, increasingly conventional |
| `/opengraph-image` + per-route | `next/og` ImageResponse, 1200×630, text in center 1080×600 safe zone, big type |
| `404` | Custom, on-brand, links to /work + /services + /contact |
| Redirects | `www.marketlube.in/*` → 308 → `marketlube.in/*` (flip of current setup — confirm). `/portfolio`, `/works`, `/case-studies` → 301 → `/work` (the client's own words for this section — reserve the aliases). Old hash anchors (`/#service` etc.) need nothing — they were never real URLs |

## Deliberately NOT building (yet)

- `/pricing` — budget bands captured in the contact form instead; publish qualification signals ("meaningful results within 90 days" style) on /contact and service pages (NoGood pattern) without a rate card.
- `/team`, `/awards`, `/testimonials` — folded into /about and /results until there's enough content to stand alone.
- `/careers` — Phase 5.
- `/industries/[vertical]` — Phase 5, after real case studies exist to populate them (NEXA converts well with these; empty vertical pages would be doorway-thin).
- Arabic locale / `/ae/` variants + hreflang — only when genuinely different regional content exists (75% of hreflang deployments are broken; don't join them).
