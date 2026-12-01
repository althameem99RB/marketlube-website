/**
 * The AI video portfolio (/ai-video-portfolio): AI films we made for clients, every one already on /ai-videos. Each
 * film's title, client, length and files come from src/content/ai-videos.ts by id (AV); this file groups them.
 *
 * Rules kept from AV and the AI video service (SV = src/content/services.ts:631-735):
 *   - every film is labelled AI-made (the film viewer carries the label; this page says so in words);
 *   - no count of all our films (SV:637: the lounge-chair film's status is open), so that film is left out and only
 *     a client's own count is said ("five films" for Tagus Global, AV:113);
 *   - Ynad Mount Resort's film is shown as a film about a drive to a hill resort: nothing says the resort on screen
 *     is the real property (SV:640-641);
 *   - tools are named only where AV credits them (the Tagus films: Higgsfield, Nano Banana Pro, Kling 4.0, ElevenLabs);
 *   - no price: AI video is quoted per brief (SV:29-30);
 *   - Selvi's store is never shown in the Deepavali film (AV:117) and the cut the client turned down is not shown.
 */
import { WHO_STATS } from "./shared";
import type { Portfolio } from "./types";

const ALL = [{ href: "/ai-videos", label: "All AI films" }];

export const aiVideoPortfolio: Portfolio = {
  slug: "ai-video-portfolio",
  label: "AI video portfolio",
  short: "AI videos",
  title: "AI Video Portfolio: Films We've Made",
  description:
    "AI films Marketlube made for Tagus Global in Saudi Arabia, Selvi Furniture and ZAJEL in Dubai: ad, festive and product films, each labelled AI-made.",
  updated: "2026-12-01",
  cardAlt: "The cover of Marketlube's AI video portfolio: AI films we've made, beside frames from the films",
  cover: {
    eyebrow: "AI video portfolio 2026",
    lines: ["AI films", "we've *made*."],
    line: "Ad, festive and product films made with generative AI, written, directed and edited by our video team.",
    markets: ["Kerala", "India", "UAE", "Saudi Arabia"],
    words: [
      { word: "ad films", tone: "electric" },
      { word: "festive", tone: "sun" },
      { word: "product", tone: "lime" },
      { word: "AI-made", tone: "cream" },
    ],
    wall: "tall",
  },
  intro: {
    head: "Films too costly to shoot, *made anyway*.",
    lead:
      "Marketlube is a growth partner for brands across India and the Gulf, based in Calicut. Our video team writes, directs and edits every film, using AI for the scenes that would be slow or costly to shoot. Every AI film we show is labelled AI-made.",
    stats: WHO_STATS,
  },
  // SV:662-673 (the AI video service's own deliverables)
  services: {
    head: "AI as a production tool, *not a shortcut*.",
    items: [
      { title: "AI ad films", body: "15 to 60 second ads built scene by scene from an approved script.", tone: "electric" },
      { title: "Festive films", body: "Onam, Eid, Diwali and sale films, made for the days your buyers are watching.", tone: "sun" },
      { title: "Product films", body: "Your real product in scenes that would be slow or costly to shoot.", tone: "white" },
      { title: "AI reels", body: "Vertical films with hooks and captions written for Instagram and YouTube Shorts.", tone: "lime" },
      { title: "Voice-over", body: "English voice-overs, with Malayalam and other languages on request.", tone: "cream" },
      { title: "Versions for testing", body: "Hook, language and format variants in 9:16, 1:1 and 16:9.", tone: "surf" },
    ],
  },
  clients: {
    head: "Brands we've made *AI films* for.",
    names: [
      { name: "Tagus Global", to: "tagus" },
      { name: "Selvi Furniture", to: "selvi-festive" },
      { name: "ZAJEL", to: "zajel" },
      { name: "Ynad Mount Resort", to: "stories" },
      { name: "Tailor on Wheels", to: "stories" },
    ],
  },
  work: {
    head: "Client films, *with the sound on*.",
    lead: "Each preview below plays without sound. Press one to watch the whole film, with its sound. Every film here was made with AI.",
  },
  projects: [
    {
      // AV:113-116 ("Tagus Global: five films for a Saudi international mover"), AV:415-470 (tools as credited)
      id: "tagus",
      name: "Tagus Global",
      kind: "Five films · International mover, Saudi Arabia",
      tone: "white",
      line: "A campaign for a Saudi international mover: a cinematic brand film, a fast 46-second ad and an explainer on why its boxes are 5-ply.",
      made: ["Higgsfield", "Nano Banana Pro", "Kling 4.0", "ElevenLabs"],
      madeLabel: "Made with",
      highlights: ["From the survey and the packing to road, sea and air", "One enquiry to a new home abroad, in 46 seconds", "Why 5-ply board, not standard 3-ply"],
      links: ALL,
      media: { kind: "films", from: "ai", ids: ["every-move-begins-with-a-question", "moving-abroad-made-easy", "ordinary-boxes-crush"] },
    },
    {
      // AV:472-500 (the vehicle films: the client's script, then the storyboard the client selected)
      id: "tagus-vehicles",
      name: "Tagus Global: vehicles",
      kind: "Two explainers · Vehicle relocation",
      tone: "lime",
      line: "Two films on moving a car: door to door from Riyadh to Dubai, and from Jeddah to a new doorstep in London.",
      made: ["Higgsfield", "GPT Image 2.6", "Kling 4.0", "ElevenLabs"],
      madeLabel: "Made with",
      highlights: ["A car moved door to door, Riyadh to Dubai", "Shipped from Jeddah to London"],
      links: ALL,
      media: { kind: "films", from: "ai", ids: ["your-vehicles-journey-made-easier", "from-saudi-arabia-to-the-world"] },
    },
    {
      id: "selvi-festive",
      name: "Selvi Furniture: festivals",
      kind: "Festive films · Furniture retail",
      tone: "sun",
      line: "A festival calendar on film: little Ganesha tours the showroom, Maveli tries a new sofa, a rakhi on the living-room sofa and a first Deepavali in a new flat.",
      made: ["Ganesh Chaturthi", "Onam", "Raksha Bandhan", "Deepavali"],
      madeLabel: "Made for",
      highlights: ["A story for each festival, with the furniture in it", "Twelve guests, one tiny sofa"],
      links: ALL,
      media: { kind: "films", from: "ai", ids: ["a-divine-visit", "maveli-comes-home", "the-best-bonds", "room-for-everyone"] },
    },
    {
      id: "selvi-campaigns",
      name: "Selvi Furniture: campaigns",
      kind: "Sale and festive films · Furniture retail",
      tone: "electric",
      line: "A family Diwali from sweets on the sofa to fireworks on the balcony, a sofa flown over the city for the Aadi sale, and a banner on a city mast.",
      made: ["Diwali", "The Aadi sale", "A scroll-stopper"],
      madeLabel: "Made for",
      highlights: ["A sofa flown over the city by helicopter", "Wide and vertical cuts"],
      links: ALL,
      media: { kind: "films", from: "ai", ids: ["diwali-at-home", "aadi-offer-airlift", "every-long-stand"] },
    },
    {
      id: "selvi-products",
      name: "Selvi Furniture: products",
      kind: "Product films · Furniture retail",
      tone: "cream",
      line: "Product films in a few seconds each: an empty room that furnishes itself, armchairs on a terrace, a book, a nap and a dog on one white sofa, and a soft landing.",
      made: ["Sofas", "Armchairs", "Room sets"],
      madeLabel: "Made for",
      highlights: ["The product in scenes that would be slow to shoot", "8 to 15 seconds each, made for the feed"],
      links: ALL,
      media: { kind: "films", from: "ai", ids: ["blank-to-beautiful", "comfort-with-a-view", "made-for-your-moments", "land-on-luxury"] },
    },
    {
      // AV:183-200; the case study tells the rest
      id: "zajel",
      gate: "zajel",
      name: "ZAJEL",
      kind: "Brand film · Courier, Dubai",
      tone: "white",
      line: "“Every city has its rhythm”: a courier film across sea, air, the sorting hall and Dubai's roads.",
      made: ["A 32-second brand film", "16:9"],
      highlights: ["Sea, air, the sorting hall and the road, in one film"],
      links: [{ href: "/case-studies/zajel", label: "The ZAJEL case study" }, ...ALL],
      media: { kind: "films", from: "ai", ids: ["every-city-has-its-rhythm"] },
    },
    {
      // AV (Ynad Mount Resort, Tailor on Wheels): the films' own briefs; nothing about the resort beyond them
      id: "stories",
      name: "Stories for a resort and a tailor",
      kind: "Brand and festive films · Kerala and the UAE",
      tone: "lime",
      line: "For Ynad Mount Resort, from a desk piled with files to a family drive up to a hill resort. For Tailor on Wheels, an Eid story of a mother, a son and the clothes she stitched.",
      made: ["Ynad Mount Resort", "Tailor on Wheels"],
      madeLabel: "Made for",
      highlights: ["“Escape to the hills”, 39 seconds", "“Once, she stitched”, 34 seconds"],
      links: ALL,
      media: { kind: "films", from: "ai", ids: ["escape-to-the-hills", "once-she-stitched"] },
    },
  ],
  // SV:676-682 (the AI video service's own steps)
  process: {
    head: "From a script to a *labelled film*.",
    note: "Every film starts with a script and style frames you approve, before anything moves.",
    steps: [
      { title: "Brief and script", body: "Objective, audience and platform first, then a script and scene list.", tone: "electric" },
      { title: "Style frames", body: "Key frames to lock the look, characters and colour.", tone: "sun" },
      { title: "Generate", body: "Scenes generated and regenerated until they are consistent and on brand.", tone: "white" },
      { title: "Edit and finish", body: "Edit, voice, music, sound design and captions.", tone: "lime" },
      { title: "Label and deliver", body: "Final cuts in every format you need, each labelled as AI-made.", tone: "cream" },
    ],
  },
  contact: {
    head: "Let's make *yours*.",
    points: ["A script and style frames before anything moves", "Your real product, checked frame by frame", "Every film labelled AI-made"],
    cta: "Start your film",
  },
};
