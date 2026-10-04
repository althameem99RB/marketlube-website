/**
 * "Watch the full film": the whole film, with sound, on this page (Bosq's
 * chair films), under its tile's caption. A plain link to the MP4 carrying
 * the film viewer's data (film-link.ts, the tile's own link props): without
 * JS or with a modifier key it opens the file in a new tab; a plain click
 * opens it in the site-wide film viewer (FilmViewer.tsx), which plays it
 * with sound at once, keeps the previews behind it paused and steps through
 * the chapter's other films. Server-rendered; flat and plain: an ink chip
 * and an underlined line in the mat's ink. Hovers settle in 150 ms.
 */
import { Play } from "lucide-react";
import type { FilmLinkProps } from "@/components/film/film-link";
import { cn } from "@/lib/cn";
import s from "./reels.module.css";

export function FullFilm({
  link,
  title,
  length,
  className,
}: {
  /** the tile's film link (the whole film, with sound) */
  link: FilmLinkProps;
  title: string;
  /** "0:22" */
  length: string;
  className?: string;
}) {
  return (
    <a
      {...link}
      className={cn(s.full, className)}
      aria-label={`Watch the full film, ${title}, ${length}, with sound`}
    >
      <span aria-hidden className={s.fullChip}>
        <Play fill="currentColor" strokeWidth={0} />
      </span>
      <span className={s.fullText}>Watch the full film, with sound</span>
    </a>
  );
}
