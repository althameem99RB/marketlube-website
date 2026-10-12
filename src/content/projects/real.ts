/**
 * REAL Marketlube work — every visual is the client's actual deliverable
 * from Marketlube's Cloudinary library (src/content/media.ts).
 * Rules: no invented metrics, no invented testimonials. Copy describes
 * what was made, not results we can't prove.
 *
 * Years: every asset was uploaded to Cloudinary in Jan 2025, so the work
 * dates from 2023–2024. Each `year` is a best estimate — confirm with the
 * founder (search "year: verify"). Only years with `yearVerified: true`
 * render on the live site and in CreativeWork `dateCreated` (PRACTICES §3);
 * the review copy shows the estimates. Set `yearVerified: true` as each is
 * confirmed (PENDING-FROM-FOUNDER #23).
 * Stacks: `stack` renders as "Built with", so it holds confirmed tools only;
 * the guesses sit in `stackUnverified` (never rendered) until confirmed.
 * Industries: three are closest-fit guesses (`industryUnconfirmed: true`);
 * they never count as industry proof and /work doesn't name them.
 *
 * Galleries only use distinct real assets. Several social clients have a
 * single profile mockup, so their gallery is empty (pages must cope).
 * accoundingsDashAlt / proteinMobileAlt are byte-identical copies of
 * accoundingsDash / proteinMobile and are deliberately not used.
 *
 * Exception: Furnixr's live store at the end uses screenshots of the client
 * site saved in /public/work/ecommerce (media.ts local()); our build is
 * founder-reported and the site carries no credit, so it stays un-featured
 * until the founder confirms scope and the QA fixes in
 * docs/research/ecommerce.md §2e. The Healthy Sugar Company: we built its
 * first store, on Shopify, and gave inputs on its WooCommerce store (founder,
 * 7 Oct 2026). Its screenshots show that WooCommerce store, which is not our
 * build, so the project names them as such (`clientSitePictures`, the alt
 * text), they show only in its page's captioned gallery, and they stay out
 * of every slider (work-slides.ts EXCLUDE). Its cards and its hero are a
 * flat block in its accent with its name (components/art/NameBlock.tsx).
 * Tejori's nine Instagram posts are files the founder sent on 7 Oct 2026,
 * saved as WebP in /public/work/social; the scope is his report. Its cover
 * is its profile on our phone mockup (scripts/agent-tools/phone-mockup).
 *
 * New work: set `added` (ISO, the day the project goes on the site) on
 * every new entry. The work sliders show new work first by it, so a new
 * project leads every slider it belongs to for its first weeks with no
 * slider change; without it the project sorts by its estimated `year`.
 * The older portfolio carries the day its pictures went up on Marketlube's
 * Cloudinary (28 Jan 2025), the day it went on the old site.
 *
 * Phase B fields (SEO-BUILD-BRIEF A8, A13, B5, B7):
 * - `locationVerified` stays UNSET on every project until the founder
 *   confirms the client's city. City pages (Kochi, the two Calicut pages)
 *   count only verified projects, so one answer lifts them with no code change.
 * - `film` (a public YouTube upload with duration and upload date) stays
 *   unset on the video projects until the founder names which films are
 *   public. VideoObject is emitted only for projects that carry one.
 * - SEO results (category "seo") carry `caseStudy`: their proof lives on
 *   /case-studies/{slug}, so they get no /work page (one intent, one URL)
 *   and cards link to the case study. They count in the site-wide
 *   "Portfolio projects" number like every real project (content/stats.ts).
 *   ReelsBuddy is not listed: its business has no industry in the taxonomy
 *   (its case study carries none) and `industry` is required, so it would
 *   land on an unrelated industry page. Our own relaunch log joins when B2
 *   in SEO-BLOG-PLAN is published.
 */
import type { Project } from "@/content/types";

export const realProjects: Project[] = [
  /* ——— Kursii — identity ——— */
  {
    slug: "kursii-seating-brand-identity",
    title: "Kursii",
    client: "Kursii",
    tagline: "A seating brand whose R is built from a chair.",
    category: "branding",
    categories: ["branding", "packaging-print"],
    deliverables: ["Logo & R-monogram", "Brand guidelines", "Monogram pattern", "Billboards & signage", "Fleet livery", "Stationery"],
    services: ["branding", "packaging-design"],
    industry: "retail-ecommerce",
    market: "kerala",
    location: "Kerala",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "kursiiHero" },
    gallery: [
      { type: "media", key: "kursiiMonogram" },
      { type: "media", key: "kursiiPattern" },
      { type: "media", key: "kursiiBillboard" },
      { type: "media", key: "kursiiFleet" },
      { type: "media", key: "kursiiStationery" },
      // the chair films once shown here are Bosq's 3D renders (docs/research/bosq.md), never Kursii's
      { type: "media", key: "kursiiDining" },
    ],
    // the billboard, truck, stationery and wall frames are presentation mockups, not produced pieces (30 Sep content audit)
    summary:
      "Kursii sells office and home seating. We built its identity around one idea, a chair drawn as the letter R, and mocked it up everywhere the brand would appear, from a roadside billboard to a delivery truck.",
    challenge:
      "Kursii was entering a category crowded with furniture dealers whose names rarely become brands. The brief was an identity that reads as design-led from day one and says 'seating' before anyone reads a word.\n\nIt also had to hold up at every size, from a hoarding and a truck panel to a business card and an app icon, and stay simple and affordable to reproduce across showrooms and print runs.",
    approach: [
      { title: "A chair in the letter", body: "The backrest forms the bowl of the R and the seat completes its leg. The result is a monogram that is a chair and a letter at once, set in a circle for stamps and icons." },
      { title: "Monochrome by design", body: "A black, white and graphite palette that lets each chair's upholstery carry the colour and reproduces cleanly on any material." },
      { title: "Pattern and scale", body: "The monogram repeats into a pattern for packaging, uniforms and showroom walls, while the wide wordmark stretches across billboards and truck sides." },
      { title: "Rules for every surface", body: "Lockups for light and dark grounds, usage guidelines and applications across stationery, signage, fleet and web." },
    ],
    outcome:
      "A complete identity system that gives a new seating brand the presence of an established one: logo suite, monogram pattern, guidelines, and designs for a billboard, signage, fleet livery and stationery.",
    featured: true,
    accent: "#9aa4bf",
  },

  /* ——— Accounts CRM (client name withheld) ——— */
  {
    slug: "accounts-crm-dashboard",
    title: "Branch Accounts CRM",
    client: "Multi-branch finance business (name withheld)",
    tagline: "One dashboard for income, expenses and dues across every branch.",
    category: "crm-software",
    categories: ["crm-software", "ui-ux"],
    deliverables: ["Accounts dashboard", "Branch-wise P&L reporting", "Income & expense tracking", "Outstanding payments", "Payment reminders", "UX & UI design"],
    services: ["crm-development", "ui-ux-design"],
    industry: "retail-ecommerce", // no finance slug exists — closest multi-branch fit, verify
    industryUnconfirmed: true, // a finance business is not retail proof (PENDING #23)
    market: "kerala",
    location: "Kerala",
    year: 2024, // year: verify (dashboard shows 2024 data)
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "accoundingsDash" },
    // Only one unique screen exists — add more screens (P&L, reminders) when available
    gallery: [],
    summary:
      "A custom accounts CRM for a business running branches across Kerala. Owners see profit, income, expenses, outstanding payments and upcoming dues in one dashboard, with branch-by-branch P&L a click away.",
    challenge:
      "When every branch keeps its own books, the owner's view of the business is always a few days old. Knowing which branch is performing, or what is still owed, means waiting for reports and reconciling them by hand.\n\nThe brief was a single system that consolidates every branch's accounts, highlights what needs attention today, and stays simple enough for non-accountants to use every day.",
    approach: [
      { title: "The business at a glance", body: "Headline cards for income, expense, current balance and outstanding payments, with a year-to-date profit ring front and centre." },
      { title: "Branches side by side", body: "A branch-wise monthly P&L chart with hover detail, plus a 'top performer' card that names the leading branch." },
      { title: "Nothing slips", body: "A payment-reminder rail lists upcoming dues by amount, category and date, and adding a new reminder takes one click." },
      { title: "Calm, legible UI", body: "A light interface with a slim icon sidebar, green-for-income and blue-for-expense colour coding, and Indian number formatting throughout." },
    ],
    outcome:
      "A working accounts CRM with a consolidated dashboard, branch-wise P&L, outstanding-payment tracking and reminders, giving the owners one place to see every branch. The client's name is withheld for confidentiality.",
    stackUnverified: ["Figma", "React", "Node.js", "PostgreSQL"], // verify → move to `stack`
    featured: true,
    accent: "#22c55e",
  },

  /* ——— Tea Today — identity ——— */
  {
    slug: "tea-today-brand-identity",
    title: "Tea Today",
    client: "Tea Today",
    tagline: "A bilingual English–Arabic identity for a Gulf tea café.",
    category: "branding",
    // its signage, cups and boxes are identity applications (as work-slides.ts classes them); the packaging is its own project (D4, 8 Oct 2026)
    categories: ["branding"],
    deliverables: ["Logo mark", "English & Arabic wordmarks", "Colour system", "Brand pattern", "Café signage", "Logo development"],
    services: ["branding"],
    industry: "restaurants-cafes",
    // The café's country isn't confirmed (a Gulf brand with no public footprint: docs/research/uae-track-sources.md),
    // so pages say "GCC", never "UAE"; the "uae" bucket only files it with the Gulf proof on the Dubai page.
    market: "uae",
    location: "GCC",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "teaHero" },
    gallery: [
      { type: "media", key: "teaLogoOrange" },
      { type: "media", key: "teaLogoArabic" },
      { type: "media", key: "teaLogoStudy" },
      { type: "media", key: "teaSign" },
      { type: "media", key: "teaLogoDark" },
    ],
    summary:
      "Tea Today is a tea café brand for the Gulf. We designed a mark that fuses a teapot, a drop of tea and a flame, paired it with matching English and Arabic wordmarks, and built a warm orange system around it.",
    challenge:
      "Tea cafés compete on streets full of bright signs, and many of them look interchangeable. Tea Today needed a mark that says 'fresh, hot tea' at a glance and a colour customers would remember.\n\nThe identity had to work equally well in English and Arabic, and scale from a blade sign on a shopfront to a cup lid, a delivery box and an Instagram avatar.",
    approach: [
      { title: "From sketch to symbol", body: "The mark began as a pencil sketch and was refined over three stages into a teapot silhouette holding a drop of tea, with rippling lines for the brew and a flame-like sweep for heat." },
      { title: "Two scripts, one voice", body: "A customised English wordmark with a playful accent over the 'a', and an Arabic wordmark (تي تودي) drawn to sit at the same weight and warmth." },
      { title: "Own the orange", body: "One saturated orange as the brand's signature, with the mark reversed out in white and a dark variant for night-time and premium use." },
      { title: "Built to repeat", body: "The mark and its wave lines tile into a pattern for wraps and signage, and the logo sits in a roundel for blade signs and cups." },
    ],
    outcome:
      "A complete bilingual identity ready to roll out across Tea Today's cafés and packaging, covering the logo mark, English and Arabic wordmarks, colour system, pattern and shopfront signage.",
    featured: true,
    accent: "#f47b20",
  },

  /* ——— Skymark Education — website ——— */
  {
    slug: "skymark-education-website",
    title: "Skymark Education",
    client: "Skymark Education",
    tagline: "A calm, trustworthy website for a study-abroad consultancy.",
    category: "websites",
    categories: ["websites", "ui-ux"],
    // "the website we designed": the build isn't claimed (docs/research/skymark.md §7, §14)
    deliverables: ["UX & UI design", "Responsive web design", "Homepage storytelling", "Enquiry calls-to-action"],
    services: ["web-development", "ui-ux-design"],
    industry: "education",
    market: "kerala",
    location: "Kerala",
    // skymark.in went live around 28 Feb 2025 (Wayback); the mockups reached our Cloudinary on 28 Jan 2025 (docs/research/skymark.md §2)
    year: 2025,
    added: "2025-01-28",
    template: "showcase",
    real: true,
    story: "skymark-education",
    cover: { type: "media", key: "skymarkLaptop" },
    // the reels belong to skymark-reels, not the website
    gallery: [{ type: "media", key: "skymarkMobile" }],
    summary:
      "Skymark Education helps students study abroad in countries like Austria, Germany and Ireland. We designed a website that opens with a simple promise, 'Your trusted study abroad partner', and makes the next step obvious.",
    challenge:
      "Study-abroad decisions are big, expensive and usually made together with parents. Families compare several consultancies, and the website is often the first test of whether one feels credible.\n\nSkymark needed a site that felt calm and trustworthy rather than salesy, put its proof points early, and worked as well for a student on a phone as for a parent at a laptop.",
    approach: [
      { title: "A promise, not a pitch", body: "A clear hero line beside a dotted globe, set on the brand's soft green-to-blue gradient." },
      { title: "Proof up front", body: "Key figures sit in a pill-shaped panel directly under the hero, so credibility arrives before the first scroll." },
      { title: "Clean, confident type", body: "Large navy headings, generous white space and a restrained palette that lets the information breathe." },
      { title: "Designed for phones", body: "A mobile layout designed alongside the desktop rather than squeezed down from it." },
    ],
    outcome:
      "A responsive website design with a clear promise, early proof and a simple enquiry path: the digital front door for Skymark's students and their parents.",
    // the live skymark.in is a Vite + React app, so no Next.js (docs/research/skymark.md §7)
    stackUnverified: ["Figma", "Tailwind CSS"], // verify → move to `stack`
    featured: true,
    accent: "#2f6fdb",
  },

  /* ——— Proteinuts — packaging ——— */
  {
    slug: "proteinuts-packaging",
    title: "Proteinuts",
    client: "Proteinuts",
    tagline: "Peanut butter tubs that make every flavour unmistakable.",
    category: "packaging-print",
    // the product film is part of it, as its services say: the Video filter shows it too (D4, 8 Oct 2026)
    categories: ["packaging-print", "branding", "video"],
    deliverables: ["Logotype", "Tub label system", "Flavour colour coding", "Product renders", "Truck livery", "Billboard", "Product film"],
    services: ["packaging-design", "branding", "video-production"],
    industry: "fmcg-food-brands",
    market: "kerala",
    location: "Kerala",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "proteinJar" },
    gallery: [
      { type: "media", key: "proteinLogo" },
      { type: "media", key: "proteinPineapple" },
      { type: "media", key: "proteinChoco" },
      { type: "media", key: "proteinTruck" },
      { type: "media", key: "proteinBillboard" },
      { type: "media", key: "proteinReel" },
    ],
    summary:
      "Proteinuts makes crunchy natural peanut butter in flavours like Pineapple and Dark Chocolate. We designed its logotype, the tub label system, launch visuals and a product film.",
    challenge:
      "Peanut butter shelves are crowded with near-identical jars, and shoppers decide in seconds. Proteinuts needed a pack that stands out, signals 'natural and high-protein' without a lecture, and makes each flavour instantly distinct.\n\nThe same look had to work beyond the shelf: on a delivery truck, a roadside billboard and a phone screen once the brand began selling online.",
    approach: [
      { title: "A friendly logotype", body: "A rounded, bouncy green wordmark with a leaf on the final letter. It feels approachable, energetic and clearly natural." },
      { title: "Colour-coded flavours", body: "A white tub with a brand-green band for Pineapple Crunchy and a rich brown band for Dark Chocolate, so flavour reads from across the aisle." },
      { title: "Appetite in every render", body: "Hero renders with peanut-butter splashes, floating peanuts and fruit that show texture and flavour before the lid comes off." },
      { title: "Brand on the move", body: "The system rolled out to truck livery, a 'Natural Peanut Butter' billboard and a slow-motion peanut film." },
    ],
    outcome:
      "A launch-ready packaging and brand system covering the logotype, flavour-coded tubs, product renders, truck livery, billboard and product film. It gives Proteinuts one consistent look from shelf to street.",
    featured: true,
    accent: "#3aa935",
  },

  /* ——— Hiline — website ——— */
  {
    slug: "hiline-website",
    title: "Hiline",
    client: "Hiline",
    tagline: "A builder's website that sells the dream first.",
    category: "websites",
    categories: ["websites", "ui-ux"],
    deliverables: ["UX & UI design", "Responsive website", "Project gallery", "Property management section"],
    services: ["web-development", "ui-ux-design"],
    industry: "real-estate",
    market: "kerala",
    location: "Kerala",
    // hilinedevelopers.com was a parked domain on 9 and 11 Aug 2024 and our React app was live by 13 Dec 2024 (Wayback); the mockups reached our Cloudinary on 28 Jan 2025 (docs/research/hiline.md §2)
    year: 2024,
    added: "2025-01-28",
    template: "showcase",
    real: true,
    // the whole engagement (first website, ads, Instagram, villa sales) is told in the case study; this page links to it
    story: "hiline-developers",
    cover: { type: "media", key: "hilineLaptop" },
    gallery: [{ type: "media", key: "hilineMobile" }],
    summary:
      "Hiline is a builder whose promise is 'Building Your Tomorrow'. We designed its first website, which leads with the home buyers imagine ('Your Dream Place' over a villa at dusk), then walks them through projects and services.",
    challenge:
      "Home buyers, often including families deciding from abroad, judge a builder by its website long before they visit a site. Hiline needed an online presence that felt aspirational and trustworthy, and presented both its projects and its property management service clearly.\n\nThe site had to showcase a growing portfolio without becoming cluttered, and work beautifully on a phone, where most property browsing now happens.",
    approach: [
      { title: "Lead with the dream", body: "A full-bleed hero of a contemporary villa at dusk beneath light, airy 'Your Dream Place' lettering." },
      { title: "Minimal chrome", body: "A slim pill navigation and restrained type, so the architecture photography does the selling." },
      { title: "Projects as a gallery", body: "Rounded project cards in a simple grid, each with evening photography that shows the homes at their best." },
      { title: "Services explained", body: "A dedicated property management section that explains how Hiline keeps owners' homes well maintained and managed." },
    ],
    outcome:
      "A responsive first website for Hiline, live by December 2024, with an aspirational hero, a project gallery and a clear services story for buyers and owners. Hiline has since moved to a new website built by another team.",
    // the archived site is a React + Vite app, not Next.js (Wayback, docs/research/hiline.md §1)
    stackUnverified: ["Figma", "React", "Vite", "Tailwind CSS"], // verify → move to `stack`
    featured: true,
    accent: "#1fa2c7",
    updated: "2026-09-30",
  },

  /* ——— Moto Craze — identity ——— */
  {
    slug: "moto-craze-brand-identity",
    title: "Moto Craze",
    client: "Moto Craze",
    tagline: "A winged identity for a motorbike brand, made to be worn.",
    category: "branding",
    // its signage, ID cards and apparel are identity applications, not packaging or print work (D4, 8 Oct 2026)
    categories: ["branding"],
    deliverables: ["Winged logo", "Colour system", "3D facade signage", "Staff ID cards", "Team apparel", "Merchandise"],
    services: ["branding"],
    industry: "automotive",
    market: "kerala",
    location: "Kerala",
    year: 2023, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "motoSignage" },
    gallery: [
      { type: "media", key: "motoLogo" },
      { type: "media", key: "motoIdCards" },
      { type: "media", key: "motoHoodies" },
      { type: "media", key: "motoCap" },
      { type: "media", key: "motoPolo" },
    ],
    summary:
      "Moto Craze is a motorbike business built around riding culture. We designed a winged, badge-style logo in racing yellow, white and navy, then put it on everything the team wears and works under.",
    challenge:
      "Motorbike retail runs on passion and community, yet most dealer brands borrow their look from the manufacturers they sell. Moto Craze wanted an identity of its own, one riders would happily wear, not just a sign over the door.\n\nIt had to be bold enough for a building facade, simple enough to embroider on a cap, and consistent across staff, merchandise and digital.",
    approach: [
      { title: "A badge with wings", body: "Classic wings on either side of a heavy, modern 'MOTO CRAZE' wordmark: a nod to riding heritage without looking retro." },
      { title: "High-visibility palette", body: "Racing yellow against black and navy for maximum contrast on a hoodie, a lanyard or a showroom wall." },
      { title: "Dimensional signage", body: "The logo built as raised 3D lettering for the facade, so the badge reads from the street." },
      { title: "Gear the team wears", body: "Staff ID cards with yellow lanyards, polos, hoodies and caps that turn the team into brand ambassadors." },
    ],
    outcome:
      "A full identity kit ready for the showroom, the team and the riding community, with a winged logo, colour system, facade signage, ID cards and a merch line of polos, hoodies and caps.",
    featured: true,
    accent: "#f7d117",
  },

  /* ——— Evergreen: videos, social, ads, Google Workspace and print (founder, 30 Sep 2026) ——— */
  // Scope from the founder's answer of 30 Sep 2026: "we did, their videos, marketing, social media
  // handles, ads, google workspace setup", alongside the print already shown. No metrics, dates,
  // ad platforms or tools beyond that. Evergreen is a separate client from Bosq (docs/research/bosq.md).
  // The social posts keep their own page (evergreen-social), so this entry doesn't repeat its
  // pictures or take its card on /services/social-media-marketing: no social service or category here.
  // Primary category "video" and the slug renamed from evergreen-brand-print (308 in next.config.ts),
  // 30 Sep 2026 (Phase B N13b): the title said "Brand Identity", and no identity work is claimed.
  // So no "branding" category or service either (30 Sep content audit): the brochures and stationery
  // are print ("packaging-print", served by Packaging Design's print and catalogues), and the cover is
  // the film, so the "Video" tile shows a video.
  {
    slug: "evergreen-video-ads-print",
    title: "Evergreen",
    client: "Evergreen",
    tagline: "Videos, ads, print and a Google Workspace setup for a furniture maker.",
    category: "video",
    categories: ["video", "packaging-print", "performance"],
    deliverables: [
      "Videos, including a 3D chair film",
      "Social media management",
      "Marketing and ads",
      "Google Workspace setup",
      "Company profile brochure",
      "Square brochure",
      "Letterhead and business cards",
    ],
    services: ["video-production", "performance-marketing", "it-support", "packaging-design"],
    industry: "construction-interiors",
    market: "kerala",
    location: "Kerala",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "evergreenFilmStudio" },
    gallery: [
      { type: "media", key: "evergreenCover" },
      { type: "media", key: "evergreenBrochure" },
      { type: "media", key: "evergreenSpread" },
      { type: "media", key: "evergreenSpreads" },
      { type: "media", key: "evergreenStationery" },
    ],
    summary:
      "Evergreen makes chairs and furniture for homes, offices and institutions under the line 'The master craftsman forever'. We made its videos, including a 3D film of a mesh office chair, ran its marketing, social media handles and ads, set up its Google Workspace and designed its brochures and stationery.",
    challenge:
      "Furniture makers who sell to homes, offices and institutions meet their buyers in many places before a chair is ever tried: a video, a post, an ad, a proposal, an email. Each one has to look as well made as the furniture.\n\nFor Evergreen, one team covered most of those places: its videos, its marketing, its social media handles and ads, the Google Workspace its team works in, and the company profile brochure and stationery it takes into meetings.",
    approach: [
      {
        title: "Videos, including a 3D chair film",
        body: "One of the videos we made for Evergreen is a 3D product film of a black mesh office chair on a curved grey set. The chair was rendered, not photographed, and the film closes on Evergreen's logo and its line, 'the master craftsman forever!'",
      },
      {
        title: "Social media and ads",
        body: "We ran Evergreen's social media handles and its ads as part of its marketing. The posts, such as the 'cosy home' interiors series, have a page of their own: Evergreen Social.",
      },
      {
        title: "Google Workspace setup",
        body: "We set up Evergreen's Google Workspace: the IT side of the same engagement, handled by the team that ran its marketing.",
      },
      {
        title: "Print in the same green",
        body: "A company profile that opens on a dotted map of India with the southern states Evergreen serves in green, a square brochure with full-bleed interior photography, and letterhead and business cards, all in a deep forest green with the 'eg' monogram.",
      },
    ],
    outcome:
      "One partner across Evergreen's videos, marketing, social media, ads and print, plus the Google Workspace setup its team works in. The print suite covers a company profile brochure, a square brochure, letterhead and business cards.",
    featured: true,
    accent: "#1f7a4d",
  },

  /* ——— Proteinuts — storefront ——— */
  {
    slug: "proteinuts-ecommerce",
    title: "Proteinuts Store",
    client: "Proteinuts",
    tagline: "A bright D2C storefront built to sell by the tub.",
    category: "ecommerce",
    categories: ["ecommerce", "websites", "ui-ux"],
    deliverables: ["Storefront UI design", "Home & product pages", "Responsive mobile build", "Product grid & merchandising"],
    services: ["ecommerce-development", "ui-ux-design"],
    industry: "retail-ecommerce",
    market: "kerala",
    location: "Kerala",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "proteinTablet" },
    gallery: [
      { type: "media", key: "proteinMobile" },
      { type: "media", key: "proteinReel" },
    ],
    summary:
      "An e-commerce storefront for the Proteinuts peanut butter range. It carries the packaging's lime-and-green energy onto the screen and keeps every flavour one tap from the cart.",
    challenge:
      "Selling direct means the website is the shelf, the salesperson and the checkout. Proteinuts needed a store that feels as lively as its packaging, explains why the product is different at a glance, and makes choosing a flavour effortless.\n\nMost visits arrive on a phone from social media, so the mobile experience had to come first rather than being squeezed down from a desktop layout.",
    approach: [
      { title: "A hero that sells the feeling", body: "'Boost Your Day with Crunchy Energy' over bright lime, with the tubs front and centre and a direct shop button." },
      { title: "Benefits at a glance", body: "A benefits band with playful type in place of a paragraph of claims: protein packed, heart healthy, energy boosting, nutrient dense." },
      { title: "Shop the range", body: "A clean product grid under 'Simple. Delicious. Nutritious.', with each flavour on its own card and a clear call to action." },
      { title: "Mobile first", body: "Layouts designed for thumbs first, then expanded for tablet and desktop." },
    ],
    outcome:
      "A responsive storefront with a home page, benefits storytelling and a product grid, designed for mobile shoppers and matched to the Proteinuts packaging system.",
    stackUnverified: ["Figma", "Shopify"], // verify → move to `stack`
    accent: "#9ccc3c",
  },

  /* ——— Bosq: 3D product films (docs/research/bosq.md) ——— */
  // Replaces "kursii-product-films": every chair film on it ends on the BOSQ logo card, and
  // none was Kursii's (the black chair on the curved set is Evergreen's). The proof lives on
  // /case-studies/bosq, so this entry has no /work page (one intent, one URL) and
  // /work/kursii-product-films redirects there (next.config.ts).
  {
    slug: "bosq-3d-chair-films",
    title: "Bosq",
    client: "Bosq",
    tagline: "Three 3D product films for an office chair brand.",
    category: "video",
    categories: ["video"],
    deliverables: ["3D product films", "Virtual sets and lighting", "4K vertical masters"],
    services: ["video-production"],
    industry: "construction-interiors", // Bosq sells office chairs and workstations; closest fit, verify
    industryUnconfirmed: true,
    market: "kerala",
    location: "Kozhikode, Kerala",
    year: 2024,
    added: "2026-09-30",
    // the three delivered files were all exported on 28 Dec 2024 (file metadata, read 30 Sep 2026)
    yearVerified: true,
    template: "showcase",
    real: true,
    cover: { type: "media", key: "bosqFilmLime" },
    gallery: [
      { type: "media", key: "bosqFilmRed" },
      { type: "media", key: "bosqFilmGrey" },
    ],
    summary:
      "Three vertical 3D product films for Bosq, an ergonomic office chair brand from Kozhikode: a red mesh task chair, a lime high-back and a grey high-back, each on its own virtual set and closing on the Bosq logo.",
    challenge:
      "Office chairs look alike in a catalogue photo. The mesh, the lumbar support, the adjustable arms and the base are what justify the price, and they vanish at thumbnail size.",
    approach: [
      { title: "One chair, one film", body: "Each film is built around a single chair, so there is never a question about what's being shown." },
      { title: "Three virtual sets", body: "A seamless white set, a sunlit room with leaf shadows and a dark concrete room with a stone plinth." },
      { title: "The parts that matter", body: "The camera turns each chair, then closes in on the armrests, the mesh, the headrest and the base." },
    ],
    outcome:
      "Three vertical films, 2160 × 3840 at 60 frames a second, from 22 to 39 seconds long, each ending on the Bosq logo card.",
    caseStudy: "bosq",
    accent: "#f37321",
  },

  /* ——— Tea Today — packaging ——— */
  {
    slug: "tea-today-packaging",
    title: "Tea Today Packaging",
    client: "Tea Today",
    tagline: "Cups, boxes and wraps that carry the café to go.",
    category: "packaging-print",
    categories: ["packaging-print", "branding"],
    deliverables: ["Takeaway cups", "Burger & snack boxes", "Paper snack bags", "Food wrapping paper", "Delivery box"],
    services: ["packaging-design", "branding"],
    industry: "restaurants-cafes",
    market: "uae", // "GCC" on the page, never "UAE": see tea-today-brand-identity
    location: "GCC",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "teaBoxes" },
    gallery: [
      { type: "media", key: "teaCup" },
      { type: "media", key: "teaSnackBag" },
      { type: "media", key: "teaWrap" },
      { type: "media", key: "teaScooter" },
    ],
    summary:
      "The takeaway range for Tea Today: cups, burger boxes, snack bags, wrapping paper and a delivery box. Every piece is built from the identity's orange and flame-drop pattern, so an order is recognisable from across the room.",
    challenge:
      "For a café that sells over the counter and through delivery as much as at the table, packaging is the part of the brand most customers actually hold. It travels to offices, cars and homes, and ends up in photos.\n\nThe brief was a packaging family that feels unmistakably Tea Today, prints economically in volume, and stays consistent across very different formats, from a paper cup to a clamshell box.",
    approach: [
      { title: "Orange as the container", body: "Solid brand orange on cups and boxes, so the packaging reads as Tea Today even when the logo is turned away." },
      { title: "Pattern for the in-between", body: "The flame-drop and wave pattern covers wraps, bags and box sides, turning plain paper into branded surface." },
      { title: "Logo in a roundel", body: "A circular logo lockup sized for lids, stickers and box tops, with a QR code planned into the box artwork." },
      { title: "One family, many formats", body: "Shared placement and colour rules across cups, clamshells, snack bags and the delivery box, so new items slot straight in." },
    ],
    outcome:
      "A takeaway packaging family that extends the Tea Today identity to every order leaving the counter, from cups, burger boxes and snack bags to wrapping paper and the delivery box.",
    accent: "#f47b20",
  },

  /* ——— Moto Craze — website ——— */
  {
    slug: "moto-craze-website",
    title: "Moto Craze Website",
    client: "Moto Craze",
    tagline: "A dark, cinematic site that puts the bike centre stage.",
    category: "websites",
    categories: ["websites", "ui-ux"],
    deliverables: ["UX & UI design", "Responsive website", "Brand showcase", "Services & contact pages"],
    services: ["web-development", "ui-ux-design"],
    industry: "automotive",
    market: "kerala",
    location: "Kerala",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "motoWeb" },
    // the logo and facade frames are the identity's (moto-craze-brand-identity), not the website's
    gallery: [],
    summary:
      "A website for Moto Craze that feels like a night ride: a dark stage, a single hero bike and the brand's racing yellow cutting through. The home page also shows off the manufacturers Moto Craze works with.",
    challenge:
      "Riders compare bikes on screens long before they visit a showroom. Moto Craze needed a site with the same attitude as its new identity, one that presented it as a destination for enthusiasts rather than another listings page.\n\nIt had to look as good on a tablet or phone as on a desktop, and make the move from browsing to getting in touch effortless.",
    approach: [
      { title: "A hero like a poster", body: "Oversized 'Ride for your passion' type set behind a single bike, with a yellow light streak pulling the eye through the frame." },
      { title: "Dark by default", body: "A near-black canvas that lets the chrome, the yellow accents and the photography do the work." },
      { title: "Brands up front", body: "A strip of the motorcycle manufacturers' logos directly under the hero, so visitors see the range before they scroll." },
      { title: "Simple navigation", body: "A minimal header with the winged logo, services and contact, keeping an enquiry one click away." },
    ],
    outcome:
      "A responsive, brand-matched website with a cinematic hero, a brand showcase and a clear enquiry path, giving the Moto Craze identity its online home.",
    stackUnverified: ["Figma", "Next.js", "Tailwind CSS"], // verify → move to `stack`
    accent: "#f7d117",
  },

  /* ——— Skymark Education — reels ——— */
  {
    slug: "skymark-reels",
    title: "Skymark Reels",
    client: "Skymark Education",
    tagline: "Short-form study-abroad stories and an event film.",
    category: "video",
    categories: ["video", "social"],
    deliverables: ["Presenter-led reels", "Destination explainers", "On-screen titles & edit", "Event film"],
    services: ["video-production", "social-media-marketing"],
    industry: "education",
    market: "kerala",
    location: "Kerala",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    story: "skymark-education",
    cover: { type: "media", key: "reelEvent" },
    // reelPortrait carries the Skymark logo (conclave promo), so it lives here
    gallery: [
      { type: "media", key: "reelSkymarkAustria" },
      { type: "media", key: "reelSkymarkIreland" },
      { type: "media", key: "reelSkymarkScience" },
      { type: "media", key: "reelSkymarkEdit" },
      { type: "media", key: "reelPortrait" },
    ],
    summary:
      "A run of vertical reels for Skymark Education that mixes destination explainers, subject-led pieces and presenter-led stories, plus a film from a Skymark education event. Each one aims to make studying abroad feel achievable, one short video at a time.",
    challenge:
      "Students research study-abroad options on Instagram and YouTube long before they contact a consultancy. Skymark needed a steady stream of short, credible video that answers real questions in a voice students trust: where to go, what it costs and which subjects to pick.\n\nThe content also had to capture Skymark's events, turning a room full of students and university representatives into something the wider audience could see.",
    approach: [
      { title: "Real people, real settings", body: "Presenter-led reels in natural, everyday locations, with a friendly peer-to-peer tone rather than an advert's." },
      { title: "Hooks in the first frame", body: "Bold on-screen titles such as 'Free education in Austria' and 'Physics, Chemistry, Maths' tell viewers what they'll learn before they can scroll away." },
      { title: "Show the craft", body: "A before-and-after reel that reveals the editing behind the content and works as a story in its own right." },
      { title: "Events on film", body: "A landscape film from Skymark's education event, capturing the students, the stage and the atmosphere in the room." },
    ],
    outcome:
      "A library of branded vertical reels and an event film, all carrying Skymark's logo and tone, ready for Instagram, YouTube Shorts and the website.",
    accent: "#2f6fdb",
  },

  /* ——— Social media management ——— */

  /* ——— Tejori: Instagram profile designs (founder, 7 Oct 2026) ——— */
  // Scope as the founder reported it on 7 Oct 2026: "these designs are done for tejori.in on instagram
  // profile. done by us". Nothing more is claimed (strategy, captions, ads, photography, results): a case
  // study waits for that scope (FOUNDER-CHECKLIST, "Waiting on the founder"). Facts come from the nine posts
  // and tejori.in, read 7 Oct 2026: one page, "Tejori" and "Beauty Redefined", © 2025, no products or city.
  // The percentages on two posts (92%, 90%, 85%) are Tejori's own claims, never restated in our copy
  // (media.ts). Consent register §3 and §4. Its account, @tejori.in (verified), showed six of the nine
  // (01 to 06; 03, 02 and 01 pinned) in phone screenshots of its profile taken at 17:13 on 7 Oct 2026
  // (git-ignored source-media/tejori-instagram: they show other accounts' names); 07, 08 and 09 were not
  // on its grid, so no copy says all nine ran. The cover is that profile, from the founder's clean screenshot
  // of it (header and grid, no other account named), on our phone mockup with the stat post's figures
  // blurred (founder, 8 Oct 2026: media.ts tejoriProfile).
  {
    slug: "tejori-social",
    title: "Tejori",
    client: "Tejori",
    tagline: "Instagram designs and reels for an anti-dandruff shampoo and a hair oil.",
    category: "social",
    categories: ["social"],
    deliverables: ["Instagram profile designs", "Instagram reels", "Scalp-care and product posts", "Stat and icon posts", "Product and photo composites"],
    services: ["social-media-marketing"],
    // a hair-care brand (its posts show it), so beauty is its industry, not a closest-fit guess
    industry: "beauty-wellness",
    market: "india",
    location: "India", // location: verify (tejori.in names no city; its .in domain and en-IN pages are India's)
    year: 2026, // year: verify (the posts carry no date; tejori.in's © 2025 dates its site, not these designs)
    added: "2026-10-07",
    template: "showcase",
    real: true,
    // its profile on our phone mockup (media.ts tejoriProfile: the stat post's figures blurred), whole in any tile
    cover: { type: "media", key: "tejoriProfile" },
    // the nine posts in light and dark turns, so the gallery's three rows of three alternate like a profile
    // grid; the stat posts here show unblurred, captioned as Tejori's claims
    gallery: [
      { type: "media", key: "tejoriGoodbye" },
      { type: "media", key: "tejoriScalpStandard" },
      { type: "media", key: "tejoriHidingScalp" },
      { type: "media", key: "tejoriHairline" },
      { type: "media", key: "tejoriFlakeStat" },
      { type: "media", key: "tejoriFace" },
      { type: "media", key: "tejoriSearchSolution" },
      { type: "media", key: "tejoriOilStats" },
      { type: "media", key: "tejoriGuys" },
    ],
    summary:
      "Tejori is a hair-care brand with a Neelayamari anti-dandruff shampoo and a Neelayamari hair oil. We designed posts for its Instagram profile, from close-ups of the scalp to a search box that asks how to control dandruff and hair fall, and made its reels.",
    challenge:
      "Anti-dandruff shampoos and hair oils fill the feed, and most of them promise the same things. A post has to name the problem and put the brand's bottle beside it before the thumb moves on.\n\nTejori's posts speak to men and women about two products, and every one of them has to sit beside the others on a single profile grid.",
    approach: [
      { title: "The problem, in plain words", body: "Posts name what people notice and search for: flakes, itching, breakage and sebum. One sets a Google search box, 'how to control dandruff and hair fall', under 'the search:' and the two bottles under 'the solution:'." },
      { title: "Two looks, one grid", body: "Light posts on white, some over a faint grid, and dark posts built on close-ups of hair and skin. Every post carries the Tejori name and tejori.in, so the profile reads as one brand." },
      { title: "The bottles in the frame", body: "One or both bottles appear in seven of the nine posts: side by side, on a teal plinth, or in hand, pumped into a palm, poured onto lathered hair or held against long hair." },
      { title: "Icons and figures", body: "Line icons stand for the benefits and the problems. Two posts set figures in large type; they are Tejori's own asterisked claims, not results we measured." },
    ],
    outcome:
      "The nine posts shown here, designed for Tejori's Instagram profile: a light look and a dark one meant to sit together on its grid, with one or both bottles in most frames. The scope, Instagram profile designs and reels, is as our team reports it; the reels play on Tejori's own profile.",
    accent: "#284445",
  },

  /* ——— Drillshore Academy: reels and Meta ads (case study, 8 Oct 2026) ——— */
  // The proof lives on /case-studies/drillshore-academy, so this entry has no /work page (one intent, one URL, as
  // Bosq): its cards link to the case study and it shows in the Video, Performance and Social filters. The cover
  // is Drillshore's own Instagram in a phone (media.ts drillshoreIgReels), kept out of every slider. Kochi is its
  // own published city; locationVerified stays unset until the founder confirms it (DS-10), so it doesn't count
  // toward the Kochi page yet. The year is dated by the files: reels from 24 Dec 2025, campaigns from March 2026
  {
    slug: "drillshore-academy-reels",
    title: "Drillshore Academy",
    client: "Drillshore Academy",
    tagline: "Malayalam reels and Meta ads for an oil and gas training institute in Kochi.",
    category: "video",
    categories: ["video", "performance", "social"],
    deliverables: ["Presenter-led reels", "Scripts, shoots and edits", "Meta lead and messaging campaigns", "Placement-drive campaigns", "Creatives"],
    services: ["video-production", "performance-marketing", "social-media-marketing"],
    industry: "education",
    market: "kerala",
    location: "Kochi, Kerala",
    year: 2026,
    added: "2026-10-08",
    yearVerified: true,
    template: "showcase",
    real: true,
    caseStudy: "drillshore-academy",
    cover: { type: "media", key: "drillshoreIgReels" },
    gallery: [],
    summary:
      "Drillshore Academy trains young people in Kochi for oil and gas careers, from rig and offshore work to fire and safety, and runs its own placement drives. We make its Malayalam reels and run its Meta ads, with the strategy, sales coordination and audits around them, as our team reports it.",
    challenge:
      "Drillshore sells a career, not a certificate. A student who joins wants a job on a rig or a site at the end of it, and a parent wants to believe that before paying the fee.\n\nMuch of that decision is made on Instagram, in Malayalam, before anyone calls the academy.",
    approach: [
      { title: "The hook in the first second", body: "Most reels put their hook on screen in big type within about a second, then a presenter talks it through straight to camera, with captions in Malayalam and the English words the industry uses." },
      { title: "Meta ads for the courses", body: "Lead-form and chat campaigns for the rig, offshore and fire and safety courses, for students who have just finished Plus Two or a degree, in Kerala first." },
      { title: "Drillshore's own placement drives", body: "Separate campaigns fill the drives its recruitment side runs, for roles from rig jobs and safety officers to drivers and office staff." },
    ],
    outcome:
      "Course enquiries and placement-drive applications through Meta's lead forms, counted apart and dated by Meta's own counts, with the reels behind them: the case study tells the whole story.",
    accent: "#f05a1e",
  },

  {
    slug: "big-deals-social",
    title: "Big Deals",
    client: "Big Deals",
    // "RERA-registered", "No 1" and the branch count are Big Deals' own claims: never in our voice (docs/research/bigdeals.md)
    tagline: "Bilingual property content for a Calicut realtor.",
    category: "social",
    categories: ["social"],
    deliverables: ["Content strategy", "Listing post templates", "Malayalam & English copy", "Team & culture posts", "Event promotion"],
    services: ["social-media-marketing"],
    industry: "real-estate",
    market: "kerala",
    location: "Calicut, Kerala",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    // the videos and ads for Big Deals are told in the case study; this page keeps the feed
    story: "big-deals-realtors",
    cover: { type: "media", key: "socialBigDeals" },
    gallery: [],
    summary:
      "Big Deals is a property consultancy in Calicut that, in its own words, has branches across Kerala and one in Dubai. We ran a feed that mixed listing posts, Malayalam hooks and the people behind the firm.",
    challenge:
      "Property buyers scroll past dozens of listings a day, and most realtor feeds look the same: a photo, a price and a phone number. Big Deals needed a feed that made listings easy to scan, felt local, and built trust in the team as well as the properties.\n\nWith buyers in Kerala and in the Gulf, the content had to work in both Malayalam and English.",
    approach: [
      { title: "A listing template that scans", body: "Blue-and-white cards with the property, key details and a bold price tag, so every listing reads in a second." },
      { title: "Speak the buyer's language", body: "Malayalam hooks and questions in bold speech-bubble type, alongside English posts for NRI and Gulf audiences." },
      { title: "Faces of the firm", body: "Team introductions, birthdays and agent spotlights that put people in front of the properties." },
      { title: "Moments that matter", body: "Promotion for events such as a Dubai property show in Kannur, posted alongside the listings." },
    ],
    outcome:
      "An active, recognisable Instagram presence with a consistent blue brand frame, bilingual copy and a steady mix of listings, people and events.",
    accent: "#1f5bd1",
  },
  {
    slug: "evergreen-social",
    title: "Evergreen Social",
    client: "Evergreen",
    tagline: "Scroll-stopping furniture posts built on surreal, cosy scenes.",
    category: "social",
    categories: ["social"],
    deliverables: ["Campaign concepts", "Post design", "Copywriting", "Profile management"],
    services: ["social-media-marketing"],
    industry: "construction-interiors",
    market: "kerala",
    location: "Kerala",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "evergreenFeed" },
    gallery: [{ type: "media", key: "evergreenProfile" }],
    summary:
      "Social content for Evergreen's furniture range, from sofas to classroom and office chairs. Each post pairs a short, playful line with an imagined scene, like a sofa on the seabed or a dining set beneath the northern lights.",
    challenge:
      "Furniture is a considered purchase, and product shots alone rarely stop the scroll. Evergreen needed a feed that kept the brand in mind between purchases and showed the full breadth of its range.\n\nThe content had to speak to homes and workplaces alike without losing a consistent look across very different products.",
    approach: [
      { title: "Big idea, few words", body: "Short, typographic lines carry each post: 'Get cosy at home', 'Soft.', 'Sit smart, study hard'." },
      { title: "Imagined scenes", body: "Products placed in surreal, cinematic settings: a sofa under water, a dining table beneath the aurora, a couch among sand dunes." },
      { title: "Home and work", body: "Mirrored campaign lines, 'Get cosy at home' and 'Get cosy at work', that speak to residential and office buyers in one voice." },
      { title: "A consistent brand frame", body: "The 'eg' logo in the same corner of every post, plus topical moments like Labour Day that feature the people behind the product." },
    ],
    outcome:
      "An Instagram presence with a recognisable voice and visual style, covering sofas, dining, study and office seating under one consistent brand frame.",
    accent: "#3bb54a",
  },
  {
    slug: "blaze-electromechanical-social",
    title: "Blaze Electromechanical",
    client: "Blaze Electromechanical Company",
    tagline: "A clean social launch for an MEP and HVAC contractor in Doha.",
    category: "social",
    categories: ["social"],
    deliverables: ["Social launch", "Service post series", "Brand templates", "Copywriting"],
    services: ["social-media-marketing"],
    industry: "construction-interiors",
    market: "qatar",
    location: "Doha, Qatar",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "socialBlazeemco" },
    gallery: [{ type: "media", key: "socialDark" }],
    summary:
      "Blaze Electromechanical Company provides HVAC, MEP, fire-fighting and IT cabling services in Doha. We built its Instagram from the first post, with a navy-and-maroon system that explains each service clearly.",
    challenge:
      "Technical contractors often have strong capabilities but little to show online. Blaze was starting its social presence from scratch and needed to look established to facility managers, contractors and property owners from day one.\n\nIts range, from HVAC maintenance to fire alarms to marine AC for yachts, had to be explained simply, without drowning followers in jargon.",
    approach: [
      { title: "One service per post", body: "Each post focuses on a single offer under one clear headline, whether that's HVAC installation, fire-fighting equipment, IT cable termination or marine AC care." },
      { title: "Structured templates", body: "Navy, maroon and white layouts with the logo and the 'Believe in comfort' line locked into consistent positions." },
      { title: "People behind the service", body: "Technician and team imagery that puts real hands and faces behind the technical work." },
      { title: "Why-us posts", body: "Simple checklists that answer a buyer's questions directly: experienced technicians, quality materials, reliable service." },
    ],
    outcome:
      "A launch-ready Instagram grid and a reusable template system that presents Blaze as an organised, credible electromechanical partner in Qatar.",
    accent: "#b3202f",
  },
  {
    slug: "tailor-on-wheels-social",
    title: "Tailor on Wheels",
    client: "Tailor on Wheels",
    tagline: "Bright yellow social for a tailoring service that comes to you.",
    category: "social",
    categories: ["social"],
    deliverables: ["Campaign concept", "Post design", "Offer creatives", "Testimonial posts", "Copywriting"],
    services: ["social-media-marketing"],
    industry: "fashion-textiles",
    market: "uae",
    location: "UAE",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "socialTailor" },
    gallery: [],
    summary:
      "Tailor on Wheels is a mobile tailoring service in the UAE that stitches, alters and fits at the customer's doorstep. We designed a bold yellow-and-navy social campaign with the branded van as its hero.",
    challenge:
      "Doorstep tailoring is a new idea for many customers, so the content had to explain how it works as much as sell it. It needed to feel convenient and trustworthy, and reach very different occasions: weddings, office wear, school uniforms and everyday alterations.\n\nThe feed also had to stand out among fashion and tailoring accounts that mostly post fabric close-ups.",
    approach: [
      { title: "The van is the hero", body: "The branded van appears across the grid, turning 'we come to you' into a picture instead of a claim." },
      { title: "A colour you can't miss", body: "The van's own colours, saturated yellow with navy and white, give every post the same recognisable frame." },
      { title: "An occasion for everyone", body: "Posts for wedding alterations, school uniforms, office wear and traditional dress, each with its own clear hook." },
      { title: "Offers and proof", body: "Price-led creatives and customer-quote cards that answer 'how much?' and 'is it any good?' right in the feed." },
    ],
    outcome:
      "A cohesive social campaign of offer posts, service explainers and testimonial cards that makes the Tailor on Wheels idea easy to grasp at a glance.",
    accent: "#f2c811",
  },
  {
    slug: "defzen-projects-social",
    title: "Defzen Projects",
    client: "Defzen Projects",
    tagline: "Warm, textural social content for an interiors and build firm.",
    category: "social",
    categories: ["social"],
    deliverables: ["Content strategy", "Post design", "Project showcases", "Client stories", "Copywriting"],
    services: ["social-media-marketing"],
    industry: "construction-interiors",
    market: "kerala",
    location: "Kochi, Kerala",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "socialDefzen" },
    gallery: [],
    summary:
      "Defzen Projects is a Kochi firm of architects, interior designers, contractors and consultants offering all-in-one building solutions. We built a moody, material-rich Instagram feed that shows its craft up close.",
    challenge:
      "Interior clients want proof of taste and proof of delivery, yet most firms only post finished rooms. Defzen needed a feed that conveyed quality, answered the budget question, and made the team feel approachable.\n\nWith architecture, interiors and contracting under one roof, the content had to show the full scope without becoming scattered.",
    approach: [
      { title: "Texture up close", body: "Close-ups of wood, cane and brass details that make craftsmanship visible even at thumbnail size." },
      { title: "A dark, calm palette", body: "Charcoal and warm wood tones that feel premium and unify posts from very different projects." },
      { title: "Address the budget", body: "Direct hooks like 'Style, comfort, affordability' and 'Tight on a budget?' that meet a common hesitation head-on." },
      { title: "Clients in the frame", body: "Client-family stories and project moments that show the people Defzen builds for." },
    ],
    outcome:
      "A cohesive, premium Instagram feed that presents Defzen's interiors and building work as one considered brand.",
    accent: "#b08a5a",
  },
  {
    slug: "kuruva-island-resort-social",
    title: "Kuruva Island Resort",
    client: "Kuruva Island Resort & Spa",
    tagline: "Cinematic, nature-first social for a forest resort and spa.",
    category: "social",
    categories: ["social"],
    deliverables: ["Content calendar", "Post design", "Offer creatives", "Copywriting", "Seasonal campaigns"],
    services: ["social-media-marketing"],
    industry: "hotels-tourism",
    market: "kerala",
    location: "Wayanad, Kerala", // location: verify
    year: 2023, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "socialKuruva" },
    gallery: [],
    summary:
      "Kuruva Island Resort & Spa invites guests to let nature and luxury revitalise the soul. We gave its Instagram a cinematic forest-and-gold look built around couples, families, pets and the landscape itself.",
    challenge:
      "Resorts sell a feeling, and travellers compare dozens of similar stays on Instagram before they book. Kuruva needed a feed that captured its nature-and-luxury promise, spoke to different kinds of guests, and kept offers visible without looking like a discount board.\n\nOn a long-running account, the new content also had to feel fresh while staying consistent.",
    approach: [
      { title: "Cinematic mood", body: "Deep greens, soft mist and warm lamplight, with elegant gold serif lettering over the photography." },
      { title: "A post for every guest", body: "Series for couples ('Nature & Love'), adventure seekers ('Wild Curves') and pet owners ('Paws'), alongside family moments." },
      { title: "Offers with restraint", body: "Discount creatives in the same premium style, so a percentage-off post still feels like the resort." },
      { title: "A seasonal rhythm", body: "Pool days, forest drives and getaway posts timed to when guests plan their trips." },
    ],
    outcome:
      "A consistent, cinematic Instagram presence that tells Kuruva's nature-and-luxury story across couples, families, adventure and offers.",
    accent: "#bfa062",
  },
  {
    slug: "willmount-social",
    title: "Willmount",
    client: "Willmount",
    tagline: "Story-led travel social for experiential stays in the hills.",
    category: "social",
    categories: ["social"],
    deliverables: ["Content strategy", "Post design", "Destination stories", "Seasonal offers", "Copywriting"],
    services: ["social-media-marketing"],
    industry: "hotels-tourism",
    market: "kerala",
    location: "Kerala",
    year: 2023, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    // the Instagram growth story (checked follower counts) is the case study; this page keeps the designed posts
    story: "willmount",
    cover: { type: "media", key: "socialWillmount" },
    gallery: [],
    summary:
      "Willmount offers experiential stays and activities under the promise 'You belong here!'. We shaped its Instagram around people, places and the feeling of travel, told through destination stories, seasonal offers and guest moments.",
    challenge:
      "Experiential travel is bought on emotion, and a feed of room photos doesn't sell it. Willmount needed content that made people want to be there for the view, the walk and the company, while keeping bookings and offers in sight.\n\nIt also had to hold an engaged audience's attention with a regular rhythm of fresh posts.",
    approach: [
      { title: "Places with a name", body: "Destination posts like 'Chasing the sunset in Anjuruli' and Vagamon getaways that made each place feel specific." },
      { title: "People in the frame", body: "Travellers, families and cyclists in the landscape, so viewers could picture themselves there." },
      { title: "Questions that sparked replies", body: "Prompts like 'How did travelling change your life?' that invited comments and shares." },
      { title: "Seasonal campaigns", body: "'Winter is here' and summer offers in a consistent forest-green template." },
    ],
    outcome:
      "A warm, story-led Instagram presence mixing destinations, people and seasonal offers under one consistent Willmount look.",
    accent: "#3f8f5f",
  },
  {
    slug: "shine-on-cleaning-social",
    title: "Shine On Cleaning",
    client: "Shine On Cleaning",
    tagline: "Fresh blue-and-lime social for a Kochi cleaning service.",
    category: "social",
    categories: ["social"],
    deliverables: ["Social launch", "Post design", "Service post series", "Malayalam & English copy"],
    services: ["social-media-marketing"],
    industry: "construction-interiors", // home services — closest fit, verify
    industryUnconfirmed: true, // a cleaning service is not construction proof (PENDING #23)
    market: "kerala",
    location: "Kochi, Kerala",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "socialShine" },
    gallery: [],
    summary:
      "Shine On provides cleaning and laundry services in Kochi. We launched its Instagram with a crisp electric-blue and lime look and a series that explains each service, from kitchens and bathrooms to dining areas and even cars.",
    challenge:
      "Customers invite a cleaning company into their home, so trust comes before price. Shine On was new to social and needed to look professional, friendly and reliable from its very first posts.\n\nIt also had to explain a broad service list (deep cleaning, laundry and vehicle cleaning) without cluttering the feed.",
    approach: [
      { title: "A clean colour story", body: "Electric blue and lime green for a fresh feel, with plenty of white space." },
      { title: "Friendly, uniformed faces", body: "Cleaners in branded uniforms in every scene, so customers know who will be at the door." },
      { title: "One service, one post", body: "Each service gets its own moment: 'Spotless Kitchens', 'Bathrooms Transformed', 'Dine-in Perfection' and 'Shine On Wheels'." },
      { title: "The local language", body: "Malayalam posts alongside English to speak directly to Kochi households." },
    ],
    outcome:
      "A launch-ready Instagram grid with a clear visual identity and a service-by-service content series for Shine On.",
    accent: "#1e90ff",
  },

  /* ——— Reels collection (various clients) ——— */
  {
    slug: "brand-reels-collection",
    title: "Brand Reels",
    client: "Various (mixed clients)", // the "(" makes /work titles use "Brand Reels" (project-meta displayName)
    tagline: "Fashion, story, travel and festival films made for the feed.",
    category: "video",
    categories: ["video", "social"],
    deliverables: ["Concept development", "Production", "Edit & colour grade", "Vertical & landscape formats"],
    // reels made for brands' social feeds: it carried the Social chip without the service (D4, 8 Oct 2026)
    services: ["video-production", "social-media-marketing"],
    industry: "retail-ecommerce", // mixed clients — closest fit, verify
    industryUnconfirmed: true, // mixed clients are not retail proof (PENDING #23)
    market: "kerala",
    location: "Kerala",
    year: 2024, // year: verify
    added: "2025-01-28",
    template: "showcase",
    real: true,
    cover: { type: "media", key: "reelFestival" },
    gallery: [
      { type: "media", key: "reelStreet" },
      { type: "media", key: "reelVillage" },
      { type: "media", key: "reelHills" },
      // the "moody product teaser" once here is Bosq's grey chair film (a 3D render): see bosq-3d-chair-films
      // reelFamily (once "a father and daughter") is a Willmount reel that shows a baby's face: off every page
      // until an edit blurs the child and the founder confirms we made it (media.ts, 30 Sep content audit)
    ],
    summary:
      "A showreel of short films made for different brands: a streetwear portrait, a village story, misty tea hills and chenda drummers at a celebration. Together they show the range of looks our video team produces for social.",
    challenge:
      "Every brand wants video now, but a reel only works if it feels native to the feed and true to the brand. Clients came to us needing everything from warm human stories to cinematic travel moments and festival films.\n\nThe brief across these projects was the same: short, vertical-first films with a strong opening frame, a clear mood and an edit that holds attention to the end.",
    approach: [
      { title: "Story before spec", body: "Each film starts from a single human moment, such as a man at home or a walk through the hills." },
      { title: "Light as the look", body: "Natural light and mist for travel pieces, warm tones for stories at home and portraits." },
      { title: "Kerala as the set", body: "Village homes, tea-covered hills and chenda drummers give the work a strong sense of place." },
      { title: "Cut for the platform", body: "Vertical 9:16 edits for Reels and Shorts, with landscape versions for events and YouTube." },
    ],
    outcome:
      "A collection of vertical and landscape films spanning fashion, story, travel and culture, which gives a snapshot of the range Marketlube's video team produces.",
    accent: "#d98e4a",
  },

  /* ——— The Healthy Sugar Company: its first store, on Shopify (founder, 7 Oct 2026); inputs on its WooCommerce store, which is not our build ——— */
  // Founder, 7 Oct 2026: "we only made the shopify version, but guided inputs for woocomemrce version too".
  // First round, same day: Marketlube handled "production, site development, creatives, packaging design,
  // everything literally for that brand initially" (founder-reported; docs/research/consultant-founder-answers-2026-10-07.md).
  // No screenshot or archive of the Shopify store exists (Wayback, archive.today and Common Crawl hold none),
  // so the pictures are its WooCommerce store, captioned as that store (clientSitePictures, media.ts alts).
  {
    slug: "healthy-sugar-company-ecommerce",
    title: "The Healthy Sugar Company",
    client: "The Healthy Sugar Company",
    tagline: "We built its first store, on Shopify, and gave inputs on its WooCommerce store.",
    category: "ecommerce",
    categories: ["ecommerce", "websites"],
    // founder-reported scope; never the WooCommerce store or its features (checkout, FAQ, comparison table, WhatsApp chat)
    deliverables: ["First online store, on Shopify", "Creatives", "Packaging design", "Inputs on its WooCommerce store"],
    // packaging-design stays off: no packaging picture of ours is on file, so the project would show a store under packaging
    services: ["ecommerce-development"],
    industry: "fmcg-food-brands",
    market: "kerala",
    location: "Ernakulam, Kerala",
    // year: verify. Not shown on the live site (no yearVerified): our Shopify store is not dated on file. The domain
    // dates from 25 Jul 2025 (RDAP), carried single-name certificates of the kind Shopify issues on 12 Jul 2026 and
    // moved to the WooCommerce store's host on 12 Aug 2026. The 2026 once shown here was the WooCommerce store's
    // date, not our work's.
    year: 2026,
    added: "2026-09-28",
    template: "showcase",
    real: true,
    ownStake: true, // Althameem Ali is a small partner (24b-3, D53d)
    cover: { type: "media", key: "hscHome" },
    gallery: [
      { type: "media", key: "hscProduct" },
      { type: "media", key: "hscHomeMobile" },
      { type: "media", key: "hscCollection" },
      { type: "media", key: "hscProductMobile" },
      { type: "media", key: "hscHomeLong" },
    ],
    // its cards and its hero are a flat block in its accent (NameBlock); the screens show only in its page's gallery
    clientSitePictures: {
      heading: "Its WooCommerce store",
      caption:
        "Frames from The Healthy Sugar Company's WooCommerce store, which we gave inputs on but did not build. Our build was the brand's first store, on Shopify.",
      label: "First store, on Shopify",
    },
    summary:
      "The Healthy Sugar Company makes a stevia-based, zero-calorie sugar replacer in Kerala for everyday Indian cooking. As our team reports, we built its first online store, on Shopify, and made the creatives and packaging design it started with. We also gave inputs on its WooCommerce store, which we did not build.",
    challenge:
      "Switching from sugar is a trust purchase. Shoppers, including people managing diabetes, want to know it's safe, how much to use and whether it still tastes right in chai before they pay.\n\nThe brand needed its first online store, and the creatives and packaging to go with it.",
    approach: [
      { title: "A first store, on Shopify", body: "We built the brand's first online store, on Shopify." },
      { title: "Creatives and packaging", body: "We made the creatives and the packaging design the brand started with." },
      { title: "Inputs on its WooCommerce store", body: "We gave inputs on its WooCommerce store, which we did not build. The pictures on this page show that store." },
    ],
    // "the creatives … it started with", never "launch" anywhere in this entry (consultant check, 8 Oct 2026): the 30 days
    // below are never told as a launch
    // (spec §1 rule 7); the founder's word was "initially"
    outcome:
      "The Healthy Sugar Company's first online store, built by Marketlube on Shopify, the creatives and packaging design it started with, and our inputs on its WooCommerce store.",
    // consultant release (spec §7.1; CONSENT-REGISTER §1, the founder, 7 Oct 2026: "HSC is okay with publishing"):
    // the two figures as two things in the same 30 days, never divided, and the partner disclosure beside them
    // (seo-lint hsc-disclosure, hsc-wording). Never in the tagline, the summary or a card
    outcomeNotes: [
      "As our team reports, The Healthy Sugar Company sold 1,000+ units of its 100 g Healthy Sugar powder in 30 days on its first store, the one we built on Shopify, while spending about ₹3,000 a day on ads. We don't divide one by the other: both figures are approximate, and we can't say how many of the units came from the ads.",
      "Althameem Ali, Marketlube's co-founder, is a small partner in The Healthy Sugar Company.",
    ],
    // push 24b (SpiderWorks plan 24b-6): the same disclosure under every card of this project (ProjectTile, the
    // industry page's work list, the Next project panel) and under the service page's "More … work" links; the
    // seo-lint hsc-disclosure check fails any indexable page that names HSC in <main> without it
    disclosure: "Althameem Ali, Marketlube's co-founder, is a small partner in The Healthy Sugar Company.",
    stack: ["Shopify"], // founder, 7 Oct 2026: "it was originally done in shopify"; the WooCommerce store's stack is not ours
    accent: "#de3844",
    // 7 Oct 2026: corrected (our part is the first store, on Shopify, not the WooCommerce store); the consultant
    // release's day (R, 9 Oct 2026): its 30 days and the partner disclosure (outcomeNotes). If R moves, move this
    updated: "2026-10-09",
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
    added: "2026-09-28",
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
    stack: ["Shopify", "Customised Shopify theme", "Custom Liquid sections", "WhatsApp ordering", "Klaviyo", "Judge.me"],
    // url: "https://furnixr.com",
    // platform: "Shopify",
    accent: "#d4af37",
  },

  /* ——— SEO results (B7): no /work page; cards open the case study ——— */

  /* ——— Clarix Education — SEO (facts: /case-studies/clarix, checked 28 Sep 2026) ——— */
  {
    slug: "clarix-education-seo",
    title: "Clarix Education",
    client: "Clarix Education",
    tagline: "Course-and-city college guides that rank for Kerala students' searches.",
    category: "seo",
    categories: ["seo"],
    deliverables: ["Course × city keyword research", "Guide template with unique titles", "Article & EducationalOrganization schema", "Internal linking", "Edge-cached pages"],
    services: ["seo"],
    industry: "education",
    market: "kerala",
    location: "Kochi and Calicut, Kerala", // from the case study's client facts; locationVerified stays unset until the founder confirms
    year: 2026, // first guides April 2026
    added: "2026-09-28",
    yearVerified: true, // the guides are dated on clarixeducation.com (case study: "First guides April 2026")
    template: "showcase",
    real: true,
    caseStudy: "clarix",
    cover: { type: "media", key: "clarixSeoGuide" },
    gallery: [],
    summary:
      "Clarix Education helps Class 12 students and their parents choose a college and a course. We mapped its course-by-city content and ran the SEO; in our own check on 28 Sep 2026, Clarix guides ranked in the top ten for ten course-and-city searches.",
    challenge:
      "Students and parents search course by course and city by city, and the pages that answer those questions compete with directories and colleges' own sites.",
    approach: [
      { title: "Course × city research", body: "Guides planned around the searches families type, such as the best BCA colleges in a given city." },
      { title: "One clear page pattern", body: "Each guide has a unique title and description and a self-referencing canonical." },
      { title: "Structured data", body: "Article schema on guides, EducationalOrganization on college profiles, breadcrumbs across the site." },
    ],
    outcome:
      "Top-ten positions for ten course-and-city searches in our own check on 28 Sep 2026 (a US-based web index, not Google India), including #1 for \"best BCA colleges in Trivandrum\". On Google, searched from Kerala on 2 Oct 2026, a Clarix guide was #2 for \"best bca colleges in kerala\". The method, every checked query and the Google screenshots are in the case study.",
    accent: "#c6f432",
  },

  /* ——— Xale CRM — SEO & AI search (facts: /case-studies/xale, checked 28 Sep 2026) ———
     Xale platform release (12 Oct 2026, docs/research/xale-platform-2026-10-12/links.md "Work"): two approach steps
     link xale.in, each once: its page for study abroad teams (the page on Google's first page in the outcome below,
     as the case study's ranking row records) and its home page. Both addresses are in xale-urls.txt */
  {
    slug: "xale-crm-seo",
    title: "Xale CRM",
    client: "Xale Private Limited", // its product, built by the team behind Marketlube; co-founded by Marketlube's two co-founders with Arjun CV
    tagline: "A study abroad CRM built to be found in search and quoted in AI answers.",
    category: "seo",
    categories: ["seo"],
    deliverables: ["Buyer-intent pages", "Location pages", "llms.txt & quotable fact sheet", "AI-crawler access in robots.txt"],
    services: ["seo"],
    industry: "education",
    market: "kerala",
    location: "Kozhikode, Kerala", // Xale Private Limited's base (case study)
    year: 2026, // pages checked September 2026
    added: "2026-09-28",
    template: "showcase",
    real: true,
    ownStake: true, // our own venture (24b-3, D53d)
    caseStudy: "xale",
    cover: { type: "media", key: "xaleSeoPage" },
    gallery: [],
    summary:
      "Xale CRM runs a study abroad consultancy's student journey in one pipeline. We do its SEO and AI-search work: pages for the exact searches study abroad teams type, plus the groundwork that lets AI assistants read and quote it.",
    challenge:
      "Study abroad teams compare CRMs on Google and, increasingly, by asking ChatGPT. A new product has to be findable in both.",
    approach: [
      {
        title: "Pages for buyer searches",
        body: "Answers to the specific questions study abroad teams search for, such as Xale's comparison of study abroad CRMs, and location pages.",
        link: { text: "Xale's comparison of study abroad CRMs", href: "https://www.xale.in/best-study-abroad-crm" },
      },
      { title: "Written to be quoted", body: "llms.txt and llms-full.txt summaries, a fact sheet and a comparison page that states its method." },
      {
        title: "Open to AI crawlers",
        body: "On xale.in, robots.txt welcomes AI crawlers by name, from GPTBot to ClaudeBot and PerplexityBot.",
        link: { text: "xale.in", href: "https://www.xale.in" },
      },
    ],
    outcome:
      "In our own check on 28 Sep 2026 (a US-based web index, not Google India), xale.in ranked #2 for \"study abroad crm software hyderabad\". On Google, searched from Kerala on 2 Oct 2026, it was on the first page for \"best study abroad industry crm\". Every ranking, checked, seen on Google or reported, is in the case study with its engine and date.",
    accent: "#3cd282",
  },
];
