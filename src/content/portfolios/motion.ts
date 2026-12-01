/**
 * The motion graphics portfolio (/motion-graphics-portfolio): the motion work the site already plays. The Xale
 * product films (src/content/showcase/saas-videos.ts, SV), our own motion ads (src/content/motion-videos.ts, MV),
 * the brand film and the product tours (src/content/films.ts, FL) and Bosq's 3D product films (the case study's
 * muted previews, CS = src/content/case-studies.ts). Films are looked up by id; this file groups them.
 *
 * Rules kept:
 *   - Xale CRM is "built by the team behind Marketlube" (SV:3-4); the names and numbers on screen are demo data
 *     (SV:16-20) and no figure inside a video is restated here ("Speed to lead", never the ad's own statistic);
 *   - none of this is AI-generated footage: no "AI-made" label. The brand film and the tours are motion designed in
 *     code with an AI voice-over, and the viewer says so (FL:14-15);
 *   - the tours run on sample screens with made-up data and the products have no customer yet (CS:1078);
 *   - Bosq's films are 3D renders: never "AI", "shoot" or "on set" (media.ts:115-118); only their muted previews
 *     play (the whole films were lost), so the slide says previews;
 *   - the price is the explainer pack's own (services.ts SAAS_PACK, founder 4 Oct 2026), read from the service, never
 *     typed, with the terms the founder has not set left to the brief.
 */
import { saasVideos } from "@/content/showcase/saas-videos";
import { services } from "@/content/services";
import { aed, inr } from "@/lib/price";
import { WHO_STATS } from "./shared";
import type { Portfolio } from "./types";

const PACK = services.find((s) => s.slug === "saas-explainer-videos")?.pricing;
const XALE_FILMS = [{ href: "/services/saas-explainer-videos", label: "All the Xale films" }];
const DEMO = "Names and numbers on screen are demo data.";

export const motionPortfolio: Portfolio = {
  slug: "motion-graphics-portfolio",
  label: "Motion graphics portfolio",
  short: "Motion graphics",
  title: "Motion Graphics Portfolio: Films We've Animated",
  description:
    "Motion graphics by Marketlube: explainer videos made from Xale CRM's own screens, our own motion ads, a brand film, product tours and 3D product films.",
  updated: "2026-12-01",
  cardAlt: "The cover of Marketlube's motion graphics portfolio: Motion we've animated, beside frames from the films",
  cover: {
    eyebrow: "Motion graphics portfolio 2026",
    lines: ["Motion", "we've *animated*."],
    line: "Explainer videos, product tours, motion ads and 3D product films, designed and animated by our team.",
    markets: ["Kerala", "India", "UAE", "The GCC"],
    words: [
      { word: "explainers", tone: "electric" },
      { word: "hook ads", tone: "sun" },
      { word: "tours", tone: "lime" },
      { word: "3D", tone: "cream" },
    ],
    wall: "square",
  },
  intro: {
    head: "Software sells when people *see it working*.",
    lead:
      "Marketlube is a growth partner for brands across India and the Gulf, based in Calicut. We make short motion videos from your product's own screens, and animate type, colour and 3D for ads, websites, sales decks and WhatsApp.",
    stats: WHO_STATS,
  },
  // services.ts saas-explainer-videos deliverables (759-777)
  services: {
    head: "One job per video, *shown in seconds*.",
    items: [
      { title: "Hook ads", body: "Short ads that open on your buyer's problem and show the fix inside your product.", tone: "electric" },
      { title: "Feature explainers", body: "One feature per video, shown working in your real interface.", tone: "sun" },
      { title: "AI feature demos", body: "A question asked and the answer on screen: what your AI does, shown on demo data.", tone: "white" },
      { title: "Product tours", body: "A walk through your app for your website, sales decks and demo follow-ups.", tone: "lime" },
      { title: "Launch videos", body: "Short films for a new product, feature or price, ready for the day you announce it.", tone: "cream" },
      { title: "Captions and versions", body: "On-screen text that works on mute, in 9:16, 1:1 and 16:9, with hook variants.", tone: "surf" },
    ],
  },
  clients: {
    head: "Products and brands *we've animated*.",
    names: [
      { name: "Xale CRM", to: "xale-product" },
      { name: "Xale AI", to: "xale-ai" },
      { name: "Bosq", to: "bosq" },
      { name: "Odanta", to: "tours" },
      { name: "Lintora", to: "tours" },
      { name: "Marketlube", to: "own-ads" },
    ],
    note: "Xale CRM is built by the team behind Marketlube. Odanta and Lintora are ready products with no customer yet.",
  },
  work: {
    head: "Motion work, *with the sound on*.",
    lead: "Each preview below plays without sound. Press one to watch the whole film. None of it is AI-generated footage: it is designed and animated.",
  },
  projects: [
    {
      // SV: xale-product-tour (Product tour), xale-why-niche (Positioning film), xale-42-hours ("Speed to lead", Hook ad)
      id: "xale-product",
      name: "Xale CRM: the product",
      kind: "SaaS explainer videos · Xale CRM",
      tone: "electric",
      line: "Short motion videos made from the product's own screens, for Xale CRM, built by the team behind Marketlube: a one-minute tour, a positioning film and a hook ad.",
      made: ["Product tour", "Positioning film", "Hook ad"],
      highlights: [`${saasVideos.length} videos for one product, each playing in full on the site`, "Made from the product's real interface"],
      fine: DEMO,
      links: XALE_FILMS,
      media: { kind: "films", from: "saas", ids: ["xale-product-tour", "xale-why-niche", "xale-42-hours"] },
    },
    {
      id: "xale-features",
      name: "Xale CRM: features",
      kind: "Feature explainers · Xale CRM",
      tone: "sun",
      line: "One feature per video: three people on one student, one student applying to three universities, and team chat that leaves the staff WhatsApp group.",
      made: ["Feature explainers", "4:5 for the feed"],
      highlights: ["A problem the buyer has, then the feature that fixes it", "Each under half a minute"],
      fine: DEMO,
      links: XALE_FILMS,
      media: { kind: "films", from: "saas", ids: ["xale-one-student-three-people", "xale-three-universities", "xale-staff-whatsapp-group"] },
    },
    {
      id: "xale-ai",
      name: "Xale AI and hook ads",
      kind: "AI feature demos and hook ads · Xale CRM",
      tone: "lime",
      line: "A question asked and the answer on screen: call reports answered by Xale AI and numbers you can open, beside a hook ad on leads nobody called.",
      made: ["AI feature demos", "Hook ad"],
      highlights: ["Xale AI asked by voice, in Malayalam or English", "A hook in the first seconds"],
      fine: DEMO,
      links: XALE_FILMS,
      media: { kind: "films", from: "saas", ids: ["xale-call-audit-ai", "xale-numbers-you-can-open", "xale-ads-never-the-problem"] },
    },
    {
      // SV: the three 4:3 films of 18 Oct 2026
      id: "xale-segments",
      name: "For colleges, academies and schools",
      kind: "Explainers by buyer · Xale CRM",
      tone: "white",
      line: "Three explainers, each for one kind of buyer: a college with dozens of courses, an upskilling academy filling batches and a school in admission season.",
      made: ["Explainer for colleges", "Explainer for academies", "Explainer for schools"],
      highlights: ["The same product, told for each buyer", "About 40 seconds each"],
      fine: DEMO,
      links: XALE_FILMS,
      media: { kind: "films", from: "saas", ids: ["xale-college-admissions", "xale-upskilling-academies", "xale-schools-admissions"] },
    },
    {
      // MV: Marketlube's own ads of 16 Nov 2026 (type, colour blocks, our sites' screens; no footage, not AI-generated)
      id: "own-ads",
      name: "Our own motion ads",
      kind: "Motion ads · Marketlube",
      tone: "cream",
      line: "Four ads for our own website offer: type, colour blocks and the sites we built, animated in code.",
      made: ["9:16 for the feed", "10 to 17 seconds each"],
      highlights: ["Websites we built, on a moving wall", "A question as the hook"],
      links: [{ href: "/videos", label: "All our videos" }],
      media: { kind: "films", from: "motion", ids: ["get-your-website-done", "website-on-page-one", "website-ai-notices", "page-one-or-ai"] },
    },
    {
      // FL: the brand film (2 Oct 2026) and the tours (motion designed in code, AI voice-over, made-up data)
      id: "tours",
      name: "Brand film and product tours",
      kind: "Narrated films · Motion designed in code",
      tone: "electric",
      line: "Our own brand film, “Get it sorted”, and narrated tours of two ready products: Odanta for dental clinics and Lintora for contractors and builders.",
      made: ["Brand film", "Product tours", "Captions"],
      fine: "Voice-over by AI. The tours run on sample screens with made-up data, and the products have no customer yet (reported by our team).",
      links: [{ href: "/proposals", label: "The product pages" }],
      media: { kind: "films", from: "tours", ids: ["get-it-sorted", "odanta-tour", "lintora-tour"] },
    },
    {
      // CS:3535-3690 (Bosq: 3D renders; the whole films were lost, the 13-second muted previews play)
      id: "bosq",
      name: "Bosq",
      kind: "3D product films · Office chairs",
      tone: "sun",
      line: "3D product films for an office chair brand: a red mesh task chair, a lime mesh high-back and a grey mesh high-back.",
      made: ["3D product films", "9:16"],
      highlights: ["Every chair a 3D render", "Close-ups of the mesh, the armrests and the base"],
      fine: "Previews play without sound.",
      links: [{ href: "/case-studies/bosq", label: "The Bosq case study" }],
      media: { kind: "films", from: "case", ids: ["bosq/bosq-red-mesh-chair", "bosq/bosq-lime-mesh-chair", "bosq/bosq-grey-mesh-chair"] },
    },
  ],
  // services.ts saas-explainer-videos process (779-784), split into five
  process: {
    head: "From a voice note to *final files*.",
    note: "You approve the scripts and one style frame before anything moves.",
    steps: [
      { title: "Brief", body: "A short call or a WhatsApp voice note: who buys, and which features to show.", tone: "electric" },
      { title: "Scripts", body: "A script for each video, timed to the second.", tone: "sun" },
      { title: "Style frame", body: "One frame in your brand, approved before we animate.", tone: "white" },
      { title: "Motion and sound", body: "Your real screens animated, with voice-over, music and on-screen text.", tone: "lime" },
      { title: "Changes and delivery", body: "The rounds of changes agreed in your brief, then the final MP4 files.", tone: "cream" },
    ],
  },
  contact: {
    head: "Let's animate *yours*.",
    ...(PACK
      ? {
          price: {
            k: "Explainer videos, a pack of three, from",
            value: inr(PACK.from.inr),
            note: `Or from ${aed(PACK.from.aed)} for companies in the UAE and GCC. Lengths, formats and dates are agreed in your brief.`,
          },
        }
      : { points: ["Scripts and a style frame before anything moves", "Your real screens, on demo data", "Final MP4 files in the formats you need"] }),
    cta: "Start your video",
  },
};
