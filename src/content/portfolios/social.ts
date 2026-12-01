/**
 * The social media portfolio (/social-media-portfolio): Instagram work the site already tells, with the real
 * pictures it holds: the Willmount and TasHeel case studies' own captures, the posts the founder sent for Tejori,
 * Skymark's reel frames, Drillshore's reel cuts and the surviving portfolio mockups of four feeds.
 *
 * Sources: CS = src/content/case-studies.ts (Willmount 6365-6545, TasHeel 6143-6362, Skymark 3868-4250, Drillshore
 * 2779-3150), RT = src/content/projects/real.ts, M = src/content/media.ts, SV = src/content/services.ts:269-287.
 *
 * Rules kept:
 *   - follower counts are public figures with their date (Instagram profile data, 29 Sep 2026); what only our team
 *     has said (the growth being organic, the starting count, "60+ videos a month") carries "reported by our team";
 *   - Willmount is told in the past tense (CONSENT-REGISTER:31) and its booking numbers are never given;
 *   - TasHeel: no single reel is named as ours, and no spend or results of its ads (CS:103-104);
 *   - Tejori: the posts are "posts we designed" (three were not on its grid, so nothing says all nine ran); its two
 *     stat posts (02 and 09) stay out, and its percentages are never restated (M:204-212); scope "as our team
 *     reports it";
 *   - Big Deals' own claims are never in our voice (RT:732); Kuruva's place is unconfirmed, so none is given;
 *   - left out: every feed whose only picture is a generated stand-in (Evergreen, Tailor on Wheels: M:6-11), and
 *     Hiline's reels, which are never claimed as ours (SV:303).
 */
import { caseStat, WHO_STATS, shots } from "./shared";
import type { Portfolio } from "./types";

// the counts as the case studies publish them (read, never typed): CS Willmount, TasHeel and Skymark stats
const WILLMOUNT = caseStat("willmount", /^Instagram followers$/);
const TASHEEL = caseStat("tasheel-moral-academy", /^Instagram followers$/);
const SKYMARK = caseStat("skymark-education", /^video creatives a month$/);
const IG = `Instagram profile data, ${WILLMOUNT.asOf}.`;
const SKY_NOTE = `${SKYMARK.source}, ${SKYMARK.asOf}.`;

export const socialPortfolio: Portfolio = {
  slug: "social-media-portfolio",
  label: "Social media portfolio",
  short: "Social media",
  title: "Social Media Portfolio: Feeds We've Grown",
  description:
    "Instagram strategy, post design and reels by Marketlube for hill stays, an online academy, a hair care brand and builders in Kerala and the Gulf, with counts.",
  updated: "2026-12-01",
  cardAlt: "The cover of Marketlube's social media portfolio: Feeds we've grown, beside Instagram posts and profiles we designed",
  cover: {
    eyebrow: "Social media portfolio 2026",
    lines: ["Feeds", "we've *grown*."],
    line: "Instagram strategy, post design and reels for brands in Kerala and the Gulf.",
    markets: ["Kerala", "India", "Qatar", "The GCC"],
    words: [
      { word: "posts", tone: "electric" },
      { word: "reels", tone: "sun" },
      { word: "stories", tone: "lime" },
      { word: "growth", tone: "cream" },
    ],
    wall: "square",
  },
  intro: {
    head: "Feeds people *come back to*.",
    lead:
      "Marketlube is a growth partner for brands across India and the Gulf, based in Calicut. We plan the content, design the posts, make the reels and post on a rhythm, in Malayalam and English.",
    stats: WHO_STATS,
  },
  // SV:269-280 (the social media service's own list)
  services: {
    head: "Every post *has a job*.",
    items: [
      { title: "Social strategy", body: "Audience, content pillars, formats and tone of voice, so every post has a job before it's made.", tone: "electric" },
      { title: "Content calendar", body: "Posts, reels and stories planned 30 days ahead and approved by you in one sitting.", tone: "sun" },
      { title: "Reels", body: "Scripted, shot and edited short-form video, built for the first three seconds.", tone: "white" },
      { title: "Design and copy", body: "Carousels, statics and captions in your brand system, in English or Malayalam.", tone: "lime" },
      { title: "Community management", body: "Replies and DM hand-offs handled daily, so enquiries reach your team.", tone: "cream" },
      { title: "Creator collabs", body: "Kerala and Gulf creators shortlisted by audience fit, briefed and tracked by code or link.", tone: "surf" },
    ],
  },
  clients: {
    head: "Brands whose feeds *we've run*.",
    names: [
      { name: "Willmount", to: "willmount" },
      { name: "TasHeel Moral Academy", to: "tasheel" },
      { name: "Tejori", to: "tejori" },
      { name: "Skymark Education", to: "skymark" },
      { name: "Drillshore Academy", to: "drillshore" },
      { name: "Kuruva Island Resort & Spa", to: "feeds" },
      { name: "Defzen Projects", to: "feeds" },
      { name: "Blaze Electromechanical", to: "feeds" },
      { name: "Big Deals", to: "feeds" },
      { name: "Evergreen" },
      { name: "Tailor on Wheels" },
      { name: "Shine On Cleaning" },
    ],
  },
  work: {
    head: "Real feeds, *real counts*.",
    lead: "Follower counts below are public figures with their date. What only our team can say is marked as reported by our team.",
  },
  projects: [
    {
      // CS:6375-6382, 6480-6500 (119,416 on 29 Sep 2026; +50K organic and the bookings reported by our team; past tense)
      id: "willmount",
      name: "Willmount",
      kind: "Instagram growth · Hill stays, Kerala",
      tone: "lime",
      line: "Instagram for experiential stays in Kerala's hills. We shaped it around the places and the feeling of being there, with seasonal offers kept in view.",
      made: ["Strategy", "Post design", "Copy"],
      result: {
        value: WILLMOUNT.value,
        label: "Instagram followers on the account",
        note: `${IG} Our team reports growing it by more than 50,000 followers organically.`,
      },
      links: [{ href: "/case-studies/willmount", label: "The Willmount case study" }],
      caption: "The grid we designed, on our portfolio screenshot of January 2025.",
      media: {
        kind: "pages",
        fit: "contain",
        pages: [
          { src: "/case-studies/willmount/willmount-our-grid-2025-01.webp", width: 1080, height: 1080, alt: "Willmount's Instagram grid designed by Marketlube, on a phone" },
          { src: "/case-studies/willmount/willmount-our-grid-2025-01-tiles.webp", width: 538, height: 794, alt: "Six posts from the Willmount grid we designed: the Anjuruli sunset, domes in the forest from above and a Vagamon stay" },
          { src: "/case-studies/willmount/willmount-ig-profile-header-2026-09-29-wide.webp", width: 1270, height: 794, alt: "Instagram profile of @willmount_ on 29 Sep 2026: Willmount, 119K followers" },
        ],
      },
    },
    {
      // CS:6153-6162, 6340-6350 (39,064 on 29 Sep 2026; the start of about 300 and the organic growth reported by our team)
      id: "tasheel",
      name: "TasHeel Moral Academy",
      kind: "Instagram growth · Online academy",
      tone: "sun",
      line: "Marketing for an online Quran and Arabic academy, from strategy, videos and ads to an Instagram grown on Malayalam reels.",
      made: ["Strategy", "Social media management", "Content and videos", "Ads"],
      result: {
        value: TASHEEL.value,
        label: "Instagram followers, grown on Malayalam reels",
        note: `${IG} A start of about 300 followers is reported by our team.`,
      },
      links: [{ href: "/case-studies/tasheel-moral-academy", label: "The TasHeel case study" }],
      caption: "The academy's Instagram on 29 Sep 2026.",
      media: {
        kind: "pages",
        fit: "contain",
        pages: [
          { src: "/case-studies/tasheel-moral-academy/ig-profile-header-mobile-card-wide.webp", width: 1320, height: 1200, alt: "TasHeel Moral Academy's Instagram profile with 39K followers" },
          { src: "/case-studies/tasheel-moral-academy/ig-grid-reels-2026-09-29.webp", width: 1003, height: 889, alt: "Six posts on the academy's grid: a Dhul-Hijjah reel, painterly story reels and a presenter reel" },
          { src: "/case-studies/tasheel-moral-academy/ig-profile-desktop-header.webp", width: 1900, height: 830, alt: "TasHeel Moral Academy on Instagram, desktop: 39K followers, a blue tick, the bio and six highlights" },
        ],
      },
    },
    {
      // RT:641-686; M:214-262 (alts as written there; posts 02 and 09, the stat posts, are left out)
      id: "tejori",
      name: "Tejori",
      kind: "Instagram design · Hair care",
      tone: "white",
      line: "Posts we designed for a hair care brand with an anti-dandruff shampoo and a hair oil, from close-ups of the scalp to a search box that asks how to control dandruff.",
      made: ["Post design", "Reels"],
      highlights: ["Close-ups of the scalp, with the products in frame", "A search box that asks how to control dandruff and hair fall"],
      fine: "Scope as our team reports it.",
      links: [{ href: "/work/tejori-social", label: "The Tejori project" }],
      media: {
        kind: "grid",
        cols: 3,
        ratio: "4 / 5",
        images: shots("/work/social", 1080, 1350, [
          ["tejori-instagram-01.webp", "Tejori Instagram post 'What's hiding on your scalp?': four benefit icons above a hair parting, with flakes on one side and a clean scalp on the other"],
          ["tejori-instagram-03.webp", "Tejori Instagram post 'Your new scalp standard.' in white type over a dark close-up of a hair parting"],
          ["tejori-instagram-04.webp", "Tejori Instagram post: 'the search:' over a Google search box reading 'how to control dandruff and hair fall', then 'the solution:' over the shampoo and hair oil"],
          ["tejori-instagram-05.webp", "Tejori Instagram post 'Control dandruff. Save your hairline.' over a close-up of flakes in a man's hair"],
          ["tejori-instagram-06.webp", "Tejori Instagram post 'Say goodbye to the struggle.': icons for flakes, itching, breakage and sebum beside a hand pumping the shampoo into a palm"],
          ["tejori-instagram-08.webp", "Tejori Instagram post 'Guys, this is the only hair care you need.' with a hand pouring the shampoo onto a man's lathered hair"],
        ]),
      },
    },
    {
      // CS:3875-3879, 4173-4185 ("60+" video creatives a month, reported by our team, Sep 2026)
      id: "skymark",
      name: "Skymark Education",
      kind: "Reels and social · Study abroad, Kerala",
      tone: "electric",
      line: "Video and social for a Kerala study abroad brand with six offices: destination reels, course reels and event films.",
      made: ["Reels", "Event films", "Social media"],
      result: { value: SKYMARK.value, label: "video creatives a month", note: SKY_NOTE },
      links: [{ href: "/case-studies/skymark-education", label: "The Skymark case study" }],
      caption: "Frames from three Skymark reels.",
      media: {
        kind: "pages",
        pages: [
          { src: "/case-studies/skymark/reel-frames.webp", width: 2160, height: 1280, alt: "Frames from three Skymark Education reels side by side, the first under the words Free education in Austria" },
        ],
      },
    },
    {
      // RT:698-724, CS:2790-2791 ("as our team reports it"); the reels are the case study's muted cuts
      id: "drillshore",
      name: "Drillshore Academy",
      kind: "Malayalam reels · Training institute, Kochi",
      tone: "cream",
      line: "Drillshore Academy trains young people in Kochi for oil and gas careers. We make its Malayalam reels and run its Meta ads, as our team reports it.",
      made: ["Malayalam reels", "Meta ads", "Social media"],
      highlights: ["Presenter reels in Malayalam", "Courses and placement drives, one reel at a time"],
      fine: "Short cuts of the reels, without sound.",
      links: [{ href: "/case-studies/drillshore-academy", label: "The Drillshore case study" }],
      media: {
        kind: "films",
        from: "case",
        ids: [
          "drillshore-academy/drillshore-reel-offshore-programme",
          "drillshore-academy/drillshore-reel-classroom",
          "drillshore-academy/drillshore-reel-after-plus-two",
          "drillshore-academy/drillshore-reel-offline-classes",
        ],
      },
    },
    {
      // RT:895-910 (Kuruva), 863-878 (Defzen), 800-814 (Blaze), 733-750 (Big Deals); the pictures are our original
      // portfolio mockups (MEDIA-RECOVERY:147, 148, 151; M:188), Big Deals' with its bio and numbers blurred
      id: "feeds",
      name: "Four more feeds",
      kind: "Instagram feeds · Kerala and Qatar",
      tone: "sun",
      line: "A forest resort and spa, an interiors and build firm in Kochi, an MEP contractor in Doha and a property consultancy in Calicut, each with a look of its own.",
      made: ["Feed design", "Posts"],
      highlights: [
        "Kuruva Island Resort & Spa: forest and gold",
        "Defzen Projects: warm and material-rich",
        "Blaze Electromechanical: navy and maroon, from its first post",
        "Big Deals: listings and Malayalam hooks",
      ],
      links: [{ href: "/work", label: "All our work" }],
      media: {
        kind: "grid",
        cols: 2,
        ratio: "1 / 1",
        images: shots("/work/social", 1080, 1080, [
          ["kuruva-instagram-profile.webp", "Kuruva Instagram profile on iPhone"],
          ["defzen-instagram-profile.webp", "Defzen Instagram profile on iPhone"],
          ["blaze-electromechanical-instagram-profile.webp", "Blaze Electromechanical Instagram profile on iPhone"],
          ["big-deals-instagram-feed.jpg", "Big Deals Instagram profile on an iPhone: listing, question and team posts (bio and phone numbers blurred)"],
        ]),
      },
    },
  ],
  results: {
    head: "Counts on the *public record*.",
    cards: [
      { client: "Willmount", value: WILLMOUNT.value, label: "Instagram followers", tone: "lime", note: IG },
      { client: "TasHeel Moral Academy", value: TASHEEL.value, label: "Instagram followers, grown on Malayalam reels", tone: "sun", note: IG },
      { client: "Skymark Education", value: SKYMARK.value, label: "video creatives a month", tone: "electric", note: SKY_NOTE },
    ],
    note: IG,
  },
  // SV:283-287 (the social media service's own steps)
  process: {
    head: "From listening to a *monthly rhythm*.",
    note: "A monthly report on reach, saves, shares and enquiries, and on what changes next month.",
    steps: [
      { title: "Listen", body: "Your feed, your competitors and what customers save, share and ask about.", tone: "electric" },
      { title: "Plan", body: "Pillars, formats and a 30-day calendar, agreed before production starts.", tone: "sun" },
      { title: "Produce", body: "Shoots, edits, design and captions made in batches, so quality holds.", tone: "white" },
      { title: "Publish and engage", body: "Posts out when your audience is online; replies and DMs handled daily.", tone: "lime" },
      { title: "Review", body: "What worked, what didn't, and what changes next month.", tone: "cream" },
    ],
  },
  contact: {
    head: "Let's grow *yours*.",
    points: ["An audit of your feed and your competitors", "A 30-day calendar before production starts", "A monthly report on reach, saves, shares and enquiries"],
    cta: "Start your social",
  },
};
