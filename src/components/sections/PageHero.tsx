/**
 * Inner-page hero — editorial and quiet: crumbs, a small label, one big
 * left-aligned display H1 (CSS word rise, LCP-safe) with the keyword
 * `kicker` as a lighter second line INSIDE the same H1, the answer-capsule
 * summary and actions. No glows, grids or line-art behind it.
 *
 * Right column (desktop; below the copy on phones):
 * - `aside` — any node (stats, links…), exactly as before, or
 * - `visual` — the v3 looks: a flat solid-colour word block
 *   `{ kind: "color", word, bg?, fg? }`, real Marketlube work
 *   `{ kind: "media", id }`, or a placeholder photo
 *   `{ kind: "photo", src, alt }` — each with an optional `caption`.
 *
 * `*stars*` in `title` are still accepted but render as plain type (v3:
 * no gradient text). The first child <div> stays an empty backdrop slot so
 * pages that tint/mask `[&>div:first-child]` keep working. The title is a
 * <DisplayTitle>: the same CSS word rise as <HeroTitle>, but with real
 * spaces between lines, so the H1's text never runs lines together.
 *
 * Phones (< 768, mobile plan §5.5) — same nodes, reordered so the first
 * Safari screen (390×664) carries the headline, the actions and real work:
 *   crumbs (compact) → eyebrow → H1 (+kicker) → actions → visual strip
 *   (`children`, or a `visual`) → summary → `aside`.
 * The container / grid / copy wrappers become `display: contents` below md
 * and the section a flex column, so `order` can interleave them; each
 * flattened item carries the gutter itself. Nothing is removed or cloned;
 * md and up is unchanged.
 *
 * `actionsFirst` (a service with a published price): from md the actions
 * (the price line and the buttons) come before the summary as well, so a
 * laptop's first screen carries the price and the call to action rather
 * than the capsule alone. Phones are unchanged: `order` already puts the
 * actions first there.
 *
 * `wideTitle` (opt-in, with a right column only; the industry website
 * pages, 28 Oct 2026): from lg the eyebrow and the H1 span both columns,
 * so a tagline written as 2 or 3 lines keeps them; only the summary and
 * the actions sit beside the aside. Phones and tablets read as before.
 */
import Image from "next/image";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Media } from "@/components/ui/Media";
import type { MediaKey } from "@/content/media";
import { cn } from "@/lib/cn";
import { fitFontSize } from "@/lib/type-fit";

export type HeroVisual =
  | { kind: "color"; word: string; bg?: string; fg?: string; caption?: string }
  | { kind: "media"; id: MediaKey; caption?: string }
  | { kind: "photo"; src: string; alt: string; caption?: string; position?: string };

/*
 * Poster words are wider than a phone ("Industries." is 4.71em: 339 px at
 * the 72 px floor on a 311 px column): a poster title sizes itself so its
 * widest word fits the H1's column at every width (type-fit.ts; the H1 is
 * the container). Desktop keeps the full poster size wherever it fits.
 */
const POSTER_FIT = { size: "var(--text-poster)", track: -0.055 };

/*
 * Title → kicker spacing = the descender overhang + a real gap. Poppins'
 * descenders (g, j, p, q, y) hang 0.623em − line-height/2 below the line
 * box: 0.17em at poster size (line-height 0.9), 0.14em at xl, 0.12em at l.
 * The em part is in the title's own size, so a descender never touches the
 * kicker; the rem part is the visible breathing room under it.
 */
const SIZE = {
  poster: { type: "text-poster", gap: "mb-[calc(0.17em_+_1.25rem)]", fit: POSTER_FIT },
  xl: { type: "text-display-xl", gap: "mb-[calc(0.14em_+_1.125rem)]", fit: undefined },
  l: { type: "text-display-l", gap: "mb-[calc(0.12em_+_1rem)]", fit: undefined },
} as const;

const d = (delay: string) => ({ "--d": delay }) as CSSProperties;

/** Gutter for items that sit directly in the phone flex column */
const PAD = "max-md:pl-(--pad-l) max-md:pr-(--pad-r)";

export function PageHero({
  crumbs,
  eyebrow,
  title,
  kicker,
  summary,
  actions,
  aside,
  visual,
  children,
  size = "xl",
  className,
  actionsFirst = false,
  wideTitle = false,
}: {
  crumbs?: { name: string; path: string }[];
  eyebrow?: string;
  /** Display lines (big type) — one string per line */
  title: string[];
  /** Keyword line rendered inside the H1 under the big words */
  kicker?: string;
  summary?: ReactNode;
  actions?: ReactNode;
  /** Right column (desktop) — stats, links, anything */
  aside?: ReactNode;
  /** Right column in the v3 look (used when `aside` is not given) */
  visual?: HeroVisual;
  /** Full-width content under the hero copy (media, rails) */
  children?: ReactNode;
  size?: "poster" | "xl" | "l";
  className?: string;
  /** From md, the actions before the summary too (phones always show them first) */
  actionsFirst?: boolean;
  /** lg+: eyebrow and H1 span both columns; only summary and actions sit beside the aside */
  wideTitle?: boolean;
}) {
  const s = SIZE[size];
  const lines = title.map((line) => line.replace(/\*/g, ""));
  const side = aside ?? (visual ? <HeroVisualBlock visual={visual} /> : null);
  // Phones: a `visual` is the strip right under the actions; an `aside`
  // (stats, links, a card) follows the summary.
  const sideIsStrip = !aside && Boolean(visual);
  // the summary and the actions (phones: `order` puts the actions first either way; from md, DOM order decides)
  const summaryEl = summary && (
    <div
      className={cn(
        "hero-lift mt-7 max-w-[62ch] text-pretty text-lead text-fg-2 max-md:order-2 max-md:mt-8 max-md:[--d:0.5s]",
        actionsFirst ? "md:mt-9 [--d:0.48s]" : "[--d:0.4s]",
        PAD,
      )}
    >
      {summary}
    </div>
  );
  const actionsEl = actions && (
    <div
      className={cn(
        "hero-fade mt-9 flex flex-wrap items-center gap-3 max-md:order-1 max-md:mt-6 max-md:[--d:0.36s]",
        actionsFirst ? "[--d:0.4s]" : "[--d:0.48s]",
        PAD,
      )}
    >
      {actions}
    </div>
  );
  const head = (
    <>
      {eyebrow && (
        <p
          className={cn(
            // the square sits on the first line when the eyebrow wraps (0.38em = half of the 1.375 line less the 8 px square, at 13 px)
            "hero-fade mb-4 flex items-start gap-2.5 text-[0.8125rem] font-medium leading-snug text-fg-2 md:mb-6",
            PAD,
          )}
          style={d("0.05s")}
        >
          <span aria-hidden className="mt-[0.38em] size-2 shrink-0 bg-[#c6f432]" />
          {eyebrow}
        </p>
      )}
      <h1 className={cn("text-fg", PAD, s.fit && "@container")}>
        <DisplayTitle lines={lines} className={cn(s.type, kicker && s.gap)} fit={s.fit} />
        {kicker && (
          <>
            {" "}
            <span
              className="hero-lift block max-w-[32ch] text-balance text-h3 font-normal tracking-[-0.02em] text-fg-2"
              style={d("0.3s")}
            >
              {kicker}
            </span>
          </>
        )}
      </h1>
    </>
  );
  const body = actionsFirst ? (
    <>
      {actionsEl}
      {summaryEl}
    </>
  ) : (
    <>
      {summaryEl}
      {actionsEl}
    </>
  );
  const wide = wideTitle && Boolean(side);

  return (
    <section
      className={cn(
        "relative pt-[calc(var(--nav-h)+2.5rem)] max-md:flex max-md:flex-col md:pt-[calc(var(--nav-h)+4.5rem)]",
        className,
      )}
    >
      {/* backdrop slot — intentionally empty (see header note) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" />
      <div className="container-x relative max-md:contents">
        {crumbs && <Breadcrumbs items={crumbs} className={cn("hero-fade mb-5 md:mb-10", PAD)} />}
        <div
          className={cn(
            "grid gap-10 max-md:contents md:gap-12",
            side && "lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-16",
            // wideTitle: no row gap, so the H1 row runs straight into the summary row (the aside keeps its own top margin on tablets)
            wide && "gap-y-0 md:gap-y-0 lg:gap-y-0",
          )}
        >
          {wide ? (
            <>
              <div className="min-w-0 max-md:contents lg:col-span-2">{head}</div>
              <div className="min-w-0 max-md:contents">{body}</div>
            </>
          ) : (
            <div className="min-w-0 max-md:contents">
              {head}
              {body}
            </div>
          )}
          {side && (
            <div
              className={cn(
                "hero-fade relative min-w-0 [--d:0.45s] max-md:mt-10",
                sideIsStrip ? "max-md:order-1 max-md:mt-8" : "max-md:order-3",
                // wideTitle: the grid has no row gap, so tablets (one column) keep the 48 px above the aside
                wide && "md:max-lg:mt-12",
                PAD,
              )}
            >
              {side}
            </div>
          )}
        </div>
      </div>
      {children && <div className="relative mt-14 max-md:order-1 max-md:mt-8 md:mt-20">{children}</div>}
    </section>
  );
}

/**
 * Display title with a CSS word rise from first paint (LCP-safe, no JS) —
 * `.line-mask` / `.hero-word` from globals.css. Plain text with real
 * spaces between words AND lines, so textContent reads as a sentence.
 * Also used by /contact and the legal pages.
 */
export function DisplayTitle({
  lines,
  className,
  fit,
}: {
  lines: string[];
  className?: string;
  /** size the type so its widest word fits the nearest inline-size container (the H1): its size token and tracking */
  fit?: { size: string; track: number };
}) {
  let n = 0;
  return (
    <span className={cn("block", className)} style={fit ? { fontSize: fitFontSize(fit.size, lines, fit.track) } : undefined}>
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && " "}
          <span className="block">
            {line.split(" ").map((word, wi) => (
              <Fragment key={wi}>
                {wi > 0 && " "}
                <span className="line-mask inline-block align-bottom">
                  <span className="hero-word inline-block" style={{ "--i": n++ } as CSSProperties}>
                    {word}
                  </span>
                </span>
              </Fragment>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

/* ———————————————— v3 visuals ———————————————— */

/** Known word widths in em (Poppins 600, −0.06em tracking); others estimated */
const WORD_EM: Record<string, number> = { hi: 0.82, seo: 1.62, ads: 1.72, web: 1.96, gold: 2.03, blog: 2.03, work: 2.23 };
const wordEm = (w: string) => WORD_EM[w] ?? w.length * 0.52;
/** Poppins descenders hang 0.27em below the baseline — lift words that have one */
const wordBottom = (w: string) => (/[gjpqy,]/.test(w) ? "0.14em" : "0.05em");

function HeroVisualBlock({ visual }: { visual: HeroVisual }) {
  let body: ReactNode;
  if (visual.kind === "color") {
    const bg = visual.bg ?? "#c6f432";
    const fg = visual.fg ?? "#0b0d12";
    body = (
      <div
        aria-hidden
        className="relative aspect-[4/3] overflow-hidden rounded-panel [container-type:size] max-md:aspect-[3/1] max-md:max-h-45"
        style={{ background: bg, color: fg }}
      >
        <span
          className="absolute left-[6cqw] whitespace-nowrap font-semibold leading-none tracking-[-0.06em]"
          style={{
            fontSize: `min(62cqw, ${(86 / wordEm(visual.word)).toFixed(2)}cqw, 118cqh)`,
            bottom: wordBottom(visual.word),
          }}
        >
          {visual.word}
        </span>
      </div>
    );
  } else if (visual.kind === "media") {
    body = (
      <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-surface-1 max-md:aspect-[3/1] max-md:max-h-45 lg:aspect-[4/5]">
        <Media id={visual.id} sizes="(min-width: 1360px) 520px, (min-width: 1024px) 38vw, 100vw" />
      </div>
    );
  } else {
    body = (
      <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-surface-1 max-md:aspect-[3/1] max-md:max-h-45 lg:aspect-[4/5]">
        <Image
          src={visual.src}
          alt={visual.alt}
          fill
          sizes="(min-width: 1360px) 520px, (min-width: 1024px) 38vw, 100vw"
          className="object-cover"
          style={visual.position ? { objectPosition: visual.position } : undefined}
        />
      </div>
    );
  }
  return (
    <figure className="lg:ml-auto lg:max-w-[32rem]">
      {body}
      {visual.caption && <figcaption className="mt-3 text-[0.8125rem] leading-snug text-fg-3">{visual.caption}</figcaption>}
    </figure>
  );
}
