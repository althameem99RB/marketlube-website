# Client Pages — template, data model, and mock data

The client pages are the site's proof engine and its biggest SEO surface. Pattern synthesized from WAC (162 case pages, Objectives→Challenges→Solution→Results), NoGood (metric-led cards, fixed template, named testimonial + squad), Schbang (outcome-first titles), NEXA's gap (zero metrics — our differentiation).

## ⚠️ Mock-data policy

Launch mocks use **fictional brands**. The old site's Cloudinary library shows real clients (skymark, protienNut, kursii, hiline, the tea-brand set, 16 videos…) — but publishing *invented numbers against real client names* would be a false claim. So:
- Phase 1 ships 8 fictional case studies, clearly plausible, structurally identical to real ones.
- As each real client approves their numbers, swap a data file + assets. URL slug changes get 301s.
- Real aggregate stats (59 projects, 23 clients, ₹12Cr+, 96%) can be used from day 1 — they're Marketlube's own claims.
- **Logo marquee (homepage/hero):** real client logos are factual "worked with" claims — collect permission from the 23 real clients and use those from day 1 (grayscale, color on hover). Until permissions land, use grayscale wordmarks of the fictional mock brands so logos and case studies always agree; never mix real logos with fictional metrics.
- **Testimonials:** mock phase = fictional quotes attributed to the fictional brands, rendered with initials-avatars — **no AI-generated face photos, no real-person names**. Swap in real verified quotes (name + title + company + photo, copy approved by the client) as they're collected; `AggregateRating` schema only once reviews are real.

## 1. Data model (`src/content/clients/*.ts`, typed)

```ts
type CaseStudy = {
  slug: string;                    // /work/[slug] — keyword-bearing, stable
  client: string;                  // display name
  headline: string;                // H1 — quantified outcome, NOT the client name
  industry: Industry;              // 'd2c' | 'real-estate' | 'healthcare' | 'f-and-b' | 'education' | 'retail' | 'automotive' | 'jewellery'
  market: 'india' | 'gulf' | 'both';
  services: ServiceSlug[];         // links back to /services/* (bidirectional contract)
  timeframe: string;               // "6 months", "90 days"
  summary: string;                 // answer capsule, 2–3 sentences, server-rendered
  metrics: Metric[];               // 3–4 headline numbers
  challenge: string;               // markdown
  approach: { title: string; body: string }[];   // numbered methodology (3–5 steps)
  results: string;                 // markdown narrative around the metrics
  charts: ChartSpec[];             // data for code-rendered ResultChart mockups
  testimonial?: { quote: string; name: string; role: string; avatar?: string };
  squad?: string[];                // team members who did the work (NoGood pattern; add later)
  gallery: MediaAsset[];           // device mockups, creatives
  related: string[];               // 2–3 case-study slugs
  featured: boolean;               // homepage carousel
  publishedAt: string; updatedAt: string;
};

type Metric = {
  value: number;                   // 4.2
  suffix: string;                  // "x ROAS" | "%" | " leads"
  prefix?: string;                 // "₹" | "AED "
  label: string;                   // "return on ad spend"
  direction: 'up' | 'down';        // down = good for CPL etc.
};

type ServiceSlug =                 // MUST match /services/* route slugs exactly
  | 'performance-marketing' | 'social-media-marketing' | 'branding'
  | 'video-production' | 'web-development' | 'lead-management-software';

type ChartSpec = {
  kind: 'line' | 'bar' | 'before-after';
  title: string;                   // "ROAS over 6 months"
  series: { label: string; points: { x: string; y: number }[] }[];
  yUnit?: string;                  // "₹", "x", "%"
};

type MediaAsset = {
  src: string;                     // Cloudinary public ID or /public path
  alt: string;                     // ALWAYS descriptive (old site shipped alt="content-0")
  kind: 'image' | 'video';
  frame?: 'iphone' | 'macbook' | 'none';
};
```
(The §3 table below uses shorthand service names; data files use canonical `ServiceSlug` values.)

## 2. Page template `/work/[client]` (fixed order — consistency is the brand)

1. **Hero**: industry + market + service chips · H1 (the outcome) · client name + timeframe · shared-element image (view-transition morph from the /work card)
2. **Metric band**: 3–4 `CountUp` stat blocks, up-arrows, dark strip with blue numbers
3. **Overview** (answer capsule) → **Challenge** → **Approach** (numbered 01–04 steps)
4. **Results narrative** + `ResultChart` mockups ("Performance visualized" — NoGood pattern)
5. **Gallery**: device-frame creatives/screens (sticky case gallery on desktop)
6. **Testimonial**: quote + full name + role + photo (verified copy — the audits caught competitors shipping other agencies' testimonials)
7. **Services used**: body-copy links with keyword anchors → `/services/*`
8. **Related case studies** (2–3 cards) + **CTA band** ("Want numbers like these? → Contact / WhatsApp")

SEO per page: title = outcome ("How FitFuel grew revenue 3.4× in 6 months | Marketlube"), unique description, `Article` JSON-LD (`about` → client org, `mentions` → services), BreadcrumbList, dynamic OG image (client + big metric).

## 3. The 8 launch mock clients

| # | Slug | Client (fictional) | Industry / Market | Services | Headline metrics |
|---|---|---|---|---|---|
| 1 | `aveora-skincare-performance-marketing` | **Aveora Skincare** | D2C beauty · India | performance, social | **4.2× ROAS** · CAC −34% · ₹68L attributed revenue in 6 mo |
| 2 | `nexbuild-properties-lead-generation` | **Nexbuild Properties** | Real estate · Dubai | performance, lead-management-software | **1,400 qualified leads** in 6 mo · cost/lead −38% · 22 units sold via digital |
| 3 | `fitfuel-nutrition-growth` | **FitFuel Nutrition** | D2C nutrition · India | web-development, performance | **3.4× revenue** in 6 mo · conversion rate 1.1→2.9% · 41% returning customers |
| 4 | `crumb-and-co-branding-social` | **Crumb & Co.** | Café chain · Calicut | branding, social, video | **+180% footfall** · 2.1M local reach · 38K followers in 90 days |
| 5 | `lumira-jewels-brand-video-social` | **Lumira Jewels** | Jewellery · Kerala + Gulf | branding, video, social | **12M video views** · +90% store enquiries · 3 sold-out collection drops (incl. full brand refresh) |
| 6 | `medcare-clinics-local-seo` | **MedCare Clinics** | Healthcare · Qatar | web-development, performance (local) | **+220% bookings** · #1 map pack for 14 keywords · CPL AED 9 |
| 7 | `edurise-academy-lead-management` | **EduRise Academy** | EdTech · Bangalore | lead-management-software, performance | **9,000 leads managed** · CPL −52% · +31% admission conversions |
| 8 | `zayn-motors-performance` | **Zayn Motors** | Automotive · Sharjah | performance, video | **+160% test-drive bookings** · 4.8× ROAS on Meta · AED 12 cost/booking |

Coverage logic: every service ≥2 case studies (performance ×6, social ×4, video ×3, branding ×2, web-dev ×2, lead-mgmt ×2) · both markets represented (4 India / 3 Gulf / 1 both) · 7 industries → future `/industries/*` pages pre-seeded (retail et al. arrive with real clients) · lead-management software proven twice (it's the differentiating product).

## 4. Result mockup imagery ("AI-generated" — resolved better)

Requirement: "appropriate result-showing mockup images." Approach:
- **Charts/dashboards → code-rendered `ResultChart` SVG components** (blue gradient line/bar charts, Geist Mono labels, dashboard-card chrome). Crisper than AI raster, zero fake-artifact risk, ~1KB each vs 200KB PNGs, theme-consistent light/dark, and updating a number is a data edit, not a re-render. Chart types: ROAS trend line · leads/month bars · before/after CPL comparison · follower growth curve.
- **Brand-scene photos** (product shots, storefronts for fictional brands): AI-generated images acceptable here — generate at build-prep time, store in Cloudinary, treat as placeholder art swapped when real client photos arrive.
- **Device mockups**: real creative work from the existing Cloudinary library where usable anonymously, else neutral device frames around ResultChart screens.

## 5. `/work` index page

- Filterable grid (service + industry chips, client-side, canonical → `/work`).
- Card = client · industry chip · **one big metric** (Geist Mono, blue) · hover: image reveal + metric count-up. Card image is the view-transition shared element into the case page.
- Optional desktop alternative: Obys-style numbered rows (`01 — Aveora Skincare — D2C Beauty — 4.2× ROAS`) with duplicated-DOM hover fill — scannable and premium, and unlike Obys we have the metric column.
- Order: featured first, then recency. Every card links; no dead tiles (the old site's portfolio grid had zero links).
