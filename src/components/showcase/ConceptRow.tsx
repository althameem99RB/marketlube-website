/**
 * Concept stores: a compact row of proposals, each tagged "Concept". A tile
 * is either a placeholder Unsplash photo or a flat colour composition (the
 * storefront's line + a big wordmark). Tiles aren't links (there are no
 * concept pages yet), so they have no hover effect. Phones and tablets get a
 * swipe row; desktop shows all six across.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { conceptStores, type ConceptStore } from "@/content/showcase/ecommerce";
import s from "./showcase.module.css";

/** Wordmark size in cqw of the tile: the longest word fills about 80% of the width */
function wordSize(word: string) {
  const longest = Math.max(...word.split(" ").map((w) => w.length), 2);
  return `${Math.min(30, 140 / longest).toFixed(2)}cqw`;
}

function ConceptTile({ c }: { c: ConceptStore }) {
  const style = { "--c": c.color, "--c-ink": c.ink } as CSSProperties;
  return (
    <li className={s.concept} style={style}>
      <div className={s.cArt}>
        <span className={s.tag}>Concept</span>
        {c.art.kind === "photo" ? (
          <Image
            src={c.art.src}
            alt={c.art.alt}
            fill
            sizes="(min-width: 1280px) 210px, (min-width: 900px) 27vw, (min-width: 640px) 38vw, 60vw"
            style={{ objectPosition: c.art.position ?? "center" }}
          />
        ) : (
          <span aria-hidden>
            <span className={s.cTagline}>{c.art.tagline}</span>
            <span className={s.cWord} style={{ fontSize: wordSize(c.art.word) }}>
              {c.art.word}
            </span>
          </span>
        )}
      </div>
      <h4 className={s.cName}>{c.name}</h4>
      <p className={s.cLine}>{c.line}</p>
      <p className={s.cMeta}>
        <span aria-hidden className={s.cSwatch} />
        <span>
          {c.market} · {c.platform}
        </span>
      </p>
    </li>
  );
}

export function ConceptRow({ id = "concept-stores" }: { id?: string }) {
  // no concepts (the live site): no heading, no note, no empty rail
  if (!conceptStores.length) return null;
  const titleId = `${id}-title`;
  return (
    <div className={s.concepts}>
      <div className={s.conceptHead}>
        <h3 id={titleId} className={s.conceptTitle}>
          Concept stores
        </h3>
        <p className={s.conceptNote}>
          Proposals that show how we&rsquo;d approach a category. They aren&rsquo;t client work, and the
          photos are Unsplash placeholders.
        </p>
      </div>
      <div role="region" aria-labelledby={titleId} tabIndex={0} className={s.rail}>
        <Reveal as="ul" stagger={0.06} className={s.railList}>
          {conceptStores.map((c) => (
            <ConceptTile key={c.slug} c={c} />
          ))}
        </Reveal>
      </div>
    </div>
  );
}
