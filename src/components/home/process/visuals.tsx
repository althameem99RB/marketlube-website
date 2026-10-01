/**
 * Process step visuals: a flat colour block + pictures, the language of
 * the home work wall. Each step pairs one signal colour (its timing set
 * big in ink, like the wall's word tiles) with pictures of that kind of
 * work. Research and planning have no real work to show, so they keep a
 * placeholder photo captioned "Illustrative photo" (never faked). Create,
 * Launch and Scale show our real work, chosen by rule and moving calmly
 * (docs/progress/work-slider-spec.md 4.3):
 *   Create  three relay cells: identities, packaging, social and films,
 *           newest first (one cell changes at a time)
 *   Launch  a website we built scrolling in the big cell, the same page on a
 *           phone beside it, in step (lg); below lg a relay of website stills
 *   Scale   one relay cell: dashboards, platforms, ads and search results
 * The captions under the frames are static; the chips on the pictures name
 * each client. The story's one Pause control is not in any figure (a
 * figure is named by its caption alone): ProcessStory puts it beside the
 * story's button, in the sticky column from lg. Server Component: the
 * reveal is CSS (ProcessTracker), the movers are client leaves.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import type { ClientSite } from "@/lib/work-slides";
import type { LayerSlide } from "@/components/work-slider/relay";
import { RelayCell } from "@/components/work-slider/RelayCell";
import { SiteScrollGroup } from "@/components/work-slider/SiteScrollGroup";
import { SiteScrollMirror, SiteScrollSequence } from "@/components/work-slider/SiteScrollSequence";
import { cn } from "@/lib/cn";
import type { ProcessStep } from "./steps";
import s from "./process.module.css";

type Pic = { src: string; alt: string; focus?: string };

interface StepLook {
  /** Signal colour for the block (ink type on it) */
  colour: string;
  /** Grid layout class (areas: b = block, p1…p3 = pictures) */
  layout: string;
  /** Placeholder photos (research and planning only) */
  pics?: Pic[];
  caption: string;
}

export const STEP_LOOKS: Record<ProcessStep["id"], StepLook> = {
  discover: {
    colour: "#f1ece2",
    layout: s.lDiscover,
    pics: [
      {
        // Unsplash photo-1454165804606-c3d57bc86b40 (photographer unverified). Placeholder, replace with a
        // real photo. Not the Amy Hirschi desk photo: /services/it-support, ui-ux-design and
        // app-development use that one, so the home never repeats a service page's stock photo.
        src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
        alt: "Hands going through printed notes and charts between two laptops",
        focus: "60% 50%",
      },
    ],
    caption: "Illustrative photo",
  },
  strategise: {
    colour: "#ffd23f",
    layout: s.lStrategise,
    pics: [
      {
        // Unsplash: airfocus. Placeholder, replace with a real photo
        src: "https://images.unsplash.com/photo-1590402494587-44b71d7772f6",
        alt: "Two people planning a project on a wall of sticky notes",
        focus: "50% 40%",
      },
    ],
    caption: "Illustrative photo",
  },
  create: {
    colour: "#ff5b4a",
    layout: s.lCreate,
    caption: "Our work: identities, packaging, social and films, newest first",
  },
  launch: {
    colour: "#c6f432",
    layout: s.lLaunch,
    caption: "Our work: websites we built, on a desktop and a phone",
  },
  scale: {
    colour: "#4cc9ff",
    layout: s.lScale,
    caption: "Our work: dashboards, platforms, ads and search results",
  },
};

/** What the moving steps show, chosen on the server (ProcessStory) */
export type ProcessFeeds = {
  /** the wide top cell, then the two small ones */
  create: [LayerSlide[], LayerSlide[], LayerSlide[]];
  scale: LayerSlide[];
  launch: {
    /** desktop captures for the big cell, and the same sites on a phone for the small one (lg) */
    desktop: ClientSite[];
    mobile: ClientSite[];
    /** below lg: website stills for the big cell, one still for the small one */
    stills: LayerSlide[];
    phone?: LayerSlide;
  };
};

/**
 * next/image sizes: first picture is the big one (⅔ of the frame); the rest
 * are small cells. Below lg the frame is a rail card (≈ 76vw on phones,
 * ≈ 50vw from sm), so the big picture renders at ≈ 52vw / 34vw.
 */
const SIZES = [
  "(min-width: 1024px) 38vw, (min-width: 640px) 34vw, 52vw",
  "(min-width: 1024px) 18vw, (min-width: 640px) 17vw, 26vw",
  "(min-width: 1024px) 18vw, (min-width: 640px) 17vw, 26vw",
];
/** Launch at lg: the desktop page fills the big cell, the phone page the small one */
const LAUNCH_SIZES = ["(min-width: 1024px) 38vw, 1px", "(min-width: 1024px) 18vw, 1px"];

/**
 * Generous Poppins SemiBold advance of the timing word, in em (sizes it to
 * its block). Deliberately over-estimates (measured: "Ongoing" 4.03 vs
 * 4.18 here, "Go-live" 3.41 vs 3.54) so a word never touches the edge.
 */
const em = (word: string) =>
  [...word].reduce(
    (sum, ch) => sum + (/[WMmw]/.test(ch) ? 0.95 : /[A-Z]/.test(ch) ? 0.78 : /[\s\-il1.,:;'!|]/.test(ch) ? 0.3 : 0.62),
    0,
  );

const cell = (i: number) => ({ gridArea: `p${i + 1}`, "--i": i + 1 }) as CSSProperties;

export function StepVisual({ step, feeds }: { step: ProcessStep; feeds: ProcessFeeds }) {
  const look = STEP_LOOKS[step.id];
  return (
    <figure>
      <div className={`${s.frame} ${look.layout}`}>
        <div className={s.block} style={{ "--c": look.colour } as CSSProperties}>
          <span className={s.word} style={{ "--em": em(step.time).toFixed(2) } as CSSProperties}>
            {step.time}
          </span>
        </div>
        {look.pics?.map((p, i) => (
          <div key={p.src} className={s.pic} style={cell(i)}>
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes={SIZES[i] ?? SIZES[1]}
              className={s.img}
              style={{ objectPosition: p.focus }}
            />
          </div>
        ))}

        {step.id === "create" &&
          feeds.create.map(
            (list, i) =>
              list.length > 0 && (
                <div key={i} className={s.pic} style={cell(i)}>
                  <span className={s.mover}>
                    <RelayCell slides={list} sizes={SIZES[i]} direction="left" narrow="up" decorative />
                  </span>
                </div>
              ),
          )}

        {step.id === "launch" && (
          <SiteScrollGroup mode="sync">
            <div className={s.pic} style={cell(0)}>
              {/* lg: the site we launched, scrolling */}
              {feeds.launch.desktop.length > 0 && (
                <span className={cn(s.mover, s.wideOnly)}>
                  <SiteScrollSequence
                    id="launch"
                    sites={feeds.launch.desktop}
                    sizes={LAUNCH_SIZES[0]}
                    aspect="fill"
                    frame="bare"
                  />
                </span>
              )}
              {/* below lg (a swipe-rail card): website stills, sliding up */}
              <span className={cn(s.mover, s.narrowOnly)}>
                <RelayCell slides={feeds.launch.stills} sizes={SIZES[0]} direction="up" decorative />
              </span>
            </div>
            <div className={s.pic} style={cell(1)}>
              {feeds.launch.mobile.length > 0 && (
                <span className={cn(s.mover, s.wideOnly)}>
                  <SiteScrollMirror of="launch" sites={feeds.launch.mobile} sizes={LAUNCH_SIZES[1]} aspect="fill" frame="bare" />
                </span>
              )}
              {feeds.launch.phone && (
                <span className={cn(s.mover, s.narrowOnly)}>
                  <RelayCell slides={[feeds.launch.phone]} sizes={SIZES[1]} decorative chip={false} />
                </span>
              )}
            </div>
          </SiteScrollGroup>
        )}

        {step.id === "scale" && feeds.scale.length > 0 && (
          <div className={s.pic} style={cell(0)}>
            <span className={s.mover}>
              <RelayCell slides={feeds.scale} sizes={SIZES[0]} direction="up" decorative />
            </span>
          </div>
        )}
      </div>
      {/* the caption names the figure; the story's one Pause sits beside its button (ProcessStory) */}
      <figcaption className="mt-3 flex min-h-5 items-center text-[0.75rem] text-fg-3">{look.caption}</figcaption>
    </figure>
  );
}
