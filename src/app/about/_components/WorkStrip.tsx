/**
 * About hero film strip: our real work drifting slowly past, newest first
 * (a fresh head rotating daily, src/lib/work-slides.ts), interleaved with
 * flat signal-colour "craft" tiles, the language of the home work wall.
 * Every tile is a frame + a small caption under it (client · craft), small
 * radius, no glass, no shadows; each piece links to its work. Stills only.
 *
 * From lg it drifts at a fixed 32 px/s on the shared drift engine (adding
 * work never speeds it up; the old CSS marquee's fixed 90 s did), pausing
 * under the mouse, on keyboard focus and on its Pause control. Below lg it
 * is a still, swipeable row: at 390 its first picture is the page's LCP,
 * and a slider is never the LCP, so there it is plain hero media (the first
 * two pictures load eagerly). Reduced motion and lite devices: the still row.
 */
import { WorkDrift, type DriftItem, type DriftSlide } from "@/components/work-slider/WorkDrift";
import { C, INK } from "@/components/sections/places/markets";
import { slides, toClient } from "@/lib/work-slides";

/** The five craft words, one after every fourth piece of work */
const WORDS: DriftItem[] = [
  { id: "w:strategy", word: "strategy.", note: "Positioning · media plans", bg: C.lime, fg: INK, ratio: 0.8 },
  { id: "w:film", word: "film.", note: "Reels · product films", bg: C.coral, fg: INK, ratio: 0.8 },
  { id: "w:code", word: "code.", note: "Websites · CRMs · apps", bg: C.cyan, fg: INK, ratio: 0.8 },
  { id: "w:design", word: "design.", note: "Identity · packaging · UI", bg: C.sun, fg: INK, ratio: 0.8 },
  { id: "w:growth", word: "growth.", note: "Meta · Google · SEO", bg: C.green, fg: INK, ratio: 0.8 },
];

export function WorkStrip({ className }: { className?: string }) {
  // with ratios (each slide's width is its height times its clamped ratio); no alt text: each
  // piece is a link whose caption ("Client · craft") already names it (spec ground rule 4)
  const work = slides({}, { salt: "about", head: 6, max: 24, perClient: 2 }).map((s) => toClient(s, { alt: false })) as DriftSlide[];
  const items: DriftItem[] = [];
  let w = 0;
  work.forEach((s, i) => {
    items.push(s);
    if ((i + 1) % 4 === 0 && w < WORDS.length) items.push(WORDS[w++]);
  });

  return (
    <WorkDrift
      items={items}
      variant="row"
      speed={{ lg: 32, base: 24 }}
      height={{ base: 176, sm: 280, lg: 340 }}
      ratioClamp={[0.62, 1.45]}
      gap={{ base: 8, sm: 12 }}
      captions="below"
      links
      label="Selected Marketlube work"
      control="inline"
      caption="Our work, newest first"
      headClassName="container-x"
      from="lg"
      eager={2}
      className={className}
    />
  );
}
