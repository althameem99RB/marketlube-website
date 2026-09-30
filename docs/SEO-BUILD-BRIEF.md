# SEO build brief — for the build session

**29 Sep 2026.** Everything the SEO plan needs from the code, in priority order, with file paths. Source: the nine-lens audit (`SEO-AUDIT-REPORT.md`); each item was checked against the repository on `redesign/midnight`. Rules: `SEO-PRACTICES.md`. Query owners: `SEO-KEYWORDS.md`. This file changes nothing by itself — pick items up through the normal wave process.

## A. Blocks DNS cutover

| # | Task | Where | Done when |
|---|---|---|---|
| A1 | **Placeholder purge.** Hide the testimonial block until consented, named quotes exist; remove or replace placeholder job openings; exclude `real: false` projects from production routes, related-project rails, industry and market proof blocks and `llms.txt` (keep them on previews) | `src/content/testimonials.ts`, `src/components/home/IndustriesProof.tsx`, `src/content/company.ts` (`openings`), `src/app/careers/page.tsx`, `src/content/projects.ts`, `src/app/industries/_components/industry-meta.ts`, `src/components/sections/LocationPage.tsx`, `src/app/work/` | No `placeholder: true` or `real: false` content in production HTML; a build-time check fails if any is imported by an indexable route |
| A2 | **Real authors.** `authors` registry keyed by slug (`althameem-ali`, `fidal-p`: name, jobTitle, url, optional image and sameAs); widen the author enum in **both** files; `BlogPosting.author` → `Person` with `@id`; re-byline the 24 posts; provenance line on posts | `src/content/site.ts`, `src/lib/blog.ts`, `scripts/validate-posts.mjs`, `src/lib/seo.ts`, `src/app/blog/[slug]/page.tsx` | No "Strategy Team" byline anywhere. Ships with name + title even if photos are late |
| A3 | **Person page** `/people/[slug]` with `Person` + `ProfilePage` schema, linked from `/about`, `/services/seo`, every author box. Title per `SEO-KEYWORDS.md` §1.1; falls back to a founder profile until ranking proof is linked | new route | Page live, in the pages sitemap |
| A4 | **Entity graph.** Real square `/logo.png` (≥112 px); one `@graph` per page with fixed `@id`s for organization, website, localbusiness and founder; `hasMap`; `legalName`; `foundingDate`; `sameAs` incl. Clutch and the Maps URL | `public/logo.png`, `src/lib/seo.ts`, `src/app/layout.tsx` | Rich Results Test clean on `/`, one service, one post, one project |
| A5 | **NAP.** One master NAP string matching the claimed Maps listing: locality as the listing shows it (expected "Kozhikode"; "Calicut" stays in prose), postal code 673014, geo 11.2478273, 75.8341349 | `src/content/site.ts` | The two TODO comments are gone |
| A6 | **Indexing controls.** `src/app/dev/layout.tsx` calling `notFound()` in production (covers `/dev/wall`); remove `/dev/` from the robots disallow list; `X-Robots-Tag: noindex, nofollow` header whenever `VERCEL_ENV !== "production"` | `src/app/dev/`, `src/app/robots.ts`, `next.config.ts` | `/dev/*` returns 404 on production; previews carry the header on custom domains too |
| A7 | **Measurement and leads.** GA4 with events (form submit, WhatsApp click, call click, email click), Clarity, consent handling with its legal basis stated in the privacy policy, contact route sending from a verified `@marketlube.in` sender, lead register with source, UTM, referrer and market | `src/app/layout.tsx`, `src/app/api/contact/route.ts`, `src/app/privacy-policy/` | One real test lead received and logged before cutover |
| A8 | **Proof gates in code.** Industry pages indexable at ≥2 real projects or one published case study (concepts never count); city pages require ≥3 real projects with a verified local client location; pages below the gate are `noindex` and out of sitemaps and `llms.txt` | `industry-meta.ts` (`isIndexable`), `LocationPage.tsx` (`hasLocalProof`), sitemap routes | Healthcare, jewellery, beauty-wellness and fashion are noindex until work is supplied |
| A9 | **Retitles and place-bearing H1 kickers** per `SEO-KEYWORDS.md` §1.2 — web, e-commerce, CRM, packaging, social, performance; keep video's title, set its keyword to "video production company kerala" with Calicut in the H1 kicker | `src/content/services.ts` | Title, keyword and H1 name the same place on every pillar |
| A10 | **Software pillar rename:** `portal-development` → `custom-software-development` (never public, so no redirect) | `services.ts`, `types.ts`, nav, sitemap, cross-links | One software pillar, one slug |
| A11 | **App development** stays `noindex`, out of the services sitemap and nav, until 2 shipped apps are documented | `services.ts`, `src/app/services/[slug]/page.tsx` | — |
| A12 | **Dubai hub** becomes the sole owner of the India-bridge intent: title "Digital Marketing Agency in Dubai for Indian Brands" (absolute); engagement-model H2s; remove emirate chips and service H2s that have no named project | `src/content/locations.ts` | No "Areas we cover" list on any market without an office |
| A13 | **Two Calicut pages** (`/web-design-company-calicut`, `/branding-agency-calicut`) on a data-driven city-service content type — **only after the founder confirms client cities** and `location` is corrected in `real.ts` | new content file + route, `src/content/projects/real.ts` | Each page renders ≥3 real local projects |
| A14 | **Cutover checks:** `www` → apex 308 verified with `curl` (http and https); `/blog/page/1` excluded from static params; old-site URLs mapped | Vercel domains, `src/app/blog/page/[n]/` | Checks recorded in the launch log |

## B. First 30 days after launch

| # | Task | Where |
|---|---|---|
| B1 | `updated?: string` on Service, Project, Industry and Location; sitemaps emit `lastmod` only when it exists; one shared `urlset()` and one indexable-URL registry used by sitemaps, `llms.txt` and the lint | `src/content/types.ts`, new `src/lib/sitemap.ts`, sitemap routes |
| B2 | SEO lint in the build command: title ≤60 with suffix, description 140–160, one H1, every `services.ts` slug and every route present in `SEO-KEYWORDS.md`, every blog slug present in `SEO-BLOG-PLAN.md`, no sitemap URL resolving to noindex | `scripts/` |
| B3 | OG images for services, industries and market pages; fonts read from the repository, no network at build | `opengraph-image.tsx` under each route group |
| B4 | Project dates: emit `dateCreated` as a year where no date is known; no invented `datePublished` | `src/lib/seo.ts` |
| B5 | `VideoObject` only for full films (showreel on the video pillar, one film per video project) with a `film` field carrying the YouTube ID, duration and upload date | `src/content/media.ts`, `src/lib/seo.ts` |
| B6 | Measured JavaScript budget per route type recorded in the plan; smooth-scroll and scroll-animation libraries loaded only where needed | `src/app/layout.tsx`, `src/components/motion/` |
| B7 | `seo` project category so SEO results can be shown as projects (Clarix, Xale, ReelsBuddy, our own relaunch) | `src/content/types.ts` |
| B8 | `docs/CONTENT-AUTHORING.md`: brief template, author and provenance rules, first-party element, title column | `docs/` |

## C. Wave 1b and later (each behind its gate)

`/seo-company-calicut` · `/software-development-company-calicut` (3 documented builds) · IndexNow key and changed-URL submitter · second-domain build through a `SITE` config, second Vercel project, hreflang map (home, about, contact) · `/reviews` once real quotes exist · `/services/ad-film-production` (3 public commercials) · Cloudinary usage alerts.

## D. Facts the code is waiting on (founder)

Client cities for every Kerala project · author photos, titles and LinkedIn · consented testimonials · real openings or none · ranking screenshots for Clarix, Xale and ReelsBuddy · work for the four noindexed industries · company stats evidenced or relabelled · the hosting decision · Search Console and Business Profile access.
