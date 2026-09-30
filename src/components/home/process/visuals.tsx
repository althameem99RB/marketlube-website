/**
 * Process step visuals — flat colour block + pictures, the same language
 * as the home work wall. Each step pairs one signal colour (its timing set
 * big in ink, like the wall's word tiles) with photos of that kind of work:
 * placeholder photography for the research and planning steps, real
 * Marketlube work for create / launch / scale. A caption under every frame
 * says which is which ("Illustrative photo" vs "Our work: …").
 * Server Component; the reveal is CSS, driven by ProcessTracker.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { media, cldSrc, type MediaKey } from "@/content/media";
import type { ProcessStep } from "./steps";
import s from "./process.module.css";

type Pic = { src: string; alt: string; focus?: string };

const real = (key: MediaKey, focus?: string): Pic => ({ src: cldSrc(media[key]), alt: media[key].alt, focus });

interface StepLook {
  /** Signal colour for the block (ink type on it) */
  colour: string;
  /** Grid layout class (areas: b = block, p1…p3 = pictures) */
  layout: string;
  pics: Pic[];
  caption: string;
}

export const STEP_LOOKS: Record<ProcessStep["id"], StepLook> = {
  discover: {
    colour: "#f1ece2",
    layout: s.lDiscover,
    pics: [
      {
        // Unsplash: Amy Hirschi — placeholder, replace with real photo
        src: "https://images.unsplash.com/photo-1551836022-8b2858c9c69b",
        alt: "Two people going through notes and a laptop at a wooden table",
        focus: "50% 45%",
      },
    ],
    caption: "Illustrative photo",
  },
  strategise: {
    colour: "#ffd23f",
    layout: s.lStrategise,
    pics: [
      {
        // Unsplash: airfocus — placeholder, replace with real photo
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
    pics: [real("kursiiHero", "58% 50%"), real("motoSignage", "70% 50%"), real("teaCup", "50% 50%")],
    caption: "Our work: Kursii, Moto Craze and Tea Today identities",
  },
  launch: {
    colour: "#c6f432",
    layout: s.lLaunch,
    pics: [real("skymarkLaptop", "60% 50%"), real("hilineMobile", "50% 40%")],
    caption: "Our work: the Skymark and Hiline websites",
  },
  scale: {
    colour: "#4cc9ff",
    layout: s.lScale,
    pics: [real("accoundingsDash", "50% 50%")],
    caption: "Our work: a branch accounts dashboard we built",
  },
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

export function StepVisual({ step }: { step: ProcessStep }) {
  const look = STEP_LOOKS[step.id];
  return (
    <figure>
      <div className={`${s.frame} ${look.layout}`}>
        <div className={s.block} style={{ "--c": look.colour } as CSSProperties}>
          <span className={s.word} style={{ "--em": em(step.time).toFixed(2) } as CSSProperties}>
            {step.time}
          </span>
        </div>
        {look.pics.map((p, i) => (
          <div key={p.src} className={s.pic} style={{ gridArea: `p${i + 1}`, "--i": i + 1 } as CSSProperties}>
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
      </div>
      <figcaption className="mt-3 text-[0.75rem] text-fg-3">{look.caption}</figcaption>
    </figure>
  );
}
