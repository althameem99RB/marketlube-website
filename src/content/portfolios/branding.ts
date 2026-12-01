/**
 * The branding portfolio (/branding-portfolio): the five brand books we designed, told from the books themselves, and
 * the identity and packaging work whose original pictures survive.
 *
 * Sources: BS = src/content/brand-studies.ts (pages, captions and wording rules: every application page is a
 * presentation mockup and is called one; no results, dates or launch claims, the books have none), RT =
 * src/content/projects/real.ts, M = src/content/media.ts, SV = src/content/services.ts (the branding and packaging
 * services' own lists).
 *
 * Left out on purpose:
 *   - Welt International: a proposal, noindex on its own page (BS:618-624);
 *   - Moto Craze and Evergreen's print: every picture of theirs on the site is a generated stand-in since the
 *     Cloudinary loss (M:6-11, docs/MEDIA-RECOVERY.md), and a portfolio shows only the real work;
 *   - for Kursii, Tea Today and Proteinuts only the surviving originals are shown (MEDIA-RECOVERY: "Recovered
 *     original"), never the stand-ins.
 * Tea Today is "the Gulf" or "GCC", never "UAE" (RT:158-159).
 */
import { WHO_STATS, shots } from "./shared";
import type { Portfolio } from "./types";

const BOOK = "/case-studies/branding";
const NOTE = "Pages from the brand book. Applications are mockups.";

export const brandingPortfolio: Portfolio = {
  slug: "branding-portfolio",
  label: "Branding portfolio",
  short: "Branding",
  title: "Branding Portfolio: Brands We've Designed",
  description:
    "Logos, brand identities and brand books Marketlube designed for a restaurant, a hill resort, a Saudi group, an education brand and a rapper, page by page.",
  updated: "2026-12-01",
  cardAlt: "The cover of Marketlube's branding portfolio: Brands we've shaped, beside pages from the brand books we designed",
  cover: {
    eyebrow: "Branding portfolio 2026",
    lines: ["Brands", "we've *shaped*."],
    line: "Logos, identities and brand books we've designed for brands in Kerala and the Gulf.",
    markets: ["Kerala", "India", "Saudi Arabia", "The GCC"],
    words: [
      { word: "logos", tone: "electric" },
      { word: "colour", tone: "sun" },
      { word: "type", tone: "lime" },
      { word: "brand books", tone: "cream" },
    ],
    wall: "wide",
  },
  intro: {
    head: "We build brands people *remember*.",
    lead:
      "Marketlube is a growth partner for brands across India and the Gulf, based in Calicut. We find the idea, draw the logo, set the colours and type, and hand over a brand book your team and printers can follow.",
    stats: WHO_STATS,
  },
  // SV:412-417 (branding), SV:476-485 (packaging)
  services: {
    head: "One idea, *everywhere it shows up*.",
    items: [
      { title: "Brand strategy", body: "Positioning, audience and personality: the thinking the visuals stand on.", tone: "electric" },
      { title: "Logo and monogram", body: "A primary logo, lockups in Arabic or Malayalam where needed, and a mark that works at app-icon size.", tone: "sun" },
      { title: "Visual identity", body: "Colour, typography, patterns and photography direction, designed as one system.", tone: "white" },
      { title: "Brand guidelines", body: "A clear, practical book your team, printers and future agencies can apply without calling us.", tone: "lime" },
      { title: "Packaging and labels", body: "Boxes, pouches, cups and labels, with dielines built to your printer's specs.", tone: "cream" },
      { title: "Stationery and signage", body: "Cards, letterheads, signage, vehicles and uniforms, designed and print-ready.", tone: "surf" },
    ],
  },
  clients: {
    head: "Brands we've *designed identities* for.",
    names: [
      { name: "Damascas", to: "damascas" },
      { name: "Ynad Mount Resort", to: "ynad" },
      { name: "Tagus Global", to: "tagus" },
      { name: "Clarix Education", to: "clarix" },
      { name: "TBJ", to: "tbj" },
      { name: "Kursii", to: "more" },
      { name: "Tea Today", to: "more" },
      { name: "Proteinuts", to: "more" },
    ],
  },
  work: {
    head: "Five brand books, *page by page*.",
    lead: "Every picture below is a page from the book we delivered. Where a page shows signage, uniforms or print, it is a presentation mockup.",
  },
  projects: [
    {
      // BS:128-230
      id: "damascas",
      name: "Damascas",
      kind: "Brand guidelines · Restaurant, Kozhikode",
      tone: "sun",
      line: "A brand for a premium world-cuisine restaurant in Kozhikode: a gold emblem of wave, fire and chef's cap on Deep Teal.",
      made: ["Emblem and logo", "Colour and type", "Pattern", "Signage and uniform mockups", "Social templates"],
      highlights: ["Wave, fire and a chef's cap in one emblem", "Deep Teal and Champagne Gold", "The line: “Global tastes, Kozhikodan soul.”"],
      links: [{ href: "/case-studies/branding/damascas", label: "The Damascas brand study" }],
      caption: NOTE,
      media: {
        kind: "pages",
        pages: shots(`${BOOK}/damascas`, 2000, 1285, [
          ["01-cover.webp", "The Damascas emblem, embossed in gold on Deep Teal."],
          ["02-logo-primary.webp", "Primary logo: the emblem over the wordmark and 'The Art of Worldly Dining', Champagne Gold on Deep Teal."],
          ["05-badge.webp", "Badge seal in solid and outline versions, for pins, stamps and signs."],
          ["07-typography.webp", "Three typefaces: Vonca for the hook, Gotham for things you scan, Lora for things you read and feel."],
          ["08-pattern.webp", "A wave-cut teal field with 'Global tastes, Kozhikodan soul' set along the curve, over the old Kozhikode beach pier at sunset."],
          ["10-uniform.webp", "Front-of-house uniform mockup: a teal waistcoat with the gold emblem crest."],
          ["12-billboard.webp", "Outdoor concept: 'Tradition, Plated. The classics you know. The presentation you don't.'"],
          ["14-social.webp", "Social and story templates: 'The Chef's Canvas', 'Collect Moments', 'Sizzle & Savour'."],
        ]),
      },
    },
    {
      // BS:233-325 (page 06 is hidden there: a label typo)
      id: "ynad",
      name: "Ynad Mount Resort",
      kind: "Brand guidelines · Hill resort, Wayanad",
      tone: "lime",
      line: "An identity for a Wayanad hill resort, built from six interlocking Ys in forest green, mist grey and sunset orange.",
      made: ["Logo and lockups", "Seal", "Pattern", "Signage and wayfinding mockups", "Guest amenities"],
      highlights: ["Six Ys that read as branches, trails and people", "Strokes drawn from the Edakkal cave carvings", "A palette taken from Wayanad's day"],
      links: [{ href: "/case-studies/branding/ynad-mount-resort", label: "The Ynad brand study" }],
      caption: NOTE,
      media: {
        kind: "pages",
        pages: shots(`${BOOK}/ynad-mount-resort`, 1800, 1125, [
          ["01-cover.webp", "The guidelines cover: an oversized outline of the mark over the pattern, on Forest Green."],
          ["02-logo.webp", "The primary lockup: six interlocking Ys above a hand-drawn \"ynad\" with a Burnt Orange Y."],
          ["03-construction.webp", "How the mark is built: the Y, the ring of connected forms, and strokes drawn from the Edakkal cave carvings."],
          ["05-badge.webp", "The circular seal as a letterpress emboss and a brass rubber stamp."],
          ["08-pattern.webp", "The mark tessellated into a continuous lattice pattern."],
          ["09-business-card.webp", "Business card mockup with the line \"Hills . Rills . Thrills\"."],
          ["10-signage.webp", "The horizontal lockup routed into a timber sign on a forest trail (mockup)."],
          ["13-wayfinding.webp", "Wayfinding: finger-posts with the thin-line icon set."],
        ]),
      },
    },
    {
      // BS:329-420
      id: "tagus",
      name: "Tagus Global",
      kind: "Brand guidelines · Logistics group, Saudi Arabia",
      tone: "white",
      line: "A master brand for a Saudi parent company: a globe carved with a T, in oasis green and Diriyah gold, built to run across freight, facilities and travel.",
      made: ["Logo and sub-brands", "Colour and type", "Patterns", "Bilingual seal", "Fleet, signage and stationery mockups"],
      highlights: ["One mark for three divisions", "English and Arabic on one seal", "Colours drawn from Diriyah and Wadi Hanifa"],
      links: [{ href: "/case-studies/branding/tagus-global", label: "The Tagus brand study" }],
      caption: NOTE,
      media: {
        kind: "pages",
        pages: shots(`${BOOK}/tagus-global`, 1800, 1157, [
          ["01-cover.webp", "The system at full scale: façade lettering, trailer livery, cards, an embossed gold mark, a billboard and a container (mockups)."],
          ["02-logo.webp", "Primary lockup: the mark and the Tagus Global wordmark in At-Turaif Gold on Najd Forest."],
          ["03-construction.webp", "The mark is drawn from concentric circles, a globe carved with a T, and the lockup sits on a measured grid."],
          ["04-sub-brands.webp", "One master brand for three divisions: Freight & Logistics, Travel & Holidays and Facility Management share the mark with a spaced descriptor."],
          ["06-palette-spectrum.webp", "Three colours with HEX, RGB and CMYK, in a fixed 60 / 30 / 10 split."],
          ["09-seal.webp", "A bilingual company seal, English around the top and Arabic below, reversed on green and set on gold."],
          ["11-fleet.webp", "Box-truck livery mockup: the mark's rising bands scaled into a super-graphic across the body."],
          ["14-campaign-posters.webp", "Campaign posters for enterprise, travel and freight, with diagonal photo crops that echo the slant of the mark."],
        ]),
      },
    },
    {
      // BS:425-510
      id: "clarix",
      name: "Clarix Education",
      kind: "Brand identity · Education consultancy, Kerala",
      tone: "electric",
      line: "A brand identity for a college-admissions and career-guidance consultancy: a purple wordmark that steps up like progress and opens like a book.",
      made: ["Wordmark", "App icon", "Mascots", "Stationery mockups"],
      highlights: ["A step between the r and the i, for progress", "An open book inside the x", "A mascot family for a student-first voice"],
      links: [
        { href: "/case-studies/branding/clarix-education", label: "The Clarix brand study" },
        { href: "/case-studies/clarix", label: "The Clarix case study" },
      ],
      caption: NOTE,
      media: {
        kind: "pages",
        pages: shots(`${BOOK}/clarix-education`, 1800, 1157, [
          ["01-cover.webp", "The stepped \"r\" icon in its rounded frame, with the Clarix mascot on brand purple."],
          ["02-logo.webp", "The primary lockup: \"clarix\" in Clarix Purple, EDUCATION spaced beneath, on white."],
          ["05-logo-concept.webp", "The concept: a step between the \"r\" and the \"i\" for progress, and an open book inside the \"x\"."],
          ["06-palette.webp", "Primary purple #513392 and secondary white #FFFFFF, plus a black-and-white pair for one-colour use."],
          ["09-mascots.webp", "The mascot family under the line \"Guiding Students With Clarity\"."],
          ["11-app-mockup.webp", "Mockup: the icon at home-screen size on a phone."],
          ["12-business-card.webp", "Mockup: double-sided business cards, with the icon and contact face and a wordmark reverse."],
          ["13-letterhead.webp", "Mockup: letterhead with the wordmark top left, a ghosted icon watermark and a purple foot band."],
        ]),
      },
    },
    {
      // BS:514-612 (shown in full with the founder's clearance, BS:13-15; mockup event copy is never a real event)
      id: "tbj",
      name: "TBJ",
      kind: "Brand book · Music, The Baby Jean",
      tone: "cream",
      line: "A brand book for the rapper The Baby Jean: a slanted TBJ monogram with a bull cut into the B, in green, cream and charcoal.",
      made: ["Monogram", "Star-grid pattern", "Gig poster and ticket mockups", "Merch", "Streaming art"],
      highlights: ["A bull cut into the B, a spark for the stage", "Three colours, so the live photography carries the heat", "Posters, tickets, totes and streaming covers"],
      links: [{ href: "/case-studies/branding/tbj", label: "The TBJ brand study" }],
      caption: NOTE,
      media: {
        kind: "pages",
        pages: shots(`${BOOK}/tbj`, 1800, 1168, [
          ["01-cover.webp", "The cover: the full name in the heavy condensed headline face over the star grid, beside a green-duotone stage shot."],
          ["02-logo.webp", "Primary logo: a forward-slanted TBJ monogram, the B's bowl cut into a bull's head and a four-point spark between B and J."],
          ["05-palette.webp", "Three colours: cream #EEEBD9, deep green #045842 and charcoal #282B2A."],
          ["06-typography.webp", "TGS Perfect Condensed for headings, Helvetica for sub-heads and body."],
          ["14-live-stage.webp", "The artist in a white puffer under stage-light beams, phones raised in the crowd, with the three brand colours as a band along the foot."],
          ["09-gig-poster.webp", "A TBJ LIVE gig poster mockup: green-duotone portrait over the star grid, with the boxed LIVE tag."],
          ["11-ticket.webp", "A TBJ LIVE ticket mockup in the green duotone, with the monogram and LIVE tag."],
          ["12-tote.webp", "Tote mockup: a halftone green print on cream canvas, with loose four-point sparks."],
        ]),
      },
    },
    {
      // RT:69-103 (Kursii), RT:151-185 and 515-545 (Tea Today: "GCC", never "UAE"), RT:236-269 (Proteinuts);
      // pictures: the recovered originals only (MEDIA-RECOVERY:32, 58, 61, 62, 84), alts as M:96, 145, 148, 149, 165
      id: "more",
      name: "Kursii, Tea Today, Proteinuts",
      kind: "Identity and packaging · Kerala and the Gulf",
      tone: "sun",
      line: "A seating brand whose R is built from a chair, a Gulf tea café with English and Arabic wordmarks, and peanut butter tubs that make every flavour unmistakable.",
      made: ["Logos", "English and Arabic wordmarks", "Takeaway packaging", "Tub labels"],
      highlights: ["Kursii: a chair drawn as the letter R", "Tea Today: a teapot, a drop of tea and a flame in one mark", "Proteinuts: a label system for every flavour"],
      links: [
        { href: "/work/kursii-seating-brand-identity", label: "Kursii" },
        { href: "/work/tea-today-brand-identity", label: "Tea Today" },
        { href: "/work/proteinuts-packaging", label: "Proteinuts" },
      ],
      media: {
        kind: "pages",
        fit: "contain",
        pages: [
          { src: "/work/kursii/kursii-logo-stage-chair.webp", width: 1920, height: 1343, alt: "Kursii logo lit on a dark stage beside a designer chair" },
          { src: "/work/tea-today/tea-today-takeaway-boxes.webp", width: 808, height: 632, alt: "Tea Today orange takeaway boxes and burger packaging" },
          { src: "/work/tea-today/tea-today-logo-sketch-to-final.webp", width: 660, height: 660, alt: "Tea Today logo development from sketch to final" },
          { src: "/work/tea-today/tea-today-blade-sign.webp", width: 660, height: 660, alt: "Tea Today round blade sign on a café facade" },
          { src: "/work/proteinuts/proteinuts-pineapple-crunchy.webp", width: 660, height: 660, alt: "Proteinuts pineapple crunchy peanut butter tub in a splash" },
        ],
      },
    },
  ],
  // SV:420-423 (the branding service's own steps)
  process: {
    head: "From a workshop to a *brand book*.",
    note: "You see three distinct routes in real contexts before we refine the one you choose.",
    steps: [
      { title: "Discover", body: "A workshop with founders and key staff, and a review of competitors and customers.", tone: "electric" },
      { title: "Define", body: "Positioning, personality and the one idea the brand has to own, agreed in writing.", tone: "sun" },
      { title: "Design", body: "Three distinct creative routes, shown in real contexts.", tone: "white" },
      { title: "Refine", body: "The route you choose, worked through logo, colour, type and pattern.", tone: "lime" },
      { title: "Deliver", body: "Final artwork, guidelines and source files, rolled out across your priority touchpoints.", tone: "cream" },
    ],
  },
  contact: {
    head: "Let's shape *yours*.",
    points: ["A first call about your brand and where it has to live", "Three creative routes before anything is final", "Guidelines and source files at the end"],
    cta: "Start your brand",
  },
};
