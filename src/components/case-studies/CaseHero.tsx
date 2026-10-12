/**
 * Case-study hero: crumbs, one server-rendered H1 (name + keyword tagline),
 * the answer capsule, a quiet fact list, then a small work wall — the best
 * real capture, a flat colour word tile and the phone view (or, for ZAJEL,
 * two place photos). Static on purpose: nothing here waits on JS (LCP-safe).
 *
 * Phones (< 768) reorder the same DOM (flex `order`, wrappers go
 * `display: contents`) so proof comes before prose: H1 + dek → the product
 * capture → the links → the intro's first sentence, a long rest folded
 * behind "Read more" (LedeFold: native <details>, still in the HTML) →
 * facts (two to a row) → the word tile + side view. md up: the layout
 * below, unchanged; tablets keep the intro's fold, and from lg up it is
 * open and inline, one paragraph.
 *
 * A still of a website we built (`live`, H19) comes alive: the site's own
 * page scrolls over it (LiveLayer) once the page has loaded, the desktop
 * and phone frames in step (one sync group), with a quiet Pause at the end
 * of the caption line. The stills stay the posters and the LCP; reduced
 * motion, lite devices and Save-Data keep them as they are.
 */
import type { CSSProperties, ReactNode } from "react";
import Link from "@/components/ui/IntentLink";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { MotionGroup } from "@/components/work-slider/MotionGroup";
import { SiteScrollGroup } from "@/components/work-slider/SiteScrollGroup";
import type { CaseImage, CaseStudy } from "@/content/case-studies";
import type { ServiceSlug } from "@/content/types";
import { cn } from "@/lib/cn";
import { captureFor, siteProps } from "@/lib/work-slides";
import { Frame } from "./Frame";
import { caseOriginLabel } from "./kind-label";
import { LedeFold } from "./LedeFold";
import { LiveControl, LiveLayer } from "./LiveLayer";

const MAIN_SIZES = "(min-width: 1600px) 900px, (min-width: 768px) 58vw, 100vw";
const SIDE_SIZES = "(min-width: 768px) 25vw, 50vw";

/** The living capture for a still that shows a site we built (gated in captureFor), or none */
function living(img: CaseImage, sizes: string) {
  const cap = img.live ? captureFor({ caseStudy: img.live }) : undefined;
  if (!cap) return { img, live: undefined };
  const device = img.width && img.height && img.height > img.width ? "mobile" : "desktop";
  // the capture takes the place of a recorded loop (ZAJEL): one mover per frame
  return { img: { ...img, loop: undefined }, live: <LiveLayer site={siteProps(cap, device)} sizes={sizes} /> };
}

/**
 * A fact's value with the phrases it names linked to their service pages
 * (the first time each appears): "Meta ads" → Performance Marketing. The
 * words stay the fact's own, so the proof page links the pillars it proves
 * near the top (PRACTICES §3) without a new row or a keyword anchor.
 */
function factValue(value: string, links?: [string, ServiceSlug][]): ReactNode {
  if (!links?.length) return value;
  const hits = links
    .map(([text, slug]) => ({ text, slug, at: value.indexOf(text) }))
    .filter((h) => h.at >= 0)
    .sort((a, b) => a.at - b.at);
  // A value that ends in its one link ("Three 3D product films") is the link, near enough: on touch
  // screens it gets a 44 px box, pulled in by negative margins so no line moves. Links inside a list
  // ("Meta ads, video creatives, GCC offer") stay inline text (WCAG 2.5.8's inline exception): a
  // taller box there would reach over the links on the next line.
  const lone = hits.length === 1 && hits[0].at + hits[0].text.length === value.length;
  const out: ReactNode[] = [];
  let i = 0;
  for (const h of hits) {
    if (h.at < i) continue;
    if (h.at > i) out.push(value.slice(i, h.at));
    out.push(
      <Link
        key={`${h.slug}:${h.at}`}
        href={`/services/${h.slug}`}
        className={cn(
          "underline decoration-white/25 underline-offset-[0.25em] transition-colors duration-150 hover:decoration-white",
          lone && "pointer-coarse:-my-3 pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center",
        )}
      >
        {h.text}
      </Link>,
    );
    i = h.at + h.text.length;
  }
  if (i < value.length) out.push(value.slice(i));
  return out;
}

/**
 * A kicker item with its separator dot. The row's 24 px gap less this
 * item's -14 px margin leaves 10 px before the dot and 10 px after it; at
 * the start of a wrapped line the dot lands left of the row and is clipped.
 */
function KickerItem({ children }: { children: ReactNode }) {
  return (
    <span className="-ml-3.5 flex items-center gap-x-2.5">
      <span aria-hidden className="w-1 shrink-0 text-center">
        ·
      </span>
      <span>{children}</span>
    </span>
  );
}

/** A desktop and a phone frame of the same page scroll in step, under one Pause */
function LiveGroup({ on, children }: { on: boolean; children: ReactNode }) {
  if (!on) return <>{children}</>;
  return (
    <MotionGroup>
      <SiteScrollGroup mode="sync">{children}</SiteScrollGroup>
    </MotionGroup>
  );
}

export function CaseHero({ cs, hasProof }: { cs: CaseStudy; hasProof: boolean }) {
  const big = cs.word.big;
  // fit the word to its tile: fewer characters → larger type (container units)
  const wordSize = `${Math.min(38, 128 / Math.max(big.length, 2))}cqw`;
  const main = living(cs.hero, MAIN_SIZES);
  const side = living(cs.heroSide, SIDE_SIZES);
  const alive = Boolean(main.live || side.live);

  return (
    <section className="pt-[calc(var(--nav-h)+1.75rem)] md:pt-[calc(var(--nav-h)+2.75rem)]">
      <div className="container-wide max-md:flex max-md:flex-col">
        <Breadcrumbs
          items={[
            { name: "Case studies", path: "/case-studies" },
            { name: cs.name, path: `/case-studies/${cs.slug}` },
          ]}
        />

        <div className="mt-8 grid gap-10 max-md:contents lg:mt-10 lg:grid-cols-12 lg:gap-8">
          <div className="max-md:contents lg:col-span-8">
            {/* a wrapped kicker never ends or starts a line on a dot: each dot rides with the item
                after it, and a line-start dot sits in that item's negative margin, clipped */}
            <p className="flex flex-wrap items-center gap-x-6 gap-y-1 overflow-x-clip text-[0.875rem] font-medium text-fg-3 max-md:order-1 max-md:mt-8">
              <span className="flex items-center gap-x-2.5">
                <span aria-hidden className="size-2.5 shrink-0" style={{ background: cs.color }} />
                {/* Xale: "Built by the team behind Marketlube"; ReelsBuddy: "From the house of Marketlube" (kind-label.ts) */}
                <span className="text-fg-2">{caseOriginLabel(cs)}</span>
              </span>
              <KickerItem>{cs.status}</KickerItem>
              <KickerItem>{cs.industry.label}</KickerItem>
            </p>
            <h1 className="mt-5 max-md:order-2">
              <span className="block text-display-xl text-fg">{cs.name}</span>
              {/* the two lines read as one heading to parsers that don't render CSS: "Name: tagline" */}
              <span className="sr-only">: </span>
              <span className="mt-4 block max-w-[24ch] text-balance text-h3 font-medium text-fg-2">
                {cs.tagline}
              </span>
            </h1>
            {/* a <div>, not a <p>: the phone fold (<details>) can't sit inside a paragraph */}
            <div className="mt-7 max-w-[62ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2 max-md:order-5 max-md:mt-4 md:text-lead">
              <LedeFold text={cs.summary} />
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2 max-md:order-4 max-md:mt-3">
              <a
                href={cs.url}
                target="_blank"
                rel="noopener"
                // products: the live product is the main action, a flat pill in its colour
                className={
                  cs.kind === "Product"
                    ? "group inline-flex min-h-12 items-center gap-2 rounded-pill bg-[var(--c)] px-6 text-[0.9375rem] font-medium text-[var(--k)] transition-colors duration-150 hover:bg-white"
                    : "inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-fg underline decoration-white/25 underline-offset-[0.3em] transition-colors duration-150 hover:decoration-white"
                }
                style={cs.kind === "Product" ? ({ "--c": cs.color, "--k": cs.ink } as CSSProperties) : undefined}
              >
                Visit {cs.urlLabel}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              {hasProof ? (
                <a
                  href="#proof"
                  className="inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-fg-2 underline decoration-white/0 underline-offset-[0.3em] transition-colors duration-150 hover:text-fg hover:decoration-white/60"
                >
                  Jump to the proof
                </a>
              ) : null}
            </div>
          </div>

          <dl className="border-t border-line max-md:order-6 max-md:self-stretch md:self-end max-md:mt-7 max-md:grid max-md:grid-cols-2 max-md:gap-x-4 lg:col-span-4">
            {cs.facts.map((f) => (
              <div
                key={f.label}
                className="min-w-0 border-b border-line py-3 md:grid md:grid-cols-[7.5rem_1fr] md:gap-4 md:py-3.5"
              >
                <dt className="text-[0.8125rem] text-fg-3">{f.label}</dt>
                <dd className="text-[0.9375rem] leading-snug text-fg max-md:mt-1">{factValue(f.value, f.links)}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Work wall: real capture + flat word tile + the side view */}
        <LiveGroup on={alive}>
          <div className="mt-12 grid grid-cols-2 gap-2 max-md:contents sm:gap-2.5 md:mt-16 md:h-[clamp(20rem,34vw,33rem)] md:grid-cols-12">
            <Frame
              img={main.img}
              preload
              sizes={MAIN_SIZES}
              aspect={null}
              caption={false}
              className="col-span-2 max-md:order-3 max-md:mt-6 md:col-span-7 md:h-full"
              boxClassName="aspect-[16/10] md:aspect-auto md:h-full"
              live={main.live}
            />
            {/* phones: the tile + side view pair up under the facts; md up they join the wall grid */}
            <div className="grid grid-cols-2 gap-2 max-md:order-7 max-md:mt-8 sm:gap-2.5 md:contents">
              <div
                className="@container relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[10px] p-4 md:col-span-2 md:aspect-auto md:h-full"
                style={{ background: cs.color, color: cs.ink }}
              >
                <span className="sr-only">
                  {big}: {cs.word.small}
                </span>
                <p aria-hidden className="max-w-[16ch] text-[0.8125rem] font-medium leading-snug opacity-75">
                  {cs.word.small}
                </p>
                <p
                  aria-hidden
                  className="whitespace-nowrap font-semibold leading-[0.9] tracking-[-0.05em]"
                  style={{ fontSize: wordSize }}
                >
                  {big}
                </p>
              </div>
              <Frame
                img={side.img}
                sizes={SIDE_SIZES}
                aspect={null}
                caption={false}
                className="md:col-span-3 md:h-full"
                boxClassName="aspect-[3/4] md:aspect-auto md:h-full"
                live={side.live}
              />
            </div>
          </div>
          {alive ? (
            <div className="mt-3 flex min-h-5 items-start justify-between gap-4 max-md:order-8">
              <p className="text-[0.8125rem] text-fg-3">
                {cs.hero.caption}
                {cs.heroSide.caption ? ` · ${cs.heroSide.caption}` : ""}
              </p>
              <LiveControl />
            </div>
          ) : (
            <p className="mt-3 text-[0.8125rem] text-fg-3 max-md:order-8">
              {cs.hero.caption}
              {cs.heroSide.caption ? ` · ${cs.heroSide.caption}` : ""}
            </p>
          )}
        </LiveGroup>
      </div>
    </section>
  );
}
