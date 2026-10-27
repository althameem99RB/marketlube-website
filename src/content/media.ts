/**
 * Real Marketlube work. Keys are stable ids referenced by projects.ts.
 *
 * Every asset was once on Marketlube's own Cloudinary account (cloud
 * "dihhxzfq3"), which went dark on 17 Oct 2026 (src/lib/gone-media.ts,
 * docs/MEDIA-RECOVERY.md). Since 27 Oct 2026 each picture in use is a still
 * in /public (local()): an original where a copy of it survived (Hiline's
 * mockups, the blog covers' copies, cached downloads, Skymark's reel frames,
 * Bosq's own frames), and in every other slot a generated picture of the
 * same subject (founder, 27 Oct 2026: generated images in every slot, no
 * label), its alt describing that picture. A film whose file was lost
 * keeps its place as a film (filmStill(): the reels strip, its craft and its
 * captions) with a still as its poster, and nothing offers to play it
 * (hasFilm). Other stills added with local(): live-store screenshots, a
 * portfolio mockup re-exported with private details blurred, and work the
 * founder sent as files, such as Tejori's Instagram posts.
 *
 * `ratio` = width / height of the picture. A key nothing uses still names
 * its old Cloudinary path: it draws as a flat colour block (isGoneItem) and
 * nothing is ever requested from the dead cloud.
 */
import type { Film } from "@/content/types";
import { blockSrc } from "@/lib/gone-media";
import imageLoader from "@/lib/image-loader";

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
  /**
   * A film whose file is lost (it went with Cloudinary): `path` is a still in /public that stands as its
   * poster, and nothing offers to play it (no loop, no film viewer, no VideoObject): filmStill(), hasFilm()
   */
  still?: true;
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

/**
 * A lost film's poster: a still in /public (Bosq's own first frames; the rest generated 27 Oct 2026). The item
 * stays a film (kind "video": the reels strip, the craft, the captions), drawn as this still with no player
 */
const filmStill = (path: `/${string}`, ratio: number, alt: string, opts?: { share?: `/${string}.jpg` }): MediaItem => ({
  path,
  kind: "video",
  ratio,
  alt,
  still: true,
  // a 1200 × 630 JPEG card when this still is a project's cover (LinkedIn and WhatsApp drop a WebP og:image)
  ...(opts?.share ? { share: opts.share } : {}),
});

export const media = {
  /* ——— Kursii — premium seating brand identity ——— */
  kursiiHero: local("/work/kursii/kursii-logo-stage-chair.webp", 1.429, "Kursii logo lit on a dark stage beside a designer chair", { share: "/work/og/kursii-seating-brand-identity.jpg" }),
  kursiiLogoSheet: img("v1738053036/kursii2_qsamnn.png", 1.429, "Kursii wordmark and R-monogram construction sheet"),
  kursiiMonogram: local("/work/kursii/kursii-cantilever-chairs-black-white.webp", 1.429, "Kursii: two cantilever chairs, one black and one white, side by side on a pale grey studio set"),
  kursiiStorefront: local("/work/kursii/kursii-showroom-dusk.webp", 0.909, "Kursii: a furniture showroom at dusk, armchairs and dining chairs lit behind floor-to-ceiling glass"),
  kursiiLockups: img("v1738053038/kursii5_pxvvwb.png", 1.429, "Kursii logo lockups on light and dark backgrounds"),
  kursiiColor: img("v1738053039/kursii6_p9zq4q.png", 1.429, "Kursii colour palette and business-card system"),
  kursiiBillboard: local("/work/kursii/kursii-office-chair-gallery-wall.webp", 1.085, "Kursii: a black mesh office chair beside a framed black-and-white photograph of a chair on a concrete wall"),
  kursiiPattern: local("/work/kursii/kursii-chair-grid-pattern.webp", 1.429, "Kursii: rows of black chairs seen from above on a white floor, a repeating black-and-white pattern"),
  kursiiFleet: local("/work/kursii/kursii-delivery-van.webp", 1.247, "Kursii: a plain black delivery van outside a furniture warehouse, two wrapped chairs on a trolley beside it"),
  kursiiDining: local("/work/kursii/kursii-dining-room.webp", 1, "Kursii: six sculptural black dining chairs around an oak table in front of a warm grey wall"),
  // an identity mockup, not a website we built (no Kursii site exists): never caption it as web work
  kursiiWebChair: img("v1738042796/1-10_h23rwp.png", 1, "Kursii identity mockup: the logo over a dining scene on a laptop, resting on an executive chair"),
  kursiiHighway: img("v1738042788/1-11_p2205l.png", 1, "Kursii 'All about seatings' highway billboard"),
  kursiiStationery: local("/work/kursii/kursii-stationery-timber-slats.webp", 1, "Kursii: black and cream stationery, a letterhead, cards, an envelope and a leather cover, on timber slats"),
  kursiiLogoWhite: img("v1738042783/1-07_hljlff.png", 1, "Kursii black wordmark on white"),
  kursiiLogoStage: local("/work/kursii/kursii-white-chair-stage.webp", 1, "Kursii: a single white chair under a spotlight on a dark stage"),

  /*
   * ——— Bosq: 3D chair films (docs/research/bosq.md) ———
   * Each ends on the BOSQ "ergonomic living" logo card. 3D renders, never
   * "AI", "shoot" or "on set". Until 30 Sep 2026 two were credited to Kursii
   * and one to "mixed clients" (as kursiiReelRed / kursiiReelLime /
   * reelDark); the keys were renamed so the wrong brand can't creep back.
   * The grey film opens in darkness for ~7 s: prefer red or lime where a
   * film's opening shows. The whole films went with Cloudinary; each rests on
   * its own frame from the case study (public/case-studies/bosq), where its
   * muted preview still plays.
   */
  bosqFilmRed: filmStill("/case-studies/bosq/bosq-red-mesh-chair.webp", 0.5625, "Bosq 3D product film of a red mesh office chair on a white set"),
  bosqFilmLime: filmStill("/case-studies/bosq/bosq-lime-mesh-chair.webp", 0.5625, "Bosq 3D product film of a lime mesh high-back chair in a sunlit room", { share: "/work/og/bosq-3d-chair-films.jpg" }),
  bosqFilmGrey: filmStill("/case-studies/bosq/bosq-grey-mesh-chair.webp", 0.5625, "Bosq 3D product film of a grey mesh high-back chair on a stone plinth"),

  /* ——— Evergreen: print, social, video (the chair film ends on Evergreen's logo card) ——— */
  evergreenFilmStudio: filmStill("/work/evergreen/evergreen-mesh-chair-studio.webp", 0.5625, "Evergreen: a black mesh office chair with a headrest on a curved grey studio set", { share: "/work/og/evergreen-video-ads-print.jpg" }),
  evergreenStationery: local("/work/evergreen/evergreen-stationery-green.webp", 1, "Evergreen: white and deep green letterhead, business cards and an envelope on green paper"),
  evergreenBrochure: local("/work/evergreen/evergreen-brochure-cover.webp", 1, "Evergreen: a deep green company profile brochure with an embossed cover on an oak desk"),
  evergreenSpread: local("/work/evergreen/evergreen-brochure-spread.webp", 1, "Evergreen: an open brochure with a full-page photograph of a living room and its green sofa"),
  evergreenSpreads: local("/work/evergreen/evergreen-brochure-spreads.webp", 1, "Evergreen: three open brochure spreads of office interiors with deep green panels"),
  evergreenCover: local("/work/evergreen/evergreen-square-brochure.webp", 1, "Evergreen: a square deep green brochure with a debossed square, on cream linen"),
  evergreenFeed: local("/work/evergreen/evergreen-instagram-grid.webp", 1, "Evergreen: a grid of nine imagined furniture scenes, a sofa under the sea, a table under the northern lights, a couch in the dunes", { share: "/work/og/evergreen-social.jpg" }),
  evergreenProfile: local("/work/social/evergreen-instagram-profile.webp", 1, "Evergreen: an Instagram profile on a phone, a grid of cosy living rooms, armchairs and dining sets"),

  /* ——— Tea Today — café identity + packaging (bilingual EN/AR, GCC) ——— */
  teaHero: local("/work/tea-today/tea-today-karak-tea.webp", 1.279, "Tea Today: a glass of karak tea steaming on a walnut counter, cardamom and tea leaves beside it", { share: "/work/og/tea-today-brand-identity.jpg" }),
  teaLogoOrange: local("/work/tea-today/tea-today-cup-orange-wall.webp", 1.279, "Tea Today: a white tea cup on a small white shelf against a flat orange wall"),
  teaLogoDark: local("/work/tea-today/tea-today-orange-teapot.webp", 1.279, "Tea Today: an orange enamel teapot on a near-black ground"),
  teaLogoArabic: local("/work/tea-today/tea-today-tea-tray-orange.webp", 1.279, "Tea Today: a brass tray of tea glasses and dates on orange"),
  teaLogoStudy: local("/work/tea-today/tea-today-teapot-sketches.webp", 1.279, "Tea Today: pencil sketches of teapots and takeaway cups on tracing paper beside a cup of tea"),
  teaSnackBag: local("/work/tea-today/tea-today-snack-bag.webp", 1.279, "Tea Today: a plain orange paper snack bag and a glass of iced tea on a café counter"),
  teaBoxes: local("/work/tea-today/tea-today-takeaway-boxes.webp", 1.279, "Tea Today orange takeaway boxes and burger packaging", { share: "/work/og/tea-today-packaging.jpg" }),
  teaWrap: local("/work/tea-today/tea-today-burger-wrap.webp", 1.279, "Tea Today: a burger in white wrapping paper with an orange wave pattern"),
  teaLogoSquare: img("v1738042793/1-19_dahdhu.png", 1, "Tea Today logo in white on orange"),
  teaStages: local("/work/tea-today/tea-today-logo-sketch-to-final.webp", 1, "Tea Today logo development from sketch to final"),
  teaSign: local("/work/tea-today/tea-today-blade-sign.webp", 1, "Tea Today round blade sign on a café facade"),
  teaTakeaway: local("/work/tea-today/tea-today-burger-boxes.webp", 1, "Tea Today: two orange takeaway burger boxes, one open, on a stone counter"),
  teaScooter: local("/work/tea-today/tea-today-delivery-scooter.webp", 1, "Tea Today: an orange delivery scooter with an orange box in a sandstone lane"),
  teaCup: local("/work/tea-today/tea-today-takeaway-cup.webp", 1, "Tea Today: an orange takeaway cup floating over flat orange"),

  /* ——— Moto Craze — automotive identity + merch ——— */
  motoLogo: local("/work/moto-craze/moto-craze-helmet-navy.webp", 1, "Moto Craze: a black helmet with a yellow racing stripe on navy"),
  motoIdCards: local("/work/moto-craze/moto-craze-id-cards.webp", 1, "Moto Craze: black and yellow staff ID cards on yellow lanyards, on navy"),
  motoSignage: local("/work/moto-craze/moto-craze-showroom-dusk.webp", 1, "Moto Craze: a motorcycle showroom at dusk, a strip of warm light along its dark facade", { share: "/work/og/moto-craze-brand-identity.jpg" }),
  motoHoodies: local("/work/moto-craze/moto-craze-hoodies.webp", 1, "Moto Craze: a black hoodie and a yellow hoodie on a rail against navy"),
  motoCap: local("/work/moto-craze/moto-craze-cap.webp", 1, "Moto Craze: a yellow and black cap on navy"),
  motoPolo: local("/work/moto-craze/moto-craze-polo-shirts.webp", 1, "Moto Craze: yellow polo shirts with black collars stacked on a navy table"),
  motoWeb: local("/work/moto-craze/moto-craze-website-tablet.webp", 1, "Moto Craze: a dark motorcycle website on a tablet, 'Ride for your passion' over a black sports motorcycle", { share: "/work/og/moto-craze-website.jpg" }),

  /* ——— Proteinuts — D2C peanut butter: identity, packaging, e-commerce ——— */
  proteinLogo: local("/work/proteinuts/proteinuts-peanuts-spoon.webp", 1, "Proteinuts: roasted peanuts and a wooden spoon of peanut butter on mint"),
  proteinPineapple: local("/work/proteinuts/proteinuts-pineapple-crunchy.webp", 1, "Proteinuts pineapple crunchy peanut butter tub in a splash"),
  proteinChoco: local("/work/proteinuts/proteinuts-dark-chocolate.webp", 1, "Proteinuts: a tub of dark chocolate peanut butter among peanuts and pieces of chocolate"),
  proteinJar: local("/work/proteinuts/proteinuts-jar-peanuts.webp", 1, "Proteinuts: a jar of peanut butter with a green band, peanuts falling around it, on mint", { share: "/work/og/proteinuts-packaging.jpg" }),
  proteinTruck: local("/work/proteinuts/proteinuts-delivery-truck.webp", 1, "Proteinuts: a plain green delivery truck on a quiet street"),
  proteinBillboard: local("/work/proteinuts/proteinuts-billboard.webp", 1, "Proteinuts: a roadside billboard of a peanut butter tub and peanuts above a Kerala street"),
  proteinMobile: local("/work/proteinuts/proteinuts-store-phone.webp", 1, "Proteinuts: a peanut butter shop on a phone standing on rock, 'Boost Your Day with Crunchy Energy' on lime"),
  proteinMobileAlt: local("/work/proteinuts/proteinuts-store-phone.webp", 1, "Proteinuts: a peanut butter shop on a phone standing on rock, 'Boost Your Day with Crunchy Energy' on lime"),
  proteinTablet: local("/work/proteinuts/proteinuts-store-tablet.webp", 1, "Proteinuts: a peanut butter shop's home page on a tablet over pale tiles, 'Boost Your Day with Crunchy Energy' on lime", { share: "/work/og/proteinuts-ecommerce.jpg" }),
  proteinReel: filmStill("/work/proteinuts/proteinuts-peanuts-film.webp", 1.778, "Proteinuts: roasted peanuts tumbling through the air against warm brown"),

  /* ——— Websites ——— */
  skymarkLaptop: local("/case-studies/skymark/skymark-website-laptop.webp", 1, "Skymark study-abroad website on a laptop", { share: "/work/og/skymark-education-website.jpg" }),
  skymarkMobile: local("/case-studies/skymark/skymark-website-phone.webp", 1, "Skymark Education: the study abroad website on a phone, 'Your trusted study abroad partner' over a dotted globe"),
  // Hiline's FIRST website (ours, since replaced); today's hilinedevelopers.com is another team's, so always "first website"
  hilineLaptop: local("/case-studies/hiline/hiline-first-site-laptop-square.webp", 1, "Hiline's first website, which we designed and built, on a laptop: Your Dream Place over a white villa at dusk", { share: "/work/og/hiline-website.jpg" }),
  hilineMobile: local("/case-studies/hiline/hiline-first-site-phone-square.webp", 1, "Hiline's first website on a phone: the property management section and rounded project cards"),

  /* ——— Software / dashboards ——— */
  accoundingsDash: local("/work/software/branch-accounts-crm-macbook.jpg", 1, "Branch accounts CRM dashboard on a MacBook", { share: "/work/og/accounts-crm-dashboard.jpg" }),
  accoundingsDashAlt: local("/work/software/branch-accounts-crm-macbook.jpg", 1, "Accounts CRM finance dashboard with revenue charts"),
  performanceDash: local("/work/software/campaign-performance-dashboard.webp", 1, "Campaign performance dashboard on a laptop: spend, leads, cost per lead and CTR above a chart of daily leads"),

  /* ——— Social media management ——— */
  // Our Jan 2025 mockup (Cloudinary v1738042820/bigDeals_gl37l3.png) with the bio's "No 1 RERA" claim and street
  // address and the posts' phone numbers blurred (privacy first; the same file as the case study's card), as a
  // JPEG so the /work page's share image still shows on LinkedIn
  socialBigDeals: local("/work/social/big-deals-instagram-feed.jpg", 1, "Big Deals Instagram profile on an iPhone: listing, question and team posts (bio and phone numbers blurred)"),
  socialBlazeemco: local("/work/social/blaze-electromechanical-instagram-profile.webp", 1, "Blaze Electromechanical Instagram profile on iPhone", { share: "/work/og/blaze-electromechanical-social.jpg" }),
  socialDefzen: local("/work/social/defzen-instagram-profile.webp", 1, "Defzen Instagram profile on iPhone", { share: "/work/og/defzen-projects-social.jpg" }),
  socialShine: local("/work/social/shine-on-cleaning-instagram-profile.webp", 1, "Shine On Cleaning Instagram profile on iPhone", { share: "/work/og/shine-on-cleaning-social.jpg" }),
  socialWillmount: local("/work/social/willmount-instagram-profile.webp", 1, "Willmount: an Instagram profile on a phone, posts of misty hills, mountain roads and forests in green frames", { share: "/work/og/willmount-social.jpg" }),
  socialKuruva: local("/work/social/kuruva-instagram-profile.webp", 1, "Kuruva Instagram profile on iPhone", { share: "/work/og/kuruva-island-resort-social.jpg" }),
  socialTailor: local("/work/social/tailor-on-wheels-social-grid.webp", 1, "Tailor on Wheels: a grid of nine yellow posts, a van, a sewing machine, uniforms, a blazer and tailoring tools", { share: "/work/og/tailor-on-wheels-social.jpg" }),
  socialDark: local("/work/social/blaze-dark-social-grid.webp", 1, "A dark corporate post grid in navy and maroon: rooftop air conditioners, an electrical panel, copper pipes and a control room"),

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
  // The lost original's phones showed Hiline, Skymark and @willmount_ reels, one with a baby's face unblurred (the
  // reelFamily reel); its stand-in (27 Oct 2026) shows three plain scenes and no people
  videoKV: local("/work/video/video-production-phones.webp", 1, "Three phones on stone showing vertical films: tea hills in mist, an office chair and a city street at dusk"),
  woodux: img("v1738043285/vdo5_oxww5h.png", 1.596, "Woodux brand sign hanging in a factory"),

  /* ——— Reels (vertical 9:16 unless noted) ——— */
  reelSkymarkAustria: filmStill("/case-studies/skymark/reel-austria.webp", 0.5625, "A presenter in a green kurta and white shawl on a studio set under the words Free education in Austria, in a Skymark Education reel"),
  reelSkymarkIreland: filmStill("/case-studies/skymark/reel-ireland.webp", 0.5625, "Skymark, studying in Ireland: a student walking across an old stone university quad"),
  reelSkymarkScience: filmStill("/case-studies/skymark/reel-science.webp", 0.5625, "A presenter in a white T-shirt and jeans in a leafy courtyard under the words Physics Chemistry Maths, in a Skymark Education reel"),
  reelSkymarkEdit: filmStill("/case-studies/skymark/reel-edit.webp", 0.5625, "Skymark, before and after: an editing timeline on a monitor beside a phone on a stand"),
  // A Willmount reel (the same scene plays on @willmount_ in videoKV), not "a father and daughter". It shows a
  // baby's face from its first frame, so no page uses it (privacy first, 30 Sep content audit) until an edit
  // blurs the child and the founder confirms we made it (docs/research/ig-willmount.md).
  reelFamily: vid("v1738043222/v-12_fo54pe.mp4", 0.5625, "A Willmount reel: a man in a cap and camouflage jacket shows a baby his phone, outdoors"),
  reelStreet: filmStill("/work/reels/reel-streetwear.webp", 0.5625, "Streetwear edit: a man in a sand-coloured jacket and a black cap walking past a concrete wall"),
  // Skymark's Abroad Edu Conclave 2024 promo (conclave logo, "14 December"), docs/research/skymark.md §2
  reelPortrait: filmStill("/case-studies/skymark/reel-conclave-promo.webp", 0.5625, "A presenter in a yellow-green kurta beside the Skymark logo and the Abroad Edu Conclave 2024 logo, in a Skymark Education promo reel"),
  reelVillage: filmStill("/work/reels/reel-village-home.webp", 0.5625, "A village home: an older man seated on the veranda of a Kerala house"),
  reelHills: filmStill("/work/reels/reel-tea-hills.webp", 0.5625, "Tea hills in the mist: rows of tea bushes rolling into the haze"),
  // A film from a Skymark Education study abroad conclave (skymark watermark and end card)
  reelEvent: filmStill("/case-studies/skymark/conclave-film.webp", 1.778, "Skymark, the conclave film: students in a hotel ballroom seen from the back, facing the stage", { share: "/work/og/skymark-reels.jpg" }),
  reelFestival: filmStill("/work/reels/film-chenda-festival.webp", 1.778, "Festival film: chenda drummers in white mundu at a Kerala temple, beside a brass lamp", { share: "/work/og/brand-reels-collection.jpg" }),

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
 * upload, its duration and upload date. The reels above were muted
 * previews and loops, never films (SEO-PRACTICES §3), and today are stills.
 */
export const showreel: { title: string; film?: Film } = {
  title: "Marketlube showreel",
};

export type MediaKey = keyof typeof media;

/** Stills added with local() or filmStill() live in /public */
export const isLocal = (item: MediaItem) => item.path.startsWith("/");

/**
 * A key still on Cloudinary is gone (cloud dihhxzfq3 disabled 17 Oct 2026, src/lib/gone-media.ts): its picture
 * draws as a flat colour block and its film has no player. Since 27 Oct 2026 only keys no page uses are
 */
export const isGoneItem = (item: MediaItem) => !isLocal(item);

/** A film that can play: a video whose own file is in /public (a lost film's still never plays) */
export const hasFilm = (item: MediaItem) => item.kind === "video" && !item.still && isLocal(item);

/** The picture's src for <Image src>: the /public file (the global loader sizes it), else its flat colour block */
export function cldSrc(item: MediaItem): string {
  return isLocal(item) ? item.path : blockSrc(item.path);
}

/** The picture's address, as cldSrc gives it (no CDN transforms since Cloudinary went) */
export function cldUrl(item: MediaItem): string {
  return cldSrc(item);
}

/**
 * A film's source for in-page playback: its /public file. A film with nothing to play (a lost film's still,
 * or a gone key) gets its flat colour block instead, which every player recognises (isGone) and skips
 */
export function cldVideo(item: MediaItem, _width = 540, _seconds = 10): string {
  return hasFilm(item) ? item.path : blockSrc(item.path);
}

/** The whole film for the film viewer, sized for its frame (cldVideo's source: nothing plays a lost film) */
export function cldFilm(item: MediaItem, _seconds?: number): { src: string; width: number; height: number } {
  const width = item.ratio < 1 ? 1080 : 1280;
  return { src: cldVideo(item), width, height: Math.round(width / item.ratio) };
}

/**
 * A film's poster for a plain <img> or <video poster> (next/image callers take cldSrc): a lost film's still
 * at about `width` through the site's loader, else the flat colour block
 */
export function cldPoster(item: MediaItem, width = 800): string {
  return isLocal(item) ? imageLoader({ src: item.path, width }) : blockSrc(item.path);
}
