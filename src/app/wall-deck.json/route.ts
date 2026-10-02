/**
 * The home work wall's whole queue as one static JSON file (/wall-deck.json): every piece of real
 * work the wall may deal, newest first (src/content/wall.ts wallQueue). Kept out of the home page's
 * HTML and RSC payload, which carry only the first paint's pieces and the queue's next few;
 * WallStage fetches this once the page has loaded and settled, before the wall first deals itself.
 * Rotates daily with the pages (layout.tsx revalidate); the client adds what it does not hold yet,
 * by id, so a page and a file regenerated on different days still agree.
 */
import { wallQueue } from "@/content/wall";

export const dynamic = "force-static";
export const revalidate = 86400;

export function GET() {
  return Response.json({ pieces: wallQueue() });
}
