"use client";
/**
 * The proposal's product tour on screen (TourSection in ProposalSections)
 * for a proposal whose kit has no film object (kits.tsx; the Kuwait
 * proposal's tour plays in FilmPlayer): the film itself (`tour.src`) with
 * its poster, controls on, muted and inline, loading only its metadata
 * until it is played.
 *
 * The film and its poster are recorded apart from the page (the tour stage,
 * src/app/dev/proposal-tour) and land in public/proposals/. Until they do,
 * or if the film ever fails to load, the box keeps its size and says the
 * tour is coming, pointing to the sample screens, instead of showing a dead
 * player. A film that failed before hydration (a 404 answers fast) has
 * already set `error`, so the check runs once on mount and then on the
 * element's own error event. The film is `src` on the video itself, not a
 * <source>, so its failure reaches the video element.
 */
import { useEffect, useRef, useState } from "react";

export function TourPlayer({
  src,
  poster,
  label,
  describedBy,
  screensHref,
}: {
  src: string;
  poster: string;
  /** The film's accessible name */
  label: string;
  describedBy?: string;
  /** Where the sample screens are on the page, when it has them */
  screensHref?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const fail = () => setFailed(true);
    if (v.error) fail();
    v.addEventListener("error", fail);
    return () => v.removeEventListener("error", fail);
  }, []);

  if (failed)
    return (
      <div className="absolute inset-0 grid place-items-center p-6 text-center">
        <div>
          <p className="text-h4 font-semibold text-fg">The tour video is coming soon.</p>
          {screensHref && (
            <a
              href={screensHref}
              className="group/lk mt-3 inline-flex min-h-11 items-center gap-1.5 text-[1rem] font-medium text-fg underline decoration-line-3 underline-offset-[5px] transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300"
            >
              Until then, see the sample screens
              <span aria-hidden className="inline-block transition-transform duration-hover-move ease-hover group-hover/lk:translate-y-0.5">
                ↓
              </span>
            </a>
          )}
        </div>
      </div>
    );

  return (
    <video
      ref={ref}
      className="absolute inset-0 size-full object-contain"
      src={src}
      poster={poster}
      controls
      muted
      playsInline
      preload="metadata"
      aria-label={label}
      aria-describedby={describedBy}
    />
  );
}
