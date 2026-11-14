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
