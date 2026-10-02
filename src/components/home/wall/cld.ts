/**
 * The wall's video URLs, client-safe (no media.ts: its alt text table would
 * ride in the bundle). Same transforms as media.ts cldVideo: a short muted
 * loop, eco quality, sized to the tile.
 */
const CLOUD = "https://res.cloudinary.com/dihhxzfq3";

/** Loop widths offered to WallReel (it picks ≈ rendered width × DPR) */
export const REEL_WIDTHS = [240, 360, 540, 720];

/** A piece's `v`: a Cloudinary path ("v…/x.mp4") gets sized loops; a file ("/ai-videos/x.mp4") plays as it is */
export function reelSources(v: string): { w: number; url: string }[] {
  if (v.startsWith("/") || v.startsWith("http")) return [{ w: 1e4, url: v }];
  return REEL_WIDTHS.map((w) => ({ w, url: `${CLOUD}/video/upload/f_auto:video,q_auto:eco,w_${w},du_10,ac_none/${v}` }));
}
