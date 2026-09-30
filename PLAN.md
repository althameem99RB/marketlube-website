# Marketlube Website — Master Plan

> **Goal:** Rebuild marketlube.in as a maximum-SEO, maximum-performance, minimal iOS-design Next.js site that proves "no-nonsense, result-oriented marketing" on every page — serving clients across India and the Gulf from HiLite Business Park, Calicut.
>
> Planned 2026-07-10, grounded in audits of the current site + 7 competitor/benchmark agencies (theconceptlab.in, harisand.co, webandcrafts.com, schbang.com, digitalnexa.com, obys.agency, nogood.io) and 2025–26 SEO/motion-design research.

## Plan documents

| Doc | Contents |
|---|---|
| [docs/ROUTES.md](docs/ROUTES.md) | Every route, its H1, title pattern, schema, and purpose |
| [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) | Colors, typography, motion tokens, components, mobile app-like spec, hero spec |
| [docs/SEO-STRATEGY.md](docs/SEO-STRATEGY.md) | Technical SEO, JSON-LD, sitemaps, blog clusters, internal linking, location pages, CWV budgets |
| [docs/CLIENTS-MOCK-DATA.md](docs/CLIENTS-MOCK-DATA.md) | Case-study page template, client data model, 8 mock clients, result-mockup image approach |

---

## 1. What the research found (the strategy in one section)

### Current marketlube.in — effectively invisible

- Vite/React **SPA one-pager**: empty HTML body, **1 page indexed in Google**, title "Market Lube" (brand split wrong), no meta description, no OG tags, no schema, no sitemap.xml, no robots.txt.
- Nav "Contact" opens WhatsApp off-site; **no email, no contact form** anywhere.
- **LIVE BUG:** the Performance Marketing service card contains verbatim template copy from another agency ("Mannson Freight… engaged Phunk to rebrand…"), and the Branding card shows the Performance Marketing description — copy is shifted one card off. *Worth hotfixing on the old site even before relaunch.*
- Portfolio is anonymous image tiles — "See full case study" buttons link to Instagram.
- **Assets worth keeping:** electric-blue brand color, 5-pillar service taxonomy, aggregate stats (59 projects, 23 clients, 12Cr+ business, 96% success), a large Cloudinary library of real client work (skymark, protienNut, kursii, tea-brand set, 16 videos…) ready to be repackaged into named case studies, Vercel + Cloudinary infra, WhatsApp-first contact.

### The competitive opening

- **theconceptlab.in**: one-page site, title tag is literally "TCL", zero SEO, copy-pasted testimonial from another agency. Not a threat in search.
- **harisand.co** (Kozhikode + UAE — the *real* competitor): great metric-led copy ("₹10M in 6 months") and a smart location×service landing-page matrix (Kerala/Dubai/Sharjah/Abu Dhabi) — **but** it's a client-rendered CRA SPA with an empty HTML shell, zero schema, no dedicated case-study URLs, placeholder content in production ("X+ Revenue Generated"), and a blog silent for ~7 months. **A server-rendered site with real case-study URLs structurally outranks them.**
- **Webandcrafts** (Kochi): the depth benchmark — 162 case-study pages, 9-part segmented sitemap index, keyword-first titles, lean 6-item nav over ~700 URLs. Steal: case-study template (Objectives → Challenges → Solution → Key Results), segmented sitemaps, "Kerala's home-grown brand, global impact" narrative.
- **Schbang** (Mumbai): metric-first case-study *titles* ("How a catchy line received 193M+ views"), pillar→granular services IA, monthly recap posts. Their interior pages all share the generic title "Schbang" — a giant hole a small agency can out-execute.
- **NEXA** (Dubai): the GCC conversion playbook — animated stat-counter banner, logo marquee, keyword+city title formula, industry vertical pages, WhatsApp + live chat + quote CTAs everywhere. Their case studies have **zero metrics** — our differentiation gap.
- **Obys** (EU, Awwwards Studio of the Year): the craft ceiling — one typeface/one weight, ~120KB hand-rolled JS, numbered work-index homepage. Zero business metrics though.
- **NoGood** (NYC): the model for "result-oriented" — **three-layer proof system** (logo wall + stat → filterable results index where every card leads with a number → deep case-study pages with Challenge/Approach/Results/testimonial/team), exact-match service+vertical landing pages, 2–3 posts/week.

### Marketlube's positioning = the gap nobody local fills

**Obys-grade minimal craft + NoGood-grade quantified proof + Haris&Co's dual-market coverage — on a technically flawless Next.js base.** Every competitor fails at least one of these; none does all three.

---

## 2. Tech stack (locked)

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15+ (App Router, RSC, TypeScript)** | SSR/SSG everything crawlable; `generateMetadata` per dynamic route; the SEO foundation every competitor SPA lacks |
| Styling | **Tailwind CSS v4** | Zero-runtime, design tokens via CSS variables |
| Animation | **Motion (`motion/react`) via `LazyMotion` + `m.`** (~4.6–15KB) | Interruptible velocity-preserving springs = the iOS feel; leaf client components only |
| Page transitions | **next-view-transitions** (View Transitions API) | Card→hero shared-element morphs at ~zero JS cost; progressive enhancement |
| Content (Phase 1) | **Typed local data** (`/src/content/*.ts`) | Case studies + services seeded as code; instant, versioned, zero infra |
| CMS (Phase 4) | **Payload CMS 3** | Installs *inside* the same Next.js app, admin UI at **`/admin`** exactly as required; blog is Payload-native from day 1 of Phase 4, and case studies **migrate into Payload** at the same time (single source of truth for the marketing team) |
| Media | **next/image + Cloudinary** (existing account) | AVIF/WebP, existing asset library carries over |
| Fonts | **Geist (+ Geist Mono for metrics)** self-hosted via `next/font` | SF Pro-adjacent, variable, zero CLS (see DESIGN-SYSTEM.md) |
| Forms/Email | **Resend + react-hook-form + zod**, honeypot + rate limit | The current site has no form at all; every lead currently depends on WhatsApp |
| Analytics | **GA4 + Meta Pixel + Microsoft Clarity + Vercel Speed Insights** | Current site has GA only; competitors run full stacks |
| Hosting | **Vercel** (bom1/Mumbai edge — already in use) | ISR, edge, OG image generation |

**Performance budget (hard):** LCP ≤ 2.0s (p75 mobile), INP ≤ 200ms, CLS ≤ 0.05, initial JS ≤ 150KB gz per route, Lighthouse ≥ 95 all categories. Hero LCP element is server-rendered static, animated with CSS only — Motion hydrates after paint. (Full rules in SEO-STRATEGY.md §7.)

---

## 3. Site structure at a glance

Full detail in [docs/ROUTES.md](docs/ROUTES.md).

```
/                         Home (rotating-question hero, proof strip, services, featured work, process, CTA)
/about                    Story, team, stats, "why no-nonsense"
/services                 Hub (pillar)
/services/[6 services]    performance-marketing · social-media-marketing · branding ·
                          video-production · web-development · lead-management-software
/work                     Filterable case-study index (metric on every card)
/work/[client]            One page PER CLIENT — the core proof engine (mock data first)
/results                  Aggregate proof: headline stats, testimonial wall, industry coverage
/blog                     Hub · /blog/[slug] (flat) · /blog/category/[category]   (Phase 4)
/digital-marketing-agency-calicut    Location page (Calicut/Kerala market)
/digital-marketing-agency-dubai      Location page (Gulf market)
/contact                  Form + WhatsApp + email + map + "what happens next"
/privacy-policy · /terms
/admin                    Payload CMS (Phase 4)
+ sitemap index (segmented), robots.txt, llms.txt, dynamic OG images, custom 404
```

**Mobile = app-like:** bottom tab bar with frosted blur, spring active-pill indicator, safe-area insets — **Phase 1 tabs: Home · Work · Services · Results · Contact**; at Phase 4, Blog replaces Results in slot 4 (Results stays in footer + home stat band). iOS "large title → collapsing header" pattern on section pages; PWA manifest so it's installable. Desktop = frosted top nav, max 6 items.

---

## 4. Build phases

### Phase 0 — Foundation (repo + skeleton)
Next.js 15 + TS + Tailwind v4 scaffold · design tokens (blue scale, blue-tinted neutrals, spring/easing tokens) · Geist via next/font · base layout, frosted TopNav + BottomTabBar · core motion primitives (`FadeIn`, `Stagger`, `CountUp`, `MaskReveal`, `LogoMarquee`, `ScrollProgress`, `GlowField`, TabBar indicator) · `LazyMotion` provider · view transitions wired.

### Phase 1 — Public site with mock data (the "first user view")
All routes above except /blog and /admin. Home with rotating-question hero + static SEO H1. 8 mock client case studies with code-rendered result mockups (see CLIENTS-MOCK-DATA.md). 6 service pages, 2 location pages, about, results, contact (working form → Resend). Legal pages. Page-level motion components (`StickyCaseGallery`, `CardMorph`, `HoverGlow`) built alongside the pages that use them.

### Phase 2 — SEO infrastructure (ships WITH Phase 1, listed separately so nothing is skipped)
`generateMetadata` + canonical on every route · full JSON-LD stack server-rendered (Organization, WebSite, ProfessionalService, Service, Article, AboutPage, ContactPage, CollectionPage, BreadcrumbList) · segmented `sitemap.xml` index · `robots.txt` (AI crawlers allowed) + `llms.txt` · dynamic OG images via `next/og` (1200×630) · analytics stack behind a lightweight consent banner (Google Consent Mode v2, self-built ≤5KB — India DPDP + UAE PDPL) · redirects (`www` → apex 308; `/portfolio`, `/works`, `/case-studies` → 301 → `/work`) · answer-capsule intro block on every money page.

### Phase 3 — Polish + launch
CWV audit against budget (Lighthouse CI) · reduced-motion pass · a11y pass (WCAG AA) · cross-device QA (bottom bar safe-areas, iOS Safari) · 404 page · Search Console + GBP (Calicut) submission · **fix or take down the old site's mis-copied service cards at cutover**.

### Phase 4 — CMS + Blog (post-launch, per your call)
Payload 3 mounted at `/admin` (Posts, CaseStudies, Authors, Categories collections; media via Cloudinary) · **case studies migrate from typed TS files into the Payload CaseStudies collection** (same shape; Payload becomes the single source of truth) · blog templates with ToC, author entities, related posts · **launch with 10–12 posts** across 4 service-aligned clusters (titles in SEO-STRATEGY.md §5) · Blog replaces Results in the mobile tab bar · cadence target: 2/week.

### Phase 5 — Growth surface (backlog)
Industry vertical pages (`/industries/[vertical]` — real estate, healthcare, D2C, hospitality) · more location pages (Sharjah, Abu Dhabi, Saudi) · careers · lead magnets (ROAS calculator / marketing audit tool) · Arabic locale + hreflang (only when true regional variants exist) · swap mock clients for real ones as approvals land.

---

## 5. Decisions needing your confirmation (defaults chosen, flag if you disagree)

1. **Canonical host:** apex `marketlube.in` (www 308→apex). Current site does the reverse; either works, apex is cleaner and only 1 page is indexed so switching is free.
2. **Light-first theme** with the blue doing the "motion" work (competitors are all dark; light + electric blue is ownable, more readable, and converts better for SMB buyers). Dark accents on results strips.
3. **Mock clients are fictional brands** (Aveora, Nexbuild…) — NOT your real client names with invented numbers, so we never publish false claims. Data model matches 1:1 so swapping in real clients later is a data-file edit.
4. **Payload CMS** for `/admin` (not Sanity/Strapi) because it lives inside the same Next.js repo/deployment at exactly `/admin`.
5. Old site's Degular/Sofia Pro fonts replaced by Geist (license-free, more iOS). If you own Degular licenses and love it, it can stay as display font.
