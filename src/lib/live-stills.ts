/**
 * Living stills (founder, 30 Sep 2026, R5; FOUNDER-CHECKLIST H19): which
 * pictures on the site show a page we captured (src/lib/site-captures.ts),
 * so a placement can bring them to life with a LiveSlot
 * (src/components/work-slider/LiveStill.tsx). Server only by convention:
 * work-slides.ts reads every content file.
 *
 * A still pairs with a capture only when it shows that page's first screen
 * on the same device, checked by eye against the capture (2 Oct 2026): the
 * living page then fades in over its own picture with no jump in content.
 * A crop further down a page (Xale's feature grid), a page we have no
 * capture of, or a site that isn't ours never pairs: it stays a still.
 * Device mockups of a captured home page (Skymark's laptop and phone, our
 * design on the live site) pair as a `swap`: the living page takes the
 * mockup's place with a slower crossfade.
 *
 * The gates are captureFor()'s and pageCapture()'s (ZAJEL_LINKABLE, holds):
 * nothing here looks a capture up by hand.
 */
import { caseStudies, type CaseImage } from "@/content/case-studies";
import type { Project } from "@/content/types";
import { cldSrc, media, type MediaKey } from "@/content/media";
import { unpackSrc } from "@/components/work-slider/pack";
import { captureFor, pageCapture, siteProps, type ClientSite } from "@/lib/work-slides";

type Device = "desktop" | "mobile";

/** Where a still's page lives: a case study's site (its home page, or one `page` of it) or a project's store */
type StillOf = { device: Device; swap?: true } & ({ caseStudy: string; page?: string } | { project: string });

/** What a LiveSlot takes: the capture's frame props, and whether it replaces a mockup */
export type LiveStill = { site: ClientSite; swap?: boolean };

/**
 * Stills in /public, by path (looks.ts files, case-study images, local media), beyond the
 * case-study images that carry `live` themselves (studyStills below)
 */
const STILLS: Record<string, StillOf> = {
  // Xale: the home page, and the two pages that rank (the comparison page; the Hyderabad page)
  "/case-studies/xale/xale-home-hero-desktop.webp": { caseStudy: "xale", device: "desktop" },
  "/case-studies/xale/xale-home-hero-mobile.webp": { caseStudy: "xale", device: "mobile" },
  "/case-studies/xale/xale-best-study-abroad-crm-page.webp": { caseStudy: "xale", page: "/best-study-abroad-crm", device: "desktop" },
  "/case-studies/xale/xale-best-study-abroad-crm-page-mobile.webp": { caseStudy: "xale", page: "/best-study-abroad-crm", device: "mobile" },
  "/case-studies/xale/xale-hyderabad-location-page.webp": { caseStudy: "xale", page: "/locations/hyderabad", device: "desktop" },
  // Clarix: the home page on a phone, and the BCA guide that ranks first in our check
  "/case-studies/clarix/clarix-home-mobile.webp": { caseStudy: "clarix", device: "mobile" },
  "/case-studies/clarix/clarix-bca-trivandrum-desktop.webp": { caseStudy: "clarix", page: "/blog/clarix-kerala-best-bca-trivandrum", device: "desktop" },
  // the stores' home pages
  "/work/ecommerce/site-the-healthy-sugar-company-desktop.webp": { project: "healthy-sugar-company-ecommerce", device: "desktop" },
  "/work/ecommerce/site-the-healthy-sugar-company-mobile.webp": { project: "healthy-sugar-company-ecommerce", device: "mobile" },
  "/work/ecommerce/site-furnixr-desktop.webp": { project: "furnixr-ecommerce", device: "desktop" },
  "/work/ecommerce/site-furnixr-mobile.webp": { project: "furnixr-ecommerce", device: "mobile" },
};

/** Cloudinary mockups of a captured home page (our design mockups; the live site is that design) */
const MOCKUPS: Partial<Record<MediaKey, StillOf>> = {
  skymarkLaptop: { project: "skymark-education-website", device: "desktop", swap: true },
  skymarkMobile: { project: "skymark-education-website", device: "mobile", swap: true },
};

/**
 * Every case-study image marked `live` (case-studies.ts CaseImage.live: the content's own pairing of
 * a still with its site's first screen), by its path; the device from the still's shape, as CaseHero
 * reads it. Built once.
 */
let fromStudies: Map<string, StillOf> | null = null;
function studyStills(): Map<string, StillOf> {
  if (fromStudies) return fromStudies;
  const out = new Map<string, StillOf>();
  const walk = (v: unknown) => {
    if (!v || typeof v !== "object") return;
    if (Array.isArray(v)) {
      for (const x of v) walk(x);
      return;
    }
    const o = v as Record<string, unknown>;
    if (typeof o.src === "string" && typeof o.live === "string" && !out.has(o.src)) {
      const w = Number(o.width) || 0;
      const h = Number(o.height) || 0;
      out.set(o.src, { caseStudy: o.live, device: w && h && h > w ? "mobile" : "desktop" });
    }
    for (const k of Object.keys(o)) if (o[k] && typeof o[k] === "object") walk(o[k]);
  };
  for (const cs of caseStudies) walk(cs);
  fromStudies = out;
  return out;
}

function resolve(of: StillOf | undefined): LiveStill | undefined {
  if (!of) return undefined;
  const cap =
    "caseStudy" in of
      ? of.page
        ? pageCapture({ caseStudy: of.caseStudy, page: of.page })
        : captureFor({ caseStudy: of.caseStudy })
      : captureFor({ project: of.project });
  return cap ? { site: siteProps(cap, of.device), ...(of.swap ? { swap: true } : {}) } : undefined;
}

/** The mockups by their delivered address (a feed piece carries the Cloudinary URL, not the key) */
let mockups: Map<string, StillOf> | null = null;
function mockupAt(src: string): StillOf | undefined {
  mockups ??= new Map(Object.entries(MOCKUPS).map(([k, of]) => [cldSrc(media[k as MediaKey]), of as StillOf]));
  return mockups.get(src);
}

/**
 * A still by its address: a /public path, a mockup's Cloudinary URL, or a work slide's packed src
 * (toClient). Undefined when it shows no page we captured.
 */
export function liveStill(src: string): LiveStill | undefined {
  const at = unpackSrc(src);
  return resolve(STILLS[at] ?? studyStills().get(at) ?? mockupAt(at));
}

/** A media item (a local still by its path, or a Cloudinary mockup of a captured site) */
export function liveMedia(key: MediaKey): LiveStill | undefined {
  const item = media[key];
  if (item.kind !== "image") return undefined;
  return item.path.startsWith("/") ? liveStill(item.path) : resolve(MOCKUPS[key]);
}

/**
 * A case-study image: its `live` capture first (the study's own home page, the device from the
 * still's shape, as CaseHero does), then a known still (a guide or a comparison page)
 */
export function liveImage(img: Pick<CaseImage, "src" | "live" | "width" | "height">): LiveStill | undefined {
  if (img.live) {
    const cap = captureFor({ caseStudy: img.live });
    if (cap) return { site: siteProps(cap, img.width && img.height && img.height > img.width ? "mobile" : "desktop") };
  }
  return liveStill(img.src);
}

/** A project's cover (a real still or mockup; concept mockups and reels never pair) */
export function liveProject(p: Pick<Project, "real" | "cover">): LiveStill | undefined {
  if (!p.real || p.cover.type !== "media") return undefined;
  return liveMedia(p.cover.key);
}
