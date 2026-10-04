/**
 * "Watch" on a film frame: a white pill (a real, labelled link: Tab, Enter,
 * a screen reader) and the whole frame under it as a second, unlabelled
 * link for the pointer (aria-hidden, out of the tab order), both opening
 * the film in the film viewer (film-link.ts). Without JS they open the MP4
 * in a new tab. For frames whose own job is the film: a /work cover reel,
 * a gallery reel. Flat: a solid white pill, lime on hover, 44 px tall on
 * touch screens (36 px with a mouse from md). No hooks, so server and
 * client components can both render it; the parent is a sized, relative
 * frame.
 */
import { Play } from "lucide-react";
import { filmLink, type FilmItem } from "./film-link";
import { cn } from "@/lib/cn";

export function FilmWatch({
  film,
  set,
  label,
  text = "Watch",
  className,
}: {
  film: FilmItem;
  /** the viewer's set: the page's films */
  set: string;
  /** what is being watched, for the pill's accessible name ("Watch with sound: …", no sound claim for a silent cut) */
  label: string;
  /** the pill's words, starting "Watch" (just that on small tiles) */
  text?: string;
  /** where the pill sits (default: bottom left) */
  className?: string;
}) {
  const link = filmLink(film, set);
  // a silent cut never promises sound, in its words or its name
  const words = film.sound === false ? text.replace(/,? with sound$/, "") : text;
  const name = film.sound === false || /with sound/.test(words) ? words : `${words} with sound`;
  return (
    <>
      <a {...link} tabIndex={-1} aria-hidden className="absolute inset-0 z-[1]" />
      <a
        {...link}
        aria-label={`${name}: ${label}`}
        className={cn(
          "absolute bottom-3 left-3 z-[2] inline-flex h-11 items-center gap-1.5 rounded-pill bg-white px-4 text-[0.8125rem] font-medium text-[#0b0d12] transition-[background-color,scale] duration-hover ease-hover hover:bg-[#c6f432] active:scale-[0.97] md:bottom-4 md:left-4 md:px-3.5 md:pointer-fine:h-9",
          className,
        )}
      >
        <Play aria-hidden className="size-3.5 fill-current" strokeWidth={0} />
        {words}
      </a>
    </>
  );
}
