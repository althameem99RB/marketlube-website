/**
 * A labelled sample screen (push 25, IT plan §16 and §17.6; the founder, 8
 * Oct 2026: "create some good ai accounting software images, place it on a
 * mac as mockup, because cant publish our design or contents"): an image
 * of a screen designed for the page with made-up data, set in a flat frame
 * drawn here, with its caption always visible under it.
 *
 * - `frame` "mac": a flat laptop (a dark bezel, a flat base, no reflection,
 *   no gradient, no glow) around a 16:10 screen (2880 × 1800).
 * - "phone": a flat phone (the plain dark phone of the Tejori profile
 *   mockup, scripts/agent-tools/phone-mockup) around a portrait screen.
 * - "mac+phone": the laptop with `src`, and a phone for each of `phones`
 *   standing side by side over its right side, a small gap between them so
 *   neither screen is cut off; with no `phones`, `src` is the whole scene
 *   with its frames drawn in the render, shown as it is.
 *
 * Its <figure> carries data-sample="true": the SEO lint fails a sample
 * figure whose <img> alt doesn't start "Sample screen:" or whose
 * <figcaption> lacks "Sample screen" (scripts/lib/it-lint.mjs), so the
 * label can't be dropped by a content edit. The caption is the same on
 * every sample, so it is marked data-lint-template and the sibling pages'
 * overlap check leaves it out.
 *
 * `placement` "hero": the hero's art slot (its picture loads with the
 * page; it is sized so the hero text stays the largest thing in the first
 * screen, the LCP: IT plan §8.13). "proof": under "Work that proves it.",
 * loaded lazily. Server component, no client JavaScript. Never on a case
 * study, a work slider or a share card.
 */
import Image from "next/image";
import type { SampleArt } from "@/content/types";
import { cn } from "@/lib/cn";

/** The caption every sample carries (IT plan §17.6; Critic, proof 1, 2 and 18) */
export const SAMPLE_CAPTION =
  "Sample screen with made-up data, designed for this page. Not a client's system, and not one of our own products.";

/** A sample's alt text starts with this, then says what the screen shows */
export const SAMPLE_ALT_PREFIX = "Sample screen:";

const SIZE: Record<SampleArt["frame"], [number, number]> = {
  mac: [2880, 1800],
  "mac+phone": [2880, 1800],
  phone: [1170, 2532],
};

/** Display widths of the figure by placement (the hero's art slot is wider than the proof section's column) */
const WIDTH = {
  hero: { cls: "max-w-[1040px]", sizes: "(min-width: 1200px) 1040px, (min-width: 768px) 86vw, 82vw" },
  proof: { cls: "max-w-[960px]", sizes: "(min-width: 1120px) 960px, (min-width: 768px) 86vw, 92vw" },
} as const;

/** A flat laptop: dark bezel round the screen, a flat base a little wider than the lid, all inside the figure's box */
function Mac({ src, alt, sizes, eager, ratio }: { src: string; alt: string; sizes: string; eager: boolean; ratio: string }) {
  return (
    <div className="relative">
      <div className="px-[4.5%]">
        <div className="relative rounded-t-[clamp(8px,1.6vw,20px)] rounded-b-[4px] bg-[#0e0e10] px-[2.2%] pb-[3.1%] pt-[2.2%] shadow-[inset_0_0_0_1px_#2c2d33]">
          <span aria-hidden className="absolute left-1/2 top-[0.8%] size-[0.45%] min-h-[3px] min-w-[3px] -translate-x-1/2 rounded-full bg-[#26272c]" />
          <div className="relative overflow-hidden rounded-[3px] bg-white" style={{ aspectRatio: ratio }}>
            <Image src={src} alt={alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className="object-cover object-top" />
          </div>
        </div>
      </div>
      {/* the base: one flat bar with its notch, no shine */}
      <div aria-hidden className="relative h-[clamp(7px,1.4vw,18px)] rounded-b-[clamp(5px,1.1vw,14px)] rounded-t-[2px] bg-[#c9ccd2]">
        <span className="absolute left-1/2 top-0 h-[40%] w-[14%] -translate-x-1/2 rounded-b-[6px] bg-[#aeb2b9]" />
      </div>
    </div>
  );
}

/** A flat phone: thin dark edge, black bezel, the island; the screen fills it from the top */
function Phone({ src, alt, sizes, eager, className }: { src: string; alt: string; sizes: string; eager: boolean; className?: string }) {
  return (
    <div className={cn("relative aspect-[486/1008] rounded-[16%/7.7%] bg-[#1c1d20] p-[1%]", className)}>
      <div className="relative h-full w-full rounded-[15%/7.2%] bg-[#050506] p-[2.7%]">
        <div className="relative h-full w-full overflow-hidden rounded-[12.5%/6%] bg-white">
          <Image src={src} alt={alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className="object-cover object-top" />
        </div>
        <span aria-hidden className="absolute left-1/2 top-[2.4%] h-[4.2%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

export function SampleScreen({
  sample,
  placement = sample.placement,
  className,
}: {
  sample: SampleArt;
  placement?: SampleArt["placement"];
  className?: string;
}) {
  const [w, h] = sample.width && sample.height ? [sample.width, sample.height] : SIZE[sample.frame];
  const width = WIDTH[placement];
  const eager = placement === "hero";
  const phones = sample.frame === "mac+phone" ? (sample.phones ?? []).slice(0, 2) : [];

  let art;
  if (sample.frame === "phone") {
    art = (
      <div className="mx-auto w-[min(46%,300px)]">
        <Phone src={sample.src} alt={sample.alt} sizes="(min-width: 768px) 300px, 46vw" eager={eager} />
      </div>
    );
  } else if (sample.frame === "mac+phone" && !phones.length) {
    // the whole scene in one picture, its frames drawn in the render
    art = (
      <div className="relative overflow-hidden rounded-[10px]" style={{ aspectRatio: `${w} / ${h}` }}>
        <Image src={sample.src} alt={sample.alt} fill sizes={width.sizes} loading={eager ? "eager" : "lazy"} className="object-contain" />
      </div>
    );
  } else {
    // the laptop, and over its right side up to two phones side by side, bottom-aligned inside the figure's box (the
    // first phone rightmost; they don't overlap, so neither screen is cut off; the phones repeat what the alt text
    // already says, so they carry none)
    art = (
      <div className="relative">
        <div className={phones.length ? "w-[84%]" : undefined}>
          <Mac src={sample.src} alt={sample.alt} sizes={width.sizes} eager={eager} ratio={`${w} / ${h}`} />
        </div>
        {[...phones.entries()].reverse().map(([i, src]) => (
          <Phone
            key={src}
            src={src}
            alt=""
            sizes="(min-width: 1200px) 180px, 17vw"
            eager={eager}
            className={cn("absolute bottom-0 w-[17%]", i === 0 ? "right-0" : "right-[18.5%]")}
          />
        ))}
      </div>
    );
  }

  return (
    <figure data-sample="true" className={cn("w-full", width.cls, className)}>
      {art}
      <figcaption data-lint-template="" className="mt-3 max-w-[64ch] text-[0.8125rem] leading-snug text-fg-3 md:mt-4">
        {sample.caption}
      </figcaption>
    </figure>
  );
}
