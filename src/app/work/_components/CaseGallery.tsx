/**
 * Case-study gallery (Server Component) — mixed ratios, nothing cropped.
 * Pictures are grouped into justified rows: every item keeps its own
 * aspect ratio and a row's items share one height (flex-grow = ratio), so
 * a square brand board, a landscape site and three vertical reels can sit
 * together like prints on a wall. Rows of narrow pieces are capped in
 * height and centred (never by a sliver: a row the cap would leave within
 * a tenth of the width runs full width); a single cinematic piece runs
 * full width.
 * Phones (< 768): a 2-column grid per row — landscape pieces full width,
 * portrait and square pieces two-up (dense packing keeps pairs together; a
 * square with no partner runs full width, a lone portrait sits centred at
 * half width). md up: the justified rows above, unchanged.
 * Films rest on a poster and play on request (<ReelPlayer>), one at a time;
 * "Watch" (or a press on the frame) opens the whole film, with its sound,
 * in the film viewer, the page's films one set.
 */
import type { CSSProperties } from "react";
import type { Art as ArtValue, MockVariant } from "@/content/types";
import { cldVideo, hasFilm, isGoneItem, media } from "@/content/media";
import { Media } from "@/components/ui/Media";
import { MockArt } from "@/components/art/MockArt";
import { ReelPlayer } from "@/app/work/_components/Reel";
import { posterSrc } from "@/app/work/_components/project-meta";
import { mediaFilm } from "@/components/film/film-items";
import { cn } from "@/lib/cn";

/** Width ÷ height a code-drawn mockup is framed at in the gallery */
const MOCK_RATIO: Record<MockVariant, number> = {
  browser: 1.5,
  storefront: 1.5,
  dashboard: 1.5,
  ads: 1.4,
  video: 1.6,
  phone: 0.8,
  phones: 1.2,
  brand: 1.2,
  packaging: 1.2,
  social: 1,
};

const MOCK_LABEL: Record<MockVariant, string> = {
  browser: "website",
  storefront: "online store",
  dashboard: "dashboard",
  ads: "ad set",
  video: "film frame",
  phone: "app screen",
  phones: "app screens",
  brand: "identity board",
  packaging: "packaging",
  social: "social grid",
};

interface Piece {
  art: ArtValue;
  r: number;
}

/** Phone layout of one piece: "full" (both columns), "half", or "solo" (centred half) */
type PhoneSpan = "full" | "half" | "solo";

function phoneSpans(row: Piece[]): PhoneSpan[] {
  if (row.length === 1) return [row[0].r < 0.9 ? "solo" : "full"];
  const spans: PhoneSpan[] = row.map((p) => (p.r < 1.25 ? "half" : "full"));
  const halves = spans.flatMap((sp, i) => (sp === "half" ? [i] : []));
  if (halves.length % 2 === 1) {
    // an odd one out: a square runs full width, a portrait stays half, centred
    const square = [...halves].reverse().find((i) => row[i].r >= 0.9);
    if (square !== undefined) spans[square] = "full";
    else spans[halves[halves.length - 1]] = "solo";
  }
  return spans;
}

const PHONE_SPAN: Record<PhoneSpan, string> = {
  full: "col-span-2",
  half: "col-span-1",
  solo: "col-span-2 mx-auto w-[calc(50%-0.375rem)] md:mx-0 md:w-auto",
};

/** Max row height (rem) for rows that would otherwise grow too tall */
const ROW_H = 38;

function ratioOf(art: ArtValue) {
  if (art.type === "mock") return MOCK_RATIO[art.variant] ?? 1.3;
  return Math.min(Math.max(media[art.key].ratio, 0.5), 2.4);
}

function packRows(arts: ArtValue[]): Piece[][] {
  const rows: Piece[][] = [];
  let row: Piece[] = [];
  let sum = 0;
  for (const art of arts) {
    const r = ratioOf(art);
    // a cinematic piece gets its own full-width row
    if (r >= 1.7) {
      if (row.length) rows.push(row);
      rows.push([{ art, r }]);
      row = [];
      sum = 0;
      continue;
    }
    row.push({ art, r });
    sum += r;
    if (sum >= 2.1 || row.length === 3) {
      rows.push(row);
      row = [];
      sum = 0;
    }
  }
  if (row.length) {
    // a lonely short tail joins the previous row when that stays sensible
    const prev = rows.at(-1);
    const prevSum = prev?.reduce((n, p) => n + p.r, 0) ?? 0;
    if (prev && prev.length + row.length <= 3 && prevSum + sum <= 3.4 && prevSum < 1.7) prev.push(...row);
    else rows.push(row);
  }
  return rows;
}

export function CaseGallery({ arts, title, concept }: { arts: ArtValue[]; title: string; concept: boolean }) {
  if (!arts.length) return null;
  const rows = packRows(arts);

  return (
    <div className="flex flex-col gap-6 md:gap-10">
      {rows.map((row, ri) => {
        const sum = row.reduce((n, p) => n + p.r, 0);
        const single = row.length === 1 && row[0].r >= 1.7;
        const gaps = (row.length - 1) * 1.25;
        // The height cap centres a row only when that leaves at least a tenth of the width free, so
        // it reads as deliberate. A row it would inset by a sliver (two squares: 22 px a side at
        // 1440) runs edge to edge like the rows above: min(100%, max(cap, cap + (cap - 90%) × 1000))
        // is the cap while it is under 90% of the width, and 100% from there.
        const cap = `${sum.toFixed(3)} * ${ROW_H}rem + ${gaps}rem`;
        const style = single
          ? undefined
          : ({ maxWidth: `min(100%, max(calc(${cap}), calc(${cap} + (${cap} - 90%) * 1000)))` } as CSSProperties);
        const spans = phoneSpans(row);
        return (
          <div
            key={ri}
            className="mx-auto grid w-full grid-flow-row-dense grid-cols-2 gap-x-3 gap-y-6 md:flex md:flex-nowrap md:justify-center md:gap-x-5 md:gap-y-8"
            style={style}
          >
            {row.map((p, pi) => (
              <Frame key={pi} piece={p} share={p.r / sum} span={spans[pi]} title={title} concept={concept} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

function Frame({
  piece,
  share,
  span,
  title,
  concept,
}: {
  piece: Piece;
  share: number;
  span: PhoneSpan;
  title: string;
  concept: boolean;
}) {
  const { art, r } = piece;
  const item = art.type === "media" ? media[art.key] : null;
  const vw = Math.max(Math.round(share * 96), 30);
  const sizes = `(min-width: 1400px) ${Math.round(share * 1360)}px, (min-width: 768px) ${vw}vw, ${span === "full" ? 100 : 50}vw`;
  const caption = item
    ? isGoneItem(item)
      ? undefined
      : item.alt
    : `${title}: concept ${art.type === "mock" ? MOCK_LABEL[art.variant] : "visual"}${concept ? ", illustrative" : ""}`;

  return (
    <figure className={cn("min-w-0 md:basis-0 md:[flex-grow:var(--r)]", PHONE_SPAN[span])} style={{ "--r": r } as CSSProperties}>
      <div className="group/g relative overflow-hidden rounded-[4px] bg-[#11141c]" style={{ aspectRatio: r }}>
        {/* a film with nothing to play (a lost film's still, media.ts filmStill) draws through <Media> as a picture */}
        {item && hasFilm(item) && art.type === "media" ? (
          <ReelPlayer src={cldVideo(item, 720, 12)} poster={posterSrc(item)} alt={item.alt} sizes={sizes} film={mediaFilm(art.key)} />
        ) : art.type === "media" ? (
          <div className="absolute inset-0 transition-transform duration-hover-move ease-hover group-hover/g:scale-[1.02]">
            <Media id={art.key} sizes={sizes} />
          </div>
        ) : (
          <MockArt art={art} sizes={sizes} />
        )}
      </div>
      {caption && <figcaption className="mt-2.5 max-w-[60ch] text-[0.8125rem] leading-snug text-fg-3">{caption}</figcaption>}
    </figure>
  );
}
