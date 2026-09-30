/**
 * Careers — life at Marketlube. Renders `perks` from company.ts (falls
 * back to the company values while perks is empty; hidden when both
 * are). Editorial and plain: the statement, then a natural photograph
 * (Unsplash placeholder, captioned by subject — never "our team") beside
 * the perks as hairline rows. No cards, icons or spotlight.
 */
import type { Step } from "@/content/types";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { PhotoTile } from "@/components/sections/places/PhotoTile";
import type { Photo } from "@/components/sections/places/markets";

// Unsplash: Nirmal Rajendharkumar — placeholder, replace with a real photo of the office
const DRAWING: Photo = {
  src: "https://images.unsplash.com/photo-1574856049959-d3134a3e592f",
  alt: "A designer drawing at a desk beneath a wall pinned with references and sketches",
  place: "A wall of references",
  credit: "Nirmal Rajendharkumar",
  pos: "50% 45%",
};

export function Culture({ perks, values }: { perks: Step[]; values: Step[] }) {
  const items = perks.length ? perks : values;
  if (!items.length) return null;

  return (
    <section className="container-x section-y">
      <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
        <SplitHeading className="max-w-[12ch] text-display-l text-fg lg:col-span-7">
          Craft and numbers. <span className="text-fg-3">Same room.</span>
        </SplitHeading>
        <p className="max-w-[44ch] leading-relaxed text-fg-2 lg:col-span-5 lg:justify-self-end">
          {perks.length
            ? "Real briefs for brands across Kerala and the Gulf, and a team that pushes each other's work further. Here's what comes with the seat."
            : "Real briefs for brands across Kerala and the Gulf, and a team that pushes each other's work further. The principles we work by:"}
        </p>
      </div>

      <div className="mt-10 grid gap-x-10 gap-y-10 md:mt-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <PhotoTile
            photo={DRAWING}
            className="aspect-[4/3] lg:aspect-[4/5]"
            sizes="(min-width: 1360px) 540px, (min-width: 1024px) 40vw, 100vw"
          />
        </Reveal>
        <Reveal as="ul" stagger={0.06} className="grid content-start gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
          {items.map((p, i) => (
            <li key={p.title} className={i === 0 ? "border-t border-[#c6f432] pt-5" : "border-t border-line-2 pt-5"}>
              <h3 className="text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-fg md:text-[1.375rem]">
                {p.title}
              </h3>
              <p className="mt-2 max-w-[48ch] text-[0.9375rem] leading-relaxed text-fg-2">{p.body}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
