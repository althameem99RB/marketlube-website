/**
 * About — the story. The first paragraph of `aboutStory` is set large as
 * a plain editorial statement; the rest sits beside a natural photograph
 * (an Unsplash placeholder until Marketlube shoots its own team — the
 * caption describes the scene and credits the photographer, never "our
 * team"). Marketlube's own numbers (site.stats, never invented) close it
 * as a flat colour wall.
 * Phones: the lead statement and the numbers stay; the photo and the rest
 * of the story fold under one "Read the full story" row (native <details>,
 * still in the HTML). From sm up the fold is always open and its row is
 * hidden, so tablet/desktop read exactly as before.
 */
import { Reveal } from "@/components/motion/Reveal";
import { Disclosure } from "@/components/ui/Disclosure";
import { OwnNumbers } from "@/components/sections/places/OwnNumbers";
import { PhotoTile } from "@/components/sections/places/PhotoTile";
import type { Photo } from "@/components/sections/places/markets";
import { site } from "@/content/site";
import { HIDE_ROW_FROM_SM } from "./fold";

// Unsplash: Smartworks Coworking — placeholder, replace with a real photo of the team
const MEETING: Photo = {
  src: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2",
  alt: "Colleagues in a bright office listening to a teammate present at a table",
  place: "A planning session",
  credit: "Smartworks Coworking",
  pos: "50% 45%",
};

export function Story({ paragraphs }: { paragraphs: string[] }) {
  const [lead = site.description, ...rest] = paragraphs.filter((p) => p.trim());

  return (
    <section id="story" className="container-x section-y">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <p className="text-[0.875rem] font-medium text-fg-3 lg:col-span-3 lg:pt-3">
          Our story · Calicut, {site.founded}
        </p>
        <Reveal className="lg:col-span-9">
          <p className="max-w-[30ch] text-balance text-[clamp(1.625rem,1.05rem+2.3vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-fg">
            {lead}
          </p>
        </Reveal>
      </div>

      {rest.length > 0 && (
        <Reveal className="mt-4 sm:mt-12 md:mt-16">
          <Disclosure
            variant="more"
            summary="Read the full story"
            summaryOpen="Show less"
            openFrom="sm"
            summaryClassName={HIDE_ROW_FROM_SM}
            contentClassName="pt-4 sm:pt-0"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <PhotoTile
                  photo={MEETING}
                  className="aspect-[3/2]"
                  sizes="(min-width: 1360px) 640px, (min-width: 1024px) 48vw, 100vw"
                />
              </div>
              <div className="lg:col-span-6">
                {rest.map((p, i) => (
                  <p key={i} className="mb-5 max-w-[60ch] leading-relaxed text-fg-2 last:mb-0">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </Disclosure>
        </Reveal>
      )}

      <Reveal className="mt-8 sm:mt-14 md:mt-20">
        <OwnNumbers />
      </Reveal>
    </section>
  );
}
