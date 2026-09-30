=== a99d6d32b4dcae702
# marketlube.in live site audit (2026-09-28)

## 1. What the site is

- **Stack:** a Vite + React 18 single-page app hosted on Vercel (Mumbai edge, `bom1`). `https://marketlube.in` returns a 308 redirect to `https://www.marketlube.in/`. The HTML is an 898-byte shell with an empty `<div id="root">`.
- **Bundles:** `/assets/index-DL22DC1d.js` (381 KB) and `/assets/index-aGJEkR99.css` (26 KB). There is also a lazy chunk, `/assets/react-spline-af2ze2rg.js` (2.0 MB, Spline runtime plus howler).
- **Libraries in the bundle:** react-router-dom (one route only), framer-motion, react-scroll-parallax, react-countup (v2.8), a scroll-trigger component, react-icons (FontAwesome WhatsApp/Instagram/LinkedIn and Octicons arrows) and @splinetool/react-spline.
- **One page, no real routes.** Every path, including `/robots.txt`, `/sitemap.xml` and `/anything`, returns the same HTML shell.
- **SEO is effectively missing:**
  - The `<title>` is just "Market Lube".
  - There is no meta description, Open Graph tags, canonical URL, JSON-LD, robots.txt or sitemap.
  - The favicon is `/assets/LOGO-5spcy7Ow.png`, a 2250×2250 PNG that the HTML wrongly declares as `image/svg+xml`.
- **Header in-page anchors:** `#home`, `#service`, `#portfolio`, and "Contact", which opens WhatsApp.

### Page flow (desktop; mobile under 992px swaps some parts)

1. **Loader.** A full black screen with a glowing orb spinner for 3 seconds.
2. **Navbar.** The logo, links Home / Service / Portfolio / Contact, and a hamburger menu whose background is `radial-gradient(#322486, #030637, #000)`.
3. **Hero.** A sticky, 110vh Spline 3D scene of a robot.
   - Desktop scene: `https://prod.spline.design/Le6MsQHhIgww0Y3B/scene.splinecode`
   - Mobile scene: `https://prod.spline.design/bjHNmqBq9zzg7deH/scene.splinecode`
   - Both return 200 and are about 1.4 MB each.
   - A wheel handler scroll-jacks the page: one wheel tick snaps it to 100vh + 80px.
4. **Blue "Boost your / Performance" block.** Background is `#00f`.
   - Subtitle: "CREATING UNMATCHABLE DIGITAL PRESENCE".
   - Count-up stats, then two client-logo marquees scrolling in opposite directions.
5. **Scroll-reveal paragraph.** The words go from 30% to 100% opacity as you scroll: "Everything your business will ever need, from marketing to operations, technology, and growth strategies, expertly delivered."
6. **"Dive into the work."** Sticky scrolling image cards with pills, a heading, a description and a "See full case study" link. This is the service showcase.
7. **"Selected Works".** A giant 15vw heading with parallax.
8. **Portfolio grid.** Filter tabs ALL / WEB SERVICES / VIDEOS / SOCIAL MEDIA / BRAND IDENTITY, synced to the URL hash (e.g. `#brand-identity`).
9. **"LET'S CRAFT A STUNNING ↗ PROJECT TOGETHER".** A big CTA with a map button and the address.
10. **Small footer.** WhatsApp, Instagram and LinkedIn icons only.

## 2. Brand copy (verbatim)

| Place | Text |
|---|---|
| Stat block heading | "Boost your" / "Performance" |
| Stat block subtitle | "CREATING UNMATCHABLE DIGITAL PRESENCE" |
| Scroll paragraph | "Everything your business will ever need, from marketing to operations, technology, and growth strategies, expertly delivered." |
| Services header | "Dive into the work." |
| Portfolio header | "Selected Works" |
| CTA | "LET'S CRAFT A STUNNING PROJECT TOGETHER" |
| Card CTA | "See full case study" |
| LinkedIn tagline (not on the site) | "The New Age Marketing Agency". About text: "a modern digital agency driven by innovation, strategy, and measurable impact… end-to-end solutions" |

## 3. Services, as shown in the "Dive into the work." cards

| # | Heading | Pills | Description | Image |
|---|---|---|---|---|
| 1 | Video Production | Best in Kerala · Podcast Videos · Corporate Shoots | "As Calicut's best video production agency, we create stunning visual content that captivates audiences and elevates your brand. From concept to execution, our expert team delivers high-quality videos tailored to your business goals." | `VideoProduction_2_zvlnlj.png` |
| 2 | Branding & Designing | Branding & Designing · Illustrations | **Bug:** this card shows the performance-marketing copy: "Maximize ROI with data-driven performance marketing strategies…" | `Branding_Designing_2_ztzq1r.png` |
| 3 | Performance Marketing | Performance Marketing · SEO · Social Media Ads | **Bug and risk:** the text is another agency's case study: "Mannson Freight operates import and export consolidation services… They engaged Phunk to rebrand… MFS Pro". Phunk is a different agency. **Do not reuse this text.** | `perphomance_hgrxxe.png` (Meta Ads Manager on a laptop showing "New Leads ad" campaigns) |
| 4 | Website Development | Web Applications · UI/UX design | "Transform your online presence with modern, responsive websites designed for functionality and aesthetics. Our website development services ensure seamless user experiences, robust performance, and scalability to meet evolving business needs." | `protienNutMob_tmqjih.jpg` |
| 5 | Custom Web Solutions | Enterprise Software · E-commerce Solutions | "Empower your business with tailored web solutions designed to address unique challenges. From custom software to advanced integrations, we deliver scalable and innovative tools that drive efficiency and support long-term success." | `accoundings2_sbi0vt.jpg` (finance/accounts dashboard) |

- Every "See full case study" link goes to `https://www.instagram.com/marketlube/`. There are no real case-study pages.
- LinkedIn lists these specialties: digital marketing campaigns, web development, brand strategy and identity, logo design, UI/UX design, video content creation.

## 4. Stats (count-up)

- **59** Projects Done
- **23** Happy Clients
- **12 CR+** Business (₹12 crore+)
- **96%** Success Rate

LinkedIn adds: founded 2022, 11–50 employees, about 407 followers.

## 5. Clients and brands identified

Names come from the marquee logos, the Instagram mockups (bios read from zoomed crops) and the brand books.

| Client | What it is (from the assets) | Work shown |
|---|---|---|
| **Big Deals** (big.deals.realtors), "Your Dreams Our Deals" | Real estate. Bio: "Kerala's No 1 RERA Registered Real Estate Firm with 8 Branches in Kerala and an Overseas Branch at Dubai" | Logo in marquee, Instagram grid |
| **Proteinuts** | Peanut butter brand (Pineapple and Dark Chocolate crunchy) | Full brand identity (logo, tubs, truck, billboard "Natural Peanut Butter"), e-commerce site mockups (mobile and tablet, "Boost Your Day with Crunchy Energy"), video (peanuts) |
| **Hiline**, "Building Your Tomorrow" | Builder / real estate | Website (laptop "Your Dream Place", mobile "Property…") |
| **Skymark Education** | Study-abroad consultancy (Austria, Germany, Ireland) | Website ("Your trusted study abroad partner", laptop and mobile), several reels (Free Education in Austria, Germany before/after, Ireland), event/conclave video |
| **Willmount** (willmount_) | About 110K Instagram followers; appears to be travel/experiences | Logo in marquee, Instagram grid |
| **Evergreen** (evergreen.official_, evergreenchair.com), "THE MASTER CRAFTSMAN FOREVER!" | Furniture and chairs | Inline "eg" logo in marquee, brand stationery, brochures ("Our clientele", 1000+ / 25 / 15 stats), Instagram posts ("cosy home", "Sit Smart, Study Hard", "Soft.") |
| **Kursii**, "All about seatings" | Seating / chair brand | Full brand book (logo concept, lockups, pattern, billboard, truck, stationery, signage), chair product videos |
| **Moto Craze** | Motorbike dealer / accessories | Brand identity (logo, ID card, signage, hoodie, cap, polo), website ("Ride for your passion" with KTM, Hero, Honda, TVS, BMW, Royal Enfield and Suzuki logos) |
| **Tea Today** (English and Arabic "تي تودي") | Tea café brand, likely GCC | Brand identity: logo stages, sign, cup, packaging, delivery scooter, wrapping paper |
| **Blaze Electromechanical Company** (blazeemco), Doha, Qatar | MEP / AC services | Instagram grid, social post designs |
| **Defzen Projects** (defzenprojects) | Interior designers / contractors | Instagram grid |
| **Kuruva Island Resort & Spa** (kuruvaislandresort) | Hotel / resort | Instagram grid |
| **Shine On Cleaning** (shine.on.cleaning), Kochi | Cleaning and laundry | Instagram grid |
| **Tailor on Wheels** | Mobile tailoring (yellow vans) | Social post designs (`2-012`) |
| **Woodux** | Event / venue | Video (`vdo5` poster) |
| Unnamed accounts/finance CRM | Dashboard with branch-wise P&L (Kochi, Trivandrum), income, expense, outstanding payments, payment reminders | Custom software (`accoundings2`); the best CRM/software portfolio seed |

- **Also mentioned in LinkedIn posts (unverified, not on the site):** Clarix Education (brand identity), SouqAlmart (brand identity), Zajel app (mobile UI redesign) and Cadillac, which is likely a concept piece.
- **Team names on LinkedIn:** Althameem Ali, Arjun CV, Aswin Das R, Fidal P, Sanjai Babu S, Ajay Dev, Muhammed Sinan P.
- **Testimonials:** none on the site.
- **Team section:** none on the site.

## 6. Contact and social

- **Address:** "P1 4th floor, HiLITE Business Park, Calicut". LinkedIn gives: 4th Floor, Phase 1, HiLITE Business Park, Kozhikode, Kerala 673014.
- **Map:** `https://maps.app.goo.gl/difZZMt53BvzCKUG8`
- **Phone / WhatsApp:** +91 90616 63675 (`https://wa.me/919061663675`), used for the nav "Contact" link and the footer.
- **Email:** not on the site. A Facebook listing found by search shows `marketlubein@gmail.com`.
- **Instagram:** `https://www.instagram.com/marketlube/`
- **LinkedIn:** `https://www.linkedin.com/company/marketlube/`
- **Facebook:** `https://www.facebook.com/people/Marketlube/61552007369195/` (not linked from the site)

## 7. Fonts and colors

**Fonts**
- `index.html` loads Google Fonts **Poppins** (all weights 100–900, including italics) and Noto Sans.
- The CSS overrides this with `body{font-family:Degular!important}`. Degular is self-hosted OTF (Regular 400, Medium 500, Bold 700, Black 900) under `/fonts/Degular-*.otf`, and all of those return 200.
- "Sophia" is declared as Sofia Pro Regular. The `.otf` works; the `.woff`/`.woff2` paths fall back to HTML.
- The hamburger links use Lucida Sans.
- The **logo wordmark itself is Poppins-style lowercase bold** ("market" / "lube" in two outlined pills), so Poppins fits the brand.

**Colors**

| Where | Color |
|---|---|
| Logo blue (sampled from the PNG) | **`#280CF2`** (rgb 40, 12, 242) |
| Site blocks (stats, marquee, paragraph) | Pure `#00f` / `#0000ff` |
| Base | Black `#000`, white `#fff` |
| Text grays | `#363232`, `#696969` (card paragraphs), `#a2a2a2` |
| Menu gradient (a ready seed for the black-blue direction) | `radial-gradient(#322486, #030637, #000)` |
| Loader glow blues | `#0048e3`, `#155ae5`, `#001bcd`, `#006ec2` |
| Pills and filter buttons | Black fill with a `1px solid #0000ff` border, fully rounded |

**Type scale and motion**
- Very large type throughout: 4–7rem headings, 10rem arrow, `.selectHead` at 15vw.
- Keyframes: `slide-left-to-right`, `slide-right-to-left` (marquees), `spin`, `rotate`, `percent`, `navText`.
- Portfolio grids stagger in with translateY and opacity (1s ease, 0.2s steps).
- Video tiles play with sound on hover.

**Assets**
- `/assets/LOGO-5spcy7Ow.png`: the main logo, blue on transparent, 2250².
- Client logos (white on transparent): `one-iCmWkafA.png` Big Deals, `two-DkhF-dwQ.png` Proteinuts, `four-CEq64iC1.png` Hiline, `eight-PdXlcHXb.png` Skymark Education, `nine-BAM_6Q3i.png` Willmount.
- An inline base64 64×64 "eg" is the Evergreen logo.

## 8. Cloudinary assets

All URLs are on cloud `dihhxzfq3`, prefixed with `https://res.cloudinary.com/dihhxzfq3/`.

**I HEAD-checked all 102 URLs and every one returned 200.** On-the-fly transforms work (`w_300,f_auto,q_auto/...` returned 200), and `fl_getinfo` works too, so the new site can load optimized versions directly.

**Size warning:** the originals are heavy. `VideoProduction_2` is 9.3 MB and several PNGs are 3–6 MB. The 16 MP4s are 7–96 MB each, about 1 GB in total. Always use `f_auto,q_auto,w_…` for images and `vc_auto`/`q_auto` for video.

### 8a. Service card hero images (`image/upload/`)

| Path | Size |
|---|---|
| `v1738040658/VideoProduction_2_zvlnlj.png` | 9.3 MB |
| `v1738041281/Branding_Designing_2_ztzq1r.png` | 3136² |
| `v1738041273/perphomance_hgrxxe.png` | 3718² |
| `v1738040756/protienNutMob_tmqjih.jpg` | — |
| `v1738040757/accoundings2_sbi0vt.jpg` | — |

### 8b. Web Services grid (1280² JPG mockups)

- `v1738043358/hilineMob_ytc9dj.jpg`
- `v1738043357/hilineLap_ricxmm.jpg`
- `v1738043361/protienNutMob_um4pf8.jpg`
- `v1738043362/protienNutTab_c4qgfs.jpg`
- `v1738043366/skymarkMob_totqdl.jpg`
- `v1738043363/skymarkLap_sigdsf.jpg`
- `v1738043356/accoundings2_j5m31v.jpg`
- `v1738043359/moto_sjmscf.jpg`

### 8c. Social Media grid (1080² Instagram profile mockups on a purple background)

- `v1738042827/willmount_jfwehq.png`
- `v1738042824/shine_jmekdf.png`
- `v1738042822/evergreen_e5jdiq.png`
- `v1738042820/bigDeals_gl37l3.png`
- `v1738042822/defzen_ybrrtb.png`
- `v1738042821/blazeemco_phwwpy.png`
- `v1738042823/kuruva_eygdl6.png`

### 8d. Social post collages (3000² / 1080²)

- `v1738053388/2-012_nbrmz2.png` (Tailor on Wheels)
- `v1738053384/2-032_kzxmqu.png` (Blaze)
- `v1738053383/2a_oqo7fn.png` (Evergreen)

### 8e. Brand Identity brand book (660² each, `image/upload/`)

| Brand | Paths |
|---|---|
| Moto Craze | `v1738042781/1-01_qqjkhh.png`, `v1738042782/1-02_auarsn.png`, `v1738042789/1-03_dz0qgq.png`, `v1738042783/1-04_zmmlcz.png`, `v1738042783/1-05_plhy1q.png`, `v1738042783/1-06_klqng3.png` |
| Kursii | `v1738042783/1-07_hljlff.png`, `v1738042784/1-08_ekl2uz.png`, `v1738042792/1-09_qu6dfa.png`, `v1738042796/1-10_h23rwp.png`, `v1738042788/1-11_p2205l.png`, `v1738042790/1-12_u07nkn.png` |
| Proteinuts | `v1738042786/1-13_ypbmi6.png`, `v1738042790/1-14_shsscr.png`, `v1738042792/1-15_rloxjo.png`, `v1738042793/1-16_izfoqj.png`, `v1738042792/1-17_otqx1h.png`, `v1738042795/1-18_gimthd.png` |
| Tea Today | `v1738042793/1-19_dahdhu.png`, `v1738042794/1-20_qaoe8y.png`, `v1738042796/1-21_ebzva4.png`, `v1738042795/1-22_yovydo.png`, `v1738042797/1-23_iu4vyb.png`, `v1738042796/1-24_iugerj.png` |
| Evergreen | `v1738042797/1-25_cxfjic.png`, `v1738042797/1-26_dioxjj.png`, `v1738042798/1-27_qr5ifw.png`, `v1738042799/1-28_mxplud.png`, `v1738042799/1-29_qeimc2.png` |

### 8f. Kursii brand-book slides (1920 wide)

- `v1738053037/kursii1_hae9o9.png`
- `v1738053036/kursii2_qsamnn.png`
- `v1738053037/kursii3_cadqoq.png`
- `v1738053038/kursii4_etfuu0.png`
- `v1738053038/kursii5_pxvvwb.png`
- `v1738053039/kursii6_p9zq4q.png`
- `v1738053038/kursii7_kacagz.png`
- `v1738053036/kursii8_nuaaov.png`
- `v1738053038/kursii9_mtfibc.png`

### 8g. Tea Today brand-book slides (808×632)

- `v1738053227/tea1_iuzve3.png`
- `v1738053227/tea2_g58lw3.png`
- `v1738053227/tea3_ecm0ah.png`
- `v1738053227/tea4_gshhfd.png`
- `v1738053228/tea5_wtstse.png`
- `v1738053228/tea6_ep4cvl.png`
- `v1738053233/tea7_et5mtt.png`
- `v1738053228/tea8_cmw9yc.png`

### 8h. Videos (`video/upload/`) and their posters (`image/upload/`)

Most are portrait reels about 410×675; `vdo2`, `vdo5`, `vdo6` and `vdo9` are landscape.

| # | Video | Size | Poster | Content |
|---|---|---|---|---|
| 1 | `v1738043345/v-1_zqpsrn.mp4` | 71 MB | `v1738043280/vdo1_mmfwqw.png` | Kursii yellow chair |
| 2 | `v1738043333/v-2_rip9h6.mp4` | 54 MB | `v1738043281/vdo2_gnbzct.png` | Peanuts (landscape) |
| 3 | `v1738043316/v-3_cyx8bx.mp4` | 62 MB | `v1738043282/vdo3_zz9mw8.png` | Skymark Ireland |
| 4 | `v1738043340/v-4_abpbvo.mp4` | 70 MB | `v1738043282/vdo4_vb3mmi.png` | Chair on dark background |
| 5 | **Bug:** the `src` is the PNG poster, so this tile never plays | — | `v1738043285/vdo5_oxww5h.png` | Woodux (landscape) |
| 6 | `v1738043335/v-6_tcib28.mp4` | 96 MB | `v1738043285/vdo6_nxnmpu.png` | Conference/event (landscape) |
| 7 | `v1738043274/v-7_penv2p.mp4` | 35 MB | `v1738043285/vdo7_qoiixn.png` | Germany before/after edit |
| 8 | `v1738043250/v-8_ebm9ju.mp4` | 28 MB | `v1738043286/vdo8_mktwzj.png` | — |
| 9 | `v1738043327/v-9_pyh67y.mp4` | 66 MB | `v1738043287/vdo9_ppc7hy.png` | Group shoot (landscape) |
| 10 | `v1738043330/v-10_fcsmpn.mp4` | 86 MB | `v1738043289/vdo10_anpex3.png` | Skymark "Free Education in Austria" |
| 11 | `v1738043306/v-11_lh5t06.mp4` | 55 MB | `v1738043288/vdo11_f5rd9u.png` | Red chair |
| 12 | `v1738043222/v-12_fo54pe.mp4` | 7 MB | `v1738043288/vdo12_xliqze.png` | — |
| 13 | `v1738043323/v-13_q2lm0k.mp4` | 60 MB | `v1738043289/vdo13_m9buqq.png` | Realty presenter |
| 14 | `v1738043333/v-14_mce5dt.mp4` | 88 MB | `v1738043289/vdo14_rm83hu.png` | Chair |
| 15 | `v1738043225/v-15_uqe0d4.mp4` | 8 MB | `v1738043289/vdo15_n1cw4x.png` | — |
| 16 | `v1738043335/v-16_hxmlqc.mp4` | 53 MB | `v1738043290/skymark3_xab8ad.png` | Skymark |
| 17 | `v1738043350/v-17_vnjpbl.mp4` | 90 MB | `v1738043290/vdo17_btrx0b.png` | — |

**Other external asset:** a Webflow CDN map texture, `https://cdn.prod.website-files.com/65a12c5f07c5850dac0dce55/65a12c5f07c5850dac0dce8a_map-p-500.webp`, returns 200 but is probably borrowed.

## 9. Problems to fix in the redesign

- **Copy errors:** the Branding card has the wrong description, and the Performance card has copy lifted from another agency (Mannson Freight / Phunk).
- **Broken video tile:** tile 5's `src` is a PNG.
- **Wrong link targets:** all case-study links point to Instagram, and "Contact" goes to WhatsApp with no form and no email.
- **No SEO:** no routes, meta tags, sitemap or robots.txt.
- **No trust content:** no testimonials, no team, no industry pages, no blog.
- **Performance:** unoptimized 3–9 MB images, 7–96 MB videos, a 2 MB Spline runtime plus about 1.4 MB scenes, a forced 3-second loader and wheel scroll-jacking.
- **Fonts:** Poppins is loaded but unused because Degular overrides it.
- **Brand colors:** the site uses pure `#00f` rather than the logo's `#280CF2`.

## 10. Local working files (scratchpad, not in the repo)

Base: `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/audit/`

- `main.js`, `pretty.js` (beautified bundle), `main.css`
- `img/`: the Marketlube logo PNG and client logo PNGs, plus `*-onblue.png` versions
- `sheet_brandbook.jpg`, `sheet_videoposters.jpg`, `sheet_misc.jpg`: labeled contact sheets of every Cloudinary image
- `cld_status.tsv`: HTTP status, type and size for all 102 URLs
- `bio/all.png`: zoomed crops of the Instagram bios

Sources:
- [Marketlube on Facebook](https://www.facebook.com/people/Marketlube/61552007369195/) (search listing with phone and email)
- [Marketlube on LinkedIn](https://www.linkedin.com/company/marketlube/)
- [HiLITE Business Park on Wikipedia](https://en.wikipedia.org/wiki/HiLITE_Business_Park)
