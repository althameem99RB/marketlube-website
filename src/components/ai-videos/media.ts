/**
 * URL helpers for AI video tiles (server-safe, no React).
 * Cloudinary video URLs get a light inline preview (muted-loop friendly:
 * auto format, eco quality, width cap, trimmed, audio stripped) and a
 * first-frame poster; any other URL is used as given.
 */
import type { AiVideo, AiVideoFormat } from "@/content/ai-videos";

const CLD_VIDEO = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\/)(.+)$/;

/** Preview width per format (≈ 2× the largest tile width) */
const WIDTH: Record<AiVideoFormat, number> = { "9:16": 540, "3:4": 600, "1:1": 720, "16:9": 1280 };

/** Seconds of the film used for the hover / in-view preview */
const PREVIEW_SECONDS = 15;

export function previewSrc(v: AiVideo): string | undefined {
  if (!v.src) return undefined;
  const m = v.src.match(CLD_VIDEO);
  if (!m) return v.src;
  return `${m[1]}f_auto:video,q_auto:eco,w_${WIDTH[v.format]},du_${PREVIEW_SECONDS},ac_none/${m[2]}`;
}

/**
 * Poster image. `raw` = already sized at the CDN (render with
 * `unoptimized`), else it goes through the global next/image loader.
 */
export function posterFor(v: AiVideo): { src: string; raw: boolean } | undefined {
  if (v.poster) return { src: v.poster, raw: false };
  const m = v.src?.match(CLD_VIDEO);
  if (!m) return undefined;
  const path = /\.[a-z0-9]{2,4}$/i.test(m[2]) ? m[2].replace(/\.[a-z0-9]{2,4}$/i, ".jpg") : `${m[2]}.jpg`;
  return { src: `${m[1]}so_1,f_auto,q_auto,w_${WIDTH[v.format]}/${path}`, raw: true };
}
