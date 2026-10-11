/**
 * Work in one industry — a plain editorial grid in the v3 language (no
 * glass cards, category chips or circular arrow buttons):
 *   • real Marketlube projects show their real cover (image, or a reel via
 *     <Art> → InViewVideo, which caps playback and waits for view);
 *   • placeholder concepts are flat colour blocks with the concept's name
 *     set big in ink, marked "Concept" on the block and in the meta line —
 *     never a fake mockup, never a photo that could pass for client work;
 *   • a real project whose pictures show the client's own site, not our
 *     build (clientSitePictures: The Healthy Sugar Company's WooCommerce
 *     store), is a flat block in its accent with its name and what we made
 *     (<NameBlock>), never that site.
 * Captions under each frame: title, the one-line tagline (then a project's
 * `disclosure`: The Healthy Sugar Company's partner line, 24b-6), a quiet
 * meta line.
 * A real cover that shows a website we built (the stores, Xale's and
 * Clarix's ranking pages, the Skymark design; src/lib/live-stills.ts)
 * carries a LiveSlot beside its zooming picture: the site scrolls over the
 * still after load, one at a time across the page's work section.
 * Server Component; the entrance is the shared Reveal stagger.
 */
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/content/types";
import { Art } from "@/components/art/Art";
import { NameBlock } from "@/components/art/NameBlock";
import { Reveal } from "@/components/motion/Reveal";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { LiveSlot } from "@/components/work-slider/LiveStill";
import { liveProject } from "@/lib/live-stills";
import { categoryLabel, projectHref } from "@/app/work/_components/project-meta";
import { marketLabels } from "@/content/site";
import { projectYear } from "@/content/projects";
import { INK } from "@/app/industries/_components/industry-look";

/** Flat fills for concept blocks (ink type on all of them), after the industry's own colour */
const FILLS = ["#f1ece2", "#ffd23f", "#4cc9ff", "#c6f432", "#ff6b2c", "#3cd282"];

/**
 * Generous Poppins SemiBold advance of a word in em — sizes a concept name
 * so its longest word always fits the block (never clipped, never broken).
 */
const wordEm = (word: string) =>
  [...word].reduce(
    (sum, ch) => sum + (/[WMmw]/.test(ch) ? 0.95 : /[A-Z]/.test(ch) ? 0.78 : /[\s\-il1.,:;'!|]/.test(ch) ? 0.3 : 0.62),
    0,
  );
const longestEm = (title: string) => Math.max(3, ...title.split(/\s+/).map(wordEm));

export function IndustryWork({
  projects,
  colour,
  colourInk,
}: {
  /** Real work first, then concepts (industryProjects order) */
  projects: Project[];
  /** Industry signal colour + its type colour — the first concept block */
  colour: string;
  colourInk: string;
}) {
  if (!projects.length) return null;
  const fills = [
    { bg: colour, fg: colourInk },
    ...FILLS.filter((c) => c.toLowerCase() !== colour.toLowerCase()).map((bg) => ({ bg, fg: INK })),
  ];
  let concept = 0;

  return (
    // phones: a SwipeRail (one piece + a peek, progress bar; 16:10 tiles); sm up: the same grid as before
    <Reveal y={16}>
    <SwipeRail
      label="Work in this industry"
      grid={{ from: "sm", cols: 2, lgCols: projects.length === 2 ? undefined : 3 }}
      listClassName="sm:gap-x-3 sm:gap-y-10 md:gap-y-12"
    >
      {projects.map((p) => {
        const fill = p.real ? null : fills[concept++ % fills.length];
        const market = p.location && !p.location.includes(",") ? p.location : marketLabels[p.market];
        const meta = p.real
          ? [categoryLabel(p.category), market, projectYear(p)].filter(Boolean).join(" · ")
          : `Concept · ${categoryLabel(p.category)} · ${market}`;
        const live = liveProject(p);
        return (
            <Link
              key={p.slug}
              href={projectHref(p)}
              className="group block rounded-[6px] outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
            >
              <div className="@container relative isolate aspect-[4/3] overflow-hidden rounded-[6px] bg-[#141925] max-sm:aspect-[16/10]">
                {fill ? (
                  <div
                    aria-hidden
                    className="absolute inset-0 flex flex-col justify-between p-[clamp(0.875rem,6cqw,1.5rem)]"
                    style={{ backgroundColor: fill.bg, color: fill.fg }}
                  >
                    {/* hover: the block deepens a touch (opacity-only overlay) */}
                    <span
                      className="absolute inset-0 bg-black opacity-0 transition-opacity duration-150 group-hover:opacity-[0.07]"
                    />
                    <p className="relative text-[0.8125rem] font-medium opacity-75">Concept</p>
                    <p
                      className="relative text-balance font-semibold leading-[0.95] tracking-[-0.045em]"
                      style={
                        {
                          fontSize: `min(12cqw, calc(80cqw / ${longestEm(p.title).toFixed(2)}))`,
                        } as CSSProperties
                      }
                    >
                      {p.title}
                    </p>
                  </div>
                ) : p.clientSitePictures ? (
                  <div className="absolute inset-0 transition-transform duration-[250ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]">
                    <NameBlock name={p.title} color={p.accent} label={p.clientSitePictures.label} />
                  </div>
                ) : (
                  <>
                    <div className="absolute inset-0 transition-transform duration-[250ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]">
                      <Art art={p.cover} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                    </div>
                    {/* the site itself, scrolling over its still after load (outside the zoom: it would rescale the page) */}
                    {live && <LiveSlot live={live} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />}
                  </>
                )}
              </div>

              <div className="mt-4 flex items-center gap-2 max-sm:mt-3">
                <h3 className="text-[1.125rem] font-semibold leading-snug tracking-[-0.015em] text-fg">{p.title}</h3>
                <ArrowRight
                  aria-hidden
                  strokeWidth={2}
                  className="hidden size-4 shrink-0 -translate-x-1 text-fg opacity-0 transition-[opacity,transform] duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 [@media(hover:hover)]:block"
                />
              </div>
              <p className="mt-1 max-w-[46ch] text-[0.9375rem] leading-relaxed text-fg-2">{p.tagline}</p>
              {/* a project's own line under its card (HSC's partner disclosure, 24b-6) */}
              {p.disclosure && <p className="mt-1 max-w-[46ch] text-[0.8125rem] leading-snug text-fg-3">{p.disclosure}</p>}
              <p className="mt-2 text-[0.8125rem] text-fg-3">{meta}</p>
            </Link>
        );
      })}
    </SwipeRail>
    </Reveal>
  );
}
