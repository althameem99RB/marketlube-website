/**
 * The performance marketing portfolio (/performance-marketing-portfolio): the Meta ads work the case studies tell,
 * with their own figures. Every number is read from its case study's stats (shared.ts caseStat: value, source and
 * date), never typed, so it changes or goes with the case study's own constant.
 *
 * Sources: CS = src/content/case-studies.ts (Drillshore 2699-3050, Clarix 1360-1700, Zealous 3093-3480, VONA
 * 2338-2640, Skymark 3868-4190), SV = src/content/services.ts:198-218 (the service's own list and steps).
 *
 * Rules kept:
 *   - an enquiry is a lead form filled in on Meta, in Meta's own count: never an admission, a sale or revenue
 *     (CS:50-60); no ROAS or revenue figure exists, so none is given;
 *   - Drillshore: students' enquiries are never blended with job seekers' applications (CS:240-269), and no employer
 *     from a campaign name is named;
 *   - Zealous is a tuition brand, never a coaching centre, and no reel is named "Hook 1, 2 or 3" (SV:611-613): the
 *     films keep the case study's own titles;
 *   - VONA's and Skymark's figures are our team's report and say so; our fee is never published (CS:114-121);
 *   - no Ads Manager screenshot, account ID or lead's name is shown anywhere: the pictures are the ads' own films
 *     and the pages the ads lead to;
 *   - Clarix's videos are not named as ours (CS:42-44), so its slide shows the site, not its Shorts.
 */
import { caseStat, WHO_STATS } from "./shared";
import type { Portfolio } from "./types";

const DS = "drillshore-academy";
const dsEnquiries = caseStat(DS, /^course enquiries/);
const dsPer = caseStat(DS, /^per course enquiry/);
const dsApplications = caseStat(DS, /^job applications/);
const cxEnquiries = caseStat("clarix", /^lead-form enquiries/);
const cxPer = caseStat("clarix", /^per enquiry/);
const zlBest = caseStat("zealous-learning", /best of three hook videos/);
const zlThird = caseStat("zealous-learning", /^from the third/);
const vnAdmissions = caseStat("vona-school-of-design", /^admissions in 45 days/);
const vnSpend = caseStat("vona-school-of-design", /lakh of Meta ad spend/);
const skSpend = caseStat("skymark-education", /lakh of Meta ad spend/);

const META = (s: { source: string; asOf: string }) => `Meta's count. ${s.source}, ${s.asOf}.`;
const TEAM = (s: { source: string; asOf: string }) => `${s.source}, ${s.asOf}.`;

export const performancePortfolio: Portfolio = {
  slug: "performance-marketing-portfolio",
  label: "Performance marketing portfolio",
  short: "Performance marketing",
  title: "Performance Marketing Portfolio: Ads We've Run",
  description:
    "Meta ads Marketlube ran for education brands in Kerala: enquiries in Meta's own count for Drillshore Academy and Clarix, a hook test and a 45-day sprint.",
  updated: "2026-12-01",
  cardAlt: "The cover of Marketlube's performance marketing portfolio: Ads we've run, beside frames from the ad films",
  cover: {
    eyebrow: "Performance marketing portfolio 2026",
    lines: ["Ads", "we've *run*."],
    line: "Meta ads tracked to enquiries for education brands in Kerala, with the numbers as Meta counts them.",
    markets: ["Kerala", "India", "UAE", "The GCC"],
    words: [
      { word: "enquiries", tone: "electric" },
      { word: "hooks", tone: "sun" },
      { word: "testing", tone: "lime" },
      { word: "tracking", tone: "cream" },
    ],
    wall: "tall",
    extra: [
      "/case-studies/drillshore/drillshore-reel-classroom.webp",
      "/case-studies/drillshore/drillshore-reel-offline-classes.webp",
      "/case-studies/zealous-learning/zealous-reel-offline-centres.webp",
      "/case-studies/zealous-learning/zealous-reel-online-classes.webp",
      "/case-studies/vona/vona-meta-ad-opening-hook.webp",
      "/case-studies/vona/vona-meta-ad-ai-integrated-training.webp",
      "/case-studies/vona/vona-meta-ad-mentors-real-projects.webp",
    ],
  },
  intro: {
    head: "Every rupee has to *earn its keep*.",
    lead:
      "Marketlube is a growth partner for brands across India and the Gulf, based in Calicut. We run ads tracked to enquiries, test the creative every week and report in plain numbers: what we learned, what we cut and what is next.",
    stats: WHO_STATS,
  },
  // SV:198-211
  services: {
    head: "Budget follows *evidence*.",
    items: [
      { title: "Meta ads", body: "Lead forms, messaging and video ads on Facebook and Instagram, one offer at a time.", tone: "electric" },
      { title: "Google and YouTube ads", body: "Search, Performance Max and YouTube built on intent keywords and clean negatives.", tone: "sun" },
      { title: "Click-to-WhatsApp", body: "Ads that open a WhatsApp chat, with the follow-up tracked to the lead.", tone: "white" },
      { title: "Tracking and reporting", body: "Pixel, Conversions API, GA4 events and offline conversions in one weekly view.", tone: "lime" },
      { title: "Creative testing", body: "New hooks, angles and formats every week, made by our own design and video team.", tone: "cream" },
      { title: "Landing page CRO", body: "Speed, message match and form fixes on the page the click lands on.", tone: "surf" },
    ],
  },
  clients: {
    head: "Brands whose ads *we've run*.",
    names: [
      { name: "Drillshore Academy", to: "drillshore" },
      { name: "Clarix Education", to: "clarix" },
      { name: "Zealous Learning", to: "zealous" },
      { name: "VONA School of Design", to: "vona" },
      { name: "Skymark Education", to: "skymark" },
      { name: "DiYES International" },
      { name: "Luxart Builders" },
      { name: "Big Deals Realtors" },
    ],
  },
  work: {
    head: "Campaigns, *with their counts*.",
    lead: "An enquiry below is a lead form filled in on Facebook or Instagram, in Meta's own count: never an admission or a sale. What our team reports is marked as that.",
  },
  projects: [
    {
      id: "drillshore",
      name: "Drillshore Academy",
      kind: "Meta ads and reels · Training institute, Kochi",
      tone: "sun",
      line: "Malayalam reels and Meta ads for an oil and gas training institute in Kochi, with course enquiries and placement-drive applications counted apart.",
      made: ["Malayalam reels", "Meta lead ads", "Placement-drive campaigns"],
      result: {
        value: dsEnquiries.value,
        label: `course enquiries through Meta lead forms, at ${dsPer.value} each`,
        note: `${META(dsEnquiries)} Apart from them: ${dsApplications.value} job applications for its placement drives.`,
      },
      links: [{ href: "/case-studies/drillshore-academy", label: "The Drillshore case study" }],
      caption: "Short cuts of the reels, without sound.",
      media: {
        kind: "films",
        from: "case",
        ids: ["drillshore-academy/drillshore-reel-offshore-programme", "drillshore-academy/drillshore-reel-plus-two-results", "drillshore-academy/drillshore-reel-after-plus-two"],
      },
    },
    {
      // CS:1668-1684 ("Half the ad enquiries came from one idea."); the pictures are the site the ads belong to
      id: "clarix",
      name: "Clarix Education",
      kind: "Meta ads · College guidance, Kerala",
      tone: "electric",
      line: "For the 2026 admission season we ran Clarix's Meta ads on Facebook and Instagram. Half the ad enquiries came from one idea.",
      made: ["Meta lead ads", "Messaging ads", "Creative testing"],
      result: {
        value: cxEnquiries.value,
        label: `lead-form enquiries in one admission season, at ${cxPer.value} each on the ads that brought them in`,
        note: META(cxEnquiries),
      },
      links: [{ href: "/case-studies/clarix", label: "The Clarix case study" }],
      caption: "clarixeducation.com, the site behind the campaign.",
      media: {
        kind: "pages",
        frame: "browser",
        pages: [
          { src: "/case-studies/clarix/clarix-enquiry-form.webp", width: 1440, height: 900, alt: "The Start Your Journey enquiry form on clarixeducation.com: student name, course, contact number and preferred college" },
          { src: "/case-studies/clarix/clarix-home-desktop.webp", width: 1440, height: 900, alt: "Clarix Education homepage: find your perfect college, course and career in India" },
          { src: "/case-studies/clarix/clarix-home-colleges.webp", width: 1440, height: 900, alt: "Clarix compare-colleges section with filters for reviews, placements and fees" },
        ],
      },
    },
    {
      // CS:3164, 3416-3474 ("Same budget, three openings"); a tuition brand; the films keep the case study's titles
      id: "zealous",
      name: "Zealous Learning",
      kind: "Meta ads hook test · Tuition brand, Kerala",
      tone: "lime",
      line: "Malayalam reels and a Meta ads test for a tuition brand: one video, three openings, almost the same spend on each, and very different results.",
      made: ["Malayalam reels", "Meta lead ads", "A hook test"],
      result: {
        value: `${zlBest.value} vs ${zlThird.value}`,
        label: "enquiries from the best and the weakest of three openings",
        note: `${META(zlBest)} The test ran from 5 Sep to 4 Oct 2026.`,
      },
      links: [{ href: "/case-studies/zealous-learning", label: "The Zealous case study" }],
      caption: "Short cuts of the reels, without sound.",
      media: {
        kind: "films",
        from: "case",
        ids: ["zealous-learning/zealous-reel-report-card", "zealous-learning/zealous-reel-gcc-and-india", "zealous-learning/zealous-reel-marks-not-rising"],
      },
    },
    {
      // CS:2348-2350, 2622-2637 (reported by our team; no winner named, our fee never published)
      id: "vona",
      name: "VONA School of Design",
      kind: "Meta ads sprint · Design school, Calicut",
      tone: "white",
      line: "A 45-day Meta ads sprint for a new design school in Calicut, with the ad films made by our own video team.",
      made: ["Meta ads", "Ad films", "Social media"],
      result: {
        value: vnAdmissions.value,
        label: `admissions in 45 days, on ${vnSpend.value} lakh of Meta ad spend`,
        note: TEAM(vnAdmissions),
      },
      links: [{ href: "/case-studies/vona-school-of-design", label: "The VONA case study" }],
      caption: "Short cuts of the ads, without sound.",
      media: {
        kind: "films",
        from: "case",
        ids: ["vona-school-of-design/vona-meta-ad-gcc-placements", "vona-school-of-design/vona-meta-ad-site-visits-internship", "vona-school-of-design/vona-meta-ad-admissions-open"],
      },
    },
    {
      // CS:3875-3877, 4173-4185 (reported by our team; no period was given for the spend)
      id: "skymark",
      name: "Skymark Education",
      kind: "Meta ads and video · Study abroad, Kerala",
      tone: "cream",
      line: "Video and Meta ads for a Kerala study abroad brand with six offices, with the creative made by the same team that runs the ads.",
      made: ["Meta ads", "Reels", "Event films"],
      result: { value: `${skSpend.value} lakh`, label: "of Meta ad spend, media only", note: TEAM(skSpend) },
      links: [{ href: "/case-studies/skymark-education", label: "The Skymark case study" }],
      caption: "Frames from three Skymark reels.",
      media: {
        kind: "pages",
        pages: [
          { src: "/case-studies/skymark/reel-frames.webp", width: 2160, height: 1280, alt: "Frames from three Skymark Education reels side by side, the first under the words Free education in Austria" },
        ],
      },
    },
  ],
  results: {
    head: "Counted by Meta, *not by us*.",
    cards: [
      { client: "Drillshore Academy", value: dsEnquiries.value, label: `course enquiries at ${dsPer.value} each`, tone: "sun", note: META(dsEnquiries) },
      { client: "Clarix Education", value: cxEnquiries.value, label: "lead-form enquiries in one admission season", tone: "electric", note: META(cxEnquiries) },
      { client: "VONA School of Design", value: vnAdmissions.value, label: "admissions in 45 days", tone: "lime", note: TEAM(vnAdmissions) },
    ],
    note: "An enquiry is a lead form filled in on Meta, never an admission.",
  },
  // SV:214-218
  process: {
    head: "From an audit to a *weekly number*.",
    note: "A two-minute weekly dashboard and a monthly review: what we learned, what we cut, what's next.",
    steps: [
      { title: "Audit", body: "Your ad accounts, tracking and last 90 days of spend, with a written verdict.", tone: "electric" },
      { title: "Instrument", body: "Conversion events, CAPI, GA4 and CRM wiring live before any budget moves.", tone: "sun" },
      { title: "Test", body: "Three to five angles per audience, with kill and scale thresholds agreed in advance.", tone: "white" },
      { title: "Scale", body: "Winners get fed and creative is refreshed before fatigue sets in.", tone: "lime" },
      { title: "Report", body: "Spend, cost per lead and what changes next, in plain numbers.", tone: "cream" },
    ],
  },
  contact: {
    head: "Let's make your budget *work*.",
    points: ["A written audit of your ad accounts and tracking", "Kill and scale thresholds agreed in advance", "A flat monthly retainer, never a percentage of spend"],
    cta: "Start your campaign",
  },
};
