/**
 * Video edits: the showcase behind /video-edits. Reels we cut from our
 * clients' own shoots: grade, cut on the beat, captions, motion graphics
 * and sound. Same shape as the AI films (AiVideo, src/content/ai-videos.ts),
 * so the same gallery, tiles and film viewer play them; `edit: true` keeps
 * the viewer's "AI-made" label off and says "cut from the client's own
 * shoot" in each VideoObject.
 *
 * Founder, 12 Nov 2026: "take best videos and post on our website", with the
 * eight below picked as our strongest client edits (client permission is the
 * founder's call). Files: muted 12 s preview and WebP poster in
 * /public/video-edits/, the whole film with sound in /public/video-edits/full/
 * (the AI films' recipe: docs/research/ai-videos.md). `date` is the day the
 * final edit was exported (the file's own date), never made up; `length` is the
 * film's measured running time.
 *
 * Honesty rules: `client` is the brand plainly shown in the film; `brief`
 * says only what the film itself says or shows.
 */
import type { AiVideo } from "@/content/ai-videos";

const preview = (id: string) => `/video-edits/${id}.mp4`;
const poster = (id: string) => `/video-edits/${id}.webp`;
const full = (id: string) => `/video-edits/full/${id}.mp4`;

function edit(v: Omit<AiVideo, "format" | "category" | "placeholder" | "edit" | "src" | "poster" | "film">): AiVideo {
  return { ...v, format: "9:16", category: "reel-edit", placeholder: false, edit: true, src: preview(v.id), poster: poster(v.id), film: full(v.id) };
}

export const videoEdits: AiVideo[] = [
  // Founder, 18 Nov 2026: "post these video to marketlube, saying brands we
  // worked with iGads, since igads is a great brand". Three iGads reels with
  // the presenter Niha (files "igads - Niha V1/V2/V3", exported 18 Nov): V3
  // in English, V2 in Malayalam, V1 the short unboxing. iGads also joins the
  // home page's client strip (src/content/company.ts `clients`).
  edit({
    id: "igads-visit-before-your-next-iphone",
    title: "Visit iGads before your next iPhone",
    brief: "Up to 20% off the iPhone Duo and iPhone 18 Pro series, plus MacBooks, Apple Watches and AirPods, with Bajaj EMI options, at iGads stores in Calicut, Kochi, Trivandrum, Bangalore and Mangalore.",
    client: "iGads",
    industry: "retail-ecommerce",
    length: 59,
    date: "2026-11-18",
  }),
  edit({
    id: "igads-iphone-offer-malayalam",
    title: "Up to 20% off the new iPhones",
    brief: "The iPhone Duo and iPhone 18 Pro at up to 20% off, with Bajaj EMI options, at iGads stores, in Malayalam.",
    client: "iGads",
    industry: "retail-ecommerce",
    length: 53,
    date: "2026-11-18",
  }),
  edit({
    id: "igads-iphone-18-unboxing",
    title: "Just got my new iPhone 18",
    brief: "A short unboxing: a new iPhone 18 from iGads, out of the bag and the box.",
    client: "iGads",
    industry: "retail-ecommerce",
    length: 34,
    date: "2026-11-18",
  }),
  // Founder, 17 Nov 2026: "publish all latest version video our website".
  // The latest cut of each film (Drill Shore held back for more edits,
  // Poratta's funding call held back for its open compliance question).
  edit({
    id: "iod-graphic-design-portfolio",
    title: "No portfolio, no job",
    brief: "Why a graphic designer needs real projects and a portfolio, and a 3-month hands-on course in Kasaragod with mentors, internship and placement support.",
    client: "IOD",
    industry: "education",
    length: 53,
    date: "2026-11-17",
  }),
  edit({
    id: "am-car-rentals-nri-self-drive",
    title: "Coming home this vacation?",
    brief: "Self-drive monthly rentals for NRIs home on vacation, from hatchbacks to 7-seaters, with delivery and pickup at the airport.",
    client: "AM Car Rentals",
    industry: "automotive",
    length: 63,
    date: "2026-11-17",
  }),
  edit({
    id: "ats-solar-pm-surya-ghar",
    title: "Solar at home",
    brief: "Rooftop solar with a subsidy of up to ₹78,000, EMI options and Waaree, Adani and TATA Power panels.",
    client: "ATS Technologies",
    length: 46,
    date: "2026-11-16",
  }),
  edit({
    id: "aaryavikshana-hr-services",
    title: "We manage HR, you grow",
    brief: "HR management for businesses: payroll, leave and attendance, employee records, PF, ESI, TDS and professional tax.",
    client: "Aaryavikshana",
    length: 71,
    date: "2026-11-16",
  }),
  edit({
    id: "bexfolio-online-batch",
    title: "A new online batch",
    brief: "A trading course's new online batch, with mentors of 7+ years' experience, in Malayalam.",
    client: "BexFolio",
    industry: "education",
    length: 59,
    date: "2026-11-16",
  }),
  edit({
    id: "sts-safari-travel-tours",
    title: "Your trusted travel partner",
    brief: "Air tickets, visas, hotels, holiday packages and Umrah at the best B2B and B2C rates, from Kuthuparamba, Kannur.",
    client: "STS Safari Travel and Tours",
    industry: "hotels-tourism",
    length: 52,
    date: "2026-11-14",
  }),
  edit({
    id: "actionclub-voice-note",
    title: "Post a voice note, get a worker",
    brief: "An app to find skilled workers nearby: post a voice note and they call you. Install free.",
    client: "ActionClub",
    length: 53,
    date: "2026-11-14",
  }),
  edit({
    id: "career-guru-guidance-session",
    title: "The right course, the right career",
    brief: "Career guidance sessions with Jalil M.S: a scientific assessment, 27 years of experience and 1 million beneficiaries.",
    client: "Career Guru",
    industry: "education",
    length: 53,
    date: "2026-11-14",
  }),
  edit({
    id: "hdfc-life-saksham",
    title: "Finished Plus Two? There's an opportunity",
    brief: "HDFC Life's Saksham opportunity: a professional work environment and performance-linked incentives for eligible performers, recruiting in Kochi.",
    client: "HDFC Life",
    length: 54,
    date: "2026-11-14",
  }),
  // Founder, 14 Nov 2026: LEADS Networking Academy's Plus Two film (v3, the
  // grade he picked, exported 12 Nov) published here as its archive copy.
  edit({
    id: "leads-plus-two-network-engineering",
    title: "Plus Two done. What next?",
    brief: "After Plus Two, start an IT career in network engineering in a few months, with no coding, in Malayalam.",
    client: "LEADS Networking Academy",
    industry: "education",
    length: 41,
    date: "2026-11-12",
  }),
  // Founder, 13 Nov 2026: Ishqat Events' final cut (the 4K film without the
  // corner logo, exported 12 Nov) published here as its archive copy.
  edit({
    id: "ishqat-events-dream-event",
    title: "Your dream event in Dubai",
    brief: "Weddings, corporate events and entertainment in Dubai, with decor, AV, photography and catering.",
    client: "Ishqat Events",
    length: 62,
    date: "2026-11-12",
  }),
  edit({
    id: "eye-pupil-property-care",
    title: "Your home, looked after",
    brief: "Weekly inspections and monthly cleaning for your home, in Malayalam.",
    client: "Eye Pupil",
    industry: "real-estate",
    length: 53,
    date: "2026-10-31",
  }),
  edit({
    id: "galaxy-bus-visa-change",
    title: "Bus visa change, explained",
    brief: "How the UAE to Oman bus visa change works, with stay, food and Wi-Fi.",
    client: "Galaxy Holidays",
    industry: "hotels-tourism",
    length: 40,
    date: "2026-10-16",
  }),
  edit({
    id: "virtual-chanakya-working-professionals",
    title: "Without quitting your job",
    brief: "15 to 18 months of structured coaching for working professionals.",
    client: "Virtual Chanakya",
    industry: "education",
    length: 50,
    date: "2026-10-17",
  }),
  edit({
    id: "zealous-rush-3-online",
    title: "Rush 3.0 Online",
    brief: "An exam-prep batch for 10th, +1 and +2 students, with past papers.",
    client: "Zealous Learning",
    industry: "education",
    length: 40,
    date: "2026-10-24",
  }),
  edit({
    id: "fineapple-uae-business",
    title: "Start your UAE business",
    brief: "A UAE business licence package from AED 11,999.",
    client: "Fineapple",
    length: 35,
    date: "2026-10-17",
  }),
  edit({
    id: "safe-agent-new-office",
    title: "Our new office",
    brief: "A real-estate agency's new office in Khalidiya, Abu Dhabi: buy, rent, lease.",
    client: "Safe Agent Real Estate",
    industry: "real-estate",
    length: 48,
    date: "2026-10-27",
  }),
  edit({
    id: "europe-study-centre-lithuania",
    title: "Study in Lithuania",
    brief: "Admission with 60% marks, even without IELTS, and a high visa success rate.",
    client: "Europe Study Centre",
    industry: "education",
    length: 45,
    date: "2026-10-17",
  }),
  edit({
    id: "vona-interior-design",
    title: "Design something like this",
    brief: "An interior design programme: space planning, client presentations, many tools.",
    client: "VONA School of Design",
    industry: "education",
    length: 69,
    date: "2026-10-19",
  }),
];
