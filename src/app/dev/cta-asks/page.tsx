/**
 * Dev-only prototype of the closing card's asking tile (work-slider spec,
 * founder request H16). Since the build (30 Sep 2026) the page opens on the
 * shipped card (CTABand + AskTile); the prototypes stay below for comparison. Two motion concepts on the real card layout, for
 * side-by-side review and the 8 s recordings in the spec:
 *   ?c=roll  masked vertical roll (odometer): the whole phrase rolls up a cell
 *   ?c=rise  per-letter staggered rise through line masks (SplitHeading's language)
 * Tuning: ?hold=1900&dur=460 (ms). noindex; 404s on every production build
 * (src/app/dev/layout.tsx).
 */
import type { Metadata } from "next";
import Image from "next/image";
import { media, cldSrc } from "@/content/media";
import { AskProto, type AskPhrase } from "./AskProto";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Asking tile prototype",
  robots: { index: false, follow: false },
};

/** Poppins 600 advance widths in em, measured in Chrome (canvas, 1000 px) on 30 Sep 2026 */
const ADV: Record<string, number> = {
  a: 0.678, b: 0.678, c: 0.602, d: 0.678, e: 0.617, f: 0.345, g: 0.678, h: 0.661, i: 0.278, j: 0.278,
  k: 0.584, l: 0.278, m: 1.048, n: 0.661, o: 0.638, p: 0.678, q: 0.678, r: 0.404, s: 0.545, t: 0.388,
  u: 0.661, v: 0.599, w: 0.844, x: 0.54, y: 0.605, z: 0.483, " ": 0.238, "?": 0.538, ".": 0.26, "/": 0.486,
};
const TRACK = -0.05;
const lineEm = (s: string) => [...s].reduce((sum, ch) => sum + (ADV[ch] ?? 0.62) + TRACK, 0);

/** The curated lines ("\n" = line break), as the spec's cta-asks.ts would hold them */
const TEXTS = [
  "hi.",
  "need\nvideos?",
  "seo?",
  "a new\nwebsite?",
  "a brand?",
  "ads that\npay back?",
  "an online\nstore?",
  "packaging?",
  "social\nmedia?",
  "a crm?",
  "ai\nvideos?",
  "an app?",
  "ui/ux\ndesign?",
  "custom\nsoftware?",
  "a helpdesk?",
];

/** Fit each phrase to the tile with container units: widest line ≤ 84% of the width, lines ≤ 78% of the height */
function phrase(text: string): AskPhrase {
  const lines = text.split("\n");
  const em = Math.max(...lines.map(lineEm));
  const byW = 84 / em;
  const byH = 78 / (lines.length * 0.92);
  return { text: lines.join(" "), lines, size: `min(${byH.toFixed(2)}cqh, ${Math.min(byW, 70).toFixed(2)}cqw)` };
}

export default async function AsksPrototype({
  searchParams,
}: {
  searchParams: Promise<{ c?: string; hold?: string; dur?: string; exit?: string }>;
}) {
  const q = await searchParams;
  const concept = q.c === "roll" ? "roll" : "rise";
  const hold = Number(q.hold) || 1900;
  const dur = Number(q.dur) || 460;
  const exit = q.exit === "rise" ? "rise" : "fade";
  const phrases = TEXTS.map(phrase);

  return (
    <main className="min-h-svh bg-bg pt-24 pb-24">
      {/* The shipped card (src/components/sections/CTABand.tsx + AskTile.tsx), then the prototypes it was chosen from */}
      <p className="container-wide mb-4 text-[0.8125rem] text-fg-3">Shipped · CTABand with the real AskTile</p>
      <CTABand
        eyebrow="Work with Marketlube"
        title="Tell us what you're growing."
        lead="Send a brief and a strategist replies within one working day with the channels, the budget and the first 90 days."
      />
      <section className="container-wide">
        <p className="mb-4 text-[0.8125rem] text-fg-3">
          Prototype · asking tile · concept <strong className="text-fg">{concept}</strong>
          {concept === "rise" ? ` (exit: ${exit})` : ""} · hold {hold} ms · transition {dur} ms
        </p>
        <div
          data-cta
          className="grid overflow-hidden rounded-panel bg-[#f1ece2] text-[#0b0d12] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
        >
          <div className="flex flex-col px-6 pb-8 pt-9 sm:px-10 sm:pb-10 sm:pt-12 lg:px-14 lg:pb-12 lg:pt-16 xl:px-16">
            <p className="flex items-center gap-2.5 text-[0.8125rem] font-medium text-[#0b0d12]/65">
              <span aria-hidden className="size-2 bg-[#280cf2]" />
              Work with Marketlube
            </p>
            <h2 className="mt-5 max-w-[14ch] text-balance text-[clamp(2.25rem,1.4rem+3.4vw,4.5rem)] font-semibold leading-[1] tracking-[-0.045em]">
              Tell us what you&rsquo;re growing.
            </h2>
            <p className="mt-6 max-w-[46ch] text-pretty text-lead text-[#0b0d12]/72">
              Send a brief and a strategist replies within one working day with the channels, the budget and the first
              90 days.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <span className="inline-flex h-13 items-center rounded-pill bg-[#0b0d12] px-7 text-[1rem] font-medium text-[#f1ece2]">
                Start a project →
              </span>
            </div>
            <div aria-hidden className="min-h-10 flex-1" />
            <p className="border-t border-[#0b0d12]/12 pt-5 text-[0.9375rem] font-medium leading-snug">
              Every rupee you spend with us has to earn its keep.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 p-2 pt-0 sm:gap-2.5 sm:p-2.5 sm:pt-0 lg:grid-cols-2 lg:grid-rows-2 lg:pt-2.5">
            <div className="relative aspect-square overflow-hidden rounded-media bg-[#e4ddd0] sm:aspect-[3/4] lg:row-span-2 lg:aspect-auto">
              <Image src={cldSrc(media.kursiiHero)} alt="" fill sizes="280px" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-media bg-[#ff6b2c] sm:aspect-[3/4] lg:aspect-auto">
              <Image src={cldSrc(media.teaCup)} alt="" fill sizes="280px" className="object-cover" />
            </div>
            <AskProto
              concept={concept}
              phrases={phrases}
              hold={hold}
              dur={dur}
              exit={exit}
              className="aspect-square sm:aspect-[3/4] lg:aspect-auto"
            />
          </div>
        </div>

        {/* The phone tile row as specified (two squares in a 358 px card: asking tile + work), and a portrait md tile */}
        <div className="mt-8 flex items-start gap-6">
          <div className="w-[358px]">
            <div className="grid grid-cols-2 gap-2 rounded-panel bg-[#f1ece2] p-2">
              <AskProto concept={concept} phrases={phrases} hold={hold} dur={dur} exit={exit} className="aspect-square" />
              <div className="relative aspect-square overflow-hidden rounded-media bg-[#e4ddd0]">
                <Image src={cldSrc(media.teaCup)} alt="" fill sizes="180px" className="object-cover" />
              </div>
            </div>
            <p className="mt-2 text-[0.75rem] text-fg-3">phone row, 358 px card (two 167 px squares)</p>
          </div>
          <div className="w-[230px]">
            <AskProto concept={concept} phrases={phrases} hold={hold} dur={dur} exit={exit} className="aspect-[3/4]" />
            <p className="mt-2 text-[0.75rem] text-fg-3">230 × 307 (md)</p>
          </div>
        </div>
      </section>
    </main>
  );
}
