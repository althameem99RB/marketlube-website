/**
 * Shared industry tile (Server Component). Contract:
 *   <IndustryCard industry={i} count? headingAs? sizes? className? />
 * One link to /industries/[slug] that fills its (sized) parent. Two faces,
 * picked per industry in industry-look.ts — the same language as the home
 * hero's work wall:
 *   colour  — a flat signal-colour block, the industry name set big in ink
 *             bottom-left, the short line on top;
 *   picture — real Marketlube work (or a natural placeholder photo) with
 *             the name + short line in white over a quiet bottom scrim
 *             (denser and taller when the look flags the picture `light`).
 * The full short line always shows (type scales with the tile via
 * container units — no clamping). A count appears only when the vertical
 * has real projects. Hover: pictures zoom 1.03, colour blocks deepen a
 * touch, and (fine pointers) a small arrow slides in.
 *
 * variant="mini" — the 2-column phone grid (mobile plan §5.4). Below sm the
 * card sizes to its content instead of filling the parent: a square tile
 * (the colour block carrying the count + name, or the picture) with the
 * caption underneath in page colours (name, short line, count as text).
 * From sm up it is the default tile, so tablet/desktop don't change. The
 * parent must drop its phone aspect ratio (e.g. `max-sm:aspect-auto`).
 *
 * `art` (picture tiles only): what fills the picture box instead of the
 * look's one picture, e.g. a relay of the industry's newest real work
 * (/industries hub: RelayFrame + RelayIsland). It zooms on hover like the
 * picture, and the type keeps the scrim made for any picture (the `light`
 * one, anchored to the caption), since what shows changes.
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { Industry } from "@/content/types";
import { projectsByIndustry } from "@/content/projects";
import { industryLook } from "@/app/industries/_components/industry-look";
import { cn } from "@/lib/cn";

const TILE =
  "group @container relative isolate flex h-full w-full flex-col overflow-hidden rounded-media outline-offset-2 focus-visible:outline-2 focus-visible:outline-white";
/** mini below sm: sized by content, no fill (the square inside carries the colour) */
const MINI = "max-sm:h-auto max-sm:overflow-visible max-sm:bg-transparent! max-sm:text-fg!";

function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      strokeWidth={2}
      className="hidden size-[1.125rem] shrink-0 -translate-x-1 opacity-0 transition-[opacity,transform] duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 [@media(hover:hover)]:block"
    />
  );
}

export function IndustryCard({
  industry,
  count,
  variant = "tile",
  headingAs: Heading = "h3",
  sizes,
  art,
  className,
}: {
  industry: Industry;
  /** Real projects in this industry (computed when omitted) */
  count?: number;
  /** "mini": square tile + caption below on phones (2-column grid) */
  variant?: "tile" | "mini";
  headingAs?: "h2" | "h3" | "h4";
  /** next/image sizes for the picture face */
  sizes?: string;
  /** picture tiles: fills the picture box instead of the look's picture (a relay of real work) */
  art?: ReactNode;
  className?: string;
}) {
  const look = industryLook(industry.slug);
  const n = count ?? projectsByIndustry(industry.slug).filter((p) => p.real).length;
  const meta = n > 0 ? `${n} ${n === 1 ? "project" : "projects"}` : null;
  const href = `/industries/${industry.slug}`;
  const mini = variant === "mini";
  const vars = {
    backgroundColor: look.bg,
    color: look.tile === "colour" ? look.fg : undefined,
    "--tile-bg": look.bg,
    "--tile-fg": look.fg,
  } as CSSProperties;
  const imgSizes =
    sizes ??
    (mini
      ? "(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 46vw"
      : "(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 80vw");

  if (look.tile === "colour") {
    return (
      <Link href={href} className={cn(TILE, mini && MINI, className)} style={vars}>
        {/* hover: the block deepens a touch (opacity-only overlay) */}
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 -z-10 bg-black opacity-0 transition-opacity duration-150 group-hover:opacity-[0.07]",
            mini && "max-sm:hidden",
          )}
        />
        {/* padding lives on a child: container units can't size the container itself */}
        <div
          className={cn(
            "flex h-full flex-col justify-between gap-4 p-[clamp(0.875rem,6.5cqw,1.5rem)]",
            mini && "max-sm:gap-2.5 max-sm:p-0",
          )}
        >
          <div className={cn("flex items-start justify-between gap-4", mini && "max-sm:order-2")}>
            <p
              className={cn(
                "max-w-[34ch] text-[clamp(0.8125rem,4.6cqw,0.9375rem)] leading-snug opacity-80",
                mini && "max-sm:text-[0.8125rem] max-sm:text-fg-2 max-sm:opacity-100",
              )}
            >
              {industry.short}
            </p>
            <Arrow />
          </div>
          <div
            className={cn(
              mini &&
                "max-sm:order-1 max-sm:flex max-sm:aspect-square max-sm:flex-col max-sm:justify-end max-sm:rounded-media max-sm:bg-[var(--tile-bg)] max-sm:p-3 max-sm:text-[var(--tile-fg)]",
            )}
          >
            {meta && <p className="tnum mb-1.5 text-[0.75rem] font-medium opacity-70">{meta}</p>}
            <Heading
              className={cn(
                "text-[clamp(1.375rem,11.5cqw,3rem)] font-semibold leading-[0.95] tracking-[-0.045em]",
                mini && "max-sm:text-[clamp(1.25rem,13cqw,1.625rem)]",
              )}
            >
              {industry.name}
            </Heading>
          </div>
        </div>
      </Link>
    );
  }

  // relaying art shows changing pictures: the scrim made for any picture
  const p = art ? { ...look.picture, light: true } : look.picture;
  return (
    <Link href={href} className={cn(TILE, "justify-end text-white", mini && MINI, className)} style={vars}>
      {/* the picture box fills the tile; on a phone mini it is the square on top */}
      <span
        className={cn(
          "absolute inset-0 -z-20 overflow-hidden",
          mini &&
            "max-sm:relative max-sm:inset-auto max-sm:z-auto max-sm:block max-sm:aspect-square max-sm:rounded-media max-sm:bg-[var(--tile-bg)]",
        )}
      >
        {art ? (
          <span className="absolute inset-0 block transition-transform duration-[250ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]">
            {art}
          </span>
        ) : (
          <Image
            src={p.src}
            alt=""
            fill
            sizes={imgSizes}
            className="object-cover transition-transform duration-[250ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]"
            style={{ objectPosition: p.focus } as CSSProperties}
          />
        )}
      </span>
      {/* bottom scrim under the white type. A light picture (white paper, pale walls:
          `light` in industry-look) gets a denser, taller one, so the heading's upper
          line never sits on bare paper, plus a faint wash over the top that keeps the
          tile from glaring against the dark page */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10",
          p.light
            ? "bg-[rgb(11_13_18/0.14)]"
            : "bg-[linear-gradient(to_top,rgb(11_13_18/0.95)_0%,rgb(11_13_18/0.84)_32%,rgb(11_13_18/0.42)_58%,rgb(11_13_18/0)_82%)]",
          mini && "max-sm:hidden",
        )}
      />
      {/* phone mini: the name row dissolves so the order reads name → line → count */}
      <div
        className={cn(
          "p-[clamp(0.875rem,6cqw,1.375rem)]",
          // light picture: the dark scrim is anchored to the caption block itself
          // (its own height + 3rem of fade above), so a small tile keeps its picture
          // visible while the white type still sits on ≥ 10:1
          p.light &&
            "relative before:pointer-events-none before:absolute before:inset-x-0 before:bottom-0 before:-top-12 before:-z-10 before:bg-[linear-gradient(to_top,rgb(11_13_18/0.95)_0%,rgb(11_13_18/0.88)_62%,rgb(11_13_18/0)_100%)]",
          p.light && mini && "max-sm:before:hidden",
          mini && "max-sm:flex max-sm:flex-col max-sm:px-0 max-sm:pb-0 max-sm:pt-2.5",
        )}
      >
        <div className={cn("flex items-baseline gap-2", mini && "max-sm:contents")}>
          <Heading
            className={cn(
              "text-[clamp(1.0625rem,6.4cqw,1.5rem)] font-semibold leading-tight tracking-[-0.02em]",
              mini && "max-sm:text-[0.9375rem]",
            )}
          >
            {industry.name}
          </Heading>
          <Arrow />
          {meta && (
            <span
              className={cn(
                "tnum ml-auto shrink-0 pl-2 text-[0.75rem] font-medium text-white/70",
                mini && "max-sm:order-last max-sm:ml-0 max-sm:mt-1 max-sm:pl-0 max-sm:text-fg-3",
              )}
            >
              {meta}
            </span>
          )}
        </div>
        <p
          className={cn(
            "mt-1 max-w-[40ch] text-[clamp(0.8125rem,4.4cqw,0.9375rem)] leading-snug text-white/80",
            mini && "max-sm:text-[0.8125rem] max-sm:text-fg-2",
          )}
        >
          {industry.short}
        </p>
      </div>
    </Link>
  );
}
