import type { ClientSite } from "@/lib/work-slides";
import type { FrameSite } from "@/components/work-slider/SiteScroll";
import type { PfProject } from "@/content/website-portfolio";

/** A capture's two frames (null when the capture is gated off this build) and its first screens, for posters */
export type PfFrames = {
  desktop: FrameSite | null;
  mobile: ClientSite | null;
  /** the first screen of each, small (public/website-portfolio/wall) */
  poster: { d: string; m: string };
  /** the colour at the top of the page */
  bg: string;
};

export type PfProjectData = PfProject & { frames: PfFrames };

export type PfTile = { src: string; alt: string } | { word: string; tone: "electric" | "sun" | "lime" | "cream" | "white" };

export type PfConcept = { slug: string; label: string; src: string; width: number; height: number };

/** Everything both views draw, built on the server (page.tsx) and passed as plain props */
export type PfData = {
  projects: PfProjectData[];
  xale: PfFrames;
  wall: PfTile[];
  concepts: PfConcept[];
  contact: { whatsapp: string; email: string; phone: string; address: string; web: string };
};
