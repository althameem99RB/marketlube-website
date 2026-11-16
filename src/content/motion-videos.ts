/**
 * Motion videos: motion graphics our team animated in code (type, solid colour
 * blocks and the screens of websites we built; no footage, not AI-generated),
 * shown on /videos under their own heading and the "Motion videos" pill.
 * Same shape as the AI films (AiVideo, src/content/ai-videos.ts), so the same
 * gallery, tiles and film viewer play them; `motion: true` keeps the viewer's
 * "AI-made" label off.
 *
 * Founder, 16 Nov 2026: "can you also publish these video to our all video
 * page, and in which sortable under motion videos." The four are Marketlube's
 * own ads from that day (projects ~/marketlube-video/ml-website-reel and
 * ml-question-reels). Files: a muted preview (the first 12 s, or the whole
 * film when shorter) and a WebP poster (frame 0, the hook) in
 * /public/motion-videos/, the whole film with sound in
 * /public/motion-videos/full/ (the AI films' recipe: docs/research/ai-videos.md).
 * `date` is the day the film was exported; `length` its measured running time.
 *
 * Honesty rule: `brief` says only what the film itself says or shows.
 */
import type { AiVideo } from "@/content/ai-videos";

const preview = (id: string) => `/motion-videos/${id}.mp4`;
const poster = (id: string) => `/motion-videos/${id}.webp`;
const full = (id: string) => `/motion-videos/full/${id}.mp4`;

function motion(v: Omit<AiVideo, "format" | "category" | "placeholder" | "motion" | "src" | "poster" | "film">): AiVideo {
  return { ...v, format: "9:16", category: "motion", placeholder: false, motion: true, src: preview(v.id), poster: poster(v.id), film: full(v.id) };
}

export const motionVideos: AiVideo[] = [
  motion({
    id: "get-your-website-done",
    title: "Get your website done",
    brief: "Websites we built, on a moving wall, then rank on AI and page one.",
    length: 17,
    date: "2026-11-16",
  }),
  motion({
    id: "website-on-page-one",
    title: "Need a website on page one?",
    brief: "A website that ranks on the first page of Google, from ₹49,999 + GST.",
    length: 10,
    date: "2026-11-16",
  }),
  motion({
    id: "website-ai-notices",
    title: "Want a website AI notices?",
    brief: "A website that gets noticed by AI search, from ₹49,999 + GST.",
    length: 10,
    date: "2026-11-16",
  }),
  motion({
    id: "page-one-or-ai",
    title: "Page one, or noticed by AI?",
    brief: "Google's first page or AI search: Marketlube can get it done.",
    length: 10,
    date: "2026-11-16",
  }),
];
