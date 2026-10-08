/**
 * Real Marketlube work — every asset below is hosted on Marketlube's own
 * Cloudinary account (cloud "dihhxzfq3") and was already public on the
 * previous marketlube.in. Keys are stable ids referenced by projects.ts.
 *
 * `ratio` = width / height of the original (measured 2026-09-28).
 * Render through <CldImage> / cldUrl() so Cloudinary does f_auto/q_auto/w_.
 * Exception: stills added with local() (live-store screenshots, a
 * portfolio mockup re-exported with private details blurred, and work the
 * founder sent as files, such as Tejori's Instagram posts) sit in
 * /public — cldSrc()/cldUrl() hand their path through unchanged.
 */
import type { Film } from "@/content/types";

export interface MediaItem {
  /** Cloudinary path after /upload/, e.g. "v1738053037/kursii1_hae9o9.png" */
  path: string;
  kind: "image" | "video";
  ratio: number;
  alt: string;
  /** Crop anchor for object-cover (CSS object-position), e.g. "left top" for a website screenshot */
  position?: string;
  /**
   * A local WebP still's 1200 × 630 JPEG share card in /public, for a page's
   * og:image: LinkedIn and WhatsApp show no WebP (made by
   * scripts/agent-tools/share-cards.mjs)
   */
  share?: `/${string}.jpg`;
  /**
   * The share card's own og:image:alt, where the card is not a crop of the
   * still (Tejori's shows three posts): else the page uses the still's alt
   */
  shareAlt?: string;
}

const img = (path: string, ratio: number, alt: string): MediaItem => ({
  path,
  kind: "image",
  ratio,
  alt,
});
const vid = (path: string, ratio: number, alt: string): MediaItem => ({
  path,
  kind: "video",
  ratio,
  alt,
});
/** A still in /public (path starts with "/"): served as-is, never via Cloudinary */
const local = (
  path: `/${string}`,
  ratio: number,
  alt: string,
  opts?: { position?: string; share?: `/${string}.jpg`; shareAlt?: string },
): MediaItem => ({
  path,
  kind: "image",
  ratio,
  alt,
  ...(opts?.position ? { position: opts.position } : {}),
  ...(opts?.share ? { share: opts.share } : {}),
  ...(opts?.share && opts.shareAlt ? { shareAlt: opts.shareAlt } : {}),
});

export const media = {
  /* ——— Kursii — premium seating brand identity ——— */
  kursiiHero: img("v1738053037/kursii1_hae9o9.png", 1.429, "Kursii logo lit on a dark stage beside a designer chair"),
  kursiiLogoSheet: img("v1738053036/kursii2_qsamnn.png", 1.429, "Kursii wordmark and R-monogram construction sheet"),
  kursiiMonogram: img("v1738053037/kursii3_cadqoq.png", 1.429, "Kursii R-monogram shown in outline and solid form"),
  kursiiStorefront: img("v1738053038/kursii4_etfuu0.png", 0.909, "Kursii R-monogram on a phone screen and showroom signage, brand identity mockup"),
  kursiiLockups: img("v1738053038/kursii5_pxvvwb.png", 1.429, "Kursii logo lockups on light and dark backgrounds"),
  kursiiColor: img("v1738053039/kursii6_p9zq4q.png", 1.429, "Kursii colour palette and business-card system"),
  kursiiBillboard: img("v1738053038/kursii7_kacagz.png", 1.085, "Kursii 'All about seatings' billboard beside an office chair"),
  kursiiPattern: img("v1738053036/kursii8_nuaaov.png", 1.429, "Kursii R-monogram repeat pattern in black and white"),
  kursiiFleet: img("v1738053038/kursii9_mtfibc.png", 1.247, "Kursii branded delivery truck and stationery set"),
  kursiiDining: img("v1738042792/1-09_qu6dfa.png", 1, "Kursii logo on a dining-room feature wall"),
  // an identity mockup, not a website we built (no Kursii site exists): never caption it as web work
  kursiiWebChair: img("v1738042796/1-10_h23rwp.png", 1, "Kursii identity mockup: the logo over a dining scene on a laptop, resting on an executive chair"),
  kursiiHighway: img("v1738042788/1-11_p2205l.png", 1, "Kursii 'All about seatings' highway billboard"),
  kursiiStationery: img("v1738042790/1-12_u07nkn.png", 1, "Kursii stationery on a timber-slat backdrop"),
  kursiiLogoWhite: img("v1738042783/1-07_hljlff.png", 1, "Kursii black wordmark on white"),
  kursiiLogoStage: img("v1738042784/1-08_ekl2uz.png", 1, "Kursii white wordmark under a spotlight"),

  /*
   * ——— Bosq: 3D chair films (docs/research/bosq.md) ———
   * Each ends on the BOSQ "ergonomic living" logo card. 3D renders, never
   * "AI", "shoot" or "on set". Until 30 Sep 2026 two were credited to Kursii
   * and one to "mixed clients" (as kursiiReelRed / kursiiReelLime /
   * reelDark); the keys were renamed so the wrong brand can't creep back.
   * The grey film opens in darkness for ~7 s: prefer red or lime where a
   * trimmed Cloudinary loop (cldVideo) or a first-frame poster is shown.
   */
  bosqFilmRed: vid("v1738043306/v-11_lh5t06.mp4", 0.5625, "Bosq 3D product film of a red mesh office chair on a white set"),
  bosqFilmLime: vid("v1738043345/v-1_zqpsrn.mp4", 0.5625, "Bosq 3D product film of a lime mesh high-back chair in a sunlit room"),
  bosqFilmGrey: vid("v1738043340/v-4_abpbvo.mp4", 0.5625, "Bosq 3D product film of a grey mesh high-back chair on a stone plinth"),

  /* ——— Evergreen: print, social, video (the chair film ends on Evergreen's logo card) ——— */
  evergreenFilmStudio: vid("v1738043333/v-14_mce5dt.mp4", 0.5625, "Evergreen 3D product film of a black mesh office chair on a curved grey set"),
  evergreenStationery: img("v1738042797/1-25_cxfjic.png", 1, "Evergreen letterhead and business cards on green"),
  evergreenBrochure: img("v1738042797/1-26_dioxjj.png", 1, "Evergreen company profile brochure with India map cover"),
  evergreenSpread: img("v1738042798/1-27_qr5ifw.png", 1, "Evergreen brochure spread with interior photography"),
  evergreenSpreads: img("v1738042799/1-28_mxplud.png", 1, "Evergreen brochure interior spreads"),
  evergreenCover: img("v1738042799/1-29_qeimc2.png", 1, "Evergreen square brochure cover with monogram"),
  evergreenFeed: img("v1738053383/2a_oqo7fn.png", 1, "Evergreen Instagram grid for the 'cosy home' interiors campaign"),
  evergreenProfile: img("v1738042822/evergreen_e5jdiq.png", 1, "Evergreen Instagram profile on iPhone"),

  /* ——— Tea Today — café identity + packaging (bilingual EN/AR, GCC) ——— */
  teaHero: img("v1738053227/tea1_iuzve3.png", 1.279, "Tea Today flame-drop logo glowing beside a cup of tea"),
  teaLogoOrange: img("v1738053227/tea2_g58lw3.png", 1.279, "Tea Today white logo on brand orange"),
  teaLogoDark: img("v1738053227/tea3_ecm0ah.png", 1.279, "Tea Today orange logo on dark background"),
  teaLogoArabic: img("v1738053227/tea4_gshhfd.png", 1.279, "Tea Today Arabic wordmark on brand orange"),
  teaLogoStudy: img("v1738053228/tea5_wtstse.png", 1.279, "Tea Today logo exploration and pack sketches"),
  teaSnackBag: img("v1738053228/tea6_ep4cvl.png", 1.279, "Tea Today branded paper snack bag"),
  teaBoxes: img("v1738053233/tea7_et5mtt.png", 1.279, "Tea Today orange takeaway boxes and burger packaging"),
  teaWrap: img("v1738053228/tea8_cmw9yc.png", 1.279, "Tea Today patterned food wrapping paper"),
  teaLogoSquare: img("v1738042793/1-19_dahdhu.png", 1, "Tea Today logo in white on orange"),
  teaStages: img("v1738042794/1-20_qaoe8y.png", 1, "Tea Today logo development from sketch to final"),
  teaSign: img("v1738042796/1-21_ebzva4.png", 1, "Tea Today round blade sign on a café facade"),
  teaTakeaway: img("v1738042797/1-23_iu4vyb.png", 1, "Tea Today takeaway burger boxes"),
  teaScooter: img("v1738042796/1-24_iugerj.png", 1, "Tea Today delivery scooter and flame-drop pattern"),
  teaCup: img("v1738042795/1-22_yovydo.png", 1, "Tea Today orange takeaway cup floating on orange"),

  /* ——— Moto Craze — automotive identity + merch ——— */
  motoLogo: img("v1738042781/1-01_qqjkhh.png", 1, "Moto Craze winged logo on navy"),
  motoIdCards: img("v1738042782/1-02_auarsn.png", 1, "Moto Craze staff ID cards with yellow lanyards"),
  motoSignage: img("v1738042789/1-03_dz0qgq.png", 1, "Moto Craze 3D logo signage on a building facade"),
  motoHoodies: img("v1738042783/1-04_zmmlcz.png", 1, "Moto Craze black and yellow hoodies"),
  motoCap: img("v1738042783/1-05_plhy1q.png", 1, "Moto Craze yellow and black cap"),
  motoPolo: img("v1738042783/1-06_klqng3.png", 1, "Moto Craze yellow team polo shirts"),
  motoWeb: img("v1738043359/moto_sjmscf.jpg", 1, "Moto Craze website on a tablet in a dark studio"),

  /* ——— Proteinuts — D2C peanut butter: identity, packaging, e-commerce ——— */
  proteinLogo: img("v1738042786/1-13_ypbmi6.png", 1, "Proteinuts green logotype on mint"),
  proteinPineapple: img("v1738042790/1-14_shsscr.png", 1, "Proteinuts pineapple crunchy peanut butter tub in a splash"),
  proteinChoco: img("v1738042792/1-15_rloxjo.png", 1, "Proteinuts dark chocolate peanut butter tub with peanuts"),
  proteinJar: img("v1738042793/1-16_izfoqj.png", 1, "Proteinuts peanut butter tub surrounded by floating peanuts"),
  proteinTruck: img("v1738042792/1-17_otqx1h.png", 1, "Proteinuts branded green delivery truck"),
  proteinBillboard: img("v1738042795/1-18_gimthd.png", 1, "Proteinuts 'Natural Peanut Butter' street billboard"),
  proteinMobile: img("v1738040756/protienNutMob_tmqjih.jpg", 1, "Proteinuts e-commerce site on a phone standing on rock"),
  proteinMobileAlt: img("v1738043361/protienNutMob_um4pf8.jpg", 1, "Proteinuts mobile storefront close-up"),
  proteinTablet: img("v1738043362/protienNutTab_c4qgfs.jpg", 1, "Proteinuts storefront on a tablet over a tiled grid"),
  proteinReel: vid("v1738043333/v-2_rip9h6.mp4", 1.778, "Proteinuts product film of peanuts in slow motion"),

  /* ——— Websites ——— */
  skymarkLaptop: img("v1738043363/skymarkLap_sigdsf.jpg", 1, "Skymark study-abroad website on a laptop"),
  skymarkMobile: img("v1738043366/skymarkMob_totqdl.jpg", 1, "Skymark website on a phone"),
  // Hiline's FIRST website (ours, since replaced); today's hilinedevelopers.com is another team's, so always "first website"
  hilineLaptop: img("v1738043357/hilineLap_ricxmm.jpg", 1, "Hiline's first website, which we designed and built, on a laptop: Your Dream Place over a white villa at dusk"),
  hilineMobile: img("v1738043358/hilineMob_ytc9dj.jpg", 1, "Hiline's first website on a phone: the property management section and rounded project cards"),

  /* ——— Software / dashboards ——— */
  accoundingsDash: img("v1738043356/accoundings2_j5m31v.jpg", 1, "Branch accounts CRM dashboard on a MacBook"),
  accoundingsDashAlt: img("v1738040757/accoundings2_sbi0vt.jpg", 1, "Accounts CRM finance dashboard with revenue charts"),
  performanceDash: img("v1738041273/perphomance_hgrxxe.png", 1, "Campaign performance dashboard on a laptop in blue light"),

  /* ——— Social media management ——— */
  // Our Jan 2025 mockup (Cloudinary v1738042820/bigDeals_gl37l3.png) with the bio's "No 1 RERA" claim and street
  // address and the posts' phone numbers blurred (privacy first; the same file as the case study's card), as a
  // JPEG so the /work page's share image still shows on LinkedIn
  socialBigDeals: local("/work/social/big-deals-instagram-feed.jpg", 1, "Big Deals Instagram profile on an iPhone: listing, question and team posts (bio and phone numbers blurred)"),
  socialBlazeemco: img("v1738042821/blazeemco_phwwpy.png", 1, "Blaze Electromechanical Instagram profile on iPhone"),
  socialDefzen: img("v1738042822/defzen_ybrrtb.png", 1, "Defzen Instagram profile on iPhone"),
  socialShine: img("v1738042824/shine_jmekdf.png", 1, "Shine On Cleaning Instagram profile on iPhone"),
  socialWillmount: img("v1738042827/willmount_jfwehq.png", 1, "Willmount Instagram profile on iPhone"),
  socialKuruva: img("v1738042823/kuruva_eygdl6.png", 1, "Kuruva Instagram profile on iPhone"),
  socialTailor: img("v1738053388/2-012_nbrmz2.png", 1, "Yellow 'Tailor on Wheels' social campaign grid"),
  socialDark: img("v1738053384/2-032_kzxmqu.png", 1, "Dark corporate social media post grid"),

  /*
   * ——— Tejori: Instagram profile designs (founder, 7 Oct 2026: "these designs are done for tejori.in on
   * instagram profile. done by us") ———
   * The nine 1080 × 1350 posts as the founder sent them, saved as WebP (the PNGs stay in the git-ignored
   * source-media/tejori-instagram). The percentages on two posts (92%, 90% and 85%, each asterisked) are
   * Tejori's own product claims: their alt text, which is also their caption, quotes them word for word as
   * Tejori's, no copy of ours restates them, and those two stay out of the sliders (work-slides.ts
   * EXCLUDE). The models are adults. Who made the photos and product shots inside the posts (us, Tejori or
   * stock) isn't on file, so no text calls them a shoot. Left-set headlines keep their left edge in a crop;
   * the cover (06) also sits 30% down, so a landscape tile (4:3 rail and service cards, the /work grid,
   * Next project) keeps "Say goodbye to the struggle." and the four icons whole. Post 02 carries a typo
   * as delivered ("scalp healthat the root cause"): it is the post Tejori pinned, so it is never
   * retouched here; a corrected export replaces it only if one exists (FOUNDER-CHECKLIST).
   */
  tejoriHidingScalp: local(
    "/work/social/tejori-instagram-01.webp",
    0.8,
    "Tejori Instagram post 'What's hiding on your scalp?': four benefit icons above a hair parting, with flakes on one side and a clean scalp on the other",
  ),
  tejoriFlakeStat: local(
    "/work/social/tejori-instagram-02.webp",
    0.8,
    "Tejori stat post: Tejori's own asterisked claim, '92% of users experienced visible flake reduction in 2 weeks', beside two scalp close-ups and the shampoo and hair oil on a teal plinth",
  ),
  tejoriScalpStandard: local(
    "/work/social/tejori-instagram-03.webp",
    0.8,
    "Tejori Instagram post 'Your new scalp standard.' in white type over a dark close-up of a hair parting",
    { position: "left center" },
  ),
  tejoriSearchSolution: local(
    "/work/social/tejori-instagram-04.webp",
    0.8,
    "Tejori Instagram post: 'the search:' over a Google search box reading 'how to control dandruff and hair fall', then 'the solution:' over the shampoo and hair oil",
  ),
  tejoriHairline: local(
    "/work/social/tejori-instagram-05.webp",
    0.8,
    "Tejori Instagram post 'Control dandruff. Save your hairline.' over a close-up of flakes in a man's hair, with the shampoo and hair oil on a teal plinth",
  ),
  tejoriGoodbye: local(
    "/work/social/tejori-instagram-06.webp",
    0.8,
    "Tejori Instagram post 'Say goodbye to the struggle.': icons for flakes, itching, breakage and sebum beside a hand pumping the anti-dandruff shampoo into a palm",
    { position: "left 30%" },
  ),
  tejoriFace: local(
    "/work/social/tejori-instagram-07.webp",
    0.8,
    "Tejori Instagram post 'Your face isn't the problem' and 'It's the dandruff clogging your pores.' over a close-up of a woman's face with breakouts, with 'It starts at the scalp.' in an outlined triangle on her cheek and the shampoo and hair oil on a teal plinth",
    { position: "left center" },
  ),
  tejoriGuys: local(
    "/work/social/tejori-instagram-08.webp",
    0.8,
    "Tejori Instagram post 'Guys, this is the only hair care you need.' with a hand pouring the anti-dandruff shampoo onto a man's lathered hair",
    { position: "left center" },
  ),
  tejoriOilStats: local(
    "/work/social/tejori-instagram-09.webp",
    0.8,
    "Tejori hair oil post: a hand holds the Neelayamari hair oil against long black hair, beside Tejori's own asterisked claims, 'Clears 90% visible scalp flaking' and '85% reduced hair breakage'",
  ),
  /*
   * Tejori's profile as it stood on 7 Oct 2026 (the founder's phone screenshot, dark mode, git-ignored in
   * source-media/tejori-instagram) on our phone mockup (scripts/agent-tools/phone-mockup, preset "tejori"):
   * a 2:1 master on a light tint of Tejori's teal, so the dark phone reads at 7.8:1 (its own #284445 is
   * under 2:1). The project's cover (founder, 8 Oct 2026; work plan 2.5a): the screen shows the profile's
   * header and the top of its grid, three pinned posts, "Say goodbye to the struggle." and two of its reels.
   * Its pinned stat post's figure and claim lines are blurred in the copy the renderer took (Tejori's own
   * claim, which no uncaptioned picture of ours may carry); the post itself shows unblurred, captioned as
   * Tejori's, in the page's gallery. Any box from about 0.44:1 to 2.38:1 only trims ground (media-fit.ts).
   * The page keeps its reviewed share card (three posts, no stat post: share-cards.mjs TEJORI_SHARE).
   */
  tejoriProfile: local(
    "/work/social/tejori-instagram-profile.webp",
    2,
    "Tejori's Instagram profile, tejori.in, on a phone on 7 Oct 2026: its header, then the posts we designed and two of its reels on its grid, the figures on its pinned stat post blurred",
    {
      share: "/work/og/tejori-social.jpg",
      // the card shows three posts (share-cards.mjs TEJORI_SHARE: 04, 03, 06), not the profile
      shareAlt:
        "Three Tejori Instagram posts side by side on dark teal: the search-box post, 'Your new scalp standard.' and 'Say goodbye to the struggle.'",
    },
  ),

  /* ——— Service key visuals ——— */
  brandingKV: img("v1738041281/Branding_Designing_2_ztzq1r.png", 1, "Branding key visual of a phone with a brand app on green louvres"),
  // Its phones show Hiline, Skymark and @willmount_ reels, one with a baby's face unblurred (the reelFamily reel):
  // keep it off the pages until an edit blurs the child (privacy) and the founder confirms those reels are ours.
  videoKV: img("v1738040658/VideoProduction_2_zvlnlj.png", 1, "Video production key visual of phones showing brand films"),
  woodux: img("v1738043285/vdo5_oxww5h.png", 1.596, "Woodux brand sign hanging in a factory"),

  /* ——— Reels (vertical 9:16 unless noted) ——— */
  reelSkymarkAustria: vid("v1738043330/v-10_fcsmpn.mp4", 0.5625, "Skymark reel on free education in Austria"),
  reelSkymarkIreland: vid("v1738043316/v-3_cyx8bx.mp4", 0.5625, "Skymark reel about studying in Ireland"),
  reelSkymarkScience: vid("v1738043323/v-13_q2lm0k.mp4", 0.5625, "Skymark reel on physics, chemistry and maths"),
  reelSkymarkEdit: vid("v1738043274/v-7_penv2p.mp4", 0.5625, "Skymark reel with a before/after edit breakdown"),
  // A Willmount reel (the same scene plays on @willmount_ in videoKV), not "a father and daughter". It shows a
  // baby's face from its first frame, so no page uses it (privacy first, 30 Sep content audit) until an edit
  // blurs the child and the founder confirms we made it (docs/research/ig-willmount.md).
  reelFamily: vid("v1738043222/v-12_fo54pe.mp4", 0.5625, "A Willmount reel: a man in a cap and camouflage jacket shows a baby his phone, outdoors"),
  reelStreet: vid("v1738043225/v-15_uqe0d4.mp4", 0.5625, "Fashion reel of a streetwear portrait"),
  // Skymark's Abroad Edu Conclave 2024 promo (conclave logo, "14 December"), docs/research/skymark.md §2
  reelPortrait: vid("v1738043335/v-16_hxmlqc.mp4", 0.5625, "Skymark Education Abroad Edu Conclave 2024 promo reel with a presenter"),
  reelVillage: vid("v1738043350/v-17_vnjpbl.mp4", 0.5625, "Story reel of a man seated in a village home"),
  reelHills: vid("v1738043250/v-8_ebm9ju.mp4", 0.5625, "Travel reel of tea hills in the mist"),
  // A film from a Skymark Education study abroad conclave (skymark watermark and end card)
  reelEvent: vid("v1738043335/v-6_tcib28.mp4", 1.778, "Film from a Skymark Education study abroad conclave, students in a hotel ballroom"),
  reelFestival: vid("v1738043327/v-9_pyh67y.mp4", 1.778, "Festival film of chenda drummers and celebrations"),

  /* ——— E-commerce: live client stores (screenshots 2026-09-28 → public/work/ecommerce) ——— */
  // The Healthy Sugar Company's WooCommerce store, which we gave inputs on but did not build (founder, 7 Oct
  // 2026: we built its first store, on Shopify): every alt names that store, no share card is made from it,
  // and the keys stay out of every slider (src/lib/work-slides.ts EXCLUDE)
  hscHome: local("/work/ecommerce/site-the-healthy-sugar-company-desktop.webp", 1.6, "The Healthy Sugar Company's WooCommerce store, which we gave inputs on: the home page on desktop", { position: "left top" }),
  hscHomeLong: local("/work/ecommerce/site-the-healthy-sugar-company-desktop-long.webp", 0.529, "The Healthy Sugar Company's WooCommerce store: the home page from the hero to the best sellers"),
  hscHomeMobile: local("/work/ecommerce/site-the-healthy-sugar-company-mobile.webp", 0.462, "The Healthy Sugar Company's WooCommerce store on a phone"),
  hscProduct: local("/work/ecommerce/site-the-healthy-sugar-company-product-desktop.webp", 1.6, "The Healthy Sugar Company's WooCommerce store: a stevia sweetener product page with Add to cart, Buy Now and UPI payment badges", { position: "left top" }),
  hscProductMobile: local("/work/ecommerce/site-the-healthy-sugar-company-product-mobile.webp", 0.462, "The Healthy Sugar Company's WooCommerce store: a stevia sweetener product page on a phone"),
  hscCollection: local("/work/ecommerce/site-the-healthy-sugar-company-collection-desktop.webp", 1.6, "The Healthy Sugar Company's WooCommerce store: the stevia-based sweeteners category page with price and stock filters", { position: "left top" }),
  furnixrHome: local("/work/ecommerce/site-furnixr-desktop.webp", 1.6, "Furnixr furniture store home page with a velvet and gold bar stool", { position: "left top", share: "/work/og/furnixr-ecommerce.jpg" }),
  furnixrHomeLong: local("/work/ecommerce/site-furnixr-desktop-long.webp", 0.562, "Furnixr home page from hero to best sellers"),
  furnixrHomeMobile: local("/work/ecommerce/site-furnixr-mobile.webp", 0.462, "Furnixr store home page on a phone"),
  furnixrProduct: local("/work/ecommerce/site-furnixr-product-desktop.webp", 1.6, "Arcelia swivel chair product page with a pincode delivery check", { position: "left top" }),
  furnixrProductMobile: local("/work/ecommerce/site-furnixr-product-mobile.webp", 0.462, "Arcelia chair product page on a phone"),
  furnixrCollection: local("/work/ecommerce/site-furnixr-collection-desktop.webp", 1.6, "Footstools and pouffes collection page with filters", { position: "left top" }),

  /* ——— SEO results (B7): screenshots from the case studies (public/case-studies, 2026-09-28) ———
   * Anchored left top like every desktop page still, so a crop keeps the logo and the headline's first
   * letters (crop audit, 7 Oct 2026: centred, the Xale page read "est study abroad CRM") */
  clarixSeoGuide: local("/case-studies/clarix/clarix-bca-trivandrum-desktop.webp", 1.6, "Clarix Education guide: best BCA colleges in Trivandrum, Kerala, on clarixeducation.com", { position: "left top" }),
  xaleSeoPage: local("/case-studies/xale/xale-best-study-abroad-crm-page.webp", 1.6, "Xale CRM's best study abroad CRM page on xale.in, which opens with a short verdict", { position: "left top" }),

  /* ——— Drillshore Academy (case study, 8 Oct 2026): the /work card's picture ——— */
  // Drillshore's own Instagram Reels tab (7 Oct 2026) in a 2:1 phone mockup on its orange, with its bio's placement
  // figure and one cover's guarantee line and students' faces blurred. Its own profile, not a feed we made: it
  // never feeds a slider (work-slides.ts EXCLUDE) and any tile keeps the phone whole (media-fit.ts KEEP)
  drillshoreIgReels: local(
    "/case-studies/drillshore/drillshore-ig-reels-2026-10-07.webp",
    2,
    "Drillshore Academy's Instagram Reels tab on a phone, on a flat orange ground, with a bio line, one reel cover's line and students' faces blurred",
    {
      // its case study's reviewed share card (three presenters from the reels we made), never the profile
      share: "/case-studies/og/drillshore-academy.jpg",
      shareAlt: "Frames from three reels we made for Drillshore Academy: three presenters on three sets, on Drillshore's orange",
    },
  ),
} as const satisfies Record<string, MediaItem>;

/**
 * The showreel as a full, watchable film (BRIEF B5). VideoObject markup is
 * emitted ONLY when `film` is set: the founder names the public YouTube
 * upload, its duration and upload date. The Cloudinary reels above are
 * muted previews and loops, never films (SEO-PRACTICES §3).
 */
export const showreel: { title: string; film?: Film } = {
  title: "Marketlube showreel",
};

export type MediaKey = keyof typeof media;

const CLOUD = "https://res.cloudinary.com/dihhxzfq3";

/** Stills added with local() live in /public, not on Cloudinary */
export const isLocal = (item: MediaItem) => item.path.startsWith("/");

/**
 * Raw image URL for <Image src> — the global loader (src/lib/image-loader.ts)
 * injects f_auto/q_auto/w_ per requested width.
 */
export function cldSrc(item: MediaItem): string {
  return isLocal(item) ? item.path : `${CLOUD}/image/upload/${item.path}`;
}

/** Cloudinary delivery URL with auto format/quality and a width cap */
export function cldUrl(item: MediaItem, width = 1200): string {
  if (isLocal(item)) return item.path;
  const type = item.kind === "video" ? "video" : "image";
  return `${CLOUD}/${type}/upload/f_auto,q_auto,w_${width}/${item.path}`;
}

/**
 * Lightweight muted loop for in-page playback: 480–720w, eco quality,
 * trimmed, audio stripped (originals are 7–96 MB).
 */
export function cldVideo(item: MediaItem, width = 540, seconds = 10): string {
  return `${CLOUD}/video/upload/f_auto:video,q_auto:eco,w_${width},du_${seconds},ac_none/${item.path}`;
}

/**
 * The whole film with its sound, for the film viewer: the original upload,
 * never muted (the loops above are), 1080 wide when vertical and 1280 when
 * landscape, quality auto (Bosq's full films use the same cut). `seconds`
 * keeps only the film's opening (a film whose later footage may not be
 * shown yet).
 */
export function cldFilm(item: MediaItem, seconds?: number): { src: string; width: number; height: number } {
  const width = item.ratio < 1 ? 1080 : 1280;
  const cut = seconds ? `,du_${seconds}` : "";
  return { src: `${CLOUD}/video/upload/w_${width},q_auto${cut}/${item.path}`, width, height: Math.round(width / item.ratio) };
}

/** First-frame poster for a video asset (Cloudinary derives a JPG) */
export function cldPoster(item: MediaItem, width = 800): string {
  const path = item.path.replace(/\.mp4$/, ".jpg");
  return `${CLOUD}/video/upload/so_1,f_auto,q_auto,w_${width}/${path}`;
}
