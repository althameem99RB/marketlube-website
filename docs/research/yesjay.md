# Yesjay · research note (case study, website only)

- Researcher: research agent (run alongside the Bosq build)
- Date: 30 Sep 2026 (all checks between 04:30 and 05:20 UTC unless marked)
- Status: COMPLETE. Sections: 0 TL;DR · 1 brief against what is public · 2 the brand · 3 the website · 4 brand search · 5 what our site says today · 6 assets · 7 proposed page · 8 numbers and labels · 9 open questions · sources
- Scope: research only. Wrote this file, `docs/progress/luxart-yesjay-research.md` and `public/case-studies/yesjay/`. No src edits.
- Rules followed: **website only** (founder: "for yesjay, just website"); nothing about Yesjay's social media, ads or video is claimed; no phone numbers, emails or home addresses recorded; staff are not named except the first names Yesjay itself publishes for its founders (not used on our page); no fees.

---

## 0. TL;DR

- **Who:** Yesjay Associates, a chartered accountancy and advisory firm in Kerala, founded in 2012 (its own "Our Journey from a Vision in 2012" page), corporate office in **Aluva** with branches in **Kochi, Aluva and Kannur**. Its line on the site: **"Kerala's Leading Consultancy"** and "Lead the Change. We'll Power It". Its Instagram bio: "Chartered Accountants Firm · 100+ Team Members · 1000+ Client Success Stories" (their claims).
- **Our proof, public and checkable:** every page ends **"© 2025 Yesjay. All rights reserved. Powered By Marketlube"** (the credit links to instagram.com/marketlube), and the site's images and videos load from **Marketlube's own S3 bucket** (`marketlube-website-assets/yesjay/`, uploads dated 13 Nov to 6 Dec 2025).
- **What we built:** a **Next.js 16** site on Vercel, prerendered, with **26 pages**: home, about, team, culture gallery, 14 service pages, a consultation page, contact, careers, an offshore-accounting page and an insights blog with 3 articles. Three enquiry routes: a **WhatsApp "Book a Consultation"** button with a pre-written message, a **contact form** with a 15-option inquiry type, and a **consultation form** that asks for the service.
- **When:** the old site (a 2016 HTML template) was still live on **19 Jan 2026**; the new site is first archived on **11 Apr 2026**; the build's assets went up in **Nov to Dec 2025**. So: built late 2025, live in the first quarter of 2026 (exact launch date: ask the founder).
- **Proposed page:** `/case-studies/yesjay` (brand in the slug; images in `/case-studies/yesjay/`). Title `Yesjay Associates, Kerala: CA firm website` (42; 55 with the suffix). Links in from `/services/web-development`; also local proof for `/digital-marketing-agency-kochi` (Aluva/Kochi client). There is no finance or professional-services industry page, so `industry` has a label and no slug.
- **Watch-outs:** SEO basics are thin (the same title "YesJay" and description on 23 of 26 pages, no H1 on the home page, no sitemap, no schema, numbered service URLs) and the pages are heavy (22 MB on mobile). **The case study must not claim SEO or speed.** Fixing the basics first (§3d) would make it a stronger proof.

---

## 1. The brief against what is public

Founder, 30 Sep 2026: "https://www.yesjay.in/ … our projects too" and "for yesjay, just website."

| Claim | What is public | How the page treats it |
|---|---|---|
| We made the website | **Checked.** "Powered By Marketlube" on every page; images and videos from Marketlube's S3 bucket | "We built yesjay.in." Say "designed and built" only if the founder confirms design (Q1) |
| Anything else (social, ads, video, SEO) | Yesjay has large social accounts of its own (@yesjay__associates, 27,139 followers) | **Not claimed, not shown.** The page never shows Yesjay's social counts, so no reader can read them as our work |
| The videos on the site (hero film, client-review film) | Hosted in our bucket, but the founder's brief is website only | Describe them as parts of the page ("a hero film", "a client-review film"), not as productions of ours |

---

## 2. The brand

### 2a. Names and entity [checked]
- Firm name on the site: **YESJAY ASSOCIATES** (address block), "Yesjay Associates" (About heading, Instagram, YouTube), "Yesjay" in body copy, "YesJay" in the page title and a few headings. Logo wordmark: lowercase "yesjay" with ®. **Use "Yesjay" in our copy and "Yesjay Associates" as the firm name.**
- Founded **2012** "by Saju, Jinsho, and Jeejo" (About page: first names only, as Yesjay publishes them). Not needed on our page; if used, only as Yesjay's own words.
- Related names seen in search: "YESJAY GLOBAL CONSULTANCY PRIVATE LIMITED" (Tracxn, WEPs) and **"Yesjay Venture-X"** (yesjayventurex.com, "an initiative by Yesjay Associates", startup legal and funding support). **Venture-X runs on Wix and carries no Marketlube credit: not ours, never claim it.** The "Venture X" item in yesjay.in's menu opens `/venture`, a page on offshore accounting.
- Directory data (ZoomInfo, Indeed, Internshala, LinkedIn "11 to 50 employees") names individual staff; none recorded here.

### 2b. Visual identity [checked from the logo SVG and CSS]
- **Logo:** `/yesjay.svg` (43 × 51 viewBox): a "YJ" monogram in **#00A2E3** (blue) and **#FFCC2A** (yellow) with grey **#AAAAAA** strokes, beside the lowercase wordmark.
- **Site palette:** charcoal **#2E2E3A** (31 uses of the pair), bright yellow **#FFE700** (buttons, highlights, the full-width CTA band), black and white; Tailwind v4 greys.
- **Type:** **General Sans** throughout (self-hosted), with Urbanist and Inter in a few places.
- **Language:** English only.
- For our page: block **#FFE700** with ink **#2E2E3A** (10.6:1) or the reverse. Flat.

### 2c. Location [checked]
- Corporate office: Third Floor, Metro Station Annex, Bypass Junction, Periyar Nagar, **Aluva**, Kerala 683101 (business address the firm publishes; our page needs only "Aluva, near Kochi"). Branches: Kochi, Aluva, Kannur. Facebook page title: "YesJay Associates | Alwaye".

### 2d. Profiles (for `sameAs`)
| Profile | URL | Checked 30 Sep 2026 |
|---|---|---|
| Instagram | https://www.instagram.com/yesjay__associates/ | "Yesjay Associates", 27,139 followers, 150 posts (not our work; not shown) |
| Instagram (second, linked from the contact page) | https://instagram.com/yesjayassociates | "yesjay", 44 followers, 3 posts: an old or duplicate account |
| LinkedIn | https://www.linkedin.com/company/yesjayindia/ | Company page |
| Facebook | https://www.facebook.com/yesjayassociates/ | "YesJay Associates \| Alwaye" |
| YouTube | https://www.youtube.com/@yesjayassociates | 30 subscribers, 3 videos (team events, 2023) |
| Also seen | instagram.com/yesjay_life ("Yesjay Vibes"), twitter.com/yesjayassociates (linked from the contact page) | Not needed |

---

## 3. The website (yesjay.in)

### 3a. How it is built [checked 30 Sep 2026]
- **Stack:** **Next.js 16.0.7** (version string in the client chunks; Turbopack build), App Router, **prerendered** (`x-nextjs-prerender: 1`, served from Vercel's cache, `x-vercel-cache: HIT`), **Tailwind CSS v4**, General Sans. Hosted on **Vercel** (edge `bom1`, Mumbai; HSTS, `x-frame-options: DENY`, `x-content-type-options: nosniff`, referrer policy `origin-when-cross-origin`). `yesjay.in` 307-redirects to `www.yesjay.in`.
- **Pages (26 crawled in Chrome, following every internal link):** `/`, `/about`, `/know-us` (team), `/gallery` (130 photos, "Life @ YESJAY"), `/services/01` to `/services/14`, `/consultation`, `/contact`, `/careers`, `/venture` (offshore accounting), `/blogs`, `/blogs/1` to `/blogs/3`. `/services` shows all 14 services as alternating rows.
- **The 14 services** (each its own page with an H1, a summary, sub-service accordions and an "Other Services" sidebar): Audit advisory services · Tax advisory · Business entity registrations · GST advisory and services · NRI taxation services · Business valuation advisory · Corporate legal advisory · Startup services · Financial strategic advisory and services · Foreign investment · Investor protection services · Business dispute services · Intellectual property rights (IPR) services · Registrations and licenses services. The deeper pages list their sub-services under headings (43 headed groups in all; Tax advisory has 8, NRI taxation 7: tax planning, residential status, property sale and capital gains, 15CA/15CB certification and repatriation, representation, NRI segments).
- **Home page, top to bottom:** full-bleed **hero film** with four tabbed slides (Transform · Customer Experience · In Focus · The Power Circle), "Kerala's Leading Consultancy / Lead the Change. We'll Power It" and a big animated word; a scroll-revealed purpose line; six service cards and "View All Service"; **Industries We Serve** (13 sectors: healthcare, manufacturing, technology, media, travel and hospitality, textiles and fashion, construction and infrastructure, education, real estate, non-profits, logistics, food, telecom); **Life inside the Yesjay workplace** (culture); a **client-review film**; three insight cards; a **five-question FAQ** (new-company services, NRI and foreign services, startup registration and funding, CA articleship, virtual CFO); a yellow "Looking for expert financial or advisory support? Book a Consultation" band; footer with branches, office and quick links.
- **Enquiries:** (1) "Book a Consultation" in the header opens **WhatsApp with "Hi YesJay team, I'd like to book a consultation."** pre-written; (2) `/contact`: name, email, **Inquiry Type** (the 14 services + Others), message; (3) `/consultation`: name, email, **Service** (same list), message, all required. Careers: three openings with "Apply Now" and a resume route.
- **Media:** photos and films from `marketlube-website-assets.s3.ap-south-1.amazonaws.com/yesjay/` (folders banner, Industries, lifeinside, testimonial, blog). Upload dates (S3 Last-Modified): blog images 13 Nov 2025, testimonial film 24 Nov 2025, culture photos 26 Nov 2025, mobile hero film 6 Dec 2025.
- **Before:** the old yesjay.in (archived 2018 to 19 Jan 2026) was a 2016 HTML template: `about-us.html`, `contact.html`, meta description "Yesyay Associates,Tax Consultant" (sic), keywords left over from the template ("theme, contact form 7, mega menu"), footer "© 2016". The new site redirects `contact.html` and `services.html` to their new pages; `about-us.html`, `our-team.html` and `profile.html` now 404.

### 3b. What makes it good (what the case study can say)
1. **One page per service.** The archived old site had a single `services.html`; the new one gives each of the 14 services its own page, its own heading and a list of what is actually included (ITR filing, capital gains on property sales, 15CA/15CB, ESOP tax…), so a client can find their exact problem and a search engine can match it.
2. **Every enquiry arrives sorted.** Both forms make the visitor pick one of the 14 services before sending, and the WhatsApp button opens with the message already written.
3. **Answers to the questions clients actually ask**, on the home page: what a new company needs, NRI and foreign services, startup registration and funding, CA articleship, virtual CFO.
4. **Built for hiring as well as selling.** Careers with current openings, a 130-photo culture gallery and a team page. A CA firm competes for articleship students as hard as for clients.
5. **Fast to first paint:** static pages served from Vercel's Mumbai edge (70 ms server response; desktop first paint 0.4 s in Lighthouse).
6. **A clear, confident look:** charcoal and bright yellow, one typeface, full-bleed film in the hero, and the same yellow consultation band closing every page.

### 3c. Measured (internal: never publish as criticism) [30 Sep 2026]
| Check | Result |
|---|---|
| Titles | "YesJay" on 23 of 26 pages; only the three blog posts have their own titles ("… \| YesJay Blog") |
| Meta description | "Professional consultation services" on 23 pages; none on the blog posts |
| Canonical, JSON-LD | None |
| robots.txt, sitemap.xml | 404 |
| H1 | Home page has none ("Kerala's Leading Consultancy" is not an H1); every other page has one |
| Service URLs | `/services/01` to `/services/14` (numbers, not words) |
| Open Graph | Only on blog posts (title + image) |
| Images without alt | 11 on the home page, 6 on `/know-us` |
| Blog dates | The three posts show March 2024 dates, older than the site (images uploaded Nov 2025): check they are real |
| Lighthouse 13.5, mobile (one lab run, busy machine) | Performance 64 · Accessibility 90 · Best practices 69 · SEO 100 · FCP 2.2 s · LCP 22.8 s · TBT 20 ms · CLS 0 · 22.2 MB |
| Lighthouse, desktop | Performance 76 · Accessibility 90 · SEO 100 · FCP 0.4 s · LCP 3.0 s · 26.9 MB |
| Heaviest files | Client-review film 6.6 MB transferred (32 MB source in the bucket), mobile hero film 3.3 MB (16.9 MB source), two industry photos at 2 MB, culture photos at 1.2 MB |
| Accessibility flags | Colour contrast, heading order, tap-target size |
| Social links | Footer links @yesjay__associates; the contact page links @yesjayassociates (44 followers) and Twitter |

### 3d. Quick fixes before the case study goes live (ours to make; the founder decides)
A unique title and description per page (for example "NRI Taxation Services in Kerala \| Yesjay Associates"), word slugs (`/services/nri-taxation`) with redirects from the numbers, an H1 on the home page, `sitemap.xml` + `robots.txt`, `AccountingService`/`Organization` JSON-LD with the three branches and `FAQPage` for the home FAQ, redirects for the old `about-us.html` and `our-team.html`, compressed films (under 3 MB, poster first) and WebP photos, alt text, one Instagram link. These turn a good-looking site into one that can win "yesjay" and "NRI tax consultant in Kerala" searches, and let the case study mention SEO honestly later.

---

## 4. Brand search (30 Sep 2026)

**Tools and limits.** WebSearch (US-based index). Brave (India) returned HTTP 429. Google India not checked. **Indicative only.**

| Query | What ranks (US index, page 1) | yesjay.in? |
|---|---|---|
| yesjay | LinkedIn (yesjayindia), Instagram @yesjay_life and @yesjay__associates, Facebook, Indeed, YouTube, Tracxn (Yesjay Global Consultancy), a Wikipedia disambiguation, **yesjayventurex.com** | **No** |
| yesjay consultancy | WEPs (Yesjay Global Consultancy), Instagram, ZoomInfo (company + staff pages), LinkedIn, Internshala, Tracxn, Facebook | **No** |
| yesjay associates | Unrelated "… & Associates" Wikipedia pages | **No** |
| yesjay.in | Facebook, LinkedIn, Indeed, YouTube, WEPs, Instagram x2, Tracxn, **yesjay.in (#9)**, yesjayventurex.com | #9 of 10 |
| yesjay kerala leading consultancy | LinkedIn, Internshala, registerkaro listing, Tracxn, ZoomInfo, rfsil.com, **yesjay.in (#7)**, **yesjay.in/contact.html (#9, the old URL)** | #7 |
| yesjay aluva chartered accountants | Indeed, ZoomInfo staff pages, LinkedIn | No |

**What this means.** Yesjay's social profiles and third-party directories own its name; its own site barely shows, and the index still holds an old `.html` URL. That matches §3c: a site whose every page is titled "YesJay" with the description "Professional consultation services" gives a search engine little to rank. A case study titled "Yesjay Associates, Kerala" can reach page 1 for **yesjay associates** and **yesjay consultancy** within weeks of indexing (few pages carry those strings), but the better outcome is yesjay.in ranking #1 for its own name after the §3d fixes.

---

## 5. What our site says about Yesjay today

`grep -ri "yesjay" src` (30 Sep 2026): **nothing.** No client-strip logo, no `projects/real.ts` entry, no media key. Only `docs/FOUNDER-CHECKLIST.md` H11. The Kochi page (`/digital-marketing-agency-kochi`) is gated on "local-proof" (needs 3 Kochi projects with a verified client location; `locations.ts` line 94): **Yesjay, with its Aluva office and Kochi branch, is a verified Kochi-area client.**

---

## 6. Assets made (`public/case-studies/yesjay/`, 8 files, 432 KB)

WebP via sharp, q80, each ≤ 90 KB. No phone numbers, emails or street addresses (the contact capture stops at the form; the "Let's Talk" column with numbers is cropped out); no staff faces shown up close (the culture photos are not exported); the hero and industry pictures are Yesjay's stock photography, **never captioned as Yesjay's offices or clients**.

| File | Size | What it is | Use |
|---|---|---|---|
| `yesjay-site-home-1440.webp` | 1440 × 900, 81 KB | Home, first screen: hero film frame (a stock skyline, not Kerala), "Kerala's Leading Consultancy / Lead the Change. We'll Power It", tabs, menu | Hero |
| `yesjay-site-home-390-skyline.webp` | 780 × 1688, 58 KB | Same on a phone (390 px, 2x), re-captured 1 Oct 2026 on the carousel's first slide a second after load (the first phone still, `yesjay-site-home-390.webp`, caught the third slide mid-fade and was removed) | heroSide, crop `center 80%` |
| `yesjay-site-services-1440.webp` | 1440 × 1500, 88 KB | `/services`: "Everything You Need, All in One Place" + the first service rows with Book Appointment / View Details | Services chapter |
| `yesjay-site-services-390.webp` | 780 × 1688, 45 KB | `/services` on a phone | Services chapter (second frame) |
| `yesjay-site-service-page-1440.webp` | 1440 × 1500, 73 KB | `/services/02` Tax advisory: summary, sub-service accordions, "Other Services" sidebar | Service-page chapter |
| `yesjay-site-industries-1440.webp` | 1440 × 560, 62 KB | "Industries We Serve": 13 sector chips + photos | Optional |
| `yesjay-site-faq-1440.webp` | 1440 × 618, 34 KB | The five-question FAQ on the home page | Questions chapter |
| `yesjay-site-contact-form-1440.webp` | 760 × 620, 10 KB | Contact form: name, email, Inquiry Type, message | Enquiries chapter |

Working files (full-page captures at 1440 and 390 of 12 pages, Lighthouse JSON, crawl JSON): `scratchpad/lux/`.

---

## 7. Proposed page

### 7a. Identity
- **URL:** `/case-studies/yesjay` (the brand is one word; "yesjay" is the query). `CaseStudySlug` gains `"yesjay"`.
- **Title (seo.title):** `Yesjay Associates, Kerala: CA firm website` (42; 55 with " | Marketlube").
- **Description (153):** `How Marketlube built yesjay.in for Yesjay Associates, a chartered accountancy and advisory firm in Kerala: 14 service pages, insights, careers and forms.` (Say "designed and built" if Q1 confirms.)
- **H1:** name "Yesjay Associates" + tagline `A new website for a chartered accountancy and advisory firm in Kerala` (69). Title and H1 both say Kerala.
- **Answer capsule (draft, 66 words):** "Yesjay Associates is a chartered accountancy and advisory firm founded in 2012, with offices in Aluva, Kochi and Kannur. We built its new website, yesjay.in: one page for each of its 14 services, forms that sort every enquiry by service, a WhatsApp consultation button, an insights section, and careers and culture pages for the students and professionals it hires. It went live in 2026."
- **Facts strip:** Client: Yesjay Associates, Aluva (Kochi) · What they do: audit, tax, GST, NRI and company law advice · Our work: website (build) · Live: 2026 · Stack: Next.js, Vercel.
- **Word tile:** big "14", small "services, each with its own page" (checked). Alternative: big "3", small "ways to ask for a consultation".
- **Colour:** block **#FFE700**, ink **#2E2E3A**. Flat.
- **`industry`:** `{ label: "Professional services" }` (no slug: no finance or consulting industry page exists). **`services`:** `web-development` (+ `ui-ux-design` only if Q1 confirms design). **`markets`:** kerala, india. **`kind`:** "Client". **`status`:** "Live".
- **`entity`:** `Organization` (or `AccountingService` if the `entity.type` union is widened) with `name` "Yesjay Associates", `alternateName` ["Yesjay", "YesJay"], `slogan` "Kerala's Leading Consultancy" (their line), `sameAs` [instagram.com/yesjay__associates, linkedin.com/company/yesjayindia, facebook.com/yesjayassociates, youtube.com/@yesjayassociates], `address` { locality "Aluva", region "Kerala", country "IN" }. No Review or AggregateRating.

### 7b. Outline (target 1,100 to 1,400 words of our own copy: a website-only story)

| # | Section (existing component) | H2 (question form) | Words | Visuals | Content |
|---|---|---|---|---|---|
| 0 | Hero | H1 as above | 66 capsule | `yesjay-site-home-1440.webp` + `yesjay-site-home-390.webp` | Capsule, facts, tile, link to yesjay.in |
| 1 | Chapter "The firm" | Who is Yesjay? | 180 | Tile: big "2012", small "founded, now in Aluva, Kochi and Kannur" | A CA and advisory firm with three branches; services from audit and GST to NRI tax and startups; "Kerala's Leading Consultancy" as their line, attributed |
| 2 | Chapter "The brief" | What did the old site get wrong? | 150 | none, or a flat tile "2016" / "template" | A 2016 template with one services page and a misspelt description; clients could not find their exact service; the firm also hires students and CAs. Keep it kind: facts, no mockery |
| 3 | Chapter "Services" | How do 14 services fit on one site? | 250 | `yesjay-site-services-1440.webp` + second `yesjay-site-service-page-1440.webp` | One page per service, sub-services listed (ITR, capital gains, 15CA/15CB, ESOP tax), "Other Services" sidebar for moving between them |
| 4 | Chapter "Enquiries" (compact) | How does an enquiry reach the right person? | 150 | `yesjay-site-contact-form-1440.webp` | WhatsApp with the message pre-written, contact form and consultation form that ask for the service first |
| 5 | Chapter "Questions" (compact) | What do clients ask before they call? | 150 | `yesjay-site-faq-1440.webp` | The five FAQ answers on the home page: new company, NRI, startups, articleship, virtual CFO |
| 6 | Chapter "Hiring" (compact) | Why does a CA firm's site need a careers page? | 120 | `yesjay-site-services-390.webp` or none | Openings, a culture gallery and a team page: articleship students choose firms online too |
| 7 | Features "What we built" | What we built for Yesjay | 100 | 3 groups | Structure (26 pages, 14 services) · Enquiries (WhatsApp, 2 forms) · Build (Next.js 16, prerendered, Vercel Mumbai edge) |
| 8 | Stats | (statsTitle) "Checked on 30 Sep 2026" | 60 | Stats row | 26 pages · 14 service pages · 3 enquiry routes · 13 industries listed (source yesjay.in) |
| 9 | Chapter "What's next" | What would make it rank for "yesjay"? | 120 | none | Conditional: unique titles, word URLs, sitemap, schema, lighter films. Offered, not claimed |
| 10 | CTA band | A firm with a lot to explain? | 40 | | "We build sites that let clients find their exact service and ask for help in one tap." |

No proof or rankings block (no rankings to show); `rankings: []` and a proofNote that says the counts are checked on the date.

### 7c. Where it links in
- `/services/web-development` (auto, via `services`). Also `/services/ui-ux-design` if Q1 confirms design.
- `/digital-marketing-agency-kochi`: add Yesjay (Aluva, with a Kochi branch) as local proof beside Defzen Projects; it helps the page's "local-proof" gate.
- `/case-studies` hub, `/work`, `llms.txt`, the case-studies sitemap.
- There is no finance, legal or professional-services industry page among the 12; do not force it into one. (If a "Professional services" industry is ever added, Yesjay is its first proof.)

### 7d. Records the builder will need
- **SEO-KEYWORDS.md row:** `| /case-studies/yesjay | NEW (30 Sep 2026) | yesjay | yesjay associates · yesjay consultancy · yesjay kerala · yesjay aluva · yesjay.in · ca firm website case study kerala · website for chartered accountants kerala | Yesjay Associates, Kerala: CA firm website (42) | P2 (brand) | Client brand page, website only (founder: "for yesjay, just website"). H1 "Yesjay Associates" + "A new website for a chartered accountancy and advisory firm in Kerala". JSON-LD Article with about = Organization (alternate names Yesjay / YesJay, slogan attributed, LinkedIn + Instagram + Facebook + YouTube sameAs, Aluva address). No Review/AggregateRating; no rankings or SEO claims. Brand SERP on 30 Sep 2026 showed social and directory pages, yesjay.in only for "yesjay.in" (#9) (docs/research/yesjay.md §4). Links in: hub, /services/web-development, /digital-marketing-agency-kochi (local proof), llms.txt |`
- **case-studies.ts header note (draft):** "Yesjay (source docs/research/yesjay.md, founder's brief of 30 Sep 2026): website only. Checked: footer credit 'Powered By Marketlube' and images in our S3 bucket. Yesjay's social media, ads and films are not ours to claim and are not shown; its follower counts never appear. 'Kerala's Leading Consultancy', founded 2012 and '100+ team members' are Yesjay's own words, attributed. Venture-X (yesjayventurex.com, on Wix) is not ours. No staff named, no testimonials quoted, no fees."
- **llms.txt line:** "Yesjay Associates (Aluva, Kerala): new website built by Marketlube for a chartered accountancy and advisory firm: 14 service pages, enquiry forms sorted by service, WhatsApp consultations (live 2026)."
- **Dates:** `published`/`modified` = the real publish date. Site launch: "2026" (between 19 Jan and 11 Apr 2026 by the archive) until the founder gives the day.

---

## 8. Numbers and labels

| Figure | Value | Label | Source line |
|---|---|---|---|
| Pages | 26 | Checked | yesjay.in crawl, 30 Sep 2026 |
| Service pages | 14 | Checked | yesjay.in/services, 30 Sep 2026 |
| Enquiry routes | 3 (WhatsApp, contact form, consultation form) | Checked | yesjay.in, 30 Sep 2026 |
| Inquiry types in the forms | 15 (14 services + Others) | Checked | yesjay.in/contact, /consultation |
| Industries listed | 13 | Checked | yesjay.in home page |
| Branches | 3 (Kochi, Aluva, Kannur) | Yesjay's own | yesjay.in footer |
| Founded | 2012 | Yesjay's own | yesjay.in/about |
| "100+ team members", "1000+ client success stories" | Yesjay's Instagram bio | **Yesjay's claim**, never ours | instagram.com/yesjay__associates |

Never publish: Yesjay's follower counts or any social numbers (not our work); speed or SEO claims; the testimonial giver's name; the careers testimonials (they read like placeholders); blog dates; the directors' names or staff from directories.

---

## 9. Open questions for the founder (defaults applied until answered)

1. Did we **design** the site as well as build it? Default: "built".
2. **Launch date** of the new yesjay.in (the archive places it between 19 Jan and 11 Apr 2026)? Default: "2026".
3. Do we still run or maintain it (content updates, new posts)? Default: say nothing about ongoing work.
4. May we name Yesjay, show its logo and screens, and add it to the client strip?
5. Did we write the site copy (service pages, FAQ)? If yes, the FAQ chapter can say so.
6. Shall we make the §3d fixes (titles, word URLs, sitemap, schema, lighter films) before the case study goes live? They are small and ours to make.
7. The blog shows March 2024 dates on posts written for the new site: real or placeholders?
8. Would Yesjay link to the case study (its footer already credits Marketlube, but links to our Instagram, not marketlube.in)? A footer link to marketlube.in or the case study is the one backlink worth asking for.

---

## Sources (checked 30 Sep 2026)

- yesjay.in: all 26 pages listed in §3a (Playwright crawl in Chrome), home HTML and headers (curl), `/_next/static/chunks/*.css` and JS chunks (Next.js version), `/yesjay.svg`, `robots.txt` and `sitemap.xml` (404).
- `marketlube-website-assets.s3.ap-south-1.amazonaws.com/yesjay/…` (HEAD for Last-Modified).
- Wayback Machine CDX and snapshots: yesjay.in 2018 to 2026 (old template to 19 Jan 2026; new site 11 Apr 2026).
- Instagram @yesjay__associates and @yesjayassociates (logged-out data); YouTube @yesjayassociates; Facebook og data; yesjayventurex.com (WebFetch: Wix, "an initiative by Yesjay Associates").
- WebSearch (US index): the queries in §4. Brave (India): HTTP 429.
- Lighthouse 13.5 (mobile + desktop); working files in `scratchpad/lux/`.
