# E-commerce showcase — research note

Status: COMPLETE (2026-09-28). Written incrementally; sections appear in the order they were finished (3 → 1 → 2 → 6 → 1f/2f → 7 → 4 → 5 → 8).

**TL;DR**

> **Correction, 7 Oct 2026 (founder):** Marketlube built The Healthy Sugar Company's **first online store, on Shopify**, and gave inputs on the WooCommerce store described in §1 ("we only made the shopify version, but guided inputs for woocomemrce version too"). We did **not** build the WooCommerce store. §1 describes HSC's own store, not our work: never present its screenshots, stack, features or launch date as our build. Superseded: §3c's "1 → 3" count, §5a's HSC chips, FAQ, hero and home-strip ideas, §5c's HSC object (the live object is in `src/content/projects/real.ts`) and the "built by Marketlube" reading below; §8 Q1 is answered for HSC. The founder also reports that Marketlube made HSC's launch creatives and packaging design (first round, 7 Oct 2026). No screenshot or archive of the Shopify store exists (Wayback, archive.today and Common Crawl hold none; RDAP dates the domain from 25 Jul 2025; its records last changed on 12 Aug 2026, the day a certificate for its WooCommerce host on Hostinger appeared, after single-name certificates of the kind Shopify issues on 12 Jul 2026), so our work there carries no year on the live site.

- **The Healthy Sugar Company** (thehealthysugarcompany.com):
  - A Kerala (Ernakulam) stevia "zero-calorie sugar replacer" brand: 5 products at ₹499–₹1,199, India-only delivery via India Post.
  - **WordPress 7.1 + WooCommerce 11.1 + Elementor + WoodMart theme on Hostinger**, with **Cashfree One-Click Checkout** (UPI/cards/wallets), WhatsApp chat, Yoast and Meta CAPI. No COD, no subscriptions, no reviews yet.
  - Brand-new (launched around Aug–Sep 2026). It still shows WoodMart demo leftovers that must be fixed before we showcase it.
- **Furnixr** (furnixr.com; .in/.ae don't resolve):
  - A furniture and decor store: ~300 products at Rs 2.7k–48.5k in 7 collections.
  - **Shopify, "Studio" theme heavily customised**, with **WhatsApp ordering**: both the cart and "Buy It Now" hand off to WhatsApp. Also a custom pincode delivery check, Klaviyo and Judge.me.
  - It shows **hard-coded "Verified Buyer" reviews and a "4.7/5 (69 reviews)" placeholder**, which must be fixed before we showcase it.
- Furnixr carries no credit, so **"built by Marketlube" is founder-reported** there; for HSC see the correction above (its WooCommerce store is not our build). No founder ranking claims came with this brief. Spot-checks: both sites are #1 or top 10 for their brand names and don't rank for category terms (§6).
- **Repo:** the e-commerce chip has 6 projects today, only 1 real (Proteinuts Store). §5c has paste-ready `Project` objects for HSC and Furnixr (→ 3 real). They need local-image support in `media.ts` (§5b).
- **§4 proposes 6 concept stores:** Mistline Coffee, Kayavi Store, Drapewell, Ohmline, Barhi House, Lumira Store. Names were checked, and the mock currency (₹/AED) was verified against the real `util.ts`.
- **14 WebP screenshots** are in `public/work/ecommerce/` (§7). Open questions are in §8.

Researcher: build-wave research agent · Date: 2026-09-28 · Branch: redesign/midnight
Scope: (1) The Healthy Sugar Company site, (2) Furnixr site, (3) existing e-commerce work in the repo, (4) 6 mock concept e-commerce projects, (5) how to present an "E-commerce" showcase + exact Project objects for the two real sites.

Rules followed: no src/ edits; no invented metrics/testimonials; founder claims marked "founder-reported"; no personal data saved.

---

## 3 · E-commerce work already in the repo (read 2026-09-28)

Sources read: `src/content/types.ts`, `src/content/projects.ts`, `src/content/projects/{real,concepts-a,concepts-b}.ts`, `src/content/media.ts`. Portfolio = 55 projects (22 real, 33 concept). The `ecommerce` filter chip currently matches **6** projects (only 1 real).

### 3a · Primary category = `ecommerce`

| Slug | Title | Real? | Market | Template | Services | Visuals | Notes |
|---|---|---|---|---|---|---|---|
| `proteinuts-ecommerce` | Proteinuts Store | **real** | kerala | showcase | ecommerce-development, ui-ux-design | media: `proteinTablet` (cover), `proteinMobile`, `proteinReel` | Only real e-com project. `stack: ["Figma","Shopify"]` is marked `// verify`; year 2024 `// verify`. No live URL recorded anywhere in the repo. Not `featured`. |
| `fitfuel-nutrition-ecommerce` | FitFuel Nutrition | concept | india (Hyderabad) | case-study (illustrative metrics) | ecommerce-development, ui-ux-design, performance-marketing | mock: storefront, phones, ads, phone | Subscriptions + stack-builder quiz. |
| `pepperleaf-spices-ecommerce` | Pepperleaf Spices | concept | kerala (Idukki → GCC) | showcase | ecommerce-development, packaging-design | mock: storefront, packaging, phone | **Already covers "spices".** INR/AED/SAR, gifting. |
| `oudhaus-perfumes-ecommerce` | Oudhaus Perfumes | concept | uae (Dubai) | showcase | ecommerce-development, branding | mock: storefront, brand, packaging, phone | **Already covers "oud/perfume".** `featured: true`. |
| `threadloom-ethnic-ecommerce` | Threadloom | concept | kerala (Kannur) | showcase | ecommerce-development, ui-ux-design, social-media-marketing | mock: storefront, phones, social | Handloom; Razorpay/Shiprocket/COD-capping story. |

### 3b · Secondary `ecommerce` tag or storefront visuals

| Slug | Title | Real? | Primary category | Why it's related |
|---|---|---|---|---|
| `cartwise-grocery-app` | Cartwise | concept | apps (market bahrain) | `categories` includes `ecommerce`; services include ecommerce-development. |
| `aveora-skincare-performance` | Aveora Skincare | concept | performance (india) | Gallery has a `storefront` mock; industry retail-ecommerce. Not in the ecommerce chip. |
| `tilecraft-dealer-portal` | Tilecraft | concept | crm-software (oman) | Gallery has a `storefront` mock (B2B dealer ordering). Not in the ecommerce chip. |

Real projects tagged `industry: "retail-ecommerce"` but NOT e-commerce builds: `kursii-seating-brand-identity`, `accounts-crm-dashboard` (industry is a stand-in), `kursii-product-films`, `brand-reels-collection`. Proteinuts' non-store work lives in `proteinuts-packaging` (fmcg-food-brands).

### 3c · Takeaways for the build

- The real e-commerce proof is thin: one real storefront (Proteinuts, device mockups only, no URL). The Healthy Sugar Company and Furnixr would take real e-com from 1 → 3. *(Superseded 7 Oct 2026 for HSC: its project is our first store, on Shopify. Its cards and its page's hero are a flat block in its red with its name (no picture of the Shopify store is on file); its WooCommerce store's screens show only in that page's gallery, captioned as that store.)*
- Concept coverage already includes supplements (FitFuel), spices (Pepperleaf), oud (Oudhaus), handloom (Threadloom), grocery app (Cartwise). New mock concepts (section 4) must avoid duplicating these categories/names.
- `MockArt` has a `storefront` variant; concepts-b.ts header notes the mock prints **₹ or AED only** (seeded), so KSA/Qatar/Bahrain concepts should avoid price-showing variants (storefront, ads, dashboard, product phone) until MockArt supports SAR/QAR/BHD.
- There is no `url`/`liveUrl` field on `Project` today. Real live stores would benefit from one (see section 5).
- Docs cross-refs: `docs/FOUNDER-CHECKLIST.md` B14 (this task); `docs/research/seo-architecture.md` puts `/services/ecommerce-development` on "ecommerce website development Kerala" (Shopify / WooCommerce / selling to the GCC) and plans blog post `shopify-vs-woocommerce-india`.

---

## 1 · The Healthy Sugar Company — thehealthysugarcompany.com (checked 2026-09-28)

Method: HTTP headers + raw HTML of home, shop, collection, product, policy pages; public read-only WooCommerce Store API (`/wp-json/wc/store/v1/products`, `/products/categories`) and WP REST dates; sitemaps. No cart/checkout actions were taken.

### 1a · What it is
- **Brand:** The Healthy Sugar Company ("HSC"); footer: "The Healthy Sugar Company by AES Private Limited". Registered/return address is in Ernakulam district, Kerala (full address + phone deliberately not copied here).
- **Product:** a stevia-based, zero-calorie "sugar replacer" (site copy: "Sweetness you love, health you trust"; "a healthier sugar replacement designed for everyday Indian diets"). Positioned as plant-based, no bitter aftertaste, heat-stable for chai/coffee/baking/traditional sweets, "1:10" usage ratio, FSSAI-licensed, Made in India.
- **Catalogue (Store API, 2026-09-28):** 5 simple products, 1 category ("Stevia Based Sweeteners"; an empty "Sweeteners" category also exists), all INR:
  - 100 g pack — ₹499
  - 200 g pack — ₹799 (was ₹999)
  - 250 g pack — ₹999 (was ₹1,250)
  - 200 g gift pack — ₹749 (was ₹999)
  - 300 g gift pack — ₹1,199 (was ₹1,499)
  - All in stock, 0 reviews, no SKUs. Every title ends "… | 60 Day / 2 Month Pack" regardless of size (copy inconsistency).
- **Audience:** health-conscious Indian households — people with diabetes, keto/fitness users, families cutting sugar ("Kids, adults, moms & diabetics alike"). India-only.
- **Age of the store:** the products were created 18 Aug – 1 Sep 2026 and edited as recently as 28 Sep 2026; logo/favicon uploaded Aug 2026; first blog post 13 Aug 2026. So this is a **brand-new store (launched ~Aug–Sep 2026)**, still being edited. (The "Home Basic" page itself is dated 2021 because it came from the theme's demo import.)
- **Claims on the client's own site** (theirs, NOT Marketlube results — never reuse as our metrics): "1 Lakh+ families served", "98% of tasters agreed…", "96% of health-conscious users felt more confident…", "patented stevia blend". Unverified.

### 1b · Platform & stack (verified from headers/HTML)
- **WordPress 7.1.2 + WooCommerce 11.1.1**, page builder **Elementor 4.2.4**, theme **WoodMart** (with a `woodmart-child` child theme).
- Hosting: **Hostinger** (headers `platform: hostinger`, `panel: hpanel`, `server: hcdn`), **LiteSpeed Cache** (`x-litespeed-cache: hit`), PHP 8.3.
- Payments: **Cashfree** (plugins `cashfree` + `cashfree-occ-v2.5.0` = Cashfree One-Click Checkout). The product page's **"Buy Now"** is the Cashfree OCC button, restyled with custom CSS (a comment in the page reads "CASHFREE OCC BUY NOW — EXACT VISUAL MATCH"). No Razorpay found. **No COD mentioned** anywhere (policy: "Orders are generally processed after successful confirmation of payment").
- Other plugins seen: Yoast SEO v28.5 (schema graph, breadcrumbs, sitemaps), Easy Meta CAPI (Meta Conversions API), Click to Chat for WhatsApp (floating "WhatsApp us"), Contact Form 7, Safe SVG. No GA4/GTM tag in the server HTML (may be injected another way — not verified).
- Schema: WooCommerce/Yoast `Product` + `Offer` + `Brand` + `BreadcrumbList` on product pages; `CollectionPage` on the category.

### 1c · Design system (from theme variables)
- Fonts: **Poppins** (titles 600, product titles 500) + **Lato** (body 400/700), via Google Fonts.
- Colour: primary **#de3844** (rgb 222,56,68 — a warm red), hover **#c92f3a / #b92833**; titles #242424; body text #767676; WhatsApp green #25d366; theme's alt yellow #fbbc34 (WoodMart default). (Visual impressions from the screenshots are in 1f.)

### 1d · UX features found
- Header: announcement bar "FREE SHIPPING FOR ALL ORDERS", mini-cart with ₹ total, login/register, search with live product suggestions.
- Home: hero ("Sweetness you love, health you trust" + Shop Now/About us), benefit tiles (Zero-Calorie, No Glycemic Index, Diabetic Friendly, Guilt Free Sweetness — each with Shop now), "Why choose HSC?" feature grid, **best-sellers carousel** (sale badges -20%/-25%, quick view, wishlist, compare), blog teaser.
- **Product page:** gallery with zoom ("Click to enlarge"; the 100 g pack has 8 images), qty stepper, **Add to cart + Buy Now (Cashfree one-click)**, "People are viewing this right now!" social-proof widget, benefit icons, trust row (free shipping, free returns, 24x7 email support, FSSAI), long-form sales section, **comparison table** (HSC vs other sweeteners vs refined sugar), FAQ accordion, tabs (Description / Reviews / Shipping and Delivery), WooCommerce reviews (0 so far), related products.
- **Collection/shop:** sidebar filters (price slider, brand, stock status/on sale), top-rated widget, sorting (popularity/rating/latest/price), products-per-page (9/12/18/24), breadcrumb.
- Gifting: 200 g and 300 g **gift packs** (no bundle builder, no subscriptions).
- Shipping: **India only** ("serviceable locations within India"), dispatch 1–3 business days, delivery ~3–7 business days via **India Post** (Speed Post / Express Parcel) with tracking. **No GCC/international shipping.**
- Returns: consumables not returnable once opened; damaged/wrong/missing items reported within 48 h.
- **No "by Marketlube" / designer credit** anywhere in the HTML (searched for "marketlube", "designed/developed/powered by").

### 1e · QA issues worth fixing before we showcase it (verified 2026-09-28)
1. Leftover **WoodMart demo copy on the live homepage**: headings "WOODMART COLLECTIONS", "OUT BLOG POSTS" (typo), and the line "WoodMart is a powerful eCommerce theme for WordPress."
2. The homepage `<title>` is **"Home Basic - The Healthy Sugar Company"** (the demo page's name); no meta description on home, shop, category or product pages.
3. **Nine lorem-ipsum demo portfolio pages** (e.g. `/portfolio/potenti-parturient-parturie/`) are live and listed in `portfolio-sitemap.xml`; `/checkout/`, `/basket/`, `/wishlist/`, `/compare/` are in `page-sitemap.xml`; the sitemap index uses `http://`.
4. The "People are viewing this right now!" counter is "--" in the server HTML and showed "36" in the browser.
   - WoodMart's visitor counter can be set to show a random number. Confirm it's live data; otherwise it's false social proof (the same dark-pattern risk as 2e-2).
5. Typos: "dibetics", "Sweetner". Product titles are very long Amazon-style strings, and all say "60 Day / 2 Month Pack".
6. The blog author archive URL exposes an email-style username (not repeated here) — recommend a display-name/slug change.

## 2 · Furnixr — furnixr.com (checked 2026-09-28)

Domain search: **furnixr.com** is live (www redirects to apex). furnixr.in, furnixr.ae, furnixr.co.in, furnixr.store, furnixr.shop do not resolve / no response. WebSearch "Furnixr furniture" confirmed furnixr.com + Instagram @furnixr (plus unrelated look-alikes "Furnix Furniture" in the UK/Kenya — different companies, don't confuse).

Method: headers + raw HTML of home, `/collections/chairs`, two product pages; public read-only Shopify JSON (`/products.json`, `/collections.json`); sitemap. No cart/checkout/WhatsApp actions were taken.

### 2a · What it is
- **Brand:** Furnixr — furniture and home decor, INR pricing (`Rs.`), `content-language: en-IN`, store country IN. Search-engine snippets (from its own pages/Instagram) describe it as a "manufacturer and importer of premium metallic furniture" that "ships worldwide" — not verified on the site itself.
- Positioning line on the site: **"Crafted for considered living."** Hero: "COMFORT — made from only natural materials"; "Designed for modern living. Uncompromising quality meets architectural elegance."
- **Catalogue (Shopify JSON, 2026-09-28):** ~300 products, 7 live collections: Chairs (38), centre tables (34 — handle `tables`), Side Table (23), Outdoor Chairs (10), Wall Decor (8), Footstools & pouffes (6), Best Sellers (4). SKU families include dining tables, tea/centre tables, shelves, consoles, end tables, pouffes, cots, bar chairs, mirrors, benches, partitions and swings. Prices run from about Rs 2,700 (wall decor) to Rs 48,499 (median ≈ Rs 8,600). Many products have a "Metal shade" option (finish swatches), which fits the metal-furniture description.
- **Timeline:** 157 products imported in Mar 2024 and 20 in Sep 2024 (SKU-coded names like "Dining Table FXD27"). Then **123 new products in Jun 2026** (named pieces such as Velmont, Arcelia, Quintessa), the current collections published 8–10 Jul 2026, blog posts dated 27 Jun 2026, and a share image named "ChatGPT_Image_Jun_10_2026…". So the store has run since early 2024 and was **rebuilt/relaunched around Jun–Jul 2026**. Founder-reported: Marketlube did this build. Not verifiable from the site: no credit anywhere.
- **Audience:** Indian urban homeowners and designers buying statement metal-frame furniture online (living, dining, outdoor), plus B2B/interior buyers via WhatsApp (inferred).

### 2b · Platform & stack (verified)
- **Shopify** (`powered-by: Shopify`, Cloudflare edge). Theme **"Studio" v13.0.1** (Shopify theme store #1431, a free OS 2.0 theme), heavily customised. The custom sections use `fxr-` / `cd-` class prefixes. Font **Outfit** (300–800) from Google Fonts.
- Apps: **Judge.me** (reviews), **Klaviyo** (email/SMS: `Viewed Product` tracking), floating **WhatsApp** chat button.
- **Checkout is WhatsApp-based (custom code):**
  - The cart drawer's main button is **"Order via WhatsApp"**: `sendCartToWhatsApp()` reads `/cart.js` and opens `wa.me/<store number>` with the cart pre-filled.
  - On product pages, **"Buy It Now" is repurposed as a WhatsApp redirect** (source comment: "UPDATED: Buy It Now is now a button for WhatsApp redirect").
  - No Shopify dynamic-checkout/payment button on the page. **No Razorpay/COD/EMI integration was seen.** Payment presumably happens off-site after the WhatsApp conversation (unverified).
- Custom **pincode "Check Delivery Estimate"** box on product pages (6-digit input).
- AJAX add-to-cart (`/cart/add.js`) into a custom slide-out cart with trust badges ("Secure", "Fast Dispatch").

### 2c · Design system (from HTML/CSS; screenshots in 2f)
- Type: Outfit (geometric sans) throughout. Mega-menu with product thumbnails per category (Tables → Side Table / Centre Tables / Footstools & pouffes; Chairs → Outdoor / Indoor; Wall Decor).
- Home sections: hero; "Shop by Category"; "Handcrafted Collection — Best Sellers" cards with "Only 1 Left" + "Ready to dispatch" badges; "Curated Spaces — Shop by Room" (Living Room / Dining / Outdoor); a marquee of claims; a testimonial; "Customer Story"; "From the Journal" blog; FAQ; newsletter.

### 2d · UX features found
- **Product page:**
  - Gallery (up to 8 images; "1 / 5" counter), "Only 1 left" scarcity badge, price "Inclusive of all taxes · Free delivery above Rs. 5,000", qty stepper.
  - **Add to Cart + Buy It Now (→ WhatsApp)** and the pincode delivery estimate.
  - Accordions: Product Overview / Specifications / Delivery & Installation / Warranty. The copy is generic ("Please refer to the product images…"; dispatch 5–7 business days; installation in selected pincodes; 12-month warranty).
  - Then a "Gallery" and "Customer Reviews".
- **Collection page:** availability + price-range filters, 9 sort options, product count, SEO intro text, cards with scarcity + "Ready to dispatch" + Add to Cart.
- **Cart:** slide-out drawer, subtotal, **Order via WhatsApp**.
- Blog ("Journal") + FAQ on home.

### 2e · QA / honesty issues to fix BEFORE Marketlube showcases it (verified 2026-09-28)
1. **Hard-coded "Verified Buyer" reviews.** The same two reviews (initials + "Verified Buyer", "2 days ago" / "1 week ago") appear on different products. Judge.me's own data on those pages shows an average rating of **0.00**, so they are not real Judge.me reviews. The home page also repeats **"4.7/5 (69 reviews)" on every product** and has a template testimonial attributed to a customer in "New York, USA".
   - Legal risk in India: fake reviews fall under the CCPA's advisories and BIS **IS 19000:2022** on online reviews.
   - Showcasing it as-is would put Marketlube's name on fabricated social proof. **Must fix first.**
2. **"Only 1 Left" on every card**: confirm it's real inventory. If not, it's "false urgency" under the CCPA *Guidelines for Prevention and Regulation of Dark Patterns, 2023*.
3. **Contradictory promises:**
   - Home marquee: "Free Worldwide Shipping" + "Lifetime Warranty".
   - Home FAQ: "10-year structural warranty", "returns within 30 days", "white-glove delivery", "design concierge".
   - Product pages: "12-month manufacturing warranty", "free delivery above Rs. 5,000".
   - Pricing is INR-only.
4. **No policy pages.** `/policies/shipping-policy` and `/policies/refund-policy` return 404, and the footer has no privacy/terms/refund/shipping links. The Consumer Protection (E-Commerce) Rules 2020 expect these, and Meta/Google ad accounts need them.
5. SEO basics:
   - The home `<title>` is just "Furnixr", and the home page has no meta description (og:description = "Furnixr").
   - Search results still show a dead `/collections/consolex` (404).
   - Handles like `untitled-jun23_11-11-54`, `wall-decore-*`.
   - Four products priced Rs 0.00.
   - Option-name typos ("Metel shade", "Meterial shade", "Matel shade").
   - A blog post with the slug `test` is linked from home.
6. Public contact on the site is a free-mail address + a mobile number (not copied here). A domain email would look more established.

## 6 · Ranking spot-checks (2026-09-28)

Tool: Claude Code WebSearch (a **US-only** index/locale). An Indian user's Google results will differ (localisation, personalisation, freshness), and rankings change daily. Positions are counted from the returned result list (about 9–10 results per query). **No rankings for these two sites were claimed by the founder in this brief**, so nothing here is "founder-reported".

| Query | Site | What we saw |
|---|---|---|
| `"The Healthy Sugar Company"` | thehealthysugarcompany.com | **#1** (home page). The engine's summary described "tablets, syrup, powder, and sachets" and "rated 4.9/5 by over 10,000 customers". **That text is not on the live site today** (5 powder packs only; 0 reviews) — likely a stale snippet from an earlier version of the site. Don't reuse. |
| `thehealthysugarcompany.com` | same | **#1**; same stale description. |
| `The Healthy Sugar Company stevia sweetener Kerala` | same | **Not in the top ~9** (Kerala spice shops, stevia brands). |
| `zero calorie stevia sugar replacer India buy online` | same | **Not in the top 10** (Flipkart, 1mg, Amazon.in, Sugar Free Green, Sweetmate, So Sweet…). Expected for a store launched in Aug–Sep 2026. |
| `Furnixr` | furnixr.com | Instagram @furnixr ranks #1–#3; a Zelda wiki page #4; **furnixr.com home #5**; product pages #6–#8 (Cot FXCT03, Console FXC13, Arcelia); `/collections/consolex` #9 (**now a 404**). |
| `Furnixr furniture` | furnixr.com | Instagram @furnixr #1 and #3; unrelated "Furnix Furniture" pages; **furnixr.com #9**. |
| `premium metal furniture online India Kerala centre table side table` | furnixr.com | **Not in the top 9** (Nilkamal, Urban Ladder, Freedom Tree, WoodenStreet, Cedar Home Store…). |

Takeaway: both sites win their own brand name (Furnixr only weakly, behind its Instagram) and don't yet rank for category terms. Don't write any SEO outcome for either project until Search Console data exists.

## 1f / 2f · Visual read from the screenshots (2026-09-28)

**The Healthy Sugar Company:**
- White and a light graph-paper grid with one warm red (#de3844). Bold Poppins uppercase headings; a lowercase italic "hsc" logo lockup in red.
- The hero is a two-slide slider: the pack render on the grid, with the headline "Sweetness you love, health you trust" + Shop Now/About Us.
- Three red icon tiles (No Glycemic Index / Diabetic Friendly / Guilt Free Sweetness), then a "Why Choose HSC?" 6-point grid around a pack render, then a best-sellers row with -20%/-25% and NEW badges plus HACCP/"K" marks on the product images.
- The collection hero is a lifestyle photo (woman with a cup by a rainy window) under a huge white "Stevia Based Sweeteners" title, with category tabs.
- Product page: big grid-backed pack image, long title, red price, black ADD TO CART + red BUY NOW, a **"Pay securely using Cashfree" strip (GPay, PhonePe, Paytm, Visa, Mastercard, RuPay, UPI)**, "36 People are viewing this right now!" (the number is filled by JS at view time) and a yellow "Free shipping across India on your first order" ticket. That contradicts the header's "Free shipping for all orders".
- **Mobile:** WoodMart sticky bottom bar (Shop / Filters / Wishlist / Cart / My account). The floating WhatsApp button **overlaps the Add to Cart / Buy Now buttons** on the product page (UX fix).
- The desktop hero's text block renders at `opacity:0` until the theme's entrance animation runs. In headless Chrome it never ran (probably LiteSpeed "delay JS until interaction"), so the published desktop shots force the finished state via CSS. Mobile rendered normally.
- The homepage has **no `<h1>`**.

**Furnixr:**
- Warm sand background (#ebe5d9) with white rounded product cards, near-black ink (#1a1a1a), metallic gold (#d4af37 → #aa7700) for the gradient wordmark and accents, and black pill buttons with a circular arrow chip.
- Type: Outfit (UI + heavy uppercase section titles like "SHOP BY CATEGORY", "BEST SELLERS"); Montserrat thin for the giant "COMFORT" hero word; Manuale (serif) for product names in mobile cards.
- The hero is a full-bleed photo of a velvet-and-gold bar stool on peach.
- Home sections: category tiles with lifestyle photos, "Best Sellers" cards, "Shop by Room" tabs, a claims marquee, reviews, Journal, FAQ. There's a WhatsApp chat bubble ("Need help with your purchase? Chat with us").
- The first product in "Chairs" (Velmont) is photographed with its factory plastic wrap and a "SOFA" sticker. The shots therefore use **Arcelia** (product) and **Footstools & pouffes** (collection).
- The desktop "long" image is cropped to end after Best Sellers, so the "4.7/5 (69 reviews)" placeholder and the "Free Worldwide Shipping / Lifetime Warranty" marquee are **not** in our assets. "ONLY 1 LEFT" badges are still visible on cards (see 2e-2).

## 7 · Images saved — `public/work/ecommerce/` (WebP, ≤ 2000 px wide, all ≤ 250 KB)

Captured 2026-09-28 with Playwright + Chrome. Desktop = 1440×900 @2x (saved at 2000×1250); mobile = 390×844 @3x (1170×2532). "-long" = a scrolling-preview strip (saved at 2000 px wide). Read-only browsing: no cart, checkout or WhatsApp actions.

| File | Page | Notes |
|---|---|---|
| `site-the-healthy-sugar-company-desktop.webp` | Home, desktop hero | Hero entrance animation forced to its finished state (see 1f); 76 KB |
| `site-the-healthy-sugar-company-desktop-long.webp` | Home, top → best sellers | Ends **before** the leftover "WOODMART COLLECTIONS" block; 243 KB (243,136 bytes), 2000×3778 (shows the client's own "98% of tasters" line — never reuse it as our claim) |
| `site-the-healthy-sugar-company-mobile.webp` | Home, mobile hero | 70 KB |
| `site-the-healthy-sugar-company-product-desktop.webp` | 100 g pack product page | Shows the Cashfree/UPI trust strip; 102 KB |
| `site-the-healthy-sugar-company-product-mobile.webp` | same, mobile | 101 KB |
| `site-the-healthy-sugar-company-collection-desktop.webp` | "Stevia Based Sweeteners" category | Filters + grid; 146 KB |
| `site-the-healthy-sugar-company-collection-mobile.webp` | same, mobile | 168 KB |
| `site-furnixr-desktop.webp` | Home, desktop hero ("COMFORT") | 59 KB |
| `site-furnixr-desktop-long.webp` | Home, top → best sellers | Cropped before the placeholder ratings/marquee; 212 KB, 2000×3556 |
| `site-furnixr-mobile.webp` | Home, mobile hero | 75 KB |
| `site-furnixr-product-desktop.webp` | Arcelia product page | Pincode delivery estimate + Add to Cart / Buy It Now (→ WhatsApp); 51 KB |
| `site-furnixr-product-mobile.webp` | same, mobile | 60 KB |
| `site-furnixr-collection-desktop.webp` | "Footstools & pouffes" collection | 82 KB |
| `site-furnixr-collection-mobile.webp` | same, mobile | 89 KB |

Caveat for the build: these are **the clients' live sites as of 2026-09-28**. Get the founder's OK to publish them (and ideally the clients' written OK) before they go live on marketlube. "ONLY 1 LEFT" badges are visible in the Furnixr product/collection shots.

## 4 · Six mock concept e-commerce projects (all `real: false` → noindex + "Concept" badge)

**Ground rules:**
- **Avoid duplicates.** Spices (Pepperleaf), oud (Oudhaus), supplements (FitFuel), handloom (Threadloom) and grocery (Cartwise) already exist as concepts.
- **Two of the six extend existing fictional brands** so the concept universe stays coherent (brand → store, like Proteinuts):
  - *Kayavi Ayurveda*: its branding concept already says the family "wanted to sell its in-house oils to guests after they flew home".
  - *Lumira Jewels*: showrooms in Calicut + Deira.
- **All use `template: "showcase"` with NO `metrics`**, not even illustrative ones. Nothing can be mistaken for a result.
- **Name checks** (WebSearch, US index, 2026-09-28): no exact brand matches for "Mistline Coffee", "Drapewell", "Ohmline", "Barhi House".
  - **Rejected** because real brands exist: "Nuqta" (modest-fashion stores in Dhaka and KSA), "Rutab" (UK luxury dates), "Upperi" (a Kochi snack brand, 2025), "Voltaq" (too close to Volta Charger).
  - This is not a trademark search. Do one before any of these names goes public.
- **Currency in the mocks:** `MockArt` prints ₹ or "AED " from a hash of `brand·variant·headline` (`src/components/art/mock/util.ts` → `makeCtx`: a domain draw, then a currency draw).
  - I replicated `makeCtx` and **chose every headline below so that it prints ₹ on Kerala work and AED on UAE work**. The expected currency/domain is noted per mock.
  - **Verified 2026-09-28** by running the real `util.ts` (`node --experimental-strip-types`) on every headline listed below. If a headline or brand string is edited, re-check it.
  - Side finding in the existing concepts:
    - `oudhaus-perfumes-ecommerce` storefront "Oud, reimagined" (Dubai) renders **₹**. That's a mismatch; change the headline.
    - `pepperleaf-spices-ecommerce` storefront renders **AED**. That's defensible, since Pepperleaf sells in INR and AED.
- **Palettes:** accents were picked in the empty 260°–345° hue gap of the current portfolio (plus reuses for the two extensions), so the /work grid doesn't get two look-alike cards.

| # | Title (slug) | One-liner | Market · location | Platform | Industry | Palette [bg, accent, ink] |
|---|---|---|---|---|---|---|
| 1 | **Mistline Coffee** (`mistline-coffee-ecommerce`) | Wayanad estate coffee, roasted to order and sent on a schedule. | kerala · Kalpetta, Wayanad | Shopify + Shopify Subscriptions | fmcg-food-brands | `#170d0a` `#f0543c` `#fdf1ea` (roast brown, coffee-cherry red, cream) |
| 2 | **Kayavi Store** (`kayavi-ayurveda-ecommerce`) | The retreat's in-house oils, shipped to guests after they fly home. | kerala · Varkala | Shopify + Shopify Markets (INR/EUR/AED) | beauty-wellness | reuse Kayavi `#1f2b1c` `#dba43e` `#f2eee0` |
| 3 | **Drapewell** (`drapewell-modest-fashion-ecommerce`) | Abayas cut by height, not by S, M and L. | uae · Dubai | Shopify, English + Arabic (RTL) | fashion-textiles | `#1e0f1c` `#f29fb5` `#fbf2f4` (plum, rose, blush) |
| 4 | **Ohmline** (`ohmline-accessories-ecommerce`) | Chargers, cables and cases, matched to your device before you buy. | uae · Sharjah | WooCommerce + custom compatibility plugin | retail-ecommerce | `#08070d` `#ff3fb4` `#fdf0f8` (ink, electric magenta) |
| 5 | **Barhi House** (`barhi-house-dates-ecommerce`) | Dates and gift boxes built for the Ramadan rush and corporate orders. | uae · Al Ain | Headless: Next.js on the Shopify Storefront API | fmcg-food-brands | `#1b0f17` `#a970ff` `#f7f1ea` (date-plum, Ajwa violet) |
| 6 | **Lumira Store** (`lumira-jewels-ecommerce`) | Everyday gold, priced live at today's rate. | kerala · Calicut (+ Deira showroom) | Custom: Next.js + Medusa + gold-rate pricing service | jewellery | reuse Lumira `#101727` `#d4a55c` `#f7f0e2` |

Mix: 3 Kerala + 3 UAE; Shopify ×3, WooCommerce ×1, headless ×1, custom ×1, matching the service page's "Shopify / WooCommerce / Headless" bento. KSA/Qatar/Oman concepts are held back until MockArt can print SAR/QAR/OMR (see the concepts-b.ts header).

### 4.1 Mistline Coffee (concept)
- category `ecommerce`; categories `["ecommerce","packaging-print"]`; services `["ecommerce-development","packaging-design"]`; year 2026; accent `#f0543c`.
- cover: `storefront`, headline **"Roasted this week in Wayanad"** (→ ₹, mistline.com). gallery: `packaging` "Wayanad Robusta"; `phone` **"Your beans ship Monday"** (→ ₹).
- deliverables: Shopify storefront · Roast-to-order subscriptions · Grind & brew-method selector · Bag and label system · Brew guides.
- stack: Shopify · Shopify Subscriptions · Razorpay · Shiprocket · Klaviyo.
- summary: "Mistline roasts coffee from family estates around Kalpetta. We designed a store that sells freshness first, with a roast date on every bag, and turns one-off buyers into subscribers."
- challenge: "Most small Wayanad growers sell their beans green to traders and never meet the people who drink them. Mistline's owners roasted their own lots for a circle of cafés and friends who ordered on WhatsApp, and every order meant a conversation about grind size and delivery dates.\n\nThey wanted a store that explains what makes an estate coffee different, handles grind options without confusion, and makes reordering automatic."
- approach:
  - **Roast date on every bag.** Orders roast twice a week, and each product page shows the next roast and dispatch date.
  - **Grind for your brewer.** Pick filter kaapi, French press, espresso or moka pot, with a short brew guide for each.
  - **Subscribe, skip, swap.** Fortnightly or monthly deliveries, with one-tap skip and swap.
  - **Estate stories.** Lot pages with altitude, process and the family behind the beans.
- outcome: "A roast-to-order store with subscriptions and brew guides, and bags that tell each estate's story."

### 4.2 Kayavi Store (concept; extends `kayavi-ayurveda-branding`)
- category `ecommerce`; categories `["ecommerce","ui-ux"]`; services `["ecommerce-development","ui-ux-design"]`; year 2025; accent `#dba43e`.
- cover: `storefront` **"The oils our doctors use"** (→ ₹, kayavi.com). gallery: `phones` **"Build your ritual"** (→ ₹, kayavi.com); `packaging` "Nalpamaradi Oil".
- deliverables: Shopify storefront · Ritual-builder quiz · Ingredient & usage pages · International checkout (INR, EUR, AED) · Refill reminders.
- stack: Shopify · Shopify Markets · Razorpay · DHL Express · Judge.me.
- summary: "Kayavi's guests kept asking how to buy the oils they were treated with once they were home in Europe or the Gulf. We built the retreat a store that explains each oil the way its doctors would, and ships it abroad without surprises at the door."
- challenge: "Kayavi sold its oils at the reception desk. Guests who wanted more after they flew home had to email the retreat and wire money, and many simply gave up.\n\nThe store had to carry the brand's calm, clinical tone, explain classical formulations to first-time buyers, and handle international shipping, currencies and duties from day one."
- approach:
  - **Labels become pages.** Ingredients, how to use, who it suits and what it pairs with, in the same hierarchy as the bottle.
  - **A ritual, not a cart.** Three questions build a morning and evening ritual of two or three products.
  - **Shipping to where guests live.** INR, EUR and AED prices, with duties shown at checkout and delivery estimates by country.
  - **Refill on time.** Reminders timed to each bottle's size.
- outcome: "Kayavi's oils now travel home with its guests, in the same calm, careful voice as the retreat itself."

### 4.3 Drapewell (concept)
- category `ecommerce`; categories `["ecommerce","ui-ux"]`; services `["ecommerce-development","ui-ux-design"]`; year 2026; accent `#f29fb5`.
- cover: `storefront` **"Abayas for every hour"** (→ AED, drapewell.com). gallery: `phones` **"Your length, remembered"** (→ AED); `social` "The Eid edit"; optional `phone` **"Your Eid order is out"** (→ AED).
- deliverables: Bilingual storefront (English/Arabic, RTL) · Fit-by-height selector · Seasonal edits & lookbooks · Buy-now-pay-later checkout · Same-day Dubai delivery setup.
- stack: Shopify · Shopify Translate & Adapt · Tabby · Tamara · Aramex.
- summary: "Drapewell designs everyday and occasion abayas in Dubai. We built a bilingual store that tackles modest fashion's hardest online problem, fit, by asking for height instead of a size."
- challenge: "Drapewell's customers bought in the boutique because length is everything: an abaya two inches off either drags or looks borrowed. Online, standard size charts led to exchanges, and the old store was English-only for customers who browse in Arabic.\n\nThe brand also sells in bursts around Ramadan and Eid, so new edits had to launch on time and the store had to stay fast when everyone arrives at once."
- approach:
  - **Fit by height.** Choose a length by height and preferred fall, saved to the account for next time.
  - **Two languages, one store.** A full Arabic storefront with right-to-left layouts, not a translated overlay.
  - **Pay your way.** Cards, Apple Pay, cash on delivery and split payments through Tabby and Tamara.
  - **Edits on a timer.** Ramadan, Eid and summer-linen collections scheduled to go live on the day.
- outcome: "Drapewell now sells online in both languages, with lengths chosen by height and seasonal edits that launch on schedule."

### 4.4 Ohmline (concept)
- category `ecommerce`; categories `["ecommerce","performance"]`; services `["ecommerce-development","performance-marketing"]`; year 2025; accent `#ff3fb4`.
- cover: `storefront` **"Find by device"** (→ AED, ohmline.com). gallery: `phone` **"Fits your phone"** (→ AED, ohmline.com); `phones` **"Build a charging kit"** (→ AED).
- deliverables: WooCommerce store · Find-by-device compatibility finder · Bundle builder · Wholesale price tier · Google Shopping & Meta catalogue feeds.
- stack: WooCommerce · Custom compatibility plugin · Tabby · Aramex · Google Merchant Center.
- summary: "Ohmline sells charging and protection accessories to shoppers and resellers across the UAE. We built a WooCommerce store around one question, 'will it fit my device?', and wired its catalogue into Google Shopping and Meta."
- challenge: "Accessories turn into a returns business when compatibility is guesswork. Ohmline's listings used manufacturer codes that meant nothing to shoppers, and most support messages asked the same thing: does this work with my phone?\n\nThe company also sold wholesale to phone shops over WhatsApp and spreadsheets, and wanted those orders in the same system without showing trade prices to retail customers."
- approach:
  - **Start with the device.** Pick your phone, laptop or tablet once, and every listing filters to what fits: wattage, connector, case model.
  - **Kits that make sense.** A matched charger, cable and case in one tap.
  - **Retail and trade in one store.** Approved resellers log in for trade prices and bulk quantities.
  - **Feeds that stay accurate.** Nightly feeds to Google Shopping and Meta, so ads never promote stock that's gone.
- outcome: "Ohmline's store now answers the compatibility question before the cart, serves retail and trade customers from one catalogue, and keeps its ads in step with its stock."

### 4.5 Barhi House (concept)
- category `ecommerce`; categories `["ecommerce","packaging-print"]`; services `["ecommerce-development","packaging-design"]`; year 2026; accent `#a970ff`.
- cover: `storefront` **"Ramadan gifting, sorted"** (→ AED, barhihouse.co). gallery: `phones` **"Build your box"** (→ AED); `packaging` "Khalas Reserve"; optional `phone` **"Office order confirmed"** (→ AED).
- deliverables: Headless Next.js storefront · Build-your-box configurator · Corporate bulk-order portal · Gift notes & scheduled delivery · Box and sleeve design.
- stack: Next.js · Shopify Storefront API · Tabby · Custom box builder · Scheduled delivery.
- summary: "Barhi House packs dates from farms around Al Ain into gift boxes for Ramadan, Eid and corporate gifting. We built a headless store with a box builder and a bulk-order portal, so a company can send hundreds of personalised boxes as easily as one."
- challenge: "Most of Barhi House's year happens in a few weeks. Around Ramadan and Eid, orders arrived by phone, email and WhatsApp, corporate clients sent spreadsheets of addresses, and the team re-typed everything into a courier portal at night.\n\nThe brand needed one store for a single gift box and a company-wide order alike, with delivery timed around iftar, and it had to stay fast on the busiest days of the year."
- approach:
  - **Build a box.** Choose a size, then fill it by variety (Khalas, Barhi, Sukkari, Medjool) or stuffed dates, with the box drawn as you go.
  - **Corporate orders without the spreadsheet.** Upload a recipient list, add a logo sleeve and pay once. Each box ships to its own address on the chosen day.
  - **Timed for iftar.** Ramadan delivery slots that arrive before sunset, and scheduled Eid delivery.
  - **Fast under the rush.** A headless storefront built for its busiest weeks.
- outcome: "Barhi House now takes gift, bulk and corporate orders in one place, with every box built, labelled and scheduled online."

### 4.6 Lumira Store (concept; extends `lumira-jewels-branding`)
- category `ecommerce`; categories `["ecommerce","ui-ux"]`; services `["ecommerce-development","ui-ux-design"]`; year 2026; accent `#d4a55c`.
- cover: `storefront` **"Hallmarked, priced live"** (→ ₹, lumira.com). gallery: `phone` **"Book a showroom visit"** (→ ₹, lumira.com); `phones` **"Try at home"** (→ ₹).
- deliverables: Custom storefront · Live gold-rate pricing engine · Price breakdown on every piece · Try-at-home & showroom booking · Video-call consultations.
- stack: Next.js · Medusa · Gold-rate pricing service · Razorpay · Insured jewellery shipping.
- summary: "After its rebrand, Lumira wanted younger customers to buy everyday gold online. We built a custom store that prices every piece from the day's gold rate and shows exactly how that price is made."
- challenge: "Gold prices move every day, and most jewellers either hide prices online or show numbers that are stale by lunchtime. Lumira's younger customers expected to see the price, check the hallmark and pay online, while its bridal customers still wanted to see and touch before committing.\n\nThe store had to do both: sell lightweight everyday pieces end to end, and turn bridal browsing into booked appointments."
- approach:
  - **Priced by the rate, shown in full.** Each price is built from the day's 22K/18K rate, the weight and the making charge, with the breakdown one tap away.
  - **Hallmark on the page.** Every piece shows its BIS hallmark HUID, so buyers can verify it before paying.
  - **Try before you commit.** Book a try-at-home visit in Calicut or a showroom slot in Calicut or Deira.
  - **A jeweller on video.** Video consultations for bridal sets, with the shortlist saved to the account.
- outcome: "Lumira now sells everyday gold online at transparent, live prices, and its bridal enquiries arrive as booked appointments."

## 5 · How to present the "E-commerce" showcase + the two real Project objects

### 5a · Where it shows up (three touchpoints, one data source)

1. **`/services/ecommerce-development` gets a "Stores we've built" band.** This is the main showcase. Today the page runs hero stage → overview → deliverables bento → process → `ServiceWork` (5 cards, real first) → FAQ → CTA.
   - Put the band **right after the hero stage**, or render it in place of `ServiceWork` when `service.slug === "ecommerce-development"`.
   - **Real stores first, as big "live" cards:**
     - A browser frame showing `site-<slug>-desktop-long.webp`. It slow-scrolls (translateY over ~8 s) when in view or on hover; under `prefers-reduced-motion` it's static on the top frame.
     - An overlapping phone frame with `site-<slug>-mobile.webp`.
     - Chips for the platform and the checkout detail that makes each store interesting: **WooCommerce · Cashfree UPI one-click** for HSC; **Shopify · WhatsApp ordering · pincode delivery check** for Furnixr. *(Superseded 7 Oct 2026: HSC's WooCommerce store is not our build and is not in the band.)*
     - Two links: "Case study →" (`/work/<slug>`) and "Visit live store ↗". Show the second only once the founder confirms the client is OK with it.
     - Proteinuts Store (real, device mockups from Cloudinary) joins as the third real card.
   - **Then a "Concept lab" row** of the concept stores, all mock `storefront` art: FitFuel, Pepperleaf, Oudhaus, Threadloom + the six in §4. Each card carries the existing "Concept" badge, and the row gets a one-line note: "Concept work shows how we'd approach a category; it isn't client work." Concept pages stay noindex.
   - Small content tweaks on the same page:
     - Add **"Cashfree"** and **"WhatsApp Business"** to the service's `tools` (both are now proven by real work).
     - The FAQ "Do you support COD and UPI?" can point to the HSC store (UPI via Cashfree). *(Superseded 7 Oct 2026: not our build, so never.)*
     - The hero stage's base photo could rotate to `furnixrHome` or `hscHome` once local media works (it's `proteinTablet` today). *(Superseded 7 Oct 2026: never `hscHome`.)*
2. **`/work?type=ecommerce` needs no new UI.** The E-commerce chip already exists (`ProjectCategory "ecommerce"`, `SERVICE_CATEGORY` maps the service to it). `WorkExplorer` already lists real work first and concepts under "Concept lab" with a badge.
   - With both real objects below, the chip goes from 6 (1 real) → **8 (3 real)**, and → **14 (3 real + 11 concepts)** once §4 lands.
   - Optional later: a secondary facet "Shopify / WooCommerce / Headless / Custom" driven by a new `platform` field (5b). Only worth it once there are ≥ 3 real stores per platform.
3. **Home page: a slim teaser.** Don't add another full section: the home already has 11 plus the CTA band, and other wave-2 work (ReelsBuddy, Zajel, AI video) is competing for space.
   - Place a one-row "Stores we've built" strip right after `WorkRail`: two auto-scrolling browser previews (HSC, Furnixr), each with platform + checkout chips, plus a CTA "See e-commerce work →" to `/services/ecommerce-development`. *(Superseded 7 Oct 2026: HSC's WooCommerce store is not our build; the strip shows Furnixr and Proteinuts.)*
   - Mobile: a horizontal swipe of the two phone screenshots. Lazy-load everything (the long images are ~220–245 KB each).

### 5b · Small data/type prerequisites (for the build agent; not done here)

- **Local screenshots as media.** `Art` supports only Cloudinary `media` keys or code-drawn `mock`, so the real stores need local images. Minimal change:
  - In `src/content/media.ts`, add a `local(path, ratio, alt)` helper (kind `"image"`, `path` starting with `/`).
  - Make `cldSrc()`/`cldUrl()` return `item.path` unchanged when it starts with `/`. `src/lib/image-loader.ts` already passes local files through.
  - Then add these keys (ratio = width/height of the saved WebP):
```ts
/* ——— E-commerce: live client stores (screenshots 2026-09-28 → public/work/ecommerce) ——— */
hscHome:              local("/work/ecommerce/site-the-healthy-sugar-company-desktop.webp", 1.6, "The Healthy Sugar Company store home page on desktop"),
hscHomeLong:          local("/work/ecommerce/site-the-healthy-sugar-company-desktop-long.webp", 0.529, "The Healthy Sugar Company home page from hero to best sellers"),
hscHomeMobile:        local("/work/ecommerce/site-the-healthy-sugar-company-mobile.webp", 0.462, "The Healthy Sugar Company store on a phone"),
hscProduct:           local("/work/ecommerce/site-the-healthy-sugar-company-product-desktop.webp", 1.6, "Stevia sweetener product page with Add to cart, Buy Now and UPI payment badges"),
hscProductMobile:     local("/work/ecommerce/site-the-healthy-sugar-company-product-mobile.webp", 0.462, "Stevia sweetener product page on a phone"),
hscCollection:        local("/work/ecommerce/site-the-healthy-sugar-company-collection-desktop.webp", 1.6, "Stevia-based sweeteners category page with price and stock filters"),
hscCollectionMobile:  local("/work/ecommerce/site-the-healthy-sugar-company-collection-mobile.webp", 0.462, "Sweeteners category page on a phone"),
furnixrHome:          local("/work/ecommerce/site-furnixr-desktop.webp", 1.6, "Furnixr furniture store home page with a velvet and gold bar stool"),
furnixrHomeLong:      local("/work/ecommerce/site-furnixr-desktop-long.webp", 0.562, "Furnixr home page from hero to best sellers"),
furnixrHomeMobile:    local("/work/ecommerce/site-furnixr-mobile.webp", 0.462, "Furnixr store home page on a phone"),
furnixrProduct:       local("/work/ecommerce/site-furnixr-product-desktop.webp", 1.6, "Arcelia swivel chair product page with a pincode delivery check"),
furnixrProductMobile: local("/work/ecommerce/site-furnixr-product-mobile.webp", 0.462, "Arcelia chair product page on a phone"),
furnixrCollection:    local("/work/ecommerce/site-furnixr-collection-desktop.webp", 1.6, "Footstools and pouffes collection page with filters"),
furnixrCollectionMobile: local("/work/ecommerce/site-furnixr-collection-mobile.webp", 0.462, "Footstools and pouffes collection on a phone"),
```
- **Optional `Project` fields**, recommended so the showcase can link out honestly:
  - `url?: string`: live site, rendered as "Visit live store ↗".
  - `platform?: "Shopify" | "WooCommerce" | "Headless" | "Custom"`: card chip and future facet.
  - The objects below include both, **commented out** so they type-check against today's `Project`.
- Keep `featured` **off** for both until the QA items in 1e/2e are fixed. The home `WorkWall`/`featuredProjects` should not surface a store that shows WoodMart demo copy or placeholder reviews.

### 5c · Exact `Project` objects for the two real stores (text only — paste into `src/content/projects/real.ts` once 5b's media keys exist)

Honesty notes: every fact below was verified on the live sites on 2026-09-28, **except the Marketlube scope**. No credit appears on either site, so "we built it" is **founder-reported**. `deliverables`/`services` list what the live stores contain; trim them to what Marketlube actually did. No metrics, no testimonials (both sites show numbers/reviews that are the clients' own claims or placeholders, not ours).

```ts
  /* The Healthy Sugar Company: superseded 7 Oct 2026, its WooCommerce store is not our build (see the correction at the top) */
  {
    slug: "healthy-sugar-company-ecommerce",
    title: "The Healthy Sugar Company",
    client: "The Healthy Sugar Company",
    tagline: "A WooCommerce store for a Kerala-made stevia sweetener, with one-click UPI checkout.",
    category: "ecommerce",
    categories: ["ecommerce", "websites"],
    deliverables: ["WooCommerce storefront", "Home, shop & product pages", "Cashfree one-click checkout", "Comparison table & product FAQ", "Shipping, returns & policy pages", "WhatsApp chat"], // verify scope with founder
    services: ["ecommerce-development"], // add "ui-ux-design" / "packaging-design" / "performance-marketing" only if Marketlube did them
    industry: "fmcg-food-brands",
    market: "kerala",
    location: "Ernakulam, Kerala",
    year: 2026, // products created Aug–Sep 2026; store live Sept 2026
    template: "showcase",
    real: true,
    cover: { type: "media", key: "hscHome" },
    gallery: [
      { type: "media", key: "hscProduct" },
      { type: "media", key: "hscHomeMobile" },
      { type: "media", key: "hscCollection" },
      { type: "media", key: "hscProductMobile" },
      { type: "media", key: "hscHomeLong" },
    ],
    summary:
      "The Healthy Sugar Company makes a stevia-based, zero-calorie sugar replacer in Kerala for everyday Indian cooking. Its WooCommerce store sells the range, from a 100 g pack to gift packs, across India, with one-click checkout on UPI, cards and wallets.",
    challenge:
      "Switching from sugar is a trust purchase. Shoppers, including people managing diabetes, want to know it's safe, how much to use and whether it still tastes right in chai before they pay.\n\nThe brand needed a store that answers those questions on the product page itself, takes payment in a tap and delivers to any pin code in India.",
    approach: [
      { title: "Answers where people buy", body: "Benefit icons, a comparison with refined sugar and other sweeteners, the 1:10 usage ratio and an FAQ sit on the product page, under the buy buttons." },
      { title: "Checkout in one click", body: "Add to cart or Buy Now through Cashfree's one-click checkout, with UPI, cards and wallets shown right beside the price." },
      { title: "A shelf for every kitchen", body: "Pack sizes and gift packs in a filterable shop with sorting, quick view and wishlist." },
      { title: "Help on every page", body: "A WhatsApp chat button everywhere, plus clear shipping, returns and policy pages for delivery across India." },
    ],
    outcome:
      "A live WooCommerce store (home, shop, product and policy pages) selling The Healthy Sugar Company's sweetener across India, with one-click UPI checkout and WhatsApp support.",
    stack: ["WordPress", "WooCommerce", "Elementor", "WoodMart", "Cashfree One Click Checkout", "Yoast SEO", "Meta Conversions API"],
    // url: "https://thehealthysugarcompany.com", // needs `url?: string` on Project (5b)
    // platform: "WooCommerce",                   // needs `platform?` on Project (5b)
    accent: "#de3844",
  },

  /* ——— Furnixr — Shopify store with WhatsApp ordering (founder-reported: built by Marketlube) ——— */
  {
    slug: "furnixr-ecommerce",
    title: "Furnixr",
    client: "Furnixr",
    tagline: "A Shopify furniture store where the cart becomes a WhatsApp conversation.",
    category: "ecommerce",
    categories: ["ecommerce", "websites"],
    deliverables: ["Shopify storefront", "Custom product pages & slide-out cart", "WhatsApp ordering from the cart", "Pincode delivery estimate", "Collections, mega menu & shop-by-room", "Journal & FAQ"], // verify scope with founder
    services: ["ecommerce-development"], // add "ui-ux-design" if Marketlube designed the custom sections
    industry: "retail-ecommerce", // alternative: "construction-interiors" (where Evergreen sits)
    market: "india", // location unknown — no address on the site; confirm with founder
    location: "India", // location: verify
    year: 2026, // store rebuilt Jun–Jul 2026 (new catalogue + collections); store itself dates from Mar 2024
    template: "showcase",
    real: true,
    cover: { type: "media", key: "furnixrHome" },
    gallery: [
      { type: "media", key: "furnixrProduct" },
      { type: "media", key: "furnixrHomeMobile" },
      { type: "media", key: "furnixrCollection" },
      { type: "media", key: "furnixrProductMobile" },
      { type: "media", key: "furnixrHomeLong" },
    ],
    summary:
      "Furnixr sells chairs, tables, pouffes and wall decor online in India. Its Shopify store pairs a warm, gallery-like catalogue with an ordering flow that ends in a WhatsApp conversation, so every order starts with a person.",
    challenge:
      "Furniture is a considered purchase. Buyers want to ask about finishes, sizes and delivery before they commit, and a cold checkout page loses them.\n\nFurnixr needed a catalogue of a few hundred pieces that felt curated rather than crowded, plus an ordering flow that kept the conversation going instead of ending it at a payment form.",
    approach: [
      { title: "A gallery, not a warehouse", body: "A sand-and-gold look with white product cards, big uppercase headings and a full-bleed hero, so each piece reads like an exhibit." },
      { title: "Shop the way people furnish", body: "A mega menu by category, 'Shop by category' tiles and a 'Shop by room' switch for living, dining and outdoor." },
      { title: "The cart opens a chat", body: "A custom slide-out cart and a repurposed Buy It Now hand the order to WhatsApp, so questions and the order happen in one thread." },
      { title: "Answers before the order", body: "A pincode delivery-estimate check, and product details in accordions for overview, specifications, delivery and warranty." },
    ],
    outcome:
      "A live Shopify store with a curated catalogue, room-based browsing and WhatsApp ordering, the online showroom for Furnixr's furniture.",
    stack: ["Shopify", "Studio theme (customised)", "Custom Liquid sections", "WhatsApp ordering", "Klaviyo", "Judge.me"],
    // url: "https://furnixr.com",
    // platform: "Shopify",
    accent: "#d4af37",
  },
```

Why these field choices:
- **Slugs** follow the existing `<brand>-ecommerce` pattern (`proteinuts-ecommerce`).
- **HSC → `fmcg-food-brands`**: a packaged food product, and it strengthens that industry page (only 4 projects today).
- **Furnixr → `retail-ecommerce`**: D2C online retail. Kursii, a seating brand, already sits there.
- **HSC accent `#de3844`**: its theme's primary red. **Furnixr accent `#d4af37`**: its gold. Neither clashes with neighbours in the grid.
- **Template "showcase"** for both. There are no numbers we can stand behind, so no case-study template.

## 8 · Open questions for the founder

1. **Scope and credit.** *(Answered for HSC, 7 Oct 2026: we built its first store, on Shopify, and gave inputs on the WooCommerce store; the founder also reports its launch creatives and packaging design as ours. Still open for Furnixr.)* What exactly did Marketlube do on each store (design, theme customisation, build, product uploads, photography, packaging/logo, SEO, ads, ongoing care)? Neither site credits Marketlube, so the credit is founder-reported until confirmed. Confirm the launch dates too: HSC went live around Aug–Sep 2026; Furnixr was rebuilt around Jun–Jul 2026 on a store dating from Mar 2024.
2. **Permission.** Can we publish the screenshots and link to both live stores? Ideally get a written OK from each client. Any approved quote to add later? (We will not invent one.)
3. **Furnixr's location.** There's no address, about page or policies on the site. Which city/market should the project carry (`market`, `location`)? Is it a Kerala client?
4. **Fix before featuring?** Both stores have issues that would reflect on Marketlube once we show them:
   - HSC: leftover WoodMart demo copy, lorem-ipsum portfolio pages in the sitemap, the "Home Basic" title, no meta descriptions, no H1.
   - Furnixr: hard-coded "Verified Buyer" reviews and "4.7/5 (69 reviews)", "Only 1 left" on every card, contradictory shipping/warranty promises, no policy pages.

   Should we fix these first (probably a few hours each), then feature them?
5. **More real stores?** Beyond these two and Proteinuts (is the Proteinuts store live? which URL/platform?), which other e-commerce builds can we show? (FOUNDER-CHECKLIST B14.)
6. **Concepts.** OK with the six in §4, including extending the fictional Kayavi and Lumira brands into stores? Any category you'd rather show (e.g. Kerala cashew, Munnar tea, kids' wear), or a KSA one once the mocks can print SAR?
7. **Data model.** OK to add optional `url` and `platform` fields to `Project`, plus local-image support in `media.ts` (5b), so real screenshots can live in `public/` instead of Cloudinary?

