/**
 * The wall's video URLs, client-safe (no media.ts: its alt text table would
 * ride in the bundle). Every moving piece is a file in /public, played as it
 * is; a source that went with Cloudinary (src/lib/gone-media.ts) has no reel.
 */
import { isGone } from "@/lib/gone-media";

/** A piece's `v`: a file ("/ai-videos/x.mp4") plays as it is; a lost film gets no reel and the tile keeps its picture */
export function reelSources(v: string): { w: number; url: string }[] {
  if (isGone(v)) return [];
  return [{ w: 1e4, url: v }];
}
