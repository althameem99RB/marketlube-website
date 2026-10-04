/**
 * Project hero (Server Component). The cover decides the layout, so the
 * work is shown whole instead of cropped into one template:
 *   split — square-ish real images: a flat block of the discipline colour
 *           carrying the H1, beside the picture at its own ratio
 *   wide  — landscape images and films: title above, the work full width
 *   reels — vertical films: three reels on a flat colour field; only the
 *           middle one moves (one video per viewport)
 *   mock  — concept projects: title above, the code-drawn mockup below
 * The media reveal is a short CSS clip (LCP-safe, starts at first paint).
 * The title size clamps to the longest word so "Electromechanical" never
 * overflows a phone.
 */
import Link from "@/components/ui/IntentLink";
import type { CSSProperties, ReactNode } from "react";
import { HeroTitle } from "@/components/motion/HeroTitle";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/cn";

export type CoverMode = "split" | "wide" | "reels" | "mock";

const HERO_CSS = `
.wk-title { font-size: min(var(--text-display-xl), calc(var(--wk-w) / (var(--wk-l) * 0.62))); }
.wk-wide .wk-title { --wk-w: calc(min(100vw, var(--container)) - 2 * var(--gutter)); }
.wk-split .wk-title { --wk-w: calc(100vw - 2 * var(--gutter) - 2.5rem); }
@media (min-width: 768px) {
  .wk-split .wk-title { --wk-w: calc((min(100vw, var(--container-wide)) - 2 * var(--gutter)) / 2 - 5.5rem); }
}
@media (prefers-reduced-motion: no-preference) {
  .wk-cover { animation: wk-cover .7s var(--ease-out-quint) .1s both; }
}
@keyframes wk-cover { from { clip-path: inset(3% 2% 3% 2%); } to { clip-path: inset(0); } }
`;

export interface CaseHeroProps {
  crumbs: { name: string; path: string }[];
  /** discipline label, e.g. "Branding" */
  category: string;
  /** discipline colour + the type colour that reads on it */
  color: string;
  ink: string;
  /** "Client · Industry" */
  byline: string;
  /** undefined on the live site until the founder confirms it (projectYear) */
  year?: number;
  concept: boolean;
  title: string;
  tagline: string;
  mode: CoverMode;
  /** the cover itself (image, film or mockup), filling a sized box */
  cover: ReactNode;
  /** split mode: the picture's width ÷ height */
  ratio?: number;
  /** reels mode: side reels (posters) */
  reels?: ReactNode[];
  caption?: string;
}

export function CaseHero(props: CaseHeroProps) {
  const { crumbs, title, tagline, mode, caption } = props;
  const longest = Math.max(...title.split(/\s+/).map((w) => w.length), 5);
  const vars = { "--wk-l": longest } as CSSProperties;

  return (
    <section
      className={cn(
        mode === "split" ? "wk-split" : "wk-wide",
        "pt-[calc(var(--nav-h)+1.5rem)] md:pt-[calc(var(--nav-h)+2.5rem)]",
      )}
      style={vars}
    >
      <style href="wk-case-hero" precedence="medium">
        {HERO_CSS}
      </style>

      {mode === "split" ? (
        <div className="container-wide">
          <Breadcrumbs items={crumbs} className="hero-fade mb-5" />
          <div className="grid gap-2 md:grid-cols-2 md:gap-3">
            <div
              className="flex min-h-[20rem] flex-col justify-between gap-10 rounded-[4px] p-5 md:p-10"
              style={{ background: props.color, color: props.ink }}
            >
              <Kicker {...props} onColor />
              <h1>
                {/* a real space between the title and the tagline (two blocks, never shown), so the H1's text
                    doesn't run them together ("Kursii" + "A seating brand…" read "KursiiA seating…") */}
                <HeroTitle as="span" lines={[title]} className="wk-title block text-display-xl" />{" "}
                <span
                  className="hero-fade mt-4 block max-w-[26ch] text-[clamp(1.125rem,0.95rem+0.8vw,1.625rem)] font-normal leading-snug tracking-[-0.015em] md:mt-6"
                  style={{ ["--d" as string]: "0.25s" }}
                >
                  {tagline}
                </span>
              </h1>
            </div>
            <figure className="wk-cover relative overflow-hidden rounded-[4px] bg-[#11141c]" style={{ aspectRatio: props.ratio ?? 1 }}>
              {props.cover}
            </figure>
          </div>
          {caption && <Caption text={caption} color={props.color} />}
        </div>
      ) : (
        <>
          <div className="container-x">
            <Breadcrumbs items={crumbs} className="hero-fade mb-8 md:mb-10" />
            <Kicker {...props} />
            <h1 className="mt-5 text-fg md:mt-6">
              <HeroTitle as="span" lines={[title]} className="wk-title block text-display-xl" />{" "}
              <span
                className="hero-fade mt-4 block max-w-[32ch] text-h3 font-normal tracking-[-0.02em] text-fg-2 md:mt-5"
                style={{ ["--d" as string]: "0.25s" }}
              >
                {tagline}
              </span>
            </h1>
          </div>
          <div className="container-wide mt-9 md:mt-12">
            {mode === "reels" ? (
              <div
                className="wk-cover relative flex aspect-[4/5] items-center justify-center gap-3 overflow-hidden rounded-[4px] sm:aspect-[4/3] md:aspect-[16/9] md:gap-5"
                style={{ background: props.color }}
              >
                {[props.reels?.[0], props.cover, props.reels?.[1]].map((node, k) =>
                  node ? (
                    <div
                      key={k}
                      className={cn(
                        "relative aspect-[9/16] shrink-0 overflow-hidden rounded-[4px] bg-[#11141c]",
                        k === 1 ? "h-[84%]" : "h-[68%]",
                      )}
                    >
                      {node}
                    </div>
                  ) : null,
                )}
              </div>
            ) : (
              <div
                className={cn(
                  "wk-cover relative overflow-hidden rounded-[4px] bg-[#11141c]",
                  mode === "mock" ? "aspect-[4/5] sm:aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/3] md:aspect-[16/9]",
                )}
              >
                {props.cover}
              </div>
            )}
            {caption && <Caption text={caption} color={props.color} />}
          </div>
        </>
      )}
    </section>
  );
}

/** Discipline · byline · year — plus a plain "Concept" flag for placeholder projects */
function Kicker({
  category,
  color,
  byline,
  year,
  concept,
  onColor = false,
}: CaseHeroProps & { onColor?: boolean }) {
  return (
    <p
      className={cn(
        "hero-fade flex flex-wrap items-center gap-x-6 gap-y-1.5 overflow-x-clip text-[0.875rem]",
        onColor ? "font-medium" : "text-fg-2",
      )}
      style={{ ["--d" as string]: "0.05s" }}
    >
      <span className="flex items-center gap-x-2.5">
        {!onColor && <span aria-hidden className="size-2.5 shrink-0" style={{ background: color }} />}
        <span className={onColor ? undefined : "font-medium text-fg"}>{category}</span>
      </span>
      <KickerItem>{byline}</KickerItem>
      {year !== undefined && <KickerItem className="tnum">{year}</KickerItem>}
      {concept && (
        <span
          className={cn(
            "-ml-2.5 px-2 py-0.5 text-[0.75rem] font-semibold",
            onColor ? "bg-[#0b0d12] text-white" : "bg-[#f1ece2] text-[#0b0d12]",
          )}
        >
          Concept project
        </span>
      )}
    </p>
  );
}

/**
 * A kicker item with its separator dot. The row's 24 px gap less this
 * item's -14 px margin leaves 10 px before the dot and 10 px after it; at
 * the start of a wrapped line the dot lands left of the row and is clipped,
 * so no line starts or ends on a dot.
 */
function KickerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className="-ml-3.5 flex items-center gap-x-2.5">
      <span aria-hidden className="w-1 shrink-0 text-center opacity-50">
        ·
      </span>
      <span className={className}>{children}</span>
    </span>
  );
}

function Caption({ text, color }: { text: string; color: string }) {
  return (
    <p className="mt-3 flex max-w-[80ch] items-start gap-2 text-[0.8125rem] leading-relaxed text-fg-3 md:mt-4">
      <span aria-hidden className="mt-[0.5em] size-1.5 shrink-0" style={{ background: color }} />
      {text}
    </p>
  );
}

/**
 * Inline list of links for credit values ("Branding, Video Production").
 * Phones: each link is a 44 px tall target (inline-flex, text centred), so
 * a wrapped list reads as rows; md up it's plain inline text as before.
 */
export function MetaLinks({ links }: { links: { name: string; href?: string }[] }) {
  return (
    <>
      {links.map((l, i) => (
        <span key={l.name}>
          {l.href ? (
            <Link
              href={l.href}
              className="underline decoration-line-3 underline-offset-4 transition-colors duration-hover ease-hover hover:decoration-fg max-md:inline-flex max-md:min-h-11 max-md:min-w-11 max-md:items-center max-md:justify-center pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:min-w-11 pointer-coarse:items-center pointer-coarse:justify-center"
            >
              {l.name}
            </Link>
          ) : (
            l.name
          )}
          {i < links.length - 1 ? ", " : null}
        </span>
      ))}
    </>
  );
}
