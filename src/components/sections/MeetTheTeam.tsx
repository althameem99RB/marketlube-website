/**
 * Meet the team: the people behind the work, at Onam 2026. Used on /about
 * (after the crafts; the home's "Meet the team" link lands here, #team) and
 * on /careers (before the openings). Text on the left (kicker, heading, one
 * line, a quiet link the page passes in: "How to apply", the openings'
 * open-application index, from both pages); on the right a
 * pile of three tilted prints on a flat sun block that you drag, flick or
 * "Next" through (<TeamDeck>): the Onam reel (muted in view, its own sound
 * toggle), the group around the pookalam and the candid with Maveli.
 * Phones: the pile sits centred under the text.
 * Honest by construction: the captions come from src/content/films.ts and
 * say only what the pictures show (no names, head counts, quotes or
 * "office"). Server-rendered text; the photos load lazily and the reel
 * loads nothing until the pile is a viewport away.
 */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { C } from "@/components/sections/places/markets";
import { TeamDeck, type DeckCard } from "@/components/sections/TeamDeck";
import { siteFilm } from "@/components/film/film-items";
import { onamPhotos, onamReel } from "@/content/films";

const CARDS: DeckCard[] = [
  {
    kind: "film",
    id: onamReel.id,
    caption: `${onamReel.seconds} seconds of Onam: Maveli, the dancing, the games`,
    film: { id: onamReel.id, title: onamReel.title, wide: onamReel.wide },
    // "Watch full screen": the reel in the film viewer, with its music
    viewer: siteFilm(onamReel, { title: "Onam 2026 with the team", line: "Maveli, the sadya, the dancing and the games" }),
  },
  { kind: "photo", id: "pookalam", caption: onamPhotos.pookalam.caption, photo: onamPhotos.pookalam },
  { kind: "photo", id: "maveli", caption: onamPhotos.maveli.caption, photo: onamPhotos.maveli },
];

export function MeetTheTeam({ link }: { link: { href: string; label: string } }) {
  return (
    <section id="team" aria-label="Meet the team" className="container-x section-y overflow-x-clip border-t border-line">
      <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-5">
          <p className="text-[0.875rem] font-medium text-fg-3">Meet the team</p>
          <SplitHeading className="mt-3 max-w-[12ch] text-display-l text-fg">
            The people behind <span className="text-fg-3">the work.</span>
          </SplitHeading>
          <p className="mt-4 max-w-[40ch] leading-relaxed text-fg-2 max-sm:text-[0.9375rem] md:mt-6">
            Onam 2026 with the team: the pookalam, Maveli&apos;s visit, the dancing and the games.
          </p>
          <Link
            href={link.href}
            className="group mt-3 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-fg transition-colors duration-hover ease-hover hover:text-[#ffd23f] md:mt-5"
          >
            {link.label}
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-hover-move ease-hover group-hover:translate-x-1"
            />
          </Link>
        </div>

        <Reveal className="lg:col-span-7">
          <TeamDeck cards={CARDS} label="Onam 2026 with the team: a reel and two photos" tone={C.sun} />
        </Reveal>
      </div>
    </section>
  );
}
