/**
 * Pieces both views of a portfolio draw: the wall of work, a project's details, the client tiles, the closing card's
 * price or points. Presentational only (no hooks), so the landing page (server) and the slides (client) share them.
 * The look is the website portfolio's (src/app/website-portfolio/portfolio.css) with the kit's additions (kit.css).
 */
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ElementType } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Checks, toneClass } from "@/app/website-portfolio/_components/parts";
import { cn } from "@/lib/cn";
import type { Portfolio } from "@/content/portfolios/types";
import type { PkProjectData, PkWallTile } from "./types";

export { Checks, toneClass };

const WALL_SIZE = { wide: [800, 500], tall: [450, 800], square: [640, 800] } as const;

/**
 * The wall: columns of the work's own pictures with a few solid word tiles between them, drifting on a slant
 * (the website portfolio's wall, with tall tiles for films and near-square ones for posts). CSS only; decorative.
 */
export function Wall({
  tiles,
  shape,
  cols = 4,
  className,
  sizes = "(min-width: 768px) 340px, 180px",
  speed = 1,
}: {
  tiles: PkWallTile[];
  shape: Portfolio["cover"]["wall"];
  cols?: number;
  className?: string;
  sizes?: string;
  speed?: number;
}) {
  const columns: PkWallTile[][] = Array.from({ length: cols }, () => []);
  tiles.forEach((t, i) => columns[i % cols].push(t));
  const [w, h] = WALL_SIZE[shape];
  return (
    <div className={cn("pf-wall pk-wall", className)} data-shape={shape} aria-hidden>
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
                      <Image src={t.src} alt="" width={w} height={h} sizes={sizes} loading="lazy" fetchPriority="low" />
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

/** A project's details: what it is, what we made, a result or its highlights, where to read more */
export function ProjectInfo({ p, heading = "h3" }: { p: PkProjectData; heading?: ElementType }) {
  const H = heading;
  return (
    <>
      <div className="pf-info-top">
        <p className="pf-kind" data-pf-in="rise">
          {p.kind}
        </p>
        <H className="pf-name" data-pf-in="rise">
          {p.name}
        </H>
        <p className="pf-line" data-pf-in="rise">
          {p.line}
        </p>
        {p.made.length > 0 && (
          <div className="pf-built" data-pf-in="rise">
            <p className="pf-built-h">{p.madeLabel ?? "What we made"}</p>
            <ul>
              {p.made.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="pf-info-foot">
        {p.result ? (
          <div className="pf-result" data-pf-in="rise">
            <p className="pf-rv">{p.result.value}</p>
            <p className="pf-rl">{p.result.label}</p>
            <p className="pf-rn">{p.result.note}</p>
          </div>
        ) : p.highlights ? (
          <Checks items={p.highlights} />
        ) : null}
        {p.fine && (
          <p className="pf-fine" data-pf-in="rise">
            {p.fine}
          </p>
        )}
        {p.links && p.links.length > 0 && (
          <p className="pf-links" data-pf-in="rise">
            {p.links.map((l) =>
              l.external ? (
                <a key={l.href} href={l.href} target="_blank" rel="noopener" className="pf-domain">
                  <span>{l.label}</span>
                  <ArrowUpRight aria-hidden />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <Link key={l.href} href={l.href} className="pf-more">
                  <span>{l.label}</span>
                  <ArrowRight aria-hidden />
                </Link>
              ),
            )}
          </p>
        )}
      </div>
    </>
  );
}

const TILE_TONES = ["sun", "white", "lime", "cream", "surf"] as const;
/** The colour of the nth client tile: the signal colours in turn, never two alike side by side */
export const tileTone = (i: number) => TILE_TONES[i % TILE_TONES.length];

/** The closing card's price (a published one) or, without one, what the first call covers */
export function Offer({ contact }: { contact: Portfolio["contact"] }) {
  if (contact.price) {
    const { k, value, tax, note } = contact.price;
    return (
      <div className="pf-price" data-pf-in="rise">
        <p className="pf-price-k">{k}</p>
        <p className="pf-price-v">
          {value} {tax && <span>{tax}</span>}
        </p>
        <p className="pf-price-n">{note}</p>
      </div>
    );
  }
  return contact.points ? <Checks items={contact.points} className="pk-points" /> : null;
}
