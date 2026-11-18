/**
 * The portfolio's wall: columns of the sites' first screens, with a few solid word tiles between them, drifting up
 * and down on a slant (the PDF cover's wall, alive). CSS only: each column's track holds its tiles twice and slides
 * by half its height, forever; reduced motion holds it still. Decorative (aria-hidden): the sites are described
 * where they are shown properly. Used by the landing hero, the cover slide and the closing block.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import type { PfTile } from "./types";

export function Wall({
  tiles,
  cols = 4,
  className,
  sizes = "(min-width: 768px) 340px, 180px",
  speed = 1,
}: {
  tiles: PfTile[];
  cols?: number;
  className?: string;
  /** the tile's CSS width */
  sizes?: string;
  /** 1 = the hero's pace; higher is slower */
  speed?: number;
}) {
  const columns: PfTile[][] = Array.from({ length: cols }, () => []);
  tiles.forEach((t, i) => columns[i % cols].push(t));
  return (
    <div className={cn("pf-wall", className)} aria-hidden>
      <div className="pf-wall-in">
        {columns.map((col, ci) => (
          <div
            key={ci}
            className="pf-wall-col"
            data-down={ci % 2 === 1 ? "" : undefined}
            style={{ "--pf-dur": `${(64 + ci * 11) * speed}s`, "--pf-off": `${-(ci * 17) * speed}s` } as CSSProperties}
          >
            <div className="pf-wall-track">
              {[0, 1].map((copy) =>
                col.map((t, i) =>
                  "word" in t ? (
                    <div key={`${copy}-${i}`} className={cn("pf-wall-tile pf-wall-word", `pf-t-${t.tone}`)}>
                      <span>{t.word}</span>
                    </div>
                  ) : (
                    <div key={`${copy}-${i}`} className="pf-wall-tile">
                      <Image src={t.src} alt="" width={800} height={500} sizes={sizes} loading="lazy" fetchPriority="low" />
                    </div>
                  ),
                ),
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
