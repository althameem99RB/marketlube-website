/**
 * SaaS explainer videos: the 13 short motion videos Marketlube made for
 * Xale CRM (built by the team behind Marketlube; made by Xale Private
 * Limited), the portfolio of /services/saas-explainer-videos (founder,
 * 4 Oct 2026). One list feeds that page's showcase (#videos) and its
 * VideoObjects, the hero walls that play them (the SaaS and AI automation
 * pages, looks.ts `motion` pictures) and the Xale case study's "Product
 * videos" chapter, so ids, captions and ?film= links match everywhere.
 *
 * Honesty rules:
 * - Designed motion graphics made from Xale's own screens (assets report,
 *   4 Oct 2026): no generated footage, so no "AI-made" label. Whether the
 *   English voice is an AI voice is an open founder question
 *   (FOUNDER-CHECKLIST, Release 16): until it is answered nothing is
 *   labelled and nothing is claimed either way.
 * - The names and numbers on screen are demo data (founder, 4 Oct 2026:
 *   "numbers are not real. they are just product videos"), so nothing is
 *   blurred. Figures inside the videos (the "42 hours" statistic, the
 *   monthly call and lead counts in "Why a CRM just for education") are
 *   Xale's own: our copy never restates them.
 * - No face, no child, no person in any frame (checked frame by frame,
 *   assets report §1).
 *
 * Files (encoded 4 Oct 2026; never the 1080 × 1350 masters, which stay out
 * of the repo): public/saas-videos/<id>.mp4 is the muted 544 × 680 preview,
 * <id>.webp the 1080 × 1350 poster (next/image writes the widths), <id>.jpg
 * the same frame for VideoObject thumbnailUrl, <id>.en.vtt the captions,
 * and full/<id>.mp4 the whole film with sound at 720 × 900 (the film
 * viewer's copy and VideoObject contentUrl). Lengths measured with ffprobe.
 *
 * The three films for colleges, upskilling academies and schools (founder,
 * 18 Oct 2026, from docs/drafts/Xale_11 to Xale_13) are 4:3 landscape: an
 * 8-second muted 720 × 540 preview starting on the poster frame (the opening
 * question, as the other posters are hook lines), a 1440 × 1080 poster and
 * the whole film at 960 × 720 with sound. Same rules: designed motion
 * graphics from Xale's screens, demo data, no face; captions from the
 * voice-over (Parakeet, checked against the words on screen).
 */
import type { CaseReel } from "@/content/case-studies";

/**
 * The day these films first go public on marketlube.in (VideoObject
 * uploadDate, the Xale case study's `modified`): release 16's deploy day.
 * The files carry no date of their own. If the deploy lands on another day,
 * change this one constant before it ships.
 */
export const GO_LIVE = "2026-10-05";

/** The same, for the three films for colleges, academies and schools: their deploy day (change it if they ship later) */
export const SEGMENTS_GO_LIVE = "2026-10-18";

/** Who the films were made for: first in the film viewer's line ("Xale CRM · AI feature demo · 0:33") */
export const SAAS_VIDEO_CLIENT = "Xale CRM";

export interface SaasVideo extends CaseReel {
  /** Stable: the ?film= value, the VideoObject @id and the file names */
  id: string;
  /** VideoObject description: what the film shows, unique per film */
  description: string;
  /** The poster as a JPEG (VideoObject thumbnailUrl) */
  thumb: string;
  full: NonNullable<CaseReel["full"]>;
}

/** The muted preview's pixel size; the posters share its 4:5 ratio */
const PREVIEW = { width: 544, height: 680 } as const;
/** The whole film's pixel size (720 on the short side, as every film the viewer plays) */
const FULL = { width: 720, height: 900 } as const;
/** The 4:3 films' preview and whole film (720 on the short side too); their posters are 1440 × 1080 */
const PREVIEW_WIDE = { width: 720, height: 540 } as const;
const FULL_WIDE = { width: 960, height: 720 } as const;

const DIR = "/saas-videos";
const BY = "A SaaS explainer video by Marketlube for Xale CRM.";

/** "0:33" from 32.6 seconds */
const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, "0")}`;

function film(
  id: string,
  seconds: number,
  kind: string,
  rest: Pick<SaasVideo, "title" | "caption" | "alt" | "description">,
  opts: { wide?: boolean; uploadDate?: string } = {},
): SaasVideo {
  return {
    id,
    src: `${DIR}/${id}.mp4`,
    poster: `${DIR}/${id}.webp`,
    thumb: `${DIR}/${id}.jpg`,
    ...(opts.wide ? PREVIEW_WIDE : PREVIEW),
    meta: `${kind} · ${clock(seconds)}`,
    full: {
      src: `${DIR}/full/${id}.mp4`,
      seconds,
      ...(opts.wide ? FULL_WIDE : FULL),
      uploadDate: opts.uploadDate ?? GO_LIVE,
      captions: `${DIR}/${id}.en.vtt`,
    },
    ...rest,
  };
}

/**
 * Display order: an AI film first, the hook ads and feature explainers mixed, the positioning film and the tour,
 * then the three 4:3 films for colleges, academies and schools (their own row on wide screens)
 */
export const saasVideos: SaasVideo[] = [
  film("xale-call-audit-ai", 32.6, "AI feature demo", {
    title: "Call reports, then just ask Xale AI",
    caption: "Calls, connect rate and talk time per counsellor, then Xale AI answering questions about the team, asked by voice.",
    alt: "Xale AI answering “Who made the most calls this week?” with a counsellor's call count and connect rate",
    description: `Call reports for a study abroad team (calls, connect rate and talk time per counsellor), then Xale AI answering questions about the team, asked by voice, with Malayalam and English options. ${BY}`,
  }),
  film("xale-ads-never-the-problem", 19.8, "Hook ad", {
    title: "The leads came in. Nobody called.",
    caption: "Enquiries from Meta, WhatsApp and the website sit unopened, until Xale hands each one to a counsellor with a follow-up.",
    alt: "“Nobody called them back in time.” over three unopened lead cards",
    description: `A hook ad about lead leakage: enquiries from a Meta form, WhatsApp and the website go unanswered, then Xale pulls every channel into one pipeline and assigns each lead to a counsellor with a follow-up. ${BY}`,
  }),
  film("xale-whatsapp-automation", 25.533, "Feature explainer", {
    title: "WhatsApp updates, sent for you",
    caption: "A counsellor marks an offer letter received once, and Xale tells the student on WhatsApp and email by itself.",
    alt: "A WhatsApp message telling a student their offer letter is here, marked delivered, beside an opened email",
    description: `WhatsApp automation in Xale CRM: a counsellor updates an application once and Xale messages the student on WhatsApp and email automatically. ${BY}`,
  }),
  film("xale-numbers-you-can-open", 15.033, "AI feature demo", {
    title: "Numbers you can open",
    caption: "Tap an overdue count to see the leads behind it, or ask Xale AI by voice, in Malayalam or English.",
    alt: "“Or just ask Xale AI.” with a spoken question, a bar chart and a Malayalam and English switch",
    description: `Reports in Xale CRM: tap a number to open the leads behind it, or ask Xale AI a question by voice in Malayalam or English and get the answer as a chart. ${BY}`,
  }),
  // "Speed to lead", never the ad's own "42 hours": that figure is a third-party study Xale quotes, unchecked by us
  film("xale-42-hours", 18.867, "Hook ad", {
    title: "Speed to lead",
    caption: "A slow-reply hook, then a new Meta lead routed to a counsellor the second it lands.",
    alt: "“42 hours.” beside a Lead waiting label",
    description: `A hook ad about reply speed: a statistic on how long businesses take to answer new leads, then Xale routing a Meta lead to a counsellor with a call reminder within seconds. ${BY}`,
  }),
  film("xale-one-student-three-people", 18.3, "Feature explainer", {
    title: "One student, three people",
    caption: "A telecaller, a counsellor and a visa officer share one student, and each keeps a separate follow-up date.",
    alt: "“One student. Three people.” with telecaller, counsellor and visa officer chips",
    description: `Role-based follow-ups in Xale CRM: a telecaller, a counsellor and a visa officer working on one student each keep their own follow-up, so nobody overwrites anyone. ${BY}`,
  }),
  film("xale-staff-whatsapp-group", 21.4, "Feature explainer", {
    title: "Out of the staff WhatsApp group",
    caption: "A staff group lost in voice notes and “check above” replies, then team chat inside each student's file.",
    alt: "A busy staff WhatsApp group with hundreds of unread messages",
    description: `Team chat in Xale CRM: conversations about a student move out of a crowded staff WhatsApp group and into the student's own file, with notes, voice notes and documents. ${BY}`,
  }),
  film("xale-three-universities", 17.9, "Feature explainer", {
    title: "One student, three universities",
    caption: "One student applying in three countries counts once: one lead, three applications, each with its own stage and owner.",
    alt: "“In Xale: one student, three applications.” with three application cards",
    description: `Applications in Xale CRM: one student applying to universities in Canada, the UK and Australia is one lead with three deals, each with its own stage, owner and payments. ${BY}`,
  }),
  film("xale-why-niche", 26.567, "Positioning film", {
    title: "Why a CRM just for education",
    caption: "Why a study abroad consultancy needs its own CRM: many people on one student, parallel tracks, branch-level access.",
    alt: "“Many people. Parallel tracks. Branch-level access.” on a light background",
    description: `Why Xale is built only for education: many staff on one student, loan, visa and interview tracks side by side, and branches that see only their own students. ${BY}`,
  }),
  film("xale-product-tour", 58.533, "Product tour", {
    title: "Xale product tour",
    caption: "A one-minute walk through the app on demo data: dashboard, follow-ups, pipeline, WhatsApp inbox, automations, call analytics and reports.",
    alt: "The Xale CRM dashboard with total leads, verified leads, conversions and a leads trend chart",
    description:
      "A one-minute tour of Xale CRM, recorded on the app with demo data: dashboard, follow-ups, the leads pipeline, role follow-ups, the WhatsApp inbox, automations, call analytics, team performance and reports. A product tour by Marketlube for Xale CRM.",
  }),
  film(
    "xale-college-admissions",
    42.433,
    "Explainer for colleges",
    {
      title: "One student, every course",
      caption: "A college with dozens of courses: every course a student picks becomes its own application, with documents and campuses tracked.",
      alt: "“Running admissions for a college with dozens of courses?” on a white background",
      description: `Xale CRM for colleges: each course a student applies for becomes its own application with its own stage, counsellors, admissions and finance work the same lead with their own access, required documents are tracked at every stage, and branch-wise views show where every campus stands. ${BY}`,
    },
    { wide: true, uploadDate: SEGMENTS_GO_LIVE },
  ),
  film(
    "xale-upskilling-academies",
    42.567,
    "Explainer for academies",
    {
      title: "Fuller batches, less chasing",
      caption: "Meta leads tagged and assigned, demo attendees followed up, Xale AI calling in Malayalam or English, and what every admission cost.",
      alt: "“Your ads bring in hundreds of leads. So why are batches half empty?” on a white background",
      description: `Xale CRM for upskilling academies: Meta leads land tagged by campaign and assigned, demo classes and webinars get their own pipeline, courses run in batches as seats fill, Xale AI calls new leads in Malayalam or English, WhatsApp follow-ups go out on their own, and campaign reports show what every admission cost. ${BY}`,
    },
    { wide: true, uploadDate: SEGMENTS_GO_LIVE },
  ),
  film(
    "xale-schools-admissions",
    40.533,
    "Explainer for schools",
    {
      title: "Every enquiry answered",
      caption: "Admission season at a school: enquiries from every channel assigned, follow-ups on one screen, calls recorded, admissions live.",
      alt: "“Hundreds of parents are calling. Who's calling them back?” on a white background",
      description: `Xale CRM for schools in admission season: enquiries from WhatsApp, calls, walk-ins and the website land in one place, assigned to the right branch and counsellor, with follow-ups on one screen, recorded calls, and admissions by branch, counsellor and source, live. ${BY}`,
    },
    { wide: true, uploadDate: SEGMENTS_GO_LIVE },
  ),
];

/** A 4:3 film (its own row of three on wide screens) */
export const isWideFilm = (v: SaasVideo) => v.width > v.height;

/** One film by id (the build fails on an unknown id) */
export function saasVideo(id: string): SaasVideo {
  const v = saasVideos.find((x) => x.id === id);
  if (!v) throw new Error(`saas-videos: no film "${id}"`);
  return v;
}
