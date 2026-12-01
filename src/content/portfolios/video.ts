/**
 * The video portfolio (/video-portfolio): the client reels we edited from their own shoots, every one already on
 * /video-edits. Each film's title, client, length and files come from src/content/video-edits.ts by id (VE), so
 * nothing is typed twice; this file only groups them and says what each group is.
 *
 * Rules kept from VE and /video-edits:
 *   - these are edits of the client's own shoot, never AI films: no "AI-made" anywhere;
 *   - `client` is the brand plainly shown in the film, and a line here says only what the film itself says or shows
 *     (VE:17-18), so each highlight is the film's own subject, in a few words;
 *   - no results, reach or view figures: none are on file for these films;
 *   - Drill Shore and Poratta's films are held back there (VE:64-65), so they are not here either;
 *   - the page must not compete with /services/video-production: its title says portfolio and reels, never
 *     "video production company".
 * Services: SV = src/content/services.ts (video-production: reels, motion graphics, ad-ready cutdowns).
 */
import { WHO_STATS } from "./shared";
import type { Portfolio } from "./types";

const ALL = [{ href: "/video-edits", label: "All client edits" }];
const MADE = ["Edit", "Colour grade", "Captions", "Motion graphics", "Sound"];

export const videoPortfolio: Portfolio = {
  slug: "video-portfolio",
  label: "Video portfolio",
  short: "Videos",
  title: "Video Portfolio: Reels We've Edited",
  description:
    "Client reels Marketlube edited from the brands' own shoots, for retail, education, travel, events and services in Kerala and the Gulf. Play each with sound.",
  updated: "2026-12-01",
  cardAlt: "The cover of Marketlube's video portfolio: Reels we've edited, beside frames from client reels",
  cover: {
    eyebrow: "Video portfolio 2026",
    lines: ["Reels", "we've *edited*."],
    line: "Client reels cut from their own shoots: graded, captioned and mixed by our editors.",
    markets: ["Kerala", "India", "UAE", "The GCC"],
    words: [
      { word: "reels", tone: "electric" },
      { word: "captions", tone: "sun" },
      { word: "grade", tone: "lime" },
      { word: "sound", tone: "cream" },
    ],
    wall: "tall",
  },
  intro: {
    head: "We cut reels people *watch to the end*.",
    lead:
      "Marketlube is a growth partner for brands across India and the Gulf, based in Calicut. Our editors take your own footage and turn it into reels: graded, cut on the beat, captioned and mixed, ready for the feed and for ads.",
    stats: WHO_STATS,
  },
  // /video-edits ("grade, cut on the beat, captions, motion graphics and sound"), SV:563-573
  services: {
    head: "Your footage, *finished*.",
    items: [
      { title: "Reel edits", body: "Your shoot, cut on the beat for Instagram, YouTube Shorts and Stories.", tone: "electric" },
      { title: "Colour grading", body: "One natural, consistent look across every clip of the shoot.", tone: "sun" },
      { title: "Captions", body: "Captions in English or Malayalam, set to be read with the sound off.", tone: "white" },
      { title: "Motion graphics", body: "Titles, callouts and end cards, animated in your brand's colours.", tone: "lime" },
      { title: "Sound", body: "Clean voice, music and effects, mixed so the voice stays in front.", tone: "cream" },
      { title: "Ad-ready cutdowns", body: "9:16, 1:1 and 16:9 versions, with hook variants ready for testing.", tone: "surf" },
    ],
  },
  clients: {
    head: "Brands whose reels *we've edited*.",
    names: [
      { name: "iGads", to: "igads" },
      { name: "IOD", to: "education" },
      { name: "LEADS Networking Academy", to: "education" },
      { name: "VONA School of Design", to: "education" },
      { name: "Zealous Learning", to: "education" },
      { name: "Virtual Chanakya", to: "careers" },
      { name: "Europe Study Centre", to: "careers" },
      { name: "BexFolio", to: "careers" },
      { name: "Career Guru", to: "careers" },
      { name: "ATS Technologies", to: "services" },
      { name: "Eye Pupil", to: "services" },
      { name: "AM Car Rentals", to: "services" },
      { name: "Aaryavikshana", to: "services" },
      { name: "Ishqat Events", to: "travel" },
      { name: "STS Safari Travel and Tours", to: "travel" },
      { name: "Galaxy Holidays", to: "travel" },
      { name: "ActionClub", to: "business" },
      { name: "HDFC Life", to: "business" },
      { name: "Safe Agent Real Estate", to: "business" },
      { name: "Fineapple", to: "business" },
    ],
  },
  work: {
    head: "Client reels, *with the sound on*.",
    lead: "Each preview below plays without sound. Press one to watch the whole reel, with its sound.",
  },
  projects: [
    {
      // VE:31-63 (three reels with one presenter: English, Malayalam, a short unboxing)
      id: "igads",
      name: "iGads",
      kind: "Retail · Apple products",
      tone: "sun",
      line: "Three reels for iGads stores: an offer film in English, the same offer in Malayalam, and a short iPhone unboxing.",
      made: MADE,
      highlights: ["An offer film in English", "The same offer in Malayalam", "A short unboxing for the feed"],
      links: ALL,
      media: { kind: "films", from: "edits", ids: ["igads-visit-before-your-next-iphone", "igads-iphone-offer-malayalam", "igads-iphone-18-unboxing"] },
    },
    {
      id: "education",
      name: "Courses and academies",
      kind: "Education · Kerala",
      tone: "lime",
      line: "Admission reels for a graphic design course, a networking academy, a design school and a tuition brand.",
      made: MADE,
      highlights: [
        "IOD: a 3-month graphic design course",
        "LEADS: network engineering after Plus Two",
        "VONA: an interior design programme",
        "Zealous Learning: an exam-prep batch",
      ],
      links: ALL,
      media: {
        kind: "films",
        from: "edits",
        ids: ["iod-graphic-design-portfolio", "leads-plus-two-network-engineering", "vona-interior-design", "zealous-rush-3-online"],
      },
    },
    {
      id: "careers",
      name: "Coaching and careers",
      kind: "Education · Coaching, study abroad, trading",
      tone: "white",
      line: "Reels for a coaching programme, a study abroad consultancy, a trading course and a career guidance service.",
      made: MADE,
      highlights: [
        "Virtual Chanakya: coaching for working professionals",
        "Europe Study Centre: study in Lithuania",
        "BexFolio: a trading course's new online batch",
        "Career Guru: career guidance sessions",
      ],
      links: ALL,
      media: {
        kind: "films",
        from: "edits",
        ids: ["virtual-chanakya-working-professionals", "europe-study-centre-lithuania", "bexfolio-online-batch", "career-guru-guidance-session"],
      },
    },
    {
      id: "services",
      name: "Home and local services",
      kind: "Services · Kerala",
      tone: "electric",
      line: "Reels for a solar installer, a property care service, a car rental company and an HR services firm.",
      made: MADE,
      highlights: [
        "ATS Technologies: rooftop solar at home",
        "Eye Pupil: weekly inspections and monthly cleaning for a home",
        "AM Car Rentals: self-drive rentals for NRIs",
        "Aaryavikshana: HR management for businesses",
      ],
      links: ALL,
      media: {
        kind: "films",
        from: "edits",
        ids: ["ats-solar-pm-surya-ghar", "eye-pupil-property-care", "am-car-rentals-nri-self-drive", "aaryavikshana-hr-services"],
      },
    },
    {
      id: "travel",
      name: "Travel and events",
      kind: "Travel and events · UAE and Kerala",
      tone: "cream",
      line: "Reels for an events company in Dubai, a travel agency in Kannur and a visa change service.",
      made: MADE,
      highlights: [
        "Ishqat Events: weddings and corporate events in Dubai",
        "STS Safari: tickets, visas and holiday packages",
        "Galaxy Holidays: the UAE to Oman bus visa change",
      ],
      links: ALL,
      media: { kind: "films", from: "edits", ids: ["ishqat-events-dream-event", "sts-safari-travel-tours", "galaxy-bus-visa-change"] },
    },
    {
      id: "business",
      name: "Apps, finance and property",
      kind: "Business · India and the UAE",
      tone: "sun",
      line: "Reels for a workers app, a life insurer's recruitment drive, a real estate agency and a business setup firm.",
      made: MADE,
      highlights: [
        "ActionClub: an app to find skilled workers nearby",
        "HDFC Life: the Saksham opportunity, recruiting in Kochi",
        "Safe Agent Real Estate: a new office in Abu Dhabi",
        "Fineapple: a UAE business licence package",
      ],
      links: ALL,
      media: {
        kind: "films",
        from: "edits",
        ids: ["actionclub-voice-note", "hdfc-life-saksham", "safe-agent-new-office", "fineapple-uae-business"],
      },
    },
  ],
  process: {
    head: "From raw footage to a *finished reel*.",
    note: "You approve the style before we edit, and the cut before it is final.",
    steps: [
      { title: "Footage in", body: "You send the shoot and a reference you like. We agree the style first.", tone: "electric" },
      { title: "First cut", body: "The story, the pace and the opening seconds, cut on the beat.", tone: "sun" },
      { title: "Grade and sound", body: "Colour, a clean voice, music and effects.", tone: "white" },
      { title: "Captions and graphics", body: "Captions, titles and your logo, checked so nothing is hidden or cut off.", tone: "lime" },
      { title: "Delivery", body: "Finished MP4s for the feed and for ads, with your changes folded in.", tone: "cream" },
    ],
  },
  contact: {
    head: "Let's cut *yours*.",
    points: ["Send the footage and a reference you like", "Pick a style before we edit", "Finished reels for the feed and for ads"],
    cta: "Start your video",
  },
};
