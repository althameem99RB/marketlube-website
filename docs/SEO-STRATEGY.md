# SEO Strategy — technical contract for the build

Context: the current site has **one indexed page titled "Market Lube"**. Direct competitor harisand.co is a client-rendered SPA with no case-study URLs and a 7-month-dead blog. Rendering HTML on the server with correct metadata already beats both; this doc is how we go further.

## 1. Rendering & indexing fundamentals

- **Everything crawlable is server-rendered** (SSG/ISR preferred, SSR where needed). AI crawlers don't reliably execute JS — all commercial copy must be in initial HTML (this is also the GEO/AI-search requirement).
- **Answer capsule** on every money page: 2–3 sentence server-rendered block right under the H1 stating who/what/where ("Marketlube is a result-oriented marketing agency in HiLite Business Park, Calicut, serving brands across India and the Gulf…") — the snippet LLMs and featured-snippet extraction lift verbatim.
- Canonical host: **apex `marketlube.in`**, `www` 308→apex. Next.js does NOT auto-inject canonicals — `alternates.canonical` in `generateMetadata` on **every** route, self-referencing.
- ISR for case studies/blog (revalidate on publish), static for evergreen pages.

## 2. Metadata contract (per route type)

- Static `metadata` export for stable pages; `generateMetadata` for `/services/[slug]`, `/work/[client]`, `/blog/[slug]`, categories. **Unique title + description per dynamic route** — the #1 Next.js SEO failure (Schbang ships hundreds of pages titled "Schbang"; WAC forgot its homepage H1 — we do neither).
- Title ≤60ch, keyword-first brand-last; meta description 140–160ch stacking one proof point + soft CTA (WAC: "…Read case study now!").
- Exactly one H1/page, keyword-bearing (not brand poetry — NoGood's h1 mistake), correct H2/H3 hierarchy.
- Dynamic OG images via `next/og` `ImageResponse`: 1200×630, text/faces inside center 1080×600, big high-contrast Geist type on blue mesh, per case study = client + headline metric; per post = title + category.

## 3. JSON-LD stack (inline `<script type="application/ld+json">` in SERVER components — never lazy client scripts, WAC's mistake)

| Type | Where | Key fields |
|---|---|---|
| `Organization` | Homepage, `@id` referenced site-wide | name, logo, `sameAs` (Instagram, LinkedIn, GBP), founder, foundingDate, `areaServed` (IN, AE, SA, QA, OM, BH, KW) |
| `ProfessionalService` (LocalBusiness) | Location pages + /contact | Real NAP (HiLite Business Park P1, 4th Floor), `geo`, openingHours, `parentOrganization` → Org `@id`. Calicut only — **no fake Dubai NAP** |
| `Service` | Each `/services/*` | serviceType, provider → Org, areaServed |
| `Article` | `/work/[client]` + `/blog/[slug]` | headline (metric-led), author `Person` (name + jobTitle), dates, image; case studies add `about` → client Org, `mentions` → Service. (No `CaseStudy` type exists — `Article` is correct) |
| `BreadcrumbList` | Everything below top level | Still renders in SERPs; cheap win |
| `WebSite` | Homepage | **No SearchAction** — sitelinks searchbox dead since Nov 2024 (Schbang ships a malformed one; skip entirely) |
| FAQ content | Service + location pages | Keep the Q&A **format** (highest AI-citation extraction rate); FAQ *rich results* are gone — expect zero SERP treatment, add markup harmlessly if trivial |
| `Review`/`AggregateRating` | Only with genuine on-page reviews | Never fabricate (WAC's 4.6/249 pattern only if real) |

## 4. Sitemaps, robots, discovery

- `sitemap.ts` → **sitemap index**: `sitemap-pages.xml`, `-services.xml`, `-work.xml`, `-locations.xml`, `-blog.xml` (segment = ~34% faster discovery + per-section Search Console debugging). `lastmod` only on real content changes. No dev/test URL leaks (harisand leaks `/chatsection`; NEXA leaks `/test-bosch`; Schbang leaks `/work-copy` — lint the sitemap in CI).
- `robots.ts`: allow all; **explicitly allow GPTBot, PerplexityBot, ClaudeBot** (AI referrals are a real agency channel in 2026); disallow `/admin`; Sitemap directive.
- `llms.txt` at root: one-page brand summary + key URLs.
- Search Console + Bing Webmaster from day 1; submit segmented sitemaps.

## 5. Content architecture

### Internal linking (highest-ROI item in the research)
- **Service ↔ case study, bidirectional, in body copy** with keyword anchors: every case study links its 1–3 delivering services ("our performance marketing service"); every service page embeds 2–4 case cards. Documented cases of pages moving position 6–10 → top 3 on this alone. Links high in the content, not footer-buried.
- Case studies and posts both link laterally (related items) and up to their pillar. The **service page is the authority sink** of each cluster.
- Fat-footer sitewide (NoGood pattern), keeping main nav ≤6 items (WAC pattern). Footer contents: all 6 services · both locations · featured work links · About · Results · Blog (Phase 4) · Contact · Privacy/Terms · socials + WhatsApp. This is also the mobile fallback for anything not in the 5 tabs.

### Blog: hub-and-spoke (Phase 4)
- 4 pillars mapped 1:1 to service lines; each pillar page 2,500–4,000 words with anchored ToC, linking to every spoke early; spokes link back up top + laterally + to the matching **service page**.
- Categories: `performance-marketing` · `social-media` · `branding-creative` · `web-and-seo` — hub pages with unique intro copy.
- Launch set (10–12 posts, dual-market keywords):
  1. Digital marketing cost in Kerala: real 2026 numbers *(pillar spoke)*
  2. Performance marketing vs. boosting posts: where SMB ad money actually goes
  3. How Gulf D2C brands should split budget between Meta & Google
  4. Instagram marketing for Kerala restaurants: a playbook
  5. Lead management: why 40% of your leads die in WhatsApp *(→ lead-management-software service)*
  6. Website redesign checklist for brands in the UAE
  7. Local SEO for Calicut businesses: ranking in the map pack
  8. What "result-oriented marketing" actually means (positioning piece)
  9. Branding on a budget: what to fix before you spend on ads
  10. Video content that sells in the Gulf market: formats that work
  11. Monthly recap series: "Shipped this month at Marketlube" (Schbang's momentum pattern)
  12. "Best digital marketing agencies in Calicut" listicle including ourselves (Haris&Co's PR/SEO play)
- Cadence target 2/week; author entities with names + job titles + photos; visible dates; ToC anchors.
- Claim an emerging keyword early (NoGood owned "AEO"): candidate — **"AI-search-ready marketing (GEO) for Indian & Gulf brands"**.

### Case-study SEO
- The case study IS the long-tail landing page: target "[service] case study", "[industry] marketing case study [city]" patterns. **Metric in title + H1** ("How we 3.4×'d FitFuel's revenue with performance marketing"). Numbers in titles win citations.
- `/work` filters client-side with canonical to `/work` — no indexable parameter soup. Real crawlable filter URLs only if/when industry pages ship (Phase 5).

## 6. Local SEO (dual market)

- **Calicut GBP is the #1 local asset**: verify at HiLite Business Park, category "Marketing agency", link to `/digital-marketing-agency-calicut` (not homepage), NAP byte-identical across site/schema/GBP, weekly posts, review pipeline from happy clients.
- Kerala citations (Justdial, Sulekha, IndiaMART) + Gulf citations without GBP (UAE Yellow Pages, Dubai Chamber directory, Clutch/GoodFirms with UAE tags).
- Location pages must be **provably local** (unique copy, market client logos, local testimonials, market pricing context) — post-March-2024 doorway detection suppresses thin geo pages.
- hreflang: **none at launch** (no equivalent alternate pages exist). Revisit only with true `/ae/` variants; generate programmatically via `alternates.languages`, never hand-write.

## 7. Performance contract (Core Web Vitals as SEO)

Targets (p75, mobile CrUX): **LCP ≤ 2.0s · INP ≤ 200ms · CLS ≤ 0.05** (stricter than Google's 2.5/200/0.1 — an agency's site is its portfolio).

- Hero = server-rendered static text (the LCP element), CSS-only animation; Motion hydrates post-paint. No hero image LCP dependency — text + CSS mesh.
- JS budget ≤150KB gz initial per route: `LazyMotion` (~15KB max), `next/dynamic` below-fold animated sections, zero jQuery/legacy (Schbang ships 4 GSAP + 3 jQuery versions — the cautionary tale).
- INP: compositor-only animations (transform/opacity), clear `will-change` after use, scroll effects via motion values not React state.
- CLS: reserved space for rotating hero questions (fixed min-height), `next/image` explicit dims, `next/font` with fallback metrics, no post-hydration layout mounts.
- Fonts: 2 files max (Geist var + Geist Mono var), self-hosted, `display: swap`.
- Images: AVIF via next/image + Cloudinary `f_auto,q_auto`; videos poster + lazy + muted; HLS if hero video ever needed (WAC pattern) — not planned.
- CI: Lighthouse CI on every PR failing under 95; `@next/bundle-analyzer` watch.

## 8. Measurement & iteration

- GA4 (conversions: form submit, WhatsApp click, tel click, ≥3 case studies viewed) · Meta Pixel · Microsoft Clarity (one tag, real project ID — harisand ships a placeholder ID) · Vercel Speed Insights (field CWV).
- **Consent management (Phase 2, required):** lightweight self-built banner (≤5KB, counts against the JS budget) wired to **Google Consent Mode v2**; GA4/Pixel/Clarity load only after consent. India DPDP Act + UAE PDPL both apply to this audience. Consent state honored server-side for any future personalization; disclosure lives in `/privacy-policy`.
- UTM discipline on all social/ads links into the site.
- Quarterly: Search Console query mining → new spokes/locations; sitemap lint; broken-link crawl.

## 9. Launch checklist (cutover from old site)

1. Fix or remove the old site's mis-copied service cards immediately (pre-launch reputational risk).
2. DNS/host cutover, `www`→apex 308, HTTPS everywhere.
3. Verify Search Console (both properties), submit sitemap index.
4. GBP: point website field to `/digital-marketing-agency-calicut`.
5. Confirm the map pin (competitor audit found harisand's Kerala office pinned in Dubai — check ours).
6. Social profiles: bio links → new URLs; consistent "Marketlube" (one word) everywhere — the old title tag says "Market Lube".
7. Crawl with Screaming Frog: 0 broken links, 0 missing titles/descriptions, 1 H1/page.
8. `site:marketlube.in` monitoring weekly for the first month.
